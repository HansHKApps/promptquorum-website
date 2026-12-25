// Remembra Relay Review: session handoffs and memory for coding agents (DolphyTech)
// Slug: remembra-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/remembra-ai/remembra (README, LICENSE, CHANGELOG, compose files, docs), pypi.org/project/remembra,
// remembra.dev (home, pricing, privacy, terms). Vendor bills in USD only. Fact file: docs/name-search-facts/remembra.md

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
    originalSource: 'https://remembra.dev',
    nugget: {
      angle: 'Handoffs go to a US cloud unless you self-host',
      fact: 'A first install without --url uses api.remembra.dev, and the privacy policy says Remembra Cloud runs on servers in the United States with no EU data region.',
      sourceUrl: 'https://remembra.dev/privacy',
      readDate: '2026-12-25',
    },
    title: 'Remembra Relay Review: What Handoffs Send to the Cloud',
    seoTitle: 'Remembra Relay Review: What Handoffs Send to the Cloud',
    intro: 'Remembra Relay, made by DolphyTech, saves a handoff when a coding agent’s session ends so the next agent can continue. The latest package is [0.17.8 of 11 November 2026](https://pypi.org/project/remembra/), and the repository received merges on 25 December 2026. This review is based on the repository, documentation and website, checked on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Remembra Relay hands work from one coding agent to the next. By default handoffs go to a US cloud; self-hosting with Ollama is possible. Details.',
    twitterDescription: 'Remembra Relay review: agent handoffs go to a US cloud unless you point the tools at your own server.',
    audience: 'Developers who use several coding agents and want to know what a handoff contains, where it is stored and how to self-host.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Remembra review',
    targetKeywords: [
      'remembra review',
      'remembra relay',
      'remembra self host',
      'remembra mcp',
      'remembra ollama',
      'claude code codex handoff',
    ],
    current_models_mentioned: [
      'nomic-embed-text',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Remembra Relay records where a coding agent stopped and briefs the next one, across tools and machines.** **A first install points at the maker’s cloud in the United States; running your own server is an option you have to choose.**',
    quickAnswerTop: {
      en: {
        question: 'Can Remembra run entirely on your own machine?',
        answer: 'Yes, the [self-hosting guide](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md) describes a Docker quick start with Qdrant and an Ollama embedding model and no API keys. That quick start has authentication turned off.',
        bullets: [
          'MIT licence for the code.',
          'Works through session hooks and an MCP server.',
          'Cloud plans start with a free tier.',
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
        label: 'What Is Remembra Relay?',
        anchor: 'what-is-remembra-relay',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Self-Hosting With Local Models',
        anchor: 'how-it-works',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who It Suits and Who Should Skip It',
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
            text: 'Remembra Relay is a memory service that passes a work summary from one AI coding agent to the next.',
          },
          {
            type: 'plain-terms',
            text: 'When a session ends, it notes the branch, commits, changed files and failing tests, and the next agent reads that note first.',
          },
        ],
        items: [
          'Default: without your own server address, data goes to api.remembra.dev.',
          'Region: the policy says US hosting and no EU data region yet.',
          'Self-hosting: free under MIT, with authentication off in the quick start.',
          'Evidence: the README says no valid benchmark result has been published.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository, documentation and website, checked on 25 December 2026. PromptQuorum has not installed or tested Remembra.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Remembra Relay',
        content: '**Decide where handoffs should be stored before you run the installer.**',
        items: [
          'A first install without --url uses the maker’s server, according to the [relay guide](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md).',
          'The [privacy policy](https://remembra.dev/privacy) lists what a handoff sends: branch, commit IDs and messages, changed file names, push status, remote address, folder path and hostname; for Claude Code and Codex also commands, test results and open to-dos.',
          'The policy says secrets are redacted on your machine by pattern and that session transcripts are not uploaded.',
          'The policy states there are no standard contractual clauses for EEA, UK or Swiss transfers yet. Companies in those places should check this before sending work data.',
          'The installer writes session hooks into agent settings and stores the key in those files; it shows a diff and keeps backups.',
        ],
      },
      overview: {
        id: 'what-is-remembra-relay',
        title: 'What Is Remembra Relay?',
        content: [
          '**It is a handoff and memory layer for coding agents: one agent closes a session, the next one gets a short brief.** With session hooks the brief is built from git data and, for Claude Code and Codex, the local transcript.',
          'The README lists verified hooks for Claude Code, Codex, Gemini CLI, Qwen Code and Kimi Code, marks Cursor hooks as unverified and offers MCP tools to other agents. A crew mode coordinates several agents in one repository and needs a server that runs it. Underneath is a memory API with Python and TypeScript SDKs.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You can use the hosted service or run the server yourself.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Cloud client',
            'How to get it': '[pipx install remembra[mcp]](https://pypi.org/project/remembra/), then remembra-install',
          },
          {
            Option: 'Self-host quick start',
            'How to get it': '[quickstart.sh](https://github.com/remembra-ai/remembra/blob/main/quickstart.sh) with Docker',
          },
          {
            Option: 'Website',
            'How to get it': '[remembra.dev](https://remembra.dev)',
          },
          {
            Option: 'Pricing',
            'How to get it': '[Plans](https://remembra.dev/pricing)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Privacy](https://remembra.dev/privacy)',
          },
          {
            Option: 'Terms',
            'How to get it': '[Terms](https://remembra.dev/terms)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/remembra-ai/remembra)',
          },
        ],
        note: 'Python 3.11 or newer and a terminal are needed. Plans are billed in US dollars: Free $0, Solo $12 per month, Pro $29 per month, Team $15 per seat per month with three seats or more.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Self-Hosting With Local Models',
        content: [
          '**The self-hosted setup is documented, not tested here.**',
        ],
        items: [
          '**Quick start.** `curl -sSL https://raw.githubusercontent.com/remembra-ai/remembra/main/quickstart.sh | bash` starts Remembra, Qdrant and Ollama.',
          '**Connect agents.** Run remembra-install with --url http://localhost:8787 so the tools use your server.',
          '**Embeddings.** The quick start uses nomic-embed-text in Ollama, so no API key is needed.',
          '**Extraction.** Automatic fact and entity extraction stays off until you set an OpenAI key or choose Ollama and pull a chat model.',
          '**Standard setup.** The main Compose file turns authentication on and defaults to OpenAI embeddings, so change that setting to stay local.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**With the hosted service, handoff facts and stored memories sit on the maker’s servers.** With your own server they go to that server; your coding agent still talks to its own model provider.',
          'DolphyTech’s [privacy policy](https://remembra.dev/privacy) says stored content is not used to train models and that handoffs do not expire on their own.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements. The quick start server has authentication and rate limiting off; its documentation says not to expose it to a network.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Who It Suits and Who Should Skip It',
        items: [
          '**Suits:** developers who hit usage limits and switch between agents.',
          '**Suits:** teams willing to run Docker and keep handoffs on their own server.',
          '**Skip:** work under rules that forbid commit messages or file names leaving your network, unless you self-host.',
          '**Skip:** users of a single agent whose built-in memory is enough.',
          '**Note:** Claude Desktop setup is detected on macOS only.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'Platforms',
          'License',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[Claude-Mem](/power-local-llm/claude-mem-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'Apache-2.0',
            'Choose it when': 'you want memory stored on one machine',
          },
          {
            Tool: '[LongMemory](/power-local-llm/longmemory-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'Apache-2.0',
            'Choose it when': 'you want a self-hosted memory store',
          },
          {
            Tool: '[Cognee](/power-local-llm/cognee-review)',
            Platforms: 'Self-hosted',
            License: 'Apache-2.0',
            'Choose it when': 'you need a knowledge graph',
          },
        ],
        note: 'Check licence and platforms on each project page; none was compared hands-on.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Remembra free?',
            a: 'Handoffs, briefs, inbox, trail and search are free on every plan within fair-use limits; self-hosting costs nothing in licence fees.',
          },
          {
            q: 'Does a handoff contain my code?',
            a: 'The policy says file names and commit messages are sent and transcripts are not; failed command output contributes its last line.',
          },
          {
            q: 'Who is behind it?',
            a: 'DolphyTech, with an address in Middletown, Connecticut, according to its privacy policy and terms.',
          },
          {
            q: 'Is there a benchmark?',
            a: 'Not a valid one: the README says an earlier partial run had scoring bugs and has not been repeated.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Remembra Relay addresses a concrete problem with an MIT-licensed server you can run yourself. Choose the storage location first, and self-host if commit and file data must stay with you.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Repository and README](https://github.com/remembra-ai/remembra), checked 25 December 2026.',
          '[PyPI](https://pypi.org/project/remembra/) — 0.17.8 dated 11 November 2026.',
          '[Relay guide](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md) and [Docker guide](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md).',
          '[Privacy policy](https://remembra.dev/privacy) and [terms](https://remembra.dev/terms).',
          '[Pricing](https://remembra.dev/pricing).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Claude-Mem](/power-local-llm/claude-mem-review) — memory for coding agents stored on your machine.',
          '[LongMemory](/power-local-llm/longmemory-review) — self-hosted long-term memory.',
          '[Cognee](/power-local-llm/cognee-review) — knowledge-graph memory engine.',
          '[Local AI Directory](/directory) — more local AI apps.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Remembra Relay Review: What Handoffs Send to the Cloud',
      description: 'Remembra Relay hands work from one coding agent to the next. By default handoffs go to a US cloud; self-hosting with Ollama is possible. Details.',
      url: 'https://www.promptquorum.com/power-local-llm/remembra-review',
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
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers who switch between coding agents and want handoffs between sessions',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Remembra',
        },
        {
          '@type': 'Thing',
          name: 'Remembra Relay',
        },
        {
          '@type': 'Thing',
          name: 'AI coding agent memory',
        },
        {
          '@type': 'Thing',
          name: 'MCP server',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/remembra-review',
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
          name: 'Remembra Relay Review',
          item: 'https://www.promptquorum.com/power-local-llm/remembra-review',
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
    title: 'Remembra Relay im Test: Was bei Übergaben in die Cloud geht',
    seoTitle: 'Remembra Relay Test: Was Übergaben in die Cloud senden',
    intro: 'Remembra Relay von DolphyTech speichert beim Ende einer Coding-Agenten-Sitzung eine Übergabe, damit der nächste Agent weitermachen kann. Das neueste Paket ist [0.17.8 vom 11. November 2026](https://pypi.org/project/remembra/), im Repository wurden am 25. Dezember 2026 Änderungen übernommen. Grundlage sind Repository, Dokumentation und Website, geprüft am 25. Dezember 2026; PromptQuorum hat nichts installiert oder getestet.',
    metaDescription: 'Remembra Relay übergibt Arbeit zwischen Coding-Agenten. Standardmäßig landen Übergaben in einer US-Cloud; Selbsthosten mit Ollama ist möglich.',
    twitterDescription: 'Remembra Relay im Test: Übergaben gehen in eine US-Cloud, sofern Sie nicht Ihren eigenen Server angeben.',
    audience: 'Entwickler mit mehreren Coding-Agenten, die wissen wollen, was eine Übergabe enthält, wo sie liegt und wie man selbst hostet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Remembra Test',
    targetKeywords: [
      'remembra test',
      'remembra relay',
      'remembra selbst hosten',
      'remembra mcp',
      'remembra ollama',
      'claude code codex übergabe',
    ],
    current_models_mentioned: [
      'nomic-embed-text',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Remembra Relay hält fest, wo ein Coding-Agent aufgehört hat, und informiert den nächsten, über Tools und Rechner hinweg.** **Eine Erstinstallation zeigt auf die Cloud des Herstellers in den USA; einen eigenen Server müssen Sie bewusst wählen.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Remembra vollständig auf dem eigenen Rechner?',
        answer: 'Ja, die [Anleitung zum Selbsthosten](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md) beschreibt einen Docker-Schnellstart mit Qdrant und einem Ollama-Embedding-Modell ohne API-Schlüssel. Dabei ist die Authentifizierung aus.',
        bullets: [
          'MIT-Lizenz für den Code.',
          'Arbeitet mit Sitzungs-Hooks und einem MCP-Server.',
          'Die Cloud-Tarife beginnen kostenlos.',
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
        label: 'Was ist Remembra Relay?',
        anchor: 'what-is-remembra-relay',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Selbsthosten mit lokalen Modellen',
        anchor: 'how-it-works',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet und für wen nicht',
        anchor: 'who-should-use',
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
            text: 'Remembra Relay ist ein Gedächtnisdienst, der eine Arbeitszusammenfassung von einem KI-Coding-Agenten an den nächsten weitergibt.',
          },
          {
            type: 'plain-terms',
            text: 'Endet eine Sitzung, werden Branch, Commits, geänderte Dateien und fehlschlagende Tests notiert; der nächste Agent liest das zuerst.',
          },
        ],
        items: [
          'Voreinstellung: Ohne eigene Serveradresse gehen Daten an api.remembra.dev.',
          'Region: Laut Richtlinie Hosting in den USA, noch keine EU-Datenregion.',
          'Selbsthosten: kostenlos unter MIT, im Schnellstart ohne Authentifizierung.',
          'Belege: Laut README ist noch kein gültiges Benchmark-Ergebnis veröffentlicht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basis sind Repository, Dokumentation und Website, Stand 25. Dezember 2026. PromptQuorum hat Remembra nicht installiert oder getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Remembra Relay installieren',
        content: '**Legen Sie vor dem Installer fest, wo Übergaben gespeichert werden sollen.**',
        items: [
          'Eine Erstinstallation ohne --url nutzt laut [Relay-Anleitung](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md) den Server des Herstellers.',
          'Die [Datenschutzerklärung](https://remembra.dev/privacy) nennt, was eine Übergabe sendet: Branch, Commit-IDs und -Meldungen, geänderte Dateinamen, Push-Status, Remote-Adresse, Ordnerpfad und Hostnamen; bei Claude Code und Codex zusätzlich Befehle, Testergebnisse und offene Aufgaben.',
          'Laut Richtlinie werden Geheimnisse auf Ihrem Rechner per Muster geschwärzt; Sitzungsprotokolle werden nicht hochgeladen.',
          'Die Richtlinie nennt noch keine Standardvertragsklauseln für Übermittlungen aus EWR, Großbritannien oder der Schweiz. Unternehmen dort sollten das vorab prüfen.',
          'Der Installer schreibt Hooks in die Agenten-Einstellungen und legt den Schlüssel dort ab; er zeigt einen Diff und sichert die Dateien.',
        ],
      },
      overview: {
        id: 'what-is-remembra-relay',
        title: 'Was ist Remembra Relay?',
        content: [
          '**Eine Übergabe- und Gedächtnisschicht für Coding-Agenten: Ein Agent schließt eine Sitzung, der nächste erhält ein kurzes Briefing.** Mit Hooks entsteht es aus Git-Daten und bei Claude Code und Codex aus dem lokalen Protokoll.',
          'Die README nennt geprüfte Hooks für Claude Code, Codex, Gemini CLI, Qwen Code und Kimi Code, stuft Cursor-Hooks als ungeprüft ein und bietet anderen Agenten MCP-Werkzeuge. Ein Crew-Modus koordiniert mehrere Agenten und braucht einen entsprechenden Server. Darunter liegt eine Memory-API mit Python- und TypeScript-SDK.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Sie nutzen den gehosteten Dienst oder betreiben den Server selbst.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'Cloud-Client',
            'So erhalten Sie es': '[pipx install remembra[mcp]](https://pypi.org/project/remembra/), dann remembra-install',
          },
          {
            Weg: 'Selbsthosten',
            'So erhalten Sie es': '[quickstart.sh](https://github.com/remembra-ai/remembra/blob/main/quickstart.sh) mit Docker',
          },
          {
            Weg: 'Website',
            'So erhalten Sie es': '[remembra.dev](https://remembra.dev)',
          },
          {
            Weg: 'Preise',
            'So erhalten Sie es': '[Tarife](https://remembra.dev/pricing)',
          },
          {
            Weg: 'Datenschutz',
            'So erhalten Sie es': '[Datenschutzerklärung](https://remembra.dev/privacy)',
          },
          {
            Weg: 'Bedingungen',
            'So erhalten Sie es': '[Nutzungsbedingungen](https://remembra.dev/terms)',
          },
          {
            Weg: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/remembra-ai/remembra)',
          },
        ],
        note: 'Python 3.11 oder neuer und ein Terminal sind nötig. Tarife: Free $0, Solo $12 pro Monat, Pro $29 pro Monat, Team $15 pro Platz und Monat ab drei Plätzen. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Selbsthosten mit lokalen Modellen',
        content: [
          '**Der eigene Betrieb ist dokumentiert, hier aber nicht getestet.**',
        ],
        items: [
          '**Schnellstart.** `curl -sSL https://raw.githubusercontent.com/remembra-ai/remembra/main/quickstart.sh | bash` startet Remembra, Qdrant und Ollama.',
          '**Agenten verbinden.** remembra-install mit --url http://localhost:8787 ausführen, damit die Werkzeuge Ihren Server nutzen.',
          '**Embeddings.** Der Schnellstart nutzt nomic-embed-text in Ollama, ohne API-Schlüssel.',
          '**Extraktion.** Automatische Fakten- und Entitätserkennung bleibt aus, bis Sie einen OpenAI-Schlüssel setzen oder Ollama samt Chat-Modell wählen.',
          '**Standard-Setup.** Die Haupt-Compose-Datei schaltet Authentifizierung ein und nutzt standardmäßig OpenAI-Embeddings; für lokalen Betrieb ändern.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Beim gehosteten Dienst liegen Übergabedaten und Erinnerungen auf den Servern des Herstellers.** Mit eigenem Server gehen sie dorthin; Ihr Coding-Agent spricht weiter mit seinem Modellanbieter.',
          'Laut [Datenschutzerklärung](https://remembra.dev/privacy) von DolphyTech werden gespeicherte Inhalte nicht zum Training genutzt, und Übergaben verfallen nicht von selbst.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Herstellers. Im Schnellstart sind Authentifizierung und Ratenbegrenzung aus; laut Dokumentation nicht im Netz freigeben.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet und für wen nicht',
        items: [
          '**Geeignet:** Entwickler, die an Nutzungslimits stoßen und den Agenten wechseln.',
          '**Geeignet:** Teams, die Docker betreiben und Übergaben selbst halten wollen.',
          '**Nicht:** Arbeit, bei der Commit-Texte oder Dateinamen das Netz nicht verlassen dürfen, außer mit eigenem Server.',
          '**Nicht:** Nutzer nur eines Agenten mit ausreichendem eingebautem Gedächtnis.',
          '**Hinweis:** Claude Desktop wird nur unter macOS erkannt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'Werkzeug',
          'Plattformen',
          'Lizenz',
          'Wählen, wenn',
        ],
        rows: [
          {
            Werkzeug: '[Claude-Mem](/de/power-local-llm/claude-mem-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'Apache-2.0',
            'Wählen, wenn': 'Gedächtnis auf einem Rechner',
          },
          {
            Werkzeug: '[LongMemory](/de/power-local-llm/longmemory-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'Apache-2.0',
            'Wählen, wenn': 'selbst gehosteter Speicher',
          },
          {
            Werkzeug: '[Cognee](/de/power-local-llm/cognee-review)',
            Plattformen: 'Selbst gehostet',
            Lizenz: 'Apache-2.0',
            'Wählen, wenn': 'ein Wissensgraph nötig ist',
          },
        ],
        note: 'Lizenz und Plattformen auf den Projektseiten prüfen; kein praktischer Vergleich.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Remembra kostenlos?',
            a: 'Übergaben, Briefings, Postfach, Verlauf und Suche sind laut Anbieter in jedem Tarif im Rahmen der Fair-Use-Grenzen kostenlos; Selbsthosten kostet keine Lizenzgebühr.',
          },
          {
            q: 'Enthält eine Übergabe meinen Code?',
            a: 'Laut Richtlinie werden Dateinamen und Commit-Meldungen gesendet, keine Protokolle; von fehlgeschlagenen Befehlen die letzte Ausgabezeile.',
          },
          {
            q: 'Wer steckt dahinter?',
            a: 'DolphyTech mit Anschrift in Middletown, Connecticut, laut Datenschutzerklärung und Bedingungen.',
          },
          {
            q: 'Gibt es einen Benchmark?',
            a: 'Keinen gültigen: Laut README hatte ein früherer Teillauf Bewertungsfehler und wurde noch nicht wiederholt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Remembra Relay löst ein konkretes Problem, mit einem MIT-lizenzierten Server zum Selbstbetrieb. Entscheiden Sie zuerst den Speicherort und hosten Sie selbst, wenn Commit- und Dateidaten bei Ihnen bleiben müssen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Repository und README](https://github.com/remembra-ai/remembra), geprüft am 25. Dezember 2026.',
          '[PyPI](https://pypi.org/project/remembra/) — 0.17.8 vom 11. November 2026.',
          '[Relay-Anleitung](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md) und [Docker-Anleitung](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md).',
          '[Datenschutzerklärung](https://remembra.dev/privacy) und [Bedingungen](https://remembra.dev/terms).',
          '[Preise](https://remembra.dev/pricing).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Claude-Mem](/de/power-local-llm/claude-mem-review) — Gedächtnis für Coding-Agenten auf Ihrem Rechner.',
          '[LongMemory](/de/power-local-llm/longmemory-review) — selbst gehostetes Langzeitgedächtnis.',
          '[Cognee](/de/power-local-llm/cognee-review) — Memory-Engine mit Wissensgraph.',
          '[Local AI Directory](/de/directory) — weitere Apps für lokale KI.',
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
    title: 'Remembra Relay: qué envían los relevos a la nube',
    seoTitle: 'Remembra Relay: qué envían los relevos a la nube',
    intro: 'Remembra Relay, de DolphyTech, guarda un relevo cuando termina la sesión de un agente de programación para que el siguiente continúe. El último paquete es el [0.17.8 del 11 de noviembre de 2026](https://pypi.org/project/remembra/) y el repositorio integró cambios el 25 de diciembre de 2026. Esta reseña se basa en el repositorio, la documentación y la web, revisados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Remembra Relay pasa el trabajo entre agentes de programación. Por defecto los relevos van a una nube en EE. UU.; se puede autoalojar con Ollama.',
    twitterDescription: 'Reseña de Remembra Relay: los relevos van a una nube en EE. UU. salvo que indiques tu propio servidor.',
    audience: 'Desarrolladores que usan varios agentes y quieren saber qué contiene un relevo, dónde se guarda y cómo autoalojarlo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Remembra reseña',
    targetKeywords: [
      'remembra reseña',
      'remembra relay',
      'remembra autoalojado',
      'remembra mcp',
      'remembra ollama',
      'relevo claude code codex',
    ],
    current_models_mentioned: [
      'nomic-embed-text',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Remembra Relay anota dónde se detuvo un agente de programación e informa al siguiente, entre herramientas y equipos.** **Una primera instalación apunta a la nube del fabricante en Estados Unidos; usar tu propio servidor es una elección que debes hacer.**',
    quickAnswerTop: {
      es: {
        question: '¿Remembra puede funcionar entero en tu equipo?',
        answer: 'Sí, la [guía de autoalojamiento](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md) describe un arranque rápido con Docker, Qdrant y un modelo de embeddings de Ollama sin claves API. Ese arranque tiene la autenticación desactivada.',
        bullets: [
          'Licencia MIT para el código.',
          'Funciona con hooks de sesión y un servidor MCP.',
          'Los planes en la nube empiezan con uno gratuito.',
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
        label: '¿Qué es Remembra Relay?',
        anchor: 'what-is-remembra-relay',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Autoalojamiento con modelos locales',
        anchor: 'how-it-works',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién sí y para quién no',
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
            text: 'Remembra Relay es un servicio de memoria que pasa un resumen del trabajo de un agente de programación con IA al siguiente.',
          },
          {
            type: 'plain-terms',
            text: 'Al cerrar la sesión apunta rama, commits, archivos cambiados y pruebas que fallan; el siguiente agente lo lee primero.',
          },
        ],
        items: [
          'Por defecto: sin dirección de servidor propia, los datos van a api.remembra.dev.',
          'Región: la política indica alojamiento en EE. UU. y aún sin región de datos en la UE.',
          'Autoalojamiento: gratis bajo MIT, sin autenticación en el arranque rápido.',
          'Pruebas: el README dice que no hay resultados de benchmark válidos publicados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en repositorio, documentación y web a 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Remembra.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Remembra Relay',
        content: '**Decide dónde se guardarán los relevos antes de ejecutar el instalador.**',
        items: [
          'Según la [guía de relay](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md), una primera instalación sin --url usa el servidor del fabricante.',
          'La [política de privacidad](https://remembra.dev/privacy) enumera lo que envía un relevo: rama, identificadores y mensajes de commit, nombres de archivos cambiados, estado de push, dirección remota, ruta de carpeta y nombre del equipo; en Claude Code y Codex también comandos, resultados de pruebas y tareas pendientes.',
          'La política dice que los secretos se ocultan en tu equipo mediante patrones y que no se suben las transcripciones.',
          'La política indica que aún no hay cláusulas contractuales tipo para transferencias desde el EEE, Reino Unido o Suiza. Las empresas de allí deben revisarlo antes.',
          'El instalador escribe hooks en los ajustes de los agentes y guarda la clave en ellos; muestra un diff y hace copias.',
        ],
      },
      overview: {
        id: 'what-is-remembra-relay',
        title: '¿Qué es Remembra Relay?',
        content: [
          '**Es una capa de relevo y memoria para agentes de programación: uno cierra la sesión y el siguiente recibe un breve informe.** Con hooks se construye a partir de datos de git y, en Claude Code y Codex, de la transcripción local.',
          'El README da por verificados los hooks de Claude Code, Codex, Gemini CLI, Qwen Code y Kimi Code, marca como no verificados los de Cursor y ofrece herramientas MCP a otros agentes. Un modo crew coordina varios agentes y requiere un servidor que lo ejecute. Debajo hay una API de memoria con SDK de Python y TypeScript.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Puedes usar el servicio alojado o ejecutar tú el servidor.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Cliente en la nube',
            'Cómo obtenerlo': '[pipx install remembra[mcp]](https://pypi.org/project/remembra/) y remembra-install',
          },
          {
            'Opción': 'Autoalojado',
            'Cómo obtenerlo': '[quickstart.sh](https://github.com/remembra-ai/remembra/blob/main/quickstart.sh) con Docker',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[remembra.dev](https://remembra.dev)',
          },
          {
            'Opción': 'Precios',
            'Cómo obtenerlo': '[Planes](https://remembra.dev/pricing)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[Política](https://remembra.dev/privacy)',
          },
          {
            'Opción': 'Condiciones',
            'Cómo obtenerlo': '[Términos](https://remembra.dev/terms)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub](https://github.com/remembra-ai/remembra)',
          },
        ],
        note: 'Requiere Python 3.11 o superior y terminal. Planes: Free $0, Solo $12 al mes, Pro $29 al mes, Team $15 por puesto al mes con tres o más. Los precios en tu país pueden variar según impuestos locales.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Autoalojamiento con modelos locales',
        content: [
          '**La instalación propia está documentada, no probada aquí.**',
        ],
        items: [
          '**Arranque rápido.** `curl -sSL https://raw.githubusercontent.com/remembra-ai/remembra/main/quickstart.sh | bash` inicia Remembra, Qdrant y Ollama.',
          '**Conectar agentes.** Ejecuta remembra-install con --url http://localhost:8787 para usar tu servidor.',
          '**Embeddings.** El arranque usa nomic-embed-text en Ollama, sin clave API.',
          '**Extracción.** La extracción de hechos y entidades queda apagada hasta que pongas una clave de OpenAI o elijas Ollama con un modelo de chat.',
          '**Instalación estándar.** El Compose principal activa la autenticación y usa embeddings de OpenAI por defecto; cámbialo para quedarte en local.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Con el servicio alojado, los relevos y recuerdos están en servidores del fabricante.** Con tu servidor van allí; tu agente sigue hablando con su proveedor de modelo.',
          'La [política de privacidad](https://remembra.dev/privacy) de DolphyTech dice que el contenido no se usa para entrenar modelos y que los relevos no caducan solos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante. El arranque rápido no tiene autenticación ni límite de ritmo; su documentación pide no exponerlo a la red.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quién sí y para quién no',
        items: [
          '**Sí:** desarrolladores que agotan límites de uso y cambian de agente.',
          '**Sí:** equipos dispuestos a usar Docker y guardar los relevos en su servidor.',
          '**No:** trabajo en el que los mensajes de commit o nombres de archivo no puedan salir de la red, salvo autoalojando.',
          '**No:** quien use un solo agente con memoria integrada suficiente.',
          '**Nota:** Claude Desktop solo se detecta en macOS.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Plataformas',
          'Licencia',
          'Elígela si',
        ],
        rows: [
          {
            Herramienta: '[Claude-Mem](/es/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Elígela si': 'quieres memoria en un equipo',
          },
          {
            Herramienta: '[LongMemory](/es/power-local-llm/longmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Elígela si': 'quieres almacén autoalojado',
          },
          {
            Herramienta: '[Cognee](/es/power-local-llm/cognee-review)',
            Plataformas: 'Autoalojado',
            Licencia: 'Apache-2.0',
            'Elígela si': 'necesitas grafo de conocimiento',
          },
        ],
        note: 'Comprueba licencia y plataformas en cada proyecto; no hubo comparación práctica.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Remembra es gratis?',
            a: 'Relevos, informes, bandeja, historial y búsqueda son gratuitos en todos los planes dentro del uso razonable; autoalojar no tiene licencia de pago.',
          },
          {
            q: '¿Un relevo contiene mi código?',
            a: 'La política dice que se envían nombres de archivo y mensajes de commit, no transcripciones; de un comando fallido, su última línea.',
          },
          {
            q: '¿Quién está detrás?',
            a: 'DolphyTech, con dirección en Middletown, Connecticut, según su política y condiciones.',
          },
          {
            q: '¿Hay benchmark?',
            a: 'Ninguno válido: el README dice que una ejecución parcial anterior tenía errores de puntuación y no se ha repetido.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Remembra Relay ataca un problema concreto con un servidor MIT que puedes ejecutar tú. Elige primero dónde se guardan los datos y autoaloja si commits y archivos deben quedarse contigo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README](https://github.com/remembra-ai/remembra), revisado el 25 de diciembre de 2026.',
          '[PyPI](https://pypi.org/project/remembra/) — 0.17.8 del 11 de noviembre de 2026.',
          '[Guía de relay](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md) y [guía de Docker](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md).',
          '[Política de privacidad](https://remembra.dev/privacy) y [condiciones](https://remembra.dev/terms).',
          '[Precios](https://remembra.dev/pricing).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Claude-Mem](/es/power-local-llm/claude-mem-review) — memoria para agentes guardada en tu equipo.',
          '[LongMemory](/es/power-local-llm/longmemory-review) — memoria a largo plazo autoalojada.',
          '[Cognee](/es/power-local-llm/cognee-review) — motor de memoria con grafo.',
          '[Local AI Directory](/es/directory) — más apps de IA local.',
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
    title: 'Remembra Relay : ce que les passations envoient au cloud',
    seoTitle: 'Remembra Relay : ce que reçoit le cloud de l’éditeur',
    intro: 'Remembra Relay, de DolphyTech, enregistre une passation à la fin d’une session d’agent de code pour que le suivant reprenne. Le dernier paquet est la [version 0.17.8 du 11 novembre 2026](https://pypi.org/project/remembra/) et le dépôt a intégré des changements le 25 décembre 2026. Cet avis repose sur le dépôt, la documentation et le site, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Remembra Relay transmet le travail entre agents de code. Par défaut, les passations vont dans un cloud aux États-Unis ; Ollama permet d’auto-héberger.',
    twitterDescription: 'Avis Remembra Relay : les passations partent dans un cloud américain, sauf si vous indiquez votre serveur.',
    audience: 'Développeurs utilisant plusieurs agents et voulant savoir ce que contient une passation, où elle est stockée et comment auto-héberger.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Remembra avis',
    targetKeywords: [
      'remembra avis',
      'remembra relay',
      'remembra auto-hébergé',
      'remembra mcp',
      'remembra ollama',
      'passation claude code codex',
    ],
    current_models_mentioned: [
      'nomic-embed-text',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Remembra Relay note où un agent de code s’est arrêté et informe le suivant, d’un outil et d’une machine à l’autre.** **Une première installation pointe vers le cloud de l’éditeur aux États-Unis ; utiliser votre serveur est un choix à faire vous-même.**',
    quickAnswerTop: {
      fr: {
        question: 'Remembra peut-il tourner entièrement sur votre machine ?',
        answer: 'Oui, le [guide d’auto-hébergement](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md) décrit un démarrage rapide Docker avec Qdrant et un modèle d’embeddings Ollama, sans clé API. L’authentification y est désactivée.',
        bullets: [
          'Code sous licence MIT.',
          'Fonctionne avec des hooks de session et un serveur MCP.',
          'Les offres cloud commencent par une formule gratuite.',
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
        label: 'Qu’est-ce que Remembra Relay ?',
        anchor: 'what-is-remembra-relay',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Auto-hébergement avec modèles locaux',
        anchor: 'how-it-works',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui non',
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
            text: 'Remembra Relay est un service de mémoire qui transmet le résumé du travail d’un agent de code IA au suivant.',
          },
          {
            type: 'plain-terms',
            text: 'À la fin d’une session, il note branche, commits, fichiers modifiés et tests en échec ; l’agent suivant le lit d’abord.',
          },
        ],
        items: [
          'Par défaut : sans adresse de serveur, les données vont vers api.remembra.dev.',
          'Région : la politique indique un hébergement aux États-Unis et pas encore de région UE.',
          'Auto-hébergement : gratuit sous MIT, sans authentification au démarrage rapide.',
          'Preuves : le README indique qu’aucun résultat de benchmark valide n’est publié.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le dépôt, la documentation et le site au 25 décembre 2026. PromptQuorum n’a ni installé ni testé Remembra.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Remembra Relay',
        content: '**Décidez où stocker les passations avant de lancer l’installateur.**',
        items: [
          'Selon le [guide relay](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md), une première installation sans --url utilise le serveur de l’éditeur.',
          'La [politique de confidentialité](https://remembra.dev/privacy) liste ce qu’envoie une passation : branche, identifiants et messages de commit, noms de fichiers modifiés, état du push, adresse distante, chemin du dossier et nom de machine ; avec Claude Code et Codex, aussi commandes, résultats de tests et tâches ouvertes.',
          'La politique indique que les secrets sont masqués sur votre machine par motifs et que les transcriptions ne sont pas envoyées.',
          'La politique précise qu’il n’y a pas encore de clauses contractuelles types pour les transferts depuis l’EEE, le Royaume-Uni ou la Suisse. À vérifier avant tout envoi de données professionnelles.',
          'L’installateur écrit des hooks dans les réglages des agents et y enregistre la clé ; il montre un diff et garde des sauvegardes.',
        ],
      },
      overview: {
        id: 'what-is-remembra-relay',
        title: 'Qu’est-ce que Remembra Relay ?',
        content: [
          '**C’est une couche de passation et de mémoire pour agents de code : l’un clôt la session, le suivant reçoit un court briefing.** Avec les hooks, il est construit à partir de git et, pour Claude Code et Codex, de la transcription locale.',
          'Le README indique des hooks vérifiés pour Claude Code, Codex, Gemini CLI, Qwen Code et Kimi Code, non vérifiés pour Cursor, et des outils MCP pour les autres. Un mode crew coordonne plusieurs agents et requiert un serveur adapté. Dessous, une API mémoire avec SDK Python et TypeScript.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Vous utilisez le service hébergé ou faites tourner le serveur vous-même.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Client cloud',
            'Comment l’obtenir': '[pipx install remembra[mcp]](https://pypi.org/project/remembra/) puis remembra-install',
          },
          {
            Option: 'Auto-hébergé',
            'Comment l’obtenir': '[quickstart.sh](https://github.com/remembra-ai/remembra/blob/main/quickstart.sh) avec Docker',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[remembra.dev](https://remembra.dev)',
          },
          {
            Option: 'Tarifs',
            'Comment l’obtenir': '[Offres](https://remembra.dev/pricing)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[Politique](https://remembra.dev/privacy)',
          },
          {
            Option: 'Conditions',
            'Comment l’obtenir': '[Conditions](https://remembra.dev/terms)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/remembra-ai/remembra)',
          },
        ],
        note: 'Python 3.11 ou plus récent et un terminal sont nécessaires. Offres : Free $0, Solo $12 par mois, Pro $29 par mois, Team $15 par siège et par mois à partir de trois. Prix en dollars US ; les prix en France peuvent varier.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Auto-hébergement avec modèles locaux',
        content: [
          '**L’installation autonome est documentée, pas testée ici.**',
        ],
        items: [
          '**Démarrage rapide.** `curl -sSL https://raw.githubusercontent.com/remembra-ai/remembra/main/quickstart.sh | bash` lance Remembra, Qdrant et Ollama.',
          '**Connexion des agents.** Lancez remembra-install avec --url http://localhost:8787 pour utiliser votre serveur.',
          '**Embeddings.** Le démarrage utilise nomic-embed-text dans Ollama, sans clé API.',
          '**Extraction.** L’extraction de faits et d’entités reste coupée tant que vous n’ajoutez pas une clé OpenAI ou ne choisissez pas Ollama avec un modèle de chat.',
          '**Installation standard.** Le Compose principal active l’authentification et utilise par défaut les embeddings OpenAI ; changez-le pour rester en local.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Avec le service hébergé, passations et souvenirs sont sur les serveurs de l’éditeur.** Avec votre serveur, ils y vont ; votre agent continue de parler à son fournisseur de modèle.',
          'La [politique de confidentialité](https://remembra.dev/privacy) de DolphyTech indique que le contenu n’entraîne aucun modèle et que les passations n’expirent pas seules.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur. Le démarrage rapide n’a ni authentification ni limitation de débit ; la documentation demande de ne pas l’exposer.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Oui :** des développeurs qui atteignent des limites d’usage et changent d’agent.',
          '**Oui :** des équipes prêtes à utiliser Docker et à garder les passations chez elles.',
          '**Non :** si messages de commit ou noms de fichiers ne doivent pas quitter le réseau, sauf auto-hébergement.',
          '**Non :** un seul agent dont la mémoire intégrée suffit.',
          '**À noter :** Claude Desktop n’est détecté que sur macOS.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Plateformes',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[Claude-Mem](/fr/power-local-llm/claude-mem-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'Apache-2.0',
            'À choisir si': 'mémoire sur une machine',
          },
          {
            Outil: '[LongMemory](/fr/power-local-llm/longmemory-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'Apache-2.0',
            'À choisir si': 'stockage auto-hébergé',
          },
          {
            Outil: '[Cognee](/fr/power-local-llm/cognee-review)',
            Plateformes: 'Auto-hébergé',
            Licence: 'Apache-2.0',
            'À choisir si': 'graphe de connaissances',
          },
        ],
        note: 'Vérifiez licence et plateformes sur chaque projet ; aucune comparaison pratique.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Remembra est-il gratuit ?',
            a: 'Passations, briefings, boîte, historique et recherche sont gratuits dans toutes les offres dans la limite d’un usage raisonnable ; l’auto-hébergement n’a pas de licence payante.',
          },
          {
            q: 'Une passation contient-elle mon code ?',
            a: 'Selon la politique, noms de fichiers et messages de commit sont envoyés, pas les transcriptions ; d’une commande en échec, la dernière ligne.',
          },
          {
            q: 'Qui est derrière ?',
            a: 'DolphyTech, domicilié à Middletown, Connecticut, selon sa politique et ses conditions.',
          },
          {
            q: 'Existe-t-il un benchmark ?',
            a: 'Aucun valide : le README indique qu’un essai partiel antérieur avait des erreurs de notation et n’a pas été refait.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Remembra Relay répond à un problème concret avec un serveur sous licence MIT que vous pouvez exploiter. Choisissez d’abord le lieu de stockage et auto-hébergez si commits et fichiers doivent rester chez vous.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README](https://github.com/remembra-ai/remembra), consultés le 25 décembre 2026.',
          '[PyPI](https://pypi.org/project/remembra/) — 0.17.8 du 11 novembre 2026.',
          '[Guide relay](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md) et [guide Docker](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md).',
          '[Politique de confidentialité](https://remembra.dev/privacy) et [conditions](https://remembra.dev/terms).',
          '[Tarifs](https://remembra.dev/pricing).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Claude-Mem](/fr/power-local-llm/claude-mem-review) — mémoire d’agents conservée sur votre machine.',
          '[LongMemory](/fr/power-local-llm/longmemory-review) — mémoire à long terme auto-hébergée.',
          '[Cognee](/fr/power-local-llm/cognee-review) — moteur de mémoire à graphe.',
          '[Local AI Directory](/fr/directory) — d’autres applications d’IA locale.',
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
    title: 'Remembra Relay: o que as passagens enviam à nuvem',
    seoTitle: 'Remembra Relay: o que as passagens enviam à nuvem',
    intro: 'O Remembra Relay, da DolphyTech, salva uma passagem de bastão quando a sessão de um agente de código termina, para o próximo continuar. O pacote mais recente é o [0.17.8 de 11 de novembro de 2026](https://pypi.org/project/remembra/), e o repositório recebeu mudanças em 25 de dezembro de 2026. Esta análise se baseia no repositório, na documentação e no site, consultados em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'O Remembra Relay passa o trabalho entre agentes de código. Por padrão, as passagens vão a uma nuvem nos EUA; dá para auto-hospedar com Ollama.',
    twitterDescription: 'Análise do Remembra Relay: as passagens vão para uma nuvem nos EUA, a menos que você indique seu servidor.',
    audience: 'Desenvolvedores que usam vários agentes e querem saber o que há numa passagem, onde fica e como auto-hospedar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Remembra análise',
    targetKeywords: [
      'remembra análise',
      'remembra relay',
      'remembra auto-hospedado',
      'remembra mcp',
      'remembra ollama',
      'passagem claude code codex',
    ],
    current_models_mentioned: [
      'nomic-embed-text',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Remembra Relay anota onde um agente de código parou e informa o próximo, entre ferramentas e máquinas.** **A primeira instalação aponta para a nuvem do fabricante nos Estados Unidos; usar seu próprio servidor é uma escolha sua.**',
    quickAnswerTop: {
      pt: {
        question: 'O Remembra pode rodar inteiro no seu computador?',
        answer: 'Sim, o [guia de auto-hospedagem](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md) descreve um início rápido em Docker com Qdrant e um modelo de embeddings do Ollama, sem chaves de API. Nele a autenticação fica desligada.',
        bullets: [
          'Código sob licença MIT.',
          'Funciona com hooks de sessão e um servidor MCP.',
          'Os planos em nuvem começam com um gratuito.',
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
        label: 'O que é o Remembra Relay?',
        anchor: 'what-is-remembra-relay',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Auto-hospedagem com modelos locais',
        anchor: 'how-it-works',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve e para quem não',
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
            text: 'O Remembra Relay é um serviço de memória que passa o resumo do trabalho de um agente de código com IA para o próximo.',
          },
          {
            type: 'plain-terms',
            text: 'No fim da sessão ele anota branch, commits, arquivos alterados e testes falhando; o próximo agente lê isso primeiro.',
          },
        ],
        items: [
          'Padrão: sem endereço de servidor próprio, os dados vão para api.remembra.dev.',
          'Região: a política indica hospedagem nos EUA e ainda sem região de dados na UE.',
          'Auto-hospedagem: grátis sob MIT, sem autenticação no início rápido.',
          'Provas: o README diz que não há resultado de benchmark válido publicado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no repositório, na documentação e no site em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Remembra.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Remembra Relay',
        content: '**Decida onde guardar as passagens antes de rodar o instalador.**',
        items: [
          'Segundo o [guia do relay](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md), a primeira instalação sem --url usa o servidor do fabricante.',
          'A [política de privacidade](https://remembra.dev/privacy) lista o que uma passagem envia: branch, IDs e mensagens de commit, nomes de arquivos alterados, status de push, endereço remoto, caminho da pasta e nome da máquina; no Claude Code e no Codex também comandos, resultados de testes e pendências.',
          'A política diz que segredos são ocultados na sua máquina por padrões e que as transcrições não são enviadas.',
          'A política informa que ainda não há cláusulas contratuais padrão para transferências do EEE, Reino Unido ou Suíça. Empresas nesses locais devem verificar antes.',
          'O instalador grava hooks nos ajustes dos agentes e guarda a chave neles; mostra um diff e mantém cópias.',
        ],
      },
      overview: {
        id: 'what-is-remembra-relay',
        title: 'O que é o Remembra Relay?',
        content: [
          '**É uma camada de passagem e memória para agentes de código: um encerra a sessão e o seguinte recebe um resumo curto.** Com hooks, ele é montado a partir do git e, no Claude Code e no Codex, da transcrição local.',
          'O README lista hooks verificados para Claude Code, Codex, Gemini CLI, Qwen Code e Kimi Code, marca os do Cursor como não verificados e oferece ferramentas MCP a outros. Um modo crew coordena vários agentes e exige um servidor que o execute. Por baixo há uma API de memória com SDKs Python e TypeScript.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Você usa o serviço hospedado ou roda o servidor.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Cliente na nuvem',
            'Como obter': '[pipx install remembra[mcp]](https://pypi.org/project/remembra/) e remembra-install',
          },
          {
            'Opção': 'Auto-hospedado',
            'Como obter': '[quickstart.sh](https://github.com/remembra-ai/remembra/blob/main/quickstart.sh) com Docker',
          },
          {
            'Opção': 'Site',
            'Como obter': '[remembra.dev](https://remembra.dev)',
          },
          {
            'Opção': 'Preços',
            'Como obter': '[Planos](https://remembra.dev/pricing)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Política](https://remembra.dev/privacy)',
          },
          {
            'Opção': 'Termos',
            'Como obter': '[Termos](https://remembra.dev/terms)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/remembra-ai/remembra)',
          },
        ],
        note: 'Exige Python 3.11 ou superior e terminal. Planos: Free $0, Solo $12 por mês, Pro $29 por mês, Team $15 por assento por mês a partir de três. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Auto-hospedagem com modelos locais',
        content: [
          '**A instalação própria está documentada, não testada aqui.**',
        ],
        items: [
          '**Início rápido.** `curl -sSL https://raw.githubusercontent.com/remembra-ai/remembra/main/quickstart.sh | bash` sobe Remembra, Qdrant e Ollama.',
          '**Conectar agentes.** Rode remembra-install com --url http://localhost:8787 para usar seu servidor.',
          '**Embeddings.** O início rápido usa nomic-embed-text no Ollama, sem chave de API.',
          '**Extração.** A extração de fatos e entidades fica desligada até você colocar uma chave da OpenAI ou escolher o Ollama com um modelo de chat.',
          '**Instalação padrão.** O Compose principal liga a autenticação e usa embeddings da OpenAI por padrão; altere para ficar local.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**No serviço hospedado, passagens e memórias ficam nos servidores do fabricante.** Com servidor próprio, vão para ele; seu agente segue falando com o provedor de modelo.',
          'A [política de privacidade](https://remembra.dev/privacy) da DolphyTech diz que o conteúdo não treina modelos e que as passagens não expiram sozinhas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante. O início rápido não tem autenticação nem limite de taxa; a documentação pede para não expô-lo à rede.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve:** desenvolvedores que batem em limites de uso e trocam de agente.',
          '**Serve:** equipes dispostas a usar Docker e guardar as passagens no próprio servidor.',
          '**Não:** trabalho em que mensagens de commit ou nomes de arquivos não podem sair da rede, salvo auto-hospedando.',
          '**Não:** quem usa um só agente com memória interna suficiente.',
          '**Nota:** o Claude Desktop só é detectado no macOS.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'Plataformas',
          'Licença',
          'Escolha se',
        ],
        rows: [
          {
            Ferramenta: '[Claude-Mem](/pt/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'Apache-2.0',
            'Escolha se': 'quer memória numa máquina',
          },
          {
            Ferramenta: '[LongMemory](/pt/power-local-llm/longmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'Apache-2.0',
            'Escolha se': 'quer armazenamento próprio',
          },
          {
            Ferramenta: '[Cognee](/pt/power-local-llm/cognee-review)',
            Plataformas: 'Auto-hospedado',
            'Licença': 'Apache-2.0',
            'Escolha se': 'precisa de grafo',
          },
        ],
        note: 'Confira licença e plataformas em cada projeto; não houve comparação prática.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Remembra é grátis?',
            a: 'Passagens, resumos, caixa, histórico e busca são gratuitos em todos os planos dentro do uso justo; auto-hospedar não tem licença paga.',
          },
          {
            q: 'Uma passagem contém meu código?',
            a: 'A política diz que vão nomes de arquivos e mensagens de commit, não transcrições; de um comando com falha, a última linha.',
          },
          {
            q: 'Quem está por trás?',
            a: 'A DolphyTech, com endereço em Middletown, Connecticut, segundo a política e os termos.',
          },
          {
            q: 'Há benchmark?',
            a: 'Nenhum válido: o README diz que uma execução parcial anterior tinha erros de pontuação e não foi refeita.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Remembra Relay ataca um problema concreto com um servidor MIT que você pode rodar. Decida primeiro onde os dados ficam e auto-hospede se commits e arquivos precisam ficar com você.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README](https://github.com/remembra-ai/remembra), consultados em 25 de dezembro de 2026.',
          '[PyPI](https://pypi.org/project/remembra/) — 0.17.8 de 11 de novembro de 2026.',
          '[Guia do relay](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md) e [guia Docker](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md).',
          '[Política de privacidade](https://remembra.dev/privacy) e [termos](https://remembra.dev/terms).',
          '[Preços](https://remembra.dev/pricing).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Claude-Mem](/pt/power-local-llm/claude-mem-review) — memória para agentes guardada no seu computador.',
          '[LongMemory](/pt/power-local-llm/longmemory-review) — memória de longo prazo auto-hospedada.',
          '[Cognee](/pt/power-local-llm/cognee-review) — motor de memória com grafo.',
          '[Local AI Directory](/pt/directory) — mais apps de IA local.',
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
    title: 'Remembra Relayレビュー：引き継ぎ情報の送信先',
    seoTitle: 'Remembra Relayレビュー：引き継ぎの送信先',
    intro: 'DolphyTechのRemembra Relayは、コーディングエージェントのセッション終了時に引き継ぎを保存し、次のエージェントが続けられるようにします。最新パッケージは[2026年11月11日の0.17.8](https://pypi.org/project/remembra/)で、リポジトリには2026年12月25日にも変更が取り込まれています。本記事は同日に確認したリポジトリ、ドキュメント、サイトに基づきます。PromptQuorumは導入もテストもしていません。',
    metaDescription: 'Remembra Relayはコーディングエージェント間で作業を引き継ぐ仕組みです。初期設定では情報は米国のクラウドに送られますが、Ollamaを使う自前運用もできます。',
    twitterDescription: 'Remembra Relayレビュー：自分のサーバーを指定しなければ、引き継ぎは米国のクラウドに送られます。',
    audience: '複数のコーディングエージェントを使い、引き継ぎの中身、保存先、自前運用の方法を知りたい開発者。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Remembra レビュー',
    targetKeywords: [
      'remembra レビュー',
      'remembra relay',
      'remembra セルフホスト',
      'remembra mcp',
      'remembra ollama',
      'claude code codex 引き継ぎ',
    ],
    current_models_mentioned: [
      'nomic-embed-text',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Remembra Relayは、コーディングエージェントがどこで止まったかを記録し、別のツールや別のPCの次のエージェントに伝えます。** **初回導入の接続先は米国にある開発元のクラウドで、自分のサーバーは自分で選ぶ必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'Remembraは自分のPCだけで動かせますか？',
        answer: 'はい。[自前運用ガイド](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md)に、QdrantとOllamaの埋め込みモデルを使うAPIキー不要のDocker手順があります。この手順では認証が無効です。',
        bullets: [
          'コードはMITライセンス。',
          'セッションフックとMCPサーバーで動きます。',
          'クラウドには無料プランがあります。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Remembra Relayとは',
        anchor: 'what-is-remembra-relay',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ローカルモデルでの自前運用',
        anchor: 'how-it-works',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人、向かない人',
        anchor: 'who-should-use',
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
            text: 'Remembra Relayは、あるAIコーディングエージェントの作業要約を次のエージェントに渡す記憶サービスです。',
          },
          {
            type: 'plain-terms',
            text: 'セッション終了時にブランチ、コミット、変更ファイル、失敗テストを記録し、次のエージェントが最初に読みます。',
          },
        ],
        items: [
          '初期値：自分のサーバーを指定しないとデータはapi.remembra.devに送られます。',
          '地域：ポリシーは米国での保管と、EUのデータ地域はまだないと記しています。',
          '自前運用：MITで無料。クイックスタートでは認証が無効です。',
          '根拠：READMEは有効なベンチマーク結果は未公開としています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点のリポジトリ、ドキュメント、サイトに基づきます。PromptQuorumはRemembraを導入もテストもしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        content: '**インストーラーを実行する前に、引き継ぎの保存先を決めてください。**',
        items: [
          '[リレーガイド](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md)によると、--urlなしの初回導入は開発元のサーバーを使います。',
          '[プライバシーポリシー](https://remembra.dev/privacy)は送信内容を挙げています。ブランチ、コミットIDとメッセージ、変更ファイル名、プッシュ状況、リモートのアドレス、フォルダーパス、ホスト名です。Claude CodeとCodexではコマンド、テスト結果、未完了タスクも含まれます。',
          '秘密情報は手元でパターンにより伏せ字にし、会話記録はアップロードしないとされています。',
          'ポリシーは、EEA、英国、スイスからの移転に対する標準契約条項がまだないと記しています。該当地域の企業は事前に確認してください。',
          'インストーラーはエージェント設定にフックを書き込み、そこにキーを保存します。差分を表示し、バックアップを残します。',
        ],
      },
      overview: {
        id: 'what-is-remembra-relay',
        title: 'Remembra Relayとは',
        content: [
          '**コーディングエージェント向けの引き継ぎと記憶の層です。一方が終了すると、次が短い要約を受け取ります。** フックを使うと、gitの情報と、Claude CodeとCodexでは手元の記録から作られます。',
          'READMEはClaude Code、Codex、Gemini CLI、Qwen Code、Kimi Codeのフックを検証済み、Cursorは未検証とし、他のエージェントにはMCPツールを用意しています。複数エージェントを調整するcrewモードは対応サーバーが必要です。下層はPythonとTypeScriptのSDKを持つメモリーAPIです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ホスト型サービスを使うか、サーバーを自分で動かします。**',
        ],
        columns: [
          '方法',
          '入手手順',
        ],
        rows: [
          {
            '方法': 'クラウド用クライアント',
            '入手手順': '[pipx install remembra[mcp]](https://pypi.org/project/remembra/)後にremembra-install',
          },
          {
            '方法': '自前運用',
            '入手手順': 'Dockerで[quickstart.sh](https://github.com/remembra-ai/remembra/blob/main/quickstart.sh)',
          },
          {
            '方法': '公式サイト',
            '入手手順': '[remembra.dev](https://remembra.dev)',
          },
          {
            '方法': '料金',
            '入手手順': '[プラン](https://remembra.dev/pricing)',
          },
          {
            '方法': 'プライバシー',
            '入手手順': '[ポリシー](https://remembra.dev/privacy)',
          },
          {
            '方法': '利用規約',
            '入手手順': '[規約](https://remembra.dev/terms)',
          },
          {
            '方法': 'ソースコード',
            '入手手順': '[GitHub](https://github.com/remembra-ai/remembra)',
          },
        ],
        note: 'Python 3.11以降とターミナルが必要です。料金はFree $0、Solo 月$12、Pro 月$29、Teamは1席月$15（3席以上）です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'ローカルモデルでの自前運用',
        content: [
          '**自前運用はドキュメントの内容で、当サイトでは検証していません。**',
        ],
        items: [
          '**クイックスタート。** `curl -sSL https://raw.githubusercontent.com/remembra-ai/remembra/main/quickstart.sh | bash`でRemembra、Qdrant、Ollamaが起動します。',
          '**エージェント接続。** remembra-installに--url http://localhost:8787を付けて自分のサーバーを使います。',
          '**埋め込み。** Ollamaのnomic-embed-textを使い、APIキーは不要です。',
          '**抽出。** 事実とエンティティの自動抽出は、OpenAIキーを設定するか、Ollamaを選んでチャットモデルを取得するまで無効です。',
          '**標準構成。** 通常のComposeは認証が有効で、埋め込みの初期値はOpenAIです。ローカルにするには変更します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ホスト型では引き継ぎと記憶が開発元のサーバーに保存されます。** 自前サーバーならそこに送られますが、コーディングエージェントは引き続き自身のモデル事業者と通信します。',
          'DolphyTechの[プライバシーポリシー](https://remembra.dev/privacy)は、保存内容をモデル学習に使わず、引き継ぎは自動で期限切れにならないとしています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは開発元の説明です。クイックスタートは認証とレート制限が無効で、ドキュメントはネットワークに公開しないよう求めています。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '向いている人、向かない人',
        items: [
          '**向く：** 利用上限に当たってエージェントを切り替える開発者。',
          '**向く：** Dockerを運用し、引き継ぎを自社に置きたいチーム。',
          '**向かない：** コミット文やファイル名を社外に出せない業務（自前運用を除く）。',
          '**向かない：** 内蔵の記憶で足りる単一エージェント利用者。',
          '**注意：** Claude Desktopの自動検出はmacOSのみです。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'ツール',
          '対応環境',
          'ライセンス',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[Claude-Mem](/ja/power-local-llm/claude-mem-review)',
            '対応環境': 'Mac・Windows・Linux',
            'ライセンス': 'Apache-2.0',
            '選ぶ場面': '1台に記憶を置きたい',
          },
          {
            'ツール': '[LongMemory](/ja/power-local-llm/longmemory-review)',
            '対応環境': 'Mac・Windows・Linux',
            'ライセンス': 'Apache-2.0',
            '選ぶ場面': '自前の記憶保存庫が欲しい',
          },
          {
            'ツール': '[Cognee](/ja/power-local-llm/cognee-review)',
            '対応環境': 'セルフホスト',
            'ライセンス': 'Apache-2.0',
            '選ぶ場面': '知識グラフが必要',
          },
        ],
        note: 'ライセンスと対応環境は各プロジェクトで確認してください。実機比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Remembraは無料ですか？',
            a: '引き継ぎ、要約、受信箱、履歴、検索は、公正利用の範囲で全プラン無料です。自前運用にライセンス料はかかりません。',
          },
          {
            q: '引き継ぎにコードは含まれますか？',
            a: 'ポリシーによると、ファイル名とコミット文は送られ、会話記録は送られません。失敗したコマンドは出力の最終行が含まれます。',
          },
          {
            q: '開発元は？',
            a: 'ポリシーと規約によると、コネチカット州ミドルタウンに所在するDolphyTechです。',
          },
          {
            q: 'ベンチマークはありますか？',
            a: '有効なものはありません。READMEは以前の部分実行に採点の不具合があり、再実行していないと記しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Remembra Relayは具体的な課題に、自分で動かせるMITライセンスのサーバーで応えます。まず保存先を決め、コミットやファイル情報を手元に残す必要があれば自前運用を選んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[リポジトリとREADME](https://github.com/remembra-ai/remembra)（2026年12月25日確認）。',
          '[PyPI](https://pypi.org/project/remembra/)：2026年11月11日の0.17.8。',
          '[リレーガイド](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md)と[Dockerガイド](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md)。',
          '[プライバシーポリシー](https://remembra.dev/privacy)と[利用規約](https://remembra.dev/terms)。',
          '[料金](https://remembra.dev/pricing)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Claude-Mem](/ja/power-local-llm/claude-mem-review) — 手元に保存するエージェント記憶。',
          '[LongMemory](/ja/power-local-llm/longmemory-review) — 自前運用の長期記憶。',
          '[Cognee](/ja/power-local-llm/cognee-review) — 知識グラフの記憶エンジン。',
          '[Local AI Directory](/ja/directory) — ほかのローカルAIアプリ。',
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
    title: 'Remembra Relay 评测：交接数据会发往哪里',
    seoTitle: 'Remembra Relay 评测：交接数据会发往哪里',
    intro: 'DolphyTech 的 Remembra Relay 在编码代理会话结束时保存一份交接记录，让下一个代理接着做。最新软件包是 [2026 年 11 月 11 日的 0.17.8](https://pypi.org/project/remembra/)，代码仓库在 2026 年 12 月 25 日仍有合并。本文依据当天查阅的仓库、文档和官网撰写，PromptQuorum 未安装或测试过它。',
    metaDescription: 'Remembra Relay 在不同编码代理之间交接工作。默认情况下交接数据会发送到美国云端，也可以用 Ollama 自行部署。本文说明发送内容、价格与可替代方案。',
    twitterDescription: 'Remembra Relay 评测：不指定自己的服务器时，交接数据会发送到美国云端。',
    audience: '使用多个编码代理、想了解交接内容、存储位置和自托管方法的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Remembra 评测',
    targetKeywords: [
      'remembra 评测',
      'remembra relay',
      'remembra 自托管',
      'remembra mcp',
      'remembra ollama',
      'claude code codex 交接',
    ],
    current_models_mentioned: [
      'nomic-embed-text',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Remembra Relay 记录编码代理停在何处，并向另一个工具、另一台机器上的下一个代理说明。** **首次安装默认连接开发方位于美国的云端，使用自己的服务器需要你主动选择。**',
    quickAnswerTop: {
      zh: {
        question: 'Remembra 能完全在自己的电脑上运行吗？',
        answer: '可以。[自托管指南](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md)给出了带 Qdrant 和 Ollama 嵌入模型、无需 API 密钥的 Docker 快速启动方式，该方式默认关闭身份验证。',
        bullets: [
          '代码采用 MIT 许可证。',
          '通过会话钩子和 MCP 服务器工作。',
          '云端套餐设有免费档。',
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
        label: 'Remembra Relay 是什么？',
        anchor: 'what-is-remembra-relay',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用本地模型自行部署',
        anchor: 'how-it-works',
      },
      {
        label: '数据去向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合与不适合的人',
        anchor: 'who-should-use',
      },
      {
        label: '同类与替代',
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
            text: 'Remembra Relay 是一项记忆服务，把一个 AI 编码代理的工作摘要交给下一个。',
          },
          {
            type: 'plain-terms',
            text: '会话结束时记下分支、提交、改动文件和失败测试，下一个代理会先读这份记录。',
          },
        ],
        items: [
          '默认：未指定自己的服务器地址时，数据发往 api.remembra.dev。',
          '地区：政策称托管在美国，尚无欧盟数据区域。',
          '自托管：MIT 许可下免费，快速启动方式未开启身份验证。',
          '依据：README 称尚未发布有效的基准测试结果。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日的仓库、文档与官网。PromptQuorum 未安装或测试过 Remembra。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        content: '**运行安装程序前，先决定交接数据存放在哪里。**',
        items: [
          '[Relay 指南](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md)说明，首次安装若不带 --url，会使用开发方服务器。',
          '[隐私政策](https://remembra.dev/privacy)列出交接会发送的内容：分支、提交 ID 和说明、改动文件名、推送状态、远程地址、文件夹路径和主机名；使用 Claude Code 和 Codex 时还包括命令、测试结果和待办事项。',
          '政策称密钥类信息会在本机按规则脱敏，会话记录不会上传。',
          '政策写明目前尚无针对欧洲经济区、英国或瑞士数据传输的标准合同条款，当地企业应先行核实。',
          '安装程序把钩子写入各代理的设置并在其中保存密钥，会显示差异并保留备份。',
        ],
      },
      overview: {
        id: 'what-is-remembra-relay',
        title: 'Remembra Relay 是什么？',
        content: [
          '**它是编码代理的交接与记忆层：一个结束会话，下一个收到简短说明。** 使用钩子时，内容来自 git 数据，对 Claude Code 和 Codex 还来自本地会话记录。',
          'README 称 Claude Code、Codex、Gemini CLI、Qwen Code 和 Kimi Code 的钩子已验证，Cursor 的未验证，其他代理可使用 MCP 工具。多代理协作的 crew 模式需要支持它的服务器。底层是带 Python 和 TypeScript SDK 的记忆 API。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可以使用托管服务，也可以自己运行服务器。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': '云端客户端',
            '获取方法': '[pipx install remembra[mcp]](https://pypi.org/project/remembra/) 后运行 remembra-install',
          },
          {
            '方式': '自托管',
            '获取方法': '用 Docker 运行 [quickstart.sh](https://github.com/remembra-ai/remembra/blob/main/quickstart.sh)',
          },
          {
            '方式': '官网',
            '获取方法': '[remembra.dev](https://remembra.dev)',
          },
          {
            '方式': '价格',
            '获取方法': '[套餐](https://remembra.dev/pricing)',
          },
          {
            '方式': '隐私政策',
            '获取方法': '[隐私政策](https://remembra.dev/privacy)',
          },
          {
            '方式': '服务条款',
            '获取方法': '[条款](https://remembra.dev/terms)',
          },
          {
            '方式': '源代码',
            '获取方法': '[GitHub](https://github.com/remembra-ai/remembra)',
          },
        ],
        note: '需要 Python 3.11 及以上和终端。套餐：Free $0，Solo 每月 $12，Pro 每月 $29，Team 每席每月 $15（三席起）。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '使用本地模型自行部署',
        content: [
          '**自托管方式来自文档，本站未做测试。**',
        ],
        items: [
          '**快速启动。** `curl -sSL https://raw.githubusercontent.com/remembra-ai/remembra/main/quickstart.sh | bash` 会启动 Remembra、Qdrant 和 Ollama。',
          '**连接代理。** 运行 remembra-install 时加 --url http://localhost:8787，让工具使用你的服务器。',
          '**嵌入模型。** 使用 Ollama 中的 nomic-embed-text，无需 API 密钥。',
          '**抽取。** 事实与实体抽取默认关闭，需设置 OpenAI 密钥，或选择 Ollama 并拉取聊天模型。',
          '**标准部署。** 主 Compose 文件开启身份验证，嵌入默认用 OpenAI，想全程本地需修改。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据去向与隐私',
        content: [
          '**使用托管服务时，交接数据和记忆保存在开发方服务器上。** 自建服务器时则发往你的服务器；编码代理仍与自己的模型服务商通信。',
          'DolphyTech 的[隐私政策](https://remembra.dev/privacy)称存储内容不用于训练模型，交接记录不会自动过期。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发方声明。快速启动方式未开启身份验证和限流，文档要求不要暴露到网络。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '适合与不适合的人',
        items: [
          '**适合：** 常遇到用量上限、需要换代理的开发者。',
          '**适合：** 愿意运行 Docker、把交接数据留在自己服务器的团队。',
          '**不适合：** 提交说明或文件名不得出内网的工作，除非自托管。',
          '**不适合：** 只用一个代理且内置记忆已够用的人。',
          '**注意：** Claude Desktop 仅在 macOS 上能被自动识别。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代',
        columns: [
          '工具',
          '平台',
          '许可证',
          '适用场景',
        ],
        rows: [
          {
            '工具': '[Claude-Mem](/zh/power-local-llm/claude-mem-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'Apache-2.0',
            '适用场景': '记忆存在单机上',
          },
          {
            '工具': '[LongMemory](/zh/power-local-llm/longmemory-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'Apache-2.0',
            '适用场景': '需要自托管记忆库',
          },
          {
            '工具': '[Cognee](/zh/power-local-llm/cognee-review)',
            '平台': '自托管',
            '许可证': 'Apache-2.0',
            '适用场景': '需要知识图谱',
          },
        ],
        note: '许可和平台请以各项目页面为准；未做实机对比。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Remembra 免费吗？',
            a: '交接、摘要、收件箱、历史和搜索在各套餐的合理使用范围内免费；自托管无需许可费用。',
          },
          {
            q: '交接记录包含代码吗？',
            a: '政策称发送文件名和提交说明，不发送会话记录；失败命令会带上输出的最后一行。',
          },
          {
            q: '开发方是谁？',
            a: '根据隐私政策和条款，是位于康涅狄格州米德尔敦的 DolphyTech。',
          },
          {
            q: '有基准测试吗？',
            a: '没有有效结果：README 称此前的部分测试存在评分错误，尚未重做。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Remembra Relay 用可自行运行的 MIT 服务器解决一个实际问题。先决定数据存放位置，如果提交和文件信息必须留在自己手里，请自托管。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[代码仓库与 README](https://github.com/remembra-ai/remembra)，2026 年 12 月 25 日查阅。',
          '[PyPI](https://pypi.org/project/remembra/)：2026 年 11 月 11 日的 0.17.8。',
          '[Relay 指南](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md)与 [Docker 指南](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md)。',
          '[隐私政策](https://remembra.dev/privacy)与[服务条款](https://remembra.dev/terms)。',
          '[价格](https://remembra.dev/pricing)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Claude-Mem](/zh/power-local-llm/claude-mem-review) — 记忆存在本机的代理记忆工具。',
          '[LongMemory](/zh/power-local-llm/longmemory-review) — 自托管长期记忆。',
          '[Cognee](/zh/power-local-llm/cognee-review) — 知识图谱记忆引擎。',
          '[Local AI Directory](/zh/directory) — 更多本地 AI 应用。',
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
    title: 'مراجعة Remembra Relay: ما الذي يذهب إلى السحابة',
    seoTitle: 'مراجعة Remembra Relay: ماذا يذهب من التسليم إلى السحابة',
    intro: 'يحفظ Remembra Relay من DolphyTech مذكرة تسليم عند انتهاء جلسة وكيل برمجي ليواصل الوكيل التالي. أحدث حزمة هي [0.17.8 بتاريخ 11 نوفمبر 2026](https://pypi.org/project/remembra/)، ودُمجت تغييرات في المستودع في 25 ديسمبر 2026. تستند المراجعة إلى المستودع والوثائق والموقع كما اطلعنا عليها في 25 ديسمبر 2026، ولم تثبّته PromptQuorum أو تختبره.',
    metaDescription: 'ينقل Remembra Relay العمل بين وكلاء البرمجة. افتراضيًا تذهب مذكرات التسليم إلى سحابة في الولايات المتحدة، ويمكن استضافته ذاتيًا مع Ollama.',
    twitterDescription: 'مراجعة Remembra Relay: تذهب مذكرات التسليم إلى سحابة أمريكية ما لم تحدد خادمك.',
    audience: 'المطورون الذين يستخدمون عدة وكلاء ويريدون معرفة محتوى التسليم ومكان تخزينه وكيفية استضافته ذاتيًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Remembra',
    targetKeywords: [
      'مراجعة remembra',
      'remembra relay',
      'remembra استضافة ذاتية',
      'remembra mcp',
      'remembra ollama',
      'تسليم claude code codex',
    ],
    current_models_mentioned: [
      'nomic-embed-text',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يسجّل Remembra Relay أين توقف وكيل البرمجة ويُطلع التالي، عبر أدوات وأجهزة مختلفة.** **التثبيت الأول يشير إلى سحابة المطوّر في الولايات المتحدة، واستخدام خادمك خيار عليك اتخاذه.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن تشغيل Remembra بالكامل على جهازك؟',
        answer: 'نعم، يصف [دليل الاستضافة الذاتية](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md) بدءًا سريعًا عبر Docker مع Qdrant ونموذج تضمين من Ollama دون مفاتيح API، مع تعطيل المصادقة فيه.',
        bullets: [
          'الشيفرة بترخيص MIT.',
          'يعمل عبر خطافات الجلسة وخادم MCP.',
          'تبدأ الخطط السحابية بخطة مجانية.',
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
        label: 'ما هو Remembra Relay؟',
        anchor: 'what-is-remembra-relay',
      },
      {
        label: 'طريقة الحصول',
        anchor: 'get-it',
      },
      {
        label: 'الاستضافة الذاتية بنماذج محلية',
        anchor: 'how-it-works',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب ولمن لا يناسب',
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
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Remembra Relay خدمة ذاكرة تنقل ملخص العمل من وكيل برمجة ذكي إلى التالي.',
          },
          {
            type: 'plain-terms',
            text: 'عند انتهاء الجلسة يدوّن الفرع والإيداعات والملفات المعدلة والاختبارات الفاشلة، ويقرأها الوكيل التالي أولًا.',
          },
        ],
        items: [
          'الافتراضي: دون عنوان خادم خاص تذهب البيانات إلى api.remembra.dev.',
          'المنطقة: تذكر السياسة استضافة في الولايات المتحدة دون منطقة بيانات أوروبية بعد.',
          'الاستضافة الذاتية: مجانية بترخيص MIT، ودون مصادقة في البدء السريع.',
          'الأدلة: يقول README إنه لم تُنشر نتيجة قياس أداء صالحة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى المستودع والوثائق والموقع بتاريخ 25 ديسمبر 2026. لم تثبّت PromptQuorum خدمة Remembra ولم تختبرها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Remembra Relay',
        content: '**قرّر أين تُخزَّن مذكرات التسليم قبل تشغيل المثبّت.**',
        items: [
          'وفق [دليل relay](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md)، يستخدم التثبيت الأول دون --url خادم المطوّر.',
          'تسرد [سياسة الخصوصية](https://remembra.dev/privacy) ما يرسله التسليم: الفرع ومعرفات الإيداعات ورسائلها وأسماء الملفات المعدلة وحالة الدفع وعنوان المستودع البعيد ومسار المجلد واسم الجهاز، ومع Claude Code وCodex أيضًا الأوامر ونتائج الاختبارات والمهام المفتوحة.',
          'تقول السياسة إن الأسرار تُحجب على جهازك بأنماط، وإن سجلات الجلسات لا تُرفع.',
          'تذكر السياسة أنه لا توجد بعد بنود تعاقدية قياسية لنقل البيانات من المنطقة الاقتصادية الأوروبية أو بريطانيا أو سويسرا، فعلى الشركات هناك التحقق مسبقًا.',
          'يكتب المثبّت خطافات في إعدادات الوكلاء ويحفظ المفتاح فيها، ويعرض الفروق ويحتفظ بنسخ احتياطية.',
        ],
      },
      overview: {
        id: 'what-is-remembra-relay',
        title: 'ما هو Remembra Relay؟',
        content: [
          '**طبقة تسليم وذاكرة لوكلاء البرمجة: يغلق أحدهم الجلسة فيتلقى التالي إيجازًا قصيرًا.** مع الخطافات يُبنى من بيانات git، ومن السجل المحلي في Claude Code وCodex.',
          'يذكر README خطافات مُتحققًا منها لـ Claude Code وCodex وGemini CLI وQwen Code وKimi Code، وغير متحقق منها لـ Cursor، وأدوات MCP لغيرها. وضع crew ينسّق عدة وكلاء ويتطلب خادمًا يشغّله. وتحته واجهة ذاكرة بحزم Python وTypeScript.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول',
        content: [
          '**يمكنك استخدام الخدمة المستضافة أو تشغيل الخادم بنفسك.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'عميل سحابي',
            'طريقة الحصول': '[pipx install remembra[mcp]](https://pypi.org/project/remembra/) ثم remembra-install',
          },
          {
            'الخيار': 'استضافة ذاتية',
            'طريقة الحصول': '[quickstart.sh](https://github.com/remembra-ai/remembra/blob/main/quickstart.sh) مع Docker',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[remembra.dev](https://remembra.dev)',
          },
          {
            'الخيار': 'الأسعار',
            'طريقة الحصول': '[الخطط](https://remembra.dev/pricing)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[السياسة](https://remembra.dev/privacy)',
          },
          {
            'الخيار': 'الشروط',
            'طريقة الحصول': '[الشروط](https://remembra.dev/terms)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/remembra-ai/remembra)',
          },
        ],
        note: 'يتطلب Python 3.11 أو أحدث وطرفية. الخطط: Free بسعر $0، وSolo بـ $12 شهريًا، وPro بـ $29 شهريًا، وTeam بـ $15 للمقعد شهريًا من ثلاثة مقاعد.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'الاستضافة الذاتية بنماذج محلية',
        content: [
          '**الإعداد الذاتي موثّق ولم نختبره هنا.**',
        ],
        items: [
          '**البدء السريع.** يشغّل `curl -sSL https://raw.githubusercontent.com/remembra-ai/remembra/main/quickstart.sh | bash` كلًا من Remembra وQdrant وOllama.',
          '**ربط الوكلاء.** شغّل remembra-install مع ‎--url http://localhost:8787 لاستخدام خادمك.',
          '**التضمين.** يستخدم nomic-embed-text في Ollama دون مفتاح API.',
          '**الاستخراج.** يبقى استخراج الحقائق والكيانات معطّلًا حتى تضيف مفتاح OpenAI أو تختار Ollama وتنزّل نموذج دردشة.',
          '**الإعداد القياسي.** يفعّل ملف Compose الرئيسي المصادقة ويستخدم تضمين OpenAI افتراضيًا، فغيّره للبقاء محليًا.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**مع الخدمة المستضافة تُحفظ مذكرات التسليم والذكريات على خوادم المطوّر.** ومع خادمك تذهب إليه، ويظل وكيلك يتصل بمزود نموذجه.',
          'تقول [سياسة خصوصية](https://remembra.dev/privacy) DolphyTech إن المحتوى المخزن لا يُستخدم لتدريب النماذج، وإن مذكرات التسليم لا تنتهي تلقائيًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر. في البدء السريع المصادقة وتحديد المعدل معطّلان، وتطلب الوثائق عدم كشفه على الشبكة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**يناسب:** المطورين الذين يبلغون حدود الاستخدام فيبدّلون الوكيل.',
          '**يناسب:** الفرق المستعدة لتشغيل Docker وإبقاء التسليم على خادمها.',
          '**لا يناسب:** عملًا يمنع خروج رسائل الإيداع أو أسماء الملفات من الشبكة، إلا بالاستضافة الذاتية.',
          '**لا يناسب:** مستخدم وكيل واحد تكفيه ذاكرته المدمجة.',
          '**ملاحظة:** يُكتشف Claude Desktop على macOS فقط.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'المنصات',
          'الترخيص',
          'اخترها إذا',
        ],
        rows: [
          {
            'الأداة': '[Claude-Mem](/ar/power-local-llm/claude-mem-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الترخيص': 'Apache-2.0',
            'اخترها إذا': 'أردت ذاكرة على جهاز واحد',
          },
          {
            'الأداة': '[LongMemory](/ar/power-local-llm/longmemory-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الترخيص': 'Apache-2.0',
            'اخترها إذا': 'أردت مخزن ذاكرة ذاتيًا',
          },
          {
            'الأداة': '[Cognee](/ar/power-local-llm/cognee-review)',
            'المنصات': 'استضافة ذاتية',
            'الترخيص': 'Apache-2.0',
            'اخترها إذا': 'احتجت مخطط معرفة',
          },
        ],
        note: 'تحقق من الترخيص والمنصات في صفحة كل مشروع؛ لم نجرِ مقارنة عملية.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Remembra مجاني؟',
            a: 'التسليم والإيجازات وصندوق الوارد والسجل والبحث مجانية في كل الخطط ضمن حدود الاستخدام العادل، ولا رسوم ترخيص للاستضافة الذاتية.',
          },
          {
            q: 'هل يحتوي التسليم على شيفرتي؟',
            a: 'تقول السياسة إن أسماء الملفات ورسائل الإيداع تُرسل، لا سجلات الجلسات، ومن الأمر الفاشل آخر سطر من ناتجه.',
          },
          {
            q: 'من يقف خلفه؟',
            a: 'DolphyTech، وعنوانها في ميدلتاون بولاية كونيتيكت وفق السياسة والشروط.',
          },
          {
            q: 'هل يوجد قياس أداء؟',
            a: 'لا توجد نتيجة صالحة: يقول README إن تشغيلًا جزئيًا سابقًا احتوى أخطاء في التقييم ولم يُعَد.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يعالج Remembra Relay مشكلة ملموسة بخادم مرخّص بـ MIT يمكنك تشغيله. قرّر أولًا مكان التخزين، واستضفه ذاتيًا إذا وجب أن تبقى بيانات الإيداعات والملفات لديك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[المستودع وREADME](https://github.com/remembra-ai/remembra)، اطلعنا عليه في 25 ديسمبر 2026.',
          '[PyPI](https://pypi.org/project/remembra/) — 0.17.8 بتاريخ 11 نوفمبر 2026.',
          '[دليل relay](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md) و[دليل Docker](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md).',
          '[سياسة الخصوصية](https://remembra.dev/privacy) و[الشروط](https://remembra.dev/terms).',
          '[الأسعار](https://remembra.dev/pricing).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Claude-Mem](/ar/power-local-llm/claude-mem-review) — ذاكرة لوكلاء البرمجة محفوظة على جهازك.',
          '[LongMemory](/ar/power-local-llm/longmemory-review) — ذاكرة طويلة الأمد ذاتية الاستضافة.',
          '[Cognee](/ar/power-local-llm/cognee-review) — محرك ذاكرة قائم على مخطط معرفة.',
          '[Local AI Directory](/ar/directory) — المزيد من تطبيقات الذكاء الاصطناعي المحلي.',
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
    title: 'Remembra Relay 리뷰: 인계 정보는 어디로 갑니까',
    seoTitle: 'Remembra Relay 리뷰: 인계 정보가 가는 곳',
    intro: 'DolphyTech의 Remembra Relay는 코딩 에이전트 세션이 끝날 때 인계 노트를 저장해 다음 에이전트가 이어가게 합니다. 최신 패키지는 [2026년 11월 11일의 0.17.8](https://pypi.org/project/remembra/)이며 저장소에는 2026년 12월 25일에도 변경이 병합됐습니다. 이 글은 같은 날 확인한 저장소, 문서, 사이트를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Remembra Relay는 코딩 에이전트 사이에서 작업을 넘겨줍니다. 기본 설정에서는 인계 정보가 미국 클라우드로 가며 Ollama를 써서 직접 호스팅할 수 있습니다.',
    twitterDescription: 'Remembra Relay 리뷰: 자체 서버를 지정하지 않으면 인계 정보는 미국 클라우드로 전송됩니다.',
    audience: '여러 코딩 에이전트를 쓰며 인계 내용, 저장 위치, 자체 호스팅 방법을 알고 싶은 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Remembra 리뷰',
    targetKeywords: [
      'remembra 리뷰',
      'remembra relay',
      'remembra 자체 호스팅',
      'remembra mcp',
      'remembra ollama',
      'claude code codex 인계',
    ],
    current_models_mentioned: [
      'nomic-embed-text',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Remembra Relay는 코딩 에이전트가 멈춘 지점을 기록해 다른 도구와 다른 기기의 다음 에이전트에게 알려 줍니다.** **처음 설치하면 미국에 있는 개발사 클라우드를 가리키며, 내 서버를 쓰려면 직접 선택해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Remembra를 내 컴퓨터에서만 운영할 수 있습니까?',
        answer: '가능합니다. [자체 호스팅 안내](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md)는 Qdrant와 Ollama 임베딩 모델을 쓰는 API 키 없는 Docker 빠른 시작을 설명합니다. 이 방식은 인증이 꺼져 있습니다.',
        bullets: [
          '코드는 MIT 라이선스입니다.',
          '세션 훅과 MCP 서버로 작동합니다.',
          '클라우드 요금제에는 무료 등급이 있습니다.',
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
        label: 'Remembra Relay란 무엇입니까?',
        anchor: 'what-is-remembra-relay',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '로컬 모델로 직접 호스팅',
        anchor: 'how-it-works',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사람과 그렇지 않은 사람',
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
            text: 'Remembra Relay는 한 AI 코딩 에이전트의 작업 요약을 다음 에이전트에게 전달하는 메모리 서비스입니다.',
          },
          {
            type: 'plain-terms',
            text: '세션이 끝나면 브랜치, 커밋, 변경 파일, 실패한 테스트를 적어 두고 다음 에이전트가 먼저 읽습니다.',
          },
        ],
        items: [
          '기본값: 자체 서버 주소가 없으면 데이터는 api.remembra.dev로 갑니다.',
          '지역: 정책은 미국 호스팅이며 EU 데이터 리전은 아직 없다고 밝힙니다.',
          '자체 호스팅: MIT로 무료이며 빠른 시작은 인증이 꺼져 있습니다.',
          '근거: README는 유효한 벤치마크 결과가 아직 없다고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 기준 저장소, 문서, 사이트를 바탕으로 합니다. PromptQuorum은 Remembra를 설치하거나 시험하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        content: '**설치 프로그램을 실행하기 전에 인계 정보를 어디에 저장할지 정하십시오.**',
        items: [
          '[relay 안내](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md)에 따르면 --url 없이 처음 설치하면 개발사 서버를 사용합니다.',
          '[개인정보 처리방침](https://remembra.dev/privacy)은 전송 항목을 나열합니다. 브랜치, 커밋 ID와 메시지, 변경된 파일 이름, 푸시 상태, 원격 주소, 폴더 경로, 호스트 이름이며 Claude Code와 Codex에서는 명령, 테스트 결과, 남은 할 일도 포함됩니다.',
          '정책에 따르면 비밀 값은 내 기기에서 패턴으로 가리고 세션 기록은 올리지 않습니다.',
          '정책은 EEA, 영국, 스위스에서의 이전에 대한 표준계약조항이 아직 없다고 밝힙니다. 해당 지역 기업은 먼저 확인해야 합니다.',
          '설치 프로그램은 에이전트 설정에 훅을 쓰고 그 파일에 키를 저장하며, 차이를 보여 주고 백업을 남깁니다.',
        ],
      },
      overview: {
        id: 'what-is-remembra-relay',
        title: 'Remembra Relay란 무엇입니까?',
        content: [
          '**코딩 에이전트를 위한 인계·메모리 계층입니다. 하나가 세션을 닫으면 다음 에이전트가 짧은 브리핑을 받습니다.** 훅을 쓰면 git 정보와, Claude Code·Codex의 경우 로컬 기록으로 만듭니다.',
          'README는 Claude Code, Codex, Gemini CLI, Qwen Code, Kimi Code의 훅을 검증됨으로, Cursor는 미검증으로 표시하고 그 밖의 에이전트에는 MCP 도구를 제공합니다. 여러 에이전트를 조율하는 crew 모드는 이를 지원하는 서버가 필요합니다. 바탕에는 Python·TypeScript SDK를 갖춘 메모리 API가 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**호스팅 서비스를 쓰거나 서버를 직접 운영합니다.**',
        ],
        columns: [
          '방법',
          '받는 법',
        ],
        rows: [
          {
            '방법': '클라우드 클라이언트',
            '받는 법': '[pipx install remembra[mcp]](https://pypi.org/project/remembra/) 후 remembra-install',
          },
          {
            '방법': '자체 호스팅',
            '받는 법': 'Docker로 [quickstart.sh](https://github.com/remembra-ai/remembra/blob/main/quickstart.sh)',
          },
          {
            '방법': '웹사이트',
            '받는 법': '[remembra.dev](https://remembra.dev)',
          },
          {
            '방법': '요금',
            '받는 법': '[요금제](https://remembra.dev/pricing)',
          },
          {
            '방법': '개인정보',
            '받는 법': '[처리방침](https://remembra.dev/privacy)',
          },
          {
            '방법': '약관',
            '받는 법': '[이용약관](https://remembra.dev/terms)',
          },
          {
            '방법': '소스 코드',
            '받는 법': '[GitHub](https://github.com/remembra-ai/remembra)',
          },
        ],
        note: 'Python 3.11 이상과 터미널이 필요합니다. 요금제는 Free $0, Solo 월 $12, Pro 월 $29, Team 좌석당 월 $15(3석 이상)입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '로컬 모델로 직접 호스팅',
        content: [
          '**자체 구축은 문서에 적힌 내용이며 여기서 시험하지 않았습니다.**',
        ],
        items: [
          '**빠른 시작.** `curl -sSL https://raw.githubusercontent.com/remembra-ai/remembra/main/quickstart.sh | bash`가 Remembra, Qdrant, Ollama를 실행합니다.',
          '**에이전트 연결.** remembra-install에 --url http://localhost:8787을 붙여 내 서버를 쓰게 합니다.',
          '**임베딩.** Ollama의 nomic-embed-text를 써서 API 키가 필요 없습니다.',
          '**추출.** 사실·개체 자동 추출은 OpenAI 키를 넣거나 Ollama를 선택해 채팅 모델을 받을 때까지 꺼져 있습니다.',
          '**표준 구성.** 기본 Compose 파일은 인증을 켜고 임베딩 기본값이 OpenAI이므로 로컬로 쓰려면 바꿔야 합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**호스팅 서비스에서는 인계 정보와 기억이 개발사 서버에 저장됩니다.** 자체 서버를 쓰면 그곳으로 가며, 코딩 에이전트는 여전히 자체 모델 업체와 통신합니다.',
          'DolphyTech의 [개인정보 처리방침](https://remembra.dev/privacy)은 저장 내용을 모델 학습에 쓰지 않으며 인계 노트는 저절로 만료되지 않는다고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발사의 설명입니다. 빠른 시작 서버는 인증과 속도 제한이 꺼져 있으며 문서는 네트워크에 노출하지 말라고 합니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '적합한 사람과 그렇지 않은 사람',
        items: [
          '**적합:** 사용 한도에 걸려 에이전트를 바꾸는 개발자.',
          '**적합:** Docker를 운영하며 인계 정보를 자체 서버에 두려는 팀.',
          '**부적합:** 커밋 메시지나 파일 이름이 내부망을 벗어나면 안 되는 업무(자체 호스팅 제외).',
          '**부적합:** 내장 메모리로 충분한 단일 에이전트 사용자.',
          '**참고:** Claude Desktop 자동 감지는 macOS에서만 됩니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '플랫폼',
          '라이선스',
          '이럴 때 선택',
        ],
        rows: [
          {
            '도구': '[Claude-Mem](/ko/power-local-llm/claude-mem-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '이럴 때 선택': '한 대에 기억을 두고 싶음',
          },
          {
            '도구': '[LongMemory](/ko/power-local-llm/longmemory-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '이럴 때 선택': '자체 기억 저장소가 필요',
          },
          {
            '도구': '[Cognee](/ko/power-local-llm/cognee-review)',
            '플랫폼': '자체 호스팅',
            '라이선스': 'Apache-2.0',
            '이럴 때 선택': '지식 그래프가 필요',
          },
        ],
        note: '라이선스와 플랫폼은 각 프로젝트에서 확인하십시오. 실사용 비교는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Remembra는 무료입니까?',
            a: '인계, 브리핑, 수신함, 이력, 검색은 모든 요금제에서 공정 사용 범위 안에서 무료이며 자체 호스팅에는 라이선스 비용이 없습니다.',
          },
          {
            q: '인계 정보에 내 코드가 들어갑니까?',
            a: '정책에 따르면 파일 이름과 커밋 메시지는 보내고 세션 기록은 보내지 않으며, 실패한 명령은 출력 마지막 줄이 포함됩니다.',
          },
          {
            q: '누가 만듭니까?',
            a: '처리방침과 약관에 따르면 코네티컷주 미들타운에 주소를 둔 DolphyTech입니다.',
          },
          {
            q: '벤치마크가 있습니까?',
            a: '유효한 결과는 없습니다. README는 이전 부분 실행에 채점 오류가 있었고 다시 하지 않았다고 밝힙니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Remembra Relay는 직접 운영할 수 있는 MIT 서버로 구체적인 문제를 다룹니다. 저장 위치를 먼저 정하고, 커밋과 파일 정보가 내게 남아야 한다면 직접 호스팅하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[저장소와 README](https://github.com/remembra-ai/remembra), 2026년 12월 25일 확인.',
          '[PyPI](https://pypi.org/project/remembra/) — 2026년 11월 11일의 0.17.8.',
          '[relay 안내](https://github.com/remembra-ai/remembra/blob/main/docs/guides/relay.md)와 [Docker 안내](https://github.com/remembra-ai/remembra/blob/main/docs/getting-started/docker.md).',
          '[개인정보 처리방침](https://remembra.dev/privacy)과 [약관](https://remembra.dev/terms).',
          '[요금](https://remembra.dev/pricing).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Claude-Mem](/ko/power-local-llm/claude-mem-review) — 내 컴퓨터에 저장하는 에이전트 기억.',
          '[LongMemory](/ko/power-local-llm/longmemory-review) — 자체 호스팅 장기 기억.',
          '[Cognee](/ko/power-local-llm/cognee-review) — 지식 그래프 메모리 엔진.',
          '[Local AI Directory](/ko/directory) — 더 많은 로컬 AI 앱.',
        ],
      },
    },
  },
}
