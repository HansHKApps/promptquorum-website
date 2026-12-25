// Codanna Review: local code intelligence MCP server and CLI
// Slug: codanna-review
// Sources (read 2026-12-25, no hands-on testing): github.com/bartolli/codanna (README, CHANGELOG, LICENSE, releases, issue 142,
// src/mcp/http_server.rs + https_server.rs + src/config/init.rs at v0.18.0), docs.codanna.sh (linked as the official site).
// Free, Apache-2.0: no prices, so no currency localisation. No founder badge.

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
    theme: 'Coding Assistants',
    originalSource: 'https://docs.codanna.sh',
    nugget: {
      angle: 'server mode login is a placeholder',
      fact: 'In the v0.18.0 source the --http server accepts one fixed token written in the code, and the --https server checks no token on its MCP endpoint.',
      sourceUrl: 'https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs',
      readDate: '2026-12-25',
    },
    title: 'Codanna Server Mode: Check the Login Before Sharing',
    seoTitle: 'Codanna Server Mode: Check the Login Before Sharing',
    intro: 'Codanna is a free, Apache-2.0 tool that indexes your code on your own computer and answers an AI coding agent’s questions about it over the Model Context Protocol (MCP) or the command line. This review is based on the [GitHub repository](https://github.com/bartolli/codanna) and the [documentation site](https://docs.codanna.sh), read on 25 December 2026; PromptQuorum has not installed or tested Codanna.',
    metaDescription: 'Codanna indexes code locally for AI agents. In v0.18.0, --http uses a fixed placeholder token and --https asks for none. Limits and install.',
    twitterDescription: 'Codanna gives coding agents a local code index. Check the server-mode login before you bind it to a network.',
    audience: 'Developers who want to give a coding agent symbol search and call graphs from a local index and need to know the limits first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Codanna review',
    targetKeywords: [
      'codanna review',
      'codanna mcp',
      'codanna install',
      'local code intelligence',
      'semantic code search mcp',
      'codanna github',
      'codanna alternative',
    ],
    current_models_mentioned: [
      'AllMiniLML6V2',
      'MultilingualE5Small',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Codanna is a local code search and call-graph server for AI coding agents, written in Rust and covering 15 languages.** **Keep its HTTP and HTTPS server modes on your own machine: the version 0.18.0 source code shows a placeholder login or none.**',
    quickAnswerTop: {
      en: {
        question: 'Does Codanna send my code to the cloud?',
        answer: 'Not by default, according to the README: the index stays in a .codanna folder and the embedding model runs locally after one download. The coding agent you connect is a separate matter, because what Codanna returns goes into that agent’s model, which may be a cloud service.',
        bullets: [
          'The embedding model is about 150 MB and downloads on first use.',
          'A remote OpenAI-compatible embedding service is opt-in.',
          'The default embedding model is for English text only.',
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
        label: 'Before You Install Codanna',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Codanna?',
        anchor: 'what-is-codanna',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What the Documentation Lists',
        anchor: 'key-features',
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
            text: 'Codanna builds a searchable map of your functions and their callers so that a coding agent can ask one question instead of reading many files.',
          },
          {
            type: 'plain-terms',
            text: 'It runs on your computer, plugs into tools such as Claude Code or Cursor, and costs nothing.',
          },
        ],
        items: [
          'Version 0.18.0, released on 22 November 2026, is the latest upstream update we found.',
          'Maintainer: Angel Bartolli; code licence: Apache-2.0.',
          'Two ways to use it: a persistent MCP server or one-shot command-line calls.',
          'No price, no paid plan and no account are listed.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository, its source files and release notes, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Codanna, and this is not a security audit.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Codanna',
        content: '**Decide how you will connect before you install: the default stdio mode opens no network port, the server modes do.**',
        items: [
          'Login: in [http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) the --http mode accepts one fixed token string written in the code. In [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) the MCP endpoint checks no token at all. The README does not mention this. The default address is 127.0.0.1, so do not change it on a shared network without your own access control in front.',
          'Home-folder scan: [issue 142](https://github.com/bartolli/codanna/issues/142), a user report open when we read it, says `codanna index .` in a Git repository without its own setup can pick up a settings file from your home folder and scan it. Run `codanna init` in the project first.',
          'Platforms: Apple Silicon Macs and Linux; the README calls Windows support experimental. Version 0.17.0 is the last release for Intel Macs.',
          'Linux: building with cargo needs glibc 2.38 or newer and libstdc++ from GCC 13 or newer.',
          'When an alternative fits better: if you only want to hand a model your repository as one file, a packer is simpler than an index.',
        ],
        note: 'What this page adds to the project page: the server login behaviour, the open scan report and the platform limits in one place.',
      },
      overview: {
        id: 'what-is-codanna',
        title: 'What Is Codanna?',
        content: [
          '**Codanna parses your source code into symbols and relationships, then lets an agent query them.** It can say where a function is called, what would be affected by a change and which code matches a description in plain words.',
          'The README lists Rust, Python, JavaScript, TypeScript, Java, Kotlin, Go, PHP, C, C++, C#, Clojure, Lua, Swift and GDScript, and names Claude Code, Cursor, Windsurf, Codex and Gemini as clients.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Codanna installs with one command and no desktop installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS, Linux, WSL',
            'How to get it': 'Install script from the [README](https://github.com/bartolli/codanna#quick-start)',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew install codanna`',
          },
          {
            Option: 'Binaries',
            'How to get it': '[GitHub releases](https://github.com/bartolli/codanna/releases): macOS arm64, Linux x64, Windows x64',
          },
          {
            Option: 'Website',
            'How to get it': '[docs.codanna.sh](https://docs.codanna.sh)',
          },
          {
            Option: 'Licence',
            'How to get it': '[Apache-2.0](https://github.com/bartolli/codanna/blob/main/LICENSE), free',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'We found none for the tool in the repository',
          },
        ],
        note: 'A terminal is needed. After installing, run codanna init and then codanna index on your source folder.',
      },
      features: {
        id: 'key-features',
        title: 'What the Documentation Lists',
        content: [
          '**These points come from the README; none has been tested.**',
        ],
        items: [
          '**Search by meaning.** Natural-language queries over code and Markdown documents.',
          '**Call graph and impact.** Callers, callees and what a change would touch.',
          '**Context in one call.** semantic_search_with_context returns matches with their signatures and relationships.',
          '**Live index.** serve --watch updates the index when files change.',
          '**Claude Code plugin.** Two skills that draw views of the indexed code.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Repomix](/power-local-llm/repomix-review)',
            Platforms: 'Mac, Windows, Linux, web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Packs a repository into one file instead of keeping an index',
          },
          {
            App: '[CocoIndex](/power-local-llm/cocoindex-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Apache-2.0 core, paid edition',
            'Key difference': 'A Python framework for building your own indexing pipeline',
          },
        ],
        note: 'Check each project’s own page for current terms; none was tested against Codanna.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I search comments written in another language?',
            a: 'The default model is English-only. The [settings template](https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs) also offers multilingual models such as MultilingualE5Small under [semantic_search].',
          },
          {
            q: 'Do I need to rebuild the index after an upgrade?',
            a: 'From 0.16.0 or earlier, yes: the changelog says those indexes are refused until you run codanna index again.',
          },
          {
            q: 'Does Codanna need a GPU?',
            a: 'The changelog for 0.18.0 says embedding sessions request the CPU, so a graphics card is not listed as a requirement.',
          },
          {
            q: 'Which models does Codanna itself run?',
            a: 'Only an embedding model for search. The language model that writes code belongs to the agent you connect.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Codanna is an active, permissively licensed way to give a coding agent a local map of a codebase. Use it over stdio or the command line; treat the server modes as unprotected until the project replaces the placeholder login. Intel Mac users are limited to an older release.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Codanna README](https://github.com/bartolli/codanna) — features, install options, requirements.',
          '[Changelog](https://github.com/bartolli/codanna/blob/main/CHANGELOG.md) — version 0.18.0 and platform changes.',
          '[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) and [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) — server login behaviour.',
          '[Issue 142](https://github.com/bartolli/codanna/issues/142) — user report on the home-folder scan.',
          '[Documentation site](https://docs.codanna.sh) — official website.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Repomix Review](/power-local-llm/repomix-review) — one-file repository packer.',
          '[CocoIndex Review](/power-local-llm/cocoindex-review) — incremental indexing framework.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Codanna Server Mode: Check the Login Before Sharing',
      description: 'Codanna indexes code locally for AI agents. In v0.18.0, --http uses a fixed placeholder token and --https asks for none. Limits and install.',
      url: 'https://www.promptquorum.com/power-local-llm/codanna-review',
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
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers evaluating a local code intelligence server for AI coding agents',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Codanna',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Code search',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/codanna-review',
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
          name: 'Codanna Review',
          item: 'https://www.promptquorum.com/power-local-llm/codanna-review',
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
    theme: 'Coding Assistants',
    title: 'Codanna-Servermodus: Login prüfen, bevor Sie ihn teilen',
    seoTitle: 'Codanna-Servermodus: Login prüfen, bevor Sie ihn teilen',
    intro: 'Codanna ist ein kostenloses Werkzeug unter Apache-2.0, das Ihren Code auf dem eigenen Rechner indexiert und die Fragen eines KI-Coding-Agenten dazu über das Model Context Protocol (MCP) oder die Kommandozeile beantwortet. Diese Rezension stützt sich auf das [GitHub-Repository](https://github.com/bartolli/codanna) und die [Dokumentationsseite](https://docs.codanna.sh), gelesen am 25. Dezember 2026; PromptQuorum hat Codanna weder installiert noch getestet.',
    metaDescription: 'Codanna indexiert Code lokal für KI-Agenten. In v0.18.0 nutzt --http ein festes Platzhalter-Token, --https verlangt keines. Grenzen, Installation.',
    twitterDescription: 'Codanna gibt Coding-Agenten einen lokalen Code-Index. Prüfen Sie den Login im Servermodus, bevor Sie ihn ins Netz stellen.',
    audience: 'Entwickler, die einem Coding-Agenten Symbolsuche und Aufrufgraphen aus einem lokalen Index geben möchten und vorher die Grenzen kennen wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Codanna Rezension',
    targetKeywords: [
      'codanna rezension',
      'codanna mcp',
      'codanna installieren',
      'lokale ki code analyse',
      'semantische codesuche mcp',
      'codanna github',
      'codanna alternative',
    ],
    current_models_mentioned: [
      'AllMiniLML6V2',
      'MultilingualE5Small',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Codanna ist ein lokaler Server für Codesuche und Aufrufgraphen für KI-Coding-Agenten, in Rust geschrieben und für 15 Sprachen ausgelegt.** **Lassen Sie den HTTP- und HTTPS-Servermodus auf Ihrem eigenen Rechner: Der Quellcode von Version 0.18.0 zeigt nur einen Platzhalter-Login oder gar keinen.**',
    quickAnswerTop: {
      de: {
        question: 'Sendet Codanna meinen Code in die Cloud?',
        answer: 'Laut README standardmäßig nicht: Der Index liegt im Ordner .codanna, und das Embedding-Modell läuft nach einmaligem Download lokal. Der angeschlossene Coding-Agent ist eine eigene Frage, denn die Antworten von Codanna gehen an sein Modell, das ein Cloud-Dienst sein kann.',
        bullets: [
          'Das Embedding-Modell ist etwa 150 MB groß und wird beim ersten Start geladen.',
          'Ein externer, OpenAI-kompatibler Embedding-Dienst muss bewusst aktiviert werden.',
          'Das Standardmodell für Embeddings versteht nur englische Texte.',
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
        label: 'Bevor Sie Codanna installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Codanna?',
        anchor: 'what-is-codanna',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die Dokumentation nennt',
        anchor: 'key-features',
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
            text: 'Codanna erstellt eine durchsuchbare Karte Ihrer Funktionen und ihrer Aufrufer, sodass ein Coding-Agent eine Frage stellt, statt viele Dateien zu lesen.',
          },
          {
            type: 'plain-terms',
            text: 'Es läuft auf Ihrem Computer, lässt sich in Werkzeuge wie Claude Code oder Cursor einbinden und kostet nichts.',
          },
        ],
        items: [
          'Version 0.18.0 vom 22. November 2026 ist die neueste Aktualisierung des Projekts, die wir gefunden haben.',
          'Maintainer: Angel Bartolli; Codelizenz: Apache-2.0.',
          'Zwei Nutzungsarten: dauerhafter MCP-Server oder einzelne Aufrufe auf der Kommandozeile.',
          'Weder Preis noch Bezahltarif oder Konto sind angegeben.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind das Repository, Quelldateien und Versionshinweise, gelesen am 25. Dezember 2026. PromptQuorum hat Codanna nicht installiert, ausgeführt oder vermessen; dies ist kein Sicherheitsaudit.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Codanna installieren',
        content: '**Entscheiden Sie vor der Installation, wie Sie verbinden: Der Standardmodus stdio öffnet keinen Netzwerkport, die Servermodi schon.**',
        items: [
          'Login: Laut [http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) akzeptiert der Modus --http ein einziges, fest im Code stehendes Token. In [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) prüft der MCP-Endpunkt gar kein Token. Die README erwähnt das nicht. Voreingestellt ist die Adresse 127.0.0.1; ändern Sie sie in einem gemeinsamen Netz nicht ohne eigene Zugriffskontrolle davor.',
          'Scan des Home-Ordners: [Issue 142](https://github.com/bartolli/codanna/issues/142), eine beim Lesen offene Nutzermeldung, beschreibt, dass `codanna index .` in einem Git-Repository ohne eigene Einrichtung eine Einstellungsdatei aus dem Home-Ordner übernehmen und diesen scannen kann. Führen Sie zuerst `codanna init` im Projekt aus.',
          'Plattformen: Macs mit Apple Silicon und Linux; die Windows-Unterstützung nennt die README experimentell. Version 0.17.0 ist die letzte für Intel-Macs.',
          'Linux: Der Bau mit cargo verlangt glibc ab 2.38 und libstdc++ aus GCC 13 oder neuer.',
          'Wann eine Alternative besser passt: Wenn Sie einem Modell nur das Repository als eine Datei geben wollen, ist ein Packer einfacher als ein Index.',
        ],
        note: 'Was diese Seite zur Projektseite ergänzt: Login-Verhalten der Server, die offene Scan-Meldung und die Plattformgrenzen an einer Stelle.',
      },
      overview: {
        id: 'what-is-codanna',
        title: 'Was ist Codanna?',
        content: [
          '**Codanna zerlegt Ihren Quellcode in Symbole und Beziehungen und lässt einen Agenten sie abfragen.** Es kann zeigen, wo eine Funktion aufgerufen wird, was eine Änderung betreffen würde und welcher Code zu einer Beschreibung in Alltagssprache passt.',
          'Die README nennt Rust, Python, JavaScript, TypeScript, Java, Kotlin, Go, PHP, C, C++, C#, Clojure, Lua, Swift und GDScript sowie Claude Code, Cursor, Windsurf, Codex und Gemini als Clients.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Codanna wird mit einem Befehl installiert; einen Desktop-Installer gibt es nicht.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'macOS, Linux, WSL',
            'So erhalten Sie es': 'Installationsskript aus der [README](https://github.com/bartolli/codanna#quick-start)',
          },
          {
            Option: 'Homebrew',
            'So erhalten Sie es': '`brew install codanna`',
          },
          {
            Option: 'Binärdateien',
            'So erhalten Sie es': '[GitHub-Releases](https://github.com/bartolli/codanna/releases): macOS arm64, Linux x64, Windows x64',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[docs.codanna.sh](https://docs.codanna.sh)',
          },
          {
            Option: 'Lizenz',
            'So erhalten Sie es': '[Apache-2.0](https://github.com/bartolli/codanna/blob/main/LICENSE), kostenlos',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': 'Im Repository haben wir keine für das Werkzeug gefunden',
          },
        ],
        note: 'Ein Terminal ist nötig. Nach der Installation führen Sie codanna init und dann codanna index auf Ihrem Quellordner aus.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Dokumentation nennt',
        content: [
          '**Diese Punkte stammen aus der README; keiner wurde getestet.**',
        ],
        items: [
          '**Suche nach Bedeutung.** Fragen in natürlicher Sprache zu Code und Markdown-Dokumenten.',
          '**Aufrufgraph und Auswirkungen.** Aufrufer, Aufgerufene und was eine Änderung berührt.',
          '**Kontext in einem Aufruf.** semantic_search_with_context liefert Treffer samt Signaturen und Beziehungen.',
          '**Laufend aktueller Index.** serve --watch aktualisiert den Index bei Dateiänderungen.',
          '**Claude-Code-Plugin.** Zwei Skills, die Ansichten des indexierten Codes zeichnen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Repomix](/de/power-local-llm/repomix-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Packt ein Repository in eine Datei statt einen Index zu pflegen',
          },
          {
            App: '[CocoIndex](/de/power-local-llm/cocoindex-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kern Apache-2.0, Bezahlversion',
            'Wichtigster Unterschied': 'Python-Framework für eigene Indexierungs-Pipelines',
          },
        ],
        note: 'Aktuelle Bedingungen auf der jeweiligen Projektseite prüfen; keines wurde gegen Codanna getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ich deutsche Kommentare durchsuchen?',
            a: 'Das Standardmodell ist nur für Englisch. Die [Einstellungsvorlage](https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs) bietet unter [semantic_search] auch mehrsprachige Modelle wie MultilingualE5Small an.',
          },
          {
            q: 'Muss ich den Index nach einem Update neu bauen?',
            a: 'Von 0.16.0 oder älter ja: Laut Changelog werden solche Indizes abgelehnt, bis Sie codanna index erneut ausführen.',
          },
          {
            q: 'Braucht Codanna eine GPU?',
            a: 'Laut Changelog zu 0.18.0 fordern die Embedding-Sitzungen die CPU an; eine Grafikkarte wird nicht als Voraussetzung genannt.',
          },
          {
            q: 'Welche Modelle führt Codanna selbst aus?',
            a: 'Nur ein Embedding-Modell für die Suche. Das Sprachmodell, das Code schreibt, gehört zum angeschlossenen Agenten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Codanna ist ein aktiv gepflegter, freizügig lizenzierter Weg, einem Coding-Agenten eine lokale Karte der Codebasis zu geben. Nutzen Sie es über stdio oder die Kommandozeile und behandeln Sie die Servermodi als ungeschützt, bis das Projekt den Platzhalter-Login ersetzt. Intel-Macs bleiben auf einer älteren Version.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Codanna-README](https://github.com/bartolli/codanna) — Funktionen, Installation, Voraussetzungen.',
          '[Changelog](https://github.com/bartolli/codanna/blob/main/CHANGELOG.md) — Version 0.18.0 und Plattformänderungen.',
          '[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) und [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) — Login-Verhalten der Server.',
          '[Issue 142](https://github.com/bartolli/codanna/issues/142) — Nutzermeldung zum Scan des Home-Ordners.',
          '[Dokumentationsseite](https://docs.codanna.sh) — offizielle Website.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Repomix-Rezension](/de/power-local-llm/repomix-review) — Repository-Packer für eine einzige Datei.',
          '[CocoIndex-Rezension](/de/power-local-llm/cocoindex-review) — Framework für inkrementelle Indexierung.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Coding Assistants',
    title: 'Codanna en modo servidor: revisa el acceso antes',
    seoTitle: 'Codanna en modo servidor: revisa el acceso antes',
    intro: 'Codanna es una herramienta gratuita con licencia Apache-2.0 que indexa tu código en tu propio equipo y responde las preguntas de un agente de programación con IA mediante el Model Context Protocol (MCP) o la línea de comandos. Esta reseña se basa en el [repositorio de GitHub](https://github.com/bartolli/codanna) y en el [sitio de documentación](https://docs.codanna.sh), consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Codanna.',
    metaDescription: 'Codanna indexa código en local para agentes de IA. En la v0.18.0, --http usa un token fijo de relleno y --https no pide ninguno. Instalación.',
    twitterDescription: 'Codanna da a los agentes un índice de código local. Revisa el acceso del modo servidor antes de abrirlo a la red.',
    audience: 'Desarrolladores que quieren dar a un agente búsqueda de símbolos y grafos de llamadas desde un índice local y conocer antes sus límites.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Codanna',
    targetKeywords: [
      'codanna reseña',
      'codanna mcp',
      'instalar codanna',
      'ia local para código',
      'búsqueda semántica de código mcp',
      'codanna github',
      'alternativa a codanna',
    ],
    current_models_mentioned: [
      'AllMiniLML6V2',
      'MultilingualE5Small',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Codanna es un servidor local de búsqueda de código y grafos de llamadas para agentes de programación, escrito en Rust y para 15 lenguajes.** **Deja sus modos de servidor HTTP y HTTPS en tu propio equipo: el código fuente de la versión 0.18.0 muestra un acceso de relleno o ninguno.**',
    quickAnswerTop: {
      es: {
        question: '¿Codanna envía mi código a la nube?',
        answer: 'Según el README, no de forma predeterminada: el índice se queda en la carpeta .codanna y el modelo de embeddings funciona en local tras una descarga. El agente que conectes es otra cosa, porque las respuestas de Codanna pasan a su modelo, que puede ser un servicio en la nube.',
        bullets: [
          'El modelo de embeddings ocupa unos 150 MB y se descarga en el primer uso.',
          'Un servicio remoto de embeddings compatible con OpenAI hay que activarlo expresamente.',
          'El modelo de embeddings predeterminado solo sirve para texto en inglés.',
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
        label: 'Antes de instalar Codanna',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Codanna?',
        anchor: 'what-is-codanna',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Lo que recoge la documentación',
        anchor: 'key-features',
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
            text: 'Codanna crea un mapa consultable de tus funciones y de quién las llama, para que el agente haga una pregunta en vez de leer muchos archivos.',
          },
          {
            type: 'plain-terms',
            text: 'Funciona en tu ordenador, se conecta a herramientas como Claude Code o Cursor y no cuesta nada.',
          },
        ],
        items: [
          'La versión 0.18.0, del 22 de noviembre de 2026, es la última actualización del proyecto que encontramos.',
          'Responsable: Angel Bartolli; licencia del código: Apache-2.0.',
          'Dos formas de uso: servidor MCP permanente o llamadas sueltas desde la terminal.',
          'No figuran precio, plan de pago ni cuenta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basada en el repositorio, sus fuentes y notas de versión, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Codanna, y esto no es una auditoría de seguridad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Codanna',
        content: '**Decide cómo vas a conectarte antes de instalar: el modo stdio predeterminado no abre puertos de red; los modos servidor sí.**',
        items: [
          'Acceso: según [http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs), el modo --http acepta un único token fijo escrito en el código. En [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs), el punto de acceso MCP no comprueba ningún token. El README no lo menciona. La dirección predeterminada es 127.0.0.1; no la cambies en una red compartida sin tu propio control de acceso delante.',
          'Análisis de la carpeta personal: la [incidencia 142](https://github.com/bartolli/codanna/issues/142), un informe de usuario abierto al consultarla, indica que `codanna index .` en un repositorio Git sin configuración propia puede tomar un archivo de ajustes de tu carpeta personal y recorrerla. Ejecuta antes `codanna init` en el proyecto.',
          'Plataformas: Mac con Apple Silicon y Linux; el README califica Windows como experimental. La 0.17.0 es la última versión para Mac con Intel.',
          'Linux: compilar con cargo requiere glibc 2.38 o posterior y libstdc++ de GCC 13 o posterior.',
          'Cuándo conviene otra opción: si solo quieres entregar a un modelo el repositorio en un archivo, un empaquetador es más sencillo que un índice.',
        ],
        note: 'Lo que añade esta página frente a la del proyecto: el acceso del modo servidor, el informe abierto y los límites de plataforma juntos.',
      },
      overview: {
        id: 'what-is-codanna',
        title: '¿Qué es Codanna?',
        content: [
          '**Codanna convierte tu código fuente en símbolos y relaciones y permite que un agente los consulte.** Puede indicar dónde se llama una función, a qué afectaría un cambio y qué código encaja con una descripción en lenguaje corriente.',
          'El README cita Rust, Python, JavaScript, TypeScript, Java, Kotlin, Go, PHP, C, C++, C#, Clojure, Lua, Swift y GDScript, y como clientes Claude Code, Cursor, Windsurf, Codex y Gemini.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Codanna se instala con un comando; no hay instalador de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'macOS, Linux, WSL',
            'Cómo obtenerlo': 'Script de instalación del [README](https://github.com/bartolli/codanna#quick-start)',
          },
          {
            'Opción': 'Homebrew',
            'Cómo obtenerlo': '`brew install codanna`',
          },
          {
            'Opción': 'Binarios',
            'Cómo obtenerlo': '[Publicaciones en GitHub](https://github.com/bartolli/codanna/releases): macOS arm64, Linux x64, Windows x64',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[docs.codanna.sh](https://docs.codanna.sh)',
          },
          {
            'Opción': 'Licencia',
            'Cómo obtenerlo': '[Apache-2.0](https://github.com/bartolli/codanna/blob/main/LICENSE), gratis',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': 'No encontramos ninguna de la herramienta en el repositorio',
          },
        ],
        note: 'Se necesita una terminal. Tras instalar, ejecuta codanna init y después codanna index sobre tu carpeta de código.',
      },
      features: {
        id: 'key-features',
        title: 'Lo que recoge la documentación',
        content: [
          '**Estos puntos salen del README; ninguno se ha probado.**',
        ],
        items: [
          '**Búsqueda por significado.** Consultas en lenguaje natural sobre código y documentos Markdown.',
          '**Grafo de llamadas e impacto.** Quién llama, a quién llama y qué tocaría un cambio.',
          '**Contexto en una llamada.** semantic_search_with_context devuelve coincidencias con sus firmas y relaciones.',
          '**Índice al día.** serve --watch lo actualiza cuando cambian los archivos.',
          '**Plugin para Claude Code.** Dos skills que dibujan vistas del código indexado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Repomix](/es/power-local-llm/repomix-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Empaqueta el repositorio en un archivo sin mantener un índice',
          },
          {
            App: '[CocoIndex](/es/power-local-llm/cocoindex-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Núcleo Apache-2.0, edición de pago',
            'Diferencia principal': 'Framework de Python para crear tu propio flujo de indexado',
          },
        ],
        note: 'Comprueba las condiciones actuales en cada proyecto; ninguno se probó frente a Codanna.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo buscar en comentarios escritos en español?',
            a: 'El modelo predeterminado es solo para inglés. La [plantilla de ajustes](https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs) ofrece también modelos multilingües como MultilingualE5Small en [semantic_search].',
          },
          {
            q: '¿Tengo que rehacer el índice al actualizar?',
            a: 'Desde la 0.16.0 o anterior, sí: según el registro de cambios, esos índices se rechazan hasta que ejecutes codanna index de nuevo.',
          },
          {
            q: '¿Codanna necesita GPU?',
            a: 'El registro de cambios de la 0.18.0 dice que las sesiones de embeddings piden la CPU; no se indica ninguna tarjeta gráfica como requisito.',
          },
          {
            q: '¿Qué modelos ejecuta Codanna?',
            a: 'Solo un modelo de embeddings para la búsqueda. El modelo que escribe código pertenece al agente que conectes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Codanna es una forma activa y de licencia permisiva de dar a un agente un mapa local del código. Úsalo por stdio o desde la terminal y considera desprotegidos los modos de servidor mientras el proyecto no sustituya el acceso de relleno. En Mac con Intel solo queda una versión anterior.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README de Codanna](https://github.com/bartolli/codanna) — funciones, instalación y requisitos.',
          '[Registro de cambios](https://github.com/bartolli/codanna/blob/main/CHANGELOG.md) — versión 0.18.0 y cambios de plataforma.',
          '[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) y [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) — acceso en modo servidor.',
          '[Incidencia 142](https://github.com/bartolli/codanna/issues/142) — informe de usuario sobre la carpeta personal.',
          '[Sitio de documentación](https://docs.codanna.sh) — web oficial.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Repomix](/es/power-local-llm/repomix-review) — empaquetador de repositorios en un archivo.',
          '[Reseña de CocoIndex](/es/power-local-llm/cocoindex-review) — framework de indexado incremental.',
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
    theme: 'Coding Assistants',
    title: 'Codanna en mode serveur : vérifiez l’accès avant',
    seoTitle: 'Codanna en mode serveur : vérifiez l’accès avant',
    intro: 'Codanna est un outil gratuit sous licence Apache-2.0 qui indexe votre code sur votre machine et répond aux questions d’un agent de code IA via le Model Context Protocol (MCP) ou la ligne de commande. Ce test s’appuie sur le [dépôt GitHub](https://github.com/bartolli/codanna) et le [site de documentation](https://docs.codanna.sh), consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Codanna.',
    metaDescription: 'Codanna indexe le code en local pour les agents IA. En v0.18.0, --http utilise un jeton fixe factice et --https n’en demande aucun. Installation.',
    twitterDescription: 'Codanna donne aux agents un index de code local. Vérifiez l’accès du mode serveur avant de l’ouvrir au réseau.',
    audience: 'Développeurs qui veulent offrir à un agent la recherche de symboles et les graphes d’appels depuis un index local, en connaissant d’abord les limites.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test de Codanna',
    targetKeywords: [
      'codanna avis',
      'codanna mcp',
      'installer codanna',
      'ia locale pour le code',
      'recherche sémantique de code mcp',
      'codanna github',
      'alternative codanna',
    ],
    current_models_mentioned: [
      'AllMiniLML6V2',
      'MultilingualE5Small',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Codanna est un serveur local de recherche de code et de graphes d’appels pour agents de code, écrit en Rust et couvrant 15 langages.** **Gardez ses modes serveur HTTP et HTTPS sur votre machine : le code source de la version 0.18.0 y montre un accès factice ou absent.**',
    quickAnswerTop: {
      fr: {
        question: 'Codanna envoie-t-il mon code dans le cloud ?',
        answer: 'Pas par défaut, d’après le README : l’index reste dans un dossier .codanna et le modèle d’embeddings tourne en local après un téléchargement. L’agent connecté est une autre affaire, car les réponses de Codanna vont à son modèle, qui peut être un service en ligne.',
        bullets: [
          'Le modèle d’embeddings pèse environ 150 Mo et se télécharge au premier usage.',
          'Un service d’embeddings distant compatible OpenAI doit être activé volontairement.',
          'Le modèle d’embeddings par défaut ne traite que l’anglais.',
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
        label: 'Avant d’installer Codanna',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Codanna ?',
        anchor: 'what-is-codanna',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que cite la documentation',
        anchor: 'key-features',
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
            text: 'Codanna dresse une carte interrogeable de vos fonctions et de leurs appelants, pour que l’agent pose une question au lieu de lire de nombreux fichiers.',
          },
          {
            type: 'plain-terms',
            text: 'Il tourne sur votre ordinateur, se branche sur des outils comme Claude Code ou Cursor et ne coûte rien.',
          },
        ],
        items: [
          'La version 0.18.0 du 22 novembre 2026 est la dernière mise à jour du projet que nous ayons trouvée.',
          'Mainteneur : Angel Bartolli ; licence du code : Apache-2.0.',
          'Deux usages : serveur MCP permanent ou appels ponctuels en ligne de commande.',
          'Aucun prix, offre payante ni compte n’est mentionné.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le dépôt, ses sources et les notes de version, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Codanna, et ceci n’est pas un audit de sécurité.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Codanna',
        content: '**Choisissez le mode de connexion avant d’installer : le mode stdio par défaut n’ouvre aucun port réseau, les modes serveur oui.**',
        items: [
          'Accès : d’après [http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs), le mode --http accepte un seul jeton fixe écrit dans le code. Dans [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs), le point d’accès MCP ne vérifie aucun jeton. Le README n’en parle pas. L’adresse par défaut est 127.0.0.1 ; ne la changez pas sur un réseau partagé sans votre propre contrôle d’accès devant.',
          'Analyse du dossier personnel : le [ticket 142](https://github.com/bartolli/codanna/issues/142), signalement d’un utilisateur ouvert lors de notre lecture, indique que `codanna index .` dans un dépôt Git sans configuration propre peut reprendre un fichier de réglages de votre dossier personnel et le parcourir. Lancez d’abord `codanna init` dans le projet.',
          'Plateformes : Mac Apple Silicon et Linux ; le README juge la prise en charge de Windows expérimentale. La 0.17.0 est la dernière version pour les Mac Intel.',
          'Linux : la compilation avec cargo exige glibc 2.38 ou plus et libstdc++ de GCC 13 ou plus.',
          'Quand préférer une autre solution : pour remettre simplement le dépôt à un modèle en un fichier, un empaqueteur est plus simple qu’un index.',
        ],
        note: 'Ce que cette page ajoute à celle du projet : l’accès en mode serveur, le signalement ouvert et les limites de plateforme réunis.',
      },
      overview: {
        id: 'what-is-codanna',
        title: 'Qu’est-ce que Codanna ?',
        content: [
          '**Codanna découpe votre code source en symboles et relations que l’agent peut interroger.** Il indique où une fonction est appelée, ce qu’un changement toucherait et quel code correspond à une description en langage courant.',
          'Le README cite Rust, Python, JavaScript, TypeScript, Java, Kotlin, Go, PHP, C, C++, C#, Clojure, Lua, Swift et GDScript, et comme clients Claude Code, Cursor, Windsurf, Codex et Gemini.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Codanna s’installe avec une commande ; il n’y a pas d’installateur de bureau.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'macOS, Linux, WSL',
            'Comment l’obtenir': 'Script d’installation du [README](https://github.com/bartolli/codanna#quick-start)',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew install codanna`',
          },
          {
            Option: 'Binaires',
            'Comment l’obtenir': '[Versions sur GitHub](https://github.com/bartolli/codanna/releases) : macOS arm64, Linux x64, Windows x64',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[docs.codanna.sh](https://docs.codanna.sh)',
          },
          {
            Option: 'Licence',
            'Comment l’obtenir': '[Apache-2.0](https://github.com/bartolli/codanna/blob/main/LICENSE), gratuit',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucune trouvée pour l’outil dans le dépôt',
          },
        ],
        note: 'Un terminal est nécessaire. Après l’installation, lancez codanna init puis codanna index sur votre dossier de code.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que cite la documentation',
        content: [
          '**Ces points viennent du README ; aucun n’a été testé.**',
        ],
        items: [
          '**Recherche par le sens.** Requêtes en langage naturel sur le code et les documents Markdown.',
          '**Graphe d’appels et impact.** Appelants, appelés et portée d’une modification.',
          '**Contexte en un appel.** semantic_search_with_context renvoie les résultats avec signatures et relations.',
          '**Index à jour.** serve --watch l’actualise quand les fichiers changent.',
          '**Plugin Claude Code.** Deux skills qui dessinent des vues du code indexé.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Repomix](/fr/power-local-llm/repomix-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Réunit le dépôt en un fichier sans tenir d’index',
          },
          {
            Application: '[CocoIndex](/fr/power-local-llm/cocoindex-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Cœur Apache-2.0, édition payante',
            'Différence principale': 'Framework Python pour bâtir votre chaîne d’indexation',
          },
        ],
        note: 'Vérifiez les conditions actuelles sur chaque projet ; aucun n’a été testé face à Codanna.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je chercher dans des commentaires en français ?',
            a: 'Le modèle par défaut est réservé à l’anglais. Le [modèle de réglages](https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs) propose aussi des modèles multilingues comme MultilingualE5Small sous [semantic_search].',
          },
          {
            q: 'Faut-il reconstruire l’index après une mise à jour ?',
            a: 'Depuis la 0.16.0 ou antérieure, oui : selon le journal des changements, ces index sont refusés tant que vous n’avez pas relancé codanna index.',
          },
          {
            q: 'Codanna a-t-il besoin d’un GPU ?',
            a: 'Le journal de la 0.18.0 indique que les sessions d’embeddings demandent le processeur ; aucune carte graphique n’est citée comme prérequis.',
          },
          {
            q: 'Quels modèles Codanna exécute-t-il ?',
            a: 'Uniquement un modèle d’embeddings pour la recherche. Le modèle qui écrit le code appartient à l’agent connecté.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Codanna est un moyen actif et sous licence permissive de fournir à un agent une carte locale du code. Utilisez-le en stdio ou en ligne de commande et considérez les modes serveur comme non protégés tant que l’accès factice n’est pas remplacé. Sur Mac Intel, il faut rester sur une ancienne version.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README de Codanna](https://github.com/bartolli/codanna) — fonctions, installation, prérequis.',
          '[Journal des changements](https://github.com/bartolli/codanna/blob/main/CHANGELOG.md) — version 0.18.0 et plateformes.',
          '[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) et [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) — accès en mode serveur.',
          '[Ticket 142](https://github.com/bartolli/codanna/issues/142) — signalement sur le dossier personnel.',
          '[Site de documentation](https://docs.codanna.sh) — site officiel.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de Repomix](/fr/power-local-llm/repomix-review) — un dépôt entier dans un seul fichier.',
          '[Test de CocoIndex](/fr/power-local-llm/cocoindex-review) — framework d’indexation incrémentale.',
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
    theme: 'Coding Assistants',
    title: 'Codannaのサーバーモード公開前に認証を確認',
    seoTitle: 'Codannaのサーバーモード公開前に認証を確認',
    intro: 'Codannaは、手元のパソコンでコードを索引化し、AIコーディングエージェントからの質問にModel Context Protocol（MCP）またはコマンドラインで答える、Apache-2.0の無料ツールです。本レビューは[GitHubリポジトリ](https://github.com/bartolli/codanna)と[ドキュメントサイト](https://docs.codanna.sh)を2026年12月25日に確認してまとめました。PromptQuorumはCodannaをインストール・テストしていません。',
    metaDescription: 'CodannaはAIエージェント向けにコードをローカルで索引化します。v0.18.0では--httpは固定の仮トークン、--httpsは認証なしです。制限と導入方法も整理。',
    twitterDescription: 'Codannaはコーディングエージェントにローカルのコード索引を提供します。サーバーを公開する前に認証を確認してください。',
    audience: 'ローカル索引のシンボル検索と呼び出しグラフをエージェントに使わせたい開発者で、事前に制限を把握したい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Codanna レビュー',
    targetKeywords: [
      'codanna レビュー',
      'codanna mcp',
      'codanna インストール',
      'ローカルAI コード解析',
      'セマンティックコード検索 mcp',
      'codanna github',
      'codanna 代替',
    ],
    current_models_mentioned: [
      'AllMiniLML6V2',
      'MultilingualE5Small',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Codannaは、AIコーディングエージェント向けのローカルなコード検索・呼び出しグラフサーバーで、Rust製、15言語に対応します。** **HTTPとHTTPSのサーバーモードは自分のパソコン内で使ってください。バージョン0.18.0のソースコードでは、認証が仮のもの、または存在しません。**',
    quickAnswerTop: {
      ja: {
        question: 'Codannaはコードをクラウドに送りますか？',
        answer: 'READMEによると、初期設定では送りません。索引は.codannaフォルダーに置かれ、埋め込みモデルは一度ダウンロードすればローカルで動きます。ただし接続するエージェントは別の話で、Codannaの回答はそのモデルに渡り、クラウドサービスである場合があります。',
        bullets: [
          '埋め込みモデルは約150MBで、初回利用時にダウンロードされます。',
          'OpenAI互換の外部埋め込みサービスは、明示的に有効にした場合のみ使われます。',
          '初期設定の埋め込みモデルは英語専用です。',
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
        label: 'Codannaをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Codannaとは',
        anchor: 'what-is-codanna',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ドキュメントに記載の機能',
        anchor: 'key-features',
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
            text: 'Codannaは関数とその呼び出し元の地図を作り、エージェントが多数のファイルを読む代わりに一度の質問で済むようにします。',
          },
          {
            type: 'plain-terms',
            text: '自分のパソコンで動き、Claude CodeやCursorなどに接続でき、無料です。',
          },
        ],
        items: [
          '確認できた最新の更新は、2026年11月22日公開のバージョン0.18.0です。',
          'メンテナーはAngel Bartolli氏、コードのライセンスはApache-2.0です。',
          '常駐のMCPサーバーか、単発のコマンド呼び出しの2通りで使えます。',
          '料金、有料プラン、アカウントの記載はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'リポジトリ、ソースファイル、リリースノートを2026年12月25日に確認した内容です。PromptQuorumはCodannaのインストール・実行・計測をしておらず、セキュリティ監査でもありません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Codannaをインストールする前に',
        content: '**導入前に接続方法を決めてください。初期設定のstdioはネットワークポートを開きませんが、サーバーモードは開きます。**',
        items: [
          '認証：[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs)では、--httpはコードに書かれた固定のトークン1つだけを受け付けます。[https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs)のMCPエンドポイントはトークンを確認しません。READMEにこの点の記載はありません。初期のアドレスは127.0.0.1なので、共有ネットワークでは独自のアクセス制御なしに変更しないでください。',
          'ホームフォルダーの走査：[Issue 142](https://github.com/bartolli/codanna/issues/142)は確認時点で未解決の利用者報告で、独自の設定がないGitリポジトリで`codanna index .`を実行すると、ホームの設定ファイルを読み込んで走査することがあるとしています。先にプロジェクトで`codanna init`を実行してください。',
          '対応環境：Apple Silicon搭載MacとLinuxです。Windows対応はREADMEで実験的とされています。Intel Mac向けは0.17.0が最後です。',
          'Linux：cargoでのビルドにはglibc 2.38以降と、GCC 13以降のlibstdc++が必要です。',
          '別の手段が向く場合：リポジトリを1ファイルにしてモデルに渡すだけなら、索引よりパッカーが簡単です。',
        ],
        note: '公式ページに加えて、サーバーの認証、未解決の報告、対応環境の制限をまとめています。',
      },
      overview: {
        id: 'what-is-codanna',
        title: 'Codannaとは',
        content: [
          '**Codannaはソースコードをシンボルと関係に分解し、エージェントが問い合わせられるようにします。** 関数の呼び出し元、変更の影響範囲、自然な言葉の説明に合うコードを示せます。',
          'READMEはRust、Python、JavaScript、TypeScript、Java、Kotlin、Go、PHP、C、C++、C#、Clojure、Lua、Swift、GDScriptを挙げ、クライアントとしてClaude Code、Cursor、Windsurf、Codex、Geminiを示しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Codannaはコマンド1つで導入でき、デスクトップ版インストーラーはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'macOS・Linux・WSL',
            '入手方法': '[README](https://github.com/bartolli/codanna#quick-start)のインストールスクリプト',
          },
          {
            '項目': 'Homebrew',
            '入手方法': '`brew install codanna`',
          },
          {
            '項目': 'バイナリ',
            '入手方法': '[GitHubリリース](https://github.com/bartolli/codanna/releases)：macOS arm64、Linux x64、Windows x64',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[docs.codanna.sh](https://docs.codanna.sh)',
          },
          {
            '項目': 'ライセンス',
            '入手方法': '[Apache-2.0](https://github.com/bartolli/codanna/blob/main/LICENSE)、無料',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': 'リポジトリ内にツールのポリシーは見つかりませんでした',
          },
        ],
        note: 'ターミナルが必要です。導入後、codanna initを実行し、ソースフォルダーに対してcodanna indexを実行します。',
      },
      features: {
        id: 'key-features',
        title: 'ドキュメントに記載の機能',
        content: [
          '**以下はREADMEの記載で、いずれもテストしていません。**',
        ],
        items: [
          '**意味で検索。** コードとMarkdown文書を自然な言葉で検索します。',
          '**呼び出しグラフと影響。** 呼び出し元・呼び出し先と、変更が及ぶ範囲を示します。',
          '**1回で文脈を取得。** semantic_search_with_contextは結果をシグネチャと関係付きで返します。',
          '**索引の自動更新。** serve --watchがファイル変更に合わせて更新します。',
          '**Claude Codeプラグイン。** 索引化したコードを図示する2つのスキルがあります。',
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
            'ツール': '[Repomix](/ja/power-local-llm/repomix-review)',
            '対応環境': 'Mac・Windows・Linux・Web',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '索引を持たず、リポジトリを1ファイルにまとめる',
          },
          {
            'ツール': '[CocoIndex](/ja/power-local-llm/cocoindex-review)',
            '対応環境': 'Mac・Windows・Linux',
            '価格／ライセンス': 'コアはApache-2.0、有料版あり',
            '主な違い': '独自の索引パイプラインを作るPythonフレームワーク',
          },
        ],
        note: '最新の条件は各プロジェクトで確認してください。Codannaとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '日本語のコメントは検索できますか？',
            a: '初期設定のモデルは英語専用です。[設定テンプレート](https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs)には、[semantic_search]で指定できるMultilingualE5Smallなどの多言語モデルも挙げられています。',
          },
          {
            q: 'アップデート後に索引の作り直しは必要ですか？',
            a: '0.16.0以前からの場合は必要です。変更履歴によると、codanna indexを再実行するまで古い索引は受け付けられません。',
          },
          {
            q: 'GPUは必要ですか？',
            a: '0.18.0の変更履歴では埋め込み処理がCPUを指定するとされ、グラフィックスカードは要件に挙げられていません。',
          },
          {
            q: 'Codanna自体が動かすモデルは何ですか？',
            a: '検索用の埋め込みモデルだけです。コードを書く言語モデルは接続するエージェント側のものです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Codannaは、コーディングエージェントにローカルのコード地図を与える、活発に更新される寛容なライセンスのツールです。stdioかコマンドラインで使い、仮の認証が置き換わるまでサーバーモードは保護されていないと考えてください。Intel Macは旧版にとどまります。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[CodannaのREADME](https://github.com/bartolli/codanna) — 機能、導入、要件。',
          '[変更履歴](https://github.com/bartolli/codanna/blob/main/CHANGELOG.md) — バージョン0.18.0と対応環境の変更。',
          '[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs)と[https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) — サーバーの認証の挙動。',
          '[Issue 142](https://github.com/bartolli/codanna/issues/142) — ホームフォルダー走査の利用者報告。',
          '[ドキュメントサイト](https://docs.codanna.sh) — 公式サイト。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Repomixレビュー](/ja/power-local-llm/repomix-review) — リポジトリを1ファイルにまとめるツール。',
          '[CocoIndexレビュー](/ja/power-local-llm/cocoindex-review) — 増分索引のフレームワーク。',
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
    theme: 'Coding Assistants',
    title: 'Codanna em modo servidor: confira o acesso antes',
    seoTitle: 'Codanna em modo servidor: confira o acesso antes',
    intro: 'O Codanna é uma ferramenta gratuita sob Apache-2.0 que indexa o código no seu próprio computador e responde às perguntas de um agente de programação com IA pelo Model Context Protocol (MCP) ou pela linha de comando. Esta análise se baseia no [repositório no GitHub](https://github.com/bartolli/codanna) e no [site de documentação](https://docs.codanna.sh), consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Codanna.',
    metaDescription: 'O Codanna indexa código localmente para agentes de IA. Na v0.18.0, --http usa um token fixo provisório e --https não exige nenhum. Instalação.',
    twitterDescription: 'O Codanna dá aos agentes um índice de código local. Confira o acesso do modo servidor antes de abri-lo na rede.',
    audience: 'Desenvolvedores que querem dar a um agente busca de símbolos e grafos de chamadas a partir de um índice local e conhecer os limites antes.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Codanna',
    targetKeywords: [
      'codanna análise',
      'codanna mcp',
      'instalar codanna',
      'ia local para código',
      'busca semântica de código mcp',
      'codanna github',
      'alternativa ao codanna',
    ],
    current_models_mentioned: [
      'AllMiniLML6V2',
      'MultilingualE5Small',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**O Codanna é um servidor local de busca de código e grafos de chamadas para agentes de programação, escrito em Rust e com 15 linguagens.** **Mantenha os modos de servidor HTTP e HTTPS no seu computador: o código-fonte da versão 0.18.0 mostra um acesso provisório ou nenhum.**',
    quickAnswerTop: {
      pt: {
        question: 'O Codanna envia meu código para a nuvem?',
        answer: 'Segundo o README, não por padrão: o índice fica na pasta .codanna e o modelo de embeddings roda localmente depois de um download. O agente conectado é outra história, pois as respostas do Codanna vão para o modelo dele, que pode ser um serviço na nuvem.',
        bullets: [
          'O modelo de embeddings tem cerca de 150 MB e é baixado no primeiro uso.',
          'Um serviço remoto de embeddings compatível com OpenAI precisa ser ativado de propósito.',
          'O modelo de embeddings padrão atende apenas texto em inglês.',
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
        label: 'Antes de instalar o Codanna',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Codanna?',
        anchor: 'what-is-codanna',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que a documentação lista',
        anchor: 'key-features',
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
            text: 'O Codanna monta um mapa consultável das suas funções e de quem as chama, para o agente fazer uma pergunta em vez de ler muitos arquivos.',
          },
          {
            type: 'plain-terms',
            text: 'Ele roda no seu computador, conecta-se a ferramentas como Claude Code ou Cursor e não custa nada.',
          },
        ],
        items: [
          'A versão 0.18.0, de 22 de novembro de 2026, é a atualização mais recente do projeto que encontramos.',
          'Mantenedor: Angel Bartolli; licença do código: Apache-2.0.',
          'Duas formas de uso: servidor MCP permanente ou chamadas avulsas no terminal.',
          'Não há preço, plano pago nem conta informados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no repositório, nos fontes e nas notas de versão, consultados em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Codanna, e isto não é uma auditoria de segurança.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Codanna',
        content: '**Decida como vai se conectar antes de instalar: o modo stdio padrão não abre porta de rede; os modos servidor abrem.**',
        items: [
          'Acesso: segundo o [http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs), o modo --http aceita um único token fixo escrito no código. No [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs), o endpoint MCP não confere token algum. O README não menciona isso. O endereço padrão é 127.0.0.1; não o mude em uma rede compartilhada sem seu próprio controle de acesso na frente.',
          'Varredura da pasta pessoal: a [issue 142](https://github.com/bartolli/codanna/issues/142), relato de usuário em aberto na consulta, diz que `codanna index .` em um repositório Git sem configuração própria pode pegar um arquivo de ajustes da sua pasta pessoal e varrê-la. Rode antes `codanna init` no projeto.',
          'Plataformas: Mac com Apple Silicon e Linux; o README chama o suporte a Windows de experimental. A 0.17.0 é a última versão para Mac com Intel.',
          'Linux: compilar com cargo exige glibc 2.38 ou superior e libstdc++ do GCC 13 ou superior.',
          'Quando outra opção serve melhor: para apenas entregar o repositório a um modelo em um arquivo, um empacotador é mais simples que um índice.',
        ],
        note: 'O que esta página acrescenta à do projeto: o acesso no modo servidor, o relato em aberto e os limites de plataforma juntos.',
      },
      overview: {
        id: 'what-is-codanna',
        title: 'O que é o Codanna?',
        content: [
          '**O Codanna transforma o código-fonte em símbolos e relações que o agente pode consultar.** Ele mostra onde uma função é chamada, o que uma mudança afetaria e qual código corresponde a uma descrição em linguagem comum.',
          'O README cita Rust, Python, JavaScript, TypeScript, Java, Kotlin, Go, PHP, C, C++, C#, Clojure, Lua, Swift e GDScript, e como clientes Claude Code, Cursor, Windsurf, Codex e Gemini.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Codanna é instalado com um comando; não há instalador de desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'macOS, Linux, WSL',
            'Como obter': 'Script de instalação do [README](https://github.com/bartolli/codanna#quick-start)',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': '`brew install codanna`',
          },
          {
            'Opção': 'Binários',
            'Como obter': '[Releases no GitHub](https://github.com/bartolli/codanna/releases): macOS arm64, Linux x64, Windows x64',
          },
          {
            'Opção': 'Site',
            'Como obter': '[docs.codanna.sh](https://docs.codanna.sh)',
          },
          {
            'Opção': 'Licença',
            'Como obter': '[Apache-2.0](https://github.com/bartolli/codanna/blob/main/LICENSE), grátis',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Não encontramos nenhuma da ferramenta no repositório',
          },
        ],
        note: 'É preciso um terminal. Depois de instalar, rode codanna init e em seguida codanna index na pasta do código.',
      },
      features: {
        id: 'key-features',
        title: 'O que a documentação lista',
        content: [
          '**Estes pontos vêm do README; nenhum foi testado.**',
        ],
        items: [
          '**Busca por significado.** Perguntas em linguagem natural sobre código e documentos Markdown.',
          '**Grafo de chamadas e impacto.** Quem chama, o que é chamado e o que uma mudança alcança.',
          '**Contexto em uma chamada.** semantic_search_with_context devolve resultados com assinaturas e relações.',
          '**Índice atualizado.** serve --watch atualiza quando os arquivos mudam.',
          '**Plugin para Claude Code.** Duas skills que desenham visões do código indexado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Repomix](/pt/power-local-llm/repomix-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Junta o repositório em um arquivo sem manter índice',
          },
          {
            App: '[CocoIndex](/pt/power-local-llm/cocoindex-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Núcleo Apache-2.0, edição paga',
            'Principal diferença': 'Framework Python para criar seu próprio fluxo de indexação',
          },
        ],
        note: 'Confira as condições atuais em cada projeto; nenhum foi testado contra o Codanna.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Dá para pesquisar comentários em português?',
            a: 'O modelo padrão é só para inglês. O [modelo de configuração](https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs) também oferece modelos multilíngues, como o MultilingualE5Small, em [semantic_search].',
          },
          {
            q: 'Preciso refazer o índice ao atualizar?',
            a: 'Vindo da 0.16.0 ou anterior, sim: segundo o changelog, esses índices são recusados até você rodar codanna index de novo.',
          },
          {
            q: 'O Codanna precisa de GPU?',
            a: 'O changelog da 0.18.0 diz que as sessões de embeddings pedem a CPU; nenhuma placa de vídeo é citada como requisito.',
          },
          {
            q: 'Que modelos o Codanna executa?',
            a: 'Só um modelo de embeddings para a busca. O modelo que escreve código é do agente conectado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Codanna é uma forma ativa e de licença permissiva de dar a um agente um mapa local do código. Use por stdio ou terminal e trate os modos de servidor como desprotegidos até o projeto trocar o acesso provisório. Em Mac com Intel resta uma versão anterior.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README do Codanna](https://github.com/bartolli/codanna) — recursos, instalação e requisitos.',
          '[Changelog](https://github.com/bartolli/codanna/blob/main/CHANGELOG.md) — versão 0.18.0 e mudanças de plataforma.',
          '[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) e [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) — acesso no modo servidor.',
          '[Issue 142](https://github.com/bartolli/codanna/issues/142) — relato sobre a pasta pessoal.',
          '[Site de documentação](https://docs.codanna.sh) — site oficial.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Repomix](/pt/power-local-llm/repomix-review) — empacotador de repositório em um arquivo.',
          '[Análise do CocoIndex](/pt/power-local-llm/cocoindex-review) — framework de indexação incremental.',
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
    theme: 'Coding Assistants',
    title: 'وضع الخادم في Codanna: تحقّق من الدخول قبل المشاركة',
    seoTitle: 'وضع الخادم في Codanna: تحقّق من الدخول قبل المشاركة',
    intro: 'Codanna أداة مجانية برخصة Apache-2.0 تفهرس شيفرتك على حاسوبك وتجيب عن أسئلة وكيل البرمجة بالذكاء الاصطناعي عبر Model Context Protocol (MCP) أو سطر الأوامر. تستند هذه المراجعة إلى [مستودع GitHub](https://github.com/bartolli/codanna) و[موقع الوثائق](https://docs.codanna.sh)، واطّلعنا عليهما في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Codanna أو اختباره.',
    metaDescription: 'يفهرس Codanna الشيفرة محليًا لوكلاء الذكاء الاصطناعي. في v0.18.0 يستخدم --http رمزًا ثابتًا مؤقتًا ولا يطلب --https رمزًا. القيود والتثبيت.',
    twitterDescription: 'يمنح Codanna وكلاء البرمجة فهرسًا محليًا للشيفرة. تحقّق من تسجيل الدخول في وضع الخادم قبل فتحه على الشبكة.',
    audience: 'المطوّرون الذين يريدون منح الوكيل بحثًا عن الرموز ومخططات الاستدعاء من فهرس محلي ومعرفة القيود أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Codanna',
    targetKeywords: [
      'مراجعة codanna',
      'codanna mcp',
      'تثبيت codanna',
      'ذكاء اصطناعي محلي للبرمجة',
      'بحث دلالي في الشيفرة',
      'codanna github',
      'بديل codanna',
    ],
    current_models_mentioned: [
      'AllMiniLML6V2',
      'MultilingualE5Small',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Codanna خادم محلي للبحث في الشيفرة ومخططات الاستدعاء موجّه لوكلاء البرمجة، مكتوب بلغة Rust ويدعم 15 لغة.** **أبقِ وضعي الخادم HTTP وHTTPS على جهازك: إذ تُظهر الشيفرة المصدرية للإصدار 0.18.0 تسجيل دخول شكليًا أو غيابه.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Codanna شيفرتي إلى السحابة؟',
        answer: 'ليس في الإعداد الافتراضي وفق README: يبقى الفهرس في مجلد .codanna ويعمل نموذج التضمين محليًا بعد تنزيله مرة واحدة. أما الوكيل المتصل فأمر آخر، لأن إجابات Codanna تذهب إلى نموذجه الذي قد يكون خدمة سحابية.',
        bullets: [
          'حجم نموذج التضمين نحو 150 MB ويُنزَّل عند أول استخدام.',
          'خدمة التضمين البعيدة المتوافقة مع OpenAI لا تعمل إلا إذا فعّلتها.',
          'نموذج التضمين الافتراضي مخصّص للنص الإنجليزي فقط.',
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
        label: 'قبل تثبيت Codanna',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Codanna؟',
        anchor: 'what-is-codanna',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تذكره الوثائق',
        anchor: 'key-features',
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
            text: 'يبني Codanna خريطة قابلة للبحث لدوالّك ومن يستدعيها، فيطرح الوكيل سؤالًا واحدًا بدل قراءة ملفات كثيرة.',
          },
          {
            type: 'plain-terms',
            text: 'يعمل على حاسوبك، ويتصل بأدوات مثل Claude Code أو Cursor، وهو مجاني.',
          },
        ],
        items: [
          'الإصدار 0.18.0 بتاريخ 22 نوفمبر 2026 هو أحدث تحديث للمشروع وجدناه.',
          'المشرف على المشروع: Angel Bartolli؛ رخصة الشيفرة: Apache-2.0.',
          'طريقتان للاستخدام: خادم MCP دائم أو أوامر منفردة في الطرفية.',
          'لا يوجد سعر أو خطة مدفوعة أو حساب مذكور.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى المستودع وملفاته المصدرية وملاحظات الإصدار المطّلع عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة Codanna أو تشغّلها أو تقِس أداءها، وهذا ليس تدقيقًا أمنيًا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Codanna',
        content: '**حدّد طريقة الاتصال قبل التثبيت: وضع stdio الافتراضي لا يفتح منفذ شبكة، بينما يفتحه وضعا الخادم.**',
        items: [
          'تسجيل الدخول: وفق [http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) يقبل وضع --http رمزًا ثابتًا واحدًا مكتوبًا في الشيفرة. وفي [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) لا تتحقق نقطة MCP من أي رمز. ولا يذكر README ذلك. العنوان الافتراضي 127.0.0.1، فلا تغيّره في شبكة مشتركة دون ضبط وصول خاص بك أمامه.',
          'فحص المجلد الشخصي: يذكر [البلاغ 142](https://github.com/bartolli/codanna/issues/142)، وهو تقرير مستخدم كان مفتوحًا عند اطّلاعنا، أن `codanna index .` داخل مستودع Git دون إعداد خاص قد يلتقط ملف إعدادات من مجلدك الشخصي ويفحصه. شغّل `codanna init` في المشروع أولًا.',
          'المنصات: أجهزة Mac بمعالج Apple Silicon وأنظمة Linux؛ ويصف README دعم Windows بأنه تجريبي. الإصدار 0.17.0 هو الأخير لأجهزة Mac بمعالج Intel.',
          'Linux: يتطلب البناء عبر cargo وجود glibc 2.38 أو أحدث و libstdc++ من GCC 13 أو أحدث.',
          'متى يكون البديل أنسب: إذا أردت فقط تسليم المستودع للنموذج في ملف واحد، فأداة التجميع أبسط من الفهرس.',
        ],
        note: 'ما تضيفه هذه الصفحة إلى صفحة المشروع: سلوك تسجيل الدخول في وضع الخادم والبلاغ المفتوح وقيود المنصات في مكان واحد.',
      },
      overview: {
        id: 'what-is-codanna',
        title: 'ما هو Codanna؟',
        content: [
          '**يحلّل Codanna شيفرتك المصدرية إلى رموز وعلاقات يستطيع الوكيل الاستعلام عنها.** يبيّن أين تُستدعى الدالة، وما الذي سيتأثر بالتغيير، وأي شيفرة تطابق وصفًا بلغة عادية.',
          'يذكر README لغات Rust و Python و JavaScript و TypeScript و Java و Kotlin و Go و PHP و C و C++ و C# و Clojure و Lua و Swift و GDScript، ويسمّي Claude Code و Cursor و Windsurf و Codex و Gemini عملاء متوافقين.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**يُثبَّت Codanna بأمر واحد، ولا يوجد مثبّت سطح مكتب.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'macOS و Linux و WSL',
            'كيفية الحصول عليه': 'سكربت التثبيت من [README](https://github.com/bartolli/codanna#quick-start)',
          },
          {
            'الخيار': 'Homebrew',
            'كيفية الحصول عليه': '`brew install codanna`',
          },
          {
            'الخيار': 'ملفات جاهزة',
            'كيفية الحصول عليه': '[إصدارات GitHub](https://github.com/bartolli/codanna/releases): ‏macOS arm64 و Linux x64 و Windows x64',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[docs.codanna.sh](https://docs.codanna.sh)',
          },
          {
            'الخيار': 'الرخصة',
            'كيفية الحصول عليه': '[Apache-2.0](https://github.com/bartolli/codanna/blob/main/LICENSE)، مجاني',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': 'لم نجد في المستودع سياسة خاصة بالأداة',
          },
        ],
        note: 'يلزم استخدام الطرفية. بعد التثبيت شغّل codanna init ثم codanna index على مجلد الشيفرة.',
      },
      features: {
        id: 'key-features',
        title: 'ما تذكره الوثائق',
        content: [
          '**هذه النقاط من README، ولم نختبر أيًا منها.**',
        ],
        items: [
          '**بحث بالمعنى.** استعلامات بلغة طبيعية على الشيفرة ومستندات Markdown.',
          '**مخطط الاستدعاء والأثر.** من يستدعي ومن يُستدعى وما يطاله التغيير.',
          '**السياق في استدعاء واحد.** يعيد semantic_search_with_context النتائج مع تواقيعها وعلاقاتها.',
          '**فهرس محدَّث.** يحدّثه serve --watch عند تغيّر الملفات.',
          '**إضافة Claude Code.** مهارتان ترسمان مناظير للشيفرة المفهرسة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الأبرز',
        ],
        rows: [
          {
            'الأداة': '[Repomix](/ar/power-local-llm/repomix-review)',
            'المنصات': 'Mac وWindows وLinux والويب',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'يجمع المستودع في ملف واحد دون فهرس دائم',
          },
          {
            'الأداة': '[CocoIndex](/ar/power-local-llm/cocoindex-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'النواة Apache-2.0 ونسخة مدفوعة',
            'الفرق الأبرز': 'إطار عمل Python لبناء خط فهرسة خاص بك',
          },
        ],
        note: 'تحقّق من الشروط الحالية لدى كل مشروع؛ لم نختبر أيًا منها مقابل Codanna.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن البحث في تعليقات مكتوبة بالعربية؟',
            a: 'النموذج الافتراضي للإنجليزية فقط. يعرض [قالب الإعدادات](https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs) أيضًا نماذج متعددة اللغات مثل MultilingualE5Small ضمن [semantic_search]، ولم نتحقق من جودتها بالعربية.',
          },
          {
            q: 'هل يجب إعادة بناء الفهرس بعد الترقية؟',
            a: 'عند الانتقال من 0.16.0 أو أقدم: نعم، إذ يذكر سجل التغييرات أن تلك الفهارس تُرفض حتى تشغّل codanna index مجددًا.',
          },
          {
            q: 'هل يحتاج Codanna إلى GPU؟',
            a: 'يذكر سجل تغييرات 0.18.0 أن جلسات التضمين تطلب المعالج المركزي، ولا ترد بطاقة رسومية ضمن المتطلبات.',
          },
          {
            q: 'ما النماذج التي يشغّلها Codanna نفسه؟',
            a: 'نموذج تضمين للبحث فقط. أما النموذج اللغوي الذي يكتب الشيفرة فيتبع الوكيل المتصل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Codanna طريقة نشطة التطوير وبرخصة متساهلة لمنح وكيل البرمجة خريطة محلية للشيفرة. استخدمه عبر stdio أو سطر الأوامر، وعامِل وضعي الخادم على أنهما غير محميين إلى أن يستبدل المشروع تسجيل الدخول الشكلي. وتبقى أجهزة Mac بمعالج Intel على إصدار أقدم.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[ملف README لـ Codanna](https://github.com/bartolli/codanna) — الميزات والتثبيت والمتطلبات.',
          '[سجل التغييرات](https://github.com/bartolli/codanna/blob/main/CHANGELOG.md) — الإصدار 0.18.0 وتغييرات المنصات.',
          '[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) و[https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) — سلوك تسجيل الدخول.',
          '[البلاغ 142](https://github.com/bartolli/codanna/issues/142) — تقرير مستخدم عن المجلد الشخصي.',
          '[موقع الوثائق](https://docs.codanna.sh) — الموقع الرسمي.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Repomix](/ar/power-local-llm/repomix-review) — أداة تجمع المستودع في ملف واحد.',
          '[مراجعة CocoIndex](/ar/power-local-llm/cocoindex-review) — إطار للفهرسة التزايدية.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Coding Assistants',
    title: 'Codanna 服务器模式：共享给他人前先查登录机制',
    seoTitle: 'Codanna 服务器模式：共享给他人前先查登录机制',
    intro: 'Codanna 是一款采用 Apache-2.0 许可证的免费工具，在你自己的电脑上为代码建立索引，并通过 Model Context Protocol（MCP）或命令行回答 AI 编程代理的提问。本评测依据 [GitHub 仓库](https://github.com/bartolli/codanna)和[文档网站](https://docs.codanna.sh)，查阅日期为2026年12月25日；PromptQuorum 未安装或测试 Codanna。',
    metaDescription: 'Codanna 在本地为 AI 代理索引代码。在 v0.18.0 中，--http 使用固定的占位令牌，--https 则不要求令牌。本文说明各项限制与安装方式，供你在开放到网络之前核对。',
    twitterDescription: 'Codanna 为编程代理提供本地代码索引。开放到网络前请先检查服务器模式的登录机制。',
    audience: '希望让编程代理使用本地索引做符号搜索和调用图、并想先了解限制的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Codanna 评测',
    targetKeywords: [
      'codanna 评测',
      'codanna mcp',
      'codanna 安装',
      '本地AI 代码分析',
      '语义代码搜索 mcp',
      'codanna github',
      'codanna 替代',
    ],
    current_models_mentioned: [
      'AllMiniLML6V2',
      'MultilingualE5Small',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Codanna 是面向 AI 编程代理的本地代码搜索与调用图服务器，用 Rust 编写，支持 15 种语言。** **请把 HTTP 和 HTTPS 服务器模式限制在本机：0.18.0 版本的源代码显示，其登录机制只是占位或根本没有。**',
    quickAnswerTop: {
      zh: {
        question: 'Codanna 会把我的代码发到云端吗？',
        answer: '根据 README，默认不会：索引保存在 .codanna 文件夹中，嵌入模型下载一次后在本地运行。你连接的编程代理则另当别论，因为 Codanna 返回的内容会进入它的模型，而该模型可能是云服务。',
        bullets: [
          '嵌入模型约 150 MB，首次使用时下载。',
          '兼容 OpenAI 的远程嵌入服务需手动开启。',
          '默认嵌入模型仅适用于英文文本。',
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
        label: '安装 Codanna 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Codanna 是什么？',
        anchor: 'what-is-codanna',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '文档列出的功能',
        anchor: 'key-features',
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
            text: 'Codanna 为函数及其调用者建立可查询的地图，让代理问一次问题，而不必读很多文件。',
          },
          {
            type: 'plain-terms',
            text: '它在你的电脑上运行，可接入 Claude Code、Cursor 等工具，且免费。',
          },
        ],
        items: [
          '我们查到的最新上游更新是2026年11月22日发布的 0.18.0 版。',
          '维护者为 Angel Bartolli，代码许可证为 Apache-2.0。',
          '两种用法：常驻 MCP 服务器，或单次命令行调用。',
          '未列出价格、付费方案或账户要求。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据仓库、源代码文件和版本说明，查阅日期为2026年12月25日。PromptQuorum 未安装、运行或测评 Codanna，本文也不是安全审计。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Codanna 之前',
        content: '**安装前先决定连接方式：默认的 stdio 模式不开放网络端口，服务器模式会开放。**',
        items: [
          '登录：根据 [http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs)，--http 模式只接受一个写死在代码里的固定令牌。在 [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) 中，MCP 端点完全不检查令牌。README 未提及这一点。默认地址是 127.0.0.1，在共享网络中若没有自己的访问控制，请不要修改。',
          '扫描主目录：[议题 142](https://github.com/bartolli/codanna/issues/142) 是查阅时仍未关闭的用户报告，称在没有自身配置的 Git 仓库中运行 `codanna index .`，可能读取主目录中的设置文件并扫描主目录。请先在项目中运行 `codanna init`。',
          '平台：Apple Silicon Mac 和 Linux；README 称 Windows 支持属于实验性。Intel Mac 的最后版本是 0.17.0。',
          'Linux：用 cargo 构建需要 glibc 2.38 或更高版本，以及 GCC 13 或更高版本的 libstdc++。',
          '何时用替代方案更好：如果只想把仓库打成一个文件交给模型，打包工具比索引更简单。',
        ],
        note: '本页在项目页面之外补充的内容：服务器登录行为、未关闭的报告和平台限制。',
      },
      overview: {
        id: 'what-is-codanna',
        title: 'Codanna 是什么？',
        content: [
          '**Codanna 把源代码解析成符号和关系，供代理查询。** 它能指出函数在哪里被调用、改动会影响什么，以及哪些代码符合一段日常语言描述。',
          'README 列出 Rust、Python、JavaScript、TypeScript、Java、Kotlin、Go、PHP、C、C++、C#、Clojure、Lua、Swift 和 GDScript，客户端包括 Claude Code、Cursor、Windsurf、Codex 和 Gemini。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Codanna 用一条命令即可安装，没有桌面安装程序。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'macOS、Linux、WSL',
            '获取方式': '[README](https://github.com/bartolli/codanna#quick-start) 中的安装脚本',
          },
          {
            '项目': 'Homebrew',
            '获取方式': '`brew install codanna`',
          },
          {
            '项目': '二进制文件',
            '获取方式': '[GitHub 发布页](https://github.com/bartolli/codanna/releases)：macOS arm64、Linux x64、Windows x64',
          },
          {
            '项目': '官网',
            '获取方式': '[docs.codanna.sh](https://docs.codanna.sh)',
          },
          {
            '项目': '许可证',
            '获取方式': '[Apache-2.0](https://github.com/bartolli/codanna/blob/main/LICENSE)，免费',
          },
          {
            '项目': '隐私政策',
            '获取方式': '仓库中未找到该工具的隐私政策',
          },
        ],
        note: '需要终端。安装后运行 codanna init，再对源代码文件夹运行 codanna index。',
      },
      features: {
        id: 'key-features',
        title: '文档列出的功能',
        content: [
          '**以下内容来自 README，均未经测试。**',
        ],
        items: [
          '**按语义搜索。** 用自然语言查询代码和 Markdown 文档。',
          '**调用图与影响分析。** 显示调用者、被调用者以及改动的波及范围。',
          '**一次调用获得上下文。** semantic_search_with_context 返回带签名和关系的匹配结果。',
          '**索引实时更新。** serve --watch 会在文件变化时更新索引。',
          '**Claude Code 插件。** 两个技能可绘制已索引代码的视图。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Repomix](/zh/power-local-llm/repomix-review)',
            '平台': 'Mac、Windows、Linux、网页',
            '价格／许可证': '免费／MIT',
            '主要区别': '不维护索引，把仓库打包成一个文件',
          },
          {
            '工具': '[CocoIndex](/zh/power-local-llm/cocoindex-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '核心 Apache-2.0，另有付费版',
            '主要区别': '用于自建索引流水线的 Python 框架',
          },
        ],
        note: '最新条款请查看各项目页面；均未与 Codanna 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能搜索中文注释吗？',
            a: '默认模型仅支持英文。[设置模板](https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs) 还列出了可在 [semantic_search] 中选用的多语言模型，例如 MultilingualE5Small，另有中文专用的 BGESmallZHV15。',
          },
          {
            q: '升级后需要重建索引吗？',
            a: '从 0.16.0 或更早版本升级时需要：更新日志称，重新运行 codanna index 之前旧索引会被拒绝。',
          },
          {
            q: 'Codanna 需要 GPU 吗？',
            a: '0.18.0 更新日志称嵌入会话指定使用 CPU，要求中未列出显卡。',
          },
          {
            q: 'Codanna 本身运行哪些模型？',
            a: '只运行用于搜索的嵌入模型。写代码的语言模型属于你连接的代理。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Codanna 是一个持续更新、许可宽松的工具，可为编程代理提供本地代码地图。建议通过 stdio 或命令行使用；在项目替换占位登录之前，请把服务器模式视为无保护。Intel Mac 只能停留在旧版本。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Codanna README](https://github.com/bartolli/codanna) — 功能、安装与要求。',
          '[更新日志](https://github.com/bartolli/codanna/blob/main/CHANGELOG.md) — 0.18.0 版与平台变化。',
          '[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs) 与 [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) — 服务器登录行为。',
          '[议题 142](https://github.com/bartolli/codanna/issues/142) — 关于扫描主目录的用户报告。',
          '[文档网站](https://docs.codanna.sh) — 官方网站。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Repomix 评测](/zh/power-local-llm/repomix-review) — 把仓库打包成单个文件。',
          '[CocoIndex 评测](/zh/power-local-llm/cocoindex-review) — 增量索引框架。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整清单。',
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
    theme: 'Coding Assistants',
    title: 'Codanna 서버 모드: 공유 전 로그인 확인',
    seoTitle: 'Codanna 서버 모드: 공유 전 로그인 확인',
    intro: 'Codanna는 내 컴퓨터에서 코드를 색인하고, AI 코딩 에이전트의 질문에 Model Context Protocol(MCP)이나 명령줄로 답하는 Apache-2.0 라이선스의 무료 도구입니다. 이 리뷰는 [GitHub 저장소](https://github.com/bartolli/codanna)와 [문서 사이트](https://docs.codanna.sh)를 2026년 12월 25일에 확인해 작성했습니다. PromptQuorum은 Codanna를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Codanna는 AI 에이전트용 코드를 로컬에서 색인합니다. v0.18.0의 --http는 고정된 임시 토큰을 쓰고 --https는 토큰을 요구하지 않습니다. 제한과 설치법 정리.',
    twitterDescription: 'Codanna는 코딩 에이전트에 로컬 코드 색인을 제공합니다. 네트워크에 열기 전에 서버 모드 로그인을 확인하십시오.',
    audience: '로컬 색인의 심볼 검색과 호출 그래프를 에이전트에 연결하려는 개발자 중 제한 사항을 먼저 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Codanna 리뷰',
    targetKeywords: [
      'codanna 리뷰',
      'codanna mcp',
      'codanna 설치',
      '로컬 AI 코드 분석',
      '시맨틱 코드 검색 mcp',
      'codanna github',
      'codanna 대안',
    ],
    current_models_mentioned: [
      'AllMiniLML6V2',
      'MultilingualE5Small',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Codanna는 AI 코딩 에이전트를 위한 로컬 코드 검색·호출 그래프 서버로, Rust로 작성되었고 15개 언어를 지원합니다.** **HTTP와 HTTPS 서버 모드는 내 컴퓨터 안에서만 쓰십시오. 0.18.0 버전의 소스 코드상 로그인은 임시 방식이거나 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Codanna가 코드를 클라우드로 보냅니까?',
        answer: 'README에 따르면 기본 설정에서는 보내지 않습니다. 색인은 .codanna 폴더에 저장되고 임베딩 모델은 한 번 내려받은 뒤 로컬에서 실행됩니다. 다만 연결한 에이전트는 별개입니다. Codanna의 응답은 그 모델로 전달되며 클라우드 서비스일 수 있습니다.',
        bullets: [
          '임베딩 모델은 약 150MB이며 처음 사용할 때 내려받습니다.',
          'OpenAI 호환 원격 임베딩 서비스는 직접 켜야 작동합니다.',
          '기본 임베딩 모델은 영어 텍스트 전용입니다.',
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
        label: 'Codanna 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Codanna란?',
        anchor: 'what-is-codanna',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '문서에 나온 기능',
        anchor: 'key-features',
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
            text: 'Codanna는 함수와 호출 위치의 지도를 만들어, 에이전트가 여러 파일을 읽는 대신 한 번의 질문으로 해결하게 합니다.',
          },
          {
            type: 'plain-terms',
            text: '내 컴퓨터에서 실행되고 Claude Code나 Cursor 같은 도구에 연결되며 무료입니다.',
          },
        ],
        items: [
          '확인한 최신 업데이트는 2026년 11월 22일에 나온 0.18.0 버전입니다.',
          '관리자는 Angel Bartolli이며 코드 라이선스는 Apache-2.0입니다.',
          '상시 실행 MCP 서버 또는 단발성 명령줄 호출, 두 가지로 사용합니다.',
          '가격, 유료 요금제, 계정은 안내되어 있지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저장소와 소스 파일, 릴리스 노트를 2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 Codanna를 설치·실행·측정하지 않았으며 보안 감사도 아닙니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Codanna 설치 전 확인 사항',
        content: '**설치 전에 연결 방식을 정하십시오. 기본 stdio 모드는 네트워크 포트를 열지 않지만 서버 모드는 엽니다.**',
        items: [
          '로그인: [http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs)에 따르면 --http 모드는 코드에 적힌 고정 토큰 하나만 받습니다. [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs)의 MCP 엔드포인트는 토큰을 전혀 확인하지 않습니다. README에는 이 내용이 없습니다. 기본 주소는 127.0.0.1이므로, 공유 네트워크에서는 별도 접근 제어 없이 바꾸지 마십시오.',
          '홈 폴더 스캔: [이슈 142](https://github.com/bartolli/codanna/issues/142)는 확인 시점에 열려 있던 사용자 제보로, 자체 설정이 없는 Git 저장소에서 `codanna index .`를 실행하면 홈 폴더의 설정 파일을 읽어 홈 폴더를 스캔할 수 있다고 합니다. 먼저 프로젝트에서 `codanna init`을 실행하십시오.',
          '플랫폼: Apple Silicon Mac과 Linux를 지원하며, README는 Windows 지원을 실험적이라고 설명합니다. Intel Mac용은 0.17.0이 마지막입니다.',
          'Linux: cargo로 빌드하려면 glibc 2.38 이상과 GCC 13 이상의 libstdc++가 필요합니다.',
          '대안이 나은 경우: 저장소를 파일 하나로 만들어 모델에 전달하기만 하면 된다면 색인보다 패커가 간단합니다.',
        ],
        note: '프로젝트 페이지에 더해 서버 로그인 동작, 열린 제보, 플랫폼 제한을 한곳에 정리했습니다.',
      },
      overview: {
        id: 'what-is-codanna',
        title: 'Codanna란?',
        content: [
          '**Codanna는 소스 코드를 심볼과 관계로 분석해 에이전트가 조회할 수 있게 합니다.** 함수가 어디에서 호출되는지, 변경이 무엇에 영향을 주는지, 일상어 설명에 맞는 코드가 무엇인지 알려 줍니다.',
          'README는 Rust, Python, JavaScript, TypeScript, Java, Kotlin, Go, PHP, C, C++, C#, Clojure, Lua, Swift, GDScript를 나열하고 클라이언트로 Claude Code, Cursor, Windsurf, Codex, Gemini를 듭니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Codanna는 명령 한 줄로 설치하며 데스크톱 설치 프로그램은 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'macOS, Linux, WSL',
            '받는 방법': '[README](https://github.com/bartolli/codanna#quick-start)의 설치 스크립트',
          },
          {
            '항목': 'Homebrew',
            '받는 방법': '`brew install codanna`',
          },
          {
            '항목': '바이너리',
            '받는 방법': '[GitHub 릴리스](https://github.com/bartolli/codanna/releases): macOS arm64, Linux x64, Windows x64',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[docs.codanna.sh](https://docs.codanna.sh)',
          },
          {
            '항목': '라이선스',
            '받는 방법': '[Apache-2.0](https://github.com/bartolli/codanna/blob/main/LICENSE), 무료',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '저장소에서 이 도구의 방침은 찾지 못했습니다',
          },
        ],
        note: '터미널이 필요합니다. 설치 후 codanna init을 실행하고 소스 폴더에 codanna index를 실행합니다.',
      },
      features: {
        id: 'key-features',
        title: '문서에 나온 기능',
        content: [
          '**다음 항목은 README에 있는 내용이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**의미 검색.** 코드와 Markdown 문서를 자연어로 검색합니다.',
          '**호출 그래프와 영향 분석.** 호출하는 쪽과 호출되는 쪽, 변경의 파급 범위를 보여 줍니다.',
          '**한 번의 호출로 맥락 확보.** semantic_search_with_context는 시그니처와 관계를 함께 반환합니다.',
          '**실시간 색인.** serve --watch가 파일 변경에 맞춰 갱신합니다.',
          '**Claude Code 플러그인.** 색인한 코드를 그림으로 보여 주는 스킬 두 개가 있습니다.',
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
            '도구': '[Repomix](/ko/power-local-llm/repomix-review)',
            '플랫폼': 'Mac, Windows, Linux, 웹',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '색인 없이 저장소를 파일 하나로 묶음',
          },
          {
            '도구': '[CocoIndex](/ko/power-local-llm/cocoindex-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '코어 Apache-2.0, 유료판 별도',
            '주요 차이': '직접 색인 파이프라인을 만드는 Python 프레임워크',
          },
        ],
        note: '최신 조건은 각 프로젝트에서 확인하십시오. Codanna와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '한국어 주석도 검색할 수 있습니까?',
            a: '기본 모델은 영어 전용입니다. [설정 템플릿](https://github.com/bartolli/codanna/blob/v0.18.0/src/config/init.rs)에는 [semantic_search]에서 지정할 수 있는 MultilingualE5Small 같은 다국어 모델도 나와 있습니다.',
          },
          {
            q: '업그레이드 후 색인을 다시 만들어야 합니까?',
            a: '0.16.0 이하에서 올리면 필요합니다. 변경 기록에 따르면 codanna index를 다시 실행하기 전까지 이전 색인은 거부됩니다.',
          },
          {
            q: 'GPU가 필요합니까?',
            a: '0.18.0 변경 기록은 임베딩 세션이 CPU를 요청한다고 하며, 그래픽 카드는 요구 사항에 없습니다.',
          },
          {
            q: 'Codanna가 직접 실행하는 모델은 무엇입니까?',
            a: '검색용 임베딩 모델뿐입니다. 코드를 작성하는 언어 모델은 연결한 에이전트의 것입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Codanna는 코딩 에이전트에 로컬 코드 지도를 제공하는, 활발히 관리되는 허용적 라이선스 도구입니다. stdio나 명령줄로 사용하고, 임시 로그인이 교체되기 전까지 서버 모드는 보호되지 않는다고 보십시오. Intel Mac은 이전 버전에 머물러야 합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Codanna README](https://github.com/bartolli/codanna) — 기능, 설치, 요구 사항.',
          '[변경 기록](https://github.com/bartolli/codanna/blob/main/CHANGELOG.md) — 0.18.0 버전과 플랫폼 변경.',
          '[http_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs)와 [https_server.rs](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs) — 서버 로그인 동작.',
          '[이슈 142](https://github.com/bartolli/codanna/issues/142) — 홈 폴더 스캔 사용자 제보.',
          '[문서 사이트](https://docs.codanna.sh) — 공식 웹사이트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Repomix 리뷰](/ko/power-local-llm/repomix-review) — 저장소를 파일 하나로 묶는 도구.',
          '[CocoIndex 리뷰](/ko/power-local-llm/cocoindex-review) — 증분 색인 프레임워크.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
