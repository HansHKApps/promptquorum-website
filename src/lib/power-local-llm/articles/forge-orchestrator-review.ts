// Forge Orchestrator Review (NXTG.AI, task board and file locks for coding agents)
// Slug: forge-orchestrator-review. Companion to: emdash-review, codeg-review, cloud-cli-review.
// Sources (all read 2026-12-25, no hands-on testing): forge.nxtg.ai, nxtg-ai/forge-orchestrator README, source (state.rs), release v1.8.8,
// two GitHub security advisories, NXTG.AI privacy policy, Homebrew tap. Facts file: docs/name-search-facts/forge-orchestrator.md.
// No prices (free, open source), so no currency localisation. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    originalSource: 'https://forge.nxtg.ai',
    nugget: {
      angle: 'file locks do not stop a tool from writing a file',
      fact: 'The README says a lock governs claims, not edits, has no timeout and is not protected against two simultaneous claims.',
      sourceUrl: 'https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works',
      readDate: '2026-12-25',
    },
    theme: 'Coding Assistants',
    title: 'Forge Orchestrator: README Says Locks Don\'t Block Writes',
    seoTitle: 'Forge Orchestrator: README Says Locks Don\'t Block Writes',
    intro: '[Forge Orchestrator](https://forge.nxtg.ai) is a free, open-source Rust command-line tool from NXTG.AI. It gives coding agents working on one repository a shared task board, file locks and a knowledge store. This review rests on the README, source code, release notes and policies, checked on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Forge Orchestrator gives coding agents a shared task board and file locks, but a lock does not block writes. Version 1.8.8 fixes a high-severity flaw.',
    twitterDescription: 'Forge Orchestrator review: what its file locks really do, the security fix in 1.8.8, and what the install script changes.',
    audience: 'Developers who run Claude Code together with Codex CLI or Antigravity CLI and want to know what the coordination layer does and does not guarantee.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'forge orchestrator review',
    targetKeywords: [
      'forge orchestrator review',
      'nxtg forge orchestrator',
      'forge mcp server',
      'multi agent file locking',
      'claude code codex orchestration',
      'forge install',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Forge Orchestrator is a coordination tool for people who use more than one AI coding agent on the same code.** **It is in alpha, and the agents it coordinates are separate products with their own model accounts.**',
    quickAnswerTop: {
      en: {
        question: 'Do the file locks stop agents from overwriting each other?',
        answer: 'No. The [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works) says a lock governs claims, not edits: a task claim can be refused, but no tool is stopped from writing the file.',
        bullets: [
          'Autonomous `forge run` neither checks for overlap nor records locks.',
          'A lock has no timeout, so one left by a dead process stays in place.',
          'Two claims made at the same moment can both succeed.',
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
        label: 'What Is Forge Orchestrator?',
        anchor: 'what-is-forge-orchestrator',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Coordinates',
        anchor: 'how-it-works',
      },
      {
        label: 'Data Flow and Safety',
        anchor: 'data-and-security',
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
            text: 'Forge Orchestrator is a single Rust binary that keeps tasks, decisions and lock records for several coding agents in a `.forge` folder.',
          },
          {
            type: 'plain-terms',
            text: 'It works like a shared to-do list with notes, which your AI coding tools read and update.',
          },
        ],
        items: [
          'Maintenance: version 1.8.8 was released on 24 December 2026, so no stale-project warning applies.',
          'Stage: the project calls itself alpha, with no service level and interfaces that may change.',
          'Licence: Apache-2.0 from version 1.8.2; releases 1.4.2 to 1.8.1 remain under FSL-1.1-ALv2.',
          'Maker: NXTG.AI LLC, a company that describes itself as solo-founder and based in the United States.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on public project material checked on 25 December 2026. PromptQuorum has not run the tool. The passing tests the project reports were run by the maker’s own organisation.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Forge Orchestrator',
        content: '**Upgrade to 1.8.8 and read what the installer changes before you run it in a repository you care about.**',
        items: [
          'Security: a [high-severity advisory](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4) says that up to 1.8.7 a project’s `.env` file could make programs started by forge run code from that project. A [second one](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p) covers links and pod names up to 1.8.6.',
          'What the one-line install does: it adds a PATH line to shell profile files and, if the `claude` CLI is present, adds the nxtg-forge marketplace and its companion plugin to Claude Code. The README names variables that switch both off.',
          'Default to check: the [source](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs) enables an automatic git commit after each completed task.',
          'Permissions: agents default to `safe`; `yolo` lets an agent act without asking.',
          'Alternatives: [Emdash](/power-local-llm/emdash-review), [Codeg](/power-local-llm/codeg-review) and [CloudCLI](/power-local-llm/cloud-cli-review) give you a graphical workspace for running coding agents.',
          'What this page adds: lock limits, advisories and defaults in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-forge-orchestrator',
        title: 'What Is Forge Orchestrator?',
        content: [
          '**The orchestrator exists for one problem: several AI coding tools editing the same repository with no shared state.** It splits a spec into tasks with dependencies, tracks who holds which files and stores decisions for later sessions.',
          'Claude Code connects through MCP, while Codex CLI and Antigravity CLI (`agy`) run tasks. A companion plugin and a separate browser dashboard, Forge UI, are released on their own.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Get It',
        content: [
          '**Forge Orchestrator is installed from a terminal; binaries are attached to the GitHub releases.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Install script (macOS, Linux)',
            'How to get it': '`curl -fsSL https://forge.nxtg.ai/install.sh | sh`',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew tap nxtg-ai/tap && brew install forge`',
          },
          {
            Option: 'Cargo',
            'How to get it': '`cargo install forge-orchestrator --locked`',
          },
          {
            Option: 'Manual download',
            'How to get it': '[Release files](https://github.com/nxtg-ai/forge-orchestrator/releases) for Linux, macOS and Windows',
          },
          {
            Option: 'Website',
            'How to get it': '[forge.nxtg.ai](https://forge.nxtg.ai)',
          },
          {
            Option: 'Source code',
            'How to get it': '[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy)',
          },
        ],
        note: 'A Windows archive is published, but the product page says native Windows is not supported yet and points to WSL.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'What It Coordinates',
        content: [
          '**State is kept in files inside the project; there is no daemon or database.**',
        ],
        columns: [
          'Topic',
          'What the sources say',
        ],
        rows: [
          {
            Topic: 'Task planning',
            'What the sources say': 'Builds a dependency-aware task list from a spec or README',
          },
          {
            Topic: 'Planning brain',
            'What the sources say': 'Rule-based (free) or OpenAI (needs an API key)',
          },
          {
            Topic: 'Drift detection',
            'What the sources say': 'Compares finished tasks with the spec; needs the OpenAI brain',
          },
          {
            Topic: 'Knowledge store',
            'What the sources say': 'Saves decisions and patterns under `.forge/knowledge/`',
          },
          {
            Topic: 'MCP server',
            'What the sources say': '12 tools over stdio',
          },
          {
            Topic: 'Dashboard',
            'What the sources say': 'Terminal view with agent panes, task and lock state',
          },
        ],
        note: 'No hardware requirements are stated.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Data Flow and Safety',
        content: [
          '**The [privacy policy](https://nxtg.ai/legal/privacy-policy) says the orchestrator runs on your machine with no network calls, telemetry or data collection.** The README also documents an optional OpenAI brain, which by design sends planning requests to OpenAI, and the coding agents send your code to their own providers under their own terms.',
          'Forge hands project tasks to agents with the permissions stored in `.forge/state.json`. The 1.8.8 release notes advise running it only in projects you trust and checking `agent_permissions` first.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum did not inspect network traffic. The statements on data handling are the maker’s.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers already juggling two or more coding agents** on one repository.',
          '**Teams that want a task log and decision notes** stored next to the code.',
          '**Terminal users** comfortable with alpha software and version pinning.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Local models.** We found no documented option to run the planning brain or the agents on a local model.',
          '**Behaviour under load.** Lock and commit behaviour was not tried.',
          '**Windows.** Support is unclear beyond the published archive and the WSL advice.',
          '**The maker’s test result.** It was not independently reproduced.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Emdash](/power-local-llm/emdash-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Desktop app that runs agent CLIs in parallel git worktrees',
          },
          {
            Tool: '[Codeg](/power-local-llm/codeg-review)',
            Platforms: 'Desktop, server, Docker',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Workspace that runs several coding agents together',
          },
          {
            Tool: '[CloudCLI](/power-local-llm/cloud-cli-review)',
            Platforms: 'Web and desktop',
            'Price / license': 'Freemium / AGPL-3.0',
            'Key difference': 'Graphical interface for agent CLIs, with a paid hosted option',
          },
        ],
        note: 'None of these was compared with Forge in use.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which AI tools does it work with?',
            a: 'The README names Claude Code, Codex CLI and Antigravity CLI (`agy`). Codex can also register the MCP server.',
          },
          {
            q: 'Do I need an API key?',
            a: 'Not for the rule-based brain. The OpenAI brain needs a key, and each coding agent needs its own access.',
          },
          {
            q: 'What is the difference between the orchestrator and the plugin?',
            a: 'The orchestrator holds shared state. The plugin adds commands, skills and guard hooks inside Claude Code.',
          },
          {
            q: 'How do I remove it?',
            a: 'The binary has a `forge uninstall` command, which can also remove project data if you choose.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Forge Orchestrator is an actively released, open-source attempt to keep several coding agents from working blind to each other, and its README is unusually plain about what the locks cannot do. Treat it as a shared notice board rather than a guard rail: keep commits small, review agent permissions and stay on the current release. Anyone who needs enforced isolation should use separate git worktrees or branches.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Forge product page](https://forge.nxtg.ai): stage, licence and platform statement, checked 25 December 2026.',
          '[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): install, features and file locking, checked 25 December 2026.',
          '[Release v1.8.8](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.8.8): security changes and downloads, checked 25 December 2026.',
          '[Advisory GHSA-p6pq-2688-r6g4](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4): high-severity `.env` issue, checked 25 December 2026.',
          '[Advisory GHSA-pgjh-24vm-gv4p](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p): links and pod names issue, checked 25 December 2026.',
          '[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): auto-commit and permission defaults, checked 25 December 2026.',
          '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): data handling by the maker, checked 25 December 2026.',
          '[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Homebrew install, checked 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Emdash Review](/power-local-llm/emdash-review): parallel agent work in git worktrees.',
          '[Codeg Review](/power-local-llm/codeg-review): a workspace for running agents together.',
          '[CloudCLI Review](/power-local-llm/cloud-cli-review): a web and desktop interface for agent CLIs.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Forge Orchestrator: README Says Locks Don\'t Block Writes',
      description: 'Forge Orchestrator gives coding agents a shared task board and file locks, but a lock does not block writes. Version 1.8.8 fixes a high-severity flaw.',
      url: 'https://www.promptquorum.com/power-local-llm/forge-orchestrator-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers who run several AI coding agents on one repository',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Forge Orchestrator',
        },
        {
          '@type': 'Thing',
          name: 'Multi-agent orchestration',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Claude Code',
        },
        {
          '@type': 'Thing',
          name: 'Codex CLI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/forge-orchestrator-review',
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
          name: 'Forge Orchestrator Review',
          item: 'https://www.promptquorum.com/power-local-llm/forge-orchestrator-review',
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
    title: 'Forge Orchestrator: laut README kein Schreibschutz',
    seoTitle: 'Forge Orchestrator: laut README kein Schreibschutz',
    intro: '[Forge Orchestrator](https://forge.nxtg.ai) ist ein kostenloses Open-Source-Kommandozeilenwerkzeug in Rust von NXTG.AI. Es gibt Coding-Agenten, die am selben Repository arbeiten, ein gemeinsames Task-Board, Dateisperren und einen Wissensspeicher. Grundlage sind README, Quellcode, Release-Hinweise und Richtlinien, geprüft am 25. Dezember 2026; PromptQuorum hat das Werkzeug weder installiert noch getestet.',
    metaDescription: 'Forge Orchestrator gibt Coding-Agenten ein Task-Board und Dateisperren, doch eine Sperre verhindert kein Schreiben. 1.8.8 schließt eine schwere Lücke.',
    twitterDescription: 'Forge Orchestrator: was die Dateisperren leisten, das Sicherheitsupdate in 1.8.8 und was das Installationsskript ändert.',
    audience: 'Entwickler, die Claude Code zusammen mit Codex CLI oder Antigravity CLI nutzen und wissen möchten, was die Koordinationsschicht zusichert und was nicht.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'forge orchestrator test',
    targetKeywords: [
      'forge orchestrator test',
      'nxtg forge orchestrator',
      'forge mcp server',
      'multi-agenten dateisperren',
      'claude code codex orchestrierung',
      'forge installieren',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Forge Orchestrator ist ein Koordinationswerkzeug für alle, die mehr als einen KI-Coding-Agenten am selben Code einsetzen.** **Es ist im Alpha-Stadium, und die Agenten sind eigenständige Produkte mit eigenen Modellzugängen.**',
    quickAnswerTop: {
      de: {
        question: 'Verhindern die Dateisperren, dass Agenten sich überschreiben?',
        answer: 'Nein. Laut [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works) regelt eine Sperre Reservierungen, nicht Änderungen: Eine Task-Übernahme kann abgelehnt werden, am Schreiben wird aber kein Werkzeug gehindert.',
        bullets: [
          'Das autonome `forge run` prüft keine Überschneidungen und setzt keine Sperren.',
          'Sperren laufen nicht ab; die eines abgestürzten Prozesses bleibt bestehen.',
          'Zwei gleichzeitige Reservierungen können beide gelingen.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Forge Orchestrator?',
        anchor: 'what-is-forge-orchestrator',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was koordiniert wird',
        anchor: 'how-it-works',
      },
      {
        label: 'Datenfluss und Sicherheit',
        anchor: 'data-and-security',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'Forge Orchestrator ist ein einzelnes Rust-Programm, das Tasks, Entscheidungen und Sperren für mehrere Coding-Agenten in einem Ordner `.forge` führt.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist wie eine gemeinsame Aufgabenliste mit Notizen, die Ihre KI-Werkzeuge lesen und aktualisieren.',
          },
        ],
        items: [
          'Pflege: Version 1.8.8 erschien am 24. Dezember 2026; eine Veraltet-Warnung ist nicht nötig.',
          'Stadium: Das Projekt bezeichnet sich als Alpha, ohne Service-Level und mit änderbaren Schnittstellen.',
          'Lizenz: Apache-2.0 ab Version 1.8.2; die Releases 1.4.2 bis 1.8.1 bleiben unter FSL-1.1-ALv2.',
          'Anbieter: NXTG.AI LLC, nach eigener Angabe ein Ein-Gründer-Unternehmen in den USA.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage ist öffentliches Projektmaterial, geprüft am 25. Dezember 2026. PromptQuorum hat das Werkzeug nicht ausgeführt. Die gemeldeten bestandenen Tests stammen aus der Organisation des Anbieters selbst.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Forge Orchestrator installieren',
        content: '**Aktualisieren Sie auf 1.8.8 und lesen Sie, was der Installer ändert, bevor Sie ihn in einem wichtigen Repository nutzen.**',
        items: [
          'Sicherheit: Laut einem [Hinweis mit hoher Einstufung](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4) konnte bis Version 1.8.7 eine `.env`-Datei eines Projekts dafür sorgen, dass von forge gestartete Programme Code aus dem Projekt ausführen. Ein [zweiter](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p) betrifft Verknüpfungen und Pod-Namen bis 1.8.6.',
          'Was die Ein-Zeilen-Installation tut: Sie ergänzt PATH-Zeilen in Shell-Profilen und fügt, falls die `claude`-CLI vorhanden ist, den Marketplace nxtg-forge und dessen Begleit-Plugin zu Claude Code hinzu. Die README nennt Variablen, die beides abschalten.',
          'Voreinstellung prüfen: Laut [Quellcode](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs) ist ein automatischer Git-Commit nach jedem erledigten Task aktiv.',
          'Berechtigungen: Agenten stehen auf `safe`; mit `yolo` handelt ein Agent ohne Rückfrage.',
          'Alternativen: [Emdash](/de/power-local-llm/emdash-review), [Codeg](/de/power-local-llm/codeg-review) und [CloudCLI](/de/power-local-llm/cloud-cli-review) bieten eine grafische Oberfläche für Coding-Agenten.',
          'Was diese Seite ergänzt: Grenzen der Sperren, Sicherheitshinweise und Voreinstellungen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-forge-orchestrator',
        title: 'Was ist Forge Orchestrator?',
        content: [
          '**Der Orchestrator löst ein Problem: Mehrere KI-Werkzeuge ändern dasselbe Repository, ohne voneinander zu wissen.** Er zerlegt eine Spezifikation in abhängige Tasks, merkt sich, wer welche Dateien hält, und speichert Entscheidungen für spätere Sitzungen.',
          'Claude Code wird über MCP angebunden, Codex CLI und Antigravity CLI (`agy`) führen Tasks aus. Ein Begleit-Plugin und das separate Browser-Dashboard Forge UI erscheinen eigenständig.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Bezugsquelle',
        content: [
          '**Die Installation läuft über das Terminal; fertige Programme hängen an den GitHub-Releases.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Installationsskript (macOS, Linux)',
            'So erhalten Sie es': '`curl -fsSL https://forge.nxtg.ai/install.sh | sh`',
          },
          {
            Option: 'Homebrew',
            'So erhalten Sie es': '`brew tap nxtg-ai/tap && brew install forge`',
          },
          {
            Option: 'Cargo',
            'So erhalten Sie es': '`cargo install forge-orchestrator --locked`',
          },
          {
            Option: 'Manueller Download',
            'So erhalten Sie es': '[Release-Dateien](https://github.com/nxtg-ai/forge-orchestrator/releases) für Linux, macOS und Windows',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[forge.nxtg.ai](https://forge.nxtg.ai)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[Datenschutz von NXTG.AI](https://nxtg.ai/legal/privacy-policy)',
          },
        ],
        note: 'Ein Windows-Archiv wird veröffentlicht, die Produktseite nennt natives Windows jedoch noch nicht unterstützt und verweist auf WSL.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Was koordiniert wird',
        content: [
          '**Der Zustand liegt in Dateien im Projekt; es gibt weder Daemon noch Datenbank.**',
        ],
        columns: [
          'Thema',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Thema: 'Aufgabenplanung',
            'Was die Quellen sagen': 'Erstellt aus Spezifikation oder README eine Task-Liste mit Abhängigkeiten',
          },
          {
            Thema: 'Planungslogik',
            'Was die Quellen sagen': 'Regelbasiert (kostenlos) oder OpenAI (API-Schlüssel nötig)',
          },
          {
            Thema: 'Abweichungsprüfung',
            'Was die Quellen sagen': 'Vergleicht erledigte Tasks mit der Spezifikation; braucht OpenAI',
          },
          {
            Thema: 'Wissensspeicher',
            'Was die Quellen sagen': 'Sichert Entscheidungen unter `.forge/knowledge/`',
          },
          {
            Thema: 'MCP-Server',
            'Was die Quellen sagen': '12 Werkzeuge über stdio',
          },
          {
            Thema: 'Dashboard',
            'Was die Quellen sagen': 'Terminalansicht mit Agenten, Tasks und Sperren',
          },
        ],
        note: 'Hardwareanforderungen sind nicht angegeben.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Datenfluss und Sicherheit',
        content: [
          '**Laut [Datenschutzerklärung](https://nxtg.ai/legal/privacy-policy) läuft der Orchestrator auf Ihrem Rechner ohne Netzwerkaufrufe, Telemetrie oder Datenerhebung.** Die README beschreibt zusätzlich eine optionale OpenAI-Planung, die naturgemäß Anfragen an OpenAI sendet, und die Coding-Agenten übertragen Code an ihre Anbieter nach deren Bedingungen.',
          'Forge übergibt Tasks mit den Rechten aus `.forge/state.json` an Agenten. Die Hinweise zu 1.8.8 raten, es nur in vertrauenswürdigen Projekten zu nutzen und vorher `agent_permissions` zu prüfen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Angaben zum Datenumgang stammen vom Anbieter.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Entwickler, die bereits mit zwei oder mehr Coding-Agenten** an einem Repository arbeiten.',
          '**Teams, die Task-Protokoll und Entscheidungsnotizen** neben dem Code ablegen wollen.',
          '**Terminal-Nutzer**, die mit Alpha-Software und festen Versionen umgehen können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Lokale Modelle.** Wir fanden keine dokumentierte Option, Planung oder Agenten mit einem lokalen Modell zu betreiben.',
          '**Verhalten unter Last.** Sperren und Commits wurden nicht ausprobiert.',
          '**Windows.** Über das Archiv und den WSL-Rat hinaus bleibt der Stand unklar.',
          '**Der Test des Anbieters.** Er wurde nicht unabhängig nachvollzogen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'Tool',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            Tool: '[Emdash](/de/power-local-llm/emdash-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Desktop-App, die Agenten-CLIs parallel in Git-Worktrees führt',
          },
          {
            Tool: '[Codeg](/de/power-local-llm/codeg-review)',
            Plattformen: 'Desktop, Server, Docker',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Arbeitsbereich für mehrere Coding-Agenten zugleich',
          },
          {
            Tool: '[CloudCLI](/de/power-local-llm/cloud-cli-review)',
            Plattformen: 'Web und Desktop',
            'Preis / Lizenz': 'Freemium / AGPL-3.0',
            'Wichtigster Unterschied': 'Grafische Oberfläche für Agenten-CLIs, mit bezahltem Hosting',
          },
        ],
        note: 'Keines davon wurde im Betrieb mit Forge verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Mit welchen KI-Werkzeugen arbeitet es?',
            a: 'Die README nennt Claude Code, Codex CLI und Antigravity CLI (`agy`). Codex kann den MCP-Server auch registrieren.',
          },
          {
            q: 'Brauche ich einen API-Schlüssel?',
            a: 'Für die regelbasierte Planung nicht. Die OpenAI-Planung braucht einen Schlüssel, und jeder Coding-Agent seinen eigenen Zugang.',
          },
          {
            q: 'Worin unterscheiden sich Orchestrator und Plugin?',
            a: 'Der Orchestrator hält den gemeinsamen Zustand. Das Plugin ergänzt Befehle, Skills und Schutz-Hooks in Claude Code.',
          },
          {
            q: 'Wie entferne ich es?',
            a: 'Das Programm hat den Befehl `forge uninstall`, der auf Wunsch auch Projektdaten löscht.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Forge Orchestrator ist ein aktiv veröffentlichter Open-Source-Ansatz, damit mehrere Coding-Agenten nicht blind nebeneinander arbeiten, und die README sagt ungewöhnlich offen, was die Sperren nicht leisten. Verstehen Sie es als gemeinsames Schwarzes Brett, nicht als Schutzschranke: kleine Commits, geprüfte Agentenrechte, aktuelle Version. Wer erzwungene Trennung braucht, sollte getrennte Git-Worktrees oder Branches nutzen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Forge product page](https://forge.nxtg.ai): Stadium, Lizenz und Plattformangabe, geprüft am 25. Dezember 2026.',
          '[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): Installation, Funktionen und Dateisperren, geprüft am 25. Dezember 2026.',
          '[Release v1.8.8](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.8.8): Sicherheitsänderungen und Downloads, geprüft am 25. Dezember 2026.',
          '[Advisory GHSA-p6pq-2688-r6g4](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4): `.env`-Schwachstelle mit hoher Einstufung, geprüft am 25. Dezember 2026.',
          '[Advisory GHSA-pgjh-24vm-gv4p](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p): Verknüpfungen und Pod-Namen, geprüft am 25. Dezember 2026.',
          '[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): Voreinstellungen zu Commits und Rechten, geprüft am 25. Dezember 2026.',
          '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): Angaben des Anbieters zum Datenumgang, geprüft am 25. Dezember 2026.',
          '[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Installation per Homebrew, geprüft am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Emdash im Test der Quellen](/de/power-local-llm/emdash-review): parallele Agentenarbeit in Git-Worktrees.',
          '[Codeg im Test der Quellen](/de/power-local-llm/codeg-review): ein Arbeitsbereich für mehrere Agenten.',
          '[CloudCLI im Test der Quellen](/de/power-local-llm/cloud-cli-review): eine Web- und Desktop-Oberfläche für Agenten-CLIs.',
          '[Verzeichnis lokaler LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Forge Orchestrator : verrous sans blocage, selon le README',
    seoTitle: 'Forge Orchestrator : verrous sans blocage, selon le README',
    intro: '[Forge Orchestrator](https://forge.nxtg.ai) est un outil en ligne de commande gratuit et open source, écrit en Rust par NXTG.AI. Il donne aux agents de code qui travaillent sur un même dépôt un tableau de tâches commun, des verrous de fichiers et une base de connaissances. Cet avis repose sur le README, le code, les notes de version et les politiques, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Forge Orchestrator offre aux agents de code un tableau de tâches et des verrous, mais un verrou ne bloque pas l’écriture. La 1.8.8 corrige une faille.',
    twitterDescription: 'Forge Orchestrator : la portée réelle des verrous, le correctif de sécurité 1.8.8 et ce que modifie le script d’installation.',
    audience: 'Développeurs qui utilisent Claude Code avec Codex CLI ou Antigravity CLI et veulent savoir ce que la couche de coordination garantit ou non.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'avis forge orchestrator',
    targetKeywords: [
      'avis forge orchestrator',
      'nxtg forge orchestrator',
      'serveur mcp forge',
      'verrous de fichiers multi-agents',
      'orchestration claude code codex',
      'installer forge',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Forge Orchestrator sert à coordonner plusieurs agents de code IA sur le même code.** **Il est en version alpha, et les agents coordonnés sont des produits distincts avec leurs propres accès aux modèles.**',
    quickAnswerTop: {
      fr: {
        question: 'Les verrous empêchent-ils les agents de s’écraser mutuellement ?',
        answer: 'Non. Selon le [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works), un verrou régit les réservations, pas les modifications : une prise de tâche peut être refusée, mais aucun outil n’est empêché d’écrire.',
        bullets: [
          'Le mode autonome `forge run` ne vérifie pas les recoupements et ne pose pas de verrou.',
          'Un verrou n’expire pas : celui d’un processus mort reste en place.',
          'Deux réservations simultanées peuvent réussir toutes les deux.',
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
        label: 'Qu’est-ce que Forge Orchestrator ?',
        anchor: 'what-is-forge-orchestrator',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il coordonne',
        anchor: 'how-it-works',
      },
      {
        label: 'Flux de données et sécurité',
        anchor: 'data-and-security',
      },
      {
        label: 'À qui il convient',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternatives et concurrents',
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
            text: 'Forge Orchestrator est un binaire Rust unique qui conserve tâches, décisions et verrous de plusieurs agents dans un dossier `.forge`.',
          },
          {
            type: 'plain-terms',
            text: 'C’est une liste de tâches partagée avec des notes, que vos outils d’IA lisent et mettent à jour.',
          },
        ],
        items: [
          'Maintenance : la version 1.8.8 date du 24 décembre 2026 ; aucun avertissement d’abandon ne s’impose.',
          'Stade : le projet se dit en alpha, sans niveau de service et avec des interfaces susceptibles de changer.',
          'Licence : Apache-2.0 depuis la 1.8.2 ; les versions 1.4.2 à 1.8.1 restent sous FSL-1.1-ALv2.',
          'Éditeur : NXTG.AI LLC, qui se décrit comme une société à fondateur unique basée aux États-Unis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sources : documents publics du projet consultés le 25 décembre 2026. PromptQuorum n’a pas exécuté l’outil. Les tests réussis annoncés ont été menés par l’organisation de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Forge Orchestrator',
        content: '**Passez à la 1.8.8 et lisez ce que modifie l’installateur avant de l’utiliser sur un dépôt important.**',
        items: [
          'Sécurité : un [avis de gravité élevée](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4) indique que jusqu’à la 1.8.7 le fichier `.env` d’un projet pouvait amener les programmes lancés par forge à exécuter du code du projet. Un [second](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p) concerne les liens et les noms de pods jusqu’à la 1.8.6.',
          'Ce que fait l’installation en une ligne : elle ajoute une ligne PATH aux profils du shell et, si la CLI `claude` est présente, ajoute à Claude Code la marketplace nxtg-forge et son plugin compagnon. Le README cite des variables qui désactivent ces deux actions.',
          'Réglage à vérifier : d’après le [code](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs), un commit git automatique suit chaque tâche terminée.',
          'Permissions : les agents sont en `safe` par défaut ; `yolo` laisse un agent agir sans demander.',
          'Alternatives : [Emdash](/fr/power-local-llm/emdash-review), [Codeg](/fr/power-local-llm/codeg-review) et [CloudCLI](/fr/power-local-llm/cloud-cli-review) offrent un espace graphique pour les agents de code.',
          'Ce que cette page ajoute : limites des verrous, avis de sécurité et réglages par défaut au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-forge-orchestrator',
        title: 'Qu’est-ce que Forge Orchestrator ?',
        content: [
          '**L’orchestrateur répond à un problème : plusieurs outils d’IA modifient le même dépôt sans rien partager.** Il découpe une spécification en tâches liées, note qui détient quels fichiers et garde les décisions pour les sessions suivantes.',
          'Claude Code se connecte par MCP, tandis que Codex CLI et Antigravity CLI (`agy`) exécutent des tâches. Un plugin compagnon et le tableau de bord navigateur Forge UI sont publiés à part.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Où l’obtenir',
        content: [
          '**L’installation se fait dans un terminal ; les binaires sont joints aux versions GitHub.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Script d’installation (macOS, Linux)',
            'Comment l’obtenir': '`curl -fsSL https://forge.nxtg.ai/install.sh | sh`',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew tap nxtg-ai/tap && brew install forge`',
          },
          {
            Option: 'Cargo',
            'Comment l’obtenir': '`cargo install forge-orchestrator --locked`',
          },
          {
            Option: 'Téléchargement manuel',
            'Comment l’obtenir': '[Fichiers des versions](https://github.com/nxtg-ai/forge-orchestrator/releases) pour Linux, macOS et Windows',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[forge.nxtg.ai](https://forge.nxtg.ai)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[Confidentialité NXTG.AI](https://nxtg.ai/legal/privacy-policy)',
          },
        ],
        note: 'Une archive Windows est publiée, mais la page produit indique que Windows natif n’est pas encore pris en charge et renvoie vers WSL.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Ce qu’il coordonne',
        content: [
          '**L’état est stocké dans des fichiers du projet, sans démon ni base de données.**',
        ],
        columns: [
          'Sujet',
          'Ce que disent les sources',
        ],
        rows: [
          {
            Sujet: 'Planification',
            'Ce que disent les sources': 'Crée une liste de tâches liées à partir d’une spécification ou du README',
          },
          {
            Sujet: 'Moteur de planification',
            'Ce que disent les sources': 'Règles (gratuit) ou OpenAI (clé API requise)',
          },
          {
            Sujet: 'Détection d’écart',
            'Ce que disent les sources': 'Compare les tâches finies à la spécification ; exige OpenAI',
          },
          {
            Sujet: 'Base de connaissances',
            'Ce que disent les sources': 'Conserve les décisions dans `.forge/knowledge/`',
          },
          {
            Sujet: 'Serveur MCP',
            'Ce que disent les sources': '12 outils via stdio',
          },
          {
            Sujet: 'Tableau de bord',
            'Ce que disent les sources': 'Vue terminal des agents, tâches et verrous',
          },
        ],
        note: 'Aucune exigence matérielle n’est indiquée.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Flux de données et sécurité',
        content: [
          '**La [politique de confidentialité](https://nxtg.ai/legal/privacy-policy) affirme que l’orchestrateur tourne sur votre machine sans appel réseau, télémétrie ni collecte.** Le README décrit aussi un moteur OpenAI facultatif, qui envoie par nature des requêtes à OpenAI, et les agents de code transmettent votre code à leurs fournisseurs selon leurs conditions.',
          'Forge confie les tâches aux agents avec les permissions enregistrées dans `.forge/state.json`. Les notes de la 1.8.8 conseillent de ne l’utiliser que sur des projets de confiance et de vérifier d’abord `agent_permissions`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a pas inspecté le trafic réseau. Les affirmations sur les données sont celles de l’éditeur.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Développeurs qui jonglent déjà avec plusieurs agents de code** sur un même dépôt.',
          '**Équipes qui veulent un journal des tâches et des décisions** rangé à côté du code.',
          '**Habitués du terminal** à l’aise avec un logiciel alpha et des versions figées.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Modèles locaux.** Nous n’avons trouvé aucune option documentée pour faire tourner la planification ou les agents sur un modèle local.',
          '**Comportement en charge.** Verrous et commits n’ont pas été essayés.',
          '**Windows.** Au-delà de l’archive et du conseil WSL, la situation reste floue.',
          '**Le test de l’éditeur.** Il n’a pas été reproduit de façon indépendante.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives et concurrents',
        columns: [
          'Outil',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[Emdash](/fr/power-local-llm/emdash-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Application de bureau lançant des agents en parallèle dans des worktrees git',
          },
          {
            Outil: '[Codeg](/fr/power-local-llm/codeg-review)',
            Plateformes: 'Bureau, serveur, Docker',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Espace de travail réunissant plusieurs agents de code',
          },
          {
            Outil: '[CloudCLI](/fr/power-local-llm/cloud-cli-review)',
            Plateformes: 'Web et bureau',
            'Prix / licence': 'Freemium / AGPL-3.0',
            'Différence principale': 'Interface graphique pour les agents, avec hébergement payant',
          },
        ],
        note: 'Aucun n’a été comparé à Forge à l’usage.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Avec quels outils d’IA fonctionne-t-il ?',
            a: 'Le README cite Claude Code, Codex CLI et Antigravity CLI (`agy`). Codex peut aussi enregistrer le serveur MCP.',
          },
          {
            q: 'Faut-il une clé API ?',
            a: 'Pas pour le moteur à règles. Le moteur OpenAI en exige une, et chaque agent de code a son propre accès.',
          },
          {
            q: 'Quelle différence entre l’orchestrateur et le plugin ?',
            a: 'L’orchestrateur détient l’état partagé. Le plugin ajoute des commandes, des skills et des garde-fous dans Claude Code.',
          },
          {
            q: 'Comment le désinstaller ?',
            a: 'Le binaire propose la commande `forge uninstall`, qui peut aussi supprimer les données du projet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Forge Orchestrator est une tentative open source, publiée activement, pour éviter que plusieurs agents de code travaillent à l’aveugle, et son README dit franchement ce que les verrous ne font pas. Voyez-le comme un tableau d’affichage commun plutôt qu’un garde-fou : petits commits, permissions vérifiées, version à jour. Pour une isolation imposée, préférez des worktrees ou des branches séparés.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Forge product page](https://forge.nxtg.ai): stade, licence et plateformes, consulté le 25 décembre 2026.',
          '[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): installation, fonctions et verrous, consulté le 25 décembre 2026.',
          '[Release v1.8.8](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.8.8): changements de sécurité et téléchargements, consulté le 25 décembre 2026.',
          '[Advisory GHSA-p6pq-2688-r6g4](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4): faille `.env` de gravité élevée, consulté le 25 décembre 2026.',
          '[Advisory GHSA-pgjh-24vm-gv4p](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p): liens et noms de pods, consulté le 25 décembre 2026.',
          '[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): commit automatique et permissions, consulté le 25 décembre 2026.',
          '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): traitement des données selon l’éditeur, consulté le 25 décembre 2026.',
          '[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): installation Homebrew, consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Emdash](/fr/power-local-llm/emdash-review): agents en parallèle dans des worktrees git.',
          '[Avis sur Codeg](/fr/power-local-llm/codeg-review): un espace de travail pour plusieurs agents.',
          '[Avis sur CloudCLI](/fr/power-local-llm/cloud-cli-review): une interface web et bureau pour les agents en ligne de commande.',
          '[Annuaire des logiciels LLM locaux](/fr/directory): le catalogue complet des outils d’IA locale.',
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
    title: 'Forge Orchestrator: según su README, no bloquea escritura',
    seoTitle: 'Forge Orchestrator: según su README, no bloquea escritura',
    intro: '[Forge Orchestrator](https://forge.nxtg.ai) es una herramienta de línea de comandos gratuita y de código abierto, escrita en Rust por NXTG.AI. Ofrece a los agentes de código que trabajan en un mismo repositorio un tablero de tareas común, bloqueos de archivos y un almacén de conocimiento. Este análisis se basa en el README, el código, las notas de versión y las políticas, consultados el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Forge Orchestrator da a los agentes de código un tablero de tareas y bloqueos, pero un bloqueo no impide escribir. La 1.8.8 corrige un fallo grave.',
    twitterDescription: 'Forge Orchestrator: qué hacen realmente sus bloqueos, el parche de seguridad 1.8.8 y qué cambia el instalador.',
    audience: 'Desarrolladores que usan Claude Code junto con Codex CLI o Antigravity CLI y quieren saber qué garantiza la capa de coordinación y qué no.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'forge orchestrator análisis',
    targetKeywords: [
      'forge orchestrator análisis',
      'nxtg forge orchestrator',
      'servidor mcp forge',
      'bloqueo de archivos multiagente',
      'orquestación claude code codex',
      'instalar forge',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Forge Orchestrator sirve para coordinar varios agentes de código con IA sobre el mismo código.** **Está en fase alfa y los agentes que coordina son productos aparte, con sus propias cuentas de modelo.**',
    quickAnswerTop: {
      es: {
        question: '¿Evitan los bloqueos que los agentes se sobrescriban?',
        answer: 'No. Según el [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works), un bloqueo regula las reservas, no las ediciones: se puede rechazar la toma de una tarea, pero ninguna herramienta queda impedida de escribir.',
        bullets: [
          'El modo autónomo `forge run` no comprueba solapamientos ni registra bloqueos.',
          'Los bloqueos no caducan: el de un proceso muerto se queda puesto.',
          'Dos reservas simultáneas pueden salir adelante a la vez.',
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
        label: '¿Qué es Forge Orchestrator?',
        anchor: 'what-is-forge-orchestrator',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué coordina',
        anchor: 'how-it-works',
      },
      {
        label: 'Flujo de datos y seguridad',
        anchor: 'data-and-security',
      },
      {
        label: 'A quién le sirve',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'Forge Orchestrator es un único binario en Rust que guarda tareas, decisiones y bloqueos de varios agentes en una carpeta `.forge`.',
          },
          {
            type: 'plain-terms',
            text: 'Es como una lista de tareas compartida con notas que tus herramientas de IA leen y actualizan.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.8.8 es del 24 de diciembre de 2026, así que no procede aviso de abandono.',
          'Fase: el proyecto se declara alfa, sin nivel de servicio y con interfaces que pueden cambiar.',
          'Licencia: Apache-2.0 desde la 1.8.2; las versiones 1.4.2 a 1.8.1 siguen bajo FSL-1.1-ALv2.',
          'Autor: NXTG.AI LLC, que se describe como empresa de un solo fundador con sede en Estados Unidos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en material público del proyecto, consultado el 25 de diciembre de 2026. PromptQuorum no ha ejecutado la herramienta. Las pruebas superadas que se anuncian las realizó la propia organización del autor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Forge Orchestrator',
        content: '**Actualiza a la 1.8.8 y lee qué cambia el instalador antes de usarlo en un repositorio importante.**',
        items: [
          'Seguridad: un [aviso de gravedad alta](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4) señala que hasta la 1.8.7 el archivo `.env` de un proyecto podía hacer que los programas lanzados por forge ejecutaran código del proyecto. Un [segundo aviso](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p) trata de enlaces y nombres de pods hasta la 1.8.6.',
          'Lo que hace la instalación de una línea: añade una línea PATH a los perfiles de la shell y, si existe la CLI `claude`, añade a Claude Code el marketplace nxtg-forge y su plugin complementario. El README indica variables que desactivan ambas cosas.',
          'Ajuste a revisar: según el [código](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs), tras cada tarea completada se hace un commit automático.',
          'Permisos: los agentes empiezan en `safe`; con `yolo` actúan sin preguntar.',
          'Alternativas: [Emdash](/es/power-local-llm/emdash-review), [Codeg](/es/power-local-llm/codeg-review) y [CloudCLI](/es/power-local-llm/cloud-cli-review) ofrecen un espacio gráfico para agentes de código.',
          'Lo que aporta esta página: límites de los bloqueos, avisos de seguridad y valores por defecto juntos.',
        ],
        note: 'Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-forge-orchestrator',
        title: '¿Qué es Forge Orchestrator?',
        content: [
          '**El orquestador resuelve un problema: varias herramientas de IA editan el mismo repositorio sin compartir nada.** Divide una especificación en tareas con dependencias, anota quién tiene qué archivos y guarda decisiones para sesiones posteriores.',
          'Claude Code se conecta por MCP, y Codex CLI y Antigravity CLI (`agy`) ejecutan tareas. Un plugin complementario y el panel web Forge UI se publican por separado.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Cómo conseguirlo',
        content: [
          '**Se instala desde la terminal; los binarios van adjuntos a las versiones de GitHub.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Script de instalación (macOS, Linux)',
            'Cómo conseguirlo': '`curl -fsSL https://forge.nxtg.ai/install.sh | sh`',
          },
          {
            Opción: 'Homebrew',
            'Cómo conseguirlo': '`brew tap nxtg-ai/tap && brew install forge`',
          },
          {
            Opción: 'Cargo',
            'Cómo conseguirlo': '`cargo install forge-orchestrator --locked`',
          },
          {
            Opción: 'Descarga manual',
            'Cómo conseguirlo': '[Archivos de versión](https://github.com/nxtg-ai/forge-orchestrator/releases) para Linux, macOS y Windows',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[forge.nxtg.ai](https://forge.nxtg.ai)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo conseguirlo': '[Privacidad de NXTG.AI](https://nxtg.ai/legal/privacy-policy)',
          },
        ],
        note: 'Se publica un archivo para Windows, pero la página del producto dice que Windows nativo aún no está admitido y remite a WSL.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Qué coordina',
        content: [
          '**El estado se guarda en archivos del proyecto; no hay demonio ni base de datos.**',
        ],
        columns: [
          'Tema',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Tema: 'Planificación',
            'Lo que dicen las fuentes': 'Crea tareas con dependencias a partir de una especificación o del README',
          },
          {
            Tema: 'Motor de planificación',
            'Lo que dicen las fuentes': 'Por reglas (gratis) u OpenAI (requiere clave API)',
          },
          {
            Tema: 'Detección de desviaciones',
            'Lo que dicen las fuentes': 'Compara tareas hechas con la especificación; necesita OpenAI',
          },
          {
            Tema: 'Almacén de conocimiento',
            'Lo que dicen las fuentes': 'Guarda decisiones en `.forge/knowledge/`',
          },
          {
            Tema: 'Servidor MCP',
            'Lo que dicen las fuentes': '12 herramientas por stdio',
          },
          {
            Tema: 'Panel',
            'Lo que dicen las fuentes': 'Vista en terminal de agentes, tareas y bloqueos',
          },
        ],
        note: 'No se indican requisitos de hardware.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Flujo de datos y seguridad',
        content: [
          '**La [política de privacidad](https://nxtg.ai/legal/privacy-policy) afirma que el orquestador se ejecuta en tu equipo sin llamadas de red, telemetría ni recogida de datos.** El README describe además un motor OpenAI opcional, que por su naturaleza envía peticiones a OpenAI, y los agentes de código mandan tu código a sus proveedores según sus condiciones.',
          'Forge entrega tareas a los agentes con los permisos guardados en `.forge/state.json`. Las notas de la 1.8.8 aconsejan usarlo solo en proyectos de confianza y revisar antes `agent_permissions`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no inspeccionó el tráfico de red. Las afirmaciones sobre los datos son del autor.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le sirve',
        items: [
          '**Desarrolladores que ya alternan varios agentes de código** en un repositorio.',
          '**Equipos que quieren un registro de tareas y decisiones** junto al código.',
          '**Usuarios de terminal** cómodos con software alfa y versiones fijadas.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Modelos locales.** No encontramos una opción documentada para ejecutar la planificación o los agentes con un modelo local.',
          '**Comportamiento con carga.** No se probaron bloqueos ni commits.',
          '**Windows.** Más allá del archivo y el consejo de usar WSL, no está claro.',
          '**La prueba del autor.** No se ha reproducido de forma independiente.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'Herramienta',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[Emdash](/es/power-local-llm/emdash-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'App de escritorio que lanza agentes en paralelo en worktrees de git',
          },
          {
            Herramienta: '[Codeg](/es/power-local-llm/codeg-review)',
            Plataformas: 'Escritorio, servidor, Docker',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Espacio de trabajo para varios agentes de código',
          },
          {
            Herramienta: '[CloudCLI](/es/power-local-llm/cloud-cli-review)',
            Plataformas: 'Web y escritorio',
            'Precio / licencia': 'Freemium / AGPL-3.0',
            'Diferencia principal': 'Interfaz gráfica para agentes, con alojamiento de pago',
          },
        ],
        note: 'Ninguna se ha comparado con Forge en uso.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Con qué herramientas de IA funciona?',
            a: 'El README cita Claude Code, Codex CLI y Antigravity CLI (`agy`). Codex también puede registrar el servidor MCP.',
          },
          {
            q: '¿Hace falta una clave API?',
            a: 'Para el motor por reglas, no. El motor OpenAI la necesita y cada agente de código usa su propio acceso.',
          },
          {
            q: '¿En qué se diferencian el orquestador y el plugin?',
            a: 'El orquestador guarda el estado compartido. El plugin añade comandos, skills y protecciones dentro de Claude Code.',
          },
          {
            q: '¿Cómo lo desinstalo?',
            a: 'El binario tiene el comando `forge uninstall`, que también puede borrar los datos del proyecto.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Forge Orchestrator es un intento de código abierto, con versiones frecuentes, para que varios agentes de código no trabajen a ciegas, y su README dice con franqueza lo que los bloqueos no hacen. Tómalo como un tablón compartido más que como una barrera: commits pequeños, permisos revisados y versión al día. Si necesitas aislamiento forzoso, usa worktrees o ramas separadas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Forge product page](https://forge.nxtg.ai): fase, licencia y plataformas, consultado el 25 de diciembre de 2026.',
          '[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): instalación, funciones y bloqueos, consultado el 25 de diciembre de 2026.',
          '[Release v1.8.8](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.8.8): cambios de seguridad y descargas, consultado el 25 de diciembre de 2026.',
          '[Advisory GHSA-p6pq-2688-r6g4](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4): fallo grave de `.env`, consultado el 25 de diciembre de 2026.',
          '[Advisory GHSA-pgjh-24vm-gv4p](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p): enlaces y nombres de pods, consultado el 25 de diciembre de 2026.',
          '[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): commit automático y permisos, consultado el 25 de diciembre de 2026.',
          '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): tratamiento de datos según el autor, consultado el 25 de diciembre de 2026.',
          '[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): instalación con Homebrew, consultado el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Emdash](/es/power-local-llm/emdash-review): agentes en paralelo en worktrees de git.',
          '[Análisis de Codeg](/es/power-local-llm/codeg-review): un espacio de trabajo para varios agentes.',
          '[Análisis de CloudCLI](/es/power-local-llm/cloud-cli-review): una interfaz web y de escritorio para agentes de terminal.',
          '[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    title: 'Forge Orchestrator: segundo o README, não trava a escrita',
    seoTitle: 'Forge Orchestrator: segundo o README, não trava a escrita',
    intro: 'O [Forge Orchestrator](https://forge.nxtg.ai) é uma ferramenta de linha de comando gratuita e de código aberto, escrita em Rust pela NXTG.AI. Ele dá aos agentes de código que trabalham no mesmo repositório um quadro de tarefas comum, bloqueios de arquivos e uma base de conhecimento. Esta análise se baseia no README, no código, nas notas de versão e nas políticas, consultados em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'O Forge Orchestrator dá aos agentes de código um quadro de tarefas e bloqueios, mas um bloqueio não impede a escrita. A 1.8.8 corrige falha grave.',
    twitterDescription: 'Forge Orchestrator: o que os bloqueios fazem de fato, a correção de segurança 1.8.8 e o que o instalador altera.',
    audience: 'Desenvolvedores que usam o Claude Code junto com Codex CLI ou Antigravity CLI e querem saber o que a camada de coordenação garante ou não.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'forge orchestrator análise',
    targetKeywords: [
      'forge orchestrator análise',
      'nxtg forge orchestrator',
      'servidor mcp forge',
      'bloqueio de arquivos multiagente',
      'orquestração claude code codex',
      'instalar forge',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Forge Orchestrator serve para coordenar vários agentes de código com IA no mesmo código.** **Está em fase alfa, e os agentes coordenados são produtos separados, com suas próprias contas de modelo.**',
    quickAnswerTop: {
      pt: {
        question: 'Os bloqueios impedem que os agentes se sobrescrevam?',
        answer: 'Não. Segundo o [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works), um bloqueio controla reservas, não edições: a tomada de uma tarefa pode ser recusada, mas nenhuma ferramenta é impedida de escrever.',
        bullets: [
          'O modo autônomo `forge run` não verifica sobreposição nem registra bloqueios.',
          'Bloqueios não expiram: o de um processo morto continua ali.',
          'Duas reservas simultâneas podem ambas dar certo.',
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
        label: 'O que é Forge Orchestrator?',
        anchor: 'what-is-forge-orchestrator',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele coordena',
        anchor: 'how-it-works',
      },
      {
        label: 'Fluxo de dados e segurança',
        anchor: 'data-and-security',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'O Forge Orchestrator é um único binário em Rust que guarda tarefas, decisões e bloqueios de vários agentes em uma pasta `.forge`.',
          },
          {
            type: 'plain-terms',
            text: 'É como uma lista de tarefas compartilhada com anotações, que suas ferramentas de IA leem e atualizam.',
          },
        ],
        items: [
          'Manutenção: a versão 1.8.8 saiu em 24 de dezembro de 2026; não cabe aviso de projeto parado.',
          'Fase: o projeto se declara alfa, sem nível de serviço e com interfaces que podem mudar.',
          'Licença: Apache-2.0 desde a 1.8.2; as versões 1.4.2 a 1.8.1 continuam sob FSL-1.1-ALv2.',
          'Autor: NXTG.AI LLC, que se descreve como empresa de um único fundador sediada nos Estados Unidos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em material público do projeto, consultado em 25 de dezembro de 2026. A PromptQuorum não executou a ferramenta. Os testes aprovados anunciados foram feitos pela própria organização do autor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Forge Orchestrator',
        content: '**Atualize para a 1.8.8 e leia o que o instalador altera antes de usá-lo em um repositório importante.**',
        items: [
          'Segurança: um [alerta de gravidade alta](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4) diz que até a 1.8.7 o arquivo `.env` de um projeto podia fazer programas iniciados pelo forge executarem código do projeto. Um [segundo alerta](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p) trata de links e nomes de pods até a 1.8.6.',
          'O que a instalação de uma linha faz: adiciona uma linha de PATH aos perfis do shell e, se houver a CLI `claude`, adiciona ao Claude Code o marketplace nxtg-forge e seu plugin complementar. O README indica variáveis que desligam as duas ações.',
          'Padrão a conferir: segundo o [código](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs), cada tarefa concluída gera um commit automático.',
          'Permissões: os agentes começam em `safe`; com `yolo` agem sem perguntar.',
          'Alternativas: [Emdash](/pt/power-local-llm/emdash-review), [Codeg](/pt/power-local-llm/codeg-review) e [CloudCLI](/pt/power-local-llm/cloud-cli-review) oferecem um ambiente gráfico para agentes de código.',
          'O que esta página acrescenta: limites dos bloqueios, alertas e padrões em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-forge-orchestrator',
        title: 'O que é Forge Orchestrator?',
        content: [
          '**O orquestrador resolve um problema: várias ferramentas de IA editam o mesmo repositório sem compartilhar nada.** Ele divide uma especificação em tarefas com dependências, anota quem está com quais arquivos e guarda decisões para sessões futuras.',
          'O Claude Code se conecta por MCP, enquanto Codex CLI e Antigravity CLI (`agy`) executam tarefas. Um plugin complementar e o painel web Forge UI são lançados à parte.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Como obter',
        content: [
          '**A instalação é feita pelo terminal; os binários ficam anexados às versões no GitHub.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Script de instalação (macOS, Linux)',
            'Como obter': '`curl -fsSL https://forge.nxtg.ai/install.sh | sh`',
          },
          {
            Opção: 'Homebrew',
            'Como obter': '`brew tap nxtg-ai/tap && brew install forge`',
          },
          {
            Opção: 'Cargo',
            'Como obter': '`cargo install forge-orchestrator --locked`',
          },
          {
            Opção: 'Download manual',
            'Como obter': '[Arquivos das versões](https://github.com/nxtg-ai/forge-orchestrator/releases) para Linux, macOS e Windows',
          },
          {
            Opção: 'Site',
            'Como obter': '[forge.nxtg.ai](https://forge.nxtg.ai)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': '[Privacidade da NXTG.AI](https://nxtg.ai/legal/privacy-policy)',
          },
        ],
        note: 'Há um pacote para Windows, mas a página do produto diz que o Windows nativo ainda não é suportado e indica o WSL.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'O que ele coordena',
        content: [
          '**O estado fica em arquivos do projeto; não há daemon nem banco de dados.**',
        ],
        columns: [
          'Tema',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Tema: 'Planejamento',
            'O que dizem as fontes': 'Cria tarefas com dependências a partir de uma especificação ou do README',
          },
          {
            Tema: 'Motor de planejamento',
            'O que dizem as fontes': 'Por regras (grátis) ou OpenAI (exige chave de API)',
          },
          {
            Tema: 'Detecção de desvios',
            'O que dizem as fontes': 'Compara tarefas prontas com a especificação; exige OpenAI',
          },
          {
            Tema: 'Base de conhecimento',
            'O que dizem as fontes': 'Salva decisões em `.forge/knowledge/`',
          },
          {
            Tema: 'Servidor MCP',
            'O que dizem as fontes': '12 ferramentas via stdio',
          },
          {
            Tema: 'Painel',
            'O que dizem as fontes': 'Visão no terminal de agentes, tarefas e bloqueios',
          },
        ],
        note: 'Nenhum requisito de hardware é informado.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Fluxo de dados e segurança',
        content: [
          '**A [política de privacidade](https://nxtg.ai/legal/privacy-policy) afirma que o orquestrador roda na sua máquina sem chamadas de rede, telemetria ou coleta de dados.** O README também descreve um motor OpenAI opcional, que por natureza envia requisições à OpenAI, e os agentes de código enviam seu código aos próprios provedores, conforme os termos deles.',
          'O Forge entrega tarefas aos agentes com as permissões gravadas em `.forge/state.json`. As notas da 1.8.8 recomendam usá-lo só em projetos confiáveis e conferir antes `agent_permissions`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não inspecionou o tráfego de rede. As afirmações sobre dados são do autor.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores que já alternam entre vários agentes de código** no mesmo repositório.',
          '**Equipes que querem um registro de tarefas e decisões** junto do código.',
          '**Usuários de terminal** à vontade com software alfa e versões fixadas.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Modelos locais.** Não encontramos opção documentada para rodar o planejamento ou os agentes com um modelo local.',
          '**Comportamento sob carga.** Bloqueios e commits não foram testados.',
          '**Windows.** Além do pacote e da dica do WSL, o suporte não está claro.',
          '**O teste do autor.** Não foi reproduzido de forma independente.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'Ferramenta',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[Emdash](/pt/power-local-llm/emdash-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'App de desktop que roda agentes em paralelo em worktrees do git',
          },
          {
            Ferramenta: '[Codeg](/pt/power-local-llm/codeg-review)',
            Plataformas: 'Desktop, servidor, Docker',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Ambiente para vários agentes de código juntos',
          },
          {
            Ferramenta: '[CloudCLI](/pt/power-local-llm/cloud-cli-review)',
            Plataformas: 'Web e desktop',
            'Preço / licença': 'Freemium / AGPL-3.0',
            'Principal diferença': 'Interface gráfica para agentes, com hospedagem paga',
          },
        ],
        note: 'Nenhuma foi comparada com o Forge em uso.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Com quais ferramentas de IA ele funciona?',
            a: 'O README cita Claude Code, Codex CLI e Antigravity CLI (`agy`). O Codex também pode registrar o servidor MCP.',
          },
          {
            q: 'Preciso de chave de API?',
            a: 'Para o motor por regras, não. O motor OpenAI exige uma, e cada agente de código usa o próprio acesso.',
          },
          {
            q: 'Qual a diferença entre o orquestrador e o plugin?',
            a: 'O orquestrador guarda o estado compartilhado. O plugin adiciona comandos, skills e proteções dentro do Claude Code.',
          },
          {
            q: 'Como remover?',
            a: 'O binário tem o comando `forge uninstall`, que também pode apagar os dados do projeto.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Forge Orchestrator é uma tentativa de código aberto, com lançamentos ativos, de evitar que vários agentes de código trabalhem às cegas, e o README diz com franqueza o que os bloqueios não fazem. Veja-o como um mural compartilhado, não como uma barreira: commits pequenos, permissões revisadas e versão atual. Para isolamento obrigatório, use worktrees ou branches separados.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Forge product page](https://forge.nxtg.ai): fase, licença e plataformas, consultado em 25 de dezembro de 2026.',
          '[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): instalação, recursos e bloqueios, consultado em 25 de dezembro de 2026.',
          '[Release v1.8.8](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.8.8): mudanças de segurança e downloads, consultado em 25 de dezembro de 2026.',
          '[Advisory GHSA-p6pq-2688-r6g4](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4): falha grave do `.env`, consultado em 25 de dezembro de 2026.',
          '[Advisory GHSA-pgjh-24vm-gv4p](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p): links e nomes de pods, consultado em 25 de dezembro de 2026.',
          '[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): commit automático e permissões, consultado em 25 de dezembro de 2026.',
          '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): tratamento de dados segundo o autor, consultado em 25 de dezembro de 2026.',
          '[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): instalação via Homebrew, consultado em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Emdash](/pt/power-local-llm/emdash-review): agentes em paralelo em worktrees do git.',
          '[Análise do Codeg](/pt/power-local-llm/codeg-review): um ambiente para vários agentes.',
          '[Análise do CloudCLI](/pt/power-local-llm/cloud-cli-review): uma interface web e desktop para agentes de terminal.',
          '[Diretório de software LLM local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    title: 'Forge Orchestrator：ロックは書込を防がず（README）',
    seoTitle: 'Forge Orchestrator：ロックは書込を防がず（README）',
    intro: '[Forge Orchestrator](https://forge.nxtg.ai)は、NXTG.AIが開発するRust製の無料オープンソースCLIツールです。同じリポジトリで作業するコーディングエージェントに、共有タスクボード、ファイルロック、ナレッジ保存を提供します。本記事はREADME、ソースコード、リリースノート、各ポリシー（2026年12月25日確認）に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Forge Orchestratorはコーディングエージェントにタスクボードとファイルロックを提供しますが、ロックは書き込みを防ぎません。1.8.8は重大な脆弱性を修正しました。',
    twitterDescription: 'Forge Orchestratorのロックの実際の働き、1.8.8のセキュリティ修正、インストーラーが変える内容を解説します。',
    audience: 'Claude CodeをCodex CLIやAntigravity CLIと併用し、調整レイヤーが何を保証し、何を保証しないかを知りたい開発者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'forge orchestrator レビュー',
    targetKeywords: [
      'forge orchestrator レビュー',
      'nxtg forge orchestrator',
      'forge mcpサーバー',
      'マルチエージェント ファイルロック',
      'claude code codex 連携',
      'forge インストール',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Forge Orchestratorは、同じコードに複数のAIコーディングエージェントを使う人向けの調整ツールです。** **アルファ版であり、調整対象のエージェントはそれぞれのモデル契約を持つ別製品です。**',
    quickAnswerTop: {
      ja: {
        question: 'ファイルロックはエージェント同士の上書きを防ぎますか？',
        answer: '防ぎません。[README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works)によると、ロックが管理するのは編集ではなく担当の申請です。タスクの取得は拒否されることがありますが、どのツールもファイルへの書き込みは止められません。',
        bullets: [
          '自律実行の`forge run`は重複確認もロック記録も行いません。',
          'ロックに有効期限はなく、停止したプロセスのロックは残り続けます。',
          '同時に出された2つの申請が両方通ることがあります。',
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
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Forge Orchestratorとは',
        anchor: 'what-is-forge-orchestrator',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '調整する内容',
        anchor: 'how-it-works',
      },
      {
        label: 'データの流れと安全性',
        anchor: 'data-and-security',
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
        label: '代替ツールとの比較',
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
            text: 'Forge Orchestratorは、複数のコーディングエージェントのタスク、決定事項、ロックを`.forge`フォルダーで管理するRust製の単一バイナリです。',
          },
          {
            type: 'plain-terms',
            text: 'AIツールが読み書きする、メモ付きの共有ToDoリストのようなものです。',
          },
        ],
        items: [
          '保守状況：バージョン1.8.8は2026年12月24日公開で、更新停止の警告はありません。',
          '開発段階：公式にアルファ版とされ、サービス保証はなく、仕様が変わる可能性があります。',
          'ライセンス：1.8.2以降はApache-2.0。1.4.2〜1.8.1はFSL-1.1-ALv2のままです。',
          '開発元：NXTG.AI LLC。米国を拠点とする創業者1人の会社と説明しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公開資料（2026年12月25日確認）に基づきます。PromptQuorumはツールを実行していません。公表されているテスト合格は開発元の組織自身によるものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Forge Orchestratorをインストールする前に',
        content: '**大事なリポジトリで使う前に、1.8.8へ更新し、インストーラーの変更内容を確認してください。**',
        items: [
          'セキュリティ：[深刻度「高」の勧告](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4)によると、1.8.7以前はプロジェクトの`.env`ファイルによって、forgeが起動するプログラムがそのプロジェクトのコードを実行する可能性がありました。[もう1件](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p)は1.8.6以前のリンクとpod名に関するものです。',
          '1行インストールの動作：シェルの設定ファイルにPATHを追記し、`claude` CLIがあればClaude Codeにnxtg-forgeマーケットプレイスと補助プラグインを追加します。READMEには両方を無効にする環境変数が記載されています。',
          '確認したい既定値：[ソースコード](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs)では、タスク完了ごとのgit自動コミットが有効です。',
          '権限：既定は`safe`で、`yolo`にするとエージェントは確認せずに動きます。',
          '代替案：[Emdash](/ja/power-local-llm/emdash-review)、[Codeg](/ja/power-local-llm/codeg-review)、[CloudCLI](/ja/power-local-llm/cloud-cli-review)はコーディングエージェント用のグラフィカルな作業環境です。',
          'このページの付加情報：ロックの限界、勧告、既定値を1か所にまとめました。',
        ],
        note: '2026年12月25日に確認。日本語のREADMEは確認できなかったため、手順は英語の原文で確認してください。',
      },
      overview: {
        id: 'what-is-forge-orchestrator',
        title: 'Forge Orchestratorとは',
        content: [
          '**目的は1つで、複数のAIツールが状態を共有せずに同じリポジトリを編集する問題の解消です。** 仕様書を依存関係のあるタスクに分け、誰がどのファイルを担当しているかを記録し、決定事項を次のセッションに残します。',
          'Claude CodeはMCPで接続し、Codex CLIとAntigravity CLI（`agy`）はタスクを実行します。補助プラグインとブラウザー版のForge UIは別々に公開されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '入手方法',
        content: [
          '**インストールはターミナルで行います。バイナリはGitHubのリリースに添付されています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'インストールスクリプト（macOS、Linux）',
            '入手方法': '`curl -fsSL https://forge.nxtg.ai/install.sh | sh`',
          },
          {
            '項目': 'Homebrew',
            '入手方法': '`brew tap nxtg-ai/tap && brew install forge`',
          },
          {
            '項目': 'Cargo',
            '入手方法': '`cargo install forge-orchestrator --locked`',
          },
          {
            '項目': '手動ダウンロード',
            '入手方法': 'Linux、macOS、Windows向けの[リリースファイル](https://github.com/nxtg-ai/forge-orchestrator/releases)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[forge.nxtg.ai](https://forge.nxtg.ai)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator)、Apache-2.0',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[NXTG.AIのポリシー](https://nxtg.ai/legal/privacy-policy)',
          },
        ],
        note: 'Windows用アーカイブは公開されていますが、製品ページはネイティブWindowsは未対応としてWSLを案内しています。',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: '調整する内容',
        content: [
          '**状態はプロジェクト内のファイルに保存され、常駐プロセスもデータベースもありません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'タスク計画',
            '情報源の記載': '仕様書やREADMEから依存関係付きのタスク一覧を作成',
          },
          {
            '項目': '計画エンジン',
            '情報源の記載': 'ルールベース（無料）またはOpenAI（APIキーが必要）',
          },
          {
            '項目': '逸脱検出',
            '情報源の記載': '完了タスクを仕様と比較。OpenAIエンジンが必要',
          },
          {
            '項目': 'ナレッジ保存',
            '情報源の記載': '決定事項を`.forge/knowledge/`に保存',
          },
          {
            '項目': 'MCPサーバー',
            '情報源の記載': 'stdioで12個のツール',
          },
          {
            '項目': 'ダッシュボード',
            '情報源の記載': 'エージェント、タスク、ロックを表示する端末画面',
          },
        ],
        note: 'ハードウェア要件の記載はありません。',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'データの流れと安全性',
        content: [
          '**[プライバシーポリシー](https://nxtg.ai/legal/privacy-policy)は、本ツールは手元のマシンで動き、ネットワーク通信、テレメトリ、データ収集はないとしています。** 一方READMEには任意のOpenAIエンジンがあり、その性質上OpenAIへリクエストを送ります。コーディングエージェントも各社の規約に従ってコードを提供元へ送ります。',
          'Forgeは`.forge/state.json`の権限でエージェントにタスクを渡します。1.8.8のリリースノートは、信頼できるプロジェクトでのみ使い、先に`agent_permissions`を確認するよう勧めています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumは通信内容を検査していません。データの扱いに関する記述は開発元の説明です。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**すでに複数のコーディングエージェントを併用**している開発者。',
          '**タスク履歴と決定メモをコードのそばに残したい**チーム。',
          '**アルファ版とバージョン固定に慣れた**ターミナル利用者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**ローカルモデル。** 計画エンジンやエージェントをローカルモデルで動かす方法は、ドキュメントに見つかりませんでした。',
          '**負荷時の挙動。** ロックとコミットは試していません。',
          '**Windows。** アーカイブとWSLの案内以上のことは不明です。',
          '**開発元のテスト。** 第三者による再現はしていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '代替ツールとの比較',
        columns: [
          'ツール',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Emdash](/ja/power-local-llm/emdash-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': '無料／Apache-2.0',
            '主な違い': 'git worktreeでエージェントCLIを並列実行するデスクトップアプリ',
          },
          {
            'ツール': '[Codeg](/ja/power-local-llm/codeg-review)',
            '対応環境': 'デスクトップ、サーバー、Docker',
            '価格・ライセンス': '無料／Apache-2.0',
            '主な違い': '複数のコーディングエージェントをまとめて使う作業環境',
          },
          {
            'ツール': '[CloudCLI](/ja/power-local-llm/cloud-cli-review)',
            '対応環境': 'Webとデスクトップ',
            '価格・ライセンス': 'フリーミアム／AGPL-3.0',
            '主な違い': 'エージェントCLIのGUI。有料ホスティングあり',
          },
        ],
        note: 'いずれもForgeと実際に使い比べてはいません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'どのAIツールに対応していますか？',
            a: 'READMEはClaude Code、Codex CLI、Antigravity CLI（`agy`）を挙げています。CodexはMCPサーバーの登録もできます。',
          },
          {
            q: 'APIキーは必要ですか？',
            a: 'ルールベースの計画には不要です。OpenAIエンジンにはキーが必要で、各エージェントにもそれぞれの契約が要ります。',
          },
          {
            q: '本体とプラグインの違いは？',
            a: '本体は共有状態を管理します。プラグインはClaude Code内にコマンド、スキル、保護フックを追加します。',
          },
          {
            q: '削除するには？',
            a: '`forge uninstall`コマンドがあり、必要に応じてプロジェクトのデータも削除できます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Forge Orchestratorは、複数のコーディングエージェントが互いを知らずに作業する状況を防ぐ、活発に更新されているオープンソースの試みです。ロックでできないことをREADMEが率直に書いている点も特徴です。防護柵ではなく共有の掲示板と考え、コミットを小さくし、権限を確認し、最新版を使ってください。強制的な分離が必要ならgit worktreeやブランチを分けるべきです。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Forge product page](https://forge.nxtg.ai): 開発段階、ライセンス、対応環境, 2026年12月25日に確認.',
          '[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): インストール、機能、ロック, 2026年12月25日に確認.',
          '[Release v1.8.8](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.8.8): セキュリティ変更とダウンロード, 2026年12月25日に確認.',
          '[Advisory GHSA-p6pq-2688-r6g4](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4): `.env`の深刻な脆弱性, 2026年12月25日に確認.',
          '[Advisory GHSA-pgjh-24vm-gv4p](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p): リンクとpod名の問題, 2026年12月25日に確認.',
          '[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): 自動コミットと権限の既定値, 2026年12月25日に確認.',
          '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): 開発元によるデータの説明, 2026年12月25日に確認.',
          '[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Homebrewでの導入, 2026年12月25日に確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Emdashレビュー](/ja/power-local-llm/emdash-review): git worktreeでのエージェント並列作業。',
          '[Codegレビュー](/ja/power-local-llm/codeg-review): 複数エージェント用の作業環境。',
          '[CloudCLIレビュー](/ja/power-local-llm/cloud-cli-review): エージェントCLI向けのWeb・デスクトップ画面。',
          '[ローカルLLMソフトウェア一覧](/ja/directory): ローカルAIツールの総合カタログ.',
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
    title: 'Forge Orchestrator：README称锁不阻止写入',
    seoTitle: 'Forge Orchestrator：README称锁不阻止写入',
    intro: '[Forge Orchestrator](https://forge.nxtg.ai) 是 NXTG.AI 用 Rust 编写的免费开源命令行工具，为在同一仓库中工作的编程智能体提供共享任务看板、文件锁和知识库。本文依据 README、源代码、版本说明和相关政策（2026年12月25日查阅）；PromptQuorum 未安装或测试该工具。',
    metaDescription: 'Forge Orchestrator 为编程智能体提供任务看板和文件锁，但锁并不阻止写入文件。1.8.8 版修复了一个高危漏洞。使用前请先阅读这些限制。',
    twitterDescription: 'Forge Orchestrator 评测：文件锁实际能做什么、1.8.8 的安全修复，以及安装脚本会改动什么。',
    audience: '同时使用 Claude Code 与 Codex CLI 或 Antigravity CLI、想了解协调层能保证什么和不能保证什么的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'forge orchestrator 评测',
    targetKeywords: [
      'forge orchestrator 评测',
      'nxtg forge orchestrator',
      'forge mcp 服务器',
      '多智能体 文件锁',
      'claude code codex 编排',
      'forge 安装',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Forge Orchestrator 是供在同一份代码上使用多个 AI 编程智能体的人使用的协调工具。** **目前处于 alpha 阶段，被协调的智能体是各自独立、需要各自模型账户的产品。**',
    quickAnswerTop: {
      zh: {
        question: '文件锁能阻止智能体互相覆盖吗？',
        answer: '不能。[README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works) 说明，锁管理的是认领而不是编辑：任务认领可能被拒绝，但任何工具都不会被阻止写入文件。',
        bullets: [
          '自主运行的 `forge run` 既不检查重叠，也不记录锁。',
          '锁没有超时，已退出进程留下的锁会一直存在。',
          '同一瞬间发出的两个认领可能都成功。',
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
        label: 'Forge Orchestrator 是什么',
        anchor: 'what-is-forge-orchestrator',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '协调哪些内容',
        anchor: 'how-it-works',
      },
      {
        label: '数据流向与安全',
        anchor: 'data-and-security',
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
        label: '替代方案对比',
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
            text: 'Forge Orchestrator 是一个 Rust 单文件程序，把多个编程智能体的任务、决策和锁记录保存在 `.forge` 文件夹中。',
          },
          {
            type: 'plain-terms',
            text: '它像一份带备注的共享待办清单，供你的 AI 工具读取和更新。',
          },
        ],
        items: [
          '维护情况：1.8.8 版发布于 2026年12月24日，无需停更警告。',
          '阶段：项目自称处于 alpha，没有服务承诺，接口可能变化。',
          '许可证：自 1.8.2 起为 Apache-2.0；1.4.2 至 1.8.1 仍为 FSL-1.1-ALv2。',
          '开发方：NXTG.AI LLC，自述为位于美国的单一创始人公司。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据项目公开资料（2026年12月25日查阅）。PromptQuorum 未运行该工具。项目公布的测试通过结果由开发方自己的组织完成。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Forge Orchestrator 之前',
        content: '**在重要仓库中使用前，请升级到 1.8.8，并了解安装脚本会改动什么。**',
        items: [
          '安全：一份[高危安全公告](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4)称，1.8.7 及更早版本中，项目的 `.env` 文件可能使 forge 启动的程序运行该项目中的代码。[另一份公告](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p)涉及 1.8.6 及更早版本的链接和 pod 名称。',
          '一行安装命令会做什么：在 shell 配置文件中加入 PATH 行；若存在 `claude` CLI，还会向 Claude Code 添加 nxtg-forge 插件市场及其配套插件。README 给出了关闭这两项的环境变量。',
          '需要检查的默认值：[源代码](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs)显示每完成一个任务会自动执行 git 提交。',
          '权限：默认为 `safe`；设为 `yolo` 时智能体无需询问即可行动。',
          '替代方案：[Emdash](/zh/power-local-llm/emdash-review)、[Codeg](/zh/power-local-llm/codeg-review) 和 [CloudCLI](/zh/power-local-llm/cloud-cli-review) 为编程智能体提供图形界面。',
          '本页补充内容：把锁的局限、安全公告和默认值放在一处。',
        ],
        note: '查阅于 2026年12月25日。',
      },
      overview: {
        id: 'what-is-forge-orchestrator',
        title: 'Forge Orchestrator 是什么',
        content: [
          '**它要解决的问题是：多个 AI 编程工具在没有共享状态的情况下修改同一仓库。** 它把需求文档拆成带依赖关系的任务，记录谁占用哪些文件，并为之后的会话保存决策。',
          'Claude Code 通过 MCP 连接，Codex CLI 和 Antigravity CLI（`agy`）负责执行任务。配套插件和浏览器面板 Forge UI 单独发布。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '获取方式',
        content: [
          '**需在终端中安装，二进制文件附在 GitHub 版本发布页。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': '安装脚本（macOS、Linux）',
            '获取方式': '`curl -fsSL https://forge.nxtg.ai/install.sh | sh`',
          },
          {
            '选项': 'Homebrew',
            '获取方式': '`brew tap nxtg-ai/tap && brew install forge`',
          },
          {
            '选项': 'Cargo',
            '获取方式': '`cargo install forge-orchestrator --locked`',
          },
          {
            '选项': '手动下载',
            '获取方式': '适用于 Linux、macOS 和 Windows 的[发布文件](https://github.com/nxtg-ai/forge-orchestrator/releases)',
          },
          {
            '选项': '官网',
            '获取方式': '[forge.nxtg.ai](https://forge.nxtg.ai)',
          },
          {
            '选项': '源代码',
            '获取方式': '[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator)，Apache-2.0',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[NXTG.AI 隐私政策](https://nxtg.ai/legal/privacy-policy)',
          },
        ],
        note: '虽然发布了 Windows 压缩包，但产品页面称暂不支持原生 Windows，建议使用 WSL。',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: '协调哪些内容',
        content: [
          '**状态保存在项目内的文件中，没有常驻进程和数据库。**',
        ],
        columns: [
          '主题',
          '来源的说法',
        ],
        rows: [
          {
            '主题': '任务规划',
            '来源的说法': '根据需求文档或 README 生成带依赖关系的任务列表',
          },
          {
            '主题': '规划引擎',
            '来源的说法': '规则引擎（免费）或 OpenAI（需要 API 密钥）',
          },
          {
            '主题': '偏离检测',
            '来源的说法': '将完成的任务与需求对比，需要 OpenAI 引擎',
          },
          {
            '主题': '知识库',
            '来源的说法': '决策保存在 `.forge/knowledge/`',
          },
          {
            '主题': 'MCP 服务器',
            '来源的说法': '通过 stdio 提供 12 个工具',
          },
          {
            '主题': '面板',
            '来源的说法': '在终端显示智能体、任务和锁状态',
          },
        ],
        note: '未说明硬件要求。',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: '数据流向与安全',
        content: [
          '**[隐私政策](https://nxtg.ai/legal/privacy-policy)称该工具在你的电脑上运行，没有网络请求、遥测或数据收集。** README 同时介绍了可选的 OpenAI 引擎，它按设计会向 OpenAI 发送请求；编程智能体也会按各自条款把代码发送给其服务商。',
          'Forge 按 `.forge/state.json` 中保存的权限把任务交给智能体。1.8.8 版本说明建议只在可信项目中运行，并先检查 `agent_permissions`。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未检查网络流量，有关数据处理的说法来自开发方。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**已经同时使用多个编程智能体**处理同一仓库的开发者。',
          '**希望把任务记录和决策笔记**放在代码旁的团队。',
          '**习惯终端**、能接受 alpha 软件并固定版本的用户。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**本地模型。** 未找到让规划引擎或智能体使用本地模型的文档说明。',
          '**高负载表现。** 未实际尝试锁和提交行为。',
          '**Windows。** 除压缩包和 WSL 建议外，支持情况不明确。',
          '**开发方的测试。** 未经独立复现。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '替代方案对比',
        columns: [
          '工具',
          '支持平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Emdash](/zh/power-local-llm/emdash-review)',
            '支持平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '在 git worktree 中并行运行智能体 CLI 的桌面应用',
          },
          {
            '工具': '[Codeg](/zh/power-local-llm/codeg-review)',
            '支持平台': '桌面、服务器、Docker',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '同时运行多个编程智能体的工作区',
          },
          {
            '工具': '[CloudCLI](/zh/power-local-llm/cloud-cli-review)',
            '支持平台': '网页和桌面',
            '价格 / 许可证': '免费增值 / AGPL-3.0',
            '主要区别': '智能体 CLI 的图形界面，另有付费托管',
          },
        ],
        note: '以上工具均未与 Forge 做过实际使用对比。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '支持哪些 AI 工具？',
            a: 'README 列出 Claude Code、Codex CLI 和 Antigravity CLI（`agy`）。Codex 也可以注册 MCP 服务器。',
          },
          {
            q: '需要 API 密钥吗？',
            a: '规则引擎不需要。OpenAI 引擎需要密钥，各编程智能体也需要各自的访问权限。',
          },
          {
            q: '主程序和插件有什么区别？',
            a: '主程序保存共享状态；插件在 Claude Code 内增加命令、技能和防护钩子。',
          },
          {
            q: '如何卸载？',
            a: '程序提供 `forge uninstall` 命令，也可选择删除项目数据。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Forge Orchestrator 是一个更新活跃的开源尝试，让多个编程智能体不再彼此盲目工作，其 README 也坦率说明了文件锁做不到什么。请把它当作共享公告板而非护栏：提交要小、检查权限、使用最新版本。如果需要强制隔离，应使用独立的 git worktree 或分支。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Forge product page](https://forge.nxtg.ai): 阶段、许可证和平台说明, 2026年12月25日查阅.',
          '[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): 安装、功能和文件锁, 2026年12月25日查阅.',
          '[Release v1.8.8](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.8.8): 安全改动和下载, 2026年12月25日查阅.',
          '[Advisory GHSA-p6pq-2688-r6g4](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4): 高危 `.env` 问题, 2026年12月25日查阅.',
          '[Advisory GHSA-pgjh-24vm-gv4p](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p): 链接和 pod 名称问题, 2026年12月25日查阅.',
          '[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): 自动提交和权限默认值, 2026年12月25日查阅.',
          '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): 开发方的数据处理说明, 2026年12月25日查阅.',
          '[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Homebrew 安装, 2026年12月25日查阅.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Emdash 评测](/zh/power-local-llm/emdash-review): 在 git worktree 中并行运行智能体。',
          '[Codeg 评测](/zh/power-local-llm/codeg-review): 多智能体工作区。',
          '[CloudCLI 评测](/zh/power-local-llm/cloud-cli-review): 智能体 CLI 的网页和桌面界面。',
          '[本地 LLM 软件目录](/zh/directory): 本地 AI 工具完整目录.',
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
    title: 'Forge Orchestrator: الأقفال لا تمنع الكتابة وفق README',
    seoTitle: 'Forge Orchestrator: الأقفال لا تمنع الكتابة وفق README',
    intro: '[Forge Orchestrator](https://forge.nxtg.ai) أداة سطر أوامر مجانية مفتوحة المصدر بلغة Rust من NXTG.AI، تمنح وكلاء البرمجة العاملين على المستودع نفسه لوحة مهام مشتركة وأقفال ملفات ومخزن معرفة. تستند هذه المراجعة إلى ملف README والشيفرة وملاحظات الإصدار والسياسات كما اطُّلع عليها في 25 ديسمبر 2026؛ ولم تثبّتها PromptQuorum ولم تختبرها.',
    metaDescription: 'يمنح Forge Orchestrator وكلاء البرمجة لوحة مهام وأقفال ملفات، لكن القفل لا يمنع الكتابة. ويعالج الإصدار 1.8.8 ثغرة عالية الخطورة.',
    twitterDescription: 'مراجعة Forge Orchestrator: ما تفعله أقفال الملفات فعلًا، وإصلاح الأمان في 1.8.8، وما يغيّره سكربت التثبيت.',
    audience: 'المطورون الذين يستخدمون Claude Code مع Codex CLI أو Antigravity CLI ويريدون معرفة ما تضمنه طبقة التنسيق وما لا تضمنه.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة forge orchestrator',
    targetKeywords: [
      'مراجعة forge orchestrator',
      'nxtg forge orchestrator',
      'خادم forge mcp',
      'أقفال ملفات للوكلاء المتعددين',
      'تنسيق claude code و codex',
      'تثبيت forge',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Forge Orchestrator أداة تنسيق لمن يستخدم أكثر من وكيل برمجة بالذكاء الاصطناعي على الشيفرة نفسها.** **وهي في مرحلة ألفا، والوكلاء الذين تنسقهم منتجات مستقلة بحسابات نماذج خاصة بها.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تمنع أقفال الملفات الوكلاء من الكتابة فوق عمل بعضهم؟',
        answer: 'لا. يذكر [ملف README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works) أن القفل يضبط حجز المهام لا التعديلات: قد يُرفض حجز مهمة، لكن لا تُمنع أي أداة من الكتابة في الملف.',
        bullets: [
          'التشغيل الذاتي `forge run` لا يفحص التداخل ولا يسجل أقفالًا.',
          'لا تنتهي صلاحية القفل، فيبقى قفل العملية المتوقفة.',
          'قد ينجح حجزان يقعان في اللحظة نفسها.',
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
        label: 'ما هو Forge Orchestrator؟',
        anchor: 'what-is-forge-orchestrator',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما الذي ينسقه',
        anchor: 'how-it-works',
      },
      {
        label: 'تدفق البيانات والأمان',
        anchor: 'data-and-security',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نستطع التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'البدائل والمنافسون',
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
            text: 'Forge Orchestrator ملف تنفيذي واحد بلغة Rust يحفظ مهام عدة وكلاء برمجة وقراراتهم وأقفالهم في مجلد `.forge`.',
          },
          {
            type: 'plain-terms',
            text: 'يشبه قائمة مهام مشتركة مع ملاحظات تقرؤها أدوات الذكاء الاصطناعي لديك وتحدّثها.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.8.8 في 24 ديسمبر 2026، فلا حاجة إلى تحذير من توقف المشروع.',
          'المرحلة: يصف المشروع نفسه بأنه ألفا، دون اتفاقية خدمة ومع واجهات قد تتغير.',
          'الترخيص: Apache-2.0 منذ الإصدار 1.8.2، وتبقى الإصدارات 1.4.2 إلى 1.8.1 تحت FSL-1.1-ALv2.',
          'الجهة المطورة: NXTG.AI LLC، وتصف نفسها بأنها شركة بمؤسس واحد مقرها الولايات المتحدة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يستند إلى مواد المشروع العامة كما اطُّلع عليها في 25 ديسمبر 2026. لم تشغّل PromptQuorum الأداة. ونتائج الاختبار الناجحة المعلنة أجرتها منظمة المطور نفسها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Forge Orchestrator',
        content: '**حدّث إلى 1.8.8 واقرأ ما يغيّره المثبّت قبل استخدامه في مستودع مهم.**',
        items: [
          'الأمان: يذكر [تنبيه عالي الخطورة](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4) أنه حتى الإصدار 1.8.7 كان ملف `.env` الخاص بمشروع قادرًا على جعل البرامج التي يشغّلها forge تنفّذ شيفرة من ذلك المشروع. ويتناول [تنبيه ثانٍ](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p) الروابط وأسماء pods حتى 1.8.6.',
          'ما يفعله التثبيت بسطر واحد: يضيف سطر PATH إلى ملفات الصدفة، ويضيف إلى Claude Code متجر nxtg-forge وإضافته المرافقة إن وُجدت أداة `claude`. ويذكر README متغيرات توقف الأمرين.',
          'إعداد يجب فحصه: وفق [الشيفرة](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs) يُنفَّذ git commit تلقائي بعد كل مهمة منجزة.',
          'الصلاحيات: الافتراضي `safe`، ومع `yolo` يتصرف الوكيل دون سؤال.',
          'البدائل: توفر [Emdash](/ar/power-local-llm/emdash-review) و[Codeg](/ar/power-local-llm/codeg-review) و[CloudCLI](/ar/power-local-llm/cloud-cli-review) بيئة رسومية لوكلاء البرمجة.',
          'ما تضيفه هذه الصفحة: حدود الأقفال والتنبيهات الأمنية والإعدادات الافتراضية في مكان واحد.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-forge-orchestrator',
        title: 'ما هو Forge Orchestrator؟',
        content: [
          '**وُجدت الأداة لحل مشكلة واحدة: عدة أدوات برمجة تعدّل المستودع نفسه دون حالة مشتركة.** فهي تقسم المواصفات إلى مهام مترابطة، وتسجل من يحجز أي ملفات، وتحفظ القرارات للجلسات اللاحقة.',
          'يتصل Claude Code عبر MCP، وينفّذ Codex CLI وAntigravity CLI (`agy`) المهام. وتصدر إضافة مرافقة ولوحة المتصفح Forge UI كلٌّ على حدة.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'طرق الحصول عليه',
        content: [
          '**يُثبَّت من الطرفية، والملفات التنفيذية مرفقة بإصدارات GitHub.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'سكربت التثبيت (macOS وLinux)',
            'طريقة الحصول عليه': '`curl -fsSL https://forge.nxtg.ai/install.sh | sh`',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول عليه': '`brew tap nxtg-ai/tap && brew install forge`',
          },
          {
            'الخيار': 'Cargo',
            'طريقة الحصول عليه': '`cargo install forge-orchestrator --locked`',
          },
          {
            'الخيار': 'تنزيل يدوي',
            'طريقة الحصول عليه': '[ملفات الإصدارات](https://github.com/nxtg-ai/forge-orchestrator/releases) لأنظمة Linux وmacOS وWindows',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[forge.nxtg.ai](https://forge.nxtg.ai)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator)، Apache-2.0',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[خصوصية NXTG.AI](https://nxtg.ai/legal/privacy-policy)',
          },
        ],
        note: 'يُنشر أرشيف لنظام Windows، لكن صفحة المنتج تقول إن Windows الأصلي غير مدعوم بعد وتحيل إلى WSL.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'ما الذي ينسقه',
        content: [
          '**تُحفظ الحالة في ملفات داخل المشروع، دون خدمة خلفية أو قاعدة بيانات.**',
        ],
        columns: [
          'الموضوع',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'الموضوع': 'تخطيط المهام',
            'ما تقوله المصادر': 'ينشئ قائمة مهام مترابطة من المواصفات أو README',
          },
          {
            'الموضوع': 'محرك التخطيط',
            'ما تقوله المصادر': 'قائم على القواعد (مجاني) أو OpenAI (يحتاج مفتاح API)',
          },
          {
            'الموضوع': 'كشف الانحراف',
            'ما تقوله المصادر': 'يقارن المهام المنجزة بالمواصفات، ويتطلب OpenAI',
          },
          {
            'الموضوع': 'مخزن المعرفة',
            'ما تقوله المصادر': 'يحفظ القرارات في `.forge/knowledge/`',
          },
          {
            'الموضوع': 'خادم MCP',
            'ما تقوله المصادر': '12 أداة عبر stdio',
          },
          {
            'الموضوع': 'لوحة المتابعة',
            'ما تقوله المصادر': 'عرض طرفي للوكلاء والمهام والأقفال',
          },
        ],
        note: 'لا تُذكر متطلبات عتاد.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'تدفق البيانات والأمان',
        content: [
          '**تقول [سياسة الخصوصية](https://nxtg.ai/legal/privacy-policy) إن الأداة تعمل على جهازك دون اتصالات شبكية أو قياس عن بُعد أو جمع بيانات.** ويوثّق README أيضًا محرك OpenAI اختياريًا يرسل بطبيعته طلبات إلى OpenAI، كما يرسل وكلاء البرمجة شيفرتك إلى مزوديهم وفق شروطهم.',
          'يسلّم Forge المهام إلى الوكلاء بالصلاحيات المحفوظة في `.forge/state.json`. وتنصح ملاحظات 1.8.8 بتشغيله في المشاريع الموثوقة فقط وفحص `agent_permissions` أولًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تفحص PromptQuorum حركة الشبكة، وما ورد عن التعامل مع البيانات هو قول المطور.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون الذين يتنقلون بين عدة وكلاء برمجة** في مستودع واحد.',
          '**الفرق التي تريد سجل مهام وملاحظات قرارات** بجوار الشيفرة.',
          '**مستخدمو الطرفية** المرتاحون لبرمجيات ألفا وتثبيت الإصدارات.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نستطع التحقق منه',
        items: [
          '**النماذج المحلية.** لم نجد خيارًا موثقًا لتشغيل التخطيط أو الوكلاء على نموذج محلي.',
          '**السلوك تحت الضغط.** لم تُجرَّب الأقفال ولا عمليات commit.',
          '**Windows.** لا يتضح الدعم بما يتجاوز الأرشيف ونصيحة WSL.',
          '**اختبار المطور.** لم يُعَد إنتاجه بشكل مستقل.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل والمنافسون',
        columns: [
          'الأداة',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[Emdash](/ar/power-local-llm/emdash-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'تطبيق مكتبي يشغّل أدوات الوكلاء بالتوازي في git worktrees',
          },
          {
            'الأداة': '[Codeg](/ar/power-local-llm/codeg-review)',
            'المنصات': 'سطح المكتب والخادم وDocker',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'بيئة تجمع عدة وكلاء برمجة',
          },
          {
            'الأداة': '[CloudCLI](/ar/power-local-llm/cloud-cli-review)',
            'المنصات': 'الويب وسطح المكتب',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / AGPL-3.0',
            'الفرق الرئيسي': 'واجهة رسومية للوكلاء مع استضافة مدفوعة',
          },
        ],
        note: 'لم يُقارَن أي منها مع Forge أثناء الاستخدام.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'مع أي أدوات ذكاء اصطناعي يعمل؟',
            a: 'يذكر README كلًا من Claude Code وCodex CLI وAntigravity CLI (`agy`). ويمكن لـ Codex أيضًا تسجيل خادم MCP.',
          },
          {
            q: 'هل أحتاج إلى مفتاح API؟',
            a: 'ليس لمحرك القواعد. أما محرك OpenAI فيحتاج مفتاحًا، ولكل وكيل برمجة وصوله الخاص.',
          },
          {
            q: 'ما الفرق بين الأداة والإضافة؟',
            a: 'تحفظ الأداة الحالة المشتركة، وتضيف الإضافة أوامر ومهارات وخطافات حماية داخل Claude Code.',
          },
          {
            q: 'كيف أزيلها؟',
            a: 'توفر الأداة الأمر `forge uninstall`، ويمكنه حذف بيانات المشروع أيضًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Forge Orchestrator محاولة مفتوحة المصدر ذات إصدارات نشطة لمنع وكلاء البرمجة من العمل دون علم ببعضهم، ويوضح README بصراحة ما لا تفعله الأقفال. تعامل معها كلوحة إعلانات مشتركة لا كحاجز: اجعل عمليات commit صغيرة، وراجع الصلاحيات، واستخدم أحدث إصدار. وإن احتجت عزلًا مفروضًا فاستخدم worktrees أو فروعًا منفصلة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Forge product page](https://forge.nxtg.ai): المرحلة والترخيص والمنصات, اطُّلع عليه في 25 ديسمبر 2026.',
          '[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): التثبيت والميزات والأقفال, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Release v1.8.8](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.8.8): تغييرات الأمان والتنزيلات, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Advisory GHSA-p6pq-2688-r6g4](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4): ثغرة `.env` عالية الخطورة, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Advisory GHSA-pgjh-24vm-gv4p](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p): مشكلة الروابط وأسماء pods, اطُّلع عليه في 25 ديسمبر 2026.',
          '[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): الإعدادات الافتراضية للـ commit والصلاحيات, اطُّلع عليه في 25 ديسمبر 2026.',
          '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): قول المطور عن البيانات, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): التثبيت عبر Homebrew, اطُّلع عليه في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Emdash](/ar/power-local-llm/emdash-review): عمل الوكلاء بالتوازي في git worktrees.',
          '[مراجعة Codeg](/ar/power-local-llm/codeg-review): بيئة لتشغيل عدة وكلاء.',
          '[مراجعة CloudCLI](/ar/power-local-llm/cloud-cli-review): واجهة ويب وسطح مكتب لأدوات الوكلاء.',
          '[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Forge Orchestrator: README상 잠금은 쓰기 허용',
    seoTitle: 'Forge Orchestrator: README상 잠금은 쓰기 허용',
    intro: '[Forge Orchestrator](https://forge.nxtg.ai)는 NXTG.AI가 Rust로 만든 무료 오픈소스 명령줄 도구입니다. 같은 저장소에서 일하는 코딩 에이전트에 공유 작업 보드, 파일 잠금, 지식 저장소를 제공합니다. 이 글은 README, 소스 코드, 릴리스 노트, 정책 문서(2026년 12월 25일 확인)를 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Forge Orchestrator는 코딩 에이전트에 작업 보드와 파일 잠금을 제공하지만 잠금이 파일 쓰기를 막지는 않습니다. 1.8.8은 심각한 취약점을 고쳤습니다.',
    twitterDescription: 'Forge Orchestrator 리뷰: 파일 잠금의 실제 역할, 1.8.8 보안 수정, 설치 스크립트가 바꾸는 내용을 정리했습니다.',
    audience: 'Claude Code를 Codex CLI나 Antigravity CLI와 함께 쓰며 조율 계층이 무엇을 보장하고 무엇을 보장하지 않는지 알고 싶은 개발자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'forge orchestrator 리뷰',
    targetKeywords: [
      'forge orchestrator 리뷰',
      'nxtg forge orchestrator',
      'forge mcp 서버',
      '멀티 에이전트 파일 잠금',
      'claude code codex 연동',
      'forge 설치',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Forge Orchestrator는 같은 코드에 AI 코딩 에이전트를 둘 이상 쓰는 사람을 위한 조율 도구입니다.** **알파 단계이며, 조율 대상 에이전트는 각자 모델 계정이 필요한 별도 제품입니다.**',
    quickAnswerTop: {
      ko: {
        question: '파일 잠금이 에이전트끼리 덮어쓰는 것을 막습니까?',
        answer: '아닙니다. [README](https://github.com/nxtg-ai/forge-orchestrator#how-file-locking-works)에 따르면 잠금은 편집이 아니라 작업 점유를 관리합니다. 작업 점유는 거부될 수 있지만 어떤 도구도 파일 쓰기가 차단되지는 않습니다.',
        bullets: [
          '자율 실행인 `forge run`은 중복을 확인하지 않고 잠금도 기록하지 않습니다.',
          '잠금에는 만료 시간이 없어 중단된 프로세스의 잠금이 남습니다.',
          '같은 순간의 점유 요청 두 건이 모두 성공할 수 있습니다.',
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
        label: 'Forge Orchestrator란',
        anchor: 'what-is-forge-orchestrator',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '조율하는 항목',
        anchor: 'how-it-works',
      },
      {
        label: '데이터 흐름과 안전',
        anchor: 'data-and-security',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 점',
        anchor: 'who-should-not-use',
      },
      {
        label: '대안 비교',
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
            text: 'Forge Orchestrator는 여러 코딩 에이전트의 작업, 결정, 잠금 기록을 `.forge` 폴더에 보관하는 Rust 단일 바이너리입니다.',
          },
          {
            type: 'plain-terms',
            text: 'AI 도구들이 읽고 갱신하는, 메모가 달린 공유 할 일 목록과 같습니다.',
          },
        ],
        items: [
          '유지보수: 1.8.8 버전이 2026년 12월 24일에 나와 방치 경고 대상이 아닙니다.',
          '단계: 프로젝트가 스스로 알파라고 밝히며 서비스 수준 보장이 없고 인터페이스가 바뀔 수 있습니다.',
          '라이선스: 1.8.2부터 Apache-2.0이며 1.4.2~1.8.1은 FSL-1.1-ALv2로 남아 있습니다.',
          '개발사: NXTG.AI LLC로, 미국에 있는 1인 창업 회사라고 설명합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공개 자료(2026년 12월 25일 확인)를 근거로 합니다. PromptQuorum은 도구를 실행하지 않았습니다. 발표된 테스트 통과 결과는 개발사 조직이 직접 수행한 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Forge Orchestrator 설치 전에 확인할 점',
        content: '**중요한 저장소에서 쓰기 전에 1.8.8로 올리고 설치 프로그램이 바꾸는 내용을 확인하십시오.**',
        items: [
          '보안: [심각도 높음 권고](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4)에 따르면 1.8.7까지는 프로젝트의 `.env` 파일이 forge가 실행하는 프로그램으로 하여금 해당 프로젝트의 코드를 실행하게 할 수 있었습니다. [두 번째 권고](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p)는 1.8.6까지의 링크와 pod 이름 문제입니다.',
          '한 줄 설치가 하는 일: 셸 설정 파일에 PATH 줄을 추가하고, `claude` CLI가 있으면 Claude Code에 nxtg-forge 마켓플레이스와 보조 플러그인을 추가합니다. README에 둘 다 끄는 환경 변수가 있습니다.',
          '확인할 기본값: [소스 코드](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs)상 작업이 끝날 때마다 git 자동 커밋이 켜져 있습니다.',
          '권한: 기본값은 `safe`이며 `yolo`면 에이전트가 묻지 않고 실행합니다.',
          '대안: [Emdash](/ko/power-local-llm/emdash-review), [Codeg](/ko/power-local-llm/codeg-review), [CloudCLI](/ko/power-local-llm/cloud-cli-review)는 코딩 에이전트용 그래픽 작업 환경입니다.',
          '이 페이지의 추가 정보: 잠금의 한계, 보안 권고, 기본값을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 한국어 문서는 확인하지 못했으므로 절차는 영어 원문을 보십시오.',
      },
      overview: {
        id: 'what-is-forge-orchestrator',
        title: 'Forge Orchestrator란',
        content: [
          '**해결하려는 문제는 하나입니다. 여러 AI 도구가 상태를 공유하지 않은 채 같은 저장소를 고치는 상황입니다.** 명세를 의존 관계가 있는 작업으로 나누고, 누가 어떤 파일을 맡았는지 기록하며, 결정을 다음 세션에 남깁니다.',
          'Claude Code는 MCP로 연결되고 Codex CLI와 Antigravity CLI(`agy`)는 작업을 실행합니다. 보조 플러그인과 브라우저 대시보드 Forge UI는 따로 배포됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '설치 방법',
        content: [
          '**터미널에서 설치하며 바이너리는 GitHub 릴리스에 첨부됩니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': '설치 스크립트(macOS, Linux)',
            '설치 방법': '`curl -fsSL https://forge.nxtg.ai/install.sh | sh`',
          },
          {
            '항목': 'Homebrew',
            '설치 방법': '`brew tap nxtg-ai/tap && brew install forge`',
          },
          {
            '항목': 'Cargo',
            '설치 방법': '`cargo install forge-orchestrator --locked`',
          },
          {
            '항목': '수동 다운로드',
            '설치 방법': 'Linux, macOS, Windows용 [릴리스 파일](https://github.com/nxtg-ai/forge-orchestrator/releases)',
          },
          {
            '항목': '웹사이트',
            '설치 방법': '[forge.nxtg.ai](https://forge.nxtg.ai)',
          },
          {
            '항목': '소스 코드',
            '설치 방법': '[nxtg-ai/forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator), Apache-2.0',
          },
          {
            '항목': '개인정보 처리방침',
            '설치 방법': '[NXTG.AI 처리방침](https://nxtg.ai/legal/privacy-policy)',
          },
        ],
        note: 'Windows용 압축 파일은 배포되지만 제품 페이지는 네이티브 Windows를 아직 지원하지 않는다며 WSL을 안내합니다.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: '조율하는 항목',
        content: [
          '**상태는 프로젝트 안의 파일에 저장되며 데몬이나 데이터베이스가 없습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '작업 계획',
            '출처의 설명': '명세나 README에서 의존 관계가 있는 작업 목록 생성',
          },
          {
            '항목': '계획 엔진',
            '출처의 설명': '규칙 기반(무료) 또는 OpenAI(API 키 필요)',
          },
          {
            '항목': '이탈 감지',
            '출처의 설명': '완료 작업을 명세와 비교, OpenAI 엔진 필요',
          },
          {
            '항목': '지식 저장소',
            '출처의 설명': '결정을 `.forge/knowledge/`에 저장',
          },
          {
            '항목': 'MCP 서버',
            '출처의 설명': 'stdio로 도구 12개',
          },
          {
            '항목': '대시보드',
            '출처의 설명': '에이전트, 작업, 잠금을 보여 주는 터미널 화면',
          },
        ],
        note: '하드웨어 요구 사항은 명시되어 있지 않습니다.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: '데이터 흐름과 안전',
        content: [
          '**[개인정보 처리방침](https://nxtg.ai/legal/privacy-policy)은 이 도구가 사용자 컴퓨터에서 네트워크 호출, 원격 측정, 데이터 수집 없이 실행된다고 밝힙니다.** README에는 선택형 OpenAI 엔진도 있으며 이 엔진은 구조상 OpenAI로 요청을 보냅니다. 코딩 에이전트도 각 약관에 따라 코드를 제공업체로 보냅니다.',
          'Forge는 `.forge/state.json`에 저장된 권한으로 에이전트에 작업을 넘깁니다. 1.8.8 릴리스 노트는 신뢰하는 프로젝트에서만 실행하고 먼저 `agent_permissions`를 확인하라고 권합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 네트워크 트래픽을 검사하지 않았으며 데이터 처리 설명은 개발사의 주장입니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**이미 여러 코딩 에이전트를 함께 쓰는** 개발자.',
          '**작업 기록과 결정 메모를 코드 옆에** 남기려는 팀.',
          '**알파 소프트웨어와 버전 고정에 익숙한** 터미널 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 점',
        items: [
          '**로컬 모델.** 계획 엔진이나 에이전트를 로컬 모델로 돌리는 방법은 문서에서 찾지 못했습니다.',
          '**부하 상황.** 잠금과 커밋 동작은 시험하지 않았습니다.',
          '**Windows.** 압축 파일과 WSL 안내 외에는 지원 여부가 불분명합니다.',
          '**개발사 테스트.** 독립적으로 재현되지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '대안 비교',
        columns: [
          '도구',
          '지원 플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Emdash](/ko/power-local-llm/emdash-review)',
            '지원 플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': 'git worktree에서 에이전트 CLI를 병렬 실행하는 데스크톱 앱',
          },
          {
            '도구': '[Codeg](/ko/power-local-llm/codeg-review)',
            '지원 플랫폼': '데스크톱, 서버, Docker',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '여러 코딩 에이전트를 함께 쓰는 작업 공간',
          },
          {
            '도구': '[CloudCLI](/ko/power-local-llm/cloud-cli-review)',
            '지원 플랫폼': '웹과 데스크톱',
            '가격 / 라이선스': '부분 유료 / AGPL-3.0',
            '주요 차이': '에이전트 CLI용 그래픽 화면, 유료 호스팅 제공',
          },
        ],
        note: '어느 것도 Forge와 실제 사용 비교를 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '어떤 AI 도구와 함께 씁니까?',
            a: 'README는 Claude Code, Codex CLI, Antigravity CLI(`agy`)를 명시합니다. Codex는 MCP 서버 등록도 가능합니다.',
          },
          {
            q: 'API 키가 필요합니까?',
            a: '규칙 기반 계획에는 필요 없습니다. OpenAI 엔진은 키가 필요하고 각 에이전트도 자체 이용 권한이 있어야 합니다.',
          },
          {
            q: '본체와 플러그인은 무엇이 다릅니까?',
            a: '본체는 공유 상태를 보관하고, 플러그인은 Claude Code 안에 명령, 스킬, 보호 훅을 더합니다.',
          },
          {
            q: '어떻게 제거합니까?',
            a: '`forge uninstall` 명령이 있으며 원하면 프로젝트 데이터도 지울 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Forge Orchestrator는 여러 코딩 에이전트가 서로 모른 채 작업하지 않게 하려는, 활발히 배포 중인 오픈소스 시도이며 README는 잠금이 못 하는 일을 솔직하게 밝힙니다. 안전장치보다는 공유 게시판으로 생각하고 커밋을 작게 하며 권한을 확인하고 최신 버전을 쓰십시오. 강제 격리가 필요하면 별도의 git worktree나 브랜치를 사용하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Forge product page](https://forge.nxtg.ai): 단계, 라이선스, 플랫폼, 2026년 12월 25일 확인.',
          '[forge-orchestrator repository](https://github.com/nxtg-ai/forge-orchestrator): 설치, 기능, 파일 잠금, 2026년 12월 25일 확인.',
          '[Release v1.8.8](https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.8.8): 보안 변경과 다운로드, 2026년 12월 25일 확인.',
          '[Advisory GHSA-p6pq-2688-r6g4](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-p6pq-2688-r6g4): 심각한 `.env` 문제, 2026년 12월 25일 확인.',
          '[Advisory GHSA-pgjh-24vm-gv4p](https://github.com/nxtg-ai/forge-orchestrator/security/advisories/GHSA-pgjh-24vm-gv4p): 링크와 pod 이름 문제, 2026년 12월 25일 확인.',
          '[state.rs](https://github.com/nxtg-ai/forge-orchestrator/blob/main/src/core/state.rs): 자동 커밋과 권한 기본값, 2026년 12월 25일 확인.',
          '[NXTG.AI privacy policy](https://nxtg.ai/legal/privacy-policy): 개발사의 데이터 설명, 2026년 12월 25일 확인.',
          '[Homebrew tap](https://github.com/nxtg-ai/homebrew-tap): Homebrew 설치, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Emdash 리뷰](/ko/power-local-llm/emdash-review): git worktree에서의 병렬 에이전트 작업.',
          '[Codeg 리뷰](/ko/power-local-llm/codeg-review): 여러 에이전트용 작업 공간.',
          '[CloudCLI 리뷰](/ko/power-local-llm/cloud-cli-review): 에이전트 CLI용 웹·데스크톱 화면.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
