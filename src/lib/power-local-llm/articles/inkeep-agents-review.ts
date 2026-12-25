// Inkeep Agents review
// Slug: inkeep-agents-review
// Sources (all read 2026-12-25, no hands-on testing): docs.inkeep.com (overview, quick start, models, pricing), github.com/inkeep/agents
// (README, LICENSE.md, SUPPLEMENTAL_TERMS.md, docker-compose.yml, create-agents setup code, issues 3024/3585/3586), npm registry
// (@inkeep/agents-cli 0.81.1, 2026-11-18), inkeep.com/policies/privacy and /terms-of-service. Last substantive commit 2026-12-25.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://docs.inkeep.com',
    nugget: {
      angle: 'Read the License Before You Self-Host',
      fact: 'The Supplemental Terms bar using the software to offer any Agent Builder that lets third parties create or manage their own agents.',
      sourceUrl: 'https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/inkeep-agents-review-hero-en.webp',
    title: 'Inkeep Agents: Read the License Before You Self-Host',
    seoTitle: 'Inkeep Agents: Read the License Before You Self-Host',
    intro: 'Inkeep Agents is a self-hostable platform from Inkeep, Inc. for building AI agents in a drag-and-drop editor or a TypeScript SDK. This review is based on the official documentation, the repository, the license files and the privacy policy, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Inkeep Agents builds AI agents visually or in TypeScript, but its license bars offering others an agent builder. Local models need a custom endpoint.',
    twitterDescription: 'Inkeep Agents builds AI agents visually or in TypeScript, but its license bars offering others an agent builder. Local models need a custom endpoint.',
    audience: 'Developers and teams who want to self-host an agent builder and need to know the license limits, setup requirements and local model path first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inkeep Agents review',
    targetKeywords: [
      'Inkeep Agents review',
      'inkeep agents self host',
      'inkeep agents license',
      'inkeep agents local model',
      'inkeep visual agent builder',
      'inkeep agents docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Inkeep Agents is a visual and TypeScript agent builder that you can self-host with Docker.** **Its license is source-available, not a standard open-source license: you may not use it to let customers or community users build or manage their own agents.**',
    quickAnswerTop: {
      en: {
        question: 'Can Inkeep Agents run with a local model?',
        answer: 'According to the documentation, yes through a custom OpenAI-compatible endpoint that you configure with a base URL. The setup wizard itself offers cloud providers or a mock provider.',
        bullets: [
          'No bundled model: you bring a model server or an API key.',
          'The docs show the custom provider, not an Ollama walkthrough.',
          'Self-hosting runs several database containers next to the app.',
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
        label: 'Before You Install Inkeep Agents',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Inkeep Agents?',
        anchor: 'what-is-inkeep-agents',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Local Models and Data Flow',
        anchor: 'local-models',
      },
      {
        label: 'License and Paid Features',
        anchor: 'license',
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
            text: 'Inkeep Agents lets you design AI agents and multi-agent workflows in a browser editor or in TypeScript and run them on your own machine or server.',
          },
          {
            type: 'plain-terms',
            text: 'It is a toolkit for building your own assistants; you supply the model, and the license limits what you may offer to others.',
          },
        ],
        items: [
          'Maintenance: the repository had a code change on 25 December 2026, so no stale-project warning applies.',
          'Setup: a developer installation with Node.js, Docker and pnpm.',
          'Cost: the self-hosted edition is listed as free; several business features are Enterprise only.',
          'Maker: Inkeep, Inc., a United States company.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the maker’s documents and public repository. PromptQuorum has not run Inkeep Agents, so reliability and output quality are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Inkeep Agents',
        content: '**Check these points before you spend an afternoon on the setup.**',
        items: [
          '**Requirements.** The [quick start](https://docs.inkeep.com/get-started/quick-start) asks for Node.js 22 or higher, Docker and pnpm 10 or higher.',
          '**Version labels differ.** The [npm packages](https://www.npmjs.com/package/@inkeep/agents-cli) are at 0.81.1, the [Docker Compose file](https://github.com/inkeep/agents/blob/main/docker-compose.yml) pins 0.80.4 images, and the newest [GitHub release entry](https://github.com/inkeep/agents/releases) is v0.68.4 from 15 April 2026. Decide which one you are installing.',
          '**No local choice in the wizard.** The [setup code](https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts) offers Anthropic, OpenAI, Google, Azure or skip, which scaffolds a mock provider.',
          '**Open user reports.** Users report that a failed summarizer call can [replace conversation history with a placeholder](https://github.com/inkeep/agents/issues/3586) and that [database migration failed on a fresh project](https://github.com/inkeep/agents/issues/3585). PromptQuorum has not reproduced either.',
          '**Keep production mode on a server.** The example settings use production mode. A user [report of an authentication bypass](https://github.com/inkeep/agents/issues/3024) concerns development and test mode; we have not verified it or checked whether later code changed it.',
        ],
      },
      overview: {
        id: 'what-is-inkeep-agents',
        title: 'What Is Inkeep Agents?',
        content: [
          '**Inkeep Agents is a framework with a web editor, called the Visual Builder, and a TypeScript SDK that stay in two-way sync.** Teams can draw an agent in the browser or define it in code and move between both with `inkeep push` and `inkeep pull`.',
          'The maker names support assistants for help centres, internal copilots and workflow automation as use cases. The code is at [inkeep/agents](https://github.com/inkeep/agents).',
        ],
        items: [
          '**Multi-agent design.** Teams of agents and sub-agents.',
          '**MCP tools.** Connects Model Context Protocol servers with credential management.',
          '**Ways to call an agent.** MCP, A2A and Vercel AI SDK APIs.',
          '**Chat components.** A UI library for embedding a chat in a web app.',
          '**Traces.** A trace view built on OpenTelemetry.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The quick start creates a project with three commands; a Docker Compose file covers server deployment.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Quick start',
            'How to get it': '`npx @inkeep/create-agents my-agents` / `pnpm setup-dev` / `pnpm dev`',
          },
          {
            Option: 'Server',
            'How to get it': '[Docker Compose file](https://github.com/inkeep/agents/blob/main/docker-compose.yml)',
          },
          {
            Option: 'Website',
            'How to get it': '[docs.inkeep.com](https://docs.inkeep.com)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/inkeep/agents](https://github.com/inkeep/agents)',
          },
          {
            Option: 'Price',
            'How to get it': '[Open Source free; Enterprise on request](https://docs.inkeep.com/pricing)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[inkeep.com/policies/privacy](https://inkeep.com/policies/privacy)',
          },
        ],
        note: 'Version reviewed: 0.81.1 of the Inkeep npm packages (published 18 November 2026). Last upstream update: 25 December 2026, a code commit in the repository. After the three commands, the quick start says the Visual Builder opens at localhost:3000.',
      },
      localModels: {
        id: 'local-models',
        title: 'Local Models and Data Flow',
        content: [
          '**Local models connect through the [custom OpenAI-compatible provider](https://docs.inkeep.com/typescript-sdk/models), which requires a base URL.** The model name starts with `custom/`, an API key is used if you set one, and you can declare the context window size. One documented example points at an address on the same computer.',
          'We found no Ollama guide in the repository on 25 December 2026. Under Docker, a model server on the host is not at the container’s own local address, so plan to test that connection first.',
        ],
        items: [
          '**Where prompts go.** To whichever model provider you configure. With a cloud key, that is the cloud provider.',
          '**Gateway routing.** The [model docs](https://docs.inkeep.com/typescript-sdk/models) say that setting a Vercel AI Gateway key routes Anthropic, OpenAI and Google models through that gateway.',
          '**Error reporting and analytics.** In the source we read, Sentry and PostHog start only when a key or address for them is configured. We did not inspect the published Docker images.',
          '**Privacy policy.** The [policy](https://inkeep.com/policies/privacy), last updated 2 October 2023, covers Inkeep’s site and services and does not mention self-hosted installations.',
        ],
      },
      license: {
        id: 'license',
        title: 'License and Paid Features',
        content: '**The code is under the Elastic License 2.0 plus [Inkeep’s Supplemental Terms](https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md), and the Supplemental Terms win in a conflict.** The maker calls this fair-code and source-available.',
        items: [
          '**Not allowed:** offering any product, interface or API that lets third parties create, configure or manage their own agents with the software.',
          '**Not allowed:** providing the software to others as a hosted or managed service that gives them a substantial part of its features.',
          '**Allowed per the terms:** embedding it to power your own assistant, and building a solution for one client that only your staff operate.',
          '**Enterprise only per the [pricing page](https://docs.inkeep.com/pricing):** single sign-on, role-based access, audit logs, PII removal, managed document search and Slack or helpdesk integrations.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This is a plain summary, not legal advice. Read both license files and ask a lawyer if your product lets outside users shape agents.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'License',
          'When to look at it',
        ],
        rows: [
          {
            App: '[Langflow](/power-local-llm/langflow-visual-ai-orchestration-review)',
            License: 'MIT',
            'When to look at it': 'You want a permissive license for a visual builder',
          },
          {
            App: '[Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            License: 'Apache 2.0',
            'When to look at it': 'Node.js visual builder with Ollama support',
          },
          {
            App: '[Dify](/power-local-llm/dify-ai-workflow-builder-review)',
            License: 'Modified Apache 2.0',
            'When to look at it': 'Visual workflows and document retrieval in one app',
          },
          {
            App: '[Sim](/power-local-llm/sim-review)',
            License: 'Apache-2.0 + enterprise',
            'When to look at it': 'Self-hosted builder that lists Ollama and vLLM',
          },
        ],
        note: 'Licenses as recorded in our directory; read each project’s license file before building a product on it. None was tested against Inkeep Agents.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is there a hosted version of Inkeep Agents?',
            a: 'The README links a waitlist for Inkeep Cloud, and the company sells a managed Enterprise platform.',
          },
          {
            q: 'Which ports does a self-hosted install use?',
            a: 'In the Docker Compose file the Visual Builder listens on port 3000 and the agents API on port 3002.',
          },
          {
            q: 'Are tracing dashboards part of the Compose file?',
            a: 'No. SigNoz, used for traces, and Nango, used for connected accounts, are set up separately and then linked with their keys.',
          },
          {
            q: 'Who is the company behind it?',
            a: 'The Supplemental Terms name Inkeep, Inc., a Delaware corporation with principal offices in New York.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Inkeep Agents suits developer teams that want a code-and-canvas agent builder for their own assistants and accept a Docker-based setup. It is a poor fit if your customers should build agents themselves, if you need single sign-on or role-based access without an Enterprise contract, or if you want a one-click local-model app. We have not tested it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Inkeep documentation](https://docs.inkeep.com), including [models](https://docs.inkeep.com/typescript-sdk/models), [quick start](https://docs.inkeep.com/get-started/quick-start) and [pricing](https://docs.inkeep.com/pricing), read 25 December 2026.',
          '[inkeep/agents repository](https://github.com/inkeep/agents): README, license files, Compose file, setup code and issues.',
          '[npm package page](https://www.npmjs.com/package/@inkeep/agents-cli), version and publish date.',
          '[Privacy policy](https://inkeep.com/policies/privacy) and [terms of service](https://inkeep.com/policies/terms-of-service).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Dify Review](/power-local-llm/dify-ai-workflow-builder-review) — visual AI workflows with retrieval.',
          '[Flowise Review](/power-local-llm/flowise-ai-visual-workflow-builder-review) — a node-based agent builder.',
          '[Sim Review](/power-local-llm/sim-review) — a self-hosted workflow builder.',
          '[Local AI Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Inkeep Agents: Read the License Before You Self-Host',
      description: 'Inkeep Agents builds AI agents visually or in TypeScript, but its license bars offering others an agent builder. Local models need a custom endpoint.',
      url: 'https://www.promptquorum.com/power-local-llm/inkeep-agents-review',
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
        audienceType: 'Developers evaluating a self-hosted agent builder',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Inkeep Agents',
        },
        {
          '@type': 'Thing',
          name: 'AI agent builder',
        },
        {
          '@type': 'Thing',
          name: 'Inkeep',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/inkeep-agents-review',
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
          name: 'Inkeep Agents Review',
          item: 'https://www.promptquorum.com/power-local-llm/inkeep-agents-review',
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
    heroImage: '/images/inkeep-agents-review-hero-de.webp',
    title: 'Inkeep Agents: Vor dem Self-Hosting die Lizenz lesen',
    seoTitle: 'Inkeep Agents: Vor dem Self-Hosting die Lizenz lesen',
    intro: 'Inkeep Agents ist eine selbst hostbare Plattform von Inkeep, Inc., mit der Sie KI-Agenten per Drag-and-drop oder mit einem TypeScript-SDK bauen. Dieser Test stützt sich auf die offizielle Dokumentation, das Repository, die Lizenzdateien und die Datenschutzerklärung, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'Inkeep Agents baut KI-Agenten visuell oder in TypeScript. Die Lizenz verbietet, anderen einen Agent-Builder anzubieten. Lokale Modelle brauchen Endpunkt.',
    twitterDescription: 'Inkeep Agents baut KI-Agenten visuell oder in TypeScript. Die Lizenz verbietet, anderen einen Agent-Builder anzubieten. Lokale Modelle brauchen Endpunkt.',
    audience: 'Entwickler und Teams, die einen Agent-Builder selbst betreiben wollen und vorher Lizenzgrenzen, Voraussetzungen und den Weg zu lokalen Modellen kennen müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inkeep Agents Test',
    targetKeywords: [
      'Inkeep Agents Test',
      'inkeep agents self hosting',
      'inkeep agents lizenz',
      'inkeep agents lokales modell',
      'visueller agent builder',
      'inkeep agents docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Inkeep Agents ist ein visueller und in TypeScript nutzbarer Agent-Builder, den Sie mit Docker selbst hosten können.** **Die Lizenz ist source-available, keine übliche Open-Source-Lizenz: Sie dürfen damit Kunden oder Community-Nutzer keine eigenen Agenten bauen oder verwalten lassen.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Inkeep Agents mit einem lokalen Modell?',
        answer: 'Laut Dokumentation ja, über einen eigenen OpenAI-kompatiblen Endpunkt, den Sie mit einer Basis-URL einrichten. Der Einrichtungsassistent bietet dagegen Cloud-Anbieter oder einen Mock-Anbieter an.',
        bullets: [
          'Kein Modell enthalten: Sie bringen einen Modellserver oder API-Schlüssel mit.',
          'Die Doku zeigt den eigenen Anbieter, keine Anleitung für Ollama.',
          'Beim Self-Hosting laufen mehrere Datenbank-Container mit.',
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
        label: 'Vor der Installation von Inkeep Agents',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Inkeep Agents?',
        anchor: 'what-is-inkeep-agents',
      },
      {
        label: 'Bezug und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Lokale Modelle und Datenfluss',
        anchor: 'local-models',
      },
      {
        label: 'Lizenz und kostenpflichtige Funktionen',
        anchor: 'license',
      },
      {
        label: 'Alternativen im Vergleich',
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
            text: 'Mit Inkeep Agents entwerfen Sie KI-Agenten und Multi-Agenten-Abläufe im Browser-Editor oder in TypeScript und betreiben sie auf eigenem Rechner oder Server.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist ein Baukasten für eigene Assistenten; das Modell liefern Sie, und die Lizenz begrenzt, was Sie anderen anbieten dürfen.',
          },
        ],
        items: [
          'Pflege: Am 25. Dezember 2026 gab es eine Codeänderung im Repository, eine Veraltungswarnung entfällt daher.',
          'Einrichtung: eine Entwickler-Installation mit Node.js, Docker und pnpm.',
          'Kosten: Die selbst gehostete Ausgabe wird als kostenlos geführt; mehrere Geschäftsfunktionen gibt es nur in Enterprise.',
          'Anbieter: Inkeep, Inc., ein Unternehmen aus den USA.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind die Unterlagen des Herstellers und das öffentliche Repository. PromptQuorum hat Inkeep Agents nicht ausgeführt, Zuverlässigkeit und Ausgabequalität sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Inkeep Agents',
        content: '**Prüfen Sie diese Punkte, bevor Sie einen Nachmittag in die Einrichtung stecken.**',
        items: [
          '**Voraussetzungen.** Der [Schnellstart](https://docs.inkeep.com/get-started/quick-start) verlangt Node.js 22 oder höher, Docker und pnpm 10 oder höher.',
          '**Unterschiedliche Versionsstände.** Die [npm-Pakete](https://www.npmjs.com/package/@inkeep/agents-cli) stehen bei 0.81.1, die [Docker-Compose-Datei](https://github.com/inkeep/agents/blob/main/docker-compose.yml) legt Images 0.80.4 fest, und der neueste [GitHub-Release-Eintrag](https://github.com/inkeep/agents/releases) ist v0.68.4 vom 15. April 2026. Klären Sie, welchen Stand Sie installieren.',
          '**Keine lokale Wahl im Assistenten.** Der [Einrichtungscode](https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts) bietet Anthropic, OpenAI, Google, Azure oder Überspringen; Letzteres legt einen Mock-Anbieter an.',
          '**Offene Nutzerberichte.** Nutzer berichten, dass ein fehlgeschlagener Zusammenfassungsaufruf den [Gesprächsverlauf durch einen Platzhalter ersetzen](https://github.com/inkeep/agents/issues/3586) kann und dass die [Datenbankmigration bei einem neuen Projekt scheiterte](https://github.com/inkeep/agents/issues/3585). PromptQuorum hat beides nicht nachgestellt.',
          '**Auf Servern im Produktionsmodus bleiben.** Die Beispielkonfiguration nutzt den Produktionsmodus. Ein [Nutzerbericht über eine umgehbare Anmeldung](https://github.com/inkeep/agents/issues/3024) betrifft den Entwicklungs- und Testmodus; wir haben ihn nicht geprüft und nicht kontrolliert, ob späterer Code etwas geändert hat.',
        ],
      },
      overview: {
        id: 'what-is-inkeep-agents',
        title: 'Was ist Inkeep Agents?',
        content: [
          '**Inkeep Agents ist ein Framework mit Web-Editor, dem Visual Builder, und einem TypeScript-SDK, die in beide Richtungen synchron bleiben.** Teams zeichnen einen Agenten im Browser oder definieren ihn im Code und wechseln mit `inkeep push` und `inkeep pull`.',
          'Als Einsatzzwecke nennt der Hersteller Support-Assistenten für Hilfeseiten, interne Copilots und Workflow-Automatisierung. Der Code liegt unter [inkeep/agents](https://github.com/inkeep/agents).',
        ],
        items: [
          '**Multi-Agenten-Aufbau.** Teams aus Agenten und Unteragenten.',
          '**MCP-Werkzeuge.** Anbindung von Model-Context-Protocol-Servern mit Verwaltung der Zugangsdaten.',
          '**Aufrufwege.** APIs für MCP, A2A und das Vercel AI SDK.',
          '**Chat-Komponenten.** Eine UI-Bibliothek zum Einbetten eines Chats in Web-Apps.',
          '**Traces.** Eine Ablaufansicht auf Basis von OpenTelemetry.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Der Schnellstart legt mit drei Befehlen ein Projekt an; für den Serverbetrieb gibt es eine Docker-Compose-Datei.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'Schnellstart',
            Bezugsweg: '`npx @inkeep/create-agents my-agents` / `pnpm setup-dev` / `pnpm dev`',
          },
          {
            Option: 'Server',
            Bezugsweg: '[Docker-Compose-Datei](https://github.com/inkeep/agents/blob/main/docker-compose.yml)',
          },
          {
            Option: 'Website',
            Bezugsweg: '[docs.inkeep.com](https://docs.inkeep.com)',
          },
          {
            Option: 'Quellcode',
            Bezugsweg: '[github.com/inkeep/agents](https://github.com/inkeep/agents)',
          },
          {
            Option: 'Preis',
            Bezugsweg: '[Open Source gratis; Enterprise auf Anfrage](https://docs.inkeep.com/pricing)',
          },
          {
            Option: 'Datenschutz',
            Bezugsweg: '[inkeep.com/policies/privacy](https://inkeep.com/policies/privacy)',
          },
        ],
        note: 'Geprüfte Version: 0.81.1 der Inkeep-npm-Pakete (veröffentlicht am 18. November 2026). Letztes Update des Projekts: 25. Dezember 2026, ein Code-Commit im Repository. Nach den drei Befehlen öffnet sich laut Schnellstart der Visual Builder unter localhost:3000.',
      },
      localModels: {
        id: 'local-models',
        title: 'Lokale Modelle und Datenfluss',
        content: [
          '**Lokale Modelle werden über den [eigenen OpenAI-kompatiblen Anbieter](https://docs.inkeep.com/typescript-sdk/models) angebunden, der eine Basis-URL verlangt.** Der Modellname beginnt mit `custom/`, ein gesetzter API-Schlüssel wird verwendet, und die Größe des Kontextfensters lässt sich angeben. Ein dokumentiertes Beispiel zeigt auf eine Adresse auf demselben Rechner.',
          'Eine Ollama-Anleitung haben wir am 25. Dezember 2026 im Repository nicht gefunden. Unter Docker ist ein Modellserver auf dem Host nicht unter der eigenen lokalen Adresse des Containers erreichbar; testen Sie diese Verbindung zuerst.',
        ],
        items: [
          '**Wohin Prompts gehen.** An den Modellanbieter, den Sie einrichten. Mit einem Cloud-Schlüssel ist das der Cloud-Anbieter.',
          '**Gateway-Routing.** Laut [Modelldokumentation](https://docs.inkeep.com/typescript-sdk/models) leitet ein gesetzter Schlüssel für das Vercel AI Gateway Modelle von Anthropic, OpenAI und Google über dieses Gateway.',
          '**Fehlerberichte und Analyse.** In dem von uns gelesenen Quellcode starten Sentry und PostHog nur, wenn dafür ein Schlüssel oder eine Adresse eingetragen ist. Die veröffentlichten Docker-Images haben wir nicht untersucht.',
          '**Datenschutzerklärung.** Die [Erklärung](https://inkeep.com/policies/privacy), Stand 2. Oktober 2023, gilt für Website und Dienste von Inkeep und erwähnt selbst gehostete Installationen nicht.',
        ],
      },
      license: {
        id: 'license',
        title: 'Lizenz und kostenpflichtige Funktionen',
        content: '**Der Code steht unter der Elastic License 2.0 plus den [Zusatzbedingungen von Inkeep](https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md); bei Widersprüchen gelten die Zusatzbedingungen.** Der Hersteller nennt das Fair-Code und source-available.',
        items: [
          '**Nicht erlaubt:** ein Produkt, eine Oberfläche oder API anzubieten, mit der Dritte eigene Agenten mit der Software erstellen, konfigurieren oder verwalten.',
          '**Nicht erlaubt:** die Software anderen als gehosteten oder verwalteten Dienst bereitzustellen, der ihnen wesentliche Teile ihrer Funktionen gibt.',
          '**Laut Bedingungen erlaubt:** sie für den eigenen Assistenten einzubetten oder eine Lösung für einen Kunden zu bauen, die nur Ihr Personal bedient.',
          '**Nur in Enterprise laut [Preisseite](https://docs.inkeep.com/pricing):** Single Sign-on, rollenbasierter Zugriff, Audit-Logs, PII-Entfernung, verwaltete Dokumentensuche sowie Slack- und Helpdesk-Anbindungen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies ist eine vereinfachte Zusammenfassung, keine Rechtsberatung. Lesen Sie beide Lizenzdateien und fragen Sie anwaltlich nach, wenn externe Nutzer in Ihrem Produkt Agenten gestalten.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Lizenz',
          'Wann ansehen',
        ],
        rows: [
          {
            App: '[Langflow](/de/power-local-llm/langflow-visual-ai-orchestration-review)',
            Lizenz: 'MIT',
            'Wann ansehen': 'Visueller Builder mit freizügiger Lizenz',
          },
          {
            App: '[Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Lizenz: 'Apache 2.0',
            'Wann ansehen': 'Visueller Node.js-Builder mit Ollama',
          },
          {
            App: '[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)',
            Lizenz: 'Modified Apache 2.0',
            'Wann ansehen': 'Visuelle Workflows und Dokumentsuche in einem',
          },
          {
            App: '[Sim](/de/power-local-llm/sim-review)',
            Lizenz: 'Apache-2.0 + enterprise',
            'Wann ansehen': 'Selbst gehostet, nennt Ollama und vLLM',
          },
        ],
        note: 'Lizenzen laut unserem Verzeichnis; lesen Sie die Lizenzdatei jedes Projekts, bevor Sie ein Produkt darauf aufbauen. Keines wurde gegen Inkeep Agents getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Gibt es Inkeep Agents als gehosteten Dienst?',
            a: 'Die README verlinkt eine Warteliste für Inkeep Cloud, und das Unternehmen verkauft eine verwaltete Enterprise-Plattform.',
          },
          {
            q: 'Welche Ports nutzt eine eigene Installation?',
            a: 'In der Docker-Compose-Datei lauscht der Visual Builder auf Port 3000 und die Agenten-API auf Port 3002.',
          },
          {
            q: 'Sind Trace-Dashboards in der Compose-Datei enthalten?',
            a: 'Nein. SigNoz für Traces und Nango für verbundene Konten richtet man separat ein und verknüpft sie über ihre Schlüssel.',
          },
          {
            q: 'Welches Unternehmen steckt dahinter?',
            a: 'Die Zusatzbedingungen nennen Inkeep, Inc., eine Gesellschaft nach dem Recht von Delaware mit Hauptsitz in New York.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Inkeep Agents passt zu Entwicklerteams, die einen Agent-Builder mit Code und Zeichenfläche für eigene Assistenten wollen und eine Docker-Einrichtung akzeptieren. Weniger geeignet ist es, wenn Ihre Kunden selbst Agenten bauen sollen, Sie Single Sign-on oder rollenbasierten Zugriff ohne Enterprise-Vertrag brauchen oder eine Ein-Klick-App für lokale Modelle suchen. Getestet haben wir es nicht.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Inkeep-Dokumentation](https://docs.inkeep.com) mit [Modellen](https://docs.inkeep.com/typescript-sdk/models), [Schnellstart](https://docs.inkeep.com/get-started/quick-start) und [Preisen](https://docs.inkeep.com/pricing), gelesen am 25. Dezember 2026.',
          '[Repository inkeep/agents](https://github.com/inkeep/agents): README, Lizenzdateien, Compose-Datei, Einrichtungscode und Issues.',
          '[npm-Paketseite](https://www.npmjs.com/package/@inkeep/agents-cli), Version und Veröffentlichungsdatum.',
          '[Datenschutzerklärung](https://inkeep.com/policies/privacy) und [Nutzungsbedingungen](https://inkeep.com/policies/terms-of-service).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Dify im Test](/de/power-local-llm/dify-ai-workflow-builder-review) — visuelle KI-Workflows mit Dokumentsuche.',
          '[Flowise im Test](/de/power-local-llm/flowise-ai-visual-workflow-builder-review) — ein knotenbasierter Agent-Builder.',
          '[Sim im Test](/de/power-local-llm/sim-review) — ein selbst gehosteter Workflow-Builder.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — weitere lokale KI-Werkzeuge.',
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
    heroImage: '/images/inkeep-agents-review-hero-fr.webp',
    title: 'Inkeep Agents : lisez la licence avant d’héberger',
    seoTitle: 'Inkeep Agents : lisez la licence avant d’héberger',
    intro: 'Inkeep Agents est une plateforme auto-hébergeable d’Inkeep, Inc. pour créer des agents IA par glisser-déposer ou avec un SDK TypeScript. Cet avis s’appuie sur la documentation officielle, le dépôt, les fichiers de licence et la politique de confidentialité, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Inkeep Agents crée des agents IA en mode visuel ou en TypeScript, mais sa licence interdit d’offrir un créateur d’agents à des tiers. À lire avant.',
    twitterDescription: 'Inkeep Agents crée des agents IA en mode visuel ou en TypeScript, mais sa licence interdit d’offrir un créateur d’agents à des tiers. À lire avant.',
    audience: 'Développeurs et équipes qui veulent héberger eux-mêmes un créateur d’agents et doivent connaître d’abord la licence, les prérequis et l’accès aux modèles locaux.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Inkeep Agents',
    targetKeywords: [
      'avis Inkeep Agents',
      'inkeep agents auto-hébergement',
      'inkeep agents licence',
      'inkeep agents modèle local',
      'créateur d’agents visuel',
      'inkeep agents docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Inkeep Agents est un créateur d’agents visuel et TypeScript que vous pouvez héberger vous-même avec Docker.** **Sa licence est « source-available », et non une licence open source classique : vous ne pouvez pas vous en servir pour laisser des clients ou une communauté créer ou gérer leurs propres agents.**',
    quickAnswerTop: {
      fr: {
        question: 'Inkeep Agents fonctionne-t-il avec un modèle local ?',
        answer: 'Selon la documentation, oui, via un point d’accès personnalisé compatible OpenAI, configuré avec une URL de base. L’assistant d’installation, lui, propose des fournisseurs cloud ou un fournisseur factice.',
        bullets: [
          'Aucun modèle inclus : il faut un serveur de modèles ou une clé API.',
          'La documentation décrit le fournisseur personnalisé, pas de guide Ollama.',
          'L’auto-hébergement lance aussi plusieurs conteneurs de bases de données.',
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
        label: 'Avant d’installer Inkeep Agents',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’Inkeep Agents ?',
        anchor: 'what-is-inkeep-agents',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Modèles locaux et flux de données',
        anchor: 'local-models',
      },
      {
        label: 'Licence et fonctions payantes',
        anchor: 'license',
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
            text: 'Inkeep Agents permet de concevoir des agents IA et des flux multi-agents dans un éditeur web ou en TypeScript, puis de les exécuter sur votre machine ou votre serveur.',
          },
          {
            type: 'plain-terms',
            text: 'C’est une boîte à outils pour créer vos assistants : vous fournissez le modèle, et la licence limite ce que vous pouvez proposer à d’autres.',
          },
        ],
        items: [
          'Maintenance : le code du dépôt a été modifié le 25 décembre 2026, aucune alerte d’abandon ne s’applique.',
          'Installation : une mise en place de développeur avec Node.js, Docker et pnpm.',
          'Coût : l’édition auto-hébergée est annoncée gratuite ; plusieurs fonctions professionnelles sont réservées à Enterprise.',
          'Éditeur : Inkeep, Inc., une société américaine.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur les documents de l’éditeur et le dépôt public. PromptQuorum n’a pas exécuté Inkeep Agents ; fiabilité et qualité des réponses ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Inkeep Agents',
        content: '**Vérifiez ces points avant de consacrer un après-midi à l’installation.**',
        items: [
          '**Prérequis.** Le [démarrage rapide](https://docs.inkeep.com/get-started/quick-start) demande Node.js 22 ou plus, Docker et pnpm 10 ou plus.',
          '**Numéros de version différents.** Les [paquets npm](https://www.npmjs.com/package/@inkeep/agents-cli) sont en 0.81.1, le [fichier Docker Compose](https://github.com/inkeep/agents/blob/main/docker-compose.yml) fixe des images 0.80.4 et la dernière [version publiée sur GitHub](https://github.com/inkeep/agents/releases) est la v0.68.4 du 15 avril 2026. Décidez laquelle vous installez.',
          '**Pas de choix local dans l’assistant.** Le [code d’installation](https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts) propose Anthropic, OpenAI, Google, Azure ou « passer », qui crée un fournisseur factice.',
          '**Signalements ouverts.** Des utilisateurs indiquent qu’un échec de résumé peut [remplacer l’historique par un texte générique](https://github.com/inkeep/agents/issues/3586) et que la [migration de base a échoué sur un projet neuf](https://github.com/inkeep/agents/issues/3585). PromptQuorum n’a reproduit aucun des deux.',
          '**Restez en mode production sur un serveur.** La configuration d’exemple l’utilise. Un [signalement de contournement d’authentification](https://github.com/inkeep/agents/issues/3024) vise les modes développement et test ; nous ne l’avons pas vérifié, ni contrôlé si le code a changé depuis.',
        ],
      },
      overview: {
        id: 'what-is-inkeep-agents',
        title: 'Qu’est-ce qu’Inkeep Agents ?',
        content: [
          '**Inkeep Agents réunit un éditeur web, le Visual Builder, et un SDK TypeScript synchronisés dans les deux sens.** Une équipe dessine un agent dans le navigateur ou le définit en code, et passe de l’un à l’autre avec `inkeep push` et `inkeep pull`.',
          'L’éditeur cite les assistants pour centres d’aide, les copilotes internes et l’automatisation de flux. Le code est sur [inkeep/agents](https://github.com/inkeep/agents).',
        ],
        items: [
          '**Multi-agents.** Des équipes d’agents et de sous-agents.',
          '**Outils MCP.** Connexion de serveurs Model Context Protocol avec gestion des identifiants.',
          '**Appels.** API MCP, A2A et Vercel AI SDK.',
          '**Composants de chat.** Une bibliothèque d’interface à intégrer dans une application web.',
          '**Traces.** Une vue des exécutions fondée sur OpenTelemetry.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Le démarrage rapide crée un projet en trois commandes ; un fichier Docker Compose sert au déploiement sur serveur.**',
        ],
        columns: [
          'Option',
          'Accès',
        ],
        rows: [
          {
            Option: 'Démarrage',
            Accès: '`npx @inkeep/create-agents my-agents` / `pnpm setup-dev` / `pnpm dev`',
          },
          {
            Option: 'Serveur',
            Accès: '[Fichier Docker Compose](https://github.com/inkeep/agents/blob/main/docker-compose.yml)',
          },
          {
            Option: 'Site web',
            Accès: '[docs.inkeep.com](https://docs.inkeep.com)',
          },
          {
            Option: 'Code source',
            Accès: '[github.com/inkeep/agents](https://github.com/inkeep/agents)',
          },
          {
            Option: 'Prix',
            Accès: '[Open Source gratuit ; Enterprise sur demande](https://docs.inkeep.com/pricing)',
          },
          {
            Option: 'Confidentialité',
            Accès: '[inkeep.com/policies/privacy](https://inkeep.com/policies/privacy)',
          },
        ],
        note: 'Version examinée : 0.81.1 des paquets npm Inkeep (publiée le 18 novembre 2026). Dernière mise à jour du projet : 25 décembre 2026, un commit de code dans le dépôt. Après les trois commandes, le démarrage rapide indique que le Visual Builder s’ouvre sur localhost:3000.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modèles locaux et flux de données',
        content: [
          '**Les modèles locaux se branchent via le [fournisseur personnalisé compatible OpenAI](https://docs.inkeep.com/typescript-sdk/models), qui exige une URL de base.** Le nom du modèle commence par `custom/`, une clé API est utilisée si vous en définissez une et la taille de la fenêtre de contexte peut être indiquée. Un exemple documenté pointe vers une adresse sur la même machine.',
          'Nous n’avons trouvé aucun guide Ollama dans le dépôt le 25 décembre 2026. Sous Docker, un serveur de modèles sur l’hôte n’est pas à l’adresse locale du conteneur : testez cette liaison en premier.',
        ],
        items: [
          '**Où partent les requêtes.** Chez le fournisseur que vous configurez. Avec une clé cloud, c’est le fournisseur cloud.',
          '**Passerelle.** La [documentation des modèles](https://docs.inkeep.com/typescript-sdk/models) indique qu’une clé Vercel AI Gateway fait passer les modèles Anthropic, OpenAI et Google par cette passerelle.',
          '**Rapports d’erreurs et mesure.** Dans le code lu, Sentry et PostHog ne démarrent que si une clé ou une adresse leur est fournie. Nous n’avons pas inspecté les images Docker publiées.',
          '**Confidentialité.** La [politique](https://inkeep.com/policies/privacy), mise à jour le 2 octobre 2023, couvre le site et les services d’Inkeep et ne mentionne pas les installations auto-hébergées.',
        ],
      },
      license: {
        id: 'license',
        title: 'Licence et fonctions payantes',
        content: '**Le code est sous Elastic License 2.0 assortie des [conditions supplémentaires d’Inkeep](https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md), qui priment en cas de conflit.** L’éditeur parle de « fair-code » et de code source disponible.',
        items: [
          '**Interdit :** proposer un produit, une interface ou une API permettant à des tiers de créer, configurer ou gérer leurs propres agents avec le logiciel.',
          '**Interdit :** fournir le logiciel à d’autres comme service hébergé ou géré leur donnant accès à une part substantielle de ses fonctions.',
          '**Autorisé selon les conditions :** l’intégrer pour votre propre assistant, ou réaliser pour un client une solution que seul votre personnel exploite.',
          '**Réservé à Enterprise selon la [page tarifaire](https://docs.inkeep.com/pricing) :** authentification unique, accès par rôles, journaux d’audit, suppression des données personnelles, recherche documentaire gérée, intégrations Slack et support.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Résumé simplifié, pas un conseil juridique. Lisez les deux fichiers de licence et consultez un juriste si des utilisateurs externes façonnent des agents dans votre produit.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Licence',
          'Quand la regarder',
        ],
        rows: [
          {
            Application: '[Langflow](/fr/power-local-llm/langflow-visual-ai-orchestration-review)',
            Licence: 'MIT',
            'Quand la regarder': 'Créateur visuel sous licence permissive',
          },
          {
            Application: '[Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Licence: 'Apache 2.0',
            'Quand la regarder': 'Créateur visuel Node.js avec Ollama',
          },
          {
            Application: '[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)',
            Licence: 'Modified Apache 2.0',
            'Quand la regarder': 'Flux visuels et recherche documentaire réunis',
          },
          {
            Application: '[Sim](/fr/power-local-llm/sim-review)',
            Licence: 'Apache-2.0 + enterprise',
            'Quand la regarder': 'Auto-hébergé, cite Ollama et vLLM',
          },
        ],
        note: 'Licences telles que relevées dans notre annuaire ; lisez le fichier de licence de chaque projet avant de bâtir un produit dessus. Aucun n’a été testé face à Inkeep Agents.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Existe-t-il une version hébergée ?',
            a: 'Le README renvoie à une liste d’attente pour Inkeep Cloud, et la société vend une plateforme Enterprise gérée.',
          },
          {
            q: 'Quels ports utilise une installation auto-hébergée ?',
            a: 'Dans le fichier Docker Compose, le Visual Builder écoute sur le port 3000 et l’API des agents sur le port 3002.',
          },
          {
            q: 'Les tableaux de traces sont-ils dans le fichier Compose ?',
            a: 'Non. SigNoz pour les traces et Nango pour les comptes connectés s’installent à part, puis se relient avec leurs clés.',
          },
          {
            q: 'Quelle société est derrière le projet ?',
            a: 'Les conditions supplémentaires désignent Inkeep, Inc., société du Delaware dont le siège principal est à New York.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Inkeep Agents convient aux équipes de développement qui veulent un créateur d’agents alliant code et canevas pour leurs propres assistants et acceptent une installation Docker. Il convient mal si vos clients doivent créer eux-mêmes des agents, s’il vous faut l’authentification unique ou des accès par rôles sans contrat Enterprise ou une application locale en un clic. Nous ne l’avons pas testé.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation Inkeep](https://docs.inkeep.com), dont [modèles](https://docs.inkeep.com/typescript-sdk/models), [démarrage rapide](https://docs.inkeep.com/get-started/quick-start) et [tarifs](https://docs.inkeep.com/pricing), lue le 25 décembre 2026.',
          '[Dépôt inkeep/agents](https://github.com/inkeep/agents) : README, licences, fichier Compose, code d’installation et tickets.',
          '[Page du paquet npm](https://www.npmjs.com/package/@inkeep/agents-cli), version et date de publication.',
          '[Politique de confidentialité](https://inkeep.com/policies/privacy) et [conditions d’utilisation](https://inkeep.com/policies/terms-of-service).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) — flux IA visuels avec recherche documentaire.',
          '[Avis Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review) — un créateur d’agents à base de nœuds.',
          '[Avis Sim](/fr/power-local-llm/sim-review) — un créateur de flux auto-hébergé.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale.',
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
    heroImage: '/images/inkeep-agents-review-hero-es.webp',
    title: 'Inkeep Agents: lee la licencia antes de alojarlo',
    seoTitle: 'Inkeep Agents: lee la licencia antes de alojarlo',
    intro: 'Inkeep Agents es una plataforma autoalojable de Inkeep, Inc. para crear agentes de IA arrastrando bloques o con un SDK de TypeScript. Este análisis se basa en la documentación oficial, el repositorio, los archivos de licencia y la política de privacidad, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Inkeep Agents crea agentes de IA en un editor visual o en TypeScript, pero su licencia prohíbe ofrecer a terceros un creador de agentes. Léela antes.',
    twitterDescription: 'Inkeep Agents crea agentes de IA en un editor visual o en TypeScript, pero su licencia prohíbe ofrecer a terceros un creador de agentes. Léela antes.',
    audience: 'Desarrolladores y equipos que quieren alojar su propio creador de agentes y necesitan conocer antes la licencia, los requisitos y el acceso a modelos locales.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis Inkeep Agents',
    targetKeywords: [
      'análisis Inkeep Agents',
      'inkeep agents autoalojado',
      'inkeep agents licencia',
      'inkeep agents modelo local',
      'creador visual de agentes',
      'inkeep agents docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Inkeep Agents es un creador de agentes visual y en TypeScript que puedes alojar tú mismo con Docker.** **Su licencia es de código disponible, no una licencia de código abierto habitual: no puedes usarlo para que clientes o una comunidad creen o gestionen sus propios agentes.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Inkeep Agents con un modelo local?',
        answer: 'Según la documentación, sí, mediante un punto de acceso propio compatible con OpenAI que configuras con una URL base. El asistente de instalación, en cambio, ofrece proveedores en la nube o uno simulado.',
        bullets: [
          'No incluye modelo: necesitas un servidor de modelos o una clave de API.',
          'La documentación muestra el proveedor propio, sin guía de Ollama.',
          'El autoalojamiento levanta además varios contenedores de bases de datos.',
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
        label: 'Antes de instalar Inkeep Agents',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Inkeep Agents?',
        anchor: 'what-is-inkeep-agents',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locales y flujo de datos',
        anchor: 'local-models',
      },
      {
        label: 'Licencia y funciones de pago',
        anchor: 'license',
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
            text: 'Inkeep Agents permite diseñar agentes de IA y flujos multiagente en un editor web o en TypeScript y ejecutarlos en tu equipo o servidor.',
          },
          {
            type: 'plain-terms',
            text: 'Es un juego de herramientas para crear tus propios asistentes: tú pones el modelo y la licencia limita lo que puedes ofrecer a otros.',
          },
        ],
        items: [
          'Mantenimiento: el repositorio tuvo un cambio de código el 25 de diciembre de 2026, así que no corresponde aviso de abandono.',
          'Instalación: propia de desarrolladores, con Node.js, Docker y pnpm.',
          'Coste: la edición autoalojada figura como gratuita; varias funciones de empresa son solo de Enterprise.',
          'Empresa: Inkeep, Inc., de Estados Unidos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'El análisis se apoya en documentos del fabricante y en el repositorio público. PromptQuorum no ha ejecutado Inkeep Agents, por lo que no valora su fiabilidad ni la calidad de las respuestas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Inkeep Agents',
        content: '**Comprueba estos puntos antes de dedicar una tarde a la instalación.**',
        items: [
          '**Requisitos.** La [guía rápida](https://docs.inkeep.com/get-started/quick-start) pide Node.js 22 o superior, Docker y pnpm 10 o superior.',
          '**Las versiones no coinciden.** Los [paquetes npm](https://www.npmjs.com/package/@inkeep/agents-cli) van por la 0.81.1, el [archivo Docker Compose](https://github.com/inkeep/agents/blob/main/docker-compose.yml) fija imágenes 0.80.4 y la última [publicación en GitHub](https://github.com/inkeep/agents/releases) es la v0.68.4 del 15 de abril de 2026. Decide cuál instalas.',
          '**El asistente no ofrece opción local.** El [código de instalación](https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts) propone Anthropic, OpenAI, Google, Azure u omitir, que crea un proveedor simulado.',
          '**Informes abiertos de usuarios.** Según los usuarios, un fallo al resumir puede [sustituir el historial por un texto genérico](https://github.com/inkeep/agents/issues/3586) y la [migración de la base de datos falló en un proyecto nuevo](https://github.com/inkeep/agents/issues/3585). PromptQuorum no ha reproducido ninguno.',
          '**En un servidor, mantén el modo de producción.** La configuración de ejemplo lo usa. Un [informe sobre una omisión de autenticación](https://github.com/inkeep/agents/issues/3024) afecta a los modos de desarrollo y pruebas; no lo hemos verificado ni comprobado si el código cambió después.',
        ],
      },
      overview: {
        id: 'what-is-inkeep-agents',
        title: '¿Qué es Inkeep Agents?',
        content: [
          '**Inkeep Agents combina un editor web, el Visual Builder, y un SDK de TypeScript sincronizados en ambos sentidos.** El equipo dibuja un agente en el navegador o lo define en código y alterna con `inkeep push` e `inkeep pull`.',
          'El fabricante cita asistentes para centros de ayuda, copilotos internos y automatización de flujos. El código está en [inkeep/agents](https://github.com/inkeep/agents).',
        ],
        items: [
          '**Diseño multiagente.** Equipos de agentes y subagentes.',
          '**Herramientas MCP.** Conexión de servidores Model Context Protocol con gestión de credenciales.',
          '**Formas de llamada.** API de MCP, A2A y Vercel AI SDK.',
          '**Componentes de chat.** Una biblioteca de interfaz para integrar un chat en una web.',
          '**Trazas.** Una vista de ejecuciones basada en OpenTelemetry.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La guía rápida crea un proyecto con tres comandos; para servidor hay un archivo Docker Compose.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            Opción: 'Inicio rápido',
            'Cómo obtenerlo': '`npx @inkeep/create-agents my-agents` / `pnpm setup-dev` / `pnpm dev`',
          },
          {
            Opción: 'Servidor',
            'Cómo obtenerlo': '[Archivo Docker Compose](https://github.com/inkeep/agents/blob/main/docker-compose.yml)',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerlo': '[docs.inkeep.com](https://docs.inkeep.com)',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerlo': '[github.com/inkeep/agents](https://github.com/inkeep/agents)',
          },
          {
            Opción: 'Precio',
            'Cómo obtenerlo': '[Open Source gratis; Enterprise a consultar](https://docs.inkeep.com/pricing)',
          },
          {
            Opción: 'Privacidad',
            'Cómo obtenerlo': '[inkeep.com/policies/privacy](https://inkeep.com/policies/privacy)',
          },
        ],
        note: 'Versión analizada: 0.81.1 de los paquetes npm de Inkeep (publicada el 18 de noviembre de 2026). Última actualización del proyecto: 25 de diciembre de 2026, un cambio de código en el repositorio. Tras los tres comandos, la guía indica que el Visual Builder se abre en localhost:3000.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locales y flujo de datos',
        content: [
          '**Los modelos locales se conectan mediante el [proveedor propio compatible con OpenAI](https://docs.inkeep.com/typescript-sdk/models), que exige una URL base.** El nombre del modelo empieza por `custom/`, se usa una clave de API si la defines y puedes indicar el tamaño de la ventana de contexto. Un ejemplo documentado apunta a una dirección del mismo equipo.',
          'No encontramos ninguna guía de Ollama en el repositorio el 25 de diciembre de 2026. Con Docker, un servidor de modelos en el anfitrión no está en la dirección local del contenedor, así que prueba primero esa conexión.',
        ],
        items: [
          '**Adónde van las consultas.** Al proveedor que configures. Con una clave en la nube, al proveedor en la nube.',
          '**Pasarela.** La [documentación de modelos](https://docs.inkeep.com/typescript-sdk/models) indica que una clave de Vercel AI Gateway hace pasar los modelos de Anthropic, OpenAI y Google por esa pasarela.',
          '**Informes de errores y analítica.** En el código que leímos, Sentry y PostHog solo arrancan si se les configura una clave o dirección. No inspeccionamos las imágenes Docker publicadas.',
          '**Privacidad.** La [política](https://inkeep.com/policies/privacy), actualizada el 2 de octubre de 2023, cubre la web y los servicios de Inkeep y no menciona las instalaciones autoalojadas.',
        ],
      },
      license: {
        id: 'license',
        title: 'Licencia y funciones de pago',
        content: '**El código usa Elastic License 2.0 más las [condiciones complementarias de Inkeep](https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md), que prevalecen si hay conflicto.** El fabricante lo llama «fair-code» y código disponible.',
        items: [
          '**No permitido:** ofrecer un producto, interfaz o API que permita a terceros crear, configurar o gestionar sus propios agentes con el software.',
          '**No permitido:** prestar el software a otros como servicio alojado o gestionado que les dé una parte sustancial de sus funciones.',
          '**Permitido según las condiciones:** integrarlo para tu propio asistente o crear para un cliente una solución que solo maneje tu personal.',
          '**Solo en Enterprise según la [página de precios](https://docs.inkeep.com/pricing):** inicio de sesión único, acceso por roles, registros de auditoría, eliminación de datos personales, búsqueda documental gestionada e integraciones con Slack y soporte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Es un resumen sencillo, no asesoramiento legal. Lee los dos archivos de licencia y consulta a un abogado si usuarios externos dan forma a agentes en tu producto.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Licencia',
          'Cuándo mirarla',
        ],
        rows: [
          {
            Aplicación: '[Langflow](/es/power-local-llm/langflow-visual-ai-orchestration-review)',
            Licencia: 'MIT',
            'Cuándo mirarla': 'Creador visual con licencia permisiva',
          },
          {
            Aplicación: '[Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Licencia: 'Apache 2.0',
            'Cuándo mirarla': 'Creador visual en Node.js con Ollama',
          },
          {
            Aplicación: '[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)',
            Licencia: 'Modified Apache 2.0',
            'Cuándo mirarla': 'Flujos visuales y búsqueda documental juntos',
          },
          {
            Aplicación: '[Sim](/es/power-local-llm/sim-review)',
            Licencia: 'Apache-2.0 + enterprise',
            'Cuándo mirarla': 'Autoalojado, menciona Ollama y vLLM',
          },
        ],
        note: 'Licencias según nuestro directorio; lee el archivo de licencia de cada proyecto antes de basar un producto en él. Ninguno se ha probado frente a Inkeep Agents.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Hay una versión alojada?',
            a: 'El README enlaza una lista de espera de Inkeep Cloud y la empresa vende una plataforma Enterprise gestionada.',
          },
          {
            q: '¿Qué puertos usa una instalación propia?',
            a: 'En el archivo Docker Compose, el Visual Builder escucha en el puerto 3000 y la API de agentes en el 3002.',
          },
          {
            q: '¿El archivo Compose incluye paneles de trazas?',
            a: 'No. SigNoz para las trazas y Nango para cuentas conectadas se instalan aparte y se enlazan con sus claves.',
          },
          {
            q: '¿Qué empresa está detrás?',
            a: 'Las condiciones complementarias nombran a Inkeep, Inc., sociedad de Delaware con oficinas principales en Nueva York.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Inkeep Agents encaja en equipos de desarrollo que quieren un creador de agentes con código y lienzo para sus propios asistentes y aceptan una instalación con Docker. Encaja mal si tus clientes deben crear agentes, si necesitas inicio de sesión único o acceso por roles sin contrato Enterprise o si buscas una app local de un clic. No lo hemos probado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Documentación de Inkeep](https://docs.inkeep.com), con [modelos](https://docs.inkeep.com/typescript-sdk/models), [guía rápida](https://docs.inkeep.com/get-started/quick-start) y [precios](https://docs.inkeep.com/pricing), leída el 25 de diciembre de 2026.',
          '[Repositorio inkeep/agents](https://github.com/inkeep/agents): README, licencias, archivo Compose, código de instalación e incidencias.',
          '[Página del paquete npm](https://www.npmjs.com/package/@inkeep/agents-cli), versión y fecha de publicación.',
          '[Política de privacidad](https://inkeep.com/policies/privacy) y [condiciones del servicio](https://inkeep.com/policies/terms-of-service).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Dify](/es/power-local-llm/dify-ai-workflow-builder-review) — flujos de IA visuales con búsqueda documental.',
          '[Análisis de Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review) — un creador de agentes por nodos.',
          '[Análisis de Sim](/es/power-local-llm/sim-review) — un creador de flujos autoalojado.',
          '[Directorio de software de IA local](/es/directory) — más herramientas de IA local.',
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
    heroImage: '/images/inkeep-agents-review-hero-pt.webp',
    title: 'Inkeep Agents: leia a licença antes de auto-hospedar',
    seoTitle: 'Inkeep Agents: leia a licença antes de auto-hospedar',
    intro: 'O Inkeep Agents é uma plataforma da Inkeep, Inc. que você mesmo pode hospedar para criar agentes de IA arrastando blocos ou com um SDK em TypeScript. Esta análise se baseia na documentação oficial, no repositório, nos arquivos de licença e na política de privacidade, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'O Inkeep Agents cria agentes de IA num editor visual ou em TypeScript, mas a licença proíbe oferecer a terceiros um criador de agentes. Leia antes.',
    twitterDescription: 'O Inkeep Agents cria agentes de IA num editor visual ou em TypeScript, mas a licença proíbe oferecer a terceiros um criador de agentes. Leia antes.',
    audience: 'Desenvolvedores e equipes que querem hospedar o próprio criador de agentes e precisam saber antes a licença, os requisitos e o acesso a modelos locais.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Inkeep Agents',
    targetKeywords: [
      'análise Inkeep Agents',
      'inkeep agents self-hosted',
      'inkeep agents licença',
      'inkeep agents modelo local',
      'criador visual de agentes',
      'inkeep agents docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Inkeep Agents é um criador de agentes visual e em TypeScript que você pode hospedar com Docker.** **A licença é de código disponível, não uma licença open source comum: você não pode usá-lo para que clientes ou uma comunidade criem ou gerenciem os próprios agentes.**',
    quickAnswerTop: {
      pt: {
        question: 'O Inkeep Agents funciona com um modelo local?',
        answer: 'Segundo a documentação, sim, por um endpoint próprio compatível com a OpenAI, configurado com uma URL base. Já o assistente de instalação oferece provedores na nuvem ou um provedor simulado.',
        bullets: [
          'Não traz modelo: você precisa de um servidor de modelos ou chave de API.',
          'A documentação mostra o provedor personalizado, sem guia de Ollama.',
          'A hospedagem própria também sobe vários contêineres de banco de dados.',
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
        label: 'Antes de instalar o Inkeep Agents',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Inkeep Agents?',
        anchor: 'what-is-inkeep-agents',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locais e fluxo de dados',
        anchor: 'local-models',
      },
      {
        label: 'Licença e recursos pagos',
        anchor: 'license',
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
            text: 'O Inkeep Agents permite desenhar agentes de IA e fluxos multiagente num editor web ou em TypeScript e executá-los no seu computador ou servidor.',
          },
          {
            type: 'plain-terms',
            text: 'É um conjunto de ferramentas para criar seus assistentes: você fornece o modelo, e a licença limita o que pode oferecer a outras pessoas.',
          },
        ],
        items: [
          'Manutenção: houve mudança de código no repositório em 25 de dezembro de 2026, então não cabe aviso de abandono.',
          'Instalação: de desenvolvedor, com Node.js, Docker e pnpm.',
          'Custo: a edição hospedada por você consta como gratuita; vários recursos corporativos são só do Enterprise.',
          'Empresa: Inkeep, Inc., dos Estados Unidos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A análise se apoia em documentos da fabricante e no repositório público. A PromptQuorum não executou o Inkeep Agents; confiabilidade e qualidade das respostas não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Inkeep Agents',
        content: '**Confira estes pontos antes de gastar uma tarde na instalação.**',
        items: [
          '**Requisitos.** O [guia rápido](https://docs.inkeep.com/get-started/quick-start) pede Node.js 22 ou superior, Docker e pnpm 10 ou superior.',
          '**Versões diferentes.** Os [pacotes npm](https://www.npmjs.com/package/@inkeep/agents-cli) estão na 0.81.1, o [arquivo Docker Compose](https://github.com/inkeep/agents/blob/main/docker-compose.yml) fixa imagens 0.80.4 e a última [versão publicada no GitHub](https://github.com/inkeep/agents/releases) é a v0.68.4, de 15 de abril de 2026. Decida qual vai instalar.',
          '**O assistente não tem opção local.** O [código de instalação](https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts) oferece Anthropic, OpenAI, Google, Azure ou pular, o que cria um provedor simulado.',
          '**Relatos abertos de usuários.** Usuários relatam que uma falha no resumo pode [trocar o histórico por um texto genérico](https://github.com/inkeep/agents/issues/3586) e que a [migração do banco falhou num projeto novo](https://github.com/inkeep/agents/issues/3585). A PromptQuorum não reproduziu nenhum deles.',
          '**No servidor, mantenha o modo de produção.** A configuração de exemplo o usa. Um [relato de desvio de autenticação](https://github.com/inkeep/agents/issues/3024) trata dos modos de desenvolvimento e teste; não o verificamos nem checamos se o código mudou depois.',
        ],
      },
      overview: {
        id: 'what-is-inkeep-agents',
        title: 'O que é o Inkeep Agents?',
        content: [
          '**O Inkeep Agents une um editor web, o Visual Builder, e um SDK em TypeScript sincronizados nos dois sentidos.** A equipe desenha um agente no navegador ou o define em código e alterna com `inkeep push` e `inkeep pull`.',
          'A fabricante cita assistentes para centrais de ajuda, copilotos internos e automação de fluxos. O código está em [inkeep/agents](https://github.com/inkeep/agents).',
        ],
        items: [
          '**Multiagente.** Equipes de agentes e subagentes.',
          '**Ferramentas MCP.** Conexão de servidores Model Context Protocol com gestão de credenciais.',
          '**Formas de chamada.** APIs de MCP, A2A e Vercel AI SDK.',
          '**Componentes de chat.** Uma biblioteca de interface para incorporar um chat num site.',
          '**Traces.** Uma visão das execuções baseada em OpenTelemetry.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O guia rápido cria um projeto com três comandos; para servidor há um arquivo Docker Compose.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Início rápido',
            'Como obter': '`npx @inkeep/create-agents my-agents` / `pnpm setup-dev` / `pnpm dev`',
          },
          {
            Opção: 'Servidor',
            'Como obter': '[Arquivo Docker Compose](https://github.com/inkeep/agents/blob/main/docker-compose.yml)',
          },
          {
            Opção: 'Site',
            'Como obter': '[docs.inkeep.com](https://docs.inkeep.com)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/inkeep/agents](https://github.com/inkeep/agents)',
          },
          {
            Opção: 'Preço',
            'Como obter': '[Open Source grátis; Enterprise sob consulta](https://docs.inkeep.com/pricing)',
          },
          {
            Opção: 'Privacidade',
            'Como obter': '[inkeep.com/policies/privacy](https://inkeep.com/policies/privacy)',
          },
        ],
        note: 'Versão analisada: 0.81.1 dos pacotes npm da Inkeep (publicada em 18 de novembro de 2026). Última atualização do projeto: 25 de dezembro de 2026, uma alteração de código no repositório. Depois dos três comandos, o guia diz que o Visual Builder abre em localhost:3000.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locais e fluxo de dados',
        content: [
          '**Modelos locais se conectam pelo [provedor personalizado compatível com a OpenAI](https://docs.inkeep.com/typescript-sdk/models), que exige uma URL base.** O nome do modelo começa com `custom/`, uma chave de API é usada se você definir e dá para informar o tamanho da janela de contexto. Um exemplo documentado aponta para um endereço no mesmo computador.',
          'Não encontramos guia de Ollama no repositório em 25 de dezembro de 2026. Com Docker, um servidor de modelos no host não está no endereço local do contêiner, então teste essa conexão primeiro.',
        ],
        items: [
          '**Para onde vão os prompts.** Para o provedor que você configurar. Com chave de nuvem, para o provedor de nuvem.',
          '**Gateway.** A [documentação de modelos](https://docs.inkeep.com/typescript-sdk/models) diz que uma chave do Vercel AI Gateway faz os modelos da Anthropic, OpenAI e Google passarem por esse gateway.',
          '**Relatórios de erro e análise.** No código que lemos, Sentry e PostHog só iniciam quando há uma chave ou endereço configurado para eles. Não inspecionamos as imagens Docker publicadas.',
          '**Privacidade.** A [política](https://inkeep.com/policies/privacy), atualizada em 2 de outubro de 2023, cobre o site e os serviços da Inkeep e não menciona instalações próprias.',
        ],
      },
      license: {
        id: 'license',
        title: 'Licença e recursos pagos',
        content: '**O código usa a Elastic License 2.0 mais os [Termos Suplementares da Inkeep](https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md), que prevalecem em caso de conflito.** A fabricante chama isso de fair-code e código disponível.',
        items: [
          '**Não permitido:** oferecer produto, interface ou API que permita a terceiros criar, configurar ou gerenciar os próprios agentes com o software.',
          '**Não permitido:** fornecer o software a outros como serviço hospedado ou gerenciado que lhes dê uma parte substancial dos recursos.',
          '**Permitido pelos termos:** incorporá-lo no seu próprio assistente ou montar para um cliente uma solução operada só pela sua equipe.',
          '**Só no Enterprise segundo a [página de preços](https://docs.inkeep.com/pricing):** login único, acesso por funções, logs de auditoria, remoção de dados pessoais, busca de documentos gerenciada e integrações com Slack e suporte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este é um resumo simples, não aconselhamento jurídico. Leia os dois arquivos de licença e consulte um advogado se usuários externos moldarem agentes no seu produto.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Licença',
          'Quando olhar',
        ],
        rows: [
          {
            App: '[Langflow](/pt/power-local-llm/langflow-visual-ai-orchestration-review)',
            Licença: 'MIT',
            'Quando olhar': 'Criador visual com licença permissiva',
          },
          {
            App: '[Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Licença: 'Apache 2.0',
            'Quando olhar': 'Criador visual em Node.js com Ollama',
          },
          {
            App: '[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)',
            Licença: 'Modified Apache 2.0',
            'Quando olhar': 'Fluxos visuais e busca de documentos juntos',
          },
          {
            App: '[Sim](/pt/power-local-llm/sim-review)',
            Licença: 'Apache-2.0 + enterprise',
            'Quando olhar': 'Hospedagem própria, cita Ollama e vLLM',
          },
        ],
        note: 'Licenças conforme o nosso diretório; leia o arquivo de licença de cada projeto antes de basear um produto nele. Nenhum foi testado contra o Inkeep Agents.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Existe uma versão hospedada?',
            a: 'O README traz uma lista de espera do Inkeep Cloud, e a empresa vende uma plataforma Enterprise gerenciada.',
          },
          {
            q: 'Quais portas uma instalação própria usa?',
            a: 'No arquivo Docker Compose, o Visual Builder escuta na porta 3000 e a API de agentes na porta 3002.',
          },
          {
            q: 'Os painéis de traces vêm no arquivo Compose?',
            a: 'Não. O SigNoz, para traces, e o Nango, para contas conectadas, são instalados à parte e ligados com suas chaves.',
          },
          {
            q: 'Qual empresa está por trás?',
            a: 'Os Termos Suplementares citam a Inkeep, Inc., empresa de Delaware com escritório principal em Nova York.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Inkeep Agents serve a equipes de desenvolvimento que querem um criador de agentes com código e tela para os próprios assistentes e aceitam uma instalação com Docker. Serve mal se os seus clientes precisam criar agentes, se você precisa de login único ou acesso por funções sem contrato Enterprise ou quer um app local de um clique. Não o testamos.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Documentação da Inkeep](https://docs.inkeep.com), incluindo [modelos](https://docs.inkeep.com/typescript-sdk/models), [guia rápido](https://docs.inkeep.com/get-started/quick-start) e [preços](https://docs.inkeep.com/pricing), lida em 25 de dezembro de 2026.',
          '[Repositório inkeep/agents](https://github.com/inkeep/agents): README, licenças, arquivo Compose, código de instalação e issues.',
          '[Página do pacote npm](https://www.npmjs.com/package/@inkeep/agents-cli), versão e data de publicação.',
          '[Política de privacidade](https://inkeep.com/policies/privacy) e [termos de serviço](https://inkeep.com/policies/terms-of-service).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) — fluxos visuais de IA com busca em documentos.',
          '[Análise do Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review) — um criador de agentes por nós.',
          '[Análise do Sim](/pt/power-local-llm/sim-review) — um criador de fluxos auto-hospedado.',
          '[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local.',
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
    heroImage: '/images/inkeep-agents-review-hero-ja.webp',
    title: 'Inkeep Agents：導入前にライセンス確認',
    seoTitle: 'Inkeep Agents：導入前にライセンス確認',
    intro: 'Inkeep AgentsはInkeep, Inc.が提供する自前ホスト可能な基盤で、ドラッグ＆ドロップまたはTypeScript SDKでAIエージェントを構築します。本レビューは公式ドキュメント、リポジトリ、ライセンス文書、プライバシーポリシーを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Inkeep Agentsは画面操作かTypeScriptでAIエージェントを作れるツール。ただし他者向けのエージェント作成機能の提供はライセンスで禁止。ローカルモデルは独自エンドポイント接続です。',
    twitterDescription: 'Inkeep Agentsは画面操作かTypeScriptでAIエージェントを作れるツール。ただし他者向けのエージェント作成機能の提供はライセンスで禁止。ローカルモデルは独自エンドポイント接続です。',
    audience: 'エージェント作成ツールを自分で運用したい開発者やチームで、ライセンス制限・要件・ローカルモデル接続を先に知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inkeep Agents レビュー',
    targetKeywords: [
      'Inkeep Agents レビュー',
      'inkeep agents セルフホスト',
      'inkeep agents ライセンス',
      'inkeep agents ローカルモデル',
      'ビジュアル エージェントビルダー',
      'inkeep agents docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Inkeep Agentsは、画面上でもTypeScriptでも組め、Dockerで自前ホストできるエージェント作成ツールです。** **ライセンスは一般的なオープンソースではなくソース公開型で、顧客やコミュニティ利用者が自分のエージェントを作成・管理できる形では使えません。**',
    quickAnswerTop: {
      ja: {
        question: 'Inkeep Agentsはローカルモデルで動きますか？',
        answer: 'ドキュメントによれば、ベースURLを指定するOpenAI互換のカスタムエンドポイント経由で接続できます。セットアップ画面の選択肢はクラウド事業者かモックです。',
        bullets: [
          'モデルは同梱されず、モデルサーバーかAPIキーが必要です。',
          'ドキュメントはカスタム接続の説明で、Ollama手順はありません。',
          '自前ホストではデータベースのコンテナも複数動きます。',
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
        label: 'Inkeep Agentsを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Inkeep Agentsとは',
        anchor: 'what-is-inkeep-agents',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ローカルモデルとデータの流れ',
        anchor: 'local-models',
      },
      {
        label: 'ライセンスと有料機能',
        anchor: 'license',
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
        label: '結論',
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
            text: 'Inkeep AgentsはブラウザのエディタやTypeScriptでAIエージェントや複数エージェントの流れを設計し、自分のPCやサーバーで動かせます。',
          },
          {
            type: 'plain-terms',
            text: '自分のアシスタントを作るための道具一式です。モデルは利用者が用意し、他者に提供できる範囲はライセンスで制限されます。',
          },
        ],
        items: [
          '保守状況：2026年12月25日にコード変更があり、更新停止の警告は該当しません。',
          '導入：Node.js、Docker、pnpmを使う開発者向けの手順です。',
          '費用：自前ホスト版は無料と案内され、法人向け機能の一部はEnterprise限定です。',
          '提供元：米国企業のInkeep, Inc.です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '開発元の資料と公開リポジトリに基づく内容です。PromptQuorumは実行していないため、安定性や回答品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Inkeep Agentsを入れる前に',
        content: '**セットアップに時間をかける前に、次の点を確認してください。**',
        items: [
          '**要件。**[クイックスタート](https://docs.inkeep.com/get-started/quick-start)はNode.js 22以上、Docker、pnpm 10以上を求めます。',
          '**版番号がそろっていません。**[npmパッケージ](https://www.npmjs.com/package/@inkeep/agents-cli)は0.81.1、[Docker Compose定義](https://github.com/inkeep/agents/blob/main/docker-compose.yml)は0.80.4のイメージ指定、[GitHubの最新リリース](https://github.com/inkeep/agents/releases)は2026年4月15日のv0.68.4です。どれを入れるか確認してください。',
          '**設定画面にローカルの選択肢はありません。**[セットアップのコード](https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts)はAnthropic、OpenAI、Google、Azure、スキップ（モック）を提示します。',
          '**未解決の利用者報告。**要約の失敗で[会話履歴が定型文に置き換わる](https://github.com/inkeep/agents/issues/3586)こと、[新規プロジェクトでDB移行に失敗した](https://github.com/inkeep/agents/issues/3585)ことが報告されています。PromptQuorumは再現していません。',
          '**サーバーでは本番モードのままに。**設定例は本番モードです。[認証回避の利用者報告](https://github.com/inkeep/agents/issues/3024)は開発・テストモードに関するもので、当方は検証しておらず、その後の修正有無も確認していません。',
        ],
      },
      overview: {
        id: 'what-is-inkeep-agents',
        title: 'Inkeep Agentsとは',
        content: [
          '**Inkeep AgentsはWebエディタ（Visual Builder）とTypeScript SDKが双方向に同期するフレームワークです。**ブラウザで描いても、コードで定義しても、`inkeep push`と`inkeep pull`で行き来できます。',
          '開発元はヘルプセンターの応対アシスタント、社内コパイロット、業務の自動化を用途に挙げています。コードは[inkeep/agents](https://github.com/inkeep/agents)にあります。',
        ],
        items: [
          '**マルチエージェント。**エージェントとサブエージェントのチーム構成。',
          '**MCPツール。**Model Context Protocolサーバーの接続と認証情報の管理。',
          '**呼び出し方法。**MCP、A2A、Vercel AI SDKのAPI。',
          '**チャット部品。**Webアプリに組み込むUIライブラリ。',
          '**トレース。**OpenTelemetryを使った実行の可視化。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**クイックスタートは3つのコマンドでプロジェクトを作成します。サーバー向けにはDocker Compose定義があります。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'クイックスタート',
            '入手方法': '`npx @inkeep/create-agents my-agents` / `pnpm setup-dev` / `pnpm dev`',
          },
          {
            '項目': 'サーバー',
            '入手方法': '[Docker Compose定義](https://github.com/inkeep/agents/blob/main/docker-compose.yml)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[docs.inkeep.com](https://docs.inkeep.com)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/inkeep/agents](https://github.com/inkeep/agents)',
          },
          {
            '項目': '価格',
            '入手方法': '[Open Sourceは無料、Enterpriseは問い合わせ](https://docs.inkeep.com/pricing)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[inkeep.com/policies/privacy](https://inkeep.com/policies/privacy)',
          },
        ],
        note: '確認した版：Inkeepのnpmパッケージ0.81.1（2026年11月18日公開）。最終更新：2026年12月25日のリポジトリへのコード変更。クイックスタートによると、3コマンドの後にVisual Builderがlocalhost:3000で開きます。',
      },
      localModels: {
        id: 'local-models',
        title: 'ローカルモデルとデータの流れ',
        content: [
          '**ローカルモデルはベースURL必須の[OpenAI互換カスタムプロバイダー](https://docs.inkeep.com/typescript-sdk/models)で接続します。**モデル名は`custom/`で始め、APIキーは設定すれば使われ、コンテキスト長も指定できます。ドキュメントの例には同じPC内のアドレスを指すものがあります。',
          '2026年12月25日時点で、リポジトリにOllama向けの手順は見つかりませんでした。Dockerではホスト上のモデルサーバーはコンテナ自身のローカルアドレスにはないため、まず接続を試してください。日本語の回答品質は接続するモデルに依存し、当方は試していません。',
        ],
        items: [
          '**プロンプトの送り先。**設定したモデル提供元です。クラウドのキーならクラウド事業者に送られます。',
          '**ゲートウェイ。**[モデルのドキュメント](https://docs.inkeep.com/typescript-sdk/models)によると、Vercel AI Gatewayのキーを設定するとAnthropic、OpenAI、Googleのモデルはそこを経由します。',
          '**エラー報告と解析。**確認したソースでは、SentryとPostHogはキーや送信先を設定した場合のみ起動します。配布されるDockerイメージは調べていません。',
          '**プライバシーポリシー。**2023年10月2日更新の[ポリシー](https://inkeep.com/policies/privacy)はInkeepのサイトとサービスが対象で、自前ホストには触れていません。',
        ],
      },
      license: {
        id: 'license',
        title: 'ライセンスと有料機能',
        content: '**コードはElastic License 2.0と[Inkeepの追加条項](https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md)の下にあり、矛盾する場合は追加条項が優先します。**開発元はこれをfair-code（ソース公開型）と呼んでいます。',
        items: [
          '**禁止：**第三者が本ソフトで自分のエージェントを作成・設定・管理できる製品、画面、APIの提供。',
          '**禁止：**機能の相当部分を利用できるホスト型やマネージド型サービスとして本ソフトを他者に提供すること。',
          '**条項上可能：**自社のアシスタントへの組み込みと、自社の担当者だけが操作する単一顧客向けの構築。',
          '**[価格ページ](https://docs.inkeep.com/pricing)でEnterprise限定：**シングルサインオン、ロール権限、監査ログ、個人情報の除去、マネージド文書検索、Slackやサポート製品との連携。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは平易な要約で法的助言ではありません。両方のライセンス文書を読み、外部利用者がエージェントを作り込む製品なら専門家に相談してください。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          'ライセンス',
          '向いている場面',
        ],
        rows: [
          {
            'アプリ': '[Langflow](/ja/power-local-llm/langflow-visual-ai-orchestration-review)',
            'ライセンス': 'MIT',
            '向いている場面': '寛容なライセンスの画面型ビルダーが欲しい',
          },
          {
            'アプリ': '[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            'ライセンス': 'Apache 2.0',
            '向いている場面': 'Ollama対応のNode.js製ビルダー',
          },
          {
            'アプリ': '[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)',
            'ライセンス': 'Modified Apache 2.0',
            '向いている場面': '画面型ワークフローと文書検索を一体で',
          },
          {
            'アプリ': '[Sim](/ja/power-local-llm/sim-review)',
            'ライセンス': 'Apache-2.0 + enterprise',
            '向いている場面': 'OllamaとvLLMに対応する自前ホスト型',
          },
        ],
        note: 'ライセンスは当サイトのディレクトリの記録です。製品の土台にする前に各プロジェクトのライセンス文書を読んでください。いずれもInkeep Agentsと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ホスト版はありますか？',
            a: 'READMEにはInkeep Cloudの順番待ちリンクがあり、同社はマネージド型のEnterprise版を販売しています。',
          },
          {
            q: '自前ホストはどのポートを使いますか？',
            a: 'Docker Compose定義では、Visual Builderが3000番、エージェントAPIが3002番です。',
          },
          {
            q: 'トレース画面はComposeに含まれますか？',
            a: '含まれません。トレース用のSigNozと外部アカウント連携用のNangoは別に用意し、キーで接続します。',
          },
          {
            q: 'どの会社が開発していますか？',
            a: '追加条項には、ニューヨークに主たる事務所を置くデラウェア州法人Inkeep, Inc.と記載されています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Inkeep Agentsは、コードと画面の両方で自社向けアシスタントを作りたく、Dockerでの構築に抵抗がない開発チームに向きます。顧客自身にエージェントを作らせたい場合、Enterprise契約なしでシングルサインオンやロール権限が必要な場合、ワンクリックのローカルアプリを求める場合には向きません。当方は試用していません。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Inkeep公式ドキュメント](https://docs.inkeep.com)（[モデル](https://docs.inkeep.com/typescript-sdk/models)、[クイックスタート](https://docs.inkeep.com/get-started/quick-start)、[価格](https://docs.inkeep.com/pricing)）、2026年12月25日確認。',
          '[inkeep/agentsリポジトリ](https://github.com/inkeep/agents)：README、ライセンス、Compose定義、セットアップコード、Issue。',
          '[npmパッケージページ](https://www.npmjs.com/package/@inkeep/agents-cli)、版と公開日。',
          '[プライバシーポリシー](https://inkeep.com/policies/privacy)と[利用規約](https://inkeep.com/policies/terms-of-service)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Difyレビュー](/ja/power-local-llm/dify-ai-workflow-builder-review) — 文書検索も備える画面型AIワークフロー。',
          '[Flowiseレビュー](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review) — ノード型のエージェントビルダー。',
          '[Simレビュー](/ja/power-local-llm/sim-review) — 自前ホスト型のワークフロービルダー。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。',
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
    heroImage: '/images/inkeep-agents-review-hero-zh.webp',
    title: 'Inkeep Agents：自托管之前请先看许可证',
    seoTitle: 'Inkeep Agents：自托管之前请先看许可证',
    intro: 'Inkeep Agents 是 Inkeep, Inc. 推出的可自托管平台，可用拖拽编辑器或 TypeScript SDK 构建 AI 智能体。本评测依据 2026年12月25日读取的官方文档、代码仓库、许可证文件和隐私政策；PromptQuorum 未安装也未测试该软件。',
    metaDescription: 'Inkeep Agents 可用可视化编辑器或 TypeScript 构建 AI 智能体，但许可证禁止向第三方提供智能体构建器；接入本地模型需要配置自定义的 OpenAI 兼容端点。',
    twitterDescription: 'Inkeep Agents 可用可视化编辑器或 TypeScript 构建 AI 智能体，但许可证禁止向第三方提供智能体构建器；接入本地模型需要配置自定义的 OpenAI 兼容端点。',
    audience: '想自行运行智能体构建器、需要先了解许可限制、安装要求和本地模型接入方式的开发者和团队。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inkeep Agents 评测',
    targetKeywords: [
      'Inkeep Agents 评测',
      'inkeep agents 自托管',
      'inkeep agents 许可证',
      'inkeep agents 本地模型',
      '可视化智能体构建器',
      'inkeep agents docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Inkeep Agents 是一款支持可视化和 TypeScript 两种方式、可用 Docker 自托管的智能体构建器。** **它的许可证属于源码可见类型，并非常见的开源许可证：不得用它让客户或社区用户创建、管理他们自己的智能体。**',
    quickAnswerTop: {
      zh: {
        question: 'Inkeep Agents 能用本地模型吗？',
        answer: '文档称可以，通过自定义的 OpenAI 兼容端点并填写基础 URL。安装向导提供的选项则是云端服务商或模拟服务商。',
        bullets: [
          '不附带模型：需要自备模型服务器或 API 密钥。',
          '文档介绍的是自定义接入方式，没有 Ollama 教程。',
          '自托管时还会运行多个数据库容器。',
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
        label: '安装 Inkeep Agents 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Inkeep Agents 是什么',
        anchor: 'what-is-inkeep-agents',
      },
      {
        label: '如何获取',
        anchor: 'get-it',
      },
      {
        label: '本地模型与数据流向',
        anchor: 'local-models',
      },
      {
        label: '许可证与付费功能',
        anchor: 'license',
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
            text: 'Inkeep Agents 让你在网页编辑器或 TypeScript 中设计 AI 智能体和多智能体流程，并在自己的电脑或服务器上运行。',
          },
          {
            type: 'plain-terms',
            text: '它是搭建自有助手的工具箱：模型由你提供，而你能向他人提供什么受许可证限制。',
          },
        ],
        items: [
          '维护情况：仓库在2026年12月25日有代码改动，因此不适用停更警告。',
          '安装方式：面向开发者，需要 Node.js、Docker 和 pnpm。',
          '费用：自托管版本标注为免费；若干企业功能仅限 Enterprise。',
          '开发商：美国公司 Inkeep, Inc.。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据厂商资料和公开仓库。PromptQuorum 未运行过 Inkeep Agents，因此未评价其稳定性和输出质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Inkeep Agents 之前',
        content: '**在花一个下午安装之前，先核对以下几点。**',
        items: [
          '**环境要求。**[快速上手](https://docs.inkeep.com/get-started/quick-start)要求 Node.js 22 及以上、Docker 和 pnpm 10 及以上。',
          '**版本号不一致。**[npm 包](https://www.npmjs.com/package/@inkeep/agents-cli)为 0.81.1，[Docker Compose 文件](https://github.com/inkeep/agents/blob/main/docker-compose.yml)固定使用 0.80.4 镜像，而[GitHub 最新发布](https://github.com/inkeep/agents/releases)是2026年4月15日的 v0.68.4。请先确认装的是哪个。',
          '**向导里没有本地选项。**[安装代码](https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts)提供 Anthropic、OpenAI、Google、Azure 或跳过（生成模拟服务商）。',
          '**尚未关闭的用户报告。**有用户称摘要调用失败可能[把对话历史替换成占位文字](https://github.com/inkeep/agents/issues/3586)，也有人称[新项目的数据库迁移失败](https://github.com/inkeep/agents/issues/3585)。PromptQuorum 均未复现。',
          '**服务器上保持生产模式。**示例配置使用生产模式。一份[身份验证绕过的用户报告](https://github.com/inkeep/agents/issues/3024)针对开发和测试模式；我们未加验证，也未核查后续代码是否已修改。',
        ],
      },
      overview: {
        id: 'what-is-inkeep-agents',
        title: 'Inkeep Agents 是什么',
        content: [
          '**Inkeep Agents 由网页编辑器 Visual Builder 和可与之双向同步的 TypeScript SDK 组成。**可以在浏览器里画出智能体，也可以用代码定义，并通过 `inkeep push` 和 `inkeep pull` 互相切换。',
          '厂商列举的用途有帮助中心客服助手、内部 Copilot 和流程自动化。代码位于 [inkeep/agents](https://github.com/inkeep/agents)。',
        ],
        items: [
          '**多智能体。**由智能体和子智能体组成团队。',
          '**MCP 工具。**连接 Model Context Protocol 服务器并管理凭据。',
          '**调用方式。**支持 MCP、A2A 和 Vercel AI SDK 接口。',
          '**聊天组件。**可嵌入网页应用的界面库。',
          '**链路追踪。**基于 OpenTelemetry 查看运行过程。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**快速上手用三条命令创建项目；服务器部署可使用 Docker Compose 文件。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '快速上手',
            '获取方式': '`npx @inkeep/create-agents my-agents` / `pnpm setup-dev` / `pnpm dev`',
          },
          {
            '项目': '服务器',
            '获取方式': '[Docker Compose 文件](https://github.com/inkeep/agents/blob/main/docker-compose.yml)',
          },
          {
            '项目': '官方网站',
            '获取方式': '[docs.inkeep.com](https://docs.inkeep.com)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/inkeep/agents](https://github.com/inkeep/agents)',
          },
          {
            '项目': '价格',
            '获取方式': '[Open Source 免费；Enterprise 需咨询](https://docs.inkeep.com/pricing)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[inkeep.com/policies/privacy](https://inkeep.com/policies/privacy)',
          },
        ],
        note: '评测版本：Inkeep npm 包 0.81.1（2026年11月18日发布）。项目最后更新：2026年12月25日的一次代码提交。快速上手称，三条命令后 Visual Builder 在 localhost:3000 打开。',
      },
      localModels: {
        id: 'local-models',
        title: '本地模型与数据流向',
        content: [
          '**本地模型通过[自定义 OpenAI 兼容服务商](https://docs.inkeep.com/typescript-sdk/models)接入，必须填写基础 URL。**模型名以 `custom/` 开头，如设置了 API 密钥会自动使用，还可声明上下文窗口大小。文档中有一个示例指向本机地址。',
          '截至2026年12月25日，我们在仓库中没有找到 Ollama 教程。使用 Docker 时，宿主机上的模型服务器并不在容器自身的本地地址上，请先测试连通性。',
        ],
        items: [
          '**提示词发往哪里。**发给你配置的模型提供方；使用云端密钥即发给云服务商。',
          '**网关路由。**[模型文档](https://docs.inkeep.com/typescript-sdk/models)称，设置 Vercel AI Gateway 密钥后，Anthropic、OpenAI 和 Google 模型会经该网关转发。',
          '**错误上报与分析。**在我们读到的源码中，只有配置了密钥或地址时 Sentry 和 PostHog 才会启动。我们没有检查发布的 Docker 镜像。',
          '**隐私政策。**2023年10月2日更新的[政策](https://inkeep.com/policies/privacy)适用于 Inkeep 的网站和服务，未提及自托管安装。',
        ],
      },
      license: {
        id: 'license',
        title: '许可证与付费功能',
        content: '**代码采用 Elastic License 2.0 加 [Inkeep 补充条款](https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md)，两者冲突时以补充条款为准。**厂商称之为 fair-code、源码可见。',
        items: [
          '**不允许：**提供让第三方用本软件创建、配置或管理自有智能体的产品、界面或 API。',
          '**不允许：**将本软件作为托管或代管服务提供给他人，使其能使用软件的大部分实质功能。',
          '**条款允许：**嵌入到自己的助手中，或为单一客户搭建仅由你方人员操作的方案。',
          '**[价格页](https://docs.inkeep.com/pricing)列为仅限 Enterprise：**单点登录、基于角色的权限、审计日志、个人信息清除、托管文档检索以及 Slack 和客服系统集成。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是简明归纳，不构成法律意见。请阅读两份许可文件；如果你的产品让外部用户定制智能体，请咨询律师。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '许可证',
          '适合场景',
        ],
        rows: [
          {
            '应用': '[Langflow](/zh/power-local-llm/langflow-visual-ai-orchestration-review)',
            '许可证': 'MIT',
            '适合场景': '需要宽松许可证的可视化构建器',
          },
          {
            '应用': '[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            '许可证': 'Apache 2.0',
            '适合场景': '支持 Ollama 的 Node.js 可视化构建器',
          },
          {
            '应用': '[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)',
            '许可证': 'Modified Apache 2.0',
            '适合场景': '可视化流程与文档检索一体',
          },
          {
            '应用': '[Sim](/zh/power-local-llm/sim-review)',
            '许可证': 'Apache-2.0 + enterprise',
            '适合场景': '自托管构建器，列出 Ollama 和 vLLM',
          },
        ],
        note: '许可证以本站目录记录为准；在其上开发产品前请阅读各项目的许可文件。这些工具均未与 Inkeep Agents 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '有托管版本吗？',
            a: 'README 提供 Inkeep Cloud 的候补名单链接，公司另售代管的 Enterprise 平台。',
          },
          {
            q: '自托管安装使用哪些端口？',
            a: '在 Docker Compose 文件中，Visual Builder 监听 3000 端口，智能体 API 监听 3002 端口。',
          },
          {
            q: 'Compose 文件里带追踪看板吗？',
            a: '不带。用于追踪的 SigNoz 和用于账户连接的 Nango 需单独部署，再用密钥连接。',
          },
          {
            q: '背后是哪家公司？',
            a: '补充条款写明是 Inkeep, Inc.，一家主要办公地点在纽约的特拉华州公司。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Inkeep Agents 适合希望用代码加画布构建自有助手、并能接受 Docker 部署的开发团队。如果你想让客户自己创建智能体、需要在不签 Enterprise 合同的情况下使用单点登录或角色权限，或想要一键安装的本地应用，它并不合适。我们没有测试过它。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Inkeep 官方文档](https://docs.inkeep.com)，含[模型](https://docs.inkeep.com/typescript-sdk/models)、[快速上手](https://docs.inkeep.com/get-started/quick-start)和[价格](https://docs.inkeep.com/pricing)，读取于2026年12月25日。',
          '[inkeep/agents 仓库](https://github.com/inkeep/agents)：README、许可文件、Compose 文件、安装代码和 Issue。',
          '[npm 包页面](https://www.npmjs.com/package/@inkeep/agents-cli)：版本与发布日期。',
          '[隐私政策](https://inkeep.com/policies/privacy)和[服务条款](https://inkeep.com/policies/terms-of-service)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Dify 评测](/zh/power-local-llm/dify-ai-workflow-builder-review) — 带文档检索的可视化 AI 流程。',
          '[Flowise 评测](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review) — 节点式智能体构建器。',
          '[Sim 评测](/zh/power-local-llm/sim-review) — 可自托管的流程构建器。',
          '[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。',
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
    heroImage: '/images/inkeep-agents-review-hero-ar.webp',
    title: 'Inkeep Agents: اقرأ الترخيص قبل استضافته على خادمك',
    seoTitle: 'Inkeep Agents: اقرأ الترخيص قبل استضافته على خادمك',
    intro: 'Inkeep Agents منصة من شركة Inkeep, Inc. يمكنك استضافتها بنفسك لبناء وكلاء الذكاء الاصطناعي بالسحب والإفلات أو عبر SDK بلغة TypeScript. تستند هذه المراجعة إلى الوثائق الرسمية والمستودع وملفات الترخيص وسياسة الخصوصية، وقد قُرئت في 25 ديسمبر 2026؛ لم يقم PromptQuorum بتثبيتها أو اختبارها.',
    metaDescription: 'يبني Inkeep Agents وكلاء ذكاء اصطناعي بمحرر مرئي أو TypeScript، لكن ترخيصه يمنع تقديم أداة بناء وكلاء للغير. النماذج المحلية تحتاج نقطة وصول مخصصة.',
    twitterDescription: 'يبني Inkeep Agents وكلاء ذكاء اصطناعي بمحرر مرئي أو TypeScript، لكن ترخيصه يمنع تقديم أداة بناء وكلاء للغير. النماذج المحلية تحتاج نقطة وصول مخصصة.',
    audience: 'المطورون والفرق الذين يريدون استضافة أداة بناء الوكلاء بأنفسهم ويحتاجون أولاً إلى معرفة حدود الترخيص ومتطلبات التثبيت وطريقة ربط النماذج المحلية.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Inkeep Agents',
    targetKeywords: [
      'مراجعة Inkeep Agents',
      'استضافة inkeep agents',
      'ترخيص inkeep agents',
      'نموذج محلي مع inkeep agents',
      'أداة بناء وكلاء مرئية',
      'inkeep agents docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Inkeep Agents أداة لبناء الوكلاء مرئياً أو بلغة TypeScript، ويمكنك استضافتها عبر Docker.** **ترخيصها من نوع «المصدر المتاح» وليس ترخيصاً مفتوح المصدر معتاداً: لا يجوز استخدامها لتمكين العملاء أو أفراد المجتمع من إنشاء وكلائهم أو إدارتهم.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Inkeep Agents مع نموذج محلي؟',
        answer: 'وفق الوثائق، نعم عبر نقطة وصول مخصصة متوافقة مع OpenAI تضبطها بعنوان أساسي. أما معالج الإعداد فيعرض مزودين سحابيين أو مزوداً وهمياً.',
        bullets: [
          'لا يأتي بنموذج: تحتاج إلى خادم نماذج أو مفتاح API.',
          'الوثائق تشرح المزود المخصص دون دليل لـ Ollama.',
          'الاستضافة الذاتية تشغّل أيضاً عدة حاويات لقواعد البيانات.',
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
        label: 'قبل تثبيت Inkeep Agents',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Inkeep Agents؟',
        anchor: 'what-is-inkeep-agents',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'النماذج المحلية ومسار البيانات',
        anchor: 'local-models',
      },
      {
        label: 'الترخيص والميزات المدفوعة',
        anchor: 'license',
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
            text: 'يتيح Inkeep Agents تصميم وكلاء الذكاء الاصطناعي وتدفقات متعددة الوكلاء في محرر داخل المتصفح أو بلغة TypeScript وتشغيلها على جهازك أو خادمك.',
          },
          {
            type: 'plain-terms',
            text: 'هو صندوق أدوات لبناء مساعداتك الخاصة: أنت توفر النموذج، والترخيص يحدد ما يمكنك تقديمه للآخرين.',
          },
        ],
        items: [
          'الصيانة: جرى تعديل على الشيفرة في 25 ديسمبر 2026، لذلك لا ينطبق تحذير التوقف.',
          'التثبيت: إعداد للمطورين باستخدام Node.js وDocker وpnpm.',
          'التكلفة: النسخة المستضافة ذاتياً مذكورة على أنها مجانية، وبعض ميزات الشركات حصرية لباقة Enterprise.',
          'الشركة: Inkeep, Inc.، شركة أمريكية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد المراجعة على وثائق الشركة والمستودع العام. لم يشغّل PromptQuorum الأداة، لذا لا تقييم هنا للموثوقية أو جودة المخرجات.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Inkeep Agents',
        content: '**تحقق من هذه النقاط قبل أن تقضي وقتاً طويلاً في الإعداد.**',
        items: [
          '**المتطلبات.** يطلب [دليل البدء السريع](https://docs.inkeep.com/get-started/quick-start) Node.js 22 أو أحدث وDocker وpnpm 10 أو أحدث.',
          '**أرقام الإصدارات مختلفة.** [حزم npm](https://www.npmjs.com/package/@inkeep/agents-cli) عند 0.81.1، و[ملف Docker Compose](https://github.com/inkeep/agents/blob/main/docker-compose.yml) يثبّت صور 0.80.4، وأحدث [إصدار على GitHub](https://github.com/inkeep/agents/releases) هو v0.68.4 بتاريخ 15 أبريل 2026. حدّد أيها ستثبّت.',
          '**لا خيار محلياً في المعالج.** تعرض [شيفرة الإعداد](https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts) Anthropic وOpenAI وGoogle وAzure أو التخطي الذي ينشئ مزوداً وهمياً.',
          '**بلاغات مستخدمين مفتوحة.** يفيد مستخدمون بأن فشل استدعاء التلخيص قد [يستبدل سجل المحادثة بنص بديل](https://github.com/inkeep/agents/issues/3586) وأن [ترحيل قاعدة البيانات فشل في مشروع جديد](https://github.com/inkeep/agents/issues/3585). لم يُعِد PromptQuorum إنتاج أي منهما.',
          '**أبقِ وضع الإنتاج على الخادم.** إعدادات المثال تستخدمه. ويتعلق [بلاغ مستخدم عن تجاوز المصادقة](https://github.com/inkeep/agents/issues/3024) بوضعي التطوير والاختبار؛ لم نتحقق منه ولم نفحص ما إذا كانت الشيفرة اللاحقة غيّرت ذلك.',
        ],
      },
      overview: {
        id: 'what-is-inkeep-agents',
        title: 'ما هو Inkeep Agents؟',
        content: [
          '**يجمع Inkeep Agents محرراً على الويب يُسمى Visual Builder وحزمة SDK بلغة TypeScript تتزامنان في الاتجاهين.** يمكن للفريق رسم الوكيل في المتصفح أو تعريفه بالشيفرة والتنقل بينهما بالأمرين `inkeep push` و`inkeep pull`.',
          'تذكر الشركة من الاستخدامات مساعدي مراكز المساعدة والمساعدين الداخليين وأتمتة سير العمل. الشيفرة في [inkeep/agents](https://github.com/inkeep/agents).',
        ],
        items: [
          '**تعدد الوكلاء.** فرق من الوكلاء والوكلاء الفرعيين.',
          '**أدوات MCP.** ربط خوادم Model Context Protocol مع إدارة بيانات الاعتماد.',
          '**طرق الاستدعاء.** واجهات MCP وA2A وVercel AI SDK.',
          '**مكونات الدردشة.** مكتبة واجهات لتضمين الدردشة في تطبيق ويب.',
          '**التتبع.** عرض للتنفيذ مبني على OpenTelemetry.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**ينشئ دليل البدء السريع مشروعاً بثلاثة أوامر، وللخوادم ملف Docker Compose.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'البدء السريع',
            'طريقة الحصول': '`npx @inkeep/create-agents my-agents` / `pnpm setup-dev` / `pnpm dev`',
          },
          {
            'الخيار': 'الخادم',
            'طريقة الحصول': '[ملف Docker Compose](https://github.com/inkeep/agents/blob/main/docker-compose.yml)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[docs.inkeep.com](https://docs.inkeep.com)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/inkeep/agents](https://github.com/inkeep/agents)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': '[Open Source مجاني؛ Enterprise عند الطلب](https://docs.inkeep.com/pricing)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[inkeep.com/policies/privacy](https://inkeep.com/policies/privacy)',
          },
        ],
        note: 'الإصدار المُراجَع: 0.81.1 من حزم npm الخاصة بـ Inkeep (نُشر في 18 نوفمبر 2026). آخر تحديث للمشروع: 25 ديسمبر 2026، تعديل على الشيفرة في المستودع. وبعد الأوامر الثلاثة يذكر الدليل أن Visual Builder يُفتح على localhost:3000.',
      },
      localModels: {
        id: 'local-models',
        title: 'النماذج المحلية ومسار البيانات',
        content: [
          '**تتصل النماذج المحلية عبر [المزود المخصص المتوافق مع OpenAI](https://docs.inkeep.com/typescript-sdk/models) الذي يشترط عنواناً أساسياً.** يبدأ اسم النموذج بـ `custom/`، ويُستخدم مفتاح API إن ضبطته، ويمكنك تحديد حجم نافذة السياق. ويشير أحد الأمثلة الموثقة إلى عنوان على الجهاز نفسه.',
          'لم نعثر على دليل لـ Ollama في المستودع بتاريخ 25 ديسمبر 2026. ومع Docker لا يكون خادم النماذج على المضيف في العنوان المحلي للحاوية، فاختبر هذا الاتصال أولاً.',
        ],
        items: [
          '**وجهة المطالبات.** إلى مزود النموذج الذي تضبطه. ومع مفتاح سحابي تذهب إلى المزود السحابي.',
          '**البوابة.** تذكر [وثائق النماذج](https://docs.inkeep.com/typescript-sdk/models) أن ضبط مفتاح Vercel AI Gateway يمرر نماذج Anthropic وOpenAI وGoogle عبر تلك البوابة.',
          '**تقارير الأخطاء والتحليلات.** في الشيفرة التي قرأناها لا يعمل Sentry وPostHog إلا عند ضبط مفتاح أو عنوان لهما. ولم نفحص صور Docker المنشورة.',
          '**سياسة الخصوصية.** [السياسة](https://inkeep.com/policies/privacy) المحدثة في 2 أكتوبر 2023 تغطي موقع Inkeep وخدماتها ولا تذكر التثبيت المستضاف ذاتياً.',
        ],
      },
      license: {
        id: 'license',
        title: 'الترخيص والميزات المدفوعة',
        content: '**الشيفرة مرخصة بموجب Elastic License 2.0 مع [الشروط التكميلية لـ Inkeep](https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md)، وتسري الشروط التكميلية عند التعارض.** وتسمي الشركة ذلك fair-code أي المصدر المتاح.',
        items: [
          '**غير مسموح:** تقديم منتج أو واجهة أو API تتيح لأطراف خارجية إنشاء وكلائهم أو ضبطهم أو إدارتهم بهذا البرنامج.',
          '**غير مسموح:** تقديم البرنامج للآخرين كخدمة مستضافة أو مُدارة تمنحهم جزءاً كبيراً من ميزاته.',
          '**مسموح وفق الشروط:** تضمينه لتشغيل مساعدك الخاص، أو بناء حل لعميل واحد يشغّله موظفوك فقط.',
          '**حصري لباقة Enterprise وفق [صفحة الأسعار](https://docs.inkeep.com/pricing):** الدخول الموحد، والصلاحيات حسب الدور، وسجلات التدقيق، وإزالة البيانات الشخصية، والبحث المُدار في المستندات، وتكاملات Slack وأنظمة الدعم.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذا ملخص مبسط وليس مشورة قانونية. اقرأ ملفي الترخيص واستشر محامياً إذا كان منتجك يتيح لمستخدمين خارجيين تشكيل الوكلاء.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'الترخيص',
          'متى تنظر فيه',
        ],
        rows: [
          {
            'التطبيق': '[Langflow](/ar/power-local-llm/langflow-visual-ai-orchestration-review)',
            'الترخيص': 'MIT',
            'متى تنظر فيه': 'أداة مرئية بترخيص متساهل',
          },
          {
            'التطبيق': '[Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            'الترخيص': 'Apache 2.0',
            'متى تنظر فيه': 'أداة مرئية على Node.js مع Ollama',
          },
          {
            'التطبيق': '[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)',
            'الترخيص': 'Modified Apache 2.0',
            'متى تنظر فيه': 'تدفقات مرئية وبحث مستندات معاً',
          },
          {
            'التطبيق': '[Sim](/ar/power-local-llm/sim-review)',
            'الترخيص': 'Apache-2.0 + enterprise',
            'متى تنظر فيه': 'استضافة ذاتية وتذكر Ollama وvLLM',
          },
        ],
        note: 'التراخيص كما هي مسجلة في دليلنا؛ اقرأ ملف ترخيص كل مشروع قبل بناء منتج عليه. لم يُختبر أي منها مقابل Inkeep Agents.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل توجد نسخة مستضافة؟',
            a: 'يربط ملف README بقائمة انتظار Inkeep Cloud، وتبيع الشركة منصة Enterprise مُدارة.',
          },
          {
            q: 'ما المنافذ التي تستخدمها الاستضافة الذاتية؟',
            a: 'في ملف Docker Compose يستمع Visual Builder على المنفذ 3000 وواجهة الوكلاء على المنفذ 3002.',
          },
          {
            q: 'هل يتضمن ملف Compose لوحات التتبع؟',
            a: 'لا. يُجهَّز SigNoz للتتبع وNango للحسابات المتصلة بشكل منفصل ثم يُربطان بمفاتيحهما.',
          },
          {
            q: 'ما الشركة المطوِّرة؟',
            a: 'تسمي الشروط التكميلية شركة Inkeep, Inc.، وهي شركة مسجلة في ديلاوير ومكتبها الرئيسي في نيويورك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Inkeep Agents فرق التطوير التي تريد أداة تجمع الشيفرة ولوحة الرسم لبناء مساعداتها وتقبل إعداداً يعتمد على Docker. ولا يناسبك إذا كان على عملائك بناء الوكلاء بأنفسهم، أو احتجت إلى الدخول الموحد أو الصلاحيات حسب الدور دون عقد Enterprise، أو أردت تطبيقاً محلياً بنقرة واحدة. لم نختبره.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[وثائق Inkeep](https://docs.inkeep.com) ومنها [النماذج](https://docs.inkeep.com/typescript-sdk/models) و[البدء السريع](https://docs.inkeep.com/get-started/quick-start) و[الأسعار](https://docs.inkeep.com/pricing)، قُرئت في 25 ديسمبر 2026.',
          '[مستودع inkeep/agents](https://github.com/inkeep/agents): ملف README والتراخيص وملف Compose وشيفرة الإعداد والبلاغات.',
          '[صفحة حزمة npm](https://www.npmjs.com/package/@inkeep/agents-cli): الإصدار وتاريخ النشر.',
          '[سياسة الخصوصية](https://inkeep.com/policies/privacy) و[شروط الخدمة](https://inkeep.com/policies/terms-of-service).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) — تدفقات ذكاء اصطناعي مرئية مع البحث في المستندات.',
          '[مراجعة Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review) — أداة بناء وكلاء قائمة على العقد.',
          '[مراجعة Sim](/ar/power-local-llm/sim-review) — أداة تدفقات يمكن استضافتها ذاتياً.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — أدوات محلية أخرى.',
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
    heroImage: '/images/inkeep-agents-review-hero-ko.webp',
    title: 'Inkeep Agents: 직접 호스팅 전에 라이선스 확인',
    seoTitle: 'Inkeep Agents: 직접 호스팅 전에 라이선스 확인',
    intro: 'Inkeep Agents는 Inkeep, Inc.가 만든 직접 호스팅 가능한 플랫폼으로, 드래그 앤 드롭 편집기나 TypeScript SDK로 AI 에이전트를 만듭니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 문서, 저장소, 라이선스 파일, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Inkeep Agents는 시각 편집기나 TypeScript로 AI 에이전트를 만듭니다. 다만 타인에게 에이전트 빌더를 제공하는 것은 라이선스로 금지되며, 로컬 모델은 별도 엔드포인트가 필요합니다.',
    twitterDescription: 'Inkeep Agents는 시각 편집기나 TypeScript로 AI 에이전트를 만듭니다. 다만 타인에게 에이전트 빌더를 제공하는 것은 라이선스로 금지되며, 로컬 모델은 별도 엔드포인트가 필요합니다.',
    audience: '에이전트 빌더를 직접 운영하려는 개발자와 팀 중 라이선스 제한, 설치 요건, 로컬 모델 연결 방법을 먼저 알아야 하는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inkeep Agents 리뷰',
    targetKeywords: [
      'Inkeep Agents 리뷰',
      'inkeep agents 셀프 호스팅',
      'inkeep agents 라이선스',
      'inkeep agents 로컬 모델',
      '비주얼 에이전트 빌더',
      'inkeep agents docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Inkeep Agents는 화면 편집과 TypeScript를 모두 지원하고 Docker로 직접 호스팅할 수 있는 에이전트 빌더입니다.** **라이선스는 일반적인 오픈소스가 아닌 소스 공개형으로, 고객이나 커뮤니티 사용자가 자신의 에이전트를 만들거나 관리하게 하는 용도로는 쓸 수 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Inkeep Agents는 로컬 모델로 동작합니까?',
        answer: '문서에 따르면 기본 URL을 지정하는 OpenAI 호환 맞춤 엔드포인트로 연결할 수 있습니다. 설치 마법사의 선택지는 클라우드 업체 또는 모의 제공자입니다.',
        bullets: [
          '모델은 포함되지 않아 모델 서버나 API 키가 필요합니다.',
          '문서는 맞춤 연결을 설명하며 Ollama 안내서는 없습니다.',
          '직접 호스팅하면 데이터베이스 컨테이너도 여러 개 실행됩니다.',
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
        label: 'Inkeep Agents 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Inkeep Agents란',
        anchor: 'what-is-inkeep-agents',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '로컬 모델과 데이터 흐름',
        anchor: 'local-models',
      },
      {
        label: '라이선스와 유료 기능',
        anchor: 'license',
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
            text: 'Inkeep Agents는 브라우저 편집기나 TypeScript로 AI 에이전트와 멀티 에이전트 흐름을 설계해 자신의 PC나 서버에서 실행하게 해 줍니다.',
          },
          {
            type: 'plain-terms',
            text: '나만의 어시스턴트를 만드는 도구 모음입니다. 모델은 직접 마련하며, 타인에게 제공할 수 있는 범위는 라이선스가 제한합니다.',
          },
        ],
        items: [
          '유지 관리: 2026년 12월 25일에 코드 변경이 있어 업데이트 중단 경고는 해당하지 않습니다.',
          '설치: Node.js, Docker, pnpm이 필요한 개발자용 방식입니다.',
          '비용: 직접 호스팅판은 무료로 안내되며 일부 기업 기능은 Enterprise 전용입니다.',
          '개발사: 미국 기업 Inkeep, Inc.입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발사 자료와 공개 저장소를 근거로 합니다. PromptQuorum은 실행해 보지 않았으므로 안정성과 출력 품질은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Inkeep Agents 설치 전 확인',
        content: '**설치에 시간을 쓰기 전에 다음 항목을 확인하세요.**',
        items: [
          '**요건.** [빠른 시작](https://docs.inkeep.com/get-started/quick-start)은 Node.js 22 이상, Docker, pnpm 10 이상을 요구합니다.',
          '**버전 표기가 서로 다릅니다.** [npm 패키지](https://www.npmjs.com/package/@inkeep/agents-cli)는 0.81.1, [Docker Compose 파일](https://github.com/inkeep/agents/blob/main/docker-compose.yml)은 0.80.4 이미지를 지정하고, [GitHub 최신 릴리스](https://github.com/inkeep/agents/releases)는 2026년 4월 15일의 v0.68.4입니다. 무엇을 설치하는지 확인하세요.',
          '**마법사에 로컬 선택지가 없습니다.** [설치 코드](https://github.com/inkeep/agents/blob/main/packages/create-agents/src/utils.ts)는 Anthropic, OpenAI, Google, Azure 또는 건너뛰기(모의 제공자 생성)를 제시합니다.',
          '**미해결 사용자 보고.** 요약 호출이 실패하면 [대화 기록이 대체 문구로 바뀔 수 있다](https://github.com/inkeep/agents/issues/3586)는 보고와 [새 프로젝트에서 DB 마이그레이션이 실패했다](https://github.com/inkeep/agents/issues/3585)는 보고가 있습니다. PromptQuorum은 둘 다 재현하지 않았습니다.',
          '**서버에서는 프로덕션 모드를 유지하세요.** 예시 설정이 이 모드를 씁니다. [인증 우회 사용자 보고](https://github.com/inkeep/agents/issues/3024)는 개발·테스트 모드에 관한 것이며, 당사는 검증하지 않았고 이후 코드 변경 여부도 확인하지 않았습니다.',
        ],
      },
      overview: {
        id: 'what-is-inkeep-agents',
        title: 'Inkeep Agents란',
        content: [
          '**Inkeep Agents는 웹 편집기인 Visual Builder와 TypeScript SDK가 양방향으로 동기화되는 프레임워크입니다.** 브라우저에서 그리거나 코드로 정의하고 `inkeep push`와 `inkeep pull`로 오갈 수 있습니다.',
          '개발사는 고객센터 상담 도우미, 사내 코파일럿, 업무 자동화를 용도로 제시합니다. 코드는 [inkeep/agents](https://github.com/inkeep/agents)에 있습니다.',
        ],
        items: [
          '**멀티 에이전트.** 에이전트와 하위 에이전트로 팀 구성.',
          '**MCP 도구.** Model Context Protocol 서버 연결과 자격 증명 관리.',
          '**호출 방식.** MCP, A2A, Vercel AI SDK API.',
          '**채팅 구성 요소.** 웹 앱에 넣는 UI 라이브러리.',
          '**추적.** OpenTelemetry 기반의 실행 과정 보기.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**빠른 시작은 세 가지 명령으로 프로젝트를 만들며, 서버 배포에는 Docker Compose 파일을 씁니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '빠른 시작',
            '받는 방법': '`npx @inkeep/create-agents my-agents` / `pnpm setup-dev` / `pnpm dev`',
          },
          {
            '항목': '서버',
            '받는 방법': '[Docker Compose 파일](https://github.com/inkeep/agents/blob/main/docker-compose.yml)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[docs.inkeep.com](https://docs.inkeep.com)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/inkeep/agents](https://github.com/inkeep/agents)',
          },
          {
            '항목': '가격',
            '받는 방법': '[Open Source 무료, Enterprise는 문의](https://docs.inkeep.com/pricing)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[inkeep.com/policies/privacy](https://inkeep.com/policies/privacy)',
          },
        ],
        note: '검토한 버전: Inkeep npm 패키지 0.81.1(2026년 11월 18일 게시). 마지막 업데이트: 2026년 12월 25일 저장소의 코드 커밋. 빠른 시작에 따르면 세 명령 뒤 Visual Builder가 localhost:3000에서 열립니다.',
      },
      localModels: {
        id: 'local-models',
        title: '로컬 모델과 데이터 흐름',
        content: [
          '**로컬 모델은 기본 URL이 필수인 [OpenAI 호환 맞춤 제공자](https://docs.inkeep.com/typescript-sdk/models)로 연결합니다.** 모델 이름은 `custom/`으로 시작하고, API 키를 설정하면 사용하며, 컨텍스트 창 크기도 지정할 수 있습니다. 문서 예시 중 하나는 같은 컴퓨터의 주소를 가리킵니다.',
          '2026년 12월 25일 기준 저장소에서 Ollama 안내서를 찾지 못했습니다. Docker에서는 호스트의 모델 서버가 컨테이너 자체의 로컬 주소에 있지 않으므로 연결부터 시험하세요. 한국어 답변 품질은 연결하는 모델에 달려 있으며 당사는 시험하지 않았습니다.',
        ],
        items: [
          '**프롬프트 전송 대상.** 설정한 모델 제공자입니다. 클라우드 키를 쓰면 클라우드 업체로 갑니다.',
          '**게이트웨이.** [모델 문서](https://docs.inkeep.com/typescript-sdk/models)에 따르면 Vercel AI Gateway 키를 설정하면 Anthropic, OpenAI, Google 모델이 이 게이트웨이를 거칩니다.',
          '**오류 보고와 분석.** 확인한 소스에서 Sentry와 PostHog는 키나 주소를 설정해야만 시작됩니다. 배포된 Docker 이미지는 살펴보지 않았습니다.',
          '**개인정보 처리방침.** 2023년 10월 2일에 갱신된 [방침](https://inkeep.com/policies/privacy)은 Inkeep의 사이트와 서비스를 다루며 직접 호스팅 설치는 언급하지 않습니다.',
        ],
      },
      license: {
        id: 'license',
        title: '라이선스와 유료 기능',
        content: '**코드는 Elastic License 2.0과 [Inkeep 추가 약관](https://github.com/inkeep/agents/blob/main/SUPPLEMENTAL_TERMS.md)을 따르며, 충돌하면 추가 약관이 우선합니다.** 개발사는 이를 fair-code, 소스 공개형이라고 부릅니다.',
        items: [
          '**불가:** 제3자가 이 소프트웨어로 자신의 에이전트를 생성·설정·관리할 수 있는 제품, 화면, API 제공.',
          '**불가:** 상당 부분의 기능을 쓸 수 있는 호스팅 또는 관리형 서비스로 소프트웨어를 타인에게 제공.',
          '**약관상 가능:** 자사 어시스턴트에 내장하거나, 자사 직원만 운영하는 단일 고객용 솔루션 구축.',
          '**[가격 페이지](https://docs.inkeep.com/pricing) 기준 Enterprise 전용:** 싱글 사인온, 역할 기반 접근, 감사 로그, 개인정보 제거, 관리형 문서 검색, Slack 및 상담 도구 연동.',
        ],
        callouts: [
          {
            type: 'note',
            text: '알기 쉽게 정리한 것이며 법률 자문이 아닙니다. 두 라이선스 파일을 읽고, 외부 사용자가 에이전트를 구성하는 제품이라면 변호사와 상담하세요.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '라이선스',
          '살펴볼 경우',
        ],
        rows: [
          {
            '앱': '[Langflow](/ko/power-local-llm/langflow-visual-ai-orchestration-review)',
            '라이선스': 'MIT',
            '살펴볼 경우': '허용 범위가 넓은 라이선스의 시각 빌더',
          },
          {
            '앱': '[Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            '라이선스': 'Apache 2.0',
            '살펴볼 경우': 'Ollama를 지원하는 Node.js 시각 빌더',
          },
          {
            '앱': '[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)',
            '라이선스': 'Modified Apache 2.0',
            '살펴볼 경우': '시각 워크플로와 문서 검색을 함께',
          },
          {
            '앱': '[Sim](/ko/power-local-llm/sim-review)',
            '라이선스': 'Apache-2.0 + enterprise',
            '살펴볼 경우': '직접 호스팅하며 Ollama, vLLM 지원',
          },
        ],
        note: '라이선스는 당사 디렉터리 기록 기준입니다. 제품의 기반으로 쓰기 전에 각 프로젝트의 라이선스 파일을 읽으세요. 어느 것도 Inkeep Agents와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '호스팅 버전이 있습니까?',
            a: 'README에 Inkeep Cloud 대기 명단 링크가 있으며, 회사는 관리형 Enterprise 플랫폼을 판매합니다.',
          },
          {
            q: '직접 호스팅하면 어떤 포트를 씁니까?',
            a: 'Docker Compose 파일에서 Visual Builder는 3000번, 에이전트 API는 3002번 포트를 사용합니다.',
          },
          {
            q: 'Compose 파일에 추적 대시보드가 포함됩니까?',
            a: '아닙니다. 추적용 SigNoz와 계정 연동용 Nango는 따로 설치한 뒤 키로 연결합니다.',
          },
          {
            q: '어느 회사가 만듭니까?',
            a: '추가 약관에는 뉴욕에 주 사무소를 둔 델라웨어 법인 Inkeep, Inc.로 적혀 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Inkeep Agents는 코드와 캔버스로 자체 어시스턴트를 만들고 Docker 설치를 감당할 수 있는 개발팀에 맞습니다. 고객이 직접 에이전트를 만들어야 하거나, Enterprise 계약 없이 싱글 사인온이나 역할 기반 접근이 필요하거나, 클릭 한 번의 로컬 앱을 원한다면 맞지 않습니다. 당사는 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Inkeep 공식 문서](https://docs.inkeep.com): [모델](https://docs.inkeep.com/typescript-sdk/models), [빠른 시작](https://docs.inkeep.com/get-started/quick-start), [가격](https://docs.inkeep.com/pricing). 2026년 12월 25일 확인.',
          '[inkeep/agents 저장소](https://github.com/inkeep/agents): README, 라이선스 파일, Compose 파일, 설치 코드, 이슈.',
          '[npm 패키지 페이지](https://www.npmjs.com/package/@inkeep/agents-cli): 버전과 게시일.',
          '[개인정보 처리방침](https://inkeep.com/policies/privacy)과 [서비스 약관](https://inkeep.com/policies/terms-of-service).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Dify 리뷰](/ko/power-local-llm/dify-ai-workflow-builder-review) — 문서 검색을 갖춘 시각형 AI 워크플로.',
          '[Flowise 리뷰](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review) — 노드 기반 에이전트 빌더.',
          '[Sim 리뷰](/ko/power-local-llm/sim-review) — 직접 호스팅형 워크플로 빌더.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
