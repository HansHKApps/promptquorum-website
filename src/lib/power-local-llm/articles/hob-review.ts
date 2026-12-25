// Hob (Frigade) Review. Slug: hob-review. Sources read 2026-12-25, no hands-on testing: hob.chat, GitHub README, docs/README.md,
// docs/plugins/connectors.md, catalog/catalog.json, app/src/main/updates.ts, releases API (v0.2.6, 2026-10-30), issue tracker.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    originalSource: 'https://hob.chat',
    nugget: {
      angle: 'connected MCP servers are not sandboxed',
      fact: 'The project documentation says MCP servers added as connectors are not sandboxed and that Hob says so before connecting one.',
      sourceUrl: 'https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md',
      readDate: '2026-12-25',
    },
    title: 'Hob Review: Local File Agent, MCP Is Not Sandboxed',
    seoTitle: 'Hob Review: Local File Agent, MCP Is Not Sandboxed',
    intro: '[Hob](https://hob.chat) is a free, MIT-licensed desktop assistant from Frigade that runs open-weight models on your own computer and works on your files: documents, spreadsheets, PDFs and photos. The latest release, 0.2.6, is dated 30 October 2026. This review rests on the project website, documentation, source and issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested Hob.',
    metaDescription: 'Hob review: a free local AI assistant that reads and edits your files. Its code sandbox does not cover MCP connectors, so check what you connect.',
    twitterDescription: 'Hob runs open-weight models on your computer and works on your files. See the hardware needs, what goes online and the MCP caveat.',
    audience: 'People who want a local AI assistant that works on their files without setting up models by hand.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hob review',
    targetKeywords: [
      'hob review',
      'hob chat app',
      'hob frigade',
      'local ai assistant for files',
      'offline ai coworker',
      'local chatgpt alternative',
      'hob mcp',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'gpt-oss',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'Windows PC',
      'Linux PC',
      '8 GB RAM',
    ],
    leadAnswerBlock: '**Hob is a free, open-source desktop assistant that picks a model for your computer and works on your files locally.** **The catch: MCP servers you add as connectors are not sandboxed, and web access, which includes package installs, goes online until you turn it off.**',
    quickAnswerTop: {
      en: {
        question: 'Does Hob run offline?',
        answer: 'Chats and work with files already on your computer can, according to the project. Downloading models and updates, web search, package installs and online connectors need a connection.',
        bullets: [
          'Free, with no account or subscription.',
          'Runs on llama.cpp on your own hardware.',
          'At least 8 GB of memory is required.',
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
        label: 'Before You Install Hob',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Hob?',
        anchor: 'what-is-hob',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features Stated by the Project',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Limits and What We Did Not Verify',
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
            text: 'Hob is a desktop assistant that runs open-weight models locally and can read, create and change files in folders you share with it.',
          },
          {
            type: 'plain-terms',
            text: 'You tell it what to do with your documents, and a model on your own computer does the work instead of a cloud service.',
          },
        ],
        items: [
          'Maintenance: version 0.2.6 was released on 30 October 2026; no later commit was listed on 25 December.',
          'Maker: Frigade, per the README.',
          'Licence: MIT; the catalog lists its models as Apache 2.0.',
          'Hardware: 8 GB of memory or more; Macs need Apple silicon.',
          'Caveat: added MCP servers run without a sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project’s own site, documentation and repository. PromptQuorum has not installed or tested Hob, so answer quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Hob',
        content: '**Check your memory and disk space, and decide which connectors you trust.**',
        items: [
          'Memory and disk: the [website](https://hob.chat) asks for at least 8 GB of RAM and 10 to 25 GB of free space, or about 75 GB for the largest model.',
          'Connectors: the [connector documentation](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md) says MCP servers are not sandboxed; add only servers you trust.',
          'Windows: the website says the app is not yet signed with a Microsoft certificate, so Windows shows a warning on first launch.',
          'Known problems, as user reports: open issues describe [chat errors on Windows 11](https://github.com/FrigadeHQ/hob/issues/18) and [web search failing on Windows 11](https://github.com/FrigadeHQ/hob/issues/24).',
          'Alternatives: [Jan](/power-local-llm/jan-review) for a chat app with local models, [GPT4All](/power-local-llm/gpt4all-review) for chat over local documents, [LM Studio](/power-local-llm/lm-studio-review) to choose and serve models yourself.',
        ],
        note: 'An issue report is a user’s account, not a confirmed defect.',
      },
      overview: {
        id: 'what-is-hob',
        title: 'What Is Hob?',
        content: [
          '**Hob is meant to do tasks, not only chat:** it works on attached files and on project folders, runs Python, draws charts, reads PDFs and looks at images.',
          'It checks your hardware and downloads a model from a curated list, among them Gemma 4 on most computers and gpt-oss 120B on workstations. A household spirit from English folklore gave the app its name.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Hob is distributed as a ready-made download for Apple silicon Macs, Windows and Linux.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS',
            'How to get it': '[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/hob/releases/latest), Apple silicon only',
          },
          {
            Option: 'Windows',
            'How to get it': '[Hob-windows-x64.exe](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Option: 'Linux',
            'How to get it': '[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, MIT',
          },
          {
            Option: 'Website',
            'How to get it': '[hob.chat](https://hob.chat)',
          },
          {
            Option: 'Source code',
            'How to get it': '[FrigadeHQ/hob](https://github.com/FrigadeHQ/hob), MIT',
          },
        ],
        note: 'The model is downloaded after the app itself. Installed copies update themselves; on Linux only the AppImage can.',
      },
      features: {
        id: 'key-features',
        title: 'Features Stated by the Project',
        content: [
          '**These are the project’s descriptions; none was tested here.**',
        ],
        items: [
          '**Files and projects:** work on attached files or folders, with approval before changes and undo for tasks.',
          '**Code:** Python with common data libraries, sandboxed to the chat’s folder.',
          '**Images and PDFs:** reads photos, screenshots and scanned PDFs; form filling on Mac.',
          '**Web:** searches through a metasearch engine that runs on your computer.',
          '**Dictation and languages:** speech to text on the device, and an interface in 32 languages.',
          '**Plugins:** skills, Python tools and MCP connectors, including .mcpb bundles.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**According to the [documentation](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md), chats and files stay on your machine and there is no telemetry.** Hob goes online to download models and check for new ones, and, while Web access is on, to search, fetch data for code and install Python packages from PyPI.',
          'The [update code](https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts) also checks GitHub for new versions, downloads them in the background and installs them when you quit. Connectors you add go online when used. We found no privacy policy on hob.chat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project’s statements and a reading of one source file. PromptQuorum has not audited the code or inspected network traffic.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limits and What We Did Not Verify',
        items: [
          '**Answer quality.** Not tested; the project says smaller computers get a lighter model.',
          '**Sandbox strength.** Not tested; an open issue questions it on Windows when Hob runs elevated.',
          '**Your own model files.** We found no documented way to load them; models come from the project’s list.',
          '**Ollama or other servers.** We found no documented connection to an existing local model server.',
          '**Mac PDF features elsewhere.** The documentation lists form filling for Mac only.',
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
            App: '[Jan](/power-local-llm/jan-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0 (variant)',
            'Key difference': 'Chat app with a choice of local models and optional cloud providers',
          },
          {
            App: '[GPT4All](/power-local-llm/gpt4all-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Chat over local documents; no repository update since May 2025',
          },
          {
            App: '[LM Studio](/power-local-llm/lm-studio-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / proprietary',
            'Key difference': 'Model browser and local server; closed source',
          },
        ],
        note: 'Based on our own reviews of those apps; we have not compared the four side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Hob free?',
            a: 'Yes. The app is MIT-licensed, with no account or subscription; services you connect may charge their own fees.',
          },
          {
            q: 'Which computers does it support?',
            a: 'Apple silicon Macs, Windows PCs and Linux, with at least 8 GB of memory according to the website.',
          },
          {
            q: 'How do I remove it?',
            a: 'Use Settings, Files & storage, Remove Hob. On Mac and Linux, deleting only the app leaves the models behind.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Hob fits people who want a local assistant that works on files and do not want to choose models themselves. Add connectors with care, and turn Web access off if nothing may go out. It is not for Intel Macs or for people who want to run their own model files.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Hob website](https://hob.chat), read 25 December 2026.',
          '[README](https://github.com/FrigadeHQ/hob#readme), [documentation](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md) and [connector documentation](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md).',
          '[Release list](https://github.com/FrigadeHQ/hob/releases) and [open issues](https://github.com/FrigadeHQ/hob/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Jan](/power-local-llm/jan-review) — desktop chat with local models.',
          '[GPT4All](/power-local-llm/gpt4all-review) — chat over local documents.',
          '[LM Studio](/power-local-llm/lm-studio-review) — local model browser and server.',
          '[Local AI Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Hob Review: Local File Agent, MCP Is Not Sandboxed',
      description: 'Hob review: a free local AI assistant that reads and edits your files. Its code sandbox does not cover MCP connectors, so check what you connect.',
      url: 'https://www.promptquorum.com/power-local-llm/hob-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/author/hans-kuepper',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Hob',
        },
        {
          '@type': 'Thing',
          name: 'Local AI assistant',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/hob-review',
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
          name: 'Hob Review',
          item: 'https://www.promptquorum.com/power-local-llm/hob-review',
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
    theme: 'Easiest Desktop Apps',
    title: 'Hob Review: Lokaler Datei-Agent, MCP ohne Sandbox',
    seoTitle: 'Hob Review: Lokaler Datei-Agent, MCP ohne Sandbox',
    intro: '[Hob](https://hob.chat) ist ein kostenloser Desktop-Assistent von Frigade unter MIT-Lizenz, der offene Modelle auf dem eigenen Rechner ausführt und mit Ihren Dateien arbeitet: Dokumente, Tabellen, PDFs und Fotos. Die neueste Version 0.2.6 ist vom 30. Oktober 2026. Grundlage sind Website, Dokumentation, Quellcode und Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat Hob weder installiert noch getestet.',
    metaDescription: 'Hob Review: kostenloser lokaler KI-Assistent für Ihre Dateien. Die Code-Sandbox gilt nicht für MCP-Konnektoren, also prüfen Sie, was Sie anbinden.',
    twitterDescription: 'Hob führt offene Modelle auf Ihrem Rechner aus und arbeitet mit Ihren Dateien. Hardwarebedarf, Netzzugriffe und der MCP-Vorbehalt.',
    audience: 'Menschen, die einen lokalen KI-Assistenten für ihre Dateien wollen, ohne Modelle selbst einzurichten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hob review',
    targetKeywords: [
      'hob review',
      'hob chat app',
      'hob frigade',
      'lokaler ki assistent dateien',
      'offline ki assistent',
      'chatgpt alternative lokal',
      'hob mcp',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'gpt-oss',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'Windows PC',
      'Linux PC',
      '8 GB RAM',
    ],
    leadAnswerBlock: '**Hob ist ein kostenloser Open-Source-Desktop-Assistent, der ein Modell für Ihren Rechner wählt und lokal mit Ihren Dateien arbeitet.** **Der Haken: Als Konnektor hinzugefügte MCP-Server laufen ohne Sandbox, und der Webzugriff samt Paketinstallation geht online, bis Sie ihn abschalten.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Hob offline?',
        answer: 'Chats und die Arbeit mit vorhandenen Dateien laut Projekt ja. Modell-Downloads, Updates, Websuche, Paketinstallationen und Online-Konnektoren brauchen eine Verbindung.',
        bullets: [
          'Kostenlos, ohne Konto und Abo.',
          'Läuft mit llama.cpp auf eigener Hardware.',
          'Mindestens 8 GB Arbeitsspeicher sind nötig.',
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
        label: 'Vor der Installation von Hob',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Hob?',
        anchor: 'what-is-hob',
      },
      {
        label: 'Download und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Projekt',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Grenzen und was wir nicht geprüft haben',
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
            text: 'Hob ist ein Desktop-Assistent, der offene Modelle lokal ausführt und Dateien in freigegebenen Ordnern lesen, erstellen und ändern kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie sagen, was mit Ihren Unterlagen passieren soll, und ein Modell auf Ihrem Rechner erledigt es statt eines Cloud-Dienstes.',
          },
        ],
        items: [
          'Pflege: Version 0.2.6 erschien am 30. Oktober 2026; am 25. Dezember war kein späterer Commit gelistet.',
          'Hersteller: Frigade laut README.',
          'Lizenz: MIT; der Katalog führt seine Modelle unter Apache 2.0.',
          'Hardware: ab 8 GB Arbeitsspeicher; Macs brauchen Apple Silicon.',
          'Vorbehalt: hinzugefügte MCP-Server laufen ohne Sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Dokumentation und Repository des Projekts. PromptQuorum hat Hob weder installiert noch getestet; Antwortqualität und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Hob',
        content: '**Prüfen Sie Arbeitsspeicher und Speicherplatz und entscheiden Sie, welchen Konnektoren Sie trauen.**',
        items: [
          'Speicher: Die [Website](https://hob.chat) verlangt mindestens 8 GB RAM und 10 bis 25 GB freien Platz, für das größte Modell etwa 75 GB.',
          'Konnektoren: Laut [Konnektor-Dokumentation](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md) laufen MCP-Server ohne Sandbox; binden Sie nur vertrauenswürdige an.',
          'Windows: Laut Website ist die App noch nicht mit einem Microsoft-Zertifikat signiert, daher warnt Windows beim ersten Start.',
          'Bekannte Probleme laut Nutzerberichten: Offene Issues melden [Chatfehler unter Windows 11](https://github.com/FrigadeHQ/hob/issues/18) und eine [ausfallende Websuche unter Windows 11](https://github.com/FrigadeHQ/hob/issues/24).',
          'Alternativen: [Jan](/de/power-local-llm/jan-review) als Chat-App mit lokalen Modellen, [GPT4All](/de/power-local-llm/gpt4all-review) für Chat mit lokalen Dokumenten, [LM Studio](/de/power-local-llm/lm-studio-review), um Modelle selbst zu wählen und bereitzustellen.',
        ],
        note: 'Ein Issue ist der Bericht eines Nutzers, kein bestätigter Fehler.',
      },
      overview: {
        id: 'what-is-hob',
        title: 'Was ist Hob?',
        content: [
          '**Hob soll Aufgaben erledigen, nicht nur chatten:** Es arbeitet mit angehängten Dateien und Projektordnern, führt Python aus, zeichnet Diagramme, liest PDFs und betrachtet Bilder.',
          'Es prüft Ihre Hardware und lädt ein Modell aus einer kuratierten Liste, darunter Gemma 4 für die meisten Rechner und gpt-oss 120B für Workstations. Der Name stammt von einem Hausgeist der englischen Folklore.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Installation',
        content: [
          '**Hob wird als fertiger Download für Macs mit Apple Silicon, Windows und Linux angeboten.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'macOS',
            'So erhalten Sie es': '[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/hob/releases/latest), nur Apple Silicon',
          },
          {
            Option: 'Windows',
            'So erhalten Sie es': '[Hob-windows-x64.exe](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Option: 'Linux',
            'So erhalten Sie es': '[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos, MIT',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[hob.chat](https://hob.chat)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[FrigadeHQ/hob](https://github.com/FrigadeHQ/hob), MIT',
          },
        ],
        note: 'Das Modell wird nach der App selbst geladen. Installierte Versionen aktualisieren sich; unter Linux kann das nur das AppImage.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projekt',
        content: [
          '**Dies sind Angaben des Projekts; nichts davon wurde hier getestet.**',
        ],
        items: [
          '**Dateien und Projekte:** Arbeit mit Anhängen oder Ordnern, mit Rückfrage vor Änderungen und Rückgängig je Aufgabe.',
          '**Code:** Python mit gängigen Datenbibliotheken, auf den Ordner des Chats beschränkt.',
          '**Bilder und PDFs:** liest Fotos, Screenshots und gescannte PDFs; Formulare ausfüllen auf dem Mac.',
          '**Web:** Suche über eine Metasuchmaschine, die auf Ihrem Rechner läuft.',
          '**Diktat und Sprachen:** Spracherkennung auf dem Gerät und eine Oberfläche in 32 Sprachen.',
          '**Plugins:** Skills, Python-Werkzeuge und MCP-Konnektoren, auch .mcpb-Pakete.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Dokumentation](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md) bleiben Chats und Dateien auf Ihrem Rechner, ohne Telemetrie.** Online geht Hob, um Modelle zu laden und neue zu prüfen, und bei aktivem Webzugriff für Suche, Daten für Code und Python-Pakete von PyPI.',
          'Der [Update-Code](https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts) fragt zudem GitHub nach neuen Versionen, lädt sie im Hintergrund und installiert sie beim Beenden. Hinzugefügte Konnektoren gehen bei Nutzung online. Eine Datenschutzerklärung fanden wir auf hob.chat nicht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Projekts und die Lektüre einer Quelldatei. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Grenzen und was wir nicht geprüft haben',
        items: [
          '**Antwortqualität.** Nicht getestet; laut Projekt erhalten kleinere Rechner ein leichteres Modell.',
          '**Stärke der Sandbox.** Nicht getestet; ein offenes Issue hinterfragt sie unter Windows, wenn Hob mit erhöhten Rechten läuft.',
          '**Eigene Modelldateien.** Wir fanden keinen dokumentierten Weg, sie zu laden; Modelle kommen aus der Liste des Projekts.',
          '**Ollama oder andere Server.** Eine Anbindung an einen vorhandenen lokalen Modellserver ist nicht dokumentiert.',
          '**Mac-PDF-Funktionen anderswo.** Das Ausfüllen von Formularen nennt die Dokumentation nur für den Mac.',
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
            App: '[Jan](/de/power-local-llm/jan-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0 (Variante)',
            'Wichtigster Unterschied': 'Chat-App mit Wahl lokaler Modelle und optionalen Cloud-Anbietern',
          },
          {
            App: '[GPT4All](/de/power-local-llm/gpt4all-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Chat mit lokalen Dokumenten; seit Mai 2025 kein Repository-Update',
          },
          {
            App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / proprietär',
            'Wichtigster Unterschied': 'Modellbrowser und lokaler Server; nicht quelloffen',
          },
        ],
        note: 'Auf Basis unserer eigenen Reviews dieser Apps; wir haben die vier nicht direkt verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Hob kostenlos?',
            a: 'Ja. Die App steht unter MIT, ohne Konto und Abo; angebundene Dienste können eigene Gebühren verlangen.',
          },
          {
            q: 'Welche Rechner werden unterstützt?',
            a: 'Macs mit Apple Silicon, Windows-PCs und Linux, laut Website ab 8 GB Arbeitsspeicher.',
          },
          {
            q: 'Wie entferne ich Hob?',
            a: 'Über Einstellungen, Dateien und Speicher, Hob entfernen. Auf Mac und Linux bleiben beim bloßen Löschen der App die Modelle zurück.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Hob passt zu Menschen, die einen lokalen Assistenten für Dateien wollen und Modelle nicht selbst wählen möchten. Konnektoren mit Bedacht hinzufügen und den Webzugriff abschalten, wenn nichts hinausgehen darf. Nichts für Intel-Macs oder eigene Modelldateien.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Hob-Website](https://hob.chat), gelesen am 25. Dezember 2026.',
          '[README](https://github.com/FrigadeHQ/hob#readme), [Dokumentation](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md) und [Konnektor-Dokumentation](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md).',
          '[Release-Liste](https://github.com/FrigadeHQ/hob/releases) und [offene Issues](https://github.com/FrigadeHQ/hob/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Jan](/de/power-local-llm/jan-review) — Desktop-Chat mit lokalen Modellen.',
          '[GPT4All](/de/power-local-llm/gpt4all-review) — Chat mit lokalen Dokumenten.',
          '[LM Studio](/de/power-local-llm/lm-studio-review) — Lokaler Modellbrowser und Server.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Hob : agent local pour vos fichiers, MCP sans bac à sable',
    seoTitle: 'Hob : agent local de fichiers, MCP sans bac à sable',
    intro: '[Hob](https://hob.chat) est un assistant de bureau gratuit sous licence MIT, édité par Frigade, qui exécute des modèles à poids ouverts sur votre ordinateur et travaille sur vos fichiers : documents, tableurs, PDF et photos. La dernière version, 0.2.6, date du 30 octobre 2026. Cette analyse repose sur le site, la documentation, le code et les tickets, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Hob.',
    metaDescription: 'Hob : assistant d’IA local gratuit qui travaille sur vos fichiers. Le bac à sable du code ne couvre pas les connecteurs MCP, à vérifier avant usage.',
    twitterDescription: 'Hob exécute des modèles ouverts sur votre ordinateur et travaille sur vos fichiers. Matériel, connexions et réserve sur MCP.',
    audience: 'Personnes qui veulent un assistant d’IA local pour leurs fichiers sans configurer elles-mêmes des modèles.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hob avis',
    targetKeywords: [
      'hob avis',
      'hob chat application',
      'hob frigade',
      'assistant ia local fichiers',
      'assistant ia hors ligne',
      'alternative locale chatgpt',
      'hob mcp',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'gpt-oss',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'Windows PC',
      'Linux PC',
      '8 GB RAM',
    ],
    leadAnswerBlock: '**Hob est un assistant de bureau gratuit et open source qui choisit un modèle pour votre machine et travaille localement sur vos fichiers.** **Le point à connaître : les serveurs MCP ajoutés comme connecteurs ne sont pas isolés, et l’accès web, installation de paquets comprise, va en ligne tant que vous ne le coupez pas.**',
    quickAnswerTop: {
      fr: {
        question: 'Hob fonctionne-t-il hors ligne ?',
        answer: 'Pour les conversations et les fichiers déjà présents, oui selon le projet. Les modèles, les mises à jour, la recherche web, les paquets et les connecteurs en ligne exigent une connexion.',
        bullets: [
          'Gratuit, sans compte ni abonnement.',
          'S’appuie sur llama.cpp sur votre matériel.',
          'Au moins 8 Go de mémoire sont nécessaires.',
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
        label: 'Avant d’installer Hob',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Hob ?',
        anchor: 'what-is-hob',
      },
      {
        label: 'Téléchargement et installation',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions annoncées par le projet',
        anchor: 'key-features',
      },
      {
        label: 'Circulation des données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites et points non vérifiés',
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
            text: 'Hob est un assistant de bureau qui exécute des modèles ouverts en local et peut lire, créer et modifier des fichiers dans les dossiers partagés.',
          },
          {
            type: 'plain-terms',
            text: 'Vous dites quoi faire de vos documents, et un modèle sur votre ordinateur s’en charge au lieu d’un service cloud.',
          },
        ],
        items: [
          'Suivi : la version 0.2.6 date du 30 octobre 2026 ; aucun commit plus récent le 25 décembre.',
          'Éditeur : Frigade, selon le README.',
          'Licence : MIT ; le catalogue classe ses modèles sous Apache 2.0.',
          'Matériel : 8 Go de mémoire au moins ; Mac avec Apple Silicon.',
          'Réserve : les serveurs MCP ajoutés tournent sans bac à sable.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, la documentation et le dépôt du projet. PromptQuorum n’a ni installé ni testé Hob ; qualité des réponses et vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Hob',
        content: '**Vérifiez mémoire et disque, et décidez à quels connecteurs vous faites confiance.**',
        items: [
          'Mémoire et disque : le [site](https://hob.chat) demande au moins 8 Go de RAM et 10 à 25 Go libres, environ 75 Go pour le plus gros modèle.',
          'Connecteurs : la [documentation des connecteurs](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md) indique que les serveurs MCP ne sont pas isolés ; n’ajoutez que des serveurs fiables.',
          'Windows : selon le site, l’application n’est pas encore signée avec un certificat Microsoft, d’où un avertissement au premier lancement.',
          'Problèmes connus, signalés par des utilisateurs : des tickets ouverts décrivent des [erreurs de conversation sous Windows 11](https://github.com/FrigadeHQ/hob/issues/18) et une [recherche web en échec sous Windows 11](https://github.com/FrigadeHQ/hob/issues/24).',
          'Alternatives : [Jan](/fr/power-local-llm/jan-review) pour discuter avec des modèles locaux, [GPT4All](/fr/power-local-llm/gpt4all-review) pour vos documents locaux, [LM Studio](/fr/power-local-llm/lm-studio-review) pour choisir et servir les modèles.',
        ],
        note: 'Un ticket est le récit d’un utilisateur, pas un défaut confirmé.',
      },
      overview: {
        id: 'what-is-hob',
        title: 'Qu’est-ce que Hob ?',
        content: [
          '**Hob vise à accomplir des tâches, pas seulement à discuter :** il travaille sur des pièces jointes et des dossiers de projet, exécute du Python, trace des graphiques, lit les PDF et regarde les images.',
          'Il examine votre matériel et télécharge un modèle d’une liste choisie, dont Gemma 4 sur la plupart des machines et gpt-oss 120B sur les stations de travail. Son nom vient d’un esprit domestique du folklore anglais.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement et installation',
        content: [
          '**Hob est distribué en téléchargement prêt à l’emploi pour Mac Apple Silicon, Windows et Linux.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'macOS',
            'Comment l’obtenir': '[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/hob/releases/latest), Apple Silicon uniquement',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[Hob-windows-x64.exe](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': '[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, MIT',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[hob.chat](https://hob.chat)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[FrigadeHQ/hob](https://github.com/FrigadeHQ/hob), MIT',
          },
        ],
        note: 'Le modèle se télécharge après l’application. Les copies installées se mettent à jour ; sous Linux, seul l’AppImage le peut.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées par le projet',
        content: [
          '**Ce sont les descriptions du projet ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Fichiers et projets :** travail sur des pièces jointes ou des dossiers, avec accord avant modification et annulation par tâche.',
          '**Code :** Python avec les bibliothèques de données courantes, limité au dossier de la conversation.',
          '**Images et PDF :** lit photos, captures et PDF numérisés ; remplissage de formulaires sur Mac.',
          '**Web :** recherche via un métamoteur qui tourne sur votre ordinateur.',
          '**Dictée et langues :** reconnaissance vocale sur l’appareil et interface en 32 langues.',
          '**Extensions :** skills, outils Python et connecteurs MCP, paquets .mcpb compris.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: [
          '**Selon la [documentation](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md), conversations et fichiers restent sur votre machine, sans télémétrie.** Hob va en ligne pour télécharger des modèles et en chercher de nouveaux et, si l’accès web est activé, pour la recherche, les données du code et les paquets PyPI.',
          'Le [code de mise à jour](https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts) interroge aussi GitHub, télécharge les nouvelles versions en arrière-plan et les installe à la fermeture. Les connecteurs ajoutés vont en ligne à l’usage. Nous n’avons trouvé aucune politique de confidentialité sur hob.chat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet et la lecture d’un fichier source. PromptQuorum n’a ni audité le code ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites et points non vérifiés',
        items: [
          '**Qualité des réponses.** Non testée ; le projet dit que les petites machines reçoivent un modèle plus léger.',
          '**Solidité du bac à sable.** Non testée ; un ticket ouvert la questionne sous Windows quand Hob tourne avec des droits élevés.',
          '**Vos fichiers de modèles.** Aucun moyen documenté de les charger ; les modèles viennent de la liste du projet.',
          '**Ollama ou autres serveurs.** Aucune connexion documentée à un serveur de modèles local existant.',
          '**Fonctions PDF du Mac ailleurs.** La documentation ne cite le remplissage de formulaires que sur Mac.',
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
            Application: '[Jan](/fr/power-local-llm/jan-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0 (variante)',
            'Différence principale': 'Chat avec choix de modèles locaux et fournisseurs cloud en option',
          },
          {
            Application: '[GPT4All](/fr/power-local-llm/gpt4all-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Chat sur documents locaux ; dépôt inchangé depuis mai 2025',
          },
          {
            Application: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / propriétaire',
            'Différence principale': 'Explorateur de modèles et serveur local ; code fermé',
          },
        ],
        note: 'D’après nos propres analyses de ces applications ; nous ne les avons pas comparées côte à côte.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Hob est-il gratuit ?',
            a: 'Oui. L’application est sous MIT, sans compte ni abonnement ; les services connectés peuvent facturer leurs frais.',
          },
          {
            q: 'Quelles machines sont prises en charge ?',
            a: 'Les Mac Apple Silicon, les PC Windows et Linux, avec au moins 8 Go de mémoire selon le site.',
          },
          {
            q: 'Comment le désinstaller ?',
            a: 'Réglages, Fichiers et stockage, Supprimer Hob. Sur Mac et Linux, supprimer seulement l’application laisse les modèles.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Hob convient à qui veut un assistant local pour ses fichiers sans choisir soi-même les modèles. Ajoutez les connecteurs avec prudence et coupez l’accès web si rien ne doit sortir. Ce n’est pas pour les Mac Intel ni pour vos propres fichiers de modèles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Hob](https://hob.chat), lu le 25 décembre 2026.',
          '[README](https://github.com/FrigadeHQ/hob#readme), [documentation](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md) et [documentation des connecteurs](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md).',
          '[Liste des versions](https://github.com/FrigadeHQ/hob/releases) et [tickets ouverts](https://github.com/FrigadeHQ/hob/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Jan](/fr/power-local-llm/jan-review) — chat de bureau avec modèles locaux.',
          '[GPT4All](/fr/power-local-llm/gpt4all-review) — chat sur documents locaux.',
          '[LM Studio](/fr/power-local-llm/lm-studio-review) — explorateur de modèles et serveur local.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Hob: agente local de archivos, pero MCP sin sandbox',
    seoTitle: 'Hob: agente local de archivos, pero MCP sin sandbox',
    intro: '[Hob](https://hob.chat) es un asistente de escritorio gratuito con licencia MIT, de Frigade, que ejecuta modelos de pesos abiertos en tu ordenador y trabaja con tus archivos: documentos, hojas de cálculo, PDF y fotos. La última versión, 0.2.6, es del 30 de octubre de 2026. Esta reseña se basa en la web, la documentación, el código y las incidencias, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Hob.',
    metaDescription: 'Hob: asistente de IA local y gratuito que trabaja con tus archivos. El sandbox del código no cubre los conectores MCP, así que revisa qué conectas.',
    twitterDescription: 'Hob ejecuta modelos abiertos en tu ordenador y trabaja con tus archivos. Hardware, conexiones y la advertencia sobre MCP.',
    audience: 'Quien quiere un asistente de IA local para sus archivos sin configurar modelos a mano.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hob reseña',
    targetKeywords: [
      'hob reseña',
      'hob chat app',
      'hob frigade',
      'asistente ia local archivos',
      'asistente ia sin conexión',
      'alternativa local a chatgpt',
      'hob mcp',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'gpt-oss',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'Windows PC',
      'Linux PC',
      '8 GB RAM',
    ],
    leadAnswerBlock: '**Hob es un asistente de escritorio gratuito y de código abierto que elige un modelo para tu equipo y trabaja en local con tus archivos.** **El detalle importante: los servidores MCP que añadas como conectores no van en sandbox, y el acceso web, incluida la instalación de paquetes, sale a internet hasta que lo desactives.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Hob sin conexión?',
        answer: 'Según el proyecto, sí para chatear y trabajar con archivos que ya tienes. Descargar modelos y actualizaciones, buscar en la web, instalar paquetes y usar conectores en línea requiere conexión.',
        bullets: [
          'Gratis, sin cuenta ni suscripción.',
          'Funciona con llama.cpp en tu hardware.',
          'Necesita al menos 8 GB de memoria.',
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
        label: 'Antes de instalar Hob',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Hob?',
        anchor: 'what-is-hob',
      },
      {
        label: 'Descarga e instalación',
        anchor: 'get-it',
      },
      {
        label: 'Funciones que declara el proyecto',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Límites y lo que no verificamos',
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
            text: 'Hob es un asistente de escritorio que ejecuta modelos abiertos en local y puede leer, crear y cambiar archivos en las carpetas que compartas.',
          },
          {
            type: 'plain-terms',
            text: 'Le dices qué hacer con tus documentos y un modelo en tu ordenador lo hace en lugar de un servicio en la nube.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.2.6 es del 30 de octubre de 2026; el 25 de diciembre no figuraba ningún commit posterior.',
          'Autor: Frigade, según el README.',
          'Licencia: MIT; el catálogo marca sus modelos como Apache 2.0.',
          'Hardware: 8 GB de memoria o más; los Mac necesitan Apple Silicon.',
          'Advertencia: los servidores MCP añadidos no van en sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, la documentación y el repositorio del proyecto. PromptQuorum no ha instalado ni probado Hob; no se valoran calidad ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Hob',
        content: '**Revisa memoria y disco y decide en qué conectores confías.**',
        items: [
          'Memoria y disco: la [web](https://hob.chat) pide al menos 8 GB de RAM y de 10 a 25 GB libres, unos 75 GB para el modelo mayor.',
          'Conectores: la [documentación de conectores](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md) dice que los servidores MCP no van en sandbox; añade solo los de confianza.',
          'Windows: según la web, la app aún no está firmada con un certificado de Microsoft, por lo que Windows avisa al primer arranque.',
          'Problemas conocidos, según usuarios: hay incidencias abiertas sobre [errores de chat en Windows 11](https://github.com/FrigadeHQ/hob/issues/18) y [fallos de la búsqueda web en Windows 11](https://github.com/FrigadeHQ/hob/issues/24).',
          'Alternativas: [Jan](/es/power-local-llm/jan-review) para chatear con modelos locales, [GPT4All](/es/power-local-llm/gpt4all-review) para tus documentos, [LM Studio](/es/power-local-llm/lm-studio-review) para elegir y servir modelos tú mismo.',
        ],
        note: 'Una incidencia es el relato de un usuario, no un fallo confirmado.',
      },
      overview: {
        id: 'what-is-hob',
        title: '¿Qué es Hob?',
        content: [
          '**Hob busca hacer tareas, no solo conversar:** trabaja con archivos adjuntos y carpetas de proyecto, ejecuta Python, dibuja gráficos, lee PDF y mira imágenes.',
          'Analiza tu hardware y descarga un modelo de una lista seleccionada, entre ellos Gemma 4 en la mayoría de equipos y gpt-oss 120B en estaciones de trabajo. El nombre viene de un duende doméstico del folclore inglés.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Descarga e instalación',
        content: [
          '**Hob se distribuye como descarga lista para Mac con Apple Silicon, Windows y Linux.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'macOS',
            'Cómo conseguirlo': '[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/hob/releases/latest), solo Apple Silicon',
          },
          {
            Opción: 'Windows',
            'Cómo conseguirlo': '[Hob-windows-x64.exe](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Opción: 'Linux',
            'Cómo conseguirlo': '[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Opción: 'Precio',
            'Cómo conseguirlo': 'Gratis, MIT',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[hob.chat](https://hob.chat)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[FrigadeHQ/hob](https://github.com/FrigadeHQ/hob), MIT',
          },
        ],
        note: 'El modelo se descarga después de la app. Las copias instaladas se actualizan solas; en Linux solo puede hacerlo el AppImage.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones que declara el proyecto',
        content: [
          '**Son descripciones del proyecto; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Archivos y proyectos:** trabajo con adjuntos o carpetas, con aprobación antes de cambiar y deshacer por tarea.',
          '**Código:** Python con las bibliotecas de datos habituales, limitado a la carpeta del chat.',
          '**Imágenes y PDF:** lee fotos, capturas y PDF escaneados; rellena formularios en Mac.',
          '**Web:** busca con un metabuscador que se ejecuta en tu ordenador.',
          '**Dictado e idiomas:** voz a texto en el equipo e interfaz en 32 idiomas.',
          '**Complementos:** skills, herramientas Python y conectores MCP, incluidos paquetes .mcpb.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la [documentación](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md), chats y archivos se quedan en tu equipo y no hay telemetría.** Hob se conecta para descargar modelos y buscar nuevos y, con el acceso web activado, para buscar, obtener datos para el código e instalar paquetes de PyPI.',
          'El [código de actualización](https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts) además consulta GitHub, descarga las versiones nuevas en segundo plano y las instala al cerrar. Los conectores que añadas salen a internet al usarse. No encontramos política de privacidad en hob.chat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto y la lectura de un archivo fuente. PromptQuorum no ha auditado el código ni inspeccionado el tráfico.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Límites y lo que no verificamos',
        items: [
          '**Calidad de las respuestas.** No probada; el proyecto dice que los equipos pequeños reciben un modelo más ligero.',
          '**Solidez del sandbox.** No probada; una incidencia abierta la cuestiona en Windows si Hob se ejecuta con privilegios elevados.',
          '**Tus propios modelos.** No encontramos forma documentada de cargarlos; salen de la lista del proyecto.',
          '**Ollama u otros servidores.** No hay conexión documentada con un servidor de modelos local que ya tengas.',
          '**Funciones PDF de Mac en otros sistemas.** La documentación solo cita rellenar formularios en Mac.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Aplicación: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0 (variante)',
            'Diferencia principal': 'Chat con modelos locales a elegir y proveedores en la nube opcionales',
          },
          {
            Aplicación: '[GPT4All](/es/power-local-llm/gpt4all-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Chat con documentos locales; repositorio sin cambios desde mayo de 2025',
          },
          {
            Aplicación: '[LM Studio](/es/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / propietaria',
            'Diferencia principal': 'Explorador de modelos y servidor local; código cerrado',
          },
        ],
        note: 'Según nuestras propias reseñas de esas apps; no las hemos comparado una junto a otra.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Hob?',
            a: 'Sí. La app es MIT, sin cuenta ni suscripción; los servicios que conectes pueden cobrar lo suyo.',
          },
          {
            q: '¿Qué equipos admite?',
            a: 'Mac con Apple Silicon, PC con Windows y Linux, con al menos 8 GB de memoria según la web.',
          },
          {
            q: '¿Cómo lo elimino?',
            a: 'En Ajustes, Archivos y almacenamiento, Eliminar Hob. En Mac y Linux, borrar solo la app deja los modelos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Hob encaja si quieres un asistente local para tus archivos sin elegir modelos. Añade conectores con cuidado y desactiva el acceso web si nada debe salir. No es para Mac con Intel ni para usar tus propios archivos de modelo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Hob](https://hob.chat), leída el 25 de diciembre de 2026.',
          '[README](https://github.com/FrigadeHQ/hob#readme), [documentación](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md) y [documentación de conectores](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md).',
          '[Lista de versiones](https://github.com/FrigadeHQ/hob/releases) e [incidencias abiertas](https://github.com/FrigadeHQ/hob/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Jan](/es/power-local-llm/jan-review) — chat de escritorio con modelos locales.',
          '[GPT4All](/es/power-local-llm/gpt4all-review) — chat con documentos locales.',
          '[LM Studio](/es/power-local-llm/lm-studio-review) — explorador de modelos y servidor local.',
          '[Directorio de software de IA local](/es/directory) — más herramientas de IA local.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Hob: agente local de arquivos, mas MCP sem sandbox',
    seoTitle: 'Hob: agente local de arquivos, mas MCP sem sandbox',
    intro: 'O [Hob](https://hob.chat) é um assistente de desktop gratuito sob licença MIT, da Frigade, que roda modelos de pesos abertos no seu computador e trabalha com seus arquivos: documentos, planilhas, PDFs e fotos. A versão mais recente, 0.2.6, é de 30 de outubro de 2026. Esta análise se baseia no site, na documentação, no código e nas issues, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Hob.',
    metaDescription: 'Hob: assistente de IA local e grátis que trabalha com seus arquivos. O sandbox do código não cobre os conectores MCP, então confira o que conectar.',
    twitterDescription: 'O Hob roda modelos abertos no seu computador e trabalha com seus arquivos. Hardware, conexões e o alerta sobre MCP.',
    audience: 'Quem quer um assistente de IA local para os próprios arquivos sem configurar modelos manualmente.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'hob análise',
    targetKeywords: [
      'hob análise',
      'hob chat app',
      'hob frigade',
      'assistente ia local arquivos',
      'assistente ia offline',
      'alternativa local ao chatgpt',
      'hob mcp',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'gpt-oss',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'Windows PC',
      'Linux PC',
      '8 GB RAM',
    ],
    leadAnswerBlock: '**O Hob é um assistente de desktop gratuito e de código aberto que escolhe um modelo para o seu computador e trabalha localmente com seus arquivos.** **O porém: servidores MCP adicionados como conectores não rodam em sandbox, e o acesso à web, incluindo instalação de pacotes, fica online até você desligar.**',
    quickAnswerTop: {
      pt: {
        question: 'O Hob funciona offline?',
        answer: 'Segundo o projeto, sim para conversar e trabalhar com arquivos já no computador. Baixar modelos e atualizações, buscar na web, instalar pacotes e usar conectores online exige conexão.',
        bullets: [
          'Grátis, sem conta nem assinatura.',
          'Roda com llama.cpp no seu hardware.',
          'Precisa de pelo menos 8 GB de memória.',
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
        label: 'Antes de instalar o Hob',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Hob?',
        anchor: 'what-is-hob',
      },
      {
        label: 'Download e instalação',
        anchor: 'get-it',
      },
      {
        label: 'Recursos declarados pelo projeto',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Limites e o que não verificamos',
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
            text: 'O Hob é um assistente de desktop que roda modelos abertos localmente e pode ler, criar e alterar arquivos nas pastas que você compartilhar.',
          },
          {
            type: 'plain-terms',
            text: 'Você diz o que fazer com seus documentos e um modelo no seu computador faz o trabalho no lugar de um serviço de nuvem.',
          },
        ],
        items: [
          'Manutenção: a versão 0.2.6 é de 30 de outubro de 2026; em 25 de dezembro não havia commit posterior.',
          'Criador: Frigade, segundo o README.',
          'Licença: MIT; o catálogo lista os modelos como Apache 2.0.',
          'Hardware: 8 GB de memória ou mais; no Mac, Apple Silicon.',
          'Alerta: servidores MCP adicionados rodam sem sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no site, na documentação e no repositório do projeto. A PromptQuorum não instalou nem testou o Hob; qualidade e velocidade não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Hob',
        content: '**Confira memória e disco e decida em quais conectores você confia.**',
        items: [
          'Memória e disco: o [site](https://hob.chat) pede ao menos 8 GB de RAM e de 10 a 25 GB livres, cerca de 75 GB para o maior modelo.',
          'Conectores: a [documentação de conectores](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md) diz que servidores MCP não rodam em sandbox; adicione só os confiáveis.',
          'Windows: segundo o site, o app ainda não é assinado com certificado da Microsoft, então o Windows avisa na primeira execução.',
          'Problemas conhecidos, relatados por usuários: há issues abertas sobre [erros de chat no Windows 11](https://github.com/FrigadeHQ/hob/issues/18) e [falha na busca web no Windows 11](https://github.com/FrigadeHQ/hob/issues/24).',
          'Alternativas: [Jan](/pt/power-local-llm/jan-review) para conversar com modelos locais, [GPT4All](/pt/power-local-llm/gpt4all-review) para seus documentos, [LM Studio](/pt/power-local-llm/lm-studio-review) para escolher e servir modelos você mesmo.',
        ],
        note: 'Uma issue é o relato de um usuário, não um defeito confirmado.',
      },
      overview: {
        id: 'what-is-hob',
        title: 'O que é o Hob?',
        content: [
          '**O Hob quer cumprir tarefas, não só conversar:** trabalha com anexos e pastas de projeto, executa Python, desenha gráficos, lê PDFs e olha imagens.',
          'Ele avalia o hardware e baixa um modelo de uma lista selecionada, entre eles o Gemma 4 na maioria dos computadores e o gpt-oss 120B em estações de trabalho. O nome vem de um espírito doméstico do folclore inglês.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download e instalação',
        content: [
          '**O Hob é distribuído como download pronto para Mac com Apple Silicon, Windows e Linux.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'macOS',
            'Como obter': '[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/hob/releases/latest), só Apple Silicon',
          },
          {
            Opção: 'Windows',
            'Como obter': '[Hob-windows-x64.exe](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Opção: 'Linux',
            'Como obter': '[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Grátis, MIT',
          },
          {
            Opção: 'Site',
            'Como obter': '[hob.chat](https://hob.chat)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[FrigadeHQ/hob](https://github.com/FrigadeHQ/hob), MIT',
          },
        ],
        note: 'O modelo é baixado depois do app. Cópias instaladas se atualizam sozinhas; no Linux, só o AppImage consegue.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos declarados pelo projeto',
        content: [
          '**São descrições do projeto; nenhuma foi testada aqui.**',
        ],
        items: [
          '**Arquivos e projetos:** trabalho com anexos ou pastas, com aprovação antes de mudar e desfazer por tarefa.',
          '**Código:** Python com as bibliotecas de dados comuns, restrito à pasta da conversa.',
          '**Imagens e PDFs:** lê fotos, capturas e PDFs digitalizados; preenche formulários no Mac.',
          '**Web:** busca por um metabuscador que roda no seu computador.',
          '**Ditado e idiomas:** fala para texto no aparelho e interface em 32 idiomas.',
          '**Plugins:** skills, ferramentas Python e conectores MCP, incluindo pacotes .mcpb.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a [documentação](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md), conversas e arquivos ficam na máquina e não há telemetria.** O Hob vai à rede para baixar modelos e procurar novos e, com o acesso web ligado, para buscar, obter dados para código e instalar pacotes do PyPI.',
          'O [código de atualização](https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts) também consulta o GitHub, baixa versões novas em segundo plano e as instala ao fechar. Conectores adicionados acessam a rede quando usados. Não encontramos política de privacidade no hob.chat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto e a leitura de um arquivo-fonte. A PromptQuorum não auditou o código nem inspecionou o tráfego.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites e o que não verificamos',
        items: [
          '**Qualidade das respostas.** Não testada; o projeto diz que computadores menores recebem um modelo mais leve.',
          '**Força do sandbox.** Não testada; uma issue aberta a questiona no Windows quando o Hob roda com privilégios elevados.',
          '**Seus próprios modelos.** Não achamos forma documentada de carregá-los; eles vêm da lista do projeto.',
          '**Ollama ou outros servidores.** Não há conexão documentada com um servidor de modelos local já existente.',
          '**Recursos de PDF do Mac em outros sistemas.** A documentação cita preencher formulários só no Mac.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0 (variante)',
            'Principal diferença': 'Chat com modelos locais à escolha e nuvem opcional',
          },
          {
            Aplicativo: '[GPT4All](/pt/power-local-llm/gpt4all-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Chat com documentos locais; repositório sem mudanças desde maio de 2025',
          },
          {
            Aplicativo: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / proprietária',
            'Principal diferença': 'Navegador de modelos e servidor local; código fechado',
          },
        ],
        note: 'Com base nas nossas próprias análises desses apps; não os comparamos lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Hob é grátis?',
            a: 'Sim. O app é MIT, sem conta nem assinatura; serviços conectados podem cobrar suas próprias taxas.',
          },
          {
            q: 'Quais computadores são aceitos?',
            a: 'Mac com Apple Silicon, PCs com Windows e Linux, com ao menos 8 GB de memória segundo o site.',
          },
          {
            q: 'Como remover?',
            a: 'Em Configurações, Arquivos e armazenamento, Remover Hob. No Mac e no Linux, apagar só o app deixa os modelos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Hob serve para quem quer um assistente local para arquivos sem escolher modelos. Adicione conectores com cuidado e desligue o acesso web se nada puder sair. Não é para Mac com Intel nem para usar seus próprios arquivos de modelo.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Hob](https://hob.chat), lido em 25 de dezembro de 2026.',
          '[README](https://github.com/FrigadeHQ/hob#readme), [documentação](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md) e [documentação de conectores](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md).',
          '[Lista de versões](https://github.com/FrigadeHQ/hob/releases) e [issues abertas](https://github.com/FrigadeHQ/hob/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Jan](/pt/power-local-llm/jan-review) — chat de desktop com modelos locais.',
          '[GPT4All](/pt/power-local-llm/gpt4all-review) — chat com documentos locais.',
          '[LM Studio](/pt/power-local-llm/lm-studio-review) — navegador de modelos e servidor local.',
          '[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Hobレビュー：ファイル作業は手元、MCPは隔離なし',
    seoTitle: 'Hobレビュー：ファイル作業は手元、MCPは隔離なし',
    intro: '[Hob](https://hob.chat)はFrigadeによるMITライセンスの無料デスクトップアシスタントです。オープンウェイトモデルを自分のPCで動かし、文書、表計算、PDF、写真などのファイルを扱います。最新版0.2.6は2026年10月30日公開です。本記事は2026年12月25日に公式サイト、ドキュメント、ソース、Issueを読んで作成しました。PromptQuorumはHobのインストールも動作確認もしていません。',
    metaDescription: 'Hobは手元のファイルを扱う無料のローカルAIアシスタント。コードはサンドボックス内ですが、MCPコネクタは対象外のため、接続先の確認が必要です。',
    twitterDescription: 'HobはオープンモデルをPC上で動かしファイルを扱います。必要な性能、通信内容、MCPの注意点を確認できます。',
    audience: 'モデルを自分で設定せずに、手元のファイルを扱うローカルAIアシスタントがほしい人。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Hob レビュー',
    targetKeywords: [
      'Hob レビュー',
      'Hob チャットアプリ',
      'Hob Frigade',
      'ローカルAIアシスタント ファイル',
      'オフライン AI アシスタント',
      'ChatGPT 代替 ローカル',
      'Hob MCP',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'gpt-oss',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'Windows PC',
      'Linux PC',
      '8 GB RAM',
    ],
    leadAnswerBlock: '**Hobは、PCに合うモデルを選び、手元のファイルを扱う無料のオープンソースのデスクトップアシスタントです。** **注意点は、コネクタとして追加したMCPサーバーはサンドボックス化されず、パッケージ導入を含むウェブアクセスは無効にするまで通信することです。**',
    quickAnswerTop: {
      ja: {
        question: 'Hobはオフラインで動きますか？',
        answer: 'プロジェクトによると、会話と手元にあるファイルの作業は可能です。モデルや更新の取得、ウェブ検索、パッケージ導入、オンラインのコネクタには接続が必要です。',
        bullets: [
          '無料で、アカウントもサブスクもありません。',
          'llama.cppで手元のハードウェアを使います。',
          'メモリは8GB以上が必要です。',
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
        label: 'Hobをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Hobとは？',
        anchor: 'what-is-hob',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'プロジェクトが示す機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '制約と未確認の点',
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
            text: 'Hobはオープンモデルをローカルで動かし、共有したフォルダー内のファイルを読み、作成し、変更できるデスクトップアシスタントです。',
          },
          {
            type: 'plain-terms',
            text: '書類に何をしたいか伝えると、クラウドではなく自分のPC上のモデルが作業します。',
          },
        ],
        items: [
          '保守状況：0.2.6は2026年10月30日公開。12月25日時点でそれ以降のコミットはありません。',
          '開発元：READMEによるとFrigade。',
          'ライセンス：MIT。カタログ上のモデルはApache 2.0。',
          '推奨環境：メモリ8GB以上。MacはApple Siliconが必要。',
          '注意：追加したMCPサーバーはサンドボックス外で動きます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プロジェクトのサイト、ドキュメント、リポジトリに基づきます。PromptQuorumは未検証のため、回答の質と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Hobをインストールする前に',
        content: '**メモリと空き容量を確認し、どのコネクタを信頼するか決めてください。**',
        items: [
          'メモリと容量：[公式サイト](https://hob.chat)はRAM 8GB以上と空き10〜25GB、最大モデルは約75GBを求めています。',
          'コネクタ：[コネクタの説明](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md)にはMCPサーバーはサンドボックス化されないとあります。信頼できるものだけ追加してください。',
          'Windows：サイトによるとMicrosoftの証明書で未署名のため、初回起動で警告が出ます。',
          '利用者報告の既知の問題：[Windows 11での会話エラー](https://github.com/FrigadeHQ/hob/issues/18)と[ウェブ検索の失敗](https://github.com/FrigadeHQ/hob/issues/24)が未解決です。',
          '代替：ローカルモデルと会話するなら[Jan](/ja/power-local-llm/jan-review)、手元の文書なら[GPT4All](/ja/power-local-llm/gpt4all-review)、モデルを自分で選んで配信するなら[LM Studio](/ja/power-local-llm/lm-studio-review)。',
        ],
        note: 'Issueは利用者の報告であり、確認済みの不具合ではありません。',
      },
      overview: {
        id: 'what-is-hob',
        title: 'Hobとは？',
        content: [
          '**Hobは会話だけでなく作業をこなすことを目指します。**添付ファイルやプロジェクトフォルダーを扱い、Pythonを実行し、グラフを描き、PDFや画像を読みます。',
          'ハードウェアを調べ、厳選リストからモデルを取得します。多くのPCではGemma 4、ワークステーションではgpt-oss 120Bなどです。名前はイギリスの民話に出る家の精霊に由来します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**HobはApple Silicon搭載Mac、Windows、Linux向けの配布ファイルで提供されています。**',
        ],
        columns: [
          '項目',
          '入手先・内容',
        ],
        rows: [
          {
            '項目': 'macOS',
            '入手先・内容': '[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/hob/releases/latest)（Apple Siliconのみ）',
          },
          {
            '項目': 'Windows',
            '入手先・内容': '[Hob-windows-x64.exe](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            '項目': 'Linux',
            '入手先・内容': '[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            '項目': '価格',
            '入手先・内容': '無料、MIT',
          },
          {
            '項目': '公式サイト',
            '入手先・内容': '[hob.chat](https://hob.chat)',
          },
          {
            '項目': 'ソースコード',
            '入手先・内容': '[FrigadeHQ/hob](https://github.com/FrigadeHQ/hob), MIT',
          },
        ],
        note: 'モデルはアプリ本体の後にダウンロードします。インストール版は自動更新し、LinuxではAppImageのみ対応します。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが示す機能',
        content: [
          '**以下はプロジェクトの説明で、当サイトでは検証していません。**',
        ],
        items: [
          '**ファイルとプロジェクト：**添付やフォルダーを扱い、変更前に承認を求め、作業は元に戻せます。',
          '**コード：**一般的なデータ系ライブラリ付きのPythonを、会話のフォルダーに限定して実行。',
          '**画像とPDF：**写真、画面、スキャンPDFを読み取り、Macではフォーム入力も可能。',
          '**ウェブ：**PC上で動くメタ検索エンジンで検索。',
          '**音声入力と言語：**端末上の音声認識と、32言語の画面表示。',
          '**プラグイン：**スキル、Pythonツール、MCPコネクタ（.mcpbを含む）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**[ドキュメント](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md)によると、会話とファイルは手元に残り、テレメトリーはありません。** モデルの取得と新着確認のため、またウェブアクセスが有効な間は検索、コードのデータ取得、PyPIのパッケージ導入のために通信します。',
          '[更新のコード](https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts)はGitHubで新版も確認し、裏で取得して終了時に適用します。追加したコネクタは使用時に通信します。hob.chatにプライバシーポリシーは見つかりませんでした。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはプロジェクトの説明と、ソース1ファイルの確認に基づきます。PromptQuorumはコード監査も通信調査もしていません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '制約と未確認の点',
        items: [
          '**回答の質。**未検証です。小さいPCには軽いモデルが使われるとされています。',
          '**サンドボックスの強度。**未検証です。Hobを管理者権限で動かすWindows環境について疑問を示すIssueがあります。',
          '**自分のモデルファイル。**読み込む方法は文書化されていません。モデルはプロジェクトの一覧から選ばれます。',
          '**Ollamaなど他のサーバー。**既存のローカルサーバーへの接続は文書にありません。',
          '**Mac向けPDF機能。**フォーム入力はMacのみと記載されています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache 2.0（派生）',
            '主な違い': 'ローカルモデルを選べる会話アプリ（クラウドは任意）',
          },
          {
            'アプリ': '[GPT4All](/ja/power-local-llm/gpt4all-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '手元の文書と会話。2025年5月以降リポジトリ更新なし',
          },
          {
            'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／プロプライエタリ',
            '主な違い': 'モデル閲覧とローカルサーバー（ソース非公開）',
          },
        ],
        note: '各アプリの当サイトのレビューに基づきます。4つを並べた比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Hobは無料ですか？',
            a: 'はい。MITライセンスで、アカウントもサブスクもありません。接続する外部サービスには別途料金がかかる場合があります。',
          },
          {
            q: '対応するPCは？',
            a: 'Apple Silicon搭載Mac、Windows、Linuxで、サイトではメモリ8GB以上とされています。',
          },
          {
            q: '削除するには？',
            a: '設定の「ファイルと保存」からHobを削除します。MacとLinuxではアプリを消すだけではモデルが残ります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '手元のファイルを扱うローカルアシスタントがほしく、モデル選びは任せたい人に向きます。コネクタは慎重に追加し、外に何も出したくなければウェブアクセスを切ってください。Intel Macや自作モデルを使いたい人には向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Hob公式サイト](https://hob.chat)（2026年12月25日閲覧）。',
          '[README](https://github.com/FrigadeHQ/hob#readme)、[ドキュメント](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md)、[コネクタの説明](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md)。',
          '[リリース一覧](https://github.com/FrigadeHQ/hob/releases)と[未解決のIssue](https://github.com/FrigadeHQ/hob/issues)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Jan](/ja/power-local-llm/jan-review)：ローカルモデルのデスクトップ会話アプリ。',
          '[GPT4All](/ja/power-local-llm/gpt4all-review)：手元の文書と会話。',
          '[LM Studio](/ja/power-local-llm/lm-studio-review)：ローカルのモデル閲覧とサーバー。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。',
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
    theme: 'Easiest Desktop Apps',
    title: 'Hob评测：本地文件助手，但MCP连接不在沙箱内',
    seoTitle: 'Hob评测：本地文件助手，但MCP连接不在沙箱内',
    intro: '[Hob](https://hob.chat)是Frigade推出的MIT许可免费桌面助手，在你自己的电脑上运行开放权重模型，处理文档、表格、PDF和照片等文件。最新版本0.2.6发布于2026年10月30日。本文依据2026年12月25日读取的官网、文档、源代码和Issue撰写；PromptQuorum未安装或测试过Hob。',
    metaDescription: 'Hob评测：免费的本地AI助手，可直接处理你电脑上的文件。代码在沙箱中运行，但MCP连接器不在沙箱内，接入任何服务器之前请先确认它是否可信。',
    twitterDescription: 'Hob在你的电脑上运行开放模型并处理文件。了解硬件要求、联网内容以及MCP的注意事项。',
    audience: '想要一个能处理自己文件的本地AI助手，又不想手动配置模型的人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Hob评测',
    targetKeywords: [
      'Hob评测',
      'Hob聊天应用',
      'Hob Frigade',
      '本地AI助手 文件',
      '离线AI助手',
      '本地ChatGPT替代',
      'Hob MCP',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'gpt-oss',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'Windows PC',
      'Linux PC',
      '8 GB RAM',
    ],
    leadAnswerBlock: '**Hob是一款免费开源的桌面助手，会按你的电脑挑选模型，并在本地处理文件。** **需要注意：作为连接器添加的MCP服务器不在沙箱内，网页访问（含安装软件包）在关闭之前都会联网。**',
    quickAnswerTop: {
      zh: {
        question: 'Hob能离线运行吗？',
        answer: '项目称，聊天和处理本机已有文件可以离线。下载模型和更新、网页搜索、安装软件包以及在线连接器需要网络。',
        bullets: [
          '免费，无需账号或订阅。',
          '用llama.cpp在你的硬件上运行。',
          '至少需要8GB内存。',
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
        label: '安装Hob之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Hob是什么？',
        anchor: 'what-is-hob',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '项目声明的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '限制与未核实事项',
        anchor: 'who-should-not-use',
      },
      {
        label: '同类工具与替代选择',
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
            text: 'Hob是在本地运行开放模型的桌面助手，可读取、创建和修改你共享文件夹中的文件。',
          },
          {
            type: 'plain-terms',
            text: '告诉它要对文档做什么，由你电脑上的模型完成，而不是云服务。',
          },
        ],
        items: [
          '维护情况：0.2.6发布于2026年10月30日，12月25日未见更新的提交。',
          '开发方：README称为Frigade。',
          '许可证：MIT；模型目录将模型标为Apache 2.0。',
          '硬件：内存8GB以上；Mac需要Apple Silicon。',
          '注意：添加的MCP服务器在沙箱外运行。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据项目官网、文档和仓库。PromptQuorum未安装或测试Hob，回答质量和速度未作评价。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装Hob之前',
        content: '**先确认内存和磁盘空间，并想好信任哪些连接器。**',
        items: [
          '内存与磁盘：[官网](https://hob.chat)要求至少8GB内存和10到25GB可用空间，最大模型约需75GB。',
          '连接器：[连接器文档](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md)称MCP服务器没有沙箱隔离，只添加可信的服务器。',
          'Windows：官网称应用尚未用Microsoft证书签名，首次启动会弹出警告。',
          '用户报告的已知问题：有未关闭的Issue描述[Windows 11上的聊天错误](https://github.com/FrigadeHQ/hob/issues/18)和[网页搜索失败](https://github.com/FrigadeHQ/hob/issues/24)。',
          '替代方案：与本地模型聊天可看[Jan](/zh/power-local-llm/jan-review)，处理本地文档看[GPT4All](/zh/power-local-llm/gpt4all-review)，自行挑选和部署模型看[LM Studio](/zh/power-local-llm/lm-studio-review)。',
        ],
        note: 'Issue是用户描述，并非已确认缺陷。',
      },
      overview: {
        id: 'what-is-hob',
        title: 'Hob是什么？',
        content: [
          '**Hob的目标是完成任务，而不只是聊天：**它处理附件和项目文件夹，运行Python，绘制图表，读取PDF和图片。',
          '它检测硬件后从精选清单下载模型，多数电脑使用Gemma 4，工作站可用gpt-oss 120B。名字来自英国民间传说中的家宅精灵。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Hob为Apple Silicon Mac、Windows和Linux提供现成的下载文件。**',
        ],
        columns: [
          '项目',
          '获取方式或说明',
        ],
        rows: [
          {
            '项目': 'macOS',
            '获取方式或说明': '[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/hob/releases/latest)（仅Apple Silicon）',
          },
          {
            '项目': 'Windows',
            '获取方式或说明': '[Hob-windows-x64.exe](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            '项目': 'Linux',
            '获取方式或说明': '[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            '项目': '价格',
            '获取方式或说明': '免费，MIT',
          },
          {
            '项目': '官方网站',
            '获取方式或说明': '[hob.chat](https://hob.chat)',
          },
          {
            '项目': '源代码',
            '获取方式或说明': '[FrigadeHQ/hob](https://github.com/FrigadeHQ/hob), MIT',
          },
        ],
        note: '模型在应用安装后下载。已安装版本会自动更新；Linux上只有AppImage支持。',
      },
      features: {
        id: 'key-features',
        title: '项目声明的功能',
        content: [
          '**以下为项目方描述，本站未做验证。**',
        ],
        items: [
          '**文件与项目：**处理附件或文件夹，修改前请求确认，任务可撤销。',
          '**代码：**运行带常用数据库的Python，限制在对话文件夹内。',
          '**图片与PDF：**读取照片、截图和扫描件；在Mac上可填写表单。',
          '**网页：**通过在本机运行的元搜索引擎搜索。',
          '**听写与语言：**设备端语音转文字，界面支持32种语言。',
          '**插件：**技能、Python工具和MCP连接器，含.mcpb包。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**按[文档](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md)，聊天和文件留在本机，没有遥测。** Hob会联网下载模型和检查新模型；网页访问开启时还会搜索、为代码获取数据，并从PyPI安装软件包。',
          '[更新代码](https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts)还会向GitHub查询新版本，在后台下载并在退出时安装。添加的连接器在使用时联网。我们在hob.chat上没有找到隐私政策。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目方说法及对一个源文件的阅读。PromptQuorum未审计代码，也未检查网络流量。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '限制与未核实事项',
        items: [
          '**回答质量。**未测试；项目称配置较低的电脑使用更轻的模型。',
          '**沙箱强度。**未测试；有未关闭的Issue质疑Windows下以提升权限运行时的隔离。',
          '**自有模型文件。**未找到载入方法的文档，模型来自项目清单。',
          '**Ollama等服务器。**没有连接现有本地模型服务器的说明。',
          '**Mac上的PDF功能。**文档称表单填写仅限Mac。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代选择',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／Apache 2.0（变体）',
            '主要区别': '可选本地模型的聊天应用，云服务可选',
          },
          {
            '应用': '[GPT4All](/zh/power-local-llm/gpt4all-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／MIT',
            '主要区别': '与本地文档对话；仓库自2025年5月后未更新',
          },
          {
            '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／专有',
            '主要区别': '模型浏览与本地服务器；闭源',
          },
        ],
        note: '依据本站对这些应用的评测，未做并排比较。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Hob免费吗？',
            a: '是的。MIT许可，无需账号或订阅；你接入的服务可能另行收费。',
          },
          {
            q: '支持哪些电脑？',
            a: 'Apple Silicon Mac、Windows电脑和Linux，官网称内存至少8GB。',
          },
          {
            q: '如何卸载？',
            a: '在设置的“文件与存储”中选择删除Hob。在Mac和Linux上只删应用会留下模型。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '想要处理文件的本地助手、又不想自己选模型的人适合Hob。谨慎添加连接器，若不允许任何数据外出，请关闭网页访问。不适合Intel Mac用户或想使用自有模型文件的人。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Hob官网](https://hob.chat)，2026年12月25日读取。',
          '[README](https://github.com/FrigadeHQ/hob#readme)、[文档](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md)与[连接器文档](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md)。',
          '[版本列表](https://github.com/FrigadeHQ/hob/releases)与[未关闭的Issue](https://github.com/FrigadeHQ/hob/issues)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Jan](/zh/power-local-llm/jan-review)：本地模型桌面聊天应用。',
          '[GPT4All](/zh/power-local-llm/gpt4all-review)：与本地文档对话。',
          '[LM Studio](/zh/power-local-llm/lm-studio-review)：本地模型浏览与服务器。',
          '[本地AI软件目录](/zh/directory)：更多本地AI工具。',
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
    theme: 'Easiest Desktop Apps',
    title: 'مراجعة Hob: وكيل ملفات محلي، لكن MCP يعمل بلا عزل',
    seoTitle: 'مراجعة Hob: وكيل ملفات محلي، لكن MCP يعمل بلا عزل',
    intro: '[Hob](https://hob.chat) مساعد سطح مكتب مجاني بترخيص MIT من Frigade، يشغّل نماذج مفتوحة الأوزان على حاسوبك ويعمل على ملفاتك: المستندات والجداول وملفات PDF والصور. أحدث إصدار 0.2.6 بتاريخ 30 أكتوبر 2026. تستند المراجعة إلى الموقع والتوثيق والشيفرة وسجل المسائل كما قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum تطبيق Hob ولم تختبره.',
    metaDescription: 'مراجعة Hob: مساعد ذكاء اصطناعي محلي مجاني يعمل على ملفاتك. عزل الشيفرة لا يشمل موصلات MCP، فتحقق جيدًا من كل خادم قبل توصيله.',
    twitterDescription: 'يشغّل Hob نماذج مفتوحة على حاسوبك ويعمل على ملفاتك. تعرّف على العتاد وما يتصل بالشبكة وتنبيه MCP.',
    audience: 'من يريد مساعدًا محليًا للعمل على ملفاته دون إعداد النماذج يدويًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Hob',
    targetKeywords: [
      'مراجعة Hob',
      'تطبيق Hob',
      'Hob Frigade',
      'مساعد ذكاء اصطناعي محلي للملفات',
      'مساعد دون اتصال',
      'بديل محلي لـ ChatGPT',
      'Hob MCP',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'gpt-oss',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'Windows PC',
      'Linux PC',
      '8 GB RAM',
    ],
    leadAnswerBlock: '**Hob مساعد سطح مكتب مجاني مفتوح المصدر يختار نموذجًا يناسب حاسوبك ويعمل على ملفاتك محليًا.** **التنبيه المهم: خوادم MCP التي تضيفها كموصلات لا تعمل ضمن عزل، والوصول إلى الويب، ومنه تثبيت الحزم، يتصل بالشبكة حتى توقفه.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Hob دون اتصال؟',
        answer: 'وفق المشروع، نعم للمحادثة والعمل على ملفات موجودة. أما تنزيل النماذج والتحديثات والبحث وتثبيت الحزم والموصلات المتصلة فتحتاج إلى اتصال.',
        bullets: [
          'مجاني دون حساب أو اشتراك.',
          'يعمل عبر llama.cpp على عتادك.',
          'يلزم 8 غيغابايت ذاكرة على الأقل.',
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
        label: 'قبل تثبيت Hob',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Hob؟',
        anchor: 'what-is-hob',
      },
      {
        label: 'التنزيل والتثبيت',
        anchor: 'get-it',
      },
      {
        label: 'الميزات كما يذكرها المشروع',
        anchor: 'key-features',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'الحدود وما لم نتحقق منه',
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
            text: 'Hob مساعد سطح مكتب يشغّل نماذج مفتوحة محليًا ويمكنه قراءة الملفات وإنشاؤها وتعديلها في المجلدات التي تشاركها.',
          },
          {
            type: 'plain-terms',
            text: 'تقول له ما تريد فعله بمستنداتك، فينجزه نموذج على حاسوبك بدلًا من خدمة سحابية.',
          },
        ],
        items: [
          'الصيانة: صدر 0.2.6 في 30 أكتوبر 2026، ولم يظهر تعديل أحدث في 25 ديسمبر.',
          'المطوّر: Frigade وفق README.',
          'الترخيص: MIT، ويُدرج الفهرس النماذج بترخيص Apache 2.0.',
          'العتاد: ذاكرة 8 غيغابايت فأكثر، وأجهزة Mac تحتاج Apple Silicon.',
          'تنبيه: خوادم MCP المضافة تعمل دون عزل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى موقع المشروع وتوثيقه ومستودعه. لم تثبّت PromptQuorum التطبيق ولم تختبره، فلم تُقيَّم الجودة ولا السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Hob',
        content: '**تحقق من الذاكرة ومساحة القرص، وقرّر أي الموصلات تثق بها.**',
        items: [
          'الذاكرة والقرص: يطلب [الموقع](https://hob.chat) 8 غيغابايت ذاكرة على الأقل و10 إلى 25 غيغابايت فارغة، ونحو 75 للنموذج الأكبر.',
          'الموصلات: يقول [توثيق الموصلات](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md) إن خوادم MCP لا تعمل ضمن عزل، فأضف الموثوقة فقط.',
          'Windows: يقول الموقع إن التطبيق لم يوقَّع بعد بشهادة Microsoft، لذا يظهر تحذير عند التشغيل الأول.',
          'مشكلات معروفة وفق مستخدمين: مسائل مفتوحة تصف [أخطاء المحادثة على Windows 11](https://github.com/FrigadeHQ/hob/issues/18) و[تعطل البحث على الويب](https://github.com/FrigadeHQ/hob/issues/24).',
          'البدائل: [Jan](/ar/power-local-llm/jan-review) للمحادثة مع نماذج محلية، و[GPT4All](/ar/power-local-llm/gpt4all-review) لمستنداتك، و[LM Studio](/ar/power-local-llm/lm-studio-review) لاختيار النماذج وتقديمها بنفسك.',
        ],
        note: 'البلاغ رواية مستخدم وليس عيبًا مؤكدًا.',
      },
      overview: {
        id: 'what-is-hob',
        title: 'ما هو Hob؟',
        content: [
          '**يهدف Hob إلى إنجاز المهام لا المحادثة فقط:** يعمل على المرفقات ومجلدات المشاريع، ويشغّل Python، ويرسم المخططات، ويقرأ PDF والصور.',
          'يفحص عتادك وينزّل نموذجًا من قائمة مختارة، منها Gemma 4 لمعظم الأجهزة وgpt-oss 120B لمحطات العمل. اسمه مأخوذ من روح منزلية في الفلكلور الإنجليزي.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'التنزيل والتثبيت',
        content: [
          '**يُوزَّع Hob كملف تنزيل جاهز لأجهزة Mac بمعالج Apple Silicon ولأنظمة Windows وLinux.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'طريقة الحصول عليه': '[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/hob/releases/latest)، Apple Silicon فقط',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول عليه': '[Hob-windows-x64.exe](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول عليه': '[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني، MIT',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول عليه': '[hob.chat](https://hob.chat)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[FrigadeHQ/hob](https://github.com/FrigadeHQ/hob), MIT',
          },
        ],
        note: 'يُنزَّل النموذج بعد التطبيق. النسخ المثبتة تحدّث نفسها، وعلى Linux لا يستطيع ذلك إلا AppImage.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات كما يذكرها المشروع',
        content: [
          '**هذه أوصاف المشروع، ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**الملفات والمشاريع:** العمل على المرفقات أو المجلدات، مع موافقة قبل التغيير وتراجع لكل مهمة.',
          '**الشيفرة:** Python مع مكتبات البيانات الشائعة، محصورة في مجلد المحادثة.',
          '**الصور وPDF:** قراءة الصور ولقطات الشاشة والملفات الممسوحة، وتعبئة النماذج على Mac.',
          '**الويب:** البحث بمحرك بحث تجميعي يعمل على حاسوبك.',
          '**الإملاء واللغات:** تحويل الكلام إلى نص على الجهاز وواجهة بـ32 لغة.',
          '**الإضافات:** مهارات وأدوات Python وموصلات MCP، ومنها حزم .mcpb.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**وفق [التوثيق](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md) تبقى المحادثات والملفات على جهازك ولا توجد قياسات عن بُعد.** يتصل Hob لتنزيل النماذج والبحث عن الجديد منها، وعند تفعيل الويب للبحث وجلب بيانات للشيفرة وتثبيت حزم PyPI.',
          'كما تستعلم [شيفرة التحديث](https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts) من GitHub عن إصدارات جديدة وتنزلها في الخلفية وتثبتها عند الإغلاق. الموصلات المضافة تتصل عند استخدامها. لم نجد سياسة خصوصية على hob.chat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع وقراءة لملف مصدري واحد. لم تدقق PromptQuorum الشيفرة ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'الحدود وما لم نتحقق منه',
        items: [
          '**جودة الإجابات.** لم تُختبر، ويقول المشروع إن الأجهزة الأصغر تحصل على نموذج أخف.',
          '**متانة العزل.** لم تُختبر، وتشكك فيها مسألة مفتوحة على Windows عند تشغيل Hob بصلاحيات مرتفعة.',
          '**ملفات نماذجك.** لم نجد طريقة موثقة لتحميلها، فالنماذج من قائمة المشروع.',
          '**Ollama أو خوادم أخرى.** لا يوثَّق اتصال بخادم نماذج محلي موجود.',
          '**ميزات PDF على Mac.** يذكر التوثيق تعبئة النماذج على Mac فقط.',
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
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache 2.0 (معدّل)',
            'الفرق الرئيسي': 'تطبيق محادثة باختيار النماذج المحلية ومزوّدين سحابيين اختياريين',
          },
          {
            'التطبيق': '[GPT4All](/ar/power-local-llm/gpt4all-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'محادثة مع المستندات المحلية، ولا تحديث للمستودع منذ مايو 2025',
          },
          {
            'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / احتكاري',
            'الفرق الرئيسي': 'متصفح نماذج وخادم محلي، غير مفتوح المصدر',
          },
        ],
        note: 'استنادًا إلى مراجعاتنا لهذه التطبيقات، ولم نقارنها جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Hob مجاني؟',
            a: 'نعم. التطبيق بترخيص MIT دون حساب أو اشتراك، وقد تتقاضى الخدمات المتصلة رسومها.',
          },
          {
            q: 'ما الأجهزة المدعومة؟',
            a: 'Mac بمعالج Apple Silicon وحواسيب Windows وLinux، مع 8 غيغابايت ذاكرة على الأقل وفق الموقع.',
          },
          {
            q: 'كيف أزيله؟',
            a: 'من الإعدادات ثم الملفات والتخزين ثم إزالة Hob. على Mac وLinux يترك حذف التطبيق وحده النماذج.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Hob من يريد مساعدًا محليًا للملفات دون اختيار النماذج بنفسه. أضف الموصلات بحذر، وأوقف الوصول إلى الويب إن لم يُسمح بخروج أي شيء. لا يناسب أجهزة Intel Mac أو من يريد تشغيل ملفات نماذجه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Hob](https://hob.chat)، قُرئ في 25 ديسمبر 2026.',
          '[README](https://github.com/FrigadeHQ/hob#readme) و[التوثيق](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md) و[توثيق الموصلات](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md).',
          '[قائمة الإصدارات](https://github.com/FrigadeHQ/hob/releases) و[المسائل المفتوحة](https://github.com/FrigadeHQ/hob/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Jan](/ar/power-local-llm/jan-review) — محادثة سطح مكتب مع نماذج محلية.',
          '[GPT4All](/ar/power-local-llm/gpt4all-review) — محادثة مع المستندات المحلية.',
          '[LM Studio](/ar/power-local-llm/lm-studio-review) — متصفح نماذج وخادم محلي.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Hob 리뷰: 로컬 파일 비서, MCP는 격리 안 됨',
    seoTitle: 'Hob 리뷰: 로컬 파일 비서, MCP는 격리 안 됨',
    intro: '[Hob](https://hob.chat)은 Frigade가 만든 MIT 라이선스의 무료 데스크톱 비서로, 오픈 웨이트 모델을 내 컴퓨터에서 실행해 문서, 표, PDF, 사진 같은 파일을 다룹니다. 최신 버전 0.2.6은 2026년 10월 30일에 나왔습니다. 이 글은 2026년 12월 25일에 읽은 웹사이트, 문서, 소스, 이슈를 바탕으로 하며 PromptQuorum은 Hob을 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Hob 리뷰: 내 파일을 다루는 무료 로컬 AI 비서입니다. 코드는 샌드박스에서 실행되지만 MCP 커넥터는 제외되므로 연결 대상을 확인해야 합니다.',
    twitterDescription: 'Hob은 오픈 모델을 내 컴퓨터에서 실행해 파일을 다룹니다. 필요 사양, 통신 내용, MCP 주의점을 확인하십시오.',
    audience: '모델을 직접 설정하지 않고 내 파일을 다루는 로컬 AI 비서를 원하는 사람.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Hob 리뷰',
    targetKeywords: [
      'Hob 리뷰',
      'Hob 채팅 앱',
      'Hob Frigade',
      '로컬 AI 비서 파일',
      '오프라인 AI 비서',
      '로컬 ChatGPT 대안',
      'Hob MCP',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'gpt-oss',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'Windows PC',
      'Linux PC',
      '8 GB RAM',
    ],
    leadAnswerBlock: '**Hob은 내 컴퓨터에 맞는 모델을 고르고 파일 작업을 로컬에서 처리하는 무료 오픈소스 데스크톱 비서입니다.** **주의할 점은 커넥터로 추가한 MCP 서버는 샌드박스에서 실행되지 않으며, 패키지 설치를 포함한 웹 접속은 끄기 전까지 통신한다는 것입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Hob은 오프라인에서 작동합니까?',
        answer: '프로젝트에 따르면 대화와 이미 있는 파일 작업은 가능합니다. 모델과 업데이트 내려받기, 웹 검색, 패키지 설치, 온라인 커넥터에는 연결이 필요합니다.',
        bullets: [
          '무료이며 계정과 구독이 없습니다.',
          'llama.cpp로 내 하드웨어에서 실행됩니다.',
          '메모리는 8GB 이상 필요합니다.',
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
        label: 'Hob 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'Hob란 무엇입니까?',
        anchor: 'what-is-hob',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '프로젝트가 밝힌 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '한계와 확인하지 않은 사항',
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
            text: 'Hob은 오픈 모델을 로컬에서 실행하며 공유한 폴더의 파일을 읽고 만들고 바꿀 수 있는 데스크톱 비서입니다.',
          },
          {
            type: 'plain-terms',
            text: '문서로 무엇을 할지 말하면 클라우드 대신 내 컴퓨터의 모델이 처리합니다.',
          },
        ],
        items: [
          '유지 관리: 0.2.6은 2026년 10월 30일에 나왔고 12월 25일 기준 이후 커밋은 없습니다.',
          '개발사: README에 따르면 Frigade.',
          '라이선스: MIT, 카탈로그의 모델은 Apache 2.0.',
          '하드웨어: 메모리 8GB 이상, Mac은 Apple Silicon 필요.',
          '주의: 추가한 MCP 서버는 샌드박스 밖에서 실행됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트의 사이트, 문서, 저장소에 근거합니다. PromptQuorum은 시험하지 않아 답변 품질과 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Hob 설치 전에 확인할 것',
        content: '**메모리와 저장 공간을 확인하고 어떤 커넥터를 신뢰할지 정하십시오.**',
        items: [
          '메모리와 저장 공간: [웹사이트](https://hob.chat)는 RAM 8GB 이상과 여유 공간 10~25GB, 가장 큰 모델은 약 75GB를 안내합니다.',
          '커넥터: [커넥터 문서](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md)는 MCP 서버가 샌드박스 처리되지 않는다고 밝힙니다. 신뢰하는 서버만 추가하십시오.',
          'Windows: 웹사이트에 따르면 아직 Microsoft 인증서 서명이 없어 첫 실행 때 경고가 뜹니다.',
          '사용자가 보고한 알려진 문제: [Windows 11의 대화 오류](https://github.com/FrigadeHQ/hob/issues/18)와 [웹 검색 실패](https://github.com/FrigadeHQ/hob/issues/24)가 열린 이슈로 있습니다.',
          '대안: 로컬 모델 대화는 [Jan](/ko/power-local-llm/jan-review), 내 문서 대화는 [GPT4All](/ko/power-local-llm/gpt4all-review), 모델을 직접 고르고 서비스하려면 [LM Studio](/ko/power-local-llm/lm-studio-review).',
        ],
        note: '이슈는 사용자의 보고이며 확인된 결함이 아닙니다.',
      },
      overview: {
        id: 'what-is-hob',
        title: 'Hob란 무엇입니까?',
        content: [
          '**Hob은 대화뿐 아니라 작업 수행을 목표로 합니다.** 첨부 파일과 프로젝트 폴더를 다루고 Python을 실행하며 차트를 그리고 PDF와 이미지를 읽습니다.',
          '하드웨어를 확인해 선별된 목록에서 모델을 내려받습니다. 대부분의 컴퓨터에는 Gemma 4, 워크스테이션에는 gpt-oss 120B 등입니다. 이름은 영국 민담의 집 요정에서 왔습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Hob은 Apple Silicon Mac, Windows, Linux용 설치 파일로 제공됩니다.**',
        ],
        columns: [
          '항목',
          '받는 곳과 설명',
        ],
        rows: [
          {
            '항목': 'macOS',
            '받는 곳과 설명': '[Hob-mac-arm64.dmg](https://github.com/FrigadeHQ/hob/releases/latest), Apple Silicon 전용',
          },
          {
            '항목': 'Windows',
            '받는 곳과 설명': '[Hob-windows-x64.exe](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            '항목': 'Linux',
            '받는 곳과 설명': '[Hob-linux-x86_64.AppImage](https://github.com/FrigadeHQ/hob/releases/latest)',
          },
          {
            '항목': '가격',
            '받는 곳과 설명': '무료, MIT',
          },
          {
            '항목': '공식 웹사이트',
            '받는 곳과 설명': '[hob.chat](https://hob.chat)',
          },
          {
            '항목': '소스 코드',
            '받는 곳과 설명': '[FrigadeHQ/hob](https://github.com/FrigadeHQ/hob), MIT',
          },
        ],
        note: '모델은 앱을 설치한 뒤에 내려받습니다. 설치본은 스스로 업데이트하며 Linux에서는 AppImage만 가능합니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 밝힌 기능',
        content: [
          '**아래는 프로젝트의 설명이며 여기에서 시험하지 않았습니다.**',
        ],
        items: [
          '**파일과 프로젝트:** 첨부나 폴더를 다루며 변경 전 승인을 받고 작업을 되돌릴 수 있습니다.',
          '**코드:** 일반적인 데이터 라이브러리를 갖춘 Python을 대화 폴더 안에서 실행합니다.',
          '**이미지와 PDF:** 사진, 화면 캡처, 스캔 PDF를 읽고 Mac에서는 양식을 채웁니다.',
          '**웹:** 내 컴퓨터에서 실행되는 메타 검색 엔진으로 검색합니다.',
          '**받아쓰기와 언어:** 기기에서 음성을 글로 바꾸며 화면은 32개 언어를 지원합니다.',
          '**플러그인:** 스킬, Python 도구, .mcpb를 포함한 MCP 커넥터.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[문서](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md)에 따르면 대화와 파일은 내 컴퓨터에 남고 원격 측정이 없습니다.** Hob은 모델을 받고 새 모델을 확인할 때, 웹 접속이 켜져 있으면 검색, 코드용 데이터, PyPI 패키지 설치를 위해 통신합니다.',
          '[업데이트 코드](https://github.com/FrigadeHQ/hob/blob/main/app/src/main/updates.ts)는 GitHub에서 새 버전도 확인하고 백그라운드로 받아 종료할 때 설치합니다. 추가한 커넥터는 사용할 때 통신합니다. hob.chat에서 개인정보 처리방침은 찾지 못했습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 진술과 소스 파일 하나를 읽은 결과입니다. PromptQuorum은 코드를 감사하거나 통신을 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '한계와 확인하지 않은 사항',
        items: [
          '**답변 품질.** 시험하지 않았으며 사양이 낮은 컴퓨터에는 가벼운 모델이 쓰인다고 합니다.',
          '**샌드박스 강도.** 시험하지 않았으며 Windows에서 권한을 높여 실행할 때를 문제 삼는 열린 이슈가 있습니다.',
          '**직접 가진 모델 파일.** 불러오는 방법이 문서에 없으며 모델은 프로젝트 목록에서 옵니다.',
          '**Ollama 등 다른 서버.** 기존 로컬 모델 서버 연결은 문서에 없습니다.',
          '**Mac PDF 기능.** 문서는 양식 채우기를 Mac에서만 안내합니다.',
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
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0(변형)',
            '주요 차이': '로컬 모델을 고를 수 있는 채팅 앱, 클라우드는 선택',
          },
          {
            '앱': '[GPT4All](/ko/power-local-llm/gpt4all-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '로컬 문서 대화, 2025년 5월 이후 저장소 업데이트 없음',
          },
          {
            '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 독점',
            '주요 차이': '모델 탐색기와 로컬 서버, 소스 비공개',
          },
        ],
        note: '각 앱에 대한 당사 리뷰를 바탕으로 하며 네 앱을 나란히 비교하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Hob은 무료입니까?',
            a: '네. MIT 라이선스이며 계정과 구독이 없습니다. 연결한 서비스에는 별도 요금이 있을 수 있습니다.',
          },
          {
            q: '어떤 컴퓨터를 지원합니까?',
            a: 'Apple Silicon Mac, Windows PC, Linux이며 웹사이트는 메모리 8GB 이상을 안내합니다.',
          },
          {
            q: '어떻게 삭제합니까?',
            a: '설정의 파일 및 저장 공간에서 Hob 제거를 선택합니다. Mac과 Linux에서 앱만 지우면 모델이 남습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '모델을 직접 고르지 않고 파일을 다루는 로컬 비서를 원하는 사람에게 맞습니다. 커넥터는 신중히 추가하고 아무것도 나가면 안 된다면 웹 접속을 끄십시오. Intel Mac이나 직접 가진 모델 파일을 쓰려는 사람에게는 맞지 않습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Hob 웹사이트](https://hob.chat), 2026년 12월 25일 확인.',
          '[README](https://github.com/FrigadeHQ/hob#readme), [문서](https://github.com/FrigadeHQ/hob/blob/main/docs/README.md), [커넥터 문서](https://github.com/FrigadeHQ/hob/blob/main/docs/plugins/connectors.md).',
          '[릴리스 목록](https://github.com/FrigadeHQ/hob/releases)과 [열린 이슈](https://github.com/FrigadeHQ/hob/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Jan](/ko/power-local-llm/jan-review) — 로컬 모델 데스크톱 채팅.',
          '[GPT4All](/ko/power-local-llm/gpt4all-review) — 로컬 문서 대화.',
          '[LM Studio](/ko/power-local-llm/lm-studio-review) — 로컬 모델 탐색기와 서버.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 다른 로컬 AI 도구.',
        ],
      },
    },
  },
}
