// Uteke Review
// Slug: uteke-review
// Companion to: mem0-review, remembra-review, agentmemory-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/codecoradev/uteke (README, INSTALL.md, release v0.24.2, open issues), uteke.app (legal/privacy, legal/terms, security, pricing).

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
    originalSource: 'https://uteke.app',
    nugget: {
      angle: 'cloud data flow',
      fact: 'The Uteke Cloud privacy policy says the text of every memory, document chunk and search query goes to Modal Labs to compute embeddings; the self-hosted engine embeds locally.',
      sourceUrl: 'https://uteke.app/legal/privacy',
      readDate: '2026-12-25',
    },
    title: 'Uteke Review: Offline Memory, but the Cloud Sends Text to Modal',
    seoTitle: 'Uteke Review: Offline Memory, Cloud Text Goes to Modal',
    intro: 'Uteke is an open-source long-term memory for AI agents from CodeCora: a single Rust program you can run yourself, or a hosted service called Uteke Cloud. This review covers version 0.24.2, released on 27 November 2026, with the latest commits on 23 December 2026. It rests on the [project README](https://github.com/codecoradev/uteke) and the legal and pricing pages on [uteke.app](https://uteke.app), read on 25 December 2026. PromptQuorum has not installed or tested it.',
    metaDescription: 'Uteke review: offline agent memory in one Rust binary. The hosted Uteke Cloud sends memory text to Modal for embeddings. Install, prices and limits.',
    twitterDescription: 'Uteke review: self-hosted agent memory stays local, while the hosted cloud sends text to Modal for embeddings.',
    audience: 'Developers choosing between running an agent memory themselves and paying for a hosted one.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Uteke review',
    targetKeywords: [
      'uteke',
      'uteke review',
      'uteke mcp',
      'uteke cloud privacy',
      'local ai agent memory',
      'uteke self host',
      'uteke rust memory',
    ],
    current_models_mentioned: [
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Uteke is a memory server for AI agents that runs offline as one program, with no API key and, according to the project, no telemetry.** **The hosted Uteke Cloud works differently: its privacy policy says your text is sent to Modal Labs to be embedded.**',
    quickAnswerTop: {
      en: {
        question: 'Is Uteke private?',
        answer: 'It depends on which version you use. Self-hosted, the README says memories never leave your machine; with Uteke Cloud they are stored on CodeCora\'s server in Singapore and processed by the providers the policy lists.',
        bullets: [
          'Self-hosting is free under Apache-2.0.',
          'Uteke Cloud starts free and has daily limits.',
          'Binaries exist for Apple Silicon Macs, Linux and Windows.',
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
        label: 'What Is Uteke?',
        anchor: 'what-is-uteke',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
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
        anchor: 'not-verified',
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
            text: 'Uteke stores what your agents learn and finds it again by meaning and by keyword, over MCP, a command line or HTTP.',
          },
          {
            type: 'plain-terms',
            text: 'It is a notebook your AI tools share, so you do not have to explain your project again in every new chat.',
          },
        ],
        items: [
          'The local engine downloads an embedding model of about 200 MB once, then needs no network for memory operations.',
          'A daily check for new releases can be turned off with `UTEKE_NO_UPDATE_CHECK=1`.',
          'Version 0.24.2 and commits of 23 December 2026 mean no stale-project warning applies.',
          'Intel Macs get no prebuilt binary and have to build from source.',
          'Maker: CodeCora Dev; the pages read name no company country.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not run Uteke. Speed, privacy behaviour and benchmark figures are the maker\'s statements.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Two different data paths.** The [security page](https://uteke.app/security) says no AI reads memories on recall, while the [privacy policy](https://uteke.app/legal/privacy) (updated 5 November 2026) says Modal Labs receives the text of each memory, document chunk and search query to compute embeddings. Read both before using the cloud. The policy adds that Modal keeps none of that text.',
          '**Cloud retention.** The policy says unpinned memories unused for 180 days may be retired from search.',
          '**Plans are in flux.** The [pricing page](https://uteke.app/pricing) lists $5 and $12 monthly plans, while the terms updated on 11 December 2026 still describe a free beta.',
          '**Do not keep the only copy.** The terms ask you not to store irreplaceable data only in the cloud during the beta.',
          '**Documents may not be masked.** The project\'s own [issue 1880](https://github.com/codecoradev/uteke/issues/1880), open on 25 December 2026, says secrets are masked for memories but stored as written in documents.',
        ],
      },
      overview: {
        id: 'what-is-uteke',
        title: 'What Is Uteke?',
        content: [
          '**Uteke keeps one memory that several agents can use.** The README names Claude Code, Claude Desktop, Cursor, Codex, Hermes and any MCP client.',
          'Search combines a local EmbeddingGemma model with SQLite full-text search. The README also describes shared rooms, point-in-time recall, a relationship graph and a document store.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Installation is one terminal command; there is no graphical installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS / Linux',
            'How to get it': '`curl -sSL codecora.dev/uteke/install | sh`',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew install codecoradev/tap/uteke`',
          },
          {
            Option: 'Windows',
            'How to get it': 'PowerShell script or binary from [GitHub Releases](https://github.com/codecoradev/uteke/releases)',
          },
          {
            Option: 'Docker',
            'How to get it': 'image `codecoradev/uteke`, see README',
          },
          {
            Option: 'Website',
            'How to get it': '[uteke.app](https://uteke.app)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[uteke.app/legal/privacy](https://uteke.app/legal/privacy)',
          },
        ],
        note: 'The privacy policy covers Uteke Cloud. Read an install script before piping it to a shell.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**All items come from the README; none was tested here.**',
        ],
        items: [
          '**Secret masking.** Text that looks like an API key or token is masked before a memory is stored; a strict mode refuses the write instead.',
          '**Fenced output.** Recalled text is wrapped so an agent treats it as data rather than as instructions.',
          '**Agent hooks.** `uteke connect` installs recall and capture hooks in Claude, Codex or Cursor, and `uteke disconnect` removes them.',
          '**Export and import.** The full store moves as JSONL; vectors are rebuilt on the target.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Self-hosted, data stays in `~/.codecora/uteke/`.** The README states there is no telemetry and no cloud call, apart from the first model download and the release check.',
          'Uteke Cloud is a separate service. Its [privacy policy](https://uteke.app/legal/privacy) lists the account email, your memory content, usage counters and audit events; says content is not used to train models; and names Modal Labs for embeddings. Extraction with Zhipu AI applies only if you turn that feature on.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s declarations. PromptQuorum has not audited the code or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who want memory on their own machine** without Python, Docker or a vector database.',
          '**Teams running their own server** that can secure it.',
          '**Cloud users** who accept the listed providers and storage in Singapore.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'What We Could Not Verify',
        items: [
          '**Recall quality.** The maker reports 98.2% recall@5 on LongMemEval-S. That measures whether the right sessions are found, not answer accuracy, and PromptQuorum did not rerun it.',
          '**Speed**, quoted by the maker as about 45 ms for a warm recall.',
          '**Version maturity.** The project calls itself 0.x and says to expect rough edges.',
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
            App: '[Mem0](/power-local-llm/mem0-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free code (Apache-2.0) / paid hosted',
            'Key difference': 'A library to build into your own agent; defaults call OpenAI',
          },
          {
            App: '[Remembra](/power-local-llm/remembra-review)',
            Platforms: 'Mac, Linux, server',
            'Price / license': 'Free (MIT) / paid cloud',
            'Key difference': 'Cloud by default; self-hosting with Ollama documented',
          },
          {
            App: '[agentmemory](/power-local-llm/agentmemory-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free (Apache-2.0)',
            'Key difference': 'Local server aimed at coding agents',
          },
        ],
        note: 'Check each project page before choosing; none was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What are the free cloud limits?',
            a: 'The pricing page lists 2,000 memories, 100 pages and 100 recalls a day on the free plan.',
          },
          {
            q: 'What happens at a limit?',
            a: 'The page says nothing is deleted; saving stops until you forget entries or upgrade, and reading and export keep working.',
          },
          {
            q: 'Can I delete my cloud account?',
            a: 'Yes. The policy says you can delete it from the portal or ask by email, with deletion within 30 days; trial and voucher records remain.',
          },
          {
            q: 'Does the offline engine ever call the cloud?',
            a: 'The README says nothing in the open-source engine calls Uteke Cloud.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Uteke is an actively developed, compact memory engine with an unusually open set of benchmark receipts. Run it yourself and the data path is short. Choose the hosted service and you are trusting CodeCora plus the providers it names, so read the privacy policy before putting work notes there.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/codecoradev/uteke) — install, features, offline and update-check statements; read 25 December 2026',
          '[Uteke Cloud privacy policy, updated 5 November 2026](https://uteke.app/legal/privacy)',
          '[Pricing page](https://uteke.app/pricing)',
          '[v0.24.2](https://github.com/codecoradev/uteke/releases/tag/v0.24.2) — release of 27 November 2026',
          '[Security page](https://uteke.app/security)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Mem0 Review](/power-local-llm/mem0-review) — a memory library for your own agent.',
          '[Remembra Review](/power-local-llm/remembra-review) — session handoffs for coding agents.',
          '[agentmemory Review](/power-local-llm/agentmemory-review) — a local memory server for coding agents.',
          '[Local LLM Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Uteke Review: Offline Memory, but the Cloud Sends Text to Modal',
      description: 'Uteke review: offline agent memory in one Rust binary. The hosted Uteke Cloud sends memory text to Modal for embeddings. Install, prices and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/uteke-review',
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
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers adding local memory to AI agents',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Uteke',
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
          name: 'CodeCora',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/uteke-review',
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
          name: 'Uteke Review',
          item: 'https://www.promptquorum.com/power-local-llm/uteke-review',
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
    title: 'Uteke-Rezension: Offline-Gedächtnis, doch die Cloud nutzt Modal',
    seoTitle: 'Uteke-Rezension: Offline, doch die Cloud nutzt Modal',
    intro: 'Uteke ist ein quelloffenes Langzeitgedächtnis für KI-Agenten von CodeCora: ein einzelnes Rust-Programm zum Selbstbetreiben oder der gehostete Dienst Uteke Cloud. Diese Rezension betrifft Version 0.24.2 vom 27. November 2026, die letzten Commits stammen vom 23. Dezember 2026. Grundlage sind die [README](https://github.com/codecoradev/uteke) sowie die Rechts- und Preisseiten auf [uteke.app](https://uteke.app), gelesen am 25. Dezember 2026. PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'Uteke-Rezension: Offline-Gedächtnis für Agenten in einem Rust-Programm. Die Uteke Cloud sendet Speichertext für Embeddings an Modal. Preise, Grenzen.',
    twitterDescription: 'Uteke-Rezension: selbst betrieben bleibt alles lokal, die Cloud sendet Text für Embeddings an Modal.',
    audience: 'Entwickler, die zwischen selbst betriebenem und gehostetem Agentengedächtnis wählen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Uteke Rezension',
    targetKeywords: [
      'uteke',
      'uteke review',
      'uteke mcp',
      'uteke cloud datenschutz',
      'lokales gedächtnis ki agenten',
      'uteke selbst hosten',
      'uteke rust',
    ],
    current_models_mentioned: [
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Uteke ist ein Gedächtnisserver für KI-Agenten, der offline als ein Programm läuft, ohne API-Schlüssel und laut Projekt ohne Telemetrie.** **Die gehostete Uteke Cloud arbeitet anders: Laut Datenschutzerklärung wird Ihr Text für Embeddings an Modal Labs geschickt.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Uteke datensparsam?',
        answer: 'Das hängt von der Variante ab. Selbst betrieben verlassen die Erinnerungen laut README nie Ihren Rechner; in der Uteke Cloud liegen sie auf einem CodeCora-Server in Singapur und werden von den in der Erklärung genannten Anbietern verarbeitet.',
        bullets: [
          'Selbstbetrieb ist kostenlos unter Apache-2.0.',
          'Die Uteke Cloud startet kostenlos mit Tageslimits.',
          'Binärdateien gibt es für Apple-Silicon-Macs, Linux und Windows.',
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
        label: 'Was ist Uteke?',
        anchor: 'what-is-uteke',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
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
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'not-verified',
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
            text: 'Uteke speichert, was Ihre Agenten lernen, und findet es nach Bedeutung und Stichwort wieder, per MCP, Kommandozeile oder HTTP.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist ein Notizbuch, das sich Ihre KI-Werkzeuge teilen, damit Sie Ihr Projekt nicht in jedem Chat neu erklären.',
          },
        ],
        items: [
          'Die lokale Engine lädt einmal ein Embedding-Modell von etwa 200 MB und braucht danach für Speicheroperationen kein Netz.',
          'Die tägliche Suche nach neuen Versionen lässt sich mit `UTEKE_NO_UPDATE_CHECK=1` abschalten.',
          'Version 0.24.2 und Commits vom 23. Dezember 2026: kein Warnhinweis für veraltete Projekte.',
          'Für Intel-Macs gibt es keine fertige Binärdatei, dort muss selbst gebaut werden.',
          'Hersteller: CodeCora Dev; ein Firmensitz wird auf den gelesenen Seiten nicht genannt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Uteke nicht ausgeführt. Tempo, Datenschutzverhalten und Benchmarkwerte sind Angaben des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Zwei verschiedene Datenwege.** Laut [Sicherheitsseite](https://uteke.app/security) liest beim Abrufen keine KI die Erinnerungen; laut [Datenschutzerklärung](https://uteke.app/legal/privacy) (Stand 5. November 2026) erhält Modal Labs den Text jeder Erinnerung, jedes Dokumentabschnitts und jeder Suchanfrage zur Embedding-Berechnung. Lesen Sie beides vor der Cloud-Nutzung. Laut Erklärung behält Modal nichts davon.',
          '**Aufbewahrung in der Cloud.** Nicht angeheftete Erinnerungen, die 180 Tage ungenutzt sind, können laut Erklärung aus der Suche genommen werden.',
          '**Tarife im Umbruch.** Die [Preisseite](https://uteke.app/pricing) nennt Monatstarife zu 5 $ und 12 $, die am 11. Dezember 2026 aktualisierten Bedingungen beschreiben noch eine kostenlose Beta. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
          '**Nicht die einzige Kopie dort lassen.** Die Bedingungen raten davon ab, während der Beta unersetzliche Daten nur in der Cloud zu halten.',
          '**Dokumente werden womöglich nicht maskiert.** Laut dem [Issue 1880](https://github.com/codecoradev/uteke/issues/1880) des Projekts, offen am 25. Dezember 2026, werden Geheimnisse in Erinnerungen maskiert, in Dokumenten aber unverändert gespeichert.',
        ],
      },
      overview: {
        id: 'what-is-uteke',
        title: 'Was ist Uteke?',
        content: [
          '**Uteke hält ein Gedächtnis, das mehrere Agenten nutzen können.** Die README nennt Claude Code, Claude Desktop, Cursor, Codex, Hermes und jeden MCP-Client.',
          'Die Suche verbindet ein lokales EmbeddingGemma-Modell mit der SQLite-Volltextsuche. Außerdem beschreibt die README gemeinsame Räume, Abrufe zu einem Zeitpunkt, einen Beziehungsgraphen und einen Dokumentspeicher.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Installiert wird mit einem Terminalbefehl; einen grafischen Installer gibt es nicht.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'macOS / Linux',
            Bezug: '`curl -sSL codecora.dev/uteke/install | sh`',
          },
          {
            Option: 'Homebrew',
            Bezug: '`brew install codecoradev/tap/uteke`',
          },
          {
            Option: 'Windows',
            Bezug: 'PowerShell-Skript oder Binärdatei aus den [GitHub-Releases](https://github.com/codecoradev/uteke/releases)',
          },
          {
            Option: 'Docker',
            Bezug: 'Image `codecoradev/uteke`, siehe README',
          },
          {
            Option: 'Website',
            Bezug: '[uteke.app](https://uteke.app)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[uteke.app/legal/privacy](https://uteke.app/legal/privacy)',
          },
        ],
        note: 'Die Datenschutzerklärung gilt für die Uteke Cloud. Lesen Sie ein Installationsskript, bevor Sie es an die Shell weiterreichen.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle Punkte stammen aus der README; keiner wurde hier getestet.**',
        ],
        items: [
          '**Maskierung von Geheimnissen.** Was wie ein API-Schlüssel oder Token aussieht, wird vor dem Speichern unkenntlich gemacht; ein strenger Modus lehnt das Schreiben ab.',
          '**Abgeschirmte Ausgabe.** Abgerufener Text wird so verpackt, dass ein Agent ihn als Daten und nicht als Anweisung behandelt.',
          '**Agenten-Hooks.** `uteke connect` richtet Abruf- und Erfassungs-Hooks in Claude, Codex oder Cursor ein, `uteke disconnect` entfernt sie.',
          '**Export und Import.** Der gesamte Bestand wird als JSONL übertragen; Vektoren werden am Ziel neu berechnet.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Selbst betrieben liegen die Daten unter `~/.codecora/uteke/`.** Laut README gibt es keine Telemetrie und keinen Cloud-Aufruf, abgesehen vom ersten Modell-Download und der Versionsprüfung.',
          'Die Uteke Cloud ist ein eigener Dienst. Ihre [Datenschutzerklärung](https://uteke.app/legal/privacy) nennt Konto-E-Mail, Speicherinhalte, Nutzungszähler und Prüfereignisse, schließt das Training von Modellen mit den Inhalten aus und nennt Modal Labs für Embeddings. Die Extraktion mit Zhipu AI gilt nur, wenn Sie sie einschalten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Herstellers. PromptQuorum hat den Code nicht geprüft und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Entwickler, die ein Gedächtnis auf dem eigenen Rechner** ohne Python, Docker oder Vektordatenbank wollen.',
          '**Teams mit eigenem Server**, die ihn absichern können.',
          '**Cloud-Nutzer**, die die genannten Anbieter und die Speicherung in Singapur akzeptieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Abrufqualität.** Der Hersteller nennt 98,2 % Recall@5 auf LongMemEval-S. Das misst, ob die richtigen Sitzungen gefunden werden, nicht die Antwortgenauigkeit; PromptQuorum hat es nicht nachgerechnet.',
          '**Tempo**, laut Hersteller rund 45 ms für einen Abruf im warmen Zustand.',
          '**Reifegrad.** Das Projekt bezeichnet sich als 0.x und kündigt Ecken und Kanten an.',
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
            App: '[Mem0](/de/power-local-llm/mem0-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Code frei (Apache-2.0) / Hosting kostet',
            'Wichtigster Unterschied': 'Bibliothek für eigene Agenten; ruft ab Werk OpenAI auf',
          },
          {
            App: '[Remembra](/de/power-local-llm/remembra-review)',
            Plattformen: 'Mac, Linux, Server',
            'Preis / Lizenz': 'Frei (MIT) / Cloud kostet',
            'Wichtigster Unterschied': 'Ab Werk Cloud; Selbstbetrieb mit Ollama dokumentiert',
          },
          {
            App: '[agentmemory](/de/power-local-llm/agentmemory-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos (Apache-2.0)',
            'Wichtigster Unterschied': 'Lokaler Server für Coding-Agenten',
          },
        ],
        note: 'Prüfen Sie vor der Wahl die jeweilige Projektseite; ein Vergleichstest fand nicht statt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welche Grenzen hat der kostenlose Cloud-Tarif?',
            a: 'Laut Preisseite 2.000 Erinnerungen, 100 Seiten und 100 Abrufe pro Tag.',
          },
          {
            q: 'Was passiert am Limit?',
            a: 'Laut Seite wird nichts gelöscht; das Speichern pausiert, bis Sie Einträge entfernen oder wechseln, Lesen und Export gehen weiter.',
          },
          {
            q: 'Kann ich das Cloud-Konto löschen?',
            a: 'Ja, im Portal oder per E-Mail mit Löschung binnen 30 Tagen; Test- und Gutscheinvermerke bleiben erhalten.',
          },
          {
            q: 'Ruft die Offline-Engine die Cloud auf?',
            a: 'Laut README ruft nichts in der Open-Source-Engine die Uteke Cloud auf.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Uteke ist eine aktiv entwickelte, schlanke Gedächtnis-Engine mit ungewöhnlich offen belegten Benchmarks. Im Selbstbetrieb ist der Datenweg kurz. Wer den gehosteten Dienst wählt, vertraut CodeCora und den genannten Anbietern; lesen Sie daher die Datenschutzerklärung, bevor Arbeitsnotizen dort landen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README](https://github.com/codecoradev/uteke) — Installation, Funktionen, Angaben zu Offline-Betrieb und Versionsprüfung; gelesen am 25. Dezember 2026',
          '[Datenschutzerklärung der Uteke Cloud, Stand 5. November 2026](https://uteke.app/legal/privacy)',
          '[Preisseite](https://uteke.app/pricing)',
          '[v0.24.2](https://github.com/codecoradev/uteke/releases/tag/v0.24.2) — Version vom 27. November 2026',
          '[Sicherheitsseite](https://uteke.app/security)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Mem0 Review](/de/power-local-llm/mem0-review) — Gedächtnisbibliothek für eigene Agenten.',
          '[Remembra Review](/de/power-local-llm/remembra-review) — Sitzungsübergaben für Coding-Agenten.',
          '[agentmemory Review](/de/power-local-llm/agentmemory-review) — lokaler Gedächtnisserver für Coding-Agenten.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — weitere Werkzeuge für lokale KI.',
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
    title: 'Avis Uteke : mémoire hors ligne, mais le cloud passe par Modal',
    seoTitle: 'Avis Uteke : hors ligne, mais le cloud passe par Modal',
    intro: 'Uteke est une mémoire à long terme open source pour agents IA, éditée par CodeCora : un programme Rust unique à héberger soi-même, ou le service Uteke Cloud. Cet avis porte sur la version 0.24.2 du 27 novembre 2026, les derniers commits datant du 23 décembre 2026. Il s’appuie sur le [README](https://github.com/codecoradev/uteke) et les pages juridiques et tarifaires de [uteke.app](https://uteke.app), lus le 25 décembre 2026. PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Avis Uteke : mémoire d’agents hors ligne en un binaire Rust. L’offre Uteke Cloud envoie le texte à Modal pour les embeddings. Prix et limites.',
    twitterDescription: 'Avis Uteke : auto-hébergé, tout reste local ; le cloud envoie le texte à Modal pour les embeddings.',
    audience: 'Développeurs qui hésitent entre héberger eux-mêmes la mémoire de leurs agents et payer un service.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Uteke',
    targetKeywords: [
      'uteke',
      'uteke review',
      'uteke mcp',
      'uteke cloud confidentialité',
      'mémoire locale agent ia',
      'uteke auto-hébergé',
      'uteke rust',
    ],
    current_models_mentioned: [
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Uteke est un serveur de mémoire pour agents IA qui fonctionne hors ligne en un seul programme, sans clé d’API et, selon le projet, sans télémétrie.** **L’offre Uteke Cloud fonctionne autrement : sa politique de confidentialité indique que votre texte est envoyé à Modal Labs pour calculer les embeddings.**',
    quickAnswerTop: {
      fr: {
        question: 'Uteke respecte-t-il la confidentialité ?',
        answer: 'Cela dépend de la version. Auto-hébergé, les souvenirs ne quittent jamais votre machine selon le README ; dans Uteke Cloud, ils sont stockés sur un serveur de CodeCora à Singapour et traités par les prestataires listés.',
        bullets: [
          'L’auto-hébergement est gratuit sous Apache-2.0.',
          'Uteke Cloud démarre gratuitement avec des limites quotidiennes.',
          'Des binaires existent pour Mac Apple Silicon, Linux et Windows.',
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
        label: 'Avant l’installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Uteke ?',
        anchor: 'what-is-uteke',
      },
      {
        label: 'Téléchargement et installation',
        anchor: 'get-it',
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
        label: 'À qui il s’adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'not-verified',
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
            text: 'Uteke enregistre ce qu’apprennent vos agents et le retrouve par le sens et par mots-clés, via MCP, ligne de commande ou HTTP.',
          },
          {
            type: 'plain-terms',
            text: 'C’est un carnet que vos outils d’IA partagent, pour ne pas réexpliquer votre projet à chaque conversation.',
          },
        ],
        items: [
          'Le moteur local télécharge une fois un modèle d’embedding d’environ 200 Mo, puis fonctionne sans réseau pour la mémoire.',
          'La vérification quotidienne des versions se coupe avec `UTEKE_NO_UPDATE_CHECK=1`.',
          'Version 0.24.2 et commits du 23 décembre 2026 : pas d’avertissement de projet délaissé.',
          'Aucun binaire précompilé pour les Mac Intel, qui doivent compiler.',
          'Éditeur : CodeCora Dev ; les pages lues n’indiquent pas de pays pour l’entreprise.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a pas exécuté Uteke. Vitesse, comportement et scores sont les déclarations de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant l’installation',
        items: [
          '**Deux circuits de données différents.** La [page sécurité](https://uteke.app/security) dit qu’aucune IA ne lit les souvenirs au rappel, tandis que la [politique de confidentialité](https://uteke.app/legal/privacy) (mise à jour le 5 novembre 2026) indique que Modal Labs reçoit le texte de chaque souvenir, extrait de document et requête pour calculer les embeddings. Lisez les deux avant d’utiliser le cloud. La politique précise que Modal ne conserve rien de ce texte.',
          '**Conservation.** Les souvenirs non épinglés inutilisés pendant 180 jours peuvent être retirés de la recherche.',
          '**Offres mouvantes.** La [page des tarifs](https://uteke.app/pricing) affiche 5 $ et 12 $ par mois, alors que les conditions mises à jour le 11 décembre 2026 décrivent encore une bêta gratuite. Prix en dollars US ; les prix en France peuvent varier.',
          '**Gardez une autre copie.** Les conditions déconseillent de ne conserver des données irremplaçables que dans le cloud pendant la bêta.',
          '**Les documents peuvent ne pas être masqués.** Selon le [ticket 1880](https://github.com/codecoradev/uteke/issues/1880) du projet, ouvert le 25 décembre 2026, les secrets sont masqués dans les souvenirs mais stockés tels quels dans les documents.',
        ],
      },
      overview: {
        id: 'what-is-uteke',
        title: 'Qu’est-ce que Uteke ?',
        content: [
          '**Uteke tient une mémoire commune à plusieurs agents.** Le README cite Claude Code, Claude Desktop, Cursor, Codex, Hermes et tout client MCP.',
          'La recherche combine un modèle EmbeddingGemma local et la recherche plein texte de SQLite. Le README décrit aussi des salles partagées, un rappel à une date donnée, un graphe de relations et un stockage de documents.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement et installation',
        content: [
          '**L’installation tient en une commande ; il n’y a pas d’installateur graphique.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'macOS / Linux',
            'Comment l’obtenir': '`curl -sSL codecora.dev/uteke/install | sh`',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew install codecoradev/tap/uteke`',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': 'script PowerShell ou binaire des [versions GitHub](https://github.com/codecoradev/uteke/releases)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': 'image `codecoradev/uteke`, voir le README',
          },
          {
            Option: 'Site officiel',
            'Comment l’obtenir': '[uteke.app](https://uteke.app)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[uteke.app/legal/privacy](https://uteke.app/legal/privacy)',
          },
        ],
        note: 'La politique de confidentialité concerne Uteke Cloud. Lisez un script d’installation avant de le transmettre au shell.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tous les points viennent du README ; aucun n’a été testé ici.**',
        ],
        items: [
          '**Masquage des secrets.** Ce qui ressemble à une clé d’API ou un jeton est masqué avant l’enregistrement ; un mode strict refuse l’écriture.',
          '**Sortie encadrée.** Le texte rappelé est balisé pour que l’agent le traite comme une donnée et non comme une instruction.',
          '**Hooks d’agents.** `uteke connect` installe des hooks de rappel et de capture dans Claude, Codex ou Cursor, `uteke disconnect` les retire.',
          '**Export et import.** Tout le contenu se transfère en JSONL ; les vecteurs sont recalculés à l’arrivée.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**En auto-hébergement, les données restent dans `~/.codecora/uteke/`.** Le README annonce aucune télémétrie ni appel au cloud, hors premier téléchargement du modèle et vérification des versions.',
          'Uteke Cloud est un service distinct. Sa [politique](https://uteke.app/legal/privacy) liste l’e-mail du compte, le contenu mémorisé, des compteurs d’usage et des événements d’audit, exclut l’entraînement de modèles avec ce contenu et cite Modal Labs pour les embeddings. L’extraction par Zhipu AI ne s’applique que si vous l’activez.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur. PromptQuorum n’a ni audité le code ni analysé le trafic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les développeurs qui veulent une mémoire sur leur machine** sans Python, Docker ni base vectorielle.',
          '**Les équipes avec leur propre serveur** capables de le sécuriser.',
          '**Les utilisateurs du cloud** qui acceptent les prestataires cités et le stockage à Singapour.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité du rappel.** L’éditeur annonce 98,2 % de recall@5 sur LongMemEval-S. Cela mesure si les bonnes sessions sont retrouvées, pas l’exactitude des réponses ; PromptQuorum n’a pas refait le calcul.',
          '**Vitesse**, donnée par l’éditeur à environ 45 ms pour un rappel à chaud.',
          '**Maturité.** Le projet se dit en 0.x et prévient de quelques aspérités.',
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
            Application: '[Mem0](/fr/power-local-llm/mem0-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Code libre (Apache-2.0) / hébergé payant',
            'Différence principale': 'Bibliothèque pour votre agent ; OpenAI par défaut',
          },
          {
            Application: '[Remembra](/fr/power-local-llm/remembra-review)',
            Plateformes: 'Mac, Linux, serveur',
            'Prix / licence': 'Gratuit (MIT) / cloud payant',
            'Différence principale': 'Cloud par défaut ; auto-hébergement avec Ollama documenté',
          },
          {
            Application: '[agentmemory](/fr/power-local-llm/agentmemory-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit (Apache-2.0)',
            'Différence principale': 'Serveur local pour agents de code',
          },
        ],
        note: 'Consultez chaque page de projet avant de choisir ; aucun test comparatif n’a été mené.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelles sont les limites gratuites du cloud ?',
            a: 'La page des tarifs indique 2 000 souvenirs, 100 pages et 100 rappels par jour.',
          },
          {
            q: 'Que se passe-t-il à la limite ?',
            a: 'Rien n’est supprimé selon la page ; l’enregistrement s’arrête jusqu’à un effacement ou un changement d’offre, lecture et export restant possibles.',
          },
          {
            q: 'Peut-on supprimer le compte cloud ?',
            a: 'Oui, depuis le portail ou par e-mail sous 30 jours ; les traces d’essai et de bons restent.',
          },
          {
            q: 'Le moteur hors ligne appelle-t-il le cloud ?',
            a: 'Selon le README, rien dans le moteur open source n’appelle Uteke Cloud.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Uteke est un moteur de mémoire compact, activement développé, avec des résultats de benchmark publiés de façon inhabituellement ouverte. En auto-hébergement, le circuit des données est court. Avec le service hébergé, vous faites confiance à CodeCora et aux prestataires cités : lisez la politique avant d’y placer des notes de travail.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/codecoradev/uteke) — installation, fonctions, mode hors ligne et vérification des versions ; lu le 25 décembre 2026',
          '[Politique de confidentialité d’Uteke Cloud, mise à jour le 5 novembre 2026](https://uteke.app/legal/privacy)',
          '[Page des tarifs](https://uteke.app/pricing)',
          '[v0.24.2](https://github.com/codecoradev/uteke/releases/tag/v0.24.2) — version du 27 novembre 2026',
          '[Page sécurité](https://uteke.app/security)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Mem0 Review](/fr/power-local-llm/mem0-review) — bibliothèque de mémoire pour votre agent.',
          '[Remembra Review](/fr/power-local-llm/remembra-review) — passation de sessions entre agents de code.',
          '[agentmemory Review](/fr/power-local-llm/agentmemory-review) — serveur de mémoire local pour agents de code.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale.',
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
    title: 'Reseña de Uteke: memoria sin conexión, pero la nube usa Modal',
    seoTitle: 'Reseña de Uteke: sin conexión, pero la nube usa Modal',
    intro: 'Uteke es una memoria a largo plazo de código abierto para agentes de IA, de CodeCora: un único programa en Rust que alojas tú, o el servicio Uteke Cloud. Esta reseña se refiere a la versión 0.24.2 del 27 de noviembre de 2026, con últimos commits del 23 de diciembre de 2026. Se basa en el [README](https://github.com/codecoradev/uteke) y en las páginas legales y de precios de [uteke.app](https://uteke.app), leídos el 25 de diciembre de 2026. PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Reseña de Uteke: memoria de agentes sin conexión en un binario Rust. La nube Uteke Cloud envía el texto a Modal para embeddings. Precios y límites.',
    twitterDescription: 'Reseña de Uteke: autoalojado todo queda en local; la nube envía el texto a Modal para los embeddings.',
    audience: 'Desarrolladores que dudan entre alojar la memoria de sus agentes o pagar un servicio.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Uteke',
    targetKeywords: [
      'uteke',
      'uteke review',
      'uteke mcp',
      'uteke cloud privacidad',
      'memoria local agentes ia',
      'uteke autoalojado',
      'uteke rust',
    ],
    current_models_mentioned: [
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Uteke es un servidor de memoria para agentes de IA que funciona sin conexión como un solo programa, sin clave de API y, según el proyecto, sin telemetría.** **Uteke Cloud funciona de otro modo: su política de privacidad dice que tu texto se envía a Modal Labs para calcular embeddings.**',
    quickAnswerTop: {
      es: {
        question: '¿Es privado Uteke?',
        answer: 'Depende de la versión. Autoalojado, el README dice que los recuerdos nunca salen de tu equipo; en Uteke Cloud se guardan en un servidor de CodeCora en Singapur y los tratan los proveedores que enumera la política.',
        bullets: [
          'Autoalojarlo es gratis con licencia Apache-2.0.',
          'Uteke Cloud empieza gratis y tiene límites diarios.',
          'Hay binarios para Mac con Apple Silicon, Linux y Windows.',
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
        label: '¿Qué es Uteke?',
        anchor: 'what-is-uteke',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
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
        anchor: 'not-verified',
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
            text: 'Uteke guarda lo que aprenden tus agentes y lo recupera por significado y por palabra clave, vía MCP, línea de comandos o HTTP.',
          },
          {
            type: 'plain-terms',
            text: 'Es un cuaderno que comparten tus herramientas de IA, para no volver a explicar el proyecto en cada chat.',
          },
        ],
        items: [
          'El motor local descarga una vez un modelo de embeddings de unos 200 MB y luego no necesita red para la memoria.',
          'La búsqueda diaria de versiones se apaga con `UTEKE_NO_UPDATE_CHECK=1`.',
          'Versión 0.24.2 y commits del 23 de diciembre de 2026: no procede aviso de proyecto abandonado.',
          'No hay binario precompilado para Mac Intel; hay que compilar.',
          'Autor: CodeCora Dev; las páginas leídas no indican país de la empresa.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha ejecutado Uteke. La velocidad, la privacidad y las cifras de benchmark son afirmaciones del autor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Dos recorridos de datos distintos.** La [página de seguridad](https://uteke.app/security) dice que ninguna IA lee los recuerdos al recuperarlos, mientras que la [política de privacidad](https://uteke.app/legal/privacy) (actualizada el 5 de noviembre de 2026) indica que Modal Labs recibe el texto de cada recuerdo, fragmento de documento y búsqueda para calcular embeddings. Lee ambas antes de usar la nube. La política añade que Modal no conserva ese texto.',
          '**Conservación.** Los recuerdos no fijados sin uso durante 180 días pueden retirarse de la búsqueda.',
          '**Planes en cambio.** La [página de precios](https://uteke.app/pricing) muestra planes de 5 $ y 12 $ al mes, mientras los términos actualizados el 11 de diciembre de 2026 aún describen una beta gratuita. Los precios en tu país pueden variar según impuestos locales.',
          '**No dejes allí la única copia.** Los términos piden no guardar solo en la nube datos irreemplazables durante la beta.',
          '**Los documentos pueden no enmascararse.** Según la [incidencia 1880](https://github.com/codecoradev/uteke/issues/1880) del propio proyecto, abierta el 25 de diciembre de 2026, los secretos se ocultan en los recuerdos pero se guardan tal cual en los documentos.',
        ],
      },
      overview: {
        id: 'what-is-uteke',
        title: '¿Qué es Uteke?',
        content: [
          '**Uteke mantiene una memoria que pueden usar varios agentes.** El README cita Claude Code, Claude Desktop, Cursor, Codex, Hermes y cualquier cliente MCP.',
          'La búsqueda combina un modelo EmbeddingGemma local con la búsqueda de texto completo de SQLite. El README describe además salas compartidas, consultas a una fecha, un grafo de relaciones y un almacén de documentos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Se instala con un comando de terminal; no hay instalador gráfico.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'macOS / Linux',
            'Cómo obtenerlo': '`curl -sSL codecora.dev/uteke/install | sh`',
          },
          {
            'Opción': 'Homebrew',
            'Cómo obtenerlo': '`brew install codecoradev/tap/uteke`',
          },
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': 'script de PowerShell o binario en [GitHub Releases](https://github.com/codecoradev/uteke/releases)',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': 'imagen `codecoradev/uteke`, ver README',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[uteke.app](https://uteke.app)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[uteke.app/legal/privacy](https://uteke.app/legal/privacy)',
          },
        ],
        note: 'La política de privacidad corresponde a Uteke Cloud. Lee un script de instalación antes de pasarlo al shell.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todos los puntos salen del README; ninguno se ha probado aquí.**',
        ],
        items: [
          '**Ocultación de secretos.** Lo que parece una clave de API o un token se oculta antes de guardar; un modo estricto rechaza la escritura.',
          '**Salida acotada.** El texto recuperado se envuelve para que el agente lo trate como datos y no como órdenes.',
          '**Hooks para agentes.** `uteke connect` instala hooks de recuperación y captura en Claude, Codex o Cursor, y `uteke disconnect` los quita.',
          '**Exportar e importar.** Todo el contenido viaja en JSONL; los vectores se recalculan en destino.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Autoalojado, los datos quedan en `~/.codecora/uteke/`.** El README afirma que no hay telemetría ni llamadas a la nube, salvo la primera descarga del modelo y la comprobación de versiones.',
          'Uteke Cloud es un servicio aparte. Su [política](https://uteke.app/legal/privacy) enumera el correo de la cuenta, el contenido memorizado, contadores de uso y eventos de auditoría, dice que no entrena modelos con el contenido y nombra a Modal Labs para los embeddings. La extracción con Zhipu AI solo se aplica si la activas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del autor. PromptQuorum no ha auditado el código ni inspeccionado el tráfico.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que quieren memoria en su equipo** sin Python, Docker ni base vectorial.',
          '**Equipos con servidor propio** que sepan protegerlo.',
          '**Usuarios de la nube** que acepten los proveedores citados y el almacenamiento en Singapur.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de recuperación.** El autor declara un 98,2 % de recall@5 en LongMemEval-S. Mide si se encuentran las sesiones correctas, no la exactitud de las respuestas; PromptQuorum no lo repitió.',
          '**Velocidad**, que el autor sitúa en unos 45 ms por consulta en caliente.',
          '**Madurez.** El proyecto se declara 0.x y avisa de asperezas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            'Aplicación': '[Mem0](/es/power-local-llm/mem0-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Código libre (Apache-2.0) / alojado de pago',
            'Diferencia principal': 'Biblioteca para tu agente; usa OpenAI por defecto',
          },
          {
            'Aplicación': '[Remembra](/es/power-local-llm/remembra-review)',
            Plataformas: 'Mac, Linux, servidor',
            'Precio / licencia': 'Gratis (MIT) / nube de pago',
            'Diferencia principal': 'Nube por defecto; autoalojado con Ollama documentado',
          },
          {
            'Aplicación': '[agentmemory](/es/power-local-llm/agentmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis (Apache-2.0)',
            'Diferencia principal': 'Servidor local para agentes de código',
          },
        ],
        note: 'Consulta la página de cada proyecto antes de elegir; no se hizo prueba comparativa.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué límites tiene la nube gratuita?',
            a: 'La página de precios indica 2.000 recuerdos, 100 páginas y 100 búsquedas al día.',
          },
          {
            q: '¿Qué pasa al llegar al límite?',
            a: 'Según la página no se borra nada; se deja de guardar hasta que borres o mejores el plan, y leer y exportar siguen funcionando.',
          },
          {
            q: '¿Puedo borrar la cuenta de la nube?',
            a: 'Sí, desde el portal o por correo en un plazo de 30 días; quedan los registros de pruebas y vales.',
          },
          {
            q: '¿El motor sin conexión llama a la nube?',
            a: 'Según el README, nada en el motor abierto llama a Uteke Cloud.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Uteke es un motor de memoria compacto y en desarrollo activo, con resultados de benchmark publicados de forma inusualmente abierta. Autoalojado, el recorrido de los datos es corto. Con el servicio alojado confías en CodeCora y en los proveedores que nombra, así que lee la política antes de poner allí notas de trabajo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README](https://github.com/codecoradev/uteke) — instalación, funciones, modo sin conexión y comprobación de versiones; leído el 25 de diciembre de 2026',
          '[Política de privacidad de Uteke Cloud, actualizada el 5 de noviembre de 2026](https://uteke.app/legal/privacy)',
          '[Página de precios](https://uteke.app/pricing)',
          '[v0.24.2](https://github.com/codecoradev/uteke/releases/tag/v0.24.2) — versión del 27 de noviembre de 2026',
          '[Página de seguridad](https://uteke.app/security)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mem0 Review](/es/power-local-llm/mem0-review) — biblioteca de memoria para tu agente.',
          '[Remembra Review](/es/power-local-llm/remembra-review) — relevo de sesiones entre agentes de código.',
          '[agentmemory Review](/es/power-local-llm/agentmemory-review) — servidor de memoria local para agentes de código.',
          '[Directorio de software LLM local](/es/directory) — más herramientas de IA local.',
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
    title: 'Análise do Uteke: memória offline, mas a nuvem usa a Modal',
    seoTitle: 'Análise do Uteke: offline, mas a nuvem usa a Modal',
    intro: 'O Uteke é uma memória de longo prazo de código aberto para agentes de IA, da CodeCora: um único programa em Rust que você mesmo hospeda, ou o serviço Uteke Cloud. Esta análise trata da versão 0.24.2, de 27 de novembro de 2026, com os últimos commits em 23 de dezembro de 2026. Baseia-se no [README](https://github.com/codecoradev/uteke) e nas páginas legais e de preços de [uteke.app](https://uteke.app), lidos em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.',
    metaDescription: 'Análise do Uteke: memória de agentes offline em um binário Rust. A nuvem Uteke Cloud envia o texto à Modal para embeddings. Preços e limites.',
    twitterDescription: 'Análise do Uteke: auto-hospedado, tudo fica local; a nuvem envia o texto à Modal para os embeddings.',
    audience: 'Desenvolvedores em dúvida entre hospedar a memória dos agentes ou pagar por um serviço.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Uteke',
    targetKeywords: [
      'uteke',
      'uteke review',
      'uteke mcp',
      'uteke cloud privacidade',
      'memória local agentes ia',
      'uteke auto-hospedado',
      'uteke rust',
    ],
    current_models_mentioned: [
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Uteke é um servidor de memória para agentes de IA que roda offline como um único programa, sem chave de API e, segundo o projeto, sem telemetria.** **A Uteke Cloud funciona de outro modo: a política de privacidade diz que seu texto é enviado à Modal Labs para gerar embeddings.**',
    quickAnswerTop: {
      pt: {
        question: 'O Uteke é privado?',
        answer: 'Depende da versão. Auto-hospedado, o README diz que as lembranças nunca saem do seu computador; na Uteke Cloud ficam em um servidor da CodeCora em Singapura e são processadas pelos provedores listados.',
        bullets: [
          'Auto-hospedar é gratuito sob Apache-2.0.',
          'A Uteke Cloud começa grátis e tem limites diários.',
          'Há binários para Mac com Apple Silicon, Linux e Windows.',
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
        label: 'O que é o Uteke?',
        anchor: 'what-is-uteke',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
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
        label: 'Para quem é',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'not-verified',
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
            text: 'O Uteke grava o que seus agentes aprendem e recupera por significado e por palavra-chave, via MCP, linha de comando ou HTTP.',
          },
          {
            type: 'plain-terms',
            text: 'É um caderno que suas ferramentas de IA compartilham, para você não explicar o projeto de novo a cada conversa.',
          },
        ],
        items: [
          'O motor local baixa uma vez um modelo de embeddings de cerca de 200 MB e depois não precisa de rede para a memória.',
          'A checagem diária de versões é desligada com `UTEKE_NO_UPDATE_CHECK=1`.',
          'Versão 0.24.2 e commits de 23 de dezembro de 2026: não cabe aviso de projeto parado.',
          'Não há binário pronto para Mac Intel; é preciso compilar.',
          'Autor: CodeCora Dev; as páginas lidas não informam o país da empresa.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não executou o Uteke. Velocidade, privacidade e números de benchmark são afirmações do autor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Dois caminhos de dados diferentes.** A [página de segurança](https://uteke.app/security) diz que nenhuma IA lê as lembranças na recuperação, enquanto a [política de privacidade](https://uteke.app/legal/privacy) (atualizada em 5 de novembro de 2026) informa que a Modal Labs recebe o texto de cada lembrança, trecho de documento e busca para calcular embeddings. Leia as duas antes de usar a nuvem. A política acrescenta que a Modal não guarda esse texto.',
          '**Retenção.** Lembranças não fixadas e sem uso por 180 dias podem sair da busca.',
          '**Planos em mudança.** A [página de preços](https://uteke.app/pricing) mostra planos de US$ 5 e US$ 12 por mês, enquanto os termos atualizados em 11 de dezembro de 2026 ainda descrevem um beta gratuito. Os preços no Brasil podem variar bastante devido a impostos de importação.',
          '**Não deixe lá a única cópia.** Os termos pedem que, no beta, você não guarde só na nuvem dados insubstituíveis.',
          '**Documentos podem não ser mascarados.** Segundo a [issue 1880](https://github.com/codecoradev/uteke/issues/1880) do próprio projeto, aberta em 25 de dezembro de 2026, os segredos são mascarados nas lembranças, mas gravados como estão nos documentos.',
        ],
      },
      overview: {
        id: 'what-is-uteke',
        title: 'O que é o Uteke?',
        content: [
          '**O Uteke mantém uma memória que vários agentes podem usar.** O README cita Claude Code, Claude Desktop, Cursor, Codex, Hermes e qualquer cliente MCP.',
          'A busca combina um modelo EmbeddingGemma local com a busca de texto completo do SQLite. O README descreve ainda salas compartilhadas, consulta em uma data, um grafo de relações e um repositório de documentos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A instalação é um comando de terminal; não há instalador gráfico.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'macOS / Linux',
            'Como obter': '`curl -sSL codecora.dev/uteke/install | sh`',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': '`brew install codecoradev/tap/uteke`',
          },
          {
            'Opção': 'Windows',
            'Como obter': 'script PowerShell ou binário em [GitHub Releases](https://github.com/codecoradev/uteke/releases)',
          },
          {
            'Opção': 'Docker',
            'Como obter': 'imagem `codecoradev/uteke`, ver README',
          },
          {
            'Opção': 'Site',
            'Como obter': '[uteke.app](https://uteke.app)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[uteke.app/legal/privacy](https://uteke.app/legal/privacy)',
          },
        ],
        note: 'A política de privacidade vale para a Uteke Cloud. Leia um script de instalação antes de enviá-lo ao shell.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Todos os itens vêm do README; nenhum foi testado aqui.**',
        ],
        items: [
          '**Mascaramento de segredos.** O que parece chave de API ou token é mascarado antes de gravar; um modo estrito recusa a escrita.',
          '**Saída delimitada.** O texto recuperado é envolvido para que o agente o trate como dado e não como instrução.',
          '**Hooks de agentes.** `uteke connect` instala hooks de recuperação e captura no Claude, Codex ou Cursor, e `uteke disconnect` os remove.',
          '**Exportar e importar.** Todo o acervo vai em JSONL; os vetores são recalculados no destino.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Auto-hospedado, os dados ficam em `~/.codecora/uteke/`.** O README afirma que não há telemetria nem chamada à nuvem, além do primeiro download do modelo e da checagem de versão.',
          'A Uteke Cloud é um serviço separado. A [política](https://uteke.app/legal/privacy) lista o e-mail da conta, o conteúdo memorizado, contadores de uso e eventos de auditoria, diz que o conteúdo não treina modelos e nomeia a Modal Labs para os embeddings. A extração com a Zhipu AI só vale se você a ativar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do autor. A PromptQuorum não auditou o código nem inspecionou o tráfego.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores que querem memória no próprio computador** sem Python, Docker ou banco vetorial.',
          '**Equipes com servidor próprio** que saibam protegê-lo.',
          '**Usuários da nuvem** que aceitem os provedores citados e o armazenamento em Singapura.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade da recuperação.** O autor informa 98,2% de recall@5 no LongMemEval-S. Isso mede se as sessões certas são encontradas, não a exatidão das respostas; a PromptQuorum não refez o teste.',
          '**Velocidade**, que o autor estima em cerca de 45 ms por consulta aquecida.',
          '**Maturidade.** O projeto se diz 0.x e avisa que há arestas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[Mem0](/pt/power-local-llm/mem0-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Código livre (Apache-2.0) / hospedado pago',
            'Principal diferença': 'Biblioteca para o seu agente; usa OpenAI por padrão',
          },
          {
            Aplicativo: '[Remembra](/pt/power-local-llm/remembra-review)',
            Plataformas: 'Mac, Linux, servidor',
            'Preço / licença': 'Gratuito (MIT) / nuvem paga',
            'Principal diferença': 'Nuvem por padrão; auto-hospedagem com Ollama documentada',
          },
          {
            Aplicativo: '[agentmemory](/pt/power-local-llm/agentmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito (Apache-2.0)',
            'Principal diferença': 'Servidor local para agentes de código',
          },
        ],
        note: 'Consulte a página de cada projeto antes de escolher; não houve teste comparativo.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quais são os limites da nuvem grátis?',
            a: 'A página de preços informa 2.000 lembranças, 100 páginas e 100 buscas por dia.',
          },
          {
            q: 'O que acontece no limite?',
            a: 'Segundo a página, nada é apagado; a gravação para até você apagar itens ou mudar de plano, e leitura e exportação continuam.',
          },
          {
            q: 'Posso excluir a conta da nuvem?',
            a: 'Sim, pelo portal ou por e-mail em até 30 dias; registros de teste e de vouchers permanecem.',
          },
          {
            q: 'O motor offline chama a nuvem?',
            a: 'Segundo o README, nada no motor aberto chama a Uteke Cloud.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Uteke é um motor de memória enxuto e em desenvolvimento ativo, com resultados de benchmark publicados de forma incomumente aberta. Auto-hospedado, o caminho dos dados é curto. No serviço hospedado você confia na CodeCora e nos provedores que ela nomeia; leia a política antes de colocar notas de trabalho ali.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README](https://github.com/codecoradev/uteke) — instalação, recursos, modo offline e checagem de versão; lido em 25 de dezembro de 2026',
          '[Política de privacidade da Uteke Cloud, atualizada em 5 de novembro de 2026](https://uteke.app/legal/privacy)',
          '[Página de preços](https://uteke.app/pricing)',
          '[v0.24.2](https://github.com/codecoradev/uteke/releases/tag/v0.24.2) — versão de 27 de novembro de 2026',
          '[Página de segurança](https://uteke.app/security)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Mem0 Review](/pt/power-local-llm/mem0-review) — biblioteca de memória para o seu agente.',
          '[Remembra Review](/pt/power-local-llm/remembra-review) — passagem de sessões entre agentes de código.',
          '[agentmemory Review](/pt/power-local-llm/agentmemory-review) — servidor de memória local para agentes de código.',
          '[Diretório de software LLM local](/pt/directory) — mais ferramentas de IA local.',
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
    title: 'Utekeレビュー：オフラインで動くが、クラウド版はModalを利用',
    seoTitle: 'Utekeレビュー：ローカル記憶とクラウドのModal送信',
    intro: 'UtekeはCodeCoraが開発するAIエージェント向けのオープンソース長期記憶です。自分で運用できる単体のRustプログラムと、ホスト型のUteke Cloudがあります。本レビューは2026年11月27日の0.24.2版が対象で、最新コミットは2026年12月23日です。[README](https://github.com/codecoradev/uteke)と[uteke.app](https://uteke.app)の法務・料金ページを2026年12月25日に確認してまとめました。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Utekeレビュー。Rust単体で動くオフラインのエージェント記憶。クラウド版は埋め込み計算のため本文をModalへ送ります。導入、料金、上限を解説。',
    twitterDescription: 'Utekeレビュー。自前運用はローカル完結、クラウド版は埋め込みのため本文をModalへ送ります。',
    audience: 'エージェントの記憶を自分で運用するか、サービスに任せるか迷っている開発者。',
    readTime: '読了目安5分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Uteke レビュー',
    targetKeywords: [
      'uteke',
      'uteke review',
      'uteke mcp',
      'uteke cloud プライバシー',
      'ローカルAIエージェント 記憶',
      'uteke セルフホスト',
      'uteke rust',
    ],
    current_models_mentioned: [
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Utekeは1つのプログラムとしてオフラインで動くAIエージェント向け記憶サーバーで、APIキーは不要、プロジェクトによればテレメトリーもありません。** **ホスト型のUteke Cloudは仕組みが異なり、プライバシーポリシーは本文を埋め込み計算のためModal Labsに送ると述べています。**',
    quickAnswerTop: {
      ja: {
        question: 'Utekeはプライベートですか？',
        answer: '使い方によります。自前運用ならREADME上、記憶は手元から出ません。Uteke CloudではシンガポールにあるCodeCoraのサーバーに保存され、ポリシー記載の事業者が処理します。',
        bullets: [
          '自前運用はApache-2.0で無料です。',
          'Uteke Cloudは無料で始められ、日ごとの上限があります。',
          'Apple Silicon Mac、Linux、Windows向けのバイナリがあります。',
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
        label: 'インストール前に確認すること',
        anchor: 'before-you-install',
      },
      {
        label: 'Utekeとは',
        anchor: 'what-is-uteke',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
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
        anchor: 'not-verified',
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
        label: '総合評価',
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
            text: 'Utekeはエージェントが学んだことを保存し、意味とキーワードの両方で探し出します。MCP、コマンドライン、HTTPに対応します。',
          },
          {
            type: 'plain-terms',
            text: 'AIツールが共有するノートのようなもので、チャットのたびにプロジェクトを説明し直さずに済みます。',
          },
        ],
        items: [
          'ローカル版は約200MBの埋め込みモデルを一度取得すれば、記憶の操作に通信は不要です。',
          '毎日の更新確認は`UTEKE_NO_UPDATE_CHECK=1`で止められます。',
          '0.24.2版と2026年12月23日のコミットがあり、更新停滞の警告は該当しません。',
          'Intel Mac向けの配布バイナリはなく、ソースからビルドします。',
          '開発はCodeCora Dev。確認したページに会社の所在国の記載はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはUtekeを実行していません。速度、データの扱い、ベンチマーク値は開発者の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        items: [
          '**データの経路が2通りあります。** [セキュリティページ](https://uteke.app/security)は呼び出し時にAIが記憶を読むことはないとする一方、[プライバシーポリシー](https://uteke.app/legal/privacy)（2026年11月5日更新）は、記憶・文書の断片・検索語の本文をModal Labsが受け取り埋め込みを計算すると述べています。クラウド利用前に両方を読んでください。ポリシーはModalが本文を保持しないとも述べています。',
          '**保存期間。** ピン留めせず180日使わない記憶は、検索対象から外される場合があります。',
          '**料金は移行中です。** [料金ページ](https://uteke.app/pricing)には月5ドルと12ドルのプランがある一方、2026年12月11日更新の規約は無料ベータと説明しています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          '**唯一の控えにしないでください。** 規約は、ベータ中に代えのないデータをクラウドだけに置かないよう求めています。',
          '**文書は伏せ字にならない可能性があります。** プロジェクト自身の[Issue 1880](https://github.com/codecoradev/uteke/issues/1880)（2026年12月25日時点で未解決）は、秘密情報が記憶では伏せられる一方、文書ではそのまま保存されると述べています。',
        ],
      },
      overview: {
        id: 'what-is-uteke',
        title: 'Utekeとは',
        content: [
          '**Utekeは複数のエージェントで使える1つの記憶を持ちます。** READMEはClaude Code、Claude Desktop、Cursor、Codex、Hermes、任意のMCPクライアントを挙げています。',
          '検索はローカルのEmbeddingGemmaとSQLiteの全文検索を組み合わせます。共有ルーム、日時指定の呼び出し、関係グラフ、文書ストアも説明されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ターミナルの1行で導入します。画面で操作するインストーラーはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'macOS / Linux',
            '入手方法': '`curl -sSL codecora.dev/uteke/install | sh`',
          },
          {
            '項目': 'Homebrew',
            '入手方法': '`brew install codecoradev/tap/uteke`',
          },
          {
            '項目': 'Windows',
            '入手方法': 'PowerShellスクリプトか[GitHub Releases](https://github.com/codecoradev/uteke/releases)のバイナリ',
          },
          {
            '項目': 'Docker',
            '入手方法': 'イメージ`codecoradev/uteke`（README参照）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[uteke.app](https://uteke.app)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[uteke.app/legal/privacy](https://uteke.app/legal/privacy)',
          },
        ],
        note: 'プライバシーポリシーはUteke Cloudが対象です。インストールスクリプトは実行前に読んでください。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**すべてREADMEの記載で、ここでは検証していません。**',
        ],
        items: [
          '**秘密情報の伏せ字。** APIキーやトークンらしき文字列は保存前に伏せます。厳格モードでは書き込み自体を拒みます。',
          '**出力の区切り。** 呼び出した文章はタグで囲み、指示ではなくデータとして扱わせます。',
          '**エージェント用フック。** `uteke connect`でClaude、Codex、Cursorに呼び出しと記録のフックを入れ、`uteke disconnect`で外します。',
          '**書き出しと取り込み。** 全データをJSONLで移せます。ベクトルは移行先で再計算します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**自前運用ではデータは`~/.codecora/uteke/`に残ります。** READMEは、初回のモデル取得と更新確認を除き、テレメトリーもクラウド通信もないとしています。',
          'Uteke Cloudは別のサービスです。[ポリシー](https://uteke.app/legal/privacy)はアカウントのメール、記憶内容、利用回数、監査記録を挙げ、内容をモデル学習に使わないとし、埋め込みにModal Labsを使うと明記しています。Zhipu AIによる抽出は機能を有効にした場合だけです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは開発者の説明です。PromptQuorumはコードの監査も通信の確認もしていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**手元に記憶を置きたい開発者**で、PythonやDocker、ベクトルDBを避けたい人。',
          '**自前のサーバーを安全に運用できるチーム。**',
          '**記載の事業者とシンガポール保管を受け入れるクラウド利用者。**',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '確認できなかったこと',
        items: [
          '**検索の質。** 開発者はLongMemEval-Sでrecall@5が98.2%としています。正しい会話を見つけられるかの指標で、回答の正確さではありません。PromptQuorumは再測定していません。',
          '**速度。** ウォーム状態の呼び出しは約45msというのが開発者の説明です。',
          '**成熟度。** プロジェクトは0.x版で、粗さがあると述べています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Mem0](/ja/power-local-llm/mem0-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': 'コード無料（Apache-2.0）／ホスト有料',
            '主な違い': '自作エージェント用ライブラリ。初期設定はOpenAI',
          },
          {
            'アプリ': '[Remembra](/ja/power-local-llm/remembra-review)',
            '対応環境': 'Mac、Linux、サーバー',
            '価格／ライセンス': '無料（MIT）／クラウド有料',
            '主な違い': '初期はクラウド。Ollamaでの自前運用も記載',
          },
          {
            'アプリ': '[agentmemory](/ja/power-local-llm/agentmemory-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料（Apache-2.0）',
            '主な違い': 'コーディングエージェント向けのローカルサーバー',
          },
        ],
        note: '選ぶ前に各公式ページを確認してください。比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'クラウド無料枠の上限は？',
            a: '料金ページでは記憶2,000件、ページ100件、呼び出し1日100回です。',
          },
          {
            q: '上限に達するとどうなりますか？',
            a: '削除はされず、整理かプラン変更まで保存が止まります。読み取りと書き出しは使えると説明されています。',
          },
          {
            q: 'クラウドのアカウントは消せますか？',
            a: 'ポータルかメールで依頼でき、30日以内に削除されます。試用とクーポンの記録は残ります。',
          },
          {
            q: 'オフライン版はクラウドに接続しますか？',
            a: 'READMEによれば、オープンソース版はUteke Cloudを呼び出しません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総合評価',
        content: 'Utekeは開発が活発な軽量の記憶エンジンで、ベンチマークの生データまで公開している点が目を引きます。自前運用ならデータの経路は短くて済みます。ホスト版はCodeCoraと記載の事業者を信頼することになるため、仕事のメモを置く前にポリシーを読んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[README](https://github.com/codecoradev/uteke) — 導入、機能、オフライン動作と更新確認の記載。2026年12月25日確認',
          '[Uteke Cloudのプライバシーポリシー（2026年11月5日更新）](https://uteke.app/legal/privacy)',
          '[料金ページ](https://uteke.app/pricing)',
          '[v0.24.2](https://github.com/codecoradev/uteke/releases/tag/v0.24.2) — 2026年11月27日のリリース',
          '[セキュリティページ](https://uteke.app/security)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Mem0 Review](/ja/power-local-llm/mem0-review) — 自作エージェント向けの記憶ライブラリ。',
          '[Remembra Review](/ja/power-local-llm/remembra-review) — コーディングエージェントのセッション引き継ぎ。',
          '[agentmemory Review](/ja/power-local-llm/agentmemory-review) — ローカルの記憶サーバー。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。',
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
    title: 'Uteke评测：记忆可离线运行，云端版则经由Modal',
    seoTitle: 'Uteke评测：离线记忆与云端版的Modal数据流',
    intro: 'Uteke 是 CodeCora 开发的开源 AI 智能体长期记忆，可以是自行运行的单个 Rust 程序，也可以是托管服务 Uteke Cloud。本文针对 2026年11月27日发布的 0.24.2 版，最新提交为 2026年12月23日。依据为[项目 README](https://github.com/codecoradev/uteke)和 [uteke.app](https://uteke.app) 的法律与价格页面，阅读于 2026年12月25日。PromptQuorum 没有安装或测试过它。',
    metaDescription: 'Uteke评测：单个Rust程序即可离线运行的智能体记忆。云端版Uteke Cloud会把文本发送给Modal计算嵌入向量。本文梳理安装方式、价格、用量限制与隐私条款。',
    twitterDescription: 'Uteke评测：自行部署时数据留在本地，云端版会把文本发给 Modal 计算嵌入向量。',
    audience: '在自行运行智能体记忆与购买托管服务之间做选择的开发者。',
    readTime: '阅读时间约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Uteke 评测',
    targetKeywords: [
      'uteke',
      'uteke review',
      'uteke mcp',
      'uteke cloud 隐私',
      '本地AI智能体记忆',
      'uteke 自行部署',
      'uteke rust',
    ],
    current_models_mentioned: [
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Uteke 是一个可离线运行的 AI 智能体记忆服务器，只有一个程序，不需要 API 密钥，项目称没有遥测。** **托管版 Uteke Cloud 则不同：其隐私政策称你的文本会发给 Modal Labs 计算嵌入向量。**',
    quickAnswerTop: {
      zh: {
        question: 'Uteke 注重隐私吗？',
        answer: '要看用哪种方式。自行部署时，README 称记忆不会离开你的电脑；使用 Uteke Cloud 时，记忆存放在 CodeCora 位于新加坡的服务器上，并由政策列出的服务商处理。',
        bullets: [
          '自行部署以 Apache-2.0 免费提供。',
          'Uteke Cloud 免费起步，有每日限额。',
          '提供 Apple Silicon Mac、Linux 和 Windows 的二进制文件。',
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
        label: 'Uteke是什么',
        anchor: 'what-is-uteke',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '来源中确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'not-verified',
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
            text: 'Uteke 保存智能体学到的内容，并按语义和关键词找回，支持 MCP、命令行和 HTTP。',
          },
          {
            type: 'plain-terms',
            text: '它像是多个 AI 工具共用的笔记本，省得你每次开新对话都重新解释项目。',
          },
        ],
        items: [
          '本地引擎一次性下载约 200MB 的嵌入模型，之后记忆操作无需联网。',
          '每天的版本检查可用 `UTEKE_NO_UPDATE_CHECK=1` 关闭。',
          '0.24.2 版与 2026年12月23日的提交表明不适用停更警告。',
          'Intel Mac 没有预编译版本，需要从源码构建。',
          '开发方为 CodeCora Dev；已读页面未注明公司所在国家。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未运行过 Uteke。速度、隐私行为和跑分均为开发方说法。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**有两条不同的数据路径。** [安全页面](https://uteke.app/security)称召回时没有 AI 读取记忆，而[隐私政策](https://uteke.app/legal/privacy)（2026年11月5日更新）称 Modal Labs 会收到每条记忆、文档片段和搜索语句的文本以计算嵌入向量。使用云端前请两者都看。政策同时称 Modal 不保留这些文本。',
          '**云端保留期。** 未置顶且 180 天未使用的记忆可能从搜索中移除。',
          '**套餐仍在变化。** [价格页面](https://uteke.app/pricing)列出每月 5 美元和 12 美元的套餐，而 2026年12月11日更新的条款仍称其为免费测试版。',
          '**不要只在云端留一份。** 条款要求测试期间不要把无法替代的数据只存在那里。',
          '**文档可能不会打码。** 项目自己的 [Issue 1880](https://github.com/codecoradev/uteke/issues/1880)（2026年12月25日仍未关闭）称，密钥在记忆中会被打码，在文档中却按原样保存。',
        ],
      },
      overview: {
        id: 'what-is-uteke',
        title: 'Uteke是什么',
        content: [
          '**Uteke 维护一份可供多个智能体使用的记忆。** README 列出 Claude Code、Claude Desktop、Cursor、Codex、Hermes 以及任意 MCP 客户端。',
          '检索结合本地 EmbeddingGemma 模型与 SQLite 全文搜索。README 还描述了共享房间、按时间点召回、关系图和文档库。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**一条终端命令即可安装，没有图形安装程序。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'macOS / Linux',
            '获取方式': '`curl -sSL codecora.dev/uteke/install | sh`',
          },
          {
            '项目': 'Homebrew',
            '获取方式': '`brew install codecoradev/tap/uteke`',
          },
          {
            '项目': 'Windows',
            '获取方式': 'PowerShell 脚本或 [GitHub Releases](https://github.com/codecoradev/uteke/releases) 中的二进制',
          },
          {
            '项目': 'Docker',
            '获取方式': '镜像 `codecoradev/uteke`，见 README',
          },
          {
            '项目': '官网',
            '获取方式': '[uteke.app](https://uteke.app)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[uteke.app/legal/privacy](https://uteke.app/legal/privacy)',
          },
        ],
        note: '该隐私政策适用于 Uteke Cloud。把安装脚本交给终端执行前，请先阅读。',
      },
      features: {
        id: 'key-features',
        title: '来源中确认的功能',
        content: [
          '**以下均出自 README，本文未做测试。**',
        ],
        items: [
          '**密钥打码。** 形似 API 密钥或令牌的文本在保存前会被打码；严格模式会直接拒绝写入。',
          '**输出隔离。** 召回的文本会加上标记，让智能体把它当作数据而非指令。',
          '**智能体钩子。** `uteke connect` 为 Claude、Codex 或 Cursor 安装召回与记录钩子，`uteke disconnect` 可移除。',
          '**导出导入。** 整个数据库以 JSONL 迁移，向量在目标端重建。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**自行部署时数据保存在 `~/.codecora/uteke/`。** README 称除首次下载模型和版本检查外，没有遥测，也不连接云端。',
          'Uteke Cloud 是独立服务。其[隐私政策](https://uteke.app/legal/privacy)列出账户邮箱、记忆内容、用量计数和审计事件，称不会用内容训练模型，并指明由 Modal Labs 计算嵌入向量。只有在你开启提取功能时才会用到 Zhipu AI。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发方声明。PromptQuorum 未审计代码，也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想把记忆留在本机的开发者**，且不想装 Python、Docker 或向量数据库。',
          '**能自行保护服务器安全的团队。**',
          '**接受所列服务商和新加坡存储的云端用户。**',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '我们未能核实的内容',
        items: [
          '**召回质量。** 开发方公布 LongMemEval-S 上 recall@5 为 98.2%。它衡量能否找到正确会话，而非回答是否准确；PromptQuorum 未复测。',
          '**速度**：开发方称热启动召回约 45 毫秒。',
          '**成熟度**：项目自称处于 0.x 阶段，可能有粗糙之处。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Mem0](/zh/power-local-llm/mem0-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '代码免费（Apache-2.0）／托管收费',
            '主要区别': '用于自建智能体的库；默认调用 OpenAI',
          },
          {
            '应用': '[Remembra](/zh/power-local-llm/remembra-review)',
            '平台': 'Mac、Linux、服务器',
            '价格／许可证': '免费（MIT）／云端收费',
            '主要区别': '默认走云端；也有基于 Ollama 的自建文档',
          },
          {
            '应用': '[agentmemory](/zh/power-local-llm/agentmemory-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费（Apache-2.0）',
            '主要区别': '面向编程智能体的本地服务器',
          },
        ],
        note: '选择前请查看各项目页面；本文未做横向测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '云端免费版有什么限制？',
            a: '价格页面列出 2,000 条记忆、100 个页面和每天 100 次召回。',
          },
          {
            q: '达到上限会怎样？',
            a: '页面称不会删除数据；在清理或升级前无法新增，读取和导出仍可使用。',
          },
          {
            q: '可以删除云端账户吗？',
            a: '可以，在门户中删除或发邮件，30 天内处理；试用和兑换记录会保留。',
          },
          {
            q: '离线引擎会连接云端吗？',
            a: 'README 称开源引擎中没有任何部分调用 Uteke Cloud。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Uteke 是一个开发活跃、体量轻巧的记忆引擎，跑分原始数据公开得相当彻底。自行部署时数据路径很短。选择托管服务则要信任 CodeCora 及其列出的服务商，把工作笔记放上去之前请先读隐私政策。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[README](https://github.com/codecoradev/uteke) — 安装、功能、离线与版本检查说明；2026年12月25日阅读',
          '[Uteke Cloud 隐私政策，2026年11月5日更新](https://uteke.app/legal/privacy)',
          '[价格页面](https://uteke.app/pricing)',
          '[v0.24.2](https://github.com/codecoradev/uteke/releases/tag/v0.24.2) — 2026年11月27日发布',
          '[安全页面](https://uteke.app/security)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Mem0 Review](/zh/power-local-llm/mem0-review) — 给自建智能体用的记忆库。',
          '[Remembra Review](/zh/power-local-llm/remembra-review) — 编程智能体的会话交接。',
          '[agentmemory Review](/zh/power-local-llm/agentmemory-review) — 面向编程智能体的本地记忆服务器。',
          '[本地 LLM 软件目录](/zh/directory)——更多本地 AI 工具。',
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
    title: 'مراجعة Uteke: ذاكرة دون اتصال، لكن السحابة تمر عبر Modal',
    seoTitle: 'مراجعة Uteke: ذاكرة محلية وسحابة تمر بخدمة Modal',
    intro: 'Uteke ذاكرة طويلة المدى مفتوحة المصدر لوكلاء الذكاء الاصطناعي من CodeCora: برنامج Rust واحد تشغّله بنفسك، أو خدمة مستضافة باسم Uteke Cloud. تتناول هذه المراجعة الإصدار 0.24.2 المؤرخ 27 نوفمبر 2026، وآخر التعديلات في 23 ديسمبر 2026. وتستند إلى [ملف README](https://github.com/codecoradev/uteke) وصفحات الشروط والأسعار في [uteke.app](https://uteke.app)، وقد قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يختبره.',
    metaDescription: 'مراجعة Uteke: ذاكرة وكلاء تعمل دون اتصال في ملف Rust واحد. خدمة Uteke Cloud ترسل النص إلى Modal لحساب التضمينات. التثبيت والأسعار والحدود.',
    twitterDescription: 'مراجعة Uteke: عند الاستضافة الذاتية يبقى كل شيء محلياً، أما السحابة فترسل النص إلى Modal.',
    audience: 'المطورون المترددون بين تشغيل ذاكرة وكلائهم بأنفسهم والاشتراك في خدمة.',
    readTime: '5 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Uteke',
    targetKeywords: [
      'uteke',
      'uteke review',
      'uteke mcp',
      'خصوصية uteke cloud',
      'ذاكرة محلية لوكلاء الذكاء الاصطناعي',
      'استضافة uteke ذاتياً',
      'uteke rust',
    ],
    current_models_mentioned: [
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Uteke خادم ذاكرة لوكلاء الذكاء الاصطناعي يعمل دون اتصال كبرنامج واحد، دون مفتاح API، وبحسب المشروع دون قياس عن بُعد.** **أما Uteke Cloud فمختلف: تقول سياسة الخصوصية إن نصك يُرسل إلى Modal Labs لحساب التضمينات.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Uteke يحفظ الخصوصية؟',
        answer: 'يتوقف ذلك على طريقة الاستخدام. عند الاستضافة الذاتية يقول README إن الذكريات لا تغادر جهازك؛ وفي Uteke Cloud تُخزَّن على خادم لشركة CodeCora في سنغافورة ويعالجها المزودون المذكورون في السياسة.',
        bullets: [
          'الاستضافة الذاتية مجانية برخصة Apache-2.0.',
          'تبدأ Uteke Cloud مجاناً ولها حدود يومية.',
          'توجد ملفات جاهزة لأجهزة Apple Silicon ولينكس وويندوز.',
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
        label: 'ما هو Uteke؟',
        anchor: 'what-is-uteke',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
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
        anchor: 'not-verified',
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
        label: 'مقالات ذات صلة',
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
            text: 'يحفظ Uteke ما يتعلمه وكلاؤك ويسترجعه بالمعنى وبالكلمة المفتاحية، عبر MCP أو سطر الأوامر أو HTTP.',
          },
          {
            type: 'plain-terms',
            text: 'هو دفتر تتشاركه أدوات الذكاء الاصطناعي لديك، فلا تعيد شرح مشروعك في كل محادثة.',
          },
        ],
        items: [
          'ينزّل المحرك المحلي نموذج تضمين بحجم نحو 200 MB مرة واحدة ثم لا يحتاج إلى الشبكة لعمليات الذاكرة.',
          'يمكن إيقاف التحقق اليومي من الإصدارات بضبط `UTEKE_NO_UPDATE_CHECK=1`.',
          'الإصدار 0.24.2 وتعديلات 23 ديسمبر 2026 تعني أن تحذير المشاريع المتوقفة لا ينطبق.',
          'لا يوجد ملف جاهز لأجهزة Mac بمعالج Intel، ويلزم البناء من المصدر.',
          'المطوّر CodeCora Dev، ولا تذكر الصفحات المقروءة بلد الشركة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يشغّل PromptQuorum برنامج Uteke. السرعة وسلوك الخصوصية وأرقام المقاييس أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**مساران مختلفان للبيانات.** تقول [صفحة الأمان](https://uteke.app/security) إن أي ذكاء اصطناعي لا يقرأ الذكريات عند الاسترجاع، بينما تفيد [سياسة الخصوصية](https://uteke.app/legal/privacy) (المحدّثة في 5 نوفمبر 2026) بأن Modal Labs تستلم نص كل ذكرى ومقطع مستند واستعلام بحث لحساب التضمينات. اقرأ الصفحتين قبل استخدام السحابة. وتضيف السياسة أن Modal لا تحتفظ بأي من هذا النص.',
          '**مدة الاحتفاظ.** الذكريات غير المثبتة وغير المستخدمة 180 يوماً قد تُسحب من البحث.',
          '**الخطط متغيرة.** تعرض [صفحة الأسعار](https://uteke.app/pricing) خطتين بسعر 5 و12 دولاراً شهرياً، بينما لا تزال الشروط المحدّثة في 11 ديسمبر 2026 تصف نسخة تجريبية مجانية.',
          '**لا تترك النسخة الوحيدة هناك.** تطلب الشروط عدم حفظ بيانات لا تعوَّض في السحابة وحدها خلال المرحلة التجريبية.',
          '**قد لا تُخفى الأسرار في المستندات.** يفيد [البلاغ 1880](https://github.com/codecoradev/uteke/issues/1880) الخاص بالمشروع، وكان مفتوحاً في 25 ديسمبر 2026، بأن الأسرار تُخفى في الذكريات لكنها تُحفظ كما هي في المستندات.',
        ],
      },
      overview: {
        id: 'what-is-uteke',
        title: 'ما هو Uteke؟',
        content: [
          '**يحفظ Uteke ذاكرة واحدة يستخدمها عدة وكلاء.** يذكر README‏ Claude Code وClaude Desktop وCursor وCodex وHermes وأي عميل MCP.',
          'يجمع البحث بين نموذج EmbeddingGemma محلي والبحث النصي الكامل في SQLite. ويصف README أيضاً غرفاً مشتركة، واسترجاعاً بتاريخ معيّن، ورسماً للعلاقات، ومخزن مستندات.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يُثبَّت بأمر واحد في الطرفية، ولا يوجد مثبّت رسومي.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'macOS / Linux',
            'طريقة الحصول': '`curl -sSL codecora.dev/uteke/install | sh`',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': '`brew install codecoradev/tap/uteke`',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': 'سكربت PowerShell أو ملف من [إصدارات GitHub](https://github.com/codecoradev/uteke/releases)',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول': 'الصورة `codecoradev/uteke`، راجع README',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[uteke.app](https://uteke.app)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[uteke.app/legal/privacy](https://uteke.app/legal/privacy)',
          },
        ],
        note: 'سياسة الخصوصية تخص Uteke Cloud. اقرأ سكربت التثبيت قبل تمريره إلى الطرفية.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**كل البنود مأخوذة من README ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**إخفاء الأسرار.** ما يشبه مفتاح API أو رمزاً سرياً يُخفى قبل الحفظ، ويرفض الوضع الصارم الكتابة أصلاً.',
          '**إخراج محاط.** يُغلَّف النص المسترجع ليعامله الوكيل كبيانات لا كتعليمات.',
          '**خطافات الوكلاء.** يثبّت `uteke connect` خطافات الاسترجاع والالتقاط في Claude أو Codex أو Cursor، ويزيلها `uteke disconnect`.',
          '**تصدير واستيراد.** ينتقل المحتوى كله بصيغة JSONL، وتُبنى المتجهات من جديد في الوجهة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**عند الاستضافة الذاتية تبقى البيانات في `~/.codecora/uteke/`.** يقول README إنه لا يوجد قياس عن بُعد ولا اتصال بالسحابة، باستثناء تنزيل النموذج أول مرة والتحقق من الإصدارات.',
          'Uteke Cloud خدمة مستقلة. تذكر [سياستها](https://uteke.app/legal/privacy) بريد الحساب ومحتوى الذاكرة وعدادات الاستخدام وأحداث التدقيق، وتنفي استخدام المحتوى في تدريب النماذج، وتسمي Modal Labs للتضمينات. أما الاستخلاص عبر Zhipu AI فلا يسري إلا إذا فعّلته.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر. لم يدقق PromptQuorum الشيفرة ولم يفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون الذين يريدون ذاكرة على أجهزتهم** دون Python أو Docker أو قاعدة متجهات.',
          '**الفرق التي لديها خادم خاص** وتستطيع تأمينه.',
          '**مستخدمو السحابة** الذين يقبلون المزودين المذكورين والتخزين في سنغافورة.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الاسترجاع.** يعلن المطوّر نسبة recall@5 تبلغ 98.2% في LongMemEval-S، وهي تقيس العثور على الجلسات الصحيحة لا دقة الإجابات، ولم يُعد PromptQuorum القياس.',
          '**السرعة**، ويقدّرها المطوّر بنحو 45 ms للاسترجاع بعد التهيئة.',
          '**النضج.** يصف المشروع نفسه بأنه 0.x ويتوقع بعض الخشونة.',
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
            'التطبيق': '[Mem0](/ar/power-local-llm/mem0-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'شيفرة مجانية (Apache-2.0) / استضافة مدفوعة',
            'الفرق الأساسي': 'مكتبة لوكيلك؛ تستدعي OpenAI افتراضياً',
          },
          {
            'التطبيق': '[Remembra](/ar/power-local-llm/remembra-review)',
            'المنصات': 'Mac وLinux وخادم',
            'السعر / الترخيص': 'مجاني (MIT) / سحابة مدفوعة',
            'الفرق الأساسي': 'سحابي افتراضياً مع توثيق للاستضافة بـ Ollama',
          },
          {
            'التطبيق': '[agentmemory](/ar/power-local-llm/agentmemory-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني (Apache-2.0)',
            'الفرق الأساسي': 'خادم محلي لوكلاء البرمجة',
          },
        ],
        note: 'راجع صفحة كل مشروع قبل الاختيار؛ لم يُجرَ اختبار مقارن.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما حدود السحابة المجانية؟',
            a: 'تذكر صفحة الأسعار 2,000 ذكرى و100 صفحة و100 استرجاع يومياً.',
          },
          {
            q: 'ماذا يحدث عند بلوغ الحد؟',
            a: 'بحسب الصفحة لا يُحذف شيء؛ يتوقف الحفظ حتى تحذف أو ترقّي الخطة، وتبقى القراءة والتصدير.',
          },
          {
            q: 'هل يمكنني حذف الحساب السحابي؟',
            a: 'نعم، من البوابة أو بالبريد خلال 30 يوماً، وتبقى سجلات التجربة والقسائم.',
          },
          {
            q: 'هل يتصل المحرك المحلي بالسحابة؟',
            a: 'يقول README إن لا شيء في المحرك مفتوح المصدر يستدعي Uteke Cloud.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Uteke محرك ذاكرة خفيف يجري تطويره بنشاط، ونتائج قياسه منشورة بانفتاح لافت. عند الاستضافة الذاتية يكون مسار البيانات قصيراً. أما الخدمة المستضافة فتعني الثقة في CodeCora ومزوديها المذكورين، فاقرأ السياسة قبل وضع ملاحظات العمل فيها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README](https://github.com/codecoradev/uteke) — التثبيت والميزات والعمل دون اتصال والتحقق من الإصدارات؛ قُرئ في 25 ديسمبر 2026',
          '[سياسة خصوصية Uteke Cloud، محدّثة في 5 نوفمبر 2026](https://uteke.app/legal/privacy)',
          '[صفحة الأسعار](https://uteke.app/pricing)',
          '[v0.24.2](https://github.com/codecoradev/uteke/releases/tag/v0.24.2) — إصدار 27 نوفمبر 2026',
          '[صفحة الأمان](https://uteke.app/security)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[Mem0 Review](/ar/power-local-llm/mem0-review) — مكتبة ذاكرة لوكيلك الخاص.',
          '[Remembra Review](/ar/power-local-llm/remembra-review) — تسليم الجلسات بين وكلاء البرمجة.',
          '[agentmemory Review](/ar/power-local-llm/agentmemory-review) — خادم ذاكرة محلي لوكلاء البرمجة.',
          '[دليل برامج LLM المحلية](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي.',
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
    title: 'Uteke 리뷰: 오프라인 메모리, 클라우드는 Modal 경유',
    seoTitle: 'Uteke 리뷰: 오프라인 메모리와 클라우드의 Modal 전송',
    intro: 'Uteke는 CodeCora가 만든 AI 에이전트용 오픈소스 장기 기억으로, 직접 운영하는 단일 Rust 프로그램 또는 호스팅 서비스 Uteke Cloud로 쓸 수 있습니다. 이 리뷰는 2026년 11월 27일의 0.24.2 버전을 다루며 최근 커밋은 2026년 12월 23일입니다. [README](https://github.com/codecoradev/uteke)와 [uteke.app](https://uteke.app)의 법적 고지·요금 페이지를 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Uteke 리뷰: Rust 단일 파일로 오프라인에서 도는 에이전트 메모리. 클라우드판은 임베딩을 위해 텍스트를 Modal에 보냅니다. 설치, 요금, 제한 정리.',
    twitterDescription: 'Uteke 리뷰: 직접 운영하면 로컬에 남고, 클라우드판은 임베딩을 위해 텍스트를 Modal에 보냅니다.',
    audience: '에이전트 메모리를 직접 운영할지 서비스를 쓸지 고민하는 개발자.',
    readTime: '읽는 시간 5분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Uteke 리뷰',
    targetKeywords: [
      'uteke',
      'uteke review',
      'uteke mcp',
      'uteke cloud 개인정보',
      '로컬 AI 에이전트 메모리',
      'uteke 셀프 호스팅',
      'uteke rust',
    ],
    current_models_mentioned: [
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Uteke는 하나의 프로그램으로 오프라인에서 동작하는 AI 에이전트 메모리 서버로, API 키가 필요 없고 프로젝트에 따르면 텔레메트리도 없습니다.** **호스팅형 Uteke Cloud는 다릅니다. 개인정보 처리방침은 임베딩 계산을 위해 텍스트를 Modal Labs에 보낸다고 밝힙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Uteke는 사생활을 보호하나요?',
        answer: '사용 방식에 따라 다릅니다. 직접 운영하면 README상 기억이 내 컴퓨터를 벗어나지 않습니다. Uteke Cloud에서는 싱가포르의 CodeCora 서버에 저장되고 처리방침에 적힌 업체가 처리합니다.',
        bullets: [
          '직접 운영은 Apache-2.0으로 무료입니다.',
          'Uteke Cloud는 무료로 시작하며 일일 제한이 있습니다.',
          'Apple Silicon Mac, Linux, Windows용 실행 파일이 있습니다.',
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
        label: '설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Uteke란?',
        anchor: 'what-is-uteke',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '출처에서 확인한 기능',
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
        anchor: 'not-verified',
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
            text: 'Uteke는 에이전트가 배운 내용을 저장하고 의미와 키워드로 다시 찾습니다. MCP, 명령줄, HTTP를 지원합니다.',
          },
          {
            type: 'plain-terms',
            text: '여러 AI 도구가 함께 보는 노트라서 대화를 새로 열 때마다 프로젝트를 다시 설명하지 않아도 됩니다.',
          },
        ],
        items: [
          '로컬 엔진은 약 200MB의 임베딩 모델을 한 번 받으면 기억 작업에 네트워크가 필요 없습니다.',
          '매일 하는 버전 확인은 `UTEKE_NO_UPDATE_CHECK=1`로 끕니다.',
          '0.24.2 버전과 2026년 12월 23일 커밋이 있어 업데이트 중단 경고 대상이 아닙니다.',
          'Intel Mac용 사전 빌드 파일은 없어 직접 빌드해야 합니다.',
          '개발사는 CodeCora Dev이며, 읽은 페이지에는 회사 소재 국가가 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Uteke를 실행하지 않았습니다. 속도, 개인정보 동작, 벤치마크 수치는 개발사의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전에 확인할 점',
        items: [
          '**데이터 경로가 두 가지입니다.** [보안 페이지](https://uteke.app/security)는 검색 시 AI가 기억을 읽지 않는다고 하지만, [개인정보 처리방침](https://uteke.app/legal/privacy)(2026년 11월 5일 갱신)은 Modal Labs가 모든 기억, 문서 조각, 검색어의 텍스트를 받아 임베딩을 계산한다고 밝힙니다. 클라우드를 쓰기 전에 둘 다 읽으세요. 처리방침은 Modal이 그 텍스트를 보관하지 않는다고도 밝힙니다.',
          '**보관.** 고정하지 않은 채 180일 동안 쓰지 않은 기억은 검색에서 제외될 수 있습니다.',
          '**요금제가 유동적입니다.** [요금 페이지](https://uteke.app/pricing)에는 월 5달러와 12달러 요금제가 있지만 2026년 12월 11일 갱신된 약관은 무료 베타라고 설명합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          '**유일한 사본을 두지 마세요.** 약관은 베타 기간에 대체할 수 없는 데이터를 클라우드에만 두지 말라고 합니다.',
          '**문서는 가려지지 않을 수 있습니다.** 프로젝트의 [이슈 1880](https://github.com/codecoradev/uteke/issues/1880)(2026년 12월 25일 기준 미해결)은 비밀값이 기억에서는 가려지지만 문서에는 그대로 저장된다고 밝힙니다.',
        ],
      },
      overview: {
        id: 'what-is-uteke',
        title: 'Uteke란?',
        content: [
          '**Uteke는 여러 에이전트가 함께 쓰는 하나의 기억을 유지합니다.** README는 Claude Code, Claude Desktop, Cursor, Codex, Hermes와 모든 MCP 클라이언트를 언급합니다.',
          '검색은 로컬 EmbeddingGemma 모델과 SQLite 전문 검색을 결합합니다. 공유 룸, 특정 시점 조회, 관계 그래프, 문서 저장소도 설명되어 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**터미널 명령 한 줄로 설치하며 그래픽 설치 프로그램은 없습니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': 'macOS / Linux',
            '설치 방법': '`curl -sSL codecora.dev/uteke/install | sh`',
          },
          {
            '항목': 'Homebrew',
            '설치 방법': '`brew install codecoradev/tap/uteke`',
          },
          {
            '항목': 'Windows',
            '설치 방법': 'PowerShell 스크립트 또는 [GitHub Releases](https://github.com/codecoradev/uteke/releases)의 실행 파일',
          },
          {
            '항목': 'Docker',
            '설치 방법': '이미지 `codecoradev/uteke`, README 참고',
          },
          {
            '항목': '웹사이트',
            '설치 방법': '[uteke.app](https://uteke.app)',
          },
          {
            '항목': '개인정보 처리방침',
            '설치 방법': '[uteke.app/legal/privacy](https://uteke.app/legal/privacy)',
          },
        ],
        note: '이 처리방침은 Uteke Cloud에 적용됩니다. 설치 스크립트는 셸에 넘기기 전에 읽어 보세요.',
      },
      features: {
        id: 'key-features',
        title: '출처에서 확인한 기능',
        content: [
          '**모두 README의 설명이며 여기서는 테스트하지 않았습니다.**',
        ],
        items: [
          '**비밀값 가리기.** API 키나 토큰처럼 보이는 문자열은 저장 전에 가리며, 엄격 모드는 쓰기를 거부합니다.',
          '**출력 구분.** 불러온 텍스트를 태그로 감싸 에이전트가 지시가 아닌 데이터로 다루게 합니다.',
          '**에이전트 훅.** `uteke connect`가 Claude, Codex, Cursor에 조회·수집 훅을 설치하고 `uteke disconnect`가 제거합니다.',
          '**내보내기와 가져오기.** 전체 저장소를 JSONL로 옮기며 벡터는 대상에서 다시 만듭니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**직접 운영하면 데이터는 `~/.codecora/uteke/`에 남습니다.** README는 첫 모델 다운로드와 버전 확인을 빼면 텔레메트리도 클라우드 호출도 없다고 밝힙니다.',
          'Uteke Cloud는 별도 서비스입니다. [처리방침](https://uteke.app/legal/privacy)은 계정 이메일, 기억 내용, 사용량 카운터, 감사 이벤트를 나열하고, 내용을 모델 학습에 쓰지 않으며 임베딩에 Modal Labs를 쓴다고 명시합니다. Zhipu AI 추출은 사용자가 켠 경우에만 해당합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발사의 설명입니다. PromptQuorum은 코드를 감사하거나 네트워크 트래픽을 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**Python, Docker, 벡터 데이터베이스 없이** 내 컴퓨터에 기억을 두려는 개발자.',
          '**자체 서버를 안전하게 운영할 수 있는 팀.**',
          '**명시된 업체와 싱가포르 저장을 받아들이는 클라우드 사용자.**',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '확인하지 못한 사항',
        items: [
          '**검색 품질.** 개발사는 LongMemEval-S에서 recall@5 98.2%라고 밝힙니다. 올바른 세션을 찾는지를 재는 값이지 답변 정확도가 아니며 PromptQuorum은 다시 측정하지 않았습니다.',
          '**속도.** 예열 상태 조회가 약 45ms라는 것은 개발사의 설명입니다.',
          '**성숙도.** 프로젝트는 0.x 단계라 거친 부분이 있을 수 있다고 합니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '지원 환경',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Mem0](/ko/power-local-llm/mem0-review)',
            '지원 환경': 'Mac, Windows, Linux',
            '가격 / 라이선스': '코드 무료(Apache-2.0) / 호스팅 유료',
            '주요 차이': '직접 만드는 에이전트용 라이브러리. 기본값은 OpenAI',
          },
          {
            '앱': '[Remembra](/ko/power-local-llm/remembra-review)',
            '지원 환경': 'Mac, Linux, 서버',
            '가격 / 라이선스': '무료(MIT) / 클라우드 유료',
            '주요 차이': '기본은 클라우드. Ollama 셀프 호스팅 문서 제공',
          },
          {
            '앱': '[agentmemory](/ko/power-local-llm/agentmemory-review)',
            '지원 환경': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료(Apache-2.0)',
            '주요 차이': '코딩 에이전트용 로컬 서버',
          },
        ],
        note: '선택 전에 각 프로젝트 페이지를 확인하세요. 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '클라우드 무료 한도는?',
            a: '요금 페이지 기준 기억 2,000개, 페이지 100개, 하루 조회 100회입니다.',
          },
          {
            q: '한도에 도달하면?',
            a: '페이지에 따르면 삭제되지 않고, 정리하거나 업그레이드할 때까지 저장만 멈춥니다. 읽기와 내보내기는 됩니다.',
          },
          {
            q: '클라우드 계정을 삭제할 수 있나요?',
            a: '포털이나 이메일로 요청하면 30일 이내에 삭제됩니다. 체험·바우처 기록은 남습니다.',
          },
          {
            q: '오프라인 엔진이 클라우드를 호출하나요?',
            a: 'README에 따르면 오픈소스 엔진은 Uteke Cloud를 호출하지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Uteke는 활발히 개발되는 가벼운 메모리 엔진이며 벤치마크 원자료까지 공개한 점이 눈에 띕니다. 직접 운영하면 데이터 경로가 짧습니다. 호스팅 서비스를 고르면 CodeCora와 명시된 업체를 신뢰해야 하므로 업무 메모를 올리기 전에 처리방침을 읽으세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README](https://github.com/codecoradev/uteke) — 설치, 기능, 오프라인 동작과 버전 확인 설명. 2026년 12월 25일 확인',
          '[Uteke Cloud 개인정보 처리방침, 2026년 11월 5일 갱신](https://uteke.app/legal/privacy)',
          '[요금 페이지](https://uteke.app/pricing)',
          '[v0.24.2](https://github.com/codecoradev/uteke/releases/tag/v0.24.2) — 2026년 11월 27일 릴리스',
          '[보안 페이지](https://uteke.app/security)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Mem0 Review](/ko/power-local-llm/mem0-review) — 직접 만드는 에이전트용 메모리 라이브러리.',
          '[Remembra Review](/ko/power-local-llm/remembra-review) — 코딩 에이전트의 세션 인계.',
          '[agentmemory Review](/ko/power-local-llm/agentmemory-review) — 코딩 에이전트용 로컬 메모리 서버.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
