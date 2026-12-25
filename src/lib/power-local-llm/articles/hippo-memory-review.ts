// Hippo Memory review. Facts read 2026-12-25 from hippo-memory.com (home, privacy, teams) and github.com/kitfunso/hippo-memory
// (README, llms-install.md, SECURITY.md, release v3.39.0 dated 2026-12-25). Not installed or tested by PromptQuorum.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://hippo-memory.com/',
    nugget: {
      angle: 'An Anthropic API key already set on the machine makes the consolidation step send memory text to Anthropic unless extraction is turned off.',
      fact: 'The README says hippo sleep sends memory text to Anthropic when ANTHROPIC_API_KEY is set, and that {"extraction":{"enabled":false}} in the store config turns this off.',
      sourceUrl: 'https://github.com/kitfunso/hippo-memory/blob/master/README.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Hippo Memory Review: What Init Changes on Your Machine',
    seoTitle: 'Hippo Memory Review: What Init Changes on Your Machine',
    intro: 'Hippo (package name hippo-memory) is made by KITFUNSO LTD, with its own [website](https://hippo-memory.com). This review is based on that site, its privacy page, the README, the install guide, the security policy and the GitHub releases, read on 25 December 2026; PromptQuorum has not installed or tested Hippo.',
    metaDescription: 'Hippo is an MIT memory store that coding agents share in your repo. Its setup adds hooks and a daily job, and an API key can make it send memory text.',
    twitterDescription: 'Hippo keeps coding agent memory in SQLite in your repo. Setup adds hooks and a daily job; check what an Anthropic API key switches on.',
    audience: 'Developers who want several coding agents to share lessons about a project and need to know what setup changes and when text leaves the machine.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'hippo memory review',
    targetKeywords: [
      'hippo memory review',
      'hippo memory',
      'hippo-memory npm',
      'coding agent memory',
      'claude code memory between sessions',
      'local mcp memory server',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Hippo is an MIT-licensed memory store that lets coding agents such as Claude Code, Codex and Cursor read the same lessons from your project, kept in SQLite with Markdown copies.** **If `ANTHROPIC_API_KEY` is set, its consolidation step sends memory text to Anthropic, or to your own model endpoint if you set one, unless you turn extraction off.**',
    quickAnswerTop: {
      en: {
        question: 'Does Hippo send my data anywhere?',
        answer: 'Not by default when recalling, according to the project, and it says the software sends no usage data. With a model key or endpoint set, some commands send memory text to that provider.',
        bullets: [
          'Needs Node.js 22.16 or later.',
          '`hippo sleep` sends memory text to Anthropic if `ANTHROPIC_API_KEY` is set, or to your own endpoint if configured.',
          'Setup also adds hooks, a daily scheduled run and a local embedder of about 480 MB.',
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
        label: 'What Is Hippo Memory?',
        anchor: 'what-is-hippo-memory',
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
            text: 'Hippo is a shared notebook in your project that several AI coding agents read before and during their work.',
          },
          {
            type: 'plain-terms',
            text: 'You correct one agent once, and the others can see that rule too.',
          },
        ],
        items: [
          'Latest release: version 3.39.0, published 25 December 2026.',
          'Price and licence: the core is free under MIT; a separate team edition is commercial and offered with a 7-day pilot.',
          'Setup: an npm install, then `hippo init` in each project.',
          'Extras: a local dashboard, an MCP server, git history learning and import of other agents’ notes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Nothing here was installed or run by us; we do not assess recall quality or the developer’s benchmark results.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Hippo',
        content: '**`hippo init` changes more than your project folder, so read the list of files first.**',
        items: [
          'Hooks and instruction files: it adds a block to an existing `CLAUDE.md` or `AGENTS.md` and writes hooks or MCP entries into the settings of agents it finds on the machine.',
          'Daily job: it schedules a 6:15am run through crontab or the Windows task scheduler.',
          'Imported notes: it reads notes that coding agents keep about the project and about you.',
          'Model key: with `ANTHROPIC_API_KEY` set, turn extraction off with `{"extraction":{"enabled":false}}` in the store’s `config.json` if memory text must stay local.',
          'Opting out: the flags `--no-hooks`, `--no-schedule`, `--no-embeddings`, `--no-learn` skip the matching parts.',
        ],
        note: 'Checked on 25 December 2026. Releases come very often, so read the changelog before upgrading.',
      },
      overview: {
        id: 'what-is-hippo-memory',
        title: 'What Is Hippo Memory?',
        content: [
          '**Hippo is a command-line memory tool for coding agents with a `.hippo/` store in each project.** The project says it captures rules and errors from sessions, recalls them by keyword and, with the local embedder, by meaning.',
          'A newer fact can supersede an old one, which stays on record; unused memories fade unless pinned. An MCP server and hooks connect the supported agents.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Hippo installs from npm; the project also publishes a step-by-step guide that an agent can follow.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'npm package',
            'How to get it': '`npm install -g hippo-memory` + `hippo init`',
          },
          {
            Option: 'Install guide',
            'How to get it': '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md)',
          },
          {
            Option: 'Website',
            'How to get it': '[hippo-memory.com](https://hippo-memory.com)',
          },
          {
            Option: 'Source code',
            'How to get it': '[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)',
          },
          {
            Option: 'Team pilot',
            'How to get it': '[hippo-memory.com/teams](https://hippo-memory.com/teams/)',
          },
        ],
        note: 'Removing Hippo takes several steps, listed in the README: hooks, the daily job, the packages and the stored folders.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**Features as described by the project.**',
        ],
        items: [
          '**One store for several agents.** Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode and other MCP clients are named.',
          '**Recall with reasons.** Keyword search, optional search by meaning, and a `--why` flag.',
          '**Feedback.** Marking a bad outcome weakens the memories behind it.',
          '**Readable copies.** Each memory has a Markdown mirror you can grep, commit and review.',
          '**Server option.** `hippo serve` offers an HTTP API on the local machine with API keys and roles.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The developer says memories stay on your computers and servers and that the software sends no usage data.** Setup downloads the embedder from npm and Hugging Face.',
          'Text goes to a provider through an API embedder, a reranker, `hippo refine`, model-read rule capture, or extraction when a model key or endpoint is set.',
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
          '**Benchmark results.** The published figures on repeated mistakes and recall are the developer’s own tests.',
          '**Recall in your codebase.** We could not check how well the right lesson is found in a large project.',
          '**Team edition.** Its price is not listed on the pages we read.',
          '**Committed files.** The README advises leaving `hippo.db` out of git because it holds what you typed; check the Markdown copies before committing them too.',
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
            App: '[claude-mem](/power-local-llm/claude-mem-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / Apache-2.0',
            'Key difference': 'Writes session notes with a language model',
          },
          {
            App: '[Basic Memory](/power-local-llm/basic-memory-review)',
            Platforms: 'Mac, Windows, Linux, web',
            'Price / license': 'Freemium / AGPL-3.0',
            'Key difference': 'Keeps memory as Markdown files you can edit',
          },
          {
            App: '[agentmemory](/power-local-llm/agentmemory-review)',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Memory server whose hooks record prompts and tool output',
          },
        ],
        note: 'The rows summarise our reviews of each tool; we did not test them against one another.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Hippo need a model or embeddings?',
            a: 'No. The project says keyword recall works without any model or network call. The local embedder is optional and can be skipped with `--no-embeddings`.',
          },
          {
            q: 'Where is the data stored?',
            a: 'In `.hippo/hippo.db` in each project and a global store in `~/.hippo/`, with Markdown copies.',
          },
          {
            q: 'Can I remove it completely?',
            a: 'The README lists the steps: uninstall the hooks, delete the daily job, remove the npm packages and delete the stored folders.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Hippo suits developers who switch between coding agents and are willing to review what setup writes to their machine. Decide first whether memory text may go to a model provider, and set extraction off if it may not.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/kitfunso/hippo-memory/blob/master/README.md) — features, setup changes, data flow and licence, read 25 December 2026.',
          '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md) — what `hippo init` changes.',
          '[Privacy page](https://hippo-memory.com/privacy/) — KITFUNSO LTD privacy notice, last updated 24 December 2026.',
          '[SECURITY.md](https://github.com/kitfunso/hippo-memory/blob/master/SECURITY.md) — server security defaults.',
          '[Release v3.39.0](https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0) — version 3.39.0, 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Engram Review](/power-local-llm/engram-review) — local memory over MCP.',
          '[claude-mem Review](/power-local-llm/claude-mem-review) — session notes for coding agents.',
          '[Basic Memory Review](/power-local-llm/basic-memory-review) — memory kept as Markdown.',
          '[Local LLM Software Directory](/directory) — the catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Hippo Memory Review: What Init Changes on Your Machine',
      description: 'Hippo is an MIT memory store that coding agents share in your repo. Its setup adds hooks and a daily job, and an API key can make it send memory text.',
      url: 'https://www.promptquorum.com/power-local-llm/hippo-memory-review',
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
          name: 'Hippo Memory',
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
        '@id': 'https://www.promptquorum.com/power-local-llm/hippo-memory-review',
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
          name: 'Hippo Memory Review',
          item: 'https://www.promptquorum.com/power-local-llm/hippo-memory-review',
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
    title: 'Hippo Memory im Check: Was das Setup am Rechner ändert',
    seoTitle: 'Hippo Memory im Check: Was das Setup am Rechner ändert',
    intro: 'Hippo (Paketname hippo-memory) stammt von KITFUNSO LTD und hat eine eigene [Website](https://hippo-memory.com). Diese Rezension stützt sich auf die Website, deren Datenschutzseite, README, Installationsanleitung, Sicherheitsrichtlinie und GitHub-Releases, gelesen am 25. Dezember 2026; PromptQuorum hat Hippo weder installiert noch getestet.',
    metaDescription: 'Hippo ist ein MIT-Speicher, den Coding-Agenten in Ihrem Repo teilen. Das Setup legt Hooks und einen Tagesjob an; ein API-Schlüssel kann Text senden.',
    twitterDescription: 'Hippo speichert das Gedächtnis von Coding-Agenten in SQLite im Repo. Das Setup legt Hooks und einen Tagesjob an; prüfen Sie den API-Schlüssel.',
    audience: 'Entwickler, bei denen mehrere Coding-Agenten Projekterfahrungen teilen sollen und die wissen müssen, was das Setup ändert und wann Text den Rechner verlässt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'hippo memory erfahrung',
    targetKeywords: [
      'hippo memory erfahrung',
      'hippo memory',
      'hippo-memory npm',
      'gedächtnis für coding agenten',
      'claude code gedächtnis zwischen sitzungen',
      'lokaler mcp speicher server',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Hippo ist ein Speicher unter MIT-Lizenz, mit dem Coding-Agenten wie Claude Code, Codex und Cursor dieselben Projekterfahrungen lesen, abgelegt in SQLite mit Markdown-Kopien.** **Ist `ANTHROPIC_API_KEY` gesetzt, sendet der Verdichtungsschritt Speichertext an Anthropic oder an Ihren eigenen Modell-Endpunkt, falls gesetzt, sofern Sie die Extraktion nicht abschalten.**',
    quickAnswerTop: {
      de: {
        question: 'Sendet Hippo meine Daten irgendwohin?',
        answer: 'Beim Abrufen laut Projekt standardmäßig nicht, und die Software sendet demnach keine Nutzungsdaten. Mit Modellschlüssel oder Endpunkt senden manche Befehle Speichertext an diesen Anbieter.',
        bullets: [
          'Benötigt Node.js ab 22.16.',
          '`hippo sleep` sendet Speichertext an Anthropic, wenn `ANTHROPIC_API_KEY` gesetzt ist, oder an Ihren eigenen Endpunkt.',
          'Das Setup ergänzt Hooks, einen täglichen Lauf und ein lokales Embedding-Modul von rund 480 MB.',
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
        label: 'Was ist Hippo Memory?',
        anchor: 'what-is-hippo-memory',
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
            text: 'Hippo ist ein gemeinsames Notizbuch im Projekt, das mehrere KI-Coding-Agenten vor und während der Arbeit lesen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie korrigieren einen Agenten einmal, und die anderen sehen diese Regel ebenfalls.',
          },
        ],
        items: [
          'Neueste Version: 3.39.0 vom 25. Dezember 2026.',
          'Preis und Lizenz: Der Kern ist unter MIT kostenlos; eine separate Team-Edition ist kommerziell und hat einen 7-tägigen Test.',
          'Einrichtung: npm-Installation, dann `hippo init` in jedem Projekt.',
          'Extras: lokales Dashboard, MCP-Server, Lernen aus der Git-Historie und Import der Notizen anderer Agenten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Wir haben nichts installiert oder ausgeführt; Abrufqualität und die Benchmarks des Entwicklers bewerten wir nicht.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Hippo installieren',
        content: '**`hippo init` ändert mehr als Ihren Projektordner; lesen Sie zuerst die Liste der Dateien.**',
        items: [
          'Hooks und Anleitungsdateien: Es ergänzt eine vorhandene `CLAUDE.md` oder `AGENTS.md` und schreibt Hooks oder MCP-Einträge in die Einstellungen gefundener Agenten.',
          'Täglicher Job: Es plant einen Lauf um 6:15 Uhr per crontab oder Windows-Aufgabenplanung.',
          'Importierte Notizen: Es liest Notizen, die Coding-Agenten über das Projekt und über Sie führen.',
          'Modellschlüssel: Ist `ANTHROPIC_API_KEY` gesetzt und soll Text lokal bleiben, schalten Sie die Extraktion mit `{"extraction":{"enabled":false}}` in der `config.json` des Speichers ab.',
          'Abwählen: Die Schalter `--no-hooks`, `--no-schedule`, `--no-embeddings`, `--no-learn` lassen die jeweiligen Teile weg.',
        ],
        note: 'Geprüft am 25. Dezember 2026. Releases erscheinen sehr häufig; lesen Sie vor dem Update das Änderungsprotokoll.',
      },
      overview: {
        id: 'what-is-hippo-memory',
        title: 'Was ist Hippo Memory?',
        content: [
          '**Hippo ist ein Kommandozeilen-Speicher für Coding-Agenten mit einem Ordner `.hippo/` je Projekt.** Laut Projekt erfasst es Regeln und Fehler aus Sitzungen und findet sie per Stichwort, mit lokalem Embedding auch nach Bedeutung.',
          'Eine neuere Angabe kann eine alte ersetzen, die erhalten bleibt; ungenutzte Einträge verblassen, sofern sie nicht angeheftet sind. MCP-Server und Hooks binden die Agenten an.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Hippo wird über npm installiert; zusätzlich gibt es eine Schritt-für-Schritt-Anleitung, der ein Agent folgen kann.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'npm-Paket',
            'So erhalten Sie es': '`npm install -g hippo-memory` + `hippo init`',
          },
          {
            Option: 'Installationsanleitung',
            'So erhalten Sie es': '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[hippo-memory.com](https://hippo-memory.com)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)',
          },
          {
            Option: 'Team-Test',
            'So erhalten Sie es': '[hippo-memory.com/teams](https://hippo-memory.com/teams/)',
          },
        ],
        note: 'Das Entfernen umfasst laut README mehrere Schritte: Hooks, täglicher Job, Pakete und Speicherordner.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Software macht',
        content: [
          '**Funktionen laut Projekt.**',
        ],
        items: [
          '**Ein Speicher für mehrere Agenten.** Genannt werden Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode und weitere MCP-Clients.',
          '**Abruf mit Begründung.** Stichwortsuche, optional Bedeutungssuche und ein Schalter `--why`.',
          '**Rückmeldung.** Ein schlechtes Ergebnis zu markieren schwächt die beteiligten Einträge.',
          '**Lesbare Kopien.** Jeder Eintrag hat eine Markdown-Kopie zum Durchsuchen, Committen und Prüfen.',
          '**Server-Option.** `hippo serve` bietet eine HTTP-API auf dem eigenen Rechner mit API-Schlüsseln und Rollen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Entwickler bleiben die Einträge auf Ihren Rechnern und Servern, und die Software sendet keine Nutzungsdaten.** Das Setup lädt das Embedding-Modul von npm und Hugging Face.',
          'Text geht an einen Anbieter über API-Embeddings, Reranker, `hippo refine`, modellgestützte Regelerfassung oder die Extraktion bei gesetztem Modellschlüssel oder Endpunkt.',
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
          '**Benchmarkwerte.** Die veröffentlichten Zahlen zu wiederholten Fehlern und Abruf sind eigene Tests des Entwicklers.',
          '**Abruf in Ihrem Code.** Wie gut die passende Erfahrung in großen Projekten gefunden wird, konnten wir nicht prüfen.',
          '**Team-Edition.** Ein Preis steht nicht auf den gelesenen Seiten.',
          '**Eingecheckte Dateien.** Laut README gehört `hippo.db` nicht in Git, weil sie Ihre Eingaben enthält; prüfen Sie auch die Markdown-Kopien vor dem Commit.',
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
            App: '[claude-mem](/de/power-local-llm/claude-mem-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Apache-2.0',
            'Wichtigster Unterschied': 'Schreibt Sitzungsnotizen mit einem Sprachmodell',
          },
          {
            App: '[Basic Memory](/de/power-local-llm/basic-memory-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Freemium / AGPL-3.0',
            'Wichtigster Unterschied': 'Speichert als bearbeitbare Markdown-Dateien',
          },
          {
            App: '[agentmemory](/de/power-local-llm/agentmemory-review)',
            Plattformen: 'Mac, Windows, Linux, selbst gehostet',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Speicherserver, dessen Hooks Prompts und Werkzeugausgaben aufzeichnen',
          },
        ],
        note: 'Die Zeilen fassen unsere Rezensionen zusammen; wir haben die Werkzeuge nicht gegeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Braucht Hippo ein Modell oder Embeddings?',
            a: 'Nein. Laut Projekt funktioniert der Stichwortabruf ohne Modell und Netzaufruf. Das lokale Embedding ist optional und per `--no-embeddings` abwählbar.',
          },
          {
            q: 'Wo liegen die Daten?',
            a: 'In `.hippo/hippo.db` je Projekt und in einem globalen Speicher unter `~/.hippo/`, mit Markdown-Kopien.',
          },
          {
            q: 'Kann ich es vollständig entfernen?',
            a: 'Die README nennt die Schritte: Hooks deinstallieren, täglichen Job löschen, npm-Pakete entfernen und Speicherordner löschen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Hippo passt zu Entwicklern, die zwischen Coding-Agenten wechseln und prüfen, was das Setup auf ihrem Rechner anlegt. Entscheiden Sie vorher, ob Speichertext an einen Modellanbieter gehen darf, und schalten Sie sonst die Extraktion ab.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README](https://github.com/kitfunso/hippo-memory/blob/master/README.md) — Funktionen, Setup-Änderungen, Datenfluss und Lizenz, gelesen am 25. Dezember 2026.',
          '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md) — was `hippo init` ändert.',
          '[Privacy page](https://hippo-memory.com/privacy/) — Datenschutzhinweis von KITFUNSO LTD, Stand 24. Dezember 2026.',
          '[SECURITY.md](https://github.com/kitfunso/hippo-memory/blob/master/SECURITY.md) — Sicherheitsvorgaben des Servers.',
          '[Release v3.39.0](https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0) — Version 3.39.0, 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Engram im Überblick](/de/power-local-llm/engram-review) — lokaler Speicher über MCP.',
          '[claude-mem im Überblick](/de/power-local-llm/claude-mem-review) — Sitzungsnotizen für Coding-Agenten.',
          '[Basic Memory im Überblick](/de/power-local-llm/basic-memory-review) — Speicher als Markdown.',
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
    title: 'Hippo Memory : ce que l’installation change sur votre PC',
    seoTitle: 'Hippo Memory : ce que l’installation change sur votre PC',
    intro: 'Hippo (paquet hippo-memory) est édité par KITFUNSO LTD et possède son propre [site](https://hippo-memory.com). Cet avis s’appuie sur ce site, sa page de confidentialité, le README, le guide d’installation, la politique de sécurité et les versions GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Hippo.',
    metaDescription: 'Hippo est une mémoire sous licence MIT partagée par les agents de code dans votre dépôt. L’installation ajoute hooks et tâche quotidienne ; à vérifier.',
    twitterDescription: 'Hippo garde la mémoire des agents de code dans SQLite dans le dépôt. L’installation ajoute hooks et tâche quotidienne ; vérifiez la clé d’API.',
    audience: 'Développeurs qui veulent que plusieurs agents de code partagent les leçons d’un projet et doivent savoir ce que l’installation modifie et quand du texte sort.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'hippo memory avis',
    targetKeywords: [
      'hippo memory avis',
      'hippo memory',
      'hippo-memory npm',
      'mémoire agent de code',
      'mémoire claude code entre sessions',
      'serveur mcp mémoire local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Hippo est une mémoire sous licence MIT qui permet à des agents de code comme Claude Code, Codex et Cursor de lire les mêmes leçons du projet, conservées dans SQLite avec des copies Markdown.** **Si `ANTHROPIC_API_KEY` est définie, l’étape de consolidation envoie du texte de mémoire à Anthropic, ou à votre propre point d’accès s’il est défini, sauf si vous désactivez l’extraction.**',
    quickAnswerTop: {
      fr: {
        question: 'Hippo envoie-t-il mes données quelque part ?',
        answer: 'Pas par défaut lors du rappel, selon le projet, qui indique que le logiciel n’envoie aucune donnée d’usage. Avec une clé ou un point d’accès de modèle, certaines commandes envoient du texte à ce fournisseur.',
        bullets: [
          'Node.js 22.16 ou plus requis.',
          '`hippo sleep` envoie du texte de mémoire à Anthropic si `ANTHROPIC_API_KEY` est définie, ou à votre propre point d’accès.',
          'L’installation ajoute aussi des hooks, une exécution quotidienne et un module d’embeddings local d’environ 480 Mo.',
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
        label: 'Qu’est-ce que Hippo Memory ?',
        anchor: 'what-is-hippo-memory',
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
            text: 'Hippo est un carnet commun dans le projet que plusieurs agents de code IA lisent avant et pendant leur travail.',
          },
          {
            type: 'plain-terms',
            text: 'Vous corrigez un agent une fois et les autres voient aussi cette règle.',
          },
        ],
        items: [
          'Dernière version : 3.39.0, publiée le 25 décembre 2026.',
          'Prix et licence : le cœur est gratuit sous MIT ; une édition équipe distincte est commerciale, avec un essai de 7 jours.',
          'Installation : un paquet npm, puis `hippo init` dans chaque projet.',
          'En plus : tableau de bord local, serveur MCP, apprentissage depuis l’historique Git et import des notes d’autres agents.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Nous n’avons rien installé ni exécuté ; nous n’évaluons ni le rappel ni les benchmarks du développeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Hippo',
        content: '**`hippo init` modifie plus que le dossier du projet : lisez d’abord la liste des fichiers.**',
        items: [
          'Hooks et consignes : il ajoute un bloc à un `CLAUDE.md` ou `AGENTS.md` existant et écrit des hooks ou des entrées MCP dans les réglages des agents trouvés.',
          'Tâche quotidienne : il programme une exécution à 6 h 15 via crontab ou le planificateur de Windows.',
          'Notes importées : il lit les notes que les agents de code tiennent sur le projet et sur vous.',
          'Clé de modèle : si `ANTHROPIC_API_KEY` est définie et que le texte doit rester local, désactivez l’extraction avec `{"extraction":{"enabled":false}}` dans le `config.json` de la mémoire.',
          'Refuser : les options `--no-hooks`, `--no-schedule`, `--no-embeddings`, `--no-learn` omettent les parties correspondantes.',
        ],
        note: 'Vérifié le 25 décembre 2026. Les versions se succèdent très vite : lisez le journal des changements avant de mettre à jour.',
      },
      overview: {
        id: 'what-is-hippo-memory',
        title: 'Qu’est-ce que Hippo Memory ?',
        content: [
          '**Hippo est un outil de mémoire en ligne de commande pour agents de code, avec un dossier `.hippo/` par projet.** Selon le projet, il saisit règles et erreurs des sessions et les retrouve par mot-clé, et par le sens avec le module local.',
          'Un fait plus récent peut remplacer l’ancien, qui reste conservé ; les souvenirs inutilisés s’estompent sauf s’ils sont épinglés. Un serveur MCP et des hooks relient les agents.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Hippo s’installe via npm ; un guide pas à pas, qu’un agent peut suivre, est aussi publié.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Paquet npm',
            'Comment l’obtenir': '`npm install -g hippo-memory` + `hippo init`',
          },
          {
            Option: 'Guide d’installation',
            'Comment l’obtenir': '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md)',
          },
          {
            Option: 'Site',
            'Comment l’obtenir': '[hippo-memory.com](https://hippo-memory.com)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)',
          },
          {
            Option: 'Essai équipe',
            'Comment l’obtenir': '[hippo-memory.com/teams](https://hippo-memory.com/teams/)',
          },
        ],
        note: 'Le retrait demande plusieurs étapes, décrites dans le README : hooks, tâche quotidienne, paquets et dossiers de stockage.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait le logiciel',
        content: [
          '**Fonctions décrites par le projet.**',
        ],
        items: [
          '**Une mémoire pour plusieurs agents.** Sont cités Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode et d’autres clients MCP.',
          '**Rappel expliqué.** Recherche par mot-clé, recherche par le sens en option et option `--why`.',
          '**Retour.** Signaler un mauvais résultat affaiblit les souvenirs concernés.',
          '**Copies lisibles.** Chaque souvenir a un miroir Markdown à parcourir, versionner et relire.',
          '**Option serveur.** `hippo serve` propose une API HTTP sur la machine locale avec clés et rôles.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le développeur, les souvenirs restent sur vos machines et serveurs et le logiciel n’envoie aucune donnée d’usage.** L’installation télécharge le module d’embeddings depuis npm et Hugging Face.',
          'Du texte part chez un fournisseur via des embeddings par API, un reclasseur, `hippo refine`, la capture de règles par modèle, ou l’extraction quand une clé ou un point d’accès est défini.',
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
          '**Résultats de benchmarks.** Les chiffres publiés sur les erreurs répétées et le rappel sont des tests du développeur.',
          '**Rappel dans votre code.** Nous n’avons pas pu vérifier si la bonne leçon est retrouvée dans un grand projet.',
          '**Édition équipe.** Son prix n’apparaît pas sur les pages lues.',
          '**Fichiers versionnés.** Le README conseille d’exclure `hippo.db` de Git, car il contient ce que vous avez saisi ; relisez aussi les copies Markdown avant de les publier.',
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
            Application: '[claude-mem](/fr/power-local-llm/claude-mem-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / Apache-2.0',
            'Principale différence': 'Rédige les notes de session avec un modèle de langage',
          },
          {
            Application: '[Basic Memory](/fr/power-local-llm/basic-memory-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            'Prix / licence': 'Freemium / AGPL-3.0',
            'Principale différence': 'Mémoire en fichiers Markdown modifiables',
          },
          {
            Application: '[agentmemory](/fr/power-local-llm/agentmemory-review)',
            Plateformes: 'Mac, Windows, Linux, auto-hébergé',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Principale différence': 'Serveur de mémoire dont les hooks enregistrent requêtes et sorties d’outils',
          },
        ],
        note: 'Les lignes résument nos avis sur chaque outil ; nous ne les avons pas comparés en test.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Hippo exige-t-il un modèle ou des embeddings ?',
            a: 'Non. Selon le projet, le rappel par mot-clé fonctionne sans modèle ni appel réseau. Le module local est facultatif et s’omet avec `--no-embeddings`.',
          },
          {
            q: 'Où sont les données ?',
            a: 'Dans `.hippo/hippo.db` de chaque projet et une mémoire globale dans `~/.hippo/`, avec des copies Markdown.',
          },
          {
            q: 'Puis-je le retirer complètement ?',
            a: 'Le README donne les étapes : désinstaller les hooks, supprimer la tâche quotidienne, retirer les paquets npm et effacer les dossiers.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Hippo convient aux développeurs qui alternent entre agents de code et acceptent de vérifier ce que l’installation écrit sur leur machine. Décidez d’abord si le texte de mémoire peut aller chez un fournisseur ; sinon, désactivez l’extraction.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/kitfunso/hippo-memory/blob/master/README.md) — fonctions, changements à l’installation, flux de données et licence, lu le 25 décembre 2026.',
          '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md) — ce que modifie `hippo init`.',
          '[Privacy page](https://hippo-memory.com/privacy/) — notice de confidentialité de KITFUNSO LTD, mise à jour le 24 décembre 2026.',
          '[SECURITY.md](https://github.com/kitfunso/hippo-memory/blob/master/SECURITY.md) — réglages de sécurité du serveur.',
          '[Release v3.39.0](https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0) — version 3.39.0, 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Engram](/fr/power-local-llm/engram-review) — mémoire locale par MCP.',
          '[Avis sur claude-mem](/fr/power-local-llm/claude-mem-review) — notes de session pour agents de code.',
          '[Avis sur Basic Memory](/fr/power-local-llm/basic-memory-review) — mémoire en Markdown.',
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
    title: 'Hippo Memory: qué cambia la instalación en tu equipo',
    seoTitle: 'Hippo Memory: qué cambia la instalación en tu equipo',
    intro: 'Hippo (paquete hippo-memory) es de KITFUNSO LTD y tiene su propio [sitio web](https://hippo-memory.com). Esta reseña se basa en el sitio, su página de privacidad, el README, la guía de instalación, la política de seguridad y las versiones de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Hippo.',
    metaDescription: 'Hippo es una memoria con licencia MIT que los agentes de código comparten en tu repo. La instalación añade hooks y una tarea diaria; revisa la clave.',
    twitterDescription: 'Hippo guarda la memoria de los agentes de código en SQLite en el repo. La instalación añade hooks y una tarea diaria; revisa tu clave de API.',
    audience: 'Desarrolladores que quieren que varios agentes de código compartan lecciones del proyecto y saber qué cambia la instalación y cuándo sale texto del equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'hippo memory opiniones',
    targetKeywords: [
      'hippo memory opiniones',
      'hippo memory',
      'hippo-memory npm',
      'memoria para agentes de código',
      'memoria claude code entre sesiones',
      'servidor mcp de memoria local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Hippo es una memoria con licencia MIT que permite a agentes de código como Claude Code, Codex y Cursor leer las mismas lecciones del proyecto, guardadas en SQLite con copias en Markdown.** **Si `ANTHROPIC_API_KEY` está definida, el paso de consolidación envía texto de la memoria a Anthropic, o a tu propio endpoint si lo defines, salvo que desactives la extracción.**',
    quickAnswerTop: {
      es: {
        question: '¿Hippo envía mis datos a algún sitio?',
        answer: 'Al recordar, por defecto no, según el proyecto, que afirma que el software no envía datos de uso. Con una clave o un endpoint de modelo, algunos comandos envían texto a ese proveedor.',
        bullets: [
          'Requiere Node.js 22.16 o posterior.',
          '`hippo sleep` envía texto a Anthropic si `ANTHROPIC_API_KEY` está definida, o a tu propio endpoint.',
          'La instalación añade además hooks, una ejecución diaria y un módulo local de embeddings de unos 480 MB.',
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
        label: '¿Qué es Hippo Memory?',
        anchor: 'what-is-hippo-memory',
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
            text: 'Hippo es un cuaderno compartido en el proyecto que varios agentes de código con IA leen antes y durante su trabajo.',
          },
          {
            type: 'plain-terms',
            text: 'Corriges a un agente una vez y los demás también ven esa regla.',
          },
        ],
        items: [
          'Última versión: 3.39.0, publicada el 25 de diciembre de 2026.',
          'Precio y licencia: el núcleo es gratis bajo MIT; una edición para equipos aparte es comercial, con prueba de 7 días.',
          'Instalación: paquete npm y luego `hippo init` en cada proyecto.',
          'Extras: panel local, servidor MCP, aprendizaje del historial de Git e importación de notas de otros agentes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No hemos instalado ni ejecutado nada; no evaluamos la recuperación ni las pruebas del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Hippo',
        content: '**`hippo init` cambia más que la carpeta del proyecto: lee primero la lista de archivos.**',
        items: [
          'Hooks e instrucciones: añade un bloque a un `CLAUDE.md` o `AGENTS.md` existente y escribe hooks o entradas MCP en los ajustes de los agentes que encuentra.',
          'Tarea diaria: programa una ejecución a las 6:15 con crontab o el programador de Windows.',
          'Notas importadas: lee las notas que los agentes de código guardan sobre el proyecto y sobre ti.',
          'Clave de modelo: si `ANTHROPIC_API_KEY` está definida y el texto debe quedarse en local, desactiva la extracción con `{"extraction":{"enabled":false}}` en el `config.json` de la memoria.',
          'Exclusión: las opciones `--no-hooks`, `--no-schedule`, `--no-embeddings`, `--no-learn` omiten las partes correspondientes.',
        ],
        note: 'Comprobado el 25 de diciembre de 2026. Las versiones salen muy a menudo: lee el registro de cambios antes de actualizar.',
      },
      overview: {
        id: 'what-is-hippo-memory',
        title: '¿Qué es Hippo Memory?',
        content: [
          '**Hippo es una herramienta de memoria en línea de comandos para agentes de código, con una carpeta `.hippo/` en cada proyecto.** Según el proyecto, capta reglas y errores de las sesiones y los recupera por palabra clave y, con el módulo local, por significado.',
          'Un dato nuevo puede sustituir a uno antiguo, que queda registrado; las memorias sin uso se desvanecen salvo que estén fijadas. Un servidor MCP y hooks conectan los agentes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Hippo se instala desde npm; también hay una guía paso a paso que un agente puede seguir.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Paquete npm',
            'Cómo conseguirlo': '`npm install -g hippo-memory` + `hippo init`',
          },
          {
            Opción: 'Guía de instalación',
            'Cómo conseguirlo': '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md)',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[hippo-memory.com](https://hippo-memory.com)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)',
          },
          {
            Opción: 'Prueba para equipos',
            'Cómo conseguirlo': '[hippo-memory.com/teams](https://hippo-memory.com/teams/)',
          },
        ],
        note: 'Quitarlo requiere varios pasos que describe el README: hooks, tarea diaria, paquetes y carpetas guardadas.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Funciones descritas por el proyecto.**',
        ],
        items: [
          '**Una memoria para varios agentes.** Se citan Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode y otros clientes MCP.',
          '**Recuerdo con motivos.** Búsqueda por palabra clave, por significado de forma opcional y una opción `--why`.',
          '**Valoración.** Marcar un mal resultado debilita las memorias implicadas.',
          '**Copias legibles.** Cada memoria tiene un espejo en Markdown para buscar, versionar y revisar.',
          '**Opción de servidor.** `hippo serve` ofrece una API HTTP en el equipo local con claves y roles.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El desarrollador afirma que las memorias se quedan en tus equipos y servidores y que el software no envía datos de uso.** La instalación descarga el módulo de embeddings de npm y Hugging Face.',
          'El texto va a un proveedor con embeddings por API, un reordenador, `hippo refine`, la captura de reglas por modelo o la extracción cuando hay clave o endpoint de modelo.',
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
          '**Resultados de pruebas.** Las cifras publicadas sobre errores repetidos y recuperación son pruebas del propio desarrollador.',
          '**Recuperación en tu código.** No pudimos comprobar si aparece la lección adecuada en un proyecto grande.',
          '**Edición para equipos.** Su precio no figura en las páginas leídas.',
          '**Archivos en Git.** El README aconseja dejar fuera `hippo.db` porque contiene lo que escribiste; revisa también las copias Markdown antes de subirlas.',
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
            Aplicación: '[claude-mem](/es/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / Apache-2.0',
            'Diferencia principal': 'Redacta notas de sesión con un modelo de lenguaje',
          },
          {
            Aplicación: '[Basic Memory](/es/power-local-llm/basic-memory-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Precio / licencia': 'Freemium / AGPL-3.0',
            'Diferencia principal': 'Memoria en archivos Markdown editables',
          },
          {
            Aplicación: '[agentmemory](/es/power-local-llm/agentmemory-review)',
            Plataformas: 'Mac, Windows, Linux, autoalojado',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Servidor de memoria cuyos hooks registran peticiones y salidas de herramientas',
          },
        ],
        note: 'Las filas resumen nuestras reseñas de cada herramienta; no las hemos probado entre sí.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Hippo necesita un modelo o embeddings?',
            a: 'No. Según el proyecto, la búsqueda por palabra clave funciona sin modelo ni llamadas de red. El módulo local es opcional y se omite con `--no-embeddings`.',
          },
          {
            q: '¿Dónde se guardan los datos?',
            a: 'En `.hippo/hippo.db` de cada proyecto y en una memoria global en `~/.hippo/`, con copias Markdown.',
          },
          {
            q: '¿Puedo quitarlo del todo?',
            a: 'El README enumera los pasos: desinstalar los hooks, borrar la tarea diaria, quitar los paquetes npm y eliminar las carpetas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Hippo encaja con quienes alternan entre agentes de código y están dispuestos a revisar lo que la instalación escribe en su equipo. Decide primero si el texto de la memoria puede ir a un proveedor y, si no, desactiva la extracción.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README](https://github.com/kitfunso/hippo-memory/blob/master/README.md) — funciones, cambios de instalación, flujo de datos y licencia, leído el 25 de diciembre de 2026.',
          '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md) — qué modifica `hippo init`.',
          '[Privacy page](https://hippo-memory.com/privacy/) — aviso de privacidad de KITFUNSO LTD, actualizado el 24 de diciembre de 2026.',
          '[SECURITY.md](https://github.com/kitfunso/hippo-memory/blob/master/SECURITY.md) — valores de seguridad del servidor.',
          '[Release v3.39.0](https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0) — versión 3.39.0, 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Engram](/es/power-local-llm/engram-review) — memoria local por MCP.',
          '[Reseña de claude-mem](/es/power-local-llm/claude-mem-review) — notas de sesión para agentes.',
          '[Reseña de Basic Memory](/es/power-local-llm/basic-memory-review) — memoria en Markdown.',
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
    title: 'Hippo Memory: o que a instalação muda no seu computador',
    seoTitle: 'Hippo Memory: o que a instalação muda no seu computador',
    intro: 'O Hippo (pacote hippo-memory) é da KITFUNSO LTD e tem [site](https://hippo-memory.com) próprio. Esta análise se baseia no site, na página de privacidade, no README, no guia de instalação, na política de segurança e nas versões do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Hippo.',
    metaDescription: 'O Hippo é uma memória com licença MIT que agentes de código compartilham no seu repositório. A instalação cria hooks e tarefa diária; veja a chave.',
    twitterDescription: 'O Hippo guarda a memória de agentes de código em SQLite no repositório. A instalação cria hooks e uma tarefa diária; confira sua chave de API.',
    audience: 'Desenvolvedores que querem vários agentes de código compartilhando lições do projeto e precisam saber o que a instalação muda e quando o texto sai da máquina.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'hippo memory análise',
    targetKeywords: [
      'hippo memory análise',
      'hippo memory',
      'hippo-memory npm',
      'memória para agentes de código',
      'memória claude code entre sessões',
      'servidor mcp de memória local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Hippo é uma memória com licença MIT que permite a agentes de código como Claude Code, Codex e Cursor ler as mesmas lições do projeto, guardadas em SQLite com cópias em Markdown.** **Se `ANTHROPIC_API_KEY` estiver definida, a etapa de consolidação envia texto da memória à Anthropic, ou ao seu próprio endpoint se definido, a menos que você desligue a extração.**',
    quickAnswerTop: {
      pt: {
        question: 'O Hippo envia meus dados para algum lugar?',
        answer: 'Na recuperação, por padrão não, segundo o projeto, que diz que o software não envia dados de uso. Com chave ou endpoint de modelo, alguns comandos enviam texto a esse provedor.',
        bullets: [
          'Exige Node.js 22.16 ou mais recente.',
          '`hippo sleep` envia texto à Anthropic se `ANTHROPIC_API_KEY` estiver definida, ou ao seu próprio endpoint.',
          'A instalação também cria hooks, uma execução diária e um módulo local de embeddings de cerca de 480 MB.',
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
        label: 'O que é o Hippo Memory?',
        anchor: 'what-is-hippo-memory',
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
            text: 'O Hippo é um caderno compartilhado no projeto que vários agentes de código com IA leem antes e durante o trabalho.',
          },
          {
            type: 'plain-terms',
            text: 'Você corrige um agente uma vez e os outros também veem essa regra.',
          },
        ],
        items: [
          'Versão mais recente: 3.39.0, publicada em 25 de dezembro de 2026.',
          'Preço e licença: o núcleo é gratuito sob MIT; uma edição para equipes à parte é comercial, com teste de 7 dias.',
          'Instalação: pacote npm e depois `hippo init` em cada projeto.',
          'Extras: painel local, servidor MCP, aprendizado pelo histórico do Git e importação de notas de outros agentes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não instalamos nem executamos nada; não avaliamos a recuperação nem os benchmarks do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Hippo',
        content: '**O `hippo init` muda mais que a pasta do projeto: leia primeiro a lista de arquivos.**',
        items: [
          'Hooks e orientações: ele acrescenta um bloco a um `CLAUDE.md` ou `AGENTS.md` existente e grava hooks ou entradas MCP nas configurações dos agentes encontrados.',
          'Tarefa diária: agenda uma execução às 6h15 via crontab ou o agendador do Windows.',
          'Notas importadas: lê as notas que os agentes de código mantêm sobre o projeto e sobre você.',
          'Chave de modelo: se `ANTHROPIC_API_KEY` estiver definida e o texto precisar ficar local, desligue a extração com `{"extraction":{"enabled":false}}` no `config.json` da memória.',
          'Recusar: as opções `--no-hooks`, `--no-schedule`, `--no-embeddings`, `--no-learn` pulam as partes correspondentes.',
        ],
        note: 'Verificado em 25 de dezembro de 2026. As versões saem com muita frequência: leia o registro de mudanças antes de atualizar.',
      },
      overview: {
        id: 'what-is-hippo-memory',
        title: 'O que é o Hippo Memory?',
        content: [
          '**O Hippo é uma ferramenta de memória em linha de comando para agentes de código, com uma pasta `.hippo/` por projeto.** Segundo o projeto, ele capta regras e erros das sessões e os recupera por palavra-chave e, com o módulo local, por significado.',
          'Um fato novo pode substituir um antigo, que continua registrado; memórias sem uso desbotam, a menos que estejam fixadas. Um servidor MCP e hooks conectam os agentes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Hippo é instalado pelo npm; há também um guia passo a passo que um agente pode seguir.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Pacote npm',
            'Como obter': '`npm install -g hippo-memory` + `hippo init`',
          },
          {
            Opção: 'Guia de instalação',
            'Como obter': '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md)',
          },
          {
            Opção: 'Site',
            'Como obter': '[hippo-memory.com](https://hippo-memory.com)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)',
          },
          {
            Opção: 'Teste para equipes',
            'Como obter': '[hippo-memory.com/teams](https://hippo-memory.com/teams/)',
          },
        ],
        note: 'A remoção exige várias etapas descritas no README: hooks, tarefa diária, pacotes e pastas salvas.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Recursos conforme o projeto descreve.**',
        ],
        items: [
          '**Uma memória para vários agentes.** São citados Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode e outros clientes MCP.',
          '**Recuperação com motivos.** Busca por palavra-chave, por significado de forma opcional e a opção `--why`.',
          '**Retorno.** Marcar um resultado ruim enfraquece as memórias envolvidas.',
          '**Cópias legíveis.** Cada memória tem um espelho em Markdown para buscar, versionar e revisar.',
          '**Opção de servidor.** `hippo serve` oferece uma API HTTP na máquina local com chaves e papéis.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O desenvolvedor afirma que as memórias ficam nos seus computadores e servidores e que o software não envia dados de uso.** A instalação baixa o módulo de embeddings do npm e do Hugging Face.',
          'O texto vai a um provedor por embeddings via API, um reordenador, `hippo refine`, captura de regras por modelo ou extração quando há chave ou endpoint de modelo.',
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
          '**Resultados de benchmarks.** Os números publicados sobre erros repetidos e recuperação são testes do próprio desenvolvedor.',
          '**Recuperação no seu código.** Não pudemos verificar se a lição certa aparece em um projeto grande.',
          '**Edição para equipes.** O preço não consta nas páginas lidas.',
          '**Arquivos no Git.** O README recomenda deixar `hippo.db` fora porque contém o que você digitou; revise também as cópias Markdown antes de enviá-las.',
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
            Aplicativo: '[claude-mem](/pt/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / Apache-2.0',
            'Principal diferença': 'Escreve notas de sessão com um modelo de linguagem',
          },
          {
            Aplicativo: '[Basic Memory](/pt/power-local-llm/basic-memory-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Preço / licença': 'Freemium / AGPL-3.0',
            'Principal diferença': 'Memória em arquivos Markdown editáveis',
          },
          {
            Aplicativo: '[agentmemory](/pt/power-local-llm/agentmemory-review)',
            Plataformas: 'Mac, Windows, Linux, auto-hospedado',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Servidor de memória cujos hooks registram prompts e saídas de ferramentas',
          },
        ],
        note: 'As linhas resumem nossas análises de cada ferramenta; não as testamos umas contra as outras.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Hippo precisa de modelo ou embeddings?',
            a: 'Não. Segundo o projeto, a busca por palavra-chave funciona sem modelo nem chamada de rede. O módulo local é opcional e pode ser pulado com `--no-embeddings`.',
          },
          {
            q: 'Onde os dados ficam?',
            a: 'Em `.hippo/hippo.db` de cada projeto e em uma memória global em `~/.hippo/`, com cópias Markdown.',
          },
          {
            q: 'Dá para remover por completo?',
            a: 'O README lista as etapas: desinstalar os hooks, apagar a tarefa diária, remover os pacotes npm e excluir as pastas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Hippo serve a quem alterna entre agentes de código e aceita revisar o que a instalação grava na máquina. Decida antes se o texto da memória pode ir a um provedor; se não puder, desligue a extração.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README](https://github.com/kitfunso/hippo-memory/blob/master/README.md) — recursos, mudanças na instalação, fluxo de dados e licença, lido em 25 de dezembro de 2026.',
          '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md) — o que o `hippo init` altera.',
          '[Privacy page](https://hippo-memory.com/privacy/) — aviso de privacidade da KITFUNSO LTD, atualizado em 24 de dezembro de 2026.',
          '[SECURITY.md](https://github.com/kitfunso/hippo-memory/blob/master/SECURITY.md) — padrões de segurança do servidor.',
          '[Release v3.39.0](https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0) — versão 3.39.0, 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Engram](/pt/power-local-llm/engram-review) — memória local via MCP.',
          '[Análise do claude-mem](/pt/power-local-llm/claude-mem-review) — notas de sessão para agentes.',
          '[Análise do Basic Memory](/pt/power-local-llm/basic-memory-review) — memória em Markdown.',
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
    title: 'Hippo Memoryレビュー：初期設定がPCに加える変更',
    seoTitle: 'Hippo Memoryレビュー：初期設定がPCに加える変更',
    intro: 'Hippo（パッケージ名hippo-memory）はKITFUNSO LTDが提供し、独自の[公式サイト](https://hippo-memory.com)があります。本記事はサイト、プライバシーページ、README、導入ガイド、セキュリティ方針、GitHubのリリースをもとに2026年12月25日に確認した内容です。PromptQuorumはHippoを導入も試用もしていません。',
    metaDescription: 'Hippoは、コーディングエージェントがリポジトリ内で共有するMITライセンスの記憶ツールです。初期設定はフックと日次ジョブを追加します。APIキーの扱いも確認しましょう。',
    twitterDescription: 'Hippoはエージェントの記憶をリポジトリ内のSQLiteに保存します。初期設定はフックと日次ジョブを追加するため、APIキーの扱いを確認してください。',
    audience: '複数のコーディングエージェントでプロジェクトの教訓を共有したい開発者で、初期設定の変更点と、文章がいつPCの外へ出るかを知りたい人。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'hippo memory レビュー',
    targetKeywords: [
      'hippo memory レビュー',
      'hippo memory',
      'hippo-memory npm',
      'コーディングエージェント 記憶',
      'claude code セッション間 記憶',
      'ローカル mcp メモリサーバー',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Hippoは、Claude Code、Codex、Cursorなどのコーディングエージェントがプロジェクトの同じ教訓を読めるMITライセンスの記憶ツールで、SQLiteとMarkdownのコピーに保存します。** **`ANTHROPIC_API_KEY`が設定されていると、抽出を無効にしない限り、整理の処理が記憶の文章をAnthropic（独自の接続先を設定した場合はその接続先）に送ります。**',
    quickAnswerTop: {
      ja: {
        question: 'Hippoはデータを外部に送りますか。',
        answer: 'プロジェクトによると、呼び出しは標準では送信せず、利用状況データも送りません。モデルのキーや接続先を設定すると、一部のコマンドがその事業者に文章を送ります。',
        bullets: [
          'Node.js 22.16以降が必要です。',
          '`ANTHROPIC_API_KEY`があると`hippo sleep`は文章をAnthropicへ、独自の接続先があればそこへ送ります。',
          '初期設定はフック、毎日の実行、約480 MBのローカル埋め込みも追加します。',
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
        label: 'Hippo Memoryとは',
        anchor: 'what-is-hippo-memory',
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
            text: 'Hippoは、複数のAIコーディングエージェントが作業の前や途中で読む、プロジェクト内の共有ノートです。',
          },
          {
            type: 'plain-terms',
            text: 'あるエージェントを一度直せば、ほかのエージェントもそのルールを読めます。',
          },
        ],
        items: [
          '最新版は2026年12月25日公開の3.39.0です。',
          '価格とライセンス：中核はMITで無料。チーム版は別の商用製品で、7日間の試用があります。',
          '導入はnpmでインストールし、各プロジェクトで`hippo init`を実行します。',
          'ほかにローカルダッシュボード、MCPサーバー、Git履歴からの学習、他エージェントのメモ取り込みがあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '当サイトは導入も実行もしておらず、検索の質や開発者のベンチマークは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Hippoを導入する前に',
        content: '**`hippo init`はプロジェクトのフォルダ以外も変更します。まず書き込まれるファイルを確認してください。**',
        items: [
          'フックと指示ファイル：既存の`CLAUDE.md`や`AGENTS.md`に追記し、見つかったエージェントの設定にフックやMCP項目を書きます。',
          '日次ジョブ：crontabかWindowsのタスクスケジューラで6時15分の実行を登録します。',
          '取り込み：エージェントがプロジェクトや利用者について持つメモを読みます。',
          'モデルキー：`ANTHROPIC_API_KEY`があり文章を手元に残したい場合は、ストアの`config.json`に`{"extraction":{"enabled":false}}`を設定して抽出を止めます。',
          '省略：`--no-hooks`, `--no-schedule`, `--no-embeddings`, `--no-learn`の指定で該当部分を省けます。',
        ],
        note: '2026年12月25日に確認しました。リリースが非常に頻繁なので、更新前に変更履歴を読んでください。',
      },
      overview: {
        id: 'what-is-hippo-memory',
        title: 'Hippo Memoryとは',
        content: [
          '**Hippoは、各プロジェクトに`.hippo/`を置くコマンドライン型のエージェント向け記憶ツールです。** プロジェクトによると、セッションからルールや失敗を拾い、キーワードと、ローカル埋め込みがあれば意味でも呼び出します。',
          '新しい事実で古いものを置き換えても記録は残り、固定していない未使用の記憶は薄れます。MCPサーバーとフックでエージェントを接続します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Hippoはnpmで導入します。エージェントが手順どおり実行できるガイドも公開されています。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'npmパッケージ',
            '内容': '`npm install -g hippo-memory` + `hippo init`',
          },
          {
            '項目': '導入ガイド',
            '内容': '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md)',
          },
          {
            '項目': '公式サイト',
            '内容': '[hippo-memory.com](https://hippo-memory.com)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)',
          },
          {
            '項目': 'チーム版の試用',
            '内容': '[hippo-memory.com/teams](https://hippo-memory.com/teams/)',
          },
        ],
        note: '削除には、READMEにあるとおりフック、日次ジョブ、パッケージ、保存フォルダの順の手順が必要です。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**プロジェクトが説明する機能です。**',
        ],
        items: [
          '**複数エージェントで1つの記憶。** Claude Code、Codex、Cursor、Copilot、Gemini CLI、OpenCodeなどのMCPクライアントが挙げられています。',
          '**理由の分かる呼び出し。** キーワード検索、任意の意味検索、`--why`指定があります。',
          '**評価。** 悪い結果と記録すると、関係した記憶が弱まります。',
          '**読めるコピー。** 各記憶にはMarkdownの写しがあり、検索、コミット、確認ができます。',
          '**サーバー機能。** `hippo serve`は手元のPCでAPIキーと役割を持つHTTP APIを提供します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発者によると、記憶は利用者のPCやサーバーに残り、ソフトは利用状況データを送りません。** 初期設定で埋め込みをnpmとHugging Faceから取得します。',
          'API埋め込み、再ランキング、`hippo refine`、モデルによるルール抽出、キーや接続先がある場合の抽出では、文章が事業者に送られます。',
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
          '**ベンチマークの数値。** 同じ失敗の繰り返しや呼び出しの公開値は、開発者自身の試験です。',
          '**手元のコードでの呼び出し。** 大きなプロジェクトで適切な教訓が出るかは確認できませんでした。',
          '**チーム版。** 読んだページに価格はありません。',
          '**コミットするファイル。** READMEは入力内容を含む`hippo.db`をGitに入れないよう勧めています。Markdownの写しも確認してからコミットしてください。',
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
            'アプリ': '[claude-mem](/ja/power-local-llm/claude-mem-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': 'フリーミアム / Apache-2.0',
            '主な違い': '言語モデルでセッションのメモを作成',
          },
          {
            'アプリ': '[Basic Memory](/ja/power-local-llm/basic-memory-review)',
            '対応環境': 'Mac、Windows、Linux、Web',
            '価格・ライセンス': 'フリーミアム / AGPL-3.0',
            '主な違い': '編集できるMarkdownファイルで記憶を保持',
          },
          {
            'アプリ': '[agentmemory](/ja/power-local-llm/agentmemory-review)',
            '対応環境': 'Mac、Windows、Linux、セルフホスト',
            '価格・ライセンス': '無料 / Apache-2.0',
            '主な違い': 'フックがプロンプトやツール出力を記録する記憶サーバー',
          },
        ],
        note: '表は各ツールの当サイトのレビューを要約したもので、相互の比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'モデルや埋め込みは必要ですか。',
            a: 'いいえ。プロジェクトによると、キーワードでの呼び出しはモデルも通信もなしで動きます。ローカル埋め込みは任意で、`--no-embeddings`で省けます。',
          },
          {
            q: 'データはどこにありますか。',
            a: '各プロジェクトの`.hippo/hippo.db`と`~/.hippo/`の全体ストアにあり、Markdownの写しもあります。',
          },
          {
            q: '完全に削除できますか。',
            a: 'READMEは、フックの解除、日次ジョブの削除、npmパッケージの削除、保存フォルダの削除という手順を示しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Hippoは、複数のコーディングエージェントを使い分け、初期設定がPCに書き込む内容を確認する開発者に向いています。記憶の文章をモデル事業者に送ってよいかを先に決め、不可なら抽出を無効にしてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[README](https://github.com/kitfunso/hippo-memory/blob/master/README.md) — 機能、設定変更、データの流れ、ライセンス。2026年12月25日に確認。',
          '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md) — `hippo init`が変更する内容。',
          '[Privacy page](https://hippo-memory.com/privacy/) — KITFUNSO LTDのプライバシー通知。2026年12月24日更新。',
          '[SECURITY.md](https://github.com/kitfunso/hippo-memory/blob/master/SECURITY.md) — サーバーの安全設定。',
          '[Release v3.39.0](https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0) — バージョン3.39.0、2026年12月25日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Engramレビュー](/ja/power-local-llm/engram-review) — MCPのローカル記憶。',
          '[claude-memレビュー](/ja/power-local-llm/claude-mem-review) — エージェント向けのセッションメモ。',
          '[Basic Memoryレビュー](/ja/power-local-llm/basic-memory-review) — Markdownで持つ記憶。',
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
    title: 'Hippo Memory评测：初始化会改动你电脑上的什么',
    seoTitle: 'Hippo Memory评测：初始化会改动你电脑上的什么',
    intro: 'Hippo（包名 hippo-memory）由 KITFUNSO LTD 开发，设有自己的[官网](https://hippo-memory.com)。本文依据官网、隐私页面、README、安装指南、安全政策和 GitHub 发布记录撰写，读取日期为 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 Hippo。',
    metaDescription: 'Hippo是MIT许可的记忆工具，让编程智能体在代码仓库中共享经验。初始化会添加钩子和每日任务，若设置了API密钥，记忆文本可能被发送出去。',
    twitterDescription: 'Hippo把编程智能体的记忆存进仓库内的SQLite。初始化会添加钩子和每日任务，请留意API密钥带来的影响。',
    audience: '希望多个编程智能体共享项目经验，并想弄清初始化改动了什么、文本何时离开本机的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'hippo memory 评测',
    targetKeywords: [
      'hippo memory 评测',
      'hippo memory',
      'hippo-memory npm',
      '编程智能体记忆',
      'claude code 跨会话记忆',
      '本地 mcp 记忆服务器',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Hippo 是采用 MIT 许可的记忆工具，让 Claude Code、Codex、Cursor 等编程智能体读取同一份项目经验，数据存放在 SQLite 中并附 Markdown 副本。** **如果设置了 `ANTHROPIC_API_KEY`，除非关闭提取功能，其整理步骤会把记忆文本发送给 Anthropic（若配置了自有接口则发往该接口）。**',
    quickAnswerTop: {
      zh: {
        question: 'Hippo 会把我的数据发出去吗？',
        answer: '据项目说明，召回记忆默认不联网，软件也不发送使用数据。若设置了模型密钥或接口地址，部分命令会把文本发给相应服务商。',
        bullets: [
          '需要 Node.js 22.16 或更高版本。',
          '设置了 `ANTHROPIC_API_KEY` 时，`hippo sleep` 会把文本发给 Anthropic；配置了自有接口则发往该接口。',
          '初始化还会添加钩子、每日定时任务和约 480 MB 的本地嵌入组件。',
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
        label: '什么是 Hippo Memory？',
        anchor: 'what-is-hippo-memory',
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
            text: 'Hippo 是项目里的一本共享笔记，多个 AI 编程智能体在工作前和工作中读取它。',
          },
          {
            type: 'plain-terms',
            text: '纠正一个智能体一次，其他智能体也能看到这条规则。',
          },
        ],
        items: [
          '最新版本：3.39.0，发布于 2026 年 12 月 25 日。',
          '价格与许可：核心部分为 MIT 免费；团队版是单独的商业产品，可试用 7 天。',
          '安装：npm 安装后在每个项目中运行 `hippo init`。',
          '附加功能：本地仪表盘、MCP 服务器、从 Git 历史学习、导入其他智能体的笔记。',
        ],
        callouts: [
          {
            type: 'note',
            text: '我们没有安装或运行过它，本文不评价召回质量，也不评价开发者的基准测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Hippo 之前',
        content: '**`hippo init` 改动的不只是项目文件夹，请先查看它会写入哪些文件。**',
        items: [
          '钩子与指引文件：向已有的 `CLAUDE.md` 或 `AGENTS.md` 添加内容，并在检测到的智能体设置中写入钩子或 MCP 条目。',
          '每日任务：通过 crontab 或 Windows 任务计划程序安排每天 6:15 运行。',
          '导入笔记：读取编程智能体保存的项目笔记和关于你本人的笔记。',
          '模型密钥：若设置了 `ANTHROPIC_API_KEY` 而文本必须留在本机，请在存储的 `config.json` 中写入 `{"extraction":{"enabled":false}}` 关闭提取。',
          '跳过方式：用 `--no-hooks`, `--no-schedule`, `--no-embeddings`, `--no-learn` 可略过相应部分。',
        ],
        note: '核对日期为 2026 年 12 月 25 日。版本发布非常频繁，升级前请阅读更新日志。',
      },
      overview: {
        id: 'what-is-hippo-memory',
        title: '什么是 Hippo Memory？',
        content: [
          '**Hippo 是面向编程智能体的命令行记忆工具，每个项目使用一个 `.hippo/` 目录。** 据项目说明，它从会话中记录规则和错误，按关键词召回，装有本地嵌入组件时还能按语义召回。',
          '新事实可以取代旧事实，旧记录仍会保留；未固定且长期不用的记忆会逐渐淡化。各智能体通过 MCP 服务器和钩子接入。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Hippo 通过 npm 安装；项目还提供可让智能体照着执行的分步指南。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': 'npm 包',
            '获取方法': '`npm install -g hippo-memory` + `hippo init`',
          },
          {
            '项目': '安装指南',
            '获取方法': '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md)',
          },
          {
            '项目': '官网',
            '获取方法': '[hippo-memory.com](https://hippo-memory.com)',
          },
          {
            '项目': '源代码',
            '获取方法': '[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)',
          },
          {
            '项目': '团队版试用',
            '获取方法': '[hippo-memory.com/teams](https://hippo-memory.com/teams/)',
          },
        ],
        note: '彻底移除需要按 README 执行多步：钩子、每日任务、软件包和数据目录。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下功能依据项目说明。**',
        ],
        items: [
          '**多个智能体共用一份记忆。** 列出的有 Claude Code、Codex、Cursor、Copilot、Gemini CLI、OpenCode 等 MCP 客户端。',
          '**可解释的召回。** 关键词搜索、可选的语义搜索，以及 `--why` 参数。',
          '**反馈。** 标记结果不好会削弱相关记忆。',
          '**可读副本。** 每条记忆都有 Markdown 镜像，可检索、提交和审阅。',
          '**服务器选项。** `hippo serve` 在本机提供带 API 密钥和角色的 HTTP 接口。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**开发者称记忆保留在你的电脑和服务器上，软件不发送使用数据。** 初始化时会从 npm 和 Hugging Face 下载嵌入组件。',
          '使用 API 嵌入、重排序器、`hippo refine`、模型抽取规则，或在设置了密钥或接口时进行提取，文本会发给服务商。',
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
          '**基准测试数据。** 公开的重复犯错率和召回数据均为开发者自行测试。',
          '**在你代码中的召回效果。** 我们无法核实大型项目中能否找到正确的经验。',
          '**团队版。** 所读页面未列出价格。',
          '**提交到仓库的文件。** README 建议不要提交 `hippo.db`，因为其中含有你输入的内容；提交 Markdown 副本前也请检查。',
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
            '应用': '[claude-mem](/zh/power-local-llm/claude-mem-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费增值 / Apache-2.0',
            '主要区别': '用语言模型撰写会话笔记',
          },
          {
            '应用': '[Basic Memory](/zh/power-local-llm/basic-memory-review)',
            '平台': 'Mac、Windows、Linux、网页',
            '价格 / 许可': '免费增值 / AGPL-3.0',
            '主要区别': '以可编辑的 Markdown 文件保存记忆',
          },
          {
            '应用': '[agentmemory](/zh/power-local-llm/agentmemory-review)',
            '平台': 'Mac、Windows、Linux、自托管',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '记忆服务器，其钩子记录提示词和工具输出',
          },
        ],
        note: '表中内容概括自我们对各工具的评测，我们没有做过相互对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Hippo 需要模型或嵌入吗？',
            a: '不需要。据项目说明，关键词召回无需模型和网络请求。本地嵌入是可选的，可用 `--no-embeddings` 跳过。',
          },
          {
            q: '数据存在哪里？',
            a: '每个项目的 `.hippo/hippo.db`，以及 `~/.hippo/` 下的全局存储，并附 Markdown 副本。',
          },
          {
            q: '能彻底删除吗？',
            a: 'README 列出了步骤：卸载钩子、删除每日任务、移除 npm 包并删除数据目录。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Hippo 适合在多个编程智能体之间切换、愿意核查初始化写入内容的开发者。请先决定记忆文本能否发给模型服务商，不能的话就关闭提取功能。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[README](https://github.com/kitfunso/hippo-memory/blob/master/README.md) — 功能、初始化改动、数据流向与许可，读取于 2026 年 12 月 25 日。',
          '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md) — `hippo init` 改动的内容。',
          '[Privacy page](https://hippo-memory.com/privacy/) — KITFUNSO LTD 隐私说明，2026 年 12 月 24 日更新。',
          '[SECURITY.md](https://github.com/kitfunso/hippo-memory/blob/master/SECURITY.md) — 服务器安全默认设置。',
          '[Release v3.39.0](https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0) — 3.39.0 版本，2026 年 12 月 25 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Engram 评测](/zh/power-local-llm/engram-review) — 经 MCP 的本地记忆。',
          '[claude-mem 评测](/zh/power-local-llm/claude-mem-review) — 编程智能体的会话笔记。',
          '[Basic Memory 评测](/zh/power-local-llm/basic-memory-review) — 以 Markdown 保存的记忆。',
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
    title: 'مراجعة Hippo Memory: ما الذي يغيّره الإعداد في جهازك',
    seoTitle: 'مراجعة Hippo Memory: ما الذي يغيّره الإعداد في جهازك',
    intro: 'Hippo (اسم الحزمة hippo-memory) من تطوير KITFUNSO LTD وله [موقع رسمي](https://hippo-memory.com). تستند هذه المراجعة إلى الموقع وصفحة الخصوصية وملف README ودليل التثبيت وسياسة الأمان وإصدارات GitHub، وقُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة Hippo ولم تختبرها.',
    metaDescription: 'Hippo ذاكرة برخصة MIT يتشاركها وكلاء البرمجة داخل مستودعك. يضيف الإعداد خطافات ومهمة يومية، وقد يُرسل مفتاح API نص الذاكرة إلى الخارج.',
    twitterDescription: 'يحفظ Hippo ذاكرة وكلاء البرمجة في SQLite داخل المستودع. يضيف الإعداد خطافات ومهمة يومية، فراجع أثر مفتاح API لديك.',
    audience: 'المطورون الذين يريدون أن تتشارك عدة وكلاء برمجة دروس المشروع، ومعرفة ما يغيّره الإعداد ومتى يغادر النص أجهزتهم.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة hippo memory',
    targetKeywords: [
      'مراجعة hippo memory',
      'hippo memory',
      'hippo-memory npm',
      'ذاكرة وكلاء البرمجة',
      'ذاكرة claude code بين الجلسات',
      'خادم ذاكرة mcp محلي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Hippo ذاكرة برخصة MIT تتيح لوكلاء البرمجة مثل Claude Code وCodex وCursor قراءة دروس المشروع نفسها، وتُحفظ في SQLite مع نسخ Markdown.** **إذا كان `ANTHROPIC_API_KEY` مضبوطًا فإن خطوة التجميع ترسل نص الذاكرة إلى Anthropic، أو إلى نقطة وصولك الخاصة إن ضبطتها، ما لم توقف الاستخلاص.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Hippo بياناتي إلى أي جهة؟',
        answer: 'لا عند الاسترجاع افتراضيًا وفق المشروع، الذي يقول أيضًا إن البرنامج لا يرسل بيانات استخدام. وعند ضبط مفتاح أو نقطة وصول لنموذج ترسل بعض الأوامر النص إلى ذلك المزوّد.',
        bullets: [
          'يتطلب Node.js 22.16 أو أحدث.',
          'يرسل `hippo sleep` النص إلى Anthropic إذا ضُبط `ANTHROPIC_API_KEY`، أو إلى نقطة وصولك الخاصة.',
          'يضيف الإعداد أيضًا خطافات وتشغيلًا يوميًا ووحدة تضمين محلية بحجم نحو 480 ميغابايت.',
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
        label: 'ما هو Hippo Memory؟',
        anchor: 'what-is-hippo-memory',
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
            text: 'Hippo دفتر ملاحظات مشترك داخل المشروع تقرؤه عدة وكلاء برمجة قبل العمل وأثناءه.',
          },
          {
            type: 'plain-terms',
            text: 'تصحّح وكيلًا مرة واحدة فيرى الآخرون القاعدة نفسها.',
          },
        ],
        items: [
          'أحدث إصدار: 3.39.0 بتاريخ 25 ديسمبر 2026.',
          'السعر والترخيص: النواة مجانية برخصة MIT، ونسخة الفرق منتج تجاري منفصل مع تجربة 7 أيام.',
          'الإعداد: تثبيت من npm ثم `hippo init` في كل مشروع.',
          'إضافات: لوحة محلية، وخادم MCP، والتعلم من سجل Git، واستيراد ملاحظات الوكلاء الآخرين.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم نثبّت شيئًا ولم نشغّله، ولا نقيّم جودة الاسترجاع ولا اختبارات المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Hippo',
        content: '**يغيّر `hippo init` أكثر من مجلد المشروع، فاقرأ قائمة الملفات أولًا.**',
        items: [
          'الخطافات وملفات التوجيه: يضيف قسمًا إلى `CLAUDE.md` أو `AGENTS.md` إن وُجد، ويكتب خطافات أو مدخلات MCP في إعدادات الوكلاء التي يعثر عليها.',
          'مهمة يومية: يجدول تشغيلًا عند 6:15 صباحًا عبر crontab أو مجدول مهام Windows.',
          'ملاحظات مستوردة: يقرأ ما تحفظه وكلاء البرمجة من ملاحظات عن المشروع وعنك.',
          'مفتاح النموذج: إذا كان `ANTHROPIC_API_KEY` مضبوطًا وأردت بقاء النص محليًا، فأوقف الاستخلاص بإضافة `{"extraction":{"enabled":false}}` إلى `config.json` الخاص بالمخزن.',
          'التخطي: الخيارات `--no-hooks`, `--no-schedule`, `--no-embeddings`, `--no-learn` تتجاوز الأجزاء المقابلة.',
        ],
        note: 'تم التحقق في 25 ديسمبر 2026. الإصدارات متتابعة جدًا، فاقرأ سجل التغييرات قبل الترقية.',
      },
      overview: {
        id: 'what-is-hippo-memory',
        title: 'ما هو Hippo Memory؟',
        content: [
          '**Hippo أداة ذاكرة تعمل من سطر الأوامر لوكلاء البرمجة، مع مجلد `.hippo/` في كل مشروع.** وفق المشروع تلتقط القواعد والأخطاء من الجلسات وتسترجعها بالكلمات المفتاحية، وبالمعنى عند تثبيت التضمين المحلي.',
          'يمكن لمعلومة أحدث أن تحل محل القديمة مع بقائها مسجلة، وتخبو الذكريات غير المستخدمة ما لم تُثبّت. ويصل خادم MCP والخطافات الوكلاء المدعومين.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُثبّت Hippo من npm، وتنشر المشروع دليلًا خطوة بخطوة يمكن لوكيل اتباعه.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'حزمة npm',
            'طريقة الحصول عليه': '`npm install -g hippo-memory` + `hippo init`',
          },
          {
            'الخيار': 'دليل التثبيت',
            'طريقة الحصول عليه': '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[hippo-memory.com](https://hippo-memory.com)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)',
          },
          {
            'الخيار': 'تجربة الفرق',
            'طريقة الحصول عليه': '[hippo-memory.com/teams](https://hippo-memory.com/teams/)',
          },
        ],
        note: 'تتطلب الإزالة عدة خطوات يذكرها README: الخطافات والمهمة اليومية والحزم ومجلدات التخزين.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**الميزات كما يصفها المشروع.**',
        ],
        items: [
          '**ذاكرة واحدة لعدة وكلاء.** يذكر المشروع Claude Code وCodex وCursor وCopilot وGemini CLI وOpenCode وعملاء MCP آخرين.',
          '**استرجاع مع السبب.** بحث بالكلمات، وبحث بالمعنى اختياريًا، وخيار `--why`.',
          '**تقييم.** تعليم نتيجة سيئة يُضعف الذكريات المرتبطة بها.',
          '**نسخ مقروءة.** لكل ذكرى نسخة Markdown يمكن البحث فيها وإيداعها ومراجعتها.',
          '**خيار الخادم.** يوفر `hippo serve` واجهة HTTP على الجهاز المحلي بمفاتيح وأدوار.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يقول المطوّر إن الذكريات تبقى على أجهزتك وخوادمك وإن البرنامج لا يرسل بيانات استخدام.** ينزّل الإعداد وحدة التضمين من npm وHugging Face.',
          'يذهب النص إلى مزوّد عبر التضمين بواجهة API، أو أداة إعادة الترتيب، أو `hippo refine`، أو التقاط القواعد بنموذج، أو الاستخلاص عند ضبط مفتاح أو نقطة وصول.',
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
          '**نتائج الاختبارات.** الأرقام المنشورة عن تكرار الأخطاء والاسترجاع من اختبارات المطوّر نفسه.',
          '**الاسترجاع في شيفرتك.** لم نتمكن من التحقق من ظهور الدرس المناسب في مشروع كبير.',
          '**نسخة الفرق.** لا يرد سعرها في الصفحات المقروءة.',
          '**الملفات المودعة.** ينصح README بإبقاء `hippo.db` خارج Git لأنه يحوي ما كتبته، فراجع نسخ Markdown أيضًا قبل إيداعها.',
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
            'التطبيق': '[claude-mem](/ar/power-local-llm/claude-mem-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / Apache-2.0',
            'الفرق الأساسي': 'يكتب ملاحظات الجلسات بنموذج لغوي',
          },
          {
            'التطبيق': '[Basic Memory](/ar/power-local-llm/basic-memory-review)',
            'المنصات': 'Mac وWindows وLinux والويب',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / AGPL-3.0',
            'الفرق الأساسي': 'ذاكرة في ملفات Markdown قابلة للتحرير',
          },
          {
            'التطبيق': '[agentmemory](/ar/power-local-llm/agentmemory-review)',
            'المنصات': 'Mac وWindows وLinux واستضافة ذاتية',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'خادم ذاكرة تسجّل خطافاته الأوامر ومخرجات الأدوات',
          },
        ],
        note: 'تلخّص الصفوف مراجعاتنا لكل أداة، ولم نختبرها بعضها مقابل بعض.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحتاج Hippo إلى نموذج أو تضمين؟',
            a: 'لا. وفق المشروع يعمل الاسترجاع بالكلمات دون نموذج أو اتصال بالشبكة. والتضمين المحلي اختياري ويمكن تخطيه بـ`--no-embeddings`.',
          },
          {
            q: 'أين تُحفظ البيانات؟',
            a: 'في `.hippo/hippo.db` داخل كل مشروع وفي مخزن عام تحت `~/.hippo/`، مع نسخ Markdown.',
          },
          {
            q: 'هل يمكن إزالته بالكامل؟',
            a: 'يذكر README الخطوات: إلغاء تثبيت الخطافات، وحذف المهمة اليومية، وإزالة حزم npm، وحذف المجلدات.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Hippo المطورين الذين ينتقلون بين وكلاء البرمجة ويقبلون مراجعة ما يكتبه الإعداد على أجهزتهم. قرّر أولًا هل يجوز أن يذهب نص الذاكرة إلى مزوّد نموذج، وإن لم يجز فأوقف الاستخلاص.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README](https://github.com/kitfunso/hippo-memory/blob/master/README.md) — الميزات وتغييرات الإعداد وتدفق البيانات والترخيص، قُرئ في 25 ديسمبر 2026.',
          '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md) — ما يغيّره `hippo init`.',
          '[Privacy page](https://hippo-memory.com/privacy/) — إشعار خصوصية KITFUNSO LTD، حُدّث في 24 ديسمبر 2026.',
          '[SECURITY.md](https://github.com/kitfunso/hippo-memory/blob/master/SECURITY.md) — إعدادات أمان الخادم.',
          '[Release v3.39.0](https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0) — الإصدار 3.39.0 بتاريخ 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Engram](/ar/power-local-llm/engram-review) — ذاكرة محلية عبر MCP.',
          '[مراجعة claude-mem](/ar/power-local-llm/claude-mem-review) — ملاحظات جلسات لوكلاء البرمجة.',
          '[مراجعة Basic Memory](/ar/power-local-llm/basic-memory-review) — ذاكرة بصيغة Markdown.',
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
    title: 'Hippo Memory 리뷰: 초기 설정이 내 컴퓨터에서 바꾸는 것',
    seoTitle: 'Hippo Memory 리뷰: 초기 설정이 내 컴퓨터에서 바꾸는 것',
    intro: 'Hippo(패키지 이름 hippo-memory)는 KITFUNSO LTD가 만들며 자체 [웹사이트](https://hippo-memory.com)가 있습니다. 이 리뷰는 웹사이트, 개인정보 페이지, README, 설치 안내, 보안 정책, GitHub 릴리스를 바탕으로 2026년 12월 25일에 확인했습니다. PromptQuorum은 Hippo를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Hippo는 코딩 에이전트가 저장소 안에서 교훈을 공유하는 MIT 라이선스 메모리입니다. 초기 설정은 훅과 일일 작업을 추가하며 API 키 설정도 확인해야 합니다.',
    twitterDescription: 'Hippo는 코딩 에이전트의 기억을 저장소 안 SQLite에 둡니다. 초기 설정은 훅과 일일 작업을 추가하므로 API 키의 영향을 확인하세요.',
    audience: '여러 코딩 에이전트가 프로젝트 교훈을 공유하기를 원하고, 초기 설정이 무엇을 바꾸며 텍스트가 언제 밖으로 나가는지 알아야 하는 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'hippo memory 리뷰',
    targetKeywords: [
      'hippo memory 리뷰',
      'hippo memory',
      'hippo-memory npm',
      '코딩 에이전트 메모리',
      'claude code 세션 간 기억',
      '로컬 mcp 메모리 서버',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Hippo는 Claude Code, Codex, Cursor 같은 코딩 에이전트가 같은 프로젝트 교훈을 읽게 하는 MIT 라이선스 메모리로, SQLite와 Markdown 사본에 저장합니다.** **`ANTHROPIC_API_KEY`가 설정되어 있으면 추출을 끄지 않는 한 정리 단계가 메모리 텍스트를 Anthropic으로, 자체 엔드포인트를 설정했으면 그곳으로 보냅니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Hippo는 내 데이터를 어딘가로 보냅니까?',
        answer: '프로젝트 설명에 따르면 불러오기는 기본적으로 전송하지 않고 사용 데이터도 보내지 않습니다. 모델 키나 엔드포인트를 설정하면 일부 명령이 해당 업체로 텍스트를 보냅니다.',
        bullets: [
          'Node.js 22.16 이상이 필요합니다.',
          '`ANTHROPIC_API_KEY`가 있으면 `hippo sleep`이 텍스트를 Anthropic으로, 자체 엔드포인트를 설정하면 그곳으로 보냅니다.',
          '초기 설정은 훅, 매일 실행, 약 480MB의 로컬 임베딩 구성요소도 추가합니다.',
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
        label: 'Hippo Memory란 무엇입니까?',
        anchor: 'what-is-hippo-memory',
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
            text: 'Hippo는 여러 AI 코딩 에이전트가 작업 전과 작업 중에 읽는 프로젝트 공용 노트입니다.',
          },
          {
            type: 'plain-terms',
            text: '한 에이전트를 한 번 바로잡으면 다른 에이전트도 그 규칙을 봅니다.',
          },
        ],
        items: [
          '최신 버전: 2026년 12월 25일 공개된 3.39.0.',
          '가격과 라이선스: 핵심은 MIT 무료이며, 팀 에디션은 별도 상용 제품으로 7일 시험판이 있습니다.',
          '설치: npm으로 설치한 뒤 프로젝트마다 `hippo init`을 실행합니다.',
          '추가 기능: 로컬 대시보드, MCP 서버, Git 기록 학습, 다른 에이전트 메모 가져오기.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저희는 설치하거나 실행하지 않았으며 검색 품질과 개발자의 벤치마크는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Hippo 설치 전에',
        content: '**`hippo init`은 프로젝트 폴더 밖도 바꾸므로 먼저 기록되는 파일 목록을 읽으십시오.**',
        items: [
          '훅과 안내 파일: 기존 `CLAUDE.md`나 `AGENTS.md`에 내용을 더하고, 발견한 에이전트의 설정에 훅이나 MCP 항목을 씁니다.',
          '일일 작업: crontab 또는 Windows 작업 스케줄러로 오전 6시 15분 실행을 예약합니다.',
          '가져온 메모: 코딩 에이전트가 프로젝트와 사용자에 대해 보관한 메모를 읽습니다.',
          '모델 키: `ANTHROPIC_API_KEY`가 있고 텍스트를 로컬에 두려면 저장소의 `config.json`에 `{"extraction":{"enabled":false}}`를 넣어 추출을 끄십시오.',
          '건너뛰기: `--no-hooks`, `--no-schedule`, `--no-embeddings`, `--no-learn` 옵션으로 해당 부분을 생략합니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 릴리스가 매우 잦으므로 업그레이드 전에 변경 기록을 읽으십시오.',
      },
      overview: {
        id: 'what-is-hippo-memory',
        title: 'Hippo Memory란 무엇입니까?',
        content: [
          '**Hippo는 프로젝트마다 `.hippo/` 저장소를 두는 코딩 에이전트용 명령줄 메모리 도구입니다.** 프로젝트 설명에 따르면 세션에서 규칙과 오류를 기록하고 키워드로, 로컬 임베딩이 있으면 의미로도 불러옵니다.',
          '새 사실이 예전 사실을 대체해도 기록은 남고, 고정하지 않은 미사용 기억은 옅어집니다. MCP 서버와 훅으로 에이전트를 연결합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Hippo는 npm으로 설치하며, 에이전트가 따라 할 수 있는 단계별 안내도 공개되어 있습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'npm 패키지',
            '받는 방법': '`npm install -g hippo-memory` + `hippo init`',
          },
          {
            '항목': '설치 안내',
            '받는 방법': '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[hippo-memory.com](https://hippo-memory.com)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)',
          },
          {
            '항목': '팀 시험판',
            '받는 방법': '[hippo-memory.com/teams](https://hippo-memory.com/teams/)',
          },
        ],
        note: '제거에는 README에 적힌 대로 훅, 일일 작업, 패키지, 저장 폴더 순의 여러 단계가 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**프로젝트가 설명하는 기능입니다.**',
        ],
        items: [
          '**여러 에이전트가 쓰는 하나의 메모리.** Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode 및 기타 MCP 클라이언트를 듭니다.',
          '**이유를 보여 주는 불러오기.** 키워드 검색, 선택적 의미 검색, `--why` 옵션.',
          '**평가.** 나쁜 결과로 표시하면 관련 기억이 약해집니다.',
          '**읽을 수 있는 사본.** 각 기억에는 검색, 커밋, 검토가 가능한 Markdown 사본이 있습니다.',
          '**서버 옵션.** `hippo serve`는 API 키와 역할을 갖춘 HTTP API를 내 컴퓨터에서 제공합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개발자는 기억이 사용자의 컴퓨터와 서버에 남고 소프트웨어가 사용 데이터를 보내지 않는다고 말합니다.** 초기 설정은 임베딩 구성요소를 npm과 Hugging Face에서 내려받습니다.',
          'API 임베딩, 재순위기, `hippo refine`, 모델 기반 규칙 수집, 키나 엔드포인트가 있을 때의 추출은 텍스트를 업체로 보냅니다.',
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
          '**벤치마크 수치.** 반복 실수와 검색에 관한 공개 수치는 개발자 자체 시험입니다.',
          '**내 코드에서의 검색.** 큰 프로젝트에서 알맞은 교훈이 나오는지는 확인하지 못했습니다.',
          '**팀 에디션.** 읽은 페이지에 가격이 없습니다.',
          '**커밋하는 파일.** README는 입력한 내용이 담긴 `hippo.db`를 Git에서 빼라고 권합니다. Markdown 사본도 커밋 전에 확인하십시오.',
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
            '앱': '[claude-mem](/ko/power-local-llm/claude-mem-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / Apache-2.0',
            '주요 차이': '언어 모델로 세션 메모를 작성',
          },
          {
            '앱': '[Basic Memory](/ko/power-local-llm/basic-memory-review)',
            '플랫폼': 'Mac, Windows, Linux, 웹',
            '가격 / 라이선스': '부분 유료 / AGPL-3.0',
            '주요 차이': '편집 가능한 Markdown 파일로 기억을 보관',
          },
          {
            '앱': '[agentmemory](/ko/power-local-llm/agentmemory-review)',
            '플랫폼': 'Mac, Windows, Linux, 자체 호스팅',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '훅이 프롬프트와 도구 출력을 기록하는 메모리 서버',
          },
        ],
        note: '표는 각 도구에 대한 저희 리뷰를 요약한 것이며 서로 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Hippo에는 모델이나 임베딩이 필요합니까?',
            a: '아닙니다. 프로젝트 설명에 따르면 키워드 불러오기는 모델과 네트워크 호출 없이 동작합니다. 로컬 임베딩은 선택 사항이며 `--no-embeddings`로 생략합니다.',
          },
          {
            q: '데이터는 어디에 저장됩니까?',
            a: '프로젝트마다 `.hippo/hippo.db`에, 전역 저장소는 `~/.hippo/`에 있으며 Markdown 사본이 함께 있습니다.',
          },
          {
            q: '완전히 제거할 수 있습니까?',
            a: 'README는 훅 제거, 일일 작업 삭제, npm 패키지 제거, 저장 폴더 삭제 순서를 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Hippo는 여러 코딩 에이전트를 오가며 초기 설정이 내 컴퓨터에 무엇을 쓰는지 확인할 개발자에게 맞습니다. 메모리 텍스트가 모델 업체로 가도 되는지 먼저 정하고, 안 된다면 추출을 끄십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README](https://github.com/kitfunso/hippo-memory/blob/master/README.md) — 기능, 설정 변경, 데이터 흐름, 라이선스. 2026년 12월 25일 확인.',
          '[llms-install.md](https://github.com/kitfunso/hippo-memory/blob/master/llms-install.md) — `hippo init`이 바꾸는 내용.',
          '[Privacy page](https://hippo-memory.com/privacy/) — KITFUNSO LTD 개인정보 안내, 2026년 12월 24일 갱신.',
          '[SECURITY.md](https://github.com/kitfunso/hippo-memory/blob/master/SECURITY.md) — 서버 보안 기본값.',
          '[Release v3.39.0](https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0) — 버전 3.39.0, 2026년 12월 25일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Engram 리뷰](/ko/power-local-llm/engram-review) — MCP 로컬 메모리.',
          '[claude-mem 리뷰](/ko/power-local-llm/claude-mem-review) — 코딩 에이전트용 세션 메모.',
          '[Basic Memory 리뷰](/ko/power-local-llm/basic-memory-review) — Markdown 메모리.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
