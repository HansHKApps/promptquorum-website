// Splay Review (formerly Swarm Workspace Manager): workspaces for parallel coding agents on Linux
// Slug: swarm-workspace-manager-review
// Sources (all read 2026-12-25, no hands-on testing): splay.sh, GitHub splay-sh/splay (README, MANUAL, CHANGELOG, source of release v0.2.0, sandbox commits, issues #37 #50), penberg.org/blog/swarm.html.
// Added at the owner's request (no founder badge). Same project renamed from Swarm in 0.2.0. No local-model support is documented.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://github.com/splay-sh/splay',
    nugget: {"angle": "runs command-line coding agents side by side in git worktrees", "fact": "Splay is a free MIT-licensed Linux tool that runs command-line coding agents side by side, each workspace being a separate git worktree with persistent terminals.", "sourceUrl": "https://github.com/splay-sh/splay", "readDate": "2026-12-25"},
    title: 'Splay Review (Formerly Swarm): Parallel Coding Agents',
    seoTitle: 'Splay Review (Formerly Swarm): Parallel Coding Agents',
    intro: 'Splay, previously called Swarm, is a Linux tool that keeps several coding agents apart, each in its own git worktree and terminal session. Its website also advertises sandboxes, but the release you install today does not include them. This review is based on the official site and repository, read on 25 December 2026; PromptQuorum has not installed or tested Splay.',
    metaDescription: 'Splay is a free MIT-licensed Linux tool that runs command-line coding agents side by side, each workspace a git worktree with persistent terminals.',
    twitterDescription: 'Splay is a free MIT-licensed Linux tool that runs command-line coding agents side by side, each workspace a git worktree with persistent terminals.',
    audience: 'Linux developers who run several command-line coding agents at once and want to know what the released version contains',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Splay review',
    targetKeywords: [
      'Splay',
      'Splay review',
      'Swarm workspace manager',
      'splayctl',
      'git worktree coding agents',
      'parallel coding agents Linux',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
    ],
    leadAnswerBlock: '**Splay is a free MIT-licensed Linux tool that runs command-line coding agents side by side, each workspace being a separate git worktree with persistent terminals.** **The sandbox feature shown on splay.sh is not part of release 0.2.0, the version the install script downloads.**',
    quickAnswerTop: {
      en: {
        question: 'Does Splay sandbox my agents after a normal install?',
        answer: 'No. The sandbox commits are newer than release 0.2.0, so the installed version runs agents in ordinary worktrees with your user permissions.',
        bullets: [
          'Linux x86-64 only, glibc 2.39 or newer, GTK 4.',
          'Desktop app `splay` and command line `splayctl`.',
          'Runs any agent that works in a terminal.',
          'Renamed from Swarm in version 0.2.0.',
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
        label: 'Before You Install Splay',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Splay?',
        anchor: 'what-is',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'Where Your Code and Data Go',
        anchor: 'privacy',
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
            text: 'Splay gives every task its own copy of the code and its own terminal, so several coding agents do not overwrite each other.',
          },
          {
            type: 'plain-terms',
            text: 'Think of one desk per task: the agent works there, and you merge the result when you are done.',
          },
        ],
        items: [
          'Release 0.2.0 was published on 12 October 2026; the repository saw commits up to 13 November 2026.',
          'Works with Claude Code, Codex, OpenCode or any other command-line tool.',
          'Pull request actions call the GitHub command-line tool `gh`.',
          'The agents and their model services are separate; no local-model support is documented.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the official site, documentation and source read on 25 December 2026. PromptQuorum has not run Splay.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Splay',
        content: '**Four limits to check first.**',
        items: [
          'Sandboxing: the [sandbox commits](https://github.com/splay-sh/splay/commits/main/sandbox) came after [release 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0); do not rely on isolation from the installed version.',
          'Platform: Linux x86-64 only. [macOS support](https://github.com/splay-sh/splay/issues/37) is an open request.',
          'Install script: it pipes a download into your shell; it verifies a SHA-256 checksum, and reading the script first is still sensible.',
          'Coming from Swarm: stop running Swarm sessions before the first Splay start, which moves your stored state.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is Splay?',
        content: [
          '**It is a workspace manager: you register git repositories, create workspaces as git worktrees and run sessions inside them.** The [README](https://github.com/splay-sh/splay) describes its scope as narrower than tools that add editors or browsers.',
          'Sessions are real terminals built on `libghostty-vt`; you can detach and reattach without stopping the process.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install the latest release with one command, shown on the [official site](https://splay.sh): `curl -fsSL https://splay.sh/install.sh | sh`.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Install',
            Details: 'Shell script to `~/.local/bin`',
          },
          {
            Option: 'Build from source',
            Details: 'Needs Zig 0.15.2 and Rust',
          },
          {
            Option: 'Website',
            Details: '[splay.sh](https://splay.sh)',
          },
          {
            Option: 'Privacy policy',
            Details: 'None found on the website',
          },
          {
            Option: 'Source code',
            Details: '[GitHub](https://github.com/splay-sh/splay), MIT',
          },
          {
            Option: 'Version',
            Details: '0.2.0, published 12 October 2026',
          },
          {
            Option: 'Last upstream update',
            Details: '13 November 2026',
          },
        ],
        note: 'The tool is free. Coding agents you run inside it may need their own paid accounts.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          '**Described by the project; none of this was tested here.**',
        ],
        items: [
          '**Isolated worktrees.** Each workspace has its own checkout and branch.',
          '**Cloning.** Branch an existing workspace into a new one with one command.',
          '**Persistent sessions.** Detach with Ctrl-] and attach again, as the [manual](https://github.com/splay-sh/splay/blob/main/MANUAL.md) describes.',
          '**Several repositories.** Manage workspaces of multiple GitHub repositories in one place.',
          '**Shared Rust builds.** Workspaces of a Rust repository share one build directory.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Where Your Code and Data Go',
        content: [
          '**Repositories, worktrees and state stay on your machine.** In an [April 2026 post](https://penberg.org/blog/swarm.html) the author called the tool fully local with no telemetry; that predates the sandbox work.',
          'The coding agents you start send data wherever their own providers require, and `gh` talks to GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not monitored the network traffic of Splay.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Linux developers running several terminal agents** who want order without a full editor.',
          '**Command-line users** who like to script workspaces with `splayctl`.',
          '**Not for** macOS or Windows users, or anyone who needs a sandbox today.',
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
            App: '[Orca](/power-local-llm/orca-review)',
            Platforms: 'Mac, Windows, Linux, iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Adds diff review, browser and phone apps',
          },
          {
            App: '[Emdash](/power-local-llm/emdash-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Parallel agent CLIs locally or over SSH',
          },
          {
            App: '[Codeg](/power-local-llm/codeg-review)',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Workspace with desktop and server options',
          },
        ],
        note: 'Facts from each tool\'s directory entry; none was run side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Splay the same project as Swarm?',
            a: 'Yes. The README says Splay was previously called Swarm, and state is moved to the new folder on first start.',
          },
          {
            q: 'Does it include an AI model?',
            a: 'No. It manages workspaces and terminals; you bring your own agent.',
          },
          {
            q: 'Can I use it with local models?',
            a: 'The project documents no local-model support. That depends on the agent you run in a session.',
          },
          {
            q: 'Does it run on macOS?',
            a: 'Not in the released version; macOS support is an open request on GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'A deliberately small, open-source way to keep parallel agents apart on Linux. Take it for worktrees and persistent terminals, not for isolation: the advertised sandbox has not reached a release.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[splay.sh](https://splay.sh)',
          '[GitHub repository](https://github.com/splay-sh/splay)',
          '[Release 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)',
          '[Sandbox commits](https://github.com/splay-sh/splay/commits/main/sandbox)',
          '[Manual](https://github.com/splay-sh/splay/blob/main/MANUAL.md)',
          '[Announcement post (April 2026)](https://penberg.org/blog/swarm.html)',
          '[Issue #37: macOS](https://github.com/splay-sh/splay/issues/37)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Orca Review](/power-local-llm/orca-review)',
          '[Emdash Review](/power-local-llm/emdash-review)',
          '[Codeg Review](/power-local-llm/codeg-review)',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Splay (früher Swarm) im Check: Parallele Coding-Agenten',
    seoTitle: 'Splay (früher Swarm) im Check: Parallele Coding-Agenten',
    intro: 'Splay, früher Swarm, ist ein Linux-Werkzeug, das mehrere Coding-Agenten trennt: jeder in eigenem Git-Worktree und eigener Terminalsitzung. Die Website wirbt auch mit Sandboxes, doch das heute installierbare Release enthält sie nicht. Grundlage sind offizielle Website und Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Splay weder installiert noch getestet.',
    metaDescription: 'Splay ist ein kostenloses MIT-lizenziertes Linux-Tool, das Coding-Agenten der Kommandozeile parallel laufen lässt, jeder Workspace ein Git-Worktree.',
    twitterDescription: 'Splay ist ein kostenloses MIT-lizenziertes Linux-Tool, das Coding-Agenten der Kommandozeile parallel laufen lässt, jeder Workspace ein Git-Worktree.',
    audience: 'Linux-Entwickler, die mehrere Kommandozeilen-Agenten parallel nutzen und wissen wollen, was das Release enthält',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Splay Erfahrungen',
    targetKeywords: [
      'Splay',
      'Splay deutsch',
      'Swarm Workspace Manager',
      'splayctl',
      'Git Worktree Coding-Agenten',
      'parallele Coding-Agenten Linux',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
    ],
    leadAnswerBlock: '**Splay ist ein freies Linux-Werkzeug unter MIT-Lizenz, das Kommandozeilen-Agenten nebeneinander betreibt; jeder Workspace ist ein eigener Git-Worktree mit dauerhaften Terminals.** **Die auf splay.sh gezeigte Sandbox gehört nicht zum Release 0.2.0, das das Installationsskript lädt.**',
    quickAnswerTop: {
      de: {
        question: 'Isoliert Splay meine Agenten nach einer normalen Installation?',
        answer: 'Nein. Die Sandbox-Commits sind neuer als Release 0.2.0; die installierte Version führt Agenten in normalen Worktrees mit Ihren Benutzerrechten aus.',
        bullets: [
          'Nur Linux x86-64, glibc 2.39 oder neuer, GTK 4.',
          'Desktop-App `splay` und Kommandozeile `splayctl`.',
          'Läuft mit jedem Agenten, der im Terminal arbeitet.',
          'Ab Version 0.2.0 nicht mehr Swarm.',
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
        label: 'Vor der Installation von Splay',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Splay?',
        anchor: 'what-is',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Wohin Code und Daten gehen',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich das eignet',
        anchor: 'who-should-use',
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
            text: 'Splay gibt jeder Aufgabe eine eigene Codekopie und ein eigenes Terminal, damit sich Agenten nicht überschreiben.',
          },
          {
            type: 'plain-terms',
            text: 'Wie ein Schreibtisch je Aufgabe: Der Agent arbeitet dort, Sie führen das Ergebnis am Ende zusammen.',
          },
        ],
        items: [
          'Release 0.2.0 erschien am 12. Oktober 2026; Commits gab es bis 13. November 2026.',
          'Funktioniert mit Claude Code, Codex, OpenCode oder anderen Kommandozeilenwerkzeugen.',
          'Pull-Request-Aktionen rufen das GitHub-Werkzeug `gh` auf.',
          'Agenten und Modelldienste sind separat; lokale Modelle sind nicht dokumentiert.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage: offizielle Website, Dokumentation und Quellcode, gelesen am 25. Dezember 2026. PromptQuorum hat Splay nicht ausgeführt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Splay',
        content: '**Vier Grenzen, die Sie zuerst prüfen sollten.**',
        items: [
          'Sandbox: Die [Sandbox-Commits](https://github.com/splay-sh/splay/commits/main/sandbox) kamen nach [Release 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0); verlassen Sie sich nicht auf Isolation in der installierten Version.',
          'Plattform: nur Linux x86-64. [macOS-Unterstützung](https://github.com/splay-sh/splay/issues/37) ist eine offene Anfrage.',
          'Installationsskript: Es leitet einen Download in Ihre Shell; eine SHA-256-Prüfung ist eingebaut, das Skript vorher zu lesen bleibt sinnvoll.',
          'Umstieg von Swarm: Laufende Swarm-Sitzungen vor dem ersten Splay-Start beenden, da der Datenbestand verschoben wird.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist Splay?',
        content: [
          '**Es ist ein Workspace-Manager: Sie registrieren Git-Repositories, legen Workspaces als Git-Worktrees an und starten darin Sitzungen.** Das [README](https://github.com/splay-sh/splay) beschreibt den Umfang als enger als bei Werkzeugen mit Editor oder Browser.',
          'Sitzungen sind echte Terminals auf Basis von `libghostty-vt`; Sie können sich trennen und wieder verbinden, ohne den Prozess zu beenden.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Das neueste Release wird mit einem Befehl von der [offiziellen Website](https://splay.sh) installiert: `curl -fsSL https://splay.sh/install.sh | sh`.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Installation',
            Angaben: 'Shell-Skript nach `~/.local/bin`',
          },
          {
            Punkt: 'Aus dem Quellcode',
            Angaben: 'Braucht Zig 0.15.2 und Rust',
          },
          {
            Punkt: 'Website',
            Angaben: '[splay.sh](https://splay.sh)',
          },
          {
            Punkt: 'Datenschutz',
            Angaben: 'Auf der Website keine Erklärung gefunden',
          },
          {
            Punkt: 'Quellcode',
            Angaben: '[GitHub](https://github.com/splay-sh/splay), MIT',
          },
          {
            Punkt: 'Version',
            Angaben: '0.2.0, veröffentlicht am 12. Oktober 2026',
          },
          {
            Punkt: 'Letztes Update',
            Angaben: '13. November 2026',
          },
        ],
        note: 'Das Werkzeug ist kostenlos. Die darin laufenden Agenten benötigen gegebenenfalls eigene kostenpflichtige Konten.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Angaben des Projekts; nichts davon wurde hier getestet.**',
        ],
        items: [
          '**Getrennte Worktrees.** Jeder Workspace hat eigenen Checkout und Branch.',
          '**Klonen.** Einen Workspace mit einem Befehl in einen neuen abzweigen.',
          '**Dauerhafte Sitzungen.** Mit Strg-] trennen und neu verbinden, wie das [Handbuch](https://github.com/splay-sh/splay/blob/main/MANUAL.md) beschreibt.',
          '**Mehrere Repositories.** Workspaces mehrerer GitHub-Repositories an einem Ort verwalten.',
          '**Gemeinsame Rust-Builds.** Workspaces eines Rust-Repositories teilen ein Build-Verzeichnis.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Wohin Code und Daten gehen',
        content: [
          '**Repositories, Worktrees und Zustand bleiben auf Ihrem Rechner.** In einem [Beitrag vom April 2026](https://penberg.org/blog/swarm.html) nannte der Autor das Werkzeug vollständig lokal und ohne Telemetrie; das war vor der Sandbox-Arbeit.',
          'Die gestarteten Agenten senden Daten an ihre Anbieter, und `gh` spricht mit GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat den Netzwerkverkehr von Splay nicht überwacht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich das eignet',
        items: [
          '**Linux-Entwickler mit mehreren Terminal-Agenten**, die Ordnung ohne vollen Editor wollen.',
          '**Kommandozeilen-Nutzer**, die Workspaces mit `splayctl` skripten.',
          '**Nicht geeignet** für macOS oder Windows oder wenn heute eine Sandbox nötig ist.',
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
            App: '[Orca](/de/power-local-llm/orca-review)',
            Plattformen: 'Mac, Windows, Linux, iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Zusätzlich Diff-Review, Browser, Handy-Apps',
          },
          {
            App: '[Emdash](/de/power-local-llm/emdash-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Parallele Agenten-CLIs lokal oder per SSH',
          },
          {
            App: '[Codeg](/de/power-local-llm/codeg-review)',
            Plattformen: 'Mac, Windows, Linux, self-hosted',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Workspace als Desktop-App oder Server',
          },
        ],
        note: 'Angaben aus den Verzeichniseinträgen; keines wurde parallel ausprobiert.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Splay dasselbe Projekt wie Swarm?',
            a: 'Ja. Laut README hieß Splay früher Swarm; der Zustand wird beim ersten Start in den neuen Ordner verschoben.',
          },
          {
            q: 'Enthält es ein KI-Modell?',
            a: 'Nein. Es verwaltet Workspaces und Terminals; den Agenten bringen Sie mit.',
          },
          {
            q: 'Funktioniert es mit lokalen Modellen?',
            a: 'Das Projekt dokumentiert keine Unterstützung. Das hängt vom Agenten in der Sitzung ab.',
          },
          {
            q: 'Läuft es unter macOS?',
            a: 'Nicht im veröffentlichten Stand; macOS ist eine offene Anfrage auf GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Ein bewusst schlankes, quelloffenes Werkzeug, um parallele Agenten unter Linux zu trennen. Nutzen Sie es für Worktrees und dauerhafte Terminals, nicht zur Isolation: Die beworbene Sandbox ist noch in keinem Release.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[splay.sh](https://splay.sh)',
          '[GitHub-Repository](https://github.com/splay-sh/splay)',
          '[Release 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)',
          '[Sandbox-Commits](https://github.com/splay-sh/splay/commits/main/sandbox)',
          '[Handbuch](https://github.com/splay-sh/splay/blob/main/MANUAL.md)',
          '[Ankündigung (April 2026)](https://penberg.org/blog/swarm.html)',
          '[Issue #37: macOS](https://github.com/splay-sh/splay/issues/37)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Orca im Überblick](/de/power-local-llm/orca-review)',
          '[Emdash im Überblick](/de/power-local-llm/emdash-review)',
          '[Codeg im Überblick](/de/power-local-llm/codeg-review)',
          '[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Splay (antes Swarm): agentes de código en paralelo',
    seoTitle: 'Splay (antes Swarm): agentes de código en paralelo',
    intro: 'Splay, antes llamado Swarm, es una herramienta de Linux que separa varios agentes de programación, cada uno en su propio worktree de git y su sesión de terminal. La web también anuncia sandboxes, pero la versión que hoy se instala no los incluye. Esta reseña se basa en la web y el repositorio oficiales, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Splay.',
    metaDescription: 'Splay es una herramienta gratuita de Linux con licencia MIT que ejecuta agentes de código de línea de comandos en paralelo, cada uno en un worktree.',
    twitterDescription: 'Splay es una herramienta gratuita de Linux con licencia MIT que ejecuta agentes de código de línea de comandos en paralelo, cada uno en un worktree.',
    audience: 'Desarrolladores en Linux que usan varios agentes de terminal a la vez y quieren saber qué trae la versión publicada',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Splay reseña',
    targetKeywords: [
      'Splay',
      'Splay español',
      'Swarm workspace manager',
      'splayctl',
      'git worktree agentes de programación',
      'agentes en paralelo Linux',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
    ],
    leadAnswerBlock: '**Splay es una herramienta libre (MIT) para Linux que ejecuta agentes de línea de comandos en paralelo, cada espacio de trabajo en un worktree de git con terminales persistentes.** **El sandbox que muestra splay.sh no forma parte de la versión 0.2.0, la que descarga el script de instalación.**',
    quickAnswerTop: {
      es: {
        question: '¿Aísla Splay mis agentes tras una instalación normal?',
        answer: 'No. Los commits del sandbox son posteriores a la 0.2.0; la versión instalada ejecuta los agentes en worktrees normales con tus permisos.',
        bullets: [
          'Solo Linux x86-64, glibc 2.39 o superior, GTK 4.',
          'Aplicación `splay` y línea de comandos `splayctl`.',
          'Sirve cualquier agente que funcione en un terminal.',
          'Se llamaba Swarm antes de la versión 0.2.0.',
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
        label: 'Antes de instalar Splay',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Splay?',
        anchor: 'what-is',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'A dónde van tu código y tus datos',
        anchor: 'privacy',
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
            text: 'Splay da a cada tarea su propia copia del código y su terminal para que los agentes no se pisen.',
          },
          {
            type: 'plain-terms',
            text: 'Como una mesa por tarea: el agente trabaja allí y tú integras el resultado al terminar.',
          },
        ],
        items: [
          'La 0.2.0 se publicó el 12 de octubre de 2026; hubo commits hasta el 13 de noviembre de 2026.',
          'Funciona con Claude Code, Codex, OpenCode u otra herramienta de terminal.',
          'Las acciones de pull request usan la herramienta `gh` de GitHub.',
          'Los agentes y sus servicios van aparte; no se documenta soporte de modelos locales.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, documentación y código consultados el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Splay.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Splay',
        content: '**Cuatro límites que conviene revisar.**',
        items: [
          'Aislamiento: los [commits del sandbox](https://github.com/splay-sh/splay/commits/main/sandbox) son posteriores a la [versión 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0); no confíes en aislamiento con la versión instalada.',
          'Plataforma: solo Linux x86-64. El [soporte para macOS](https://github.com/splay-sh/splay/issues/37) es una petición abierta.',
          'Script de instalación: envía una descarga a tu shell; verifica una suma SHA-256, pero leerlo antes sigue siendo prudente.',
          'Si vienes de Swarm: cierra las sesiones de Swarm antes del primer arranque de Splay, que mueve el estado guardado.',
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es Splay?',
        content: [
          '**Es un gestor de espacios de trabajo: registras repositorios git, creas espacios como worktrees y abres sesiones en ellos.** El [README](https://github.com/splay-sh/splay) lo presenta con un alcance más reducido que las herramientas con editor o navegador.',
          'Las sesiones son terminales reales sobre `libghostty-vt`; puedes desconectarte y volver sin detener el proceso.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Instala la última versión con un comando de la [web oficial](https://splay.sh): `curl -fsSL https://splay.sh/install.sh | sh`.**',
        ],
        columns: [
          'Aspecto',
          'Detalles',
        ],
        rows: [
          {
            Aspecto: 'Instalación',
            Detalles: 'Script de shell en `~/.local/bin`',
          },
          {
            Aspecto: 'Desde el código',
            Detalles: 'Requiere Zig 0.15.2 y Rust',
          },
          {
            Aspecto: 'Web',
            Detalles: '[splay.sh](https://splay.sh)',
          },
          {
            Aspecto: 'Privacidad',
            Detalles: 'No se halló política en la web',
          },
          {
            Aspecto: 'Código fuente',
            Detalles: '[GitHub](https://github.com/splay-sh/splay), MIT',
          },
          {
            Aspecto: 'Versión',
            Detalles: '0.2.0, publicada el 12 de octubre de 2026',
          },
          {
            Aspecto: 'Última actualización',
            Detalles: '13 de noviembre de 2026',
          },
        ],
        note: 'La herramienta es gratuita. Los agentes que ejecutes pueden exigir sus propias cuentas de pago.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Según el proyecto; aquí no se ha probado nada.**',
        ],
        items: [
          '**Worktrees separados.** Cada espacio tiene su copia y rama.',
          '**Clonado.** Deriva un espacio existente en otro con un comando.',
          '**Sesiones persistentes.** Sal con Ctrl-] y vuelve a conectar, como indica el [manual](https://github.com/splay-sh/splay/blob/main/MANUAL.md).',
          '**Varios repositorios.** Gestiona espacios de varios repositorios de GitHub en un lugar.',
          '**Compilaciones Rust compartidas.** Los espacios de un repositorio Rust comparten carpeta de build.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'A dónde van tu código y tus datos',
        content: [
          '**Repositorios, worktrees y estado permanecen en tu equipo.** En una [entrada de abril de 2026](https://penberg.org/blog/swarm.html) el autor lo describió como totalmente local y sin telemetría; es anterior al trabajo del sandbox.',
          'Los agentes que lances envían datos a sus proveedores y `gh` se comunica con GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha vigilado el tráfico de red de Splay.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores Linux con varios agentes de terminal** que quieren orden sin un editor completo.',
          '**Usuarios de consola** que automatizan espacios con `splayctl`.',
          '**No es para** macOS o Windows, ni si necesitas un sandbox hoy.',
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
            App: '[Orca](/es/power-local-llm/orca-review)',
            Plataformas: 'Mac, Windows, Linux, iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Añade revisión de diffs, navegador y móvil',
          },
          {
            App: '[Emdash](/es/power-local-llm/emdash-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'CLIs de agentes en paralelo, local o SSH',
          },
          {
            App: '[Codeg](/es/power-local-llm/codeg-review)',
            Plataformas: 'Mac, Windows, Linux, self-hosted',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Espacio de trabajo de escritorio o servidor',
          },
        ],
        note: 'Datos de las fichas del directorio; no se ejecutaron en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Splay es el mismo proyecto que Swarm?',
            a: 'Sí. El README indica que antes se llamaba Swarm y que el estado se mueve a la nueva carpeta al primer arranque.',
          },
          {
            q: '¿Incluye un modelo de IA?',
            a: 'No. Gestiona espacios y terminales; el agente lo aportas tú.',
          },
          {
            q: '¿Sirve con modelos locales?',
            a: 'El proyecto no documenta ese soporte. Depende del agente que ejecutes.',
          },
          {
            q: '¿Funciona en macOS?',
            a: 'No en la versión publicada; macOS es una petición abierta en GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Una forma deliberadamente pequeña y abierta de separar agentes en paralelo en Linux. Úsalo por los worktrees y las terminales persistentes, no por el aislamiento: el sandbox anunciado aún no está en ninguna versión.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[splay.sh](https://splay.sh)',
          '[Repositorio en GitHub](https://github.com/splay-sh/splay)',
          '[Versión 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)',
          '[Commits del sandbox](https://github.com/splay-sh/splay/commits/main/sandbox)',
          '[Manual](https://github.com/splay-sh/splay/blob/main/MANUAL.md)',
          '[Anuncio (abril de 2026)](https://penberg.org/blog/swarm.html)',
          '[Incidencia #37: macOS](https://github.com/splay-sh/splay/issues/37)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Orca](/es/power-local-llm/orca-review)',
          '[Reseña de Emdash](/es/power-local-llm/emdash-review)',
          '[Reseña de Codeg](/es/power-local-llm/codeg-review)',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Splay (ex-Swarm) : agents de code en parallèle',
    seoTitle: 'Splay (ex-Swarm) : agents de code en parallèle',
    intro: 'Splay, anciennement Swarm, est un outil Linux qui sépare plusieurs agents de code, chacun dans son worktree git et sa session de terminal. Le site annonce aussi des bacs à sable, mais la version installable aujourd’hui ne les contient pas. Cet avis repose sur le site et le dépôt officiels, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Splay.',
    metaDescription: 'Splay est un outil Linux gratuit sous licence MIT qui lance des agents de code en ligne de commande côte à côte, chaque espace étant un worktree git.',
    twitterDescription: 'Splay est un outil Linux gratuit sous licence MIT qui lance des agents de code en ligne de commande côte à côte, chaque espace étant un worktree git.',
    audience: 'Développeurs Linux qui lancent plusieurs agents en ligne de commande et veulent savoir ce que contient la version publiée',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Splay',
    targetKeywords: [
      'Splay',
      'Splay français',
      'Swarm workspace manager',
      'splayctl',
      'git worktree agents de code',
      'agents en parallèle Linux',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
    ],
    leadAnswerBlock: '**Splay est un outil Linux libre (MIT) qui exécute des agents en ligne de commande côte à côte, chaque espace de travail étant un worktree git avec terminaux persistants.** **Le bac à sable présenté sur splay.sh ne fait pas partie de la version 0.2.0 que télécharge le script d’installation.**',
    quickAnswerTop: {
      fr: {
        question: 'Splay isole-t-il mes agents après une installation normale ?',
        answer: 'Non. Les commits du bac à sable sont postérieurs à la 0.2.0 ; la version installée exécute les agents dans des worktrees ordinaires avec vos droits.',
        bullets: [
          'Linux x86-64 seulement, glibc 2.39 ou plus, GTK 4.',
          'Application `splay` et ligne de commande `splayctl`.',
          'Tout agent fonctionnant dans un terminal convient.',
          'Nommé Swarm avant la version 0.2.0.',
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
        label: 'Avant d’installer Splay',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Splay ?',
        anchor: 'what-is',
      },
      {
        label: 'Où le trouver',
        anchor: 'get-it',
      },
      {
        label: 'Fonctionnalités',
        anchor: 'key-features',
      },
      {
        label: 'Où vont votre code et vos données',
        anchor: 'privacy',
      },
      {
        label: 'À qui cela convient',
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
            text: 'Splay donne à chaque tâche sa copie du code et son terminal pour éviter que les agents s’écrasent.',
          },
          {
            type: 'plain-terms',
            text: 'Un bureau par tâche : l’agent y travaille et vous fusionnez le résultat à la fin.',
          },
        ],
        items: [
          'La 0.2.0 est parue le 12 octobre 2026 ; des commits vont jusqu’au 13 novembre 2026.',
          'Fonctionne avec Claude Code, Codex, OpenCode ou tout autre outil en terminal.',
          'Les actions de pull request appellent l’outil GitHub `gh`.',
          'Agents et services de modèles sont séparés ; aucune prise en charge de modèles locaux n’est documentée.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, la documentation et le code consultés le 25 décembre 2026. PromptQuorum n’a pas exécuté Splay.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Splay',
        content: '**Quatre limites à vérifier d’abord.**',
        items: [
          'Isolation : les [commits du bac à sable](https://github.com/splay-sh/splay/commits/main/sandbox) sont postérieurs à la [version 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0) ; ne comptez pas sur une isolation avec la version installée.',
          'Plateforme : Linux x86-64 seulement. La [prise en charge de macOS](https://github.com/splay-sh/splay/issues/37) est une demande ouverte.',
          'Script d’installation : il envoie un téléchargement dans votre shell ; il vérifie une somme SHA-256, mais le lire avant reste prudent.',
          'Depuis Swarm : arrêtez les sessions Swarm avant le premier lancement de Splay, qui déplace l’état enregistré.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que Splay ?',
        content: [
          '**C’est un gestionnaire d’espaces de travail : vous enregistrez des dépôts git, créez des espaces en worktrees et y lancez des sessions.** Le [README](https://github.com/splay-sh/splay) lui donne un périmètre plus étroit que les outils avec éditeur ou navigateur.',
          'Les sessions sont de vrais terminaux bâtis sur `libghostty-vt` ; vous pouvez vous détacher et revenir sans arrêter le processus.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où le trouver',
        content: [
          '**Installez la dernière version avec une commande du [site officiel](https://splay.sh) : `curl -fsSL https://splay.sh/install.sh | sh`.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Installation',
            'Détails': 'Script shell vers `~/.local/bin`',
          },
          {
            'Élément': 'Depuis les sources',
            'Détails': 'Nécessite Zig 0.15.2 et Rust',
          },
          {
            'Élément': 'Site web',
            'Détails': '[splay.sh](https://splay.sh)',
          },
          {
            'Élément': 'Confidentialité',
            'Détails': 'Aucune politique trouvée sur le site',
          },
          {
            'Élément': 'Code source',
            'Détails': '[GitHub](https://github.com/splay-sh/splay), MIT',
          },
          {
            'Élément': 'Version',
            'Détails': '0.2.0, publiée le 12 octobre 2026',
          },
          {
            'Élément': 'Dernière mise à jour',
            'Détails': '13 novembre 2026',
          },
        ],
        note: 'L’outil est gratuit. Les agents que vous y lancez peuvent exiger leurs propres comptes payants.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctionnalités',
        content: [
          '**Selon le projet ; rien n’a été testé ici.**',
        ],
        items: [
          '**Worktrees isolés.** Chaque espace a sa copie et sa branche.',
          '**Clonage.** Dérivez un espace existant en un nouveau par une commande.',
          '**Sessions persistantes.** Détachez avec Ctrl-] et rattachez, comme le décrit le [manuel](https://github.com/splay-sh/splay/blob/main/MANUAL.md).',
          '**Plusieurs dépôts.** Gérez les espaces de plusieurs dépôts GitHub au même endroit.',
          '**Compilations Rust partagées.** Les espaces d’un dépôt Rust partagent un dossier de build.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Où vont votre code et vos données',
        content: [
          '**Dépôts, worktrees et état restent sur votre machine.** Dans un [billet d’avril 2026](https://penberg.org/blog/swarm.html), l’auteur le disait entièrement local et sans télémétrie ; cela précède le travail sur le bac à sable.',
          'Les agents lancés envoient leurs données à leurs fournisseurs et `gh` dialogue avec GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a pas surveillé le trafic réseau de Splay.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui cela convient',
        items: [
          '**Développeurs Linux avec plusieurs agents en terminal** qui veulent de l’ordre sans éditeur complet.',
          '**Amateurs de ligne de commande** qui automatisent les espaces avec `splayctl`.',
          '**Pas pour** macOS ou Windows, ni si un bac à sable est nécessaire aujourd’hui.',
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
            Application: '[Orca](/fr/power-local-llm/orca-review)',
            Plateformes: 'Mac, Windows, Linux, iOS, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Ajoute revue de diff, navigateur et mobile',
          },
          {
            Application: '[Emdash](/fr/power-local-llm/emdash-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'CLI d’agents en parallèle, local ou SSH',
          },
          {
            Application: '[Codeg](/fr/power-local-llm/codeg-review)',
            Plateformes: 'Mac, Windows, Linux, self-hosted',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Espace de travail en bureau ou serveur',
          },
        ],
        note: 'Données des fiches de l’annuaire ; aucun test côte à côte.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Splay est-il le même projet que Swarm ?',
            a: 'Oui. Le README précise qu’il s’appelait Swarm et que l’état est déplacé au premier lancement.',
          },
          {
            q: 'Contient-il un modèle d’IA ?',
            a: 'Non. Il gère espaces et terminaux ; vous apportez l’agent.',
          },
          {
            q: 'Fonctionne-t-il avec des modèles locaux ?',
            a: 'Le projet ne documente pas cette prise en charge. Cela dépend de l’agent lancé.',
          },
          {
            q: 'Tourne-t-il sous macOS ?',
            a: 'Pas dans la version publiée ; macOS est une demande ouverte sur GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Une manière volontairement réduite et libre de séparer des agents parallèles sous Linux. Prenez-le pour les worktrees et les terminaux persistants, pas pour l’isolation : le bac à sable annoncé n’est dans aucune version.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[splay.sh](https://splay.sh)',
          '[Dépôt GitHub](https://github.com/splay-sh/splay)',
          '[Version 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)',
          '[Commits du bac à sable](https://github.com/splay-sh/splay/commits/main/sandbox)',
          '[Manuel](https://github.com/splay-sh/splay/blob/main/MANUAL.md)',
          '[Annonce (avril 2026)](https://penberg.org/blog/swarm.html)',
          '[Ticket #37 : macOS](https://github.com/splay-sh/splay/issues/37)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Orca](/fr/power-local-llm/orca-review)',
          '[Avis Emdash](/fr/power-local-llm/emdash-review)',
          '[Avis Codeg](/fr/power-local-llm/codeg-review)',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Splay（旧Swarm）：並列コーディングエージェント',
    seoTitle: 'Splay（旧Swarm）：並列コーディングエージェント',
    intro: 'Splay（旧名Swarm）は、複数のコーディングエージェントをそれぞれ別のgit worktreeと端末セッションに分けるLinux向けツールです。公式サイトはサンドボックスも掲げていますが、現在インストールされる版には含まれません。本稿は公式サイトとリポジトリ（2026年12月25日確認）に基づき、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Splayは無料のMITライセンスのLinuxツールで、コマンドライン型コーディングエージェントを並べて実行します。各作業場所はgit worktreeです。',
    twitterDescription: 'Splayは無料のMITライセンスのLinuxツールで、コマンドライン型コーディングエージェントを並べて実行します。各作業場所はgit worktreeです。',
    audience: 'ターミナル型エージェントを複数同時に使い、公開版の中身を知りたいLinux開発者',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Splay レビュー',
    targetKeywords: [
      'Splay',
      'Splay 使い方',
      'Swarm ワークスペース',
      'splayctl',
      'git worktree エージェント',
      'Linux 並列コーディングエージェント',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
    ],
    leadAnswerBlock: '**SplayはMITライセンスの無料Linuxツールで、各ワークスペースを別々のgit worktreeと常駐端末にして複数のCLIエージェントを並行実行します。** **splay.shで紹介されるサンドボックスは、インストールスクリプトが取得する0.2.0には含まれません。**',
    quickAnswerTop: {
      ja: {
        question: '普通にインストールしたSplayはエージェントを隔離しますか？',
        answer: 'いいえ。サンドボックスのコミットは0.2.0より後です。インストール版は通常のworktreeで、あなたの権限のまま実行します。',
        bullets: [
          'Linux x86-64のみ。glibc 2.39以降とGTK 4。',
          'デスクトップ版`splay`とCLI`splayctl`。',
          '端末で動くエージェントなら利用できます。',
          '0.2.0でSwarmから改名。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Splayを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Splayとは',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '主な機能',
        anchor: 'key-features',
      },
      {
        label: 'コードとデータの行き先',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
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
            text: '作業ごとにコードの複製と端末を用意し、エージェント同士の上書きを防ぎます。',
          },
          {
            type: 'plain-terms',
            text: '作業ごとに机を分ける感覚です。終わったら結果を取り込みます。',
          },
        ],
        items: [
          '0.2.0は2026年10月12日公開。コミットは2026年11月13日まで。',
          'Claude Code、Codex、OpenCodeなど任意のCLIで動きます。',
          'プルリクエスト操作はGitHubの`gh`を使います。',
          'エージェントとモデルは別途で、ローカルモデル対応は記載がありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認した公式サイト・資料・ソースに基づきます。PromptQuorumは実行していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Splayを入れる前に',
        content: '**先に確認すべき4つの制約です。**',
        items: [
          '隔離：[サンドボックスのコミット](https://github.com/splay-sh/splay/commits/main/sandbox)は[リリース0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)より後です。インストール版の隔離を当てにしないでください。',
          '対応環境：Linux x86-64のみ。[macOS対応](https://github.com/splay-sh/splay/issues/37)は未対応の要望です。',
          'インストール：ダウンロードをシェルに渡す方式です。SHA-256を検証しますが、事前にスクリプトを読むと安心です。',
          'Swarmから移行：保存データが移動されるため、初回起動前にSwarmのセッションを停止してください。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Splayとは',
        content: [
          '**gitリポジトリを登録し、worktreeとしてワークスペースを作ってセッションを動かす管理ツールです。** [README](https://github.com/splay-sh/splay)は、エディターやブラウザーを備えるツールより範囲を絞ったと説明しています。',
          'セッションは`libghostty-vt`上の本物の端末で、切断しても処理は止まりません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**最新版は[公式サイト](https://splay.sh)のコマンド1行で導入します：`curl -fsSL https://splay.sh/install.sh | sh`**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '導入',
            '内容': '`~/.local/bin`へのシェルスクリプト',
          },
          {
            '項目': 'ソースから',
            '内容': 'Zig 0.15.2とRustが必要',
          },
          {
            '項目': '公式サイト',
            '内容': '[splay.sh](https://splay.sh)',
          },
          {
            '項目': 'プライバシー',
            '内容': 'サイトに方針は見当たりません',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHub](https://github.com/splay-sh/splay)（MIT）',
          },
          {
            '項目': 'バージョン',
            '内容': '0.2.0（2026年10月12日公開）',
          },
          {
            '項目': '最終更新',
            '内容': '2026年11月13日',
          },
        ],
        note: 'ツールは無料です。中で動かすエージェントには有料アカウントが必要な場合があります。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**以下はプロジェクトの説明で、当サイトでは未検証です。**',
        ],
        items: [
          '**worktree分離。** ワークスペースごとに別のチェックアウトとブランチ。',
          '**複製。** 既存のワークスペースから1コマンドで分岐。',
          '**常駐セッション。** [マニュアル](https://github.com/splay-sh/splay/blob/main/MANUAL.md)のとおりCtrl-]で離脱し再接続。',
          '**複数リポジトリ。** 複数のGitHubリポジトリを一括管理。',
          '**Rustビルド共有。** 同じRustリポジトリは出力先を共有。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'コードとデータの行き先',
        content: [
          '**リポジトリ、worktree、状態は手元のPCに残ります。** 作者は[2026年4月の記事](https://penberg.org/blog/swarm.html)で完全ローカルでテレメトリーなしと述べています（サンドボックス開発前の記述です）。',
          '起動したエージェントは各提供元へデータを送り、`gh`はGitHubと通信します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはSplayの通信を監視していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**端末型エージェントを複数使うLinux開発者**で、重いエディターは不要な人。',
          '**CLI派**で`splayctl`により自動化したい人。',
          '**不向き：**macOSやWindows、今すぐ隔離が必要な人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'アプリ',
          '対応環境',
          '料金 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Orca](/ja/power-local-llm/orca-review)',
            '対応環境': 'Mac, Windows, Linux, iOS, Android',
            '料金 / ライセンス': '無料 / MIT',
            '主な違い': '差分確認、ブラウザー、スマホ版あり',
          },
          {
            'アプリ': '[Emdash](/ja/power-local-llm/emdash-review)',
            '対応環境': 'Mac, Windows, Linux',
            '料金 / ライセンス': '無料 / Apache-2.0',
            '主な違い': 'CLIをローカルやSSHで並行実行',
          },
          {
            'アプリ': '[Codeg](/ja/power-local-llm/codeg-review)',
            '対応環境': 'Mac, Windows, Linux, self-hosted',
            '料金 / ライセンス': '無料 / Apache-2.0',
            '主な違い': 'デスクトップ版とサーバー版あり',
          },
        ],
        note: '各ツールの掲載情報で、並べた実行比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'SplayとSwarmは同じですか？',
            a: 'はい。READMEに旧名Swarmとあり、初回起動で保存先が移されます。',
          },
          {
            q: 'AIモデルは付属しますか？',
            a: 'いいえ。ワークスペースと端末の管理のみで、エージェントは自分で用意します。',
          },
          {
            q: 'ローカルモデルで使えますか？',
            a: '対応の記載はありません。セッションで動かすエージェント次第です。',
          },
          {
            q: 'macOSで動きますか？',
            a: '公開版では動きません。GitHubで要望が受付中です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Linuxで並行エージェントを分けるための、意図的に小さいオープンソースの道具です。隔離ではなくworktreeと常駐端末のために使いましょう。宣伝中のサンドボックスはまだリリースされていません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[splay.sh](https://splay.sh)',
          '[GitHubリポジトリ](https://github.com/splay-sh/splay)',
          '[リリース0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)',
          '[サンドボックスのコミット](https://github.com/splay-sh/splay/commits/main/sandbox)',
          '[マニュアル](https://github.com/splay-sh/splay/blob/main/MANUAL.md)',
          '[公開時の記事（2026年4月）](https://penberg.org/blog/swarm.html)',
          '[イシュー#37：macOS](https://github.com/splay-sh/splay/issues/37)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Orcaレビュー](/ja/power-local-llm/orca-review)',
          '[Emdashレビュー](/ja/power-local-llm/emdash-review)',
          '[Codegレビュー](/ja/power-local-llm/codeg-review)',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'Splay (antigo Swarm): agentes de código em paralelo',
    seoTitle: 'Splay (antigo Swarm): agentes de código em paralelo',
    intro: 'O Splay, antes chamado Swarm, é uma ferramenta Linux que separa vários agentes de programação, cada um no seu worktree do git e na sua sessão de terminal. O site também anuncia sandboxes, mas a versão instalável hoje não os traz. Este review se baseia no site e no repositório oficiais, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Splay.',
    metaDescription: 'Splay é uma ferramenta gratuita do Linux com licença MIT que executa agentes de código de linha de comando lado a lado, cada espaço um worktree do git.',
    twitterDescription: 'Splay é uma ferramenta gratuita do Linux com licença MIT que executa agentes de código de linha de comando lado a lado, cada espaço um worktree do git.',
    audience: 'Desenvolvedores Linux que rodam vários agentes de terminal ao mesmo tempo e querem saber o que há na versão publicada',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Splay review',
    targetKeywords: [
      'Splay',
      'Splay português',
      'Swarm workspace manager',
      'splayctl',
      'git worktree agentes de programação',
      'agentes em paralelo Linux',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
    ],
    leadAnswerBlock: '**O Splay é uma ferramenta livre (MIT) para Linux que roda agentes de linha de comando lado a lado, cada workspace em um worktree do git com terminais persistentes.** **O sandbox mostrado em splay.sh não faz parte da versão 0.2.0, que o script de instalação baixa.**',
    quickAnswerTop: {
      pt: {
        question: 'O Splay isola meus agentes após uma instalação normal?',
        answer: 'Não. Os commits do sandbox são posteriores à 0.2.0; a versão instalada roda os agentes em worktrees comuns com as suas permissões.',
        bullets: [
          'Só Linux x86-64, glibc 2.39 ou mais, GTK 4.',
          'Aplicativo `splay` e linha de comando `splayctl`.',
          'Aceita qualquer agente que rode no terminal.',
          'Chamava-se Swarm antes da versão 0.2.0.',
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
        label: 'Antes de instalar o Splay',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Splay?',
        anchor: 'what-is',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Para onde vão seu código e seus dados',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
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
        label: 'Leituras relacionadas',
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
            text: 'O Splay dá a cada tarefa sua própria cópia do código e seu terminal, para os agentes não se sobrescreverem.',
          },
          {
            type: 'plain-terms',
            text: 'Uma mesa por tarefa: o agente trabalha ali e você integra o resultado no fim.',
          },
        ],
        items: [
          'A 0.2.0 saiu em 12 de outubro de 2026; houve commits até 13 de novembro de 2026.',
          'Funciona com Claude Code, Codex, OpenCode ou outra ferramenta de terminal.',
          'Ações de pull request usam a ferramenta `gh` do GitHub.',
          'Agentes e serviços de modelo são à parte; não há suporte documentado a modelos locais.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site, na documentação e no código lidos em 25 de dezembro de 2026. A PromptQuorum não executou o Splay.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Splay',
        content: '**Quatro limites para conferir primeiro.**',
        items: [
          'Isolamento: os [commits do sandbox](https://github.com/splay-sh/splay/commits/main/sandbox) vieram depois da [versão 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0); não conte com isolamento na versão instalada.',
          'Plataforma: só Linux x86-64. O [suporte a macOS](https://github.com/splay-sh/splay/issues/37) é um pedido em aberto.',
          'Script de instalação: envia um download para o seu shell; ele verifica um SHA-256, mas ler o script antes continua sensato.',
          'Vindo do Swarm: encerre as sessões do Swarm antes da primeira abertura do Splay, que move o estado salvo.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o Splay?',
        content: [
          '**É um gerenciador de workspaces: você registra repositórios git, cria workspaces como worktrees e abre sessões neles.** O [README](https://github.com/splay-sh/splay) descreve um escopo mais estreito que o de ferramentas com editor ou navegador.',
          'As sessões são terminais de verdade sobre `libghostty-vt`; dá para desconectar e voltar sem parar o processo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale a versão mais recente com um comando do [site oficial](https://splay.sh): `curl -fsSL https://splay.sh/install.sh | sh`.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Instalação',
            Detalhes: 'Script de shell em `~/.local/bin`',
          },
          {
            Item: 'Pelo código-fonte',
            Detalhes: 'Exige Zig 0.15.2 e Rust',
          },
          {
            Item: 'Site',
            Detalhes: '[splay.sh](https://splay.sh)',
          },
          {
            Item: 'Privacidade',
            Detalhes: 'Nenhuma política encontrada no site',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[GitHub](https://github.com/splay-sh/splay), MIT',
          },
          {
            Item: 'Versão',
            Detalhes: '0.2.0, publicada em 12 de outubro de 2026',
          },
          {
            Item: 'Última atualização',
            Detalhes: '13 de novembro de 2026',
          },
        ],
        note: 'A ferramenta é gratuita. Os agentes executados nela podem exigir contas pagas próprias.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Segundo o projeto; nada foi testado aqui.**',
        ],
        items: [
          '**Worktrees isolados.** Cada workspace tem checkout e branch próprios.',
          '**Clonagem.** Ramifique um workspace em outro com um comando.',
          '**Sessões persistentes.** Saia com Ctrl-] e reconecte, como descreve o [manual](https://github.com/splay-sh/splay/blob/main/MANUAL.md).',
          '**Vários repositórios.** Gerencie workspaces de vários repositórios do GitHub num só lugar.',
          '**Builds Rust compartilhados.** Workspaces de um repositório Rust dividem a pasta de build.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Para onde vão seu código e seus dados',
        content: [
          '**Repositórios, worktrees e estado ficam na sua máquina.** Em um [post de abril de 2026](https://penberg.org/blog/swarm.html), o autor o descreveu como totalmente local e sem telemetria; isso é anterior ao trabalho do sandbox.',
          'Os agentes iniciados enviam dados aos seus provedores, e o `gh` fala com o GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não monitorou o tráfego de rede do Splay.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores Linux com vários agentes de terminal** que querem organização sem um editor completo.',
          '**Quem prefere linha de comando** e automatiza workspaces com `splayctl`.',
          '**Não é para** macOS ou Windows, nem para quem precisa de sandbox hoje.',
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
            App: '[Orca](/pt/power-local-llm/orca-review)',
            Plataformas: 'Mac, Windows, Linux, iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Traz revisão de diff, navegador e celular',
          },
          {
            App: '[Emdash](/pt/power-local-llm/emdash-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'CLIs de agentes em paralelo, local ou SSH',
          },
          {
            App: '[Codeg](/pt/power-local-llm/codeg-review)',
            Plataformas: 'Mac, Windows, Linux, self-hosted',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Workspace em desktop ou servidor',
          },
        ],
        note: 'Dados das fichas do diretório; não houve execução lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Splay é o mesmo projeto do Swarm?',
            a: 'Sim. O README diz que ele se chamava Swarm e que o estado é movido na primeira abertura.',
          },
          {
            q: 'Vem com um modelo de IA?',
            a: 'Não. Ele gerencia workspaces e terminais; o agente é seu.',
          },
          {
            q: 'Funciona com modelos locais?',
            a: 'O projeto não documenta esse suporte. Depende do agente usado.',
          },
          {
            q: 'Roda no macOS?',
            a: 'Não na versão publicada; macOS é um pedido em aberto no GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'Um jeito propositalmente enxuto e aberto de separar agentes em paralelo no Linux. Use pelos worktrees e terminais persistentes, não pelo isolamento: o sandbox anunciado não está em nenhuma versão.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[splay.sh](https://splay.sh)',
          '[Repositório no GitHub](https://github.com/splay-sh/splay)',
          '[Versão 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)',
          '[Commits do sandbox](https://github.com/splay-sh/splay/commits/main/sandbox)',
          '[Manual](https://github.com/splay-sh/splay/blob/main/MANUAL.md)',
          '[Anúncio (abril de 2026)](https://penberg.org/blog/swarm.html)',
          '[Issue #37: macOS](https://github.com/splay-sh/splay/issues/37)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Review do Orca](/pt/power-local-llm/orca-review)',
          '[Review do Emdash](/pt/power-local-llm/emdash-review)',
          '[Review do Codeg](/pt/power-local-llm/codeg-review)',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Splay (سوارم سابقًا): وكلاء برمجة متوازون',
    seoTitle: 'Splay (سوارم سابقًا): وكلاء برمجة متوازون',
    intro: 'Splay، المعروف سابقًا باسم Swarm، أداة على Linux تفصل بين عدة وكلاء برمجة، لكلٍّ منهم worktree في git وجلسة طرفية. يعلن الموقع أيضًا عن صناديق عزل، لكن الإصدار المتاح للتثبيت لا يتضمنها. تستند المراجعة إلى الموقع والمستودع الرسميين المقروءين في 25 ديسمبر 2026؛ لم تقم PromptQuorum بتثبيت Splay أو اختباره.',
    metaDescription: 'Splay أداة لينكس مجانية بترخيص MIT تشغّل وكلاء برمجة سطر الأوامر جنبًا إلى جنب، وكل مساحة عمل هي git worktree بطرفيات دائمة.',
    twitterDescription: 'Splay أداة لينكس مجانية بترخيص MIT تشغّل وكلاء برمجة سطر الأوامر جنبًا إلى جنب، وكل مساحة عمل هي git worktree بطرفيات دائمة.',
    audience: 'مطوّرو Linux الذين يشغّلون عدة وكلاء في الطرفية ويريدون معرفة محتوى الإصدار المنشور',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Splay',
    targetKeywords: [
      'Splay',
      'شرح Splay',
      'Swarm workspace manager',
      'splayctl',
      'وكلاء البرمجة git worktree',
      'وكلاء متوازون على Linux',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
    ],
    leadAnswerBlock: '**Splay أداة مجانية برخصة MIT على Linux تشغّل وكلاء سطر الأوامر جنبًا إلى جنب، كل مساحة عمل فيها worktree مستقل بطرفيات دائمة.** **صندوق العزل المعروض على splay.sh ليس جزءًا من الإصدار 0.2.0 الذي ينزّله سكربت التثبيت.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعزل Splay وكلائي بعد تثبيت عادي؟',
        answer: 'لا. تغييرات العزل أحدث من الإصدار 0.2.0، فالنسخة المثبتة تشغّل الوكلاء في worktrees عادية بصلاحيات مستخدمك.',
        bullets: [
          'على Linux x86-64 فقط، مع glibc 2.39 فأحدث وGTK 4.',
          'تطبيق `splay` وسطر أوامر `splayctl`.',
          'يعمل مع أي وكيل يعمل في الطرفية.',
          'كان اسمه Swarm قبل الإصدار 0.2.0.',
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
        label: 'قبل تثبيت Splay',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Splay؟',
        anchor: 'what-is',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'أين تذهب شيفرتك وبياناتك',
        anchor: 'privacy',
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
            text: 'يمنح Splay كل مهمة نسختها من الشيفرة وطرفيتها كي لا يطغى وكيل على آخر.',
          },
          {
            type: 'plain-terms',
            text: 'مكتب لكل مهمة: يعمل الوكيل عليه ثم تدمج النتيجة في النهاية.',
          },
        ],
        items: [
          'صدر 0.2.0 في 12 أكتوبر 2026، واستمرت التعديلات حتى 13 نوفمبر 2026.',
          'يعمل مع Claude Code وCodex وOpenCode أو أي أداة طرفية.',
          'إجراءات طلبات الدمج تستخدم أداة `gh` من GitHub.',
          'الوكلاء وخدمات النماذج منفصلة، ولا يوجد دعم موثّق للنماذج المحلية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى الموقع والوثائق والشيفرة المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum أداة Splay.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Splay',
        content: '**أربعة قيود ينبغي فحصها أولًا.**',
        items: [
          'العزل: [تغييرات صندوق العزل](https://github.com/splay-sh/splay/commits/main/sandbox) جاءت بعد [الإصدار 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)، فلا تعتمد على أي عزل في النسخة المثبتة.',
          'المنصة: Linux x86-64 فقط. أما [دعم macOS](https://github.com/splay-sh/splay/issues/37) فطلب مفتوح.',
          'سكربت التثبيت: يمرّر ملفًا منزّلًا إلى الصدفة؛ يتحقق من بصمة SHA-256، وتبقى قراءته مسبقًا أمرًا حكيمًا.',
          'القادمون من Swarm: أوقفوا جلسات Swarm قبل أول تشغيل لـ Splay لأنه ينقل البيانات المحفوظة.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو Splay؟',
        content: [
          '**مدير مساحات عمل: تسجّل مستودعات git وتنشئ مساحات على هيئة worktrees وتشغّل فيها الجلسات.** يصف ملف [README](https://github.com/splay-sh/splay) نطاقه بأنه أضيق من أدوات تضيف محررًا أو متصفحًا.',
          'الجلسات طرفيات حقيقية مبنية على `libghostty-vt`، ويمكنك الانفصال والعودة دون إيقاف العملية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**ثبّت أحدث إصدار بأمر واحد من [الموقع الرسمي](https://splay.sh): `curl -fsSL https://splay.sh/install.sh | sh`.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'التثبيت',
            'التفاصيل': 'سكربت صدفة إلى `~/.local/bin`',
          },
          {
            'البند': 'من المصدر',
            'التفاصيل': 'يتطلب Zig 0.15.2 وRust',
          },
          {
            'البند': 'الموقع',
            'التفاصيل': '[splay.sh](https://splay.sh)',
          },
          {
            'البند': 'الخصوصية',
            'التفاصيل': 'لم نجد سياسة على الموقع',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'التفاصيل': '[GitHub](https://github.com/splay-sh/splay)، ‏MIT',
          },
          {
            'البند': 'الإصدار',
            'التفاصيل': '0.2.0، نُشر في 12 أكتوبر 2026',
          },
          {
            'البند': 'آخر تحديث',
            'التفاصيل': '13 نوفمبر 2026',
          },
        ],
        note: 'الأداة مجانية. وقد تحتاج الوكلاء التي تشغّلها إلى حسابات مدفوعة خاصة بها.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          '**كما يصفها المشروع، ولم نختبر أيًا منها.**',
        ],
        items: [
          '**worktrees معزولة.** لكل مساحة نسختها وفرعها.',
          '**الاستنساخ.** تفريع مساحة قائمة إلى جديدة بأمر واحد.',
          '**جلسات دائمة.** انفصل بـ Ctrl-] وأعد الاتصال كما يصف [الدليل](https://github.com/splay-sh/splay/blob/main/MANUAL.md).',
          '**عدة مستودعات.** إدارة مساحات مستودعات GitHub متعددة في مكان واحد.',
          '**بناء Rust مشترك.** تتشارك مساحات مستودع Rust مجلد البناء.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'أين تذهب شيفرتك وبياناتك',
        content: [
          '**تبقى المستودعات وworktrees والحالة على جهازك.** وصف المؤلف الأداة في [تدوينة أبريل 2026](https://penberg.org/blog/swarm.html) بأنها محلية بالكامل دون قياس عن بُعد، وذلك قبل العمل على العزل.',
          'ترسل الوكلاء التي تشغّلها البيانات إلى مزوّديها، ويتصل `gh` بـ GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تراقب PromptQuorum حركة شبكة Splay.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مطوّرو Linux الذين يشغّلون عدة وكلاء** ويريدون تنظيمًا دون محرر كامل.',
          '**محبّو سطر الأوامر** الذين يؤتمتون المساحات بـ `splayctl`.',
          '**لا يناسب** مستخدمي macOS أو Windows أو من يحتاج العزل الآن.',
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
            'التطبيق': '[Orca](/ar/power-local-llm/orca-review)',
            'المنصات': 'Mac, Windows, Linux, iOS, Android',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'يضيف مراجعة الفروق ومتصفحًا وتطبيقات هاتف',
          },
          {
            'التطبيق': '[Emdash](/ar/power-local-llm/emdash-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'وكلاء متوازون محليًا أو عبر SSH',
          },
          {
            'التطبيق': '[Codeg](/ar/power-local-llm/codeg-review)',
            'المنصات': 'Mac, Windows, Linux, self-hosted',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'مساحة عمل لسطح المكتب أو الخادم',
          },
        ],
        note: 'البيانات من صفحات الدليل، ولم تُشغَّل هذه الأدوات جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Splay هو مشروع Swarm نفسه؟',
            a: 'نعم. يذكر README أنه كان يُسمى Swarm وأن البيانات تُنقل عند أول تشغيل.',
          },
          {
            q: 'هل يتضمن نموذج ذكاء اصطناعي؟',
            a: 'لا. يدير المساحات والطرفيات، والوكيل من اختيارك.',
          },
          {
            q: 'هل يعمل مع النماذج المحلية؟',
            a: 'لا يوثّق المشروع هذا الدعم، ويعتمد الأمر على الوكيل المستخدم.',
          },
          {
            q: 'هل يعمل على macOS؟',
            a: 'ليس في الإصدار المنشور، ودعم macOS طلب مفتوح على GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'طريقة صغيرة عن قصد ومفتوحة المصدر لفصل الوكلاء المتوازين على Linux. استخدمه من أجل worktrees والطرفيات الدائمة لا من أجل العزل، فالعزل المعلَن لم يصدر في أي إصدار بعد.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[splay.sh](https://splay.sh)',
          '[مستودع GitHub](https://github.com/splay-sh/splay)',
          '[الإصدار 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)',
          '[تغييرات العزل](https://github.com/splay-sh/splay/commits/main/sandbox)',
          '[الدليل](https://github.com/splay-sh/splay/blob/main/MANUAL.md)',
          '[الإعلان (أبريل 2026)](https://penberg.org/blog/swarm.html)',
          '[المشكلة #37: ‏macOS](https://github.com/splay-sh/splay/issues/37)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Orca](/ar/power-local-llm/orca-review)',
          '[مراجعة Emdash](/ar/power-local-llm/emdash-review)',
          '[مراجعة Codeg](/ar/power-local-llm/codeg-review)',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Splay（原 Swarm）：并行编程代理管理',
    seoTitle: 'Splay（原 Swarm）：并行编程代理管理',
    intro: 'Splay（原名 Swarm）是一款 Linux 工具，让多个编程智能体各自在独立的 git worktree 和终端会话中工作。官网还宣传沙箱功能，但当前可安装的版本并不包含。本文依据官方网站和代码仓库（2026年12月25日查阅）；PromptQuorum 未安装或测试 Splay。',
    metaDescription: 'Splay 是免费的 MIT 许可 Linux 工具，可让命令行编程代理并排运行，每个工作区是一个 git worktree，终端可保持。',
    twitterDescription: 'Splay 是免费的 MIT 许可 Linux 工具，可让命令行编程代理并排运行，每个工作区是一个 git worktree，终端可保持。',
    audience: '同时运行多个终端编程智能体、想了解发布版内容的 Linux 开发者',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Splay 评测',
    targetKeywords: [
      'Splay',
      'Splay 使用',
      'Swarm workspace manager',
      'splayctl',
      'git worktree 智能体',
      'Linux 并行编程智能体',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
    ],
    leadAnswerBlock: '**Splay 是 MIT 许可的免费 Linux 工具，可并排运行多个命令行编程智能体，每个工作区是独立的 git worktree 并带持久终端。** **splay.sh 展示的沙箱并不在安装脚本下载的 0.2.0 版本中。**',
    quickAnswerTop: {
      zh: {
        question: '正常安装后，Splay 会隔离我的智能体吗？',
        answer: '不会。沙箱提交晚于 0.2.0，安装版在普通 worktree 中以你的用户权限运行智能体。',
        bullets: [
          '仅支持 Linux x86-64、glibc 2.39 以上和 GTK 4。',
          '桌面应用 `splay` 与命令行 `splayctl`。',
          '任何能在终端运行的智能体均可。',
          '0.2.0 起由 Swarm 更名。',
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
        label: '安装 Splay 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Splay 是什么？',
        anchor: 'what-is',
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
        label: '代码和数据去向',
        anchor: 'privacy',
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
            text: 'Splay 给每个任务一份代码副本和一个终端，避免智能体互相覆盖。',
          },
          {
            type: 'plain-terms',
            text: '相当于每个任务一张桌子：智能体在那里干活，完成后你再合并结果。',
          },
        ],
        items: [
          '0.2.0 于 2026年10月12日发布；提交持续到 2026年11月13日。',
          '支持 Claude Code、Codex、OpenCode 或其他终端工具。',
          '拉取请求操作调用 GitHub 的 `gh`。',
          '智能体和模型服务另行准备；未见本地模型支持说明。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的官网、文档和源码。PromptQuorum 未运行 Splay。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Splay 之前',
        content: '**先确认以下四项限制。**',
        items: [
          '隔离：[沙箱提交](https://github.com/splay-sh/splay/commits/main/sandbox)晚于[0.2.0 版本](https://github.com/splay-sh/splay/releases/tag/v0.2.0)；不要指望安装版提供隔离。',
          '平台：仅 Linux x86-64。[macOS 支持](https://github.com/splay-sh/splay/issues/37)仍是未解决的请求。',
          '安装脚本：将下载内容直接交给 shell；脚本会校验 SHA-256，但先阅读脚本仍更稳妥。',
          '从 Swarm 迁移：首次启动会移动已保存的状态，请先停止 Swarm 会话。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Splay 是什么？',
        content: [
          '**它是工作区管理器：登记 git 仓库，以 worktree 创建工作区，并在其中运行会话。** [README](https://github.com/splay-sh/splay) 称其范围比带编辑器或浏览器的工具更窄。',
          '会话是基于 `libghostty-vt` 的真实终端，断开后进程仍继续。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**用[官网](https://splay.sh)给出的一条命令安装最新版本：`curl -fsSL https://splay.sh/install.sh | sh`**',
        ],
        columns: [
          '项目',
          '详情',
        ],
        rows: [
          {
            '项目': '安装',
            '详情': 'Shell 脚本安装到 `~/.local/bin`',
          },
          {
            '项目': '源码编译',
            '详情': '需要 Zig 0.15.2 和 Rust',
          },
          {
            '项目': '官网',
            '详情': '[splay.sh](https://splay.sh)',
          },
          {
            '项目': '隐私政策',
            '详情': '官网未发现相关政策',
          },
          {
            '项目': '源代码',
            '详情': '[GitHub](https://github.com/splay-sh/splay)，MIT',
          },
          {
            '项目': '版本',
            '详情': '0.2.0，2026年10月12日发布',
          },
          {
            '项目': '最近更新',
            '详情': '2026年11月13日',
          },
        ],
        note: '工具本身免费。在其中运行的智能体可能需要各自的付费账户。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下为项目方描述，本站未做测试。**',
        ],
        items: [
          '**独立 worktree。** 每个工作区有自己的检出和分支。',
          '**克隆。** 一条命令从现有工作区派生新工作区。',
          '**持久会话。** 按[手册](https://github.com/splay-sh/splay/blob/main/MANUAL.md)用 Ctrl-] 脱离后可重新连接。',
          '**多仓库。** 在一处管理多个 GitHub 仓库的工作区。',
          '**共享 Rust 构建。** 同一 Rust 仓库的工作区共用构建目录。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '代码和数据去向',
        content: [
          '**仓库、worktree 和状态保存在本机。** 作者在[2026年4月的文章](https://penberg.org/blog/swarm.html)中称其完全本地且无遥测；该说法早于沙箱开发。',
          '你启动的智能体会按其服务商要求发送数据，`gh` 会与 GitHub 通信。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未监测 Splay 的网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**同时运行多个终端智能体的 Linux 开发者**，想要有序但不需要完整编辑器。',
          '**偏好命令行**、用 `splayctl` 自动化的人。',
          '**不适合** macOS 或 Windows 用户，或现在就需要沙箱的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Orca](/zh/power-local-llm/orca-review)',
            '平台': 'Mac, Windows, Linux, iOS, Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '另有差异审阅、浏览器和手机应用',
          },
          {
            '应用': '[Emdash](/zh/power-local-llm/emdash-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '本地或经 SSH 并行运行智能体 CLI',
          },
          {
            '应用': '[Codeg](/zh/power-local-llm/codeg-review)',
            '平台': 'Mac, Windows, Linux, self-hosted',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '桌面与服务器两种工作区',
          },
        ],
        note: '数据来自各工具的目录条目，未做并排运行。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Splay 和 Swarm 是同一个项目吗？',
            a: '是。README 说明原名 Swarm，首次启动会迁移状态。',
          },
          {
            q: '它自带 AI 模型吗？',
            a: '不带。它只管理工作区和终端，智能体由你提供。',
          },
          {
            q: '能配合本地模型吗？',
            a: '项目未记载相关支持，取决于你在会话中运行的智能体。',
          },
          {
            q: '支持 macOS 吗？',
            a: '发布版不支持；macOS 仍是 GitHub 上的开放请求。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '这是一款刻意保持精简的开源工具，用于在 Linux 上隔开并行智能体。请为 worktree 和持久终端而用，不要指望隔离：宣传的沙箱尚未进入任何发布版本。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[splay.sh](https://splay.sh)',
          '[GitHub 仓库](https://github.com/splay-sh/splay)',
          '[0.2.0 版本](https://github.com/splay-sh/splay/releases/tag/v0.2.0)',
          '[沙箱提交](https://github.com/splay-sh/splay/commits/main/sandbox)',
          '[手册](https://github.com/splay-sh/splay/blob/main/MANUAL.md)',
          '[发布文章（2026年4月）](https://penberg.org/blog/swarm.html)',
          '[issue #37：macOS](https://github.com/splay-sh/splay/issues/37)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Orca 评测](/zh/power-local-llm/orca-review)',
          '[Emdash 评测](/zh/power-local-llm/emdash-review)',
          '[Codeg 评测](/zh/power-local-llm/codeg-review)',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'Splay(구 Swarm): 병렬 코딩 에이전트 관리',
    seoTitle: 'Splay(구 Swarm): 병렬 코딩 에이전트 관리',
    intro: 'Splay(구 Swarm)는 여러 코딩 에이전트를 각각 별도의 git worktree와 터미널 세션에 두는 Linux 도구입니다. 웹사이트는 샌드박스도 내세우지만 지금 설치되는 릴리스에는 없습니다. 이 리뷰는 공식 사이트와 저장소를 2026년 12월 25일에 읽고 작성했으며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Splay는 명령줄 코딩 에이전트를 나란히 실행하는 무료 MIT 라이선스 Linux 도구로, 각 작업 공간은 영구 터미널을 가진 git worktree입니다.',
    twitterDescription: 'Splay는 명령줄 코딩 에이전트를 나란히 실행하는 무료 MIT 라이선스 Linux 도구로, 각 작업 공간은 영구 터미널을 가진 git worktree입니다.',
    audience: '터미널 에이전트를 여러 개 쓰며 배포판에 무엇이 있는지 알고 싶은 Linux 개발자',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Splay 리뷰',
    targetKeywords: [
      'Splay',
      'Splay 사용법',
      'Swarm workspace manager',
      'splayctl',
      'git worktree 에이전트',
      'Linux 병렬 코딩 에이전트',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
    ],
    leadAnswerBlock: '**Splay는 MIT 라이선스의 무료 Linux 도구로, 워크스페이스마다 별도의 git worktree와 유지되는 터미널을 두고 CLI 에이전트를 나란히 실행합니다.** **splay.sh에 보이는 샌드박스는 설치 스크립트가 내려받는 0.2.0에 들어 있지 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: '일반 설치 후 Splay가 에이전트를 격리합니까?',
        answer: '아닙니다. 샌드박스 커밋은 0.2.0 이후라 설치판은 일반 worktree에서 사용자 권한으로 에이전트를 실행합니다.',
        bullets: [
          'Linux x86-64 전용, glibc 2.39 이상과 GTK 4.',
          '데스크톱 앱 `splay`와 명령줄 `splayctl`.',
          '터미널에서 도는 에이전트면 됩니다.',
          '0.2.0에서 Swarm에서 이름이 바뀌었습니다.',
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
        label: 'Splay 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Splay란?',
        anchor: 'what-is',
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
        label: '코드와 데이터의 이동',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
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
        label: '총평',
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
            text: '작업마다 코드 사본과 터미널을 따로 주어 에이전트끼리 덮어쓰지 않게 합니다.',
          },
          {
            type: 'plain-terms',
            text: '작업마다 책상을 따로 두고, 끝나면 결과를 합치는 방식입니다.',
          },
        ],
        items: [
          '0.2.0은 2026년 10월 12일에 공개됐고 커밋은 2026년 11월 13일까지 있습니다.',
          'Claude Code, Codex, OpenCode 등 터미널 도구와 함께 씁니다.',
          '풀 리퀘스트 기능은 GitHub의 `gh`를 호출합니다.',
          '에이전트와 모델 서비스는 별도이며 로컬 모델 지원은 문서에 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 공식 사이트·문서·소스에 근거합니다. PromptQuorum은 실행하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Splay 설치 전에',
        content: '**먼저 확인할 네 가지 한계입니다.**',
        items: [
          '격리: [샌드박스 커밋](https://github.com/splay-sh/splay/commits/main/sandbox)은 [릴리스 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0) 이후입니다. 설치판의 격리를 기대하지 마십시오.',
          '플랫폼: Linux x86-64 전용입니다. [macOS 지원](https://github.com/splay-sh/splay/issues/37)은 열린 요청입니다.',
          '설치 스크립트: 내려받은 파일을 셸로 넘깁니다. SHA-256을 검증하지만 먼저 읽어 보는 것이 좋습니다.',
          'Swarm에서 전환: 첫 실행 때 저장 상태가 옮겨지므로 Swarm 세션을 먼저 종료하십시오.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Splay란?',
        content: [
          '**git 저장소를 등록하고 worktree로 워크스페이스를 만들어 세션을 실행하는 관리 도구입니다.** [README](https://github.com/splay-sh/splay)는 편집기나 브라우저를 더한 도구보다 범위를 좁혔다고 설명합니다.',
          '세션은 `libghostty-vt` 기반의 실제 터미널이며 분리해도 프로세스가 계속됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**[공식 사이트](https://splay.sh)의 명령 한 줄로 최신 릴리스를 설치합니다: `curl -fsSL https://splay.sh/install.sh | sh`**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '설치',
            '내용': '`~/.local/bin`에 설치하는 셸 스크립트',
          },
          {
            '항목': '소스 빌드',
            '내용': 'Zig 0.15.2와 Rust 필요',
          },
          {
            '항목': '웹사이트',
            '내용': '[splay.sh](https://splay.sh)',
          },
          {
            '항목': '개인정보',
            '내용': '사이트에서 방침을 찾지 못함',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub](https://github.com/splay-sh/splay), MIT',
          },
          {
            '항목': '버전',
            '내용': '0.2.0, 2026년 10월 12일 공개',
          },
          {
            '항목': '최근 업데이트',
            '내용': '2026년 11월 13일',
          },
        ],
        note: '도구는 무료입니다. 안에서 실행하는 에이전트는 별도 유료 계정이 필요할 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**프로젝트의 설명이며 여기서 시험하지 않았습니다.**',
        ],
        items: [
          '**분리된 worktree.** 워크스페이스마다 체크아웃과 브랜치가 따로입니다.',
          '**복제.** 기존 워크스페이스를 명령 하나로 분기합니다.',
          '**유지되는 세션.** [설명서](https://github.com/splay-sh/splay/blob/main/MANUAL.md)대로 Ctrl-]로 분리 후 다시 연결합니다.',
          '**여러 저장소.** 여러 GitHub 저장소의 워크스페이스를 한곳에서 관리합니다.',
          '**Rust 빌드 공유.** 같은 Rust 저장소의 워크스페이스는 빌드 폴더를 공유합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '코드와 데이터의 이동',
        content: [
          '**저장소, worktree, 상태는 내 컴퓨터에 남습니다.** 작성자는 [2026년 4월 글](https://penberg.org/blog/swarm.html)에서 완전 로컬이며 텔레메트리가 없다고 했는데, 샌드박스 작업 이전의 말입니다.',
          '실행한 에이전트는 각 제공사로 데이터를 보내고 `gh`는 GitHub와 통신합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Splay의 네트워크 통신을 감시하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**터미널 에이전트를 여러 개 쓰는 Linux 개발자**로 무거운 편집기 없이 정리하려는 분.',
          '**명령줄 사용자**로 `splayctl`로 자동화하려는 분.',
          '**적합하지 않음:** macOS·Windows 사용자나 지금 샌드박스가 필요한 분.',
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
            '앱': '[Orca](/ko/power-local-llm/orca-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'diff 검토, 브라우저, 휴대폰 앱 제공',
          },
          {
            '앱': '[Emdash](/ko/power-local-llm/emdash-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '로컬이나 SSH에서 에이전트 CLI 병렬 실행',
          },
          {
            '앱': '[Codeg](/ko/power-local-llm/codeg-review)',
            '플랫폼': 'Mac, Windows, Linux, self-hosted',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '데스크톱과 서버 방식 워크스페이스',
          },
        ],
        note: '각 도구의 디렉터리 정보이며 나란히 실행해 비교하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Splay와 Swarm은 같은 프로젝트입니까?',
            a: '예. README에 예전 이름이 Swarm이며 첫 실행 때 상태를 옮긴다고 되어 있습니다.',
          },
          {
            q: 'AI 모델이 포함됩니까?',
            a: '아닙니다. 워크스페이스와 터미널만 관리하며 에이전트는 직접 준비합니다.',
          },
          {
            q: '로컬 모델과 쓸 수 있습니까?',
            a: '프로젝트에 지원 설명이 없습니다. 세션에서 실행하는 에이전트에 달렸습니다.',
          },
          {
            q: 'macOS에서 동작합니까?',
            a: '배포판은 지원하지 않으며 GitHub에 요청이 열려 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Linux에서 병렬 에이전트를 나누기 위한 의도적으로 작은 오픈소스 도구입니다. 격리가 아니라 worktree와 유지되는 터미널 때문에 쓰십시오. 광고된 샌드박스는 아직 어떤 릴리스에도 없습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[splay.sh](https://splay.sh)',
          '[GitHub 저장소](https://github.com/splay-sh/splay)',
          '[릴리스 0.2.0](https://github.com/splay-sh/splay/releases/tag/v0.2.0)',
          '[샌드박스 커밋](https://github.com/splay-sh/splay/commits/main/sandbox)',
          '[설명서](https://github.com/splay-sh/splay/blob/main/MANUAL.md)',
          '[발표 글(2026년 4월)](https://penberg.org/blog/swarm.html)',
          '[이슈 #37: macOS](https://github.com/splay-sh/splay/issues/37)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Orca 리뷰](/ko/power-local-llm/orca-review)',
          '[Emdash 리뷰](/ko/power-local-llm/emdash-review)',
          '[Codeg 리뷰](/ko/power-local-llm/codeg-review)',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
