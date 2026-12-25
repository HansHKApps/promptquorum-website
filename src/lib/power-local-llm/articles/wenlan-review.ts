// Wenlan Review
// Slug: wenlan-review
// Sources read 2026-12-25, no hands-on testing: https://wenlan.app/ , https://wenlan.app/download , https://github.com/wenlan-app/wenlan , https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md , https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md , https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3
// Facts and notes: docs/name-search-facts/wenlan.md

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
    originalSource: 'https://wenlan.app/',
    nugget: {
      angle: 'automatic Steep, if turned on, reads coding agent chats',
      fact: 'Automatic Steep is off on new installs; if turned on, Wenlan also reads Claude Code and Codex notes and conversations, and a cloud model you choose receives the text it works on.',
      sourceUrl: 'https://github.com/wenlan-app/wenlan#data-and-privacy',
      readDate: '2026-12-25',
    },
    title: 'Wenlan: Auto Steep, Once On, Reads Your Agent Chats',
    seoTitle: 'Wenlan: Auto Steep, Once On, Reads Your Agent Chats',
    intro: '[Wenlan](https://wenlan.app/) is a free, open-source memory and knowledge base shared between you and AI agents such as Claude Code and Codex. Version v0.24.3 was released on 25 December 2026. This review is based on the official site, the [repository](https://github.com/wenlan-app/wenlan) and its privacy document; PromptQuorum has not installed or tested Wenlan.',
    metaDescription: 'Wenlan shares one memory across coding agents. Automatic Steep is off by default; turned on, it reads Claude Code and Codex chats. Privacy and setup.',
    twitterDescription: 'Wenlan review: one local memory for coding agents. What automatic Steep reads once you turn it on.',
    audience: 'People who use more than one AI coding tool and want them to share decisions without losing track of where data goes.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Wenlan Review',
    targetKeywords: [
      'wenlan',
      'wenlan review',
      'ai agent memory local',
      'claude code shared memory',
      'codex memory mcp',
      'llm wiki',
      'markdown knowledge base for agents',
    ],
    current_models_mentioned: ['bge-base-en-v1.5', 'Qwen3.5 4B', 'Qwen3.5 9B'],
    current_hardware_mentioned: ['Mac', 'Windows', 'Linux', 'Apple Silicon'],
    leadAnswerBlock: '**Wenlan keeps one set of notes, rules and source-cited pages that several AI tools can use.** **Its optional automatic Steep also reads Claude Code and Codex conversations once you turn it on.**',
    quickAnswerTop: {
      en: {
        question: 'Does Wenlan send your agent chats to the cloud?',
        answer: 'Not by default. Per the README, automatic Steep is off on new installs; if you turn it on with a cloud model, that model receives the text it works on.',
        bullets: [
          'Pages are Markdown files on your computer.',
          'No API key is needed for search.',
          'Desktop apps for macOS, Windows and Linux.',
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
        label: 'Before You Install Wenlan',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Wenlan?',
        anchor: 'what-is-wenlan',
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
        label: 'What the Sources Describe',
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
            text: 'Wenlan is a local service, desktop app and command line that turn notes and agent memories into pages that cite their sources.',
          },
          {
            type: 'plain-terms',
            text: 'Tell one AI tool a decision, and another one can find it later and quote where it came from.',
          },
        ],
        items: [
          'Maintenance: v0.24.3 came out on 25 December 2026, so no stale-project warning applies.',
          'Maturity: still before version 1.0.',
          'License: Apache 2.0 for the runtime and tools, AGPL-3.0 for the desktop app.',
          'Price: free.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the website, repository documents and releases. PromptQuorum ran nothing and checked no retrieval scores.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Wenlan',
        content: '**Look at what gets read, what leaves the machine and what is unsigned.**',
        items: [
          'Automatic Steep: off on new installs; `wenlan steep disable` turns it off again.',
          'Cloud tools: an agent may send what it reads from Wenlan to its own provider.',
          'Network: per the [privacy document](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md), the app downloads a search model once and checks for updates.',
          'Signing: the macOS app is signed and notarized; the Windows installer is not signed yet.',
          'Alternative: [Basic Memory](/power-local-llm/basic-memory-review) if you only want Markdown memory over MCP.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Wenlan.',
      },
      overview: {
        id: 'what-is-wenlan',
        title: 'What Is Wenlan?',
        content: [
          '**Wenlan describes itself as a shared brain for you, your team and your agents.** It is maintained by Qi-Xuan Lu on [GitHub](https://github.com/wenlan-app/wenlan) and written in Rust with a Tauri desktop app.',
          'It can import files, folders, Obsidian or Logseq vaults, web links and ChatGPT or Claude exports.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**Choose the desktop download or one terminal command.**'],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Desktop',
            'How to get it': '[Download page](https://wenlan.app/download): macOS (Apple silicon), Windows x64, Linux x64',
          },
          {
            Option: 'Terminal',
            'How to get it': '`npx -y wenlan setup` (needs Node.js)',
          },
          {
            Option: 'Website',
            'How to get it': '[wenlan.app](https://wenlan.app/)',
          },
          {
            Option: 'Privacy',
            'How to get it': '[Privacy document](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/wenlan-app/wenlan](https://github.com/wenlan-app/wenlan)',
          },
        ],
        note: 'For Windows, the project says to confirm the download came from the official Releases page before accepting the SmartScreen warning.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        itemHeadings: true,
        content: [
          '**Requirements depend on the platform; no memory figure is published in the documents we read.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'macOS',
            'What the sources say': 'Apple silicon',
          },
          {
            Item: 'Linux desktop',
            'What the sources say': 'x64 with glibc 2.39 or newer and WebKitGTK 4.1',
          },
          {
            Item: 'First start',
            'What the sources say': 'Internet, to download a search model of about 210 MB',
          },
          {
            Item: 'Optional models',
            'What the sources say': 'Qwen3.5 4B or 9B on device, Ollama, LM Studio or a cloud provider',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'What the Sources Describe',
        items: [
          '**Cited pages.** Wenlan compares words to check citations and refuses an AI-written page when most of them do not match; the project says a match is not proof.',
          '**Rules and skills.** Written to other connected tools.',
          '**Page control.** Lock a page so AI changes wait for your approval, and restore earlier versions.',
          '**Teams.** A server you run, sharing only the pages you pick.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The library stays on your computer by default, and usage statistics are off, according to the project.** Experimental web access, off until you enable it, lets web AI apps reach your library through a relay at wenlan.app. The [privacy document](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) also notes that remote images inside pages load from their own hosts. PromptQuorum has not inspected network traffic.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Retrieval quality.** The published benchmark scores are the project’s own and measure retrieval, not answer quality.',
          '**Non-English content.** The documentation says the search embedding model is English.',
          '**Security review.** We found no statement about an outside audit.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers using several agents** who repeat the same decisions.',
          '**Note keepers** who want sourced pages as plain Markdown.',
          '**Not for** people who want a mature 1.0 product or an Intel Mac app.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[Basic Memory](/power-local-llm/basic-memory-review)',
            Platforms: 'Mac, Windows, Linux, Web',
            'Price / license': 'Freemium / AGPL-3.0',
            'Key difference': 'Markdown memory served over MCP, optional paid sync',
          },
          {
            App: '[Mem0](/power-local-llm/mem0-review)',
            Platforms: 'Mac, Linux, Windows, self-hosted',
            'Price / license': 'Freemium / Apache-2.0',
            'Key difference': 'Memory layer for developers as library or server',
          },
          {
            App: '[claude-mem](/power-local-llm/claude-mem-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / Apache-2.0',
            'Key difference': 'Session memory for coding agents',
          },
        ],
        note: 'Check current price, license and platforms on each app\'s own page; none of these was tested against Wenlan.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Wenlan need an API key?',
            a: 'No, according to the project; search runs with a local embedding model.',
          },
          {
            q: 'Can it use my Obsidian vault?',
            a: 'Yes, it can follow a vault, and notes stay unedited unless you allow it.',
          },
          {
            q: 'Where is the data?',
            a: 'Pages are under `~/.wenlan`; the database sits in the operating system’s application data folder.',
          },
          {
            q: 'Does an Intel Mac work?',
            a: 'The documentation says there is no supported complete runtime for Intel Macs.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Wenlan is an ambitious, frequently released attempt to give several agents one inspectable memory. Its documentation is detailed about network use. Keep automatic Steep off until you have decided which model may read your agent conversations, and expect changes before version 1.0.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Official website: wenlan.app](https://wenlan.app/) — read 25 December 2026.',
          '[Download page: wenlan.app/download](https://wenlan.app/download) — read 25 December 2026.',
          '[README and documentation: wenlan-app/wenlan](https://github.com/wenlan-app/wenlan) — read 25 December 2026.',
          '[Privacy information: docs/PRIVACY.md](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) — read 25 December 2026.',
          '[Documentation: docs/setup-and-data.md](https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md) — read 25 December 2026.',
          '[Release page: v0.24.3](https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3) — read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Basic Memory: Review](/power-local-llm/basic-memory-review)',
          '[Mem0: Review](/power-local-llm/mem0-review)',
          '[claude-mem: Review](/power-local-llm/claude-mem-review)',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Wenlan: Auto Steep, Once On, Reads Your Agent Chats',
      description: 'Wenlan shares one memory across coding agents. Automatic Steep is off by default; turned on, it reads Claude Code and Codex chats. Privacy and setup.',
      url: 'https://www.promptquorum.com/power-local-llm/wenlan-review',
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
        audienceType: 'Developers who use several AI coding agents and want one shared memory',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Wenlan',
        },
        {
          '@type': 'Thing',
          name: 'AI agent memory',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Markdown knowledge base',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/wenlan-review',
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
          name: 'Wenlan Review',
          item: 'https://www.promptquorum.com/power-local-llm/wenlan-review',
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
    title: 'Wenlan: Steep liest Agenten-Chats erst nach Opt-in',
    seoTitle: 'Wenlan: Steep liest Agenten-Chats erst nach Opt-in',
    intro: '[Wenlan](https://wenlan.app/) ist ein kostenloses Open-Source-Gedächtnis mit Wissensbasis, das Sie mit KI-Agenten wie Claude Code und Codex teilen. Version v0.24.3 erschien am 25. Dezember 2026. Die Rezension stützt sich auf die offizielle Seite, das [Repository](https://github.com/wenlan-app/wenlan) und das Datenschutzdokument; PromptQuorum hat Wenlan nicht installiert oder getestet.',
    metaDescription: 'Wenlan teilt ein Gedächtnis zwischen Coding-Agenten. Automatisches Steep ist aus; aktiviert liest es Claude-Code- und Codex-Chats. Datenschutz, Setup.',
    twitterDescription: 'Wenlan: ein lokales Gedächtnis für Coding-Agenten. Was automatisches Steep nach dem Einschalten liest.',
    audience: 'Wer mehrere KI-Programmierwerkzeuge nutzt und Entscheidungen teilen will, ohne den Überblick über die Datenwege zu verlieren.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Wenlan Rezension',
    targetKeywords: [
      'wenlan',
      'wenlan rezension',
      'ki agenten gedächtnis lokal',
      'claude code gemeinsames gedächtnis',
      'codex memory mcp',
      'llm wiki',
      'markdown wissensbasis für agenten',
    ],
    current_models_mentioned: ['bge-base-en-v1.5', 'Qwen3.5 4B', 'Qwen3.5 9B'],
    current_hardware_mentioned: ['Mac', 'Windows', 'Linux', 'Apple Silicon'],
    leadAnswerBlock: '**Wenlan hält Notizen, Regeln und belegte Seiten bereit, die mehrere KI-Werkzeuge nutzen können.** **Das optionale automatische Steep liest nach dem Einschalten auch Gespräche aus Claude Code und Codex.**',
    quickAnswerTop: {
      de: {
        question: 'Sendet Wenlan Ihre Agenten-Chats in die Cloud?',
        answer: 'Nicht standardmäßig. Laut README ist automatisches Steep bei Neuinstallationen aus; mit einem Cloud-Modell erhält dieses den verarbeiteten Text.',
        bullets: [
          'Seiten sind Markdown-Dateien auf Ihrem Rechner.',
          'Die Suche braucht keinen API-Schlüssel.',
          'Desktop-Apps für macOS, Windows und Linux.',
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
        label: 'Bevor Sie Wenlan installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Wenlan?',
        anchor: 'what-is-wenlan',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Was die Quellen beschreiben',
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
        label: 'Für wen es geeignet ist',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Wenlan besteht aus lokalem Dienst, Desktop-App und Kommandozeile und macht aus Notizen und Agenten-Erinnerungen belegte Seiten.',
          },
          {
            type: 'plain-terms',
            text: 'Sie nennen einem KI-Werkzeug eine Entscheidung, ein anderes findet sie später und nennt die Herkunft.',
          },
        ],
        items: [
          'Pflege: v0.24.3 erschien am 25. Dezember 2026, daher keine Warnung vor veralteten Projekten.',
          'Reifegrad: noch vor Version 1.0.',
          'Lizenz: Apache 2.0 für Laufzeit und Werkzeuge, AGPL-3.0 für die Desktop-App.',
          'Preis: kostenlos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Repository-Dokumente und Releases. PromptQuorum hat nichts ausgeführt und keine Suchwerte geprüft.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Wenlan installieren',
        content: '**Prüfen Sie, was gelesen wird, was den Rechner verlässt und was unsigniert ist.**',
        items: [
          'Automatisches Steep: bei Neuinstallationen aus; `wenlan steep disable` schaltet es wieder ab.',
          'Cloud-Werkzeuge: Ein Agent kann aus Wenlan Gelesenes an seinen eigenen Anbieter senden.',
          'Netzwerk: Laut [Datenschutzdokument](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) lädt die App einmalig ein Suchmodell und prüft auf Updates.',
          'Signatur: Die macOS-App ist signiert und notarisiert, der Windows-Installer noch nicht signiert.',
          'Alternative: [Basic Memory](/de/power-local-llm/basic-memory-review), wenn Sie nur Markdown-Gedächtnis über MCP wollen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Wenlan nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-wenlan',
        title: 'Was ist Wenlan?',
        content: [
          '**Wenlan beschreibt sich als gemeinsames Gehirn für Sie, Ihr Team und Ihre Agenten.** Gepflegt wird es von Qi-Xuan Lu auf [GitHub](https://github.com/wenlan-app/wenlan), geschrieben in Rust mit einer Tauri-Desktop-App.',
          'Importiert werden Dateien, Ordner, Obsidian- oder Logseq-Vaults, Weblinks sowie Exporte aus ChatGPT oder Claude.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: ['**Wahlweise Desktop-Download oder ein Befehl im Terminal.**'],
        columns: ['Option', 'So bekommen Sie es'],
        rows: [
          {
            Option: 'Desktop',
            'So bekommen Sie es': '[Download-Seite](https://wenlan.app/download): macOS (Apple Silicon), Windows x64, Linux x64',
          },
          {
            Option: 'Terminal',
            'So bekommen Sie es': '`npx -y wenlan setup` (benötigt Node.js)',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[wenlan.app](https://wenlan.app/)',
          },
          {
            Option: 'Datenschutz',
            'So bekommen Sie es': '[Datenschutzdokument](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/wenlan-app/wenlan](https://github.com/wenlan-app/wenlan)',
          },
        ],
        note: 'Unter Windows soll man laut Projekt prüfen, dass der Download von der offiziellen Releases-Seite stammt, bevor man die SmartScreen-Warnung bestätigt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Die Voraussetzungen hängen von der Plattform ab; eine Speicherangabe fehlt in den gelesenen Dokumenten.**',
        ],
        columns: ['Punkt', 'Angaben der Quellen'],
        rows: [
          {
            Punkt: 'macOS',
            'Angaben der Quellen': 'Apple Silicon',
          },
          {
            Punkt: 'Linux-Desktop',
            'Angaben der Quellen': 'x64 mit glibc 2.39 oder neuer und WebKitGTK 4.1',
          },
          {
            Punkt: 'Erster Start',
            'Angaben der Quellen': 'Internet für das Suchmodell von rund 210 MB',
          },
          {
            Punkt: 'Optionale Modelle',
            'Angaben der Quellen': 'Qwen3.5 4B oder 9B auf dem Gerät, Ollama, LM Studio oder ein Cloud-Anbieter',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Was die Quellen beschreiben',
        items: [
          '**Belegte Seiten.** Wenlan prüft Zitate per Wortvergleich und lehnt eine KI-Seite ab, wenn die meisten nicht passen; laut Projekt ist ein Treffer kein Beweis.',
          '**Regeln und Skills.** Werden in andere verbundene Werkzeuge geschrieben.',
          '**Kontrolle.** Seiten sperren, damit KI-Änderungen auf Freigabe warten, und frühere Versionen wiederherstellen.',
          '**Teams.** Ein eigener Server, der nur ausgewählte Seiten teilt.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt bleibt die Bibliothek standardmäßig auf Ihrem Rechner, und Nutzungsstatistiken sind aus.** Der experimentelle Webzugriff, erst nach Aktivierung, verbindet Web-KI-Apps über ein Relay von wenlan.app mit Ihrer Bibliothek. Das [Datenschutzdokument](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) weist auch darauf hin, dass entfernte Bilder in Seiten von ihren Servern geladen werden. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Suchqualität.** Die veröffentlichten Benchmark-Werte stammen vom Projekt und messen das Auffinden, nicht die Antwortqualität.',
          '**Nicht-englische Inhalte.** Laut Dokumentation ist das Such-Einbettungsmodell englisch.',
          '**Sicherheitsprüfung.** Ein externes Audit wird nirgends erwähnt.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es geeignet ist',
        items: [
          '**Entwickler mit mehreren Agenten**, die Entscheidungen ständig wiederholen.',
          '**Notizsammler**, die belegte Seiten als Markdown möchten.',
          '**Weniger geeignet**, wenn Sie ein reifes 1.0-Produkt oder eine Intel-Mac-App brauchen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[Basic Memory](/de/power-local-llm/basic-memory-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Freemium / AGPL-3.0',
            'Wichtigster Unterschied': 'Markdown-Gedächtnis über MCP, optional bezahlte Synchronisation',
          },
          {
            App: '[Mem0](/de/power-local-llm/mem0-review)',
            Plattformen: 'Mac, Linux, Windows, selbst gehostet',
            'Preis / Lizenz': 'Freemium / Apache-2.0',
            'Wichtigster Unterschied': 'Gedächtnisschicht für Entwickler als Bibliothek oder Server',
          },
          {
            App: '[claude-mem](/de/power-local-llm/claude-mem-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Apache-2.0',
            'Wichtigster Unterschied': 'Sitzungsgedächtnis für Coding-Agenten',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine davon wurde gegen Wenlan getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Braucht Wenlan einen API-Schlüssel?',
            a: 'Laut Projekt nein; die Suche nutzt ein lokales Einbettungsmodell.',
          },
          {
            q: 'Kann es meinen Obsidian-Vault nutzen?',
            a: 'Ja, es folgt dem Vault; Notizen bleiben unverändert, sofern Sie nichts anderes erlauben.',
          },
          {
            q: 'Wo liegen die Daten?',
            a: 'Seiten unter `~/.wenlan`, die Datenbank im Anwendungsdatenordner des Betriebssystems.',
          },
          {
            q: 'Läuft es auf Intel-Macs?',
            a: 'Laut Dokumentation gibt es für Intel-Macs keine unterstützte vollständige Laufzeit.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Wenlan ist ein ehrgeiziger, häufig aktualisierter Versuch, mehreren Agenten ein einsehbares Gedächtnis zu geben. Die Dokumentation beschreibt die Netzwerknutzung genau. Lassen Sie automatisches Steep aus, bis klar ist, welches Modell Ihre Agentengespräche lesen darf, und rechnen Sie vor Version 1.0 mit Änderungen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Offizielle Website: wenlan.app](https://wenlan.app/) — gelesen am 25. Dezember 2026.',
          '[Download-Seite: wenlan.app/download](https://wenlan.app/download) — gelesen am 25. Dezember 2026.',
          '[README und Dokumentation: wenlan-app/wenlan](https://github.com/wenlan-app/wenlan) — gelesen am 25. Dezember 2026.',
          '[Datenschutzangaben: docs/PRIVACY.md](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) — gelesen am 25. Dezember 2026.',
          '[Dokumentation: docs/setup-and-data.md](https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md) — gelesen am 25. Dezember 2026.',
          '[Release-Seite: v0.24.3](https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3) — gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Basic Memory: Rezension](/de/power-local-llm/basic-memory-review)',
          '[Mem0: Rezension](/de/power-local-llm/mem0-review)',
          '[claude-mem: Rezension](/de/power-local-llm/claude-mem-review)',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Wenlan : activé, le Steep auto lit vos discussions',
    seoTitle: 'Wenlan : activé, le Steep auto lit vos discussions',
    intro: '[Wenlan](https://wenlan.app/) est une mémoire et base de connaissances gratuite et open source, partagée entre vous et des agents IA comme Claude Code et Codex. La version v0.24.3 est sortie le 25 décembre 2026. Cette présentation repose sur le site officiel, le [dépôt](https://github.com/wenlan-app/wenlan) et son document de confidentialité ; PromptQuorum n’a ni installé ni testé Wenlan.',
    metaDescription: 'Wenlan partage une mémoire entre agents de code. Le Steep automatique est désactivé ; activé, il lit vos échanges Claude Code et Codex. Données, setup.',
    twitterDescription: 'Wenlan : une mémoire locale pour vos agents de code. Ce que lit le Steep automatique une fois activé.',
    audience: 'Ceux qui utilisent plusieurs outils de code IA et veulent partager leurs décisions sans perdre de vue la circulation des données.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Wenlan présentation',
    targetKeywords: [
      'wenlan',
      'wenlan avis',
      'mémoire agent ia locale',
      'mémoire partagée claude code',
      'codex mémoire mcp',
      'wiki llm',
      'base de connaissances markdown agents',
    ],
    current_models_mentioned: ['bge-base-en-v1.5', 'Qwen3.5 4B', 'Qwen3.5 9B'],
    current_hardware_mentioned: ['Mac', 'Windows', 'Linux', 'Apple Silicon'],
    leadAnswerBlock: '**Wenlan conserve notes, règles et pages sourcées que plusieurs outils d’IA peuvent utiliser.** **Son Steep automatique, facultatif, lit aussi les conversations Claude Code et Codex une fois activé.**',
    quickAnswerTop: {
      fr: {
        question: 'Wenlan envoie-t-il vos échanges d’agents dans le cloud ?',
        answer: 'Pas par défaut. Selon le README, le Steep automatique est désactivé à l’installation ; avec un modèle cloud, celui-ci reçoit le texte traité.',
        bullets: [
          'Les pages sont des fichiers Markdown sur votre ordinateur.',
          'Aucune clé API pour la recherche.',
          'Applications de bureau pour macOS, Windows et Linux.',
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
        label: 'Avant d’installer Wenlan',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Wenlan ?',
        anchor: 'what-is-wenlan',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Ce que décrivent les sources',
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
        label: 'À qui il convient',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Wenlan associe un service local, une application et une ligne de commande qui transforment notes et mémoires d’agents en pages sourcées.',
          },
          {
            type: 'plain-terms',
            text: 'Vous confiez une décision à un outil IA, un autre la retrouve plus tard et indique d’où elle vient.',
          },
        ],
        items: [
          'Suivi : v0.24.3 date du 25 décembre 2026, aucune alerte de projet à l’abandon.',
          'Maturité : encore avant la version 1.0.',
          'Licences : Apache 2.0 pour le moteur et les outils, AGPL-3.0 pour l’application.',
          'Prix : gratuit.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette page repose sur le site, les documents du dépôt et les versions. PromptQuorum n’a rien exécuté ni vérifié de scores.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Wenlan',
        content: '**Regardez ce qui est lu, ce qui quitte la machine et ce qui n’est pas signé.**',
        items: [
          'Steep automatique : désactivé à l’installation ; `wenlan steep disable` le coupe à nouveau.',
          'Outils cloud : un agent peut envoyer à son fournisseur ce qu’il lit dans Wenlan.',
          'Réseau : selon le [document de confidentialité](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md), l’application télécharge une fois un modèle de recherche et vérifie les mises à jour.',
          'Signature : l’application macOS est signée et notariée ; l’installateur Windows ne l’est pas encore.',
          'Alternative : [Basic Memory](/fr/power-local-llm/basic-memory-review) pour une simple mémoire Markdown via MCP.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Wenlan.',
      },
      overview: {
        id: 'what-is-wenlan',
        title: 'Qu’est-ce que Wenlan ?',
        content: [
          '**Wenlan se décrit comme un cerveau partagé pour vous, votre équipe et vos agents.** Qi-Xuan Lu le maintient sur [GitHub](https://github.com/wenlan-app/wenlan) ; il est écrit en Rust avec une application Tauri.',
          'Il importe fichiers, dossiers, coffres Obsidian ou Logseq, liens web et exports ChatGPT ou Claude.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: ['**Au choix : application de bureau ou une commande dans le terminal.**'],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Bureau',
            'Comment l’obtenir': '[Page de téléchargement](https://wenlan.app/download) : macOS (Apple Silicon), Windows x64, Linux x64',
          },
          {
            Option: 'Terminal',
            'Comment l’obtenir': '`npx -y wenlan setup` (Node.js requis)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[wenlan.app](https://wenlan.app/)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[Document de confidentialité](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/wenlan-app/wenlan](https://github.com/wenlan-app/wenlan)',
          },
        ],
        note: 'Sous Windows, le projet demande de vérifier que le fichier vient de la page Releases officielle avant d’accepter l’alerte SmartScreen.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Les prérequis dépendent du système ; aucune mémoire n’est indiquée dans les documents lus.**',
        ],
        columns: ['Élément', 'Ce qu’indiquent les sources'],
        rows: [
          {
            'Élément': 'macOS',
            'Ce qu’indiquent les sources': 'Apple Silicon',
          },
          {
            'Élément': 'Bureau Linux',
            'Ce qu’indiquent les sources': 'x64 avec glibc 2.39 ou plus et WebKitGTK 4.1',
          },
          {
            'Élément': 'Premier lancement',
            'Ce qu’indiquent les sources': 'Internet pour un modèle de recherche d’environ 210 Mo',
          },
          {
            'Élément': 'Modèles facultatifs',
            'Ce qu’indiquent les sources': 'Qwen3.5 4B ou 9B en local, Ollama, LM Studio ou un fournisseur cloud',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Ce que décrivent les sources',
        items: [
          '**Pages sourcées.** Les citations sont vérifiées par comparaison de mots et une page écrite par l’IA est refusée si la plupart ne correspondent pas ; selon le projet, une correspondance n’est pas une preuve.',
          '**Règles et compétences.** Écrites vers les autres outils connectés.',
          '**Contrôle.** Verrouillez une page pour valider les modifications de l’IA et restaurez d’anciennes versions.',
          '**Équipes.** Votre propre serveur, qui ne partage que les pages choisies.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, la bibliothèque reste sur votre ordinateur par défaut et les statistiques d’usage sont désactivées.** L’accès web expérimental, à activer, relie des applications IA en ligne à votre bibliothèque via un relais de wenlan.app. Le [document de confidentialité](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) signale aussi que les images distantes des pages sont chargées depuis leurs serveurs. PromptQuorum n’a pas inspecté le trafic.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité de la recherche.** Les scores publiés sont ceux du projet et mesurent la récupération, pas la qualité des réponses.',
          '**Contenus non anglais.** La documentation indique que le modèle d’encodage est anglais.',
          '**Audit de sécurité.** Aucun audit externe n’est mentionné.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Développeurs à plusieurs agents** qui répètent les mêmes décisions.',
          '**Preneurs de notes** voulant des pages sourcées en Markdown.',
          '**Peu adapté** si vous voulez un produit 1.0 mûr ou une application pour Mac Intel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[Basic Memory](/fr/power-local-llm/basic-memory-review)',
            Plateformes: 'Mac, Windows, Linux, Web',
            'Prix / licence': 'Freemium / AGPL-3.0',
            'Différence principale': 'Mémoire Markdown servie par MCP, synchronisation payante facultative',
          },
          {
            Application: '[Mem0](/fr/power-local-llm/mem0-review)',
            Plateformes: 'Mac, Linux, Windows, auto-hébergé',
            'Prix / licence': 'Freemium / Apache-2.0',
            'Différence principale': 'Couche mémoire pour développeurs, bibliothèque ou serveur',
          },
          {
            Application: '[claude-mem](/fr/power-local-llm/claude-mem-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / Apache-2.0',
            'Différence principale': 'Mémoire de session pour agents de code',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes sur la page de chaque application ; aucune n’a été testée face à Wenlan.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il une clé API ?',
            a: 'Non, selon le projet ; la recherche utilise un modèle d’encodage local.',
          },
          {
            q: 'Peut-il utiliser mon coffre Obsidian ?',
            a: 'Oui, il le suit ; les notes restent inchangées sauf autorisation.',
          },
          {
            q: 'Où sont les données ?',
            a: 'Les pages sous `~/.wenlan`, la base dans le dossier de données d’application du système.',
          },
          {
            q: 'Fonctionne-t-il sur Mac Intel ?',
            a: 'La documentation indique qu’aucun environnement complet n’est pris en charge sur Mac Intel.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Wenlan est une tentative ambitieuse et souvent mise à jour de donner à plusieurs agents une mémoire consultable. Sa documentation décrit précisément l’usage du réseau. Laissez le Steep automatique désactivé tant que vous n’avez pas choisi quel modèle peut lire vos échanges, et attendez-vous à des changements avant la 1.0.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site officiel: wenlan.app](https://wenlan.app/) — consulté le 25 décembre 2026.',
          '[Page de téléchargement: wenlan.app/download](https://wenlan.app/download) — consulté le 25 décembre 2026.',
          '[README et documentation: wenlan-app/wenlan](https://github.com/wenlan-app/wenlan) — consulté le 25 décembre 2026.',
          '[Informations de confidentialité: docs/PRIVACY.md](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) — consulté le 25 décembre 2026.',
          '[Documentation: docs/setup-and-data.md](https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md) — consulté le 25 décembre 2026.',
          '[Page des versions: v0.24.3](https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3) — consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Basic Memory: présentation](/fr/power-local-llm/basic-memory-review)',
          '[Mem0: présentation](/fr/power-local-llm/mem0-review)',
          '[claude-mem: présentation](/fr/power-local-llm/claude-mem-review)',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Wenlan: si activas Steep, lee tus chats de agentes',
    seoTitle: 'Wenlan: si activas Steep, lee tus chats de agentes',
    intro: '[Wenlan](https://wenlan.app/) es una memoria y base de conocimiento gratuita y de código abierto que compartes con agentes de IA como Claude Code y Codex. La versión v0.24.3 salió el 25 de diciembre de 2026. Este análisis se basa en el sitio oficial, el [repositorio](https://github.com/wenlan-app/wenlan) y su documento de privacidad; PromptQuorum no ha instalado ni probado Wenlan.',
    metaDescription: 'Wenlan comparte una memoria entre agentes de código. El Steep automático está apagado; si lo activas, lee tus chats de Claude Code y de Codex.',
    twitterDescription: 'Wenlan: una memoria local para agentes de código. Qué lee el Steep automático cuando lo activas.',
    audience: 'Quien usa varias herramientas de programación con IA y quiere compartir decisiones sin perder de vista adónde van los datos.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Wenlan análisis',
    targetKeywords: [
      'wenlan',
      'wenlan análisis',
      'memoria local para agentes ia',
      'memoria compartida claude code',
      'codex memoria mcp',
      'wiki llm',
      'base de conocimiento markdown agentes',
    ],
    current_models_mentioned: ['bge-base-en-v1.5', 'Qwen3.5 4B', 'Qwen3.5 9B'],
    current_hardware_mentioned: ['Mac', 'Windows', 'Linux', 'Apple Silicon'],
    leadAnswerBlock: '**Wenlan guarda notas, reglas y páginas con fuentes que varias herramientas de IA pueden usar.** **Su Steep automático, opcional, lee además las conversaciones de Claude Code y Codex cuando lo activas.**',
    quickAnswerTop: {
      es: {
        question: '¿Wenlan envía tus chats de agentes a la nube?',
        answer: 'No por defecto. Según el README, el Steep automático viene apagado; si lo activas con un modelo en la nube, ese modelo recibe el texto que procesa.',
        bullets: [
          'Las páginas son archivos Markdown en tu equipo.',
          'La búsqueda no necesita clave de API.',
          'Aplicaciones de escritorio para macOS, Windows y Linux.',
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
        label: 'Antes de instalar Wenlan',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Wenlan?',
        anchor: 'what-is-wenlan',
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
        label: 'Lo que describen las fuentes',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Wenlan combina un servicio local, una aplicación y una línea de comandos que convierten notas y memorias de agentes en páginas con fuentes.',
          },
          {
            type: 'plain-terms',
            text: 'Cuentas una decisión a una herramienta de IA y otra la encuentra después indicando de dónde salió.',
          },
        ],
        items: [
          'Mantenimiento: v0.24.3 es del 25 de diciembre de 2026, así que no hay aviso de abandono.',
          'Madurez: aún antes de la versión 1.0.',
          'Licencia: Apache 2.0 para el motor y las herramientas, AGPL-3.0 para la aplicación.',
          'Precio: gratis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en el sitio, los documentos del repositorio y las versiones. PromptQuorum no ejecutó nada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Wenlan',
        content: '**Mira qué se lee, qué sale del equipo y qué no está firmado.**',
        items: [
          'Steep automático: apagado en instalaciones nuevas; `wenlan steep disable` lo vuelve a apagar.',
          'Herramientas en la nube: un agente puede enviar a su proveedor lo que lee de Wenlan.',
          'Red: según el [documento de privacidad](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md), la aplicación descarga una vez un modelo de búsqueda y comprueba actualizaciones.',
          'Firma: la app de macOS está firmada y notarizada; el instalador de Windows aún no.',
          'Alternativa: [Basic Memory](/es/power-local-llm/basic-memory-review) si solo quieres memoria Markdown por MCP.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Wenlan.',
      },
      overview: {
        id: 'what-is-wenlan',
        title: '¿Qué es Wenlan?',
        content: [
          '**Wenlan se describe como un cerebro compartido para ti, tu equipo y tus agentes.** Lo mantiene Qi-Xuan Lu en [GitHub](https://github.com/wenlan-app/wenlan); está escrito en Rust con una aplicación Tauri.',
          'Importa archivos, carpetas, bóvedas de Obsidian o Logseq, enlaces web y exportaciones de ChatGPT o Claude.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: ['**Elige la descarga de escritorio o un comando en la terminal.**'],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Escritorio',
            'Cómo obtenerlo': '[Página de descarga](https://wenlan.app/download): macOS (Apple Silicon), Windows x64, Linux x64',
          },
          {
            'Opción': 'Terminal',
            'Cómo obtenerlo': '`npx -y wenlan setup` (requiere Node.js)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[wenlan.app](https://wenlan.app/)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[Documento de privacidad](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/wenlan-app/wenlan](https://github.com/wenlan-app/wenlan)',
          },
        ],
        note: 'En Windows, el proyecto pide confirmar que la descarga viene de la página oficial de Releases antes de aceptar el aviso de SmartScreen.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: [
          '**Los requisitos dependen del sistema; los documentos leídos no indican memoria.**',
        ],
        columns: ['Elemento', 'Lo que dicen las fuentes'],
        rows: [
          {
            Elemento: 'macOS',
            'Lo que dicen las fuentes': 'Apple Silicon',
          },
          {
            Elemento: 'Escritorio Linux',
            'Lo que dicen las fuentes': 'x64 con glibc 2.39 o posterior y WebKitGTK 4.1',
          },
          {
            Elemento: 'Primer arranque',
            'Lo que dicen las fuentes': 'Internet para un modelo de búsqueda de unos 210 MB',
          },
          {
            Elemento: 'Modelos opcionales',
            'Lo que dicen las fuentes': 'Qwen3.5 4B o 9B en el equipo, Ollama, LM Studio o un proveedor en la nube',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Lo que describen las fuentes',
        items: [
          '**Páginas con fuentes.** Comprueba las citas comparando palabras y rechaza una página escrita por IA si la mayoría no coincide; según el proyecto, una coincidencia no es prueba.',
          '**Reglas y skills.** Se escriben en otras herramientas conectadas.',
          '**Control.** Bloquea una página para aprobar los cambios de la IA y recupera versiones anteriores.',
          '**Equipos.** Un servidor propio que comparte solo las páginas elegidas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, la biblioteca se queda en tu equipo por defecto y las estadísticas de uso están apagadas.** El acceso web experimental, que hay que activar, conecta apps de IA web con tu biblioteca mediante un relé de wenlan.app. El [documento de privacidad](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) advierte además que las imágenes remotas de las páginas se cargan de sus servidores. PromptQuorum no ha inspeccionado el tráfico.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de recuperación.** Las puntuaciones publicadas son del proyecto y miden recuperación, no calidad de respuesta.',
          '**Contenido no inglés.** La documentación indica que el modelo de vectores es en inglés.',
          '**Auditoría de seguridad.** No se menciona ninguna auditoría externa.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores con varios agentes** que repiten las mismas decisiones.',
          '**Quien toma notas** y quiere páginas con fuentes en Markdown.',
          '**Poco adecuado** si buscas un producto 1.0 maduro o una app para Mac con Intel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['Aplicación', 'Plataformas', 'Precio / licencia', 'Diferencia principal'],
        rows: [
          {
            'Aplicación': '[Basic Memory](/es/power-local-llm/basic-memory-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Precio / licencia': 'Freemium / AGPL-3.0',
            'Diferencia principal': 'Memoria en Markdown por MCP, con sincronización de pago opcional',
          },
          {
            'Aplicación': '[Mem0](/es/power-local-llm/mem0-review)',
            Plataformas: 'Mac, Linux, Windows, autoalojado',
            'Precio / licencia': 'Freemium / Apache-2.0',
            'Diferencia principal': 'Capa de memoria para desarrolladores como biblioteca o servidor',
          },
          {
            'Aplicación': '[claude-mem](/es/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / Apache-2.0',
            'Diferencia principal': 'Memoria de sesiones para agentes de código',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada aplicación; ninguna se probó frente a Wenlan.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesita una clave de API?',
            a: 'No, según el proyecto; la búsqueda usa un modelo de vectores local.',
          },
          {
            q: '¿Puede usar mi bóveda de Obsidian?',
            a: 'Sí, la sigue; las notas no se editan salvo que lo permitas.',
          },
          {
            q: '¿Dónde están los datos?',
            a: 'Las páginas en `~/.wenlan` y la base en la carpeta de datos de aplicaciones del sistema.',
          },
          {
            q: '¿Funciona en Mac con Intel?',
            a: 'La documentación indica que no hay un entorno completo admitido para Mac con Intel.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Wenlan es un intento ambicioso y con versiones frecuentes de dar a varios agentes una memoria inspeccionable. Su documentación detalla bien el uso de la red. Deja apagado el Steep automático hasta decidir qué modelo puede leer tus conversaciones y espera cambios antes de la 1.0.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web oficial: wenlan.app](https://wenlan.app/) — consultado el 25 de diciembre de 2026.',
          '[Página de descarga: wenlan.app/download](https://wenlan.app/download) — consultado el 25 de diciembre de 2026.',
          '[README y documentación: wenlan-app/wenlan](https://github.com/wenlan-app/wenlan) — consultado el 25 de diciembre de 2026.',
          '[Información de privacidad: docs/PRIVACY.md](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) — consultado el 25 de diciembre de 2026.',
          '[Documentación: docs/setup-and-data.md](https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md) — consultado el 25 de diciembre de 2026.',
          '[Página de versiones: v0.24.3](https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3) — consultado el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Basic Memory: análisis](/es/power-local-llm/basic-memory-review)',
          '[Mem0: análisis](/es/power-local-llm/mem0-review)',
          '[claude-mem: análisis](/es/power-local-llm/claude-mem-review)',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Wenlan: com o Steep ligado, ele lê chats de agentes',
    seoTitle: 'Wenlan: com o Steep ligado, ele lê chats de agentes',
    intro: 'O [Wenlan](https://wenlan.app/) é uma memória e base de conhecimento gratuita e de código aberto, compartilhada entre você e agentes de IA como Claude Code e Codex. A versão v0.24.3 saiu em 25 de dezembro de 2026. Esta análise se baseia no site oficial, no [repositório](https://github.com/wenlan-app/wenlan) e no documento de privacidade; o PromptQuorum não instalou nem testou o Wenlan.',
    metaDescription: 'O Wenlan compartilha uma memória entre agentes de código. O Steep automático vem desligado; ligado, lê seus chats do Claude Code e do Codex.',
    twitterDescription: 'Wenlan: uma memória local para agentes de código. O que o Steep automático lê depois de ligado.',
    audience: 'Quem usa várias ferramentas de programação com IA e quer compartilhar decisões sem perder de vista para onde vão os dados.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Wenlan análise',
    targetKeywords: [
      'wenlan',
      'wenlan análise',
      'memória local para agentes ia',
      'memória compartilhada claude code',
      'codex memória mcp',
      'wiki llm',
      'base de conhecimento markdown agentes',
    ],
    current_models_mentioned: ['bge-base-en-v1.5', 'Qwen3.5 4B', 'Qwen3.5 9B'],
    current_hardware_mentioned: ['Mac', 'Windows', 'Linux', 'Apple Silicon'],
    leadAnswerBlock: '**O Wenlan guarda notas, regras e páginas com fontes que várias ferramentas de IA podem usar.** **O Steep automático, opcional, também lê as conversas do Claude Code e do Codex quando você o ativa.**',
    quickAnswerTop: {
      pt: {
        question: 'O Wenlan envia seus chats de agentes para a nuvem?',
        answer: 'Não por padrão. Segundo o README, o Steep automático vem desligado; ativado com um modelo na nuvem, esse modelo recebe o texto processado.',
        bullets: [
          'As páginas são arquivos Markdown no seu computador.',
          'A busca não precisa de chave de API.',
          'Aplicativos de desktop para macOS, Windows e Linux.',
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
        label: 'Antes de instalar o Wenlan',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Wenlan?',
        anchor: 'what-is-wenlan',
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
        label: 'O que as fontes descrevem',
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
        label: 'Leia também',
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
            text: 'O Wenlan junta um serviço local, um app e uma linha de comando que transformam notas e memórias de agentes em páginas com fontes.',
          },
          {
            type: 'plain-terms',
            text: 'Você conta uma decisão a uma ferramenta de IA e outra a encontra depois, indicando de onde veio.',
          },
        ],
        items: [
          'Manutenção: a v0.24.3 é de 25 de dezembro de 2026, sem alerta de projeto parado.',
          'Maturidade: ainda antes da versão 1.0.',
          'Licença: Apache 2.0 para o motor e as ferramentas, AGPL-3.0 para o app de desktop.',
          'Preço: gratuito.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A base são o site, os documentos do repositório e as versões. O PromptQuorum não executou nada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Wenlan',
        content: '**Veja o que é lido, o que sai da máquina e o que não é assinado.**',
        items: [
          'Steep automático: desligado em instalações novas; `wenlan steep disable` desliga de novo.',
          'Ferramentas na nuvem: um agente pode enviar ao próprio provedor o que lê no Wenlan.',
          'Rede: segundo o [documento de privacidade](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md), o app baixa uma vez um modelo de busca e checa atualizações.',
          'Assinatura: o app de macOS é assinado e autenticado pela Apple; o instalador do Windows ainda não.',
          'Alternativa: [Basic Memory](/pt/power-local-llm/basic-memory-review) se você só quer memória em Markdown via MCP.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Wenlan.',
      },
      overview: {
        id: 'what-is-wenlan',
        title: 'O que é o Wenlan?',
        content: [
          '**O Wenlan se descreve como um cérebro compartilhado para você, sua equipe e seus agentes.** É mantido por Qi-Xuan Lu no [GitHub](https://github.com/wenlan-app/wenlan) e escrito em Rust, com um app Tauri.',
          'Ele importa arquivos, pastas, cofres do Obsidian ou Logseq, links e exportações do ChatGPT ou do Claude.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**Escolha o download de desktop ou um comando no terminal.**'],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Desktop',
            'Como obter': '[Página de download](https://wenlan.app/download): macOS (Apple Silicon), Windows x64, Linux x64',
          },
          {
            'Opção': 'Terminal',
            'Como obter': '`npx -y wenlan setup` (precisa do Node.js)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[wenlan.app](https://wenlan.app/)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Documento de privacidade](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/wenlan-app/wenlan](https://github.com/wenlan-app/wenlan)',
          },
        ],
        note: 'No Windows, o projeto pede para confirmar que o arquivo veio da página oficial de Releases antes de aceitar o aviso do SmartScreen.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: [
          '**Os requisitos dependem do sistema; os documentos lidos não informam memória.**',
        ],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          {
            Item: 'macOS',
            'O que dizem as fontes': 'Apple Silicon',
          },
          {
            Item: 'Desktop Linux',
            'O que dizem as fontes': 'x64 com glibc 2.39 ou mais novo e WebKitGTK 4.1',
          },
          {
            Item: 'Primeira execução',
            'O que dizem as fontes': 'Internet para um modelo de busca de cerca de 210 MB',
          },
          {
            Item: 'Modelos opcionais',
            'O que dizem as fontes': 'Qwen3.5 4B ou 9B no aparelho, Ollama, LM Studio ou provedor na nuvem',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'O que as fontes descrevem',
        items: [
          '**Páginas com fontes.** Confere as citações comparando palavras e recusa uma página escrita por IA se a maioria não bater; segundo o projeto, coincidir não é provar.',
          '**Regras e skills.** São gravadas nas outras ferramentas conectadas.',
          '**Controle.** Trave uma página para aprovar mudanças da IA e restaure versões anteriores.',
          '**Equipes.** Um servidor seu que compartilha só as páginas escolhidas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, a biblioteca fica no seu computador por padrão e as estatísticas de uso vêm desligadas.** O acesso web experimental, que precisa ser ativado, liga apps de IA na web à sua biblioteca por um retransmissor do wenlan.app. O [documento de privacidade](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) avisa ainda que imagens remotas nas páginas são carregadas dos próprios servidores. O PromptQuorum não inspecionou o tráfego.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade da recuperação.** As notas publicadas são do projeto e medem recuperação, não a qualidade das respostas.',
          '**Conteúdo fora do inglês.** A documentação diz que o modelo de vetores é em inglês.',
          '**Auditoria de segurança.** Não há menção a auditoria externa.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores com vários agentes** que repetem as mesmas decisões.',
          '**Quem faz anotações** e quer páginas com fontes em Markdown.',
          '**Pouco indicado** para quem quer um produto 1.0 maduro ou app para Mac com Intel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['Aplicativo', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            Aplicativo: '[Basic Memory](/pt/power-local-llm/basic-memory-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Preço / licença': 'Freemium / AGPL-3.0',
            'Principal diferença': 'Memória em Markdown via MCP, com sincronização paga opcional',
          },
          {
            Aplicativo: '[Mem0](/pt/power-local-llm/mem0-review)',
            Plataformas: 'Mac, Linux, Windows, auto-hospedado',
            'Preço / licença': 'Freemium / Apache-2.0',
            'Principal diferença': 'Camada de memória para desenvolvedores, como biblioteca ou servidor',
          },
          {
            Aplicativo: '[claude-mem](/pt/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / Apache-2.0',
            'Principal diferença': 'Memória de sessões para agentes de código',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada aplicativo; nenhum deles foi testado contra o Wenlan.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Precisa de chave de API?',
            a: 'Não, segundo o projeto; a busca usa um modelo de vetores local.',
          },
          {
            q: 'Usa meu cofre do Obsidian?',
            a: 'Sim, ele acompanha o cofre; as notas não são editadas sem sua permissão.',
          },
          {
            q: 'Onde ficam os dados?',
            a: 'As páginas em `~/.wenlan` e o banco na pasta de dados de aplicativos do sistema.',
          },
          {
            q: 'Funciona em Mac com Intel?',
            a: 'A documentação diz que não há ambiente completo com suporte para Mac com Intel.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Wenlan é uma tentativa ambiciosa e com lançamentos frequentes de dar a vários agentes uma memória que dá para inspecionar. A documentação detalha bem o uso da rede. Deixe o Steep automático desligado até decidir qual modelo pode ler suas conversas e espere mudanças antes da 1.0.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site oficial: wenlan.app](https://wenlan.app/) — consultado em 25 de dezembro de 2026.',
          '[Página de download: wenlan.app/download](https://wenlan.app/download) — consultado em 25 de dezembro de 2026.',
          '[README e documentação: wenlan-app/wenlan](https://github.com/wenlan-app/wenlan) — consultado em 25 de dezembro de 2026.',
          '[Informações de privacidade: docs/PRIVACY.md](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) — consultado em 25 de dezembro de 2026.',
          '[Documentação: docs/setup-and-data.md](https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md) — consultado em 25 de dezembro de 2026.',
          '[Página de versões: v0.24.3](https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3) — consultado em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Basic Memory: análise](/pt/power-local-llm/basic-memory-review)',
          '[Mem0: análise](/pt/power-local-llm/mem0-review)',
          '[claude-mem: análise](/pt/power-local-llm/claude-mem-review)',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Wenlan：自動Steepを有効にすると会話も読む',
    seoTitle: 'Wenlan：自動Steepを有効にすると会話も読む',
    intro: '[Wenlan](https://wenlan.app/)は、あなたとClaude CodeやCodexなどのAIエージェントが共有する、無料のオープンソースのメモリ兼知識ベースです。v0.24.3は2026年12月25日に公開されました。このレビューは公式サイト、[リポジトリ](https://github.com/wenlan-app/wenlan)、プライバシー文書に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Wenlanはコーディングエージェント間で記憶を共有します。自動Steepは初期状態でオフ、有効にするとClaude CodeとCodexの会話も読みます。注意点と導入方法。',
    twitterDescription: 'Wenlan：コーディングエージェント用のローカルな共有記憶。自動Steepを有効にすると何を読むか。',
    audience: '複数のAIコーディングツールを使い、データの行き先を把握しながら決定事項を共有したい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Wenlan レビュー',
    targetKeywords: [
      'wenlan',
      'wenlan レビュー',
      'ai エージェント 記憶 ローカル',
      'claude code 記憶 共有',
      'codex メモリ mcp',
      'llm wiki',
      'エージェント markdown 知識ベース',
    ],
    current_models_mentioned: ['bge-base-en-v1.5', 'Qwen3.5 4B', 'Qwen3.5 9B'],
    current_hardware_mentioned: ['Mac', 'Windows', 'Linux', 'Apple Silicon'],
    leadAnswerBlock: '**Wenlanは、複数のAIツールが使えるメモ、ルール、出典付きページを1か所にまとめます。** **任意の自動Steepを有効にすると、Claude CodeとCodexの会話も読み取ります。**',
    quickAnswerTop: {
      ja: {
        question: 'エージェントの会話はクラウドに送られますか？',
        answer: '初期状態では送られません。READMEによると自動Steepは新規導入時はオフで、クラウドモデルで有効にするとそのモデルが処理対象の文章を受け取ります。',
        bullets: ['ページは自分のPC上のMarkdownファイルです。', '検索にAPIキーは不要です。', 'macOS、Windows、Linux向けのデスクトップ版があります。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'かんたんな回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Wenlanを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Wenlanとは',
        anchor: 'what-is-wenlan',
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
        label: '情報源が説明している内容',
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
        label: '向いている人',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Wenlanはローカルサービス、アプリ、コマンドラインで、メモやエージェントの記憶を出典付きページにします。',
          },
          {
            type: 'plain-terms',
            text: 'あるAIツールに伝えた決定を、別のツールが後で出どころ付きで見つけられます。',
          },
        ],
        items: [
          '開発状況：v0.24.3は2026年12月25日公開で、放置プロジェクトの警告はありません。',
          '成熟度：バージョン1.0前です。',
          'ライセンス：実行環境とツールはApache 2.0、デスクトップアプリはAGPL-3.0。',
          '価格：無料。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、リポジトリの文書、リリースに基づきます。PromptQuorumは実行していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Wenlanを入れる前に',
        content: '**何が読まれ、何が外に出て、何が未署名かを確認してください。**',
        items: [
          '自動Steep：新規導入時はオフ。`wenlan steep disable`で再び停止できます。',
          'クラウドツール：エージェントはWenlanから読んだ内容を自社の提供元へ送る場合があります。',
          '通信：[プライバシー文書](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)によると、検索モデルを一度取得し、更新を確認します。',
          '署名：macOS版は署名・公証済み、Windows版インストーラーは未署名です。',
          '代替：MCP経由のMarkdown記憶だけでよければ[Basic Memory](/ja/power-local-llm/basic-memory-review)。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはWenlanをインストールしておらず、テストもしていません。',
      },
      overview: {
        id: 'what-is-wenlan',
        title: 'Wenlanとは',
        content: [
          '**Wenlanは自分、チーム、エージェントの共有脳を掲げています。** [GitHub](https://github.com/wenlan-app/wenlan)でQi-Xuan Lu氏が管理し、RustとTauriで作られています。',
          'ファイル、フォルダ、ObsidianやLogseqの保管庫、Webリンク、ChatGPTやClaudeのエクスポートを取り込めます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**デスクトップ版のダウンロードか、ターミナルのコマンド1つです。**'],
        columns: ['項目', '入手先・方法'],
        rows: [
          {
            '項目': 'デスクトップ版',
            '入手先・方法': '[ダウンロードページ](https://wenlan.app/download)：macOS（Apple Silicon）、Windows x64、Linux x64',
          },
          {
            '項目': 'ターミナル',
            '入手先・方法': '`npx -y wenlan setup`（Node.jsが必要）',
          },
          {
            '項目': '公式サイト',
            '入手先・方法': '[wenlan.app](https://wenlan.app/)',
          },
          {
            '項目': 'プライバシー',
            '入手先・方法': '[プライバシー文書](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)',
          },
          {
            '項目': 'ソースコード',
            '入手先・方法': '[github.com/wenlan-app/wenlan](https://github.com/wenlan-app/wenlan)',
          },
        ],
        note: 'Windowsでは、公式のReleasesページから取得したことを確かめてからSmartScreenの警告を許可するよう案内されています。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        itemHeadings: true,
        content: ['**要件は環境ごとに異なり、確認した文書にメモリの目安はありません。**'],
        columns: ['項目', '情報源の記載'],
        rows: [
          {
            '項目': 'macOS',
            '情報源の記載': 'Apple Silicon',
          },
          {
            '項目': 'Linuxデスクトップ',
            '情報源の記載': 'x64、glibc 2.39以降とWebKitGTK 4.1',
          },
          {
            '項目': '初回起動',
            '情報源の記載': '約210 MBの検索モデル取得に通信が必要',
          },
          {
            '項目': '任意のモデル',
            '情報源の記載': '端末内のQwen3.5 4B／9B、Ollama、LM Studio、クラウド事業者',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源が説明している内容',
        items: [
          '**出典付きページ。** 単語の比較で引用を確認し、大半が一致しないAI作成ページは受け付けません。一致は証明ではないとプロジェクトは述べています。',
          '**ルールとスキル。** 接続した他のツールにも書き込みます。',
          '**管理。** ページをロックするとAIの変更は承認待ちになり、過去版に戻せます。',
          '**チーム。** 自前サーバーで、選んだページだけを共有します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトによると、ライブラリは初期状態で自分のPCに残り、利用統計はオフです。** 実験的なWebアクセスは有効化した場合のみ、wenlan.appの中継を通じてWeb版AIアプリからの接続を許します。[プライバシー文書](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)は、ページ内の外部画像が各ホストから読み込まれることも記しています。PromptQuorumは通信を調べていません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**検索の品質。** 公開スコアはプロジェクト自身の検索性能で、回答品質ではありません。',
          '**日本語の扱い。** ドキュメントによると検索用の埋め込みモデルは英語向けで、日本語の意味検索は弱くなる可能性があります。',
          '**セキュリティ監査。** 外部監査の記載はありません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**複数のエージェントを使う開発者**で、同じ決定を何度も伝えている人。',
          '出典付きのページをMarkdownで残したい**メモ派**。',
          '成熟した1.0製品やIntel Mac版を望む人には**不向き**です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ['アプリ', '対応環境', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Basic Memory](/ja/power-local-llm/basic-memory-review)',
            '対応環境': 'Mac, Windows, Linux, Web',
            '価格 / ライセンス': '一部無料 / AGPL-3.0',
            '主な違い': 'MCPで提供するMarkdown記憶。有料同期は任意',
          },
          {
            'アプリ': '[Mem0](/ja/power-local-llm/mem0-review)',
            '対応環境': 'Mac, Linux, Windows, セルフホスト',
            '価格 / ライセンス': '一部無料 / Apache-2.0',
            '主な違い': '開発者向けのメモリ層。ライブラリまたはサーバー',
          },
          {
            'アプリ': '[claude-mem](/ja/power-local-llm/claude-mem-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '一部無料 / Apache-2.0',
            '主な違い': 'コーディングエージェント向けのセッション記憶',
          },
        ],
        note: '価格、ライセンス、対応環境は各アプリのページで確認してください。いずれもWenlanと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'APIキーは必要ですか？',
            a: 'プロジェクトによると不要です。検索はローカルの埋め込みモデルを使います。',
          },
          {
            q: 'Obsidianの保管庫を使えますか？',
            a: 'はい。追従でき、許可しない限りメモは編集されません。',
          },
          {
            q: 'データはどこにありますか？',
            a: 'ページは`~/.wenlan`、データベースはOSのアプリデータフォルダです。',
          },
          {
            q: 'Intel Macで動きますか？',
            a: 'Intel Mac向けの完全な実行環境はサポートされていないと記載されています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Wenlanは、複数のエージェントに中身を確認できる記憶を持たせる、意欲的で更新の多いツールです。通信の説明は詳しく書かれています。どのモデルに会話を読ませるか決めるまで自動Steepはオフにし、1.0前の変化を見込んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[公式サイト: wenlan.app](https://wenlan.app/) — 2026年12月25日確認.',
          '[ダウンロードページ: wenlan.app/download](https://wenlan.app/download) — 2026年12月25日確認.',
          '[READMEとドキュメント: wenlan-app/wenlan](https://github.com/wenlan-app/wenlan) — 2026年12月25日確認.',
          '[プライバシー情報: docs/PRIVACY.md](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) — 2026年12月25日確認.',
          '[ドキュメント: docs/setup-and-data.md](https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md) — 2026年12月25日確認.',
          '[リリースページ: v0.24.3](https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3) — 2026年12月25日確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Basic Memory: レビュー](/ja/power-local-llm/basic-memory-review)',
          '[Mem0: レビュー](/ja/power-local-llm/mem0-review)',
          '[claude-mem: レビュー](/ja/power-local-llm/claude-mem-review)',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Wenlan：开启自动 Steep 后会读取智能体对话',
    seoTitle: 'Wenlan：开启自动 Steep 后会读取智能体对话',
    intro: '[Wenlan](https://wenlan.app/) 是免费开源的记忆与知识库，由你和 Claude Code、Codex 等 AI 智能体共享。v0.24.3 发布于 2026年12月25日。本评测依据官网、[代码仓库](https://github.com/wenlan-app/wenlan)和隐私文档；PromptQuorum 未安装或测试过 Wenlan。',
    metaDescription: 'Wenlan 让多个编程智能体共享记忆。自动 Steep 默认关闭，开启后还会读取 Claude Code 和 Codex 的对话。本文说明隐私、联网行为、安装方式和替代工具。',
    twitterDescription: 'Wenlan：给编程智能体的本地共享记忆。开启自动 Steep 后它会读什么。',
    audience: '使用多个 AI 编程工具、想共享决定又要清楚数据去向的人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Wenlan 评测',
    targetKeywords: ['wenlan', 'wenlan 评测', 'ai 智能体本地记忆', 'claude code 共享记忆', 'codex 记忆 mcp', 'llm wiki', '智能体 markdown 知识库'],
    current_models_mentioned: ['bge-base-en-v1.5', 'Qwen3.5 4B', 'Qwen3.5 9B'],
    current_hardware_mentioned: ['Mac', 'Windows', 'Linux', 'Apple Silicon'],
    leadAnswerBlock: '**Wenlan 把笔记、规则和带来源的页面放在一处，供多个 AI 工具使用。** **开启可选的自动 Steep 后，它还会读取 Claude Code 和 Codex 的对话。**',
    quickAnswerTop: {
      zh: {
        question: 'Wenlan 会把智能体对话发到云端吗？',
        answer: '默认不会。README 称新安装时自动 Steep 是关闭的；若用云端模型开启，该模型会收到它处理的文本。',
        bullets: ['页面是你电脑上的 Markdown 文件。', '搜索不需要 API 密钥。', '提供 macOS、Windows 和 Linux 桌面版。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 Wenlan 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Wenlan 是什么？',
        anchor: 'what-is-wenlan',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '资料中描述的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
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
        label: '延伸阅读',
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
            text: 'Wenlan 由本地服务、桌面应用和命令行组成，把笔记和智能体记忆整理成带来源的页面。',
          },
          {
            type: 'plain-terms',
            text: '你告诉一个 AI 工具的决定，另一个工具以后能找到并注明出处。',
          },
        ],
        items: [
          '维护情况：v0.24.3 发布于 2026年12月25日，因此没有停更警告。',
          '成熟度：尚未到 1.0 版本。',
          '许可：运行时和工具为 Apache 2.0，桌面应用为 AGPL-3.0。',
          '价格：免费。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据官网、仓库文档和发布记录。PromptQuorum 未运行任何内容。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Wenlan 之前',
        content: '**请看清它读什么、什么会离开电脑、哪些没有签名。**',
        items: [
          '自动 Steep：新安装默认关闭；`wenlan steep disable` 可再次关闭。',
          '云端工具：智能体可能把从 Wenlan 读到的内容发给自己的服务商。',
          '网络：[隐私文档](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)说明应用会下载一次搜索模型并检查更新。',
          '签名：macOS 版已签名并公证；Windows 安装程序尚未签名。',
          '替代：只需通过 MCP 的 Markdown 记忆，可看 [Basic Memory](/zh/power-local-llm/basic-memory-review)。',
        ],
        note: '资料读取于 2026年12月25日；PromptQuorum 未安装或测试过 Wenlan。',
      },
      overview: {
        id: 'what-is-wenlan',
        title: 'Wenlan 是什么？',
        content: [
          '**Wenlan 自称是你、团队和智能体的共享大脑。** 由 Qi-Xuan Lu 在 [GitHub](https://github.com/wenlan-app/wenlan) 维护，用 Rust 编写，桌面应用基于 Tauri。',
          '可导入文件、文件夹、Obsidian 或 Logseq 库、网页链接，以及 ChatGPT 或 Claude 的导出包。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**可下载桌面版，或在终端执行一条命令。**'],
        columns: ['项目', '获取方法'],
        rows: [
          {
            '项目': '桌面版',
            '获取方法': '[下载页面](https://wenlan.app/zh-CN/download)：macOS（Apple Silicon）、Windows x64、Linux x64',
          },
          {
            '项目': '终端',
            '获取方法': '`npx -y wenlan setup`（需要 Node.js）',
          },
          {
            '项目': '官网',
            '获取方法': '[wenlan.app](https://wenlan.app/zh-CN)',
          },
          {
            '项目': '隐私',
            '获取方法': '[隐私文档](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/wenlan-app/wenlan](https://github.com/wenlan-app/wenlan)',
          },
        ],
        note: '项目提示 Windows 用户先确认文件来自官方 Releases 页面，再放行 SmartScreen 警告。',
      },
      requirements: {
        id: 'requirements',
        title: '运行要求',
        itemHeadings: true,
        content: ['**要求因平台而异；所读文档没有给出内存数值。**'],
        columns: ['项目', '资料说明'],
        rows: [
          {
            '项目': 'macOS',
            '资料说明': 'Apple Silicon',
          },
          {
            '项目': 'Linux 桌面',
            '资料说明': 'x64，glibc 2.39 以上及 WebKitGTK 4.1',
          },
          {
            '项目': '首次启动',
            '资料说明': '需联网下载约 210 MB 的搜索模型',
          },
          {
            '项目': '可选模型',
            '资料说明': '本机的 Qwen3.5 4B 或 9B、Ollama、LM Studio 或云服务商',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '资料中描述的功能',
        items: [
          '**带来源页面。** 通过词语比较核对引用，若多数不匹配则拒收 AI 撰写的页面；项目说明匹配并不等于证明。',
          '**规则与 Skills。** 写入其他已连接的工具。',
          '**控制。** 锁定页面后 AI 修改需你批准，并可恢复旧版本。',
          '**团队。** 自建服务器，只分享你挑选的页面。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目称资料库默认保留在你的电脑上，使用统计默认关闭。** 实验性的 Web 访问需手动开启，通过 wenlan.app 的中继让网页版 AI 应用访问资料库。[隐私文档](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)还说明页面中的远程图片会从其所在主机加载。PromptQuorum 未检查网络流量。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**检索质量。** 公开分数来自项目自身，衡量的是检索而非回答质量。',
          '**中文内容。** 文档称搜索嵌入模型为英文模型，中文语义检索可能较弱。',
          '**安全审计。** 未见外部审计说明。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**使用多个智能体的开发者**，经常重复交代同样的决定。',
          '想用 Markdown 保存带来源页面的**笔记用户**。',
          '想要成熟 1.0 产品或 Intel Mac 应用的人**不适合**。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['应用', '平台', '价格 / 许可', '主要区别'],
        rows: [
          {
            '应用': '[Basic Memory](/zh/power-local-llm/basic-memory-review)',
            '平台': 'Mac, Windows, Linux, Web',
            '价格 / 许可': '免费增值 / AGPL-3.0',
            '主要区别': '通过 MCP 提供的 Markdown 记忆，可选付费同步',
          },
          {
            '应用': '[Mem0](/zh/power-local-llm/mem0-review)',
            '平台': 'Mac, Linux, Windows, 自托管',
            '价格 / 许可': '免费增值 / Apache-2.0',
            '主要区别': '面向开发者的记忆层，可作库或服务器',
          },
          {
            '应用': '[claude-mem](/zh/power-local-llm/claude-mem-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可': '免费增值 / Apache-2.0',
            '主要区别': '面向编程智能体的会话记忆',
          },
        ],
        note: '价格、许可和平台请以各应用页面为准；我们未将它们与 Wenlan 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要 API 密钥吗？',
            a: '项目称不需要，搜索使用本地嵌入模型。',
          },
          {
            q: '能用我的 Obsidian 库吗？',
            a: '可以跟踪该库，未经允许不会修改笔记。',
          },
          {
            q: '数据存在哪里？',
            a: '页面在 `~/.wenlan`，数据库在操作系统的应用数据目录。',
          },
          {
            q: '支持 Intel Mac 吗？',
            a: '文档称 Intel Mac 没有受支持的完整运行环境。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Wenlan 试图给多个智能体一份可查看的共享记忆，目标不小、更新频繁，对联网行为的说明也很细。在决定哪个模型可以读取对话之前，请保持自动 Steep 关闭，并对 1.0 之前的变化有所准备。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[官方网站: wenlan.app](https://wenlan.app/zh-CN) — 2026年12月25日读取.',
          '[下载页面: wenlan.app/download](https://wenlan.app/zh-CN/download) — 2026年12月25日读取.',
          '[README 与文档: wenlan-app/wenlan](https://github.com/wenlan-app/wenlan) — 2026年12月25日读取.',
          '[隐私说明: docs/PRIVACY.md](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) — 2026年12月25日读取.',
          '[文档: docs/setup-and-data.md](https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md) — 2026年12月25日读取.',
          '[发布页面: v0.24.3](https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3) — 2026年12月25日读取.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Basic Memory: 评测](/zh/power-local-llm/basic-memory-review)',
          '[Mem0: 评测](/zh/power-local-llm/mem0-review)',
          '[claude-mem: 评测](/zh/power-local-llm/claude-mem-review)',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'Wenlan: عند تفعيل Steep تُقرأ محادثات وكلاء البرمجة',
    seoTitle: 'Wenlan: عند تفعيل Steep تُقرأ محادثات وكلاء البرمجة',
    intro: '[Wenlan](https://wenlan.app/) ذاكرة وقاعدة معرفة مجانية مفتوحة المصدر تتشاركها مع وكلاء ذكاء اصطناعي مثل Claude Code وCodex. صدر الإصدار v0.24.3 في 25 ديسمبر 2026. تستند المراجعة إلى الموقع الرسمي و[المستودع](https://github.com/wenlan-app/wenlan) ووثيقة الخصوصية؛ لم يثبّت PromptQuorum أداة Wenlan ولم يختبرها.',
    metaDescription: 'يشارك Wenlan ذاكرة واحدة بين وكلاء البرمجة. Steep التلقائي متوقف افتراضيًا، وعند تشغيله يقرأ محادثات Claude Code وCodex.',
    twitterDescription: 'Wenlan: ذاكرة محلية لوكلاء البرمجة. ماذا تقرأ ميزة Steep التلقائية عند تفعيلها.',
    audience: 'من يستخدمون عدة أدوات برمجة بالذكاء الاصطناعي ويريدون مشاركة القرارات مع معرفة وجهة البيانات.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Wenlan مراجعة',
    targetKeywords: [
      'wenlan',
      'مراجعة wenlan',
      'ذاكرة محلية لوكلاء الذكاء الاصطناعي',
      'ذاكرة مشتركة claude code',
      'ذاكرة codex mcp',
      'llm wiki',
      'قاعدة معرفة markdown للوكلاء',
    ],
    current_models_mentioned: ['bge-base-en-v1.5', 'Qwen3.5 4B', 'Qwen3.5 9B'],
    current_hardware_mentioned: ['Mac', 'Windows', 'Linux', 'Apple Silicon'],
    leadAnswerBlock: '**يجمع Wenlan الملاحظات والقواعد والصفحات الموثّقة في مكان تستخدمه عدة أدوات ذكاء اصطناعي.** **وعند تشغيل Steep التلقائي الاختياري يقرأ أيضًا محادثات Claude Code وCodex.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Wenlan محادثات وكلائك إلى السحابة؟',
        answer: 'ليس افتراضيًا. وفق README، ميزة Steep التلقائية متوقفة في التثبيت الجديد؛ وإن شغّلتها بنموذج سحابي تلقّى ذلك النموذج النص الذي يعالجه.',
        bullets: [
          'الصفحات ملفات Markdown على جهازك.',
          'لا يحتاج البحث إلى مفتاح API.',
          'تطبيقات سطح مكتب لـ macOS وWindows وLinux.',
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
        label: 'قبل تثبيت Wenlan',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Wenlan؟',
        anchor: 'what-is-wenlan',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ما تصفه المصادر',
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
        label: 'لمن يصلح',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يجمع Wenlan خدمة محلية وتطبيقًا وسطر أوامر تحوّل الملاحظات وذاكرة الوكلاء إلى صفحات تذكر مصادرها.',
          },
          {
            type: 'plain-terms',
            text: 'تخبر أداة ذكاء اصطناعي بقرار فتعثر عليه أداة أخرى لاحقًا وتذكر مصدره.',
          },
        ],
        items: [
          'الصيانة: صدر v0.24.3 في 25 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
          'النضج: لم يبلغ الإصدار 1.0 بعد.',
          'الترخيص: Apache 2.0 لبيئة التشغيل والأدوات وAGPL-3.0 لتطبيق سطح المكتب.',
          'السعر: مجاني.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند المراجعة إلى الموقع ووثائق المستودع والإصدارات. لم يشغّل PromptQuorum شيئًا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Wenlan',
        content: '**انظر فيما يُقرأ وما يغادر الجهاز وما هو غير موقّع.**',
        items: [
          'Steep التلقائي: متوقف في التثبيت الجديد، والأمر `wenlan steep disable` يوقفه مجددًا.',
          'الأدوات السحابية: قد يرسل الوكيل ما يقرؤه من Wenlan إلى مزوّده.',
          'الشبكة: وفق [وثيقة الخصوصية](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) ينزّل التطبيق نموذج بحث مرة واحدة ويتحقق من التحديثات.',
          'التوقيع: تطبيق macOS موقّع ومعتمد من Apple، أما مثبّت Windows فغير موقّع بعد.',
          'البديل: [Basic Memory](/ar/power-local-llm/basic-memory-review) إن أردت ذاكرة Markdown عبر MCP فقط.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum تطبيق Wenlan ولم يختبره.',
      },
      overview: {
        id: 'what-is-wenlan',
        title: 'ما هو Wenlan؟',
        content: [
          '**يصف Wenlan نفسه بأنه عقل مشترك لك ولفريقك ولوكلائك.** يديره Qi-Xuan Lu على [GitHub](https://github.com/wenlan-app/wenlan) وهو مكتوب بلغة Rust مع تطبيق Tauri.',
          'يستورد الملفات والمجلدات وخزائن Obsidian أو Logseq وروابط الويب وملفات تصدير ChatGPT أو Claude.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**اختر تنزيل تطبيق سطح المكتب أو أمرًا واحدًا في الطرفية.**'],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'سطح المكتب',
            'طريقة الحصول': '[صفحة التنزيل](https://wenlan.app/download): macOS بمعالج Apple Silicon وWindows x64 وLinux x64',
          },
          {
            'الخيار': 'الطرفية',
            'طريقة الحصول': '`npx -y wenlan setup` (يتطلب Node.js)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[wenlan.app](https://wenlan.app/)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[وثيقة الخصوصية](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/wenlan-app/wenlan](https://github.com/wenlan-app/wenlan)',
          },
        ],
        note: 'على Windows يطلب المشروع التأكد من أن الملف من صفحة Releases الرسمية قبل قبول تحذير SmartScreen.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: ['**تختلف المتطلبات حسب المنصة، ولم تذكر الوثائق التي قرأناها حجم ذاكرة.**'],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          {
            'البند': 'macOS',
            'ما تقوله المصادر': 'Apple Silicon',
          },
          {
            'البند': 'سطح مكتب Linux',
            'ما تقوله المصادر': 'x64 مع glibc 2.39 أو أحدث وWebKitGTK 4.1',
          },
          {
            'البند': 'أول تشغيل',
            'ما تقوله المصادر': 'اتصال لتنزيل نموذج بحث بنحو 210 MB',
          },
          {
            'البند': 'نماذج اختيارية',
            'ما تقوله المصادر': 'Qwen3.5 4B أو 9B على الجهاز أو Ollama أو LM Studio أو مزوّد سحابي',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'ما تصفه المصادر',
        items: [
          '**صفحات موثّقة.** يتحقق من الاستشهادات بمقارنة الكلمات ويرفض الصفحة التي يكتبها الذكاء الاصطناعي إذا لم يتطابق معظمها؛ ويقول المشروع إن التطابق ليس إثباتًا.',
          '**القواعد والمهارات.** تُكتب في الأدوات الأخرى المتصلة.',
          '**التحكم.** اقفل صفحة لتنتظر تعديلات الذكاء الاصطناعي موافقتك واستعد الإصدارات السابقة.',
          '**الفرق.** خادم تديره يشارك الصفحات التي تختارها فقط.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق المشروع تبقى المكتبة على جهازك افتراضيًا وإحصاءات الاستخدام متوقفة.** يتيح الوصول عبر الويب، وهو تجريبي ولا يعمل حتى تفعّله، لتطبيقات الذكاء الاصطناعي على الويب بلوغ مكتبتك عبر وسيط من wenlan.app. وتشير [وثيقة الخصوصية](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) إلى أن الصور البعيدة في الصفحات تُحمَّل من خوادمها. لم يفحص PromptQuorum حركة الشبكة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الاسترجاع.** الدرجات المنشورة من المشروع نفسه وتقيس الاسترجاع لا جودة الإجابة.',
          '**المحتوى العربي.** يذكر التوثيق أن نموذج التضمين للبحث إنجليزي، فقد يضعف البحث الدلالي بالعربية.',
          '**التدقيق الأمني.** لا يُذكر تدقيق خارجي.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح',
        items: [
          '**مطورون يستخدمون عدة وكلاء** ويكررون القرارات نفسها.',
          '**محبّو الملاحظات** الذين يريدون صفحات موثّقة بصيغة Markdown.',
          '**لا يناسب** من يريد منتجًا ناضجًا 1.0 أو تطبيقًا لأجهزة Intel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[Basic Memory](/ar/power-local-llm/basic-memory-review)',
            'المنصات': 'Mac, Windows, Linux, Web',
            'السعر / الترخيص': 'مجاني جزئيًا / AGPL-3.0',
            'الفرق الأساسي': 'ذاكرة Markdown عبر MCP مع مزامنة مدفوعة اختيارية',
          },
          {
            'التطبيق': '[Mem0](/ar/power-local-llm/mem0-review)',
            'المنصات': 'Mac, Linux, Windows, استضافة ذاتية',
            'السعر / الترخيص': 'مجاني جزئيًا / Apache-2.0',
            'الفرق الأساسي': 'طبقة ذاكرة للمطورين كمكتبة أو خادم',
          },
          {
            'التطبيق': '[claude-mem](/ar/power-local-llm/claude-mem-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني جزئيًا / Apache-2.0',
            'الفرق الأساسي': 'ذاكرة جلسات لوكلاء البرمجة',
          },
        ],
        note: 'تحقّق من السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل Wenlan.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحتاج إلى مفتاح API؟',
            a: 'لا وفق المشروع؛ يستخدم البحث نموذج تضمين محليًا.',
          },
          {
            q: 'هل يستخدم خزينة Obsidian لدي؟',
            a: 'نعم، يتابعها ولا يعدّل الملاحظات إلا بإذنك.',
          },
          {
            q: 'أين البيانات؟',
            a: 'الصفحات في `~/.wenlan` وقاعدة البيانات في مجلد بيانات التطبيقات بالنظام.',
          },
          {
            q: 'هل يعمل على Mac بمعالج Intel؟',
            a: 'يذكر التوثيق أنه لا توجد بيئة كاملة مدعومة لأجهزة Intel.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'Wenlan محاولة طموحة تصدر بكثرة لمنح عدة وكلاء ذاكرة قابلة للفحص، ووثائقه مفصّلة بشأن استخدام الشبكة. أبقِ Steep التلقائي متوقفًا حتى تقرر أي نموذج يُسمح له بقراءة محادثاتك، وتوقّع تغييرات قبل الإصدار 1.0.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الموقع الرسمي: wenlan.app](https://wenlan.app/) — قُرئ في 25 ديسمبر 2026.',
          '[صفحة التنزيل: wenlan.app/download](https://wenlan.app/download) — قُرئ في 25 ديسمبر 2026.',
          '[ملف README والتوثيق: wenlan-app/wenlan](https://github.com/wenlan-app/wenlan) — قُرئ في 25 ديسمبر 2026.',
          '[معلومات الخصوصية: docs/PRIVACY.md](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) — قُرئ في 25 ديسمبر 2026.',
          '[التوثيق: docs/setup-and-data.md](https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md) — قُرئ في 25 ديسمبر 2026.',
          '[صفحة الإصدارات: v0.24.3](https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3) — قُرئ في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Basic Memory: مراجعة](/ar/power-local-llm/basic-memory-review)',
          '[Mem0: مراجعة](/ar/power-local-llm/mem0-review)',
          '[claude-mem: مراجعة](/ar/power-local-llm/claude-mem-review)',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Wenlan 리뷰: 자동 Steep을 켜면 에이전트 대화도 읽음',
    seoTitle: 'Wenlan 리뷰: 자동 Steep을 켜면 에이전트 대화도 읽음',
    intro: '[Wenlan](https://wenlan.app/)은 Claude Code, Codex 같은 AI 에이전트와 함께 쓰는 무료 오픈소스 메모리 겸 지식 베이스입니다. v0.24.3은 2026년 12월 25일에 공개되었습니다. 이 리뷰는 공식 사이트, [저장소](https://github.com/wenlan-app/wenlan), 개인정보 문서를 바탕으로 하며 PromptQuorum은 Wenlan을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Wenlan은 코딩 에이전트끼리 기억을 공유합니다. 자동 Steep은 기본 꺼짐이며 켜면 Claude Code와 Codex 대화도 읽습니다. 개인정보와 설치를 정리했습니다.',
    twitterDescription: 'Wenlan: 코딩 에이전트를 위한 로컬 공유 기억. 자동 Steep을 켜면 무엇을 읽는지 정리.',
    audience: '여러 AI 코딩 도구를 쓰면서 데이터 흐름을 파악한 채 결정 사항을 공유하려는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Wenlan 리뷰',
    targetKeywords: [
      'wenlan',
      'wenlan 리뷰',
      'ai 에이전트 로컬 메모리',
      'claude code 공유 메모리',
      'codex 메모리 mcp',
      'llm wiki',
      '에이전트 markdown 지식 베이스',
    ],
    current_models_mentioned: ['bge-base-en-v1.5', 'Qwen3.5 4B', 'Qwen3.5 9B'],
    current_hardware_mentioned: ['Mac', 'Windows', 'Linux', 'Apple Silicon'],
    leadAnswerBlock: '**Wenlan은 여러 AI 도구가 쓰는 메모, 규칙, 출처 달린 페이지를 한곳에 둡니다.** **선택 기능인 자동 Steep을 켜면 Claude Code와 Codex의 대화도 읽습니다.**',
    quickAnswerTop: {
      ko: {
        question: '에이전트 대화가 클라우드로 전송됩니까?',
        answer: '기본 설정에서는 아닙니다. README에 따르면 새 설치에서 자동 Steep은 꺼져 있고, 클라우드 모델로 켜면 그 모델이 처리하는 글을 받습니다.',
        bullets: [
          '페이지는 내 컴퓨터의 Markdown 파일입니다.',
          '검색에 API 키가 필요 없습니다.',
          'macOS, Windows, Linux 데스크톱 앱이 있습니다.',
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
        label: 'Wenlan 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Wenlan이란 무엇입니까',
        anchor: 'what-is-wenlan',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '자료에 설명된 기능',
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
        label: '적합한 사용자',
        anchor: 'who-should-use',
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
        label: '관련 글',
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
            text: 'Wenlan은 로컬 서비스, 앱, 명령줄로 메모와 에이전트 기억을 출처가 달린 페이지로 정리합니다.',
          },
          {
            type: 'plain-terms',
            text: '한 AI 도구에 알려 준 결정을 다른 도구가 나중에 출처와 함께 찾습니다.',
          },
        ],
        items: [
          '유지 관리: v0.24.3이 2026년 12월 25일에 나와 방치 프로젝트 경고는 없습니다.',
          '성숙도: 아직 1.0 이전입니다.',
          '라이선스: 런타임과 도구는 Apache 2.0, 데스크톱 앱은 AGPL-3.0.',
          '가격: 무료입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '사이트, 저장소 문서, 릴리스를 근거로 합니다. PromptQuorum은 아무것도 실행하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Wenlan 설치 전에 확인할 점',
        content: '**무엇을 읽고 무엇이 밖으로 나가며 무엇이 미서명인지 확인하십시오.**',
        items: [
          '자동 Steep: 새 설치에서는 꺼져 있고 `wenlan steep disable`로 다시 끌 수 있습니다.',
          '클라우드 도구: 에이전트는 Wenlan에서 읽은 내용을 자체 제공사로 보낼 수 있습니다.',
          '네트워크: [개인정보 문서](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)에 따르면 검색 모델을 한 번 내려받고 업데이트를 확인합니다.',
          '서명: macOS 앱은 서명·공증되었고 Windows 설치 파일은 아직 서명이 없습니다.',
          '대안: MCP 방식의 Markdown 메모리만 원하면 [Basic Memory](/ko/power-local-llm/basic-memory-review).',
        ],
        note: '2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 Wenlan을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-wenlan',
        title: 'Wenlan이란 무엇입니까',
        content: [
          '**Wenlan은 나와 팀, 에이전트의 공유 두뇌를 표방합니다.** Qi-Xuan Lu가 [GitHub](https://github.com/wenlan-app/wenlan)에서 관리하며 Rust와 Tauri로 만들어졌습니다.',
          '파일, 폴더, Obsidian이나 Logseq 보관함, 웹 링크, ChatGPT·Claude 내보내기를 가져옵니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**데스크톱 앱을 내려받거나 터미널 명령 하나를 실행합니다.**'],
        columns: ['항목', '받는 방법'],
        rows: [
          {
            '항목': '데스크톱',
            '받는 방법': '[다운로드 페이지](https://wenlan.app/download): macOS(Apple Silicon), Windows x64, Linux x64',
          },
          {
            '항목': '터미널',
            '받는 방법': '`npx -y wenlan setup` (Node.js 필요)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[wenlan.app](https://wenlan.app/)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[개인정보 문서](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/wenlan-app/wenlan](https://github.com/wenlan-app/wenlan)',
          },
        ],
        note: 'Windows에서는 공식 Releases 페이지에서 받은 파일인지 확인한 뒤 SmartScreen 경고를 허용하라고 안내합니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        itemHeadings: true,
        content: ['**요구 사항은 플랫폼마다 다르며 확인한 문서에는 메모리 수치가 없습니다.**'],
        columns: ['항목', '자료의 설명'],
        rows: [
          {
            '항목': 'macOS',
            '자료의 설명': 'Apple Silicon',
          },
          {
            '항목': 'Linux 데스크톱',
            '자료의 설명': 'x64, glibc 2.39 이상과 WebKitGTK 4.1',
          },
          {
            '항목': '첫 실행',
            '자료의 설명': '약 210 MB 검색 모델 다운로드를 위한 인터넷',
          },
          {
            '항목': '선택 모델',
            '자료의 설명': '기기의 Qwen3.5 4B·9B, Ollama, LM Studio 또는 클라우드 제공자',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '자료에 설명된 기능',
        items: [
          '**출처 페이지.** 단어 비교로 인용을 확인하고 대부분이 맞지 않으면 AI가 쓴 페이지를 거부합니다. 프로젝트는 일치가 증명은 아니라고 밝힙니다.',
          '**규칙과 스킬.** 연결된 다른 도구에도 기록합니다.',
          '**통제.** 페이지를 잠그면 AI 수정은 승인을 기다리고 이전 버전을 복원할 수 있습니다.',
          '**팀.** 직접 운영하는 서버에서 고른 페이지만 공유합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트에 따르면 라이브러리는 기본적으로 내 컴퓨터에 남고 사용 통계는 꺼져 있습니다.** 실험적인 웹 접근은 직접 켜야 하며 wenlan.app의 중계를 통해 웹 AI 앱이 라이브러리에 접속합니다. [개인정보 문서](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md)는 페이지의 원격 이미지가 해당 서버에서 불려 온다는 점도 밝힙니다. PromptQuorum은 네트워크 트래픽을 살펴보지 않았습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**검색 품질.** 공개 점수는 프로젝트가 측정한 검색 성능이며 답변 품질이 아닙니다.',
          '**한국어 자료.** 문서에 따르면 검색 임베딩 모델이 영어용이라 한국어 의미 검색은 약할 수 있습니다.',
          '**보안 감사.** 외부 감사 언급이 없습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '같은 결정을 여러 번 설명하는 **다중 에이전트 개발자**.',
          '출처가 달린 Markdown 페이지를 원하는 **기록 중심 사용자**.',
          '성숙한 1.0 제품이나 Intel Mac 앱을 원하면 **맞지 않습니다**.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[Basic Memory](/ko/power-local-llm/basic-memory-review)',
            '플랫폼': 'Mac, Windows, Linux, Web',
            '가격 / 라이선스': '부분 무료 / AGPL-3.0',
            '주요 차이': 'MCP로 제공하는 Markdown 메모리, 유료 동기화는 선택',
          },
          {
            '앱': '[Mem0](/ko/power-local-llm/mem0-review)',
            '플랫폼': 'Mac, Linux, Windows, 자체 호스팅',
            '가격 / 라이선스': '부분 무료 / Apache-2.0',
            '주요 차이': '개발자용 메모리 계층, 라이브러리 또는 서버',
          },
          {
            '앱': '[claude-mem](/ko/power-local-llm/claude-mem-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 무료 / Apache-2.0',
            '주요 차이': '코딩 에이전트용 세션 메모리',
          },
        ],
        note: '가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하십시오. 어느 것도 Wenlan과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'API 키가 필요합니까?',
            a: '프로젝트에 따르면 필요 없습니다. 검색은 로컬 임베딩 모델을 씁니다.',
          },
          {
            q: 'Obsidian 보관함을 쓸 수 있습니까?',
            a: '예, 따라가며 허용하지 않으면 노트를 수정하지 않습니다.',
          },
          {
            q: '데이터는 어디에 있습니까?',
            a: '페이지는 `~/.wenlan`, 데이터베이스는 운영체제의 앱 데이터 폴더에 있습니다.',
          },
          {
            q: 'Intel Mac에서 동작합니까?',
            a: '문서에는 Intel Mac용 전체 런타임이 지원되지 않는다고 나옵니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Wenlan은 여러 에이전트에 들여다볼 수 있는 기억을 주려는 야심 있고 릴리스가 잦은 도구입니다. 네트워크 사용 설명이 자세합니다. 어떤 모델이 대화를 읽을지 정하기 전까지 자동 Steep은 꺼 두고, 1.0 이전의 변화를 예상하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[공식 웹사이트: wenlan.app](https://wenlan.app/) — 2026년 12월 25일 확인.',
          '[다운로드 페이지: wenlan.app/download](https://wenlan.app/download) — 2026년 12월 25일 확인.',
          '[README와 문서: wenlan-app/wenlan](https://github.com/wenlan-app/wenlan) — 2026년 12월 25일 확인.',
          '[개인정보 안내: docs/PRIVACY.md](https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md) — 2026년 12월 25일 확인.',
          '[문서: docs/setup-and-data.md](https://github.com/wenlan-app/wenlan/blob/main/docs/setup-and-data.md) — 2026년 12월 25일 확인.',
          '[릴리스 페이지: v0.24.3](https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3) — 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Basic Memory: 리뷰](/ko/power-local-llm/basic-memory-review)',
          '[Mem0: 리뷰](/ko/power-local-llm/mem0-review)',
          '[claude-mem: 리뷰](/ko/power-local-llm/claude-mem-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
