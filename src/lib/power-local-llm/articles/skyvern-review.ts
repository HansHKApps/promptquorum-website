// Skyvern Review: browser automation agent with a self-hosted AGPL-3.0 version and a paid cloud
// Slug: skyvern-review
// Sources (all read 2026-12-25, no hands-on testing): skyvern.com (home, pricing, privacy, terms dated 2026-12-23, self-hosted LLM documentation), github.com/Skyvern-AI/skyvern
// (README, docker-compose.yml, releases). Cloud prices are USD, read 2026-12-25. No founder badge. HQ: US (terms: Delaware law).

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
    originalSource: 'https://www.skyvern.com',
    nugget: {"angle": "browser automation agent with cloud and self-hosted versions that works with local Ollama", "fact": "Skyvern is a browser automation agent with a paid cloud and an AGPL-3.0 version you can run yourself with Docker Compose or Python, and its documentation describes local Ollama models.", "sourceUrl": "https://www.skyvern.com/docs/self-hosted/llm-configuration", "readDate": "2026-12-25"},
    title: 'Skyvern Review: Browser Agent, Cloud or Self-Hosted',
    seoTitle: 'Skyvern Review: Browser Agent, Cloud or Self-Hosted',
    intro: 'Skyvern automates tasks in a web browser with a language model. It is sold as a cloud service at [skyvern.com](https://www.skyvern.com) and published as AGPL-3.0 code you can host. If you point it at Ollama, the [documentation](https://www.skyvern.com/docs/self-hosted/llm-configuration) leaves screenshot input off until you turn it on. This review is based on documentation and code read on 25 December 2026; PromptQuorum has not installed or tested Skyvern.',
    metaDescription: 'Skyvern is a browser automation agent with a paid cloud and an AGPL-3.0 version you run yourself, and it works with a local Ollama model.',
    twitterDescription: 'Skyvern is a browser automation agent with a paid cloud and an AGPL-3.0 version you run yourself, and it works with a local Ollama model.',
    audience: 'Developers who want to automate web tasks and need to know what a self-hosted setup with a local model really does.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Skyvern review',
    targetKeywords: [
      'skyvern',
      'skyvern review',
      'skyvern ollama',
      'skyvern self hosted',
      'skyvern pricing',
      'browser automation agent',
    ],
    current_models_mentioned: [
      'gemma4',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Skyvern is a browser automation agent with a paid cloud and an AGPL-3.0 version you can run yourself with Docker Compose or Python.** **With a local Ollama model it sends no screenshots unless you set vision support to true.**',
    quickAnswerTop: {
      en: {
        question: 'Can Skyvern run with a local model?',
        answer: 'Yes, the documentation describes Ollama. You must run your own model and should enable vision only for a model that reads images.',
        bullets: [
          'Self-hosted code under AGPL-3.0.',
          'Ollama supported; vision is off by default.',
          'Cloud plans start at $29 per month (USD).',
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
        label: 'Before You Install Skyvern',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Skyvern?',
        anchor: 'what-is-skyvern',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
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
            text: 'Skyvern is an agent that uses a language model to click, type and extract data in a web browser from a written instruction.',
          },
          {
            type: 'plain-terms',
            text: 'You describe a web task in plain words, such as downloading invoices, and it works through the site for you.',
          },
        ],
        items: [
          'Maintenance: version 1.0.59 was [released](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59) on 19 December 2026, so no stale-project warning applies.',
          'Local models: Ollama and OpenAI-compatible servers are documented.',
          'Self-hosted limit: the project says anti-bot measures are only in the managed cloud.',
          'Telemetry: basic usage statistics are on by default.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Skyvern',
        content: [
          '**Set the model options and telemetry before the first run.**',
        ],
        items: [
          'Vision: with Ollama, `OLLAMA_SUPPORTS_VISION` [defaults to false](https://www.skyvern.com/docs/self-hosted/llm-configuration); without it Skyvern works from page elements only, which the documentation says may reduce accuracy.',
          'Telemetry: set `SKYVERN_TELEMETRY=false` to [opt out](https://github.com/Skyvern-AI/skyvern) of usage statistics.',
          'Web interface: the pip package has no web UI; use Docker Compose or a source checkout.',
          'Ports: the [Compose file](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml) publishes ports 8000 and 8080 without limiting them to localhost, so check your firewall.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Skyvern.',
      },
      overview: {
        id: 'what-is-skyvern',
        title: 'What Is Skyvern?',
        content: [
          '**Skyvern combines a browser with a language model that plans and performs steps.** The project describes it as a Playwright-compatible SDK plus a no-code workflow builder.',
          'Workflows can chain tasks, loops, data extraction, file downloads, form filling and authentication methods, according to the README.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Self-host with Docker Compose or Python, or use the cloud.** The local web interface runs on `localhost:8080`.',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[skyvern.com](https://www.skyvern.com)',
          },
          {
            Option: 'Docker',
            'How to get it': '`docker compose up -d` (from a clone)',
          },
          {
            Option: 'Python server',
            'How to get it': '`pip install "skyvern[server]"`',
          },
          {
            Option: 'Start',
            'How to get it': '`skyvern quickstart`',
          },
          {
            Option: 'Local model',
            'How to get it': '`ENABLE_OLLAMA=true` / `OLLAMA_SUPPORTS_VISION=true`',
          },
          {
            Option: 'Source code',
            'How to get it': '[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern), AGPL-3.0',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[skyvern.com/privacy](https://www.skyvern.com/privacy)',
          },
          {
            Option: 'Price',
            'How to get it': 'Cloud: Hobby $29 / Pro $149 per month (USD), 14-day trial',
          },
        ],
        note: 'The server needs Python 3.11 to 3.13; on Windows also Rust and Visual Studio C++ build tools. Cloud prices read on 25 December 2026; self-hosting has your own model costs or hardware.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The documented features cover task automation and integration.**',
        ],
        items: [
          '**Natural-language actions:** act, extract, validate and prompt commands on a page.',
          '**Workflows:** chained steps, loops, file parsing and HTTP requests.',
          '**Models:** OpenAI, Anthropic, Gemini, Ollama, OpenRouter and OpenAI-compatible endpoints.',
          '**Live view:** you can watch the browser while it works.',
          '**Integrations:** Python and TypeScript SDKs and MCP support.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Self-hosting keeps the server on your machine, but the model decides where page content goes.** A cloud LLM receives what Skyvern sends it; a local Ollama model keeps it on your hardware.',
          'The [cloud terms](https://www.skyvern.com/terms) dated 23 December 2026 say data may be processed by third-party model providers, that sessions may be recorded and that anonymized data may be used for model training, with opt-out through an enterprise agreement.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers** replacing fragile browser scripts.',
          '**Teams** that can host Docker and choose a model themselves.',
          '**Check first** that the websites you automate permit it, and keep a person in the loop for purchases or submissions.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'What it is',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[Browser Use](/power-local-llm/browser-use-review)',
            'What it is': 'Python library and CLI that drives a real browser',
            'Choose it when': 'you want to code the agent yourself',
          },
          {
            Tool: '[Nanobrowser](/power-local-llm/nanobrowser-review)',
            'What it is': 'Browser extension that runs agents in your own browser',
            'Choose it when': 'you prefer an extension to a server',
          },
          {
            Tool: '[BrowserOS](/power-local-llm/browseros-review)',
            'What it is': 'Desktop browser with built-in agents',
            'Choose it when': 'you want a whole browser rather than a service',
          },
        ],
        note: 'We have not compared success rates; try your own tasks and check each licence.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Skyvern free?',
            a: 'The AGPL-3.0 code can be self-hosted without a subscription; you pay for any model API and your hardware. The cloud is paid, with a 14-day trial.',
          },
          {
            q: 'Does it work with Ollama?',
            a: 'Yes. Set ENABLE_OLLAMA=true and choose a model; turn OLLAMA_SUPPORTS_VISION on only for models that read images.',
          },
          {
            q: 'Is the self-hosted version the same as the cloud?',
            a: 'No. The project says anti-bot measures are available only in the managed cloud.',
          },
          {
            q: 'Where is the company based?',
            a: 'The terms name Ikonomos Inc., doing business as Skyvern, and apply Delaware law.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Skyvern is worth a trial for developers who want a self-hosted browser agent and can run Docker. For a local model, pick one that reads images and set the vision flag, or expect weaker results on complex pages. Turn off telemetry if you do not want it, and do not expose the ports to untrusted networks.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[skyvern.com](https://www.skyvern.com), official website.',
          '[README](https://github.com/Skyvern-AI/skyvern), features, setup and telemetry.',
          '[LLM configuration](https://www.skyvern.com/docs/self-hosted/llm-configuration), Ollama and vision settings.',
          '[Pricing](https://www.skyvern.com/pricing), cloud plans.',
          '[Terms of Service](https://www.skyvern.com/terms), 23 December 2026.',
          '[docker-compose.yml](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml), ports and settings.',
          '[v1.0.59](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59) release, 19 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Browser Use Review](/power-local-llm/browser-use-review), a Python browser agent.',
          '[Browser MCP Review](/power-local-llm/browser-mcp-review), browser control through MCP.',
          '[Ollama Review](/power-local-llm/ollama-review), the local model server.',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Skyvern Review: Browser Agent, Cloud or Self-Hosted',
      description: 'Skyvern is a browser automation agent with a paid cloud and an AGPL-3.0 version you run yourself, and it works with a local Ollama model.',
      url: 'https://www.promptquorum.com/power-local-llm/skyvern-review',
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
        audienceType: 'Developers evaluating a self-hosted browser automation agent',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Skyvern',
        },
        {
          '@type': 'Thing',
          name: 'Browser automation',
        },
        {
          '@type': 'Thing',
          name: 'AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/skyvern-review',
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
          name: 'Skyvern Review',
          item: 'https://www.promptquorum.com/power-local-llm/skyvern-review',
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
    title: 'Skyvern im Check: Browser-Agent, Cloud oder lokal',
    seoTitle: 'Skyvern im Check: Browser-Agent, Cloud oder lokal',
    intro: 'Skyvern erledigt Aufgaben im Webbrowser mit einem Sprachmodell. Es wird als Cloud-Dienst auf [skyvern.com](https://www.skyvern.com) verkauft und als AGPL-3.0-Code zum Selbsthosten veröffentlicht. Mit Ollama bleibt die Bildeingabe laut [Dokumentation](https://www.skyvern.com/docs/self-hosted/llm-configuration) aus, bis Sie sie einschalten. Grundlage sind Dokumentation und Code, gelesen am 25. Dezember 2026; PromptQuorum hat Skyvern weder installiert noch getestet.',
    metaDescription: 'Skyvern ist ein Browser-Automatisierungsagent mit bezahlter Cloud und einer AGPL-3.0-Version zum Selbsthosten, der auch mit lokalem Ollama-Modell arbeitet.',
    twitterDescription: 'Skyvern ist ein Browser-Automatisierungsagent mit bezahlter Cloud und einer AGPL-3.0-Version zum Selbsthosten, der auch mit lokalem Ollama-Modell arbeitet.',
    audience: 'Entwickler, die Webaufgaben automatisieren und wissen wollen, was eine selbst gehostete Lösung mit lokalem Modell wirklich tut.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Skyvern Test',
    targetKeywords: [
      'skyvern',
      'skyvern test',
      'skyvern ollama',
      'skyvern selbst hosten',
      'skyvern preise',
      'browser automatisierung ki',
    ],
    current_models_mentioned: [
      'gemma4',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Skyvern ist ein Agent zur Browser-Automatisierung mit kostenpflichtiger Cloud und einer AGPL-3.0-Version, die Sie per Docker Compose oder Python selbst betreiben.** **Mit einem lokalen Ollama-Modell sendet er keine Screenshots, solange Sie die Bildunterstützung nicht aktivieren.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Skyvern mit einem lokalen Modell?',
        answer: 'Ja, die Dokumentation beschreibt Ollama. Sie betreiben das Modell selbst und sollten Vision nur für ein bildfähiges Modell aktivieren.',
        bullets: [
          'Selbst hostbarer Code unter AGPL-3.0.',
          'Ollama wird unterstützt; Vision ist standardmäßig aus.',
          'Cloud-Tarife ab 29 $ pro Monat (USD).',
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
        label: 'Bevor Sie Skyvern installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Skyvern?',
        anchor: 'what-is-skyvern',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die Software kann',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die Software eignet',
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
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Skyvern ist ein Agent, der mit einem Sprachmodell nach schriftlicher Anweisung im Browser klickt, tippt und Daten ausliest.',
          },
          {
            type: 'plain-terms',
            text: 'Sie beschreiben eine Webaufgabe in normalen Worten, etwa Rechnungen herunterladen, und das Programm arbeitet sich durch die Seite.',
          },
        ],
        items: [
          'Pflege: Version 1.0.59 wurde am 19. Dezember 2026 [veröffentlicht](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59), daher keine Warnung wegen Stillstands.',
          'Lokale Modelle: Ollama und OpenAI-kompatible Server sind dokumentiert.',
          'Grenze beim Selbsthosten: Anti-Bot-Maßnahmen gibt es laut Projekt nur in der verwalteten Cloud.',
          'Telemetrie: Basis-Nutzungsstatistik ist standardmäßig aktiv.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Skyvern installieren',
        content: [
          '**Stellen Sie Modelloptionen und Telemetrie vor dem ersten Start ein.**',
        ],
        items: [
          'Vision: Bei Ollama steht `OLLAMA_SUPPORTS_VISION` [standardmäßig auf false](https://www.skyvern.com/docs/self-hosted/llm-configuration); ohne Bilder arbeitet Skyvern nur mit Seitenelementen, laut Dokumentation womöglich ungenauer.',
          'Telemetrie: Mit `SKYVERN_TELEMETRY=false` die [Nutzungsstatistik](https://github.com/Skyvern-AI/skyvern) abschalten.',
          'Weboberfläche: Das pip-Paket enthält keine; nutzen Sie Docker Compose oder den Quellcode.',
          'Ports: Die [Compose-Datei](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml) veröffentlicht 8000 und 8080 ohne Beschränkung auf localhost; prüfen Sie Ihre Firewall.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Skyvern weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-skyvern',
        title: 'Was ist Skyvern?',
        content: [
          '**Skyvern verbindet einen Browser mit einem Sprachmodell, das Schritte plant und ausführt.** Das Projekt beschreibt ein zu Playwright kompatibles SDK und einen Workflow-Baukasten ohne Code.',
          'Workflows verketten laut README Aufgaben, Schleifen, Datenauslese, Dateidownloads, Formularausfüllen und Anmeldeverfahren.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Selbst hosten mit Docker Compose oder Python, oder die Cloud nutzen.** Die lokale Oberfläche läuft unter `localhost:8080`.',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Website',
            Bezug: '[skyvern.com](https://www.skyvern.com)',
          },
          {
            Option: 'Docker',
            Bezug: '`docker compose up -d` (from a clone)',
          },
          {
            Option: 'Python-Server',
            Bezug: '`pip install "skyvern[server]"`',
          },
          {
            Option: 'Start',
            Bezug: '`skyvern quickstart`',
          },
          {
            Option: 'Lokales Modell',
            Bezug: '`ENABLE_OLLAMA=true` / `OLLAMA_SUPPORTS_VISION=true`',
          },
          {
            Option: 'Quellcode',
            Bezug: '[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern), AGPL-3.0',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[skyvern.com/privacy](https://www.skyvern.com/privacy)',
          },
          {
            Option: 'Preis',
            Bezug: 'Cloud: Hobby 29 $ / Pro 149 $ pro Monat (USD), 14 Tage Test',
          },
        ],
        note: 'Der Server braucht Python 3.11 bis 3.13, unter Windows zusätzlich Rust und die C++-Build-Tools von Visual Studio. Preise in US-Dollar; die Preise in Deutschland können abweichen. Cloud-Preise gelesen am 25. Dezember 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Software kann',
        content: [
          '**Die dokumentierten Funktionen decken Automatisierung und Anbindung ab.**',
        ],
        items: [
          '**Aktionen in natürlicher Sprache:** Befehle zum Handeln, Auslesen, Prüfen und Fragen auf einer Seite.',
          '**Workflows:** verkettete Schritte, Schleifen, Dateiauswertung und HTTP-Anfragen.',
          '**Modelle:** OpenAI, Anthropic, Gemini, Ollama, OpenRouter und OpenAI-kompatible Endpunkte.',
          '**Live-Ansicht:** Sie können dem Browser bei der Arbeit zusehen.',
          '**Anbindung:** SDKs für Python und TypeScript sowie MCP-Unterstützung.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Beim Selbsthosten läuft der Server bei Ihnen, doch das Modell bestimmt, wohin Seiteninhalte gehen.** Ein Cloud-Modell erhält, was Skyvern sendet; ein lokales Ollama-Modell bleibt auf Ihrer Hardware.',
          'Laut [Cloud-Bedingungen](https://www.skyvern.com/terms) vom 23. Dezember 2026 können Daten von Modellanbietern Dritter verarbeitet, Sitzungen aufgezeichnet und anonymisierte Daten zum Modelltraining genutzt werden; Widerspruch nur per Enterprise-Vertrag.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die Software eignet',
        items: [
          '**Entwickler**, die fragile Browser-Skripte ersetzen.',
          '**Teams**, die Docker betreiben und das Modell selbst wählen können.',
          '**Vorher prüfen**, ob die automatisierten Websites das erlauben, und bei Käufen oder Eingaben einen Menschen einbeziehen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Tool',
          'Was es ist',
          'Wählen Sie es, wenn',
        ],
        rows: [
          {
            Tool: '[Browser Use](/de/power-local-llm/browser-use-review)',
            'Was es ist': 'Python-Bibliothek und CLI zur Steuerung eines echten Browsers',
            'Wählen Sie es, wenn': 'Sie den Agenten selbst programmieren wollen',
          },
          {
            Tool: '[Nanobrowser](/de/power-local-llm/nanobrowser-review)',
            'Was es ist': 'Browsererweiterung mit Agenten in Ihrem Browser',
            'Wählen Sie es, wenn': 'Sie eine Erweiterung einem Server vorziehen',
          },
          {
            Tool: '[BrowserOS](/de/power-local-llm/browseros-review)',
            'Was es ist': 'Desktop-Browser mit eingebauten Agenten',
            'Wählen Sie es, wenn': 'Sie einen ganzen Browser statt eines Dienstes wollen',
          },
        ],
        note: 'Erfolgsquoten haben wir nicht verglichen; testen Sie eigene Aufgaben und prüfen Sie die Lizenzen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Skyvern kostenlos?',
            a: 'Den AGPL-3.0-Code können Sie ohne Abo selbst hosten; Modell-API und Hardware zahlen Sie selbst. Die Cloud kostet Geld, mit 14 Tagen Test.',
          },
          {
            q: 'Funktioniert es mit Ollama?',
            a: 'Ja. Setzen Sie ENABLE_OLLAMA=true und wählen Sie ein Modell; OLLAMA_SUPPORTS_VISION nur bei bildfähigen Modellen aktivieren.',
          },
          {
            q: 'Ist die Selbsthost-Version gleich der Cloud?',
            a: 'Nein. Laut Projekt gibt es die Anti-Bot-Maßnahmen nur in der verwalteten Cloud.',
          },
          {
            q: 'Wo sitzt das Unternehmen?',
            a: 'Die Bedingungen nennen die Ikonomos Inc., handelnd als Skyvern, und wenden das Recht von Delaware an.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Skyvern lohnt einen Versuch für Entwickler, die einen selbst gehosteten Browser-Agenten wollen und Docker betreiben können. Mit lokalem Modell sollten Sie ein bildfähiges wählen und Vision aktivieren, sonst sind auf komplexen Seiten schwächere Ergebnisse zu erwarten. Schalten Sie die Telemetrie bei Bedarf ab und öffnen Sie die Ports nicht für fremde Netze.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[skyvern.com](https://www.skyvern.com), offizielle Website.',
          '[README](https://github.com/Skyvern-AI/skyvern), Funktionen, Einrichtung und Telemetrie.',
          '[LLM configuration](https://www.skyvern.com/docs/self-hosted/llm-configuration), Ollama und Vision.',
          '[Pricing](https://www.skyvern.com/pricing), Cloud-Tarife.',
          '[Terms of Service](https://www.skyvern.com/terms), 23. Dezember 2026.',
          '[docker-compose.yml](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml), Ports und Einstellungen.',
          '[v1.0.59](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59), Version vom 19. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Browser Use Review](/de/power-local-llm/browser-use-review), ein Python-Browser-Agent.',
          '[Browser MCP Review](/de/power-local-llm/browser-mcp-review), Browser-Steuerung über MCP.',
          '[Ollama Review](/de/power-local-llm/ollama-review), der lokale Modellserver.',
          '[Verzeichnis für lokale KI-Software](/de/directory)',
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
    title: 'Skyvern : agent de navigateur, cloud ou auto-hébergé',
    seoTitle: 'Skyvern : agent de navigateur, cloud ou auto-hébergé',
    intro: 'Skyvern automatise des tâches dans un navigateur à l’aide d’un modèle de langage. Il est vendu en service cloud sur [skyvern.com](https://www.skyvern.com) et publié sous AGPL-3.0 pour l’auto-hébergement. Avec Ollama, la [documentation](https://www.skyvern.com/docs/self-hosted/llm-configuration) laisse l’entrée image désactivée tant que vous ne l’activez pas. Cet avis s’appuie sur la documentation et le code lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Skyvern.',
    metaDescription: 'Skyvern est un agent d’automatisation du navigateur avec un cloud payant et une version AGPL-3.0 auto-hébergeable, compatible avec Ollama en local.',
    twitterDescription: 'Skyvern est un agent d’automatisation du navigateur avec un cloud payant et une version AGPL-3.0 auto-hébergeable, compatible avec Ollama en local.',
    audience: 'Développeurs qui automatisent des tâches web et veulent savoir ce que fait réellement une installation auto-hébergée avec un modèle local.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Skyvern',
    targetKeywords: [
      'skyvern',
      'avis skyvern',
      'skyvern ollama',
      'skyvern auto-hébergé',
      'prix skyvern',
      'agent navigateur ia',
    ],
    current_models_mentioned: [
      'gemma4',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Skyvern est un agent d’automatisation de navigateur avec un cloud payant et une version AGPL-3.0 à exécuter soi-même avec Docker Compose ou Python.** **Avec un modèle Ollama local, il n’envoie pas de captures d’écran tant que la prise en charge de la vision n’est pas activée.**',
    quickAnswerTop: {
      fr: {
        question: 'Skyvern fonctionne-t-il avec un modèle local ?',
        answer: 'Oui, la documentation décrit Ollama. Vous hébergez le modèle et n’activez la vision que pour un modèle qui lit les images.',
        bullets: [
          'Code auto-hébergeable sous AGPL-3.0.',
          'Ollama pris en charge ; vision désactivée par défaut.',
          'Offres cloud à partir de 29 $ par mois (USD).',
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
        label: 'Avant d’installer Skyvern',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Skyvern ?',
        anchor: 'what-is-skyvern',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait le logiciel',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui',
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
            text: 'Skyvern est un agent qui, à partir d’une consigne écrite, clique, saisit et extrait des données dans un navigateur à l’aide d’un modèle de langage.',
          },
          {
            type: 'plain-terms',
            text: 'Vous décrivez une tâche web en mots simples, par exemple télécharger des factures, et il parcourt le site à votre place.',
          },
        ],
        items: [
          'Maintenance : la version 1.0.59 a été [publiée](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59) le 19 décembre 2026, aucun avertissement d’abandon ne s’applique.',
          'Modèles locaux : Ollama et les serveurs compatibles OpenAI sont documentés.',
          'Limite en auto-hébergement : selon le projet, les mesures anti-bot sont réservées au cloud géré.',
          'Télémétrie : des statistiques d’usage de base sont activées par défaut.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Skyvern',
        content: [
          '**Réglez les options du modèle et la télémétrie avant le premier lancement.**',
        ],
        items: [
          'Vision : avec Ollama, `OLLAMA_SUPPORTS_VISION` vaut [false par défaut](https://www.skyvern.com/docs/self-hosted/llm-configuration) ; sans images, Skyvern travaille sur les seuls éléments de page, ce qui peut réduire la précision selon la documentation.',
          'Télémétrie : définissez `SKYVERN_TELEMETRY=false` pour [désactiver](https://github.com/Skyvern-AI/skyvern) les statistiques d’usage.',
          'Interface web : le paquet pip n’en contient pas ; utilisez Docker Compose ou le code source.',
          'Ports : le [fichier Compose](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml) publie les ports 8000 et 8080 sans les limiter à localhost ; vérifiez votre pare-feu.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Skyvern.',
      },
      overview: {
        id: 'what-is-skyvern',
        title: 'Qu’est-ce que Skyvern ?',
        content: [
          '**Skyvern associe un navigateur à un modèle de langage qui planifie et exécute les étapes.** Le projet présente un SDK compatible Playwright et un constructeur de workflows sans code.',
          'Selon le README, les workflows enchaînent tâches, boucles, extraction de données, téléchargements, remplissage de formulaires et authentification.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Auto-hébergez avec Docker Compose ou Python, ou utilisez le cloud.** L’interface locale tourne sur `localhost:8080`.',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[skyvern.com](https://www.skyvern.com)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '`docker compose up -d` (from a clone)',
          },
          {
            Option: 'Serveur Python',
            'Comment l’obtenir': '`pip install "skyvern[server]"`',
          },
          {
            Option: 'Démarrage',
            'Comment l’obtenir': '`skyvern quickstart`',
          },
          {
            Option: 'Modèle local',
            'Comment l’obtenir': '`ENABLE_OLLAMA=true` / `OLLAMA_SUPPORTS_VISION=true`',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern), AGPL-3.0',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[skyvern.com/privacy](https://www.skyvern.com/privacy)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Cloud : Hobby 29 $ / Pro 149 $ par mois (USD), essai de 14 jours',
          },
        ],
        note: 'Le serveur requiert Python 3.11 à 3.13 ; sous Windows, aussi Rust et les outils C++ de Visual Studio. Prix en dollars US ; les prix en France peuvent varier. Tarifs cloud lus le 25 décembre 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait le logiciel',
        content: [
          '**Les fonctions documentées couvrent l’automatisation et l’intégration.**',
        ],
        items: [
          '**Actions en langage naturel :** commandes pour agir, extraire, vérifier et interroger une page.',
          '**Workflows :** étapes enchaînées, boucles, analyse de fichiers et requêtes HTTP.',
          '**Modèles :** OpenAI, Anthropic, Gemini, Ollama, OpenRouter et points d’accès compatibles OpenAI.',
          '**Vue en direct :** vous pouvez observer le navigateur au travail.',
          '**Intégrations :** SDK Python et TypeScript et prise en charge de MCP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**En auto-hébergement le serveur est chez vous, mais le modèle décide où partent les contenus de page.** Un modèle cloud reçoit ce que Skyvern lui envoie ; un modèle Ollama local les garde sur votre matériel.',
          'Les [conditions du cloud](https://www.skyvern.com/terms) du 23 décembre 2026 indiquent que les données peuvent être traitées par des fournisseurs de modèles tiers, que les sessions peuvent être enregistrées et que des données anonymisées peuvent servir à l’entraînement, avec refus possible via un contrat entreprise.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Développeurs** qui remplacent des scripts de navigateur fragiles.',
          '**Équipes** capables d’héberger Docker et de choisir leur modèle.',
          '**À vérifier d’abord** : que les sites automatisés l’autorisent, avec une personne pour valider achats et envois.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Ce que c’est',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[Browser Use](/fr/power-local-llm/browser-use-review)',
            'Ce que c’est': 'Bibliothèque Python et CLI pilotant un vrai navigateur',
            'À choisir si': 'vous voulez coder l’agent vous-même',
          },
          {
            Outil: '[Nanobrowser](/fr/power-local-llm/nanobrowser-review)',
            'Ce que c’est': 'Extension qui exécute des agents dans votre navigateur',
            'À choisir si': 'vous préférez une extension à un serveur',
          },
          {
            Outil: '[BrowserOS](/fr/power-local-llm/browseros-review)',
            'Ce que c’est': 'Navigateur de bureau avec agents intégrés',
            'À choisir si': 'vous voulez un navigateur complet plutôt qu’un service',
          },
        ],
        note: 'Nous n’avons pas comparé les taux de réussite ; essayez vos tâches et vérifiez les licences.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Skyvern est-il gratuit ?',
            a: 'Le code AGPL-3.0 peut être auto-hébergé sans abonnement ; vous payez l’API du modèle éventuelle et le matériel. Le cloud est payant, avec 14 jours d’essai.',
          },
          {
            q: 'Fonctionne-t-il avec Ollama ?',
            a: 'Oui. Définissez ENABLE_OLLAMA=true et choisissez un modèle ; activez OLLAMA_SUPPORTS_VISION seulement pour les modèles qui lisent les images.',
          },
          {
            q: 'La version auto-hébergée égale-t-elle le cloud ?',
            a: 'Non. Selon le projet, les mesures anti-bot n’existent que dans le cloud géré.',
          },
          {
            q: 'Où est la société ?',
            a: 'Les conditions nomment Ikonomos Inc., exerçant sous le nom Skyvern, et appliquent le droit du Delaware.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Skyvern mérite un essai pour les développeurs qui veulent un agent de navigateur auto-hébergé et savent utiliser Docker. Avec un modèle local, choisissez-en un qui lit les images et activez la vision, sinon attendez-vous à des résultats plus faibles sur les pages complexes. Coupez la télémétrie si vous le souhaitez et n’exposez pas les ports à des réseaux non fiables.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[skyvern.com](https://www.skyvern.com), site officiel.',
          '[README](https://github.com/Skyvern-AI/skyvern), fonctions, installation et télémétrie.',
          '[LLM configuration](https://www.skyvern.com/docs/self-hosted/llm-configuration), réglages Ollama et vision.',
          '[Pricing](https://www.skyvern.com/pricing), offres cloud.',
          '[Terms of Service](https://www.skyvern.com/terms), 23 décembre 2026.',
          '[docker-compose.yml](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml), ports et réglages.',
          '[v1.0.59](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59), version du 19 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Browser Use Review](/fr/power-local-llm/browser-use-review), un agent navigateur en Python.',
          '[Browser MCP Review](/fr/power-local-llm/browser-mcp-review), le contrôle du navigateur via MCP.',
          '[Ollama Review](/fr/power-local-llm/ollama-review), le serveur de modèles local.',
          '[Annuaire des logiciels d’IA locale](/fr/directory)',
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
    title: 'Skyvern: agente de navegador, en la nube o autoalojado',
    seoTitle: 'Skyvern: agente de navegador, en la nube o autoalojado',
    intro: 'Skyvern automatiza tareas en un navegador con un modelo de lenguaje. Se vende como servicio en la nube en [skyvern.com](https://www.skyvern.com) y se publica bajo AGPL-3.0 para alojarlo tú. Con Ollama, la [documentación](https://www.skyvern.com/docs/self-hosted/llm-configuration) deja desactivada la entrada de imágenes hasta que la actives. Este análisis se basa en la documentación y el código leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Skyvern.',
    metaDescription: 'Skyvern es un agente de automatización del navegador con nube de pago y una versión AGPL-3.0 autoalojable, compatible con un modelo Ollama local.',
    twitterDescription: 'Skyvern es un agente de automatización del navegador con nube de pago y una versión AGPL-3.0 autoalojable, compatible con un modelo Ollama local.',
    audience: 'Desarrolladores que automatizan tareas web y quieren saber qué hace de verdad una instalación propia con un modelo local.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Skyvern',
    targetKeywords: [
      'skyvern',
      'skyvern opiniones',
      'skyvern ollama',
      'skyvern autoalojado',
      'precios skyvern',
      'agente de navegador ia',
    ],
    current_models_mentioned: [
      'gemma4',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Skyvern es un agente de automatización del navegador con nube de pago y una versión AGPL-3.0 que puedes ejecutar con Docker Compose o Python.** **Con un modelo local de Ollama no envía capturas de pantalla si no activas la visión.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Skyvern con un modelo local?',
        answer: 'Sí, la documentación describe Ollama. Tú ejecutas el modelo y solo debes activar la visión con un modelo que lea imágenes.',
        bullets: [
          'Código autoalojable bajo AGPL-3.0.',
          'Ollama compatible; visión desactivada por defecto.',
          'Planes en la nube desde 29 $ al mes (USD).',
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
        label: 'Antes de instalar Skyvern',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Skyvern?',
        anchor: 'what-is-skyvern',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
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
            text: 'Skyvern es un agente que usa un modelo de lenguaje para hacer clic, escribir y extraer datos en un navegador a partir de una instrucción escrita.',
          },
          {
            type: 'plain-terms',
            text: 'Describes una tarea web con palabras normales, como descargar facturas, y él recorre el sitio por ti.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.0.59 se [publicó](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59) el 19 de diciembre de 2026, así que no aplica aviso de abandono.',
          'Modelos locales: están documentados Ollama y servidores compatibles con OpenAI.',
          'Límite al autoalojar: según el proyecto, las medidas antibot solo están en la nube gestionada.',
          'Telemetría: las estadísticas básicas de uso vienen activadas.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Skyvern',
        content: [
          '**Configura el modelo y la telemetría antes del primer arranque.**',
        ],
        items: [
          'Visión: con Ollama, `OLLAMA_SUPPORTS_VISION` está [en false por defecto](https://www.skyvern.com/docs/self-hosted/llm-configuration); sin imágenes, Skyvern trabaja solo con elementos de la página, lo que según la documentación puede reducir la precisión.',
          'Telemetría: pon `SKYVERN_TELEMETRY=false` para [desactivar](https://github.com/Skyvern-AI/skyvern) las estadísticas de uso.',
          'Interfaz web: el paquete pip no la incluye; usa Docker Compose o el código fuente.',
          'Puertos: el [archivo Compose](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml) publica los puertos 8000 y 8080 sin limitarlos a localhost; revisa tu cortafuegos.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Skyvern.',
      },
      overview: {
        id: 'what-is-skyvern',
        title: '¿Qué es Skyvern?',
        content: [
          '**Skyvern une un navegador con un modelo de lenguaje que planifica y ejecuta pasos.** El proyecto lo describe como un SDK compatible con Playwright y un creador de flujos sin código.',
          'Según el README, los flujos encadenan tareas, bucles, extracción de datos, descargas, formularios y autenticación.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Alójalo con Docker Compose o Python, o usa la nube.** La interfaz local funciona en `localhost:8080`.',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[skyvern.com](https://www.skyvern.com)',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '`docker compose up -d` (from a clone)',
          },
          {
            'Opción': 'Servidor Python',
            'Cómo obtenerlo': '`pip install "skyvern[server]"`',
          },
          {
            'Opción': 'Arranque',
            'Cómo obtenerlo': '`skyvern quickstart`',
          },
          {
            'Opción': 'Modelo local',
            'Cómo obtenerlo': '`ENABLE_OLLAMA=true` / `OLLAMA_SUPPORTS_VISION=true`',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern), AGPL-3.0',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': '[skyvern.com/privacy](https://www.skyvern.com/privacy)',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Nube: Hobby 29 $ / Pro 149 $ al mes (USD), prueba de 14 días',
          },
        ],
        note: 'El servidor necesita Python 3.11 a 3.13; en Windows también Rust y las herramientas C++ de Visual Studio. Los precios en tu país pueden variar según impuestos locales. Precios de la nube leídos el 25 de diciembre de 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Las funciones documentadas cubren automatización e integración.**',
        ],
        items: [
          '**Acciones en lenguaje natural:** órdenes para actuar, extraer, validar y preguntar en una página.',
          '**Flujos:** pasos encadenados, bucles, lectura de archivos y peticiones HTTP.',
          '**Modelos:** OpenAI, Anthropic, Gemini, Ollama, OpenRouter y puntos compatibles con OpenAI.',
          '**Vista en vivo:** puedes ver el navegador mientras trabaja.',
          '**Integraciones:** SDK de Python y TypeScript y soporte de MCP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Al autoalojarlo, el servidor está en tu equipo, pero el modelo decide adónde va el contenido de la página.** Un modelo en la nube recibe lo que Skyvern le envía; uno local de Ollama lo mantiene en tu hardware.',
          'Las [condiciones de la nube](https://www.skyvern.com/terms) del 23 de diciembre de 2026 dicen que los datos pueden ser procesados por proveedores de modelos externos, que las sesiones pueden grabarse y que datos anonimizados pueden usarse para entrenar modelos, con exclusión mediante acuerdo empresarial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores** que sustituyen scripts de navegador frágiles.',
          '**Equipos** que saben alojar Docker y eligen su modelo.',
          '**Comprueba antes** que los sitios que automatices lo permiten, con una persona para compras o envíos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígelo si',
        ],
        rows: [
          {
            Herramienta: '[Browser Use](/es/power-local-llm/browser-use-review)',
            'Qué es': 'Biblioteca Python y CLI que controla un navegador real',
            'Elígelo si': 'quieres programar tú el agente',
          },
          {
            Herramienta: '[Nanobrowser](/es/power-local-llm/nanobrowser-review)',
            'Qué es': 'Extensión que ejecuta agentes en tu navegador',
            'Elígelo si': 'prefieres una extensión a un servidor',
          },
          {
            Herramienta: '[BrowserOS](/es/power-local-llm/browseros-review)',
            'Qué es': 'Navegador de escritorio con agentes integrados',
            'Elígelo si': 'quieres un navegador completo y no un servicio',
          },
        ],
        note: 'No hemos comparado tasas de éxito; prueba tus tareas y revisa cada licencia.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Skyvern?',
            a: 'El código AGPL-3.0 se puede autoalojar sin suscripción; pagas la API del modelo, si la usas, y el hardware. La nube es de pago, con 14 días de prueba.',
          },
          {
            q: '¿Funciona con Ollama?',
            a: 'Sí. Pon ENABLE_OLLAMA=true y elige un modelo; activa OLLAMA_SUPPORTS_VISION solo en modelos que lean imágenes.',
          },
          {
            q: '¿La versión autoalojada es igual que la nube?',
            a: 'No. Según el proyecto, las medidas antibot solo están en la nube gestionada.',
          },
          {
            q: '¿Dónde está la empresa?',
            a: 'Las condiciones nombran a Ikonomos Inc., que opera como Skyvern, y aplican la ley de Delaware.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Skyvern merece una prueba para desarrolladores que quieren un agente de navegador autoalojado y manejan Docker. Con un modelo local, elige uno que lea imágenes y activa la visión, o espera peores resultados en páginas complejas. Desactiva la telemetría si no la quieres y no expongas los puertos a redes no fiables.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[skyvern.com](https://www.skyvern.com), sitio oficial.',
          '[README](https://github.com/Skyvern-AI/skyvern), funciones, instalación y telemetría.',
          '[LLM configuration](https://www.skyvern.com/docs/self-hosted/llm-configuration), Ollama y visión.',
          '[Pricing](https://www.skyvern.com/pricing), planes en la nube.',
          '[Terms of Service](https://www.skyvern.com/terms), 23 de diciembre de 2026.',
          '[docker-compose.yml](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml), puertos y ajustes.',
          '[v1.0.59](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59), versión del 19 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Browser Use Review](/es/power-local-llm/browser-use-review), un agente de navegador en Python.',
          '[Browser MCP Review](/es/power-local-llm/browser-mcp-review), control del navegador mediante MCP.',
          '[Ollama Review](/es/power-local-llm/ollama-review), el servidor local de modelos.',
          '[Directorio de software de IA local](/es/directory)',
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
    title: 'Skyvern: agente de navegador, na nuvem ou auto-hospedado',
    seoTitle: 'Skyvern: agente de navegador, na nuvem ou auto-hospedado',
    intro: 'O Skyvern automatiza tarefas no navegador com um modelo de linguagem. É vendido como serviço na nuvem em [skyvern.com](https://www.skyvern.com) e publicado sob AGPL-3.0 para você hospedar. Com o Ollama, a [documentação](https://www.skyvern.com/docs/self-hosted/llm-configuration) deixa a entrada de imagens desligada até você ativá-la. Esta análise se baseia na documentação e no código lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Skyvern.',
    metaDescription: 'Skyvern é um agente de automação de navegador com nuvem paga e uma versão AGPL-3.0 para auto-hospedar, compatível com um modelo Ollama local.',
    twitterDescription: 'Skyvern é um agente de automação de navegador com nuvem paga e uma versão AGPL-3.0 para auto-hospedar, compatível com um modelo Ollama local.',
    audience: 'Desenvolvedores que automatizam tarefas na web e querem saber o que uma instalação própria com modelo local realmente faz.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Skyvern',
    targetKeywords: [
      'skyvern',
      'skyvern vale a pena',
      'skyvern ollama',
      'skyvern auto-hospedado',
      'preço skyvern',
      'agente de navegador ia',
    ],
    current_models_mentioned: [
      'gemma4',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Skyvern é um agente de automação de navegador com nuvem paga e uma versão AGPL-3.0 que você roda com Docker Compose ou Python.** **Com um modelo local do Ollama, ele não envia capturas de tela enquanto a visão não for ativada.**',
    quickAnswerTop: {
      pt: {
        question: 'O Skyvern funciona com um modelo local?',
        answer: 'Sim, a documentação descreve o Ollama. Você roda o modelo e só deve ativar a visão com um modelo que lê imagens.',
        bullets: [
          'Código auto-hospedável sob AGPL-3.0.',
          'Compatível com Ollama; visão desligada por padrão.',
          'Planos na nuvem a partir de US$ 29 por mês.',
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
        label: 'Antes de instalar o Skyvern',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Skyvern?',
        anchor: 'what-is-skyvern',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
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
            text: 'O Skyvern é um agente que usa um modelo de linguagem para clicar, digitar e extrair dados no navegador a partir de uma instrução escrita.',
          },
          {
            type: 'plain-terms',
            text: 'Você descreve uma tarefa na web em palavras comuns, como baixar faturas, e ele percorre o site por você.',
          },
        ],
        items: [
          'Manutenção: a versão 1.0.59 foi [lançada](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59) em 19 de dezembro de 2026, então não há aviso de abandono.',
          'Modelos locais: Ollama e servidores compatíveis com OpenAI estão documentados.',
          'Limite na auto-hospedagem: segundo o projeto, as medidas antibot só existem na nuvem gerenciada.',
          'Telemetria: estatísticas básicas de uso vêm ligadas.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Skyvern',
        content: [
          '**Ajuste o modelo e a telemetria antes da primeira execução.**',
        ],
        items: [
          'Visão: com Ollama, `OLLAMA_SUPPORTS_VISION` é [false por padrão](https://www.skyvern.com/docs/self-hosted/llm-configuration); sem imagens, o Skyvern usa só os elementos da página, o que segundo a documentação pode reduzir a precisão.',
          'Telemetria: defina `SKYVERN_TELEMETRY=false` para [desativar](https://github.com/Skyvern-AI/skyvern) as estatísticas de uso.',
          'Interface web: o pacote pip não traz; use Docker Compose ou o código-fonte.',
          'Portas: o [arquivo Compose](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml) publica as portas 8000 e 8080 sem limitar ao localhost; confira seu firewall.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Skyvern.',
      },
      overview: {
        id: 'what-is-skyvern',
        title: 'O que é o Skyvern?',
        content: [
          '**O Skyvern junta um navegador a um modelo de linguagem que planeja e executa os passos.** O projeto o descreve como um SDK compatível com Playwright e um construtor de fluxos sem código.',
          'Segundo o README, os fluxos encadeiam tarefas, laços, extração de dados, downloads, preenchimento de formulários e autenticação.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Hospede com Docker Compose ou Python, ou use a nuvem.** A interface local roda em `localhost:8080`.',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[skyvern.com](https://www.skyvern.com)',
          },
          {
            'Opção': 'Docker',
            'Como obter': '`docker compose up -d` (from a clone)',
          },
          {
            'Opção': 'Servidor Python',
            'Como obter': '`pip install "skyvern[server]"`',
          },
          {
            'Opção': 'Início',
            'Como obter': '`skyvern quickstart`',
          },
          {
            'Opção': 'Modelo local',
            'Como obter': '`ENABLE_OLLAMA=true` / `OLLAMA_SUPPORTS_VISION=true`',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern), AGPL-3.0',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[skyvern.com/privacy](https://www.skyvern.com/privacy)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Nuvem: Hobby US$ 29 / Pro US$ 149 por mês, teste de 14 dias',
          },
        ],
        note: 'O servidor exige Python 3.11 a 3.13; no Windows, também Rust e as ferramentas C++ do Visual Studio. Os preços no Brasil podem variar bastante devido a impostos de importação. Preços da nuvem lidos em 25 de dezembro de 2026.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Os recursos documentados cobrem automação e integração.**',
        ],
        items: [
          '**Ações em linguagem natural:** comandos para agir, extrair, validar e perguntar numa página.',
          '**Fluxos:** passos encadeados, laços, leitura de arquivos e requisições HTTP.',
          '**Modelos:** OpenAI, Anthropic, Gemini, Ollama, OpenRouter e endpoints compatíveis com OpenAI.',
          '**Visão ao vivo:** dá para assistir ao navegador trabalhando.',
          '**Integrações:** SDKs de Python e TypeScript e suporte a MCP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Na auto-hospedagem o servidor fica com você, mas o modelo define para onde vai o conteúdo da página.** Um modelo na nuvem recebe o que o Skyvern envia; um modelo local do Ollama mantém tudo no seu hardware.',
          'Os [termos da nuvem](https://www.skyvern.com/terms) de 23 de dezembro de 2026 dizem que os dados podem ser processados por provedores de modelos terceiros, que as sessões podem ser gravadas e que dados anonimizados podem treinar modelos, com recusa por contrato empresarial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores** que querem trocar scripts de navegador frágeis.',
          '**Equipes** que sabem hospedar Docker e escolhem o modelo.',
          '**Confirme antes** se os sites automatizados permitem isso, com uma pessoa acompanhando compras e envios.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'O que é',
          'Escolha quando',
        ],
        rows: [
          {
            Ferramenta: '[Browser Use](/pt/power-local-llm/browser-use-review)',
            'O que é': 'Biblioteca Python e CLI que controla um navegador real',
            'Escolha quando': 'você quer programar o agente',
          },
          {
            Ferramenta: '[Nanobrowser](/pt/power-local-llm/nanobrowser-review)',
            'O que é': 'Extensão que roda agentes no seu navegador',
            'Escolha quando': 'você prefere uma extensão a um servidor',
          },
          {
            Ferramenta: '[BrowserOS](/pt/power-local-llm/browseros-review)',
            'O que é': 'Navegador de desktop com agentes embutidos',
            'Escolha quando': 'você quer um navegador completo, não um serviço',
          },
        ],
        note: 'Não comparamos taxas de sucesso; teste suas tarefas e confira as licenças.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Skyvern é gratuito?',
            a: 'O código AGPL-3.0 pode ser auto-hospedado sem assinatura; você paga a API do modelo, se usar, e o hardware. A nuvem é paga, com 14 dias de teste.',
          },
          {
            q: 'Funciona com Ollama?',
            a: 'Sim. Defina ENABLE_OLLAMA=true e escolha um modelo; ative OLLAMA_SUPPORTS_VISION só em modelos que leem imagens.',
          },
          {
            q: 'A versão auto-hospedada é igual à nuvem?',
            a: 'Não. Segundo o projeto, as medidas antibot só existem na nuvem gerenciada.',
          },
          {
            q: 'Onde fica a empresa?',
            a: 'Os termos citam a Ikonomos Inc., que atua como Skyvern, e aplicam a lei de Delaware.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Skyvern vale um teste para desenvolvedores que querem um agente de navegador auto-hospedado e sabem usar Docker. Com modelo local, escolha um que leia imagens e ative a visão, ou espere resultados piores em páginas complexas. Desligue a telemetria se quiser e não exponha as portas a redes não confiáveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[skyvern.com](https://www.skyvern.com), site oficial.',
          '[README](https://github.com/Skyvern-AI/skyvern), recursos, instalação e telemetria.',
          '[LLM configuration](https://www.skyvern.com/docs/self-hosted/llm-configuration), Ollama e visão.',
          '[Pricing](https://www.skyvern.com/pricing), planos na nuvem.',
          '[Terms of Service](https://www.skyvern.com/terms), 23 de dezembro de 2026.',
          '[docker-compose.yml](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml), portas e ajustes.',
          '[v1.0.59](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59), versão de 19 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Browser Use Review](/pt/power-local-llm/browser-use-review), um agente de navegador em Python.',
          '[Browser MCP Review](/pt/power-local-llm/browser-mcp-review), controle do navegador via MCP.',
          '[Ollama Review](/pt/power-local-llm/ollama-review), o servidor local de modelos.',
          '[Diretório de software de IA local](/pt/directory)',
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
    title: 'Skyvern：クラウドでも自前でも使えるブラウザ自動化',
    seoTitle: 'Skyvern：クラウドでも自前でも使えるブラウザ自動化',
    intro: 'Skyvernは言語モデルを使ってブラウザの作業を自動化します。[skyvern.com](https://www.skyvern.com)ではクラウドサービスとして販売され、AGPL-3.0のコードは自分でホストできます。Ollamaを使う場合、[公式文書](https://www.skyvern.com/docs/self-hosted/llm-configuration)では画像入力は有効にするまでオフです。本記事は2026年12月25日に確認した文書とコードに基づき、PromptQuorumは導入も検証もしていません。',
    metaDescription: 'Skyvernはブラウザ自動化エージェントで、有料クラウドと自分で動かせるAGPL-3.0版があり、ローカルのOllamaモデルにも対応します。',
    twitterDescription: 'Skyvernはブラウザ自動化エージェントで、有料クラウドと自分で動かせるAGPL-3.0版があり、ローカルのOllamaモデルにも対応します。',
    audience: 'Web作業を自動化したく、ローカルモデルの自己ホスト構成が実際に何をするか知りたい開発者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Skyvern レビュー',
    targetKeywords: [
      'skyvern',
      'skyvern レビュー',
      'skyvern ollama',
      'skyvern 自己ホスト',
      'skyvern 料金',
      'ブラウザ自動化 エージェント',
    ],
    current_models_mentioned: [
      'gemma4',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Skyvernはブラウザ自動化エージェントで、有料クラウドと、Docker ComposeやPythonで自分で動かせるAGPL-3.0版があります。** **ローカルのOllamaモデルでは、視覚対応を有効にしない限り画像を送りません。**',
    quickAnswerTop: {
      ja: {
        question: 'Skyvernはローカルモデルで動きますか？',
        answer: 'はい。公式文書にOllamaの手順があります。モデルは自分で動かし、画像を読めるモデルでのみ視覚対応を有効にします。',
        bullets: [
          'AGPL-3.0のコードを自己ホストできます。',
          'Ollama対応。視覚対応は既定でオフです。',
          'クラウドは月額29ドル(米ドル)からです。',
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
        label: 'Skyvernを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Skyvernとは',
        anchor: 'what-is-skyvern',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '主な機能',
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
            text: 'Skyvernは、文章の指示に従い言語モデルでブラウザを操作してクリックや入力、データ抽出を行うエージェントです。',
          },
          {
            type: 'plain-terms',
            text: '請求書のダウンロードなどWebの作業を普通の言葉で伝えると、サイトを代わりにたどります。',
          },
        ],
        items: [
          '保守状況:バージョン1.0.59は2026年12月19日に[公開](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59)され、停滞の警告は付きません。',
          'ローカルモデル:OllamaとOpenAI互換サーバーが文書化されています。',
          '自己ホストの制限:ボット対策機能はマネージドクラウドのみと公式は述べています。',
          'テレメトリ:基本の利用統計は初期状態で有効です。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Skyvernを導入する前に',
        content: [
          '**初回起動の前にモデル設定とテレメトリを決めてください。**',
        ],
        items: [
          '視覚:Ollamaでは`OLLAMA_SUPPORTS_VISION`の[既定値はfalse](https://www.skyvern.com/docs/self-hosted/llm-configuration)です。画像なしではページ要素だけを使い、精度が下がる場合があると文書にあります。',
          'テレメトリ:`SKYVERN_TELEMETRY=false`で利用統計を[停止](https://github.com/Skyvern-AI/skyvern)できます。',
          'Web画面:pipパッケージには含まれません。Docker Composeかソースコードを使います。',
          'ポート:[Composeファイル](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml)は8000と8080をlocalhostに限定せず公開します。ファイアウォールを確認してください。',
        ],
        note: '2026年12月25日時点の情報です。PromptQuorumはSkyvernを導入も検証もしていません。',
      },
      overview: {
        id: 'what-is-skyvern',
        title: 'Skyvernとは',
        content: [
          '**Skyvernはブラウザと、手順を計画して実行する言語モデルを組み合わせます。** 公式はPlaywright互換のSDKとノーコードのワークフロー作成機能と説明しています。',
          'READMEによると、ワークフローはタスク、ループ、データ抽出、ダウンロード、フォーム入力、認証をつなげられます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Docker ComposeやPythonで自己ホストするか、クラウドを使います。** ローカル画面は`localhost:8080`です。',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[skyvern.com](https://www.skyvern.com)',
          },
          {
            '項目': 'Docker',
            '入手先': '`docker compose up -d` (from a clone)',
          },
          {
            '項目': 'Pythonサーバー',
            '入手先': '`pip install "skyvern[server]"`',
          },
          {
            '項目': '起動',
            '入手先': '`skyvern quickstart`',
          },
          {
            '項目': 'ローカルモデル',
            '入手先': '`ENABLE_OLLAMA=true` / `OLLAMA_SUPPORTS_VISION=true`',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern), AGPL-3.0',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先': '[skyvern.com/privacy](https://www.skyvern.com/privacy)',
          },
          {
            '項目': '料金',
            '入手先': 'クラウド:Hobby 29ドル / Pro 149ドル(月額・米ドル)、14日間の試用',
          },
        ],
        note: 'サーバーにはPython 3.11〜3.13が必要で、WindowsではRustとVisual StudioのC++ビルドツールも要ります。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。クラウド料金は2026年12月25日時点。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**公開されている機能は自動化と連携を扱います。**',
        ],
        items: [
          '**自然言語の操作:** ページ上で実行、抽出、検証、質問のコマンドを使えます。',
          '**ワークフロー:** 手順の連結、ループ、ファイル解析、HTTPリクエスト。',
          '**モデル:** OpenAI、Anthropic、Gemini、Ollama、OpenRouter、OpenAI互換の接続先。',
          '**ライブ表示:** 動作中のブラウザを確認できます。',
          '**連携:** PythonとTypeScriptのSDK、MCP対応。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**自己ホストではサーバーは手元ですが、ページ内容の行き先はモデルで決まります。** クラウドのモデルは送られた内容を受け取り、ローカルのOllamaなら自分のハードウェアに留まります。',
          '2026年12月23日付の[クラウド規約](https://www.skyvern.com/terms)では、データが第三者のモデル提供者で処理され、セッションが記録され、匿名化データがモデル学習に使われる場合があり、除外は企業契約によるとされています。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**壊れやすいブラウザスクリプトを置き換えたい開発者。**',
          '**Dockerを運用でき**、モデルを自分で選べるチーム。',
          '**事前確認:** 自動化するサイトが許可しているか調べ、購入や送信は人が確認してください。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[Browser Use](/ja/power-local-llm/browser-use-review)',
            '概要': '実ブラウザを操作するPythonライブラリとCLI',
            '選ぶ場面': 'エージェントを自分でコードにしたい場合',
          },
          {
            'ツール': '[Nanobrowser](/ja/power-local-llm/nanobrowser-review)',
            '概要': '自分のブラウザで動くエージェント拡張機能',
            '選ぶ場面': 'サーバーより拡張機能がよい場合',
          },
          {
            'ツール': '[BrowserOS](/ja/power-local-llm/browseros-review)',
            '概要': 'エージェント内蔵のデスクトップブラウザ',
            '選ぶ場面': 'サービスではなくブラウザ一式が欲しい場合',
          },
        ],
        note: '成功率は比較していません。ご自身の作業で試し、各ライセンスを確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Skyvernは無料ですか？',
            a: 'AGPL-3.0のコードは購読なしで自己ホストできます。モデルAPIやハードウェアの費用は別です。クラウドは有料で14日間の試用があります。',
          },
          {
            q: 'Ollamaで使えますか？',
            a: 'はい。ENABLE_OLLAMA=trueにしてモデルを選びます。画像を読めるモデルでのみOLLAMA_SUPPORTS_VISIONを有効にします。',
          },
          {
            q: '自己ホスト版はクラウドと同じですか？',
            a: 'いいえ。公式によると、ボット対策はマネージドクラウドのみです。',
          },
          {
            q: '会社はどこにありますか？',
            a: '規約にはSkyvernとして事業を行うIkonomos Inc.とあり、デラウェア州法が適用されます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Dockerを扱え、自己ホストのブラウザエージェントを求める開発者には試す価値があります。ローカルモデルなら画像を読めるものを選んで視覚対応を有効にしないと、複雑なページで結果が弱くなり得ます。不要ならテレメトリを切り、信頼できないネットワークにポートを公開しないでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[skyvern.com](https://www.skyvern.com)(公式サイト)',
          '[README](https://github.com/Skyvern-AI/skyvern)(機能、導入、テレメトリ)',
          '[LLM configuration](https://www.skyvern.com/docs/self-hosted/llm-configuration)(Ollamaと視覚の設定)',
          '[Pricing](https://www.skyvern.com/pricing)(クラウド料金)',
          '[Terms of Service](https://www.skyvern.com/terms)(2026年12月23日)',
          '[docker-compose.yml](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml)(ポートと設定)',
          '[v1.0.59](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59)(2026年12月19日公開)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Browser Use Review](/ja/power-local-llm/browser-use-review)(Pythonのブラウザエージェント)',
          '[Browser MCP Review](/ja/power-local-llm/browser-mcp-review)(MCPによるブラウザ操作)',
          '[Ollama Review](/ja/power-local-llm/ollama-review)(ローカルモデルサーバー)',
          '[ローカルAIソフトウェア一覧](/ja/directory)',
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
    title: 'Skyvern：云端或自托管的浏览器自动化代理',
    seoTitle: 'Skyvern：云端或自托管的浏览器自动化代理',
    intro: 'Skyvern 用语言模型自动完成浏览器任务。它在 [skyvern.com](https://www.skyvern.com) 以云服务出售,同时以 AGPL-3.0 代码发布供自行部署。接入 Ollama 时,[官方文档](https://www.skyvern.com/docs/self-hosted/llm-configuration) 中图像输入默认关闭,需自行开启。本文依据2026年12月25日读取的文档与代码;PromptQuorum 未安装或测试过 Skyvern。',
    metaDescription: 'Skyvern 是浏览器自动化代理，提供付费云服务和可自行运行的 AGPL-3.0 版本，并支持本地 Ollama 模型。',
    twitterDescription: 'Skyvern 是浏览器自动化代理，提供付费云服务和可自行运行的 AGPL-3.0 版本，并支持本地 Ollama 模型。',
    audience: '想自动化网页任务、并清楚本地模型自托管方案实际行为的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Skyvern 评测',
    targetKeywords: [
      'skyvern',
      'skyvern 评测',
      'skyvern ollama',
      'skyvern 自托管',
      'skyvern 价格',
      '浏览器自动化智能体',
    ],
    current_models_mentioned: [
      'gemma4',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Skyvern 是浏览器自动化智能体,有付费云服务,也有可用 Docker Compose 或 Python 自行运行的 AGPL-3.0 版本。** **接本地 Ollama 模型时,不开启视觉支持就不会发送截图。**',
    quickAnswerTop: {
      zh: {
        question: 'Skyvern 能用本地模型吗？',
        answer: '可以,文档介绍了 Ollama。模型由你自己运行,只有能读图的模型才应开启视觉支持。',
        bullets: [
          'AGPL-3.0 代码可自托管。',
          '支持 Ollama,视觉默认关闭。',
          '云端套餐每月29美元起。',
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
        label: '安装 Skyvern 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Skyvern 是什么？',
        anchor: 'what-is-skyvern',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '主要功能',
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
            text: 'Skyvern 是按文字指令、借助语言模型在浏览器里点击、输入和提取数据的智能体。',
          },
          {
            type: 'plain-terms',
            text: '用日常语言描述网页任务,例如下载发票,它会代你在网站上操作。',
          },
        ],
        items: [
          '维护情况:1.0.59 版本于2026年12月19日[发布](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59),不适用停滞警告。',
          '本地模型:文档涵盖 Ollama 和 OpenAI 兼容服务器。',
          '自托管限制:项目称反机器人措施只在托管云中提供。',
          '遥测:基本使用统计默认开启。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Skyvern 之前',
        content: [
          '**首次运行前先设置模型选项和遥测。**',
        ],
        items: [
          '视觉:使用 Ollama 时 `OLLAMA_SUPPORTS_VISION` [默认为 false](https://www.skyvern.com/docs/self-hosted/llm-configuration);不发图像时只依据页面元素,文档称在复杂页面上可能降低准确度。',
          '遥测:设置 `SKYVERN_TELEMETRY=false` 可[关闭](https://github.com/Skyvern-AI/skyvern)使用统计。',
          '网页界面:pip 包不含界面,请用 Docker Compose 或源码。',
          '端口:[Compose 文件](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml) 发布 8000 和 8080 端口且未限定本机,请检查防火墙。',
        ],
        note: '信息读取于2026年12月25日;PromptQuorum 未安装或测试过 Skyvern。',
      },
      overview: {
        id: 'what-is-skyvern',
        title: 'Skyvern 是什么？',
        content: [
          '**Skyvern 把浏览器和负责规划、执行步骤的语言模型结合起来。** 项目称其提供兼容 Playwright 的 SDK 和无代码工作流编辑器。',
          'README 称工作流可串联任务、循环、数据提取、文件下载、表单填写和身份验证。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可用 Docker Compose 或 Python 自托管,也可用云服务。** 本地界面在 `localhost:8080`。',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官方网站',
            '获取方式': '[skyvern.com](https://www.skyvern.com)',
          },
          {
            '项目': 'Docker',
            '获取方式': '`docker compose up -d` (from a clone)',
          },
          {
            '项目': 'Python 服务器',
            '获取方式': '`pip install "skyvern[server]"`',
          },
          {
            '项目': '启动',
            '获取方式': '`skyvern quickstart`',
          },
          {
            '项目': '本地模型',
            '获取方式': '`ENABLE_OLLAMA=true` / `OLLAMA_SUPPORTS_VISION=true`',
          },
          {
            '项目': '源代码',
            '获取方式': '[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern), AGPL-3.0',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[skyvern.com/privacy](https://www.skyvern.com/privacy)',
          },
          {
            '项目': '价格',
            '获取方式': '云端:Hobby 每月29美元 / Pro 每月149美元,试用14天',
          },
        ],
        note: '服务器需要 Python 3.11 至 3.13;Windows 还需 Rust 和 Visual Studio C++ 构建工具。云端价格读取于2026年12月25日;自托管另有模型费用或硬件成本。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**文档列出的功能涵盖自动化与集成。**',
        ],
        items: [
          '**自然语言操作:** 在页面上执行、提取、校验和提问的命令。',
          '**工作流:** 串联步骤、循环、文件解析和 HTTP 请求。',
          '**模型:** OpenAI、Anthropic、Gemini、Ollama、OpenRouter 和 OpenAI 兼容接口。',
          '**实时画面:** 可观看浏览器运行。',
          '**集成:** Python 与 TypeScript SDK,支持 MCP。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**自托管时服务器在你这里,但页面内容去向由模型决定。** 云端模型会收到 Skyvern 发送的内容;本地 Ollama 模型则留在你的硬件上。',
          '2026年12月23日的[云服务条款](https://www.skyvern.com/terms) 称,数据可能由第三方模型提供方处理,会话可能被录制,匿名数据可能用于模型训练,退出需签企业协议。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想替换脆弱浏览器脚本**的开发者。',
          '**能运维 Docker** 并自行选择模型的团队。',
          '**先确认**所自动化的网站允许这样做,购买或提交操作应有人把关。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '工具',
          '定位',
          '适合选它的情况',
        ],
        rows: [
          {
            '工具': '[Browser Use](/zh/power-local-llm/browser-use-review)',
            '定位': '驱动真实浏览器的 Python 库和命令行',
            '适合选它的情况': '想自己编写智能体',
          },
          {
            '工具': '[Nanobrowser](/zh/power-local-llm/nanobrowser-review)',
            '定位': '在自己浏览器中运行智能体的扩展',
            '适合选它的情况': '更想用扩展而不是服务器',
          },
          {
            '工具': '[BrowserOS](/zh/power-local-llm/browseros-review)',
            '定位': '内置智能体的桌面浏览器',
            '适合选它的情况': '想要完整浏览器而非服务',
          },
        ],
        note: '我们没有比较成功率;请用自己的任务测试并核对各自许可证。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Skyvern 免费吗？',
            a: 'AGPL-3.0 代码可免订阅自托管;模型接口和硬件费用自付。云服务收费,有14天试用。',
          },
          {
            q: '支持 Ollama 吗？',
            a: '支持。设置 ENABLE_OLLAMA=true 并选择模型;仅对能读图的模型开启 OLLAMA_SUPPORTS_VISION。',
          },
          {
            q: '自托管版和云端版一样吗？',
            a: '不一样。项目称反机器人措施只在托管云提供。',
          },
          {
            q: '公司在哪里？',
            a: '条款写明 Ikonomos Inc.(以 Skyvern 名义经营),适用特拉华州法律。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你能运维 Docker、想要自托管浏览器智能体,Skyvern 值得一试。用本地模型时请选能读图的并开启视觉,否则在复杂页面上效果可能较弱。不需要遥测就关掉,也不要把端口暴露给不受信任的网络。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[skyvern.com](https://www.skyvern.com)(官方网站)',
          '[README](https://github.com/Skyvern-AI/skyvern)(功能、安装与遥测)',
          '[LLM configuration](https://www.skyvern.com/docs/self-hosted/llm-configuration)(Ollama 与视觉设置)',
          '[Pricing](https://www.skyvern.com/pricing)(云端套餐)',
          '[Terms of Service](https://www.skyvern.com/terms)(2026年12月23日)',
          '[docker-compose.yml](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml)(端口与设置)',
          '[v1.0.59](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59)(2026年12月19日发布)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Browser Use Review](/zh/power-local-llm/browser-use-review)(Python 浏览器智能体)',
          '[Browser MCP Review](/zh/power-local-llm/browser-mcp-review)(通过 MCP 控制浏览器)',
          '[Ollama Review](/zh/power-local-llm/ollama-review)(本地模型服务)',
          '[本地 AI 软件目录](/zh/directory)',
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
    title: 'Skyvern: وكيل أتمتة المتصفح سحابيًا أو ذاتيًا',
    seoTitle: 'Skyvern: وكيل أتمتة المتصفح سحابيًا أو ذاتيًا',
    intro: 'يؤتمت Skyvern المهام في متصفح الويب بواسطة نموذج لغوي. يُباع خدمةً سحابية على [skyvern.com](https://www.skyvern.com) ويُنشر برخصة AGPL-3.0 لتستضيفه بنفسك. عند ربطه بـ Ollama تبقي [الوثائق](https://www.skyvern.com/docs/self-hosted/llm-configuration) إدخال الصور معطلًا حتى تفعّله. تعتمد هذه المراجعة على وثائق وشيفرة قُرئت في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum برنامج Skyvern ولم يختبره.',
    metaDescription: 'Skyvern وكيل لأتمتة المتصفح بنسخة سحابية مدفوعة ونسخة AGPL-3.0 تشغّلها بنفسك، ويعمل مع نموذج Ollama محلي.',
    twitterDescription: 'Skyvern وكيل لأتمتة المتصفح بنسخة سحابية مدفوعة ونسخة AGPL-3.0 تشغّلها بنفسك، ويعمل مع نموذج Ollama محلي.',
    audience: 'مطورون يريدون أتمتة مهام الويب ومعرفة ما يفعله إعداد محلي مستضاف ذاتيًا فعلًا.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Skyvern',
    targetKeywords: [
      'skyvern',
      'مراجعة skyvern',
      'skyvern ollama',
      'استضافة skyvern ذاتيا',
      'أسعار skyvern',
      'وكيل متصفح ذكاء اصطناعي',
    ],
    current_models_mentioned: [
      'gemma4',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Skyvern وكيل لأتمتة المتصفح له خدمة سحابية مدفوعة ونسخة برخصة AGPL-3.0 تشغّلها بنفسك عبر Docker Compose أو Python.** **مع نموذج Ollama محلي لا يرسل لقطات شاشة ما لم تضبط دعم الرؤية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Skyvern مع نموذج محلي؟',
        answer: 'نعم، تصف الوثائق Ollama. تشغّل النموذج بنفسك ولا تفعّل الرؤية إلا لنموذج يقرأ الصور.',
        bullets: [
          'شيفرة قابلة للاستضافة الذاتية برخصة AGPL-3.0.',
          'يدعم Ollama، والرؤية معطلة افتراضيًا.',
          'تبدأ خطط السحابة من 29 دولارًا شهريًا.',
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
        label: 'قبل تثبيت Skyvern',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Skyvern؟',
        anchor: 'what-is-skyvern',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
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
            text: 'Skyvern وكيل يستخدم نموذجًا لغويًا للنقر والكتابة واستخراج البيانات في المتصفح وفق تعليمات مكتوبة.',
          },
          {
            type: 'plain-terms',
            text: 'تصف مهمة على الويب بكلام عادي، مثل تنزيل الفواتير، فيتنقل في الموقع نيابة عنك.',
          },
        ],
        items: [
          'الصيانة: [صدر](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59) الإصدار 1.0.59 في 19 ديسمبر 2026، فلا ينطبق تحذير التوقف.',
          'النماذج المحلية: Ollama والخوادم المتوافقة مع OpenAI موثقة.',
          'قيد الاستضافة الذاتية: يقول المشروع إن إجراءات مكافحة الروبوتات في السحابة المُدارة فقط.',
          'القياس عن بُعد: إحصاءات الاستخدام الأساسية مفعّلة افتراضيًا.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Skyvern',
        content: [
          '**اضبط خيارات النموذج والقياس عن بُعد قبل التشغيل الأول.**',
        ],
        items: [
          'الرؤية: مع Ollama تكون `OLLAMA_SUPPORTS_VISION` [false افتراضيًا](https://www.skyvern.com/docs/self-hosted/llm-configuration)؛ وبدون صور يعتمد Skyvern على عناصر الصفحة فقط، ما قد يقلل الدقة وفق الوثائق.',
          'القياس: اضبط `SKYVERN_TELEMETRY=false` [لإيقاف](https://github.com/Skyvern-AI/skyvern) إحصاءات الاستخدام.',
          'واجهة الويب: حزمة pip لا تتضمنها؛ استخدم Docker Compose أو الشيفرة المصدرية.',
          'المنافذ: [ملف Compose](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml) ينشر المنفذين 8000 و8080 دون حصرهما في localhost، فتحقق من جدار الحماية.',
        ],
        note: 'قُرئت المعلومات في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum برنامج Skyvern ولم يختبره.',
      },
      overview: {
        id: 'what-is-skyvern',
        title: 'ما هو Skyvern؟',
        content: [
          '**يجمع Skyvern بين متصفح ونموذج لغوي يخطط للخطوات وينفذها.** يصفه المشروع بأنه SDK متوافق مع Playwright ومنشئ سير عمل دون برمجة.',
          'وفق README يربط سير العمل بين المهام والحلقات واستخراج البيانات والتنزيلات وملء النماذج والمصادقة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**استضفه عبر Docker Compose أو Python، أو استخدم السحابة.** تعمل الواجهة المحلية على `localhost:8080`.',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الموقع الرسمي',
            'كيفية الحصول عليه': '[skyvern.com](https://www.skyvern.com)',
          },
          {
            'الخيار': 'Docker',
            'كيفية الحصول عليه': '`docker compose up -d` (from a clone)',
          },
          {
            'الخيار': 'خادم Python',
            'كيفية الحصول عليه': '`pip install "skyvern[server]"`',
          },
          {
            'الخيار': 'التشغيل',
            'كيفية الحصول عليه': '`skyvern quickstart`',
          },
          {
            'الخيار': 'نموذج محلي',
            'كيفية الحصول عليه': '`ENABLE_OLLAMA=true` / `OLLAMA_SUPPORTS_VISION=true`',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern), AGPL-3.0',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[skyvern.com/privacy](https://www.skyvern.com/privacy)',
          },
          {
            'الخيار': 'السعر',
            'كيفية الحصول عليه': 'السحابة: Hobby بـ29 دولارًا وPro بـ149 دولارًا شهريًا، تجربة 14 يومًا',
          },
        ],
        note: 'يحتاج الخادم Python من 3.11 إلى 3.13، وعلى Windows أيضًا Rust وأدوات C++ من Visual Studio. قُرئت أسعار السحابة في 25 ديسمبر 2026؛ وللاستضافة الذاتية تكلفة نموذج أو عتاد.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**تغطي الميزات الموثقة الأتمتة والتكامل.**',
        ],
        items: [
          '**أوامر باللغة الطبيعية:** للتنفيذ والاستخراج والتحقق والسؤال على الصفحة.',
          '**سير العمل:** خطوات متسلسلة وحلقات وتحليل ملفات وطلبات HTTP.',
          '**النماذج:** OpenAI وAnthropic وGemini وOllama وOpenRouter ونقاط متوافقة مع OpenAI.',
          '**العرض المباشر:** يمكنك متابعة المتصفح أثناء العمل.',
          '**التكامل:** SDK للغتي Python وTypeScript ودعم MCP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**في الاستضافة الذاتية يكون الخادم لديك، لكن النموذج يحدد وجهة محتوى الصفحة.** النموذج السحابي يتلقى ما يرسله Skyvern، ونموذج Ollama المحلي يبقيه على عتادك.',
          'تنص [شروط السحابة](https://www.skyvern.com/terms) المؤرخة 23 ديسمبر 2026 على أن البيانات قد يعالجها مزودو نماذج من طرف ثالث، وقد تُسجَّل الجلسات، وقد تُستخدم بيانات مجهّلة في تدريب النماذج، مع إمكانية الانسحاب بعقد للمؤسسات.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مطورون** يستبدلون نصوص متصفح هشة.',
          '**فرق** تستطيع تشغيل Docker واختيار النموذج.',
          '**تحقق أولًا** من أن المواقع المؤتمتة تسمح بذلك، وأبقِ شخصًا يراجع عمليات الشراء والإرسال.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'ما هي',
          'اختره عندما',
        ],
        rows: [
          {
            'الأداة': '[Browser Use](/ar/power-local-llm/browser-use-review)',
            'ما هي': 'مكتبة Python وأداة سطر أوامر تقود متصفحًا حقيقيًا',
            'اختره عندما': 'تريد برمجة الوكيل بنفسك',
          },
          {
            'الأداة': '[Nanobrowser](/ar/power-local-llm/nanobrowser-review)',
            'ما هي': 'إضافة متصفح تشغّل وكلاء داخل متصفحك',
            'اختره عندما': 'تفضّل إضافة على خادم',
          },
          {
            'الأداة': '[BrowserOS](/ar/power-local-llm/browseros-review)',
            'ما هي': 'متصفح سطح مكتب بوكلاء مدمجين',
            'اختره عندما': 'تريد متصفحًا كاملًا لا خدمة',
          },
        ],
        note: 'لم نقارن معدلات النجاح؛ جرّب مهامك وتحقق من كل رخصة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Skyvern مجاني؟',
            a: 'يمكن استضافة شيفرة AGPL-3.0 ذاتيًا دون اشتراك، وتدفع تكلفة واجهة النموذج إن استخدمتها والعتاد. السحابة مدفوعة مع تجربة 14 يومًا.',
          },
          {
            q: 'هل يعمل مع Ollama؟',
            a: 'نعم. اضبط ENABLE_OLLAMA=true واختر نموذجًا، وفعّل OLLAMA_SUPPORTS_VISION فقط لنماذج تقرأ الصور.',
          },
          {
            q: 'هل النسخة المستضافة ذاتيًا مثل السحابة؟',
            a: 'لا. يقول المشروع إن إجراءات مكافحة الروبوتات متاحة في السحابة المُدارة فقط.',
          },
          {
            q: 'أين الشركة؟',
            a: 'تسمي الشروط شركة Ikonomos Inc. التي تعمل باسم Skyvern وتطبق قانون ولاية ديلاوير.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق Skyvern التجربة للمطورين الذين يريدون وكيل متصفح مستضافًا ذاتيًا ويستطيعون تشغيل Docker. مع نموذج محلي اختر نموذجًا يقرأ الصور وفعّل الرؤية، وإلا فتوقع نتائج أضعف على الصفحات المعقدة. أوقف القياس عن بُعد إن لم ترده، ولا تعرّض المنافذ لشبكات غير موثوقة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[skyvern.com](https://www.skyvern.com)، الموقع الرسمي.',
          '[README](https://github.com/Skyvern-AI/skyvern)، الميزات والإعداد والقياس.',
          '[LLM configuration](https://www.skyvern.com/docs/self-hosted/llm-configuration)، إعدادات Ollama والرؤية.',
          '[Pricing](https://www.skyvern.com/pricing)، خطط السحابة.',
          '[Terms of Service](https://www.skyvern.com/terms)، 23 ديسمبر 2026.',
          '[docker-compose.yml](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml)، المنافذ والإعدادات.',
          '[v1.0.59](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59)، إصدار 19 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Browser Use Review](/ar/power-local-llm/browser-use-review)، وكيل متصفح بلغة Python.',
          '[Browser MCP Review](/ar/power-local-llm/browser-mcp-review)، التحكم في المتصفح عبر MCP.',
          '[Ollama Review](/ar/power-local-llm/ollama-review)، خادم النماذج المحلي.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)',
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
    title: 'Skyvern: 클라우드·자체 호스팅 브라우저 에이전트',
    seoTitle: 'Skyvern: 클라우드·자체 호스팅 브라우저 에이전트',
    intro: 'Skyvern은 언어 모델로 브라우저 작업을 자동화합니다. [skyvern.com](https://www.skyvern.com)에서 클라우드 서비스로 판매되며 AGPL-3.0 코드는 직접 호스팅할 수 있습니다. Ollama를 연결하면 [공식 문서](https://www.skyvern.com/docs/self-hosted/llm-configuration)상 이미지 입력은 켜기 전까지 꺼져 있습니다. 2026년 12월 25일에 확인한 문서와 코드를 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Skyvern은 유료 클라우드와 직접 운영하는 AGPL-3.0 버전을 제공하는 브라우저 자동화 에이전트로, 로컬 Ollama 모델도 지원합니다.',
    twitterDescription: 'Skyvern은 유료 클라우드와 직접 운영하는 AGPL-3.0 버전을 제공하는 브라우저 자동화 에이전트로, 로컬 Ollama 모델도 지원합니다.',
    audience: '웹 작업을 자동화하면서 로컬 모델 셀프 호스팅이 실제로 무엇을 하는지 알고 싶은 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Skyvern 리뷰',
    targetKeywords: [
      'skyvern',
      'skyvern 리뷰',
      'skyvern ollama',
      'skyvern 셀프 호스팅',
      'skyvern 가격',
      '브라우저 자동화 에이전트',
    ],
    current_models_mentioned: [
      'gemma4',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Skyvern은 브라우저 자동화 에이전트로, 유료 클라우드와 Docker Compose나 Python으로 직접 실행하는 AGPL-3.0 버전이 있습니다.** **로컬 Ollama 모델에서는 비전 지원을 켜지 않으면 화면 캡처를 보내지 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Skyvern은 로컬 모델로 작동합니까?',
        answer: '예, 문서에 Ollama 방법이 있습니다. 모델은 직접 실행하며 이미지를 읽는 모델에서만 비전을 켜야 합니다.',
        bullets: [
          'AGPL-3.0 코드를 셀프 호스팅할 수 있습니다.',
          'Ollama 지원, 비전은 기본 꺼짐.',
          '클라우드 요금제는 월 29달러(USD)부터입니다.',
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
        label: 'Skyvern 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Skyvern란 무엇인가',
        anchor: 'what-is-skyvern',
      },
      {
        label: '다운로드 및 설치',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '누구에게 맞는가',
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
            text: 'Skyvern은 글로 쓴 지시에 따라 언어 모델로 브라우저에서 클릭, 입력, 데이터 추출을 하는 에이전트입니다.',
          },
          {
            type: 'plain-terms',
            text: '청구서 내려받기 같은 웹 작업을 평소 말로 설명하면 사이트를 대신 조작합니다.',
          },
        ],
        items: [
          '유지 관리: 버전 1.0.59가 2026년 12월 19일 [출시](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59)되어 방치 경고 대상이 아닙니다.',
          '로컬 모델: Ollama와 OpenAI 호환 서버가 문서화되어 있습니다.',
          '셀프 호스팅 한계: 프로젝트에 따르면 봇 방지 대응은 관리형 클라우드에만 있습니다.',
          '원격 측정: 기본 사용 통계가 기본으로 켜져 있습니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Skyvern 설치 전에 확인할 점',
        content: [
          '**첫 실행 전에 모델 설정과 원격 측정을 정하십시오.**',
        ],
        items: [
          '비전: Ollama에서는 `OLLAMA_SUPPORTS_VISION`이 [기본 false](https://www.skyvern.com/docs/self-hosted/llm-configuration)입니다. 이미지 없이 페이지 요소만 쓰면 복잡한 페이지에서 정확도가 떨어질 수 있다고 문서는 설명합니다.',
          '원격 측정: `SKYVERN_TELEMETRY=false`로 [사용 통계를 끌](https://github.com/Skyvern-AI/skyvern) 수 있습니다.',
          '웹 화면: pip 패키지에는 없습니다. Docker Compose나 소스 코드를 쓰십시오.',
          '포트: [Compose 파일](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml)은 8000과 8080을 localhost로 제한하지 않고 공개하므로 방화벽을 확인하십시오.',
        ],
        note: '2026년 12월 25일에 확인한 내용이며, PromptQuorum은 Skyvern을 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-skyvern',
        title: 'Skyvern란 무엇인가',
        content: [
          '**Skyvern은 브라우저와 단계를 계획해 실행하는 언어 모델을 결합합니다.** 프로젝트는 Playwright 호환 SDK와 노코드 워크플로 빌더라고 설명합니다.',
          'README에 따르면 워크플로는 작업, 반복, 데이터 추출, 파일 내려받기, 양식 입력, 인증을 연결합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 및 설치',
        content: [
          '**Docker Compose나 Python으로 직접 호스팅하거나 클라우드를 쓰십시오.** 로컬 화면은 `localhost:8080`에서 실행됩니다.',
        ],
        columns: [
          '항목',
          '얻는 방법',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '얻는 방법': '[skyvern.com](https://www.skyvern.com)',
          },
          {
            '항목': 'Docker',
            '얻는 방법': '`docker compose up -d` (from a clone)',
          },
          {
            '항목': 'Python 서버',
            '얻는 방법': '`pip install "skyvern[server]"`',
          },
          {
            '항목': '시작',
            '얻는 방법': '`skyvern quickstart`',
          },
          {
            '항목': '로컬 모델',
            '얻는 방법': '`ENABLE_OLLAMA=true` / `OLLAMA_SUPPORTS_VISION=true`',
          },
          {
            '항목': '소스 코드',
            '얻는 방법': '[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern), AGPL-3.0',
          },
          {
            '항목': '개인정보 처리방침',
            '얻는 방법': '[skyvern.com/privacy](https://www.skyvern.com/privacy)',
          },
          {
            '항목': '가격',
            '얻는 방법': '클라우드: Hobby 월 29달러 / Pro 월 149달러(USD), 14일 체험',
          },
        ],
        note: '서버에는 Python 3.11~3.13이 필요하고 Windows에서는 Rust와 Visual Studio C++ 빌드 도구도 필요합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 클라우드 요금은 2026년 12월 25일 기준입니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**문서에 나온 기능은 자동화와 연동을 다룹니다.**',
        ],
        items: [
          '**자연어 동작:** 페이지에서 실행, 추출, 검증, 질문 명령.',
          '**워크플로:** 단계 연결, 반복, 파일 분석, HTTP 요청.',
          '**모델:** OpenAI, Anthropic, Gemini, Ollama, OpenRouter, OpenAI 호환 엔드포인트.',
          '**실시간 보기:** 작업 중인 브라우저를 볼 수 있습니다.',
          '**연동:** Python·TypeScript SDK와 MCP 지원.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**셀프 호스팅하면 서버는 내 쪽에 있지만 페이지 내용의 도착지는 모델이 정합니다.** 클라우드 모델은 Skyvern이 보낸 내용을 받고, 로컬 Ollama 모델은 내 하드웨어에 남깁니다.',
          '2026년 12월 23일자 [클라우드 약관](https://www.skyvern.com/terms)은 데이터가 제3자 모델 제공업체에서 처리될 수 있고, 세션이 녹화될 수 있으며, 익명화된 데이터가 모델 학습에 쓰일 수 있고 제외는 기업 계약으로 가능하다고 밝힙니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 맞는가',
        items: [
          '**깨지기 쉬운 브라우저 스크립트를 바꾸려는 개발자.**',
          '**Docker를 운영할 수 있고** 모델을 직접 고르는 팀.',
          '**먼저 확인:** 자동화하는 사이트가 허용하는지 살피고, 결제와 제출은 사람이 확인하십시오.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '어떤 도구인가',
          '이럴 때 선택',
        ],
        rows: [
          {
            '도구': '[Browser Use](/ko/power-local-llm/browser-use-review)',
            '어떤 도구인가': '실제 브라우저를 조작하는 Python 라이브러리와 CLI',
            '이럴 때 선택': '에이전트를 직접 코드로 만들 때',
          },
          {
            '도구': '[Nanobrowser](/ko/power-local-llm/nanobrowser-review)',
            '어떤 도구인가': '내 브라우저에서 에이전트를 돌리는 확장 프로그램',
            '이럴 때 선택': '서버보다 확장을 선호할 때',
          },
          {
            '도구': '[BrowserOS](/ko/power-local-llm/browseros-review)',
            '어떤 도구인가': '에이전트가 내장된 데스크톱 브라우저',
            '이럴 때 선택': '서비스 대신 브라우저 전체를 원할 때',
          },
        ],
        note: '성공률은 비교하지 않았습니다. 직접 작업으로 시험하고 각 라이선스를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Skyvern은 무료입니까?',
            a: 'AGPL-3.0 코드는 구독 없이 직접 호스팅할 수 있으며, 모델 API와 하드웨어 비용은 본인 부담입니다. 클라우드는 유료이며 14일 체험이 있습니다.',
          },
          {
            q: 'Ollama에서 작동합니까?',
            a: '예. ENABLE_OLLAMA=true로 설정하고 모델을 고르며, 이미지를 읽는 모델에서만 OLLAMA_SUPPORTS_VISION을 켜십시오.',
          },
          {
            q: '셀프 호스팅 버전은 클라우드와 같습니까?',
            a: '아니요. 프로젝트에 따르면 봇 방지 대응은 관리형 클라우드에서만 제공됩니다.',
          },
          {
            q: '회사는 어디에 있습니까?',
            a: '약관은 Skyvern 상호로 영업하는 Ikonomos Inc.를 명시하며 델라웨어주 법을 적용합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Docker를 다룰 수 있고 셀프 호스팅 브라우저 에이전트를 원하는 개발자라면 시험해 볼 만합니다. 로컬 모델은 이미지를 읽는 것을 골라 비전을 켜지 않으면 복잡한 페이지에서 결과가 약할 수 있습니다. 원하지 않으면 원격 측정을 끄고, 신뢰할 수 없는 네트워크에 포트를 열지 마십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[skyvern.com](https://www.skyvern.com), 공식 웹사이트.',
          '[README](https://github.com/Skyvern-AI/skyvern), 기능, 설치, 원격 측정.',
          '[LLM configuration](https://www.skyvern.com/docs/self-hosted/llm-configuration), Ollama와 비전 설정.',
          '[Pricing](https://www.skyvern.com/pricing), 클라우드 요금제.',
          '[Terms of Service](https://www.skyvern.com/terms), 2026년 12월 23일.',
          '[docker-compose.yml](https://github.com/Skyvern-AI/skyvern/blob/main/docker-compose.yml), 포트와 설정.',
          '[v1.0.59](https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59), 2026년 12월 19일 출시.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Browser Use Review](/ko/power-local-llm/browser-use-review), Python 브라우저 에이전트.',
          '[Browser MCP Review](/ko/power-local-llm/browser-mcp-review), MCP를 통한 브라우저 제어.',
          '[Ollama Review](/ko/power-local-llm/ollama-review), 로컬 모델 서버.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
