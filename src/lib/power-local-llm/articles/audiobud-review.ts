// AudioBud Review: local dictation for Windows (fork of Handy)
// Slug: audiobud-review
// Sources (all read 2026-12-25, no hands-on testing): audiobud.amditis.tech (+ privacy, terms, roadmap), github.com/jamditis/audiobud
// (README, LICENSE, SYSTEM_REQUIREMENTS.md, docs/platform-support.md, release v0.6.5, issue #357, settings.rs), Microsoft Store package manifest.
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
    originalSource: 'https://audiobud.amditis.tech/',
    nugget: {
      angle: 'no Mac download yet',
      fact: 'Release v0.6.5 contains only Windows files; the site presents a macOS release candidate and the project\'s open issue #357 says no Mac disk image is published.',
      sourceUrl: 'https://github.com/jamditis/audiobud/issues/357',
      readDate: '2026-12-25',
    },
    title: 'AudioBud Review: Windows Only, No Mac Download Yet',
    seoTitle: 'AudioBud Review: Windows Only, No Mac Download Yet',
    intro: '[AudioBud](https://audiobud.amditis.tech/) is a free, MIT-licensed dictation app that types what you say into whatever window is in front, with speech recognition running on your own PC. Joe Amditis maintains it. This review rests on the project site, its GitHub repository and the Microsoft Store listing; PromptQuorum has not installed or tested AudioBud.',
    metaDescription: 'AudioBud is a free local dictation app for Windows with no Mac download published yet. Its Microsoft Store listing still serves version 0.4.4.',
    twitterDescription: 'AudioBud: free local dictation for Windows. No Mac download yet, and the Microsoft Store version is behind GitHub.',
    audience: 'Windows users who want push-to-talk dictation with local speech recognition and need to know what AudioBud requires, sends and leaves out.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'audiobud review',
    targetKeywords: [
      'audiobud review',
      'audiobud dictation',
      'audiobud mac download',
      'audiobud windows',
      'audiobud microsoft store',
      'local dictation app windows',
      'offline speech to text windows',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Windows PC',
    ],
    leadAnswerBlock: '**AudioBud is push-to-talk dictation for Windows that transcribes on the PC itself.** **There is no Mac download yet: the current release, 0.6.5, contains Windows files only, although the website announces a macOS release candidate.**',
    quickAnswerTop: {
      en: {
        question: 'Does AudioBud send my voice to the cloud?',
        answer: 'Not for transcription, according to the project: the speech model runs on your computer. An optional cleanup step, off by default, sends the transcript text (not the audio) to the provider you pick.',
        bullets: [
          'Free and open source under the MIT licence, with no account.',
          'Needs 64-bit Windows 10 or 11 and at least 4 GB of RAM.',
          'Parakeet V3 is the default speech model on Windows.',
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
        label: 'Before You Install AudioBud',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is AudioBud?',
        anchor: 'what-is-audiobud',
      },
      {
        label: 'Download and Requirements',
        anchor: 'get-it',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'data',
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
            text: 'AudioBud is a Windows dictation app that turns a keyboard shortcut and your voice into typed text in any app.',
          },
          {
            type: 'plain-terms',
            text: 'You press a key, speak, press again, and the words appear where your cursor is, worked out by a model on your own computer.',
          },
        ],
        items: [
          'Latest release: 0.6.5, published 22 October 2026, a maintenance release that updates the WebView2 runtime bundled with the portable Windows installer.',
          'The [Microsoft Store listing](https://apps.microsoft.com/detail/xpff8hfmd98gnd) serves version 0.4.4; per the README, Store installs then check the signed update feed.',
          'AudioBud is a detached fork of [Handy](/power-local-llm/handy-review) by CJ Pais.',
          'Maintainer: Joe Amditis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review: nothing here was measured by PromptQuorum, and transcription accuracy and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install AudioBud',
        content: '**Check the platform and the version before you download.**',
        items: [
          'Mac: the [project site](https://audiobud.amditis.tech/) calls Apple Silicon support a release candidate, and the project\'s own [issue #357](https://github.com/jamditis/audiobud/issues/357) records that no Mac disk image or Mac checksum file is published.',
          'Version: the Store package is older than the [GitHub release](https://github.com/jamditis/audiobud/releases/latest).',
          'Warnings: a direct download may trigger SmartScreen because few people have fetched that build; the README says to check that the signer is Joseph Amditis.',
          'Cloud option: the optional cleanup step includes hosted providers, so choose its endpoint deliberately.',
        ],
      },
      overview: {
        id: 'what-is-audiobud',
        title: 'What Is AudioBud?',
        content: [
          '**AudioBud records from your microphone, trims silence with the Silero voice activity detector, transcribes with a local model and inserts the text by clipboard paste or direct typing.** Recording works as press-to-toggle or hold-to-talk; the Windows default shortcut is Ctrl+Alt+Space.',
          'The model list includes Parakeet, Whisper, Moonshine, SenseVoice, GigaAM, Canary, Cohere and custom Whisper GGML files. Settings also cover custom words, word replacements, transcript history and an opt-in feature that learns frequent words from your own history. The code is on [GitHub](https://github.com/jamditis/audiobud).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download and Requirements',
        content: [
          '**Windows users can install from the Microsoft Store or download a signed installer from GitHub.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Microsoft Store (US)',
            Details: '[Store listing](https://apps.microsoft.com/detail/xpff8hfmd98gnd), version 0.4.4',
          },
          {
            Item: 'Direct installer',
            Details: '[.exe or .msi from the latest release](https://github.com/jamditis/audiobud/releases/latest), 0.6.5',
          },
          {
            Item: 'System',
            Details: 'Windows 10 or 11, 64-bit x64',
          },
          {
            Item: 'RAM',
            Details: '4 GB minimum, 8 GB recommended',
          },
          {
            Item: 'Free disk',
            Details: '4 GB minimum, 8 GB or more advised',
          },
          {
            Item: 'Graphics',
            Details: 'Optional; CPU only works but is slower',
          },
          {
            Item: 'Price and licence',
            Details: 'Free, MIT',
          },
          {
            Item: 'Website',
            Details: '[audiobud.amditis.tech](https://audiobud.amditis.tech/)',
          },
          {
            Item: 'Privacy policy',
            Details: '[Privacy page](https://audiobud.amditis.tech/privacy.html)',
          },
        ],
        note: 'Requirements come from the project\'s [system requirements](https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md). Speech models are downloaded inside the app; the site lists Parakeet V3 at 456 MB.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Data Flow and Privacy',
        content: [
          '**The [privacy policy](https://audiobud.amditis.tech/privacy.html) says audio, transcripts and history stay on your device, and that the project runs no account service and receives none of them.** Network activity covers model downloads from GitHub, the signed update check (on by default for the installer builds, and it can be switched off), and any provider you configure.',
          'Cleanup providers named in the README are OpenAI, Anthropic, Z.AI, OpenRouter, Groq, Cerebras, AWS Bedrock and a custom OpenAI-compatible endpoint. The source code sets the custom entry to a localhost address on the Ollama port by default, so this step can also run against a local server.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s statements and code defaults. PromptQuorum has not inspected the app\'s network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Windows users who dictate into many apps** and want transcription on their own machine.',
          '**Mac or Linux users should look at [Handy](/power-local-llm/handy-review) instead**: AudioBud [dropped Linux](https://github.com/jamditis/audiobud/blob/main/docs/platform-support.md) and has no published Mac build.',
          '**Anyone needing a finished 1.0** should note the version number and that the roadmap still lists reliability work.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / licence',
          'Key difference',
        ],
        rows: [
          {
            App: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / licence': 'Free / MIT',
            'Key difference': 'The project AudioBud was forked from',
          },
          {
            App: '[OpenWhispr](/power-local-llm/openwhispr-review)',
            Platforms: 'Mac, Windows, Linux, iOS',
            'Price / licence': 'Freemium / MIT',
            'Key difference': 'Adds meeting notes and paid cloud plans',
          },
          {
            App: '[Amical](/power-local-llm/amical-review)',
            Platforms: 'Mac, Windows',
            'Price / licence': 'Freemium / MIT',
            'Key difference': 'Local Whisper plus an optional cloud tier',
          },
        ],
        note: 'None of these was tested side by side; check each app\'s own page before choosing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can the cleanup step use a local model?',
            a: 'It can point at a custom OpenAI-compatible endpoint, and the default address in the code is a localhost port used by Ollama. Whether a given model cleans text well was not tested.',
          },
          {
            q: 'Is AudioBud available for Linux?',
            a: 'No. The project decided on 15 September 2026 to remove Linux and Nix from its maintained scope.',
          },
          {
            q: 'Can I use a different speech model?',
            a: 'Yes: besides the built-in engines, Whisper GGML files placed in the models folder are picked up automatically.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AudioBud fits Windows users who want free push-to-talk dictation with transcription on the PC and a signed installer. Skip it for now on a Mac or Linux, where [Handy](/power-local-llm/handy-review) covers both. It is a small single-maintainer fork, and nothing about accuracy or speed was verified here.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[AudioBud website](https://audiobud.amditis.tech/): features, downloads and platform status.',
          '[GitHub repository](https://github.com/jamditis/audiobud): README, licence, system requirements and platform decision.',
          '[Release v0.6.5](https://github.com/jamditis/audiobud/releases/tag/v0.6.5): assets and release notes, 22 October 2026.',
          '[Issue #357](https://github.com/jamditis/audiobud/issues/357): missing Mac download.',
          '[Privacy policy](https://audiobud.amditis.tech/privacy.html): data handling.',
          '[Microsoft Store listing](https://apps.microsoft.com/detail/xpff8hfmd98gnd): Store version and publisher.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Handy Review](/power-local-llm/handy-review): the upstream dictation app.',
          '[OpenWhispr Review](/power-local-llm/openwhispr-review): dictation and meeting notes.',
          '[Amical Review](/power-local-llm/amical-review): open-source dictation for Mac and Windows.',
          '[Local AI Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AudioBud Review: Windows Only, No Mac Download Yet',
      description: 'AudioBud is a free local dictation app for Windows with no Mac download published yet. Its Microsoft Store listing still serves version 0.4.4.',
      url: 'https://www.promptquorum.com/power-local-llm/audiobud-review',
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
        audienceType: 'Windows users who want push-to-talk dictation with local speech recognition and need to know what AudioBud requires, sends and leaves out.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'AudioBud',
        },
        {
          '@type': 'Thing',
          name: 'Speech-to-text dictation',
        },
        {
          '@type': 'Thing',
          name: 'Windows',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/audiobud-review',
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
          name: 'AudioBud Review',
          item: 'https://www.promptquorum.com/power-local-llm/audiobud-review',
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
    title: 'AudioBud-Test: nur Windows, noch kein Mac-Download',
    seoTitle: 'AudioBud-Test: nur Windows, noch kein Mac-Download',
    intro: '[AudioBud](https://audiobud.amditis.tech/) ist eine kostenlose Diktier-App unter MIT-Lizenz, die Gesprochenes in das Fenster im Vordergrund schreibt; die Spracherkennung läuft auf dem eigenen PC. Gepflegt wird sie von Joe Amditis. Grundlage dieses Berichts sind die Projektseite, das GitHub-Repository und der Eintrag im Microsoft Store; PromptQuorum hat AudioBud weder installiert noch getestet.',
    metaDescription: 'AudioBud ist eine kostenlose lokale Diktier-App für Windows, für den Mac gibt es noch keinen Download. Im Microsoft Store liegt Version 0.4.4.',
    twitterDescription: 'AudioBud: kostenloses lokales Diktieren unter Windows. Noch kein Mac-Download, und die Store-Version hinkt GitHub hinterher.',
    audience: 'Windows-Nutzer, die per Tastendruck diktieren und die Sprache lokal erkennen lassen möchten und wissen wollen, was AudioBud braucht, sendet und nicht bietet.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'audiobud test',
    targetKeywords: [
      'audiobud test',
      'audiobud diktieren',
      'audiobud mac download',
      'audiobud windows',
      'audiobud microsoft store',
      'lokale diktier app windows',
      'offline spracherkennung windows',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Windows PC',
    ],
    leadAnswerBlock: '**AudioBud ist eine Diktier-App für Windows mit Tastendruck-Aufnahme, die direkt auf dem PC transkribiert.** **Einen Mac-Download gibt es noch nicht: Das aktuelle Release 0.6.5 enthält nur Windows-Dateien, obwohl die Website einen macOS-Release-Kandidaten ankündigt.**',
    quickAnswerTop: {
      de: {
        question: 'Schickt AudioBud meine Stimme in die Cloud?',
        answer: 'Laut Projekt nicht für die Transkription: Das Sprachmodell läuft auf Ihrem Rechner. Ein optionaler Nachbearbeitungsschritt, standardmäßig aus, sendet den transkribierten Text (nicht das Audio) an den von Ihnen gewählten Anbieter.',
        bullets: [
          'Kostenlos und quelloffen unter MIT-Lizenz, ohne Konto.',
          'Benötigt 64-Bit-Windows 10 oder 11 und mindestens 4 GB RAM.',
          'Unter Windows ist Parakeet V3 das Standard-Sprachmodell.',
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
        label: 'Vor der Installation von AudioBud',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist AudioBud?',
        anchor: 'what-is-audiobud',
      },
      {
        label: 'Download und Voraussetzungen',
        anchor: 'get-it',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'data',
      },
      {
        label: 'Für wen geeignet',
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
            text: 'AudioBud ist eine Windows-Diktier-App, die aus einem Tastenkürzel und Ihrer Stimme getippten Text in jeder Anwendung macht.',
          },
          {
            type: 'plain-terms',
            text: 'Sie drücken eine Taste, sprechen, drücken erneut, und die Wörter erscheinen an der Cursorposition, berechnet von einem Modell auf Ihrem eigenen Rechner.',
          },
        ],
        items: [
          'Neuestes Release: 0.6.5 vom 22. Oktober 2026, ein Wartungsrelease, das die im portablen Windows-Installer enthaltene WebView2-Laufzeit aktualisiert.',
          'Im [Microsoft Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd) liegt Version 0.4.4; laut README prüfen Store-Installationen danach den signierten Update-Feed.',
          'AudioBud ist ein eigenständiger Fork von [Handy](/de/power-local-llm/handy-review) von CJ Pais.',
          'Maintainer: Joe Amditis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasierter Bericht: PromptQuorum hat nichts gemessen; Erkennungsgenauigkeit und Geschwindigkeit sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von AudioBud',
        content: '**Prüfen Sie vor dem Download Plattform und Version.**',
        items: [
          'Mac: Die [Projektseite](https://audiobud.amditis.tech/) nennt die Apple-Silicon-Unterstützung einen Release-Kandidaten, und das eigene [Issue #357](https://github.com/jamditis/audiobud/issues/357) hält fest, dass weder ein Mac-Image noch eine Mac-Prüfsummendatei veröffentlicht ist.',
          'Version: Das Store-Paket ist älter als das [GitHub-Release](https://github.com/jamditis/audiobud/releases/latest).',
          'Warnungen: Ein direkter Download kann SmartScreen auslösen, weil erst wenige diesen Build geladen haben; laut README sollte als Unterzeichner Joseph Amditis stehen.',
          'Cloud-Option: Die optionale Nachbearbeitung umfasst gehostete Anbieter, wählen Sie den Endpunkt daher bewusst.',
        ],
      },
      overview: {
        id: 'what-is-audiobud',
        title: 'Was ist AudioBud?',
        content: [
          '**AudioBud nimmt über das Mikrofon auf, schneidet Stille mit dem Silero-Sprachaktivitätsdetektor weg, transkribiert mit einem lokalen Modell und fügt den Text per Zwischenablage oder direktem Tippen ein.** Die Aufnahme funktioniert als Ein/Aus-Schalter oder mit gehaltener Taste; das Standardkürzel unter Windows ist Strg+Alt+Leertaste.',
          'Zur Modellliste gehören Parakeet, Whisper, Moonshine, SenseVoice, GigaAM, Canary, Cohere und eigene Whisper-GGML-Dateien. Dazu kommen eigene Wörter, Wortersetzungen, ein Transkriptverlauf und eine zuschaltbare Funktion, die häufige Wörter aus dem eigenen Verlauf lernt. Der Code liegt auf [GitHub](https://github.com/jamditis/audiobud).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Voraussetzungen',
        content: [
          '**Windows-Nutzer installieren aus dem Microsoft Store oder laden einen signierten Installer von GitHub.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Microsoft Store (US)',
            Angaben: '[Store-Eintrag](https://apps.microsoft.com/detail/xpff8hfmd98gnd), Version 0.4.4',
          },
          {
            Punkt: 'Direkter Installer',
            Angaben: '[.exe oder .msi aus dem neuesten Release](https://github.com/jamditis/audiobud/releases/latest), 0.6.5',
          },
          {
            Punkt: 'System',
            Angaben: 'Windows 10 oder 11, 64 Bit (x64)',
          },
          {
            Punkt: 'RAM',
            Angaben: 'mindestens 4 GB, 8 GB empfohlen',
          },
          {
            Punkt: 'Freier Speicher',
            Angaben: 'mindestens 4 GB, 8 GB oder mehr ratsam',
          },
          {
            Punkt: 'Grafik',
            Angaben: 'optional; nur CPU geht, ist aber langsamer',
          },
          {
            Punkt: 'Preis und Lizenz',
            Angaben: 'kostenlos, MIT',
          },
          {
            Punkt: 'Website',
            Angaben: '[audiobud.amditis.tech](https://audiobud.amditis.tech/)',
          },
          {
            Punkt: 'Datenschutz',
            Angaben: '[Datenschutzseite](https://audiobud.amditis.tech/privacy.html)',
          },
        ],
        note: 'Die Voraussetzungen stammen aus den [Systemanforderungen](https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md) des Projekts. Sprachmodelle werden in der App geladen; die Website nennt für Parakeet V3 456 MB.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Datenschutzerklärung](https://audiobud.amditis.tech/privacy.html) bleiben Audio, Transkripte und Verlauf auf Ihrem Gerät; das Projekt betreibt keinen Kontodienst und erhält nichts davon.** Netzwerkverkehr entsteht durch Modell-Downloads von GitHub, die Prüfung auf signierte Updates (bei den Installer-Versionen standardmäßig an, abschaltbar) und jeden Anbieter, den Sie einrichten.',
          'Als Anbieter für die Nachbearbeitung nennt das README OpenAI, Anthropic, Z.AI, OpenRouter, Groq, Cerebras, AWS Bedrock und einen eigenen OpenAI-kompatiblen Endpunkt. Im Quellcode zeigt der eigene Eintrag standardmäßig auf eine Localhost-Adresse am Ollama-Port, der Schritt kann also auch gegen einen lokalen Server laufen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Projekts und Voreinstellungen im Code. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Windows-Nutzer, die in viele Programme diktieren** und die Transkription auf dem eigenen Rechner wollen.',
          '**Mac- und Linux-Nutzer sollten eher [Handy](/de/power-local-llm/handy-review) ansehen**: AudioBud hat [Linux gestrichen](https://github.com/jamditis/audiobud/blob/main/docs/platform-support.md) und keinen Mac-Build veröffentlicht.',
          '**Wer eine fertige 1.0 braucht**, sollte die Versionsnummer beachten; die Roadmap führt noch Arbeiten an der Zuverlässigkeit auf.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtiger Unterschied',
        ],
        rows: [
          {
            App: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'kostenlos / MIT',
            'Wichtiger Unterschied': 'Das Projekt, von dem AudioBud abzweigt',
          },
          {
            App: '[OpenWhispr](/de/power-local-llm/openwhispr-review)',
            Plattformen: 'Mac, Windows, Linux, iOS',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtiger Unterschied': 'Zusätzlich Meetingnotizen und bezahlte Cloud-Tarife',
          },
          {
            App: '[Amical](/de/power-local-llm/amical-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtiger Unterschied': 'Lokales Whisper plus optionale Cloud-Stufe',
          },
        ],
        note: 'Keine dieser Apps wurde direkt verglichen; prüfen Sie vor der Wahl die jeweilige Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann die Nachbearbeitung ein lokales Modell nutzen?',
            a: 'Sie lässt sich auf einen eigenen OpenAI-kompatiblen Endpunkt richten, und die Standardadresse im Code ist ein Localhost-Port, den Ollama nutzt. Wie gut ein bestimmtes Modell den Text glättet, wurde nicht getestet.',
          },
          {
            q: 'Gibt es AudioBud für Linux?',
            a: 'Nein. Das Projekt hat am 15. September 2026 beschlossen, Linux und Nix nicht mehr zu pflegen.',
          },
          {
            q: 'Kann ich ein anderes Sprachmodell verwenden?',
            a: 'Ja: Neben den eingebauten Engines werden Whisper-GGML-Dateien im Modellordner automatisch erkannt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'AudioBud passt zu Windows-Nutzern, die kostenloses Diktieren per Tastendruck mit Transkription auf dem PC und signiertem Installer wollen. Auf Mac oder Linux verzichten Sie vorerst besser darauf; [Handy](/de/power-local-llm/handy-review) deckt beide ab. Es ist ein kleiner Fork mit einem Maintainer, und Genauigkeit und Tempo wurden hier nicht geprüft.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[AudioBud-Website](https://audiobud.amditis.tech/): Funktionen, Downloads und Plattformstatus.',
          '[GitHub-Repository](https://github.com/jamditis/audiobud): README, Lizenz, Systemanforderungen und Plattformentscheidung.',
          '[Release v0.6.5](https://github.com/jamditis/audiobud/releases/tag/v0.6.5): Dateien und Versionshinweise, 22. Oktober 2026.',
          '[Issue #357](https://github.com/jamditis/audiobud/issues/357): fehlender Mac-Download.',
          '[Datenschutzerklärung](https://audiobud.amditis.tech/privacy.html): Umgang mit Daten.',
          '[Eintrag im Microsoft Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd): Store-Version und Herausgeber.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Handy im Test](/de/power-local-llm/handy-review): die Ursprungs-App.',
          '[OpenWhispr im Test](/de/power-local-llm/openwhispr-review): Diktat und Meetingnotizen.',
          '[Amical im Test](/de/power-local-llm/amical-review): quelloffenes Diktieren für Mac und Windows.',
          '[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog lokaler KI-Werkzeuge.',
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
    title: 'Test AudioBud : Windows seulement, pas encore de Mac',
    seoTitle: 'Test AudioBud : Windows seulement, pas encore de Mac',
    intro: '[AudioBud](https://audiobud.amditis.tech/) est une application de dictée gratuite sous licence MIT qui saisit vos paroles dans la fenêtre active, avec une reconnaissance vocale exécutée sur votre PC. Joe Amditis en assure la maintenance. Ce test repose sur le site du projet, son dépôt GitHub et la fiche Microsoft Store ; PromptQuorum n’a ni installé ni essayé AudioBud.',
    metaDescription: 'AudioBud est une appli de dictée locale et gratuite pour Windows, sans téléchargement Mac publié. La fiche Microsoft Store propose la version 0.4.4.',
    twitterDescription: 'AudioBud : dictée locale gratuite sous Windows. Pas encore de version Mac, et le Store est en retard sur GitHub.',
    audience: 'Utilisateurs de Windows qui veulent dicter avec une touche, avec reconnaissance vocale locale, et savoir ce qu’AudioBud exige, envoie et ne propose pas.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test audiobud',
    targetKeywords: [
      'test audiobud',
      'audiobud dictée',
      'audiobud mac',
      'audiobud windows',
      'audiobud microsoft store',
      'application de dictée locale windows',
      'reconnaissance vocale hors ligne windows',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Windows PC',
    ],
    leadAnswerBlock: '**AudioBud est une application de dictée à la demande pour Windows qui transcrit directement sur le PC.** **Il n’existe pas encore de téléchargement Mac : la version actuelle, la 0.6.5, ne contient que des fichiers Windows, alors que le site annonce une version candidate pour macOS.**',
    quickAnswerTop: {
      fr: {
        question: 'AudioBud envoie-t-il ma voix dans le cloud ?',
        answer: 'Pas pour la transcription, selon le projet : le modèle vocal tourne sur votre ordinateur. Une étape de correction facultative, désactivée par défaut, envoie le texte transcrit (pas l’audio) au fournisseur que vous choisissez.',
        bullets: [
          'Gratuit et open source sous licence MIT, sans compte.',
          'Nécessite Windows 10 ou 11 en 64 bits et au moins 4 Go de RAM.',
          'Parakeet V3 est le modèle vocal par défaut sous Windows.',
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
        label: 'Avant d’installer AudioBud',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’AudioBud ?',
        anchor: 'what-is-audiobud',
      },
      {
        label: 'Téléchargement et configuration',
        anchor: 'get-it',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'data',
      },
      {
        label: 'Pour qui',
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
            text: 'AudioBud est une application de dictée Windows qui transforme un raccourci clavier et votre voix en texte saisi dans n’importe quel logiciel.',
          },
          {
            type: 'plain-terms',
            text: 'Vous appuyez sur une touche, parlez, appuyez à nouveau, et les mots apparaissent à l’emplacement du curseur, calculés par un modèle sur votre propre machine.',
          },
        ],
        items: [
          'Dernière version : 0.6.5, publiée le 22 octobre 2026, une version de maintenance qui actualise le composant WebView2 fourni avec l’installeur portable Windows.',
          'La [fiche Microsoft Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd) propose la version 0.4.4 ; d’après le README, ces installations consultent ensuite le flux de mises à jour signé.',
          'AudioBud est un fork détaché de [Handy](/fr/power-local-llm/handy-review), de CJ Pais.',
          'Mainteneur : Joe Amditis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Test fondé sur les sources : PromptQuorum n’a rien mesuré ; précision et vitesse de transcription ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer AudioBud',
        content: '**Vérifiez la plateforme et la version avant de télécharger.**',
        items: [
          'Mac : le [site du projet](https://audiobud.amditis.tech/) qualifie la prise en charge d’Apple Silicon de version candidate, et l’[issue n° 357](https://github.com/jamditis/audiobud/issues/357) du projet constate qu’aucune image disque ni somme de contrôle Mac n’est publiée.',
          'Version : le paquet du Store est plus ancien que la [version GitHub](https://github.com/jamditis/audiobud/releases/latest).',
          'Avertissements : un téléchargement direct peut déclencher SmartScreen, car peu de personnes ont récupéré cette version ; le README conseille de vérifier que le signataire est Joseph Amditis.',
          'Option cloud : la correction facultative propose des fournisseurs hébergés, choisissez donc son point d’accès en connaissance de cause.',
        ],
      },
      overview: {
        id: 'what-is-audiobud',
        title: 'Qu’est-ce qu’AudioBud ?',
        content: [
          '**AudioBud enregistre votre micro, coupe les silences avec le détecteur d’activité vocale Silero, transcrit avec un modèle local et insère le texte par collage ou saisie directe.** L’enregistrement fonctionne en bascule ou en maintenant la touche ; le raccourci Windows par défaut est Ctrl+Alt+Espace.',
          'La liste des modèles comprend Parakeet, Whisper, Moonshine, SenseVoice, GigaAM, Canary, Cohere et des fichiers Whisper GGML personnels. On trouve aussi un vocabulaire personnalisé, des remplacements de mots, un historique et une option qui apprend vos mots fréquents à partir de cet historique. Le code est sur [GitHub](https://github.com/jamditis/audiobud).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement et configuration',
        content: [
          '**Sous Windows, on installe depuis le Microsoft Store ou avec un installeur signé téléchargé sur GitHub.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Microsoft Store (US)',
            Détails: '[Fiche du Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd), version 0.4.4',
          },
          {
            'Élément': 'Installeur direct',
            Détails: '[.exe ou .msi de la dernière version](https://github.com/jamditis/audiobud/releases/latest), 0.6.5',
          },
          {
            'Élément': 'Système',
            Détails: 'Windows 10 ou 11, 64 bits (x64)',
          },
          {
            'Élément': 'RAM',
            Détails: '4 Go minimum, 8 Go recommandés',
          },
          {
            'Élément': 'Espace disque',
            Détails: '4 Go minimum, 8 Go ou plus conseillés',
          },
          {
            'Élément': 'Carte graphique',
            Détails: 'facultative ; le CPU seul fonctionne, plus lentement',
          },
          {
            'Élément': 'Prix et licence',
            Détails: 'gratuit, MIT',
          },
          {
            'Élément': 'Site web',
            Détails: '[audiobud.amditis.tech](https://audiobud.amditis.tech/)',
          },
          {
            'Élément': 'Confidentialité',
            Détails: '[Page de confidentialité](https://audiobud.amditis.tech/privacy.html)',
          },
        ],
        note: 'Ces exigences viennent de la [configuration requise](https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md) du projet. Les modèles se téléchargent dans l’application ; le site indique 456 Mo pour Parakeet V3.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Flux de données et confidentialité',
        content: [
          '**D’après la [politique de confidentialité](https://audiobud.amditis.tech/privacy.html), l’audio, les transcriptions et l’historique restent sur votre appareil ; le projet ne gère aucun service de compte et ne les reçoit pas.** Le réseau sert au téléchargement des modèles depuis GitHub, à la vérification des mises à jour signées (active par défaut avec les installeurs, désactivable) et au fournisseur que vous configurez.',
          'Pour la correction, le README cite OpenAI, Anthropic, Z.AI, OpenRouter, Groq, Cerebras, AWS Bedrock et un point d’accès personnalisé compatible OpenAI. Dans le code, cette entrée personnalisée pointe par défaut vers une adresse localhost sur le port d’Ollama : l’étape peut donc aussi viser un serveur local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet et les réglages par défaut du code. PromptQuorum n’a pas inspecté le trafic réseau de l’application.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les utilisateurs de Windows qui dictent dans de nombreux logiciels** et veulent une transcription sur leur machine.',
          '**Sous Mac ou Linux, regardez plutôt [Handy](/fr/power-local-llm/handy-review)** : AudioBud a [abandonné Linux](https://github.com/jamditis/audiobud/blob/main/docs/platform-support.md) et n’a pas publié de version Mac.',
          '**Si vous attendez une version 1.0 aboutie**, notez le numéro actuel : la feuille de route prévoit encore des travaux de fiabilité.',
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
            'Prix / licence': 'gratuit / MIT',
            'Différence principale': 'Le projet dont AudioBud est issu',
          },
          {
            Application: '[OpenWhispr](/fr/power-local-llm/openwhispr-review)',
            Plateformes: 'Mac, Windows, Linux, iOS',
            'Prix / licence': 'freemium / MIT',
            'Différence principale': 'Notes de réunion et offres cloud payantes',
          },
          {
            Application: '[Amical](/fr/power-local-llm/amical-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'freemium / MIT',
            'Différence principale': 'Whisper local et niveau cloud facultatif',
          },
        ],
        note: 'Aucune comparaison directe n’a été faite ; consultez la page de chaque application avant de choisir.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'La correction peut-elle utiliser un modèle local ?',
            a: 'Elle peut viser un point d’accès compatible OpenAI, et l’adresse par défaut du code est un port localhost utilisé par Ollama. La qualité obtenue avec un modèle donné n’a pas été testée.',
          },
          {
            q: 'AudioBud existe-t-il pour Linux ?',
            a: 'Non. Le projet a décidé le 15 septembre 2026 de ne plus maintenir Linux ni Nix.',
          },
          {
            q: 'Puis-je utiliser un autre modèle vocal ?',
            a: 'Oui : en plus des moteurs intégrés, les fichiers Whisper GGML placés dans le dossier des modèles sont détectés automatiquement.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AudioBud convient aux utilisateurs de Windows qui veulent une dictée gratuite à la demande, transcrite sur le PC, avec un installeur signé. Sur Mac ou Linux, passez votre tour pour l’instant : [Handy](/fr/power-local-llm/handy-review) couvre les deux. C’est un petit fork porté par une seule personne, et ni la précision ni la vitesse n’ont été vérifiées ici.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’AudioBud](https://audiobud.amditis.tech/) : fonctions, téléchargements et état des plateformes.',
          '[Dépôt GitHub](https://github.com/jamditis/audiobud) : README, licence, configuration requise et décision sur les plateformes.',
          '[Version 0.6.5](https://github.com/jamditis/audiobud/releases/tag/v0.6.5) : fichiers et notes, 22 octobre 2026.',
          '[Issue n° 357](https://github.com/jamditis/audiobud/issues/357) : téléchargement Mac absent.',
          '[Politique de confidentialité](https://audiobud.amditis.tech/privacy.html) : traitement des données.',
          '[Fiche Microsoft Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd) : version et éditeur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de Handy](/fr/power-local-llm/handy-review) : l’application d’origine.',
          '[Test d’OpenWhispr](/fr/power-local-llm/openwhispr-review) : dictée et notes de réunion.',
          '[Test d’Amical](/fr/power-local-llm/amical-review) : dictée open source pour Mac et Windows.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : tout le catalogue d’outils d’IA locale.',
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
    title: 'Análisis de AudioBud: solo Windows y todavía sin Mac',
    seoTitle: 'Análisis de AudioBud: solo Windows y todavía sin Mac',
    intro: '[AudioBud](https://audiobud.amditis.tech/) es una app de dictado gratuita con licencia MIT que escribe lo que dices en la ventana activa, con el reconocimiento de voz ejecutándose en tu propio PC. La mantiene Joe Amditis. Este análisis se basa en la web del proyecto, su repositorio de GitHub y la ficha de Microsoft Store; PromptQuorum no ha instalado ni probado AudioBud.',
    metaDescription: 'AudioBud es una app de dictado local y gratuita para Windows, sin descarga para Mac publicada. La ficha de Microsoft Store ofrece la versión 0.4.4.',
    twitterDescription: 'AudioBud: dictado local gratuito en Windows. Todavía sin descarga para Mac y con una versión atrasada en la Store.',
    audience: 'Personas con Windows que quieren dictar con un atajo, con reconocimiento de voz local, y saber qué exige, envía y deja fuera AudioBud.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis audiobud',
    targetKeywords: [
      'análisis audiobud',
      'audiobud dictado',
      'audiobud mac',
      'audiobud windows',
      'audiobud microsoft store',
      'app de dictado local windows',
      'voz a texto sin conexión windows',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Windows PC',
    ],
    leadAnswerBlock: '**AudioBud es una app de dictado por pulsación para Windows que transcribe en el propio PC.** **Todavía no hay descarga para Mac: la versión actual, la 0.6.5, solo incluye archivos de Windows, aunque la web anuncia una versión candidata para macOS.**',
    quickAnswerTop: {
      es: {
        question: '¿AudioBud envía mi voz a la nube?',
        answer: 'Según el proyecto, no para transcribir: el modelo de voz se ejecuta en tu ordenador. Un paso opcional de corrección, desactivado por defecto, envía el texto transcrito (no el audio) al proveedor que elijas.',
        bullets: [
          'Gratis y de código abierto con licencia MIT, sin cuenta.',
          'Necesita Windows 10 u 11 de 64 bits y al menos 4 GB de RAM.',
          'Parakeet V3 es el modelo de voz por defecto en Windows.',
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
        label: 'Antes de instalar AudioBud',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es AudioBud?',
        anchor: 'what-is-audiobud',
      },
      {
        label: 'Descarga y requisitos',
        anchor: 'get-it',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'data',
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
            text: 'AudioBud es una app de dictado para Windows que convierte un atajo de teclado y tu voz en texto escrito en cualquier programa.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas una tecla, hablas, la vuelves a pulsar y las palabras aparecen donde está el cursor, calculadas por un modelo en tu propio equipo.',
          },
        ],
        items: [
          'Última versión: 0.6.5, publicada el 22 de octubre de 2026, una versión de mantenimiento que actualiza el componente WebView2 incluido en el instalador portátil de Windows.',
          'La [ficha de Microsoft Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd) ofrece la versión 0.4.4; según el README, esas instalaciones consultan después el canal firmado de actualizaciones.',
          'AudioBud es un fork independiente de [Handy](/es/power-local-llm/handy-review), de CJ Pais.',
          'Mantenedor: Joe Amditis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes: PromptQuorum no ha medido nada; la precisión y la velocidad de transcripción no están evaluadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar AudioBud',
        content: '**Comprueba la plataforma y la versión antes de descargar.**',
        items: [
          'Mac: la [web del proyecto](https://audiobud.amditis.tech/) presenta el soporte para Apple Silicon como versión candidata, y la propia [incidencia n.º 357](https://github.com/jamditis/audiobud/issues/357) recoge que no hay imagen de disco ni archivo de sumas para Mac publicados.',
          'Versión: el paquete de la Store es más antiguo que la [versión de GitHub](https://github.com/jamditis/audiobud/releases/latest).',
          'Avisos: una descarga directa puede activar SmartScreen porque poca gente ha bajado esa compilación; el README pide comprobar que el firmante sea Joseph Amditis.',
          'Opción en la nube: la corrección opcional incluye proveedores alojados, así que elige su destino a conciencia.',
        ],
      },
      overview: {
        id: 'what-is-audiobud',
        title: '¿Qué es AudioBud?',
        content: [
          '**AudioBud graba tu micrófono, recorta los silencios con el detector de voz Silero, transcribe con un modelo local e inserta el texto pegándolo o escribiéndolo.** La grabación funciona como interruptor o manteniendo la tecla; el atajo por defecto en Windows es Ctrl+Alt+Espacio.',
          'La lista de modelos incluye Parakeet, Whisper, Moonshine, SenseVoice, GigaAM, Canary, Cohere y archivos Whisper GGML propios. También hay vocabulario personalizado, sustituciones de palabras, historial y una función opcional que aprende tus palabras frecuentes a partir del historial. El código está en [GitHub](https://github.com/jamditis/audiobud).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Descarga y requisitos',
        content: [
          '**En Windows se instala desde Microsoft Store o con un instalador firmado descargado de GitHub.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Microsoft Store (EE. UU.)',
            Detalles: '[Ficha de la Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd), versión 0.4.4',
          },
          {
            Elemento: 'Instalador directo',
            Detalles: '[.exe o .msi de la última versión](https://github.com/jamditis/audiobud/releases/latest), 0.6.5',
          },
          {
            Elemento: 'Sistema',
            Detalles: 'Windows 10 u 11 de 64 bits (x64)',
          },
          {
            Elemento: 'RAM',
            Detalles: '4 GB como mínimo, 8 GB recomendados',
          },
          {
            Elemento: 'Disco libre',
            Detalles: '4 GB como mínimo, mejor 8 GB o más',
          },
          {
            Elemento: 'Gráfica',
            Detalles: 'opcional; solo con CPU funciona, más lento',
          },
          {
            Elemento: 'Precio y licencia',
            Detalles: 'gratis, MIT',
          },
          {
            Elemento: 'Web',
            Detalles: '[audiobud.amditis.tech](https://audiobud.amditis.tech/)',
          },
          {
            Elemento: 'Privacidad',
            Detalles: '[Página de privacidad](https://audiobud.amditis.tech/privacy.html)',
          },
        ],
        note: 'Los requisitos proceden de los [requisitos del sistema](https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md) del proyecto. Los modelos de voz se descargan desde la app; la web indica 456 MB para Parakeet V3.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La [política de privacidad](https://audiobud.amditis.tech/privacy.html) dice que el audio, las transcripciones y el historial se quedan en tu dispositivo, y que el proyecto no tiene servicio de cuentas ni los recibe.** La red se usa para descargar modelos de GitHub, para comprobar actualizaciones firmadas (activado por defecto en los instaladores y desactivable) y con el proveedor que configures.',
          'Para la corrección, el README nombra OpenAI, Anthropic, Z.AI, OpenRouter, Groq, Cerebras, AWS Bedrock y un punto de acceso propio compatible con OpenAI. En el código, esa entrada propia apunta por defecto a una dirección localhost en el puerto de Ollama, así que el paso también puede usar un servidor local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto y valores por defecto del código. PromptQuorum no ha inspeccionado el tráfico de red de la app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Windows que dictan en muchos programas** y quieren transcripción en su propio equipo.',
          '**En Mac o Linux conviene mirar [Handy](/es/power-local-llm/handy-review)**: AudioBud [retiró Linux](https://github.com/jamditis/audiobud/blob/main/docs/platform-support.md) y no tiene compilación para Mac publicada.',
          '**Quien necesite una versión 1.0 madura** debe fijarse en el número de versión; la hoja de ruta aún prevé trabajo de fiabilidad.',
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
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'gratis / MIT',
            'Diferencia clave': 'El proyecto del que se bifurcó AudioBud',
          },
          {
            App: '[OpenWhispr](/es/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Precio / licencia': 'freemium / MIT',
            'Diferencia clave': 'Añade notas de reuniones y planes en la nube de pago',
          },
          {
            App: '[Amical](/es/power-local-llm/amical-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'freemium / MIT',
            'Diferencia clave': 'Whisper local y un nivel opcional en la nube',
          },
        ],
        note: 'No se han comparado directamente; revisa la página de cada app antes de elegir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿La corrección puede usar un modelo local?',
            a: 'Puede apuntar a un punto de acceso compatible con OpenAI, y la dirección por defecto del código es un puerto localhost que usa Ollama. No se ha probado lo bien que corrige un modelo concreto.',
          },
          {
            q: '¿Existe AudioBud para Linux?',
            a: 'No. El proyecto decidió el 15 de septiembre de 2026 dejar de mantener Linux y Nix.',
          },
          {
            q: '¿Puedo usar otro modelo de voz?',
            a: 'Sí: además de los motores incluidos, los archivos Whisper GGML que pongas en la carpeta de modelos se detectan solos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'AudioBud encaja con usuarios de Windows que quieren dictado gratuito por pulsación, con transcripción en el PC e instalador firmado. En Mac o Linux, mejor esperar: [Handy](/es/power-local-llm/handy-review) cubre ambos. Es un fork pequeño mantenido por una sola persona, y aquí no se han verificado ni la precisión ni la velocidad.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de AudioBud](https://audiobud.amditis.tech/): funciones, descargas y estado de las plataformas.',
          '[Repositorio en GitHub](https://github.com/jamditis/audiobud): README, licencia, requisitos y decisión sobre plataformas.',
          '[Versión 0.6.5](https://github.com/jamditis/audiobud/releases/tag/v0.6.5): archivos y notas, 22 de octubre de 2026.',
          '[Incidencia n.º 357](https://github.com/jamditis/audiobud/issues/357): descarga para Mac ausente.',
          '[Política de privacidad](https://audiobud.amditis.tech/privacy.html): tratamiento de datos.',
          '[Ficha de Microsoft Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd): versión y editor.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Handy](/es/power-local-llm/handy-review): la app de origen.',
          '[Análisis de OpenWhispr](/es/power-local-llm/openwhispr-review): dictado y notas de reuniones.',
          '[Análisis de Amical](/es/power-local-llm/amical-review): dictado de código abierto para Mac y Windows.',
          '[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    title: 'Análise do AudioBud: só Windows, sem Mac por ora',
    seoTitle: 'Análise do AudioBud: só Windows, sem Mac por ora',
    intro: 'O [AudioBud](https://audiobud.amditis.tech/) é um app de ditado gratuito, sob licença MIT, que digita o que você fala na janela ativa, com o reconhecimento de voz rodando no seu próprio PC. Quem mantém é Joe Amditis. Esta análise se baseia no site do projeto, no repositório do GitHub e na página da Microsoft Store; o PromptQuorum não instalou nem testou o AudioBud.',
    metaDescription: 'O AudioBud é um app gratuito de ditado local para Windows, sem download para Mac publicado. A página da Microsoft Store oferece a versão 0.4.4.',
    twitterDescription: 'AudioBud: ditado local gratuito no Windows. Ainda sem download para Mac, e a versão da Store está atrás do GitHub.',
    audience: 'Usuários de Windows que querem ditar com um atalho, com reconhecimento de voz local, e saber o que o AudioBud exige, envia e não oferece.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise audiobud',
    targetKeywords: [
      'análise audiobud',
      'audiobud ditado',
      'audiobud mac',
      'audiobud windows',
      'audiobud microsoft store',
      'app de ditado local windows',
      'voz para texto offline windows',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Windows PC',
    ],
    leadAnswerBlock: '**O AudioBud é um app de ditado por atalho para Windows que transcreve no próprio PC.** **Ainda não há download para Mac: a versão atual, a 0.6.5, traz apenas arquivos para Windows, embora o site anuncie uma versão candidata para macOS.**',
    quickAnswerTop: {
      pt: {
        question: 'O AudioBud envia minha voz para a nuvem?',
        answer: 'Segundo o projeto, não para transcrever: o modelo de voz roda no seu computador. Uma etapa opcional de revisão, desligada por padrão, envia o texto transcrito (não o áudio) ao provedor que você escolher.',
        bullets: [
          'Gratuito e de código aberto sob licença MIT, sem conta.',
          'Requer Windows 10 ou 11 de 64 bits e pelo menos 4 GB de RAM.',
          'O Parakeet V3 é o modelo de voz padrão no Windows.',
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
        label: 'Antes de instalar o AudioBud',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o AudioBud?',
        anchor: 'what-is-audiobud',
      },
      {
        label: 'Download e requisitos',
        anchor: 'get-it',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'data',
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
            text: 'O AudioBud é um app de ditado para Windows que transforma um atalho de teclado e a sua voz em texto digitado em qualquer programa.',
          },
          {
            type: 'plain-terms',
            text: 'Você aperta uma tecla, fala, aperta de novo, e as palavras aparecem onde está o cursor, calculadas por um modelo no seu próprio computador.',
          },
        ],
        items: [
          'Versão mais recente: 0.6.5, publicada em 22 de outubro de 2026, uma versão de manutenção que atualiza o componente WebView2 incluído no instalador portátil para Windows.',
          'A [página da Microsoft Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd) oferece a versão 0.4.4; segundo o README, essas instalações depois consultam o canal assinado de atualizações.',
          'O AudioBud é um fork independente do [Handy](/pt/power-local-llm/handy-review), de CJ Pais.',
          'Mantenedor: Joe Amditis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes: o PromptQuorum não mediu nada; precisão e velocidade de transcrição não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o AudioBud',
        content: '**Confira a plataforma e a versão antes de baixar.**',
        items: [
          'Mac: o [site do projeto](https://audiobud.amditis.tech/) trata o suporte a Apple Silicon como versão candidata, e a própria [issue 357](https://github.com/jamditis/audiobud/issues/357) registra que não há imagem de disco nem arquivo de checksum para Mac publicados.',
          'Versão: o pacote da Store é mais antigo que a [versão do GitHub](https://github.com/jamditis/audiobud/releases/latest).',
          'Avisos: um download direto pode acionar o SmartScreen porque poucas pessoas baixaram essa compilação; o README orienta conferir se o assinante é Joseph Amditis.',
          'Opção em nuvem: a revisão opcional inclui provedores hospedados, então escolha o destino com atenção.',
        ],
      },
      overview: {
        id: 'what-is-audiobud',
        title: 'O que é o AudioBud?',
        content: [
          '**O AudioBud grava o microfone, corta o silêncio com o detector de voz Silero, transcreve com um modelo local e insere o texto colando ou digitando.** A gravação funciona como liga/desliga ou segurando a tecla; o atalho padrão no Windows é Ctrl+Alt+Espaço.',
          'A lista de modelos inclui Parakeet, Whisper, Moonshine, SenseVoice, GigaAM, Canary, Cohere e arquivos Whisper GGML próprios. Há ainda vocabulário personalizado, substituição de palavras, histórico e um recurso opcional que aprende palavras frequentes a partir do seu histórico. O código está no [GitHub](https://github.com/jamditis/audiobud).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download e requisitos',
        content: [
          '**No Windows, instale pela Microsoft Store ou baixe um instalador assinado no GitHub.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Microsoft Store (EUA)',
            Detalhes: '[Página na Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd), versão 0.4.4',
          },
          {
            Item: 'Instalador direto',
            Detalhes: '[.exe ou .msi da versão mais recente](https://github.com/jamditis/audiobud/releases/latest), 0.6.5',
          },
          {
            Item: 'Sistema',
            Detalhes: 'Windows 10 ou 11 de 64 bits (x64)',
          },
          {
            Item: 'RAM',
            Detalhes: 'mínimo de 4 GB, 8 GB recomendados',
          },
          {
            Item: 'Espaço livre',
            Detalhes: 'mínimo de 4 GB, 8 GB ou mais é melhor',
          },
          {
            Item: 'Placa de vídeo',
            Detalhes: 'opcional; só com CPU funciona, mais devagar',
          },
          {
            Item: 'Preço e licença',
            Detalhes: 'grátis, MIT',
          },
          {
            Item: 'Site',
            Detalhes: '[audiobud.amditis.tech](https://audiobud.amditis.tech/)',
          },
          {
            Item: 'Privacidade',
            Detalhes: '[Página de privacidade](https://audiobud.amditis.tech/privacy.html)',
          },
        ],
        note: 'Os requisitos vêm dos [requisitos de sistema](https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md) do projeto. Os modelos de voz são baixados dentro do app; o site indica 456 MB para o Parakeet V3.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A [política de privacidade](https://audiobud.amditis.tech/privacy.html) diz que áudio, transcrições e histórico ficam no seu dispositivo e que o projeto não tem serviço de contas nem os recebe.** A rede é usada para baixar modelos do GitHub, verificar atualizações assinadas (ligado por padrão nos instaladores, pode ser desativado) e acessar o provedor que você configurar.',
          'Para a revisão, o README cita OpenAI, Anthropic, Z.AI, OpenRouter, Groq, Cerebras, AWS Bedrock e um endpoint próprio compatível com OpenAI. No código, essa opção própria aponta por padrão para um endereço localhost na porta do Ollama, então a etapa também pode usar um servidor local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto e padrões do código. O PromptQuorum não inspecionou o tráfego de rede do app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Quem usa Windows e dita em muitos programas** e quer a transcrição na própria máquina.',
          '**No Mac ou no Linux, vale olhar o [Handy](/pt/power-local-llm/handy-review)**: o AudioBud [retirou o Linux](https://github.com/jamditis/audiobud/blob/main/docs/platform-support.md) e não publicou versão para Mac.',
          '**Quem precisa de uma 1.0 madura** deve notar o número da versão; o roadmap ainda prevê trabalho de confiabilidade.',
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
            'Preço / licença': 'grátis / MIT',
            'Principal diferença': 'O projeto do qual o AudioBud nasceu',
          },
          {
            App: '[OpenWhispr](/pt/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Preço / licença': 'freemium / MIT',
            'Principal diferença': 'Acrescenta notas de reunião e planos pagos em nuvem',
          },
          {
            App: '[Amical](/pt/power-local-llm/amical-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'freemium / MIT',
            'Principal diferença': 'Whisper local e um nível opcional em nuvem',
          },
        ],
        note: 'Nenhum deles foi comparado lado a lado; consulte a página de cada app antes de escolher.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'A revisão pode usar um modelo local?',
            a: 'Ela pode apontar para um endpoint compatível com OpenAI, e o endereço padrão no código é uma porta localhost usada pelo Ollama. Não testamos a qualidade com nenhum modelo específico.',
          },
          {
            q: 'Existe AudioBud para Linux?',
            a: 'Não. O projeto decidiu em 15 de setembro de 2026 deixar de manter Linux e Nix.',
          },
          {
            q: 'Posso usar outro modelo de voz?',
            a: 'Sim: além dos mecanismos embutidos, arquivos Whisper GGML colocados na pasta de modelos são reconhecidos automaticamente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O AudioBud combina com quem usa Windows e quer ditado gratuito por atalho, com transcrição no PC e instalador assinado. No Mac ou no Linux, melhor esperar: o [Handy](/pt/power-local-llm/handy-review) atende os dois. É um fork pequeno mantido por uma pessoa, e nem a precisão nem a velocidade foram verificadas aqui.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do AudioBud](https://audiobud.amditis.tech/): recursos, downloads e situação das plataformas.',
          '[Repositório no GitHub](https://github.com/jamditis/audiobud): README, licença, requisitos e decisão sobre plataformas.',
          '[Versão 0.6.5](https://github.com/jamditis/audiobud/releases/tag/v0.6.5): arquivos e notas, 22 de outubro de 2026.',
          '[Issue 357](https://github.com/jamditis/audiobud/issues/357): download para Mac ausente.',
          '[Política de privacidade](https://audiobud.amditis.tech/privacy.html): tratamento de dados.',
          '[Página na Microsoft Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd): versão e editor.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Handy](/pt/power-local-llm/handy-review): o app de origem.',
          '[Análise do OpenWhispr](/pt/power-local-llm/openwhispr-review): ditado e notas de reunião.',
          '[Análise do Amical](/pt/power-local-llm/amical-review): ditado de código aberto para Mac e Windows.',
          '[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    title: 'AudioBudレビュー：Windows専用でMac版は未公開',
    seoTitle: 'AudioBudレビュー：Windows専用でMac版は未公開',
    intro: '[AudioBud](https://audiobud.amditis.tech/)は、話した内容を手前のウィンドウに入力する、MITライセンスの無料音声入力アプリです。音声認識はお使いのPC上で動きます。保守しているのはJoe Amditis氏です。本レビューはプロジェクトのサイト、GitHubリポジトリ、Microsoft Storeの掲載情報に基づきます。PromptQuorumはAudioBudをインストールもテストもしていません。',
    metaDescription: 'AudioBudはWindows向けの無料ローカル音声入力アプリです。Mac版のダウンロードは未公開で、Microsoft Storeで配布されているのは0.4.4版です。',
    twitterDescription: 'AudioBud：Windowsで使える無料のローカル音声入力。Mac版は未公開で、Store版はGitHub版より古い状態です。',
    audience: 'ショートカットで音声入力し、認識をローカルで行いたいWindowsユーザーで、AudioBudの要件と通信内容を知りたい人。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'audiobud レビュー',
    targetKeywords: [
      'audiobud レビュー',
      'audiobud 音声入力',
      'audiobud mac',
      'audiobud windows',
      'audiobud microsoft store',
      'ローカル 音声入力 windows',
      'オフライン 文字起こし windows',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Windows PC',
    ],
    leadAnswerBlock: '**AudioBudは、PC上で文字起こしを行うWindows向けのショートカット式音声入力アプリです。** **Mac版のダウンロードはまだありません。サイトではmacOSのリリース候補が案内されていますが、現行の0.6.5にはWindows用ファイルしか含まれません。**',
    quickAnswerTop: {
      ja: {
        question: 'AudioBudは音声をクラウドに送りますか？',
        answer: 'プロジェクトによれば、文字起こしには送りません。音声モデルはお使いのコンピューターで動きます。初期状態でオフの任意の整形機能を有効にすると、音声ではなく文字起こし後のテキストが選んだ提供元へ送られます。',
        bullets: [
          'MITライセンスの無料オープンソースで、アカウント不要。',
          '64ビットのWindows 10または11と、4GB以上のRAMが必要。',
          'Windowsの標準音声モデルはParakeet V3。',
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
        label: 'AudioBudを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'AudioBudとは',
        anchor: 'what-is-audiobud',
      },
      {
        label: 'ダウンロードと動作要件',
        anchor: 'get-it',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'data',
      },
      {
        label: 'どんな人向けか',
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
            text: 'AudioBudは、キー操作と声だけで、どのアプリにも文字を入力できるWindows向け音声入力アプリです。',
          },
          {
            type: 'plain-terms',
            text: 'キーを押して話し、もう一度押すと、カーソルの位置に文章が現れます。変換するのは自分のPC上のモデルです。',
          },
        ],
        items: [
          '最新版は2026年10月22日公開の0.6.5で、ポータブル版Windowsインストーラーに同梱されるWebView2ランタイムを更新する保守版です。',
          '[Microsoft Store](https://apps.microsoft.com/detail/xpff8hfmd98gnd)で配布されるのは0.4.4版です。READMEによると、Store版はその後、署名付きの更新情報を確認します。',
          'AudioBudはCJ Pais氏の[Handy](/ja/power-local-llm/handy-review)から独立したフォークです。',
          '保守担当：Joe Amditis氏。',
        ],
        callouts: [
          {
            type: 'note',
            text: '資料に基づくレビューです。PromptQuorumは何も測定しておらず、認識精度や速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AudioBudを入れる前に',
        content: '**ダウンロードの前に、対応OSとバージョンを確認してください。**',
        items: [
          'Mac：[公式サイト](https://audiobud.amditis.tech/)はApple Silicon対応をリリース候補としています。プロジェクト自身の[Issue #357](https://github.com/jamditis/audiobud/issues/357)には、Mac用ディスクイメージもチェックサムファイルも公開されていないと記録されています。',
          'バージョン：Storeのパッケージは[GitHubのリリース](https://github.com/jamditis/audiobud/releases/latest)より古いものです。',
          '警告：直接ダウンロードでは、まだ利用者が少ないビルドのためSmartScreenが表示されることがあります。READMEは署名者がJoseph Amditisであることの確認を勧めています。',
          'クラウド：任意の整形機能にはホスト型の提供元も含まれるため、接続先は意識して選んでください。',
        ],
      },
      overview: {
        id: 'what-is-audiobud',
        title: 'AudioBudとは',
        content: [
          '**AudioBudはマイクを録音し、Sileroの音声区間検出で無音を除き、ローカルモデルで文字起こしして、クリップボード貼り付けか直接入力で挿入します。** 録音は押して切り替える方式と押し続ける方式があり、Windowsの既定ショートカットはCtrl+Alt+Spaceです。',
          'モデルはParakeet、Whisper、Moonshine、SenseVoice、GigaAM、Canary、Cohereのほか、独自のWhisper GGMLファイルに対応します。独自の単語登録、単語の置換、履歴、履歴からよく使う語を学ぶ任意機能もあります。コードは[GitHub](https://github.com/jamditis/audiobud)で公開されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'ダウンロードと動作要件',
        content: [
          '**WindowsではMicrosoft Storeから入れるか、GitHubの署名付きインストーラーを使います。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'Microsoft Store（米国）',
            '内容': '[Store掲載ページ](https://apps.microsoft.com/detail/xpff8hfmd98gnd)、0.4.4版',
          },
          {
            '項目': '直接インストーラー',
            '内容': '[最新版の.exeまたは.msi](https://github.com/jamditis/audiobud/releases/latest)、0.6.5',
          },
          {
            '項目': 'OS',
            '内容': 'Windows 10／11、64ビット（x64）',
          },
          {
            '項目': 'RAM',
            '内容': '最低4GB、推奨8GB',
          },
          {
            '項目': '空き容量',
            '内容': '最低4GB、8GB以上が望ましい',
          },
          {
            '項目': 'グラフィック',
            '内容': '任意。CPUのみでも動くが遅くなる',
          },
          {
            '項目': '価格とライセンス',
            '内容': '無料、MIT',
          },
          {
            '項目': 'ウェブサイト',
            '内容': '[audiobud.amditis.tech](https://audiobud.amditis.tech/)',
          },
          {
            '項目': 'プライバシー',
            '内容': '[プライバシーのページ](https://audiobud.amditis.tech/privacy.html)',
          },
        ],
        note: '要件はプロジェクトの[システム要件](https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md)によるものです。音声モデルはアプリ内で取得します。サイトではParakeet V3は456MBとされています。',
      },
      dataPrivacy: {
        id: 'data',
        title: 'データの流れとプライバシー',
        content: [
          '**[プライバシーポリシー](https://audiobud.amditis.tech/privacy.html)は、音声・文字起こし・履歴は端末内にとどまり、プロジェクトはアカウントサービスを持たず、それらを受け取らないとしています。** 通信が発生するのは、GitHubからのモデル取得、署名付き更新の確認（インストーラー版では既定でオン、無効化可能）、設定した提供元への接続です。',
          '整形の提供元としてREADMEはOpenAI、Anthropic、Z.AI、OpenRouter、Groq、Cerebras、AWS Bedrock、OpenAI互換の独自エンドポイントを挙げています。ソースコードでは独自エンドポイントの既定値がOllamaのポートのlocalhostアドレスで、ローカルサーバーでも実行できます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクトの説明とコードの初期値です。PromptQuorumはアプリの通信を調査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'どんな人向けか',
        items: [
          '**多くのアプリに音声で入力するWindowsユーザー**で、文字起こしを自分のPCで行いたい人。',
          '**MacやLinuxの人は[Handy](/ja/power-local-llm/handy-review)を検討してください。** AudioBudは[Linux対応を終了](https://github.com/jamditis/audiobud/blob/main/docs/platform-support.md)し、Mac版は公開していません。',
          '**成熟した1.0版が必要な人**はバージョン番号に注意してください。ロードマップには信頼性の作業が残っています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'AudioBudのフォーク元',
          },
          {
            'アプリ': '[OpenWhispr](/ja/power-local-llm/openwhispr-review)',
            '対応OS': 'Mac、Windows、Linux、iOS',
            '価格／ライセンス': 'フリーミアム／MIT',
            '主な違い': '会議メモと有料クラウドプランあり',
          },
          {
            'アプリ': '[Amical](/ja/power-local-llm/amical-review)',
            '対応OS': 'Mac、Windows',
            '価格／ライセンス': 'フリーミアム／MIT',
            '主な違い': 'ローカルWhisperと任意のクラウド枠',
          },
        ],
        note: '直接の比較テストはしていません。選ぶ前に各アプリのページを確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '整形にローカルモデルを使えますか？',
            a: 'OpenAI互換の独自エンドポイントを指定でき、コード上の既定アドレスはOllamaが使うlocalhostのポートです。特定のモデルでの整形品質は試していません。',
          },
          {
            q: 'Linux版はありますか？',
            a: 'ありません。プロジェクトは2026年9月15日に、LinuxとNixを保守対象から外すと決めました。',
          },
          {
            q: '別の音声モデルは使えますか？',
            a: 'はい。内蔵エンジンに加え、モデルフォルダーに置いたWhisper GGMLファイルは自動的に認識されます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'AudioBudは、PC上で文字起こしする無料のショートカット式音声入力と署名付きインストーラーを求めるWindowsユーザーに向いています。MacやLinuxでは当面見送り、両方に対応する[Handy](/ja/power-local-llm/handy-review)が候補です。一人が保守する小さなフォークであり、精度と速度はここでは確認していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[AudioBud公式サイト](https://audiobud.amditis.tech/)：機能、ダウンロード、対応状況。',
          '[GitHubリポジトリ](https://github.com/jamditis/audiobud)：README、ライセンス、システム要件、対応OSの方針。',
          '[リリースv0.6.5](https://github.com/jamditis/audiobud/releases/tag/v0.6.5)：配布ファイルとリリースノート（2026年10月22日）。',
          '[Issue #357](https://github.com/jamditis/audiobud/issues/357)：Mac版ダウンロードがない件。',
          '[プライバシーポリシー](https://audiobud.amditis.tech/privacy.html)：データの扱い。',
          '[Microsoft Storeの掲載ページ](https://apps.microsoft.com/detail/xpff8hfmd98gnd)：Store版と発行元。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Handyレビュー](/ja/power-local-llm/handy-review)：フォーク元のアプリ。',
          '[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review)：音声入力と会議メモ。',
          '[Amicalレビュー](/ja/power-local-llm/amical-review)：MacとWindows向けのオープンソース音声入力。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。',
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
    title: 'AudioBud 评测：仅支持 Windows，暂无 Mac 版',
    seoTitle: 'AudioBud 评测：仅支持 Windows，暂无 Mac 版',
    intro: '[AudioBud](https://audiobud.amditis.tech/) 是一款采用 MIT 许可证的免费听写应用，把你说的话输入到当前窗口，语音识别在你自己的电脑上运行。维护者是 Joe Amditis。本评测依据项目网站、GitHub 仓库和 Microsoft Store 页面；PromptQuorum 没有安装或测试过 AudioBud。',
    metaDescription: 'AudioBud 是面向 Windows 的免费本地听写应用，目前尚未发布 Mac 下载。其 Microsoft Store 页面提供的仍是 0.4.4 版本，落后于 GitHub 上的最新版本。',
    twitterDescription: 'AudioBud：Windows 上的免费本地听写。暂无 Mac 版，商店版本落后于 GitHub。',
    audience: '希望用快捷键听写、在本地识别语音的 Windows 用户，想了解 AudioBud 的要求、联网内容和缺失功能。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'audiobud 评测',
    targetKeywords: [
      'audiobud 评测',
      'audiobud 听写',
      'audiobud mac 版',
      'audiobud windows',
      'audiobud 微软商店',
      'windows 本地听写软件',
      'windows 离线语音转文字',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Windows PC',
    ],
    leadAnswerBlock: '**AudioBud 是一款在电脑本地转写的 Windows 按键听写应用。** **目前还没有 Mac 下载：网站预告了 macOS 候选版本，但当前版本 0.6.5 只包含 Windows 文件。**',
    quickAnswerTop: {
      zh: {
        question: 'AudioBud 会把我的声音发到云端吗？',
        answer: '按项目说明，转写不会：语音模型在你的电脑上运行。默认关闭的可选润色步骤会把转写出的文本（不是音频）发送给你选择的服务商。',
        bullets: [
          'MIT 许可证下免费开源，无需账号。',
          '需要 64 位 Windows 10 或 11，内存至少 4 GB。',
          'Windows 上默认语音模型是 Parakeet V3。',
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
        label: '安装 AudioBud 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'AudioBud 是什么',
        anchor: 'what-is-audiobud',
      },
      {
        label: '下载与系统要求',
        anchor: 'get-it',
      },
      {
        label: '数据流向与隐私',
        anchor: 'data',
      },
      {
        label: '适合谁',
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
            text: 'AudioBud 是一款 Windows 听写应用，用一个快捷键和你的声音，在任意软件里打出文字。',
          },
          {
            type: 'plain-terms',
            text: '按下按键、说话、再按一次，文字就出现在光标处，由你电脑上的模型完成识别。',
          },
        ],
        items: [
          '最新版本为 2026 年 10 月 22 日发布的 0.6.5，是一次维护更新，升级了便携版 Windows 安装包内置的 WebView2 运行时。',
          '[Microsoft Store 页面](https://apps.microsoft.com/detail/xpff8hfmd98gnd)提供的是 0.4.4 版；README 称商店版之后会检查带签名的更新源。',
          'AudioBud 是 CJ Pais 的 [Handy](/zh/power-local-llm/handy-review) 的独立分支。',
          '维护者：Joe Amditis。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于公开资料：PromptQuorum 未做任何测量，未评估识别准确率和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 AudioBud 之前',
        content: '**下载前请先确认系统和版本。**',
        items: [
          'Mac：[项目网站](https://audiobud.amditis.tech/)把 Apple Silicon 支持称为候选版本，项目自己的 [issue #357](https://github.com/jamditis/audiobud/issues/357) 记录了目前没有发布 Mac 磁盘映像和校验文件。',
          '版本：商店里的安装包比 [GitHub 版本](https://github.com/jamditis/audiobud/releases/latest)旧。',
          '提示：直接下载的安装包可能触发 SmartScreen，因为下载过该版本的人还少；README 建议核对签名者是否为 Joseph Amditis。',
          '云端选项：可选润色步骤包含托管服务商，请有意识地选择接口。',
        ],
      },
      overview: {
        id: 'what-is-audiobud',
        title: 'AudioBud 是什么',
        content: [
          '**AudioBud 录下麦克风声音，用 Silero 语音活动检测去掉静音，用本地模型转写，再通过剪贴板粘贴或直接键入插入文字。** 录音支持按一下切换或按住说话，Windows 默认快捷键是 Ctrl+Alt+Space。',
          '模型包括 Parakeet、Whisper、Moonshine、SenseVoice、GigaAM、Canary、Cohere，以及自定义的 Whisper GGML 文件。还支持自定义词、词语替换、历史记录，以及一个可选功能：从你的历史记录中学习常用词。代码发布在 [GitHub](https://github.com/jamditis/audiobud)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '下载与系统要求',
        content: [
          '**Windows 用户可从 Microsoft Store 安装，或从 GitHub 下载带签名的安装包。**',
        ],
        columns: [
          '项目',
          '内容',
        ],
        rows: [
          {
            '项目': 'Microsoft Store（美国）',
            '内容': '[商店页面](https://apps.microsoft.com/detail/xpff8hfmd98gnd)，0.4.4 版',
          },
          {
            '项目': '直接安装包',
            '内容': '[最新版本的 .exe 或 .msi](https://github.com/jamditis/audiobud/releases/latest)，0.6.5',
          },
          {
            '项目': '系统',
            '内容': 'Windows 10 或 11，64 位（x64）',
          },
          {
            '项目': '内存',
            '内容': '最低 4 GB，建议 8 GB',
          },
          {
            '项目': '可用磁盘',
            '内容': '最低 4 GB，建议 8 GB 以上',
          },
          {
            '项目': '显卡',
            '内容': '可选；仅用 CPU 可运行但较慢',
          },
          {
            '项目': '价格与许可证',
            '内容': '免费，MIT',
          },
          {
            '项目': '网站',
            '内容': '[audiobud.amditis.tech](https://audiobud.amditis.tech/)',
          },
          {
            '项目': '隐私政策',
            '内容': '[隐私页面](https://audiobud.amditis.tech/privacy.html)',
          },
        ],
        note: '系统要求来自项目的[系统要求文档](https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md)。语音模型在应用内下载；网站列出 Parakeet V3 为 456 MB。',
      },
      dataPrivacy: {
        id: 'data',
        title: '数据流向与隐私',
        content: [
          '**[隐私政策](https://audiobud.amditis.tech/privacy.html)称音频、转写和历史记录保存在你的设备上，项目不运营账号服务，也不会收到这些内容。** 联网用于从 GitHub 下载模型、检查带签名的更新（安装版默认开启，可关闭），以及访问你配置的服务商。',
          'README 列出的润色服务商有 OpenAI、Anthropic、Z.AI、OpenRouter、Groq、Cerebras、AWS Bedrock，以及自定义的 OpenAI 兼容接口。源码中自定义接口默认指向 Ollama 端口的 localhost 地址，因此这一步也可以接本地服务器。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目的说法和代码默认值。PromptQuorum 没有检查应用的网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**需要在很多软件里听写的 Windows 用户**，并希望在本机转写。',
          '**Mac 或 Linux 用户建议看看 [Handy](/zh/power-local-llm/handy-review)**：AudioBud [已放弃 Linux](https://github.com/jamditis/audiobud/blob/main/docs/platform-support.md)，也没有发布 Mac 版本。',
          '**需要成熟 1.0 版本的用户**请注意版本号：路线图上仍有可靠性方面的工作。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／MIT',
            '主要区别': 'AudioBud 的分支来源',
          },
          {
            '应用': '[OpenWhispr](/zh/power-local-llm/openwhispr-review)',
            '平台': 'Mac、Windows、Linux、iOS',
            '价格／许可证': '免费增值／MIT',
            '主要区别': '增加会议纪要和付费云套餐',
          },
          {
            '应用': '[Amical](/zh/power-local-llm/amical-review)',
            '平台': 'Mac、Windows',
            '价格／许可证': '免费增值／MIT',
            '主要区别': '本地 Whisper 加可选云端档位',
          },
        ],
        note: '以上应用未做并排对比测试，选择前请查看各自页面。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '润色步骤能用本地模型吗？',
            a: '可以指向自定义的 OpenAI 兼容接口，代码中的默认地址是 Ollama 使用的 localhost 端口。具体模型的润色效果未经测试。',
          },
          {
            q: '有 Linux 版吗？',
            a: '没有。项目在 2026 年 9 月 15 日决定不再维护 Linux 和 Nix。',
          },
          {
            q: '可以换用其他语音模型吗？',
            a: '可以：除内置引擎外，放入模型文件夹的 Whisper GGML 文件会被自动识别。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'AudioBud 适合想要免费按键听写、在电脑本地转写并使用签名安装包的 Windows 用户。Mac 或 Linux 用户目前可以先跳过，[Handy](/zh/power-local-llm/handy-review) 两者都支持。它是由一个人维护的小型分支，本文没有核实准确率和速度。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[AudioBud 网站](https://audiobud.amditis.tech/)：功能、下载与平台状态。',
          '[GitHub 仓库](https://github.com/jamditis/audiobud)：README、许可证、系统要求和平台决定。',
          '[v0.6.5 版本](https://github.com/jamditis/audiobud/releases/tag/v0.6.5)：安装文件与发布说明（2026 年 10 月 22 日）。',
          '[issue #357](https://github.com/jamditis/audiobud/issues/357)：缺少 Mac 下载。',
          '[隐私政策](https://audiobud.amditis.tech/privacy.html)：数据处理方式。',
          '[Microsoft Store 页面](https://apps.microsoft.com/detail/xpff8hfmd98gnd)：商店版本和发布者。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Handy 评测](/zh/power-local-llm/handy-review)：上游听写应用。',
          '[OpenWhispr 评测](/zh/power-local-llm/openwhispr-review)：听写与会议纪要。',
          '[Amical 评测](/zh/power-local-llm/amical-review)：面向 Mac 和 Windows 的开源听写。',
          '[本地 AI 软件目录](/zh/directory)：完整的本地 AI 工具清单。',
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
    title: 'مراجعة AudioBud: لويندوز فقط ولا يوجد تنزيل لماك بعد',
    seoTitle: 'مراجعة AudioBud: لويندوز فقط ولا يوجد تنزيل لماك بعد',
    intro: '[AudioBud](https://audiobud.amditis.tech/) تطبيق إملاء مجاني برخصة MIT يكتب ما تقوله في النافذة النشطة، ويعمل التعرّف على الكلام على حاسوبك. يتولى صيانته Joe Amditis. تستند هذه المراجعة إلى موقع المشروع ومستودع GitHub وصفحة متجر Microsoft، ولم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'AudioBud تطبيق إملاء محلي مجاني لويندوز، ولم يُنشر له تنزيل لماك بعد. وتقدّم صفحته في متجر Microsoft الإصدار 0.4.4 الأقدم من إصدار GitHub.',
    twitterDescription: 'AudioBud: إملاء محلي مجاني على ويندوز. لا تنزيل لماك بعد، وإصدار المتجر أقدم من GitHub.',
    audience: 'مستخدمو ويندوز الذين يريدون الإملاء باختصار لوحة المفاتيح مع تعرّف محلي على الكلام ومعرفة ما يتطلبه AudioBud وما يرسله.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة audiobud',
    targetKeywords: [
      'مراجعة audiobud',
      'audiobud إملاء',
      'audiobud ماك',
      'audiobud ويندوز',
      'audiobud متجر مايكروسوفت',
      'تطبيق إملاء محلي لويندوز',
      'تحويل الكلام إلى نص دون اتصال',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Windows PC',
    ],
    leadAnswerBlock: '**AudioBud تطبيق إملاء بضغطة مفتاح لويندوز يحوّل الكلام إلى نص على الحاسوب نفسه.** **لا يوجد تنزيل لماك حتى الآن: الإصدار الحالي 0.6.5 يضم ملفات ويندوز فقط، رغم أن الموقع يعلن عن نسخة مرشّحة لنظام macOS.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل AudioBud صوتي إلى السحابة؟',
        answer: 'بحسب المشروع، لا لأغراض التفريغ: نموذج الكلام يعمل على حاسوبك. وهناك خطوة تحسين اختيارية معطّلة افتراضياً ترسل النص المفرّغ (لا الصوت) إلى المزوّد الذي تختاره.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة MIT ودون حساب.',
          'يتطلب ويندوز 10 أو 11 بإصدار 64 بت وذاكرة 4 GB على الأقل.',
          'Parakeet V3 هو نموذج الكلام الافتراضي على ويندوز.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت AudioBud',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو AudioBud؟',
        anchor: 'what-is-audiobud',
      },
      {
        label: 'التنزيل والمتطلبات',
        anchor: 'get-it',
      },
      {
        label: 'تدفّق البيانات والخصوصية',
        anchor: 'data',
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
            text: 'AudioBud تطبيق إملاء لويندوز يحوّل اختصار لوحة المفاتيح وصوتك إلى نص مكتوب في أي برنامج.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط مفتاحاً وتتحدث ثم تضغط مرة أخرى، فتظهر الكلمات عند المؤشر، ويحسبها نموذج على حاسوبك.',
          },
        ],
        items: [
          'أحدث إصدار: 0.6.5 بتاريخ 22 أكتوبر 2026، وهو إصدار صيانة يحدّث بيئة WebView2 المرفقة بمثبّت ويندوز المحمول.',
          'تقدّم [صفحة متجر Microsoft](https://apps.microsoft.com/detail/xpff8hfmd98gnd) الإصدار 0.4.4، ويذكر ملف README أن تثبيتات المتجر تتحقق بعد ذلك من قناة التحديثات الموقّعة.',
          'AudioBud تفرّع مستقل من [Handy](/ar/power-local-llm/handy-review) الذي طوّره CJ Pais.',
          'المشرف على المشروع: Joe Amditis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة مبنية على المصادر: لم يقِس PromptQuorum شيئاً، ولم تُقيَّم دقة التفريغ أو سرعته.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت AudioBud',
        content: '**تأكّد من النظام والإصدار قبل التنزيل.**',
        items: [
          'ماك: يصف [موقع المشروع](https://audiobud.amditis.tech/) دعم Apple Silicon بأنه نسخة مرشّحة، وتسجّل [المسألة رقم 357](https://github.com/jamditis/audiobud/issues/357) في المشروع نفسه أنه لا توجد صورة قرص ولا ملف تحقق منشور لماك.',
          'الإصدار: حزمة المتجر أقدم من [إصدار GitHub](https://github.com/jamditis/audiobud/releases/latest).',
          'تحذيرات: قد يُظهر التنزيل المباشر تنبيه SmartScreen لأن قلّة نزّلت هذا البناء، ويوصي ملف README بالتأكد من أن المُوقّع هو Joseph Amditis.',
          'خيار السحابة: خطوة التحسين الاختيارية تشمل مزوّدين مستضافين، فاختر وجهتها بوعي.',
        ],
      },
      overview: {
        id: 'what-is-audiobud',
        title: 'ما هو AudioBud؟',
        content: [
          '**يسجّل AudioBud صوت الميكروفون، ويقتطع الصمت بكاشف النشاط الصوتي Silero، ويفرّغ الكلام بنموذج محلي، ثم يُدرج النص باللصق من الحافظة أو بالكتابة المباشرة.** يعمل التسجيل بالتبديل أو بالضغط المستمر، والاختصار الافتراضي على ويندوز هو Ctrl+Alt+Space.',
          'تضم قائمة النماذج Parakeet وWhisper وMoonshine وSenseVoice وGigaAM وCanary وCohere وملفات Whisper GGML الخاصة. وتوجد أيضاً كلمات مخصّصة واستبدال للكلمات وسجلّ للتفريغ وميزة اختيارية تتعلّم كلماتك المتكررة من سجلّك. الشيفرة منشورة على [GitHub](https://github.com/jamditis/audiobud).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'التنزيل والمتطلبات',
        content: [
          '**على ويندوز يمكن التثبيت من متجر Microsoft أو تنزيل مثبّت موقّع من GitHub.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'متجر Microsoft (الولايات المتحدة)',
            'التفاصيل': '[صفحة المتجر](https://apps.microsoft.com/detail/xpff8hfmd98gnd)، الإصدار 0.4.4',
          },
          {
            'البند': 'المثبّت المباشر',
            'التفاصيل': '[ملف .exe أو .msi من أحدث إصدار](https://github.com/jamditis/audiobud/releases/latest)، 0.6.5',
          },
          {
            'البند': 'النظام',
            'التفاصيل': 'ويندوز 10 أو 11، 64 بت (x64)',
          },
          {
            'البند': 'الذاكرة',
            'التفاصيل': '4 GB حداً أدنى، ويُنصح بـ 8 GB',
          },
          {
            'البند': 'مساحة القرص',
            'التفاصيل': '4 GB حداً أدنى، والأفضل 8 GB أو أكثر',
          },
          {
            'البند': 'بطاقة الرسوميات',
            'التفاصيل': 'اختيارية؛ المعالج وحده يعمل لكن أبطأ',
          },
          {
            'البند': 'السعر والرخصة',
            'التفاصيل': 'مجاني، MIT',
          },
          {
            'البند': 'الموقع',
            'التفاصيل': '[audiobud.amditis.tech](https://audiobud.amditis.tech/)',
          },
          {
            'البند': 'الخصوصية',
            'التفاصيل': '[صفحة الخصوصية](https://audiobud.amditis.tech/privacy.html)',
          },
        ],
        note: 'المتطلبات مأخوذة من [متطلبات النظام](https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md) الخاصة بالمشروع. تُنزَّل نماذج الكلام من داخل التطبيق، ويذكر الموقع أن حجم Parakeet V3 هو 456 MB.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'تدفّق البيانات والخصوصية',
        content: [
          '**تقول [سياسة الخصوصية](https://audiobud.amditis.tech/privacy.html) إن الصوت والنصوص والسجلّ تبقى على جهازك، وإن المشروع لا يشغّل خدمة حسابات ولا يستلم شيئاً منها.** يقتصر الاتصال على تنزيل النماذج من GitHub، وفحص التحديثات الموقّعة (مفعّل افتراضياً في نسخ المثبّت ويمكن تعطيله)، وأي مزوّد تضبطه أنت.',
          'يذكر ملف README من مزوّدي التحسين: OpenAI وAnthropic وZ.AI وOpenRouter وGroq وCerebras وAWS Bedrock ونقطة وصول مخصّصة متوافقة مع OpenAI. وفي الشيفرة تشير النقطة المخصّصة افتراضياً إلى عنوان localhost على منفذ Ollama، فيمكن تشغيل الخطوة على خادم محلي أيضاً.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع وإعدادات الشيفرة الافتراضية. لم يفحص PromptQuorum حركة الشبكة للتطبيق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو ويندوز الذين يملون النصوص في برامج كثيرة** ويريدون التفريغ على أجهزتهم.',
          '**على ماك أو لينكس يُستحسن النظر في [Handy](/ar/power-local-llm/handy-review)**: فقد [أسقط AudioBud دعم لينكس](https://github.com/jamditis/audiobud/blob/main/docs/platform-support.md) ولم ينشر نسخة لماك.',
          '**من يحتاج إصدار 1.0 ناضجاً** فليلاحظ رقم الإصدار، فخارطة الطريق ما تزال تتضمن أعمال موثوقية.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'الأنظمة',
          'السعر / الرخصة',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'الأنظمة': 'Mac، Windows، Linux',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الأساسي': 'المشروع الذي تفرّع منه AudioBud',
          },
          {
            'التطبيق': '[OpenWhispr](/ar/power-local-llm/openwhispr-review)',
            'الأنظمة': 'Mac، Windows، Linux، iOS',
            'السعر / الرخصة': 'مجاني مع ميزات مدفوعة / MIT',
            'الفرق الأساسي': 'يضيف ملاحظات الاجتماعات وخططاً سحابية مدفوعة',
          },
          {
            'التطبيق': '[Amical](/ar/power-local-llm/amical-review)',
            'الأنظمة': 'Mac، Windows',
            'السعر / الرخصة': 'مجاني مع ميزات مدفوعة / MIT',
            'الفرق الأساسي': 'Whisper محلي مع مستوى سحابي اختياري',
          },
        ],
        note: 'لم تُجرَ مقارنة مباشرة بينها؛ راجع صفحة كل تطبيق قبل الاختيار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن أن تستخدم خطوة التحسين نموذجاً محلياً؟',
            a: 'يمكن توجيهها إلى نقطة وصول مخصّصة متوافقة مع OpenAI، والعنوان الافتراضي في الشيفرة منفذ localhost يستخدمه Ollama. لم تُختبر جودة التحسين بأي نموذج بعينه.',
          },
          {
            q: 'هل يتوفر AudioBud لنظام لينكس؟',
            a: 'لا. قرر المشروع في 15 سبتمبر 2026 التوقف عن صيانة لينكس وNix.',
          },
          {
            q: 'هل أستطيع استخدام نموذج كلام آخر؟',
            a: 'نعم: إضافة إلى المحركات المدمجة، تُكتشف تلقائياً ملفات Whisper GGML الموضوعة في مجلد النماذج.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب AudioBud مستخدمي ويندوز الذين يريدون إملاءً مجانياً بضغطة مفتاح مع تفريغ على الحاسوب ومثبّت موقّع. أما على ماك أو لينكس فالأفضل تأجيله، و[Handy](/ar/power-local-llm/handy-review) يغطي الاثنين. إنه تفرّع صغير يشرف عليه شخص واحد، ولم تُتحقق هنا دقته أو سرعته.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع AudioBud](https://audiobud.amditis.tech/): الميزات والتنزيلات وحالة الأنظمة.',
          '[مستودع GitHub](https://github.com/jamditis/audiobud): ملف README والرخصة والمتطلبات وقرار الأنظمة.',
          '[الإصدار v0.6.5](https://github.com/jamditis/audiobud/releases/tag/v0.6.5): الملفات وملاحظات الإصدار، 22 أكتوبر 2026.',
          '[المسألة رقم 357](https://github.com/jamditis/audiobud/issues/357): غياب تنزيل ماك.',
          '[سياسة الخصوصية](https://audiobud.amditis.tech/privacy.html): التعامل مع البيانات.',
          '[صفحة متجر Microsoft](https://apps.microsoft.com/detail/xpff8hfmd98gnd): إصدار المتجر والناشر.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Handy](/ar/power-local-llm/handy-review): التطبيق الأصلي.',
          '[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review): الإملاء وملاحظات الاجتماعات.',
          '[مراجعة Amical](/ar/power-local-llm/amical-review): إملاء مفتوح المصدر لماك وويندوز.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'AudioBud 리뷰: Windows 전용, Mac은 아직 없음',
    seoTitle: 'AudioBud 리뷰: Windows 전용, Mac은 아직 없음',
    intro: '[AudioBud](https://audiobud.amditis.tech/)는 말한 내용을 현재 창에 입력해 주는 MIT 라이선스의 무료 받아쓰기 앱이며, 음성 인식은 사용자의 PC에서 실행됩니다. 관리자는 Joe Amditis입니다. 이 리뷰는 프로젝트 사이트, GitHub 저장소, Microsoft Store 페이지를 근거로 합니다. PromptQuorum은 AudioBud를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'AudioBud는 Windows용 무료 로컬 받아쓰기 앱이며 Mac 다운로드는 아직 공개되지 않았습니다. Microsoft Store에서는 여전히 0.4.4 버전을 제공합니다.',
    twitterDescription: 'AudioBud: Windows용 무료 로컬 받아쓰기. Mac 다운로드는 아직 없고 스토어 버전은 GitHub보다 오래되었습니다.',
    audience: '단축키로 받아쓰고 음성 인식을 로컬에서 처리하려는 Windows 사용자 중 AudioBud의 요구 사항과 전송 내용을 알고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'audiobud 리뷰',
    targetKeywords: [
      'audiobud 리뷰',
      'audiobud 받아쓰기',
      'audiobud mac',
      'audiobud 윈도우',
      'audiobud 마이크로소프트 스토어',
      '윈도우 로컬 받아쓰기 앱',
      '오프라인 음성 텍스트 변환',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Windows PC',
    ],
    leadAnswerBlock: '**AudioBud는 PC에서 직접 음성을 받아쓰는 Windows용 단축키 받아쓰기 앱입니다.** **Mac 다운로드는 아직 없습니다. 웹사이트는 macOS 릴리스 후보를 알리고 있지만, 현재 릴리스 0.6.5에는 Windows 파일만 들어 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'AudioBud는 내 목소리를 클라우드로 보냅니까?',
        answer: '프로젝트 설명에 따르면 받아쓰기에는 보내지 않습니다. 음성 모델은 사용자의 컴퓨터에서 실행됩니다. 기본적으로 꺼져 있는 선택형 교정 단계를 켜면 음성이 아닌 받아쓴 텍스트가 선택한 제공업체로 전송됩니다.',
        bullets: [
          'MIT 라이선스의 무료 오픈소스이며 계정이 필요 없습니다.',
          '64비트 Windows 10 또는 11과 최소 4 GB RAM이 필요합니다.',
          'Windows의 기본 음성 모델은 Parakeet V3입니다.',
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
        label: 'AudioBud 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'AudioBud란 무엇입니까',
        anchor: 'what-is-audiobud',
      },
      {
        label: '다운로드와 요구 사항',
        anchor: 'get-it',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'data',
      },
      {
        label: '어떤 사람에게 맞습니까',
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
            text: 'AudioBud는 단축키와 목소리만으로 어떤 앱에든 글자를 입력해 주는 Windows 받아쓰기 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '키를 누르고 말한 뒤 다시 누르면 커서 위치에 글이 나타나며, 내 컴퓨터의 모델이 인식합니다.',
          },
        ],
        items: [
          '최신 릴리스는 2026년 10월 22일에 나온 0.6.5이며, 휴대용 Windows 설치 파일에 포함된 WebView2 런타임을 갱신한 유지보수 릴리스입니다.',
          '[Microsoft Store 페이지](https://apps.microsoft.com/detail/xpff8hfmd98gnd)는 0.4.4 버전을 제공합니다. README에 따르면 스토어 설치본은 이후 서명된 업데이트 피드를 확인합니다.',
          'AudioBud는 CJ Pais의 [Handy](/ko/power-local-llm/handy-review)에서 갈라져 나온 독립 포크입니다.',
          '관리자: Joe Amditis.',
        ],
        callouts: [
          {
            type: 'note',
            text: '자료에 근거한 리뷰입니다. PromptQuorum은 아무것도 측정하지 않았으며 인식 정확도와 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AudioBud 설치 전 확인',
        content: '**다운로드하기 전에 운영체제와 버전을 확인하십시오.**',
        items: [
          'Mac: [프로젝트 사이트](https://audiobud.amditis.tech/)는 Apple Silicon 지원을 릴리스 후보로 소개하며, 프로젝트의 [이슈 #357](https://github.com/jamditis/audiobud/issues/357)에는 Mac 디스크 이미지와 체크섬 파일이 공개되지 않았다고 기록되어 있습니다.',
          '버전: 스토어 패키지는 [GitHub 릴리스](https://github.com/jamditis/audiobud/releases/latest)보다 오래되었습니다.',
          '경고: 직접 내려받으면 해당 빌드를 받은 사람이 적어 SmartScreen이 나타날 수 있습니다. README는 서명자가 Joseph Amditis인지 확인하라고 안내합니다.',
          '클라우드 옵션: 선택형 교정 단계에는 호스팅 제공업체가 포함되므로 연결 대상을 신중히 고르십시오.',
        ],
      },
      overview: {
        id: 'what-is-audiobud',
        title: 'AudioBud란 무엇입니까',
        content: [
          '**AudioBud는 마이크를 녹음하고 Silero 음성 활동 감지로 무음을 잘라낸 뒤, 로컬 모델로 받아써서 클립보드 붙여넣기나 직접 입력으로 텍스트를 넣습니다.** 녹음은 눌러서 전환하거나 누른 채 말하는 방식이며, Windows 기본 단축키는 Ctrl+Alt+Space입니다.',
          '모델 목록에는 Parakeet, Whisper, Moonshine, SenseVoice, GigaAM, Canary, Cohere와 사용자 Whisper GGML 파일이 포함됩니다. 사용자 단어, 단어 치환, 받아쓰기 기록, 기록에서 자주 쓰는 단어를 학습하는 선택 기능도 있습니다. 코드는 [GitHub](https://github.com/jamditis/audiobud)에 공개되어 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드와 요구 사항',
        content: [
          '**Windows에서는 Microsoft Store에서 설치하거나 GitHub의 서명된 설치 파일을 내려받습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'Microsoft Store (미국)',
            '내용': '[스토어 페이지](https://apps.microsoft.com/detail/xpff8hfmd98gnd), 0.4.4 버전',
          },
          {
            '항목': '직접 설치 파일',
            '내용': '[최신 릴리스의 .exe 또는 .msi](https://github.com/jamditis/audiobud/releases/latest), 0.6.5',
          },
          {
            '항목': '시스템',
            '내용': 'Windows 10 또는 11, 64비트(x64)',
          },
          {
            '항목': 'RAM',
            '내용': '최소 4 GB, 8 GB 권장',
          },
          {
            '항목': '여유 디스크',
            '내용': '최소 4 GB, 8 GB 이상 권장',
          },
          {
            '항목': '그래픽',
            '내용': '선택 사항. CPU만으로도 동작하지만 느립니다',
          },
          {
            '항목': '가격과 라이선스',
            '내용': '무료, MIT',
          },
          {
            '항목': '웹사이트',
            '내용': '[audiobud.amditis.tech](https://audiobud.amditis.tech/)',
          },
          {
            '항목': '개인정보',
            '내용': '[개인정보 페이지](https://audiobud.amditis.tech/privacy.html)',
          },
        ],
        note: '요구 사항은 프로젝트의 [시스템 요구 사항](https://github.com/jamditis/audiobud/blob/main/SYSTEM_REQUIREMENTS.md)에 따른 것입니다. 음성 모델은 앱 안에서 내려받으며, 사이트는 Parakeet V3를 456 MB로 안내합니다.',
      },
      dataPrivacy: {
        id: 'data',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[개인정보 처리방침](https://audiobud.amditis.tech/privacy.html)에 따르면 음성, 받아쓴 글, 기록은 기기에 남으며 프로젝트는 계정 서비스를 운영하지 않고 이를 받지 않습니다.** 네트워크는 GitHub에서 모델 내려받기, 서명된 업데이트 확인(설치판은 기본 켜짐, 끌 수 있음), 직접 설정한 제공업체 접속에 쓰입니다.',
          '교정 제공업체로 README는 OpenAI, Anthropic, Z.AI, OpenRouter, Groq, Cerebras, AWS Bedrock과 OpenAI 호환 사용자 지정 엔드포인트를 듭니다. 소스 코드에서 사용자 지정 항목은 기본적으로 Ollama 포트의 localhost 주소를 가리키므로 로컬 서버로도 실행할 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명과 코드 기본값입니다. PromptQuorum은 앱의 네트워크 트래픽을 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '어떤 사람에게 맞습니까',
        items: [
          '**여러 프로그램에 받아쓰기를 하는 Windows 사용자** 중 자기 PC에서 처리하기를 원하는 분.',
          '**Mac이나 Linux 사용자는 [Handy](/ko/power-local-llm/handy-review)를 살펴보십시오.** AudioBud는 [Linux를 제외](https://github.com/jamditis/audiobud/blob/main/docs/platform-support.md)했고 Mac 빌드를 공개하지 않았습니다.',
          '**완성된 1.0이 필요한 분**은 버전 번호를 확인하십시오. 로드맵에 아직 안정성 작업이 남아 있습니다.',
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
            '앱': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'AudioBud의 원본 프로젝트',
          },
          {
            '앱': '[OpenWhispr](/ko/power-local-llm/openwhispr-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '회의록과 유료 클라우드 요금제 추가',
          },
          {
            '앱': '[Amical](/ko/power-local-llm/amical-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '로컬 Whisper와 선택형 클라우드 등급',
          },
        ],
        note: '직접 비교 테스트는 하지 않았습니다. 선택 전에 각 앱의 페이지를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '교정 단계에 로컬 모델을 쓸 수 있습니까?',
            a: 'OpenAI 호환 사용자 지정 엔드포인트를 지정할 수 있으며, 코드의 기본 주소는 Ollama가 쓰는 localhost 포트입니다. 특정 모델의 교정 품질은 시험하지 않았습니다.',
          },
          {
            q: 'Linux용 AudioBud가 있습니까?',
            a: '없습니다. 프로젝트는 2026년 9월 15일에 Linux와 Nix 유지보수를 중단하기로 결정했습니다.',
          },
          {
            q: '다른 음성 모델을 쓸 수 있습니까?',
            a: '예. 내장 엔진 외에 모델 폴더에 넣은 Whisper GGML 파일이 자동으로 인식됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'AudioBud는 PC에서 받아쓰는 무료 단축키 받아쓰기와 서명된 설치 파일을 원하는 Windows 사용자에게 맞습니다. Mac이나 Linux라면 지금은 건너뛰고 두 곳을 모두 지원하는 [Handy](/ko/power-local-llm/handy-review)를 보십시오. 한 사람이 관리하는 작은 포크이며, 정확도와 속도는 여기서 확인하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[AudioBud 웹사이트](https://audiobud.amditis.tech/): 기능, 다운로드, 플랫폼 현황.',
          '[GitHub 저장소](https://github.com/jamditis/audiobud): README, 라이선스, 시스템 요구 사항, 플랫폼 결정.',
          '[릴리스 v0.6.5](https://github.com/jamditis/audiobud/releases/tag/v0.6.5): 파일과 릴리스 노트(2026년 10월 22일).',
          '[이슈 #357](https://github.com/jamditis/audiobud/issues/357): Mac 다운로드 부재.',
          '[개인정보 처리방침](https://audiobud.amditis.tech/privacy.html): 데이터 처리.',
          '[Microsoft Store 페이지](https://apps.microsoft.com/detail/xpff8hfmd98gnd): 스토어 버전과 게시자.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Handy 리뷰](/ko/power-local-llm/handy-review): 원본 받아쓰기 앱.',
          '[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review): 받아쓰기와 회의록.',
          '[Amical 리뷰](/ko/power-local-llm/amical-review): Mac·Windows용 오픈소스 받아쓰기.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
