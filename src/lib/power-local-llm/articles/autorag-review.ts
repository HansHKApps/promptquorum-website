// AutoRAG Review — local search agent for AI agents; Dazzi desktop app (dazziapp.com)
// Slug: autorag-review
// Companion to: qmd-review, xerj-review
// Sources (read 2026-12-25, no hands-on testing): github.com/Marker-Inc-Korea/AutoRAG (README, releases, docs/guide, docs/retrieval/jev.md,
// issue 2495), dazziapp.com (+ facts, download), api.dazziapp.com/privacy and /terms, GitHub API.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://dazziapp.com',
    nugget: {
      angle: 'the default decision model is hosted',
      fact: 'The AutoRAG docs say a decision model is required and that by default it is the hosted Dazzi Models backend when signed in and OpenRouter otherwise; it can be switched to a chat model with jev.backend "sllm", with the model named in jev.sllm.model.',
      sourceUrl: 'https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'RAG & Document Chat',
    title: 'AutoRAG Review: The Default Decision Model Is Hosted',
    seoTitle: 'AutoRAG Review: The Default Decision Model Is Hosted',
    intro: 'AutoRAG is an Apache-2.0 search agent that indexes your files, mail and chats where they are, then answers with citations from the command line or through MCP. Dazzi is a separate, closed-source desktop app built on it. This review uses the [repository and its documentation](https://github.com/Marker-Inc-Korea/AutoRAG) and the [Dazzi site](https://dazziapp.com). PromptQuorum has not installed or tested either one.',
    metaDescription: 'AutoRAG review: Apache-2.0 search over your files with MCP. Indexing is local by default, but the required decision model is hosted unless changed.',
    twitterDescription: 'AutoRAG searches your files where they are. Its docs show a hosted decision model by default, so check the config before you call it offline.',
    audience: 'Developers and users who want search over their own files for AI agents and need to know what leaves the computer.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'AutoRAG review',
    targetKeywords: [
      'autorag',
      'autorag review',
      'dazzi app',
      'autorag mcp server',
      'local file search for ai agents',
      'autorag ollama',
      'local rag without docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**AutoRAG is a free, open-source agent that indexes your own files and answers questions about them with citations.** **Indexing runs on your machine by default, but the required decision model is a hosted one until you change the configuration.**',
    quickAnswerTop: {
      en: {
        question: 'Can AutoRAG run fully locally?',
        answer: 'According to the docs, yes: connect Ollama or llama.cpp for the chat model, and set `jev.backend: "sllm"` + `jev.sllm.model` so the decision step uses your model too. Set a local model for question splitting as well, or turn it off.',
        bullets: [
          'Needs 8 GB of RAM and Node.js 24 or Bun.',
          'No Docker; indexes stay beside your sources.',
          'Dazzi desktop app: Apple silicon Macs and Windows, closed source.',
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
        label: 'Before You Install AutoRAG',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is AutoRAG?',
        anchor: 'what-is-autorag',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Local Models',
        anchor: 'key-features',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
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
            text: 'AutoRAG is a command-line and MCP search agent that indexes documents, mail and chats on your own computer and cites what it used.',
          },
          {
            type: 'plain-terms',
            text: 'You point it at folders and accounts, and an AI agent can then look things up in them instead of opening files one by one.',
          },
        ],
        items: [
          'Reads PDF, Office, HWP, audio, video, mail and chat sources, according to the README.',
          'Works as a standalone tool or as an MCP server for coding agents.',
          'Can train small ranking models on your machine from your own searches.',
          'Question splitting also defaults to a hosted model, per the docs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project’s own documentation, the Dazzi pages and one public issue, read on 25 December 2026. PromptQuorum has not installed or tested AutoRAG.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install AutoRAG',
        content: '**Check five things first: the default models, what a question sends out, the desktop app’s licence, its error reports and the old AutoRAG.**',
        items: [
          'Decision model: the [documentation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md) says it is required and cannot be switched off. By default it is Dazzi Models if you are signed in, otherwise OpenRouter. Set `jev.backend: "sllm"` + `jev.sllm.model` to use a chat model, including a local one.',
          'Other defaults: per [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), question splitting uses a hosted model unless you set another or turn it off.',
          'What leaves the computer: the [fact sheet](https://dazziapp.com/facts/) says a question and the passages needed to answer it go to the model you chose.',
          'Desktop app: the same sheet says Dazzi is proprietary, not open source. Its [privacy policy](https://api.dazziapp.com/privacy) says error reports are on by default and can be switched off.',
          'Name: this repository used to hold a Python tool for tuning RAG pipelines, which now lives in the [legacy folder](https://github.com/Marker-Inc-Korea/AutoRAG/tree/main/legacy).',
          'Alternative: [QMD](/power-local-llm/qmd-review) if you mainly search Markdown notes from the command line.',
        ],
        note: 'These are the project’s and the maker’s own statements; PromptQuorum did not check network traffic.',
      },
      overview: {
        id: 'what-is-autorag',
        title: 'What Is AutoRAG?',
        content: [
          '**AutoRAG is the engine: a command-line tool, terminal interface, TypeScript library and MCP server.** It combines keyword, sparse and vector search with a text search over parsed copies of your files.',
          'The maker says it runs inside an operating-system sandbox that is read-only by default.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install the package from npm or Bun, or download Dazzi if you want a desktop app.**',
        ],
        columns: ['Option', 'Details'],
        rows: [
          {
            Option: 'Command line',
            Details: '`npm install -g @autorag/librarian`',
          },
          {
            Option: 'Requirements',
            Details: '8 GB RAM, Node.js 24 or Bun 1.2 (optional)',
          },
          {
            Option: 'Price',
            Details: 'Engine free; hosted models are billed by their providers',
          },
          {
            Option: 'Desktop app',
            Details: 'Dazzi: macOS 13+ on Apple silicon, Windows 10/11; free tier and paid plans',
          },
          {
            Option: 'Website',
            Details: '[dazziapp.com](https://dazziapp.com)',
          },
          {
            Option: 'Privacy',
            Details: '[Dazzi privacy policy](https://api.dazziapp.com/privacy)',
          },
          {
            Option: 'Source code',
            Details: '[GitHub](https://github.com/Marker-Inc-Korea/AutoRAG), Apache-2.0',
          },
        ],
        note: 'The latest release read for this review was 2.19.0, published on 25 December 2026. The [fact sheet](https://dazziapp.com/facts/) says full local vector search needs 24 GB of unified memory on Apple silicon or a graphics card with 8 GB; smaller machines use keyword and sparse search.',
      },
      features: {
        id: 'key-features',
        title: 'Features and Local Models',
        content: ['**These items come from the documentation; none was tested.**'],
        items: [
          '**Sources in place.** Folders, cloud-drive folders, mail, messengers, notes and coding-agent sessions are indexed without moving them.',
          '**Cited answers.** Answers point to the passages they came from.',
          '**Adaptation.** Optional on-device training of small ranking models from your search log.',
          '**Duplicate versions.** Near-identical drafts are grouped so the newest one is used.',
          '**Remote access.** Dazzi offers a relay for AI apps; its policy says the relay is not end-to-end encrypted.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          'Developers who want coding agents to search documents without Docker services.',
          'People with large folders of mixed files who want cited answers.',
          'Users willing to set the local models in a configuration file.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          'Search and answer quality, locally or with hosted models.',
          'The maker’s benchmark results, which come from its own evaluation.',
          'Whether a fully local configuration sends nothing over the network.',
          'The case described in [issue 2495](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495): a table row split across two PDF pages is cited without its page range.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[QMD](/power-local-llm/qmd-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Command-line search for Markdown notes with an MCP server',
          },
          {
            App: '[Xerj](/power-local-llm/xerj-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Single-binary search engine for code, documents and logs; release candidate',
          },
        ],
        note: 'Check each project’s current documentation; PromptQuorum has not run them side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is AutoRAG the same as Dazzi?',
            a: 'No. AutoRAG is the Apache-2.0 engine; Dazzi is a proprietary desktop app built on it.',
          },
          {
            q: 'Is there a Linux desktop app?',
            a: 'No. The fact sheet says Linux users can run the command-line, terminal and MCP versions.',
          },
          {
            q: 'Does it need Docker?',
            a: 'No, according to the README. Indexes are stored beside your sources.',
          },
          {
            q: 'Do I need an account?',
            a: 'Not for your own model or API key, according to the documentation. The hosted Dazzi Models need a sign-in.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AutoRAG is worth a look if you want an open-source search layer between your files and an AI agent. Do not assume it is offline out of the box: set the chat, splitting and decision models yourself, then check what your setup sends.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[GitHub: Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) — README, releases and licence, read 25 December 2026',
          '[Decision model](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md), [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), [installation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/installation.md) — model defaults and requirements',
          '[Dazzi fact sheet](https://dazziapp.com/facts/) — desktop app, hardware tiers and licensing, read 25 December 2026',
          '[Dazzi privacy policy](https://api.dazziapp.com/privacy) — what the service and app send, read 25 December 2026',
          '[Issue 2495 (user report, open when read)](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[QMD](/power-local-llm/qmd-review) — command-line search for your notes with MCP.',
          '[Xerj](/power-local-llm/xerj-review) — single-binary local search and MCP server.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AutoRAG Review: The Default Decision Model Is Hosted',
      description: 'AutoRAG review: Apache-2.0 search over your files with MCP. Indexing is local by default, but the required decision model is hosted unless changed.',
      url: 'https://www.promptquorum.com/power-local-llm/autorag-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers and users who want local search over their own files for AI agents',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'AutoRAG',
        },
        {
          '@type': 'Thing',
          name: 'Local file search',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/autorag-review',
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
          name: 'AutoRAG Review',
          item: 'https://www.promptquorum.com/power-local-llm/autorag-review',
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
    theme: 'RAG & Document Chat',
    title: 'AutoRAG: Entscheidungsmodell läuft zunächst extern',
    seoTitle: 'AutoRAG: Entscheidungsmodell läuft zunächst extern',
    intro: 'AutoRAG ist ein Suchagent unter Apache-2.0, der Dateien, Mails und Chats dort indexiert, wo sie liegen, und mit Quellenangaben über Kommandozeile oder MCP antwortet. Dazzi ist eine eigene, nicht quelloffene Desktop-App auf dieser Basis. Grundlage sind das [Repository samt Dokumentation](https://github.com/Marker-Inc-Korea/AutoRAG) und die [Dazzi-Seite](https://dazziapp.com). PromptQuorum hat keines von beiden installiert oder getestet.',
    metaDescription: 'AutoRAG Review: Apache-2.0-Suche in eigenen Dateien mit MCP. Indexiert wird lokal, das nötige Entscheidungsmodell ist ohne Änderung aber extern.',
    twitterDescription: 'AutoRAG durchsucht Dateien an Ort und Stelle. Laut Doku ist das Entscheidungsmodell standardmäßig extern, also vorher die Konfiguration prüfen.',
    audience: 'Entwickler und Anwender, die eigene Dateien für KI-Agenten durchsuchbar machen und wissen müssen, was den Rechner verlässt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'AutoRAG Review',
    targetKeywords: [
      'autorag',
      'autorag review',
      'dazzi app',
      'autorag mcp server',
      'lokale dateisuche für ki agenten',
      'autorag ollama',
      'lokales rag ohne docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**AutoRAG ist ein kostenloser, quelloffener Agent, der Ihre Dateien indexiert und Fragen dazu mit Quellen beantwortet.** **Indexiert wird standardmäßig auf Ihrem Rechner, das erforderliche Entscheidungsmodell ist aber extern, bis Sie die Konfiguration ändern.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft AutoRAG vollständig lokal?',
        answer: 'Laut Dokumentation ja: Ollama oder llama.cpp für das Chatmodell verbinden und `jev.backend: "sllm"` + `jev.sllm.model` setzen, damit auch der Entscheidungsschritt Ihr Modell nutzt. Auch für die Fragenzerlegung ein lokales Modell setzen oder sie abschalten.',
        bullets: [
          'Benötigt 8 GB RAM und Node.js 24 oder Bun.',
          'Kein Docker; Indizes liegen neben Ihren Quellen.',
          'Dazzi-App: Macs mit Apple-Chip und Windows, nicht quelloffen.',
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
        label: 'Bevor Sie AutoRAG installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist AutoRAG?',
        anchor: 'what-is-autorag',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Modelle',
        anchor: 'key-features',
      },
      {
        label: 'Für wen es geeignet ist',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen und Konkurrenten',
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
            text: 'AutoRAG ist ein Suchagent für Kommandozeile und MCP, der Dokumente, Mails und Chats auf Ihrem Rechner indexiert und Quellen nennt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie zeigen ihm Ordner und Konten, und ein KI-Agent kann darin nachschlagen, statt Dateien einzeln zu öffnen.',
          },
        ],
        items: [
          'Liest laut README PDF, Office, HWP, Audio, Video, Mail- und Chatquellen.',
          'Läuft eigenständig oder als MCP-Server für Coding-Agenten.',
          'Kann auf Ihrem Rechner kleine Ranking-Modelle aus Ihren Suchen trainieren.',
          'Auch die Fragenzerlegung nutzt laut Doku standardmäßig ein externes Modell.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Stand der Projektdokumentation, der Dazzi-Seiten und eines öffentlichen Issues am 25. Dezember 2026. PromptQuorum hat AutoRAG weder installiert noch getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie AutoRAG installieren',
        content: '**Vorab fünf Punkte prüfen: Standardmodelle, was eine Frage verschickt, die Lizenz der App, ihre Fehlerberichte und das alte AutoRAG.**',
        items: [
          'Entscheidungsmodell: Laut [Dokumentation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md) ist es erforderlich und nicht abschaltbar. Standard ist Dazzi Models, wenn Sie angemeldet sind, sonst OpenRouter. Mit `jev.backend: "sllm"` + `jev.sllm.model` übernimmt ein Chatmodell, auch ein lokales.',
          'Weitere Vorgaben: Laut [Modelle und Anbieter](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md) nutzt die Fragenzerlegung ein externes Modell, bis Sie ein anderes setzen oder sie abschalten.',
          'Was den Rechner verlässt: Laut [Faktenblatt](https://dazziapp.com/facts/) gehen Frage und benötigte Textstellen an das gewählte Modell.',
          'Desktop-App: Laut demselben Blatt ist Dazzi proprietär, nicht quelloffen. Die [Datenschutzerklärung](https://api.dazziapp.com/privacy) nennt Fehlerberichte, die standardmäßig an und abschaltbar sind.',
          'Name: Das Repository enthielt früher ein Python-Werkzeug zum Optimieren von RAG-Pipelines; es liegt jetzt im [Ordner legacy](https://github.com/Marker-Inc-Korea/AutoRAG/tree/main/legacy).',
          'Alternative: [QMD](/de/power-local-llm/qmd-review), wenn Sie vor allem Markdown-Notizen per Kommandozeile durchsuchen.',
        ],
        note: 'Dies sind Angaben von Projekt und Anbieter; PromptQuorum hat den Netzverkehr nicht geprüft.',
      },
      overview: {
        id: 'what-is-autorag',
        title: 'Was ist AutoRAG?',
        content: [
          '**AutoRAG ist der Kern: Kommandozeilenwerkzeug, Terminaloberfläche, TypeScript-Bibliothek und MCP-Server.** Es kombiniert Stichwort-, Sparse- und Vektorsuche mit einer Textsuche über geparste Kopien Ihrer Dateien.',
          'Laut Anbieter läuft es in einer Sandbox des Betriebssystems, die standardmäßig nur liest.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Paket per npm oder Bun installieren oder Dazzi laden, wenn Sie eine Desktop-App wollen.**',
        ],
        columns: ['Option', 'Details'],
        rows: [
          {
            Option: 'Kommandozeile',
            Details: '`npm install -g @autorag/librarian`',
          },
          {
            Option: 'Voraussetzungen',
            Details: '8 GB RAM, Node.js 24 oder Bun 1.2 (optional)',
          },
          {
            Option: 'Preis',
            Details: 'Kern kostenlos; externe Modelle rechnen die Anbieter ab',
          },
          {
            Option: 'Desktop-App',
            Details: 'Dazzi: macOS 13+ mit Apple-Chip, Windows 10/11; Gratisstufe und Bezahltarife',
          },
          {
            Option: 'Website',
            Details: '[dazziapp.com](https://dazziapp.com)',
          },
          {
            Option: 'Datenschutz',
            Details: '[Datenschutzerklärung von Dazzi](https://api.dazziapp.com/privacy)',
          },
          {
            Option: 'Quellcode',
            Details: '[GitHub](https://github.com/Marker-Inc-Korea/AutoRAG), Apache-2.0',
          },
        ],
        note: 'Die neueste gelesene Version ist 2.19.0 vom 25. Dezember 2026. Laut [Faktenblatt](https://dazziapp.com/facts/) braucht die volle lokale Vektorsuche 24 GB gemeinsamen Speicher auf Apple-Chips oder eine Grafikkarte mit 8 GB; kleinere Rechner nutzen Stichwort- und Sparse-Suche.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und lokale Modelle',
        content: ['**Die Punkte stammen aus der Dokumentation; keiner wurde getestet.**'],
        items: [
          '**Quellen an Ort und Stelle.** Ordner, Cloud-Laufwerke, Mail, Messenger, Notizen und Agenten-Sitzungen werden ohne Verschieben indexiert.',
          '**Antworten mit Quellen.** Antworten verweisen auf die genutzten Textstellen.',
          '**Anpassung.** Optionales Training kleiner Ranking-Modelle aus Ihrem Suchprotokoll auf dem Gerät.',
          '**Doppelte Fassungen.** Fast gleiche Entwürfe werden gruppiert, die neueste zählt.',
          '**Fernzugriff.** Dazzi bietet ein Relay für KI-Apps; laut Erklärung ist es nicht Ende-zu-Ende verschlüsselt.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es geeignet ist',
        items: [
          'Entwickler, deren Coding-Agenten Dokumente ohne Docker-Dienste durchsuchen sollen.',
          'Menschen mit großen gemischten Ordnern, die Antworten mit Quellen wollen.',
          'Anwender, die lokale Modelle in einer Konfigurationsdatei einstellen können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          'Such- und Antwortqualität mit lokalen oder externen Modellen.',
          'Die Benchmark-Werte des Anbieters aus eigener Auswertung.',
          'Ob eine rein lokale Konfiguration nichts ins Netz sendet.',
          'Der Fall aus [Issue 2495](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495): Eine über zwei PDF-Seiten geteilte Tabellenzeile wird ohne Seitenbereich zitiert.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen und Konkurrenten',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[QMD](/de/power-local-llm/qmd-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Kommandozeilensuche für Markdown-Notizen mit MCP-Server',
          },
          {
            App: '[Xerj](/de/power-local-llm/xerj-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Suchmaschine als einzelne Datei für Code, Dokumente und Logs; Release Candidate',
          },
        ],
        note: 'Prüfen Sie die aktuelle Dokumentation; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist AutoRAG dasselbe wie Dazzi?',
            a: 'Nein. AutoRAG ist der Kern unter Apache-2.0; Dazzi ist eine proprietäre Desktop-App darauf.',
          },
          {
            q: 'Gibt es eine Desktop-App für Linux?',
            a: 'Nein. Laut Faktenblatt nutzen Linux-Anwender Kommandozeile, Terminaloberfläche und MCP-Server.',
          },
          {
            q: 'Braucht es Docker?',
            a: 'Laut README nein. Die Indizes liegen neben Ihren Quellen.',
          },
          {
            q: 'Brauche ich ein Konto?',
            a: 'Mit eigenem Modell oder API-Schlüssel laut Dokumentation nicht. Die gehosteten Dazzi Models verlangen eine Anmeldung.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'AutoRAG lohnt einen Blick, wenn Sie eine quelloffene Suchschicht zwischen Ihren Dateien und einem KI-Agenten wollen. Gehen Sie nicht davon aus, dass es von Haus aus offline arbeitet: Stellen Sie Chat-, Zerlegungs- und Entscheidungsmodell selbst ein und prüfen Sie dann, was Ihr Aufbau sendet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[GitHub: Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) — README, Releases und Lizenz, gelesen am 25. Dezember 2026',
          '[Decision model](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md), [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), [installation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/installation.md) — Modellvorgaben und Voraussetzungen',
          '[Dazzi fact sheet](https://dazziapp.com/facts/) — Desktop-App, Hardwarestufen und Lizenzen, gelesen am 25. Dezember 2026',
          '[Dazzi privacy policy](https://api.dazziapp.com/privacy) — was Dienst und App senden, gelesen am 25. Dezember 2026',
          '[Issue 2495 (Nutzerbericht, beim Lesen offen)](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[QMD](/de/power-local-llm/qmd-review) — Kommandozeilensuche für Notizen mit MCP.',
          '[Xerj](/de/power-local-llm/xerj-review) — lokale Suche und MCP-Server als einzelne Datei.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
    theme: 'RAG & Document Chat',
    title: 'AutoRAG: el modelo de decisión es remoto por defecto',
    seoTitle: 'AutoRAG: el modelo de decisión es remoto por defecto',
    intro: 'AutoRAG es un agente de búsqueda con licencia Apache-2.0 que indexa archivos, correo y chats donde están y responde con citas desde la línea de comandos o por MCP. Dazzi es una app de escritorio aparte, de código cerrado, basada en él. Esta reseña usa el [repositorio y su documentación](https://github.com/Marker-Inc-Korea/AutoRAG) y el [sitio de Dazzi](https://dazziapp.com). PromptQuorum no ha instalado ni probado ninguno.',
    metaDescription: 'AutoRAG a examen: búsqueda Apache-2.0 en tus archivos con MCP. Indexa en local, pero el modelo de decisión obligatorio es remoto si no lo cambias.',
    twitterDescription: 'AutoRAG busca en tus archivos sin moverlos. Según su documentación, el modelo de decisión es remoto por defecto: revisa la configuración.',
    audience: 'Desarrolladores y usuarios que quieren que agentes de IA busquen en sus archivos y necesitan saber qué sale del equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'AutoRAG reseña',
    targetKeywords: [
      'autorag',
      'autorag reseña',
      'dazzi app',
      'autorag servidor mcp',
      'búsqueda local de archivos para agentes',
      'autorag ollama',
      'rag local sin docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**AutoRAG es un agente gratuito y de código abierto que indexa tus archivos y responde preguntas sobre ellos con citas.** **La indexación ocurre en tu equipo por defecto, pero el modelo de decisión obligatorio es remoto hasta que cambies la configuración.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede AutoRAG funcionar totalmente en local?',
        answer: 'Según la documentación, sí: conecta Ollama o llama.cpp para el modelo de chat y define `jev.backend: "sllm"` + `jev.sllm.model` para que la decisión también use tu modelo. Define también un modelo local para dividir preguntas, o desactívalo.',
        bullets: [
          'Requiere 8 GB de RAM y Node.js 24 o Bun.',
          'Sin Docker; los índices quedan junto a tus fuentes.',
          'App Dazzi: Mac con chip de Apple y Windows, de código cerrado.',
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
        label: 'Antes de instalar AutoRAG',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es AutoRAG?',
        anchor: 'what-is-autorag',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y modelos locales',
        anchor: 'key-features',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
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
            text: 'AutoRAG es un agente de búsqueda para terminal y MCP que indexa documentos, correo y chats en tu equipo y cita lo que usa.',
          },
          {
            type: 'plain-terms',
            text: 'Le indicas carpetas y cuentas, y un agente de IA puede consultar en ellas en lugar de abrir archivos uno a uno.',
          },
        ],
        items: [
          'Según el README, lee PDF, Office, HWP, audio, vídeo, correo y chats.',
          'Funciona solo o como servidor MCP para agentes de programación.',
          'Puede entrenar en tu equipo pequeños modelos de ordenación a partir de tus búsquedas.',
          'La división de preguntas también usa un modelo remoto por defecto, según la documentación.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación del proyecto, las páginas de Dazzi y una incidencia pública, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado AutoRAG.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar AutoRAG',
        content: '**Comprueba antes cinco cosas: los modelos por defecto, qué envía una pregunta, la licencia de la app, sus informes de error y el AutoRAG antiguo.**',
        items: [
          'Modelo de decisión: la [documentación](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md) dice que es obligatorio y no se puede desactivar. Por defecto es Dazzi Models si has iniciado sesión y, si no, OpenRouter. Con `jev.backend: "sllm"` + `jev.sllm.model` lo hace un modelo de chat, también local.',
          'Otros valores: según [modelos y proveedores](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), la división de preguntas usa un modelo remoto salvo que pongas otro o la desactives.',
          'Lo que sale del equipo: la [ficha técnica](https://dazziapp.com/facts/) indica que la pregunta y los fragmentos necesarios van al modelo elegido.',
          'App de escritorio: la misma ficha dice que Dazzi es propietaria, no de código abierto. Su [política de privacidad](https://api.dazziapp.com/privacy) menciona informes de error activados por defecto y desactivables.',
          'Nombre: este repositorio albergaba una herramienta en Python para ajustar canalizaciones RAG; ahora está en la [carpeta legacy](https://github.com/Marker-Inc-Korea/AutoRAG/tree/main/legacy).',
          'Alternativa: [QMD](/es/power-local-llm/qmd-review) si buscas sobre todo en notas Markdown desde la terminal.',
        ],
        note: 'Son afirmaciones del proyecto y del fabricante; PromptQuorum no ha revisado el tráfico de red.',
      },
      overview: {
        id: 'what-is-autorag',
        title: '¿Qué es AutoRAG?',
        content: [
          '**AutoRAG es el motor: herramienta de terminal, interfaz de texto, biblioteca TypeScript y servidor MCP.** Combina búsqueda por palabras, dispersa y vectorial con búsqueda de texto sobre copias procesadas de tus archivos.',
          'Según el fabricante, se ejecuta en un entorno aislado del sistema que por defecto solo lee.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Instala el paquete con npm o Bun, o descarga Dazzi si quieres una app de escritorio.**',
        ],
        columns: ['Opción', 'Detalles'],
        rows: [
          {
            Opción: 'Línea de comandos',
            Detalles: '`npm install -g @autorag/librarian`',
          },
          {
            Opción: 'Requisitos',
            Detalles: '8 GB de RAM, Node.js 24 o Bun 1.2 (opcional)',
          },
          {
            Opción: 'Precio',
            Detalles: 'Motor gratis; los modelos remotos los cobra su proveedor',
          },
          {
            Opción: 'App de escritorio',
            Detalles: 'Dazzi: macOS 13+ con chip de Apple, Windows 10/11; plan gratuito y de pago',
          },
          {
            Opción: 'Web',
            Detalles: '[dazziapp.com](https://dazziapp.com)',
          },
          {
            Opción: 'Privacidad',
            Detalles: '[Política de privacidad de Dazzi](https://api.dazziapp.com/privacy)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[GitHub](https://github.com/Marker-Inc-Korea/AutoRAG), Apache-2.0',
          },
        ],
        note: 'La última versión leída es la 2.19.0, del 25 de diciembre de 2026. Según la [ficha técnica](https://dazziapp.com/facts/), la búsqueda vectorial local completa pide 24 GB de memoria unificada en chips de Apple o una tarjeta gráfica de 8 GB; los equipos menores usan búsqueda por palabras y dispersa.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones y modelos locales',
        content: ['**Estos puntos proceden de la documentación; no se ha probado ninguno.**'],
        items: [
          '**Fuentes sin moverlas.** Carpetas, unidades en la nube, correo, mensajería, notas y sesiones de agentes se indexan donde están.',
          '**Respuestas con citas.** Las respuestas señalan los fragmentos usados.',
          '**Adaptación.** Entrenamiento opcional en el equipo de modelos de ordenación a partir de tu historial de búsqueda.',
          '**Versiones duplicadas.** Los borradores casi iguales se agrupan y se usa el más reciente.',
          '**Acceso remoto.** Dazzi ofrece un relé para apps de IA; según su política, no tiene cifrado de extremo a extremo.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          'Desarrolladores que quieren que sus agentes busquen documentos sin servicios Docker.',
          'Personas con carpetas grandes y variadas que quieren respuestas con citas.',
          'Usuarios dispuestos a definir los modelos locales en un archivo de configuración.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          'La calidad de búsqueda y respuesta con modelos locales o remotos.',
          'Los resultados de benchmark del fabricante, que son de su propia evaluación.',
          'Si una configuración totalmente local no envía nada por la red.',
          'El caso de la [incidencia 2495](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495): una fila de tabla partida entre dos páginas de PDF se cita sin el rango de páginas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[QMD](/es/power-local-llm/qmd-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Búsqueda en terminal para notas Markdown con servidor MCP',
          },
          {
            App: '[Xerj](/es/power-local-llm/xerj-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Buscador en un solo binario para código, documentos y registros; versión candidata',
          },
        ],
        note: 'Consulta la documentación actual de cada proyecto; PromptQuorum no los ha comparado en funcionamiento.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿AutoRAG es lo mismo que Dazzi?',
            a: 'No. AutoRAG es el motor con licencia Apache-2.0; Dazzi es una app de escritorio propietaria basada en él.',
          },
          {
            q: '¿Hay app de escritorio para Linux?',
            a: 'No. Según la ficha, en Linux se usan la línea de comandos, la interfaz de texto y el servidor MCP.',
          },
          {
            q: '¿Necesita Docker?',
            a: 'No, según el README. Los índices se guardan junto a tus fuentes.',
          },
          {
            q: '¿Necesito una cuenta?',
            a: 'Con tu propio modelo o clave de API, no, según la documentación. Los Dazzi Models alojados requieren iniciar sesión.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'AutoRAG merece atención si quieres una capa de búsqueda de código abierto entre tus archivos y un agente de IA. No des por hecho que funciona sin conexión de serie: define tú los modelos de chat, división y decisión y comprueba qué envía tu instalación.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[GitHub: Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) — README, versiones y licencia, leídos el 25 de diciembre de 2026',
          '[Decision model](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md), [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), [installation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/installation.md) — valores de los modelos y requisitos',
          '[Dazzi fact sheet](https://dazziapp.com/facts/) — app de escritorio, niveles de hardware y licencias, leído el 25 de diciembre de 2026',
          '[Dazzi privacy policy](https://api.dazziapp.com/privacy) — qué envían el servicio y la app, leído el 25 de diciembre de 2026',
          '[Incidencia 2495 (informe de usuario, abierta al leerla)](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[QMD](/es/power-local-llm/qmd-review) — búsqueda en terminal para tus notas con MCP.',
          '[Xerj](/es/power-local-llm/xerj-review) — búsqueda local y servidor MCP en un binario.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'RAG & Document Chat',
    title: 'AutoRAG : le modèle de décision est distant par défaut',
    seoTitle: 'AutoRAG : le modèle de décision est distant par défaut',
    intro: 'AutoRAG est un agent de recherche sous licence Apache-2.0 qui indexe fichiers, e-mails et messageries là où ils se trouvent, puis répond avec des citations en ligne de commande ou via MCP. Dazzi est une application de bureau distincte, à code fermé, bâtie dessus. Cet avis s’appuie sur le [dépôt et sa documentation](https://github.com/Marker-Inc-Korea/AutoRAG) et sur le [site de Dazzi](https://dazziapp.com). PromptQuorum n’a installé ni testé aucun des deux.',
    metaDescription: 'Avis AutoRAG : recherche Apache-2.0 dans vos fichiers avec MCP. L’indexation est locale, mais le modèle de décision requis est distant par défaut.',
    twitterDescription: 'AutoRAG cherche dans vos fichiers sans les déplacer. Sa documentation montre un modèle de décision distant par défaut : vérifiez la configuration.',
    audience: 'Développeurs et utilisateurs qui veulent que des agents d’IA cherchent dans leurs fichiers et doivent savoir ce qui quitte l’ordinateur.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'AutoRAG avis',
    targetKeywords: [
      'autorag',
      'autorag avis',
      'dazzi application',
      'autorag serveur mcp',
      'recherche locale de fichiers pour agents',
      'autorag ollama',
      'rag local sans docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**AutoRAG est un agent gratuit et open source qui indexe vos fichiers et répond aux questions à leur sujet en citant ses sources.** **L’indexation se fait par défaut sur votre machine, mais le modèle de décision obligatoire est distant tant que vous ne modifiez pas la configuration.**',
    quickAnswerTop: {
      fr: {
        question: 'AutoRAG peut-il fonctionner entièrement en local ?',
        answer: 'Selon la documentation, oui : reliez Ollama ou llama.cpp pour le modèle de discussion et définissez `jev.backend: "sllm"` + `jev.sllm.model` pour que la décision utilise aussi votre modèle. Choisissez aussi un modèle local pour le découpage des questions, ou désactivez-le.',
        bullets: [
          'Demande 8 Go de RAM et Node.js 24 ou Bun.',
          'Sans Docker ; les index restent près de vos sources.',
          'Application Dazzi : Mac à puce Apple et Windows, code fermé.',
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
        label: 'Avant d’installer AutoRAG',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que AutoRAG ?',
        anchor: 'what-is-autorag',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et modèles locaux',
        anchor: 'key-features',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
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
            text: 'AutoRAG est un agent de recherche en ligne de commande et MCP qui indexe documents, e-mails et messages sur votre ordinateur et cite ce qu’il utilise.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lui indiquez des dossiers et des comptes, et un agent d’IA peut y chercher au lieu d’ouvrir les fichiers un par un.',
          },
        ],
        items: [
          'Lit, selon le README, PDF, Office, HWP, audio, vidéo, e-mails et messageries.',
          'S’utilise seul ou comme serveur MCP pour des agents de programmation.',
          'Peut entraîner sur votre machine de petits modèles de classement à partir de vos recherches.',
          'Le découpage des questions utilise aussi un modèle distant par défaut, selon la documentation.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après la documentation du projet, les pages Dazzi et un ticket public, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé AutoRAG.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer AutoRAG',
        content: '**Vérifiez d’abord cinq points : les modèles par défaut, ce qu’envoie une question, la licence de l’application, ses rapports d’erreur et l’ancien AutoRAG.**',
        items: [
          'Modèle de décision : la [documentation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md) le dit obligatoire et impossible à désactiver. Par défaut, c’est Dazzi Models si vous êtes connecté, sinon OpenRouter. Avec `jev.backend: "sllm"` + `jev.sllm.model`, un modèle de discussion, même local, s’en charge.',
          'Autres réglages : selon [modèles et fournisseurs](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), le découpage des questions emploie un modèle distant tant que vous n’en choisissez pas un autre ou ne le coupez pas.',
          'Ce qui quitte l’ordinateur : la [fiche technique](https://dazziapp.com/facts/) indique que la question et les passages nécessaires vont au modèle choisi.',
          'Application de bureau : la même fiche dit que Dazzi est propriétaire, pas open source. Sa [politique de confidentialité](https://api.dazziapp.com/privacy) mentionne des rapports d’erreur activés par défaut et désactivables.',
          'Nom : ce dépôt abritait un outil Python de réglage de chaînes RAG, désormais dans le [dossier legacy](https://github.com/Marker-Inc-Korea/AutoRAG/tree/main/legacy).',
          'Alternative : [QMD](/fr/power-local-llm/qmd-review) si vous cherchez surtout dans des notes Markdown en ligne de commande.',
        ],
        note: 'Ce sont les déclarations du projet et de l’éditeur ; PromptQuorum n’a pas contrôlé le trafic réseau.',
      },
      overview: {
        id: 'what-is-autorag',
        title: 'Qu’est-ce que AutoRAG ?',
        content: [
          '**AutoRAG est le moteur : outil en ligne de commande, interface terminal, bibliothèque TypeScript et serveur MCP.** Il combine recherche par mots-clés, creuse et vectorielle avec une recherche textuelle sur des copies analysées de vos fichiers.',
          'Selon l’éditeur, il s’exécute dans un bac à sable du système, en lecture seule par défaut.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Installez le paquet avec npm ou Bun, ou téléchargez Dazzi pour une application de bureau.**',
        ],
        columns: ['Option', 'Détails'],
        rows: [
          {
            Option: 'Ligne de commande',
            Détails: '`npm install -g @autorag/librarian`',
          },
          {
            Option: 'Configuration requise',
            Détails: '8 Go de RAM, Node.js 24 ou Bun 1.2 (facultatif)',
          },
          {
            Option: 'Prix',
            Détails: 'Moteur gratuit ; modèles distants facturés par leur fournisseur',
          },
          {
            Option: 'Application de bureau',
            Détails: 'Dazzi : macOS 13+ sur puce Apple, Windows 10/11 ; offre gratuite et formules payantes',
          },
          {
            Option: 'Site',
            Détails: '[dazziapp.com](https://dazziapp.com)',
          },
          {
            Option: 'Confidentialité',
            Détails: '[Politique de confidentialité de Dazzi](https://api.dazziapp.com/privacy)',
          },
          {
            Option: 'Code source',
            Détails: '[GitHub](https://github.com/Marker-Inc-Korea/AutoRAG), Apache-2.0',
          },
        ],
        note: 'La dernière version consultée est la 2.19.0, du 25 décembre 2026. Selon la [fiche technique](https://dazziapp.com/facts/), la recherche vectorielle locale complète demande 24 Go de mémoire unifiée sur puce Apple ou une carte graphique de 8 Go ; les machines plus modestes utilisent mots-clés et recherche creuse.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et modèles locaux',
        content: ['**Ces éléments viennent de la documentation ; aucun n’a été testé.**'],
        items: [
          '**Sources sur place.** Dossiers, disques en ligne, e-mails, messageries, notes et sessions d’agents sont indexés sans être déplacés.',
          '**Réponses citées.** Les réponses renvoient aux passages utilisés.',
          '**Adaptation.** Entraînement facultatif, sur l’appareil, de modèles de classement à partir de votre historique de recherche.',
          '**Versions en double.** Les brouillons presque identiques sont regroupés et le plus récent est utilisé.',
          '**Accès à distance.** Dazzi propose un relais pour les applications d’IA ; selon sa politique, il n’est pas chiffré de bout en bout.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          'Développeurs qui veulent que leurs agents cherchent des documents sans services Docker.',
          'Personnes aux dossiers volumineux et variés qui veulent des réponses sourcées.',
          'Utilisateurs prêts à régler les modèles locaux dans un fichier de configuration.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          'La qualité de recherche et de réponse, en local ou à distance.',
          'Les résultats de benchmark de l’éditeur, issus de sa propre évaluation.',
          'Si une configuration entièrement locale n’envoie rien sur le réseau.',
          'Le cas du [ticket 2495](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495) : une ligne de tableau coupée entre deux pages PDF est citée sans la plage de pages.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[QMD](/fr/power-local-llm/qmd-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Recherche en ligne de commande dans des notes Markdown, avec serveur MCP',
          },
          {
            Application: '[Xerj](/fr/power-local-llm/xerj-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Moteur en un seul binaire pour code, documents et journaux ; version candidate',
          },
        ],
        note: 'Consultez la documentation actuelle de chaque projet ; PromptQuorum ne les a pas comparés en conditions réelles.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'AutoRAG et Dazzi, est-ce la même chose ?',
            a: 'Non. AutoRAG est le moteur sous Apache-2.0 ; Dazzi est une application de bureau propriétaire bâtie dessus.',
          },
          {
            q: 'Existe-t-il une application de bureau Linux ?',
            a: 'Non. Selon la fiche, sous Linux on utilise la ligne de commande, l’interface terminal et le serveur MCP.',
          },
          {
            q: 'Faut-il Docker ?',
            a: 'Non, selon le README. Les index sont stockés près de vos sources.',
          },
          {
            q: 'Faut-il un compte ?',
            a: 'Pas avec votre propre modèle ou clé API, selon la documentation. Les Dazzi Models hébergés demandent une connexion.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AutoRAG mérite un examen si vous voulez une couche de recherche open source entre vos fichiers et un agent d’IA. Ne le supposez pas hors ligne d’emblée : réglez vous-même les modèles de discussion, de découpage et de décision, puis vérifiez ce qu’envoie votre installation.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[GitHub: Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) — README, versions et licence, lus le 25 décembre 2026',
          '[Decision model](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md), [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), [installation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/installation.md) — réglages des modèles et prérequis',
          '[Dazzi fact sheet](https://dazziapp.com/facts/) — application de bureau, paliers matériels et licences, lu le 25 décembre 2026',
          '[Dazzi privacy policy](https://api.dazziapp.com/privacy) — ce qu’envoient le service et l’application, lu le 25 décembre 2026',
          '[Ticket 2495 (signalement d’utilisateur, ouvert à la lecture)](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[QMD](/fr/power-local-llm/qmd-review) — recherche en ligne de commande dans vos notes avec MCP.',
          '[Xerj](/fr/power-local-llm/xerj-review) — recherche locale et serveur MCP en un binaire.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'RAG & Document Chat',
    title: 'AutoRAG レビュー：判定モデルは標準で外部',
    seoTitle: 'AutoRAG レビュー：判定モデルは標準で外部',
    intro: 'AutoRAGは、ファイル、メール、チャットを元の場所のまま索引化し、コマンドラインやMCPから出典付きで答えるApache-2.0の検索エージェントです。Dazziはその上に作られた別のデスクトップアプリで、ソースは非公開です。本レビューは[リポジトリとドキュメント](https://github.com/Marker-Inc-Korea/AutoRAG)と[Dazziの公式サイト](https://dazziapp.com)に基づきます。PromptQuorumはどちらも導入・検証していません。',
    metaDescription: 'AutoRAGレビュー：自分のファイルを検索するApache-2.0のMCP対応ツール。索引はローカルですが、必須の判定モデルは設定を変えない限り外部です。',
    twitterDescription: 'AutoRAGはファイルを移動せずに検索します。ドキュメントでは判定モデルが標準で外部のため、設定の確認が必要です。',
    audience: 'AIエージェントに自分のファイルを検索させたく、何がPCの外に出るかを知りたい開発者と利用者向け。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'AutoRAG レビュー',
    targetKeywords: [
      'autorag',
      'autorag レビュー',
      'dazzi アプリ',
      'autorag mcp サーバー',
      'aiエージェント ローカルファイル検索',
      'autorag ollama',
      'docker不要 ローカルrag',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**AutoRAGは、自分のファイルを索引化し、出典付きで質問に答える無料のオープンソースエージェントです。** **索引化は標準で手元のPCで行いますが、必須の判定モデルは設定を変えるまで外部サービスです。**',
    quickAnswerTop: {
      ja: {
        question: 'AutoRAGは完全にローカルで動きますか？',
        answer: 'ドキュメントによると可能です。チャットモデルにOllamaかllama.cppを接続し、判定にも自分のモデルを使うよう`jev.backend: "sllm"` + `jev.sllm.model`を設定します。質問の分割にもローカルモデルを指定するか、無効にします。',
        bullets: [
          '8GBのRAMと、Node.js 24またはBunが必要です。',
          'Docker不要で、索引はデータの横に置かれます。',
          'DazziはAppleシリコンのMacとWindows向けで、非公開ソースです。',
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
        label: 'AutoRAGをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'AutoRAGとは',
        anchor: 'what-is-autorag',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とローカルモデル',
        anchor: 'key-features',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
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
            text: 'AutoRAGは、文書、メール、チャットを手元で索引化し、使った箇所を示すコマンドラインとMCPの検索エージェントです。',
          },
          {
            type: 'plain-terms',
            text: 'フォルダーやアカウントを指定すると、AIエージェントがファイルを1つずつ開く代わりに中身を調べられます。',
          },
        ],
        items: [
          'READMEによるとPDF、Office、HWP、音声、動画、メール、チャットを読めます。',
          '単体でも、コーディングエージェント向けのMCPサーバーとしても使えます。',
          '自分の検索履歴から小さな順位付けモデルを手元で学習できます。',
          'ドキュメントによると、質問の分割も標準では外部モデルを使います。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認した公式ドキュメント、Dazziのページ、公開Issueに基づきます。PromptQuorumはAutoRAGを導入も検証もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AutoRAGをインストールする前に',
        content: '**導入前に5点を確認してください。標準のモデル、質問で送られる内容、アプリのライセンス、エラー報告、旧AutoRAGとの違いです。**',
        items: [
          '判定モデル：[ドキュメント](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md)によると必須で、無効にできません。標準はサインイン時がDazzi Models、それ以外はOpenRouterです。`jev.backend: "sllm"` + `jev.sllm.model`にすると、ローカルを含むチャットモデルが担当します。',
          'その他の初期値：[モデルとプロバイダー](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md)によると、別のモデルを指定するか無効にしない限り、質問の分割は外部モデルを使います。',
          '外に出る内容：[ファクトシート](https://dazziapp.com/facts/)によると、質問と回答に必要な抜粋が選んだモデルに送られます。',
          'デスクトップ版：同じ資料はDazziをプロプライエタリでオープンソースではないとしています。[プライバシーポリシー](https://api.dazziapp.com/privacy)によると、エラー報告は標準でオンで、オフにできます。',
          '名称：このリポジトリには以前、RAGパイプラインを調整するPythonツールがありました。現在は[legacyフォルダー](https://github.com/Marker-Inc-Korea/AutoRAG/tree/main/legacy)にあります。',
          '代替案：Markdownのメモをコマンドラインで検索するのが中心なら[QMD](/ja/power-local-llm/qmd-review)。',
        ],
        note: 'これらはプロジェクトと開発元の説明です。当サイトは通信内容を確認していません。',
      },
      overview: {
        id: 'what-is-autorag',
        title: 'AutoRAGとは',
        content: [
          '**AutoRAGは本体のエンジンで、コマンドライン、端末UI、TypeScriptライブラリ、MCPサーバーを備えます。** キーワード、スパース、ベクトル検索と、解析済みコピーへの全文検索を組み合わせます。',
          '開発元によると、標準では読み取り専用のOSサンドボックス内で動きます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**npmかBunでパッケージを入れるか、デスクトップアプリが必要ならDazziを入手します。**'],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': 'コマンドライン',
            '内容': '`npm install -g @autorag/librarian`',
          },
          {
            '項目': '動作条件',
            '内容': 'RAM 8GB、Node.js 24（Bun 1.2も可）',
          },
          {
            '項目': '価格',
            '内容': 'エンジンは無料。外部モデルは各社の料金',
          },
          {
            '項目': 'デスクトップアプリ',
            '内容': 'Dazzi：AppleシリコンのmacOS 13以降、Windows 10/11。無料枠と有料プラン',
          },
          {
            '項目': '公式サイト',
            '内容': '[dazziapp.com](https://dazziapp.com)',
          },
          {
            '項目': 'プライバシー',
            '内容': '[Dazziのプライバシーポリシー](https://api.dazziapp.com/privacy)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHub](https://github.com/Marker-Inc-Korea/AutoRAG), Apache-2.0',
          },
        ],
        note: '確認した最新版は2026年12月25日の2.19.0です。[ファクトシート](https://dazziapp.com/facts/)によると、ローカルの密ベクトル検索まで使うにはAppleシリコンで24GBの統合メモリか8GBのGPUが必要で、それ以下の環境はキーワードとスパース検索になります。',
      },
      features: {
        id: 'key-features',
        title: '機能とローカルモデル',
        content: ['**以下はドキュメントの記載で、いずれも検証していません。**'],
        items: [
          '**元の場所のまま。** フォルダー、クラウドドライブ、メール、メッセンジャー、メモ、エージェントの会話を移動せず索引化します。',
          '**出典付きの回答。** 根拠にした箇所を示します。',
          '**適応学習。** 検索履歴から順位付けモデルを端末上で学習する機能は任意です。',
          '**重複版の整理。** よく似た下書きをまとめ、最新版を使います。',
          '**リモート接続。** DazziはAIアプリ向けの中継を提供します。ポリシーによると、エンドツーエンド暗号化ではありません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          'Dockerなしで、コーディングエージェントに文書を検索させたい開発者。',
          '雑多な大量のファイルから出典付きの回答を得たい人。',
          '設定ファイルでローカルモデルを指定できる利用者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          'ローカルや外部モデルでの検索と回答の品質。',
          '開発元の自社評価によるベンチマーク結果。',
          '完全ローカル設定で通信が一切発生しないか。',
          '[Issue 2495](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)の事例：PDFの2ページにまたがる表の行が、ページ範囲なしで引用されます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応環境', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[QMD](/ja/power-local-llm/qmd-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'MarkdownメモのコマンドラインMCP対応検索',
          },
          {
            'アプリ': '[Xerj](/ja/power-local-llm/xerj-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': '無料 / Apache-2.0',
            '主な違い': 'コード、文書、ログを扱う単一バイナリの検索エンジン。リリース候補版',
          },
        ],
        note: '各プロジェクトの最新ドキュメントを確認してください。当サイトは並べて実行していません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AutoRAGとDazziは同じですか？',
            a: 'いいえ。AutoRAGはApache-2.0のエンジンで、Dazziはその上に作られたプロプライエタリのアプリです。',
          },
          {
            q: 'Linux向けのデスクトップアプリはありますか？',
            a: 'ありません。ファクトシートによると、Linuxではコマンドライン、端末UI、MCPサーバーを使います。',
          },
          {
            q: 'Dockerは必要ですか？',
            a: 'READMEによると不要です。索引はデータの横に保存されます。',
          },
          {
            q: 'アカウントは必要ですか？',
            a: 'ドキュメントによると、自分のモデルやAPIキーなら不要です。ホスト型のDazzi Modelsはサインインが必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'ファイルとAIエージェントの間にオープンソースの検索層を置きたい場合、AutoRAGは検討に値します。初期状態でオフラインだと考えず、チャット、分割、判定の各モデルを自分で設定し、何が送信されるかを確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[GitHub: Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) — README、リリース、ライセンス、2026年12月25日確認',
          '[Decision model](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md), [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), [installation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/installation.md) — モデルの初期値と動作条件',
          '[Dazzi fact sheet](https://dazziapp.com/facts/) — デスクトップアプリ、ハードウェア区分、ライセンス、2026年12月25日確認',
          '[Dazzi privacy policy](https://api.dazziapp.com/privacy) — サービスとアプリが送る情報、2026年12月25日確認',
          '[Issue 2495（利用者の報告、確認時点で未解決）](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[QMD](/ja/power-local-llm/qmd-review) — MCP対応のメモ検索コマンドラインツール。',
          '[Xerj](/ja/power-local-llm/xerj-review) — 単一バイナリのローカル検索とMCPサーバー。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    theme: 'RAG & Document Chat',
    title: 'AutoRAG: o modelo de decisão é remoto por padrão',
    seoTitle: 'AutoRAG: o modelo de decisão é remoto por padrão',
    intro: 'O AutoRAG é um agente de busca sob licença Apache-2.0 que indexa arquivos, e-mails e conversas onde eles estão e responde com citações pela linha de comando ou via MCP. O Dazzi é um app de desktop separado, de código fechado, construído sobre ele. Esta análise usa o [repositório e a documentação](https://github.com/Marker-Inc-Korea/AutoRAG) e o [site do Dazzi](https://dazziapp.com). A PromptQuorum não instalou nem testou nenhum dos dois.',
    metaDescription: 'Análise do AutoRAG: busca Apache-2.0 nos seus arquivos com MCP. A indexação é local, mas o modelo de decisão exigido é remoto se não for trocado.',
    twitterDescription: 'O AutoRAG busca nos seus arquivos sem movê-los. Pela documentação, o modelo de decisão é remoto por padrão: confira a configuração.',
    audience: 'Desenvolvedores e usuários que querem que agentes de IA busquem nos próprios arquivos e precisam saber o que sai do computador.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'AutoRAG análise',
    targetKeywords: [
      'autorag',
      'autorag análise',
      'dazzi app',
      'autorag servidor mcp',
      'busca local de arquivos para agentes',
      'autorag ollama',
      'rag local sem docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O AutoRAG é um agente gratuito e de código aberto que indexa seus arquivos e responde perguntas sobre eles com citações.** **A indexação acontece na sua máquina por padrão, mas o modelo de decisão obrigatório é remoto até você mudar a configuração.**',
    quickAnswerTop: {
      pt: {
        question: 'O AutoRAG funciona totalmente em local?',
        answer: 'Segundo a documentação, sim: conecte Ollama ou llama.cpp para o modelo de chat e defina `jev.backend: "sllm"` + `jev.sllm.model` para a decisão também usar o seu modelo. Defina também um modelo local para dividir perguntas, ou desative a divisão.',
        bullets: [
          'Exige 8 GB de RAM e Node.js 24 ou Bun.',
          'Sem Docker; os índices ficam junto das fontes.',
          'App Dazzi: Mac com chip Apple e Windows, código fechado.',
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
        label: 'Antes de instalar o AutoRAG',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o AutoRAG?',
        anchor: 'what-is-autorag',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e modelos locais',
        anchor: 'key-features',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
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
            text: 'O AutoRAG é um agente de busca de terminal e MCP que indexa documentos, e-mails e conversas no seu computador e cita o que usa.',
          },
          {
            type: 'plain-terms',
            text: 'Você aponta pastas e contas, e um agente de IA consulta nelas em vez de abrir arquivo por arquivo.',
          },
        ],
        items: [
          'Segundo o README, lê PDF, Office, HWP, áudio, vídeo, e-mail e conversas.',
          'Funciona sozinho ou como servidor MCP para agentes de programação.',
          'Pode treinar na sua máquina pequenos modelos de ordenação a partir das suas buscas.',
          'A divisão de perguntas também usa um modelo remoto por padrão, segundo a documentação.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base na documentação do projeto, nas páginas do Dazzi e em uma issue pública, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o AutoRAG.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o AutoRAG',
        content: '**Confira antes cinco pontos: os modelos padrão, o que uma pergunta envia, a licença do app, os relatórios de erro e o AutoRAG antigo.**',
        items: [
          'Modelo de decisão: a [documentação](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md) diz que é obrigatório e não pode ser desligado. Por padrão é o Dazzi Models se você estiver conectado; caso contrário, o OpenRouter. Com `jev.backend: "sllm"` + `jev.sllm.model`, um modelo de chat, inclusive local, faz isso.',
          'Outros padrões: segundo [modelos e provedores](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), a divisão de perguntas usa um modelo remoto até você definir outro ou desativá-la.',
          'O que sai do computador: a [ficha técnica](https://dazziapp.com/facts/) diz que a pergunta e os trechos necessários vão para o modelo escolhido.',
          'App de desktop: a mesma ficha diz que o Dazzi é proprietário, não de código aberto. A [política de privacidade](https://api.dazziapp.com/privacy) cita relatórios de erro ativados por padrão e desativáveis.',
          'Nome: este repositório abrigava uma ferramenta em Python para ajustar pipelines RAG, agora na [pasta legacy](https://github.com/Marker-Inc-Korea/AutoRAG/tree/main/legacy).',
          'Alternativa: [QMD](/pt/power-local-llm/qmd-review), se você busca principalmente em notas Markdown pelo terminal.',
        ],
        note: 'São declarações do projeto e do fabricante; a PromptQuorum não verificou o tráfego de rede.',
      },
      overview: {
        id: 'what-is-autorag',
        title: 'O que é o AutoRAG?',
        content: [
          '**O AutoRAG é o motor: ferramenta de terminal, interface de texto, biblioteca TypeScript e servidor MCP.** Combina busca por palavras, esparsa e vetorial com busca de texto em cópias processadas dos seus arquivos.',
          'Segundo o fabricante, ele roda em um sandbox do sistema, somente leitura por padrão.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale o pacote com npm ou Bun, ou baixe o Dazzi se quiser um app de desktop.**',
        ],
        columns: ['Opção', 'Detalhes'],
        rows: [
          {
            Opção: 'Linha de comando',
            Detalhes: '`npm install -g @autorag/librarian`',
          },
          {
            Opção: 'Requisitos',
            Detalhes: '8 GB de RAM, Node.js 24 ou Bun 1.2 (opcional)',
          },
          {
            Opção: 'Preço',
            Detalhes: 'Motor grátis; modelos remotos são cobrados pelo provedor',
          },
          {
            Opção: 'App de desktop',
            Detalhes: 'Dazzi: macOS 13+ com chip Apple, Windows 10/11; plano grátis e pagos',
          },
          {
            Opção: 'Site',
            Detalhes: '[dazziapp.com](https://dazziapp.com)',
          },
          {
            Opção: 'Privacidade',
            Detalhes: '[Política de privacidade do Dazzi](https://api.dazziapp.com/privacy)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[GitHub](https://github.com/Marker-Inc-Korea/AutoRAG), Apache-2.0',
          },
        ],
        note: 'A versão mais recente lida é a 2.19.0, de 25 de dezembro de 2026. Segundo a [ficha técnica](https://dazziapp.com/facts/), a busca vetorial local completa pede 24 GB de memória unificada em chips Apple ou uma placa de vídeo de 8 GB; máquinas menores usam busca por palavras e esparsa.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e modelos locais',
        content: ['**Estes itens vêm da documentação; nenhum foi testado.**'],
        items: [
          '**Fontes no lugar.** Pastas, drives na nuvem, e-mail, mensageiros, notas e sessões de agentes são indexados sem serem movidos.',
          '**Respostas com citações.** As respostas apontam os trechos usados.',
          '**Adaptação.** Treinamento opcional no aparelho de modelos de ordenação a partir do seu histórico de busca.',
          '**Versões duplicadas.** Rascunhos quase iguais são agrupados e o mais novo é usado.',
          '**Acesso remoto.** O Dazzi oferece um relay para apps de IA; segundo a política, ele não tem criptografia de ponta a ponta.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          'Desenvolvedores que querem que seus agentes busquem documentos sem serviços Docker.',
          'Pessoas com pastas grandes e variadas que querem respostas com citações.',
          'Usuários dispostos a definir os modelos locais em um arquivo de configuração.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          'A qualidade de busca e resposta com modelos locais ou remotos.',
          'Os resultados de benchmark do fabricante, vindos de avaliação própria.',
          'Se uma configuração totalmente local não envia nada pela rede.',
          'O caso da [issue 2495](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495): uma linha de tabela dividida entre duas páginas de PDF é citada sem o intervalo de páginas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            App: '[QMD](/pt/power-local-llm/qmd-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Busca no terminal para notas Markdown com servidor MCP',
          },
          {
            App: '[Xerj](/pt/power-local-llm/xerj-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Buscador em um único binário para código, documentos e logs; versão candidata',
          },
        ],
        note: 'Consulte a documentação atual de cada projeto; a PromptQuorum não os executou lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'AutoRAG e Dazzi são a mesma coisa?',
            a: 'Não. O AutoRAG é o motor sob Apache-2.0; o Dazzi é um app de desktop proprietário construído sobre ele.',
          },
          {
            q: 'Há app de desktop para Linux?',
            a: 'Não. Segundo a ficha, no Linux usam-se a linha de comando, a interface de texto e o servidor MCP.',
          },
          {
            q: 'Precisa de Docker?',
            a: 'Não, segundo o README. Os índices ficam junto das suas fontes.',
          },
          {
            q: 'Preciso de conta?',
            a: 'Com modelo ou chave de API próprios, não, segundo a documentação. Os Dazzi Models hospedados exigem login.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O AutoRAG merece atenção se você quer uma camada de busca de código aberto entre seus arquivos e um agente de IA. Não presuma que ele funciona offline de fábrica: defina você os modelos de chat, divisão e decisão e confira o que sua instalação envia.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[GitHub: Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) — README, versões e licença, lidos em 25 de dezembro de 2026',
          '[Decision model](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md), [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), [installation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/installation.md) — padrões dos modelos e requisitos',
          '[Dazzi fact sheet](https://dazziapp.com/facts/) — app de desktop, níveis de hardware e licenças, lido em 25 de dezembro de 2026',
          '[Dazzi privacy policy](https://api.dazziapp.com/privacy) — o que o serviço e o app enviam, lido em 25 de dezembro de 2026',
          '[Issue 2495 (relato de usuário, aberta na leitura)](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[QMD](/pt/power-local-llm/qmd-review) — busca no terminal para suas notas com MCP.',
          '[Xerj](/pt/power-local-llm/xerj-review) — busca local e servidor MCP em um binário.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'RAG & Document Chat',
    title: 'AutoRAG: نموذج القرار مستضاف في الإعداد الافتراضي',
    seoTitle: 'AutoRAG: نموذج القرار مستضاف في الإعداد الافتراضي',
    intro: 'AutoRAG وكيل بحث برخصة Apache-2.0 يفهرس ملفاتك وبريدك ومحادثاتك في أماكنها، ثم يجيب مع ذكر المصادر من سطر الأوامر أو عبر MCP. أما Dazzi فتطبيق مكتبي منفصل مغلق المصدر مبني عليه. تعتمد هذه المراجعة على [المستودع ووثائقه](https://github.com/Marker-Inc-Korea/AutoRAG) وعلى [موقع Dazzi](https://dazziapp.com). لم تقم PromptQuorum بتثبيت أي منهما أو اختباره.',
    metaDescription: 'مراجعة AutoRAG: بحث في ملفاتك برخصة Apache-2.0 مع MCP. الفهرسة محلية، لكن نموذج القرار المطلوب مستضاف ما لم تغيّر الإعداد.',
    twitterDescription: 'يبحث AutoRAG في ملفاتك دون نقلها. وتُظهر وثائقه أن نموذج القرار مستضاف افتراضيًا، فراجع الإعدادات.',
    audience: 'مطوّرون ومستخدمون يريدون أن تبحث وكلاء الذكاء الاصطناعي في ملفاتهم ويحتاجون إلى معرفة ما يغادر الجهاز.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة AutoRAG',
    targetKeywords: [
      'autorag',
      'مراجعة autorag',
      'تطبيق dazzi',
      'خادم autorag mcp',
      'بحث محلي في الملفات للوكلاء',
      'autorag ollama',
      'rag محلي بدون docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**AutoRAG وكيل مجاني مفتوح المصدر يفهرس ملفاتك ويجيب عن أسئلتك حولها مع ذكر المصادر.** **تجري الفهرسة على جهازك افتراضيًا، لكن نموذج القرار المطلوب مستضاف إلى أن تغيّر الإعداد.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن تشغيل AutoRAG محليًا بالكامل؟',
        answer: 'بحسب الوثائق، نعم: اربط Ollama أو llama.cpp لنموذج المحادثة، واضبط `jev.backend: "sllm"` + `jev.sllm.model` ليستخدم اتخاذ القرار نموذجك أيضًا. وحدّد نموذجًا محليًا لتقسيم الأسئلة كذلك أو أوقفه.',
        bullets: [
          'يحتاج إلى 8 غيغابايت من الذاكرة وNode.js 24 أو Bun.',
          'بلا Docker، وتبقى الفهارس بجانب مصادرك.',
          'تطبيق Dazzi: أجهزة Mac بمعالج Apple وWindows، ومغلق المصدر.',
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
        label: 'قبل تثبيت AutoRAG',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو AutoRAG؟',
        anchor: 'what-is-autorag',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والنماذج المحلية',
        anchor: 'key-features',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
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
            text: 'AutoRAG وكيل بحث لسطر الأوامر وMCP يفهرس المستندات والبريد والمحادثات على حاسوبك ويذكر ما استند إليه.',
          },
          {
            type: 'plain-terms',
            text: 'تحدد له المجلدات والحسابات، فيستطيع وكيل الذكاء الاصطناعي البحث فيها بدل فتح الملفات واحدًا واحدًا.',
          },
        ],
        items: [
          'يقرأ بحسب README ملفات PDF وOffice وHWP والصوت والفيديو والبريد والمحادثات.',
          'يعمل مستقلًا أو خادم MCP لوكلاء البرمجة.',
          'يمكنه تدريب نماذج ترتيب صغيرة على جهازك من عمليات بحثك.',
          'تقسيم الأسئلة يستخدم أيضًا نموذجًا مستضافًا افتراضيًا بحسب الوثائق.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى وثائق المشروع وصفحات Dazzi وبلاغ عام واحد، قُرئت في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت AutoRAG أو اختباره.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت AutoRAG',
        content: '**تحقّق أولًا من خمسة أمور: النماذج الافتراضية، وما يرسله السؤال، ورخصة التطبيق، وتقارير أخطائه، وAutoRAG القديم.**',
        items: [
          'نموذج القرار: تقول [الوثائق](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md) إنه مطلوب ولا يمكن إيقافه. والافتراضي Dazzi Models إن سجّلت الدخول، وإلا OpenRouter. وبضبط `jev.backend: "sllm"` + `jev.sllm.model` يتولاه نموذج محادثة، ولو كان محليًا.',
          'إعدادات أخرى: بحسب [النماذج والمزوّدين](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md)، يستخدم تقسيم الأسئلة نموذجًا مستضافًا ما لم تحدد غيره أو توقفه.',
          'ما يغادر الجهاز: تذكر [ورقة الحقائق](https://dazziapp.com/facts/) أن السؤال والمقاطع اللازمة للإجابة تذهب إلى النموذج الذي اخترته.',
          'التطبيق المكتبي: تقول الورقة نفسها إن Dazzi مملوك وليس مفتوح المصدر. وتذكر [سياسة الخصوصية](https://api.dazziapp.com/privacy) أن تقارير الأخطاء مفعّلة افتراضيًا ويمكن إيقافها.',
          'الاسم: كان هذا المستودع يضم أداة Python لضبط خطوط RAG، وهي الآن في [مجلد legacy](https://github.com/Marker-Inc-Korea/AutoRAG/tree/main/legacy).',
          'بديل: [QMD](/ar/power-local-llm/qmd-review) إن كان بحثك أساسًا في ملاحظات Markdown من سطر الأوامر.',
        ],
        note: 'هذه أقوال المشروع والجهة المطوّرة، ولم تفحص PromptQuorum حركة الشبكة.',
      },
      overview: {
        id: 'what-is-autorag',
        title: 'ما هو AutoRAG؟',
        content: [
          '**AutoRAG هو المحرك: أداة سطر أوامر وواجهة طرفية ومكتبة TypeScript وخادم MCP.** يجمع البحث بالكلمات والبحث المتناثر والمتجهي مع بحث نصي في نسخ محلَّلة من ملفاتك.',
          'تقول الجهة المطوّرة إنه يعمل داخل بيئة معزولة في نظام التشغيل للقراءة فقط افتراضيًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: ['**ثبّت الحزمة عبر npm أو Bun، أو نزّل Dazzi إن أردت تطبيقًا مكتبيًا.**'],
        columns: ['الخيار', 'التفاصيل'],
        rows: [
          {
            'الخيار': 'سطر الأوامر',
            'التفاصيل': '`npm install -g @autorag/librarian`',
          },
          {
            'الخيار': 'المتطلبات',
            'التفاصيل': '8 غيغابايت ذاكرة، وNode.js 24 أو Bun 1.2',
          },
          {
            'الخيار': 'السعر',
            'التفاصيل': 'المحرك مجاني، والنماذج المستضافة يحاسب عليها مزوّدوها',
          },
          {
            'الخيار': 'التطبيق المكتبي',
            'التفاصيل': 'Dazzi: ‏macOS 13+ بمعالج Apple وWindows 10/11، بخطة مجانية وخطط مدفوعة',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[dazziapp.com](https://dazziapp.com)',
          },
          {
            'الخيار': 'الخصوصية',
            'التفاصيل': '[سياسة خصوصية Dazzi](https://api.dazziapp.com/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[GitHub](https://github.com/Marker-Inc-Korea/AutoRAG), Apache-2.0',
          },
        ],
        note: 'أحدث إصدار قُرئ هو 2.19.0 بتاريخ 25 ديسمبر 2026. وبحسب [ورقة الحقائق](https://dazziapp.com/facts/) يتطلب البحث المتجهي المحلي الكامل 24 غيغابايت من الذاكرة الموحدة على معالجات Apple أو بطاقة رسوميات بسعة 8 غيغابايت، وتستخدم الأجهزة الأصغر البحث بالكلمات والبحث المتناثر.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات والنماذج المحلية',
        content: ['**هذه البنود من الوثائق، ولم يُختبر أي منها.**'],
        items: [
          '**المصادر في مكانها.** تُفهرس المجلدات والأقراص السحابية والبريد والمراسلة والملاحظات وجلسات الوكلاء دون نقلها.',
          '**إجابات بمصادر.** تشير الإجابات إلى المقاطع المستخدمة.',
          '**التكيّف.** تدريب اختياري على الجهاز لنماذج ترتيب من سجل بحثك.',
          '**النسخ المكررة.** تُجمَّع المسودات المتشابهة ويُستخدم أحدثها.',
          '**الوصول عن بُعد.** يوفر Dazzi مرحّلًا لتطبيقات الذكاء الاصطناعي، وبحسب سياسته ليس مشفرًا من طرف إلى طرف.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          'مطوّرون يريدون أن تبحث وكلاؤهم في المستندات دون خدمات Docker.',
          'من لديهم مجلدات كبيرة متنوعة ويريدون إجابات بمصادر.',
          'مستخدمون مستعدون لضبط النماذج المحلية في ملف إعداد.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          'جودة البحث والإجابة مع النماذج المحلية أو المستضافة.',
          'نتائج قياس الأداء التي نشرتها الجهة المطوّرة من تقييمها الخاص.',
          'هل لا يرسل الإعداد المحلي بالكامل شيئًا عبر الشبكة.',
          'الحالة في [البلاغ 2495](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495): صف جدول موزّع على صفحتين في PDF يُستشهد به دون نطاق الصفحات.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[QMD](/ar/power-local-llm/qmd-review)',
            'المنصات': 'Mac، Windows، Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'بحث من سطر الأوامر في ملاحظات Markdown مع خادم MCP',
          },
          {
            'التطبيق': '[Xerj](/ar/power-local-llm/xerj-review)',
            'المنصات': 'Mac، Windows، Linux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'محرك بحث في ملف تنفيذي واحد للشيفرة والمستندات والسجلات، وهو إصدار مرشّح',
          },
        ],
        note: 'راجع الوثائق الحالية لكل مشروع، فلم تشغّلها PromptQuorum جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل AutoRAG هو Dazzi نفسه؟',
            a: 'لا. AutoRAG هو المحرك برخصة Apache-2.0، وDazzi تطبيق مكتبي مملوك مبني عليه.',
          },
          {
            q: 'هل يوجد تطبيق مكتبي لنظام Linux؟',
            a: 'لا. بحسب ورقة الحقائق يستخدم مستخدمو Linux سطر الأوامر والواجهة الطرفية وخادم MCP.',
          },
          {
            q: 'هل يحتاج إلى Docker؟',
            a: 'لا بحسب README. تُحفظ الفهارس بجانب مصادرك.',
          },
          {
            q: 'هل أحتاج إلى حساب؟',
            a: 'ليس مع نموذجك أو مفتاح API الخاص بك بحسب الوثائق. أما Dazzi Models المستضافة فتتطلب تسجيل الدخول.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يستحق AutoRAG النظر إن أردت طبقة بحث مفتوحة المصدر بين ملفاتك ووكيل ذكاء اصطناعي. لا تفترض أنه يعمل دون اتصال منذ البداية: اضبط نماذج المحادثة والتقسيم والقرار بنفسك، ثم تحقّق مما يرسله إعدادك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[GitHub: Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) — README والإصدارات والرخصة، قُرئت في 25 ديسمبر 2026',
          '[Decision model](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md), [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), [installation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/installation.md) — إعدادات النماذج والمتطلبات',
          '[Dazzi fact sheet](https://dazziapp.com/facts/) — التطبيق المكتبي وفئات العتاد والرخص، قُرئت في 25 ديسمبر 2026',
          '[Dazzi privacy policy](https://api.dazziapp.com/privacy) — ما ترسله الخدمة والتطبيق، قُرئ في 25 ديسمبر 2026',
          '[البلاغ 2495 (بلاغ مستخدم، مفتوح عند القراءة)](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[QMD](/ar/power-local-llm/qmd-review) — بحث في ملاحظاتك من سطر الأوامر مع MCP.',
          '[Xerj](/ar/power-local-llm/xerj-review) — بحث محلي وخادم MCP في ملف تنفيذي واحد.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'RAG & Document Chat',
    title: 'AutoRAG 评测：默认情况下决策模型用的是云端',
    seoTitle: 'AutoRAG 评测：默认情况下决策模型用的是云端',
    intro: 'AutoRAG 是一个 Apache-2.0 许可的检索代理：在原位置为文件、邮件和聊天记录建立索引，并通过命令行或 MCP 给出带出处的回答。Dazzi 是基于它的另一款闭源桌面应用。本文依据[代码仓库及文档](https://github.com/Marker-Inc-Korea/AutoRAG)和 [Dazzi 网站](https://dazziapp.com)。PromptQuorum 未安装也未测试两者。',
    metaDescription: 'AutoRAG 评测：Apache-2.0 许可的本地文件检索工具，支持 MCP。索引默认在本机完成，但必需的决策模型除非修改配置，否则使用云端服务。',
    twitterDescription: 'AutoRAG 无需移动文件即可检索。文档显示决策模型默认在云端，请先检查配置。',
    audience: '希望让 AI 智能体检索自己的文件、并需要了解哪些内容会离开电脑的开发者和用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'AutoRAG 评测',
    targetKeywords: ['autorag', 'autorag 评测', 'dazzi 应用', 'autorag mcp 服务器', '智能体本地文件检索', 'autorag ollama', '免 docker 本地 rag'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**AutoRAG 是免费开源的代理工具，为你的文件建立索引，并带出处回答相关问题。** **索引默认在本机完成，但必需的决策模型在修改配置之前使用云端服务。**',
    quickAnswerTop: {
      zh: {
        question: 'AutoRAG 能完全在本地运行吗？',
        answer: '文档称可以：聊天模型接入 Ollama 或 llama.cpp，并设置 `jev.backend: "sllm"` + `jev.sllm.model`，让决策步骤也使用你的模型。问题拆分也要指定本地模型，或将其关闭。',
        bullets: [
          '需要 8 GB 内存以及 Node.js 24 或 Bun。',
          '无需 Docker，索引保存在数据旁。',
          'Dazzi 支持 Apple 芯片 Mac 和 Windows，闭源。',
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
        label: '安装 AutoRAG 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'AutoRAG 是什么？',
        anchor: 'what-is-autorag',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与本地模型',
        anchor: 'key-features',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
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
            text: 'AutoRAG 是一个命令行和 MCP 检索代理，在本机索引文档、邮件和聊天记录，并标明引用内容。',
          },
          {
            type: 'plain-terms',
            text: '指定文件夹和账户后，AI 智能体可以直接查找内容，而不用逐个打开文件。',
          },
        ],
        items: [
          'README 称可读取 PDF、Office、HWP、音频、视频、邮件和聊天来源。',
          '可独立使用，也可作为编程智能体的 MCP 服务器。',
          '可在本机根据你的搜索记录训练小型排序模型。',
          '文档显示问题拆分默认也使用云端模型。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日读取的项目文档、Dazzi 页面和一个公开 issue。PromptQuorum 未安装也未测试 AutoRAG。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 AutoRAG 之前',
        content: '**安装前先确认五点：默认模型、提问会发送什么、桌面应用的许可、错误报告，以及旧版 AutoRAG。**',
        items: [
          '决策模型：[文档](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md) 称其为必需且无法关闭。登录时默认使用 Dazzi Models，否则使用 OpenRouter。设置 `jev.backend: "sllm"` + `jev.sllm.model` 后由聊天模型（可为本地模型）承担。',
          '其他默认值：据[模型与服务商](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md)，除非另行指定或关闭，问题拆分使用云端模型。',
          '离开电脑的内容：[资料页](https://dazziapp.com/facts/) 称问题和回答所需的段落会发送给所选模型。',
          '桌面应用：同一页面称 Dazzi 为专有软件，并非开源。其[隐私政策](https://api.dazziapp.com/privacy) 说明错误报告默认开启，可以关闭。',
          '名称：该仓库原本是用于调优 RAG 流水线的 Python 工具，现位于 [legacy 目录](https://github.com/Marker-Inc-Korea/AutoRAG/tree/main/legacy)。',
          '替代方案：如果主要在命令行搜索 Markdown 笔记，可看 [QMD](/zh/power-local-llm/qmd-review)。',
        ],
        note: '以上为项目和开发方自己的说明；PromptQuorum 未检查网络流量。',
      },
      overview: {
        id: 'what-is-autorag',
        title: 'AutoRAG 是什么？',
        content: [
          '**AutoRAG 是引擎本身：包含命令行工具、终端界面、TypeScript 库和 MCP 服务器。** 它结合关键词、稀疏和向量检索，并对解析后的文件副本做文本搜索。',
          '开发方称它默认在只读的操作系统沙箱中运行。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**用 npm 或 Bun 安装软件包；需要桌面应用则下载 Dazzi。**'],
        columns: ['项目', '详情'],
        rows: [
          {
            '项目': '命令行',
            '详情': '`npm install -g @autorag/librarian`',
          },
          {
            '项目': '运行要求',
            '详情': '8 GB 内存，Node.js 24 或 Bun 1.2',
          },
          {
            '项目': '价格',
            '详情': '引擎免费；云端模型由服务商收费',
          },
          {
            '项目': '桌面应用',
            '详情': 'Dazzi：Apple 芯片的 macOS 13+、Windows 10/11；有免费档和付费方案',
          },
          {
            '项目': '官网',
            '详情': '[dazziapp.com](https://dazziapp.com)',
          },
          {
            '项目': '隐私',
            '详情': '[Dazzi 隐私政策](https://api.dazziapp.com/privacy)',
          },
          {
            '项目': '源代码',
            '详情': '[GitHub](https://github.com/Marker-Inc-Korea/AutoRAG), Apache-2.0',
          },
        ],
        note: '本文读取的最新版本为 2026 年 12 月 25 日的 2.19.0。据[资料页](https://dazziapp.com/facts/)，完整的本地向量检索需要 Apple 芯片 24 GB 统一内存或 8 GB 显卡；配置较低的机器使用关键词和稀疏检索。',
      },
      features: {
        id: 'key-features',
        title: '功能与本地模型',
        content: ['**以下内容来自文档，均未经测试。**'],
        items: [
          '**原地索引。** 文件夹、网盘、邮件、即时通讯、笔记和智能体会话无需搬移。',
          '**带出处的回答。** 回答会指向所依据的段落。',
          '**自适应。** 可选在本机根据搜索日志训练排序模型。',
          '**重复版本。** 相近的草稿归为一组并使用最新版。',
          '**远程访问。** Dazzi 为 AI 应用提供中继；其政策说明该中继并非端到端加密。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: ['希望编程智能体无需 Docker 服务即可检索文档的开发者。', '拥有大量混合文件、需要带出处回答的人。', '愿意在配置文件中设置本地模型的用户。'],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '本地或云端模型下的检索与回答质量。',
          '开发方自行评测得出的基准结果。',
          '完全本地配置是否不发送任何网络数据。',
          '[issue 2495](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495) 描述的情况：跨两页的 PDF 表格行被引用时缺少页码范围。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[QMD](/zh/power-local-llm/qmd-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '面向 Markdown 笔记的命令行搜索，带 MCP 服务器',
          },
          {
            '应用': '[Xerj](/zh/power-local-llm/xerj-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '单一可执行文件的代码、文档和日志搜索引擎；候选发布版',
          },
        ],
        note: '请查看各项目的最新文档；PromptQuorum 未做并排运行。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'AutoRAG 和 Dazzi 是一回事吗？',
            a: '不是。AutoRAG 是 Apache-2.0 引擎，Dazzi 是基于它的专有桌面应用。',
          },
          {
            q: '有 Linux 桌面应用吗？',
            a: '没有。资料页称 Linux 用户可使用命令行、终端界面和 MCP 服务器。',
          },
          {
            q: '需要 Docker 吗？',
            a: 'README 称不需要，索引保存在数据旁。',
          },
          {
            q: '需要账户吗？',
            a: '文档显示使用自己的模型或 API 密钥时不需要；托管的 Dazzi Models 需要登录。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果想在文件和 AI 智能体之间加一层开源检索，AutoRAG 值得关注。不要默认它开箱即离线：请自行设置聊天、拆分和决策模型，并核实你的配置会发送什么。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[GitHub: Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) — README、版本发布与许可证，2026 年 12 月 25 日读取',
          '[Decision model](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md), [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), [installation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/installation.md) — 模型默认值与运行要求',
          '[Dazzi fact sheet](https://dazziapp.com/facts/) — 桌面应用、硬件分级与许可，2026 年 12 月 25 日读取',
          '[Dazzi privacy policy](https://api.dazziapp.com/privacy) — 服务与应用发送的数据，2026 年 12 月 25 日读取',
          '[Issue 2495（用户报告，读取时未关闭）](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[QMD](/zh/power-local-llm/qmd-review) — 带 MCP 的笔记命令行搜索。',
          '[Xerj](/zh/power-local-llm/xerj-review) — 单文件本地搜索与 MCP 服务器。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    theme: 'RAG & Document Chat',
    title: 'AutoRAG 리뷰: 결정 모델은 기본값이 외부 서비스',
    seoTitle: 'AutoRAG 리뷰: 결정 모델은 기본값이 외부 서비스',
    intro: 'AutoRAG는 파일, 메일, 채팅을 있는 자리에서 색인하고 명령줄이나 MCP로 출처와 함께 답하는 Apache-2.0 검색 에이전트입니다. Dazzi는 이를 기반으로 한 별도의 비공개 소스 데스크톱 앱입니다. 이 리뷰는 [저장소와 문서](https://github.com/Marker-Inc-Korea/AutoRAG), [Dazzi 사이트](https://dazziapp.com)를 바탕으로 합니다. PromptQuorum은 둘 다 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'AutoRAG 리뷰: 내 파일을 검색하는 Apache-2.0 MCP 도구입니다. 색인은 로컬에서 하지만 필수인 결정 모델은 설정을 바꾸지 않으면 외부 서비스입니다.',
    twitterDescription: 'AutoRAG는 파일을 옮기지 않고 검색합니다. 문서상 결정 모델은 기본값이 외부 서비스이므로 설정을 확인하세요.',
    audience: 'AI 에이전트가 자신의 파일을 검색하게 하려 하며 무엇이 컴퓨터 밖으로 나가는지 알아야 하는 개발자와 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'AutoRAG 리뷰',
    targetKeywords: [
      'autorag',
      'autorag 리뷰',
      'dazzi 앱',
      'autorag mcp 서버',
      '에이전트용 로컬 파일 검색',
      'autorag ollama',
      'docker 없는 로컬 rag',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**AutoRAG는 내 파일을 색인하고 출처와 함께 질문에 답하는 무료 오픈소스 에이전트입니다.** **색인은 기본적으로 내 컴퓨터에서 하지만, 필수인 결정 모델은 설정을 바꾸기 전까지 외부 서비스입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'AutoRAG를 완전히 로컬로 실행할 수 있나요?',
        answer: '문서에 따르면 가능합니다. 채팅 모델로 Ollama나 llama.cpp를 연결하고, 결정 단계도 내 모델을 쓰도록 `jev.backend: "sllm"` + `jev.sllm.model`를 설정합니다. 질문 분할에도 로컬 모델을 지정하거나 끄세요.',
        bullets: [
          '8GB RAM과 Node.js 24 또는 Bun이 필요합니다.',
          'Docker가 필요 없고 색인은 원본 옆에 둡니다.',
          'Dazzi 앱은 Apple 실리콘 Mac과 Windows용이며 비공개 소스입니다.',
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
        label: 'AutoRAG 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'AutoRAG란?',
        anchor: 'what-is-autorag',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 모델',
        anchor: 'key-features',
      },
      {
        label: '누구에게 적합한가',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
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
            text: 'AutoRAG는 문서, 메일, 채팅을 내 컴퓨터에서 색인하고 근거를 표시하는 명령줄·MCP 검색 에이전트입니다.',
          },
          {
            type: 'plain-terms',
            text: '폴더와 계정을 지정하면 AI 에이전트가 파일을 하나씩 여는 대신 내용을 찾아볼 수 있습니다.',
          },
        ],
        items: [
          'README에 따르면 PDF, Office, HWP, 오디오, 비디오, 메일, 채팅을 읽습니다.',
          '단독으로 쓰거나 코딩 에이전트용 MCP 서버로 쓸 수 있습니다.',
          '검색 기록으로 작은 순위 모델을 내 기기에서 학습할 수 있습니다.',
          '문서에 따르면 질문 분할도 기본값은 외부 모델입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 프로젝트 문서, Dazzi 페이지, 공개 이슈 1건을 바탕으로 합니다. PromptQuorum은 AutoRAG를 설치하거나 테스트하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AutoRAG 설치 전에 확인할 것',
        content: '**설치 전에 다섯 가지를 확인하세요. 기본 모델, 질문 시 전송 내용, 앱 라이선스, 오류 보고, 예전 AutoRAG와의 차이입니다.**',
        items: [
          '결정 모델: [문서](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md)에 따르면 필수이며 끌 수 없습니다. 로그인하면 Dazzi Models, 아니면 OpenRouter가 기본값입니다. `jev.backend: "sllm"` + `jev.sllm.model`로 설정하면 로컬을 포함한 채팅 모델이 맡습니다.',
          '다른 기본값: [모델과 제공업체](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md)에 따르면 다른 모델을 지정하거나 끄지 않는 한 질문 분할은 외부 모델을 씁니다.',
          '컴퓨터 밖으로 나가는 것: [자료표](https://dazziapp.com/facts/)에 따르면 질문과 답변에 필요한 구절이 선택한 모델로 전달됩니다.',
          '데스크톱 앱: 같은 자료는 Dazzi가 오픈소스가 아닌 독점 소프트웨어라고 밝힙니다. [개인정보처리방침](https://api.dazziapp.com/privacy)에 따르면 오류 보고는 기본으로 켜져 있고 끌 수 있습니다.',
          '이름: 이 저장소에는 원래 RAG 파이프라인을 조정하는 Python 도구가 있었고, 지금은 [legacy 폴더](https://github.com/Marker-Inc-Korea/AutoRAG/tree/main/legacy)에 있습니다.',
          '대안: 주로 명령줄에서 Markdown 노트를 검색한다면 [QMD](/ko/power-local-llm/qmd-review).',
        ],
        note: '위 내용은 프로젝트와 개발사의 설명이며, PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다.',
      },
      overview: {
        id: 'what-is-autorag',
        title: 'AutoRAG란?',
        content: [
          '**AutoRAG는 엔진으로, 명령줄 도구, 터미널 화면, TypeScript 라이브러리, MCP 서버를 제공합니다.** 키워드, 희소, 벡터 검색을 파싱한 파일 사본의 텍스트 검색과 결합합니다.',
          '개발사에 따르면 기본적으로 읽기 전용인 운영체제 샌드박스에서 실행됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: ['**npm이나 Bun으로 패키지를 설치하고, 데스크톱 앱이 필요하면 Dazzi를 내려받습니다.**'],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': '명령줄',
            '내용': '`npm install -g @autorag/librarian`',
          },
          {
            '항목': '요구 사항',
            '내용': 'RAM 8GB, Node.js 24 또는 Bun 1.2',
          },
          {
            '항목': '가격',
            '내용': '엔진은 무료, 외부 모델은 각 업체가 과금',
          },
          {
            '항목': '데스크톱 앱',
            '내용': 'Dazzi: Apple 실리콘 macOS 13+, Windows 10/11. 무료 등급과 유료 요금제',
          },
          {
            '항목': '웹사이트',
            '내용': '[dazziapp.com](https://dazziapp.com)',
          },
          {
            '항목': '개인정보',
            '내용': '[Dazzi 개인정보처리방침](https://api.dazziapp.com/privacy)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub](https://github.com/Marker-Inc-Korea/AutoRAG), Apache-2.0',
          },
        ],
        note: '읽은 최신 버전은 2026년 12월 25일의 2.19.0입니다. [자료표](https://dazziapp.com/facts/)에 따르면 전체 로컬 벡터 검색에는 Apple 실리콘 통합 메모리 24GB 또는 8GB 그래픽 카드가 필요하며, 그보다 낮은 사양은 키워드와 희소 검색을 씁니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 로컬 모델',
        content: ['**아래 항목은 문서의 내용이며 테스트하지 않았습니다.**'],
        items: [
          '**원본 그대로.** 폴더, 클라우드 드라이브, 메일, 메신저, 노트, 에이전트 세션을 옮기지 않고 색인합니다.',
          '**출처 있는 답변.** 답변은 근거 구절을 가리킵니다.',
          '**적응 학습.** 검색 기록으로 순위 모델을 기기에서 학습하는 선택 기능입니다.',
          '**중복 버전.** 거의 같은 초안을 묶어 최신본을 사용합니다.',
          '**원격 접속.** Dazzi는 AI 앱용 중계를 제공하며, 방침에 따르면 종단간 암호화는 아닙니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          'Docker 서비스 없이 코딩 에이전트가 문서를 검색하게 하려는 개발자.',
          '다양한 파일이 많고 출처 있는 답변을 원하는 사람.',
          '설정 파일에서 로컬 모델을 지정할 수 있는 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '로컬 또는 외부 모델에서의 검색·답변 품질.',
          '개발사가 자체 평가한 벤치마크 결과.',
          '완전 로컬 설정이 네트워크로 아무것도 보내지 않는지.',
          '[이슈 2495](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)의 사례: PDF 두 페이지에 걸친 표의 행이 페이지 범위 없이 인용됩니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[QMD](/ko/power-local-llm/qmd-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'MCP 서버를 갖춘 Markdown 노트 명령줄 검색',
          },
          {
            '앱': '[Xerj](/ko/power-local-llm/xerj-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '코드·문서·로그용 단일 바이너리 검색 엔진, 릴리스 후보',
          },
        ],
        note: '각 프로젝트의 최신 문서를 확인하세요. PromptQuorum은 나란히 실행해 보지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'AutoRAG와 Dazzi는 같은 것인가요?',
            a: '아니요. AutoRAG는 Apache-2.0 엔진이고 Dazzi는 이를 기반으로 한 독점 데스크톱 앱입니다.',
          },
          {
            q: 'Linux용 데스크톱 앱이 있나요?',
            a: '없습니다. 자료표에 따르면 Linux에서는 명령줄, 터미널 화면, MCP 서버를 씁니다.',
          },
          {
            q: 'Docker가 필요한가요?',
            a: 'README에 따르면 필요 없습니다. 색인은 원본 옆에 저장됩니다.',
          },
          {
            q: '계정이 필요한가요?',
            a: '문서에 따르면 자체 모델이나 API 키를 쓰면 필요 없습니다. 호스팅되는 Dazzi Models는 로그인이 필요합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '파일과 AI 에이전트 사이에 오픈소스 검색 계층을 원한다면 AutoRAG는 살펴볼 만합니다. 처음부터 오프라인이라고 생각하지 말고 채팅, 분할, 결정 모델을 직접 설정한 뒤 무엇이 전송되는지 확인하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub: Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) — README, 릴리스, 라이선스, 2026년 12월 25일 확인',
          '[Decision model](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/retrieval/jev.md), [models and providers](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/models.md), [installation](https://github.com/Marker-Inc-Korea/AutoRAG/blob/main/docs/guide/installation.md) — 모델 기본값과 요구 사항',
          '[Dazzi fact sheet](https://dazziapp.com/facts/) — 데스크톱 앱, 하드웨어 등급, 라이선스, 2026년 12월 25일 확인',
          '[Dazzi privacy policy](https://api.dazziapp.com/privacy) — 서비스와 앱이 보내는 항목, 2026년 12월 25일 확인',
          '[이슈 2495 (사용자 보고, 확인 시점에 미해결)](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2495)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[QMD](/ko/power-local-llm/qmd-review) — MCP를 갖춘 노트 명령줄 검색.',
          '[Xerj](/ko/power-local-llm/xerj-review) — 단일 바이너리 로컬 검색과 MCP 서버.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
