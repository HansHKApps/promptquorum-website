// Diariz Review: self-hosted meeting transcription with speaker diarization (AGPL-3.0, dual-licensed)
// Slug: diariz-review
// Sources read 2026-12-25, no hands-on testing: diariz.app (home, download, licensing), github.com/kenhayward/Diariz (README,
// src/Diariz.Worker/README.md, releases). No privacy policy or imprint page exists (404). No pictures (owner rule 2026-12-25).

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
    originalSource: 'https://diariz.app',
    nugget: {
      angle: 'default GPU memory need',
      fact: 'The maker measured about 9.2 GB of GPU memory during transcription at default settings on an RTX 3090 and puts the working set at about 9 GB.',
      sourceUrl: 'https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md',
      readDate: '2026-12-25',
    },
    title: 'Diariz Review: Its Defaults Need About 9 GB of VRAM',
    seoTitle: 'Diariz Review: Its Defaults Need About 9 GB of VRAM',
    intro: '[Diariz](https://diariz.app) is a self-hosted platform that records meetings, transcribes them with speaker labels and writes summaries with a language model you choose. The maker’s worker guide puts the graphics memory used at default settings at about 9 GB, a figure the home page does not show. This review is based on the website, the repository and the release pages, read on 25 December 2026; PromptQuorum has not installed or tested Diariz.',
    metaDescription: 'Diariz review: the maker measures about 9 GB of GPU memory at default settings. What this self-hosted meeting transcription server needs before setup.',
    twitterDescription: 'Diariz is self-hosted meeting transcription with speaker labels. Check your graphics card first: the defaults use about 9 GB.',
    audience: 'Teams and individuals who want to transcribe meetings on their own server and need to check hardware and licence terms first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Diariz review',
    targetKeywords: [
      'Diariz review',
      'Diariz install',
      'Diariz VRAM',
      'self-hosted meeting transcription',
      'speaker diarization',
      'Diariz Ollama',
      'diariz.app',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Diariz is a multi-user meeting transcription server that you run yourself with Docker.** **Its maker measured about 9.2 GB of GPU memory in use at default settings on an RTX 3090.**',
    quickAnswerTop: {
      en: {
        question: 'Can Diariz run on an 8 GB graphics card?',
        answer: 'Yes, with a spill into system memory, according to the maker’s worker guide. It suggests the medium Whisper model and int8_float16 to reduce it. CPU-only mode works but is far slower.',
        bullets: [
          '10 GB or more runs the defaults without spill, per the maker.',
          'A Hugging Face token with the pyannote terms accepted is required.',
          'Latest release v0.273.6; last code update on 16 October 2026.',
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
        label: 'What Is Diariz?',
        anchor: 'what-is-diariz',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'How It Works',
        anchor: 'how-it-works',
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
            text: 'Diariz is a server you host that turns meeting audio into speaker-labelled transcripts, minutes and searchable notes.',
          },
          {
            type: 'plain-terms',
            text: 'It records your meetings, writes down who said what, and keeps the files on your own machine.',
          },
        ],
        items: [
          'Licence: AGPL-3.0, with a commercial licence offered.',
          'Hardware: an NVIDIA GPU is recommended; CPU works; AMD ROCm is experimental.',
          'Summaries and chat: any OpenAI-compatible endpoint, local or hosted.',
          'Maintenance: last code update on 16 October 2026, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No hands-on testing: hardware figures are the maker’s own measurements.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Where transcript text goes:** summaries and chat send it to the endpoint you configure. Use a local server such as Ollama to keep it on your own hardware.',
          '**Recording consent:** voiceprints are biometric data. Whether you may record or enrol someone depends on the law where you are; get consent first. This is not legal advice.',
          '**Voiceprint model:** the README says its weights were trained on VoxCeleb, published for research and non-commercial use. It can be switched off with `ENABLE_SPEAKER_EMBEDDINGS=0` ([worker guide](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)).',
          '**Licence:** the project describes AGPL-3.0 use as free for personal, academic and non-profit work and offers a commercial licence for for-profit use without AGPL duties.',
          '**Desktop apps are clients only:** the Windows tray app and the unsigned macOS beta both need a running Diariz server.',
        ],
      },
      overview: {
        id: 'what-is-diariz',
        title: 'What Is Diariz?',
        content: [
          '**Diariz combines a web app, an API, Postgres, Redis, object storage and a transcription worker.** The worker uses WhisperX with large-v3 and pyannote speaker diarization, with optional voiceprints that recognise enrolled speakers across recordings.',
          'It adds a live transcript, minutes and action items, chat over transcripts, folders and shared rooms, a REST API and a built-in MCP server for Claude. The interface ships in English, French, German and Spanish.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Installation is a Docker Compose setup: clone the repository, fill in `.env`, then run `docker compose up -d` in the deploy folder.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Server',
            'How to get it': 'Docker Compose; web on port 8081, API on 8080',
          },
          {
            Option: 'GPU',
            'How to get it': 'NVIDIA with the Container Toolkit; CPU mode is much slower',
          },
          {
            Option: 'Windows client',
            'How to get it': 'Tray app installer from the release page',
          },
          {
            Option: 'macOS client',
            'How to get it': 'Menu-bar app in beta, unsigned',
          },
          {
            Option: 'Price',
            'How to get it': 'Free under AGPL-3.0; commercial licence on request',
          },
          {
            Option: 'Website',
            'How to get it': '[diariz.app](https://diariz.app)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/kenhayward/Diariz)',
          },
        ],
        note: 'Latest release: v0.273.6 of 2 October 2026; last code update on 16 October 2026. The v0.273.6 release attaches a Windows installer only.',
      },
      features: {
        id: 'how-it-works',
        title: 'How It Works',
        content: [
          '**You record or upload audio, the worker transcribes it, and a language model writes the summaries.**',
        ],
        items: [
          '**Capture.** Browser microphone, system audio, or uploaded files; recording streams to the server.',
          '**Transcription.** Segments carry speaker labels and word-level timestamps and can be edited.',
          '**Search.** Keyword search; semantic search when an embeddings endpoint is configured.',
          '**Access.** Accounts, groups and permissions; API and automations are off until an administrator enables them, while the Claude MCP toggle is on by default.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'License', 'Key difference'],
        rows: [
          {
            App: '[Meetily](/power-local-llm/meetily-review)',
            Platforms: 'macOS, Windows, Linux',
            License: 'MIT',
            'Key difference': 'Desktop meeting assistant with a free edition and a paid tier.',
          },
          {
            App: '[OpenScribe](/power-local-llm/openscribe-review)',
            Platforms: 'macOS, Windows, Linux',
            License: 'MIT',
            'Key difference': 'Medical scribe that drafts clinical notes.',
          },
          {
            App: '[Vibe](/power-local-llm/vibe-transcribe-review)',
            Platforms: 'macOS, Windows, Linux',
            License: 'MIT',
            'Key difference': 'Desktop app that transcribes files on one computer.',
          },
          {
            App: '[Meetini](/power-local-llm/meetini-review)',
            Platforms: 'macOS (Apple silicon)',
            License: 'Proprietary',
            'Key difference': 'Closed-source Mac assistant with cloud AI features.',
          },
        ],
        note: 'None of these was tested against Diariz; check each project’s current licence and platforms.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does audio leave my server?',
            a: 'The maker says the stack runs on your own hardware. Transcript text goes to whichever language model endpoint you set, so a hosted one receives it.',
          },
          {
            q: 'Which speaker-model access is needed?',
            a: 'A Hugging Face token, after accepting the terms for the gated pyannote models.',
          },
          {
            q: 'Can companies use it for free?',
            a: 'AGPL-3.0 has its own conditions, and the project asks for-profit users who do not want them to take a commercial licence. Read both before business use.',
          },
          {
            q: 'Is there a Linux desktop app?',
            a: 'No installer; the README points to installing the web app from Chrome or Edge.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Diariz fits a technical person or small organisation that wants meeting transcription on its own server and has a suitable NVIDIA card or can accept slow CPU processing. It is not a one-click desktop app. Check the licence, the voiceprint terms and recording consent before using it at work.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Diariz website](https://diariz.app): features, download and licensing, read 25 December 2026.',
          '[README](https://github.com/kenhayward/Diariz): architecture, licensing, MCP.',
          '[Worker guide](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md): GPU memory measurements and tuning.',
          '[Release v0.273.6](https://github.com/kenhayward/Diariz/releases/tag/v0.273.6): 2 October 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Meetily Review](/power-local-llm/meetily-review) — Desktop meeting assistant with a free edition and a paid tier.',
          '[OpenScribe Review](/power-local-llm/openscribe-review) — Medical scribe that drafts clinical notes.',
          '[Vibe Review](/power-local-llm/vibe-transcribe-review) — Desktop app that transcribes files on one computer.',
          '[Meetini Review](/power-local-llm/meetini-review) — Closed-source Mac assistant with cloud AI features.',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Diariz Review: Its Defaults Need About 9 GB of VRAM',
      description: 'Diariz review: the maker measures about 9 GB of GPU memory at default settings. What this self-hosted meeting transcription server needs before setup.',
      url: 'https://www.promptquorum.com/power-local-llm/diariz-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      about: [
        {
          '@type': 'Thing',
          name: 'Diariz',
        },
        {
          '@type': 'Thing',
          name: 'Meeting transcription',
        },
        {
          '@type': 'Thing',
          name: 'Speaker diarization',
        },
        {
          '@type': 'Thing',
          name: 'WhisperX',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/diariz-review',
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
          name: 'Diariz Review',
          item: 'https://www.promptquorum.com/power-local-llm/diariz-review',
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
    title: 'Diariz-Test: Die Standards brauchen rund 9 GB VRAM',
    seoTitle: 'Diariz-Test: Standardwerte brauchen rund 9 GB VRAM',
    intro: '[Diariz](https://diariz.app) ist eine selbst gehostete Plattform, die Besprechungen aufnimmt, mit Sprecherzuordnung transkribiert und mit einem Sprachmodell Ihrer Wahl zusammenfasst. Laut Worker-Anleitung des Herstellers liegt der Grafikspeicherbedarf mit Standardeinstellungen bei rund 9 GB, eine Zahl, die auf der Startseite nicht steht. Dieser Beitrag stützt sich auf Website, Repository und Release-Seiten, gelesen am 25. Dezember 2026; PromptQuorum hat Diariz weder installiert noch getestet.',
    metaDescription: 'Diariz-Test: Laut Hersteller belegen die Standardeinstellungen rund 9 GB Grafikspeicher. Das braucht der selbst gehostete Transkriptionsserver.',
    twitterDescription: 'Diariz ist selbst gehostete Transkription mit Sprecherzuordnung. Prüfen Sie zuerst die Grafikkarte: Standardwerte belegen rund 9 GB.',
    audience: 'Teams und Einzelpersonen, die Besprechungen auf eigenem Server transkribieren und vorher Hardware und Lizenz prüfen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Diariz Test',
    targetKeywords: [
      'Diariz Test',
      'Diariz Installation',
      'Diariz VRAM',
      'selbst gehostete Meeting-Transkription',
      'Sprechererkennung',
      'Diariz Ollama',
      'diariz.app',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Diariz ist ein Mehrbenutzer-Server für Meeting-Transkription, den Sie selbst mit Docker betreiben.** **Der Hersteller hat mit Standardeinstellungen auf einer RTX 3090 rund 9,2 GB belegten Grafikspeicher gemessen.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Diariz auf einer Grafikkarte mit 8 GB?',
        answer: 'Ja, laut Worker-Anleitung des Herstellers mit Auslagerung in den Arbeitsspeicher. Empfohlen werden das Whisper-Modell medium und int8_float16, um sie zu verringern. Reiner CPU-Betrieb geht, ist aber deutlich langsamer.',
        bullets: [
          'Ab 10 GB laufen die Standardwerte laut Hersteller ohne Auslagerung.',
          'Nötig ist ein Hugging-Face-Token mit akzeptierten pyannote-Bedingungen.',
          'Neuestes Release v0.273.6; letzte Code-Änderung am 16. Oktober 2026.',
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
        label: 'Was ist Diariz?',
        anchor: 'what-is-diariz',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'So funktioniert es',
        anchor: 'how-it-works',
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
            text: 'Diariz ist ein selbst betriebener Server, der Besprechungsaudio in Transkripte mit Sprechern, Protokolle und durchsuchbare Notizen verwandelt.',
          },
          {
            type: 'plain-terms',
            text: 'Es nimmt Ihre Besprechungen auf, schreibt mit, wer was gesagt hat, und lässt die Dateien auf Ihrem Rechner.',
          },
        ],
        items: [
          'Lizenz: AGPL-3.0, zusätzlich wird eine kommerzielle Lizenz angeboten.',
          'Hardware: NVIDIA-Grafikkarte empfohlen; CPU geht; AMD ROCm ist experimentell.',
          'Zusammenfassungen und Chat: jeder OpenAI-kompatible Endpunkt, lokal oder gehostet.',
          'Pflege: letzte Code-Änderung am 16. Oktober 2026, daher kein Warnhinweis für veraltete Projekte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Kein eigener Praxistest: Die Hardwarewerte sind Messungen des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Wohin der Transkripttext geht:** Zusammenfassungen und Chat senden ihn an den eingestellten Endpunkt. Mit einem lokalen Server wie Ollama bleibt er auf Ihrer Hardware.',
          '**Einwilligung zur Aufnahme:** Stimmprofile sind biometrische Daten. Ob Sie jemanden aufnehmen oder erfassen dürfen, hängt vom Recht an Ihrem Ort ab; holen Sie vorher die Einwilligung ein. Das ist keine Rechtsberatung.',
          '**Stimmprofil-Modell:** Laut README wurden die Gewichte mit VoxCeleb trainiert, veröffentlicht für Forschung und nicht kommerzielle Nutzung. Mit `ENABLE_SPEAKER_EMBEDDINGS=0` lässt es sich abschalten ([Worker-Anleitung](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)).',
          '**Lizenz:** Das Projekt bezeichnet die Nutzung unter AGPL-3.0 als kostenlos für private, akademische und gemeinnützige Zwecke und bietet für gewinnorientierte Nutzung ohne AGPL-Pflichten eine kommerzielle Lizenz an.',
          '**Desktop-Apps sind nur Clients:** Die Windows-Tray-App und die unsignierte macOS-Beta brauchen einen laufenden Diariz-Server.',
        ],
      },
      overview: {
        id: 'what-is-diariz',
        title: 'Was ist Diariz?',
        content: [
          '**Diariz besteht aus Web-App, API, Postgres, Redis, Objektspeicher und einem Transkriptions-Worker.** Der Worker nutzt WhisperX mit large-v3 und pyannote zur Sprechertrennung; optionale Stimmprofile erkennen erfasste Personen in späteren Aufnahmen.',
          'Dazu kommen Live-Transkript, Protokolle und Aufgaben, Chat über Transkripte, Ordner und geteilte Räume, eine REST-API und ein eingebauter MCP-Server für Claude. Die Oberfläche gibt es auf Englisch, Französisch, Deutsch und Spanisch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die Installation ist ein Docker-Compose-Setup: Repository klonen, `.env` ausfüllen, dann im Ordner deploy `docker compose up -d` ausführen.**',
        ],
        columns: ['Option', 'Bezug'],
        rows: [
          {
            Option: 'Server',
            Bezug: 'Docker Compose; Weboberfläche auf Port 8081, API auf 8080',
          },
          {
            Option: 'Grafikkarte',
            Bezug: 'NVIDIA mit Container Toolkit; CPU-Modus deutlich langsamer',
          },
          {
            Option: 'Windows-Client',
            Bezug: 'Installer der Tray-App auf der Release-Seite',
          },
          {
            Option: 'macOS-Client',
            Bezug: 'Menüleisten-App als unsignierte Beta',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos unter AGPL-3.0; kommerzielle Lizenz auf Anfrage',
          },
          {
            Option: 'Website',
            Bezug: '[diariz.app](https://diariz.app)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[GitHub](https://github.com/kenhayward/Diariz)',
          },
        ],
        note: 'Neuestes Release: v0.273.6 vom 2. Oktober 2026; letzte Code-Änderung am 16. Oktober 2026. Das Release v0.273.6 enthält nur einen Windows-Installer.',
      },
      features: {
        id: 'how-it-works',
        title: 'So funktioniert es',
        content: [
          '**Sie nehmen Audio auf oder laden es hoch, der Worker transkribiert, ein Sprachmodell fasst zusammen.**',
        ],
        items: [
          '**Aufnahme.** Browser-Mikrofon, Systemton oder hochgeladene Dateien; die Aufnahme wird laufend zum Server übertragen.',
          '**Transkription.** Abschnitte mit Sprechern und Zeitstempeln je Wort, bearbeitbar.',
          '**Suche.** Stichwortsuche; semantische Suche mit eingerichtetem Embedding-Endpunkt.',
          '**Zugriff.** Konten, Gruppen und Rechte; API und Automationen sind aus, bis ein Administrator sie aktiviert, der Claude-MCP-Schalter ist standardmäßig an.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Lizenz', 'Hauptunterschied'],
        rows: [
          {
            App: '[Meetily](/de/power-local-llm/meetily-review)',
            Plattformen: 'macOS, Windows, Linux',
            Lizenz: 'MIT',
            Hauptunterschied: 'Desktop-Meeting-Assistent mit kostenloser Ausgabe und Bezahlstufe.',
          },
          {
            App: '[OpenScribe](/de/power-local-llm/openscribe-review)',
            Plattformen: 'macOS, Windows, Linux',
            Lizenz: 'MIT',
            Hauptunterschied: 'Medizinischer Schreibassistent für klinische Notizen.',
          },
          {
            App: '[Vibe](/de/power-local-llm/vibe-transcribe-review)',
            Plattformen: 'macOS, Windows, Linux',
            Lizenz: 'MIT',
            Hauptunterschied: 'Desktop-App, die Dateien auf einem Rechner transkribiert.',
          },
          {
            App: '[Meetini](/de/power-local-llm/meetini-review)',
            Plattformen: 'macOS (Apple silicon)',
            Lizenz: 'Proprietär',
            Hauptunterschied: 'Proprietärer Mac-Assistent mit KI-Funktionen aus der Cloud.',
          },
        ],
        note: 'Keines dieser Projekte wurde gegen Diariz getestet; prüfen Sie Lizenz und Plattformen jeweils aktuell.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Verlässt das Audio meinen Server?',
            a: 'Laut Hersteller läuft der Stack auf Ihrer Hardware. Der Transkripttext geht an den eingestellten Modell-Endpunkt, ein gehosteter Dienst erhält ihn also.',
          },
          {
            q: 'Welcher Modellzugang ist nötig?',
            a: 'Ein Hugging-Face-Token, nachdem die Bedingungen der zugangsbeschränkten pyannote-Modelle akzeptiert wurden.',
          },
          {
            q: 'Dürfen Unternehmen es kostenlos nutzen?',
            a: 'AGPL-3.0 hat eigene Bedingungen, und wer diese als gewinnorientierter Nutzer nicht erfüllen will, soll laut Projekt eine kommerzielle Lizenz nehmen. Lesen Sie beides vor geschäftlicher Nutzung.',
          },
          {
            q: 'Gibt es eine Linux-Desktop-App?',
            a: 'Keinen Installer; laut README lässt sich die Web-App aus Chrome oder Edge installieren.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Diariz passt zu technisch versierten Personen oder kleinen Organisationen, die Besprechungen auf eigenem Server transkribieren und eine passende NVIDIA-Karte haben oder langsame CPU-Verarbeitung hinnehmen. Eine Ein-Klick-Desktop-App ist es nicht. Prüfen Sie vor dem Einsatz im Beruf Lizenz, Stimmprofil-Bedingungen und Einwilligung.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Diariz](https://diariz.app): Funktionen, Download und Lizenz, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/kenhayward/Diariz): Architektur, Lizenz, MCP.',
          '[Worker-Anleitung](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md): Messwerte zum Grafikspeicher und Einstellungen.',
          '[Release v0.273.6](https://github.com/kenhayward/Diariz/releases/tag/v0.273.6): 2. Oktober 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Meetily Rezension](/de/power-local-llm/meetily-review) — Desktop-Meeting-Assistent mit kostenloser Ausgabe und Bezahlstufe.',
          '[OpenScribe Rezension](/de/power-local-llm/openscribe-review) — Medizinischer Schreibassistent für klinische Notizen.',
          '[Vibe Rezension](/de/power-local-llm/vibe-transcribe-review) — Desktop-App, die Dateien auf einem Rechner transkribiert.',
          '[Meetini Rezension](/de/power-local-llm/meetini-review) — Proprietärer Mac-Assistent mit KI-Funktionen aus der Cloud.',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge',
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
    title: 'Test de Diariz : environ 9 Go de VRAM par défaut',
    seoTitle: 'Test de Diariz : environ 9 Go de VRAM par défaut',
    intro: '[Diariz](https://diariz.app) est une plateforme auto-hébergée qui enregistre les réunions, les transcrit en distinguant les intervenants et les résume avec le modèle de langage de votre choix. Le guide du module de transcription chiffre à environ 9 Go la mémoire graphique utilisée avec les réglages par défaut, un chiffre absent de la page d’accueil. Cet article s’appuie sur le site, le dépôt et les pages de versions, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Diariz.',
    metaDescription: 'Test de Diariz : l’éditeur mesure environ 9 Go de mémoire graphique avec les réglages par défaut. Ce qu’exige ce serveur de transcription auto-hébergé.',
    twitterDescription: 'Diariz transcrit les réunions sur votre serveur avec les intervenants. Vérifiez votre carte graphique : environ 9 Go par défaut.',
    audience: 'Les équipes et particuliers qui veulent transcrire leurs réunions sur leur serveur et doivent vérifier matériel et licence.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Diariz',
    targetKeywords: [
      'test Diariz',
      'installer Diariz',
      'Diariz VRAM',
      'transcription de réunion auto-hébergée',
      'identification des intervenants',
      'Diariz Ollama',
      'diariz.app',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Diariz est un serveur multi-utilisateur de transcription de réunions que vous exploitez vous-même avec Docker.** **L’éditeur a mesuré environ 9,2 Go de mémoire graphique utilisée avec les réglages par défaut sur une RTX 3090.**',
    quickAnswerTop: {
      fr: {
        question: 'Diariz fonctionne-t-il sur une carte graphique de 8 Go ?',
        answer: 'Oui, avec un débordement vers la mémoire système, selon le guide de l’éditeur. Il conseille le modèle Whisper medium et int8_float16 pour le réduire. Le mode processeur seul fonctionne mais est bien plus lent.',
        bullets: [
          'À partir de 10 Go, les réglages par défaut tiennent sans débordement, selon l’éditeur.',
          'Il faut un jeton Hugging Face avec les conditions pyannote acceptées.',
          'Dernière version v0.273.6 ; dernière modification du code le 16 octobre 2026.',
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
        label: 'Qu’est-ce que Diariz ?',
        anchor: 'what-is-diariz',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctionnement',
        anchor: 'how-it-works',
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
            text: 'Diariz est un serveur que vous hébergez et qui transforme l’audio des réunions en transcriptions avec intervenants, comptes rendus et notes consultables.',
          },
          {
            type: 'plain-terms',
            text: 'Il enregistre vos réunions, note qui a dit quoi et conserve les fichiers sur votre machine.',
          },
        ],
        items: [
          'Licence : AGPL-3.0, avec une licence commerciale proposée.',
          'Matériel : carte NVIDIA recommandée ; le processeur suffit ; AMD ROCm est expérimental.',
          'Résumés et discussion : tout point d’accès compatible OpenAI, local ou hébergé.',
          'Maintenance : dernière modification du code le 16 octobre 2026, donc pas d’avertissement de projet délaissé.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Aucun essai pratique : les chiffres matériels sont les mesures de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Où va le texte transcrit :** les résumés et la discussion l’envoient au point d’accès configuré. Un serveur local comme Ollama le garde sur votre matériel.',
          '**Consentement à l’enregistrement :** les empreintes vocales sont des données biométriques. Le droit d’enregistrer ou d’inscrire une personne dépend de la loi locale ; obtenez d’abord son accord. Ceci n’est pas un avis juridique.',
          '**Modèle d’empreintes vocales :** selon le README, ses poids ont été entraînés sur VoxCeleb, publié pour la recherche et un usage non commercial. `ENABLE_SPEAKER_EMBEDDINGS=0` le désactive ([guide du module](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)).',
          '**Licence :** le projet présente l’usage sous AGPL-3.0 comme gratuit à titre personnel, universitaire et non lucratif, et propose une licence commerciale pour un usage lucratif sans les obligations AGPL.',
          '**Les applications de bureau ne sont que des clients :** l’application Windows de la zone de notification et la bêta macOS non signée exigent un serveur Diariz actif.',
        ],
      },
      overview: {
        id: 'what-is-diariz',
        title: 'Qu’est-ce que Diariz ?',
        content: [
          '**Diariz réunit une application web, une API, Postgres, Redis, un stockage d’objets et un module de transcription.** Le module utilise WhisperX avec large-v3 et pyannote pour séparer les intervenants, avec des empreintes vocales facultatives qui reconnaissent les personnes inscrites.',
          'S’ajoutent la transcription en direct, les comptes rendus et actions, la discussion sur les transcriptions, des dossiers et salles partagées, une API REST et un serveur MCP intégré pour Claude. L’interface existe en anglais, français, allemand et espagnol.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**L’installation passe par Docker Compose : cloner le dépôt, remplir `.env`, puis lancer `docker compose up -d` dans le dossier deploy.**',
        ],
        columns: ['Option', 'Accès'],
        rows: [
          {
            Option: 'Serveur',
            'Accès': 'Docker Compose ; web sur le port 8081, API sur 8080',
          },
          {
            Option: 'Carte graphique',
            'Accès': 'NVIDIA avec Container Toolkit ; mode processeur bien plus lent',
          },
          {
            Option: 'Client Windows',
            'Accès': 'Installateur de la zone de notification sur la page de version',
          },
          {
            Option: 'Client macOS',
            'Accès': 'Application de barre des menus, bêta non signée',
          },
          {
            Option: 'Prix',
            'Accès': 'Gratuit sous AGPL-3.0 ; licence commerciale sur demande',
          },
          {
            Option: 'Site web',
            'Accès': '[diariz.app](https://diariz.app)',
          },
          {
            Option: 'Code source',
            'Accès': '[GitHub](https://github.com/kenhayward/Diariz)',
          },
        ],
        note: 'Dernière version : v0.273.6 du 2 octobre 2026 ; dernière modification du code le 16 octobre 2026. La version v0.273.6 ne joint qu’un installateur Windows.',
      },
      features: {
        id: 'how-it-works',
        title: 'Fonctionnement',
        content: [
          '**Vous enregistrez ou importez l’audio, le module transcrit, puis un modèle de langage résume.**',
        ],
        items: [
          '**Capture.** Micro du navigateur, son du système ou fichiers importés ; l’enregistrement est transmis au fur et à mesure au serveur.',
          '**Transcription.** Segments avec intervenants et horodatage par mot, modifiables.',
          '**Recherche.** Par mots-clés ; sémantique si un point d’accès d’embeddings est configuré.',
          '**Accès.** Comptes, groupes et droits ; l’API et les automatisations sont désactivées tant qu’un administrateur ne les active pas, l’option MCP pour Claude est activée par défaut.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Licence', 'Différence clé'],
        rows: [
          {
            Application: '[Meetily](/fr/power-local-llm/meetily-review)',
            Plateformes: 'macOS, Windows, Linux',
            Licence: 'MIT',
            'Différence clé': 'Assistant de réunion de bureau avec édition gratuite et offre payante.',
          },
          {
            Application: '[OpenScribe](/fr/power-local-llm/openscribe-review)',
            Plateformes: 'macOS, Windows, Linux',
            Licence: 'MIT',
            'Différence clé': 'Scribe médical qui rédige des notes cliniques.',
          },
          {
            Application: '[Vibe](/fr/power-local-llm/vibe-transcribe-review)',
            Plateformes: 'macOS, Windows, Linux',
            Licence: 'MIT',
            'Différence clé': 'Application de bureau qui transcrit des fichiers sur un ordinateur.',
          },
          {
            Application: '[Meetini](/fr/power-local-llm/meetini-review)',
            Plateformes: 'macOS (Apple silicon)',
            Licence: 'Propriétaire',
            'Différence clé': 'Assistant Mac propriétaire avec fonctions d’IA dans le cloud.',
          },
        ],
        note: 'Aucun n’a été testé face à Diariz ; vérifiez la licence et les plateformes actuelles de chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'L’audio quitte-t-il mon serveur ?',
            a: 'Selon l’éditeur, la pile tourne sur votre matériel. Le texte transcrit part vers le point d’accès du modèle choisi ; un service hébergé le reçoit donc.',
          },
          {
            q: 'Quel accès aux modèles faut-il ?',
            a: 'Un jeton Hugging Face, après acceptation des conditions des modèles pyannote à accès restreint.',
          },
          {
            q: 'Une entreprise peut-elle l’utiliser gratuitement ?',
            a: 'L’AGPL-3.0 a ses conditions, et le projet demande aux utilisateurs à but lucratif qui n’en veulent pas de prendre une licence commerciale. Lisez les deux avant un usage professionnel.',
          },
          {
            q: 'Existe-t-il une application Linux de bureau ?',
            a: 'Pas d’installateur ; le README propose d’installer l’application web depuis Chrome ou Edge.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Diariz convient à une personne à l’aise avec la technique ou à une petite structure qui veut transcrire ses réunions sur son serveur et dispose d’une carte NVIDIA adaptée ou accepte un traitement lent sur processeur. Ce n’est pas une application en un clic. Vérifiez licence, conditions des empreintes vocales et consentement avant un usage au travail.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Diariz](https://diariz.app) : fonctions, téléchargement et licence, lu le 25 décembre 2026.',
          '[README](https://github.com/kenhayward/Diariz) : architecture, licence, MCP.',
          '[Guide du module](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md) : mesures de mémoire graphique et réglages.',
          '[Version v0.273.6](https://github.com/kenhayward/Diariz/releases/tag/v0.273.6) : 2 octobre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Meetily Test](/fr/power-local-llm/meetily-review) — Assistant de réunion de bureau avec édition gratuite et offre payante.',
          '[OpenScribe Test](/fr/power-local-llm/openscribe-review) — Scribe médical qui rédige des notes cliniques.',
          '[Vibe Test](/fr/power-local-llm/vibe-transcribe-review) — Application de bureau qui transcrit des fichiers sur un ordinateur.',
          '[Meetini Test](/fr/power-local-llm/meetini-review) — Assistant Mac propriétaire avec fonctions d’IA dans le cloud.',
          '[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale',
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
    title: 'Análisis de Diariz: unos 9 GB de VRAM por defecto',
    seoTitle: 'Análisis de Diariz: unos 9 GB de VRAM por defecto',
    intro: '[Diariz](https://diariz.app) es una plataforma autoalojada que graba reuniones, las transcribe distinguiendo a los hablantes y las resume con el modelo de lenguaje que elijas. La guía del módulo de transcripción sitúa en unos 9 GB la memoria gráfica usada con los ajustes por defecto, un dato que no figura en la portada. Este análisis se basa en la web, el repositorio y las páginas de versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Diariz.',
    metaDescription: 'Análisis de Diariz: el autor mide unos 9 GB de memoria gráfica con los ajustes por defecto. Qué necesita este servidor de transcripción autoalojado.',
    twitterDescription: 'Diariz transcribe reuniones en tu servidor con hablantes. Revisa antes tu tarjeta gráfica: los ajustes por defecto usan unos 9 GB.',
    audience: 'Equipos y particulares que quieran transcribir reuniones en su servidor y necesiten revisar antes hardware y licencia.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Diariz',
    targetKeywords: [
      'análisis de Diariz',
      'instalar Diariz',
      'Diariz VRAM',
      'transcripción de reuniones autoalojada',
      'identificación de hablantes',
      'Diariz Ollama',
      'diariz.app',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Diariz es un servidor multiusuario de transcripción de reuniones que ejecutas tú con Docker.** **El autor midió unos 9,2 GB de memoria gráfica en uso con los ajustes por defecto en una RTX 3090.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Diariz con una tarjeta gráfica de 8 GB?',
        answer: 'Sí, con desbordamiento hacia la memoria del sistema, según la guía del autor. Recomienda el modelo Whisper medium e int8_float16 para reducirlo. El modo solo CPU funciona, pero es mucho más lento.',
        bullets: [
          'Con 10 GB o más, los valores por defecto caben sin desbordamiento, según el autor.',
          'Hace falta un token de Hugging Face con las condiciones de pyannote aceptadas.',
          'Última versión v0.273.6; último cambio de código el 16 de octubre de 2026.',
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
        label: '¿Qué es Diariz?',
        anchor: 'what-is-diariz',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Cómo funciona',
        anchor: 'how-it-works',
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
            text: 'Diariz es un servidor que alojas y que convierte el audio de reuniones en transcripciones con hablantes, actas y notas que se pueden buscar.',
          },
          {
            type: 'plain-terms',
            text: 'Graba tus reuniones, anota quién dijo qué y guarda los archivos en tu propio equipo.',
          },
        ],
        items: [
          'Licencia: AGPL-3.0, con licencia comercial disponible.',
          'Hardware: se recomienda GPU NVIDIA; la CPU sirve; AMD ROCm es experimental.',
          'Resúmenes y chat: cualquier punto de acceso compatible con OpenAI, local o alojado.',
          'Mantenimiento: último cambio de código el 16 de octubre de 2026, sin aviso de proyecto abandonado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sin pruebas propias: las cifras de hardware son mediciones del autor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Adónde va el texto transcrito:** los resúmenes y el chat lo envían al punto de acceso configurado. Un servidor local como Ollama lo mantiene en tu hardware.',
          '**Consentimiento para grabar:** las huellas de voz son datos biométricos. Que puedas grabar o registrar a alguien depende de la ley del lugar; pide antes su consentimiento. Esto no es asesoramiento jurídico.',
          '**Modelo de huellas de voz:** según el README, sus pesos se entrenaron con VoxCeleb, publicado para investigación y uso no comercial. Se desactiva con `ENABLE_SPEAKER_EMBEDDINGS=0` ([guía del módulo](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)).',
          '**Licencia:** el proyecto presenta el uso bajo AGPL-3.0 como gratuito para fines personales, académicos y sin ánimo de lucro, y ofrece una licencia comercial para uso lucrativo sin las obligaciones de la AGPL.',
          '**Las apps de escritorio son solo clientes:** la app de bandeja de Windows y la beta sin firma de macOS necesitan un servidor Diariz en marcha.',
        ],
      },
      overview: {
        id: 'what-is-diariz',
        title: '¿Qué es Diariz?',
        content: [
          '**Diariz reúne una app web, una API, Postgres, Redis, almacenamiento de objetos y un módulo de transcripción.** El módulo usa WhisperX con large-v3 y pyannote para separar hablantes, con huellas de voz opcionales que reconocen a las personas registradas.',
          'Suma transcripción en directo, actas y tareas, chat sobre transcripciones, carpetas y salas compartidas, una API REST y un servidor MCP integrado para Claude. La interfaz está en inglés, francés, alemán y español.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**La instalación es con Docker Compose: clonar el repositorio, rellenar `.env` y ejecutar `docker compose up -d` en la carpeta deploy.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Servidor',
            'Cómo obtenerlo': 'Docker Compose; web en el puerto 8081, API en el 8080',
          },
          {
            'Opción': 'GPU',
            'Cómo obtenerlo': 'NVIDIA con Container Toolkit; el modo CPU es mucho más lento',
          },
          {
            'Opción': 'Cliente Windows',
            'Cómo obtenerlo': 'Instalador de la app de bandeja en la página de la versión',
          },
          {
            'Opción': 'Cliente macOS',
            'Cómo obtenerlo': 'App de barra de menús en beta, sin firma',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis bajo AGPL-3.0; licencia comercial bajo consulta',
          },
          {
            'Opción': 'Web',
            'Cómo obtenerlo': '[diariz.app](https://diariz.app)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub](https://github.com/kenhayward/Diariz)',
          },
        ],
        note: 'Última versión: v0.273.6, del 2 de octubre de 2026; último cambio de código el 16 de octubre de 2026. La versión v0.273.6 solo adjunta instalador de Windows.',
      },
      features: {
        id: 'how-it-works',
        title: 'Cómo funciona',
        content: ['**Grabas o subes audio, el módulo transcribe y un modelo de lenguaje resume.**'],
        items: [
          '**Captura.** Micrófono del navegador, audio del sistema o archivos subidos; la grabación se envía al servidor sobre la marcha.',
          '**Transcripción.** Segmentos con hablantes y marcas de tiempo por palabra, editables.',
          '**Búsqueda.** Por palabras clave; semántica si hay un punto de acceso de embeddings.',
          '**Acceso.** Cuentas, grupos y permisos; la API y las automatizaciones están apagadas hasta que un administrador las active, y el interruptor MCP para Claude viene activado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[Meetily](/es/power-local-llm/meetily-review)',
            Plataformas: 'macOS, Windows, Linux',
            Licencia: 'MIT',
            'Diferencia clave': 'Asistente de reuniones de escritorio con edición gratuita y nivel de pago.',
          },
          {
            App: '[OpenScribe](/es/power-local-llm/openscribe-review)',
            Plataformas: 'macOS, Windows, Linux',
            Licencia: 'MIT',
            'Diferencia clave': 'Escriba médico que redacta notas clínicas.',
          },
          {
            App: '[Vibe](/es/power-local-llm/vibe-transcribe-review)',
            Plataformas: 'macOS, Windows, Linux',
            Licencia: 'MIT',
            'Diferencia clave': 'App de escritorio que transcribe archivos en un equipo.',
          },
          {
            App: '[Meetini](/es/power-local-llm/meetini-review)',
            Plataformas: 'macOS (Apple silicon)',
            Licencia: 'Propietaria',
            'Diferencia clave': 'Asistente para Mac de código cerrado con funciones de IA en la nube.',
          },
        ],
        note: 'Ninguno se ha probado frente a Diariz; comprueba la licencia y las plataformas actuales de cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Sale el audio de mi servidor?',
            a: 'Según el autor, todo corre en tu hardware. El texto transcrito va al punto de acceso del modelo elegido, así que un servicio alojado lo recibe.',
          },
          {
            q: '¿Qué acceso a modelos hace falta?',
            a: 'Un token de Hugging Face, tras aceptar las condiciones de los modelos pyannote de acceso restringido.',
          },
          {
            q: '¿Puede usarlo gratis una empresa?',
            a: 'La AGPL-3.0 tiene sus condiciones, y el proyecto pide a los usuarios lucrativos que no quieran cumplirlas una licencia comercial. Lee ambas antes de un uso profesional.',
          },
          {
            q: '¿Hay app de escritorio para Linux?',
            a: 'No hay instalador; el README propone instalar la app web desde Chrome o Edge.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Diariz encaja con una persona con conocimientos técnicos o una organización pequeña que quiera transcribir reuniones en su servidor y tenga una GPU NVIDIA adecuada o acepte un proceso lento en CPU. No es una app de un clic. Revisa la licencia, las condiciones de las huellas de voz y el consentimiento antes de usarlo en el trabajo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Diariz](https://diariz.app): funciones, descarga y licencia, leída el 25 de diciembre de 2026.',
          '[README](https://github.com/kenhayward/Diariz): arquitectura, licencia, MCP.',
          '[Guía del módulo](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md): mediciones de memoria gráfica y ajustes.',
          '[Versión v0.273.6](https://github.com/kenhayward/Diariz/releases/tag/v0.273.6): 2 de octubre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Meetily Análisis](/es/power-local-llm/meetily-review) — Asistente de reuniones de escritorio con edición gratuita y nivel de pago.',
          '[OpenScribe Análisis](/es/power-local-llm/openscribe-review) — Escriba médico que redacta notas clínicas.',
          '[Vibe Análisis](/es/power-local-llm/vibe-transcribe-review) — App de escritorio que transcribe archivos en un equipo.',
          '[Meetini Análisis](/es/power-local-llm/meetini-review) — Asistente para Mac de código cerrado con funciones de IA en la nube.',
          '[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local',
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
    title: 'Análise do Diariz: cerca de 9 GB de VRAM no padrão',
    seoTitle: 'Análise do Diariz: cerca de 9 GB de VRAM no padrão',
    intro: 'O [Diariz](https://diariz.app) é uma plataforma auto-hospedada que grava reuniões, transcreve identificando quem fala e gera resumos com o modelo de linguagem que você escolher. O guia do módulo de transcrição informa cerca de 9 GB de memória de vídeo com os ajustes padrão, um número que não aparece na página inicial. Esta análise se baseia no site, no repositório e nas páginas de versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o programa.',
    metaDescription: 'Análise do Diariz: o autor mede cerca de 9 GB de memória de vídeo nos ajustes padrão. Veja o que este servidor de transcrição auto-hospedado exige.',
    twitterDescription: 'O Diariz transcreve reuniões no seu servidor identificando quem fala. Confira antes a placa de vídeo: o padrão usa cerca de 9 GB.',
    audience: 'Equipes e pessoas que querem transcrever reuniões no próprio servidor e precisam conferir antes hardware e licença.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Diariz',
    targetKeywords: [
      'análise do Diariz',
      'instalar Diariz',
      'Diariz VRAM',
      'transcrição de reuniões auto-hospedada',
      'identificação de falantes',
      'Diariz Ollama',
      'diariz.app',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Diariz é um servidor multiusuário de transcrição de reuniões que você mesmo executa com Docker.** **O autor mediu cerca de 9,2 GB de memória de vídeo em uso com os ajustes padrão em uma RTX 3090.**',
    quickAnswerTop: {
      pt: {
        question: 'O Diariz roda em uma placa de vídeo de 8 GB?',
        answer: 'Sim, com transbordo para a memória do sistema, segundo o guia do autor. Ele sugere o modelo Whisper medium e int8_float16 para reduzir isso. O modo só com CPU funciona, mas é bem mais lento.',
        bullets: [
          'Com 10 GB ou mais, o padrão roda sem transbordo, segundo o autor.',
          'É preciso um token do Hugging Face com os termos do pyannote aceitos.',
          'Última versão v0.273.6; última alteração de código em 16 de outubro de 2026.',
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
        label: 'O que é o Diariz?',
        anchor: 'what-is-diariz',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Como funciona',
        anchor: 'how-it-works',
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
            text: 'O Diariz é um servidor hospedado por você que transforma o áudio de reuniões em transcrições com falantes, atas e notas pesquisáveis.',
          },
          {
            type: 'plain-terms',
            text: 'Ele grava suas reuniões, anota quem disse o quê e mantém os arquivos na sua máquina.',
          },
        ],
        items: [
          'Licença: AGPL-3.0, com licença comercial disponível.',
          'Hardware: GPU NVIDIA recomendada; CPU funciona; AMD ROCm é experimental.',
          'Resumos e chat: qualquer endpoint compatível com OpenAI, local ou hospedado.',
          'Manutenção: última alteração de código em 16 de outubro de 2026, sem aviso de projeto parado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sem testes práticos: os números de hardware são medições do autor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Para onde vai o texto transcrito:** resumos e chat o enviam ao endpoint configurado. Um servidor local como o Ollama o mantém no seu hardware.',
          '**Consentimento para gravar:** impressões de voz são dados biométricos. Se você pode gravar ou cadastrar alguém depende da lei local; peça o consentimento antes. Isto não é aconselhamento jurídico.',
          '**Modelo de impressão de voz:** segundo o README, os pesos foram treinados com o VoxCeleb, publicado para pesquisa e uso não comercial. Dá para desligar com `ENABLE_SPEAKER_EMBEDDINGS=0` ([guia do módulo](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)).',
          '**Licença:** o projeto descreve o uso sob AGPL-3.0 como gratuito para fins pessoais, acadêmicos e sem fins lucrativos e oferece licença comercial para uso lucrativo sem as obrigações da AGPL.',
          '**Os apps de desktop são só clientes:** o app de bandeja do Windows e a versão beta sem assinatura do macOS precisam de um servidor Diariz em execução.',
        ],
      },
      overview: {
        id: 'what-is-diariz',
        title: 'O que é o Diariz?',
        content: [
          '**O Diariz reúne app web, API, Postgres, Redis, armazenamento de objetos e um módulo de transcrição.** O módulo usa WhisperX com large-v3 e pyannote para separar falantes, com impressões de voz opcionais que reconhecem pessoas cadastradas.',
          'Há ainda transcrição ao vivo, atas e tarefas, chat sobre transcrições, pastas e salas compartilhadas, uma API REST e um servidor MCP embutido para o Claude. A interface vem em inglês, francês, alemão e espanhol.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A instalação é via Docker Compose: clonar o repositório, preencher o `.env` e rodar `docker compose up -d` na pasta deploy.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Servidor',
            'Como obter': 'Docker Compose; web na porta 8081, API na 8080',
          },
          {
            'Opção': 'GPU',
            'Como obter': 'NVIDIA com Container Toolkit; o modo CPU é bem mais lento',
          },
          {
            'Opção': 'Cliente Windows',
            'Como obter': 'Instalador do app de bandeja na página da versão',
          },
          {
            'Opção': 'Cliente macOS',
            'Como obter': 'App de barra de menus em beta, sem assinatura',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Grátis sob AGPL-3.0; licença comercial sob consulta',
          },
          {
            'Opção': 'Site',
            'Como obter': '[diariz.app](https://diariz.app)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/kenhayward/Diariz)',
          },
        ],
        note: 'Última versão: v0.273.6, de 2 de outubro de 2026; última alteração de código em 16 de outubro de 2026. A versão v0.273.6 traz apenas o instalador do Windows.',
      },
      features: {
        id: 'how-it-works',
        title: 'Como funciona',
        content: ['**Você grava ou envia o áudio, o módulo transcreve e um modelo de linguagem resume.**'],
        items: [
          '**Captura.** Microfone do navegador, som do sistema ou arquivos enviados; a gravação segue para o servidor enquanto acontece.',
          '**Transcrição.** Trechos com falantes e marcação de tempo por palavra, editáveis.',
          '**Busca.** Por palavras-chave; semântica quando há um endpoint de embeddings.',
          '**Acesso.** Contas, grupos e permissões; API e automações ficam desligadas até um administrador ativar, e a opção MCP para o Claude vem ligada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Licença', 'Principal diferença'],
        rows: [
          {
            App: '[Meetily](/pt/power-local-llm/meetily-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Licença': 'MIT',
            'Principal diferença': 'Assistente de reuniões para desktop com edição grátis e plano pago.',
          },
          {
            App: '[OpenScribe](/pt/power-local-llm/openscribe-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Licença': 'MIT',
            'Principal diferença': 'Escriba médico que redige notas clínicas.',
          },
          {
            App: '[Vibe](/pt/power-local-llm/vibe-transcribe-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Licença': 'MIT',
            'Principal diferença': 'App de desktop que transcreve arquivos em um computador.',
          },
          {
            App: '[Meetini](/pt/power-local-llm/meetini-review)',
            Plataformas: 'macOS (Apple silicon)',
            'Licença': 'Proprietária',
            'Principal diferença': 'Assistente para Mac de código fechado com recursos de IA na nuvem.',
          },
        ],
        note: 'Nenhum foi testado contra o Diariz; confira a licença e as plataformas atuais de cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O áudio sai do meu servidor?',
            a: 'Segundo o autor, tudo roda no seu hardware. O texto transcrito vai para o endpoint do modelo escolhido, então um serviço hospedado o recebe.',
          },
          {
            q: 'Que acesso a modelos é necessário?',
            a: 'Um token do Hugging Face, depois de aceitar os termos dos modelos pyannote de acesso restrito.',
          },
          {
            q: 'Uma empresa pode usar de graça?',
            a: 'A AGPL-3.0 tem suas condições, e o projeto pede que usuários com fins lucrativos que não queiram cumpri-las contratem a licença comercial. Leia as duas antes do uso profissional.',
          },
          {
            q: 'Existe app de desktop para Linux?',
            a: 'Não há instalador; o README sugere instalar o app web pelo Chrome ou Edge.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Diariz serve a uma pessoa com conhecimento técnico ou a uma pequena organização que quer transcrever reuniões no próprio servidor e tem uma GPU NVIDIA adequada ou aceita processamento lento em CPU. Não é um app de um clique. Confira a licença, os termos das impressões de voz e o consentimento antes de usar no trabalho.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Diariz](https://diariz.app): recursos, download e licença, lido em 25 de dezembro de 2026.',
          '[README](https://github.com/kenhayward/Diariz): arquitetura, licença, MCP.',
          '[Guia do módulo](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md): medições de memória de vídeo e ajustes.',
          '[Versão v0.273.6](https://github.com/kenhayward/Diariz/releases/tag/v0.273.6): 2 de outubro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Meetily Análise](/pt/power-local-llm/meetily-review) — Assistente de reuniões para desktop com edição grátis e plano pago.',
          '[OpenScribe Análise](/pt/power-local-llm/openscribe-review) — Escriba médico que redige notas clínicas.',
          '[Vibe Análise](/pt/power-local-llm/vibe-transcribe-review) — App de desktop que transcreve arquivos em um computador.',
          '[Meetini Análise](/pt/power-local-llm/meetini-review) — Assistente para Mac de código fechado com recursos de IA na nuvem.',
          '[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local',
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
    title: 'Diarizレビュー：初期設定はVRAM約9GB',
    seoTitle: 'Diariz評価：初期設定はVRAM約9GB必要',
    intro: '[Diariz](https://diariz.app)は、会議を録音し、話者を区別して文字起こしし、選んだ言語モデルで要約するセルフホスト型の基盤です。開発者のワーカー文書によると、初期設定のGPUメモリ使用量は約9GBですが、トップページには記載がありません。本記事は2026年12月25日に読んだ公式サイト、リポジトリ、リリースページに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'Diarizレビュー：開発者の測定では初期設定のGPUメモリ使用量は約9GBです。自分で運用する会議文字起こしサーバーの必要条件をまとめます。',
    twitterDescription: 'Diarizは話者つきで会議を文字起こしする自社運用サーバーです。初期設定は約9GBを使うため、先にGPUを確認してください。',
    audience: '自分のサーバーで会議を文字起こししたく、事前に機材とライセンスを確認したいチームや個人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Diariz レビュー',
    targetKeywords: ['Diariz レビュー', 'Diariz インストール', 'Diariz VRAM', '会議文字起こし セルフホスト', '話者分離', 'Diariz Ollama', 'diariz.app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DiarizはDockerで自分で運用する、複数ユーザー向けの会議文字起こしサーバーです。** **開発者はRTX 3090の初期設定で、約9.2GBのGPUメモリ使用を測定しています。**',
    quickAnswerTop: {
      ja: {
        question: '8GBのグラフィックボードでDiarizは動きますか。',
        answer: '開発者の文書によると、システムメモリへのあふれを伴いながら動作します。軽減にはWhisperのmediumモデルとint8_float16が推奨されています。CPUのみでも動きますが大幅に遅くなります。',
        bullets: [
          '開発者によると、10GB以上なら初期設定はあふれずに動きます。',
          'pyannoteの利用条件に同意したHugging Faceトークンが必要です。',
          '最新リリースはv0.273.6、コードの最終更新は2026年10月16日です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイック回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'Diarizとは',
        anchor: 'what-is-diariz',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '仕組み',
        anchor: 'how-it-works',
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
            text: 'Diarizは自分でホストするサーバーで、会議音声を話者つきの文字起こし、議事録、検索できるメモに変換します。',
          },
          {
            type: 'plain-terms',
            text: '会議を録音して誰が何を言ったかを書き起こし、ファイルは自分のマシンに残します。',
          },
        ],
        items: [
          'ライセンス：AGPL-3.0。商用ライセンスも提供されています。',
          '機材：NVIDIA GPU推奨。CPUでも動作し、AMD ROCmは実験的です。',
          '要約とチャット：ローカルまたはホスト型のOpenAI互換エンドポイント。',
          '保守状況：コードの最終更新は2026年10月16日のため、更新停滞の警告はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '実機検証はしていません。ハードウェアの数値は開発者の測定です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**文字起こしの送信先：** 要約とチャットは設定したエンドポイントに本文を送ります。Ollamaなどのローカルサーバーなら自分の機材内にとどまります。',
          '**録音の同意：** 声紋は生体情報です。録音や登録ができるかは地域の法律によります。事前に同意を得てください。これは法的助言ではありません。',
          '**声紋モデル：** READMEによると、重みは研究・非商用向けに公開されたVoxCelebで学習されています。`ENABLE_SPEAKER_EMBEDDINGS=0`で無効にできます（[ワーカー文書](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)）。',
          '**ライセンス：** プロジェクトはAGPL-3.0での利用を個人・学術・非営利は無料と説明し、AGPLの義務を避ける営利利用向けに商用ライセンスを提供しています。',
          '**デスクトップアプリはクライアントのみ：** Windowsのトレイアプリと未署名のmacOSベータ版は、稼働中のDiarizサーバーが必要です。',
        ],
      },
      overview: {
        id: 'what-is-diariz',
        title: 'Diarizとは',
        content: [
          '**DiarizはWebアプリ、API、Postgres、Redis、オブジェクトストレージ、文字起こしワーカーで構成されます。** ワーカーはlarge-v3を使うWhisperXとpyannoteで話者を分離し、任意の声紋機能で登録済みの人を認識します。',
          'ライブ文字起こし、議事録とアクション項目、文字起こしへのチャット、フォルダと共有ルーム、REST API、Claude向けの組み込みMCPサーバーもあります。画面は英語、フランス語、ドイツ語、スペイン語です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**導入はDocker Composeです。リポジトリを複製して`.env`を記入し、deployフォルダで`docker compose up -d`を実行します。**'],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': 'サーバー',
            '内容': 'Docker Compose。Webは8081番、APIは8080番ポート',
          },
          {
            '項目': 'GPU',
            '内容': 'Container Toolkit入りのNVIDIA。CPUモードは大幅に低速',
          },
          {
            '項目': 'Windowsクライアント',
            '内容': 'リリースページのトレイアプリ用インストーラ',
          },
          {
            '項目': 'macOSクライアント',
            '内容': '未署名のメニューバーアプリ（ベータ）',
          },
          {
            '項目': '料金',
            '内容': 'AGPL-3.0で無料。商用ライセンスは要問い合わせ',
          },
          {
            '項目': '公式サイト',
            '内容': '[diariz.app](https://diariz.app)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHub](https://github.com/kenhayward/Diariz)',
          },
        ],
        note: '最新リリースは2026年10月2日のv0.273.6、コードの最終更新は2026年10月16日です。v0.273.6の添付はWindows版インストーラのみです。',
      },
      features: {
        id: 'how-it-works',
        title: '仕組み',
        content: ['**音声を録音またはアップロードすると、ワーカーが文字起こしし、言語モデルが要約します。**'],
        items: [
          '**録音。** ブラウザのマイク、システム音声、ファイルの取り込み。録音はサーバーへ随時送られます。',
          '**文字起こし。** 話者と単語単位の時刻つきで、編集できます。',
          '**検索。** キーワード検索。埋め込みの接続先を設定すると意味検索も使えます。',
          '**権限。** アカウント、グループ、権限を管理します。APIと自動化は管理者が有効にするまで無効で、Claude向けMCPは初期状態で有効です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応環境', 'ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Meetily](/ja/power-local-llm/meetily-review)',
            '対応環境': 'macOS, Windows, Linux',
            'ライセンス': 'MIT',
            '主な違い': '無料版と有料版があるデスクトップ向け会議アシスタントです。',
          },
          {
            'アプリ': '[OpenScribe](/ja/power-local-llm/openscribe-review)',
            '対応環境': 'macOS, Windows, Linux',
            'ライセンス': 'MIT',
            '主な違い': '診療記録を下書きする医療向けスクライブです。',
          },
          {
            'アプリ': '[Vibe](/ja/power-local-llm/vibe-transcribe-review)',
            '対応環境': 'macOS, Windows, Linux',
            'ライセンス': 'MIT',
            '主な違い': '1台のPCでファイルを文字起こしするデスクトップアプリです。',
          },
          {
            'アプリ': '[Meetini](/ja/power-local-llm/meetini-review)',
            '対応環境': 'macOS (Apple silicon)',
            'ライセンス': 'プロプライエタリ',
            '主な違い': 'クラウドのAI機能を持つ非公開ソースのMac向けアシスタントです。',
          },
        ],
        note: 'いずれもDiarizと比較検証していません。ライセンスと対応環境は各プロジェクトで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '音声はサーバーの外に出ますか。',
            a: '開発者によると全体が自分の機材で動きます。文字起こし本文は設定したモデルの接続先に送られるため、ホスト型サービスは受け取ります。',
          },
          {
            q: 'どのモデル利用権が必要ですか。',
            a: '利用制限のあるpyannoteモデルの条件に同意したうえで、Hugging Faceトークンが必要です。',
          },
          {
            q: '企業は無料で使えますか。',
            a: 'AGPL-3.0には固有の条件があり、それを避けたい営利利用者には商用ライセンスが案内されています。業務利用の前に両方を確認してください。',
          },
          {
            q: 'Linux向けデスクトップアプリはありますか。',
            a: 'インストーラはありません。READMEはChromeやEdgeからWebアプリを入れる方法を案内しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '会議の文字起こしを自分のサーバーで行いたく、適切なNVIDIA GPUがあるか低速なCPU処理を受け入れられる、技術に慣れた個人や小規模組織に向きます。ワンクリックのアプリではありません。仕事で使う前にライセンス、声紋の条件、録音の同意を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Diariz公式サイト](https://diariz.app)：機能、ダウンロード、ライセンス（2026年12月25日閲覧）。',
          '[README](https://github.com/kenhayward/Diariz)：構成、ライセンス、MCP。',
          '[ワーカー文書](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)：GPUメモリの測定と調整。',
          '[リリースv0.273.6](https://github.com/kenhayward/Diariz/releases/tag/v0.273.6)：2026年10月2日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Meetily レビュー](/ja/power-local-llm/meetily-review)：無料版と有料版があるデスクトップ向け会議アシスタントです。',
          '[OpenScribe レビュー](/ja/power-local-llm/openscribe-review)：診療記録を下書きする医療向けスクライブです。',
          '[Vibe レビュー](/ja/power-local-llm/vibe-transcribe-review)：1台のPCでファイルを文字起こしするデスクトップアプリです。',
          '[Meetini レビュー](/ja/power-local-llm/meetini-review)：クラウドのAI機能を持つ非公開ソースのMac向けアシスタントです。',
          '[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの全カタログ',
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
    title: 'Diariz 评测：默认设置约需 9 GB 显存',
    seoTitle: 'Diariz评测：默认设置约需9GB显存才能运行',
    intro: '[Diariz](https://diariz.app) 是一个自托管平台，可录制会议、区分说话人进行转写，并用你选择的语言模型生成摘要。开发者的转写组件文档称，默认设置下显存占用约 9 GB，首页并未给出这一数字。本文依据 2026年12月25日查阅的官网、代码仓库和版本页面撰写；PromptQuorum 未安装也未测试。',
    metaDescription: 'Diariz 评测：开发者实测默认设置约占用 9 GB 显存。本文说明这款自托管会议转写服务器在部署前需要哪些硬件和模型访问权限，以及许可证要注意什么。',
    twitterDescription: 'Diariz 是带说话人区分的自托管会议转写服务。默认约占 9 GB 显存，请先确认显卡。',
    audience: '想在自己的服务器上转写会议，并希望事先核对硬件与许可证的团队和个人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Diariz 评测',
    targetKeywords: ['Diariz 评测', 'Diariz 安装', 'Diariz 显存', '自托管会议转写', '说话人分离', 'Diariz Ollama', 'diariz.app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Diariz 是用 Docker 自行运行的多用户会议转写服务器。** **开发者在 RTX 3090 上以默认设置实测显存占用约 9.2 GB。**',
    quickAnswerTop: {
      zh: {
        question: '8 GB 显卡能运行 Diariz 吗？',
        answer: '开发者文档称可以，但会有一部分溢出到系统内存，并建议用 Whisper 的 medium 模型和 int8_float16 来减少溢出。仅用 CPU 也能运行，但慢得多。',
        bullets: [
          '开发者称 10 GB 及以上可无溢出运行默认设置。',
          '需要接受 pyannote 条款的 Hugging Face 令牌。',
          '最新版本 v0.273.6；代码最后更新于 2026年10月16日。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'Diariz 是什么',
        anchor: 'what-is-diariz',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '工作原理',
        anchor: 'how-it-works',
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
            text: 'Diariz 是自托管服务器，把会议音频转成带说话人的文字稿、会议纪要和可搜索笔记。',
          },
          {
            type: 'plain-terms',
            text: '它录下会议，记录谁说了什么，并把文件保存在你自己的机器上。',
          },
        ],
        items: [
          '许可证：AGPL-3.0，另提供商业许可。',
          '硬件：建议 NVIDIA 显卡；CPU 可用；AMD ROCm 为实验性支持。',
          '摘要与聊天：任意兼容 OpenAI 的接口，本地或托管均可。',
          '维护状态：代码最后更新于 2026年10月16日，因此没有停更提示。',
        ],
        callouts: [
          {
            type: 'note',
            text: '未做实机测试：硬件数据为开发者自测结果。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**文字稿的去向：** 摘要和聊天会把文本发送到你配置的接口。使用 Ollama 等本地服务可让其留在自己的硬件上。',
          '**录音同意：** 声纹属于生物识别数据。能否录音或登记他人取决于当地法律，请事先征得同意。本文不构成法律建议。',
          '**声纹模型：** README 称其权重用 VoxCeleb 训练，该数据集面向研究与非商业用途。可用 `ENABLE_SPEAKER_EMBEDDINGS=0` 关闭（[组件文档](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)）。',
          '**许可证：** 项目称 AGPL-3.0 下个人、学术和非营利使用免费，并为希望免除 AGPL 义务的营利使用提供商业许可。',
          '**桌面应用只是客户端：** Windows 托盘应用和未签名的 macOS 测试版都需要一台运行中的 Diariz 服务器。',
        ],
      },
      overview: {
        id: 'what-is-diariz',
        title: 'Diariz 是什么',
        content: [
          '**Diariz 由网页应用、API、Postgres、Redis、对象存储和转写组件组成。** 转写组件使用 large-v3 的 WhisperX 和 pyannote 区分说话人，可选声纹功能能在以后的录音中识别已登记的人。',
          '另有实时转写、纪要与待办、基于文字稿的聊天、文件夹与共享房间、REST API，以及面向 Claude 的内置 MCP 服务器。界面提供英语、法语、德语和西班牙语。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**通过 Docker Compose 部署：克隆仓库，填写 `.env`，然后在 deploy 目录运行 `docker compose up -d`。**'],
        columns: ['项目', '说明'],
        rows: [
          {
            '项目': '服务器',
            '说明': 'Docker Compose；网页端口 8081，API 端口 8080',
          },
          {
            '项目': '显卡',
            '说明': 'NVIDIA 并安装 Container Toolkit；CPU 模式慢得多',
          },
          {
            '项目': 'Windows 客户端',
            '说明': '版本页面提供的托盘应用安装包',
          },
          {
            '项目': 'macOS 客户端',
            '说明': '菜单栏应用，测试版，未签名',
          },
          {
            '项目': '价格',
            '说明': 'AGPL-3.0 下免费；商业许可需联系',
          },
          {
            '项目': '官网',
            '说明': '[diariz.app](https://diariz.app)',
          },
          {
            '项目': '源代码',
            '说明': '[GitHub](https://github.com/kenhayward/Diariz)',
          },
        ],
        note: '最新版本为 2026年10月2日的 v0.273.6；代码最后更新于 2026年10月16日。v0.273.6 仅附带 Windows 安装包。',
      },
      features: {
        id: 'how-it-works',
        title: '工作原理',
        content: ['**录制或上传音频，转写组件生成文字稿，语言模型生成摘要。**'],
        items: [
          '**采集。** 浏览器麦克风、系统声音或上传文件；录音会实时传到服务器。',
          '**转写。** 段落带说话人和逐词时间戳，可编辑。',
          '**搜索。** 关键词搜索；配置嵌入接口后支持语义搜索。',
          '**权限。** 账户、群组与权限管理；API 和自动化需管理员开启，面向 Claude 的 MCP 开关默认开启。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '许可证', '主要区别'],
        rows: [
          {
            '应用': '[Meetily](/zh/power-local-llm/meetily-review)',
            '平台': 'macOS, Windows, Linux',
            '许可证': 'MIT',
            '主要区别': '有免费版和付费版的桌面会议助手。',
          },
          {
            '应用': '[OpenScribe](/zh/power-local-llm/openscribe-review)',
            '平台': 'macOS, Windows, Linux',
            '许可证': 'MIT',
            '主要区别': '起草临床记录的医疗记录助手。',
          },
          {
            '应用': '[Vibe](/zh/power-local-llm/vibe-transcribe-review)',
            '平台': 'macOS, Windows, Linux',
            '许可证': 'MIT',
            '主要区别': '在单台电脑上转写文件的桌面应用。',
          },
          {
            '应用': '[Meetini](/zh/power-local-llm/meetini-review)',
            '平台': 'macOS (Apple silicon)',
            '许可证': '专有许可',
            '主要区别': '闭源的 Mac 助手，AI 功能使用云端。',
          },
        ],
        note: '以上项目均未与 Diariz 做过对比测试，请自行核对当前许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '音频会离开我的服务器吗？',
            a: '开发者称整套系统运行在你的硬件上。文字稿会发送到你设置的模型接口，因此托管服务会收到它。',
          },
          {
            q: '需要哪些模型访问权限？',
            a: '需接受受限的 pyannote 模型条款，并提供 Hugging Face 令牌。',
          },
          {
            q: '公司可以免费使用吗？',
            a: 'AGPL-3.0 有自身条件，项目要求不愿遵守这些条件的营利用户购买商业许可。用于业务前请阅读两者。',
          },
          {
            q: '有 Linux 桌面应用吗？',
            a: '没有安装包；README 建议用 Chrome 或 Edge 安装网页应用。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '适合熟悉技术、想在自有服务器上转写会议，并且有合适的 NVIDIA 显卡或能接受缓慢 CPU 处理的个人或小团队。它不是一键安装的应用。工作中使用前，请核对许可证、声纹条款和录音同意。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Diariz 官网](https://diariz.app)：功能、下载与许可，2026年12月25日查阅。',
          '[README](https://github.com/kenhayward/Diariz)：架构、许可、MCP。',
          '[转写组件文档](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)：显存实测与调优。',
          '[v0.273.6 版本页](https://github.com/kenhayward/Diariz/releases/tag/v0.273.6)：2026年10月2日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Meetily 评测](/zh/power-local-llm/meetily-review)：有免费版和付费版的桌面会议助手。',
          '[OpenScribe 评测](/zh/power-local-llm/openscribe-review)：起草临床记录的医疗记录助手。',
          '[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review)：在单台电脑上转写文件的桌面应用。',
          '[Meetini 评测](/zh/power-local-llm/meetini-review)：闭源的 Mac 助手，AI 功能使用云端。',
          '[本地 AI 应用目录](/zh/directory)：本地 AI 工具完整目录',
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
    title: 'مراجعة Diariz: الإعدادات الافتراضية تتطلب نحو 9 GB',
    seoTitle: 'مراجعة Diariz: الافتراضي يحتاج نحو 9 GB من الذاكرة',
    intro: '[Diariz](https://diariz.app) منصة مستضافة ذاتيًا تسجّل الاجتماعات وتفرّغها مع تمييز المتحدثين وتلخّصها بنموذج لغوي تختاره. يقدّر دليل وحدة التفريغ لدى المطوّر استهلاك ذاكرة الرسوميات بنحو 9 GB في الإعدادات الافتراضية، وهو رقم لا يظهر في الصفحة الرئيسية. تستند هذه المراجعة إلى الموقع والمستودع وصفحات الإصدارات كما قُرئت في 25 ديسمبر 2026، ولم يثبّته PromptQuorum ولم يختبره.',
    metaDescription: 'مراجعة Diariz: يقيس المطوّر نحو 9 GB من ذاكرة الرسوميات بالإعدادات الافتراضية. تعرّف على متطلبات خادم التفريغ المستضاف ذاتيًا.',
    twitterDescription: 'Diariz خادم ذاتي لتفريغ الاجتماعات مع تمييز المتحدثين. تحقق من بطاقة الرسوميات أولًا: نحو 9 GB افتراضيًا.',
    audience: 'الفرق والأفراد الراغبون في تفريغ الاجتماعات على خادمهم مع التحقق مسبقًا من العتاد والرخصة.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Diariz',
    targetKeywords: [
      'مراجعة Diariz',
      'تثبيت Diariz',
      'ذاكرة Diariz',
      'تفريغ اجتماعات مستضاف ذاتيًا',
      'تمييز المتحدثين',
      'Diariz Ollama',
      'diariz.app',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Diariz خادم تفريغ اجتماعات متعدد المستخدمين تشغّله بنفسك عبر Docker.** **قاس المطوّر استهلاك نحو 9.2 GB من ذاكرة الرسوميات بالإعدادات الافتراضية على RTX 3090.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Diariz على بطاقة رسوميات بسعة 8 GB؟',
        answer: 'نعم مع فيض إلى ذاكرة النظام بحسب دليل المطوّر، ويقترح نموذج Whisper المتوسط medium وint8_float16 لتقليله. ويعمل بالمعالج وحده لكنه أبطأ بكثير.',
        bullets: [
          'من 10 GB فأكثر تعمل الإعدادات الافتراضية دون فيض بحسب المطوّر.',
          'يلزم رمز Hugging Face بعد قبول شروط pyannote.',
          'أحدث إصدار v0.273.6، وآخر تحديث للشيفرة في 16 أكتوبر 2026.',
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
        label: 'ما هو Diariz؟',
        anchor: 'what-is-diariz',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'كيف يعمل',
        anchor: 'how-it-works',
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
            text: 'Diariz خادم تستضيفه يحوّل صوت الاجتماعات إلى نصوص تحدد المتحدثين ومحاضر وملاحظات قابلة للبحث.',
          },
          {
            type: 'plain-terms',
            text: 'يسجّل اجتماعاتك ويدوّن من قال ماذا ويحفظ الملفات على جهازك.',
          },
        ],
        items: [
          'الرخصة: AGPL-3.0 مع رخصة تجارية متاحة.',
          'العتاد: يوصى ببطاقة NVIDIA، ويعمل بالمعالج، ودعم AMD ROCm تجريبي.',
          'الملخصات والمحادثة: أي نقطة وصول متوافقة مع OpenAI، محلية أو مستضافة.',
          'الصيانة: آخر تحديث للشيفرة في 16 أكتوبر 2026، فلا ينطبق تحذير المشاريع المتوقفة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم نجرّبه عمليًا: أرقام العتاد قياسات المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**وجهة النص المفرَّغ:** ترسله الملخصات والمحادثة إلى نقطة الوصول التي تحددها. ويبقيه خادم محلي مثل Ollama على عتادك.',
          '**الموافقة على التسجيل:** بصمات الصوت بيانات حيوية. جواز تسجيل شخص أو إضافته يتوقف على قانون بلدك، فاحصل على موافقته أولًا. هذا ليس استشارة قانونية.',
          '**نموذج بصمة الصوت:** يذكر ملف README أن أوزانه دُرّبت على VoxCeleb المنشورة للبحث والاستخدام غير التجاري. ويمكن إيقافه بالإعداد `ENABLE_SPEAKER_EMBEDDINGS=0` ([دليل الوحدة](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)).',
          '**الرخصة:** يصف المشروع الاستخدام برخصة AGPL-3.0 بأنه مجاني للأغراض الشخصية والأكاديمية وغير الربحية، ويعرض رخصة تجارية للاستخدام الربحي دون التزامات AGPL.',
          '**تطبيقات سطح المكتب عملاء فقط:** تطبيق Windows في شريط المهام ونسخة macOS التجريبية غير الموقّعة يحتاجان إلى خادم Diariz قيد التشغيل.',
        ],
      },
      overview: {
        id: 'what-is-diariz',
        title: 'ما هو Diariz؟',
        content: [
          '**يجمع Diariz تطبيق ويب وواجهة API وPostgres وRedis وتخزين كائنات ووحدة تفريغ.** تستخدم الوحدة WhisperX بنموذج large-v3 وpyannote لفصل المتحدثين، مع بصمات صوت اختيارية تتعرف على المسجَّلين.',
          'ويضيف تفريغًا مباشرًا ومحاضر ومهام ومحادثة حول النصوص ومجلدات وغرفًا مشتركة وواجهة REST وخادم MCP مدمجًا لـ Claude. الواجهة بالإنجليزية والفرنسية والألمانية والإسبانية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**التثبيت عبر Docker Compose: انسخ المستودع واملأ ملف `.env` ثم شغّل `docker compose up -d` في مجلد deploy.**',
        ],
        columns: ['البند', 'التفاصيل'],
        rows: [
          {
            'البند': 'الخادم',
            'التفاصيل': 'Docker Compose، الويب على المنفذ 8081 وواجهة API على 8080',
          },
          {
            'البند': 'بطاقة الرسوميات',
            'التفاصيل': 'NVIDIA مع Container Toolkit، ووضع المعالج أبطأ بكثير',
          },
          {
            'البند': 'عميل Windows',
            'التفاصيل': 'مثبّت تطبيق شريط المهام من صفحة الإصدار',
          },
          {
            'البند': 'عميل macOS',
            'التفاصيل': 'تطبيق شريط القوائم بنسخة تجريبية غير موقّعة',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني برخصة AGPL-3.0، والرخصة التجارية عند الطلب',
          },
          {
            'البند': 'الموقع',
            'التفاصيل': '[diariz.app](https://diariz.app)',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'التفاصيل': '[GitHub](https://github.com/kenhayward/Diariz)',
          },
        ],
        note: 'أحدث إصدار: v0.273.6 بتاريخ 2 أكتوبر 2026، وآخر تحديث للشيفرة في 16 أكتوبر 2026. يرفق الإصدار v0.273.6 مثبّت Windows فقط.',
      },
      features: {
        id: 'how-it-works',
        title: 'كيف يعمل',
        content: ['**تسجّل الصوت أو ترفعه، فتفرّغه الوحدة، ثم يلخّصه نموذج لغوي.**'],
        items: [
          '**الالتقاط.** ميكروفون المتصفح أو صوت النظام أو ملفات مرفوعة، ويُرسل التسجيل إلى الخادم أولًا بأول.',
          '**التفريغ.** مقاطع بأسماء المتحدثين وتوقيت لكل كلمة، قابلة للتحرير.',
          '**البحث.** بالكلمات، ودلالي عند ضبط نقطة وصول للتضمين.',
          '**الصلاحيات.** حسابات ومجموعات وأذونات، وتبقى API والأتمتة معطّلة حتى يفعّلها المسؤول، أما خيار MCP لـ Claude فمفعّل افتراضيًا.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[Meetily](/ar/power-local-llm/meetily-review)',
            'المنصات': 'macOS, Windows, Linux',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'مساعد اجتماعات لسطح المكتب بنسخة مجانية ومستوى مدفوع.',
          },
          {
            'التطبيق': '[OpenScribe](/ar/power-local-llm/openscribe-review)',
            'المنصات': 'macOS, Windows, Linux',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'مدوّن طبي يصوغ الملاحظات السريرية.',
          },
          {
            'التطبيق': '[Vibe](/ar/power-local-llm/vibe-transcribe-review)',
            'المنصات': 'macOS, Windows, Linux',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'تطبيق سطح مكتب يفرّغ الملفات على حاسوب واحد.',
          },
          {
            'التطبيق': '[Meetini](/ar/power-local-llm/meetini-review)',
            'المنصات': 'macOS (Apple silicon)',
            'الترخيص': 'احتكارية',
            'الفرق الرئيسي': 'مساعد لأجهزة Mac مغلق المصدر بميزات ذكاء اصطناعي سحابية.',
          },
        ],
        note: 'لم يُختبر أي منها مقابل Diariz؛ تحقق من الرخصة والمنصات الحالية لكل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يغادر الصوت خادمي؟',
            a: 'يقول المطوّر إن المنظومة تعمل على عتادك. أما النص المفرَّغ فيُرسل إلى نقطة وصول النموذج التي تحددها، فتستلمه الخدمة المستضافة.',
          },
          {
            q: 'ما صلاحية النماذج المطلوبة؟',
            a: 'رمز Hugging Face بعد قبول شروط نماذج pyannote المقيّدة.',
          },
          {
            q: 'هل يمكن للشركات استخدامه مجانًا؟',
            a: 'لرخصة AGPL-3.0 شروطها، ويطلب المشروع من المستخدمين الربحيين الذين لا يريدونها رخصة تجارية. اقرأ الاثنتين قبل الاستخدام المهني.',
          },
          {
            q: 'هل يوجد تطبيق سطح مكتب لنظام Linux؟',
            a: 'لا يوجد مثبّت، ويشير README إلى تثبيت تطبيق الويب من Chrome أو Edge.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Diariz شخصًا ملمًّا بالتقنية أو مؤسسة صغيرة تريد تفريغ الاجتماعات على خادمها ولديها بطاقة NVIDIA ملائمة أو تقبل بطء المعالج. وليس تطبيقًا يُثبّت بنقرة. تحقق من الرخصة وشروط بصمات الصوت والموافقة على التسجيل قبل استخدامه في العمل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Diariz](https://diariz.app): الميزات والتنزيل والترخيص، قُرئ في 25 ديسمبر 2026.',
          '[ملف README](https://github.com/kenhayward/Diariz): البنية والترخيص وMCP.',
          '[دليل الوحدة](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md): قياسات ذاكرة الرسوميات وضبطها.',
          '[الإصدار v0.273.6](https://github.com/kenhayward/Diariz/releases/tag/v0.273.6): 2 أكتوبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Meetily مراجعة](/ar/power-local-llm/meetily-review) — مساعد اجتماعات لسطح المكتب بنسخة مجانية ومستوى مدفوع.',
          '[OpenScribe مراجعة](/ar/power-local-llm/openscribe-review) — مدوّن طبي يصوغ الملاحظات السريرية.',
          '[Vibe مراجعة](/ar/power-local-llm/vibe-transcribe-review) — تطبيق سطح مكتب يفرّغ الملفات على حاسوب واحد.',
          '[Meetini مراجعة](/ar/power-local-llm/meetini-review) — مساعد لأجهزة Mac مغلق المصدر بميزات ذكاء اصطناعي سحابية.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي',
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
    title: 'Diariz 리뷰: 기본 설정에 VRAM 약 9GB 필요',
    seoTitle: 'Diariz 리뷰: 기본 설정에 VRAM 약 9GB 필요',
    intro: '[Diariz](https://diariz.app)는 회의를 녹음하고 화자를 구분해 전사하며 선택한 언어 모델로 요약하는 자체 호스팅 플랫폼입니다. 개발자의 워커 문서에 따르면 기본 설정의 GPU 메모리 사용량은 약 9GB인데, 첫 화면에는 이 수치가 없습니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트, 저장소, 릴리스 페이지를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Diariz 리뷰: 개발자 측정으로 기본 설정의 GPU 메모리 사용량은 약 9GB입니다. 직접 운영하는 회의 전사 서버의 요구 사항을 정리합니다.',
    twitterDescription: 'Diariz는 화자를 구분하는 자체 호스팅 회의 전사 서버입니다. 기본 설정은 약 9GB를 쓰므로 GPU를 먼저 확인하십시오.',
    audience: '자신의 서버에서 회의를 전사하려 하며 하드웨어와 라이선스를 먼저 확인하려는 팀과 개인.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Diariz 리뷰',
    targetKeywords: ['Diariz 리뷰', 'Diariz 설치', 'Diariz VRAM', '자체 호스팅 회의 전사', '화자 분리', 'Diariz Ollama', 'diariz.app'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Diariz는 Docker로 직접 운영하는 다중 사용자 회의 전사 서버입니다.** **개발자는 RTX 3090에서 기본 설정으로 약 9.2GB의 GPU 메모리 사용을 측정했습니다.**',
    quickAnswerTop: {
      ko: {
        question: '8GB 그래픽 카드에서 Diariz를 실행할 수 있습니까?',
        answer: '개발자 문서에 따르면 시스템 메모리로 일부 넘치면서 동작하며, 이를 줄이려면 Whisper medium 모델과 int8_float16이 권장됩니다. CPU만으로도 동작하지만 훨씬 느립니다.',
        bullets: [
          '개발자에 따르면 10GB 이상이면 기본 설정이 넘침 없이 동작합니다.',
          'pyannote 약관에 동의한 Hugging Face 토큰이 필요합니다.',
          '최신 릴리스는 v0.273.6이며 코드 최종 업데이트는 2026년 10월 16일입니다.',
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
        label: 'Diariz란',
        anchor: 'what-is-diariz',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '작동 방식',
        anchor: 'how-it-works',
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
            text: 'Diariz는 직접 호스팅하는 서버로, 회의 음성을 화자가 표시된 전사문, 회의록, 검색 가능한 메모로 바꿉니다.',
          },
          {
            type: 'plain-terms',
            text: '회의를 녹음해 누가 무슨 말을 했는지 적고 파일을 자신의 장비에 보관합니다.',
          },
        ],
        items: [
          '라이선스: AGPL-3.0이며 상업 라이선스도 제공합니다.',
          '하드웨어: NVIDIA GPU 권장, CPU도 동작, AMD ROCm은 실험적 지원.',
          '요약과 채팅: 로컬 또는 호스팅 OpenAI 호환 엔드포인트.',
          '유지보수: 코드 최종 업데이트가 2026년 10월 16일이므로 방치 경고는 해당하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '직접 사용해 보지 않았습니다. 하드웨어 수치는 개발자의 측정값입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**전사문의 전송처:** 요약과 채팅은 설정한 엔드포인트로 본문을 보냅니다. Ollama 같은 로컬 서버를 쓰면 자신의 장비에 남습니다.',
          '**녹음 동의:** 성문은 생체 정보입니다. 타인을 녹음하거나 등록할 수 있는지는 거주지 법에 따라 다르므로 먼저 동의를 받으십시오. 이는 법률 자문이 아닙니다.',
          '**성문 모델:** README에 따르면 가중치는 연구 및 비상업용으로 공개된 VoxCeleb로 학습되었습니다. `ENABLE_SPEAKER_EMBEDDINGS=0`으로 끌 수 있습니다([워커 문서](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md)).',
          '**라이선스:** 프로젝트는 AGPL-3.0 사용이 개인, 학술, 비영리에는 무료라고 설명하며 AGPL 의무를 피하려는 영리 사용에는 상업 라이선스를 제공합니다.',
          '**데스크톱 앱은 클라이언트일 뿐:** Windows 트레이 앱과 서명되지 않은 macOS 베타는 실행 중인 Diariz 서버가 필요합니다.',
        ],
      },
      overview: {
        id: 'what-is-diariz',
        title: 'Diariz란',
        content: [
          '**Diariz는 웹 앱, API, Postgres, Redis, 객체 저장소, 전사 워커로 구성됩니다.** 워커는 large-v3 기반 WhisperX와 pyannote로 화자를 분리하며, 선택 기능인 성문이 등록된 사람을 알아봅니다.',
          '실시간 전사, 회의록과 할 일, 전사문 채팅, 폴더와 공유 공간, REST API, Claude용 내장 MCP 서버도 있습니다. 화면 언어는 영어, 프랑스어, 독일어, 스페인어입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**설치는 Docker Compose 방식입니다. 저장소를 복제하고 `.env`를 작성한 뒤 deploy 폴더에서 `docker compose up -d`를 실행합니다.**',
        ],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': '서버',
            '내용': 'Docker Compose, 웹 8081 포트, API 8080 포트',
          },
          {
            '항목': 'GPU',
            '내용': 'Container Toolkit을 갖춘 NVIDIA, CPU 모드는 훨씬 느림',
          },
          {
            '항목': 'Windows 클라이언트',
            '내용': '릴리스 페이지의 트레이 앱 설치 파일',
          },
          {
            '항목': 'macOS 클라이언트',
            '내용': '서명되지 않은 메뉴 막대 앱(베타)',
          },
          {
            '항목': '가격',
            '내용': 'AGPL-3.0으로 무료, 상업 라이선스는 문의',
          },
          {
            '항목': '공식 사이트',
            '내용': '[diariz.app](https://diariz.app)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub](https://github.com/kenhayward/Diariz)',
          },
        ],
        note: '최신 릴리스는 2026년 10월 2일의 v0.273.6이며 코드 최종 업데이트는 2026년 10월 16일입니다. v0.273.6에는 Windows 설치 파일만 첨부되어 있습니다.',
      },
      features: {
        id: 'how-it-works',
        title: '작동 방식',
        content: ['**음성을 녹음하거나 올리면 워커가 전사하고 언어 모델이 요약합니다.**'],
        items: [
          '**수집.** 브라우저 마이크, 시스템 음성, 파일 업로드를 지원하며 녹음은 서버로 바로 전송됩니다.',
          '**전사.** 화자와 단어별 시각이 붙은 구간을 편집할 수 있습니다.',
          '**검색.** 키워드 검색, 임베딩 엔드포인트를 설정하면 의미 검색.',
          '**권한.** 계정, 그룹, 권한을 관리하며 API와 자동화는 관리자가 켜기 전까지 꺼져 있고 Claude용 MCP는 기본으로 켜져 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['앱', '플랫폼', '라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[Meetily](/ko/power-local-llm/meetily-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '라이선스': 'MIT',
            '주요 차이': '무료판과 유료 등급이 있는 데스크톱 회의 도우미입니다.',
          },
          {
            '앱': '[OpenScribe](/ko/power-local-llm/openscribe-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '라이선스': 'MIT',
            '주요 차이': '진료 기록 초안을 작성하는 의료용 스크라이브입니다.',
          },
          {
            '앱': '[Vibe](/ko/power-local-llm/vibe-transcribe-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '라이선스': 'MIT',
            '주요 차이': '한 대의 컴퓨터에서 파일을 전사하는 데스크톱 앱입니다.',
          },
          {
            '앱': '[Meetini](/ko/power-local-llm/meetini-review)',
            '플랫폼': 'macOS (Apple silicon)',
            '라이선스': '독점 라이선스',
            '주요 차이': '클라우드 AI 기능을 쓰는 비공개 소스 Mac 도우미입니다.',
          },
        ],
        note: '어느 프로젝트도 Diariz와 비교 시험하지 않았습니다. 라이선스와 플랫폼은 각 프로젝트에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '음성이 서버 밖으로 나갑니까?',
            a: '개발자에 따르면 전체가 자신의 하드웨어에서 동작합니다. 전사문은 설정한 모델 엔드포인트로 전송되므로 호스팅 서비스는 이를 받습니다.',
          },
          {
            q: '어떤 모델 접근 권한이 필요합니까?',
            a: '접근이 제한된 pyannote 모델의 약관에 동의한 뒤 Hugging Face 토큰이 필요합니다.',
          },
          {
            q: '기업도 무료로 쓸 수 있습니까?',
            a: 'AGPL-3.0에는 자체 조건이 있으며, 이를 원하지 않는 영리 사용자에게는 상업 라이선스를 안내합니다. 업무에 쓰기 전에 둘 다 읽으십시오.',
          },
          {
            q: 'Linux 데스크톱 앱이 있습니까?',
            a: '설치 파일은 없으며 README는 Chrome이나 Edge에서 웹 앱을 설치하는 방법을 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '회의 전사를 자신의 서버에서 하려 하고 적합한 NVIDIA 카드가 있거나 느린 CPU 처리를 감수할 수 있는 기술 친화적인 개인이나 소규모 조직에 맞습니다. 클릭 한 번으로 설치하는 앱은 아닙니다. 업무에 쓰기 전에 라이선스, 성문 조건, 녹음 동의를 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Diariz 공식 사이트](https://diariz.app): 기능, 다운로드, 라이선스, 2026년 12월 25일 확인.',
          '[README](https://github.com/kenhayward/Diariz): 구조, 라이선스, MCP.',
          '[워커 문서](https://github.com/kenhayward/Diariz/blob/main/src/Diariz.Worker/README.md): GPU 메모리 측정과 조정.',
          '[릴리스 v0.273.6](https://github.com/kenhayward/Diariz/releases/tag/v0.273.6): 2026년 10월 2일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Meetily 리뷰](/ko/power-local-llm/meetily-review) — 무료판과 유료 등급이 있는 데스크톱 회의 도우미입니다.',
          '[OpenScribe 리뷰](/ko/power-local-llm/openscribe-review) — 진료 기록 초안을 작성하는 의료용 스크라이브입니다.',
          '[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review) — 한 대의 컴퓨터에서 파일을 전사하는 데스크톱 앱입니다.',
          '[Meetini 리뷰](/ko/power-local-llm/meetini-review) — 클라우드 AI 기능을 쓰는 비공개 소스 Mac 도우미입니다.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록',
        ],
      },
    },
  },
}
