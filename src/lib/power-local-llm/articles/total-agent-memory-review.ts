// total-agent-memory Review — local memory server (MCP) for AI coding agents (Vitalii Cherepanov)
// Slug: total-agent-memory-review. Companion to: claude-mem-review, longmemory-review, remynd-review.
// Sources (all read 2026-12-25, no hands-on testing): totalmemory.dev (home, docs/concepts/privacy, privacy, pricing),
// github.com/vbcherepanov/total-agent-memory (README, changelog, release v15.1.0 of 2026-12-24).
// Paid support is mentioned without figures: no dollar amounts, no currency localisation. No founder badge. No hero image (owner rule).

import { authorPerson } from '@/lib/author'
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
    originalSource: 'https://totalmemory.dev',
    nugget: {
      angle: 'What the capture hooks write to disk',
      fact: 'The Claude Code capture hooks write prompts, tool output and transcript extractions to disk; secrets are redacted by patterns, which the documentation calls a safety net and not a guarantee.',
      sourceUrl: 'https://totalmemory.dev/docs/concepts/privacy',
      readDate: '2026-12-25',
    },
    title: 'total-agent-memory Review: What Its Capture Hooks Store',
    seoTitle: 'total-agent-memory Review: What Its Capture Hooks Store',
    intro: '[total-agent-memory](https://totalmemory.dev) is an open-source memory server for AI coding agents, written by Vitalii Cherepanov. It stores decisions, fixes and project facts on your machine and returns them through the Model Context Protocol (MCP). This review is based on the official website, documentation and GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'total-agent-memory gives coding agents a local, MIT-licensed memory over MCP. Its capture hooks write prompts and tool output to disk. What to check first.',
    twitterDescription: 'total-agent-memory review: open-source local memory for coding agents over MCP, what its hooks store and what to check before installing.',
    audience: 'Developers who use Claude Code, Codex CLI, Cursor or another MCP client and want to know what a memory server keeps before they install it.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'total-agent-memory review',
    targetKeywords: [
      'total-agent-memory review',
      'total-agent-memory MCP',
      'Claude Code memory',
      'local agent memory server',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**total-agent-memory is a free, MIT-licensed memory server that lets coding agents recall earlier decisions from a local SQLite-based store.** **If you enable the Claude Code capture hooks, your prompts and tool output are written to disk; secret redaction is, in the project’s words, not a guarantee.**',
    quickAnswerTop: {
      en: {
        question: 'Does total-agent-memory need a cloud service?',
        answer: 'No, according to the documentation. Embeddings and reranking run locally and the default profile makes no language model call when saving or searching. Cloud providers receive text only if you configure them.',
        bullets: [
          'License: MIT; paid support for teams is offered separately.',
          'Needs Python 3.11 or newer; no GPU, the maker says.',
          'First start downloads about 370 MB of models.',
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
        label: 'What Is total-agent-memory?',
        anchor: 'what-is-total-agent-memory',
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
        label: 'Features the Maker Describes',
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
            text: 'total-agent-memory is a local MCP memory server that gives AI coding agents a searchable record of earlier sessions.',
          },
          {
            type: 'plain-terms',
            text: 'You tell your coding agent to remember a decision; in a later session it can look it up instead of asking you again.',
          },
        ],
        items: [
          'Version: 15.1.0, released 24 December 2026 on GitHub, so no stale-project warning applies.',
          'License: MIT, open source.',
          'Maintainer: one independent developer, according to the project.',
          'Price: the software is free; paid team support exists.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the maker’s pages and repository. PromptQuorum has not run total-agent-memory, so recall quality, speed and redaction are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Not obvious at first:** with the capture hooks, prompts and tool output are stored on disk, not only the things you ask it to remember.',
          '**Secrets:** the documentation says redaction is pattern-based and cannot catch every secret; do not ask the agent to remember credentials.',
          '**Upgrades:** the changelog for 15.0.0 says to back up the database before upgrading, because schema migrations run on first start.',
          '**When an alternative fits:** look at [claude-mem](/power-local-llm/claude-mem-review) if you want to compare another memory tool for coding sessions and what each one stores.',
          '**What this page adds:** what gets written, what leaves the machine and what we could not check.',
        ],
      },
      overview: {
        id: 'what-is-total-agent-memory',
        title: 'What Is total-agent-memory?',
        content: [
          '**total-agent-memory keeps each store in one directory built around a SQLite database, by default `~/.tam/`, and serves it to MCP clients.** According to the README, recall combines full-text search, local embeddings, fuzzy matching and a knowledge graph, then reranks the results locally.',
          'The maker says the same package can run as a team server with separate personal, department and company areas, roles and an audit trail.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**The project offers several install channels; the Python package is a short route.**'],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Python package',
            'How to get it': '`pip install total-agent-memory`, then `tam setup`',
          },
          {
            Option: 'Other channels',
            'How to get it': 'pipx, uvx, npx connector, Docker, Claude Code or Codex plugin',
          },
          {
            Option: 'Source',
            'How to get it': '[GitHub repository](https://github.com/vbcherepanov/total-agent-memory)',
          },
          {
            Option: 'Website',
            'How to get it': '[totalmemory.dev](https://totalmemory.dev)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[website policy](https://totalmemory.dev/privacy); [software data flow](https://totalmemory.dev/docs/concepts/privacy)',
          },
          {
            Option: 'Paid support',
            'How to get it': '[Team plans](https://totalmemory.dev/pricing)',
          },
        ],
        note: 'According to the README, the setup wizard detects Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline and OpenCode, and `tam setup --dry-run` shows the changes without writing them.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**You need Python 3.11 or newer; according to the documentation no GPU, account or API key is required.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'CI tests Ubuntu, Windows and macOS',
          },
          {
            Item: 'Python',
            'What the sources say': '3.11 or newer',
          },
          {
            Item: 'Model download',
            'What the sources say': 'About 370 MB on first start',
          },
          {
            Item: 'Disk',
            'What the sources say': 'About 2 GB free, per the quick start',
          },
          {
            Item: 'RAM',
            'What the sources say': 'No minimum found',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features the Maker Describes',
        items: [
          '**Memory types.** Decisions, solutions, facts, errors and session summaries.',
          '**Hybrid recall.** Full-text, embedding, fuzzy and graph results fused and reranked locally.',
          '**Time-aware facts.** Facts can carry validity periods and newer values can retire older ones.',
          '**Client setup.** A wizard registers the server with supported coding agents.',
          '**Team mode.** A gateway with separate areas, roles, authorship and an audit trail.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The documentation states there is no account, no telemetry and no analytics in the software.** The Claude Code hooks write prompts, tool output and transcript extractions into the local store; according to the project, since 14.6.0 a redaction step removes known key and token patterns before writing, and version 15.1.0 drops the content of sensitive files such as `.env`.',
          'Network traffic includes the first model download from Hugging Face or a fallback storage, a weekly update check that can be turned off with `TAM_UPDATE_CHECK=0`, and any cloud model or embedding provider you choose to configure.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements. PromptQuorum has not inspected the code or traffic. Treat the store folder as sensitive data and check your employer’s or client’s rules before capturing prompts.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers using coding agents daily** who want memory kept on their own machine.',
          '**People who want to inspect or change the code**, since it is MIT-licensed.',
          '**Not for** work where prompts must never be written to disk, unless you leave the capture hooks off.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Recall quality.** Benchmark figures on the site and README are measured by the developer and were not reproduced.',
          '**Redaction.** Which secrets slip through was not tested.',
          '**Long-term upkeep.** The project describes a single maintainer with no company behind it.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'License', 'Key difference'],
        rows: [
          {
            App: '[claude-mem](/power-local-llm/claude-mem-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'Apache-2.0',
            'Key difference': 'Memory across coding sessions; compare what it captures',
          },
          {
            App: '[LongMemory](/power-local-llm/longmemory-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'Apache-2.0',
            'Key difference': 'Another local memory project for agents',
          },
          {
            App: '[ReMynd](/power-local-llm/remynd-review)',
            Platforms: 'Mac, Windows',
            License: 'Proprietary',
            'Key difference': 'Records your activity and adds context to assistants; closed source',
          },
        ],
        note: 'These tools overlap but work differently. None was tested against total-agent-memory.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is total-agent-memory free?',
            a: 'The software is MIT-licensed and free. The website lists paid support plans for teams.',
          },
          {
            q: 'Which agents can use it?',
            a: 'Any MCP client, according to the README. The setup wizard names Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline and OpenCode.',
          },
          {
            q: 'Where is the memory stored?',
            a: 'In `~/.tam/` by default; the `TAM_MEMORY_DIR` variable changes the location.',
          },
          {
            q: 'Can it work offline?',
            a: 'After the models are downloaded, the default profile is described as working without language model calls. Turn off the update check if no traffic is allowed.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'total-agent-memory is worth a look if you want coding agents to remember decisions without a cloud account and you are comfortable with a command-line install. Decide first whether the capture hooks belong on your machine, back up before upgrades and treat the store as sensitive. Recall quality was not tested here.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[totalmemory.dev](https://totalmemory.dev), read 25 December 2026.',
          '[Software data flow](https://totalmemory.dev/docs/concepts/privacy): hooks, redaction and network traffic.',
          '[GitHub repository](https://github.com/vbcherepanov/total-agent-memory): README, licence and changelog.',
          '[Release list](https://github.com/vbcherepanov/total-agent-memory/releases): version 15.1.0 and date.',
          '[Website privacy policy](https://totalmemory.dev/privacy): controller name.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[claude-mem](/power-local-llm/claude-mem-review) — a memory tool for coding sessions.',
          '[LongMemory](/power-local-llm/longmemory-review) — a local memory project for agents.',
          '[ReMynd](/power-local-llm/remynd-review) — an activity recorder that feeds assistants.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'total-agent-memory Review: What Its Capture Hooks Store',
      description: 'total-agent-memory gives coding agents a local, MIT-licensed memory over MCP. Its capture hooks write prompts and tool output to disk. What to check first.',
      url: 'https://www.promptquorum.com/power-local-llm/total-agent-memory-review',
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
        audienceType: 'Developers who use AI coding agents',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'total-agent-memory',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Agent memory',
        },
        {
          '@type': 'Thing',
          name: 'AI coding agents',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/total-agent-memory-review',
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
          name: 'total-agent-memory Review',
          item: 'https://www.promptquorum.com/power-local-llm/total-agent-memory-review',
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
    title: 'total-agent-memory Test: Was die Capture-Hooks speichern',
    seoTitle: 'total-agent-memory Test: Was die Capture-Hooks speichern',
    intro: '[total-agent-memory](https://totalmemory.dev) ist ein quelloffener Gedächtnisserver für KI-Coding-Agenten von Vitalii Cherepanov. Er speichert Entscheidungen, Lösungen und Projektfakten auf Ihrem Rechner und liefert sie über das Model Context Protocol (MCP). Diese Rezension stützt sich auf Website, Dokumentation und GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'total-agent-memory gibt Coding-Agenten per MCP ein lokales MIT-Gedächtnis. Die Hooks schreiben Prompts und Tool-Ausgaben auf die Platte. Was zu prüfen ist.',
    twitterDescription: 'total-agent-memory: quelloffenes lokales Gedächtnis für Coding-Agenten per MCP, was die Hooks speichern und was vor der Installation zu prüfen ist.',
    audience: 'Für Entwickler mit Claude Code, Codex CLI, Cursor oder einem anderen MCP-Client, die vor der Installation wissen wollen, was ein Gedächtnisserver behält.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'total-agent-memory Test',
    targetKeywords: [
      'total-agent-memory Test',
      'total-agent-memory MCP',
      'Claude Code Gedächtnis',
      'lokaler Memory-Server für Agenten',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**total-agent-memory ist ein kostenloser Gedächtnisserver unter MIT-Lizenz, mit dem Coding-Agenten frühere Entscheidungen aus einem lokalen SQLite-basierten Speicher abrufen.** **Wenn Sie die Capture-Hooks für Claude Code aktivieren, landen Prompts und Tool-Ausgaben auf der Platte; die Schwärzung von Geheimnissen ist laut Projekt keine Garantie.**',
    quickAnswerTop: {
      de: {
        question: 'Braucht total-agent-memory einen Cloud-Dienst?',
        answer: 'Laut Dokumentation nein. Embeddings und Reranking laufen lokal, und das Standardprofil ruft beim Speichern und Suchen kein Sprachmodell auf. Cloud-Anbieter erhalten Text nur, wenn Sie sie einrichten.',
        bullets: [
          'Lizenz: MIT; bezahlter Support für Teams wird getrennt angeboten.',
          'Benötigt Python 3.11 oder neuer, laut Anbieter keine GPU.',
          'Beim ersten Start werden etwa 370 MB Modelle geladen.',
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
        label: 'Was ist total-agent-memory?',
        anchor: 'what-is-total-agent-memory',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen laut Anbieter',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
        label: 'Konkurrenten und Alternativen',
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
            text: 'total-agent-memory ist ein lokaler MCP-Gedächtnisserver, der KI-Coding-Agenten ein durchsuchbares Protokoll früherer Sitzungen gibt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie bitten Ihren Coding-Agenten, sich eine Entscheidung zu merken; in einer späteren Sitzung kann er sie nachschlagen, statt erneut zu fragen.',
          },
        ],
        items: [
          'Version: 15.1.0, am 24. Dezember 2026 auf GitHub veröffentlicht, daher keine Veraltet-Warnung.',
          'Lizenz: MIT, quelloffen.',
          'Pflege: laut Projekt ein einzelner unabhängiger Entwickler.',
          'Preis: Die Software ist kostenlos; es gibt bezahlten Team-Support.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind die Seiten und das Repository des Anbieters. PromptQuorum hat die Software nicht ausgeführt; Abrufqualität, Tempo und Schwärzung sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Nicht sofort ersichtlich:** Mit den Capture-Hooks werden Prompts und Tool-Ausgaben gespeichert, nicht nur das, was Sie merken lassen.',
          '**Geheimnisse:** Laut Dokumentation arbeitet die Schwärzung mit Mustern und erkennt nicht jedes Geheimnis; lassen Sie den Agenten keine Zugangsdaten speichern.',
          '**Updates:** Das Änderungsprotokoll zu 15.0.0 rät, die Datenbank vorher zu sichern, weil beim ersten Start Schema-Migrationen laufen.',
          '**Wann eine Alternative passt:** [claude-mem](/de/power-local-llm/claude-mem-review) ansehen, wenn Sie ein weiteres Gedächtniswerkzeug für Coding-Sitzungen vergleichen wollen.',
          '**Was diese Seite ergänzt:** was geschrieben wird, was den Rechner verlässt und was wir nicht prüfen konnten.',
        ],
      },
      overview: {
        id: 'what-is-total-agent-memory',
        title: 'Was ist total-agent-memory?',
        content: [
          '**total-agent-memory legt jeden Speicher in einem Verzeichnis rund um eine SQLite-Datenbank ab, standardmäßig `~/.tam/`, und stellt ihn MCP-Clients bereit.** Laut README kombiniert der Abruf Volltextsuche, lokale Embeddings, unscharfe Suche und einen Wissensgraphen und sortiert die Treffer lokal neu.',
          'Laut Anbieter kann dasselbe Paket als Team-Server mit getrennten Bereichen für Person, Abteilung und Firma, Rollen und Audit-Protokoll laufen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: ['**Das Projekt bietet mehrere Installationswege; ein kurzer ist das Python-Paket.**'],
        columns: ['Option', 'So bekommen Sie es'],
        rows: [
          {
            Option: 'Python-Paket',
            'So bekommen Sie es': '`pip install total-agent-memory`, dann `tam setup`',
          },
          {
            Option: 'Weitere Wege',
            'So bekommen Sie es': 'pipx, uvx, npx-Connector, Docker, Plugin für Claude Code oder Codex',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[GitHub-Repository](https://github.com/vbcherepanov/total-agent-memory)',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[totalmemory.dev](https://totalmemory.dev)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie es': '[Erklärung zur Website](https://totalmemory.dev/privacy); [Datenfluss der Software](https://totalmemory.dev/docs/concepts/privacy)',
          },
          {
            Option: 'Bezahlter Support',
            'So bekommen Sie es': '[Team-Tarife](https://totalmemory.dev/pricing)',
          },
        ],
        note: 'Laut README erkennt der Assistent Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline und OpenCode, und `tam setup --dry-run` zeigt die Änderungen, ohne sie zu schreiben.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Sie brauchen Python 3.11 oder neuer; laut Dokumentation sind weder GPU noch Konto oder API-Schlüssel nötig.**',
        ],
        columns: ['Punkt', 'Was die Quellen sagen'],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'CI testet Ubuntu, Windows und macOS',
          },
          {
            Punkt: 'Python',
            'Was die Quellen sagen': '3.11 oder neuer',
          },
          {
            Punkt: 'Modell-Download',
            'Was die Quellen sagen': 'Etwa 370 MB beim ersten Start',
          },
          {
            Punkt: 'Speicherplatz',
            'Was die Quellen sagen': 'Etwa 2 GB frei laut Schnellstart',
          },
          {
            Punkt: 'RAM',
            'Was die Quellen sagen': 'Kein Mindestwert gefunden',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Anbieter',
        items: [
          '**Arten von Einträgen.** Entscheidungen, Lösungen, Fakten, Fehler und Sitzungszusammenfassungen.',
          '**Hybrider Abruf.** Volltext, Embeddings, unscharfe Treffer und Graph werden lokal zusammengeführt und neu sortiert.',
          '**Zeitbezug.** Fakten können Gültigkeitszeiträume haben, neuere Werte ältere ablösen.',
          '**Einrichtung.** Ein Assistent meldet den Server bei unterstützten Agenten an.',
          '**Team-Modus.** Ein Gateway mit getrennten Bereichen, Rollen, Urheberschaft und Audit-Protokoll.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Dokumentation hat die Software kein Konto, keine Telemetrie und keine Analyse.** Die Claude-Code-Hooks schreiben Prompts, Tool-Ausgaben und Auszüge aus Transkripten in den lokalen Speicher; laut Projekt entfernt seit 14.6.0 eine Schwärzung bekannte Schlüssel- und Token-Muster vor dem Schreiben, und 15.1.0 verwirft den Inhalt sensibler Dateien wie `.env`.',
          'Netzverkehr entsteht durch den ersten Modell-Download von Hugging Face oder einem Ausweichspeicher, eine wöchentliche Update-Prüfung, abschaltbar mit `TAM_UPDATE_CHECK=0`, und durch Cloud-Anbieter, die Sie selbst einrichten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Anbieters. PromptQuorum hat weder Code noch Datenverkehr geprüft. Behandeln Sie den Speicherordner als sensibel und klären Sie Vorgaben von Arbeitgeber oder Kunden, bevor Sie Prompts erfassen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Entwickler, die täglich mit Coding-Agenten arbeiten** und das Gedächtnis auf dem eigenen Rechner halten wollen.',
          '**Wer den Code prüfen oder ändern will**, denn er steht unter MIT-Lizenz.',
          '**Nicht geeignet**, wenn Prompts nie gespeichert werden dürfen, außer Sie lassen die Capture-Hooks aus.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Abrufqualität.** Die Benchmark-Werte auf Website und README stammen vom Entwickler und wurden nicht nachgestellt.',
          '**Schwärzung.** Welche Geheimnisse durchrutschen, wurde nicht getestet.',
          '**Langfristige Pflege.** Das Projekt nennt einen einzelnen Entwickler ohne Firma dahinter.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: ['App', 'Plattformen', 'Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[claude-mem](/de/power-local-llm/claude-mem-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'Apache-2.0',
            'Wichtigster Unterschied': 'Gedächtnis über Coding-Sitzungen hinweg; Erfassung vergleichen',
          },
          {
            App: '[LongMemory](/de/power-local-llm/longmemory-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'Apache-2.0',
            'Wichtigster Unterschied': 'Ein weiteres lokales Gedächtnisprojekt für Agenten',
          },
          {
            App: '[ReMynd](/de/power-local-llm/remynd-review)',
            Plattformen: 'Mac, Windows',
            Lizenz: 'Proprietary',
            'Wichtigster Unterschied': 'Zeichnet Ihre Aktivität auf und liefert Assistenten Kontext; nicht quelloffen',
          },
        ],
        note: 'Die Werkzeuge überschneiden sich, arbeiten aber anders. Keines wurde gegen total-agent-memory getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist total-agent-memory kostenlos?',
            a: 'Die Software steht unter MIT-Lizenz und ist kostenlos. Die Website nennt bezahlte Support-Tarife für Teams.',
          },
          {
            q: 'Welche Agenten können sie nutzen?',
            a: 'Laut README jeder MCP-Client. Der Assistent nennt Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline und OpenCode.',
          },
          {
            q: 'Wo liegt das Gedächtnis?',
            a: 'Standardmäßig in `~/.tam/`; die Variable `TAM_MEMORY_DIR` ändert den Ort.',
          },
          {
            q: 'Funktioniert sie offline?',
            a: 'Nach dem Modell-Download arbeitet das Standardprofil laut Beschreibung ohne Sprachmodell-Aufrufe. Schalten Sie die Update-Prüfung ab, wenn kein Verkehr erlaubt ist.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'total-agent-memory lohnt einen Blick, wenn Coding-Agenten sich ohne Cloud-Konto an Entscheidungen erinnern sollen und Sie mit der Kommandozeile zurechtkommen. Entscheiden Sie zuerst, ob die Capture-Hooks auf Ihren Rechner gehören, sichern Sie vor Updates und behandeln Sie den Speicher als sensibel. Die Abrufqualität wurde hier nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[totalmemory.dev](https://totalmemory.dev), gelesen am 25. Dezember 2026.',
          '[Datenfluss der Software](https://totalmemory.dev/docs/concepts/privacy): Hooks, Schwärzung und Netzverkehr.',
          '[GitHub-Repository](https://github.com/vbcherepanov/total-agent-memory): README, Lizenz und Änderungsprotokoll.',
          '[Release-Liste](https://github.com/vbcherepanov/total-agent-memory/releases): Version 15.1.0 und Datum.',
          '[Datenschutzerklärung der Website](https://totalmemory.dev/privacy): Name des Verantwortlichen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[claude-mem](/de/power-local-llm/claude-mem-review) — ein Gedächtniswerkzeug für Coding-Sitzungen.',
          '[LongMemory](/de/power-local-llm/longmemory-review) — ein lokales Gedächtnisprojekt für Agenten.',
          '[ReMynd](/de/power-local-llm/remynd-review) — ein Aktivitätsrekorder, der Assistenten versorgt.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'total-agent-memory : ce que ses hooks enregistrent',
    seoTitle: 'total-agent-memory : ce que ses hooks enregistrent',
    intro: '[total-agent-memory](https://totalmemory.dev) est un serveur de mémoire open source pour agents de code IA, écrit par Vitalii Cherepanov. Il conserve décisions, correctifs et faits de projet sur votre machine et les restitue via le Model Context Protocol (MCP). Cet avis repose sur le site, la documentation et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'total-agent-memory donne aux agents de code une mémoire locale MIT via MCP. Ses hooks écrivent prompts et sorties d’outils sur le disque. À vérifier avant.',
    twitterDescription: 'total-agent-memory : mémoire locale open source pour agents de code via MCP, ce que ses hooks stockent et quoi vérifier avant d’installer.',
    audience: 'Pour les développeurs utilisant Claude Code, Codex CLI, Cursor ou un autre client MCP qui veulent savoir ce qu’un serveur de mémoire garde avant de l’installer.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'total-agent-memory avis',
    targetKeywords: [
      'total-agent-memory avis',
      'total-agent-memory MCP',
      'mémoire Claude Code',
      'serveur de mémoire local pour agents',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**total-agent-memory est un serveur de mémoire gratuit sous licence MIT qui permet aux agents de code de retrouver des décisions antérieures dans un stockage local basé sur SQLite.** **Si vous activez les hooks de capture de Claude Code, vos prompts et sorties d’outils sont écrits sur le disque ; le masquage des secrets n’est pas, selon le projet, une garantie.**',
    quickAnswerTop: {
      fr: {
        question: 'total-agent-memory a-t-il besoin d’un service cloud ?',
        answer: 'Non, selon la documentation. Les embeddings et le reclassement s’exécutent en local et le profil par défaut n’appelle aucun modèle de langage à l’enregistrement ni à la recherche. Un fournisseur cloud ne reçoit du texte que si vous le configurez.',
        bullets: [
          'Licence : MIT ; un support payant pour les équipes est proposé à part.',
          'Python 3.11 ou plus récent ; pas de GPU, selon l’auteur.',
          'Le premier démarrage télécharge environ 370 Mo de modèles.',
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
        label: 'Qu’est-ce que total-agent-memory ?',
        anchor: 'what-is-total-agent-memory',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions décrites par l’éditeur',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui cela s’adresse',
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
            text: 'total-agent-memory est un serveur de mémoire MCP local qui donne aux agents de code un historique consultable des sessions passées.',
          },
          {
            type: 'plain-terms',
            text: 'Vous demandez à votre agent de retenir une décision ; lors d’une session ultérieure, il peut la retrouver au lieu de vous la redemander.',
          },
        ],
        items: [
          'Version : 15.1.0, publiée le 24 décembre 2026 sur GitHub, aucune alerte d’abandon.',
          'Licence : MIT, open source.',
          'Maintenance : un développeur indépendant seul, selon le projet.',
          'Prix : le logiciel est gratuit ; un support d’équipe payant existe.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur les pages et le dépôt de l’auteur. PromptQuorum n’a pas exécuté le logiciel : qualité du rappel, vitesse et masquage ne sont pas évalués.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Pas évident au départ :** avec les hooks de capture, prompts et sorties d’outils sont stockés, pas seulement ce que vous demandez de retenir.',
          '**Secrets :** la documentation indique que le masquage repose sur des motifs et ne détecte pas tout ; ne demandez pas à l’agent de retenir des identifiants.',
          '**Mises à jour :** le journal de la 15.0.0 demande de sauvegarder la base avant, car des migrations de schéma s’exécutent au premier démarrage.',
          '**Quand préférer une alternative :** regardez [claude-mem](/fr/power-local-llm/claude-mem-review) pour comparer un autre outil de mémoire de sessions de code.',
          '**Ce que cette page ajoute :** ce qui est écrit, ce qui sort de la machine et ce que nous n’avons pas pu vérifier.',
        ],
      },
      overview: {
        id: 'what-is-total-agent-memory',
        title: 'Qu’est-ce que total-agent-memory ?',
        content: [
          '**total-agent-memory range chaque mémoire dans un dossier bâti autour d’une base SQLite, par défaut `~/.tam/`, et la sert aux clients MCP.** Selon le README, le rappel combine recherche plein texte, embeddings locaux, correspondance approximative et graphe de connaissances, puis reclasse en local.',
          'Selon l’auteur, le même paquet peut servir de serveur d’équipe avec des espaces personnel, service et entreprise séparés, des rôles et un journal d’audit.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Le projet propose plusieurs voies d’installation ; le paquet Python est une voie courte.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Paquet Python',
            'Comment l’obtenir': '`pip install total-agent-memory`, puis `tam setup`',
          },
          {
            Option: 'Autres voies',
            'Comment l’obtenir': 'pipx, uvx, connecteur npx, Docker, plugin Claude Code ou Codex',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[Dépôt GitHub](https://github.com/vbcherepanov/total-agent-memory)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[totalmemory.dev](https://totalmemory.dev)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[politique du site](https://totalmemory.dev/privacy); [flux de données du logiciel](https://totalmemory.dev/docs/concepts/privacy)',
          },
          {
            Option: 'Support payant',
            'Comment l’obtenir': '[Offres équipe](https://totalmemory.dev/pricing)',
          },
        ],
        note: 'Selon le README, l’assistant détecte Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline et OpenCode, et `tam setup --dry-run` montre les changements sans les écrire.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Il faut Python 3.11 ou plus récent ; selon la documentation, ni GPU, ni compte, ni clé API ne sont nécessaires.**',
        ],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'La CI teste Ubuntu, Windows et macOS',
          },
          {
            'Élément': 'Python',
            'Ce que disent les sources': '3.11 ou plus récent',
          },
          {
            'Élément': 'Téléchargement des modèles',
            'Ce que disent les sources': 'Environ 370 Mo au premier démarrage',
          },
          {
            'Élément': 'Disque',
            'Ce que disent les sources': 'Environ 2 Go libres selon le guide rapide',
          },
          {
            'Élément': 'RAM',
            'Ce que disent les sources': 'Aucun minimum trouvé',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions décrites par l’éditeur',
        items: [
          '**Types de souvenirs.** Décisions, solutions, faits, erreurs et résumés de session.',
          '**Rappel hybride.** Plein texte, embeddings, approximatif et graphe fusionnés puis reclassés en local.',
          '**Faits datés.** Les faits peuvent avoir une période de validité et les nouvelles valeurs remplacer les anciennes.',
          '**Configuration.** Un assistant enregistre le serveur auprès des agents pris en charge.',
          '**Mode équipe.** Une passerelle avec espaces séparés, rôles, auteurs et journal d’audit.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La documentation indique que le logiciel n’a ni compte, ni télémétrie, ni analytique.** Les hooks Claude Code écrivent prompts, sorties d’outils et extraits de transcription dans le stockage local ; selon le projet, depuis la 14.6.0 un masquage retire les motifs connus de clés et jetons avant écriture, et la 15.1.0 écarte le contenu de fichiers sensibles comme `.env`.',
          'Le réseau sert au premier téléchargement des modèles depuis Hugging Face ou un stockage de secours, à une vérification hebdomadaire des mises à jour, désactivable avec `TAM_UPDATE_CHECK=0`, et aux fournisseurs cloud que vous configurez.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’auteur. PromptQuorum n’a inspecté ni le code ni le trafic. Traitez le dossier de mémoire comme sensible et vérifiez les règles de votre employeur ou client avant de capturer des prompts.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui cela s’adresse',
        items: [
          '**Développeurs utilisant des agents de code au quotidien** qui veulent une mémoire sur leur machine.',
          '**Ceux qui veulent inspecter ou modifier le code**, sous licence MIT.',
          '**Pas pour** un travail où les prompts ne doivent jamais être écrits, sauf à laisser les hooks désactivés.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité du rappel.** Les chiffres de benchmark du site et du README sont mesurés par le développeur et n’ont pas été reproduits.',
          '**Masquage.** Les secrets qui passeraient n’ont pas été testés.',
          '**Pérennité.** Le projet décrit un mainteneur unique sans entreprise derrière.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Licence', 'Différence principale'],
        rows: [
          {
            Application: '[claude-mem](/fr/power-local-llm/claude-mem-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'Apache-2.0',
            'Différence principale': 'Mémoire entre sessions de code ; comparez ce qui est capturé',
          },
          {
            Application: '[LongMemory](/fr/power-local-llm/longmemory-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'Apache-2.0',
            'Différence principale': 'Un autre projet de mémoire locale pour agents',
          },
          {
            Application: '[ReMynd](/fr/power-local-llm/remynd-review)',
            Plateformes: 'Mac, Windows',
            Licence: 'Proprietary',
            'Différence principale': 'Enregistre votre activité et fournit du contexte aux assistants ; code fermé',
          },
        ],
        note: 'Ces outils se recoupent mais fonctionnent différemment. Aucun n’a été testé face à total-agent-memory.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'total-agent-memory est-il gratuit ?',
            a: 'Le logiciel est sous licence MIT et gratuit. Le site propose des offres de support payantes pour les équipes.',
          },
          {
            q: 'Quels agents peuvent l’utiliser ?',
            a: 'Tout client MCP, selon le README. L’assistant cite Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline et OpenCode.',
          },
          {
            q: 'Où est stockée la mémoire ?',
            a: 'Dans `~/.tam/` par défaut ; la variable `TAM_MEMORY_DIR` change l’emplacement.',
          },
          {
            q: 'Fonctionne-t-il hors ligne ?',
            a: 'Après le téléchargement des modèles, le profil par défaut est décrit comme sans appel à un modèle de langage. Coupez la vérification des mises à jour si aucun trafic n’est permis.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'total-agent-memory mérite l’examen si vous voulez que vos agents de code se souviennent des décisions sans compte cloud et que la ligne de commande ne vous gêne pas. Décidez d’abord si les hooks de capture ont leur place chez vous, sauvegardez avant les mises à jour et traitez la mémoire comme sensible. La qualité du rappel n’a pas été testée.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[totalmemory.dev](https://totalmemory.dev), lu le 25 décembre 2026.',
          '[Flux de données du logiciel](https://totalmemory.dev/docs/concepts/privacy) : hooks, masquage et réseau.',
          '[Dépôt GitHub](https://github.com/vbcherepanov/total-agent-memory) : README, licence et journal des versions.',
          '[Liste des versions](https://github.com/vbcherepanov/total-agent-memory/releases) : version 15.1.0 et date.',
          '[Politique de confidentialité du site](https://totalmemory.dev/privacy) : nom du responsable.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[claude-mem](/fr/power-local-llm/claude-mem-review) — un outil de mémoire pour sessions de code.',
          '[LongMemory](/fr/power-local-llm/longmemory-review) — un projet de mémoire locale pour agents.',
          '[ReMynd](/fr/power-local-llm/remynd-review) — un enregistreur d’activité qui alimente des assistants.',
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
    title: 'total-agent-memory: qué guardan sus hooks de captura',
    seoTitle: 'total-agent-memory: qué guardan sus hooks de captura',
    intro: '[total-agent-memory](https://totalmemory.dev) es un servidor de memoria de código abierto para agentes de programación con IA, escrito por Vitalii Cherepanov. Guarda decisiones, soluciones y datos del proyecto en tu equipo y los devuelve mediante el Model Context Protocol (MCP). Esta reseña se basa en la web, la documentación y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'total-agent-memory da a los agentes de código memoria local MIT por MCP. Sus hooks escriben prompts y salidas de herramientas en disco. Qué revisar antes.',
    twitterDescription: 'total-agent-memory: memoria local de código abierto para agentes de programación por MCP, qué guardan sus hooks y qué revisar antes de instalar.',
    audience: 'Para desarrolladores que usan Claude Code, Codex CLI, Cursor u otro cliente MCP y quieren saber qué conserva un servidor de memoria antes de instalarlo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'total-agent-memory opiniones',
    targetKeywords: [
      'total-agent-memory opiniones',
      'total-agent-memory MCP',
      'memoria para Claude Code',
      'servidor de memoria local para agentes',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**total-agent-memory es un servidor de memoria gratuito con licencia MIT que permite a los agentes de código recuperar decisiones anteriores desde un almacén local basado en SQLite.** **Si activas los hooks de captura de Claude Code, tus prompts y las salidas de herramientas se escriben en disco; el ocultado de secretos no es, según el proyecto, una garantía.**',
    quickAnswerTop: {
      es: {
        question: '¿total-agent-memory necesita un servicio en la nube?',
        answer: 'No, según la documentación. Los embeddings y la reordenación se ejecutan en local y el perfil por defecto no llama a ningún modelo de lenguaje al guardar ni al buscar. Un proveedor en la nube solo recibe texto si lo configuras.',
        bullets: [
          'Licencia: MIT; el soporte de pago para equipos va aparte.',
          'Requiere Python 3.11 o posterior; sin GPU, según el autor.',
          'El primer arranque descarga unos 370 MB de modelos.',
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
        label: '¿Qué es total-agent-memory?',
        anchor: 'what-is-total-agent-memory',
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
        label: 'Funciones que describe el proveedor',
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
            text: 'total-agent-memory es un servidor de memoria MCP local que da a los agentes de código un registro consultable de sesiones anteriores.',
          },
          {
            type: 'plain-terms',
            text: 'Pides a tu agente que recuerde una decisión; en otra sesión puede consultarla en vez de volver a preguntarte.',
          },
        ],
        items: [
          'Versión: 15.1.0, publicada el 24 de diciembre de 2026 en GitHub, sin aviso de abandono.',
          'Licencia: MIT, código abierto.',
          'Mantenimiento: un único desarrollador independiente, según el proyecto.',
          'Precio: el software es gratuito; existe soporte de pago para equipos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en las páginas y el repositorio del autor. PromptQuorum no lo ha ejecutado; no se evalúan la calidad de la recuperación, la velocidad ni el ocultado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Lo que no es obvio:** con los hooks de captura se guardan prompts y salidas de herramientas, no solo lo que pides recordar.',
          '**Secretos:** la documentación indica que el ocultado usa patrones y no detecta todo; no pidas al agente que recuerde credenciales.',
          '**Actualizaciones:** el registro de la 15.0.0 pide copiar la base de datos antes, porque en el primer arranque se ejecutan migraciones de esquema.',
          '**Cuándo conviene otra opción:** mira [claude-mem](/es/power-local-llm/claude-mem-review) para comparar otra herramienta de memoria para sesiones de código.',
          '**Lo que añade esta página:** qué se escribe, qué sale del equipo y qué no pudimos comprobar.',
        ],
      },
      overview: {
        id: 'what-is-total-agent-memory',
        title: '¿Qué es total-agent-memory?',
        content: [
          '**total-agent-memory guarda cada almacén en un directorio basado en una base SQLite, por defecto `~/.tam/`, y lo sirve a clientes MCP.** Según el README, la recuperación combina texto completo, embeddings locales, coincidencia aproximada y un grafo de conocimiento, y reordena en local.',
          'Según el autor, el mismo paquete puede funcionar como servidor de equipo con áreas separadas de persona, departamento y empresa, roles y registro de auditoría.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**El proyecto ofrece varias vías de instalación; el paquete de Python es una vía corta.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Paquete Python',
            'Cómo obtenerlo': '`pip install total-agent-memory` y luego `tam setup`',
          },
          {
            'Opción': 'Otras vías',
            'Cómo obtenerlo': 'pipx, uvx, conector npx, Docker, plugin de Claude Code o Codex',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[Repositorio de GitHub](https://github.com/vbcherepanov/total-agent-memory)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[totalmemory.dev](https://totalmemory.dev)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': '[política de la web](https://totalmemory.dev/privacy); [flujo de datos del software](https://totalmemory.dev/docs/concepts/privacy)',
          },
          {
            'Opción': 'Soporte de pago',
            'Cómo obtenerlo': '[Planes para equipos](https://totalmemory.dev/pricing)',
          },
        ],
        note: 'Según el README, el asistente detecta Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline y OpenCode, y `tam setup --dry-run` muestra los cambios sin escribirlos.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Necesitas Python 3.11 o posterior; según la documentación no hacen falta GPU, cuenta ni clave de API.**',
        ],
        columns: ['Aspecto', 'Lo que dicen las fuentes'],
        rows: [
          {
            Aspecto: 'Sistema operativo',
            'Lo que dicen las fuentes': 'La CI prueba Ubuntu, Windows y macOS',
          },
          {
            Aspecto: 'Python',
            'Lo que dicen las fuentes': '3.11 o posterior',
          },
          {
            Aspecto: 'Descarga de modelos',
            'Lo que dicen las fuentes': 'Unos 370 MB en el primer arranque',
          },
          {
            Aspecto: 'Disco',
            'Lo que dicen las fuentes': 'Unos 2 GB libres según la guía rápida',
          },
          {
            Aspecto: 'RAM',
            'Lo que dicen las fuentes': 'No se encontró un mínimo',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones que describe el proveedor',
        items: [
          '**Tipos de recuerdo.** Decisiones, soluciones, hechos, errores y resúmenes de sesión.',
          '**Recuperación híbrida.** Texto completo, embeddings, aproximada y grafo fusionados y reordenados en local.',
          '**Hechos con vigencia.** Los hechos pueden tener periodos de validez y los nuevos sustituir a los antiguos.',
          '**Configuración.** Un asistente registra el servidor en los agentes compatibles.',
          '**Modo equipo.** Una pasarela con áreas separadas, roles, autoría y auditoría.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La documentación afirma que el software no tiene cuenta, telemetría ni analítica.** Los hooks de Claude Code escriben prompts, salidas de herramientas y extractos de transcripciones en el almacén local; según el proyecto, desde la 14.6.0 se eliminan patrones conocidos de claves y tokens antes de escribir, y la 15.1.0 descarta el contenido de archivos sensibles como `.env`.',
          'Hay tráfico de red en la primera descarga de modelos desde Hugging Face o un almacenamiento alternativo, en una comprobación semanal de actualizaciones que se desactiva con `TAM_UPDATE_CHECK=0` y con los proveedores en la nube que configures.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del autor. PromptQuorum no ha inspeccionado el código ni el tráfico. Trata la carpeta de memoria como sensible y revisa las normas de tu empresa o cliente antes de capturar prompts.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que usan agentes de código a diario** y quieren la memoria en su equipo.',
          '**Quienes quieran revisar o cambiar el código**, con licencia MIT.',
          '**No es para** trabajos donde los prompts nunca puedan escribirse, salvo que dejes los hooks desactivados.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de recuperación.** Las cifras de benchmark de la web y el README las mide el desarrollador y no se han reproducido.',
          '**Ocultado.** No se probó qué secretos se escapan.',
          '**Continuidad.** El proyecto describe un único responsable sin empresa detrás.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Licencia', 'Diferencia principal'],
        rows: [
          {
            App: '[claude-mem](/es/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Diferencia principal': 'Memoria entre sesiones de código; compara lo que captura',
          },
          {
            App: '[LongMemory](/es/power-local-llm/longmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Diferencia principal': 'Otro proyecto de memoria local para agentes',
          },
          {
            App: '[ReMynd](/es/power-local-llm/remynd-review)',
            Plataformas: 'Mac, Windows',
            Licencia: 'Proprietary',
            'Diferencia principal': 'Registra tu actividad y da contexto a asistentes; código cerrado',
          },
        ],
        note: 'Estas herramientas se solapan pero funcionan distinto. Ninguna se probó frente a total-agent-memory.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿total-agent-memory es gratis?',
            a: 'El software tiene licencia MIT y es gratuito. La web ofrece planes de soporte de pago para equipos.',
          },
          {
            q: '¿Qué agentes pueden usarlo?',
            a: 'Cualquier cliente MCP, según el README. El asistente nombra Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline y OpenCode.',
          },
          {
            q: '¿Dónde se guarda la memoria?',
            a: 'En `~/.tam/` por defecto; la variable `TAM_MEMORY_DIR` cambia la ubicación.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Tras descargar los modelos, el perfil por defecto se describe sin llamadas a modelos de lenguaje. Desactiva la comprobación de actualizaciones si no se permite tráfico.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'total-agent-memory merece un vistazo si quieres que tus agentes de código recuerden decisiones sin cuenta en la nube y te manejas con la línea de comandos. Decide primero si los hooks de captura deben estar en tu equipo, haz copia antes de actualizar y trata la memoria como sensible. La calidad de recuperación no se ha probado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[totalmemory.dev](https://totalmemory.dev), leído el 25 de diciembre de 2026.',
          '[Flujo de datos del software](https://totalmemory.dev/docs/concepts/privacy): hooks, ocultado y red.',
          '[Repositorio de GitHub](https://github.com/vbcherepanov/total-agent-memory): README, licencia y registro de cambios.',
          '[Lista de versiones](https://github.com/vbcherepanov/total-agent-memory/releases): versión 15.1.0 y fecha.',
          '[Política de privacidad de la web](https://totalmemory.dev/privacy): nombre del responsable.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[claude-mem](/es/power-local-llm/claude-mem-review) — una herramienta de memoria para sesiones de código.',
          '[LongMemory](/es/power-local-llm/longmemory-review) — un proyecto de memoria local para agentes.',
          '[ReMynd](/es/power-local-llm/remynd-review) — un registrador de actividad que alimenta asistentes.',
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
    title: 'total-agent-memory: o que os hooks de captura guardam',
    seoTitle: 'total-agent-memory: o que os hooks de captura guardam',
    intro: 'O [total-agent-memory](https://totalmemory.dev) é um servidor de memória de código aberto para agentes de programação com IA, escrito por Vitalii Cherepanov. Ele guarda decisões, soluções e fatos do projeto na sua máquina e os devolve pelo Model Context Protocol (MCP). Esta análise se baseia no site, na documentação e no repositório no GitHub, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.',
    metaDescription: 'total-agent-memory dá a agentes de código uma memória local MIT via MCP. Os hooks gravam prompts e saídas de ferramentas em disco. O que verificar antes.',
    twitterDescription: 'total-agent-memory: memória local de código aberto para agentes de programação via MCP, o que os hooks guardam e o que verificar antes de instalar.',
    audience: 'Para desenvolvedores que usam Claude Code, Codex CLI, Cursor ou outro cliente MCP e querem saber o que um servidor de memória guarda antes de instalar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'total-agent-memory análise',
    targetKeywords: [
      'total-agent-memory análise',
      'total-agent-memory MCP',
      'memória para Claude Code',
      'servidor de memória local para agentes',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O total-agent-memory é um servidor de memória gratuito, com licença MIT, que permite a agentes de código recuperar decisões anteriores de um armazenamento local baseado em SQLite.** **Se você ativar os hooks de captura do Claude Code, seus prompts e saídas de ferramentas são gravados em disco; a ocultação de segredos não é, segundo o projeto, uma garantia.**',
    quickAnswerTop: {
      pt: {
        question: 'O total-agent-memory precisa de um serviço em nuvem?',
        answer: 'Não, segundo a documentação. Os embeddings e a reordenação rodam localmente e o perfil padrão não chama nenhum modelo de linguagem ao salvar ou buscar. Um provedor de nuvem só recebe texto se você o configurar.',
        bullets: [
          'Licença: MIT; o suporte pago para equipes é oferecido à parte.',
          'Exige Python 3.11 ou mais novo; sem GPU, segundo o autor.',
          'A primeira execução baixa cerca de 370 MB de modelos.',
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
        label: 'O que é o total-agent-memory?',
        anchor: 'what-is-total-agent-memory',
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
        label: 'Recursos descritos pelo fornecedor',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem é',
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
            text: 'O total-agent-memory é um servidor de memória MCP local que dá a agentes de código um registro pesquisável de sessões anteriores.',
          },
          {
            type: 'plain-terms',
            text: 'Você pede ao agente que lembre uma decisão; numa sessão posterior ele pode consultá-la em vez de perguntar de novo.',
          },
        ],
        items: [
          'Versão: 15.1.0, lançada em 24 de dezembro de 2026 no GitHub, sem aviso de abandono.',
          'Licença: MIT, código aberto.',
          'Manutenção: um único desenvolvedor independente, segundo o projeto.',
          'Preço: o software é gratuito; há suporte pago para equipes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado nas páginas e no repositório do autor. O PromptQuorum não o executou; qualidade da recuperação, velocidade e ocultação não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**O que não é óbvio:** com os hooks de captura, prompts e saídas de ferramentas são armazenados, não só o que você pede para lembrar.',
          '**Segredos:** a documentação diz que a ocultação usa padrões e não pega tudo; não peça ao agente que guarde credenciais.',
          '**Atualizações:** o registro da 15.0.0 pede backup do banco antes, porque migrações de esquema rodam na primeira execução.',
          '**Quando outra opção serve melhor:** veja o [claude-mem](/pt/power-local-llm/claude-mem-review) para comparar outra ferramenta de memória para sessões de código.',
          '**O que esta página acrescenta:** o que é gravado, o que sai da máquina e o que não conseguimos verificar.',
        ],
      },
      overview: {
        id: 'what-is-total-agent-memory',
        title: 'O que é o total-agent-memory?',
        content: [
          '**O total-agent-memory mantém cada armazenamento em um diretório baseado em um banco SQLite, por padrão `~/.tam/`, e o serve a clientes MCP.** Segundo o README, a recuperação combina texto completo, embeddings locais, busca aproximada e grafo de conhecimento, reordenando localmente.',
          'Segundo o autor, o mesmo pacote pode rodar como servidor de equipe com áreas separadas de pessoa, departamento e empresa, papéis e trilha de auditoria.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**O projeto oferece várias formas de instalação; o pacote Python é uma forma curta.**'],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Pacote Python',
            'Como obter': '`pip install total-agent-memory` e depois `tam setup`',
          },
          {
            'Opção': 'Outras formas',
            'Como obter': 'pipx, uvx, conector npx, Docker, plugin do Claude Code ou Codex',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[Repositório no GitHub](https://github.com/vbcherepanov/total-agent-memory)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[totalmemory.dev](https://totalmemory.dev)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[política do site](https://totalmemory.dev/privacy); [fluxo de dados do software](https://totalmemory.dev/docs/concepts/privacy)',
          },
          {
            'Opção': 'Suporte pago',
            'Como obter': '[Planos para equipes](https://totalmemory.dev/pricing)',
          },
        ],
        note: 'Segundo o README, o assistente detecta Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline e OpenCode, e `tam setup --dry-run` mostra as mudanças sem gravá-las.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Você precisa de Python 3.11 ou mais novo; segundo a documentação, não são necessários GPU, conta nem chave de API.**',
        ],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'A CI testa Ubuntu, Windows e macOS',
          },
          {
            Item: 'Python',
            'O que dizem as fontes': '3.11 ou mais novo',
          },
          {
            Item: 'Download de modelos',
            'O que dizem as fontes': 'Cerca de 370 MB na primeira execução',
          },
          {
            Item: 'Disco',
            'O que dizem as fontes': 'Cerca de 2 GB livres, segundo o guia rápido',
          },
          {
            Item: 'RAM',
            'O que dizem as fontes': 'Nenhum mínimo encontrado',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos descritos pelo fornecedor',
        items: [
          '**Tipos de memória.** Decisões, soluções, fatos, erros e resumos de sessão.',
          '**Recuperação híbrida.** Texto completo, embeddings, busca aproximada e grafo combinados e reordenados localmente.',
          '**Fatos com validade.** Fatos podem ter períodos de validade e valores novos substituir os antigos.',
          '**Configuração.** Um assistente registra o servidor nos agentes compatíveis.',
          '**Modo equipe.** Um gateway com áreas separadas, papéis, autoria e auditoria.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A documentação afirma que o software não tem conta, telemetria nem analytics.** Os hooks do Claude Code gravam prompts, saídas de ferramentas e trechos de transcrições no armazenamento local; segundo o projeto, desde a 14.6.0 padrões conhecidos de chaves e tokens são removidos antes da gravação, e a 15.1.0 descarta o conteúdo de arquivos sensíveis como `.env`.',
          'Há tráfego de rede no primeiro download dos modelos pelo Hugging Face ou armazenamento alternativo, numa verificação semanal de atualizações que pode ser desligada com `TAM_UPDATE_CHECK=0` e com os provedores de nuvem que você configurar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do autor. O PromptQuorum não inspecionou o código nem o tráfego. Trate a pasta de memória como sensível e confira as regras da empresa ou do cliente, além da LGPD, antes de capturar prompts.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores que usam agentes de código no dia a dia** e querem a memória na própria máquina.',
          '**Quem quer inspecionar ou alterar o código**, sob licença MIT.',
          '**Não serve** para trabalhos em que prompts nunca podem ser gravados, a menos que os hooks fiquem desligados.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade da recuperação.** Os números de benchmark do site e do README são medidos pelo desenvolvedor e não foram reproduzidos.',
          '**Ocultação.** Não testamos quais segredos escapam.',
          '**Continuidade.** O projeto descreve um único mantenedor sem empresa por trás.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Licença', 'Principal diferença'],
        rows: [
          {
            App: '[claude-mem](/pt/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Memória entre sessões de código; compare o que é capturado',
          },
          {
            App: '[LongMemory](/pt/power-local-llm/longmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Outro projeto de memória local para agentes',
          },
          {
            App: '[ReMynd](/pt/power-local-llm/remynd-review)',
            Plataformas: 'Mac, Windows',
            'Licença': 'Proprietary',
            'Principal diferença': 'Registra sua atividade e dá contexto a assistentes; código fechado',
          },
        ],
        note: 'Essas ferramentas se sobrepõem, mas funcionam de formas diferentes. Nenhuma foi testada contra o total-agent-memory.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O total-agent-memory é gratuito?',
            a: 'O software tem licença MIT e é gratuito. O site oferece planos pagos de suporte para equipes.',
          },
          {
            q: 'Quais agentes podem usá-lo?',
            a: 'Qualquer cliente MCP, segundo o README. O assistente cita Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline e OpenCode.',
          },
          {
            q: 'Onde a memória fica guardada?',
            a: 'Em `~/.tam/` por padrão; a variável `TAM_MEMORY_DIR` muda o local.',
          },
          {
            q: 'Funciona offline?',
            a: 'Depois de baixar os modelos, o perfil padrão é descrito como sem chamadas a modelos de linguagem. Desligue a verificação de atualizações se nenhum tráfego for permitido.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O total-agent-memory vale a análise se você quer que agentes de código lembrem decisões sem conta na nuvem e se sente à vontade na linha de comando. Decida primeiro se os hooks de captura cabem na sua máquina, faça backup antes de atualizar e trate a memória como sensível. A qualidade da recuperação não foi testada.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[totalmemory.dev](https://totalmemory.dev), lido em 25 de dezembro de 2026.',
          '[Fluxo de dados do software](https://totalmemory.dev/docs/concepts/privacy): hooks, ocultação e rede.',
          '[Repositório no GitHub](https://github.com/vbcherepanov/total-agent-memory): README, licença e registro de mudanças.',
          '[Lista de versões](https://github.com/vbcherepanov/total-agent-memory/releases): versão 15.1.0 e data.',
          '[Política de privacidade do site](https://totalmemory.dev/privacy): nome do responsável.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[claude-mem](/pt/power-local-llm/claude-mem-review) — uma ferramenta de memória para sessões de código.',
          '[LongMemory](/pt/power-local-llm/longmemory-review) — um projeto de memória local para agentes.',
          '[ReMynd](/pt/power-local-llm/remynd-review) — um registrador de atividade que alimenta assistentes.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'total-agent-memoryレビュー：フックが保存する内容',
    seoTitle: 'total-agent-memoryレビュー：フックが保存する内容',
    intro: '[total-agent-memory](https://totalmemory.dev)はVitalii Cherepanov氏が開発する、AIコーディングエージェント向けのオープンソース記憶サーバーです。判断、解決策、プロジェクトの事実を手元のマシンに保存し、Model Context Protocol（MCP）で返します。本レビューは公式サイト、ドキュメント、GitHubリポジトリ（2026年12月25日確認）に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'total-agent-memoryはコーディングエージェントにMCP経由のローカル記憶を与えるMITソフトです。フックはプロンプトと出力をディスクに書きます。確認点を解説。',
    twitterDescription: 'total-agent-memoryレビュー：MCPで使うオープンソースのローカル記憶サーバー。フックが何を保存し、導入前に何を確認すべきか。',
    audience: 'Claude Code、Codex CLI、CursorなどのMCPクライアントを使い、記憶サーバーが何を残すかを導入前に知りたい開発者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'total-agent-memory レビュー',
    targetKeywords: [
      'total-agent-memory レビュー',
      'total-agent-memory MCP',
      'Claude Code 記憶',
      'ローカル エージェント記憶サーバー',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**total-agent-memoryはMITライセンスの無料の記憶サーバーで、コーディングエージェントがSQLiteベースのローカル保存先から過去の判断を呼び出せます。** **Claude Codeのキャプチャフックを有効にすると、プロンプトとツール出力がディスクに書かれます。秘密情報の伏せ字は、プロジェクト自身が保証ではないとしています。**',
    quickAnswerTop: {
      ja: {
        question: 'total-agent-memoryはクラウドサービスが必要ですか？',
        answer: 'ドキュメントによれば不要です。埋め込みと再順位付けはローカルで動き、標準設定では保存や検索で言語モデルを呼びません。クラウド提供元にテキストが届くのは、自分で設定した場合だけです。',
        bullets: [
          'ライセンスはMIT。チーム向けの有償サポートは別に提供されます。',
          'Python 3.11以降が必要。作者によればGPUは不要です。',
          '初回起動で約370MBのモデルをダウンロードします。',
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
        label: 'total-agent-memoryとは',
        anchor: 'what-is-total-agent-memory',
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
        label: '提供元が説明する機能',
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
            text: 'total-agent-memoryは、AIコーディングエージェントに過去のセッションを検索できる記録を与えるローカルMCP記憶サーバーです。',
          },
          {
            type: 'plain-terms',
            text: 'エージェントに判断を覚えるよう頼むと、後のセッションで聞き直さずに調べられます。',
          },
        ],
        items: [
          'バージョン：15.1.0（GitHubで2026年12月24日公開）。放置警告は出しません。',
          'ライセンス：MIT、オープンソース。',
          '保守：プロジェクトによれば独立した開発者1人。',
          '料金：ソフトは無料。チーム向け有償サポートがあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '作者のページとリポジトリに基づきます。PromptQuorumは実行していないため、検索品質、速度、伏せ字の精度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に',
        items: [
          '**気づきにくい点：** キャプチャフックを使うと、覚えるよう頼んだ内容だけでなくプロンプトとツール出力も保存されます。',
          '**秘密情報：** ドキュメントによれば伏せ字はパターン方式で、すべては検出できません。認証情報を覚えさせないでください。',
          '**更新：** 15.0.0の変更履歴は、初回起動でスキーマ移行が走るため、更新前にデータベースをバックアップするよう求めています。',
          '**代替が向く場合：** コーディング向けの別の記憶ツールと比べるなら[claude-mem](/ja/power-local-llm/claude-mem-review)。',
          '**このページの役割：** 何が書かれ、何が外に出て、何を確認できなかったかを整理しています。',
        ],
      },
      overview: {
        id: 'what-is-total-agent-memory',
        title: 'total-agent-memoryとは',
        content: [
          '**total-agent-memoryは各保存先をSQLiteデータベース中心の1つのディレクトリ（標準は`~/.tam/`）に置き、MCPクライアントに提供します。** READMEによれば、全文検索、ローカル埋め込み、あいまい一致、知識グラフを組み合わせ、ローカルで再順位付けします。',
          '作者によれば、同じパッケージは個人、部門、会社の領域を分け、権限と監査記録を持つチームサーバーとしても動きます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**導入方法は複数あり、Pythonパッケージは手順が短い方法です。**'],
        columns: ['項目', '入手先'],
        rows: [
          {
            '項目': 'Pythonパッケージ',
            '入手先': '`pip install total-agent-memory`の後に`tam setup`',
          },
          {
            '項目': 'その他の方法',
            '入手先': 'pipx、uvx、npxコネクタ、Docker、Claude CodeやCodexのプラグイン',
          },
          {
            '項目': 'ソース',
            '入手先': '[GitHubリポジトリ](https://github.com/vbcherepanov/total-agent-memory)',
          },
          {
            '項目': '公式サイト',
            '入手先': '[totalmemory.dev](https://totalmemory.dev)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先': '[サイトのポリシー](https://totalmemory.dev/privacy); [ソフトのデータの流れ](https://totalmemory.dev/docs/concepts/privacy)',
          },
          {
            '項目': '有償サポート',
            '入手先': '[チーム向けプラン](https://totalmemory.dev/pricing)',
          },
        ],
        note: 'READMEによれば、セットアップはClaude Code、Claude Desktop、Codex、Cursor、Windsurf、Gemini CLI、Cline、OpenCodeを検出し、`tam setup --dry-run`は書き込まずに変更内容を表示します。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: ['**Python 3.11以降が必要です。ドキュメントによれば、GPU、アカウント、APIキーは不要です。**'],
        columns: ['項目', '情報源の記載'],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'CIでUbuntu、Windows、macOSをテスト',
          },
          {
            '項目': 'Python',
            '情報源の記載': '3.11以降',
          },
          {
            '項目': 'モデルの取得',
            '情報源の記載': '初回起動で約370MB',
          },
          {
            '項目': 'ディスク',
            '情報源の記載': 'クイックスタートでは空き約2GB',
          },
          {
            '項目': 'RAM',
            '情報源の記載': '最小要件の記載は見つからず',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '提供元が説明する機能',
        items: [
          '**記憶の種類。** 判断、解決策、事実、エラー、セッション要約。',
          '**ハイブリッド検索。** 全文、埋め込み、あいまい一致、グラフを統合しローカルで再順位付け。',
          '**期間を持つ事実。** 有効期間を設定でき、新しい値が古い値を置き換えます。',
          '**設定。** 対応エージェントへの登録をウィザードが行います。',
          '**チーム機能。** 領域分離、権限、作成者記録、監査記録を備えたゲートウェイ。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ドキュメントは、ソフトにアカウント、テレメトリ、解析はないとしています。** Claude Codeのフックはプロンプト、ツール出力、会話記録の抽出をローカル保存先に書きます。プロジェクトによれば、14.6.0以降は書き込み前に既知の鍵やトークンのパターンを除き、15.1.0は`.env`などの機密ファイルの内容を捨てます。',
          '通信は、Hugging Faceまたは予備ストレージからの初回モデル取得、`TAM_UPDATE_CHECK=0`で停止できる週1回の更新確認、自分で設定したクラウド提供元で発生します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは作者の説明です。PromptQuorumはコードも通信も調べていません。保存フォルダは機密として扱い、プロンプトを記録する前に勤務先や顧客の規定を確認してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**コーディングエージェントを日常的に使い**、記憶を自分のマシンに置きたい開発者。',
          '**コードを確認や改変したい人。** MITライセンスです。',
          '**不向き：** プロンプトを一切書き残せない業務。ただしキャプチャフックを使わなければ別です。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**検索品質。** サイトとREADMEのベンチマーク値は開発者の測定で、再現していません。',
          '**伏せ字。** どの秘密情報が漏れるかは未検証です。',
          '**継続性。** プロジェクトは企業の後ろ盾のない1人の保守者だと説明しています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: ['アプリ', '対応環境', 'ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[claude-mem](/ja/power-local-llm/claude-mem-review)',
            '対応環境': 'Mac, Windows, Linux',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'コーディングのセッションをまたぐ記憶。記録内容を比較してください',
          },
          {
            'アプリ': '[LongMemory](/ja/power-local-llm/longmemory-review)',
            '対応環境': 'Mac, Windows, Linux',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'エージェント向けの別のローカル記憶プロジェクト',
          },
          {
            'アプリ': '[ReMynd](/ja/power-local-llm/remynd-review)',
            '対応環境': 'Mac, Windows',
            'ライセンス': 'Proprietary',
            '主な違い': '操作を記録してアシスタントに文脈を渡す。非公開ソース',
          },
        ],
        note: '役割は重なりますが仕組みは異なります。total-agent-memoryとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'total-agent-memoryは無料ですか？',
            a: 'ソフトはMITライセンスで無料です。サイトにはチーム向けの有償サポートプランがあります。',
          },
          {
            q: 'どのエージェントで使えますか？',
            a: 'READMEによればすべてのMCPクライアントです。セットアップはClaude Code、Claude Desktop、Codex、Cursor、Windsurf、Gemini CLI、Cline、OpenCodeを挙げています。',
          },
          {
            q: '記憶はどこに保存されますか？',
            a: '標準は`~/.tam/`です。`TAM_MEMORY_DIR`で場所を変えられます。',
          },
          {
            q: 'オフラインで動きますか？',
            a: 'モデル取得後、標準設定は言語モデルを呼ばないと説明されています。通信が禁止なら更新確認を無効にしてください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'クラウドのアカウントなしでコーディングエージェントに判断を覚えさせたく、コマンドライン導入に抵抗がないなら検討する価値があります。まずキャプチャフックを入れてよいかを決め、更新前にバックアップし、保存先は機密として扱ってください。検索品質はここでは未検証です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[totalmemory.dev](https://totalmemory.dev)、2026年12月25日確認。',
          '[ソフトのデータの流れ](https://totalmemory.dev/docs/concepts/privacy)：フック、伏せ字、通信。',
          '[GitHubリポジトリ](https://github.com/vbcherepanov/total-agent-memory)：README、ライセンス、変更履歴。',
          '[リリース一覧](https://github.com/vbcherepanov/total-agent-memory/releases)：バージョン15.1.0と日付。',
          '[サイトのプライバシーポリシー](https://totalmemory.dev/privacy)：管理者名。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[claude-mem](/ja/power-local-llm/claude-mem-review) — コーディングのセッション向け記憶ツールです。',
          '[LongMemory](/ja/power-local-llm/longmemory-review) — エージェント向けのローカル記憶プロジェクトです。',
          '[ReMynd](/ja/power-local-llm/remynd-review) — 活動を記録してアシスタントに渡すツールです。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。',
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
    title: 'total-agent-memory 评测：捕获钩子会保存什么',
    seoTitle: 'total-agent-memory 评测：捕获钩子会保存什么',
    intro: '[total-agent-memory](https://totalmemory.dev) 是 Vitalii Cherepanov 开发的开源记忆服务器，面向 AI 编程智能体。它把决策、解决方案和项目事实保存在你的电脑上，并通过 Model Context Protocol（MCP）返回。本文依据官网、文档和 GitHub 仓库撰写（2026 年 12 月 25 日查阅）；PromptQuorum 未安装或测试。',
    metaDescription: 'total-agent-memory 是 MIT 许可的本地记忆服务器，通过 MCP 供编程智能体使用。其捕获钩子会把提示词和工具输出写入磁盘。本文说明安装前要核对的事项。',
    twitterDescription: 'total-agent-memory 评测：通过 MCP 使用的开源本地记忆服务器，钩子保存什么，安装前应核对什么。',
    audience: '适合使用 Claude Code、Codex CLI、Cursor 或其他 MCP 客户端，并想在安装前了解记忆服务器保存什么的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'total-agent-memory 评测',
    targetKeywords: ['total-agent-memory 评测', 'total-agent-memory MCP', 'Claude Code 记忆', '本地智能体记忆服务器'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**total-agent-memory 是采用 MIT 许可的免费记忆服务器，让编程智能体从基于 SQLite 的本地存储中找回以前的决策。** **如果启用 Claude Code 捕获钩子，提示词和工具输出会写入磁盘；项目自己说明，密钥脱敏并不是保证。**',
    quickAnswerTop: {
      zh: {
        question: 'total-agent-memory 需要云服务吗？',
        answer: '据文档称不需要。向量嵌入和重排序在本地运行，默认配置在保存和搜索时不调用语言模型。只有你主动配置云服务商时，文本才会发送给它。',
        bullets: ['许可证为 MIT；面向团队的付费支持另行提供。', '需要 Python 3.11 或更高版本；作者称无需 GPU。', '首次启动会下载约 370 MB 的模型。'],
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
        label: 'total-agent-memory 是什么？',
        anchor: 'what-is-total-agent-memory',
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
        label: '开发方描述的功能',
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
        label: '我们无法核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '同类与替代工具',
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
            text: 'total-agent-memory 是本地 MCP 记忆服务器，为 AI 编程智能体提供可搜索的历史会话记录。',
          },
          {
            type: 'plain-terms',
            text: '你让编程智能体记住一个决定，之后的会话里它可以自己查到，而不用再问你。',
          },
        ],
        items: [
          '版本：15.1.0，2026 年 12 月 24 日发布于 GitHub，不适用停更警告。',
          '许可证：MIT，开源。',
          '维护：项目称由一名独立开发者维护。',
          '价格：软件免费；另有付费团队支持。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据作者的网页和仓库。PromptQuorum 未运行该软件，因此不评价检索质量、速度和脱敏效果。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**容易忽略的一点：** 启用捕获钩子后，保存的不只是你要求记住的内容，还包括提示词和工具输出。',
          '**密钥：** 文档说明脱敏基于模式匹配，无法识别所有密钥；不要让智能体记住登录凭据。',
          '**升级：** 15.0.0 的更新日志要求升级前备份数据库，因为首次启动会执行结构迁移。',
          '**何时看替代品：** 想对比另一款编程会话记忆工具，可看 [claude-mem](/zh/power-local-llm/claude-mem-review)。',
          '**本页的补充：** 写入了什么、什么会离开本机、哪些内容无法核实。',
        ],
      },
      overview: {
        id: 'what-is-total-agent-memory',
        title: 'total-agent-memory 是什么？',
        content: [
          '**total-agent-memory 把每个存储放在一个以 SQLite 数据库为核心的目录中（默认 `~/.tam/`），供 MCP 客户端使用。** README 称检索结合全文搜索、本地嵌入、模糊匹配和知识图谱，并在本地重排序。',
          '作者称同一软件包也可作为团队服务器运行，分设个人、部门和公司区域，带角色和审计记录。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**项目提供多种安装方式，Python 包是较简短的一种。**'],
        columns: ['项目', '获取方式'],
        rows: [
          {
            '项目': 'Python 包',
            '获取方式': '`pip install total-agent-memory`，然后运行 `tam setup`',
          },
          {
            '项目': '其他方式',
            '获取方式': 'pipx、uvx、npx 连接器、Docker、Claude Code 或 Codex 插件',
          },
          {
            '项目': '源代码',
            '获取方式': '[GitHub 仓库](https://github.com/vbcherepanov/total-agent-memory)',
          },
          {
            '项目': '官网',
            '获取方式': '[totalmemory.dev](https://totalmemory.dev)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[网站政策](https://totalmemory.dev/privacy); [软件数据流向](https://totalmemory.dev/docs/concepts/privacy)',
          },
          {
            '项目': '付费支持',
            '获取方式': '[团队方案](https://totalmemory.dev/pricing)',
          },
        ],
        note: 'README 称安装向导可识别 Claude Code、Claude Desktop、Codex、Cursor、Windsurf、Gemini CLI、Cline 和 OpenCode，`tam setup --dry-run` 只显示改动而不写入。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: ['**需要 Python 3.11 或更高版本；据文档称无需 GPU、账号或 API 密钥。**'],
        columns: ['项目', '来源说明'],
        rows: [
          {
            '项目': '操作系统',
            '来源说明': 'CI 测试 Ubuntu、Windows 和 macOS',
          },
          {
            '项目': 'Python',
            '来源说明': '3.11 或更高',
          },
          {
            '项目': '模型下载',
            '来源说明': '首次启动约 370 MB',
          },
          {
            '项目': '磁盘',
            '来源说明': '快速入门称约需 2 GB 可用空间',
          },
          {
            '项目': '内存',
            '来源说明': '未找到最低要求',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '开发方描述的功能',
        items: [
          '**记忆类型。** 决策、解决方案、事实、错误和会话摘要。',
          '**混合检索。** 全文、嵌入、模糊和图谱结果在本地融合并重排序。',
          '**带时效的事实。** 事实可设有效期，新值可替换旧值。',
          '**客户端配置。** 向导将服务器注册到受支持的智能体。',
          '**团队模式。** 带分区、角色、作者记录和审计记录的网关。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**文档称软件没有账号、遥测或分析功能。** Claude Code 钩子把提示词、工具输出和对话记录摘录写入本地存储；项目称自 14.6.0 起写入前会删除已知的密钥和令牌模式，15.1.0 起会丢弃 `.env` 等敏感文件的内容。',
          '网络流量包括首次从 Hugging Face 或备用存储下载模型、可用 `TAM_UPDATE_CHECK=0` 关闭的每周更新检查，以及你自行配置的云服务商。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为作者说法。PromptQuorum 未检查代码或网络流量。请把存储目录视为敏感数据，记录提示词前先确认雇主或客户的规定。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**每天使用编程智能体**、希望记忆留在本机的开发者。',
          '**想审查或修改代码的人**，项目采用 MIT 许可。',
          '**不适合**提示词绝不能落盘的工作，除非不启用捕获钩子。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**检索质量。** 官网和 README 的基准数据由开发者自行测得，未经复现。',
          '**脱敏。** 未测试哪些密钥会漏过。',
          '**长期维护。** 项目说明只有一名维护者，背后没有公司。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: ['应用', '平台', '许可证', '主要区别'],
        rows: [
          {
            '应用': '[claude-mem](/zh/power-local-llm/claude-mem-review)',
            '平台': 'Mac, Windows, Linux',
            '许可证': 'Apache-2.0',
            '主要区别': '跨编程会话的记忆工具；请比较它记录什么',
          },
          {
            '应用': '[LongMemory](/zh/power-local-llm/longmemory-review)',
            '平台': 'Mac, Windows, Linux',
            '许可证': 'Apache-2.0',
            '主要区别': '另一个面向智能体的本地记忆项目',
          },
          {
            '应用': '[ReMynd](/zh/power-local-llm/remynd-review)',
            '平台': 'Mac, Windows',
            '许可证': 'Proprietary',
            '主要区别': '记录你的活动并为助手提供上下文；闭源',
          },
        ],
        note: '这些工具功能有重叠，但方式不同，均未与 total-agent-memory 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'total-agent-memory 免费吗？',
            a: '软件采用 MIT 许可，可免费使用。官网另列有团队付费支持方案。',
          },
          {
            q: '哪些智能体可以使用？',
            a: 'README 称任何 MCP 客户端都可以。安装向导列出 Claude Code、Claude Desktop、Codex、Cursor、Windsurf、Gemini CLI、Cline 和 OpenCode。',
          },
          {
            q: '记忆保存在哪里？',
            a: '默认在 `~/.tam/`，可用 `TAM_MEMORY_DIR` 变量修改。',
          },
          {
            q: '能离线使用吗？',
            a: '模型下载完成后，默认配置据称不调用语言模型。若不允许任何流量，请关闭更新检查。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果希望编程智能体不依赖云账号就能记住决策，并且能接受命令行安装，total-agent-memory 值得一看。请先决定是否启用捕获钩子，升级前备份，并把存储当作敏感数据。本文未测试检索质量。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[totalmemory.dev](https://totalmemory.dev)，2026 年 12 月 25 日查阅。',
          '[软件数据流向](https://totalmemory.dev/docs/concepts/privacy)：钩子、脱敏和网络流量。',
          '[GitHub 仓库](https://github.com/vbcherepanov/total-agent-memory)：README、许可证和更新日志。',
          '[版本发布列表](https://github.com/vbcherepanov/total-agent-memory/releases)：15.1.0 版本及日期。',
          '[网站隐私政策](https://totalmemory.dev/privacy)：控制者姓名。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[claude-mem](/zh/power-local-llm/claude-mem-review) — 面向编程会话的记忆工具。',
          '[LongMemory](/zh/power-local-llm/longmemory-review) — 面向智能体的本地记忆项目。',
          '[ReMynd](/zh/power-local-llm/remynd-review) — 记录活动并供给助手的工具。',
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
    title: 'مراجعة total-agent-memory: ماذا تحفظ خطافات الالتقاط',
    seoTitle: 'مراجعة total-agent-memory: ماذا تحفظ خطافات الالتقاط',
    intro: '[total-agent-memory](https://totalmemory.dev) خادم ذاكرة مفتوح المصدر لوكلاء البرمجة بالذكاء الاصطناعي، من تطوير Vitalii Cherepanov. يحفظ القرارات والحلول وحقائق المشروع على جهازك ويعيدها عبر Model Context Protocol (MCP). تستند هذه المراجعة إلى الموقع والتوثيق ومستودع GitHub التي قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يختبره.',
    metaDescription: 'total-agent-memory خادم ذاكرة محلي برخصة MIT لوكلاء البرمجة عبر MCP. تكتب خطافاته الأوامر ومخرجات الأدوات على القرص. ما ينبغي التحقق منه قبل التثبيت.',
    twitterDescription: 'total-agent-memory: ذاكرة محلية مفتوحة المصدر لوكلاء البرمجة عبر MCP، وما تحفظه الخطافات وما يجب فحصه قبل التثبيت.',
    audience: 'للمطورين الذين يستخدمون Claude Code أو Codex CLI أو Cursor أو عميل MCP آخر ويريدون معرفة ما يحتفظ به خادم الذاكرة قبل تثبيته.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة total-agent-memory',
    targetKeywords: [
      'مراجعة total-agent-memory',
      'total-agent-memory MCP',
      'ذاكرة Claude Code',
      'خادم ذاكرة محلي للوكلاء',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**total-agent-memory خادم ذاكرة مجاني برخصة MIT يتيح لوكلاء البرمجة استرجاع قرارات سابقة من مخزن محلي قائم على SQLite.** **إذا فعّلت خطافات الالتقاط في Claude Code فستُكتب أوامرك ومخرجات الأدوات على القرص؛ وإخفاء الأسرار ليس ضمانًا بحسب المشروع نفسه.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يحتاج total-agent-memory إلى خدمة سحابية؟',
        answer: 'لا، بحسب التوثيق. تعمل التضمينات وإعادة الترتيب محليًا، ولا يستدعي الإعداد الافتراضي نموذجًا لغويًا عند الحفظ أو البحث. ولا يتلقى مزوّد سحابي نصًا إلا إذا أعددته بنفسك.',
        bullets: [
          'الترخيص MIT، ودعم الفرق المدفوع يُقدَّم على حدة.',
          'يحتاج Python 3.11 أو أحدث، ولا حاجة إلى GPU بحسب المطوّر.',
          'يُنزّل التشغيل الأول نحو 370 ميغابايت من النماذج.',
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
        label: 'ما هو total-agent-memory؟',
        anchor: 'what-is-total-agent-memory',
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
        label: 'ميزات كما يصفها المطوّر',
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
        label: 'ما تعذّر علينا التحقق منه',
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
            text: 'total-agent-memory خادم ذاكرة MCP محلي يمنح وكلاء البرمجة سجلًا قابلًا للبحث للجلسات السابقة.',
          },
          {
            type: 'plain-terms',
            text: 'تطلب من وكيل البرمجة أن يتذكر قرارًا، فيبحث عنه في جلسة لاحقة بدل أن يسألك من جديد.',
          },
        ],
        items: [
          'الإصدار: 15.1.0 المنشور على GitHub في 24 ديسمبر 2026، فلا ينطبق تحذير الإهمال.',
          'الترخيص: MIT، مفتوح المصدر.',
          'الصيانة: مطوّر مستقل واحد بحسب المشروع.',
          'السعر: البرنامج مجاني، ويوجد دعم مدفوع للفرق.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد على صفحات المطوّر ومستودعه. لم يشغّل PromptQuorum البرنامج، فلا تقييم لجودة الاسترجاع أو السرعة أو الإخفاء.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**ما لا يظهر أولًا:** مع خطافات الالتقاط تُحفظ الأوامر ومخرجات الأدوات، لا ما تطلب تذكّره فقط.',
          '**الأسرار:** يقول التوثيق إن الإخفاء يعتمد على أنماط ولا يلتقط كل شيء، فلا تطلب من الوكيل حفظ بيانات الدخول.',
          '**الترقية:** يطلب سجل تغييرات 15.0.0 نسخ قاعدة البيانات احتياطيًا قبل الترقية، لأن ترحيلات المخطط تعمل عند أول تشغيل.',
          '**متى تنظر في بديل:** اطّلع على [claude-mem](/ar/power-local-llm/claude-mem-review) لمقارنة أداة ذاكرة أخرى لجلسات البرمجة.',
          '**ما تضيفه هذه الصفحة:** ما يُكتب وما يغادر الجهاز وما لم نتمكن من التحقق منه.',
        ],
      },
      overview: {
        id: 'what-is-total-agent-memory',
        title: 'ما هو total-agent-memory؟',
        content: [
          '**يحفظ total-agent-memory كل مخزن في مجلد يقوم على قاعدة بيانات SQLite، وهو `~/.tam/` افتراضيًا، ويقدمه لعملاء MCP.** بحسب README يجمع الاسترجاع البحث النصي الكامل والتضمينات المحلية والمطابقة التقريبية ورسم المعرفة ثم يعيد الترتيب محليًا.',
          'يقول المطوّر إن الحزمة نفسها يمكنها العمل خادمَ فريق بمساحات منفصلة للفرد والقسم والشركة، مع أدوار وسجل تدقيق.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**يوفّر المشروع عدة طرق للتثبيت، وحزمة Python من أقصرها.**'],
        columns: ['الخيار', 'كيفية الحصول'],
        rows: [
          {
            'الخيار': 'حزمة Python',
            'كيفية الحصول': '`pip install total-agent-memory` ثم `tam setup`',
          },
          {
            'الخيار': 'طرق أخرى',
            'كيفية الحصول': 'pipx وuvx وموصّل npx وDocker وإضافة Claude Code أو Codex',
          },
          {
            'الخيار': 'الشيفرة',
            'كيفية الحصول': '[مستودع GitHub](https://github.com/vbcherepanov/total-agent-memory)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول': '[totalmemory.dev](https://totalmemory.dev)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول': '[سياسة الموقع](https://totalmemory.dev/privacy); [تدفق بيانات البرنامج](https://totalmemory.dev/docs/concepts/privacy)',
          },
          {
            'الخيار': 'الدعم المدفوع',
            'كيفية الحصول': '[خطط الفرق](https://totalmemory.dev/pricing)',
          },
        ],
        note: 'بحسب README يتعرّف معالج الإعداد على Claude Code وClaude Desktop وCodex وCursor وWindsurf وGemini CLI وCline وOpenCode، ويعرض `tam setup --dry-run` التغييرات دون كتابتها.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: ['**تحتاج Python 3.11 أو أحدث، ولا يلزم بحسب التوثيق GPU أو حساب أو مفتاح API.**'],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'تختبر CI أنظمة Ubuntu وWindows وmacOS',
          },
          {
            'البند': 'Python',
            'ما تقوله المصادر': '3.11 أو أحدث',
          },
          {
            'البند': 'تنزيل النماذج',
            'ما تقوله المصادر': 'نحو 370 ميغابايت عند أول تشغيل',
          },
          {
            'البند': 'القرص',
            'ما تقوله المصادر': 'نحو 2 غيغابايت فارغة بحسب دليل البدء',
          },
          {
            'البند': 'الذاكرة العشوائية',
            'ما تقوله المصادر': 'لم نجد حدًا أدنى',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'ميزات كما يصفها المطوّر',
        items: [
          '**أنواع الذاكرة.** قرارات وحلول وحقائق وأخطاء وملخصات جلسات.',
          '**استرجاع هجين.** دمج البحث النصي والتضمينات والمطابقة التقريبية والرسم ثم إعادة الترتيب محليًا.',
          '**حقائق ذات صلاحية.** يمكن تحديد مدة صلاحية، وتحل القيم الأحدث محل الأقدم.',
          '**الإعداد.** معالج يسجّل الخادم لدى الوكلاء المدعومين.',
          '**وضع الفريق.** بوابة بمساحات منفصلة وأدوار ونسبة للكاتب وسجل تدقيق.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يقول التوثيق إن البرنامج بلا حساب ولا قياس عن بُعد ولا تحليلات.** تكتب خطافات Claude Code الأوامر ومخرجات الأدوات ومقتطفات المحادثات في المخزن المحلي؛ ويقول المشروع إنه منذ 14.6.0 تُزال أنماط المفاتيح والرموز المعروفة قبل الكتابة، وإن الإصدار 15.1.0 يتجاهل محتوى الملفات الحساسة مثل `.env`.',
          'تشمل حركة الشبكة التنزيل الأول للنماذج من Hugging Face أو تخزين بديل، وفحص تحديثات أسبوعيًا يمكن إيقافه عبر `TAM_UPDATE_CHECK=0`، وأي مزوّد سحابي تعدّه بنفسك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر. لم يفحص PromptQuorum الشيفرة ولا حركة الشبكة. عامل مجلد الذاكرة على أنه حساس، وراجع قواعد جهة عملك أو عميلك قبل التقاط الأوامر.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون الذين يستخدمون وكلاء البرمجة يوميًا** ويريدون الذاكرة على أجهزتهم.',
          '**من يريد فحص الشيفرة أو تعديلها**، فهي برخصة MIT.',
          '**لا يناسب** عملًا لا يجوز فيه كتابة الأوامر على القرص، إلا إذا تركت الخطافات معطلة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما تعذّر علينا التحقق منه',
        items: [
          '**جودة الاسترجاع.** أرقام الاختبارات في الموقع وREADME قاسها المطوّر ولم نُعد إنتاجها.',
          '**الإخفاء.** لم نختبر أي الأسرار تمر.',
          '**الاستمرارية.** يصف المشروع مشرفًا واحدًا دون شركة وراءه.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[claude-mem](/ar/power-local-llm/claude-mem-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الترخيص': 'Apache-2.0',
            'الفرق الأساسي': 'ذاكرة عبر جلسات البرمجة، فقارن ما تلتقطه',
          },
          {
            'التطبيق': '[LongMemory](/ar/power-local-llm/longmemory-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الترخيص': 'Apache-2.0',
            'الفرق الأساسي': 'مشروع ذاكرة محلية آخر للوكلاء',
          },
          {
            'التطبيق': '[ReMynd](/ar/power-local-llm/remynd-review)',
            'المنصات': 'Mac, Windows',
            'الترخيص': 'Proprietary',
            'الفرق الأساسي': 'يسجل نشاطك ويمد المساعدات بالسياق، وهو مغلق المصدر',
          },
        ],
        note: 'تتقاطع هذه الأدوات لكنها تعمل بطرق مختلفة، ولم يُختبر أي منها مقابل total-agent-memory.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل total-agent-memory مجاني؟',
            a: 'البرنامج برخصة MIT ومجاني، ويعرض الموقع خطط دعم مدفوعة للفرق.',
          },
          {
            q: 'أي الوكلاء يمكنهم استخدامه؟',
            a: 'أي عميل MCP بحسب README. ويذكر المعالج Claude Code وClaude Desktop وCodex وCursor وWindsurf وGemini CLI وCline وOpenCode.',
          },
          {
            q: 'أين تُحفظ الذاكرة؟',
            a: 'في `~/.tam/` افتراضيًا، ويغيّر المتغير `TAM_MEMORY_DIR` المكان.',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'بعد تنزيل النماذج يوصف الإعداد الافتراضي بأنه لا يستدعي نماذج لغوية. أوقف فحص التحديثات إن كان الاتصال ممنوعًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق total-agent-memory النظر إذا أردت أن يتذكر وكلاء البرمجة القرارات دون حساب سحابي وكنت مرتاحًا لسطر الأوامر. قرّر أولًا إن كانت خطافات الالتقاط مناسبة لجهازك، وانسخ احتياطيًا قبل الترقية، وعامل المخزن على أنه حساس. لم تُختبر جودة الاسترجاع هنا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[totalmemory.dev](https://totalmemory.dev)، قُرئ في 25 ديسمبر 2026.',
          '[تدفق بيانات البرنامج](https://totalmemory.dev/docs/concepts/privacy): الخطافات والإخفاء والشبكة.',
          '[مستودع GitHub](https://github.com/vbcherepanov/total-agent-memory): README والترخيص وسجل التغييرات.',
          '[قائمة الإصدارات](https://github.com/vbcherepanov/total-agent-memory/releases): الإصدار 15.1.0 وتاريخه.',
          '[سياسة خصوصية الموقع](https://totalmemory.dev/privacy): اسم المسؤول.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[claude-mem](/ar/power-local-llm/claude-mem-review) — أداة ذاكرة لجلسات البرمجة.',
          '[LongMemory](/ar/power-local-llm/longmemory-review) — مشروع ذاكرة محلية للوكلاء.',
          '[ReMynd](/ar/power-local-llm/remynd-review) — مسجل نشاط يزوّد المساعدات.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'total-agent-memory 리뷰: 캡처 훅이 저장하는 것',
    seoTitle: 'total-agent-memory 리뷰: 캡처 훅이 저장하는 것',
    intro: '[total-agent-memory](https://totalmemory.dev)는 Vitalii Cherepanov가 만든 AI 코딩 에이전트용 오픈소스 기억 서버입니다. 결정, 해결책, 프로젝트 사실을 내 컴퓨터에 저장하고 Model Context Protocol(MCP)로 돌려줍니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 사이트, 문서, GitHub 저장소를 근거로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'total-agent-memory는 MCP로 코딩 에이전트에 로컬 기억을 주는 MIT 라이선스 서버입니다. 캡처 훅은 프롬프트와 도구 출력을 디스크에 기록합니다. 설치 전 확인점을 정리했습니다.',
    twitterDescription: 'total-agent-memory 리뷰: MCP로 쓰는 오픈소스 로컬 기억 서버. 훅이 무엇을 저장하고 설치 전에 무엇을 확인해야 하는지.',
    audience: 'Claude Code, Codex CLI, Cursor 등 MCP 클라이언트를 쓰면서 설치 전에 기억 서버가 무엇을 남기는지 알고 싶은 개발자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'total-agent-memory 리뷰',
    targetKeywords: ['total-agent-memory 리뷰', 'total-agent-memory MCP', 'Claude Code 기억', '로컬 에이전트 기억 서버'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**total-agent-memory는 MIT 라이선스의 무료 기억 서버로, 코딩 에이전트가 SQLite 기반 로컬 저장소에서 이전 결정을 불러옵니다.** **Claude Code 캡처 훅을 켜면 프롬프트와 도구 출력이 디스크에 기록되며, 비밀 정보 가림은 프로젝트 스스로 보장이 아니라고 밝힙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'total-agent-memory는 클라우드 서비스가 필요합니까?',
        answer: '문서에 따르면 필요하지 않습니다. 임베딩과 재정렬은 로컬에서 실행되고 기본 설정은 저장이나 검색 때 언어 모델을 호출하지 않습니다. 클라우드 업체는 직접 설정한 경우에만 텍스트를 받습니다.',
        bullets: [
          '라이선스는 MIT이며 팀용 유료 지원은 별도입니다.',
          'Python 3.11 이상이 필요하고 개발자에 따르면 GPU는 필요 없습니다.',
          '첫 실행 때 약 370MB의 모델을 내려받습니다.',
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
        label: 'total-agent-memory란 무엇입니까?',
        anchor: 'what-is-total-agent-memory',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사양',
        anchor: 'requirements',
      },
      {
        label: '개발 측이 설명하는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '추천 대상',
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
            text: 'total-agent-memory는 AI 코딩 에이전트에 이전 세션을 검색할 수 있는 기록을 제공하는 로컬 MCP 기억 서버입니다.',
          },
          {
            type: 'plain-terms',
            text: '코딩 에이전트에게 결정을 기억해 달라고 하면 이후 세션에서 다시 묻지 않고 찾아봅니다.',
          },
        ],
        items: [
          '버전: 15.1.0, 2026년 12월 24일 GitHub 공개로 방치 경고는 해당되지 않습니다.',
          '라이선스: MIT, 오픈소스.',
          '유지 관리: 프로젝트에 따르면 독립 개발자 한 명.',
          '가격: 소프트웨어는 무료이며 팀용 유료 지원이 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발자의 페이지와 저장소를 근거로 했습니다. PromptQuorum은 실행하지 않았으므로 검색 품질, 속도, 가림 성능은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**처음에 눈에 띄지 않는 점:** 캡처 훅을 쓰면 기억해 달라고 한 것뿐 아니라 프롬프트와 도구 출력도 저장됩니다.',
          '**비밀 정보:** 문서에 따르면 가림은 패턴 방식이라 모두 잡지 못합니다. 로그인 정보를 기억시키지 마십시오.',
          '**업그레이드:** 15.0.0 변경 기록은 첫 실행 때 스키마 마이그레이션이 돌기 때문에 먼저 데이터베이스를 백업하라고 안내합니다.',
          '**대안이 나은 경우:** 코딩 세션용 다른 기억 도구와 비교하려면 [claude-mem](/ko/power-local-llm/claude-mem-review)을 보십시오.',
          '**이 페이지가 더하는 것:** 무엇이 기록되고 무엇이 밖으로 나가며 무엇을 확인하지 못했는지 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-total-agent-memory',
        title: 'total-agent-memory란 무엇입니까?',
        content: [
          '**total-agent-memory는 저장소마다 SQLite 데이터베이스를 중심으로 한 디렉터리(기본값 `~/.tam/`)에 두고 MCP 클라이언트에 제공합니다.** README에 따르면 전문 검색, 로컬 임베딩, 퍼지 매칭, 지식 그래프를 결합한 뒤 로컬에서 재정렬합니다.',
          '개발자에 따르면 같은 패키지를 개인, 부서, 회사 영역을 나누고 역할과 감사 기록을 갖춘 팀 서버로도 실행할 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**설치 경로는 여러 가지이며 Python 패키지는 짧은 방법입니다.**'],
        columns: ['항목', '받는 곳'],
        rows: [
          {
            '항목': 'Python 패키지',
            '받는 곳': '`pip install total-agent-memory` 후 `tam setup`',
          },
          {
            '항목': '다른 방법',
            '받는 곳': 'pipx, uvx, npx 커넥터, Docker, Claude Code 또는 Codex 플러그인',
          },
          {
            '항목': '소스',
            '받는 곳': '[GitHub 저장소](https://github.com/vbcherepanov/total-agent-memory)',
          },
          {
            '항목': '웹사이트',
            '받는 곳': '[totalmemory.dev](https://totalmemory.dev)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 곳': '[웹사이트 방침](https://totalmemory.dev/privacy); [소프트웨어 데이터 흐름](https://totalmemory.dev/docs/concepts/privacy)',
          },
          {
            '항목': '유료 지원',
            '받는 곳': '[팀 요금제](https://totalmemory.dev/pricing)',
          },
        ],
        note: 'README에 따르면 설정 마법사는 Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline, OpenCode를 감지하며 `tam setup --dry-run`은 쓰지 않고 변경 내용만 보여 줍니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: ['**Python 3.11 이상이 필요하며 문서에 따르면 GPU, 계정, API 키는 필요하지 않습니다.**'],
        columns: ['항목', '출처의 설명'],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'CI에서 Ubuntu, Windows, macOS를 테스트',
          },
          {
            '항목': 'Python',
            '출처의 설명': '3.11 이상',
          },
          {
            '항목': '모델 내려받기',
            '출처의 설명': '첫 실행 때 약 370MB',
          },
          {
            '항목': '디스크',
            '출처의 설명': '빠른 시작 기준 여유 공간 약 2GB',
          },
          {
            '항목': 'RAM',
            '출처의 설명': '최소 사양을 찾지 못함',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '개발 측이 설명하는 기능',
        items: [
          '**기억 유형.** 결정, 해결책, 사실, 오류, 세션 요약.',
          '**혼합 검색.** 전문, 임베딩, 퍼지, 그래프 결과를 합쳐 로컬에서 재정렬.',
          '**유효 기간이 있는 사실.** 기간을 지정할 수 있고 새 값이 이전 값을 대체합니다.',
          '**설정.** 마법사가 지원 에이전트에 서버를 등록합니다.',
          '**팀 모드.** 영역 분리, 역할, 작성자, 감사 기록을 갖춘 게이트웨이.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**문서는 소프트웨어에 계정, 원격 측정, 분석이 없다고 밝힙니다.** Claude Code 훅은 프롬프트, 도구 출력, 대화 기록 추출 내용을 로컬 저장소에 씁니다. 프로젝트에 따르면 14.6.0부터는 기록 전에 알려진 키와 토큰 패턴을 제거하고, 15.1.0은 `.env` 같은 민감한 파일의 내용을 버립니다.',
          '네트워크 통신은 Hugging Face 또는 예비 저장소에서의 첫 모델 내려받기, `TAM_UPDATE_CHECK=0`으로 끌 수 있는 주간 업데이트 확인, 직접 설정한 클라우드 업체에서 발생합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발자 측 설명입니다. PromptQuorum은 코드와 통신을 점검하지 않았습니다. 저장 폴더는 민감 정보로 다루고 프롬프트를 수집하기 전에 고용주나 고객의 규정을 확인하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**코딩 에이전트를 매일 쓰며** 기억을 자기 컴퓨터에 두고 싶은 개발자.',
          '**코드를 확인하거나 고치려는 사람.** MIT 라이선스입니다.',
          '**맞지 않는 경우:** 프롬프트를 절대 기록하면 안 되는 업무. 캡처 훅을 끄면 예외입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**검색 품질.** 사이트와 README의 벤치마크 수치는 개발자가 측정한 것으로 재현하지 않았습니다.',
          '**가림.** 어떤 비밀 정보가 빠져나가는지 시험하지 않았습니다.',
          '**지속성.** 프로젝트는 회사 없이 유지 관리자 한 명이라고 설명합니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: ['앱', '플랫폼', '라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[claude-mem](/ko/power-local-llm/claude-mem-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '주요 차이': '코딩 세션 간 기억 도구로, 무엇을 수집하는지 비교하십시오',
          },
          {
            '앱': '[LongMemory](/ko/power-local-llm/longmemory-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '주요 차이': '에이전트용 다른 로컬 기억 프로젝트',
          },
          {
            '앱': '[ReMynd](/ko/power-local-llm/remynd-review)',
            '플랫폼': 'Mac, Windows',
            '라이선스': 'Proprietary',
            '주요 차이': '활동을 기록해 도우미에 맥락을 제공하며 소스 비공개',
          },
        ],
        note: '기능은 겹치지만 방식이 다릅니다. total-agent-memory와 비교 테스트한 도구는 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'total-agent-memory는 무료입니까?',
            a: '소프트웨어는 MIT 라이선스로 무료입니다. 사이트에는 팀용 유료 지원 요금제가 있습니다.',
          },
          {
            q: '어떤 에이전트가 쓸 수 있습니까?',
            a: 'README에 따르면 모든 MCP 클라이언트입니다. 마법사는 Claude Code, Claude Desktop, Codex, Cursor, Windsurf, Gemini CLI, Cline, OpenCode를 명시합니다.',
          },
          {
            q: '기억은 어디에 저장됩니까?',
            a: '기본값은 `~/.tam/`이며 `TAM_MEMORY_DIR` 변수로 바꿉니다.',
          },
          {
            q: '오프라인에서 작동합니까?',
            a: '모델을 받은 뒤 기본 설정은 언어 모델 호출 없이 동작한다고 설명됩니다. 통신이 금지되면 업데이트 확인을 끄십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '클라우드 계정 없이 코딩 에이전트가 결정을 기억하길 원하고 명령줄 설치가 부담스럽지 않다면 살펴볼 만합니다. 먼저 캡처 훅을 켤지 정하고, 업그레이드 전에 백업하며, 저장소는 민감 정보로 다루십시오. 검색 품질은 여기서 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[totalmemory.dev](https://totalmemory.dev), 2026년 12월 25일 확인.',
          '[소프트웨어 데이터 흐름](https://totalmemory.dev/docs/concepts/privacy): 훅, 가림, 네트워크.',
          '[GitHub 저장소](https://github.com/vbcherepanov/total-agent-memory): README, 라이선스, 변경 기록.',
          '[릴리스 목록](https://github.com/vbcherepanov/total-agent-memory/releases): 15.1.0 버전과 날짜.',
          '[웹사이트 개인정보 처리방침](https://totalmemory.dev/privacy): 관리자 이름.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[claude-mem](/ko/power-local-llm/claude-mem-review) — 코딩 세션용 기억 도구입니다.',
          '[LongMemory](/ko/power-local-llm/longmemory-review) — 에이전트용 로컬 기억 프로젝트입니다.',
          '[ReMynd](/ko/power-local-llm/remynd-review) — 활동을 기록해 도우미에 전달하는 도구입니다.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
