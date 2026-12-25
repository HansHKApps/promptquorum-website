// Memmy Agent Review: shared memory and desktop agent (MemTensor)
// Slug: memmy-agent-review
// Companion to: longmemory-review, letta-review, locul-review, rowboat-review
// Sources (read 2026-12-25, no hands-on testing): memmy.bot, memmy.bot/privacy(/en), memmy.bot/terms(/en), GitHub MemTensor/memmy-agent
// (README, LICENSE, releases, docs, provider registry, issues 463 and 1112). Latest release v1.3.1 (2026-12-24). HQ: Memory Tensor (Shanghai), terms 15.2.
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
    originalSource: 'https://memmy.bot/',
    nugget: {
      angle: 'account mode may store your prompts',
      fact: 'The privacy notice says that with a registered account, model requests go through the maker’s proxy and it may store the request and response content; with your own API key, requests go directly to the provider you configure.',
      sourceUrl: 'https://memmy.bot/privacy/en/',
      readDate: '2026-12-25',
    },
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/memmy-agent-review-hero-en.webp',
    title: 'Memmy Agent Review: Account Mode May Store Your Prompts',
    seoTitle: 'Memmy Agent Review: Account Mode May Store Your Prompts',
    intro: 'Memmy is a free, MIT-licensed desktop agent from [MemTensor](https://memmy.bot/) that builds a shared memory from your chats with Claude Code, Codex, Cursor and other tools. This review is based on the website, GitHub repository, documentation, privacy notice and terms, read on 25 December 2026; PromptQuorum has not installed or tested Memmy.',
    metaDescription: 'Memmy Agent keeps shared AI memory on your computer, but account mode routes prompts through the maker. Setup, data flow, platforms and open issues.',
    twitterDescription: 'Memmy Agent builds a shared memory for your AI tools. Account mode and own-key mode handle your data differently. What to check first.',
    audience: 'People who switch between several AI tools, want them to share memory and need to know where that memory and their prompts go.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Memmy Agent review',
    targetKeywords: [
      'memmy agent review',
      'memmy',
      'memmy memory agent',
      'shared memory for claude code and codex',
      'memtensor memmy',
      'local memory hub ai agents',
      'memmy privacy',
    ],
    current_models_mentioned: ['DeepSeek', 'Claude', 'GPT'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**Memmy Agent collects what your AI tools already discussed into one memory that sits on your computer by default.** **The choice on the first screen matters: a Memmy account and your own API key send your prompts down different paths.**',
    quickAnswerTop: {
      en: {
        question: 'Is Memmy Agent local?',
        answer: 'The memory database is stored locally by default. The model calls depend on your setup: with your own key they go to your provider, with a Memmy account they pass through the maker’s proxy ([privacy notice](https://memmy.bot/privacy/en/)).',
        bullets: [
          'Desktop installers for Apple Silicon Macs and 64-bit Windows.',
          'Free to install; a new account is offered 1,000 credits a month.',
          'An account is optional if you bring a model key or endpoint.',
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
        label: 'Before You Install Memmy Agent',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Memmy Agent?',
        anchor: 'what-is-memmy',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'What the Sources Confirm',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'Limits and Open Points',
        anchor: 'limits',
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
            text: 'Memmy Agent is a desktop AI agent and memory service that imports chat histories from other AI tools and lets them share what it learned.',
          },
          {
            type: 'plain-terms',
            text: 'Instead of explaining your project again in each new AI tool, you let Memmy read past chats and hand the relevant background to the next one.',
          },
        ],
        items: [
          'Current release: 1.3.1, published 24 December 2026 ([releases](https://github.com/MemTensor/memmy-agent/releases)).',
          'Connects to Claude Code, Codex, Cursor, OpenCode, OpenClaw, Hermes, DeepSeek Harness and others.',
          'Memory, configuration and workspace live in the `~/.memmy` folder by default.',
          'Local model servers such as Ollama, LM Studio and vLLM are defined as providers in the [source code](https://github.com/MemTensor/memmy-agent/blob/main/App/memmy-agent/src/providers/registry.ts).',
          'Maker: Memory Tensor (Shanghai) Technology Co., Ltd., according to the terms of service.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on published documents and code. PromptQuorum has not run Memmy, so memory quality and reliability are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Memmy Agent',
        content: '**Decide between your own API key and a Memmy account before the first launch, because the privacy terms differ.**',
        items: [
          'Not up front on the website: with an account, requests go through the maker’s model proxy and content may be stored; some account data may be synced to servers in China ([terms](https://memmy.bot/terms/en/), section 9).',
          'Opt-in to watch: the "Share data" switch is off by default; turning it on allows conversations and memory data to be used to train models ([privacy notice](https://memmy.bot/privacy/en/)).',
          'Be careful: the agent can change files and run commands, and connecting another tool may edit that tool’s configuration files ([terms](https://memmy.bot/terms/en/)).',
          'Open report: [issue 463](https://github.com/MemTensor/memmy-agent/issues/463) (September 2026) says the local memory search can be reached by web pages when no token is set. It had no reply when read, and we did not check current builds.',
          'Platform gap: releases 1.3.0 and 1.3.1 attach no Intel Mac file, although the website still offers "Mac x64".',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Memmy.',
      },
      overview: {
        id: 'what-is-memmy',
        title: 'What Is Memmy Agent?',
        content: [
          '**Memmy is two things in one app: an agent that carries out tasks and a memory layer for other agents.** After you allow it, it reads conversation history that other tools saved on your computer and organizes it into memories, experiences, project knowledge and reusable skills.',
          'The code is public on [GitHub](https://github.com/MemTensor/memmy-agent) under the MIT licence. Connected tools receive memory through a hook, plugin or skill that you install per tool.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**Desktop users download an installer; Linux users get a command-line version.**'],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Mac (Apple Silicon)',
            'How to get it': 'DMG from [GitHub releases](https://github.com/MemTensor/memmy-agent/releases) or [memmy.bot](https://memmy.bot/)',
          },
          {
            Option: 'Windows 64-bit',
            'How to get it': 'EXE installer from the same places',
          },
          {
            Option: 'Linux x64 or arm64',
            'How to get it': '`curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash`',
          },
          {
            Option: 'Website',
            'How to get it': '[memmy.bot](https://memmy.bot/)',
          },
          {
            Option: 'Privacy notice',
            'How to get it': '[memmy.bot/privacy](https://memmy.bot/privacy/en/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/MemTensor/memmy-agent)',
          },
        ],
        note: 'The app costs nothing to install and no paid plan price is published. The README says a new account gets 1,000 free credits each month; after that you can apply for an upgrade or switch to your own key.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: ['**Plan for a few hundred megabytes of download and a model to call.**'],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'macOS',
            'What the sources say': '12 or newer (website)',
          },
          {
            Item: 'Windows',
            'What the sources say': '10 or newer; Computer History needs Windows 11',
          },
          {
            Item: 'Download size',
            'What the sources say': 'About 450 MB for the Mac DMG, 320 MB for Windows',
          },
          {
            Item: 'Linux',
            'What the sources say': 'systemd user session and a recent Node.js 22, 24 or 26',
          },
          {
            Item: 'Model',
            'What the sources say': 'Account credits, a provider key or a local server',
          },
          {
            Item: 'Embeddings',
            'What the sources say': 'A small local model is the default with your own key',
          },
        ],
        note: 'The maker publishes no RAM or graphics-card minimum. A local language model would set its own hardware needs.',
      },
      features: {
        id: 'key-features',
        title: 'What the Sources Confirm',
        content: ['**Each item comes from the documentation and has not been tested.**'],
        items: [
          '**Cross-agent memory:** import past chats, then scan for new ones at startup or hourly.',
          '**Three consent levels** on first run: deny, scan only, or allow all.',
          '**Computer History** (off until you enable it) turns app and website activity into summaries.',
          '**Knowledge bases** for documents; these need an account and the files are uploaded.',
          '**Control of data:** delete single memories, export or clear the local database.',
          '**Developer access:** a `memmy` command line, a memory CLI and an OpenAI-compatible API via `memmy serve`.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**By default, memory and settings stay on your computer.** The [documentation](https://memmy.bot/docs/security/security/) adds that a cloud model receives whatever a request needs, including Computer History summaries, and that knowledge-base files are uploaded for processing.',
          'With your own API key, the notice says requests go straight to the provider without passing through the maker. With an account, the maker’s proxy sits in between. Basic launch statistics are collected even with data sharing off.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements; PromptQuorum has not inspected network traffic or audited the code.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who switch coding agents** and want project decisions to follow them.',
          '**Users who bring their own key or a local server** and keep account features off.',
          '**People willing to review permissions** before an agent reads histories or edits files.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limits and Open Points',
        items: [
          '**Local recall timeout:** a user report ([issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112)) says memory retrieval stops after a fixed 8 seconds, which can bite with slow models.',
          '**Account login:** the terms say the overseas edition signs in by email and the mainland China edition by phone number.',
          '**Unpublished:** prices for upgrades and hardware minimums.',
          '**Disputes:** the terms are governed by the law of mainland China.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[LongMemory](/power-local-llm/longmemory-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Memory store you wire into your own tools',
          },
          {
            App: '[Letta](/power-local-llm/letta-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / Apache 2.0',
            'Key difference': 'Framework for agents that keep state',
          },
          {
            App: '[Locul](/power-local-llm/locul-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'Freemium / proprietary',
            'Key difference': 'Scheduled bots with a shared memory of your notes',
          },
          {
            App: '[Rowboat](/power-local-llm/rowboat-review)',
            Platforms: 'Mac, Windows, Linux, iOS, Web',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Assistant around email, meetings and Markdown notes',
          },
        ],
        note: 'Choose by what you need remembered; none of these was tested against Memmy.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need an account to use Memmy?',
            a: 'No. The welcome screen has an option to use your own model API key without signing up.',
          },
          {
            q: 'Can Memmy run with a local model?',
            a: 'The source code defines Ollama, LM Studio and vLLM as local providers. PromptQuorum has not checked how well memory works with them.',
          },
          {
            q: 'Does signing out delete my memory?',
            a: 'No. According to the documentation, chats and memory stay on the computer; deletion is a separate action.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Memmy Agent is an actively released, open-source attempt to give your AI tools one memory, with consent controls before it reads anything. Use your own key or a local server if your prompts must not pass through the maker, leave data sharing off, and read the open security report before letting it collect sensitive histories.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Memmy website](https://memmy.bot/) — features, downloads and system versions, read 25 December 2026.',
          '[GitHub repository](https://github.com/MemTensor/memmy-agent) and [releases](https://github.com/MemTensor/memmy-agent/releases) — README, licence, version 1.3.1.',
          '[Data and privacy documentation](https://memmy.bot/docs/security/security/).',
          '[Privacy notice](https://memmy.bot/privacy/en/) and [terms of service](https://memmy.bot/terms/en/), both effective 16 June 2026.',
          '[Issue 463](https://github.com/MemTensor/memmy-agent/issues/463) and [issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112) — user reports.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LongMemory](/power-local-llm/longmemory-review) — a memory engine for tools you connect yourself.',
          '[Letta](/power-local-llm/letta-review) — building agents with long-term memory.',
          '[Locul](/power-local-llm/locul-review) — a desktop assistant with bots on a schedule.',
          '[Rowboat](/power-local-llm/rowboat-review) — an open-source assistant for work context.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Memmy Agent Review: Account Mode May Store Your Prompts',
      description: 'Memmy Agent keeps shared AI memory on your computer, but account mode routes prompts through the maker. Setup, data flow, platforms and open issues.',
      url: 'https://www.promptquorum.com/power-local-llm/memmy-agent-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'People who use several AI agents and want shared memory',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Memmy Agent',
        },
        {
          '@type': 'Thing',
          name: 'Agent memory',
        },
        {
          '@type': 'Thing',
          name: 'MemTensor',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/memmy-agent-review',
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
          name: 'Memmy Agent Review',
          item: 'https://www.promptquorum.com/power-local-llm/memmy-agent-review',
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
    heroImage: '/images/memmy-agent-review-hero-de.webp',
    title: 'Memmy Agent im Quellencheck: Was das Konto speichern kann',
    seoTitle: 'Memmy Agent: Mit Konto können Prompts gespeichert werden',
    intro: 'Memmy ist ein kostenloser Desktop-Agent unter MIT-Lizenz von [MemTensor](https://memmy.bot/), der aus Ihren Chats mit Claude Code, Codex, Cursor und anderen Werkzeugen ein gemeinsames Gedächtnis aufbaut. Grundlage sind Website, GitHub, Dokumentation, Datenschutzhinweis und Nutzungsbedingungen, gelesen am 25. Dezember 2026; PromptQuorum hat Memmy weder installiert noch getestet.',
    metaDescription: 'Memmy Agent speichert KI-Gedächtnis auf Ihrem Rechner, mit Konto laufen Prompts aber über den Anbieter. Einrichtung, Datenfluss und offene Punkte.',
    twitterDescription: 'Memmy Agent gibt Ihren KI-Werkzeugen ein gemeinsames Gedächtnis. Konto und eigener Schlüssel behandeln Daten unterschiedlich.',
    audience: 'Alle, die zwischen mehreren KI-Werkzeugen wechseln, ein gemeinsames Gedächtnis wollen und wissen müssen, wohin Erinnerungen und Prompts gehen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Memmy Agent Erfahrungen',
    targetKeywords: [
      'memmy agent',
      'memmy erfahrungen',
      'memmy gedächtnis agent',
      'gemeinsames gedächtnis claude code codex',
      'memtensor memmy',
      'lokaler speicher ki agenten',
      'memmy datenschutz',
    ],
    current_models_mentioned: ['DeepSeek', 'Claude', 'GPT'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**Memmy Agent sammelt, was Ihre KI-Werkzeuge bereits besprochen haben, in einem Gedächtnis, das standardmäßig auf Ihrem Rechner liegt.** **Die Wahl beim ersten Start zählt: Konto und eigener API-Schlüssel leiten Ihre Prompts auf verschiedenen Wegen.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Memmy Agent lokal?',
        answer: 'Die Gedächtnisdatenbank liegt standardmäßig lokal. Die Modellaufrufe hängen vom Setup ab: Mit eigenem Schlüssel gehen sie zu Ihrem Anbieter, mit Memmy-Konto über den Proxy des Herstellers ([Datenschutzhinweis](https://memmy.bot/privacy/en/)).',
        bullets: [
          'Installer für Apple-Silicon-Macs und 64-Bit-Windows.',
          'Kostenlos installierbar; neue Konten erhalten 1.000 Credits pro Monat.',
          'Ein Konto ist optional, wenn Sie Modellschlüssel oder Endpunkt mitbringen.',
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
        label: 'Bevor Sie Memmy Agent installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Memmy Agent?',
        anchor: 'what-is-memmy',
      },
      {
        label: 'Download und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Was die Quellen belegen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es geeignet ist',
        anchor: 'who-should-use',
      },
      {
        label: 'Grenzen und offene Punkte',
        anchor: 'limits',
      },
      {
        label: 'Wettbewerber und Alternativen',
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
            text: 'Memmy Agent ist ein Desktop-KI-Agent samt Gedächtnisdienst, der Chatverläufe anderer KI-Werkzeuge importiert und das Gelernte teilbar macht.',
          },
          {
            type: 'plain-terms',
            text: 'Statt Ihr Projekt in jedem neuen Werkzeug neu zu erklären, liest Memmy frühere Chats und gibt den passenden Hintergrund weiter.',
          },
        ],
        items: [
          'Aktuelle Version: 1.3.1, veröffentlicht am 24. Dezember 2026 ([Releases](https://github.com/MemTensor/memmy-agent/releases)).',
          'Verbindet sich mit Claude Code, Codex, Cursor, OpenCode, OpenClaw, Hermes, DeepSeek Harness und weiteren.',
          'Gedächtnis, Konfiguration und Arbeitsbereich liegen standardmäßig im Ordner `~/.memmy`.',
          'Lokale Modellserver wie Ollama, LM Studio und vLLM sind im [Quellcode](https://github.com/MemTensor/memmy-agent/blob/main/App/memmy-agent/src/providers/registry.ts) als Anbieter definiert.',
          'Anbieter: Memory Tensor (Shanghai) Technology Co., Ltd., laut Nutzungsbedingungen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Nach veröffentlichten Dokumenten und Code. PromptQuorum hat Memmy nicht ausgeführt; Qualität und Zuverlässigkeit sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Memmy Agent installieren',
        content: '**Entscheiden Sie vor dem ersten Start zwischen eigenem Schlüssel und Memmy-Konto, denn die Datenschutzregeln unterscheiden sich.**',
        items: [
          'Nicht auf den ersten Blick: Mit Konto laufen Anfragen über den Modell-Proxy des Herstellers und Inhalte können gespeichert werden; Teile der Kontodaten können auf Server in China synchronisiert werden ([Bedingungen](https://memmy.bot/terms/en/), Abschnitt 9).',
          'Opt-in beachten: Der Schalter „Share data“ ist standardmäßig aus. Aktiviert dürfen Gespräche und Gedächtnisdaten zum Training genutzt werden ([Datenschutzhinweis](https://memmy.bot/privacy/en/)).',
          'Vorsicht: Der Agent kann Dateien ändern und Befehle ausführen; das Verbinden eines anderen Werkzeugs kann dessen Konfigurationsdateien bearbeiten ([Bedingungen](https://memmy.bot/terms/en/)).',
          'Offene Meldung: [Issue 463](https://github.com/MemTensor/memmy-agent/issues/463) (September 2026) zufolge ist die lokale Gedächtnissuche für Webseiten erreichbar, wenn kein Token gesetzt ist. Beim Lesen ohne Antwort; aktuelle Builds haben wir nicht geprüft.',
          'Plattformlücke: Die Releases 1.3.0 und 1.3.1 enthalten keine Datei für Intel-Macs, obwohl die Website „Mac x64“ anbietet.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Memmy nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-memmy',
        title: 'Was ist Memmy Agent?',
        content: [
          '**Memmy ist zweierlei in einer App: ein Agent, der Aufgaben ausführt, und eine Gedächtnisschicht für andere Agenten.** Nach Ihrer Erlaubnis liest er Verläufe, die andere Werkzeuge auf Ihrem Rechner gespeichert haben, und ordnet sie zu Erinnerungen, Erfahrungen, Projektwissen und wiederverwendbaren Skills.',
          'Der Code ist auf [GitHub](https://github.com/MemTensor/memmy-agent) unter MIT-Lizenz öffentlich. Verbundene Werkzeuge erhalten das Gedächtnis über Hook, Plugin oder Skill, die Sie je Werkzeug installieren.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Installation',
        content: [
          '**Am Desktop laden Sie einen Installer; unter Linux gibt es eine Kommandozeilenversion.**',
        ],
        columns: ['Option', 'So bekommen Sie es'],
        rows: [
          {
            Option: 'Mac (Apple Silicon)',
            'So bekommen Sie es': 'DMG aus den [GitHub-Releases](https://github.com/MemTensor/memmy-agent/releases) oder von [memmy.bot](https://memmy.bot/)',
          },
          {
            Option: 'Windows 64 Bit',
            'So bekommen Sie es': 'EXE-Installer an denselben Stellen',
          },
          {
            Option: 'Linux x64 oder arm64',
            'So bekommen Sie es': '`curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash`',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[memmy.bot](https://memmy.bot/)',
          },
          {
            Option: 'Datenschutz',
            'So bekommen Sie es': '[memmy.bot/privacy](https://memmy.bot/privacy/en/)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[GitHub](https://github.com/MemTensor/memmy-agent)',
          },
        ],
        note: 'Die Installation kostet nichts, Preise für Bezahlpläne sind nicht veröffentlicht. Laut README erhält ein neues Konto monatlich 1.000 Gratis-Credits; danach Upgrade beantragen oder eigenen Schlüssel nutzen.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Rechnen Sie mit einigen hundert Megabyte Download und brauchen Sie ein Modell zum Aufrufen.**',
        ],
        columns: ['Punkt', 'Laut Quellen'],
        rows: [
          {
            Punkt: 'macOS',
            'Laut Quellen': '12 oder neuer (Website)',
          },
          {
            Punkt: 'Windows',
            'Laut Quellen': '10 oder neuer; Computer History braucht Windows 11',
          },
          {
            Punkt: 'Downloadgröße',
            'Laut Quellen': 'Etwa 450 MB (Mac-DMG), 320 MB (Windows)',
          },
          {
            Punkt: 'Linux',
            'Laut Quellen': 'systemd-Benutzersitzung und aktuelles Node.js 22, 24 oder 26',
          },
          {
            Punkt: 'Modell',
            'Laut Quellen': 'Konto-Credits, Anbieterschlüssel oder lokaler Server',
          },
          {
            Punkt: 'Embeddings',
            'Laut Quellen': 'Mit eigenem Schlüssel standardmäßig kleines lokales Modell',
          },
        ],
        note: 'Der Hersteller nennt keine Mindestwerte für RAM oder Grafikkarte. Ein lokales Sprachmodell stellt eigene Anforderungen.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Quellen belegen',
        content: ['**Alle Punkte stammen aus der Dokumentation und wurden nicht getestet.**'],
        items: [
          '**Agentenübergreifendes Gedächtnis:** alte Chats importieren, dann beim Start oder stündlich nach neuen suchen.',
          '**Drei Zustimmungsstufen** beim ersten Start: ablehnen, nur scannen oder alles erlauben.',
          '**Computer History** (erst nach Aktivierung) fasst Aktivität in Apps und Websites zusammen.',
          '**Wissensdatenbanken** für Dokumente; sie brauchen ein Konto, die Dateien werden hochgeladen.',
          '**Datenkontrolle:** einzelne Erinnerungen löschen, lokale Datenbank exportieren oder leeren.',
          '**Für Entwickler:** `memmy`-Kommandozeile, Memory-CLI und OpenAI-kompatible API über `memmy serve`.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Standardmäßig bleiben Gedächtnis und Einstellungen auf Ihrem Rechner.** Die [Dokumentation](https://memmy.bot/docs/security/security/) ergänzt: Ein Cloud-Modell erhält, was die Anfrage braucht, auch Zusammenfassungen aus Computer History, und Wissensdatenbank-Dateien werden hochgeladen.',
          'Mit eigenem API-Schlüssel gehen Anfragen laut Hinweis direkt zum Anbieter, ohne Umweg über den Hersteller. Mit Konto liegt dessen Proxy dazwischen. Grundlegende Startstatistiken werden auch ohne Datenfreigabe erhoben.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Herstellers; PromptQuorum hat weder Netzwerkverkehr noch Code geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es geeignet ist',
        items: [
          '**Entwickler, die zwischen Coding-Agenten wechseln** und Projektentscheidungen mitnehmen wollen.',
          '**Nutzer mit eigenem Schlüssel oder lokalem Server**, die Kontofunktionen aus lassen.',
          '**Wer Berechtigungen prüft**, bevor ein Agent Verläufe liest oder Dateien ändert.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Grenzen und offene Punkte',
        items: [
          '**Zeitlimit beim Abruf:** Laut einer Nutzermeldung ([Issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112)) bricht die Gedächtnisabfrage nach festen 8 Sekunden ab, was bei langsamen Modellen stört.',
          '**Anmeldung:** Laut Bedingungen meldet sich die Auslandsausgabe per E-Mail an, die Ausgabe für Festlandchina per Telefonnummer.',
          '**Nicht veröffentlicht:** Upgrade-Preise und Hardware-Mindestwerte.',
          '**Streitfälle:** Für die Bedingungen gilt das Recht Festlandchinas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[LongMemory](/de/power-local-llm/longmemory-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Speicher, den Sie selbst an Werkzeuge anschließen',
          },
          {
            App: '[Letta](/de/power-local-llm/letta-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Apache 2.0',
            'Wichtigster Unterschied': 'Framework für Agenten mit Zustand',
          },
          {
            App: '[Locul](/de/power-local-llm/locul-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Freemium / proprietär',
            'Wichtigster Unterschied': 'Zeitgesteuerte Bots mit Gedächtnis aus Notizen',
          },
          {
            App: '[Rowboat](/de/power-local-llm/rowboat-review)',
            Plattformen: 'Mac, Windows, Linux, iOS, Web',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Assistent rund um E-Mail, Meetings, Markdown',
          },
        ],
        note: 'Wählen Sie danach, was erinnert werden soll; keines wurde gegen Memmy getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich ein Konto?',
            a: 'Nein. Der Startbildschirm bietet an, ohne Registrierung einen eigenen Modell-API-Schlüssel zu verwenden.',
          },
          {
            q: 'Läuft Memmy mit einem lokalen Modell?',
            a: 'Der Quellcode definiert Ollama, LM Studio und vLLM als lokale Anbieter. Wie gut das Gedächtnis damit arbeitet, hat PromptQuorum nicht geprüft.',
          },
          {
            q: 'Löscht Abmelden mein Gedächtnis?',
            a: 'Nein. Laut Dokumentation bleiben Chats und Erinnerungen auf dem Rechner; Löschen ist ein eigener Schritt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Memmy Agent ist ein aktiv veröffentlichtes Open-Source-Projekt, das Ihren KI-Werkzeugen ein gemeinsames Gedächtnis gibt und vor dem Lesen eine Zustimmung verlangt. Nutzen Sie eigenen Schlüssel oder lokalen Server, wenn Prompts nicht beim Hersteller vorbeilaufen sollen, lassen Sie die Datenfreigabe aus und lesen Sie die offene Sicherheitsmeldung, bevor er sensible Verläufe sammelt.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Memmy-Website](https://memmy.bot/) — Funktionen, Downloads, Systemversionen, gelesen am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/MemTensor/memmy-agent) und [Releases](https://github.com/MemTensor/memmy-agent/releases) — README, Lizenz, Version 1.3.1.',
          '[Dokumentation Daten und Datenschutz](https://memmy.bot/docs/security/security/).',
          '[Datenschutzhinweis](https://memmy.bot/privacy/en/) und [Nutzungsbedingungen](https://memmy.bot/terms/en/), gültig ab 16. Juni 2026.',
          '[Issue 463](https://github.com/MemTensor/memmy-agent/issues/463) und [Issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112) — Nutzermeldungen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LongMemory](/de/power-local-llm/longmemory-review) — Speicher-Engine für selbst verbundene Werkzeuge.',
          '[Letta](/de/power-local-llm/letta-review) — Agenten mit Langzeitgedächtnis bauen.',
          '[Locul](/de/power-local-llm/locul-review) — Desktop-Assistent mit zeitgesteuerten Bots.',
          '[Rowboat](/de/power-local-llm/rowboat-review) — Open-Source-Assistent für Arbeitskontext.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog der Werkzeuge für lokale KI.',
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
    heroImage: '/images/memmy-agent-review-hero-es.webp',
    title: 'Reseña de Memmy Agent: qué puede guardar la cuenta',
    seoTitle: 'Memmy Agent: con cuenta tus prompts pueden guardarse',
    intro: 'Memmy es un agente de escritorio gratuito con licencia MIT de [MemTensor](https://memmy.bot/) que crea una memoria compartida a partir de tus chats con Claude Code, Codex, Cursor y otras herramientas. Nos basamos en la web, GitHub, la documentación, el aviso de privacidad y los términos, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Memmy Agent guarda la memoria de IA en tu equipo, pero con cuenta los prompts pasan por el fabricante. Instalación, flujo de datos y puntos abiertos.',
    twitterDescription: 'Memmy Agent da memoria compartida a tus herramientas de IA. La cuenta y la clave propia tratan tus datos de forma distinta.',
    audience: 'Para quien alterna entre varias herramientas de IA, quiere memoria compartida y necesita saber adónde van esa memoria y sus prompts.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Memmy Agent reseña',
    targetKeywords: [
      'memmy agent',
      'memmy reseña',
      'memmy agente memoria',
      'memoria compartida claude code codex',
      'memtensor memmy',
      'memoria local agentes ia',
      'memmy privacidad',
    ],
    current_models_mentioned: ['DeepSeek', 'Claude', 'GPT'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**Memmy Agent reúne lo que tus herramientas de IA ya hablaron en una memoria que por defecto está en tu equipo.** **La elección de la primera pantalla importa: la cuenta de Memmy y tu propia clave de API llevan tus prompts por caminos distintos.**',
    quickAnswerTop: {
      es: {
        question: '¿Memmy Agent es local?',
        answer: 'La base de memoria es local por defecto. Las llamadas al modelo dependen de la configuración: con tu clave van a tu proveedor; con cuenta Memmy pasan por el proxy del fabricante ([aviso de privacidad](https://memmy.bot/privacy/en/)).',
        bullets: [
          'Instaladores para Mac con Apple Silicon y Windows de 64 bits.',
          'Instalación gratis; una cuenta nueva recibe 1.000 créditos al mes.',
          'La cuenta es opcional si aportas clave o endpoint de modelo.',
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
        label: 'Antes de instalar Memmy Agent',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Memmy Agent?',
        anchor: 'what-is-memmy',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Lo que confirman las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Límites y puntos abiertos',
        anchor: 'limits',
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
            text: 'Memmy Agent es un agente de IA de escritorio con servicio de memoria que importa historiales de otras herramientas y permite que compartan lo aprendido.',
          },
          {
            type: 'plain-terms',
            text: 'En vez de explicar tu proyecto en cada herramienta nueva, Memmy lee chats anteriores y entrega el contexto a la siguiente.',
          },
        ],
        items: [
          'Versión actual: 1.3.1, publicada el 24 de diciembre de 2026 ([versiones](https://github.com/MemTensor/memmy-agent/releases)).',
          'Conecta con Claude Code, Codex, Cursor, OpenCode, OpenClaw, Hermes, DeepSeek Harness y otros.',
          'Memoria, configuración y espacio de trabajo están en `~/.memmy` por defecto.',
          'Servidores locales como Ollama, LM Studio y vLLM figuran como proveedores en el [código fuente](https://github.com/MemTensor/memmy-agent/blob/main/App/memmy-agent/src/providers/registry.ts).',
          'Fabricante: Memory Tensor (Shanghai) Technology Co., Ltd., según los términos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en documentos y código publicados. PromptQuorum no ejecutó Memmy; no valora la calidad ni la fiabilidad de la memoria.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Memmy Agent',
        content: '**Decide entre tu propia clave y la cuenta de Memmy antes del primer arranque, porque las condiciones de privacidad cambian.**',
        items: [
          'No está a primera vista: con cuenta, las solicitudes pasan por el proxy de modelos del fabricante y el contenido puede guardarse; parte de los datos puede sincronizarse en servidores en China ([términos](https://memmy.bot/terms/en/), sección 9).',
          'Vigila el opt-in: «Share data» está apagado por defecto; si lo activas, conversaciones y memoria pueden usarse para entrenar modelos ([aviso](https://memmy.bot/privacy/en/)).',
          'Cuidado: el agente puede modificar archivos y ejecutar comandos, y conectar otra herramienta puede editar sus archivos de configuración ([términos](https://memmy.bot/terms/en/)).',
          'Informe abierto: la [incidencia 463](https://github.com/MemTensor/memmy-agent/issues/463) (septiembre de 2026) dice que las páginas web pueden alcanzar la búsqueda local de memoria si no hay token. No tenía respuesta y no comprobamos las versiones actuales.',
          'Hueco de plataforma: las versiones 1.3.0 y 1.3.1 no incluyen archivo para Mac Intel, aunque la web ofrece «Mac x64».',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Memmy.',
      },
      overview: {
        id: 'what-is-memmy',
        title: '¿Qué es Memmy Agent?',
        content: [
          '**Memmy son dos cosas en una app: un agente que hace tareas y una capa de memoria para otros agentes.** Con tu permiso lee historiales que otras herramientas guardaron en tu equipo y los organiza en recuerdos, experiencias, conocimiento de proyecto y skills reutilizables.',
          'El código es público en [GitHub](https://github.com/MemTensor/memmy-agent) con licencia MIT. Las herramientas conectadas reciben memoria mediante un hook, plugin o skill que instalas en cada una.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**En escritorio se descarga un instalador; en Linux hay versión de línea de comandos.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Mac (Apple Silicon)',
            'Cómo obtenerlo': 'DMG en las [versiones de GitHub](https://github.com/MemTensor/memmy-agent/releases) o en [memmy.bot](https://memmy.bot/)',
          },
          {
            'Opción': 'Windows 64 bits',
            'Cómo obtenerlo': 'Instalador EXE en los mismos sitios',
          },
          {
            'Opción': 'Linux x64 o arm64',
            'Cómo obtenerlo': '`curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[memmy.bot](https://memmy.bot/)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[memmy.bot/privacy](https://memmy.bot/privacy/en/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub](https://github.com/MemTensor/memmy-agent)',
          },
        ],
        note: 'Instalar no cuesta nada y no hay precios publicados de planes de pago. El README indica que una cuenta nueva recibe 1.000 créditos gratis al mes; después puedes pedir una ampliación o usar tu clave.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: ['**Cuenta con unos cientos de megas de descarga y un modelo al que llamar.**'],
        columns: ['Elemento', 'Qué dicen las fuentes'],
        rows: [
          {
            Elemento: 'macOS',
            'Qué dicen las fuentes': '12 o superior (web)',
          },
          {
            Elemento: 'Windows',
            'Qué dicen las fuentes': '10 o superior; Computer History pide Windows 11',
          },
          {
            Elemento: 'Tamaño',
            'Qué dicen las fuentes': 'Unos 450 MB el DMG de Mac, 320 MB en Windows',
          },
          {
            Elemento: 'Linux',
            'Qué dicen las fuentes': 'Sesión systemd de usuario y Node.js 22, 24 o 26 reciente',
          },
          {
            Elemento: 'Modelo',
            'Qué dicen las fuentes': 'Créditos, clave de proveedor o servidor local',
          },
          {
            Elemento: 'Embeddings',
            'Qué dicen las fuentes': 'Con tu clave, por defecto un modelo local pequeño',
          },
        ],
        note: 'El fabricante no publica mínimos de RAM ni de gráfica. Un modelo local tendría sus propios requisitos.',
      },
      features: {
        id: 'key-features',
        title: 'Lo que confirman las fuentes',
        content: ['**Todo sale de la documentación y no se ha probado.**'],
        items: [
          '**Memoria entre agentes:** importa chats pasados y busca nuevos al iniciar o cada hora.',
          '**Tres niveles de consentimiento** al empezar: denegar, solo escanear o permitir todo.',
          '**Computer History** (apagado hasta que lo actives) resume actividad de apps y webs.',
          '**Bases de conocimiento** para documentos; requieren cuenta y los archivos se suben.',
          '**Control de datos:** borra recuerdos, exporta o vacía la base local.',
          '**Para desarrolladores:** comando `memmy`, CLI de memoria y API compatible con OpenAI con `memmy serve`.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Por defecto, memoria y ajustes se quedan en tu equipo.** La [documentación](https://memmy.bot/docs/security/security/) añade que un modelo en la nube recibe lo que necesite la solicitud, incluidos resúmenes de Computer History, y que los archivos de las bases de conocimiento se suben.',
          'Con tu clave de API, el aviso dice que las solicitudes van directas al proveedor sin pasar por el fabricante. Con cuenta, su proxy queda en medio. Las estadísticas básicas de arranque se recogen aun sin compartir datos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante; PromptQuorum no inspeccionó el tráfico ni auditó el código.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que alternan agentes** y quieren conservar las decisiones del proyecto.',
          '**Quienes usan su clave o un servidor local** y dejan apagadas las funciones de cuenta.',
          '**Quienes revisan permisos** antes de que un agente lea historiales o edite archivos.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites y puntos abiertos',
        items: [
          '**Límite de tiempo:** un usuario informa ([incidencia 1112](https://github.com/MemTensor/memmy-agent/issues/1112)) de que la recuperación se corta a los 8 segundos fijos, algo que afecta a modelos lentos.',
          '**Acceso:** según los términos, la edición internacional entra por correo y la de China continental por teléfono.',
          '**Sin publicar:** precios de ampliación y mínimos de hardware.',
          '**Disputas:** los términos se rigen por la ley de China continental.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia principal'],
        rows: [
          {
            App: '[LongMemory](/es/power-local-llm/longmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Almacén de memoria que conectas a tus herramientas',
          },
          {
            App: '[Letta](/es/power-local-llm/letta-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / Apache 2.0',
            'Diferencia principal': 'Framework para agentes con estado',
          },
          {
            App: '[Locul](/es/power-local-llm/locul-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'Freemium / propietaria',
            'Diferencia principal': 'Bots programados con memoria de tus notas',
          },
          {
            App: '[Rowboat](/es/power-local-llm/rowboat-review)',
            Plataformas: 'Mac, Windows, Linux, iOS, Web',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Asistente de correo, reuniones y notas Markdown',
          },
        ],
        note: 'Elige según lo que quieras recordar; ninguna se probó frente a Memmy.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una cuenta?',
            a: 'No. La pantalla de bienvenida permite usar tu propia clave de API sin registrarte.',
          },
          {
            q: '¿Funciona Memmy con un modelo local?',
            a: 'El código define Ollama, LM Studio y vLLM como proveedores locales. PromptQuorum no comprobó cómo rinde la memoria con ellos.',
          },
          {
            q: '¿Cerrar sesión borra mi memoria?',
            a: 'No. Según la documentación, chats y memoria siguen en el equipo; borrar es una acción aparte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Memmy Agent es un proyecto abierto con versiones recientes que da una memoria común a tus herramientas de IA y pide consentimiento antes de leer nada. Usa tu clave o un servidor local si tus prompts no deben pasar por el fabricante, deja apagado el compartir datos y lee el informe de seguridad abierto antes de que recopile historiales sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Memmy](https://memmy.bot/) — funciones, descargas y versiones de sistema, leída el 25 de diciembre de 2026.',
          '[Repositorio en GitHub](https://github.com/MemTensor/memmy-agent) y [versiones](https://github.com/MemTensor/memmy-agent/releases) — README, licencia, versión 1.3.1.',
          '[Documentación de datos y privacidad](https://memmy.bot/docs/security/security/).',
          '[Aviso de privacidad](https://memmy.bot/privacy/en/) y [términos](https://memmy.bot/terms/en/), vigentes desde el 16 de junio de 2026.',
          '[Incidencia 463](https://github.com/MemTensor/memmy-agent/issues/463) e [incidencia 1112](https://github.com/MemTensor/memmy-agent/issues/1112) — informes de usuarios.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[LongMemory](/es/power-local-llm/longmemory-review) — motor de memoria para herramientas que conectas tú.',
          '[Letta](/es/power-local-llm/letta-review) — crear agentes con memoria a largo plazo.',
          '[Locul](/es/power-local-llm/locul-review) — asistente de escritorio con bots programados.',
          '[Rowboat](/es/power-local-llm/rowboat-review) — asistente abierto para el contexto de trabajo.',
          '[Directorio de software para LLM locales](/es/directory) — el catálogo de herramientas de IA local.',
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
    heroImage: '/images/memmy-agent-review-hero-fr.webp',
    title: 'Avis Memmy Agent : ce que le compte peut conserver',
    seoTitle: 'Memmy Agent : avec un compte, vos prompts peuvent rester',
    intro: 'Memmy est un agent de bureau gratuit sous licence MIT de [MemTensor](https://memmy.bot/) qui construit une mémoire partagée à partir de vos échanges avec Claude Code, Codex, Cursor et d’autres outils. Cet avis s’appuie sur le site, GitHub, la documentation, la notice de confidentialité et les conditions, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Memmy Agent garde la mémoire IA sur votre ordinateur, mais avec un compte les prompts passent par l’éditeur. Installation, données et points ouverts.',
    twitterDescription: 'Memmy Agent donne une mémoire commune à vos outils IA. Compte et clé personnelle traitent vos données différemment.',
    audience: 'Pour ceux qui passent d’un outil IA à l’autre, veulent une mémoire commune et doivent savoir où partent cette mémoire et leurs prompts.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Memmy Agent avis',
    targetKeywords: [
      'memmy agent',
      'memmy avis',
      'memmy agent mémoire',
      'mémoire partagée claude code codex',
      'memtensor memmy',
      'mémoire locale agents ia',
      'memmy confidentialité',
    ],
    current_models_mentioned: ['DeepSeek', 'Claude', 'GPT'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**Memmy Agent rassemble ce que vos outils IA ont déjà échangé dans une mémoire stockée par défaut sur votre ordinateur.** **Le choix du premier écran compte : le compte Memmy et votre propre clé d’API n’envoient pas vos prompts par le même chemin.**',
    quickAnswerTop: {
      fr: {
        question: 'Memmy Agent est-il local ?',
        answer: 'La base de mémoire est locale par défaut. Les appels au modèle dépendent de la configuration : avec votre clé ils vont chez votre fournisseur, avec un compte Memmy ils passent par le proxy de l’éditeur ([notice](https://memmy.bot/privacy/en/)).',
        bullets: [
          'Installateurs pour Mac Apple Silicon et Windows 64 bits.',
          'Installation gratuite ; un nouveau compte reçoit 1 000 crédits par mois.',
          'Le compte est facultatif si vous apportez une clé ou un point d’accès.',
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
        label: 'Avant d’installer Memmy Agent',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Memmy Agent ?',
        anchor: 'what-is-memmy',
      },
      {
        label: 'Obtenir l’outil',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Ce que confirment les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il convient',
        anchor: 'who-should-use',
      },
      {
        label: 'Limites et points ouverts',
        anchor: 'limits',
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
            text: 'Memmy Agent est un agent IA de bureau avec service de mémoire qui importe les historiques d’autres outils et leur fait partager ce qui a été appris.',
          },
          {
            type: 'plain-terms',
            text: 'Au lieu de réexpliquer votre projet à chaque nouvel outil, Memmy lit les anciennes discussions et transmet le contexte utile.',
          },
        ],
        items: [
          'Version actuelle : 1.3.1, publiée le 24 décembre 2026 ([versions](https://github.com/MemTensor/memmy-agent/releases)).',
          'Se relie à Claude Code, Codex, Cursor, OpenCode, OpenClaw, Hermes, DeepSeek Harness et d’autres.',
          'Mémoire, configuration et espace de travail sont dans `~/.memmy` par défaut.',
          'Des serveurs locaux comme Ollama, LM Studio et vLLM sont définis comme fournisseurs dans le [code source](https://github.com/MemTensor/memmy-agent/blob/main/App/memmy-agent/src/providers/registry.ts).',
          'Éditeur : Memory Tensor (Shanghai) Technology Co., Ltd., d’après les conditions.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après les documents et le code publiés. PromptQuorum n’a pas exécuté Memmy ; qualité et fiabilité ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Memmy Agent',
        content: '**Choisissez entre votre clé et le compte Memmy avant le premier lancement, car les règles de confidentialité diffèrent.**',
        items: [
          'Peu visible : avec un compte, les requêtes passent par le proxy de modèles de l’éditeur et le contenu peut être conservé ; certaines données peuvent être synchronisées sur des serveurs en Chine ([conditions](https://memmy.bot/terms/en/), section 9).',
          'Option à surveiller : « Share data » est désactivé par défaut ; activé, il permet d’utiliser conversations et mémoire pour entraîner des modèles ([notice](https://memmy.bot/privacy/en/)).',
          'Prudence : l’agent peut modifier des fichiers et lancer des commandes, et relier un autre outil peut modifier ses fichiers de configuration ([conditions](https://memmy.bot/terms/en/)).',
          'Signalement ouvert : le [ticket 463](https://github.com/MemTensor/memmy-agent/issues/463) (septembre 2026) indique que des pages web peuvent atteindre la recherche de mémoire locale sans jeton. Sans réponse à la lecture ; les versions actuelles n’ont pas été vérifiées.',
          'Lacune de plateforme : les versions 1.3.0 et 1.3.1 ne joignent aucun fichier pour Mac Intel, alors que le site propose « Mac x64 ».',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Memmy.',
      },
      overview: {
        id: 'what-is-memmy',
        title: 'Qu’est-ce que Memmy Agent ?',
        content: [
          '**Memmy réunit deux choses : un agent qui exécute des tâches et une couche mémoire pour d’autres agents.** Avec votre accord, il lit les historiques que d’autres outils ont enregistrés sur votre machine et les organise en souvenirs, expériences, connaissances de projet et compétences réutilisables.',
          'Le code est public sur [GitHub](https://github.com/MemTensor/memmy-agent) sous licence MIT. Les outils reliés reçoivent la mémoire via un hook, un plugin ou une compétence installés outil par outil.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’outil',
        content: [
          '**Sur ordinateur on télécharge un installateur ; sous Linux il existe une version en ligne de commande.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Mac (Apple Silicon)',
            'Comment l’obtenir': 'DMG dans les [versions GitHub](https://github.com/MemTensor/memmy-agent/releases) ou sur [memmy.bot](https://memmy.bot/)',
          },
          {
            Option: 'Windows 64 bits',
            'Comment l’obtenir': 'Installateur EXE aux mêmes endroits',
          },
          {
            Option: 'Linux x64 ou arm64',
            'Comment l’obtenir': '`curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[memmy.bot](https://memmy.bot/)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[memmy.bot/privacy](https://memmy.bot/privacy/en/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/MemTensor/memmy-agent)',
          },
        ],
        note: 'L’installation est gratuite et aucun prix de formule payante n’est publié. Selon le README, un nouveau compte reçoit 1 000 crédits gratuits par mois ; ensuite, demandez une extension ou utilisez votre clé.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: ['**Prévoyez quelques centaines de mégaoctets et un modèle à appeler.**'],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          {
            'Élément': 'macOS',
            'Ce que disent les sources': '12 ou plus récent (site)',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': '10 ou plus récent ; Computer History exige Windows 11',
          },
          {
            'Élément': 'Téléchargement',
            'Ce que disent les sources': 'Environ 450 MB pour Mac, 320 MB pour Windows',
          },
          {
            'Élément': 'Linux',
            'Ce que disent les sources': 'Session systemd utilisateur et Node.js 22, 24 ou 26 récent',
          },
          {
            'Élément': 'Modèle',
            'Ce que disent les sources': 'Crédits, clé de fournisseur ou serveur local',
          },
          {
            'Élément': 'Embeddings',
            'Ce que disent les sources': 'Avec votre clé, petit modèle local par défaut',
          },
        ],
        note: 'L’éditeur ne publie aucun minimum de RAM ou de carte graphique. Un modèle local aurait ses propres exigences.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que confirment les sources',
        content: ['**Chaque point vient de la documentation et n’a pas été testé.**'],
        items: [
          '**Mémoire entre agents :** import des anciennes discussions, puis recherche de nouvelles au démarrage ou chaque heure.',
          '**Trois niveaux d’accord** au départ : refuser, scanner seulement ou tout autoriser.',
          '**Computer History** (désactivé par défaut) résume l’activité dans les applications et sites.',
          '**Bases de connaissances** pour les documents ; compte requis, fichiers téléversés.',
          '**Contrôle des données :** supprimer des souvenirs, exporter ou vider la base locale.',
          '**Pour les développeurs :** commande `memmy`, CLI mémoire et API compatible OpenAI avec `memmy serve`.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Par défaut, mémoire et réglages restent sur votre ordinateur.** La [documentation](https://memmy.bot/docs/security/security/) précise qu’un modèle cloud reçoit ce que la requête nécessite, résumés de Computer History compris, et que les fichiers des bases de connaissances sont téléversés.',
          'Avec votre clé d’API, la notice indique que les requêtes vont directement au fournisseur, sans passer par l’éditeur. Avec un compte, son proxy s’intercale. Des statistiques de lancement de base sont collectées même sans partage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur ; PromptQuorum n’a ni analysé le trafic ni audité le code.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Développeurs passant d’un agent à l’autre** qui veulent garder les décisions de projet.',
          '**Utilisateurs avec leur clé ou un serveur local**, fonctions de compte désactivées.',
          '**Personnes prêtes à vérifier les autorisations** avant qu’un agent lise des historiques ou modifie des fichiers.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites et points ouverts',
        items: [
          '**Délai de rappel :** selon un utilisateur ([ticket 1112](https://github.com/MemTensor/memmy-agent/issues/1112)), la recherche en mémoire s’arrête après 8 secondes fixes, gênant avec un modèle lent.',
          '**Connexion :** selon les conditions, l’édition internationale passe par e-mail, celle de Chine continentale par téléphone.',
          '**Non publiés :** prix des extensions et minimums matériels.',
          '**Litiges :** les conditions relèvent du droit de Chine continentale.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[LongMemory](/fr/power-local-llm/longmemory-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Mémoire à brancher sur vos propres outils',
          },
          {
            Application: '[Letta](/fr/power-local-llm/letta-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / Apache 2.0',
            'Différence principale': 'Framework pour agents à état',
          },
          {
            Application: '[Locul](/fr/power-local-llm/locul-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence principale': 'Bots planifiés avec mémoire de vos notes',
          },
          {
            Application: '[Rowboat](/fr/power-local-llm/rowboat-review)',
            Plateformes: 'Mac, Windows, Linux, iOS, Web',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Assistant autour d’e-mails, réunions et notes',
          },
        ],
        note: 'Choisissez selon ce qui doit être retenu ; aucun n’a été testé face à Memmy.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il un compte ?',
            a: 'Non. L’écran d’accueil permet d’utiliser votre propre clé d’API sans inscription.',
          },
          {
            q: 'Memmy fonctionne-t-il avec un modèle local ?',
            a: 'Le code définit Ollama, LM Studio et vLLM comme fournisseurs locaux. PromptQuorum n’a pas vérifié la qualité de la mémoire avec eux.',
          },
          {
            q: 'La déconnexion efface-t-elle ma mémoire ?',
            a: 'Non. D’après la documentation, discussions et souvenirs restent sur l’ordinateur ; la suppression est une action distincte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Memmy Agent est un projet libre aux versions récentes qui donne une mémoire commune à vos outils IA et demande un accord avant de lire quoi que ce soit. Utilisez votre clé ou un serveur local si vos prompts ne doivent pas passer par l’éditeur, laissez le partage désactivé et lisez le signalement de sécurité ouvert avant de lui confier des historiques sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Memmy](https://memmy.bot/) — fonctions, téléchargements et versions système, lu le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/MemTensor/memmy-agent) et [versions](https://github.com/MemTensor/memmy-agent/releases) — README, licence, version 1.3.1.',
          '[Documentation données et confidentialité](https://memmy.bot/docs/security/security/).',
          '[Notice de confidentialité](https://memmy.bot/privacy/en/) et [conditions](https://memmy.bot/terms/en/), en vigueur depuis le 16 juin 2026.',
          '[Ticket 463](https://github.com/MemTensor/memmy-agent/issues/463) et [ticket 1112](https://github.com/MemTensor/memmy-agent/issues/1112) — signalements d’utilisateurs.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[LongMemory](/fr/power-local-llm/longmemory-review) — un moteur de mémoire pour vos propres outils.',
          '[Letta](/fr/power-local-llm/letta-review) — construire des agents à mémoire longue.',
          '[Locul](/fr/power-local-llm/locul-review) — un assistant de bureau avec bots planifiés.',
          '[Rowboat](/fr/power-local-llm/rowboat-review) — un assistant libre pour le contexte de travail.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale.',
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
    heroImage: '/images/memmy-agent-review-hero-ja.webp',
    title: 'Memmy Agent解説：アカウント利用で内容が保存される場合',
    seoTitle: 'Memmy Agent解説：アカウント利用は保存に注意',
    intro: 'Memmyは[MemTensor](https://memmy.bot/)が公開するMITライセンスの無料デスクトップエージェントで、Claude Code、Codex、Cursorなどとの会話から共有メモリを作ります。本記事は公式サイト、GitHub、ドキュメント、プライバシー通知、利用規約を2026年12月25日に読んで作成しました。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'Memmy Agentは記憶を手元に保存しますが、アカウント利用時はプロンプトが開発元を経由します。導入、データの流れ、未解決点を整理します。',
    twitterDescription: 'Memmy AgentはAIツールに共有の記憶を持たせます。アカウントと自分のキーではデータの扱いが異なります。',
    audience: '複数のAIツールを使い分け、記憶を共有したい人で、その記憶とプロンプトの行き先を知りたい人向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Memmy Agent 使い方',
    targetKeywords: [
      'memmy agent',
      'memmy 評判',
      'memmy 記憶 エージェント',
      'claude code codex 記憶共有',
      'memtensor memmy',
      'ローカル メモリ aiエージェント',
      'memmy プライバシー',
    ],
    current_models_mentioned: ['DeepSeek', 'Claude', 'GPT'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**Memmy Agentは、各AIツールで話した内容を一つの記憶にまとめ、標準では手元のパソコンに保存します。** **初回の選択が重要です。Memmyアカウントと自分のAPIキーでは、プロンプトの通り道が違います。**',
    quickAnswerTop: {
      ja: {
        question: 'Memmy Agentはローカルで動きますか？',
        answer: '記憶データベースは標準でローカルです。モデル呼び出しは設定次第で、自分のキーなら提供元へ直接、アカウント利用なら開発元のプロキシを経由します（[プライバシー通知](https://memmy.bot/privacy/en/)）。',
        bullets: [
          'Apple Silicon版Macと64ビットWindows向けのインストーラーがあります。',
          '導入は無料で、新規アカウントには毎月1,000クレジットが付きます。',
          'モデルのキーや接続先があればアカウントは不要です。',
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
        label: 'Memmy Agentを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Memmy Agentとは',
        anchor: 'what-is-memmy',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できる機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '制限と未確認事項',
        anchor: 'limits',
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
            text: 'Memmy Agentは、他のAIツールの会話履歴を取り込んで共有できるようにする、デスクトップAIエージェント兼メモリサービスです。',
          },
          {
            type: 'plain-terms',
            text: '新しいツールのたびに説明し直す代わりに、Memmyが過去の会話を読み、必要な背景を次のツールに渡します。',
          },
        ],
        items: [
          '最新版は1.3.1で、2026年12月24日公開です（[リリース](https://github.com/MemTensor/memmy-agent/releases)）。',
          'Claude Code、Codex、Cursor、OpenCode、OpenClaw、Hermes、DeepSeek Harnessなどと接続します。',
          '記憶、設定、ワークスペースは標準で `~/.memmy` に保存されます。',
          'Ollama、LM Studio、vLLMなどのローカルサーバーは[ソースコード](https://github.com/MemTensor/memmy-agent/blob/main/App/memmy-agent/src/providers/registry.ts)で提供元として定義されています。',
          '開発元は利用規約によると Memory Tensor (Shanghai) Technology Co., Ltd. です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公開資料とコードに基づきます。実行していないため、記憶の品質や安定性は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Memmy Agentを入れる前に',
        content: '**初回起動の前に、自分のキーかMemmyアカウントかを決めてください。プライバシーの条件が異なります。**',
        items: [
          '目立たない点：アカウント利用時は開発元のモデルプロキシを経由し、内容が保存される場合があります。一部のアカウントデータは中国国内のサーバーに同期されることがあります（[規約](https://memmy.bot/terms/en/)第9条）。',
          '設定に注意：「Share data」は標準でオフです。オンにすると会話や記憶データがモデル学習に使われる場合があります（[通知](https://memmy.bot/privacy/en/)）。',
          '注意：エージェントはファイル変更やコマンド実行ができ、他ツールとの接続でそのツールの設定ファイルが書き換わることがあります（[規約](https://memmy.bot/terms/en/)）。',
          '未解決の報告：[issue 463](https://github.com/MemTensor/memmy-agent/issues/463)（2026年9月）は、トークン未設定だとWebページからローカルの記憶検索に到達できると述べています。閲覧時点で返信はなく、最新版は未確認です。',
          '対応OSの抜け：公式サイトは「Mac x64」を案内しますが、1.3.0と1.3.1のリリースにIntel Mac用ファイルはありません。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはMemmyをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-memmy',
        title: 'Memmy Agentとは',
        content: [
          '**一つのアプリに、作業をこなすエージェントと、他のエージェント向けの記憶層があります。** 許可すると、他ツールがパソコンに保存した履歴を読み、記憶、経験、プロジェクト知識、再利用できるスキルに整理します。',
          'コードは[GitHub](https://github.com/MemTensor/memmy-agent)でMITライセンスとして公開されています。接続先ツールには、ツールごとに入れるフック、プラグイン、スキルを通じて記憶が渡ります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**デスクトップはインストーラーを、Linuxはコマンドライン版を使います。**'],
        columns: ['項目', '入手先'],
        rows: [
          {
            '項目': 'Mac（Apple Silicon）',
            '入手先': '[GitHubリリース](https://github.com/MemTensor/memmy-agent/releases)か[memmy.bot](https://memmy.bot/)のDMG',
          },
          {
            '項目': 'Windows 64ビット',
            '入手先': '同じ場所のEXEインストーラー',
          },
          {
            '項目': 'Linux x64／arm64',
            '入手先': '`curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash`',
          },
          {
            '項目': '公式サイト',
            '入手先': '[memmy.bot](https://memmy.bot/)',
          },
          {
            '項目': 'プライバシー',
            '入手先': '[memmy.bot/privacy](https://memmy.bot/privacy/en/)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GitHub](https://github.com/MemTensor/memmy-agent)',
          },
        ],
        note: '導入は無料で、有料プランの価格は公表されていません。READMEによると新規アカウントには毎月1,000の無料クレジットが付き、使い切った後は増枠を申請するか自分のキーに切り替えます。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: ['**数百MBのダウンロードと、呼び出すモデルが必要です。**'],
        columns: ['項目', '情報源の記載'],
        rows: [
          {
            '項目': 'macOS',
            '情報源の記載': '12以降（公式サイト）',
          },
          {
            '項目': 'Windows',
            '情報源の記載': '10以降。Computer HistoryはWindows 11',
          },
          {
            '項目': '容量',
            '情報源の記載': 'Mac版DMG約450 MB、Windows版約320 MB',
          },
          {
            '項目': 'Linux',
            '情報源の記載': 'systemdユーザーセッションと新しいNode.js 22／24／26',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'クレジット、提供元キー、ローカルサーバー',
          },
          {
            '項目': '埋め込み',
            '情報源の記載': '自分のキー利用時は小型ローカルモデルが標準',
          },
        ],
        note: '開発元はRAMやGPUの最低条件を公表していません。ローカル言語モデルを使う場合はそちらの要件が別にかかります。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: ['**以下はドキュメントの記載で、検証していません。**'],
        items: [
          '**エージェント横断の記憶**：過去の会話を取り込み、起動時や1時間ごとに新規分を確認。',
          '**初回の同意は3段階**：拒否、スキャンのみ、すべて許可。',
          '**Computer History**（有効にするまで停止）はアプリやサイトの操作を要約。',
          '**ナレッジベース**は文書用で、アカウントが必要で、ファイルはアップロードされます。',
          '**データ管理**：記憶の削除、ローカルDBの書き出しや消去。',
          '**開発者向け**：`memmy` コマンド、メモリCLI、`memmy serve` のOpenAI互換API。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**標準では記憶と設定は手元に残ります。** [ドキュメント](https://memmy.bot/docs/security/security/)によると、クラウドモデルにはリクエストに必要な内容（Computer Historyの要約を含む）が送られ、ナレッジベースのファイルはアップロードされます。',
          '自分のAPIキーの場合、通知では開発元を経由せず提供元へ直接送られます。アカウント利用では開発元のプロキシが間に入ります。データ共有がオフでも起動などの基本統計は収集されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '開発元の説明であり、通信やコードは調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**コーディングエージェントを使い分ける開発者**で、決定事項を引き継ぎたい人。',
          '**自分のキーやローカルサーバーを使い**、アカウント機能を使わない人。',
          '**権限を確認してから**履歴の読み取りやファイル編集を許せる人。',
        ],
      },
      limits: {
        id: 'limits',
        title: '制限と未確認事項',
        items: [
          '**想起の時間制限**：利用者の報告（[issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112)）では、記憶の検索が固定の8秒で打ち切られ、遅いモデルで影響します。',
          '**ログイン**：規約では海外版はメール、中国本土版は電話番号で認証します。日本から使う場合は版を確認してください。',
          '**非公表**：増枠の価格と最低ハードウェア条件。',
          '**準拠法**：規約は中国本土の法律に準拠します。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応OS', '価格／ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[LongMemory](/ja/power-local-llm/longmemory-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': '自分のツールに接続する記憶ストア',
          },
          {
            'アプリ': '[Letta](/ja/power-local-llm/letta-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': 'フリーミアム／Apache 2.0',
            '主な違い': '状態を持つエージェントのフレームワーク',
          },
          {
            'アプリ': '[Locul](/ja/power-local-llm/locul-review)',
            '対応OS': 'Mac, Windows',
            '価格／ライセンス': 'フリーミアム／独自',
            '主な違い': 'メモを記憶する定期実行ボット',
          },
          {
            'アプリ': '[Rowboat](/ja/power-local-llm/rowboat-review)',
            '対応OS': 'Mac, Windows, Linux, iOS, Web',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'メール・会議・Markdownメモの支援',
          },
        ],
        note: '何を覚えさせたいかで選んでください。いずれもMemmyと比較検証していません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'アカウントは必要ですか？',
            a: '不要です。初回画面で登録せずに自分のモデルAPIキーを使う選択肢があります。',
          },
          {
            q: 'ローカルモデルで使えますか？',
            a: 'ソースコードはOllama、LM Studio、vLLMをローカル提供元として定義しています。記憶の動作は確認していません。',
          },
          {
            q: 'ログアウトすると記憶は消えますか？',
            a: '消えません。ドキュメントによれば会話と記憶は手元に残り、削除は別の操作です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Memmy Agentは、AIツールに共通の記憶を持たせる、直近もリリースが続くオープンソースで、読み取り前に同意を求めます。プロンプトを開発元に通したくない場合は自分のキーかローカルサーバーを使い、データ共有はオフのままにし、機密の履歴を集めさせる前に未解決のセキュリティ報告を読んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Memmy公式サイト](https://memmy.bot/) — 機能、ダウンロード、対応OS（2026年12月25日閲覧）。',
          '[GitHubリポジトリ](https://github.com/MemTensor/memmy-agent)と[リリース](https://github.com/MemTensor/memmy-agent/releases) — README、ライセンス、1.3.1。',
          '[データとプライバシーの説明](https://memmy.bot/docs/security/security/)。',
          '[プライバシー通知](https://memmy.bot/privacy/en/)と[利用規約](https://memmy.bot/terms/en/)（2026年6月16日施行）。',
          '[issue 463](https://github.com/MemTensor/memmy-agent/issues/463)と[issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112) — 利用者の報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LongMemory](/ja/power-local-llm/longmemory-review) — 自分で接続する記憶エンジン。',
          '[Letta](/ja/power-local-llm/letta-review) — 長期記憶を持つエージェントの構築。',
          '[Locul](/ja/power-local-llm/locul-review) — 定期実行ボットを持つデスクトップ支援。',
          '[Rowboat](/ja/power-local-llm/rowboat-review) — 仕事の文脈を扱うオープンソース支援。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ.',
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
    heroImage: '/images/memmy-agent-review-hero-pt.webp',
    title: 'Análise do Memmy Agent: o que a conta pode guardar',
    seoTitle: 'Memmy Agent: com conta seus prompts podem ser salvos',
    intro: 'O Memmy é um agente de desktop gratuito com licença MIT da [MemTensor](https://memmy.bot/) que cria uma memória compartilhada a partir das suas conversas com Claude Code, Codex, Cursor e outras ferramentas. Esta análise usa o site, o GitHub, a documentação, o aviso de privacidade e os termos, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou.',
    metaDescription: 'O Memmy Agent guarda a memória de IA no seu computador, mas com conta os prompts passam pelo fabricante. Instalação, dados e pontos em aberto.',
    twitterDescription: 'O Memmy Agent dá memória compartilhada às suas ferramentas de IA. Conta e chave própria tratam os dados de formas diferentes.',
    audience: 'Para quem alterna entre várias ferramentas de IA, quer memória compartilhada e precisa saber para onde vão essa memória e os prompts.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Memmy Agent análise',
    targetKeywords: [
      'memmy agent',
      'memmy análise',
      'memmy agente de memória',
      'memória compartilhada claude code codex',
      'memtensor memmy',
      'memória local agentes ia',
      'memmy privacidade',
    ],
    current_models_mentioned: ['DeepSeek', 'Claude', 'GPT'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**O Memmy Agent reúne o que suas ferramentas de IA já conversaram numa memória que, por padrão, fica no seu computador.** **A escolha da primeira tela importa: conta Memmy e chave de API própria levam seus prompts por caminhos diferentes.**',
    quickAnswerTop: {
      pt: {
        question: 'O Memmy Agent é local?',
        answer: 'O banco de memória é local por padrão. As chamadas ao modelo dependem da configuração: com sua chave vão para o seu provedor; com conta Memmy passam pelo proxy do fabricante ([aviso](https://memmy.bot/privacy/en/)).',
        bullets: [
          'Instaladores para Mac com Apple Silicon e Windows 64 bits.',
          'Instalação grátis; uma conta nova recebe 1.000 créditos por mês.',
          'A conta é opcional se você trouxer chave ou endpoint de modelo.',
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
        label: 'Antes de instalar o Memmy Agent',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Memmy Agent?',
        anchor: 'what-is-memmy',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'O que as fontes confirmam',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'Limites e pontos em aberto',
        anchor: 'limits',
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
            text: 'O Memmy Agent é um agente de IA de desktop com serviço de memória que importa históricos de outras ferramentas e as faz compartilhar o que aprenderam.',
          },
          {
            type: 'plain-terms',
            text: 'Em vez de explicar o projeto a cada nova ferramenta, o Memmy lê conversas antigas e passa o contexto para a próxima.',
          },
        ],
        items: [
          'Versão atual: 1.3.1, publicada em 24 de dezembro de 2026 ([versões](https://github.com/MemTensor/memmy-agent/releases)).',
          'Conecta-se a Claude Code, Codex, Cursor, OpenCode, OpenClaw, Hermes, DeepSeek Harness e outros.',
          'Memória, configuração e área de trabalho ficam em `~/.memmy` por padrão.',
          'Servidores locais como Ollama, LM Studio e vLLM aparecem como provedores no [código-fonte](https://github.com/MemTensor/memmy-agent/blob/main/App/memmy-agent/src/providers/registry.ts).',
          'Fabricante: Memory Tensor (Shanghai) Technology Co., Ltd., segundo os termos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em documentos e código publicados. A PromptQuorum não executou o Memmy; qualidade e confiabilidade não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Memmy Agent',
        content: '**Decida entre chave própria e conta Memmy antes da primeira execução, porque as regras de privacidade mudam.**',
        items: [
          'Pouco visível: com conta, as requisições passam pelo proxy de modelos do fabricante e o conteúdo pode ser armazenado; parte dos dados pode ser sincronizada em servidores na China ([termos](https://memmy.bot/terms/en/), seção 9).',
          'Atenção ao opt-in: "Share data" vem desligado; ligado, permite usar conversas e memória para treinar modelos ([aviso](https://memmy.bot/privacy/en/)).',
          'Cuidado: o agente pode alterar arquivos e executar comandos, e conectar outra ferramenta pode editar os arquivos de configuração dela ([termos](https://memmy.bot/terms/en/)).',
          'Relato em aberto: a [issue 463](https://github.com/MemTensor/memmy-agent/issues/463) (setembro de 2026) diz que páginas web alcançam a busca local de memória quando não há token. Sem resposta na leitura; não verificamos as versões atuais.',
          'Lacuna de plataforma: as versões 1.3.0 e 1.3.1 não trazem arquivo para Mac Intel, embora o site ofereça "Mac x64".',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Memmy.',
      },
      overview: {
        id: 'what-is-memmy',
        title: 'O que é o Memmy Agent?',
        content: [
          '**São duas coisas num app: um agente que executa tarefas e uma camada de memória para outros agentes.** Com sua permissão, lê históricos que outras ferramentas salvaram no computador e os organiza em memórias, experiências, conhecimento de projeto e skills reutilizáveis.',
          'O código é público no [GitHub](https://github.com/MemTensor/memmy-agent) com licença MIT. As ferramentas conectadas recebem a memória por hook, plugin ou skill instalado em cada uma.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**No desktop baixa-se um instalador; no Linux há versão de linha de comando.**'],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Mac (Apple Silicon)',
            'Como obter': 'DMG nas [versões do GitHub](https://github.com/MemTensor/memmy-agent/releases) ou em [memmy.bot](https://memmy.bot/)',
          },
          {
            'Opção': 'Windows 64 bits',
            'Como obter': 'Instalador EXE nos mesmos lugares',
          },
          {
            'Opção': 'Linux x64 ou arm64',
            'Como obter': '`curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[memmy.bot](https://memmy.bot/)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[memmy.bot/privacy](https://memmy.bot/privacy/en/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/MemTensor/memmy-agent)',
          },
        ],
        note: 'Instalar não custa nada e não há preços publicados de planos pagos. O README diz que uma conta nova recebe 1.000 créditos grátis por mês; depois você pede ampliação ou usa sua chave.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: ['**Conte com algumas centenas de MB de download e um modelo para chamar.**'],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          {
            Item: 'macOS',
            'O que dizem as fontes': '12 ou superior (site)',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': '10 ou superior; Computer History pede Windows 11',
          },
          {
            Item: 'Tamanho',
            'O que dizem as fontes': 'Cerca de 450 MB no DMG, 320 MB no Windows',
          },
          {
            Item: 'Linux',
            'O que dizem as fontes': 'Sessão systemd de usuário e Node.js 22, 24 ou 26 recente',
          },
          {
            Item: 'Modelo',
            'O que dizem as fontes': 'Créditos, chave de provedor ou servidor local',
          },
          {
            Item: 'Embeddings',
            'O que dizem as fontes': 'Com chave própria, padrão é modelo local pequeno',
          },
        ],
        note: 'O fabricante não publica mínimos de RAM ou placa de vídeo. Um modelo local teria requisitos próprios.',
      },
      features: {
        id: 'key-features',
        title: 'O que as fontes confirmam',
        content: ['**Tudo vem da documentação e não foi testado.**'],
        items: [
          '**Memória entre agentes:** importa conversas antigas e procura novas ao iniciar ou de hora em hora.',
          '**Três níveis de consentimento** no início: negar, só varrer ou permitir tudo.',
          '**Computer History** (desligado até você ativar) resume atividade em apps e sites.',
          '**Bases de conhecimento** para documentos; exigem conta e os arquivos são enviados.',
          '**Controle dos dados:** apagar memórias, exportar ou limpar o banco local.',
          '**Para desenvolvedores:** comando `memmy`, CLI de memória e API compatível com OpenAI via `memmy serve`.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Por padrão, memória e ajustes ficam no seu computador.** A [documentação](https://memmy.bot/docs/security/security/) acrescenta que um modelo na nuvem recebe o que a requisição precisa, inclusive resumos do Computer History, e que os arquivos das bases de conhecimento são enviados.',
          'Com sua chave de API, o aviso diz que as requisições vão direto ao provedor sem passar pelo fabricante. Com conta, o proxy dele fica no meio. Estatísticas básicas de inicialização são coletadas mesmo sem compartilhar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante; a PromptQuorum não inspecionou o tráfego nem auditou o código.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores que trocam de agente** e querem levar as decisões do projeto.',
          '**Quem usa chave própria ou servidor local** e deixa desligados os recursos de conta.',
          '**Quem revisa permissões** antes de um agente ler históricos ou editar arquivos.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites e pontos em aberto',
        items: [
          '**Tempo limite:** um usuário relata ([issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112)) que a recuperação para após 8 segundos fixos, o que pesa em modelos lentos.',
          '**Login:** pelos termos, a edição internacional usa e-mail e a da China continental usa telefone.',
          '**Não publicados:** preços de ampliação e mínimos de hardware.',
          '**Disputas:** os termos seguem a lei da China continental.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            App: '[LongMemory](/pt/power-local-llm/longmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Armazém de memória para suas ferramentas',
          },
          {
            App: '[Letta](/pt/power-local-llm/letta-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / Apache 2.0',
            'Principal diferença': 'Framework para agentes com estado',
          },
          {
            App: '[Locul](/pt/power-local-llm/locul-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Freemium / proprietário',
            'Principal diferença': 'Bots agendados com memória das notas',
          },
          {
            App: '[Rowboat](/pt/power-local-llm/rowboat-review)',
            Plataformas: 'Mac, Windows, Linux, iOS, Web',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Assistente de e-mail, reuniões e notas',
          },
        ],
        note: 'Escolha pelo que precisa ser lembrado; nenhum foi testado contra o Memmy.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de conta?',
            a: 'Não. A tela inicial permite usar sua própria chave de API sem cadastro.',
          },
          {
            q: 'O Memmy roda com modelo local?',
            a: 'O código define Ollama, LM Studio e vLLM como provedores locais. A PromptQuorum não verificou a memória com eles.',
          },
          {
            q: 'Sair da conta apaga a memória?',
            a: 'Não. Pela documentação, conversas e memória ficam no computador; apagar é uma ação separada.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Memmy Agent é um projeto aberto com versões recentes que dá uma memória comum às suas ferramentas de IA e pede consentimento antes de ler qualquer coisa. Use sua chave ou um servidor local se os prompts não devem passar pelo fabricante, deixe o compartilhamento desligado e leia o relato de segurança em aberto antes de deixá-lo coletar históricos sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Memmy](https://memmy.bot/) — recursos, downloads e versões de sistema, lido em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/MemTensor/memmy-agent) e [versões](https://github.com/MemTensor/memmy-agent/releases) — README, licença, versão 1.3.1.',
          '[Documentação de dados e privacidade](https://memmy.bot/docs/security/security/).',
          '[Aviso de privacidade](https://memmy.bot/privacy/en/) e [termos](https://memmy.bot/terms/en/), em vigor desde 16 de junho de 2026.',
          '[Issue 463](https://github.com/MemTensor/memmy-agent/issues/463) e [issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112) — relatos de usuários.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[LongMemory](/pt/power-local-llm/longmemory-review) — motor de memória para ferramentas que você conecta.',
          '[Letta](/pt/power-local-llm/letta-review) — criar agentes com memória de longo prazo.',
          '[Locul](/pt/power-local-llm/locul-review) — assistente de desktop com bots agendados.',
          '[Rowboat](/pt/power-local-llm/rowboat-review) — assistente aberto para o contexto de trabalho.',
          '[Diretório de software para LLM local](/pt/directory) — o catálogo de ferramentas de IA local.',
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
    heroImage: '/images/memmy-agent-review-hero-ar.webp',
    title: 'مراجعة Memmy Agent: ماذا قد يحفظه وضع الحساب',
    seoTitle: 'Memmy Agent: مع الحساب قد تُحفظ مطالباتك لدى المطوّر',
    intro: 'Memmy وكيل سطح مكتب مجاني بترخيص MIT من [MemTensor](https://memmy.bot/) يبني ذاكرة مشتركة من محادثاتك مع Claude Code وCodex وCursor وغيرها. تستند المراجعة إلى الموقع وGitHub والوثائق وإشعار الخصوصية والشروط، وقُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum البرنامج أو تختبره.',
    metaDescription: 'يحفظ Memmy Agent ذاكرة الذكاء الاصطناعي على جهازك، لكن مع الحساب تمر المطالبات عبر المطوّر. الإعداد وتدفق البيانات والنقاط المفتوحة.',
    twitterDescription: 'يمنح Memmy Agent أدوات الذكاء الاصطناعي ذاكرة مشتركة، ويختلف التعامل مع بياناتك بين الحساب والمفتاح الخاص.',
    audience: 'لمن يتنقل بين أدوات ذكاء اصطناعي ويريد ذاكرة مشتركة ويحتاج إلى معرفة أين تذهب الذاكرة والمطالبات.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Memmy Agent',
    targetKeywords: [
      'memmy agent',
      'مراجعة memmy',
      'وكيل ذاكرة memmy',
      'ذاكرة مشتركة claude code codex',
      'memtensor memmy',
      'ذاكرة محلية للوكلاء',
      'خصوصية memmy',
    ],
    current_models_mentioned: ['DeepSeek', 'Claude', 'GPT'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**يجمع Memmy Agent ما ناقشته أدوات الذكاء الاصطناعي لديك في ذاكرة تبقى افتراضياً على جهازك.** **الاختيار في الشاشة الأولى مهم: حساب Memmy ومفتاح API الخاص بك يرسلان مطالباتك في مسارين مختلفين.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Memmy Agent محلياً؟',
        answer: 'قاعدة الذاكرة محلية افتراضياً، أما استدعاء النموذج فيعتمد على الإعداد: بمفتاحك يذهب إلى مزودك، ومع حساب Memmy يمر عبر وسيط المطوّر ([إشعار الخصوصية](https://memmy.bot/privacy/en/)).',
        bullets: [
          'مثبّتات لأجهزة Mac بمعالج Apple Silicon ولـ Windows 64 بت.',
          'التثبيت مجاني، ويحصل الحساب الجديد على 1,000 رصيد شهرياً.',
          'الحساب اختياري إذا كان لديك مفتاح نموذج أو نقطة وصول.',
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
        label: 'قبل تثبيت Memmy Agent',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Memmy Agent؟',
        anchor: 'what-is-memmy',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ما تؤكده المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'القيود والنقاط المفتوحة',
        anchor: 'limits',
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
            text: 'Memmy Agent وكيل ذكاء اصطناعي لسطح المكتب مع خدمة ذاكرة تستورد سجلات أدوات أخرى وتتيح لها تقاسم ما تعلمته.',
          },
          {
            type: 'plain-terms',
            text: 'بدلاً من شرح مشروعك لكل أداة جديدة، يقرأ Memmy المحادثات السابقة ويمرر السياق إلى التالية.',
          },
        ],
        items: [
          'الإصدار الحالي 1.3.1، نُشر في 24 ديسمبر 2026 ([الإصدارات](https://github.com/MemTensor/memmy-agent/releases)).',
          'يتصل بـ Claude Code وCodex وCursor وOpenCode وOpenClaw وHermes وDeepSeek Harness وغيرها.',
          'تُحفظ الذاكرة والإعدادات ومساحة العمل افتراضياً في `~/.memmy`.',
          'خوادم محلية مثل Ollama وLM Studio وvLLM معرّفة كمزودين في [الشيفرة المصدرية](https://github.com/MemTensor/memmy-agent/blob/main/App/memmy-agent/src/providers/registry.ts).',
          'المطوّر: Memory Tensor (Shanghai) Technology Co., Ltd. وفق الشروط.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استناداً إلى الوثائق والشيفرة المنشورة. لم نشغّل Memmy، لذا لم نقيّم جودة الذاكرة وموثوقيتها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Memmy Agent',
        content: '**قرر قبل أول تشغيل بين مفتاحك الخاص وحساب Memmy، لأن شروط الخصوصية تختلف.**',
        items: [
          'غير ظاهر للوهلة الأولى: مع الحساب تمر الطلبات عبر وسيط المطوّر وقد يُحفظ المحتوى، وقد تُزامَن بعض بيانات الحساب على خوادم في الصين ([الشروط](https://memmy.bot/terms/en/)، البند 9).',
          'انتبه للخيار: مفتاح «Share data» مغلق افتراضياً، وتشغيله يسمح باستخدام المحادثات وبيانات الذاكرة في تدريب النماذج ([الإشعار](https://memmy.bot/privacy/en/)).',
          'احذر: يستطيع الوكيل تعديل الملفات وتنفيذ الأوامر، وقد يعدّل ربط أداة أخرى ملفات إعداداتها ([الشروط](https://memmy.bot/terms/en/)).',
          'بلاغ مفتوح: تقول [المشكلة 463](https://github.com/MemTensor/memmy-agent/issues/463) (سبتمبر 2026) إن صفحات الويب يمكنها الوصول إلى بحث الذاكرة المحلي عند غياب رمز. لم يكن عليها رد عند القراءة ولم نفحص النسخ الحالية.',
          'فجوة في المنصات: لا يرفق الإصداران 1.3.0 و1.3.1 ملفاً لأجهزة Mac بمعالج Intel رغم أن الموقع يعرض «Mac x64».',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج Memmy أو تختبره.',
      },
      overview: {
        id: 'what-is-memmy',
        title: 'ما هو Memmy Agent؟',
        content: [
          '**تطبيق واحد يجمع أمرين: وكيلاً ينفذ المهام وطبقة ذاكرة لوكلاء آخرين.** بعد إذنك يقرأ السجلات التي حفظتها أدوات أخرى على جهازك وينظمها في ذكريات وخبرات ومعرفة بالمشاريع ومهارات قابلة لإعادة الاستخدام.',
          'الشيفرة علنية على [GitHub](https://github.com/MemTensor/memmy-agent) بترخيص MIT. تتلقى الأدوات المتصلة الذاكرة عبر hook أو إضافة أو مهارة تُثبَّت لكل أداة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: ['**على سطح المكتب تنزّل مثبّتاً، وعلى Linux توجد نسخة لسطر الأوامر.**'],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'Mac (Apple Silicon)',
            'طريقة الحصول': 'ملف DMG من [إصدارات GitHub](https://github.com/MemTensor/memmy-agent/releases) أو [memmy.bot](https://memmy.bot/)',
          },
          {
            'الخيار': 'Windows 64 بت',
            'طريقة الحصول': 'مثبّت EXE من المكانين نفسيهما',
          },
          {
            'الخيار': 'Linux x64 أو arm64',
            'طريقة الحصول': '`curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[memmy.bot](https://memmy.bot/)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[memmy.bot/privacy](https://memmy.bot/privacy/en/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/MemTensor/memmy-agent)',
          },
        ],
        note: 'التثبيت مجاني ولا توجد أسعار منشورة لخطط مدفوعة. يذكر README أن الحساب الجديد يحصل على 1,000 رصيد مجاني شهرياً، وبعدها تطلب ترقية أو تستخدم مفتاحك.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: ['**توقع تنزيلاً بمئات الميغابايت ونموذجاً تستدعيه.**'],
        columns: ['العنصر', 'ما تقوله المصادر'],
        rows: [
          {
            'العنصر': 'macOS',
            'ما تقوله المصادر': '12 أو أحدث (الموقع)',
          },
          {
            'العنصر': 'Windows',
            'ما تقوله المصادر': '10 أو أحدث؛ ويتطلب Computer History نظام Windows 11',
          },
          {
            'العنصر': 'حجم التنزيل',
            'ما تقوله المصادر': 'نحو 450 MB لـ Mac و320 MB لـ Windows',
          },
          {
            'العنصر': 'Linux',
            'ما تقوله المصادر': 'جلسة systemd للمستخدم وNode.js حديث 22 أو 24 أو 26',
          },
          {
            'العنصر': 'النموذج',
            'ما تقوله المصادر': 'رصيد الحساب أو مفتاح مزود أو خادم محلي',
          },
          {
            'العنصر': 'التضمينات',
            'ما تقوله المصادر': 'نموذج محلي صغير افتراضياً مع مفتاحك',
          },
        ],
        note: 'لا ينشر المطوّر حدوداً دنيا للذاكرة أو بطاقة الرسوميات، وللنموذج المحلي متطلباته الخاصة.',
      },
      features: {
        id: 'key-features',
        title: 'ما تؤكده المصادر',
        content: ['**كل ما يلي من الوثائق ولم نختبره.**'],
        items: [
          '**ذاكرة عبر الوكلاء:** استيراد المحادثات السابقة ثم البحث عن الجديد عند التشغيل أو كل ساعة.',
          '**ثلاثة مستويات للموافقة** عند البدء: رفض، فحص فقط، أو السماح بالكل.',
          '**Computer History** (متوقف حتى تفعّله) يلخّص نشاط التطبيقات والمواقع.',
          '**قواعد معرفة** للمستندات؛ تتطلب حساباً وتُرفع ملفاتها.',
          '**التحكم في البيانات:** حذف الذكريات أو تصدير القاعدة المحلية أو مسحها.',
          '**للمطورين:** أمر `memmy` وأداة سطر أوامر للذاكرة وواجهة متوافقة مع OpenAI عبر `memmy serve`.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تبقى الذاكرة والإعدادات افتراضياً على جهازك.** وتضيف [الوثائق](https://memmy.bot/docs/security/security/) أن النموذج السحابي يتلقى ما يحتاجه الطلب، ومنه ملخصات Computer History، وأن ملفات قواعد المعرفة تُرفع.',
          'مع مفتاح API الخاص بك يذكر الإشعار أن الطلبات تذهب مباشرة إلى المزود دون المرور بالمطوّر. أما مع الحساب فيقع وسيطه في المنتصف. وتُجمع إحصاءات تشغيل أساسية حتى مع إيقاف المشاركة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر؛ لم نفحص حركة الشبكة أو ندقق الشيفرة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون المتنقلون بين الوكلاء** ممن يريدون انتقال قرارات المشروع معهم.',
          '**من يستخدم مفتاحه أو خادماً محلياً** ويترك ميزات الحساب مغلقة.',
          '**من يراجع الأذونات** قبل أن يقرأ الوكيل السجلات أو يعدّل الملفات.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'القيود والنقاط المفتوحة',
        items: [
          '**مهلة الاسترجاع:** يفيد مستخدم ([المشكلة 1112](https://github.com/MemTensor/memmy-agent/issues/1112)) أن استرجاع الذاكرة يتوقف بعد 8 ثوانٍ ثابتة، وهو ما يؤثر في النماذج البطيئة.',
          '**تسجيل الدخول:** وفق الشروط تستخدم النسخة الدولية البريد الإلكتروني ونسخة البر الصيني رقم الهاتف.',
          '**غير منشور:** أسعار الترقية والحدود الدنيا للعتاد.',
          '**النزاعات:** تخضع الشروط لقانون البر الصيني.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[LongMemory](/ar/power-local-llm/longmemory-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'مخزن ذاكرة تربطه بأدواتك',
          },
          {
            'التطبيق': '[Letta](/ar/power-local-llm/letta-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'Freemium / Apache 2.0',
            'الفرق الأساسي': 'إطار عمل لوكلاء يحتفظون بالحالة',
          },
          {
            'التطبيق': '[Locul](/ar/power-local-llm/locul-review)',
            'المنصات': 'Mac, Windows',
            'السعر / الترخيص': 'Freemium / ملكية',
            'الفرق الأساسي': 'روبوتات مجدولة بذاكرة من ملاحظاتك',
          },
          {
            'التطبيق': '[Rowboat](/ar/power-local-llm/rowboat-review)',
            'المنصات': 'Mac, Windows, Linux, iOS, Web',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'مساعد للبريد والاجتماعات والملاحظات',
          },
        ],
        note: 'اختر وفق ما تريد تذكّره؛ لم يُختبر أي منها مقابل Memmy.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى حساب؟',
            a: 'لا. تتيح شاشة الترحيب استخدام مفتاح API الخاص بك دون تسجيل.',
          },
          {
            q: 'هل يعمل Memmy مع نموذج محلي؟',
            a: 'تعرّف الشيفرة Ollama وLM Studio وvLLM كمزودين محليين. لم نتحقق من أداء الذاكرة معها.',
          },
          {
            q: 'هل يحذف تسجيل الخروج ذاكرتي؟',
            a: 'لا. وفق الوثائق تبقى المحادثات والذكريات على الجهاز، والحذف إجراء منفصل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Memmy Agent مشروع مفتوح بإصدارات حديثة يمنح أدوات الذكاء الاصطناعي ذاكرة مشتركة ويطلب الموافقة قبل قراءة أي شيء. استخدم مفتاحك أو خادماً محلياً إن كان يجب ألا تمر مطالباتك عبر المطوّر، واترك مشاركة البيانات مغلقة، واقرأ البلاغ الأمني المفتوح قبل أن تسمح له بجمع سجلات حساسة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Memmy](https://memmy.bot/) — الميزات والتنزيلات وإصدارات النظام، قُرئ في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/MemTensor/memmy-agent) و[الإصدارات](https://github.com/MemTensor/memmy-agent/releases) — README والترخيص والإصدار 1.3.1.',
          '[وثائق البيانات والخصوصية](https://memmy.bot/docs/security/security/).',
          '[إشعار الخصوصية](https://memmy.bot/privacy/en/) و[الشروط](https://memmy.bot/terms/en/)، ساريان منذ 16 يونيو 2026.',
          '[المشكلة 463](https://github.com/MemTensor/memmy-agent/issues/463) و[المشكلة 1112](https://github.com/MemTensor/memmy-agent/issues/1112) — بلاغات مستخدمين.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[LongMemory](/ar/power-local-llm/longmemory-review) — محرك ذاكرة لأدوات تربطها بنفسك.',
          '[Letta](/ar/power-local-llm/letta-review) — بناء وكلاء بذاكرة طويلة.',
          '[Locul](/ar/power-local-llm/locul-review) — مساعد سطح مكتب بروبوتات مجدولة.',
          '[Rowboat](/ar/power-local-llm/rowboat-review) — مساعد مفتوح لسياق العمل.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/memmy-agent-review-hero-zh.webp',
    title: 'Memmy Agent 评测：账户模式可能保存你的内容',
    seoTitle: 'Memmy Agent评测：账户模式可能保存内容',
    intro: 'Memmy 是 [MemTensor](https://memmy.bot/) 发布的 MIT 许可免费桌面智能体，从你与 Claude Code、Codex、Cursor 等工具的对话中建立共享记忆。本文依据官网、GitHub、文档、隐私说明和服务条款，于 2026年12月25日阅读；PromptQuorum 未安装或测试 Memmy。',
    metaDescription: 'Memmy Agent 默认把记忆存在本机，但使用账户时提示词会经由开发方代理。本文整理安装方式、数据流向、支持的系统平台以及尚未解决的问题。',
    twitterDescription: 'Memmy Agent 为你的 AI 工具提供共享记忆。账户模式与自带密钥对数据的处理不同。',
    audience: '适合在多个 AI 工具间切换、想共享记忆并需要知道记忆和提示词去向的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Memmy Agent 评测',
    targetKeywords: [
      'memmy agent',
      'memmy 怎么样',
      'memmy 记忆助手',
      'claude code codex 共享记忆',
      '记忆张量 memmy',
      'ai 智能体本地记忆',
      'memmy 隐私',
    ],
    current_models_mentioned: ['DeepSeek', 'Claude', 'GPT'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**Memmy Agent 把各个 AI 工具聊过的内容汇总成一份默认存放在本机的记忆。** **首屏的选择很关键：Memmy 账户和你自己的 API 密钥，让提示词走不同的路径。**',
    quickAnswerTop: {
      zh: {
        question: 'Memmy Agent 是本地运行的吗？',
        answer: '记忆数据库默认在本机。模型调用取决于设置：自带密钥时直接发给你的服务商，使用 Memmy 账户时经由开发方代理（[隐私说明](https://memmy.bot/privacy/)）。',
        bullets: [
          '提供 Apple Silicon Mac 和 64 位 Windows 安装包。',
          '安装免费；新账户每月赠送 1,000 积分。',
          '自备模型密钥或接口时无需注册账户。',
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
        label: '安装 Memmy Agent 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 Memmy Agent？',
        anchor: 'what-is-memmy',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求',
        anchor: 'requirements',
      },
      {
        label: '资料中可确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁用',
        anchor: 'who-should-use',
      },
      {
        label: '局限与未确认事项',
        anchor: 'limits',
      },
      {
        label: '同类工具与替代方案',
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
            text: 'Memmy Agent 是带记忆服务的桌面 AI 智能体，可导入其他 AI 工具的历史对话并让它们共享所学内容。',
          },
          {
            type: 'plain-terms',
            text: '不用在每个新工具里重新介绍项目，Memmy 读取过往对话，把相关背景交给下一个工具。',
          },
        ],
        items: [
          '当前版本 1.3.1，发布于 2026年12月24日（[发布页](https://github.com/MemTensor/memmy-agent/releases)）。',
          '可连接 Claude Code、Codex、Cursor、OpenCode、OpenClaw、Hermes、DeepSeek Harness 等。',
          '记忆、配置和工作区默认保存在 `~/.memmy`。',
          'Ollama、LM Studio、vLLM 等本地服务在[源代码](https://github.com/MemTensor/memmy-agent/blob/main/App/memmy-agent/src/providers/registry.ts)中被定义为提供方。',
          '开发方：据服务条款为记忆张量（上海）科技有限公司（Memory Tensor (Shanghai) Technology Co., Ltd.）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据公开文档和代码。我们未运行 Memmy，因此不评价记忆质量与稳定性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Memmy Agent 之前',
        content: '**首次启动前先决定用自己的密钥还是 Memmy 账户，因为隐私条件不同。**',
        items: [
          '官网不突出的一点：使用账户时请求经由开发方模型代理，内容可能被存储；部分账户数据可能同步到中国境内服务器（[服务条款](https://memmy.bot/terms/)第 9 条）。',
          '注意开关：“数据共享”默认关闭；开启后对话与记忆数据可用于模型训练（[隐私说明](https://memmy.bot/privacy/)）。',
          '注意：智能体可以修改文件和执行命令，连接其他工具可能改动该工具的配置文件（[服务条款](https://memmy.bot/terms/)）。',
          '未解决的反馈：[issue 463](https://github.com/MemTensor/memmy-agent/issues/463)（2026年9月）称未设置令牌时网页可访问本地记忆检索。阅读时无回复，我们未核实最新版本。',
          '平台缺口：官网仍提供“Mac x64”，但 1.3.0 和 1.3.1 发布页没有 Intel Mac 安装文件。',
        ],
        note: '2026年12月25日阅读；PromptQuorum 未安装或测试 Memmy。',
      },
      overview: {
        id: 'what-is-memmy',
        title: '什么是 Memmy Agent？',
        content: [
          '**一个应用包含两部分：执行任务的智能体，以及供其他智能体使用的记忆层。** 经你授权后，它读取其他工具保存在本机的历史记录，整理为记忆、经验、项目知识和可复用技能。',
          '代码以 MIT 许可公开在 [GitHub](https://github.com/MemTensor/memmy-agent/blob/main/README.zh-CN.md)。已连接的工具通过逐个安装的钩子、插件或技能获得记忆。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**桌面端下载安装包，Linux 提供命令行版本。**'],
        columns: ['选项', '获取途径'],
        rows: [
          {
            '选项': 'Mac（Apple Silicon）',
            '获取途径': '[GitHub 发布页](https://github.com/MemTensor/memmy-agent/releases)或 [memmy.bot](https://memmy.bot/cn/) 的 DMG',
          },
          {
            '选项': 'Windows 64 位',
            '获取途径': '同样位置的 EXE 安装包',
          },
          {
            '选项': 'Linux x64 或 arm64',
            '获取途径': '`curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash`',
          },
          {
            '选项': '官网',
            '获取途径': '[memmy.bot](https://memmy.bot/cn/)',
          },
          {
            '选项': '隐私说明',
            '获取途径': '[memmy.bot/privacy](https://memmy.bot/privacy/)',
          },
          {
            '选项': '源代码',
            '获取途径': '[GitHub](https://github.com/MemTensor/memmy-agent)',
          },
        ],
        note: '安装免费，付费方案价格未公布。README 称新账户每月获得 1,000 免费积分，用完后可申请升级或改用自己的密钥。中国大陆版与海外版登录方式不同。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: ['**需要几百 MB 的下载空间和一个可调用的模型。**'],
        columns: ['项目', '资料中的说法'],
        rows: [
          {
            '项目': 'macOS',
            '资料中的说法': '12 及以上（官网）',
          },
          {
            '项目': 'Windows',
            '资料中的说法': '10 及以上；电脑历史功能需 Windows 11',
          },
          {
            '项目': '安装包大小',
            '资料中的说法': 'Mac 版约 450 MB，Windows 版约 320 MB',
          },
          {
            '项目': 'Linux',
            '资料中的说法': 'systemd 用户会话及较新的 Node.js 22/24/26',
          },
          {
            '项目': '模型',
            '资料中的说法': '账户积分、服务商密钥或本地服务',
          },
          {
            '项目': '向量模型',
            '资料中的说法': '自带密钥时默认使用本地小模型',
          },
        ],
        note: '开发方未公布内存或显卡最低要求。若运行本地大模型，需另行满足其硬件需求。',
      },
      features: {
        id: 'key-features',
        title: '资料中可确认的功能',
        content: ['**以下内容来自文档，未经测试。**'],
        items: [
          '**跨智能体记忆**：导入历史对话，启动时或每小时扫描新内容。',
          '**首次授权分三档**：拒绝、仅扫描、全部允许。',
          '**电脑历史**（开启前不记录）把应用和网页活动生成摘要。',
          '**知识库**用于文档；需要账户，文件会上传。',
          '**数据控制**：删除单条记忆，导出或清空本地数据库。',
          '**开发者接口**：`memmy` 命令行、记忆 CLI，以及 `memmy serve` 提供的 OpenAI 兼容 API。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**默认情况下记忆和设置留在本机。** [文档](https://memmy.bot/docs/security/security/)补充：云端模型会收到请求所需内容（含电脑历史摘要），知识库文件会上传处理。',
          '使用自己的 API 密钥时，隐私说明称请求直接发给服务商，不经过开发方；使用账户时其代理位于中间。即使关闭数据共享，仍会收集启动次数等基本统计。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发方说明；我们未检查网络流量，也未审计代码。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁用',
        items: [
          '**在多个编程智能体间切换的开发者**，希望项目决策随之迁移。',
          '**自带密钥或本地服务**、不启用账户功能的用户。',
          '**愿意先检查权限**，再让智能体读取历史或编辑文件的人。',
        ],
      },
      limits: {
        id: 'limits',
        title: '局限与未确认事项',
        items: [
          '**检索超时**：用户反馈（[issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112)）记忆检索固定 8 秒后中断，慢速模型会受影响。',
          '**登录方式**：条款称中国大陆版用手机号，海外版用邮箱。',
          '**未公布**：升级价格与最低硬件要求。',
          '**争议管辖**：条款适用中国大陆法律。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: ['应用', '支持平台', '价格／许可证', '主要区别'],
        rows: [
          {
            '应用': '[LongMemory](/zh/power-local-llm/longmemory-review)',
            '支持平台': 'Mac, Windows, Linux',
            '价格／许可证': '免费／Apache-2.0',
            '主要区别': '接入自有工具的记忆存储',
          },
          {
            '应用': '[Letta](/zh/power-local-llm/letta-review)',
            '支持平台': 'Mac, Windows, Linux',
            '价格／许可证': '免费增值／Apache 2.0',
            '主要区别': '面向有状态智能体的框架',
          },
          {
            '应用': '[Locul](/zh/power-local-llm/locul-review)',
            '支持平台': 'Mac, Windows',
            '价格／许可证': '免费增值／专有',
            '主要区别': '带笔记记忆的定时机器人',
          },
          {
            '应用': '[Rowboat](/zh/power-local-llm/rowboat-review)',
            '支持平台': 'Mac, Windows, Linux, iOS, Web',
            '价格／许可证': '免费／Apache-2.0',
            '主要区别': '围绕邮件、会议和笔记的助手',
          },
        ],
        note: '按需要记住的内容选择；均未与 Memmy 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '必须注册账户吗？',
            a: '不必。欢迎页可以不注册，直接使用自己的模型 API 密钥。',
          },
          {
            q: '能配合本地模型吗？',
            a: '源代码把 Ollama、LM Studio、vLLM 定义为本地提供方。我们未验证记忆功能在其上的表现。',
          },
          {
            q: '退出登录会删除记忆吗？',
            a: '不会。文档说明对话和记忆保留在本机，删除是单独的操作。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Memmy Agent 是一个近期持续发布版本的开源项目，让多个 AI 工具共享记忆，读取前需要授权。如果提示词不应经过开发方，请使用自己的密钥或本地服务，保持数据共享关闭，并在让它收集敏感历史前先阅读那条未解决的安全反馈。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Memmy 官网](https://memmy.bot/cn/) — 功能、下载与系统版本，2026年12月25日阅读。',
          '[GitHub 仓库](https://github.com/MemTensor/memmy-agent)与[发布页](https://github.com/MemTensor/memmy-agent/releases) — README、许可证、1.3.1 版本。',
          '[数据与隐私文档](https://memmy.bot/docs/security/security/)。',
          '[隐私说明](https://memmy.bot/privacy/)与[服务条款](https://memmy.bot/terms/)，2026年6月16日生效。',
          '[issue 463](https://github.com/MemTensor/memmy-agent/issues/463)与[issue 1112](https://github.com/MemTensor/memmy-agent/issues/1112) — 用户反馈。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LongMemory](/zh/power-local-llm/longmemory-review) — 接入自有工具的记忆引擎。',
          '[Letta](/zh/power-local-llm/letta-review) — 构建有长期记忆的智能体。',
          '[Locul](/zh/power-local-llm/locul-review) — 带定时机器人的桌面助手。',
          '[Rowboat](/zh/power-local-llm/rowboat-review) — 面向工作背景的开源助手。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具总目录.',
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
    heroImage: '/images/memmy-agent-review-hero-ko.webp',
    title: 'Memmy Agent 리뷰: 계정 모드는 내용을 저장할 수 있습니다',
    seoTitle: 'Memmy Agent 리뷰: 계정 모드의 저장에 주의',
    intro: 'Memmy는 [MemTensor](https://memmy.bot/)가 공개한 MIT 라이선스 무료 데스크톱 에이전트로, Claude Code, Codex, Cursor 등과의 대화에서 공유 기억을 만듭니다. 이 글은 웹사이트, GitHub, 문서, 개인정보 고지와 약관을 2026년 12월 25일에 읽고 작성했으며, PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Memmy Agent는 기억을 내 컴퓨터에 두지만 계정 모드에서는 프롬프트가 개발사를 거칩니다. 설치 방법, 데이터 흐름, 미해결 사항을 정리합니다.',
    twitterDescription: 'Memmy Agent는 AI 도구에 공유 기억을 줍니다. 계정 모드와 자체 키는 데이터를 다르게 처리합니다.',
    audience: '여러 AI 도구를 오가며 기억을 공유하고 싶고, 기억과 프롬프트가 어디로 가는지 알아야 하는 분을 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Memmy Agent 리뷰',
    targetKeywords: [
      'memmy agent',
      'memmy 후기',
      'memmy 기억 에이전트',
      'claude code codex 기억 공유',
      'memtensor memmy',
      'ai 에이전트 로컬 메모리',
      'memmy 개인정보',
    ],
    current_models_mentioned: ['DeepSeek', 'Claude', 'GPT'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**Memmy Agent는 여러 AI 도구에서 나눈 내용을 하나의 기억으로 모아 기본적으로 내 컴퓨터에 둡니다.** **첫 화면의 선택이 중요합니다. Memmy 계정과 본인 API 키는 프롬프트가 지나는 길이 다릅니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Memmy Agent는 로컬에서 동작합니까?',
        answer: '기억 데이터베이스는 기본적으로 로컬입니다. 모델 호출은 설정에 따라 다르며, 본인 키는 공급사로 직접, Memmy 계정은 개발사의 프록시를 거칩니다([개인정보 고지](https://memmy.bot/privacy/en/)).',
        bullets: [
          'Apple Silicon Mac과 64비트 Windows용 설치 파일을 제공합니다.',
          '설치는 무료이며 새 계정은 매달 1,000 크레딧을 받습니다.',
          '모델 키나 엔드포인트가 있으면 계정은 선택 사항입니다.',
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
        label: 'Memmy Agent를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Memmy Agent란 무엇입니까?',
        anchor: 'what-is-memmy',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '자료로 확인되는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '한계와 미확인 사항',
        anchor: 'limits',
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
        label: '총평',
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
            text: 'Memmy Agent는 다른 AI 도구의 대화 기록을 가져와 배운 내용을 공유하게 하는 데스크톱 AI 에이전트이자 기억 서비스입니다.',
          },
          {
            type: 'plain-terms',
            text: '새 도구마다 프로젝트를 다시 설명하는 대신, Memmy가 지난 대화를 읽고 필요한 배경을 다음 도구에 넘깁니다.',
          },
        ],
        items: [
          '현재 버전은 1.3.1이며 2026년 12월 24일에 공개되었습니다([릴리스](https://github.com/MemTensor/memmy-agent/releases)).',
          'Claude Code, Codex, Cursor, OpenCode, OpenClaw, Hermes, DeepSeek Harness 등과 연결됩니다.',
          '기억, 설정, 작업 공간은 기본적으로 `~/.memmy`에 저장됩니다.',
          'Ollama, LM Studio, vLLM 같은 로컬 서버가 [소스 코드](https://github.com/MemTensor/memmy-agent/blob/main/App/memmy-agent/src/providers/registry.ts)에 공급자로 정의되어 있습니다.',
          '개발사는 약관에 따르면 Memory Tensor (Shanghai) Technology Co., Ltd.입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공개 문서와 코드에 근거합니다. 실행하지 않았으므로 기억 품질과 안정성은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Memmy Agent를 설치하기 전에',
        content: '**첫 실행 전에 본인 키와 Memmy 계정 중 무엇을 쓸지 정하십시오. 개인정보 조건이 다릅니다.**',
        items: [
          '눈에 잘 띄지 않는 점: 계정을 쓰면 요청이 개발사의 모델 프록시를 거치고 내용이 저장될 수 있으며, 일부 계정 데이터는 중국 내 서버에 동기화될 수 있습니다([약관](https://memmy.bot/terms/en/) 9조).',
          '설정 확인: "Share data"는 기본 꺼짐입니다. 켜면 대화와 기억 데이터가 모델 학습에 쓰일 수 있습니다([고지](https://memmy.bot/privacy/en/)).',
          '주의: 에이전트는 파일을 바꾸고 명령을 실행할 수 있으며, 다른 도구를 연결하면 그 도구의 설정 파일이 수정될 수 있습니다([약관](https://memmy.bot/terms/en/)).',
          '미해결 제보: [이슈 463](https://github.com/MemTensor/memmy-agent/issues/463)(2026년 9월)은 토큰이 없으면 웹 페이지가 로컬 기억 검색에 접근할 수 있다고 말합니다. 확인 당시 답변이 없었고 최신 빌드는 점검하지 않았습니다.',
          '플랫폼 공백: 웹사이트는 "Mac x64"를 제공하지만 1.3.0과 1.3.1 릴리스에는 Intel Mac 파일이 없습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 Memmy를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-memmy',
        title: 'Memmy Agent란 무엇입니까?',
        content: [
          '**한 앱에 작업을 수행하는 에이전트와 다른 에이전트용 기억 계층이 함께 있습니다.** 허용하면 다른 도구가 컴퓨터에 저장한 기록을 읽어 기억, 경험, 프로젝트 지식, 재사용 스킬로 정리합니다.',
          '코드는 [GitHub](https://github.com/MemTensor/memmy-agent)에 MIT 라이선스로 공개되어 있습니다. 연결한 도구는 도구별로 설치하는 훅, 플러그인, 스킬을 통해 기억을 받습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: ['**데스크톱은 설치 파일을 받고, Linux는 명령줄 버전을 씁니다.**'],
        columns: ['항목', '받는 방법'],
        rows: [
          {
            '항목': 'Mac (Apple Silicon)',
            '받는 방법': '[GitHub 릴리스](https://github.com/MemTensor/memmy-agent/releases) 또는 [memmy.bot](https://memmy.bot/)의 DMG',
          },
          {
            '항목': 'Windows 64비트',
            '받는 방법': '같은 곳의 EXE 설치 파일',
          },
          {
            '항목': 'Linux x64/arm64',
            '받는 방법': '`curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash`',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[memmy.bot](https://memmy.bot/)',
          },
          {
            '항목': '개인정보 고지',
            '받는 방법': '[memmy.bot/privacy](https://memmy.bot/privacy/en/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[GitHub](https://github.com/MemTensor/memmy-agent)',
          },
        ],
        note: '설치는 무료이며 유료 요금제 가격은 공개되지 않았습니다. README에 따르면 새 계정은 매달 1,000 무료 크레딧을 받고, 이후에는 업그레이드를 신청하거나 본인 키를 씁니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: ['**수백 MB의 다운로드와 호출할 모델이 필요합니다.**'],
        columns: ['항목', '자료의 설명'],
        rows: [
          {
            '항목': 'macOS',
            '자료의 설명': '12 이상(웹사이트)',
          },
          {
            '항목': 'Windows',
            '자료의 설명': '10 이상, Computer History는 Windows 11',
          },
          {
            '항목': '다운로드 크기',
            '자료의 설명': 'Mac DMG 약 450 MB, Windows 약 320 MB',
          },
          {
            '항목': 'Linux',
            '자료의 설명': 'systemd 사용자 세션과 최신 Node.js 22, 24, 26',
          },
          {
            '항목': '모델',
            '자료의 설명': '계정 크레딧, 공급사 키, 로컬 서버',
          },
          {
            '항목': '임베딩',
            '자료의 설명': '본인 키 사용 시 소형 로컬 모델이 기본',
          },
        ],
        note: '개발사는 RAM이나 그래픽 카드 최소 사양을 공개하지 않았습니다. 로컬 언어 모델은 별도의 요구 사양이 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '자료로 확인되는 기능',
        content: ['**아래 항목은 문서에 있는 내용이며 테스트하지 않았습니다.**'],
        items: [
          '**에이전트 간 기억**: 과거 대화를 가져오고 시작할 때나 매시간 새 대화를 확인.',
          '**첫 동의는 3단계**: 거부, 스캔만, 모두 허용.',
          '**Computer History**(켜기 전에는 기록 안 함)는 앱과 웹 활동을 요약.',
          '**지식 베이스**는 문서용이며 계정이 필요하고 파일이 업로드됩니다.',
          '**데이터 관리**: 기억 삭제, 로컬 DB 내보내기와 비우기.',
          '**개발자용**: `memmy` 명령줄, 메모리 CLI, `memmy serve`의 OpenAI 호환 API.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**기본적으로 기억과 설정은 내 컴퓨터에 남습니다.** [문서](https://memmy.bot/docs/security/security/)에 따르면 클라우드 모델은 요청에 필요한 내용(Computer History 요약 포함)을 받고, 지식 베이스 파일은 업로드됩니다.',
          '본인 API 키를 쓰면 고지에 따라 요청이 개발사를 거치지 않고 공급사로 직접 갑니다. 계정을 쓰면 개발사의 프록시가 중간에 있습니다. 데이터 공유를 꺼도 실행 횟수 같은 기본 통계는 수집됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발사의 설명이며 네트워크 트래픽이나 코드를 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**코딩 에이전트를 바꿔 쓰는 개발자**로 프로젝트 결정을 이어 가고 싶은 분.',
          '**본인 키나 로컬 서버를 쓰고** 계정 기능을 끄는 분.',
          '에이전트가 기록을 읽거나 파일을 바꾸기 전에 **권한을 확인할 분**.',
        ],
      },
      limits: {
        id: 'limits',
        title: '한계와 미확인 사항',
        items: [
          '**검색 시간 제한**: 사용자 제보([이슈 1112](https://github.com/MemTensor/memmy-agent/issues/1112))에 따르면 기억 검색이 고정 8초에서 중단되어 느린 모델에 영향이 있습니다.',
          '**로그인**: 약관상 해외판은 이메일, 중국 본토판은 전화번호로 로그인합니다. 한국에서는 해외판인지 확인하십시오.',
          '**비공개**: 업그레이드 가격과 최소 하드웨어 사양.',
          '**분쟁**: 약관은 중국 본토법을 따릅니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[LongMemory](/ko/power-local-llm/longmemory-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '직접 연결하는 기억 저장소',
          },
          {
            '앱': '[Letta](/ko/power-local-llm/letta-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / Apache 2.0',
            '핵심 차이': '상태를 유지하는 에이전트 프레임워크',
          },
          {
            '앱': '[Locul](/ko/power-local-llm/locul-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '부분 유료 / 독점',
            '핵심 차이': '노트를 기억하는 예약 봇',
          },
          {
            '앱': '[Rowboat](/ko/power-local-llm/rowboat-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS, Web',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '이메일·회의·노트 중심 비서',
          },
        ],
        note: '무엇을 기억시킬지에 따라 고르십시오. Memmy와 비교 테스트한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '계정이 필요합니까?',
            a: '아닙니다. 첫 화면에서 가입 없이 본인 모델 API 키를 쓸 수 있습니다.',
          },
          {
            q: '로컬 모델로 사용할 수 있습니까?',
            a: '소스 코드는 Ollama, LM Studio, vLLM을 로컬 공급자로 정의합니다. 기억 기능의 동작은 확인하지 않았습니다.',
          },
          {
            q: '로그아웃하면 기억이 삭제됩니까?',
            a: '아닙니다. 문서에 따르면 대화와 기억은 컴퓨터에 남고 삭제는 별도 작업입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Memmy Agent는 AI 도구에 공통 기억을 주는, 최근에도 릴리스가 이어지는 오픈소스 프로젝트이며 읽기 전에 동의를 받습니다. 프롬프트가 개발사를 거치면 안 된다면 본인 키나 로컬 서버를 쓰고, 데이터 공유는 끈 채, 민감한 기록을 수집하게 하기 전에 미해결 보안 제보를 읽으십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Memmy 웹사이트](https://memmy.bot/) — 기능, 다운로드, 시스템 버전(2026년 12월 25일 확인).',
          '[GitHub 저장소](https://github.com/MemTensor/memmy-agent)와 [릴리스](https://github.com/MemTensor/memmy-agent/releases) — README, 라이선스, 1.3.1.',
          '[데이터 및 개인정보 문서](https://memmy.bot/docs/security/security/).',
          '[개인정보 고지](https://memmy.bot/privacy/en/)와 [약관](https://memmy.bot/terms/en/), 2026년 6월 16일 시행.',
          '[이슈 463](https://github.com/MemTensor/memmy-agent/issues/463)과 [이슈 1112](https://github.com/MemTensor/memmy-agent/issues/1112) — 사용자 제보.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[LongMemory](/ko/power-local-llm/longmemory-review) — 직접 연결하는 기억 엔진.',
          '[Letta](/ko/power-local-llm/letta-review) — 장기 기억을 가진 에이전트 구축.',
          '[Locul](/ko/power-local-llm/locul-review) — 예약 봇이 있는 데스크톱 비서.',
          '[Rowboat](/ko/power-local-llm/rowboat-review) — 업무 맥락을 다루는 오픈소스 비서.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
