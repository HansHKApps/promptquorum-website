// agentmemory Review
// Slug: agentmemory-review
// Sources read 2026-12-25, no hands-on testing: agent-memory.dev (home, privacy), github.com/rohitg00/agentmemory (README, release v0.9.40 of 2026-12-23,
// open issues 1486 and 1927). Free software: no storefront prices, so no currency localisation needed. No company or country named by the project.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.agent-memory.dev',
    nugget: {
      angle: 'hooks record your prompts',
      fact: 'The privacy page says that with hooks installed the software records prompts, tool calls and their results and the assistant\'s final replies, redacting private blocks and common secret formats.',
      sourceUrl: 'https://www.agent-memory.dev/privacy',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'agentmemory Review: Its Hooks Record Your Prompts',
    seoTitle: 'agentmemory Review: Its Hooks Record Your Prompts',
    intro: '[agentmemory](https://www.agent-memory.dev) is a free, open-source memory server that lets coding agents such as Claude Code and Codex save decisions and recall them later. It works with local models through Ollama or LM Studio. This review covers version 0.9.40, released on 23 December 2026, and rests on the project’s website, privacy page and repository, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'agentmemory review: free local memory for coding agents. With hooks installed it records prompts, tool results and replies, so check what it stores.',
    twitterDescription: 'agentmemory review: local-first memory for coding agents. Its hooks record prompts and tool output; redaction covers common secret formats.',
    audience: 'Developers who use coding agents and want shared memory without sending project history to a cloud service.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'agentmemory review',
    targetKeywords: [
      'agentmemory review',
      'agentmemory',
      'agent memory mcp',
      'agentmemory ollama',
      'agentmemory privacy',
      'claude code memory',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**agentmemory gives coding agents a shared memory that is stored on your machine by default, over MCP, plugins and a REST API.** **The thing to weigh: once hooks are installed, it records your prompts, tool results and the agent’s replies.**',
    quickAnswerTop: {
      en: {
        question: 'Does agentmemory work fully offline?',
        answer: 'It can. The default needs no model provider and searches by keyword. Local embeddings download a model once, and a local Ollama or LM Studio server can handle summaries.',
        bullets: [
          'Apache 2.0 license and no paid plan found.',
          'Needs Node.js 20 or newer.',
          'The project says it sends no usage data.',
          'Latest release: 0.9.40, dated 23 December 2026.',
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
        label: 'Before You Install agentmemory',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is agentmemory?',
        anchor: 'what-is-agentmemory',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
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
            text: 'agentmemory is a local-first memory server that several coding agents can share.',
          },
          {
            type: 'plain-terms',
            text: 'You run it on your computer, connect your agents, and they can look up what was decided in earlier sessions.',
          },
        ],
        items: [
          'Price: free under Apache 2.0.',
          'Default: keyword search without any API key.',
          'Capture: hooks record prompts, tool input and output and final replies.',
          'Models: LLM features stay off until you choose a provider.',
          'Maintenance: release 0.9.40 is dated 23 December 2026, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on public sources read on 25 December 2026. PromptQuorum has not run agentmemory, so recall quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install agentmemory',
        content: '**Decide what you want captured before you connect an agent to agentmemory.**',
        items: [
          'Worth knowing first: with hooks installed, prompts, tool calls with results and final replies are recorded, per the [privacy page](https://www.agent-memory.dev/privacy).',
          'Known limit: an open [user report](https://github.com/rohitg00/agentmemory/issues/1486) says repeated consolidation runs write reworded duplicate memories.',
          'Be careful: redaction covers private blocks and common secret formats, so other secrets can be stored.',
          'Alternatives: [total-agent-memory](/power-local-llm/total-agent-memory-review), [Basic Memory](/power-local-llm/basic-memory-review) or [Cognee](/power-local-llm/cognee-review).',
          'What this page adds: capture, storage location and cloud options in one place.',
        ],
        note: 'Read on 25 December 2026; these are the project’s statements and user reports, not test results.',
      },
      overview: {
        id: 'what-is-agentmemory',
        title: 'What Is agentmemory?',
        content: [
          '**agentmemory is a server you start with one command; agents connect through hooks, plugins, MCP or HTTP.** It listens on your own computer by default, with the API on port 3111 and a viewer on port 3113 where you can browse, edit and delete memories.',
          'The project is published by the GitHub user rohitg00 under Apache 2.0. The website says agent-memory.dev is the only official site; the code is at [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**agentmemory is installed from npm with one command; there is no desktop installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Start setup',
            'How to get it': '`npx -y @agentmemory/agentmemory@latest`',
          },
          {
            Option: 'Windows notes',
            'How to get it': '[Windows](https://github.com/rohitg00/agentmemory#windows)',
          },
          {
            Option: 'Website',
            'How to get it': '[agent-memory.dev](https://www.agent-memory.dev)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[agent-memory.dev/privacy](https://www.agent-memory.dev/privacy)',
          },
        ],
        note: 'Version reviewed: 0.9.40, released on 23 December 2026 per GitHub, the latest release at the time of checking. A terminal is required.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        itemHeadings: true,
        content: [
          '**You need Node.js; extra models are optional.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Node.js',
            'What the sources say': '20 or newer, with npm and npx',
          },
          {
            Item: 'macOS and Linux',
            'What the sources say': 'curl, a POSIX shell and tar',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Native Windows 10/11 or WSL2',
          },
          {
            Item: 'Runtime',
            'What the sources say': 'The iii engine is downloaded automatically',
          },
          {
            Item: 'Local model',
            'What the sources say': 'Optional: Ollama, LM Studio, vLLM or llama.cpp',
          },
          {
            Item: 'Price',
            'What the sources say': 'Free; no paid plan found',
          },
        ],
        note: 'The README suggests qwen3:8b as a balanced choice on a 16 GB machine for summaries. That is the maker’s suggestion, not a tested figure.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Each item comes from the README or the release notes; none was tested.**',
        ],
        items: [
          '**Capture.** Hooks and plugins record supported session events.',
          '**Search.** Keyword search by default; local or remote embeddings add semantic search.',
          '**Handoffs.** One agent can read history saved by another.',
          '**Viewer.** Browse, edit, export and forget memories.',
          '**Workspaces.** Token-scoped shared memory for teams and bots.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Memories are stored in a folder in your user directory, outside your repository, unless you configure a remote backend.** The project’s privacy page says the software sends no usage data. The website itself uses Google Analytics.',
          'According to the privacy page, data leaves your computer only through things you configure: a cloud model or embedding provider, a remote server, mesh sync or a remote workspace. Keys alone do not turn on remote embeddings, per the README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Hooks write what you type and what tools return into the store. Do not paste passwords or client data into a session you do not want saved, and review the store in the viewer.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who switch between coding agents** and want one memory.',
          '**Local-model users** who want memory without a cloud account.',
          '**Teams** ready to manage tokens and secrets for shared access.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Recall quality.** The project publishes retrieval comparisons it ran itself; PromptQuorum did not repeat them.',
          '**Redaction.** Which secrets are removed in practice was not checked.',
          '**Integrations.** An open [user report](https://github.com/rohitg00/agentmemory/issues/1927) says the OpenCode plugin breaks session compaction.',
          '**Operator.** No company, country or legal notice was found on the site.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'Tool',
          'License',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[total-agent-memory](/power-local-llm/total-agent-memory-review)',
            License: 'MIT',
            'Key difference': 'Local memory server over MCP with optional capture hooks',
          },
          {
            Tool: '[Basic Memory](/power-local-llm/basic-memory-review)',
            License: 'AGPL-3.0',
            'Key difference': 'Notes kept as Markdown files that agents read and write',
          },
          {
            Tool: '[Cognee](/power-local-llm/cognee-review)',
            License: 'Apache-2.0',
            'Key difference': 'Knowledge-graph memory for agents',
          },
        ],
        note: 'Licences as listed in the directory; none of these was tested against agentmemory.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is agentmemory free?',
            a: 'The code is Apache 2.0 and no paid plan was found. Cloud model providers you connect bill separately.',
          },
          {
            q: 'Where is the data kept?',
            a: 'In your user data folder, for example under Application Support on macOS or AppData on Windows. You can choose another folder.',
          },
          {
            q: 'Does it send telemetry?',
            a: 'The privacy page says the software sends no usage data. PromptQuorum did not inspect its traffic.',
          },
          {
            q: 'Do I need a model at all?',
            a: 'No. Without a provider it uses keyword search; summaries written by a model need a provider.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'agentmemory suits developers who want coding agents to share project memory on their own machine. Install the hooks only if you are comfortable with prompts and tool output being stored, keep remote providers off unless you need them, and check the store now and then.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[agentmemory website](https://www.agent-memory.dev) — official site.',
          '[Privacy page](https://www.agent-memory.dev/privacy) — what is recorded, redacted and sent.',
          '[Repository and README](https://github.com/rohitg00/agentmemory#readme) — installation, providers and data storage.',
          '[Release v0.9.40](https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40) — release notes dated 23 December 2026.',
          '[Issue 1486](https://github.com/rohitg00/agentmemory/issues/1486) — user report on duplicate memories.',
          '[Issue 1927](https://github.com/rohitg00/agentmemory/issues/1927) — user report on the OpenCode plugin.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[total-agent-memory](/power-local-llm/total-agent-memory-review) — Local memory server over MCP with optional capture hooks',
          '[Basic Memory](/power-local-llm/basic-memory-review) — Notes kept as Markdown files that agents read and write',
          '[Cognee](/power-local-llm/cognee-review) — Knowledge-graph memory for agents',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'agentmemory Review: Its Hooks Record Your Prompts',
      description: 'agentmemory review: free local memory for coding agents. With hooks installed it records prompts, tool results and replies, so check what it stores.',
      url: 'https://www.promptquorum.com/power-local-llm/agentmemory-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'agentmemory',
          url: 'https://www.agent-memory.dev',
          operatingSystem: 'macOS, Windows, Linux',
          license: 'Apache-2.0',
          softwareVersion: '0.9.40',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/agentmemory-review',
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
          name: 'agentmemory Review',
          item: 'https://www.promptquorum.com/power-local-llm/agentmemory-review',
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
    title: 'agentmemory: Hooks speichern Ihre Prompts mit',
    seoTitle: 'agentmemory-Rezension: Hooks speichern Ihre Prompts',
    intro: '[agentmemory](https://www.agent-memory.dev) ist ein kostenloser, quelloffener Speicherserver, mit dem Coding-Agenten wie Claude Code und Codex Entscheidungen sichern und später abrufen. Er funktioniert mit lokalen Modellen über Ollama oder LM Studio. Diese Rezension behandelt Version 0.9.40 vom 23. Dezember 2026 und beruht auf Website, Datenschutzseite und Repository, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'agentmemory-Rezension: lokaler Speicher für Coding-Agenten. Mit Hooks landen Prompts, Werkzeugausgaben und Antworten im Speicher. Vorher prüfen.',
    twitterDescription: 'agentmemory-Rezension: lokaler Speicher für Coding-Agenten. Hooks zeichnen Prompts und Ausgaben auf; geschwärzt werden gängige Geheimnisformate.',
    audience: 'Entwickler mit Coding-Agenten, die ein gemeinsames Gedächtnis wollen, ohne die Projekthistorie an einen Cloud-Dienst zu senden.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'agentmemory rezension',
    targetKeywords: [
      'agentmemory rezension',
      'agentmemory',
      'agent memory mcp',
      'agentmemory ollama',
      'agentmemory datenschutz',
      'claude code gedächtnis',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**agentmemory gibt Coding-Agenten über MCP, Plugins und eine REST-API ein gemeinsames Gedächtnis, das standardmäßig auf Ihrem Rechner liegt.** **Abzuwägen ist: Sind Hooks installiert, werden Ihre Prompts, Werkzeugergebnisse und die Antworten des Agenten gespeichert.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert agentmemory vollständig offline?',
        answer: 'Das ist möglich. In der Voreinstellung braucht es keinen Modellanbieter und sucht nach Stichwörtern. Lokale Embeddings laden einmalig ein Modell, ein lokaler Ollama- oder LM-Studio-Server kann Zusammenfassungen übernehmen.',
        bullets: [
          'Apache-2.0-Lizenz, kein Bezahltarif gefunden.',
          'Benötigt Node.js 20 oder neuer.',
          'Laut Projekt werden keine Nutzungsdaten gesendet.',
          'Neueste Version: 0.9.40 vom 23. Dezember 2026.',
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
        label: 'Vor der Installation von agentmemory',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist agentmemory?',
        anchor: 'what-is-agentmemory',
      },
      {
        label: 'Bezug und Download',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'agentmemory ist ein lokal ausgerichteter Speicherserver, den sich mehrere Coding-Agenten teilen können.',
          },
          {
            type: 'plain-terms',
            text: 'Er läuft auf Ihrem Computer; Ihre Agenten sehen damit nach, was in früheren Sitzungen entschieden wurde.',
          },
        ],
        items: [
          'Preis: kostenlos unter Apache 2.0.',
          'Voreinstellung: Stichwortsuche ohne API-Schlüssel.',
          'Erfassung: Hooks speichern Prompts, Werkzeugein- und -ausgaben und Schlussantworten.',
          'Modelle: LLM-Funktionen bleiben aus, bis Sie einen Anbieter wählen.',
          'Pflege: Version 0.9.40 vom 23. Dezember 2026, daher keine Warnung wegen eines veralteten Projekts.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind öffentliche Quellen vom 25. Dezember 2026. PromptQuorum hat agentmemory nicht ausgeführt; Trefferqualität und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von agentmemory',
        content: '**Legen Sie fest, was erfasst werden soll, bevor Sie einen Agenten mit agentmemory verbinden.**',
        items: [
          'Vorab wichtig: Mit Hooks werden laut [Datenschutzseite](https://www.agent-memory.dev/privacy) Prompts, Werkzeugaufrufe samt Ergebnissen und Schlussantworten gespeichert.',
          'Bekannte Grenze: Eine offene [Nutzermeldung](https://github.com/rohitg00/agentmemory/issues/1486) berichtet, dass wiederholte Konsolidierung umformulierte Dubletten erzeugt.',
          'Vorsicht: Geschwärzt werden private Blöcke und gängige Geheimnisformate, andere Geheimnisse können gespeichert werden.',
          'Alternativen: [total-agent-memory](/de/power-local-llm/total-agent-memory-review), [Basic Memory](/de/power-local-llm/basic-memory-review) oder [Cognee](/de/power-local-llm/cognee-review).',
          'Was diese Seite ergänzt: Erfassung, Speicherort und Cloud-Optionen an einem Ort.',
        ],
        note: 'Gelesen am 25. Dezember 2026; dies sind Projektangaben und Nutzermeldungen, keine Testergebnisse.',
      },
      overview: {
        id: 'what-is-agentmemory',
        title: 'Was ist agentmemory?',
        content: [
          '**agentmemory ist ein Server, den Sie mit einem Befehl starten; Agenten verbinden sich über Hooks, Plugins, MCP oder HTTP.** Er lauscht standardmäßig auf dem eigenen Rechner, mit API auf Port 3111 und einem Viewer auf Port 3113 zum Ansehen, Bearbeiten und Löschen.',
          'Veröffentlicht wird das Projekt vom GitHub-Nutzer rohitg00 unter Apache 2.0. Laut Website ist agent-memory.dev die einzige offizielle Seite; der Code liegt unter [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Download',
        itemHeadings: true,
        content: [
          '**agentmemory wird mit einem Befehl aus npm installiert; ein Desktop-Installationsprogramm gibt es nicht.**',
        ],
        columns: [
          'Weg',
          'So bekommst du es',
        ],
        rows: [
          {
            Weg: 'Einrichtung starten',
            'So bekommst du es': '`npx -y @agentmemory/agentmemory@latest`',
          },
          {
            Weg: 'Hinweise zu Windows',
            'So bekommst du es': '[Windows](https://github.com/rohitg00/agentmemory#windows)',
          },
          {
            Weg: 'Website',
            'So bekommst du es': '[agent-memory.dev](https://www.agent-memory.dev)',
          },
          {
            Weg: 'Quellcode',
            'So bekommst du es': '[github.com/rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So bekommst du es': '[agent-memory.dev/privacy](https://www.agent-memory.dev/privacy)',
          },
        ],
        note: 'Geprüfte Version: 0.9.40, laut GitHub am 23. Dezember 2026 veröffentlicht und zum Prüfzeitpunkt das neueste Release. Ein Terminal ist nötig.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Sie brauchen Node.js; zusätzliche Modelle sind optional.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Node.js',
            'Laut Quellen': '20 oder neuer, mit npm und npx',
          },
          {
            Punkt: 'macOS und Linux',
            'Laut Quellen': 'curl, POSIX-Shell und tar',
          },
          {
            Punkt: 'Windows',
            'Laut Quellen': 'Natives Windows 10/11 oder WSL2',
          },
          {
            Punkt: 'Laufzeit',
            'Laut Quellen': 'Die iii-Engine wird automatisch geladen',
          },
          {
            Punkt: 'Lokales Modell',
            'Laut Quellen': 'Optional: Ollama, LM Studio, vLLM oder llama.cpp',
          },
          {
            Punkt: 'Preis',
            'Laut Quellen': 'Kostenlos; kein Bezahltarif gefunden',
          },
        ],
        note: 'Die README schlägt für Zusammenfassungen qwen3:8b auf einem 16-GB-Rechner vor. Das ist ein Herstellervorschlag, kein geprüfter Wert.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt aus README oder Versionshinweisen; keiner wurde getestet.**',
        ],
        items: [
          '**Erfassung.** Hooks und Plugins speichern unterstützte Sitzungsereignisse.',
          '**Suche.** Stichwortsuche als Standard; lokale oder entfernte Embeddings ergänzen die semantische Suche.',
          '**Übergaben.** Ein Agent kann den Verlauf eines anderen lesen.',
          '**Viewer.** Erinnerungen ansehen, bearbeiten, exportieren und löschen.',
          '**Workspaces.** Geteilter Speicher mit Token für Teams und Bots.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die Erinnerungen liegen in einem Ordner Ihres Benutzerverzeichnisses außerhalb des Repositorys, sofern kein entferntes Backend eingerichtet ist.** Laut Datenschutzseite sendet die Software keine Nutzungsdaten. Die Website selbst nutzt Google Analytics.',
          'Laut Datenschutzseite verlassen Daten Ihren Rechner nur über das, was Sie einrichten: Cloud-Modelle oder Embedding-Anbieter, entfernter Server, Mesh-Sync oder entfernter Workspace. Schlüssel allein aktivieren laut README keine entfernten Embeddings.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Hooks schreiben Ihre Eingaben und Werkzeugausgaben in den Speicher. Fügen Sie keine Passwörter oder Kundendaten in Sitzungen ein, die nicht gespeichert werden sollen, und prüfen Sie den Bestand im Viewer.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Entwickler, die zwischen Coding-Agenten wechseln** und ein gemeinsames Gedächtnis wollen.',
          '**Nutzer lokaler Modelle**, die Gedächtnis ohne Cloud-Konto möchten.',
          '**Teams**, die Tokens und Geheimnisse für geteilten Zugriff verwalten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Trefferqualität.** Das Projekt veröffentlicht selbst durchgeführte Abrufvergleiche; PromptQuorum hat sie nicht wiederholt.',
          '**Schwärzung.** Welche Geheimnisse praktisch entfernt werden, wurde nicht geprüft.',
          '**Integrationen.** Eine offene [Nutzermeldung](https://github.com/rohitg00/agentmemory/issues/1927) berichtet, dass das OpenCode-Plugin die Verdichtung der Sitzung stört.',
          '**Betreiber.** Auf der Website wurde weder Firma noch Land noch Impressum gefunden.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: [
          'Tool',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            Tool: '[total-agent-memory](/de/power-local-llm/total-agent-memory-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Lokaler MCP-Speicherserver mit optionalen Capture-Hooks',
          },
          {
            Tool: '[Basic Memory](/de/power-local-llm/basic-memory-review)',
            Lizenz: 'AGPL-3.0',
            'Wichtigster Unterschied': 'Notizen als Markdown-Dateien, die Agenten lesen und schreiben',
          },
          {
            Tool: '[Cognee](/de/power-local-llm/cognee-review)',
            Lizenz: 'Apache-2.0',
            'Wichtigster Unterschied': 'Wissensgraph-Speicher für Agenten',
          },
        ],
        note: 'Lizenzen laut Verzeichnis; keines dieser Werkzeuge wurde gegen agentmemory getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist agentmemory kostenlos?',
            a: 'Der Code steht unter Apache 2.0, ein Bezahltarif wurde nicht gefunden. Angeschlossene Cloud-Anbieter rechnen separat ab.',
          },
          {
            q: 'Wo liegen die Daten?',
            a: 'Im Datenordner Ihres Benutzers, etwa unter Application Support bei macOS oder AppData bei Windows. Ein anderer Ordner ist wählbar.',
          },
          {
            q: 'Sendet es Telemetrie?',
            a: 'Laut Datenschutzseite sendet die Software keine Nutzungsdaten. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
          },
          {
            q: 'Brauche ich überhaupt ein Modell?',
            a: 'Nein. Ohne Anbieter wird nach Stichwörtern gesucht; von Modellen geschriebene Zusammenfassungen brauchen einen Anbieter.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'agentmemory eignet sich für Entwickler, deren Coding-Agenten Projektwissen auf dem eigenen Rechner teilen sollen. Installieren Sie die Hooks nur, wenn gespeicherte Prompts und Ausgaben für Sie in Ordnung sind, lassen Sie entfernte Anbieter aus und prüfen Sie den Bestand gelegentlich.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[agentmemory-Website](https://www.agent-memory.dev) — offizielle Website.',
          '[Datenschutzseite](https://www.agent-memory.dev/privacy) — was erfasst, geschwärzt und gesendet wird.',
          '[Repository und README](https://github.com/rohitg00/agentmemory#readme) — Installation, Anbieter und Speicherort.',
          '[Version v0.9.40](https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40) — Versionshinweise vom 23. Dezember 2026.',
          '[Meldung 1486](https://github.com/rohitg00/agentmemory/issues/1486) — Nutzermeldung zu Dubletten.',
          '[Meldung 1927](https://github.com/rohitg00/agentmemory/issues/1927) — Nutzermeldung zum OpenCode-Plugin.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[total-agent-memory](/de/power-local-llm/total-agent-memory-review) — Lokaler MCP-Speicherserver mit optionalen Capture-Hooks',
          '[Basic Memory](/de/power-local-llm/basic-memory-review) — Notizen als Markdown-Dateien, die Agenten lesen und schreiben',
          '[Cognee](/de/power-local-llm/cognee-review) — Wissensgraph-Speicher für Agenten',
          '[Verzeichnis für Software für lokale KI](/de/directory) — der vollständige Katalog der Werkzeuge für lokale KI.',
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
    title: 'agentmemory : ses hooks enregistrent vos prompts',
    seoTitle: 'Avis agentmemory : ses hooks enregistrent vos prompts',
    intro: '[agentmemory](https://www.agent-memory.dev) est un serveur de mémoire gratuit et open source permettant à des agents de code comme Claude Code et Codex de conserver des décisions et de les retrouver. Il fonctionne avec des modèles locaux via Ollama ou LM Studio. Cet avis porte sur la version 0.9.40 du 23 décembre 2026, d’après le site, la page de confidentialité et le dépôt lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé le logiciel.',
    metaDescription: 'Avis agentmemory : mémoire locale pour agents de code. Avec les hooks, prompts, sorties d’outils et réponses sont enregistrés. Vérifiez le contenu.',
    twitterDescription: 'Avis agentmemory : mémoire locale pour agents de code. Les hooks enregistrent prompts et sorties ; seuls les formats courants sont masqués.',
    audience: 'Développeurs utilisant des agents de code qui veulent une mémoire partagée sans envoyer l’historique du projet vers un service cloud.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis agentmemory',
    targetKeywords: [
      'avis agentmemory',
      'agentmemory',
      'mémoire agent mcp',
      'agentmemory ollama',
      'agentmemory confidentialité',
      'mémoire claude code',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**agentmemory donne aux agents de code une mémoire commune, stockée sur votre machine par défaut, via MCP, des plugins et une API REST.** **Point à peser : une fois les hooks installés, vos prompts, résultats d’outils et réponses de l’agent sont enregistrés.**',
    quickAnswerTop: {
      fr: {
        question: 'agentmemory fonctionne-t-il entièrement hors ligne ?',
        answer: 'C’est possible. Par défaut, aucun fournisseur de modèle n’est requis et la recherche se fait par mots-clés. Les embeddings locaux téléchargent un modèle une fois, et un serveur Ollama ou LM Studio peut gérer les résumés.',
        bullets: [
          'Licence Apache 2.0, aucune offre payante trouvée.',
          'Nécessite Node.js 20 ou plus.',
          'Le projet dit n’envoyer aucune donnée d’usage.',
          'Dernière version : 0.9.40, du 23 décembre 2026.',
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
        label: 'Avant d’installer agentmemory',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que agentmemory ?',
        anchor: 'what-is-agentmemory',
      },
      {
        label: 'Obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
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
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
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
            text: 'agentmemory est un serveur de mémoire axé sur le local que plusieurs agents de code peuvent partager.',
          },
          {
            type: 'plain-terms',
            text: 'Vous le lancez sur votre ordinateur, connectez vos agents, et ils retrouvent ce qui a été décidé auparavant.',
          },
        ],
        items: [
          'Prix : gratuit sous Apache 2.0.',
          'Par défaut : recherche par mots-clés sans clé API.',
          'Capture : les hooks enregistrent prompts, entrées et sorties d’outils et réponses finales.',
          'Modèles : les fonctions LLM restent coupées tant qu’aucun fournisseur n’est choisi.',
          'Maintenance : version 0.9.40 du 23 décembre 2026, donc pas d’alerte de projet abandonné.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur des sources publiques lues le 25 décembre 2026. PromptQuorum n’a pas exécuté agentmemory ; qualité de rappel et vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer agentmemory',
        content: '**Décidez ce qui doit être capturé avant de connecter un agent à agentmemory.**',
        items: [
          'À savoir d’abord : avec les hooks, prompts, appels d’outils avec résultats et réponses finales sont enregistrés, selon la [page de confidentialité](https://www.agent-memory.dev/privacy).',
          'Limite connue : un [signalement d’utilisateur](https://github.com/rohitg00/agentmemory/issues/1486) ouvert indique que des consolidations répétées créent des doublons reformulés.',
          'Prudence : le masquage vise les blocs privés et les formats de secrets courants ; d’autres secrets peuvent être stockés.',
          'Alternatives : [total-agent-memory](/fr/power-local-llm/total-agent-memory-review), [Basic Memory](/fr/power-local-llm/basic-memory-review) ou [Cognee](/fr/power-local-llm/cognee-review).',
          'Apport de cette page : capture, emplacement des données et options cloud réunis.',
        ],
        note: 'Lu le 25 décembre 2026 ; il s’agit d’affirmations du projet et de signalements, pas de résultats de tests.',
      },
      overview: {
        id: 'what-is-agentmemory',
        title: 'Qu’est-ce que agentmemory ?',
        content: [
          '**agentmemory est un serveur lancé par une commande ; les agents s’y connectent par hooks, plugins, MCP ou HTTP.** Il écoute par défaut sur votre ordinateur, avec l’API sur le port 3111 et un visualiseur sur le port 3113 pour consulter, modifier et supprimer.',
          'Le projet est publié par l’utilisateur GitHub rohitg00 sous Apache 2.0. Le site indique qu’agent-memory.dev est le seul site officiel ; le code est sur [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        itemHeadings: true,
        content: [
          '**agentmemory s’installe depuis npm avec une seule commande ; il n’y a pas d’installateur de bureau.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Lancer l’installation',
            'Comment l’obtenir': '`npx -y @agentmemory/agentmemory@latest`',
          },
          {
            Option: 'Notes pour Windows',
            'Comment l’obtenir': '[Windows](https://github.com/rohitg00/agentmemory#windows)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[agent-memory.dev](https://www.agent-memory.dev)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[agent-memory.dev/privacy](https://www.agent-memory.dev/privacy)',
          },
        ],
        note: 'Version examinée : 0.9.40, publiée le 23 décembre 2026 selon GitHub, dernière version au moment de la vérification. Un terminal est requis.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Il faut Node.js ; les modèles supplémentaires sont facultatifs.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Node.js',
            'Selon les sources': '20 ou plus, avec npm et npx',
          },
          {
            'Élément': 'macOS et Linux',
            'Selon les sources': 'curl, shell POSIX et tar',
          },
          {
            'Élément': 'Windows',
            'Selon les sources': 'Windows 10/11 natif ou WSL2',
          },
          {
            'Élément': 'Moteur',
            'Selon les sources': 'Le moteur iii est téléchargé automatiquement',
          },
          {
            'Élément': 'Modèle local',
            'Selon les sources': 'Facultatif : Ollama, LM Studio, vLLM ou llama.cpp',
          },
          {
            'Élément': 'Prix',
            'Selon les sources': 'Gratuit ; aucune offre payante trouvée',
          },
        ],
        note: 'Le README propose qwen3:8b pour les résumés sur une machine de 16 Go. C’est une suggestion de l’auteur, pas un chiffre testé.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point vient du README ou des notes de version ; aucun n’a été testé.**',
        ],
        items: [
          '**Capture.** Hooks et plugins enregistrent les événements de session pris en charge.',
          '**Recherche.** Mots-clés par défaut ; des embeddings locaux ou distants ajoutent la recherche sémantique.',
          '**Relais.** Un agent peut lire l’historique enregistré par un autre.',
          '**Visualiseur.** Consulter, modifier, exporter et oublier.',
          '**Espaces de travail.** Mémoire partagée par jetons pour équipes et bots.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Les souvenirs sont stockés dans un dossier utilisateur, hors du dépôt, sauf backend distant configuré.** La page de confidentialité indique que le logiciel n’envoie aucune donnée d’usage. Le site web, lui, utilise Google Analytics.',
          'Selon la page de confidentialité, les données ne quittent la machine que par ce que vous configurez : modèle ou embeddings cloud, serveur distant, synchronisation mesh ou espace distant. Selon le README, une clé seule n’active pas les embeddings distants.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Les hooks inscrivent ce que vous tapez et ce que renvoient les outils. N’entrez ni mots de passe ni données clients dans une session à ne pas conserver, et passez la base en revue dans le visualiseur.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Développeurs passant d’un agent à l’autre** qui veulent une seule mémoire.',
          '**Utilisateurs de modèles locaux** voulant une mémoire sans compte cloud.',
          '**Équipes** prêtes à gérer jetons et secrets d’un accès partagé.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité du rappel.** Le projet publie des comparaisons qu’il a menées lui-même ; PromptQuorum ne les a pas refaites.',
          '**Masquage.** Les secrets réellement retirés n’ont pas été vérifiés.',
          '**Intégrations.** Un [signalement](https://github.com/rohitg00/agentmemory/issues/1927) ouvert indique que le plugin OpenCode casse la compaction de session.',
          '**Exploitant.** Ni société, ni pays, ni mentions légales trouvés sur le site.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Outil',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[total-agent-memory](/fr/power-local-llm/total-agent-memory-review)',
            Licence: 'MIT',
            'Différence principale': 'Serveur de mémoire MCP local avec hooks de capture facultatifs',
          },
          {
            Outil: '[Basic Memory](/fr/power-local-llm/basic-memory-review)',
            Licence: 'AGPL-3.0',
            'Différence principale': 'Notes en fichiers Markdown lues et écrites par les agents',
          },
          {
            Outil: '[Cognee](/fr/power-local-llm/cognee-review)',
            Licence: 'Apache-2.0',
            'Différence principale': 'Mémoire en graphe de connaissances pour agents',
          },
        ],
        note: 'Licences telles que listées dans l’annuaire ; aucun de ces outils n’a été testé face à agentmemory.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'agentmemory est-il gratuit ?',
            a: 'Le code est sous Apache 2.0 et aucune offre payante n’a été trouvée. Les fournisseurs cloud connectés facturent à part.',
          },
          {
            q: 'Où sont les données ?',
            a: 'Dans le dossier de données de l’utilisateur, par exemple Application Support sur macOS ou AppData sur Windows. Un autre dossier est possible.',
          },
          {
            q: 'Envoie-t-il de la télémétrie ?',
            a: 'La page de confidentialité dit que le logiciel n’envoie aucune donnée d’usage. PromptQuorum n’a pas inspecté le trafic.',
          },
          {
            q: 'Faut-il un modèle ?',
            a: 'Non. Sans fournisseur, la recherche est par mots-clés ; les résumés écrits par un modèle en demandent un.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'agentmemory convient aux développeurs voulant que leurs agents partagent la mémoire d’un projet sur leur propre machine. N’installez les hooks que si l’enregistrement des prompts et sorties vous convient, laissez les fournisseurs distants coupés et vérifiez la base de temps en temps.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site agentmemory](https://www.agent-memory.dev) — site officiel.',
          '[Page de confidentialité](https://www.agent-memory.dev/privacy) — ce qui est enregistré, masqué et envoyé.',
          '[Dépôt et README](https://github.com/rohitg00/agentmemory#readme) — installation, fournisseurs et stockage.',
          '[Version v0.9.40](https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40) — notes de version du 23 décembre 2026.',
          '[Signalement 1486](https://github.com/rohitg00/agentmemory/issues/1486) — signalement sur les doublons.',
          '[Signalement 1927](https://github.com/rohitg00/agentmemory/issues/1927) — signalement sur le plugin OpenCode.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[total-agent-memory](/fr/power-local-llm/total-agent-memory-review) — Serveur de mémoire MCP local avec hooks de capture facultatifs',
          '[Basic Memory](/fr/power-local-llm/basic-memory-review) — Notes en fichiers Markdown lues et écrites par les agents',
          '[Cognee](/fr/power-local-llm/cognee-review) — Mémoire en graphe de connaissances pour agents',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'agentmemory: sus hooks guardan tus prompts',
    seoTitle: 'Reseña de agentmemory: sus hooks guardan tus prompts',
    intro: '[agentmemory](https://www.agent-memory.dev) es un servidor de memoria gratuito y de código abierto que permite a agentes de código como Claude Code y Codex guardar decisiones y recuperarlas. Funciona con modelos locales mediante Ollama o LM Studio. Esta reseña trata la versión 0.9.40, del 23 de diciembre de 2026, según la web, la página de privacidad y el repositorio leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Reseña de agentmemory: memoria local para agentes de código. Con los hooks se guardan prompts, salidas y respuestas. Revisa qué se almacena.',
    twitterDescription: 'Reseña de agentmemory: memoria local para agentes. Los hooks registran prompts y salidas; solo se ocultan formatos de secretos habituales.',
    audience: 'Desarrolladores con agentes de código que quieren una memoria común sin enviar el historial del proyecto a la nube.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña agentmemory',
    targetKeywords: [
      'reseña agentmemory',
      'agentmemory',
      'memoria de agentes mcp',
      'agentmemory ollama',
      'agentmemory privacidad',
      'memoria claude code',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**agentmemory da a los agentes de código una memoria compartida, guardada en tu equipo por defecto, mediante MCP, plugins y una API REST.** **Lo que debes sopesar: con los hooks instalados se guardan tus prompts, los resultados de herramientas y las respuestas del agente.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona agentmemory sin conexión?',
        answer: 'Puede hacerlo. Por defecto no requiere proveedor de modelos y busca por palabras clave. Los embeddings locales descargan un modelo una vez, y un servidor Ollama o LM Studio puede generar resúmenes.',
        bullets: [
          'Licencia Apache 2.0 y ningún plan de pago encontrado.',
          'Requiere Node.js 20 o superior.',
          'El proyecto dice que no envía datos de uso.',
          'Última versión: 0.9.40, del 23 de diciembre de 2026.',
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
        label: 'Antes de instalar agentmemory',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es agentmemory?',
        anchor: 'what-is-agentmemory',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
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
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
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
            text: 'agentmemory es un servidor de memoria orientado a lo local que varios agentes de código pueden compartir.',
          },
          {
            type: 'plain-terms',
            text: 'Lo ejecutas en tu ordenador, conectas tus agentes y consultan lo decidido en sesiones anteriores.',
          },
        ],
        items: [
          'Precio: gratis con Apache 2.0.',
          'Por defecto: búsqueda por palabras clave sin clave de API.',
          'Captura: los hooks registran prompts, entradas y salidas de herramientas y respuestas finales.',
          'Modelos: las funciones LLM siguen apagadas hasta que elijas proveedor.',
          'Mantenimiento: versión 0.9.40 del 23 de diciembre de 2026, sin aviso de proyecto abandonado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en fuentes públicas leídas el 25 de diciembre de 2026. PromptQuorum no lo ha ejecutado; no se valoran calidad de recuperación ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar agentmemory',
        content: '**Decide qué quieres que se capture antes de conectar un agente a agentmemory.**',
        items: [
          'Conviene saber antes: con los hooks se guardan prompts, llamadas a herramientas con resultados y respuestas finales, según la [página de privacidad](https://www.agent-memory.dev/privacy).',
          'Límite conocido: un [informe de usuario](https://github.com/rohitg00/agentmemory/issues/1486) abierto indica que consolidar varias veces crea duplicados reformulados.',
          'Cuidado: el ocultado cubre bloques privados y formatos de secretos habituales; otros secretos pueden guardarse.',
          'Alternativas: [total-agent-memory](/es/power-local-llm/total-agent-memory-review), [Basic Memory](/es/power-local-llm/basic-memory-review) o [Cognee](/es/power-local-llm/cognee-review).',
          'Lo que añade esta página: captura, ubicación de los datos y opciones en la nube en un sitio.',
        ],
        note: 'Leído el 25 de diciembre de 2026; son afirmaciones del proyecto e informes de usuarios, no resultados de pruebas.',
      },
      overview: {
        id: 'what-is-agentmemory',
        title: '¿Qué es agentmemory?',
        content: [
          '**agentmemory es un servidor que arrancas con un comando; los agentes se conectan mediante hooks, plugins, MCP o HTTP.** Escucha por defecto en tu equipo, con la API en el puerto 3111 y un visor en el 3113 para ver, editar y borrar.',
          'Lo publica el usuario de GitHub rohitg00 bajo Apache 2.0. La web dice que agent-memory.dev es el único sitio oficial; el código está en [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**agentmemory se instala desde npm con un comando; no hay instalador de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Iniciar instalación',
            'Cómo conseguirlo': '`npx -y @agentmemory/agentmemory@latest`',
          },
          {
            'Opción': 'Notas para Windows',
            'Cómo conseguirlo': '[Windows](https://github.com/rohitg00/agentmemory#windows)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[agent-memory.dev](https://www.agent-memory.dev)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[agent-memory.dev/privacy](https://www.agent-memory.dev/privacy)',
          },
        ],
        note: 'Versión revisada: 0.9.40, publicada el 23 de diciembre de 2026 según GitHub, el último lanzamiento al comprobarlo. Hace falta un terminal.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        itemHeadings: true,
        content: [
          '**Necesitas Node.js; los modelos adicionales son opcionales.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Node.js',
            'Según las fuentes': '20 o superior, con npm y npx',
          },
          {
            Elemento: 'macOS y Linux',
            'Según las fuentes': 'curl, shell POSIX y tar',
          },
          {
            Elemento: 'Windows',
            'Según las fuentes': 'Windows 10/11 nativo o WSL2',
          },
          {
            Elemento: 'Motor',
            'Según las fuentes': 'El motor iii se descarga automáticamente',
          },
          {
            Elemento: 'Modelo local',
            'Según las fuentes': 'Opcional: Ollama, LM Studio, vLLM o llama.cpp',
          },
          {
            Elemento: 'Precio',
            'Según las fuentes': 'Gratis; no hay plan de pago encontrado',
          },
        ],
        note: 'El README sugiere qwen3:8b para resúmenes en un equipo de 16 GB. Es una sugerencia del autor, no un dato probado.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto sale del README o las notas de versión; ninguno se ha probado.**',
        ],
        items: [
          '**Captura.** Hooks y plugins registran los eventos de sesión compatibles.',
          '**Búsqueda.** Palabras clave por defecto; embeddings locales o remotos añaden búsqueda semántica.',
          '**Relevo.** Un agente puede leer el historial guardado por otro.',
          '**Visor.** Ver, editar, exportar y olvidar recuerdos.',
          '**Espacios de trabajo.** Memoria compartida con tokens para equipos y bots.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Los recuerdos se guardan en una carpeta de tu usuario, fuera del repositorio, salvo que configures un backend remoto.** La página de privacidad dice que el software no envía datos de uso. La web sí usa Google Analytics.',
          'Según la página de privacidad, los datos solo salen por lo que configures: modelo o embeddings en la nube, servidor remoto, sincronización mesh o espacio remoto. Según el README, una clave por sí sola no activa embeddings remotos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Los hooks escriben lo que tecleas y lo que devuelven las herramientas. No pegues contraseñas ni datos de clientes en sesiones que no quieras guardar y revisa el almacén en el visor.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que cambian entre agentes** y quieren una sola memoria.',
          '**Usuarios de modelos locales** que quieren memoria sin cuenta en la nube.',
          '**Equipos** dispuestos a gestionar tokens y secretos de acceso compartido.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de recuperación.** El proyecto publica comparaciones que hizo él mismo; PromptQuorum no las repitió.',
          '**Ocultado.** No se comprobó qué secretos se eliminan en la práctica.',
          '**Integraciones.** Un [informe](https://github.com/rohitg00/agentmemory/issues/1927) abierto indica que el plugin de OpenCode rompe la compactación de sesión.',
          '**Operador.** No se encontró empresa, país ni aviso legal en la web.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Herramienta',
          'Licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[total-agent-memory](/es/power-local-llm/total-agent-memory-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Servidor de memoria MCP local con hooks de captura opcionales',
          },
          {
            Herramienta: '[Basic Memory](/es/power-local-llm/basic-memory-review)',
            Licencia: 'AGPL-3.0',
            'Diferencia principal': 'Notas en archivos Markdown que los agentes leen y escriben',
          },
          {
            Herramienta: '[Cognee](/es/power-local-llm/cognee-review)',
            Licencia: 'Apache-2.0',
            'Diferencia principal': 'Memoria de grafo de conocimiento para agentes',
          },
        ],
        note: 'Licencias según el directorio; ninguna se probó frente a agentmemory.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿agentmemory es gratis?',
            a: 'El código es Apache 2.0 y no se halló plan de pago. Los proveedores en la nube que conectes cobran aparte.',
          },
          {
            q: '¿Dónde se guardan los datos?',
            a: 'En la carpeta de datos del usuario, por ejemplo Application Support en macOS o AppData en Windows. Puedes elegir otra.',
          },
          {
            q: '¿Envía telemetría?',
            a: 'La página de privacidad dice que no envía datos de uso. PromptQuorum no inspeccionó el tráfico.',
          },
          {
            q: '¿Necesito un modelo?',
            a: 'No. Sin proveedor busca por palabras clave; los resúmenes escritos por un modelo requieren uno.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'agentmemory encaja con desarrolladores que quieren que sus agentes compartan la memoria del proyecto en su propio equipo. Instala los hooks solo si te parece bien que se guarden prompts y salidas, deja apagados los proveedores remotos y revisa el almacén de vez en cuando.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de agentmemory](https://www.agent-memory.dev) — sitio oficial.',
          '[Página de privacidad](https://www.agent-memory.dev/privacy) — qué se registra, oculta y envía.',
          '[Repositorio y README](https://github.com/rohitg00/agentmemory#readme) — instalación, proveedores y almacenamiento.',
          '[Versión v0.9.40](https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40) — notas de versión del 23 de diciembre de 2026.',
          '[Incidencia 1486](https://github.com/rohitg00/agentmemory/issues/1486) — informe sobre duplicados.',
          '[Incidencia 1927](https://github.com/rohitg00/agentmemory/issues/1927) — informe sobre el plugin de OpenCode.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[total-agent-memory](/es/power-local-llm/total-agent-memory-review) — Servidor de memoria MCP local con hooks de captura opcionales',
          '[Basic Memory](/es/power-local-llm/basic-memory-review) — Notas en archivos Markdown que los agentes leen y escriben',
          '[Cognee](/es/power-local-llm/cognee-review) — Memoria de grafo de conocimiento para agentes',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'agentmemory: os hooks gravam os seus prompts',
    seoTitle: 'Análise do agentmemory: hooks gravam os seus prompts',
    intro: '[agentmemory](https://www.agent-memory.dev) é um servidor de memória gratuito e de código aberto que permite a agentes de código como Claude Code e Codex guardar decisões e recuperá-las depois. Funciona com modelos locais via Ollama ou LM Studio. Esta análise trata da versão 0.9.40, de 23 de dezembro de 2026, com base no site, na página de privacidade e no repositório lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o software.',
    metaDescription: 'Análise do agentmemory: memória local para agentes de código. Com os hooks, prompts, saídas e respostas são gravados. Confira o que é salvo.',
    twitterDescription: 'Análise do agentmemory: memória local para agentes. Os hooks gravam prompts e saídas; só formatos comuns de segredos são ocultados.',
    audience: 'Desenvolvedores com agentes de código que querem memória compartilhada sem enviar o histórico do projeto para a nuvem.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise agentmemory',
    targetKeywords: [
      'análise agentmemory',
      'agentmemory',
      'memória de agente mcp',
      'agentmemory ollama',
      'agentmemory privacidade',
      'memória claude code',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O agentmemory dá aos agentes de código uma memória compartilhada, guardada no seu computador por padrão, via MCP, plugins e API REST.** **O ponto a pesar: com os hooks instalados, seus prompts, resultados de ferramentas e respostas do agente são gravados.**',
    quickAnswerTop: {
      pt: {
        question: 'O agentmemory funciona totalmente offline?',
        answer: 'Pode. Por padrão não precisa de provedor de modelo e busca por palavras-chave. Embeddings locais baixam um modelo uma vez, e um servidor Ollama ou LM Studio pode gerar resumos.',
        bullets: [
          'Licença Apache 2.0 e nenhum plano pago encontrado.',
          'Exige Node.js 20 ou mais recente.',
          'O projeto diz não enviar dados de uso.',
          'Versão mais recente: 0.9.40, de 23 de dezembro de 2026.',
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
        label: 'Antes de instalar o agentmemory',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o agentmemory?',
        anchor: 'what-is-agentmemory',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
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
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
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
            text: 'O agentmemory é um servidor de memória voltado ao local que vários agentes de código podem compartilhar.',
          },
          {
            type: 'plain-terms',
            text: 'Você o executa no seu computador, conecta os agentes e eles consultam o que foi decidido antes.',
          },
        ],
        items: [
          'Preço: grátis sob Apache 2.0.',
          'Padrão: busca por palavras-chave sem chave de API.',
          'Captura: os hooks gravam prompts, entradas e saídas de ferramentas e respostas finais.',
          'Modelos: os recursos de LLM ficam desligados até você escolher um provedor.',
          'Manutenção: versão 0.9.40 de 23 de dezembro de 2026, sem aviso de projeto parado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em fontes públicas lidas em 25 de dezembro de 2026. A PromptQuorum não executou o agentmemory; qualidade de recuperação e velocidade não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o agentmemory',
        content: '**Decida o que deve ser capturado antes de conectar um agente ao agentmemory.**',
        items: [
          'Vale saber antes: com os hooks, prompts, chamadas de ferramentas com resultados e respostas finais são gravados, segundo a [página de privacidade](https://www.agent-memory.dev/privacy).',
          'Limite conhecido: um [relato de usuário](https://github.com/rohitg00/agentmemory/issues/1486) aberto diz que consolidações repetidas criam duplicatas reescritas.',
          'Atenção: a ocultação cobre blocos privados e formatos comuns de segredos; outros segredos podem ser armazenados.',
          'Alternativas: [total-agent-memory](/pt/power-local-llm/total-agent-memory-review), [Basic Memory](/pt/power-local-llm/basic-memory-review) ou [Cognee](/pt/power-local-llm/cognee-review).',
          'O que esta página acrescenta: captura, local dos dados e opções de nuvem em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; são afirmações do projeto e relatos de usuários, não resultados de testes.',
      },
      overview: {
        id: 'what-is-agentmemory',
        title: 'O que é o agentmemory?',
        content: [
          '**O agentmemory é um servidor iniciado com um comando; os agentes se conectam por hooks, plugins, MCP ou HTTP.** Por padrão escuta no seu computador, com a API na porta 3111 e um visualizador na 3113 para ver, editar e apagar.',
          'O projeto é publicado pelo usuário do GitHub rohitg00 sob Apache 2.0. O site diz que agent-memory.dev é o único site oficial; o código está em [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**O agentmemory é instalado pelo npm com um comando; não há instalador para desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Iniciar a instalação',
            'Como obter': '`npx -y @agentmemory/agentmemory@latest`',
          },
          {
            'Opção': 'Notas para Windows',
            'Como obter': '[Windows](https://github.com/rohitg00/agentmemory#windows)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[agent-memory.dev](https://www.agent-memory.dev)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[agent-memory.dev/privacy](https://www.agent-memory.dev/privacy)',
          },
        ],
        note: 'Versão analisada: 0.9.40, publicada em 23 de dezembro de 2026 segundo o GitHub, o lançamento mais recente na checagem. É necessário um terminal.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        itemHeadings: true,
        content: [
          '**Você precisa do Node.js; modelos extras são opcionais.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Node.js',
            'Segundo as fontes': '20 ou mais recente, com npm e npx',
          },
          {
            Item: 'macOS e Linux',
            'Segundo as fontes': 'curl, shell POSIX e tar',
          },
          {
            Item: 'Windows',
            'Segundo as fontes': 'Windows 10/11 nativo ou WSL2',
          },
          {
            Item: 'Motor',
            'Segundo as fontes': 'O motor iii é baixado automaticamente',
          },
          {
            Item: 'Modelo local',
            'Segundo as fontes': 'Opcional: Ollama, LM Studio, vLLM ou llama.cpp',
          },
          {
            Item: 'Preço',
            'Segundo as fontes': 'Grátis; nenhum plano pago encontrado',
          },
        ],
        note: 'O README sugere qwen3:8b para resumos em uma máquina de 16 GB. É uma sugestão do autor, não um número testado.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem do README ou das notas de versão; nenhum foi testado.**',
        ],
        items: [
          '**Captura.** Hooks e plugins registram os eventos de sessão suportados.',
          '**Busca.** Palavras-chave por padrão; embeddings locais ou remotos adicionam busca semântica.',
          '**Passagem.** Um agente pode ler o histórico salvo por outro.',
          '**Visualizador.** Ver, editar, exportar e esquecer memórias.',
          '**Espaços de trabalho.** Memória compartilhada com tokens para equipes e bots.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**As memórias ficam em uma pasta do usuário, fora do repositório, salvo se você configurar um backend remoto.** A página de privacidade diz que o software não envia dados de uso. Já o site usa Google Analytics.',
          'Segundo a página de privacidade, os dados só saem pelo que você configurar: modelo ou embeddings na nuvem, servidor remoto, sincronização mesh ou espaço remoto. Segundo o README, uma chave sozinha não ativa embeddings remotos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Os hooks gravam o que você digita e o que as ferramentas retornam. Não cole senhas nem dados de clientes em sessões que não quer salvar e revise o armazenamento no visualizador.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores que alternam entre agentes** e querem uma só memória.',
          '**Usuários de modelos locais** que querem memória sem conta na nuvem.',
          '**Equipes** prontas a gerenciar tokens e segredos de acesso compartilhado.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade da recuperação.** O projeto publica comparações feitas por ele mesmo; a PromptQuorum não as repetiu.',
          '**Ocultação.** Não verificamos quais segredos são removidos na prática.',
          '**Integrações.** Um [relato](https://github.com/rohitg00/agentmemory/issues/1927) aberto diz que o plugin do OpenCode quebra a compactação de sessão.',
          '**Operador.** Não encontramos empresa, país nem aviso legal no site.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Ferramenta',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[total-agent-memory](/pt/power-local-llm/total-agent-memory-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Servidor de memória MCP local com hooks de captura opcionais',
          },
          {
            Ferramenta: '[Basic Memory](/pt/power-local-llm/basic-memory-review)',
            'Licença': 'AGPL-3.0',
            'Principal diferença': 'Notas em arquivos Markdown lidas e escritas por agentes',
          },
          {
            Ferramenta: '[Cognee](/pt/power-local-llm/cognee-review)',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Memória em grafo de conhecimento para agentes',
          },
        ],
        note: 'Licenças conforme o diretório; nenhuma foi testada contra o agentmemory.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O agentmemory é grátis?',
            a: 'O código é Apache 2.0 e não achamos plano pago. Provedores de nuvem conectados cobram à parte.',
          },
          {
            q: 'Onde ficam os dados?',
            a: 'Na pasta de dados do usuário, por exemplo Application Support no macOS ou AppData no Windows. É possível escolher outra.',
          },
          {
            q: 'Envia telemetria?',
            a: 'A página de privacidade diz que não envia dados de uso. A PromptQuorum não inspecionou o tráfego.',
          },
          {
            q: 'Preciso de um modelo?',
            a: 'Não. Sem provedor, a busca é por palavras-chave; resumos escritos por modelo exigem um.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O agentmemory serve a desenvolvedores que querem que seus agentes compartilhem a memória do projeto no próprio computador. Instale os hooks só se aceitar que prompts e saídas sejam gravados, deixe provedores remotos desligados e revise o armazenamento de vez em quando.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do agentmemory](https://www.agent-memory.dev) — site oficial.',
          '[Página de privacidade](https://www.agent-memory.dev/privacy) — o que é gravado, ocultado e enviado.',
          '[Repositório e README](https://github.com/rohitg00/agentmemory#readme) — instalação, provedores e armazenamento.',
          '[Versão v0.9.40](https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40) — notas de versão de 23 de dezembro de 2026.',
          '[Relato 1486](https://github.com/rohitg00/agentmemory/issues/1486) — relato sobre duplicatas.',
          '[Relato 1927](https://github.com/rohitg00/agentmemory/issues/1927) — relato sobre o plugin do OpenCode.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[total-agent-memory](/pt/power-local-llm/total-agent-memory-review) — Servidor de memória MCP local com hooks de captura opcionais',
          '[Basic Memory](/pt/power-local-llm/basic-memory-review) — Notas em arquivos Markdown lidas e escritas por agentes',
          '[Cognee](/pt/power-local-llm/cognee-review) — Memória em grafo de conhecimento para agentes',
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
    title: 'agentmemoryレビュー：フックはプロンプトも保存',
    seoTitle: 'agentmemoryレビュー：フックはプロンプトも保存',
    intro: '[agentmemory](https://www.agent-memory.dev)は、Claude CodeやCodexなどのコーディングエージェントが決定事項を保存して後で呼び出せる、無料のオープンソース記憶サーバーです。OllamaやLM Studio経由のローカルモデルでも使えます。本稿は2026年12月23日公開の0.9.40を対象に、2026年12月25日に読んだ公式サイト、プライバシーページ、リポジトリに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'agentmemoryレビュー：コーディングエージェント向けのローカル記憶。フックを入れるとプロンプト、ツール出力、回答が保存されます。内容を確認しましょう。',
    twitterDescription: 'agentmemoryレビュー：ローカル中心のエージェント記憶。フックはプロンプトと出力を記録し、伏せ字は一般的な秘密の形式が対象です。',
    audience: 'プロジェクト履歴をクラウドに送らずに、複数のコーディングエージェントで記憶を共有したい開発者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'agentmemory レビュー',
    targetKeywords: [
      'agentmemory レビュー',
      'agentmemory',
      'エージェント 記憶 mcp',
      'agentmemory ollama',
      'agentmemory プライバシー',
      'claude code メモリ',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**agentmemoryは、MCP、プラグイン、REST APIで、コーディングエージェントに既定で手元に保存される共有の記憶を提供します。** **注意点は、フックを入れるとプロンプト、ツールの結果、エージェントの回答が記録されることです。**',
    quickAnswerTop: {
      ja: {
        question: '完全にオフラインで使えますか？',
        answer: '可能です。初期状態はモデル提供元が不要で、キーワードで検索します。ローカルの埋め込みは最初に一度モデルを取得し、要約はローカルのOllamaやLM Studioで実行できます。',
        bullets: [
          'Apache 2.0ライセンスで、有料プランは見つかりません。',
          'Node.js 20以上が必要です。',
          '利用データは送信しないとされています。',
          '最新版は2026年12月23日の0.9.40です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'agentmemoryをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'agentmemoryとは',
        anchor: 'what-is-agentmemory',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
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
        label: '確認できなかったこと',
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
            text: 'agentmemoryは、複数のコーディングエージェントで共有できる、ローカル重視の記憶サーバーです。',
          },
          {
            type: 'plain-terms',
            text: '手元のPCで動かしてエージェントをつなぐと、以前のセッションで決めたことを参照できます。',
          },
        ],
        items: [
          '価格：Apache 2.0で無料です。',
          '初期設定：APIキーなしのキーワード検索です。',
          '記録：フックはプロンプト、ツールの入出力、最終回答を保存します。',
          'モデル：提供元を選ぶまでLLM機能は無効です。',
          '保守状況：2026年12月23日の0.9.40があり、停滞の警告は不要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだ公開情報に基づきます。PromptQuorumは実行しておらず、検索精度と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'agentmemoryをインストールする前に',
        content: '**エージェントをつなぐ前に、何を記録させるかを決めてください。**',
        items: [
          '先に知っておきたい点：[プライバシーページ](https://www.agent-memory.dev/privacy)によると、フックを入れるとプロンプト、ツール呼び出しと結果、最終回答が保存されます。',
          '既知の制限：[利用者の未解決報告](https://github.com/rohitg00/agentmemory/issues/1486)では、統合処理を繰り返すと言い換えの重複が作られます。',
          '注意：伏せ字はprivateブロックと一般的な秘密の形式が対象で、他の秘密は保存され得ます。',
          '代替：[total-agent-memory](/ja/power-local-llm/total-agent-memory-review)、[Basic Memory](/ja/power-local-llm/basic-memory-review)、[Cognee](/ja/power-local-llm/cognee-review)。',
          'このページの役割：記録内容、保存場所、クラウド設定をまとめています。',
        ],
        note: '2026年12月25日時点の情報です。プロジェクトの説明と利用者の報告であり、検証結果ではありません。',
      },
      overview: {
        id: 'what-is-agentmemory',
        title: 'agentmemoryとは',
        content: [
          '**agentmemoryは一つのコマンドで起動するサーバーで、エージェントはフック、プラグイン、MCP、HTTPで接続します。** 初期状態では手元のPCで待ち受け、APIはポート3111、閲覧・編集・削除ができるビューアーは3113です。',
          'GitHubユーザーrohitg00がApache 2.0で公開しています。公式サイトはagent-memory.devが唯一の公式サイトとしています。コードは[rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**agentmemoryはnpmのコマンド一つで導入します。デスクトップ用インストーラーはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'セットアップ開始',
            '入手方法': '`npx -y @agentmemory/agentmemory@latest`',
          },
          {
            '項目': 'Windowsの注意点',
            '入手方法': '[Windows](https://github.com/rohitg00/agentmemory#windows)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[agent-memory.dev](https://www.agent-memory.dev)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[agent-memory.dev/privacy](https://www.agent-memory.dev/privacy)',
          },
        ],
        note: '確認した版は0.9.40で、GitHubによると2026年12月23日公開、確認時点の最新リリースです。ターミナルが必要です。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        itemHeadings: true,
        content: [
          '**Node.jsが必要です。追加のモデルは任意です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Node.js',
            '情報源の記載': '20以上（npmとnpx）',
          },
          {
            '項目': 'macOS・Linux',
            '情報源の記載': 'curl、POSIXシェル、tar',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'ネイティブのWindows 10/11かWSL2',
          },
          {
            '項目': 'エンジン',
            '情報源の記載': 'iiiエンジンは自動でダウンロード',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': '任意：Ollama、LM Studio、vLLM、llama.cpp',
          },
          {
            '項目': '料金',
            '情報源の記載': '無料。有料プランは見つからず',
          },
        ],
        note: 'READMEは要約用に16GBのPCでqwen3:8bを提案しています。作者の提案で、検証した数値ではありません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**各項目はREADMEやリリースノートが出典で、いずれも未検証です。**',
        ],
        items: [
          '**記録。** 対応するセッションのイベントをフックやプラグインが保存します。',
          '**検索。** 初期はキーワード検索で、ローカルやリモートの埋め込みで意味検索を追加できます。',
          '**引き継ぎ。** 別のエージェントが保存した履歴を読めます。',
          '**ビューアー。** 記憶の閲覧、編集、書き出し、削除ができます。',
          '**ワークスペース。** トークンで範囲を限った共有記憶をチームやボットに提供します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**記憶は、リモートの保存先を設定しない限り、リポジトリ外のユーザーフォルダーに保存されます。** プライバシーページはソフトが利用データを送らないとしています。公式サイト自体はGoogle Analyticsを使います。',
          'プライバシーページによると、データが外に出るのは、クラウドのモデルや埋め込み、リモートサーバー、メッシュ同期、リモートワークスペースを設定した場合です。READMEによると、キーがあるだけではリモート埋め込みは有効になりません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'フックは入力内容とツールの出力を保存します。残したくないセッションにはパスワードや顧客データを貼らず、ビューアーで内容を確認してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**複数のコーディングエージェントを使い分け、記憶を一つにしたい開発者。**',
          '**クラウドアカウントなしで記憶を使いたいローカルモデル利用者。**',
          '**共有アクセス用のトークンと秘密を管理できるチーム。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**検索の品質。** プロジェクトは自ら実施した比較を公開していますが、PromptQuorumは再現していません。',
          '**伏せ字。** 実際にどの秘密が除かれるかは確認していません。',
          '**連携。** [未解決の報告](https://github.com/rohitg00/agentmemory/issues/1927)では、OpenCodeプラグインがセッションの圧縮を壊すとされています。',
          '**運営者。** サイトに会社、国、法的表示は見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替',
        itemHeadings: true,
        columns: [
          'ツール',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[total-agent-memory](/ja/power-local-llm/total-agent-memory-review)',
            'ライセンス': 'MIT',
            '主な違い': '記録フックを任意で使えるローカルMCP記憶サーバー',
          },
          {
            'ツール': '[Basic Memory](/ja/power-local-llm/basic-memory-review)',
            'ライセンス': 'AGPL-3.0',
            '主な違い': 'エージェントが読み書きするMarkdownノート',
          },
          {
            'ツール': '[Cognee](/ja/power-local-llm/cognee-review)',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'エージェント向けの知識グラフ型記憶',
          },
        ],
        note: 'ライセンスは一覧の記載に基づきます。いずれもagentmemoryと比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '無料ですか？',
            a: 'コードはApache 2.0で、有料プランは見つかりません。接続するクラウド提供元は別に課金します。',
          },
          {
            q: 'データはどこにありますか？',
            a: 'macOSのApplication SupportやWindowsのAppDataなど、ユーザーのデータフォルダーです。別の場所も指定できます。',
          },
          {
            q: 'テレメトリは送りますか？',
            a: 'プライバシーページは利用データを送らないとしています。PromptQuorumは通信を調べていません。',
          },
          {
            q: 'モデルは必要ですか？',
            a: '不要です。提供元がなければキーワード検索で、モデルが書く要約には提供元が必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'agentmemoryは、手元のPCでコーディングエージェントにプロジェクトの記憶を共有させたい開発者向けです。プロンプトと出力の保存を受け入れられる場合だけフックを入れ、不要ならリモート提供元は切り、ときどき内容を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[agentmemory公式サイト](https://www.agent-memory.dev) — 公式サイト。',
          '[プライバシーページ](https://www.agent-memory.dev/privacy) — 記録、伏せ字、送信の内容。',
          '[リポジトリとREADME](https://github.com/rohitg00/agentmemory#readme) — 導入、提供元、保存場所。',
          '[リリースv0.9.40](https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40) — 2026年12月23日のリリースノート。',
          '[Issue 1486](https://github.com/rohitg00/agentmemory/issues/1486) — 重複に関する利用者報告。',
          '[Issue 1927](https://github.com/rohitg00/agentmemory/issues/1927) — OpenCodeプラグインの利用者報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[total-agent-memory](/ja/power-local-llm/total-agent-memory-review) — 記録フックを任意で使えるローカルMCP記憶サーバー',
          '[Basic Memory](/ja/power-local-llm/basic-memory-review) — エージェントが読み書きするMarkdownノート',
          '[Cognee](/ja/power-local-llm/cognee-review) — エージェント向けの知識グラフ型記憶',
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
    title: 'agentmemory 评测：安装钩子后，提示词也会被记录',
    seoTitle: 'agentmemory 评测：安装钩子后，提示词也会被记录',
    intro: '[agentmemory](https://www.agent-memory.dev) 是一款免费开源的记忆服务器，让 Claude Code、Codex 等编程智能体保存决定并在之后调取，可配合 Ollama 或 LM Studio 的本地模型。本文针对 2026年12月23日发布的 0.9.40 版，依据 2026年12月25日查阅的官网、隐私页面和代码仓库；PromptQuorum 未安装或测试过该软件。',
    metaDescription: 'agentmemory 评测：面向编程智能体的本地记忆。安装钩子后，提示词、工具输出和回答都会被记录，使用前请确认它保存了什么以及数据会发送到哪里。',
    twitterDescription: 'agentmemory 评测：本地优先的智能体记忆。钩子记录提示词和输出，脱敏仅覆盖常见密钥格式。',
    audience: '使用编程智能体、希望共享记忆且不把项目历史发到云服务的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'agentmemory 评测',
    targetKeywords: [
      'agentmemory 评测',
      'agentmemory',
      '智能体记忆 mcp',
      'agentmemory ollama',
      'agentmemory 隐私',
      'claude code 记忆',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**agentmemory 通过 MCP、插件和 REST API 为编程智能体提供默认保存在本机的共享记忆。** **需要权衡的是：安装钩子后，提示词、工具结果和智能体回答都会被记录。**',
    quickAnswerTop: {
      zh: {
        question: 'agentmemory 能完全离线使用吗？',
        answer: '可以。默认无需模型提供方，按关键词搜索。本地向量嵌入首次会下载一个模型，摘要可由本地 Ollama 或 LM Studio 服务器完成。',
        bullets: [
          'Apache 2.0 许可，未发现付费方案。',
          '需要 Node.js 20 或更高版本。',
          '项目称不发送使用数据。',
          '最新版本为 2026年12月23日的 0.9.40。',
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
        label: '安装 agentmemory 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'agentmemory 是什么？',
        anchor: 'what-is-agentmemory',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用条件',
        anchor: 'requirements',
      },
      {
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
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
            text: 'agentmemory 是一个本地优先、可由多个编程智能体共享的记忆服务器。',
          },
          {
            type: 'plain-terms',
            text: '在自己的电脑上运行并连接智能体，它们就能查到此前会话中做过的决定。',
          },
        ],
        items: [
          '价格：Apache 2.0，免费。',
          '默认：无需 API 密钥的关键词搜索。',
          '记录：钩子保存提示词、工具输入输出和最终回答。',
          '模型：选定提供方之前，LLM 功能保持关闭。',
          '维护：2026年12月23日发布 0.9.40，无需停更警告。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的公开资料。PromptQuorum 未运行该软件，不评价召回质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 agentmemory 之前',
        content: '**连接智能体之前，先决定要记录哪些内容。**',
        items: [
          '需要先了解：据[隐私页面](https://www.agent-memory.dev/privacy)，安装钩子后提示词、工具调用及结果、最终回答都会被记录。',
          '已知限制：一份未解决的[用户报告](https://github.com/rohitg00/agentmemory/issues/1486)称反复执行合并会写入改写后的重复记忆。',
          '注意：脱敏针对 private 区块和常见密钥格式，其他机密仍可能被保存。',
          '替代方案：[total-agent-memory](/zh/power-local-llm/total-agent-memory-review)、[Basic Memory](/zh/power-local-llm/basic-memory-review) 或 [Cognee](/zh/power-local-llm/cognee-review)。',
          '本页补充：记录内容、存储位置和云端选项集中在一处。',
        ],
        note: '查阅日期为 2026年12月25日；内容为项目说法和用户报告，并非测试结果。',
      },
      overview: {
        id: 'what-is-agentmemory',
        title: 'agentmemory 是什么？',
        content: [
          '**agentmemory 是一条命令即可启动的服务器，智能体通过钩子、插件、MCP 或 HTTP 连接。** 默认只在本机监听，API 端口 3111，查看器端口 3113，可浏览、编辑和删除记忆。',
          '项目由 GitHub 用户 rohitg00 以 Apache 2.0 发布。官网称 agent-memory.dev 是唯一官方网站；代码位于 [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        itemHeadings: true,
        content: [
          '**agentmemory 通过一条 npm 命令安装，没有桌面安装程序。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '开始安装',
            '获取方法': '`npx -y @agentmemory/agentmemory@latest`',
          },
          {
            '项目': 'Windows 说明',
            '获取方法': '[Windows](https://github.com/rohitg00/agentmemory#windows)',
          },
          {
            '项目': '官网',
            '获取方法': '[agent-memory.dev](https://www.agent-memory.dev)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)',
          },
          {
            '项目': '隐私政策',
            '获取方法': '[agent-memory.dev/privacy](https://www.agent-memory.dev/privacy)',
          },
        ],
        note: '查阅版本为 0.9.40，GitHub 显示于 2026年12月23日发布，为查阅时的最新版本。需要终端。',
      },
      requirements: {
        id: 'requirements',
        title: '使用条件',
        itemHeadings: true,
        content: [
          '**需要 Node.js，额外模型为可选项。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'Node.js',
            '来源说明': '20 或更高，含 npm 和 npx',
          },
          {
            '项目': 'macOS 和 Linux',
            '来源说明': 'curl、POSIX shell 和 tar',
          },
          {
            '项目': 'Windows',
            '来源说明': '原生 Windows 10/11 或 WSL2',
          },
          {
            '项目': '运行引擎',
            '来源说明': 'iii 引擎自动下载',
          },
          {
            '项目': '本地模型',
            '来源说明': '可选：Ollama、LM Studio、vLLM 或 llama.cpp',
          },
          {
            '项目': '价格',
            '来源说明': '免费；未发现付费方案',
          },
        ],
        note: 'README 建议在 16 GB 机器上用 qwen3:8b 做摘要。这是作者建议，并非经过测试的数据。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下内容来自 README 或版本说明，均未经测试。**',
        ],
        items: [
          '**记录。** 钩子和插件保存受支持的会话事件。',
          '**搜索。** 默认关键词搜索，本地或远程嵌入可增加语义搜索。',
          '**交接。** 一个智能体可读取另一个保存的历史。',
          '**查看器。** 浏览、编辑、导出和遗忘记忆。',
          '**工作区。** 为团队和机器人提供按令牌限定范围的共享记忆。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**除非配置远程后端，记忆保存在用户目录下、代码仓库之外的文件夹中。** 隐私页面称软件不发送使用数据；官网本身使用 Google Analytics。',
          '据隐私页面，只有您配置的项目会让数据离开本机：云端模型或嵌入提供方、远程服务器、网状同步或远程工作区。README 称仅存在密钥并不会启用远程嵌入。',
        ],
        callouts: [
          {
            type: 'note',
            text: '钩子会保存您输入的内容和工具返回的结果。不想保存的会话中请勿粘贴密码或客户数据，并定期在查看器中检查。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**在多个编程智能体之间切换、希望共用一份记忆的开发者。**',
          '**想要无需云账户的记忆功能的本地模型用户。**',
          '**能够管理共享访问令牌和密钥的团队。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**召回质量。** 项目公布了自行开展的对比，PromptQuorum 未复现。',
          '**脱敏。** 未核实实际会移除哪些机密。',
          '**集成。** 一份未解决的[报告](https://github.com/rohitg00/agentmemory/issues/1927)称 OpenCode 插件会破坏会话压缩。',
          '**运营方。** 官网未找到公司、国家或法律声明。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[total-agent-memory](/zh/power-local-llm/total-agent-memory-review)',
            '许可证': 'MIT',
            '主要区别': '带可选记录钩子的本地 MCP 记忆服务器',
          },
          {
            '工具': '[Basic Memory](/zh/power-local-llm/basic-memory-review)',
            '许可证': 'AGPL-3.0',
            '主要区别': '智能体读写的 Markdown 笔记',
          },
          {
            '工具': '[Cognee](/zh/power-local-llm/cognee-review)',
            '许可证': 'Apache-2.0',
            '主要区别': '面向智能体的知识图谱记忆',
          },
        ],
        note: '许可证依据目录记录；这些工具均未与 agentmemory 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'agentmemory 免费吗？',
            a: '代码为 Apache 2.0，未发现付费方案。接入的云端提供方另行收费。',
          },
          {
            q: '数据保存在哪里？',
            a: '在用户数据目录，例如 macOS 的 Application Support 或 Windows 的 AppData，也可指定其他目录。',
          },
          {
            q: '会发送遥测吗？',
            a: '隐私页面称软件不发送使用数据。PromptQuorum 未检查网络流量。',
          },
          {
            q: '必须有模型吗？',
            a: '不必。没有提供方时按关键词搜索；由模型撰写摘要才需要提供方。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'agentmemory 适合希望编程智能体在本机共享项目记忆的开发者。只有能接受提示词和输出被保存时再安装钩子，不需要时关闭远程提供方，并定期检查记忆内容。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[agentmemory 官网](https://www.agent-memory.dev) — 官方网站。',
          '[隐私页面](https://www.agent-memory.dev/privacy) — 记录、脱敏与发送内容。',
          '[代码仓库与 README](https://github.com/rohitg00/agentmemory#readme) — 安装、提供方与存储。',
          '[v0.9.40 版本发布](https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40) — 2026年12月23日的版本说明。',
          '[问题 1486](https://github.com/rohitg00/agentmemory/issues/1486) — 关于重复记忆的用户报告。',
          '[问题 1927](https://github.com/rohitg00/agentmemory/issues/1927) — 关于 OpenCode 插件的用户报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[total-agent-memory](/zh/power-local-llm/total-agent-memory-review) — 带可选记录钩子的本地 MCP 记忆服务器',
          '[Basic Memory](/zh/power-local-llm/basic-memory-review) — 智能体读写的 Markdown 笔记',
          '[Cognee](/zh/power-local-llm/cognee-review) — 面向智能体的知识图谱记忆',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'مراجعة agentmemory: الخطافات تسجل أوامرك',
    seoTitle: 'مراجعة agentmemory: خطافاته تسجل أوامرك المكتوبة',
    intro: '[agentmemory](https://www.agent-memory.dev) خادم ذاكرة مجاني مفتوح المصدر يتيح لوكلاء البرمجة مثل Claude Code وCodex حفظ القرارات واسترجاعها لاحقاً، ويعمل مع نماذج محلية عبر Ollama أو LM Studio. تتناول هذه المراجعة الإصدار 0.9.40 الصادر في 23 ديسمبر 2026، استناداً إلى الموقع وصفحة الخصوصية والمستودع المقروءة في 25 ديسمبر 2026؛ ولم تثبّته PromptQuorum أو تختبره.',
    metaDescription: 'مراجعة agentmemory: ذاكرة محلية لوكلاء البرمجة. عند تثبيت الخطافات تُحفظ الأوامر ومخرجات الأدوات والردود، فتحقق مما يُخزَّن.',
    twitterDescription: 'مراجعة agentmemory: ذاكرة محلية للوكلاء. الخطافات تسجل الأوامر والمخرجات، والإخفاء يشمل صيغ الأسرار الشائعة.',
    audience: 'المطورون الذين يستخدمون وكلاء البرمجة ويريدون ذاكرة مشتركة دون إرسال سجل المشروع إلى خدمة سحابية.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة agentmemory',
    targetKeywords: [
      'مراجعة agentmemory',
      'agentmemory',
      'ذاكرة الوكلاء mcp',
      'agentmemory ollama',
      'خصوصية agentmemory',
      'ذاكرة claude code',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يمنح agentmemory وكلاء البرمجة ذاكرة مشتركة تُحفظ على جهازك افتراضياً عبر MCP والإضافات وواجهة REST.** **ما يجب وزنه: بعد تثبيت الخطافات تُسجَّل أوامرك ونتائج الأدوات وردود الوكيل.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل agentmemory دون اتصال تماماً؟',
        answer: 'يمكن ذلك. الوضع الافتراضي لا يحتاج مزود نماذج ويبحث بالكلمات المفتاحية. التضمين المحلي ينزّل نموذجاً مرة واحدة، ويمكن لخادم Ollama أو LM Studio إعداد الملخصات.',
        bullets: [
          'رخصة Apache 2.0 ولم نجد خطة مدفوعة.',
          'يحتاج إلى Node.js 20 أو أحدث.',
          'يقول المشروع إنه لا يرسل بيانات استخدام.',
          'أحدث إصدار 0.9.40 بتاريخ 23 ديسمبر 2026.',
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
        label: 'قبل تثبيت agentmemory',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو agentmemory؟',
        anchor: 'what-is-agentmemory',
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
        label: 'ميزات تؤكدها المصادر',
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
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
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
            text: 'agentmemory خادم ذاكرة يركز على العمل المحلي ويمكن لعدة وكلاء برمجة مشاركته.',
          },
          {
            type: 'plain-terms',
            text: 'تشغله على حاسوبك وتربط وكلاءك فيرجعون إلى ما تقرر في جلسات سابقة.',
          },
        ],
        items: [
          'السعر: مجاني برخصة Apache 2.0.',
          'الافتراضي: بحث بالكلمات المفتاحية دون مفتاح API.',
          'التسجيل: تحفظ الخطافات الأوامر ومدخلات الأدوات ومخرجاتها والردود النهائية.',
          'النماذج: تبقى ميزات LLM متوقفة حتى تختار مزوداً.',
          'الصيانة: الإصدار 0.9.40 بتاريخ 23 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد على مصادر عامة قُرئت في 25 ديسمبر 2026. لم تشغّله PromptQuorum، لذا لا تقييم لجودة الاسترجاع أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت agentmemory',
        content: '**قرر ما الذي تريد تسجيله قبل ربط أي وكيل بـ agentmemory.**',
        items: [
          'يجدر معرفته أولاً: وفق [صفحة الخصوصية](https://www.agent-memory.dev/privacy)، تُسجَّل مع الخطافات الأوامر واستدعاءات الأدوات ونتائجها والردود النهائية.',
          'قيد معروف: [بلاغ مستخدم](https://github.com/rohitg00/agentmemory/issues/1486) مفتوح يقول إن تكرار الدمج يكتب ذكريات مكررة بصياغة مختلفة.',
          'تنبيه: يشمل الإخفاء كتل private وصيغ الأسرار الشائعة، وقد تُخزَّن أسرار أخرى.',
          'البدائل: [total-agent-memory](/ar/power-local-llm/total-agent-memory-review) أو [Basic Memory](/ar/power-local-llm/basic-memory-review) أو [Cognee](/ar/power-local-llm/cognee-review).',
          'ما تضيفه هذه الصفحة: ما يُسجَّل ومكان التخزين وخيارات السحابة في مكان واحد.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026؛ وهي أقوال المشروع وبلاغات المستخدمين لا نتائج اختبار.',
      },
      overview: {
        id: 'what-is-agentmemory',
        title: 'ما هو agentmemory؟',
        content: [
          '**agentmemory خادم يبدأ بأمر واحد، ويتصل به الوكلاء عبر الخطافات أو الإضافات أو MCP أو HTTP.** يستمع افتراضياً على حاسوبك، وواجهته على المنفذ 3111 وعارض على المنفذ 3113 للاطلاع والتعديل والحذف.',
          'ينشره مستخدم GitHub باسم rohitg00 برخصة Apache 2.0. ويقول الموقع إن agent-memory.dev هو الموقع الرسمي الوحيد؛ الشيفرة في [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُثبّت agentmemory من npm بأمر واحد، ولا يوجد مثبّت لسطح المكتب.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'بدء الإعداد',
            'كيفية الحصول عليه': '`npx -y @agentmemory/agentmemory@latest`',
          },
          {
            'الخيار': 'ملاحظات Windows',
            'كيفية الحصول عليه': '[Windows](https://github.com/rohitg00/agentmemory#windows)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[agent-memory.dev](https://www.agent-memory.dev)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[agent-memory.dev/privacy](https://www.agent-memory.dev/privacy)',
          },
        ],
        note: 'الإصدار المراجع 0.9.40 الصادر في 23 ديسمبر 2026 وفق GitHub، وهو أحدث إصدار وقت التحقق. يلزم استخدام الطرفية.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: [
          '**تحتاج إلى Node.js، والنماذج الإضافية اختيارية.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Node.js',
            'ما تقوله المصادر': '20 أو أحدث مع npm وnpx',
          },
          {
            'البند': 'macOS وLinux',
            'ما تقوله المصادر': 'curl وصدفة POSIX وtar',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'Windows 10/11 مباشرة أو WSL2',
          },
          {
            'البند': 'المحرك',
            'ما تقوله المصادر': 'يُنزَّل محرك iii تلقائياً',
          },
          {
            'البند': 'نموذج محلي',
            'ما تقوله المصادر': 'اختياري: Ollama أو LM Studio أو vLLM أو llama.cpp',
          },
          {
            'البند': 'السعر',
            'ما تقوله المصادر': 'مجاني؛ لم نجد خطة مدفوعة',
          },
        ],
        note: 'يقترح ملف README نموذج qwen3:8b للملخصات على جهاز بذاكرة 16 GB، وهو اقتراح المطور لا رقم مختبر.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**كل بند مصدره ملف README أو ملاحظات الإصدار، ولم يُختبر أي منها.**',
        ],
        items: [
          '**التسجيل.** تحفظ الخطافات والإضافات أحداث الجلسة المدعومة.',
          '**البحث.** بالكلمات المفتاحية افتراضياً، ويضيف التضمين المحلي أو البعيد بحثاً دلالياً.',
          '**التسليم.** يقرأ وكيل ما حفظه آخر.',
          '**العارض.** استعراض الذكريات وتعديلها وتصديرها ونسيانها.',
          '**مساحات العمل.** ذاكرة مشتركة محددة برموز للفرق والبوتات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تُحفظ الذكريات في مجلد المستخدم خارج المستودع ما لم تضبط خلفية بعيدة.** تقول صفحة الخصوصية إن البرنامج لا يرسل بيانات استخدام، بينما يستخدم الموقع نفسه Google Analytics.',
          'وفق صفحة الخصوصية، لا تغادر البيانات جهازك إلا عبر ما تضبطه: مزود نماذج أو تضمين سحابي أو خادم بعيد أو مزامنة أو مساحة عمل بعيدة. ووفق README لا يشغّل المفتاح وحده التضمين البعيد.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تكتب الخطافات ما تكتبه وما تعيده الأدوات. لا تلصق كلمات مرور أو بيانات عملاء في جلسة لا تريد حفظها، وراجع المخزن في العارض.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون المتنقلون بين وكلاء البرمجة** الراغبون في ذاكرة واحدة.',
          '**مستخدمو النماذج المحلية** الذين يريدون ذاكرة دون حساب سحابي.',
          '**الفرق** المستعدة لإدارة رموز الوصول المشترك وأسراره.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الاسترجاع.** ينشر المشروع مقارنات أجراها بنفسه، ولم تكررها PromptQuorum.',
          '**الإخفاء.** لم نتحقق من الأسرار التي تُزال عملياً.',
          '**التكامل.** [بلاغ](https://github.com/rohitg00/agentmemory/issues/1927) مفتوح يقول إن إضافة OpenCode تعطل ضغط الجلسة.',
          '**المشغّل.** لم نجد في الموقع شركة أو بلداً أو إشعاراً قانونياً.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[total-agent-memory](/ar/power-local-llm/total-agent-memory-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'خادم ذاكرة MCP محلي مع خطافات تسجيل اختيارية',
          },
          {
            'الأداة': '[Basic Memory](/ar/power-local-llm/basic-memory-review)',
            'الترخيص': 'AGPL-3.0',
            'الفرق الرئيسي': 'ملاحظات Markdown يقرأها الوكلاء ويكتبونها',
          },
          {
            'الأداة': '[Cognee](/ar/power-local-llm/cognee-review)',
            'الترخيص': 'Apache-2.0',
            'الفرق الرئيسي': 'ذاكرة على شكل رسم معرفي للوكلاء',
          },
        ],
        note: 'التراخيص كما في الدليل؛ لم يُختبر أي منها مقارنة بـ agentmemory.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل agentmemory مجاني؟',
            a: 'الشيفرة برخصة Apache 2.0 ولم نجد خطة مدفوعة. أما مزودو السحابة الذين تربطهم فيحاسبون على حدة.',
          },
          {
            q: 'أين تُحفظ البيانات؟',
            a: 'في مجلد بيانات المستخدم، مثل Application Support على macOS أو AppData على Windows، ويمكن اختيار مجلد آخر.',
          },
          {
            q: 'هل يرسل قياساً عن بعد؟',
            a: 'تقول صفحة الخصوصية إنه لا يرسل بيانات استخدام. لم تفحص PromptQuorum حركة الشبكة.',
          },
          {
            q: 'هل أحتاج إلى نموذج؟',
            a: 'لا. دون مزود يبحث بالكلمات المفتاحية، أما الملخصات التي يكتبها نموذج فتحتاج إلى مزود.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب agentmemory المطورين الذين يريدون أن يتشارك وكلاؤهم ذاكرة المشروع على أجهزتهم. ثبّت الخطافات فقط إن كنت تقبل حفظ الأوامر والمخرجات، وأبقِ المزودين البعيدين متوقفين، وراجع المخزن من حين لآخر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع agentmemory](https://www.agent-memory.dev) — الموقع الرسمي.',
          '[صفحة الخصوصية](https://www.agent-memory.dev/privacy) — ما يُسجَّل ويُخفى ويُرسل.',
          '[المستودع وملف README](https://github.com/rohitg00/agentmemory#readme) — التثبيت والمزودون والتخزين.',
          '[الإصدار v0.9.40](https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40) — ملاحظات الإصدار بتاريخ 23 ديسمبر 2026.',
          '[البلاغ 1486](https://github.com/rohitg00/agentmemory/issues/1486) — بلاغ مستخدم عن التكرار.',
          '[البلاغ 1927](https://github.com/rohitg00/agentmemory/issues/1927) — بلاغ مستخدم عن إضافة OpenCode.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[total-agent-memory](/ar/power-local-llm/total-agent-memory-review) — خادم ذاكرة MCP محلي مع خطافات تسجيل اختيارية',
          '[Basic Memory](/ar/power-local-llm/basic-memory-review) — ملاحظات Markdown يقرأها الوكلاء ويكتبونها',
          '[Cognee](/ar/power-local-llm/cognee-review) — ذاكرة على شكل رسم معرفي للوكلاء',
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
    title: 'agentmemory 리뷰: 훅은 프롬프트까지 저장',
    seoTitle: 'agentmemory 리뷰: 훅은 프롬프트까지 저장',
    intro: '[agentmemory](https://www.agent-memory.dev)는 Claude Code, Codex 같은 코딩 에이전트가 결정을 저장하고 나중에 불러올 수 있게 하는 무료 오픈소스 메모리 서버입니다. Ollama나 LM Studio의 로컬 모델과도 사용할 수 있습니다. 이 리뷰는 2026년 12월 23일에 나온 0.9.40 버전을 다루며 2026년 12월 25일에 확인한 공식 사이트, 개인정보 페이지, 저장소를 근거로 합니다. PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'agentmemory 리뷰: 코딩 에이전트용 로컬 메모리. 훅을 설치하면 프롬프트, 도구 출력, 답변이 저장되므로 무엇이 남는지 확인해야 합니다.',
    twitterDescription: 'agentmemory 리뷰: 로컬 우선 에이전트 메모리. 훅이 프롬프트와 출력을 기록하며 마스킹은 흔한 비밀 형식이 대상입니다.',
    audience: '프로젝트 기록을 클라우드에 보내지 않고 코딩 에이전트끼리 기억을 공유하려는 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'agentmemory 리뷰',
    targetKeywords: [
      'agentmemory 리뷰',
      'agentmemory',
      '에이전트 메모리 mcp',
      'agentmemory ollama',
      'agentmemory 개인정보',
      'claude code 메모리',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**agentmemory는 MCP, 플러그인, REST API를 통해 코딩 에이전트에게 기본적으로 내 컴퓨터에 저장되는 공유 메모리를 제공합니다.** **따져 볼 점은, 훅을 설치하면 프롬프트, 도구 결과, 에이전트의 답변이 기록된다는 것입니다.**',
    quickAnswerTop: {
      ko: {
        question: '완전히 오프라인으로 사용할 수 있습니까?',
        answer: '가능합니다. 기본값은 모델 제공자가 필요 없고 키워드로 검색합니다. 로컬 임베딩은 처음 한 번 모델을 내려받으며, 요약은 로컬 Ollama나 LM Studio 서버가 맡을 수 있습니다.',
        bullets: [
          'Apache 2.0 라이선스이며 유료 요금제는 찾지 못했습니다.',
          'Node.js 20 이상이 필요합니다.',
          '프로젝트는 사용 데이터를 보내지 않는다고 밝힙니다.',
          '최신 버전은 2026년 12월 23일의 0.9.40입니다.',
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
        label: 'agentmemory 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'agentmemory란?',
        anchor: 'what-is-agentmemory',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 환경',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '누구에게 적합한가',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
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
            text: 'agentmemory는 여러 코딩 에이전트가 함께 쓰는 로컬 우선 메모리 서버입니다.',
          },
          {
            type: 'plain-terms',
            text: '내 컴퓨터에서 실행해 에이전트를 연결하면 이전 세션에서 정한 내용을 찾아볼 수 있습니다.',
          },
        ],
        items: [
          '가격: Apache 2.0, 무료입니다.',
          '기본값: API 키 없는 키워드 검색입니다.',
          '기록: 훅은 프롬프트, 도구 입출력, 최종 답변을 저장합니다.',
          '모델: 제공자를 고르기 전까지 LLM 기능은 꺼져 있습니다.',
          '유지보수: 2026년 12월 23일의 0.9.40이 있어 방치 경고 대상이 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 공개 자료를 근거로 합니다. PromptQuorum은 실행하지 않아 검색 품질과 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'agentmemory 설치 전에',
        content: '**에이전트를 연결하기 전에 무엇을 기록할지 정하십시오.**',
        items: [
          '먼저 알아둘 점: [개인정보 페이지](https://www.agent-memory.dev/privacy)에 따르면 훅을 설치하면 프롬프트, 도구 호출과 결과, 최종 답변이 기록됩니다.',
          '알려진 제한: 미해결 [사용자 보고](https://github.com/rohitg00/agentmemory/issues/1486)에 따르면 통합을 반복하면 표현만 바꾼 중복 기억이 생깁니다.',
          '주의: 마스킹은 private 블록과 흔한 비밀 형식이 대상이라 다른 비밀은 저장될 수 있습니다.',
          '대안: [total-agent-memory](/ko/power-local-llm/total-agent-memory-review), [Basic Memory](/ko/power-local-llm/basic-memory-review), [Cognee](/ko/power-local-llm/cognee-review).',
          '이 페이지의 역할: 기록 내용, 저장 위치, 클라우드 설정을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일 확인 기준이며, 프로젝트의 설명과 사용자 보고일 뿐 시험 결과가 아닙니다.',
      },
      overview: {
        id: 'what-is-agentmemory',
        title: 'agentmemory란?',
        content: [
          '**agentmemory는 명령 하나로 시작하는 서버이며 에이전트는 훅, 플러그인, MCP, HTTP로 연결합니다.** 기본적으로 내 컴퓨터에서 대기하며 API는 3111 포트, 열람·편집·삭제용 뷰어는 3113 포트입니다.',
          'GitHub 사용자 rohitg00가 Apache 2.0으로 공개합니다. 공식 사이트는 agent-memory.dev가 유일한 공식 사이트라고 밝힙니다. 코드는 [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**agentmemory는 npm 명령 하나로 설치하며 데스크톱 설치 파일은 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '설치 시작',
            '받는 방법': '`npx -y @agentmemory/agentmemory@latest`',
          },
          {
            '항목': 'Windows 참고',
            '받는 방법': '[Windows](https://github.com/rohitg00/agentmemory#windows)',
          },
          {
            '항목': '공식 사이트',
            '받는 방법': '[agent-memory.dev](https://www.agent-memory.dev)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/rohitg00/agentmemory](https://github.com/rohitg00/agentmemory)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[agent-memory.dev/privacy](https://www.agent-memory.dev/privacy)',
          },
        ],
        note: '검토 버전은 0.9.40이며 GitHub 기준 2026년 12월 23일에 나온 확인 시점 최신 릴리스입니다. 터미널이 필요합니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 환경',
        itemHeadings: true,
        content: [
          '**Node.js가 필요하며 추가 모델은 선택 사항입니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': 'Node.js',
            '출처 내용': '20 이상, npm과 npx 포함',
          },
          {
            '항목': 'macOS와 Linux',
            '출처 내용': 'curl, POSIX 셸, tar',
          },
          {
            '항목': 'Windows',
            '출처 내용': '네이티브 Windows 10/11 또는 WSL2',
          },
          {
            '항목': '엔진',
            '출처 내용': 'iii 엔진을 자동으로 내려받음',
          },
          {
            '항목': '로컬 모델',
            '출처 내용': '선택: Ollama, LM Studio, vLLM, llama.cpp',
          },
          {
            '항목': '가격',
            '출처 내용': '무료, 유료 요금제 미확인',
          },
        ],
        note: 'README는 요약용으로 16GB 컴퓨터에서 qwen3:8b를 제안합니다. 개발자의 제안이며 시험한 수치가 아닙니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**각 항목은 README나 릴리스 노트에서 가져왔으며 시험하지 않았습니다.**',
        ],
        items: [
          '**기록.** 훅과 플러그인이 지원되는 세션 이벤트를 저장합니다.',
          '**검색.** 기본은 키워드 검색이고 로컬·원격 임베딩으로 의미 검색을 더합니다.',
          '**인계.** 한 에이전트가 다른 에이전트의 기록을 읽습니다.',
          '**뷰어.** 기억을 열람, 편집, 내보내기, 삭제합니다.',
          '**워크스페이스.** 팀과 봇에게 토큰 범위의 공유 메모리를 줍니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**원격 백엔드를 설정하지 않으면 기억은 저장소 밖 사용자 폴더에 저장됩니다.** 개인정보 페이지는 소프트웨어가 사용 데이터를 보내지 않는다고 밝힙니다. 웹사이트 자체는 Google Analytics를 씁니다.',
          '개인정보 페이지에 따르면 데이터가 외부로 나가는 것은 직접 설정한 경로뿐입니다: 클라우드 모델이나 임베딩 제공자, 원격 서버, 메시 동기화, 원격 워크스페이스. README에 따르면 키만으로는 원격 임베딩이 켜지지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '훅은 입력한 내용과 도구 결과를 저장합니다. 남기고 싶지 않은 세션에는 비밀번호나 고객 데이터를 붙여넣지 말고 뷰어에서 저장 내용을 확인하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**여러 코딩 에이전트를 오가며 기억을 하나로 쓰려는 개발자.**',
          '**클라우드 계정 없이 메모리를 원하는 로컬 모델 사용자.**',
          '**공유 접근용 토큰과 비밀을 관리할 수 있는 팀.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**검색 품질.** 프로젝트는 직접 수행한 비교를 공개하지만 PromptQuorum은 재현하지 않았습니다.',
          '**마스킹.** 실제로 어떤 비밀이 제거되는지는 확인하지 않았습니다.',
          '**연동.** 미해결 [보고](https://github.com/rohitg00/agentmemory/issues/1927)에 따르면 OpenCode 플러그인이 세션 압축을 망가뜨립니다.',
          '**운영 주체.** 사이트에서 회사, 국가, 법적 고지를 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '도구',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[total-agent-memory](/ko/power-local-llm/total-agent-memory-review)',
            '라이선스': 'MIT',
            '주요 차이': '선택형 기록 훅을 갖춘 로컬 MCP 메모리 서버',
          },
          {
            '도구': '[Basic Memory](/ko/power-local-llm/basic-memory-review)',
            '라이선스': 'AGPL-3.0',
            '주요 차이': '에이전트가 읽고 쓰는 Markdown 노트',
          },
          {
            '도구': '[Cognee](/ko/power-local-llm/cognee-review)',
            '라이선스': 'Apache-2.0',
            '주요 차이': '에이전트용 지식 그래프 메모리',
          },
        ],
        note: '라이선스는 디렉터리 기재 기준이며 agentmemory와 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '무료입니까?',
            a: '코드는 Apache 2.0이며 유료 요금제는 찾지 못했습니다. 연결한 클라우드 제공자는 별도로 청구합니다.',
          },
          {
            q: '데이터는 어디에 저장됩니까?',
            a: 'macOS의 Application Support나 Windows의 AppData 같은 사용자 데이터 폴더이며 다른 위치를 지정할 수 있습니다.',
          },
          {
            q: '텔레메트리를 보냅니까?',
            a: '개인정보 페이지는 사용 데이터를 보내지 않는다고 합니다. PromptQuorum은 트래픽을 확인하지 않았습니다.',
          },
          {
            q: '모델이 꼭 필요합니까?',
            a: '아닙니다. 제공자가 없으면 키워드로 검색하며, 모델이 쓰는 요약에는 제공자가 필요합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'agentmemory는 코딩 에이전트가 내 컴퓨터에서 프로젝트 기억을 공유하기를 원하는 개발자에게 맞습니다. 프롬프트와 출력 저장을 받아들일 때만 훅을 설치하고, 원격 제공자는 끄며, 가끔 저장 내용을 점검하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[agentmemory 웹사이트](https://www.agent-memory.dev) — 공식 사이트.',
          '[개인정보 페이지](https://www.agent-memory.dev/privacy) — 기록·마스킹·전송 내용.',
          '[저장소와 README](https://github.com/rohitg00/agentmemory#readme) — 설치, 제공자, 저장 위치.',
          '[v0.9.40 릴리스](https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40) — 2026년 12월 23일 릴리스 노트.',
          '[이슈 1486](https://github.com/rohitg00/agentmemory/issues/1486) — 중복 기억에 관한 사용자 보고.',
          '[이슈 1927](https://github.com/rohitg00/agentmemory/issues/1927) — OpenCode 플러그인 사용자 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[total-agent-memory](/ko/power-local-llm/total-agent-memory-review) — 선택형 기록 훅을 갖춘 로컬 MCP 메모리 서버',
          '[Basic Memory](/ko/power-local-llm/basic-memory-review) — 에이전트가 읽고 쓰는 Markdown 노트',
          '[Cognee](/ko/power-local-llm/cognee-review) — 에이전트용 지식 그래프 메모리',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
