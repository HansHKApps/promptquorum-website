// Octipus Review: self-hosted AI agent workspace (MIT, alpha)
// Slug: octipus-review
// Companion to: multica-review, octop-review, mission-control-review
// Sources (all read 2026-12-25, no hands-on testing): octipus.cc home and install guide; github.com/PatriceA/octipus README,
// docs/INSTALLATION.md, docs/SMALL-MODELS.md, docs/OLLAMA.md, docs/DOCKER.md, SECURITY.md, release v0.8.0 and commit list.
// Last upstream update: 2026-12-25 (commit on main); latest release v0.8.0 of 2026-12-02. No prices (free software). No founder badge.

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
    theme: 'Local AI Agents & Tool Use',
    title: 'Octipus: The Installer Builds Main, Not a Release',
    seoTitle: 'Octipus: The Installer Builds Main, Not a Release',
    originalSource: 'https://octipus.cc',
    nugget: {
      angle: 'the installer builds main, not a release',
      fact: 'The newest tagged release, v0.8.0, is the last Node.js backend; the install script compiles the current main branch, a Rust backend, and the website install guide still describes Node.js.',
      sourceUrl: 'https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md',
      readDate: '2026-12-25',
    },
    intro: '[Octipus](https://octipus.cc) is an MIT-licensed, self-hosted AI agent workspace by Patrice Allegue and contributors, which the project describes as alpha. It can use local models through Ollama or hosted providers. This review is based on the project website and repository, read on 25 December 2026; PromptQuorum has not installed or tested Octipus.',
    metaDescription: 'Octipus is a self-hosted AI agent workspace with an Ollama route. Its installer compiles the current main branch; release v0.8.0 is the old backend.',
    twitterDescription: 'Octipus review: a self-hosted agent workspace with an Ollama route. Why the newest release and the installer give you different backends.',
    audience: 'People who run their own server or Linux machine and want to know what Octipus installs, what it needs for local models and where data goes.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Octipus review',
    targetKeywords: [
      'octipus review',
      'octipus ai agent',
      'octipus github',
      'octipus ollama',
      'octipus install',
      'self-hosted ai agent workspace',
      'octipus docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'x86_64',
      'ARM',
    ],
    leadAnswerBlock: '**Octipus is a free, self-hosted workspace for AI agents, projects and documents.** **Its install script compiles the current development branch: the newest tagged release, v0.8.0, contains the older Node.js backend, not the Rust backend you would be installing.**',
    quickAnswerTop: {
      en: {
        question: 'Can Octipus run with a local model only?',
        answer: 'Yes, per the project documentation: Ollama works as a provider without an API key. Text chat can run on one model, while document search and long-term memory also need an embedding model.',
        bullets: [
          'The [Ollama guide](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) names a 7 to 8 billion parameter model as the practical floor for multi-agent work.',
          'Models under 10 billion parameters get shorter prompts and fewer tools.',
          'Ollama allocates a 4,096-token context by default, so the guide says to raise it yourself.',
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
        label: 'Before You Install Octipus',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Octipus?',
        anchor: 'what-is-octipus',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'what-it-does',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'Octipus is a self-hosted web app and API where AI agents work with your projects, documents and tools, using local or hosted models.',
          },
          {
            type: 'plain-terms',
            text: 'You run it on your own machine or server and pick which model does the thinking; if you pick a hosted one, what you send goes to that provider.',
          },
        ],
        items: [
          'Version: latest release v0.8.0 (2 December 2026); latest commit on main 25 December 2026, so no stale-project warning applies.',
          'Stage: the project calls itself alpha.',
          'Licence and price: MIT, free; hosted model providers bill separately.',
          'Clients: browser, a Tauri desktop app and a terminal client.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the website and repository as read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Octipus.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Octipus',
        content: '**Decide first whether you want the tagged release or the moving main branch, because they are different programs under the hood.**',
        items: [
          'Not on the website home page: per the [installation guide](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md), the one-command installer clones main and builds it; it calls this a source installation of the development branch, not a pinned release binary. The [v0.8.0 notes](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) call that release the final Node.js backend.',
          'Conflicting instructions: the [website install guide](https://octipus.cc/docs/getting-started/installation/) still asked for Node.js and npm when read, while the repository documentation describes a Rust backend that needs no Node.js. Follow the repository.',
          'Known limit: the backend does not run natively on Windows; use WSL2 or Docker. The bundled database is built for Linux x86_64 only.',
          'Be careful: agents can use files, Git, a shell and a browser, and the [security policy](https://github.com/PatriceA/octipus/blob/main/SECURITY.md) does not recommend running it on untrusted input without sandboxing.',
          'Alternatives: [Octop](/power-local-llm/octop-review) if you want installers for desktop systems; [Multica](/power-local-llm/multica-review) if you mainly manage coding agents.',
        ],
        note: 'What this page adds: the release-versus-main difference, the platform limits and the local-model needs in one place.',
      },
      overview: {
        id: 'what-is-octipus',
        title: 'What Is Octipus?',
        content: [
          '**Octipus is a server program with a web app on top: you chat with agents, hand work to specialist agents, or run staged pipelines that stop for approval.** Projects live in workspaces and shared spaces, next to indexed documents, notes and to-dos.',
          'The code is on [GitHub](https://github.com/PatriceA/octipus). The backend on main is written in Rust and stores its data in PostgreSQL with the pgvector extension.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Octipus is installed from its repository, with a script or with Docker; there is no download-and-open installer for the backend.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Install routes',
            Details: '[Installation guide](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md): one-command script, manual source build or Docker',
          },
          {
            Item: 'Systems',
            Details: 'Linux, macOS, WSL2 or Docker',
          },
          {
            Item: 'Native build needs',
            Details: 'Git 2.31+, Rust 1.96, a C/C++ toolchain',
          },
          {
            Item: 'Docker needs',
            Details: 'Git, Docker with Compose v2, OpenSSL',
          },
          {
            Item: 'Database',
            Details: 'Bundled on Linux x86_64; macOS and ARM Linux need your own PostgreSQL with pgvector, or Docker',
          },
          {
            Item: 'Price',
            Details: 'Free (MIT)',
          },
          {
            Item: 'Website',
            Details: '[octipus.cc](https://octipus.cc)',
          },
          {
            Item: 'Source code',
            Details: '[GitHub](https://github.com/PatriceA/octipus)',
          },
          {
            Item: 'Privacy policy',
            Details: 'No separate page found',
          },
        ],
        note: 'Version checked: [v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0), published 2 December 2026. The newest commit on main was dated 25 December 2026.',
      },
      features: {
        id: 'what-it-does',
        title: 'What It Does',
        content: [
          '**The features below are the project\'s own description of the main branch.**',
        ],
        items: [
          '**Agents and pipelines.** Delegation to specialist agents and pipelines with approvals and parallel plan items.',
          '**Knowledge.** Search over indexed documents, linked notes, to-dos and daily work.',
          '**Tools.** Files, Git, shell, browser, external services, plus skills, roles and MCP (Model Context Protocol) connections.',
          '**Channels.** Messaging channels such as Telegram, Slack, Teams and WhatsApp, and voice.',
          '**Review.** Per-session views of usage, file and Git changes and agent activity.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Where your data goes depends on the model and services you connect.** The README says connected providers and services receive the data you send them, and local and remote models can be configured side by side.',
          'With Ollama as the only provider, model requests go to your own Ollama server. Tools such as the browser or messaging channels still reach the network; the project documents an [egress policy](https://github.com/PatriceA/octipus/blob/main/docs/EGRESS-POLICY.md) whose enforcement depends on the tool and sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are statements from the project documentation. PromptQuorum has not audited the code or inspected network traffic.',
          },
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
            App: '[Octop](/power-local-llm/octop-review)',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price / license': 'Free / MIT',
            'Key difference': 'Self-hosted assistant with desktop installers and several agents per user',
          },
          {
            App: '[Multica](/power-local-llm/multica-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / source-available',
            'Key difference': 'Assigns and tracks work of coding agents',
          },
          {
            App: '[Mission Control](/power-local-llm/mission-control-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Dashboard to dispatch tasks to agent runtimes and track spend',
          },
        ],
        note: 'Check each project\'s current platforms and terms; none was tested against Octipus.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How do I upgrade from the Node.js version?',
            a: 'The [upgrade section](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) says the native updater imports the embedded database into PostgreSQL and keeps the old data directory as a backup. Back up your .env file too, because it holds the key that opens the vault.',
          },
          {
            q: 'Does the desktop app run on its own?',
            a: 'No. The Tauri client connects to a separately running Octipus backend, locally or on another machine.',
          },
          {
            q: 'Which port does the web app use?',
            a: 'The repository guide gives port 3005 for a native install and 3017 for Docker.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Octipus offers a wide agent workspace under a permissive licence with a documented Ollama route. It is alpha, installs from a moving branch, and its website guide lags behind the repository. It suits people comfortable with servers who can read build errors; if you want a tagged, stable package or a native Windows install, wait or pick another tool.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Octipus repository and README](https://github.com/PatriceA/octipus) — features, licence, install routes; read 25 December 2026.',
          '[Installation guide](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) — requirements and what the installer builds.',
          '[Release v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) — published 2 December 2026.',
          '[Small local models](https://github.com/PatriceA/octipus/blob/main/docs/SMALL-MODELS.md) and [Ollama guide](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) — model requirements.',
          '[Website install guide](https://octipus.cc/docs/getting-started/installation/) — read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Multica Review](/power-local-llm/multica-review) — managing coding agents from one workspace.',
          '[Octop Review](/power-local-llm/octop-review) — a self-hosted assistant with several agents per user.',
          '[Mission Control Review](/power-local-llm/mission-control-review) — a dashboard for agent runtimes.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Octipus: The Installer Builds Main, Not a Release',
      description: 'Octipus is a self-hosted AI agent workspace with an Ollama route. Its installer compiles the current main branch; release v0.8.0 is the old backend.',
      url: 'https://www.promptquorum.com/power-local-llm/octipus-review',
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
          name: 'Octipus',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted AI agent workspace',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/octipus-review',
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
          name: 'Octipus Review',
          item: 'https://www.promptquorum.com/power-local-llm/octipus-review',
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
    title: 'Octipus: Der Installer baut Main statt eines Releases',
    seoTitle: 'Octipus: Der Installer baut Main statt eines Releases',
    intro: '[Octipus](https://octipus.cc) ist ein selbst gehosteter KI-Agenten-Arbeitsplatz unter MIT-Lizenz von Patrice Allegue und Mitwirkenden, den das Projekt als Alpha bezeichnet. Er nutzt lokale Modelle über Ollama oder gehostete Anbieter. Diese Rezension stützt sich auf Website und Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Octipus nicht installiert oder getestet.',
    metaDescription: 'Octipus ist ein selbst gehosteter KI-Agenten-Arbeitsplatz mit Ollama-Weg. Der Installer baut den aktuellen Main-Zweig; v0.8.0 ist das alte Backend.',
    twitterDescription: 'Octipus nach Quellenlage: ein selbst gehosteter Agenten-Arbeitsplatz mit Ollama. Warum Release und Installer verschiedene Backends liefern.',
    audience: 'Menschen mit eigenem Server oder Linux-Rechner, die wissen wollen, was Octipus installiert, was lokale Modelle verlangen und wohin Daten fließen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Octipus Rezension',
    targetKeywords: [
      'octipus rezension',
      'octipus ki agent',
      'octipus github',
      'octipus ollama',
      'octipus installieren',
      'selbst gehosteter ki agent',
      'octipus docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'x86_64',
      'ARM',
    ],
    leadAnswerBlock: '**Octipus ist ein kostenloser, selbst gehosteter Arbeitsplatz für KI-Agenten, Projekte und Dokumente.** **Das Installationsskript kompiliert den aktuellen Entwicklungszweig: Das neueste getaggte Release v0.8.0 enthält das ältere Node.js-Backend, nicht das Rust-Backend, das Sie installieren.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Octipus nur mit einem lokalen Modell?',
        answer: 'Laut Projektdokumentation ja: Ollama funktioniert als Anbieter ohne API-Schlüssel. Der Text-Chat läuft mit einem Modell; Dokumentsuche und Langzeitgedächtnis brauchen zusätzlich ein Embedding-Modell.',
        bullets: [
          'Die [Ollama-Anleitung](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) nennt ein Modell mit 7 bis 8 Milliarden Parametern als praktische Untergrenze für die Arbeit mit mehreren Agenten.',
          'Modelle unter 10 Milliarden Parametern erhalten kürzere Prompts und weniger Werkzeuge.',
          'Ollama reserviert standardmäßig 4.096 Token Kontext; laut Anleitung sollten Sie ihn selbst erhöhen.',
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
        label: 'Vor der Installation von Octipus',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Octipus?',
        anchor: 'what-is-octipus',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die App kann',
        anchor: 'what-it-does',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
            text: 'Octipus ist eine selbst gehostete Web-App mit API, in der KI-Agenten mit Ihren Projekten, Dokumenten und Werkzeugen arbeiten, mit lokalen oder gehosteten Modellen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben das Programm auf Ihrem Rechner oder Server und wählen das Modell; wählen Sie ein gehostetes, geht Ihre Eingabe an diesen Anbieter.',
          },
        ],
        items: [
          'Version: letztes Release v0.8.0 (2. Dezember 2026); letzter Commit auf Main am 25. Dezember 2026, daher keine Warnung vor veraltetem Projekt.',
          'Stand: Das Projekt bezeichnet sich selbst als Alpha.',
          'Lizenz und Preis: MIT, kostenlos; gehostete Modellanbieter rechnen separat ab.',
          'Clients: Browser, eine Tauri-Desktop-App und ein Terminal-Client.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Stand der Website und des Repositorys vom 25. Dezember 2026. PromptQuorum hat Octipus nicht installiert, ausgeführt oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Octipus',
        content: '**Entscheiden Sie zuerst, ob Sie das getaggte Release oder den laufenden Main-Zweig wollen: Im Inneren sind das verschiedene Programme.**',
        items: [
          'Nicht auf der Startseite der Website: Laut [Installationsanleitung](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) klont der Ein-Befehl-Installer Main und baut ihn; er nennt das eine Quellinstallation des Entwicklungszweigs, keine festgelegte Release-Binärdatei. Die [Notizen zu v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) nennen dieses Release das letzte Node.js-Backend.',
          'Widersprüchliche Angaben: Die [Installationsseite der Website](https://octipus.cc/docs/getting-started/installation/) verlangte beim Lesen noch Node.js und npm, während die Repository-Dokumentation ein Rust-Backend ohne Node.js beschreibt. Richten Sie sich nach dem Repository.',
          'Bekannte Grenze: Das Backend läuft nicht nativ unter Windows; nutzen Sie WSL2 oder Docker. Die mitgelieferte Datenbank gibt es nur für Linux x86_64.',
          'Vorsicht: Agenten können Dateien, Git, eine Shell und einen Browser nutzen, und die [Sicherheitsrichtlinie](https://github.com/PatriceA/octipus/blob/main/SECURITY.md) rät davon ab, Octipus ohne Sandbox mit nicht vertrauenswürdigen Eingaben zu betreiben.',
          'Alternativen: [Octop](/de/power-local-llm/octop-review), wenn Sie Installer für Desktop-Systeme möchten; [Multica](/de/power-local-llm/multica-review), wenn Sie vor allem Coding-Agenten steuern.',
        ],
        note: 'Was diese Seite ergänzt: den Unterschied zwischen Release und Main, die Plattformgrenzen und die Anforderungen lokaler Modelle an einer Stelle.',
      },
      overview: {
        id: 'what-is-octipus',
        title: 'Was ist Octipus?',
        content: [
          '**Octipus ist ein Serverprogramm mit Weboberfläche: Sie chatten mit Agenten, geben Aufgaben an spezialisierte Agenten ab oder führen mehrstufige Pipelines aus, die auf Freigaben warten.** Projekte liegen in Arbeitsbereichen und geteilten Räumen, neben indexierten Dokumenten, Notizen und Aufgaben.',
          'Der Code liegt auf [GitHub](https://github.com/PatriceA/octipus). Das Backend auf Main ist in Rust geschrieben und speichert Daten in PostgreSQL mit der Erweiterung pgvector.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Octipus wird aus dem Repository installiert, per Skript oder Docker; einen Installer zum Herunterladen und Öffnen gibt es für das Backend nicht.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Installationswege',
            Angaben: '[Installationsanleitung](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md): Ein-Befehl-Skript, manueller Build oder Docker',
          },
          {
            Punkt: 'Systeme',
            Angaben: 'Linux, macOS, WSL2 oder Docker',
          },
          {
            Punkt: 'Nativer Build braucht',
            Angaben: 'Git 2.31+, Rust 1.96, C/C++-Toolchain',
          },
          {
            Punkt: 'Docker braucht',
            Angaben: 'Git, Docker mit Compose v2, OpenSSL',
          },
          {
            Punkt: 'Datenbank',
            Angaben: 'Unter Linux x86_64 enthalten; macOS und ARM-Linux brauchen eigenes PostgreSQL mit pgvector oder Docker',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos (MIT)',
          },
          {
            Punkt: 'Website',
            Angaben: '[octipus.cc](https://octipus.cc)',
          },
          {
            Punkt: 'Quellcode',
            Angaben: '[GitHub](https://github.com/PatriceA/octipus)',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: 'Keine eigene Seite gefunden',
          },
        ],
        note: 'Geprüfte Version: [v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0), veröffentlicht am 2. Dezember 2026. Der neueste Commit auf Main stammt vom 25. Dezember 2026.',
      },
      features: {
        id: 'what-it-does',
        title: 'Was die App kann',
        content: [
          '**Die folgenden Funktionen sind die Beschreibung des Projekts für den Main-Zweig.**',
        ],
        items: [
          '**Agenten und Pipelines.** Delegation an Fachagenten und Pipelines mit Freigaben und parallelen Planschritten.',
          '**Wissen.** Suche in indexierten Dokumenten, verknüpfte Notizen, Aufgaben und Tagesarbeit.',
          '**Werkzeuge.** Dateien, Git, Shell, Browser, externe Dienste sowie Skills, Rollen und MCP-Verbindungen (Model Context Protocol).',
          '**Kanäle.** Nachrichtenkanäle wie Telegram, Slack, Teams und WhatsApp sowie Sprache.',
          '**Nachvollziehen.** Ansichten je Sitzung zu Verbrauch, Datei- und Git-Änderungen und Agentenaktivität.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Wohin Ihre Daten gehen, hängt von den verbundenen Modellen und Diensten ab.** Laut README erhalten verbundene Anbieter und Dienste die Daten, die Sie ihnen senden; lokale und entfernte Modelle lassen sich nebeneinander einrichten.',
          'Ist Ollama der einzige Anbieter, gehen Modellanfragen an Ihren eigenen Ollama-Server. Werkzeuge wie Browser oder Nachrichtenkanäle erreichen weiterhin das Netz; das Projekt beschreibt eine [Egress-Richtlinie](https://github.com/PatriceA/octipus/blob/main/docs/EGRESS-POLICY.md), deren Durchsetzung vom Werkzeug und der Sandbox abhängt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben aus der Projektdokumentation. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr untersucht.',
          },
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
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Octop](/de/power-local-llm/octop-review)',
            Plattformen: 'Mac, Windows, Linux, selbst gehostet',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Selbst gehosteter Assistent mit Desktop-Installern und mehreren Agenten je Nutzer',
          },
          {
            App: '[Multica](/de/power-local-llm/multica-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Source-available',
            Hauptunterschied: 'Verteilt und verfolgt Arbeit von Coding-Agenten',
          },
          {
            App: '[Mission Control](/de/power-local-llm/mission-control-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Dashboard, das Aufgaben an Agenten-Laufzeiten verteilt und Kosten verfolgt',
          },
        ],
        note: 'Prüfen Sie aktuelle Plattformen und Bedingungen beim jeweiligen Projekt; keines wurde gegen Octipus getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie wechsle ich von der Node.js-Version?',
            a: 'Laut [Upgrade-Abschnitt](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) importiert der native Updater die eingebettete Datenbank in PostgreSQL und behält das alte Datenverzeichnis als Sicherung. Sichern Sie auch die .env-Datei, denn sie enthält den Schlüssel für den Tresor.',
          },
          {
            q: 'Läuft die Desktop-App eigenständig?',
            a: 'Nein. Der Tauri-Client verbindet sich mit einem separat laufenden Octipus-Backend, lokal oder auf einem anderen Rechner.',
          },
          {
            q: 'Welchen Port nutzt die Web-App?',
            a: 'Die Anleitung im Repository nennt Port 3005 für die native Installation und 3017 für Docker.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Octipus bietet einen breiten Agenten-Arbeitsplatz unter freizügiger Lizenz mit dokumentiertem Ollama-Weg. Es ist Alpha, wird aus einem laufenden Zweig installiert, und die Website-Anleitung hinkt dem Repository hinterher. Es passt zu Nutzern mit Servererfahrung, die Build-Fehler lesen können; wer ein stabiles, getaggtes Paket oder eine native Windows-Installation will, wartet oder wählt ein anderes Werkzeug.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Octipus-Repository und README](https://github.com/PatriceA/octipus) — Funktionen, Lizenz, Installationswege; gelesen am 25. Dezember 2026.',
          '[Installationsanleitung](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) — Anforderungen und was der Installer baut.',
          '[Release v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) — veröffentlicht am 2. Dezember 2026.',
          '[Kleine lokale Modelle](https://github.com/PatriceA/octipus/blob/main/docs/SMALL-MODELS.md) und [Ollama-Anleitung](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) — Modellanforderungen.',
          '[Installationsseite der Website](https://octipus.cc/docs/getting-started/installation/) — gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Multica Review](/de/power-local-llm/multica-review) — Coding-Agenten aus einem Arbeitsbereich steuern.',
          '[Octop Review](/de/power-local-llm/octop-review) — ein selbst gehosteter Assistent mit mehreren Agenten je Nutzer.',
          '[Mission Control Review](/de/power-local-llm/mission-control-review) — ein Dashboard für Agenten-Laufzeiten.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
    title: 'Octipus: el instalador compila main, no una versión',
    seoTitle: 'Octipus: el instalador compila main, no una versión',
    intro: '[Octipus](https://octipus.cc) es un espacio de trabajo autoalojado para agentes de IA, con licencia MIT, de Patrice Allegue y colaboradores, que el proyecto describe como alfa. Puede usar modelos locales mediante Ollama o proveedores alojados. Este análisis se basa en el sitio web y el repositorio, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Octipus.',
    metaDescription: 'Octipus es un espacio autoalojado para agentes de IA con vía Ollama. El instalador compila la rama main actual; v0.8.0 trae el backend antiguo.',
    twitterDescription: 'Análisis de Octipus: agentes de IA autoalojados con Ollama. Por qué la última versión publicada y el instalador dan backends distintos.',
    audience: 'Quienes tienen servidor o equipo Linux propio y quieren saber qué instala Octipus, qué exigen los modelos locales y a dónde van los datos.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Octipus',
    targetKeywords: [
      'octipus análisis',
      'octipus agente ia',
      'octipus github',
      'octipus ollama',
      'instalar octipus',
      'agente de ia autoalojado',
      'octipus docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'x86_64',
      'ARM',
    ],
    leadAnswerBlock: '**Octipus es un espacio de trabajo gratuito y autoalojado para agentes de IA, proyectos y documentos.** **Su script de instalación compila la rama de desarrollo actual: la última versión etiquetada, v0.8.0, contiene el backend antiguo en Node.js, no el backend en Rust que instalarías.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Octipus funcionar solo con un modelo local?',
        answer: 'Sí, según la documentación: Ollama funciona como proveedor sin clave de API. El chat de texto funciona con un modelo; la búsqueda en documentos y la memoria a largo plazo necesitan además un modelo de embeddings.',
        bullets: [
          'La [guía de Ollama](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) señala un modelo de 7 a 8 mil millones de parámetros como mínimo práctico para trabajar con varios agentes.',
          'Los modelos de menos de 10 mil millones de parámetros reciben prompts más cortos y menos herramientas.',
          'Ollama reserva por defecto 4096 tokens de contexto, y la guía pide ampliarlo manualmente.',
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
        label: 'Antes de instalar Octipus',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Octipus?',
        anchor: 'what-is-octipus',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'what-it-does',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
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
            text: 'Octipus es una aplicación web autoalojada con API en la que agentes de IA trabajan con tus proyectos, documentos y herramientas, con modelos locales o alojados.',
          },
          {
            type: 'plain-terms',
            text: 'Lo ejecutas en tu equipo o servidor y eliges el modelo; si eliges uno alojado, lo que envías llega a ese proveedor.',
          },
        ],
        items: [
          'Versión: última publicada v0.8.0 (2 de diciembre de 2026); último commit en main el 25 de diciembre de 2026, así que no hay aviso de proyecto parado.',
          'Estado: el propio proyecto se declara en alfa.',
          'Licencia y precio: MIT, gratis; los proveedores de modelos alojados cobran aparte.',
          'Clientes: navegador, una app de escritorio Tauri y un cliente de terminal.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el sitio y el repositorio consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Octipus.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Octipus',
        content: '**Decide primero si quieres la versión etiquetada o la rama main en movimiento, porque por dentro son programas distintos.**',
        items: [
          'Lo que no aparece en la portada del sitio: según la [guía de instalación](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md), el instalador de un comando clona main y la compila; lo llama una instalación desde el código de la rama de desarrollo, no un binario de una versión fijada. Las [notas de v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) la llaman el último backend en Node.js.',
          'Instrucciones que no coinciden: la [página de instalación del sitio](https://octipus.cc/docs/getting-started/installation/) aún pedía Node.js y npm al consultarla, mientras que la documentación del repositorio describe un backend en Rust que no necesita Node.js. Sigue el repositorio.',
          'Límite conocido: el backend no se ejecuta de forma nativa en Windows; usa WSL2 o Docker. La base de datos incluida solo está compilada para Linux x86_64.',
          'Precaución: los agentes pueden usar archivos, Git, una shell y un navegador, y la [política de seguridad](https://github.com/PatriceA/octipus/blob/main/SECURITY.md) no recomienda usarlo con entradas no fiables sin aislamiento (sandbox).',
          'Alternativas: [Octop](/es/power-local-llm/octop-review) si quieres instaladores de escritorio; [Multica](/es/power-local-llm/multica-review) si sobre todo gestionas agentes de programación.',
        ],
        note: 'Lo que añade esta página: la diferencia entre versión y main, los límites por plataforma y las necesidades de los modelos locales en un solo lugar.',
      },
      overview: {
        id: 'what-is-octipus',
        title: '¿Qué es Octipus?',
        content: [
          '**Octipus es un programa de servidor con una app web encima: chateas con agentes, delegas en agentes especializados o ejecutas flujos por etapas que esperan tu aprobación.** Los proyectos viven en espacios de trabajo y espacios compartidos, junto a documentos indexados, notas y tareas.',
          'El código está en [GitHub](https://github.com/PatriceA/octipus). El backend de main está escrito en Rust y guarda los datos en PostgreSQL con la extensión pgvector.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Octipus se instala desde su repositorio, con un script o con Docker; no hay un instalador de descargar y abrir para el backend.**',
        ],
        columns: [
          'Aspecto',
          'Detalles',
        ],
        rows: [
          {
            Aspecto: 'Vías de instalación',
            Detalles: '[Guía de instalación](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md): script de un comando, compilación manual o Docker',
          },
          {
            Aspecto: 'Sistemas',
            Detalles: 'Linux, macOS, WSL2 o Docker',
          },
          {
            Aspecto: 'Compilación nativa',
            Detalles: 'Git 2.31+, Rust 1.96 y herramientas C/C++',
          },
          {
            Aspecto: 'Con Docker',
            Detalles: 'Git, Docker con Compose v2 y OpenSSL',
          },
          {
            Aspecto: 'Base de datos',
            Detalles: 'Incluida en Linux x86_64; macOS y Linux ARM necesitan PostgreSQL con pgvector propio, o Docker',
          },
          {
            Aspecto: 'Precio',
            Detalles: 'Gratis (MIT)',
          },
          {
            Aspecto: 'Sitio web',
            Detalles: '[octipus.cc](https://octipus.cc)',
          },
          {
            Aspecto: 'Código fuente',
            Detalles: '[GitHub](https://github.com/PatriceA/octipus)',
          },
          {
            Aspecto: 'Política de privacidad',
            Detalles: 'No se encontró una página propia',
          },
        ],
        note: 'Versión comprobada: [v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0), publicada el 2 de diciembre de 2026. El commit más reciente en main es del 25 de diciembre de 2026.',
      },
      features: {
        id: 'what-it-does',
        title: 'Qué hace',
        content: [
          '**Las funciones siguientes son la descripción que hace el proyecto de la rama main.**',
        ],
        items: [
          '**Agentes y flujos.** Delegación en agentes especializados y flujos con aprobaciones y pasos paralelos.',
          '**Conocimiento.** Búsqueda en documentos indexados, notas enlazadas, tareas y trabajo diario.',
          '**Herramientas.** Archivos, Git, shell, navegador, servicios externos y además skills, roles y conexiones MCP (Model Context Protocol).',
          '**Canales.** Mensajería como Telegram, Slack, Teams y WhatsApp, además de voz.',
          '**Revisión.** Vistas por sesión de consumo, cambios en archivos y Git y actividad de los agentes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El destino de tus datos depende del modelo y los servicios que conectes.** El README dice que los proveedores y servicios conectados reciben los datos que les envías, y que se pueden configurar modelos locales y remotos a la vez.',
          'Con Ollama como único proveedor, las peticiones al modelo van a tu propio servidor Ollama. Herramientas como el navegador o los canales de mensajería siguen accediendo a la red; el proyecto documenta una [política de salida](https://github.com/PatriceA/octipus/blob/main/docs/EGRESS-POLICY.md) cuya aplicación depende de la herramienta y del sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones de la documentación del proyecto. PromptQuorum no ha auditado el código ni inspeccionado el tráfico de red.',
          },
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
            App: '[Octop](/es/power-local-llm/octop-review)',
            Plataformas: 'Mac, Windows, Linux, autoalojado',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Asistente autoalojado con instaladores de escritorio y varios agentes por usuario',
          },
          {
            App: '[Multica](/es/power-local-llm/multica-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / código disponible',
            'Diferencia clave': 'Asigna y sigue el trabajo de agentes de programación',
          },
          {
            App: '[Mission Control](/es/power-local-llm/mission-control-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Panel que reparte tareas entre entornos de agentes y sigue el gasto',
          },
        ],
        note: 'Comprueba las plataformas y condiciones actuales de cada proyecto; ninguno se ha comparado en pruebas con Octipus.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cómo actualizo desde la versión en Node.js?',
            a: 'Según la [sección de actualización](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md), el actualizador nativo importa la base de datos incrustada a PostgreSQL y conserva el directorio antiguo como copia. Guarda también el archivo .env, porque contiene la clave del almacén de secretos.',
          },
          {
            q: '¿La app de escritorio funciona sola?',
            a: 'No. El cliente Tauri se conecta a un backend de Octipus que se ejecuta por separado, en local o en otro equipo.',
          },
          {
            q: '¿Qué puerto usa la app web?',
            a: 'La guía del repositorio indica el puerto 3005 en la instalación nativa y el 3017 con Docker.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Octipus ofrece un espacio amplio para agentes con licencia permisiva y una vía Ollama documentada. Está en alfa, se instala desde una rama que cambia y la guía del sitio va por detrás del repositorio. Encaja con quien se maneja con servidores y sabe leer errores de compilación; si quieres un paquete etiquetado y estable o instalación nativa en Windows, espera o elige otra herramienta.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README de Octipus](https://github.com/PatriceA/octipus) — funciones, licencia y vías de instalación; consultado el 25 de diciembre de 2026.',
          '[Guía de instalación](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) — requisitos y qué compila el instalador.',
          '[Versión v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) — publicada el 2 de diciembre de 2026.',
          '[Modelos locales pequeños](https://github.com/PatriceA/octipus/blob/main/docs/SMALL-MODELS.md) y [guía de Ollama](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) — requisitos de modelo.',
          '[Página de instalación del sitio](https://octipus.cc/docs/getting-started/installation/) — consultada el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Multica Review](/es/power-local-llm/multica-review) — gestionar agentes de programación desde un espacio.',
          '[Octop Review](/es/power-local-llm/octop-review) — un asistente autoalojado con varios agentes por usuario.',
          '[Mission Control Review](/es/power-local-llm/mission-control-review) — un panel para entornos de agentes.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de IA local.',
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
    title: 'Octipus : l’installateur compile main, pas une version',
    seoTitle: 'Octipus : l’installateur compile main, pas une version',
    intro: '[Octipus](https://octipus.cc) est un espace de travail auto-hébergé pour agents d’IA, sous licence MIT, de Patrice Allegue et des contributeurs, que le projet présente comme une alpha. Il utilise des modèles locaux via Ollama ou des fournisseurs hébergés. Cet article s’appuie sur le site et le dépôt, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Octipus.',
    metaDescription: 'Octipus : espace auto-hébergé pour agents d’IA, avec Ollama. Son installateur compile la branche main actuelle ; v0.8.0 contient l’ancien backend.',
    twitterDescription: 'Octipus : des agents d’IA auto-hébergés avec Ollama. Pourquoi la dernière version publiée et l’installateur donnent deux backends différents.',
    audience: 'Personnes disposant d’un serveur ou d’une machine Linux qui veulent savoir ce qu’Octipus installe, ce qu’exigent les modèles locaux et où vont les données.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Octipus',
    targetKeywords: [
      'octipus avis',
      'octipus agent ia',
      'octipus github',
      'octipus ollama',
      'installer octipus',
      'agent ia auto-hébergé',
      'octipus docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'x86_64',
      'ARM',
    ],
    leadAnswerBlock: '**Octipus est un espace de travail gratuit et auto-hébergé pour agents d’IA, projets et documents.** **Son script d’installation compile la branche de développement actuelle : la dernière version étiquetée, v0.8.0, contient l’ancien backend Node.js, et non le backend Rust que vous installeriez.**',
    quickAnswerTop: {
      fr: {
        question: 'Octipus peut-il fonctionner avec un seul modèle local ?',
        answer: 'Oui, selon la documentation : Ollama sert de fournisseur sans clé API. Le chat texte fonctionne avec un modèle ; la recherche documentaire et la mémoire à long terme demandent en plus un modèle d’embeddings.',
        bullets: [
          'Le [guide Ollama](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) désigne un modèle de 7 à 8 milliards de paramètres comme plancher pratique pour le travail à plusieurs agents.',
          'Sous 10 milliards de paramètres, les modèles reçoivent des invites plus courtes et moins d’outils.',
          'Ollama alloue 4 096 tokens de contexte par défaut ; le guide demande de l’augmenter vous-même.',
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
        label: 'Avant d’installer Octipus',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Octipus ?',
        anchor: 'what-is-octipus',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait l’application',
        anchor: 'what-it-does',
      },
      {
        label: 'Circulation des données et confidentialité',
        anchor: 'privacy',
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
            text: 'Octipus est une application web auto-hébergée avec API où des agents d’IA travaillent sur vos projets, documents et outils, avec des modèles locaux ou hébergés.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’exécutez sur votre machine ou serveur et choisissez le modèle ; avec un modèle hébergé, ce que vous envoyez va chez ce fournisseur.',
          },
        ],
        items: [
          'Version : dernière publiée v0.8.0 (2 décembre 2026) ; dernier commit sur main le 25 décembre 2026, donc pas d’alerte de projet à l’arrêt.',
          'Stade : le projet se dit lui-même en alpha.',
          'Licence et prix : MIT, gratuit ; les fournisseurs de modèles hébergés facturent à part.',
          'Clients : navigateur, application de bureau Tauri et client terminal.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site et le dépôt consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Octipus.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Octipus',
        content: '**Choisissez d’abord entre la version étiquetée et la branche main en mouvement : sous le capot, ce sont des programmes différents.**',
        items: [
          'Ce qui ne figure pas sur la page d’accueil du site : selon le [guide d’installation](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md), l’installateur en une commande clone main et la compile ; il parle d’une installation depuis les sources de la branche de développement, et non d’un binaire figé. Les [notes de v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) présentent cette version comme le dernier backend Node.js.',
          'Consignes divergentes : la [page d’installation du site](https://octipus.cc/docs/getting-started/installation/) demandait encore Node.js et npm lors de la consultation, alors que la documentation du dépôt décrit un backend Rust sans Node.js. Suivez le dépôt.',
          'Limite connue : le backend ne tourne pas nativement sous Windows ; utilisez WSL2 ou Docker. La base de données fournie n’est compilée que pour Linux x86_64.',
          'Prudence : les agents peuvent utiliser fichiers, Git, shell et navigateur, et la [politique de sécurité](https://github.com/PatriceA/octipus/blob/main/SECURITY.md) déconseille l’usage sur des entrées non fiables sans bac à sable.',
          'Alternatives : [Octop](/fr/power-local-llm/octop-review) si vous voulez des installateurs de bureau ; [Multica](/fr/power-local-llm/multica-review) si vous pilotez surtout des agents de code.',
        ],
        note: 'Ce que cette page apporte : l’écart entre version et main, les limites par plateforme et les besoins des modèles locaux au même endroit.',
      },
      overview: {
        id: 'what-is-octipus',
        title: 'Qu’est-ce que Octipus ?',
        content: [
          '**Octipus est un programme serveur doté d’une application web : vous discutez avec des agents, confiez des tâches à des agents spécialisés ou lancez des pipelines par étapes soumis à validation.** Les projets vivent dans des espaces de travail et des espaces partagés, avec documents indexés, notes et tâches.',
          'Le code est sur [GitHub](https://github.com/PatriceA/octipus). Le backend de main est écrit en Rust et stocke ses données dans PostgreSQL avec l’extension pgvector.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Octipus s’installe depuis son dépôt, par script ou avec Docker ; il n’existe pas d’installateur à télécharger et ouvrir pour le backend.**',
        ],
        columns: [
          'Point',
          'Détails',
        ],
        rows: [
          {
            Point: 'Modes d’installation',
            'Détails': '[Guide d’installation](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) : script en une commande, compilation manuelle ou Docker',
          },
          {
            Point: 'Systèmes',
            'Détails': 'Linux, macOS, WSL2 ou Docker',
          },
          {
            Point: 'Compilation native',
            'Détails': 'Git 2.31+, Rust 1.96, chaîne C/C++',
          },
          {
            Point: 'Avec Docker',
            'Détails': 'Git, Docker avec Compose v2, OpenSSL',
          },
          {
            Point: 'Base de données',
            'Détails': 'Fournie sur Linux x86_64 ; macOS et Linux ARM exigent PostgreSQL avec pgvector, ou Docker',
          },
          {
            Point: 'Prix',
            'Détails': 'Gratuit (MIT)',
          },
          {
            Point: 'Site officiel',
            'Détails': '[octipus.cc](https://octipus.cc)',
          },
          {
            Point: 'Code source',
            'Détails': '[GitHub](https://github.com/PatriceA/octipus)',
          },
          {
            Point: 'Politique de confidentialité',
            'Détails': 'Aucune page dédiée trouvée',
          },
        ],
        note: 'Version vérifiée : [v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0), publiée le 2 décembre 2026. Le commit le plus récent sur main date du 25 décembre 2026.',
      },
      features: {
        id: 'what-it-does',
        title: 'Ce que fait l’application',
        content: [
          '**Les fonctions suivantes reprennent la description que le projet donne de la branche main.**',
        ],
        items: [
          '**Agents et pipelines.** Délégation à des agents spécialisés et pipelines avec validations et étapes en parallèle.',
          '**Connaissances.** Recherche dans les documents indexés, notes liées, tâches et travail quotidien.',
          '**Outils.** Fichiers, Git, shell, navigateur, services externes, plus compétences, rôles et connexions MCP (Model Context Protocol).',
          '**Canaux.** Messageries comme Telegram, Slack, Teams et WhatsApp, et la voix.',
          '**Contrôle.** Vues par session de la consommation, des modifications de fichiers et Git et de l’activité des agents.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: [
          '**La destination de vos données dépend du modèle et des services connectés.** Le README indique que les fournisseurs et services connectés reçoivent les données que vous leur envoyez, et que modèles locaux et distants peuvent coexister.',
          'Avec Ollama comme seul fournisseur, les requêtes au modèle vont vers votre propre serveur Ollama. Des outils comme le navigateur ou les messageries accèdent toujours au réseau ; le projet documente une [politique de sortie](https://github.com/PatriceA/octipus/blob/main/docs/EGRESS-POLICY.md) dont l’application dépend de l’outil et du bac à sable.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des affirmations de la documentation du projet. PromptQuorum n’a ni audité le code ni inspecté le trafic réseau.',
          },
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
            Application: '[Octop](/fr/power-local-llm/octop-review)',
            Plateformes: 'Mac, Windows, Linux, auto-hébergé',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Assistant auto-hébergé avec installateurs de bureau et plusieurs agents par utilisateur',
          },
          {
            Application: '[Multica](/fr/power-local-llm/multica-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / code consultable',
            'Différence principale': 'Attribue et suit le travail d’agents de code',
          },
          {
            Application: '[Mission Control](/fr/power-local-llm/mission-control-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Tableau de bord qui répartit les tâches entre moteurs d’agents et suit les dépenses',
          },
        ],
        note: 'Vérifiez les plateformes et conditions actuelles de chaque projet ; aucun n’a été testé face à Octipus.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Comment passer de la version Node.js à la nouvelle ?',
            a: 'Selon la [section de mise à niveau](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md), l’outil natif importe la base embarquée dans PostgreSQL et conserve l’ancien répertoire en sauvegarde. Sauvegardez aussi le fichier .env, qui contient la clé du coffre.',
          },
          {
            q: 'L’application de bureau fonctionne-t-elle seule ?',
            a: 'Non. Le client Tauri se connecte à un backend Octipus lancé séparément, en local ou sur une autre machine.',
          },
          {
            q: 'Quel port utilise l’application web ?',
            a: 'Le guide du dépôt indique le port 3005 pour une installation native et 3017 avec Docker.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Octipus propose un large espace d’agents sous licence permissive avec une voie Ollama documentée. C’est une alpha, installée depuis une branche mouvante, et le guide du site est en retard sur le dépôt. Il convient aux personnes à l’aise avec les serveurs et les erreurs de compilation ; pour un paquet stable et étiqueté ou une installation Windows native, attendez ou choisissez un autre outil.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README d’Octipus](https://github.com/PatriceA/octipus) — fonctions, licence, installation ; consulté le 25 décembre 2026.',
          '[Guide d’installation](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) — prérequis et contenu compilé.',
          '[Version v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) — publiée le 2 décembre 2026.',
          '[Petits modèles locaux](https://github.com/PatriceA/octipus/blob/main/docs/SMALL-MODELS.md) et [guide Ollama](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) — besoins en modèles.',
          '[Page d’installation du site](https://octipus.cc/docs/getting-started/installation/) — consultée le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Multica Review](/fr/power-local-llm/multica-review) — piloter des agents de code depuis un seul espace.',
          '[Octop Review](/fr/power-local-llm/octop-review) — un assistant auto-hébergé avec plusieurs agents par utilisateur.',
          '[Mission Control Review](/fr/power-local-llm/mission-control-review) — un tableau de bord pour moteurs d’agents.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet de l’IA locale.',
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
    title: 'Octipus: o instalador compila a main, não uma versão',
    seoTitle: 'Octipus: o instalador compila a main, não uma versão',
    intro: '[Octipus](https://octipus.cc) é um espaço de trabalho auto-hospedado para agentes de IA, com licença MIT, de Patrice Allegue e colaboradores, que o projeto descreve como alfa. Ele usa modelos locais pelo Ollama ou provedores hospedados. Esta análise se baseia no site e no repositório, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Octipus.',
    metaDescription: 'O Octipus é um espaço auto-hospedado para agentes de IA com opção Ollama. O instalador compila a branch main atual; a v0.8.0 traz o backend antigo.',
    twitterDescription: 'Análise do Octipus: agentes de IA auto-hospedados com Ollama. Por que a última versão publicada e o instalador entregam backends diferentes.',
    audience: 'Quem tem servidor ou máquina Linux própria e quer saber o que o Octipus instala, o que os modelos locais exigem e para onde vão os dados.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Octipus',
    targetKeywords: [
      'octipus análise',
      'octipus agente de ia',
      'octipus github',
      'octipus ollama',
      'instalar octipus',
      'agente de ia auto-hospedado',
      'octipus docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'x86_64',
      'ARM',
    ],
    leadAnswerBlock: '**O Octipus é um espaço de trabalho gratuito e auto-hospedado para agentes de IA, projetos e documentos.** **O script de instalação compila a branch de desenvolvimento atual: a última versão marcada, v0.8.0, contém o backend antigo em Node.js, e não o backend em Rust que você instalaria.**',
    quickAnswerTop: {
      pt: {
        question: 'O Octipus funciona só com um modelo local?',
        answer: 'Sim, segundo a documentação: o Ollama funciona como provedor sem chave de API. O chat de texto roda com um modelo; a busca em documentos e a memória de longo prazo pedem também um modelo de embeddings.',
        bullets: [
          'O [guia do Ollama](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) aponta um modelo de 7 a 8 bilhões de parâmetros como piso prático para trabalho com vários agentes.',
          'Modelos abaixo de 10 bilhões de parâmetros recebem prompts menores e menos ferramentas.',
          'O Ollama aloca 4.096 tokens de contexto por padrão, e o guia manda aumentar manualmente.',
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
        label: 'Antes de instalar o Octipus',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Octipus?',
        anchor: 'what-is-octipus',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'what-it-does',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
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
            text: 'O Octipus é um app web auto-hospedado com API em que agentes de IA trabalham com seus projetos, documentos e ferramentas, com modelos locais ou hospedados.',
          },
          {
            type: 'plain-terms',
            text: 'Você roda no seu computador ou servidor e escolhe o modelo; se escolher um hospedado, o que você envia vai para esse provedor.',
          },
        ],
        items: [
          'Versão: última publicada v0.8.0 (2 de dezembro de 2026); último commit na main em 25 de dezembro de 2026, então não há aviso de projeto parado.',
          'Estágio: o próprio projeto se declara em alfa.',
          'Licença e preço: MIT, gratuito; provedores de modelos hospedados cobram à parte.',
          'Clientes: navegador, app de desktop em Tauri e cliente de terminal.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site e no repositório consultados em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Octipus.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Octipus',
        content: '**Decida primeiro se quer a versão marcada ou a branch main em movimento, porque por dentro são programas diferentes.**',
        items: [
          'O que não está na página inicial do site: segundo o [guia de instalação](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md), o instalador de um comando clona a main e a compila; ele chama isso de instalação a partir do código da branch de desenvolvimento, não um binário de versão fixa. As [notas da v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) a chamam de último backend em Node.js.',
          'Instruções divergentes: a [página de instalação do site](https://octipus.cc/docs/getting-started/installation/) ainda pedia Node.js e npm quando foi consultada, enquanto a documentação do repositório descreve um backend em Rust que não precisa de Node.js. Siga o repositório.',
          'Limite conhecido: o backend não roda nativamente no Windows; use WSL2 ou Docker. O banco de dados incluído só é compilado para Linux x86_64.',
          'Cuidado: os agentes podem usar arquivos, Git, shell e navegador, e a [política de segurança](https://github.com/PatriceA/octipus/blob/main/SECURITY.md) não recomenda usá-lo com entradas não confiáveis sem sandbox.',
          'Alternativas: [Octop](/pt/power-local-llm/octop-review) se você quer instaladores de desktop; [Multica](/pt/power-local-llm/multica-review) se gerencia principalmente agentes de programação.',
        ],
        note: 'O que esta página acrescenta: a diferença entre versão e main, os limites por plataforma e as necessidades dos modelos locais em um só lugar.',
      },
      overview: {
        id: 'what-is-octipus',
        title: 'O que é o Octipus?',
        content: [
          '**O Octipus é um programa de servidor com um app web por cima: você conversa com agentes, delega tarefas a agentes especializados ou executa pipelines em etapas que esperam aprovação.** Os projetos ficam em espaços de trabalho e espaços compartilhados, junto de documentos indexados, notas e tarefas.',
          'O código está no [GitHub](https://github.com/PatriceA/octipus). O backend da main é escrito em Rust e guarda os dados em PostgreSQL com a extensão pgvector.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Octipus é instalado a partir do repositório, por script ou Docker; não há instalador de baixar e abrir para o backend.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Formas de instalar',
            Detalhes: '[Guia de instalação](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md): script de um comando, compilação manual ou Docker',
          },
          {
            Item: 'Sistemas',
            Detalhes: 'Linux, macOS, WSL2 ou Docker',
          },
          {
            Item: 'Compilação nativa',
            Detalhes: 'Git 2.31+, Rust 1.96, ferramentas C/C++',
          },
          {
            Item: 'Com Docker',
            Detalhes: 'Git, Docker com Compose v2, OpenSSL',
          },
          {
            Item: 'Banco de dados',
            Detalhes: 'Incluído no Linux x86_64; macOS e Linux ARM exigem PostgreSQL com pgvector próprio, ou Docker',
          },
          {
            Item: 'Preço',
            Detalhes: 'Gratuito (MIT)',
          },
          {
            Item: 'Site',
            Detalhes: '[octipus.cc](https://octipus.cc)',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[GitHub](https://github.com/PatriceA/octipus)',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: 'Nenhuma página própria encontrada',
          },
        ],
        note: 'Versão conferida: [v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0), publicada em 2 de dezembro de 2026. O commit mais recente na main é de 25 de dezembro de 2026.',
      },
      features: {
        id: 'what-it-does',
        title: 'O que ele faz',
        content: [
          '**Os recursos abaixo são a descrição que o projeto faz da branch main.**',
        ],
        items: [
          '**Agentes e pipelines.** Delegação a agentes especializados e pipelines com aprovações e etapas paralelas.',
          '**Conhecimento.** Busca em documentos indexados, notas ligadas, tarefas e trabalho diário.',
          '**Ferramentas.** Arquivos, Git, shell, navegador, serviços externos, além de skills, papéis e conexões MCP (Model Context Protocol).',
          '**Canais.** Mensageiros como Telegram, Slack, Teams e WhatsApp, além de voz.',
          '**Revisão.** Visões por sessão de consumo, mudanças em arquivos e Git e atividade dos agentes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Para onde vão seus dados depende do modelo e dos serviços conectados.** O README diz que provedores e serviços conectados recebem os dados que você envia, e que modelos locais e remotos podem ser configurados juntos.',
          'Com o Ollama como único provedor, os pedidos ao modelo vão para o seu próprio servidor Ollama. Ferramentas como o navegador ou os mensageiros continuam acessando a rede; o projeto documenta uma [política de saída](https://github.com/PatriceA/octipus/blob/main/docs/EGRESS-POLICY.md) cuja aplicação depende da ferramenta e do sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações da documentação do projeto. A PromptQuorum não auditou o código nem inspecionou o tráfego de rede.',
          },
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
            App: '[Octop](/pt/power-local-llm/octop-review)',
            Plataformas: 'Mac, Windows, Linux, auto-hospedado',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Assistente auto-hospedado com instaladores de desktop e vários agentes por usuário',
          },
          {
            App: '[Multica](/pt/power-local-llm/multica-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / código disponível',
            'Principal diferença': 'Distribui e acompanha o trabalho de agentes de programação',
          },
          {
            App: '[Mission Control](/pt/power-local-llm/mission-control-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Painel que envia tarefas a ambientes de agentes e acompanha gastos',
          },
        ],
        note: 'Confira plataformas e condições atuais em cada projeto; nenhum foi testado contra o Octipus.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Como atualizar a partir da versão em Node.js?',
            a: 'Segundo a [seção de atualização](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md), o atualizador nativo importa o banco embutido para o PostgreSQL e mantém o diretório antigo como backup. Guarde também o arquivo .env, que tem a chave do cofre.',
          },
          {
            q: 'O app de desktop funciona sozinho?',
            a: 'Não. O cliente Tauri se conecta a um backend do Octipus rodando à parte, localmente ou em outra máquina.',
          },
          {
            q: 'Qual porta o app web usa?',
            a: 'O guia do repositório informa a porta 3005 na instalação nativa e 3017 com Docker.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Octipus oferece um amplo espaço de agentes com licença permissiva e caminho Ollama documentado. Está em alfa, é instalado de uma branch em movimento, e o guia do site está atrás do repositório. Serve para quem lida bem com servidores e erros de compilação; se você quer um pacote marcado e estável ou instalação nativa no Windows, espere ou escolha outra ferramenta.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README do Octipus](https://github.com/PatriceA/octipus) — recursos, licença, instalação; consultado em 25 de dezembro de 2026.',
          '[Guia de instalação](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) — requisitos e o que o instalador compila.',
          '[Versão v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) — publicada em 2 de dezembro de 2026.',
          '[Modelos locais pequenos](https://github.com/PatriceA/octipus/blob/main/docs/SMALL-MODELS.md) e [guia do Ollama](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) — requisitos de modelo.',
          '[Página de instalação do site](https://octipus.cc/docs/getting-started/installation/) — consultada em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Multica Review](/pt/power-local-llm/multica-review) — gerenciar agentes de programação em um só espaço.',
          '[Octop Review](/pt/power-local-llm/octop-review) — um assistente auto-hospedado com vários agentes por usuário.',
          '[Mission Control Review](/pt/power-local-llm/mission-control-review) — um painel para ambientes de agentes.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de IA local.',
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
    title: 'Octipus：導入されるのは最新版ではなくmain',
    seoTitle: 'Octipus：導入されるのは最新版ではなくmain',
    intro: '[Octipus](https://octipus.cc)は、Patrice Allegue氏と貢献者によるMITライセンスのセルフホスト型AIエージェント作業環境で、プロジェクトはアルファ版としています。Ollama経由のローカルモデルと外部プロバイダーを使えます。本記事は2026年12月25日に確認した公式サイトとリポジトリに基づきます。PromptQuorumはOctipusをインストールもテストもしていません。',
    metaDescription: 'OctipusはOllamaでローカルAIを使えるセルフホスト型エージェント環境です。インストーラーは最新のmainをビルドし、リリースv0.8.0は旧バックエンドです。',
    twitterDescription: 'Octipusを公式情報から整理。公開リリースとインストーラーで中身のバックエンドが違う理由と、ローカルモデルの条件を解説します。',
    audience: '自分のサーバーやLinux機で動かしたい人向け。何がインストールされ、ローカルモデルに何が必要で、データがどこへ行くかを知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Octipus レビュー',
    targetKeywords: [
      'octipus レビュー',
      'octipus aiエージェント',
      'octipus github',
      'octipus ollama',
      'octipus インストール',
      'セルフホスト aiエージェント',
      'octipus docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'x86_64',
      'ARM',
    ],
    leadAnswerBlock: '**Octipusは、AIエージェント、プロジェクト、文書をまとめて扱う無料のセルフホスト型作業環境です。** **インストールスクリプトは開発中の最新ブランチをビルドします。最新のタグ付きリリースv0.8.0に入っているのは旧Node.jsバックエンドで、実際に導入されるRustバックエンドではありません。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルモデルだけでOctipusは動きますか？',
        answer: '公式ドキュメントによると動きます。OllamaはAPIキーなしのプロバイダーとして使えます。テキストのチャットは1モデルで可能ですが、文書検索と長期記憶には埋め込みモデルも必要です。',
        bullets: [
          '[Ollamaガイド](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md)は、複数エージェントの作業では70億〜80億パラメータを実用上の下限としています。',
          '100億パラメータ未満のモデルには短いプロンプトと少ないツールが渡されます。',
          'Ollamaの既定コンテキストは4,096トークンなので、ガイドは自分で増やすよう勧めています。',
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
        label: 'Octipusをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Octipusとは？',
        anchor: 'what-is-octipus',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'what-it-does',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
            text: 'Octipusは、AIエージェントがプロジェクトや文書、ツールを扱うセルフホスト型のWebアプリ兼APIで、ローカルモデルも外部モデルも使えます。',
          },
          {
            type: 'plain-terms',
            text: '自分のPCやサーバーで動かし、使うモデルを選びます。外部モデルを選ぶと、入力内容はその事業者に送られます。',
          },
        ],
        items: [
          'バージョン：最新リリースはv0.8.0（2026年12月2日）。mainの最新コミットは2026年12月25日で、更新停止の警告は不要です。',
          '開発段階：プロジェクト自身がアルファ版と説明しています。',
          'ライセンスと価格：MITで無料。外部モデルの利用料は別途かかります。',
          'クライアント：ブラウザー、Tauri製デスクトップアプリ、ターミナルクライアント。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点の公式サイトとリポジトリに基づきます。PromptQuorumはOctipusを導入・実行・計測していません。日本語モデルでの応答品質も未確認です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Octipusをインストールする前に',
        content: '**タグ付きリリースと開発中のmainのどちらを使うかを先に決めてください。内部は別のプログラムです。**',
        items: [
          '公式サイトのトップページにない点：[インストールガイド](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)によると、1コマンドのインストーラーはmainを取得してビルドします。固定されたリリースのバイナリではなく、開発ブランチのソース導入だと説明されています。[v0.8.0のリリースノート](https://github.com/PatriceA/octipus/releases/tag/v0.8.0)は、これを最後のNode.jsバックエンドとしています。',
          '手順の食い違い：[公式サイトの導入ページ](https://octipus.cc/docs/getting-started/installation/)は確認時点でNode.jsとnpmを要求していましたが、リポジトリの文書はNode.js不要のRustバックエンドを説明しています。リポジトリに従ってください。',
          '既知の制限：バックエンドはWindowsでは直接動きません。WSL2かDockerを使います。同梱データベースはLinux x86_64向けのみです。',
          '注意点：エージェントはファイル、Git、シェル、ブラウザーを使えます。[セキュリティポリシー](https://github.com/PatriceA/octipus/blob/main/SECURITY.md)は、サンドボックスなしで信頼できない入力を扱う運用を推奨していません。',
          '代替候補：デスクトップ用インストーラーが欲しい場合は[Octop](/ja/power-local-llm/octop-review)、主にコーディングエージェントを管理するなら[Multica](/ja/power-local-llm/multica-review)。',
        ],
        note: 'このページの補足：リリースとmainの違い、対応環境の制限、ローカルモデルの条件をまとめています。',
      },
      overview: {
        id: 'what-is-octipus',
        title: 'Octipusとは？',
        content: [
          '**OctipusはWebアプリを備えたサーバープログラムです。エージェントと会話し、専門エージェントに作業を任せ、承認を挟む段階的なパイプラインを実行できます。** プロジェクトはワークスペースや共有スペースにまとめられ、索引化した文書、ノート、ToDoと並びます。',
          'コードは[GitHub](https://github.com/PatriceA/octipus)で公開されています。mainのバックエンドはRust製で、pgvector拡張を使うPostgreSQLにデータを保存します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Octipusはリポジトリからスクリプトまたは Docker で導入します。ダウンロードして開くだけのバックエンド用インストーラーはありません。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '導入方法',
            '内容': '[インストールガイド](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)：1コマンドのスクリプト、手動ビルド、Docker',
          },
          {
            '項目': '対応環境',
            '内容': 'Linux、macOS、WSL2、Docker',
          },
          {
            '項目': '直接ビルドに必要',
            '内容': 'Git 2.31以降、Rust 1.96、C/C++ツール',
          },
          {
            '項目': 'Dockerに必要',
            '内容': 'Git、Compose v2対応Docker、OpenSSL',
          },
          {
            '項目': 'データベース',
            '内容': 'Linux x86_64は同梱。macOSとARM版Linuxはpgvector付きPostgreSQLかDockerが必要',
          },
          {
            '項目': '価格',
            '内容': '無料（MIT）',
          },
          {
            '項目': '公式サイト',
            '内容': '[octipus.cc](https://octipus.cc)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHub](https://github.com/PatriceA/octipus)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '専用ページは見つかりません',
          },
        ],
        note: '確認したバージョン：[v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0)（2026年12月2日公開）。mainの最新コミットは2026年12月25日です。',
      },
      features: {
        id: 'what-it-does',
        title: 'できること',
        content: [
          '**以下はmainブランチについてのプロジェクト自身の説明です。**',
        ],
        items: [
          '**エージェントとパイプライン。** 専門エージェントへの委任と、承認や並列ステップを持つパイプライン。',
          '**ナレッジ。** 索引化した文書の検索、リンクされたノート、ToDo、日々の作業。',
          '**ツール。** ファイル、Git、シェル、ブラウザー、外部サービス、スキル、ロール、MCP（Model Context Protocol）接続。',
          '**チャネル。** Telegram、Slack、Teams、WhatsAppなどのメッセージ連携と音声。',
          '**確認。** セッションごとの使用量、ファイルとGitの変更、エージェントの動きを表示。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**データの送り先は、接続するモデルとサービスで決まります。** READMEは、接続したプロバイダーやサービスは送ったデータを受け取ると説明し、ローカルと外部のモデルは併用できます。',
          'プロバイダーがOllamaだけなら、モデルへの要求は自分のOllamaサーバーに届きます。ブラウザーやメッセージ連携などのツールは引き続きネットワークに接続します。[送信制御ポリシー](https://github.com/PatriceA/octipus/blob/main/docs/EGRESS-POLICY.md)もありますが、適用範囲はツールとサンドボックスによります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクトの文書の記述です。PromptQuorumはコードの監査も通信の確認もしていません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Octop](/ja/power-local-llm/octop-review)',
            '対応環境': 'Mac、Windows、Linux、セルフホスト',
            '価格・ライセンス': '無料・MIT',
            '主な違い': 'デスクトップ用インストーラーがあり、ユーザーごとに複数エージェントを持てる',
          },
          {
            'アプリ': '[Multica](/ja/power-local-llm/multica-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': 'フリーミアム・ソース公開型',
            '主な違い': 'コーディングエージェントの作業を割り当て追跡',
          },
          {
            'アプリ': '[Mission Control](/ja/power-local-llm/mission-control-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': '無料・MIT',
            '主な違い': 'エージェント実行環境へのタスク配分と費用追跡の画面',
          },
        ],
        note: '最新の対応環境と条件は各プロジェクトで確認してください。Octipusとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Node.js版からはどう移行しますか？',
            a: '[アップグレードの説明](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)によると、ネイティブの更新ツールが組み込みデータベースをPostgreSQLに取り込み、元のディレクトリをバックアップとして残します。保管庫の鍵を含む.envファイルも保存してください。',
          },
          {
            q: 'デスクトップアプリは単体で動きますか？',
            a: 'いいえ。Tauriクライアントは、同じPCか別のPCで動くOctipusバックエンドに接続します。',
          },
          {
            q: 'Webアプリのポート番号は？',
            a: 'リポジトリのガイドでは、直接導入が3005、Dockerが3017です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Octipusは寛容なライセンスの多機能なエージェント環境で、Ollamaを使う手順も文書化されています。ただしアルファ版で、更新され続けるブランチから導入し、サイトの手順はリポジトリより古くなっています。サーバー運用やビルドエラーに慣れた人向けです。安定したリリース版やWindowsへの直接導入を望むなら、待つか別のツールを選んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Octipusのリポジトリとコンセプト（README）](https://github.com/PatriceA/octipus) — 機能、ライセンス、導入方法。2026年12月25日確認。',
          '[インストールガイド](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) — 要件とビルドされる内容。',
          '[リリースv0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) — 2026年12月2日公開。',
          '[小型ローカルモデル](https://github.com/PatriceA/octipus/blob/main/docs/SMALL-MODELS.md)と[Ollamaガイド](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) — モデルの条件。',
          '[公式サイトの導入ページ](https://octipus.cc/docs/getting-started/installation/) — 2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Multica Review](/ja/power-local-llm/multica-review) — コーディングエージェントを一元管理。',
          '[Octop Review](/ja/power-local-llm/octop-review) — 複数エージェントを持てるセルフホスト型アシスタント。',
          '[Mission Control Review](/ja/power-local-llm/mission-control-review) — エージェント実行環境の管理画面。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Octipus：安装脚本构建的是 main 而非发布版',
    seoTitle: 'Octipus：安装脚本构建的是 main 而非发布版',
    intro: '[Octipus](https://octipus.cc) 是由 Patrice Allegue 及贡献者开发的自托管 AI 智能体工作区，采用 MIT 许可证，项目自称处于 alpha 阶段。它可以通过 Ollama 使用本地模型，也可以接入托管服务商。本文依据 2026年12月25日查阅的官网和代码仓库撰写；PromptQuorum 未安装或测试 Octipus。',
    metaDescription: 'Octipus 是支持 Ollama 本地模型的自托管 AI 智能体工作区。安装脚本编译当前 main 分支，而最新发布版 v0.8.0 仍是旧后端。安装前请先了解两者区别。',
    twitterDescription: 'Octipus 评测资料梳理：为什么最新发布版和安装脚本给你的是不同的后端，以及本地模型需要什么。',
    audience: '有自己的服务器或 Linux 电脑、想知道 Octipus 会装什么、本地模型有何要求、数据流向哪里的读者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Octipus 评测',
    targetKeywords: [
      'octipus 评测',
      'octipus 智能体',
      'octipus github',
      'octipus ollama',
      'octipus 安装',
      '自托管 AI 智能体',
      'octipus docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'x86_64',
      'ARM',
    ],
    leadAnswerBlock: '**Octipus 是一个免费的自托管工作区，用于管理 AI 智能体、项目和文档。** **它的安装脚本编译当前的开发分支：最新的标签版本 v0.8.0 包含的是旧的 Node.js 后端，而不是你将安装的 Rust 后端。**',
    quickAnswerTop: {
      zh: {
        question: '只用本地模型能运行 Octipus 吗？',
        answer: '根据项目文档可以：Ollama 可作为无需 API 密钥的服务商。文字对话用一个模型即可；文档检索和长期记忆还需要嵌入模型。',
        bullets: [
          '[Ollama 指南](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md)认为 70 亿到 80 亿参数的模型是多智能体工作的实际下限。',
          '参数少于 100 亿的模型会得到更短的提示词和更少的工具。',
          'Ollama 默认只分配 4096 个 token 的上下文，指南建议自行调高。',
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
        label: '安装 Octipus 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Octipus 是什么？',
        anchor: 'what-is-octipus',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能',
        anchor: 'what-it-does',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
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
            text: 'Octipus 是一个自托管的 Web 应用和 API，AI 智能体在其中处理你的项目、文档和工具，可使用本地或托管模型。',
          },
          {
            type: 'plain-terms',
            text: '你在自己的电脑或服务器上运行它并选择模型；如果选托管模型，你发送的内容会到达该服务商。',
          },
        ],
        items: [
          '版本：最新发布版 v0.8.0（2026年12月2日）；main 分支最新提交为2026年12月25日，因此无需停更警告。',
          '阶段：项目自称处于 alpha 阶段。',
          '许可与价格：MIT，免费；托管模型服务商另行收费。',
          '客户端：浏览器、Tauri 桌面应用和终端客户端。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的官网与仓库。PromptQuorum 未安装、运行或测量 Octipus。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Octipus 之前',
        content: '**请先决定要带标签的发布版还是持续变化的 main 分支，二者内部是不同的程序。**',
        items: [
          '官网首页未提及的一点：据[安装指南](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)，一键安装脚本会克隆并编译 main；文档称这是开发分支的源码安装，而非固定版本的二进制文件。[v0.8.0 发布说明](https://github.com/PatriceA/octipus/releases/tag/v0.8.0)称该版本是最后一个 Node.js 后端。',
          '说明不一致：查阅时[官网安装页](https://octipus.cc/docs/getting-started/installation/)仍要求 Node.js 和 npm，而仓库文档描述的是无需 Node.js 的 Rust 后端。请以仓库为准。',
          '已知限制：后端无法在 Windows 上原生运行，需用 WSL2 或 Docker。内置数据库仅为 Linux x86_64 编译。',
          '注意：智能体可以使用文件、Git、命令行和浏览器，[安全政策](https://github.com/PatriceA/octipus/blob/main/SECURITY.md)不建议在没有沙箱的情况下处理不可信输入。',
          '替代方案：想要桌面安装包可看 [Octop](/zh/power-local-llm/octop-review)；主要管理编程智能体可看 [Multica](/zh/power-local-llm/multica-review)。',
        ],
        note: '本页补充：发布版与 main 的差别、平台限制和本地模型要求汇总在一处。',
      },
      overview: {
        id: 'what-is-octipus',
        title: 'Octipus 是什么？',
        content: [
          '**Octipus 是带 Web 界面的服务器程序：你可以与智能体对话、把任务交给专门的智能体，或运行需要审批的分阶段流水线。** 项目放在工作区和共享空间中，旁边是已索引的文档、笔记和待办。',
          '代码托管在 [GitHub](https://github.com/PatriceA/octipus)。main 分支的后端用 Rust 编写，数据存放在带 pgvector 扩展的 PostgreSQL 中。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Octipus 需从代码仓库安装，用脚本或 Docker；后端没有下载即用的安装包。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '安装方式',
            '说明': '[安装指南](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)：一键脚本、手动编译或 Docker',
          },
          {
            '项目': '系统',
            '说明': 'Linux、macOS、WSL2 或 Docker',
          },
          {
            '项目': '原生编译需要',
            '说明': 'Git 2.31+、Rust 1.96、C/C++ 工具链',
          },
          {
            '项目': 'Docker 需要',
            '说明': 'Git、带 Compose v2 的 Docker、OpenSSL',
          },
          {
            '项目': '数据库',
            '说明': 'Linux x86_64 内置；macOS 和 ARM Linux 需自备带 pgvector 的 PostgreSQL，或用 Docker',
          },
          {
            '项目': '价格',
            '说明': '免费（MIT）',
          },
          {
            '项目': '官网',
            '说明': '[octipus.cc](https://octipus.cc)',
          },
          {
            '项目': '源代码',
            '说明': '[GitHub](https://github.com/PatriceA/octipus)',
          },
          {
            '项目': '隐私政策',
            '说明': '未找到单独页面',
          },
        ],
        note: '核对版本：[v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0)，2026年12月2日发布。main 分支最新提交日期为 2026年12月25日。',
      },
      features: {
        id: 'what-it-does',
        title: '功能',
        content: [
          '**以下是项目对 main 分支的自述功能。**',
        ],
        items: [
          '**智能体与流水线。** 委派给专门智能体，以及带审批和并行步骤的流水线。',
          '**知识。** 检索已索引文档、关联笔记、待办和日常工作。',
          '**工具。** 文件、Git、命令行、浏览器、外部服务，以及技能、角色和 MCP（Model Context Protocol）连接。',
          '**渠道。** Telegram、Slack、Teams、WhatsApp 等消息渠道和语音。',
          '**回顾。** 按会话查看用量、文件与 Git 改动以及智能体活动。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**数据去向取决于你连接的模型和服务。** README 称，已连接的服务商和服务会收到你发给它们的数据，本地与远程模型可以同时配置。',
          '如果 Ollama 是唯一服务商，模型请求会发到你自己的 Ollama 服务器。浏览器、消息渠道等工具仍会访问网络；项目记录了一项[出站策略](https://github.com/PatriceA/octipus/blob/main/docs/EGRESS-POLICY.md)，其执行效果取决于工具和沙箱。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目文档的说法。PromptQuorum 未审计代码，也未检查网络流量。',
          },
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
            '应用': '[Octop](/zh/power-local-llm/octop-review)',
            '平台': 'Mac、Windows、Linux、自托管',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '有桌面安装包、每位用户可有多个智能体的自托管助手',
          },
          {
            '应用': '[Multica](/zh/power-local-llm/multica-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费增值 / 源码可见',
            '主要区别': '分配并跟踪编程智能体的工作',
          },
          {
            '应用': '[Mission Control](/zh/power-local-llm/mission-control-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '向智能体运行环境派发任务并跟踪花费的面板',
          },
        ],
        note: '请到各项目查看当前平台和条款；均未与 Octipus 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '如何从 Node.js 版本升级？',
            a: '据[升级说明](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)，原生更新程序会把内嵌数据库导入 PostgreSQL，并保留原数据目录作为备份。也请备份 .env 文件，其中含有保险库密钥。',
          },
          {
            q: '桌面应用能独立运行吗？',
            a: '不能。Tauri 客户端需要连接单独运行的 Octipus 后端，本机或另一台机器均可。',
          },
          {
            q: 'Web 应用用哪个端口？',
            a: '仓库指南给出：原生安装为 3005，Docker 为 3017。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Octipus 以宽松许可证提供功能丰富的智能体工作区，并有文档化的 Ollama 路线。它仍是 alpha，从持续变化的分支安装，官网指南落后于仓库。适合熟悉服务器、能看懂编译错误的用户；如果想要稳定的标签版本或原生 Windows 安装，请再等等或换别的工具。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Octipus 仓库与 README](https://github.com/PatriceA/octipus) — 功能、许可证、安装方式；2026年12月25日查阅。',
          '[安装指南](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) — 系统要求及安装脚本编译的内容。',
          '[v0.8.0 版本](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) — 2026年12月2日发布。',
          '[小型本地模型](https://github.com/PatriceA/octipus/blob/main/docs/SMALL-MODELS.md)与[Ollama 指南](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) — 模型要求。',
          '[官网安装页](https://octipus.cc/docs/getting-started/installation/) — 2026年12月25日查阅。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Multica Review](/zh/power-local-llm/multica-review) — 在一处管理编程智能体。',
          '[Octop Review](/zh/power-local-llm/octop-review) — 每位用户可有多个智能体的自托管助手。',
          '[Mission Control Review](/zh/power-local-llm/mission-control-review) — 智能体运行环境的管理面板。',
          '[本地 AI 软件目录](/zh/directory) — 完整的本地 AI 工具清单。',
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
    title: 'Octipus: المثبّت يبني فرع main لا إصدارًا منشورًا',
    seoTitle: 'Octipus: المثبّت يبني فرع main لا إصدارًا منشورًا',
    intro: '[Octipus](https://octipus.cc) مساحة عمل ذاتية الاستضافة لوكلاء الذكاء الاصطناعي برخصة MIT من Patrice Allegue والمساهمين، ويصفها المشروع بأنها في مرحلة alpha. يمكنها استخدام نماذج محلية عبر Ollama أو مزوّدين مستضافين. يعتمد هذا المقال على الموقع والمستودع كما قرأناهما في 25 ديسمبر 2026، ولم تثبّت PromptQuorum برنامج Octipus ولم تختبره.',
    metaDescription: 'Octipus مساحة عمل ذاتية الاستضافة لوكلاء الذكاء الاصطناعي مع دعم Ollama. المثبّت يبني فرع main، أما الإصدار v0.8.0 فيضم الواجهة الخلفية القديمة.',
    twitterDescription: 'Octipus: لماذا يمنحك آخر إصدار منشور والمثبّت واجهتين خلفيتين مختلفتين، وما الذي تحتاجه النماذج المحلية.',
    audience: 'من يملك خادمًا أو جهاز Linux ويريد معرفة ما يثبّته Octipus وما تتطلبه النماذج المحلية وأين تذهب البيانات.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Octipus',
    targetKeywords: [
      'مراجعة octipus',
      'وكيل ذكاء اصطناعي octipus',
      'octipus github',
      'octipus ollama',
      'تثبيت octipus',
      'وكيل ذاتي الاستضافة',
      'octipus docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'x86_64',
      'ARM',
    ],
    leadAnswerBlock: '**Octipus مساحة عمل مجانية ذاتية الاستضافة لوكلاء الذكاء الاصطناعي والمشاريع والمستندات.** **سكربت التثبيت يبني فرع التطوير الحالي: آخر إصدار موسوم v0.8.0 يحتوي على الواجهة الخلفية القديمة بلغة Node.js، لا واجهة Rust التي ستثبّتها.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Octipus بنموذج محلي فقط؟',
        answer: 'نعم بحسب وثائق المشروع: يعمل Ollama مزوّدًا دون مفتاح API. تكفي الدردشة النصية بنموذج واحد، أما البحث في المستندات والذاكرة طويلة المدى فتحتاج إلى نموذج تضمين أيضًا.',
        bullets: [
          'يعدّ [دليل Ollama](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) نموذجًا بسبعة إلى ثمانية مليارات معامل الحد العملي الأدنى للعمل بعدة وكلاء.',
          'النماذج الأقل من 10 مليارات معامل تتلقى موجّهات أقصر وأدوات أقل.',
          'يخصّص Ollama سياقًا من 4096 رمزًا افتراضيًا، ويطلب الدليل رفعه يدويًا.',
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
        label: 'قبل تثبيت Octipus',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Octipus؟',
        anchor: 'what-is-octipus',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'what-it-does',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'Octipus تطبيق ويب ذاتي الاستضافة مع واجهة API يعمل فيه وكلاء الذكاء الاصطناعي على مشاريعك ومستنداتك وأدواتك بنماذج محلية أو مستضافة.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله على جهازك أو خادمك وتختار النموذج؛ وإذا اخترت نموذجًا مستضافًا وصل ما ترسله إلى ذلك المزوّد.',
          },
        ],
        items: [
          'الإصدار: آخر إصدار منشور v0.8.0 (2 ديسمبر 2026)، وآخر إيداع في main بتاريخ 25 ديسمبر 2026، فلا يلزم تحذير من مشروع متوقف.',
          'المرحلة: يصف المشروع نفسه بأنه alpha.',
          'الترخيص والسعر: MIT ومجاني، ومزوّدو النماذج المستضافة يحاسبون على حدة.',
          'العملاء: المتصفح وتطبيق سطح مكتب Tauri وعميل طرفية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى الموقع والمستودع كما قُرئا في 25 ديسمبر 2026. لم تثبّت PromptQuorum برنامج Octipus ولم تشغّله أو تقسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Octipus',
        content: '**قرّر أولًا هل تريد الإصدار الموسوم أم فرع main المتغيّر، فهما برنامجان مختلفان من الداخل.**',
        items: [
          'ما لا تذكره الصفحة الرئيسية للموقع: بحسب [دليل التثبيت](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)، ينسخ المثبّت ذو الأمر الواحد فرع main ويبنيه، ويصف ذلك بأنه تثبيت من الشيفرة لفرع التطوير لا ملفًا ثنائيًا لإصدار ثابت. و[ملاحظات v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) تصفه بأنه آخر واجهة خلفية بلغة Node.js.',
          'تعليمات غير متطابقة: كانت [صفحة التثبيت في الموقع](https://octipus.cc/docs/getting-started/installation/) تطلب Node.js وnpm عند قراءتها، بينما تصف وثائق المستودع واجهة Rust لا تحتاج إلى Node.js. اتبع المستودع.',
          'قيد معروف: لا تعمل الواجهة الخلفية مباشرة على Windows؛ استخدم WSL2 أو Docker. وقاعدة البيانات المرفقة مبنية لـ Linux x86_64 فقط.',
          'احذر: يمكن للوكلاء استخدام الملفات وGit وسطر الأوامر والمتصفح، و[سياسة الأمان](https://github.com/PatriceA/octipus/blob/main/SECURITY.md) لا توصي بتشغيله على مدخلات غير موثوقة دون عزل (sandbox).',
          'البدائل: [Octop](/ar/power-local-llm/octop-review) إذا أردت مثبّتات لسطح المكتب، و[Multica](/ar/power-local-llm/multica-review) إذا كنت تدير وكلاء البرمجة أساسًا.',
        ],
        note: 'ما تضيفه هذه الصفحة: الفرق بين الإصدار وفرع main وقيود المنصات ومتطلبات النماذج المحلية في مكان واحد.',
      },
      overview: {
        id: 'what-is-octipus',
        title: 'ما هو Octipus؟',
        content: [
          '**Octipus برنامج خادم فوقه تطبيق ويب: تتحدث مع الوكلاء أو توكل المهام إلى وكلاء متخصصين أو تشغّل مسارات مرحلية تنتظر موافقتك.** توجد المشاريع في مساحات عمل ومساحات مشتركة إلى جانب المستندات المفهرسة والملاحظات وقوائم المهام.',
          'الشيفرة منشورة على [GitHub](https://github.com/PatriceA/octipus). الواجهة الخلفية في main مكتوبة بلغة Rust وتخزّن بياناتها في PostgreSQL مع امتداد pgvector.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُثبَّت Octipus من مستودعه بسكربت أو عبر Docker، ولا يوجد مثبّت جاهز للتنزيل والفتح للواجهة الخلفية.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'طرق التثبيت',
            'التفاصيل': '[دليل التثبيت](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md): سكربت بأمر واحد أو بناء يدوي أو Docker',
          },
          {
            'البند': 'الأنظمة',
            'التفاصيل': 'Linux أو macOS أو WSL2 أو Docker',
          },
          {
            'البند': 'البناء المباشر يتطلب',
            'التفاصيل': 'Git 2.31+ وRust 1.96 وأدوات C/C++',
          },
          {
            'البند': 'Docker يتطلب',
            'التفاصيل': 'Git وDocker مع Compose v2 وOpenSSL',
          },
          {
            'البند': 'قاعدة البيانات',
            'التفاصيل': 'مرفقة على Linux x86_64؛ أما macOS وLinux على ARM فيحتاجان PostgreSQL مع pgvector أو Docker',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني (MIT)',
          },
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[octipus.cc](https://octipus.cc)',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'التفاصيل': '[GitHub](https://github.com/PatriceA/octipus)',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': 'لم نجد صفحة مستقلة',
          },
        ],
        note: 'الإصدار المفحوص: [v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0)، نُشر في 2 ديسمبر 2026. أحدث إيداع في main بتاريخ 25 ديسمبر 2026.',
      },
      features: {
        id: 'what-it-does',
        title: 'ماذا يفعل',
        content: [
          '**الميزات التالية هي وصف المشروع نفسه لفرع main.**',
        ],
        items: [
          '**الوكلاء والمسارات.** تفويض إلى وكلاء متخصصين ومسارات بموافقات وخطوات متوازية.',
          '**المعرفة.** بحث في المستندات المفهرسة وملاحظات مترابطة ومهام وعمل يومي.',
          '**الأدوات.** الملفات وGit وسطر الأوامر والمتصفح والخدمات الخارجية، مع المهارات والأدوار واتصالات MCP (Model Context Protocol).',
          '**القنوات.** قنوات المراسلة مثل Telegram وSlack وTeams وWhatsApp إضافة إلى الصوت.',
          '**المراجعة.** عرض لكل جلسة للاستهلاك وتغييرات الملفات وGit ونشاط الوكلاء.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وجهة بياناتك تعتمد على النموذج والخدمات التي تربطها.** يقول ملف README إن المزوّدين والخدمات المتصلة تتلقى البيانات التي ترسلها إليها، ويمكن إعداد نماذج محلية وبعيدة معًا.',
          'إذا كان Ollama المزوّد الوحيد، ذهبت طلبات النموذج إلى خادم Ollama الخاص بك. أما أدوات مثل المتصفح وقنوات المراسلة فتظل تصل إلى الشبكة؛ ويوثّق المشروع [سياسة للاتصالات الخارجة](https://github.com/PatriceA/octipus/blob/main/docs/EGRESS-POLICY.md) يعتمد تطبيقها على الأداة والعزل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال وردت في وثائق المشروع. لم تدقّق PromptQuorum الشيفرة ولم تفحص حركة الشبكة.',
          },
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
            'التطبيق': '[Octop](/ar/power-local-llm/octop-review)',
            'المنصات': 'Mac وWindows وLinux واستضافة ذاتية',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'مساعد ذاتي الاستضافة بمثبّتات سطح مكتب وعدة وكلاء لكل مستخدم',
          },
          {
            'التطبيق': '[Multica](/ar/power-local-llm/multica-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'Freemium / مصدر متاح',
            'الفرق الرئيسي': 'يوزّع عمل وكلاء البرمجة ويتتبعه',
          },
          {
            'التطبيق': '[Mission Control](/ar/power-local-llm/mission-control-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'لوحة ترسل المهام إلى بيئات الوكلاء وتتتبع الإنفاق',
          },
        ],
        note: 'تحقق من المنصات والشروط الحالية لدى كل مشروع؛ لم يُختبر أي منها في مقارنة مع Octipus.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كيف أنتقل من نسخة Node.js؟',
            a: 'بحسب [قسم الترقية](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)، يستورد المحدّث الأصلي قاعدة البيانات المدمجة إلى PostgreSQL ويبقي مجلد البيانات القديم نسخة احتياطية. انسخ ملف .env أيضًا لأنه يحوي مفتاح الخزنة.',
          },
          {
            q: 'هل يعمل تطبيق سطح المكتب وحده؟',
            a: 'لا. يتصل عميل Tauri بواجهة خلفية لـ Octipus تعمل على حدة، على الجهاز نفسه أو على جهاز آخر.',
          },
          {
            q: 'ما المنفذ الذي يستخدمه تطبيق الويب؟',
            a: 'يذكر دليل المستودع المنفذ 3005 للتثبيت المباشر و3017 مع Docker.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يقدّم Octipus مساحة وكلاء واسعة برخصة متساهلة ومسارًا موثقًا عبر Ollama. لكنه في مرحلة alpha ويُثبَّت من فرع متغيّر، ودليل الموقع متأخر عن المستودع. يناسب من يتقن إدارة الخوادم وقراءة أخطاء البناء؛ أما من يريد حزمة مستقرة موسومة أو تثبيتًا مباشرًا على Windows فلينتظر أو يختر أداة أخرى.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع Octipus وملف README](https://github.com/PatriceA/octipus) — الميزات والترخيص وطرق التثبيت؛ قُرئ في 25 ديسمبر 2026.',
          '[دليل التثبيت](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) — المتطلبات وما يبنيه المثبّت.',
          '[الإصدار v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) — نُشر في 2 ديسمبر 2026.',
          '[النماذج المحلية الصغيرة](https://github.com/PatriceA/octipus/blob/main/docs/SMALL-MODELS.md) و[دليل Ollama](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) — متطلبات النماذج.',
          '[صفحة التثبيت في الموقع](https://octipus.cc/docs/getting-started/installation/) — قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Multica Review](/ar/power-local-llm/multica-review) — إدارة وكلاء البرمجة من مساحة واحدة.',
          '[Octop Review](/ar/power-local-llm/octop-review) — مساعد ذاتي الاستضافة بعدة وكلاء لكل مستخدم.',
          '[Mission Control Review](/ar/power-local-llm/mission-control-review) — لوحة لبيئات الوكلاء.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Octipus: 설치 스크립트는 릴리스가 아닌 main을 빌드합니다',
    seoTitle: 'Octipus: 설치 스크립트는 릴리스가 아닌 main을 빌드합니다',
    intro: '[Octipus](https://octipus.cc)는 Patrice Allegue와 기여자들이 만든 MIT 라이선스의 셀프 호스팅 AI 에이전트 작업 공간이며, 프로젝트는 알파 단계라고 밝힙니다. Ollama를 통한 로컬 모델이나 호스팅 제공업체를 사용할 수 있습니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트와 저장소를 바탕으로 했으며, PromptQuorum은 Octipus를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Octipus는 Ollama 로컬 모델을 지원하는 셀프 호스팅 AI 에이전트 작업 공간입니다. 설치 스크립트는 최신 main 분기를 빌드하며 v0.8.0은 이전 백엔드입니다.',
    twitterDescription: 'Octipus 정리: 공개 릴리스와 설치 스크립트가 서로 다른 백엔드를 주는 이유와 로컬 모델 조건을 설명합니다.',
    audience: '서버나 Linux 컴퓨터를 직접 운영하며 Octipus가 무엇을 설치하고 로컬 모델에 무엇이 필요한지, 데이터가 어디로 가는지 알고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Octipus 리뷰',
    targetKeywords: [
      'octipus 리뷰',
      'octipus ai 에이전트',
      'octipus github',
      'octipus ollama',
      'octipus 설치',
      '셀프 호스팅 ai 에이전트',
      'octipus docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'x86_64',
      'ARM',
    ],
    leadAnswerBlock: '**Octipus는 AI 에이전트와 프로젝트, 문서를 다루는 무료 셀프 호스팅 작업 공간입니다.** **설치 스크립트는 현재 개발 분기를 컴파일합니다. 최신 태그 릴리스 v0.8.0에는 실제로 설치되는 Rust 백엔드가 아니라 이전 Node.js 백엔드가 들어 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: '로컬 모델만으로 Octipus를 쓸 수 있습니까?',
        answer: '프로젝트 문서에 따르면 가능합니다. Ollama는 API 키 없이 제공업체로 동작합니다. 텍스트 대화는 모델 하나로 되지만 문서 검색과 장기 기억에는 임베딩 모델도 필요합니다.',
        bullets: [
          '[Ollama 안내서](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md)는 여러 에이전트 작업의 실질적 하한으로 70억~80억 파라미터 모델을 제시합니다.',
          '100억 파라미터 미만 모델에는 더 짧은 프롬프트와 더 적은 도구가 제공됩니다.',
          'Ollama의 기본 컨텍스트는 4,096토큰이므로 안내서는 직접 늘리라고 합니다.',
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
        label: 'Octipus 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Octipus란?',
        anchor: 'what-is-octipus',
      },
      {
        label: '설치 및 입수',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'what-it-does',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'Octipus는 AI 에이전트가 프로젝트, 문서, 도구를 다루는 셀프 호스팅 웹 앱이자 API이며 로컬 모델과 호스팅 모델을 모두 씁니다.',
          },
          {
            type: 'plain-terms',
            text: '자신의 컴퓨터나 서버에서 실행하고 모델을 고릅니다. 호스팅 모델을 고르면 보낸 내용이 해당 업체에 전달됩니다.',
          },
        ],
        items: [
          '버전: 최신 릴리스는 v0.8.0(2026년 12월 2일)이고 main의 최신 커밋은 2026년 12월 25일이어서 업데이트 중단 경고는 없습니다.',
          '단계: 프로젝트 스스로 알파라고 설명합니다.',
          '라이선스와 가격: MIT, 무료. 호스팅 모델 업체는 별도로 요금을 부과합니다.',
          '클라이언트: 브라우저, Tauri 데스크톱 앱, 터미널 클라이언트.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 사이트와 저장소 기준입니다. PromptQuorum은 Octipus를 설치, 실행, 측정하지 않았으며 한국어 응답 품질도 확인하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Octipus 설치 전에 확인할 점',
        content: '**태그 릴리스를 쓸지, 계속 바뀌는 main 분기를 쓸지 먼저 정하십시오. 내부는 서로 다른 프로그램입니다.**',
        items: [
          '공식 사이트 첫 화면에 없는 점: [설치 안내서](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)에 따르면 한 줄 설치 스크립트는 main을 복제해 빌드하며, 고정된 릴리스 바이너리가 아니라 개발 분기의 소스 설치라고 설명합니다. [v0.8.0 릴리스 노트](https://github.com/PatriceA/octipus/releases/tag/v0.8.0)는 이 버전을 마지막 Node.js 백엔드라고 합니다.',
          '안내 불일치: 확인 시점에 [공식 사이트 설치 페이지](https://octipus.cc/docs/getting-started/installation/)는 여전히 Node.js와 npm을 요구했지만, 저장소 문서는 Node.js가 필요 없는 Rust 백엔드를 설명합니다. 저장소를 따르십시오.',
          '알려진 제한: 백엔드는 Windows에서 직접 실행되지 않으므로 WSL2나 Docker를 써야 합니다. 내장 데이터베이스는 Linux x86_64용만 빌드됩니다.',
          '주의: 에이전트는 파일, Git, 셸, 브라우저를 사용할 수 있으며 [보안 정책](https://github.com/PatriceA/octipus/blob/main/SECURITY.md)은 샌드박스 없이 신뢰할 수 없는 입력을 처리하는 것을 권장하지 않습니다.',
          '대안: 데스크톱 설치 파일이 필요하면 [Octop](/ko/power-local-llm/octop-review), 주로 코딩 에이전트를 관리한다면 [Multica](/ko/power-local-llm/multica-review)를 살펴보십시오.',
        ],
        note: '이 페이지가 더하는 것: 릴리스와 main의 차이, 플랫폼 제한, 로컬 모델 조건을 한곳에 정리했습니다.',
      },
      overview: {
        id: 'what-is-octipus',
        title: 'Octipus란?',
        content: [
          '**Octipus는 웹 앱을 갖춘 서버 프로그램입니다. 에이전트와 대화하고, 전문 에이전트에게 작업을 맡기거나, 승인을 거치는 단계별 파이프라인을 실행합니다.** 프로젝트는 작업 공간과 공유 공간에 모이며 색인된 문서, 노트, 할 일과 함께 관리됩니다.',
          '코드는 [GitHub](https://github.com/PatriceA/octipus)에 있습니다. main의 백엔드는 Rust로 작성되었고 pgvector 확장을 쓰는 PostgreSQL에 데이터를 저장합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 및 입수',
        content: [
          '**Octipus는 저장소에서 스크립트나 Docker로 설치합니다. 백엔드를 내려받아 바로 여는 설치 파일은 없습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '설치 방법',
            '내용': '[설치 안내서](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md): 한 줄 스크립트, 수동 빌드 또는 Docker',
          },
          {
            '항목': '운영 체제',
            '내용': 'Linux, macOS, WSL2 또는 Docker',
          },
          {
            '항목': '직접 빌드 요구 사항',
            '내용': 'Git 2.31 이상, Rust 1.96, C/C++ 도구',
          },
          {
            '항목': 'Docker 요구 사항',
            '내용': 'Git, Compose v2 포함 Docker, OpenSSL',
          },
          {
            '항목': '데이터베이스',
            '내용': 'Linux x86_64는 내장. macOS와 ARM Linux는 pgvector가 있는 PostgreSQL 또는 Docker 필요',
          },
          {
            '항목': '가격',
            '내용': '무료(MIT)',
          },
          {
            '항목': '공식 사이트',
            '내용': '[octipus.cc](https://octipus.cc)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub](https://github.com/PatriceA/octipus)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '별도 페이지를 찾지 못함',
          },
        ],
        note: '확인한 버전: [v0.8.0](https://github.com/PatriceA/octipus/releases/tag/v0.8.0), 2026년 12월 2일 공개. main의 최신 커밋 날짜는 2026년 12월 25일입니다.',
      },
      features: {
        id: 'what-it-does',
        title: '주요 기능',
        content: [
          '**아래 기능은 프로젝트가 main 분기에 대해 직접 설명한 내용입니다.**',
        ],
        items: [
          '**에이전트와 파이프라인.** 전문 에이전트에게 위임하고, 승인과 병렬 단계가 있는 파이프라인을 실행합니다.',
          '**지식.** 색인된 문서 검색, 연결된 노트, 할 일, 일일 업무를 다룹니다.',
          '**도구.** 파일, Git, 셸, 브라우저, 외부 서비스와 스킬, 역할, MCP(Model Context Protocol) 연결을 지원합니다.',
          '**채널.** Telegram, Slack, Teams, WhatsApp 같은 메시지 채널과 음성을 지원합니다.',
          '**검토.** 세션별 사용량, 파일과 Git 변경, 에이전트 활동을 확인합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**데이터가 어디로 가는지는 연결한 모델과 서비스에 달려 있습니다.** README에 따르면 연결된 업체와 서비스는 보낸 데이터를 받으며, 로컬 모델과 원격 모델을 함께 설정할 수 있습니다.',
          'Ollama만 제공업체로 두면 모델 요청은 자신의 Ollama 서버로 갑니다. 브라우저나 메시지 채널 같은 도구는 여전히 네트워크에 접속합니다. 프로젝트는 [외부 통신 정책](https://github.com/PatriceA/octipus/blob/main/docs/EGRESS-POLICY.md)을 문서화했으며 적용 범위는 도구와 샌드박스에 따라 다릅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 문서의 설명입니다. PromptQuorum은 코드를 감사하거나 네트워크 트래픽을 확인하지 않았습니다.',
          },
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
            '앱': '[Octop](/ko/power-local-llm/octop-review)',
            '플랫폼': 'Mac, Windows, Linux, 셀프 호스팅',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '데스크톱 설치 파일이 있고 사용자별로 여러 에이전트를 두는 셀프 호스팅 도우미',
          },
          {
            '앱': '[Multica](/ko/power-local-llm/multica-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / 소스 공개형',
            '주요 차이': '코딩 에이전트 작업을 배정하고 추적',
          },
          {
            '앱': '[Mission Control](/ko/power-local-llm/mission-control-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '에이전트 실행 환경에 작업을 보내고 비용을 추적하는 대시보드',
          },
        ],
        note: '최신 지원 플랫폼과 조건은 각 프로젝트에서 확인하십시오. Octipus와 비교 시험한 제품은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Node.js 버전에서 어떻게 옮깁니까?',
            a: '[업그레이드 안내](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md)에 따르면 네이티브 업데이터가 내장 데이터베이스를 PostgreSQL로 가져오고 기존 데이터 폴더를 백업으로 남깁니다. 보관소 키가 담긴 .env 파일도 백업하십시오.',
          },
          {
            q: '데스크톱 앱만으로 실행됩니까?',
            a: '아닙니다. Tauri 클라이언트는 같은 컴퓨터나 다른 컴퓨터에서 따로 실행 중인 Octipus 백엔드에 접속합니다.',
          },
          {
            q: '웹 앱은 어떤 포트를 씁니까?',
            a: '저장소 안내서는 직접 설치는 3005, Docker는 3017 포트를 제시합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Octipus는 관대한 라이선스로 폭넓은 에이전트 작업 공간을 제공하고 Ollama 경로도 문서화되어 있습니다. 다만 알파 단계이며 계속 바뀌는 분기에서 설치하고, 사이트 안내가 저장소보다 뒤처져 있습니다. 서버 운영과 빌드 오류 해석에 익숙한 사용자에게 맞습니다. 안정적인 태그 릴리스나 Windows 직접 설치를 원하면 기다리거나 다른 도구를 고르십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Octipus 저장소와 README](https://github.com/PatriceA/octipus) — 기능, 라이선스, 설치 방법. 2026년 12월 25일 확인.',
          '[설치 안내서](https://github.com/PatriceA/octipus/blob/main/docs/INSTALLATION.md) — 요구 사항과 설치 스크립트가 빌드하는 내용.',
          '[v0.8.0 릴리스](https://github.com/PatriceA/octipus/releases/tag/v0.8.0) — 2026년 12월 2일 공개.',
          '[소형 로컬 모델](https://github.com/PatriceA/octipus/blob/main/docs/SMALL-MODELS.md)과 [Ollama 안내서](https://github.com/PatriceA/octipus/blob/main/docs/OLLAMA.md) — 모델 조건.',
          '[공식 사이트 설치 페이지](https://octipus.cc/docs/getting-started/installation/) — 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Multica Review](/ko/power-local-llm/multica-review) — 코딩 에이전트를 한곳에서 관리합니다.',
          '[Octop Review](/ko/power-local-llm/octop-review) — 사용자별로 여러 에이전트를 두는 셀프 호스팅 도우미입니다.',
          '[Mission Control Review](/ko/power-local-llm/mission-control-review) — 에이전트 실행 환경 대시보드입니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
