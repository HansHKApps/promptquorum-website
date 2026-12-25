// Claude DevTools Review: viewer and debugger for Claude Code session logs
// Slug: claude-devtools-review. Companions: opcode-review, codepilot-review, langfuse-review
// Sources (all read 2026-12-25, nothing installed or run): claude-dev.tools (home, docs, changelog), github.com/matt1398/claude-devtools
// (README, LICENSE, SECURITY.md, docker-compose.yml, standalone.ts, http server code at v0.6.0, release v0.6.0, open issues 224/233/252-254),
// Docker port publishing docs. Free and MIT: no storefront prices, so no currency localisation needed. No founder badge.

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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/claude-devtools-review-hero-en.webp',
    originalSource: 'https://claude-dev.tools',
    nugget: {
      angle: 'Docker setup has no login',
      fact: 'The v0.6.0 Compose file publishes port 3456 without a host address, the standalone server allows all origins and we found no login in the server code.',
      sourceUrl: 'https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml',
      readDate: '2026-12-25',
    },
    title: 'Claude DevTools: The Docker Setup Asks for No Login',
    seoTitle: 'Claude DevTools: The Docker Setup Asks for No Login',
    intro: '[Claude DevTools](https://claude-dev.tools) is a free, MIT-licensed viewer for the session logs that Claude Code writes to your disk. It shows tool calls, token use and subagent runs, on macOS, Windows, Linux or in Docker. This review is based on the project website, its repository and source files, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Claude DevTools reads Claude Code logs on your machine, but its Compose file publishes the web view on every network interface. Check before Docker.',
    twitterDescription: 'Claude DevTools review: a free log viewer for Claude Code. The catch to fix before running it in Docker, and what the sources confirm.',
    audience: 'Developers who use Claude Code and want to know what this log viewer shows, how to install it and what to lock down before running it as a web server.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude DevTools review',
    targetKeywords: [
      'claude devtools',
      'claude-devtools review',
      'claude code session viewer',
      'claude code log viewer',
      'claude code jsonl viewer',
      'claude devtools docker',
      'claude code token usage viewer',
    ],
    current_models_mentioned: [
      'Claude Code',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**Claude DevTools is a free desktop app that turns Claude Code session logs into a readable timeline of files, commands and token use.** **If you run it in Docker, change the port line first: the shipped Compose file publishes the web view to your network, and we found no login in the server code.**',
    quickAnswerTop: {
      en: {
        question: 'Is Claude DevTools safe to run?',
        answer: 'The desktop app reads logs on your own machine. The Docker and server setups need more care, because the web view shows full transcripts and we found no password step.',
        bullets: [
          'Install the desktop app unless you need a web view on another machine.',
          'For Docker, write the port as 127.0.0.1:3456:3456.',
          'Treat transcripts like source code with secrets in it.',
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
        label: 'What Is Claude DevTools?',
        anchor: 'what-is-claude-devtools',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Shows',
        anchor: 'key-features',
      },
      {
        label: 'Network and Data',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'Alternatives',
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
            text: 'Claude DevTools is a viewer for Claude Code session files, not a model and not a replacement for Claude Code.',
          },
          {
            type: 'plain-terms',
            text: 'Claude Code keeps a diary of each session on your disk, and this app lays that diary out so you can read what the agent did.',
          },
        ],
        items: [
          'Version 0.6.0, released 19 December 2026.',
          'Free and open source under the MIT licence.',
          'Installers for macOS, Windows and Linux, plus a Homebrew cask.',
          'It runs no AI model; the pages we read say nothing about local models.',
          'An optional session archive is off by default and stores plain-text copies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Everything here comes from the project’s website, repository and source files. PromptQuorum has not installed, run or security-tested the app.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Claude DevTools',
        content: '**The main thing to check is who can reach the web view, because it serves your full session transcripts.**',
        items: [
          'What a quick install does not show: the [Compose file](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) maps port 3456 without a host address, and [Docker then publishes it on all host addresses](https://docs.docker.com/engine/network/port-publishing/). The [standalone server](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) also accepts requests from any web origin by default.',
          'Fix: change the mapping to `127.0.0.1:3456:3456`. The README’s `docker run` example already does this; the manual command on the [installation page](https://claude-dev.tools/docs/installation) does not.',
          'No login: the project’s own [installation page](https://claude-dev.tools/docs/installation) says so. We also read the [server code of version 0.6.0](https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http) and found no password or token check. In the desktop app, server mode is off by default.',
          'User reports: [an open issue](https://github.com/matt1398/claude-devtools/issues/253) reports that other programs on the same computer can read sessions through that server in version 0.5.0; [another](https://github.com/matt1398/claude-devtools/issues/224) reports token counts inflated by path-scoped rules.',
          'What this page adds: the Docker exposure, the one-line fix and the open reports in one place, plus the alternatives below.',
        ],
        note: 'Read on 25 December 2026. This is a reading of the files, not a security audit.',
      },
      overview: {
        id: 'what-is-claude-devtools',
        title: 'What Is Claude DevTools?',
        content: [
          '**Claude DevTools is a community project on the GitHub account [matt1398](https://github.com/matt1398/claude-devtools) that reads the logs in `~/.claude/` and rebuilds each session on screen.** It does not wrap or change Claude Code, and works with sessions started in a terminal or an IDE.',
          'The newest release is [version 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) of 19 December 2026; the one before it was published on 13 May 2026. Claude Code normally keeps local transcripts for 30 days according to the [log guide](https://claude-dev.tools/docs/log-locations), so the app can only show sessions that are still on disk.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Download the installer from the GitHub releases page, or use Homebrew on a Mac.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS',
            'How to get it': '[arm64 or x64 .dmg](https://github.com/matt1398/claude-devtools/releases/latest), or `brew install --cask claude-devtools`',
          },
          {
            Option: 'Windows',
            'How to get it': '[.exe installer](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            Option: 'Linux',
            'How to get it': '[AppImage, deb, rpm or pacman](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            Option: 'Docker',
            'How to get it': '[docker compose up](https://github.com/matt1398/claude-devtools#docker--standalone-deployment), port 3456',
          },
          {
            Option: 'Website',
            'How to get it': '[claude-dev.tools](https://claude-dev.tools)',
          },
          {
            Option: 'Source code',
            'How to get it': '[matt1398/claude-devtools](https://github.com/matt1398/claude-devtools), MIT licence',
          },
        ],
        note: 'The README tells Mac users to right-click and choose Open on first launch, and says Windows SmartScreen may show a warning.',
      },
      features: {
        id: 'key-features',
        title: 'What Claude DevTools Shows',
        content: [
          '**These features are described in the README and the documentation; none was tested here.**',
        ],
        items: [
          '**Tool calls.** File reads with line numbers, edits as inline diffs and full command output.',
          '**Token use.** Context per turn split into seven categories, including instruction files, tool input and output, and thinking.',
          '**Compaction.** The point where Claude Code compressed the context, and what dropped out.',
          '**Subagents and teams.** A separate execution tree per agent, plus a project memory viewer and search across sessions.',
          '**Alerts and export.** Notifications for .env access, tool errors or high token use; export to Markdown, JSON or text; remote sessions over SSH.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Network and Data',
        content: [
          '**The project’s [security page](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) says there is no telemetry or analytics, and that session data stays on your machine.** The desktop app checks GitHub for updates at launch, and connects over SSH only when you set that up.',
          'Since version 0.6.0 you can switch on a session archive that keeps copies for 90 days, one year or ten years. The [release notes](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) warn that the copies are plain text and may contain secrets.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project’s own statements. PromptQuorum did not inspect the app’s network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Claude Code users** who need to find out why a run went wrong.',
          '**Anyone watching token use** who wants to see which turn filled the context.',
          '**Teams running agents on servers**, if they keep the web view bound to the local machine or behind their own access control.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Claude DevTools Alternatives',
        columns: [
          'App',
          'What it is',
          'License',
          'Pick it when',
        ],
        rows: [
          {
            App: '[opcode](/power-local-llm/opcode-review)',
            'What it is': 'Desktop GUI for Claude Code',
            License: 'AGPL-3.0',
            'Pick it when': 'You want to run sessions from the same window (macOS, Linux)',
          },
          {
            App: '[CodePilot](/power-local-llm/codepilot-review)',
            'What it is': 'Desktop client for many AI providers',
            License: 'BSL 1.1',
            'Pick it when': 'You want to chat with local or cloud models, not read logs',
          },
          {
            App: '[Langfuse](/power-local-llm/langfuse-review)',
            'What it is': 'Self-hosted tracing platform',
            License: 'MIT core',
            'Pick it when': 'You trace an application you build yourself',
          },
        ],
        note: 'None of these was tested against Claude DevTools. Check each project’s current licence and platforms before choosing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Claude DevTools work with local models?',
            a: 'Neither the README nor the documentation pages we read mention local models. The app reads Claude Code’s log files and runs no model itself.',
          },
          {
            q: 'Do I need an API key or an account?',
            a: 'No. The installation page says there are no API keys and no login, because the data is already on your machine. Using Claude Code itself is a separate matter.',
          },
          {
            q: 'Can I inspect sessions on another computer?',
            a: 'Yes, the documentation describes SSH access that reads your SSH config and streams the remote log files.',
          },
          {
            q: 'Why is an old session missing?',
            a: 'Claude Code may already have deleted it. You can raise the retention period in Claude Code’s settings or switch on the app’s archive, but neither brings deleted files back.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Claude DevTools covers a narrow job: showing what a Claude Code session actually did. It is free, the source is open and the project is still being updated. Use the desktop app for your own machine. Before using Docker or server mode, bind the port to 127.0.0.1 and do not expose it to a shared network.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Project website](https://claude-dev.tools) and [documentation](https://claude-dev.tools/docs), read 25 December 2026.',
          '[README and licence](https://github.com/matt1398/claude-devtools), [security page](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) and [version 0.6.0 release](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0).',
          '[Compose file](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) and [standalone server source](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) at version 0.6.0.',
          '[Docker documentation on port publishing](https://docs.docker.com/engine/network/port-publishing/).',
          'Open user reports [253](https://github.com/matt1398/claude-devtools/issues/253) and [224](https://github.com/matt1398/claude-devtools/issues/224).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[opcode Review](/power-local-llm/opcode-review) — a desktop interface for Claude Code sessions.',
          '[CodePilot Review](/power-local-llm/codepilot-review) — a desktop client for local and cloud models.',
          '[Langfuse Review](/power-local-llm/langfuse-review) — tracing and evaluation for your own applications.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Claude DevTools: The Docker Setup Asks for No Login',
      description: 'Claude DevTools reads Claude Code logs on your machine, but its Compose file publishes the web view on every network interface. Check before Docker.',
      url: 'https://www.promptquorum.com/power-local-llm/claude-devtools-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers who use Claude Code and want to read their session logs',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Claude DevTools',
        },
        {
          '@type': 'Thing',
          name: 'Claude Code',
        },
        {
          '@type': 'Thing',
          name: 'Session logs',
        },
        {
          '@type': 'Thing',
          name: 'Docker',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/claude-devtools-review',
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
          name: 'Claude DevTools Review',
          item: 'https://www.promptquorum.com/power-local-llm/claude-devtools-review',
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
    heroImage: '/images/claude-devtools-review-hero-de.webp',
    title: 'Claude DevTools: Docker-Setup fragt nach keinem Login',
    seoTitle: 'Claude DevTools: Docker-Setup fragt nach keinem Login',
    intro: '[Claude DevTools](https://claude-dev.tools) ist ein kostenloser Viewer unter MIT-Lizenz für die Sitzungsprotokolle, die Claude Code auf Ihrer Festplatte ablegt. Er zeigt Tool-Aufrufe, Token-Verbrauch und Subagent-Läufe, unter macOS, Windows, Linux oder in Docker. Grundlage sind die Projektwebsite, das Repository und die Quelldateien, gelesen am 25. Dezember 2026; PromptQuorum hat die App nicht installiert oder getestet.',
    metaDescription: 'Claude DevTools liest Claude-Code-Protokolle lokal, doch die Compose-Datei öffnet die Weboberfläche im ganzen Netz. Vor dem Docker-Start prüfen.',
    twitterDescription: 'Claude DevTools im Überblick: kostenloser Protokoll-Viewer für Claude Code, ein wichtiger Haken bei Docker und was die Quellen belegen.',
    audience: 'Entwickler, die Claude Code nutzen und wissen wollen, was dieser Viewer zeigt, wie man ihn installiert und was vor dem Serverbetrieb abzusichern ist.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude DevTools Test',
    targetKeywords: [
      'claude devtools',
      'claude code protokoll viewer',
      'claude code sitzungen ansehen',
      'claude code jsonl viewer',
      'claude devtools docker',
      'claude code token verbrauch',
      'claude devtools installieren',
    ],
    current_models_mentioned: [
      'Claude Code',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**Claude DevTools ist eine kostenlose Desktop-App, die Sitzungsprotokolle von Claude Code als lesbaren Verlauf aus Dateien, Befehlen und Token-Verbrauch darstellt.** **Wer sie in Docker betreibt, sollte zuerst die Port-Zeile ändern: Die mitgelieferte Compose-Datei macht die Weboberfläche im Netzwerk erreichbar, und im Servercode haben wir keinen Login gefunden.**',
    quickAnswerTop: {
      de: {
        question: 'Kann man Claude DevTools bedenkenlos nutzen?',
        answer: 'Die Desktop-App liest Protokolle auf dem eigenen Rechner. Docker- und Servermodus verlangen mehr Sorgfalt, denn die Weboberfläche zeigt komplette Verläufe und wir fanden keine Passwortabfrage.',
        bullets: [
          'Installieren Sie die Desktop-App, sofern Sie keine Weboberfläche für einen anderen Rechner brauchen.',
          'Tragen Sie in Docker den Port als 127.0.0.1:3456:3456 ein.',
          'Behandeln Sie Verläufe wie Quellcode mit Zugangsdaten.',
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
        label: 'Was ist Claude DevTools?',
        anchor: 'what-is-claude-devtools',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was angezeigt wird',
        anchor: 'key-features',
      },
      {
        label: 'Netzwerk und Daten',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Alternativen',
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
            text: 'Claude DevTools ist ein Viewer für Sitzungsdateien von Claude Code, weder ein Modell noch ein Ersatz für Claude Code.',
          },
          {
            type: 'plain-terms',
            text: 'Claude Code führt auf Ihrer Festplatte ein Tagebuch jeder Sitzung, und diese App bereitet es so auf, dass Sie nachlesen können, was der Agent getan hat.',
          },
        ],
        items: [
          'Version 0.6.0, erschienen am 19. Dezember 2026.',
          'Kostenlos und quelloffen unter der MIT-Lizenz.',
          'Installer für macOS, Windows und Linux sowie ein Homebrew-Cask.',
          'Die App führt kein KI-Modell aus; die gelesenen Seiten sagen nichts zu lokalen Modellen.',
          'Ein optionales Sitzungsarchiv ist ab Werk aus und speichert Klartextkopien.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Alle Angaben stammen von der Website, aus dem Repository und aus den Quelldateien. PromptQuorum hat die App nicht installiert, ausgeführt oder sicherheitsgeprüft.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Claude DevTools',
        content: '**Am wichtigsten ist die Frage, wer die Weboberfläche erreicht, denn sie liefert Ihre vollständigen Sitzungsverläufe aus.**',
        items: [
          'Was die schnelle Installation nicht zeigt: Die [Compose-Datei](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) bindet Port 3456 ohne Host-Adresse, und [Docker veröffentlicht ihn dann auf allen Adressen des Rechners](https://docs.docker.com/engine/network/port-publishing/). Der [Standalone-Server](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) nimmt außerdem standardmäßig Anfragen von jeder Web-Herkunft an.',
          'Abhilfe: Ändern Sie die Zuordnung in `127.0.0.1:3456:3456`. Das `docker run`-Beispiel im README macht das bereits, der manuelle Befehl auf der [Installationsseite](https://claude-dev.tools/docs/installation) nicht.',
          'Kein Login: Das sagt die [Installationsseite](https://claude-dev.tools/docs/installation) des Projekts selbst. Wir haben außerdem den [Servercode der Version 0.6.0](https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http) gelesen und weder Passwort- noch Token-Prüfung gefunden. In der Desktop-App ist der Servermodus ab Werk aus.',
          'Nutzerberichte: [Ein offenes Issue](https://github.com/matt1398/claude-devtools/issues/253) berichtet, dass andere Programme auf demselben Rechner in Version 0.5.0 Sitzungen über diesen Server lesen können; [ein weiteres](https://github.com/matt1398/claude-devtools/issues/224) meldet überhöhte Token-Zahlen durch pfadgebundene Regeln.',
          'Was diese Seite ergänzt: die Docker-Freigabe, die Korrektur in einer Zeile und die offenen Berichte an einer Stelle, dazu die Alternativen unten.',
        ],
        note: 'Gelesen am 25. Dezember 2026. Das ist eine Lektüre der Dateien, kein Sicherheitsaudit.',
      },
      overview: {
        id: 'what-is-claude-devtools',
        title: 'Was ist Claude DevTools?',
        content: [
          '**Claude DevTools ist ein Community-Projekt unter dem GitHub-Konto [matt1398](https://github.com/matt1398/claude-devtools), das die Protokolle in `~/.claude/` liest und jede Sitzung am Bildschirm nachbaut.** Es umhüllt und verändert Claude Code nicht und funktioniert mit Sitzungen aus Terminal oder IDE.',
          'Neueste Ausgabe ist [Version 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) vom 19. Dezember 2026; die vorherige erschien am 13. Mai 2026. Laut [Protokoll-Anleitung](https://claude-dev.tools/docs/log-locations) bewahrt Claude Code lokale Verläufe normalerweise 30 Tage auf, die App kann also nur zeigen, was noch auf der Platte liegt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Laden Sie den Installer von der Releases-Seite auf GitHub oder nutzen Sie auf dem Mac Homebrew.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'macOS',
            'So bekommen Sie es': '[.dmg für arm64 oder x64](https://github.com/matt1398/claude-devtools/releases/latest) oder `brew install --cask claude-devtools`',
          },
          {
            Option: 'Windows',
            'So bekommen Sie es': '[.exe-Installer](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            Option: 'Linux',
            'So bekommen Sie es': '[AppImage, deb, rpm oder pacman](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            Option: 'Docker',
            'So bekommen Sie es': '[docker compose up](https://github.com/matt1398/claude-devtools#docker--standalone-deployment), Port 3456',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[claude-dev.tools](https://claude-dev.tools)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[matt1398/claude-devtools](https://github.com/matt1398/claude-devtools), MIT-Lizenz',
          },
        ],
        note: 'Laut README sollen Mac-Nutzer beim ersten Start per Rechtsklick auf „Öffnen“ gehen; unter Windows kann SmartScreen warnen.',
      },
      features: {
        id: 'key-features',
        title: 'Was Claude DevTools anzeigt',
        content: [
          '**Diese Funktionen stehen im README und in der Dokumentation; getestet wurde keine davon.**',
        ],
        items: [
          '**Tool-Aufrufe.** Gelesene Dateien mit Zeilennummern, Änderungen als Inline-Diff und vollständige Befehlsausgaben.',
          '**Token-Verbrauch.** Kontext pro Schritt in sieben Kategorien, darunter Anweisungsdateien, Tool-Ein- und -Ausgaben sowie Denkschritte.',
          '**Komprimierung.** Die Stelle, an der Claude Code den Kontext verdichtet hat, und was dabei wegfiel.',
          '**Subagenten und Teams.** Eigener Ausführungsbaum je Agent, dazu eine Ansicht für den Projektspeicher und Suche über Sitzungen.',
          '**Hinweise und Export.** Meldungen bei Zugriff auf .env, Tool-Fehlern oder hohem Token-Verbrauch; Export als Markdown, JSON oder Text; entfernte Sitzungen per SSH.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Netzwerk und Daten',
        content: [
          '**Die [Sicherheitsseite](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) des Projekts erklärt, es gebe weder Telemetrie noch Analyse, und Sitzungsdaten blieben auf Ihrem Rechner.** Die Desktop-App fragt beim Start GitHub nach Updates und baut SSH-Verbindungen nur auf, wenn Sie diese einrichten.',
          'Seit Version 0.6.0 lässt sich ein Sitzungsarchiv einschalten, das Kopien 90 Tage, ein Jahr oder zehn Jahre behält. Die [Versionshinweise](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) warnen, dass die Kopien Klartext sind und Zugangsdaten enthalten können.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Claude-Code-Nutzer**, die klären wollen, warum ein Lauf schiefging.',
          '**Wer den Token-Verbrauch im Blick hat** und sehen will, welcher Schritt den Kontext gefüllt hat.',
          '**Teams mit Agenten auf Servern**, sofern die Weboberfläche an den lokalen Rechner gebunden bleibt oder durch eigene Zugriffskontrolle geschützt ist.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen zu Claude DevTools',
        columns: [
          'App',
          'Was es ist',
          'Lizenz',
          'Passt, wenn',
        ],
        rows: [
          {
            App: '[opcode](/de/power-local-llm/opcode-review)',
            'Was es ist': 'Desktop-Oberfläche für Claude Code',
            Lizenz: 'AGPL-3.0',
            'Passt, wenn': 'Sie Sitzungen im selben Fenster starten wollen (macOS, Linux)',
          },
          {
            App: '[CodePilot](/de/power-local-llm/codepilot-review)',
            'Was es ist': 'Desktop-Client für viele KI-Anbieter',
            Lizenz: 'BSL 1.1',
            'Passt, wenn': 'Sie mit lokalen oder Cloud-Modellen chatten statt Protokolle lesen wollen',
          },
          {
            App: '[Langfuse](/de/power-local-llm/langfuse-review)',
            'Was es ist': 'Selbst gehostete Tracing-Plattform',
            Lizenz: 'MIT-Kern',
            'Passt, wenn': 'Sie eine selbst gebaute Anwendung nachverfolgen',
          },
        ],
        note: 'Keine davon wurde gegen Claude DevTools getestet. Prüfen Sie vor der Wahl Lizenz und Plattformen beim jeweiligen Projekt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Arbeitet Claude DevTools mit lokalen Modellen?',
            a: 'Weder README noch die gelesenen Dokumentationsseiten erwähnen lokale Modelle. Die App liest die Protokolldateien von Claude Code und führt selbst kein Modell aus.',
          },
          {
            q: 'Brauche ich einen API-Schlüssel oder ein Konto?',
            a: 'Nein. Laut Installationsseite gibt es weder API-Schlüssel noch Anmeldung, weil die Daten bereits auf Ihrem Rechner liegen. Die Nutzung von Claude Code selbst ist davon getrennt.',
          },
          {
            q: 'Kann ich Sitzungen auf einem anderen Rechner ansehen?',
            a: 'Ja, die Dokumentation beschreibt einen SSH-Zugriff, der Ihre SSH-Konfiguration liest und die entfernten Protokolldateien überträgt.',
          },
          {
            q: 'Warum fehlt eine alte Sitzung?',
            a: 'Möglicherweise hat Claude Code sie bereits gelöscht. Sie können die Aufbewahrungsdauer in den Einstellungen von Claude Code erhöhen oder das Archiv der App einschalten; Gelöschtes kommt dadurch nicht zurück.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Claude DevTools erledigt eine eng umrissene Aufgabe: zu zeigen, was eine Claude-Code-Sitzung tatsächlich getan hat. Die App ist kostenlos, der Quellcode offen, und das Projekt wird weiter gepflegt. Für den eigenen Rechner genügt die Desktop-App. Vor Docker- oder Servermodus sollten Sie den Port an 127.0.0.1 binden und ihn keinem gemeinsam genutzten Netz öffnen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Projektwebsite](https://claude-dev.tools) und [Dokumentation](https://claude-dev.tools/docs), gelesen am 25. Dezember 2026.',
          '[README und Lizenz](https://github.com/matt1398/claude-devtools), [Sicherheitsseite](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) und [Release 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0).',
          '[Compose-Datei](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) und [Quelltext des Standalone-Servers](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) in Version 0.6.0.',
          '[Docker-Dokumentation zur Portfreigabe](https://docs.docker.com/engine/network/port-publishing/).',
          'Offene Nutzerberichte [253](https://github.com/matt1398/claude-devtools/issues/253) und [224](https://github.com/matt1398/claude-devtools/issues/224).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[opcode im Test](/de/power-local-llm/opcode-review) — Desktop-Oberfläche für Sitzungen mit Claude Code.',
          '[CodePilot im Test](/de/power-local-llm/codepilot-review) — Desktop-Client für lokale und Cloud-Modelle.',
          '[Langfuse im Test](/de/power-local-llm/langfuse-review) — Tracing und Auswertung für eigene Anwendungen.',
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
    heroImage: '/images/claude-devtools-review-hero-es.webp',
    title: 'Claude DevTools: en Docker no pide inicio de sesión',
    seoTitle: 'Claude DevTools: en Docker no pide inicio de sesión',
    intro: '[Claude DevTools](https://claude-dev.tools) es un visor gratuito con licencia MIT para los registros de sesión que Claude Code guarda en tu disco. Muestra llamadas a herramientas, consumo de tokens y subagentes, en macOS, Windows, Linux o Docker. Se basa en la web del proyecto, su repositorio y sus archivos fuente, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Claude DevTools lee en tu equipo los registros de Claude Code, pero su archivo Compose publica la vista web en toda la red. Revísalo antes de Docker.',
    twitterDescription: 'Claude DevTools: visor gratuito de registros de Claude Code, el detalle que conviene corregir en Docker y lo que confirman las fuentes.',
    audience: 'Desarrolladores que usan Claude Code y quieren saber qué muestra este visor, cómo instalarlo y qué proteger antes de usarlo como servidor web.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Claude DevTools',
    targetKeywords: [
      'claude devtools',
      'visor de sesiones claude code',
      'ver registros de claude code',
      'claude code jsonl viewer',
      'claude devtools docker',
      'consumo de tokens claude code',
      'instalar claude devtools',
    ],
    current_models_mentioned: [
      'Claude Code',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**Claude DevTools es una aplicación de escritorio gratuita que convierte los registros de sesión de Claude Code en una cronología legible de archivos, comandos y consumo de tokens.** **Si la ejecutas en Docker, cambia antes la línea del puerto: el archivo Compose incluido expone la vista web a tu red y no encontramos inicio de sesión en el código del servidor.**',
    quickAnswerTop: {
      es: {
        question: '¿Es seguro usar Claude DevTools?',
        answer: 'La aplicación de escritorio lee los registros de tu propio equipo. Los modos Docker y servidor exigen más cuidado, porque la vista web muestra conversaciones completas y no vimos ninguna contraseña.',
        bullets: [
          'Instala la aplicación de escritorio si no necesitas una vista web desde otro equipo.',
          'En Docker, escribe el puerto como 127.0.0.1:3456:3456.',
          'Trata las transcripciones como código con secretos dentro.',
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
        label: 'Qué es Claude DevTools',
        anchor: 'what-is-claude-devtools',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué muestra',
        anchor: 'key-features',
      },
      {
        label: 'Red y datos',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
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
            text: 'Claude DevTools es un visor de archivos de sesión de Claude Code; no es un modelo ni sustituye a Claude Code.',
          },
          {
            type: 'plain-terms',
            text: 'Claude Code guarda en tu disco un diario de cada sesión, y esta aplicación lo ordena para que puedas leer lo que hizo el agente.',
          },
        ],
        items: [
          'Versión 0.6.0, publicada el 19 de diciembre de 2026.',
          'Gratis y de código abierto con licencia MIT.',
          'Instaladores para macOS, Windows y Linux, además de un cask de Homebrew.',
          'No ejecuta ningún modelo de IA; las páginas leídas no mencionan modelos locales.',
          'El archivo opcional de sesiones viene desactivado y guarda copias en texto plano.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Todo procede de la web, el repositorio y los archivos fuente del proyecto. PromptQuorum no ha instalado, ejecutado ni auditado la aplicación.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Claude DevTools',
        content: '**Lo principal es saber quién puede llegar a la vista web, porque entrega tus sesiones completas.**',
        items: [
          'Lo que no muestra la instalación rápida: el [archivo Compose](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) asigna el puerto 3456 sin dirección de host, y [Docker lo publica entonces en todas las direcciones del equipo](https://docs.docker.com/engine/network/port-publishing/). Además, el [servidor independiente](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) acepta por defecto peticiones de cualquier origen web.',
          'Solución: cambia la asignación a `127.0.0.1:3456:3456`. El ejemplo de `docker run` del README ya lo hace; el comando manual de la [página de instalación](https://claude-dev.tools/docs/installation) no.',
          'Sin inicio de sesión: lo dice la propia [página de instalación](https://claude-dev.tools/docs/installation) del proyecto. Además leímos el [código del servidor de la versión 0.6.0](https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http) y no encontramos contraseña ni token. En la aplicación de escritorio el modo servidor viene desactivado.',
          'Informes de usuarios: [una incidencia abierta](https://github.com/matt1398/claude-devtools/issues/253) indica que otros programas del mismo equipo pueden leer sesiones a través de ese servidor en la versión 0.5.0; [otra](https://github.com/matt1398/claude-devtools/issues/224) señala recuentos de tokens inflados por reglas ligadas a rutas.',
          'Lo que añade esta página: la exposición en Docker, la corrección de una línea y los informes abiertos en un solo sitio, más las alternativas de abajo.',
        ],
        note: 'Consultado el 25 de diciembre de 2026. Es una lectura de los archivos, no una auditoría de seguridad.',
      },
      overview: {
        id: 'what-is-claude-devtools',
        title: 'Qué es Claude DevTools',
        content: [
          '**Claude DevTools es un proyecto comunitario de la cuenta de GitHub [matt1398](https://github.com/matt1398/claude-devtools) que lee los registros de `~/.claude/` y reconstruye cada sesión en pantalla.** No envuelve ni modifica Claude Code y sirve para sesiones abiertas en terminal o en un IDE.',
          'La publicación más reciente es la [versión 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0), del 19 de diciembre de 2026; la anterior salió el 13 de mayo de 2026. Según la [guía de registros](https://claude-dev.tools/docs/log-locations), Claude Code conserva las transcripciones locales normalmente 30 días, así que solo verás las que sigan en el disco.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Descarga el instalador desde la página de versiones de GitHub o usa Homebrew en Mac.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'macOS',
            'Cómo conseguirlo': '[.dmg para arm64 o x64](https://github.com/matt1398/claude-devtools/releases/latest), o `brew install --cask claude-devtools`',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '[instalador .exe](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': '[AppImage, deb, rpm o pacman](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            'Opción': 'Docker',
            'Cómo conseguirlo': '[docker compose up](https://github.com/matt1398/claude-devtools#docker--standalone-deployment), puerto 3456',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[claude-dev.tools](https://claude-dev.tools)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[matt1398/claude-devtools](https://github.com/matt1398/claude-devtools), licencia MIT',
          },
        ],
        note: 'El README indica a los usuarios de Mac que en el primer arranque hagan clic derecho y elijan Abrir, y avisa de que SmartScreen puede advertir en Windows.',
      },
      features: {
        id: 'key-features',
        title: 'Qué muestra Claude DevTools',
        content: [
          '**Estas funciones figuran en el README y la documentación; aquí no se probó ninguna.**',
        ],
        items: [
          '**Llamadas a herramientas.** Lecturas de archivos con números de línea, ediciones como diff en línea y salida completa de comandos.',
          '**Consumo de tokens.** Contexto por turno en siete categorías, entre ellas archivos de instrucciones, entrada y salida de herramientas y razonamiento.',
          '**Compactación.** El momento en que Claude Code comprimió el contexto y lo que quedó fuera.',
          '**Subagentes y equipos.** Un árbol de ejecución por agente, un visor de la memoria del proyecto y búsqueda entre sesiones.',
          '**Avisos y exportación.** Notificaciones por acceso a .env, errores o alto consumo; exportación a Markdown, JSON o texto; sesiones remotas por SSH.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Red y datos',
        content: [
          '**La [página de seguridad](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) del proyecto afirma que no hay telemetría ni analítica y que los datos de sesión permanecen en tu equipo.** La aplicación de escritorio consulta actualizaciones en GitHub al arrancar y solo usa SSH si lo configuras.',
          'Desde la versión 0.6.0 puedes activar un archivo de sesiones que guarda copias 90 días, un año o diez años. Las [notas de la versión](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) advierten que las copias son texto plano y pueden contener secretos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del propio proyecto. PromptQuorum no inspeccionó el tráfico de red de la aplicación.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Claude Code** que necesitan averiguar por qué falló una ejecución.',
          '**Quien vigila el consumo de tokens** y quiere ver qué turno llenó el contexto.',
          '**Equipos con agentes en servidores**, si mantienen la vista web ligada al equipo local o tras su propio control de acceso.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas a Claude DevTools',
        columns: [
          'App',
          'Qué es',
          'Licencia',
          'Elígela si',
        ],
        rows: [
          {
            App: '[opcode](/es/power-local-llm/opcode-review)',
            'Qué es': 'Interfaz de escritorio para Claude Code',
            Licencia: 'AGPL-3.0',
            'Elígela si': 'Quieres lanzar sesiones desde la misma ventana (macOS, Linux)',
          },
          {
            App: '[CodePilot](/es/power-local-llm/codepilot-review)',
            'Qué es': 'Cliente de escritorio para varios proveedores',
            Licencia: 'BSL 1.1',
            'Elígela si': 'Quieres chatear con modelos locales o en la nube, no leer registros',
          },
          {
            App: '[Langfuse](/es/power-local-llm/langfuse-review)',
            'Qué es': 'Plataforma de trazas autoalojada',
            Licencia: 'Núcleo MIT',
            'Elígela si': 'Trazas una aplicación que desarrollas tú',
          },
        ],
        note: 'Ninguna se probó frente a Claude DevTools. Comprueba licencia y plataformas en cada proyecto antes de elegir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Claude DevTools funciona con modelos locales?',
            a: 'Ni el README ni las páginas de documentación leídas mencionan modelos locales. La aplicación lee los registros de Claude Code y no ejecuta ningún modelo.',
          },
          {
            q: '¿Necesito una clave de API o una cuenta?',
            a: 'No. La página de instalación dice que no hay claves ni inicio de sesión porque los datos ya están en tu equipo. Usar Claude Code es un asunto aparte.',
          },
          {
            q: '¿Puedo revisar sesiones de otro ordenador?',
            a: 'Sí, la documentación describe acceso por SSH que lee tu configuración SSH y transmite los registros remotos.',
          },
          {
            q: '¿Por qué falta una sesión antigua?',
            a: 'Puede que Claude Code ya la haya borrado. Puedes ampliar el plazo de conservación en sus ajustes o activar el archivo de la aplicación, pero eso no recupera lo borrado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Claude DevTools cubre una tarea concreta: mostrar lo que hizo de verdad una sesión de Claude Code. Es gratuito, el código es abierto y el proyecto sigue actualizándose. Para tu propio equipo, usa la aplicación de escritorio. Antes de Docker o del modo servidor, ata el puerto a 127.0.0.1 y no lo abras a una red compartida.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web del proyecto](https://claude-dev.tools) y [documentación](https://claude-dev.tools/docs), consultadas el 25 de diciembre de 2026.',
          '[README y licencia](https://github.com/matt1398/claude-devtools), [página de seguridad](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) y [versión 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0).',
          '[Archivo Compose](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) y [código del servidor independiente](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) en la versión 0.6.0.',
          '[Documentación de Docker sobre publicación de puertos](https://docs.docker.com/engine/network/port-publishing/).',
          'Informes de usuarios abiertos [253](https://github.com/matt1398/claude-devtools/issues/253) y [224](https://github.com/matt1398/claude-devtools/issues/224).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de opcode](/es/power-local-llm/opcode-review) — interfaz de escritorio para sesiones de Claude Code.',
          '[Análisis de CodePilot](/es/power-local-llm/codepilot-review) — cliente de escritorio para modelos locales y en la nube.',
          '[Análisis de Langfuse](/es/power-local-llm/langfuse-review) — trazas y evaluación para tus propias aplicaciones.',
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
    heroImage: '/images/claude-devtools-review-hero-fr.webp',
    title: 'Claude DevTools : sous Docker, aucun login demandé',
    seoTitle: 'Claude DevTools : sous Docker, aucun login demandé',
    intro: '[Claude DevTools](https://claude-dev.tools) est une visionneuse gratuite sous licence MIT pour les journaux de session que Claude Code écrit sur votre disque. Elle montre les appels d’outils, la consommation de jetons et les sous-agents, sous macOS, Windows, Linux ou Docker. Elle est décrite ici d’après le site, le dépôt et les fichiers sources, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'Claude DevTools lit sur votre machine les journaux Claude Code, mais son fichier Compose expose la vue web à tout le réseau. À vérifier avant Docker.',
    twitterDescription: 'Claude DevTools : visionneuse gratuite des journaux Claude Code, le point à corriger sous Docker et ce que confirment les sources.',
    audience: 'Développeurs utilisant Claude Code qui veulent savoir ce que montre cette visionneuse, comment l’installer et quoi protéger avant de l’utiliser comme serveur web.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Claude DevTools',
    targetKeywords: [
      'claude devtools',
      'visionneuse de sessions claude code',
      'lire les journaux claude code',
      'claude code jsonl viewer',
      'claude devtools docker',
      'consommation de jetons claude code',
      'installer claude devtools',
    ],
    current_models_mentioned: [
      'Claude Code',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**Claude DevTools est une application de bureau gratuite qui transforme les journaux de session de Claude Code en une chronologie lisible de fichiers, de commandes et de jetons consommés.** **Sous Docker, modifiez d’abord la ligne du port : le fichier Compose fourni rend la vue web accessible sur votre réseau, et nous n’avons trouvé aucune authentification dans le code du serveur.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on utiliser Claude DevTools sans risque ?',
        answer: 'L’application de bureau lit les journaux de votre propre machine. Les modes Docker et serveur demandent plus de prudence, car la vue web affiche les échanges complets et nous n’avons vu aucun mot de passe.',
        bullets: [
          'Installez l’application de bureau si vous n’avez pas besoin d’une vue web depuis un autre poste.',
          'Sous Docker, écrivez le port sous la forme 127.0.0.1:3456:3456.',
          'Traitez les transcriptions comme du code contenant des secrets.',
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
        label: 'Qu’est-ce que Claude DevTools',
        anchor: 'what-is-claude-devtools',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il affiche',
        anchor: 'key-features',
      },
      {
        label: 'Réseau et données',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
      },
      {
        label: 'Alternatives',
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
            text: 'Claude DevTools est une visionneuse de fichiers de session Claude Code ; ce n’est ni un modèle ni un remplaçant de Claude Code.',
          },
          {
            type: 'plain-terms',
            text: 'Claude Code tient sur votre disque un journal de chaque session, et cette application le met en forme pour que vous lisiez ce qu’a fait l’agent.',
          },
        ],
        items: [
          'Version 0.6.0, publiée le 19 décembre 2026.',
          'Gratuite et open source sous licence MIT.',
          'Installateurs pour macOS, Windows et Linux, plus un cask Homebrew.',
          'Elle n’exécute aucun modèle d’IA ; les pages lues ne parlent pas de modèles locaux.',
          'L’archive de sessions, facultative, est désactivée par défaut et stocke des copies en texte brut.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tout provient du site, du dépôt et des fichiers sources du projet. PromptQuorum n’a ni installé, ni exécuté, ni audité l’application.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Claude DevTools',
        content: '**La question principale est de savoir qui peut atteindre la vue web, car elle sert vos sessions en entier.**',
        items: [
          'Ce que l’installation rapide ne montre pas : le [fichier Compose](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) associe le port 3456 sans adresse d’hôte, et [Docker le publie alors sur toutes les adresses de la machine](https://docs.docker.com/engine/network/port-publishing/). Le [serveur autonome](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) accepte en outre par défaut les requêtes de toute origine web.',
          'Correction : remplacez l’association par `127.0.0.1:3456:3456`. L’exemple `docker run` du README le fait déjà ; la commande manuelle de la [page d’installation](https://claude-dev.tools/docs/installation) non.',
          'Pas d’authentification : la [page d’installation](https://claude-dev.tools/docs/installation) du projet le dit elle-même. Nous avons aussi lu le [code serveur de la version 0.6.0](https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http) sans trouver de mot de passe ni de jeton. Dans l’application de bureau, le mode serveur est désactivé par défaut.',
          'Signalements d’utilisateurs : [un ticket ouvert](https://github.com/matt1398/claude-devtools/issues/253) indique que d’autres programmes du même ordinateur peuvent lire les sessions via ce serveur en version 0.5.0 ; [un autre](https://github.com/matt1398/claude-devtools/issues/224) signale des décomptes de jetons gonflés par des règles liées à des chemins.',
          'Ce que cette page apporte : l’exposition sous Docker, la correction en une ligne et les signalements ouverts réunis, avec les alternatives plus bas.',
        ],
        note: 'Consulté le 25 décembre 2026. Il s’agit d’une lecture des fichiers, pas d’un audit de sécurité.',
      },
      overview: {
        id: 'what-is-claude-devtools',
        title: 'Qu’est-ce que Claude DevTools ?',
        content: [
          '**Claude DevTools est un projet communautaire du compte GitHub [matt1398](https://github.com/matt1398/claude-devtools) qui lit les journaux de `~/.claude/` et reconstitue chaque session à l’écran.** Il n’enveloppe ni ne modifie Claude Code et fonctionne avec des sessions lancées dans un terminal ou un IDE.',
          'La publication la plus récente est la [version 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) du 19 décembre 2026 ; la précédente date du 13 mai 2026. Selon le [guide des journaux](https://claude-dev.tools/docs/log-locations), Claude Code conserve normalement les transcriptions locales 30 jours : seules celles encore présentes sur le disque sont visibles.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Téléchargez l’installateur depuis la page des versions sur GitHub ou utilisez Homebrew sur Mac.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'macOS',
            'Comment l’obtenir': '[.dmg arm64 ou x64](https://github.com/matt1398/claude-devtools/releases/latest), ou `brew install --cask claude-devtools`',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[installateur .exe](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': '[AppImage, deb, rpm ou pacman](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '[docker compose up](https://github.com/matt1398/claude-devtools#docker--standalone-deployment), port 3456',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[claude-dev.tools](https://claude-dev.tools)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[matt1398/claude-devtools](https://github.com/matt1398/claude-devtools), licence MIT',
          },
        ],
        note: 'Le README demande aux utilisateurs de Mac de faire un clic droit puis Ouvrir au premier lancement et signale que SmartScreen peut avertir sous Windows.',
      },
      features: {
        id: 'key-features',
        title: 'Ce qu’affiche Claude DevTools',
        content: [
          '**Ces fonctions figurent dans le README et la documentation ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Appels d’outils.** Fichiers lus avec numéros de ligne, modifications en diff intégré et sortie complète des commandes.',
          '**Jetons.** Contexte par tour réparti en sept catégories, dont fichiers d’instructions, entrées et sorties d’outils et raisonnement.',
          '**Compaction.** Le moment où Claude Code a compressé le contexte et ce qui en est sorti.',
          '**Sous-agents et équipes.** Un arbre d’exécution par agent, une vue de la mémoire de projet et la recherche entre sessions.',
          '**Alertes et export.** Notifications pour accès à .env, erreurs ou forte consommation ; export en Markdown, JSON ou texte ; sessions distantes via SSH.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Réseau et données',
        content: [
          '**La [page de sécurité](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) du projet indique qu’il n’y a ni télémétrie ni analyse et que les données de session restent sur votre machine.** L’application de bureau interroge GitHub pour les mises à jour au lancement et n’utilise SSH que si vous le configurez.',
          'Depuis la version 0.6.0, vous pouvez activer une archive de sessions conservant des copies 90 jours, un an ou dix ans. Les [notes de version](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) préviennent que ces copies sont en texte brut et peuvent contenir des secrets.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet. PromptQuorum n’a pas inspecté le trafic réseau de l’application.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Utilisateurs de Claude Code** qui cherchent pourquoi une exécution a échoué.',
          '**Ceux qui surveillent leurs jetons** et veulent voir quel tour a rempli le contexte.',
          '**Équipes avec agents sur serveurs**, à condition de garder la vue web liée à la machine locale ou derrière leur propre contrôle d’accès.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives à Claude DevTools',
        columns: [
          'App',
          'Nature',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            App: '[opcode](/fr/power-local-llm/opcode-review)',
            Nature: 'Interface de bureau pour Claude Code',
            Licence: 'AGPL-3.0',
            'À choisir si': 'Vous voulez lancer les sessions dans la même fenêtre (macOS, Linux)',
          },
          {
            App: '[CodePilot](/fr/power-local-llm/codepilot-review)',
            Nature: 'Client de bureau multi-fournisseurs',
            Licence: 'BSL 1.1',
            'À choisir si': 'Vous voulez discuter avec des modèles locaux ou cloud, pas lire des journaux',
          },
          {
            App: '[Langfuse](/fr/power-local-llm/langfuse-review)',
            Nature: 'Plateforme de traçage auto-hébergée',
            Licence: 'Cœur MIT',
            'À choisir si': 'Vous tracez une application que vous développez',
          },
        ],
        note: 'Aucune n’a été comparée en test à Claude DevTools. Vérifiez licence et plateformes auprès de chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Claude DevTools fonctionne-t-il avec des modèles locaux ?',
            a: 'Ni le README ni les pages de documentation lues ne mentionnent de modèles locaux. L’application lit les journaux de Claude Code et n’exécute aucun modèle.',
          },
          {
            q: 'Faut-il une clé API ou un compte ?',
            a: 'Non. La page d’installation indique qu’il n’y a ni clé ni connexion, les données étant déjà sur votre machine. L’usage de Claude Code est une question distincte.',
          },
          {
            q: 'Puis-je consulter les sessions d’un autre ordinateur ?',
            a: 'Oui, la documentation décrit un accès SSH qui lit votre configuration SSH et transfère les journaux distants.',
          },
          {
            q: 'Pourquoi une ancienne session manque-t-elle ?',
            a: 'Claude Code l’a peut-être déjà supprimée. Vous pouvez allonger la durée de conservation dans ses réglages ou activer l’archive de l’application, sans pour autant récupérer ce qui a été effacé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Claude DevTools remplit une mission précise : montrer ce qu’une session Claude Code a réellement fait. L’application est gratuite, le code ouvert, et le projet reste mis à jour. Sur votre machine, prenez l’application de bureau. Avant Docker ou le mode serveur, liez le port à 127.0.0.1 et ne l’ouvrez pas à un réseau partagé.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site du projet](https://claude-dev.tools) et [documentation](https://claude-dev.tools/docs), consultés le 25 décembre 2026.',
          '[README et licence](https://github.com/matt1398/claude-devtools), [page de sécurité](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) et [version 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0).',
          '[Fichier Compose](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) et [code du serveur autonome](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) en version 0.6.0.',
          '[Documentation Docker sur la publication des ports](https://docs.docker.com/engine/network/port-publishing/).',
          'Signalements d’utilisateurs ouverts [253](https://github.com/matt1398/claude-devtools/issues/253) et [224](https://github.com/matt1398/claude-devtools/issues/224).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur opcode](/fr/power-local-llm/opcode-review) — interface de bureau pour les sessions Claude Code.',
          '[Avis sur CodePilot](/fr/power-local-llm/codepilot-review) — client de bureau pour modèles locaux et cloud.',
          '[Avis sur Langfuse](/fr/power-local-llm/langfuse-review) — traçage et évaluation de vos propres applications.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    heroImage: '/images/claude-devtools-review-hero-pt.webp',
    title: 'Claude DevTools: no Docker, nenhum login é pedido',
    seoTitle: 'Claude DevTools: no Docker, nenhum login é pedido',
    intro: '[Claude DevTools](https://claude-dev.tools) é um visualizador gratuito, com licença MIT, dos registros de sessão que o Claude Code grava no seu disco. Ele mostra chamadas de ferramentas, uso de tokens e subagentes, no macOS, Windows, Linux ou Docker. Esta análise usa o site, o repositório e os arquivos-fonte do projeto, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'O Claude DevTools lê no seu computador os registros do Claude Code, mas o arquivo Compose publica a tela web em toda a rede. Confira antes do Docker.',
    twitterDescription: 'Claude DevTools: visualizador gratuito de registros do Claude Code, o ajuste necessário no Docker e o que as fontes confirmam.',
    audience: 'Desenvolvedores que usam o Claude Code e querem saber o que este visualizador mostra, como instalar e o que proteger antes de usá-lo como servidor web.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Claude DevTools',
    targetKeywords: [
      'claude devtools',
      'visualizador de sessões claude code',
      'ver logs do claude code',
      'claude code jsonl viewer',
      'claude devtools docker',
      'uso de tokens claude code',
      'instalar claude devtools',
    ],
    current_models_mentioned: [
      'Claude Code',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**O Claude DevTools é um aplicativo de desktop gratuito que transforma os registros de sessão do Claude Code em uma linha do tempo legível de arquivos, comandos e consumo de tokens.** **Se for usá-lo no Docker, mude antes a linha da porta: o arquivo Compose incluído expõe a tela web à sua rede e não encontramos login no código do servidor.**',
    quickAnswerTop: {
      pt: {
        question: 'É seguro usar o Claude DevTools?',
        answer: 'O aplicativo de desktop lê registros do seu próprio computador. Os modos Docker e servidor pedem mais cuidado, porque a tela web mostra conversas inteiras e não vimos nenhuma senha.',
        bullets: [
          'Instale o aplicativo de desktop se não precisar acessar de outro computador.',
          'No Docker, escreva a porta como 127.0.0.1:3456:3456.',
          'Trate as transcrições como código com segredos.',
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
        label: 'O que é o Claude DevTools',
        anchor: 'what-is-claude-devtools',
      },
      {
        label: 'Onde baixar',
        anchor: 'get-it',
      },
      {
        label: 'O que ele mostra',
        anchor: 'key-features',
      },
      {
        label: 'Rede e dados',
        anchor: 'privacy',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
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
            text: 'O Claude DevTools é um visualizador de arquivos de sessão do Claude Code; não é um modelo nem substitui o Claude Code.',
          },
          {
            type: 'plain-terms',
            text: 'O Claude Code mantém no seu disco um diário de cada sessão, e este aplicativo o organiza para você ler o que o agente fez.',
          },
        ],
        items: [
          'Versão 0.6.0, lançada em 19 de dezembro de 2026.',
          'Gratuito e de código aberto sob licença MIT.',
          'Instaladores para macOS, Windows e Linux, além de um cask do Homebrew.',
          'Não executa nenhum modelo de IA; as páginas lidas não falam de modelos locais.',
          'O arquivo opcional de sessões vem desligado e guarda cópias em texto puro.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tudo vem do site, do repositório e dos arquivos-fonte do projeto. A PromptQuorum não instalou, executou nem auditou o aplicativo.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Claude DevTools',
        content: '**O principal é saber quem consegue acessar a tela web, porque ela entrega suas sessões completas.**',
        items: [
          'O que a instalação rápida não mostra: o [arquivo Compose](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) mapeia a porta 3456 sem endereço de host, e [o Docker então a publica em todos os endereços da máquina](https://docs.docker.com/engine/network/port-publishing/). O [servidor independente](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) também aceita, por padrão, requisições de qualquer origem web.',
          'Correção: troque o mapeamento para `127.0.0.1:3456:3456`. O exemplo de `docker run` do README já faz isso; o comando manual da [página de instalação](https://claude-dev.tools/docs/installation) não.',
          'Sem login: a própria [página de instalação](https://claude-dev.tools/docs/installation) do projeto afirma isso. Também lemos o [código do servidor da versão 0.6.0](https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http) e não achamos senha nem token. No aplicativo de desktop o modo servidor vem desligado.',
          'Relatos de usuários: [uma issue aberta](https://github.com/matt1398/claude-devtools/issues/253) afirma que outros programas no mesmo computador conseguem ler sessões por esse servidor na versão 0.5.0; [outra](https://github.com/matt1398/claude-devtools/issues/224) aponta contagens de tokens infladas por regras ligadas a caminhos.',
          'O que esta página acrescenta: a exposição no Docker, a correção em uma linha e os relatos abertos em um só lugar, com as alternativas abaixo.',
        ],
        note: 'Consultado em 25 de dezembro de 2026. É uma leitura dos arquivos, não uma auditoria de segurança.',
      },
      overview: {
        id: 'what-is-claude-devtools',
        title: 'O que é o Claude DevTools',
        content: [
          '**O Claude DevTools é um projeto comunitário da conta do GitHub [matt1398](https://github.com/matt1398/claude-devtools) que lê os registros em `~/.claude/` e reconstrói cada sessão na tela.** Ele não encapsula nem altera o Claude Code e funciona com sessões abertas no terminal ou em uma IDE.',
          'A publicação mais recente é a [versão 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0), de 19 de dezembro de 2026; a anterior saiu em 13 de maio de 2026. Segundo o [guia de registros](https://claude-dev.tools/docs/log-locations), o Claude Code normalmente guarda transcrições locais por 30 dias, então só aparece o que ainda está no disco.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde baixar',
        content: [
          '**Baixe o instalador na página de versões do GitHub ou use o Homebrew no Mac.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'macOS',
            'Como obter': '[.dmg arm64 ou x64](https://github.com/matt1398/claude-devtools/releases/latest), ou `brew install --cask claude-devtools`',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[instalador .exe](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            'Opção': 'Linux',
            'Como obter': '[AppImage, deb, rpm ou pacman](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            'Opção': 'Docker',
            'Como obter': '[docker compose up](https://github.com/matt1398/claude-devtools#docker--standalone-deployment), porta 3456',
          },
          {
            'Opção': 'Site',
            'Como obter': '[claude-dev.tools](https://claude-dev.tools)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[matt1398/claude-devtools](https://github.com/matt1398/claude-devtools), licença MIT',
          },
        ],
        note: 'O README orienta usuários de Mac a clicar com o botão direito e escolher Abrir na primeira vez, e avisa que o SmartScreen pode alertar no Windows.',
      },
      features: {
        id: 'key-features',
        title: 'O que o Claude DevTools mostra',
        content: [
          '**Estes recursos constam no README e na documentação; nenhum foi testado aqui.**',
        ],
        items: [
          '**Chamadas de ferramentas.** Arquivos lidos com números de linha, edições como diff e saída completa de comandos.',
          '**Uso de tokens.** Contexto por turno em sete categorias, como arquivos de instrução, entrada e saída de ferramentas e raciocínio.',
          '**Compactação.** O ponto em que o Claude Code comprimiu o contexto e o que ficou de fora.',
          '**Subagentes e equipes.** Uma árvore de execução por agente, um visualizador da memória do projeto e busca entre sessões.',
          '**Alertas e exportação.** Avisos de acesso a .env, erros ou alto consumo; exportação em Markdown, JSON ou texto; sessões remotas via SSH.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Rede e dados',
        content: [
          '**A [página de segurança](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) do projeto afirma que não há telemetria nem análise e que os dados de sessão ficam no seu computador.** O aplicativo de desktop verifica atualizações no GitHub ao abrir e só usa SSH se você configurar.',
          'Desde a versão 0.6.0 é possível ligar um arquivo de sessões que mantém cópias por 90 dias, um ano ou dez anos. As [notas da versão](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) avisam que as cópias são texto puro e podem conter segredos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do próprio projeto. A PromptQuorum não inspecionou o tráfego de rede do aplicativo.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Usuários do Claude Code** que precisam descobrir por que uma execução deu errado.',
          '**Quem controla o uso de tokens** e quer ver qual turno encheu o contexto.',
          '**Equipes com agentes em servidores**, desde que a tela web fique presa à máquina local ou atrás de um controle de acesso próprio.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas ao Claude DevTools',
        columns: [
          'App',
          'O que é',
          'Licença',
          'Escolha se',
        ],
        rows: [
          {
            App: '[opcode](/pt/power-local-llm/opcode-review)',
            'O que é': 'Interface de desktop para o Claude Code',
            'Licença': 'AGPL-3.0',
            'Escolha se': 'Quer iniciar sessões na mesma janela (macOS, Linux)',
          },
          {
            App: '[CodePilot](/pt/power-local-llm/codepilot-review)',
            'O que é': 'Cliente de desktop para vários provedores',
            'Licença': 'BSL 1.1',
            'Escolha se': 'Quer conversar com modelos locais ou na nuvem, não ler registros',
          },
          {
            App: '[Langfuse](/pt/power-local-llm/langfuse-review)',
            'O que é': 'Plataforma de tracing auto-hospedada',
            'Licença': 'Núcleo MIT',
            'Escolha se': 'Rastreia uma aplicação que você desenvolve',
          },
        ],
        note: 'Nenhuma foi testada contra o Claude DevTools. Confira licença e plataformas em cada projeto antes de escolher.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Claude DevTools funciona com modelos locais?',
            a: 'Nem o README nem as páginas de documentação lidas mencionam modelos locais. O aplicativo lê os registros do Claude Code e não executa modelo algum.',
          },
          {
            q: 'Preciso de chave de API ou conta?',
            a: 'Não. A página de instalação diz que não há chaves nem login, pois os dados já estão no seu computador. Usar o Claude Code é outra questão.',
          },
          {
            q: 'Posso ver sessões de outro computador?',
            a: 'Sim, a documentação descreve acesso por SSH que lê sua configuração SSH e transmite os registros remotos.',
          },
          {
            q: 'Por que uma sessão antiga sumiu?',
            a: 'O Claude Code pode já tê-la apagado. Você pode aumentar o prazo de retenção nas configurações dele ou ligar o arquivo do aplicativo, mas isso não recupera o que foi apagado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Claude DevTools cumpre uma tarefa específica: mostrar o que uma sessão do Claude Code realmente fez. É gratuito, o código é aberto e o projeto continua sendo atualizado. No seu computador, use o aplicativo de desktop. Antes do Docker ou do modo servidor, prenda a porta a 127.0.0.1 e não a abra para uma rede compartilhada.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do projeto](https://claude-dev.tools) e [documentação](https://claude-dev.tools/docs), consultados em 25 de dezembro de 2026.',
          '[README e licença](https://github.com/matt1398/claude-devtools), [página de segurança](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) e [versão 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0).',
          '[Arquivo Compose](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) e [código do servidor independente](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) na versão 0.6.0.',
          '[Documentação do Docker sobre publicação de portas](https://docs.docker.com/engine/network/port-publishing/).',
          'Relatos de usuários abertos [253](https://github.com/matt1398/claude-devtools/issues/253) e [224](https://github.com/matt1398/claude-devtools/issues/224).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do opcode](/pt/power-local-llm/opcode-review) — interface de desktop para sessões do Claude Code.',
          '[Análise do CodePilot](/pt/power-local-llm/codepilot-review) — cliente de desktop para modelos locais e na nuvem.',
          '[Análise do Langfuse](/pt/power-local-llm/langfuse-review) — tracing e avaliação das suas aplicações.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    heroImage: '/images/claude-devtools-review-hero-ja.webp',
    title: 'Claude DevTools：Docker版はログイン不要',
    seoTitle: 'Claude DevTools：Docker版はログイン不要',
    intro: '[Claude DevTools](https://claude-dev.tools)は、Claude Codeがディスクに保存するセッションログを読むための、MITライセンスの無料ビューアです。ツール呼び出し、トークン消費、サブエージェントの動きをmacOS、Windows、Linux、Dockerで確認できます。本記事は2026年12月25日に公式サイト、リポジトリ、ソースファイルを読んでまとめました。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Claude DevToolsはClaude Codeのログを手元で読むビューアです。ただし付属のComposeファイルはWeb画面をネットワーク全体に公開します。Docker利用前に確認を。',
    twitterDescription: 'Claude DevToolsの紹介：Claude Codeの無料ログビューア。Dockerで直すべき点と、情報源で確認できることをまとめました。',
    audience: 'Claude Codeを使っていて、このビューアで何が見えるか、導入方法、Webサーバーとして使う前に守るべき点を知りたい開発者。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude DevTools レビュー',
    targetKeywords: [
      'claude devtools',
      'claude code ログ ビューア',
      'claude code セッション 確認',
      'claude code jsonl viewer',
      'claude devtools docker',
      'claude code トークン 使用量',
      'claude devtools インストール',
    ],
    current_models_mentioned: [
      'Claude Code',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**Claude DevToolsは、Claude Codeのセッションログをファイル操作、コマンド、トークン消費の時系列として読めるようにする無料のデスクトップアプリです。** **Dockerで動かすなら、先にポートの行を書き換えてください。付属のComposeファイルはWeb画面をネットワークに公開し、サーバーのコードにログイン処理は見つかりませんでした。**',
    quickAnswerTop: {
      ja: {
        question: 'Claude DevToolsは安全に使えますか？',
        answer: 'デスクトップアプリは自分のマシンのログを読むだけです。Dockerやサーバーモードは会話の全文がWeb画面に表示され、パスワード入力も見当たらないため、注意が必要です。',
        bullets: [
          '別の端末からの閲覧が不要ならデスクトップ版を使いましょう。',
          'Dockerではポートを 127.0.0.1:3456:3456 と指定します。',
          '会話ログは機密情報を含むコードと同じ扱いにします。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '結論',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Claude DevToolsとは',
        anchor: 'what-is-claude-devtools',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '表示できる内容',
        anchor: 'key-features',
      },
      {
        label: 'ネットワークとデータ',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '代替ツール',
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
        label: '参考資料',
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
            text: 'Claude DevToolsはClaude Codeのセッションファイルを見るためのビューアで、モデルでもClaude Codeの代わりでもありません。',
          },
          {
            type: 'plain-terms',
            text: 'Claude Codeはセッションごとの記録をディスクに残します。このアプリはその記録を整理し、エージェントが何をしたかを読めるようにします。',
          },
        ],
        items: [
          'バージョン0.6.0は2026年12月19日に公開されました。',
          'MITライセンスの無料オープンソースです。',
          'macOS、Windows、Linux向けのインストーラーとHomebrew caskがあります。',
          'AIモデルは実行しません。読んだページにローカルモデルの記載はありません。',
          '任意のセッション保存機能は初期状態でオフで、平文のコピーを作ります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '内容はすべて公式サイト、リポジトリ、ソースファイルに基づきます。PromptQuorumはインストール、実行、セキュリティ検査を行っていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Claude DevToolsをインストールする前に',
        content: '**いちばん大事なのは、誰がWeb画面にアクセスできるかです。そこにはセッションの全文が表示されます。**',
        items: [
          'かんたん導入では分からないこと：[Composeファイル](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml)はホストアドレスを指定せずにポート3456を割り当てているため、[Dockerはホストのすべてのアドレスで公開します](https://docs.docker.com/engine/network/port-publishing/)。[スタンドアロンサーバー](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts)は初期設定でどのWebオリジンからの要求も受け付けます。',
          '対処法：割り当てを `127.0.0.1:3456:3456` に変更します。READMEの `docker run` の例はすでにそうなっていますが、[インストールページ](https://claude-dev.tools/docs/installation)の手動コマンドはそうなっていません。',
          'ログインなし：プロジェクトの[インストールページ](https://claude-dev.tools/docs/installation)自体がそう説明しています。さらに[バージョン0.6.0のサーバーコード](https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http)を読みましたが、パスワードやトークンの確認はありませんでした。デスクトップ版のサーバーモードは初期状態でオフです。',
          '利用者の報告：[未解決のissue](https://github.com/matt1398/claude-devtools/issues/253)は、バージョン0.5.0では同じPC上の他のプログラムがこのサーバー経由でセッションを読めると指摘しています。[別のissue](https://github.com/matt1398/claude-devtools/issues/224)はパス指定ルールによるトークン数の過大表示を報告しています。',
          'このページで分かること：Dockerでの公開範囲、1行の対処、未解決の報告、そして下の代替ツールをまとめています。',
        ],
        note: '2026年12月25日に確認しました。ファイルを読んだ結果であり、セキュリティ監査ではありません。',
      },
      overview: {
        id: 'what-is-claude-devtools',
        title: 'Claude DevToolsとは',
        content: [
          '**Claude DevToolsはGitHubアカウント[matt1398](https://github.com/matt1398/claude-devtools)が公開するコミュニティプロジェクトで、`~/.claude/` のログを読んで各セッションを画面上に再現します。** Claude Codeを包み込んだり変更したりせず、ターミナルやIDEで始めたセッションに使えます。',
          '最新版は2026年12月19日の[バージョン0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0)で、その前は2026年5月13日の公開でした。[ログのガイド](https://claude-dev.tools/docs/log-locations)によると、Claude Codeはローカルの記録を通常30日間保持するため、表示できるのはディスクに残っているセッションだけです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**GitHubのリリースページからインストーラーを入手するか、MacではHomebrewを使います。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'macOS',
            '入手先': '[arm64／x64の.dmg](https://github.com/matt1398/claude-devtools/releases/latest)、または `brew install --cask claude-devtools`',
          },
          {
            '方法': 'Windows',
            '入手先': '[.exeインストーラー](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            '方法': 'Linux',
            '入手先': '[AppImage、deb、rpm、pacman](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            '方法': 'Docker',
            '入手先': '[docker compose up](https://github.com/matt1398/claude-devtools#docker--standalone-deployment)、ポート3456',
          },
          {
            '方法': '公式サイト',
            '入手先': '[claude-dev.tools](https://claude-dev.tools)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[matt1398/claude-devtools](https://github.com/matt1398/claude-devtools)、MITライセンス',
          },
        ],
        note: 'READMEは、Macでは初回起動時に右クリックして「開く」を選ぶよう案内し、WindowsではSmartScreenの警告が出る場合があるとしています。',
      },
      features: {
        id: 'key-features',
        title: 'Claude DevToolsで表示できる内容',
        content: [
          '**以下はREADMEとドキュメントの記載で、当サイトでは試していません。**',
        ],
        items: [
          '**ツール呼び出し。** 行番号付きのファイル読み込み、インライン差分の編集内容、コマンドの全出力。',
          '**トークン消費。** ターンごとのコンテキストを、指示ファイル、ツールの入出力、思考など7分類で表示。',
          '**圧縮。** Claude Codeがコンテキストを圧縮した地点と、そこで落ちた内容。',
          '**サブエージェントとチーム。** エージェントごとの実行ツリー、プロジェクトメモリの閲覧、セッション横断検索。',
          '**通知と書き出し。** .envへのアクセス、ツールのエラー、大量消費の通知。Markdown、JSON、テキストへの書き出し、SSH経由の遠隔セッション。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ネットワークとデータ',
        content: [
          '**プロジェクトの[セキュリティ説明](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md)は、テレメトリや解析はなく、セッションデータは手元のマシンに残ると述べています。** デスクトップ版は起動時にGitHubで更新を確認し、SSHは設定した場合のみ使います。',
          'バージョン0.6.0からは、コピーを90日、1年、10年のいずれかで残すセッション保存を有効にできます。[リリースノート](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0)は、コピーが平文で機密情報を含み得ると注意しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上はプロジェクト自身の説明です。PromptQuorumはアプリの通信内容を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Claude Codeの利用者**で、失敗した理由を追いたい人。',
          '**トークン消費を管理したい人**で、どのターンがコンテキストを埋めたか知りたい人。',
          '**サーバーでエージェントを動かすチーム**。Web画面をローカルに限定するか、独自のアクセス制御の背後に置くことが条件です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Claude DevToolsの代替ツール',
        columns: [
          'アプリ',
          '種類',
          'ライセンス',
          '向く場面',
        ],
        rows: [
          {
            'アプリ': '[opcode](/ja/power-local-llm/opcode-review)',
            '種類': 'Claude Code用デスクトップGUI',
            'ライセンス': 'AGPL-3.0',
            '向く場面': '同じ画面でセッションも実行したい（macOS、Linux）',
          },
          {
            'アプリ': '[CodePilot](/ja/power-local-llm/codepilot-review)',
            '種類': '複数プロバイダー対応のデスクトップクライアント',
            'ライセンス': 'BSL 1.1',
            '向く場面': 'ログ閲覧ではなくローカルやクラウドのモデルと会話したい',
          },
          {
            'アプリ': '[Langfuse](/ja/power-local-llm/langfuse-review)',
            '種類': 'セルフホスト型トレース基盤',
            'ライセンス': 'コアはMIT',
            '向く場面': '自作アプリの呼び出しを追跡したい',
          },
        ],
        note: 'これらをClaude DevToolsと比較テストしてはいません。選ぶ前に各プロジェクトのライセンスと対応OSを確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Claude DevToolsはローカルモデルで使えますか？',
            a: 'READMEにも確認したドキュメントにもローカルモデルの記載はありません。アプリはClaude Codeのログを読むだけで、モデルは実行しません。',
          },
          {
            q: 'APIキーやアカウントは必要ですか？',
            a: '不要です。インストールページは、データが手元にあるためAPIキーもログインもないと説明しています。Claude Code自体の利用条件は別の話です。',
          },
          {
            q: '別のコンピューターのセッションも見られますか？',
            a: 'はい。SSH設定を読み込み、遠隔のログファイルを取得する方法がドキュメントに記載されています。',
          },
          {
            q: '古いセッションが見つからないのはなぜですか？',
            a: 'Claude Codeがすでに削除した可能性があります。Claude Codeの設定で保持期間を延ばすか、アプリの保存機能を有効にできますが、削除済みのファイルは戻りません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Claude DevToolsの役割は明確で、Claude Codeのセッションが実際に何をしたかを見せることです。無料でソースも公開されており、更新も続いています。自分のPCではデスクトップ版が適しています。Dockerやサーバーモードを使う前に、ポートを127.0.0.1に固定し、共有ネットワークには公開しないでください。',
      },
      sources: {
        id: 'sources',
        title: '参考資料',
        items: [
          '[公式サイト](https://claude-dev.tools)と[ドキュメント](https://claude-dev.tools/docs)（2026年12月25日確認）。',
          '[READMEとライセンス](https://github.com/matt1398/claude-devtools)、[セキュリティ説明](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md)、[バージョン0.6.0のリリース](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0)。',
          'バージョン0.6.0の[Composeファイル](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml)と[サーバーのソース](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts)。',
          '[ポート公開に関するDockerドキュメント](https://docs.docker.com/engine/network/port-publishing/)。',
          '利用者の未解決の報告 [253](https://github.com/matt1398/claude-devtools/issues/253)、[224](https://github.com/matt1398/claude-devtools/issues/224)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[opcodeレビュー](/ja/power-local-llm/opcode-review) — Claude Codeのセッションを扱うデスクトップ画面。',
          '[CodePilotレビュー](/ja/power-local-llm/codepilot-review) — ローカルとクラウドのモデルに対応するクライアント。',
          '[Langfuseレビュー](/ja/power-local-llm/langfuse-review) — 自作アプリのトレースと評価。',
          '[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    heroImage: '/images/claude-devtools-review-hero-ar.webp',
    title: 'Claude DevTools: إعداد Docker لا يطلب تسجيل دخول',
    seoTitle: 'Claude DevTools: إعداد Docker لا يطلب تسجيل دخول',
    intro: '[Claude DevTools](https://claude-dev.tools) عارض مجاني برخصة MIT لسجلات الجلسات التي يكتبها Claude Code على قرصك. يعرض استدعاءات الأدوات واستهلاك الرموز وتشغيل الوكلاء الفرعيين على macOS وWindows وLinux أو في Docker. يستند هذا العرض إلى موقع المشروع ومستودعه وملفاته المصدرية، وقد قرأناها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.',
    metaDescription: 'يقرأ Claude DevTools سجلات Claude Code على جهازك، لكن ملف Compose ينشر واجهة الويب على كل عناوين الشبكة. تحقق من المنفذ قبل Docker.',
    twitterDescription: 'Claude DevTools: عارض مجاني لسجلات Claude Code، وما يجب ضبطه قبل تشغيله في Docker، وما تؤكده المصادر.',
    audience: 'المطورون الذين يستخدمون Claude Code ويريدون معرفة ما يعرضه هذا العارض وكيفية تثبيته وما يجب حمايته قبل تشغيله خادم ويب.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Claude DevTools',
    targetKeywords: [
      'claude devtools',
      'عارض جلسات claude code',
      'قراءة سجلات claude code',
      'claude code jsonl viewer',
      'claude devtools docker',
      'استهلاك الرموز claude code',
      'تثبيت claude devtools',
    ],
    current_models_mentioned: [
      'Claude Code',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**Claude DevTools تطبيق سطح مكتب مجاني يحوّل سجلات جلسات Claude Code إلى خط زمني مقروء للملفات والأوامر واستهلاك الرموز.** **إن شغّلته في Docker فعدّل سطر المنفذ أولًا: ملف Compose المرفق يجعل واجهة الويب متاحة على شبكتك، ولم نجد تسجيل دخول في شيفرة الخادم.**',
    quickAnswerTop: {
      ar: {
        question: 'هل استخدام Claude DevTools آمن؟',
        answer: 'تطبيق سطح المكتب يقرأ سجلات جهازك أنت. أما وضعا Docker والخادم فيحتاجان إلى حذر أكبر، لأن واجهة الويب تعرض المحادثات كاملة ولم نرَ أي خطوة لكلمة مرور.',
        bullets: [
          'ثبّت تطبيق سطح المكتب ما لم تحتج إلى عرض من جهاز آخر.',
          'في Docker اكتب المنفذ بصيغة 127.0.0.1:3456:3456.',
          'عامل نصوص الجلسات كأنها شيفرة تحتوي أسرارًا.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Claude DevTools',
        anchor: 'what-is-claude-devtools',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما يعرضه',
        anchor: 'key-features',
      },
      {
        label: 'الشبكة والبيانات',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'البدائل',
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
            text: 'Claude DevTools عارض لملفات جلسات Claude Code، وليس نموذجًا ولا بديلًا عن Claude Code.',
          },
          {
            type: 'plain-terms',
            text: 'يحتفظ Claude Code على قرصك بسجل لكل جلسة، ويرتّب هذا التطبيق السجل لتقرأ ما فعله الوكيل.',
          },
        ],
        items: [
          'الإصدار 0.6.0 صدر في 19 ديسمبر 2026.',
          'مجاني ومفتوح المصدر برخصة MIT.',
          'مثبّتات لأنظمة macOS وWindows وLinux، إضافة إلى cask في Homebrew.',
          'لا يشغّل أي نموذج ذكاء اصطناعي، ولا تذكر الصفحات التي قرأناها النماذج المحلية.',
          'أرشيف الجلسات الاختياري معطّل افتراضيًا ويحفظ نسخًا بنص صريح.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'كل ما هنا مأخوذ من موقع المشروع ومستودعه وملفاته المصدرية. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تختبر أمانه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Claude DevTools',
        content: '**أهم ما يجب التحقق منه هو من يستطيع الوصول إلى واجهة الويب، لأنها تقدّم جلساتك كاملة.**',
        items: [
          'ما لا يظهره التثبيت السريع: يربط [ملف Compose](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) المنفذ 3456 دون عنوان مضيف، وعندئذٍ [ينشره Docker على جميع عناوين الجهاز](https://docs.docker.com/engine/network/port-publishing/). كما يقبل [الخادم المستقل](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) افتراضيًا طلبات من أي أصل ويب.',
          'الحل: غيّر الربط إلى `127.0.0.1:3456:3456`. مثال `docker run` في ملف README يفعل ذلك، أما الأمر اليدوي في [صفحة التثبيت](https://claude-dev.tools/docs/installation) فلا.',
          'بلا تسجيل دخول: [صفحة التثبيت](https://claude-dev.tools/docs/installation) للمشروع نفسه تقول ذلك. وقرأنا أيضًا [شيفرة الخادم في الإصدار 0.6.0](https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http) ولم نجد تحققًا من كلمة مرور أو رمز. ووضع الخادم في تطبيق سطح المكتب معطّل افتراضيًا.',
          'بلاغات المستخدمين: تذكر [مشكلة مفتوحة](https://github.com/matt1398/claude-devtools/issues/253) أن برامج أخرى على الجهاز نفسه تستطيع قراءة الجلسات عبر هذا الخادم في الإصدار 0.5.0، وتفيد [أخرى](https://github.com/matt1398/claude-devtools/issues/224) بأن القواعد المرتبطة بالمسارات تضخّم عدّ الرموز.',
          'ما تضيفه هذه الصفحة: الانكشاف في Docker والإصلاح بسطر واحد والبلاغات المفتوحة في مكان واحد، مع البدائل أدناه.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026. هذه قراءة للملفات وليست تدقيقًا أمنيًا.',
      },
      overview: {
        id: 'what-is-claude-devtools',
        title: 'ما هو Claude DevTools',
        content: [
          '**Claude DevTools مشروع مجتمعي على حساب GitHub المسمى [matt1398](https://github.com/matt1398/claude-devtools)، يقرأ السجلات في `~/.claude/` ويعيد بناء كل جلسة على الشاشة.** لا يغلّف Claude Code ولا يعدّله، ويعمل مع الجلسات التي بدأت في الطرفية أو في بيئة التطوير.',
          'أحدث إصدار هو [0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) بتاريخ 19 ديسمبر 2026، وكان الإصدار السابق في 13 مايو 2026. ووفق [دليل السجلات](https://claude-dev.tools/docs/log-locations) يحتفظ Claude Code عادةً بالنصوص المحلية 30 يومًا، لذا لا يظهر إلا ما بقي على القرص.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**نزّل المثبّت من صفحة الإصدارات على GitHub، أو استخدم Homebrew على Mac.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'طريقة الحصول': '[ملف ‎.dmg لمعالج arm64 أو x64](https://github.com/matt1398/claude-devtools/releases/latest)، أو `brew install --cask claude-devtools`',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': '[مثبّت ‎.exe](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': '[AppImage أو deb أو rpm أو pacman](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول': '[docker compose up](https://github.com/matt1398/claude-devtools#docker--standalone-deployment)، المنفذ 3456',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[claude-dev.tools](https://claude-dev.tools)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[matt1398/claude-devtools](https://github.com/matt1398/claude-devtools)، رخصة MIT',
          },
        ],
        note: 'يطلب ملف README من مستخدمي Mac النقر بالزر الأيمن واختيار Open عند أول تشغيل، ويشير إلى أن SmartScreen قد يحذّر على Windows.',
      },
      features: {
        id: 'key-features',
        title: 'ما يعرضه Claude DevTools',
        content: [
          '**هذه الوظائف مذكورة في README والوثائق، ولم نختبر أيًا منها.**',
        ],
        items: [
          '**استدعاءات الأدوات.** قراءة الملفات مع أرقام الأسطر، والتعديلات كفروقات داخلية، ومخرجات الأوامر كاملة.',
          '**استهلاك الرموز.** السياق لكل دور موزعًا على سبع فئات، منها ملفات التعليمات ومدخلات الأدوات ومخرجاتها والتفكير.',
          '**ضغط السياق.** الموضع الذي ضغط فيه Claude Code السياق وما سقط منه.',
          '**الوكلاء الفرعيون والفرق.** شجرة تنفيذ لكل وكيل، وعارض لذاكرة المشروع، وبحث عبر الجلسات.',
          '**التنبيهات والتصدير.** إشعارات عند الوصول إلى ‎.env أو أخطاء الأدوات أو الاستهلاك المرتفع، وتصدير إلى Markdown أو JSON أو نص، وجلسات بعيدة عبر SSH.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الشبكة والبيانات',
        content: [
          '**تقول [صفحة الأمان](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) للمشروع إنه لا يوجد قياس عن بُعد ولا تحليلات، وإن بيانات الجلسات تبقى على جهازك.** يتحقق تطبيق سطح المكتب من التحديثات في GitHub عند التشغيل، ولا يستخدم SSH إلا إذا أعددته.',
          'منذ الإصدار 0.6.0 يمكنك تفعيل أرشيف للجلسات يحتفظ بنسخ 90 يومًا أو سنة أو عشر سنوات. وتحذّر [ملاحظات الإصدار](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0) من أن النسخ نص صريح وقد تحتوي أسرارًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المشروع نفسه. لم تفحص PromptQuorum حركة الشبكة للتطبيق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Claude Code** الذين يريدون معرفة سبب فشل تشغيل ما.',
          '**من يراقب استهلاك الرموز** ويريد رؤية الدور الذي ملأ السياق.',
          '**الفرق التي تشغّل وكلاء على الخوادم**، بشرط إبقاء واجهة الويب مربوطة بالجهاز المحلي أو خلف تحكم وصول خاص بها.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'بدائل Claude DevTools',
        columns: [
          'التطبيق',
          'نوعه',
          'الرخصة',
          'اختره إذا',
        ],
        rows: [
          {
            'التطبيق': '[opcode](/ar/power-local-llm/opcode-review)',
            'نوعه': 'واجهة سطح مكتب لـ Claude Code',
            'الرخصة': 'AGPL-3.0',
            'اختره إذا': 'أردت تشغيل الجلسات من النافذة نفسها (macOS وLinux)',
          },
          {
            'التطبيق': '[CodePilot](/ar/power-local-llm/codepilot-review)',
            'نوعه': 'عميل سطح مكتب لمزوّدين عدة',
            'الرخصة': 'BSL 1.1',
            'اختره إذا': 'أردت محادثة نماذج محلية أو سحابية لا قراءة السجلات',
          },
          {
            'التطبيق': '[Langfuse](/ar/power-local-llm/langfuse-review)',
            'نوعه': 'منصة تتبّع تستضيفها بنفسك',
            'الرخصة': 'النواة MIT',
            'اختره إذا': 'تتتبّع تطبيقًا تبنيه بنفسك',
          },
        ],
        note: 'لم يُختبر أي منها مقابل Claude DevTools. تحقق من الرخصة والمنصات لدى كل مشروع قبل الاختيار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Claude DevTools مع النماذج المحلية؟',
            a: 'لا يذكر README ولا صفحات الوثائق التي قرأناها النماذج المحلية. التطبيق يقرأ ملفات سجلات Claude Code ولا يشغّل نموذجًا.',
          },
          {
            q: 'هل أحتاج إلى مفتاح API أو حساب؟',
            a: 'لا. تقول صفحة التثبيت إنه لا مفاتيح ولا تسجيل دخول لأن البيانات موجودة على جهازك. أما استخدام Claude Code نفسه فمسألة مستقلة.',
          },
          {
            q: 'هل يمكنني فحص جلسات على حاسوب آخر؟',
            a: 'نعم، تصف الوثائق وصولًا عبر SSH يقرأ إعدادات SSH لديك وينقل ملفات السجلات البعيدة.',
          },
          {
            q: 'لماذا اختفت جلسة قديمة؟',
            a: 'ربما حذفها Claude Code. يمكنك زيادة مدة الاحتفاظ في إعداداته أو تفعيل أرشيف التطبيق، لكن ذلك لا يعيد ما حُذف.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يؤدي Claude DevTools مهمة محددة: إظهار ما فعلته جلسة Claude Code فعلًا. هو مجاني وشيفرته مفتوحة وما زال يُحدَّث. استخدم تطبيق سطح المكتب على جهازك. وقبل Docker أو وضع الخادم اربط المنفذ بالعنوان 127.0.0.1 ولا تفتحه على شبكة مشتركة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع المشروع](https://claude-dev.tools) و[الوثائق](https://claude-dev.tools/docs)، قُرئت في 25 ديسمبر 2026.',
          '[README والرخصة](https://github.com/matt1398/claude-devtools) و[صفحة الأمان](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md) و[الإصدار 0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0).',
          '[ملف Compose](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) و[شيفرة الخادم المستقل](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts) في الإصدار 0.6.0.',
          '[وثائق Docker حول نشر المنافذ](https://docs.docker.com/engine/network/port-publishing/).',
          'بلاغا المستخدمين المفتوحان [253](https://github.com/matt1398/claude-devtools/issues/253) و[224](https://github.com/matt1398/claude-devtools/issues/224).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة opcode](/ar/power-local-llm/opcode-review) — واجهة سطح مكتب لجلسات Claude Code.',
          '[مراجعة CodePilot](/ar/power-local-llm/codepilot-review) — عميل سطح مكتب للنماذج المحلية والسحابية.',
          '[مراجعة Langfuse](/ar/power-local-llm/langfuse-review) — التتبّع والتقييم لتطبيقاتك.',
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
    heroImage: '/images/claude-devtools-review-hero-zh.webp',
    title: 'Claude DevTools：Docker 部署无需登录',
    seoTitle: 'Claude DevTools：Docker 部署无需登录',
    intro: '[Claude DevTools](https://claude-dev.tools) 是一款免费、采用 MIT 许可的查看器，用来阅读 Claude Code 写入磁盘的会话日志。它可在 macOS、Windows、Linux 或 Docker 中显示工具调用、token 用量和子代理运行情况。本文依据项目网站、代码仓库和源文件整理，查阅日期为2026年12月25日；PromptQuorum 未安装或测试过它。',
    metaDescription: 'Claude DevTools 在本机读取 Claude Code 日志，但其 Compose 文件会把网页界面发布到所有网络接口，而服务端代码中未发现登录验证。用 Docker 运行前请先检查端口设置。',
    twitterDescription: 'Claude DevTools 评测：免费的 Claude Code 日志查看器，Docker 部署前需要修正的一点，以及资料能确认的内容。',
    audience: '使用 Claude Code、想了解这款查看器能显示什么、如何安装，以及作为网页服务器运行前要做哪些防护的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude DevTools 评测',
    targetKeywords: [
      'claude devtools',
      'claude code 日志查看器',
      'claude code 会话记录',
      'claude code jsonl viewer',
      'claude devtools docker',
      'claude code token 用量',
      'claude devtools 安装',
    ],
    current_models_mentioned: [
      'Claude Code',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**Claude DevTools 是一款免费的桌面应用，把 Claude Code 的会话日志整理成可读的时间线，包括文件操作、命令和 token 用量。** **如果用 Docker 运行，请先修改端口那一行：自带的 Compose 文件会让网页界面在网络上可访问，而我们在服务端代码中没有找到登录验证。**',
    quickAnswerTop: {
      zh: {
        question: '使用 Claude DevTools 安全吗？',
        answer: '桌面应用读取的是本机日志。Docker 和服务器模式需要更谨慎，因为网页界面会显示完整对话，且我们没有看到任何密码步骤。',
        bullets: [
          '不需要从别的电脑访问时，请用桌面版。',
          '在 Docker 中把端口写成 127.0.0.1:3456:3456。',
          '像对待含密钥的源代码一样对待对话记录。',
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
        label: '安装之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Claude DevTools 是什么',
        anchor: 'what-is-claude-devtools',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '能显示什么',
        anchor: 'key-features',
      },
      {
        label: '网络与数据',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '替代工具',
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
            text: 'Claude DevTools 是 Claude Code 会话文件的查看器，既不是模型，也不能替代 Claude Code。',
          },
          {
            type: 'plain-terms',
            text: 'Claude Code 会在你的磁盘上为每次会话记日志，这款应用把日志排版出来，让你看清代理做了什么。',
          },
        ],
        items: [
          '0.6.0 版于2026年12月19日发布。',
          '免费开源，采用 MIT 许可证。',
          '提供 macOS、Windows、Linux 安装包以及 Homebrew cask。',
          '它不运行任何 AI 模型；查阅的页面没有提到本地模型。',
          '可选的会话归档默认关闭，保存的是明文副本。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上内容均来自项目网站、代码仓库和源文件。PromptQuorum 未安装、运行或做过安全测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Claude DevTools 之前',
        content: '**最需要确认的是谁能访问网页界面，因为它提供的是完整会话记录。**',
        items: [
          '快速安装时看不到的内容：[Compose 文件](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml)映射 3456 端口时没有指定主机地址，[Docker 会因此在主机的所有地址上发布它](https://docs.docker.com/engine/network/port-publishing/)。[独立服务器](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts)默认还接受任意网页来源的请求。',
          '解决办法：把映射改为 `127.0.0.1:3456:3456`。README 中的 `docker run` 示例已经这样写，[安装页面](https://claude-dev.tools/docs/installation)上的手动命令则没有。',
          '无需登录：项目自己的[安装页面](https://claude-dev.tools/docs/installation)就是这样写的。我们还查阅了 [0.6.0 版的服务端代码](https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http)，未发现密码或令牌校验。桌面应用中的服务器模式默认关闭。',
          '用户反馈：[一个未关闭的 issue](https://github.com/matt1398/claude-devtools/issues/253) 称在 0.5.0 版中，同一台电脑上的其他程序可以通过该服务器读取会话；[另一个](https://github.com/matt1398/claude-devtools/issues/224) 称按路径生效的规则导致 token 数偏高。',
          '本页的补充：把 Docker 暴露问题、一行修复方法和未解决的反馈汇总在一处，并在下文列出替代工具。',
        ],
        note: '查阅日期：2026年12月25日。这只是阅读文件的结果，并非安全审计。',
      },
      overview: {
        id: 'what-is-claude-devtools',
        title: 'Claude DevTools 是什么',
        content: [
          '**Claude DevTools 是 GitHub 账号 [matt1398](https://github.com/matt1398/claude-devtools) 名下的社区项目，读取 `~/.claude/` 中的日志并在屏幕上还原每次会话。** 它不封装也不修改 Claude Code，终端或 IDE 中启动的会话都可以查看。',
          '最新版本是2026年12月19日的 [0.6.0 版](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0)，上一版发布于2026年5月13日。据[日志说明](https://claude-dev.tools/docs/log-locations)，Claude Code 通常只保留本地记录 30 天，因此只能看到仍在磁盘上的会话。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**从 GitHub 发布页下载安装包，Mac 用户也可以用 Homebrew。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': 'macOS',
            '获取途径': '[arm64 或 x64 的 .dmg](https://github.com/matt1398/claude-devtools/releases/latest)，或 `brew install --cask claude-devtools`',
          },
          {
            '方式': 'Windows',
            '获取途径': '[.exe 安装包](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            '方式': 'Linux',
            '获取途径': '[AppImage、deb、rpm 或 pacman](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            '方式': 'Docker',
            '获取途径': '[docker compose up](https://github.com/matt1398/claude-devtools#docker--standalone-deployment)，端口 3456',
          },
          {
            '方式': '官方网站',
            '获取途径': '[claude-dev.tools](https://claude-dev.tools)',
          },
          {
            '方式': '源代码',
            '获取途径': '[matt1398/claude-devtools](https://github.com/matt1398/claude-devtools)，MIT 许可证',
          },
        ],
        note: 'README 建议 Mac 用户首次启动时右键选择“打开”，并说明 Windows SmartScreen 可能弹出警告。',
      },
      features: {
        id: 'key-features',
        title: 'Claude DevTools 能显示什么',
        content: [
          '**以下功能来自 README 和文档，本站未做测试。**',
        ],
        items: [
          '**工具调用。** 带行号的文件读取、行内差异形式的修改、完整的命令输出。',
          '**token 用量。** 每轮上下文按七类拆分，包括指令文件、工具输入输出和思考内容。',
          '**上下文压缩。** 显示 Claude Code 压缩上下文的位置以及丢掉了什么。',
          '**子代理与团队。** 每个代理单独的执行树、项目记忆查看器和跨会话搜索。',
          '**提醒与导出。** 对读取 .env、工具报错或用量过高发出通知；导出为 Markdown、JSON 或纯文本；通过 SSH 查看远程会话。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '网络与数据',
        content: [
          '**项目的[安全说明](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md)称没有遥测和分析，会话数据留在本机。** 桌面应用启动时向 GitHub 检查更新，只有在你配置后才使用 SSH。',
          '从 0.6.0 版起可开启会话归档，将副本保存 90 天、一年或十年。[发布说明](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0)提醒：这些副本是明文，可能包含密钥。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目自己的说法。PromptQuorum 没有检查该应用的网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**Claude Code 用户**：需要查清某次运行为何出错。',
          '**关注 token 用量的人**：想知道哪一轮把上下文占满了。',
          '**在服务器上运行代理的团队**：前提是网页界面只绑定本机，或放在自有访问控制之后。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Claude DevTools 的替代工具',
        columns: [
          '应用',
          '类型',
          '许可证',
          '适用场景',
        ],
        rows: [
          {
            '应用': '[opcode](/zh/power-local-llm/opcode-review)',
            '类型': 'Claude Code 桌面图形界面',
            '许可证': 'AGPL-3.0',
            '适用场景': '想在同一窗口里运行会话（macOS、Linux）',
          },
          {
            '应用': '[CodePilot](/zh/power-local-llm/codepilot-review)',
            '类型': '支持多家服务商的桌面客户端',
            '许可证': 'BSL 1.1',
            '适用场景': '想与本地或云端模型对话，而非查日志',
          },
          {
            '应用': '[Langfuse](/zh/power-local-llm/langfuse-review)',
            '类型': '自托管追踪平台',
            '许可证': '核心为 MIT',
            '适用场景': '追踪自己开发的应用',
          },
        ],
        note: '这些工具没有与 Claude DevTools 做过对比测试。选择前请到各项目页面核对许可证和支持平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Claude DevTools 支持本地模型吗？',
            a: 'README 和查阅过的文档页面都没有提到本地模型。该应用只读取 Claude Code 的日志文件，本身不运行模型。',
          },
          {
            q: '需要 API 密钥或账号吗？',
            a: '不需要。安装页面称数据本来就在本机，因此没有 API 密钥也没有登录。使用 Claude Code 本身则是另一回事。',
          },
          {
            q: '能查看另一台电脑上的会话吗？',
            a: '可以。文档介绍了通过 SSH 访问：读取你的 SSH 配置并传输远程日志文件。',
          },
          {
            q: '为什么旧会话不见了？',
            a: 'Claude Code 可能已经删除了它。你可以在 Claude Code 设置中延长保留期，或开启应用的归档功能，但已删除的文件无法找回。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Claude DevTools 的任务很专一：展示一次 Claude Code 会话实际做了什么。它免费、开源，并且仍在更新。在自己的电脑上用桌面版即可。使用 Docker 或服务器模式前，请把端口绑定到 127.0.0.1，不要向共享网络开放。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[项目网站](https://claude-dev.tools)与[文档](https://claude-dev.tools/docs)，查阅日期2026年12月25日。',
          '[README 与许可证](https://github.com/matt1398/claude-devtools)、[安全说明](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md)和 [0.6.0 版发布页](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0)。',
          '0.6.0 版的 [Compose 文件](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml)和[独立服务器源码](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts)。',
          '[Docker 端口发布文档](https://docs.docker.com/engine/network/port-publishing/)。',
          '未解决的用户反馈 [253](https://github.com/matt1398/claude-devtools/issues/253)、[224](https://github.com/matt1398/claude-devtools/issues/224)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[opcode 评测](/zh/power-local-llm/opcode-review) — 管理 Claude Code 会话的桌面界面。',
          '[CodePilot 评测](/zh/power-local-llm/codepilot-review) — 支持本地与云端模型的桌面客户端。',
          '[Langfuse 评测](/zh/power-local-llm/langfuse-review) — 为自研应用做追踪与评估。',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具总目录。',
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
    heroImage: '/images/claude-devtools-review-hero-ko.webp',
    title: 'Claude DevTools: Docker 설정에 로그인 절차 없음',
    seoTitle: 'Claude DevTools: Docker 설정에 로그인 절차 없음',
    intro: '[Claude DevTools](https://claude-dev.tools)는 Claude Code가 디스크에 저장하는 세션 로그를 읽는 MIT 라이선스의 무료 뷰어입니다. macOS, Windows, Linux, Docker에서 도구 호출, 토큰 사용량, 서브에이전트 실행을 보여 줍니다. 이 글은 2026년 12월 25일에 프로젝트 웹사이트, 저장소, 소스 파일을 읽고 정리했으며, PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Claude DevTools는 Claude Code 로그를 내 컴퓨터에서 읽지만, 함께 제공되는 Compose 파일은 웹 화면을 모든 네트워크 주소에 공개합니다. Docker 실행 전에 확인하세요.',
    twitterDescription: 'Claude DevTools 리뷰: Claude Code 무료 로그 뷰어, Docker에서 먼저 고쳐야 할 점과 자료로 확인되는 내용.',
    audience: 'Claude Code를 쓰며 이 뷰어가 무엇을 보여 주는지, 설치 방법, 웹 서버로 돌리기 전에 잠가야 할 것을 알고 싶은 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude DevTools 리뷰',
    targetKeywords: [
      'claude devtools',
      'claude code 로그 뷰어',
      'claude code 세션 보기',
      'claude code jsonl viewer',
      'claude devtools docker',
      'claude code 토큰 사용량',
      'claude devtools 설치',
    ],
    current_models_mentioned: [
      'Claude Code',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**Claude DevTools는 Claude Code 세션 로그를 파일 작업, 명령, 토큰 사용량의 타임라인으로 읽게 해 주는 무료 데스크톱 앱입니다.** **Docker로 실행한다면 먼저 포트 줄을 고치십시오. 함께 제공되는 Compose 파일은 웹 화면을 네트워크에 노출하며, 서버 코드에서 로그인 절차를 찾지 못했습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Claude DevTools는 안전하게 쓸 수 있습니까?',
        answer: '데스크톱 앱은 내 컴퓨터의 로그를 읽습니다. Docker와 서버 모드는 웹 화면에 대화 전체가 표시되고 비밀번호 단계가 보이지 않으므로 더 주의해야 합니다.',
        bullets: [
          '다른 기기에서 볼 필요가 없다면 데스크톱 앱을 설치하십시오.',
          'Docker에서는 포트를 127.0.0.1:3456:3456으로 지정하십시오.',
          '대화 기록은 비밀 정보가 담긴 코드처럼 다루십시오.',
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
        label: '설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Claude DevTools란',
        anchor: 'what-is-claude-devtools',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '보여 주는 내용',
        anchor: 'key-features',
      },
      {
        label: '네트워크와 데이터',
        anchor: 'privacy',
      },
      {
        label: '추천 대상',
        anchor: 'who-should-use',
      },
      {
        label: '대안',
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
            text: 'Claude DevTools는 Claude Code 세션 파일을 보는 뷰어이며, 모델도 Claude Code의 대체품도 아닙니다.',
          },
          {
            type: 'plain-terms',
            text: 'Claude Code는 세션마다 기록을 디스크에 남기고, 이 앱은 그 기록을 정리해 에이전트가 한 일을 읽을 수 있게 합니다.',
          },
        ],
        items: [
          '버전 0.6.0은 2026년 12월 19일에 공개되었습니다.',
          'MIT 라이선스의 무료 오픈 소스입니다.',
          'macOS, Windows, Linux 설치 파일과 Homebrew cask를 제공합니다.',
          'AI 모델을 실행하지 않으며, 확인한 페이지에는 로컬 모델 언급이 없습니다.',
          '선택 기능인 세션 보관은 기본적으로 꺼져 있고 평문 사본을 저장합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '모든 내용은 프로젝트 웹사이트, 저장소, 소스 파일에서 가져왔습니다. PromptQuorum은 앱을 설치, 실행, 보안 점검하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Claude DevTools 설치 전에',
        content: '**가장 먼저 확인할 것은 누가 웹 화면에 접속할 수 있느냐입니다. 그 화면은 세션 전체를 제공합니다.**',
        items: [
          '빠른 설치에서는 보이지 않는 점: [Compose 파일](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml)은 호스트 주소 없이 3456 포트를 연결하며, 이 경우 [Docker는 호스트의 모든 주소에 포트를 공개합니다](https://docs.docker.com/engine/network/port-publishing/). [단독 서버](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts)는 기본적으로 모든 웹 출처의 요청도 받습니다.',
          '해결 방법: 연결을 `127.0.0.1:3456:3456`으로 바꾸십시오. README의 `docker run` 예시는 이미 그렇게 되어 있지만 [설치 페이지](https://claude-dev.tools/docs/installation)의 수동 명령은 그렇지 않습니다.',
          '로그인 없음: 프로젝트의 [설치 페이지](https://claude-dev.tools/docs/installation)가 직접 그렇게 설명합니다. 또한 [버전 0.6.0의 서버 코드](https://github.com/matt1398/claude-devtools/tree/v0.6.0/src/main/http)를 읽었지만 비밀번호나 토큰 확인을 찾지 못했습니다. 데스크톱 앱의 서버 모드는 기본적으로 꺼져 있습니다.',
          '사용자 보고: [열려 있는 이슈](https://github.com/matt1398/claude-devtools/issues/253)는 버전 0.5.0에서 같은 컴퓨터의 다른 프로그램이 이 서버로 세션을 읽을 수 있다고 알립니다. [다른 이슈](https://github.com/matt1398/claude-devtools/issues/224)는 경로 지정 규칙 때문에 토큰 수가 부풀려진다고 보고합니다.',
          '이 페이지가 더하는 것: Docker 노출, 한 줄 해결책, 열린 보고를 한곳에 모았고 아래에 대안을 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 파일을 읽은 결과이며 보안 감사가 아닙니다.',
      },
      overview: {
        id: 'what-is-claude-devtools',
        title: 'Claude DevTools란',
        content: [
          '**Claude DevTools는 GitHub 계정 [matt1398](https://github.com/matt1398/claude-devtools)의 커뮤니티 프로젝트로, `~/.claude/`의 로그를 읽어 각 세션을 화면에 재구성합니다.** Claude Code를 감싸거나 바꾸지 않으며 터미널이나 IDE에서 시작한 세션에 모두 쓸 수 있습니다.',
          '최신 버전은 2026년 12월 19일의 [0.6.0](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0)이며 이전 버전은 2026년 5월 13일에 나왔습니다. [로그 안내](https://claude-dev.tools/docs/log-locations)에 따르면 Claude Code는 로컬 기록을 보통 30일 보관하므로 디스크에 남은 세션만 볼 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**GitHub 릴리스 페이지에서 설치 파일을 받거나 Mac에서는 Homebrew를 사용합니다.**',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': 'macOS',
            '받는 곳': '[arm64 또는 x64 .dmg](https://github.com/matt1398/claude-devtools/releases/latest), 또는 `brew install --cask claude-devtools`',
          },
          {
            '방법': 'Windows',
            '받는 곳': '[.exe 설치 파일](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            '방법': 'Linux',
            '받는 곳': '[AppImage, deb, rpm, pacman](https://github.com/matt1398/claude-devtools/releases/latest)',
          },
          {
            '방법': 'Docker',
            '받는 곳': '[docker compose up](https://github.com/matt1398/claude-devtools#docker--standalone-deployment), 3456 포트',
          },
          {
            '방법': '웹사이트',
            '받는 곳': '[claude-dev.tools](https://claude-dev.tools)',
          },
          {
            '방법': '소스 코드',
            '받는 곳': '[matt1398/claude-devtools](https://github.com/matt1398/claude-devtools), MIT 라이선스',
          },
        ],
        note: 'README는 Mac에서 처음 실행할 때 마우스 오른쪽 버튼으로 ‘열기’를 선택하라고 안내하며, Windows에서는 SmartScreen 경고가 뜰 수 있다고 알립니다.',
      },
      features: {
        id: 'key-features',
        title: 'Claude DevTools가 보여 주는 내용',
        content: [
          '**아래 기능은 README와 문서의 설명이며 직접 시험하지 않았습니다.**',
        ],
        items: [
          '**도구 호출.** 줄 번호가 있는 파일 읽기, 인라인 diff 형태의 수정, 명령의 전체 출력.',
          '**토큰 사용량.** 턴별 컨텍스트를 지시 파일, 도구 입출력, 사고 과정 등 7개 항목으로 구분.',
          '**압축.** Claude Code가 컨텍스트를 압축한 지점과 빠진 내용.',
          '**서브에이전트와 팀.** 에이전트별 실행 트리, 프로젝트 메모리 보기, 세션 전체 검색.',
          '**알림과 내보내기.** .env 접근, 도구 오류, 높은 사용량 알림, Markdown·JSON·텍스트 내보내기, SSH 원격 세션.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '네트워크와 데이터',
        content: [
          '**프로젝트의 [보안 문서](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md)는 원격 측정이나 분석이 없고 세션 데이터는 내 컴퓨터에 남는다고 설명합니다.** 데스크톱 앱은 시작할 때 GitHub에서 업데이트를 확인하며 SSH는 설정한 경우에만 사용합니다.',
          '버전 0.6.0부터는 사본을 90일, 1년, 10년 보관하는 세션 보관 기능을 켤 수 있습니다. [릴리스 노트](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0)는 사본이 평문이며 비밀 정보가 담길 수 있다고 경고합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '위 내용은 프로젝트의 자체 설명입니다. PromptQuorum은 앱의 네트워크 통신을 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**Claude Code 사용자** 가운데 실행이 실패한 이유를 찾아야 하는 분.',
          '**토큰 사용량을 관리하는 분** 가운데 어느 턴이 컨텍스트를 채웠는지 보고 싶은 분.',
          '**서버에서 에이전트를 돌리는 팀**. 단, 웹 화면을 로컬에만 연결하거나 자체 접근 통제 뒤에 두어야 합니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Claude DevTools 대안',
        columns: [
          '앱',
          '종류',
          '라이선스',
          '이럴 때 선택',
        ],
        rows: [
          {
            '앱': '[opcode](/ko/power-local-llm/opcode-review)',
            '종류': 'Claude Code용 데스크톱 GUI',
            '라이선스': 'AGPL-3.0',
            '이럴 때 선택': '같은 창에서 세션도 실행하고 싶을 때 (macOS, Linux)',
          },
          {
            '앱': '[CodePilot](/ko/power-local-llm/codepilot-review)',
            '종류': '여러 제공사를 지원하는 데스크톱 클라이언트',
            '라이선스': 'BSL 1.1',
            '이럴 때 선택': '로그보다 로컬·클라우드 모델과 대화하고 싶을 때',
          },
          {
            '앱': '[Langfuse](/ko/power-local-llm/langfuse-review)',
            '종류': '자체 호스팅 트레이싱 플랫폼',
            '라이선스': '코어 MIT',
            '이럴 때 선택': '직접 만드는 애플리케이션을 추적할 때',
          },
        ],
        note: '이 도구들을 Claude DevTools와 비교 테스트하지 않았습니다. 선택 전에 각 프로젝트의 라이선스와 지원 플랫폼을 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Claude DevTools는 로컬 모델과 함께 쓸 수 있습니까?',
            a: 'README와 확인한 문서 페이지에는 로컬 모델 언급이 없습니다. 이 앱은 Claude Code의 로그 파일을 읽을 뿐 모델을 실행하지 않습니다.',
          },
          {
            q: 'API 키나 계정이 필요합니까?',
            a: '필요 없습니다. 설치 페이지는 데이터가 이미 내 컴퓨터에 있으므로 API 키도 로그인도 없다고 설명합니다. Claude Code 사용은 별개의 문제입니다.',
          },
          {
            q: '다른 컴퓨터의 세션도 볼 수 있습니까?',
            a: '네. SSH 설정을 읽고 원격 로그 파일을 가져오는 방식이 문서에 설명되어 있습니다.',
          },
          {
            q: '예전 세션이 보이지 않는 이유는 무엇입니까?',
            a: 'Claude Code가 이미 삭제했을 수 있습니다. 설정에서 보관 기간을 늘리거나 앱의 보관 기능을 켤 수 있지만, 삭제된 파일은 복구되지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Claude DevTools가 하는 일은 분명합니다. Claude Code 세션이 실제로 무엇을 했는지 보여 줍니다. 무료이고 소스가 공개되어 있으며 업데이트가 이어지고 있습니다. 내 컴퓨터에서는 데스크톱 앱을 쓰십시오. Docker나 서버 모드를 쓰기 전에는 포트를 127.0.0.1에 묶고 공유 네트워크에 열지 마십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[프로젝트 웹사이트](https://claude-dev.tools)와 [문서](https://claude-dev.tools/docs), 2026년 12월 25일 확인.',
          '[README와 라이선스](https://github.com/matt1398/claude-devtools), [보안 문서](https://github.com/matt1398/claude-devtools/blob/main/SECURITY.md), [0.6.0 릴리스](https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0).',
          '버전 0.6.0의 [Compose 파일](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml)과 [단독 서버 소스](https://github.com/matt1398/claude-devtools/blob/v0.6.0/src/main/standalone.ts).',
          '[포트 공개에 관한 Docker 문서](https://docs.docker.com/engine/network/port-publishing/).',
          '열려 있는 사용자 보고 [253](https://github.com/matt1398/claude-devtools/issues/253), [224](https://github.com/matt1398/claude-devtools/issues/224).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[opcode 리뷰](/ko/power-local-llm/opcode-review) — Claude Code 세션용 데스크톱 화면.',
          '[CodePilot 리뷰](/ko/power-local-llm/codepilot-review) — 로컬·클라우드 모델용 데스크톱 클라이언트.',
          '[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — 자체 애플리케이션의 추적과 평가.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
