// Vibe-Trading Review: open-source finance research agent (HKUDS)
// Slug: vibe-trading-review
// Sources (all read 2026-12-25, no hands-on testing, not investment advice): vibetrading.wiki (linked by the README and the repo
// homepage field), github.com/HKUDS/Vibe-Trading (README incl. Disclaimer, guides/installation.md, SECURITY.md, agent/.env.example,
// releases, commits, security advisories). Free MIT software: no prices published, so no currency localisation applies.
// The website has no privacy policy or terms page (both 404). No returns or performance figures are repeated.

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
    originalSource: 'https://vibetrading.wiki',
    nugget: {
      angle: 'broker trading is experimental',
      fact: 'The README disclaimer says the broker-trading capability is experimental and not verified by the maintainers against a real broker account; live trading is opt-in within a mandate the user sets.',
      sourceUrl: 'https://github.com/HKUDS/Vibe-Trading#readme',
      readDate: '2026-12-25',
    },
    title: 'Vibe-Trading Review: Broker Trading Is Experimental',
    seoTitle: 'Vibe-Trading Review: Broker Trading Is Experimental',
    intro: 'Vibe-Trading is an open-source finance research agent from the HKUDS group on GitHub, with its own [project website](https://vibetrading.wiki): you ask a question, and it gathers market data, runs backtests and writes a report. This review rests on the website and repository documentation, read on 25 December 2026; PromptQuorum has not installed or tested it, and nothing here is investment advice.',
    metaDescription: 'Vibe-Trading turns finance questions into backtests and reports, with Ollama support. Its live broker trading is experimental. What to check first.',
    twitterDescription: 'Vibe-Trading turns finance questions into backtests and reports, with Ollama support. Its live broker trading is experimental. What to check first.',
    audience: 'Technically able readers who want to explore financial research with an AI agent and understand its limits before connecting anything.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'vibe-trading review',
    targetKeywords: [
      'vibe-trading review',
      'vibe-trading ollama',
      'vibe-trading install',
      'vibe-trading docker',
      'hkuds vibe-trading',
      'ai backtesting agent local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Vibe-Trading is a free, MIT-licensed research agent that can run its language model locally through Ollama.** **It can also place orders through a broker you authorize, a function the maintainers call experimental.**',
    quickAnswerTop: {
      en: {
        question: 'Does Vibe-Trading work with a local model?',
        answer: 'Yes. The installation guide lists Ollama as a local provider that needs no API key; market data is still fetched from online sources.',
        bullets: [
          'Installs with pip on Python 3.11 to 3.14.',
          'Docker setup serves a web app on your machine.',
          'Software is free; hosted models bill separately.',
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
        label: 'Before You Install Vibe-Trading',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Vibe-Trading?',
        anchor: 'what-is-vibe-trading',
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
            text: 'Vibe-Trading is an AI agent for market research, backtesting and paper portfolios that you run on your own computer.',
          },
          {
            type: 'plain-terms',
            text: 'You type a finance question, and the program collects data, tests ideas against past prices and writes up what it did.',
          },
        ],
        items: [
          'Maintenance: version 0.1.21 was released in December 2026 and the code changed on 24 December 2026, so no stale-project warning applies.',
          'Price: MIT-licensed software; you pay any hosted model or paid data feed yourself.',
          'Scope: research, backtests, simulated trading and, only if you authorize a broker, live orders.',
          'Funds: the project states that it holds none and runs no exchange.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Not investment advice. Backtests describe the past and do not predict future results. PromptQuorum has not run the software or checked any figure it produces.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Vibe-Trading',
        content: '**Treat it as research software, and decide about broker access separately.**',
        items: [
          'Not said up front: the [README disclaimer](https://github.com/HKUDS/Vibe-Trading#readme) says the broker-trading capability is experimental and not verified by the maintainers against a real broker account.',
          'Known limit: a local model does not make the tool offline: market data comes from sources such as Yahoo, Tencent or OKX, and some need keys, per the [installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).',
          'Be careful: backtests may execute generated Python code on your machine; the [security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) says to review strategies and not run untrusted ones next to sensitive files.',
          'Alternatives: [Daily Stock Analysis](/power-local-llm/daily-stock-analysis-review) for scheduled stock reports with a desktop app, or [Vibe-Research](/power-local-llm/vibe-research-review) for a stock research workbench.',
          'What this page adds: the local-model setup, broker limits and past security fixes in one place.',
        ],
        note: 'Read on 25 December 2026 from the project’s own pages.',
      },
      overview: {
        id: 'what-is-vibe-trading',
        title: 'What Is Vibe-Trading?',
        content: [
          '**Vibe-Trading connects a language model to market data, backtest engines and research skills, and keeps a record of what each run used.** It offers a command line, a web app, an API and an MCP server.',
          'Research can be run by preset teams such as an investment committee or a risk review, and saved into projects. A shadow account function reads a broker trade journal and compares your trades with a rule-based replay.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The terminal version is a pip install; the web app is built from the repository with Docker.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Terminal',
            'How to get it': '`pip install vibe-trading-ai`, then `vibe-trading init`',
          },
          {
            Option: 'Web app',
            'How to get it': '`git clone`, set the provider in `agent/.env`, `docker compose up --build`',
          },
          {
            Option: 'Local model',
            'How to get it': '`LANGCHAIN_PROVIDER=ollama` with `OLLAMA_BASE_URL`',
          },
          {
            Option: 'Package',
            'How to get it': '[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)',
          },
          {
            Option: 'Website',
            'How to get it': '[vibetrading.wiki](https://vibetrading.wiki)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No privacy page found on the website',
          },
        ],
        note: 'Version reviewed: 0.1.21. A terminal is required. The repository also contains a desktop shell that its own notes call an unofficial community build, so it is not listed as an install option here.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The requirements depend mostly on the model you choose.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Python',
            'What the sources say': '3.11 to 3.14',
          },
          {
            Item: 'Web app',
            'What the sources say': 'Docker; published on 127.0.0.1 port 8899 by default',
          },
          {
            Item: 'Model',
            'What the sources say': 'An API key for a hosted provider, or a local Ollama server',
          },
          {
            Item: 'Data',
            'What the sources say': 'Public sources for common stocks and crypto; some feeds need their own credentials',
          },
        ],
        note: 'No RAM or graphics memory figure is stated; the example configuration names a 32B model for Ollama.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**These functions are described by the project; none was tested here.**',
        ],
        items: [
          '**Backtesting.** Engines for equities in several countries, crypto, futures, forex and options.',
          '**Research teams.** Preset multi-agent workflows for committee, quant, risk and macro views.',
          '**Portfolio views.** Read-only broker holdings or an import, compared with target weights.',
          '**Paper trading.** Simulated orders with daily fills and value tracking.',
          '**Scheduled briefs.** Recurring research runs.',
          '**MCP.** The same package can serve its tools to MCP clients.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**With Ollama, the model prompts stay on your machine; data requests still go to the market data sources.** With a hosted provider, prompts and the material in them go to that company.',
          'The installation guide says Docker publishes the service only on your own computer by default. To open it to other devices it asks for a strong `API_AUTH_KEY`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum found no privacy policy on the website and has not inspected network traffic. Past critical security advisories are marked fixed in version 0.1.7; run a current release.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Students and developers** studying how agent-based research and backtests are built.',
          '**Self-directed researchers** who can check data sources and assumptions themselves.',
          '**Users who want the model local** and accept that market data comes from outside.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Result quality.** No backtest or report was run or verified.',
          '**Broker behavior.** No broker connection was tested, by us or, per the README, by the maintainers on a real account.',
          '**Data accuracy.** The free sources and their limits were not checked.',
          '**Local model adequacy.** Which models handle the tool calls well was not tested.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Daily Stock Analysis](/power-local-llm/daily-stock-analysis-review)',
            'Price / license': 'Free, MIT; model costs separate',
            'Key difference': 'Scheduled stock reports and alerts, with Windows and macOS downloads',
          },
          {
            App: '[Vibe-Research](/power-local-llm/vibe-research-review)',
            'Price / license': 'Free, MIT; model costs separate',
            'Key difference': 'Stock research workbench with a Chinese-language interface',
          },
          {
            App: '[BankMCP](/power-local-llm/bankmcp-review)',
            'Price / license': 'See its review',
            'Key difference': 'Bank data access for AI tools, not market research',
          },
        ],
        note: 'None of these is investment advice; check each project’s current terms.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Vibe-Trading free?',
            a: 'The code is MIT-licensed. Hosted model usage and paid data feeds are billed by their providers.',
          },
          {
            q: 'Can it trade automatically with real money?',
            a: 'Only through a broker you authorize, within limits you set and can halt; read-only is the default per the website. The maintainers call it experimental.',
          },
          {
            q: 'Does it hold my money?',
            a: 'No. The project states that funds stay with the broker.',
          },
          {
            q: 'Can it run fully offline?',
            a: 'A local model covers the reasoning, but market data is requested from online sources unless you supply local price files.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vibe-Trading is a broad, actively developed research toolkit for people who can read code and question outputs. A local model is supported. Keep broker access off unless you understand the mandate settings and accept the experimental status. It is not investment advice, and no outcome is promised by this review.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Vibe-Trading website](https://vibetrading.wiki) — product description and boundaries, read 25 December 2026.',
          '[README](https://github.com/HKUDS/Vibe-Trading#readme) — features and disclaimer, read 25 December 2026.',
          '[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — providers, Ollama and network defaults, read 25 December 2026.',
          '[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — generated code and official channels, read 25 December 2026.',
          '[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — version dates, read 25 December 2026.',
          '[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — past issues and fixed versions, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Daily Stock Analysis Review](/power-local-llm/daily-stock-analysis-review) — scheduled multi-market stock reports.',
          '[Vibe-Research Review](/power-local-llm/vibe-research-review) — a local stock research workbench.',
          '[BankMCP Review](/power-local-llm/bankmcp-review) — bank account access for AI assistants.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Vibe-Trading Review: Broker Trading Is Experimental',
      description: 'Vibe-Trading turns finance questions into backtests and reports, with Ollama support. Its live broker trading is experimental. What to check first.',
      url: 'https://www.promptquorum.com/power-local-llm/vibe-trading-review',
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
        audienceType: 'Technically able readers who want to explore financial research with an AI agent and understand its limits before connecting anything.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Vibe-Trading',
        },
        {
          '@type': 'Thing',
          name: 'Financial research',
        },
        {
          '@type': 'Thing',
          name: 'Backtesting',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/vibe-trading-review',
      },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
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
          name: 'Vibe-Trading Review',
          item: 'https://www.promptquorum.com/power-local-llm/vibe-trading-review',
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
    title: 'Vibe-Trading im Test: Brokerhandel ist experimentell',
    seoTitle: 'Vibe-Trading im Test: Brokerhandel ist experimentell',
    intro: 'Vibe-Trading ist ein quelloffener Recherche-Agent für Finanzfragen der Gruppe HKUDS auf GitHub mit eigener [Projektwebsite](https://vibetrading.wiki): Sie stellen eine Frage, er sammelt Marktdaten, führt Backtests aus und schreibt einen Bericht. Grundlage sind Website und Repository-Dokumentation, gelesen am 25. Dezember 2026; PromptQuorum hat ihn weder installiert noch getestet, und nichts hier ist Anlageberatung.',
    metaDescription: 'Vibe-Trading macht aus Finanzfragen Backtests und Berichte und unterstützt Ollama. Der Live-Handel über Broker ist experimentell. Was zu prüfen ist.',
    twitterDescription: 'Vibe-Trading macht aus Finanzfragen Backtests und Berichte und unterstützt Ollama. Der Live-Handel über Broker ist experimentell. Was zu prüfen ist.',
    audience: 'Technisch versierte Leser, die Finanzrecherche mit einem KI-Agenten erkunden und seine Grenzen kennen wollen, bevor sie etwas verbinden.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'vibe-trading test',
    targetKeywords: [
      'vibe-trading test',
      'vibe-trading ollama',
      'vibe-trading installieren',
      'vibe-trading docker',
      'hkuds vibe-trading',
      'ki backtesting agent lokal',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Vibe-Trading ist ein kostenloser Recherche-Agent unter MIT-Lizenz, dessen Sprachmodell lokal über Ollama laufen kann.** **Er kann auch Aufträge über einen von Ihnen freigegebenen Broker platzieren, eine Funktion, die die Betreuer als experimentell bezeichnen.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Vibe-Trading mit einem lokalen Modell?',
        answer: 'Ja. Die Installationsanleitung führt Ollama als lokalen Anbieter ohne API-Schlüssel auf; Marktdaten kommen weiterhin aus Online-Quellen.',
        bullets: [
          'Installation mit pip unter Python 3.11 bis 3.14.',
          'Das Docker-Setup stellt eine Web-App auf Ihrem Rechner bereit.',
          'Die Software ist kostenlos; gehostete Modelle werden separat berechnet.',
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
        label: 'Bevor Sie Vibe-Trading installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Vibe-Trading?',
        anchor: 'what-is-vibe-trading',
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
        label: 'Durch Quellen belegte Funktionen',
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
        label: 'Konkurrenz und Alternativen',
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
            text: 'Vibe-Trading ist ein KI-Agent für Marktrecherche, Backtests und Musterdepots, den Sie auf dem eigenen Rechner betreiben.',
          },
          {
            type: 'plain-terms',
            text: 'Sie tippen eine Finanzfrage ein, und das Programm sammelt Daten, prüft Ideen an vergangenen Kursen und dokumentiert sein Vorgehen.',
          },
        ],
        items: [
          'Wartung: Version 0.1.21 erschien im Dezember 2026, der Code wurde am 24. Dezember 2026 geändert; eine Warnung wegen Stillstands entfällt.',
          'Preis: Software unter MIT-Lizenz; gehostete Modelle und Bezahldaten tragen Sie selbst.',
          'Umfang: Recherche, Backtests, simulierter Handel und, nur mit Broker-Freigabe, echte Aufträge.',
          'Geld: Laut Projekt verwahrt es keines und betreibt keine Börse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Keine Anlageberatung. Backtests beschreiben die Vergangenheit und sagen nichts über künftige Ergebnisse aus. PromptQuorum hat die Software nicht ausgeführt und keine ihrer Zahlen geprüft.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Vibe-Trading installieren',
        content: '**Betrachten Sie es als Recherchesoftware und entscheiden Sie über Brokerzugriff gesondert.**',
        items: [
          'Vorab nicht erwähnt: Laut [Haftungsausschluss in der README](https://github.com/HKUDS/Vibe-Trading#readme) ist der Brokerhandel experimentell und von den Betreuern nicht an einem echten Brokerkonto verifiziert.',
          'Bekannte Grenze: Ein lokales Modell macht das Werkzeug nicht offline: Marktdaten stammen laut [Installationsanleitung](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) aus Quellen wie Yahoo, Tencent oder OKX, teils mit Schlüssel.',
          'Vorsicht: Backtests können erzeugten Python-Code auf Ihrem Rechner ausführen; die [Sicherheitsrichtlinie](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) rät, Strategien zu prüfen und keine ungeprüften neben sensiblen Dateien laufen zu lassen.',
          'Alternativen: [Daily Stock Analysis](/de/power-local-llm/daily-stock-analysis-review) für geplante Aktienberichte mit Desktop-App oder [Vibe-Research](/de/power-local-llm/vibe-research-review) als Recherche-Werkbank für Aktien.',
          'Was diese Seite ergänzt: Einrichtung mit lokalem Modell, Grenzen beim Brokerhandel und frühere Sicherheitskorrekturen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026 auf den Seiten des Projekts.',
      },
      overview: {
        id: 'what-is-vibe-trading',
        title: 'Was ist Vibe-Trading?',
        content: [
          '**Vibe-Trading verbindet ein Sprachmodell mit Marktdaten, Backtest-Engines und Recherche-Skills und protokolliert, was jeder Lauf verwendet hat.** Es bietet Kommandozeile, Web-App, API und einen MCP-Server.',
          'Recherchen können vordefinierte Teams wie ein Investmentkomitee oder eine Risikoprüfung übernehmen und in Projekten ablegen. Eine Schattenkonto-Funktion liest ein Handelsjournal und vergleicht Ihre Trades mit einer regelbasierten Nachrechnung.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Die Terminal-Version kommt per pip; die Web-App wird mit Docker aus dem Repository gebaut.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Terminal',
            'So bekommen Sie es': '`pip install vibe-trading-ai`, dann `vibe-trading init`',
          },
          {
            Option: 'Web-App',
            'So bekommen Sie es': '`git clone`, Anbieter in `agent/.env` setzen, `docker compose up --build`',
          },
          {
            Option: 'Lokales Modell',
            'So bekommen Sie es': '`LANGCHAIN_PROVIDER=ollama` mit `OLLAMA_BASE_URL`',
          },
          {
            Option: 'Paket',
            'So bekommen Sie es': '[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[vibetrading.wiki](https://vibetrading.wiki)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie es': 'Auf der Website keine Datenschutzseite gefunden',
          },
        ],
        note: 'Geprüfte Version: 0.1.21. Ein Terminal ist erforderlich. Das Repository enthält auch eine Desktop-Hülle, die ihre eigenen Hinweise als inoffiziellen Community-Build bezeichnen; sie wird hier nicht als Installationsweg geführt.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Die Anforderungen hängen vor allem vom gewählten Modell ab.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Python',
            'Laut Quellen': '3.11 bis 3.14',
          },
          {
            Punkt: 'Web-App',
            'Laut Quellen': 'Docker; standardmäßig auf 127.0.0.1, Port 8899',
          },
          {
            Punkt: 'Modell',
            'Laut Quellen': 'API-Schlüssel eines gehosteten Anbieters oder lokaler Ollama-Server',
          },
          {
            Punkt: 'Daten',
            'Laut Quellen': 'Öffentliche Quellen für gängige Aktien und Krypto; manche Feeds brauchen eigene Zugangsdaten',
          },
        ],
        note: 'Angaben zu RAM oder Grafikspeicher fehlen; die Beispielkonfiguration nennt für Ollama ein 32B-Modell.',
      },
      features: {
        id: 'key-features',
        title: 'Durch Quellen belegte Funktionen',
        content: [
          '**Diese Funktionen beschreibt das Projekt; keine wurde hier getestet.**',
        ],
        items: [
          '**Backtests.** Engines für Aktien mehrerer Länder, Krypto, Futures, Devisen und Optionen.',
          '**Recherche-Teams.** Vordefinierte Multi-Agenten-Abläufe für Komitee-, Quant-, Risiko- und Makrosicht.',
          '**Depotansichten.** Nur lesender Brokerbestand oder Import, verglichen mit Zielgewichten.',
          '**Papierhandel.** Simulierte Aufträge mit täglicher Ausführung und Wertverlauf.',
          '**Geplante Briefings.** Wiederkehrende Rechercheläufe.',
          '**MCP.** Dasselbe Paket stellt seine Werkzeuge MCP-Clients bereit.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Mit Ollama bleiben die Modell-Prompts auf Ihrem Rechner; Datenabfragen gehen trotzdem an die Marktdatenquellen.** Bei gehosteten Anbietern gehen Prompts samt Inhalt an diese Firma.',
          'Laut Installationsanleitung stellt Docker den Dienst standardmäßig nur auf dem eigenen Rechner bereit. Für den Zugriff anderer Geräte verlangt sie einen starken `API_AUTH_KEY`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum fand auf der Website keine Datenschutzerklärung und hat keinen Netzwerkverkehr geprüft. Frühere kritische Sicherheitshinweise gelten ab Version 0.1.7 als behoben; nutzen Sie eine aktuelle Version.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Studierende und Entwickler**, die agentenbasierte Recherche und Backtests nachvollziehen wollen.',
          '**Eigenständige Rechercheure**, die Datenquellen und Annahmen selbst prüfen können.',
          '**Wer das Modell lokal will** und akzeptiert, dass Marktdaten von außen kommen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Qualität der Ergebnisse.** Kein Backtest und kein Bericht wurde ausgeführt oder geprüft.',
          '**Verhalten beim Broker.** Keine Verbindung wurde getestet, weder von uns noch laut README von den Betreuern an einem echten Konto.',
          '**Datengenauigkeit.** Die freien Quellen und ihre Grenzen wurden nicht geprüft.',
          '**Eignung lokaler Modelle.** Welche Modelle die Werkzeugaufrufe gut beherrschen, wurde nicht getestet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenz und Alternativen',
        columns: [
          'App',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Daily Stock Analysis](/de/power-local-llm/daily-stock-analysis-review)',
            'Preis / Lizenz': 'Kostenlos, MIT; Modellkosten separat',
            'Wichtigster Unterschied': 'Geplante Aktienberichte und Benachrichtigungen, Downloads für Windows und macOS',
          },
          {
            App: '[Vibe-Research](/de/power-local-llm/vibe-research-review)',
            'Preis / Lizenz': 'Kostenlos, MIT; Modellkosten separat',
            'Wichtigster Unterschied': 'Recherche-Werkbank für Aktien mit chinesischsprachiger Oberfläche',
          },
          {
            App: '[BankMCP](/de/power-local-llm/bankmcp-review)',
            'Preis / Lizenz': 'Siehe Testbericht',
            'Wichtigster Unterschied': 'Zugriff auf Bankdaten für KI-Werkzeuge, keine Marktrecherche',
          },
        ],
        note: 'Keines davon ist Anlageberatung; prüfen Sie die aktuellen Bedingungen jedes Projekts.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Vibe-Trading kostenlos?',
            a: 'Der Code steht unter MIT-Lizenz. Gehostete Modelle und Bezahldaten rechnen die jeweiligen Anbieter ab.',
          },
          {
            q: 'Kann es automatisch mit echtem Geld handeln?',
            a: 'Nur über einen freigegebenen Broker, in Grenzen, die Sie festlegen und stoppen können; laut Website ist nur Lesen voreingestellt. Die Betreuer nennen die Funktion experimentell.',
          },
          {
            q: 'Verwahrt es mein Geld?',
            a: 'Nein. Laut Projekt bleiben die Gelder beim Broker.',
          },
          {
            q: 'Läuft es vollständig offline?',
            a: 'Ein lokales Modell übernimmt das Schlussfolgern, Marktdaten werden aber online abgefragt, sofern Sie keine eigenen Kursdateien liefern.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Vibe-Trading ist ein breiter, aktiv entwickelter Recherche-Baukasten für Menschen, die Code lesen und Ergebnisse hinterfragen können. Ein lokales Modell wird unterstützt. Lassen Sie den Brokerzugriff aus, solange Sie die Mandatseinstellungen nicht verstehen und den experimentellen Status nicht akzeptieren. Dies ist keine Anlageberatung, und dieser Test verspricht kein Ergebnis.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Vibe-Trading website](https://vibetrading.wiki) — Produktbeschreibung und Grenzen, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/HKUDS/Vibe-Trading#readme) — Funktionen und Haftungsausschluss, gelesen am 25. Dezember 2026.',
          '[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — Anbieter, Ollama und Netzwerk-Voreinstellungen, gelesen am 25. Dezember 2026.',
          '[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — erzeugter Code und offizielle Kanäle, gelesen am 25. Dezember 2026.',
          '[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — Versionsdaten, gelesen am 25. Dezember 2026.',
          '[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — frühere Lücken und behobene Versionen, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Daily Stock Analysis im Test](/de/power-local-llm/daily-stock-analysis-review) — geplante Aktienberichte für mehrere Märkte.',
          '[Vibe-Research im Test](/de/power-local-llm/vibe-research-review) — eine lokale Recherche-Werkbank für Aktien.',
          '[BankMCP im Test](/de/power-local-llm/bankmcp-review) — Kontozugriff für KI-Assistenten.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Vibe-Trading a fondo: el bróker aún es experimental',
    seoTitle: 'Vibe-Trading a fondo: el bróker aún es experimental',
    intro: 'Vibe-Trading es un agente de investigación financiera de código abierto del grupo HKUDS en GitHub, con su propia [web del proyecto](https://vibetrading.wiki): haces una pregunta y recopila datos de mercado, ejecuta backtests y redacta un informe. Este análisis se basa en la web y la documentación del repositorio, leídas el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado y nada aquí es asesoramiento de inversión.',
    metaDescription: 'Vibe-Trading convierte preguntas financieras en backtests e informes y admite Ollama. La operativa real con bróker es experimental. Qué revisar antes.',
    twitterDescription: 'Vibe-Trading convierte preguntas financieras en backtests e informes y admite Ollama. La operativa real con bróker es experimental. Qué revisar antes.',
    audience: 'Lectores con conocimientos técnicos que quieren explorar la investigación financiera con un agente de IA y conocer sus límites antes de conectar nada.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'vibe-trading opiniones',
    targetKeywords: [
      'vibe-trading opiniones',
      'vibe-trading ollama',
      'instalar vibe-trading',
      'vibe-trading docker',
      'hkuds vibe-trading',
      'agente backtesting ia local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Vibe-Trading es un agente de investigación gratuito, con licencia MIT, cuyo modelo puede funcionar en local mediante Ollama.** **También puede enviar órdenes a través de un bróker que autorices, una función que sus responsables califican de experimental.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Vibe-Trading con un modelo local?',
        answer: 'Sí. La guía de instalación incluye Ollama como proveedor local sin clave API; los datos de mercado siguen llegando de fuentes en línea.',
        bullets: [
          'Se instala con pip en Python 3.11 a 3.14.',
          'La versión Docker ofrece una app web en tu equipo.',
          'El software es gratis; los modelos alojados se cobran aparte.',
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
        label: 'Antes de instalar Vibe-Trading',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Vibe-Trading?',
        anchor: 'what-is-vibe-trading',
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
            text: 'Vibe-Trading es un agente de IA para investigar mercados, hacer backtests y carteras simuladas que ejecutas en tu ordenador.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes una pregunta financiera y el programa reúne datos, prueba ideas con precios pasados y deja constancia de lo que hizo.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.1.21 salió en diciembre de 2026 y el código cambió el 24 de diciembre de 2026, así que no hay aviso de proyecto parado.',
          'Precio: software con licencia MIT; los modelos alojados y los datos de pago corren de tu cuenta.',
          'Alcance: investigación, backtests, operativa simulada y, solo si autorizas un bróker, órdenes reales.',
          'Fondos: el proyecto afirma que no custodia dinero ni es un mercado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No es asesoramiento de inversión. Los backtests describen el pasado y no predicen resultados futuros. PromptQuorum no ha ejecutado el software ni comprobado sus cifras.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Vibe-Trading',
        content: '**Trátalo como software de investigación y decide aparte sobre el acceso al bróker.**',
        items: [
          'No se dice de entrada: el [descargo del README](https://github.com/HKUDS/Vibe-Trading#readme) dice que la operativa con bróker es experimental y que los responsables no la han verificado con una cuenta real.',
          'Límite conocido: un modelo local no lo convierte en una herramienta sin conexión: los datos de mercado vienen de fuentes como Yahoo, Tencent u OKX, algunas con clave, según la [guía de instalación](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).',
          'Precaución: los backtests pueden ejecutar código Python generado en tu equipo; la [política de seguridad](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) pide revisar las estrategias y no ejecutar código no fiable junto a archivos sensibles.',
          'Alternativas: [Daily Stock Analysis](/es/power-local-llm/daily-stock-analysis-review) para informes programados con app de escritorio, o [Vibe-Research](/es/power-local-llm/vibe-research-review) como banco de trabajo de acciones.',
          'Lo que añade esta página: la configuración local, los límites del bróker y los arreglos de seguridad anteriores en un solo sitio.',
        ],
        note: 'Leído el 25 de diciembre de 2026 en las páginas del proyecto.',
      },
      overview: {
        id: 'what-is-vibe-trading',
        title: '¿Qué es Vibe-Trading?',
        content: [
          '**Vibe-Trading une un modelo de lenguaje con datos de mercado, motores de backtest y habilidades de investigación, y registra lo que usó cada ejecución.** Ofrece línea de comandos, app web, API y servidor MCP.',
          'La investigación puede hacerla un equipo predefinido, como un comité de inversión o una revisión de riesgos, y guardarse en proyectos. La función de cuenta sombra lee un diario de operaciones y lo compara con una repetición basada en reglas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La versión de terminal se instala con pip; la app web se construye con Docker desde el repositorio.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Terminal',
            'Cómo obtenerlo': '`pip install vibe-trading-ai` y luego `vibe-trading init`',
          },
          {
            'Opción': 'App web',
            'Cómo obtenerlo': '`git clone`, proveedor en `agent/.env`, `docker compose up --build`',
          },
          {
            'Opción': 'Modelo local',
            'Cómo obtenerlo': '`LANGCHAIN_PROVIDER=ollama` con `OLLAMA_BASE_URL`',
          },
          {
            'Opción': 'Paquete',
            'Cómo obtenerlo': '[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[vibetrading.wiki](https://vibetrading.wiki)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': 'No se encontró página de privacidad en la web',
          },
        ],
        note: 'Versión analizada: 0.1.21. Se necesita terminal. El repositorio incluye además una app de escritorio que sus propias notas llaman compilación comunitaria no oficial, por lo que no figura aquí como opción.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Los requisitos dependen sobre todo del modelo que elijas.**',
        ],
        columns: [
          'Aspecto',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'Python',
            'Qué dicen las fuentes': '3.11 a 3.14',
          },
          {
            Aspecto: 'App web',
            'Qué dicen las fuentes': 'Docker; publicada por defecto en 127.0.0.1, puerto 8899',
          },
          {
            Aspecto: 'Modelo',
            'Qué dicen las fuentes': 'Clave API de un proveedor alojado o un servidor Ollama local',
          },
          {
            Aspecto: 'Datos',
            'Qué dicen las fuentes': 'Fuentes públicas para acciones y cripto habituales; algunas requieren credenciales',
          },
        ],
        note: 'No se indica RAM ni memoria gráfica; la configuración de ejemplo nombra un modelo 32B para Ollama.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Estas funciones las describe el proyecto; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Backtesting.** Motores para acciones de varios países, cripto, futuros, divisas y opciones.',
          '**Equipos de investigación.** Flujos multiagente para comité, cuantitativo, riesgo y macro.',
          '**Vistas de cartera.** Posiciones del bróker en solo lectura o importadas, frente a pesos objetivo.',
          '**Operativa simulada.** Órdenes ficticias con ejecuciones diarias y seguimiento de valor.',
          '**Informes programados.** Ejecuciones de investigación recurrentes.',
          '**MCP.** El mismo paquete ofrece sus herramientas a clientes MCP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Con Ollama, los prompts al modelo se quedan en tu equipo; las consultas de datos siguen yendo a las fuentes de mercado.** Con un proveedor alojado, los prompts y su contenido van a esa empresa.',
          'La guía de instalación indica que Docker publica el servicio solo en tu ordenador por defecto. Para abrirlo a otros dispositivos pide una `API_AUTH_KEY` robusta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no encontró política de privacidad en la web ni ha inspeccionado el tráfico. Los avisos de seguridad críticos anteriores figuran corregidos en la versión 0.1.7; usa una versión actual.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Estudiantes y desarrolladores** que quieren entender cómo se construyen la investigación con agentes y los backtests.',
          '**Investigadores autónomos** capaces de comprobar fuentes y supuestos.',
          '**Quien quiere el modelo en local** y acepta que los datos de mercado vienen de fuera.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de los resultados.** No se ejecutó ni verificó ningún backtest o informe.',
          '**Comportamiento del bróker.** Nosotros no probamos ninguna conexión y, según el README, los responsables tampoco con una cuenta real.',
          '**Exactitud de datos.** No se comprobaron las fuentes gratuitas ni sus límites.',
          '**Modelos locales.** No se probó cuáles manejan bien las llamadas a herramientas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Daily Stock Analysis](/es/power-local-llm/daily-stock-analysis-review)',
            'Precio / licencia': 'Gratis, MIT; modelo aparte',
            'Diferencia principal': 'Informes de acciones programados con avisos y descargas para Windows y macOS',
          },
          {
            App: '[Vibe-Research](/es/power-local-llm/vibe-research-review)',
            'Precio / licencia': 'Gratis, MIT; modelo aparte',
            'Diferencia principal': 'Banco de trabajo de acciones con interfaz en chino',
          },
          {
            App: '[BankMCP](/es/power-local-llm/bankmcp-review)',
            'Precio / licencia': 'Ver su análisis',
            'Diferencia principal': 'Acceso a datos bancarios para herramientas de IA, no investigación de mercados',
          },
        ],
        note: 'Ninguno es asesoramiento de inversión; revisa las condiciones actuales de cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Vibe-Trading es gratis?',
            a: 'El código tiene licencia MIT. El uso de modelos alojados y los datos de pago los cobran sus proveedores.',
          },
          {
            q: '¿Puede operar solo con dinero real?',
            a: 'Solo mediante un bróker que autorices, con límites que fijas y puedes detener; según la web, por defecto es de solo lectura. Sus responsables lo llaman experimental.',
          },
          {
            q: '¿Custodia mi dinero?',
            a: 'No. El proyecto afirma que los fondos permanecen en el bróker.',
          },
          {
            q: '¿Funciona totalmente sin conexión?',
            a: 'El modelo local razona, pero los datos de mercado se piden en línea salvo que aportes archivos de precios propios.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Vibe-Trading es un conjunto de investigación amplio y en desarrollo activo para quien sabe leer código y cuestionar resultados. Admite un modelo local. Deja el acceso al bróker desactivado mientras no entiendas la configuración del mandato y aceptes su carácter experimental. No es asesoramiento de inversión y este análisis no promete ningún resultado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Vibe-Trading website](https://vibetrading.wiki) — descripción y límites del producto, leído el 25 de diciembre de 2026.',
          '[README](https://github.com/HKUDS/Vibe-Trading#readme) — funciones y descargo, leído el 25 de diciembre de 2026.',
          '[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — proveedores, Ollama y red por defecto, leído el 25 de diciembre de 2026.',
          '[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — código generado y canales oficiales, leído el 25 de diciembre de 2026.',
          '[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — fechas de versiones, leído el 25 de diciembre de 2026.',
          '[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — problemas anteriores y versiones corregidas, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Daily Stock Analysis](/es/power-local-llm/daily-stock-analysis-review) — informes programados de varios mercados.',
          '[Análisis de Vibe-Research](/es/power-local-llm/vibe-research-review) — un banco de trabajo local de acciones.',
          '[Análisis de BankMCP](/es/power-local-llm/bankmcp-review) — acceso a cuentas bancarias para asistentes de IA.',
          '[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Test de Vibe-Trading : le courtage est expérimental',
    seoTitle: 'Test de Vibe-Trading : le courtage est expérimental',
    intro: 'Vibe-Trading est un agent de recherche financière open source du groupe HKUDS sur GitHub, doté de son propre [site de projet](https://vibetrading.wiki) : vous posez une question, il collecte des données de marché, lance des backtests et rédige un rapport. Ce test s’appuie sur le site et la documentation du dépôt, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé, et rien ici n’est un conseil en investissement.',
    metaDescription: 'Vibe-Trading transforme des questions financières en backtests et rapports, avec Ollama. Le courtage réel est expérimental. Ce qu’il faut vérifier.',
    twitterDescription: 'Vibe-Trading transforme des questions financières en backtests et rapports, avec Ollama. Le courtage réel est expérimental. Ce qu’il faut vérifier.',
    audience: 'Lecteurs à l’aise avec la technique qui veulent explorer la recherche financière avec un agent d’IA et en connaître les limites avant de rien connecter.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test vibe-trading',
    targetKeywords: [
      'test vibe-trading',
      'vibe-trading ollama',
      'installer vibe-trading',
      'vibe-trading docker',
      'hkuds vibe-trading',
      'agent backtesting ia local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Vibe-Trading est un agent de recherche gratuit sous licence MIT, dont le modèle de langage peut tourner en local via Ollama.** **Il peut aussi passer des ordres chez un courtier que vous autorisez, une fonction que ses responsables qualifient d’expérimentale.**',
    quickAnswerTop: {
      fr: {
        question: 'Vibe-Trading fonctionne-t-il avec un modèle local ?',
        answer: 'Oui. Le guide d’installation cite Ollama comme fournisseur local sans clé API ; les données de marché viennent toujours de sources en ligne.',
        bullets: [
          'Installation par pip avec Python 3.11 à 3.14.',
          'La version Docker fournit une application web sur votre machine.',
          'Logiciel gratuit ; les modèles hébergés sont facturés à part.',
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
        label: 'Avant d’installer Vibe-Trading',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Vibe-Trading ?',
        anchor: 'what-is-vibe-trading',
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
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Circulation des données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui s’adresse l’outil',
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
            text: 'Vibe-Trading est un agent d’IA pour la recherche de marché, le backtest et les portefeuilles simulés, exécuté sur votre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous saisissez une question financière, le programme réunit des données, teste des idées sur des cours passés et consigne ce qu’il a fait.',
          },
        ],
        items: [
          'Suivi : la version 0.1.21 est parue en décembre 2026 et le code a changé le 24 décembre 2026 ; aucun avertissement d’abandon ne s’applique.',
          'Prix : logiciel sous licence MIT ; modèles hébergés et données payantes à votre charge.',
          'Périmètre : recherche, backtests, ordres simulés et, seulement si vous autorisez un courtier, ordres réels.',
          'Fonds : le projet indique n’en détenir aucun et n’exploiter aucune place de marché.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ceci n’est pas un conseil en investissement. Les backtests décrivent le passé et ne prédisent pas les résultats futurs. PromptQuorum n’a pas exécuté le logiciel ni vérifié ses chiffres.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Vibe-Trading',
        content: '**Considérez-le comme un logiciel de recherche et décidez à part de l’accès au courtier.**',
        items: [
          'Ce qui n’est pas dit d’emblée : la [clause de non-responsabilité du README](https://github.com/HKUDS/Vibe-Trading#readme) indique que le courtage est expérimental et non vérifié par les responsables sur un compte réel.',
          'Limite connue : un modèle local ne rend pas l’outil hors ligne : les données de marché viennent de sources comme Yahoo, Tencent ou OKX, certaines avec clé, selon le [guide d’installation](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).',
          'Prudence : les backtests peuvent exécuter du code Python généré sur votre machine ; la [politique de sécurité](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) demande de relire les stratégies et de ne pas lancer de code non fiable près de fichiers sensibles.',
          'Alternatives : [Daily Stock Analysis](/fr/power-local-llm/daily-stock-analysis-review) pour des rapports planifiés avec application de bureau, ou [Vibe-Research](/fr/power-local-llm/vibe-research-review) comme atelier de recherche sur les actions.',
          'Ce que cette page apporte : la configuration locale, les limites du courtage et les correctifs de sécurité passés au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 sur les pages du projet.',
      },
      overview: {
        id: 'what-is-vibe-trading',
        title: 'Qu’est-ce que Vibe-Trading ?',
        content: [
          '**Vibe-Trading relie un modèle de langage à des données de marché, des moteurs de backtest et des compétences de recherche, et garde trace de ce que chaque exécution a utilisé.** Il propose une ligne de commande, une application web, une API et un serveur MCP.',
          'La recherche peut être confiée à des équipes prédéfinies, comme un comité d’investissement ou une revue des risques, et enregistrée dans des projets. La fonction de compte fantôme lit un journal d’ordres et le compare à une relecture fondée sur des règles.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**La version terminal s’installe par pip ; l’application web se construit avec Docker depuis le dépôt.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Terminal',
            'Comment l’obtenir': '`pip install vibe-trading-ai`, puis `vibe-trading init`',
          },
          {
            Option: 'Application web',
            'Comment l’obtenir': '`git clone`, fournisseur dans `agent/.env`, `docker compose up --build`',
          },
          {
            Option: 'Modèle local',
            'Comment l’obtenir': '`LANGCHAIN_PROVIDER=ollama` avec `OLLAMA_BASE_URL`',
          },
          {
            Option: 'Paquet',
            'Comment l’obtenir': '[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[vibetrading.wiki](https://vibetrading.wiki)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucune page de confidentialité trouvée sur le site',
          },
        ],
        note: 'Version examinée : 0.1.21. Un terminal est nécessaire. Le dépôt contient aussi une application de bureau que ses propres notes qualifient de version communautaire non officielle ; elle n’est pas proposée ici.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Les besoins dépendent surtout du modèle choisi.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Python',
            'Ce que disent les sources': '3.11 à 3.14',
          },
          {
            'Élément': 'Application web',
            'Ce que disent les sources': 'Docker ; publiée par défaut sur 127.0.0.1, port 8899',
          },
          {
            'Élément': 'Modèle',
            'Ce que disent les sources': 'Clé API d’un fournisseur hébergé ou serveur Ollama local',
          },
          {
            'Élément': 'Données',
            'Ce que disent les sources': 'Sources publiques pour les actions et cryptos courantes ; certains flux exigent des identifiants',
          },
        ],
        note: 'Aucune indication de RAM ou de mémoire graphique ; l’exemple de configuration cite un modèle 32B pour Ollama.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Ces fonctions sont décrites par le projet ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Backtests.** Moteurs pour les actions de plusieurs pays, cryptos, contrats à terme, devises et options.',
          '**Équipes de recherche.** Flux multi-agents pour comité, quantitatif, risque et macro.',
          '**Vues de portefeuille.** Positions du courtier en lecture seule ou importées, comparées à des pondérations cibles.',
          '**Ordres simulés.** Exécutions quotidiennes fictives et suivi de la valeur.',
          '**Notes planifiées.** Recherches récurrentes.',
          '**MCP.** Le même paquet expose ses outils aux clients MCP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: [
          '**Avec Ollama, les prompts envoyés au modèle restent chez vous ; les requêtes de données partent vers les sources de marché.** Avec un fournisseur hébergé, les prompts et leur contenu vont à cette entreprise.',
          'Le guide d’installation précise que Docker ne publie le service que sur votre ordinateur par défaut. Pour l’ouvrir à d’autres appareils, il demande une `API_AUTH_KEY` solide.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a trouvé aucune politique de confidentialité sur le site et n’a pas inspecté le trafic. D’anciens avis de sécurité critiques sont indiqués corrigés en version 0.1.7 ; utilisez une version récente.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse l’outil',
        items: [
          '**Étudiants et développeurs** qui veulent comprendre la recherche par agents et les backtests.',
          '**Chercheurs autonomes** capables de vérifier sources et hypothèses.',
          '**Ceux qui veulent le modèle en local** et acceptent que les données viennent de l’extérieur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des résultats.** Aucun backtest ni rapport n’a été lancé ou vérifié.',
          '**Comportement avec un courtier.** Aucune connexion testée, ni par nous ni, d’après le README, par les responsables sur un compte réel.',
          '**Exactitude des données.** Les sources gratuites et leurs limites n’ont pas été contrôlées.',
          '**Modèles locaux.** Nous n’avons pas testé lesquels gèrent bien les appels d’outils.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Daily Stock Analysis](/fr/power-local-llm/daily-stock-analysis-review)',
            'Prix / licence': 'Gratuit, MIT ; modèle à part',
            'Différence principale': 'Rapports boursiers planifiés avec alertes et téléchargements Windows et macOS',
          },
          {
            Application: '[Vibe-Research](/fr/power-local-llm/vibe-research-review)',
            'Prix / licence': 'Gratuit, MIT ; modèle à part',
            'Différence principale': 'Atelier de recherche sur les actions avec interface en chinois',
          },
          {
            Application: '[BankMCP](/fr/power-local-llm/bankmcp-review)',
            'Prix / licence': 'Voir son test',
            'Différence principale': 'Accès aux données bancaires pour outils d’IA, pas de recherche de marché',
          },
        ],
        note: 'Aucun n’est un conseil en investissement ; vérifiez les conditions actuelles de chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Vibe-Trading est-il gratuit ?',
            a: 'Le code est sous licence MIT. Les modèles hébergés et les données payantes sont facturés par leurs fournisseurs.',
          },
          {
            q: 'Peut-il négocier seul avec de l’argent réel ?',
            a: 'Uniquement via un courtier autorisé, dans des limites que vous fixez et pouvez arrêter ; d’après le site, la lecture seule est la règle par défaut. Les responsables jugent la fonction expérimentale.',
          },
          {
            q: 'Détient-il mon argent ?',
            a: 'Non. Le projet indique que les fonds restent chez le courtier.',
          },
          {
            q: 'Fonctionne-t-il entièrement hors ligne ?',
            a: 'Le modèle local raisonne, mais les données de marché sont demandées en ligne sauf si vous fournissez vos fichiers de cours.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vibe-Trading est une boîte à outils de recherche large et activement développée, pour qui sait lire du code et remettre en cause les résultats. Un modèle local est pris en charge. Laissez l’accès au courtier coupé tant que vous ne maîtrisez pas les réglages du mandat et n’acceptez pas son caractère expérimental. Ce n’est pas un conseil en investissement et ce test ne promet aucun résultat.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Vibe-Trading website](https://vibetrading.wiki) — description et limites du produit, lu le 25 décembre 2026.',
          '[README](https://github.com/HKUDS/Vibe-Trading#readme) — fonctions et clause de non-responsabilité, lu le 25 décembre 2026.',
          '[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — fournisseurs, Ollama et réseau par défaut, lu le 25 décembre 2026.',
          '[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — code généré et canaux officiels, lu le 25 décembre 2026.',
          '[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — dates des versions, lues le 25 décembre 2026.',
          '[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — anciennes failles et versions corrigées, lues le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de Daily Stock Analysis](/fr/power-local-llm/daily-stock-analysis-review) — rapports boursiers planifiés sur plusieurs marchés.',
          '[Test de Vibe-Research](/fr/power-local-llm/vibe-research-review) — un atelier local de recherche sur les actions.',
          '[Test de BankMCP](/fr/power-local-llm/bankmcp-review) — accès aux comptes bancaires pour assistants d’IA.',
          '[Annuaire des logiciels pour LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Vibe-Tradingレビュー：証券取引機能は実験段階',
    seoTitle: 'Vibe-Tradingレビュー：証券取引機能は実験段階',
    intro: 'Vibe-TradingはGitHubのHKUDSグループが公開するオープンソースの金融調査エージェントで、独自の[プロジェクトサイト](https://vibetrading.wiki)があります。質問すると市場データを集め、バックテストを行い、レポートを作ります。本稿は2026年12月25日に読んだサイトとリポジトリの文書に基づき、PromptQuorumは導入も検証もしていません。投資助言ではありません。',
    metaDescription: 'Vibe-Tradingは金融の質問からバックテストとレポートを作り、Ollamaに対応します。証券会社経由の実取引は実験段階です。事前の確認点をまとめます。',
    twitterDescription: 'Vibe-Tradingは金融の質問からバックテストとレポートを作り、Ollamaに対応します。証券会社経由の実取引は実験段階です。事前の確認点をまとめます。',
    audience: 'AIエージェントによる金融調査を試したく、何かを接続する前に限界を理解したい技術に明るい読者。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'vibe-trading レビュー',
    targetKeywords: [
      'vibe-trading レビュー',
      'vibe-trading ollama',
      'vibe-trading インストール',
      'vibe-trading docker',
      'hkuds vibe-trading',
      'AI バックテスト ローカル',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Vibe-TradingはMITライセンスの無料の調査エージェントで、言語モデルはOllamaでローカル実行できます。** **許可した証券会社を通じて注文を出す機能もありますが、開発側は実験段階としています。**',
    quickAnswerTop: {
      ja: {
        question: 'Vibe-Tradingはローカルモデルで使えますか。',
        answer: '使えます。導入手順書はOllamaをAPIキー不要のローカル提供元として挙げています。市場データは引き続きオンラインから取得します。',
        bullets: [
          'Python 3.11〜3.14でpip導入できます。',
          'Docker構成では自分のPCでWebアプリが動きます。',
          'ソフトは無料で、ホスト型モデルは別料金です。',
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
        label: 'Vibe-Tradingを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Vibe-Tradingとは',
        anchor: 'what-is-vibe-trading',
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
        label: '情報源',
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
            text: 'Vibe-Tradingは、市場調査、バックテスト、模擬ポートフォリオ向けのAIエージェントで、自分のPCで動かします。',
          },
          {
            type: 'plain-terms',
            text: '金融の質問を入力すると、データを集め、過去の価格で考えを試し、行った内容を記録します。',
          },
        ],
        items: [
          '保守状況：バージョン0.1.21は2026年12月に公開され、コードは2026年12月24日に更新されたため、更新停止の警告は不要です。',
          '価格：MITライセンス。ホスト型モデルや有料データの費用は利用者負担です。',
          '範囲：調査、バックテスト、模擬取引、そして証券会社を許可した場合のみ実注文。',
          '資金：プロジェクトは資金を預からず、取引所も運営しないとしています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '投資助言ではありません。バックテストは過去の結果を示すもので、将来の成果を予測しません。PromptQuorumはソフトを実行しておらず、出力される数値も確認していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vibe-Tradingを導入する前に',
        content: '**調査用ソフトとして扱い、証券会社への接続は別に判断してください。**',
        items: [
          '最初に案内されない点：[READMEの免責事項](https://github.com/HKUDS/Vibe-Trading#readme)によると、証券会社経由の取引機能は実験的で、開発側も実際の口座では検証していません。',
          '既知の制限：ローカルモデルを使ってもオフラインにはなりません。[導入手順書](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md)によると、市場データはYahoo、Tencent、OKXなどから取得し、キーが必要なものもあります。',
          '注意点：バックテストでは生成されたPythonコードが自分のPCで実行される場合があります。[セキュリティ方針](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md)は戦略の確認と、機密ファイルのある環境で未確認コードを動かさないことを求めています。',
          '代替手段：デスクトップアプリで定期レポートを出すなら[Daily Stock Analysis](/ja/power-local-llm/daily-stock-analysis-review)、株式調査の作業台なら[Vibe-Research](/ja/power-local-llm/vibe-research-review)があります。',
          'このページで分かること：ローカル設定、取引機能の限界、過去のセキュリティ修正をまとめています。',
        ],
        note: '2026年12月25日にプロジェクトのページで確認しました。',
      },
      overview: {
        id: 'what-is-vibe-trading',
        title: 'Vibe-Tradingとは',
        content: [
          '**Vibe-Tradingは言語モデルを市場データ、バックテストエンジン、調査スキルにつなぎ、実行ごとに使ったものを記録します。** コマンドライン、Webアプリ、API、MCPサーバーがあります。',
          '投資委員会やリスク審査などの既定チームに調査を任せ、プロジェクトとして保存できます。シャドーアカウント機能は取引記録を読み、ルールに基づく再現と比較します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ターミナル版はpipで導入し、Webアプリはリポジトリから Dockerで構築します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'ターミナル',
            '入手方法': '`pip install vibe-trading-ai`の後に`vibe-trading init`',
          },
          {
            '項目': 'Webアプリ',
            '入手方法': '`git clone`し、`agent/.env`で提供元を設定して`docker compose up --build`',
          },
          {
            '項目': 'ローカルモデル',
            '入手方法': '`LANGCHAIN_PROVIDER=ollama`と`OLLAMA_BASE_URL`',
          },
          {
            '項目': 'パッケージ',
            '入手方法': '[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[vibetrading.wiki](https://vibetrading.wiki)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': 'サイトにプライバシーのページは見当たりません',
          },
        ],
        note: '確認したバージョンは0.1.21です。ターミナル操作が必要です。リポジトリにはデスクトップ版の外枠もありますが、付属の説明で非公式のコミュニティ版とされるため、導入方法には含めていません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**必要な性能は、主に選ぶモデルで決まります。**',
        ],
        columns: [
          '条件',
          '情報源の記載',
        ],
        rows: [
          {
            '条件': 'Python',
            '情報源の記載': '3.11〜3.14',
          },
          {
            '条件': 'Webアプリ',
            '情報源の記載': 'Docker。標準では127.0.0.1の8899番で公開',
          },
          {
            '条件': 'モデル',
            '情報源の記載': 'ホスト型のAPIキー、またはローカルのOllamaサーバー',
          },
          {
            '条件': 'データ',
            '情報源の記載': '一般的な株式と暗号資産は公開ソース。一部は専用の認証情報が必要',
          },
        ],
        note: 'RAMやVRAMの目安は示されていません。設定例はOllama向けに32Bモデルを挙げています。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はプロジェクトの説明に基づく機能で、本稿では検証していません。**',
        ],
        items: [
          '**バックテスト。** 複数国の株式、暗号資産、先物、為替、オプションに対応するエンジン。',
          '**調査チーム。** 委員会、クオンツ、リスク、マクロの視点を持つ複数エージェントの流れ。',
          '**ポートフォリオ表示。** 読み取り専用の保有状況や取込データを目標配分と比較します。',
          '**模擬取引。** 日次の約定と評価額の推移を記録します。',
          '**定期ブリーフ。** 調査を繰り返し実行します。',
          '**MCP。** 同じパッケージがMCPクライアントにツールを提供します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**Ollamaならモデルへの入力は自分のPCに留まりますが、データの問い合わせは市場データの提供元に送られます。** ホスト型の提供元では、入力内容がその事業者に送られます。',
          '導入手順書によると、Dockerは標準で自分のPCにのみ公開します。他の機器から使う場合は強い`API_AUTH_KEY`を求めています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはサイトにプライバシーポリシーを確認できず、通信も調べていません。過去の重大な脆弱性はバージョン0.1.7で修正済みとされています。最新版を使ってください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**エージェント型の調査やバックテストの作りを学びたい学生や開発者。**',
          '**データ源と前提を自分で確認できる人。**',
          '**モデルはローカルにし、市場データは外部から取ることを受け入れる人。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**結果の品質。** バックテストもレポートも実行、検証していません。',
          '**証券会社との挙動。** 当サイトは接続を試しておらず、READMEによれば開発側も実口座では試していません。',
          '**データの正確さ。** 無料ソースとその制限は確認していません。',
          '**ローカルモデルの適性。** どのモデルがツール呼び出しを適切に扱うかは試していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Daily Stock Analysis](/ja/power-local-llm/daily-stock-analysis-review)',
            '価格・ライセンス': '無料・MIT。モデル費用は別',
            '主な違い': '株式の定期レポートと通知。WindowsとmacOSの配布あり',
          },
          {
            'アプリ': '[Vibe-Research](/ja/power-local-llm/vibe-research-review)',
            '価格・ライセンス': '無料・MIT。モデル費用は別',
            '主な違い': '中国語の画面を持つ株式調査ワークベンチ',
          },
          {
            'アプリ': '[BankMCP](/ja/power-local-llm/bankmcp-review)',
            '価格・ライセンス': '各レビュー参照',
            '主な違い': 'AIツール向けの銀行データ接続で、市場調査ではない',
          },
        ],
        note: 'いずれも投資助言ではありません。各プロジェクトの最新の条件を確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '無料で使えますか。',
            a: 'コードはMITライセンスです。ホスト型モデルと有料データは各事業者が請求します。',
          },
          {
            q: '実際の資金で自動売買できますか。',
            a: '許可した証券会社を通じ、自分で設定し停止できる範囲内に限られます。サイトによれば標準は読み取り専用で、開発側は実験段階としています。',
          },
          {
            q: '資金を預かりますか。',
            a: 'いいえ。資金は証券会社に残るとしています。',
          },
          {
            q: '完全にオフラインで使えますか。',
            a: '推論はローカルモデルで行えますが、手元の価格ファイルを用意しない限り市場データはオンラインから取得します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Vibe-Tradingは、コードを読み、出力を疑える人向けの、幅広く活発に開発されている調査ツール群です。ローカルモデルに対応します。権限設定を理解し、実験段階であることを受け入れるまでは、証券会社への接続は無効のままにしてください。投資助言ではなく、本稿は何の成果も約束しません。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Vibe-Trading website](https://vibetrading.wiki) — 製品説明と範囲。2026年12月25日確認。',
          '[README](https://github.com/HKUDS/Vibe-Trading#readme) — 機能と免責事項。2026年12月25日確認。',
          '[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — 提供元、Ollama、通信の初期設定。2026年12月25日確認。',
          '[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — 生成コードと公式窓口。2026年12月25日確認。',
          '[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — 各版の日付。2026年12月25日確認。',
          '[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — 過去の問題と修正版。2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Daily Stock Analysisレビュー](/ja/power-local-llm/daily-stock-analysis-review) — 複数市場の定期株式レポート。',
          '[Vibe-Researchレビュー](/ja/power-local-llm/vibe-research-review) — ローカルで動く株式調査ワークベンチ。',
          '[BankMCPレビュー](/ja/power-local-llm/bankmcp-review) — AIアシスタント向けの銀行口座接続。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。',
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
    title: 'Vibe-Trading em análise: corretora é experimental',
    seoTitle: 'Vibe-Trading em análise: corretora é experimental',
    intro: 'Vibe-Trading é um agente de pesquisa financeira de código aberto do grupo HKUDS no GitHub, com [site próprio do projeto](https://vibetrading.wiki): você faz uma pergunta e ele reúne dados de mercado, roda backtests e escreve um relatório. Esta análise se baseia no site e na documentação do repositório, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou, e nada aqui é recomendação de investimento.',
    metaDescription: 'Vibe-Trading transforma perguntas financeiras em backtests e relatórios, com Ollama. A operação real via corretora é experimental. O que verificar.',
    twitterDescription: 'Vibe-Trading transforma perguntas financeiras em backtests e relatórios, com Ollama. A operação real via corretora é experimental. O que verificar.',
    audience: 'Leitores com base técnica que querem explorar pesquisa financeira com um agente de IA e conhecer os limites antes de conectar algo.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'vibe-trading análise',
    targetKeywords: [
      'vibe-trading análise',
      'vibe-trading ollama',
      'instalar vibe-trading',
      'vibe-trading docker',
      'hkuds vibe-trading',
      'agente de backtest ia local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Vibe-Trading é um agente de pesquisa gratuito, sob licença MIT, cujo modelo de linguagem pode rodar localmente via Ollama.** **Ele também pode enviar ordens por uma corretora que você autorizar, função que os mantenedores chamam de experimental.**',
    quickAnswerTop: {
      pt: {
        question: 'O Vibe-Trading funciona com um modelo local?',
        answer: 'Sim. O guia de instalação lista o Ollama como provedor local sem chave de API; os dados de mercado continuam vindo de fontes online.',
        bullets: [
          'Instala com pip em Python 3.11 a 3.14.',
          'A versão Docker oferece um app web no seu computador.',
          'O software é gratuito; modelos hospedados são cobrados à parte.',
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
        label: 'Antes de instalar o Vibe-Trading',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Vibe-Trading?',
        anchor: 'what-is-vibe-trading',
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
            text: 'Vibe-Trading é um agente de IA para pesquisa de mercado, backtests e carteiras simuladas que você roda no seu computador.',
          },
          {
            type: 'plain-terms',
            text: 'Você digita uma pergunta financeira, e o programa junta dados, testa ideias com preços passados e registra o que fez.',
          },
        ],
        items: [
          'Manutenção: a versão 0.1.21 saiu em dezembro de 2026 e o código mudou em 24 de dezembro de 2026, então não há aviso de projeto parado.',
          'Preço: software sob licença MIT; modelos hospedados e dados pagos são por sua conta.',
          'Escopo: pesquisa, backtests, operação simulada e, só se você autorizar uma corretora, ordens reais.',
          'Dinheiro: o projeto afirma não guardar recursos nem operar bolsa.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não é recomendação de investimento. Backtests descrevem o passado e não preveem resultados futuros. O PromptQuorum não executou o software nem conferiu seus números.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Vibe-Trading',
        content: '**Trate como software de pesquisa e decida separadamente sobre o acesso à corretora.**',
        items: [
          'O que não é dito de início: o [aviso legal do README](https://github.com/HKUDS/Vibe-Trading#readme) diz que a operação via corretora é experimental e não foi verificada pelos mantenedores em uma conta real.',
          'Limite conhecido: um modelo local não deixa a ferramenta offline: os dados de mercado vêm de fontes como Yahoo, Tencent ou OKX, algumas com chave, segundo o [guia de instalação](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).',
          'Cuidado: backtests podem executar código Python gerado no seu computador; a [política de segurança](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) pede para revisar as estratégias e não rodar código não confiável perto de arquivos sensíveis.',
          'Alternativas: [Daily Stock Analysis](/pt/power-local-llm/daily-stock-analysis-review) para relatórios agendados com app de desktop, ou [Vibe-Research](/pt/power-local-llm/vibe-research-review) como bancada de pesquisa de ações.',
          'O que esta página acrescenta: a configuração local, os limites da corretora e correções de segurança anteriores em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026 nas páginas do projeto.',
      },
      overview: {
        id: 'what-is-vibe-trading',
        title: 'O que é o Vibe-Trading?',
        content: [
          '**Vibe-Trading liga um modelo de linguagem a dados de mercado, motores de backtest e habilidades de pesquisa, e registra o que cada execução usou.** Oferece linha de comando, app web, API e servidor MCP.',
          'A pesquisa pode ser feita por equipes predefinidas, como um comitê de investimentos ou uma revisão de risco, e salva em projetos. A função de conta-sombra lê um diário de operações e compara com uma reprodução baseada em regras.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A versão de terminal é instalada com pip; o app web é montado com Docker a partir do repositório.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Terminal',
            'Como obter': '`pip install vibe-trading-ai` e depois `vibe-trading init`',
          },
          {
            'Opção': 'App web',
            'Como obter': '`git clone`, provedor em `agent/.env`, `docker compose up --build`',
          },
          {
            'Opção': 'Modelo local',
            'Como obter': '`LANGCHAIN_PROVIDER=ollama` com `OLLAMA_BASE_URL`',
          },
          {
            'Opção': 'Pacote',
            'Como obter': '[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[vibetrading.wiki](https://vibetrading.wiki)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Nenhuma página de privacidade encontrada no site',
          },
        ],
        note: 'Versão analisada: 0.1.21. É preciso usar o terminal. O repositório traz também um app de desktop que as próprias notas chamam de versão comunitária não oficial; por isso não aparece como opção.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Os requisitos dependem principalmente do modelo escolhido.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Python',
            'O que dizem as fontes': '3.11 a 3.14',
          },
          {
            Item: 'App web',
            'O que dizem as fontes': 'Docker; publicado por padrão em 127.0.0.1, porta 8899',
          },
          {
            Item: 'Modelo',
            'O que dizem as fontes': 'Chave de API de um provedor hospedado ou servidor Ollama local',
          },
          {
            Item: 'Dados',
            'O que dizem as fontes': 'Fontes públicas para ações e cripto comuns; alguns feeds pedem credenciais',
          },
        ],
        note: 'Não há indicação de RAM ou memória de vídeo; o exemplo de configuração cita um modelo 32B para o Ollama.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Estas funções são descritas pelo projeto; nenhuma foi testada aqui.**',
        ],
        items: [
          '**Backtests.** Motores para ações de vários países, cripto, futuros, câmbio e opções.',
          '**Equipes de pesquisa.** Fluxos multiagente para comitê, quantitativo, risco e macro.',
          '**Visões de carteira.** Posições da corretora somente leitura ou importadas, comparadas a pesos-alvo.',
          '**Operação simulada.** Ordens fictícias com execuções diárias e acompanhamento de valor.',
          '**Resumos agendados.** Pesquisas recorrentes.',
          '**MCP.** O mesmo pacote oferece suas ferramentas a clientes MCP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Com o Ollama, os prompts ao modelo ficam no seu computador; consultas de dados ainda vão às fontes de mercado.** Com um provedor hospedado, prompts e conteúdo vão para essa empresa.',
          'O guia de instalação diz que o Docker publica o serviço apenas no seu computador por padrão. Para abrir a outros aparelhos, pede uma `API_AUTH_KEY` forte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não encontrou política de privacidade no site nem inspecionou o tráfego. Avisos críticos antigos constam como corrigidos na versão 0.1.7; use uma versão atual.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Estudantes e desenvolvedores** que querem entender pesquisa com agentes e backtests.',
          '**Pesquisadores independentes** capazes de conferir fontes e premissas.',
          '**Quem quer o modelo local** e aceita que os dados de mercado venham de fora.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade dos resultados.** Nenhum backtest ou relatório foi executado ou verificado.',
          '**Comportamento na corretora.** Não testamos conexão, e segundo o README os mantenedores também não em conta real.',
          '**Precisão dos dados.** As fontes gratuitas e seus limites não foram conferidos.',
          '**Modelos locais.** Não testamos quais lidam bem com chamadas de ferramentas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Daily Stock Analysis](/pt/power-local-llm/daily-stock-analysis-review)',
            'Preço / licença': 'Gratuito, MIT; modelo à parte',
            'Principal diferença': 'Relatórios de ações agendados com alertas e downloads para Windows e macOS',
          },
          {
            App: '[Vibe-Research](/pt/power-local-llm/vibe-research-review)',
            'Preço / licença': 'Gratuito, MIT; modelo à parte',
            'Principal diferença': 'Bancada de pesquisa de ações com interface em chinês',
          },
          {
            App: '[BankMCP](/pt/power-local-llm/bankmcp-review)',
            'Preço / licença': 'Veja a análise',
            'Principal diferença': 'Acesso a dados bancários para ferramentas de IA, não pesquisa de mercado',
          },
        ],
        note: 'Nenhum deles é recomendação de investimento; confira os termos atuais de cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Vibe-Trading é gratuito?',
            a: 'O código é MIT. Modelos hospedados e dados pagos são cobrados pelos provedores.',
          },
          {
            q: 'Pode operar sozinho com dinheiro real?',
            a: 'Só por uma corretora autorizada, dentro de limites que você define e pode interromper; segundo o site, o padrão é somente leitura. Os mantenedores chamam de experimental.',
          },
          {
            q: 'Ele guarda meu dinheiro?',
            a: 'Não. O projeto afirma que os recursos ficam na corretora.',
          },
          {
            q: 'Roda totalmente offline?',
            a: 'O modelo local faz o raciocínio, mas os dados de mercado são buscados online, a menos que você forneça arquivos de preços.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Vibe-Trading é um conjunto de pesquisa amplo e em desenvolvimento ativo para quem sabe ler código e questionar resultados. Há suporte a modelo local. Mantenha o acesso à corretora desligado enquanto não entender as configurações do mandato e aceitar o caráter experimental. Não é recomendação de investimento, e esta análise não promete resultado algum.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Vibe-Trading website](https://vibetrading.wiki) — descrição e limites do produto, lido em 25 de dezembro de 2026.',
          '[README](https://github.com/HKUDS/Vibe-Trading#readme) — recursos e aviso legal, lido em 25 de dezembro de 2026.',
          '[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — provedores, Ollama e rede padrão, lido em 25 de dezembro de 2026.',
          '[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — código gerado e canais oficiais, lido em 25 de dezembro de 2026.',
          '[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — datas das versões, lidas em 25 de dezembro de 2026.',
          '[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — problemas antigos e versões corrigidas, lidos em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Daily Stock Analysis](/pt/power-local-llm/daily-stock-analysis-review) — relatórios agendados de vários mercados.',
          '[Análise do Vibe-Research](/pt/power-local-llm/vibe-research-review) — uma bancada local de pesquisa de ações.',
          '[Análise do BankMCP](/pt/power-local-llm/bankmcp-review) — acesso a contas bancárias para assistentes de IA.',
          '[Diretório de software para LLMs locais](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'مراجعة Vibe-Trading: التداول عبر الوسيط ما زال تجريبيًا',
    seoTitle: 'مراجعة Vibe-Trading: التداول عبر الوسيط ما زال تجريبيًا',
    intro: 'Vibe-Trading وكيل أبحاث مالية مفتوح المصدر من مجموعة HKUDS على GitHub وله [موقع خاص بالمشروع](https://vibetrading.wiki): تطرح سؤالًا فيجمع بيانات السوق ويجري اختبارات رجعية ويكتب تقريرًا. تستند المراجعة إلى الموقع وتوثيق المستودع كما قرأناهما في 25 ديسمبر 2026، ولم يثبّته PromptQuorum ولم يختبره، ولا شيء هنا يعدّ نصيحة استثمارية.',
    metaDescription: 'يحوّل Vibe-Trading الأسئلة المالية إلى اختبارات رجعية وتقارير ويدعم Ollama. التداول الفعلي عبر الوسيط تجريبي. إليك ما يجب التحقق منه.',
    twitterDescription: 'يحوّل Vibe-Trading الأسئلة المالية إلى اختبارات رجعية وتقارير ويدعم Ollama. التداول الفعلي عبر الوسيط تجريبي. إليك ما يجب التحقق منه.',
    audience: 'قرّاء لديهم خبرة تقنية يريدون استكشاف البحث المالي بوكيل ذكاء اصطناعي وفهم حدوده قبل ربط أي شيء.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة vibe-trading',
    targetKeywords: [
      'مراجعة vibe-trading',
      'vibe-trading ollama',
      'تثبيت vibe-trading',
      'vibe-trading docker',
      'hkuds vibe-trading',
      'وكيل اختبار رجعي محلي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Vibe-Trading وكيل أبحاث مجاني برخصة MIT يمكن تشغيل نموذجه اللغوي محليًا عبر Ollama.** **ويمكنه أيضًا إرسال أوامر عبر وسيط تأذن له، وهي وظيفة يصفها القائمون عليه بأنها تجريبية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Vibe-Trading بنموذج محلي؟',
        answer: 'نعم. يذكر دليل التثبيت Ollama مزوّدًا محليًا دون مفتاح API، وتظل بيانات السوق تُجلب من مصادر على الإنترنت.',
        bullets: [
          'يُثبّت عبر pip مع Python من 3.11 إلى 3.14.',
          'إعداد Docker يقدّم تطبيق ويب على جهازك.',
          'البرنامج مجاني، والنماذج المستضافة تُحاسب منفصلة.',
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
        label: 'قبل تثبيت Vibe-Trading',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Vibe-Trading؟',
        anchor: 'what-is-vibe-trading',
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
            text: 'Vibe-Trading وكيل ذكاء اصطناعي لأبحاث السوق والاختبار الرجعي والمحافظ التجريبية تشغّله على جهازك.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب سؤالًا ماليًا فيجمع البرنامج البيانات ويختبر الأفكار على أسعار سابقة ويسجّل ما فعله.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.1.21 في ديسمبر 2026 وتغيّرت الشيفرة في 24 ديسمبر 2026، فلا حاجة لتحذير التوقف.',
          'السعر: برنامج برخصة MIT، وتتحمل تكلفة النماذج المستضافة والبيانات المدفوعة.',
          'النطاق: بحث واختبار رجعي وتداول تجريبي، وأوامر حقيقية فقط إن أذنت لوسيط.',
          'الأموال: يذكر المشروع أنه لا يحتفظ بأموال ولا يدير سوقًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه ليست نصيحة استثمارية. الاختبارات الرجعية تصف الماضي ولا تتنبأ بالنتائج المقبلة. لم يشغّل PromptQuorum البرنامج ولم يتحقق من أرقامه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Vibe-Trading',
        content: '**تعامل معه كبرنامج أبحاث، وقرّر بشأن صلاحية الوسيط على حدة.**',
        items: [
          'ما لا يُذكر أولًا: يذكر [إخلاء المسؤولية في README](https://github.com/HKUDS/Vibe-Trading#readme) أن التداول عبر الوسيط تجريبي ولم يتحقق منه القائمون على المشروع على حساب حقيقي.',
          'قيد معروف: النموذج المحلي لا يجعل الأداة دون اتصال: تأتي بيانات السوق من مصادر مثل Yahoo وTencent وOKX، وبعضها يحتاج مفتاحًا، وفق [دليل التثبيت](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).',
          'تنبيه: قد تنفّذ الاختبارات الرجعية شيفرة Python مولّدة على جهازك، وتطلب [سياسة الأمان](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) مراجعة الاستراتيجيات وعدم تشغيل غير الموثوق منها قرب ملفات حساسة.',
          'البدائل: [Daily Stock Analysis](/ar/power-local-llm/daily-stock-analysis-review) لتقارير مجدولة بتطبيق سطح مكتب، أو [Vibe-Research](/ar/power-local-llm/vibe-research-review) منصةً لأبحاث الأسهم.',
          'ما تضيفه هذه الصفحة: الإعداد المحلي وحدود الوسيط وإصلاحات الأمان السابقة في مكان واحد.',
        ],
        note: 'قُرئ من صفحات المشروع في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-vibe-trading',
        title: 'ما هو Vibe-Trading؟',
        content: [
          '**يربط Vibe-Trading نموذجًا لغويًا ببيانات السوق ومحركات الاختبار الرجعي ومهارات البحث، ويسجّل ما استخدمه كل تشغيل.** ويقدّم سطر أوامر وتطبيق ويب وواجهة برمجية وخادم MCP.',
          'يمكن إسناد البحث إلى فرق جاهزة مثل لجنة استثمار أو مراجعة مخاطر وحفظه في مشاريع. ووظيفة الحساب الظلي تقرأ سجل صفقاتك وتقارنه بإعادة محاكاة قائمة على قواعد.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تُثبّت نسخة الطرفية عبر pip، ويُبنى تطبيق الويب بـ Docker من المستودع.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الطرفية',
            'طريقة الحصول': '`pip install vibe-trading-ai` ثم `vibe-trading init`',
          },
          {
            'الخيار': 'تطبيق الويب',
            'طريقة الحصول': '`git clone` ثم ضبط المزوّد في `agent/.env` و`docker compose up --build`',
          },
          {
            'الخيار': 'نموذج محلي',
            'طريقة الحصول': '`LANGCHAIN_PROVIDER=ollama` مع `OLLAMA_BASE_URL`',
          },
          {
            'الخيار': 'الحزمة',
            'طريقة الحصول': '[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[vibetrading.wiki](https://vibetrading.wiki)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': 'لم نجد صفحة خصوصية في الموقع',
          },
        ],
        note: 'الإصدار المراجَع: 0.1.21. يلزم استخدام الطرفية. يضم المستودع أيضًا تطبيق سطح مكتب تصفه ملاحظاته بأنه نسخة مجتمعية غير رسمية، لذا لا نعرضه خيارًا للتثبيت.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**المتطلبات تتوقف أساسًا على النموذج الذي تختاره.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Python',
            'ما تقوله المصادر': 'من 3.11 إلى 3.14',
          },
          {
            'البند': 'تطبيق الويب',
            'ما تقوله المصادر': 'Docker، ويُنشر افتراضيًا على 127.0.0.1 بالمنفذ 8899',
          },
          {
            'البند': 'النموذج',
            'ما تقوله المصادر': 'مفتاح API لمزوّد مستضاف أو خادم Ollama محلي',
          },
          {
            'البند': 'البيانات',
            'ما تقوله المصادر': 'مصادر عامة للأسهم والعملات المشفرة الشائعة، وبعضها يحتاج بيانات دخول',
          },
        ],
        note: 'لا يُذكر رقم للذاكرة أو ذاكرة الرسوميات، ويسمّي مثال الإعداد نموذج 32B لـ Ollama.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**هذه الوظائف كما يصفها المشروع، ولم يُختبر أيٌّ منها هنا.**',
        ],
        items: [
          '**الاختبار الرجعي.** محركات لأسهم عدة دول والعملات المشفرة والعقود الآجلة والعملات والخيارات.',
          '**فرق البحث.** مسارات متعددة الوكلاء للجنة والتحليل الكمي والمخاطر والاقتصاد الكلي.',
          '**عرض المحفظة.** حيازات الوسيط للقراءة فقط أو المستوردة مقارنة بأوزان مستهدفة.',
          '**التداول التجريبي.** أوامر محاكاة بتنفيذ يومي ومتابعة للقيمة.',
          '**موجزات مجدولة.** تشغيلات بحث متكررة.',
          '**MCP.** تقدّم الحزمة نفسها أدواتها لعملاء MCP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**مع Ollama تبقى تعليمات النموذج على جهازك، لكن طلبات البيانات تذهب إلى مصادر السوق.** ومع مزوّد مستضاف تذهب التعليمات ومحتواها إلى تلك الشركة.',
          'يذكر دليل التثبيت أن Docker ينشر الخدمة على جهازك فقط افتراضيًا، ويطلب `API_AUTH_KEY` قويًا لفتحها لأجهزة أخرى.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يجد PromptQuorum سياسة خصوصية في الموقع ولم يفحص حركة الشبكة. وتشير التنبيهات الأمنية الحرجة السابقة إلى إصلاحها في الإصدار 0.1.7، فاستخدم إصدارًا حديثًا.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الطلاب والمطورون** الراغبون في فهم بناء البحث بالوكلاء والاختبار الرجعي.',
          '**الباحثون المستقلون** القادرون على فحص المصادر والافتراضات.',
          '**من يريد النموذج محليًا** ويقبل أن تأتي بيانات السوق من الخارج.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة النتائج.** لم نشغّل أو نتحقق من أي اختبار رجعي أو تقرير.',
          '**سلوك الوسيط.** لم نختبر أي اتصال، ووفق README لم يختبره القائمون على حساب حقيقي.',
          '**دقة البيانات.** لم نفحص المصادر المجانية وحدودها.',
          '**ملاءمة النماذج المحلية.** لم نختبر أيها يتعامل جيدًا مع استدعاء الأدوات.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'السعر / الترخيص',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Daily Stock Analysis](/ar/power-local-llm/daily-stock-analysis-review)',
            'السعر / الترخيص': 'مجاني برخصة MIT، وتكلفة النموذج منفصلة',
            'الفرق الأساسي': 'تقارير أسهم مجدولة وتنبيهات وتنزيلات لـ Windows وmacOS',
          },
          {
            'التطبيق': '[Vibe-Research](/ar/power-local-llm/vibe-research-review)',
            'السعر / الترخيص': 'مجاني برخصة MIT، وتكلفة النموذج منفصلة',
            'الفرق الأساسي': 'منصة أبحاث أسهم بواجهة صينية',
          },
          {
            'التطبيق': '[BankMCP](/ar/power-local-llm/bankmcp-review)',
            'السعر / الترخيص': 'راجع مراجعته',
            'الفرق الأساسي': 'وصول أدوات الذكاء الاصطناعي إلى البيانات المصرفية لا أبحاث سوق',
          },
        ],
        note: 'لا يعدّ أي منها نصيحة استثمارية، فراجع الشروط الحالية لكل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Vibe-Trading مجاني؟',
            a: 'الشيفرة برخصة MIT، ويحاسبك مزوّدو النماذج المستضافة والبيانات المدفوعة على خدماتهم.',
          },
          {
            q: 'هل يتداول تلقائيًا بأموال حقيقية؟',
            a: 'فقط عبر وسيط تأذن له وضمن حدود تضعها ويمكنك إيقافها، والقراءة فقط هي الافتراضية وفق الموقع. ويصفه القائمون عليه بأنه تجريبي.',
          },
          {
            q: 'هل يحتفظ بأموالي؟',
            a: 'لا. يذكر المشروع أن الأموال تبقى لدى الوسيط.',
          },
          {
            q: 'هل يعمل دون اتصال تمامًا؟',
            a: 'يتولى النموذج المحلي الاستدلال، لكن بيانات السوق تُطلب من الإنترنت ما لم تزوّده بملفات أسعار محلية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Vibe-Trading مجموعة أبحاث واسعة ونشطة التطوير لمن يقرأ الشيفرة ويشكّك في المخرجات، ويدعم النموذج المحلي. أبقِ صلاحية الوسيط معطّلة ما لم تفهم إعدادات التفويض وتقبل الطابع التجريبي. هذه ليست نصيحة استثمارية، ولا تعد هذه المراجعة بأي نتيجة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Vibe-Trading website](https://vibetrading.wiki) — وصف المنتج وحدوده، قُرئ في 25 ديسمبر 2026.',
          '[README](https://github.com/HKUDS/Vibe-Trading#readme) — الوظائف وإخلاء المسؤولية، قُرئ في 25 ديسمبر 2026.',
          '[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — المزوّدون وOllama وإعدادات الشبكة، قُرئ في 25 ديسمبر 2026.',
          '[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — الشيفرة المولّدة والقنوات الرسمية، قُرئ في 25 ديسمبر 2026.',
          '[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — تواريخ الإصدارات، قُرئت في 25 ديسمبر 2026.',
          '[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — المشكلات السابقة والإصدارات المصلَحة، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Daily Stock Analysis](/ar/power-local-llm/daily-stock-analysis-review) — تقارير أسهم مجدولة لعدة أسواق.',
          '[مراجعة Vibe-Research](/ar/power-local-llm/vibe-research-review) — منصة محلية لأبحاث الأسهم.',
          '[مراجعة BankMCP](/ar/power-local-llm/bankmcp-review) — وصول المساعدين إلى الحسابات المصرفية.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Vibe-Trading 评测：券商交易仍属实验功能',
    seoTitle: 'Vibe-Trading 评测：券商交易仍属实验功能',
    intro: 'Vibe-Trading 是 GitHub 上 HKUDS 团队的开源金融研究智能体，设有[项目官网](https://vibetrading.wiki)：你提出问题，它收集市场数据、运行回测并撰写报告。本文依据 2026年12月25日阅读的官网和仓库文档撰写，PromptQuorum 未安装也未测试，文中内容不构成投资建议。',
    metaDescription: 'Vibe-Trading 把金融问题变成回测和报告，支持 Ollama。通过券商的实盘交易功能仍属实验性质。本文整理安装和接入券商账户之前应当核实的事项。',
    twitterDescription: 'Vibe-Trading 把金融问题变成回测和报告，支持 Ollama。通过券商的实盘交易功能仍属实验性质。本文整理安装和接入券商账户之前应当核实的事项。',
    audience: '有一定技术基础、想用 AI 智能体探索金融研究，并希望在接入任何账户前了解其局限的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'vibe-trading 评测',
    targetKeywords: [
      'vibe-trading 评测',
      'vibe-trading ollama',
      'vibe-trading 安装',
      'vibe-trading docker',
      'hkuds vibe-trading',
      '本地 ai 回测智能体',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Vibe-Trading 是 MIT 许可证的免费研究智能体，语言模型可通过 Ollama 在本地运行。** **它也能经你授权的券商下单，项目方称该功能为实验性质。**',
    quickAnswerTop: {
      zh: {
        question: 'Vibe-Trading 能用本地模型吗？',
        answer: '可以。安装指南把 Ollama 列为无需 API 密钥的本地提供方；市场数据仍从在线来源获取。',
        bullets: [
          '在 Python 3.11 至 3.14 上用 pip 安装。',
          'Docker 方式在本机提供网页应用。',
          '软件免费，托管模型另行计费。',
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
        label: '安装 Vibe-Trading 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Vibe-Trading 是什么？',
        anchor: 'what-is-vibe-trading',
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
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Vibe-Trading 是在自己电脑上运行的 AI 智能体，用于市场研究、回测和模拟组合。',
          },
          {
            type: 'plain-terms',
            text: '输入一个金融问题，程序收集数据、用历史价格检验想法，并记录它做了什么。',
          },
        ],
        items: [
          '维护情况：0.1.21 版于 2026年12月发布，代码在 2026年12月24日有更新，无需停更警告。',
          '价格：MIT 许可证软件；托管模型和付费数据费用自理。',
          '范围：研究、回测、模拟交易；只有授权券商后才有实盘订单。',
          '资金：项目声明不持有资金，也不运营交易场所。',
        ],
        callouts: [
          {
            type: 'note',
            text: '不构成投资建议。回测反映的是过去，不能预测未来结果。PromptQuorum 没有运行该软件，也未核实它输出的任何数字。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Vibe-Trading 之前',
        content: '**请把它当作研究软件，是否接入券商另行决定。**',
        items: [
          '官方首屏没说的：[README 免责声明](https://github.com/HKUDS/Vibe-Trading#readme)称券商交易功能为实验性质，项目方未在真实券商账户上验证。',
          '已知限制：使用本地模型并不等于离线：据[安装指南](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md)，市场数据来自 Yahoo、腾讯、OKX 等来源，部分需要密钥。',
          '需要注意：回测可能在你的电脑上执行生成的 Python 代码；[安全政策](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md)要求检查策略，不要在有敏感文件的环境中运行不可信代码。',
          '替代方案：需要带桌面应用的定时报告可看 [Daily Stock Analysis](/zh/power-local-llm/daily-stock-analysis-review)，需要股票研究工作台可看 [Vibe-Research](/zh/power-local-llm/vibe-research-review)。',
          '本页补充：把本地配置、券商功能的限制和过往安全修复放在一起。',
        ],
        note: '2026年12月25日阅读自项目页面。',
      },
      overview: {
        id: 'what-is-vibe-trading',
        title: 'Vibe-Trading 是什么？',
        content: [
          '**Vibe-Trading 把语言模型接到市场数据、回测引擎和研究技能上，并记录每次运行用了什么。** 提供命令行、网页应用、API 和 MCP 服务器。',
          '可让投资委员会、风险审查等预设团队做研究并保存为项目。影子账户功能读取交易记录，与按规则重演的结果做对比。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**终端版用 pip 安装，网页应用从仓库用 Docker 构建。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '终端',
            '获取方式': '`pip install vibe-trading-ai`，然后 `vibe-trading init`',
          },
          {
            '项目': '网页应用',
            '获取方式': '`git clone`，在 `agent/.env` 设置提供方，运行 `docker compose up --build`',
          },
          {
            '项目': '本地模型',
            '获取方式': '`LANGCHAIN_PROVIDER=ollama` 和 `OLLAMA_BASE_URL`',
          },
          {
            '项目': '软件包',
            '获取方式': '[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)',
          },
          {
            '项目': '官网',
            '获取方式': '[vibetrading.wiki](https://vibetrading.wiki)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '官网未找到隐私政策页面',
          },
        ],
        note: '本文查看的版本为 0.1.21。需要使用终端。仓库中还有桌面外壳，其说明称之为非官方社区版本，因此这里不把它列为安装方式。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**硬件要求主要取决于所选模型。**',
        ],
        columns: [
          '条件',
          '来源说明',
        ],
        rows: [
          {
            '条件': 'Python',
            '来源说明': '3.11 至 3.14',
          },
          {
            '条件': '网页应用',
            '来源说明': 'Docker；默认发布在 127.0.0.1 的 8899 端口',
          },
          {
            '条件': '模型',
            '来源说明': '托管服务的 API 密钥，或本地 Ollama 服务器',
          },
          {
            '条件': '数据',
            '来源说明': '常见股票和加密资产使用公开来源，部分数据源需要单独凭据',
          },
        ],
        note: '未给出内存或显存数字；示例配置为 Ollama 列出一个 32B 模型。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下功能来自项目说明，本文未做测试。**',
        ],
        items: [
          '**回测。** 覆盖多国股票、加密资产、期货、外汇和期权的引擎。',
          '**研究团队。** 委员会、量化、风险、宏观等预设多智能体流程。',
          '**组合视图。** 只读的券商持仓或导入数据，与目标权重对比。',
          '**模拟交易。** 模拟订单，按日成交并跟踪净值。',
          '**定时简报。** 周期性研究任务。',
          '**MCP。** 同一软件包可向 MCP 客户端提供工具。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**使用 Ollama 时模型提示词留在本机，但数据请求仍会发往市场数据来源。** 使用托管提供方时，提示词及其内容会发给该公司。',
          '安装指南称 Docker 默认只在本机发布服务；若要让其他设备访问，需要设置强度足够的 `API_AUTH_KEY`。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 在官网未找到隐私政策，也未检查网络流量。过往的严重安全公告标明在 0.1.7 版修复，请使用新版本。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想了解智能体研究和回测如何构建的学生与开发者。**',
          '**能自行核对数据来源和假设的研究者。**',
          '**希望模型本地运行、并接受市场数据来自外部的用户。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**结果质量。** 没有运行或核实任何回测和报告。',
          '**券商端行为。** 我们未测试连接；据 README，项目方也未在真实账户上验证。',
          '**数据准确性。** 未检查免费数据源及其限制。',
          '**本地模型适用性。** 未测试哪些模型能稳定完成工具调用。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '应用',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Daily Stock Analysis](/zh/power-local-llm/daily-stock-analysis-review)',
            '价格 / 许可证': '免费，MIT；模型费用另计',
            '主要区别': '定时股票报告与推送，提供 Windows 和 macOS 下载',
          },
          {
            '应用': '[Vibe-Research](/zh/power-local-llm/vibe-research-review)',
            '价格 / 许可证': '免费，MIT；模型费用另计',
            '主要区别': '中文界面的股票研究工作台',
          },
          {
            '应用': '[BankMCP](/zh/power-local-llm/bankmcp-review)',
            '价格 / 许可证': '见对应评测',
            '主要区别': '让 AI 工具读取银行数据，并非市场研究',
          },
        ],
        note: '以上均不构成投资建议，请查看各项目的现行条款。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Vibe-Trading 免费吗？',
            a: '代码为 MIT 许可证。托管模型和付费数据由各提供方收费。',
          },
          {
            q: '能用真实资金自动交易吗？',
            a: '仅限通过你授权的券商，并在你设定且可随时中止的范围内；据官网默认只读。项目方称其为实验功能。',
          },
          {
            q: '它会保管我的资金吗？',
            a: '不会。项目称资金留在券商处。',
          },
          {
            q: '能完全离线吗？',
            a: '推理可由本地模型完成，但除非提供本地行情文件，市场数据需在线获取。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Vibe-Trading 是覆盖面广、开发活跃的研究工具集，适合能读代码、会质疑输出的人，并支持本地模型。在弄清授权设置、接受其实验性质之前，请不要开启券商接入。本文不构成投资建议，也不对任何结果作承诺。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Vibe-Trading website](https://vibetrading.wiki) — 产品介绍与边界，2026年12月25日阅读。',
          '[README](https://github.com/HKUDS/Vibe-Trading#readme) — 功能与免责声明，2026年12月25日阅读。',
          '[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — 提供方、Ollama 与网络默认值，2026年12月25日阅读。',
          '[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — 生成代码与官方渠道，2026年12月25日阅读。',
          '[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — 各版本日期，2026年12月25日阅读。',
          '[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — 过往问题与修复版本，2026年12月25日阅读。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Daily Stock Analysis 评测](/zh/power-local-llm/daily-stock-analysis-review) — 多市场定时股票报告。',
          '[Vibe-Research 评测](/zh/power-local-llm/vibe-research-review) — 本地股票研究工作台。',
          '[BankMCP 评测](/zh/power-local-llm/bankmcp-review) — 供 AI 助手访问银行账户。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'Vibe-Trading 리뷰: 증권사 연동 거래는 실험 단계',
    seoTitle: 'Vibe-Trading 리뷰: 증권사 연동 거래는 실험 단계',
    intro: 'Vibe-Trading은 GitHub의 HKUDS 그룹이 공개한 오픈소스 금융 리서치 에이전트로 자체 [프로젝트 웹사이트](https://vibetrading.wiki)가 있습니다. 질문하면 시장 데이터를 모으고 백테스트를 돌려 보고서를 씁니다. 이 리뷰는 2026년 12월 25일에 읽은 사이트와 저장소 문서를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았고, 투자 자문이 아닙니다.',
    metaDescription: 'Vibe-Trading은 금융 질문을 백테스트와 보고서로 만들며 Ollama를 지원합니다. 증권사 실거래 기능은 실험 단계입니다. 먼저 확인할 점을 정리합니다.',
    twitterDescription: 'Vibe-Trading은 금융 질문을 백테스트와 보고서로 만들며 Ollama를 지원합니다. 증권사 실거래 기능은 실험 단계입니다. 먼저 확인할 점을 정리합니다.',
    audience: 'AI 에이전트로 금융 리서치를 살펴보려 하며 무엇이든 연결하기 전에 한계를 알고 싶은, 기술에 익숙한 독자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'vibe-trading 리뷰',
    targetKeywords: [
      'vibe-trading 리뷰',
      'vibe-trading ollama',
      'vibe-trading 설치',
      'vibe-trading docker',
      'hkuds vibe-trading',
      '로컬 AI 백테스트 에이전트',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Vibe-Trading은 MIT 라이선스의 무료 리서치 에이전트로 언어 모델을 Ollama로 로컬에서 실행할 수 있습니다.** **승인한 증권사를 통해 주문을 내는 기능도 있으나 관리자들은 실험 단계라고 밝힙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Vibe-Trading은 로컬 모델로 동작합니까?',
        answer: '그렇습니다. 설치 안내서는 Ollama를 API 키가 필요 없는 로컬 제공자로 안내합니다. 시장 데이터는 계속 온라인에서 가져옵니다.',
        bullets: [
          'Python 3.11~3.14에서 pip로 설치합니다.',
          'Docker 구성은 내 컴퓨터에서 웹 앱을 제공합니다.',
          '소프트웨어는 무료이며 호스팅 모델은 별도 과금입니다.',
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
        label: 'Vibe-Trading 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'Vibe-Trading란 무엇입니까',
        anchor: 'what-is-vibe-trading',
      },
      {
        label: '설치 경로',
        anchor: 'get-it',
      },
      {
        label: '요구 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인한 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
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
            text: 'Vibe-Trading은 시장 조사, 백테스트, 모의 포트폴리오를 위한 AI 에이전트로 내 컴퓨터에서 실행합니다.',
          },
          {
            type: 'plain-terms',
            text: '금융 질문을 입력하면 데이터를 모으고 과거 가격으로 아이디어를 검증한 뒤 수행 내용을 기록합니다.',
          },
        ],
        items: [
          '유지 관리: 0.1.21 버전이 2026년 12월에 나왔고 코드가 2026년 12월 24일에 바뀌어 방치 경고 대상이 아닙니다.',
          '가격: MIT 라이선스이며 호스팅 모델과 유료 데이터 비용은 직접 냅니다.',
          '범위: 리서치, 백테스트, 모의 거래, 그리고 증권사를 승인한 경우에만 실제 주문.',
          '자금: 프로젝트는 자금을 보관하지 않고 거래소도 운영하지 않는다고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '투자 자문이 아닙니다. 백테스트는 과거를 보여 줄 뿐 미래 결과를 예측하지 않습니다. PromptQuorum은 소프트웨어를 실행하지 않았고 출력 수치를 확인하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vibe-Trading 설치 전에 확인할 것',
        content: '**리서치 소프트웨어로 다루고 증권사 접근 권한은 따로 결정하십시오.**',
        items: [
          '처음에 드러나지 않는 점: [README 면책 조항](https://github.com/HKUDS/Vibe-Trading#readme)은 증권사 거래 기능이 실험적이며 관리자들이 실제 계좌에서 검증하지 않았다고 밝힙니다.',
          '알려진 한계: 로컬 모델을 써도 오프라인 도구가 되지는 않습니다. [설치 안내서](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md)에 따르면 시장 데이터는 Yahoo, Tencent, OKX 등에서 오며 일부는 키가 필요합니다.',
          '주의할 점: 백테스트는 생성된 Python 코드를 내 컴퓨터에서 실행할 수 있습니다. [보안 정책](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md)은 전략을 검토하고 민감한 파일 옆에서 신뢰할 수 없는 코드를 돌리지 말라고 합니다.',
          '대안: 데스크톱 앱으로 정기 보고서를 받으려면 [Daily Stock Analysis](/ko/power-local-llm/daily-stock-analysis-review), 주식 리서치 작업대라면 [Vibe-Research](/ko/power-local-llm/vibe-research-review)가 있습니다.',
          '이 페이지에서 더한 것: 로컬 설정, 증권사 기능의 한계, 과거 보안 수정 내역을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 프로젝트 페이지에서 확인했습니다.',
      },
      overview: {
        id: 'what-is-vibe-trading',
        title: 'Vibe-Trading란 무엇입니까',
        content: [
          '**Vibe-Trading은 언어 모델을 시장 데이터, 백테스트 엔진, 리서치 스킬에 연결하고 실행마다 사용한 내용을 기록합니다.** 명령줄, 웹 앱, API, MCP 서버를 제공합니다.',
          '투자위원회나 위험 점검 같은 사전 구성 팀에 조사를 맡기고 프로젝트로 저장할 수 있습니다. 섀도 계좌 기능은 거래 일지를 읽어 규칙 기반 재현 결과와 비교합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 경로',
        content: [
          '**터미널 버전은 pip로 설치하고 웹 앱은 저장소에서 Docker로 빌드합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '터미널',
            '받는 방법': '`pip install vibe-trading-ai` 후 `vibe-trading init`',
          },
          {
            '항목': '웹 앱',
            '받는 방법': '`git clone` 후 `agent/.env`에 제공자 설정, `docker compose up --build`',
          },
          {
            '항목': '로컬 모델',
            '받는 방법': '`LANGCHAIN_PROVIDER=ollama`와 `OLLAMA_BASE_URL`',
          },
          {
            '항목': '패키지',
            '받는 방법': '[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[vibetrading.wiki](https://vibetrading.wiki)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '웹사이트에서 처리방침 페이지를 찾지 못했습니다',
          },
        ],
        note: '확인한 버전은 0.1.21입니다. 터미널이 필요합니다. 저장소에는 데스크톱 셸도 있으나 자체 설명에서 비공식 커뮤니티 빌드라고 하므로 설치 방법으로 소개하지 않습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: [
          '**요구 사양은 주로 선택한 모델에 달려 있습니다.**',
        ],
        columns: [
          '조건',
          '출처의 설명',
        ],
        rows: [
          {
            '조건': 'Python',
            '출처의 설명': '3.11~3.14',
          },
          {
            '조건': '웹 앱',
            '출처의 설명': 'Docker, 기본적으로 127.0.0.1의 8899 포트',
          },
          {
            '조건': '모델',
            '출처의 설명': '호스팅 제공자의 API 키 또는 로컬 Ollama 서버',
          },
          {
            '조건': '데이터',
            '출처의 설명': '일반 주식과 암호자산은 공개 출처, 일부 피드는 자체 인증 정보 필요',
          },
        ],
        note: 'RAM이나 VRAM 수치는 없으며 예시 설정은 Ollama용으로 32B 모델을 듭니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인한 기능',
        content: [
          '**아래 기능은 프로젝트의 설명이며 여기서 시험하지 않았습니다.**',
        ],
        items: [
          '**백테스트.** 여러 나라 주식, 암호자산, 선물, 외환, 옵션용 엔진.',
          '**리서치 팀.** 위원회, 퀀트, 위험, 거시 관점의 다중 에이전트 흐름.',
          '**포트폴리오 보기.** 읽기 전용 증권사 보유 종목이나 가져온 데이터를 목표 비중과 비교합니다.',
          '**모의 거래.** 일별 체결과 평가액을 추적하는 가상 주문.',
          '**정기 브리핑.** 반복 리서치 실행.',
          '**MCP.** 같은 패키지가 MCP 클라이언트에 도구를 제공합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**Ollama를 쓰면 모델 프롬프트는 내 컴퓨터에 남지만 데이터 요청은 시장 데이터 출처로 전송됩니다.** 호스팅 제공자를 쓰면 프롬프트와 그 내용이 해당 회사로 갑니다.',
          '설치 안내서에 따르면 Docker는 기본적으로 내 컴퓨터에만 서비스를 공개합니다. 다른 기기에서 쓰려면 강력한 `API_AUTH_KEY`를 요구합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 웹사이트에서 개인정보 처리방침을 찾지 못했고 트래픽을 조사하지 않았습니다. 과거의 심각한 보안 권고는 0.1.7 버전에서 수정된 것으로 표시되어 있으니 최신 버전을 쓰십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**에이전트 기반 리서치와 백테스트의 구조를 배우려는 학생과 개발자.**',
          '**데이터 출처와 가정을 스스로 검증할 수 있는 분.**',
          '**모델은 로컬에 두고 시장 데이터는 외부에서 받는 것을 받아들이는 분.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**결과 품질.** 어떤 백테스트나 보고서도 실행하거나 검증하지 않았습니다.',
          '**증권사 동작.** 저희는 연결을 시험하지 않았고 README에 따르면 관리자도 실제 계좌에서 하지 않았습니다.',
          '**데이터 정확성.** 무료 출처와 그 한계는 확인하지 않았습니다.',
          '**로컬 모델 적합성.** 어떤 모델이 도구 호출을 잘 처리하는지 시험하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Daily Stock Analysis](/ko/power-local-llm/daily-stock-analysis-review)',
            '가격 / 라이선스': '무료, MIT, 모델 비용 별도',
            '주요 차이': '정기 주식 보고서와 알림, Windows·macOS 다운로드 제공',
          },
          {
            '앱': '[Vibe-Research](/ko/power-local-llm/vibe-research-review)',
            '가격 / 라이선스': '무료, MIT, 모델 비용 별도',
            '주요 차이': '중국어 화면의 주식 리서치 작업대',
          },
          {
            '앱': '[BankMCP](/ko/power-local-llm/bankmcp-review)',
            '가격 / 라이선스': '해당 리뷰 참조',
            '주요 차이': 'AI 도구의 은행 데이터 접근이며 시장 리서치가 아님',
          },
        ],
        note: '어느 것도 투자 자문이 아니며 각 프로젝트의 현재 조건을 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Vibe-Trading은 무료입니까?',
            a: '코드는 MIT 라이선스입니다. 호스팅 모델과 유료 데이터는 각 제공자가 청구합니다.',
          },
          {
            q: '실제 자금으로 자동 매매를 합니까?',
            a: '승인한 증권사를 통해, 직접 정하고 중단할 수 있는 한도 안에서만 가능하며 사이트에 따르면 기본은 읽기 전용입니다. 관리자들은 실험 기능이라고 합니다.',
          },
          {
            q: '제 돈을 보관합니까?',
            a: '아닙니다. 프로젝트는 자금이 증권사에 남는다고 밝힙니다.',
          },
          {
            q: '완전히 오프라인으로 씁니까?',
            a: '추론은 로컬 모델이 하지만 로컬 가격 파일을 제공하지 않으면 시장 데이터는 온라인에서 가져옵니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Vibe-Trading은 코드를 읽고 출력을 의심할 수 있는 분을 위한, 범위가 넓고 활발히 개발되는 리서치 도구 모음이며 로컬 모델을 지원합니다. 위임 설정을 이해하고 실험 단계임을 받아들이기 전에는 증권사 접근을 끄십시오. 투자 자문이 아니며 이 리뷰는 어떤 결과도 약속하지 않습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Vibe-Trading website](https://vibetrading.wiki) — 제품 설명과 범위, 2026년 12월 25일 확인.',
          '[README](https://github.com/HKUDS/Vibe-Trading#readme) — 기능과 면책 조항, 2026년 12월 25일 확인.',
          '[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — 제공자, Ollama, 네트워크 기본값, 2026년 12월 25일 확인.',
          '[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — 생성 코드와 공식 채널, 2026년 12월 25일 확인.',
          '[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — 버전별 날짜, 2026년 12월 25일 확인.',
          '[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — 과거 문제와 수정 버전, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Daily Stock Analysis 리뷰](/ko/power-local-llm/daily-stock-analysis-review) — 여러 시장의 정기 주식 보고서.',
          '[Vibe-Research 리뷰](/ko/power-local-llm/vibe-research-review) — 로컬 주식 리서치 작업대.',
          '[BankMCP 리뷰](/ko/power-local-llm/bankmcp-review) — AI 어시스턴트용 은행 계좌 접근.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
