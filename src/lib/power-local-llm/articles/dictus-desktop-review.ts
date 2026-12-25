// Dictus Desktop Review: local dictation app by PIVI Solutions (fork of Handy)
// Slug: dictus-desktop-review
// Companion to: handy-review, openwhispr-review, voicetypr-review, voiceink-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/getdictus/dictus-desktop (README, LICENSE, docs/PRIVACY.md,
// source at tag v0.3.1, compare v0.3.1...main, releases, issues 8 and 83), getdictus.com (privacy 2026-12-17, terms 2026-11-02),
// pivi.solutions/mentions-legales. Free app: no price localisation needed. No founder badge. No pictures (owner rule).
import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://getdictus.com',
    nugget: {
      angle: 'release 0.3.1 writes dictated text to logs',
      fact: 'Release 0.3.1 logs each transcription at the default log level; the project reported it in issue 83 and merged a fix on 2026-11-24 that is in no release as of 2026-12-25.',
      sourceUrl: 'https://github.com/getdictus/dictus-desktop/issues/83',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Dictus Desktop: Version 0.3.1 Writes Dictation to Logs',
    seoTitle: 'Dictus Desktop: Version 0.3.1 Writes Dictation to Logs',
    intro: 'Dictus Desktop is a free, MIT-licensed voice dictation app from PIVI Solutions for macOS, Windows and Linux. Its latest release is 0.3.1 of 19 November 2026, and the latest merged code change seen is dated 18 December 2026. This review is based on the [repository](https://github.com/getdictus/dictus-desktop), the [official site](https://getdictus.com) and the publisher\'s legal pages; PromptQuorum has not installed or tested the app.',
    metaDescription: 'Dictus Desktop transcribes on your computer, but release 0.3.1 also copies dictated text into its log file. Fix status, requirements and alternatives.',
    twitterDescription: 'Free local dictation for Mac, Windows and Linux. What to know about release 0.3.1 and its log file before you dictate anything confidential.',
    audience: 'People who want dictation that runs on their own computer and need to know what the current Dictus Desktop release stores and contacts.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dictus desktop review',
    targetKeywords: [
      'dictus desktop review',
      'dictus desktop',
      'dictus dictation',
      'offline dictation app',
      'open source dictation mac windows linux',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Qwen2.5',
      'Llama 3.2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
      'GPU',
    ],
    leadAnswerBlock: '**Dictus Desktop is a free, open-source dictation app that turns speech into text on your own computer.** **Its current release, 0.3.1, also writes what you dictate into its log file, and the fix is not yet in a release.**',
    quickAnswerTop: {
      en: {
        question: 'Does Dictus Desktop keep your dictation private?',
        answer: 'Speech recognition runs on your computer, and the project states that it collects no data. Release 0.3.1, however, copies each transcription into the app\'s log; the project reported this itself and merged a fix on 24 November 2026 that no release contains yet.',
        bullets: [
          'The log stays on your computer unless you or other software copy it.',
          'Text rewriting by a language model is off until you turn it on.',
          'If you pick a cloud provider for that rewriting, the text is sent to it.',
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
        label: 'Before You Install Dictus Desktop',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Dictus Desktop?',
        anchor: 'what-is-dictus-desktop',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'Features of the Desktop App',
        anchor: 'key-features',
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
            text: 'Dictus Desktop is a shortcut-driven dictation app that transcribes with Whisper or Parakeet models and pastes the result where your cursor is.',
          },
          {
            type: 'plain-terms',
            text: 'You press a key combination, talk, and the words appear in the program you are using, without a subscription or an account.',
          },
        ],
        items: [
          'Maintenance: release 0.3.1 of 19 November 2026 and merged code changes up to 18 December 2026, so no stale-project warning applies.',
          'Platforms: macOS 10.15 or later, Windows x64 and ARM64, Linux x64 and ARM64.',
          'Price and license: free, MIT.',
          'Maker: PIVI Solutions, a company in Paris; the app is a fork of Handy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository, source code of release 0.3.1, the official site and legal pages. Accuracy and speed of transcription are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Dictus Desktop',
        content: '**Before you dictate anything confidential, know that release 0.3.1 logs the text.**',
        items: [
          'What a quick install does not show: per the project\'s [issue 83](https://github.com/getdictus/dictus-desktop/issues/83), the full transcription is written to the console and to the log file at the default log level. Remove dictated text before attaching a log to a bug report.',
          'Known limit: per the [README](https://github.com/getdictus/dictus-desktop#readme), the Windows installer is not code-signed, so SmartScreen warns. On macOS the app is notarized, but per [issue 61](https://github.com/getdictus/dictus-desktop/issues/61) the .dmg download is not, so Gatekeeper can warn; that fix also came after 0.3.1.',
          'Be careful: speech models download from blob.handy.computer, a server that the [privacy document](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md) says Dictus does not control.',
          'Alternatives: [Handy](/power-local-llm/handy-review), [OpenWhispr](/power-local-llm/openwhispr-review), [VoiceTypr](/power-local-llm/voicetypr-review) or [VoiceInk](/power-local-llm/voiceink-review).',
          'What this page adds: the logging issue checked against the 0.3.1 source code, next to requirements and data flow.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Dictus Desktop.',
      },
      overview: {
        id: 'what-is-dictus-desktop',
        title: 'What Is Dictus Desktop?',
        content: [
          '**Dictus Desktop is a dictation app: press a shortcut, speak, and the text is pasted into the application you are using.** It is built with Tauri around a Rust core and offers a toggle or push-to-talk mode, with voice activity detection that filters out silence.',
          'It is published by PIVI Solutions and started as a fork of [Handy](https://github.com/cjpais/Handy); the program file is still named handy. Dictus also makes apps for iPhone and Android with their own features; this review covers only the desktop app.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The desktop app is a free download from the GitHub Releases page, with installers for all three systems.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS',
            'How to get it': '[Signed .dmg from Releases](https://github.com/getdictus/dictus-desktop/releases/latest), or the Homebrew cask',
          },
          {
            Option: 'Windows',
            'How to get it': '.msi or setup.exe, x64 and ARM64, [Releases](https://github.com/getdictus/dictus-desktop/releases/latest), unsigned',
          },
          {
            Option: 'Linux',
            'How to get it': 'AppImage, .deb or .rpm from [Releases](https://github.com/getdictus/dictus-desktop/releases/latest)',
          },
          {
            Option: 'Website',
            'How to get it': '[getdictus.com](https://getdictus.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[getdictus.com/en/privacy](https://www.getdictus.com/en/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[getdictus/dictus-desktop](https://github.com/getdictus/dictus-desktop), MIT',
          },
        ],
        note: 'Version 0.3.1, released 19 November 2026. With Homebrew: brew tap getdictus/tap, then brew install --cask dictus.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**No memory figure is published; what you need depends mostly on the speech model you pick.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'macOS',
            'What the sources say': '10.15 or later, Apple Silicon or Intel',
          },
          {
            Item: 'Whisper models',
            'What the sources say': 'GPU recommended for Medium and larger',
          },
          {
            Item: 'Parakeet V3',
            'What the sources say': 'CPU only; Intel 6th generation or AMD equivalent',
          },
          {
            Item: 'Linux text input',
            'What the sources say': 'xdotool (X11); wtype or dotool (Wayland)',
          },
          {
            Item: 'Permissions',
            'What the sources say': 'Microphone and accessibility',
          },
        ],
        note: 'The README calls Wayland support partial and reports Whisper crashes on some Windows and Linux setups.',
      },
      features: {
        id: 'key-features',
        title: 'Features of the Desktop App',
        content: [
          '**These come from the README and the source code; none has been tested here.**',
        ],
        items: [
          '**Speech engines.** Whisper in several sizes and Parakeet V3 with automatic language detection; further models are offered in the app.',
          '**Optional rewriting.** A language model can clean up or translate the text. The app lists small GGUF models such as Qwen2.5 1.5B (about 1.1 GB) and Llama 3.2 3B (about 2 GB) from Hugging Face and accepts your own GGUF files.',
          '**Other providers.** Ollama, LM Studio, Apple Intelligence or a cloud service of your choice can do the rewriting instead.',
          '**Command line control.** Flags start, stop or cancel a recording, which helps with custom shortcuts on Linux.',
          '**Updates.** A built-in updater checks each downloaded package against the project\'s signing key.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the project, audio is transcribed on your computer and there is no telemetry, analytics or account.** The [privacy document](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md) lists the network calls: an update check at start, which is on by default and can be switched off, and model downloads that you start.',
          'A cloud provider receives your transcribed text and the prompt only if you set one up for rewriting. The [privacy policy](https://www.getdictus.com/en/privacy), dated 17 December 2026, says the same.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s statements. PromptQuorum has not inspected the app\'s network traffic or its log files on a running system.',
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
            'Key difference': 'The project Dictus was forked from',
          },
          {
            App: '[OpenWhispr](/power-local-llm/openwhispr-review)',
            Platforms: 'Mac, Windows, Linux, iPhone',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Adds meeting notes and an optional cloud',
          },
          {
            App: '[VoiceTypr](/power-local-llm/voicetypr-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'One-time fee / AGPL-3.0',
            'Key difference': 'Local models, cloud features opt-in',
          },
          {
            App: '[VoiceInk](/power-local-llm/voiceink-review)',
            Platforms: 'Mac',
            'Price / license': 'One-time fee / GPL-3.0',
            'Key difference': 'Mac-only dictation',
          },
        ],
        note: 'PromptQuorum did not check how these apps handle logs, and none was tested against Dictus.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does the logging problem send my text to anyone?',
            a: 'The issue describes console output and a file on your own computer, not a network transfer. Backups, system tools or a shared bug report can still carry that file elsewhere.',
          },
          {
            q: 'Does Dictus Desktop work without an internet connection?',
            a: 'The project says transcription runs offline once a model is on disk. The first model download, update checks and any cloud provider need a connection.',
          },
          {
            q: 'Which Windows problem have users reported?',
            a: 'An [open report](https://github.com/getdictus/dictus-desktop/issues/8) from April 2026 says the recording overlay appears but no microphone audio is captured. It is a user report that PromptQuorum has not reproduced.',
          },
          {
            q: 'Will the desktop app stay free?',
            a: 'The README says the desktop app is free and will stay free, and that donations are accepted.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dictus Desktop is an open-source dictation app with a published list of what it contacts and signed macOS builds. The catch is the current release: it logs dictated text, and the repair merged on 24 November 2026 had not been released by 25 December 2026. For confidential material, wait for a later release that names the fix or use another tool; for everyday notes it is a reasonable free option to try.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dictus Desktop repository](https://github.com/getdictus/dictus-desktop): README, LICENSE and privacy document, read 25 December 2026.',
          '[Issue 83](https://github.com/getdictus/dictus-desktop/issues/83): transcribed text written to logs.',
          '[Changes after 0.3.1](https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main): the fix that is not yet released.',
          '[Releases](https://github.com/getdictus/dictus-desktop/releases): version 0.3.1 and installer files.',
          '[Privacy policy](https://www.getdictus.com/en/privacy) and [terms](https://www.getdictus.com/en/terms).',
          '[PIVI Solutions legal notice](https://pivi.solutions/mentions-legales): company and address.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Handy Review](/power-local-llm/handy-review): the upstream dictation app.',
          '[OpenWhispr Review](/power-local-llm/openwhispr-review): dictation and meeting notes.',
          '[VoiceTypr Review](/power-local-llm/voicetypr-review): paid local dictation for Mac and Windows.',
          '[Voice and Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): more local speech software.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Dictus Desktop: Version 0.3.1 Writes Dictation to Logs',
      description: 'Dictus Desktop transcribes on your computer, but release 0.3.1 also copies dictated text into its log file. Fix status, requirements and alternatives.',
      url: 'https://www.promptquorum.com/power-local-llm/dictus-desktop-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating local voice dictation on a computer',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Dictus Desktop',
        },
        {
          '@type': 'Thing',
          name: 'Voice dictation',
        },
        {
          '@type': 'Thing',
          name: 'Speech-to-text',
        },
        {
          '@type': 'Thing',
          name: 'PIVI Solutions',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/dictus-desktop-review',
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
          name: 'Dictus Desktop Review',
          item: 'https://www.promptquorum.com/power-local-llm/dictus-desktop-review',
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
    title: 'Dictus Desktop: Version 0.3.1 schreibt Diktate ins Log',
    seoTitle: 'Dictus Desktop: Version 0.3.1 schreibt Diktate ins Log',
    intro: 'Dictus Desktop ist eine kostenlose Diktier-App unter MIT-Lizenz von PIVI Solutions für macOS, Windows und Linux. Die neueste Version ist 0.3.1 vom 19. November 2026, die neueste gesehene Codeänderung stammt vom 18. Dezember 2026. Diese Rezension stützt sich auf das [Repository](https://github.com/getdictus/dictus-desktop), die [offizielle Website](https://getdictus.com) und die rechtlichen Seiten des Herausgebers; PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'Dictus Desktop transkribiert auf Ihrem Rechner, doch Version 0.3.1 kopiert Diktate auch in die Logdatei. Stand der Korrektur, Anforderungen, Alternativen.',
    twitterDescription: 'Kostenloses lokales Diktieren für Mac, Windows und Linux. Was Sie vor vertraulichen Diktaten über Version 0.3.1 und ihre Logdatei wissen sollten.',
    audience: 'Alle, die auf dem eigenen Rechner diktieren möchten und wissen wollen, was die aktuelle Version von Dictus Desktop speichert und kontaktiert.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dictus desktop test',
    targetKeywords: [
      'dictus desktop test',
      'dictus desktop',
      'dictus diktieren',
      'offline diktier app',
      'open source diktiersoftware',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Qwen2.5',
      'Llama 3.2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
      'GPU',
    ],
    leadAnswerBlock: '**Dictus Desktop ist eine kostenlose Open-Source-Diktier-App, die Sprache auf Ihrem eigenen Rechner in Text umwandelt.** **Die aktuelle Version 0.3.1 schreibt das Diktierte zusätzlich in ihre Logdatei, und die Korrektur ist noch in keiner Version enthalten.**',
    quickAnswerTop: {
      de: {
        question: 'Bleiben Ihre Diktate bei Dictus Desktop privat?',
        answer: 'Die Spracherkennung läuft auf Ihrem Rechner, und laut Projekt werden keine Daten erhoben. Version 0.3.1 kopiert jedoch jede Transkription in das Log der App; das Projekt hat das selbst gemeldet und am 24. November 2026 eine Korrektur übernommen, die noch in keiner Version steckt.',
        bullets: [
          'Das Log bleibt auf Ihrem Rechner, solange weder Sie noch andere Software es kopieren.',
          'Die Überarbeitung durch ein Sprachmodell ist ausgeschaltet, bis Sie sie aktivieren.',
          'Wählen Sie dafür einen Cloud-Anbieter, wird der Text an ihn gesendet.',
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
        label: 'Bevor Sie Dictus Desktop installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Dictus Desktop?',
        anchor: 'what-is-dictus-desktop',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen der Desktop-App',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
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
            text: 'Dictus Desktop ist eine per Tastenkürzel gesteuerte Diktier-App, die mit Whisper- oder Parakeet-Modellen transkribiert und den Text an der Cursorposition einfügt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie drücken eine Tastenkombination, sprechen, und die Wörter erscheinen im gerade genutzten Programm, ohne Abo und ohne Konto.',
          },
        ],
        items: [
          'Pflege: Version 0.3.1 vom 19. November 2026 und übernommene Codeänderungen bis 18. Dezember 2026, daher keine Warnung vor einem verwaisten Projekt.',
          'Plattformen: macOS 10.15 oder neuer, Windows x64 und ARM64, Linux x64 und ARM64.',
          'Preis und Lizenz: kostenlos, MIT.',
          'Hersteller: PIVI Solutions, ein Unternehmen in Paris; die App ist ein Fork von Handy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind das Repository, der Quellcode von Version 0.3.1, die offizielle Website und die rechtlichen Seiten. Genauigkeit und Tempo der Transkription werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Dictus Desktop installieren',
        content: '**Bevor Sie Vertrauliches diktieren: Version 0.3.1 protokolliert den Text.**',
        items: [
          'Was die schnelle Installation nicht zeigt: Laut [Issue 83](https://github.com/getdictus/dictus-desktop/issues/83) des Projekts wird die vollständige Transkription beim Standard-Loglevel in die Konsole und in die Logdatei geschrieben. Entfernen Sie Diktiertes, bevor Sie ein Log an einen Fehlerbericht anhängen.',
          'Bekannte Grenze: Laut [README](https://github.com/getdictus/dictus-desktop#readme) ist der Windows-Installer nicht code-signiert, weshalb SmartScreen warnt. Unter macOS ist die App notarisiert, das .dmg laut [Issue 61](https://github.com/getdictus/dictus-desktop/issues/61) aber nicht, sodass Gatekeeper warnen kann; auch diese Korrektur kam erst nach 0.3.1.',
          'Vorsicht: Sprachmodelle werden von blob.handy.computer geladen, einem Server, den Dictus laut [Datenschutzdokument](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md) nicht kontrolliert.',
          'Alternativen: [Handy](/de/power-local-llm/handy-review), [OpenWhispr](/de/power-local-llm/openwhispr-review), [VoiceTypr](/de/power-local-llm/voicetypr-review) oder [VoiceInk](/de/power-local-llm/voiceink-review).',
          'Was diese Seite ergänzt: das Log-Problem, geprüft am Quellcode von 0.3.1, dazu Anforderungen und Datenfluss.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Dictus Desktop nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-dictus-desktop',
        title: 'Was ist Dictus Desktop?',
        content: [
          '**Dictus Desktop ist eine Diktier-App: Kürzel drücken, sprechen, und der Text wird in die gerade genutzte Anwendung eingefügt.** Sie basiert auf Tauri mit einem Rust-Kern und bietet Umschalt- oder Push-to-Talk-Betrieb mit Sprechpausenerkennung, die Stille herausfiltert.',
          'Herausgeber ist PIVI Solutions; die App entstand als Fork von [Handy](https://github.com/cjpais/Handy), und die Programmdatei heißt noch handy. Dictus gibt es auch für iPhone und Android mit eigenem Funktionsumfang; diese Rezension behandelt nur die Desktop-App.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die Desktop-App gibt es kostenlos auf der GitHub-Releases-Seite, mit Installern für alle drei Systeme.**',
        ],
        columns: [
          'Weg',
          'So kommen Sie daran',
        ],
        rows: [
          {
            Weg: 'macOS',
            'So kommen Sie daran': '[Signiertes .dmg](https://github.com/getdictus/dictus-desktop/releases/latest) oder Homebrew-Cask',
          },
          {
            Weg: 'Windows',
            'So kommen Sie daran': '.msi oder setup.exe, x64/ARM64, [Releases](https://github.com/getdictus/dictus-desktop/releases/latest), unsigniert',
          },
          {
            Weg: 'Linux',
            'So kommen Sie daran': 'AppImage, .deb oder .rpm unter [Releases](https://github.com/getdictus/dictus-desktop/releases/latest)',
          },
          {
            Weg: 'Website',
            'So kommen Sie daran': '[getdictus.com](https://getdictus.com)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So kommen Sie daran': '[getdictus.com/en/privacy](https://www.getdictus.com/en/privacy)',
          },
          {
            Weg: 'Quellcode',
            'So kommen Sie daran': '[getdictus/dictus-desktop](https://github.com/getdictus/dictus-desktop), MIT',
          },
        ],
        note: 'Version 0.3.1, veröffentlicht am 19. November 2026. Mit Homebrew: brew tap getdictus/tap, dann brew install --cask dictus.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Eine RAM-Angabe gibt es nicht; der Bedarf hängt vor allem vom gewählten Sprachmodell ab.**',
        ],
        columns: [
          'Punkt',
          'Angabe der Quellen',
        ],
        rows: [
          {
            Punkt: 'macOS',
            'Angabe der Quellen': '10.15 oder neuer, Apple Silicon oder Intel',
          },
          {
            Punkt: 'Whisper-Modelle',
            'Angabe der Quellen': 'GPU ab Medium empfohlen',
          },
          {
            Punkt: 'Parakeet V3',
            'Angabe der Quellen': 'Nur CPU; Intel 6. Generation oder AMD-Pendant',
          },
          {
            Punkt: 'Texteingabe unter Linux',
            'Angabe der Quellen': 'xdotool (X11); wtype oder dotool (Wayland)',
          },
          {
            Punkt: 'Berechtigungen',
            'Angabe der Quellen': 'Mikrofon und Bedienungshilfen',
          },
        ],
        note: 'Die README nennt die Wayland-Unterstützung unvollständig und berichtet von Whisper-Abstürzen auf manchen Windows- und Linux-Systemen.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen der Desktop-App',
        content: [
          '**Die Angaben stammen aus README und Quellcode; nichts davon wurde hier getestet.**',
        ],
        items: [
          '**Spracherkennung.** Whisper in mehreren Größen und Parakeet V3 mit automatischer Spracherkennung; weitere Modelle bietet die App an.',
          '**Optionale Überarbeitung.** Ein Sprachmodell kann den Text glätten oder übersetzen. Die App listet kleine GGUF-Modelle wie Qwen2.5 1.5B (etwa 1,1 GB) und Llama 3.2 3B (etwa 2 GB) von Hugging Face und akzeptiert eigene GGUF-Dateien.',
          '**Andere Anbieter.** Ollama, LM Studio, Apple Intelligence oder ein Cloud-Dienst Ihrer Wahl können die Überarbeitung übernehmen.',
          '**Steuerung per Kommandozeile.** Schalter starten, stoppen oder verwerfen eine Aufnahme; das hilft bei eigenen Kürzeln unter Linux.',
          '**Updates.** Der eingebaute Updater prüft jedes Paket gegen den Signaturschlüssel des Projekts.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt wird Audio auf Ihrem Rechner transkribiert; Telemetrie, Analyse und Konto gibt es nicht.** Das [Datenschutzdokument](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md) listet die Netzzugriffe: eine Update-Prüfung beim Start, standardmäßig aktiv und abschaltbar, sowie Modell-Downloads, die Sie auslösen.',
          'Ein Cloud-Anbieter erhält Ihren Text und den Prompt nur, wenn Sie ihn für die Überarbeitung einrichten. Die [Datenschutzerklärung](https://www.getdictus.com/en/privacy) vom 17. Dezember 2026 sagt dasselbe.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Projekts. PromptQuorum hat weder den Netzwerkverkehr noch die Logdateien auf einem laufenden System untersucht.',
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
            'Wichtigster Unterschied': 'Das Projekt, von dem Dictus abzweigt',
          },
          {
            App: '[OpenWhispr](/de/power-local-llm/openwhispr-review)',
            Plattformen: 'Mac, Windows, Linux, iPhone',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtigster Unterschied': 'Zusätzlich Meeting-Notizen und optionale Cloud',
          },
          {
            App: '[VoiceTypr](/de/power-local-llm/voicetypr-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Einmalkauf / AGPL-3.0',
            'Wichtigster Unterschied': 'Lokale Modelle, Cloud nur auf Wunsch',
          },
          {
            App: '[VoiceInk](/de/power-local-llm/voiceink-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Einmalkauf / GPL-3.0',
            'Wichtigster Unterschied': 'Diktieren nur auf dem Mac',
          },
        ],
        note: 'PromptQuorum hat nicht geprüft, wie diese Apps mit Logs umgehen, und keine gegen Dictus getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wird mein Text durch das Log-Problem an jemanden gesendet?',
            a: 'Das Issue beschreibt Konsolenausgabe und eine Datei auf Ihrem Rechner, keine Übertragung. Backups, Systemwerkzeuge oder ein geteilter Fehlerbericht können die Datei dennoch weitertragen.',
          },
          {
            q: 'Funktioniert Dictus Desktop ohne Internetverbindung?',
            a: 'Laut Projekt läuft die Transkription offline, sobald ein Modell gespeichert ist. Der erste Download, Update-Prüfungen und jeder Cloud-Anbieter brauchen eine Verbindung.',
          },
          {
            q: 'Welches Windows-Problem haben Nutzer gemeldet?',
            a: 'Eine [offene Meldung](https://github.com/getdictus/dictus-desktop/issues/8) von April 2026 besagt, dass die Aufnahmeanzeige erscheint, aber kein Mikrofonton erfasst wird. Es ist ein Nutzerbericht, den PromptQuorum nicht nachgestellt hat.',
          },
          {
            q: 'Bleibt die Desktop-App kostenlos?',
            a: 'Laut README ist die Desktop-App kostenlos und bleibt es; Spenden sind möglich.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Dictus Desktop ist eine Open-Source-Diktier-App mit offengelegter Liste ihrer Verbindungen und signierten macOS-Builds. Der Haken liegt in der aktuellen Version: Sie protokolliert Diktate, und die am 24. November 2026 übernommene Korrektur war am 25. Dezember 2026 noch nicht veröffentlicht. Für Vertrauliches sollten Sie auf eine spätere Version warten, die die Korrektur nennt, oder ein anderes Werkzeug nutzen; für Alltagsnotizen ist sie einen kostenlosen Versuch wert.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Repository von Dictus Desktop](https://github.com/getdictus/dictus-desktop): README, LICENSE und Datenschutzdokument, gelesen am 25. Dezember 2026.',
          '[Issue 83](https://github.com/getdictus/dictus-desktop/issues/83): transkribierter Text in den Logs.',
          '[Änderungen nach 0.3.1](https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main): die noch nicht veröffentlichte Korrektur.',
          '[Releases](https://github.com/getdictus/dictus-desktop/releases): Version 0.3.1 und Installationsdateien.',
          '[Datenschutzerklärung](https://www.getdictus.com/en/privacy) und [Nutzungsbedingungen](https://www.getdictus.com/en/terms).',
          '[Impressum von PIVI Solutions](https://pivi.solutions/mentions-legales): Firma und Anschrift.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Handy im Test](/de/power-local-llm/handy-review): die ursprüngliche Diktier-App.',
          '[OpenWhispr im Test](/de/power-local-llm/openwhispr-review): Diktieren und Meeting-Notizen.',
          '[VoiceTypr im Test](/de/power-local-llm/voicetypr-review): kostenpflichtiges lokales Diktieren für Mac und Windows.',
          '[Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared): weitere lokale Sprachsoftware.',
          '[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog.',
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
    title: 'Dictus Desktop: la versión 0.3.1 anota tu dictado',
    seoTitle: 'Dictus Desktop: la versión 0.3.1 anota tu dictado',
    intro: 'Dictus Desktop es una app de dictado gratuita con licencia MIT de PIVI Solutions para macOS, Windows y Linux. Su última versión es la 0.3.1, del 19 de noviembre de 2026, y el último cambio de código fusionado que vimos es del 18 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/getdictus/dictus-desktop), el [sitio oficial](https://getdictus.com) y las páginas legales del editor; PromptQuorum no ha instalado ni probado la app.',
    metaDescription: 'Dictus Desktop transcribe en tu equipo, pero la versión 0.3.1 también copia lo dictado en su archivo de registro. Estado del arreglo y alternativas.',
    twitterDescription: 'Dictado local gratuito para Mac, Windows y Linux. Qué saber de la versión 0.3.1 y su registro antes de dictar algo confidencial.',
    audience: 'Personas que quieren dictar con su propio equipo y necesitan saber qué guarda y a qué se conecta la versión actual de Dictus Desktop.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dictus desktop opiniones',
    targetKeywords: [
      'dictus desktop opiniones',
      'dictus desktop',
      'dictus dictado',
      'app de dictado sin conexión',
      'dictado de código abierto',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Qwen2.5',
      'Llama 3.2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
      'GPU',
    ],
    leadAnswerBlock: '**Dictus Desktop es una app de dictado gratuita y de código abierto que convierte la voz en texto en tu propio equipo.** **La versión actual, 0.3.1, además escribe lo que dictas en su archivo de registro, y el arreglo todavía no está en ninguna versión.**',
    quickAnswerTop: {
      es: {
        question: '¿Dictus Desktop mantiene privado lo que dictas?',
        answer: 'El reconocimiento de voz se ejecuta en tu equipo y el proyecto declara que no recoge datos. Sin embargo, la versión 0.3.1 copia cada transcripción en el registro de la app; el propio proyecto lo notificó y el 24 de noviembre de 2026 incorporó un arreglo que ninguna versión incluye aún.',
        bullets: [
          'El registro se queda en tu equipo salvo que tú u otro programa lo copien.',
          'La reescritura con un modelo de lenguaje está desactivada hasta que la actives.',
          'Si eliges un proveedor en la nube para reescribir, el texto se le envía.',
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
        label: 'Antes de instalar Dictus Desktop',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Dictus Desktop?',
        anchor: 'what-is-dictus-desktop',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Funciones de la app de escritorio',
        anchor: 'key-features',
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
            text: 'Dictus Desktop es una app de dictado con atajo de teclado que transcribe con modelos Whisper o Parakeet y pega el resultado donde está el cursor.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas una combinación de teclas, hablas y las palabras aparecen en el programa que estás usando, sin suscripción ni cuenta.',
          },
        ],
        items: [
          'Mantenimiento: versión 0.3.1 del 19 de noviembre de 2026 y cambios fusionados hasta el 18 de diciembre de 2026, por lo que no aplica el aviso de proyecto abandonado.',
          'Plataformas: macOS 10.15 o posterior, Windows x64 y ARM64, Linux x64 y ARM64.',
          'Precio y licencia: gratis, MIT.',
          'Creador: PIVI Solutions, una empresa de París; la app es una bifurcación de Handy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el repositorio, el código de la versión 0.3.1, el sitio oficial y las páginas legales. No se valoran la precisión ni la velocidad de transcripción.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Dictus Desktop',
        content: '**Antes de dictar algo confidencial: la versión 0.3.1 registra el texto.**',
        items: [
          'Lo que no se ve al instalar: según la [incidencia 83](https://github.com/getdictus/dictus-desktop/issues/83) del proyecto, la transcripción completa se escribe en la consola y en el archivo de registro con el nivel predeterminado. Borra lo dictado antes de adjuntar un registro a un informe de errores.',
          'Límite conocido: según el [README](https://github.com/getdictus/dictus-desktop#readme), el instalador de Windows no está firmado y SmartScreen avisa. En macOS la app está notarizada, pero según la [incidencia 61](https://github.com/getdictus/dictus-desktop/issues/61) el .dmg no, así que Gatekeeper puede avisar; ese arreglo también es posterior a la 0.3.1.',
          'Cuidado: los modelos de voz se descargan de blob.handy.computer, un servidor que, según el [documento de privacidad](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md), Dictus no controla.',
          'Alternativas: [Handy](/es/power-local-llm/handy-review), [OpenWhispr](/es/power-local-llm/openwhispr-review), [VoiceTypr](/es/power-local-llm/voicetypr-review) o [VoiceInk](/es/power-local-llm/voiceink-review).',
          'Qué aporta esta página: el problema del registro comprobado en el código de la 0.3.1, junto con requisitos y flujo de datos.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Dictus Desktop.',
      },
      overview: {
        id: 'what-is-dictus-desktop',
        title: '¿Qué es Dictus Desktop?',
        content: [
          '**Dictus Desktop es una app de dictado: pulsas un atajo, hablas y el texto se pega en la aplicación que usas.** Está hecha con Tauri sobre un núcleo en Rust y ofrece modo alternar o pulsar para hablar, con detección de voz que filtra el silencio.',
          'La publica PIVI Solutions y nació como bifurcación de [Handy](https://github.com/cjpais/Handy); el archivo del programa aún se llama handy. Dictus también tiene apps para iPhone y Android con sus propias funciones; este análisis cubre solo la de escritorio.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La app de escritorio se descarga gratis desde GitHub Releases, con instaladores para los tres sistemas.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'macOS',
            'Cómo conseguirlo': '[.dmg firmado en Releases](https://github.com/getdictus/dictus-desktop/releases/latest) o cask de Homebrew',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '.msi o setup.exe, x64/ARM64, [Releases](https://github.com/getdictus/dictus-desktop/releases/latest), sin firma',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': 'AppImage, .deb o .rpm en [Releases](https://github.com/getdictus/dictus-desktop/releases/latest)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[getdictus.com](https://getdictus.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[getdictus.com/en/privacy](https://www.getdictus.com/en/privacy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[getdictus/dictus-desktop](https://github.com/getdictus/dictus-desktop), MIT',
          },
        ],
        note: 'Versión 0.3.1, publicada el 19 de noviembre de 2026. Con Homebrew: brew tap getdictus/tap y después brew install --cask dictus.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**No se publica una cifra de memoria; lo que necesitas depende sobre todo del modelo de voz que elijas.**',
        ],
        columns: [
          'Aspecto',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'macOS',
            'Qué dicen las fuentes': '10.15 o posterior, Apple Silicon o Intel',
          },
          {
            Aspecto: 'Modelos Whisper',
            'Qué dicen las fuentes': 'GPU recomendada a partir de Medium',
          },
          {
            Aspecto: 'Parakeet V3',
            'Qué dicen las fuentes': 'Solo CPU; Intel de 6.ª generación o AMD equivalente',
          },
          {
            Aspecto: 'Entrada de texto en Linux',
            'Qué dicen las fuentes': 'xdotool (X11); wtype o dotool (Wayland)',
          },
          {
            Aspecto: 'Permisos',
            'Qué dicen las fuentes': 'Micrófono y accesibilidad',
          },
        ],
        note: 'El README califica de parcial la compatibilidad con Wayland y menciona cierres de Whisper en algunas configuraciones de Windows y Linux.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones de la app de escritorio',
        content: [
          '**Proceden del README y del código fuente; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Motores de voz.** Whisper en varios tamaños y Parakeet V3 con detección automática de idioma; la app ofrece más modelos.',
          '**Reescritura opcional.** Un modelo de lenguaje puede pulir o traducir el texto. La app lista modelos GGUF pequeños como Qwen2.5 1.5B (unos 1,1 GB) y Llama 3.2 3B (unos 2 GB) desde Hugging Face y admite tus propios archivos GGUF.',
          '**Otros proveedores.** Ollama, LM Studio, Apple Intelligence o un servicio en la nube a tu elección pueden encargarse de la reescritura.',
          '**Control por línea de comandos.** Hay opciones para iniciar, detener o cancelar una grabación, útiles para atajos propios en Linux.',
          '**Actualizaciones.** El actualizador integrado verifica cada paquete con la clave de firma del proyecto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, el audio se transcribe en tu equipo y no hay telemetría, analítica ni cuenta.** El [documento de privacidad](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md) enumera las conexiones: una comprobación de actualizaciones al arrancar, activada por defecto y que puede desactivarse, y las descargas de modelos que inicies.',
          'Un proveedor en la nube recibe tu texto y la instrucción solo si lo configuras para reescribir. La [política de privacidad](https://www.getdictus.com/en/privacy), fechada el 17 de diciembre de 2026, dice lo mismo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el tráfico de red ni los registros en un sistema en funcionamiento.',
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
            'Diferencia principal': 'El proyecto del que nació Dictus',
          },
          {
            App: '[OpenWhispr](/es/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia principal': 'Añade notas de reuniones y nube opcional',
          },
          {
            App: '[VoiceTypr](/es/power-local-llm/voicetypr-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'Pago único / AGPL-3.0',
            'Diferencia principal': 'Modelos locales, nube opcional',
          },
          {
            App: '[VoiceInk](/es/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Pago único / GPL-3.0',
            'Diferencia principal': 'Dictado solo para Mac',
          },
        ],
        note: 'PromptQuorum no ha comprobado cómo tratan los registros estas apps ni ha probado ninguna frente a Dictus.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿El problema del registro envía mi texto a alguien?',
            a: 'La incidencia describe salida por consola y un archivo en tu equipo, no un envío por red. Aun así, copias de seguridad, herramientas del sistema o un informe compartido pueden llevar ese archivo a otro sitio.',
          },
          {
            q: '¿Dictus Desktop funciona sin conexión a internet?',
            a: 'El proyecto afirma que la transcripción funciona sin conexión una vez que el modelo está en disco. La primera descarga, las comprobaciones de actualización y cualquier proveedor en la nube necesitan red.',
          },
          {
            q: '¿Qué problema en Windows han comunicado los usuarios?',
            a: 'Un [aviso abierto](https://github.com/getdictus/dictus-desktop/issues/8) de abril de 2026 dice que aparece el indicador de grabación pero no se capta audio del micrófono. Es un informe de usuario que PromptQuorum no ha reproducido.',
          },
          {
            q: '¿La app de escritorio seguirá siendo gratuita?',
            a: 'El README dice que la app de escritorio es gratuita y lo seguirá siendo, y que admite donaciones.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Dictus Desktop es una app de dictado de código abierto con una lista publicada de sus conexiones y compilaciones de macOS firmadas. La pega está en la versión actual: registra lo dictado, y el arreglo incorporado el 24 de noviembre de 2026 no se había publicado el 25 de diciembre de 2026. Para material confidencial, espera una versión posterior que mencione el arreglo o usa otra herramienta; para notas cotidianas es una opción gratuita razonable.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio de Dictus Desktop](https://github.com/getdictus/dictus-desktop): README, LICENSE y documento de privacidad, consultados el 25 de diciembre de 2026.',
          '[Incidencia 83](https://github.com/getdictus/dictus-desktop/issues/83): texto transcrito escrito en los registros.',
          '[Cambios posteriores a 0.3.1](https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main): el arreglo aún sin publicar.',
          '[Releases](https://github.com/getdictus/dictus-desktop/releases): versión 0.3.1 e instaladores.',
          '[Política de privacidad](https://www.getdictus.com/en/privacy) y [condiciones](https://www.getdictus.com/en/terms).',
          '[Aviso legal de PIVI Solutions](https://pivi.solutions/mentions-legales): empresa y dirección.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Handy](/es/power-local-llm/handy-review): la app de dictado original.',
          '[Análisis de OpenWhispr](/es/power-local-llm/openwhispr-review): dictado y notas de reuniones.',
          '[Análisis de VoiceTypr](/es/power-local-llm/voicetypr-review): dictado local de pago para Mac y Windows.',
          '[Herramientas de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared): más software de voz local.',
          '[Directorio de software de IA local](/es/directory): el catálogo completo.',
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
    title: 'Dictus Desktop : la version 0.3.1 journalise la dictée',
    seoTitle: 'Dictus Desktop : la version 0.3.1 journalise la dictée',
    intro: 'Dictus Desktop est une application de dictée gratuite sous licence MIT, éditée par PIVI Solutions pour macOS, Windows et Linux. La dernière version est la 0.3.1 du 19 novembre 2026 et la dernière modification de code fusionnée que nous avons vue date du 18 décembre 2026. Cet avis repose sur le [dépôt](https://github.com/getdictus/dictus-desktop), le [site officiel](https://getdictus.com) et les pages légales de l’éditeur ; PromptQuorum n’a ni installé ni testé l’application.',
    metaDescription: 'Dictus Desktop transcrit sur votre ordinateur, mais la version 0.3.1 copie aussi la dictée dans son journal. État du correctif, prérequis, alternatives.',
    twitterDescription: 'Dictée locale gratuite pour Mac, Windows et Linux. Ce qu’il faut savoir sur la version 0.3.1 et son journal avant de dicter du confidentiel.',
    audience: 'Les personnes qui veulent dicter sur leur propre ordinateur et savoir ce que la version actuelle de Dictus Desktop enregistre et contacte.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dictus desktop avis',
    targetKeywords: [
      'dictus desktop avis',
      'dictus desktop',
      'dictus dictée',
      'application de dictée hors ligne',
      'dictée open source',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Qwen2.5',
      'Llama 3.2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
      'GPU',
    ],
    leadAnswerBlock: '**Dictus Desktop est une application de dictée gratuite et open source qui transforme la parole en texte sur votre propre ordinateur.** **La version actuelle, 0.3.1, écrit aussi ce que vous dictez dans son journal, et le correctif n’est encore dans aucune version.**',
    quickAnswerTop: {
      fr: {
        question: 'Dictus Desktop garde-t-il votre dictée confidentielle ?',
        answer: 'La reconnaissance vocale s’exécute sur votre ordinateur et le projet déclare ne collecter aucune donnée. La version 0.3.1 copie toutefois chaque transcription dans le journal de l’application ; le projet l’a signalé lui-même et a fusionné le 24 novembre 2026 un correctif qu’aucune version ne contient encore.',
        bullets: [
          'Le journal reste sur votre ordinateur tant que ni vous ni un autre logiciel ne le copiez.',
          'La réécriture par un modèle de langage est désactivée tant que vous ne l’activez pas.',
          'Si vous choisissez un fournisseur cloud pour la réécriture, le texte lui est envoyé.',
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
        label: 'Avant d’installer Dictus Desktop',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Dictus Desktop ?',
        anchor: 'what-is-dictus-desktop',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions de l’application de bureau',
        anchor: 'key-features',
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
            text: 'Dictus Desktop est une application de dictée pilotée par raccourci qui transcrit avec des modèles Whisper ou Parakeet et colle le résultat à l’emplacement du curseur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous appuyez sur une combinaison de touches, vous parlez, et les mots apparaissent dans le programme utilisé, sans abonnement ni compte.',
          },
        ],
        items: [
          'Maintenance : version 0.3.1 du 19 novembre 2026 et modifications fusionnées jusqu’au 18 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Plateformes : macOS 10.15 ou ultérieur, Windows x64 et ARM64, Linux x64 et ARM64.',
          'Prix et licence : gratuit, MIT.',
          'Éditeur : PIVI Solutions, société établie à Paris ; l’application est un fork de Handy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le dépôt, le code source de la version 0.3.1, le site officiel et les pages légales. La précision et la vitesse de transcription ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Dictus Desktop',
        content: '**Avant de dicter un contenu confidentiel : la version 0.3.1 journalise le texte.**',
        items: [
          'Ce que l’installation rapide ne montre pas : selon le [ticket 83](https://github.com/getdictus/dictus-desktop/issues/83) du projet, la transcription complète est écrite dans la console et dans le fichier journal au niveau par défaut. Retirez le texte dicté avant de joindre un journal à un rapport de bogue.',
          'Limite connue : d’après le [README](https://github.com/getdictus/dictus-desktop#readme), l’installateur Windows n’est pas signé et SmartScreen avertit. Sur macOS, l’application est notarisée, mais selon le [ticket 61](https://github.com/getdictus/dictus-desktop/issues/61) le fichier .dmg ne l’est pas et Gatekeeper peut avertir ; ce correctif est lui aussi postérieur à la 0.3.1.',
          'Prudence : les modèles vocaux se téléchargent depuis blob.handy.computer, un serveur que Dictus ne contrôle pas selon le [document de confidentialité](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md).',
          'Alternatives : [Handy](/fr/power-local-llm/handy-review), [OpenWhispr](/fr/power-local-llm/openwhispr-review), [VoiceTypr](/fr/power-local-llm/voicetypr-review) ou [VoiceInk](/fr/power-local-llm/voiceink-review).',
          'Ce que cette page ajoute : le problème de journal vérifié dans le code de la 0.3.1, avec les prérequis et le flux de données.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Dictus Desktop.',
      },
      overview: {
        id: 'what-is-dictus-desktop',
        title: 'Qu’est-ce que Dictus Desktop ?',
        content: [
          '**Dictus Desktop est une application de dictée : un raccourci, vous parlez, et le texte est collé dans l’application en cours.** Construite avec Tauri autour d’un cœur en Rust, elle propose un mode bascule ou appuyer-pour-parler, avec une détection de voix qui écarte les silences.',
          'Éditée par PIVI Solutions, elle est née d’un fork de [Handy](https://github.com/cjpais/Handy) et le fichier du programme s’appelle encore handy. Dictus existe aussi sur iPhone et Android avec ses propres fonctions ; cet avis ne porte que sur l’application de bureau.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**L’application de bureau se télécharge gratuitement sur GitHub Releases, avec des installateurs pour les trois systèmes.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'macOS',
            'Comment l’obtenir': '[.dmg signé sur Releases](https://github.com/getdictus/dictus-desktop/releases/latest) ou cask Homebrew',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '.msi ou setup.exe, x64/ARM64, [Releases](https://github.com/getdictus/dictus-desktop/releases/latest), non signé',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': 'AppImage, .deb ou .rpm sur [Releases](https://github.com/getdictus/dictus-desktop/releases/latest)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[getdictus.com](https://getdictus.com)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[getdictus.com/en/privacy](https://www.getdictus.com/en/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[getdictus/dictus-desktop](https://github.com/getdictus/dictus-desktop), MIT',
          },
        ],
        note: 'Version 0.3.1, publiée le 19 novembre 2026. Avec Homebrew : brew tap getdictus/tap, puis brew install --cask dictus.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Aucune quantité de mémoire n’est indiquée ; les besoins dépendent surtout du modèle vocal choisi.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'macOS',
            'Ce que disent les sources': '10.15 ou ultérieur, Apple Silicon ou Intel',
          },
          {
            'Élément': 'Modèles Whisper',
            'Ce que disent les sources': 'GPU conseillé à partir de Medium',
          },
          {
            'Élément': 'Parakeet V3',
            'Ce que disent les sources': 'CPU seul ; Intel 6e génération ou AMD équivalent',
          },
          {
            'Élément': 'Saisie de texte sous Linux',
            'Ce que disent les sources': 'xdotool (X11) ; wtype ou dotool (Wayland)',
          },
          {
            'Élément': 'Autorisations',
            'Ce que disent les sources': 'Microphone et accessibilité',
          },
        ],
        note: 'Le README qualifie la prise en charge de Wayland de partielle et signale des plantages de Whisper sur certaines configurations Windows et Linux.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions de l’application de bureau',
        content: [
          '**Elles viennent du README et du code source ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Moteurs vocaux.** Whisper en plusieurs tailles et Parakeet V3 avec détection automatique de la langue ; l’application propose d’autres modèles.',
          '**Réécriture facultative.** Un modèle de langage peut nettoyer ou traduire le texte. L’application liste de petits modèles GGUF comme Qwen2.5 1.5B (environ 1,1 GB) et Llama 3.2 3B (environ 2 GB) depuis Hugging Face et accepte vos propres fichiers GGUF.',
          '**Autres fournisseurs.** Ollama, LM Studio, Apple Intelligence ou un service cloud de votre choix peuvent assurer la réécriture.',
          '**Contrôle en ligne de commande.** Des options démarrent, arrêtent ou annulent un enregistrement, utile pour des raccourcis personnalisés sous Linux.',
          '**Mises à jour.** L’outil de mise à jour intégré vérifie chaque paquet avec la clé de signature du projet.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, l’audio est transcrit sur votre ordinateur, sans télémétrie, statistiques ni compte.** Le [document de confidentialité](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md) recense les connexions : une recherche de mise à jour au lancement, activée par défaut et désactivable, et les téléchargements de modèles que vous lancez.',
          'Un fournisseur cloud ne reçoit le texte et l’instruction que si vous le configurez pour la réécriture. La [politique de confidentialité](https://www.getdictus.com/en/privacy), datée du 17 décembre 2026, dit la même chose.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit de déclarations du projet. PromptQuorum n’a inspecté ni le trafic réseau ni les journaux sur un système en fonctionnement.',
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
            'Différence principale': 'Le projet dont Dictus est issu',
          },
          {
            Application: '[OpenWhispr](/fr/power-local-llm/openwhispr-review)',
            Plateformes: 'Mac, Windows, Linux, iPhone',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Ajoute notes de réunion et cloud facultatif',
          },
          {
            Application: '[VoiceTypr](/fr/power-local-llm/voicetypr-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Achat unique / AGPL-3.0',
            'Différence principale': 'Modèles locaux, cloud sur option',
          },
          {
            Application: '[VoiceInk](/fr/power-local-llm/voiceink-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Achat unique / GPL-3.0',
            'Différence principale': 'Dictée réservée au Mac',
          },
        ],
        note: 'PromptQuorum n’a pas vérifié la gestion des journaux de ces applications et n’en a testé aucune face à Dictus.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Le problème de journal envoie-t-il mon texte à quelqu’un ?',
            a: 'Le ticket décrit la sortie console et un fichier sur votre ordinateur, pas un envoi réseau. Des sauvegardes, des outils système ou un rapport partagé peuvent malgré tout emporter ce fichier ailleurs.',
          },
          {
            q: 'Dictus Desktop fonctionne-t-il sans connexion internet ?',
            a: 'Le projet indique que la transcription fonctionne hors ligne une fois le modèle enregistré. Le premier téléchargement, les mises à jour et tout fournisseur cloud exigent une connexion.',
          },
          {
            q: 'Quel problème sous Windows les utilisateurs signalent-ils ?',
            a: 'Un [signalement ouvert](https://github.com/getdictus/dictus-desktop/issues/8) d’avril 2026 indique que l’indicateur d’enregistrement apparaît sans que le son du micro soit capté. C’est un témoignage d’utilisateur que PromptQuorum n’a pas reproduit.',
          },
          {
            q: 'L’application de bureau restera-t-elle gratuite ?',
            a: 'Selon le README, l’application de bureau est gratuite et le restera, et les dons sont acceptés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dictus Desktop est une application de dictée open source avec une liste publiée de ses connexions et des versions macOS signées. Le point faible est la version actuelle : elle journalise la dictée, et le correctif fusionné le 24 novembre 2026 n’était pas publié au 25 décembre 2026. Pour du contenu confidentiel, attendez une version ultérieure qui mentionne le correctif ou utilisez un autre outil ; pour des notes courantes, c’est une option gratuite raisonnable.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt de Dictus Desktop](https://github.com/getdictus/dictus-desktop) : README, LICENSE et document de confidentialité, consultés le 25 décembre 2026.',
          '[Ticket 83](https://github.com/getdictus/dictus-desktop/issues/83) : texte transcrit écrit dans les journaux.',
          '[Modifications après la 0.3.1](https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main) : le correctif non publié.',
          '[Releases](https://github.com/getdictus/dictus-desktop/releases) : version 0.3.1 et installateurs.',
          '[Politique de confidentialité](https://www.getdictus.com/en/privacy) et [conditions](https://www.getdictus.com/en/terms).',
          '[Mentions légales de PIVI Solutions](https://pivi.solutions/mentions-legales) : société et adresse.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Handy](/fr/power-local-llm/handy-review) : l’application de dictée d’origine.',
          '[Avis sur OpenWhispr](/fr/power-local-llm/openwhispr-review) : dictée et notes de réunion.',
          '[Avis sur VoiceTypr](/fr/power-local-llm/voicetypr-review) : dictée locale payante pour Mac et Windows.',
          '[Comparatif des outils voix et audio](/fr/power-local-llm/local-llm-voice-audio-compared) : d’autres logiciels vocaux locaux.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet.',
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
    title: 'Dictus Desktop：0.3.1は音声入力をログに記録',
    seoTitle: 'Dictus Desktop：0.3.1は音声入力をログに記録',
    intro: 'Dictus Desktopは、PIVI SolutionsがmacOS・Windows・Linux向けに提供する、MITライセンスの無料音声入力アプリです。最新リリースは2026年11月19日の0.3.1で、確認できた最新のマージ済みコード変更は2026年12月18日です。本レビューは[リポジトリ](https://github.com/getdictus/dictus-desktop)、[公式サイト](https://getdictus.com)、発行元の法的ページに基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Dictus DesktopはPC上で文字起こししますが、0.3.1は入力内容をログファイルにも書き込みます。修正の状況、動作要件、代替アプリをまとめます。',
    twitterDescription: 'Mac・Windows・Linux向けの無料ローカル音声入力。機密内容を話す前に知っておきたい0.3.1とログファイルの話。',
    audience: '自分のPCで音声入力を行いたい方で、現行版のDictus Desktopが何を保存し、どこに接続するかを知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dictus desktop レビュー',
    targetKeywords: [
      'dictus desktop レビュー',
      'dictus desktop',
      'dictus 音声入力',
      'オフライン 音声入力 アプリ',
      'オープンソース 音声入力',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Qwen2.5',
      'Llama 3.2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
      'GPU',
    ],
    leadAnswerBlock: '**Dictus Desktopは、自分のPC上で音声をテキストに変換する、無料のオープンソース音声入力アプリです。** **現行版の0.3.1は話した内容をログファイルにも書き込み、その修正はまだどのリリースにも含まれていません。**',
    quickAnswerTop: {
      ja: {
        question: 'Dictus Desktopでの音声入力はプライベートに保たれますか？',
        answer: '音声認識はお使いのPC上で行われ、プロジェクトはデータを収集しないと表明しています。ただし0.3.1は文字起こし結果をアプリのログにも書き出します。プロジェクト自身がこれを報告し、2026年11月24日に修正を取り込みましたが、まだリリースされていません。',
        bullets: [
          'ログは、ご自身や他のソフトがコピーしない限りPC内に残ります。',
          '言語モデルによる文章の整形は、有効にするまでオフです。',
          '整形にクラウドサービスを選ぶと、テキストはそのサービスに送られます。',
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
        label: 'Dictus Desktopをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Dictus Desktopとは',
        anchor: 'what-is-dictus-desktop',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: 'デスクトップ版の主な機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '競合・代替アプリ',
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
            text: 'Dictus Desktopは、ショートカットで操作し、WhisperやParakeetモデルで文字起こしして、カーソル位置に貼り付ける音声入力アプリです。',
          },
          {
            type: 'plain-terms',
            text: 'キーの組み合わせを押して話すと、使用中のアプリに文字が入ります。サブスクリプションもアカウントも不要です。',
          },
        ],
        items: [
          'メンテナンス状況：2026年11月19日の0.3.1と、2026年12月18日までのマージ済み変更があるため、更新停止の警告は対象外です。',
          '対応OS：macOS 10.15以降、Windows x64・ARM64、Linux x64・ARM64。',
          '価格とライセンス：無料、MIT。',
          '開発元：パリの企業PIVI Solutions。Handyのフォークです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'リポジトリ、0.3.1のソースコード、公式サイト、法的ページに基づきます。文字起こしの精度と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dictus Desktopをインストールする前に',
        content: '**機密内容を話す前に：0.3.1はテキストをログに記録します。**',
        items: [
          'インストールしただけでは分からない点：プロジェクトの[Issue 83](https://github.com/getdictus/dictus-desktop/issues/83)によると、既定のログレベルで文字起こし全文がコンソールとログファイルに書き込まれます。不具合報告にログを添付する前に、入力内容を削除してください。',
          '既知の制限：[README](https://github.com/getdictus/dictus-desktop#readme)によると、Windows版インストーラーは未署名でSmartScreenの警告が出ます。macOSではアプリ本体は公証済みですが、[Issue 61](https://github.com/getdictus/dictus-desktop/issues/61)によると.dmgは未公証のためGatekeeperが警告することがあり、この修正も0.3.1より後です。',
          '注意点：音声モデルはblob.handy.computerからダウンロードされます。[プライバシー文書](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md)には、Dictusが管理していないサーバーだと記されています。',
          '代替アプリ：[Handy](/ja/power-local-llm/handy-review)、[OpenWhispr](/ja/power-local-llm/openwhispr-review)、[VoiceTypr](/ja/power-local-llm/voicetypr-review)、[VoiceInk](/ja/power-local-llm/voiceink-review)。',
          'このページの付加情報：0.3.1のソースで確認したログの問題を、動作要件とデータの流れと併せて掲載しています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはDictus Desktopをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-dictus-desktop',
        title: 'Dictus Desktopとは',
        content: [
          '**Dictus Desktopは音声入力アプリです。ショートカットを押して話すと、使用中のアプリにテキストが貼り付けられます。** Tauri製でコアはRust、切り替え式と押している間だけ録音する方式を選べ、無音は音声区間検出で除かれます。',
          '発行元はPIVI Solutionsで、[Handy](https://github.com/cjpais/Handy)のフォークとして始まり、実行ファイル名は現在もhandyです。iPhone・Android版のDictusは別の機能構成で、本レビューはデスクトップ版のみを扱います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**デスクトップ版はGitHub Releasesから無料で入手でき、3つのOS用のインストーラーがあります。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'macOS',
            '入手先': '[Releasesの署名済み.dmg](https://github.com/getdictus/dictus-desktop/releases/latest)またはHomebrew',
          },
          {
            '方法': 'Windows',
            '入手先': '.msiかsetup.exe、x64/ARM64、[Releases](https://github.com/getdictus/dictus-desktop/releases/latest)、未署名',
          },
          {
            '方法': 'Linux',
            '入手先': '[Releases](https://github.com/getdictus/dictus-desktop/releases/latest)のAppImage、.deb、.rpm',
          },
          {
            '方法': '公式サイト',
            '入手先': '[getdictus.com](https://getdictus.com)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手先': '[getdictus.com/en/privacy](https://www.getdictus.com/en/privacy)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[getdictus/dictus-desktop](https://github.com/getdictus/dictus-desktop)、MIT',
          },
        ],
        note: 'バージョン0.3.1、2026年11月19日公開。Homebrewでは brew tap getdictus/tap の後に brew install --cask dictus を実行します。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**必要メモリは公表されておらず、主に選ぶ音声モデルで決まります。**',
        ],
        columns: [
          '項目',
          '出典の記載内容',
        ],
        rows: [
          {
            '項目': 'macOS',
            '出典の記載内容': '10.15以降、Apple SiliconまたはIntel',
          },
          {
            '項目': 'Whisperモデル',
            '出典の記載内容': 'Medium以上はGPU推奨',
          },
          {
            '項目': 'Parakeet V3',
            '出典の記載内容': 'CPUのみ。第6世代Intelか同等のAMD',
          },
          {
            '項目': 'Linuxのテキスト入力',
            '出典の記載内容': 'xdotool（X11）、wtypeかdotool（Wayland）',
          },
          {
            '項目': '権限',
            '出典の記載内容': 'マイクとアクセシビリティ',
          },
        ],
        note: 'READMEはWayland対応を部分的とし、一部のWindows・Linux環境でWhisperがクラッシュすることを挙げています。',
      },
      features: {
        id: 'key-features',
        title: 'デスクトップ版の主な機能',
        content: [
          '**READMEとソースコードに基づく内容で、当サイトでは検証していません。**',
        ],
        items: [
          '**音声エンジン。** 複数サイズのWhisperと、言語を自動判定するParakeet V3。アプリ内で他のモデルも選べます。',
          '**任意の文章整形。** 言語モデルで整えたり翻訳したりできます。Hugging Faceの小型GGUF（Qwen2.5 1.5Bは約1.1 GB、Llama 3.2 3Bは約2 GB）が一覧にあり、自前のGGUFも使えます。',
          '**外部プロバイダー。** Ollama、LM Studio、Apple Intelligence、任意のクラウドサービスに整形を任せることもできます。',
          '**コマンドライン操作。** 録音の開始・停止・取消のオプションがあり、Linuxで独自ショートカットを作るのに便利です。',
          '**更新。** 内蔵の更新機能は、配布物をプロジェクトの署名鍵で検証します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトによると、音声はPC上で文字起こしされ、テレメトリー、解析、アカウントはありません。** [プライバシー文書](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md)に挙がる通信は、起動時の更新確認（既定で有効、無効化可能）と、利用者が開始するモデルのダウンロードです。',
          '整形用にクラウドを設定した場合に限り、テキストと指示文が送られます。2026年12月17日付の[プライバシーポリシー](https://www.getdictus.com/en/privacy)も同じ内容です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはプロジェクト側の説明です。PromptQuorumは実行中の通信もログファイルも調査していません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合・代替アプリ',
        columns: [
          'アプリ',
          '対応OS',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応OS': 'Mac・Windows・Linux',
            '価格・ライセンス': '無料 / MIT',
            '主な違い': 'Dictusのフォーク元',
          },
          {
            'アプリ': '[OpenWhispr](/ja/power-local-llm/openwhispr-review)',
            '対応OS': 'Mac・Windows・Linux・iPhone',
            '価格・ライセンス': '一部有料 / MIT',
            '主な違い': '会議メモと任意のクラウドを追加',
          },
          {
            'アプリ': '[VoiceTypr](/ja/power-local-llm/voicetypr-review)',
            '対応OS': 'Mac・Windows',
            '価格・ライセンス': '買い切り / AGPL-3.0',
            '主な違い': 'ローカルモデル、クラウドは任意',
          },
          {
            'アプリ': '[VoiceInk](/ja/power-local-llm/voiceink-review)',
            '対応OS': 'Mac',
            '価格・ライセンス': '買い切り / GPL-3.0',
            '主な違い': 'Mac専用の音声入力',
          },
        ],
        note: 'PromptQuorumはこれらのアプリのログの扱いを確認しておらず、Dictusとの比較テストもしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ログの問題でテキストが誰かに送られますか？',
            a: 'Issueが述べるのはコンソール出力とPC内のファイルで、ネットワーク送信ではありません。ただし、バックアップやシステムツール、共有した不具合報告を通じて、そのファイルが外に出る可能性はあります。',
          },
          {
            q: 'インターネットに接続しなくても使えますか？',
            a: 'プロジェクトによると、モデルを保存した後はオフラインで文字起こしできます。初回ダウンロード、更新確認、クラウド利用には接続が必要です。',
          },
          {
            q: '利用者から報告されたWindowsの問題は何ですか？',
            a: '2026年4月の[未解決の報告](https://github.com/getdictus/dictus-desktop/issues/8)は、録音表示は出るもののマイク音声が取得されないというものです。利用者の報告で、PromptQuorumは再現していません。',
          },
          {
            q: 'デスクトップ版は今後も無料ですか？',
            a: 'READMEには、デスクトップ版は無料で今後も無料とあり、寄付を受け付けています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Dictus Desktopは、通信先の一覧を公開し、macOS版に署名のあるオープンソースの音声入力アプリです。難点は現行版で、入力内容がログに残ります。2026年11月24日に取り込まれた修正は、2026年12月25日時点で未リリースでした。機密内容には、修正を明記した次のリリースを待つか別のツールを使い、日常のメモ用途なら無料で試す価値があります。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Dictus Desktopのリポジトリ](https://github.com/getdictus/dictus-desktop)：README、LICENSE、プライバシー文書（2026年12月25日確認）。',
          '[Issue 83](https://github.com/getdictus/dictus-desktop/issues/83)：文字起こし結果がログに書かれる問題。',
          '[0.3.1以降の変更](https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main)：未リリースの修正。',
          '[Releases](https://github.com/getdictus/dictus-desktop/releases)：バージョン0.3.1とインストーラー。',
          '[プライバシーポリシー](https://www.getdictus.com/en/privacy)と[利用規約](https://www.getdictus.com/en/terms)。',
          '[PIVI Solutionsの法的表示](https://pivi.solutions/mentions-legales)：会社と所在地。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Handyレビュー](/ja/power-local-llm/handy-review)：フォーク元の音声入力アプリ。',
          '[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review)：音声入力と会議メモ。',
          '[VoiceTyprレビュー](/ja/power-local-llm/voicetypr-review)：MacとWindows向けの有料ローカル音声入力。',
          '[音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared)：他のローカル音声ソフト。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：全カタログ。',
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
    title: 'Dictus Desktop: versão 0.3.1 grava o ditado em log',
    seoTitle: 'Dictus Desktop: versão 0.3.1 grava o ditado em log',
    intro: 'O Dictus Desktop é um app de ditado gratuito com licença MIT, da PIVI Solutions, para macOS, Windows e Linux. A versão mais recente é a 0.3.1, de 19 de novembro de 2026, e a última alteração de código mesclada que vimos é de 18 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/getdictus/dictus-desktop), no [site oficial](https://getdictus.com) e nas páginas legais da editora; o PromptQuorum não instalou nem testou o app.',
    metaDescription: 'O Dictus Desktop transcreve no seu computador, mas a versão 0.3.1 também copia o ditado para o arquivo de log. Status da correção e alternativas.',
    twitterDescription: 'Ditado local gratuito para Mac, Windows e Linux. O que saber sobre a versão 0.3.1 e seu log antes de ditar algo confidencial.',
    audience: 'Quem quer ditar no próprio computador e precisa saber o que a versão atual do Dictus Desktop armazena e acessa.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dictus desktop análise',
    targetKeywords: [
      'dictus desktop análise',
      'dictus desktop',
      'dictus ditado',
      'app de ditado offline',
      'ditado de código aberto',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Qwen2.5',
      'Llama 3.2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
      'GPU',
    ],
    leadAnswerBlock: '**O Dictus Desktop é um app de ditado gratuito e de código aberto que transforma fala em texto no seu próprio computador.** **A versão atual, 0.3.1, também grava o que você dita no arquivo de log, e a correção ainda não está em nenhuma versão.**',
    quickAnswerTop: {
      pt: {
        question: 'O Dictus Desktop mantém seu ditado privado?',
        answer: 'O reconhecimento de fala roda no seu computador e o projeto declara não coletar dados. A versão 0.3.1, porém, copia cada transcrição para o log do app; o próprio projeto registrou isso e mesclou em 24 de novembro de 2026 uma correção que nenhuma versão contém ainda.',
        bullets: [
          'O log fica no seu computador, a menos que você ou outro programa o copie.',
          'A reescrita por um modelo de linguagem fica desligada até você ativá-la.',
          'Se você escolher um provedor na nuvem para reescrever, o texto é enviado a ele.',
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
        label: 'Antes de instalar o Dictus Desktop',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Dictus Desktop?',
        anchor: 'what-is-dictus-desktop',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Recursos do app de computador',
        anchor: 'key-features',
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
            text: 'O Dictus Desktop é um app de ditado por atalho que transcreve com modelos Whisper ou Parakeet e cola o resultado onde está o cursor.',
          },
          {
            type: 'plain-terms',
            text: 'Você aperta uma combinação de teclas, fala, e as palavras aparecem no programa em uso, sem assinatura nem conta.',
          },
        ],
        items: [
          'Manutenção: versão 0.3.1 de 19 de novembro de 2026 e alterações mescladas até 18 de dezembro de 2026; o aviso de projeto parado não se aplica.',
          'Plataformas: macOS 10.15 ou posterior, Windows x64 e ARM64, Linux x64 e ARM64.',
          'Preço e licença: grátis, MIT.',
          'Criador: PIVI Solutions, empresa de Paris; o app é um fork do Handy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no repositório, no código da versão 0.3.1, no site oficial e nas páginas legais. Precisão e velocidade de transcrição não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Dictus Desktop',
        content: '**Antes de ditar algo confidencial: a versão 0.3.1 registra o texto em log.**',
        items: [
          'O que a instalação rápida não mostra: segundo a [issue 83](https://github.com/getdictus/dictus-desktop/issues/83) do projeto, a transcrição completa é escrita no console e no arquivo de log no nível padrão. Apague o conteúdo ditado antes de anexar um log a um relato de erro.',
          'Limite conhecido: segundo o [README](https://github.com/getdictus/dictus-desktop#readme), o instalador do Windows não é assinado e o SmartScreen avisa. No macOS o app é notarizado, mas segundo a [issue 61](https://github.com/getdictus/dictus-desktop/issues/61) o .dmg não é, e o Gatekeeper pode avisar; essa correção também veio depois da 0.3.1.',
          'Cuidado: os modelos de voz são baixados de blob.handy.computer, um servidor que o Dictus não controla, segundo o [documento de privacidade](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md).',
          'Alternativas: [Handy](/pt/power-local-llm/handy-review), [OpenWhispr](/pt/power-local-llm/openwhispr-review), [VoiceTypr](/pt/power-local-llm/voicetypr-review) ou [VoiceInk](/pt/power-local-llm/voiceink-review).',
          'O que esta página acrescenta: o problema do log conferido no código da 0.3.1, junto com requisitos e fluxo de dados.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Dictus Desktop.',
      },
      overview: {
        id: 'what-is-dictus-desktop',
        title: 'O que é o Dictus Desktop?',
        content: [
          '**O Dictus Desktop é um app de ditado: você aciona um atalho, fala, e o texto é colado no aplicativo em uso.** É feito com Tauri sobre um núcleo em Rust e oferece modo de alternância ou apertar para falar, com detecção de voz que filtra o silêncio.',
          'Publicado pela PIVI Solutions, começou como um fork do [Handy](https://github.com/cjpais/Handy), e o arquivo do programa ainda se chama handy. O Dictus também tem apps para iPhone e Android com recursos próprios; esta análise cobre só o app de computador.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O app de computador é baixado de graça no GitHub Releases, com instaladores para os três sistemas.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'macOS',
            'Como obter': '[.dmg assinado no Releases](https://github.com/getdictus/dictus-desktop/releases/latest) ou cask do Homebrew',
          },
          {
            'Opção': 'Windows',
            'Como obter': '.msi ou setup.exe, x64/ARM64, [Releases](https://github.com/getdictus/dictus-desktop/releases/latest), sem assinatura',
          },
          {
            'Opção': 'Linux',
            'Como obter': 'AppImage, .deb ou .rpm no [Releases](https://github.com/getdictus/dictus-desktop/releases/latest)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[getdictus.com](https://getdictus.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[getdictus.com/en/privacy](https://www.getdictus.com/en/privacy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[getdictus/dictus-desktop](https://github.com/getdictus/dictus-desktop), MIT',
          },
        ],
        note: 'Versão 0.3.1, publicada em 19 de novembro de 2026. Com Homebrew: brew tap getdictus/tap e depois brew install --cask dictus.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Não há um número de memória publicado; o que você precisa depende principalmente do modelo de voz escolhido.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'macOS',
            'O que dizem as fontes': '10.15 ou posterior, Apple Silicon ou Intel',
          },
          {
            Item: 'Modelos Whisper',
            'O que dizem as fontes': 'GPU recomendada a partir do Medium',
          },
          {
            Item: 'Parakeet V3',
            'O que dizem as fontes': 'Só CPU; Intel de 6ª geração ou AMD equivalente',
          },
          {
            Item: 'Digitação de texto no Linux',
            'O que dizem as fontes': 'xdotool (X11); wtype ou dotool (Wayland)',
          },
          {
            Item: 'Permissões',
            'O que dizem as fontes': 'Microfone e acessibilidade',
          },
        ],
        note: 'O README chama o suporte a Wayland de parcial e relata travamentos do Whisper em algumas configurações de Windows e Linux.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos do app de computador',
        content: [
          '**Vêm do README e do código-fonte; nenhum foi testado aqui.**',
        ],
        items: [
          '**Motores de voz.** Whisper em vários tamanhos e Parakeet V3 com detecção automática de idioma; o app oferece outros modelos.',
          '**Reescrita opcional.** Um modelo de linguagem pode limpar ou traduzir o texto. O app lista modelos GGUF pequenos como Qwen2.5 1.5B (cerca de 1,1 GB) e Llama 3.2 3B (cerca de 2 GB) do Hugging Face e aceita seus próprios arquivos GGUF.',
          '**Outros provedores.** Ollama, LM Studio, Apple Intelligence ou um serviço na nuvem à sua escolha podem fazer a reescrita.',
          '**Controle por linha de comando.** Há opções para iniciar, parar ou cancelar uma gravação, úteis para atalhos próprios no Linux.',
          '**Atualizações.** O atualizador embutido verifica cada pacote com a chave de assinatura do projeto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, o áudio é transcrito no seu computador e não há telemetria, análise de uso nem conta.** O [documento de privacidade](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md) lista as conexões: uma verificação de atualização ao iniciar, ativada por padrão e que pode ser desligada, e downloads de modelos que você inicia.',
          'Um provedor na nuvem só recebe seu texto e a instrução se você o configurar para reescrever. A [política de privacidade](https://www.getdictus.com/en/privacy), de 17 de dezembro de 2026, diz o mesmo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto. O PromptQuorum não inspecionou o tráfego de rede nem os logs em um sistema em funcionamento.',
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
            'Principal diferença': 'O projeto do qual o Dictus saiu',
          },
          {
            App: '[OpenWhispr](/pt/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Acrescenta notas de reunião e nuvem opcional',
          },
          {
            App: '[VoiceTypr](/pt/power-local-llm/voicetypr-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pagamento único / AGPL-3.0',
            'Principal diferença': 'Modelos locais, nuvem opcional',
          },
          {
            App: '[VoiceInk](/pt/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Pagamento único / GPL-3.0',
            'Principal diferença': 'Ditado só para Mac',
          },
        ],
        note: 'O PromptQuorum não verificou como esses apps lidam com logs e não testou nenhum contra o Dictus.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O problema do log envia meu texto a alguém?',
            a: 'A issue descreve saída no console e um arquivo no seu computador, não um envio pela rede. Backups, ferramentas do sistema ou um relato compartilhado ainda podem levar esse arquivo adiante.',
          },
          {
            q: 'O Dictus Desktop funciona sem internet?',
            a: 'O projeto diz que a transcrição roda offline depois que o modelo está no disco. O primeiro download, a verificação de atualização e qualquer provedor na nuvem precisam de conexão.',
          },
          {
            q: 'Que problema no Windows os usuários relataram?',
            a: 'Um [relato aberto](https://github.com/getdictus/dictus-desktop/issues/8) de abril de 2026 diz que o indicador de gravação aparece, mas o áudio do microfone não é capturado. É um relato de usuário que o PromptQuorum não reproduziu.',
          },
          {
            q: 'O app de computador continuará gratuito?',
            a: 'O README diz que o app de computador é gratuito e continuará assim, e que aceita doações.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Dictus Desktop é um app de ditado de código aberto com uma lista publicada de conexões e versões de macOS assinadas. O porém está na versão atual: ela registra o ditado em log, e a correção mesclada em 24 de novembro de 2026 não havia sido publicada até 25 de dezembro de 2026. Para material confidencial, espere uma versão posterior que cite a correção ou use outra ferramenta; para anotações do dia a dia, é uma opção gratuita razoável.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório do Dictus Desktop](https://github.com/getdictus/dictus-desktop): README, LICENSE e documento de privacidade, lidos em 25 de dezembro de 2026.',
          '[Issue 83](https://github.com/getdictus/dictus-desktop/issues/83): texto transcrito gravado nos logs.',
          '[Mudanças após a 0.3.1](https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main): a correção ainda não publicada.',
          '[Releases](https://github.com/getdictus/dictus-desktop/releases): versão 0.3.1 e instaladores.',
          '[Política de privacidade](https://www.getdictus.com/en/privacy) e [termos](https://www.getdictus.com/en/terms).',
          '[Aviso legal da PIVI Solutions](https://pivi.solutions/mentions-legales): empresa e endereço.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Handy](/pt/power-local-llm/handy-review): o app de ditado original.',
          '[Análise do OpenWhispr](/pt/power-local-llm/openwhispr-review): ditado e notas de reunião.',
          '[Análise do VoiceTypr](/pt/power-local-llm/voicetypr-review): ditado local pago para Mac e Windows.',
          '[Ferramentas de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared): mais software de voz local.',
          '[Diretório de software de IA local](/pt/directory): o catálogo completo.',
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
    title: 'Dictus Desktop: الإصدار 0.3.1 يدوّن إملاءك في السجل',
    seoTitle: 'Dictus Desktop: الإصدار 0.3.1 يدوّن إملاءك في السجل',
    intro: 'Dictus Desktop تطبيق إملاء مجاني بترخيص MIT تنشره PIVI Solutions لأنظمة macOS وWindows وLinux. أحدث إصدار هو 0.3.1 بتاريخ 19 نوفمبر 2026، وأحدث تغيير مدمج في الشيفرة رأيناه مؤرخ في 18 ديسمبر 2026. تعتمد هذه المراجعة على [المستودع](https://github.com/getdictus/dictus-desktop) و[الموقع الرسمي](https://getdictus.com) وصفحات الناشر القانونية؛ لم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'يحوّل Dictus Desktop الكلام إلى نص على حاسوبك، لكن الإصدار 0.3.1 ينسخ ما تمليه أيضاً إلى ملف السجل. حالة الإصلاح والمتطلبات والبدائل.',
    twitterDescription: 'إملاء محلي مجاني لأنظمة Mac وWindows وLinux. ما يجب معرفته عن الإصدار 0.3.1 وملف سجله قبل إملاء أي محتوى سري.',
    audience: 'من يريد الإملاء على حاسوبه ويحتاج إلى معرفة ما يخزّنه الإصدار الحالي من Dictus Desktop وما يتصل به.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة dictus desktop',
    targetKeywords: [
      'مراجعة dictus desktop',
      'dictus desktop',
      'إملاء dictus',
      'تطبيق إملاء دون اتصال',
      'إملاء صوتي مفتوح المصدر',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Qwen2.5',
      'Llama 3.2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
      'GPU',
    ],
    leadAnswerBlock: '**Dictus Desktop تطبيق إملاء مجاني مفتوح المصدر يحوّل الكلام إلى نص على حاسوبك.** **لكن الإصدار الحالي 0.3.1 يكتب أيضاً ما تمليه في ملف السجل، ولم يدخل الإصلاح أي إصدار بعد.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يبقى إملاؤك خاصاً مع Dictus Desktop؟',
        answer: 'يجري التعرف على الكلام على حاسوبك، ويصرّح المشروع بأنه لا يجمع بيانات. غير أن الإصدار 0.3.1 ينسخ كل نص محوَّل إلى سجل التطبيق؛ وقد أبلغ المشروع نفسه عن ذلك ودمج إصلاحاً في 24 نوفمبر 2026 لا يتضمنه أي إصدار بعد.',
        bullets: [
          'يبقى السجل على حاسوبك ما لم تنسخه أنت أو برنامج آخر.',
          'إعادة صياغة النص بنموذج لغوي معطّلة إلى أن تفعّلها.',
          'إذا اخترت مزوّداً سحابياً لإعادة الصياغة فسيُرسل النص إليه.',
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
        label: 'قبل تثبيت Dictus Desktop',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Dictus Desktop؟',
        anchor: 'what-is-dictus-desktop',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ميزات تطبيق الحاسوب',
        anchor: 'key-features',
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
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'مقالات ذات صلة',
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
            text: 'Dictus Desktop تطبيق إملاء يعمل باختصار لوحة المفاتيح ويحوّل الكلام بنماذج Whisper أو Parakeet ثم يلصق النتيجة عند المؤشر.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط مجموعة مفاتيح وتتحدث فتظهر الكلمات في البرنامج الذي تستخدمه، دون اشتراك أو حساب.',
          },
        ],
        items: [
          'الصيانة: الإصدار 0.3.1 بتاريخ 19 نوفمبر 2026 وتغييرات مدمجة حتى 18 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المهمل.',
          'المنصات: macOS 10.15 أو أحدث، وWindows بمعماريتي x64 وARM64، وLinux بمعماريتي x64 وARM64.',
          'السعر والترخيص: مجاني، MIT.',
          'المطوّر: PIVI Solutions، شركة في باريس؛ والتطبيق متفرع من Handy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند المراجعة إلى المستودع وشيفرة الإصدار 0.3.1 والموقع الرسمي والصفحات القانونية. لم تُقيَّم دقة التحويل ولا سرعته.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Dictus Desktop',
        content: '**قبل أن تملي أي محتوى سري: الإصدار 0.3.1 يسجّل النص.**',
        items: [
          'ما لا يظهر عند التثبيت السريع: وفق [البلاغ 83](https://github.com/getdictus/dictus-desktop/issues/83) الخاص بالمشروع، يُكتب النص المحوَّل كاملاً في الطرفية وملف السجل بمستوى التسجيل الافتراضي. احذف ما أمليته قبل إرفاق السجل ببلاغ خطأ.',
          'قيد معروف: وفق [README](https://github.com/getdictus/dictus-desktop#readme) مثبّت Windows غير موقَّع، لذا يظهر تحذير SmartScreen. وفي macOS التطبيق نفسه موثّق لدى Apple، لكن [البلاغ 61](https://github.com/getdictus/dictus-desktop/issues/61) يذكر أن ملف .dmg غير موثّق وقد يحذّر Gatekeeper؛ وقد جاء هذا الإصلاح أيضاً بعد الإصدار 0.3.1.',
          'انتبه: تُنزَّل نماذج الكلام من blob.handy.computer، وهو خادم تقول [وثيقة الخصوصية](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md) إن Dictus لا يتحكم فيه.',
          'البدائل: [Handy](/ar/power-local-llm/handy-review) أو [OpenWhispr](/ar/power-local-llm/openwhispr-review) أو [VoiceTypr](/ar/power-local-llm/voicetypr-review) أو [VoiceInk](/ar/power-local-llm/voiceink-review).',
          'ما تضيفه هذه الصفحة: مشكلة السجل بعد التحقق منها في شيفرة الإصدار 0.3.1، مع المتطلبات وتدفق البيانات.',
        ],
        note: 'اطُّلع على المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج Dictus Desktop ولم تختبره.',
      },
      overview: {
        id: 'what-is-dictus-desktop',
        title: 'ما هو Dictus Desktop؟',
        content: [
          '**Dictus Desktop تطبيق إملاء: تضغط اختصاراً وتتحدث فيُلصق النص في التطبيق الذي تعمل عليه.** بُني بإطار Tauri ونواة Rust، ويوفر وضع التشغيل والإيقاف أو الضغط للتحدث، مع كشف للنشاط الصوتي يستبعد الصمت.',
          'تنشره PIVI Solutions وقد بدأ متفرعاً من [Handy](https://github.com/cjpais/Handy)، ولا يزال اسم ملف البرنامج handy. ولدى Dictus تطبيقان لـ iPhone وAndroid بميزات خاصة بهما؛ وتتناول هذه المراجعة تطبيق الحاسوب فقط.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يُنزَّل تطبيق الحاسوب مجاناً من صفحة GitHub Releases، مع مثبّتات للأنظمة الثلاثة.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'كيفية الحصول عليه': '[ملف .dmg موقَّع من Releases](https://github.com/getdictus/dictus-desktop/releases/latest) أو Homebrew',
          },
          {
            'الخيار': 'Windows',
            'كيفية الحصول عليه': '.msi أو setup.exe لـ x64/ARM64 من [Releases](https://github.com/getdictus/dictus-desktop/releases/latest)، غير موقَّع',
          },
          {
            'الخيار': 'Linux',
            'كيفية الحصول عليه': 'AppImage أو .deb أو .rpm من [Releases](https://github.com/getdictus/dictus-desktop/releases/latest)',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيفية الحصول عليه': '[getdictus.com](https://getdictus.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[getdictus.com/en/privacy](https://www.getdictus.com/en/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[getdictus/dictus-desktop](https://github.com/getdictus/dictus-desktop)، ترخيص MIT',
          },
        ],
        note: 'الإصدار 0.3.1 بتاريخ 19 نوفمبر 2026. عبر Homebrew: نفّذ brew tap getdictus/tap ثم brew install --cask dictus.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**لا يوجد رقم معلن للذاكرة؛ فالاحتياج يعتمد أساساً على نموذج الكلام الذي تختاره.**',
        ],
        columns: [
          'البند',
          'ما تذكره المصادر',
        ],
        rows: [
          {
            'البند': 'macOS',
            'ما تذكره المصادر': '10.15 أو أحدث، Apple Silicon أو Intel',
          },
          {
            'البند': 'نماذج Whisper',
            'ما تذكره المصادر': 'يُنصح بـ GPU من حجم Medium فأكبر',
          },
          {
            'البند': 'Parakeet V3',
            'ما تذكره المصادر': 'المعالج فقط؛ Intel الجيل السادس أو ما يعادله من AMD',
          },
          {
            'البند': 'إدخال النص في Linux',
            'ما تذكره المصادر': 'xdotool في X11؛ وwtype أو dotool في Wayland',
          },
          {
            'البند': 'الأذونات',
            'ما تذكره المصادر': 'الميكروفون وإمكانية الوصول',
          },
        ],
        note: 'يصف README دعم Wayland بأنه جزئي ويشير إلى انهيار Whisper في بعض أنظمة Windows وLinux.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تطبيق الحاسوب',
        content: [
          '**مصدرها README والشيفرة المصدرية، ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**محركات الكلام.** Whisper بعدة أحجام وParakeet V3 مع تحديد تلقائي للغة، ويعرض التطبيق نماذج أخرى.',
          '**إعادة صياغة اختيارية.** يمكن لنموذج لغوي تنقيح النص أو ترجمته. يعرض التطبيق نماذج GGUF صغيرة مثل Qwen2.5 1.5B (نحو 1.1 GB) وLlama 3.2 3B (نحو 2 GB) من Hugging Face، ويقبل ملفات GGUF خاصة بك.',
          '**مزوّدون آخرون.** يمكن أن يتولى إعادة الصياغة Ollama أو LM Studio أو Apple Intelligence أو خدمة سحابية تختارها.',
          '**التحكم من سطر الأوامر.** خيارات لبدء التسجيل وإيقافه وإلغائه، مفيدة للاختصارات المخصصة في Linux.',
          '**التحديثات.** يتحقق المحدّث المدمج من كل حزمة بمفتاح توقيع المشروع.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق المشروع، يُحوَّل الصوت على حاسوبك ولا توجد قياسات عن بُعد ولا تحليلات ولا حساب.** تسرد [وثيقة الخصوصية](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md) الاتصالات: التحقق من التحديثات عند التشغيل، وهو مفعّل افتراضياً ويمكن إيقافه، وتنزيلات النماذج التي تبدؤها أنت.',
          'لا يتلقى المزوّد السحابي نصك والتعليمات إلا إذا أعددته لإعادة الصياغة. وتقول [سياسة الخصوصية](https://www.getdictus.com/en/privacy) المؤرخة في 17 ديسمبر 2026 الشيء نفسه.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع. لم تفحص PromptQuorum حركة الشبكة ولا ملفات السجل على نظام يعمل.',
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
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'المشروع الذي تفرع منه Dictus',
          },
          {
            'التطبيق': '[OpenWhispr](/ar/power-local-llm/openwhispr-review)',
            'المنصات': 'Mac وWindows وLinux وiPhone',
            'السعر / الترخيص': 'مجاني مع خطط / MIT',
            'الفرق الأساسي': 'ملاحظات اجتماعات وسحابة اختيارية',
          },
          {
            'التطبيق': '[VoiceTypr](/ar/power-local-llm/voicetypr-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'دفعة واحدة / AGPL-3.0',
            'الفرق الأساسي': 'نماذج محلية، والسحابة اختيارية',
          },
          {
            'التطبيق': '[VoiceInk](/ar/power-local-llm/voiceink-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'دفعة واحدة / GPL-3.0',
            'الفرق الأساسي': 'إملاء لأجهزة Mac فقط',
          },
        ],
        note: 'لم تتحقق PromptQuorum من تعامل هذه التطبيقات مع السجلات ولم تختبر أياً منها مقابل Dictus.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل ترسل مشكلة السجل نصي إلى أي جهة؟',
            a: 'يصف البلاغ مخرجات في الطرفية وملفاً على حاسوبك، لا إرسالاً عبر الشبكة. لكن النسخ الاحتياطية أو أدوات النظام أو بلاغ خطأ مشترك قد تنقل الملف إلى مكان آخر.',
          },
          {
            q: 'هل يعمل Dictus Desktop دون اتصال بالإنترنت؟',
            a: 'يقول المشروع إن التحويل يعمل دون اتصال بعد حفظ النموذج. أما التنزيل الأول والتحقق من التحديثات وأي مزوّد سحابي فتحتاج إلى اتصال.',
          },
          {
            q: 'ما مشكلة Windows التي أبلغ عنها المستخدمون؟',
            a: 'يذكر [بلاغ مفتوح](https://github.com/getdictus/dictus-desktop/issues/8) من أبريل 2026 أن مؤشر التسجيل يظهر دون التقاط صوت الميكروفون. إنه بلاغ مستخدم لم تعد PromptQuorum إنتاجه.',
          },
          {
            q: 'هل سيبقى تطبيق الحاسوب مجانياً؟',
            a: 'يقول README إن تطبيق الحاسوب مجاني وسيبقى كذلك، ويقبل التبرعات.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Dictus Desktop تطبيق إملاء مفتوح المصدر ينشر قائمة باتصالاته ويوقّع إصدارات macOS. العيب في الإصدار الحالي: يسجّل ما تمليه، والإصلاح المدمج في 24 نوفمبر 2026 لم يكن قد صدر حتى 25 ديسمبر 2026. للمحتوى السري انتظر إصداراً لاحقاً يذكر الإصلاح أو استخدم أداة أخرى؛ أما للملاحظات اليومية فهو خيار مجاني معقول للتجربة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع Dictus Desktop](https://github.com/getdictus/dictus-desktop): ملفا README وLICENSE ووثيقة الخصوصية، اطُّلع عليها في 25 ديسمبر 2026.',
          '[البلاغ 83](https://github.com/getdictus/dictus-desktop/issues/83): كتابة النص المحوَّل في السجلات.',
          '[التغييرات بعد 0.3.1](https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main): الإصلاح الذي لم يصدر بعد.',
          '[Releases](https://github.com/getdictus/dictus-desktop/releases): الإصدار 0.3.1 وملفات التثبيت.',
          '[سياسة الخصوصية](https://www.getdictus.com/en/privacy) و[شروط الاستخدام](https://www.getdictus.com/en/terms).',
          '[الإشعار القانوني لـ PIVI Solutions](https://pivi.solutions/mentions-legales): الشركة والعنوان.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[مراجعة Handy](/ar/power-local-llm/handy-review): تطبيق الإملاء الأصلي.',
          '[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review): الإملاء وملاحظات الاجتماعات.',
          '[مراجعة VoiceTypr](/ar/power-local-llm/voicetypr-review): إملاء محلي مدفوع لـ Mac وWindows.',
          '[مقارنة أدوات الصوت](/ar/power-local-llm/local-llm-voice-audio-compared): برامج صوت محلية أخرى.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة.',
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
    title: 'Dictus Desktop：0.3.1 版会把听写内容写入日志',
    seoTitle: 'Dictus Desktop：0.3.1 版会把听写内容写入日志',
    intro: 'Dictus Desktop 是 PIVI Solutions 推出的免费听写应用，采用 MIT 许可证，支持 macOS、Windows 和 Linux。最新版本是 2026年11月19日发布的 0.3.1，我们看到的最新合并代码改动为 2026年12月18日。本评测依据[代码仓库](https://github.com/getdictus/dictus-desktop)、[官方网站](https://getdictus.com)和发行方的法律页面；PromptQuorum 未安装或测试该应用。',
    metaDescription: 'Dictus Desktop 在本机转写语音，但 0.3.1 版还会把听写文字写入日志文件。本文说明修复进展、系统要求、数据流向和可选替代品，安装前值得一看。',
    twitterDescription: '适用于 Mac、Windows 和 Linux 的免费本地听写工具。听写机密内容前，先了解 0.3.1 版与它的日志文件。',
    audience: '希望在自己电脑上听写，并想知道当前版 Dictus Desktop 会保存什么、连接哪里的用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dictus desktop 评测',
    targetKeywords: [
      'dictus desktop 评测',
      'dictus desktop',
      'dictus 语音输入',
      '离线听写软件',
      '开源语音输入',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Qwen2.5',
      'Llama 3.2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
      'GPU',
    ],
    leadAnswerBlock: '**Dictus Desktop 是一款免费开源的听写应用，在你自己的电脑上把语音转成文字。** **当前版本 0.3.1 还会把你听写的内容写进日志文件，而修复尚未进入任何发布版本。**',
    quickAnswerTop: {
      zh: {
        question: 'Dictus Desktop 能让听写内容保持私密吗？',
        answer: '语音识别在你的电脑上运行，项目方表示不收集数据。但 0.3.1 版会把每次转写结果复制到应用日志中；项目方自己报告了此事，并于 2026年11月24日合并了修复，目前还没有版本包含它。',
        bullets: [
          '日志留在你的电脑上，除非你或其他软件把它复制出去。',
          '用语言模型改写文字默认关闭，需要你手动开启。',
          '如果为改写选择云服务商，文字会发送给它。',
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
        label: '安装 Dictus Desktop 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Dictus Desktop 是什么？',
        anchor: 'what-is-dictus-desktop',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求',
        anchor: 'requirements',
      },
      {
        label: '桌面版功能',
        anchor: 'key-features',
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
            text: 'Dictus Desktop 是通过快捷键操作的听写应用，用 Whisper 或 Parakeet 模型转写，并把结果粘贴到光标所在处。',
          },
          {
            type: 'plain-terms',
            text: '按下组合键开始说话，文字就出现在你正在用的程序里，无需订阅，也无需账户。',
          },
        ],
        items: [
          '维护情况：2026年11月19日发布 0.3.1，代码改动合并到 2026年12月18日，因此不适用停更警告。',
          '平台：macOS 10.15 及以上、Windows x64 与 ARM64、Linux x64 与 ARM64。',
          '价格与许可证：免费，MIT。',
          '开发方：巴黎公司 PIVI Solutions；应用是 Handy 的分支。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据代码仓库、0.3.1 版源代码、官方网站和法律页面。本文不评价转写准确率和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Dictus Desktop 之前',
        content: '**听写机密内容之前请知道：0.3.1 版会记录文字。**',
        items: [
          '快速安装时看不到的一点：根据项目的 [Issue 83](https://github.com/getdictus/dictus-desktop/issues/83)，在默认日志级别下，完整转写文本会写入控制台和日志文件。把日志附到错误报告前，请删掉听写内容。',
          '已知限制：据 [README](https://github.com/getdictus/dictus-desktop#readme)，Windows 安装包未签名，SmartScreen 会发出警告。macOS 上应用本身已公证，但据 [Issue 61](https://github.com/getdictus/dictus-desktop/issues/61)，.dmg 文件未公证，Gatekeeper 可能提示警告；这项修复同样晚于 0.3.1。',
          '请注意：语音模型从 blob.handy.computer 下载，[隐私文档](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md)说明该服务器并非由 Dictus 控制。',
          '替代品：[Handy](/zh/power-local-llm/handy-review)、[OpenWhispr](/zh/power-local-llm/openwhispr-review)、[VoiceTypr](/zh/power-local-llm/voicetypr-review) 或 [VoiceInk](/zh/power-local-llm/voiceink-review)。',
          '本页的补充：对照 0.3.1 源代码核实日志问题，并附系统要求和数据流向。',
        ],
        note: '2026年12月25日查阅；PromptQuorum 未安装或测试 Dictus Desktop。',
      },
      overview: {
        id: 'what-is-dictus-desktop',
        title: 'Dictus Desktop 是什么？',
        content: [
          '**Dictus Desktop 是听写应用：按快捷键、开口说话，文字就粘贴到正在使用的应用里。** 它用 Tauri 构建，核心为 Rust，支持开关式或按住说话两种方式，并用语音活动检测过滤静音。',
          '发行方是 PIVI Solutions，项目起步于 [Handy](https://github.com/cjpais/Handy) 的分支，程序文件至今仍叫 handy。Dictus 另有功能不同的 iPhone 和 Android 应用；本评测只涉及桌面版。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**桌面版可在 GitHub Releases 页面免费下载，三个系统都有安装包。**',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': 'macOS',
            '如何获取': '[Releases 中的已签名 .dmg](https://github.com/getdictus/dictus-desktop/releases/latest)，或 Homebrew',
          },
          {
            '方式': 'Windows',
            '如何获取': '.msi 或 setup.exe，x64/ARM64，[Releases](https://github.com/getdictus/dictus-desktop/releases/latest)，未签名',
          },
          {
            '方式': 'Linux',
            '如何获取': '[Releases](https://github.com/getdictus/dictus-desktop/releases/latest) 中的 AppImage、.deb 或 .rpm',
          },
          {
            '方式': '官方网站',
            '如何获取': '[getdictus.com](https://getdictus.com)',
          },
          {
            '方式': '隐私政策',
            '如何获取': '[getdictus.com/en/privacy](https://www.getdictus.com/en/privacy)',
          },
          {
            '方式': '源代码',
            '如何获取': '[getdictus/dictus-desktop](https://github.com/getdictus/dictus-desktop)，MIT',
          },
        ],
        note: '版本 0.3.1，2026年11月19日发布。使用 Homebrew：先执行 brew tap getdictus/tap，再执行 brew install --cask dictus。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**官方没有给出内存要求，实际需求主要取决于所选语音模型。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': 'macOS',
            '来源的说法': '10.15 及以上，Apple Silicon 或 Intel',
          },
          {
            '项目': 'Whisper 模型',
            '来源的说法': 'Medium 及以上建议用 GPU',
          },
          {
            '项目': 'Parakeet V3',
            '来源的说法': '仅用 CPU；第 6 代 Intel 或同级 AMD',
          },
          {
            '项目': 'Linux 文字输入',
            '来源的说法': 'xdotool（X11）；wtype 或 dotool（Wayland）',
          },
          {
            '项目': '权限',
            '来源的说法': '麦克风和辅助功能',
          },
        ],
        note: 'README 称 Wayland 支持尚不完整，并提到部分 Windows 和 Linux 配置下 Whisper 会崩溃。',
      },
      features: {
        id: 'key-features',
        title: '桌面版功能',
        content: [
          '**以下内容来自 README 和源代码，本站未做测试。**',
        ],
        items: [
          '**语音引擎。** 多种尺寸的 Whisper，以及可自动识别语言的 Parakeet V3；应用内还提供其他模型。',
          '**可选改写。** 语言模型可以润色或翻译文字。应用列出 Hugging Face 上的小型 GGUF 模型，如 Qwen2.5 1.5B（约 1.1 GB）和 Llama 3.2 3B（约 2 GB），也可导入自己的 GGUF 文件。',
          '**其他提供方。** 改写也可交给 Ollama、LM Studio、Apple Intelligence 或你选择的云服务。',
          '**命令行控制。** 参数可开始、停止或取消录音，便于在 Linux 上自定义快捷键。',
          '**更新。** 内置更新器用项目的签名密钥校验每个安装包。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目方称音频在你的电脑上转写，没有遥测、统计或账户。** [隐私文档](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md)列出的联网行为包括：启动时检查更新（默认开启，可关闭），以及你主动发起的模型下载。',
          '只有当你为改写配置了云服务商时，它才会收到转写文字和提示词。2026年12月17日版的[隐私政策](https://www.getdictus.com/en/privacy)说法一致。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目方的声明。PromptQuorum 未在运行中的系统上检查其网络流量或日志文件。',
          },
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
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': 'Dictus 的分支来源',
          },
          {
            '应用': '[OpenWhispr](/zh/power-local-llm/openwhispr-review)',
            '平台': 'Mac、Windows、Linux、iPhone',
            '价格 / 许可证': '免费增值 / MIT',
            '主要区别': '另有会议记录和可选云端',
          },
          {
            '应用': '[VoiceTypr](/zh/power-local-llm/voicetypr-review)',
            '平台': 'Mac、Windows',
            '价格 / 许可证': '一次性付费 / AGPL-3.0',
            '主要区别': '本地模型，云功能需手动开启',
          },
          {
            '应用': '[VoiceInk](/zh/power-local-llm/voiceink-review)',
            '平台': 'Mac',
            '价格 / 许可证': '一次性付费 / GPL-3.0',
            '主要区别': '仅限 Mac 的听写',
          },
        ],
        note: 'PromptQuorum 未核查这些应用的日志处理方式，也没有拿它们与 Dictus 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '日志问题会把我的文字发给别人吗？',
            a: '该 Issue 描述的是控制台输出和本机文件，并非网络传输。不过备份、系统工具或分享出去的错误报告仍可能把文件带到别处。',
          },
          {
            q: 'Dictus Desktop 不联网能用吗？',
            a: '项目方称模型下载到本机后即可离线转写。首次下载、检查更新和任何云服务都需要联网。',
          },
          {
            q: '用户报告过什么 Windows 问题？',
            a: '2026年4月的一条[未关闭报告](https://github.com/getdictus/dictus-desktop/issues/8)称录音浮窗出现了，但没有采集到麦克风声音。这是用户反馈，PromptQuorum 未复现。',
          },
          {
            q: '桌面版会一直免费吗？',
            a: 'README 表示桌面版免费并将保持免费，同时接受捐助。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Dictus Desktop 是一款开源听写应用，公开列出了联网行为，macOS 版本带签名。问题在当前版本：它会把听写内容写进日志，而 2026年11月24日合并的修复到 2026年12月25日仍未发布。处理机密内容时，请等待明确包含该修复的后续版本，或改用其他工具；日常记录则可以免费一试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Dictus Desktop 代码仓库](https://github.com/getdictus/dictus-desktop)：README、LICENSE 和隐私文档，2026年12月25日查阅。',
          '[Issue 83](https://github.com/getdictus/dictus-desktop/issues/83)：转写文字被写入日志。',
          '[0.3.1 之后的改动](https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main)：尚未发布的修复。',
          '[Releases](https://github.com/getdictus/dictus-desktop/releases)：0.3.1 版及安装包。',
          '[隐私政策](https://www.getdictus.com/en/privacy)与[使用条款](https://www.getdictus.com/en/terms)。',
          '[PIVI Solutions 法律声明](https://pivi.solutions/mentions-legales)：公司与地址。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Handy 评测](/zh/power-local-llm/handy-review)：上游听写应用。',
          '[OpenWhispr 评测](/zh/power-local-llm/openwhispr-review)：听写与会议记录。',
          '[VoiceTypr 评测](/zh/power-local-llm/voicetypr-review)：Mac 和 Windows 的付费本地听写。',
          '[语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared)：更多本地语音软件。',
          '[本地 AI 软件目录](/zh/directory)：完整列表。',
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
    title: 'Dictus Desktop: 0.3.1은 받아쓰기를 로그에 남김',
    seoTitle: 'Dictus Desktop: 0.3.1은 받아쓰기를 로그에 남김',
    intro: 'Dictus Desktop은 PIVI Solutions가 macOS, Windows, Linux용으로 제공하는 MIT 라이선스 무료 받아쓰기 앱입니다. 최신 릴리스는 2026년 11월 19일의 0.3.1이며, 확인한 최신 병합 코드 변경은 2026년 12월 18일입니다. 이 리뷰는 [저장소](https://github.com/getdictus/dictus-desktop), [공식 웹사이트](https://getdictus.com), 발행사의 법적 고지를 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Dictus Desktop은 내 컴퓨터에서 받아쓰지만 0.3.1 버전은 받아쓴 글을 로그 파일에도 저장합니다. 수정 현황, 요구 사항, 대안을 정리합니다.',
    twitterDescription: 'Mac, Windows, Linux용 무료 로컬 받아쓰기. 기밀 내용을 말하기 전에 0.3.1과 로그 파일을 확인하세요.',
    audience: '내 컴퓨터에서 받아쓰기를 하려는 사용자로, 현재 버전의 Dictus Desktop이 무엇을 저장하고 어디에 접속하는지 알아야 하는 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dictus desktop 리뷰',
    targetKeywords: [
      'dictus desktop 리뷰',
      'dictus desktop',
      'dictus 받아쓰기',
      '오프라인 받아쓰기 앱',
      '오픈소스 음성 입력',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Qwen2.5',
      'Llama 3.2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
      'GPU',
    ],
    leadAnswerBlock: '**Dictus Desktop은 내 컴퓨터에서 음성을 텍스트로 바꾸는 무료 오픈소스 받아쓰기 앱입니다.** **현재 버전 0.3.1은 말한 내용을 로그 파일에도 기록하며, 수정 사항은 아직 어떤 릴리스에도 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Dictus Desktop의 받아쓰기는 비공개로 유지됩니까?',
        answer: '음성 인식은 사용자의 컴퓨터에서 실행되며, 프로젝트는 데이터를 수집하지 않는다고 밝힙니다. 다만 0.3.1은 모든 받아쓰기 결과를 앱 로그에 복사합니다. 프로젝트가 직접 이를 보고했고 2026년 11월 24일에 수정을 병합했지만 아직 릴리스에 포함되지 않았습니다.',
        bullets: [
          '로그는 사용자나 다른 소프트웨어가 복사하지 않으면 컴퓨터에 남습니다.',
          '언어 모델을 이용한 문장 다듬기는 켜기 전까지 꺼져 있습니다.',
          '다듬기에 클라우드 서비스를 선택하면 텍스트가 그 서비스로 전송됩니다.',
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
        label: 'Dictus Desktop 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Dictus Desktop란?',
        anchor: 'what-is-dictus-desktop',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '데스크톱 앱의 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'Dictus Desktop은 단축키로 작동하며 Whisper나 Parakeet 모델로 받아써 커서 위치에 붙여 넣는 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '단축키를 누르고 말하면 사용 중인 프로그램에 글이 입력됩니다. 구독이나 계정은 필요 없습니다.',
          },
        ],
        items: [
          '유지보수: 2026년 11월 19일의 0.3.1과 2026년 12월 18일까지 병합된 변경이 있어 방치 프로젝트 경고는 해당하지 않습니다.',
          '플랫폼: macOS 10.15 이상, Windows x64·ARM64, Linux x64·ARM64.',
          '가격과 라이선스: 무료, MIT.',
          '개발사: 파리의 PIVI Solutions이며, Handy에서 포크한 앱입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저장소, 0.3.1 소스 코드, 공식 웹사이트, 법적 고지를 바탕으로 합니다. 받아쓰기 정확도와 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dictus Desktop 설치 전에 확인할 점',
        content: '**기밀 내용을 말하기 전에 알아둘 점: 0.3.1은 텍스트를 기록합니다.**',
        items: [
          '설치만 해서는 알 수 없는 점: 프로젝트의 [이슈 83](https://github.com/getdictus/dictus-desktop/issues/83)에 따르면 기본 로그 수준에서 받아쓴 전문이 콘솔과 로그 파일에 기록됩니다. 오류 보고에 로그를 첨부하기 전에 받아쓴 내용을 지우세요.',
          '알려진 제한: [README](https://github.com/getdictus/dictus-desktop#readme)에 따르면 Windows 설치 파일은 코드 서명이 없어 SmartScreen이 경고합니다. macOS에서는 앱은 공증되었지만 [이슈 61](https://github.com/getdictus/dictus-desktop/issues/61)에 따르면 .dmg 파일은 공증되지 않아 Gatekeeper가 경고할 수 있으며, 이 수정도 0.3.1 이후입니다.',
          '주의: 음성 모델은 blob.handy.computer에서 내려받으며, [개인정보 문서](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md)는 Dictus가 관리하지 않는 서버라고 밝힙니다.',
          '대안: [Handy](/ko/power-local-llm/handy-review), [OpenWhispr](/ko/power-local-llm/openwhispr-review), [VoiceTypr](/ko/power-local-llm/voicetypr-review), [VoiceInk](/ko/power-local-llm/voiceink-review).',
          '이 페이지가 더하는 것: 0.3.1 소스 코드로 확인한 로그 문제를 요구 사항, 데이터 흐름과 함께 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 Dictus Desktop를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-dictus-desktop',
        title: 'Dictus Desktop란?',
        content: [
          '**Dictus Desktop은 받아쓰기 앱입니다. 단축키를 누르고 말하면 사용 중인 앱에 텍스트가 붙습니다.** Rust 코어를 둔 Tauri 앱으로, 토글 방식과 누르고 말하기를 지원하며 음성 활동 감지로 무음을 걸러냅니다.',
          '발행사는 PIVI Solutions이며 [Handy](https://github.com/cjpais/Handy)의 포크로 시작해 실행 파일 이름이 아직 handy입니다. iPhone·Android용 Dictus는 기능 구성이 다르며, 이 리뷰는 데스크톱 앱만 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**데스크톱 앱은 GitHub Releases에서 무료로 받으며, 세 운영체제용 설치 파일이 있습니다.**',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': 'macOS',
            '받는 곳': '[Releases의 서명된 .dmg](https://github.com/getdictus/dictus-desktop/releases/latest) 또는 Homebrew',
          },
          {
            '방법': 'Windows',
            '받는 곳': '.msi 또는 setup.exe, x64/ARM64, [Releases](https://github.com/getdictus/dictus-desktop/releases/latest), 미서명',
          },
          {
            '방법': 'Linux',
            '받는 곳': '[Releases](https://github.com/getdictus/dictus-desktop/releases/latest)의 AppImage, .deb, .rpm',
          },
          {
            '방법': '공식 웹사이트',
            '받는 곳': '[getdictus.com](https://getdictus.com)',
          },
          {
            '방법': '개인정보처리방침',
            '받는 곳': '[getdictus.com/en/privacy](https://www.getdictus.com/en/privacy)',
          },
          {
            '방법': '소스 코드',
            '받는 곳': '[getdictus/dictus-desktop](https://github.com/getdictus/dictus-desktop), MIT',
          },
        ],
        note: '버전 0.3.1, 2026년 11월 19일 공개. Homebrew를 쓰면 brew tap getdictus/tap 후 brew install --cask dictus를 실행합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**메모리 요구량은 공개되어 있지 않으며, 주로 선택하는 음성 모델에 따라 달라집니다.**',
        ],
        columns: [
          '항목',
          '출처에 적힌 내용',
        ],
        rows: [
          {
            '항목': 'macOS',
            '출처에 적힌 내용': '10.15 이상, Apple Silicon 또는 Intel',
          },
          {
            '항목': 'Whisper 모델',
            '출처에 적힌 내용': 'Medium 이상은 GPU 권장',
          },
          {
            '항목': 'Parakeet V3',
            '출처에 적힌 내용': 'CPU 전용, Intel 6세대 또는 동급 AMD 이상',
          },
          {
            '항목': 'Linux 텍스트 입력',
            '출처에 적힌 내용': 'xdotool(X11), wtype 또는 dotool(Wayland)',
          },
          {
            '항목': '권한',
            '출처에 적힌 내용': '마이크와 손쉬운 사용',
          },
        ],
        note: 'README는 Wayland 지원이 부분적이며 일부 Windows·Linux 환경에서 Whisper가 종료되는 문제를 언급합니다.',
      },
      features: {
        id: 'key-features',
        title: '데스크톱 앱의 기능',
        content: [
          '**README와 소스 코드에 근거하며, 여기서 테스트한 항목은 없습니다.**',
        ],
        items: [
          '**음성 엔진.** 여러 크기의 Whisper와 언어를 자동 감지하는 Parakeet V3가 있으며 앱에서 다른 모델도 고를 수 있습니다.',
          '**선택적 다듬기.** 언어 모델이 글을 정리하거나 번역할 수 있습니다. Hugging Face의 소형 GGUF인 Qwen2.5 1.5B(약 1.1 GB), Llama 3.2 3B(약 2 GB) 등이 목록에 있고, 직접 가진 GGUF 파일도 쓸 수 있습니다.',
          '**다른 제공자.** Ollama, LM Studio, Apple Intelligence 또는 원하는 클라우드 서비스에 다듬기를 맡길 수 있습니다.',
          '**명령줄 제어.** 녹음을 시작, 중지, 취소하는 옵션이 있어 Linux에서 직접 단축키를 만들 때 유용합니다.',
          '**업데이트.** 내장 업데이터가 각 패키지를 프로젝트의 서명 키로 검증합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트에 따르면 음성은 사용자의 컴퓨터에서 변환되며 원격 측정, 분석, 계정이 없습니다.** [개인정보 문서](https://github.com/getdictus/dictus-desktop/blob/main/docs/PRIVACY.md)가 열거하는 접속은 시작 시 업데이트 확인(기본 켜짐, 끌 수 있음)과 사용자가 시작하는 모델 다운로드입니다.',
          '클라우드 제공자는 다듬기용으로 설정한 경우에만 텍스트와 프롬프트를 받습니다. 2026년 12월 17일자 [개인정보처리방침](https://www.getdictus.com/en/privacy)도 같은 내용입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명입니다. PromptQuorum은 실행 중인 시스템의 네트워크 트래픽이나 로그 파일을 검사하지 않았습니다.',
          },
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
            '주요 차이': 'Dictus가 갈라져 나온 원본',
          },
          {
            '앱': '[OpenWhispr](/ko/power-local-llm/openwhispr-review)',
            '플랫폼': 'Mac, Windows, Linux, iPhone',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '회의 노트와 선택형 클라우드 추가',
          },
          {
            '앱': '[VoiceTypr](/ko/power-local-llm/voicetypr-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '일회성 결제 / AGPL-3.0',
            '주요 차이': '로컬 모델, 클라우드는 선택',
          },
          {
            '앱': '[VoiceInk](/ko/power-local-llm/voiceink-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '일회성 결제 / GPL-3.0',
            '주요 차이': 'Mac 전용 받아쓰기',
          },
        ],
        note: 'PromptQuorum은 이 앱들의 로그 처리 방식을 확인하지 않았고 Dictus와 비교 테스트하지도 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로그 문제로 내 글이 누군가에게 전송됩니까?',
            a: '이슈가 설명하는 것은 콘솔 출력과 내 컴퓨터의 파일이며 네트워크 전송이 아닙니다. 다만 백업, 시스템 도구, 공유한 오류 보고를 통해 그 파일이 외부로 나갈 수는 있습니다.',
          },
          {
            q: 'Dictus Desktop은 인터넷 없이 작동합니까?',
            a: '프로젝트에 따르면 모델을 저장한 뒤에는 오프라인으로 받아쓰기가 됩니다. 첫 다운로드, 업데이트 확인, 클라우드 제공자에는 연결이 필요합니다.',
          },
          {
            q: '사용자가 보고한 Windows 문제는 무엇입니까?',
            a: '2026년 4월의 [미해결 보고](https://github.com/getdictus/dictus-desktop/issues/8)는 녹음 표시는 뜨지만 마이크 음성이 잡히지 않는다는 내용입니다. 사용자 보고이며 PromptQuorum은 재현하지 않았습니다.',
          },
          {
            q: '데스크톱 앱은 계속 무료입니까?',
            a: 'README는 데스크톱 앱이 무료이며 앞으로도 무료라고 밝히고, 후원을 받습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Dictus Desktop은 접속 대상을 공개하고 macOS 빌드에 서명한 오픈소스 받아쓰기 앱입니다. 걸림돌은 현재 버전입니다. 받아쓴 글을 로그에 남기며, 2026년 11월 24일에 병합된 수정은 2026년 12월 25일까지 릴리스되지 않았습니다. 기밀 자료라면 수정을 명시한 다음 릴리스를 기다리거나 다른 도구를 쓰고, 일상 메모 용도라면 무료로 써 볼 만합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Dictus Desktop 저장소](https://github.com/getdictus/dictus-desktop): README, LICENSE, 개인정보 문서, 2026년 12월 25일 확인.',
          '[이슈 83](https://github.com/getdictus/dictus-desktop/issues/83): 받아쓴 텍스트가 로그에 기록되는 문제.',
          '[0.3.1 이후 변경](https://github.com/getdictus/dictus-desktop/compare/v0.3.1...main): 아직 릴리스되지 않은 수정.',
          '[Releases](https://github.com/getdictus/dictus-desktop/releases): 0.3.1 버전과 설치 파일.',
          '[개인정보처리방침](https://www.getdictus.com/en/privacy)과 [이용약관](https://www.getdictus.com/en/terms).',
          '[PIVI Solutions 법적 고지](https://pivi.solutions/mentions-legales): 회사와 주소.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Handy 리뷰](/ko/power-local-llm/handy-review): 원본 받아쓰기 앱.',
          '[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review): 받아쓰기와 회의 노트.',
          '[VoiceTypr 리뷰](/ko/power-local-llm/voicetypr-review): Mac·Windows용 유료 로컬 받아쓰기.',
          '[음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 다른 로컬 음성 소프트웨어.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록.',
        ],
      },
    },
  },
}
