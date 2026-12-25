// Atlas Review: desktop app + CLI that records what coding agents do (Antarys Inc.)
// Slug: atlas-review
// Companion to: emdash-review, orca-review, t3-code-review
// Sources (all read 2026-12-25, no hands-on testing): tryatlas.cc, /privacy and /terms (updated 2026-12-19), docs.tryatlas.cc
// (install, quickstart, ai-access, atlas-agent, capture, memory), github.com/tryatlas/atlas (README, TELEMETRY.md, releases,
// modelchat.rs, issues 301, 335, 370). Team price is billed by the vendor in USD, so no local prices are researched.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.tryatlas.cc/',
    nugget: {
      angle: 'built-in agent needs paid AI credits',
      fact: 'A fresh install ships only Atlas Agent, which needs a synced organization with AI credits; every Free organization starts without them.',
      sourceUrl: 'https://docs.tryatlas.cc/docs/team/ai-access',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/atlas-review-hero-en.webp',
    title: 'Atlas Review: Built-In Agent Needs Paid AI Credits',
    seoTitle: 'Atlas Review: Built-In Agent Needs Paid AI Credits',
    intro: '[Atlas](https://www.tryatlas.cc/) is an open-source desktop app and command-line tool from Antarys Inc. that records what coding agents such as Claude Code and Codex do and links each session to the commits it produced. This review is based on the project\'s website, documentation, legal pages and GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested Atlas.',
    metaDescription: 'Atlas records coding agent sessions on your machine, but its own agent needs AI credits that Free organizations do not have. Limits and privacy.',
    twitterDescription: 'Atlas review: a free, open-source record of coding agent sessions. Its own agent needs AI credits, and telemetry is on until you switch it off.',
    audience: 'Developers and engineering leads who run coding agents and want to know what Atlas keeps local, what needs an account and what costs money.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Atlas review',
    targetKeywords: [
      'atlas review',
      'atlas coding agent',
      'tryatlas',
      'atlas desktop app agents',
      'coding agent session history',
      'atlas vs emdash',
      'atlas agent credits',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Atlas is a place to run coding agents and keep a record of what each one did, with the record stored on your own machine in Local mode.** **The catch is its own agent: a fresh install contains only Atlas Agent, and that one needs a synced organization with AI credits before it answers.**',
    quickAnswerTop: {
      en: {
        question: 'Is Atlas free to use?',
        answer: 'The app is free and open source, and the website lists a free Community plan for up to 3 members with your own AI subscription. Per the [documentation](https://docs.tryatlas.cc/docs/team/ai-access), a Free organization starts with no AI credits, so Atlas Agent stays disabled until you buy them; agents such as Claude Code run on your own subscription or keys.',
        bullets: [
          'Desktop builds for macOS 11+, Windows 10+ and Linux.',
          'Session capture is switched off until you enable it per project.',
          'Local capture needs no account and no network.',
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
        label: 'What Is Atlas?',
        anchor: 'what-is-atlas',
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
            text: 'Atlas is an Apache-2.0 workspace that runs several coding agents and links their sessions to your Git commits.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a logbook for coding agents: you can look up which prompt led to which change.',
          },
        ],
        items: [
          'Latest release: 0.6.0, published on 9 December 2026 and tagged as alpha.',
          'Maker: Antarys Inc., with a Dover, Delaware address in its legal pages.',
          'Cloud-based agents send what they read to their providers, outside your machine.',
          'Paid tier: the website lists Team at $9.99 per seat per month.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Checked on 25 December 2026 against the project\'s own pages. PromptQuorum has not run Atlas, so reliability and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Atlas',
        content: '**Decide which agent you will use before you open it, because the bundled one is not ready on a free account.**',
        items: [
          'What a quick start does not give you: the [quickstart](https://docs.tryatlas.cc/docs/getting-started/quickstart) says to install another agent, such as Claude Code, Codex or OpenCode, from the agent picker if you want to start without a synced organization.',
          'Known problems: an [open issue](https://github.com/tryatlas/atlas/issues/370) reports that agent shell commands failed on the Linux 0.4.0 build; a [second report](https://github.com/tryatlas/atlas/issues/335) says memory extraction stops silently without AI credits or your own provider key.',
          'Be careful: another [open issue](https://github.com/tryatlas/atlas/issues/301), dated 22 September 2026, says a patch you approve by hand is written outside the sandbox. PromptQuorum did not check current code.',
          'Alternatives: pick one of the three apps compared below if you only need to run agents side by side and no team record.',
          'What this page adds: the account, credit and data rules from five documents in one place.',
        ],
        note: 'Issue reports are users\' or contributors\' statements and were open when read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-atlas',
        title: 'What Is Atlas?',
        content: [
          '**Atlas is a desktop development environment built around coding agents: chat sessions, an editor, a terminal, Git views and a timeline in one window.** The [repository](https://github.com/tryatlas/atlas) calls it a control and visibility layer for teams. It is a different product from other software that uses the name Atlas.',
          'External agents are started as their own programs over the Agent Client Protocol. A separate tool, [atlas-cli](https://github.com/tryatlas/cli), records agents you run in a terminal on macOS and Linux.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Installers come from the project website or its GitHub releases page.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac (Apple Silicon, Intel)',
            'How to get it': '[.dmg from releases](https://github.com/tryatlas/atlas/releases), macOS 11+',
          },
          {
            Option: 'Windows 10+ (x64)',
            'How to get it': '[.msi from releases](https://github.com/tryatlas/atlas/releases)',
          },
          {
            Option: 'Linux x86-64 / arm64',
            'How to get it': '[deb, rpm, AppImage, tarball](https://github.com/tryatlas/atlas/releases)',
          },
          {
            Option: 'Terminal only',
            'How to get it': '[atlas-cli](https://github.com/tryatlas/cli), macOS and Linux',
          },
          {
            Option: 'Website',
            'How to get it': '[tryatlas.cc](https://www.tryatlas.cc/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[tryatlas.cc/privacy](https://www.tryatlas.cc/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/tryatlas/atlas](https://github.com/tryatlas/atlas)',
          },
        ],
        note: 'The [install guide](https://docs.tryatlas.cc/docs/getting-started/install) says the macOS build is signed and notarized and lists glibc 2.35 and WebKitGTK 4.1 for Linux. Plans on the website: Community free with up to 3 members; Team $9.99 per seat per month with $10 of AI, 5 GB and 200 scans a seat; Enterprise on request.',
      },
      features: {
        id: 'key-features',
        title: 'What Atlas Does',
        content: [
          '**These functions are described in the project\'s documentation; none was tested here.**',
        ],
        items: [
          '**Session record.** Once enabled for a project, prompts, replies, tool calls and file changes are stored in the project\'s `.atlas` folder, with secrets redacted before writing.',
          '**Commit links.** Each commit is tied back to the session that wrote it, including commits made outside the app.',
          '**Shared memory.** A memory server on your computer lets agents that support it read decisions and dead ends recorded by others.',
          '**Team timeline.** A project set to Cloud syncs the agent record to your organization; per the README, the source tree is not uploaded by the timeline.',
          '**Permission modes.** Atlas Agent asks by default; its Bypass mode runs everything with full access to your machine.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Local mode keeps the session record on your disk, but that does not make the AI itself local.** External agents talk to their own providers as they normally would. Per the [Terms of Service](https://www.tryatlas.cc/terms), a request to a model provided through Atlas passes through Atlas\'s gateway even from a Local project, on to partners it names as OpenAI, Anthropic and Cloudflare.',
          'The [telemetry file](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md) says usage data goes to PostHog by default and is linked to your account when you sign in; the switch is under Settings, General, "Share usage data". The built-in Model Chat [provider list](https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs) we read contains hosted services only, so running a model on your own hardware depends on the external agent you choose.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s statements. PromptQuorum has not inspected network traffic. The [privacy policy](https://www.tryatlas.cc/privacy) also covers hosted services that Local mode does not use.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Reliability.** Releases carry an alpha tag, and no task was run here.',
          '**Local models.** Whether a given external agent works with a local model inside Atlas was not tested.',
          '**Secret redaction.** How completely it catches keys was not checked.',
          '**Windows signing.** The README describes signing through SignPath for release-workflow installers; no file was inspected.',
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
            App: '[Emdash](/power-local-llm/emdash-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Parallel agents in Git worktrees, no model',
          },
          {
            App: '[Orca](/power-local-llm/orca-review)',
            Platforms: 'Desktop, iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Worktrees plus phone companion apps',
          },
          {
            App: '[T3 Code](/power-local-llm/t3-code-review)',
            Platforms: 'Desktop, web, phone',
            'Price / license': 'Free / MIT',
            'Key difference': 'One interface for agents you already pay',
          },
        ],
        note: 'Atlas puts the weight on a searchable team record; these three put it on running agents. None was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Atlas replace Claude Code or Codex?',
            a: 'No. It runs them as external agents and records their work; you still need their subscriptions or keys.',
          },
          {
            q: 'Can I use Atlas for a team without uploading code?',
            a: 'The timeline syncs the record of agent work, which can quote files an agent read. Check the preview Atlas shows before the first upload.',
          },
          {
            q: 'Is there an Atlas phone app?',
            a: 'The documentation says the mobile app is not in the App Store or Google Play yet and does not run agents.',
          },
          {
            q: 'How do I stop the recording?',
            a: 'Capture is opt-in per project, so a project you never enable is not captured.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Atlas suits developers and small teams that already pay for coding agents and keep losing track of who changed what. Start in Local mode, turn off usage sharing if you object to it, and budget for credits only if you want Atlas\'s own agent or cloud features. Skip it if you want a finished, stable product or an assistant that runs its models on your hardware out of the box.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Atlas website](https://www.tryatlas.cc/): plans and product description, read 25 December 2026.',
          '[GitHub repository](https://github.com/tryatlas/atlas) and [releases](https://github.com/tryatlas/atlas/releases): README, license, version and date.',
          'Documentation: [install](https://docs.tryatlas.cc/docs/getting-started/install), [quickstart](https://docs.tryatlas.cc/docs/getting-started/quickstart), [AI access and spend](https://docs.tryatlas.cc/docs/team/ai-access).',
          '[Privacy policy](https://www.tryatlas.cc/privacy), [Terms](https://www.tryatlas.cc/terms) and [telemetry file](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Emdash](/power-local-llm/emdash-review) — parallel coding agents in Git worktrees.',
          '[Orca](/power-local-llm/orca-review) — an agent IDE with phone companions.',
          '[T3 Code](/power-local-llm/t3-code-review) — a shared interface for coding agents.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Atlas Review: Built-In Agent Needs Paid AI Credits',
      description: 'Atlas records coding agent sessions on your machine, but its own agent needs AI credits that Free organizations do not have. Limits and privacy.',
      url: 'https://www.promptquorum.com/power-local-llm/atlas-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Expert',
      about: [
        {
          '@type': 'Thing',
          name: 'Atlas',
        },
        {
          '@type': 'Thing',
          name: 'Coding agents',
        },
        {
          '@type': 'Thing',
          name: 'Desktop application',
        },
        {
          '@type': 'Thing',
          name: 'Antarys Inc.',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/atlas-review',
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
          name: 'Atlas Review',
          item: 'https://www.promptquorum.com/power-local-llm/atlas-review',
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
    heroImage: '/images/atlas-review-hero-de.webp',
    title: 'Atlas im Test der Quellen: Eigener Agent braucht AI-Credits',
    seoTitle: 'Atlas Review: Eigener Agent braucht bezahlte Credits',
    intro: '[Atlas](https://www.tryatlas.cc/) ist eine quelloffene Desktop-App mit Kommandozeilenwerkzeug von Antarys Inc., die festhält, was Coding-Agenten wie Claude Code und Codex tun, und jede Sitzung mit den entstandenen Commits verknüpft. Diese Rezension stützt sich auf Website, Dokumentation, Rechtstexte und GitHub-Repository des Projekts, gelesen am 25. Dezember 2026; PromptQuorum hat Atlas weder installiert noch getestet.',
    metaDescription: 'Atlas speichert Sitzungen von Coding-Agenten auf Ihrem Rechner, doch der eigene Agent braucht Credits, die Free-Konten fehlen. Grenzen und Datenschutz.',
    twitterDescription: 'Atlas: kostenloses, quelloffenes Protokoll für Coding-Agenten. Der eigene Agent braucht AI-Credits, und die Telemetrie ist bis zum Abschalten aktiv.',
    audience: 'Entwickler und Teamleads, die Coding-Agenten nutzen und wissen möchten, was Atlas lokal behält, was ein Konto braucht und was Geld kostet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Atlas Review',
    targetKeywords: [
      'atlas review deutsch',
      'atlas coding agent',
      'tryatlas',
      'atlas desktop app agenten',
      'coding agent sitzungsverlauf',
      'atlas vs emdash',
      'atlas agent credits',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Atlas ist eine Umgebung, in der Coding-Agenten laufen und deren Arbeit protokolliert wird; im Modus Local liegt das Protokoll auf dem eigenen Rechner.** **Der Haken ist der eigene Agent: Eine frische Installation enthält nur Atlas Agent, und dieser braucht eine synchronisierte Organisation mit AI-Credits, bevor er antwortet.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Atlas kostenlos?',
        answer: 'Die App ist kostenlos und quelloffen, und die Website nennt einen kostenlosen Community-Tarif für bis zu 3 Mitglieder mit eigenem KI-Abo. Laut [Dokumentation](https://docs.tryatlas.cc/docs/team/ai-access) startet eine Free-Organisation ohne AI-Credits; Atlas Agent bleibt deshalb bis zum Kauf gesperrt, während Agenten wie Claude Code über Ihr eigenes Abo oder Ihre Schlüssel laufen.',
        bullets: [
          'Desktop-Builds für macOS 11+, Windows 10+ und Linux.',
          'Die Sitzungsaufzeichnung ist aus, bis Sie sie je Projekt einschalten.',
          'Lokale Aufzeichnung braucht weder Konto noch Netz.',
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
        label: 'Was ist Atlas?',
        anchor: 'what-is-atlas',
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
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'Atlas ist ein Arbeitsplatz unter Apache-2.0, der mehrere Coding-Agenten ausführt und ihre Sitzungen mit Ihren Git-Commits verknüpft.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich ein Logbuch für Coding-Agenten vor: Sie können nachsehen, welcher Prompt zu welcher Änderung geführt hat.',
          },
        ],
        items: [
          'Neueste Version: 0.6.0, veröffentlicht am 9. Dezember 2026 und als Alpha gekennzeichnet.',
          'Anbieter: Antarys Inc., in den Rechtstexten mit Anschrift in Dover, Delaware.',
          'Cloud-Agenten senden Gelesenes an ihre Anbieter, also aus Ihrem Rechner hinaus.',
          'Bezahltarif: Die Website nennt Team für $9.99 pro Sitz und Monat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Geprüft am 25. Dezember 2026 anhand der Projektseiten. PromptQuorum hat Atlas nicht ausgeführt; Zuverlässigkeit und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Atlas installieren',
        content: '**Legen Sie vor dem ersten Start fest, welchen Agenten Sie nutzen, denn der mitgelieferte ist im Gratiskonto nicht einsatzbereit.**',
        items: [
          'Was der Schnellstart nicht liefert: Laut [Quickstart](https://docs.tryatlas.cc/docs/getting-started/quickstart) installiert man über die Agentenauswahl einen anderen Agenten wie Claude Code, Codex oder OpenCode, wenn man ohne synchronisierte Organisation beginnen will.',
          'Bekannte Probleme: Ein [offenes Issue](https://github.com/tryatlas/atlas/issues/370) meldet, dass Shell-Befehle der Agenten im Linux-Build 0.4.0 fehlschlugen; eine [zweite Meldung](https://github.com/tryatlas/atlas/issues/335) besagt, die Memory-Extraktion setze ohne Credits oder eigenen Provider-Schlüssel stillschweigend aus.',
          'Vorsicht: Ein weiteres [offenes Issue](https://github.com/tryatlas/atlas/issues/301) vom 22. September 2026 besagt, ein von Hand bestätigter Patch werde außerhalb der Sandbox geschrieben. PromptQuorum hat den aktuellen Code nicht geprüft.',
          'Alternativen: Wer nur Agenten nebeneinander ausführen will und kein Teamprotokoll braucht, findet unten drei Apps zum Vergleich.',
          'Was diese Seite ergänzt: Regeln zu Konto, Credits und Daten aus fünf Dokumenten an einer Stelle.',
        ],
        note: 'Issue-Meldungen sind Aussagen von Nutzern oder Mitwirkenden und waren beim Lesen am 25. Dezember 2026 offen.',
      },
      overview: {
        id: 'what-is-atlas',
        title: 'Was ist Atlas?',
        content: [
          '**Atlas ist eine Desktop-Entwicklungsumgebung rund um Coding-Agenten: Chat-Sitzungen, Editor, Terminal, Git-Ansichten und eine Timeline in einem Fenster.** Das [Repository](https://github.com/tryatlas/atlas) bezeichnet sie als Kontroll- und Sichtbarkeitsschicht für Teams. Andere Software namens Atlas ist ein anderes Produkt.',
          'Externe Agenten starten als eigene Programme über das Agent Client Protocol. Das separate Werkzeug [atlas-cli](https://github.com/tryatlas/cli) zeichnet unter macOS und Linux Agenten auf, die im Terminal laufen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die Installer gibt es auf der Projektwebsite oder auf der GitHub-Releases-Seite.**',
        ],
        columns: [
          'Variante',
          'So geht es',
        ],
        rows: [
          {
            Variante: 'Mac (Apple Silicon, Intel)',
            'So geht es': '[.dmg aus den Releases](https://github.com/tryatlas/atlas/releases), macOS 11+',
          },
          {
            Variante: 'Windows 10+ (x64)',
            'So geht es': '[.msi aus den Releases](https://github.com/tryatlas/atlas/releases)',
          },
          {
            Variante: 'Linux x86-64 / arm64',
            'So geht es': '[deb, rpm, AppImage, Tarball](https://github.com/tryatlas/atlas/releases)',
          },
          {
            Variante: 'Nur Terminal',
            'So geht es': '[atlas-cli](https://github.com/tryatlas/cli), macOS und Linux',
          },
          {
            Variante: 'Website',
            'So geht es': '[tryatlas.cc](https://www.tryatlas.cc/)',
          },
          {
            Variante: 'Datenschutz',
            'So geht es': '[tryatlas.cc/privacy](https://www.tryatlas.cc/privacy)',
          },
          {
            Variante: 'Quellcode',
            'So geht es': '[github.com/tryatlas/atlas](https://github.com/tryatlas/atlas)',
          },
        ],
        note: 'Laut [Installationsanleitung](https://docs.tryatlas.cc/docs/getting-started/install) ist der macOS-Build signiert und notarisiert; für Linux werden glibc 2.35 und WebKitGTK 4.1 genannt. Tarife laut Website: Community kostenlos mit bis zu 3 Mitgliedern; Team $9.99 pro Sitz und Monat mit $10 AI-Guthaben, 5 GB und 200 Scans je Sitz; Enterprise auf Anfrage. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      features: {
        id: 'key-features',
        title: 'Was Atlas kann',
        content: [
          '**Diese Funktionen beschreibt die Projektdokumentation; keine wurde hier getestet.**',
        ],
        items: [
          '**Sitzungsprotokoll.** Nach dem Einschalten werden Prompts, Antworten, Werkzeugaufrufe und Dateiänderungen im Ordner `.atlas` des Projekts gespeichert; Geheimnisse werden vor dem Schreiben geschwärzt.',
          '**Commit-Verknüpfung.** Jeder Commit wird der Sitzung zugeordnet, die ihn verfasst hat, auch wenn er außerhalb der App entstand.',
          '**Gemeinsames Gedächtnis.** Ein Memory-Server auf Ihrem Rechner lässt geeignete Agenten Entscheidungen und Sackgassen anderer lesen.',
          '**Team-Timeline.** Ein Cloud-Projekt synchronisiert das Protokoll mit der Organisation; laut README lädt die Timeline den Quellbaum nicht hoch.',
          '**Berechtigungsmodi.** Atlas Agent fragt standardmäßig nach; der Modus Bypass führt alles mit vollem Zugriff auf den Rechner aus.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Im Modus Local bleibt das Sitzungsprotokoll auf Ihrer Festplatte, die KI selbst wird dadurch aber nicht lokal.** Externe Agenten kommunizieren wie gewohnt mit ihren eigenen Anbietern. Laut [Nutzungsbedingungen](https://www.tryatlas.cc/terms) läuft eine Anfrage an ein von Atlas bereitgestelltes Modell auch aus einem Local-Projekt über das Atlas-Gateway an Partner, die als OpenAI, Anthropic und Cloudflare benannt sind.',
          'Laut [Telemetrie-Datei](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md) gehen Nutzungsdaten standardmäßig an PostHog und werden nach der Anmeldung Ihrem Konto zugeordnet; abschalten lässt sich das unter Settings, General, "Share usage data". Die von uns gelesene [Anbieterliste](https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs) des eingebauten Model Chat enthält nur gehostete Dienste; ob ein Modell auf eigener Hardware läuft, hängt vom gewählten externen Agenten ab.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts. PromptQuorum hat keinen Netzwerkverkehr untersucht. Die [Datenschutzerklärung](https://www.tryatlas.cc/privacy) deckt auch gehostete Dienste ab, die der Modus Local nicht nutzt.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Zuverlässigkeit.** Die Releases tragen ein Alpha-Kennzeichen, und hier wurde keine Aufgabe ausgeführt.',
          '**Lokale Modelle.** Ob ein bestimmter externer Agent in Atlas mit lokalem Modell arbeitet, wurde nicht getestet.',
          '**Schwärzung.** Wie vollständig sie Schlüssel erfasst, wurde nicht geprüft.',
          '**Windows-Signatur.** Laut README werden Installer aus dem Release-Workflow über SignPath signiert; eine Datei wurde nicht untersucht.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            App: '[Emdash](/de/power-local-llm/emdash-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / Apache-2.0',
            Unterschied: 'Parallele Agenten in Git-Worktrees',
          },
          {
            App: '[Orca](/de/power-local-llm/orca-review)',
            Plattformen: 'Desktop, iOS, Android',
            'Preis / Lizenz': 'Gratis / MIT',
            Unterschied: 'Worktrees plus Begleit-Apps fürs Handy',
          },
          {
            App: '[T3 Code](/de/power-local-llm/t3-code-review)',
            Plattformen: 'Desktop, Web, Handy',
            'Preis / Lizenz': 'Gratis / MIT',
            Unterschied: 'Eine Oberfläche für bezahlte Agenten',
          },
        ],
        note: 'Atlas setzt auf ein durchsuchbares Teamprotokoll, die drei anderen auf das Ausführen von Agenten. Ein direkter Vergleichstest fand nicht statt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ersetzt Atlas Claude Code oder Codex?',
            a: 'Nein. Atlas führt sie als externe Agenten aus und protokolliert ihre Arbeit; deren Abos oder Schlüssel brauchen Sie weiterhin.',
          },
          {
            q: 'Kann ein Team Atlas nutzen, ohne Code hochzuladen?',
            a: 'Die Timeline synchronisiert das Protokoll der Agentenarbeit, das gelesene Dateiinhalte zitieren kann. Prüfen Sie vor dem ersten Upload die Vorschau.',
          },
          {
            q: 'Gibt es eine Atlas-App fürs Handy?',
            a: 'Laut Dokumentation ist die Mobil-App noch nicht im App Store oder bei Google Play und führt keine Agenten aus.',
          },
          {
            q: 'Wie verhindere ich die Aufzeichnung?',
            a: 'Die Erfassung muss je Projekt eingeschaltet werden; ein nie aktiviertes Projekt wird nicht erfasst.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Atlas passt zu Entwicklern und kleinen Teams, die bereits für Coding-Agenten zahlen und den Überblick verlieren, wer was geändert hat. Beginnen Sie im Modus Local, schalten Sie die Nutzungsdaten ab, falls Sie diese nicht teilen wollen, und planen Sie Credits nur für den eigenen Agenten oder Cloud-Funktionen ein. Wer ein ausgereiftes, stabiles Produkt oder von Haus aus Modelle auf eigener Hardware sucht, sollte verzichten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Atlas-Website](https://www.tryatlas.cc/): Tarife und Produktbeschreibung, gelesen am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/tryatlas/atlas) und [Releases](https://github.com/tryatlas/atlas/releases): README, Lizenz, Version und Datum.',
          'Dokumentation: [Installation](https://docs.tryatlas.cc/docs/getting-started/install), [Quickstart](https://docs.tryatlas.cc/docs/getting-started/quickstart), [AI-Zugang und Ausgaben](https://docs.tryatlas.cc/docs/team/ai-access).',
          '[Datenschutzerklärung](https://www.tryatlas.cc/privacy), [Nutzungsbedingungen](https://www.tryatlas.cc/terms) und [Telemetrie-Datei](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Emdash](/de/power-local-llm/emdash-review) — parallele Coding-Agenten in Git-Worktrees.',
          '[Orca](/de/power-local-llm/orca-review) — eine Agenten-IDE mit Handy-Begleitern.',
          '[T3 Code](/de/power-local-llm/t3-code-review) — eine gemeinsame Oberfläche für Coding-Agenten.',
          '[Local LLM Software Directory](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    heroImage: '/images/atlas-review-hero-es.webp',
    title: 'Análisis de Atlas: su agente propio exige créditos de pago',
    seoTitle: 'Atlas: su agente integrado exige créditos de pago',
    intro: '[Atlas](https://www.tryatlas.cc/) es una app de escritorio de código abierto, con herramienta de línea de comandos, de Antarys Inc. Registra lo que hacen agentes de programación como Claude Code y Codex y enlaza cada sesión con los commits que produjo. Este análisis se basa en la web, la documentación, los textos legales y el repositorio de GitHub del proyecto, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Atlas.',
    metaDescription: 'Atlas guarda en tu equipo las sesiones de tus agentes de código, pero su agente propio exige créditos que las cuentas gratis no tienen. Límites.',
    twitterDescription: 'Atlas: registro gratuito y abierto de sesiones de agentes de código. Su agente propio exige créditos y la telemetría está activa hasta que la apagas.',
    audience: 'Desarrolladores y responsables de equipo que usan agentes de código y quieren saber qué queda en local, qué pide cuenta y qué cuesta dinero.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Atlas',
    targetKeywords: [
      'atlas análisis',
      'atlas agente de programación',
      'tryatlas',
      'atlas app escritorio agentes',
      'historial de sesiones de agentes',
      'atlas vs emdash',
      'atlas agent créditos',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Atlas es un lugar para ejecutar agentes de programación y conservar un registro de lo que hizo cada uno; en modo Local ese registro queda en tu equipo.** **La pega está en su agente propio: una instalación nueva solo trae Atlas Agent, y este necesita una organización sincronizada con créditos de IA antes de responder.**',
    quickAnswerTop: {
      es: {
        question: '¿Atlas es gratis?',
        answer: 'La app es gratuita y de código abierto, y la web anuncia un plan Community gratuito para hasta 3 miembros con tu propia suscripción de IA. Según la [documentación](https://docs.tryatlas.cc/docs/team/ai-access), una organización Free empieza sin créditos de IA, así que Atlas Agent queda desactivado hasta que los compres; agentes como Claude Code funcionan con tu suscripción o tus claves.',
        bullets: [
          'Versiones de escritorio para macOS 11+, Windows 10+ y Linux.',
          'La captura de sesiones está apagada hasta que la activas en cada proyecto.',
          'La captura local no requiere cuenta ni red.',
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
        label: '¿Qué es Atlas?',
        anchor: 'what-is-atlas',
      },
      {
        label: 'Cómo conseguirlo',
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
            text: 'Atlas es un entorno con licencia Apache-2.0 que ejecuta varios agentes de código y enlaza sus sesiones con tus commits de Git.',
          },
          {
            type: 'plain-terms',
            text: 'Es como un diario de a bordo para agentes: puedes consultar qué instrucción llevó a qué cambio.',
          },
        ],
        items: [
          'Última versión: 0.6.0, publicada el 9 de diciembre de 2026 y marcada como alpha.',
          'Empresa: Antarys Inc., con dirección en Dover (Delaware) en sus textos legales.',
          'Los agentes en la nube envían lo que leen a sus proveedores, fuera de tu equipo.',
          'Plan de pago: la web indica Team a $9.99 por puesto al mes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Comprobado el 25 de diciembre de 2026 en las páginas del proyecto. PromptQuorum no ha ejecutado Atlas; no se evalúan fiabilidad ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Atlas',
        content: '**Decide qué agente usarás antes de abrirlo, porque el incluido no está listo en una cuenta gratuita.**',
        items: [
          'Lo que el arranque rápido no te da: la [guía de inicio](https://docs.tryatlas.cc/docs/getting-started/quickstart) indica instalar otro agente, como Claude Code, Codex u OpenCode, desde el selector si quieres empezar sin una organización sincronizada.',
          'Problemas conocidos: una [incidencia abierta](https://github.com/tryatlas/atlas/issues/370) informa de que los comandos de shell de los agentes fallaban en la versión 0.4.0 para Linux; [otro informe](https://github.com/tryatlas/atlas/issues/335) dice que la extracción de memoria se detiene sin aviso si no hay créditos ni clave propia.',
          'Precaución: otra [incidencia abierta](https://github.com/tryatlas/atlas/issues/301), del 22 de septiembre de 2026, afirma que un parche aprobado a mano se escribe fuera del sandbox. PromptQuorum no revisó el código actual.',
          'Alternativas: si solo necesitas ejecutar agentes en paralelo y no un registro de equipo, abajo se comparan tres apps.',
          'Lo que añade esta página: las reglas de cuenta, créditos y datos de cinco documentos en un solo sitio.',
        ],
        note: 'Las incidencias son afirmaciones de usuarios o colaboradores y seguían abiertas al leerlas el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-atlas',
        title: '¿Qué es Atlas?',
        content: [
          '**Atlas es un entorno de desarrollo de escritorio centrado en agentes de código: sesiones de chat, editor, terminal, vistas de Git y una línea temporal en una ventana.** El [repositorio](https://github.com/tryatlas/atlas) lo define como una capa de control y visibilidad para equipos. Es un producto distinto de otros programas llamados Atlas.',
          'Los agentes externos arrancan como programas propios mediante Agent Client Protocol. La herramienta aparte [atlas-cli](https://github.com/tryatlas/cli) registra en macOS y Linux los agentes que ejecutas en la terminal.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Los instaladores están en la web del proyecto o en su página de releases de GitHub.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Mac (Apple Silicon, Intel)',
            'Cómo obtenerlo': '[.dmg en releases](https://github.com/tryatlas/atlas/releases), macOS 11+',
          },
          {
            'Opción': 'Windows 10+ (x64)',
            'Cómo obtenerlo': '[.msi en releases](https://github.com/tryatlas/atlas/releases)',
          },
          {
            'Opción': 'Linux x86-64 / arm64',
            'Cómo obtenerlo': '[deb, rpm, AppImage, tarball](https://github.com/tryatlas/atlas/releases)',
          },
          {
            'Opción': 'Solo terminal',
            'Cómo obtenerlo': '[atlas-cli](https://github.com/tryatlas/cli), macOS y Linux',
          },
          {
            'Opción': 'Web oficial',
            'Cómo obtenerlo': '[tryatlas.cc](https://www.tryatlas.cc/)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[tryatlas.cc/privacy](https://www.tryatlas.cc/privacy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/tryatlas/atlas](https://github.com/tryatlas/atlas)',
          },
        ],
        note: 'La [guía de instalación](https://docs.tryatlas.cc/docs/getting-started/install) dice que la versión de macOS está firmada y notarizada y pide glibc 2.35 y WebKitGTK 4.1 en Linux. Planes según la web: Community gratis hasta 3 miembros; Team $9.99 por puesto al mes con $10 de IA, 5 GB y 200 escaneos por puesto; Enterprise bajo consulta. Los precios en tu país pueden variar según impuestos locales.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace Atlas',
        content: [
          '**Estas funciones las describe la documentación del proyecto; ninguna se probó aquí.**',
        ],
        items: [
          '**Registro de sesiones.** Una vez activado, instrucciones, respuestas, llamadas a herramientas y cambios de archivos se guardan en la carpeta `.atlas` del proyecto, con los secretos censurados antes de escribir.',
          '**Enlace con commits.** Cada commit se asocia a la sesión que lo escribió, aunque se haga fuera de la app.',
          '**Memoria compartida.** Un servidor de memoria en tu equipo permite a los agentes compatibles leer decisiones y callejones sin salida de otros.',
          '**Línea temporal de equipo.** Un proyecto en modo Cloud sincroniza el registro con la organización; según el README, la línea temporal no sube el árbol de código.',
          '**Modos de permiso.** Atlas Agent pregunta por defecto; su modo Bypass ejecuta todo con acceso completo a tu equipo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El modo Local guarda el registro en tu disco, pero eso no hace que la IA sea local.** Los agentes externos se comunican con sus propios proveedores como de costumbre. Según los [Términos del servicio](https://www.tryatlas.cc/terms), una petición a un modelo proporcionado por Atlas pasa por su pasarela incluso desde un proyecto Local, hacia socios que nombra como OpenAI, Anthropic y Cloudflare.',
          'El [archivo de telemetría](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md) indica que los datos de uso van a PostHog por defecto y se vinculan a tu cuenta al iniciar sesión; se apaga en Settings, General, "Share usage data". La [lista de proveedores](https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs) del Model Chat integrado que leímos solo contiene servicios alojados, así que usar un modelo en tu hardware depende del agente externo que elijas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto. PromptQuorum no inspeccionó el tráfico de red. La [política de privacidad](https://www.tryatlas.cc/privacy) cubre además servicios alojados que el modo Local no usa.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Fiabilidad.** Las versiones llevan etiqueta alpha y aquí no se ejecutó ninguna tarea.',
          '**Modelos locales.** No se probó si un agente externo concreto funciona con un modelo local dentro de Atlas.',
          '**Censura de secretos.** No se comprobó hasta qué punto detecta claves.',
          '**Firma en Windows.** El README describe la firma con SignPath de los instaladores del flujo de publicación; no se inspeccionó ningún archivo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Emdash](/es/power-local-llm/emdash-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Agentes en paralelo en worktrees de Git',
          },
          {
            App: '[Orca](/es/power-local-llm/orca-review)',
            Plataformas: 'Escritorio, iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Worktrees y apps de apoyo en el móvil',
          },
          {
            App: '[T3 Code](/es/power-local-llm/t3-code-review)',
            Plataformas: 'Escritorio, web, móvil',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Una interfaz para agentes que ya pagas',
          },
        ],
        note: 'Atlas pone el peso en un registro de equipo consultable; las otras tres, en ejecutar agentes. No se probaron en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Atlas sustituye a Claude Code o Codex?',
            a: 'No. Los ejecuta como agentes externos y registra su trabajo; sigues necesitando sus suscripciones o claves.',
          },
          {
            q: '¿Puede un equipo usarlo sin subir código?',
            a: 'La línea temporal sincroniza el registro del trabajo, que puede citar archivos leídos por un agente. Revisa la vista previa antes de la primera subida.',
          },
          {
            q: '¿Hay app de Atlas para el móvil?',
            a: 'La documentación dice que la app móvil aún no está en App Store ni en Google Play y que no ejecuta agentes.',
          },
          {
            q: '¿Cómo evito que se grabe?',
            a: 'La captura se activa proyecto a proyecto; un proyecto que nunca actives no se captura.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Atlas encaja con desarrolladores y equipos pequeños que ya pagan agentes de código y pierden el hilo de quién cambió qué. Empieza en modo Local, apaga los datos de uso si no quieres compartirlos y presupuesta créditos solo si quieres su agente propio o funciones en la nube. Descártalo si buscas un producto estable y acabado o modelos que funcionen de serie en tu hardware.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Atlas](https://www.tryatlas.cc/): planes y descripción, leída el 25 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/tryatlas/atlas) y [releases](https://github.com/tryatlas/atlas/releases): README, licencia, versión y fecha.',
          'Documentación: [instalación](https://docs.tryatlas.cc/docs/getting-started/install), [inicio rápido](https://docs.tryatlas.cc/docs/getting-started/quickstart), [acceso y gasto de IA](https://docs.tryatlas.cc/docs/team/ai-access).',
          '[Política de privacidad](https://www.tryatlas.cc/privacy), [Términos](https://www.tryatlas.cc/terms) y [archivo de telemetría](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Emdash](/es/power-local-llm/emdash-review) — agentes en paralelo en worktrees de Git.',
          '[Orca](/es/power-local-llm/orca-review) — un IDE de agentes con apps para el móvil.',
          '[T3 Code](/es/power-local-llm/t3-code-review) — una interfaz común para agentes de código.',
          '[Local LLM Software Directory](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    heroImage: '/images/atlas-review-hero-fr.webp',
    title: 'Test documentaire d’Atlas : son agent exige des crédits payants',
    seoTitle: 'Atlas : l’agent intégré exige des crédits payants',
    intro: '[Atlas](https://www.tryatlas.cc/) est une application de bureau open source, accompagnée d’un outil en ligne de commande, éditée par Antarys Inc. Elle consigne ce que font des agents de code comme Claude Code et Codex et relie chaque session aux commits produits. Cette analyse repose sur le site, la documentation, les textes juridiques et le dépôt GitHub du projet, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Atlas.',
    metaDescription: 'Atlas conserve sur votre machine les sessions de vos agents de code, mais son agent exige des crédits absents des comptes gratuits. Limites.',
    twitterDescription: 'Atlas : journal gratuit et open source des agents de code. Son agent exige des crédits, et la télémétrie reste active jusqu’à désactivation.',
    audience: 'Développeurs et responsables d’équipe qui utilisent des agents de code et veulent savoir ce qui reste local, ce qui exige un compte et ce qui est payant.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Atlas',
    targetKeywords: [
      'atlas avis',
      'atlas agent de code',
      'tryatlas',
      'atlas application bureau agents',
      'historique sessions agents',
      'atlas vs emdash',
      'atlas agent crédits',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Atlas permet d’exécuter des agents de code et de garder la trace de ce que chacun a fait ; en mode Local, ce journal reste sur votre machine.** **Le point faible concerne son propre agent : une installation neuve ne contient qu’Atlas Agent, qui exige une organisation synchronisée dotée de crédits IA avant de répondre.**',
    quickAnswerTop: {
      fr: {
        question: 'Atlas est-il gratuit ?',
        answer: 'L’application est gratuite et open source, et le site propose une offre Community gratuite jusqu’à 3 membres avec votre propre abonnement IA. D’après la [documentation](https://docs.tryatlas.cc/docs/team/ai-access), une organisation Free démarre sans crédits IA : Atlas Agent reste désactivé tant que vous n’en achetez pas, tandis que Claude Code et d’autres fonctionnent avec votre abonnement ou vos clés.',
        bullets: [
          'Versions de bureau pour macOS 11+, Windows 10+ et Linux.',
          'La capture des sessions est désactivée jusqu’à activation par projet.',
          'La capture locale ne demande ni compte ni réseau.',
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
        label: 'Qu’est-ce qu’Atlas ?',
        anchor: 'what-is-atlas',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il fait',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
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
            text: 'Atlas est un environnement sous licence Apache-2.0 qui exécute plusieurs agents de code et relie leurs sessions à vos commits Git.',
          },
          {
            type: 'plain-terms',
            text: 'C’est un carnet de bord pour agents : vous retrouvez quelle consigne a conduit à quelle modification.',
          },
        ],
        items: [
          'Dernière version : 0.6.0, publiée le 9 décembre 2026 et étiquetée alpha.',
          'Éditeur : Antarys Inc., avec une adresse à Dover (Delaware) dans ses textes juridiques.',
          'Les agents cloud envoient ce qu’ils lisent à leurs fournisseurs, hors de votre machine.',
          'Offre payante : le site affiche Team à $9.99 par siège et par mois.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Vérifié le 25 décembre 2026 sur les pages du projet. PromptQuorum n’a pas exécuté Atlas ; fiabilité et vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Atlas',
        content: '**Choisissez votre agent avant d’ouvrir l’application, car celui fourni n’est pas utilisable avec un compte gratuit.**',
        items: [
          'Ce que le démarrage rapide n’apporte pas : le [guide de démarrage](https://docs.tryatlas.cc/docs/getting-started/quickstart) indique d’installer un autre agent, comme Claude Code, Codex ou OpenCode, depuis le sélecteur pour commencer sans organisation synchronisée.',
          'Problèmes connus : un [ticket ouvert](https://github.com/tryatlas/atlas/issues/370) signale l’échec des commandes shell des agents sur la version Linux 0.4.0 ; un [autre signalement](https://github.com/tryatlas/atlas/issues/335) dit que l’extraction de mémoire s’arrête sans avertissement sans crédits ni clé personnelle.',
          'Prudence : un autre [ticket ouvert](https://github.com/tryatlas/atlas/issues/301), daté du 22 septembre 2026, affirme qu’un correctif approuvé à la main est écrit hors du bac à sable. PromptQuorum n’a pas examiné le code actuel.',
          'Alternatives : si vous voulez seulement lancer des agents en parallèle, sans journal d’équipe, trois applications sont comparées plus bas.',
          'Ce que cette page ajoute : les règles de compte, de crédits et de données de cinq documents réunies.',
        ],
        note: 'Les tickets sont des affirmations d’utilisateurs ou de contributeurs, ouverts lors de la lecture du 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-atlas',
        title: 'Qu’est-ce qu’Atlas ?',
        content: [
          '**Atlas est un environnement de développement de bureau centré sur les agents de code : conversations, éditeur, terminal, vues Git et chronologie dans une fenêtre.** Le [dépôt](https://github.com/tryatlas/atlas) le présente comme une couche de contrôle et de visibilité pour les équipes. D’autres logiciels nommés Atlas sont des produits différents.',
          'Les agents externes démarrent comme programmes distincts via l’Agent Client Protocol. L’outil séparé [atlas-cli](https://github.com/tryatlas/cli) enregistre sous macOS et Linux les agents lancés dans un terminal.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Les installateurs se trouvent sur le site du projet ou sa page de releases GitHub.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac (Apple Silicon, Intel)',
            'Comment l’obtenir': '[.dmg des releases](https://github.com/tryatlas/atlas/releases), macOS 11+',
          },
          {
            Option: 'Windows 10+ (x64)',
            'Comment l’obtenir': '[.msi des releases](https://github.com/tryatlas/atlas/releases)',
          },
          {
            Option: 'Linux x86-64 / arm64',
            'Comment l’obtenir': '[deb, rpm, AppImage, archive](https://github.com/tryatlas/atlas/releases)',
          },
          {
            Option: 'Terminal seul',
            'Comment l’obtenir': '[atlas-cli](https://github.com/tryatlas/cli), macOS et Linux',
          },
          {
            Option: 'Site officiel',
            'Comment l’obtenir': '[tryatlas.cc](https://www.tryatlas.cc/)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[tryatlas.cc/privacy](https://www.tryatlas.cc/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/tryatlas/atlas](https://github.com/tryatlas/atlas)',
          },
        ],
        note: 'Le [guide d’installation](https://docs.tryatlas.cc/docs/getting-started/install) indique que la version macOS est signée et notarisée et cite glibc 2.35 et WebKitGTK 4.1 pour Linux. Offres selon le site : Community gratuite jusqu’à 3 membres ; Team $9.99 par siège et par mois avec $10 d’IA, 5 Go et 200 analyses par siège ; Enterprise sur demande. Prix en dollars US ; les prix en France peuvent varier.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait Atlas',
        content: [
          '**Ces fonctions sont décrites par la documentation du projet ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Journal des sessions.** Une fois activé, consignes, réponses, appels d’outils et modifications sont stockés dans le dossier `.atlas` du projet, les secrets étant masqués avant écriture.',
          '**Lien avec les commits.** Chaque commit est rattaché à la session qui l’a rédigé, même s’il est créé hors de l’application.',
          '**Mémoire partagée.** Un serveur de mémoire sur votre machine permet aux agents compatibles de lire les décisions et impasses des autres.',
          '**Chronologie d’équipe.** Un projet Cloud synchronise le journal avec l’organisation ; selon le README, la chronologie n’envoie pas l’arborescence du code.',
          '**Modes d’autorisation.** Atlas Agent demande par défaut ; son mode Bypass exécute tout avec un accès complet à la machine.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Le mode Local garde le journal sur votre disque, sans rendre l’IA locale pour autant.** Les agents externes communiquent avec leurs fournisseurs comme à l’ordinaire. Selon les [conditions d’utilisation](https://www.tryatlas.cc/terms), une requête vers un modèle fourni par Atlas transite par sa passerelle, même depuis un projet Local, vers des partenaires nommés OpenAI, Anthropic et Cloudflare.',
          'Le [fichier de télémétrie](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md) indique que les données d’usage partent par défaut vers PostHog et sont rattachées à votre compte après connexion ; l’option se désactive dans Settings, General, "Share usage data". La [liste des fournisseurs](https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs) du Model Chat intégré que nous avons lue ne contient que des services hébergés : un modèle sur votre matériel dépend donc de l’agent externe choisi.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet. PromptQuorum n’a pas inspecté le trafic réseau. La [politique de confidentialité](https://www.tryatlas.cc/privacy) couvre aussi des services hébergés que le mode Local n’utilise pas.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Fiabilité.** Les versions sont étiquetées alpha et aucune tâche n’a été exécutée ici.',
          '**Modèles locaux.** Le fonctionnement d’un agent externe donné avec un modèle local dans Atlas n’a pas été testé.',
          '**Masquage des secrets.** Son exhaustivité n’a pas été contrôlée.',
          '**Signature Windows.** Le README décrit une signature via SignPath des installateurs produits par le flux de publication ; aucun fichier n’a été inspecté.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence',
        ],
        rows: [
          {
            App: '[Emdash](/fr/power-local-llm/emdash-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence': 'Agents en parallèle dans des worktrees',
          },
          {
            App: '[Orca](/fr/power-local-llm/orca-review)',
            Plateformes: 'Bureau, iOS, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence': 'Worktrees et applications mobiles',
          },
          {
            App: '[T3 Code](/fr/power-local-llm/t3-code-review)',
            Plateformes: 'Bureau, web, mobile',
            'Prix / licence': 'Gratuit / MIT',
            'Différence': 'Une interface pour vos agents payants',
          },
        ],
        note: 'Atlas mise sur un journal d’équipe consultable, les trois autres sur l’exécution d’agents. Aucun essai comparatif n’a été mené.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Atlas remplace-t-il Claude Code ou Codex ?',
            a: 'Non. Il les exécute comme agents externes et consigne leur travail ; leurs abonnements ou clés restent nécessaires.',
          },
          {
            q: 'Une équipe peut-elle l’utiliser sans envoyer de code ?',
            a: 'La chronologie synchronise le journal du travail, qui peut citer des fichiers lus par un agent. Vérifiez l’aperçu avant le premier envoi.',
          },
          {
            q: 'Existe-t-il une application mobile Atlas ?',
            a: 'Selon la documentation, l’application mobile n’est pas encore sur l’App Store ni Google Play et n’exécute pas d’agents.',
          },
          {
            q: 'Comment empêcher l’enregistrement ?',
            a: 'La capture s’active projet par projet ; un projet jamais activé n’est pas capturé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Atlas convient aux développeurs et petites équipes qui paient déjà des agents de code et ne savent plus qui a modifié quoi. Commencez en mode Local, coupez le partage des données d’usage si vous le refusez, et ne prévoyez des crédits que pour son agent ou les fonctions cloud. Passez votre chemin si vous cherchez un produit stable et abouti, ou des modèles fonctionnant d’emblée sur votre matériel.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’Atlas](https://www.tryatlas.cc/) : offres et description, lu le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/tryatlas/atlas) et [releases](https://github.com/tryatlas/atlas/releases) : README, licence, version et date.',
          'Documentation : [installation](https://docs.tryatlas.cc/docs/getting-started/install), [démarrage rapide](https://docs.tryatlas.cc/docs/getting-started/quickstart), [accès IA et dépenses](https://docs.tryatlas.cc/docs/team/ai-access).',
          '[Politique de confidentialité](https://www.tryatlas.cc/privacy), [conditions](https://www.tryatlas.cc/terms) et [fichier de télémétrie](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Emdash](/fr/power-local-llm/emdash-review) — des agents en parallèle dans des worktrees Git.',
          '[Orca](/fr/power-local-llm/orca-review) — un IDE d’agents avec applications mobiles.',
          '[T3 Code](/fr/power-local-llm/t3-code-review) — une interface commune aux agents de code.',
          '[Local LLM Software Directory](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    heroImage: '/images/atlas-review-hero-ja.webp',
    title: 'Atlasレビュー：内蔵エージェントは有料クレジットが必要',
    seoTitle: 'Atlasレビュー：内蔵エージェントは要クレジット',
    intro: '[Atlas](https://www.tryatlas.cc/)は、Antarys Inc.が提供するオープンソースのデスクトップアプリとコマンドラインツールです。Claude CodeやCodexなどのコーディングエージェントの作業を記録し、各セッションを生成されたコミットに結び付けます。本レビューは2026年12月25日に確認した公式サイト、ドキュメント、法的文書、GitHubリポジトリに基づきます。PromptQuorumはAtlasをインストールもテストもしていません。',
    metaDescription: 'Atlasはコーディングエージェントの作業記録を手元のPCに保存しますが、内蔵エージェントには無料プランにないAIクレジットが必要です。制限と通信を整理。',
    twitterDescription: 'Atlasはエージェント作業を記録する無料のオープンソース。内蔵エージェントはクレジット必須で、利用データ送信は初期状態でオンです。',
    audience: 'コーディングエージェントを使い、何がローカルに残り、何にアカウントや費用が必要かを知りたい開発者とチームリーダー。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Atlas レビュー',
    targetKeywords: [
      'atlas レビュー',
      'atlas コーディングエージェント',
      'tryatlas',
      'atlas デスクトップアプリ',
      'エージェント セッション履歴',
      'atlas emdash 比較',
      'atlas agent クレジット',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Atlasはコーディングエージェントを動かし、それぞれの作業を記録する環境で、Localモードでは記録が手元のPCに残ります。** **注意点は自社エージェントです。新規インストールにはAtlas Agentしか含まれず、同期された組織とAIクレジットがなければ応答しません。**',
    quickAnswerTop: {
      ja: {
        question: 'Atlasは無料ですか？',
        answer: 'アプリは無料のオープンソースで、公式サイトには自分のAI契約を使う最大3人向けの無料Communityプランがあります。[ドキュメント](https://docs.tryatlas.cc/docs/team/ai-access)によると、Free組織はAIクレジットなしで始まるため、Atlas Agentは購入するまで使えません。Claude Codeなどは自分の契約やキーで動きます。',
        bullets: [
          'デスクトップ版はmacOS 11+、Windows 10+、Linuxに対応。',
          'セッション記録はプロジェクトごとに有効化するまでオフです。',
          'ローカル記録にはアカウントもネット接続も不要です。',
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
        label: 'Atlasとは',
        anchor: 'what-is-atlas',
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
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替',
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
            text: 'Atlasは複数のコーディングエージェントを動かし、セッションをGitコミットに結び付けるApache-2.0の開発環境です。',
          },
          {
            type: 'plain-terms',
            text: 'エージェントの航海日誌のようなもので、どの指示がどの変更につながったかを後から確認できます。',
          },
        ],
        items: [
          '最新版：2026年12月9日公開の0.6.0（alphaタグ付き）。',
          '提供元：Antarys Inc.。法的文書の住所はデラウェア州ドーバーです。',
          'クラウド型エージェントは読み取った内容を各社に送るため、PCの外に出ます。',
          '有料プラン：公式サイトではTeamが1席あたり月$9.99です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日にプロジェクトのページで確認。PromptQuorumはAtlasを実行しておらず、信頼性と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Atlasをインストールする前に',
        content: '**同梱のエージェントは無料アカウントでは使えないため、起動前にどのエージェントを使うか決めておきましょう。**',
        items: [
          'クイックスタートだけでは揃わないもの：[クイックスタート](https://docs.tryatlas.cc/docs/getting-started/quickstart)によると、同期した組織なしで始めるには、エージェント選択からClaude Code、Codex、OpenCodeなどを別途インストールします。',
          '既知の問題：Linux版0.4.0でエージェントのシェルコマンドが失敗したという[未解決のissue](https://github.com/tryatlas/atlas/issues/370)があります。クレジットも自分のキーもないと、メモリ抽出が通知なく止まるという[別の報告](https://github.com/tryatlas/atlas/issues/335)もあります。',
          '注意点：2026年9月22日付の[未解決のissue](https://github.com/tryatlas/atlas/issues/301)は、手動で承認したパッチがサンドボックス外で書き込まれると述べています。PromptQuorumは現行コードを確認していません。',
          '代替：チームの記録が不要で、エージェントを並行実行したいだけなら、下で比較する3つのアプリがあります。',
          '本ページの価値：アカウント、クレジット、データの扱いを5つの文書から1か所にまとめています。',
        ],
        note: 'issueは利用者や貢献者の主張であり、2026年12月25日の確認時点で未解決でした。',
      },
      overview: {
        id: 'what-is-atlas',
        title: 'Atlasとは',
        content: [
          '**Atlasはコーディングエージェントを中心にしたデスクトップ開発環境で、チャット、エディタ、ターミナル、Git表示、タイムラインが1つの画面にまとまっています。**[リポジトリ](https://github.com/tryatlas/atlas)ではチーム向けの管理・可視化レイヤーと説明されています。同じAtlasという名前の他のソフトとは別の製品です。',
          '外部エージェントはAgent Client Protocol経由で個別のプログラムとして起動します。別ツールの[atlas-cli](https://github.com/tryatlas/cli)は、macOSとLinuxのターミナルで動かすエージェントを記録します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**インストーラーは公式サイトかGitHubのreleasesページから入手できます。**',
        ],
        columns: [
          '対象',
          '入手先',
        ],
        rows: [
          {
            '対象': 'Mac（Apple Silicon、Intel）',
            '入手先': '[releasesの.dmg](https://github.com/tryatlas/atlas/releases)、macOS 11+',
          },
          {
            '対象': 'Windows 10+（x64）',
            '入手先': '[releasesの.msi](https://github.com/tryatlas/atlas/releases)',
          },
          {
            '対象': 'Linux x86-64 / arm64',
            '入手先': '[deb、rpm、AppImage、tarball](https://github.com/tryatlas/atlas/releases)',
          },
          {
            '対象': 'ターミナルのみ',
            '入手先': '[atlas-cli](https://github.com/tryatlas/cli)、macOSとLinux',
          },
          {
            '対象': '公式サイト',
            '入手先': '[tryatlas.cc](https://www.tryatlas.cc/)',
          },
          {
            '対象': 'プライバシー',
            '入手先': '[tryatlas.cc/privacy](https://www.tryatlas.cc/privacy)',
          },
          {
            '対象': 'ソースコード',
            '入手先': '[github.com/tryatlas/atlas](https://github.com/tryatlas/atlas)',
          },
        ],
        note: '[インストールガイド](https://docs.tryatlas.cc/docs/getting-started/install)はmacOS版が署名・公証済みとし、Linuxにはglibc 2.35とWebKitGTK 4.1を挙げています。公式サイトの料金：Communityは最大3人まで無料、Teamは1席あたり月$9.99（1席につきAI利用$10分、5 GB、スキャン200回）、Enterpriseは要問い合わせ。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      features: {
        id: 'key-features',
        title: 'Atlasにできること',
        content: [
          '**以下はプロジェクトのドキュメントに記載された機能で、当サイトでは試していません。**',
        ],
        items: [
          '**セッション記録。** 有効化すると、指示、返答、ツール呼び出し、ファイル変更がプロジェクトの`.atlas`フォルダに保存され、秘密情報は書き込み前に伏せられます。',
          '**コミットとの紐付け。** アプリ外で作成したコミットも、書いたセッションに結び付けられます。',
          '**共有メモリ。** PC上のメモリサーバーを通じ、対応エージェントが他のエージェントの決定や失敗例を読めます。',
          '**チームのタイムライン。** Cloudプロジェクトは記録を組織と同期します。READMEによると、タイムラインがソースツリーを送ることはありません。',
          '**権限モード。** Atlas Agentは初期状態で確認を求めます。BypassモードはPCへの完全なアクセスですべてを実行します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**Localモードでは記録はディスクに残りますが、AIそのものがローカルになるわけではありません。** 外部エージェントは通常どおり各社のサービスと通信します。[利用規約](https://www.tryatlas.cc/terms)によると、Atlas提供のモデルへのリクエストは、Localプロジェクトからでもゲートウェイを経由し、OpenAI、Anthropic、Cloudflareと明記されたパートナーに送られます。',
          '[テレメトリ文書](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md)によると、利用データは初期状態でPostHogに送られ、サインインするとアカウントに紐付きます。Settings、Generalの「Share usage data」でオフにできます。当サイトが読んだ内蔵Model Chatの[プロバイダー一覧](https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs)はホスト型サービスのみでした。自分のハードウェアでモデルを動かせるかは、選ぶ外部エージェント次第です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクト側の説明です。PromptQuorumは通信内容を調査していません。[プライバシーポリシー](https://www.tryatlas.cc/privacy)はLocalモードで使わないホスト型サービスも対象にしています。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**信頼性。** リリースはalpha扱いで、当サイトでは作業を実行していません。',
          '**ローカルモデル。** 特定の外部エージェントがAtlas内でローカルモデルと動くかは未検証です。',
          '**秘密情報の除去。** キーをどこまで検出できるかは確認していません。',
          '**Windows署名。** READMEはリリース用ワークフローのインストーラーをSignPathで署名すると説明していますが、ファイルは調べていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Emdash](/ja/power-local-llm/emdash-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'Git worktreeで並行実行',
          },
          {
            'アプリ': '[Orca](/ja/power-local-llm/orca-review)',
            '対応環境': 'デスクトップ、iOS、Android',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'worktreeとスマホ連携アプリ',
          },
          {
            'アプリ': '[T3 Code](/ja/power-local-llm/t3-code-review)',
            '対応環境': 'デスクトップ、Web、スマホ',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '契約中のエージェントを一画面で',
          },
        ],
        note: 'Atlasは検索できるチーム記録を重視し、他の3つはエージェント実行を重視します。並べての試用はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AtlasはClaude CodeやCodexの代わりになりますか？',
            a: 'いいえ。外部エージェントとして動かして作業を記録するので、各サービスの契約やキーは引き続き必要です。',
          },
          {
            q: 'コードをアップロードせずにチームで使えますか？',
            a: 'タイムラインは作業記録を同期し、記録にはエージェントが読んだファイルの内容が含まれる場合があります。初回送信前にプレビューを確認してください。',
          },
          {
            q: 'スマホアプリはありますか？',
            a: 'ドキュメントによると、モバイル版はまだApp StoreやGoogle Playになく、エージェントは実行しません。',
          },
          {
            q: '記録させないにはどうすればよいですか？',
            a: '記録はプロジェクトごとに有効化する方式で、有効化していないプロジェクトは記録されません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Atlasは、すでにコーディングエージェントに料金を払い、誰が何を変えたか追えなくなっている開発者や小規模チームに向いています。まずLocalモードで始め、必要なら利用データ送信をオフにし、クレジットは内蔵エージェントやクラウド機能を使う場合にだけ見込みましょう。安定した完成品や、最初から自分のハードウェアでモデルが動く環境を求める人には向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Atlas公式サイト](https://www.tryatlas.cc/)：料金と製品説明（2026年12月25日確認）。',
          '[GitHubリポジトリ](https://github.com/tryatlas/atlas)と[releases](https://github.com/tryatlas/atlas/releases)：README、ライセンス、版と日付。',
          'ドキュメント：[インストール](https://docs.tryatlas.cc/docs/getting-started/install)、[クイックスタート](https://docs.tryatlas.cc/docs/getting-started/quickstart)、[AI利用と費用](https://docs.tryatlas.cc/docs/team/ai-access)。',
          '[プライバシーポリシー](https://www.tryatlas.cc/privacy)、[利用規約](https://www.tryatlas.cc/terms)、[テレメトリ文書](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Emdash](/ja/power-local-llm/emdash-review) — Git worktreeで並行実行するエージェント。',
          '[Orca](/ja/power-local-llm/orca-review) — スマホ連携を備えたエージェントIDE。',
          '[T3 Code](/ja/power-local-llm/t3-code-review) — コーディングエージェント共通の画面。',
          '[Local LLM Software Directory](/ja/directory) — ローカルAIツールの全一覧。',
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
    heroImage: '/images/atlas-review-hero-pt.webp',
    title: 'Análise do Atlas: o agente próprio exige créditos pagos',
    seoTitle: 'Atlas: o agente integrado exige créditos pagos de IA',
    intro: '[Atlas](https://www.tryatlas.cc/) é um app de desktop de código aberto, com ferramenta de linha de comando, da Antarys Inc. Ele registra o que agentes de código como Claude Code e Codex fazem e liga cada sessão aos commits gerados. Esta análise se baseia no site, na documentação, nos textos legais e no repositório do GitHub, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Atlas.',
    metaDescription: 'O Atlas guarda no seu computador as sessões dos agentes de código, mas o agente próprio exige créditos que contas grátis não têm. Veja os limites.',
    twitterDescription: 'Atlas: registro gratuito e aberto das sessões de agentes de código. O agente próprio exige créditos e a telemetria fica ligada até você desligar.',
    audience: 'Desenvolvedores e líderes de equipe que usam agentes de código e querem saber o que fica local, o que exige conta e o que custa dinheiro.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Atlas',
    targetKeywords: [
      'atlas análise',
      'atlas agente de código',
      'tryatlas',
      'atlas app desktop agentes',
      'histórico de sessões de agentes',
      'atlas vs emdash',
      'atlas agent créditos',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**O Atlas é um lugar para rodar agentes de código e manter um registro do que cada um fez; no modo Local, esse registro fica no seu computador.** **O porém é o agente próprio: uma instalação nova traz só o Atlas Agent, que precisa de uma organização sincronizada com créditos de IA antes de responder.**',
    quickAnswerTop: {
      pt: {
        question: 'O Atlas é gratuito?',
        answer: 'O app é gratuito e de código aberto, e o site oferece um plano Community gratuito para até 3 membros usando sua própria assinatura de IA. Segundo a [documentação](https://docs.tryatlas.cc/docs/team/ai-access), uma organização Free começa sem créditos de IA, então o Atlas Agent fica desativado até você comprá-los; agentes como o Claude Code usam sua assinatura ou suas chaves.',
        bullets: [
          'Versões para desktop: macOS 11+, Windows 10+ e Linux.',
          'A captura de sessões fica desligada até ser ativada em cada projeto.',
          'A captura local não exige conta nem rede.',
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
        label: 'O que é o Atlas?',
        anchor: 'what-is-atlas',
      },
      {
        label: 'Como obter',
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
            text: 'O Atlas é um ambiente sob licença Apache-2.0 que roda vários agentes de código e liga as sessões aos seus commits do Git.',
          },
          {
            type: 'plain-terms',
            text: 'É um diário de bordo para agentes: você consulta qual instrução levou a qual mudança.',
          },
        ],
        items: [
          'Versão mais recente: 0.6.0, publicada em 9 de dezembro de 2026 e marcada como alpha.',
          'Empresa: Antarys Inc., com endereço em Dover (Delaware) nos textos legais.',
          'Agentes em nuvem enviam o que leem aos provedores, para fora do seu computador.',
          'Plano pago: o site lista o Team a $9.99 por usuário ao mês.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Conferido em 25 de dezembro de 2026 nas páginas do projeto. O PromptQuorum não executou o Atlas; confiabilidade e velocidade não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Atlas',
        content: '**Escolha o agente antes de abrir o app, porque o que vem junto não funciona em conta gratuita.**',
        items: [
          'O que o início rápido não entrega: o [guia rápido](https://docs.tryatlas.cc/docs/getting-started/quickstart) orienta instalar outro agente, como Claude Code, Codex ou OpenCode, pelo seletor para começar sem organização sincronizada.',
          'Problemas conhecidos: uma [issue aberta](https://github.com/tryatlas/atlas/issues/370) relata que comandos de shell dos agentes falhavam na versão 0.4.0 para Linux; [outro relato](https://github.com/tryatlas/atlas/issues/335) diz que a extração de memória para sem aviso quando não há créditos nem chave própria.',
          'Cuidado: outra [issue aberta](https://github.com/tryatlas/atlas/issues/301), de 22 de setembro de 2026, afirma que um patch aprovado manualmente é gravado fora do sandbox. O PromptQuorum não verificou o código atual.',
          'Alternativas: se você só quer rodar agentes lado a lado, sem registro de equipe, há três apps comparados abaixo.',
          'O que esta página acrescenta: regras de conta, créditos e dados de cinco documentos em um só lugar.',
        ],
        note: 'As issues são afirmações de usuários ou colaboradores e estavam abertas na leitura de 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-atlas',
        title: 'O que é o Atlas?',
        content: [
          '**O Atlas é um ambiente de desenvolvimento para desktop centrado em agentes de código: conversas, editor, terminal, telas de Git e uma linha do tempo em uma janela.** O [repositório](https://github.com/tryatlas/atlas) o descreve como uma camada de controle e visibilidade para equipes. Outros programas chamados Atlas são produtos diferentes.',
          'Agentes externos iniciam como programas próprios pelo Agent Client Protocol. A ferramenta separada [atlas-cli](https://github.com/tryatlas/cli) registra, no macOS e no Linux, os agentes rodados no terminal.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os instaladores ficam no site do projeto ou na página de releases do GitHub.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac (Apple Silicon, Intel)',
            'Como obter': '[.dmg nas releases](https://github.com/tryatlas/atlas/releases), macOS 11+',
          },
          {
            'Opção': 'Windows 10+ (x64)',
            'Como obter': '[.msi nas releases](https://github.com/tryatlas/atlas/releases)',
          },
          {
            'Opção': 'Linux x86-64 / arm64',
            'Como obter': '[deb, rpm, AppImage, tarball](https://github.com/tryatlas/atlas/releases)',
          },
          {
            'Opção': 'Só terminal',
            'Como obter': '[atlas-cli](https://github.com/tryatlas/cli), macOS e Linux',
          },
          {
            'Opção': 'Site oficial',
            'Como obter': '[tryatlas.cc](https://www.tryatlas.cc/)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[tryatlas.cc/privacy](https://www.tryatlas.cc/privacy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/tryatlas/atlas](https://github.com/tryatlas/atlas)',
          },
        ],
        note: 'O [guia de instalação](https://docs.tryatlas.cc/docs/getting-started/install) informa que a versão para macOS é assinada e notarizada e cita glibc 2.35 e WebKitGTK 4.1 no Linux. Planos no site: Community grátis para até 3 membros; Team $9.99 por usuário ao mês com $10 de IA, 5 GB e 200 varreduras por usuário; Enterprise sob consulta. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      features: {
        id: 'key-features',
        title: 'O que o Atlas faz',
        content: [
          '**Estas funções estão na documentação do projeto; nenhuma foi testada aqui.**',
        ],
        items: [
          '**Registro de sessões.** Depois de ativado, instruções, respostas, chamadas de ferramentas e mudanças de arquivos são salvas na pasta `.atlas` do projeto, com segredos ocultados antes da gravação.',
          '**Ligação com commits.** Cada commit é associado à sessão que o escreveu, mesmo se feito fora do app.',
          '**Memória compartilhada.** Um servidor de memória no seu computador permite que agentes compatíveis leiam decisões e becos sem saída de outros.',
          '**Linha do tempo da equipe.** Um projeto Cloud sincroniza o registro com a organização; segundo o README, a linha do tempo não envia a árvore de código.',
          '**Modos de permissão.** O Atlas Agent pergunta por padrão; o modo Bypass executa tudo com acesso total à máquina.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O modo Local mantém o registro no seu disco, mas não torna a IA local.** Agentes externos se comunicam com os próprios provedores como de costume. Segundo os [Termos de Serviço](https://www.tryatlas.cc/terms), um pedido a um modelo fornecido pelo Atlas passa pelo gateway deles mesmo vindo de um projeto Local, até parceiros citados como OpenAI, Anthropic e Cloudflare.',
          'O [arquivo de telemetria](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md) diz que dados de uso vão para o PostHog por padrão e são vinculados à conta quando você entra; dá para desligar em Settings, General, "Share usage data". A [lista de provedores](https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs) do Model Chat integrado que lemos só tem serviços hospedados, então rodar um modelo no seu hardware depende do agente externo escolhido.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto. O PromptQuorum não inspecionou o tráfego de rede. A [política de privacidade](https://www.tryatlas.cc/privacy) também cobre serviços hospedados que o modo Local não usa.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Confiabilidade.** As versões são marcadas como alpha e nenhuma tarefa foi executada aqui.',
          '**Modelos locais.** Não testamos se um agente externo específico funciona com modelo local dentro do Atlas.',
          '**Ocultação de segredos.** Não verificamos o quanto ela detecta chaves.',
          '**Assinatura no Windows.** O README descreve assinatura via SignPath para instaladores do fluxo de publicação; nenhum arquivo foi inspecionado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença',
        ],
        rows: [
          {
            App: '[Emdash](/pt/power-local-llm/emdash-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença': 'Agentes paralelos em worktrees do Git',
          },
          {
            App: '[Orca](/pt/power-local-llm/orca-review)',
            Plataformas: 'Desktop, iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença': 'Worktrees e apps para celular',
          },
          {
            App: '[T3 Code](/pt/power-local-llm/t3-code-review)',
            Plataformas: 'Desktop, web, celular',
            'Preço / licença': 'Grátis / MIT',
            'Diferença': 'Uma interface para agentes que você paga',
          },
        ],
        note: 'O Atlas aposta em um registro pesquisável da equipe; os outros três, em executar agentes. Não houve teste comparativo.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Atlas substitui o Claude Code ou o Codex?',
            a: 'Não. Ele os executa como agentes externos e registra o trabalho; as assinaturas ou chaves continuam necessárias.',
          },
          {
            q: 'Uma equipe pode usar sem enviar código?',
            a: 'A linha do tempo sincroniza o registro do trabalho, que pode citar arquivos lidos por um agente. Confira a prévia antes do primeiro envio.',
          },
          {
            q: 'Existe app do Atlas para celular?',
            a: 'A documentação diz que o app móvel ainda não está na App Store nem no Google Play e não executa agentes.',
          },
          {
            q: 'Como evitar a gravação?',
            a: 'A captura é ativada por projeto; um projeto nunca ativado não é capturado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Atlas serve a desenvolvedores e equipes pequenas que já pagam agentes de código e perderam o controle de quem mudou o quê. Comece no modo Local, desligue o envio de dados de uso se não quiser compartilhá-los e só reserve créditos para o agente próprio ou recursos de nuvem. Deixe de lado se procura um produto pronto e estável ou modelos que rodem de fábrica no seu hardware.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Atlas](https://www.tryatlas.cc/): planos e descrição, lido em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/tryatlas/atlas) e [releases](https://github.com/tryatlas/atlas/releases): README, licença, versão e data.',
          'Documentação: [instalação](https://docs.tryatlas.cc/docs/getting-started/install), [início rápido](https://docs.tryatlas.cc/docs/getting-started/quickstart), [acesso e gastos de IA](https://docs.tryatlas.cc/docs/team/ai-access).',
          '[Política de privacidade](https://www.tryatlas.cc/privacy), [Termos](https://www.tryatlas.cc/terms) e [arquivo de telemetria](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Emdash](/pt/power-local-llm/emdash-review) — agentes paralelos em worktrees do Git.',
          '[Orca](/pt/power-local-llm/orca-review) — uma IDE de agentes com apps para celular.',
          '[T3 Code](/pt/power-local-llm/t3-code-review) — uma interface comum para agentes de código.',
          '[Local LLM Software Directory](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    heroImage: '/images/atlas-review-hero-ar.webp',
    title: 'مراجعة Atlas: الوكيل المدمج يحتاج إلى أرصدة مدفوعة',
    seoTitle: 'مراجعة Atlas: الوكيل المدمج يحتاج إلى أرصدة مدفوعة',
    intro: '[Atlas](https://www.tryatlas.cc/) تطبيق سطح مكتب مفتوح المصدر مع أداة سطر أوامر من شركة Antarys Inc.، يسجّل ما يفعله وكلاء البرمجة مثل Claude Code وCodex ويربط كل جلسة بالـ commits الناتجة عنها. تستند هذه المراجعة إلى موقع المشروع ووثائقه ونصوصه القانونية ومستودعه على GitHub، وقد قُرئت في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum تطبيق Atlas ولم يختبره.',
    metaDescription: 'يحفظ Atlas جلسات وكلاء البرمجة على جهازك، لكن وكيله الخاص يحتاج أرصدة ذكاء اصطناعي غير متاحة للحسابات المجانية. تعرّف على القيود والخصوصية.',
    twitterDescription: 'Atlas: سجل مجاني ومفتوح المصدر لجلسات وكلاء البرمجة. وكيله يحتاج أرصدة، وإرسال بيانات الاستخدام مفعّل حتى تعطّله.',
    audience: 'المطورون وقادة الفرق الذين يستخدمون وكلاء البرمجة ويريدون معرفة ما يبقى محلياً وما يحتاج حساباً وما يكلّف مالاً.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Atlas',
    targetKeywords: [
      'مراجعة atlas',
      'atlas وكيل برمجة',
      'tryatlas',
      'atlas تطبيق سطح المكتب',
      'سجل جلسات الوكلاء',
      'atlas مقابل emdash',
      'أرصدة atlas agent',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Atlas بيئة لتشغيل وكلاء البرمجة والاحتفاظ بسجل لما فعله كل منهم، ويبقى السجل على جهازك في وضع Local.** **العقبة في وكيله الخاص: التثبيت الجديد يتضمن Atlas Agent فقط، وهو لا يجيب إلا ضمن مؤسسة متزامنة لديها أرصدة ذكاء اصطناعي.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Atlas مجاني؟',
        answer: 'التطبيق مجاني ومفتوح المصدر، ويعرض الموقع خطة Community مجانية لما يصل إلى 3 أعضاء باستخدام اشتراكك الخاص. وفق [الوثائق](https://docs.tryatlas.cc/docs/team/ai-access) تبدأ مؤسسة Free بلا أرصدة، فيبقى Atlas Agent معطلاً حتى تشتريها، بينما يعمل Claude Code وغيره باشتراكك أو مفاتيحك.',
        bullets: [
          'إصدارات سطح المكتب لأنظمة macOS 11+ وWindows 10+ وLinux.',
          'تسجيل الجلسات معطّل حتى تفعّله لكل مشروع.',
          'التسجيل المحلي لا يحتاج حساباً ولا شبكة.',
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
        label: 'ما هو Atlas؟',
        anchor: 'what-is-atlas',
      },
      {
        label: 'طريقة الحصول عليه',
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
        anchor: 'who-should-not-use',
      },
      {
        label: 'البدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'أسئلة شائعة',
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
            text: 'Atlas بيئة عمل برخصة Apache-2.0 تشغّل عدة وكلاء برمجة وتربط جلساتهم بـ commits في Git.',
          },
          {
            type: 'plain-terms',
            text: 'اعتبره دفتر يوميات للوكلاء: تستطيع معرفة أي تعليمة أدت إلى أي تغيير.',
          },
        ],
        items: [
          'أحدث إصدار: 0.6.0 المنشور في 9 ديسمبر 2026 والموسوم بأنه alpha.',
          'الشركة: Antarys Inc.، وعنوانها في النصوص القانونية بمدينة Dover في ولاية Delaware.',
          'يرسل الوكلاء السحابيون ما يقرؤونه إلى مزوّديهم، خارج جهازك.',
          'الخطة المدفوعة: يذكر الموقع Team بسعر $9.99 للمقعد شهرياً.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'جرى التحقق في 25 ديسمبر 2026 من صفحات المشروع. لم يشغّل PromptQuorum تطبيق Atlas، لذا لم تُقيَّم الموثوقية ولا السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Atlas',
        content: '**حدّد الوكيل الذي ستستخدمه قبل فتح التطبيق، لأن الوكيل المرفق لا يعمل بحساب مجاني.**',
        items: [
          'ما لا يوفره البدء السريع: يذكر [دليل البدء](https://docs.tryatlas.cc/docs/getting-started/quickstart) أنك تثبّت وكيلاً آخر مثل Claude Code أو Codex أو OpenCode من قائمة الوكلاء إذا أردت البدء دون مؤسسة متزامنة.',
          'مشكلات معروفة: يفيد [بلاغ مفتوح](https://github.com/tryatlas/atlas/issues/370) بأن أوامر الصدفة للوكلاء فشلت في إصدار Linux 0.4.0، ويقول [بلاغ آخر](https://github.com/tryatlas/atlas/issues/335) إن استخراج الذاكرة يتوقف دون تنبيه بلا أرصدة أو مفتاح خاص.',
          'توخَّ الحذر: يقول [بلاغ مفتوح آخر](https://github.com/tryatlas/atlas/issues/301) بتاريخ 22 سبتمبر 2026 إن التعديل الذي توافق عليه يدوياً يُكتب خارج البيئة المعزولة. لم يفحص PromptQuorum الكود الحالي.',
          'البدائل: إن أردت تشغيل وكلاء بالتوازي فقط دون سجل للفريق، ففي الأسفل مقارنة بثلاثة تطبيقات.',
          'ما تضيفه هذه الصفحة: قواعد الحساب والأرصدة والبيانات من خمس وثائق في مكان واحد.',
        ],
        note: 'البلاغات أقوال مستخدمين أو مساهمين وكانت مفتوحة عند قراءتها في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-atlas',
        title: 'ما هو Atlas؟',
        content: [
          '**Atlas بيئة تطوير لسطح المكتب تتمحور حول وكلاء البرمجة: محادثات ومحرر وطرفية وعروض Git وخط زمني في نافذة واحدة.** يصفه [المستودع](https://github.com/tryatlas/atlas) بأنه طبقة تحكم ورؤية للفرق. والبرامج الأخرى التي تحمل اسم Atlas منتجات مختلفة.',
          'يبدأ الوكلاء الخارجيون كبرامج مستقلة عبر Agent Client Protocol. وتسجّل الأداة المنفصلة [atlas-cli](https://github.com/tryatlas/cli) على macOS وLinux الوكلاء الذين تشغّلهم في الطرفية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تتوفر المثبّتات في موقع المشروع أو صفحة الإصدارات على GitHub.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Mac (Apple Silicon، Intel)',
            'طريقة الحصول': '[ملف dmg من الإصدارات](https://github.com/tryatlas/atlas/releases)، macOS 11+',
          },
          {
            'الخيار': 'Windows 10+ (x64)',
            'طريقة الحصول': '[ملف msi من الإصدارات](https://github.com/tryatlas/atlas/releases)',
          },
          {
            'الخيار': 'Linux x86-64 / arm64',
            'طريقة الحصول': '[deb وrpm وAppImage وtarball](https://github.com/tryatlas/atlas/releases)',
          },
          {
            'الخيار': 'الطرفية فقط',
            'طريقة الحصول': '[atlas-cli](https://github.com/tryatlas/cli) لنظامي macOS وLinux',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[tryatlas.cc](https://www.tryatlas.cc/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[tryatlas.cc/privacy](https://www.tryatlas.cc/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/tryatlas/atlas](https://github.com/tryatlas/atlas)',
          },
        ],
        note: 'يذكر [دليل التثبيت](https://docs.tryatlas.cc/docs/getting-started/install) أن إصدار macOS موقّع وموثّق من Apple، ويشترط على Linux glibc 2.35 وWebKitGTK 4.1. الخطط وفق الموقع: Community مجانية حتى 3 أعضاء؛ Team بسعر $9.99 للمقعد شهرياً مع $10 للذكاء الاصطناعي و5 GB و200 فحص للمقعد؛ Enterprise عند الطلب.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل Atlas',
        content: [
          '**هذه الوظائف موصوفة في وثائق المشروع، ولم تُختبر أي منها هنا.**',
        ],
        items: [
          '**سجل الجلسات.** بعد تفعيله تُحفظ التعليمات والردود واستدعاءات الأدوات وتغييرات الملفات في مجلد `.atlas` بالمشروع، مع حجب الأسرار قبل الكتابة.',
          '**الربط بالـ commits.** يُربط كل commit بالجلسة التي كتبته حتى لو أُنشئ خارج التطبيق.',
          '**ذاكرة مشتركة.** يتيح خادم ذاكرة على جهازك للوكلاء المتوافقين قراءة قرارات الآخرين ومحاولاتهم الفاشلة.',
          '**خط زمني للفريق.** يزامن مشروع Cloud السجل مع المؤسسة؛ ووفق README لا يرفع الخط الزمني شجرة الكود.',
          '**أوضاع الأذونات.** يسأل Atlas Agent افتراضياً، أما وضع Bypass فينفذ كل شيء بوصول كامل إلى جهازك.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يبقي وضع Local السجل على قرصك، لكنه لا يجعل الذكاء الاصطناعي نفسه محلياً.** يتواصل الوكلاء الخارجيون مع مزوّديهم كعادتهم. ووفق [شروط الخدمة](https://www.tryatlas.cc/terms) يمر الطلب إلى نموذج يوفره Atlas عبر بوابته حتى من مشروع Local، إلى شركاء يسمّيهم OpenAI وAnthropic وCloudflare.',
          'يذكر [ملف القياس عن بعد](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md) أن بيانات الاستخدام تُرسل إلى PostHog افتراضياً وتُربط بحسابك عند تسجيل الدخول، ويمكن إيقافها من Settings ثم General ثم "Share usage data". أما [قائمة المزوّدين](https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs) في Model Chat المدمج التي قرأناها فتضم خدمات مستضافة فقط، لذا يتوقف تشغيل نموذج على عتادك على الوكيل الخارجي الذي تختاره.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المشروع. لم يفحص PromptQuorum حركة الشبكة. وتشمل [سياسة الخصوصية](https://www.tryatlas.cc/privacy) أيضاً خدمات مستضافة لا يستخدمها وضع Local.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الموثوقية.** الإصدارات موسومة بأنها alpha ولم تُنفذ هنا أي مهمة.',
          '**النماذج المحلية.** لم نختبر عمل وكيل خارجي معين مع نموذج محلي داخل Atlas.',
          '**حجب الأسرار.** لم نتحقق من مدى التقاطه للمفاتيح.',
          '**توقيع Windows.** يصف README توقيع المثبّتات الصادرة عن مسار النشر عبر SignPath؛ ولم نفحص أي ملف.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفارق الأهم',
        ],
        rows: [
          {
            'التطبيق': '[Emdash](/ar/power-local-llm/emdash-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني / Apache-2.0',
            'الفارق الأهم': 'وكلاء متوازون في worktrees',
          },
          {
            'التطبيق': '[Orca](/ar/power-local-llm/orca-review)',
            'المنصات': 'سطح المكتب وiOS وAndroid',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفارق الأهم': 'worktrees مع تطبيقات للهاتف',
          },
          {
            'التطبيق': '[T3 Code](/ar/power-local-llm/t3-code-review)',
            'المنصات': 'سطح المكتب والويب والهاتف',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفارق الأهم': 'واجهة واحدة لوكلاء تدفع لهم',
          },
        ],
        note: 'يركز Atlas على سجل فريق قابل للبحث، وتركز الثلاثة الأخرى على تشغيل الوكلاء. لم تُختبر جنباً إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل يغني Atlas عن Claude Code أو Codex؟',
            a: 'لا. يشغّلهما كوكيلين خارجيين ويسجل عملهما، وتبقى اشتراكاتهما أو مفاتيحهما مطلوبة.',
          },
          {
            q: 'هل يمكن لفريق استخدامه دون رفع الكود؟',
            a: 'يزامن الخط الزمني سجل العمل الذي قد يقتبس ملفات قرأها وكيل. راجع المعاينة قبل أول رفع.',
          },
          {
            q: 'هل يوجد تطبيق Atlas للهاتف؟',
            a: 'تقول الوثائق إن تطبيق الهاتف ليس بعد في App Store أو Google Play ولا يشغّل وكلاء.',
          },
          {
            q: 'كيف أمنع التسجيل؟',
            a: 'يُفعّل التسجيل لكل مشروع على حدة، والمشروع الذي لا تفعّله لا يُسجَّل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Atlas المطورين والفرق الصغيرة التي تدفع أصلاً مقابل وكلاء البرمجة ولم تعد تعرف من غيّر ماذا. ابدأ بوضع Local، وأوقف مشاركة بيانات الاستخدام إن لم تردها، ولا تخصص ميزانية للأرصدة إلا لوكيله الخاص أو وظائف السحابة. تجنّبه إن كنت تبحث عن منتج مستقر مكتمل أو نماذج تعمل على عتادك مباشرة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Atlas](https://www.tryatlas.cc/): الخطط ووصف المنتج، قُرئ في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/tryatlas/atlas) و[الإصدارات](https://github.com/tryatlas/atlas/releases): ملف README والرخصة والإصدار وتاريخه.',
          'الوثائق: [التثبيت](https://docs.tryatlas.cc/docs/getting-started/install)، [البدء السريع](https://docs.tryatlas.cc/docs/getting-started/quickstart)، [الوصول والإنفاق](https://docs.tryatlas.cc/docs/team/ai-access).',
          '[سياسة الخصوصية](https://www.tryatlas.cc/privacy) و[الشروط](https://www.tryatlas.cc/terms) و[ملف القياس عن بعد](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Emdash](/ar/power-local-llm/emdash-review) — وكلاء متوازون في worktrees.',
          '[Orca](/ar/power-local-llm/orca-review) — بيئة وكلاء مع تطبيقات للهاتف.',
          '[T3 Code](/ar/power-local-llm/t3-code-review) — واجهة مشتركة لوكلاء البرمجة.',
          '[Local LLM Software Directory](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    heroImage: '/images/atlas-review-hero-zh.webp',
    title: 'Atlas 评测：内置智能体需要付费额度',
    seoTitle: 'Atlas 评测：内置智能体需要付费额度才能使用',
    intro: '[Atlas](https://www.tryatlas.cc/) 是 Antarys Inc. 推出的开源桌面应用和命令行工具，记录 Claude Code、Codex 等编程智能体的操作，并把每个会话关联到它产生的提交。本评测依据 2026年12月25日查阅的项目官网、文档、法律条款和 GitHub 仓库；PromptQuorum 未安装也未测试 Atlas。',
    metaDescription: 'Atlas 把编程智能体的会话记录保存在本机，但自带智能体需要免费账户没有的 AI 额度。本文说明安装前应知的限制、数据去向、默认开启的使用数据上报与可选方案。',
    twitterDescription: 'Atlas：免费开源的编程智能体会话记录工具。自带智能体需要额度，使用数据上报默认开启。',
    audience: '使用编程智能体、想了解哪些内容留在本地、哪些需要账户、哪些要花钱的开发者和团队负责人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Atlas 评测',
    targetKeywords: [
      'atlas 评测',
      'atlas 编程智能体',
      'tryatlas',
      'atlas 桌面应用',
      '智能体会话记录',
      'atlas 对比 emdash',
      'atlas agent 额度',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Atlas 用来运行编程智能体，并记录每个智能体做过什么；在 Local 模式下，记录保存在你自己的电脑上。** **需要注意的是自带智能体：全新安装只包含 Atlas Agent，它必须有已同步的组织和 AI 额度才能回应。**',
    quickAnswerTop: {
      zh: {
        question: 'Atlas 免费吗？',
        answer: '应用本身免费开源，官网提供最多 3 人、自带 AI 订阅的免费 Community 方案。[文档](https://docs.tryatlas.cc/docs/team/ai-access)称 Free 组织一开始没有 AI 额度，因此购买前 Atlas Agent 不可用；Claude Code 等则使用你自己的订阅或密钥。',
        bullets: [
          '桌面版支持 macOS 11+、Windows 10+ 和 Linux。',
          '会话记录默认关闭，需按项目开启。',
          '本地记录无需账户和网络。',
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
        label: 'Atlas 是什么',
        anchor: 'what-is-atlas',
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
        label: '我们无法核实的内容',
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
            text: 'Atlas 是 Apache-2.0 开源工作台，可运行多个编程智能体，并把会话与 Git 提交关联起来。',
          },
          {
            type: 'plain-terms',
            text: '它就像智能体的工作日志：可以查到哪条指令带来了哪处改动。',
          },
        ],
        items: [
          '最新版本：2026年12月9日发布的 0.6.0，标记为 alpha。',
          '开发公司：Antarys Inc.，法律条款所列地址位于特拉华州多佛。',
          '云端智能体会把读取的内容发给各自服务商，即离开本机。',
          '付费方案：官网标价 Team 每席位每月 $9.99。',
        ],
        callouts: [
          {
            type: 'note',
            text: '于 2026年12月25日依据项目页面核对。PromptQuorum 未运行过 Atlas，不评价可靠性和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Atlas 之前',
        content: '**打开应用前先想好用哪个智能体，因为自带的那个在免费账户下无法使用。**',
        items: [
          '快速上手不会给你的：[快速入门](https://docs.tryatlas.cc/docs/getting-started/quickstart)说明，如果不想先同步组织，需要在智能体选择器里另装 Claude Code、Codex 或 OpenCode 等。',
          '已知问题：一个[未关闭的 issue](https://github.com/tryatlas/atlas/issues/370) 称 Linux 0.4.0 版本中智能体的 shell 命令执行失败；[另一条反馈](https://github.com/tryatlas/atlas/issues/335)称在没有额度或自备密钥时，记忆提取会无提示停止。',
          '需谨慎：另一个日期为 2026年9月22日的[未关闭 issue](https://github.com/tryatlas/atlas/issues/301) 称，手动批准的补丁会在沙箱之外写入。PromptQuorum 未检查当前代码。',
          '替代选择：如果只想并行运行智能体、不需要团队记录，下文比较了三款应用。',
          '本页价值：把五份文档中的账户、额度和数据规则集中到一处。',
        ],
        note: 'issue 内容是用户或贡献者的陈述，2026年12月25日查阅时仍未关闭。',
      },
      overview: {
        id: 'what-is-atlas',
        title: 'Atlas 是什么',
        content: [
          '**Atlas 是围绕编程智能体构建的桌面开发环境：聊天会话、编辑器、终端、Git 视图和时间线集中在一个窗口。**[仓库](https://github.com/tryatlas/atlas)将其称为面向团队的管控与可视层。其他名为 Atlas 的软件是不同的产品。',
          '外部智能体通过 Agent Client Protocol 作为独立程序启动。另有工具 [atlas-cli](https://github.com/tryatlas/cli)，可在 macOS 和 Linux 上记录终端中运行的智能体。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**安装包可从项目官网或 GitHub 的 releases 页面下载。**',
        ],
        columns: [
          '选项',
          '获取方法',
        ],
        rows: [
          {
            '选项': 'Mac（Apple Silicon、Intel）',
            '获取方法': '[releases 中的 .dmg](https://github.com/tryatlas/atlas/releases)，macOS 11+',
          },
          {
            '选项': 'Windows 10+（x64）',
            '获取方法': '[releases 中的 .msi](https://github.com/tryatlas/atlas/releases)',
          },
          {
            '选项': 'Linux x86-64 / arm64',
            '获取方法': '[deb、rpm、AppImage、压缩包](https://github.com/tryatlas/atlas/releases)',
          },
          {
            '选项': '仅终端',
            '获取方法': '[atlas-cli](https://github.com/tryatlas/cli)，macOS 与 Linux',
          },
          {
            '选项': '官网',
            '获取方法': '[tryatlas.cc](https://www.tryatlas.cc/)',
          },
          {
            '选项': '隐私政策',
            '获取方法': '[tryatlas.cc/privacy](https://www.tryatlas.cc/privacy)',
          },
          {
            '选项': '源代码',
            '获取方法': '[github.com/tryatlas/atlas](https://github.com/tryatlas/atlas)',
          },
        ],
        note: '[安装指南](https://docs.tryatlas.cc/docs/getting-started/install)称 macOS 版已签名并公证，Linux 需要 glibc 2.35 和 WebKitGTK 4.1。官网方案：Community 免费，最多 3 人；Team 每席位每月 $9.99，含每席位 $10 AI 用量、5 GB 和 200 次扫描；Enterprise 需咨询。',
      },
      features: {
        id: 'key-features',
        title: 'Atlas 的功能',
        content: [
          '**以下功能来自项目文档，本站均未实测。**',
        ],
        items: [
          '**会话记录。** 开启后，指令、回复、工具调用和文件改动保存在项目的 `.atlas` 文件夹中，写入前会遮盖密钥等敏感信息。',
          '**关联提交。** 即使提交是在应用之外完成的，也会关联到写出它的会话。',
          '**共享记忆。** 本机记忆服务让支持的智能体读取其他智能体记录的决定和走不通的路。',
          '**团队时间线。** Cloud 项目会把记录同步给组织；README 称时间线不会上传源代码树。',
          '**权限模式。** Atlas Agent 默认先询问；Bypass 模式会以对电脑的完全访问权限执行一切。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**Local 模式让记录留在你的磁盘上，但并不等于 AI 在本地运行。** 外部智能体照常与各自的服务商通信。[服务条款](https://www.tryatlas.cc/terms)称，即使来自 Local 项目，发往 Atlas 提供模型的请求也会经过其网关，再到条款列明的 OpenAI、Anthropic 和 Cloudflare。',
          '[遥测说明](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md)称使用数据默认发送到 PostHog，登录后与账户关联；可在 Settings、General 的“Share usage data”中关闭。我们查阅的内置 Model Chat [服务商列表](https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs)只包含托管服务，能否在自己的硬件上运行模型取决于所选的外部智能体。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目方说法。PromptQuorum 未检查网络流量。[隐私政策](https://www.tryatlas.cc/privacy)还涵盖 Local 模式不使用的托管服务。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**可靠性。** 版本标记为 alpha，本站未执行任何任务。',
          '**本地模型。** 未测试某个外部智能体能否在 Atlas 内配合本地模型工作。',
          '**敏感信息遮盖。** 未检查它能识别多少密钥。',
          '**Windows 签名。** README 称发布流程生成的安装包通过 SignPath 签名，我们未检查文件。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Emdash](/zh/power-local-llm/emdash-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／Apache-2.0',
            '主要区别': '在 Git worktree 中并行运行',
          },
          {
            '应用': '[Orca](/zh/power-local-llm/orca-review)',
            '平台': '桌面、iOS、Android',
            '价格／许可证': '免费／MIT',
            '主要区别': 'worktree 加手机配套应用',
          },
          {
            '应用': '[T3 Code](/zh/power-local-llm/t3-code-review)',
            '平台': '桌面、网页、手机',
            '价格／许可证': '免费／MIT',
            '主要区别': '一个界面管理已付费的智能体',
          },
        ],
        note: 'Atlas 侧重可搜索的团队记录，另外三款侧重运行智能体。未做同台实测。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Atlas 能取代 Claude Code 或 Codex 吗？',
            a: '不能。它把它们作为外部智能体运行并记录工作，相应订阅或密钥仍然需要。',
          },
          {
            q: '团队能否在不上传代码的情况下使用？',
            a: '时间线同步的是工作记录，其中可能引用智能体读取过的文件。首次上传前请查看预览。',
          },
          {
            q: '有 Atlas 手机应用吗？',
            a: '文档称移动版尚未上架 App Store 或 Google Play，且不运行智能体。',
          },
          {
            q: '如何避免被记录？',
            a: '记录按项目手动开启，从未开启的项目不会被记录。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Atlas 适合已经为编程智能体付费、却搞不清谁改了什么的开发者和小团队。建议先用 Local 模式，不愿分享使用数据就关闭上报，只有需要自带智能体或云端功能时才预留额度预算。想要成熟稳定的产品，或开箱即可在自己硬件上运行模型的用户，可以暂不考虑。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Atlas 官网](https://www.tryatlas.cc/)：方案与产品介绍，2026年12月25日查阅。',
          '[GitHub 仓库](https://github.com/tryatlas/atlas)与 [releases](https://github.com/tryatlas/atlas/releases)：README、许可证、版本和日期。',
          '文档：[安装](https://docs.tryatlas.cc/docs/getting-started/install)、[快速入门](https://docs.tryatlas.cc/docs/getting-started/quickstart)、[AI 使用与费用](https://docs.tryatlas.cc/docs/team/ai-access)。',
          '[隐私政策](https://www.tryatlas.cc/privacy)、[服务条款](https://www.tryatlas.cc/terms)和[遥测说明](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Emdash](/zh/power-local-llm/emdash-review) — 在 Git worktree 中并行运行智能体。',
          '[Orca](/zh/power-local-llm/orca-review) — 带手机配套应用的智能体 IDE。',
          '[T3 Code](/zh/power-local-llm/t3-code-review) — 编程智能体的统一界面。',
          '[Local LLM Software Directory](/zh/directory) — 本地 AI 工具完整目录。',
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
    heroImage: '/images/atlas-review-hero-ko.webp',
    title: 'Atlas 리뷰: 내장 에이전트에는 유료 크레딧이 필요합니다',
    seoTitle: 'Atlas 리뷰: 내장 에이전트는 유료 크레딧 필요',
    intro: '[Atlas](https://www.tryatlas.cc/)는 Antarys Inc.의 오픈 소스 데스크톱 앱이자 명령줄 도구로, Claude Code와 Codex 같은 코딩 에이전트의 작업을 기록하고 각 세션을 생성된 커밋에 연결합니다. 이 리뷰는 2026년 12월 25일에 확인한 프로젝트 웹사이트, 문서, 법적 고지, GitHub 저장소를 바탕으로 합니다. PromptQuorum은 Atlas를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Atlas는 코딩 에이전트 세션을 내 컴퓨터에 저장하지만 자체 에이전트에는 무료 계정에 없는 AI 크레딧이 필요합니다. 한계와 데이터 흐름을 정리했습니다.',
    twitterDescription: 'Atlas: 코딩 에이전트 세션을 기록하는 무료 오픈 소스 도구. 자체 에이전트는 크레딧이 필요하고 사용 데이터 전송은 기본으로 켜져 있습니다.',
    audience: '코딩 에이전트를 사용하며 무엇이 로컬에 남고 무엇에 계정과 비용이 필요한지 알고 싶은 개발자와 팀 리더.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Atlas 리뷰',
    targetKeywords: [
      'atlas 리뷰',
      'atlas 코딩 에이전트',
      'tryatlas',
      'atlas 데스크톱 앱',
      '에이전트 세션 기록',
      'atlas emdash 비교',
      'atlas agent 크레딧',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Atlas는 코딩 에이전트를 실행하고 각 에이전트가 한 일을 기록하는 환경이며, Local 모드에서는 기록이 내 컴퓨터에 남습니다.** **주의할 점은 자체 에이전트입니다. 새로 설치하면 Atlas Agent만 있고, 동기화된 조직과 AI 크레딧이 있어야 응답합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Atlas는 무료입니까?',
        answer: '앱은 무료 오픈 소스이며, 웹사이트는 자신의 AI 구독을 쓰는 최대 3명용 무료 Community 요금제를 안내합니다. [문서](https://docs.tryatlas.cc/docs/team/ai-access)에 따르면 Free 조직은 AI 크레딧 없이 시작하므로 구매 전에는 Atlas Agent를 쓸 수 없고, Claude Code 등은 본인의 구독이나 키로 작동합니다.',
        bullets: [
          '데스크톱 버전은 macOS 11+, Windows 10+, Linux를 지원합니다.',
          '세션 기록은 프로젝트별로 켜기 전까지 꺼져 있습니다.',
          '로컬 기록에는 계정과 네트워크가 필요 없습니다.',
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
        label: 'Atlas란?',
        anchor: 'what-is-atlas',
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
        anchor: 'who-should-not-use',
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
            text: 'Atlas는 여러 코딩 에이전트를 실행하고 세션을 Git 커밋에 연결하는 Apache-2.0 작업 환경입니다.',
          },
          {
            type: 'plain-terms',
            text: '에이전트용 작업 일지와 같아서 어떤 지시가 어떤 변경으로 이어졌는지 찾아볼 수 있습니다.',
          },
        ],
        items: [
          '최신 버전: 2026년 12월 9일에 공개된 0.6.0(alpha 태그).',
          '개발사: Antarys Inc., 법적 고지의 주소는 델라웨어주 도버입니다.',
          '클라우드 에이전트는 읽은 내용을 제공업체로 보내므로 컴퓨터 밖으로 나갑니다.',
          '유료 요금제: 웹사이트는 Team을 좌석당 월 $9.99로 안내합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 프로젝트 페이지로 확인했습니다. PromptQuorum은 Atlas를 실행하지 않았으므로 안정성과 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Atlas 설치 전에',
        content: '**동봉된 에이전트는 무료 계정에서 바로 쓸 수 없으므로, 앱을 열기 전에 사용할 에이전트를 정하십시오.**',
        items: [
          '빠른 시작만으로는 갖춰지지 않는 것: [빠른 시작 문서](https://docs.tryatlas.cc/docs/getting-started/quickstart)에 따르면 동기화된 조직 없이 시작하려면 에이전트 선택기에서 Claude Code, Codex, OpenCode 같은 다른 에이전트를 설치해야 합니다.',
          '알려진 문제: Linux 0.4.0 빌드에서 에이전트의 셸 명령이 실패했다는 [미해결 이슈](https://github.com/tryatlas/atlas/issues/370)가 있고, 크레딧이나 자체 키가 없으면 메모리 추출이 알림 없이 멈춘다는 [다른 보고](https://github.com/tryatlas/atlas/issues/335)도 있습니다.',
          '주의: 2026년 9월 22일자 [미해결 이슈](https://github.com/tryatlas/atlas/issues/301)는 직접 승인한 패치가 샌드박스 밖에서 기록된다고 말합니다. PromptQuorum은 현재 코드를 확인하지 않았습니다.',
          '대안: 팀 기록 없이 에이전트를 병렬로 실행하기만 하면 된다면 아래의 세 앱을 비교해 보십시오.',
          '이 페이지가 더하는 것: 다섯 문서에 흩어진 계정, 크레딧, 데이터 규칙을 한곳에 모았습니다.',
        ],
        note: '이슈는 사용자나 기여자의 주장이며 2026년 12월 25일 확인 당시 미해결 상태였습니다.',
      },
      overview: {
        id: 'what-is-atlas',
        title: 'Atlas란?',
        content: [
          '**Atlas는 코딩 에이전트를 중심으로 한 데스크톱 개발 환경으로, 채팅 세션, 편집기, 터미널, Git 화면, 타임라인이 한 창에 있습니다.**[저장소](https://github.com/tryatlas/atlas)는 팀을 위한 통제 및 가시성 계층이라고 설명합니다. Atlas라는 이름의 다른 소프트웨어와는 별개의 제품입니다.',
          '외부 에이전트는 Agent Client Protocol을 통해 별도 프로그램으로 실행됩니다. 별도 도구인 [atlas-cli](https://github.com/tryatlas/cli)는 macOS와 Linux 터미널에서 실행하는 에이전트를 기록합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**설치 파일은 프로젝트 웹사이트나 GitHub releases 페이지에서 받습니다.**',
        ],
        columns: [
          '대상',
          '받는 곳',
        ],
        rows: [
          {
            '대상': 'Mac(Apple Silicon, Intel)',
            '받는 곳': '[releases의 .dmg](https://github.com/tryatlas/atlas/releases), macOS 11+',
          },
          {
            '대상': 'Windows 10+(x64)',
            '받는 곳': '[releases의 .msi](https://github.com/tryatlas/atlas/releases)',
          },
          {
            '대상': 'Linux x86-64 / arm64',
            '받는 곳': '[deb, rpm, AppImage, tarball](https://github.com/tryatlas/atlas/releases)',
          },
          {
            '대상': '터미널 전용',
            '받는 곳': '[atlas-cli](https://github.com/tryatlas/cli), macOS와 Linux',
          },
          {
            '대상': '공식 웹사이트',
            '받는 곳': '[tryatlas.cc](https://www.tryatlas.cc/)',
          },
          {
            '대상': '개인정보 처리방침',
            '받는 곳': '[tryatlas.cc/privacy](https://www.tryatlas.cc/privacy)',
          },
          {
            '대상': '소스 코드',
            '받는 곳': '[github.com/tryatlas/atlas](https://github.com/tryatlas/atlas)',
          },
        ],
        note: '[설치 안내](https://docs.tryatlas.cc/docs/getting-started/install)는 macOS 빌드가 서명 및 공증되었다고 하며 Linux에는 glibc 2.35와 WebKitGTK 4.1을 요구합니다. 웹사이트 요금제: Community는 최대 3명 무료, Team은 좌석당 월 $9.99(좌석당 AI $10, 5 GB, 스캔 200회), Enterprise는 문의. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: 'Atlas의 기능',
        content: [
          '**다음은 프로젝트 문서에 설명된 기능이며, 여기서 테스트하지 않았습니다.**',
        ],
        items: [
          '**세션 기록.** 켜면 지시, 답변, 도구 호출, 파일 변경이 프로젝트의 `.atlas` 폴더에 저장되며 비밀 정보는 쓰기 전에 가려집니다.',
          '**커밋 연결.** 앱 밖에서 만든 커밋도 작성한 세션에 연결됩니다.',
          '**공유 메모리.** 내 컴퓨터의 메모리 서버를 통해 지원 에이전트가 다른 에이전트의 결정과 실패한 시도를 읽습니다.',
          '**팀 타임라인.** Cloud 프로젝트는 기록을 조직과 동기화합니다. README에 따르면 타임라인은 소스 트리를 업로드하지 않습니다.',
          '**권한 모드.** Atlas Agent는 기본적으로 확인을 요청하며, Bypass 모드는 컴퓨터 전체 접근 권한으로 모든 작업을 실행합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**Local 모드는 기록을 디스크에 남기지만 AI 자체가 로컬이 되는 것은 아닙니다.** 외부 에이전트는 평소처럼 각자의 제공업체와 통신합니다. [서비스 약관](https://www.tryatlas.cc/terms)에 따르면 Atlas가 제공하는 모델로 가는 요청은 Local 프로젝트에서도 Atlas 게이트웨이를 거쳐 OpenAI, Anthropic, Cloudflare로 명시된 파트너에게 전달됩니다.',
          '[텔레메트리 문서](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md)에 따르면 사용 데이터는 기본적으로 PostHog로 전송되고 로그인하면 계정에 연결됩니다. Settings의 General에서 "Share usage data"를 끌 수 있습니다. 우리가 읽은 내장 Model Chat의 [제공업체 목록](https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs)에는 호스팅 서비스만 있어, 내 하드웨어에서 모델을 실행할지는 선택한 외부 에이전트에 달려 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 측 설명입니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. [개인정보 처리방침](https://www.tryatlas.cc/privacy)은 Local 모드에서 쓰지 않는 호스팅 서비스도 다룹니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**안정성.** 릴리스에 alpha 태그가 붙어 있고 여기서는 작업을 실행하지 않았습니다.',
          '**로컬 모델.** 특정 외부 에이전트가 Atlas 안에서 로컬 모델로 작동하는지는 테스트하지 않았습니다.',
          '**비밀 정보 가리기.** 키를 얼마나 잡아내는지 확인하지 않았습니다.',
          '**Windows 서명.** README는 릴리스 워크플로의 설치 파일을 SignPath로 서명한다고 설명하지만 파일은 검사하지 않았습니다.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Emdash](/ko/power-local-llm/emdash-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': 'Git worktree에서 병렬 실행',
          },
          {
            '앱': '[Orca](/ko/power-local-llm/orca-review)',
            '플랫폼': '데스크톱, iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'worktree와 휴대폰 연동 앱',
          },
          {
            '앱': '[T3 Code](/ko/power-local-llm/t3-code-review)',
            '플랫폼': '데스크톱, 웹, 휴대폰',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '구독 중인 에이전트를 한 화면에서',
          },
        ],
        note: 'Atlas는 검색 가능한 팀 기록에, 나머지 셋은 에이전트 실행에 무게를 둡니다. 나란히 테스트하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Atlas가 Claude Code나 Codex를 대체합니까?',
            a: '아닙니다. 외부 에이전트로 실행하고 작업을 기록하므로 해당 구독이나 키는 계속 필요합니다.',
          },
          {
            q: '코드를 올리지 않고 팀에서 쓸 수 있습니까?',
            a: '타임라인은 작업 기록을 동기화하며, 에이전트가 읽은 파일이 인용될 수 있습니다. 첫 업로드 전에 미리보기를 확인하십시오.',
          },
          {
            q: 'Atlas 휴대폰 앱이 있습니까?',
            a: '문서에 따르면 모바일 앱은 아직 App Store나 Google Play에 없으며 에이전트를 실행하지 않습니다.',
          },
          {
            q: '기록되지 않게 하려면 어떻게 합니까?',
            a: '기록은 프로젝트별로 켜는 방식이어서, 켜지 않은 프로젝트는 기록되지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Atlas는 이미 코딩 에이전트에 비용을 내면서 누가 무엇을 바꿨는지 놓치는 개발자와 소규모 팀에 맞습니다. Local 모드로 시작하고, 원하지 않으면 사용 데이터 공유를 끄며, 자체 에이전트나 클라우드 기능이 필요할 때만 크레딧 예산을 잡으십시오. 완성도 높고 안정적인 제품이나 처음부터 내 하드웨어에서 모델이 도는 환경을 원한다면 권하지 않습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Atlas 웹사이트](https://www.tryatlas.cc/): 요금제와 제품 설명, 2026년 12월 25일 확인.',
          '[GitHub 저장소](https://github.com/tryatlas/atlas)와 [releases](https://github.com/tryatlas/atlas/releases): README, 라이선스, 버전과 날짜.',
          '문서: [설치](https://docs.tryatlas.cc/docs/getting-started/install), [빠른 시작](https://docs.tryatlas.cc/docs/getting-started/quickstart), [AI 이용과 지출](https://docs.tryatlas.cc/docs/team/ai-access).',
          '[개인정보 처리방침](https://www.tryatlas.cc/privacy), [약관](https://www.tryatlas.cc/terms), [텔레메트리 문서](https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Emdash](/ko/power-local-llm/emdash-review) — Git worktree에서 병렬로 실행하는 에이전트.',
          '[Orca](/ko/power-local-llm/orca-review) — 휴대폰 연동 앱을 갖춘 에이전트 IDE.',
          '[T3 Code](/ko/power-local-llm/t3-code-review) — 코딩 에이전트 공용 인터페이스.',
          '[Local LLM Software Directory](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
