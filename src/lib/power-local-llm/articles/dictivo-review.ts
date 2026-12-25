// Dictivo Review (offline dictation for macOS and Windows)
// Slug: dictivo-review
// Companion to: handy-review, openwhispr-review, murmure-review
// Sources (all read 2026-12-25, no hands-on testing): dictivo.app home, /changelog/ (v0.3.62, 18 December 2026), /privacy/ (updated
// 6 December 2026), /terms/ (developed and operated from Germany), /security/, /about/, /downloads.json and the docs pages
// (system requirements, models and languages, offline, install and uninstall, updates and renewal, license and devices).
// Prices are vendor-billed USD (terms: "Prices are in US dollars"). No impressum page (404). No pictures (owner rule 2026-12-25).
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
    originalSource: 'https://dictivo.app/',
    nugget: {
      angle: 'Windows installer is unsigned',
      fact: 'The Windows EXE and MSI installers are not Authenticode-signed, while the Mac disk image is signed and notarized.',
      sourceUrl: 'https://dictivo.app/docs/install-and-uninstall/',
      readDate: '2026-12-25',
    },
    theme: 'Voice, Speech & Multimodal',
    title: 'Dictivo: Local Dictation, Unsigned Windows Installer',
    seoTitle: 'Dictivo: Local Dictation, Unsigned Windows Installer',
    intro: '[Dictivo](https://dictivo.app/) is a dictation app for macOS and Windows that pastes your speech as text into the app you are using. In Local mode, speech recognition runs on your computer. The current version is 0.3.62, released on 18 December 2026. This review is based on Dictivo\'s own pages, read on 25 December 2026; PromptQuorum has not installed or tested the app.',
    metaDescription: 'Dictivo review: local AI dictation for Mac and Windows, US$49 once. The Windows installer is not Authenticode-signed; trial events are still reported.',
    twitterDescription: 'Dictivo review: what stays on the device, what the app still reports, and what to know before installing on Windows.',
    audience: 'Mac and Windows users who want to dictate with speech recognition on their own computer and need to know the costs and network connections first.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Dictivo review',
    targetKeywords: [
      'dictivo review',
      'dictivo app',
      'offline dictation mac',
      'offline dictation windows',
      'dictivo price',
      'dictivo privacy',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dictivo is a push-to-dictate app that can transcribe on your own Mac or Windows PC, with an optional paid cloud mode.** **Before installing on Windows, note that Dictivo states its installer is not Authenticode-signed.**',
    quickAnswerTop: {
      en: {
        question: 'Does Dictivo work offline?',
        answer: 'According to Dictivo, yes: after one model download, Local dictation, paste, history and dictionary work with no network. The network is still used for model downloads, update checks, license activation, short reports without audio or text, and optional Cloud Fast.',
        bullets: [
          '11 dictation languages or automatic detection.',
          'US$49 once for all local models, after a 7-day trial.',
          'Version 0.3.62, last updated 18 December 2026.',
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
        label: 'What Is Dictivo?',
        anchor: 'what-is-dictivo',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements and Features',
        anchor: 'key-features',
      },
      {
        label: 'What Leaves Your Computer',
        anchor: 'privacy',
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
            text: 'Dictivo is a desktop dictation app for Mac and Windows with an on-device speech engine and an optional cloud engine.',
          },
          {
            type: 'plain-terms',
            text: 'You press a shortcut, talk, and the text appears where you were typing; in Local mode the sound is processed on your own computer.',
          },
        ],
        items: [
          'Local mode: the maker says audio and transcripts stay on the device.',
          'Cost: a free tier with the Tiny model, or a US$49 license with 12 months of updates.',
          'Network: first launch and trial milestones are reported even with usage statistics off.',
          'Windows: the EXE and MSI installers are unsigned.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on Dictivo\'s website, privacy policy, terms and documentation, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked it.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Windows warnings.** SmartScreen or Smart App Control may stop an unsigned installer; Dictivo advises keeping protection on and contacting support if Smart App Control blocks it.',
          '**Reports you cannot switch off with the statistics setting.** The [privacy policy](https://dictivo.app/privacy/) lists a first-open report and trial milestones with a hashed device identifier, platform and version, but no audio or text.',
          '**Cloud Fast is different.** It sends the recording to Dictivo\'s relay and on to third-party speech providers; Dictivo offers no data processing agreement.',
          '**Updates are time-limited.** After 12 months your version keeps working, and newer ones need a renewal of US$24 a year.',
        ],
      },
      overview: {
        id: 'what-is-dictivo',
        title: 'What Is Dictivo?',
        content: [
          '**Dictivo records while you use a global shortcut, transcribes and pastes into the frontmost app.** It keeps a local history, a personal dictionary and snippets. The maker says it is not a meeting recorder or call bot.',
          'Local mode offers eight speech models from about 75 MB to about 3.1 GB. Since 0.3.62 the app measures your computer and picks one; its first choice is TheWhisper Large v3 Turbo Q5 by TheStage AI (CC BY 4.0). Tiny is free forever; the others need the trial or a license.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Dictivo is downloaded from its website as a Mac disk image or a Windows installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS',
            'How to get it': '[Universal DMG](https://dictivo.app/), macOS 13.3 or later for Local dictation',
          },
          {
            Option: 'Windows',
            'How to get it': '[EXE or MSI](https://dictivo.app/), Windows 10 and 11, x64 only',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew install --cask deepviewsdev/tap/dictivo`',
          },
          {
            Option: 'Website',
            'How to get it': '[dictivo.app](https://dictivo.app/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[dictivo.app/privacy](https://dictivo.app/privacy/)',
          },
        ],
        note: 'Dictivo Local is US$49 once for up to 3 personal devices with a 14-day refund; Cloud Fast is US$8.99 a month. No public source repository is listed.',
      },
      features: {
        id: 'key-features',
        title: 'Requirements and Features',
        content: [
          '**These figures come from Dictivo\'s documentation and are not tested here.**',
        ],
        items: [
          '**Processors.** Apple Silicon and Intel Macs, x64 Windows; there is no Windows ARM build.',
          '**Acceleration.** Metal on Apple Silicon, CPU on Intel Macs, Vulkan or CPU on Windows.',
          '**Memory.** No minimum is set; below 8 GB the largest model Dictivo picks by itself is Small.',
          '**Recording limits.** Local recordings stop after 20 minutes and Cloud Fast recordings after 12.',
          '**Lock Cloud Fast.** A privacy switch that keeps new recordings on the device.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'What Leaves Your Computer',
        content: [
          '**Local recordings and transcripts are not uploaded, according to the privacy policy (updated 6 December 2026).** Usage statistics are opt-in. The app checks for updates about five seconds after launch and every 24 hours, and activating a license sends the key, a device label and the app version.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements. PromptQuorum has not inspected the network traffic; Dictivo publishes a guide for checking it yourself.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** Dictivo publishes its own Mac benchmark; it was not reproduced here.',
          '**Network behaviour.** The documented hosts were not verified with a traffic capture.',
          '**Cloud providers\' retention.** Dictivo says it does not verify deletion at its providers.',
          '**Source code.** The app cannot be audited from a public repository.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'Tool',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source offline dictation',
          },
          {
            Tool: '[OpenWhispr](/power-local-llm/openwhispr-review)',
            Platforms: 'Mac, Windows, Linux, iOS',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Adds meeting notes and cloud options',
          },
          {
            Tool: '[Murmure](/power-local-llm/murmure-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Local dictation with an optional local API',
          },
        ],
        note: 'Pick Dictivo for a one-time licensed app with support; pick one of the others if open source matters more.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use Dictivo for work?',
            a: 'The terms allow personal, professional and commercial use of the Local license. Check your own employer rules before dictating confidential material.',
          },
          {
            q: 'Who operates Dictivo?',
            a: 'The terms say it is developed and operated from Germany; a payment provider is the seller on your receipt.',
          },
          {
            q: 'Does the trial need an account or card?',
            a: 'No. Dictivo says the 7-day Local trial needs neither.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dictivo suits Mac and Windows users who want local dictation for a one-time fee and accept a closed-source app. Think twice if your organisation blocks unsigned Windows software, you need Linux, or any outgoing report is unacceptable.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dictivo home: features and prices](https://dictivo.app/)',
          '[Changelog: version 0.3.62, 18 December 2026](https://dictivo.app/changelog/)',
          '[Privacy policy](https://dictivo.app/privacy/)',
          '[Terms of use](https://dictivo.app/terms/)',
          '[Security and network hosts](https://dictivo.app/security/)',
          '[Install and uninstall](https://dictivo.app/docs/install-and-uninstall/)',
          '[Models and languages](https://dictivo.app/docs/models-and-languages/)',
          '[Updates and renewal](https://dictivo.app/docs/updates-and-renewal/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Handy](/power-local-llm/handy-review) — open-source offline dictation.',
          '[OpenWhispr](/power-local-llm/openwhispr-review) — dictation and meeting notes.',
          '[Murmure](/power-local-llm/murmure-review) — local speech-to-text.',
          '[Local AI software directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Dictivo: Local Dictation, Unsigned Windows Installer',
      description: 'Dictivo review: local AI dictation for Mac and Windows, US$49 once. The Windows installer is not Authenticode-signed; trial events are still reported.',
      url: 'https://www.promptquorum.com/power-local-llm/dictivo-review',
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
        audienceType: 'Mac and Windows users who want to dictate with speech recognition on their own computer and need to know the costs and network connections first.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Dictivo',
        },
        {
          '@type': 'Thing',
          name: 'Dictation software',
        },
        {
          '@type': 'Thing',
          name: 'Speech-to-text',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/dictivo-review',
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
          name: 'Dictivo Review',
          item: 'https://www.promptquorum.com/power-local-llm/dictivo-review',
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
    title: 'Dictivo: Lokal diktieren, Windows-Installer unsigniert',
    seoTitle: 'Dictivo: Lokal diktieren, Windows-Installer unsigniert',
    intro: '[Dictivo](https://dictivo.app/) ist eine Diktier-App für macOS und Windows, die Gesprochenes als Text in die gerade genutzte App einfügt. Im lokalen Modus läuft die Spracherkennung auf Ihrem Rechner. Aktuell ist Version 0.3.62 vom 18. Dezember 2026. Grundlage sind die Seiten von Dictivo, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'Dictivo geprüft: Diktieren mit lokaler KI für Mac und Windows, 49 US$ einmalig. Der Windows-Installer ist unsigniert, Testmeldungen werden gesendet.',
    twitterDescription: 'Dictivo geprüft: was auf dem Gerät bleibt, was die App dennoch meldet und was vor der Windows-Installation zählt.',
    audience: 'Mac- und Windows-Nutzer, die mit Spracherkennung auf dem eigenen Rechner diktieren wollen und Kosten und Verbindungen vorab kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Dictivo Review',
    targetKeywords: [
      'dictivo review',
      'dictivo app',
      'offline diktieren mac',
      'offline diktieren windows',
      'dictivo preis',
      'dictivo datenschutz',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dictivo ist eine Diktier-App mit Tastenkürzel, die auf Ihrem Mac oder Windows-PC transkribieren kann und optional einen kostenpflichtigen Cloud-Modus bietet.** **Vor der Windows-Installation wichtig: Laut Dictivo ist der Installer nicht mit Authenticode signiert.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Dictivo offline?',
        answer: 'Laut Dictivo ja: Nach einem Modell-Download funktionieren lokales Diktat, Einfügen, Verlauf und Wörterbuch ohne Netz. Das Netz wird weiter genutzt für Modell-Downloads, Update-Prüfungen, Lizenzaktivierung, kurze Meldungen ohne Audio oder Text und optional Cloud Fast.',
        bullets: [
          '11 Diktiersprachen oder automatische Erkennung.',
          '49 US$ einmalig für alle lokalen Modelle, nach 7 Tagen Test.',
          'Version 0.3.62, letztes Update am 18. Dezember 2026.',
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
        label: 'Was ist Dictivo?',
        anchor: 'what-is-dictivo',
      },
      {
        label: 'Download und Bezug',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen und Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Was Ihren Rechner verlässt',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'Dictivo ist eine Desktop-Diktier-App für Mac und Windows mit Spracherkennung auf dem Gerät und optionaler Cloud-Engine.',
          },
          {
            type: 'plain-terms',
            text: 'Sie drücken ein Kürzel, sprechen, und der Text erscheint dort, wo Sie gerade schreiben; im lokalen Modus wird der Ton auf Ihrem Rechner verarbeitet.',
          },
        ],
        items: [
          'Lokaler Modus: Laut Anbieter bleiben Audio und Transkripte auf dem Gerät.',
          'Kosten: kostenlose Stufe mit dem Tiny-Modell oder Lizenz für 49 US$ mit 12 Monaten Updates.',
          'Netzwerk: Erststart und Testschritte werden auch bei abgeschalteter Nutzungsstatistik gemeldet.',
          'Windows: EXE- und MSI-Installer sind unsigniert.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Datenschutzerklärung, Nutzungsbedingungen und Dokumentation von Dictivo, gelesen am 25. Dezember 2026. PromptQuorum hat nichts installiert, ausgeführt oder gemessen. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Windows-Warnungen.** SmartScreen oder Smart App Control können einen unsignierten Installer stoppen; Dictivo rät, den Schutz eingeschaltet zu lassen und bei Blockade den Support zu kontaktieren.',
          '**Meldungen unabhängig vom Statistik-Schalter.** Die [Datenschutzerklärung](https://dictivo.app/privacy/) nennt eine Meldung beim ersten Start und Testschritte mit gehashter Gerätekennung, Plattform und Version, ohne Audio oder Text.',
          '**Cloud Fast ist anders.** Die Aufnahme geht an einen Relay-Server von Dictivo und weiter an externe Spracherkennungsdienste; einen Auftragsverarbeitungsvertrag bietet Dictivo nicht an.',
          '**Updates sind befristet.** Nach 12 Monaten läuft Ihre Version weiter, neuere brauchen eine Verlängerung für 24 US$ pro Jahr.',
        ],
      },
      overview: {
        id: 'what-is-dictivo',
        title: 'Was ist Dictivo?',
        content: [
          '**Dictivo nimmt per globalem Tastenkürzel auf, transkribiert und fügt den Text in die aktive App ein.** Es führt einen lokalen Verlauf, ein eigenes Wörterbuch und Textbausteine. Laut Anbieter ist es kein Meeting-Rekorder.',
          'Der lokale Modus bietet acht Sprachmodelle von etwa 75 MB bis 3,1 GB. Seit 0.3.62 misst die App Ihren Rechner und wählt selbst; erste Wahl ist TheWhisper Large v3 Turbo Q5 von TheStage AI (CC BY 4.0). Tiny bleibt kostenlos, die übrigen brauchen Test oder Lizenz.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Bezug',
        content: [
          '**Dictivo wird von der Website als Mac-Disk-Image oder Windows-Installer geladen.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'macOS',
            'So erhalten Sie es': '[Universal-DMG](https://dictivo.app/), lokales Diktat ab macOS 13.3',
          },
          {
            Option: 'Windows',
            'So erhalten Sie es': '[EXE oder MSI](https://dictivo.app/), Windows 10 und 11, nur x64',
          },
          {
            Option: 'Homebrew',
            'So erhalten Sie es': '`brew install --cask deepviewsdev/tap/dictivo`',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[dictivo.app](https://dictivo.app/)',
          },
          {
            Option: 'Datenschutz',
            'So erhalten Sie es': '[dictivo.app/privacy](https://dictivo.app/privacy/)',
          },
        ],
        note: 'Dictivo Local kostet 49 US$ einmalig für bis zu 3 eigene Geräte mit 14 Tagen Rückerstattung; Cloud Fast kostet 8,99 US$ pro Monat. Ein öffentliches Quellcode-Repository ist nicht angegeben.',
      },
      features: {
        id: 'key-features',
        title: 'Anforderungen und Funktionen',
        content: [
          '**Diese Angaben stammen aus der Dokumentation von Dictivo und wurden hier nicht getestet.**',
        ],
        items: [
          '**Prozessoren.** Apple-Silicon- und Intel-Macs, Windows x64; kein Build für Windows auf ARM.',
          '**Beschleunigung.** Metal auf Apple Silicon, CPU auf Intel-Macs, Vulkan oder CPU unter Windows.',
          '**Speicher.** Kein Minimum; unter 8 GB wählt Dictivo selbst höchstens das Modell Small.',
          '**Aufnahmelimits.** Lokal stoppt nach 20 Minuten, Cloud Fast nach 12.',
          '**Cloud Fast sperren.** Ein Schalter hält neue Aufnahmen auf dem Gerät.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Was Ihren Rechner verlässt',
        content: [
          '**Lokale Aufnahmen und Transkripte werden laut Datenschutzerklärung (Stand 6. Dezember 2026) nicht hochgeladen.** Nutzungsstatistiken sind freiwillig. Die App prüft etwa fünf Sekunden nach dem Start und alle 24 Stunden auf Updates; die Lizenzaktivierung sendet Schlüssel, Gerätebezeichnung und App-Version.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Anbieters. PromptQuorum hat den Netzwerkverkehr nicht geprüft; Dictivo beschreibt, wie Sie es selbst kontrollieren.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Dictivo veröffentlicht einen eigenen Mac-Benchmark, der hier nicht nachvollzogen wurde.',
          '**Netzwerkverhalten.** Die dokumentierten Server wurden nicht per Mitschnitt überprüft.',
          '**Speicherdauer bei Cloud-Diensten.** Dictivo prüft die Löschung dort nach eigener Angabe nicht.',
          '**Quellcode.** Ohne öffentliches Repository lässt sich die App nicht prüfen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: [
          'Werkzeug',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            Werkzeug: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Quelloffenes Offline-Diktat',
          },
          {
            Werkzeug: '[OpenWhispr](/de/power-local-llm/openwhispr-review)',
            Plattformen: 'Mac, Windows, Linux, iOS',
            'Preis / Lizenz': 'Freemium / MIT',
            Hauptunterschied: 'Zusätzlich Meeting-Notizen und Cloud',
          },
          {
            Werkzeug: '[Murmure](/de/power-local-llm/murmure-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            Hauptunterschied: 'Lokales Diktat mit optionaler lokaler API',
          },
        ],
        note: 'Dictivo passt für eine Kauflizenz mit Support; wem Open Source wichtiger ist, nimmt eine der Alternativen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Darf ich Dictivo beruflich nutzen?',
            a: 'Die Bedingungen erlauben private, berufliche und gewerbliche Nutzung der Local-Lizenz. Prüfen Sie vor vertraulichen Inhalten die Regeln Ihres Arbeitgebers.',
          },
          {
            q: 'Wer betreibt Dictivo?',
            a: 'Laut Nutzungsbedingungen wird es von Deutschland aus entwickelt und betrieben; Verkäufer auf der Rechnung ist ein Zahlungsdienstleister.',
          },
          {
            q: 'Braucht der Test Konto oder Karte?',
            a: 'Nein, laut Dictivo braucht der 7-Tage-Test beides nicht.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Dictivo passt zu Mac- und Windows-Nutzern, die lokal diktieren, einmal zahlen und proprietäre Software akzeptieren. Vorsicht, wenn Ihre Organisation unsignierte Windows-Programme blockiert, Sie Linux brauchen oder keinerlei Meldung ins Netz dulden.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Dictivo Startseite: Funktionen und Preise](https://dictivo.app/)',
          '[Änderungsprotokoll: Version 0.3.62, 18. Dezember 2026](https://dictivo.app/changelog/)',
          '[Datenschutzerklärung](https://dictivo.app/privacy/)',
          '[Nutzungsbedingungen](https://dictivo.app/terms/)',
          '[Sicherheit und Netzwerkziele](https://dictivo.app/security/)',
          '[Installation und Deinstallation](https://dictivo.app/docs/install-and-uninstall/)',
          '[Modelle und Sprachen](https://dictivo.app/docs/models-and-languages/)',
          '[Updates und Verlängerung](https://dictivo.app/docs/updates-and-renewal/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Handy](/de/power-local-llm/handy-review) — quelloffenes Offline-Diktat.',
          '[OpenWhispr](/de/power-local-llm/openwhispr-review) — Diktat und Meeting-Notizen.',
          '[Murmure](/de/power-local-llm/murmure-review) — lokale Spracherkennung.',
          '[Verzeichnis für lokale KI-Software](/de/directory)',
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
    title: 'Dictivo : dictée locale, installateur Windows non signé',
    seoTitle: 'Dictivo : dictée locale, installateur Windows non signé',
    intro: '[Dictivo](https://dictivo.app/) est une application de dictée pour macOS et Windows qui colle vos paroles sous forme de texte dans l’application en cours. En mode local, la reconnaissance vocale s’exécute sur votre ordinateur. La version actuelle est la 0.3.62 du 18 décembre 2026. Cet avis s’appuie sur les pages de Dictivo, lues le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé l’application.',
    metaDescription: 'Avis Dictivo : dictée par IA locale sur Mac et Windows, 49 US$ une fois. L’installateur Windows n’est pas signé et l’essai envoie des rapports.',
    twitterDescription: 'Dictivo : ce qui reste sur l’appareil, ce que l’application signale encore et quoi savoir avant l’installation sous Windows.',
    audience: 'Utilisateurs Mac et Windows qui veulent dicter avec une reconnaissance vocale sur leur propre machine et connaître coûts et connexions.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Dictivo',
    targetKeywords: [
      'dictivo avis',
      'application dictivo',
      'dictée hors ligne mac',
      'dictée hors ligne windows',
      'prix dictivo',
      'dictivo confidentialité',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dictivo est une dictée par raccourci capable de transcrire sur votre Mac ou PC Windows, avec un mode cloud payant en option.** **Avant l’installation sous Windows : selon Dictivo, son installateur n’est pas signé avec Authenticode.**',
    quickAnswerTop: {
      fr: {
        question: 'Dictivo fonctionne-t-il hors ligne ?',
        answer: 'Selon Dictivo, oui : après un téléchargement de modèle, dictée locale, collage, historique et dictionnaire fonctionnent sans réseau. Le réseau sert encore aux modèles, aux mises à jour, à l’activation, à de courts rapports sans audio ni texte et à Cloud Fast en option.',
        bullets: [
          '11 langues de dictée ou détection automatique.',
          '49 US$ une fois pour tous les modèles locaux, après 7 jours d’essai.',
          'Version 0.3.62, dernière mise à jour le 18 décembre 2026.',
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
        label: 'Qu’est-ce que Dictivo ?',
        anchor: 'what-is-dictivo',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration et fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Ce qui sort de votre ordinateur',
        anchor: 'privacy',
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
            text: 'Dictivo est une application de dictée pour Mac et Windows avec un moteur vocal sur l’appareil et un moteur cloud facultatif.',
          },
          {
            type: 'plain-terms',
            text: 'Vous appuyez sur un raccourci, parlez, et le texte apparaît là où vous écriviez ; en mode local, le son est traité sur votre ordinateur.',
          },
        ],
        items: [
          'Mode local : selon l’éditeur, audio et transcriptions restent sur l’appareil.',
          'Coût : offre gratuite avec le modèle Tiny ou licence à 49 US$ avec 12 mois de mises à jour.',
          'Réseau : premier lancement et étapes d’essai sont signalés même statistiques désactivées.',
          'Windows : les installateurs EXE et MSI ne sont pas signés.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le site, la politique de confidentialité, les conditions et la documentation de Dictivo, lus le 25 décembre 2026. PromptQuorum n’a rien installé, lancé ni mesuré. Prix en dollars US ; les prix en France peuvent varier.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Alertes Windows.** SmartScreen ou Smart App Control peuvent bloquer un installateur non signé ; Dictivo conseille de laisser la protection active et de contacter le support en cas de blocage.',
          '**Rapports indépendants du réglage des statistiques.** La [politique de confidentialité](https://dictivo.app/privacy/) mentionne un rapport au premier lancement et des étapes d’essai avec identifiant d’appareil haché, plateforme et version, sans audio ni texte.',
          '**Cloud Fast est différent.** L’enregistrement passe par un relais Dictivo puis des services de reconnaissance tiers ; Dictivo ne propose pas d’accord de traitement des données.',
          '**Mises à jour limitées.** Après 12 mois votre version fonctionne toujours, les suivantes demandent un renouvellement à 24 US$ par an.',
        ],
      },
      overview: {
        id: 'what-is-dictivo',
        title: 'Qu’est-ce que Dictivo ?',
        content: [
          '**Dictivo enregistre via un raccourci global, transcrit et colle dans l’application au premier plan.** Il garde un historique local, un dictionnaire personnel et des extraits. L’éditeur précise que ce n’est pas un enregistreur de réunions.',
          'Le mode local propose huit modèles d’environ 75 Mo à 3,1 Go. Depuis la 0.3.62, l’application mesure votre machine et choisit ; son premier choix est TheWhisper Large v3 Turbo Q5 de TheStage AI (CC BY 4.0). Tiny reste gratuit, les autres exigent l’essai ou la licence.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Dictivo se télécharge sur son site en image disque Mac ou en installateur Windows.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'macOS',
            'Comment l’obtenir': '[DMG universel](https://dictivo.app/), dictée locale dès macOS 13.3',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[EXE ou MSI](https://dictivo.app/), Windows 10 et 11, x64 uniquement',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew install --cask deepviewsdev/tap/dictivo`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[dictivo.app](https://dictivo.app/)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[dictivo.app/privacy](https://dictivo.app/privacy/)',
          },
        ],
        note: 'Dictivo Local coûte 49 US$ une fois pour 3 appareils personnels au plus, remboursable sous 14 jours ; Cloud Fast coûte 8,99 US$ par mois. Aucun dépôt de code public n’est indiqué.',
      },
      features: {
        id: 'key-features',
        title: 'Configuration et fonctions',
        content: [
          '**Ces informations viennent de la documentation de Dictivo et n’ont pas été testées ici.**',
        ],
        items: [
          '**Processeurs.** Macs Apple Silicon et Intel, Windows x64 ; pas de version Windows ARM.',
          '**Accélération.** Metal sur Apple Silicon, CPU sur Mac Intel, Vulkan ou CPU sous Windows.',
          '**Mémoire.** Aucun minimum ; sous 8 Go, Dictivo choisit au plus le modèle Small.',
          '**Durée.** Un enregistrement local s’arrête à 20 minutes, Cloud Fast à 12.',
          '**Verrouillage de Cloud Fast.** Un interrupteur garde les nouveaux enregistrements sur l’appareil.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Ce qui sort de votre ordinateur',
        content: [
          '**Selon la politique de confidentialité (mise à jour le 6 décembre 2026), les enregistrements et transcriptions locaux ne sont pas envoyés.** Les statistiques d’usage sont facultatives. L’application cherche des mises à jour environ cinq secondes après le lancement puis toutes les 24 heures ; l’activation envoie la clé, un libellé d’appareil et la version.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur. PromptQuorum n’a pas inspecté le trafic ; Dictivo explique comment le vérifier vous-même.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Dictivo publie son propre benchmark Mac, non reproduit ici.',
          '**Comportement réseau.** Les hôtes documentés n’ont pas été vérifiés par capture.',
          '**Conservation chez les prestataires cloud.** Dictivo dit ne pas vérifier la suppression.',
          '**Code source.** Sans dépôt public, l’application ne peut pas être auditée.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Outil',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            Outil: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Dictée hors ligne en code ouvert',
          },
          {
            Outil: '[OpenWhispr](/fr/power-local-llm/openwhispr-review)',
            Plateformes: 'Mac, Windows, Linux, iOS',
            'Prix / licence': 'Freemium / MIT',
            'Différence clé': 'Ajoute notes de réunion et cloud',
          },
          {
            Outil: '[Murmure](/fr/power-local-llm/murmure-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Dictée locale avec API locale facultative',
          },
        ],
        note: 'Choisissez Dictivo pour une licence payée une fois avec support ; les autres si l’open source compte davantage.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je utiliser Dictivo au travail ?',
            a: 'Les conditions autorisent l’usage personnel, professionnel et commercial de la licence Local. Vérifiez les règles de votre employeur avant de dicter du contenu confidentiel.',
          },
          {
            q: 'Qui exploite Dictivo ?',
            a: 'Les conditions indiquent un développement et une exploitation depuis l’Allemagne ; le vendeur sur le reçu est un prestataire de paiement.',
          },
          {
            q: 'L’essai exige-t-il un compte ou une carte ?',
            a: 'Non, selon Dictivo, l’essai de 7 jours n’exige ni l’un ni l’autre.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dictivo convient aux utilisateurs Mac et Windows qui veulent une dictée locale payée une fois et acceptent un code fermé. Réfléchissez si votre organisation bloque les programmes Windows non signés, s’il vous faut Linux ou si aucun envoi n’est acceptable.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Accueil Dictivo : fonctions et prix](https://dictivo.app/)',
          '[Journal des versions : 0.3.62, 18 décembre 2026](https://dictivo.app/changelog/)',
          '[Politique de confidentialité](https://dictivo.app/privacy/)',
          '[Conditions d’utilisation](https://dictivo.app/terms/)',
          '[Sécurité et serveurs contactés](https://dictivo.app/security/)',
          '[Installation et désinstallation](https://dictivo.app/docs/install-and-uninstall/)',
          '[Modèles et langues](https://dictivo.app/docs/models-and-languages/)',
          '[Mises à jour et renouvellement](https://dictivo.app/docs/updates-and-renewal/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Handy](/fr/power-local-llm/handy-review) — dictée hors ligne en code ouvert.',
          '[OpenWhispr](/fr/power-local-llm/openwhispr-review) — dictée et notes de réunion.',
          '[Murmure](/fr/power-local-llm/murmure-review) — reconnaissance vocale locale.',
          '[Répertoire des logiciels d’IA locale](/fr/directory)',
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
    title: 'Dictivo: dictado local e instalador de Windows sin firma',
    seoTitle: 'Dictivo: dictado local e instalador de Windows sin firma',
    intro: '[Dictivo](https://dictivo.app/) es una app de dictado para macOS y Windows que pega lo que dices como texto en la aplicación que estés usando. En modo local, el reconocimiento de voz se ejecuta en tu ordenador. La versión actual es la 0.3.62, del 18 de diciembre de 2026. Este análisis se basa en las páginas de Dictivo, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado la app.',
    metaDescription: 'Análisis de Dictivo: dictado con IA local en Mac y Windows por 49 US$ único. El instalador de Windows no está firmado y la prueba envía avisos.',
    twitterDescription: 'Dictivo: qué se queda en el equipo, qué sigue notificando la app y qué saber antes de instalarla en Windows.',
    audience: 'Usuarios de Mac y Windows que quieren dictar con reconocimiento de voz en su propio equipo y conocer antes costes y conexiones.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Dictivo',
    targetKeywords: [
      'dictivo opiniones',
      'app dictivo',
      'dictado sin conexión mac',
      'dictado sin conexión windows',
      'precio dictivo',
      'dictivo privacidad',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dictivo es un dictado por atajo de teclado que puede transcribir en tu Mac o PC con Windows, con un modo en la nube de pago opcional.** **Antes de instalarlo en Windows: según Dictivo, su instalador no está firmado con Authenticode.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Dictivo sin conexión?',
        answer: 'Según Dictivo, sí: tras descargar un modelo, el dictado local, el pegado, el historial y el diccionario funcionan sin red. La red se sigue usando para modelos, actualizaciones, activación, avisos breves sin audio ni texto y Cloud Fast opcional.',
        bullets: [
          '11 idiomas de dictado o detección automática.',
          '49 US$ una sola vez por todos los modelos locales, tras 7 días de prueba.',
          'Versión 0.3.62, última actualización el 18 de diciembre de 2026.',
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
        label: '¿Qué es Dictivo?',
        anchor: 'what-is-dictivo',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos y funciones',
        anchor: 'key-features',
      },
      {
        label: 'Qué sale de tu ordenador',
        anchor: 'privacy',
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
            text: 'Dictivo es una app de dictado para Mac y Windows con motor de voz en el equipo y un motor en la nube opcional.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas un atajo, hablas y el texto aparece donde estabas escribiendo; en modo local el sonido se procesa en tu ordenador.',
          },
        ],
        items: [
          'Modo local: según el fabricante, el audio y las transcripciones se quedan en el equipo.',
          'Coste: nivel gratuito con el modelo Tiny o licencia de 49 US$ con 12 meses de actualizaciones.',
          'Red: el primer arranque y los hitos de la prueba se notifican incluso sin estadísticas de uso.',
          'Windows: los instaladores EXE y MSI no están firmados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, la política de privacidad, las condiciones y la documentación de Dictivo, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido nada. Los precios en tu país pueden variar según impuestos locales.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Avisos de Windows.** SmartScreen o Smart App Control pueden frenar un instalador sin firma; Dictivo recomienda mantener la protección y escribir a soporte si lo bloquea.',
          '**Avisos que no dependen de las estadísticas.** La [política de privacidad](https://dictivo.app/privacy/) describe un aviso en el primer arranque e hitos de la prueba con un identificador de equipo cifrado con hash, plataforma y versión, sin audio ni texto.',
          '**Cloud Fast es distinto.** La grabación va a un relé de Dictivo y de ahí a proveedores de voz externos; Dictivo no ofrece acuerdo de tratamiento de datos.',
          '**Actualizaciones limitadas.** A los 12 meses tu versión sigue funcionando; las nuevas exigen renovar por 24 US$ al año.',
        ],
      },
      overview: {
        id: 'what-is-dictivo',
        title: '¿Qué es Dictivo?',
        content: [
          '**Dictivo graba con un atajo global, transcribe y pega en la aplicación activa.** Guarda un historial local, un diccionario propio y fragmentos. El fabricante aclara que no es una grabadora de reuniones.',
          'El modo local ofrece ocho modelos de unos 75 MB a 3,1 GB. Desde la 0.3.62 la app mide tu equipo y elige; su primera opción es TheWhisper Large v3 Turbo Q5 de TheStage AI (CC BY 4.0). Tiny es gratis siempre; los demás requieren prueba o licencia.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Dictivo se descarga desde su web como imagen de disco para Mac o instalador de Windows.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'macOS',
            'Cómo conseguirlo': '[DMG universal](https://dictivo.app/), dictado local desde macOS 13.3',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '[EXE o MSI](https://dictivo.app/), Windows 10 y 11, solo x64',
          },
          {
            'Opción': 'Homebrew',
            'Cómo conseguirlo': '`brew install --cask deepviewsdev/tap/dictivo`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[dictivo.app](https://dictivo.app/)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[dictivo.app/privacy](https://dictivo.app/privacy/)',
          },
        ],
        note: 'Dictivo Local cuesta 49 US$ una vez para un máximo de 3 equipos personales, con 14 días de reembolso; Cloud Fast cuesta 8,99 US$ al mes. No figura un repositorio público de código.',
      },
      features: {
        id: 'key-features',
        title: 'Requisitos y funciones',
        content: [
          '**Estos datos proceden de la documentación de Dictivo y no se han probado aquí.**',
        ],
        items: [
          '**Procesadores.** Mac con Apple Silicon e Intel y Windows x64; no hay versión para Windows ARM.',
          '**Aceleración.** Metal en Apple Silicon, CPU en Mac Intel, Vulkan o CPU en Windows.',
          '**Memoria.** No hay mínimo; con menos de 8 GB el modelo más grande que elige solo es Small.',
          '**Límites.** La grabación local se detiene a los 20 minutos y Cloud Fast a los 12.',
          '**Bloqueo de Cloud Fast.** Un interruptor mantiene las nuevas grabaciones en el equipo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Qué sale de tu ordenador',
        content: [
          '**Según la política de privacidad (actualizada el 6 de diciembre de 2026), las grabaciones y transcripciones locales no se suben.** Las estadísticas de uso son voluntarias. La app busca actualizaciones unos cinco segundos después de abrirse y cada 24 horas; activar la licencia envía la clave, una etiqueta del equipo y la versión.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante. PromptQuorum no ha revisado el tráfico de red; Dictivo explica cómo comprobarlo.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** Dictivo publica su propio benchmark en Mac, no reproducido aquí.',
          '**Comportamiento de red.** No se verificaron los servidores documentados con una captura.',
          '**Retención en la nube.** Dictivo dice que no verifica el borrado en sus proveedores.',
          '**Código fuente.** Sin repositorio público no se puede auditar la app.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Herramienta',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            Herramienta: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Dictado sin conexión de código abierto',
          },
          {
            Herramienta: '[OpenWhispr](/es/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Añade notas de reuniones y nube',
          },
          {
            Herramienta: '[Murmure](/es/power-local-llm/murmure-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Dictado local con API local opcional',
          },
        ],
        note: 'Elige Dictivo si quieres licencia de pago único con soporte; las otras si el código abierto pesa más.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar Dictivo en el trabajo?',
            a: 'Las condiciones permiten uso personal, profesional y comercial de la licencia Local. Revisa las normas de tu empresa antes de dictar material confidencial.',
          },
          {
            q: '¿Quién opera Dictivo?',
            a: 'Las condiciones indican que se desarrolla y opera desde Alemania; el vendedor del recibo es un proveedor de pagos.',
          },
          {
            q: '¿La prueba pide cuenta o tarjeta?',
            a: 'No; según Dictivo, la prueba de 7 días no requiere ninguna.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Dictivo encaja con usuarios de Mac y Windows que quieren dictado local con pago único y aceptan código cerrado. Piénsalo si tu organización bloquea programas sin firma en Windows, necesitas Linux o no admites ningún aviso saliente.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página principal de Dictivo: funciones y precios](https://dictivo.app/)',
          '[Registro de cambios: versión 0.3.62, 18 de diciembre de 2026](https://dictivo.app/changelog/)',
          '[Política de privacidad](https://dictivo.app/privacy/)',
          '[Condiciones de uso](https://dictivo.app/terms/)',
          '[Seguridad y servidores contactados](https://dictivo.app/security/)',
          '[Instalación y desinstalación](https://dictivo.app/docs/install-and-uninstall/)',
          '[Modelos e idiomas](https://dictivo.app/docs/models-and-languages/)',
          '[Actualizaciones y renovación](https://dictivo.app/docs/updates-and-renewal/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Handy](/es/power-local-llm/handy-review) — dictado sin conexión de código abierto.',
          '[OpenWhispr](/es/power-local-llm/openwhispr-review) — dictado y notas de reuniones.',
          '[Murmure](/es/power-local-llm/murmure-review) — voz a texto local.',
          '[Directorio de software de IA local](/es/directory)',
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
    title: 'Dictivo: ditado local e instalador Windows sem assinatura',
    seoTitle: 'Dictivo: ditado local e instalador Windows sem assinatura',
    intro: '[Dictivo](https://dictivo.app/) é um app de ditado para macOS e Windows que cola sua fala como texto no aplicativo em uso. No modo local, o reconhecimento de voz roda no seu computador. A versão atual é a 0.3.62, de 18 de dezembro de 2026. Esta análise se baseia nas páginas do Dictivo, lidas em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.',
    metaDescription: 'Análise do Dictivo: ditado com IA local no Mac e no Windows por US$ 49 único. O instalador do Windows não é assinado e o teste envia avisos.',
    twitterDescription: 'Dictivo: o que fica no computador, o que o app ainda informa e o que saber antes de instalar no Windows.',
    audience: 'Usuários de Mac e Windows que querem ditar com reconhecimento de voz no próprio computador e conhecer antes custos e conexões.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Dictivo',
    targetKeywords: [
      'dictivo análise',
      'app dictivo',
      'ditado offline mac',
      'ditado offline windows',
      'preço dictivo',
      'dictivo privacidade',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dictivo é um ditado por atalho que pode transcrever no seu Mac ou PC com Windows, com um modo em nuvem pago e opcional.** **Antes de instalar no Windows: segundo o próprio Dictivo, o instalador não tem assinatura Authenticode.**',
    quickAnswerTop: {
      pt: {
        question: 'O Dictivo funciona offline?',
        answer: 'Segundo o Dictivo, sim: depois de baixar um modelo, ditado local, colagem, histórico e dicionário funcionam sem rede. A rede ainda é usada para modelos, atualizações, ativação, avisos curtos sem áudio nem texto e o Cloud Fast opcional.',
        bullets: [
          '11 idiomas de ditado ou detecção automática.',
          'US$ 49 uma vez por todos os modelos locais, após 7 dias de teste.',
          'Versão 0.3.62, última atualização em 18 de dezembro de 2026.',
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
        label: 'O que é o Dictivo?',
        anchor: 'what-is-dictivo',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos e recursos',
        anchor: 'key-features',
      },
      {
        label: 'O que sai do seu computador',
        anchor: 'privacy',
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
        label: 'Leia também',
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
            text: 'Dictivo é um app de ditado para Mac e Windows com motor de voz no aparelho e um motor em nuvem opcional.',
          },
          {
            type: 'plain-terms',
            text: 'Você aperta um atalho, fala e o texto aparece onde estava escrevendo; no modo local o som é processado no seu computador.',
          },
        ],
        items: [
          'Modo local: segundo o fabricante, áudio e transcrições ficam no aparelho.',
          'Custo: faixa gratuita com o modelo Tiny ou licença de US$ 49 com 12 meses de atualizações.',
          'Rede: o primeiro uso e as etapas do teste são informados mesmo sem estatísticas de uso.',
          'Windows: os instaladores EXE e MSI não são assinados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site, na política de privacidade, nos termos e na documentação do Dictivo, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu nada. Os preços no Brasil podem variar bastante devido a impostos de importação.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Alertas do Windows.** SmartScreen ou Smart App Control podem barrar um instalador sem assinatura; o Dictivo recomenda manter a proteção e contatar o suporte se houver bloqueio.',
          '**Avisos independentes das estatísticas.** A [política de privacidade](https://dictivo.app/privacy/) descreve um aviso no primeiro uso e etapas do teste com identificador do aparelho em hash, plataforma e versão, sem áudio nem texto.',
          '**Cloud Fast é diferente.** A gravação vai para um servidor intermediário do Dictivo e dele para provedores de voz externos; o Dictivo não oferece acordo de processamento de dados.',
          '**Atualizações têm prazo.** Após 12 meses sua versão continua funcionando; as novas exigem renovação de US$ 24 por ano.',
        ],
      },
      overview: {
        id: 'what-is-dictivo',
        title: 'O que é o Dictivo?',
        content: [
          '**Dictivo grava com um atalho global, transcreve e cola no aplicativo em primeiro plano.** Mantém histórico local, dicionário próprio e trechos prontos. O fabricante informa que não é um gravador de reuniões.',
          'O modo local oferece oito modelos de cerca de 75 MB a 3,1 GB. Desde a 0.3.62 o app mede seu computador e escolhe; a primeira opção é o TheWhisper Large v3 Turbo Q5 da TheStage AI (CC BY 4.0). O Tiny é grátis para sempre; os demais exigem teste ou licença.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Dictivo é baixado no site como imagem de disco para Mac ou instalador para Windows.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'macOS',
            'Como obter': '[DMG universal](https://dictivo.app/), ditado local a partir do macOS 13.3',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[EXE ou MSI](https://dictivo.app/), Windows 10 e 11, somente x64',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': '`brew install --cask deepviewsdev/tap/dictivo`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[dictivo.app](https://dictivo.app/)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[dictivo.app/privacy](https://dictivo.app/privacy/)',
          },
        ],
        note: 'O Dictivo Local custa US$ 49 uma vez para até 3 aparelhos pessoais, com reembolso em 14 dias; o Cloud Fast custa US$ 8,99 por mês. Não há repositório público de código indicado.',
      },
      features: {
        id: 'key-features',
        title: 'Requisitos e recursos',
        content: [
          '**Estes dados vêm da documentação do Dictivo e não foram testados aqui.**',
        ],
        items: [
          '**Processadores.** Mac com Apple Silicon e Intel e Windows x64; não há versão para Windows ARM.',
          '**Aceleração.** Metal no Apple Silicon, CPU no Mac Intel, Vulkan ou CPU no Windows.',
          '**Memória.** Sem mínimo; abaixo de 8 GB o maior modelo escolhido automaticamente é o Small.',
          '**Limites.** A gravação local para em 20 minutos e a do Cloud Fast em 12.',
          '**Bloqueio do Cloud Fast.** Uma chave mantém novas gravações no aparelho.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'O que sai do seu computador',
        content: [
          '**Segundo a política de privacidade (atualizada em 6 de dezembro de 2026), gravações e transcrições locais não são enviadas.** As estatísticas de uso são opcionais. O app procura atualizações cerca de cinco segundos após abrir e a cada 24 horas; a ativação da licença envia a chave, um rótulo do aparelho e a versão.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante. A PromptQuorum não inspecionou o tráfego de rede; o Dictivo explica como conferir.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** O Dictivo publica um benchmark próprio em Mac, não reproduzido aqui.',
          '**Comportamento de rede.** Os servidores documentados não foram verificados com captura.',
          '**Retenção na nuvem.** O Dictivo diz que não verifica a exclusão nos provedores.',
          '**Código-fonte.** Sem repositório público, não há como auditar o app.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Ferramenta',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            Ferramenta: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Ditado offline de código aberto',
          },
          {
            Ferramenta: '[OpenWhispr](/pt/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Preço / licença': 'Freemium / MIT',
            'Diferença principal': 'Inclui notas de reunião e nuvem',
          },
          {
            Ferramenta: '[Murmure](/pt/power-local-llm/murmure-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Ditado local com API local opcional',
          },
        ],
        note: 'Escolha o Dictivo para uma licença de pagamento único com suporte; as outras se o código aberto pesar mais.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o Dictivo no trabalho?',
            a: 'Os termos permitem uso pessoal, profissional e comercial da licença Local. Confira as regras da empresa antes de ditar material confidencial.',
          },
          {
            q: 'Quem opera o Dictivo?',
            a: 'Os termos dizem que é desenvolvido e operado a partir da Alemanha; o vendedor no recibo é um provedor de pagamentos.',
          },
          {
            q: 'O teste pede conta ou cartão?',
            a: 'Não; segundo o Dictivo, o teste de 7 dias não exige nenhum.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Dictivo serve a usuários de Mac e Windows que querem ditado local com pagamento único e aceitam código fechado. Pense bem se sua organização bloqueia programas sem assinatura no Windows, se precisa de Linux ou se nenhum envio é aceitável.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página inicial do Dictivo: recursos e preços](https://dictivo.app/)',
          '[Registro de alterações: versão 0.3.62, 18 de dezembro de 2026](https://dictivo.app/changelog/)',
          '[Política de privacidade](https://dictivo.app/privacy/)',
          '[Termos de uso](https://dictivo.app/terms/)',
          '[Segurança e servidores contatados](https://dictivo.app/security/)',
          '[Instalação e desinstalação](https://dictivo.app/docs/install-and-uninstall/)',
          '[Modelos e idiomas](https://dictivo.app/docs/models-and-languages/)',
          '[Atualizações e renovação](https://dictivo.app/docs/updates-and-renewal/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Handy](/pt/power-local-llm/handy-review) — ditado offline de código aberto.',
          '[OpenWhispr](/pt/power-local-llm/openwhispr-review) — ditado e notas de reunião.',
          '[Murmure](/pt/power-local-llm/murmure-review) — voz para texto local.',
          '[Diretório de software de IA local](/pt/directory)',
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
    title: 'Dictivo：ローカル音声入力、Win版は未署名',
    seoTitle: 'Dictivo：ローカル音声入力、Win版は未署名',
    intro: '[Dictivo](https://dictivo.app/)は、話した内容を使用中のアプリに文字として貼り付けるmacOS・Windows向けの音声入力アプリです。ローカルモードでは音声認識がお使いのPC上で動きます。最新版は0.3.62（2026年12月18日）です。本記事は2026年12月25日に読んだDictivoのページに基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Dictivoは買い切り49米ドルのローカルAI音声入力アプリ（Mac／Windows）。Windows版インストーラーはコード署名がなく、試用状況の報告は送信されます。',
    twitterDescription: 'Dictivoで端末内に残るもの、送信される情報、Windowsに入れる前の確認点。',
    audience: '自分のPCで音声認識して文字入力したい、費用と通信内容を事前に知りたいMac・Windowsユーザー。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Dictivo レビュー',
    targetKeywords: [
      'dictivo レビュー',
      'dictivo アプリ',
      'オフライン 音声入力 mac',
      'オフライン 音声入力 windows',
      'dictivo 価格',
      'dictivo プライバシー',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**DictivoはショートカットでMacやWindows PC上の文字起こしができる音声入力アプリで、有料のクラウドモードも選べます。** **Windowsに入れる前の注意点：Dictivoによると、インストーラーはAuthenticode署名がありません。**',
    quickAnswerTop: {
      ja: {
        question: 'Dictivoはオフラインで使えますか？',
        answer: 'Dictivoによると使えます。モデルを一度ダウンロードすれば、ローカル入力、貼り付け、履歴、辞書はネットなしで動きます。モデル取得、更新確認、ライセンス認証、音声や文章を含まない短い報告、任意のCloud Fastでは通信します。',
        bullets: [
          '11言語の音声入力、または自動判定。',
          '7日間の試用後、全ローカルモデルは49米ドル（買い切り）。',
          'バージョン0.3.62、最終更新は2026年12月18日。',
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
        label: 'Dictivoとは',
        anchor: 'what-is-dictivo',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作環境と機能',
        anchor: 'key-features',
      },
      {
        label: 'PCの外に出るもの',
        anchor: 'privacy',
      },
      {
        label: '確認できなかったこと',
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
            text: 'Dictivoは、端末内の音声エンジンと任意のクラウドエンジンを持つMac・Windows向け音声入力アプリです。',
          },
          {
            type: 'plain-terms',
            text: 'ショートカットを押して話すと、入力中の場所に文字が出ます。ローカルモードでは音声をお使いのPCで処理します。',
          },
        ],
        items: [
          'ローカルモード：開発元によると音声と文字起こしは端末内に残ります。',
          '費用：Tinyモデルの無料枠か、12か月の更新付き49米ドルのライセンス。',
          '通信：利用統計をオフにしても初回起動と試用の節目は報告されます。',
          'Windows：EXEとMSIのインストーラーは未署名です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだDictivoのサイト、プライバシーポリシー、利用規約、ドキュメントに基づきます。PromptQuorumは導入・実行・計測をしていません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**Windowsの警告。** 未署名のインストーラーはSmartScreenやSmart App Controlに止められることがあります。Dictivoは保護を切らず、ブロックされたらサポートに連絡するよう案内しています。',
          '**統計設定と無関係の報告。** [プライバシーポリシー](https://dictivo.app/privacy/)は、初回起動の報告と試用の節目（ハッシュ化した端末ID、OS、バージョン。音声や文章は含まない）を記載しています。',
          '**Cloud Fastは別扱いです。** 録音はDictivoの中継サーバーから外部の音声認識事業者へ送られます。データ処理契約（DPA）は提供されていません。',
          '**更新は期間限定です。** 12か月後も手元の版は動きますが、新版には年24米ドルの更新が必要です。',
        ],
      },
      overview: {
        id: 'what-is-dictivo',
        title: 'Dictivoとは',
        content: [
          '**Dictivoは共通ショートカットで録音し、文字起こしして最前面のアプリに貼り付けます。** 履歴、ユーザー辞書、定型文は端末内に保存します。開発元は会議録音ツールではないとしています。',
          'ローカルモードには約75MBから3.1GBの8モデルがあります。0.3.62以降はアプリがPCを測定して自動で選び、第一候補はTheStage AIのTheWhisper Large v3 Turbo Q5（CC BY 4.0）です。Tinyはずっと無料で、他は試用かライセンスが必要です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**DictivoはサイトからMacのディスクイメージかWindowsのインストーラーを入手します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'macOS',
            '入手方法': '[ユニバーサルDMG](https://dictivo.app/)（ローカル入力はmacOS 13.3以降）',
          },
          {
            '項目': 'Windows',
            '入手方法': '[EXEまたはMSI](https://dictivo.app/)（Windows 10／11、x64のみ）',
          },
          {
            '項目': 'Homebrew',
            '入手方法': '`brew install --cask deepviewsdev/tap/dictivo`',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[dictivo.app](https://dictivo.app/)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[dictivo.app/privacy](https://dictivo.app/privacy/)',
          },
        ],
        note: 'Dictivo Localは49米ドルの買い切りで個人端末3台まで、14日以内は返金可。Cloud Fastは月8.99米ドルです。公開ソースコードの掲載はありません。',
      },
      features: {
        id: 'key-features',
        title: '動作環境と機能',
        content: [
          '**以下はDictivoのドキュメントによる情報で、当サイトでは検証していません。**',
        ],
        items: [
          '**CPU。** Apple SiliconとIntelのMac、x64のWindows。Windows ARM版はありません。',
          '**高速化。** Apple SiliconはMetal、Intel MacはCPU、WindowsはVulkanかCPU。',
          '**メモリ。** 最低要件なし。8GB未満では自動選択の上限はSmallです。',
          '**録音上限。** ローカルは20分、Cloud Fastは12分で停止します。',
          '**Cloud Fastのロック。** 新しい録音を端末内に留める設定です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'PCの外に出るもの',
        content: [
          '**プライバシーポリシー（2026年12月6日更新）によると、ローカルの録音と文字起こしは送信されません。** 利用統計は任意です。起動の約5秒後と24時間ごとに更新を確認し、ライセンス認証ではキー、端末ラベル、バージョンを送ります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは開発元の説明です。PromptQuorumは通信を調べていません。確認方法はDictivoが公開しています。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**精度と速度。** Dictivoは独自のMacベンチマークを公開していますが、再現していません。',
          '**通信の実態。** 記載の接続先をキャプチャで検証していません。',
          '**クラウド側の保存。** 事業者での削除は確認しないとDictivoは述べています。',
          '**ソースコード。** 公開リポジトリがないため監査できません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: [
          'ツール',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Handy](/ja/power-local-llm/handy-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'オープンソースのオフライン音声入力',
          },
          {
            'ツール': '[OpenWhispr](/ja/power-local-llm/openwhispr-review)',
            '対応環境': 'Mac, Windows, Linux, iOS',
            '価格／ライセンス': '一部無料／MIT',
            '主な違い': '会議メモとクラウドも対応',
          },
          {
            'ツール': '[Murmure](/ja/power-local-llm/murmure-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料 / AGPL-3.0',
            '主な違い': '任意のローカルAPIを持つローカル入力',
          },
        ],
        note: '買い切りとサポートならDictivo、オープンソース重視なら他の選択肢が向きます。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '仕事で使えますか？',
            a: '規約ではLocalライセンスの個人・業務・商用利用が認められています。機密内容を話す前に勤務先の規則を確認してください。',
          },
          {
            q: '運営はどこですか？',
            a: '利用規約によるとドイツで開発・運営され、領収書上の販売者は決済事業者です。',
          },
          {
            q: '試用にアカウントやカードは必要ですか？',
            a: 'Dictivoによると7日間の試用はどちらも不要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Dictivoは、買い切りでローカル音声入力を使いたく、クローズドソースを受け入れられるMac・Windowsユーザーに向いています。未署名ソフトを禁じる職場、Linux利用者、一切の送信を許せない場合は再考してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Dictivo公式サイト：機能と価格](https://dictivo.app/)',
          '[更新履歴：0.3.62（2026年12月18日）](https://dictivo.app/changelog/)',
          '[プライバシーポリシー](https://dictivo.app/privacy/)',
          '[利用規約](https://dictivo.app/terms/)',
          '[セキュリティと接続先](https://dictivo.app/security/)',
          '[インストールと削除](https://dictivo.app/docs/install-and-uninstall/)',
          '[モデルと言語](https://dictivo.app/docs/models-and-languages/)',
          '[更新とライセンス更新](https://dictivo.app/docs/updates-and-renewal/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Handy](/ja/power-local-llm/handy-review) — オープンソースのオフライン音声入力。',
          '[OpenWhispr](/ja/power-local-llm/openwhispr-review) — 音声入力と会議メモ。',
          '[Murmure](/ja/power-local-llm/murmure-review) — ローカル音声認識。',
          '[ローカルAIソフト一覧](/ja/directory)',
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
    title: 'Dictivo 评测：本地听写，Win 安装包未签名',
    seoTitle: 'Dictivo 评测：本地听写，Win 安装包未签名',
    intro: '[Dictivo](https://dictivo.app/) 是一款 macOS 和 Windows 听写应用，把你说的话以文字粘贴到正在使用的程序里。本地模式下，语音识别在你的电脑上运行。当前版本为 0.3.62（2026年12月18日）。本文依据 2026年12月25日阅读的 Dictivo 页面撰写；PromptQuorum 未安装或测试过该应用。',
    metaDescription: 'Dictivo 是 Mac 和 Windows 上的本地 AI 听写应用，一次性 49 美元。Windows 安装包没有代码签名，即使关闭使用统计，试用节点仍会上报。',
    twitterDescription: 'Dictivo：哪些数据留在本机、应用仍会上报什么，以及 Windows 安装前要知道的事。',
    audience: '想用本机语音识别进行听写、希望事先了解费用和联网情况的 Mac 与 Windows 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Dictivo 评测',
    targetKeywords: [
      'dictivo 评测',
      'dictivo 应用',
      'mac 离线听写',
      'windows 离线听写',
      'dictivo 价格',
      'dictivo 隐私',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dictivo 是一款按快捷键听写的应用，可在你的 Mac 或 Windows 电脑上转写，另有可选的付费云端模式。** **在 Windows 上安装前请注意：Dictivo 表示其安装包没有 Authenticode 签名。**',
    quickAnswerTop: {
      zh: {
        question: 'Dictivo 能离线使用吗？',
        answer: 'Dictivo 称可以：下载一次模型后，本地听写、粘贴、历史记录和词典无需联网。模型下载、更新检查、授权激活、不含音频和文字的简短报告以及可选的 Cloud Fast 仍会联网。',
        bullets: [
          '支持 11 种听写语言或自动检测。',
          '7 天试用后，一次性 49 美元解锁全部本地模型。',
          '版本 0.3.62，最后更新于 2026年12月18日。',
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
        label: '什么是 Dictivo？',
        anchor: 'what-is-dictivo',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求与功能',
        anchor: 'key-features',
      },
      {
        label: '哪些数据离开你的电脑',
        anchor: 'privacy',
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
            text: 'Dictivo 是一款带本机语音引擎和可选云端引擎的 Mac、Windows 桌面听写应用。',
          },
          {
            type: 'plain-terms',
            text: '按下快捷键说话，文字就出现在你正在输入的位置；本地模式下声音在你的电脑上处理。',
          },
        ],
        items: [
          '本地模式：厂商称音频和转写内容留在设备上。',
          '费用：Tiny 模型免费，或 49 美元授权并含 12 个月更新。',
          '网络：即使关闭使用统计，首次启动和试用节点仍会上报。',
          'Windows：EXE 和 MSI 安装包均未签名。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日阅读的 Dictivo 官网、隐私政策、使用条款和文档。PromptQuorum 未安装、运行或测量该应用。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**Windows 警告。** SmartScreen 或 Smart App Control 可能拦截未签名安装包；Dictivo 建议保持防护开启，若被拦截请联系支持。',
          '**与统计开关无关的上报。** [隐私政策](https://dictivo.app/privacy/)列出首次打开报告和试用节点，含哈希设备标识、平台和版本，不含音频或文字。',
          '**Cloud Fast 不同。** 录音会经 Dictivo 中转服务器发给第三方语音服务商；Dictivo 不提供数据处理协议。',
          '**更新有期限。** 12 个月后现有版本仍可用，新版本需每年 24 美元续订。',
        ],
      },
      overview: {
        id: 'what-is-dictivo',
        title: '什么是 Dictivo？',
        content: [
          '**Dictivo 通过全局快捷键录音、转写并粘贴到最前端应用。** 它在本地保存历史记录、个人词典和常用片段。厂商说明它不是会议录音工具。',
          '本地模式提供约 75 MB 到 3.1 GB 的八个模型。自 0.3.62 起应用会测试电脑并自动选择，首选为 TheStage AI 的 TheWhisper Large v3 Turbo Q5（CC BY 4.0）。Tiny 永久免费，其余需试用或授权。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Dictivo 从官网下载 Mac 磁盘映像或 Windows 安装包。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'macOS',
            '获取方式': '[通用 DMG](https://dictivo.app/)，本地听写需 macOS 13.3 及以上',
          },
          {
            '项目': 'Windows',
            '获取方式': '[EXE 或 MSI](https://dictivo.app/)，Windows 10 和 11，仅 x64',
          },
          {
            '项目': 'Homebrew',
            '获取方式': '`brew install --cask deepviewsdev/tap/dictivo`',
          },
          {
            '项目': '官网',
            '获取方式': '[dictivo.app](https://dictivo.app/)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[dictivo.app/privacy](https://dictivo.app/privacy/)',
          },
        ],
        note: 'Dictivo Local 一次性 49 美元，最多 3 台个人设备，14 天可退款；Cloud Fast 每月 8.99 美元。未列出公开源代码仓库。',
      },
      features: {
        id: 'key-features',
        title: '系统要求与功能',
        content: [
          '**以下信息来自 Dictivo 文档，本站未测试。**',
        ],
        items: [
          '**处理器。** Apple Silicon 和 Intel 的 Mac、x64 Windows；没有 Windows ARM 版。',
          '**加速。** Apple Silicon 用 Metal，Intel Mac 用 CPU，Windows 用 Vulkan 或 CPU。',
          '**内存。** 未设最低值；低于 8 GB 时自动选择的最大模型为 Small。',
          '**录音上限。** 本地录音 20 分钟停止，Cloud Fast 12 分钟。',
          '**锁定 Cloud Fast。** 开关可让新录音留在设备上。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '哪些数据离开你的电脑',
        content: [
          '**隐私政策（2026年12月6日更新）称本地录音和转写内容不会上传。** 使用统计为可选项。应用在启动约五秒后及每 24 小时检查更新；激活授权会发送密钥、设备标签和版本号。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为厂商说法。PromptQuorum 未检查网络流量；Dictivo 提供了自行核查的方法。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确率与速度。** Dictivo 发布了自有的 Mac 基准测试，本站未复现。',
          '**联网行为。** 未通过抓包核实文档列出的主机。',
          '**云端保存。** Dictivo 表示不核实服务商是否删除。',
          '**源代码。** 没有公开仓库，无法审计。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '开源离线听写',
          },
          {
            '工具': '[OpenWhispr](/zh/power-local-llm/openwhispr-review)',
            '平台': 'Mac, Windows, Linux, iOS',
            '价格 / 许可': '免费增值 / MIT',
            '主要区别': '另有会议笔记和云端选项',
          },
          {
            '工具': '[Murmure](/zh/power-local-llm/murmure-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可': '免费 / AGPL-3.0',
            '主要区别': '本地听写，可选本地 API',
          },
        ],
        note: '想要一次性付费并有支持选 Dictivo；更看重开源则选其他工具。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '工作中可以用吗？',
            a: '条款允许 Local 授权用于个人、职业和商业用途。口述机密内容前请确认单位规定。',
          },
          {
            q: '谁在运营 Dictivo？',
            a: '使用条款称其在德国开发和运营；收据上的卖方是支付服务商。',
          },
          {
            q: '试用需要账户或银行卡吗？',
            a: 'Dictivo 称 7 天试用两者都不需要。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Dictivo 适合想一次性付费使用本地听写、接受闭源软件的 Mac 和 Windows 用户。如果单位禁止未签名的 Windows 软件、需要 Linux，或完全不接受任何上报，请再考虑。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Dictivo 官网：功能与价格](https://dictivo.app/)',
          '[更新日志：0.3.62（2026年12月18日）](https://dictivo.app/changelog/)',
          '[隐私政策](https://dictivo.app/privacy/)',
          '[使用条款](https://dictivo.app/terms/)',
          '[安全与联网主机](https://dictivo.app/security/)',
          '[安装与卸载](https://dictivo.app/docs/install-and-uninstall/)',
          '[模型与语言](https://dictivo.app/docs/models-and-languages/)',
          '[更新与续订](https://dictivo.app/docs/updates-and-renewal/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Handy](/zh/power-local-llm/handy-review) — 开源离线听写。',
          '[OpenWhispr](/zh/power-local-llm/openwhispr-review) — 听写与会议笔记。',
          '[Murmure](/zh/power-local-llm/murmure-review) — 本地语音转文字。',
          '[本地 AI 软件目录](/zh/directory)',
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
    title: 'Dictivo: إملاء محلي لكن مثبّت ويندوز غير موقّع رقميًا',
    seoTitle: 'Dictivo: إملاء محلي لكن مثبّت ويندوز غير موقّع رقميًا',
    intro: '[Dictivo](https://dictivo.app/) تطبيق إملاء لنظامي macOS وويندوز يلصق كلامك نصًا في التطبيق الذي تستخدمه. في الوضع المحلي يعمل التعرف على الكلام على حاسوبك. الإصدار الحالي 0.3.62 بتاريخ 18 ديسمبر 2026. تستند هذه المراجعة إلى صفحات Dictivo المقروءة في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'مراجعة Dictivo: إملاء بذكاء اصطناعي محلي على Mac وويندوز بـ49 دولارًا مرة واحدة. مثبّت ويندوز غير موقّع، وتُرسل تقارير التجربة.',
    twitterDescription: 'ما الذي يبقى على الجهاز في Dictivo وما الذي يُرسل وما يجب معرفته قبل التثبيت على ويندوز.',
    audience: 'مستخدمو Mac وويندوز الذين يريدون الإملاء بالتعرف على الكلام على حواسيبهم ومعرفة التكلفة والاتصالات مسبقًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Dictivo',
    targetKeywords: [
      'مراجعة dictivo',
      'تطبيق dictivo',
      'إملاء دون اتصال mac',
      'إملاء دون اتصال ويندوز',
      'سعر dictivo',
      'خصوصية dictivo',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dictivo أداة إملاء باختصار لوحة المفاتيح يمكنها النسخ على جهاز Mac أو حاسوب ويندوز، مع وضع سحابي مدفوع اختياري.** **قبل التثبيت على ويندوز: تقول Dictivo إن مثبّتها غير موقّع بتوقيع Authenticode.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Dictivo دون اتصال؟',
        answer: 'بحسب Dictivo نعم: بعد تنزيل نموذج مرة واحدة يعمل الإملاء المحلي واللصق والسجل والقاموس دون شبكة. وتُستخدم الشبكة لتنزيل النماذج وفحص التحديثات وتفعيل الرخصة وتقارير قصيرة بلا صوت أو نص وخدمة Cloud Fast الاختيارية.',
        bullets: [
          '11 لغة للإملاء أو كشف تلقائي.',
          '49 دولارًا مرة واحدة لكل النماذج المحلية بعد تجربة 7 أيام.',
          'الإصدار 0.3.62، آخر تحديث في 18 ديسمبر 2026.',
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
        label: 'ما هو Dictivo؟',
        anchor: 'what-is-dictivo',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات والميزات',
        anchor: 'key-features',
      },
      {
        label: 'ما الذي يغادر حاسوبك',
        anchor: 'privacy',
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
            text: 'Dictivo تطبيق إملاء لـ Mac وويندوز بمحرك كلام على الجهاز ومحرك سحابي اختياري.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط اختصارًا وتتحدث فيظهر النص حيث تكتب؛ وفي الوضع المحلي يُعالج الصوت على حاسوبك.',
          },
        ],
        items: [
          'الوضع المحلي: تقول الشركة إن الصوت والنصوص تبقى على الجهاز.',
          'التكلفة: فئة مجانية بنموذج Tiny أو رخصة بـ49 دولارًا مع 12 شهرًا من التحديثات.',
          'الشبكة: يُبلَّغ عن أول تشغيل ومراحل التجربة حتى مع إيقاف إحصاءات الاستخدام.',
          'ويندوز: مثبّتا EXE وMSI غير موقّعين.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يستند إلى موقع Dictivo وسياسة الخصوصية وشروط الاستخدام والوثائق المقروءة في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**تحذيرات ويندوز.** قد يوقف SmartScreen أو Smart App Control مثبّتًا غير موقّع؛ وتنصح Dictivo بإبقاء الحماية مفعّلة والتواصل مع الدعم عند الحظر.',
          '**تقارير لا يوقفها إعداد الإحصاءات.** تذكر [سياسة الخصوصية](https://dictivo.app/privacy/) تقرير أول تشغيل ومراحل التجربة بمعرّف جهاز مُجزّأ والمنصة والإصدار، دون صوت أو نص.',
          '**Cloud Fast مختلف.** يُرسل التسجيل إلى خادم وسيط لدى Dictivo ثم إلى مزودي تعرّف على الكلام خارجيين، ولا توفر Dictivo اتفاقية معالجة بيانات.',
          '**التحديثات محددة المدة.** بعد 12 شهرًا يستمر إصدارك بالعمل، والإصدارات الأحدث تتطلب تجديدًا بـ24 دولارًا سنويًا.',
        ],
      },
      overview: {
        id: 'what-is-dictivo',
        title: 'ما هو Dictivo؟',
        content: [
          '**يسجّل Dictivo عبر اختصار عام وينسخ الكلام ثم يلصقه في التطبيق الأمامي.** ويحتفظ محليًا بسجل وقاموس شخصي ومقاطع جاهزة. وتقول الشركة إنه ليس مسجّل اجتماعات.',
          'يقدم الوضع المحلي ثمانية نماذج من نحو 75 ميغابايت إلى 3.1 جيجابايت. ومنذ 0.3.62 يقيس التطبيق حاسوبك ويختار، وخياره الأول TheWhisper Large v3 Turbo Q5 من TheStage AI (برخصة CC BY 4.0). ويبقى Tiny مجانيًا، أما البقية فتحتاج التجربة أو الرخصة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُنزَّل Dictivo من موقعه كصورة قرص لـ Mac أو مثبّت لويندوز.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'طريقة الحصول عليه': '[DMG شامل](https://dictivo.app/)، والإملاء المحلي من macOS 13.3',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول عليه': '[EXE أو MSI](https://dictivo.app/)، ويندوز 10 و11 بمعمارية x64 فقط',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول عليه': '`brew install --cask deepviewsdev/tap/dictivo`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[dictivo.app](https://dictivo.app/)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول عليه': '[dictivo.app/privacy](https://dictivo.app/privacy/)',
          },
        ],
        note: 'يكلف Dictivo Local 49 دولارًا مرة واحدة لثلاثة أجهزة شخصية كحد أقصى مع استرداد خلال 14 يومًا؛ وCloud Fast بـ8.99 دولارات شهريًا. لا يوجد مستودع شيفرة عام معلن.',
      },
      features: {
        id: 'key-features',
        title: 'المتطلبات والميزات',
        content: [
          '**هذه المعلومات من وثائق Dictivo ولم تُختبر هنا.**',
        ],
        items: [
          '**المعالجات.** أجهزة Mac بمعالجات Apple Silicon وIntel وويندوز x64؛ لا توجد نسخة لويندوز ARM.',
          '**التسريع.** Metal على Apple Silicon، والمعالج على Mac بمعالج Intel، وVulkan أو المعالج على ويندوز.',
          '**الذاكرة.** لا حد أدنى؛ وتحت 8 جيجابايت يكون أكبر نموذج يختاره تلقائيًا Small.',
          '**حدود التسجيل.** يتوقف المحلي بعد 20 دقيقة وCloud Fast بعد 12.',
          '**قفل Cloud Fast.** مفتاح يبقي التسجيلات الجديدة على الجهاز.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ما الذي يغادر حاسوبك',
        content: [
          '**وفق سياسة الخصوصية (المحدّثة في 6 ديسمبر 2026) لا تُرفع التسجيلات والنصوص المحلية.** إحصاءات الاستخدام اختيارية. يفحص التطبيق التحديثات بعد نحو خمس ثوانٍ من التشغيل ثم كل 24 ساعة، ويرسل تفعيل الرخصة المفتاح ووسم الجهاز والإصدار.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الشركة. لم تفحص PromptQuorum حركة الشبكة، وتشرح Dictivo كيف تتحقق بنفسك.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** تنشر Dictivo قياسها الخاص على Mac ولم يُعد إنتاجه هنا.',
          '**سلوك الشبكة.** لم تُتحقق الخوادم الموثقة بالتقاط الحركة.',
          '**الاحتفاظ في السحابة.** تقول Dictivo إنها لا تتحقق من الحذف لدى المزودين.',
          '**الشيفرة المصدرية.** لا يمكن تدقيق التطبيق دون مستودع عام.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'المنصات',
          'السعر / الرخصة',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الرئيسي': 'إملاء مفتوح المصدر دون اتصال',
          },
          {
            'الأداة': '[OpenWhispr](/ar/power-local-llm/openwhispr-review)',
            'المنصات': 'Mac, Windows, Linux, iOS',
            'السعر / الرخصة': 'مجاني جزئيًا / MIT',
            'الفرق الرئيسي': 'يضيف ملاحظات الاجتماعات والسحابة',
          },
          {
            'الأداة': '[Murmure](/ar/power-local-llm/murmure-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الرخصة': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'إملاء محلي مع API محلي اختياري',
          },
        ],
        note: 'اختر Dictivo لرخصة مدفوعة مرة واحدة مع دعم، واختر غيره إن كان المصدر المفتوح أهم.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني استخدامه في العمل؟',
            a: 'تسمح الشروط بالاستخدام الشخصي والمهني والتجاري لرخصة Local. راجع قواعد جهة عملك قبل إملاء مواد سرية.',
          },
          {
            q: 'من يدير Dictivo؟',
            a: 'تقول الشروط إنه يُطوَّر ويُدار من ألمانيا، والبائع على الإيصال مزود دفع.',
          },
          {
            q: 'هل تتطلب التجربة حسابًا أو بطاقة؟',
            a: 'لا، تقول Dictivo إن تجربة الأيام السبعة لا تتطلب أيًا منهما.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Dictivo مستخدمي Mac وويندوز الذين يريدون إملاءً محليًا بدفعة واحدة ويقبلون برنامجًا مغلق المصدر. فكّر جيدًا إن كانت مؤسستك تمنع البرامج غير الموقّعة أو تحتاج Linux أو لا تقبل أي تقارير صادرة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الصفحة الرئيسية لـ Dictivo: الميزات والأسعار](https://dictivo.app/)',
          '[سجل التغييرات: 0.3.62 في 18 ديسمبر 2026](https://dictivo.app/changelog/)',
          '[سياسة الخصوصية](https://dictivo.app/privacy/)',
          '[شروط الاستخدام](https://dictivo.app/terms/)',
          '[الأمان والخوادم المتصلة](https://dictivo.app/security/)',
          '[التثبيت والإزالة](https://dictivo.app/docs/install-and-uninstall/)',
          '[النماذج واللغات](https://dictivo.app/docs/models-and-languages/)',
          '[التحديثات والتجديد](https://dictivo.app/docs/updates-and-renewal/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Handy](/ar/power-local-llm/handy-review) — إملاء مفتوح المصدر دون اتصال.',
          '[OpenWhispr](/ar/power-local-llm/openwhispr-review) — الإملاء وملاحظات الاجتماعات.',
          '[Murmure](/ar/power-local-llm/murmure-review) — تحويل الكلام إلى نص محليًا.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)',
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
    title: 'Dictivo: 로컬 받아쓰기, Windows 설치본 미서명',
    seoTitle: 'Dictivo: 로컬 받아쓰기, Windows 설치본 미서명',
    intro: '[Dictivo](https://dictivo.app/)는 말한 내용을 사용 중인 앱에 텍스트로 붙여 넣는 macOS·Windows용 받아쓰기 앱입니다. 로컬 모드에서는 음성 인식이 컴퓨터에서 실행됩니다. 현재 버전은 2026년 12월 18일의 0.3.62입니다. 이 리뷰는 2026년 12월 25일에 읽은 Dictivo 페이지를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Dictivo는 Mac·Windows용 로컬 AI 받아쓰기 앱으로 49달러 일시불입니다. Windows 설치 파일은 코드 서명이 없고 체험 단계는 보고됩니다.',
    twitterDescription: 'Dictivo에서 기기에 남는 것, 앱이 여전히 보고하는 것, Windows 설치 전 확인 사항.',
    audience: '자신의 컴퓨터에서 음성 인식으로 받아쓰고 비용과 통신 내용을 미리 알고 싶은 Mac·Windows 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Dictivo 리뷰',
    targetKeywords: [
      'dictivo 리뷰',
      'dictivo 앱',
      '오프라인 받아쓰기 mac',
      '오프라인 받아쓰기 windows',
      'dictivo 가격',
      'dictivo 개인정보',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dictivo는 단축키로 Mac이나 Windows PC에서 전사할 수 있는 받아쓰기 앱이며 유료 클라우드 모드를 선택할 수 있습니다.** **Windows에 설치하기 전에 확인하십시오. Dictivo는 설치 파일에 Authenticode 서명이 없다고 밝힙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Dictivo는 오프라인에서 작동합니까?',
        answer: 'Dictivo에 따르면 그렇습니다. 모델을 한 번 내려받으면 로컬 받아쓰기, 붙여넣기, 기록, 사전이 네트워크 없이 작동합니다. 모델 다운로드, 업데이트 확인, 라이선스 활성화, 음성·텍스트가 없는 짧은 보고, 선택형 Cloud Fast에는 네트워크를 씁니다.',
        bullets: [
          '11개 받아쓰기 언어 또는 자동 감지.',
          '7일 체험 후 모든 로컬 모델은 49달러 일시불.',
          '버전 0.3.62, 최종 업데이트 2026년 12월 18일.',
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
        label: '설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Dictivo란 무엇입니까?',
        anchor: 'what-is-dictivo',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사양과 기능',
        anchor: 'key-features',
      },
      {
        label: '컴퓨터 밖으로 나가는 것',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 내용',
        anchor: 'who-should-not-use',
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
            text: 'Dictivo는 기기 내 음성 엔진과 선택형 클라우드 엔진을 갖춘 Mac·Windows 데스크톱 받아쓰기 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '단축키를 누르고 말하면 입력 중인 곳에 글자가 나타나며, 로컬 모드에서는 소리를 컴퓨터에서 처리합니다.',
          },
        ],
        items: [
          '로컬 모드: 제작사에 따르면 음성과 전사문은 기기에 남습니다.',
          '비용: Tiny 모델 무료 또는 12개월 업데이트가 포함된 49달러 라이선스.',
          '네트워크: 사용 통계를 꺼도 첫 실행과 체험 단계는 보고됩니다.',
          'Windows: EXE·MSI 설치 파일은 서명이 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 Dictivo 웹사이트, 개인정보 처리방침, 이용약관, 문서를 바탕으로 합니다. PromptQuorum은 설치·실행·측정을 하지 않았습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인 사항',
        items: [
          '**Windows 경고.** 서명 없는 설치 파일은 SmartScreen이나 Smart App Control이 막을 수 있습니다. Dictivo는 보호를 켜 둔 채 차단되면 지원팀에 문의하라고 안내합니다.',
          '**통계 설정과 무관한 보고.** [개인정보 처리방침](https://dictivo.app/privacy/)에는 첫 실행 보고와 체험 단계(해시 처리한 기기 식별자, 플랫폼, 버전. 음성·텍스트 없음)가 적혀 있습니다.',
          '**Cloud Fast는 다릅니다.** 녹음이 Dictivo 중계 서버를 거쳐 외부 음성 인식 업체로 전송되며, Dictivo는 데이터 처리 계약을 제공하지 않습니다.',
          '**업데이트 기간이 제한됩니다.** 12개월 후에도 현재 버전은 작동하지만 새 버전은 연 24달러 갱신이 필요합니다.',
        ],
      },
      overview: {
        id: 'what-is-dictivo',
        title: 'Dictivo란 무엇입니까?',
        content: [
          '**Dictivo는 전역 단축키로 녹음하고 전사해 맨 앞 앱에 붙여 넣습니다.** 기록, 사용자 사전, 자주 쓰는 문구를 로컬에 보관합니다. 제작사는 회의 녹음기가 아니라고 설명합니다.',
          '로컬 모드에는 약 75MB에서 3.1GB까지 여덟 개 모델이 있습니다. 0.3.62부터 앱이 컴퓨터를 측정해 선택하며 첫 번째 선택은 TheStage AI의 TheWhisper Large v3 Turbo Q5(CC BY 4.0)입니다. Tiny는 계속 무료이고 나머지는 체험이나 라이선스가 필요합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Dictivo는 웹사이트에서 Mac 디스크 이미지나 Windows 설치 파일로 받습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'macOS',
            '받는 방법': '[유니버설 DMG](https://dictivo.app/), 로컬 받아쓰기는 macOS 13.3 이상',
          },
          {
            '항목': 'Windows',
            '받는 방법': '[EXE 또는 MSI](https://dictivo.app/), Windows 10·11, x64 전용',
          },
          {
            '항목': 'Homebrew',
            '받는 방법': '`brew install --cask deepviewsdev/tap/dictivo`',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[dictivo.app](https://dictivo.app/)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[dictivo.app/privacy](https://dictivo.app/privacy/)',
          },
        ],
        note: 'Dictivo Local은 49달러 일시불로 개인 기기 3대까지, 14일 내 환불됩니다. Cloud Fast는 월 8.99달러입니다. 공개 소스 저장소는 안내되지 않습니다.',
      },
      features: {
        id: 'key-features',
        title: '요구 사양과 기능',
        content: [
          '**다음은 Dictivo 문서의 정보이며 여기서 검증하지 않았습니다.**',
        ],
        items: [
          '**프로세서.** Apple Silicon·Intel Mac과 x64 Windows. Windows ARM 버전은 없습니다.',
          '**가속.** Apple Silicon은 Metal, Intel Mac은 CPU, Windows는 Vulkan 또는 CPU.',
          '**메모리.** 최소 사양은 없으며 8GB 미만에서는 자동 선택 최대 모델이 Small입니다.',
          '**녹음 제한.** 로컬은 20분, Cloud Fast는 12분에 멈춥니다.',
          '**Cloud Fast 잠금.** 새 녹음을 기기에 남기는 스위치입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '컴퓨터 밖으로 나가는 것',
        content: [
          '**개인정보 처리방침(2026년 12월 6일 갱신)에 따르면 로컬 녹음과 전사문은 업로드되지 않습니다.** 사용 통계는 선택 사항입니다. 앱은 실행 약 5초 후와 24시간마다 업데이트를 확인하며, 라이선스 활성화 시 키, 기기 표시 이름, 버전을 보냅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '제작사의 설명입니다. PromptQuorum은 네트워크 통신을 점검하지 않았으며, Dictivo가 직접 확인하는 방법을 안내합니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**정확도와 속도.** Dictivo의 자체 Mac 벤치마크는 여기서 재현하지 않았습니다.',
          '**네트워크 동작.** 문서의 접속 대상을 패킷 캡처로 확인하지 않았습니다.',
          '**클라우드 보관.** Dictivo는 업체의 삭제를 검증하지 않는다고 밝힙니다.',
          '**소스 코드.** 공개 저장소가 없어 감사할 수 없습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '도구',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '오픈소스 오프라인 받아쓰기',
          },
          {
            '도구': '[OpenWhispr](/ko/power-local-llm/openwhispr-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS',
            '가격 / 라이선스': '부분 무료 / MIT',
            '주요 차이': '회의 노트와 클라우드 추가',
          },
          {
            '도구': '[Murmure](/ko/power-local-llm/murmure-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '선택형 로컬 API가 있는 받아쓰기',
          },
        ],
        note: '일시불 라이선스와 지원을 원하면 Dictivo, 오픈소스가 더 중요하면 다른 도구가 맞습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '업무에 사용할 수 있습니까?',
            a: '약관은 Local 라이선스의 개인·업무·상업적 사용을 허용합니다. 기밀 내용을 말하기 전에 회사 규정을 확인하십시오.',
          },
          {
            q: '누가 운영합니까?',
            a: '이용약관에 따르면 독일에서 개발·운영하며, 영수증의 판매자는 결제 업체입니다.',
          },
          {
            q: '체험에 계정이나 카드가 필요합니까?',
            a: 'Dictivo에 따르면 7일 체험에는 둘 다 필요 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Dictivo는 일시불로 로컬 받아쓰기를 원하고 폐쇄형 소프트웨어를 받아들이는 Mac·Windows 사용자에게 맞습니다. 서명 없는 Windows 프로그램을 막는 조직, Linux 사용자, 어떤 전송도 허용할 수 없는 경우에는 다시 생각하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Dictivo 홈페이지: 기능과 가격](https://dictivo.app/)',
          '[변경 기록: 0.3.62 (2026년 12월 18일)](https://dictivo.app/changelog/)',
          '[개인정보 처리방침](https://dictivo.app/privacy/)',
          '[이용약관](https://dictivo.app/terms/)',
          '[보안과 접속 대상](https://dictivo.app/security/)',
          '[설치와 제거](https://dictivo.app/docs/install-and-uninstall/)',
          '[모델과 언어](https://dictivo.app/docs/models-and-languages/)',
          '[업데이트와 갱신](https://dictivo.app/docs/updates-and-renewal/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Handy](/ko/power-local-llm/handy-review) — 오픈소스 오프라인 받아쓰기.',
          '[OpenWhispr](/ko/power-local-llm/openwhispr-review) — 받아쓰기와 회의 노트.',
          '[Murmure](/ko/power-local-llm/murmure-review) — 로컬 음성 인식.',
          '[로컬 AI 소프트웨어 목록](/ko/directory)',
        ],
      },
    },
  },
}
