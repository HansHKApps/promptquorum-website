// Claude-Mem Review: persistent memory for coding agents (Alex Newman)
// Slug: claude-mem-review
// Companion to: longmemory-review, cognee-review, letta-review, screenpipe-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/thedotmack/claude-mem (README, releases, security advisory
// GHSA-w94x-f842-fvjv), docs.claude-mem.ai (installation, configuration, openai-compatible provider, telemetry, auto-update,
// modes), cmem.ai (home, pricing, privacy, terms, about). claude-mem.ai 308-redirects to cmem.ai. Vendor bills in USD only.
// Fact file: docs/name-search-facts/claude-mem.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    originalSource: 'https://cmem.ai/',
    nugget: {
      angle: 'Claude writes the memory by default',
      fact: 'The configuration guide sets claude as the default provider that writes the memory; a local preset without a model ID falls through to Claude.',
      sourceUrl: 'https://docs.claude-mem.ai/configuration',
      readDate: '2026-12-25',
    },
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/claude-mem-review-hero-en.webp',
    title: 'Claude-Mem Review: Claude Writes Its Memory by Default',
    seoTitle: 'Claude-Mem Review: Claude Writes Its Memory by Default',
    intro: 'Claude-Mem is an open-source memory tool by Alex Newman for coding agents such as Claude Code, Codex and Cursor. A second model takes notes while the agent works and hands a short index to the next session. This review is based on the [project repository](https://github.com/thedotmack/claude-mem), its documentation and the [cmem.ai](https://cmem.ai) pages, read on 25 December 2026; PromptQuorum has not installed or tested Claude-Mem.',
    metaDescription: 'Claude-Mem keeps agent memory on your machine, but a Claude model writes it unless you switch. How to use Ollama, plus telemetry, prices and limits.',
    twitterDescription: 'Claude-Mem review: the memory sits on your disk, but the model that writes it is Claude by default. Local setup, telemetry and prices.',
    audience: 'Users of coding agents who want memory between sessions and need to know where their tool activity is sent, what runs locally and what costs money.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude-Mem review',
    targetKeywords: [
      'claude-mem review',
      'claude mem github',
      'claude-mem ollama',
      'claude-mem local model',
      'claude code persistent memory',
      'claude-mem telemetry',
      'claude-mem cloud sync price',
    ],
    current_models_mentioned: ['Claude'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Claude-Mem gives coding agents a memory between sessions and stores it in a SQLite database on your computer.** **The model that writes the notes is Claude by default, so switching to a local model is a setting you make yourself.**',
    quickAnswerTop: {
      en: {
        question: 'Can Claude-Mem run with a local model?',
        answer: 'Yes. The [provider documentation](https://docs.claude-mem.ai/usage/openai-compatible-provider) lists presets for Ollama, LM Studio, vLLM and Rapid-MLX that need no API key. You set the provider and a model ID in the settings file.',
        bullets: [
          'Notes and summaries are stored under `~/.claude-mem` on your machine.',
          'Search by meaning uses a local model that is downloaded on first use.',
          'The local setting changes who writes the notes, not where your coding agent runs.',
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
        label: 'What Is Claude-Mem?',
        anchor: 'what-is-claude-mem',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Use a Local Model',
        anchor: 'local-model',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Price',
        anchor: 'pricing',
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
            text: 'Claude-Mem is an open-source tool that records what your coding agent does and feeds the useful parts into later sessions.',
          },
          {
            type: 'plain-terms',
            text: 'It is a note-taker that sits next to your coding assistant, so you explain your project once instead of every morning.',
          },
        ],
        items: [
          'Current release: version 17.20.5, published on 25 December 2026.',
          'Licence: Apache-2.0, source code on GitHub.',
          'Cost: the engine is free; syncing across devices is a paid option.',
          'Agents: the README names Claude Code, Codex, Cursor, OpenCode and 11 more for automatic capture.',
          'Systems: the documentation covers macOS, Linux and Windows.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the project\'s own repository, documentation and website. PromptQuorum ran no installation and no benchmark.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Claude-Mem',
        content: '**Claude-Mem watches tool calls, so check where they go before the first session.**',
        items: [
          'What the start page does not lead with: the [configuration guide](https://docs.claude-mem.ai/configuration) sets `claude` as the default provider for writing memory, and the README says usage analytics and automatic updates are on by default.',
          'Known limit: Copilot CLI, Goose, Roo Code, Warp, Zed and Amp can search the memory, but their sessions are not recorded.',
          'Be careful: a [security advisory](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv) says versions before 17.19.0 stored and sent secrets in plain text on a default install. Update, and replace any secret that may have been captured.',
          'Alternatives: [LongMemory](/power-local-llm/longmemory-review), [Cognee](/power-local-llm/cognee-review) or [Letta](/power-local-llm/letta-review).',
          'What this page adds: the local-model setup, the default data paths and the prices in one place.',
        ],
        note: 'Sources read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-claude-mem',
        title: 'What Is Claude-Mem?',
        content: [
          '**Claude-Mem is a plugin and local background service that turns an agent\'s tool activity into short, searchable observations.** Hooks pass each tool call to a small worker, a second agent writes the notes, and the next session opens with a compact index. Details are fetched only when the agent asks for them.',
          'A browser page served by the worker, called My Work, shows requests, saved memories and settings. The agent can search the memory through MCP (Model Context Protocol) tools.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**Claude-Mem is installed with one terminal command; it is not a double-click app.**'],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'All systems',
            'How to get it': '`npx claude-mem install`',
          },
          {
            Option: 'Claude Code plugin',
            'How to get it': '`/plugin marketplace add thedotmack/claude-mem`',
          },
          {
            Option: 'Website',
            'How to get it': '[cmem.ai](https://cmem.ai)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[docs.claude-mem.ai](https://docs.claude-mem.ai/installation)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[cmem.ai/privacy](https://cmem.ai/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)',
          },
        ],
        note: 'Needs Node.js 20.19 or a later 20.x release, or 22.12 and newer, plus Bun, which the installer adds if missing. `npm install -g claude-mem` installs only the library, according to the README.',
      },
      localModel: {
        id: 'local-model',
        title: 'Use a Local Model',
        content: [
          '**To have a model on your own computer write the memory, change the provider in `~/.claude-mem/settings.json`.**',
        ],
        numberedItems: [
          'Start your local server, for example Ollama or LM Studio, and load a model.',
          'Set `CLAUDE_MEM_PROVIDER` to `openai-compatible`.',
          'Set `CLAUDE_MEM_OPENAI_COMPAT_PRESET` to `ollama`, `lmstudio`, `vllm` or `rapidmlx`.',
          'Set `CLAUDE_MEM_OPENAI_COMPAT_MODEL` to the model ID your server reports.',
          'Restart the worker and check the memory page for new entries.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Without a model ID, the local provider counts as not configured and requests fall through to Claude, per the [provider documentation](https://docs.claude-mem.ai/usage/openai-compatible-provider). The same page says Claude-Mem assumes a context window of 131,072 tokens; set `CLAUDE_MEM_OBSERVER_CONTEXT_WINDOW` if your model has less.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The database stays on your computer, while the text to be summarised goes to whichever provider you configure.** With the default setting that is a Claude model, and the installation guide says this shares your Claude plan usage.',
          'Usage analytics go to PostHog under a random install ID. The [telemetry page](https://docs.claude-mem.ai/telemetry) lists the fields; `npx claude-mem telemetry disable` or the `DO_NOT_TRACK` variable turns it off.',
          'The tool also checks once a day for the release its owner promotes and installs it. Set `CLAUDE_MEM_AUTO_UPDATE` to `false` to stop that ([auto-update](https://docs.claude-mem.ai/auto-update)).',
          'The local worker listens on `127.0.0.1`. Per the configuration guide, any process that can reach it is trusted unless you set `CLAUDE_MEM_LOCAL_API_TOKEN`, which matters on computers with several users.',
          'Secret redaction is on by default since 17.19.0. It works from patterns, and the advisory says it cannot guarantee that every secret is caught.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The privacy page says memory leaves your device only if you turn on cloud sync. Read it together with the provider and analytics settings above: both are separate paths. PromptQuorum has not inspected network traffic.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Price',
        content: ['**The open-source engine costs nothing; hosted services are billed in US dollars.**'],
        columns: ['Plan', 'Price', 'What it adds'],
        rows: [
          {
            Plan: 'Open source',
            Price: 'Free',
            'What it adds': 'Memory and search on your machine',
          },
          {
            Plan: 'Cloud Sync',
            Price: '$12 per month or $99 per year',
            'What it adds': 'Sync across devices; 30-day trial on the monthly plan',
          },
          {
            Plan: 'Hosted observer',
            Price: 'From $30 per month',
            'What it adds': 'cmem.ai runs the note-writing model',
          },
          {
            Plan: 'TeamBrain',
            Price: '$49 per seat per month',
            'What it adds': 'Shared team memory, two seats minimum',
          },
        ],
        note: 'Prices from [cmem.ai/pricing](https://cmem.ai/pricing), read on 25 December 2026; tax may be added at checkout. Model usage with your own provider is a separate cost. The README also says that CMEM is a crypto token created by a third party and officially embraced by the creator of Claude-Mem; the software and the token are different things.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['Tool', 'Licence', 'Key difference'],
        rows: [
          {
            Tool: '[LongMemory](/power-local-llm/longmemory-review)',
            Licence: 'Apache-2.0',
            'Key difference': 'Self-hosted memory store for several AI tools',
          },
          {
            Tool: '[Cognee](/power-local-llm/cognee-review)',
            Licence: 'Apache-2.0',
            'Key difference': 'Builds a knowledge graph; Docker self-hosting',
          },
          {
            Tool: '[Letta](/power-local-llm/letta-review)',
            Licence: 'Apache 2.0',
            'Key difference': 'Framework for agents with long-term memory',
          },
          {
            Tool: '[Screenpipe](/power-local-llm/screenpipe-review)',
            Licence: 'Source-available',
            'Key difference': 'Records screen and audio rather than agent tool calls',
          },
        ],
        note: 'Claude-Mem fits when the memory should follow coding agents. Pick one of the others when you are building your own agent or want to search what was on screen.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Claude-Mem write its notes in another language?',
            a: 'Yes. A mode such as `code--de` or `code--pt-br` makes observations and summaries appear in that language; the [modes page](https://docs.claude-mem.ai/modes) lists the codes. Restart the agent after changing it.',
          },
          {
            q: 'Does a cloud account have to be created?',
            a: 'No. The pricing page says the engine works without Cloud Sync. The installer may ask for a work email for product updates, which you can skip by pressing Enter.',
          },
          {
            q: 'How can text be kept out of automatic capture?',
            a: 'Wrap it in `<private>` tags; the README says such blocks are removed before storage, search and Cloud Sync. Explicit saves on the local worker keep the text as sent.',
          },
          {
            q: 'How is it removed?',
            a: '`npx claude-mem uninstall` removes the launcher; the installation guide says shell settings are left for you to edit.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Claude-Mem suits people who use coding agents every day and are tired of repeating project context. It is open source, keeps its database on your machine and accepts local model servers. The catch is the starting configuration: a cloud Claude model writes the notes, analytics and self-updates are on, and the project releases very often. Change those settings first if your code is confidential.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Claude-Mem repository and README](https://github.com/thedotmack/claude-mem) — features, install, licence.',
          '[Configuration](https://docs.claude-mem.ai/configuration) and [OpenAI-compatible provider](https://docs.claude-mem.ai/usage/openai-compatible-provider) — defaults and local setup.',
          '[Telemetry](https://docs.claude-mem.ai/telemetry) and [auto-update](https://docs.claude-mem.ai/auto-update).',
          '[Security advisory GHSA-w94x-f842-fvjv](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv), published 24 December 2026.',
          '[cmem.ai pricing](https://cmem.ai/pricing), [privacy](https://cmem.ai/privacy) and [terms](https://cmem.ai/terms).',
          '[GitHub releases](https://github.com/thedotmack/claude-mem/releases) — version 17.20.5, 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Screenpipe Review](/power-local-llm/screenpipe-review)',
          '[Ollama Review](/power-local-llm/ollama-review)',
          '[LM Studio Review](/power-local-llm/lm-studio-review)',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Claude-Mem Review: Claude Writes Its Memory by Default',
      description: 'Claude-Mem keeps agent memory on your machine, but a Claude model writes it unless you switch. How to use Ollama, plus telemetry, prices and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/claude-mem-review',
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
        audienceType: 'Users of AI coding agents',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Claude-Mem',
          operatingSystem: 'macOS, Linux, Windows',
          applicationCategory: 'DeveloperApplication',
          softwareVersion: '17.20.5',
          license: 'https://www.apache.org/licenses/LICENSE-2.0',
          url: 'https://cmem.ai/',
        },
        {
          '@type': 'Thing',
          name: 'AI agent memory',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/claude-mem-review',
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
          name: 'Claude-Mem Review',
          item: 'https://www.promptquorum.com/power-local-llm/claude-mem-review',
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
    heroImage: '/images/claude-mem-review-hero-de.webp',
    title: 'Claude-Mem im Test: Standardmäßig schreibt Claude mit',
    seoTitle: 'Claude-Mem Test: Claude schreibt das Gedächtnis mit',
    intro: 'Claude-Mem ist ein quelloffenes Gedächtnis-Werkzeug von Alex Newman für Coding-Agenten wie Claude Code, Codex und Cursor. Ein zweites Modell macht Notizen, während der Agent arbeitet, und gibt der nächsten Sitzung ein kurzes Verzeichnis mit. Grundlage dieser Rezension sind das [Projekt-Repository](https://github.com/thedotmack/claude-mem), die Dokumentation und die Seiten auf [cmem.ai](https://cmem.ai), gelesen am 25. Dezember 2026; PromptQuorum hat Claude-Mem weder installiert noch getestet.',
    metaDescription: 'Claude-Mem speichert das Agenten-Gedächtnis lokal, doch ohne Umstellung schreibt ein Claude-Modell mit. Ollama einrichten, Telemetrie, Preise, Grenzen.',
    twitterDescription: 'Claude-Mem im Test: Das Gedächtnis liegt auf Ihrer Festplatte, geschrieben wird es standardmäßig von Claude. Lokale Einrichtung, Telemetrie, Preise.',
    audience: 'Nutzer von Coding-Agenten, die ein Gedächtnis über Sitzungen hinweg wollen und wissen müssen, wohin ihre Werkzeugaktivität geht, was lokal läuft und was Geld kostet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude-Mem Test',
    targetKeywords: [
      'claude-mem test',
      'claude mem github deutsch',
      'claude-mem ollama',
      'claude-mem lokales modell',
      'claude code gedächtnis',
      'claude-mem telemetrie',
      'claude-mem preis',
    ],
    current_models_mentioned: ['Claude'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Claude-Mem gibt Coding-Agenten ein Gedächtnis zwischen Sitzungen und speichert es in einer SQLite-Datenbank auf Ihrem Rechner.** **Die Notizen schreibt standardmäßig ein Claude-Modell; auf ein lokales Modell stellen Sie selbst um.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Claude-Mem mit einem lokalen Modell?',
        answer: 'Ja. Die [Anbieter-Dokumentation](https://docs.claude-mem.ai/usage/openai-compatible-provider) nennt Voreinstellungen für Ollama, LM Studio, vLLM und Rapid-MLX ohne API-Schlüssel. Sie tragen Anbieter und Modell-ID in die Einstellungsdatei ein.',
        bullets: [
          'Notizen und Zusammenfassungen liegen unter `~/.claude-mem` auf Ihrem Rechner.',
          'Die Bedeutungssuche nutzt ein lokales Modell, das beim ersten Gebrauch geladen wird.',
          'Die lokale Einstellung ändert, wer die Notizen schreibt, nicht, wo Ihr Coding-Agent läuft.',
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
        label: 'Was ist Claude-Mem?',
        anchor: 'what-is-claude-mem',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Lokales Modell nutzen',
        anchor: 'local-model',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Preis',
        anchor: 'pricing',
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
            text: 'Claude-Mem ist ein quelloffenes Werkzeug, das die Arbeit Ihres Coding-Agenten festhält und das Nützliche in spätere Sitzungen einspeist.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Protokollführer neben Ihrem Programmierassistenten: Sie erklären Ihr Projekt einmal statt jeden Morgen.',
          },
        ],
        items: [
          'Aktuelle Version: 17.20.5, veröffentlicht am 25. Dezember 2026.',
          'Lizenz: Apache-2.0, Quellcode auf GitHub.',
          'Kosten: Der Kern ist kostenlos; die Synchronisation zwischen Geräten kostet extra.',
          'Agenten: Die README nennt Claude Code, Codex, Cursor, OpenCode und 11 weitere mit automatischer Erfassung.',
          'Systeme: Die Dokumentation behandelt macOS, Linux und Windows.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Rezension stützt sich auf Repository, Dokumentation und Website des Projekts. PromptQuorum hat nichts installiert und nichts gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Claude-Mem installieren',
        content: '**Claude-Mem verfolgt Werkzeugaufrufe mit; klären Sie vor der ersten Sitzung, wohin sie gehen.**',
        items: [
          'Was die Startseite nicht nach vorn stellt: Laut [Konfigurationsanleitung](https://docs.claude-mem.ai/configuration) ist `claude` der Standardanbieter für das Gedächtnis, und laut README sind Nutzungsanalyse und automatische Updates ab Werk eingeschaltet.',
          'Bekannte Grenze: Copilot CLI, Goose, Roo Code, Warp, Zed und Amp können im Gedächtnis suchen, ihre Sitzungen werden aber nicht erfasst.',
          'Vorsicht: Laut einem [Sicherheitshinweis](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv) speicherten und versendeten Versionen vor 17.19.0 in der Standardinstallation Geheimnisse im Klartext. Aktualisieren Sie und ersetzen Sie möglicherweise erfasste Zugangsdaten.',
          'Alternativen: [LongMemory](/de/power-local-llm/longmemory-review), [Cognee](/de/power-local-llm/cognee-review) oder [Letta](/de/power-local-llm/letta-review).',
          'Was diese Seite ergänzt: lokale Einrichtung, Standard-Datenwege und Preise an einer Stelle.',
        ],
        note: 'Quellen gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-claude-mem',
        title: 'Was ist Claude-Mem?',
        content: [
          '**Claude-Mem ist ein Plugin mit lokalem Hintergrunddienst, der aus der Werkzeugaktivität eines Agenten kurze, durchsuchbare Beobachtungen macht.** Hooks reichen jeden Aufruf an einen kleinen Worker weiter, ein zweiter Agent schreibt die Notizen, und die nächste Sitzung beginnt mit einem knappen Verzeichnis. Details werden erst auf Anfrage geladen.',
          'Eine vom Worker bereitgestellte Browserseite namens My Work zeigt Aufträge, gespeicherte Erinnerungen und Einstellungen. Über MCP-Werkzeuge (Model Context Protocol) kann der Agent das Gedächtnis durchsuchen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Claude-Mem wird mit einem Befehl im Terminal installiert; eine App zum Doppelklicken ist es nicht.**',
        ],
        columns: ['Weg', 'So geht es'],
        rows: [
          {
            Weg: 'Alle Systeme',
            'So geht es': '`npx claude-mem install`',
          },
          {
            Weg: 'Plugin für Claude Code',
            'So geht es': '`/plugin marketplace add thedotmack/claude-mem`',
          },
          {
            Weg: 'Website',
            'So geht es': '[cmem.ai](https://cmem.ai)',
          },
          {
            Weg: 'Dokumentation',
            'So geht es': '[docs.claude-mem.ai](https://docs.claude-mem.ai/installation)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So geht es': '[cmem.ai/privacy](https://cmem.ai/privacy)',
          },
          {
            Weg: 'Quellcode',
            'So geht es': '[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)',
          },
        ],
        note: 'Benötigt Node.js 20.19 oder neuer aus der 20er-Reihe oder ab 22.12 sowie Bun, das der Installer bei Bedarf ergänzt. `npm install -g claude-mem` installiert laut README nur die Bibliothek.',
      },
      localModel: {
        id: 'local-model',
        title: 'Lokales Modell nutzen',
        content: [
          '**Damit ein Modell auf Ihrem Rechner das Gedächtnis schreibt, ändern Sie den Anbieter in `~/.claude-mem/settings.json`.**',
        ],
        numberedItems: [
          'Lokalen Server starten, etwa Ollama oder LM Studio, und ein Modell laden.',
          '`CLAUDE_MEM_PROVIDER` auf `openai-compatible` setzen.',
          '`CLAUDE_MEM_OPENAI_COMPAT_PRESET` auf `ollama`, `lmstudio`, `vllm` oder `rapidmlx` setzen.',
          '`CLAUDE_MEM_OPENAI_COMPAT_MODEL` auf die Modell-ID Ihres Servers setzen.',
          'Worker neu starten und auf der Gedächtnisseite neue Einträge prüfen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ohne Modell-ID gilt der lokale Anbieter laut [Anbieter-Dokumentation](https://docs.claude-mem.ai/usage/openai-compatible-provider) als nicht eingerichtet, und die Anfragen gehen an Claude. Dieselbe Seite nennt ein angenommenes Kontextfenster von 131.072 Token; hat Ihr Modell weniger, setzen Sie `CLAUDE_MEM_OBSERVER_CONTEXT_WINDOW`.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die Datenbank bleibt auf Ihrem Rechner, der zusammenzufassende Text geht an den eingestellten Anbieter.** In der Voreinstellung ist das ein Claude-Modell; laut Installationsanleitung geht das auf Ihr Claude-Kontingent.',
          'Die Nutzungsanalyse geht unter einer zufälligen Installations-ID an PostHog. Die [Telemetrie-Seite](https://docs.claude-mem.ai/telemetry) listet die Felder; `npx claude-mem telemetry disable` oder die Variable `DO_NOT_TRACK` schalten sie ab.',
          'Außerdem prüft das Werkzeug einmal täglich, welche Version der Inhaber freigegeben hat, und installiert sie. `CLAUDE_MEM_AUTO_UPDATE` auf `false` beendet das ([Auto-Update](https://docs.claude-mem.ai/auto-update)).',
          'Der lokale Worker lauscht auf `127.0.0.1`. Laut Konfigurationsanleitung gilt jeder Prozess, der ihn erreicht, als vertrauenswürdig, solange `CLAUDE_MEM_LOCAL_API_TOKEN` nicht gesetzt ist; das zählt auf Rechnern mit mehreren Benutzern.',
          'Die Schwärzung von Geheimnissen ist seit 17.19.0 ab Werk aktiv. Sie arbeitet mit Mustern und erfasst laut Sicherheitshinweis nicht garantiert alles.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Laut Datenschutzerklärung verlässt das Gedächtnis Ihr Gerät nur, wenn Sie die Cloud-Synchronisation einschalten. Lesen Sie das zusammen mit Anbieter- und Analyse-Einstellung: Beides sind eigene Datenwege. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preis',
        content: ['**Der quelloffene Kern kostet nichts; gehostete Dienste werden in US-Dollar abgerechnet.**'],
        columns: ['Tarif', 'Preis', 'Zusatznutzen'],
        rows: [
          {
            Tarif: 'Open Source',
            Preis: 'Kostenlos',
            Zusatznutzen: 'Gedächtnis und Suche auf Ihrem Rechner',
          },
          {
            Tarif: 'Cloud Sync',
            Preis: '12 $ pro Monat oder 99 $ pro Jahr',
            Zusatznutzen: 'Abgleich zwischen Geräten; 30 Tage Test beim Monatstarif',
          },
          {
            Tarif: 'Gehosteter Beobachter',
            Preis: 'Ab 30 $ pro Monat',
            Zusatznutzen: 'cmem.ai betreibt das Notizmodell',
          },
          {
            Tarif: 'TeamBrain',
            Preis: '49 $ pro Platz und Monat',
            Zusatznutzen: 'Gemeinsames Teamgedächtnis, mindestens zwei Plätze',
          },
        ],
        note: 'Preise von [cmem.ai/pricing](https://cmem.ai/pricing), gelesen am 25. Dezember 2026. Der Anbieter rechnet in US-Dollar ab, die Preise in Deutschland können abweichen. Modellnutzung beim eigenen Anbieter kostet extra. Laut README ist CMEM außerdem ein Krypto-Token eines Dritten, das der Entwickler von Claude-Mem offiziell unterstützt; Software und Token sind verschiedene Dinge.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: ['Werkzeug', 'Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            Werkzeug: '[LongMemory](/de/power-local-llm/longmemory-review)',
            Lizenz: 'Apache-2.0',
            'Wesentlicher Unterschied': 'Selbst gehosteter Speicher für mehrere KI-Werkzeuge',
          },
          {
            Werkzeug: '[Cognee](/de/power-local-llm/cognee-review)',
            Lizenz: 'Apache-2.0',
            'Wesentlicher Unterschied': 'Baut einen Wissensgraphen; Docker-Betrieb',
          },
          {
            Werkzeug: '[Letta](/de/power-local-llm/letta-review)',
            Lizenz: 'Apache 2.0',
            'Wesentlicher Unterschied': 'Framework für Agenten mit Langzeitgedächtnis',
          },
          {
            Werkzeug: '[Screenpipe](/de/power-local-llm/screenpipe-review)',
            Lizenz: 'Quellcode einsehbar',
            'Wesentlicher Unterschied': 'Zeichnet Bildschirm und Ton auf statt Werkzeugaufrufe',
          },
        ],
        note: 'Claude-Mem passt, wenn das Gedächtnis Coding-Agenten begleiten soll. Für eigene Agenten oder die Suche in Bildschirminhalten ist eines der anderen Werkzeuge naheliegender.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann Claude-Mem die Notizen auf Deutsch schreiben?',
            a: 'Ja. Der Modus `code--de` sorgt für deutsche Beobachtungen und Zusammenfassungen; die [Modus-Seite](https://docs.claude-mem.ai/modes) listet alle Codes. Starten Sie den Agenten danach neu.',
          },
          {
            q: 'Braucht man ein Cloud-Konto?',
            a: 'Nein. Laut Preisseite arbeitet der Kern ohne Cloud Sync. Der Installer fragt eventuell nach einer geschäftlichen E-Mail für Produktnews; mit der Eingabetaste überspringen Sie das.',
          },
          {
            q: 'Wie hält man Text aus der automatischen Erfassung heraus?',
            a: 'Setzen Sie ihn in `<private>`-Tags; laut README werden solche Blöcke vor Speicherung, Suche und Cloud Sync entfernt. Ausdrückliches Speichern behält beim lokalen Worker den gesendeten Text.',
          },
          {
            q: 'Wie wird man es wieder los?',
            a: '`npx claude-mem uninstall` entfernt den Starter; Shell-Einstellungen passen Sie laut Installationsanleitung selbst an.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Claude-Mem lohnt sich für alle, die täglich mit Coding-Agenten arbeiten und den Projektkontext nicht ständig wiederholen wollen. Es ist quelloffen, hält die Datenbank auf dem eigenen Rechner und akzeptiert lokale Modellserver. Der Haken ist die Ausgangskonfiguration: Ein Claude-Modell in der Cloud schreibt die Notizen, Analyse und Selbst-Updates sind aktiv, und neue Versionen erscheinen sehr häufig. Bei vertraulichem Code ändern Sie diese Einstellungen zuerst.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Claude-Mem-Repository und README](https://github.com/thedotmack/claude-mem) — Funktionen, Installation, Lizenz.',
          '[Konfiguration](https://docs.claude-mem.ai/configuration) und [OpenAI-kompatibler Anbieter](https://docs.claude-mem.ai/usage/openai-compatible-provider) — Voreinstellungen und lokale Einrichtung.',
          '[Telemetrie](https://docs.claude-mem.ai/telemetry) und [Auto-Update](https://docs.claude-mem.ai/auto-update).',
          '[Sicherheitshinweis GHSA-w94x-f842-fvjv](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv), veröffentlicht am 24. Dezember 2026.',
          '[Preise](https://cmem.ai/pricing), [Datenschutz](https://cmem.ai/privacy) und [Bedingungen](https://cmem.ai/terms) auf cmem.ai.',
          '[GitHub-Releases](https://github.com/thedotmack/claude-mem/releases) — Version 17.20.5, 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Screenpipe im Test](/de/power-local-llm/screenpipe-review)',
          '[Ollama im Test](/de/power-local-llm/ollama-review)',
          '[LM Studio im Test](/de/power-local-llm/lm-studio-review)',
          '[Verzeichnis für lokale KI-Software](/de/directory)',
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
    heroImage: '/images/claude-mem-review-hero-es.webp',
    title: 'Reseña de Claude-Mem: Claude escribe la memoria por defecto',
    seoTitle: 'Claude-Mem: Claude escribe la memoria por defecto',
    intro: 'Claude-Mem es una herramienta de memoria de código abierto creada por Alex Newman para agentes de programación como Claude Code, Codex y Cursor. Un segundo modelo toma notas mientras el agente trabaja y entrega un índice breve a la siguiente sesión. Esta reseña se basa en el [repositorio del proyecto](https://github.com/thedotmack/claude-mem), su documentación y las páginas de [cmem.ai](https://cmem.ai), leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Claude-Mem.',
    metaDescription: 'Claude-Mem guarda la memoria del agente en tu equipo, pero la escribe un modelo Claude si no lo cambias. Uso con Ollama, telemetría, precios y límites.',
    twitterDescription: 'Claude-Mem: la memoria está en tu disco, pero por defecto la escribe Claude. Configuración local, telemetría y precios.',
    audience: 'Personas que usan agentes de programación, quieren memoria entre sesiones y necesitan saber adónde va su actividad, qué se ejecuta en local y qué se paga.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Claude-Mem',
    targetKeywords: [
      'claude-mem reseña',
      'claude mem github',
      'claude-mem ollama',
      'claude-mem modelo local',
      'memoria para claude code',
      'claude-mem telemetría',
      'claude-mem precio',
    ],
    current_models_mentioned: ['Claude'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Claude-Mem da a los agentes de programación memoria entre sesiones y la guarda en una base de datos SQLite en tu equipo.** **Por defecto, las notas las escribe un modelo Claude; pasar a un modelo local es un ajuste que haces tú.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Claude-Mem funcionar con un modelo local?',
        answer: 'Sí. La [documentación de proveedores](https://docs.claude-mem.ai/usage/openai-compatible-provider) incluye ajustes para Ollama, LM Studio, vLLM y Rapid-MLX que no requieren clave API. Indicas el proveedor y el identificador del modelo en el archivo de configuración.',
        bullets: [
          'Las notas y los resúmenes se guardan en `~/.claude-mem`, en tu equipo.',
          'La búsqueda por significado usa un modelo local que se descarga la primera vez.',
          'El ajuste local cambia quién escribe las notas, no dónde se ejecuta tu agente.',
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
        label: '¿Qué es Claude-Mem?',
        anchor: 'what-is-claude-mem',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Usar un modelo local',
        anchor: 'local-model',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Precio',
        anchor: 'pricing',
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
            text: 'Claude-Mem es una herramienta de código abierto que registra lo que hace tu agente de programación y lleva lo útil a las sesiones siguientes.',
          },
          {
            type: 'plain-terms',
            text: 'Es alguien que toma apuntes junto a tu asistente de programación: explicas tu proyecto una vez y no cada mañana.',
          },
        ],
        items: [
          'Versión actual: 17.20.5, publicada el 25 de diciembre de 2026.',
          'Licencia: Apache-2.0, con el código en GitHub.',
          'Coste: el motor es gratuito; sincronizar entre dispositivos se paga.',
          'Agentes: el README cita Claude Code, Codex, Cursor, OpenCode y 11 más con captura automática.',
          'Sistemas: la documentación cubre macOS, Linux y Windows.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La reseña se apoya en el repositorio, la documentación y la web del proyecto. PromptQuorum no lo ha instalado ni ha hecho mediciones.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Claude-Mem',
        content: '**Claude-Mem observa las llamadas a herramientas: comprueba adónde van antes de la primera sesión.**',
        items: [
          'Lo que la portada no pone en primer plano: la [guía de configuración](https://docs.claude-mem.ai/configuration) fija `claude` como proveedor predeterminado de la memoria, y según el README la analítica de uso y las actualizaciones automáticas vienen activadas.',
          'Límite conocido: Copilot CLI, Goose, Roo Code, Warp, Zed y Amp pueden buscar en la memoria, pero sus sesiones no se registran.',
          'Cuidado: un [aviso de seguridad](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv) indica que las versiones anteriores a 17.19.0 guardaban y enviaban secretos en texto plano en una instalación por defecto. Actualiza y sustituye cualquier credencial que pudiera haberse capturado.',
          'Alternativas: [LongMemory](/es/power-local-llm/longmemory-review), [Cognee](/es/power-local-llm/cognee-review) o [Letta](/es/power-local-llm/letta-review).',
          'Lo que añade esta página: la configuración local, las rutas de datos por defecto y los precios en un solo lugar.',
        ],
        note: 'Fuentes consultadas el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-claude-mem',
        title: '¿Qué es Claude-Mem?',
        content: [
          '**Claude-Mem es un complemento con un servicio local en segundo plano que convierte la actividad de un agente en observaciones breves y consultables.** Unos hooks pasan cada llamada a un pequeño proceso, un segundo agente redacta las notas y la sesión siguiente empieza con un índice compacto. El detalle solo se carga cuando se pide.',
          'Una página del navegador servida por ese proceso, llamada My Work, muestra peticiones, recuerdos guardados y ajustes. El agente puede buscar en la memoria con herramientas MCP (Model Context Protocol).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: ['**Claude-Mem se instala con un comando en la terminal; no es una aplicación de doble clic.**'],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Todos los sistemas',
            'Cómo obtenerlo': '`npx claude-mem install`',
          },
          {
            'Opción': 'Complemento de Claude Code',
            'Cómo obtenerlo': '`/plugin marketplace add thedotmack/claude-mem`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[cmem.ai](https://cmem.ai)',
          },
          {
            'Opción': 'Documentación',
            'Cómo obtenerlo': '[docs.claude-mem.ai](https://docs.claude-mem.ai/installation)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': '[cmem.ai/privacy](https://cmem.ai/privacy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)',
          },
        ],
        note: 'Requiere Node.js 20.19 o posterior de la rama 20, o 22.12 en adelante, y Bun, que el instalador añade si falta. Según el README, `npm install -g claude-mem` instala solo la biblioteca.',
      },
      localModel: {
        id: 'local-model',
        title: 'Usar un modelo local',
        content: [
          '**Para que un modelo de tu equipo escriba la memoria, cambia el proveedor en `~/.claude-mem/settings.json`.**',
        ],
        numberedItems: [
          'Arranca tu servidor local, por ejemplo Ollama o LM Studio, y carga un modelo.',
          'Pon `CLAUDE_MEM_PROVIDER` en `openai-compatible`.',
          'Pon `CLAUDE_MEM_OPENAI_COMPAT_PRESET` en `ollama`, `lmstudio`, `vllm` o `rapidmlx`.',
          'Escribe en `CLAUDE_MEM_OPENAI_COMPAT_MODEL` el identificador que muestra tu servidor.',
          'Reinicia el proceso y comprueba que aparecen entradas nuevas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sin identificador de modelo, el proveedor local se considera sin configurar y las peticiones acaban en Claude, según la [documentación](https://docs.claude-mem.ai/usage/openai-compatible-provider). La misma página dice que Claude-Mem supone una ventana de contexto de 131.072 tokens; si tu modelo tiene menos, define `CLAUDE_MEM_OBSERVER_CONTEXT_WINDOW`.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La base de datos se queda en tu equipo, mientras que el texto que hay que resumir va al proveedor configurado.** Con el ajuste inicial es un modelo Claude y, según la guía de instalación, eso consume tu plan de Claude.',
          'La analítica de uso llega a PostHog con un identificador de instalación aleatorio. La [página de telemetría](https://docs.claude-mem.ai/telemetry) enumera los campos; `npx claude-mem telemetry disable` o la variable `DO_NOT_TRACK` la desactivan.',
          'Además, la herramienta busca una vez al día la versión que promueve su propietario y la instala. Para evitarlo, pon `CLAUDE_MEM_AUTO_UPDATE` en `false` ([actualización automática](https://docs.claude-mem.ai/auto-update)).',
          'El proceso local escucha en `127.0.0.1`. Según la guía, confía en cualquier programa que llegue a él salvo que definas `CLAUDE_MEM_LOCAL_API_TOKEN`, algo relevante en equipos con varios usuarios.',
          'La ocultación de secretos está activada por defecto desde la 17.19.0. Funciona con patrones y el aviso advierte que no garantiza detectarlos todos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La política de privacidad dice que la memoria solo sale de tu dispositivo si activas la sincronización en la nube. Léela junto con los ajustes de proveedor y de analítica: son rutas distintas. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio',
        content: [
          '**El motor de código abierto no cuesta nada; los servicios alojados se cobran en dólares estadounidenses.**',
        ],
        columns: ['Plan', 'Precio', 'Qué añade'],
        rows: [
          {
            Plan: 'Código abierto',
            Precio: 'Gratis',
            'Qué añade': 'Memoria y búsqueda en tu equipo',
          },
          {
            Plan: 'Cloud Sync',
            Precio: '12 $ al mes o 99 $ al año',
            'Qué añade': 'Sincroniza dispositivos; 30 días de prueba en el mensual',
          },
          {
            Plan: 'Observador alojado',
            Precio: 'Desde 30 $ al mes',
            'Qué añade': 'cmem.ai ejecuta el modelo que toma notas',
          },
          {
            Plan: 'TeamBrain',
            Precio: '49 $ por puesto al mes',
            'Qué añade': 'Memoria de equipo, mínimo dos puestos',
          },
        ],
        note: 'Precios de [cmem.ai/pricing](https://cmem.ai/pricing), consultados el 25 de diciembre de 2026. El proveedor factura en dólares. Los precios en tu país pueden variar según impuestos locales. El uso del modelo con tu propio proveedor se paga aparte. El README indica además que CMEM es un token cripto creado por un tercero y respaldado oficialmente por el creador de Claude-Mem; el programa y el token son cosas distintas.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['Herramienta', 'Licencia', 'Diferencia principal'],
        rows: [
          {
            Herramienta: '[LongMemory](/es/power-local-llm/longmemory-review)',
            Licencia: 'Apache-2.0',
            'Diferencia principal': 'Almacén autoalojado para varias herramientas de IA',
          },
          {
            Herramienta: '[Cognee](/es/power-local-llm/cognee-review)',
            Licencia: 'Apache-2.0',
            'Diferencia principal': 'Crea un grafo de conocimiento; se aloja con Docker',
          },
          {
            Herramienta: '[Letta](/es/power-local-llm/letta-review)',
            Licencia: 'Apache 2.0',
            'Diferencia principal': 'Marco para agentes con memoria a largo plazo',
          },
          {
            Herramienta: '[Screenpipe](/es/power-local-llm/screenpipe-review)',
            Licencia: 'Código visible',
            'Diferencia principal': 'Graba pantalla y audio, no llamadas del agente',
          },
        ],
        note: 'Claude-Mem encaja si la memoria debe acompañar a agentes de programación. Si construyes tu propio agente o quieres buscar en lo que hubo en pantalla, mira las otras.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede Claude-Mem escribir las notas en español?',
            a: 'Sí. El modo `code--es` produce observaciones y resúmenes en español; la [página de modos](https://docs.claude-mem.ai/modes) recoge los códigos. Reinicia el agente tras cambiarlo.',
          },
          {
            q: '¿Hay que crear una cuenta en la nube?',
            a: 'No. La página de precios indica que el motor funciona sin Cloud Sync. El instalador puede pedir un correo de trabajo para novedades; se omite pulsando Intro.',
          },
          {
            q: '¿Cómo evitar que un texto se capture automáticamente?',
            a: 'Ponlo entre etiquetas `<private>`; según el README, esos bloques se eliminan antes de guardar, buscar y sincronizar. Los guardados explícitos en el proceso local conservan el texto enviado.',
          },
          {
            q: '¿Cómo se desinstala?',
            a: '`npx claude-mem uninstall` elimina el lanzador; según la guía, los ajustes de la terminal los editas tú.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Claude-Mem conviene a quien usa agentes de programación a diario y está cansado de repetir el contexto del proyecto. Es de código abierto, guarda la base de datos en tu equipo y admite servidores de modelos locales. La pega es la configuración inicial: las notas las escribe un modelo Claude en la nube, la analítica y la autoactualización están activas y salen versiones con mucha frecuencia. Si tu código es confidencial, cambia eso primero.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README de Claude-Mem](https://github.com/thedotmack/claude-mem) — funciones, instalación y licencia.',
          '[Configuración](https://docs.claude-mem.ai/configuration) y [proveedor compatible con OpenAI](https://docs.claude-mem.ai/usage/openai-compatible-provider) — valores por defecto y uso local.',
          '[Telemetría](https://docs.claude-mem.ai/telemetry) y [actualización automática](https://docs.claude-mem.ai/auto-update).',
          '[Aviso de seguridad GHSA-w94x-f842-fvjv](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv), publicado el 24 de diciembre de 2026.',
          '[Precios](https://cmem.ai/pricing), [privacidad](https://cmem.ai/privacy) y [condiciones](https://cmem.ai/terms) de cmem.ai.',
          '[Versiones en GitHub](https://github.com/thedotmack/claude-mem/releases) — 17.20.5, 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Screenpipe](/es/power-local-llm/screenpipe-review)',
          '[Reseña de Ollama](/es/power-local-llm/ollama-review)',
          '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review)',
          '[Directorio de software de IA local](/es/directory)',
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
    heroImage: '/images/claude-mem-review-hero-fr.webp',
    title: 'Test de Claude-Mem : la mémoire est écrite par Claude',
    seoTitle: 'Claude-Mem : par défaut, Claude écrit la mémoire',
    intro: 'Claude-Mem est un outil de mémoire open source d’Alex Newman pour les agents de code comme Claude Code, Codex et Cursor. Un second modèle prend des notes pendant que l’agent travaille et remet un court index à la session suivante. Ce test s’appuie sur le [dépôt du projet](https://github.com/thedotmack/claude-mem), sa documentation et les pages de [cmem.ai](https://cmem.ai), lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Claude-Mem.',
    metaDescription: 'Claude-Mem garde la mémoire sur votre machine, mais un modèle Claude la rédige sauf réglage contraire. Ollama, télémétrie, prix et limites du projet.',
    twitterDescription: 'Claude-Mem : la mémoire reste sur votre disque, mais Claude la rédige par défaut. Réglage local, télémétrie et prix.',
    audience: 'Les utilisateurs d’agents de code qui veulent une mémoire entre les sessions et doivent savoir où part leur activité, ce qui tourne en local et ce qui se paie.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Claude-Mem',
    targetKeywords: [
      'test claude-mem',
      'claude mem github',
      'claude-mem ollama',
      'claude-mem modèle local',
      'mémoire claude code',
      'claude-mem télémétrie',
      'claude-mem prix',
    ],
    current_models_mentioned: ['Claude'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Claude-Mem donne aux agents de code une mémoire entre les sessions, conservée dans une base SQLite sur votre ordinateur.** **Par défaut, c’est un modèle Claude qui rédige les notes ; passer à un modèle local est un réglage à faire vous-même.**',
    quickAnswerTop: {
      fr: {
        question: 'Claude-Mem fonctionne-t-il avec un modèle local ?',
        answer: 'Oui. La [documentation des fournisseurs](https://docs.claude-mem.ai/usage/openai-compatible-provider) propose des préréglages pour Ollama, LM Studio, vLLM et Rapid-MLX sans clé API. Vous indiquez le fournisseur et l’identifiant du modèle dans le fichier de réglages.',
        bullets: [
          'Les notes et résumés sont rangés dans `~/.claude-mem` sur votre machine.',
          'La recherche par le sens utilise un modèle local téléchargé au premier usage.',
          'Le réglage local change qui rédige les notes, pas l’endroit où tourne votre agent.',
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
        label: 'Qu’est-ce que Claude-Mem ?',
        anchor: 'what-is-claude-mem',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Utiliser un modèle local',
        anchor: 'local-model',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Prix',
        anchor: 'pricing',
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
            text: 'Claude-Mem est un outil open source qui consigne les actions de votre agent de code et réinjecte l’utile dans les sessions suivantes.',
          },
          {
            type: 'plain-terms',
            text: 'Un preneur de notes à côté de votre assistant de programmation : vous expliquez le projet une fois, pas chaque matin.',
          },
        ],
        items: [
          'Version actuelle : 17.20.5, publiée le 25 décembre 2026.',
          'Licence : Apache-2.0, code sur GitHub.',
          'Coût : le moteur est gratuit ; la synchronisation entre appareils est payante.',
          'Agents : le README cite Claude Code, Codex, Cursor, OpenCode et 11 autres avec capture automatique.',
          'Systèmes : la documentation couvre macOS, Linux et Windows.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce test repose sur le dépôt, la documentation et le site du projet. PromptQuorum n’a rien installé ni mesuré.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Claude-Mem',
        content: '**Claude-Mem observe les appels d’outils : vérifiez leur destination avant la première session.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : le [guide de configuration](https://docs.claude-mem.ai/configuration) désigne `claude` comme fournisseur par défaut de la mémoire et, selon le README, la mesure d’usage et les mises à jour automatiques sont activées.',
          'Limite connue : Copilot CLI, Goose, Roo Code, Warp, Zed et Amp peuvent chercher dans la mémoire, mais leurs sessions ne sont pas enregistrées.',
          'Prudence : un [avis de sécurité](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv) indique que les versions antérieures à 17.19.0 stockaient et envoyaient les secrets en clair dans l’installation par défaut. Mettez à jour et remplacez tout identifiant qui a pu être capté.',
          'Alternatives : [LongMemory](/fr/power-local-llm/longmemory-review), [Cognee](/fr/power-local-llm/cognee-review) ou [Letta](/fr/power-local-llm/letta-review).',
          'Ce que cette page apporte : le réglage local, les flux par défaut et les prix au même endroit.',
        ],
        note: 'Sources consultées le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-claude-mem',
        title: 'Qu’est-ce que Claude-Mem ?',
        content: [
          '**Claude-Mem est une extension avec un service local en arrière-plan qui transforme l’activité d’un agent en observations courtes et consultables.** Des hooks transmettent chaque appel à un petit processus, un second agent rédige les notes et la session suivante s’ouvre sur un index compact. Le détail n’est chargé qu’à la demande.',
          'Une page web servie par ce processus, appelée My Work, affiche les demandes, les souvenirs enregistrés et les réglages. L’agent interroge la mémoire avec des outils MCP (Model Context Protocol).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Claude-Mem s’installe avec une commande dans le terminal ; ce n’est pas une application à double-clic.**',
        ],
        columns: ['Voie', 'Comment l’obtenir'],
        rows: [
          {
            Voie: 'Tous les systèmes',
            'Comment l’obtenir': '`npx claude-mem install`',
          },
          {
            Voie: 'Extension Claude Code',
            'Comment l’obtenir': '`/plugin marketplace add thedotmack/claude-mem`',
          },
          {
            Voie: 'Site web',
            'Comment l’obtenir': '[cmem.ai](https://cmem.ai)',
          },
          {
            Voie: 'Documentation',
            'Comment l’obtenir': '[docs.claude-mem.ai](https://docs.claude-mem.ai/installation)',
          },
          {
            Voie: 'Politique de confidentialité',
            'Comment l’obtenir': '[cmem.ai/privacy](https://cmem.ai/privacy)',
          },
          {
            Voie: 'Code source',
            'Comment l’obtenir': '[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)',
          },
        ],
        note: 'Il faut Node.js 20.19 ou plus récent en branche 20, ou 22.12 et au-delà, ainsi que Bun, ajouté par l’installateur au besoin. Selon le README, `npm install -g claude-mem` n’installe que la bibliothèque.',
      },
      localModel: {
        id: 'local-model',
        title: 'Utiliser un modèle local',
        content: [
          '**Pour qu’un modèle de votre ordinateur rédige la mémoire, changez le fournisseur dans `~/.claude-mem/settings.json`.**',
        ],
        numberedItems: [
          'Démarrez votre serveur local, Ollama ou LM Studio par exemple, et chargez un modèle.',
          'Réglez `CLAUDE_MEM_PROVIDER` sur `openai-compatible`.',
          'Réglez `CLAUDE_MEM_OPENAI_COMPAT_PRESET` sur `ollama`, `lmstudio`, `vllm` ou `rapidmlx`.',
          'Indiquez dans `CLAUDE_MEM_OPENAI_COMPAT_MODEL` l’identifiant annoncé par votre serveur.',
          'Redémarrez le processus et vérifiez l’arrivée de nouvelles entrées.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sans identifiant de modèle, le fournisseur local est considéré comme non configuré et les requêtes retombent sur Claude, d’après la [documentation](https://docs.claude-mem.ai/usage/openai-compatible-provider). La même page précise que Claude-Mem suppose une fenêtre de contexte de 131 072 tokens ; si votre modèle en a moins, définissez `CLAUDE_MEM_OBSERVER_CONTEXT_WINDOW`.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La base reste sur votre ordinateur, tandis que le texte à résumer part chez le fournisseur configuré.** Avec le réglage initial, c’est un modèle Claude et, selon le guide d’installation, cela puise dans votre forfait Claude.',
          'La mesure d’usage est envoyée à PostHog avec un identifiant d’installation aléatoire. La [page télémétrie](https://docs.claude-mem.ai/telemetry) détaille les champs ; `npx claude-mem telemetry disable` ou la variable `DO_NOT_TRACK` la coupent.',
          'L’outil recherche aussi chaque jour la version validée par son propriétaire et l’installe. Mettez `CLAUDE_MEM_AUTO_UPDATE` à `false` pour l’empêcher ([mise à jour automatique](https://docs.claude-mem.ai/auto-update)).',
          'Le processus local écoute sur `127.0.0.1`. Selon le guide, il fait confiance à tout programme qui l’atteint tant que `CLAUDE_MEM_LOCAL_API_TOKEN` n’est pas défini, ce qui compte sur un poste partagé.',
          'Le masquage des secrets est actif par défaut depuis la 17.19.0. Il repose sur des motifs et, selon l’avis, ne garantit pas de tout repérer.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La politique de confidentialité indique que la mémoire ne quitte votre appareil que si vous activez la synchronisation cloud. Lisez-la avec les réglages de fournisseur et de mesure : ce sont des flux distincts. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix',
        content: [
          '**Le moteur open source ne coûte rien ; les services hébergés sont facturés en dollars américains.**',
        ],
        columns: ['Offre', 'Prix', 'Ce qu’elle ajoute'],
        rows: [
          {
            Offre: 'Open source',
            Prix: 'Gratuit',
            'Ce qu’elle ajoute': 'Mémoire et recherche sur votre machine',
          },
          {
            Offre: 'Cloud Sync',
            Prix: '12 $ par mois ou 99 $ par an',
            'Ce qu’elle ajoute': 'Synchronisation ; 30 jours d’essai en mensuel',
          },
          {
            Offre: 'Observateur hébergé',
            Prix: 'Dès 30 $ par mois',
            'Ce qu’elle ajoute': 'cmem.ai exécute le modèle qui prend les notes',
          },
          {
            Offre: 'TeamBrain',
            Prix: '49 $ par siège et par mois',
            'Ce qu’elle ajoute': 'Mémoire d’équipe, deux sièges minimum',
          },
        ],
        note: 'Prix relevés sur [cmem.ai/pricing](https://cmem.ai/pricing) le 25 décembre 2026. L’éditeur facture en dollars américains ; les prix en France peuvent varier. L’usage du modèle chez votre fournisseur se paie à part. Le README précise aussi que CMEM est un jeton crypto créé par un tiers et officiellement soutenu par le créateur de Claude-Mem ; le logiciel et le jeton sont deux choses différentes.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Outil', 'Licence', 'Différence principale'],
        rows: [
          {
            Outil: '[LongMemory](/fr/power-local-llm/longmemory-review)',
            Licence: 'Apache-2.0',
            'Différence principale': 'Mémoire auto-hébergée pour plusieurs outils d’IA',
          },
          {
            Outil: '[Cognee](/fr/power-local-llm/cognee-review)',
            Licence: 'Apache-2.0',
            'Différence principale': 'Construit un graphe de connaissances, via Docker',
          },
          {
            Outil: '[Letta](/fr/power-local-llm/letta-review)',
            Licence: 'Apache 2.0',
            'Différence principale': 'Cadre pour agents à mémoire longue',
          },
          {
            Outil: '[Screenpipe](/fr/power-local-llm/screenpipe-review)',
            Licence: 'Code consultable',
            'Différence principale': 'Enregistre écran et audio, pas les appels d’agent',
          },
        ],
        note: 'Claude-Mem convient quand la mémoire doit suivre des agents de code. Pour bâtir votre agent ou rechercher ce qui était à l’écran, voyez les autres.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Claude-Mem peut-il rédiger les notes en français ?',
            a: 'Oui. Le mode `code--fr` produit observations et résumés en français ; la [page des modes](https://docs.claude-mem.ai/modes) liste les codes. Redémarrez l’agent après le changement.',
          },
          {
            q: 'Faut-il créer un compte cloud ?',
            a: 'Non. La page des prix indique que le moteur fonctionne sans Cloud Sync. L’installateur peut demander une adresse professionnelle pour les nouveautés ; la touche Entrée permet de passer.',
          },
          {
            q: 'Comment exclure un texte de la capture automatique ?',
            a: 'Placez-le entre balises `<private>` ; selon le README, ces blocs sont retirés avant stockage, recherche et synchronisation. Un enregistrement explicite sur le processus local conserve le texte envoyé.',
          },
          {
            q: 'Comment le désinstaller ?',
            a: '`npx claude-mem uninstall` retire le lanceur ; d’après le guide, les réglages du terminal restent à modifier par vous.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Claude-Mem intéresse ceux qui utilisent chaque jour des agents de code et en ont assez de répéter le contexte. Il est open source, garde sa base sur votre machine et accepte des serveurs de modèles locaux. Le point faible est la configuration de départ : un modèle Claude dans le cloud rédige les notes, la mesure d’usage et la mise à jour automatique sont actives, et les versions se succèdent très vite. Avec du code confidentiel, réglez cela d’abord.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README de Claude-Mem](https://github.com/thedotmack/claude-mem) — fonctions, installation, licence.',
          '[Configuration](https://docs.claude-mem.ai/configuration) et [fournisseur compatible OpenAI](https://docs.claude-mem.ai/usage/openai-compatible-provider) — valeurs par défaut et réglage local.',
          '[Télémétrie](https://docs.claude-mem.ai/telemetry) et [mise à jour automatique](https://docs.claude-mem.ai/auto-update).',
          '[Avis de sécurité GHSA-w94x-f842-fvjv](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv), publié le 24 décembre 2026.',
          '[Prix](https://cmem.ai/pricing), [confidentialité](https://cmem.ai/privacy) et [conditions](https://cmem.ai/terms) de cmem.ai.',
          '[Versions GitHub](https://github.com/thedotmack/claude-mem/releases) — 17.20.5, 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de Screenpipe](/fr/power-local-llm/screenpipe-review)',
          '[Test d’Ollama](/fr/power-local-llm/ollama-review)',
          '[Test de LM Studio](/fr/power-local-llm/lm-studio-review)',
          '[Annuaire des logiciels d’IA locale](/fr/directory)',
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
    heroImage: '/images/claude-mem-review-hero-ja.webp',
    title: 'Claude-Memレビュー：記憶を書くのは標準ではClaude',
    seoTitle: 'Claude-Mem：記憶を書くのは標準でClaude',
    intro: 'Claude-Memは、Claude Code、Codex、CursorなどのコーディングエージェントのためにAlex Newman氏が公開するオープンソースの記憶ツールです。エージェントの作業中に別のモデルがメモを取り、次のセッションに短い索引を渡します。本レビューは[公式リポジトリ](https://github.com/thedotmack/claude-mem)、ドキュメント、[cmem.ai](https://cmem.ai)の各ページを2026年12月25日に確認して書いたもので、PromptQuorumはClaude-Memをインストールもテストもしていません。',
    metaDescription: 'Claude-Memの記憶は手元に保存されますが、設定を変えない限りClaudeが書きます。Ollamaへの切り替え、テレメトリ、料金と制限を解説します。',
    twitterDescription: 'Claude-Mem：記憶は手元のディスクにありますが、書くのは標準でClaudeです。ローカル設定、テレメトリ、料金を整理しました。',
    audience: 'セッションをまたぐ記憶がほしいコーディングエージェント利用者で、操作内容の送り先、ローカルで動く部分、有料部分を知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude-Mem レビュー',
    targetKeywords: [
      'claude-mem レビュー',
      'claude mem 使い方',
      'claude-mem ollama',
      'claude-mem ローカルモデル',
      'claude code 記憶',
      'claude-mem テレメトリ',
      'claude-mem 料金',
    ],
    current_models_mentioned: ['Claude'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Claude-Memはコーディングエージェントにセッションをまたぐ記憶を与え、手元のSQLiteデータベースに保存します。** **メモを書くのは標準ではClaudeのモデルで、ローカルモデルへの切り替えは自分で設定します。**',
    quickAnswerTop: {
      ja: {
        question: 'Claude-Memはローカルモデルで動きますか？',
        answer: '動きます。[プロバイダーの解説](https://docs.claude-mem.ai/usage/openai-compatible-provider)には、APIキー不要のOllama、LM Studio、vLLM、Rapid-MLX向けプリセットがあります。設定ファイルにプロバイダーとモデルIDを指定します。',
        bullets: [
          'メモと要約は手元の`~/.claude-mem`に保存されます。',
          '意味検索には、初回利用時にダウンロードするローカルモデルを使います。',
          'ローカル設定で変わるのはメモの書き手で、エージェントの実行場所ではありません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡潔な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Claude-Memとは',
        anchor: 'what-is-claude-mem',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ローカルモデルを使う',
        anchor: 'local-model',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '料金',
        anchor: 'pricing',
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
            text: 'Claude-Memは、コーディングエージェントの作業を記録し、役立つ部分を後のセッションに引き継ぐオープンソースツールです。',
          },
          {
            type: 'plain-terms',
            text: 'プログラミング支援の隣にいる記録係です。プロジェクトの説明は毎朝ではなく一度で済みます。',
          },
        ],
        items: [
          '最新版：17.20.5（2026年12月25日公開）。',
          'ライセンス：Apache-2.0、ソースはGitHubで公開。',
          '費用：本体は無料、端末間の同期は有料。',
          '対応：READMEはClaude Code、Codex、Cursor、OpenCodeなど計15種の自動記録を案内しています。',
          'OS：ドキュメントはmacOS、Linux、Windowsを扱っています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューはプロジェクトのリポジトリ、ドキュメント、公式サイトに基づきます。PromptQuorumはインストールも計測もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Claude-Memをインストールする前に',
        content: '**Claude-Memはツール呼び出しを記録するため、初回の前に送り先を確認してください。**',
        items: [
          'トップページでは前面に出ない点：[設定ガイド](https://docs.claude-mem.ai/configuration)では記憶を書く既定のプロバイダーが`claude`で、READMEによると利用状況の分析と自動更新は最初から有効です。',
          '既知の制限：Copilot CLI、Goose、Roo Code、Warp、Zed、Ampは記憶を検索できますが、セッションは記録されません。',
          '注意点：[セキュリティ勧告](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv)によると、17.19.0より前の版は標準インストールで秘密情報を平文のまま保存・送信していました。更新し、記録された可能性のある認証情報は作り直してください。',
          '代替候補：[LongMemory](/ja/power-local-llm/longmemory-review)、[Cognee](/ja/power-local-llm/cognee-review)、[Letta](/ja/power-local-llm/letta-review)。',
          'このページで分かること：ローカル設定、初期状態のデータ経路、料金をまとめています。',
        ],
        note: '出典は2026年12月25日に確認しました。',
      },
      overview: {
        id: 'what-is-claude-mem',
        title: 'Claude-Memとは',
        content: [
          '**Claude-Memは、エージェントの操作を短く検索できる記録に変える、プラグインとローカル常駐サービスです。** フックが各ツール呼び出しを小さなワーカーに渡し、別のエージェントがメモを書き、次のセッションは簡潔な索引から始まります。詳細は求められたときだけ読み込みます。',
          'ワーカーが配信するMy Workというブラウザ画面で、依頼内容、保存した記憶、設定を確認できます。エージェントはMCP（Model Context Protocol）のツールで記憶を検索します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**Claude-Memはターミナルのコマンド1つで導入します。ダブルクリックで使うアプリではありません。**'],
        columns: ['方法', '入手のしかた'],
        rows: [
          {
            '方法': '全OS共通',
            '入手のしかた': '`npx claude-mem install`',
          },
          {
            '方法': 'Claude Codeプラグイン',
            '入手のしかた': '`/plugin marketplace add thedotmack/claude-mem`',
          },
          {
            '方法': '公式サイト',
            '入手のしかた': '[cmem.ai](https://cmem.ai)',
          },
          {
            '方法': 'ドキュメント',
            '入手のしかた': '[docs.claude-mem.ai](https://docs.claude-mem.ai/installation)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手のしかた': '[cmem.ai/privacy](https://cmem.ai/privacy)',
          },
          {
            '方法': 'ソースコード',
            '入手のしかた': '[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)',
          },
        ],
        note: 'Node.js 20.19以降の20系、または22.12以降と、Bun（無ければインストーラーが追加）が必要です。READMEによると`npm install -g claude-mem`で入るのはライブラリだけです。',
      },
      localModel: {
        id: 'local-model',
        title: 'ローカルモデルを使う',
        content: ['**手元のモデルに記憶を書かせるには、`~/.claude-mem/settings.json`でプロバイダーを変更します。**'],
        numberedItems: [
          'OllamaやLM Studioなどのローカルサーバーを起動し、モデルを読み込みます。',
          '`CLAUDE_MEM_PROVIDER`を`openai-compatible`にします。',
          '`CLAUDE_MEM_OPENAI_COMPAT_PRESET`を`ollama`、`lmstudio`、`vllm`、`rapidmlx`のいずれかにします。',
          '`CLAUDE_MEM_OPENAI_COMPAT_MODEL`にサーバーが示すモデルIDを指定します。',
          'ワーカーを再起動し、新しい記録が増えるか確認します。',
        ],
        callouts: [
          {
            type: 'note',
            text: '[プロバイダーの解説](https://docs.claude-mem.ai/usage/openai-compatible-provider)によると、モデルIDが無いとローカル設定は未構成とみなされ、リクエストはClaudeに回ります。同じページには、コンテキスト長を131,072トークンと仮定するとあります。それより小さいモデルでは`CLAUDE_MEM_OBSERVER_CONTEXT_WINDOW`を設定してください。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**データベースは手元に残りますが、要約する文章は設定したプロバイダーに送られます。** 初期状態の送り先はClaudeのモデルで、インストールガイドによるとClaudeの利用枠を消費します。',
          '利用状況の分析は、ランダムなインストールIDとともにPostHogに送られます。項目は[テレメトリのページ](https://docs.claude-mem.ai/telemetry)にあり、`npx claude-mem telemetry disable`か変数`DO_NOT_TRACK`で停止できます。',
          'また1日1回、作者が指定した版を確認してインストールします。止めるには`CLAUDE_MEM_AUTO_UPDATE`を`false`にします（[自動更新](https://docs.claude-mem.ai/auto-update)）。',
          'ローカルのワーカーは`127.0.0.1`で待ち受けます。設定ガイドによると、`CLAUDE_MEM_LOCAL_API_TOKEN`を設定しない限り接続できるプロセスはすべて信頼されるため、複数ユーザーの端末では注意が必要です。',
          '秘密情報の伏せ字化は17.19.0から標準で有効です。パターンによる処理のため、勧告はすべてを捕捉できる保証はないとしています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プライバシーポリシーは、クラウド同期を有効にしない限り記憶は端末の外に出ないとしています。プロバイダーと分析の設定は別の経路なので、あわせて読んでください。PromptQuorumは通信内容を調べていません。',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: '料金',
        content: ['**オープンソースの本体は無料で、ホスト型サービスは米ドル建てです。**'],
        columns: ['プラン', '価格', '追加される内容'],
        rows: [
          {
            'プラン': 'オープンソース版',
            '価格': '無料',
            '追加される内容': '手元での記憶と検索',
          },
          {
            'プラン': 'Cloud Sync',
            '価格': '月12ドルまたは年99ドル',
            '追加される内容': '端末間の同期。月払いは30日の試用あり',
          },
          {
            'プラン': 'ホスト型オブザーバー',
            '価格': '月30ドルから',
            '追加される内容': 'メモを書くモデルをcmem.aiが実行',
          },
          {
            'プラン': 'TeamBrain',
            '価格': '1席あたり月49ドル',
            '追加される内容': 'チーム共有の記憶。2席から',
          },
        ],
        note: '価格は[cmem.ai/pricing](https://cmem.ai/pricing)を2026年12月25日に確認したものです。価格は地域や販売条件によって異なります。請求は米ドルです。自分で用意するプロバイダーの利用料は別です。READMEにはCMEMという第三者発行の暗号トークンをClaude-Memの作者が公式に支持しているとの記載もありますが、ソフトウェアとトークンは別のものです。',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: ['ツール', 'ライセンス', '主な違い'],
        rows: [
          {
            'ツール': '[LongMemory](/ja/power-local-llm/longmemory-review)',
            'ライセンス': 'Apache-2.0',
            '主な違い': '複数のAIツール向けの自己ホスト型記憶',
          },
          {
            'ツール': '[Cognee](/ja/power-local-llm/cognee-review)',
            'ライセンス': 'Apache-2.0',
            '主な違い': '知識グラフを構築、Dockerで運用',
          },
          {
            'ツール': '[Letta](/ja/power-local-llm/letta-review)',
            'ライセンス': 'Apache 2.0',
            '主な違い': '長期記憶をもつエージェントの枠組み',
          },
          {
            'ツール': '[Screenpipe](/ja/power-local-llm/screenpipe-review)',
            'ライセンス': 'ソース公開型',
            '主な違い': '操作履歴ではなく画面と音声を記録',
          },
        ],
        note: 'コーディングエージェントに記憶を持たせたいならClaude-Memが合います。自作エージェントや画面内容の検索が目的なら、他の候補を検討してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'メモを日本語で書かせることはできますか？',
            a: 'できます。モードを`code--ja`にすると観察記録と要約が日本語になります。コード一覧は[モードのページ](https://docs.claude-mem.ai/modes)にあります。変更後はエージェントを再起動してください。',
          },
          {
            q: 'クラウドのアカウントは必要ですか？',
            a: '不要です。料金ページによると本体はCloud Syncなしで動きます。インストーラーが製品情報用に仕事用メールを尋ねることがありますが、Enterで飛ばせます。',
          },
          {
            q: '自動記録から文章を除くには？',
            a: '`<private>`タグで囲みます。READMEによると、その部分は保存、検索、同期の前に削除されます。ローカルワーカーへの明示的な保存は送った内容のまま残ります。',
          },
          {
            q: 'アンインストールするには？',
            a: '`npx claude-mem uninstall`でランチャーを削除します。インストールガイドによると、シェル設定は自分で直します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Claude-Memは、毎日コーディングエージェントを使い、同じ説明の繰り返しを減らしたい人に向いています。オープンソースで、データベースは手元にあり、ローカルのモデルサーバーも使えます。注意すべきは初期設定です。クラウドのClaudeがメモを書き、分析と自動更新が有効で、版の更新も非常に頻繁です。機密性の高いコードを扱うなら、先にこれらを変更してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Claude-MemのリポジトリとREADME](https://github.com/thedotmack/claude-mem)：機能、導入、ライセンス。',
          '[設定](https://docs.claude-mem.ai/configuration)と[OpenAI互換プロバイダー](https://docs.claude-mem.ai/usage/openai-compatible-provider)：既定値とローカル設定。',
          '[テレメトリ](https://docs.claude-mem.ai/telemetry)と[自動更新](https://docs.claude-mem.ai/auto-update)。',
          '[セキュリティ勧告GHSA-w94x-f842-fvjv](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv)（2026年12月24日公開）。',
          'cmem.aiの[料金](https://cmem.ai/pricing)、[プライバシー](https://cmem.ai/privacy)、[利用規約](https://cmem.ai/terms)。',
          '[GitHubのリリース](https://github.com/thedotmack/claude-mem/releases)：17.20.5（2026年12月25日）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Screenpipeレビュー](/ja/power-local-llm/screenpipe-review)',
          '[Ollamaレビュー](/ja/power-local-llm/ollama-review)',
          '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review)',
          '[ローカルAIソフトウェア一覧](/ja/directory)',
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
    heroImage: '/images/claude-mem-review-hero-pt.webp',
    title: 'Análise do Claude-Mem: o Claude escreve a memória',
    seoTitle: 'Claude-Mem: o Claude escreve a memória por padrão',
    intro: 'O Claude-Mem é uma ferramenta de memória de código aberto, de Alex Newman, para agentes de programação como Claude Code, Codex e Cursor. Um segundo modelo toma notas enquanto o agente trabalha e entrega um índice curto à próxima sessão. Esta análise se baseia no [repositório do projeto](https://github.com/thedotmack/claude-mem), na documentação e nas páginas do [cmem.ai](https://cmem.ai), lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Claude-Mem.',
    metaDescription: 'O Claude-Mem guarda a memória no seu computador, mas um modelo Claude a escreve se você não mudar. Como usar Ollama, telemetria, preços e limites.',
    twitterDescription: 'Claude-Mem: a memória fica no seu disco, mas por padrão quem escreve é o Claude. Configuração local, telemetria e preços.',
    audience: 'Usuários de agentes de programação que querem memória entre sessões e precisam saber para onde vai a atividade, o que roda localmente e o que é pago.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Claude-Mem',
    targetKeywords: [
      'claude-mem análise',
      'claude mem github',
      'claude-mem ollama',
      'claude-mem modelo local',
      'memória para claude code',
      'claude-mem telemetria',
      'claude-mem preço',
    ],
    current_models_mentioned: ['Claude'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Claude-Mem dá aos agentes de programação memória entre sessões e a guarda em um banco SQLite no seu computador.** **Por padrão, quem escreve as notas é um modelo Claude; trocar para um modelo local é um ajuste que você faz.**',
    quickAnswerTop: {
      pt: {
        question: 'O Claude-Mem funciona com um modelo local?',
        answer: 'Sim. A [documentação de provedores](https://docs.claude-mem.ai/usage/openai-compatible-provider) traz predefinições para Ollama, LM Studio, vLLM e Rapid-MLX sem chave de API. Você informa o provedor e o ID do modelo no arquivo de configurações.',
        bullets: [
          'Notas e resumos ficam em `~/.claude-mem`, no seu computador.',
          'A busca por significado usa um modelo local baixado no primeiro uso.',
          'O ajuste local muda quem escreve as notas, não onde o seu agente roda.',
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
        label: 'O que é o Claude-Mem?',
        anchor: 'what-is-claude-mem',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Usar um modelo local',
        anchor: 'local-model',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Preço',
        anchor: 'pricing',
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
            text: 'O Claude-Mem é uma ferramenta de código aberto que registra o que o seu agente de programação faz e leva o que é útil para as sessões seguintes.',
          },
          {
            type: 'plain-terms',
            text: 'É um anotador ao lado do seu assistente de código: você explica o projeto uma vez, não toda manhã.',
          },
        ],
        items: [
          'Versão atual: 17.20.5, publicada em 25 de dezembro de 2026.',
          'Licença: Apache-2.0, com código no GitHub.',
          'Custo: o motor é gratuito; sincronizar entre aparelhos é pago.',
          'Agentes: o README cita Claude Code, Codex, Cursor, OpenCode e outros 11 com captura automática.',
          'Sistemas: a documentação abrange macOS, Linux e Windows.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A análise se apoia no repositório, na documentação e no site do projeto. A PromptQuorum não instalou nada nem fez medições.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Claude-Mem',
        content: '**O Claude-Mem acompanha as chamadas de ferramentas: veja para onde elas vão antes da primeira sessão.**',
        items: [
          'O que a página inicial não destaca: o [guia de configuração](https://docs.claude-mem.ai/configuration) define `claude` como provedor padrão da memória e, segundo o README, a análise de uso e as atualizações automáticas vêm ligadas.',
          'Limite conhecido: Copilot CLI, Goose, Roo Code, Warp, Zed e Amp pesquisam na memória, mas suas sessões não são registradas.',
          'Cuidado: um [aviso de segurança](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv) diz que versões anteriores à 17.19.0 guardavam e enviavam segredos em texto puro na instalação padrão. Atualize e troque qualquer credencial que possa ter sido capturada.',
          'Alternativas: [LongMemory](/pt/power-local-llm/longmemory-review), [Cognee](/pt/power-local-llm/cognee-review) ou [Letta](/pt/power-local-llm/letta-review).',
          'O que esta página acrescenta: a configuração local, os caminhos padrão dos dados e os preços em um só lugar.',
        ],
        note: 'Fontes consultadas em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-claude-mem',
        title: 'O que é o Claude-Mem?',
        content: [
          '**O Claude-Mem é um plugin com um serviço local em segundo plano que transforma a atividade de um agente em observações curtas e pesquisáveis.** Hooks passam cada chamada a um pequeno processo, um segundo agente escreve as notas e a sessão seguinte começa com um índice compacto. Os detalhes só são carregados quando pedidos.',
          'Uma página no navegador servida por esse processo, chamada My Work, mostra pedidos, memórias salvas e configurações. O agente pesquisa a memória com ferramentas MCP (Model Context Protocol).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**O Claude-Mem é instalado com um comando no terminal; não é um aplicativo de clique duplo.**'],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Todos os sistemas',
            'Como obter': '`npx claude-mem install`',
          },
          {
            'Opção': 'Plugin do Claude Code',
            'Como obter': '`/plugin marketplace add thedotmack/claude-mem`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[cmem.ai](https://cmem.ai)',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[docs.claude-mem.ai](https://docs.claude-mem.ai/installation)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[cmem.ai/privacy](https://cmem.ai/privacy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)',
          },
        ],
        note: 'Exige Node.js 20.19 ou mais novo da série 20, ou 22.12 em diante, além do Bun, que o instalador adiciona se faltar. Segundo o README, `npm install -g claude-mem` instala apenas a biblioteca.',
      },
      localModel: {
        id: 'local-model',
        title: 'Usar um modelo local',
        content: [
          '**Para que um modelo no seu computador escreva a memória, mude o provedor em `~/.claude-mem/settings.json`.**',
        ],
        numberedItems: [
          'Inicie o servidor local, por exemplo Ollama ou LM Studio, e carregue um modelo.',
          'Defina `CLAUDE_MEM_PROVIDER` como `openai-compatible`.',
          'Defina `CLAUDE_MEM_OPENAI_COMPAT_PRESET` como `ollama`, `lmstudio`, `vllm` ou `rapidmlx`.',
          'Informe em `CLAUDE_MEM_OPENAI_COMPAT_MODEL` o ID que o servidor mostra.',
          'Reinicie o processo e confira se surgem novos registros.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sem o ID do modelo, o provedor local é considerado não configurado e os pedidos caem no Claude, segundo a [documentação](https://docs.claude-mem.ai/usage/openai-compatible-provider). A mesma página diz que o Claude-Mem supõe uma janela de contexto de 131.072 tokens; se o seu modelo tiver menos, defina `CLAUDE_MEM_OBSERVER_CONTEXT_WINDOW`.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O banco de dados fica no seu computador, enquanto o texto a resumir vai para o provedor configurado.** No ajuste inicial é um modelo Claude e, segundo o guia de instalação, isso consome o seu plano Claude.',
          'A análise de uso vai para o PostHog com um ID de instalação aleatório. A [página de telemetria](https://docs.claude-mem.ai/telemetry) lista os campos; `npx claude-mem telemetry disable` ou a variável `DO_NOT_TRACK` a desligam.',
          'A ferramenta também procura uma vez por dia a versão promovida pelo dono e a instala. Para impedir, defina `CLAUDE_MEM_AUTO_UPDATE` como `false` ([atualização automática](https://docs.claude-mem.ai/auto-update)).',
          'O processo local escuta em `127.0.0.1`. Segundo o guia, qualquer programa que chegue até ele é considerado confiável enquanto `CLAUDE_MEM_LOCAL_API_TOKEN` não for definido, o que pesa em máquinas com vários usuários.',
          'A ocultação de segredos vem ligada desde a 17.19.0. Ela funciona por padrões e o aviso afirma que não garante pegar tudo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A política de privacidade diz que a memória só sai do aparelho se você ligar a sincronização na nuvem. Leia junto com os ajustes de provedor e de análise: são caminhos separados. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço',
        content: [
          '**O motor de código aberto não custa nada; os serviços hospedados são cobrados em dólares americanos.**',
        ],
        columns: ['Plano', 'Preço', 'O que acrescenta'],
        rows: [
          {
            Plano: 'Código aberto',
            'Preço': 'Grátis',
            'O que acrescenta': 'Memória e busca no seu computador',
          },
          {
            Plano: 'Cloud Sync',
            'Preço': 'US$ 12 por mês ou US$ 99 por ano',
            'O que acrescenta': 'Sincroniza aparelhos; 30 dias de teste no mensal',
          },
          {
            Plano: 'Observador hospedado',
            'Preço': 'A partir de US$ 30 por mês',
            'O que acrescenta': 'O cmem.ai roda o modelo que anota',
          },
          {
            Plano: 'TeamBrain',
            'Preço': 'US$ 49 por assento por mês',
            'O que acrescenta': 'Memória de equipe, mínimo de dois assentos',
          },
        ],
        note: 'Preços de [cmem.ai/pricing](https://cmem.ai/pricing), consultados em 25 de dezembro de 2026. O fornecedor cobra em dólar. Os preços no Brasil podem variar bastante devido a impostos de importação. O uso do modelo no seu provedor é pago à parte. O README informa ainda que CMEM é um token cripto criado por terceiros e apoiado oficialmente pelo criador do Claude-Mem; o software e o token são coisas diferentes.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['Ferramenta', 'Licença', 'Diferença principal'],
        rows: [
          {
            Ferramenta: '[LongMemory](/pt/power-local-llm/longmemory-review)',
            'Licença': 'Apache-2.0',
            'Diferença principal': 'Memória auto-hospedada para várias ferramentas de IA',
          },
          {
            Ferramenta: '[Cognee](/pt/power-local-llm/cognee-review)',
            'Licença': 'Apache-2.0',
            'Diferença principal': 'Monta um grafo de conhecimento; usa Docker',
          },
          {
            Ferramenta: '[Letta](/pt/power-local-llm/letta-review)',
            'Licença': 'Apache 2.0',
            'Diferença principal': 'Framework para agentes com memória longa',
          },
          {
            Ferramenta: '[Screenpipe](/pt/power-local-llm/screenpipe-review)',
            'Licença': 'Código disponível',
            'Diferença principal': 'Grava tela e áudio, não chamadas do agente',
          },
        ],
        note: 'O Claude-Mem serve quando a memória deve acompanhar agentes de programação. Para criar o próprio agente ou buscar o que passou na tela, veja os outros.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Claude-Mem pode escrever as notas em português?',
            a: 'Sim. O modo `code--pt-br` gera observações e resumos em português do Brasil; a [página de modos](https://docs.claude-mem.ai/modes) lista os códigos. Reinicie o agente depois de mudar.',
          },
          {
            q: 'É preciso criar conta na nuvem?',
            a: 'Não. A página de preços diz que o motor funciona sem o Cloud Sync. O instalador pode pedir um e-mail de trabalho para novidades; basta teclar Enter para pular.',
          },
          {
            q: 'Como tirar um texto da captura automática?',
            a: 'Coloque-o entre tags `<private>`; segundo o README, esses blocos são removidos antes de salvar, pesquisar e sincronizar. Salvamentos explícitos no processo local mantêm o texto enviado.',
          },
          {
            q: 'Como desinstalar?',
            a: '`npx claude-mem uninstall` remove o lançador; segundo o guia, os ajustes do terminal ficam por sua conta.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Claude-Mem vale para quem usa agentes de programação todo dia e cansou de repetir o contexto do projeto. É de código aberto, mantém o banco no seu computador e aceita servidores de modelos locais. O porém é a configuração inicial: um modelo Claude na nuvem escreve as notas, a análise e a autoatualização estão ligadas e saem versões com muita frequência. Com código confidencial, mude isso primeiro.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README do Claude-Mem](https://github.com/thedotmack/claude-mem) — recursos, instalação e licença.',
          '[Configuração](https://docs.claude-mem.ai/configuration) e [provedor compatível com OpenAI](https://docs.claude-mem.ai/usage/openai-compatible-provider) — padrões e uso local.',
          '[Telemetria](https://docs.claude-mem.ai/telemetry) e [atualização automática](https://docs.claude-mem.ai/auto-update).',
          '[Aviso de segurança GHSA-w94x-f842-fvjv](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv), publicado em 24 de dezembro de 2026.',
          '[Preços](https://cmem.ai/pricing), [privacidade](https://cmem.ai/privacy) e [termos](https://cmem.ai/terms) do cmem.ai.',
          '[Versões no GitHub](https://github.com/thedotmack/claude-mem/releases) — 17.20.5, 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Screenpipe](/pt/power-local-llm/screenpipe-review)',
          '[Análise do Ollama](/pt/power-local-llm/ollama-review)',
          '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review)',
          '[Diretório de software de IA local](/pt/directory)',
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
    heroImage: '/images/claude-mem-review-hero-ar.webp',
    title: 'مراجعة Claude-Mem: نموذج Claude يكتب الذاكرة افتراضيًا',
    seoTitle: 'Claude-Mem: نموذج Claude يكتب الذاكرة بشكل افتراضي',
    intro: 'Claude-Mem أداة ذاكرة مفتوحة المصدر من Alex Newman لوكلاء البرمجة مثل Claude Code وCodex وCursor. يدوّن نموذج ثانٍ الملاحظات أثناء عمل الوكيل ويسلّم الجلسة التالية فهرسًا قصيرًا. تستند هذه المراجعة إلى [مستودع المشروع](https://github.com/thedotmack/claude-mem) ووثائقه وصفحات [cmem.ai](https://cmem.ai)، التي قُرئت في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Claude-Mem أو اختباره.',
    metaDescription: 'يحفظ Claude-Mem ذاكرة الوكيل على جهازك، لكن نموذج Claude يكتبها ما لم تغيّر الإعداد. شرح Ollama والقياس عن بُعد والأسعار والقيود.',
    twitterDescription: 'مراجعة Claude-Mem: الذاكرة على قرصك، لكن Claude يكتبها افتراضيًا. الإعداد المحلي والقياس عن بُعد والأسعار.',
    audience: 'مستخدمو وكلاء البرمجة الذين يريدون ذاكرة بين الجلسات ويحتاجون إلى معرفة وجهة نشاطهم وما يعمل محليًا وما يُدفع ثمنه.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Claude-Mem',
    targetKeywords: [
      'مراجعة claude-mem',
      'claude mem github',
      'claude-mem ollama',
      'claude-mem نموذج محلي',
      'ذاكرة claude code',
      'claude-mem القياس عن بعد',
      'سعر claude-mem',
    ],
    current_models_mentioned: ['Claude'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يمنح Claude-Mem وكلاء البرمجة ذاكرة بين الجلسات ويخزنها في قاعدة SQLite على حاسوبك.** **نموذج Claude هو من يكتب الملاحظات افتراضيًا، والانتقال إلى نموذج محلي إعداد تجريه بنفسك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Claude-Mem مع نموذج محلي؟',
        answer: 'نعم. تسرد [وثائق المزوّدين](https://docs.claude-mem.ai/usage/openai-compatible-provider) إعدادات جاهزة لـ Ollama وLM Studio وvLLM وRapid-MLX بلا مفتاح API. تحدد المزوّد ومعرّف النموذج في ملف الإعدادات.',
        bullets: [
          'تُخزَّن الملاحظات والملخصات في `~/.claude-mem` على جهازك.',
          'يستخدم البحث بالمعنى نموذجًا محليًا يُنزَّل عند أول استخدام.',
          'الإعداد المحلي يغيّر كاتب الملاحظات لا مكان تشغيل وكيلك.',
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
        label: 'ما هو Claude-Mem؟',
        anchor: 'what-is-claude-mem',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'استخدام نموذج محلي',
        anchor: 'local-model',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'السعر',
        anchor: 'pricing',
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
            text: 'Claude-Mem أداة مفتوحة المصدر تسجّل ما يفعله وكيل البرمجة وتنقل المفيد منه إلى الجلسات اللاحقة.',
          },
          {
            type: 'plain-terms',
            text: 'هو كاتب ملاحظات يجلس بجانب مساعدك البرمجي، فتشرح مشروعك مرة واحدة لا كل صباح.',
          },
        ],
        items: [
          'الإصدار الحالي: 17.20.5، نُشر في 25 ديسمبر 2026.',
          'الرخصة: Apache-2.0 والشيفرة على GitHub.',
          'التكلفة: المحرك مجاني، والمزامنة بين الأجهزة مدفوعة.',
          'الوكلاء: يذكر ملف README أن التسجيل التلقائي يشمل Claude Code وCodex وCursor وOpenCode و11 وكيلًا آخر.',
          'الأنظمة: تتناول الوثائق macOS وLinux وWindows.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تقوم المراجعة على مستودع المشروع ووثائقه وموقعه. لم تثبّت PromptQuorum شيئًا ولم تُجرِ قياسات.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Claude-Mem',
        content: '**يراقب Claude-Mem استدعاءات الأدوات، فتأكد من وجهتها قبل أول جلسة.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: يجعل [دليل الإعداد](https://docs.claude-mem.ai/configuration) القيمة `claude` مزوّدَ الذاكرة الافتراضي، ووفق README تكون تحليلات الاستخدام والتحديث التلقائي مفعّلة افتراضيًا.',
          'قيد معروف: تستطيع Copilot CLI وGoose وRoo Code وWarp وZed وAmp البحث في الذاكرة، لكن جلساتها لا تُسجَّل.',
          'احذر: يذكر [تنبيه أمني](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv) أن الإصدارات السابقة لـ 17.19.0 كانت تخزن الأسرار وترسلها نصًا صريحًا في التثبيت الافتراضي. حدّث الأداة واستبدل أي بيانات اعتماد ربما التُقطت.',
          'البدائل: [LongMemory](/ar/power-local-llm/longmemory-review) أو [Cognee](/ar/power-local-llm/cognee-review) أو [Letta](/ar/power-local-llm/letta-review).',
          'ما تضيفه هذه الصفحة: الإعداد المحلي ومسارات البيانات الافتراضية والأسعار في مكان واحد.',
        ],
        note: 'اطّلعنا على المصادر في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-claude-mem',
        title: 'ما هو Claude-Mem؟',
        content: [
          '**Claude-Mem إضافة مع خدمة محلية تعمل في الخلفية، تحوّل نشاط الوكيل إلى ملاحظات قصيرة قابلة للبحث.** تمرر الخطافات كل استدعاء إلى عملية صغيرة، ويكتب وكيل ثانٍ الملاحظات، وتبدأ الجلسة التالية بفهرس موجز. لا تُحمَّل التفاصيل إلا عند طلبها.',
          'تعرض صفحة في المتصفح اسمها My Work، تقدمها هذه العملية، الطلبات والذكريات المحفوظة والإعدادات. ويبحث الوكيل في الذاكرة بأدوات MCP (Model Context Protocol).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: ['**يُثبَّت Claude-Mem بأمر واحد في الطرفية، وليس تطبيقًا يعمل بالنقر المزدوج.**'],
        columns: ['الخيار', 'طريقة الحصول عليه'],
        rows: [
          {
            'الخيار': 'كل الأنظمة',
            'طريقة الحصول عليه': '`npx claude-mem install`',
          },
          {
            'الخيار': 'إضافة Claude Code',
            'طريقة الحصول عليه': '`/plugin marketplace add thedotmack/claude-mem`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[cmem.ai](https://cmem.ai)',
          },
          {
            'الخيار': 'الوثائق',
            'طريقة الحصول عليه': '[docs.claude-mem.ai](https://docs.claude-mem.ai/installation)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[cmem.ai/privacy](https://cmem.ai/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)',
          },
        ],
        note: 'يتطلب Node.js بإصدار 20.19 أو أحدث من سلسلة 20، أو 22.12 فما فوق، إضافةً إلى Bun الذي يضيفه المثبّت عند غيابه. ووفق README يثبّت الأمر `npm install -g claude-mem` المكتبة فقط.',
      },
      localModel: {
        id: 'local-model',
        title: 'استخدام نموذج محلي',
        content: ['**لكي يكتب نموذج على حاسوبك الذاكرةَ، غيّر المزوّد في `~/.claude-mem/settings.json`.**'],
        numberedItems: [
          'شغّل خادمك المحلي، مثل Ollama أو LM Studio، وحمّل نموذجًا.',
          'اضبط `CLAUDE_MEM_PROVIDER` على `openai-compatible`.',
          'اضبط `CLAUDE_MEM_OPENAI_COMPAT_PRESET` على `ollama` أو `lmstudio` أو `vllm` أو `rapidmlx`.',
          'اكتب في `CLAUDE_MEM_OPENAI_COMPAT_MODEL` معرّف النموذج الذي يعرضه خادمك.',
          'أعد تشغيل العملية وتحقق من ظهور سجلات جديدة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'من دون معرّف النموذج يُعدّ المزوّد المحلي غير مهيأ وتذهب الطلبات إلى Claude، وفق [الوثائق](https://docs.claude-mem.ai/usage/openai-compatible-provider). وتذكر الصفحة نفسها أن Claude-Mem يفترض نافذة سياق من 131,072 رمزًا؛ فإن كان نموذجك أصغر فاضبط `CLAUDE_MEM_OBSERVER_CONTEXT_WINDOW`.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تبقى قاعدة البيانات على حاسوبك، أما النص المراد تلخيصه فيذهب إلى المزوّد المضبوط.** في الإعداد الأولي هو نموذج Claude، ووفق دليل التثبيت يستهلك ذلك حصة اشتراكك في Claude.',
          'تُرسل تحليلات الاستخدام إلى PostHog بمعرّف تثبيت عشوائي. تسرد [صفحة القياس عن بُعد](https://docs.claude-mem.ai/telemetry) الحقول، ويوقفها الأمر `npx claude-mem telemetry disable` أو المتغير `DO_NOT_TRACK`.',
          'كما تتحقق الأداة يوميًا من الإصدار الذي يعتمده مالكها وتثبّته. لمنع ذلك اضبط `CLAUDE_MEM_AUTO_UPDATE` على `false` ([التحديث التلقائي](https://docs.claude-mem.ai/auto-update)).',
          'تستمع العملية المحلية على `127.0.0.1`. ووفق دليل الإعداد تثق بأي برنامج يصل إليها ما لم تضبط `CLAUDE_MEM_LOCAL_API_TOKEN`، وهذا مهم على الأجهزة متعددة المستخدمين.',
          'إخفاء الأسرار مفعّل افتراضيًا منذ 17.19.0. يعمل بالأنماط، ويقول التنبيه إنه لا يضمن التقاط كل شيء.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تقول سياسة الخصوصية إن الذاكرة لا تغادر جهازك إلا إذا فعّلت المزامنة السحابية. اقرأها مع إعدادَي المزوّد والتحليلات، فهما مساران منفصلان. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'السعر',
        content: ['**المحرك مفتوح المصدر بلا تكلفة، والخدمات المستضافة تُحاسَب بالدولار الأمريكي.**'],
        columns: ['الخطة', 'السعر', 'ما تضيفه'],
        rows: [
          {
            'الخطة': 'مفتوح المصدر',
            'السعر': 'مجاني',
            'ما تضيفه': 'ذاكرة وبحث على جهازك',
          },
          {
            'الخطة': 'Cloud Sync',
            'السعر': '12$ شهريًا أو 99$ سنويًا',
            'ما تضيفه': 'مزامنة الأجهزة؛ تجربة 30 يومًا للخطة الشهرية',
          },
          {
            'الخطة': 'المراقب المستضاف',
            'السعر': 'من 30$ شهريًا',
            'ما تضيفه': 'تشغّل cmem.ai نموذج تدوين الملاحظات',
          },
          {
            'الخطة': 'TeamBrain',
            'السعر': '49$ للمقعد شهريًا',
            'ما تضيفه': 'ذاكرة فريق بمقعدين على الأقل',
          },
        ],
        note: 'الأسعار من [cmem.ai/pricing](https://cmem.ai/pricing) بتاريخ 25 ديسمبر 2026، وقد تُضاف الضرائب عند الدفع. استخدام النموذج لدى مزوّدك تكلفة منفصلة. ويذكر README أيضًا أن CMEM رمز مشفّر أنشأه طرف ثالث ويتبناه منشئ Claude-Mem رسميًا؛ والبرنامج والرمز شيئان مختلفان.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['الأداة', 'الرخصة', 'الفرق الرئيسي'],
        rows: [
          {
            'الأداة': '[LongMemory](/ar/power-local-llm/longmemory-review)',
            'الرخصة': 'Apache-2.0',
            'الفرق الرئيسي': 'مخزن ذاكرة ذاتي الاستضافة لعدة أدوات ذكاء اصطناعي',
          },
          {
            'الأداة': '[Cognee](/ar/power-local-llm/cognee-review)',
            'الرخصة': 'Apache-2.0',
            'الفرق الرئيسي': 'يبني رسمًا معرفيًا ويُستضاف عبر Docker',
          },
          {
            'الأداة': '[Letta](/ar/power-local-llm/letta-review)',
            'الرخصة': 'Apache 2.0',
            'الفرق الرئيسي': 'إطار لوكلاء ذوي ذاكرة طويلة',
          },
          {
            'الأداة': '[Screenpipe](/ar/power-local-llm/screenpipe-review)',
            'الرخصة': 'الشيفرة متاحة',
            'الفرق الرئيسي': 'يسجل الشاشة والصوت لا استدعاءات الوكيل',
          },
        ],
        note: 'يناسب Claude-Mem من يريد أن ترافق الذاكرةُ وكلاءَ البرمجة. أما لبناء وكيلك الخاص أو البحث فيما ظهر على الشاشة فانظر في غيره.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستطيع Claude-Mem كتابة الملاحظات بالعربية؟',
            a: 'نعم. يجعل الوضع `code--ar` الملاحظات والملخصات بالعربية، وتسرد [صفحة الأوضاع](https://docs.claude-mem.ai/modes) الرموز. أعد تشغيل الوكيل بعد التغيير.',
          },
          {
            q: 'هل يلزم إنشاء حساب سحابي؟',
            a: 'لا. تذكر صفحة الأسعار أن المحرك يعمل دون Cloud Sync. قد يطلب المثبّت بريد عمل لأخبار المنتج، ويمكنك التخطي بالضغط على Enter.',
          },
          {
            q: 'كيف تُستبعد نصوص من التسجيل التلقائي؟',
            a: 'ضعها بين وسمي `<private>`؛ ووفق README تُحذف هذه الأجزاء قبل التخزين والبحث والمزامنة. أما الحفظ الصريح في العملية المحلية فيبقي النص كما أُرسل.',
          },
          {
            q: 'كيف تُزال الأداة؟',
            a: 'يزيل `npx claude-mem uninstall` المشغّل، ووفق دليل التثبيت تعدّل إعدادات الطرفية بنفسك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يفيد Claude-Mem من يستخدم وكلاء البرمجة يوميًا ويملّ تكرار سياق المشروع. هو مفتوح المصدر، ويبقي قاعدة البيانات على جهازك، ويقبل خوادم النماذج المحلية. المأخذ هو الإعداد الأولي: نموذج Claude سحابي يكتب الملاحظات، والتحليلات والتحديث الذاتي مفعّلة، والإصدارات متلاحقة جدًا. إن كانت شيفرتك سرية فغيّر هذه الإعدادات أولًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع Claude-Mem وملف README](https://github.com/thedotmack/claude-mem) — الميزات والتثبيت والرخصة.',
          '[الإعداد](https://docs.claude-mem.ai/configuration) و[المزوّد المتوافق مع OpenAI](https://docs.claude-mem.ai/usage/openai-compatible-provider) — القيم الافتراضية والإعداد المحلي.',
          '[القياس عن بُعد](https://docs.claude-mem.ai/telemetry) و[التحديث التلقائي](https://docs.claude-mem.ai/auto-update).',
          '[التنبيه الأمني GHSA-w94x-f842-fvjv](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv)، المنشور في 24 ديسمبر 2026.',
          '[الأسعار](https://cmem.ai/pricing) و[الخصوصية](https://cmem.ai/privacy) و[الشروط](https://cmem.ai/terms) على cmem.ai.',
          '[إصدارات GitHub](https://github.com/thedotmack/claude-mem/releases) — الإصدار 17.20.5، 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Screenpipe](/ar/power-local-llm/screenpipe-review)',
          '[مراجعة Ollama](/ar/power-local-llm/ollama-review)',
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review)',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory)',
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
    heroImage: '/images/claude-mem-review-hero-zh.webp',
    title: 'Claude-Mem 评测：记忆默认由 Claude 撰写',
    seoTitle: 'Claude-Mem 评测：记忆默认由 Claude 撰写',
    intro: 'Claude-Mem 是 Alex Newman 开发的开源记忆工具，面向 Claude Code、Codex、Cursor 等编程代理。代理工作时，另一个模型负责记笔记，并把简短索引交给下一次会话。本评测依据[项目仓库](https://github.com/thedotmack/claude-mem)、官方文档和 [cmem.ai](https://cmem.ai) 页面（2026年12月25日查阅）；PromptQuorum 未安装或测试 Claude-Mem。',
    metaDescription: 'Claude-Mem 把代理记忆存在本机，但若不改设置，笔记由 Claude 模型撰写。本文说明如何改用 Ollama，以及遥测、价格和限制。',
    twitterDescription: 'Claude-Mem 评测：记忆在你的硬盘上，但默认由 Claude 撰写。本地配置、遥测与价格一览。',
    audience: '希望编程代理跨会话保留记忆，并想弄清操作内容发往何处、哪些部分本地运行、哪些收费的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude-Mem 评测',
    targetKeywords: [
      'claude-mem 评测',
      'claude mem github',
      'claude-mem ollama',
      'claude-mem 本地模型',
      'claude code 记忆插件',
      'claude-mem 遥测',
      'claude-mem 价格',
    ],
    current_models_mentioned: ['Claude'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Claude-Mem 让编程代理拥有跨会话记忆，并存入你电脑上的 SQLite 数据库。** **默认由 Claude 模型撰写笔记，改用本地模型需要你自己设置。**',
    quickAnswerTop: {
      zh: {
        question: 'Claude-Mem 能用本地模型吗？',
        answer: '可以。[提供商文档](https://docs.claude-mem.ai/usage/openai-compatible-provider)提供 Ollama、LM Studio、vLLM 和 Rapid-MLX 的预设，均无需 API 密钥。在设置文件中指定提供商和模型 ID 即可。',
        bullets: ['笔记和摘要保存在本机的 `~/.claude-mem` 目录。', '语义搜索使用首次使用时下载的本地模型。', '本地设置改变的是由谁写笔记，而不是代理在哪里运行。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '简要回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 Claude-Mem？',
        anchor: 'what-is-claude-mem',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用本地模型',
        anchor: 'local-model',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '价格',
        anchor: 'pricing',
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
            text: 'Claude-Mem 是一款开源工具，记录编程代理的操作，并把有用内容带入之后的会话。',
          },
          {
            type: 'plain-terms',
            text: '相当于编程助手旁边的记录员：项目背景只需讲一次，不用每天重复。',
          },
        ],
        items: [
          '当前版本：17.20.5，2026年12月25日发布。',
          '许可证：Apache-2.0，源代码在 GitHub。',
          '费用：核心引擎免费，跨设备同步收费。',
          '代理支持：README 列出 Claude Code、Codex、Cursor、OpenCode 及另外11个可自动记录的代理。',
          '系统：文档涵盖 macOS、Linux 和 Windows。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于项目仓库、文档和官网。PromptQuorum 未进行安装和基准测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Claude-Mem 之前',
        content: '**Claude-Mem 会记录工具调用，首次会话前请先确认这些内容发往哪里。**',
        items: [
          '首页没有突出说明的内容：[配置指南](https://docs.claude-mem.ai/configuration)把 `claude` 设为撰写记忆的默认提供商；README 称使用情况分析和自动更新默认开启。',
          '已知限制：Copilot CLI、Goose、Roo Code、Warp、Zed 和 Amp 可以搜索记忆，但它们的会话不会被记录。',
          '注意：一份[安全公告](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv)指出，17.19.0 之前的版本在默认安装下会以明文保存并发送密钥。请更新，并更换可能已被记录的凭据。',
          '替代方案：[LongMemory](/zh/power-local-llm/longmemory-review)、[Cognee](/zh/power-local-llm/cognee-review) 或 [Letta](/zh/power-local-llm/letta-review)。',
          '本页的补充：把本地配置、默认数据路径和价格汇总在一处。',
        ],
        note: '来源查阅日期：2026年12月25日。',
      },
      overview: {
        id: 'what-is-claude-mem',
        title: '什么是 Claude-Mem？',
        content: [
          '**Claude-Mem 由插件和本地后台服务组成，把代理的操作整理成简短、可搜索的观察记录。** 钩子把每次工具调用交给一个小型工作进程，第二个代理撰写笔记，下一次会话从精简索引开始，需要时才加载细节。',
          '工作进程提供名为 My Work 的浏览器页面，可查看请求、已保存的记忆和设置。代理通过 MCP（Model Context Protocol）工具搜索记忆。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**Claude-Mem 用一条终端命令安装，并不是双击即用的应用。**'],
        columns: ['方式', '获取办法'],
        rows: [
          {
            '方式': '各系统通用',
            '获取办法': '`npx claude-mem install`',
          },
          {
            '方式': 'Claude Code 插件',
            '获取办法': '`/plugin marketplace add thedotmack/claude-mem`',
          },
          {
            '方式': '官网',
            '获取办法': '[cmem.ai](https://cmem.ai)',
          },
          {
            '方式': '文档',
            '获取办法': '[docs.claude-mem.ai](https://docs.claude-mem.ai/installation)',
          },
          {
            '方式': '隐私政策',
            '获取办法': '[cmem.ai/privacy](https://cmem.ai/privacy)',
          },
          {
            '方式': '源代码',
            '获取办法': '[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)',
          },
        ],
        note: '需要 Node.js 20.19 及以上的 20 系列，或 22.12 及以上版本，以及 Bun（缺少时安装程序会补装）。README 称 `npm install -g claude-mem` 只安装库文件。',
      },
      localModel: {
        id: 'local-model',
        title: '使用本地模型',
        content: ['**要让本机模型撰写记忆，请在 `~/.claude-mem/settings.json` 中更换提供商。**'],
        numberedItems: [
          '启动本地服务（如 Ollama 或 LM Studio）并加载模型。',
          '将 `CLAUDE_MEM_PROVIDER` 设为 `openai-compatible`。',
          '将 `CLAUDE_MEM_OPENAI_COMPAT_PRESET` 设为 `ollama`、`lmstudio`、`vllm` 或 `rapidmlx`。',
          '在 `CLAUDE_MEM_OPENAI_COMPAT_MODEL` 中填写服务端显示的模型 ID。',
          '重启工作进程，确认出现新的记录。',
        ],
        callouts: [
          {
            type: 'note',
            text: '据[提供商文档](https://docs.claude-mem.ai/usage/openai-compatible-provider)，缺少模型 ID 时本地提供商会被视为未配置，请求会转给 Claude。同一页面称 Claude-Mem 默认假设上下文窗口为 131,072 个 token；如果你的模型更小，请设置 `CLAUDE_MEM_OBSERVER_CONTEXT_WINDOW`。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**数据库留在你的电脑上，需要总结的文本则发给所配置的提供商。** 初始设置下是 Claude 模型，安装指南称这会占用你的 Claude 套餐额度。',
          '使用情况分析以随机安装 ID 发送到 PostHog。字段见[遥测页面](https://docs.claude-mem.ai/telemetry)；`npx claude-mem telemetry disable` 或环境变量 `DO_NOT_TRACK` 可以关闭。',
          '工具还会每天检查作者推送的版本并安装。将 `CLAUDE_MEM_AUTO_UPDATE` 设为 `false` 可停止（[自动更新](https://docs.claude-mem.ai/auto-update)）。',
          '本地工作进程监听 `127.0.0.1`。配置指南称，若未设置 `CLAUDE_MEM_LOCAL_API_TOKEN`，能连到它的任何进程都会被信任，多用户电脑需留意。',
          '自 17.19.0 起默认开启密钥脱敏。它按模式匹配，公告称无法保证捕获所有密钥。',
        ],
        callouts: [
          {
            type: 'note',
            text: '隐私政策称，只有开启云同步，记忆才会离开设备。请结合提供商和分析设置一起阅读，它们是另外的数据路径。PromptQuorum 未检查网络流量。',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格',
        content: ['**开源引擎免费；托管服务以美元计费。**'],
        columns: ['方案', '价格', '增加的功能'],
        rows: [
          {
            '方案': '开源版',
            '价格': '免费',
            '增加的功能': '本机记忆与搜索',
          },
          {
            '方案': 'Cloud Sync',
            '价格': '每月 $12 或每年 $99',
            '增加的功能': '跨设备同步；月付可试用30天',
          },
          {
            '方案': '托管观察模型',
            '价格': '每月 $30 起',
            '增加的功能': '由 cmem.ai 运行记笔记的模型',
          },
          {
            '方案': 'TeamBrain',
            '价格': '每席每月 $49',
            '增加的功能': '团队共享记忆，至少两席',
          },
        ],
        note: '价格来自 [cmem.ai/pricing](https://cmem.ai/pricing)，2026年12月25日查阅，结账时可能加税。使用自有提供商的模型费用另计。README 还提到，CMEM 是第三方创建、并获 Claude-Mem 作者官方认可的加密代币；软件与代币是两回事。',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['工具', '许可证', '主要区别'],
        rows: [
          {
            '工具': '[LongMemory](/zh/power-local-llm/longmemory-review)',
            '许可证': 'Apache-2.0',
            '主要区别': '供多种 AI 工具使用的自托管记忆库',
          },
          {
            '工具': '[Cognee](/zh/power-local-llm/cognee-review)',
            '许可证': 'Apache-2.0',
            '主要区别': '构建知识图谱，支持 Docker 自托管',
          },
          {
            '工具': '[Letta](/zh/power-local-llm/letta-review)',
            '许可证': 'Apache 2.0',
            '主要区别': '构建长期记忆代理的框架',
          },
          {
            '工具': '[Screenpipe](/zh/power-local-llm/screenpipe-review)',
            '许可证': '源码可见',
            '主要区别': '记录屏幕和声音，而非代理调用',
          },
        ],
        note: '希望记忆跟随编程代理时适合用 Claude-Mem；要自建代理或搜索屏幕内容，可考虑其他工具。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Claude-Mem 能用中文记笔记吗？',
            a: '可以。使用 `code--zh` 模式后，观察记录和摘要为中文；全部代码见[模式页面](https://docs.claude-mem.ai/modes)。修改后请重启代理。',
          },
          {
            q: '必须注册云账户吗？',
            a: '不必。价格页面称引擎无需 Cloud Sync 即可运行。安装程序可能询问工作邮箱用于产品消息，按回车即可跳过。',
          },
          {
            q: '怎样让某段文字不被自动记录？',
            a: '用 `<private>` 标签包住。README 称这类内容在存储、搜索和同步前会被删除；对本地工作进程的主动保存则保留原文。',
          },
          {
            q: '如何卸载？',
            a: '运行 `npx claude-mem uninstall` 删除启动器；安装指南称终端配置需自行修改。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Claude-Mem 适合每天使用编程代理、厌倦反复交代项目背景的人。它开源，数据库在本机，也支持本地模型服务。需要注意初始配置：云端 Claude 撰写笔记，分析和自动更新处于开启状态，版本发布也非常频繁。处理机密代码时，请先改好这些设置。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Claude-Mem 仓库与 README](https://github.com/thedotmack/claude-mem)：功能、安装、许可证。',
          '[配置](https://docs.claude-mem.ai/configuration)与[OpenAI 兼容提供商](https://docs.claude-mem.ai/usage/openai-compatible-provider)：默认值与本地配置。',
          '[遥测](https://docs.claude-mem.ai/telemetry)与[自动更新](https://docs.claude-mem.ai/auto-update)。',
          '[安全公告 GHSA-w94x-f842-fvjv](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv)，2026年12月24日发布。',
          'cmem.ai 的[价格](https://cmem.ai/pricing)、[隐私](https://cmem.ai/privacy)和[条款](https://cmem.ai/terms)。',
          '[GitHub 发布页](https://github.com/thedotmack/claude-mem/releases)：17.20.5，2026年12月25日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Screenpipe 评测](/zh/power-local-llm/screenpipe-review)',
          '[Ollama 评测](/zh/power-local-llm/ollama-review)',
          '[LM Studio 评测](/zh/power-local-llm/lm-studio-review)',
          '[本地 AI 软件目录](/zh/directory)',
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
    heroImage: '/images/claude-mem-review-hero-ko.webp',
    title: 'Claude-Mem 리뷰: 기억은 기본적으로 Claude가 씁니다',
    seoTitle: 'Claude-Mem 리뷰: 기억은 기본적으로 Claude가 작성',
    intro: 'Claude-Mem은 Alex Newman이 Claude Code, Codex, Cursor 같은 코딩 에이전트용으로 만든 오픈소스 기억 도구입니다. 에이전트가 일하는 동안 두 번째 모델이 노트를 작성하고 다음 세션에 짧은 색인을 넘깁니다. 이 리뷰는 [프로젝트 저장소](https://github.com/thedotmack/claude-mem), 문서, [cmem.ai](https://cmem.ai) 페이지를 2026년 12월 25일에 읽고 작성했으며, PromptQuorum은 Claude-Mem을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Claude-Mem은 기억을 내 컴퓨터에 저장하지만, 설정을 바꾸지 않으면 Claude 모델이 작성합니다. Ollama 설정, 원격 측정, 가격과 한계를 정리했습니다.',
    twitterDescription: 'Claude-Mem 리뷰: 기억은 내 디스크에 있지만 기본 작성자는 Claude입니다. 로컬 설정, 원격 측정, 가격을 정리했습니다.',
    audience: '세션을 넘어 이어지는 기억이 필요하고, 작업 내용이 어디로 가는지, 무엇이 로컬에서 돌고 무엇이 유료인지 알아야 하는 코딩 에이전트 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Claude-Mem 리뷰',
    targetKeywords: [
      'claude-mem 리뷰',
      'claude mem github',
      'claude-mem ollama',
      'claude-mem 로컬 모델',
      'claude code 기억 플러그인',
      'claude-mem 원격 측정',
      'claude-mem 가격',
    ],
    current_models_mentioned: ['Claude'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Claude-Mem은 코딩 에이전트에 세션 간 기억을 제공하고 내 컴퓨터의 SQLite 데이터베이스에 저장합니다.** **노트를 쓰는 모델은 기본값이 Claude이며, 로컬 모델 전환은 직접 설정해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Claude-Mem을 로컬 모델로 쓸 수 있습니까?',
        answer: '가능합니다. [제공자 문서](https://docs.claude-mem.ai/usage/openai-compatible-provider)에는 API 키가 필요 없는 Ollama, LM Studio, vLLM, Rapid-MLX 프리셋이 있습니다. 설정 파일에 제공자와 모델 ID를 지정합니다.',
        bullets: [
          '노트와 요약은 내 컴퓨터의 `~/.claude-mem`에 저장됩니다.',
          '의미 검색에는 처음 사용할 때 내려받는 로컬 모델을 씁니다.',
          '로컬 설정은 노트 작성자를 바꿀 뿐, 에이전트가 실행되는 위치는 바꾸지 않습니다.',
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
        label: 'Claude-Mem이란?',
        anchor: 'what-is-claude-mem',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '로컬 모델 사용',
        anchor: 'local-model',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '가격',
        anchor: 'pricing',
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
            text: 'Claude-Mem은 코딩 에이전트의 작업을 기록하고 유용한 부분을 다음 세션에 넘기는 오픈소스 도구입니다.',
          },
          {
            type: 'plain-terms',
            text: '코딩 도우미 옆의 서기와 같아서, 프로젝트 설명을 매일이 아니라 한 번만 하면 됩니다.',
          },
        ],
        items: [
          '최신 버전: 17.20.5, 2026년 12월 25일 공개.',
          '라이선스: Apache-2.0, 소스는 GitHub에 있습니다.',
          '비용: 엔진은 무료이고 기기 간 동기화는 유료입니다.',
          '에이전트: README는 Claude Code, Codex, Cursor, OpenCode 외 11개의 자동 기록을 안내합니다.',
          '운영체제: 문서는 macOS, Linux, Windows를 다룹니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 프로젝트의 저장소, 문서, 웹사이트에 근거합니다. PromptQuorum은 설치나 측정을 하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Claude-Mem 설치 전에',
        content: '**Claude-Mem은 도구 호출을 지켜보므로 첫 세션 전에 어디로 전송되는지 확인하십시오.**',
        items: [
          '첫 화면에서 앞세우지 않는 점: [설정 가이드](https://docs.claude-mem.ai/configuration)상 기억 작성의 기본 제공자는 `claude`이며, README에 따르면 사용 분석과 자동 업데이트가 기본으로 켜져 있습니다.',
          '알려진 한계: Copilot CLI, Goose, Roo Code, Warp, Zed, Amp는 기억을 검색할 수 있지만 해당 세션은 기록되지 않습니다.',
          '주의: [보안 권고](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv)에 따르면 17.19.0 이전 버전은 기본 설치에서 비밀 값을 평문으로 저장하고 전송했습니다. 업데이트하고, 기록됐을 수 있는 인증 정보는 교체하십시오.',
          '대안: [LongMemory](/ko/power-local-llm/longmemory-review), [Cognee](/ko/power-local-llm/cognee-review), [Letta](/ko/power-local-llm/letta-review).',
          '이 페이지가 더하는 것: 로컬 설정, 기본 데이터 경로, 가격을 한곳에 모았습니다.',
        ],
        note: '출처는 2026년 12월 25일에 확인했습니다.',
      },
      overview: {
        id: 'what-is-claude-mem',
        title: 'Claude-Mem이란?',
        content: [
          '**Claude-Mem은 에이전트의 작업을 짧고 검색 가능한 관찰 기록으로 바꾸는 플러그인 겸 로컬 백그라운드 서비스입니다.** 훅이 각 도구 호출을 작은 워커에 전달하고, 두 번째 에이전트가 노트를 쓰며, 다음 세션은 간결한 색인으로 시작합니다. 세부 내용은 요청할 때만 불러옵니다.',
          '워커가 제공하는 My Work라는 브라우저 화면에서 요청, 저장된 기억, 설정을 볼 수 있습니다. 에이전트는 MCP(Model Context Protocol) 도구로 기억을 검색합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**Claude-Mem은 터미널 명령 하나로 설치하며, 더블클릭으로 쓰는 앱이 아닙니다.**'],
        columns: ['방법', '받는 법'],
        rows: [
          {
            '방법': '모든 운영체제',
            '받는 법': '`npx claude-mem install`',
          },
          {
            '방법': 'Claude Code 플러그인',
            '받는 법': '`/plugin marketplace add thedotmack/claude-mem`',
          },
          {
            '방법': '웹사이트',
            '받는 법': '[cmem.ai](https://cmem.ai)',
          },
          {
            '방법': '문서',
            '받는 법': '[docs.claude-mem.ai](https://docs.claude-mem.ai/installation)',
          },
          {
            '방법': '개인정보 처리방침',
            '받는 법': '[cmem.ai/privacy](https://cmem.ai/privacy)',
          },
          {
            '방법': '소스 코드',
            '받는 법': '[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)',
          },
        ],
        note: 'Node.js 20.19 이상의 20 계열 또는 22.12 이상과 Bun(없으면 설치 프로그램이 추가)이 필요합니다. README에 따르면 `npm install -g claude-mem`은 라이브러리만 설치합니다.',
      },
      localModel: {
        id: 'local-model',
        title: '로컬 모델 사용',
        content: ['**내 컴퓨터의 모델이 기억을 쓰게 하려면 `~/.claude-mem/settings.json`에서 제공자를 바꿉니다.**'],
        numberedItems: [
          'Ollama나 LM Studio 같은 로컬 서버를 실행하고 모델을 불러옵니다.',
          '`CLAUDE_MEM_PROVIDER`를 `openai-compatible`로 설정합니다.',
          '`CLAUDE_MEM_OPENAI_COMPAT_PRESET`을 `ollama`, `lmstudio`, `vllm`, `rapidmlx` 중 하나로 설정합니다.',
          '`CLAUDE_MEM_OPENAI_COMPAT_MODEL`에 서버가 표시하는 모델 ID를 입력합니다.',
          '워커를 다시 시작하고 새 기록이 생기는지 확인합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '[제공자 문서](https://docs.claude-mem.ai/usage/openai-compatible-provider)에 따르면 모델 ID가 없으면 로컬 제공자는 미설정으로 간주되어 요청이 Claude로 넘어갑니다. 같은 문서는 컨텍스트 창을 131,072 토큰으로 가정한다고 밝히므로, 모델이 더 작으면 `CLAUDE_MEM_OBSERVER_CONTEXT_WINDOW`를 설정하십시오.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**데이터베이스는 내 컴퓨터에 남지만, 요약할 텍스트는 설정한 제공자에게 전송됩니다.** 초기 설정에서는 Claude 모델이며, 설치 가이드에 따르면 Claude 요금제 사용량을 함께 씁니다.',
          '사용 분석은 무작위 설치 ID와 함께 PostHog로 전송됩니다. 항목은 [원격 측정 페이지](https://docs.claude-mem.ai/telemetry)에 있으며 `npx claude-mem telemetry disable` 또는 `DO_NOT_TRACK` 변수로 끌 수 있습니다.',
          '또한 하루 한 번 개발자가 지정한 버전을 확인해 설치합니다. `CLAUDE_MEM_AUTO_UPDATE`를 `false`로 하면 중단됩니다([자동 업데이트](https://docs.claude-mem.ai/auto-update)).',
          '로컬 워커는 `127.0.0.1`에서 대기합니다. 설정 가이드에 따르면 `CLAUDE_MEM_LOCAL_API_TOKEN`을 설정하지 않으면 접속 가능한 모든 프로세스를 신뢰하므로, 여러 사용자가 쓰는 컴퓨터에서는 중요합니다.',
          '비밀 값 가리기는 17.19.0부터 기본으로 켜져 있습니다. 패턴 방식이라 권고문은 모두 잡아낸다고 보장하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개인정보 처리방침은 클라우드 동기화를 켤 때만 기억이 기기를 벗어난다고 설명합니다. 제공자 설정과 분석 설정은 별도의 경로이므로 함께 읽으십시오. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격',
        content: ['**오픈소스 엔진은 무료이며, 호스팅 서비스는 미국 달러로 청구됩니다.**'],
        columns: ['요금제', '가격', '추가 기능'],
        rows: [
          {
            '요금제': '오픈소스',
            '가격': '무료',
            '추가 기능': '내 컴퓨터의 기억과 검색',
          },
          {
            '요금제': 'Cloud Sync',
            '가격': '월 $12 또는 연 $99',
            '추가 기능': '기기 간 동기화, 월 요금제는 30일 체험',
          },
          {
            '요금제': '호스팅 관찰 모델',
            '가격': '월 $30부터',
            '추가 기능': '노트 작성 모델을 cmem.ai가 실행',
          },
          {
            '요금제': 'TeamBrain',
            '가격': '좌석당 월 $49',
            '추가 기능': '팀 공유 기억, 최소 2석',
          },
        ],
        note: '가격은 [cmem.ai/pricing](https://cmem.ai/pricing)을 2026년 12월 25일에 확인한 값입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 직접 쓰는 제공자의 모델 사용료는 별도입니다. README에는 제3자가 만든 암호화폐 토큰 CMEM을 Claude-Mem 개발자가 공식적으로 지지한다는 내용도 있으며, 소프트웨어와 토큰은 별개입니다.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: ['도구', '라이선스', '주요 차이'],
        rows: [
          {
            '도구': '[LongMemory](/ko/power-local-llm/longmemory-review)',
            '라이선스': 'Apache-2.0',
            '주요 차이': '여러 AI 도구용 셀프호스팅 기억 저장소',
          },
          {
            '도구': '[Cognee](/ko/power-local-llm/cognee-review)',
            '라이선스': 'Apache-2.0',
            '주요 차이': '지식 그래프 구축, Docker 셀프호스팅',
          },
          {
            '도구': '[Letta](/ko/power-local-llm/letta-review)',
            '라이선스': 'Apache 2.0',
            '주요 차이': '장기 기억 에이전트용 프레임워크',
          },
          {
            '도구': '[Screenpipe](/ko/power-local-llm/screenpipe-review)',
            '라이선스': '소스 공개형',
            '주요 차이': '에이전트 호출이 아닌 화면과 음성 기록',
          },
        ],
        note: '기억이 코딩 에이전트를 따라다녀야 한다면 Claude-Mem이 맞습니다. 직접 에이전트를 만들거나 화면 내용을 검색하려면 다른 도구를 살펴보십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Claude-Mem이 한국어로 노트를 쓸 수 있습니까?',
            a: '가능합니다. `code--ko` 모드를 쓰면 관찰 기록과 요약이 한국어로 작성됩니다. 코드 목록은 [모드 페이지](https://docs.claude-mem.ai/modes)에 있습니다. 변경 후 에이전트를 다시 시작하십시오.',
          },
          {
            q: '클라우드 계정을 만들어야 합니까?',
            a: '아닙니다. 가격 페이지에 따르면 엔진은 Cloud Sync 없이 동작합니다. 설치 프로그램이 제품 소식용 업무 이메일을 물을 수 있는데 Enter로 건너뛸 수 있습니다.',
          },
          {
            q: '자동 기록에서 특정 글을 빼려면?',
            a: '`<private>` 태그로 감싸십시오. README에 따르면 해당 부분은 저장, 검색, 동기화 전에 제거됩니다. 로컬 워커에 명시적으로 저장한 내용은 보낸 그대로 남습니다.',
          },
          {
            q: '삭제하려면?',
            a: '`npx claude-mem uninstall`이 실행기를 제거합니다. 설치 가이드에 따르면 셸 설정은 직접 수정해야 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Claude-Mem은 매일 코딩 에이전트를 쓰며 프로젝트 설명을 반복하기 지친 사람에게 어울립니다. 오픈소스이고 데이터베이스가 내 컴퓨터에 있으며 로컬 모델 서버도 지원합니다. 걸림돌은 초기 설정입니다. 클라우드의 Claude가 노트를 쓰고, 분석과 자동 업데이트가 켜져 있으며, 새 버전이 매우 자주 나옵니다. 기밀 코드를 다룬다면 이 설정부터 바꾸십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Claude-Mem 저장소와 README](https://github.com/thedotmack/claude-mem): 기능, 설치, 라이선스.',
          '[설정](https://docs.claude-mem.ai/configuration)과 [OpenAI 호환 제공자](https://docs.claude-mem.ai/usage/openai-compatible-provider): 기본값과 로컬 설정.',
          '[원격 측정](https://docs.claude-mem.ai/telemetry)과 [자동 업데이트](https://docs.claude-mem.ai/auto-update).',
          '[보안 권고 GHSA-w94x-f842-fvjv](https://github.com/thedotmack/claude-mem/security/advisories/GHSA-w94x-f842-fvjv), 2026년 12월 24일 공개.',
          'cmem.ai의 [가격](https://cmem.ai/pricing), [개인정보](https://cmem.ai/privacy), [약관](https://cmem.ai/terms).',
          '[GitHub 릴리스](https://github.com/thedotmack/claude-mem/releases): 17.20.5, 2026년 12월 25일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Screenpipe 리뷰](/ko/power-local-llm/screenpipe-review)',
          '[Ollama 리뷰](/ko/power-local-llm/ollama-review)',
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review)',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
