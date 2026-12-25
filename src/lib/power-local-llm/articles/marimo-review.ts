// marimo Review: reactive Python notebook with local-model AI
// Slug: marimo-review
// Sources (read 2026-12-25, no hands-on testing): marimo.io (+ about, CoreWeave post, terms), repository docs
// (ai_completion, llm_providers, installation, security, mcp), LICENSE, GitHub releases and commits.
// Release 0.26.1 (2026-12-03), last substantive commit 2026-12-23. No prices stated anywhere on the page.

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
    theme: 'Coding Assistants',
    originalSource: 'https://marimo.io',
    nugget: {
      angle: 'Full AI access runs code without review',
      fact: 'The docs warn that the chat panel mode "Full access" lets models execute arbitrary Python on the machine and change cells and runtime state without review.',
      sourceUrl: 'https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md',
      readDate: '2026-12-25',
    },
    title: 'marimo Review: Full AI Access Runs Code Without Review',
    seoTitle: 'marimo Review: Full AI Access Runs Code Without Review',
    intro: 'marimo is an open-source reactive notebook for Python. Its editor has AI chat and code completion that can talk to local models through Ollama or LM Studio. This review is based on the official website, the project documentation and GitHub, read on 25 December 2026; PromptQuorum has not installed or tested marimo.',
    metaDescription: 'marimo review: the reactive Python notebook can use Ollama or LM Studio, but its Full access AI mode runs code without review. Setup and limits.',
    twitterDescription: 'marimo review: the reactive Python notebook can use Ollama or LM Studio, but its Full access AI mode runs code without review. Setup and limits.',
    audience: 'Python and data users who want to know how marimo works with local AI models, what its AI chat is allowed to do and who is behind it.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'marimo review',
    targetKeywords: [
      'marimo review',
      'marimo notebook ollama',
      'marimo local llm',
      'marimo ai assistant',
      'marimo vs jupyter',
      'reactive python notebook',
    ],
    current_models_mentioned: [
      'CodeLlama',
      'Llama 3.1',
      'Qwen',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**marimo is a free, Apache-2.0 Python notebook that keeps code and outputs in sync and stores notebooks as plain .py files.** **Before you give its AI chat "Full access", know that the documentation says this lets the model run Python on your machine without review.**',
    quickAnswerTop: {
      en: {
        question: 'Can marimo use a local AI model?',
        answer: 'Yes. The documentation describes Ollama and LM Studio setups: you point marimo at the local server and name a model for chat, editing and autocomplete.',
        bullets: [
          'Install with one command: pip install marimo.',
          'AI features are optional and can be switched off in the configuration.',
          'The notebook also exports to WebAssembly pages and runs as a script or web app.',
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
        label: 'What Is marimo?',
        anchor: 'what-is',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Running It With Local AI',
        anchor: 'local-ai-setup',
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
            text: 'marimo is a reactive Python notebook with optional AI assistance that can run on a local model.',
          },
          {
            type: 'plain-terms',
            text: 'You write Python in cells; when you change one, the cells that depend on it update. An assistant can help write the code, using a model on your own computer if you set it up.',
          },
        ],
        items: [
          'Version 0.26.1 was released on 3 December 2026 and the latest code change we checked is from 23 December 2026.',
          'Local AI: Ollama and LM Studio are documented; hosted providers work too.',
          'Risk to know: "Full access" chat can execute arbitrary Python without review.',
          'Maker: Marimo Inc., which announced in October 2025 that it was joining CoreWeave.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Everything here comes from the maker\'s website and documentation. PromptQuorum ran no notebooks and measured nothing.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Full access.** The chat panel offers Read only, Suggest edits and Full access. The docs warn that Full access can execute arbitrary Python and change cells and runtime state without review, and that such changes can be destructive.',
          '**Trusting projects.** Running cells runs code. The security docs also say project files can change configuration and install code, so open only projects you trust.',
          '**Serving apps.** With marimo run, a notebook becomes a web app; token authentication has to be set with flags or middleware.',
          '**Privacy policy.** The [terms](https://marimo.io/pages/legal/terms) of Marimo Inc. link to [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)\'s privacy policy, not a separate marimo one.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is marimo?',
        content: [
          '**marimo is a notebook where running or changing one cell updates the cells that depend on it, so code and outputs stay consistent.** It is written in Python, has built-in SQL cells and saves notebooks as ordinary .py files that work with Git.',
          'The maker is Marimo Inc. The current release is [version 0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) of 3 December 2026, and the most recent substantive code change we found is dated 23 December 2026, so no stale-project warning applies.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**marimo is free and open source; you install it from a terminal into a Python environment (Python 3.11 or newer).**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Install',
            'How to get it': 'pip install marimo (also uv, Pixi or conda)',
          },
          {
            Option: 'AI extras',
            'How to get it': 'pip install "marimo[recommended]"',
          },
          {
            Option: 'Editor plugins',
            'How to get it': 'Extensions for VS Code and PyCharm',
          },
          {
            Option: 'Website',
            'How to get it': '[marimo.io](https://marimo.io)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'Linked from the terms: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)',
          },
        ],
        note: 'No desktop installer is attached to the release; a terminal is needed.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Running It With Local AI',
        content: [
          '**Connect a provider in the notebook settings or in marimo.toml.** Models are written as provider/model, with separate settings for chat, cell editing and autocomplete.',
          'For Ollama, install the openai package, pull a model, and set the base URL to http://127.0.0.1:11434/v1; the docs warn that leaving out /v1 causes 404 errors. For LM Studio, the documented base URL is http://127.0.0.1:1234/v1. Whether a given model is good enough for code is not something we tested.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Data and research users** who want reproducible notebooks in plain Python files.',
          '**Teams using Git** that are tired of merge conflicts in JSON notebooks.',
          '**Local AI users** who are willing to configure a model server and to keep the AI on Read only or Suggest edits for anything important.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[Zed](/power-local-llm/zed-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'GPL-3.0 / Apache-2.0',
            'Key difference': 'A general code editor with native Ollama and LM Studio support, not a notebook',
          },
          {
            App: '[dux](/power-local-llm/dux-review)',
            Platforms: 'Mac, Windows',
            License: 'MIT',
            'Key difference': 'Ask questions about CSV, Parquet or Excel files with a local model',
          },
          {
            App: '[Chat2DB](/power-local-llm/chat2db-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'Source-available',
            'Key difference': 'A database client and SQL workspace with an AI assistant',
          },
        ],
        note: 'Check each app\'s own page for current platforms and license; we did not test them against each other.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is marimo free?',
            a: 'Yes, the notebook is Apache-2.0 open source. The maker also runs a hosted service called molab, which this review does not cover.',
          },
          {
            q: 'Can I turn the AI features off?',
            a: 'Yes. The documentation shows setting enabled = false under [ai] and copilot = false under [completion].',
          },
          {
            q: 'Does marimo support MCP?',
            a: 'The docs describe MCP server and client support and mark it experimental.',
          },
          {
            q: 'Can I use GitHub Copilot?',
            a: 'Yes, it is supported natively and needs Node.js, but that sends code to a hosted service rather than a local model.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'marimo suits people who want a notebook that behaves like real Python code and can get AI help from a model on their own machine. The local setup takes a few manual steps, and the Full access mode deserves care: use it only where running unreviewed code is acceptable. We have not tested quality or speed.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[marimo.io](https://marimo.io) — product description, read 25 December 2026.',
          '[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — chat modes and the Full access warning.',
          '[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — Ollama and LM Studio configuration.',
          '[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — trust model and authentication.',
          '[marimo terms](https://marimo.io/pages/legal/terms) — operator name, governing law and privacy link.',
          '[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — version and date.',
          '[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Zed Review](/power-local-llm/zed-review) — a code editor that works with local models.',
          '[dux Review](/power-local-llm/dux-review) — local AI answers about your data files.',
          '[Chat2DB Review](/power-local-llm/chat2db-review) — a database client with AI help.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'marimo Review: Full AI Access Runs Code Without Review',
      description: 'marimo review: the reactive Python notebook can use Ollama or LM Studio, but its Full access AI mode runs code without review. Setup and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/marimo-review',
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
        audienceType: 'Python and data users who want to know how marimo works with local AI models, what its AI chat is allowed to do and who is behind it.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'marimo',
        },
        {
          '@type': 'Thing',
          name: 'Python notebook',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/marimo-review',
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
          name: 'marimo Review: Full AI Access Runs Code Without Review',
          item: 'https://www.promptquorum.com/power-local-llm/marimo-review',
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
    theme: 'Coding Assistants',
    title: 'marimo-Test: KI-Vollzugriff führt Code ungeprüft aus',
    seoTitle: 'marimo-Test: KI-Vollzugriff führt Code ungeprüft aus',
    intro: 'marimo ist ein quelloffenes, reaktives Notebook für Python. Sein Editor bietet KI-Chat und Code-Vervollständigung, die lokale Modelle über Ollama oder LM Studio ansprechen können. Diese Rezension stützt sich auf die offizielle Website, die Projektdokumentation und GitHub, gelesen am 25. Dezember 2026; PromptQuorum hat marimo weder installiert noch getestet.',
    metaDescription: 'marimo-Test: Das reaktive Python-Notebook nutzt Ollama oder LM Studio, doch der KI-Vollzugriff führt Code ohne Prüfung aus. Einrichtung und Grenzen.',
    twitterDescription: 'marimo-Test: Das reaktive Python-Notebook nutzt Ollama oder LM Studio, doch der KI-Vollzugriff führt Code ohne Prüfung aus. Einrichtung und Grenzen.',
    audience: 'Python- und Datenanwender, die wissen möchten, wie marimo mit lokaler KI arbeitet, was der KI-Chat darf und wer dahintersteht.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'marimo test',
    targetKeywords: [
      'marimo test',
      'marimo notebook ollama',
      'marimo lokale llm',
      'marimo ki assistent',
      'marimo vs jupyter',
      'reaktives python notebook',
    ],
    current_models_mentioned: [
      'CodeLlama',
      'Llama 3.1',
      'Qwen',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**marimo ist ein kostenloses Python-Notebook unter Apache-2.0, das Code und Ausgaben synchron hält und Notebooks als normale .py-Dateien speichert.** **Bevor Sie dem KI-Chat „Full access“ geben: Laut Dokumentation darf das Modell dann ohne Prüfung Python auf Ihrem Rechner ausführen.**',
    quickAnswerTop: {
      de: {
        question: 'Kann marimo ein lokales KI-Modell nutzen?',
        answer: 'Ja. Die Dokumentation beschreibt die Einrichtung mit Ollama und LM Studio: Sie verweisen marimo auf den lokalen Server und nennen je ein Modell für Chat, Bearbeitung und Vervollständigung.',
        bullets: [
          'Installation mit einem Befehl: pip install marimo.',
          'Die KI-Funktionen sind optional und lassen sich in der Konfiguration abschalten.',
          'Das Notebook lässt sich auch als WebAssembly-Seite exportieren sowie als Skript oder Web-App ausführen.',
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
        label: 'Was ist marimo?',
        anchor: 'what-is',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Betrieb mit lokaler KI',
        anchor: 'local-ai-setup',
      },
      {
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'marimo ist ein reaktives Python-Notebook mit optionaler KI-Hilfe, die auf einem lokalen Modell laufen kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie schreiben Python in Zellen; ändern Sie eine, aktualisieren sich die abhängigen Zellen. Ein Assistent kann beim Schreiben helfen, auf Wunsch mit einem Modell auf Ihrem eigenen Rechner.',
          },
        ],
        items: [
          'Version 0.26.1 erschien am 3. Dezember 2026; die letzte geprüfte Codeänderung stammt vom 23. Dezember 2026.',
          'Lokale KI: Ollama und LM Studio sind dokumentiert; gehostete Anbieter funktionieren ebenfalls.',
          'Wichtiges Risiko: Der Chat mit „Full access“ kann beliebiges Python ohne Prüfung ausführen.',
          'Anbieter: Marimo Inc., die im Oktober 2025 den Wechsel zu CoreWeave angekündigt hat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Alle Angaben stammen von der Website und aus der Dokumentation des Anbieters. PromptQuorum hat keine Notebooks ausgeführt und nichts gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Full access.** Das Chat-Panel bietet Read only, Suggest edits und Full access. Die Dokumentation warnt, dass Full access beliebiges Python ausführen und Zellen sowie Laufzeitzustand ohne Prüfung ändern kann, mit möglicherweise zerstörerischen Folgen.',
          '**Vertrauen in Projekte.** Zellen auszuführen heißt Code auszuführen. Laut Sicherheitsdokumentation können Projektdateien zudem Einstellungen ändern und Code installieren; öffnen Sie nur vertrauenswürdige Projekte.',
          '**Apps bereitstellen.** Mit marimo run wird ein Notebook zur Web-App; eine Token-Anmeldung muss per Option oder Middleware eingerichtet werden.',
          '**Datenschutzerklärung.** Die [Nutzungsbedingungen](https://marimo.io/pages/legal/terms) der Marimo Inc. verweisen auf die Datenschutzerklärung von [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy), nicht auf eine eigene.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist marimo?',
        content: [
          '**marimo ist ein Notebook, in dem beim Ausführen oder Ändern einer Zelle die abhängigen Zellen mitaktualisiert werden, sodass Code und Ausgaben zusammenpassen.** Es ist in Python geschrieben, hat eingebaute SQL-Zellen und speichert Notebooks als gewöhnliche, Git-taugliche .py-Dateien.',
          'Anbieter ist die Marimo Inc. Aktuell ist [Version 0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) vom 3. Dezember 2026; die jüngste inhaltliche Codeänderung, die wir fanden, datiert vom 23. Dezember 2026, ein Veraltungshinweis ist daher nicht nötig.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**marimo ist kostenlos und quelloffen; Sie installieren es im Terminal in eine Python-Umgebung (Python 3.11 oder neuer).**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Installation',
            'So erhalten Sie es': 'pip install marimo (auch uv, Pixi oder conda)',
          },
          {
            Option: 'KI-Extras',
            'So erhalten Sie es': 'pip install "marimo[recommended]"',
          },
          {
            Option: 'Editor-Plugins',
            'So erhalten Sie es': 'Erweiterungen für VS Code und PyCharm',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[marimo.io](https://marimo.io)',
          },
          {
            Option: 'Datenschutz',
            'So erhalten Sie es': 'In den Bedingungen verlinkt: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)',
          },
        ],
        note: 'Dem Release liegt kein Desktop-Installationsprogramm bei; ein Terminal ist nötig.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Betrieb mit lokaler KI',
        content: [
          '**Einen Anbieter verbinden Sie in den Notebook-Einstellungen oder in marimo.toml.** Modelle werden als anbieter/modell angegeben, mit getrennten Einstellungen für Chat, Zellbearbeitung und Vervollständigung.',
          'Für Ollama installieren Sie das Paket openai, laden ein Modell und setzen die Basis-URL auf http://127.0.0.1:11434/v1; laut Dokumentation führt ein fehlendes /v1 zu 404-Fehlern. Für LM Studio ist http://127.0.0.1:1234/v1 dokumentiert. Ob ein bestimmtes Modell für Code ausreicht, haben wir nicht getestet.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Daten- und Forschungsanwender**, die reproduzierbare Notebooks als reine Python-Dateien wollen.',
          '**Teams mit Git**, die genug von Merge-Konflikten in JSON-Notebooks haben.',
          '**Nutzer lokaler KI**, die einen Modellserver einrichten und die KI bei Wichtigem auf Read only oder Suggest edits lassen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Zed](/de/power-local-llm/zed-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'GPL-3.0 / Apache-2.0',
            'Wichtigster Unterschied': 'Allgemeiner Code-Editor mit Ollama- und LM-Studio-Anbindung, kein Notebook',
          },
          {
            App: '[dux](/de/power-local-llm/dux-review)',
            Plattformen: 'Mac, Windows',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Fragen zu CSV-, Parquet- oder Excel-Dateien mit lokalem Modell',
          },
          {
            App: '[Chat2DB](/de/power-local-llm/chat2db-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'Source-available',
            'Wichtigster Unterschied': 'Datenbank-Client und SQL-Arbeitsplatz mit KI-Assistent',
          },
        ],
        note: 'Prüfen Sie Plattformen und Lizenz auf der jeweiligen Seite; wir haben die Programme nicht gegeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist marimo kostenlos?',
            a: 'Ja, das Notebook ist quelloffen unter Apache-2.0. Der Anbieter betreibt außerdem den gehosteten Dienst molab, den diese Rezension nicht behandelt.',
          },
          {
            q: 'Kann ich die KI-Funktionen abschalten?',
            a: 'Ja. Die Dokumentation zeigt enabled = false unter [ai] und copilot = false unter [completion].',
          },
          {
            q: 'Unterstützt marimo MCP?',
            a: 'Die Dokumentation beschreibt MCP-Server und -Client und kennzeichnet beides als experimentell.',
          },
          {
            q: 'Kann ich GitHub Copilot verwenden?',
            a: 'Ja, er wird nativ unterstützt und braucht Node.js; dabei geht der Code aber an einen gehosteten Dienst statt an ein lokales Modell.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'marimo passt zu allen, die ein Notebook wollen, das sich wie echter Python-Code verhält und KI-Hilfe vom eigenen Rechner beziehen kann. Die lokale Einrichtung erfordert einige Handgriffe, und der Vollzugriff verlangt Vorsicht: Nutzen Sie ihn nur, wo ungeprüfter Code vertretbar ist. Qualität und Tempo haben wir nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[marimo.io](https://marimo.io) — Produktbeschreibung, gelesen am 25. Dezember 2026.',
          '[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — Chat-Modi und Warnung zum Vollzugriff.',
          '[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — Konfiguration von Ollama und LM Studio.',
          '[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — Vertrauensmodell und Anmeldung.',
          '[marimo terms](https://marimo.io/pages/legal/terms) — Betreiber, anwendbares Recht und Datenschutzlink.',
          '[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — Version und Datum.',
          '[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Zed-Test](/de/power-local-llm/zed-review) — Code-Editor, der mit lokalen Modellen arbeitet.',
          '[dux-Test](/de/power-local-llm/dux-review) — Antworten lokaler KI zu Ihren Datendateien.',
          '[Chat2DB-Test](/de/power-local-llm/chat2db-review) — Datenbank-Client mit KI-Hilfe.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'marimo-Test: KI-Vollzugriff führt Code ungeprüft aus',
      description: 'marimo-Test: Das reaktive Python-Notebook nutzt Ollama oder LM Studio, doch der KI-Vollzugriff führt Code ohne Prüfung aus. Einrichtung und Grenzen.',
      url: 'https://www.promptquorum.com/de/power-local-llm/marimo-review',
      inLanguage: 'de',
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
        audienceType: 'Python- und Datenanwender, die wissen möchten, wie marimo mit lokaler KI arbeitet, was der KI-Chat darf und wer dahintersteht.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'marimo',
        },
        {
          '@type': 'Thing',
          name: 'Python notebook',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/de/power-local-llm/marimo-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Startseite',
          item: 'https://www.promptquorum.com/de',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/de/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'marimo-Test: KI-Vollzugriff führt Code ungeprüft aus',
          item: 'https://www.promptquorum.com/de/power-local-llm/marimo-review',
        },
      ],
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    title: 'Avis marimo : l’accès total de l’IA exécute du code',
    seoTitle: 'Avis marimo : l’accès total de l’IA exécute du code',
    intro: 'marimo est un notebook Python réactif et open source. Son éditeur propose un chat IA et une complétion de code capables d’interroger des modèles locaux via Ollama ou LM Studio. Cet avis repose sur le site officiel, la documentation du projet et GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé marimo.',
    metaDescription: 'Avis marimo : ce notebook Python réactif utilise Ollama ou LM Studio, mais le mode IA « Full access » exécute du code sans relecture. Limites.',
    twitterDescription: 'Avis marimo : ce notebook Python réactif utilise Ollama ou LM Studio, mais le mode IA « Full access » exécute du code sans relecture. Limites.',
    audience: 'Utilisateurs de Python et de données qui veulent savoir comment marimo fonctionne avec une IA locale, ce que son chat IA a le droit de faire et qui est derrière.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis marimo',
    targetKeywords: [
      'avis marimo',
      'marimo notebook ollama',
      'marimo llm local',
      'marimo assistant ia',
      'marimo vs jupyter',
      'notebook python réactif',
    ],
    current_models_mentioned: [
      'CodeLlama',
      'Llama 3.1',
      'Qwen',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**marimo est un notebook Python gratuit sous licence Apache-2.0 qui garde code et résultats synchronisés et enregistre les notebooks en simples fichiers .py.** **Avant d’accorder « Full access » au chat IA, sachez que la documentation indique que le modèle peut alors exécuter du Python sur votre machine sans relecture.**',
    quickAnswerTop: {
      fr: {
        question: 'marimo peut-il utiliser un modèle d’IA local ?',
        answer: 'Oui. La documentation décrit les configurations Ollama et LM Studio : vous indiquez à marimo le serveur local et un modèle pour le chat, l’édition et la complétion.',
        bullets: [
          'Installation en une commande : pip install marimo.',
          'Les fonctions IA sont facultatives et désactivables dans la configuration.',
          'Le notebook peut aussi être exporté en pages WebAssembly et s’exécuter comme script ou application web.',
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
        label: 'Qu’est-ce que marimo ?',
        anchor: 'what-is',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Utilisation avec une IA locale',
        anchor: 'local-ai-setup',
      },
      {
        label: 'À qui cela convient',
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
            text: 'marimo est un notebook Python réactif avec une assistance IA facultative pouvant tourner sur un modèle local.',
          },
          {
            type: 'plain-terms',
            text: 'Vous écrivez du Python dans des cellules ; quand l’une change, celles qui en dépendent se mettent à jour. Un assistant peut aider, avec un modèle sur votre ordinateur si vous le configurez.',
          },
        ],
        items: [
          'La version 0.26.1 est sortie le 3 décembre 2026 et la dernière modification de code vérifiée date du 23 décembre 2026.',
          'IA locale : Ollama et LM Studio sont documentés ; des fournisseurs hébergés fonctionnent aussi.',
          'Risque à connaître : le chat « Full access » peut exécuter n’importe quel code Python sans relecture.',
          'Éditeur : Marimo Inc., qui a annoncé en octobre 2025 rejoindre CoreWeave.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tout vient du site et de la documentation de l’éditeur. PromptQuorum n’a exécuté aucun notebook et n’a rien mesuré.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Full access.** Le panneau de chat propose Read only, Suggest edits et Full access. La documentation prévient que Full access peut exécuter du Python arbitraire et modifier cellules et état d’exécution sans relecture, avec des effets potentiellement destructeurs.',
          '**Confiance dans les projets.** Exécuter des cellules, c’est exécuter du code. La documentation de sécurité précise que les fichiers de projet peuvent changer la configuration et installer du code : n’ouvrez que des projets fiables.',
          '**Publication d’applications.** Avec marimo run, un notebook devient une application web ; l’authentification par jeton se configure avec des options ou un middleware.',
          '**Confidentialité.** Les [conditions](https://marimo.io/pages/legal/terms) de Marimo Inc. renvoient à la politique de confidentialité de [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy), et non à une politique propre.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que marimo ?',
        content: [
          '**marimo est un notebook dans lequel exécuter ou modifier une cellule met à jour celles qui en dépendent, pour que code et résultats restent cohérents.** Écrit en Python, il intègre des cellules SQL et enregistre les notebooks en fichiers .py ordinaires, adaptés à Git.',
          'L’éditeur est Marimo Inc. La version actuelle est la [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) du 3 décembre 2026 et le dernier changement de fond repéré date du 23 décembre 2026 : aucun avertissement de projet inactif ne s’applique.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**marimo est gratuit et open source ; il s’installe depuis un terminal dans un environnement Python (3.11 ou plus récent).**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Installation',
            'Comment l’obtenir': 'pip install marimo (ou uv, Pixi, conda)',
          },
          {
            Option: 'Options IA',
            'Comment l’obtenir': 'pip install "marimo[recommended]"',
          },
          {
            Option: 'Extensions',
            'Comment l’obtenir': 'Extensions pour VS Code et PyCharm',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[marimo.io](https://marimo.io)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Liée dans les conditions : [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)',
          },
        ],
        note: 'Aucun installateur de bureau n’accompagne la version ; un terminal est nécessaire.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Utilisation avec une IA locale',
        content: [
          '**Le fournisseur se configure dans les réglages du notebook ou dans marimo.toml.** Les modèles s’écrivent fournisseur/modèle, avec des réglages distincts pour le chat, l’édition de cellules et la complétion.',
          'Pour Ollama, installez le paquet openai, téléchargez un modèle et réglez l’URL de base sur http://127.0.0.1:11434/v1 ; selon la documentation, l’oubli de /v1 provoque des erreurs 404. Pour LM Studio, l’URL documentée est http://127.0.0.1:1234/v1. Nous n’avons pas vérifié qu’un modèle donné suffit pour le code.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui cela convient',
        items: [
          '**Utilisateurs en données et recherche** qui veulent des notebooks reproductibles en fichiers Python.',
          '**Équipes sous Git** lassées des conflits dans les notebooks JSON.',
          '**Adeptes de l’IA locale** prêts à configurer un serveur de modèles et à laisser l’IA en Read only ou Suggest edits pour tout ce qui compte.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Zed](/fr/power-local-llm/zed-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'GPL-3.0 / Apache-2.0',
            'Différence principale': 'Éditeur de code généraliste avec Ollama et LM Studio, pas un notebook',
          },
          {
            Application: '[dux](/fr/power-local-llm/dux-review)',
            Plateformes: 'Mac, Windows',
            Licence: 'MIT',
            'Différence principale': 'Questions sur des fichiers CSV, Parquet ou Excel avec un modèle local',
          },
          {
            Application: '[Chat2DB](/fr/power-local-llm/chat2db-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'Source-available',
            'Différence principale': 'Client de base de données et espace SQL avec assistant IA',
          },
        ],
        note: 'Vérifiez plateformes et licence sur la page de chaque outil ; nous ne les avons pas comparés par des tests.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'marimo est-il gratuit ?',
            a: 'Oui, le notebook est open source sous Apache-2.0. L’éditeur propose aussi le service hébergé molab, que cet avis ne couvre pas.',
          },
          {
            q: 'Peut-on désactiver les fonctions IA ?',
            a: 'Oui. La documentation montre enabled = false sous [ai] et copilot = false sous [completion].',
          },
          {
            q: 'marimo prend-il en charge MCP ?',
            a: 'La documentation décrit un serveur et un client MCP, signalés comme expérimentaux.',
          },
          {
            q: 'Puis-je utiliser GitHub Copilot ?',
            a: 'Oui, la prise en charge est native et requiert Node.js, mais le code part alors vers un service hébergé et non vers un modèle local.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'marimo convient à ceux qui veulent un notebook qui se comporte comme du vrai code Python et une aide IA issue d’un modèle sur leur machine. La configuration locale demande quelques étapes et le mode Full access appelle à la prudence : réservez-le aux cas où du code non relu est acceptable. Qualité et vitesse non testées.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[marimo.io](https://marimo.io) — description du produit, consultée le 25 décembre 2026.',
          '[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — modes du chat et avertissement Full access.',
          '[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — configuration d’Ollama et de LM Studio.',
          '[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — modèle de confiance et authentification.',
          '[marimo terms](https://marimo.io/pages/legal/terms) — exploitant, droit applicable et lien de confidentialité.',
          '[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — version et date.',
          '[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Zed](/fr/power-local-llm/zed-review) — un éditeur de code compatible avec les modèles locaux.',
          '[Avis dux](/fr/power-local-llm/dux-review) — des réponses d’IA locale sur vos fichiers de données.',
          '[Avis Chat2DB](/fr/power-local-llm/chat2db-review) — un client de base de données avec aide IA.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Avis marimo : l’accès total de l’IA exécute du code',
      description: 'Avis marimo : ce notebook Python réactif utilise Ollama ou LM Studio, mais le mode IA « Full access » exécute du code sans relecture. Limites.',
      url: 'https://www.promptquorum.com/fr/power-local-llm/marimo-review',
      inLanguage: 'fr',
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
        audienceType: 'Utilisateurs de Python et de données qui veulent savoir comment marimo fonctionne avec une IA locale, ce que son chat IA a le droit de faire et qui est derrière.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'marimo',
        },
        {
          '@type': 'Thing',
          name: 'Python notebook',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/fr/power-local-llm/marimo-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Accueil',
          item: 'https://www.promptquorum.com/fr',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/fr/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Avis marimo : l’accès total de l’IA exécute du code',
          item: 'https://www.promptquorum.com/fr/power-local-llm/marimo-review',
        },
      ],
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    title: 'Reseña de marimo: la IA total ejecuta código sin revisión',
    seoTitle: 'Reseña de marimo: la IA total ejecuta código sin revisión',
    intro: 'marimo es un cuaderno reactivo de código abierto para Python. Su editor incluye chat con IA y autocompletado que pueden usar modelos locales a través de Ollama o LM Studio. Esta reseña se basa en el sitio oficial, la documentación del proyecto y GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado marimo.',
    metaDescription: 'Reseña de marimo: el cuaderno reactivo de Python usa Ollama o LM Studio, pero el modo de IA «Full access» ejecuta código sin revisión. Límites.',
    twitterDescription: 'Reseña de marimo: el cuaderno reactivo de Python usa Ollama o LM Studio, pero el modo de IA «Full access» ejecuta código sin revisión. Límites.',
    audience: 'Usuarios de Python y datos que quieren saber cómo funciona marimo con IA local, qué se le permite hacer a su chat y quién está detrás.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña marimo',
    targetKeywords: [
      'reseña marimo',
      'marimo notebook ollama',
      'marimo llm local',
      'marimo asistente ia',
      'marimo vs jupyter',
      'cuaderno reactivo python',
    ],
    current_models_mentioned: [
      'CodeLlama',
      'Llama 3.1',
      'Qwen',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**marimo es un cuaderno de Python gratuito con licencia Apache-2.0 que mantiene sincronizados el código y los resultados y guarda los cuadernos como archivos .py.** **Antes de dar «Full access» al chat de IA, ten en cuenta que la documentación dice que así el modelo puede ejecutar Python en tu equipo sin revisión.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede marimo usar un modelo de IA local?',
        answer: 'Sí. La documentación describe la configuración con Ollama y LM Studio: indicas a marimo el servidor local y un modelo para el chat, la edición y el autocompletado.',
        bullets: [
          'Se instala con un comando: pip install marimo.',
          'Las funciones de IA son opcionales y pueden desactivarse en la configuración.',
          'El cuaderno también se exporta como página WebAssembly y se ejecuta como script o aplicación web.',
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
        label: '¿Qué es marimo?',
        anchor: 'what-is',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Uso con IA local',
        anchor: 'local-ai-setup',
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
            text: 'marimo es un cuaderno reactivo de Python con ayuda de IA opcional que puede funcionar con un modelo local.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes Python en celdas; cuando cambias una, se actualizan las que dependen de ella. Un asistente puede ayudarte, con un modelo en tu propio equipo si lo configuras.',
          },
        ],
        items: [
          'La versión 0.26.1 salió el 3 de diciembre de 2026 y el último cambio de código revisado es del 23 de diciembre de 2026.',
          'IA local: Ollama y LM Studio están documentados; los proveedores alojados también funcionan.',
          'Riesgo a conocer: el chat en «Full access» puede ejecutar cualquier código Python sin revisión.',
          'Editor: Marimo Inc., que anunció en octubre de 2025 que se unía a CoreWeave.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Todo procede del sitio y la documentación del fabricante. PromptQuorum no ha ejecutado cuadernos ni medido nada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Full access.** El panel de chat ofrece Read only, Suggest edits y Full access. La documentación advierte que Full access puede ejecutar Python arbitrario y cambiar celdas y el estado de ejecución sin revisión, con efectos que pueden ser destructivos.',
          '**Confianza en los proyectos.** Ejecutar celdas es ejecutar código. La documentación de seguridad indica que los archivos del proyecto pueden cambiar la configuración e instalar código: abre solo proyectos de confianza.',
          '**Publicar apps.** Con marimo run el cuaderno se convierte en aplicación web; la autenticación por token se configura con opciones o middleware.',
          '**Privacidad.** Los [términos](https://marimo.io/pages/legal/terms) de Marimo Inc. enlazan a la política de privacidad de [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy), no a una propia.',
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es marimo?',
        content: [
          '**marimo es un cuaderno en el que ejecutar o cambiar una celda actualiza las que dependen de ella, de modo que código y resultados coinciden.** Está escrito en Python, incluye celdas SQL y guarda los cuadernos como archivos .py normales, aptos para Git.',
          'El fabricante es Marimo Inc. La versión actual es la [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) del 3 de diciembre de 2026 y el último cambio sustancial que encontramos es del 23 de diciembre de 2026, así que no corresponde aviso de proyecto inactivo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**marimo es gratuito y de código abierto; se instala desde una terminal en un entorno de Python (3.11 o superior).**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Instalación',
            'Cómo obtenerlo': 'pip install marimo (también uv, Pixi o conda)',
          },
          {
            'Opción': 'Extras de IA',
            'Cómo obtenerlo': 'pip install "marimo[recommended]"',
          },
          {
            'Opción': 'Complementos',
            'Cómo obtenerlo': 'Extensiones para VS Code y PyCharm',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[marimo.io](https://marimo.io)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': 'Enlazada en los términos: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)',
          },
        ],
        note: 'La versión no incluye instalador de escritorio; se necesita una terminal.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Uso con IA local',
        content: [
          '**El proveedor se conecta en los ajustes del cuaderno o en marimo.toml.** Los modelos se escriben como proveedor/modelo, con ajustes separados para chat, edición de celdas y autocompletado.',
          'Para Ollama, instala el paquete openai, descarga un modelo y fija la URL base en http://127.0.0.1:11434/v1; la documentación advierte que omitir /v1 causa errores 404. Para LM Studio la URL documentada es http://127.0.0.1:1234/v1. No hemos probado si un modelo concreto basta para programar.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de datos e investigación** que quieren cuadernos reproducibles en archivos Python.',
          '**Equipos que usan Git** y están hartos de conflictos en cuadernos JSON.',
          '**Usuarios de IA local** dispuestos a configurar un servidor de modelos y a dejar la IA en Read only o Suggest edits para lo importante.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Zed](/es/power-local-llm/zed-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'GPL-3.0 / Apache-2.0',
            'Diferencia clave': 'Editor de código general con Ollama y LM Studio, no un cuaderno',
          },
          {
            App: '[dux](/es/power-local-llm/dux-review)',
            Plataformas: 'Mac, Windows',
            Licencia: 'MIT',
            'Diferencia clave': 'Preguntas sobre archivos CSV, Parquet o Excel con un modelo local',
          },
          {
            App: '[Chat2DB](/es/power-local-llm/chat2db-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'Source-available',
            'Diferencia clave': 'Cliente de bases de datos y SQL con asistente de IA',
          },
        ],
        note: 'Consulta plataformas y licencia en la página de cada herramienta; no las hemos comparado con pruebas.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿marimo es gratis?',
            a: 'Sí, el cuaderno es de código abierto con licencia Apache-2.0. El fabricante ofrece además el servicio alojado molab, que esta reseña no cubre.',
          },
          {
            q: '¿Puedo desactivar las funciones de IA?',
            a: 'Sí. La documentación muestra enabled = false en [ai] y copilot = false en [completion].',
          },
          {
            q: '¿marimo admite MCP?',
            a: 'La documentación describe servidor y cliente MCP y los marca como experimentales.',
          },
          {
            q: '¿Puedo usar GitHub Copilot?',
            a: 'Sí, tiene soporte nativo y necesita Node.js, pero entonces el código va a un servicio alojado y no a un modelo local.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'marimo encaja con quien quiere un cuaderno que se comporte como código Python real y ayuda de IA desde un modelo en su equipo. La configuración local requiere algunos pasos y el modo Full access pide cuidado: úsalo solo donde sea aceptable ejecutar código sin revisar. No hemos probado calidad ni velocidad.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[marimo.io](https://marimo.io) — descripción del producto, leída el 25 de diciembre de 2026.',
          '[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — modos del chat y advertencia de Full access.',
          '[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — configuración de Ollama y LM Studio.',
          '[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — modelo de confianza y autenticación.',
          '[marimo terms](https://marimo.io/pages/legal/terms) — operador, ley aplicable y enlace de privacidad.',
          '[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — versión y fecha.',
          '[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Zed](/es/power-local-llm/zed-review) — un editor de código que funciona con modelos locales.',
          '[Reseña de dux](/es/power-local-llm/dux-review) — respuestas de IA local sobre tus archivos de datos.',
          '[Reseña de Chat2DB](/es/power-local-llm/chat2db-review) — un cliente de bases de datos con ayuda de IA.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Reseña de marimo: la IA total ejecuta código sin revisión',
      description: 'Reseña de marimo: el cuaderno reactivo de Python usa Ollama o LM Studio, pero el modo de IA «Full access» ejecuta código sin revisión. Límites.',
      url: 'https://www.promptquorum.com/es/power-local-llm/marimo-review',
      inLanguage: 'es',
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
        audienceType: 'Usuarios de Python y datos que quieren saber cómo funciona marimo con IA local, qué se le permite hacer a su chat y quién está detrás.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'marimo',
        },
        {
          '@type': 'Thing',
          name: 'Python notebook',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/es/power-local-llm/marimo-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: 'https://www.promptquorum.com/es',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/es/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Reseña de marimo: la IA total ejecuta código sin revisión',
          item: 'https://www.promptquorum.com/es/power-local-llm/marimo-review',
        },
      ],
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    title: 'Análise do marimo: acesso total da IA executa código',
    seoTitle: 'Análise do marimo: acesso total da IA executa código',
    intro: 'marimo é um notebook reativo de código aberto para Python. O editor traz chat com IA e autocompletar capazes de usar modelos locais via Ollama ou LM Studio. Esta análise se baseia no site oficial, na documentação do projeto e no GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o marimo.',
    metaDescription: 'Análise do marimo: o notebook Python reativo usa Ollama ou LM Studio, mas o modo de IA "Full access" executa código sem revisão. Veja os limites.',
    twitterDescription: 'Análise do marimo: o notebook Python reativo usa Ollama ou LM Studio, mas o modo de IA "Full access" executa código sem revisão. Veja os limites.',
    audience: 'Quem trabalha com Python e dados e quer saber como o marimo funciona com IA local, o que o chat pode fazer e quem está por trás.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'marimo análise',
    targetKeywords: [
      'marimo análise',
      'marimo notebook ollama',
      'marimo llm local',
      'marimo assistente de ia',
      'marimo vs jupyter',
      'notebook reativo python',
    ],
    current_models_mentioned: [
      'CodeLlama',
      'Llama 3.1',
      'Qwen',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**marimo é um notebook Python gratuito sob Apache-2.0 que mantém código e resultados sincronizados e salva notebooks como arquivos .py comuns.** **Antes de dar "Full access" ao chat de IA, saiba que a documentação diz que assim o modelo pode executar Python na sua máquina sem revisão.**',
    quickAnswerTop: {
      pt: {
        question: 'O marimo consegue usar um modelo de IA local?',
        answer: 'Sim. A documentação descreve a configuração com Ollama e LM Studio: você aponta o marimo para o servidor local e indica um modelo para chat, edição e autocompletar.',
        bullets: [
          'Instalação em um comando: pip install marimo.',
          'Os recursos de IA são opcionais e podem ser desligados na configuração.',
          'O notebook também exporta páginas WebAssembly e roda como script ou aplicação web.',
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
        label: 'O que é o marimo?',
        anchor: 'what-is',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Uso com IA local',
        anchor: 'local-ai-setup',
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
        label: 'Leituras relacionadas',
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
            text: 'marimo é um notebook Python reativo com ajuda de IA opcional que pode rodar em um modelo local.',
          },
          {
            type: 'plain-terms',
            text: 'Você escreve Python em células; ao mudar uma, as que dependem dela se atualizam. Um assistente pode ajudar, com um modelo no seu computador se você configurar.',
          },
        ],
        items: [
          'A versão 0.26.1 saiu em 3 de dezembro de 2026 e a última alteração de código verificada é de 23 de dezembro de 2026.',
          'IA local: Ollama e LM Studio estão documentados; provedores hospedados também funcionam.',
          'Risco importante: o chat em "Full access" pode executar qualquer código Python sem revisão.',
          'Empresa: Marimo Inc., que anunciou em outubro de 2025 a ida para a CoreWeave.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tudo vem do site e da documentação do fabricante. A PromptQuorum não executou notebooks nem mediu nada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Full access.** O painel de chat oferece Read only, Suggest edits e Full access. A documentação alerta que o Full access pode executar Python arbitrário e alterar células e o estado de execução sem revisão, com efeitos possivelmente destrutivos.',
          '**Confiança em projetos.** Executar células é executar código. A documentação de segurança diz que arquivos do projeto podem mudar configurações e instalar código: abra só projetos confiáveis.',
          '**Publicar apps.** Com marimo run o notebook vira aplicação web; a autenticação por token precisa ser configurada por opções ou middleware.',
          '**Privacidade.** Os [termos](https://marimo.io/pages/legal/terms) da Marimo Inc. apontam para a política de privacidade da [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy), não para uma própria.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o marimo?',
        content: [
          '**marimo é um notebook em que executar ou alterar uma célula atualiza as dependentes, para que código e resultados continuem consistentes.** É escrito em Python, tem células SQL e salva os notebooks como arquivos .py comuns, bons para Git.',
          'O fabricante é a Marimo Inc. A versão atual é a [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1), de 3 de dezembro de 2026, e a última mudança relevante que encontramos é de 23 de dezembro de 2026; portanto não há aviso de projeto parado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**marimo é gratuito e de código aberto; a instalação é feita no terminal, em um ambiente Python (3.11 ou mais novo).**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Instalação',
            'Como obter': 'pip install marimo (ou uv, Pixi, conda)',
          },
          {
            'Opção': 'Extras de IA',
            'Como obter': 'pip install "marimo[recommended]"',
          },
          {
            'Opção': 'Extensões',
            'Como obter': 'Extensões para VS Code e PyCharm',
          },
          {
            'Opção': 'Site',
            'Como obter': '[marimo.io](https://marimo.io)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Ligada nos termos: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)',
          },
        ],
        note: 'A versão não traz instalador para desktop; é preciso usar o terminal.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Uso com IA local',
        content: [
          '**O provedor é conectado nas configurações do notebook ou no marimo.toml.** Os modelos são escritos como provedor/modelo, com ajustes separados para chat, edição de células e autocompletar.',
          'Para o Ollama, instale o pacote openai, baixe um modelo e defina a URL base como http://127.0.0.1:11434/v1; a documentação avisa que omitir /v1 gera erros 404. Para o LM Studio a URL documentada é http://127.0.0.1:1234/v1. Não testamos se um modelo específico basta para programar.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem trabalha com dados e pesquisa** e quer notebooks reproduzíveis em arquivos Python.',
          '**Equipes que usam Git** e estão cansadas de conflitos em notebooks JSON.',
          '**Usuários de IA local** dispostos a configurar um servidor de modelos e a deixar a IA em Read only ou Suggest edits no que for importante.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Zed](/pt/power-local-llm/zed-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'GPL-3.0 / Apache-2.0',
            'Principal diferença': 'Editor de código geral com Ollama e LM Studio, não um notebook',
          },
          {
            App: '[dux](/pt/power-local-llm/dux-review)',
            Plataformas: 'Mac, Windows',
            'Licença': 'MIT',
            'Principal diferença': 'Perguntas sobre arquivos CSV, Parquet ou Excel com modelo local',
          },
          {
            App: '[Chat2DB](/pt/power-local-llm/chat2db-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'Source-available',
            'Principal diferença': 'Cliente de banco de dados e SQL com assistente de IA',
          },
        ],
        note: 'Confira plataformas e licença na página de cada ferramenta; não as comparamos com testes.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O marimo é gratuito?',
            a: 'Sim, o notebook é de código aberto sob Apache-2.0. O fabricante também oferece o serviço hospedado molab, que esta análise não cobre.',
          },
          {
            q: 'Posso desligar os recursos de IA?',
            a: 'Sim. A documentação mostra enabled = false em [ai] e copilot = false em [completion].',
          },
          {
            q: 'O marimo suporta MCP?',
            a: 'A documentação descreve servidor e cliente MCP e os marca como experimentais.',
          },
          {
            q: 'Posso usar o GitHub Copilot?',
            a: 'Sim, há suporte nativo e é preciso ter Node.js, mas então o código vai para um serviço hospedado, não para um modelo local.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'marimo serve a quem quer um notebook que se comporta como código Python de verdade e ajuda de IA vinda de um modelo na própria máquina. A configuração local exige alguns passos e o modo Full access pede cautela: use-o só onde executar código sem revisão seja aceitável. Não testamos qualidade nem velocidade.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[marimo.io](https://marimo.io) — descrição do produto, lida em 25 de dezembro de 2026.',
          '[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — modos do chat e aviso do Full access.',
          '[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — configuração de Ollama e LM Studio.',
          '[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — modelo de confiança e autenticação.',
          '[marimo terms](https://marimo.io/pages/legal/terms) — operadora, lei aplicável e link de privacidade.',
          '[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — versão e data.',
          '[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise: Zed](/pt/power-local-llm/zed-review) — um editor de código que funciona com modelos locais.',
          '[Análise: dux](/pt/power-local-llm/dux-review) — respostas de IA local sobre seus arquivos de dados.',
          '[Análise: Chat2DB](/pt/power-local-llm/chat2db-review) — um cliente de banco de dados com ajuda de IA.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Análise do marimo: acesso total da IA executa código',
      description: 'Análise do marimo: o notebook Python reativo usa Ollama ou LM Studio, mas o modo de IA "Full access" executa código sem revisão. Veja os limites.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/marimo-review',
      inLanguage: 'pt-BR',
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
        audienceType: 'Quem trabalha com Python e dados e quer saber como o marimo funciona com IA local, o que o chat pode fazer e quem está por trás.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'marimo',
        },
        {
          '@type': 'Thing',
          name: 'Python notebook',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/pt/power-local-llm/marimo-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Início',
          item: 'https://www.promptquorum.com/pt',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/pt/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Análise do marimo: acesso total da IA executa código',
          item: 'https://www.promptquorum.com/pt/power-local-llm/marimo-review',
        },
      ],
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    title: 'marimo評価：AIのフル権限は確認なしで実行',
    seoTitle: 'marimo評価：AIのフル権限は確認なしで実行',
    intro: 'marimoはPython向けのオープンソースのリアクティブノートブックです。エディタのAIチャットとコード補完は、OllamaやLM Studioを通じてローカルモデルを使えます。本記事は公式サイト、プロジェクトの文書、GitHubを2026年12月25日に確認したもので、PromptQuorumはmarimoをインストールも検証もしていません。',
    metaDescription: 'marimoレビュー：OllamaやLM Studioを使えるリアクティブなPythonノートブック。ただしAIの「Full access」は確認なしでコードを実行します。設定と注意点を解説。',
    twitterDescription: 'marimoレビュー：OllamaやLM Studioを使えるリアクティブなPythonノートブック。ただしAIの「Full access」は確認なしでコードを実行します。設定と注意点を解説。',
    audience: 'marimoでローカルAIをどう使うか、AIチャットに何が許されるか、開発元はどこかを知りたいPython・データ分析の利用者。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'marimo レビュー',
    targetKeywords: [
      'marimo レビュー',
      'marimo ollama',
      'marimo ローカルLLM',
      'marimo AIアシスタント',
      'marimo jupyter 違い',
      'リアクティブ ノートブック',
    ],
    current_models_mentioned: [
      'CodeLlama',
      'Llama 3.1',
      'Qwen',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**marimoはApache-2.0の無料Pythonノートブックで、コードと出力の整合を保ち、ノートブックを普通の.pyファイルとして保存します。** **AIチャットに「Full access」を与える前に、文書によるとモデルが確認なしであなたのマシン上のPythonを実行できる点を知っておいてください。**',
    quickAnswerTop: {
      ja: {
        question: 'marimoはローカルのAIモデルを使えますか。',
        answer: '使えます。文書にはOllamaとLM Studioの設定が載っており、ローカルサーバーを指定してチャット・編集・補完それぞれのモデル名を設定します。',
        bullets: [
          '導入はpip install marimoの1コマンドです。',
          'AI機能は任意で、設定から無効にできます。',
          'WebAssemblyページへの書き出しや、スクリプト・Webアプリとしての実行もできます。',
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
        label: 'インストール前に確認すること',
        anchor: 'before-you-install',
      },
      {
        label: 'marimoとは',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ローカルAIで使う',
        anchor: 'local-ai-setup',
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
        label: 'まとめ',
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
            text: 'marimoは、ローカルモデルでも動かせるAI支援を備えたリアクティブなPythonノートブックです。',
          },
          {
            type: 'plain-terms',
            text: 'セルにPythonを書き、あるセルを変えると依存するセルも更新されます。設定すれば、手元のパソコンのモデルがコード作成を手伝います。',
          },
        ],
        items: [
          'バージョン0.26.1は2026年12月3日公開で、確認した最新のコード変更は2026年12月23日です。',
          'ローカルAI：OllamaとLM Studioの手順が文書化されています。ホスト型サービスも使えます。',
          '注意点：「Full access」のチャットは任意のPythonコードを確認なしで実行できます。',
          '開発元はMarimo Inc.で、2025年10月にCoreWeaveへの合流を発表しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '内容はすべて開発元のサイトと文書に基づきます。PromptQuorumはノートブックを実行せず、計測もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        items: [
          '**Full access。** チャット欄にはRead only、Suggest edits、Full accessがあります。文書は、Full accessでは任意のPythonを実行し、セルや実行状態を確認なしで変更でき、破壊的な結果になり得ると警告しています。',
          '**プロジェクトの信頼性。** セルの実行はコードの実行です。セキュリティ文書は、プロジェクト内のファイルが設定を変えたりコードを導入したりできるとしています。信頼できるものだけを開いてください。',
          '**アプリ公開。** marimo runではノートブックがWebアプリになります。トークン認証はオプションやミドルウェアで設定します。',
          '**プライバシー。** Marimo Inc.の[利用規約](https://marimo.io/pages/legal/terms)は、独自ではなく[CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)のプライバシーポリシーを参照しています。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'marimoとは',
        content: [
          '**marimoは、セルを実行または変更すると依存するセルも更新され、コードと出力が食い違わないノートブックです。** Pythonで書かれ、SQLセルを内蔵し、Gitで扱いやすい通常の.pyファイルとして保存します。',
          '開発元はMarimo Inc.です。現行版は2026年12月3日の[バージョン0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1)で、確認できた直近の実質的なコード変更は2026年12月23日のため、更新停止の警告は該当しません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**marimoは無料のオープンソースで、ターミナルからPython環境（3.11以降）に導入します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': '導入',
            '入手方法': 'pip install marimo（uv、Pixi、condaも可）',
          },
          {
            '項目': 'AI用の追加',
            '入手方法': 'pip install "marimo[recommended]"',
          },
          {
            '項目': 'エディタ拡張',
            '入手方法': 'VS CodeとPyCharm向け拡張',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[marimo.io](https://marimo.io)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '規約内のリンク：[CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo)（Apache-2.0）',
          },
        ],
        note: 'リリースにデスクトップ用インストーラーはなく、ターミナル操作が必要です。',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'ローカルAIで使う',
        content: [
          '**プロバイダーはノートブックの設定かmarimo.tomlで指定します。** モデルは provider/model の形で書き、チャット、セル編集、補完を別々に設定できます。',
          'Ollamaではopenaiパッケージを入れてモデルを取得し、ベースURLを http://127.0.0.1:11434/v1 にします。/v1を省くと404になると文書に注意があります。LM Studioの文書上のURLは http://127.0.0.1:1234/v1 です。特定のモデルがコード作成に十分かは検証していません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**データ分析や研究で**、素のPythonファイルとして再現可能なノートブックが欲しい人。',
          '**Gitを使うチームで**、JSON形式のノートブックの競合に困っている人。',
          '**ローカルAIの利用者で**、モデルサーバーを設定し、重要な作業ではRead onlyかSuggest editsにとどめられる人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Zed](/ja/power-local-llm/zed-review)',
            '対応OS': 'Mac, Windows, Linux',
            'ライセンス': 'GPL-3.0 / Apache-2.0',
            '主な違い': 'ノートブックではなく、OllamaやLM Studioに対応する汎用コードエディタ',
          },
          {
            'アプリ': '[dux](/ja/power-local-llm/dux-review)',
            '対応OS': 'Mac, Windows',
            'ライセンス': 'MIT',
            '主な違い': 'CSV・Parquet・Excelについてローカルモデルに質問できる',
          },
          {
            'アプリ': '[Chat2DB](/ja/power-local-llm/chat2db-review)',
            '対応OS': 'Mac, Windows, Linux',
            'ライセンス': 'Source-available',
            '主な違い': 'AIアシスタント付きのデータベースクライアント兼SQL環境',
          },
        ],
        note: '対応OSやライセンスは各製品のページで確認してください。比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'marimoは無料ですか。',
            a: 'はい。ノートブックはApache-2.0のオープンソースです。開発元はホスト型のmolabも提供していますが、本記事の対象外です。',
          },
          {
            q: 'AI機能は無効にできますか。',
            a: 'できます。文書では[ai]の下に enabled = false、[completion]の下に copilot = false を設定する例が示されています。',
          },
          {
            q: 'MCPに対応していますか。',
            a: '文書にはMCPサーバーとクライアントの対応が記され、実験的とされています。',
          },
          {
            q: 'GitHub Copilotは使えますか。',
            a: '標準で対応しておりNode.jsが必要です。ただしコードはローカルモデルではなくホスト型サービスに送られます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'marimoは、本物のPythonコードのように扱えるノートブックと、手元のモデルによるAI支援を求める人に向きます。ローカル設定には数ステップかかり、Full accessは慎重さが必要です。未確認のコードを実行してよい場面に限って使ってください。品質と速度は検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[marimo.io](https://marimo.io) — 製品説明（2026年12月25日確認）。',
          '[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — チャットのモードとFull accessの注意。',
          '[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — OllamaとLM Studioの設定。',
          '[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — 信頼モデルと認証。',
          '[marimo terms](https://marimo.io/pages/legal/terms) — 運営者、準拠法、プライバシーへのリンク。',
          '[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — バージョンと日付。',
          '[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Zedレビュー](/ja/power-local-llm/zed-review) — ローカルモデルに対応するコードエディタ。',
          '[duxレビュー](/ja/power-local-llm/dux-review) — データファイルにローカルAIで質問できるアプリ。',
          '[Chat2DBレビュー](/ja/power-local-llm/chat2db-review) — AI支援付きのデータベースクライアント。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'marimo評価：AIのフル権限は確認なしで実行',
      description: 'marimoレビュー：OllamaやLM Studioを使えるリアクティブなPythonノートブック。ただしAIの「Full access」は確認なしでコードを実行します。設定と注意点を解説。',
      url: 'https://www.promptquorum.com/ja/power-local-llm/marimo-review',
      inLanguage: 'ja',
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
        audienceType: 'marimoでローカルAIをどう使うか、AIチャットに何が許されるか、開発元はどこかを知りたいPython・データ分析の利用者。',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'marimo',
        },
        {
          '@type': 'Thing',
          name: 'Python notebook',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ja/power-local-llm/marimo-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'ホーム',
          item: 'https://www.promptquorum.com/ja',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/ja/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'marimo評価：AIのフル権限は確認なしで実行',
          item: 'https://www.promptquorum.com/ja/power-local-llm/marimo-review',
        },
      ],
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    title: 'marimo评测：AI完全访问模式可不经审核直接执行代码',
    seoTitle: 'marimo评测：AI完全访问模式可不经审核直接执行代码',
    intro: 'marimo 是一款开源的 Python 响应式笔记本。其编辑器内置 AI 对话和代码补全，可通过 Ollama 或 LM Studio 使用本地模型。本文依据官方网站、项目文档和 GitHub（2026年12月25日查阅）撰写，PromptQuorum 未安装或测试 marimo。',
    metaDescription: 'marimo 评测：这款响应式 Python 笔记本可连接 Ollama 或 LM Studio，但 AI 的“Full access”模式会不经审核直接运行代码。介绍本地模型设置、信任风险、开发公司与隐私政策来源。',
    twitterDescription: 'marimo 评测：这款响应式 Python 笔记本可连接 Ollama 或 LM Studio，但 AI 的“Full access”模式会不经审核直接运行代码。介绍本地模型设置、信任风险、开发公司与隐私政策来源。',
    audience: '想了解 marimo 如何搭配本地 AI、AI 对话有哪些权限以及开发方是谁的 Python 与数据用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'marimo 评测',
    targetKeywords: [
      'marimo 评测',
      'marimo ollama',
      'marimo 本地模型',
      'marimo AI助手',
      'marimo 与 jupyter',
      '响应式笔记本',
    ],
    current_models_mentioned: [
      'CodeLlama',
      'Llama 3.1',
      'Qwen',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**marimo 是采用 Apache-2.0 许可的免费 Python 笔记本，让代码与输出保持同步，并以普通 .py 文件保存笔记本。** **在给 AI 对话开启“Full access”之前请注意：文档称这会让模型不经审核即可在你的电脑上执行 Python。**',
    quickAnswerTop: {
      zh: {
        question: 'marimo 能用本地 AI 模型吗？',
        answer: '可以。文档给出了 Ollama 和 LM Studio 的配置方法：把 marimo 指向本地服务器，并为对话、编辑和补全分别指定模型。',
        bullets: [
          '一条命令即可安装：pip install marimo。',
          'AI 功能是可选的，可在配置中关闭。',
          '笔记本还能导出为 WebAssembly 页面，或作为脚本和 Web 应用运行。',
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
        label: 'marimo 是什么？',
        anchor: 'what-is',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '搭配本地 AI 使用',
        anchor: 'local-ai-setup',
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
        label: '相关阅读',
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
            text: 'marimo 是一款响应式 Python 笔记本，可选用本地模型提供 AI 辅助。',
          },
          {
            type: 'plain-terms',
            text: '你在单元格里写 Python，改动一个单元格后，依赖它的单元格会自动更新。配置后，可让你电脑上的模型帮忙写代码。',
          },
        ],
        items: [
          '0.26.1 版发布于2026年12月3日，查到的最新代码改动为2026年12月23日。',
          '本地 AI：文档支持 Ollama 和 LM Studio，也可使用云端服务商。',
          '需注意的风险：“Full access”对话可不经审核执行任意 Python。',
          '开发方为 Marimo Inc.，该公司于2025年10月宣布加入 CoreWeave。',
        ],
        callouts: [
          {
            type: 'note',
            text: '全部内容来自开发方网站与文档。PromptQuorum 没有运行任何笔记本，也未做测量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**完全访问。** 对话面板提供 Read only、Suggest edits 和 Full access。文档警告，Full access 可执行任意 Python，并不经审核地修改单元格和运行状态，后果可能具有破坏性。',
          '**项目信任。** 运行单元格就是运行代码。安全文档指出项目文件还可能改变配置、安装代码，请只打开可信的项目。',
          '**发布应用。** 用 marimo run 时笔记本变成 Web 应用，令牌认证需通过参数或中间件配置。',
          '**隐私政策。** Marimo Inc. 的[服务条款](https://marimo.io/pages/legal/terms)指向 [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy) 的隐私政策，而非单独的 marimo 政策。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'marimo 是什么？',
        content: [
          '**marimo 是一种笔记本：运行或修改某个单元格时，依赖它的单元格会一起更新，代码与输出始终一致。** 它用 Python 编写，内置 SQL 单元格，笔记本保存为适合 Git 管理的普通 .py 文件。',
          '开发方是 Marimo Inc.。当前版本为2026年12月3日发布的 [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1)，查到的最近一次实质性代码改动是2026年12月23日，因此不适用停更警告。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**marimo 免费且开源，需在终端中安装到 Python 环境（3.11 或更高版本）。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '安装',
            '获取方式': 'pip install marimo（也支持 uv、Pixi、conda）',
          },
          {
            '项目': 'AI 扩展',
            '获取方式': 'pip install "marimo[recommended]"',
          },
          {
            '项目': '编辑器插件',
            '获取方式': '提供 VS Code 和 PyCharm 扩展',
          },
          {
            '项目': '官网',
            '获取方式': '[marimo.io](https://marimo.io)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '条款中链接到 [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo)（Apache-2.0）',
          },
        ],
        note: '发布页没有桌面安装包，需要使用终端。',
      },
      localAi: {
        id: 'local-ai-setup',
        title: '搭配本地 AI 使用',
        content: [
          '**在笔记本设置或 marimo.toml 中连接服务商。** 模型写作 provider/model 形式，对话、单元格编辑和补全可分别设置。',
          '使用 Ollama 时，安装 openai 包、拉取模型，并将基础地址设为 http://127.0.0.1:11434/v1；文档提醒漏掉 /v1 会出现 404。LM Studio 的文档地址是 http://127.0.0.1:1234/v1。某个模型是否足以写代码，我们没有测试。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**数据与研究人员**，希望笔记本是可复现的纯 Python 文件。',
          '**使用 Git 的团队**，受够了 JSON 笔记本的合并冲突。',
          '**本地 AI 用户**，愿意配置模型服务器，重要工作上只用 Read only 或 Suggest edits。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Zed](/zh/power-local-llm/zed-review)',
            '平台': 'Mac, Windows, Linux',
            '许可证': 'GPL-3.0 / Apache-2.0',
            '主要区别': '支持 Ollama 和 LM Studio 的通用代码编辑器，不是笔记本',
          },
          {
            '应用': '[dux](/zh/power-local-llm/dux-review)',
            '平台': 'Mac, Windows',
            '许可证': 'MIT',
            '主要区别': '用本地模型询问 CSV、Parquet 或 Excel 文件',
          },
          {
            '应用': '[Chat2DB](/zh/power-local-llm/chat2db-review)',
            '平台': 'Mac, Windows, Linux',
            '许可证': 'Source-available',
            '主要区别': '带 AI 助手的数据库客户端和 SQL 工作台',
          },
        ],
        note: '平台和许可请以各产品页面为准；我们没有做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'marimo 免费吗？',
            a: '免费，笔记本以 Apache-2.0 开源。开发方还提供托管服务 molab，本文不涉及。',
          },
          {
            q: '可以关闭 AI 功能吗？',
            a: '可以。文档示例是在 [ai] 下设 enabled = false，在 [completion] 下设 copilot = false。',
          },
          {
            q: '支持 MCP 吗？',
            a: '文档介绍了 MCP 服务器和客户端支持，并标注为实验性功能。',
          },
          {
            q: '能用 GitHub Copilot 吗？',
            a: '原生支持，需要 Node.js，但代码会发送到云端服务而不是本地模型。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'marimo 适合想要像真正 Python 代码一样的笔记本、并希望由自己电脑上的模型提供 AI 帮助的人。本地配置需要几个步骤，Full access 模式要谨慎使用，只在可以接受运行未审核代码时开启。质量和速度未经测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[marimo.io](https://marimo.io) — 产品介绍，2026年12月25日查阅。',
          '[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — 对话模式与 Full access 警告。',
          '[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — Ollama 和 LM Studio 配置。',
          '[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — 信任模型与认证。',
          '[marimo terms](https://marimo.io/pages/legal/terms) — 运营方、适用法律和隐私链接。',
          '[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — 版本与日期。',
          '[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Zed 评测](/zh/power-local-llm/zed-review) — 支持本地模型的代码编辑器。',
          '[dux 评测](/zh/power-local-llm/dux-review) — 用本地 AI 查询数据文件。',
          '[Chat2DB 评测](/zh/power-local-llm/chat2db-review) — 带 AI 辅助的数据库客户端。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'marimo评测：AI完全访问模式可不经审核直接执行代码',
      description: 'marimo 评测：这款响应式 Python 笔记本可连接 Ollama 或 LM Studio，但 AI 的“Full access”模式会不经审核直接运行代码。介绍本地模型设置、信任风险、开发公司与隐私政策来源。',
      url: 'https://www.promptquorum.com/zh/power-local-llm/marimo-review',
      inLanguage: 'zh',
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
        audienceType: '想了解 marimo 如何搭配本地 AI、AI 对话有哪些权限以及开发方是谁的 Python 与数据用户。',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'marimo',
        },
        {
          '@type': 'Thing',
          name: 'Python notebook',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/zh/power-local-llm/marimo-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '首页',
          item: 'https://www.promptquorum.com/zh',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/zh/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'marimo评测：AI完全访问模式可不经审核直接执行代码',
          item: 'https://www.promptquorum.com/zh/power-local-llm/marimo-review',
        },
      ],
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    title: 'مراجعة marimo: الوصول الكامل للذكاء ينفّذ الشيفرة',
    seoTitle: 'مراجعة marimo: الوصول الكامل للذكاء ينفّذ الشيفرة',
    intro: 'marimo دفتر Python تفاعلي مفتوح المصدر. يتضمن محرره محادثة ذكاء اصطناعي وإكمالًا للشيفرة يمكنهما استخدام نماذج محلية عبر Ollama أو LM Studio. تعتمد هذه المراجعة على الموقع الرسمي ووثائق المشروع وGitHub بعد قراءتها في 25 ديسمبر 2026، ولم يثبّت PromptQuorum أداة marimo أو يختبرها.',
    metaDescription: 'مراجعة marimo: دفتر Python يعمل مع Ollama أو LM Studio، لكن وضع Full access ينفّذ الشيفرة دون مراجعة. الإعداد والحدود وسياسة الخصوصية.',
    twitterDescription: 'مراجعة marimo: دفتر Python يعمل مع Ollama أو LM Studio، لكن وضع Full access ينفّذ الشيفرة دون مراجعة. الإعداد والحدود وسياسة الخصوصية.',
    audience: 'مستخدمو Python والبيانات الراغبون في معرفة كيف يعمل marimo مع الذكاء الاصطناعي المحلي وما المسموح لمحادثته ومن يقف وراءه.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة marimo',
    targetKeywords: [
      'مراجعة marimo',
      'marimo و Ollama',
      'marimo نموذج محلي',
      'مساعد الذكاء الاصطناعي marimo',
      'marimo مقابل jupyter',
      'دفتر Python تفاعلي',
    ],
    current_models_mentioned: [
      'CodeLlama',
      'Llama 3.1',
      'Qwen',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**marimo دفتر Python مجاني برخصة Apache-2.0 يبقي الشيفرة والمخرجات متزامنة ويحفظ الدفاتر كملفات ‎.py عادية.** **قبل منح المحادثة صلاحية Full access اعلم أن الوثائق تقول إن النموذج يستطيع عندها تشغيل Python على جهازك دون مراجعة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع marimo استخدام نموذج ذكاء اصطناعي محلي؟',
        answer: 'نعم. تشرح الوثائق إعداد Ollama وLM Studio: توجّه marimo إلى الخادم المحلي وتحدد نموذجًا للمحادثة والتحرير والإكمال.',
        bullets: [
          'التثبيت بأمر واحد: pip install marimo.',
          'ميزات الذكاء الاصطناعي اختيارية ويمكن إيقافها من الإعدادات.',
          'يمكن أيضًا تصدير الدفتر إلى صفحات WebAssembly أو تشغيله كسكربت أو تطبيق ويب.',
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
        label: 'ما هو marimo؟',
        anchor: 'what-is',
      },
      {
        label: 'طريقة الحصول',
        anchor: 'get-it',
      },
      {
        label: 'التشغيل مع الذكاء الاصطناعي المحلي',
        anchor: 'local-ai-setup',
      },
      {
        label: 'لمن يناسب',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'marimo دفتر Python تفاعلي مع مساعدة ذكاء اصطناعي اختيارية يمكنها العمل على نموذج محلي.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب Python في خلايا، وعند تغيير إحداها تتحدث الخلايا المعتمدة عليها. ويمكن لمساعد أن يعينك بنموذج على جهازك إن أعددته.',
          },
        ],
        items: [
          'صدر الإصدار 0.26.1 في 3 ديسمبر 2026، وآخر تغيير برمجي تحققنا منه بتاريخ 23 ديسمبر 2026.',
          'الذكاء الاصطناعي المحلي: Ollama وLM Studio موثقان، والمزوّدون المستضافون يعملون أيضًا.',
          'خطر يجب معرفته: المحادثة بوضع Full access قد تنفّذ أي شيفرة Python دون مراجعة.',
          'الجهة المطوّرة Marimo Inc. التي أعلنت في أكتوبر 2025 انضمامها إلى CoreWeave.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'كل ما هنا مصدره موقع الجهة المطوّرة ووثائقها. لم يشغّل PromptQuorum أي دفتر ولم يقس شيئًا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**الوصول الكامل.** توفر لوحة المحادثة Read only وSuggest edits وFull access. وتحذر الوثائق من أن Full access قد ينفّذ أي شيفرة Python ويغيّر الخلايا وحالة التشغيل دون مراجعة، وقد تكون النتائج مدمّرة.',
          '**الثقة بالمشاريع.** تشغيل الخلايا يعني تشغيل الشيفرة، وتشير وثائق الأمان إلى أن ملفات المشروع قد تغيّر الإعدادات وتثبّت شيفرة، فلا تفتح إلا المشاريع الموثوقة.',
          '**نشر التطبيقات.** مع marimo run يصبح الدفتر تطبيق ويب، ويجب ضبط المصادقة بالرمز عبر خيارات أو middleware.',
          '**الخصوصية.** تحيل [شروط](https://marimo.io/pages/legal/terms) شركة Marimo Inc. إلى سياسة خصوصية [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy) لا إلى سياسة خاصة بـ marimo.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو marimo؟',
        content: [
          '**marimo دفتر يؤدي فيه تشغيل خلية أو تغييرها إلى تحديث الخلايا المعتمدة عليها، فتبقى الشيفرة والمخرجات متسقة.** وهو مكتوب بلغة Python، ويتضمن خلايا SQL، ويحفظ الدفاتر كملفات ‎.py عادية مناسبة لـ Git.',
          'المطوّر هو Marimo Inc. والإصدار الحالي [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) بتاريخ 3 ديسمبر 2026، وأحدث تغيير جوهري وجدناه بتاريخ 23 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول',
        content: [
          '**marimo مجاني ومفتوح المصدر، ويُثبَّت من الطرفية داخل بيئة Python (الإصدار 3.11 أو أحدث).**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'التثبيت',
            'طريقة الحصول': 'pip install marimo (أو uv أو Pixi أو conda)',
          },
          {
            'الخيار': 'إضافات الذكاء',
            'طريقة الحصول': 'pip install "marimo[recommended]"',
          },
          {
            'الخيار': 'إضافات المحرر',
            'طريقة الحصول': 'إضافتان لـ VS Code وPyCharm',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[marimo.io](https://marimo.io)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': 'رابط ضمن الشروط: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)',
          },
        ],
        note: 'لا يوجد مثبّت لسطح المكتب مع الإصدار، وتحتاج إلى الطرفية.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'التشغيل مع الذكاء الاصطناعي المحلي',
        content: [
          '**يُربط المزوّد من إعدادات الدفتر أو ملف marimo.toml.** تُكتب النماذج بصيغة provider/model، مع إعدادات منفصلة للمحادثة وتحرير الخلايا والإكمال.',
          'مع Ollama ثبّت حزمة openai ونزّل نموذجًا واضبط عنوان القاعدة على http://127.0.0.1:11434/v1، وتنبّه الوثائق إلى أن إغفال /v1 يسبب أخطاء 404. ومع LM Studio العنوان الموثق http://127.0.0.1:1234/v1. لم نختبر كفاية نموذج معين للبرمجة.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو البيانات والبحث** الذين يريدون دفاتر قابلة لإعادة الإنتاج في ملفات Python.',
          '**الفرق التي تستخدم Git** وتعبت من تعارضات دفاتر JSON.',
          '**مستخدمو الذكاء الاصطناعي المحلي** المستعدون لإعداد خادم نماذج وإبقاء المساعد على Read only أو Suggest edits في الأمور المهمة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الترخيص',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Zed](/ar/power-local-llm/zed-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الترخيص': 'GPL-3.0 / Apache-2.0',
            'الفرق الأساسي': 'محرر شيفرة عام يدعم Ollama وLM Studio وليس دفترًا',
          },
          {
            'التطبيق': '[dux](/ar/power-local-llm/dux-review)',
            'المنصات': 'Mac, Windows',
            'الترخيص': 'MIT',
            'الفرق الأساسي': 'أسئلة عن ملفات CSV وParquet وExcel بنموذج محلي',
          },
          {
            'التطبيق': '[Chat2DB](/ar/power-local-llm/chat2db-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الترخيص': 'Source-available',
            'الفرق الأساسي': 'عميل قواعد بيانات ومساحة SQL بمساعد ذكاء اصطناعي',
          },
        ],
        note: 'تحقق من المنصات والترخيص في صفحة كل أداة؛ لم نقارنها بالاختبار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل marimo مجاني؟',
            a: 'نعم، الدفتر مفتوح المصدر برخصة Apache-2.0. وتقدم الشركة أيضًا خدمة molab المستضافة ولا تغطيها هذه المراجعة.',
          },
          {
            q: 'هل يمكن إيقاف ميزات الذكاء الاصطناعي؟',
            a: 'نعم. تعرض الوثائق ضبط enabled = false تحت [ai] وcopilot = false تحت [completion].',
          },
          {
            q: 'هل يدعم MCP؟',
            a: 'تصف الوثائق خادم MCP وعميله وتعدّ ذلك تجريبيًا.',
          },
          {
            q: 'هل أستطيع استخدام GitHub Copilot؟',
            a: 'نعم، فهو مدعوم أصلًا ويحتاج إلى Node.js، لكن الشيفرة تُرسل حينها إلى خدمة مستضافة لا إلى نموذج محلي.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب marimo من يريد دفترًا يتصرف كشيفرة Python حقيقية ومساعدة من نموذج على جهازه. يتطلب الإعداد المحلي بضع خطوات، ويستدعي وضع Full access الحذر: لا تستخدمه إلا حيث يُقبل تشغيل شيفرة غير مراجعة. لم نختبر الجودة ولا السرعة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[marimo.io](https://marimo.io) — وصف المنتج، قُرئ في 25 ديسمبر 2026.',
          '[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — أوضاع المحادثة وتحذير Full access.',
          '[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — إعداد Ollama وLM Studio.',
          '[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — نموذج الثقة والمصادقة.',
          '[marimo terms](https://marimo.io/pages/legal/terms) — الجهة المشغّلة والقانون الواجب ورابط الخصوصية.',
          '[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — الإصدار وتاريخه.',
          '[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Zed](/ar/power-local-llm/zed-review) — محرر شيفرة يعمل مع النماذج المحلية.',
          '[مراجعة dux](/ar/power-local-llm/dux-review) — إجابات بالذكاء الاصطناعي المحلي عن ملفات بياناتك.',
          '[مراجعة Chat2DB](/ar/power-local-llm/chat2db-review) — عميل قواعد بيانات بمساعدة ذكية.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'مراجعة marimo: الوصول الكامل للذكاء ينفّذ الشيفرة',
      description: 'مراجعة marimo: دفتر Python يعمل مع Ollama أو LM Studio، لكن وضع Full access ينفّذ الشيفرة دون مراجعة. الإعداد والحدود وسياسة الخصوصية.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/marimo-review',
      inLanguage: 'ar',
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
        audienceType: 'مستخدمو Python والبيانات الراغبون في معرفة كيف يعمل marimo مع الذكاء الاصطناعي المحلي وما المسموح لمحادثته ومن يقف وراءه.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'marimo',
        },
        {
          '@type': 'Thing',
          name: 'Python notebook',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ar/power-local-llm/marimo-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'الرئيسية',
          item: 'https://www.promptquorum.com/ar',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/ar/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'مراجعة marimo: الوصول الكامل للذكاء ينفّذ الشيفرة',
          item: 'https://www.promptquorum.com/ar/power-local-llm/marimo-review',
        },
      ],
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    title: 'marimo 리뷰: AI 전체 권한은 확인 없이 실행',
    seoTitle: 'marimo 리뷰: AI 전체 권한은 확인 없이 실행',
    intro: 'marimo는 Python용 오픈소스 반응형 노트북입니다. 편집기의 AI 채팅과 코드 완성은 Ollama나 LM Studio를 통해 로컬 모델을 사용할 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 웹사이트, 프로젝트 문서, GitHub를 바탕으로 하며 PromptQuorum은 marimo를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'marimo 리뷰: Ollama와 LM Studio를 쓸 수 있는 반응형 Python 노트북이지만 AI의 Full access 모드는 확인 없이 코드를 실행합니다. 설정과 한계를 정리했습니다.',
    twitterDescription: 'marimo 리뷰: Ollama와 LM Studio를 쓸 수 있는 반응형 Python 노트북이지만 AI의 Full access 모드는 확인 없이 코드를 실행합니다. 설정과 한계를 정리했습니다.',
    audience: 'marimo가 로컬 AI와 어떻게 작동하는지, AI 채팅에 무엇이 허용되는지, 누가 만드는지 알고 싶은 Python·데이터 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'marimo 리뷰',
    targetKeywords: [
      'marimo 리뷰',
      'marimo ollama',
      'marimo 로컬 LLM',
      'marimo AI 도우미',
      'marimo jupyter 비교',
      '반응형 노트북',
    ],
    current_models_mentioned: [
      'CodeLlama',
      'Llama 3.1',
      'Qwen',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**marimo는 Apache-2.0 라이선스의 무료 Python 노트북으로, 코드와 출력을 맞춰 두고 노트북을 일반 .py 파일로 저장합니다.** **AI 채팅에 Full access를 주기 전에, 문서에 따르면 모델이 확인 없이 내 컴퓨터에서 Python을 실행할 수 있다는 점을 알아 두세요.**',
    quickAnswerTop: {
      ko: {
        question: 'marimo에서 로컬 AI 모델을 쓸 수 있나요?',
        answer: '가능합니다. 문서에 Ollama와 LM Studio 설정이 있으며, 로컬 서버를 지정하고 채팅·편집·완성용 모델을 각각 정합니다.',
        bullets: [
          'pip install marimo 한 줄로 설치합니다.',
          'AI 기능은 선택 사항이며 설정에서 끌 수 있습니다.',
          'WebAssembly 페이지로 내보내거나 스크립트·웹 앱으로도 실행합니다.',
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
        label: '설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'marimo란 무엇인가요?',
        anchor: 'what-is',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '로컬 AI로 사용하기',
        anchor: 'local-ai-setup',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'marimo는 로컬 모델로도 동작하는 AI 지원을 갖춘 반응형 Python 노트북입니다.',
          },
          {
            type: 'plain-terms',
            text: '셀에 Python을 쓰면, 한 셀을 바꿀 때 의존하는 셀도 갱신됩니다. 설정하면 내 컴퓨터의 모델이 코드 작성을 돕습니다.',
          },
        ],
        items: [
          '0.26.1 버전은 2026년 12월 3일에 출시되었고, 확인한 최신 코드 변경은 2026년 12월 23일입니다.',
          '로컬 AI: Ollama와 LM Studio가 문서화되어 있고 호스팅 서비스도 사용할 수 있습니다.',
          '주의할 위험: Full access 채팅은 확인 없이 임의의 Python을 실행할 수 있습니다.',
          '개발사는 Marimo Inc.이며 2025년 10월 CoreWeave 합류를 발표했습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '모든 내용은 개발사 웹사이트와 문서에서 가져왔습니다. PromptQuorum은 노트북을 실행하거나 측정하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치하기 전에',
        items: [
          '**Full access.** 채팅 패널에는 Read only, Suggest edits, Full access가 있습니다. 문서는 Full access가 임의의 Python을 실행하고 확인 없이 셀과 실행 상태를 바꿀 수 있으며 결과가 파괴적일 수 있다고 경고합니다.',
          '**프로젝트 신뢰.** 셀 실행은 곧 코드 실행입니다. 보안 문서에 따르면 프로젝트 파일이 설정을 바꾸고 코드를 설치할 수도 있으므로 믿을 수 있는 것만 여세요.',
          '**앱 배포.** marimo run을 쓰면 노트북이 웹 앱이 되며, 토큰 인증은 옵션이나 미들웨어로 설정해야 합니다.',
          '**개인정보.** Marimo Inc.의 [이용약관](https://marimo.io/pages/legal/terms)은 자체 방침이 아니라 [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)의 개인정보 처리방침을 안내합니다.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'marimo란 무엇인가요?',
        content: [
          '**marimo는 셀을 실행하거나 바꾸면 의존하는 셀도 함께 갱신되어 코드와 출력이 어긋나지 않는 노트북입니다.** Python으로 작성되었고 SQL 셀을 내장하며, Git에 적합한 일반 .py 파일로 저장합니다.',
          '개발사는 Marimo Inc.입니다. 현재 버전은 2026년 12월 3일의 [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1)이며, 확인한 가장 최근의 실질적 코드 변경이 2026년 12월 23일이어서 방치 경고 대상이 아닙니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**marimo는 무료 오픈소스이며 터미널에서 Python 환경(3.11 이상)에 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '설치',
            '받는 방법': 'pip install marimo (uv, Pixi, conda 가능)',
          },
          {
            '항목': 'AI 추가 기능',
            '받는 방법': 'pip install "marimo[recommended]"',
          },
          {
            '항목': '편집기 확장',
            '받는 방법': 'VS Code와 PyCharm 확장',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[marimo.io](https://marimo.io)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '약관 내 링크: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)',
          },
        ],
        note: '릴리스에 데스크톱 설치 파일이 없으므로 터미널이 필요합니다.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: '로컬 AI로 사용하기',
        content: [
          '**제공자는 노트북 설정이나 marimo.toml에서 연결합니다.** 모델은 provider/model 형식으로 쓰며 채팅, 셀 편집, 자동 완성을 따로 설정합니다.',
          'Ollama를 쓰려면 openai 패키지를 설치하고 모델을 받은 뒤 기본 URL을 http://127.0.0.1:11434/v1 로 지정합니다. 문서는 /v1을 빠뜨리면 404 오류가 난다고 안내합니다. LM Studio의 문서상 주소는 http://127.0.0.1:1234/v1 입니다. 특정 모델이 코딩에 충분한지는 시험하지 않았습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**데이터·연구 사용자**로, 재현 가능한 노트북을 순수 Python 파일로 원하는 분.',
          '**Git을 쓰는 팀**으로, JSON 노트북의 병합 충돌에 지친 분.',
          '**로컬 AI 사용자**로, 모델 서버를 설정하고 중요한 작업에는 Read only나 Suggest edits만 쓸 분.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Zed](/ko/power-local-llm/zed-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'GPL-3.0 / Apache-2.0',
            '핵심 차이': '노트북이 아닌, Ollama·LM Studio를 지원하는 범용 코드 편집기',
          },
          {
            '앱': '[dux](/ko/power-local-llm/dux-review)',
            '플랫폼': 'Mac, Windows',
            '라이선스': 'MIT',
            '핵심 차이': 'CSV·Parquet·Excel 파일을 로컬 모델에게 질문',
          },
          {
            '앱': '[Chat2DB](/ko/power-local-llm/chat2db-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'Source-available',
            '핵심 차이': 'AI 도우미가 있는 데이터베이스 클라이언트·SQL 작업 공간',
          },
        ],
        note: '플랫폼과 라이선스는 각 제품 페이지에서 확인하세요. 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'marimo는 무료인가요?',
            a: '네, 노트북은 Apache-2.0 오픈소스입니다. 개발사는 호스팅 서비스 molab도 운영하지만 이 리뷰에서는 다루지 않습니다.',
          },
          {
            q: 'AI 기능을 끌 수 있나요?',
            a: '가능합니다. 문서는 [ai]에 enabled = false, [completion]에 copilot = false를 설정하는 예를 보여 줍니다.',
          },
          {
            q: 'MCP를 지원하나요?',
            a: '문서에 MCP 서버와 클라이언트 지원이 실험적 기능으로 설명되어 있습니다.',
          },
          {
            q: 'GitHub Copilot을 쓸 수 있나요?',
            a: '기본 지원하며 Node.js가 필요합니다. 다만 코드는 로컬 모델이 아닌 호스팅 서비스로 전송됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'marimo는 진짜 Python 코드처럼 다루는 노트북과 내 컴퓨터 모델의 AI 도움을 원하는 사람에게 맞습니다. 로컬 설정에는 몇 단계가 필요하고 Full access는 신중해야 합니다. 검토되지 않은 코드 실행이 허용되는 곳에서만 사용하세요. 품질과 속도는 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[marimo.io](https://marimo.io) — 제품 설명, 2026년 12월 25일 확인.',
          '[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — 채팅 모드와 Full access 경고.',
          '[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — Ollama와 LM Studio 설정.',
          '[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — 신뢰 모델과 인증.',
          '[marimo terms](https://marimo.io/pages/legal/terms) — 운영사, 준거법, 개인정보 링크.',
          '[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — 버전과 날짜.',
          '[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Zed 리뷰](/ko/power-local-llm/zed-review) — 로컬 모델을 지원하는 코드 편집기.',
          '[dux 리뷰](/ko/power-local-llm/dux-review) — 데이터 파일을 로컬 AI로 질문하는 앱.',
          '[Chat2DB 리뷰](/ko/power-local-llm/chat2db-review) — AI를 지원하는 데이터베이스 클라이언트.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'marimo 리뷰: AI 전체 권한은 확인 없이 실행',
      description: 'marimo 리뷰: Ollama와 LM Studio를 쓸 수 있는 반응형 Python 노트북이지만 AI의 Full access 모드는 확인 없이 코드를 실행합니다. 설정과 한계를 정리했습니다.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/marimo-review',
      inLanguage: 'ko',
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
        audienceType: 'marimo가 로컬 AI와 어떻게 작동하는지, AI 채팅에 무엇이 허용되는지, 누가 만드는지 알고 싶은 Python·데이터 사용자.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'marimo',
        },
        {
          '@type': 'Thing',
          name: 'Python notebook',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ko/power-local-llm/marimo-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: 'https://www.promptquorum.com/ko',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/ko/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'marimo 리뷰: AI 전체 권한은 확인 없이 실행',
          item: 'https://www.promptquorum.com/ko/power-local-llm/marimo-review',
        },
      ],
    },
  },
}
