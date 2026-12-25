// Pandrator Review: open-source audiobook, subtitle and voiceover workspace for Windows and Linux (lukaszliniewicz/Pandrator)
// Slug: pandrator-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/lukaszliniewicz/Pandrator (README, docs/security/privacy-and-security.md,
// docs/getting-started/installation.md, releases), pandrator.liniewicz.eu (/en, /en/quick-start, /en/docs, /en/capabilities).
// No founder badge. No pictures (owner rule 2026-12-25).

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
    title: 'Pandrator Review: Some Voice Models Are Non-Commercial',
    seoTitle: 'Pandrator Review: Check the Licence of Each Voice Model',
    intro: 'Pandrator is an open-source workspace that turns books into audiobooks and recordings into subtitles or voiceovers on Windows and Linux, in a browser interface. This review is based on the README, documentation, website and releases read on 25 December 2026; PromptQuorum has not installed or tested Pandrator. Version 0.20.7 was released on 25 December 2026.',
    metaDescription: 'Pandrator review: local audiobooks, subtitles and voiceovers on Windows and Linux. The app is MIT, but XTTS and BreezeTTS 2 bar commercial use.',
    twitterDescription: 'Pandrator makes audiobooks, subtitles and voiceovers. What runs locally, what goes to the cloud and which voice models bar commercial use.',
    audience: 'Windows and Linux users who want local audiobooks, subtitles or voiceovers and need to know the licence, data and hardware limits first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pandrator review',
    targetKeywords: [
      'pandrator review',
      'pandrator audiobook',
      'pdf to audiobook local',
      'local video dubbing app',
      'xtts commercial use',
      'pandrator requirements',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
      'Kokoro-82M',
      'XTTS v2',
      'BreezeTTS 2',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon RX 480',
      'CPU',
    ],
    originalSource: 'https://github.com/lukaszliniewicz/Pandrator',
    nugget: {
      angle: 'some voice models are non-commercial',
      fact: 'Pandrator itself is MIT-licensed, but its README says XTTS v2 use is restricted to non-commercial purposes and BreezeTTS 2 weights and self-hosted outputs are for non-commercial use.',
      sourceUrl: 'https://github.com/lukaszliniewicz/Pandrator#models-and-providers',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**Pandrator is a free, MIT-licensed app for Windows and Linux that makes audiobooks, subtitles and voiceovers with speech models on your own computer or with cloud services you connect.** **The app’s licence does not cover the models: the project states that some of them are for non-commercial use only.**',
    quickAnswerTop: {
      en: {
        question: 'Can I use Pandrator voices commercially?',
        answer: 'It depends on the model. Pandrator’s code is MIT-licensed, but the project says XTTS v2 use is restricted to non-commercial purposes and BreezeTTS 2 output is for non-commercial use. Check each model’s licence before you publish.',
        bullets: [
          'Windows 10/11 and Linux desktop on x86-64; no macOS build is offered.',
          'Cloud speech, language and translation services are optional and receive the inputs you select.',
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
        label: 'Before You Install Pandrator',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Pandrator?',
        anchor: 'what-is-pandrator',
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
        label: 'What the Project Describes',
        anchor: 'key-features',
      },
      {
        label: 'Voice Consent, Licences and Data',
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
            text: 'Pandrator turns documents, audio and video into audiobooks, subtitles and narrated video with a choice of local and cloud models.',
          },
          {
            type: 'plain-terms',
            text: 'You install a small manager program, pick the speech engines you want, open Pandrator in your browser and review each step before exporting.',
          },
        ],
        items: [
          'Maintenance: version 0.20.7 dates from 25 December 2026; no stale-project warning applies.',
          'Licence: MIT for Pandrator; speech models and providers have their own terms.',
          'Local engines: audio.cpp, Kokoro, Silero, XTTS v2 and Voxtral, among others.',
          'Cost: the app is free; cloud providers may charge for usage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or run Pandrator and has not judged any voice. Capability statements on this page come from the project.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Pandrator',
        content: '**Check the model licence, your operating system and where your data goes before you start.**',
        items: [
          'No macOS version: the downloads are for Windows and Linux.',
          'The Windows launcher is unsigned, so Windows may show an unknown publisher warning.',
          'Models download separately, and we found no single memory or disk figure in the pages we read.',
          'The README says the Linux CUDA build is best-effort and has not been verified on NVIDIA hardware.',
          'The project says OpenAI shuts down the three OpenAI speech models listed in Pandrator on 6 January 2027.',
        ],
        note: 'Sources read on 25 December 2026. PromptQuorum has not reproduced any of these points.',
      },
      overview: {
        id: 'what-is-pandrator',
        title: 'What Is Pandrator?',
        content: [
          '**Pandrator is a workspace with three starting points: audiobooks, subtitles and voiceovers.** It imports documents such as PDF and EPUB or audio and video files, lets you correct text and timing, generates speech in segments and exports the result.',
          'It can also make sound effects and music, and it offers an MCP server so that an AI assistant can do correction and translation work. If that assistant runs in the cloud, the text it processes is sent there.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Downloads are on GitHub Releases as a manager program for Windows or Linux.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Windows',
            Details: '[PandratorManager-0.9.36-windows-x86_64.exe](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-windows-x86_64.exe)',
          },
          {
            Option: 'Linux',
            Details: '[PandratorManager-0.9.36-x86_64.AppImage](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-x86_64.AppImage)',
          },
          {
            Option: 'Website',
            Details: '[pandrator.liniewicz.eu](https://pandrator.liniewicz.eu/en)',
          },
          {
            Option: 'Privacy guide',
            Details: '[privacy-and-security.md](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md)',
          },
          {
            Option: 'Source code',
            Details: '[github.com/lukaszliniewicz/Pandrator](https://github.com/lukaszliniewicz/Pandrator)',
          },
        ],
        note: 'Version reviewed: 0.20.7 with Manager 0.9.36. The website’s quick start still named version 0.13.0 when read, so take downloads from GitHub. Calibre is needed only for some document formats.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The pages we read name platforms and compute options, but no minimum memory.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Windows 10 or 11 and Linux desktop, x86-64',
          },
          {
            Item: 'Processor or graphics card',
            'What the sources say': 'CPU, Vulkan or CUDA, depending on the engine; Kokoro is described as CPU-friendly',
          },
          {
            Item: 'Memory and disk',
            'What the sources say': 'No single minimum found in the pages read; model downloads can be large',
          },
          {
            Item: 'Extra software',
            'What the sources say': 'Docker, WSL and a separate Python installation are not required',
          },
        ],
        note: 'The quick start suggests Kokoro as a light first choice and says speed depends on the model and computer.',
      },
      features: {
        id: 'key-features',
        title: 'What the Project Describes',
        content: [
          '**None of these features has been tested by PromptQuorum.**',
        ],
        items: [
          '**Audiobooks.** Import TXT, PDF, EPUB, DOCX or MOBI and export chaptered M4B or other audio formats.',
          '**Subtitles.** Transcribe with timestamps and optional speaker labels, then correct, translate and retime.',
          '**Voiceovers.** Generate speech from subtitles and mix it with the original video.',
          '**Voice cloning and conversion.** Several models clone from a reference recording; RVC is an optional later conversion step.',
          '**HTTP and MCP.** Automate transcription and whole workflows from other programs or AI assistants.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Voice Consent, Licences and Data',
        content: [
          '**The project’s privacy guide says a technically usable voice sample is not automatically consented or lawful.** It asks you to obtain permission and respect personality rights, model terms and copyright, and states that Pandrator does not determine whether your cloning, dubbing or distribution is lawful. Clone only your own voice or one whose owner has agreed.',
          'The guide says projects are stored locally and the application listens only on your own computer by default. Cloud speech, language and translation services receive the text, audio or voice sample you send to them, and may charge.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project’s statements; PromptQuorum has not inspected network traffic. This page is not legal advice.',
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
            App: '[ebook2audiobook](/power-local-llm/ebook2audiobook-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0 code; default voice models non-commercial',
            'Key difference': 'Focused on turning ebooks into audiobooks',
          },
          {
            App: '[pyVideoTrans](/power-local-llm/pyvideotrans-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Focused on translating and dubbing video',
          },
          {
            App: '[Voicebox](/power-local-llm/voicebox-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Focused on voice cloning and dictation, and also runs on Mac',
          },
        ],
        note: 'Choose ebook2audiobook for ebooks only, pyVideoTrans for video translation, Voicebox for a voice studio that runs on Mac. None was tested against Pandrator.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Pandrator run on a Mac?',
            a: 'The downloads and documentation cover Windows 10/11 and Linux desktop; no macOS build is offered.',
          },
          {
            q: 'Do I need a graphics card?',
            a: 'Not for every engine. The project describes Kokoro and Silero as CPU-friendly, while XTTS training benefits strongly from an NVIDIA GPU.',
          },
          {
            q: 'Does anything get uploaded?',
            a: 'Local engines keep processing on your machine according to the project. Cloud providers you enable receive the inputs you send them.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Pandrator is a broad, actively developed workspace for people who want to review each stage of an audiobook or dubbing job and choose their own engines. It suits Windows and Linux users who can spend time on setup. Skip it on macOS, and check the licence of every model before using its output commercially.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Pandrator website](https://pandrator.liniewicz.eu/en) — overview and downloads, read 25 December 2026',
          '[Pandrator on GitHub](https://github.com/lukaszliniewicz/Pandrator) — README, licence and releases',
          '[Release 0.20.7](https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7) — version and assets',
          '[Privacy and security guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md) — data flows and voice rights',
          '[Installation guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/getting-started/installation.md) — downloads and unsigned-launcher note',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[ebook2audiobook Review](/power-local-llm/ebook2audiobook-review) — ebooks to audiobooks on your own computer.',
          '[pyVideoTrans Review](/power-local-llm/pyvideotrans-review) — video translation and dubbing.',
          '[Voicebox Review](/power-local-llm/voicebox-review) — a local voice studio with cloning.',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Pandrator Review: Some Voice Models Are Non-Commercial',
      description: 'Pandrator review: local audiobooks, subtitles and voiceovers on Windows and Linux. The app is MIT, but XTTS and BreezeTTS 2 bar commercial use.',
      url: 'https://www.promptquorum.com/power-local-llm/pandrator-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Windows and Linux users who want to make audiobooks, subtitles or voiceovers with local speech models',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Pandrator',
        },
        {
          '@type': 'Thing',
          name: 'Text-to-speech',
        },
        {
          '@type': 'Thing',
          name: 'Dubbing',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/pandrator-review',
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
          name: 'Pandrator Review',
          item: 'https://www.promptquorum.com/power-local-llm/pandrator-review',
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
    title: 'Pandrator Review: Manche Stimmmodelle sind nicht kommerziell',
    seoTitle: 'Pandrator Review: Prüfen Sie die Lizenz jedes Modells',
    intro: 'Pandrator ist ein Open-Source-Arbeitsbereich, der unter Windows und Linux Bücher in Hörbücher und Aufnahmen in Untertitel oder Sprecherspuren verwandelt, bedient im Browser. Dieser Beitrag stützt sich auf README, Dokumentation, Website und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat Pandrator weder installiert noch getestet. Version 0.20.7 erschien am 25. Dezember 2026.',
    metaDescription: 'Pandrator Review: lokale Hörbücher, Untertitel und Voiceover für Windows und Linux. Die App ist MIT, XTTS und BreezeTTS 2 nur nicht kommerziell.',
    twitterDescription: 'Pandrator erstellt Hörbücher, Untertitel und Voiceover. Was lokal läuft, was in die Cloud geht und welche Modelle keine kommerzielle Nutzung erlauben.',
    audience: 'Windows- und Linux-Nutzer, die lokal Hörbücher, Untertitel oder Voiceover erstellen wollen und vorher Lizenz, Daten und Hardware kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pandrator Review',
    targetKeywords: [
      'pandrator review',
      'pandrator hörbuch',
      'pdf zu hörbuch lokal',
      'video lokal vertonen',
      'xtts kommerzielle nutzung',
      'pandrator voraussetzungen',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
      'Kokoro-82M',
      'XTTS v2',
      'BreezeTTS 2',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon RX 480',
      'CPU',
    ],
    leadAnswerBlock: '**Pandrator ist eine kostenlose App unter MIT-Lizenz für Windows und Linux, die Hörbücher, Untertitel und Voiceover mit Sprachmodellen auf dem eigenen Rechner oder mit angebundenen Cloud-Diensten erstellt.** **Die Lizenz der App gilt nicht für die Modelle: Laut Projekt sind einige nur nicht kommerziell nutzbar.**',
    quickAnswerTop: {
      de: {
        question: 'Darf ich Pandrator-Stimmen kommerziell nutzen?',
        answer: 'Das hängt vom Modell ab. Der Code von Pandrator steht unter MIT, laut Projekt ist XTTS v2 aber auf nicht kommerzielle Zwecke beschränkt, und Ausgaben von BreezeTTS 2 sind nur nicht kommerziell nutzbar. Prüfen Sie vor der Veröffentlichung jede Modelllizenz.',
        bullets: [
          'Windows 10/11 und Linux-Desktop auf x86-64; eine macOS-Version gibt es nicht.',
          'Cloud-Dienste für Sprache, Text und Übersetzung sind optional und erhalten, was Sie dafür auswählen.',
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
        label: 'Vor der Installation von Pandrator',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Pandrator?',
        anchor: 'what-is-pandrator',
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
        label: 'Was das Projekt beschreibt',
        anchor: 'key-features',
      },
      {
        label: 'Einwilligung, Lizenzen und Daten',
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
            text: 'Pandrator macht aus Dokumenten, Audio und Video Hörbücher, Untertitel und vertonte Videos, mit lokalen und Cloud-Modellen zur Wahl.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren ein kleines Verwaltungsprogramm, wählen die Sprach-Engines, öffnen Pandrator im Browser und prüfen jeden Schritt vor dem Export.',
          },
        ],
        items: [
          'Pflege: Version 0.20.7 stammt vom 25. Dezember 2026; ein Veraltet-Hinweis entfällt.',
          'Lizenz: MIT für Pandrator; Sprachmodelle und Anbieter haben eigene Bedingungen.',
          'Lokale Engines: unter anderem audio.cpp, Kokoro, Silero, XTTS v2 und Voxtral.',
          'Kosten: Die App ist kostenlos; Cloud-Anbieter können Nutzung berechnen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Pandrator nicht installiert oder ausgeführt und keine Stimme beurteilt. Angaben zum Funktionsumfang stammen vom Projekt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Pandrator',
        content: '**Prüfen Sie vorab Modelllizenz, Betriebssystem und den Weg Ihrer Daten.**',
        items: [
          'Keine macOS-Version: Downloads gibt es für Windows und Linux.',
          'Der Windows-Starter ist nicht signiert, Windows kann vor einem unbekannten Herausgeber warnen.',
          'Modelle werden separat geladen, eine einheitliche Angabe zu Speicher oder Platzbedarf haben wir auf den gelesenen Seiten nicht gefunden.',
          'Laut README ist der CUDA-Build für Linux nur nach bestem Bemühen gepflegt und nicht auf NVIDIA-Hardware geprüft.',
          'Laut Projekt stellt OpenAI die drei in Pandrator gelisteten Sprachmodelle von OpenAI am 6. Januar 2027 ein.',
        ],
        note: 'Quellen gelesen am 25. Dezember 2026. PromptQuorum hat keinen dieser Punkte nachgestellt.',
      },
      overview: {
        id: 'what-is-pandrator',
        title: 'Was ist Pandrator?',
        content: [
          '**Pandrator bietet drei Einstiege: Hörbücher, Untertitel und Voiceover.** Es importiert Dokumente wie PDF und EPUB oder Audio- und Videodateien, lässt Text und Timing korrigieren, erzeugt Sprache abschnittsweise und exportiert das Ergebnis.',
          'Außerdem erzeugt es Geräusche und Musik und bietet einen MCP-Server, über den ein KI-Assistent Korrektur und Übersetzung übernehmen kann. Läuft dieser Assistent in der Cloud, wird der bearbeitete Text dorthin gesendet.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Downloads liegen als Verwaltungsprogramm für Windows oder Linux in den GitHub Releases.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Windows',
            Angaben: '[PandratorManager-0.9.36-windows-x86_64.exe](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-windows-x86_64.exe)',
          },
          {
            Punkt: 'Linux',
            Angaben: '[PandratorManager-0.9.36-x86_64.AppImage](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-x86_64.AppImage)',
          },
          {
            Punkt: 'Website',
            Angaben: '[pandrator.liniewicz.eu](https://pandrator.liniewicz.eu/en)',
          },
          {
            Punkt: 'Datenschutzleitfaden',
            Angaben: '[privacy-and-security.md](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md)',
          },
          {
            Punkt: 'Quellcode',
            Angaben: '[github.com/lukaszliniewicz/Pandrator](https://github.com/lukaszliniewicz/Pandrator)',
          },
        ],
        note: 'Betrachtete Version: 0.20.7 mit Manager 0.9.36. Der Schnellstart der Website nannte beim Lesen noch Version 0.13.0, laden Sie also von GitHub. Calibre wird nur für einzelne Dokumentformate benötigt.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Die gelesenen Seiten nennen Plattformen und Rechenoptionen, aber keinen Mindestspeicher.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Laut Quellen': 'Windows 10 oder 11 und Linux-Desktop, x86-64',
          },
          {
            Punkt: 'Prozessor oder Grafikkarte',
            'Laut Quellen': 'CPU, Vulkan oder CUDA je nach Engine; Kokoro gilt als CPU-tauglich',
          },
          {
            Punkt: 'Arbeitsspeicher und Speicherplatz',
            'Laut Quellen': 'Keine einheitliche Mindestangabe gefunden; Modell-Downloads können groß sein',
          },
          {
            Punkt: 'Zusatzsoftware',
            'Laut Quellen': 'Docker, WSL und eine eigene Python-Installation sind nicht nötig',
          },
        ],
        note: 'Der Schnellstart empfiehlt Kokoro als leichten Einstieg; das Tempo hängt laut Projekt von Modell und Rechner ab.',
      },
      features: {
        id: 'key-features',
        title: 'Was das Projekt beschreibt',
        content: [
          '**Keine dieser Funktionen wurde von PromptQuorum getestet.**',
        ],
        items: [
          '**Hörbücher.** TXT, PDF, EPUB, DOCX oder MOBI importieren und M4B mit Kapiteln oder andere Audioformate exportieren.',
          '**Untertitel.** Mit Zeitstempeln und optionalen Sprecherkennungen transkribieren, dann korrigieren, übersetzen und neu takten.',
          '**Voiceover.** Sprache aus Untertiteln erzeugen und mit dem Originalvideo mischen.',
          '**Stimmen klonen und umwandeln.** Mehrere Modelle klonen aus einer Referenzaufnahme; RVC ist ein optionaler nachgelagerter Umwandlungsschritt.',
          '**HTTP und MCP.** Transkription und ganze Abläufe aus anderen Programmen oder KI-Assistenten automatisieren.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Einwilligung, Lizenzen und Daten',
        content: [
          '**Der Datenschutzleitfaden des Projekts sagt, eine technisch nutzbare Stimmprobe sei nicht automatisch erlaubt oder rechtmäßig.** Er verlangt, Zustimmung einzuholen und Persönlichkeitsrechte, Modellbedingungen und Urheberrecht zu achten, und stellt klar, dass Pandrator nicht beurteilt, ob Klonen, Vertonen oder Verbreiten rechtmäßig ist. Klonen Sie nur die eigene Stimme oder eine mit Zustimmung der betreffenden Person.',
          'Laut Leitfaden werden Projekte lokal gespeichert, und die Anwendung ist standardmäßig nur auf dem eigenen Rechner erreichbar. Cloud-Dienste erhalten Text, Audio oder Stimmprobe, die Sie ihnen senden, und können Kosten berechnen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts; PromptQuorum hat den Netzwerkverkehr nicht geprüft. Diese Seite ist keine Rechtsberatung.',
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
            App: '[ebook2audiobook](/de/power-local-llm/ebook2audiobook-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Code Apache-2.0; Standardstimmen nicht kommerziell',
            'Wichtigster Unterschied': 'Auf E-Books zu Hörbüchern ausgerichtet',
          },
          {
            App: '[pyVideoTrans](/de/power-local-llm/pyvideotrans-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            'Wichtigster Unterschied': 'Auf Übersetzung und Vertonung von Videos ausgerichtet',
          },
          {
            App: '[Voicebox](/de/power-local-llm/voicebox-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Auf Stimmklonen und Diktat ausgerichtet, läuft auch auf dem Mac',
          },
        ],
        note: 'ebook2audiobook für reine E-Books, pyVideoTrans für Videoübersetzung, Voicebox für ein Sprachstudio, das auf dem Mac läuft. Keines wurde gegen Pandrator getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Läuft Pandrator auf dem Mac?',
            a: 'Downloads und Dokumentation decken Windows 10/11 und Linux-Desktop ab; eine macOS-Version gibt es nicht.',
          },
          {
            q: 'Brauche ich eine Grafikkarte?',
            a: 'Nicht für jede Engine. Das Projekt beschreibt Kokoro und Silero als CPU-tauglich, das Training von XTTS profitiert dagegen stark von einer NVIDIA-GPU.',
          },
          {
            q: 'Wird etwas hochgeladen?',
            a: 'Lokale Engines rechnen laut Projekt auf Ihrem Rechner. Aktivierte Cloud-Anbieter erhalten, was Sie ihnen senden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Pandrator ist ein breit angelegter, aktiv entwickelter Arbeitsbereich für alle, die jeden Schritt eines Hörbuch- oder Vertonungsprojekts prüfen und Engines selbst wählen wollen. Er passt zu Windows- und Linux-Nutzern, die Zeit für die Einrichtung haben. Auf dem Mac kommt er nicht infrage, und vor kommerzieller Nutzung sollten Sie jede Modelllizenz prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Pandrator website](https://pandrator.liniewicz.eu/en) — Überblick und Downloads, gelesen am 25. Dezember 2026',
          '[Pandrator on GitHub](https://github.com/lukaszliniewicz/Pandrator) — README, Lizenz und Releases',
          '[Release 0.20.7](https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7) — Version und Dateien',
          '[Privacy and security guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md) — Datenflüsse und Stimmrechte',
          '[Installation guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/getting-started/installation.md) — Downloads und Hinweis zum unsignierten Starter',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[ebook2audiobook Review](/de/power-local-llm/ebook2audiobook-review) — E-Books auf dem eigenen Rechner zu Hörbüchern machen.',
          '[pyVideoTrans Review](/de/power-local-llm/pyvideotrans-review) — Videos übersetzen und vertonen.',
          '[Voicebox Review](/de/power-local-llm/voicebox-review) — lokales Sprachstudio mit Klonfunktion.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Pandrator: algunos modelos de voz son solo no comerciales',
    seoTitle: 'Reseña de Pandrator: revisa la licencia de cada modelo',
    intro: 'Pandrator es un espacio de trabajo de código abierto que convierte libros en audiolibros y grabaciones en subtítulos o locuciones en Windows y Linux, desde el navegador. Esta reseña se basa en el README, la documentación, la web y las versiones publicadas, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Pandrator. La versión 0.20.7 salió el 25 de diciembre de 2026.',
    metaDescription: 'Reseña de Pandrator: audiolibros, subtítulos y locuciones en local en Windows y Linux. La app es MIT, pero XTTS y BreezeTTS 2 no son comerciales.',
    twitterDescription: 'Pandrator crea audiolibros, subtítulos y locuciones. Qué funciona en local, qué va a la nube y qué modelos de voz excluyen el uso comercial.',
    audience: 'Usuarios de Windows y Linux que quieren crear audiolibros, subtítulos o locuciones en local y conocer antes licencias, datos y hardware.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Reseña de Pandrator',
    targetKeywords: [
      'pandrator reseña',
      'pandrator audiolibro',
      'pdf a audiolibro local',
      'doblaje de vídeo local',
      'xtts uso comercial',
      'pandrator requisitos',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
      'Kokoro-82M',
      'XTTS v2',
      'BreezeTTS 2',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon RX 480',
      'CPU',
    ],
    leadAnswerBlock: '**Pandrator es una aplicación gratuita con licencia MIT para Windows y Linux que crea audiolibros, subtítulos y locuciones con modelos de voz en tu equipo o con servicios en la nube que conectes.** **La licencia de la app no cubre los modelos: según el proyecto, algunos son solo para uso no comercial.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedo usar comercialmente las voces de Pandrator?',
        answer: 'Depende del modelo. El código de Pandrator es MIT, pero según el proyecto XTTS v2 está limitado a fines no comerciales y la salida de BreezeTTS 2 es para uso no comercial. Revisa cada licencia antes de publicar.',
        bullets: [
          'Windows 10/11 y Linux de escritorio en x86-64; no hay versión para macOS.',
          'Los servicios en la nube de voz, texto y traducción son opcionales y reciben lo que selecciones.',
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
        label: 'Antes de instalar Pandrator',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Pandrator?',
        anchor: 'what-is-pandrator',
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
        label: 'Lo que describe el proyecto',
        anchor: 'key-features',
      },
      {
        label: 'Consentimiento, licencias y datos',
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
            text: 'Pandrator convierte documentos, audio y vídeo en audiolibros, subtítulos y vídeos narrados con modelos locales o en la nube a elegir.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas un pequeño gestor, eliges los motores de voz, abres Pandrator en el navegador y revisas cada paso antes de exportar.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.20.7 es del 25 de diciembre de 2026; no corresponde aviso de abandono.',
          'Licencia: MIT para Pandrator; modelos y proveedores tienen sus propias condiciones.',
          'Motores locales: audio.cpp, Kokoro, Silero, XTTS v2 y Voxtral, entre otros.',
          'Coste: la app es gratuita; los proveedores en la nube pueden cobrar por el uso.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni ejecutado Pandrator ni ha valorado ninguna voz. Las capacidades descritas proceden del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Pandrator',
        content: '**Comprueba antes la licencia del modelo, tu sistema operativo y adónde van tus datos.**',
        items: [
          'Sin versión para macOS: las descargas son para Windows y Linux.',
          'El lanzador de Windows no está firmado y Windows puede avisar de un editor desconocido.',
          'Los modelos se descargan aparte y no encontramos una cifra única de memoria o disco en las páginas leídas.',
          'Según el README, la compilación CUDA para Linux es de mejor esfuerzo y no se ha verificado en hardware NVIDIA.',
          'Según el proyecto, OpenAI retirará el 6 de enero de 2027 los tres modelos de voz de OpenAI que figuran en Pandrator.',
        ],
        note: 'Fuentes leídas el 25 de diciembre de 2026. PromptQuorum no ha reproducido ninguno de estos puntos.',
      },
      overview: {
        id: 'what-is-pandrator',
        title: '¿Qué es Pandrator?',
        content: [
          '**Pandrator ofrece tres puntos de partida: audiolibros, subtítulos y locuciones.** Importa documentos como PDF y EPUB o archivos de audio y vídeo, permite corregir texto y tiempos, genera la voz por segmentos y exporta el resultado.',
          'También crea efectos de sonido y música e incluye un servidor MCP para que un asistente de IA corrija y traduzca. Si ese asistente funciona en la nube, el texto que procesa se envía allí.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Las descargas están en GitHub Releases como programa gestor para Windows o Linux.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'Windows',
            Detalles: '[PandratorManager-0.9.36-windows-x86_64.exe](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-windows-x86_64.exe)',
          },
          {
            Opción: 'Linux',
            Detalles: '[PandratorManager-0.9.36-x86_64.AppImage](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-x86_64.AppImage)',
          },
          {
            Opción: 'Sitio web',
            Detalles: '[pandrator.liniewicz.eu](https://pandrator.liniewicz.eu/en)',
          },
          {
            Opción: 'Guía de privacidad',
            Detalles: '[privacy-and-security.md](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[github.com/lukaszliniewicz/Pandrator](https://github.com/lukaszliniewicz/Pandrator)',
          },
        ],
        note: 'Versión analizada: 0.20.7 con Manager 0.9.36. La guía rápida de la web aún citaba la versión 0.13.0 al leerla, así que descarga desde GitHub. Calibre solo hace falta para algunos formatos.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Las páginas leídas indican plataformas y opciones de cálculo, no una memoria mínima.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'Windows 10 u 11 y Linux de escritorio, x86-64',
          },
          {
            Elemento: 'Procesador o gráfica',
            'Lo que dicen las fuentes': 'CPU, Vulkan o CUDA según el motor; Kokoro se describe como apto para CPU',
          },
          {
            Elemento: 'Memoria y disco',
            'Lo que dicen las fuentes': 'No hallamos un mínimo único en las páginas leídas; las descargas de modelos pueden ser grandes',
          },
          {
            Elemento: 'Software adicional',
            'Lo que dicen las fuentes': 'No requiere Docker, WSL ni instalar Python aparte',
          },
        ],
        note: 'La guía rápida propone Kokoro como primera opción ligera y señala que la velocidad depende del modelo y del equipo.',
      },
      features: {
        id: 'key-features',
        title: 'Lo que describe el proyecto',
        content: [
          '**PromptQuorum no ha probado ninguna de estas funciones.**',
        ],
        items: [
          '**Audiolibros.** Importa TXT, PDF, EPUB, DOCX o MOBI y exporta M4B con capítulos u otros formatos de audio.',
          '**Subtítulos.** Transcribe con marcas de tiempo e identificación opcional de hablantes; luego corrige, traduce y ajusta.',
          '**Locuciones.** Genera voz a partir de los subtítulos y la mezcla con el vídeo original.',
          '**Clonación y conversión.** Varios modelos clonan a partir de una grabación de referencia; RVC es una conversión posterior opcional.',
          '**HTTP y MCP.** Automatiza la transcripción y flujos completos desde otros programas o asistentes de IA.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Consentimiento, licencias y datos',
        content: [
          '**La guía de privacidad del proyecto dice que una muestra de voz técnicamente utilizable no está automáticamente consentida ni es lícita.** Pide obtener permiso y respetar los derechos de la personalidad, las condiciones de los modelos y los derechos de autor, y advierte que Pandrator no determina si tu clonación, doblaje o difusión es legal. Clona solo tu voz o la de alguien que haya dado su consentimiento.',
          'Según la guía, los proyectos se guardan en local y la aplicación escucha por defecto solo en tu equipo. Los servicios en la nube reciben el texto, audio o muestra que les envíes y pueden cobrar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto; PromptQuorum no ha inspeccionado el tráfico de red. Esta página no es asesoramiento jurídico.',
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
            App: '[ebook2audiobook](/es/power-local-llm/ebook2audiobook-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / código Apache-2.0; voces por defecto no comerciales',
            'Diferencia principal': 'Centrado en convertir libros electrónicos en audiolibros',
          },
          {
            App: '[pyVideoTrans](/es/power-local-llm/pyvideotrans-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia principal': 'Centrado en traducir y doblar vídeos',
          },
          {
            App: '[Voicebox](/es/power-local-llm/voicebox-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Centrado en clonación y dictado, también funciona en Mac',
          },
        ],
        note: 'ebook2audiobook si solo quieres libros electrónicos, pyVideoTrans para traducir vídeos, Voicebox si buscas un estudio de voz en Mac. Ninguno se ha probado frente a Pandrator.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Pandrator en Mac?',
            a: 'Las descargas y la documentación cubren Windows 10/11 y Linux de escritorio; no hay versión para macOS.',
          },
          {
            q: '¿Necesito una tarjeta gráfica?',
            a: 'No para todos los motores. El proyecto describe Kokoro y Silero como aptos para CPU, mientras que el entrenamiento de XTTS mejora mucho con una GPU NVIDIA.',
          },
          {
            q: '¿Se sube algo?',
            a: 'Según el proyecto, los motores locales procesan en tu equipo. Los proveedores en la nube que actives reciben lo que les envíes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Pandrator es un espacio de trabajo amplio y en desarrollo activo para quien quiere revisar cada fase de un audiolibro o doblaje y elegir sus motores. Encaja con usuarios de Windows y Linux dispuestos a dedicar tiempo a la instalación. Descártalo en macOS y revisa la licencia de cada modelo antes de cualquier uso comercial.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Pandrator website](https://pandrator.liniewicz.eu/en) — resumen y descargas, leídos el 25 de diciembre de 2026',
          '[Pandrator on GitHub](https://github.com/lukaszliniewicz/Pandrator) — README, licencia y versiones',
          '[Release 0.20.7](https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7) — versión y archivos',
          '[Privacy and security guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md) — flujos de datos y derechos de voz',
          '[Installation guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/getting-started/installation.md) — descargas y aviso sobre el lanzador sin firma',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de ebook2audiobook](/es/power-local-llm/ebook2audiobook-review) — de libro electrónico a audiolibro en tu equipo.',
          '[Reseña de pyVideoTrans](/es/power-local-llm/pyvideotrans-review) — traducción y doblaje de vídeo.',
          '[Reseña de Voicebox](/es/power-local-llm/voicebox-review) — estudio de voz local con clonación.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Pandrator : certains modèles vocaux sont non commerciaux',
    seoTitle: 'Avis Pandrator : vérifiez la licence de chaque modèle',
    intro: 'Pandrator est un espace de travail open source qui transforme des livres en livres audio et des enregistrements en sous-titres ou voix off sous Windows et Linux, dans le navigateur. Cet avis s’appuie sur le README, la documentation, le site et les versions publiées, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Pandrator. La version 0.20.7 est sortie le 25 décembre 2026.',
    metaDescription: 'Avis Pandrator : livres audio, sous-titres et voix off en local sous Windows et Linux. L’app est sous MIT, mais XTTS est réservé au non commercial.',
    twitterDescription: 'Pandrator crée livres audio, sous-titres et voix off. Ce qui tourne en local, ce qui part dans le cloud et quels modèles excluent l’usage commercial.',
    audience: 'Utilisateurs de Windows et Linux qui veulent créer en local des livres audio, sous-titres ou voix off et connaître d’abord licences, données et matériel.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avis Pandrator',
    targetKeywords: [
      'pandrator avis',
      'pandrator livre audio',
      'pdf en livre audio local',
      'doublage vidéo local',
      'xtts usage commercial',
      'pandrator configuration',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
      'Kokoro-82M',
      'XTTS v2',
      'BreezeTTS 2',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon RX 480',
      'CPU',
    ],
    leadAnswerBlock: '**Pandrator est une application gratuite sous licence MIT pour Windows et Linux, qui crée livres audio, sous-titres et voix off avec des modèles vocaux sur votre ordinateur ou avec des services cloud que vous connectez.** **La licence de l’application ne couvre pas les modèles : selon le projet, certains sont réservés à un usage non commercial.**',
    quickAnswerTop: {
      fr: {
        question: 'Puis-je exploiter commercialement les voix de Pandrator ?',
        answer: 'Cela dépend du modèle. Le code de Pandrator est sous MIT, mais selon le projet, XTTS v2 est limité à un usage non commercial et les productions de BreezeTTS 2 sont réservées au non commercial. Vérifiez chaque licence avant de publier.',
        bullets: [
          'Windows 10/11 et Linux de bureau en x86-64 ; aucune version macOS n’est proposée.',
          'Les services cloud de voix, de texte et de traduction sont facultatifs et reçoivent ce que vous sélectionnez.',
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
        label: 'Avant d’installer Pandrator',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Pandrator ?',
        anchor: 'what-is-pandrator',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Ce que décrit le projet',
        anchor: 'key-features',
      },
      {
        label: 'Consentement, licences et données',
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
            text: 'Pandrator transforme documents, audio et vidéo en livres audio, sous-titres et vidéos narrées, avec des modèles locaux ou cloud au choix.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez un petit gestionnaire, choisissez les moteurs vocaux, ouvrez Pandrator dans le navigateur et contrôlez chaque étape avant l’export.',
          },
        ],
        items: [
          'Maintenance : la version 0.20.7 date du 25 décembre 2026 ; aucun avertissement d’abandon ne s’applique.',
          'Licence : MIT pour Pandrator ; les modèles et fournisseurs ont leurs propres conditions.',
          'Moteurs locaux : audio.cpp, Kokoro, Silero, XTTS v2 et Voxtral, entre autres.',
          'Coût : l’application est gratuite ; les fournisseurs cloud peuvent facturer l’usage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé ni exécuté Pandrator et n’a jugé aucune voix. Les capacités décrites ici viennent du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Pandrator',
        content: '**Vérifiez d’abord la licence du modèle, votre système et le trajet de vos données.**',
        items: [
          'Pas de version macOS : les téléchargements visent Windows et Linux.',
          'Le lanceur Windows n’est pas signé ; Windows peut signaler un éditeur inconnu.',
          'Les modèles se téléchargent à part et nous n’avons trouvé aucun chiffre unique de mémoire ou de disque dans les pages lues.',
          'Selon le README, la version CUDA pour Linux est fournie au mieux et n’a pas été vérifiée sur du matériel NVIDIA.',
          'Selon le projet, OpenAI arrêtera le 6 janvier 2027 les trois modèles vocaux OpenAI listés dans Pandrator.',
        ],
        note: 'Sources lues le 25 décembre 2026. PromptQuorum n’a reproduit aucun de ces points.',
      },
      overview: {
        id: 'what-is-pandrator',
        title: 'Qu’est-ce que Pandrator ?',
        content: [
          '**Pandrator propose trois points de départ : livres audio, sous-titres et voix off.** Il importe des documents comme PDF et EPUB ou des fichiers audio et vidéo, permet de corriger texte et minutage, génère la voix par segments et exporte le résultat.',
          'Il crée aussi des bruitages et de la musique et fournit un serveur MCP pour qu’un assistant IA corrige et traduise. Si cet assistant tourne dans le cloud, le texte traité y est envoyé.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Les téléchargements sont sur GitHub Releases sous forme de gestionnaire pour Windows ou Linux.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'Windows',
            Détails: '[PandratorManager-0.9.36-windows-x86_64.exe](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-windows-x86_64.exe)',
          },
          {
            Option: 'Linux',
            Détails: '[PandratorManager-0.9.36-x86_64.AppImage](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-x86_64.AppImage)',
          },
          {
            Option: 'Site web',
            Détails: '[pandrator.liniewicz.eu](https://pandrator.liniewicz.eu/en)',
          },
          {
            Option: 'Guide de confidentialité',
            Détails: '[privacy-and-security.md](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md)',
          },
          {
            Option: 'Code source',
            Détails: '[github.com/lukaszliniewicz/Pandrator](https://github.com/lukaszliniewicz/Pandrator)',
          },
        ],
        note: 'Version étudiée : 0.20.7 avec Manager 0.9.36. Le démarrage rapide du site citait encore la version 0.13.0 à la lecture : téléchargez depuis GitHub. Calibre n’est nécessaire que pour certains formats.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Les pages lues indiquent les plateformes et les options de calcul, pas de mémoire minimale.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'Windows 10 ou 11 et Linux de bureau, x86-64',
          },
          {
            'Élément': 'Processeur ou carte graphique',
            'Ce que disent les sources': 'CPU, Vulkan ou CUDA selon le moteur ; Kokoro est décrit comme adapté au CPU',
          },
          {
            'Élément': 'Mémoire et disque',
            'Ce que disent les sources': 'Aucun minimum unique trouvé dans les pages lues ; les modèles peuvent être volumineux',
          },
          {
            'Élément': 'Logiciels en plus',
            'Ce que disent les sources': 'Ni Docker, ni WSL, ni installation Python séparée',
          },
        ],
        note: 'Le démarrage rapide conseille Kokoro pour commencer léger et précise que la vitesse dépend du modèle et de l’ordinateur.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que décrit le projet',
        content: [
          '**PromptQuorum n’a testé aucune de ces fonctions.**',
        ],
        items: [
          '**Livres audio.** Import de TXT, PDF, EPUB, DOCX ou MOBI et export en M4B chapitré ou autres formats audio.',
          '**Sous-titres.** Transcription horodatée avec locuteurs en option, puis correction, traduction et recalage.',
          '**Voix off.** Voix générée à partir des sous-titres et mixée avec la vidéo d’origine.',
          '**Clonage et conversion.** Plusieurs modèles clonent à partir d’un enregistrement de référence ; RVC est une conversion ultérieure facultative.',
          '**HTTP et MCP.** Automatisation de la transcription et de flux complets depuis d’autres programmes ou assistants IA.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Consentement, licences et données',
        content: [
          '**Selon le guide de confidentialité du projet, un échantillon vocal techniquement exploitable n’est pas automatiquement consenti ni licite.** Il demande d’obtenir l’autorisation et de respecter les droits de la personnalité, les conditions des modèles et le droit d’auteur, et précise que Pandrator ne détermine pas si votre clonage, doublage ou diffusion est licite. Ne clonez que votre voix ou celle d’une personne qui a donné son accord.',
          'D’après ce guide, les projets sont stockés en local et l’application n’écoute par défaut que sur votre ordinateur. Les services cloud reçoivent le texte, l’audio ou l’échantillon que vous leur envoyez et peuvent facturer.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet ; PromptQuorum n’a pas inspecté le trafic réseau. Cette page ne constitue pas un conseil juridique.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Appli',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Appli: '[ebook2audiobook](/fr/power-local-llm/ebook2audiobook-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / code Apache-2.0 ; voix par défaut non commerciales',
            'Différence principale': 'Centré sur la conversion de livres numériques en livres audio',
          },
          {
            Appli: '[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence principale': 'Centré sur la traduction et le doublage de vidéos',
          },
          {
            Appli: '[Voicebox](/fr/power-local-llm/voicebox-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Centré sur le clonage et la dictée, fonctionne aussi sur Mac',
          },
        ],
        note: 'ebook2audiobook pour les seuls livres numériques, pyVideoTrans pour traduire des vidéos, Voicebox pour un studio vocal sur Mac. Aucun n’a été testé face à Pandrator.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Pandrator fonctionne-t-il sur Mac ?',
            a: 'Les téléchargements et la documentation couvrent Windows 10/11 et Linux de bureau ; aucune version macOS n’est proposée.',
          },
          {
            q: 'Faut-il une carte graphique ?',
            a: 'Pas pour tous les moteurs. Le projet décrit Kokoro et Silero comme adaptés au CPU, tandis que l’entraînement de XTTS profite nettement d’un GPU NVIDIA.',
          },
          {
            q: 'Des données sont-elles envoyées ?',
            a: 'Selon le projet, les moteurs locaux calculent sur votre machine. Les fournisseurs cloud activés reçoivent ce que vous leur envoyez.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Pandrator est un espace de travail large et activement développé pour qui veut contrôler chaque étape d’un livre audio ou d’un doublage et choisir ses moteurs. Il convient aux utilisateurs de Windows et Linux prêts à consacrer du temps à l’installation. Passez votre chemin sur macOS, et vérifiez la licence de chaque modèle avant tout usage commercial.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Pandrator website](https://pandrator.liniewicz.eu/en) — présentation et téléchargements, lus le 25 décembre 2026',
          '[Pandrator on GitHub](https://github.com/lukaszliniewicz/Pandrator) — README, licence et versions',
          '[Release 0.20.7](https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7) — version et fichiers',
          '[Privacy and security guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md) — flux de données et droits sur les voix',
          '[Installation guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/getting-started/installation.md) — téléchargements et lanceur non signé',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis ebook2audiobook](/fr/power-local-llm/ebook2audiobook-review) — des livres numériques aux livres audio sur votre ordinateur.',
          '[Avis pyVideoTrans](/fr/power-local-llm/pyvideotrans-review) — traduction et doublage de vidéos.',
          '[Avis Voicebox](/fr/power-local-llm/voicebox-review) — studio vocal local avec clonage.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Pandratorレビュー: 一部の音声モデルは非商用限定',
    seoTitle: 'Pandratorレビュー: 音声モデルごとのライセンス確認が必要',
    intro: 'Pandratorは、WindowsとLinuxで本をオーディオブックに、録音を字幕や吹き替えにするオープンソースの作業環境で、ブラウザで操作します。本レビューは2026年12月25日に確認したREADME、ドキュメント、公式サイト、リリースに基づきます。PromptQuorumはPandratorをインストールも試用もしていません。バージョン0.20.7は2026年12月25日に公開されました。',
    metaDescription: 'Pandratorレビュー。WindowsとLinuxでオーディオブック、字幕、吹き替えをローカル生成。アプリはMITですが、XTTSなど一部の音声モデルは商用利用できません。',
    twitterDescription: 'Pandratorはオーディオブック、字幕、吹き替えを作るアプリです。何が端末内で動き、何がクラウドに送られ、どのモデルが商用不可かを整理します。',
    audience: 'ローカルでオーディオブックや字幕、吹き替えを作りたいWindows・Linuxユーザーで、先にライセンス、データ、ハードウェアを確認したい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pandrator レビュー',
    targetKeywords: [
      'pandrator レビュー',
      'pandrator オーディオブック',
      'pdf オーディオブック化 ローカル',
      '動画 吹き替え ローカル',
      'xtts 商用利用',
      'pandrator 必要環境',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
      'Kokoro-82M',
      'XTTS v2',
      'BreezeTTS 2',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon RX 480',
      'CPU',
    ],
    leadAnswerBlock: '**PandratorはWindowsとLinux向けの無料でMITライセンスのアプリで、自分のPC上の音声モデルや接続したクラウドサービスを使ってオーディオブック、字幕、吹き替えを作ります。** **アプリのライセンスはモデルには及びません。プロジェクトによると、一部のモデルは非商用利用限定です。**',
    quickAnswerTop: {
      ja: {
        question: 'Pandratorの音声は商用利用できますか？',
        answer: 'モデルによります。PandratorのコードはMITですが、プロジェクトによるとXTTS v2の利用は非商用目的に限られ、BreezeTTS 2の出力も非商用向けです。公開前に各モデルのライセンスを確認してください。',
        bullets: [
          'x86-64のWindows 10/11とLinuxデスクトップに対応し、macOS版はありません。',
          '音声、文章処理、翻訳のクラウドサービスは任意で、選んだ入力が送信されます。',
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
        label: 'Pandratorをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Pandratorとは',
        anchor: 'what-is-pandrator',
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
        label: 'プロジェクトが説明する機能',
        anchor: 'key-features',
      },
      {
        label: '同意、ライセンス、データ',
        anchor: 'privacy',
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
        label: '総評',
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
            text: 'Pandratorは、ローカルまたはクラウドのモデルを選び、文書、音声、動画からオーディオブック、字幕、ナレーション付き動画を作ります。',
          },
          {
            type: 'plain-terms',
            text: '小さな管理ツールを入れて音声エンジンを選び、ブラウザでPandratorを開いて、各工程を確認してから書き出します。',
          },
        ],
        items: [
          '保守状況: バージョン0.20.7は2026年12月25日公開で、更新停止の警告は不要です。',
          'ライセンス: PandratorはMIT。音声モデルと事業者には別の規約があります。',
          'ローカルエンジン: audio.cpp、Kokoro、Silero、XTTS v2、Voxtralなど。',
          '費用: アプリは無料。クラウド事業者は利用料がかかる場合があります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはPandratorをインストール・実行しておらず、音声の品質も評価していません。機能の説明はプロジェクトによるものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Pandratorをインストールする前に',
        content: '**始める前にモデルのライセンス、対応OS、データの送り先を確認してください。**',
        items: [
          'macOS版はなく、配布はWindowsとLinux向けです。',
          'Windows版ランチャーは未署名のため、不明な発行元の警告が出ることがあります。',
          'モデルは別途ダウンロードで、確認したページには、必要なメモリや容量の共通の目安は見当たりません。',
          'READMEによると、Linux向けCUDAビルドは最善努力の提供で、NVIDIA実機では未検証です。',
          'プロジェクトによると、Pandratorに掲載のOpenAI音声モデル3種はOpenAIが2027年1月6日に終了します。',
        ],
        note: '情報は2026年12月25日に確認しました。これらの点はPromptQuorumでは再現していません。',
      },
      overview: {
        id: 'what-is-pandrator',
        title: 'Pandratorとは',
        content: [
          '**Pandratorの入口はオーディオブック、字幕、吹き替えの3つです。** PDFやEPUBなどの文書、音声や動画を読み込み、本文とタイミングを直し、区切りごとに音声を生成して書き出します。',
          '効果音や音楽も作れるほか、AIアシスタントに校正や翻訳を任せるMCPサーバーもあります。そのアシスタントがクラウドで動く場合、処理する文章はそこに送られます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**WindowsまたはLinux用の管理ツールをGitHub Releasesから入手します。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'Windows',
            '内容': '[PandratorManager-0.9.36-windows-x86_64.exe](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-windows-x86_64.exe)',
          },
          {
            '項目': 'Linux',
            '内容': '[PandratorManager-0.9.36-x86_64.AppImage](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-x86_64.AppImage)',
          },
          {
            '項目': '公式サイト',
            '内容': '[pandrator.liniewicz.eu](https://pandrator.liniewicz.eu/en)',
          },
          {
            '項目': 'プライバシーの手引き',
            '内容': '[privacy-and-security.md](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[github.com/lukaszliniewicz/Pandrator](https://github.com/lukaszliniewicz/Pandrator)',
          },
        ],
        note: '確認したバージョンは0.20.7（Manager 0.9.36）です。確認時点でサイトのクイックスタートは0.13.0のままだったため、GitHubから入手してください。Calibreは一部の形式でのみ必要です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**確認したページには対応OSと計算方式の記載はありますが、最小メモリは見当たりません。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '出典の記載': 'x86-64のWindows 10/11とLinuxデスクトップ',
          },
          {
            '項目': 'CPU・GPU',
            '出典の記載': 'エンジンによりCPU、Vulkan、CUDA。KokoroはCPU向きと説明',
          },
          {
            '項目': 'メモリと容量',
            '出典の記載': '確認した範囲で共通の最小値はなし。モデルは大きい場合があります',
          },
          {
            '項目': '追加ソフト',
            '出典の記載': 'Docker、WSL、別途のPythonは不要',
          },
        ],
        note: 'クイックスタートは軽い最初の選択肢としてKokoroを挙げ、速度はモデルとPCに左右されるとしています。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが説明する機能',
        content: [
          '**以下の機能はPromptQuorumではテストしていません。**',
        ],
        items: [
          '**オーディオブック。** TXT、PDF、EPUB、DOCX、MOBIを読み込み、章付きM4Bなどで書き出します。',
          '**字幕。** タイムスタンプと任意の話者識別付きで文字起こしし、校正、翻訳、時間調整をします。',
          '**吹き替え。** 字幕から音声を生成し、元の動画と合成します。',
          '**声の複製と変換。** 複数のモデルが参照録音から声を複製し、RVCは任意の後処理の声質変換です。',
          '**HTTPとMCP。** 他のプログラムやAIアシスタントから文字起こしや一連の作業を自動化できます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '同意、ライセンス、データ',
        content: [
          '**プロジェクトのプライバシー手引きは、技術的に使える音声サンプルがそのまま同意済み・適法とは限らないとしています。** 許可を得て、人格権、モデルの規約、著作権を守るよう求め、複製、吹き替え、配布が適法かどうかはPandratorでは判断しないと明記しています。複製するのは自分の声か、本人の同意を得た声だけにしてください。',
          '手引きによると、プロジェクトは端末内に保存され、アプリは初期設定では自分のPCからのみ接続できます。クラウドサービスには送った文章、音声、サンプルが渡り、料金がかかる場合があります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクトの説明で、PromptQuorumは通信を検証していません。本ページは法的助言ではありません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[ebook2audiobook](/ja/power-local-llm/ebook2audiobook-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格・ライセンス': '無料 / コードはApache-2.0、既定の声は非商用',
            '主な違い': '電子書籍のオーディオブック化に特化',
          },
          {
            'アプリ': '[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格・ライセンス': '無料 / GPL-3.0',
            '主な違い': '動画の翻訳と吹き替えに特化',
          },
          {
            'アプリ': '[Voicebox](/ja/power-local-llm/voicebox-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格・ライセンス': '無料 / MIT',
            '主な違い': '声の複製と音声入力が中心で、Macでも動作',
          },
        ],
        note: '電子書籍だけならebook2audiobook、動画翻訳ならpyVideoTrans、Macで使う音声スタジオならVoicebox。いずれもPandratorとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'PandratorはMacで使えますか？',
            a: '配布物とドキュメントの対象はWindows 10/11とLinuxデスクトップで、macOS版はありません。',
          },
          {
            q: 'グラフィックボードは必要ですか？',
            a: 'すべてのエンジンで必要なわけではありません。KokoroとSileroはCPU向きと説明され、XTTSの学習はNVIDIA GPUで大きく楽になります。',
          },
          {
            q: '何かアップロードされますか？',
            a: 'プロジェクトによると、ローカルエンジンはPC内で処理します。有効にしたクラウド事業者には送った内容が渡ります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Pandratorは、オーディオブックや吹き替えの各工程を確認しながらエンジンを自分で選びたい人向けの、機能が広く開発も活発な作業環境です。設定に時間をかけられるWindows・Linuxユーザーに向きます。macOSでは使えません。商用利用の前にはモデルごとのライセンスを確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Pandrator website](https://pandrator.liniewicz.eu/en) — 概要とダウンロード、2026年12月25日確認',
          '[Pandrator on GitHub](https://github.com/lukaszliniewicz/Pandrator) — README、ライセンス、リリース',
          '[Release 0.20.7](https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7) — バージョンと配布ファイル',
          '[Privacy and security guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md) — データの流れと声の権利',
          '[Installation guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/getting-started/installation.md) — ダウンロードと未署名ランチャーの注意',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ebook2audiobookレビュー](/ja/power-local-llm/ebook2audiobook-review) — 自分のPCで電子書籍をオーディオブックに。',
          '[pyVideoTransレビュー](/ja/power-local-llm/pyvideotrans-review) — 動画の翻訳と吹き替え。',
          '[Voiceboxレビュー](/ja/power-local-llm/voicebox-review) — 複製に対応するローカル音声スタジオ。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Pandrator: alguns modelos de voz são só não comerciais',
    seoTitle: 'Análise do Pandrator: confira a licença de cada modelo',
    intro: 'O Pandrator é um espaço de trabalho de código aberto que transforma livros em audiolivros e gravações em legendas ou narrações no Windows e no Linux, pelo navegador. Esta análise se baseia no README, na documentação, no site e nas versões publicadas, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Pandrator. A versão 0.20.7 saiu em 25 de dezembro de 2026.',
    metaDescription: 'Análise do Pandrator: audiolivros, legendas e narração locais no Windows e Linux. O app é MIT, mas XTTS e BreezeTTS 2 não servem para uso comercial.',
    twitterDescription: 'O Pandrator cria audiolivros, legendas e narrações. O que roda localmente, o que vai para a nuvem e quais modelos de voz excluem uso comercial.',
    audience: 'Usuários de Windows e Linux que querem criar audiolivros, legendas ou narrações localmente e conhecer antes licenças, dados e hardware.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do Pandrator',
    targetKeywords: [
      'pandrator análise',
      'pandrator audiolivro',
      'pdf para audiolivro local',
      'dublagem de vídeo local',
      'xtts uso comercial',
      'pandrator requisitos',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
      'Kokoro-82M',
      'XTTS v2',
      'BreezeTTS 2',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon RX 480',
      'CPU',
    ],
    leadAnswerBlock: '**O Pandrator é um aplicativo gratuito com licença MIT para Windows e Linux que cria audiolivros, legendas e narrações com modelos de voz no seu computador ou com serviços de nuvem que você conectar.** **A licença do app não cobre os modelos: segundo o projeto, alguns são apenas para uso não comercial.**',
    quickAnswerTop: {
      pt: {
        question: 'Posso usar comercialmente as vozes do Pandrator?',
        answer: 'Depende do modelo. O código do Pandrator é MIT, mas, segundo o projeto, o XTTS v2 é restrito a fins não comerciais e a saída do BreezeTTS 2 é para uso não comercial. Confira cada licença antes de publicar.',
        bullets: [
          'Windows 10/11 e Linux para desktop em x86-64; não há versão para macOS.',
          'Serviços de nuvem para voz, texto e tradução são opcionais e recebem o que você selecionar.',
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
        label: 'Antes de instalar o Pandrator',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Pandrator?',
        anchor: 'what-is-pandrator',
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
        label: 'O que o projeto descreve',
        anchor: 'key-features',
      },
      {
        label: 'Consentimento, licenças e dados',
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
            text: 'O Pandrator transforma documentos, áudio e vídeo em audiolivros, legendas e vídeos narrados, com modelos locais ou na nuvem à escolha.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um pequeno gerenciador, escolhe os motores de voz, abre o Pandrator no navegador e revisa cada etapa antes de exportar.',
          },
        ],
        items: [
          'Manutenção: a versão 0.20.7 é de 25 de dezembro de 2026; não cabe aviso de abandono.',
          'Licença: MIT para o Pandrator; modelos e provedores têm seus próprios termos.',
          'Motores locais: audio.cpp, Kokoro, Silero, XTTS v2 e Voxtral, entre outros.',
          'Custo: o app é gratuito; provedores de nuvem podem cobrar pelo uso.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou nem executou o Pandrator e não avaliou nenhuma voz. As capacidades descritas vêm do projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Pandrator',
        content: '**Antes, confira a licença do modelo, o sistema operacional e para onde vão seus dados.**',
        items: [
          'Sem versão para macOS: os downloads são para Windows e Linux.',
          'O inicializador do Windows não é assinado e o Windows pode avisar sobre editor desconhecido.',
          'Os modelos são baixados à parte e não encontramos um número único de memória ou disco nas páginas lidas.',
          'Segundo o README, a compilação CUDA para Linux é de melhor esforço e não foi verificada em hardware NVIDIA.',
          'Segundo o projeto, a OpenAI desativará em 6 de janeiro de 2027 os três modelos de voz da OpenAI listados no Pandrator.',
        ],
        note: 'Fontes lidas em 25 de dezembro de 2026. O PromptQuorum não reproduziu nenhum desses pontos.',
      },
      overview: {
        id: 'what-is-pandrator',
        title: 'O que é o Pandrator?',
        content: [
          '**O Pandrator oferece três pontos de partida: audiolivros, legendas e narrações.** Ele importa documentos como PDF e EPUB ou arquivos de áudio e vídeo, permite corrigir texto e tempos, gera a fala em segmentos e exporta o resultado.',
          'Também cria efeitos sonoros e música e traz um servidor MCP para que um assistente de IA faça correção e tradução. Se esse assistente roda na nuvem, o texto processado é enviado para lá.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os downloads estão no GitHub Releases como um gerenciador para Windows ou Linux.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'Windows',
            Detalhes: '[PandratorManager-0.9.36-windows-x86_64.exe](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-windows-x86_64.exe)',
          },
          {
            Opção: 'Linux',
            Detalhes: '[PandratorManager-0.9.36-x86_64.AppImage](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-x86_64.AppImage)',
          },
          {
            Opção: 'Site',
            Detalhes: '[pandrator.liniewicz.eu](https://pandrator.liniewicz.eu/en)',
          },
          {
            Opção: 'Guia de privacidade',
            Detalhes: '[privacy-and-security.md](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[github.com/lukaszliniewicz/Pandrator](https://github.com/lukaszliniewicz/Pandrator)',
          },
        ],
        note: 'Versão analisada: 0.20.7 com Manager 0.9.36. O início rápido do site ainda citava a versão 0.13.0 na leitura, então baixe pelo GitHub. O Calibre só é necessário para alguns formatos.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**As páginas lidas informam plataformas e opções de processamento, não uma memória mínima.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'Windows 10 ou 11 e Linux para desktop, x86-64',
          },
          {
            Item: 'Processador ou placa de vídeo',
            'O que dizem as fontes': 'CPU, Vulkan ou CUDA conforme o motor; o Kokoro é descrito como adequado a CPU',
          },
          {
            Item: 'Memória e disco',
            'O que dizem as fontes': 'Nenhum mínimo único encontrado nas páginas lidas; os modelos podem ser grandes',
          },
          {
            Item: 'Software extra',
            'O que dizem as fontes': 'Não exige Docker, WSL nem instalação separada de Python',
          },
        ],
        note: 'O início rápido sugere o Kokoro como primeira opção leve e diz que a velocidade depende do modelo e do computador.',
      },
      features: {
        id: 'key-features',
        title: 'O que o projeto descreve',
        content: [
          '**O PromptQuorum não testou nenhum destes recursos.**',
        ],
        items: [
          '**Audiolivros.** Importa TXT, PDF, EPUB, DOCX ou MOBI e exporta M4B com capítulos ou outros formatos de áudio.',
          '**Legendas.** Transcreve com marcação de tempo e identificação opcional de falantes; depois corrige, traduz e sincroniza.',
          '**Narração.** Gera fala a partir das legendas e mistura com o vídeo original.',
          '**Clonagem e conversão.** Vários modelos clonam a partir de uma gravação de referência; o RVC é uma conversão posterior opcional.',
          '**HTTP e MCP.** Automatiza a transcrição e fluxos completos a partir de outros programas ou assistentes de IA.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Consentimento, licenças e dados',
        content: [
          '**O guia de privacidade do projeto diz que uma amostra de voz tecnicamente utilizável não é automaticamente consentida nem lícita.** Pede que você obtenha permissão e respeite direitos de personalidade, termos dos modelos e direitos autorais, e afirma que o Pandrator não determina se sua clonagem, dublagem ou distribuição é legal. Clone apenas a sua voz ou a de quem consentiu.',
          'Segundo o guia, os projetos ficam armazenados localmente e, por padrão, o aplicativo só atende no seu computador. Serviços de nuvem recebem o texto, áudio ou amostra que você enviar e podem cobrar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto; o PromptQuorum não inspecionou o tráfego de rede. Esta página não é aconselhamento jurídico.',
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
            App: '[ebook2audiobook](/pt/power-local-llm/ebook2audiobook-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / código Apache-2.0; vozes padrão não comerciais',
            'Principal diferença': 'Focado em transformar e-books em audiolivros',
          },
          {
            App: '[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Principal diferença': 'Focado em traduzir e dublar vídeos',
          },
          {
            App: '[Voicebox](/pt/power-local-llm/voicebox-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Focado em clonagem e ditado, também roda no Mac',
          },
        ],
        note: 'ebook2audiobook para quem só quer e-books, pyVideoTrans para traduzir vídeos, Voicebox para um estúdio de voz no Mac. Nenhum foi testado contra o Pandrator.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Pandrator roda no Mac?',
            a: 'Os downloads e a documentação cobrem Windows 10/11 e Linux para desktop; não há versão para macOS.',
          },
          {
            q: 'Preciso de placa de vídeo?',
            a: 'Não para todos os motores. O projeto descreve Kokoro e Silero como adequados a CPU, enquanto o treinamento do XTTS se beneficia muito de uma GPU NVIDIA.',
          },
          {
            q: 'Algo é enviado para fora?',
            a: 'Segundo o projeto, os motores locais processam na sua máquina. Provedores de nuvem ativados recebem o que você enviar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Pandrator é um espaço de trabalho amplo e em desenvolvimento ativo para quem quer revisar cada etapa de um audiolivro ou dublagem e escolher os próprios motores. Serve a usuários de Windows e Linux dispostos a dedicar tempo à instalação. Evite no macOS e confira a licença de cada modelo antes de qualquer uso comercial.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Pandrator website](https://pandrator.liniewicz.eu/en) — visão geral e downloads, lidos em 25 de dezembro de 2026',
          '[Pandrator on GitHub](https://github.com/lukaszliniewicz/Pandrator) — README, licença e versões',
          '[Release 0.20.7](https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7) — versão e arquivos',
          '[Privacy and security guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md) — fluxos de dados e direitos de voz',
          '[Installation guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/getting-started/installation.md) — downloads e aviso sobre o inicializador sem assinatura',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do ebook2audiobook](/pt/power-local-llm/ebook2audiobook-review) — de e-book a audiolivro no seu computador.',
          '[Análise do pyVideoTrans](/pt/power-local-llm/pyvideotrans-review) — tradução e dublagem de vídeo.',
          '[Análise do Voicebox](/pt/power-local-llm/voicebox-review) — estúdio de voz local com clonagem.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Pandrator 评测：部分语音模型仅限非商业用途',
    seoTitle: 'Pandrator 评测：每个语音模型都要核对许可证',
    intro: 'Pandrator 是一款开源工作台，可在 Windows 和 Linux 上通过浏览器把书做成有声书，把录音做成字幕或配音。本文依据 2026 年 12 月 25 日读取的 README、文档、官网和发布记录撰写；PromptQuorum 没有安装或测试过 Pandrator。0.20.7 版于 2026 年 12 月 25 日发布。',
    metaDescription: 'Pandrator 评测：在 Windows 和 Linux 上本地制作有声书、字幕和配音。应用采用 MIT 许可，但 XTTS 和 BreezeTTS 2 等语音模型不能用于商业用途，使用前请逐一核对。',
    twitterDescription: 'Pandrator 可制作有声书、字幕和配音。哪些在本地运行、哪些发往云端、哪些语音模型不能商用。',
    audience: '想在本地制作有声书、字幕或配音，并希望先了解许可、数据和硬件限制的 Windows 与 Linux 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pandrator 评测',
    targetKeywords: [
      'pandrator 评测',
      'pandrator 有声书',
      'PDF 转有声书 本地',
      '本地视频配音软件',
      'xtts 商用',
      'pandrator 配置要求',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
      'Kokoro-82M',
      'XTTS v2',
      'BreezeTTS 2',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon RX 480',
      'CPU',
    ],
    leadAnswerBlock: '**Pandrator 是一款免费、MIT 许可的 Windows 和 Linux 应用，可用本机的语音模型或您连接的云服务制作有声书、字幕和配音。** **应用的许可证并不涵盖模型：项目说明部分模型仅限非商业用途。**',
    quickAnswerTop: {
      zh: {
        question: 'Pandrator 生成的声音可以商用吗？',
        answer: '取决于模型。Pandrator 代码采用 MIT 许可，但项目说明 XTTS v2 仅限非商业用途，BreezeTTS 2 的输出也仅供非商业使用。发布前请核对每个模型的许可证。',
        bullets: [
          '支持 x86-64 的 Windows 10/11 和 Linux 桌面，没有 macOS 版本。',
          '语音、文字处理和翻译的云服务是可选的，会收到您选择发送的内容。',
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
        label: '安装 Pandrator 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Pandrator 是什么？',
        anchor: 'what-is-pandrator',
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
        label: '项目描述的功能',
        anchor: 'key-features',
      },
      {
        label: '同意、许可与数据',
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
            text: 'Pandrator 用可选的本地或云端模型，把文档、音频和视频做成有声书、字幕和配音视频。',
          },
          {
            type: 'plain-terms',
            text: '安装一个小型管理程序，选择语音引擎，在浏览器中打开 Pandrator，逐步检查后再导出。',
          },
        ],
        items: [
          '维护状态：0.20.7 版发布于 2026 年 12 月 25 日，无需停更提示。',
          '许可：Pandrator 为 MIT；语音模型和服务商另有条款。',
          '本地引擎：包括 audio.cpp、Kokoro、Silero、XTTS v2 和 Voxtral 等。',
          '费用：应用免费；云服务商可能按用量收费。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装或运行过 Pandrator，也没有评价任何声音。功能说明均来自项目方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Pandrator 之前',
        content: '**开始前请确认模型许可、操作系统和数据去向。**',
        items: [
          '没有 macOS 版本，下载包面向 Windows 和 Linux。',
          'Windows 启动器未签名，系统可能提示发布者未知。',
          '模型需另行下载，在读取的页面中未找到统一的内存或磁盘要求。',
          'README 称 Linux 的 CUDA 构建为尽力支持，尚未在 NVIDIA 硬件上验证。',
          '项目称 Pandrator 中列出的三个 OpenAI 语音模型将于 2027 年 1 月 6 日由 OpenAI 停用。',
        ],
        note: '资料读取于 2026 年 12 月 25 日。PromptQuorum 没有复现其中任何一点。',
      },
      overview: {
        id: 'what-is-pandrator',
        title: 'Pandrator 是什么？',
        content: [
          '**Pandrator 有三个入口：有声书、字幕和配音。** 它可导入 PDF、EPUB 等文档或音视频文件，让您校对文字和时间轴，分段生成语音并导出结果。',
          '它还能生成音效和音乐，并提供 MCP 服务器，让 AI 助手完成校对和翻译。如果该助手运行在云端，处理的文字会发送到那里。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**在 GitHub Releases 下载适用于 Windows 或 Linux 的管理程序。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'Windows',
            '说明': '[PandratorManager-0.9.36-windows-x86_64.exe](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-windows-x86_64.exe)',
          },
          {
            '项目': 'Linux',
            '说明': '[PandratorManager-0.9.36-x86_64.AppImage](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-x86_64.AppImage)',
          },
          {
            '项目': '官网',
            '说明': '[pandrator.liniewicz.eu](https://pandrator.liniewicz.eu/en)',
          },
          {
            '项目': '隐私指南',
            '说明': '[privacy-and-security.md](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md)',
          },
          {
            '项目': '源代码',
            '说明': '[github.com/lukaszliniewicz/Pandrator](https://github.com/lukaszliniewicz/Pandrator)',
          },
        ],
        note: '本文考察版本：0.20.7（Manager 0.9.36）。读取时官网快速入门仍写着 0.13.0，请从 GitHub 下载。仅部分文档格式需要 Calibre。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**读取的页面列出了平台和计算方式，但未见最低内存要求。**',
        ],
        columns: [
          '项目',
          '来源说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源说法': 'x86-64 的 Windows 10/11 和 Linux 桌面',
          },
          {
            '项目': '处理器或显卡',
            '来源说法': '视引擎使用 CPU、Vulkan 或 CUDA；Kokoro 被描述为适合 CPU',
          },
          {
            '项目': '内存和磁盘',
            '来源说法': '读取的页面中未见统一下限；模型下载可能较大',
          },
          {
            '项目': '额外软件',
            '来源说法': '无需 Docker、WSL 或单独安装 Python',
          },
        ],
        note: '快速入门建议先用轻量的 Kokoro，并说明速度取决于模型和电脑。',
      },
      features: {
        id: 'key-features',
        title: '项目描述的功能',
        content: [
          '**以下功能均未经 PromptQuorum 测试。**',
        ],
        items: [
          '**有声书。** 导入 TXT、PDF、EPUB、DOCX 或 MOBI，导出带章节的 M4B 等音频格式。',
          '**字幕。** 转写并带时间戳，可选说话人区分，之后校对、翻译和调整时间。',
          '**配音。** 根据字幕生成语音，并与原视频混合。',
          '**声音克隆与转换。** 多个模型可用参考录音克隆声音；RVC 是可选的后续声音转换步骤。',
          '**HTTP 与 MCP。** 可由其他程序或 AI 助手自动完成转写和完整流程。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '同意、许可与数据',
        content: [
          '**项目的隐私指南指出，技术上可用的声音样本并不当然经过同意或合法。** 指南要求取得许可，尊重人格权、模型条款和著作权，并说明 Pandrator 不判断您的克隆、配音或分发是否合法。请只克隆自己的声音，或已获本人同意的声音。',
          '指南称项目保存在本地，应用默认只在本机提供访问。云服务会收到您发送的文字、音频或声音样本，并可能收费。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目方说明，PromptQuorum 没有检查网络流量。本页不构成法律意见。',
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
          '价格/许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[ebook2audiobook](/zh/power-local-llm/ebook2audiobook-review)',
            '平台': 'Mac, Windows, Linux',
            '价格/许可证': '免费 / 代码 Apache-2.0，默认声音限非商用',
            '主要区别': '专注于把电子书做成有声书',
          },
          {
            '应用': '[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review)',
            '平台': 'Mac, Windows, Linux',
            '价格/许可证': '免费 / GPL-3.0',
            '主要区别': '专注于视频翻译和配音',
          },
          {
            '应用': '[Voicebox](/zh/power-local-llm/voicebox-review)',
            '平台': 'Mac, Windows, Linux',
            '价格/许可证': '免费 / MIT',
            '主要区别': '以声音克隆和听写为主，也支持 Mac',
          },
        ],
        note: '只做电子书可选 ebook2audiobook，翻译视频可选 pyVideoTrans，需要 Mac 上的语音工作室可选 Voicebox。三者均未与 Pandrator 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Pandrator 能在 Mac 上运行吗？',
            a: '下载包和文档覆盖 Windows 10/11 和 Linux 桌面，没有 macOS 版本。',
          },
          {
            q: '需要显卡吗？',
            a: '并非所有引擎都需要。项目称 Kokoro 和 Silero 适合 CPU，而 XTTS 训练用 NVIDIA 显卡会轻松很多。',
          },
          {
            q: '会上传内容吗？',
            a: '项目称本地引擎在您的电脑上处理。启用的云服务商会收到您发送的内容。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Pandrator 功能全面、开发活跃，适合想逐步检查有声书或配音流程、自行挑选引擎的人。它适合愿意花时间配置的 Windows 和 Linux 用户。macOS 用户请另选工具；商用之前请核对每个模型的许可证。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Pandrator website](https://pandrator.liniewicz.eu/en) — 概览与下载，读取于 2026 年 12 月 25 日',
          '[Pandrator on GitHub](https://github.com/lukaszliniewicz/Pandrator) — README、许可证与发布记录',
          '[Release 0.20.7](https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7) — 版本与下载文件',
          '[Privacy and security guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md) — 数据流向与声音权利',
          '[Installation guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/getting-started/installation.md) — 下载说明与未签名启动器提示',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[ebook2audiobook 评测](/zh/power-local-llm/ebook2audiobook-review) — 在自己电脑上把电子书做成有声书。',
          '[pyVideoTrans 评测](/zh/power-local-llm/pyvideotrans-review) — 视频翻译与配音。',
          '[Voicebox 评测](/zh/power-local-llm/voicebox-review) — 支持克隆的本地语音工作室。',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。',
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
    title: 'مراجعة Pandrator: بعض نماذج الصوت للاستخدام غير التجاري',
    seoTitle: 'مراجعة Pandrator: تحقق من ترخيص كل نموذج صوتي قبل النشر',
    intro: 'Pandrator بيئة عمل مفتوحة المصدر تحوّل الكتب إلى كتب صوتية والتسجيلات إلى ترجمات أو تعليق صوتي على Windows وLinux عبر المتصفح. تستند هذه المراجعة إلى ملف README والتوثيق والموقع والإصدارات التي قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum البرنامج ولم يختبره. صدر الإصدار 0.20.7 في 25 ديسمبر 2026.',
    metaDescription: 'مراجعة Pandrator: كتب صوتية وترجمات وتعليق صوتي محليًا على Windows وLinux. التطبيق برخصة MIT لكن XTTS وBreezeTTS 2 للاستخدام غير التجاري.',
    twitterDescription: 'يصنع Pandrator الكتب الصوتية والترجمات والتعليق الصوتي. ما يعمل محليًا وما يُرسل إلى السحابة وأي النماذج تمنع الاستخدام التجاري.',
    audience: 'مستخدمو Windows وLinux الذين يريدون إنتاج كتب صوتية أو ترجمات أو تعليق صوتي محليًا ومعرفة التراخيص والبيانات والعتاد أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Pandrator',
    targetKeywords: [
      'مراجعة pandrator',
      'pandrator كتاب صوتي',
      'تحويل pdf إلى كتاب صوتي محليًا',
      'دبلجة الفيديو محليًا',
      'xtts الاستخدام التجاري',
      'متطلبات pandrator',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
      'Kokoro-82M',
      'XTTS v2',
      'BreezeTTS 2',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon RX 480',
      'CPU',
    ],
    leadAnswerBlock: '**Pandrator تطبيق مجاني برخصة MIT لنظامي Windows وLinux ينتج الكتب الصوتية والترجمات والتعليق الصوتي بنماذج صوت على حاسوبك أو بخدمات سحابية تربطها به.** **رخصة التطبيق لا تشمل النماذج: يذكر المشروع أن بعضها للاستخدام غير التجاري فقط.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنني استخدام أصوات Pandrator تجاريًا؟',
        answer: 'يتوقف ذلك على النموذج. شيفرة Pandrator برخصة MIT، لكن المشروع يذكر أن استخدام XTTS v2 مقصور على الأغراض غير التجارية وأن مخرجات BreezeTTS 2 للاستخدام غير التجاري. تحقق من رخصة كل نموذج قبل النشر.',
        bullets: [
          'Windows 10/11 وLinux لسطح المكتب بمعمارية x86-64، ولا يوجد إصدار لنظام macOS.',
          'خدمات الصوت والنص والترجمة السحابية اختيارية وتستقبل ما تختار إرساله.',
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
        label: 'قبل تثبيت Pandrator',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Pandrator؟',
        anchor: 'what-is-pandrator',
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
        label: 'ما يصفه المشروع',
        anchor: 'key-features',
      },
      {
        label: 'الموافقة والتراخيص والبيانات',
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
            text: 'يحوّل Pandrator المستندات والصوت والفيديو إلى كتب صوتية وترجمات ومقاطع بتعليق صوتي بنماذج محلية أو سحابية تختارها.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت برنامج إدارة صغيرًا وتختار محركات الصوت وتفتح Pandrator في المتصفح وتراجع كل خطوة قبل التصدير.',
          },
        ],
        items: [
          'الصيانة: الإصدار 0.20.7 بتاريخ 25 ديسمبر 2026، ولا حاجة إلى تحذير بتوقف المشروع.',
          'الرخصة: MIT لتطبيق Pandrator، وللنماذج ومزودي الخدمة شروطهم الخاصة.',
          'المحركات المحلية: منها audio.cpp وKokoro وSilero وXTTS v2 وVoxtral.',
          'التكلفة: التطبيق مجاني، وقد يتقاضى المزودون السحابيون رسومًا على الاستخدام.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum تطبيق Pandrator ولم يشغّله ولم يقيّم أي صوت. ما ورد عن القدرات مصدره المشروع.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Pandrator',
        content: '**تحقق قبل البدء من رخصة النموذج ونظام التشغيل ووجهة بياناتك.**',
        items: [
          'لا إصدار لنظام macOS؛ التنزيلات لنظامي Windows وLinux.',
          'مشغّل Windows غير موقّع، وقد يظهر تحذير بأن الناشر غير معروف.',
          'تُنزَّل النماذج منفصلة، ولم نجد في الصفحات المقروءة رقمًا موحدًا للذاكرة أو مساحة القرص.',
          'بحسب README، نسخة CUDA على Linux مدعومة بأفضل جهد ولم تُتحقق على عتاد NVIDIA.',
          'يذكر المشروع أن OpenAI ستوقف في 6 يناير 2027 نماذج الصوت الثلاثة التابعة لها والمدرجة في Pandrator.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026. لم يُعد PromptQuorum إنتاج أي من هذه النقاط.',
      },
      overview: {
        id: 'what-is-pandrator',
        title: 'ما هو Pandrator؟',
        content: [
          '**يقدم Pandrator ثلاثة مداخل: الكتب الصوتية والترجمات والتعليق الصوتي.** يستورد مستندات مثل PDF وEPUB أو ملفات صوت وفيديو، ويتيح تصحيح النص والتوقيت، ويولّد الكلام على مقاطع ثم يصدّر النتيجة.',
          'كما يولّد مؤثرات صوتية وموسيقى، ويوفر خادم MCP ليتولى مساعد ذكاء اصطناعي التصحيح والترجمة. وإذا كان هذا المساعد يعمل في السحابة فإن النص الذي يعالجه يُرسل إليها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**التنزيلات على GitHub Releases في صورة برنامج إدارة لنظام Windows أو Linux.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'Windows',
            'التفاصيل': '[PandratorManager-0.9.36-windows-x86_64.exe](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-windows-x86_64.exe)',
          },
          {
            'الخيار': 'Linux',
            'التفاصيل': '[PandratorManager-0.9.36-x86_64.AppImage](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-x86_64.AppImage)',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[pandrator.liniewicz.eu](https://pandrator.liniewicz.eu/en)',
          },
          {
            'الخيار': 'دليل الخصوصية',
            'التفاصيل': '[privacy-and-security.md](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[github.com/lukaszliniewicz/Pandrator](https://github.com/lukaszliniewicz/Pandrator)',
          },
        ],
        note: 'الإصدار المدروس: 0.20.7 مع Manager 0.9.36. كان دليل البدء السريع في الموقع يذكر الإصدار 0.13.0 وقت القراءة، لذا نزّل من GitHub. لا يلزم Calibre إلا لبعض الصيغ.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تذكر الصفحات المقروءة المنصات وخيارات الحوسبة دون حد أدنى للذاكرة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Windows 10 أو 11 وLinux لسطح المكتب، x86-64',
          },
          {
            'البند': 'المعالج أو بطاقة الرسوم',
            'ما تقوله المصادر': 'CPU أو Vulkan أو CUDA بحسب المحرك؛ ويوصف Kokoro بأنه مناسب للمعالج',
          },
          {
            'البند': 'الذاكرة والقرص',
            'ما تقوله المصادر': 'لم نجد حدًا أدنى موحدًا في الصفحات المقروءة؛ قد تكون تنزيلات النماذج كبيرة',
          },
          {
            'البند': 'برامج إضافية',
            'ما تقوله المصادر': 'لا حاجة إلى Docker أو WSL أو تثبيت Python منفصل',
          },
        ],
        note: 'يقترح دليل البدء السريع Kokoro خيارًا أول خفيفًا، ويذكر أن السرعة تعتمد على النموذج والحاسوب.',
      },
      features: {
        id: 'key-features',
        title: 'ما يصفه المشروع',
        content: [
          '**لم يختبر PromptQuorum أيًا من هذه الميزات.**',
        ],
        items: [
          '**الكتب الصوتية.** استيراد TXT وPDF وEPUB وDOCX وMOBI والتصدير إلى M4B بفصول أو صيغ صوتية أخرى.',
          '**الترجمات.** تفريغ بطوابع زمنية مع تمييز اختياري للمتحدثين، ثم تصحيح وترجمة وإعادة توقيت.',
          '**التعليق الصوتي.** توليد الكلام من الترجمات ومزجه بالفيديو الأصلي.',
          '**استنساخ الصوت وتحويله.** عدة نماذج تستنسخ من تسجيل مرجعي، وRVC خطوة تحويل لاحقة اختيارية.',
          '**HTTP وMCP.** أتمتة التفريغ وسير العمل كاملًا من برامج أخرى أو مساعدي ذكاء اصطناعي.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الموافقة والتراخيص والبيانات',
        content: [
          '**يذكر دليل الخصوصية في المشروع أن عينة الصوت القابلة للاستخدام تقنيًا ليست مأذونًا بها أو قانونية تلقائيًا.** ويطلب الحصول على الإذن واحترام الحقوق الشخصية وشروط النماذج وحقوق المؤلف، ويبيّن أن Pandrator لا يقرر ما إذا كان الاستنساخ أو الدبلجة أو التوزيع قانونيًا. لا تستنسخ إلا صوتك أو صوت من وافق على ذلك.',
          'ووفق الدليل تُحفظ المشاريع محليًا ولا يستقبل التطبيق الاتصالات افتراضيًا إلا من حاسوبك. تتلقى الخدمات السحابية النص أو الصوت أو العينة التي ترسلها إليها وقد تتقاضى رسومًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المشروع، ولم يفحص PromptQuorum حركة الشبكة. وهذه الصفحة ليست استشارة قانونية.',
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
            'التطبيق': '[ebook2audiobook](/ar/power-local-llm/ebook2audiobook-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / الشيفرة Apache-2.0 والأصوات الافتراضية غير تجارية',
            'الفرق الأساسي': 'يركز على تحويل الكتب الإلكترونية إلى كتب صوتية',
          },
          {
            'التطبيق': '[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الأساسي': 'يركز على ترجمة الفيديو ودبلجته',
          },
          {
            'التطبيق': '[Voicebox](/ar/power-local-llm/voicebox-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'يركز على استنساخ الصوت والإملاء ويعمل على Mac أيضًا',
          },
        ],
        note: 'اختر ebook2audiobook للكتب الإلكترونية فقط، وpyVideoTrans لترجمة الفيديو، وVoicebox لاستوديو صوت يعمل على Mac. لم يُختبر أي منها مقابل Pandrator.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Pandrator على Mac؟',
            a: 'التنزيلات والتوثيق تشمل Windows 10/11 وLinux لسطح المكتب، ولا يوجد إصدار لنظام macOS.',
          },
          {
            q: 'هل أحتاج إلى بطاقة رسوم؟',
            a: 'ليس لكل المحركات. يصف المشروع Kokoro وSilero بأنهما مناسبان للمعالج، بينما يستفيد تدريب XTTS كثيرًا من بطاقة NVIDIA.',
          },
          {
            q: 'هل يُرفع شيء؟',
            a: 'بحسب المشروع تعالج المحركات المحلية على جهازك. أما المزودون السحابيون الذين تفعّلهم فيتلقون ما ترسله إليهم.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Pandrator بيئة عمل واسعة ونشطة التطوير لمن يريد مراجعة كل مرحلة من إنتاج كتاب صوتي أو دبلجة واختيار محركاته بنفسه. يناسب مستخدمي Windows وLinux المستعدين لقضاء وقت في الإعداد. لا يصلح لنظام macOS، وتحقق من رخصة كل نموذج قبل أي استخدام تجاري.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Pandrator website](https://pandrator.liniewicz.eu/en) — نظرة عامة وتنزيلات، قُرئت في 25 ديسمبر 2026',
          '[Pandrator on GitHub](https://github.com/lukaszliniewicz/Pandrator) — ملف README والرخصة والإصدارات',
          '[Release 0.20.7](https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7) — الإصدار وملفاته',
          '[Privacy and security guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md) — تدفق البيانات وحقوق الصوت',
          '[Installation guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/getting-started/installation.md) — التنزيلات وملاحظة المشغّل غير الموقّع',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة ebook2audiobook](/ar/power-local-llm/ebook2audiobook-review) — من الكتاب الإلكتروني إلى الصوتي على حاسوبك.',
          '[مراجعة pyVideoTrans](/ar/power-local-llm/pyvideotrans-review) — ترجمة الفيديو ودبلجته.',
          '[مراجعة Voicebox](/ar/power-local-llm/voicebox-review) — استوديو صوت محلي مع الاستنساخ.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Pandrator 리뷰: 일부 음성 모델은 비상업용입니다',
    seoTitle: 'Pandrator 리뷰: 음성 모델마다 라이선스 확인',
    intro: 'Pandrator는 Windows와 Linux에서 책을 오디오북으로, 녹음을 자막이나 더빙으로 만드는 오픈 소스 작업 환경이며 브라우저에서 사용합니다. 이 리뷰는 2026년 12월 25일에 확인한 README, 문서, 웹사이트, 릴리스를 바탕으로 합니다. PromptQuorum은 Pandrator를 설치하거나 시험하지 않았습니다. 0.20.7 버전은 2026년 12월 25일에 출시되었습니다.',
    metaDescription: 'Pandrator 리뷰: Windows와 Linux에서 오디오북, 자막, 더빙을 로컬로 제작합니다. 앱은 MIT지만 XTTS와 BreezeTTS 2는 비상업용입니다.',
    twitterDescription: 'Pandrator는 오디오북, 자막, 더빙을 만듭니다. 로컬에서 도는 것, 클라우드로 가는 것, 상업적 이용이 불가한 음성 모델을 정리했습니다.',
    audience: '로컬에서 오디오북, 자막, 더빙을 만들고 싶고 라이선스, 데이터, 하드웨어 제한을 먼저 확인하려는 Windows·Linux 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pandrator 리뷰',
    targetKeywords: [
      'pandrator 리뷰',
      'pandrator 오디오북',
      'pdf 오디오북 변환 로컬',
      '로컬 영상 더빙',
      'xtts 상업적 이용',
      'pandrator 요구 사양',
    ],
    current_models_mentioned: [
      'Qwen3-TTS',
      'Kokoro-82M',
      'XTTS v2',
      'BreezeTTS 2',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon RX 480',
      'CPU',
    ],
    leadAnswerBlock: '**Pandrator는 Windows와 Linux용 무료 MIT 라이선스 앱으로, 내 컴퓨터의 음성 모델이나 연결한 클라우드 서비스로 오디오북, 자막, 더빙을 만듭니다.** **앱의 라이선스는 모델에 적용되지 않습니다. 프로젝트에 따르면 일부 모델은 비상업용입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Pandrator의 음성을 상업적으로 써도 됩니까?',
        answer: '모델에 따라 다릅니다. Pandrator 코드는 MIT지만, 프로젝트에 따르면 XTTS v2는 비상업 목적으로 제한되고 BreezeTTS 2의 출력도 비상업용입니다. 공개하기 전에 모델별 라이선스를 확인하세요.',
        bullets: [
          'x86-64의 Windows 10/11과 Linux 데스크톱을 지원하며 macOS 버전은 없습니다.',
          '음성, 텍스트 처리, 번역 클라우드 서비스는 선택 사항이며 선택한 입력을 전달받습니다.',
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
        label: 'Pandrator 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Pandrator란?',
        anchor: 'what-is-pandrator',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사양',
        anchor: 'requirements',
      },
      {
        label: '프로젝트가 설명하는 기능',
        anchor: 'key-features',
      },
      {
        label: '동의, 라이선스, 데이터',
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
            text: 'Pandrator는 로컬 또는 클라우드 모델을 골라 문서, 음성, 영상으로 오디오북, 자막, 더빙 영상을 만듭니다.',
          },
          {
            type: 'plain-terms',
            text: '작은 관리 프로그램을 설치하고 음성 엔진을 고른 뒤 브라우저에서 Pandrator를 열어 단계마다 확인하고 내보냅니다.',
          },
        ],
        items: [
          '유지 관리: 0.20.7 버전은 2026년 12월 25일 출시로, 방치 경고가 필요 없습니다.',
          '라이선스: Pandrator는 MIT이며 음성 모델과 서비스 업체는 별도 약관이 있습니다.',
          '로컬 엔진: audio.cpp, Kokoro, Silero, XTTS v2, Voxtral 등.',
          '비용: 앱은 무료이며 클라우드 업체는 사용료를 받을 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Pandrator를 설치하거나 실행하지 않았고 음성 품질도 평가하지 않았습니다. 기능 설명은 프로젝트의 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Pandrator 설치 전 확인 사항',
        content: '**시작하기 전에 모델 라이선스, 운영체제, 데이터가 가는 곳을 확인하세요.**',
        items: [
          'macOS 버전이 없으며 다운로드는 Windows와 Linux용입니다.',
          'Windows 실행기는 서명되지 않아 알 수 없는 게시자 경고가 나올 수 있습니다.',
          '모델은 따로 내려받으며 확인한 페이지에서는 공통 메모리·디스크 요구량을 찾지 못했습니다.',
          'README에 따르면 Linux CUDA 빌드는 가능한 범위의 지원이며 NVIDIA 하드웨어에서 검증되지 않았습니다.',
          '프로젝트에 따르면 Pandrator에 있는 OpenAI 음성 모델 3종은 OpenAI가 2027년 1월 6일에 종료합니다.',
        ],
        note: '자료는 2026년 12월 25일에 확인했습니다. PromptQuorum은 이 항목들을 재현하지 않았습니다.',
      },
      overview: {
        id: 'what-is-pandrator',
        title: 'Pandrator란?',
        content: [
          '**Pandrator는 오디오북, 자막, 더빙 세 가지로 시작합니다.** PDF, EPUB 같은 문서나 음성·영상 파일을 가져와 글과 타이밍을 고치고, 구간별로 음성을 만든 뒤 내보냅니다.',
          '효과음과 음악도 만들 수 있고, AI 어시스턴트가 교정과 번역을 맡도록 MCP 서버를 제공합니다. 그 어시스턴트가 클라우드에서 작동하면 처리하는 글이 그곳으로 전송됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Windows 또는 Linux용 관리 프로그램을 GitHub Releases에서 받습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'Windows',
            '내용': '[PandratorManager-0.9.36-windows-x86_64.exe](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-windows-x86_64.exe)',
          },
          {
            '항목': 'Linux',
            '내용': '[PandratorManager-0.9.36-x86_64.AppImage](https://github.com/lukaszliniewicz/Pandrator/releases/download/v.0.20.7/PandratorManager-0.9.36-x86_64.AppImage)',
          },
          {
            '항목': '웹사이트',
            '내용': '[pandrator.liniewicz.eu](https://pandrator.liniewicz.eu/en)',
          },
          {
            '항목': '개인정보 안내서',
            '내용': '[privacy-and-security.md](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md)',
          },
          {
            '항목': '소스 코드',
            '내용': '[github.com/lukaszliniewicz/Pandrator](https://github.com/lukaszliniewicz/Pandrator)',
          },
        ],
        note: '확인한 버전: 0.20.7(Manager 0.9.36). 확인 당시 웹사이트 빠른 시작에는 0.13.0이 적혀 있었으므로 GitHub에서 받으세요. Calibre는 일부 문서 형식에만 필요합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: [
          '**확인한 페이지에는 지원 플랫폼과 연산 방식은 있지만 최소 메모리는 없습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'x86-64의 Windows 10/11 및 Linux 데스크톱',
          },
          {
            '항목': '프로세서 또는 그래픽카드',
            '출처의 설명': '엔진에 따라 CPU, Vulkan, CUDA. Kokoro는 CPU에 적합하다고 설명',
          },
          {
            '항목': '메모리와 디스크',
            '출처의 설명': '확인한 범위에서 공통 최소치 없음. 모델 다운로드는 클 수 있음',
          },
          {
            '항목': '추가 소프트웨어',
            '출처의 설명': 'Docker, WSL, 별도 Python 설치 불필요',
          },
        ],
        note: '빠른 시작은 가벼운 첫 선택으로 Kokoro를 권하며, 속도는 모델과 컴퓨터에 따라 다르다고 안내합니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 설명하는 기능',
        content: [
          '**아래 기능은 PromptQuorum이 테스트하지 않았습니다.**',
        ],
        items: [
          '**오디오북.** TXT, PDF, EPUB, DOCX, MOBI를 가져와 챕터가 있는 M4B 등으로 내보냅니다.',
          '**자막.** 타임스탬프와 선택적 화자 구분으로 전사한 뒤 교정, 번역, 시간 조정을 합니다.',
          '**더빙.** 자막에서 음성을 만들어 원본 영상과 섞습니다.',
          '**음성 복제와 변환.** 여러 모델이 참조 녹음으로 복제하며, RVC는 선택적인 후속 변환 단계입니다.',
          '**HTTP와 MCP.** 다른 프로그램이나 AI 어시스턴트에서 전사와 전체 작업을 자동화합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '동의, 라이선스, 데이터',
        content: [
          '**프로젝트의 개인정보 안내서는 기술적으로 쓸 수 있는 음성 샘플이 곧 동의를 받았거나 합법인 것은 아니라고 밝힙니다.** 허락을 받고 인격권, 모델 약관, 저작권을 지키라고 요청하며, 복제·더빙·배포의 합법 여부는 Pandrator가 판단하지 않는다고 명시합니다. 본인 목소리나 당사자가 동의한 목소리만 복제하세요.',
          '안내서에 따르면 프로젝트는 로컬에 저장되고, 앱은 기본적으로 내 컴퓨터에서만 접속을 받습니다. 클라우드 서비스는 보낸 글, 음성, 샘플을 전달받으며 요금이 발생할 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트의 설명이며 PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 이 페이지는 법률 자문이 아닙니다.',
          },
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
            '앱': '[ebook2audiobook](/ko/power-local-llm/ebook2audiobook-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 코드는 Apache-2.0, 기본 음성은 비상업용',
            '주요 차이': '전자책을 오디오북으로 만드는 데 집중',
          },
          {
            '앱': '[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '주요 차이': '영상 번역과 더빙에 집중',
          },
          {
            '앱': '[Voicebox](/ko/power-local-llm/voicebox-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '음성 복제와 받아쓰기 중심이며 Mac에서도 작동',
          },
        ],
        note: '전자책만 필요하면 ebook2audiobook, 영상 번역은 pyVideoTrans, Mac에서 쓰는 음성 스튜디오는 Voicebox를 고르세요. Pandrator와 비교 시험한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Mac에서 작동합니까?',
            a: '다운로드와 문서는 Windows 10/11과 Linux 데스크톱을 다루며 macOS 버전은 없습니다.',
          },
          {
            q: '그래픽카드가 필요합니까?',
            a: '모든 엔진에 필요하지는 않습니다. Kokoro와 Silero는 CPU에 적합하다고 설명되며, XTTS 학습은 NVIDIA GPU가 있으면 훨씬 유리합니다.',
          },
          {
            q: '업로드되는 것이 있습니까?',
            a: '프로젝트에 따르면 로컬 엔진은 내 컴퓨터에서 처리합니다. 켜 둔 클라우드 업체는 보낸 내용을 전달받습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Pandrator는 오디오북이나 더빙의 단계마다 확인하고 엔진을 직접 고르려는 사람에게 맞는, 기능 범위가 넓고 개발이 활발한 작업 환경입니다. 설정에 시간을 들일 수 있는 Windows·Linux 사용자에게 적합합니다. macOS에서는 쓸 수 없고, 상업적 이용 전에는 모델별 라이선스를 확인하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Pandrator website](https://pandrator.liniewicz.eu/en) — 개요와 다운로드, 2026년 12월 25일 확인',
          '[Pandrator on GitHub](https://github.com/lukaszliniewicz/Pandrator) — README, 라이선스, 릴리스',
          '[Release 0.20.7](https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7) — 버전과 파일',
          '[Privacy and security guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/security/privacy-and-security.md) — 데이터 흐름과 음성 권리',
          '[Installation guide](https://github.com/lukaszliniewicz/Pandrator/blob/main/docs/getting-started/installation.md) — 다운로드와 서명되지 않은 실행기 안내',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[ebook2audiobook 리뷰](/ko/power-local-llm/ebook2audiobook-review) — 내 컴퓨터에서 전자책을 오디오북으로.',
          '[pyVideoTrans 리뷰](/ko/power-local-llm/pyvideotrans-review) — 영상 번역과 더빙.',
          '[Voicebox 리뷰](/ko/power-local-llm/voicebox-review) — 복제를 지원하는 로컬 음성 스튜디오.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
