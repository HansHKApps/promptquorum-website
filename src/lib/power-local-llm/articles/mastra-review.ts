// Mastra Review
// Slug: mastra-review
// Sources read 2026-12-25, no hands-on testing: mastra.ai (docs: studio auth, license, models, Ollama provider, CLI reference; pricing, terms, privacy, about),
// github.com/mastra-ai/mastra (README, LICENSE.md, release @mastra/core@1.91.0, advisory GHSA-8982-g8xm-3x5h, issue 28890). Pricing is vendor-billed USD SaaS.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://mastra.ai',
    nugget: {"angle": "TypeScript framework for agents, workflows and memory that can call local models", "fact": "Mastra is a TypeScript framework for agents, workflows and memory that can call local models, with a Studio interface and API routes.", "sourceUrl": "https://mastra.ai/docs/studio/auth", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Mastra Review: TypeScript Agent Framework for Local Models',
    seoTitle: 'Mastra Review: TypeScript Agent Framework for Local Models',
    intro: '[Mastra](https://mastra.ai) is a TypeScript framework for building AI agents and workflows, with a browser interface called Studio. It can use local models through LM Studio, Ollama or another OpenAI-compatible server. This review covers @mastra/core 1.91.0, released on 18 December 2026, and rests on the documentation and repository read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Mastra is a TypeScript framework for agents, workflows and memory that can call local models, with a Studio interface and API routes. Setup and limits.',
    twitterDescription: 'Mastra is a TypeScript framework for agents, workflows and memory that can call local models, with a Studio interface and API routes. Setup and limits.',
    audience: 'TypeScript developers who build agents and want to run models on their own hardware or a provider of their choice.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mastra review',
    targetKeywords: [
      'mastra review',
      'mastra',
      'mastra ollama',
      'mastra local models',
      'mastra telemetry',
      'mastra license',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mastra is a TypeScript framework for agents, workflows and memory that can call local models.** **Studio and the API routes are open until you set up authentication, so add it before others can reach the server.**',
    quickAnswerTop: {
      en: {
        question: 'Can Mastra run with local models?',
        answer: 'Yes. The documentation recommends LM Studio and accepts any OpenAI-compatible endpoint. Ollama works through a separate AI SDK provider package. The quickstart otherwise points new projects to cloud providers.',
        bullets: [
          'Core is Apache 2.0; enterprise features have their own license.',
          'Needs Node.js 22.13 or newer.',
          'Telemetry is on by default and can be switched off.',
          'Latest release reviewed: 1.91.0, dated 18 December 2026.',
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
        label: 'Before You Install Mastra',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Mastra?',
        anchor: 'what-is-mastra',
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
            text: 'Mastra is an open-source TypeScript framework for building agents, with optional paid hosting.',
          },
          {
            type: 'plain-terms',
            text: 'You write agents and workflows in TypeScript, try them in a browser interface and connect them to a local or cloud model.',
          },
        ],
        items: [
          'Price: the framework is free; the hosted platform starts at 0 dollars a month.',
          'Access: no login until you configure authentication.',
          'Telemetry: on by default; MASTRA_TELEMETRY_DISABLED turns it off.',
          'License: Apache 2.0 except the ee directories, which are source-available.',
          'Maintenance: release 1.91.0 is dated 18 December 2026, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on public sources read on 25 December 2026. PromptQuorum has not run Mastra, so reliability and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Mastra',
        content: '**Plan authentication and telemetry before you put a Mastra server on a network.**',
        items: [
          'Worth knowing first: without authentication, Studio and all API routes are publicly accessible, per the [documentation](https://mastra.ai/docs/studio/auth). Studio deployed on Mastra’s own platform gets a platform login by default.',
          'Known limit: a login configured only for Studio does not protect the API, the same page warns.',
          'Be careful: a high-severity [advisory](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) of 12 October 2026 covers older server and deployer versions; update before exposing a server.',
          'Alternatives: [LangGraph](/power-local-llm/langgraph-review), [CrewAI](/power-local-llm/crewai-review) or [Pydantic AI](/power-local-llm/pydantic-ai-review).',
          'What this page adds: access, telemetry, license split and local model setup in one place.',
        ],
        note: 'Read on 25 December 2026; these are the maker’s documents and public advisories, not test results.',
      },
      overview: {
        id: 'what-is-mastra',
        title: 'What Is Mastra?',
        content: [
          '**Mastra gives TypeScript developers agents, graph-based workflows, memory, evals and MCP support.** A development server offers Studio at localhost port 4111, where you can chat with agents and inspect runs.',
          'The company behind it is Kepler Software Inc., a Delaware corporation doing business as Mastra. The code is at [mastra-ai/mastra](https://github.com/mastra-ai/mastra).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**You create a Mastra project with npm; it is a developer framework, not a desktop app.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Create a project',
            'How to get it': '`npm create mastra@latest`',
          },
          {
            Option: 'Documentation',
            'How to get it': '[mastra.ai/docs](https://mastra.ai/docs)',
          },
          {
            Option: 'Models',
            'How to get it': '[mastra.ai/models](https://mastra.ai/models)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)',
          },
          {
            Option: 'Platform pricing',
            'How to get it': '[mastra.ai/pricing](https://mastra.ai/pricing)',
          },
        ],
        note: 'Version reviewed: @mastra/core 1.91.0, released on 18 December 2026 per GitHub. The repository also had commits on 25 December 2026. A terminal is required.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        itemHeadings: true,
        content: [
          '**You need Node.js and a model to call.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Node.js',
            'What the sources say': '22.13 or newer',
          },
          {
            Item: 'Language',
            'What the sources say': 'TypeScript',
          },
          {
            Item: 'Local model',
            'What the sources say': 'LM Studio, Ollama or an OpenAI-compatible API',
          },
          {
            Item: 'Ollama',
            'What the sources say': 'Needs the ollama-ai-provider-v2 package',
          },
          {
            Item: 'Framework price',
            'What the sources say': 'Free under Apache 2.0, except ee parts',
          },
          {
            Item: 'Platform price',
            'What the sources say': 'Free 0 dollars, Starter 25, Team 250 a month',
          },
        ],
        note: 'No RAM or VRAM minimum for Mastra itself was found; that depends on the model you run. Platform prices are in US dollars, with usage fees beyond the allowances.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Each item comes from the documentation; none was tested.**',
        ],
        items: [
          '**Agents and subagents.** An agent can delegate tasks to specialised agents.',
          '**Workflows.** Graph-based steps with branches, parallel runs and suspend-and-resume.',
          '**Memory.** Conversation history, semantic recall and observational memory.',
          '**MCP.** Connect to MCP servers or publish your own tools.',
          '**Studio.** A browser interface to chat with agents and view traces.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**According to the CLI reference, Mastra collects telemetry by default**, including OS, Mastra and Node.js versions, project identifiers and, with observability configured, token counts per model. It says no prompts or responses are sent in those token events.',
          'Set MASTRA_TELEMETRY_DISABLED before starting to opt out. The documentation notes the server events are not anonymous: a platform project ID is sent unhashed. Cloud models receive whatever your agents send them.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Do not expose a development server to the internet. Configure authentication for the API, not only for Studio, and check which production features need an enterprise license.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**TypeScript teams** that want agents and workflows in one framework.',
          '**Developers with local models** who can point Mastra at their own server.',
          '**Teams ready to secure a server** with authentication before deployment.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Local model quality.** How well tool calling works with a given local model was not checked.',
          '**Memory accuracy.** An open [user report](https://github.com/mastra-ai/mastra/issues/28890) says observational memory drops exact values from tool results.',
          '**Telemetry.** PromptQuorum did not inspect network traffic.',
          '**Enterprise terms.** Pricing for an enterprise license was not found.',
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
            Tool: '[LangGraph](/power-local-llm/langgraph-review)',
            License: 'MIT',
            'Key difference': 'Graph-based agent library from the LangChain team',
          },
          {
            Tool: '[CrewAI](/power-local-llm/crewai-review)',
            License: 'MIT',
            'Key difference': 'Python framework for teams of role-based agents',
          },
          {
            Tool: '[Pydantic AI](/power-local-llm/pydantic-ai-review)',
            License: 'MIT',
            'Key difference': 'Typed Python agent framework',
          },
        ],
        note: 'Licences as listed in the directory; none of these was tested against Mastra.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Mastra free?',
            a: 'The framework is free under Apache 2.0 outside the ee directories. Some enterprise features need a paid license in production, and hosting on the platform has paid plans.',
          },
          {
            q: 'Does Mastra work with Ollama?',
            a: 'Yes, through the ollama-ai-provider-v2 package. Model strings such as ollama/name do not resolve in the model router.',
          },
          {
            q: 'Can I turn telemetry off?',
            a: 'Yes, set MASTRA_TELEMETRY_DISABLED. The documentation says this covers the CLI, server and Studio analytics.',
          },
          {
            q: 'Is it open source?',
            a: 'Most of it is Apache 2.0. The code in ee directories is source-available and needs a license for production use.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mastra suits TypeScript developers who want agents, workflows and memory in one place and can run models locally. Before you deploy, add authentication to the API, decide on telemetry and check whether you use any enterprise feature.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mastra website](https://mastra.ai) — official site.',
          '[Studio authentication](https://mastra.ai/docs/studio/auth) — access behaviour without authentication.',
          '[CLI reference and telemetry](https://mastra.ai/reference/cli/mastra) — commands and telemetry.',
          '[Models documentation](https://mastra.ai/models) — model routing and local models.',
          '[License documentation](https://mastra.ai/docs/license) — Apache 2.0 and enterprise split.',
          '[Pricing](https://mastra.ai/pricing) — platform plans and fees.',
          '[Advisory GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — security advisory of 12 October 2026.',
          '[Release @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — release of 18 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LangGraph](/power-local-llm/langgraph-review) — Graph-based agent library from the LangChain team',
          '[CrewAI](/power-local-llm/crewai-review) — Python framework for teams of role-based agents',
          '[Pydantic AI](/power-local-llm/pydantic-ai-review) — Typed Python agent framework',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mastra Review: TypeScript Agent Framework for Local Models',
      description: 'Mastra is a TypeScript framework for agents, workflows and memory that can call local models, with a Studio interface and API routes. Setup and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/mastra-review',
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
          name: 'Mastra',
          url: 'https://mastra.ai',
          operatingSystem: 'macOS, Windows, Linux',
          license: 'Apache-2.0 (ee/ directories: Mastra Enterprise License)',
          softwareVersion: '1.91.0',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mastra-review',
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
          name: 'Mastra Review',
          item: 'https://www.promptquorum.com/power-local-llm/mastra-review',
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
    title: 'Mastra im Check: TypeScript-Agenten, lokal nutzbar',
    seoTitle: 'Mastra im Check: TypeScript-Agenten, lokal nutzbar',
    intro: '[Mastra](https://mastra.ai) ist ein TypeScript-Framework für KI-Agenten und Workflows mit einer Browser-Oberfläche namens Studio. Es kann lokale Modelle über LM Studio, Ollama oder einen anderen OpenAI-kompatiblen Server nutzen. Diese Rezension behandelt @mastra/core 1.91.0 vom 18. Dezember 2026 und beruht auf Dokumentation und Repository, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'Mastra ist ein TypeScript-Framework für Agenten, Workflows und Gedächtnis, das lokale Modelle aufrufen kann, mit Studio-Oberfläche und API-Routen.',
    twitterDescription: 'Mastra ist ein TypeScript-Framework für Agenten, Workflows und Gedächtnis, das lokale Modelle aufrufen kann, mit Studio-Oberfläche und API-Routen.',
    audience: 'TypeScript-Entwickler, die Agenten bauen und Modelle auf eigener Hardware oder bei einem Anbieter ihrer Wahl nutzen wollen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mastra rezension',
    targetKeywords: [
      'mastra rezension',
      'mastra',
      'mastra ollama',
      'mastra lokale modelle',
      'mastra telemetrie',
      'mastra lizenz',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mastra ist ein TypeScript-Framework für Agenten, Workflows und Gedächtnis, das lokale Modelle ansprechen kann.** **Studio und die API-Routen sind offen, bis Sie eine Authentifizierung einrichten; richten Sie sie ein, bevor andere den Server erreichen.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Mastra mit lokalen Modellen?',
        answer: 'Ja. Die Dokumentation empfiehlt LM Studio und akzeptiert jeden OpenAI-kompatiblen Endpunkt. Ollama läuft über ein eigenes AI-SDK-Anbieterpaket. Der Schnellstart verweist neue Projekte sonst auf Cloud-Anbieter.',
        bullets: [
          'Kern unter Apache 2.0; Enterprise-Funktionen mit eigener Lizenz.',
          'Benötigt Node.js 22.13 oder neuer.',
          'Telemetrie ist standardmäßig aktiv und abschaltbar.',
          'Geprüfte Version: 1.91.0 vom 18. Dezember 2026.',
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
        label: 'Vor der Installation von Mastra',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Mastra?',
        anchor: 'what-is-mastra',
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
            text: 'Mastra ist ein quelloffenes TypeScript-Framework für Agenten mit optionalem Bezahl-Hosting.',
          },
          {
            type: 'plain-terms',
            text: 'Sie schreiben Agenten und Workflows in TypeScript, probieren sie im Browser aus und verbinden sie mit einem lokalen oder Cloud-Modell.',
          },
        ],
        items: [
          'Preis: Das Framework ist kostenlos; die Plattform beginnt bei 0 Dollar im Monat.',
          'Zugriff: kein Login, bis Sie Authentifizierung einrichten.',
          'Telemetrie: standardmäßig an; MASTRA_TELEMETRY_DISABLED schaltet sie ab.',
          'Lizenz: Apache 2.0 außer den ee-Verzeichnissen, die nur quelloffen einsehbar sind.',
          'Pflege: Version 1.91.0 vom 18. Dezember 2026, daher keine Warnung wegen eines veralteten Projekts.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind öffentliche Quellen vom 25. Dezember 2026. PromptQuorum hat Mastra nicht ausgeführt; Zuverlässigkeit und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Mastra',
        content: '**Planen Sie Authentifizierung und Telemetrie, bevor ein Mastra-Server ins Netz kommt.**',
        items: [
          'Vorab wichtig: Ohne Authentifizierung sind Studio und alle API-Routen laut [Dokumentation](https://mastra.ai/docs/studio/auth) öffentlich zugänglich. Auf der Mastra-Plattform bekommt Studio standardmäßig einen Plattform-Login.',
          'Bekannte Grenze: Ein Login nur für Studio schützt laut derselben Seite die API nicht.',
          'Vorsicht: Eine [Sicherheitsmeldung](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) hoher Stufe vom 12. Oktober 2026 betrifft ältere Server- und Deployer-Versionen; vor der Freigabe aktualisieren.',
          'Alternativen: [LangGraph](/de/power-local-llm/langgraph-review), [CrewAI](/de/power-local-llm/crewai-review) oder [Pydantic AI](/de/power-local-llm/pydantic-ai-review).',
          'Was diese Seite ergänzt: Zugriff, Telemetrie, Lizenztrennung und lokale Modelle an einem Ort.',
        ],
        note: 'Gelesen am 25. Dezember 2026; es sind Herstellerdokumente und öffentliche Meldungen, keine Testergebnisse.',
      },
      overview: {
        id: 'what-is-mastra',
        title: 'Was ist Mastra?',
        content: [
          '**Mastra bietet TypeScript-Entwicklern Agenten, graphbasierte Workflows, Gedächtnis, Evals und MCP.** Der Entwicklungsserver stellt Studio auf localhost-Port 4111 bereit, wo Sie mit Agenten chatten und Läufe ansehen.',
          'Dahinter steht Kepler Software Inc., eine Gesellschaft aus Delaware, die als Mastra auftritt. Der Code liegt unter [mastra-ai/mastra](https://github.com/mastra-ai/mastra).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Download',
        itemHeadings: true,
        content: [
          '**Ein Mastra-Projekt erstellen Sie mit npm; es ist ein Entwickler-Framework, keine Desktop-App.**',
        ],
        columns: [
          'Weg',
          'So bekommst du es',
        ],
        rows: [
          {
            Weg: 'Projekt erstellen',
            'So bekommst du es': '`npm create mastra@latest`',
          },
          {
            Weg: 'Dokumentation',
            'So bekommst du es': '[mastra.ai/docs](https://mastra.ai/docs)',
          },
          {
            Weg: 'Modelle',
            'So bekommst du es': '[mastra.ai/models](https://mastra.ai/models)',
          },
          {
            Weg: 'Quellcode',
            'So bekommst du es': '[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)',
          },
          {
            Weg: 'Plattformpreise',
            'So bekommst du es': '[mastra.ai/pricing](https://mastra.ai/pricing)',
          },
        ],
        note: 'Geprüfte Version: @mastra/core 1.91.0, laut GitHub am 18. Dezember 2026 veröffentlicht; das Repository hatte auch am 25. Dezember 2026 Commits. Ein Terminal ist nötig. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Sie brauchen Node.js und ein Modell zum Ansprechen.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Node.js',
            'Laut Quellen': '22.13 oder neuer',
          },
          {
            Punkt: 'Sprache',
            'Laut Quellen': 'TypeScript',
          },
          {
            Punkt: 'Lokales Modell',
            'Laut Quellen': 'LM Studio, Ollama oder OpenAI-kompatible API',
          },
          {
            Punkt: 'Ollama',
            'Laut Quellen': 'Braucht das Paket ollama-ai-provider-v2',
          },
          {
            Punkt: 'Framework-Preis',
            'Laut Quellen': 'Kostenlos unter Apache 2.0, außer ee-Teile',
          },
          {
            Punkt: 'Plattformpreis',
            'Laut Quellen': '0, Starter 25, Team 250 Dollar monatlich',
          },
        ],
        note: 'Ein RAM- oder VRAM-Minimum für Mastra wurde nicht gefunden; das hängt vom Modell ab. Plattformpreise in US-Dollar, darüber fallen Nutzungsgebühren an.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt aus der Dokumentation; keiner wurde getestet.**',
        ],
        items: [
          '**Agenten und Subagenten.** Ein Agent kann Aufgaben an spezialisierte Agenten weitergeben.',
          '**Workflows.** Graphbasierte Schritte mit Verzweigungen, Parallelläufen und Anhalten und Fortsetzen.',
          '**Gedächtnis.** Gesprächsverlauf, semantischer Abruf und beobachtendes Gedächtnis.',
          '**MCP.** MCP-Server anbinden oder eigene Werkzeuge veröffentlichen.',
          '**Studio.** Browser-Oberfläche zum Chatten und Ansehen von Traces.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut CLI-Referenz sammelt Mastra standardmäßig Telemetrie**, darunter Betriebssystem, Mastra- und Node.js-Version, Projektkennungen und bei eingerichteter Beobachtbarkeit Token-Zahlen je Modell. Prompts oder Antworten würden in diesen Token-Ereignissen nicht gesendet.',
          'Zum Abschalten setzen Sie vor dem Start MASTRA_TELEMETRY_DISABLED. Laut Dokumentation sind die Serverereignisse nicht anonym: Eine Plattform-Projekt-ID wird ungehasht gesendet. Cloud-Modelle erhalten, was Ihre Agenten ihnen senden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Stellen Sie keinen Entwicklungsserver ins Internet. Sichern Sie die API selbst ab, nicht nur Studio, und prüfen Sie, welche Produktivfunktionen eine Enterprise-Lizenz brauchen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**TypeScript-Teams**, die Agenten und Workflows in einem Framework wollen.',
          '**Entwickler mit lokalen Modellen**, die Mastra auf den eigenen Server richten.',
          '**Teams**, die einen Server vor dem Einsatz mit Authentifizierung absichern.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Qualität lokaler Modelle.** Wie gut Werkzeugaufrufe mit einem lokalen Modell klappen, wurde nicht geprüft.',
          '**Genauigkeit des Gedächtnisses.** Eine offene [Nutzermeldung](https://github.com/mastra-ai/mastra/issues/28890) berichtet, dass das beobachtende Gedächtnis exakte Werte aus Werkzeugergebnissen verliert.',
          '**Telemetrie.** PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
          '**Enterprise-Konditionen.** Ein Preis für die Enterprise-Lizenz wurde nicht gefunden.',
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
            Tool: '[LangGraph](/de/power-local-llm/langgraph-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Graphbasierte Agentenbibliothek des LangChain-Teams',
          },
          {
            Tool: '[CrewAI](/de/power-local-llm/crewai-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Python-Framework für Teams rollenbasierter Agenten',
          },
          {
            Tool: '[Pydantic AI](/de/power-local-llm/pydantic-ai-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Typisiertes Python-Agentenframework',
          },
        ],
        note: 'Lizenzen laut Verzeichnis; keines davon wurde gegen Mastra getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Mastra kostenlos?',
            a: 'Außerhalb der ee-Verzeichnisse ist das Framework unter Apache 2.0 kostenlos. Manche Enterprise-Funktionen brauchen produktiv eine Bezahllizenz, das Hosting hat Bezahltarife.',
          },
          {
            q: 'Funktioniert Mastra mit Ollama?',
            a: 'Ja, über das Paket ollama-ai-provider-v2. Modellangaben wie ollama/name löst der Modell-Router nicht auf.',
          },
          {
            q: 'Kann ich Telemetrie abschalten?',
            a: 'Ja, mit MASTRA_TELEMETRY_DISABLED. Laut Dokumentation gilt das für CLI, Server und Studio-Analyse.',
          },
          {
            q: 'Ist es Open Source?',
            a: 'Der Großteil steht unter Apache 2.0. Code in ee-Verzeichnissen ist nur einsehbar und braucht produktiv eine Lizenz.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Mastra passt zu TypeScript-Entwicklern, die Agenten, Workflows und Gedächtnis an einem Ort wollen und Modelle lokal betreiben können. Sichern Sie vor dem Einsatz die API ab, entscheiden Sie über die Telemetrie und prüfen Sie, ob Sie Enterprise-Funktionen nutzen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Mastra-Website](https://mastra.ai) — offizielle Website.',
          '[Studio-Authentifizierung](https://mastra.ai/docs/studio/auth) — Zugriff ohne Authentifizierung.',
          '[CLI-Referenz und Telemetrie](https://mastra.ai/reference/cli/mastra) — Befehle und Telemetrie.',
          '[Modell-Dokumentation](https://mastra.ai/models) — Modell-Routing und lokale Modelle.',
          '[Lizenz-Dokumentation](https://mastra.ai/docs/license) — Apache 2.0 und Enterprise-Trennung.',
          '[Preise](https://mastra.ai/pricing) — Plattformtarife und Gebühren.',
          '[Sicherheitsmeldung GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — Sicherheitsmeldung vom 12. Oktober 2026.',
          '[Version @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — Version vom 18. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LangGraph](/de/power-local-llm/langgraph-review) — Graphbasierte Agentenbibliothek des LangChain-Teams',
          '[CrewAI](/de/power-local-llm/crewai-review) — Python-Framework für Teams rollenbasierter Agenten',
          '[Pydantic AI](/de/power-local-llm/pydantic-ai-review) — Typisiertes Python-Agentenframework',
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
    title: 'Mastra : framework d’agents TypeScript pour modèles locaux',
    seoTitle: 'Mastra : framework d’agents TypeScript pour modèles locaux',
    intro: '[Mastra](https://mastra.ai) est un framework TypeScript pour créer des agents IA et des workflows, avec une interface web appelée Studio. Il peut utiliser des modèles locaux via LM Studio, Ollama ou un autre serveur compatible OpenAI. Cet avis porte sur @mastra/core 1.91.0 du 18 décembre 2026, d’après la documentation et le dépôt lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Mastra est un framework TypeScript pour agents, workflows et mémoire qui peut appeler des modèles locaux, avec interface Studio et routes d’API.',
    twitterDescription: 'Mastra est un framework TypeScript pour agents, workflows et mémoire qui peut appeler des modèles locaux, avec interface Studio et routes d’API.',
    audience: 'Développeurs TypeScript qui créent des agents et veulent faire tourner des modèles sur leur matériel ou chez un fournisseur de leur choix.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis mastra',
    targetKeywords: [
      'avis mastra',
      'mastra',
      'mastra ollama',
      'mastra modèles locaux',
      'mastra télémétrie',
      'mastra licence',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mastra est un framework TypeScript pour agents, workflows et mémoire qui peut appeler des modèles locaux.** **Studio et les routes d’API sont ouverts tant que vous n’avez pas configuré l’authentification ; ajoutez-la avant que d’autres puissent joindre le serveur.**',
    quickAnswerTop: {
      fr: {
        question: 'Mastra fonctionne-t-il avec des modèles locaux ?',
        answer: 'Oui. La documentation recommande LM Studio et accepte tout point d’accès compatible OpenAI. Ollama passe par un paquet fournisseur AI SDK séparé. Le démarrage rapide oriente sinon les nouveaux projets vers des fournisseurs cloud.',
        bullets: [
          'Cœur sous Apache 2.0 ; fonctions entreprise sous licence à part.',
          'Nécessite Node.js 22.13 ou plus.',
          'Télémétrie activée par défaut, désactivable.',
          'Version examinée : 1.91.0, du 18 décembre 2026.',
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
        label: 'Avant d’installer Mastra',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Mastra ?',
        anchor: 'what-is-mastra',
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
            text: 'Mastra est un framework TypeScript open source pour agents, avec un hébergement payant facultatif.',
          },
          {
            type: 'plain-terms',
            text: 'Vous écrivez agents et workflows en TypeScript, les essayez dans le navigateur et les reliez à un modèle local ou cloud.',
          },
        ],
        items: [
          'Prix : framework gratuit ; plateforme à partir de 0 dollar par mois.',
          'Accès : aucune connexion requise tant que l’authentification n’est pas configurée.',
          'Télémétrie : activée par défaut ; MASTRA_TELEMETRY_DISABLED la coupe.',
          'Licence : Apache 2.0, sauf les dossiers ee, au code seulement consultable.',
          'Maintenance : version 1.91.0 du 18 décembre 2026, donc pas d’alerte de projet abandonné.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur des sources publiques lues le 25 décembre 2026. PromptQuorum n’a pas exécuté Mastra ; fiabilité et vitesse non évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Mastra',
        content: '**Prévoyez l’authentification et la télémétrie avant de placer un serveur Mastra sur un réseau.**',
        items: [
          'À savoir d’abord : sans authentification, Studio et toutes les routes d’API sont accessibles publiquement, selon la [documentation](https://mastra.ai/docs/studio/auth). Sur la plateforme Mastra, Studio reçoit par défaut une connexion de la plateforme.',
          'Limite connue : une connexion configurée uniquement pour Studio ne protège pas l’API, avertit la même page.',
          'Prudence : un [avis de sécurité](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) de sévérité élevée du 12 octobre 2026 concerne d’anciennes versions du serveur et du déployeur ; mettez à jour avant exposition.',
          'Alternatives : [LangGraph](/fr/power-local-llm/langgraph-review), [CrewAI](/fr/power-local-llm/crewai-review) ou [Pydantic AI](/fr/power-local-llm/pydantic-ai-review).',
          'Apport de cette page : accès, télémétrie, double licence et modèles locaux réunis.',
        ],
        note: 'Lu le 25 décembre 2026 ; documents de l’éditeur et avis publics, pas des résultats de tests.',
      },
      overview: {
        id: 'what-is-mastra',
        title: 'Qu’est-ce que Mastra ?',
        content: [
          '**Mastra apporte aux développeurs TypeScript des agents, des workflows en graphe, de la mémoire, des évaluations et MCP.** Le serveur de développement propose Studio sur le port 4111 en localhost pour discuter avec les agents et inspecter les exécutions.',
          'L’éditeur est Kepler Software Inc., société du Delaware exerçant sous le nom Mastra. Le code est sur [mastra-ai/mastra](https://github.com/mastra-ai/mastra).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        itemHeadings: true,
        content: [
          '**Un projet Mastra se crée avec npm ; c’est un framework pour développeurs, pas une application de bureau.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Créer un projet',
            'Comment l’obtenir': '`npm create mastra@latest`',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[mastra.ai/docs](https://mastra.ai/docs)',
          },
          {
            Option: 'Modèles',
            'Comment l’obtenir': '[mastra.ai/models](https://mastra.ai/models)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)',
          },
          {
            Option: 'Tarifs plateforme',
            'Comment l’obtenir': '[mastra.ai/pricing](https://mastra.ai/pricing)',
          },
        ],
        note: 'Version examinée : @mastra/core 1.91.0, publiée le 18 décembre 2026 selon GitHub ; le dépôt comptait aussi des commits le 25 décembre 2026. Un terminal est requis. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Il faut Node.js et un modèle à appeler.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Node.js',
            'Selon les sources': '22.13 ou plus',
          },
          {
            'Élément': 'Langage',
            'Selon les sources': 'TypeScript',
          },
          {
            'Élément': 'Modèle local',
            'Selon les sources': 'LM Studio, Ollama ou API compatible OpenAI',
          },
          {
            'Élément': 'Ollama',
            'Selon les sources': 'Demande le paquet ollama-ai-provider-v2',
          },
          {
            'Élément': 'Prix du framework',
            'Selon les sources': 'Gratuit sous Apache 2.0, hors parties ee',
          },
          {
            'Élément': 'Prix plateforme',
            'Selon les sources': '0, Starter 25, Team 250 dollars par mois',
          },
        ],
        note: 'Aucun minimum de RAM ou de VRAM trouvé pour Mastra ; cela dépend du modèle. Prix plateforme en dollars US, avec frais d’usage au-delà des quotas.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point vient de la documentation ; aucun n’a été testé.**',
        ],
        items: [
          '**Agents et sous-agents.** Un agent peut déléguer à des agents spécialisés.',
          '**Workflows.** Étapes en graphe avec branches, parallélisme et suspension-reprise.',
          '**Mémoire.** Historique, rappel sémantique et mémoire d’observation.',
          '**MCP.** Se connecter à des serveurs MCP ou publier ses outils.',
          '**Studio.** Interface web pour discuter avec les agents et voir les traces.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la référence CLI, Mastra collecte de la télémétrie par défaut** : système, versions de Mastra et Node.js, identifiants de projet et, avec l’observabilité configurée, nombre de jetons par modèle. Elle indique qu’aucun prompt ni réponse n’est envoyé dans ces événements.',
          'Définissez MASTRA_TELEMETRY_DISABLED avant le démarrage pour refuser. La documentation précise que les événements serveur ne sont pas anonymes : un identifiant de projet de la plateforme est envoyé sans hachage. Les modèles cloud reçoivent ce que vos agents leur envoient.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'N’exposez pas un serveur de développement sur Internet. Protégez l’API elle-même, pas seulement Studio, et vérifiez quelles fonctions en production exigent une licence entreprise.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Équipes TypeScript** voulant agents et workflows dans un même framework.',
          '**Développeurs avec modèles locaux** pouvant pointer Mastra vers leur serveur.',
          '**Équipes prêtes à sécuriser** un serveur avant de le déployer.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des modèles locaux.** Le comportement des appels d’outils avec un modèle local n’a pas été vérifié.',
          '**Exactitude de la mémoire.** Un [signalement](https://github.com/mastra-ai/mastra/issues/28890) ouvert indique que la mémoire d’observation perd des valeurs exactes issues d’outils.',
          '**Télémétrie.** PromptQuorum n’a pas inspecté le trafic réseau.',
          '**Conditions entreprise.** Aucun prix de licence entreprise trouvé.',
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
            Outil: '[LangGraph](/fr/power-local-llm/langgraph-review)',
            Licence: 'MIT',
            'Différence principale': 'Bibliothèque d’agents en graphe de l’équipe LangChain',
          },
          {
            Outil: '[CrewAI](/fr/power-local-llm/crewai-review)',
            Licence: 'MIT',
            'Différence principale': 'Framework Python pour équipes d’agents à rôles',
          },
          {
            Outil: '[Pydantic AI](/fr/power-local-llm/pydantic-ai-review)',
            Licence: 'MIT',
            'Différence principale': 'Framework d’agents Python typé',
          },
        ],
        note: 'Licences telles que listées dans l’annuaire ; aucun n’a été testé face à Mastra.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Mastra est-il gratuit ?',
            a: 'Hors dossiers ee, le framework est gratuit sous Apache 2.0. Certaines fonctions entreprise demandent une licence payante en production, et la plateforme a des offres payantes.',
          },
          {
            q: 'Mastra fonctionne-t-il avec Ollama ?',
            a: 'Oui, via le paquet ollama-ai-provider-v2. Les chaînes du type ollama/nom ne sont pas résolues par le routeur.',
          },
          {
            q: 'Peut-on couper la télémétrie ?',
            a: 'Oui, avec MASTRA_TELEMETRY_DISABLED, qui couvre selon la documentation CLI, serveur et analyses Studio.',
          },
          {
            q: 'Est-ce open source ?',
            a: 'La majorité est sous Apache 2.0. Le code des dossiers ee est seulement consultable et exige une licence en production.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mastra convient aux développeurs TypeScript qui veulent agents, workflows et mémoire au même endroit et peuvent exécuter des modèles localement. Avant de déployer, protégez l’API, décidez pour la télémétrie et vérifiez si vous utilisez des fonctions entreprise.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site Mastra](https://mastra.ai) — site officiel.',
          '[Authentification de Studio](https://mastra.ai/docs/studio/auth) — accès sans authentification.',
          '[Référence CLI et télémétrie](https://mastra.ai/reference/cli/mastra) — commandes et télémétrie.',
          '[Documentation des modèles](https://mastra.ai/models) — routage et modèles locaux.',
          '[Documentation de licence](https://mastra.ai/docs/license) — Apache 2.0 et partie entreprise.',
          '[Tarifs](https://mastra.ai/pricing) — offres et frais de la plateforme.',
          '[Avis GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — avis de sécurité du 12 octobre 2026.',
          '[Version @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — version du 18 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[LangGraph](/fr/power-local-llm/langgraph-review) — Bibliothèque d’agents en graphe de l’équipe LangChain',
          '[CrewAI](/fr/power-local-llm/crewai-review) — Framework Python pour équipes d’agents à rôles',
          '[Pydantic AI](/fr/power-local-llm/pydantic-ai-review) — Framework d’agents Python typé',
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
    title: 'Mastra: agentes en TypeScript para modelos locales',
    seoTitle: 'Mastra: agentes en TypeScript para modelos locales',
    intro: '[Mastra](https://mastra.ai) es un framework TypeScript para crear agentes de IA y flujos de trabajo, con una interfaz web llamada Studio. Puede usar modelos locales mediante LM Studio, Ollama u otro servidor compatible con OpenAI. Esta reseña trata @mastra/core 1.91.0, del 18 de diciembre de 2026, según la documentación y el repositorio leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Mastra es un framework de TypeScript para agentes, flujos y memoria que puede llamar a modelos locales, con interfaz Studio y rutas de API.',
    twitterDescription: 'Mastra es un framework de TypeScript para agentes, flujos y memoria que puede llamar a modelos locales, con interfaz Studio y rutas de API.',
    audience: 'Desarrolladores TypeScript que crean agentes y quieren ejecutar modelos en su hardware o con el proveedor que elijan.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña mastra',
    targetKeywords: [
      'reseña mastra',
      'mastra',
      'mastra ollama',
      'mastra modelos locales',
      'mastra telemetría',
      'mastra licencia',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mastra es un framework TypeScript para agentes, flujos y memoria que puede llamar a modelos locales.** **Studio y las rutas de API están abiertos hasta que configures la autenticación; añádela antes de que otros puedan llegar al servidor.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Mastra con modelos locales?',
        answer: 'Sí. La documentación recomienda LM Studio y acepta cualquier punto compatible con OpenAI. Ollama funciona con un paquete de proveedor de AI SDK aparte. Por lo demás, el inicio rápido dirige los proyectos nuevos a proveedores en la nube.',
        bullets: [
          'Núcleo bajo Apache 2.0; funciones empresariales con licencia propia.',
          'Requiere Node.js 22.13 o superior.',
          'Telemetría activa por defecto y desactivable.',
          'Versión revisada: 1.91.0, del 18 de diciembre de 2026.',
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
        label: 'Antes de instalar Mastra',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Mastra?',
        anchor: 'what-is-mastra',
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
            text: 'Mastra es un framework TypeScript de código abierto para agentes, con alojamiento de pago opcional.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes agentes y flujos en TypeScript, los pruebas en el navegador y los conectas a un modelo local o en la nube.',
          },
        ],
        items: [
          'Precio: el framework es gratis; la plataforma empieza en 0 dólares al mes.',
          'Acceso: sin inicio de sesión hasta que configures la autenticación.',
          'Telemetría: activa por defecto; MASTRA_TELEMETRY_DISABLED la desactiva.',
          'Licencia: Apache 2.0 salvo los directorios ee, de código solo consultable.',
          'Mantenimiento: versión 1.91.0 del 18 de diciembre de 2026, sin aviso de proyecto abandonado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en fuentes públicas leídas el 25 de diciembre de 2026. PromptQuorum no lo ha ejecutado; fiabilidad y velocidad sin valorar.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Mastra',
        content: '**Planifica la autenticación y la telemetría antes de poner un servidor Mastra en una red.**',
        items: [
          'Conviene saber antes: sin autenticación, Studio y todas las rutas de la API son de acceso público, según la [documentación](https://mastra.ai/docs/studio/auth). En la plataforma de Mastra, Studio recibe por defecto un inicio de sesión propio.',
          'Límite conocido: un inicio de sesión configurado solo para Studio no protege la API, advierte la misma página.',
          'Cuidado: un [aviso de seguridad](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) de gravedad alta del 12 de octubre de 2026 afecta a versiones antiguas del servidor y del desplegador; actualiza antes de exponerlo.',
          'Alternativas: [LangGraph](/es/power-local-llm/langgraph-review), [CrewAI](/es/power-local-llm/crewai-review) o [Pydantic AI](/es/power-local-llm/pydantic-ai-review).',
          'Lo que añade esta página: acceso, telemetría, doble licencia y modelos locales en un sitio.',
        ],
        note: 'Leído el 25 de diciembre de 2026; son documentos del fabricante y avisos públicos, no resultados de pruebas.',
      },
      overview: {
        id: 'what-is-mastra',
        title: '¿Qué es Mastra?',
        content: [
          '**Mastra ofrece a desarrolladores TypeScript agentes, flujos en grafo, memoria, evaluaciones y MCP.** El servidor de desarrollo sirve Studio en el puerto 4111 de localhost para conversar con agentes y revisar ejecuciones.',
          'La empresa es Kepler Software Inc., sociedad de Delaware que opera como Mastra. El código está en [mastra-ai/mastra](https://github.com/mastra-ai/mastra).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**Un proyecto Mastra se crea con npm; es un framework para desarrolladores, no una app de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Crear un proyecto',
            'Cómo conseguirlo': '`npm create mastra@latest`',
          },
          {
            'Opción': 'Documentación',
            'Cómo conseguirlo': '[mastra.ai/docs](https://mastra.ai/docs)',
          },
          {
            'Opción': 'Modelos',
            'Cómo conseguirlo': '[mastra.ai/models](https://mastra.ai/models)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)',
          },
          {
            'Opción': 'Precios de la plataforma',
            'Cómo conseguirlo': '[mastra.ai/pricing](https://mastra.ai/pricing)',
          },
        ],
        note: 'Versión revisada: @mastra/core 1.91.0, publicada el 18 de diciembre de 2026 según GitHub; el repositorio también tuvo commits el 25 de diciembre de 2026. Hace falta un terminal. Precios en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        itemHeadings: true,
        content: [
          '**Necesitas Node.js y un modelo al que llamar.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Node.js',
            'Según las fuentes': '22.13 o superior',
          },
          {
            Elemento: 'Lenguaje',
            'Según las fuentes': 'TypeScript',
          },
          {
            Elemento: 'Modelo local',
            'Según las fuentes': 'LM Studio, Ollama o API compatible con OpenAI',
          },
          {
            Elemento: 'Ollama',
            'Según las fuentes': 'Requiere el paquete ollama-ai-provider-v2',
          },
          {
            Elemento: 'Precio del framework',
            'Según las fuentes': 'Gratis bajo Apache 2.0, salvo partes ee',
          },
          {
            Elemento: 'Precio plataforma',
            'Según las fuentes': '0, Starter 25, Team 250 dólares al mes',
          },
        ],
        note: 'No se halló un mínimo de RAM o VRAM para Mastra; depende del modelo. Precios de la plataforma en dólares, con cargos por uso fuera de los límites.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto sale de la documentación; ninguno se ha probado.**',
        ],
        items: [
          '**Agentes y subagentes.** Un agente puede delegar en agentes especializados.',
          '**Flujos.** Pasos en grafo con ramas, ejecución paralela y pausa y reanudación.',
          '**Memoria.** Historial, recuperación semántica y memoria de observación.',
          '**MCP.** Conecta servidores MCP o publica tus herramientas.',
          '**Studio.** Interfaz web para conversar con agentes y ver trazas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la referencia de la CLI, Mastra recoge telemetría por defecto**: sistema, versiones de Mastra y Node.js, identificadores de proyecto y, con la observabilidad configurada, tokens por modelo. Indica que en esos eventos no se envían prompts ni respuestas.',
          'Define MASTRA_TELEMETRY_DISABLED antes de arrancar para desactivarla. La documentación advierte que los eventos del servidor no son anónimos: un ID de proyecto de la plataforma se envía sin hash. Los modelos en la nube reciben lo que tus agentes les mandan.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No expongas un servidor de desarrollo a Internet. Protege la propia API, no solo Studio, y comprueba qué funciones en producción necesitan licencia empresarial.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Equipos TypeScript** que quieren agentes y flujos en un framework.',
          '**Desarrolladores con modelos locales** que pueden apuntar Mastra a su servidor.',
          '**Equipos dispuestos a proteger** un servidor antes de desplegarlo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de modelos locales.** No se comprobó cómo funcionan las llamadas a herramientas con un modelo local.',
          '**Precisión de la memoria.** Un [informe](https://github.com/mastra-ai/mastra/issues/28890) abierto indica que la memoria de observación pierde valores exactos de las herramientas.',
          '**Telemetría.** PromptQuorum no inspeccionó el tráfico de red.',
          '**Condiciones empresariales.** No se halló precio de la licencia empresarial.',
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
            Herramienta: '[LangGraph](/es/power-local-llm/langgraph-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Biblioteca de agentes en grafo del equipo de LangChain',
          },
          {
            Herramienta: '[CrewAI](/es/power-local-llm/crewai-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Framework Python para equipos de agentes con roles',
          },
          {
            Herramienta: '[Pydantic AI](/es/power-local-llm/pydantic-ai-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Framework de agentes Python tipado',
          },
        ],
        note: 'Licencias según el directorio; ninguno se probó frente a Mastra.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Mastra es gratis?',
            a: 'Fuera de los directorios ee, el framework es gratis bajo Apache 2.0. Algunas funciones empresariales exigen licencia de pago en producción y la plataforma tiene planes de pago.',
          },
          {
            q: '¿Funciona con Ollama?',
            a: 'Sí, con el paquete ollama-ai-provider-v2. Cadenas como ollama/nombre no las resuelve el enrutador.',
          },
          {
            q: '¿Puedo desactivar la telemetría?',
            a: 'Sí, con MASTRA_TELEMETRY_DISABLED; según la documentación cubre CLI, servidor y analítica de Studio.',
          },
          {
            q: '¿Es de código abierto?',
            a: 'La mayor parte es Apache 2.0. El código de ee solo es consultable y requiere licencia en producción.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Mastra encaja con desarrolladores TypeScript que quieren agentes, flujos y memoria en un solo sitio y pueden ejecutar modelos en local. Antes de desplegar, protege la API, decide sobre la telemetría y comprueba si usas funciones empresariales.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Mastra](https://mastra.ai) — sitio oficial.',
          '[Autenticación de Studio](https://mastra.ai/docs/studio/auth) — acceso sin autenticación.',
          '[Referencia de CLI y telemetría](https://mastra.ai/reference/cli/mastra) — comandos y telemetría.',
          '[Documentación de modelos](https://mastra.ai/models) — enrutado y modelos locales.',
          '[Documentación de licencia](https://mastra.ai/docs/license) — Apache 2.0 y parte empresarial.',
          '[Precios](https://mastra.ai/pricing) — planes y cargos de la plataforma.',
          '[Aviso GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — aviso de seguridad del 12 de octubre de 2026.',
          '[Versión @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — versión del 18 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[LangGraph](/es/power-local-llm/langgraph-review) — Biblioteca de agentes en grafo del equipo de LangChain',
          '[CrewAI](/es/power-local-llm/crewai-review) — Framework Python para equipos de agentes con roles',
          '[Pydantic AI](/es/power-local-llm/pydantic-ai-review) — Framework de agentes Python tipado',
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
    title: 'Mastra: agentes em TypeScript para modelos locais',
    seoTitle: 'Mastra: agentes em TypeScript para modelos locais',
    intro: '[Mastra](https://mastra.ai) é um framework TypeScript para criar agentes de IA e workflows, com uma interface web chamada Studio. Pode usar modelos locais via LM Studio, Ollama ou outro servidor compatível com OpenAI. Esta análise trata do @mastra/core 1.91.0, de 18 de dezembro de 2026, com base na documentação e no repositório lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'Mastra é um framework TypeScript para agentes, fluxos e memória que pode chamar modelos locais, com interface Studio e rotas de API.',
    twitterDescription: 'Mastra é um framework TypeScript para agentes, fluxos e memória que pode chamar modelos locais, com interface Studio e rotas de API.',
    audience: 'Desenvolvedores TypeScript que criam agentes e querem rodar modelos no próprio hardware ou no provedor que escolherem.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise mastra',
    targetKeywords: [
      'análise mastra',
      'mastra',
      'mastra ollama',
      'mastra modelos locais',
      'mastra telemetria',
      'mastra licença',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Mastra é um framework TypeScript para agentes, workflows e memória que pode chamar modelos locais.** **O Studio e as rotas de API ficam abertos até você configurar a autenticação; adicione-a antes que outros alcancem o servidor.**',
    quickAnswerTop: {
      pt: {
        question: 'O Mastra funciona com modelos locais?',
        answer: 'Sim. A documentação recomenda o LM Studio e aceita qualquer endpoint compatível com OpenAI. O Ollama funciona com um pacote de provedor do AI SDK à parte. No mais, o início rápido direciona projetos novos a provedores na nuvem.',
        bullets: [
          'Núcleo sob Apache 2.0; recursos corporativos com licença própria.',
          'Exige Node.js 22.13 ou mais recente.',
          'Telemetria ativa por padrão, mas pode ser desligada.',
          'Versão analisada: 1.91.0, de 18 de dezembro de 2026.',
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
        label: 'Antes de instalar o Mastra',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Mastra?',
        anchor: 'what-is-mastra',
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
            text: 'O Mastra é um framework TypeScript de código aberto para agentes, com hospedagem paga opcional.',
          },
          {
            type: 'plain-terms',
            text: 'Você escreve agentes e workflows em TypeScript, testa no navegador e os conecta a um modelo local ou na nuvem.',
          },
        ],
        items: [
          'Preço: o framework é grátis; a plataforma começa em 0 dólar por mês.',
          'Acesso: sem login até você configurar a autenticação.',
          'Telemetria: ativa por padrão; MASTRA_TELEMETRY_DISABLED desliga.',
          'Licença: Apache 2.0, exceto as pastas ee, com código apenas visível.',
          'Manutenção: versão 1.91.0 de 18 de dezembro de 2026, sem aviso de projeto parado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em fontes públicas lidas em 25 de dezembro de 2026. A PromptQuorum não executou o Mastra; confiabilidade e velocidade não avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Mastra',
        content: '**Planeje autenticação e telemetria antes de colocar um servidor Mastra em uma rede.**',
        items: [
          'Vale saber antes: sem autenticação, o Studio e todas as rotas da API ficam publicamente acessíveis, segundo a [documentação](https://mastra.ai/docs/studio/auth). Na plataforma da Mastra, o Studio recebe por padrão um login da plataforma.',
          'Limite conhecido: um login configurado só para o Studio não protege a API, alerta a mesma página.',
          'Atenção: um [aviso de segurança](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) de gravidade alta, de 12 de outubro de 2026, atinge versões antigas do servidor e do deployer; atualize antes de expor.',
          'Alternativas: [LangGraph](/pt/power-local-llm/langgraph-review), [CrewAI](/pt/power-local-llm/crewai-review) ou [Pydantic AI](/pt/power-local-llm/pydantic-ai-review).',
          'O que esta página acrescenta: acesso, telemetria, licença dupla e modelos locais em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; são documentos do fabricante e avisos públicos, não resultados de testes.',
      },
      overview: {
        id: 'what-is-mastra',
        title: 'O que é o Mastra?',
        content: [
          '**O Mastra oferece a desenvolvedores TypeScript agentes, workflows em grafo, memória, avaliações e MCP.** O servidor de desenvolvimento serve o Studio na porta 4111 do localhost para conversar com agentes e inspecionar execuções.',
          'A empresa é a Kepler Software Inc., de Delaware, que atua como Mastra. O código está em [mastra-ai/mastra](https://github.com/mastra-ai/mastra).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**Um projeto Mastra é criado com npm; é um framework para desenvolvedores, não um app de desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Criar um projeto',
            'Como obter': '`npm create mastra@latest`',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[mastra.ai/docs](https://mastra.ai/docs)',
          },
          {
            'Opção': 'Modelos',
            'Como obter': '[mastra.ai/models](https://mastra.ai/models)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)',
          },
          {
            'Opção': 'Preços da plataforma',
            'Como obter': '[mastra.ai/pricing](https://mastra.ai/pricing)',
          },
        ],
        note: 'Versão analisada: @mastra/core 1.91.0, publicada em 18 de dezembro de 2026 segundo o GitHub; o repositório também teve commits em 25 de dezembro de 2026. É necessário um terminal. Preços em dólares americanos. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        itemHeadings: true,
        content: [
          '**Você precisa do Node.js e de um modelo para chamar.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Node.js',
            'Segundo as fontes': '22.13 ou mais recente',
          },
          {
            Item: 'Linguagem',
            'Segundo as fontes': 'TypeScript',
          },
          {
            Item: 'Modelo local',
            'Segundo as fontes': 'LM Studio, Ollama ou API compatível com OpenAI',
          },
          {
            Item: 'Ollama',
            'Segundo as fontes': 'Precisa do pacote ollama-ai-provider-v2',
          },
          {
            Item: 'Preço do framework',
            'Segundo as fontes': 'Grátis sob Apache 2.0, exceto partes ee',
          },
          {
            Item: 'Preço da plataforma',
            'Segundo as fontes': '0, Starter 25, Team 250 dólares por mês',
          },
        ],
        note: 'Não achamos mínimo de RAM ou VRAM para o Mastra; depende do modelo. Preços da plataforma em dólares, com cobranças por uso acima dos limites.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem da documentação; nenhum foi testado.**',
        ],
        items: [
          '**Agentes e subagentes.** Um agente pode delegar a agentes especializados.',
          '**Workflows.** Passos em grafo com ramos, execução paralela e pausa e retomada.',
          '**Memória.** Histórico, recuperação semântica e memória de observação.',
          '**MCP.** Conecte servidores MCP ou publique suas ferramentas.',
          '**Studio.** Interface web para conversar com agentes e ver rastros.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a referência da CLI, o Mastra coleta telemetria por padrão**: sistema, versões do Mastra e do Node.js, identificadores de projeto e, com observabilidade configurada, tokens por modelo. Ela diz que nesses eventos não são enviados prompts nem respostas.',
          'Defina MASTRA_TELEMETRY_DISABLED antes de iniciar para desativar. A documentação avisa que os eventos do servidor não são anônimos: um ID de projeto da plataforma é enviado sem hash. Modelos na nuvem recebem o que seus agentes enviam.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não exponha um servidor de desenvolvimento à internet. Proteja a própria API, não só o Studio, e verifique quais recursos em produção exigem licença corporativa.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Equipes TypeScript** que querem agentes e workflows em um framework.',
          '**Desenvolvedores com modelos locais** que apontam o Mastra para o próprio servidor.',
          '**Equipes dispostas a proteger** um servidor antes de publicá-lo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade de modelos locais.** Não verificamos como as chamadas de ferramentas funcionam com um modelo local.',
          '**Precisão da memória.** Um [relato](https://github.com/mastra-ai/mastra/issues/28890) aberto diz que a memória de observação perde valores exatos das ferramentas.',
          '**Telemetria.** A PromptQuorum não inspecionou o tráfego de rede.',
          '**Condições corporativas.** Não achamos o preço da licença corporativa.',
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
            Ferramenta: '[LangGraph](/pt/power-local-llm/langgraph-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Biblioteca de agentes em grafo da equipe do LangChain',
          },
          {
            Ferramenta: '[CrewAI](/pt/power-local-llm/crewai-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Framework Python para equipes de agentes com papéis',
          },
          {
            Ferramenta: '[Pydantic AI](/pt/power-local-llm/pydantic-ai-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Framework de agentes Python tipado',
          },
        ],
        note: 'Licenças conforme o diretório; nenhum foi testado contra o Mastra.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Mastra é grátis?',
            a: 'Fora das pastas ee, o framework é grátis sob Apache 2.0. Alguns recursos corporativos exigem licença paga em produção, e a plataforma tem planos pagos.',
          },
          {
            q: 'Funciona com Ollama?',
            a: 'Sim, com o pacote ollama-ai-provider-v2. Strings como ollama/nome não são resolvidas pelo roteador.',
          },
          {
            q: 'Posso desligar a telemetria?',
            a: 'Sim, com MASTRA_TELEMETRY_DISABLED; segundo a documentação, vale para CLI, servidor e análises do Studio.',
          },
          {
            q: 'É de código aberto?',
            a: 'A maior parte é Apache 2.0. O código em ee é apenas visível e exige licença em produção.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Mastra serve a desenvolvedores TypeScript que querem agentes, workflows e memória em um só lugar e podem rodar modelos localmente. Antes de publicar, proteja a API, decida sobre a telemetria e verifique se usa recursos corporativos.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Mastra](https://mastra.ai) — site oficial.',
          '[Autenticação do Studio](https://mastra.ai/docs/studio/auth) — acesso sem autenticação.',
          '[Referência da CLI e telemetria](https://mastra.ai/reference/cli/mastra) — comandos e telemetria.',
          '[Documentação de modelos](https://mastra.ai/models) — roteamento e modelos locais.',
          '[Documentação de licença](https://mastra.ai/docs/license) — Apache 2.0 e parte corporativa.',
          '[Preços](https://mastra.ai/pricing) — planos e cobranças da plataforma.',
          '[Aviso GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — aviso de segurança de 12 de outubro de 2026.',
          '[Versão @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — versão de 18 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[LangGraph](/pt/power-local-llm/langgraph-review) — Biblioteca de agentes em grafo da equipe do LangChain',
          '[CrewAI](/pt/power-local-llm/crewai-review) — Framework Python para equipes de agentes com papéis',
          '[Pydantic AI](/pt/power-local-llm/pydantic-ai-review) — Framework de agentes Python tipado',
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
    title: 'Mastra：TypeScriptのエージェント基盤',
    seoTitle: 'Mastra：TypeScriptのエージェント基盤',
    intro: '[Mastra](https://mastra.ai)は、AIエージェントとワークフローを作るTypeScriptフレームワークで、Studioというブラウザ画面があります。LM StudioやOllamaなど、OpenAI互換サーバーのローカルモデルも使えます。本稿は2026年12月18日公開の@mastra/core 1.91.0を対象に、2026年12月25日に読んだ公式ドキュメントとリポジトリに基づきます。PromptQuorumは導入も検証もしていません。',
    metaDescription: 'MastraはエージェントやワークフローとメモリのためのTypeScriptフレームワークで、ローカルモデルを呼び出せ、StudioのUIとAPIルートを備えます。導入と制限を解説します。',
    twitterDescription: 'MastraはエージェントやワークフローとメモリのためのTypeScriptフレームワークで、ローカルモデルを呼び出せ、StudioのUIとAPIルートを備えます。導入と制限を解説します。',
    audience: '手元のハードウェアや好みの提供元でモデルを動かしながら、エージェントを作るTypeScript開発者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mastra レビュー',
    targetKeywords: [
      'mastra レビュー',
      'mastra',
      'mastra ollama',
      'mastra ローカルモデル',
      'mastra テレメトリ',
      'mastra ライセンス',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mastraは、ローカルモデルも呼び出せる、エージェント・ワークフロー・記憶のためのTypeScriptフレームワークです。** **認証を設定するまでStudioとAPIルートは開いた状態なので、他の人がサーバーに届く前に設定してください。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルモデルで使えますか？',
        answer: '使えます。公式はLM Studioを推奨し、OpenAI互換のエンドポイントも指定できます。Ollamaは別のAI SDK提供パッケージで利用します。クイックスタートは通常クラウド提供元を案内します。',
        bullets: [
          '中核はApache 2.0、企業向け機能は独自ライセンスです。',
          'Node.js 22.13以上が必要です。',
          'テレメトリは初期状態で有効で、無効化できます。',
          '確認した版は2026年12月18日の1.91.0です。',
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
        label: 'Mastraをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Mastraとは',
        anchor: 'what-is-mastra',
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
            text: 'Mastraはオープンソースのエージェント用TypeScriptフレームワークで、有料ホスティングは任意です。',
          },
          {
            type: 'plain-terms',
            text: 'TypeScriptでエージェントを書き、ブラウザで試して、ローカルかクラウドのモデルにつなぎます。',
          },
        ],
        items: [
          '価格：フレームワークは無料、プラットフォームは月0ドルから。',
          'アクセス：認証を設定するまでログインは不要です。',
          'テレメトリ：初期状態で有効。MASTRA_TELEMETRY_DISABLEDで停止します。',
          'ライセンス：eeディレクトリ（ソース公開のみ）を除きApache 2.0。',
          '保守状況：2026年12月18日の1.91.0があり、停滞の警告は不要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだ公開情報に基づきます。PromptQuorumは実行しておらず、信頼性と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mastraをインストールする前に',
        content: '**Mastraのサーバーをネットワークに置く前に、認証とテレメトリを決めてください。**',
        items: [
          '先に知っておきたい点：[ドキュメント](https://mastra.ai/docs/studio/auth)によると、認証がなければStudioとすべてのAPIルートは公開状態です。Mastraのプラットフォームに配置したStudioには、既定でプラットフォームのログインが付きます。',
          '既知の制限：Studioだけに認証を設定してもAPIは守られないと同じページが注意しています。',
          '注意：2026年10月12日の深刻度「高」の[勧告](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h)は、古いサーバーとデプロイヤーが対象です。公開前に更新してください。',
          '代替：[LangGraph](/ja/power-local-llm/langgraph-review)、[CrewAI](/ja/power-local-llm/crewai-review)、[Pydantic AI](/ja/power-local-llm/pydantic-ai-review)。',
          'このページの役割：アクセス、テレメトリ、ライセンス区分、ローカルモデルをまとめています。',
        ],
        note: '2026年12月25日時点の情報です。公式文書と公開勧告に基づき、検証結果ではありません。',
      },
      overview: {
        id: 'what-is-mastra',
        title: 'Mastraとは',
        content: [
          '**Mastraは、エージェント、グラフ型ワークフロー、記憶、評価、MCPをTypeScriptで提供します。** 開発サーバーはlocalhostの4111番でStudioを開き、エージェントとの会話や実行の確認ができます。',
          '開発元はデラウェア州法人のKepler Software Inc.で、Mastraの名で事業をしています。コードは[mastra-ai/mastra](https://github.com/mastra-ai/mastra)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**Mastraはnpmでプロジェクトを作る開発者向けフレームワークで、デスクトップアプリではありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'プロジェクト作成',
            '入手方法': '`npm create mastra@latest`',
          },
          {
            '項目': 'ドキュメント',
            '入手方法': '[mastra.ai/docs](https://mastra.ai/docs)',
          },
          {
            '項目': 'モデル',
            '入手方法': '[mastra.ai/models](https://mastra.ai/models)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)',
          },
          {
            '項目': 'プラットフォーム料金',
            '入手方法': '[mastra.ai/pricing](https://mastra.ai/pricing)',
          },
        ],
        note: '確認した版は@mastra/core 1.91.0で、GitHubによると2026年12月18日公開です。リポジトリには2026年12月25日のコミットもあります。ターミナルが必要です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        itemHeadings: true,
        content: [
          '**Node.jsと、呼び出すモデルが必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Node.js',
            '情報源の記載': '22.13以上',
          },
          {
            '項目': '言語',
            '情報源の記載': 'TypeScript',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': 'LM Studio、Ollama、OpenAI互換API',
          },
          {
            '項目': 'Ollama',
            '情報源の記載': 'ollama-ai-provider-v2が必要',
          },
          {
            '項目': 'フレームワーク料金',
            '情報源の記載': 'ee部分以外はApache 2.0で無料',
          },
          {
            '項目': 'プラットフォーム料金',
            '情報源の記載': '月0、Starter 25、Team 250ドル',
          },
        ],
        note: 'Mastra本体のRAMやVRAMの下限は見つからず、モデル次第です。料金は米ドルで、枠を超えると従量課金があります。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**各項目はドキュメントが出典で、いずれも未検証です。**',
        ],
        items: [
          '**エージェントとサブエージェント。** 専門エージェントに作業を任せられます。',
          '**ワークフロー。** 分岐、並列実行、中断と再開を持つグラフ型の手順です。',
          '**記憶。** 会話履歴、意味検索、観察型の記憶があります。',
          '**MCP。** MCPサーバーへの接続や、ツールの公開ができます。',
          '**Studio。** エージェントと会話し、トレースを見るブラウザ画面です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**CLIリファレンスによると、Mastraは初期状態でテレメトリを収集します。** OS、MastraとNode.jsの版、プロジェクト識別子、観測機能を設定した場合はモデル別のトークン数です。このトークン通知にプロンプトや回答は含まれないとされています。',
          '停止するには起動前にMASTRA_TELEMETRY_DISABLEDを設定します。サーバーの通知は匿名ではなく、プラットフォームのプロジェクトIDはハッシュ化せず送られると記載されています。クラウドモデルにはエージェントが送る内容が届きます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '開発サーバーをインターネットに公開しないでください。StudioだけでなくAPI自体を認証で保護し、本番で企業ライセンスが必要な機能を確認してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**エージェントとワークフローを一つの基盤で扱いたいTypeScriptチーム。**',
          '**自前サーバーのローカルモデルにつなげたい開発者。**',
          '**公開前に認証でサーバーを保護できるチーム。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**ローカルモデルの品質。** ツール呼び出しがどの程度動くかは確認していません。',
          '**記憶の正確さ。** [未解決の報告](https://github.com/mastra-ai/mastra/issues/28890)では、観察型記憶がツール結果の正確な値を落とすとされています。',
          '**テレメトリ。** PromptQuorumは通信を調べていません。',
          '**企業条件。** 企業ライセンスの価格は見つかりませんでした。',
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
            'ツール': '[LangGraph](/ja/power-local-llm/langgraph-review)',
            'ライセンス': 'MIT',
            '主な違い': 'LangChainチームのグラフ型エージェントライブラリ',
          },
          {
            'ツール': '[CrewAI](/ja/power-local-llm/crewai-review)',
            'ライセンス': 'MIT',
            '主な違い': '役割を持つエージェント群のPythonフレームワーク',
          },
          {
            'ツール': '[Pydantic AI](/ja/power-local-llm/pydantic-ai-review)',
            'ライセンス': 'MIT',
            '主な違い': '型付きのPythonエージェントフレームワーク',
          },
        ],
        note: 'ライセンスは一覧の記載に基づきます。いずれもMastraと比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '無料ですか？',
            a: 'eeディレクトリ以外はApache 2.0で無料です。一部の企業向け機能は本番で有料ライセンスが必要で、ホスティングには有料プランがあります。',
          },
          {
            q: 'Ollamaで使えますか？',
            a: 'ollama-ai-provider-v2を使えば可能です。ollama/名前の指定はルーターでは解決されません。',
          },
          {
            q: 'テレメトリは切れますか？',
            a: 'MASTRA_TELEMETRY_DISABLEDで切れます。CLI、サーバー、Studioの分析が対象と記載されています。',
          },
          {
            q: 'オープンソースですか？',
            a: '大部分はApache 2.0です。eeのコードはソース公開のみで、本番利用にはライセンスが必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Mastraは、エージェント・ワークフロー・記憶を一か所で扱い、モデルをローカルで動かしたいTypeScript開発者に向いています。公開前にAPIを保護し、テレメトリの扱いを決め、企業向け機能を使うか確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Mastra公式サイト](https://mastra.ai) — 公式サイト。',
          '[Studioの認証](https://mastra.ai/docs/studio/auth) — 認証がない場合のアクセス。',
          '[CLIリファレンスとテレメトリ](https://mastra.ai/reference/cli/mastra) — コマンドとテレメトリ。',
          '[モデルのドキュメント](https://mastra.ai/models) — モデル指定とローカルモデル。',
          '[ライセンスのドキュメント](https://mastra.ai/docs/license) — Apache 2.0と企業向けの区分。',
          '[料金](https://mastra.ai/pricing) — プランと料金。',
          '[勧告GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — 2026年10月12日の勧告。',
          '[リリース@mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — 2026年12月18日のリリース。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LangGraph](/ja/power-local-llm/langgraph-review) — LangChainチームのグラフ型エージェントライブラリ',
          '[CrewAI](/ja/power-local-llm/crewai-review) — 役割を持つエージェント群のPythonフレームワーク',
          '[Pydantic AI](/ja/power-local-llm/pydantic-ai-review) — 型付きのPythonエージェントフレームワーク',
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
    title: 'Mastra：支持本地模型的 TypeScript 智能体框架',
    seoTitle: 'Mastra：支持本地模型的 TypeScript 智能体框架',
    intro: '[Mastra](https://mastra.ai) 是一个用 TypeScript 构建 AI 智能体和工作流的框架，带有名为 Studio 的浏览器界面，可通过 LM Studio、Ollama 或其他兼容 OpenAI 的服务器使用本地模型。本文针对 2026年12月18日发布的 @mastra/core 1.91.0，依据 2026年12月25日查阅的官方文档和代码仓库；PromptQuorum 未安装或测试过它。',
    metaDescription: 'Mastra 是面向智能体、工作流和记忆的 TypeScript 框架，可调用本地模型，带有 Studio 界面和 API 路由。介绍部署与限制。',
    twitterDescription: 'Mastra 是面向智能体、工作流和记忆的 TypeScript 框架，可调用本地模型，带有 Studio 界面和 API 路由。介绍部署与限制。',
    audience: '使用 TypeScript 构建智能体、希望在自有硬件或自选提供方上运行模型的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mastra 评测',
    targetKeywords: [
      'mastra 评测',
      'mastra',
      'mastra ollama',
      'mastra 本地模型',
      'mastra 遥测',
      'mastra 许可证',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mastra 是一个可调用本地模型的 TypeScript 框架，用于构建智能体、工作流和记忆。** **在设置认证之前，Studio 和 API 路由是开放的，请在他人能访问服务器之前加上认证。**',
    quickAnswerTop: {
      zh: {
        question: 'Mastra 能用本地模型吗？',
        answer: '可以。文档推荐 LM Studio，也接受任何兼容 OpenAI 的端点。Ollama 需要单独的 AI SDK 提供方软件包。快速入门通常让新项目使用云端提供方。',
        bullets: [
          '核心为 Apache 2.0；企业功能另有许可证。',
          '需要 Node.js 22.13 或更高版本。',
          '遥测默认开启，可关闭。',
          '查阅版本为 2026年12月18日的 1.91.0。',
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
        label: '安装 Mastra 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Mastra 是什么？',
        anchor: 'what-is-mastra',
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
            text: 'Mastra 是开源的 TypeScript 智能体框架，付费托管为可选项。',
          },
          {
            type: 'plain-terms',
            text: '用 TypeScript 编写智能体和工作流，在浏览器里试用，并连接本地或云端模型。',
          },
        ],
        items: [
          '价格：框架免费；平台每月 0 美元起。',
          '访问：配置身份验证之前无需登录。',
          '遥测：默认开启，MASTRA_TELEMETRY_DISABLED 可关闭。',
          '许可证：除 ee 目录（仅源码可见）外为 Apache 2.0。',
          '维护：2026年12月18日发布 1.91.0，无需停更警告。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的公开资料。PromptQuorum 未运行过它，不评价可靠性和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Mastra 之前',
        content: '**在把 Mastra 服务器放到网络上之前，先安排好身份验证和遥测。**',
        items: [
          '需要先了解：据[文档](https://mastra.ai/docs/studio/auth)，未配置身份验证时 Studio 和全部 API 路由可公开访问。部署在 Mastra 平台上的 Studio 默认带有平台登录。',
          '已知限制：同一页面提醒，只给 Studio 配置登录并不能保护 API。',
          '注意：2026年10月12日的高危[安全公告](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h)涉及旧版服务器和部署器，对外开放前请先升级。',
          '替代方案：[LangGraph](/zh/power-local-llm/langgraph-review)、[CrewAI](/zh/power-local-llm/crewai-review) 或 [Pydantic AI](/zh/power-local-llm/pydantic-ai-review)。',
          '本页补充：访问控制、遥测、许可证划分和本地模型集中在一处。',
        ],
        note: '查阅日期为 2026年12月25日；内容来自官方文档和公开公告，并非测试结果。',
      },
      overview: {
        id: 'what-is-mastra',
        title: 'Mastra 是什么？',
        content: [
          '**Mastra 为 TypeScript 开发者提供智能体、图式工作流、记忆、评测和 MCP。** 开发服务器在 localhost 的 4111 端口提供 Studio，可与智能体对话并查看运行记录。',
          '背后公司为 Kepler Software Inc.，一家以 Mastra 名义经营的特拉华州公司。代码位于 [mastra-ai/mastra](https://github.com/mastra-ai/mastra)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        itemHeadings: true,
        content: [
          '**Mastra 项目用 npm 创建；它是面向开发者的框架，不是桌面应用。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '创建项目',
            '获取方法': '`npm create mastra@latest`',
          },
          {
            '项目': '文档',
            '获取方法': '[mastra.ai/docs](https://mastra.ai/docs)',
          },
          {
            '项目': '模型',
            '获取方法': '[mastra.ai/models](https://mastra.ai/models)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)',
          },
          {
            '项目': '平台价格',
            '获取方法': '[mastra.ai/pricing](https://mastra.ai/pricing)',
          },
        ],
        note: '查阅版本为 @mastra/core 1.91.0，GitHub 显示于 2026年12月18日发布；仓库在 2026年12月25日也有提交。需要终端。价格以美元计。',
      },
      requirements: {
        id: 'requirements',
        title: '使用条件',
        itemHeadings: true,
        content: [
          '**需要 Node.js 和一个可调用的模型。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'Node.js',
            '来源说明': '22.13 或更高',
          },
          {
            '项目': '语言',
            '来源说明': 'TypeScript',
          },
          {
            '项目': '本地模型',
            '来源说明': 'LM Studio、Ollama 或兼容 OpenAI 的 API',
          },
          {
            '项目': 'Ollama',
            '来源说明': '需要 ollama-ai-provider-v2 软件包',
          },
          {
            '项目': '框架价格',
            '来源说明': '除 ee 部分外 Apache 2.0 免费',
          },
          {
            '项目': '平台价格',
            '来源说明': '每月 0、Starter 25、Team 250 美元',
          },
        ],
        note: '未找到 Mastra 本身的内存或显存下限，取决于所运行的模型。平台价格以美元计，超出额度另收使用费。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下内容来自官方文档，均未经测试。**',
        ],
        items: [
          '**智能体与子智能体。** 智能体可把任务委派给专门的智能体。',
          '**工作流。** 支持分支、并行、暂停和恢复的图式步骤。',
          '**记忆。** 对话历史、语义召回和观察式记忆。',
          '**MCP。** 连接 MCP 服务器或发布自己的工具。',
          '**Studio。** 与智能体对话、查看追踪记录的浏览器界面。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据 CLI 参考文档，Mastra 默认收集遥测数据**，包括操作系统、Mastra 和 Node.js 版本、项目标识，以及在配置可观测性后按模型统计的令牌数；文档称这些令牌事件不发送提示词或回复。',
          '启动前设置 MASTRA_TELEMETRY_DISABLED 即可关闭。文档指出服务器事件并非匿名：平台项目 ID 会以未哈希形式发送。云端模型会收到智能体发送给它的内容。',
        ],
        callouts: [
          {
            type: 'note',
            text: '不要把开发服务器暴露到互联网。请为 API 本身配置身份验证，而不只是 Studio，并确认生产环境中哪些功能需要企业许可证。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**希望在一个框架里做智能体和工作流的 TypeScript 团队。**',
          '**能把 Mastra 指向自有服务器的本地模型开发者。**',
          '**部署前愿意用身份验证保护服务器的团队。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**本地模型效果。** 未核实某个本地模型的工具调用表现。',
          '**记忆准确性。** 一份未解决的[用户报告](https://github.com/mastra-ai/mastra/issues/28890)称观察式记忆会丢失工具结果中的精确数值。',
          '**遥测。** PromptQuorum 未检查网络流量。',
          '**企业条款。** 未找到企业许可证价格。',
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
            '工具': '[LangGraph](/zh/power-local-llm/langgraph-review)',
            '许可证': 'MIT',
            '主要区别': 'LangChain 团队的图式智能体库',
          },
          {
            '工具': '[CrewAI](/zh/power-local-llm/crewai-review)',
            '许可证': 'MIT',
            '主要区别': '按角色组队的 Python 智能体框架',
          },
          {
            '工具': '[Pydantic AI](/zh/power-local-llm/pydantic-ai-review)',
            '许可证': 'MIT',
            '主要区别': '带类型的 Python 智能体框架',
          },
        ],
        note: '许可证依据目录记录；这些工具均未与 Mastra 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Mastra 免费吗？',
            a: 'ee 目录以外按 Apache 2.0 免费。部分企业功能在生产环境需付费许可证，平台托管有付费方案。',
          },
          {
            q: '能配合 Ollama 使用吗？',
            a: '可以，使用 ollama-ai-provider-v2 软件包。ollama/名称 这类字符串无法被模型路由解析。',
          },
          {
            q: '能关闭遥测吗？',
            a: '可以，设置 MASTRA_TELEMETRY_DISABLED；文档称涵盖 CLI、服务器和 Studio 分析。',
          },
          {
            q: '它是开源的吗？',
            a: '大部分为 Apache 2.0。ee 目录代码仅源码可见，生产使用需要许可证。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Mastra 适合希望在一处处理智能体、工作流和记忆、并能在本地运行模型的 TypeScript 开发者。部署前请保护 API、决定如何处理遥测，并确认是否用到企业功能。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Mastra 官网](https://mastra.ai) — 官方网站。',
          '[Studio 身份验证](https://mastra.ai/docs/studio/auth) — 未配置身份验证时的访问情况。',
          '[CLI 参考与遥测](https://mastra.ai/reference/cli/mastra) — 命令与遥测。',
          '[模型文档](https://mastra.ai/models) — 模型路由与本地模型。',
          '[许可证文档](https://mastra.ai/docs/license) — Apache 2.0 与企业部分的划分。',
          '[价格](https://mastra.ai/pricing) — 平台方案与费用。',
          '[安全公告 GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — 2026年10月12日的安全公告。',
          '[版本 @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — 2026年12月18日的版本。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LangGraph](/zh/power-local-llm/langgraph-review) — LangChain 团队的图式智能体库',
          '[CrewAI](/zh/power-local-llm/crewai-review) — 按角色组队的 Python 智能体框架',
          '[Pydantic AI](/zh/power-local-llm/pydantic-ai-review) — 带类型的 Python 智能体框架',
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
    title: 'Mastra: إطار وكلاء بـ TypeScript للنماذج المحلية',
    seoTitle: 'Mastra: إطار وكلاء بـ TypeScript للنماذج المحلية',
    intro: '[Mastra](https://mastra.ai) إطار عمل TypeScript لبناء وكلاء الذكاء الاصطناعي وسير العمل، مع واجهة متصفح اسمها Studio. يمكنه استخدام نماذج محلية عبر LM Studio أو Ollama أو خادم آخر متوافق مع OpenAI. تتناول هذه المراجعة @mastra/core 1.91.0 الصادر في 18 ديسمبر 2026، استناداً إلى الوثائق والمستودع المقروءين في 25 ديسمبر 2026؛ ولم تثبّته PromptQuorum أو تختبره.',
    metaDescription: 'Mastra إطار TypeScript للوكلاء وسير العمل والذاكرة يستطيع استدعاء نماذج محلية، مع واجهة Studio ومسارات API. الإعداد والحدود.',
    twitterDescription: 'Mastra إطار TypeScript للوكلاء وسير العمل والذاكرة يستطيع استدعاء نماذج محلية، مع واجهة Studio ومسارات API. الإعداد والحدود.',
    audience: 'مطورو TypeScript الذين يبنون وكلاء ويريدون تشغيل النماذج على أجهزتهم أو لدى مزود يختارونه.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة mastra',
    targetKeywords: [
      'مراجعة mastra',
      'mastra',
      'mastra ollama',
      'mastra نماذج محلية',
      'mastra القياس عن بعد',
      'mastra الترخيص',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mastra إطار TypeScript للوكلاء وسير العمل والذاكرة يمكنه استدعاء نماذج محلية.** **تبقى واجهة Studio ومسارات API مفتوحة حتى تضبط المصادقة، فأضفها قبل أن يصل الآخرون إلى الخادم.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Mastra مع النماذج المحلية؟',
        answer: 'نعم. توصي الوثائق بـ LM Studio وتقبل أي نقطة متوافقة مع OpenAI. أما Ollama فيعمل عبر حزمة مزود منفصلة من AI SDK. ويوجّه البدء السريع المشاريع الجديدة عادة إلى مزودين سحابيين.',
        bullets: [
          'النواة برخصة Apache 2.0 ولميزات المؤسسات رخصة خاصة.',
          'يحتاج Node.js 22.13 أو أحدث.',
          'القياس عن بعد مفعّل افتراضياً ويمكن إيقافه.',
          'الإصدار المراجع 1.91.0 بتاريخ 18 ديسمبر 2026.',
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
        label: 'قبل تثبيت Mastra',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Mastra؟',
        anchor: 'what-is-mastra',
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
            text: 'Mastra إطار TypeScript مفتوح المصدر للوكلاء مع استضافة مدفوعة اختيارية.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب الوكلاء وسير العمل بلغة TypeScript وتجربها في المتصفح وتصلها بنموذج محلي أو سحابي.',
          },
        ],
        items: [
          'السعر: الإطار مجاني، والمنصة تبدأ من 0 دولار شهرياً.',
          'الوصول: لا تسجيل دخول حتى تضبط المصادقة.',
          'القياس عن بعد: مفعّل افتراضياً ويوقفه MASTRA_TELEMETRY_DISABLED.',
          'الترخيص: Apache 2.0 عدا مجلدات ee المتاحة للاطلاع فقط.',
          'الصيانة: الإصدار 1.91.0 بتاريخ 18 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد على مصادر عامة قُرئت في 25 ديسمبر 2026. لم تشغّله PromptQuorum، لذا لا تقييم للموثوقية أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Mastra',
        content: '**خطط للمصادقة والقياس عن بعد قبل وضع خادم Mastra على شبكة.**',
        items: [
          'يجدر معرفته أولاً: وفق [الوثائق](https://mastra.ai/docs/studio/auth) يكون Studio وكل مسارات API متاحين للعموم دون مصادقة. أما Studio المنشور على منصة Mastra فيحصل افتراضياً على تسجيل دخول المنصة.',
          'قيد معروف: تنبّه الصفحة نفسها إلى أن ضبط تسجيل الدخول لـ Studio وحده لا يحمي API.',
          'تنبيه: [إشعار أمني](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) بدرجة عالية بتاريخ 12 أكتوبر 2026 يخص إصدارات قديمة من الخادم وأداة النشر، فحدّث قبل الإتاحة.',
          'البدائل: [LangGraph](/ar/power-local-llm/langgraph-review) أو [CrewAI](/ar/power-local-llm/crewai-review) أو [Pydantic AI](/ar/power-local-llm/pydantic-ai-review).',
          'ما تضيفه هذه الصفحة: الوصول والقياس عن بعد وانقسام الترخيص والنماذج المحلية في مكان واحد.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026؛ وهي وثائق المطور وإشعارات عامة لا نتائج اختبار.',
      },
      overview: {
        id: 'what-is-mastra',
        title: 'ما هو Mastra؟',
        content: [
          '**يقدم Mastra لمطوري TypeScript الوكلاء وسير العمل على شكل رسم بياني والذاكرة والتقييمات وMCP.** ويعرض خادم التطوير Studio على المنفذ 4111 في localhost لمحادثة الوكلاء وفحص التنفيذ.',
          'الشركة هي Kepler Software Inc. المسجلة في ديلاوير وتعمل باسم Mastra. الشيفرة في [mastra-ai/mastra](https://github.com/mastra-ai/mastra).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُنشأ مشروع Mastra عبر npm، وهو إطار للمطورين لا تطبيق سطح مكتب.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'إنشاء مشروع',
            'كيفية الحصول عليه': '`npm create mastra@latest`',
          },
          {
            'الخيار': 'الوثائق',
            'كيفية الحصول عليه': '[mastra.ai/docs](https://mastra.ai/docs)',
          },
          {
            'الخيار': 'النماذج',
            'كيفية الحصول عليه': '[mastra.ai/models](https://mastra.ai/models)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)',
          },
          {
            'الخيار': 'أسعار المنصة',
            'كيفية الحصول عليه': '[mastra.ai/pricing](https://mastra.ai/pricing)',
          },
        ],
        note: 'الإصدار المراجع @mastra/core 1.91.0 الصادر في 18 ديسمبر 2026 وفق GitHub، وفي المستودع إيداعات بتاريخ 25 ديسمبر 2026. يلزم استخدام الطرفية. الأسعار بالدولار الأمريكي.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: [
          '**تحتاج إلى Node.js ونموذج تستدعيه.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Node.js',
            'ما تقوله المصادر': '22.13 أو أحدث',
          },
          {
            'البند': 'اللغة',
            'ما تقوله المصادر': 'TypeScript',
          },
          {
            'البند': 'نموذج محلي',
            'ما تقوله المصادر': 'LM Studio أو Ollama أو API متوافق مع OpenAI',
          },
          {
            'البند': 'Ollama',
            'ما تقوله المصادر': 'يتطلب حزمة ollama-ai-provider-v2',
          },
          {
            'البند': 'سعر الإطار',
            'ما تقوله المصادر': 'مجاني برخصة Apache 2.0 عدا أجزاء ee',
          },
          {
            'البند': 'سعر المنصة',
            'ما تقوله المصادر': '0 وStarter 25 وTeam 250 دولاراً شهرياً',
          },
        ],
        note: 'لم نجد حداً أدنى للذاكرة لإطار Mastra نفسه، فهو يعتمد على النموذج. أسعار المنصة بالدولار الأمريكي مع رسوم استخدام بعد الحصص.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**كل بند مصدره الوثائق ولم يُختبر أي منها.**',
        ],
        items: [
          '**الوكلاء والوكلاء الفرعيون.** يمكن لوكيل تفويض مهام لوكلاء متخصصين.',
          '**سير العمل.** خطوات على شكل رسم بياني مع تفرع وتوازٍ وإيقاف واستئناف.',
          '**الذاكرة.** سجل المحادثة والاسترجاع الدلالي وذاكرة الملاحظة.',
          '**MCP.** الاتصال بخوادم MCP أو نشر أدواتك.',
          '**Studio.** واجهة متصفح لمحادثة الوكلاء وعرض التتبعات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق مرجع سطر الأوامر يجمع Mastra بيانات القياس افتراضياً**: نظام التشغيل وإصداري Mastra وNode.js ومعرفات المشروع، وعدد الرموز لكل نموذج عند ضبط المراقبة. ويقول إن أحداث الرموز لا ترسل الأوامر أو الردود.',
          'اضبط MASTRA_TELEMETRY_DISABLED قبل التشغيل للإيقاف. وتذكر الوثائق أن أحداث الخادم ليست مجهولة: يُرسل معرف مشروع المنصة دون تجزئة. وتتلقى النماذج السحابية ما يرسله وكلاؤك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لا تعرض خادم التطوير على الإنترنت. احمِ API نفسها لا Studio فقط، وتحقق من ميزات الإنتاج التي تتطلب رخصة مؤسسات.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**فرق TypeScript** التي تريد الوكلاء وسير العمل في إطار واحد.',
          '**مطورو النماذج المحلية** القادرون على توجيه Mastra إلى خادمهم.',
          '**الفرق المستعدة لحماية** الخادم بالمصادقة قبل نشره.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة النماذج المحلية.** لم نتحقق من عمل استدعاء الأدوات مع نموذج محلي.',
          '**دقة الذاكرة.** [بلاغ](https://github.com/mastra-ai/mastra/issues/28890) مفتوح يقول إن ذاكرة الملاحظة تفقد القيم الدقيقة من نتائج الأدوات.',
          '**القياس عن بعد.** لم تفحص PromptQuorum حركة الشبكة.',
          '**شروط المؤسسات.** لم نجد سعر رخصة المؤسسات.',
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
            'الأداة': '[LangGraph](/ar/power-local-llm/langgraph-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'مكتبة وكلاء على شكل رسم بياني من فريق LangChain',
          },
          {
            'الأداة': '[CrewAI](/ar/power-local-llm/crewai-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'إطار Python لفرق وكلاء بأدوار',
          },
          {
            'الأداة': '[Pydantic AI](/ar/power-local-llm/pydantic-ai-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'إطار وكلاء Python بأنواع محددة',
          },
        ],
        note: 'التراخيص كما في الدليل؛ لم يُختبر أي منها مقارنة بـ Mastra.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Mastra مجاني؟',
            a: 'خارج مجلدات ee الإطار مجاني برخصة Apache 2.0. بعض ميزات المؤسسات تتطلب رخصة مدفوعة في الإنتاج، وللمنصة خطط مدفوعة.',
          },
          {
            q: 'هل يعمل مع Ollama؟',
            a: 'نعم عبر حزمة ollama-ai-provider-v2. ولا يحل الموجّه صيغاً مثل ollama/name.',
          },
          {
            q: 'هل يمكن إيقاف القياس عن بعد؟',
            a: 'نعم عبر MASTRA_TELEMETRY_DISABLED، ويشمل بحسب الوثائق سطر الأوامر والخادم وتحليلات Studio.',
          },
          {
            q: 'هل هو مفتوح المصدر؟',
            a: 'معظمه برخصة Apache 2.0. شيفرة ee متاحة للاطلاع وتحتاج رخصة للإنتاج.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Mastra مطوري TypeScript الذين يريدون الوكلاء وسير العمل والذاكرة في مكان واحد ويمكنهم تشغيل النماذج محلياً. قبل النشر احمِ API وقرر بشأن القياس عن بعد وتحقق من استخدامك ميزات المؤسسات.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Mastra](https://mastra.ai) — الموقع الرسمي.',
          '[مصادقة Studio](https://mastra.ai/docs/studio/auth) — الوصول دون مصادقة.',
          '[مرجع سطر الأوامر والقياس عن بعد](https://mastra.ai/reference/cli/mastra) — الأوامر والقياس عن بعد.',
          '[وثائق النماذج](https://mastra.ai/models) — توجيه النماذج والنماذج المحلية.',
          '[وثائق الترخيص](https://mastra.ai/docs/license) — انقسام Apache 2.0 ورخصة المؤسسات.',
          '[الأسعار](https://mastra.ai/pricing) — خطط المنصة ورسومها.',
          '[الإشعار GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — إشعار أمني بتاريخ 12 أكتوبر 2026.',
          '[الإصدار @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — إصدار 18 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[LangGraph](/ar/power-local-llm/langgraph-review) — مكتبة وكلاء على شكل رسم بياني من فريق LangChain',
          '[CrewAI](/ar/power-local-llm/crewai-review) — إطار Python لفرق وكلاء بأدوار',
          '[Pydantic AI](/ar/power-local-llm/pydantic-ai-review) — إطار وكلاء Python بأنواع محددة',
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
    title: 'Mastra: 로컬 모델용 TypeScript 에이전트 프레임워크',
    seoTitle: 'Mastra: 로컬 모델용 TypeScript 에이전트 프레임워크',
    intro: '[Mastra](https://mastra.ai)는 AI 에이전트와 워크플로를 만드는 TypeScript 프레임워크이며 Studio라는 브라우저 화면이 있습니다. LM Studio, Ollama 등 OpenAI 호환 서버를 통해 로컬 모델도 사용할 수 있습니다. 이 리뷰는 2026년 12월 18일에 나온 @mastra/core 1.91.0을 다루며 2026년 12월 25일에 확인한 공식 문서와 저장소를 근거로 합니다. PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Mastra는 에이전트, 워크플로, 메모리를 위한 TypeScript 프레임워크로 로컬 모델을 호출할 수 있으며 Studio 인터페이스와 API 경로를 제공합니다.',
    twitterDescription: 'Mastra는 에이전트, 워크플로, 메모리를 위한 TypeScript 프레임워크로 로컬 모델을 호출할 수 있으며 Studio 인터페이스와 API 경로를 제공합니다.',
    audience: '내 하드웨어나 원하는 제공자에서 모델을 돌리며 에이전트를 만드는 TypeScript 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mastra 리뷰',
    targetKeywords: [
      'mastra 리뷰',
      'mastra',
      'mastra ollama',
      'mastra 로컬 모델',
      'mastra 텔레메트리',
      'mastra 라이선스',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mastra는 로컬 모델도 호출할 수 있는 에이전트·워크플로·메모리용 TypeScript 프레임워크입니다.** **인증을 설정하기 전에는 Studio와 API 경로가 열려 있으므로, 다른 사람이 서버에 접근하기 전에 설정하세요.**',
    quickAnswerTop: {
      ko: {
        question: '로컬 모델로 사용할 수 있습니까?',
        answer: '가능합니다. 문서는 LM Studio를 권장하며 OpenAI 호환 엔드포인트도 받습니다. Ollama는 별도의 AI SDK 제공자 패키지를 씁니다. 그 밖에 빠른 시작은 새 프로젝트에 클라우드 제공자를 안내합니다.',
        bullets: [
          '핵심은 Apache 2.0, 기업 기능은 별도 라이선스입니다.',
          'Node.js 22.13 이상이 필요합니다.',
          '텔레메트리는 기본으로 켜져 있고 끌 수 있습니다.',
          '검토 버전은 2026년 12월 18일의 1.91.0입니다.',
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
        label: 'Mastra 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Mastra란?',
        anchor: 'what-is-mastra',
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
            text: 'Mastra는 에이전트용 오픈소스 TypeScript 프레임워크이며 유료 호스팅은 선택입니다.',
          },
          {
            type: 'plain-terms',
            text: 'TypeScript로 에이전트와 워크플로를 작성해 브라우저에서 시험하고 로컬이나 클라우드 모델에 연결합니다.',
          },
        ],
        items: [
          '가격: 프레임워크는 무료, 플랫폼은 월 0달러부터입니다.',
          '접근: 인증을 설정하기 전까지 로그인이 없습니다.',
          '텔레메트리: 기본 켜짐, MASTRA_TELEMETRY_DISABLED로 끕니다.',
          '라이선스: 소스 열람만 가능한 ee 디렉터리를 제외하고 Apache 2.0입니다.',
          '유지보수: 2026년 12월 18일의 1.91.0이 있어 방치 경고 대상이 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 공개 자료를 근거로 합니다. PromptQuorum은 실행하지 않아 안정성과 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mastra 설치 전에',
        content: '**Mastra 서버를 네트워크에 올리기 전에 인증과 텔레메트리를 정하십시오.**',
        items: [
          '먼저 알아둘 점: [문서](https://mastra.ai/docs/studio/auth)에 따르면 인증이 없으면 Studio와 모든 API 경로가 공개 상태입니다. Mastra 플랫폼에 배포한 Studio에는 기본으로 플랫폼 로그인이 붙습니다.',
          '알려진 제한: Studio에만 로그인을 설정해도 API는 보호되지 않는다고 같은 페이지가 경고합니다.',
          '주의: 2026년 10월 12일의 높음 등급 [보안 권고](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h)는 구버전 서버와 배포 도구가 대상이니 공개 전에 업데이트하십시오.',
          '대안: [LangGraph](/ko/power-local-llm/langgraph-review), [CrewAI](/ko/power-local-llm/crewai-review), [Pydantic AI](/ko/power-local-llm/pydantic-ai-review).',
          '이 페이지의 역할: 접근, 텔레메트리, 라이선스 구분, 로컬 모델을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일 확인 기준이며, 개발사 문서와 공개 권고일 뿐 시험 결과가 아닙니다.',
      },
      overview: {
        id: 'what-is-mastra',
        title: 'Mastra란?',
        content: [
          '**Mastra는 TypeScript 개발자에게 에이전트, 그래프형 워크플로, 메모리, 평가, MCP를 제공합니다.** 개발 서버는 localhost 4111 포트에서 Studio를 열어 에이전트와 대화하고 실행을 확인하게 합니다.',
          '운영사는 Mastra라는 이름으로 사업하는 델라웨어 법인 Kepler Software Inc.입니다. 코드는 [mastra-ai/mastra](https://github.com/mastra-ai/mastra)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**Mastra 프로젝트는 npm으로 만들며, 데스크톱 앱이 아닌 개발자용 프레임워크입니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '프로젝트 만들기',
            '받는 방법': '`npm create mastra@latest`',
          },
          {
            '항목': '문서',
            '받는 방법': '[mastra.ai/docs](https://mastra.ai/docs)',
          },
          {
            '항목': '모델',
            '받는 방법': '[mastra.ai/models](https://mastra.ai/models)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra)',
          },
          {
            '항목': '플랫폼 가격',
            '받는 방법': '[mastra.ai/pricing](https://mastra.ai/pricing)',
          },
        ],
        note: '검토 버전은 GitHub 기준 2026년 12월 18일에 나온 @mastra/core 1.91.0이며 저장소에는 2026년 12월 25일 커밋도 있습니다. 터미널이 필요합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 환경',
        itemHeadings: true,
        content: [
          '**Node.js와 호출할 모델이 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': 'Node.js',
            '출처 내용': '22.13 이상',
          },
          {
            '항목': '언어',
            '출처 내용': 'TypeScript',
          },
          {
            '항목': '로컬 모델',
            '출처 내용': 'LM Studio, Ollama, OpenAI 호환 API',
          },
          {
            '항목': 'Ollama',
            '출처 내용': 'ollama-ai-provider-v2 패키지 필요',
          },
          {
            '항목': '프레임워크 가격',
            '출처 내용': 'ee 부분 외 Apache 2.0 무료',
          },
          {
            '항목': '플랫폼 가격',
            '출처 내용': '월 0, Starter 25, Team 250달러',
          },
        ],
        note: 'Mastra 자체의 RAM·VRAM 최소치는 찾지 못했으며 모델에 따라 다릅니다. 플랫폼 가격은 미국 달러이며 한도를 넘으면 사용료가 붙습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**각 항목은 문서에서 가져왔으며 시험하지 않았습니다.**',
        ],
        items: [
          '**에이전트와 하위 에이전트.** 전문 에이전트에게 작업을 맡깁니다.',
          '**워크플로.** 분기, 병렬 실행, 중단과 재개가 있는 그래프형 단계입니다.',
          '**메모리.** 대화 기록, 의미 검색, 관찰형 메모리가 있습니다.',
          '**MCP.** MCP 서버에 연결하거나 도구를 공개합니다.',
          '**Studio.** 에이전트와 대화하고 추적을 보는 브라우저 화면입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**CLI 참조 문서에 따르면 Mastra는 기본적으로 텔레메트리를 수집합니다.** 운영체제, Mastra와 Node.js 버전, 프로젝트 식별자, 관측 기능을 설정한 경우 모델별 토큰 수입니다. 이 토큰 이벤트에는 프롬프트나 답변이 없다고 합니다.',
          '끄려면 시작 전에 MASTRA_TELEMETRY_DISABLED를 설정합니다. 문서는 서버 이벤트가 익명이 아니라고 밝힙니다. 플랫폼 프로젝트 ID는 해시 없이 전송됩니다. 클라우드 모델은 에이전트가 보내는 내용을 받습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발 서버를 인터넷에 공개하지 마십시오. Studio만이 아니라 API 자체에 인증을 걸고, 운영에서 기업 라이선스가 필요한 기능을 확인하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**에이전트와 워크플로를 한 프레임워크로 다루려는 TypeScript 팀.**',
          '**자체 서버의 로컬 모델에 연결하려는 개발자.**',
          '**배포 전에 인증으로 서버를 보호할 수 있는 팀.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**로컬 모델 품질.** 특정 로컬 모델의 도구 호출 동작은 확인하지 않았습니다.',
          '**메모리 정확도.** 미해결 [보고](https://github.com/mastra-ai/mastra/issues/28890)에 따르면 관찰형 메모리가 도구 결과의 정확한 값을 잃습니다.',
          '**텔레메트리.** PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다.',
          '**기업 조건.** 기업 라이선스 가격은 찾지 못했습니다.',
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
            '도구': '[LangGraph](/ko/power-local-llm/langgraph-review)',
            '라이선스': 'MIT',
            '주요 차이': 'LangChain 팀의 그래프형 에이전트 라이브러리',
          },
          {
            '도구': '[CrewAI](/ko/power-local-llm/crewai-review)',
            '라이선스': 'MIT',
            '주요 차이': '역할 기반 에이전트 팀을 위한 Python 프레임워크',
          },
          {
            '도구': '[Pydantic AI](/ko/power-local-llm/pydantic-ai-review)',
            '라이선스': 'MIT',
            '주요 차이': '타입이 지정된 Python 에이전트 프레임워크',
          },
        ],
        note: '라이선스는 디렉터리 기재 기준이며 Mastra와 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '무료입니까?',
            a: 'ee 디렉터리 밖은 Apache 2.0으로 무료입니다. 일부 기업 기능은 운영에서 유료 라이선스가 필요하며 호스팅에는 유료 요금제가 있습니다.',
          },
          {
            q: 'Ollama와 함께 쓸 수 있습니까?',
            a: 'ollama-ai-provider-v2 패키지로 가능합니다. ollama/이름 형식은 모델 라우터가 해석하지 않습니다.',
          },
          {
            q: '텔레메트리를 끌 수 있습니까?',
            a: 'MASTRA_TELEMETRY_DISABLED로 끌 수 있으며 문서상 CLI, 서버, Studio 분석에 적용됩니다.',
          },
          {
            q: '오픈소스입니까?',
            a: '대부분 Apache 2.0입니다. ee 코드는 열람만 가능하며 운영 사용에는 라이선스가 필요합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Mastra는 에이전트·워크플로·메모리를 한곳에서 다루고 모델을 로컬에서 돌리려는 TypeScript 개발자에게 맞습니다. 배포 전에 API를 보호하고 텔레메트리 처리를 정하며 기업 기능 사용 여부를 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Mastra 웹사이트](https://mastra.ai) — 공식 사이트.',
          '[Studio 인증](https://mastra.ai/docs/studio/auth) — 인증이 없을 때의 접근.',
          '[CLI 참조와 텔레메트리](https://mastra.ai/reference/cli/mastra) — 명령과 텔레메트리.',
          '[모델 문서](https://mastra.ai/models) — 모델 라우팅과 로컬 모델.',
          '[라이선스 문서](https://mastra.ai/docs/license) — Apache 2.0과 기업 부분 구분.',
          '[가격](https://mastra.ai/pricing) — 플랫폼 요금제와 비용.',
          '[보안 권고 GHSA-8982-g8xm-3x5h](https://github.com/mastra-ai/mastra/security/advisories/GHSA-8982-g8xm-3x5h) — 2026년 10월 12일 보안 권고.',
          '[릴리스 @mastra/core 1.91.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0) — 2026년 12월 18일 릴리스.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[LangGraph](/ko/power-local-llm/langgraph-review) — LangChain 팀의 그래프형 에이전트 라이브러리',
          '[CrewAI](/ko/power-local-llm/crewai-review) — 역할 기반 에이전트 팀을 위한 Python 프레임워크',
          '[Pydantic AI](/ko/power-local-llm/pydantic-ai-review) — 타입이 지정된 Python 에이전트 프레임워크',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
