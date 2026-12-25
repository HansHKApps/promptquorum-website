// VocaMac Review (on-device dictation for Apple Silicon Macs)
// Slug: vocamac-review. Companion to: voiceink-review, fluidvoice-review, handy-review, vocalinux-review.
// Sources (all read 2026-12-25, no hands-on testing): vocamac.com, vocamac.com/privacy/, github.com/VocaHQ/vocamac
// (README, LICENSE, release v1.4.0 of 2026-12-24, issue #464 as a user report). Free software, no prices. No founder badge. HQ not stated.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://vocamac.com',
    nugget: {
      angle: 'recording saved before transcription',
      fact: 'VocaMac saves each recording to the Mac before transcribing it, deletes the audio after a successful dictation by default and keeps it when a dictation fails.',
      sourceUrl: 'https://vocamac.com/privacy/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'VocaMac Saves Audio Before Transcribing: Check First',
    seoTitle: 'VocaMac Saves Audio Before Transcribing: Check First',
    intro: '[VocaMac](https://vocamac.com) is a free, open-source dictation app for Apple Silicon Macs: hold a key, speak, release, and the text appears at your cursor. This review is based on the official website, its privacy policy and the project\'s GitHub repository, releases and issue tracker, checked on 25 December 2026; PromptQuorum has not installed or tested VocaMac.',
    metaDescription: 'VocaMac review: free on-device dictation for Apple Silicon Macs. History is on by default and audio is saved before transcription. Check this first.',
    twitterDescription: 'VocaMac is free local dictation for Apple Silicon Macs. It saves each recording before transcribing and keeps history by default.',
    audience: 'Mac users who want to know what VocaMac stores, which engines it offers and when anything leaves the computer.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'VocaMac review',
    targetKeywords: [
      'vocamac review',
      'vocamac',
      'vocamac.com',
      'vocamac dictation',
      'free mac dictation app apple silicon',
      'parakeet dictation mac',
      'open source voice to text mac',
    ],
    current_models_mentioned: [
      'Parakeet',
      'Whisper',
      'Apple Speech',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**VocaMac transcribes on your Mac, and its [privacy policy](https://vocamac.com/privacy/) says each recording is saved to disk before transcription so a crash cannot lose it.** **By default the audio is deleted after a successful dictation, while the text stays in history for 30 days.**',
    quickAnswerTop: {
      en: {
        question: 'Does VocaMac send my voice to a cloud?',
        answer: 'Not by default, per the maker: speech models run on the Mac. An optional Custom Endpoint uploads recordings to a server you run yourself.',
        bullets: [
          'Free and AGPL-3.0, with no account and no telemetry, per the maker.',
          'Needs an Apple Silicon Mac on macOS 14 or later.',
          'Engines include Parakeet, Whisper and Apple Speech.',
          'History is on by default and can be shortened or turned off.',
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
        label: 'Before You Install VocaMac',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is VocaMac?',
        anchor: 'what-is-vocamac',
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
            text: 'VocaMac is a Mac menu-bar app that types what you say into any app using speech recognition on the computer.',
          },
          {
            type: 'plain-terms',
            text: 'You hold a key, talk and let go, and your words land where the cursor is.',
          },
        ],
        items: [
          'Maintenance: version 1.4.0 was released on 24 December 2026, which is also the last upstream update.',
          'Engines: Parakeet, Whisper, Apple Speech on macOS 26 and several sherpa-onnx models.',
          'Languages: the website says 43 can be pinned, and each model covers its own set.',
          'Extras: file and system-audio transcription, dictionary, snippets, styles, Command Mode and a command-line tool.',
          'Maker: VocaHQ, per the privacy policy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the maker\'s website, privacy policy, repository and public issues. PromptQuorum has not installed, run or benchmarked VocaMac, so accuracy and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install VocaMac',
        content: '**Check the history settings before you dictate anything sensitive.**',
        items: [
          'Not said up front: per the [privacy policy](https://vocamac.com/privacy/), a failed dictation keeps its audio so you can retry it, and history entries are kept for 30 days unless you change that.',
          'Known problem, as a user report open on 25 December 2026: [the microphone sometimes failing to start](https://github.com/VocaHQ/vocamac/issues/464).',
          'Be careful: it asks for Microphone, Accessibility and Input Monitoring; with Accessibility it also reads text around the cursor, which the maker says stays on the Mac.',
          'Alternatives: [VoiceInk](/power-local-llm/voiceink-review), [FluidVoice](/power-local-llm/fluidvoice-review) or [Handy](/power-local-llm/handy-review).',
          'What this page adds: storage behaviour, network connections and the open report in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-vocamac',
        title: 'What Is VocaMac?',
        content: [
          '**VocaMac lives in the menu bar and offers more than one speech engine, so you can trade speed, language coverage and memory use.** Words can appear in a small overlay while you speak, and you can select text and say what to change.',
          'The code is public at [VocaHQ/vocamac](https://github.com/VocaHQ/vocamac) under AGPL-3.0. The same team lists a separate Linux tool, [VocaLinux](/power-local-llm/vocalinux-review).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**VocaMac is downloaded as a DMG from the website or GitHub Releases, or installed with Homebrew.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'DMG',
            'How to get it': '[VocaMac-1.4.0-arm64.dmg](https://github.com/VocaHQ/vocamac/releases/download/v1.4.0/VocaMac-1.4.0-arm64.dmg), signed and notarized per the maker',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew tap vocahq/vocamac`, `brew trust vocahq/vocamac`, `brew install --cask vocamac`',
          },
          {
            Option: 'Website',
            'How to get it': '[vocamac.com](https://vocamac.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[vocamac.com/privacy](https://vocamac.com/privacy/), updated 1 November 2026',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/VocaHQ/vocamac), AGPL-3.0',
          },
          {
            Option: 'Price',
            'How to get it': 'Free',
          },
        ],
        note: 'Current version 1.4.0, released on 24 December 2026; that is also the last upstream update. Requires macOS 14 or later on Apple Silicon.',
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
            Item: 'Speech engines',
            'What the sources say': 'Parakeet, Whisper, Apple Speech (macOS 26 or later), sherpa-onnx models',
          },
          {
            Item: 'Model downloads',
            'What the sources say': 'About 44 MB to 2.9 GB; a small Whisper model is included',
          },
          {
            Item: 'Languages',
            'What the sources say': '43 selectable or automatic detection, depending on the model; Japanese, Chinese and Korean via SenseVoice',
          },
          {
            Item: 'Live text',
            'What the sources say': 'Yes, in a small overlay',
          },
          {
            Item: 'CPU use',
            'What the sources say': 'Some models are CPU-only; others use the Neural Engine or GPU',
          },
          {
            Item: 'Local API server',
            'What the sources say': 'Not stated; a command-line transcriber is included',
          },
        ],
        note: 'Intel Macs are not supported.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The maker says VocaHQ collects no data: no account, analytics, advertising or telemetry.** The [privacy policy](https://vocamac.com/privacy/) says audio is transcribed on the Mac and history is never uploaded or synced. You can delete all entries, keep them from one day to forever or turn history off.',
          'Network connections named there: model downloads (mainly Hugging Face), an update check against GitHub, an optional Custom Endpoint that receives your recordings and optional remote cleanup that receives transcript text only. Both optional features are off until you set them up, and a crash report is sent only if you submit it.',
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
            App: '[VoiceInk](/power-local-llm/voiceink-review)',
            Platforms: 'Mac',
            'Price / license': 'Paid / GPL-3.0 source',
            'Key difference': 'Whisper and Parakeet, with an iPhone app sold separately',
          },
          {
            App: '[FluidVoice](/power-local-llm/fluidvoice-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Local speech models and optional local text cleanup',
          },
          {
            App: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Simpler, and also runs on Windows and Linux',
          },
        ],
        note: 'Details come from our directory entries; check each project. None was tested against VocaMac.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does VocaMac work on an Intel Mac?',
            a: 'No. The maker lists Apple Silicon and macOS 14 or later.',
          },
          {
            q: 'Does it work offline?',
            a: 'The website says audio stays on the Mac and works offline after the model download.',
          },
          {
            q: 'Can it transcribe files?',
            a: 'Yes, the README lists audio and video files and system audio recording.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'VocaMac is a free, open Mac dictation app with a wide choice of on-device engines and a detailed privacy policy. Its limits are the Apple Silicon requirement, history that is on by default, audio written to disk before transcription and an open report about microphone startup. It suits people who want to pick their model; for Windows or Linux, look at Handy.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[vocamac.com](https://vocamac.com) — features, models and requirements, read 25 December 2026.',
          '[Privacy policy](https://vocamac.com/privacy/) — storage and network connections.',
          '[GitHub repository](https://github.com/VocaHQ/vocamac) and [releases](https://github.com/VocaHQ/vocamac/releases) — version 1.4.0 of 24 December 2026, licence.',
          'Issue [464](https://github.com/VocaHQ/vocamac/issues/464) — user report, open on 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[VoiceInk](/power-local-llm/voiceink-review) — paid Mac dictation with local models.',
          '[FluidVoice](/power-local-llm/fluidvoice-review) — open-source Mac dictation with text cleanup.',
          '[Handy](/power-local-llm/handy-review) — cross-platform local dictation.',
          '[VocaLinux](/power-local-llm/vocalinux-review) — the Linux sibling.',
          '[Local AI App Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'VocaMac Saves Audio Before Transcribing: Check First',
      description: 'VocaMac review: free on-device dictation for Apple Silicon Macs. History is on by default and audio is saved before transcription. Check this first.',
      url: 'https://www.promptquorum.com/power-local-llm/vocamac-review',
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
          name: 'VocaMac',
          operatingSystem: 'macOS 14 or later',
          softwareVersion: '1.4.0',
          license: 'AGPL-3.0',
          url: 'https://vocamac.com',
        },
        {
          '@type': 'Thing',
          name: 'Local AI dictation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/vocamac-review',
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
          name: 'VocaMac Review',
          item: 'https://www.promptquorum.com/power-local-llm/vocamac-review',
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
    title: 'VocaMac speichert Audio vor dem Tippen: erst prüfen',
    seoTitle: 'VocaMac speichert Audio vor dem Tippen: erst prüfen',
    intro: '[VocaMac](https://vocamac.com) ist eine kostenlose, quelloffene Diktier-App für Macs mit Apple Silicon: Taste halten, sprechen, loslassen, und der Text erscheint am Cursor. Grundlage sind die offizielle Website, die Datenschutzerklärung sowie Repository, Releases und Issues auf GitHub, geprüft am 25. Dezember 2026; PromptQuorum hat VocaMac weder installiert noch getestet.',
    metaDescription: 'VocaMac: kostenloses lokales Diktat für Macs mit Apple Silicon. Der Verlauf ist standardmäßig an, Audio wird vor der Transkription gespeichert.',
    twitterDescription: 'VocaMac ist kostenloses lokales Diktat für Apple-Silicon-Macs. Jede Aufnahme wird vor der Transkription gespeichert, der Verlauf ist standardmäßig an.',
    audience: 'Für Mac-Nutzer, die wissen wollen, was VocaMac speichert, welche Engines es bietet und wann etwas den Rechner verlässt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'VocaMac Test',
    targetKeywords: [
      'vocamac',
      'vocamac.com',
      'vocamac diktat',
      'vocamac erfahrungen',
      'kostenlose diktier app mac apple silicon',
      'parakeet diktat mac',
      'spracheingabe mac open source',
    ],
    current_models_mentioned: [
      'Parakeet',
      'Whisper',
      'Apple Speech',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**VocaMac transkribiert auf Ihrem Mac, und laut [Datenschutzerklärung](https://vocamac.com/privacy/) wird jede Aufnahme vor der Transkription gespeichert, damit ein Absturz sie nicht vernichtet.** **Standardmäßig wird das Audio nach erfolgreichem Diktat gelöscht, der Text bleibt 30 Tage im Verlauf.**',
    quickAnswerTop: {
      de: {
        question: 'Schickt VocaMac meine Stimme in eine Cloud?',
        answer: 'Laut Anbieter standardmäßig nicht: Die Sprachmodelle laufen auf dem Mac. Ein optionaler Custom Endpoint lädt Aufnahmen auf einen von Ihnen betriebenen Server.',
        bullets: [
          'Kostenlos, AGPL-3.0, laut Anbieter ohne Konto und Telemetrie.',
          'Braucht einen Mac mit Apple Silicon und macOS 14 oder neuer.',
          'Engines sind unter anderem Parakeet, Whisper und Apple Speech.',
          'Der Verlauf ist standardmäßig an und lässt sich verkürzen oder abschalten.',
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
        label: 'Bevor Sie VocaMac installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist VocaMac?',
        anchor: 'what-is-vocamac',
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
            text: 'VocaMac ist eine Mac-Menüleisten-App, die Gesprochenes per Spracherkennung auf dem Rechner in jede App tippt.',
          },
          {
            type: 'plain-terms',
            text: 'Taste halten, sprechen, loslassen, und die Wörter landen dort, wo der Cursor steht.',
          },
        ],
        items: [
          'Pflege: Version 1.4.0 erschien am 24. Dezember 2026, zugleich die letzte Aktualisierung.',
          'Engines: Parakeet, Whisper, Apple Speech ab macOS 26 und mehrere sherpa-onnx-Modelle.',
          'Sprachen: Laut Website lassen sich 43 festlegen; jedes Modell deckt eigene ab.',
          'Extras: Datei- und Systemton-Transkription, Wörterbuch, Textbausteine, Stile, Command Mode und Kommandozeilenwerkzeug.',
          'Anbieter: VocaHQ laut Datenschutzerklärung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dieser Bericht stützt sich auf Website, Datenschutzerklärung, Repository und öffentliche Issues. PromptQuorum hat VocaMac nicht installiert, ausgeführt oder gemessen; Genauigkeit und Tempo werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie VocaMac installieren',
        content: '**Prüfen Sie die Verlaufseinstellungen, bevor Sie Vertrauliches diktieren.**',
        items: [
          'Was nicht vorne steht: Laut [Datenschutzerklärung](https://vocamac.com/privacy/) behält ein fehlgeschlagenes Diktat sein Audio für einen neuen Versuch, und Verlaufseinträge bleiben ohne Änderung 30 Tage.',
          'Bekanntes Problem, als Nutzerbericht, offen am 25. Dezember 2026: [Das Mikrofon startet manchmal nicht](https://github.com/VocaHQ/vocamac/issues/464).',
          'Vorsicht: Nötig sind Mikrofon, Bedienungshilfen und Eingabeüberwachung; über die Bedienungshilfen wird auch Text rund um den Cursor gelesen, der laut Anbieter auf dem Mac bleibt.',
          'Alternativen: [VoiceInk](/de/power-local-llm/voiceink-review), [FluidVoice](/de/power-local-llm/fluidvoice-review) oder [Handy](/de/power-local-llm/handy-review).',
          'Was diese Seite ergänzt: Speicherverhalten, Netzverbindungen und den offenen Bericht an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-vocamac',
        title: 'Was ist VocaMac?',
        content: [
          '**VocaMac sitzt in der Menüleiste und bietet mehrere Spracherkennungs-Engines, sodass Sie zwischen Tempo, Sprachumfang und Speicherbedarf wählen können.** Wörter können beim Sprechen in einem kleinen Overlay erscheinen, und markierten Text kann man per Sprache ändern lassen.',
          'Der Code liegt unter AGPL-3.0 bei [VocaHQ/vocamac](https://github.com/VocaHQ/vocamac). Dasselbe Team führt mit [VocaLinux](/de/power-local-llm/vocalinux-review) ein separates Linux-Werkzeug.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**VocaMac gibt es als DMG von der Website oder den GitHub-Releases oder per Homebrew.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'DMG',
            'So erhalten Sie es': '[VocaMac-1.4.0-arm64.dmg](https://github.com/VocaHQ/vocamac/releases/download/v1.4.0/VocaMac-1.4.0-arm64.dmg), laut Anbieter signiert und notarisiert',
          },
          {
            Option: 'Homebrew',
            'So erhalten Sie es': '`brew tap vocahq/vocamac`, `brew trust vocahq/vocamac`, `brew install --cask vocamac`',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[vocamac.com](https://vocamac.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[vocamac.com/privacy](https://vocamac.com/privacy/), Stand 1. November 2026',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/VocaHQ/vocamac), AGPL-3.0',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos',
          },
        ],
        note: 'Aktuelle Version 1.4.0 vom 24. Dezember 2026, zugleich die letzte Aktualisierung. Voraussetzung: macOS 14 oder neuer auf Apple Silicon.',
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
            Punkt: 'Spracherkennung',
            'Das sagen die Quellen': 'Parakeet, Whisper, Apple Speech (ab macOS 26), sherpa-onnx-Modelle',
          },
          {
            Punkt: 'Modell-Downloads',
            'Das sagen die Quellen': 'Rund 44 MB bis 2,9 GB; ein kleines Whisper-Modell ist enthalten',
          },
          {
            Punkt: 'Sprachen',
            'Das sagen die Quellen': '43 wählbar oder automatische Erkennung, je nach Modell; Japanisch, Chinesisch und Koreanisch über SenseVoice',
          },
          {
            Punkt: 'Live-Text',
            'Das sagen die Quellen': 'Ja, in einem kleinen Overlay',
          },
          {
            Punkt: 'CPU-Nutzung',
            'Das sagen die Quellen': 'Einige Modelle laufen nur auf der CPU, andere auf Neural Engine oder GPU',
          },
          {
            Punkt: 'Lokaler API-Server',
            'Das sagen die Quellen': 'Nicht angegeben; ein Kommandozeilen-Transkriptor ist enthalten',
          },
        ],
        note: 'Intel-Macs werden nicht unterstützt.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Anbieter sammelt VocaHQ keine Daten: kein Konto, keine Analyse, keine Werbung, keine Telemetrie.** Nach der [Datenschutzerklärung](https://vocamac.com/privacy/) wird Audio auf dem Mac transkribiert und der Verlauf nie hochgeladen oder synchronisiert. Sie können alle Einträge löschen, sie von einem Tag bis unbegrenzt aufbewahren oder den Verlauf abschalten.',
          'Dort genannte Verbindungen: Modell-Downloads (vor allem Hugging Face), eine Update-Prüfung bei GitHub, ein optionaler Custom Endpoint, der Ihre Aufnahmen erhält, und eine optionale Fern-Nachbearbeitung, die nur Transkripttext erhält. Beide sind aus, bis Sie sie einrichten; Absturzberichte gehen nur raus, wenn Sie sie absenden.',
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
            App: '[VoiceInk](/de/power-local-llm/voiceink-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenpflichtig / GPL-3.0-Quellcode',
            'Wichtigster Unterschied': 'Whisper und Parakeet, iPhone-App separat erhältlich',
          },
          {
            App: '[FluidVoice](/de/power-local-llm/fluidvoice-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Gratis / GPL-3.0',
            'Wichtigster Unterschied': 'Lokale Sprachmodelle und optionale lokale Textbereinigung',
          },
          {
            App: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Einfacher und auch unter Windows und Linux',
          },
        ],
        note: 'Angaben aus unseren Verzeichniseinträgen; prüfen Sie jedes Projekt. Keines wurde gegen VocaMac getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Läuft VocaMac auf Intel-Macs?',
            a: 'Nein. Genannt sind Apple Silicon und macOS 14 oder neuer.',
          },
          {
            q: 'Funktioniert es offline?',
            a: 'Laut Website bleibt das Audio auf dem Mac, nach dem Modell-Download auch ohne Netz.',
          },
          {
            q: 'Kann es Dateien transkribieren?',
            a: 'Ja, laut README Audio- und Videodateien sowie Systemton.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'VocaMac ist eine kostenlose, offene Mac-Diktier-App mit großer Auswahl lokaler Engines und ausführlicher Datenschutzerklärung. Grenzen: Apple Silicon als Voraussetzung, standardmäßig aktiver Verlauf, Audio wird vor der Transkription gespeichert und ein offener Bericht zum Mikrofonstart. Passend für alle, die ihr Modell wählen wollen; für Windows oder Linux lieber Handy.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[vocamac.com](https://vocamac.com) — Funktionen, Modelle und Voraussetzungen, gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://vocamac.com/privacy/) — Speicherung und Netzverbindungen.',
          '[GitHub-Repository](https://github.com/VocaHQ/vocamac) und [Releases](https://github.com/VocaHQ/vocamac/releases) — Version 1.4.0 vom 24. Dezember 2026, Lizenz.',
          'Issue [464](https://github.com/VocaHQ/vocamac/issues/464) — Nutzerbericht, offen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[VoiceInk](/de/power-local-llm/voiceink-review) — kostenpflichtiges Mac-Diktat mit lokalen Modellen.',
          '[FluidVoice](/de/power-local-llm/fluidvoice-review) — quelloffenes Mac-Diktat mit Textbereinigung.',
          '[Handy](/de/power-local-llm/handy-review) — plattformübergreifendes lokales Diktat.',
          '[VocaLinux](/de/power-local-llm/vocalinux-review) — das Linux-Gegenstück.',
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
    title: 'VocaMac enregistre l’audio avant de transcrire : à voir',
    seoTitle: 'VocaMac enregistre l’audio avant de transcrire : à voir',
    intro: '[VocaMac](https://vocamac.com) est une application de dictée gratuite et open source pour Mac Apple Silicon : maintenez une touche, parlez, relâchez, et le texte apparaît au curseur. Cette présentation s’appuie sur le site officiel, sa politique de confidentialité et le dépôt, les versions et les tickets GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé VocaMac.',
    metaDescription: 'VocaMac : dictée locale gratuite pour Mac Apple Silicon. Historique actif par défaut, audio enregistré avant transcription. À vérifier avant usage.',
    twitterDescription: 'VocaMac est une dictée locale gratuite pour Mac Apple Silicon. Chaque enregistrement est sauvegardé avant transcription.',
    audience: 'Pour les utilisateurs de Mac qui veulent savoir ce que VocaMac conserve, quels moteurs il propose et quand quelque chose quitte l’ordinateur.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'VocaMac avis',
    targetKeywords: [
      'vocamac',
      'vocamac.com',
      'vocamac dictée',
      'vocamac avis',
      'dictée gratuite mac apple silicon',
      'dictée parakeet mac',
      'saisie vocale mac open source',
    ],
    current_models_mentioned: [
      'Parakeet',
      'Whisper',
      'Apple Speech',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**VocaMac transcrit sur votre Mac, et sa [politique de confidentialité](https://vocamac.com/privacy/) indique que chaque enregistrement est sauvegardé sur le disque avant la transcription pour ne rien perdre en cas de plantage.** **Par défaut l’audio est supprimé après une dictée réussie, le texte restant 30 jours dans l’historique.**',
    quickAnswerTop: {
      fr: {
        question: 'VocaMac envoie-t-il ma voix dans le cloud ?',
        answer: 'Pas par défaut, selon l’éditeur : les modèles tournent sur le Mac. Un Custom Endpoint facultatif envoie les enregistrements vers un serveur que vous gérez.',
        bullets: [
          'Gratuit, AGPL-3.0, sans compte ni télémétrie selon l’éditeur.',
          'Nécessite un Mac Apple Silicon sous macOS 14 ou plus.',
          'Moteurs : Parakeet, Whisper et Apple Speech, entre autres.',
          'L’historique est actif par défaut et peut être raccourci ou désactivé.',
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
        label: 'Avant d’installer VocaMac',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que VocaMac ?',
        anchor: 'what-is-vocamac',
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
            text: 'VocaMac est une application de barre des menus qui écrit vos paroles dans n’importe quelle application grâce à la reconnaissance sur l’ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous maintenez une touche, parlez, relâchez, et les mots arrivent là où se trouve le curseur.',
          },
        ],
        items: [
          'Suivi : la version 1.4.0 est sortie le 24 décembre 2026, qui est aussi la dernière mise à jour.',
          'Moteurs : Parakeet, Whisper, Apple Speech dès macOS 26 et plusieurs modèles sherpa-onnx.',
          'Langues : le site indique que 43 peuvent être choisies ; chaque modèle couvre les siennes.',
          'Extras : transcription de fichiers et du son système, dictionnaire, extraits, styles, Command Mode et outil en ligne de commande.',
          'Éditeur : VocaHQ, d’après la politique de confidentialité.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette présentation repose sur le site, la politique de confidentialité, le dépôt et les tickets publics. PromptQuorum n’a ni installé, ni exécuté, ni mesuré VocaMac ; précision et vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer VocaMac',
        content: '**Vérifiez les réglages de l’historique avant de dicter des informations sensibles.**',
        items: [
          'Ce qui n’est pas mis en avant : selon la [politique de confidentialité](https://vocamac.com/privacy/), une dictée en échec garde son audio pour un nouvel essai, et les entrées restent 30 jours sauf changement.',
          'Problème connu, signalement d’utilisateur ouvert au 25 décembre 2026 : [le micro qui ne démarre pas toujours](https://github.com/VocaHQ/vocamac/issues/464).',
          'Prudence : il faut Micro, Accessibilité et Surveillance de la saisie ; l’Accessibilité sert aussi à lire le texte autour du curseur, qui reste sur le Mac selon l’éditeur.',
          'Alternatives : [VoiceInk](/fr/power-local-llm/voiceink-review), [FluidVoice](/fr/power-local-llm/fluidvoice-review) ou [Handy](/fr/power-local-llm/handy-review).',
          'Ce que cette page apporte : stockage, connexions réseau et signalement ouvert au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-vocamac',
        title: 'Qu’est-ce que VocaMac ?',
        content: [
          '**VocaMac se loge dans la barre des menus et propose plusieurs moteurs vocaux, pour arbitrer entre vitesse, langues et mémoire.** Les mots peuvent s’afficher pendant que vous parlez et un texte sélectionné peut être modifié à la voix.',
          'Le code est public sur [VocaHQ/vocamac](https://github.com/VocaHQ/vocamac) sous AGPL-3.0. La même équipe propose un outil Linux distinct, [VocaLinux](/fr/power-local-llm/vocalinux-review).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**VocaMac se télécharge en DMG depuis le site ou les Releases GitHub, ou s’installe avec Homebrew.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'DMG',
            'Comment l’obtenir': '[VocaMac-1.4.0-arm64.dmg](https://github.com/VocaHQ/vocamac/releases/download/v1.4.0/VocaMac-1.4.0-arm64.dmg), signé et notarisé selon l’éditeur',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew tap vocahq/vocamac`, `brew trust vocahq/vocamac`, `brew install --cask vocamac`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[vocamac.com](https://vocamac.com)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[vocamac.com/privacy](https://vocamac.com/privacy/), mise à jour le 1er novembre 2026',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/VocaHQ/vocamac), AGPL-3.0',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit',
          },
        ],
        note: 'Version actuelle 1.4.0, publiée le 24 décembre 2026, qui est aussi la dernière mise à jour. macOS 14 ou plus sur Apple Silicon requis.',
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
            'Élément': 'Moteurs vocaux',
            'Ce que disent les sources': 'Parakeet, Whisper, Apple Speech (dès macOS 26), modèles sherpa-onnx',
          },
          {
            'Élément': 'Téléchargement des modèles',
            'Ce que disent les sources': 'D’environ 44 MB à 2,9 GB ; un petit modèle Whisper est inclus',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': '43 au choix ou détection automatique, selon le modèle ; japonais, chinois et coréen via SenseVoice',
          },
          {
            'Élément': 'Texte en direct',
            'Ce que disent les sources': 'Oui, dans une petite surimpression',
          },
          {
            'Élément': 'Usage du CPU',
            'Ce que disent les sources': 'Certains modèles n’utilisent que le CPU, d’autres le Neural Engine ou le GPU',
          },
          {
            'Élément': 'Serveur API local',
            'Ce que disent les sources': 'Non indiqué ; un transcripteur en ligne de commande est fourni',
          },
        ],
        note: 'Les Mac Intel ne sont pas pris en charge.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**L’éditeur affirme que VocaHQ ne collecte aucune donnée : ni compte, ni analyse, ni publicité, ni télémétrie.** Selon la [politique de confidentialité](https://vocamac.com/privacy/), l’audio est transcrit sur le Mac et l’historique n’est jamais envoyé ni synchronisé. Vous pouvez tout supprimer, conserver les entrées d’un jour à indéfiniment ou désactiver l’historique.',
          'Connexions citées : téléchargement des modèles (surtout Hugging Face), vérification de mise à jour auprès de GitHub, Custom Endpoint facultatif qui reçoit vos enregistrements et nettoyage distant facultatif qui ne reçoit que le texte. Les deux sont désactivés tant que vous ne les configurez pas ; un rapport de plantage n’est envoyé que si vous le soumettez.',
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
            Application: '[VoiceInk](/fr/power-local-llm/voiceink-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Payant / source GPL-3.0',
            'Différence principale': 'Whisper et Parakeet, application iPhone vendue à part',
          },
          {
            Application: '[FluidVoice](/fr/power-local-llm/fluidvoice-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence principale': 'Modèles vocaux locaux et nettoyage de texte local facultatif',
          },
          {
            Application: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Plus simple, et fonctionne aussi sous Windows et Linux',
          },
        ],
        note: 'Les détails viennent de nos fiches d’annuaire ; vérifiez chaque projet. Aucun n’a été comparé par test à VocaMac.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'VocaMac fonctionne-t-il sur un Mac Intel ?',
            a: 'Non. L’éditeur indique Apple Silicon et macOS 14 ou plus.',
          },
          {
            q: 'Fonctionne-t-il hors ligne ?',
            a: 'Selon le site, l’audio reste sur le Mac et tout fonctionne hors ligne après le téléchargement du modèle.',
          },
          {
            q: 'Peut-il transcrire des fichiers ?',
            a: 'Oui, le README cite les fichiers audio et vidéo et le son système.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'VocaMac est une dictée Mac gratuite et ouverte, avec un large choix de moteurs locaux et une politique de confidentialité détaillée. Limites : Apple Silicon obligatoire, historique actif par défaut, audio écrit sur disque avant transcription et un signalement ouvert sur le micro. Il convient à qui veut choisir son modèle ; pour Windows ou Linux, voyez Handy.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[vocamac.com](https://vocamac.com) — fonctions, modèles et prérequis, consultés le 25 décembre 2026.',
          '[Politique de confidentialité](https://vocamac.com/privacy/) — stockage et connexions.',
          '[Dépôt GitHub](https://github.com/VocaHQ/vocamac) et [versions](https://github.com/VocaHQ/vocamac/releases) — version 1.4.0 du 24 décembre 2026, licence.',
          'Ticket [464](https://github.com/VocaHQ/vocamac/issues/464) — signalement d’utilisateur, ouvert au 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[VoiceInk](/fr/power-local-llm/voiceink-review) — dictée Mac payante avec modèles locaux.',
          '[FluidVoice](/fr/power-local-llm/fluidvoice-review) — dictée Mac open source avec nettoyage de texte.',
          '[Handy](/fr/power-local-llm/handy-review) — dictée locale multiplateforme.',
          '[VocaLinux](/fr/power-local-llm/vocalinux-review) — le pendant pour Linux.',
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
    title: 'VocaMac guarda el audio antes de transcribir: ojo',
    seoTitle: 'VocaMac guarda el audio antes de transcribir: ojo',
    intro: '[VocaMac](https://vocamac.com) es una app de dictado gratuita y de código abierto para Mac con Apple Silicon: mantén una tecla, habla, suelta y el texto aparece en el cursor. Este análisis se basa en la web oficial, su política de privacidad y el repositorio, las versiones y las incidencias de GitHub, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado VocaMac.',
    metaDescription: 'VocaMac: dictado local gratis para Mac con Apple Silicon. El historial viene activado y el audio se guarda antes de transcribir. Revisa esto antes.',
    twitterDescription: 'VocaMac es dictado local gratuito para Mac con Apple Silicon. Guarda cada grabación antes de transcribirla.',
    audience: 'Para usuarios de Mac que quieren saber qué guarda VocaMac, qué motores ofrece y cuándo sale algo del equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'VocaMac análisis',
    targetKeywords: [
      'vocamac',
      'vocamac.com',
      'vocamac dictado',
      'vocamac opiniones',
      'dictado gratis mac apple silicon',
      'dictado parakeet mac',
      'voz a texto mac código abierto',
    ],
    current_models_mentioned: [
      'Parakeet',
      'Whisper',
      'Apple Speech',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**VocaMac transcribe en tu Mac, y su [política de privacidad](https://vocamac.com/privacy/) dice que cada grabación se guarda en disco antes de transcribirse para no perderla si la app falla.** **Por defecto el audio se borra tras un dictado correcto y el texto queda 30 días en el historial.**',
    quickAnswerTop: {
      es: {
        question: '¿VocaMac envía mi voz a la nube?',
        answer: 'No por defecto, según el autor: los modelos se ejecutan en el Mac. Un Custom Endpoint opcional sube las grabaciones a un servidor que administras tú.',
        bullets: [
          'Gratis, AGPL-3.0, sin cuenta ni telemetría según el autor.',
          'Requiere un Mac con Apple Silicon y macOS 14 o posterior.',
          'Motores: Parakeet, Whisper y Apple Speech, entre otros.',
          'El historial viene activado y se puede acortar o desactivar.',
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
        label: 'Antes de instalar VocaMac',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es VocaMac?',
        anchor: 'what-is-vocamac',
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
            text: 'VocaMac es una app de la barra de menús que escribe lo que dices en cualquier app con reconocimiento de voz en el equipo.',
          },
          {
            type: 'plain-terms',
            text: 'Mantienes una tecla, hablas, sueltas y las palabras caen donde está el cursor.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.4.0 salió el 24 de diciembre de 2026, que es también la última actualización.',
          'Motores: Parakeet, Whisper, Apple Speech desde macOS 26 y varios modelos sherpa-onnx.',
          'Idiomas: la web dice que se pueden fijar 43; cada modelo cubre los suyos.',
          'Extras: transcripción de archivos y audio del sistema, diccionario, fragmentos, estilos, Command Mode y herramienta de línea de comandos.',
          'Autor: VocaHQ, según la política de privacidad.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se apoya en la web, la política de privacidad, el repositorio y las incidencias públicas. PromptQuorum no ha instalado, ejecutado ni medido VocaMac; no se evalúan precisión ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar VocaMac',
        content: '**Revisa los ajustes del historial antes de dictar algo delicado.**',
        items: [
          'Lo que no se destaca: según la [política de privacidad](https://vocamac.com/privacy/), un dictado fallido conserva su audio para reintentarlo y las entradas duran 30 días salvo que lo cambies.',
          'Problema conocido, como informe de usuario abierto el 25 de diciembre de 2026: [el micrófono a veces no arranca](https://github.com/VocaHQ/vocamac/issues/464).',
          'Cuidado: pide Micrófono, Accesibilidad y Monitorización de entrada; con Accesibilidad también lee el texto junto al cursor, que según el autor no sale del Mac.',
          'Alternativas: [VoiceInk](/es/power-local-llm/voiceink-review), [FluidVoice](/es/power-local-llm/fluidvoice-review) o [Handy](/es/power-local-llm/handy-review).',
          'Lo que añade esta página: almacenamiento, conexiones de red y el informe abierto en un solo lugar.',
        ],
        note: 'Consultado el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-vocamac',
        title: '¿Qué es VocaMac?',
        content: [
          '**VocaMac vive en la barra de menús y ofrece varios motores de voz, para elegir entre velocidad, idiomas y memoria.** Las palabras pueden verse mientras hablas y un texto seleccionado se puede cambiar con la voz.',
          'El código es público en [VocaHQ/vocamac](https://github.com/VocaHQ/vocamac) bajo AGPL-3.0. El mismo equipo tiene una herramienta aparte para Linux, [VocaLinux](/es/power-local-llm/vocalinux-review).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**VocaMac se descarga como DMG desde la web o las Releases de GitHub, o se instala con Homebrew.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'DMG',
            'Cómo conseguirlo': '[VocaMac-1.4.0-arm64.dmg](https://github.com/VocaHQ/vocamac/releases/download/v1.4.0/VocaMac-1.4.0-arm64.dmg), firmado y notarizado según el autor',
          },
          {
            'Opción': 'Homebrew',
            'Cómo conseguirlo': '`brew tap vocahq/vocamac`, `brew trust vocahq/vocamac`, `brew install --cask vocamac`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[vocamac.com](https://vocamac.com)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[vocamac.com/privacy](https://vocamac.com/privacy/), actualizada el 1 de noviembre de 2026',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/VocaHQ/vocamac), AGPL-3.0',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirlo': 'Gratis',
          },
        ],
        note: 'Versión actual 1.4.0, del 24 de diciembre de 2026, que es también la última actualización. Requiere macOS 14 o posterior en Apple Silicon.',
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
            Aspecto: 'Motores de voz',
            'Lo que dicen las fuentes': 'Parakeet, Whisper, Apple Speech (desde macOS 26), modelos sherpa-onnx',
          },
          {
            Aspecto: 'Descarga de modelos',
            'Lo que dicen las fuentes': 'De unos 44 MB a 2,9 GB; incluye un modelo Whisper pequeño',
          },
          {
            Aspecto: 'Idiomas',
            'Lo que dicen las fuentes': '43 a elegir o detección automática, según el modelo; japonés, chino y coreano con SenseVoice',
          },
          {
            Aspecto: 'Texto en directo',
            'Lo que dicen las fuentes': 'Sí, en una pequeña superposición',
          },
          {
            Aspecto: 'Uso de CPU',
            'Lo que dicen las fuentes': 'Algunos modelos solo usan CPU; otros el Neural Engine o la GPU',
          },
          {
            Aspecto: 'Servidor API local',
            'Lo que dicen las fuentes': 'No se indica; incluye un transcriptor por línea de comandos',
          },
        ],
        note: 'Los Mac Intel no son compatibles.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El autor afirma que VocaHQ no recoge datos: sin cuenta, analítica, publicidad ni telemetría.** Según la [política de privacidad](https://vocamac.com/privacy/), el audio se transcribe en el Mac y el historial nunca se sube ni se sincroniza. Puedes borrarlo todo, conservar las entradas desde un día hasta siempre o desactivar el historial.',
          'Conexiones que cita: descarga de modelos (sobre todo Hugging Face), comprobación de actualizaciones en GitHub, un Custom Endpoint opcional que recibe tus grabaciones y una limpieza remota opcional que solo recibe el texto. Ambas están apagadas hasta que las configures; un informe de fallo solo se envía si lo mandas tú.',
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
            App: '[VoiceInk](/es/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'De pago / código GPL-3.0',
            'Diferencia principal': 'Whisper y Parakeet, con app para iPhone aparte',
          },
          {
            App: '[FluidVoice](/es/power-local-llm/fluidvoice-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia principal': 'Modelos de voz locales y limpieza de texto local opcional',
          },
          {
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Más sencillo y también para Windows y Linux',
          },
        ],
        note: 'Los datos salen de nuestras fichas del directorio; comprueba cada proyecto. Ninguno se ha probado frente a VocaMac.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿VocaMac funciona en un Mac Intel?',
            a: 'No. El autor indica Apple Silicon y macOS 14 o posterior.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Según la web, el audio se queda en el Mac y funciona sin red tras descargar el modelo.',
          },
          {
            q: '¿Puede transcribir archivos?',
            a: 'Sí, el README cita archivos de audio y vídeo y el audio del sistema.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'VocaMac es un dictado para Mac gratuito y abierto, con una amplia variedad de motores locales y una política de privacidad detallada. Sus límites: exige Apple Silicon, el historial viene activado, el audio se escribe en disco antes de transcribir y hay un informe abierto sobre el micrófono. Encaja con quien quiere elegir modelo; para Windows o Linux, mira Handy.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[vocamac.com](https://vocamac.com) — funciones, modelos y requisitos, consultados el 25 de diciembre de 2026.',
          '[Política de privacidad](https://vocamac.com/privacy/) — almacenamiento y conexiones.',
          '[Repositorio de GitHub](https://github.com/VocaHQ/vocamac) y [versiones](https://github.com/VocaHQ/vocamac/releases) — versión 1.4.0 del 24 de diciembre de 2026, licencia.',
          'Incidencia [464](https://github.com/VocaHQ/vocamac/issues/464) — informe de usuario, abierta el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[VoiceInk](/es/power-local-llm/voiceink-review) — dictado para Mac de pago con modelos locales.',
          '[FluidVoice](/es/power-local-llm/fluidvoice-review) — dictado para Mac de código abierto con limpieza de texto.',
          '[Handy](/es/power-local-llm/handy-review) — dictado local multiplataforma.',
          '[VocaLinux](/es/power-local-llm/vocalinux-review) — el equivalente para Linux.',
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
    title: 'VocaMac grava o áudio antes de transcrever: atenção',
    seoTitle: 'VocaMac grava o áudio antes de transcrever: atenção',
    intro: 'O [VocaMac](https://vocamac.com) é um app de ditado gratuito e de código aberto para Macs com Apple Silicon: segure uma tecla, fale, solte e o texto aparece no cursor. Esta análise se baseia no site oficial, na política de privacidade e no repositório, nas versões e nas issues do GitHub, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o VocaMac.',
    metaDescription: 'VocaMac: ditado local grátis para Macs com Apple Silicon. O histórico vem ligado e o áudio é salvo antes da transcrição. Confira isto antes de usar.',
    twitterDescription: 'O VocaMac é ditado local gratuito para Macs com Apple Silicon. Ele salva cada gravação antes de transcrever.',
    audience: 'Para quem usa Mac e quer saber o que o VocaMac guarda, quais motores oferece e quando algo sai do computador.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'VocaMac análise',
    targetKeywords: [
      'vocamac',
      'vocamac.com',
      'vocamac ditado',
      'vocamac é bom',
      'ditado grátis mac apple silicon',
      'ditado parakeet mac',
      'voz para texto mac código aberto',
    ],
    current_models_mentioned: [
      'Parakeet',
      'Whisper',
      'Apple Speech',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O VocaMac transcreve no seu Mac, e a [política de privacidade](https://vocamac.com/privacy/) diz que cada gravação é salva no disco antes da transcrição para não se perder numa falha.** **Por padrão o áudio é apagado após um ditado bem-sucedido, e o texto fica 30 dias no histórico.**',
    quickAnswerTop: {
      pt: {
        question: 'O VocaMac envia minha voz para a nuvem?',
        answer: 'Não por padrão, segundo o autor: os modelos rodam no Mac. Um Custom Endpoint opcional envia as gravações a um servidor que você mesmo mantém.',
        bullets: [
          'Grátis, AGPL-3.0, sem conta nem telemetria, segundo o autor.',
          'Precisa de um Mac com Apple Silicon e macOS 14 ou superior.',
          'Motores: Parakeet, Whisper e Apple Speech, entre outros.',
          'O histórico vem ligado e pode ser encurtado ou desligado.',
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
        label: 'Antes de instalar o VocaMac',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o VocaMac?',
        anchor: 'what-is-vocamac',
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
            text: 'O VocaMac é um app de barra de menus que digita o que você fala em qualquer app com reconhecimento de voz no computador.',
          },
          {
            type: 'plain-terms',
            text: 'Você segura uma tecla, fala, solta e as palavras vão para onde está o cursor.',
          },
        ],
        items: [
          'Manutenção: a versão 1.4.0 saiu em 24 de dezembro de 2026, que também é a última atualização.',
          'Motores: Parakeet, Whisper, Apple Speech a partir do macOS 26 e vários modelos sherpa-onnx.',
          'Idiomas: o site diz que 43 podem ser fixados; cada modelo cobre os seus.',
          'Extras: transcrição de arquivos e do áudio do sistema, dicionário, trechos, estilos, Command Mode e ferramenta de linha de comando.',
          'Autor: VocaHQ, conforme a política de privacidade.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se apoia no site, na política de privacidade, no repositório e nas issues públicas. A PromptQuorum não instalou, executou nem mediu o VocaMac; precisão e velocidade não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o VocaMac',
        content: '**Confira os ajustes do histórico antes de ditar algo sensível.**',
        items: [
          'O que não aparece em destaque: segundo a [política de privacidade](https://vocamac.com/privacy/), um ditado que falha mantém o áudio para nova tentativa, e as entradas duram 30 dias se você não mudar.',
          'Problema conhecido, como relato de usuário aberto em 25 de dezembro de 2026: [o microfone às vezes não inicia](https://github.com/VocaHQ/vocamac/issues/464).',
          'Atenção: ele pede Microfone, Acessibilidade e Monitoramento de Entrada; com a Acessibilidade também lê o texto ao redor do cursor, que segundo o autor fica no Mac.',
          'Alternativas: [VoiceInk](/pt/power-local-llm/voiceink-review), [FluidVoice](/pt/power-local-llm/fluidvoice-review) ou [Handy](/pt/power-local-llm/handy-review).',
          'O que esta página acrescenta: armazenamento, conexões de rede e o relato aberto num só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-vocamac',
        title: 'O que é o VocaMac?',
        content: [
          '**O VocaMac fica na barra de menus e oferece vários motores de voz, para você equilibrar velocidade, idiomas e memória.** As palavras podem aparecer enquanto você fala, e um texto selecionado pode ser alterado por voz.',
          'O código é público em [VocaHQ/vocamac](https://github.com/VocaHQ/vocamac) sob AGPL-3.0. A mesma equipe tem uma ferramenta separada para Linux, o [VocaLinux](/pt/power-local-llm/vocalinux-review).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O VocaMac é baixado como DMG no site ou nas Releases do GitHub, ou instalado com Homebrew.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'DMG',
            'Como obter': '[VocaMac-1.4.0-arm64.dmg](https://github.com/VocaHQ/vocamac/releases/download/v1.4.0/VocaMac-1.4.0-arm64.dmg), assinado e notarizado segundo o autor',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': '`brew tap vocahq/vocamac`, `brew trust vocahq/vocamac`, `brew install --cask vocamac`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[vocamac.com](https://vocamac.com)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[vocamac.com/privacy](https://vocamac.com/privacy/), atualizada em 1º de novembro de 2026',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/VocaHQ/vocamac), AGPL-3.0',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Grátis',
          },
        ],
        note: 'Versão atual 1.4.0, de 24 de dezembro de 2026, que também é a última atualização. Requer macOS 14 ou superior em Apple Silicon.',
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
            Item: 'Motores de voz',
            'O que as fontes dizem': 'Parakeet, Whisper, Apple Speech (a partir do macOS 26), modelos sherpa-onnx',
          },
          {
            Item: 'Download de modelos',
            'O que as fontes dizem': 'De cerca de 44 MB a 2,9 GB; um modelo Whisper pequeno vem incluído',
          },
          {
            Item: 'Idiomas',
            'O que as fontes dizem': '43 à escolha ou detecção automática, conforme o modelo; japonês, chinês e coreano via SenseVoice',
          },
          {
            Item: 'Texto ao vivo',
            'O que as fontes dizem': 'Sim, numa pequena sobreposição',
          },
          {
            Item: 'Uso de CPU',
            'O que as fontes dizem': 'Alguns modelos usam só a CPU; outros o Neural Engine ou a GPU',
          },
          {
            Item: 'Servidor de API local',
            'O que as fontes dizem': 'Não informado; há um transcritor de linha de comando',
          },
        ],
        note: 'Macs Intel não são compatíveis.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O autor afirma que a VocaHQ não coleta dados: sem conta, análise, publicidade ou telemetria.** Segundo a [política de privacidade](https://vocamac.com/privacy/), o áudio é transcrito no Mac e o histórico nunca é enviado nem sincronizado. Dá para apagar tudo, manter as entradas de um dia até para sempre ou desligar o histórico.',
          'Conexões citadas: download de modelos (principalmente Hugging Face), verificação de atualização no GitHub, um Custom Endpoint opcional que recebe suas gravações e uma limpeza remota opcional que recebe só o texto. Ambos ficam desligados até você configurar; um relatório de falha só é enviado se você enviar.',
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
            App: '[VoiceInk](/pt/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Pago / código GPL-3.0',
            'Principal diferença': 'Whisper e Parakeet, com app para iPhone vendido à parte',
          },
          {
            App: '[FluidVoice](/pt/power-local-llm/fluidvoice-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Principal diferença': 'Modelos de voz locais e limpeza de texto local opcional',
          },
          {
            App: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Mais simples e também para Windows e Linux',
          },
        ],
        note: 'Os dados vêm das nossas fichas do diretório; confira cada projeto. Nenhum foi testado contra o VocaMac.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O VocaMac funciona em Mac Intel?',
            a: 'Não. O autor indica Apple Silicon e macOS 14 ou superior.',
          },
          {
            q: 'Funciona offline?',
            a: 'Segundo o site, o áudio fica no Mac e tudo funciona offline depois de baixar o modelo.',
          },
          {
            q: 'Ele transcreve arquivos?',
            a: 'Sim, o README cita arquivos de áudio e vídeo e o áudio do sistema.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O VocaMac é um ditado para Mac gratuito e aberto, com uma ampla variedade de motores locais e uma política de privacidade detalhada. Limites: exige Apple Silicon, o histórico vem ligado, o áudio é gravado em disco antes da transcrição e há um relato aberto sobre o microfone. Serve para quem quer escolher o modelo; para Windows ou Linux, veja o Handy.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[vocamac.com](https://vocamac.com) — recursos, modelos e requisitos, consultados em 25 de dezembro de 2026.',
          '[Política de privacidade](https://vocamac.com/privacy/) — armazenamento e conexões.',
          '[Repositório no GitHub](https://github.com/VocaHQ/vocamac) e [versões](https://github.com/VocaHQ/vocamac/releases) — versão 1.4.0 de 24 de dezembro de 2026, licença.',
          'Issue [464](https://github.com/VocaHQ/vocamac/issues/464) — relato de usuário, aberto em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[VoiceInk](/pt/power-local-llm/voiceink-review) — ditado pago para Mac com modelos locais.',
          '[FluidVoice](/pt/power-local-llm/fluidvoice-review) — ditado para Mac de código aberto com limpeza de texto.',
          '[Handy](/pt/power-local-llm/handy-review) — ditado local multiplataforma.',
          '[VocaLinux](/pt/power-local-llm/vocalinux-review) — o equivalente para Linux.',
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
    title: 'VocaMacは音声を先に保存：使う前に確認したい点',
    seoTitle: 'VocaMacは音声を先に保存：使う前に確認したい点',
    intro: '[VocaMac](https://vocamac.com)はApple Silicon Mac向けの無料オープンソース音声入力アプリです。キーを押して話し、離すとカーソル位置に文章が入ります。本記事は公式サイト、プライバシーポリシー、GitHubのリポジトリ、リリース、課題一覧を2026年12月25日に確認して作成しました。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'VocaMacはApple Silicon Mac向けの無料ローカル音声入力です。履歴は標準で有効で、音声は文字起こし前にディスクへ保存されます。使う前の確認点をまとめます。',
    twitterDescription: 'VocaMacはApple Silicon Mac向けの無料ローカル音声入力。録音は文字起こしの前に保存されます。',
    audience: 'VocaMacが何を保存し、どのエンジンがあり、いつ情報がMacの外に出るかを知りたいMac利用者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'VocaMac レビュー',
    targetKeywords: [
      'vocamac',
      'vocamac.com',
      'vocamac 音声入力',
      'vocamac レビュー',
      'mac 無料 音声入力 apple silicon',
      'parakeet 音声入力 mac',
      'mac 音声入力 オープンソース',
    ],
    current_models_mentioned: [
      'Parakeet',
      'Whisper',
      'Apple Speech',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**VocaMacの文字起こしはMac上で行われ、[プライバシーポリシー](https://vocamac.com/privacy/)によると、クラッシュで失われないよう各録音は文字起こしの前にディスクに保存されます。** **標準では入力に成功すると音声は削除され、文章は履歴に30日残ります。**',
    quickAnswerTop: {
      ja: {
        question: 'VocaMacは音声をクラウドに送りますか？',
        answer: '開発元によれば標準では送りません。音声モデルはMac上で動きます。任意のCustom Endpointを設定すると、録音は自分で運用するサーバーに送られます。',
        bullets: [
          '無料のAGPL-3.0で、開発元によればアカウントもテレメトリもありません。',
          'macOS 14以降のApple Silicon Macが必要です。',
          'エンジンはParakeet、Whisper、Apple Speechなどです。',
          '履歴は標準で有効で、期間の短縮や無効化ができます。',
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
        label: 'VocaMacをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'VocaMacとは',
        anchor: 'what-is-vocamac',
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
            text: 'VocaMacは、端末内の音声認識で話した内容をどのアプリにも入力するMacのメニューバーアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'キーを押して話し、離すと、カーソルの位置に言葉が入ります。',
          },
        ],
        items: [
          '保守状況：バージョン1.4.0は2026年12月24日公開で、これが最終更新でもあります。',
          'エンジン：Parakeet、Whisper、macOS 26以降のApple Speech、複数のsherpa-onnxモデル。',
          '言語：公式サイトによると43言語を指定でき、対応範囲はモデルごとに異なります。',
          '追加機能：ファイルとシステム音声の文字起こし、辞書、定型文、スタイル、Command Mode、コマンドラインツール。',
          '開発元：プライバシーポリシーによるとVocaHQです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本記事は公式サイト、プライバシーポリシー、リポジトリ、公開課題に基づきます。PromptQuorumはインストール・実行・計測していないため、精度と速度は評価しません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'VocaMacをインストールする前に',
        content: '**機密性の高い内容を話す前に、履歴の設定を確認してください。**',
        items: [
          '目立たない点：[プライバシーポリシー](https://vocamac.com/privacy/)によると、入力に失敗した場合は再試行のため音声が残り、履歴は変更しなければ30日保存されます。',
          '既知の問題(2026年12月25日時点で未解決の利用者報告)：[マイクが起動しないことがある](https://github.com/VocaHQ/vocamac/issues/464)。',
          '注意：マイク、アクセシビリティ、入力監視の許可が必要です。アクセシビリティではカーソル周辺の文章も読み取りますが、開発元はMacの外に出ないとしています。',
          '代替：[VoiceInk](/ja/power-local-llm/voiceink-review)、[FluidVoice](/ja/power-local-llm/fluidvoice-review)、[Handy](/ja/power-local-llm/handy-review)。',
          'このページが加える情報：保存の仕組み、通信先、未解決の報告を一か所にまとめています。',
        ],
        note: '2026年12月25日に確認。',
      },
      overview: {
        id: 'what-is-vocamac',
        title: 'VocaMacとは',
        content: [
          '**VocaMacはメニューバーに常駐し、複数の音声エンジンから速度、対応言語、メモリ使用量を選べます。** 話しながら小さな表示に文字を出すことも、選択した文章を声で直すこともできます。',
          'コードは[VocaHQ/vocamac](https://github.com/VocaHQ/vocamac)でAGPL-3.0で公開されています。同じチームにはLinux向けの別ツール[VocaLinux](/ja/power-local-llm/vocalinux-review)もあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**公式サイトかGitHub ReleasesのDMG、またはHomebrewで導入します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'DMG',
            '入手方法': '[VocaMac-1.4.0-arm64.dmg](https://github.com/VocaHQ/vocamac/releases/download/v1.4.0/VocaMac-1.4.0-arm64.dmg)(開発元によると署名・公証済み)',
          },
          {
            '項目': 'Homebrew',
            '入手方法': '`brew tap vocahq/vocamac`, `brew trust vocahq/vocamac`, `brew install --cask vocamac`',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[vocamac.com](https://vocamac.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[vocamac.com/privacy](https://vocamac.com/privacy/)(2026年11月1日更新)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GitHub](https://github.com/VocaHQ/vocamac)、AGPL-3.0',
          },
          {
            '項目': '価格',
            '入手方法': '無料',
          },
        ],
        note: '最新版は2026年12月24日公開の1.4.0で、これが最終更新です。macOS 14以降のApple Siliconが必要です。',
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
            '情報源の記載': 'Parakeet、Whisper、Apple Speech(macOS 26以降)、sherpa-onnxモデル',
          },
          {
            '項目': 'モデルのダウンロード',
            '情報源の記載': '約44 MBから2.9 GB。小型のWhisperモデルは同梱',
          },
          {
            '項目': '言語',
            '情報源の記載': '43言語を指定可能、または自動判定(モデルによる)。日本語、中国語、韓国語はSenseVoiceで対応',
          },
          {
            '項目': 'リアルタイム表示',
            '情報源の記載': 'あり(小さなオーバーレイ)',
          },
          {
            '項目': 'CPUの利用',
            '情報源の記載': 'CPU専用のモデルと、Neural EngineやGPUを使うモデルがあります',
          },
          {
            '項目': 'ローカルAPIサーバー',
            '情報源の記載': '記載なし。コマンドラインの文字起こしツールが付属',
          },
        ],
        note: 'Intel Macには対応していません。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元は、VocaHQはデータを収集せず、アカウント、分析、広告、テレメトリはないとしています。** [プライバシーポリシー](https://vocamac.com/privacy/)によると、音声はMac上で文字起こしされ、履歴がアップロードや同期されることはありません。全削除、1日から無期限までの保存期間設定、履歴の無効化ができます。',
          'ポリシーが挙げる通信は、モデルのダウンロード(主にHugging Face)、GitHubでの更新確認、録音を受け取る任意のCustom Endpoint、文章だけを受け取る任意の外部整形です。後の2つは設定するまでオフで、クラッシュ報告は自分で送信した場合のみ送られます。',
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
            'アプリ': '[VoiceInk](/ja/power-local-llm/voiceink-review)',
            '対応OS': 'Mac',
            '価格 / ライセンス': '有料 / GPL-3.0ソース',
            '主な違い': 'WhisperとParakeet対応。iPhoneアプリは別売り',
          },
          {
            'アプリ': '[FluidVoice](/ja/power-local-llm/fluidvoice-review)',
            '対応OS': 'Mac',
            '価格 / ライセンス': '無料 / GPL-3.0',
            '主な違い': 'ローカル音声モデルと任意のローカル整形',
          },
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'よりシンプルで、WindowsとLinuxでも動作',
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
            a: '使えません。Apple SiliconとmacOS 14以降が必要です。',
          },
          {
            q: 'オフラインで使えますか？',
            a: '公式サイトによると音声はMacに留まり、モデル取得後はオフラインで動作します。',
          },
          {
            q: 'ファイルの文字起こしはできますか？',
            a: 'できます。READMEは音声・動画ファイルとシステム音声の録音を挙げています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'VocaMacは端末内エンジンの選択肢が多く、プライバシーポリシーも詳しい無料のオープンなMac音声入力アプリです。Apple Siliconが必須、履歴が標準で有効、音声が文字起こし前にディスクへ書かれること、マイク起動の未解決報告は考慮が必要です。モデルを選びたい人に向き、WindowsやLinuxならHandyを検討してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[vocamac.com](https://vocamac.com) — 機能、モデル、動作条件(2026年12月25日確認)。',
          '[プライバシーポリシー](https://vocamac.com/privacy/) — 保存と通信。',
          '[GitHubリポジトリ](https://github.com/VocaHQ/vocamac)と[リリース](https://github.com/VocaHQ/vocamac/releases) — 2026年12月24日の1.4.0、ライセンス。',
          '課題[464](https://github.com/VocaHQ/vocamac/issues/464) — 利用者の報告(2026年12月25日時点で未解決)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[VoiceInk](/ja/power-local-llm/voiceink-review) — ローカルモデル対応の有料Mac音声入力。',
          '[FluidVoice](/ja/power-local-llm/fluidvoice-review) — 文章整形を備えたオープンソースのMac音声入力。',
          '[Handy](/ja/power-local-llm/handy-review) — 複数OS対応のローカル音声入力。',
          '[VocaLinux](/ja/power-local-llm/vocalinux-review) — Linux向けの姉妹ツール。',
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
    title: 'VocaMac 会先保存录音再转写：使用前请先核对',
    seoTitle: 'VocaMac 会先保存录音再转写：使用前请先核对',
    intro: '[VocaMac](https://vocamac.com) 是面向 Apple 芯片 Mac 的免费开源听写应用：按住按键、说话、松开，文字就出现在光标处。本文依据官网、隐私政策以及 GitHub 仓库、版本发布和问题列表撰写（查阅日期 2026 年 12 月 25 日），PromptQuorum 未安装或测试过它。',
    metaDescription: 'VocaMac 是面向 Apple 芯片 Mac 的免费本地听写工具。历史记录默认开启，录音会在转写前先写入磁盘。本文整理使用前应核对的存储、联网与已知问题。',
    twitterDescription: 'VocaMac 是面向 Apple 芯片 Mac 的免费本地听写。每段录音都会在转写前先保存。',
    audience: '适合想了解 VocaMac 保存什么、有哪些引擎、何时有内容离开电脑的 Mac 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'VocaMac 评测',
    targetKeywords: [
      'vocamac',
      'vocamac.com',
      'vocamac 听写',
      'vocamac 评测',
      'mac 免费听写 apple 芯片',
      'parakeet 听写 mac',
      'mac 语音输入 开源',
    ],
    current_models_mentioned: [
      'Parakeet',
      'Whisper',
      'Apple Speech',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**VocaMac 在你的 Mac 上转写，其[隐私政策](https://vocamac.com/privacy/)称每段录音会在转写前先写入磁盘，以免崩溃时丢失。** **默认情况下听写成功后删除音频，文字在历史记录中保留 30 天。**',
    quickAnswerTop: {
      zh: {
        question: 'VocaMac 会把我的声音发到云端吗？',
        answer: '开发者称默认不会：语音模型在 Mac 上运行。可选的 Custom Endpoint 会把录音上传到你自己运行的服务器。',
        bullets: [
          '免费、AGPL-3.0，开发者称无需账号、无遥测。',
          '需要运行 macOS 14 或更高版本的 Apple 芯片 Mac。',
          '引擎包括 Parakeet、Whisper 和 Apple Speech。',
          '历史记录默认开启，可缩短期限或关闭。',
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
        label: '安装 VocaMac 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'VocaMac 是什么？',
        anchor: 'what-is-vocamac',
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
            text: 'VocaMac 是一款 Mac 菜单栏应用，用本机语音识别把你说的话输入到任何应用。',
          },
          {
            type: 'plain-terms',
            text: '按住键说话，松开，文字就落在光标所在位置。',
          },
        ],
        items: [
          '维护情况：1.4.0 版于 2026 年 12 月 24 日发布，也是最近一次更新。',
          '引擎：Parakeet、Whisper、macOS 26 起的 Apple Speech，以及多个 sherpa-onnx 模型。',
          '语言：官网称可指定 43 种语言，各模型覆盖范围不同。',
          '附加功能：文件与系统声音转写、词典、片段、风格、Command Mode 和命令行工具。',
          '开发者：据隐私政策为 VocaHQ。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于开发者的网站、隐私政策、仓库和公开问题。PromptQuorum 未安装、运行或测量过 VocaMac，因此不评价准确率和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 VocaMac 之前',
        content: '**听写敏感内容之前，先检查历史记录设置。**',
        items: [
          '不显眼的一点：据[隐私政策](https://vocamac.com/privacy/)，听写失败时音频会保留以便重试，历史条目默认保存 30 天。',
          '已知问题（用户报告，2026 年 12 月 25 日仍未关闭）：[麦克风偶尔无法启动](https://github.com/VocaHQ/vocamac/issues/464)。',
          '需要留意：需要麦克风、辅助功能和输入监控权限；通过辅助功能还会读取光标周围文字，开发者称不会离开 Mac。',
          '替代方案：[VoiceInk](/zh/power-local-llm/voiceink-review)、[FluidVoice](/zh/power-local-llm/fluidvoice-review) 或 [Handy](/zh/power-local-llm/handy-review)。',
          '本页补充：把存储方式、联网行为和未关闭的报告放在一处。',
        ],
        note: '查阅日期：2026 年 12 月 25 日。',
      },
      overview: {
        id: 'what-is-vocamac',
        title: 'VocaMac 是什么？',
        content: [
          '**VocaMac 常驻菜单栏，提供多种语音引擎，可在速度、语言覆盖和内存占用之间取舍。** 说话时可在小浮层中显示文字，也可以选中文本后用语音让它修改。',
          '代码以 AGPL-3.0 发布在 [VocaHQ/vocamac](https://github.com/VocaHQ/vocamac)。同一团队另有 Linux 工具 [VocaLinux](/zh/power-local-llm/vocalinux-review)。',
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
            '获取方式': '[VocaMac-1.4.0-arm64.dmg](https://github.com/VocaHQ/vocamac/releases/download/v1.4.0/VocaMac-1.4.0-arm64.dmg)（开发者称已签名公证）',
          },
          {
            '选项': 'Homebrew',
            '获取方式': '`brew tap vocahq/vocamac`, `brew trust vocahq/vocamac`, `brew install --cask vocamac`',
          },
          {
            '选项': '官网',
            '获取方式': '[vocamac.com](https://vocamac.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[vocamac.com/privacy](https://vocamac.com/privacy/)，2026 年 11 月 1 日更新',
          },
          {
            '选项': '源代码',
            '获取方式': '[GitHub](https://github.com/VocaHQ/vocamac)，AGPL-3.0',
          },
          {
            '选项': '价格',
            '获取方式': '免费',
          },
        ],
        note: '当前版本为 2026 年 12 月 24 日发布的 1.4.0，也是最近一次更新。需要 Apple 芯片和 macOS 14 或更高版本。',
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
            '来源说法': 'Parakeet、Whisper、Apple Speech（macOS 26 起）、sherpa-onnx 模型',
          },
          {
            '项目': '模型下载',
            '来源说法': '约 44 MB 至 2.9 GB；内置一个小型 Whisper 模型',
          },
          {
            '项目': '语言',
            '来源说法': '可指定 43 种或自动识别（视模型而定）；中文、日语、韩语可用 SenseVoice',
          },
          {
            '项目': '实时显示',
            '来源说法': '支持，显示在小浮层中',
          },
          {
            '项目': 'CPU 使用',
            '来源说法': '部分模型仅用 CPU，其他使用 Neural Engine 或 GPU',
          },
          {
            '项目': '本地 API 服务',
            '来源说法': '未说明；附带命令行转写工具',
          },
        ],
        note: '不支持 Intel Mac。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**开发者称 VocaHQ 不收集数据：没有账号、统计、广告或遥测。** 据[隐私政策](https://vocamac.com/privacy/)，音频在 Mac 上转写，历史记录从不上传或同步。你可以全部删除、把保存期限设为一天到永久，或关闭历史记录。',
          '政策列出的联网行为：下载模型（主要来自 Hugging Face）、向 GitHub 检查更新、可选的 Custom Endpoint（接收你的录音）以及可选的远程整理（仅接收文字）。后两项在设置前处于关闭状态；崩溃报告只有你主动提交才会发送。',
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
            '应用': '[VoiceInk](/zh/power-local-llm/voiceink-review)',
            '平台': 'Mac',
            '价格 / 许可证': '付费 / GPL-3.0 源码',
            '主要区别': '支持 Whisper 和 Parakeet，iPhone 应用另售',
          },
          {
            '应用': '[FluidVoice](/zh/power-local-llm/fluidvoice-review)',
            '平台': 'Mac',
            '价格 / 许可证': '免费 / GPL-3.0',
            '主要区别': '本地语音模型，可选本地文字整理',
          },
          {
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '更简单，也支持 Windows 和 Linux',
          },
        ],
        note: '信息来自本站目录条目，请向各项目核实。我们未将它们与 VocaMac 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Intel Mac 能用吗？',
            a: '不能。开发者要求 Apple 芯片和 macOS 14 或更高版本。',
          },
          {
            q: '能离线使用吗？',
            a: '官网称音频留在 Mac 上，下载模型后可离线使用。',
          },
          {
            q: '能转写文件吗？',
            a: '能，README 列出了音视频文件和系统声音录制。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'VocaMac 是免费开放的 Mac 听写应用，本地引擎选择丰富，隐私政策也写得详细。局限在于：必须 Apple 芯片、历史记录默认开启、音频在转写前先写入磁盘，以及关于麦克风启动的未关闭报告。适合想自己挑模型的人；Windows 或 Linux 用户可看 Handy。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[vocamac.com](https://vocamac.com) — 功能、模型与系统要求，2026 年 12 月 25 日查阅。',
          '[隐私政策](https://vocamac.com/privacy/) — 存储与联网。',
          '[GitHub 仓库](https://github.com/VocaHQ/vocamac) 与[版本发布](https://github.com/VocaHQ/vocamac/releases) — 2026 年 12 月 24 日的 1.4.0 版与许可证。',
          '问题 [464](https://github.com/VocaHQ/vocamac/issues/464) — 用户报告，2026 年 12 月 25 日仍未关闭。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[VoiceInk](/zh/power-local-llm/voiceink-review) — 使用本地模型的付费 Mac 听写。',
          '[FluidVoice](/zh/power-local-llm/fluidvoice-review) — 带文字整理的开源 Mac 听写。',
          '[Handy](/zh/power-local-llm/handy-review) — 跨平台本地听写。',
          '[VocaLinux](/zh/power-local-llm/vocalinux-review) — Linux 版姊妹工具。',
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
    title: 'VocaMac يحفظ الصوت قبل تحويله إلى نص: تحقّق أولاً',
    seoTitle: 'VocaMac يحفظ الصوت قبل تحويله إلى نص: تحقّق أولاً',
    intro: '[VocaMac](https://vocamac.com) تطبيق إملاء مجاني مفتوح المصدر لأجهزة Mac بشرائح Apple Silicon: اضغط مفتاحاً وتكلّم ثم أفلته فيظهر النص عند المؤشر. يستند هذا العرض إلى الموقع الرسمي وسياسة الخصوصية ومستودع GitHub والإصدارات وسجل المشكلات كما اطّلعنا عليها في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'VocaMac إملاء محلي مجاني لأجهزة Mac بشرائح Apple Silicon. السجل مفعّل افتراضياً، ويُحفظ الصوت على القرص قبل تحويله إلى نص. ما ينبغي فحصه.',
    twitterDescription: 'VocaMac إملاء محلي مجاني على Mac بشرائح Apple Silicon. يحفظ كل تسجيل قبل تحويله إلى نص.',
    audience: 'لمستخدمي Mac الراغبين في معرفة ما يحفظه VocaMac والمحركات المتاحة ومتى يغادر شيء الجهاز.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة VocaMac',
    targetKeywords: [
      'vocamac',
      'vocamac.com',
      'إملاء vocamac',
      'مراجعة vocamac',
      'إملاء مجاني ماك apple silicon',
      'إملاء parakeet ماك',
      'تحويل الصوت إلى نص ماك مفتوح المصدر',
    ],
    current_models_mentioned: [
      'Parakeet',
      'Whisper',
      'Apple Speech',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**يحوّل VocaMac الكلام إلى نص على جهازك، وتقول [سياسة الخصوصية](https://vocamac.com/privacy/) إن كل تسجيل يُحفظ على القرص قبل تحويله حتى لا يضيع عند تعطل التطبيق.** **افتراضياً يُحذف الصوت بعد إملاء ناجح ويبقى النص في السجل 30 يوماً.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل VocaMac صوتي إلى السحابة؟',
        answer: 'ليس افتراضياً بحسب المطوّر: النماذج الصوتية تعمل على Mac. ويرفع خيار Custom Endpoint التسجيلات إلى خادم تديره أنت.',
        bullets: [
          'مجاني برخصة AGPL-3.0، دون حساب أو قياس عن بُعد وفق المطوّر.',
          'يحتاج إلى Mac بشريحة Apple Silicon ونظام macOS 14 أو أحدث.',
          'من المحركات Parakeet وWhisper وApple Speech.',
          'السجل مفعّل افتراضياً ويمكن تقصيره أو إيقافه.',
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
        label: 'قبل تثبيت VocaMac',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو VocaMac؟',
        anchor: 'what-is-vocamac',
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
            text: 'VocaMac تطبيق في شريط قوائم Mac يكتب ما تقوله في أي تطبيق بالتعرّف على الكلام داخل الجهاز.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط مفتاحاً وتتكلم ثم تفلته فتظهر الكلمات حيث المؤشر.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.4.0 في 24 ديسمبر 2026 وهو أيضاً آخر تحديث.',
          'المحركات: Parakeet وWhisper وApple Speech منذ macOS 26 وعدة نماذج sherpa-onnx.',
          'اللغات: يذكر الموقع إمكانية تثبيت 43 لغة، ولكل نموذج لغاته.',
          'إضافات: تحويل الملفات وصوت النظام وقاموس ومقتطفات وأنماط وCommand Mode وأداة سطر أوامر.',
          'المطوّر: VocaHQ بحسب سياسة الخصوصية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يعتمد هذا العرض على الموقع وسياسة الخصوصية والمستودع والمشكلات العامة. لم يثبّت PromptQuorum التطبيق ولم يشغّله أو يقِسه، فلا نقيّم الدقة والسرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت VocaMac',
        content: '**افحص إعدادات السجل قبل إملاء أي شيء حساس.**',
        items: [
          'ما لا يُبرز: بحسب [سياسة الخصوصية](https://vocamac.com/privacy/) يحتفظ الإملاء الفاشل بصوته لإعادة المحاولة، وتبقى المدخلات 30 يوماً ما لم تغيّر ذلك.',
          'مشكلة معروفة، تقرير مستخدم مفتوح في 25 ديسمبر 2026: [الميكروفون لا يبدأ أحياناً](https://github.com/VocaHQ/vocamac/issues/464).',
          'احذر: يطلب أذونات الميكروفون وإمكانية الوصول ومراقبة الإدخال؛ وبإمكانية الوصول يقرأ أيضاً النص المحيط بالمؤشر، ويقول المطوّر إنه لا يغادر الجهاز.',
          'البدائل: [VoiceInk](/ar/power-local-llm/voiceink-review) أو [FluidVoice](/ar/power-local-llm/fluidvoice-review) أو [Handy](/ar/power-local-llm/handy-review).',
          'ما تضيفه هذه الصفحة: سلوك التخزين والاتصالات والتقرير المفتوح في مكان واحد.',
        ],
        note: 'تم الاطلاع في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-vocamac',
        title: 'ما هو VocaMac؟',
        content: [
          '**يعيش VocaMac في شريط القوائم ويقدّم عدة محركات صوتية، فتوازن بين السرعة واللغات والذاكرة.** يمكن أن تظهر الكلمات أثناء الكلام، ويمكنك تعديل نص محدد بصوتك.',
          'الشيفرة عامة في [VocaHQ/vocamac](https://github.com/VocaHQ/vocamac) برخصة AGPL-3.0. ولدى الفريق نفسه أداة منفصلة لـ Linux هي [VocaLinux](/ar/power-local-llm/vocalinux-review).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُنزّل VocaMac بصيغة DMG من الموقع أو GitHub Releases، أو يُثبَّت عبر Homebrew.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'DMG',
            'طريقة الحصول': '[VocaMac-1.4.0-arm64.dmg](https://github.com/VocaHQ/vocamac/releases/download/v1.4.0/VocaMac-1.4.0-arm64.dmg)، موقّع وموثّق وفق المطوّر',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': '`brew tap vocahq/vocamac`, `brew trust vocahq/vocamac`, `brew install --cask vocamac`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[vocamac.com](https://vocamac.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[vocamac.com/privacy](https://vocamac.com/privacy/)، محدّثة في 1 نوفمبر 2026',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/VocaHQ/vocamac)، AGPL-3.0',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني',
          },
        ],
        note: 'الإصدار الحالي 1.4.0 بتاريخ 24 ديسمبر 2026 وهو آخر تحديث. يتطلب macOS 14 أو أحدث على Apple Silicon.',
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
            'البند': 'محركات الصوت',
            'ما تقوله المصادر': 'Parakeet وWhisper وApple Speech (منذ macOS 26) ونماذج sherpa-onnx',
          },
          {
            'البند': 'تنزيل النماذج',
            'ما تقوله المصادر': 'من نحو 44 MB إلى 2.9 GB؛ ويتضمن نموذج Whisper صغيراً',
          },
          {
            'البند': 'اللغات',
            'ما تقوله المصادر': '43 للاختيار أو كشف تلقائي بحسب النموذج؛ واليابانية والصينية والكورية عبر SenseVoice',
          },
          {
            'البند': 'النص الحي',
            'ما تقوله المصادر': 'نعم، في طبقة صغيرة',
          },
          {
            'البند': 'استخدام CPU',
            'ما تقوله المصادر': 'بعض النماذج تعمل على CPU فقط وأخرى على Neural Engine أو GPU',
          },
          {
            'البند': 'خادم API محلي',
            'ما تقوله المصادر': 'غير مذكور؛ وتتوفر أداة تفريغ من سطر الأوامر',
          },
        ],
        note: 'أجهزة Mac بمعالج Intel غير مدعومة.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يقول المطوّر إن VocaHQ لا تجمع أي بيانات: لا حساب ولا تحليلات ولا إعلانات ولا قياس عن بُعد.** ووفق [سياسة الخصوصية](https://vocamac.com/privacy/) يُحوَّل الصوت على Mac ولا يُرفع السجل أو يُزامن أبداً. يمكنك حذف كل المدخلات أو الاحتفاظ بها من يوم إلى الأبد أو إيقاف السجل.',
          'الاتصالات المذكورة: تنزيل النماذج (من Hugging Face غالباً)، والتحقق من التحديثات عبر GitHub، وخيار Custom Endpoint الذي يستقبل تسجيلاتك، وتنقيح خارجي اختياري يستقبل النص فقط. كلاهما متوقف حتى تضبطه، ولا يُرسل تقرير التعطل إلا إذا أرسلته بنفسك.',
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
            'التطبيق': '[VoiceInk](/ar/power-local-llm/voiceink-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مدفوع / مصدر GPL-3.0',
            'الفرق الرئيسي': 'Whisper وParakeet، وتطبيق iPhone يُباع منفصلاً',
          },
          {
            'التطبيق': '[FluidVoice](/ar/power-local-llm/fluidvoice-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الرئيسي': 'نماذج صوتية محلية وتنقيح نص محلي اختياري',
          },
          {
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'أبسط، ويعمل أيضاً على Windows وLinux',
          },
        ],
        note: 'المعلومات من سجلات دليلنا؛ تحقّق من كل مشروع. لم نختبر أياً منها مقارنةً بـ VocaMac.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل VocaMac على Mac بمعالج Intel؟',
            a: 'لا. يشترط المطوّر Apple Silicon ونظام macOS 14 أو أحدث.',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'يقول الموقع إن الصوت يبقى على Mac ويعمل دون شبكة بعد تنزيل النموذج.',
          },
          {
            q: 'هل يحوّل الملفات إلى نص؟',
            a: 'نعم، يذكر README ملفات الصوت والفيديو وتسجيل صوت النظام.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'VocaMac تطبيق إملاء مجاني ومفتوح لأجهزة Mac، بخيارات واسعة من المحركات المحلية وسياسة خصوصية مفصّلة. حدوده: يشترط Apple Silicon، والسجل مفعّل افتراضياً، ويُكتب الصوت على القرص قبل التحويل، وهناك تقرير مفتوح عن بدء الميكروفون. يناسب من يريد اختيار نموذجه؛ وعلى Windows أو Linux انظر Handy.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[vocamac.com](https://vocamac.com) — الميزات والنماذج والمتطلبات، اطُّلع عليها في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://vocamac.com/privacy/) — التخزين والاتصالات.',
          '[مستودع GitHub](https://github.com/VocaHQ/vocamac) و[الإصدارات](https://github.com/VocaHQ/vocamac/releases) — الإصدار 1.4.0 بتاريخ 24 ديسمبر 2026 والترخيص.',
          'المشكلة [464](https://github.com/VocaHQ/vocamac/issues/464) — تقرير مستخدم مفتوح في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[VoiceInk](/ar/power-local-llm/voiceink-review) — إملاء مدفوع على Mac بنماذج محلية.',
          '[FluidVoice](/ar/power-local-llm/fluidvoice-review) — إملاء مفتوح المصدر على Mac مع تنقيح النص.',
          '[Handy](/ar/power-local-llm/handy-review) — إملاء محلي متعدد الأنظمة.',
          '[VocaLinux](/ar/power-local-llm/vocalinux-review) — النظير على Linux.',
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
    title: 'VocaMac은 음성을 먼저 저장합니다: 사용 전 확인',
    seoTitle: 'VocaMac은 음성을 먼저 저장합니다: 사용 전 확인',
    intro: '[VocaMac](https://vocamac.com)은 Apple Silicon Mac용 무료 오픈 소스 받아쓰기 앱입니다. 키를 누르고 말한 뒤 떼면 커서 위치에 글이 나타납니다. 이 글은 공식 웹사이트, 개인정보 처리방침, GitHub 저장소와 릴리스, 이슈 목록을 2026년 12월 25일에 확인해 작성했으며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'VocaMac은 Apple Silicon Mac용 무료 로컬 받아쓰기 앱입니다. 기록이 기본으로 켜져 있고 음성은 전사 전에 디스크에 저장됩니다. 사용 전 확인하세요.',
    twitterDescription: 'VocaMac은 Apple Silicon Mac용 무료 로컬 받아쓰기입니다. 녹음은 전사하기 전에 저장됩니다.',
    audience: 'VocaMac이 무엇을 저장하고 어떤 엔진이 있으며 언제 정보가 컴퓨터를 벗어나는지 알고 싶은 Mac 사용자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'VocaMac 리뷰',
    targetKeywords: [
      'vocamac',
      'vocamac.com',
      'vocamac 받아쓰기',
      'vocamac 리뷰',
      'mac 무료 받아쓰기 apple silicon',
      'parakeet 받아쓰기 mac',
      'mac 음성 입력 오픈 소스',
    ],
    current_models_mentioned: [
      'Parakeet',
      'Whisper',
      'Apple Speech',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**VocaMac은 Mac에서 전사하며, [개인정보 처리방침](https://vocamac.com/privacy/)에 따르면 충돌로 잃지 않도록 각 녹음을 전사 전에 디스크에 저장합니다.** **기본적으로 받아쓰기가 성공하면 음성은 삭제되고 글은 기록에 30일 남습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'VocaMac은 음성을 클라우드로 보냅니까?',
        answer: '개발자에 따르면 기본적으로 보내지 않으며 음성 모델은 Mac에서 실행됩니다. 선택 기능인 Custom Endpoint를 설정하면 녹음이 직접 운영하는 서버로 업로드됩니다.',
        bullets: [
          '무료 AGPL-3.0이며 개발자에 따르면 계정과 원격 측정이 없습니다.',
          'macOS 14 이상의 Apple Silicon Mac이 필요합니다.',
          '엔진은 Parakeet, Whisper, Apple Speech 등입니다.',
          '기록은 기본으로 켜져 있으며 기간을 줄이거나 끌 수 있습니다.',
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
        label: 'VocaMac 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'VocaMac란?',
        anchor: 'what-is-vocamac',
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
            text: 'VocaMac은 기기 내 음성 인식으로 말한 내용을 어떤 앱에든 입력하는 Mac 메뉴 막대 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '키를 누른 채 말하고 떼면 커서가 있는 곳에 글이 들어갑니다.',
          },
        ],
        items: [
          '유지보수: 버전 1.4.0은 2026년 12월 24일에 출시되었고 이것이 마지막 업데이트이기도 합니다.',
          '엔진: Parakeet, Whisper, macOS 26 이상의 Apple Speech, 여러 sherpa-onnx 모델.',
          '언어: 웹사이트에 따르면 43개를 지정할 수 있으며 모델마다 지원 범위가 다릅니다.',
          '부가 기능: 파일·시스템 오디오 전사, 사전, 상용구, 스타일, Command Mode, 명령줄 도구.',
          '개발자: 개인정보 처리방침에 따르면 VocaHQ입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 글은 웹사이트, 개인정보 처리방침, 저장소, 공개 이슈에 근거합니다. PromptQuorum은 VocaMac을 설치·실행·측정하지 않았으므로 정확도와 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'VocaMac 설치 전에 확인할 점',
        content: '**민감한 내용을 말하기 전에 기록 설정을 확인하십시오.**',
        items: [
          '눈에 잘 띄지 않는 점: [개인정보 처리방침](https://vocamac.com/privacy/)에 따르면 받아쓰기가 실패하면 다시 시도할 수 있게 음성이 남고, 기록은 바꾸지 않으면 30일 보관됩니다.',
          '알려진 문제(2026년 12월 25일 기준 열려 있는 사용자 제보): [마이크가 가끔 시작되지 않음](https://github.com/VocaHQ/vocamac/issues/464).',
          '주의: 마이크, 손쉬운 사용, 입력 모니터링 권한이 필요합니다. 손쉬운 사용으로 커서 주변 글도 읽는데 개발자는 Mac을 벗어나지 않는다고 합니다.',
          '대안: [VoiceInk](/ko/power-local-llm/voiceink-review), [FluidVoice](/ko/power-local-llm/fluidvoice-review), [Handy](/ko/power-local-llm/handy-review).',
          '이 페이지가 더하는 것: 저장 방식, 네트워크 연결, 열린 제보를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-vocamac',
        title: 'VocaMac란?',
        content: [
          '**VocaMac은 메뉴 막대에 있으며 여러 음성 엔진을 제공해 속도, 언어, 메모리 사용량을 선택할 수 있습니다.** 말하는 동안 작은 창에 글을 표시하고, 선택한 글을 말로 고칠 수도 있습니다.',
          '코드는 AGPL-3.0으로 [VocaHQ/vocamac](https://github.com/VocaHQ/vocamac)에 공개되어 있습니다. 같은 팀의 Linux용 별도 도구로 [VocaLinux](/ko/power-local-llm/vocalinux-review)가 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**웹사이트나 GitHub Releases의 DMG를 받거나 Homebrew로 설치합니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': 'DMG',
            '설치 방법': '[VocaMac-1.4.0-arm64.dmg](https://github.com/VocaHQ/vocamac/releases/download/v1.4.0/VocaMac-1.4.0-arm64.dmg)(개발자에 따르면 서명·공증)',
          },
          {
            '항목': 'Homebrew',
            '설치 방법': '`brew tap vocahq/vocamac`, `brew trust vocahq/vocamac`, `brew install --cask vocamac`',
          },
          {
            '항목': '웹사이트',
            '설치 방법': '[vocamac.com](https://vocamac.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '설치 방법': '[vocamac.com/privacy](https://vocamac.com/privacy/), 2026년 11월 1일 갱신',
          },
          {
            '항목': '소스 코드',
            '설치 방법': '[GitHub](https://github.com/VocaHQ/vocamac), AGPL-3.0',
          },
          {
            '항목': '가격',
            '설치 방법': '무료',
          },
        ],
        note: '현재 버전은 2026년 12월 24일에 출시된 1.4.0이며 마지막 업데이트이기도 합니다. Apple Silicon의 macOS 14 이상이 필요합니다.',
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
            '출처에 적힌 내용': 'Parakeet, Whisper, Apple Speech(macOS 26 이상), sherpa-onnx 모델',
          },
          {
            '항목': '모델 다운로드',
            '출처에 적힌 내용': '약 44 MB에서 2.9 GB. 작은 Whisper 모델 포함',
          },
          {
            '항목': '언어',
            '출처에 적힌 내용': '43개 지정 또는 자동 감지(모델에 따라 다름). 한국어·일본어·중국어는 SenseVoice 지원',
          },
          {
            '항목': '실시간 표시',
            '출처에 적힌 내용': '있음(작은 오버레이)',
          },
          {
            '항목': 'CPU 사용',
            '출처에 적힌 내용': 'CPU 전용 모델과 Neural Engine·GPU를 쓰는 모델이 있습니다',
          },
          {
            '항목': '로컬 API 서버',
            '출처에 적힌 내용': '명시 없음. 명령줄 전사 도구 포함',
          },
        ],
        note: 'Intel Mac은 지원하지 않습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개발자는 VocaHQ가 데이터를 수집하지 않으며 계정, 분석, 광고, 원격 측정이 없다고 밝힙니다.** [개인정보 처리방침](https://vocamac.com/privacy/)에 따르면 음성은 Mac에서 전사되고 기록은 업로드되거나 동기화되지 않습니다. 전부 삭제하거나 하루에서 영구까지 보관 기간을 정하거나 기록을 끌 수 있습니다.',
          '방침에 적힌 연결은 모델 다운로드(주로 Hugging Face), GitHub 업데이트 확인, 녹음을 받는 선택형 Custom Endpoint, 글만 받는 선택형 원격 정리입니다. 뒤의 두 가지는 설정하기 전까지 꺼져 있고, 충돌 보고는 직접 제출할 때만 전송됩니다.',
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
            '앱': '[VoiceInk](/ko/power-local-llm/voiceink-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '유료 / GPL-3.0 소스',
            '주요 차이': 'Whisper와 Parakeet, iPhone 앱은 별도 판매',
          },
          {
            '앱': '[FluidVoice](/ko/power-local-llm/fluidvoice-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '주요 차이': '로컬 음성 모델과 선택형 로컬 글 정리',
          },
          {
            '앱': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '더 단순하며 Windows와 Linux에서도 실행',
          },
        ],
        note: '내용은 본 사이트 디렉터리 항목을 따랐습니다. 각 프로젝트에서 확인하십시오. VocaMac과 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Intel Mac에서 됩니까?',
            a: '안 됩니다. Apple Silicon과 macOS 14 이상이 필요합니다.',
          },
          {
            q: '오프라인에서 됩니까?',
            a: '웹사이트에 따르면 음성은 Mac에 남고 모델을 받은 뒤에는 오프라인에서 작동합니다.',
          },
          {
            q: '파일 전사가 됩니까?',
            a: '됩니다. README에 음성·영상 파일과 시스템 오디오 녹음이 적혀 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'VocaMac은 기기 내 엔진 선택 폭이 넓고 개인정보 처리방침이 자세한 무료 공개 Mac 받아쓰기 앱입니다. 한계는 Apple Silicon 필수, 기본으로 켜진 기록, 전사 전에 디스크에 쓰는 음성, 마이크 시작에 관한 열린 제보입니다. 모델을 직접 고르려는 분께 맞고 Windows나 Linux라면 Handy를 살펴보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[vocamac.com](https://vocamac.com) — 기능, 모델, 요구 사항(2026년 12월 25일 확인).',
          '[개인정보 처리방침](https://vocamac.com/privacy/) — 저장과 연결.',
          '[GitHub 저장소](https://github.com/VocaHQ/vocamac)와 [릴리스](https://github.com/VocaHQ/vocamac/releases) — 2026년 12월 24일의 1.4.0, 라이선스.',
          '이슈 [464](https://github.com/VocaHQ/vocamac/issues/464) — 사용자 제보(2026년 12월 25일 기준 열림).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[VoiceInk](/ko/power-local-llm/voiceink-review) — 로컬 모델을 쓰는 유료 Mac 받아쓰기.',
          '[FluidVoice](/ko/power-local-llm/fluidvoice-review) — 글 정리를 갖춘 오픈 소스 Mac 받아쓰기.',
          '[Handy](/ko/power-local-llm/handy-review) — 여러 운영체제용 로컬 받아쓰기.',
          '[VocaLinux](/ko/power-local-llm/vocalinux-review) — Linux용 자매 도구.',
          '[로컬 AI 앱 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
