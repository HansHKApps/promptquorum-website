// Tale Review (tale-review)
// Slug: tale-review
// Companion to: n8n-review, dify-ai-workflow-builder-review, openclaw-review, agent-zero-review
// Sources (all read 2026-12-25, no hands-on testing): tale.dev (home, pricing, privacy policy, terms of service), the tale-project/tale README and
// Releases page (v0.5.115, 2026-12-24), docs.tale.dev (install quickstart, local model tutorial, provider guide, data residency, agent runtimes).
// No imprint page exists (tale.dev/legal/imprint is a 404; footer lists none); privacy policy and terms name Ruler GmbH, Spiez, Switzerland.
// Prices: only CHF amounts billed by the vendor (EUR shown beside them on the pricing page), so no currency conversion in non-EN blocks. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://tale.dev',
    nugget: {
      angle: 'a local chat model does not make the workspace local',
      fact: 'The local model tutorial says a local chat provider only controls where chat requests go; embeddings, speech, tools and other providers use their own routes.',
      sourceUrl: 'https://docs.tale.dev/tutorials/admin/connect-local-provider.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Tale Review: A Local Model Does Not Make the Whole Workspace Local',
    seoTitle: 'Tale Review: A Local Model Covers Only Chat Requests',
    intro: 'Tale is an open-source project workspace where teams and AI agents share a task board, files and knowledge. It is made by Ruler GmbH in Spiez, Switzerland, and runs on your own Docker host or as a managed service. This review reflects the [Tale site](https://tale.dev), its README, documentation and release notes, read on 25 December 2026; version 0.5.115 was released on 24 December 2026. PromptQuorum has not installed or tested Tale.',
    metaDescription: 'Tale is an MIT-licensed workspace for teams and AI agents. Ollama, LM Studio or vLLM can serve its chat, but embeddings, tools and agents use other routes.',
    twitterDescription: 'Tale is an MIT-licensed workspace for teams and AI agents. Ollama, LM Studio or vLLM can serve its chat, but embeddings, tools and agents use other routes.',
    audience: 'Teams and self-hosters who want to know whether Tale can run on local models, what it needs to install, what it costs and where data can leave the network.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tale review',
    targetKeywords: [
      'tale review',
      'tale ai agent workspace',
      'tale.dev self-hosted',
      'tale local models ollama',
      'open source workspace for ai agents',
      'tale vs n8n',
    ],
    current_hardware_mentioned: [
      'Docker host',
      'Apple Silicon (ARM64)',
    ],
    leadAnswerBlock: '**Tale (version 0.5.115, released 24 December 2026) is an MIT-licensed workspace where people and AI agents work on the same tasks, hosted by you with Docker.** **It can point at a local model server, but according to its documentation that covers chat only, so check each data route before calling a setup private.**',
    quickAnswerTop: {
      en: {
        question: 'Can Tale run fully on local models?',
        answer: 'Only in part, according to its documentation. The local model tutorial names Ollama, LM Studio and vLLM for chat, and says a local chat provider controls only where chat requests go; embeddings, speech and tools use their own routes, and coding agents reach the model through a separate gateway.',
        bullets: [
          'Needs Docker Engine 24.0 or newer with Compose; the first start downloads several GB.',
          'The Community edition is free under the MIT license; Enterprise adds hosting and support for a fee.',
          'Nine agent runtimes are included, among them Claude Code, Codex, OpenCode and Qwen Code.',
          'A model provider credential is needed for the first reply; Tale installs no model server.',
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
        label: 'Before You Install Tale',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Tale?',
        anchor: 'what-is-tale',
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
        label: 'Local Models and Data Flow',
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
            text: 'Tale is a self-hostable, MIT-licensed workspace in which teams assign tasks to people and AI agents and review the reports and files that come back.',
          },
          {
            type: 'plain-terms',
            text: 'You run Tale in Docker, connect a model provider, and agents then work on tasks in sandboxes while the board tracks their results.',
          },
        ],
        items: [
          'Maintenance: version 0.5.115 was released on 24 December 2026 per the GitHub Releases page, so no stale-project warning applies.',
          'Maker: Ruler GmbH, Spiez, Switzerland, per its privacy policy and terms of service.',
          'License: MIT; per the README, Community and Enterprise include the same product features.',
          'Install: a command-line script for macOS, Linux and Windows PowerShell plus Docker; RAM and CPU minimums are not stated.',
          'Basis: the site, README, documentation and release notes, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Tale. Statements about local models, data flow and prices are the maker\'s own, from pages read on 25 December 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Tale',
        content: '**Tale needs Docker and a model provider before its first reply, and a local chat model does not make the rest of the workspace local.**',
        items: [
          'What the project page does not lead with: per the [local model tutorial](https://docs.tale.dev/tutorials/admin/connect-local-provider.md), a local chat provider only controls where chat requests go; embeddings, speech, tools and other providers use their own routes.',
          'Known limits: the [install guide](https://docs.tale.dev/self-hosted/install/quickstart.md) says ARM64 hosts need amd64 emulation for the bundled object store, port 443 must be free, and sandbox Docker is off by default because enabling it permits privileged nested Docker.',
          'Be careful: per the [agent runtimes page](https://docs.tale.dev/platform/agents/harnesses.md), vendor subscriptions bypass Tale\'s metering and spending caps, and per the [0.5.115 release notes](https://github.com/tale-project/tale/releases/tag/v0.5.115) a person\'s saved NAS connection is used only by automations that person or an admin has set up.',
          'Alternatives: [n8n](/power-local-llm/n8n-review) for workflows, [Dify](/power-local-llm/dify-ai-workflow-builder-review) for agent apps with retrieval, or [OpenClaw](/power-local-llm/openclaw-review) for agent orchestration.',
          'What this page adds: the local-model limits, install needs and price list in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Tale.',
      },
      overview: {
        id: 'what-is-tale',
        title: 'What Is Tale?',
        content: [
          '**Tale is an open-source project workspace where teammates and AI agents share a task board, files, knowledge and chat.** Ruler GmbH in Spiez, Switzerland, makes it; the code is MIT-licensed at [tale-project/tale](https://github.com/tale-project/tale) and the product site is [tale.dev](https://tale.dev).',
          'Per the README you create tasks, assign people or agents and review their reports and delivered files; project agents run in persistent sandbox workspaces. The workspace also has chat with an Arena mode that compares two model answers, knowledge for retrieval, automations with a workflow editor, connectors, and an admin area for roles, providers, policies and audit records. A managed Cloud service exists next to self-hosting.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Get It',
        content: [
          '**Tale installs through a command-line script that sets up a Docker-based instance on macOS, Linux or Windows.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[tale.dev](https://tale.dev)',
          },
          {
            Option: 'Install, macOS and Linux',
            'How to get it': 'One command from the [README](https://github.com/tale-project/tale), then `tale init my-project` and `tale dev`',
          },
          {
            Option: 'Install, Windows',
            'How to get it': 'PowerShell script in the [install guide](https://docs.tale.dev/self-hosted/install/quickstart)',
          },
          {
            Option: 'Managed hosting',
            'How to get it': '[Request a demo](https://tale.dev/request-demo)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[docs.tale.dev](https://docs.tale.dev), in English, German and French',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[tale.dev/legal/privacy-policy](https://tale.dev/legal/privacy-policy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/tale-project/tale](https://github.com/tale-project/tale)',
          },
        ],
        note: 'Version reviewed: 0.5.115, published on 24 December 2026 per the GitHub Releases page, which is the latest upstream update at the time of checking. This is a terminal setup with Docker, not a double-click installer; Windows needs Docker Desktop or an equivalent engine.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Tale needs Docker Engine 24.0 or newer with Compose, several GB of disk space and a model provider credential.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'macOS, Linux or Windows with PowerShell',
          },
          {
            Item: 'Docker',
            'What the sources say': 'Docker Engine 24.0 or later, Linux containers, Compose',
          },
          {
            Item: 'Disk',
            'What the sources say': '"Several GB" for images on first start, plus your data',
          },
          {
            Item: 'Memory and CPU',
            'What the sources say': 'Not stated in the install guide',
          },
          {
            Item: 'ARM64 and Apple Silicon',
            'What the sources say': 'Bundled object store needs amd64 emulation; Docker Desktop includes it',
          },
          {
            Item: 'Ports',
            'What the sources say': 'HTTPS on 443 by default; sandbox service on 127.0.0.1:8003',
          },
          {
            Item: 'Model',
            'What the sources say': 'A provider credential under Settings > AI providers',
          },
        ],
        note: 'The first start opens a local HTTPS address with a self-signed certificate. Per the README, serving a team also needs DNS, TLS, backups and access controls.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the Tale README or documentation; none has been tested.**',
        ],
        items: [
          '**Tasks and agents.** A task board where you assign people or project agents, steer agents with @mentions in comments and review reports and files.',
          '**Nine agent runtimes.** Claude Code, Codex, Cursor, Gemini CLI, Hermes, OpenClaw, OpenCode, Pi and Qwen Code; availability depends on your deployment, credentials and sandbox capacity.',
          '**Chat and Arena.** Chat with sources from knowledge, and an Arena mode that shows two model answers side by side.',
          '**Knowledge and automations.** Documents and website content prepared for retrieval, and versioned automations with scheduled starts and connector approvals.',
          '**Administration.** Members, roles, providers, policies, usage and audit records, plus guardrail settings.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Local Models and Data Flow',
        content: [
          '**Tale can use a local model server, but the documentation separates chat from everything else.** The [local model tutorial](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) names Ollama, LM Studio and vLLM, says Tale does not install or load the server, and warns that inside a container localhost means that container. Private hosts need a deployment-wide opt-in, per the [provider guide](https://docs.tale.dev/self-hosted/configuration/providers.md).',
          'Per the [data residency guide](https://docs.tale.dev/self-hosted/configuration/data-residency.md), records, knowledge data and original files have separate storage settings, and where a model provider or connector processes a request is a separate question; indexing sends text to the embedding provider. The README adds that self-hosting alone does not keep every request local. Coding agents reach the model through a separate sandbox gateway, so a working chat does not confirm the agent path.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are statements by the maker, not audit results; PromptQuorum has not inspected Tale\'s network traffic. The runtimes page says subscription credentials are placed in the agent session environment.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Teams with a Docker host** that want one workspace for tasks, chat and agents under an MIT license.',
          '**Operators who can run a local model server** and are willing to route embeddings and agents separately.',
          '**Buyers who want vendor support** and can compare the Enterprise plan with running Community themselves.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Fully local operation.** No page read says a completely offline setup works end to end; embeddings, speech and agent sessions have their own routes.',
          '**Hardware needs.** The install guide gives no RAM, CPU or GPU minimum.',
          '**Result quality.** PromptQuorum ran no tasks; the README\'s launch-brief example is illustrative.',
          '**Security.** No outside audit was found.',
          '**Cloud plan.** The pricing page lists Community and Enterprise; no separate price for the managed Cloud was found.',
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
            App: '[n8n](/power-local-llm/n8n-review)',
            Platforms: 'Web, Linux, Mac, Windows',
            'Price / license': 'Freemium / Sustainable Use License',
            'Key difference': 'Workflow automation with AI nodes; self-hostable with local model support',
          },
          {
            App: '[Dify](/power-local-llm/dify-ai-workflow-builder-review)',
            Platforms: 'Web, Linux',
            'Price / license': 'Freemium / Modified Apache 2.0',
            'Key difference': 'AI workflow builder with retrieval and agent support',
          },
          {
            App: '[OpenClaw](/power-local-llm/openclaw-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Orchestration framework for agent workflows',
          },
          {
            App: '[Agent Zero](/power-local-llm/agent-zero-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Minimal autonomous agent with coding ability',
          },
        ],
        note: 'Compare current price, license and platforms on each app\'s own page before choosing; none of these was tested against Tale.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Tale run on Ollama or LM Studio?',
            a: 'Yes for chat, with conditions: compatibility depends on the server\'s features and the model, and Tale does not install the server for you.',
          },
          {
            q: 'Does Tale cost anything?',
            a: 'Community is free to self-host under the MIT license. Per the pricing page, Enterprise is CHF 250 per month plus VAT with yearly billing (two months free), including 25 users and 1 TB of storage; the page also lists CHF 12 (EUR 14) per user per month and CHF 10 (EUR 12) per extra TB per month, and model usage is billed at your provider\'s rates.',
          },
          {
            q: 'Can I use my Claude Code or Codex subscription?',
            a: 'The runtimes page says vendor subscriptions work only with compatible runtimes, cannot serve as ordinary chat credentials and bypass Tale\'s metering and spending caps. Check the subscription provider\'s own terms before using one this way.',
          },
          {
            q: 'Which languages is Tale documented in?',
            a: 'The README and the documentation are offered in English, German and French. PromptQuorum did not check which interface languages the app itself offers.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Tale is a recently released, MIT-licensed workspace for teams and AI agents with a documented Docker install and a documented path to local model servers. Against that, the local path covers chat only, hardware needs are not published, and PromptQuorum ran no tasks, so agent result quality and a fully private setup are unverified. It suits teams that already run Docker and can operate their own model server; anyone who needs a fully offline stack should confirm every data route first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Tale site](https://tale.dev) and [pricing page](https://tale.dev/pricing) — product description, plans in CHF, maker; read 25 December 2026.',
          '[Privacy policy](https://tale.dev/legal/privacy-policy) and [terms of service](https://tale.dev/legal/terms-of-service) — maker, address and governing law.',
          '[Tale README and releases](https://github.com/tale-project/tale/releases) — MIT license, install steps, version 0.5.115 of 24 December 2026.',
          '[Install guide](https://docs.tale.dev/self-hosted/install/quickstart.md) and [local model tutorial](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) — requirements and local servers.',
          '[Provider guide](https://docs.tale.dev/self-hosted/configuration/providers.md), [data residency guide](https://docs.tale.dev/self-hosted/configuration/data-residency.md) and [agent runtimes](https://docs.tale.dev/platform/agents/harnesses.md) — network rules, storage and credentials.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[n8n Review](/power-local-llm/n8n-review) — a workflow automation platform with AI nodes.',
          '[Dify Review](/power-local-llm/dify-ai-workflow-builder-review) — an AI workflow builder with retrieval and agents.',
          '[OpenClaw Review](/power-local-llm/openclaw-review) — an orchestration framework for agent workflows.',
          '[Agent Zero Review](/power-local-llm/agent-zero-review) — a minimal autonomous agent.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Tale Review: A Local Model Does Not Make the Whole Workspace Local',
      description: 'Tale is an MIT-licensed workspace for teams and AI agents. Ollama, LM Studio or vLLM can serve its chat, but embeddings, tools and agents use other routes.',
      url: 'https://www.promptquorum.com/power-local-llm/tale-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Teams and self-hosters evaluating a workspace for people and AI agents that can use local models',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Tale',
        },
        {
          '@type': 'Thing',
          name: 'AI agent workspace',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted AI',
        },
        {
          '@type': 'Thing',
          name: 'Local model server',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/tale-review',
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
          name: 'Tale Review',
          item: 'https://www.promptquorum.com/power-local-llm/tale-review',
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
    title: 'Tale-Rezension: Ein lokales Modell macht nicht den ganzen Arbeitsbereich lokal',
    seoTitle: 'Tale: Ein lokales Modell deckt nur Chat-Anfragen ab',
    intro: 'Tale ist ein quelloffener Projekt-Arbeitsbereich, in dem Teams und KI-Agenten Aufgabenboard, Dateien und Wissen teilen. Hersteller ist die Ruler GmbH in Spiez, Schweiz; Tale läuft auf Ihrem eigenen Docker-Host oder als verwalteter Dienst. Diese Rezension stützt sich auf die [Tale-Website](https://tale.dev), die README, die Dokumentation und die Release-Notizen, gelesen am 25. Dezember 2026; Version 0.5.115 erschien am 24. Dezember 2026. PromptQuorum hat Tale weder installiert noch getestet.',
    metaDescription: 'Tale: MIT-lizenzierter Arbeitsbereich für Teams und KI-Agenten. Den Chat bedienen Ollama oder vLLM, Embeddings, Tools und Agenten gehen andere Wege.',
    twitterDescription: 'Tale: MIT-lizenzierter Arbeitsbereich für Teams und KI-Agenten. Den Chat bedienen Ollama oder vLLM, Embeddings, Tools und Agenten gehen andere Wege.',
    audience: 'Teams und Selbsthoster, die wissen möchten, ob Tale mit lokalen Modellen laufen kann, was die Installation erfordert, was es kostet und wo Daten das Netzwerk verlassen können.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tale Rezension',
    targetKeywords: [
      'tale rezension',
      'tale ki-agenten arbeitsbereich',
      'tale.dev selbst gehostet',
      'tale lokale modelle ollama',
      'open-source-arbeitsbereich für ki-agenten',
      'tale vs n8n',
    ],
    current_hardware_mentioned: [
      'Docker host',
      'Apple Silicon (ARM64)',
    ],
    leadAnswerBlock: '**Tale (Version 0.5.115, veröffentlicht am 24. Dezember 2026) ist ein MIT-lizenzierter Arbeitsbereich, in dem Menschen und KI-Agenten an denselben Aufgaben arbeiten; Sie hosten ihn selbst mit Docker.** **Er lässt sich auf einen lokalen Modellserver richten, doch laut Dokumentation gilt das nur für den Chat; prüfen Sie daher jeden Datenweg, bevor Sie ein Setup als privat bezeichnen.**',
    quickAnswerTop: {
      de: {
        question: 'Kann Tale vollständig mit lokalen Modellen laufen?',
        answer: 'Laut Dokumentation nur teilweise. Die Anleitung zu lokalen Modellen nennt Ollama, LM Studio und vLLM für den Chat und sagt, ein lokaler Chat-Anbieter bestimme nur, wohin Chat-Anfragen gehen; Embeddings, Sprache und Tools nutzen eigene Wege, und Coding-Agenten erreichen das Modell über ein separates Gateway.',
        bullets: [
          'Erfordert Docker Engine 24.0 oder neuer mit Compose; der erste Start lädt mehrere GB herunter.',
          'Die Community-Edition ist unter der MIT-Lizenz kostenlos; Enterprise ergänzt Hosting und Support gegen Entgelt.',
          'Neun Agenten-Laufzeiten sind enthalten, darunter Claude Code, Codex, OpenCode und Qwen Code.',
          'Für die erste Antwort wird ein Zugang zu einem Modellanbieter benötigt; Tale installiert keinen Modellserver.',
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
        label: 'Bevor Sie Tale installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Tale?',
        anchor: 'what-is-tale',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Lokale Modelle und Datenfluss',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich Tale eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'Tale ist ein selbst hostbarer, MIT-lizenzierter Arbeitsbereich, in dem Teams Aufgaben an Menschen und KI-Agenten vergeben und die zurückkommenden Berichte und Dateien prüfen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben Tale in Docker und verbinden einen Modellanbieter; danach arbeiten Agenten in Sandboxes an Aufgaben, und das Board hält ihre Ergebnisse fest.',
          },
        ],
        items: [
          'Pflege: Version 0.5.115 erschien laut GitHub-Releases-Seite am 24. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.',
          'Hersteller: Ruler GmbH, Spiez, Schweiz, laut Datenschutzerklärung und Nutzungsbedingungen.',
          'Lizenz: MIT; laut README enthalten Community und Enterprise dieselben Produktfunktionen.',
          'Installation: ein Befehlszeilen-Skript für macOS, Linux und Windows PowerShell plus Docker; Mindestwerte für RAM und CPU werden nicht genannt.',
          'Grundlage: Website, README, Dokumentation und Release-Notizen, gelesen am 25. Dezember 2026, ohne eigene Tests.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Tale weder installiert noch ausgeführt oder gemessen. Aussagen zu lokalen Modellen, Datenfluss und Preisen stammen vom Hersteller, aus am 25. Dezember 2026 gelesenen Seiten.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Tale installieren',
        content: '**Tale braucht vor der ersten Antwort Docker und einen Modellanbieter, und ein lokales Chat-Modell macht den übrigen Arbeitsbereich nicht lokal.**',
        items: [
          'Was die Projektseite nicht in den Vordergrund stellt: Laut [Anleitung zu lokalen Modellen](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) bestimmt ein lokaler Chat-Anbieter nur, wohin Chat-Anfragen gehen; Embeddings, Sprache, Tools und andere Anbieter nutzen eigene Wege.',
          'Bekannte Grenzen: Laut [Installationsanleitung](https://docs.tale.dev/self-hosted/install/quickstart.md) brauchen ARM64-Hosts amd64-Emulation für den mitgelieferten Objektspeicher, Port 443 muss frei sein, und Sandbox-Docker ist standardmäßig aus, weil es verschachteltes privilegiertes Docker erlaubt.',
          'Vorsicht: Laut [Seite zu den Agenten-Laufzeiten](https://docs.tale.dev/platform/agents/harnesses.md) umgehen Hersteller-Abonnements die Messung und Ausgabenlimits von Tale, und laut [Release-Notizen zu 0.5.115](https://github.com/tale-project/tale/releases/tag/v0.5.115) wird die gespeicherte NAS-Verbindung einer Person nur von Automatisierungen genutzt, die diese Person oder ein Admin eingerichtet hat.',
          'Alternativen: [n8n](/de/power-local-llm/n8n-review) für Workflows, [Dify](/de/power-local-llm/dify-ai-workflow-builder-review) für Agenten-Apps mit Retrieval oder [OpenClaw](/de/power-local-llm/openclaw-review) für Agenten-Orchestrierung.',
          'Was diese Seite ergänzt: die Grenzen lokaler Modelle, den Installationsbedarf und die Preisliste an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Tale weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-tale',
        title: 'Was ist Tale?',
        content: [
          '**Tale ist ein quelloffener Projekt-Arbeitsbereich, in dem Teammitglieder und KI-Agenten Aufgabenboard, Dateien, Wissen und Chat teilen.** Hersteller ist die Ruler GmbH in Spiez, Schweiz; der Code steht unter der MIT-Lizenz auf [tale-project/tale](https://github.com/tale-project/tale), die Produktseite ist [tale.dev](https://tale.dev).',
          'Laut README legen Sie Aufgaben an, weisen sie Menschen oder Agenten zu und prüfen deren Berichte und gelieferte Dateien; Projekt-Agenten laufen in dauerhaften Sandbox-Arbeitsbereichen. Dazu kommen Chat mit einem Arena-Modus, der zwei Modellantworten vergleicht, Wissen für Retrieval, Automatisierungen mit Workflow-Editor, Konnektoren und ein Adminbereich für Rollen, Anbieter, Richtlinien und Audit-Protokolle. Neben dem Selbsthosting gibt es einen verwalteten Cloud-Dienst.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Bezugsquelle',
        content: [
          '**Tale wird über ein Befehlszeilen-Skript installiert, das eine Docker-basierte Instanz unter macOS, Linux oder Windows einrichtet.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Website',
            Bezug: '[tale.dev](https://tale.dev)',
          },
          {
            Option: 'Installation, macOS und Linux',
            Bezug: 'Ein Befehl aus der [README](https://github.com/tale-project/tale), danach `tale init my-project` und `tale dev`',
          },
          {
            Option: 'Installation, Windows',
            Bezug: 'PowerShell-Skript in der [Installationsanleitung](https://docs.tale.dev/self-hosted/install/quickstart)',
          },
          {
            Option: 'Verwaltetes Hosting',
            Bezug: '[Demo anfragen](https://tale.dev/request-demo)',
          },
          {
            Option: 'Dokumentation',
            Bezug: '[docs.tale.dev](https://docs.tale.dev), auf Englisch, Deutsch und Französisch',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[tale.dev/legal/privacy-policy](https://tale.dev/legal/privacy-policy)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/tale-project/tale](https://github.com/tale-project/tale)',
          },
        ],
        note: 'Geprüfte Version: 0.5.115, laut GitHub-Releases-Seite am 24. Dezember 2026 veröffentlicht; das war zum Prüfzeitpunkt das jüngste Upstream-Update. Es handelt sich um eine Terminal-Einrichtung mit Docker, nicht um einen Installer zum Doppelklicken; unter Windows wird Docker Desktop oder eine gleichwertige Engine benötigt.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Tale benötigt Docker Engine 24.0 oder neuer mit Compose, mehrere GB Speicherplatz und den Zugang zu einem Modellanbieter.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Angaben der Quellen': 'macOS, Linux oder Windows mit PowerShell',
          },
          {
            Punkt: 'Docker',
            'Angaben der Quellen': 'Docker Engine 24.0 oder neuer, Linux-Container, Compose',
          },
          {
            Punkt: 'Speicherplatz',
            'Angaben der Quellen': '„Mehrere GB“ für Images beim ersten Start, plus Ihre Daten',
          },
          {
            Punkt: 'Arbeitsspeicher und CPU',
            'Angaben der Quellen': 'In der Installationsanleitung nicht genannt',
          },
          {
            Punkt: 'ARM64 und Apple Silicon',
            'Angaben der Quellen': 'Der mitgelieferte Objektspeicher braucht amd64-Emulation; Docker Desktop bringt sie mit',
          },
          {
            Punkt: 'Ports',
            'Angaben der Quellen': 'HTTPS standardmäßig auf 443; Sandbox-Dienst auf 127.0.0.1:8003',
          },
          {
            Punkt: 'Modell',
            'Angaben der Quellen': 'Zugangsdaten eines Anbieters unter Settings > AI providers',
          },
        ],
        note: 'Der erste Start öffnet eine lokale HTTPS-Adresse mit selbstsigniertem Zertifikat. Laut README braucht der Betrieb für ein Team außerdem DNS, TLS, Backups und Zugriffskontrollen.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt aus der Tale-README oder der Dokumentation; nichts davon wurde getestet.**',
        ],
        items: [
          '**Aufgaben und Agenten.** Ein Aufgabenboard, auf dem Sie Menschen oder Projekt-Agenten zuweisen, Agenten per @Erwähnung in Kommentaren steuern und Berichte und Dateien prüfen.',
          '**Neun Agenten-Laufzeiten.** Claude Code, Codex, Cursor, Gemini CLI, Hermes, OpenClaw, OpenCode, Pi und Qwen Code; die Verfügbarkeit hängt von Deployment, Zugangsdaten und Sandbox-Kapazität ab.',
          '**Chat und Arena.** Chat mit Quellen aus dem Wissen und ein Arena-Modus, der zwei Modellantworten nebeneinander zeigt.',
          '**Wissen und Automatisierungen.** Dokumente und Website-Inhalte für Retrieval sowie versionierte Automatisierungen mit zeitgesteuerten Starts und Konnektor-Freigaben.',
          '**Verwaltung.** Mitglieder, Rollen, Anbieter, Richtlinien, Nutzung und Audit-Protokolle sowie Einstellungen für Schutzmechanismen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Lokale Modelle und Datenfluss',
        content: [
          '**Tale kann einen lokalen Modellserver nutzen, doch die Dokumentation trennt den Chat von allem anderen.** Die [Anleitung zu lokalen Modellen](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) nennt Ollama, LM Studio und vLLM, sagt, dass Tale den Server nicht installiert oder lädt, und warnt, dass localhost in einem Container diesen Container meint. Private Hosts brauchen laut [Anbieter-Anleitung](https://docs.tale.dev/self-hosted/configuration/providers.md) eine deploymentweite Freigabe.',
          'Laut [Leitfaden zur Datenhaltung](https://docs.tale.dev/self-hosted/configuration/data-residency.md) haben Datensätze, Wissensdaten und Originaldateien getrennte Speichereinstellungen, und wo ein Modellanbieter oder Konnektor eine Anfrage verarbeitet, ist eine eigene Frage; die Indexierung sendet Text an den Embedding-Anbieter. Die README ergänzt, dass Selbsthosting allein nicht jede Anfrage lokal hält. Coding-Agenten erreichen das Modell über ein separates Sandbox-Gateway, sodass ein funktionierender Chat den Agentenweg nicht bestätigt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse; PromptQuorum hat den Netzwerkverkehr von Tale nicht untersucht. Die Seite zu den Laufzeiten sagt, dass Abo-Zugangsdaten in die Umgebung der Agentensitzung gelegt werden.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich Tale eignet',
        items: [
          '**Teams mit einem Docker-Host**, die einen Arbeitsbereich für Aufgaben, Chat und Agenten unter einer MIT-Lizenz wünschen.',
          '**Betreiber, die einen lokalen Modellserver führen können** und bereit sind, Embeddings und Agenten getrennt zu routen.',
          '**Käufer, die Herstellersupport wünschen** und den Enterprise-Tarif mit dem Eigenbetrieb von Community vergleichen können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Vollständig lokaler Betrieb.** Keine gelesene Seite sagt, dass ein komplett offline laufendes Setup durchgängig funktioniert; Embeddings, Sprache und Agentensitzungen haben eigene Wege.',
          '**Hardwarebedarf.** Die Installationsanleitung nennt kein Minimum für RAM, CPU oder GPU.',
          '**Ergebnisqualität.** PromptQuorum hat keine Aufgaben ausgeführt; das Launch-Brief-Beispiel der README ist illustrativ.',
          '**Sicherheit.** Es wurde kein externes Audit gefunden.',
          '**Cloud-Tarif.** Die Preisseite führt Community und Enterprise; ein eigener Preis für die verwaltete Cloud wurde nicht gefunden.',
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
            App: '[n8n](/de/power-local-llm/n8n-review)',
            Plattformen: 'Web, Linux, Mac, Windows',
            'Preis / Lizenz': 'Freemium / Sustainable Use License',
            'Wichtigster Unterschied': 'Workflow-Automatisierung mit KI-Knoten; selbst hostbar mit Unterstützung für lokale Modelle',
          },
          {
            App: '[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)',
            Plattformen: 'Web, Linux',
            'Preis / Lizenz': 'Freemium / Modified Apache 2.0',
            'Wichtigster Unterschied': 'KI-Workflow-Builder mit Retrieval und Agentenunterstützung',
          },
          {
            App: '[OpenClaw](/de/power-local-llm/openclaw-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Orchestrierungs-Framework für Agenten-Workflows',
          },
          {
            App: '[Agent Zero](/de/power-local-llm/agent-zero-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Minimaler autonomer Agent mit Coding-Fähigkeit',
          },
        ],
        note: 'Prüfen Sie aktuellen Preis, Lizenz und Plattformen auf der Seite jeder App, bevor Sie sich entscheiden; keine dieser Apps wurde im Vergleich zu Tale getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Läuft Tale mit Ollama oder LM Studio?',
            a: 'Ja für den Chat, mit Einschränkungen: Die Kompatibilität hängt von den Funktionen des Servers und vom Modell ab, und Tale installiert den Server nicht für Sie.',
          },
          {
            q: 'Kostet Tale etwas?',
            a: 'Community ist unter der MIT-Lizenz kostenlos selbst hostbar. Laut Preisseite kostet Enterprise 250 CHF pro Monat zuzüglich MwSt. bei jährlicher Abrechnung (zwei Monate gratis), inklusive 25 Nutzern und 1 TB Speicher; die Seite nennt außerdem 12 CHF (14 EUR) pro Nutzer und Monat sowie 10 CHF (12 EUR) pro zusätzlichem TB und Monat, und die Modellnutzung wird zu den Sätzen Ihres Anbieters abgerechnet.',
          },
          {
            q: 'Kann ich mein Claude-Code- oder Codex-Abo nutzen?',
            a: 'Die Seite zu den Laufzeiten sagt, dass Hersteller-Abonnements nur mit kompatiblen Laufzeiten funktionieren, nicht als gewöhnliche Chat-Zugangsdaten dienen können und die Messung und Ausgabenlimits von Tale umgehen. Prüfen Sie die Bedingungen des Abo-Anbieters, bevor Sie eines so einsetzen.',
          },
          {
            q: 'In welchen Sprachen ist Tale dokumentiert?',
            a: 'README und Dokumentation gibt es auf Englisch, Deutsch und Französisch. PromptQuorum hat nicht geprüft, welche Oberflächensprachen die App selbst bietet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Tale ist ein kürzlich veröffentlichter, MIT-lizenzierter Arbeitsbereich für Teams und KI-Agenten mit dokumentierter Docker-Installation und dokumentiertem Weg zu lokalen Modellservern. Dagegen deckt der lokale Weg nur den Chat ab, der Hardwarebedarf ist nicht veröffentlicht, und PromptQuorum hat keine Aufgaben ausgeführt; Ergebnisqualität der Agenten und ein vollständig privates Setup sind daher unbestätigt. Tale eignet sich für Teams, die bereits Docker betreiben und einen eigenen Modellserver führen können; wer einen komplett offline laufenden Stack braucht, sollte zuerst jeden Datenweg prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Tale-Website](https://tale.dev) und [Preisseite](https://tale.dev/pricing) — Produktbeschreibung, Tarife in CHF, Hersteller; gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://tale.dev/legal/privacy-policy) und [Nutzungsbedingungen](https://tale.dev/legal/terms-of-service) — Hersteller, Adresse und anwendbares Recht.',
          '[Tale-README und Releases](https://github.com/tale-project/tale/releases) — MIT-Lizenz, Installationsschritte, Version 0.5.115 vom 24. Dezember 2026.',
          '[Installationsanleitung](https://docs.tale.dev/self-hosted/install/quickstart.md) und [Anleitung zu lokalen Modellen](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) — Anforderungen und lokale Server.',
          '[Anbieter-Anleitung](https://docs.tale.dev/self-hosted/configuration/providers.md), [Leitfaden zur Datenhaltung](https://docs.tale.dev/self-hosted/configuration/data-residency.md) und [Agenten-Laufzeiten](https://docs.tale.dev/platform/agents/harnesses.md) — Netzwerkregeln, Speicherung und Zugangsdaten.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[n8n-Rezension](/de/power-local-llm/n8n-review) — eine Workflow-Automatisierungsplattform mit KI-Knoten.',
          '[Dify-Rezension](/de/power-local-llm/dify-ai-workflow-builder-review) — ein KI-Workflow-Builder mit Retrieval und Agenten.',
          '[OpenClaw-Rezension](/de/power-local-llm/openclaw-review) — ein Orchestrierungs-Framework für Agenten-Workflows.',
          '[Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review) — ein minimaler autonomer Agent.',
          '[Verzeichnis lokaler KI-Software](/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Reseña de Tale: un modelo local no hace local todo el espacio de trabajo',
    seoTitle: 'Tale: un modelo local solo cubre las peticiones de chat',
    intro: 'Tale es un espacio de trabajo de proyectos de código abierto en el que equipos y agentes de IA comparten tablero de tareas, archivos y conocimiento. Lo crea Ruler GmbH en Spiez, Suiza, y funciona en tu propio host Docker o como servicio gestionado. Esta reseña refleja el [sitio de Tale](https://tale.dev), su README, la documentación y las notas de versión, leídos el 25 de diciembre de 2026; la versión 0.5.115 se publicó el 24 de diciembre de 2026. PromptQuorum no ha instalado ni probado Tale.',
    metaDescription: 'Tale es un espacio de trabajo MIT para equipos y agentes de IA. Ollama o vLLM pueden servir el chat, pero embeddings y agentes usan otras rutas.',
    twitterDescription: 'Tale es un espacio de trabajo MIT para equipos y agentes de IA. Ollama o vLLM pueden servir el chat, pero embeddings y agentes usan otras rutas.',
    audience: 'Equipos y quienes alojan por su cuenta que quieren saber si Tale puede funcionar con modelos locales, qué necesita para instalarse, cuánto cuesta y por dónde pueden salir los datos de la red.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Tale',
    targetKeywords: [
      'reseña de tale',
      'tale espacio de trabajo agentes ia',
      'tale.dev autoalojado',
      'tale modelos locales ollama',
      'espacio de trabajo open source para agentes de ia',
      'tale vs n8n',
    ],
    current_hardware_mentioned: [
      'Docker host',
      'Apple Silicon (ARM64)',
    ],
    leadAnswerBlock: '**Tale (versión 0.5.115, publicada el 24 de diciembre de 2026) es un espacio de trabajo con licencia MIT donde personas y agentes de IA trabajan en las mismas tareas, y lo alojas tú con Docker.** **Puede apuntar a un servidor de modelos local, pero según su documentación eso cubre solo el chat; revisa cada ruta de datos antes de llamar privada a una instalación.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Tale funcionar por completo con modelos locales?',
        answer: 'Solo en parte, según su documentación. El tutorial de modelos locales nombra Ollama, LM Studio y vLLM para el chat y dice que un proveedor de chat local solo controla adónde van las peticiones de chat; los embeddings, la voz y las herramientas usan sus propias rutas, y los agentes de programación llegan al modelo por una pasarela aparte.',
        bullets: [
          'Requiere Docker Engine 24.0 o posterior con Compose; el primer arranque descarga varios GB.',
          'La edición Community es gratuita con licencia MIT; Enterprise añade alojamiento y soporte de pago.',
          'Incluye nueve entornos de agentes, entre ellos Claude Code, Codex, OpenCode y Qwen Code.',
          'Para la primera respuesta hace falta una credencial de proveedor de modelos; Tale no instala ningún servidor de modelos.',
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
        label: 'Antes de instalar Tale',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Tale?',
        anchor: 'what-is-tale',
      },
      {
        label: 'Cómo obtenerlo',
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
        label: 'Modelos locales y flujo de datos',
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
            text: 'Tale es un espacio de trabajo autoalojable con licencia MIT en el que los equipos asignan tareas a personas y agentes de IA y revisan los informes y archivos que vuelven.',
          },
          {
            type: 'plain-terms',
            text: 'Ejecutas Tale en Docker, conectas un proveedor de modelos y los agentes trabajan en las tareas dentro de entornos aislados mientras el tablero registra sus resultados.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.5.115 se publicó el 24 de diciembre de 2026 según la página de Releases de GitHub, así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Creador: Ruler GmbH, Spiez, Suiza, según su política de privacidad y sus condiciones de servicio.',
          'Licencia: MIT; según el README, Community y Enterprise incluyen las mismas funciones de producto.',
          'Instalación: un script de línea de comandos para macOS, Linux y Windows PowerShell más Docker; no se indican mínimos de RAM ni de CPU.',
          'Base: el sitio, el README, la documentación y las notas de versión, leídos el 25 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Tale. Las afirmaciones sobre modelos locales, flujo de datos y precios son del propio creador, tomadas de páginas leídas el 25 de diciembre de 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Tale',
        content: '**Tale necesita Docker y un proveedor de modelos antes de su primera respuesta, y un modelo de chat local no hace local el resto del espacio de trabajo.**',
        items: [
          'Lo que la página del proyecto no destaca: según el [tutorial de modelos locales](https://docs.tale.dev/tutorials/admin/connect-local-provider.md), un proveedor de chat local solo controla adónde van las peticiones de chat; los embeddings, la voz, las herramientas y otros proveedores usan sus propias rutas.',
          'Límites conocidos: la [guía de instalación](https://docs.tale.dev/self-hosted/install/quickstart.md) dice que los hosts ARM64 necesitan emulación amd64 para el almacén de objetos incluido, que el puerto 443 debe estar libre y que el Docker del sandbox viene desactivado porque activarlo permite Docker anidado con privilegios.',
          'Ten cuidado: según la [página de entornos de agentes](https://docs.tale.dev/platform/agents/harnesses.md), las suscripciones de proveedores eluden la medición y los límites de gasto de Tale, y según las [notas de la versión 0.5.115](https://github.com/tale-project/tale/releases/tag/v0.5.115) la conexión NAS guardada de una persona solo la usan las automatizaciones que esa persona o un administrador haya configurado.',
          'Alternativas: [n8n](/es/power-local-llm/n8n-review) para flujos de trabajo, [Dify](/es/power-local-llm/dify-ai-workflow-builder-review) para apps de agentes con recuperación o [OpenClaw](/es/power-local-llm/openclaw-review) para orquestar agentes.',
          'Lo que añade esta página: los límites de los modelos locales, los requisitos de instalación y la lista de precios en un solo lugar.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Tale.',
      },
      overview: {
        id: 'what-is-tale',
        title: '¿Qué es Tale?',
        content: [
          '**Tale es un espacio de trabajo de proyectos de código abierto en el que compañeros y agentes de IA comparten tablero de tareas, archivos, conocimiento y chat.** Lo crea Ruler GmbH en Spiez, Suiza; el código tiene licencia MIT en [tale-project/tale](https://github.com/tale-project/tale) y el sitio del producto es [tale.dev](https://tale.dev).',
          'Según el README, creas tareas, las asignas a personas o agentes y revisas sus informes y archivos entregados; los agentes de proyecto se ejecutan en espacios de trabajo aislados y persistentes. También incluye chat con un modo Arena que compara dos respuestas de modelos, conocimiento para recuperación, automatizaciones con editor de flujos, conectores y un área de administración para roles, proveedores, políticas y registros de auditoría. Junto al autoalojamiento existe un servicio Cloud gestionado.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Cómo obtenerlo',
        content: [
          '**Tale se instala con un script de línea de comandos que prepara una instancia basada en Docker en macOS, Linux o Windows.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[tale.dev](https://tale.dev)',
          },
          {
            'Opción': 'Instalación, macOS y Linux',
            'Cómo obtenerlo': 'Un comando del [README](https://github.com/tale-project/tale), luego `tale init my-project` y `tale dev`',
          },
          {
            'Opción': 'Instalación, Windows',
            'Cómo obtenerlo': 'Script de PowerShell en la [guía de instalación](https://docs.tale.dev/self-hosted/install/quickstart)',
          },
          {
            'Opción': 'Alojamiento gestionado',
            'Cómo obtenerlo': '[Solicitar una demo](https://tale.dev/request-demo)',
          },
          {
            'Opción': 'Documentación',
            'Cómo obtenerlo': '[docs.tale.dev](https://docs.tale.dev), en inglés, alemán y francés',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': '[tale.dev/legal/privacy-policy](https://tale.dev/legal/privacy-policy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/tale-project/tale](https://github.com/tale-project/tale)',
          },
        ],
        note: 'Versión revisada: 0.5.115, publicada el 24 de diciembre de 2026 según la página de Releases de GitHub, que es la última actualización del proyecto en el momento de la comprobación. Es una instalación por terminal con Docker, no un instalador de doble clic; en Windows hace falta Docker Desktop o un motor equivalente.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Tale necesita Docker Engine 24.0 o posterior con Compose, varios GB de disco y una credencial de proveedor de modelos.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'macOS, Linux o Windows con PowerShell',
          },
          {
            Elemento: 'Docker',
            'Lo que dicen las fuentes': 'Docker Engine 24.0 o posterior, contenedores Linux, Compose',
          },
          {
            Elemento: 'Disco',
            'Lo que dicen las fuentes': '«Varios GB» para imágenes en el primer arranque, más tus datos',
          },
          {
            Elemento: 'Memoria y CPU',
            'Lo que dicen las fuentes': 'No se indican en la guía de instalación',
          },
          {
            Elemento: 'ARM64 y Apple Silicon',
            'Lo que dicen las fuentes': 'El almacén de objetos incluido necesita emulación amd64; Docker Desktop la incluye',
          },
          {
            Elemento: 'Puertos',
            'Lo que dicen las fuentes': 'HTTPS en el 443 por defecto; servicio de sandbox en 127.0.0.1:8003',
          },
          {
            Elemento: 'Modelo',
            'Lo que dicen las fuentes': 'Una credencial de proveedor en Settings > AI providers',
          },
        ],
        note: 'El primer arranque abre una dirección HTTPS local con certificado autofirmado. Según el README, atender a un equipo exige además DNS, TLS, copias de seguridad y controles de acceso.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede del README o de la documentación de Tale; ninguno se ha probado.**',
        ],
        items: [
          '**Tareas y agentes.** Un tablero donde asignas personas o agentes de proyecto, diriges a los agentes con @menciones en los comentarios y revisas informes y archivos.',
          '**Nueve entornos de agentes.** Claude Code, Codex, Cursor, Gemini CLI, Hermes, OpenClaw, OpenCode, Pi y Qwen Code; la disponibilidad depende de tu despliegue, tus credenciales y la capacidad del sandbox.',
          '**Chat y Arena.** Chat con fuentes del conocimiento y un modo Arena que muestra dos respuestas de modelos lado a lado.',
          '**Conocimiento y automatizaciones.** Documentos y contenido web preparados para recuperación y automatizaciones versionadas con inicios programados y aprobaciones de conectores.',
          '**Administración.** Miembros, roles, proveedores, políticas, uso y registros de auditoría, además de ajustes de salvaguardas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Modelos locales y flujo de datos',
        content: [
          '**Tale puede usar un servidor de modelos local, pero la documentación separa el chat de todo lo demás.** El [tutorial de modelos locales](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) nombra Ollama, LM Studio y vLLM, dice que Tale no instala ni carga el servidor y advierte de que dentro de un contenedor localhost es ese contenedor. Los hosts privados requieren una activación para todo el despliegue, según la [guía de proveedores](https://docs.tale.dev/self-hosted/configuration/providers.md).',
          'Según la [guía de residencia de datos](https://docs.tale.dev/self-hosted/configuration/data-residency.md), los registros, los datos de conocimiento y los archivos originales tienen ajustes de almacenamiento separados, y dónde procesa una petición un proveedor de modelos o un conector es otra cuestión; la indexación envía texto al proveedor de embeddings. El README añade que el autoalojamiento por sí solo no mantiene local cada petición. Los agentes de programación llegan al modelo por una pasarela de sandbox aparte, de modo que un chat que funciona no confirma la ruta de los agentes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador, no resultados de una auditoría; PromptQuorum no ha inspeccionado el tráfico de red de Tale. La página de entornos dice que las credenciales de suscripción se colocan en el entorno de la sesión del agente.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Equipos con un host Docker** que quieren un único espacio para tareas, chat y agentes con licencia MIT.',
          '**Operadores que pueden mantener un servidor de modelos local** y aceptan enrutar por separado embeddings y agentes.',
          '**Compradores que quieren soporte del fabricante** y pueden comparar el plan Enterprise con operar Community por su cuenta.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Funcionamiento totalmente local.** Ninguna página leída dice que una instalación completamente sin conexión funcione de extremo a extremo; embeddings, voz y sesiones de agentes tienen sus propias rutas.',
          '**Requisitos de hardware.** La guía de instalación no da mínimos de RAM, CPU ni GPU.',
          '**Calidad de los resultados.** PromptQuorum no ejecutó tareas; el ejemplo del informe de lanzamiento del README es ilustrativo.',
          '**Seguridad.** No se encontró ninguna auditoría externa.',
          '**Plan Cloud.** La página de precios muestra Community y Enterprise; no se encontró un precio aparte para el Cloud gestionado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[n8n](/es/power-local-llm/n8n-review)',
            Plataformas: 'Web, Linux, Mac, Windows',
            'Precio / licencia': 'Freemium / Sustainable Use License',
            'Diferencia clave': 'Automatización de flujos con nodos de IA; autoalojable con soporte de modelos locales',
          },
          {
            App: '[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)',
            Plataformas: 'Web, Linux',
            'Precio / licencia': 'Freemium / Modified Apache 2.0',
            'Diferencia clave': 'Constructor de flujos de IA con recuperación y soporte de agentes',
          },
          {
            App: '[OpenClaw](/es/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Framework de orquestación para flujos de agentes',
          },
          {
            App: '[Agent Zero](/es/power-local-llm/agent-zero-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Agente autónomo mínimo con capacidad de programación',
          },
        ],
        note: 'Compara el precio, la licencia y las plataformas actuales en la página de cada app antes de elegir; ninguna se ha probado frente a Tale.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Tale con Ollama o LM Studio?',
            a: 'Sí para el chat, con condiciones: la compatibilidad depende de las funciones del servidor y del modelo, y Tale no instala el servidor por ti.',
          },
          {
            q: '¿Cuesta algo Tale?',
            a: 'Community es gratuito para autoalojar con licencia MIT. Según la página de precios, Enterprise cuesta 250 CHF al mes más IVA con facturación anual (dos meses gratis), con 25 usuarios y 1 TB de almacenamiento incluidos; la página también indica 12 CHF (14 EUR) por usuario al mes y 10 CHF (12 EUR) por TB adicional al mes, y el uso de modelos se factura a las tarifas de tu proveedor.',
          },
          {
            q: '¿Puedo usar mi suscripción de Claude Code o Codex?',
            a: 'La página de entornos dice que las suscripciones de proveedores solo funcionan con entornos compatibles, no pueden servir como credenciales de chat normales y eluden la medición y los límites de gasto de Tale. Revisa las condiciones del proveedor de la suscripción antes de usarla así.',
          },
          {
            q: '¿En qué idiomas está documentado Tale?',
            a: 'El README y la documentación se ofrecen en inglés, alemán y francés. PromptQuorum no comprobó en qué idiomas de interfaz está disponible la propia app.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Tale es un espacio de trabajo reciente, con licencia MIT, para equipos y agentes de IA, con una instalación Docker documentada y un camino documentado hacia servidores de modelos locales. En contra, el camino local cubre solo el chat, los requisitos de hardware no se publican y PromptQuorum no ejecutó tareas, así que la calidad de los resultados de los agentes y una instalación totalmente privada no están verificadas. Encaja con equipos que ya usan Docker y pueden mantener su propio servidor de modelos; quien necesite una pila totalmente sin conexión debe confirmar antes cada ruta de datos.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Tale](https://tale.dev) y [página de precios](https://tale.dev/pricing) — descripción del producto, planes en CHF, creador; consultados el 25 de diciembre de 2026.',
          '[Política de privacidad](https://tale.dev/legal/privacy-policy) y [condiciones de servicio](https://tale.dev/legal/terms-of-service) — creador, dirección y ley aplicable.',
          '[README y releases de Tale](https://github.com/tale-project/tale/releases) — licencia MIT, pasos de instalación, versión 0.5.115 del 24 de diciembre de 2026.',
          '[Guía de instalación](https://docs.tale.dev/self-hosted/install/quickstart.md) y [tutorial de modelos locales](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) — requisitos y servidores locales.',
          '[Guía de proveedores](https://docs.tale.dev/self-hosted/configuration/providers.md), [guía de residencia de datos](https://docs.tale.dev/self-hosted/configuration/data-residency.md) y [entornos de agentes](https://docs.tale.dev/platform/agents/harnesses.md) — reglas de red, almacenamiento y credenciales.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de n8n](/es/power-local-llm/n8n-review) — una plataforma de automatización de flujos con nodos de IA.',
          '[Reseña de Dify](/es/power-local-llm/dify-ai-workflow-builder-review) — un constructor de flujos de IA con recuperación y agentes.',
          '[Reseña de OpenClaw](/es/power-local-llm/openclaw-review) — un framework de orquestación para flujos de agentes.',
          '[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo mínimo.',
          '[Directorio de software de IA local](/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Test de Tale : un modèle local ne rend pas tout l’espace de travail local',
    seoTitle: 'Tale : un modèle local ne couvre que les requêtes de chat',
    intro: 'Tale est un espace de travail de projet open source où équipes et agents IA partagent un tableau de tâches, des fichiers et des connaissances. Il est édité par Ruler GmbH à Spiez, en Suisse, et fonctionne sur votre propre hôte Docker ou comme service géré. Ce test reflète le [site de Tale](https://tale.dev), son README, sa documentation et ses notes de version, lus le 25 décembre 2026 ; la version 0.5.115 est sortie le 24 décembre 2026. PromptQuorum n’a ni installé ni testé Tale.',
    metaDescription: 'Tale est un espace de travail MIT pour équipes et agents IA. Ollama ou vLLM peuvent servir le chat, mais embeddings et agents suivent d’autres voies.',
    twitterDescription: 'Tale est un espace de travail MIT pour équipes et agents IA. Ollama ou vLLM peuvent servir le chat, mais embeddings et agents suivent d’autres voies.',
    audience: 'Équipes et auto-hébergeurs qui veulent savoir si Tale peut fonctionner avec des modèles locaux, ce qu’il faut pour l’installer, ce qu’il coûte et par où les données peuvent quitter le réseau.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test de Tale',
    targetKeywords: [
      'test de tale',
      'tale espace de travail agents ia',
      'tale.dev auto-hébergé',
      'tale modèles locaux ollama',
      'espace de travail open source pour agents ia',
      'tale vs n8n',
    ],
    current_hardware_mentioned: [
      'Docker host',
      'Apple Silicon (ARM64)',
    ],
    leadAnswerBlock: '**Tale (version 0.5.115, sortie le 24 décembre 2026) est un espace de travail sous licence MIT où personnes et agents IA travaillent sur les mêmes tâches, hébergé par vos soins avec Docker.** **Il peut viser un serveur de modèles local, mais selon sa documentation cela ne couvre que le chat ; vérifiez chaque flux de données avant de qualifier une installation de privée.**',
    quickAnswerTop: {
      fr: {
        question: 'Tale peut-il fonctionner entièrement avec des modèles locaux ?',
        answer: 'En partie seulement, selon sa documentation. Le tutoriel sur les modèles locaux cite Ollama, LM Studio et vLLM pour le chat et précise qu’un fournisseur de chat local ne décide que de la destination des requêtes de chat ; les embeddings, la voix et les outils suivent leurs propres voies, et les agents de code atteignent le modèle par une passerelle distincte.',
        bullets: [
          'Exige Docker Engine 24.0 ou plus récent avec Compose ; le premier démarrage télécharge plusieurs Go.',
          'L’édition Community est gratuite sous licence MIT ; Enterprise ajoute hébergement et assistance payants.',
          'Neuf environnements d’agents sont inclus, dont Claude Code, Codex, OpenCode et Qwen Code.',
          'Un identifiant de fournisseur de modèles est nécessaire pour la première réponse ; Tale n’installe aucun serveur de modèles.',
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
        label: 'Avant d’installer Tale',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Tale ?',
        anchor: 'what-is-tale',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Prérequis',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Modèles locaux et flux de données',
        anchor: 'privacy',
      },
      {
        label: 'À qui s’adresse-t-il',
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
        label: 'Lectures associées',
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
            text: 'Tale est un espace de travail auto-hébergeable sous licence MIT dans lequel les équipes confient des tâches à des personnes et à des agents IA et examinent les rapports et fichiers qui reviennent.',
          },
          {
            type: 'plain-terms',
            text: 'Vous exécutez Tale dans Docker, vous connectez un fournisseur de modèles, puis des agents travaillent sur les tâches dans des bacs à sable pendant que le tableau suit leurs résultats.',
          },
        ],
        items: [
          'Maintenance : la version 0.5.115 est sortie le 24 décembre 2026 selon la page Releases de GitHub, donc aucun avertissement de projet abandonné ne s’applique.',
          'Éditeur : Ruler GmbH, Spiez, Suisse, selon sa politique de confidentialité et ses conditions d’utilisation.',
          'Licence : MIT ; selon le README, Community et Enterprise offrent les mêmes fonctions.',
          'Installation : un script en ligne de commande pour macOS, Linux et Windows PowerShell, plus Docker ; aucun minimum de RAM ni de CPU n’est indiqué.',
          'Base : le site, le README, la documentation et les notes de version, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Tale. Les affirmations sur les modèles locaux, le flux de données et les prix viennent de l’éditeur, dans des pages lues le 25 décembre 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Tale',
        content: '**Tale exige Docker et un fournisseur de modèles avant sa première réponse, et un modèle de chat local ne rend pas local le reste de l’espace de travail.**',
        items: [
          'Ce que la page du projet ne met pas en avant : selon le [tutoriel sur les modèles locaux](https://docs.tale.dev/tutorials/admin/connect-local-provider.md), un fournisseur de chat local ne décide que de la destination des requêtes de chat ; embeddings, voix, outils et autres fournisseurs suivent leurs propres voies.',
          'Limites connues : le [guide d’installation](https://docs.tale.dev/self-hosted/install/quickstart.md) indique que les hôtes ARM64 ont besoin d’une émulation amd64 pour le stockage d’objets fourni, que le port 443 doit être libre et que Docker dans le bac à sable est désactivé par défaut, car l’activer autorise un Docker imbriqué privilégié.',
          'Prudence : selon la [page des environnements d’agents](https://docs.tale.dev/platform/agents/harnesses.md), les abonnements de fournisseurs contournent la mesure et les plafonds de dépenses de Tale, et selon les [notes de la version 0.5.115](https://github.com/tale-project/tale/releases/tag/v0.5.115) la connexion NAS enregistrée d’une personne n’est utilisée que par les automatisations que cette personne ou un administrateur a configurées.',
          'Alternatives : [n8n](/fr/power-local-llm/n8n-review) pour les workflows, [Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) pour des apps d’agents avec recherche documentaire ou [OpenClaw](/fr/power-local-llm/openclaw-review) pour l’orchestration d’agents.',
          'Ce que cette page apporte : les limites des modèles locaux, les besoins d’installation et la liste des prix au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Tale.',
      },
      overview: {
        id: 'what-is-tale',
        title: 'Qu’est-ce que Tale ?',
        content: [
          '**Tale est un espace de travail de projet open source où coéquipiers et agents IA partagent un tableau de tâches, des fichiers, des connaissances et un chat.** Il est édité par Ruler GmbH à Spiez, en Suisse ; le code est sous licence MIT sur [tale-project/tale](https://github.com/tale-project/tale) et le site du produit est [tale.dev](https://tale.dev).',
          'Selon le README, vous créez des tâches, les confiez à des personnes ou à des agents et examinez leurs rapports et fichiers livrés ; les agents de projet s’exécutent dans des espaces de travail isolés et persistants. On y trouve aussi un chat avec un mode Arena qui compare deux réponses de modèles, des connaissances pour la recherche documentaire, des automatisations avec éditeur de workflows, des connecteurs et une zone d’administration pour les rôles, fournisseurs, politiques et journaux d’audit. Un service Cloud géré existe à côté de l’auto-hébergement.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Où l’obtenir',
        content: [
          '**Tale s’installe avec un script en ligne de commande qui met en place une instance basée sur Docker sous macOS, Linux ou Windows.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[tale.dev](https://tale.dev)',
          },
          {
            Option: 'Installation, macOS et Linux',
            'Comment l’obtenir': 'Une commande du [README](https://github.com/tale-project/tale), puis `tale init my-project` et `tale dev`',
          },
          {
            Option: 'Installation, Windows',
            'Comment l’obtenir': 'Script PowerShell du [guide d’installation](https://docs.tale.dev/self-hosted/install/quickstart)',
          },
          {
            Option: 'Hébergement géré',
            'Comment l’obtenir': '[Demander une démo](https://tale.dev/request-demo)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[docs.tale.dev](https://docs.tale.dev), en anglais, allemand et français',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[tale.dev/legal/privacy-policy](https://tale.dev/legal/privacy-policy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/tale-project/tale](https://github.com/tale-project/tale)',
          },
        ],
        note: 'Version examinée : 0.5.115, publiée le 24 décembre 2026 selon la page Releases de GitHub, soit la dernière mise à jour du projet au moment de la vérification. C’est une installation par terminal avec Docker, pas un installeur à double-clic ; sous Windows, Docker Desktop ou un moteur équivalent est requis.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Tale exige Docker Engine 24.0 ou plus récent avec Compose, plusieurs Go d’espace disque et un identifiant de fournisseur de modèles.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'macOS, Linux ou Windows avec PowerShell',
          },
          {
            'Élément': 'Docker',
            'Ce que disent les sources': 'Docker Engine 24.0 ou plus récent, conteneurs Linux, Compose',
          },
          {
            'Élément': 'Disque',
            'Ce que disent les sources': '« Plusieurs Go » d’images au premier démarrage, plus vos données',
          },
          {
            'Élément': 'Mémoire et CPU',
            'Ce que disent les sources': 'Non indiqués dans le guide d’installation',
          },
          {
            'Élément': 'ARM64 et Apple Silicon',
            'Ce que disent les sources': 'Le stockage d’objets fourni exige l’émulation amd64 ; Docker Desktop l’inclut',
          },
          {
            'Élément': 'Ports',
            'Ce que disent les sources': 'HTTPS sur le 443 par défaut ; service de bac à sable sur 127.0.0.1:8003',
          },
          {
            'Élément': 'Modèle',
            'Ce que disent les sources': 'Un identifiant de fournisseur dans Settings > AI providers',
          },
        ],
        note: 'Le premier démarrage ouvre une adresse HTTPS locale avec un certificat auto-signé. Selon le README, servir une équipe exige aussi DNS, TLS, sauvegardes et contrôles d’accès.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du README ou de la documentation de Tale ; aucun n’a été testé.**',
        ],
        items: [
          '**Tâches et agents.** Un tableau où l’on assigne des personnes ou des agents de projet, où l’on guide les agents par @mentions dans les commentaires et où l’on examine rapports et fichiers.',
          '**Neuf environnements d’agents.** Claude Code, Codex, Cursor, Gemini CLI, Hermes, OpenClaw, OpenCode, Pi et Qwen Code ; la disponibilité dépend de votre déploiement, de vos identifiants et de la capacité du bac à sable.',
          '**Chat et Arena.** Un chat avec sources issues des connaissances et un mode Arena qui affiche deux réponses de modèles côte à côte.',
          '**Connaissances et automatisations.** Documents et contenus web préparés pour la recherche, et automatisations versionnées avec démarrages planifiés et validations de connecteurs.',
          '**Administration.** Membres, rôles, fournisseurs, politiques, usage et journaux d’audit, plus réglages de garde-fous.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Modèles locaux et flux de données',
        content: [
          '**Tale peut utiliser un serveur de modèles local, mais la documentation sépare le chat du reste.** Le [tutoriel sur les modèles locaux](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) cite Ollama, LM Studio et vLLM, précise que Tale n’installe ni ne charge le serveur et avertit que, dans un conteneur, localhost désigne ce conteneur. Les hôtes privés exigent une activation valable pour tout le déploiement, selon le [guide des fournisseurs](https://docs.tale.dev/self-hosted/configuration/providers.md).',
          'Selon le [guide de résidence des données](https://docs.tale.dev/self-hosted/configuration/data-residency.md), les enregistrements, les données de connaissance et les fichiers d’origine ont des réglages de stockage séparés, et l’endroit où un fournisseur de modèles ou un connecteur traite une requête est une autre question ; l’indexation envoie du texte au fournisseur d’embeddings. Le README ajoute que l’auto-hébergement seul ne garde pas chaque requête en local. Les agents de code atteignent le modèle par une passerelle de bac à sable distincte : un chat qui fonctionne ne confirme donc pas la voie des agents.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit ; PromptQuorum n’a pas inspecté le trafic réseau de Tale. La page des environnements indique que les identifiants d’abonnement sont placés dans l’environnement de la session de l’agent.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse-t-il',
        items: [
          '**Les équipes disposant d’un hôte Docker** qui veulent un seul espace pour tâches, chat et agents sous licence MIT.',
          '**Les exploitants capables de faire tourner un serveur de modèles local** et prêts à router séparément embeddings et agents.',
          '**Les acheteurs qui veulent l’assistance de l’éditeur** et peuvent comparer l’offre Enterprise à l’exploitation de Community par eux-mêmes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Fonctionnement entièrement local.** Aucune page lue ne dit qu’une installation totalement hors ligne fonctionne de bout en bout ; embeddings, voix et sessions d’agents ont leurs propres voies.',
          '**Besoins matériels.** Le guide d’installation ne donne aucun minimum de RAM, de CPU ou de GPU.',
          '**Qualité des résultats.** PromptQuorum n’a exécuté aucune tâche ; l’exemple de brief de lancement du README est illustratif.',
          '**Sécurité.** Aucun audit externe n’a été trouvé.',
          '**Offre Cloud.** La page des tarifs liste Community et Enterprise ; aucun prix distinct pour le Cloud géré n’a été trouvé.',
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
            Application: '[n8n](/fr/power-local-llm/n8n-review)',
            Plateformes: 'Web, Linux, Mac, Windows',
            'Prix / licence': 'Freemium / Sustainable Use License',
            'Différence principale': 'Automatisation de workflows avec nœuds IA ; auto-hébergeable avec prise en charge de modèles locaux',
          },
          {
            Application: '[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)',
            Plateformes: 'Web, Linux',
            'Prix / licence': 'Freemium / Modified Apache 2.0',
            'Différence principale': 'Constructeur de workflows IA avec recherche documentaire et agents',
          },
          {
            Application: '[OpenClaw](/fr/power-local-llm/openclaw-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Framework d’orchestration pour workflows d’agents',
          },
          {
            Application: '[Agent Zero](/fr/power-local-llm/agent-zero-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Agent autonome minimal capable de coder',
          },
        ],
        note: 'Comparez le prix, la licence et les plateformes actuels sur la page de chaque application avant de choisir ; aucune n’a été testée face à Tale.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Tale fonctionne-t-il avec Ollama ou LM Studio ?',
            a: 'Oui pour le chat, sous conditions : la compatibilité dépend des fonctions du serveur et du modèle, et Tale n’installe pas le serveur à votre place.',
          },
          {
            q: 'Tale est-il payant ?',
            a: 'Community est gratuit à auto-héberger sous licence MIT. Selon la page des tarifs, Enterprise coûte 250 CHF par mois hors TVA en facturation annuelle (deux mois offerts), avec 25 utilisateurs et 1 To de stockage inclus ; la page indique aussi 12 CHF (14 EUR) par utilisateur et par mois et 10 CHF (12 EUR) par To supplémentaire et par mois, et l’usage des modèles est facturé aux tarifs de votre fournisseur.',
          },
          {
            q: 'Puis-je utiliser mon abonnement Claude Code ou Codex ?',
            a: 'La page des environnements indique que les abonnements de fournisseurs ne fonctionnent qu’avec des environnements compatibles, ne peuvent pas servir d’identifiants de chat ordinaires et contournent la mesure et les plafonds de dépenses de Tale. Consultez les conditions du fournisseur de l’abonnement avant de l’utiliser ainsi.',
          },
          {
            q: 'En quelles langues Tale est-il documenté ?',
            a: 'Le README et la documentation sont proposés en anglais, allemand et français. PromptQuorum n’a pas vérifié quelles langues d’interface l’application elle-même propose.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Tale est un espace de travail récent, sous licence MIT, pour équipes et agents IA, avec une installation Docker documentée et une voie documentée vers des serveurs de modèles locaux. En contrepartie, la voie locale ne couvre que le chat, les besoins matériels ne sont pas publiés et PromptQuorum n’a exécuté aucune tâche : la qualité des résultats des agents et une installation entièrement privée restent donc non vérifiées. Il convient aux équipes qui exploitent déjà Docker et peuvent faire tourner leur propre serveur de modèles ; qui veut une pile entièrement hors ligne doit d’abord confirmer chaque flux de données.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Tale](https://tale.dev) et [page des tarifs](https://tale.dev/pricing) — description du produit, offres en CHF, éditeur ; lus le 25 décembre 2026.',
          '[Politique de confidentialité](https://tale.dev/legal/privacy-policy) et [conditions d’utilisation](https://tale.dev/legal/terms-of-service) — éditeur, adresse et droit applicable.',
          '[README et releases de Tale](https://github.com/tale-project/tale/releases) — licence MIT, étapes d’installation, version 0.5.115 du 24 décembre 2026.',
          '[Guide d’installation](https://docs.tale.dev/self-hosted/install/quickstart.md) et [tutoriel sur les modèles locaux](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) — prérequis et serveurs locaux.',
          '[Guide des fournisseurs](https://docs.tale.dev/self-hosted/configuration/providers.md), [guide de résidence des données](https://docs.tale.dev/self-hosted/configuration/data-residency.md) et [environnements d’agents](https://docs.tale.dev/platform/agents/harnesses.md) — règles réseau, stockage et identifiants.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de n8n](/fr/power-local-llm/n8n-review) — une plateforme d’automatisation de workflows avec nœuds IA.',
          '[Test de Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) — un constructeur de workflows IA avec recherche documentaire et agents.',
          '[Test d’OpenClaw](/fr/power-local-llm/openclaw-review) — un framework d’orchestration pour workflows d’agents.',
          '[Test d’Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome minimal.',
          '[Annuaire des logiciels d’IA locale](/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Taleレビュー：ローカルモデルでもワークスペース全体はローカルにならない',
    seoTitle: 'Taleレビュー：ローカルモデルはチャットだけが対象',
    intro: 'Taleは、チームとAIエージェントがタスクボード、ファイル、ナレッジを共有するオープンソースのプロジェクトワークスペースです。開発元はスイス・シュピーツのRuler GmbHで、自前のDockerホストでも管理サービスでも使えます。このレビューは、[Taleのサイト](https://tale.dev)、README、ドキュメント、リリースノートを2026年12月25日に確認した内容に基づきます。バージョン0.5.115は2026年12月24日に公開されました。PromptQuorumはTaleをインストールも検証もしていません。',
    metaDescription: 'TaleはMITライセンスのチーム向けAIエージェントワークスペース。チャットはOllamaなどのローカルモデルを使えますが、埋め込みやツールは別経路です。',
    twitterDescription: 'TaleはMITライセンスのチーム向けAIエージェントワークスペース。チャットはOllamaなどのローカルモデルを使えますが、埋め込みやツールは別経路です。',
    audience: 'Taleがローカルモデルで動くか、導入に何が必要か、費用はいくらか、データがネットワークの外へ出る箇所はどこかを知りたいチームとセルフホスト利用者。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Taleレビュー',
    targetKeywords: [
      'taleレビュー',
      'tale aiエージェント ワークスペース',
      'tale.dev セルフホスト',
      'tale ローカルモデル ollama',
      'aiエージェント向け オープンソース ワークスペース',
      'tale n8n 比較',
    ],
    current_hardware_mentioned: [
      'Docker host',
      'Apple Silicon (ARM64)',
    ],
    leadAnswerBlock: '**Tale（バージョン0.5.115、2026年12月24日公開）は、人とAIエージェントが同じタスクに取り組むMITライセンスのワークスペースで、Dockerで自前運用します。** **ローカルのモデルサーバーに接続できますが、ドキュメントによればそれはチャットだけが対象です。環境を「プライベート」と呼ぶ前に、各データ経路を確認してください。**',
    quickAnswerTop: {
      ja: {
        question: 'Taleはローカルモデルだけで完全に動かせますか？',
        answer: 'ドキュメントによれば、一部だけです。ローカルモデルのチュートリアルはチャット用にOllama、LM Studio、vLLMを挙げ、ローカルのチャットプロバイダーが決めるのはチャットのリクエストの送り先だけで、埋め込み、音声、ツールは別の経路を通り、コーディングエージェントは別のゲートウェイ経由でモデルに届くと述べています。',
        bullets: [
          'Docker Engine 24.0以降とComposeが必要で、初回起動では数GBをダウンロードします。',
          'CommunityエディションはMITライセンスで無料。Enterpriseはホスティングとサポートが有料で加わります。',
          'Claude Code、Codex、OpenCode、Qwen Codeなど9種類のエージェント実行環境を含みます。',
          '最初の応答にはモデルプロバイダーの認証情報が必要で、Taleはモデルサーバーをインストールしません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡易回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Taleをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Taleとは',
        anchor: 'what-is-tale',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'ローカルモデルとデータの流れ',
        anchor: 'privacy',
      },
      {
        label: 'こんな人向け',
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
            text: 'Taleは、チームが人とAIエージェントにタスクを割り当て、戻ってくるレポートやファイルを確認する、セルフホスト可能なMITライセンスのワークスペースです。',
          },
          {
            type: 'plain-terms',
            text: 'TaleをDockerで動かしてモデルプロバイダーに接続すると、エージェントがサンドボックス内でタスクに取り組み、ボードが結果を記録します。',
          },
        ],
        items: [
          'メンテナンス：GitHubのReleasesページによれば、バージョン0.5.115は2026年12月24日に公開されており、更新停止の警告は該当しません。',
          '開発元：プライバシーポリシーと利用規約によれば、スイス・シュピーツのRuler GmbHです。',
          'ライセンス：MIT。READMEによれば、CommunityとEnterpriseは同じ製品機能を含みます。',
          '導入：macOS、Linux、Windows PowerShell用のコマンドラインスクリプトとDocker。RAMとCPUの最小要件は示されていません。',
          '根拠：サイト、README、ドキュメント、リリースノートを2026年12月25日に確認。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはTaleをインストール・実行・計測していません。ローカルモデル、データの流れ、価格に関する記述は、2026年12月25日に確認したページにある開発元自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Taleをインストールする前に',
        content: '**Taleは最初の応答の前にDockerとモデルプロバイダーが必要で、ローカルのチャットモデルを使っても、ワークスペースの残りの部分がローカルになるわけではありません。**',
        items: [
          'プロジェクトのページが前面に出していない点：[ローカルモデルのチュートリアル](https://docs.tale.dev/tutorials/admin/connect-local-provider.md)によれば、ローカルのチャットプロバイダーが決めるのはチャットのリクエストの送り先だけで、埋め込み、音声、ツール、その他のプロバイダーは別の経路を使います。',
          '既知の制約：[インストールガイド](https://docs.tale.dev/self-hosted/install/quickstart.md)によれば、ARM64ホストでは同梱のオブジェクトストアにamd64エミュレーションが必要で、ポート443を空けておく必要があり、サンドボックス内のDockerは特権付きのネストしたDockerを許可してしまうため既定で無効です。',
          '注意点：[エージェント実行環境のページ](https://docs.tale.dev/platform/agents/harnesses.md)によれば、ベンダーのサブスクリプションはTaleの計測と支出上限を迂回します。また[0.5.115のリリースノート](https://github.com/tale-project/tale/releases/tag/v0.5.115)によれば、個人の保存済みNAS接続は、その本人または管理者が設定した自動化だけが使います。',
          '代替：ワークフローなら[n8n](/ja/power-local-llm/n8n-review)、検索付きのエージェントアプリなら[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)、エージェントのオーケストレーションなら[OpenClaw](/ja/power-local-llm/openclaw-review)。',
          'このページの追加価値：ローカルモデルの制約、導入に必要なもの、価格を1か所にまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはTaleをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-tale',
        title: 'Taleとは',
        content: [
          '**Taleは、チームメイトとAIエージェントがタスクボード、ファイル、ナレッジ、チャットを共有するオープンソースのプロジェクトワークスペースです。** 開発元はスイス・シュピーツのRuler GmbHで、コードは[tale-project/tale](https://github.com/tale-project/tale)にMITライセンスで公開され、製品サイトは[tale.dev](https://tale.dev)です。',
          'READMEによれば、タスクを作成して人またはエージェントに割り当て、そのレポートや納品ファイルを確認します。プロジェクトのエージェントは永続的なサンドボックス環境で動作します。2つのモデルの回答を比べるArenaモード付きのチャット、検索用のナレッジ、ワークフローエディター付きの自動化、コネクター、ロール・プロバイダー・ポリシー・監査記録のための管理画面もあります。セルフホストのほかに、管理型のCloudサービスがあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '入手方法',
        content: [
          '**Taleは、macOS、Linux、WindowsにDockerベースのインスタンスを構築するコマンドラインスクリプトでインストールします。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手方法': '[tale.dev](https://tale.dev)',
          },
          {
            '項目': 'インストール（macOS・Linux）',
            '入手方法': '[README](https://github.com/tale-project/tale)のコマンド1行、続けて`tale init my-project`と`tale dev`',
          },
          {
            '項目': 'インストール（Windows）',
            '入手方法': '[インストールガイド](https://docs.tale.dev/self-hosted/install/quickstart)のPowerShellスクリプト',
          },
          {
            '項目': '管理型ホスティング',
            '入手方法': '[デモを依頼](https://tale.dev/request-demo)',
          },
          {
            '項目': 'ドキュメント',
            '入手方法': '[docs.tale.dev](https://docs.tale.dev)（英語・ドイツ語・フランス語）',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[tale.dev/legal/privacy-policy](https://tale.dev/legal/privacy-policy)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/tale-project/tale](https://github.com/tale-project/tale)',
          },
        ],
        note: '確認したバージョン：0.5.115。GitHubのReleasesページによれば2026年12月24日に公開されており、確認時点で最新の更新です。ダブルクリックで入るインストーラーではなく、Dockerを使うターミナル操作の導入です。WindowsではDocker Desktopまたは同等のエンジンが必要です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要環境',
        content: [
          '**TaleにはDocker Engine 24.0以降とCompose、数GBのディスク容量、モデルプロバイダーの認証情報が必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'macOS、Linux、またはPowerShell搭載のWindows',
          },
          {
            '項目': 'Docker',
            '情報源の記載': 'Docker Engine 24.0以降、Linuxコンテナ、Compose',
          },
          {
            '項目': 'ディスク',
            '情報源の記載': '初回起動でイメージ用に「数GB」、さらにデータ分',
          },
          {
            '項目': 'メモリとCPU',
            '情報源の記載': 'インストールガイドには記載なし',
          },
          {
            '項目': 'ARM64とApple Silicon',
            '情報源の記載': '同梱のオブジェクトストアにamd64エミュレーションが必要。Docker Desktopには含まれる',
          },
          {
            '項目': 'ポート',
            '情報源の記載': 'HTTPSは既定で443、サンドボックスサービスは127.0.0.1:8003',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'Settings > AI providersでプロバイダーの認証情報を登録',
          },
        ],
        note: '初回起動では、自己署名証明書付きのローカルHTTPSアドレスが開きます。READMEによれば、チームで運用するにはDNS、TLS、バックアップ、アクセス制御も必要です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべてTaleのREADMEまたはドキュメントに基づくもので、いずれも検証していません。**',
        ],
        items: [
          '**タスクとエージェント。** 人またはプロジェクトのエージェントに割り当て、コメントの@メンションでエージェントを誘導し、レポートとファイルを確認できるタスクボード。',
          '**9種類のエージェント実行環境。** Claude Code、Codex、Cursor、Gemini CLI、Hermes、OpenClaw、OpenCode、Pi、Qwen Code。利用可否は、デプロイ、認証情報、サンドボックスの容量によって変わります。',
          '**チャットとArena。** ナレッジの出典付きのチャットと、2つのモデルの回答を並べて表示するArenaモード。',
          '**ナレッジと自動化。** 検索用に整えた文書やWebサイトの内容、定期開始やコネクターの承認を備えたバージョン管理付きの自動化。',
          '**管理。** メンバー、ロール、プロバイダー、ポリシー、利用状況、監査記録、ガードレール設定。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ローカルモデルとデータの流れ',
        content: [
          '**Taleはローカルのモデルサーバーを使えますが、ドキュメントはチャットとそれ以外を分けています。** [ローカルモデルのチュートリアル](https://docs.tale.dev/tutorials/admin/connect-local-provider.md)はOllama、LM Studio、vLLMを挙げ、Taleがサーバーをインストールもロードもしないこと、コンテナ内のlocalhostはそのコンテナ自身を指すことを注意しています。[プロバイダーガイド](https://docs.tale.dev/self-hosted/configuration/providers.md)によれば、プライベートホストにはデプロイ全体に対する明示的な許可が必要です。',
          '[データ保管場所のガイド](https://docs.tale.dev/self-hosted/configuration/data-residency.md)によれば、アプリケーションの記録、ナレッジデータ、元ファイルは別々の保存設定を持ち、モデルプロバイダーやコネクターがリクエストをどこで処理するかは別の問題です。インデックス作成では埋め込みプロバイダーにテキストが送られます。READMEは、セルフホストだけではすべてのリクエストがローカルに留まるわけではないと補足しています。コーディングエージェントは別のサンドボックスゲートウェイ経由でモデルに届くため、チャットが動いてもエージェントの経路が確認できたことにはなりません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはTaleのネットワーク通信を調べていません。実行環境のページによれば、サブスクリプションの認証情報はエージェントのセッション環境に置かれます。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'こんな人向け',
        items: [
          '**Dockerホストを持つチーム**で、タスク、チャット、エージェントを1つのMITライセンスのワークスペースにまとめたい人。',
          '**ローカルのモデルサーバーを運用できる管理者**で、埋め込みとエージェントを別々に経路設定できる人。',
          '**ベンダーのサポートが欲しい購入者**で、Enterpriseプランと自前でCommunityを運用する場合を比べられる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**完全なローカル運用。** 読んだページのどれも、完全オフラインの構成がエンドツーエンドで動くとは述べていません。埋め込み、音声、エージェントのセッションにはそれぞれ別の経路があります。',
          '**ハードウェア要件。** インストールガイドにはRAM、CPU、GPUの最小要件がありません。',
          '**結果の品質。** PromptQuorumはタスクを実行していません。READMEのローンチブリーフの例は説明用です。',
          '**セキュリティ。** 外部監査は見つかりませんでした。',
          '**Cloudプラン。** 料金ページにはCommunityとEnterpriseが載っており、管理型Cloudの別料金は見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[n8n](/ja/power-local-llm/n8n-review)',
            '対応': 'Web、Linux、Mac、Windows',
            '価格／ライセンス': 'フリーミアム／Sustainable Use License',
            '主な違い': 'AIノード付きのワークフロー自動化。セルフホスト可、ローカルモデル対応',
          },
          {
            'アプリ': '[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)',
            '対応': 'Web、Linux',
            '価格／ライセンス': 'フリーミアム／Modified Apache 2.0',
            '主な違い': '検索とエージェントに対応したAIワークフロービルダー',
          },
          {
            'アプリ': '[OpenClaw](/ja/power-local-llm/openclaw-review)',
            '対応': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'エージェントワークフロー向けのオーケストレーションフレームワーク',
          },
          {
            'アプリ': '[Agent Zero](/ja/power-local-llm/agent-zero-review)',
            '対応': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'コーディングもできる最小構成の自律エージェント',
          },
        ],
        note: '選ぶ前に、各アプリの公式ページで最新の価格・ライセンス・対応環境を確認してください。いずれもTaleとの比較検証は行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'TaleはOllamaやLM Studioで動きますか？',
            a: 'チャットについては可能ですが、条件付きです。互換性はサーバーの機能とモデルに依存し、Taleがサーバーを代わりにインストールすることはありません。',
          },
          {
            q: 'Taleは有料ですか？',
            a: 'CommunityはMITライセンスで、無料でセルフホストできます。料金ページによれば、Enterpriseは年払いで月額250スイスフラン（税別、2か月分無料）で、25ユーザーと1TBのストレージを含みます。同ページにはユーザー1人あたり月12スイスフラン（14ユーロ）、追加1TBあたり月10スイスフラン（12ユーロ）も記載されており、モデルの利用料はプロバイダーの料金で請求されます。価格は開発元の表示どおりのスイスフランで、日本円には換算していません。',
          },
          {
            q: 'Claude CodeやCodexのサブスクリプションは使えますか？',
            a: '実行環境のページによれば、ベンダーのサブスクリプションは対応する実行環境でのみ使え、通常のチャットの認証情報としては使えず、Taleの計測と支出上限を迂回します。このように使う前に、サブスクリプション提供元の規約を確認してください。',
          },
          {
            q: 'Taleはどの言語でドキュメントがありますか？',
            a: 'READMEとドキュメントは英語、ドイツ語、フランス語で提供されています。日本語版のドキュメントは見つかりませんでした。アプリ自体が対応する表示言語は確認していません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Taleは、Dockerでの導入手順とローカルモデルサーバーへの接続方法が文書化された、公開されて間もないMITライセンスのチーム向け・AIエージェント向けワークスペースです。一方で、ローカル経路が対象にするのはチャットだけで、ハードウェア要件は公開されておらず、PromptQuorumはタスクを実行していないため、エージェントの結果の品質と完全にプライベートな構成は未確認です。すでにDockerを運用し、自前のモデルサーバーを管理できるチームに向いています。完全オフラインの構成が必要な場合は、先にすべてのデータ経路を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Taleのサイト](https://tale.dev)と[料金ページ](https://tale.dev/pricing) — 製品説明、スイスフランのプラン、開発元。2026年12月25日に確認。',
          '[プライバシーポリシー](https://tale.dev/legal/privacy-policy)と[利用規約](https://tale.dev/legal/terms-of-service) — 開発元、所在地、準拠法。',
          '[TaleのREADMEとリリース](https://github.com/tale-project/tale/releases) — MITライセンス、導入手順、2026年12月24日のバージョン0.5.115。',
          '[インストールガイド](https://docs.tale.dev/self-hosted/install/quickstart.md)と[ローカルモデルのチュートリアル](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) — 必要環境とローカルサーバー。',
          '[プロバイダーガイド](https://docs.tale.dev/self-hosted/configuration/providers.md)、[データ保管場所のガイド](https://docs.tale.dev/self-hosted/configuration/data-residency.md)、[エージェント実行環境](https://docs.tale.dev/platform/agents/harnesses.md) — ネットワーク規則、保存先、認証情報。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[n8nレビュー](/ja/power-local-llm/n8n-review) — AIノード付きのワークフロー自動化プラットフォーム。',
          '[Difyレビュー](/ja/power-local-llm/dify-ai-workflow-builder-review) — 検索とエージェントに対応したAIワークフロービルダー。',
          '[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — エージェントワークフロー向けのオーケストレーションフレームワーク。',
          '[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — 最小構成の自律エージェント。',
          '[ローカルLLMソフトウェアディレクトリ](/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'Análise do Tale: um modelo local não torna local todo o espaço de trabalho',
    seoTitle: 'Tale: um modelo local cobre só as requisições de chat',
    intro: 'O Tale é um espaço de trabalho de projetos de código aberto em que equipes e agentes de IA compartilham quadro de tarefas, arquivos e conhecimento. É feito pela Ruler GmbH, em Spiez, Suíça, e roda no seu próprio host Docker ou como serviço gerenciado. Esta análise reflete o [site do Tale](https://tale.dev), o README, a documentação e as notas de versão, lidos em 25 de dezembro de 2026; a versão 0.5.115 foi lançada em 24 de dezembro de 2026. A PromptQuorum não instalou nem testou o Tale.',
    metaDescription: 'O Tale é um espaço de trabalho MIT para equipes e agentes de IA. Ollama ou vLLM podem atender o chat, mas embeddings e agentes usam outros caminhos.',
    twitterDescription: 'O Tale é um espaço de trabalho MIT para equipes e agentes de IA. Ollama ou vLLM podem atender o chat, mas embeddings e agentes usam outros caminhos.',
    audience: 'Equipes e quem hospeda por conta própria e quer saber se o Tale pode rodar com modelos locais, o que ele exige para instalar, quanto custa e por onde os dados podem sair da rede.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Tale',
    targetKeywords: [
      'análise do tale',
      'tale espaço de trabalho agentes de ia',
      'tale.dev hospedagem própria',
      'tale modelos locais ollama',
      'espaço de trabalho open source para agentes de ia',
      'tale vs n8n',
    ],
    current_hardware_mentioned: [
      'Docker host',
      'Apple Silicon (ARM64)',
    ],
    leadAnswerBlock: '**O Tale (versão 0.5.115, lançada em 24 de dezembro de 2026) é um espaço de trabalho com licença MIT em que pessoas e agentes de IA trabalham nas mesmas tarefas, hospedado por você com Docker.** **Ele pode apontar para um servidor de modelos local, mas segundo a documentação isso cobre só o chat; confira cada caminho dos dados antes de chamar uma instalação de privada.**',
    quickAnswerTop: {
      pt: {
        question: 'O Tale pode rodar totalmente com modelos locais?',
        answer: 'Só em parte, segundo a documentação. O tutorial de modelos locais cita Ollama, LM Studio e vLLM para o chat e diz que um provedor de chat local controla apenas para onde vão as requisições de chat; embeddings, voz e ferramentas usam rotas próprias, e os agentes de código chegam ao modelo por um gateway separado.',
        bullets: [
          'Exige Docker Engine 24.0 ou mais recente com Compose; a primeira inicialização baixa vários GB.',
          'A edição Community é gratuita com licença MIT; a Enterprise acrescenta hospedagem e suporte pagos.',
          'Inclui nove ambientes de agentes, entre eles Claude Code, Codex, OpenCode e Qwen Code.',
          'É preciso uma credencial de provedor de modelos para a primeira resposta; o Tale não instala servidor de modelos.',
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
        label: 'Antes de instalar o Tale',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Tale?',
        anchor: 'what-is-tale',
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
        label: 'Modelos locais e fluxo de dados',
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
        label: 'Veredicto',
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
            text: 'O Tale é um espaço de trabalho hospedável por conta própria, com licença MIT, em que equipes atribuem tarefas a pessoas e a agentes de IA e revisam os relatórios e arquivos que voltam.',
          },
          {
            type: 'plain-terms',
            text: 'Você roda o Tale no Docker, conecta um provedor de modelos e os agentes passam a trabalhar nas tarefas em sandboxes, enquanto o quadro acompanha os resultados.',
          },
        ],
        items: [
          'Manutenção: a versão 0.5.115 foi lançada em 24 de dezembro de 2026, segundo a página de Releases do GitHub, então não se aplica aviso de projeto abandonado.',
          'Criador: Ruler GmbH, Spiez, Suíça, segundo a política de privacidade e os termos de serviço.',
          'Licença: MIT; segundo o README, Community e Enterprise incluem as mesmas funções do produto.',
          'Instalação: um script de linha de comando para macOS, Linux e Windows PowerShell mais Docker; não há mínimos de RAM nem de CPU informados.',
          'Base: o site, o README, a documentação e as notas de versão, lidos em 25 de dezembro de 2026, sem testes práticos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Tale. As afirmações sobre modelos locais, fluxo de dados e preços são do próprio criador, em páginas lidas em 25 de dezembro de 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Tale',
        content: '**O Tale precisa de Docker e de um provedor de modelos antes da primeira resposta, e um modelo de chat local não torna local o resto do espaço de trabalho.**',
        items: [
          'O que a página do projeto não destaca: segundo o [tutorial de modelos locais](https://docs.tale.dev/tutorials/admin/connect-local-provider.md), um provedor de chat local controla apenas para onde vão as requisições de chat; embeddings, voz, ferramentas e outros provedores usam rotas próprias.',
          'Limites conhecidos: o [guia de instalação](https://docs.tale.dev/self-hosted/install/quickstart.md) diz que hosts ARM64 precisam de emulação amd64 para o armazenamento de objetos incluído, que a porta 443 deve estar livre e que o Docker do sandbox vem desativado porque ativá-lo permite Docker aninhado com privilégios.',
          'Cuidado: segundo a [página de ambientes de agentes](https://docs.tale.dev/platform/agents/harnesses.md), assinaturas de fornecedores contornam a medição e os limites de gasto do Tale, e segundo as [notas da versão 0.5.115](https://github.com/tale-project/tale/releases/tag/v0.5.115) a conexão NAS salva de uma pessoa só é usada por automações que essa pessoa ou um administrador configurou.',
          'Alternativas: [n8n](/pt/power-local-llm/n8n-review) para fluxos de trabalho, [Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) para apps de agentes com recuperação ou [OpenClaw](/pt/power-local-llm/openclaw-review) para orquestração de agentes.',
          'O que esta página acrescenta: os limites dos modelos locais, as exigências de instalação e a lista de preços em um só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Tale.',
      },
      overview: {
        id: 'what-is-tale',
        title: 'O que é o Tale?',
        content: [
          '**O Tale é um espaço de trabalho de projetos de código aberto em que colegas e agentes de IA compartilham quadro de tarefas, arquivos, conhecimento e chat.** É feito pela Ruler GmbH, em Spiez, Suíça; o código tem licença MIT em [tale-project/tale](https://github.com/tale-project/tale) e o site do produto é [tale.dev](https://tale.dev).',
          'Segundo o README, você cria tarefas, atribui a pessoas ou agentes e revisa os relatórios e arquivos entregues; os agentes de projeto rodam em espaços de trabalho isolados e persistentes. Há também chat com um modo Arena que compara duas respostas de modelos, conhecimento para recuperação, automações com editor de fluxos, conectores e uma área de administração para papéis, provedores, políticas e registros de auditoria. Ao lado da hospedagem própria existe um serviço Cloud gerenciado.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Como obter',
        content: [
          '**O Tale é instalado por um script de linha de comando que monta uma instância baseada em Docker no macOS, Linux ou Windows.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[tale.dev](https://tale.dev)',
          },
          {
            'Opção': 'Instalação, macOS e Linux',
            'Como obter': 'Um comando do [README](https://github.com/tale-project/tale), depois `tale init my-project` e `tale dev`',
          },
          {
            'Opção': 'Instalação, Windows',
            'Como obter': 'Script PowerShell no [guia de instalação](https://docs.tale.dev/self-hosted/install/quickstart)',
          },
          {
            'Opção': 'Hospedagem gerenciada',
            'Como obter': '[Solicitar uma demonstração](https://tale.dev/request-demo)',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[docs.tale.dev](https://docs.tale.dev), em inglês, alemão e francês',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[tale.dev/legal/privacy-policy](https://tale.dev/legal/privacy-policy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/tale-project/tale](https://github.com/tale-project/tale)',
          },
        ],
        note: 'Versão analisada: 0.5.115, publicada em 24 de dezembro de 2026 segundo a página de Releases do GitHub, a atualização mais recente do projeto no momento da verificação. É uma instalação por terminal com Docker, não um instalador de clique duplo; no Windows é preciso Docker Desktop ou um motor equivalente.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Tale exige Docker Engine 24.0 ou mais recente com Compose, vários GB de disco e uma credencial de provedor de modelos.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'macOS, Linux ou Windows com PowerShell',
          },
          {
            Item: 'Docker',
            'O que dizem as fontes': 'Docker Engine 24.0 ou mais recente, contêineres Linux, Compose',
          },
          {
            Item: 'Disco',
            'O que dizem as fontes': '«Vários GB» de imagens na primeira inicialização, mais seus dados',
          },
          {
            Item: 'Memória e CPU',
            'O que dizem as fontes': 'Não informados no guia de instalação',
          },
          {
            Item: 'ARM64 e Apple Silicon',
            'O que dizem as fontes': 'O armazenamento de objetos incluído precisa de emulação amd64; o Docker Desktop a inclui',
          },
          {
            Item: 'Portas',
            'O que dizem as fontes': 'HTTPS na 443 por padrão; serviço de sandbox em 127.0.0.1:8003',
          },
          {
            Item: 'Modelo',
            'O que dizem as fontes': 'Uma credencial de provedor em Settings > AI providers',
          },
        ],
        note: 'A primeira inicialização abre um endereço HTTPS local com certificado autoassinado. Segundo o README, atender uma equipe exige ainda DNS, TLS, backups e controles de acesso.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do README ou da documentação do Tale; nenhum foi testado.**',
        ],
        items: [
          '**Tarefas e agentes.** Um quadro em que você atribui pessoas ou agentes de projeto, conduz os agentes com @menções nos comentários e revisa relatórios e arquivos.',
          '**Nove ambientes de agentes.** Claude Code, Codex, Cursor, Gemini CLI, Hermes, OpenClaw, OpenCode, Pi e Qwen Code; a disponibilidade depende da sua implantação, das credenciais e da capacidade do sandbox.',
          '**Chat e Arena.** Chat com fontes do conhecimento e um modo Arena que mostra duas respostas de modelos lado a lado.',
          '**Conhecimento e automações.** Documentos e conteúdo de sites preparados para recuperação e automações versionadas com inícios agendados e aprovações de conectores.',
          '**Administração.** Membros, papéis, provedores, políticas, uso e registros de auditoria, além de ajustes de salvaguardas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Modelos locais e fluxo de dados',
        content: [
          '**O Tale pode usar um servidor de modelos local, mas a documentação separa o chat de todo o resto.** O [tutorial de modelos locais](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) cita Ollama, LM Studio e vLLM, diz que o Tale não instala nem carrega o servidor e avisa que, dentro de um contêiner, localhost é esse contêiner. Hosts privados exigem uma liberação para toda a implantação, segundo o [guia de provedores](https://docs.tale.dev/self-hosted/configuration/providers.md).',
          'Segundo o [guia de residência de dados](https://docs.tale.dev/self-hosted/configuration/data-residency.md), registros, dados de conhecimento e arquivos originais têm configurações de armazenamento separadas, e onde um provedor de modelos ou conector processa uma requisição é outra questão; a indexação envia texto ao provedor de embeddings. O README acrescenta que hospedar por conta própria não mantém, sozinho, toda requisição local. Os agentes de código chegam ao modelo por um gateway de sandbox separado, então um chat funcionando não confirma o caminho dos agentes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria; a PromptQuorum não inspecionou o tráfego de rede do Tale. A página de ambientes diz que as credenciais de assinatura são colocadas no ambiente da sessão do agente.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Equipes com um host Docker** que querem um único espaço para tarefas, chat e agentes com licença MIT.',
          '**Operadores que conseguem manter um servidor de modelos local** e aceitam rotear embeddings e agentes separadamente.',
          '**Compradores que querem suporte do fabricante** e podem comparar o plano Enterprise com operar o Community por conta própria.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Operação totalmente local.** Nenhuma página lida diz que uma instalação totalmente offline funciona de ponta a ponta; embeddings, voz e sessões de agentes têm rotas próprias.',
          '**Requisitos de hardware.** O guia de instalação não dá mínimos de RAM, CPU ou GPU.',
          '**Qualidade dos resultados.** A PromptQuorum não executou tarefas; o exemplo de briefing de lançamento do README é ilustrativo.',
          '**Segurança.** Não foi encontrada auditoria externa.',
          '**Plano Cloud.** A página de preços lista Community e Enterprise; não foi encontrado preço separado para o Cloud gerenciado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[n8n](/pt/power-local-llm/n8n-review)',
            Plataformas: 'Web, Linux, Mac, Windows',
            'Preço / licença': 'Freemium / Sustainable Use License',
            'Principal diferença': 'Automação de fluxos com nós de IA; hospedável por conta própria com suporte a modelos locais',
          },
          {
            App: '[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)',
            Plataformas: 'Web, Linux',
            'Preço / licença': 'Freemium / Modified Apache 2.0',
            'Principal diferença': 'Construtor de fluxos de IA com recuperação e suporte a agentes',
          },
          {
            App: '[OpenClaw](/pt/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Framework de orquestração para fluxos de agentes',
          },
          {
            App: '[Agent Zero](/pt/power-local-llm/agent-zero-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Agente autônomo mínimo com capacidade de programar',
          },
        ],
        note: 'Compare preço, licença e plataformas atuais na página de cada app antes de escolher; nenhum deles foi testado frente ao Tale.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Tale funciona com Ollama ou LM Studio?',
            a: 'Sim para o chat, com condições: a compatibilidade depende dos recursos do servidor e do modelo, e o Tale não instala o servidor por você.',
          },
          {
            q: 'O Tale custa alguma coisa?',
            a: 'O Community é gratuito para hospedar por conta própria sob licença MIT. Segundo a página de preços, o Enterprise custa 250 CHF por mês mais impostos com cobrança anual (dois meses grátis), com 25 usuários e 1 TB de armazenamento incluídos; a página também lista 12 CHF (14 EUR) por usuário por mês e 10 CHF (12 EUR) por TB adicional por mês, e o uso de modelos é cobrado nas tarifas do seu provedor. Os valores estão em francos suíços, como o fornecedor os exibe, sem conversão para reais.',
          },
          {
            q: 'Posso usar minha assinatura do Claude Code ou do Codex?',
            a: 'A página de ambientes diz que assinaturas de fornecedores funcionam apenas com ambientes compatíveis, não servem como credenciais comuns de chat e contornam a medição e os limites de gasto do Tale. Confira os termos do provedor da assinatura antes de usá-la assim.',
          },
          {
            q: 'Em quais idiomas o Tale tem documentação?',
            a: 'O README e a documentação são oferecidos em inglês, alemão e francês. A PromptQuorum não verificou em quais idiomas de interface o próprio app está disponível.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Tale é um espaço de trabalho recente, com licença MIT, para equipes e agentes de IA, com instalação Docker documentada e caminho documentado até servidores de modelos locais. Em contrapartida, o caminho local cobre só o chat, os requisitos de hardware não são publicados e a PromptQuorum não executou tarefas, então a qualidade dos resultados dos agentes e uma instalação totalmente privada não estão verificadas. Serve a equipes que já operam Docker e conseguem manter o próprio servidor de modelos; quem precisa de uma pilha totalmente offline deve primeiro confirmar cada caminho dos dados.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Tale](https://tale.dev) e [página de preços](https://tale.dev/pricing) — descrição do produto, planos em CHF, criador; lidos em 25 de dezembro de 2026.',
          '[Política de privacidade](https://tale.dev/legal/privacy-policy) e [termos de serviço](https://tale.dev/legal/terms-of-service) — criador, endereço e lei aplicável.',
          '[README e releases do Tale](https://github.com/tale-project/tale/releases) — licença MIT, passos de instalação, versão 0.5.115 de 24 de dezembro de 2026.',
          '[Guia de instalação](https://docs.tale.dev/self-hosted/install/quickstart.md) e [tutorial de modelos locais](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) — requisitos e servidores locais.',
          '[Guia de provedores](https://docs.tale.dev/self-hosted/configuration/providers.md), [guia de residência de dados](https://docs.tale.dev/self-hosted/configuration/data-residency.md) e [ambientes de agentes](https://docs.tale.dev/platform/agents/harnesses.md) — regras de rede, armazenamento e credenciais.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do n8n](/pt/power-local-llm/n8n-review) — uma plataforma de automação de fluxos com nós de IA.',
          '[Análise do Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) — um construtor de fluxos de IA com recuperação e agentes.',
          '[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — um framework de orquestração para fluxos de agentes.',
          '[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo mínimo.',
          '[Diretório de software de IA local](/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'مراجعة Tale: النموذج المحلي لا يجعل مساحة العمل كلها محلية',
    seoTitle: 'Tale: النموذج المحلي يغطي طلبات الدردشة فقط لا الأدوات',
    intro: 'Tale مساحة عمل مفتوحة المصدر للمشاريع يتشارك فيها الفرق ووكلاء الذكاء الاصطناعي لوحة المهام والملفات والمعرفة. تصنعه شركة Ruler GmbH في شبيتس بسويسرا، ويعمل على خادم Docker الخاص بك أو كخدمة مُدارة. تعكس هذه المراجعة [موقع Tale](https://tale.dev) وملف README والتوثيق وملاحظات الإصدار التي قُرئت في 25 ديسمبر 2026؛ وصدر الإصدار 0.5.115 في 24 ديسمبر 2026. لم تثبّت PromptQuorum برنامج Tale ولم تختبره.',
    metaDescription: 'Tale مساحة عمل برخصة MIT للفرق ووكلاء الذكاء الاصطناعي. يخدم Ollama أو LM Studio أو vLLM الدردشة، أما التضمينات والوكلاء فلهم مسارات أخرى.',
    twitterDescription: 'Tale مساحة عمل برخصة MIT للفرق ووكلاء الذكاء الاصطناعي. يخدم Ollama أو LM Studio أو vLLM الدردشة، أما التضمينات والوكلاء فلهم مسارات أخرى.',
    audience: 'الفرق ومن يستضيفون بأنفسهم ممن يريدون معرفة هل يعمل Tale بنماذج محلية، وما الذي يحتاجه للتثبيت، وكم يكلّف، ومن أين قد تغادر البيانات الشبكة.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Tale',
    targetKeywords: [
      'مراجعة tale',
      'tale مساحة عمل وكلاء الذكاء الاصطناعي',
      'tale.dev استضافة ذاتية',
      'tale نماذج محلية ollama',
      'مساحة عمل مفتوحة المصدر لوكلاء الذكاء الاصطناعي',
      'tale مقابل n8n',
    ],
    current_hardware_mentioned: [
      'Docker host',
      'Apple Silicon (ARM64)',
    ],
    leadAnswerBlock: '**Tale (الإصدار 0.5.115، صدر في 24 ديسمبر 2026) مساحة عمل برخصة MIT يعمل فيها الأشخاص ووكلاء الذكاء الاصطناعي على المهام نفسها، وتستضيفها بنفسك عبر Docker.** **يمكن توجيهه إلى خادم نماذج محلي، لكن توثيقه يقول إن ذلك يخص الدردشة فقط؛ لذا افحص كل مسار للبيانات قبل أن تصف الإعداد بأنه خاص.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Tale بالكامل بنماذج محلية؟',
        answer: 'جزئيًا فقط بحسب توثيقه. يذكر شرح النماذج المحلية Ollama وLM Studio وvLLM للدردشة، ويقول إن مزوّد الدردشة المحلي يتحكم فقط في وجهة طلبات الدردشة؛ أما التضمينات والصوت والأدوات فلها مساراتها، ووكلاء البرمجة يصلون إلى النموذج عبر بوابة منفصلة.',
        bullets: [
          'يتطلب Docker Engine 24.0 أو أحدث مع Compose؛ ويحمّل أول تشغيل عدة جيجابايت.',
          'إصدار Community مجاني برخصة MIT؛ ويضيف Enterprise الاستضافة والدعم مقابل رسوم.',
          'يضم تسع بيئات تشغيل للوكلاء، منها Claude Code وCodex وOpenCode وQwen Code.',
          'يلزم مفتاح اعتماد لمزوّد نماذج للرد الأول؛ ولا يثبّت Tale خادم نماذج.',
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
        label: 'قبل تثبيت Tale',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Tale؟',
        anchor: 'what-is-tale',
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
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'النماذج المحلية وتدفق البيانات',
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
            text: 'Tale مساحة عمل قابلة للاستضافة الذاتية برخصة MIT، تسند فيها الفرق المهام إلى أشخاص ووكلاء ذكاء اصطناعي وتراجع التقارير والملفات العائدة.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّل Tale في Docker وتربطه بمزوّد نماذج، ثم يعمل الوكلاء على المهام داخل بيئات معزولة بينما تتتبع اللوحة نتائجهم.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.5.115 في 24 ديسمبر 2026 بحسب صفحة Releases على GitHub، فلا ينطبق تحذير المشروع المتوقف.',
          'الجهة المصنِّعة: Ruler GmbH في شبيتس بسويسرا، بحسب سياسة الخصوصية وشروط الخدمة.',
          'الرخصة: MIT؛ وبحسب README يتضمن Community وEnterprise الميزات نفسها.',
          'التثبيت: سكربت سطر أوامر لأنظمة macOS وLinux وWindows PowerShell مع Docker؛ ولا تُذكر حدود دنيا للذاكرة أو المعالج.',
          'الأساس: الموقع وREADME والتوثيق وملاحظات الإصدار، قُرئت في 25 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum برنامج Tale ولم تشغّله ولم تقِس أداءه. ما يخص النماذج المحلية وتدفق البيانات والأسعار هو كلام الجهة المصنِّعة نفسها في صفحات قُرئت في 25 ديسمبر 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Tale',
        content: '**يحتاج Tale إلى Docker ومزوّد نماذج قبل أول رد، والنموذج المحلي للدردشة لا يجعل بقية مساحة العمل محلية.**',
        items: [
          'ما لا تبرزه صفحة المشروع: بحسب [شرح النماذج المحلية](https://docs.tale.dev/tutorials/admin/connect-local-provider.md)، يتحكم مزوّد الدردشة المحلي فقط في وجهة طلبات الدردشة؛ أما التضمينات والصوت والأدوات والمزوّدون الآخرون فلها مساراتها.',
          'حدود معروفة: يقول [دليل التثبيت](https://docs.tale.dev/self-hosted/install/quickstart.md) إن أجهزة ARM64 تحتاج محاكاة amd64 لمخزن الكائنات المرفق، وإن المنفذ 443 يجب أن يكون حرًّا، وإن Docker داخل البيئة المعزولة معطّل افتراضيًا لأن تفعيله يسمح بـ Docker متداخل بصلاحيات مرتفعة.',
          'تنبيه: بحسب [صفحة بيئات تشغيل الوكلاء](https://docs.tale.dev/platform/agents/harnesses.md)، تتجاوز اشتراكات الجهات المزوّدة قياس Tale وحدود إنفاقه، وبحسب [ملاحظات الإصدار 0.5.115](https://github.com/tale-project/tale/releases/tag/v0.5.115) لا يستخدم اتصال NAS المحفوظ لشخص ما إلا الأتمتة التي أعدّها هو أو مسؤول.',
          'البدائل: [n8n](/ar/power-local-llm/n8n-review) لسير العمل، أو [Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) لتطبيقات الوكلاء مع الاسترجاع، أو [OpenClaw](/ar/power-local-llm/openclaw-review) لتنسيق الوكلاء.',
          'ما تضيفه هذه الصفحة: حدود النماذج المحلية ومتطلبات التثبيت وقائمة الأسعار في مكان واحد.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum برنامج Tale ولم تختبره.',
      },
      overview: {
        id: 'what-is-tale',
        title: 'ما هو Tale؟',
        content: [
          '**Tale مساحة عمل مفتوحة المصدر للمشاريع، يتشارك فيها الزملاء ووكلاء الذكاء الاصطناعي لوحة المهام والملفات والمعرفة والدردشة.** تصنعه Ruler GmbH في شبيتس بسويسرا؛ والشيفرة برخصة MIT على [tale-project/tale](https://github.com/tale-project/tale)، وموقع المنتج [tale.dev](https://tale.dev).',
          'بحسب README تنشئ مهام وتسندها إلى أشخاص أو وكلاء وتراجع تقاريرهم وملفاتهم المسلَّمة؛ ويعمل وكلاء المشروع في مساحات عمل معزولة دائمة. وفيه أيضًا دردشة بوضع Arena يقارن إجابتين من نموذجين، ومعرفة للاسترجاع، وأتمتة بمحرر لسير العمل، وموصلات، ولوحة إدارة للأدوار والمزوّدين والسياسات وسجلات التدقيق. وتوجد خدمة Cloud مُدارة إلى جانب الاستضافة الذاتية.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'كيفية الحصول عليه',
        content: [
          '**يُثبَّت Tale بسكربت سطر أوامر يُعدّ نسخة قائمة على Docker على macOS أو Linux أو Windows.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[tale.dev](https://tale.dev)',
          },
          {
            'الخيار': 'التثبيت على macOS وLinux',
            'كيفية الحصول عليه': 'أمر واحد من [README](https://github.com/tale-project/tale)، ثم `tale init my-project` و`tale dev`',
          },
          {
            'الخيار': 'التثبيت على Windows',
            'كيفية الحصول عليه': 'سكربت PowerShell في [دليل التثبيت](https://docs.tale.dev/self-hosted/install/quickstart)',
          },
          {
            'الخيار': 'استضافة مُدارة',
            'كيفية الحصول عليه': '[طلب عرض توضيحي](https://tale.dev/request-demo)',
          },
          {
            'الخيار': 'التوثيق',
            'كيفية الحصول عليه': '[docs.tale.dev](https://docs.tale.dev) بالإنجليزية والألمانية والفرنسية',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[tale.dev/legal/privacy-policy](https://tale.dev/legal/privacy-policy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/tale-project/tale](https://github.com/tale-project/tale)',
          },
        ],
        note: 'الإصدار المراجَع: 0.5.115، نُشر في 24 ديسمبر 2026 بحسب صفحة Releases على GitHub، وهو آخر تحديث للمشروع وقت الفحص. هذا إعداد عبر الطرفية مع Docker وليس مثبّتًا بنقرتين؛ ويحتاج Windows إلى Docker Desktop أو محرك مكافئ.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحتاج Tale إلى Docker Engine 24.0 أو أحدث مع Compose، وعدة جيجابايت من القرص، ومفتاح اعتماد لمزوّد نماذج.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'macOS أو Linux أو Windows مع PowerShell',
          },
          {
            'البند': 'Docker',
            'ما تقوله المصادر': 'Docker Engine 24.0 أو أحدث، حاويات Linux، Compose',
          },
          {
            'البند': 'القرص',
            'ما تقوله المصادر': '«عدة جيجابايت» للصور عند أول تشغيل، إضافة إلى بياناتك',
          },
          {
            'البند': 'الذاكرة والمعالج',
            'ما تقوله المصادر': 'غير مذكورة في دليل التثبيت',
          },
          {
            'البند': 'ARM64 وApple Silicon',
            'ما تقوله المصادر': 'يحتاج مخزن الكائنات المرفق إلى محاكاة amd64؛ وDocker Desktop يتضمنها',
          },
          {
            'البند': 'المنافذ',
            'ما تقوله المصادر': 'HTTPS على 443 افتراضيًا؛ وخدمة البيئة المعزولة على 127.0.0.1:8003',
          },
          {
            'البند': 'النموذج',
            'ما تقوله المصادر': 'مفتاح اعتماد مزوّد في Settings > AI providers',
          },
        ],
        note: 'يفتح أول تشغيل عنوان HTTPS محليًا بشهادة موقّعة ذاتيًا. وبحسب README، تحتاج خدمة فريق أيضًا إلى DNS وTLS ونسخ احتياطية وضوابط وصول.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من README أو توثيق Tale؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**المهام والوكلاء.** لوحة مهام تُسند فيها أشخاصًا أو وكلاء مشروع، وتوجّه الوكلاء بإشارات @ في التعليقات، وتراجع التقارير والملفات.',
          '**تسع بيئات تشغيل للوكلاء.** Claude Code وCodex وCursor وGemini CLI وHermes وOpenClaw وOpenCode وPi وQwen Code؛ وتتوقف إتاحتها على النشر والاعتمادات وسعة البيئة المعزولة.',
          '**الدردشة وArena.** دردشة بمصادر من المعرفة، ووضع Arena يعرض إجابتين من نموذجين جنبًا إلى جنب.',
          '**المعرفة والأتمتة.** مستندات ومحتوى مواقع مجهّزة للاسترجاع، وأتمتة بإصدارات مع بدايات مجدولة وموافقات للموصلات.',
          '**الإدارة.** الأعضاء والأدوار والمزوّدون والسياسات والاستخدام وسجلات التدقيق، إضافة إلى إعدادات الضوابط.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'النماذج المحلية وتدفق البيانات',
        content: [
          '**يمكن لـ Tale استخدام خادم نماذج محلي، لكن التوثيق يفصل الدردشة عن كل ما عداها.** يذكر [شرح النماذج المحلية](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) كلًّا من Ollama وLM Studio وvLLM، ويقول إن Tale لا يثبّت الخادم ولا يحمّله، وينبّه إلى أن localhost داخل الحاوية يعني تلك الحاوية. وتحتاج المضيفات الخاصة إلى تفعيل على مستوى النشر كله بحسب [دليل المزوّدين](https://docs.tale.dev/self-hosted/configuration/providers.md).',
          'بحسب [دليل موقع البيانات](https://docs.tale.dev/self-hosted/configuration/data-residency.md)، للسجلات وبيانات المعرفة والملفات الأصلية إعدادات تخزين منفصلة، ومكان معالجة مزوّد النماذج أو الموصل للطلب مسألة أخرى؛ والفهرسة ترسل نصًّا إلى مزوّد التضمينات. ويضيف README أن الاستضافة الذاتية وحدها لا تُبقي كل طلب محليًّا. ويصل وكلاء البرمجة إلى النموذج عبر بوابة بيئة معزولة منفصلة، فلا تؤكد دردشة تعمل سلامة مسار الوكلاء.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات الجهة المصنِّعة وليست نتائج تدقيق؛ ولم تفحص PromptQuorum حركة الشبكة في Tale. وتقول صفحة بيئات التشغيل إن اعتمادات الاشتراك توضع في بيئة جلسة الوكيل.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الفرق التي لديها خادم Docker** وتريد مساحة واحدة للمهام والدردشة والوكلاء برخصة MIT.',
          '**المشغّلون القادرون على تشغيل خادم نماذج محلي** والراغبون في توجيه التضمينات والوكلاء على نحو منفصل.',
          '**المشترون الراغبون في دعم من الجهة المصنِّعة** والقادرون على مقارنة خطة Enterprise بتشغيل Community بأنفسهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**التشغيل المحلي الكامل.** لا تقول أي صفحة مقروءة إن إعدادًا بلا اتصال كليًّا يعمل من البداية إلى النهاية؛ فللتضمينات والصوت وجلسات الوكلاء مساراتها.',
          '**متطلبات العتاد.** لا يذكر دليل التثبيت حدًّا أدنى للذاكرة أو المعالج أو بطاقة الرسوميات.',
          '**جودة النتائج.** لم تنفّذ PromptQuorum أي مهام؛ ومثال موجز الإطلاق في README توضيحي.',
          '**الأمان.** لم يُعثر على تدقيق خارجي.',
          '**خطة Cloud.** تعرض صفحة الأسعار Community وEnterprise؛ ولم يُعثر على سعر مستقل لخدمة Cloud المُدارة.',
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
          'الفرق الأبرز',
        ],
        rows: [
          {
            'التطبيق': '[n8n](/ar/power-local-llm/n8n-review)',
            'المنصات': 'Web, Linux, Mac, Windows',
            'السعر / الترخيص': 'Freemium / Sustainable Use License',
            'الفرق الأبرز': 'أتمتة سير العمل بعقد ذكاء اصطناعي؛ قابل للاستضافة الذاتية مع دعم النماذج المحلية',
          },
          {
            'التطبيق': '[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)',
            'المنصات': 'Web, Linux',
            'السعر / الترخيص': 'Freemium / Modified Apache 2.0',
            'الفرق الأبرز': 'منشئ سير عمل بالذكاء الاصطناعي مع الاسترجاع ودعم الوكلاء',
          },
          {
            'التطبيق': '[OpenClaw](/ar/power-local-llm/openclaw-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'إطار تنسيق لسير عمل الوكلاء',
          },
          {
            'التطبيق': '[Agent Zero](/ar/power-local-llm/agent-zero-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'وكيل مستقل بسيط قادر على البرمجة',
          },
        ],
        note: 'قارن السعر والترخيص والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي منها مقابل Tale.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Tale مع Ollama أو LM Studio؟',
            a: 'نعم للدردشة، بشروط: يعتمد التوافق على ميزات الخادم والنموذج، ولا يثبّت Tale الخادم نيابةً عنك.',
          },
          {
            q: 'هل يكلّف Tale شيئًا؟',
            a: 'إصدار Community مجاني للاستضافة الذاتية برخصة MIT. وبحسب صفحة الأسعار، تبلغ Enterprise 250 CHF شهريًا زائد ضريبة القيمة المضافة مع فوترة سنوية (شهران مجانًا)، وتشمل 25 مستخدمًا وتخزين 1 TB؛ وتذكر الصفحة أيضًا 12 CHF (14 EUR) لكل مستخدم شهريًا و10 CHF (12 EUR) لكل TB إضافي شهريًا، ويُفوتَر استخدام النماذج بأسعار مزوّدك.',
          },
          {
            q: 'هل يمكنني استخدام اشتراك Claude Code أو Codex؟',
            a: 'تقول صفحة بيئات التشغيل إن اشتراكات الجهات المزوّدة تعمل فقط مع بيئات متوافقة، ولا تصلح كاعتمادات دردشة عادية، وتتجاوز قياس Tale وحدود إنفاقه. راجع شروط مزوّد الاشتراك قبل استخدامه بهذه الطريقة.',
          },
          {
            q: 'بأي لغات يتوفر توثيق Tale؟',
            a: 'يتوفر README والتوثيق بالإنجليزية والألمانية والفرنسية. ولم تتحقق PromptQuorum من لغات واجهة التطبيق نفسه.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Tale مساحة عمل حديثة برخصة MIT للفرق ووكلاء الذكاء الاصطناعي، مع تثبيت Docker موثَّق ومسار موثَّق إلى خوادم النماذج المحلية. في المقابل، يغطي المسار المحلي الدردشة فقط، ومتطلبات العتاد غير منشورة، ولم تنفّذ PromptQuorum أي مهام، فجودة نتائج الوكلاء وإعداد خاص بالكامل أمران غير مؤكدين. يناسب الفرق التي تشغّل Docker فعلًا وتستطيع إدارة خادم نماذج خاص بها؛ ومن يحتاج حزمة بلا اتصال كليًّا فعليه أن يتحقق أولًا من كل مسار للبيانات.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Tale](https://tale.dev) و[صفحة الأسعار](https://tale.dev/pricing) — وصف المنتج والخطط بالفرنك السويسري والجهة المصنِّعة؛ قُرئت في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://tale.dev/legal/privacy-policy) و[شروط الخدمة](https://tale.dev/legal/terms-of-service) — الجهة المصنِّعة والعنوان والقانون الواجب التطبيق.',
          '[README وإصدارات Tale](https://github.com/tale-project/tale/releases) — رخصة MIT وخطوات التثبيت والإصدار 0.5.115 في 24 ديسمبر 2026.',
          '[دليل التثبيت](https://docs.tale.dev/self-hosted/install/quickstart.md) و[شرح النماذج المحلية](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) — المتطلبات والخوادم المحلية.',
          '[دليل المزوّدين](https://docs.tale.dev/self-hosted/configuration/providers.md) و[دليل موقع البيانات](https://docs.tale.dev/self-hosted/configuration/data-residency.md) و[بيئات تشغيل الوكلاء](https://docs.tale.dev/platform/agents/harnesses.md) — قواعد الشبكة والتخزين والاعتمادات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة n8n](/ar/power-local-llm/n8n-review) — منصة أتمتة سير عمل بعقد ذكاء اصطناعي.',
          '[مراجعة Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) — منشئ سير عمل بالذكاء الاصطناعي مع الاسترجاع والوكلاء.',
          '[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — إطار تنسيق لسير عمل الوكلاء.',
          '[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل بسيط.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Tale 评测：本地模型并不能让整个工作区都变成本地',
    seoTitle: 'Tale 评测：本地模型只覆盖聊天请求，不覆盖整个工作区',
    intro: 'Tale 是一个开源的项目工作区，团队与 AI 智能体在其中共享任务看板、文件和知识库。它由瑞士施皮茨的 Ruler GmbH 开发，可运行在你自己的 Docker 主机上，也可作为托管服务使用。本评测基于 [Tale 官网](https://tale.dev)、README、文档和发布说明，阅读日期为 2026 年 12 月 25 日；0.5.115 版本发布于 2026 年 12 月 24 日。PromptQuorum 没有安装或测试过 Tale。',
    metaDescription: 'Tale 是 MIT 许可的团队与 AI 智能体工作区。聊天可用 Ollama、LM Studio 或 vLLM 等本地模型服务器，但嵌入、工具和智能体走其他路径。',
    twitterDescription: 'Tale 是 MIT 许可的团队与 AI 智能体工作区。聊天可用 Ollama、LM Studio 或 vLLM 等本地模型服务器，但嵌入、工具和智能体走其他路径。',
    audience: '想了解 Tale 能否使用本地模型、安装需要什么、费用如何，以及数据可能从哪里离开网络的团队和自托管用户。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tale 评测',
    targetKeywords: [
      'tale 评测',
      'tale ai 智能体工作区',
      'tale.dev 自托管',
      'tale 本地模型 ollama',
      '开源 ai 智能体工作区',
      'tale 对比 n8n',
    ],
    current_hardware_mentioned: [
      'Docker host',
      'Apple Silicon (ARM64)',
    ],
    leadAnswerBlock: '**Tale（0.5.115 版，2026 年 12 月 24 日发布）是 MIT 许可的工作区，人和 AI 智能体在其中处理同样的任务，由你用 Docker 自行托管。** **它可以连接本地模型服务器，但据其文档，这只适用于聊天；在把某个部署称为私有之前，请逐一核对每条数据路径。**',
    quickAnswerTop: {
      zh: {
        question: 'Tale 能完全使用本地模型运行吗？',
        answer: '据其文档，只能部分做到。本地模型教程为聊天列出了 Ollama、LM Studio 和 vLLM，并说明本地聊天提供方只决定聊天请求发往何处；嵌入、语音和工具走各自的路径，编码智能体则通过另一个网关访问模型。',
        bullets: [
          '需要 Docker Engine 24.0 或更新版本及 Compose；首次启动会下载数 GB。',
          'Community 版在 MIT 许可下免费；Enterprise 另有付费的托管与支持。',
          '内置九种智能体运行环境，包括 Claude Code、Codex、OpenCode 和 Qwen Code。',
          '首次回复需要模型提供方的凭据；Tale 不会安装模型服务器。',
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
        label: '安装 Tale 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Tale 是什么？',
        anchor: 'what-is-tale',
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
        label: '资料确认的功能',
        anchor: 'key-features',
      },
      {
        label: '本地模型与数据流向',
        anchor: 'privacy',
      },
      {
        label: '适合谁使用',
        anchor: 'who-should-use',
      },
      {
        label: '我们无法核实的内容',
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
            text: 'Tale 是可自托管、MIT 许可的工作区，团队在其中把任务分配给人和 AI 智能体，并审阅返回的报告和文件。',
          },
          {
            type: 'plain-terms',
            text: '你在 Docker 中运行 Tale 并连接模型提供方，智能体随后在沙箱中处理任务，看板记录它们的结果。',
          },
        ],
        items: [
          '维护状态：据 GitHub Releases 页面，0.5.115 版发布于 2026 年 12 月 24 日，因此不适用项目停更警告。',
          '开发方：据其隐私政策和服务条款，为瑞士施皮茨的 Ruler GmbH。',
          '许可证：MIT；据 README，Community 与 Enterprise 包含相同的产品功能。',
          '安装：适用于 macOS、Linux 和 Windows PowerShell 的命令行脚本，外加 Docker；未给出内存和 CPU 的最低要求。',
          '依据：官网、README、文档和发布说明，阅读日期为 2026 年 12 月 25 日，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测评过 Tale。关于本地模型、数据流向和价格的说法均出自开发方自己在 2026 年 12 月 25 日所读页面。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Tale 之前',
        content: '**Tale 在第一次回复前就需要 Docker 和模型提供方，而本地聊天模型并不会让工作区的其余部分变成本地。**',
        items: [
          '项目页面没有突出的一点：据[本地模型教程](https://docs.tale.dev/tutorials/admin/connect-local-provider.md)，本地聊天提供方只决定聊天请求发往何处；嵌入、语音、工具和其他提供方走各自的路径。',
          '已知限制：[安装指南](https://docs.tale.dev/self-hosted/install/quickstart.md)说明，ARM64 主机需要为内置对象存储提供 amd64 模拟，443 端口必须空闲，沙箱内的 Docker 默认关闭，因为启用它会允许特权嵌套 Docker。',
          '需要留意：据[智能体运行环境页面](https://docs.tale.dev/platform/agents/harnesses.md)，厂商订阅会绕过 Tale 的计量和支出上限；据 [0.5.115 发布说明](https://github.com/tale-project/tale/releases/tag/v0.5.115)，个人已保存的 NAS 连接只供该本人或管理员设置的自动化使用。',
          '替代方案：工作流可看 [n8n](/zh/power-local-llm/n8n-review)，带检索的智能体应用可看 [Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)，智能体编排可看 [OpenClaw](/zh/power-local-llm/openclaw-review)。',
          '本页补充的内容：把本地模型的限制、安装需求和价格放在同一处。',
        ],
        note: '阅读日期为 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 Tale。',
      },
      overview: {
        id: 'what-is-tale',
        title: 'Tale 是什么？',
        content: [
          '**Tale 是一个开源的项目工作区，队友和 AI 智能体在其中共享任务看板、文件、知识库和聊天。** 它由瑞士施皮茨的 Ruler GmbH 开发；代码以 MIT 许可发布在 [tale-project/tale](https://github.com/tale-project/tale)，产品官网为 [tale.dev](https://tale.dev)。',
          '据 README，你可以创建任务、分配给人或智能体，并审阅他们的报告和交付文件；项目智能体运行在持久的沙箱工作区中。此外还有带 Arena 模式的聊天（并排比较两个模型的回答）、用于检索的知识库、带工作流编辑器的自动化、连接器，以及管理角色、提供方、策略和审计记录的管理区。除自托管外，还有托管的 Cloud 服务。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '获取方式',
        content: [
          '**Tale 通过命令行脚本安装，在 macOS、Linux 或 Windows 上搭建基于 Docker 的实例。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': '官网',
            '获取方式': '[tale.dev](https://tale.dev)',
          },
          {
            '选项': '安装（macOS 和 Linux）',
            '获取方式': '[README](https://github.com/tale-project/tale) 中的一条命令，然后运行 `tale init my-project` 和 `tale dev`',
          },
          {
            '选项': '安装（Windows）',
            '获取方式': '[安装指南](https://docs.tale.dev/self-hosted/install/quickstart)中的 PowerShell 脚本',
          },
          {
            '选项': '托管服务',
            '获取方式': '[申请演示](https://tale.dev/request-demo)',
          },
          {
            '选项': '文档',
            '获取方式': '[docs.tale.dev](https://docs.tale.dev)，提供英语、德语和法语',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[tale.dev/legal/privacy-policy](https://tale.dev/legal/privacy-policy)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/tale-project/tale](https://github.com/tale-project/tale)',
          },
        ],
        note: '评测版本：0.5.115，据 GitHub Releases 页面发布于 2026 年 12 月 24 日，是核查时的最新上游更新。这是需要终端和 Docker 的安装方式，不是双击安装包；Windows 需要 Docker Desktop 或等效引擎。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**Tale 需要 Docker Engine 24.0 或更新版本及 Compose、数 GB 磁盘空间和模型提供方的凭据。**',
        ],
        columns: [
          '项目',
          '资料所述',
        ],
        rows: [
          {
            '项目': '操作系统',
            '资料所述': 'macOS、Linux，或带 PowerShell 的 Windows',
          },
          {
            '项目': 'Docker',
            '资料所述': 'Docker Engine 24.0 或更新、Linux 容器、Compose',
          },
          {
            '项目': '磁盘',
            '资料所述': '首次启动镜像需要“数 GB”，另加你的数据',
          },
          {
            '项目': '内存和 CPU',
            '资料所述': '安装指南未说明',
          },
          {
            '项目': 'ARM64 与 Apple Silicon',
            '资料所述': '内置对象存储需要 amd64 模拟；Docker Desktop 已包含',
          },
          {
            '项目': '端口',
            '资料所述': 'HTTPS 默认 443；沙箱服务在 127.0.0.1:8003',
          },
          {
            '项目': '模型',
            '资料所述': '在 Settings > AI providers 中添加提供方凭据',
          },
        ],
        note: '首次启动会打开使用自签名证书的本地 HTTPS 地址。据 README，面向团队提供服务还需要 DNS、TLS、备份和访问控制。',
      },
      features: {
        id: 'key-features',
        title: '资料确认的功能',
        content: [
          '**以下每一项都来自 Tale 的 README 或文档；均未经测试。**',
        ],
        items: [
          '**任务与智能体。** 可把任务分配给人或项目智能体，在评论中用 @提及引导智能体，并审阅报告和文件的任务看板。',
          '**九种智能体运行环境。** Claude Code、Codex、Cursor、Gemini CLI、Hermes、OpenClaw、OpenCode、Pi 和 Qwen Code；是否可用取决于你的部署、凭据和沙箱容量。',
          '**聊天与 Arena。** 带知识库来源的聊天，以及并排显示两个模型回答的 Arena 模式。',
          '**知识库与自动化。** 为检索准备好的文档和网站内容，以及带定时启动和连接器审批的版本化自动化。',
          '**管理。** 成员、角色、提供方、策略、用量和审计记录，以及护栏设置。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '本地模型与数据流向',
        content: [
          '**Tale 可以使用本地模型服务器，但文档把聊天与其余部分分开。** [本地模型教程](https://docs.tale.dev/tutorials/admin/connect-local-provider.md)列出了 Ollama、LM Studio 和 vLLM，说明 Tale 不会安装或加载服务器，并提醒容器内的 localhost 指的是该容器本身。据[提供方指南](https://docs.tale.dev/self-hosted/configuration/providers.md)，私有主机需要对整个部署统一开启许可。',
          '据[数据驻留指南](https://docs.tale.dev/self-hosted/configuration/data-residency.md)，应用记录、知识数据和原始文件各有独立的存储设置，而模型提供方或连接器在何处处理请求则是另一回事；建立索引会把文本发送给嵌入提供方。README 补充说，仅靠自托管并不能让每个请求都留在本地。编码智能体通过另一个沙箱网关访问模型，因此聊天能用并不能证明智能体路径也能用。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发方的说法，不是审计结果；PromptQuorum 没有检查 Tale 的网络流量。运行环境页面说明，订阅凭据会被放入智能体会话的环境中。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**拥有 Docker 主机的团队**，希望在一个 MIT 许可的工作区里管理任务、聊天和智能体。',
          '**能运维本地模型服务器的管理员**，并愿意分别配置嵌入和智能体的路径。',
          '**需要厂商支持的采购方**，可以拿 Enterprise 方案与自行运行 Community 版作比较。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**完全本地运行。** 读过的页面都没有说完全离线的部署能端到端运行；嵌入、语音和智能体会话各有自己的路径。',
          '**硬件需求。** 安装指南没有给出内存、CPU 或 GPU 的最低要求。',
          '**结果质量。** PromptQuorum 没有运行任何任务；README 中的发布简报示例仅作说明。',
          '**安全性。** 未找到外部审计。',
          '**Cloud 方案。** 价格页列出 Community 和 Enterprise；未找到托管 Cloud 的单独价格。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[n8n](/zh/power-local-llm/n8n-review)',
            '平台': 'Web、Linux、Mac、Windows',
            '价格 / 许可证': 'Freemium / Sustainable Use License',
            '主要区别': '带 AI 节点的工作流自动化；可自托管并支持本地模型',
          },
          {
            '应用': '[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)',
            '平台': 'Web、Linux',
            '价格 / 许可证': 'Freemium / Modified Apache 2.0',
            '主要区别': '支持检索和智能体的 AI 工作流构建器',
          },
          {
            '应用': '[OpenClaw](/zh/power-local-llm/openclaw-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '面向智能体工作流的编排框架',
          },
          {
            '应用': '[Agent Zero](/zh/power-local-llm/agent-zero-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '具备编码能力的极简自主智能体',
          },
        ],
        note: '选择前请在各应用自己的页面核对当前的价格、许可证和平台；这些应用均未与 Tale 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Tale 能配合 Ollama 或 LM Studio 使用吗？',
            a: '聊天可以，但有条件：兼容性取决于服务器的功能和模型，且 Tale 不会替你安装服务器。',
          },
          {
            q: 'Tale 要花钱吗？',
            a: 'Community 版可在 MIT 许可下免费自托管。据价格页，Enterprise 按年付费为每月 250 CHF 另加增值税（赠送两个月），含 25 个用户和 1 TB 存储；页面还列出每用户每月 12 CHF（14 EUR）、每多 1 TB 每月 10 CHF（12 EUR），模型用量按你所选提供方的费率结算。',
          },
          {
            q: '我能使用自己的 Claude Code 或 Codex 订阅吗？',
            a: '运行环境页面说明，厂商订阅只能配合兼容的运行环境使用，不能用作普通聊天凭据，并且会绕过 Tale 的计量和支出上限。以这种方式使用之前，请先查看订阅提供方自己的条款。',
          },
          {
            q: 'Tale 有哪些语言的文档？',
            a: 'README 和文档提供英语、德语和法语版本。PromptQuorum 没有核实应用本身提供哪些界面语言。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Tale 是一个发布不久、MIT 许可的团队与 AI 智能体工作区，有文档完备的 Docker 安装方式，也有连接本地模型服务器的文档化路径。另一方面，本地路径只覆盖聊天，硬件需求未公布，PromptQuorum 也没有运行任务，因此智能体结果的质量和完全私有的部署都未经核实。它适合已在运行 Docker、并能自行运维模型服务器的团队；需要完全离线方案的人，应先确认每一条数据路径。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Tale 官网](https://tale.dev)和[价格页](https://tale.dev/pricing) — 产品说明、以 CHF 计价的方案、开发方；阅读日期为 2026 年 12 月 25 日。',
          '[隐私政策](https://tale.dev/legal/privacy-policy)和[服务条款](https://tale.dev/legal/terms-of-service) — 开发方、地址和适用法律。',
          '[Tale README 与发布页](https://github.com/tale-project/tale/releases) — MIT 许可、安装步骤、2026 年 12 月 24 日的 0.5.115 版本。',
          '[安装指南](https://docs.tale.dev/self-hosted/install/quickstart.md)和[本地模型教程](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) — 运行要求与本地服务器。',
          '[提供方指南](https://docs.tale.dev/self-hosted/configuration/providers.md)、[数据驻留指南](https://docs.tale.dev/self-hosted/configuration/data-residency.md)和[智能体运行环境](https://docs.tale.dev/platform/agents/harnesses.md) — 网络规则、存储和凭据。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[n8n 评测](/zh/power-local-llm/n8n-review) — 带 AI 节点的工作流自动化平台。',
          '[Dify 评测](/zh/power-local-llm/dify-ai-workflow-builder-review) — 支持检索和智能体的 AI 工作流构建器。',
          '[OpenClaw 评测](/zh/power-local-llm/openclaw-review) — 面向智能体工作流的编排框架。',
          '[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 极简自主智能体。',
          '[本地大模型软件目录](/directory) — 本地 AI 工具的完整目录。',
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
    title: 'Tale 리뷰: 로컬 모델을 써도 워크스페이스 전체가 로컬이 되지는 않습니다',
    seoTitle: 'Tale 리뷰: 로컬 모델은 채팅 요청만 다룹니다',
    intro: 'Tale은 팀과 AI 에이전트가 작업 보드, 파일, 지식을 함께 쓰는 오픈소스 프로젝트 워크스페이스입니다. 스위스 슈피츠의 Ruler GmbH가 만들었으며, 직접 운영하는 Docker 호스트나 관리형 서비스로 사용할 수 있습니다. 이 리뷰는 [Tale 사이트](https://tale.dev), README, 문서, 릴리스 노트를 2026년 12월 25일에 확인한 내용에 기반하며, 0.5.115 버전은 2026년 12월 24일에 공개되었습니다. PromptQuorum은 Tale을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Tale은 MIT 라이선스의 팀·AI 에이전트 워크스페이스입니다. 채팅은 Ollama 같은 로컬 모델을 쓰지만 임베딩과 도구는 다른 경로를 탑니다.',
    twitterDescription: 'Tale은 MIT 라이선스의 팀·AI 에이전트 워크스페이스입니다. 채팅은 Ollama 같은 로컬 모델을 쓰지만 임베딩과 도구는 다른 경로를 탑니다.',
    audience: 'Tale이 로컬 모델로 동작하는지, 설치에 무엇이 필요한지, 비용은 얼마인지, 데이터가 네트워크 밖으로 나갈 수 있는 지점이 어디인지 알고 싶은 팀과 셀프 호스팅 사용자.',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tale 리뷰',
    targetKeywords: [
      'tale 리뷰',
      'tale ai 에이전트 워크스페이스',
      'tale.dev 셀프 호스팅',
      'tale 로컬 모델 ollama',
      'ai 에이전트용 오픈소스 워크스페이스',
      'tale n8n 비교',
    ],
    current_hardware_mentioned: [
      'Docker host',
      'Apple Silicon (ARM64)',
    ],
    leadAnswerBlock: '**Tale(0.5.115 버전, 2026년 12월 24일 공개)은 사람과 AI 에이전트가 같은 작업을 처리하는 MIT 라이선스 워크스페이스로, Docker로 직접 호스팅합니다.** **로컬 모델 서버에 연결할 수 있지만 문서에 따르면 그것은 채팅에만 해당합니다. 설정을 프라이빗하다고 부르기 전에 각 데이터 경로를 확인하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Tale을 로컬 모델만으로 완전히 운영할 수 있습니까?',
        answer: '문서에 따르면 일부만 가능합니다. 로컬 모델 튜토리얼은 채팅용으로 Ollama, LM Studio, vLLM을 언급하며, 로컬 채팅 제공자는 채팅 요청의 목적지만 정하고 임베딩, 음성, 도구는 각자의 경로를 쓰며 코딩 에이전트는 별도 게이트웨이를 통해 모델에 접근한다고 설명합니다.',
        bullets: [
          'Docker Engine 24.0 이상과 Compose가 필요하며 첫 실행 때 수 GB를 내려받습니다.',
          'Community 에디션은 MIT 라이선스로 무료이며, Enterprise는 호스팅과 지원을 유료로 더합니다.',
          'Claude Code, Codex, OpenCode, Qwen Code 등 아홉 가지 에이전트 실행 환경이 포함됩니다.',
          '첫 응답에는 모델 제공자 자격 증명이 필요하며, Tale은 모델 서버를 설치하지 않습니다.',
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
        label: 'Tale을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Tale이란 무엇인가',
        anchor: 'what-is-tale',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '자료로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '로컬 모델과 데이터 흐름',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 내용',
        anchor: 'who-should-not-use',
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
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tale은 팀이 사람과 AI 에이전트에게 작업을 맡기고 돌아온 보고서와 파일을 검토하는, 셀프 호스팅 가능한 MIT 라이선스 워크스페이스입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Docker에서 Tale을 실행하고 모델 제공자를 연결하면, 에이전트가 샌드박스에서 작업을 처리하고 보드가 결과를 기록합니다.',
          },
        ],
        items: [
          '유지보수: GitHub Releases 페이지에 따르면 0.5.115 버전이 2026년 12월 24일에 공개되어 방치 프로젝트 경고는 해당하지 않습니다.',
          '개발사: 개인정보 처리방침과 이용약관에 따르면 스위스 슈피츠의 Ruler GmbH입니다.',
          '라이선스: MIT. README에 따르면 Community와 Enterprise는 같은 제품 기능을 포함합니다.',
          '설치: macOS, Linux, Windows PowerShell용 명령줄 스크립트와 Docker. RAM과 CPU 최소 사양은 제시되지 않았습니다.',
          '근거: 사이트, README, 문서, 릴리스 노트를 2026년 12월 25일에 확인했으며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Tale을 설치, 실행, 측정하지 않았습니다. 로컬 모델, 데이터 흐름, 가격에 관한 서술은 2026년 12월 25일에 확인한 페이지에 있는 개발사 자체의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Tale을 설치하기 전에',
        content: '**Tale은 첫 응답 전에 Docker와 모델 제공자가 필요하며, 로컬 채팅 모델을 쓴다고 해서 워크스페이스의 나머지 부분이 로컬이 되지는 않습니다.**',
        items: [
          '프로젝트 페이지가 앞세우지 않는 점: [로컬 모델 튜토리얼](https://docs.tale.dev/tutorials/admin/connect-local-provider.md)에 따르면 로컬 채팅 제공자는 채팅 요청의 목적지만 정하며, 임베딩, 음성, 도구, 그 밖의 제공자는 각자의 경로를 씁니다.',
          '알려진 제약: [설치 가이드](https://docs.tale.dev/self-hosted/install/quickstart.md)에 따르면 ARM64 호스트는 번들 오브젝트 스토어를 위해 amd64 에뮬레이션이 필요하고, 443 포트가 비어 있어야 하며, 샌드박스 Docker는 권한 있는 중첩 Docker를 허용하게 되므로 기본적으로 꺼져 있습니다.',
          '주의: [에이전트 실행 환경 페이지](https://docs.tale.dev/platform/agents/harnesses.md)에 따르면 벤더 구독은 Tale의 계량과 지출 한도를 우회하며, [0.5.115 릴리스 노트](https://github.com/tale-project/tale/releases/tag/v0.5.115)에 따르면 개인이 저장한 NAS 연결은 그 본인이나 관리자가 설정한 자동화만 사용합니다.',
          '대안: 워크플로는 [n8n](/ko/power-local-llm/n8n-review), 검색을 갖춘 에이전트 앱은 [Dify](/ko/power-local-llm/dify-ai-workflow-builder-review), 에이전트 오케스트레이션은 [OpenClaw](/ko/power-local-llm/openclaw-review).',
          '이 페이지가 더하는 것: 로컬 모델의 제약, 설치 요건, 가격표를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 Tale을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-tale',
        title: 'Tale이란 무엇인가',
        content: [
          '**Tale은 팀원과 AI 에이전트가 작업 보드, 파일, 지식, 채팅을 함께 쓰는 오픈소스 프로젝트 워크스페이스입니다.** 스위스 슈피츠의 Ruler GmbH가 만들었으며, 코드는 [tale-project/tale](https://github.com/tale-project/tale)에 MIT 라이선스로 공개되어 있고 제품 사이트는 [tale.dev](https://tale.dev)입니다.',
          'README에 따르면 작업을 만들어 사람이나 에이전트에게 할당하고 그들의 보고서와 납품 파일을 검토합니다. 프로젝트 에이전트는 지속되는 샌드박스 작업 공간에서 실행됩니다. 두 모델의 답변을 비교하는 Arena 모드가 있는 채팅, 검색용 지식, 워크플로 편집기가 있는 자동화, 커넥터, 역할·제공자·정책·감사 기록을 위한 관리 영역도 있습니다. 셀프 호스팅 외에 관리형 Cloud 서비스가 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '입수 방법',
        content: [
          '**Tale은 macOS, Linux, Windows에 Docker 기반 인스턴스를 구성하는 명령줄 스크립트로 설치합니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': '웹사이트',
            '입수 방법': '[tale.dev](https://tale.dev)',
          },
          {
            '옵션': '설치(macOS·Linux)',
            '입수 방법': '[README](https://github.com/tale-project/tale)의 명령 한 줄, 이어서 `tale init my-project`와 `tale dev`',
          },
          {
            '옵션': '설치(Windows)',
            '입수 방법': '[설치 가이드](https://docs.tale.dev/self-hosted/install/quickstart)의 PowerShell 스크립트',
          },
          {
            '옵션': '관리형 호스팅',
            '입수 방법': '[데모 요청](https://tale.dev/request-demo)',
          },
          {
            '옵션': '문서',
            '입수 방법': '[docs.tale.dev](https://docs.tale.dev) (영어, 독일어, 프랑스어)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': '[tale.dev/legal/privacy-policy](https://tale.dev/legal/privacy-policy)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[github.com/tale-project/tale](https://github.com/tale-project/tale)',
          },
        ],
        note: '확인한 버전: 0.5.115. GitHub Releases 페이지에 따르면 2026년 12월 24일에 공개되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 더블클릭 설치 파일이 아니라 Docker를 쓰는 터미널 설치이며, Windows에서는 Docker Desktop 또는 동등한 엔진이 필요합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Tale에는 Docker Engine 24.0 이상과 Compose, 수 GB의 디스크 공간, 모델 제공자 자격 증명이 필요합니다.**',
        ],
        columns: [
          '항목',
          '자료의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '자료의 설명': 'macOS, Linux 또는 PowerShell이 있는 Windows',
          },
          {
            '항목': 'Docker',
            '자료의 설명': 'Docker Engine 24.0 이상, Linux 컨테이너, Compose',
          },
          {
            '항목': '디스크',
            '자료의 설명': '첫 실행 때 이미지용으로 “수 GB”, 여기에 데이터 공간 추가',
          },
          {
            '항목': '메모리와 CPU',
            '자료의 설명': '설치 가이드에 명시 없음',
          },
          {
            '항목': 'ARM64와 Apple Silicon',
            '자료의 설명': '번들 오브젝트 스토어에 amd64 에뮬레이션 필요. Docker Desktop에는 포함',
          },
          {
            '항목': '포트',
            '자료의 설명': 'HTTPS는 기본 443, 샌드박스 서비스는 127.0.0.1:8003',
          },
          {
            '항목': '모델',
            '자료의 설명': 'Settings > AI providers에서 제공자 자격 증명 등록',
          },
        ],
        note: '첫 실행에서는 자체 서명 인증서를 쓰는 로컬 HTTPS 주소가 열립니다. README에 따르면 팀에 서비스하려면 DNS, TLS, 백업, 접근 제어도 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '자료로 확인된 기능',
        content: [
          '**아래 항목은 모두 Tale의 README나 문서에 근거하며, 어느 것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**작업과 에이전트.** 사람이나 프로젝트 에이전트에게 할당하고, 댓글의 @멘션으로 에이전트를 이끌며, 보고서와 파일을 검토하는 작업 보드.',
          '**아홉 가지 에이전트 실행 환경.** Claude Code, Codex, Cursor, Gemini CLI, Hermes, OpenClaw, OpenCode, Pi, Qwen Code. 사용 가능 여부는 배포, 자격 증명, 샌드박스 용량에 따라 달라집니다.',
          '**채팅과 Arena.** 지식의 출처가 붙는 채팅과 두 모델의 답변을 나란히 보여 주는 Arena 모드.',
          '**지식과 자동화.** 검색용으로 준비된 문서와 웹사이트 콘텐츠, 예약 시작과 커넥터 승인을 갖춘 버전 관리형 자동화.',
          '**관리.** 구성원, 역할, 제공자, 정책, 사용량, 감사 기록, 가드레일 설정.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '로컬 모델과 데이터 흐름',
        content: [
          '**Tale은 로컬 모델 서버를 쓸 수 있지만 문서는 채팅과 나머지를 구분합니다.** [로컬 모델 튜토리얼](https://docs.tale.dev/tutorials/admin/connect-local-provider.md)은 Ollama, LM Studio, vLLM을 언급하고, Tale이 서버를 설치하거나 불러오지 않는다고 밝히며, 컨테이너 안의 localhost는 그 컨테이너 자신을 뜻한다고 경고합니다. [제공자 가이드](https://docs.tale.dev/self-hosted/configuration/providers.md)에 따르면 사설 호스트에는 배포 전체에 대한 허용 설정이 필요합니다.',
          '[데이터 거주 가이드](https://docs.tale.dev/self-hosted/configuration/data-residency.md)에 따르면 애플리케이션 기록, 지식 데이터, 원본 파일은 저장 설정이 따로 있고, 모델 제공자나 커넥터가 요청을 어디서 처리하는지는 별개의 문제입니다. 색인 작업은 임베딩 제공자에게 텍스트를 보냅니다. README는 셀프 호스팅만으로 모든 요청이 로컬에 머무는 것은 아니라고 덧붙입니다. 코딩 에이전트는 별도의 샌드박스 게이트웨이를 통해 모델에 접근하므로, 채팅이 동작한다고 해서 에이전트 경로가 확인된 것은 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 Tale의 네트워크 트래픽을 검사하지 않았습니다. 실행 환경 페이지는 구독 자격 증명이 에이전트 세션 환경에 놓인다고 설명합니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합',
        items: [
          '**Docker 호스트를 가진 팀**으로, 작업·채팅·에이전트를 MIT 라이선스의 한 워크스페이스에서 다루고 싶은 분.',
          '**로컬 모델 서버를 운영할 수 있는 관리자**로, 임베딩과 에이전트를 따로 경로 설정할 수 있는 분.',
          '**벤더 지원이 필요한 구매자**로, Enterprise 요금제와 Community 직접 운영을 비교할 수 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**완전한 로컬 운영.** 읽은 페이지 중 어느 것도 완전한 오프라인 구성이 끝까지 동작한다고 말하지 않습니다. 임베딩, 음성, 에이전트 세션은 각자의 경로가 있습니다.',
          '**하드웨어 요구 사항.** 설치 가이드에는 RAM, CPU, GPU 최소 사양이 없습니다.',
          '**결과의 품질.** PromptQuorum은 작업을 실행하지 않았습니다. README의 출시 브리프 예시는 설명용입니다.',
          '**보안.** 외부 감사는 찾지 못했습니다.',
          '**Cloud 요금제.** 가격 페이지에는 Community와 Enterprise가 있으며, 관리형 Cloud의 별도 가격은 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[n8n](/ko/power-local-llm/n8n-review)',
            '플랫폼': 'Web, Linux, Mac, Windows',
            '가격 / 라이선스': 'Freemium / Sustainable Use License',
            '주요 차이': 'AI 노드를 갖춘 워크플로 자동화. 셀프 호스팅 가능, 로컬 모델 지원',
          },
          {
            '앱': '[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)',
            '플랫폼': 'Web, Linux',
            '가격 / 라이선스': 'Freemium / Modified Apache 2.0',
            '주요 차이': '검색과 에이전트를 지원하는 AI 워크플로 빌더',
          },
          {
            '앱': '[OpenClaw](/ko/power-local-llm/openclaw-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '에이전트 워크플로용 오케스트레이션 프레임워크',
          },
          {
            '앱': '[Agent Zero](/ko/power-local-llm/agent-zero-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '코딩이 가능한 최소 구성의 자율 에이전트',
          },
        ],
        note: '선택하기 전에 각 앱의 공식 페이지에서 현재 가격, 라이선스, 플랫폼을 확인하십시오. 어느 것도 Tale과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Tale을 Ollama나 LM Studio와 함께 쓸 수 있습니까?',
            a: '채팅에는 가능하지만 조건이 있습니다. 호환성은 서버 기능과 모델에 따라 달라지며, Tale이 서버를 대신 설치해 주지는 않습니다.',
          },
          {
            q: 'Tale은 비용이 듭니까?',
            a: 'Community는 MIT 라이선스로 무료 셀프 호스팅이 가능합니다. 가격 페이지에 따르면 Enterprise는 연 단위 결제 시 월 250 CHF(부가세 별도, 2개월 무료)이며 25명과 1 TB 저장 공간을 포함합니다. 같은 페이지에는 사용자당 월 12 CHF(14 EUR), 추가 1 TB당 월 10 CHF(12 EUR)도 적혀 있고, 모델 사용료는 제공자의 요금으로 청구됩니다. 가격은 판매처가 표시한 스위스 프랑 그대로이며 원화로 환산하지 않았습니다.',
          },
          {
            q: '제 Claude Code나 Codex 구독을 쓸 수 있습니까?',
            a: '실행 환경 페이지에 따르면 벤더 구독은 호환되는 실행 환경에서만 쓸 수 있고, 일반 채팅 자격 증명으로는 쓸 수 없으며, Tale의 계량과 지출 한도를 우회합니다. 이렇게 쓰기 전에 구독 제공자의 약관을 확인하십시오.',
          },
          {
            q: 'Tale은 어떤 언어로 문서화되어 있습니까?',
            a: 'README와 문서는 영어, 독일어, 프랑스어로 제공됩니다. 한국어 문서는 찾지 못했습니다. 앱 자체가 지원하는 화면 언어는 확인하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Tale은 공개된 지 오래되지 않은 MIT 라이선스의 팀·AI 에이전트용 워크스페이스로, 문서화된 Docker 설치와 로컬 모델 서버로 가는 문서화된 경로를 갖추고 있습니다. 반면 로컬 경로는 채팅만 다루고, 하드웨어 요구 사항은 공개되지 않았으며, PromptQuorum은 작업을 실행하지 않았으므로 에이전트 결과의 품질과 완전히 프라이빗한 구성은 확인되지 않았습니다. 이미 Docker를 운영하고 자체 모델 서버를 관리할 수 있는 팀에 맞으며, 완전한 오프라인 스택이 필요하다면 먼저 모든 데이터 경로를 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Tale 사이트](https://tale.dev)와 [가격 페이지](https://tale.dev/pricing) — 제품 설명, CHF 요금제, 개발사. 2026년 12월 25일에 확인.',
          '[개인정보 처리방침](https://tale.dev/legal/privacy-policy)과 [이용약관](https://tale.dev/legal/terms-of-service) — 개발사, 주소, 준거법.',
          '[Tale README와 릴리스](https://github.com/tale-project/tale/releases) — MIT 라이선스, 설치 단계, 2026년 12월 24일의 0.5.115 버전.',
          '[설치 가이드](https://docs.tale.dev/self-hosted/install/quickstart.md)와 [로컬 모델 튜토리얼](https://docs.tale.dev/tutorials/admin/connect-local-provider.md) — 요구 사항과 로컬 서버.',
          '[제공자 가이드](https://docs.tale.dev/self-hosted/configuration/providers.md), [데이터 거주 가이드](https://docs.tale.dev/self-hosted/configuration/data-residency.md), [에이전트 실행 환경](https://docs.tale.dev/platform/agents/harnesses.md) — 네트워크 규칙, 저장, 자격 증명.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[n8n 리뷰](/ko/power-local-llm/n8n-review) — AI 노드를 갖춘 워크플로 자동화 플랫폼.',
          '[Dify 리뷰](/ko/power-local-llm/dify-ai-workflow-builder-review) — 검색과 에이전트를 지원하는 AI 워크플로 빌더.',
          '[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 에이전트 워크플로용 오케스트레이션 프레임워크.',
          '[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — 최소 구성의 자율 에이전트.',
          '[로컬 LLM 소프트웨어 디렉터리](/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
