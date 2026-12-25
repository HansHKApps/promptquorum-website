// Memorix review. Facts read 2026-12-25 from mem.rglens.com and github.com/AVIDS2/memorix (README, docs, SECURITY.md,
// release v2.5.0 dated 2026-12-24, open issues). Not installed or tested by PromptQuorum.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://mem.rglens.com/',
    nugget: {
      angle: 'Writing to an existing topic key updates the record in place, so earlier text is not kept as a second copy.',
      fact: 'The README says writing to the same topicKey updates the record and increments its revision; issue 492, open on 24 December 2026, reports that earlier text is then no longer in the database.',
      sourceUrl: 'https://github.com/AVIDS2/memorix/issues/492',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Memorix Review: Updating a Topic Replaces the Old Text',
    seoTitle: 'Memorix Review: Updating a Topic Replaces the Old Text',
    intro: 'Memorix is an open-source project by the developer AVIDS2 with its own [website](https://mem.rglens.com). This review is based on that site, the README, the documentation, the release notes and open issues, read on 25 December 2026; PromptQuorum has not installed or tested Memorix.',
    metaDescription: 'Memorix is a free Apache-2.0 memory layer that lets coding agents share project decisions on your machine. Check what a topic update overwrites first.',
    twitterDescription: 'Memorix stores project decisions in SQLite on your machine and shares them with coding agents over MCP. Updating a topic key replaces the text.',
    audience: 'Developers who switch between AI coding agents and want them to share project decisions, and who need to know what is stored and where text can be sent.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'memorix review',
    targetKeywords: [
      'memorix review',
      'memorix',
      'memorix mcp',
      'coding agent memory',
      'local memory for claude code',
      'shared memory mcp server',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Memorix is a free, Apache-2.0 memory layer that lets AI coding agents share project decisions, code context and lessons through MCP, stored in SQLite on your machine.** **Writing to an existing topic key updates that record instead of keeping a second copy.**',
    quickAnswerTop: {
      en: {
        question: 'Does Memorix need a model or API key?',
        answer: 'No. According to the project, local storage and full-text search work without a model key. Models for memory processing and embeddings are optional.',
        bullets: [
          'Needs Node.js 22.19.0 or later and Git; projects are identified by Git.',
          'Memory is stored in SQLite on your machine; store sync is off unless you set it up.',
          'The agent you connect may send recalled text to its own model provider.',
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
        label: 'What Is Memorix?',
        anchor: 'what-is-memorix',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'not-verified',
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
            text: 'Memorix is a local notebook for your project that different AI coding agents can read and write.',
          },
          {
            type: 'plain-terms',
            text: 'A decision saved while working with one agent can be looked up later with another.',
          },
        ],
        items: [
          'Latest release: version 2.5.0, published 24 December 2026.',
          'Price and licence: free under Apache-2.0.',
          'Setup: one npm command, then a setup command for each agent.',
          'Extras: hooks for automatic capture, a local dashboard, a bundled terminal agent called memcode and a TypeScript SDK.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Nothing here was installed or run by us; retrieval quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Memorix',
        content: '**Memorix writes into your agents’ configuration and keeps notes about your code, so look at both first.**',
        items: [
          'Configuration files: the setup command installs plugins, MCP entries, guidance files and hooks; the project documents a dry run that previews the files.',
          'Automatic capture: hooks can record session events; where hooks are optional, the `--noHooks` flag skips them.',
          'Secrets: the project says never to store credentials in project memory.',
          'Updates to a topic: the same topic key updates the record and raises its revision number; use a new key to keep the old record.',
          'Network exposure: the supplied Docker setup binds to the local machine without a password; do not open it to the internet.',
        ],
        note: 'Checked on 25 December 2026. Back up shared settings files before upgrading, as the release notes advise.',
      },
      overview: {
        id: 'what-is-memorix',
        title: 'What Is Memorix?',
        content: [
          '**Memorix is a local-first memory layer for coding agents.** It offers an MCP server, a command-line tool and hooks, and names Claude Code, Codex CLI, Copilot CLI, Cursor, Gemini CLI and others as supported clients.',
          'According to the project, it keeps observations, reasoning notes, Git commit memories and code references, and can show which decision was valid on a given date.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Memorix is installed from npm; Docker is an optional route for a shared server.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'npm package',
            'How to get it': '`npm install -g memorix`',
          },
          {
            Option: 'Agent setup',
            'How to get it': '[Setup Guide](https://github.com/AVIDS2/memorix/blob/main/docs/SETUP.md)',
          },
          {
            Option: 'Docker',
            'How to get it': '[Docker guide](https://github.com/AVIDS2/memorix/blob/main/docs/DOCKER.md)',
          },
          {
            Option: 'Website',
            'How to get it': '[mem.rglens.com](https://mem.rglens.com)',
          },
          {
            Option: 'Source code',
            'How to get it': '[AVIDS2/memorix](https://github.com/AVIDS2/memorix)',
          },
        ],
        note: 'Node.js 22.19.0 or later and Git are required.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**Features as described by the project.**',
        ],
        items: [
          '**Shared memory over MCP.** Agents connected to the same Git project read and write one pool.',
          '**Time-aware lookup.** Records can carry validity dates and superseded decisions are filtered by default.',
          '**Code references.** A code graph covers files and TypeScript or JavaScript symbols.',
          '**Dashboard.** A local page shows memories, sources and retention, with cleanup actions.',
          '**Git memory.** An optional post-commit hook turns commits into memories.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The project says the records are kept in SQLite on your machine.** Connected agents may send recalled text to their model provider.',
          'If you configure a model for memory processing or API embeddings, text goes to that provider. Store sync to a folder, GitHub, S3 or Postgres is off unless you set it up.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the developer’s statements; we did not inspect network traffic or the code.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'What We Could Not Verify',
        items: [
          '**Speed and recall figures.** The published benchmarks are the developer’s own, run on one Windows machine with a local test set.',
          '**Overwritten text.** An open issue from 24 December 2026 reports that after repeated updates to one topic key, earlier text is no longer in the database.',
          '**Privacy policy.** We found no privacy policy on the website.',
          '**Publisher.** No company or country was found for the developer.',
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
            App: '[Engram](/power-local-llm/engram-review)',
            Platforms: 'Mac, Linux, Windows',
            'Price / license': 'Free / MIT',
            'Key difference': 'Local memory over MCP; runs no model of its own',
          },
          {
            App: '[Basic Memory](/power-local-llm/basic-memory-review)',
            Platforms: 'Mac, Windows, Linux, web',
            'Price / license': 'Freemium / AGPL-3.0',
            'Key difference': 'Keeps memory as Markdown files; optional paid cloud',
          },
          {
            App: '[agentmemory](/power-local-llm/agentmemory-review)',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Memory server whose hooks record prompts and tool output',
          },
          {
            App: '[claude-mem](/power-local-llm/claude-mem-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / Apache-2.0',
            'Key difference': 'Writes session notes with a language model',
          },
        ],
        note: 'The rows summarise our reviews of each tool; we did not test them against one another.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which agents does Memorix work with?',
            a: 'The project names more than 20 clients, among them Claude Code, Codex CLI, Cursor, Copilot CLI, Gemini CLI and OpenCode, plus any MCP client.',
          },
          {
            q: 'Is my memory uploaded?',
            a: 'The project says records stay local by default. Your coding agent, and any model provider you configure, can still receive text.',
          },
          {
            q: 'Can I keep the old version of a note?',
            a: 'Writing to the same topic key replaces it. The documentation says to use a new key if you want the old record kept separately.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Memorix fits developers who move between several coding agents in Git projects and want one local record of decisions. Keep separate topic keys for conclusions you may need again, and check what your agents send to their providers.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/AVIDS2/memorix/blob/main/README.md) — features, install and memory model, read 25 December 2026.',
          '[Configuration](https://github.com/AVIDS2/memorix/blob/main/docs/CONFIGURATION.md) — model settings, network binding and store sync.',
          '[Release v2.5.0](https://github.com/AVIDS2/memorix/releases/tag/v2.5.0) — version 2.5.0, 24 December 2026.',
          '[Issue 492](https://github.com/AVIDS2/memorix/issues/492) — open report on topic updates, opened 24 December 2026.',
          '[Website](https://mem.rglens.com) — product description.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Engram Review](/power-local-llm/engram-review) — local memory over MCP.',
          '[Basic Memory Review](/power-local-llm/basic-memory-review) — memory kept as Markdown.',
          '[agentmemory Review](/power-local-llm/agentmemory-review) — a memory server with hooks.',
          '[Local LLM Software Directory](/directory) — the catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Memorix Review: Updating a Topic Replaces the Old Text',
      description: 'Memorix is a free Apache-2.0 memory layer that lets coding agents share project decisions on your machine. Check what a topic update overwrites first.',
      url: 'https://www.promptquorum.com/power-local-llm/memorix-review',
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
          name: 'Memorix',
        },
        {
          '@type': 'Thing',
          name: 'Coding agent memory',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/memorix-review',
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
          name: 'Memorix Review',
          item: 'https://www.promptquorum.com/power-local-llm/memorix-review',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Memorix im Check: Themen-Updates ersetzen den alten Text',
    seoTitle: 'Memorix im Check: Themen-Updates ersetzen den alten Text',
    intro: 'Memorix ist ein quelloffenes Projekt des Entwicklers AVIDS2 mit eigener [Website](https://mem.rglens.com). Diese Rezension stützt sich auf die Website, die README, die Dokumentation, die Versionshinweise und offene Einträge, gelesen am 25. Dezember 2026; PromptQuorum hat Memorix weder installiert noch getestet.',
    metaDescription: 'Memorix ist ein kostenloser Speicher (Apache-2.0), mit dem Coding-Agenten Projektentscheidungen lokal teilen. Prüfen Sie, was Updates überschreiben.',
    twitterDescription: 'Memorix legt Projektentscheidungen in SQLite auf Ihrem Rechner ab und teilt sie über MCP. Updates zum selben Thema ersetzen den Text.',
    audience: 'Entwickler, die zwischen KI-Coding-Agenten wechseln, Entscheidungen gemeinsam nutzen wollen und wissen müssen, was gespeichert wird und wohin Text gehen kann.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'memorix erfahrung',
    targetKeywords: [
      'memorix erfahrung',
      'memorix',
      'memorix mcp',
      'gedächtnis für coding agenten',
      'claude code lokales gedächtnis',
      'mcp speicher server',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Memorix ist ein kostenloser Speicher unter Apache-2.0, über den KI-Coding-Agenten per MCP Projektentscheidungen, Code-Kontext und Erkenntnisse teilen, abgelegt in SQLite auf Ihrem Rechner.** **Wird in einen vorhandenen Themenschlüssel geschrieben, wird dieser Eintrag aktualisiert und keine zweite Kopie angelegt.**',
    quickAnswerTop: {
      de: {
        question: 'Braucht Memorix ein Modell oder einen API-Schlüssel?',
        answer: 'Nein. Laut Projekt funktionieren lokale Speicherung und Volltextsuche ohne Modellschlüssel. Modelle für die Aufbereitung und Embeddings sind optional.',
        bullets: [
          'Benötigt Node.js ab 22.19.0 und Git; Projekte werden über Git erkannt.',
          'Der Speicher liegt in SQLite auf Ihrem Rechner; Synchronisation ist ohne Einrichtung aus.',
          'Der verbundene Agent kann abgerufenen Text an seinen Modellanbieter senden.',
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
        label: 'Was ist Memorix?',
        anchor: 'what-is-memorix',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die Software macht',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'not-verified',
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
            text: 'Memorix ist ein lokales Notizbuch zum Projekt, das verschiedene KI-Coding-Agenten lesen und beschreiben.',
          },
          {
            type: 'plain-terms',
            text: 'Eine mit einem Agenten gespeicherte Entscheidung lässt sich später mit einem anderen nachschlagen.',
          },
        ],
        items: [
          'Neueste Version: 2.5.0 vom 24. Dezember 2026.',
          'Preis und Lizenz: kostenlos unter Apache-2.0.',
          'Einrichtung: ein npm-Befehl, danach ein Setup-Befehl je Agent.',
          'Extras: Hooks zur automatischen Erfassung, lokales Dashboard, Terminal-Agent memcode und TypeScript-SDK.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Wir haben nichts davon installiert oder ausgeführt; Trefferqualität und Tempo werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Memorix installieren',
        content: '**Memorix schreibt in die Konfiguration Ihrer Agenten und hält Notizen zu Ihrem Code fest; prüfen Sie beides zuerst.**',
        items: [
          'Konfigurationsdateien: Das Setup installiert Plugins, MCP-Einträge, Anleitungsdateien und Hooks; laut Projekt zeigt ein Probelauf die Dateien vorab.',
          'Automatische Erfassung: Hooks können Sitzungsereignisse aufzeichnen; wo sie optional sind, lässt `--noHooks` sie weg.',
          'Geheimnisse: Laut Projekt gehören Zugangsdaten nie in den Projektspeicher.',
          'Themen-Updates: Derselbe Themenschlüssel aktualisiert den Eintrag und erhöht die Revisionsnummer; für den alten Stand nehmen Sie einen neuen Schlüssel.',
          'Netzwerk: Die mitgelieferte Docker-Konfiguration ist ohne Passwort an den eigenen Rechner gebunden; öffnen Sie sie nicht ins Internet.',
        ],
        note: 'Geprüft am 25. Dezember 2026. Sichern Sie gemeinsam genutzte Einstellungsdateien vor dem Update, wie die Versionshinweise raten.',
      },
      overview: {
        id: 'what-is-memorix',
        title: 'Was ist Memorix?',
        content: [
          '**Memorix ist ein lokal ausgerichteter Speicher für Coding-Agenten.** Er bietet MCP-Server, Kommandozeilenwerkzeug und Hooks und nennt unter anderem Claude Code, Codex CLI, Copilot CLI, Cursor und Gemini CLI als Clients.',
          'Laut Projekt speichert er Beobachtungen, Begründungen, Git-Commit-Einträge und Code-Verweise und kann zeigen, welche Entscheidung an einem bestimmten Datum galt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Memorix wird über npm installiert; Docker ist ein optionaler Weg für einen gemeinsamen Server.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'npm-Paket',
            'So erhalten Sie es': '`npm install -g memorix`',
          },
          {
            Option: 'Agenten einrichten',
            'So erhalten Sie es': '[Setup Guide](https://github.com/AVIDS2/memorix/blob/main/docs/SETUP.md)',
          },
          {
            Option: 'Docker',
            'So erhalten Sie es': '[Docker guide](https://github.com/AVIDS2/memorix/blob/main/docs/DOCKER.md)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[mem.rglens.com](https://mem.rglens.com)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[AVIDS2/memorix](https://github.com/AVIDS2/memorix)',
          },
        ],
        note: 'Node.js ab 22.19.0 und Git sind erforderlich.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Software macht',
        content: [
          '**Funktionen laut Projekt.**',
        ],
        items: [
          '**Gemeinsamer Speicher über MCP.** Agenten im selben Git-Projekt lesen und schreiben einen Bestand.',
          '**Zeitbezogene Abfrage.** Einträge können Gültigkeitsdaten tragen; ersetzte Entscheidungen werden standardmäßig ausgeblendet.',
          '**Code-Verweise.** Ein Code-Graph erfasst Dateien und TypeScript- oder JavaScript-Symbole.',
          '**Dashboard.** Eine lokale Seite zeigt Einträge, Quellen und Aufbewahrung samt Aufräumaktionen.',
          '**Git-Speicher.** Ein optionaler Post-Commit-Hook macht Commits zu Einträgen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt liegen die Einträge in SQLite auf Ihrem Rechner.** Verbundene Agenten können abgerufenen Text an ihren Modellanbieter senden.',
          'Richten Sie ein Modell zur Aufbereitung oder API-Embeddings ein, geht Text an diesen Anbieter. Synchronisation mit Ordner, GitHub, S3 oder Postgres ist ohne Einrichtung aus.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Entwicklers; wir haben weder Netzwerkverkehr noch Code untersucht.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo- und Trefferwerte.** Die veröffentlichten Benchmarks stammen vom Entwickler, gemessen auf einem Windows-Rechner mit lokalem Testbestand.',
          '**Überschriebener Text.** Ein offener Eintrag vom 24. Dezember 2026 meldet, dass nach mehreren Updates eines Themenschlüssels frühere Texte nicht mehr in der Datenbank stehen.',
          '**Datenschutzerklärung.** Auf der Website fanden wir keine.',
          '**Anbieter.** Weder Firma noch Land des Entwicklers ließen sich finden.',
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
            App: '[Engram](/de/power-local-llm/engram-review)',
            Plattformen: 'Mac, Linux, Windows',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Lokaler Speicher über MCP; führt kein eigenes Modell aus',
          },
          {
            App: '[Basic Memory](/de/power-local-llm/basic-memory-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Freemium / AGPL-3.0',
            'Wichtigster Unterschied': 'Speichert als Markdown-Dateien; optionale Bezahl-Cloud',
          },
          {
            App: '[agentmemory](/de/power-local-llm/agentmemory-review)',
            Plattformen: 'Mac, Windows, Linux, selbst gehostet',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Speicherserver, dessen Hooks Prompts und Werkzeugausgaben aufzeichnen',
          },
          {
            App: '[claude-mem](/de/power-local-llm/claude-mem-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Apache-2.0',
            'Wichtigster Unterschied': 'Schreibt Sitzungsnotizen mit einem Sprachmodell',
          },
        ],
        note: 'Die Zeilen fassen unsere Rezensionen zusammen; wir haben die Werkzeuge nicht gegeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Mit welchen Agenten arbeitet Memorix?',
            a: 'Das Projekt nennt mehr als 20 Clients, darunter Claude Code, Codex CLI, Cursor, Copilot CLI, Gemini CLI und OpenCode, dazu jeden MCP-Client.',
          },
          {
            q: 'Wird mein Speicher hochgeladen?',
            a: 'Laut Projekt bleiben die Einträge standardmäßig lokal. Ihr Coding-Agent und ein von Ihnen eingerichteter Anbieter können dennoch Text erhalten.',
          },
          {
            q: 'Kann ich die alte Fassung einer Notiz behalten?',
            a: 'Schreiben in denselben Themenschlüssel ersetzt sie. Laut Dokumentation nehmen Sie einen neuen Schlüssel, wenn der alte Eintrag getrennt bleiben soll.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Memorix passt zu Entwicklern, die in Git-Projekten zwischen mehreren Coding-Agenten wechseln und ein lokales Entscheidungsprotokoll möchten. Legen Sie für Schlussfolgerungen, die Sie noch brauchen, eigene Themenschlüssel an und prüfen Sie, was Ihre Agenten an Anbieter senden.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README](https://github.com/AVIDS2/memorix/blob/main/README.md) — Funktionen, Installation und Speichermodell, gelesen am 25. Dezember 2026.',
          '[Configuration](https://github.com/AVIDS2/memorix/blob/main/docs/CONFIGURATION.md) — Modelleinstellungen, Netzwerkbindung und Synchronisation.',
          '[Release v2.5.0](https://github.com/AVIDS2/memorix/releases/tag/v2.5.0) — Version 2.5.0, 24. Dezember 2026.',
          '[Issue 492](https://github.com/AVIDS2/memorix/issues/492) — offene Meldung zu Themen-Updates vom 24. Dezember 2026.',
          '[Website](https://mem.rglens.com) — Produktbeschreibung.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Engram im Überblick](/de/power-local-llm/engram-review) — lokaler Speicher über MCP.',
          '[Basic Memory im Überblick](/de/power-local-llm/basic-memory-review) — Speicher als Markdown.',
          '[agentmemory im Überblick](/de/power-local-llm/agentmemory-review) — Speicherserver mit Hooks.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Memorix : une mise à jour de sujet remplace l’ancien texte',
    seoTitle: 'Memorix : une mise à jour de sujet remplace l’ancien texte',
    intro: 'Memorix est un projet open source du développeur AVIDS2, avec son propre [site](https://mem.rglens.com). Cet avis s’appuie sur ce site, le README, la documentation, les notes de version et les tickets ouverts, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Memorix.',
    metaDescription: 'Memorix est une mémoire gratuite (Apache-2.0) qui permet aux agents de code de partager vos décisions en local. Vérifiez ce qu’une mise à jour écrase.',
    twitterDescription: 'Memorix garde les décisions du projet dans SQLite sur votre machine et les partage via MCP. Une mise à jour d’un sujet remplace le texte.',
    audience: 'Développeurs qui alternent entre agents de code IA, veulent partager les décisions du projet et savoir ce qui est stocké et où le texte peut partir.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'memorix avis',
    targetKeywords: [
      'memorix avis',
      'memorix',
      'memorix mcp',
      'mémoire agent de code',
      'mémoire locale claude code',
      'serveur mcp de mémoire',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Memorix est une couche de mémoire gratuite sous Apache-2.0 qui permet aux agents de code IA de partager via MCP décisions, contexte du code et enseignements, stockés dans SQLite sur votre machine.** **Écrire sur une clé de sujet existante met à jour l’enregistrement au lieu d’en créer un second.**',
    quickAnswerTop: {
      fr: {
        question: 'Memorix exige-t-il un modèle ou une clé d’API ?',
        answer: 'Non. Selon le projet, le stockage local et la recherche plein texte fonctionnent sans clé. Les modèles de traitement et d’embeddings sont facultatifs.',
        bullets: [
          'Node.js 22.19.0 ou plus et Git requis ; les projets sont identifiés par Git.',
          'La mémoire est dans SQLite sur votre machine ; la synchronisation est désactivée par défaut.',
          'L’agent connecté peut envoyer le texte rappelé à son fournisseur de modèle.',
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
        label: 'Avant l’installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Memorix ?',
        anchor: 'what-is-memorix',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait le logiciel',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'not-verified',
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
            text: 'Memorix est un carnet local du projet que plusieurs agents de code IA peuvent lire et écrire.',
          },
          {
            type: 'plain-terms',
            text: 'Une décision notée avec un agent peut être retrouvée plus tard avec un autre.',
          },
        ],
        items: [
          'Dernière version : 2.5.0, publiée le 24 décembre 2026.',
          'Prix et licence : gratuit sous Apache-2.0.',
          'Installation : une commande npm, puis une commande de configuration par agent.',
          'En plus : hooks de capture automatique, tableau de bord local, agent en terminal memcode et SDK TypeScript.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Nous n’avons rien installé ni exécuté ; la qualité des recherches et la vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Memorix',
        content: '**Memorix écrit dans la configuration de vos agents et conserve des notes sur votre code : vérifiez les deux.**',
        items: [
          'Fichiers de configuration : la commande d’installation ajoute plugins, entrées MCP, fichiers de consignes et hooks ; un essai à blanc permet de les voir avant.',
          'Capture automatique : les hooks peuvent enregistrer des événements de session ; quand ils sont facultatifs, `--noHooks` les omet.',
          'Secrets : le projet demande de ne jamais mettre d’identifiants dans la mémoire.',
          'Mise à jour d’un sujet : la même clé met à jour l’enregistrement et augmente son numéro de révision ; prenez une nouvelle clé pour garder l’ancien.',
          'Exposition réseau : la configuration Docker fournie écoute sur la machine locale sans mot de passe ; ne l’ouvrez pas à Internet.',
        ],
        note: 'Vérifié le 25 décembre 2026. Sauvegardez les fichiers de réglages partagés avant une mise à niveau, comme le conseillent les notes de version.',
      },
      overview: {
        id: 'what-is-memorix',
        title: 'Qu’est-ce que Memorix ?',
        content: [
          '**Memorix est une mémoire « local d’abord » pour agents de code.** Il propose un serveur MCP, un outil en ligne de commande et des hooks, et cite Claude Code, Codex CLI, Copilot CLI, Cursor et Gemini CLI parmi les clients.',
          'Selon le projet, il conserve observations, raisonnements, souvenirs tirés des commits Git et références au code, et peut montrer quelle décision était valable à une date donnée.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Memorix s’installe via npm ; Docker est une option pour un serveur partagé.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Paquet npm',
            'Comment l’obtenir': '`npm install -g memorix`',
          },
          {
            Option: 'Configuration des agents',
            'Comment l’obtenir': '[Setup Guide](https://github.com/AVIDS2/memorix/blob/main/docs/SETUP.md)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '[Docker guide](https://github.com/AVIDS2/memorix/blob/main/docs/DOCKER.md)',
          },
          {
            Option: 'Site',
            'Comment l’obtenir': '[mem.rglens.com](https://mem.rglens.com)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[AVIDS2/memorix](https://github.com/AVIDS2/memorix)',
          },
        ],
        note: 'Node.js 22.19.0 ou plus et Git sont requis.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait le logiciel',
        content: [
          '**Fonctions décrites par le projet.**',
        ],
        items: [
          '**Mémoire partagée par MCP.** Les agents d’un même projet Git lisent et écrivent un fonds commun.',
          '**Recherche datée.** Les enregistrements peuvent porter des dates de validité ; les décisions remplacées sont filtrées par défaut.',
          '**Références au code.** Un graphe couvre les fichiers et les symboles TypeScript ou JavaScript.',
          '**Tableau de bord.** Une page locale montre souvenirs, sources et conservation, avec des actions de nettoyage.',
          '**Mémoire Git.** Un hook post-commit facultatif transforme les commits en souvenirs.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, les enregistrements sont dans SQLite sur votre machine.** Les agents connectés peuvent envoyer le texte rappelé à leur fournisseur de modèle.',
          'Si vous configurez un modèle de traitement ou des embeddings par API, le texte part chez ce fournisseur. La synchronisation vers dossier, GitHub, S3 ou Postgres est désactivée sans configuration.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les affirmations du développeur ; nous n’avons examiné ni le trafic ni le code.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Vitesse et rappel.** Les benchmarks publiés sont ceux du développeur, réalisés sur une machine Windows avec un jeu d’essai local.',
          '**Texte écrasé.** Un ticket ouvert du 24 décembre 2026 signale qu’après plusieurs mises à jour d’une clé, les anciens textes ne sont plus dans la base.',
          '**Politique de confidentialité.** Nous n’en avons pas trouvé sur le site.',
          '**Éditeur.** Ni société ni pays n’ont été trouvés pour le développeur.',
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
          'Principale différence',
        ],
        rows: [
          {
            Application: '[Engram](/fr/power-local-llm/engram-review)',
            Plateformes: 'Mac, Linux, Windows',
            'Prix / licence': 'Gratuit / MIT',
            'Principale différence': 'Mémoire locale par MCP ; n’exécute aucun modèle',
          },
          {
            Application: '[Basic Memory](/fr/power-local-llm/basic-memory-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            'Prix / licence': 'Freemium / AGPL-3.0',
            'Principale différence': 'Mémoire en fichiers Markdown ; cloud payant en option',
          },
          {
            Application: '[agentmemory](/fr/power-local-llm/agentmemory-review)',
            Plateformes: 'Mac, Windows, Linux, auto-hébergé',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Principale différence': 'Serveur de mémoire dont les hooks enregistrent requêtes et sorties d’outils',
          },
          {
            Application: '[claude-mem](/fr/power-local-llm/claude-mem-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / Apache-2.0',
            'Principale différence': 'Rédige les notes de session avec un modèle de langage',
          },
        ],
        note: 'Les lignes résument nos avis sur chaque outil ; nous ne les avons pas comparés en test.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Avec quels agents Memorix fonctionne-t-il ?',
            a: 'Le projet cite plus de 20 clients, dont Claude Code, Codex CLI, Cursor, Copilot CLI, Gemini CLI et OpenCode, ainsi que tout client MCP.',
          },
          {
            q: 'Ma mémoire est-elle envoyée en ligne ?',
            a: 'Selon le projet, les enregistrements restent locaux par défaut. Votre agent et un fournisseur configuré peuvent tout de même recevoir du texte.',
          },
          {
            q: 'Puis-je garder l’ancienne version d’une note ?',
            a: 'Écrire sur la même clé la remplace. La documentation conseille une nouvelle clé pour conserver l’ancien enregistrement à part.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Memorix convient aux développeurs qui passent d’un agent de code à l’autre dans des projets Git et veulent un historique local des décisions. Réservez des clés distinctes aux conclusions à garder et vérifiez ce que vos agents envoient à leurs fournisseurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/AVIDS2/memorix/blob/main/README.md) — fonctions, installation et modèle de mémoire, lu le 25 décembre 2026.',
          '[Configuration](https://github.com/AVIDS2/memorix/blob/main/docs/CONFIGURATION.md) — réglages de modèles, réseau et synchronisation.',
          '[Release v2.5.0](https://github.com/AVIDS2/memorix/releases/tag/v2.5.0) — version 2.5.0, 24 décembre 2026.',
          '[Issue 492](https://github.com/AVIDS2/memorix/issues/492) — ticket ouvert sur les mises à jour de sujet, 24 décembre 2026.',
          '[Website](https://mem.rglens.com) — description du produit.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Engram](/fr/power-local-llm/engram-review) — mémoire locale par MCP.',
          '[Avis sur Basic Memory](/fr/power-local-llm/basic-memory-review) — mémoire en Markdown.',
          '[Avis sur agentmemory](/fr/power-local-llm/agentmemory-review) — serveur de mémoire avec hooks.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Memorix: actualizar un tema reemplaza el texto anterior',
    seoTitle: 'Memorix: actualizar un tema reemplaza el texto anterior',
    intro: 'Memorix es un proyecto de código abierto del desarrollador AVIDS2 con su propio [sitio web](https://mem.rglens.com). Esta reseña se basa en el sitio, el README, la documentación, las notas de versión y las incidencias abiertas, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Memorix.',
    metaDescription: 'Memorix es una memoria gratuita (Apache-2.0) para que los agentes de código compartan decisiones en tu equipo. Revisa qué sobrescribe una actualización.',
    twitterDescription: 'Memorix guarda las decisiones del proyecto en SQLite en tu equipo y las comparte por MCP. Actualizar un tema reemplaza el texto.',
    audience: 'Desarrolladores que alternan entre agentes de código con IA, quieren compartir decisiones y necesitan saber qué se guarda y adónde puede ir el texto.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'memorix opiniones',
    targetKeywords: [
      'memorix opiniones',
      'memorix',
      'memorix mcp',
      'memoria para agentes de código',
      'memoria local claude code',
      'servidor mcp de memoria',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Memorix es una capa de memoria gratuita con licencia Apache-2.0 que permite a los agentes de código con IA compartir por MCP decisiones, contexto del código y lecciones, guardados en SQLite en tu equipo.** **Escribir en una clave de tema existente actualiza ese registro en lugar de crear otra copia.**',
    quickAnswerTop: {
      es: {
        question: '¿Memorix necesita un modelo o una clave de API?',
        answer: 'No. Según el proyecto, el almacenamiento local y la búsqueda de texto completo funcionan sin clave. Los modelos de procesamiento y de embeddings son opcionales.',
        bullets: [
          'Requiere Node.js 22.19.0 o posterior y Git; los proyectos se identifican por Git.',
          'La memoria está en SQLite en tu equipo; la sincronización está apagada si no la configuras.',
          'El agente conectado puede enviar el texto recuperado a su proveedor de modelos.',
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
        label: '¿Qué es Memorix?',
        anchor: 'what-is-memorix',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'not-verified',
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
            text: 'Memorix es un cuaderno local del proyecto que distintos agentes de código con IA pueden leer y escribir.',
          },
          {
            type: 'plain-terms',
            text: 'Una decisión guardada con un agente puede consultarse después con otro.',
          },
        ],
        items: [
          'Última versión: 2.5.0, publicada el 24 de diciembre de 2026.',
          'Precio y licencia: gratis bajo Apache-2.0.',
          'Instalación: un comando de npm y luego un comando de configuración por agente.',
          'Extras: hooks de captura automática, panel local, un agente de terminal llamado memcode y un SDK de TypeScript.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No hemos instalado ni ejecutado nada; no se evalúan la calidad de recuperación ni la velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Memorix',
        content: '**Memorix escribe en la configuración de tus agentes y guarda notas sobre tu código: revisa ambas cosas.**',
        items: [
          'Archivos de configuración: la configuración instala plugins, entradas MCP, archivos de instrucciones y hooks; el proyecto documenta una simulación que los muestra antes.',
          'Captura automática: los hooks pueden registrar eventos de sesión; donde son opcionales, `--noHooks` los omite.',
          'Secretos: el proyecto indica no guardar nunca credenciales en la memoria.',
          'Actualización de temas: la misma clave actualiza el registro y sube su número de revisión; usa una clave nueva para conservar el anterior.',
          'Exposición en red: la configuración de Docker incluida escucha en el propio equipo sin contraseña; no la abras a Internet.',
        ],
        note: 'Comprobado el 25 de diciembre de 2026. Haz copia de los archivos de ajustes compartidos antes de actualizar, como aconsejan las notas de versión.',
      },
      overview: {
        id: 'what-is-memorix',
        title: '¿Qué es Memorix?',
        content: [
          '**Memorix es una memoria pensada primero para local, para agentes de código.** Ofrece servidor MCP, herramienta de línea de comandos y hooks, y cita entre sus clientes Claude Code, Codex CLI, Copilot CLI, Cursor y Gemini CLI.',
          'Según el proyecto, guarda observaciones, razonamientos, recuerdos de commits de Git y referencias al código, y puede mostrar qué decisión era válida en una fecha concreta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Memorix se instala desde npm; Docker es una vía opcional para un servidor compartido.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Paquete npm',
            'Cómo conseguirlo': '`npm install -g memorix`',
          },
          {
            Opción: 'Configurar agentes',
            'Cómo conseguirlo': '[Setup Guide](https://github.com/AVIDS2/memorix/blob/main/docs/SETUP.md)',
          },
          {
            Opción: 'Docker',
            'Cómo conseguirlo': '[Docker guide](https://github.com/AVIDS2/memorix/blob/main/docs/DOCKER.md)',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[mem.rglens.com](https://mem.rglens.com)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[AVIDS2/memorix](https://github.com/AVIDS2/memorix)',
          },
        ],
        note: 'Se necesitan Node.js 22.19.0 o posterior y Git.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Funciones descritas por el proyecto.**',
        ],
        items: [
          '**Memoria compartida por MCP.** Los agentes del mismo proyecto Git leen y escriben un fondo común.',
          '**Consulta por fecha.** Los registros pueden tener fechas de validez y las decisiones sustituidas se filtran por defecto.',
          '**Referencias al código.** Un grafo cubre archivos y símbolos de TypeScript o JavaScript.',
          '**Panel.** Una página local muestra recuerdos, fuentes y retención, con acciones de limpieza.',
          '**Memoria de Git.** Un hook post-commit opcional convierte los commits en recuerdos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, los registros se guardan en SQLite en tu equipo.** Los agentes conectados pueden enviar el texto recuperado a su proveedor de modelos.',
          'Si configuras un modelo de procesamiento o embeddings por API, el texto va a ese proveedor. La sincronización con carpeta, GitHub, S3 o Postgres está apagada si no la configuras.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador; no hemos inspeccionado el tráfico ni el código.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad y recuperación.** Las pruebas publicadas son del desarrollador, hechas en un equipo Windows con un conjunto local.',
          '**Texto sobrescrito.** Una incidencia abierta del 24 de diciembre de 2026 informa de que, tras varias actualizaciones de una clave, los textos anteriores ya no están en la base de datos.',
          '**Política de privacidad.** No encontramos ninguna en el sitio.',
          '**Editor.** No se encontró empresa ni país del desarrollador.',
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
            Aplicación: '[Engram](/es/power-local-llm/engram-review)',
            Plataformas: 'Mac, Linux, Windows',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Memoria local por MCP; no ejecuta ningún modelo',
          },
          {
            Aplicación: '[Basic Memory](/es/power-local-llm/basic-memory-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Precio / licencia': 'Freemium / AGPL-3.0',
            'Diferencia principal': 'Guarda la memoria en archivos Markdown; nube de pago opcional',
          },
          {
            Aplicación: '[agentmemory](/es/power-local-llm/agentmemory-review)',
            Plataformas: 'Mac, Windows, Linux, autoalojado',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Servidor de memoria cuyos hooks registran peticiones y salidas de herramientas',
          },
          {
            Aplicación: '[claude-mem](/es/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / Apache-2.0',
            'Diferencia principal': 'Redacta las notas de sesión con un modelo de lenguaje',
          },
        ],
        note: 'Las filas resumen nuestras reseñas de cada herramienta; no las hemos probado entre sí.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Con qué agentes funciona Memorix?',
            a: 'El proyecto cita más de 20 clientes, entre ellos Claude Code, Codex CLI, Cursor, Copilot CLI, Gemini CLI y OpenCode, además de cualquier cliente MCP.',
          },
          {
            q: '¿Se sube mi memoria?',
            a: 'Según el proyecto, los registros se quedan en local por defecto. Tu agente y el proveedor que configures sí pueden recibir texto.',
          },
          {
            q: '¿Puedo conservar la versión anterior de una nota?',
            a: 'Escribir en la misma clave la reemplaza. La documentación indica usar una clave nueva si quieres conservar aparte el registro anterior.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Memorix encaja con quienes pasan de un agente de código a otro en proyectos Git y quieren un registro local de decisiones. Usa claves separadas para las conclusiones que quieras conservar y revisa qué envían tus agentes a sus proveedores.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README](https://github.com/AVIDS2/memorix/blob/main/README.md) — funciones, instalación y modelo de memoria, leído el 25 de diciembre de 2026.',
          '[Configuration](https://github.com/AVIDS2/memorix/blob/main/docs/CONFIGURATION.md) — ajustes de modelos, red y sincronización.',
          '[Release v2.5.0](https://github.com/AVIDS2/memorix/releases/tag/v2.5.0) — versión 2.5.0, 24 de diciembre de 2026.',
          '[Issue 492](https://github.com/AVIDS2/memorix/issues/492) — incidencia abierta sobre actualizaciones de temas, 24 de diciembre de 2026.',
          '[Website](https://mem.rglens.com) — descripción del producto.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Engram](/es/power-local-llm/engram-review) — memoria local por MCP.',
          '[Reseña de Basic Memory](/es/power-local-llm/basic-memory-review) — memoria en Markdown.',
          '[Reseña de agentmemory](/es/power-local-llm/agentmemory-review) — servidor de memoria con hooks.',
          '[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Memorix: atualizar um tópico substitui o texto anterior',
    seoTitle: 'Memorix: atualizar um tópico substitui o texto anterior',
    intro: 'O Memorix é um projeto de código aberto do desenvolvedor AVIDS2, com [site](https://mem.rglens.com) próprio. Esta análise se baseia no site, no README, na documentação, nas notas de versão e nas issues abertas, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Memorix.',
    metaDescription: 'O Memorix é uma memória gratuita (Apache-2.0) para agentes de código compartilharem decisões no seu computador. Veja o que uma atualização sobrescreve.',
    twitterDescription: 'O Memorix guarda decisões do projeto em SQLite no seu computador e as compartilha via MCP. Atualizar um tópico substitui o texto.',
    audience: 'Desenvolvedores que alternam entre agentes de código com IA, querem compartilhar decisões e precisam saber o que é guardado e para onde o texto pode ir.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'memorix análise',
    targetKeywords: [
      'memorix análise',
      'memorix',
      'memorix mcp',
      'memória para agentes de código',
      'memória local claude code',
      'servidor mcp de memória',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Memorix é uma camada de memória gratuita sob Apache-2.0 que permite a agentes de código com IA compartilhar via MCP decisões, contexto do código e lições, guardados em SQLite no seu computador.** **Escrever em uma chave de tópico existente atualiza o registro em vez de criar outra cópia.**',
    quickAnswerTop: {
      pt: {
        question: 'O Memorix precisa de modelo ou chave de API?',
        answer: 'Não. Segundo o projeto, o armazenamento local e a busca de texto completo funcionam sem chave. Modelos de processamento e de embeddings são opcionais.',
        bullets: [
          'Exige Node.js 22.19.0 ou mais recente e Git; os projetos são identificados pelo Git.',
          'A memória fica em SQLite no seu computador; a sincronização vem desligada.',
          'O agente conectado pode enviar o texto recuperado ao provedor de modelos dele.',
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
        label: 'O que é o Memorix?',
        anchor: 'what-is-memorix',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'not-verified',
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
            text: 'O Memorix é um caderno local do projeto que diferentes agentes de código com IA podem ler e escrever.',
          },
          {
            type: 'plain-terms',
            text: 'Uma decisão salva com um agente pode ser consultada depois com outro.',
          },
        ],
        items: [
          'Versão mais recente: 2.5.0, publicada em 24 de dezembro de 2026.',
          'Preço e licença: gratuito sob Apache-2.0.',
          'Instalação: um comando npm e depois um comando de configuração por agente.',
          'Extras: hooks de captura automática, painel local, um agente de terminal chamado memcode e um SDK TypeScript.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não instalamos nem executamos nada; a qualidade da recuperação e a velocidade não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Memorix',
        content: '**O Memorix grava na configuração dos seus agentes e guarda notas sobre o seu código: confira as duas coisas.**',
        items: [
          'Arquivos de configuração: a configuração instala plugins, entradas MCP, arquivos de orientação e hooks; o projeto documenta uma simulação que os mostra antes.',
          'Captura automática: hooks podem registrar eventos da sessão; onde são opcionais, `--noHooks` os dispensa.',
          'Segredos: o projeto orienta nunca guardar credenciais na memória.',
          'Atualização de tópicos: a mesma chave atualiza o registro e aumenta o número da revisão; use uma chave nova para manter o anterior.',
          'Exposição na rede: a configuração Docker fornecida escuta no próprio computador sem senha; não a abra para a internet.',
        ],
        note: 'Verificado em 25 de dezembro de 2026. Faça backup dos arquivos de ajustes compartilhados antes de atualizar, como recomendam as notas de versão.',
      },
      overview: {
        id: 'what-is-memorix',
        title: 'O que é o Memorix?',
        content: [
          '**O Memorix é uma memória com prioridade local para agentes de código.** Oferece servidor MCP, ferramenta de linha de comando e hooks, e cita Claude Code, Codex CLI, Copilot CLI, Cursor e Gemini CLI entre os clientes.',
          'Segundo o projeto, ele guarda observações, raciocínios, memórias de commits do Git e referências ao código, e pode mostrar qual decisão valia em uma data específica.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Memorix é instalado pelo npm; o Docker é um caminho opcional para um servidor compartilhado.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Pacote npm',
            'Como obter': '`npm install -g memorix`',
          },
          {
            Opção: 'Configurar agentes',
            'Como obter': '[Setup Guide](https://github.com/AVIDS2/memorix/blob/main/docs/SETUP.md)',
          },
          {
            Opção: 'Docker',
            'Como obter': '[Docker guide](https://github.com/AVIDS2/memorix/blob/main/docs/DOCKER.md)',
          },
          {
            Opção: 'Site',
            'Como obter': '[mem.rglens.com](https://mem.rglens.com)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[AVIDS2/memorix](https://github.com/AVIDS2/memorix)',
          },
        ],
        note: 'São necessários Node.js 22.19.0 ou mais recente e Git.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Recursos conforme o projeto descreve.**',
        ],
        items: [
          '**Memória compartilhada via MCP.** Agentes no mesmo projeto Git leem e escrevem um acervo comum.',
          '**Consulta por data.** Registros podem ter datas de validade e decisões substituídas são filtradas por padrão.',
          '**Referências ao código.** Um grafo cobre arquivos e símbolos TypeScript ou JavaScript.',
          '**Painel.** Uma página local mostra memórias, fontes e retenção, com ações de limpeza.',
          '**Memória do Git.** Um hook post-commit opcional transforma commits em memórias.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, os registros ficam em SQLite no seu computador.** Agentes conectados podem enviar o texto recuperado ao provedor de modelos deles.',
          'Se você configurar um modelo de processamento ou embeddings por API, o texto vai para esse provedor. A sincronização com pasta, GitHub, S3 ou Postgres vem desligada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do desenvolvedor; não inspecionamos o tráfego nem o código.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade e recuperação.** Os benchmarks publicados são do desenvolvedor, feitos em um computador Windows com um conjunto local.',
          '**Texto sobrescrito.** Uma issue aberta em 24 de dezembro de 2026 relata que, após várias atualizações de uma chave, os textos anteriores não estão mais no banco.',
          '**Política de privacidade.** Não encontramos nenhuma no site.',
          '**Responsável.** Não foi encontrada empresa nem país do desenvolvedor.',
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
            Aplicativo: '[Engram](/pt/power-local-llm/engram-review)',
            Plataformas: 'Mac, Linux, Windows',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Memória local via MCP; não executa modelo próprio',
          },
          {
            Aplicativo: '[Basic Memory](/pt/power-local-llm/basic-memory-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Preço / licença': 'Freemium / AGPL-3.0',
            'Principal diferença': 'Guarda a memória em arquivos Markdown; nuvem paga opcional',
          },
          {
            Aplicativo: '[agentmemory](/pt/power-local-llm/agentmemory-review)',
            Plataformas: 'Mac, Windows, Linux, auto-hospedado',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Servidor de memória cujos hooks registram prompts e saídas de ferramentas',
          },
          {
            Aplicativo: '[claude-mem](/pt/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / Apache-2.0',
            'Principal diferença': 'Escreve notas de sessão com um modelo de linguagem',
          },
        ],
        note: 'As linhas resumem nossas análises de cada ferramenta; não as testamos umas contra as outras.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Com quais agentes o Memorix funciona?',
            a: 'O projeto cita mais de 20 clientes, entre eles Claude Code, Codex CLI, Cursor, Copilot CLI, Gemini CLI e OpenCode, além de qualquer cliente MCP.',
          },
          {
            q: 'Minha memória é enviada para a nuvem?',
            a: 'Segundo o projeto, os registros ficam locais por padrão. Seu agente e o provedor que você configurar ainda podem receber texto.',
          },
          {
            q: 'Dá para manter a versão antiga de uma nota?',
            a: 'Escrever na mesma chave a substitui. A documentação orienta usar uma chave nova se o registro antigo precisar ficar separado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Memorix serve a quem alterna entre agentes de código em projetos Git e quer um registro local de decisões. Use chaves separadas para conclusões que queira guardar e confira o que seus agentes enviam aos provedores.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README](https://github.com/AVIDS2/memorix/blob/main/README.md) — recursos, instalação e modelo de memória, lido em 25 de dezembro de 2026.',
          '[Configuration](https://github.com/AVIDS2/memorix/blob/main/docs/CONFIGURATION.md) — ajustes de modelos, rede e sincronização.',
          '[Release v2.5.0](https://github.com/AVIDS2/memorix/releases/tag/v2.5.0) — versão 2.5.0, 24 de dezembro de 2026.',
          '[Issue 492](https://github.com/AVIDS2/memorix/issues/492) — issue aberta sobre atualização de tópicos, 24 de dezembro de 2026.',
          '[Website](https://mem.rglens.com) — descrição do produto.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Engram](/pt/power-local-llm/engram-review) — memória local via MCP.',
          '[Análise do Basic Memory](/pt/power-local-llm/basic-memory-review) — memória em Markdown.',
          '[Análise do agentmemory](/pt/power-local-llm/agentmemory-review) — servidor de memória com hooks.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Memorixレビュー：同じ話題の更新は旧文を置き換える',
    seoTitle: 'Memorixレビュー：同じ話題の更新は旧文を置き換える',
    intro: 'Memorixは開発者AVIDS2によるオープンソースプロジェクトで、独自の[公式サイト](https://mem.rglens.com)があります。本記事はサイト、README、ドキュメント、リリースノート、未解決の課題をもとに2026年12月25日に確認した内容です。PromptQuorumはMemorixを導入も試用もしていません。',
    metaDescription: 'Memorixは、コーディングエージェントが手元でプロジェクトの判断を共有できる無料の記憶ツール（Apache-2.0）。更新で何が上書きされるか確認しましょう。',
    twitterDescription: 'Memorixはプロジェクトの判断を手元のSQLiteに保存し、MCPで共有します。同じトピックキーの更新は本文を置き換えます。',
    audience: '複数のAIコーディングエージェントを使い分け、判断を共有したい開発者で、何が保存され、どこへ送られ得るかを知りたい人。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'memorix レビュー',
    targetKeywords: [
      'memorix レビュー',
      'memorix',
      'memorix mcp',
      'コーディングエージェント 記憶',
      'claude code ローカルメモリ',
      'mcp メモリサーバー',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Memorixは、AIコーディングエージェントがMCP経由でプロジェクトの判断やコードの文脈、学びを共有できる、Apache-2.0の無料の記憶レイヤーです。記録は手元のSQLiteに保存されます。** **既存のトピックキーに書き込むと、別のコピーを作らずその記録が更新されます。**',
    quickAnswerTop: {
      ja: {
        question: 'モデルやAPIキーは必要ですか。',
        answer: 'いいえ。プロジェクトによると、ローカル保存と全文検索はモデルのキーなしで動きます。記憶処理や埋め込みのモデルは任意です。',
        bullets: [
          'Node.js 22.19.0以降とGitが必要で、プロジェクトはGitで識別されます。',
          '記憶は手元のSQLiteに保存され、同期は設定しない限り無効です。',
          '接続したエージェントは、呼び出した文章を自社のモデル事業者に送る場合があります。',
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
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Memorixとは',
        anchor: 'what-is-memorix',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '確認できなかったこと',
        anchor: 'not-verified',
      },
      {
        label: '競合と代替候補',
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
            text: 'Memorixは、複数のAIコーディングエージェントが読み書きできる、プロジェクト用のローカルなノートです。',
          },
          {
            type: 'plain-terms',
            text: 'あるエージェントで保存した判断を、あとで別のエージェントから調べられます。',
          },
        ],
        items: [
          '最新版は2026年12月24日公開の2.5.0です。',
          '価格とライセンス：Apache-2.0で無料です。',
          '導入はnpmのコマンド1つと、エージェントごとの設定コマンドです。',
          'ほかに自動記録用のフック、ローカルダッシュボード、端末エージェントmemcode、TypeScript SDKがあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '当サイトでは導入も実行もしていないため、検索精度と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Memorixを導入する前に',
        content: '**Memorixはエージェントの設定に書き込み、コードに関するメモを保持します。両方を先に確認してください。**',
        items: [
          '設定ファイル：セットアップはプラグイン、MCP設定、指示ファイル、フックを追加します。事前にファイルを確認できるドライランが用意されています。',
          '自動記録：フックはセッションの出来事を記録できます。任意の場合は`--noHooks`で省けます。',
          '秘密情報：認証情報を記憶に保存しないようプロジェクトは指示しています。',
          'トピックの更新：同じキーは記録を更新し、改訂番号を上げます。古い内容を残すには新しいキーを使います。',
          'ネットワーク：付属のDocker構成はパスワードなしで自分の端末にのみ公開されます。インターネットに開放しないでください。',
        ],
        note: '2026年12月25日に確認しました。更新前には、リリースノートの勧めどおり共有の設定ファイルをバックアップしてください。',
      },
      overview: {
        id: 'what-is-memorix',
        title: 'Memorixとは',
        content: [
          '**Memorixはローカル優先のコーディングエージェント向け記憶ツールです。** MCPサーバー、コマンドラインツール、フックを備え、Claude Code、Codex CLI、Copilot CLI、Cursor、Gemini CLIなどに対応するとしています。',
          'プロジェクトによると、観察、判断の理由、Gitのコミット記憶、コードへの参照を保存し、特定の日付に有効だった判断も示せます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Memorixはnpmで導入します。共有サーバー向けにはDockerも選べます。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'npmパッケージ',
            '内容': '`npm install -g memorix`',
          },
          {
            '項目': 'エージェント設定',
            '内容': '[Setup Guide](https://github.com/AVIDS2/memorix/blob/main/docs/SETUP.md)',
          },
          {
            '項目': 'Docker',
            '内容': '[Docker guide](https://github.com/AVIDS2/memorix/blob/main/docs/DOCKER.md)',
          },
          {
            '項目': '公式サイト',
            '内容': '[mem.rglens.com](https://mem.rglens.com)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[AVIDS2/memorix](https://github.com/AVIDS2/memorix)',
          },
        ],
        note: 'Node.js 22.19.0以降とGitが必要です。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**プロジェクトが説明する機能です。**',
        ],
        items: [
          '**MCPでの共有記憶。** 同じGitプロジェクトのエージェントが1つの蓄積を読み書きします。',
          '**日付を考慮した検索。** 記録に有効期間を持たせ、置き換えられた判断は標準で除外します。',
          '**コード参照。** コードグラフがファイルとTypeScriptやJavaScriptのシンボルを扱います。',
          '**ダッシュボード。** 記憶、出典、保持状況を表示し、整理の操作もできます。',
          '**Git記憶。** 任意のpost-commitフックがコミットを記憶にします。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトによると、記録は手元のSQLiteに保存されます。** 接続したエージェントは、呼び出した文章をモデル事業者に送る場合があります。',
          '記憶処理のモデルやAPI埋め込みを設定すると、文章はその事業者に送られます。フォルダ、GitHub、S3、Postgresへの同期は、設定しない限り無効です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明です。通信内容やコードは調べていません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '確認できなかったこと',
        items: [
          '**速度と検索の数値。** 公開ベンチマークは開発者自身がWindows機1台とローカルの試験データで測ったものです。',
          '**上書きされた本文。** 2026年12月24日の未解決の課題は、同じキーを何度か更新すると以前の本文がデータベースに残らないと報告しています。',
          '**プライバシーポリシー。** サイトには見つかりませんでした。',
          '**提供者。** 開発者の会社名や国は確認できませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Engram](/ja/power-local-llm/engram-review)',
            '対応環境': 'Mac、Linux、Windows',
            '価格・ライセンス': '無料 / MIT',
            '主な違い': 'MCPのローカル記憶。自前のモデルは動かさない',
          },
          {
            'アプリ': '[Basic Memory](/ja/power-local-llm/basic-memory-review)',
            '対応環境': 'Mac、Windows、Linux、Web',
            '価格・ライセンス': 'フリーミアム / AGPL-3.0',
            '主な違い': '記憶をMarkdownファイルで保持。有料クラウドは任意',
          },
          {
            'アプリ': '[agentmemory](/ja/power-local-llm/agentmemory-review)',
            '対応環境': 'Mac、Windows、Linux、セルフホスト',
            '価格・ライセンス': '無料 / Apache-2.0',
            '主な違い': 'フックがプロンプトやツール出力を記録する記憶サーバー',
          },
          {
            'アプリ': '[claude-mem](/ja/power-local-llm/claude-mem-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': 'フリーミアム / Apache-2.0',
            '主な違い': '言語モデルでセッションのメモを作成',
          },
        ],
        note: '表は各ツールの当サイトのレビューを要約したもので、相互の比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'どのエージェントで使えますか。',
            a: 'プロジェクトはClaude Code、Codex CLI、Cursor、Copilot CLI、Gemini CLI、OpenCodeなど20を超えるクライアントと、任意のMCPクライアントを挙げています。',
          },
          {
            q: '記憶はアップロードされますか。',
            a: 'プロジェクトによると、記録は標準でローカルに残ります。ただしコーディングエージェントや設定した事業者が文章を受け取る場合があります。',
          },
          {
            q: '古いメモを残せますか。',
            a: '同じトピックキーに書くと置き換わります。古い記録を別に残すには新しいキーを使うよう、ドキュメントは案内しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Memorixは、Gitプロジェクトで複数のコーディングエージェントを使い分け、判断の記録を手元に置きたい開発者に向いています。残したい結論は別のトピックキーにし、エージェントが事業者に何を送るかを確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[README](https://github.com/AVIDS2/memorix/blob/main/README.md) — 機能、導入、記憶モデル。2026年12月25日に確認。',
          '[Configuration](https://github.com/AVIDS2/memorix/blob/main/docs/CONFIGURATION.md) — モデル設定、ネットワーク、同期。',
          '[Release v2.5.0](https://github.com/AVIDS2/memorix/releases/tag/v2.5.0) — バージョン2.5.0、2026年12月24日。',
          '[Issue 492](https://github.com/AVIDS2/memorix/issues/492) — トピック更新に関する未解決の報告、2026年12月24日。',
          '[Website](https://mem.rglens.com) — 製品の説明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Engramレビュー](/ja/power-local-llm/engram-review) — MCPのローカル記憶。',
          '[Basic Memoryレビュー](/ja/power-local-llm/basic-memory-review) — Markdownで持つ記憶。',
          '[agentmemoryレビュー](/ja/power-local-llm/agentmemory-review) — フック付きの記憶サーバー。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの目録。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Memorix评测：同一主题键的更新会替换掉原来的内容',
    seoTitle: 'Memorix评测：同一主题键的更新会替换掉原来的内容',
    intro: 'Memorix 是开发者 AVIDS2 的开源项目，设有自己的[官网](https://mem.rglens.com)。本文依据官网、README、文档、版本说明和未关闭的议题撰写，读取日期为 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 Memorix。',
    metaDescription: 'Memorix是免费的编程智能体记忆层（Apache-2.0），让多个智能体在本机共享项目决策。安装前请先弄清楚更新主题时哪些内容会被覆盖。',
    twitterDescription: 'Memorix把项目决策存入本机SQLite，并通过MCP共享。更新同一主题键会替换原文。',
    audience: '在多个 AI 编程智能体之间切换、希望共享项目决策，并想弄清保存了什么、文本会发往何处的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'memorix 评测',
    targetKeywords: [
      'memorix 评测',
      'memorix',
      'memorix mcp',
      '编程智能体记忆',
      'claude code 本地记忆',
      'mcp 记忆服务器',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Memorix 是采用 Apache-2.0 许可的免费记忆层，让 AI 编程智能体通过 MCP 共享项目决策、代码上下文和经验，记录存放在本机的 SQLite 中。** **向已有主题键写入时，会更新原记录，而不是另存一份。**',
    quickAnswerTop: {
      zh: {
        question: '使用 Memorix 需要模型或 API 密钥吗？',
        answer: '不需要。据项目说明，本地存储和全文检索无需模型密钥，记忆处理和向量嵌入所用的模型都是可选的。',
        bullets: [
          '需要 Node.js 22.19.0 或更高版本以及 Git，项目按 Git 识别。',
          '记忆保存在本机 SQLite 中，未配置时不会同步。',
          '接入的智能体可能把召回的文本发送给它的模型服务商。',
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
        label: '什么是 Memorix？',
        anchor: 'what-is-memorix',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '主要功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'not-verified',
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
        label: '资料来源',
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
            text: 'Memorix 是一本放在本机的项目笔记，多个 AI 编程智能体都能读写。',
          },
          {
            type: 'plain-terms',
            text: '用一个智能体记下的决定，之后可以用另一个查到。',
          },
        ],
        items: [
          '最新版本：2.5.0，发布于 2026 年 12 月 24 日。',
          '价格与许可：Apache-2.0，免费。',
          '安装：一条 npm 命令，再为每个智能体运行配置命令。',
          '附加功能：自动记录钩子、本地仪表盘、终端智能体 memcode 和 TypeScript SDK。',
        ],
        callouts: [
          {
            type: 'note',
            text: '我们没有安装或运行过它，本文不评价检索质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Memorix 之前',
        content: '**Memorix 会写入智能体的配置，并保存有关你代码的笔记，请先确认这两点。**',
        items: [
          '配置文件：安装命令会添加插件、MCP 条目、指引文件和钩子；项目提供试运行，可先查看将写入的文件。',
          '自动记录：钩子可记录会话事件；在钩子可选的环境中，可用 `--noHooks` 跳过。',
          '机密信息：项目要求切勿把凭据存入记忆。',
          '主题更新：同一主题键会更新记录并提高修订号；要保留旧内容请使用新键。',
          '网络暴露：随附的 Docker 配置只监听本机且不设密码，请勿开放到公网。',
        ],
        note: '核对日期为 2026 年 12 月 25 日。按版本说明的建议，升级前请备份共享的设置文件。',
      },
      overview: {
        id: 'what-is-memorix',
        title: '什么是 Memorix？',
        content: [
          '**Memorix 是面向编程智能体的本地优先记忆层。** 它提供 MCP 服务器、命令行工具和钩子，列出的客户端包括 Claude Code、Codex CLI、Copilot CLI、Cursor、Gemini CLI 等。',
          '据项目说明，它保存观察记录、决策理由、Git 提交记忆和代码引用，并能显示某一日期有效的决定。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Memorix 通过 npm 安装；需要共享服务器时也可用 Docker。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': 'npm 包',
            '获取方法': '`npm install -g memorix`',
          },
          {
            '项目': '智能体配置',
            '获取方法': '[Setup Guide](https://github.com/AVIDS2/memorix/blob/main/docs/SETUP.md)',
          },
          {
            '项目': 'Docker',
            '获取方法': '[Docker guide](https://github.com/AVIDS2/memorix/blob/main/docs/DOCKER.md)',
          },
          {
            '项目': '官网',
            '获取方法': '[mem.rglens.com](https://mem.rglens.com)',
          },
          {
            '项目': '源代码',
            '获取方法': '[AVIDS2/memorix](https://github.com/AVIDS2/memorix)',
          },
        ],
        note: '需要 Node.js 22.19.0 或更高版本以及 Git。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下功能依据项目说明。**',
        ],
        items: [
          '**经 MCP 共享记忆。** 同一 Git 项目中的智能体读写同一记忆池。',
          '**按时间查询。** 记录可带有效期，已被取代的决定默认过滤。',
          '**代码引用。** 代码图覆盖文件以及 TypeScript、JavaScript 符号。',
          '**仪表盘。** 本地页面展示记忆、来源和保留情况，并可执行清理。',
          '**Git 记忆。** 可选的 post-commit 钩子把提交转为记忆。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据项目说明，记录保存在本机 SQLite 中。** 接入的智能体可能把召回的文本发送给其模型服务商。',
          '如果配置了记忆处理模型或 API 嵌入，文本会发往相应服务商。同步到文件夹、GitHub、S3 或 Postgres 的功能未配置时处于关闭状态。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，我们未检查网络流量或代码。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '我们未能核实的内容',
        items: [
          '**速度与召回数据。** 公开的基准测试由开发者自行完成，使用一台 Windows 电脑和本地测试集。',
          '**被覆盖的文本。** 2026 年 12 月 24 日一条未关闭的议题称，多次更新同一主题键后，数据库中已找不到早先的内容。',
          '**隐私政策。** 官网上未找到。',
          '**发布方。** 未找到开发者的公司或所在国家。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Engram](/zh/power-local-llm/engram-review)',
            '平台': 'Mac、Linux、Windows',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '经 MCP 的本地记忆，自身不运行模型',
          },
          {
            '应用': '[Basic Memory](/zh/power-local-llm/basic-memory-review)',
            '平台': 'Mac、Windows、Linux、网页',
            '价格 / 许可': '免费增值 / AGPL-3.0',
            '主要区别': '以 Markdown 文件保存记忆，可选付费云服务',
          },
          {
            '应用': '[agentmemory](/zh/power-local-llm/agentmemory-review)',
            '平台': 'Mac、Windows、Linux、自托管',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '记忆服务器，其钩子记录提示词和工具输出',
          },
          {
            '应用': '[claude-mem](/zh/power-local-llm/claude-mem-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费增值 / Apache-2.0',
            '主要区别': '用语言模型撰写会话笔记',
          },
        ],
        note: '表中内容概括自我们对各工具的评测，我们没有做过相互对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Memorix 支持哪些智能体？',
            a: '项目列出 20 多种客户端，包括 Claude Code、Codex CLI、Cursor、Copilot CLI、Gemini CLI 和 OpenCode，以及任意 MCP 客户端。',
          },
          {
            q: '我的记忆会上传吗？',
            a: '据项目说明，记录默认留在本地。但你的编程智能体以及你配置的服务商仍可能收到文本。',
          },
          {
            q: '能保留笔记的旧版本吗？',
            a: '写入同一主题键会替换旧内容。文档建议，若要单独保留旧记录，请使用新的键。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Memorix 适合在 Git 项目中交替使用多个编程智能体、希望把决策记录留在本机的开发者。需要长期保留的结论请用单独的主题键，并核对智能体向服务商发送了什么。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[README](https://github.com/AVIDS2/memorix/blob/main/README.md) — 功能、安装与记忆模型，读取于 2026 年 12 月 25 日。',
          '[Configuration](https://github.com/AVIDS2/memorix/blob/main/docs/CONFIGURATION.md) — 模型设置、网络绑定与同步。',
          '[Release v2.5.0](https://github.com/AVIDS2/memorix/releases/tag/v2.5.0) — 2.5.0 版本，2026 年 12 月 24 日。',
          '[Issue 492](https://github.com/AVIDS2/memorix/issues/492) — 关于主题更新的未关闭报告，2026 年 12 月 24 日。',
          '[Website](https://mem.rglens.com) — 产品介绍。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Engram 评测](/zh/power-local-llm/engram-review) — 经 MCP 的本地记忆。',
          '[Basic Memory 评测](/zh/power-local-llm/basic-memory-review) — 以 Markdown 保存的记忆。',
          '[agentmemory 评测](/zh/power-local-llm/agentmemory-review) — 带钩子的记忆服务器。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具目录。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'مراجعة Memorix: تحديث الموضوع نفسه يستبدل النص القديم',
    seoTitle: 'مراجعة Memorix: تحديث الموضوع نفسه يستبدل النص القديم',
    intro: 'Memorix مشروع مفتوح المصدر للمطوّر AVIDS2 وله [موقع رسمي](https://mem.rglens.com). تستند هذه المراجعة إلى الموقع وملف README والوثائق وملاحظات الإصدار والمشكلات المفتوحة، وقُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة Memorix ولم تختبرها.',
    metaDescription: 'Memorix طبقة ذاكرة مجانية (Apache-2.0) تتيح لوكلاء البرمجة مشاركة قرارات المشروع على جهازك. تحقّق مما يستبدله تحديث الموضوع.',
    twitterDescription: 'يحفظ Memorix قرارات المشروع في SQLite على جهازك ويشاركها عبر MCP. تحديث مفتاح الموضوع نفسه يستبدل النص.',
    audience: 'المطورون الذين ينتقلون بين وكلاء البرمجة بالذكاء الاصطناعي ويريدون مشاركة قرارات المشروع ومعرفة ما يُحفظ وأين قد يُرسل النص.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة memorix',
    targetKeywords: [
      'مراجعة memorix',
      'memorix',
      'memorix mcp',
      'ذاكرة وكلاء البرمجة',
      'ذاكرة محلية لـ claude code',
      'خادم ذاكرة mcp',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Memorix طبقة ذاكرة مجانية برخصة Apache-2.0 تتيح لوكلاء البرمجة بالذكاء الاصطناعي مشاركة قرارات المشروع وسياق الشيفرة والدروس عبر MCP، وتُحفظ في SQLite على جهازك.** **الكتابة على مفتاح موضوع موجود تحدّث السجل نفسه بدلًا من إنشاء نسخة ثانية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يحتاج Memorix إلى نموذج أو مفتاح API؟',
        answer: 'لا. وفق المشروع يعمل التخزين المحلي والبحث النصي الكامل دون مفتاح. أما نماذج معالجة الذاكرة والتضمين فاختيارية.',
        bullets: [
          'يتطلب Node.js 22.19.0 أو أحدث وGit، وتُعرَّف المشاريع عبر Git.',
          'الذاكرة في SQLite على جهازك، والمزامنة متوقفة ما لم تُعدّها.',
          'قد يرسل الوكيل المتصل النص المسترجع إلى مزوّد نموذجه.',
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
        label: 'ما هو Memorix؟',
        anchor: 'what-is-memorix',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'not-verified',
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
            text: 'Memorix دفتر ملاحظات محلي للمشروع تقرؤه وتكتب فيه عدة وكلاء برمجة.',
          },
          {
            type: 'plain-terms',
            text: 'القرار المحفوظ أثناء العمل مع وكيل يمكن الرجوع إليه لاحقًا من وكيل آخر.',
          },
        ],
        items: [
          'أحدث إصدار: 2.5.0 بتاريخ 24 ديسمبر 2026.',
          'السعر والترخيص: مجاني برخصة Apache-2.0.',
          'الإعداد: أمر npm واحد ثم أمر تهيئة لكل وكيل.',
          'إضافات: خطافات للالتقاط التلقائي، ولوحة محلية، ووكيل طرفية اسمه memcode، وحزمة TypeScript.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم نثبّت شيئًا ولم نشغّله، لذلك لا نقيّم جودة الاسترجاع أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Memorix',
        content: '**يكتب Memorix في إعدادات وكلائك ويحتفظ بملاحظات عن شيفرتك، فراجع الأمرين أولًا.**',
        items: [
          'ملفات الإعداد: يثبّت أمر التهيئة إضافات ومدخلات MCP وملفات توجيه وخطافات، ويوثّق المشروع تشغيلًا تجريبيًا يعرض الملفات مسبقًا.',
          'الالتقاط التلقائي: يمكن للخطافات تسجيل أحداث الجلسة، وحيث تكون اختيارية يتخطاها الخيار `--noHooks`.',
          'الأسرار: يوصي المشروع بعدم حفظ بيانات الاعتماد في الذاكرة إطلاقًا.',
          'تحديث الموضوعات: المفتاح نفسه يحدّث السجل ويرفع رقم المراجعة، فاستخدم مفتاحًا جديدًا للإبقاء على القديم.',
          'الشبكة: إعداد Docker المرفق متاح على الجهاز المحلي فقط دون كلمة مرور، فلا تفتحه للإنترنت.',
        ],
        note: 'تم التحقق في 25 ديسمبر 2026. انسخ ملفات الإعدادات المشتركة احتياطيًا قبل الترقية كما تنصح ملاحظات الإصدار.',
      },
      overview: {
        id: 'what-is-memorix',
        title: 'ما هو Memorix؟',
        content: [
          '**Memorix طبقة ذاكرة محلية أولًا لوكلاء البرمجة.** يقدّم خادم MCP وأداة سطر أوامر وخطافات، ويذكر من العملاء Claude Code وCodex CLI وCopilot CLI وCursor وGemini CLI وغيرها.',
          'وفق المشروع يحفظ الملاحظات وأسباب القرارات وذاكرة إيداعات Git ومراجع الشيفرة، ويمكنه بيان القرار الساري في تاريخ معيّن.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُثبّت Memorix من npm، وDocker خيار إضافي لخادم مشترك.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'حزمة npm',
            'طريقة الحصول عليه': '`npm install -g memorix`',
          },
          {
            'الخيار': 'تهيئة الوكلاء',
            'طريقة الحصول عليه': '[Setup Guide](https://github.com/AVIDS2/memorix/blob/main/docs/SETUP.md)',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول عليه': '[Docker guide](https://github.com/AVIDS2/memorix/blob/main/docs/DOCKER.md)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[mem.rglens.com](https://mem.rglens.com)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[AVIDS2/memorix](https://github.com/AVIDS2/memorix)',
          },
        ],
        note: 'يلزم Node.js 22.19.0 أو أحدث مع Git.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**الميزات كما يصفها المشروع.**',
        ],
        items: [
          '**ذاكرة مشتركة عبر MCP.** وكلاء المشروع نفسه في Git يقرؤون ويكتبون مخزنًا واحدًا.',
          '**بحث يراعي الزمن.** يمكن للسجلات حمل تواريخ صلاحية، وتُستبعد القرارات المستبدلة افتراضيًا.',
          '**مراجع الشيفرة.** رسم بياني يغطي الملفات ورموز TypeScript أو JavaScript.',
          '**لوحة المتابعة.** صفحة محلية تعرض الذكريات ومصادرها ومدة الاحتفاظ مع أدوات التنظيف.',
          '**ذاكرة Git.** خطاف post-commit اختياري يحوّل الإيداعات إلى ذكريات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق المشروع تُحفظ السجلات في SQLite على جهازك.** وقد يرسل الوكلاء المتصلون النص المسترجع إلى مزوّد النموذج.',
          'إذا أعددت نموذجًا للمعالجة أو تضمينًا عبر API فسيذهب النص إلى ذلك المزوّد. المزامنة إلى مجلد أو GitHub أو S3 أو Postgres متوقفة ما لم تُعدّها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر، ولم نفحص حركة الشبكة أو الشيفرة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**أرقام السرعة والاسترجاع.** الاختبارات المنشورة أجراها المطوّر على جهاز Windows واحد بمجموعة محلية.',
          '**النص المستبدل.** تفيد مشكلة مفتوحة بتاريخ 24 ديسمبر 2026 بأن النصوص السابقة لا تبقى في قاعدة البيانات بعد تكرار تحديث المفتاح نفسه.',
          '**سياسة الخصوصية.** لم نجد سياسة على الموقع.',
          '**الناشر.** لم نعثر على شركة أو بلد للمطوّر.',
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
            'التطبيق': '[Engram](/ar/power-local-llm/engram-review)',
            'المنصات': 'Mac وLinux وWindows',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'ذاكرة محلية عبر MCP ولا تشغّل نموذجًا خاصًا',
          },
          {
            'التطبيق': '[Basic Memory](/ar/power-local-llm/basic-memory-review)',
            'المنصات': 'Mac وWindows وLinux والويب',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / AGPL-3.0',
            'الفرق الأساسي': 'تحفظ الذاكرة في ملفات Markdown مع سحابة مدفوعة اختيارية',
          },
          {
            'التطبيق': '[agentmemory](/ar/power-local-llm/agentmemory-review)',
            'المنصات': 'Mac وWindows وLinux واستضافة ذاتية',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'خادم ذاكرة تسجّل خطافاته الأوامر ومخرجات الأدوات',
          },
          {
            'التطبيق': '[claude-mem](/ar/power-local-llm/claude-mem-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / Apache-2.0',
            'الفرق الأساسي': 'يكتب ملاحظات الجلسات بنموذج لغوي',
          },
        ],
        note: 'تلخّص الصفوف مراجعاتنا لكل أداة، ولم نختبرها بعضها مقابل بعض.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'مع أي وكلاء يعمل Memorix؟',
            a: 'يذكر المشروع أكثر من 20 عميلًا، منها Claude Code وCodex CLI وCursor وCopilot CLI وGemini CLI وOpenCode، إضافة إلى أي عميل MCP.',
          },
          {
            q: 'هل تُرفع ذاكرتي؟',
            a: 'وفق المشروع تبقى السجلات محلية افتراضيًا، لكن وكيل البرمجة وأي مزوّد تُعدّه قد يتلقيان نصًا.',
          },
          {
            q: 'هل يمكنني الاحتفاظ بالنسخة القديمة من ملاحظة؟',
            a: 'الكتابة على المفتاح نفسه تستبدلها. وتنصح الوثائق بمفتاح جديد إذا أردت إبقاء السجل القديم منفصلًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Memorix المطورين الذين ينتقلون بين عدة وكلاء برمجة في مشاريع Git ويريدون سجلًا محليًا للقرارات. خصّص مفاتيح مستقلة للاستنتاجات التي ستحتاجها، وتحقّق مما يرسله وكلاؤك إلى مزوّديهم.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README](https://github.com/AVIDS2/memorix/blob/main/README.md) — الميزات والتثبيت ونموذج الذاكرة، قُرئ في 25 ديسمبر 2026.',
          '[Configuration](https://github.com/AVIDS2/memorix/blob/main/docs/CONFIGURATION.md) — إعدادات النماذج والشبكة والمزامنة.',
          '[Release v2.5.0](https://github.com/AVIDS2/memorix/releases/tag/v2.5.0) — الإصدار 2.5.0 بتاريخ 24 ديسمبر 2026.',
          '[Issue 492](https://github.com/AVIDS2/memorix/issues/492) — بلاغ مفتوح عن تحديث الموضوعات بتاريخ 24 ديسمبر 2026.',
          '[Website](https://mem.rglens.com) — وصف المنتج.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Engram](/ar/power-local-llm/engram-review) — ذاكرة محلية عبر MCP.',
          '[مراجعة Basic Memory](/ar/power-local-llm/basic-memory-review) — ذاكرة بصيغة Markdown.',
          '[مراجعة agentmemory](/ar/power-local-llm/agentmemory-review) — خادم ذاكرة مع خطافات.',
          '[دليل برامج النماذج اللغوية المحلية](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلية.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Memorix 리뷰: 같은 주제 키를 갱신하면 이전 내용이 바뀝니다',
    seoTitle: 'Memorix 리뷰: 같은 주제 키를 갱신하면 이전 내용이 바뀝니다',
    intro: 'Memorix는 개발자 AVIDS2의 오픈소스 프로젝트로 자체 [웹사이트](https://mem.rglens.com)가 있습니다. 이 리뷰는 웹사이트, README, 문서, 릴리스 노트, 열린 이슈를 바탕으로 2026년 12월 25일에 확인했습니다. PromptQuorum은 Memorix를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Memorix는 코딩 에이전트가 내 컴퓨터에서 프로젝트 결정을 공유하는 무료 메모리 계층(Apache-2.0)입니다. 갱신 시 덮어쓰는 내용을 확인하세요.',
    twitterDescription: 'Memorix는 프로젝트 결정을 로컬 SQLite에 저장하고 MCP로 공유합니다. 같은 주제 키를 갱신하면 본문이 바뀝니다.',
    audience: '여러 AI 코딩 에이전트를 번갈아 쓰며 프로젝트 결정을 공유하고, 무엇이 저장되고 텍스트가 어디로 갈 수 있는지 알고 싶은 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'memorix 리뷰',
    targetKeywords: [
      'memorix 리뷰',
      'memorix',
      'memorix mcp',
      '코딩 에이전트 메모리',
      'claude code 로컬 메모리',
      'mcp 메모리 서버',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Memorix는 AI 코딩 에이전트가 MCP로 프로젝트 결정, 코드 맥락, 교훈을 공유하는 Apache-2.0 무료 메모리 계층이며 기록은 내 컴퓨터의 SQLite에 저장됩니다.** **기존 주제 키에 쓰면 사본을 새로 만들지 않고 그 기록이 갱신됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Memorix에는 모델이나 API 키가 필요합니까?',
        answer: '아닙니다. 프로젝트 설명에 따르면 로컬 저장과 전문 검색은 모델 키 없이 동작합니다. 기억 처리와 임베딩 모델은 선택 사항입니다.',
        bullets: [
          'Node.js 22.19.0 이상과 Git이 필요하며 프로젝트는 Git으로 식별합니다.',
          '메모리는 내 컴퓨터의 SQLite에 있고 동기화는 설정하지 않으면 꺼져 있습니다.',
          '연결한 에이전트가 불러온 텍스트를 자체 모델 업체에 보낼 수 있습니다.',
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
        label: '설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'Memorix란 무엇입니까?',
        anchor: 'what-is-memorix',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'not-verified',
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
            text: 'Memorix는 여러 AI 코딩 에이전트가 읽고 쓰는 로컬 프로젝트 노트입니다.',
          },
          {
            type: 'plain-terms',
            text: '한 에이전트로 저장한 결정을 나중에 다른 에이전트로 찾아볼 수 있습니다.',
          },
        ],
        items: [
          '최신 버전: 2026년 12월 24일 공개된 2.5.0.',
          '가격과 라이선스: Apache-2.0, 무료.',
          '설치: npm 명령 한 번과 에이전트별 설정 명령.',
          '추가 기능: 자동 기록 훅, 로컬 대시보드, 터미널 에이전트 memcode, TypeScript SDK.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저희는 설치하거나 실행하지 않았으므로 검색 품질과 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Memorix 설치 전에',
        content: '**Memorix는 에이전트 설정에 내용을 쓰고 코드에 관한 메모를 보관하므로 두 가지를 먼저 확인하십시오.**',
        items: [
          '설정 파일: 설정 명령은 플러그인, MCP 항목, 안내 파일, 훅을 설치하며, 파일을 미리 보여 주는 모의 실행이 문서화되어 있습니다.',
          '자동 기록: 훅은 세션 이벤트를 기록할 수 있으며, 선택 사항인 경우 `--noHooks`로 생략합니다.',
          '비밀 정보: 프로젝트는 인증 정보를 메모리에 절대 저장하지 말라고 안내합니다.',
          '주제 갱신: 같은 키는 기록을 갱신하고 개정 번호를 올립니다. 이전 기록을 남기려면 새 키를 쓰십시오.',
          '네트워크 노출: 함께 제공되는 Docker 구성은 비밀번호 없이 내 컴퓨터에서만 접속되므로 인터넷에 열지 마십시오.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 릴리스 노트의 권고대로 업그레이드 전에 공유 설정 파일을 백업하십시오.',
      },
      overview: {
        id: 'what-is-memorix',
        title: 'Memorix란 무엇입니까?',
        content: [
          '**Memorix는 코딩 에이전트를 위한 로컬 우선 메모리 계층입니다.** MCP 서버, 명령줄 도구, 훅을 제공하며 Claude Code, Codex CLI, Copilot CLI, Cursor, Gemini CLI 등을 지원 클라이언트로 듭니다.',
          '프로젝트 설명에 따르면 관찰 기록, 판단 근거, Git 커밋 기억, 코드 참조를 저장하고 특정 날짜에 유효했던 결정을 보여 줄 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Memorix는 npm으로 설치하며, 공유 서버용으로 Docker를 선택할 수 있습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'npm 패키지',
            '받는 방법': '`npm install -g memorix`',
          },
          {
            '항목': '에이전트 설정',
            '받는 방법': '[Setup Guide](https://github.com/AVIDS2/memorix/blob/main/docs/SETUP.md)',
          },
          {
            '항목': 'Docker',
            '받는 방법': '[Docker guide](https://github.com/AVIDS2/memorix/blob/main/docs/DOCKER.md)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[mem.rglens.com](https://mem.rglens.com)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[AVIDS2/memorix](https://github.com/AVIDS2/memorix)',
          },
        ],
        note: 'Node.js 22.19.0 이상과 Git이 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**프로젝트가 설명하는 기능입니다.**',
        ],
        items: [
          '**MCP 공유 메모리.** 같은 Git 프로젝트의 에이전트가 하나의 저장소를 읽고 씁니다.',
          '**시점 기반 조회.** 기록에 유효 기간을 둘 수 있고 대체된 결정은 기본적으로 걸러집니다.',
          '**코드 참조.** 코드 그래프가 파일과 TypeScript, JavaScript 심벌을 다룹니다.',
          '**대시보드.** 로컬 페이지에서 기억, 출처, 보존 상태를 보고 정리할 수 있습니다.',
          '**Git 기억.** 선택적 post-commit 훅이 커밋을 기억으로 만듭니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트 설명에 따르면 기록은 내 컴퓨터의 SQLite에 저장됩니다.** 연결한 에이전트는 불러온 텍스트를 모델 업체에 보낼 수 있습니다.',
          '기억 처리 모델이나 API 임베딩을 설정하면 텍스트가 해당 업체로 전송됩니다. 폴더, GitHub, S3, Postgres 동기화는 설정하지 않으면 꺼져 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발자의 설명이며 저희는 트래픽이나 코드를 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '확인하지 못한 사항',
        items: [
          '**속도와 검색 수치.** 공개된 벤치마크는 개발자가 Windows 컴퓨터 한 대와 로컬 시험 데이터로 직접 측정한 것입니다.',
          '**덮어쓴 본문.** 2026년 12월 24일 열린 이슈는 같은 키를 여러 번 갱신하면 이전 본문이 데이터베이스에 남지 않는다고 보고합니다.',
          '**개인정보 처리방침.** 웹사이트에서 찾지 못했습니다.',
          '**제공자.** 개발자의 회사나 국가를 확인하지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Engram](/ko/power-local-llm/engram-review)',
            '플랫폼': 'Mac, Linux, Windows',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'MCP 로컬 메모리, 자체 모델은 실행하지 않음',
          },
          {
            '앱': '[Basic Memory](/ko/power-local-llm/basic-memory-review)',
            '플랫폼': 'Mac, Windows, Linux, 웹',
            '가격 / 라이선스': '부분 유료 / AGPL-3.0',
            '주요 차이': 'Markdown 파일로 기억을 보관, 유료 클라우드는 선택',
          },
          {
            '앱': '[agentmemory](/ko/power-local-llm/agentmemory-review)',
            '플랫폼': 'Mac, Windows, Linux, 자체 호스팅',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '훅이 프롬프트와 도구 출력을 기록하는 메모리 서버',
          },
          {
            '앱': '[claude-mem](/ko/power-local-llm/claude-mem-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / Apache-2.0',
            '주요 차이': '언어 모델로 세션 메모를 작성',
          },
        ],
        note: '표는 각 도구에 대한 저희 리뷰를 요약한 것이며 서로 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '어떤 에이전트에서 쓸 수 있습니까?',
            a: '프로젝트는 Claude Code, Codex CLI, Cursor, Copilot CLI, Gemini CLI, OpenCode를 포함한 20개 이상의 클라이언트와 모든 MCP 클라이언트를 듭니다.',
          },
          {
            q: '메모리가 업로드됩니까?',
            a: '프로젝트 설명에 따르면 기록은 기본적으로 로컬에 남습니다. 다만 코딩 에이전트와 설정한 업체는 텍스트를 받을 수 있습니다.',
          },
          {
            q: '메모의 이전 버전을 남길 수 있습니까?',
            a: '같은 주제 키에 쓰면 바뀝니다. 문서는 이전 기록을 따로 남기려면 새 키를 쓰라고 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Memorix는 Git 프로젝트에서 여러 코딩 에이전트를 오가며 결정 기록을 로컬에 두려는 개발자에게 맞습니다. 다시 필요할 결론은 별도의 주제 키로 저장하고, 에이전트가 업체에 무엇을 보내는지 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README](https://github.com/AVIDS2/memorix/blob/main/README.md) — 기능, 설치, 메모리 모델. 2026년 12월 25일 확인.',
          '[Configuration](https://github.com/AVIDS2/memorix/blob/main/docs/CONFIGURATION.md) — 모델 설정, 네트워크, 동기화.',
          '[Release v2.5.0](https://github.com/AVIDS2/memorix/releases/tag/v2.5.0) — 버전 2.5.0, 2026년 12월 24일.',
          '[Issue 492](https://github.com/AVIDS2/memorix/issues/492) — 주제 갱신에 관한 열린 보고, 2026년 12월 24일.',
          '[Website](https://mem.rglens.com) — 제품 설명.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Engram 리뷰](/ko/power-local-llm/engram-review) — MCP 로컬 메모리.',
          '[Basic Memory 리뷰](/ko/power-local-llm/basic-memory-review) — Markdown 메모리.',
          '[agentmemory 리뷰](/ko/power-local-llm/agentmemory-review) — 훅이 있는 메모리 서버.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
