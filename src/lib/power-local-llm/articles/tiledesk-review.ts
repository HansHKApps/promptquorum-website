// Tiledesk Review: Beta Docker Compose and a Default Admin Login
// Slug: tiledesk-review
// Companion to: chatwoot-review, chattermate-review, typebot-review, flowise-ai-visual-workflow-builder-review
// Sources (all read 2026-12-25, no hands-on testing): tiledesk.com (home, install, pricing, privacy, terms), Tiledesk/tiledesk
// (README, LICENSE, Compose guide and file), Tiledesk/tiledesk-dashboard and design-studio, developer.tiledesk.com (hardware),
// npm @tiledesk/tiledesk-server 3.9.0. Cloud prices are billed by the vendor in EUR; no store or hardware prices.
// No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://tiledesk.com',
    nugget: {
      angle: 'beta Compose with a default admin login',
      fact: 'The project labels its Community Docker Compose setup beta and documents a default admin login.',
      sourceUrl: 'https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Tiledesk Self-Host: Beta Compose, Default Admin Login',
    seoTitle: 'Tiledesk Self-Host: Beta Compose, Default Admin Login',
    intro: 'Tiledesk is an open-source platform for AI agents and live chat from Tiledesk S.r.l. in Italy. You can use the company\'s cloud or run it yourself with Docker. This review is based on the website, repositories and documentation, read on 25 December 2026; PromptQuorum has not installed or tested Tiledesk.',
    metaDescription: 'Tiledesk labels its Community Docker Compose beta and documents a default admin password. Ollama is added later, as an external server you run.',
    twitterDescription: 'Tiledesk review: a beta Docker Compose setup, a documented default login, and Ollama added as an external server.',
    audience: 'Teams that want a customer-chat agent on their own server and need to know what the default setup does before they expose it.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tiledesk review',
    targetKeywords: [
      'tiledesk review',
      'tiledesk self-hosted',
      'tiledesk docker compose',
      'tiledesk ollama',
      'tiledesk community edition',
      'tiledesk alternative',
      'tiledesk license',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA A100',
    ],
    leadAnswerBlock: '**Tiledesk is a self-hostable AI agent and live chat platform with a visual flow builder, human handoff and channels such as web and WhatsApp.** **Self-hosting it does not by itself make it local AI: the Compose file points at OpenAI by default, and your own models have to be configured.**',
    quickAnswerTop: {
      en: {
        question: 'Can Tiledesk run with local models?',
        answer: 'Yes, per the project\'s Compose guide: in Settings, Integrations, Ollama you enter the URL of an Ollama server and list your models. The Compose file does not include a model server, so you run Ollama yourself.',
        bullets: [
          'Install is Docker Compose or a Helm chart; there is no desktop installer.',
          'The Compose file defines 15 services, including MongoDB, RabbitMQ, Redis and Qdrant.',
          'The dashboard also lists vLLM as an integration.',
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
        label: 'Before You Install Tiledesk',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Tiledesk?',
        anchor: 'what-is-tiledesk',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Local Models and Hardware',
        anchor: 'local-models',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'Tiledesk is an open-source AI agent and live chat platform that you can host yourself with Docker.',
          },
          {
            type: 'plain-terms',
            text: 'It is a support chat system with a drag-and-drop bot builder. You run many services on a server, then tell it which AI model to use.',
          },
        ],
        items: [
          'Maintenance: commits to the dashboard on 24 December 2026; server package 3.9.0 published on 18 December 2026.',
          'Licences: MIT for the deployment files, dashboard and Design Studio. The server package on npm declares AGPL-3.0 in package.json but ships an MIT LICENSE file, so confirm which applies.',
          'Cost: self-hosting the open code is free of licence fees; the cloud Pro plan is €149 per month, or €124 per month billed yearly.',
          'Maker: Tiledesk S.r.l., Soleto (Lecce), Italy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Tiledesk. Statements below come from the project\'s own files and pages, read on 25 December 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Tiledesk',
        content: '**Treat the quick-start as a trial setup, not as something to put on the internet unchanged.**',
        items: [
          'Beta and default login: the [Compose guide](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) labels the Community configuration beta and gives a default admin account (admin@tiledesk.com, password superadmin). Change it before anyone else can reach the server.',
          'Version gap: the [Compose file](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml) pins server image 2.13.23-op1, while [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) lists server 3.9.0. Check the image tags before you deploy.',
          'Cloud defaults: the file sets the OpenAI endpoint, and the guide describes custom embeddings as an optional replacement for OpenAI\'s default ones. Set both if content must stay on your server.',
          'Plan tags: the [dashboard source](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) marks the Ollama and vLLM integrations as Pro. We could not check whether that limits a self-hosted install.',
          'Alternatives: [Chatwoot](/power-local-llm/chatwoot-review) for a support desk first, [ChatterMate](/power-local-llm/chattermate-review) for an AI-first support widget.',
        ],
        note: 'Read on 25 December 2026; not installed or tested by PromptQuorum.',
      },
      overview: {
        id: 'what-is-tiledesk',
        title: 'What Is Tiledesk?',
        content: [
          '**Tiledesk combines a live chat inbox with a builder for AI agents.** Its website describes visual conversation design, a knowledge base the agent answers from, channels including web, WhatsApp, voice and email, MCP tools and handover to a human.',
          'The parts are separate projects. The [Design Studio](https://github.com/Tiledesk/design-studio), the flow builder, says it cannot run on its own and needs a Tiledesk environment with a login.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Self-host from GitHub with Docker Compose or Helm, or sign up for the cloud; a terminal is required for self-hosting.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Self-host',
            'How to get it': '[Docker Compose guide](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) or Helm chart in [the repository](https://github.com/Tiledesk/tiledesk)',
          },
          {
            Option: 'Cloud',
            'How to get it': '[Plans](https://tiledesk.com/chatbot-features-pricing/): 14-day trial, then Pro, Business or Enterprise',
          },
          {
            Option: 'Website',
            'How to get it': '[tiledesk.com](https://tiledesk.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[tiledesk.com privacy policy](https://tiledesk.com/privacy-html/)',
          },
          {
            Option: 'Version',
            'How to get it': 'Server package 3.9.0 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))',
          },
          {
            Option: 'Last update',
            'How to get it': '24 December 2026 (dashboard commits)',
          },
        ],
        note: 'Plan prices are billed by Tiledesk in euros and were read on 25 December 2026. Enterprise-only Docker images need credentials from the company.',
      },
      localModels: {
        id: 'local-models',
        title: 'Local Models and Hardware',
        content: [
          '**Start the stack, open the dashboard on port 8081, then add your Ollama server under Settings, Integrations.** The integration form takes a server URL, an optional API key and your model list.',
        ],
        items: [
          'The developer documentation\'s [hardware page](https://developer.tiledesk.com/installation/hardware.md) recommends at least two servers, one for the application and one for MongoDB.',
          'For testing it names an AWS t2.small or similar, and for production a c4.large.',
          'For hosting a large model such as LLaMA 3 yourself it lists a GPU with 40 GB of memory or more and 128 GB of RAM or more. Smaller models need less; the page gives no figures for them.',
        ],
        note: 'The hardware page is the vendor\'s guidance, not a measurement by PromptQuorum.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**For a fully self-hosted setup, the [privacy policy](https://tiledesk.com/privacy-html/) says Tiledesk may not receive or have access to the conversation data stored there.** You are then responsible for that data.',
          'For the cloud service, the same policy lists OpenAI Ireland for AI functions where OpenAI-backed features are used, and says some providers or integrations you choose can move data outside the European Economic Area. Channels such as WhatsApp always involve their own provider.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Answer quality and speed.** We ran no conversations and no models.',
          '**Plan limits on self-hosting.** The effect of the Pro tags in the dashboard source on a Community install is unknown to us.',
          '**Server source on GitHub.** The npm package names a Tiledesk/tiledesk-server repository that returned a "not found" page on 25 December 2026; the package itself can be downloaded from npm.',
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
            App: '[Chatwoot](/power-local-llm/chatwoot-review)',
            Platforms: 'Self-hosted, web',
            'Price / license': 'Freemium / MIT core',
            'Key difference': 'Support desk first; its AI agent is paid',
          },
          {
            App: '[ChatterMate](/power-local-llm/chattermate-review)',
            Platforms: 'Self-hosted, web',
            'Price / license': 'Freemium / Apache-2.0',
            'Key difference': 'AI-first widget and inbox with local model support',
          },
          {
            App: '[Typebot](/power-local-llm/typebot-review)',
            Platforms: 'Self-hosted, web',
            'Price / license': 'Freemium / FSL',
            'Key difference': 'Flow-based chatbots and forms, source-available',
          },
          {
            App: '[Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Platforms: 'Web',
            'Price / license': 'Freemium / Apache 2.0',
            'Key difference': 'LLM flow builder, not a support inbox',
          },
        ],
        note: 'Check each project\'s current terms before choosing; none was tested against Tiledesk.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Tiledesk really open source?',
            a: 'The deployment repository, dashboard and Design Studio carry MIT licences. For the server, check the two differing licence statements in the npm package. Some Docker images are reserved for Enterprise customers.',
          },
          {
            q: 'Can I offer Tiledesk to my own clients under my brand?',
            a: 'Tiledesk sells a white-label option. If you run the open code instead, have someone qualified confirm the server licence and its duties; this is not legal advice.',
          },
          {
            q: 'Do I need Kubernetes?',
            a: 'No. Docker Compose is documented for trying it out; the project offers Helm charts for Kubernetes and says they should not be used as they are in production.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Tiledesk is worth a look if you want human handoff, several channels and a visual agent builder in one self-hosted system, and you have someone who can run and secure a multi-service stack. Skip it if you want a single app on a laptop, or if you need a local-only setup that works without changing any defaults.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Tiledesk website](https://tiledesk.com), [pricing](https://tiledesk.com/chatbot-features-pricing/) and [privacy policy](https://tiledesk.com/privacy-html/), read 25 December 2026.',
          '[Tiledesk deployment repository](https://github.com/Tiledesk/tiledesk), [Compose guide](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) and [Compose file](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml).',
          '[Dashboard integration list](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) and [Design Studio README](https://github.com/Tiledesk/design-studio).',
          '[Server package on npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) and [hardware page](https://developer.tiledesk.com/installation/hardware.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Chatwoot Review](/power-local-llm/chatwoot-review), a self-hosted support desk.',
          '[ChatterMate Review](/power-local-llm/chattermate-review), an AI support widget with local models.',
          '[Typebot Review](/power-local-llm/typebot-review), a flow-based chatbot builder.',
          '[Local LLM Software Directory](/directory), the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Tiledesk Self-Host: Beta Compose, Default Admin Login',
      description: 'Tiledesk labels its Community Docker Compose beta and documents a default admin password. Ollama is added later, as an external server you run.',
      url: 'https://www.promptquorum.com/power-local-llm/tiledesk-review',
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
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Teams evaluating a self-hosted AI customer support platform',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Tiledesk',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted live chat',
        },
        {
          '@type': 'Thing',
          name: 'AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/tiledesk-review',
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
          name: 'Tiledesk Review',
          item: 'https://www.promptquorum.com/power-local-llm/tiledesk-review',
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
    title: 'Tiledesk selbst hosten: Beta-Compose und Standard-Login',
    seoTitle: 'Tiledesk selbst hosten: Beta-Compose und Standard-Login',
    intro: 'Tiledesk ist eine Open-Source-Plattform für KI-Agenten und Live-Chat der Tiledesk S.r.l. aus Italien. Sie können die Cloud des Anbieters nutzen oder die Software per Docker selbst betreiben. Grundlage sind Website, Repositorys und Dokumentation, gelesen am 25. Dezember 2026; PromptQuorum hat Tiledesk weder installiert noch getestet.',
    metaDescription: 'Tiledesk nennt sein Community-Docker-Compose Beta und dokumentiert ein Standard-Admin-Passwort. Ollama kommt später als externer Server dazu.',
    twitterDescription: 'Tiledesk im Test der Quellen: Beta-Compose, dokumentierter Standard-Login und Ollama als externer Server.',
    audience: 'Teams, die einen Kundenchat-Agenten auf eigenem Server betreiben wollen und vorher wissen müssen, was die Standardkonfiguration tut.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tiledesk Rezension',
    targetKeywords: [
      'tiledesk rezension',
      'tiledesk selbst hosten',
      'tiledesk docker compose',
      'tiledesk ollama',
      'tiledesk community edition',
      'tiledesk alternative',
      'tiledesk lizenz',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA A100',
    ],
    leadAnswerBlock: '**Tiledesk ist eine selbst hostbare Plattform für KI-Agenten und Live-Chat mit visuellem Flow-Builder, Übergabe an Menschen und Kanälen wie Web und WhatsApp.** **Selbsthosting allein macht daraus noch keine lokale KI: Die Compose-Datei zeigt standardmäßig auf OpenAI, eigene Modelle müssen Sie einrichten.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Tiledesk mit lokalen Modellen?',
        answer: 'Laut Compose-Anleitung des Projekts ja: Unter Einstellungen, Integrationen, Ollama tragen Sie die URL eines Ollama-Servers und Ihre Modelle ein. Die Compose-Datei enthält keinen Modellserver, Ollama betreiben Sie selbst.',
        bullets: [
          'Installation per Docker Compose oder Helm-Chart; ein Desktop-Installer fehlt.',
          'Die Compose-Datei definiert 15 Dienste, darunter MongoDB, RabbitMQ, Redis und Qdrant.',
          'Das Dashboard führt auch vLLM als Integration auf.',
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
        label: 'Vor der Installation von Tiledesk',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Tiledesk?',
        anchor: 'what-is-tiledesk',
      },
      {
        label: 'Bezug und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Lokale Modelle und Hardware',
        anchor: 'local-models',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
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
            text: 'Tiledesk ist eine Open-Source-Plattform für KI-Agenten und Live-Chat, die Sie per Docker selbst hosten können.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist ein Support-Chat mit Baukasten für Bots. Sie betreiben mehrere Dienste auf einem Server und legen dann fest, welches KI-Modell genutzt wird.',
          },
        ],
        items: [
          'Pflege: Commits am Dashboard am 24. Dezember 2026; Server-Paket 3.9.0 am 18. Dezember 2026 veröffentlicht.',
          'Lizenzen: MIT für Deployment-Dateien, Dashboard und Design Studio. Das Server-Paket auf npm nennt in package.json AGPL-3.0, liefert aber eine MIT-LICENSE-Datei mit; klären Sie, was gilt.',
          'Kosten: Selbsthosting des offenen Codes ohne Lizenzgebühr; Cloud-Tarif Pro 149 € pro Monat, bei jährlicher Zahlung 124 € pro Monat.',
          'Anbieter: Tiledesk S.r.l., Soleto (Lecce), Italien.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Tiledesk nicht installiert, betrieben oder gemessen. Die Angaben stammen aus den Dateien und Seiten des Projekts, gelesen am 25. Dezember 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Tiledesk',
        content: '**Behandeln Sie den Schnellstart als Testaufbau, nicht als etwas, das Sie unverändert ins Internet stellen.**',
        items: [
          'Beta und Standard-Login: Die [Compose-Anleitung](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) bezeichnet die Community-Konfiguration als Beta und nennt ein Standard-Adminkonto (admin@tiledesk.com, Passwort superadmin). Ändern Sie es, bevor andere den Server erreichen.',
          'Versionsabstand: Die [Compose-Datei](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml) fixiert das Server-Image 2.13.23-op1, während [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) Server 3.9.0 listet. Prüfen Sie die Image-Tags vor dem Einsatz.',
          'Cloud-Voreinstellungen: Die Datei setzt den OpenAI-Endpunkt, und die Anleitung beschreibt eigene Embeddings als optionalen Ersatz für die Standard-Embeddings von OpenAI. Stellen Sie beides um, wenn Inhalte auf Ihrem Server bleiben müssen.',
          'Tarifmarken: Der [Quellcode des Dashboards](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) kennzeichnet die Ollama- und vLLM-Integration als Pro. Ob das eine Eigeninstallation einschränkt, konnten wir nicht prüfen.',
          'Alternativen: [Chatwoot](/de/power-local-llm/chatwoot-review) als Support-Desk, [ChatterMate](/de/power-local-llm/chattermate-review) als KI-orientiertes Support-Widget.',
        ],
        note: 'Gelesen am 25. Dezember 2026; von PromptQuorum weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-tiledesk',
        title: 'Was ist Tiledesk?',
        content: [
          '**Tiledesk verbindet ein Live-Chat-Postfach mit einem Baukasten für KI-Agenten.** Die Website beschreibt visuelles Gesprächsdesign, eine Wissensdatenbank als Antwortquelle, Kanäle wie Web, WhatsApp, Sprache und E-Mail, MCP-Werkzeuge und die Übergabe an Menschen.',
          'Die Teile sind getrennte Projekte. Das [Design Studio](https://github.com/Tiledesk/design-studio), der Flow-Builder, läuft laut eigener Beschreibung nicht allein und braucht eine Tiledesk-Umgebung mit Anmeldung.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Selbst hosten aus GitHub mit Docker Compose oder Helm, oder die Cloud buchen; fürs Selbsthosting brauchen Sie ein Terminal.**',
        ],
        columns: [
          'Option',
          'So geht es',
        ],
        rows: [
          {
            Option: 'Selbst hosten',
            'So geht es': '[Compose-Anleitung](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) oder Helm-Chart im [Repository](https://github.com/Tiledesk/tiledesk)',
          },
          {
            Option: 'Cloud',
            'So geht es': '[Tarife](https://tiledesk.com/chatbot-features-pricing/): 14 Tage Test, dann Pro, Business oder Enterprise',
          },
          {
            Option: 'Website',
            'So geht es': '[tiledesk.com](https://tiledesk.com)',
          },
          {
            Option: 'Datenschutz',
            'So geht es': '[Datenschutzerklärung von Tiledesk](https://tiledesk.com/privacy-html/)',
          },
          {
            Option: 'Version',
            'So geht es': 'Server-Paket 3.9.0 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))',
          },
          {
            Option: 'Letztes Update',
            'So geht es': '24. Dezember 2026 (Commits am Dashboard)',
          },
        ],
        note: 'Die Tarifpreise rechnet Tiledesk in Euro ab; gelesen am 25. Dezember 2026. Docker-Images nur für Enterprise benötigen Zugangsdaten des Anbieters.',
      },
      localModels: {
        id: 'local-models',
        title: 'Lokale Modelle und Hardware',
        content: [
          '**Starten Sie den Stack, öffnen Sie das Dashboard auf Port 8081 und fügen Sie Ihren Ollama-Server unter Einstellungen, Integrationen hinzu.** Das Formular fragt Server-URL, optionalen API-Schlüssel und Ihre Modellliste ab.',
        ],
        items: [
          'Die [Hardware-Seite](https://developer.tiledesk.com/installation/hardware.md) der Entwicklerdokumentation empfiehlt mindestens zwei Server, einen für die Anwendung und einen für MongoDB.',
          'Für Tests nennt sie eine AWS t2.small oder vergleichbar, für den Produktivbetrieb eine c4.large.',
          'Um ein großes Modell wie LLaMA 3 selbst zu hosten, nennt sie eine GPU ab 40 GB Speicher und mindestens 128 GB RAM. Kleinere Modelle brauchen weniger; dafür nennt die Seite keine Zahlen.',
        ],
        note: 'Die Hardware-Seite ist eine Empfehlung des Anbieters, keine Messung von PromptQuorum.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Bei vollständigem Selbsthosting erhält Tiledesk laut [Datenschutzerklärung](https://tiledesk.com/privacy-html/) die dort gespeicherten Gesprächsdaten möglicherweise gar nicht und hat keinen Zugriff darauf.** Verantwortlich für diese Daten sind dann Sie.',
          'Für den Cloud-Dienst nennt dieselbe Erklärung OpenAI Ireland für KI-Funktionen, soweit OpenAI-basierte Funktionen genutzt werden, und weist darauf hin, dass gewählte Anbieter oder Integrationen Daten außerhalb des Europäischen Wirtschaftsraums bringen können. Kanäle wie WhatsApp beziehen immer deren Anbieter ein.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Antwortqualität und Tempo.** Wir haben keine Gespräche und keine Modelle ausgeführt.',
          '**Tarifgrenzen beim Selbsthosting.** Wie sich die Pro-Marken im Dashboard-Code auf eine Community-Installation auswirken, ist uns nicht bekannt.',
          '**Server-Quellcode auf GitHub.** Das npm-Paket verweist auf ein Repository Tiledesk/tiledesk-server, das am 25. Dezember 2026 eine "nicht gefunden"-Seite lieferte; das Paket selbst lässt sich von npm laden.',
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
            App: '[Chatwoot](/de/power-local-llm/chatwoot-review)',
            Plattformen: 'Selbst gehostet, Web',
            'Preis / Lizenz': 'Freemium / MIT-Kern',
            'Wichtigster Unterschied': 'Vor allem Support-Desk; KI-Agent kostenpflichtig',
          },
          {
            App: '[ChatterMate](/de/power-local-llm/chattermate-review)',
            Plattformen: 'Selbst gehostet, Web',
            'Preis / Lizenz': 'Freemium / Apache-2.0',
            'Wichtigster Unterschied': 'KI-Widget und Postfach mit lokalen Modellen',
          },
          {
            App: '[Typebot](/de/power-local-llm/typebot-review)',
            Plattformen: 'Selbst gehostet, Web',
            'Preis / Lizenz': 'Freemium / FSL',
            'Wichtigster Unterschied': 'Flow-basierte Chatbots und Formulare, source-available',
          },
          {
            App: '[Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Plattformen: 'Web',
            'Preis / Lizenz': 'Freemium / Apache 2.0',
            'Wichtigster Unterschied': 'Baukasten für LLM-Flows, kein Support-Postfach',
          },
        ],
        note: 'Prüfen Sie vor der Wahl die aktuellen Bedingungen jedes Projekts; keines wurde gegen Tiledesk getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Tiledesk wirklich Open Source?',
            a: 'Deployment-Repository, Dashboard und Design Studio stehen unter MIT. Beim Server prüfen Sie die zwei abweichenden Lizenzangaben im npm-Paket. Manche Docker-Images sind Enterprise-Kunden vorbehalten.',
          },
          {
            q: 'Kann ich Tiledesk unter eigener Marke an Kunden anbieten?',
            a: 'Tiledesk verkauft eine White-Label-Option. Wenn Sie stattdessen den offenen Code betreiben, lassen Sie Lizenz und Pflichten des Servers fachkundig prüfen; dies ist keine Rechtsberatung.',
          },
          {
            q: 'Brauche ich Kubernetes?',
            a: 'Nein. Zum Ausprobieren ist Docker Compose dokumentiert; für Kubernetes gibt es Helm-Charts, die laut Projekt nicht unverändert produktiv genutzt werden sollten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Tiledesk lohnt einen Blick, wenn Sie Übergabe an Menschen, mehrere Kanäle und einen visuellen Agenten-Baukasten in einem selbst gehosteten System wollen und jemanden haben, der einen Stack aus vielen Diensten betreibt und absichert. Nichts für Sie, wenn Sie eine einzelne App auf dem Laptop suchen oder eine rein lokale Lösung ohne Änderung an den Voreinstellungen brauchen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Tiledesk-Website](https://tiledesk.com), [Preise](https://tiledesk.com/chatbot-features-pricing/) und [Datenschutzerklärung](https://tiledesk.com/privacy-html/), gelesen am 25. Dezember 2026.',
          '[Deployment-Repository](https://github.com/Tiledesk/tiledesk), [Compose-Anleitung](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) und [Compose-Datei](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml).',
          '[Integrationsliste des Dashboards](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) und [README des Design Studio](https://github.com/Tiledesk/design-studio).',
          '[Server-Paket auf npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) und [Hardware-Seite](https://developer.tiledesk.com/installation/hardware.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Chatwoot im Überblick](/de/power-local-llm/chatwoot-review), ein selbst gehosteter Support-Desk.',
          '[ChatterMate im Überblick](/de/power-local-llm/chattermate-review), ein KI-Support-Widget mit lokalen Modellen.',
          '[Typebot im Überblick](/de/power-local-llm/typebot-review), ein Flow-basierter Chatbot-Baukasten.',
          '[Verzeichnis für lokale LLM-Software](/de/directory), der ganze Katalog lokaler KI-Werkzeuge.',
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
    title: 'Tiledesk autoalojado: Compose beta y acceso por defecto',
    seoTitle: 'Tiledesk autoalojado: Compose beta y acceso por defecto',
    intro: 'Tiledesk es una plataforma de código abierto para agentes de IA y chat en vivo de Tiledesk S.r.l., en Italia. Puedes usar la nube de la empresa o alojarla tú con Docker. Esta reseña se basa en la web, los repositorios y la documentación, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Tiledesk.',
    metaDescription: 'Tiledesk marca su Docker Compose comunitario como beta y documenta una contraseña de administrador por defecto. Ollama se añade como servidor externo.',
    twitterDescription: 'Reseña de Tiledesk: Compose en beta, acceso por defecto documentado y Ollama como servidor externo.',
    audience: 'Equipos que quieren un agente de atención al cliente en su propio servidor y necesitan saber qué hace la configuración por defecto antes de publicarla.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Tiledesk',
    targetKeywords: [
      'tiledesk reseña',
      'tiledesk autoalojado',
      'tiledesk docker compose',
      'tiledesk ollama',
      'tiledesk edición comunitaria',
      'alternativa a tiledesk',
      'licencia de tiledesk',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA A100',
    ],
    leadAnswerBlock: '**Tiledesk es una plataforma autoalojable de agentes de IA y chat en vivo con editor visual de flujos, derivación a personas y canales como web y WhatsApp.** **Alojarla tú no la convierte por sí sola en IA local: el archivo Compose apunta a OpenAI por defecto y tus propios modelos hay que configurarlos.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Tiledesk con modelos locales?',
        answer: 'Sí, según la guía Compose del proyecto: en Ajustes, Integraciones, Ollama introduces la URL de un servidor Ollama y tus modelos. El archivo Compose no incluye servidor de modelos, así que Ollama lo ejecutas tú.',
        bullets: [
          'Se instala con Docker Compose o un chart de Helm; no hay instalador de escritorio.',
          'El archivo Compose define 15 servicios, entre ellos MongoDB, RabbitMQ, Redis y Qdrant.',
          'El panel también ofrece vLLM como integración.',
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
        label: 'Antes de instalar Tiledesk',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Tiledesk?',
        anchor: 'what-is-tiledesk',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locales y hardware',
        anchor: 'local-models',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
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
            text: 'Tiledesk es una plataforma de código abierto de agentes de IA y chat en vivo que puedes alojar con Docker.',
          },
          {
            type: 'plain-terms',
            text: 'Es un chat de soporte con un constructor de bots. Ejecutas varios servicios en un servidor y después indicas qué modelo de IA usar.',
          },
        ],
        items: [
          'Mantenimiento: cambios en el panel el 24 de diciembre de 2026; paquete de servidor 3.9.0 publicado el 18 de diciembre de 2026.',
          'Licencias: MIT para los archivos de despliegue, el panel y Design Studio. El paquete de servidor en npm declara AGPL-3.0 en package.json pero incluye un archivo LICENSE MIT; confirma cuál rige.',
          'Coste: alojar el código abierto no tiene cuota de licencia; el plan en la nube Pro cuesta 149 € al mes, o 124 € al mes con pago anual.',
          'Empresa: Tiledesk S.r.l., Soleto (Lecce), Italia.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Tiledesk. Lo que sigue procede de los archivos y páginas del proyecto, leídos el 25 de diciembre de 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Tiledesk',
        content: '**Trata el inicio rápido como un entorno de prueba, no como algo para publicar en internet sin cambios.**',
        items: [
          'Beta y acceso por defecto: la [guía Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) califica la configuración comunitaria de beta e indica una cuenta de administrador por defecto (admin@tiledesk.com, contraseña superadmin). Cámbiala antes de que otros puedan llegar al servidor.',
          'Diferencia de versiones: el [archivo Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml) fija la imagen de servidor 2.13.23-op1, mientras [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) lista el servidor 3.9.0. Revisa las etiquetas antes de desplegar.',
          'Valores en la nube: el archivo configura el endpoint de OpenAI y la guía describe los embeddings propios como sustituto opcional de los de OpenAI por defecto. Cambia ambos si el contenido debe quedarse en tu servidor.',
          'Etiquetas de plan: el [código del panel](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) marca las integraciones de Ollama y vLLM como Pro. No pudimos comprobar si eso limita una instalación propia.',
          'Alternativas: [Chatwoot](/es/power-local-llm/chatwoot-review) si buscas ante todo una mesa de soporte, [ChatterMate](/es/power-local-llm/chattermate-review) si quieres un widget centrado en IA.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
      },
      overview: {
        id: 'what-is-tiledesk',
        title: '¿Qué es Tiledesk?',
        content: [
          '**Tiledesk une una bandeja de chat en vivo con un constructor de agentes de IA.** Su web describe el diseño visual de conversaciones, una base de conocimiento de la que responde el agente, canales como web, WhatsApp, voz y correo, herramientas MCP y el paso a una persona.',
          'Las partes son proyectos distintos. El [Design Studio](https://github.com/Tiledesk/design-studio), el editor de flujos, indica que no funciona por sí solo y necesita un entorno Tiledesk con sesión iniciada.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Alójalo desde GitHub con Docker Compose o Helm, o contrata la nube; para alojarlo necesitas una terminal.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Autoalojado',
            'Cómo obtenerlo': '[Guía Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) o chart de Helm en [el repositorio](https://github.com/Tiledesk/tiledesk)',
          },
          {
            'Opción': 'Nube',
            'Cómo obtenerlo': '[Planes](https://tiledesk.com/chatbot-features-pricing/): prueba de 14 días y luego Pro, Business o Enterprise',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[tiledesk.com](https://tiledesk.com)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[Política de privacidad de Tiledesk](https://tiledesk.com/privacy-html/)',
          },
          {
            'Opción': 'Versión',
            'Cómo obtenerlo': 'Paquete de servidor 3.9.0 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))',
          },
          {
            'Opción': 'Última actualización',
            'Cómo obtenerlo': '24 de diciembre de 2026 (cambios en el panel)',
          },
        ],
        note: 'Los precios de los planes los factura Tiledesk en euros y se leyeron el 25 de diciembre de 2026. Las imágenes Docker solo para Enterprise requieren credenciales de la empresa.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locales y hardware',
        content: [
          '**Arranca el conjunto, abre el panel en el puerto 8081 y añade tu servidor Ollama en Ajustes, Integraciones.** El formulario pide la URL del servidor, una clave API opcional y la lista de modelos.',
        ],
        items: [
          'La [página de hardware](https://developer.tiledesk.com/installation/hardware.md) de la documentación recomienda al menos dos servidores, uno para la aplicación y otro para MongoDB.',
          'Para pruebas cita una AWS t2.small o similar, y para producción una c4.large.',
          'Para alojar un modelo grande como LLaMA 3 indica una GPU con 40 GB de memoria o más y 128 GB de RAM o más. Los modelos pequeños necesitan menos; la página no da cifras.',
        ],
        note: 'La página de hardware es una orientación del fabricante, no una medición de PromptQuorum.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**En un despliegue totalmente propio, la [política de privacidad](https://tiledesk.com/privacy-html/) dice que Tiledesk puede no recibir ni tener acceso a los datos de conversación guardados allí.** La responsabilidad sobre esos datos es entonces tuya.',
          'Para el servicio en la nube, la misma política menciona a OpenAI Ireland para las funciones de IA cuando se usan funciones basadas en OpenAI, y avisa de que algunos proveedores o integraciones que elijas pueden llevar datos fuera del Espacio Económico Europeo. Canales como WhatsApp implican siempre a su propio proveedor.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de las respuestas.** No ejecutamos conversaciones ni modelos.',
          '**Límites de plan al autoalojar.** Desconocemos el efecto de las etiquetas Pro del código del panel en una instalación comunitaria.',
          '**Código del servidor en GitHub.** El paquete npm remite a un repositorio Tiledesk/tiledesk-server que el 25 de diciembre de 2026 devolvía una página de "no encontrado"; el paquete sí se puede descargar de npm.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Chatwoot](/es/power-local-llm/chatwoot-review)',
            Plataformas: 'Autoalojado, web',
            'Precio / licencia': 'Freemium / núcleo MIT',
            'Diferencia principal': 'Ante todo mesa de soporte; el agente de IA es de pago',
          },
          {
            App: '[ChatterMate](/es/power-local-llm/chattermate-review)',
            Plataformas: 'Autoalojado, web',
            'Precio / licencia': 'Freemium / Apache-2.0',
            'Diferencia principal': 'Widget y bandeja centrados en IA, con modelos locales',
          },
          {
            App: '[Typebot](/es/power-local-llm/typebot-review)',
            Plataformas: 'Autoalojado, web',
            'Precio / licencia': 'Freemium / FSL',
            'Diferencia principal': 'Chatbots y formularios por flujos, código disponible',
          },
          {
            App: '[Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Plataformas: 'Web',
            'Precio / licencia': 'Freemium / Apache 2.0',
            'Diferencia principal': 'Constructor de flujos LLM, sin bandeja de soporte',
          },
        ],
        note: 'Comprueba las condiciones actuales de cada proyecto antes de elegir; ninguno se probó frente a Tiledesk.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es Tiledesk realmente de código abierto?',
            a: 'El repositorio de despliegue, el panel y Design Studio usan licencia MIT. Para el servidor, revisa las dos indicaciones de licencia distintas del paquete npm. Algunas imágenes Docker se reservan a clientes Enterprise.',
          },
          {
            q: '¿Puedo ofrecer Tiledesk a mis clientes con mi marca?',
            a: 'Tiledesk vende una opción de marca blanca. Si prefieres el código abierto, consulta con un profesional la licencia del servidor y sus obligaciones; esto no es asesoramiento legal.',
          },
          {
            q: '¿Necesito Kubernetes?',
            a: 'No. Para probarlo está documentado Docker Compose; hay charts de Helm para Kubernetes que, según el proyecto, no deben usarse tal cual en producción.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Tiledesk merece una mirada si quieres derivación a personas, varios canales y un constructor visual de agentes en un solo sistema propio, y cuentas con alguien capaz de operar y proteger muchos servicios. Descártalo si buscas una sola app en un portátil o una solución solo local sin tocar los valores por defecto.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Tiledesk](https://tiledesk.com), [precios](https://tiledesk.com/chatbot-features-pricing/) y [política de privacidad](https://tiledesk.com/privacy-html/), leídos el 25 de diciembre de 2026.',
          '[Repositorio de despliegue](https://github.com/Tiledesk/tiledesk), [guía Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) y [archivo Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml).',
          '[Lista de integraciones del panel](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) y [README de Design Studio](https://github.com/Tiledesk/design-studio).',
          '[Paquete de servidor en npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) y [página de hardware](https://developer.tiledesk.com/installation/hardware.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Chatwoot](/es/power-local-llm/chatwoot-review), mesa de soporte autoalojada.',
          '[Reseña de ChatterMate](/es/power-local-llm/chattermate-review), widget de soporte con IA y modelos locales.',
          '[Reseña de Typebot](/es/power-local-llm/typebot-review), constructor de chatbots por flujos.',
          '[Directorio de software LLM local](/es/directory), el catálogo completo de herramientas de IA local.',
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
    title: 'Tiledesk auto-hébergé : Compose bêta, accès par défaut',
    seoTitle: 'Tiledesk auto-hébergé : Compose bêta, accès par défaut',
    intro: 'Tiledesk est une plateforme open source d\'agents IA et de chat en direct éditée par Tiledesk S.r.l., en Italie. Vous pouvez utiliser le cloud de l\'éditeur ou l\'héberger avec Docker. Cet avis s\'appuie sur le site, les dépôts et la documentation, lus le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Tiledesk.',
    metaDescription: 'Tiledesk qualifie son Docker Compose communautaire de bêta et documente un mot de passe admin par défaut. Ollama s\'ajoute comme serveur externe.',
    twitterDescription: 'Avis Tiledesk : Compose en bêta, accès par défaut documenté et Ollama comme serveur externe.',
    audience: 'Équipes qui veulent un agent de relation client sur leur propre serveur et doivent savoir ce que fait la configuration par défaut avant de l\'exposer.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Tiledesk',
    targetKeywords: [
      'tiledesk avis',
      'tiledesk auto-hébergé',
      'tiledesk docker compose',
      'tiledesk ollama',
      'tiledesk édition communautaire',
      'alternative à tiledesk',
      'licence tiledesk',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA A100',
    ],
    leadAnswerBlock: '**Tiledesk est une plateforme auto-hébergeable d\'agents IA et de chat en direct, avec éditeur visuel de flux, relais vers un humain et canaux comme le web et WhatsApp.** **L\'héberger ne suffit pas à en faire une IA locale : le fichier Compose vise OpenAI par défaut et vos propres modèles restent à configurer.**',
    quickAnswerTop: {
      fr: {
        question: 'Tiledesk fonctionne-t-il avec des modèles locaux ?',
        answer: 'Oui, selon le guide Compose du projet : dans Paramètres, Intégrations, Ollama, vous saisissez l\'URL d\'un serveur Ollama et vos modèles. Le fichier Compose ne contient pas de serveur de modèles, vous exécutez donc Ollama vous-même.',
        bullets: [
          'Installation par Docker Compose ou chart Helm ; pas d\'installateur de bureau.',
          'Le fichier Compose définit 15 services, dont MongoDB, RabbitMQ, Redis et Qdrant.',
          'Le tableau de bord propose aussi vLLM en intégration.',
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
        label: 'Avant d\'installer Tiledesk',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que Tiledesk ?',
        anchor: 'what-is-tiledesk',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Modèles locaux et matériel',
        anchor: 'local-models',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Ce que nous n\'avons pas pu vérifier',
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
            text: 'Tiledesk est une plateforme open source d\'agents IA et de chat en direct que vous pouvez héberger avec Docker.',
          },
          {
            type: 'plain-terms',
            text: 'C\'est un chat d\'assistance avec un atelier de création de bots. Vous lancez plusieurs services sur un serveur, puis vous indiquez le modèle d\'IA à utiliser.',
          },
        ],
        items: [
          'Maintenance : commits sur le tableau de bord le 24 décembre 2026 ; paquet serveur 3.9.0 publié le 18 décembre 2026.',
          'Licences : MIT pour les fichiers de déploiement, le tableau de bord et Design Studio. Le paquet serveur sur npm déclare AGPL-3.0 dans package.json mais contient un fichier LICENSE MIT ; faites confirmer laquelle s\'applique.',
          'Coût : auto-héberger le code ouvert sans frais de licence ; l\'offre cloud Pro coûte 149 € par mois, ou 124 € par mois en paiement annuel.',
          'Éditeur : Tiledesk S.r.l., Soleto (Lecce), Italie.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n\'a ni installé, ni exécuté, ni mesuré Tiledesk. Les informations viennent des fichiers et pages du projet, lus le 25 décembre 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer Tiledesk',
        content: '**Considérez le démarrage rapide comme un essai, pas comme une installation à exposer telle quelle sur internet.**',
        items: [
          'Bêta et accès par défaut : le [guide Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) qualifie la configuration communautaire de bêta et donne un compte administrateur par défaut (admin@tiledesk.com, mot de passe superadmin). Changez-le avant que d\'autres n\'atteignent le serveur.',
          'Écart de versions : le [fichier Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml) fige l\'image serveur 2.13.23-op1, alors que [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) affiche le serveur 3.9.0. Vérifiez les étiquettes avant de déployer.',
          'Réglages cloud : le fichier définit le point d\'accès OpenAI, et le guide présente les embeddings personnalisés comme un remplacement facultatif de ceux d\'OpenAI par défaut. Modifiez les deux si le contenu doit rester sur votre serveur.',
          'Mentions de forfait : le [code du tableau de bord](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) classe les intégrations Ollama et vLLM en Pro. Nous n\'avons pas pu vérifier si cela limite une installation personnelle.',
          'Alternatives : [Chatwoot](/fr/power-local-llm/chatwoot-review) pour un support d\'abord, [ChatterMate](/fr/power-local-llm/chattermate-review) pour un widget centré sur l\'IA.',
        ],
        note: 'Lu le 25 décembre 2026 ; ni installé ni testé par PromptQuorum.',
      },
      overview: {
        id: 'what-is-tiledesk',
        title: 'Qu\'est-ce que Tiledesk ?',
        content: [
          '**Tiledesk associe une boîte de chat en direct à un atelier d\'agents IA.** Son site décrit la conception visuelle des conversations, une base de connaissances d\'où l\'agent répond, des canaux comme le web, WhatsApp, la voix et l\'e-mail, des outils MCP et le relais vers un humain.',
          'Les composants sont des projets distincts. Le [Design Studio](https://github.com/Tiledesk/design-studio), l\'éditeur de flux, indique ne pas fonctionner seul et nécessiter un environnement Tiledesk avec connexion.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Auto-hébergement depuis GitHub avec Docker Compose ou Helm, ou abonnement cloud ; l\'auto-hébergement exige un terminal.**',
        ],
        columns: [
          'Option',
          'Comment l\'obtenir',
        ],
        rows: [
          {
            Option: 'Auto-hébergé',
            'Comment l\'obtenir': '[Guide Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) ou chart Helm du [dépôt](https://github.com/Tiledesk/tiledesk)',
          },
          {
            Option: 'Cloud',
            'Comment l\'obtenir': '[Offres](https://tiledesk.com/chatbot-features-pricing/) : essai de 14 jours puis Pro, Business ou Enterprise',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[tiledesk.com](https://tiledesk.com)',
          },
          {
            Option: 'Confidentialité',
            'Comment l\'obtenir': '[Politique de confidentialité de Tiledesk](https://tiledesk.com/privacy-html/)',
          },
          {
            Option: 'Version',
            'Comment l\'obtenir': 'Paquet serveur 3.9.0 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))',
          },
          {
            Option: 'Dernière mise à jour',
            'Comment l\'obtenir': '24 décembre 2026 (commits sur le tableau de bord)',
          },
        ],
        note: 'Les prix des offres sont facturés en euros par Tiledesk et ont été lus le 25 décembre 2026. Les images Docker réservées à Enterprise demandent des identifiants fournis par l\'éditeur.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modèles locaux et matériel',
        content: [
          '**Lancez la pile, ouvrez le tableau de bord sur le port 8081, puis ajoutez votre serveur Ollama dans Paramètres, Intégrations.** Le formulaire demande l\'URL du serveur, une clé API facultative et la liste des modèles.',
        ],
        items: [
          'La [page matériel](https://developer.tiledesk.com/installation/hardware.md) de la documentation recommande au moins deux serveurs, l\'un pour l\'application, l\'autre pour MongoDB.',
          'Pour les tests, elle cite une AWS t2.small ou équivalent, et pour la production une c4.large.',
          'Pour héberger un grand modèle comme LLaMA 3, elle indique un GPU d\'au moins 40 Go de mémoire et 128 Go de RAM ou plus. Les petits modèles demandent moins ; la page ne donne pas de chiffres.',
        ],
        note: 'La page matériel est une recommandation de l\'éditeur, non une mesure de PromptQuorum.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Pour un déploiement entièrement auto-hébergé, la [politique de confidentialité](https://tiledesk.com/privacy-html/) indique que Tiledesk peut ne pas recevoir les données de conversation qui y sont stockées ni y avoir accès.** Vous en êtes alors responsable.',
          'Pour le service cloud, la même politique cite OpenAI Ireland pour les fonctions d\'IA lorsque des fonctions reposant sur OpenAI sont utilisées, et signale que certains prestataires ou intégrations choisis peuvent transférer des données hors de l\'Espace économique européen. Des canaux comme WhatsApp font toujours intervenir leur propre prestataire.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Qualité et vitesse des réponses.** Nous n\'avons lancé ni conversation ni modèle.',
          '**Limites de forfait en auto-hébergement.** L\'effet des mentions Pro du code sur une installation communautaire nous est inconnu.',
          '**Code serveur sur GitHub.** Le paquet npm renvoie à un dépôt Tiledesk/tiledesk-server qui affichait une page "introuvable" le 25 décembre 2026 ; le paquet se télécharge bien depuis npm.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            App: '[Chatwoot](/fr/power-local-llm/chatwoot-review)',
            Plateformes: 'Auto-hébergé, web',
            'Prix / licence': 'Freemium / cœur MIT',
            'Différence principale': 'D\'abord un support ; l\'agent IA est payant',
          },
          {
            App: '[ChatterMate](/fr/power-local-llm/chattermate-review)',
            Plateformes: 'Auto-hébergé, web',
            'Prix / licence': 'Freemium / Apache-2.0',
            'Différence principale': 'Widget et boîte centrés IA, avec modèles locaux',
          },
          {
            App: '[Typebot](/fr/power-local-llm/typebot-review)',
            Plateformes: 'Auto-hébergé, web',
            'Prix / licence': 'Freemium / FSL',
            'Différence principale': 'Chatbots et formulaires par flux, source disponible',
          },
          {
            App: '[Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Plateformes: 'Web',
            'Prix / licence': 'Freemium / Apache 2.0',
            'Différence principale': 'Créateur de flux LLM, sans boîte de support',
          },
        ],
        note: 'Vérifiez les conditions actuelles de chaque projet ; aucun n\'a été testé face à Tiledesk.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Tiledesk est-il vraiment open source ?',
            a: 'Le dépôt de déploiement, le tableau de bord et Design Studio sont sous licence MIT. Pour le serveur, vérifiez les deux mentions de licence divergentes du paquet npm. Certaines images Docker sont réservées aux clients Enterprise.',
          },
          {
            q: 'Puis-je proposer Tiledesk à mes clients sous ma marque ?',
            a: 'Tiledesk vend une option en marque blanche. Si vous exploitez plutôt le code ouvert, faites vérifier la licence du serveur et ses obligations par un professionnel ; ceci n\'est pas un conseil juridique.',
          },
          {
            q: 'Faut-il Kubernetes ?',
            a: 'Non. Docker Compose est documenté pour l\'essayer ; des charts Helm existent pour Kubernetes et, selon le projet, ne doivent pas être utilisés tels quels en production.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Tiledesk mérite un examen si vous voulez le relais vers un humain, plusieurs canaux et un atelier visuel d\'agents dans un même système hébergé chez vous, avec quelqu\'un capable d\'exploiter et de sécuriser de nombreux services. Passez votre chemin si vous cherchez une seule application sur un portable ou une solution purement locale sans toucher aux réglages par défaut.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Tiledesk](https://tiledesk.com), [tarifs](https://tiledesk.com/chatbot-features-pricing/) et [politique de confidentialité](https://tiledesk.com/privacy-html/), lus le 25 décembre 2026.',
          '[Dépôt de déploiement](https://github.com/Tiledesk/tiledesk), [guide Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) et [fichier Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml).',
          '[Liste des intégrations du tableau de bord](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) et [README de Design Studio](https://github.com/Tiledesk/design-studio).',
          '[Paquet serveur sur npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) et [page matériel](https://developer.tiledesk.com/installation/hardware.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Chatwoot](/fr/power-local-llm/chatwoot-review), support client auto-hébergé.',
          '[Avis ChatterMate](/fr/power-local-llm/chattermate-review), widget d\'assistance IA avec modèles locaux.',
          '[Avis Typebot](/fr/power-local-llm/typebot-review), créateur de chatbots par flux.',
          '[Annuaire des logiciels LLM locaux](/fr/directory), le catalogue complet d\'outils d\'IA locale.',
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
    title: 'Tiledeskの自前運用：Composeはベータ、初期ログインに注意',
    seoTitle: 'Tiledesk自前運用：Composeはベータ、初期管理者パスワードに注意',
    intro: 'TiledeskはイタリアのTiledesk S.r.l.が提供する、AIエージェントとライブチャットのオープンソース基盤です。同社のクラウドを使うことも、Dockerで自分で運用することもできます。本記事は2026年12月25日に公式サイト、リポジトリ、ドキュメントを読んでまとめたもので、PromptQuorumは導入も動作確認もしていません。',
    metaDescription: 'TiledeskのコミュニティDocker Composeはベータ扱いで、初期の管理者パスワードが公開されています。Ollamaは後から外部サーバーとして接続します。',
    twitterDescription: 'Tiledesk解説：ベータのCompose、公開された初期ログイン、外部サーバーとして接続するOllama。',
    audience: '自社サーバーで顧客対応エージェントを動かしたく、公開前に初期設定の内容を知りたいチーム向け。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tiledesk レビュー',
    targetKeywords: [
      'tiledesk レビュー',
      'tiledesk セルフホスト',
      'tiledesk docker compose',
      'tiledesk ollama',
      'tiledesk コミュニティ版',
      'tiledesk 代替',
      'tiledesk ライセンス',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA A100',
    ],
    leadAnswerBlock: '**Tiledeskは、ビジュアルなフロービルダー、有人対応への引き継ぎ、WebやWhatsAppなどのチャネルを備えた、自前運用できるAIエージェント兼ライブチャット基盤です。** **自前で立てただけではローカルAIになりません。Composeファイルは初期状態でOpenAIを参照しており、自分のモデルは設定が必要です。**',
    quickAnswerTop: {
      ja: {
        question: 'Tiledeskはローカルモデルで動きますか？',
        answer: 'プロジェクトのCompose手順によれば可能です。設定のインテグレーションでOllamaを開き、OllamaサーバーのURLとモデル名を登録します。Composeファイルにモデルサーバーは含まれないため、Ollamaは自分で動かします。',
        bullets: [
          '導入はDocker ComposeかHelmチャートで、デスクトップ用インストーラーはありません。',
          'Composeファイルは15のサービスを定義し、MongoDB、RabbitMQ、Redis、Qdrantを含みます。',
          'ダッシュボードにはvLLM連携もあります。',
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
        label: 'Tiledeskを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Tiledeskとは',
        anchor: 'what-is-tiledesk',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ローカルモデルとハードウェア',
        anchor: 'local-models',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TiledeskはDockerで自前運用できる、AIエージェントとライブチャットのオープンソース基盤です。',
          },
          {
            type: 'plain-terms',
            text: 'ボット作成ツール付きのサポートチャットです。サーバーで複数のサービスを動かし、使うAIモデルを指定します。',
          },
        ],
        items: [
          '更新状況：ダッシュボードは2026年12月24日にコミット、サーバーパッケージ3.9.0は2026年12月18日に公開されました。',
          'ライセンス：配備用ファイル、ダッシュボード、Design StudioはMITです。npmのサーバーパッケージはpackage.jsonでAGPL-3.0と記載しつつMITのLICENSEファイルを同梱しているため、適用条件を確認してください。',
          '費用：公開コードの自前運用にライセンス料はありません。クラウドのProは月149ユーロ、年払いなら月124ユーロです。',
          '提供元：Tiledesk S.r.l.（イタリア、レッチェ県ソレート）。',
          '日本向けの補足：ダッシュボードの連携一覧にはWhatsApp、Messenger、Telegram、SMSなどがありますが、LINEは見当たりませんでした。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはTiledeskを導入、実行、計測していません。以下は2026年12月25日に読んだプロジェクトのファイルとページに基づきます。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Tiledeskを入れる前に',
        content: '**クイックスタートは試用環境と考え、そのままインターネットに公開しないでください。**',
        items: [
          'ベータと初期ログイン：[Compose手順](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md)はコミュニティ構成をベータとし、初期管理者アカウント（admin@tiledesk.com、パスワードsuperadmin）を記載しています。他人がアクセスできる前に変更してください。',
          'バージョン差：[Composeファイル](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml)はサーバーイメージを2.13.23-op1に固定していますが、[npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server)ではサーバー3.9.0が公開されています。導入前にタグを確認してください。',
          'クラウド向けの初期値：ファイルはOpenAIのエンドポイントを設定し、手順では独自の埋め込みはOpenAI標準の代わりに任意で設定するものとされています。内容を自社サーバー内に留めるなら両方を変更します。',
          'プラン表示：[ダッシュボードのコード](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts)はOllamaとvLLMの連携をProとしています。自前環境で制限されるかは確認できていません。',
          '代替候補：サポート窓口が主目的なら[Chatwoot](/ja/power-local-llm/chatwoot-review)、AI中心の窓口なら[ChatterMate](/ja/power-local-llm/chattermate-review)。',
        ],
        note: '2026年12月25日時点の情報です。PromptQuorumは導入も検証もしていません。',
      },
      overview: {
        id: 'what-is-tiledesk',
        title: 'Tiledeskとは',
        content: [
          '**Tiledeskは、ライブチャットの受信箱とAIエージェント作成ツールを組み合わせたものです。** 公式サイトでは、会話の視覚的な設計、回答の根拠となるナレッジベース、Web、WhatsApp、音声、メールなどのチャネル、MCPツール、有人への引き継ぎが説明されています。',
          '各部品は別々のプロジェクトです。フロービルダーの[Design Studio](https://github.com/Tiledesk/design-studio)は単体では動かず、ログイン済みのTiledesk環境が必要だと明記されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**GitHubからDocker ComposeかHelmで自前運用するか、クラウドに申し込みます。自前運用にはターミナル操作が必要です。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': '自前運用',
            '入手先': '[Compose手順](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md)または[リポジトリ](https://github.com/Tiledesk/tiledesk)のHelmチャート',
          },
          {
            '方法': 'クラウド',
            '入手先': '[料金プラン](https://tiledesk.com/chatbot-features-pricing/)：14日間の試用後、Pro、Business、Enterprise',
          },
          {
            '方法': '公式サイト',
            '入手先': '[tiledesk.com](https://tiledesk.com)',
          },
          {
            '方法': 'プライバシー',
            '入手先': '[Tiledeskのプライバシーポリシー](https://tiledesk.com/privacy-html/)',
          },
          {
            '方法': 'バージョン',
            '入手先': 'サーバーパッケージ3.9.0（[npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server)）',
          },
          {
            '方法': '最終更新',
            '入手先': '2026年12月24日（ダッシュボードのコミット）',
          },
        ],
        note: 'プラン料金はTiledeskがユーロ建てで請求し、2026年12月25日に確認しました。Enterprise専用のDockerイメージには同社の認証情報が必要です。',
      },
      localModels: {
        id: 'local-models',
        title: 'ローカルモデルとハードウェア',
        content: [
          '**スタックを起動してポート8081のダッシュボードを開き、設定のインテグレーションからOllamaサーバーを追加します。** 入力項目はサーバーURL、任意のAPIキー、モデル一覧です。',
        ],
        items: [
          '開発者向け文書の[ハードウェアページ](https://developer.tiledesk.com/installation/hardware.md)は、アプリ用とMongoDB用の最低2台のサーバーを勧めています。',
          '試験にはAWSのt2.small相当、本番にはc4.largeを挙げています。',
          'LLaMA 3のような大きなモデルを自分で動かす場合は、40GB以上のGPUメモリと128GB以上のRAMとしています。小さいモデルはより少なくて済みますが、数値の記載はありません。',
        ],
        note: 'このページは提供元の目安で、PromptQuorumの測定値ではありません。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**完全な自前運用の場合、[プライバシーポリシー](https://tiledesk.com/privacy-html/)は、そこに保存された会話データをTiledeskが受け取らない、またはアクセスできない場合があると述べています。** そのデータの責任は運用者にあります。',
          'クラウドでは、同じポリシーがOpenAIベースの機能を使う場合のAI処理先としてOpenAI Irelandを挙げ、選んだ事業者や連携によりデータが欧州経済領域の外に移ることがあるとしています。WhatsAppなどのチャネルは常にその事業者を経由します。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**回答の品質と速度。** 会話もモデルも実行していません。',
          '**自前運用でのプラン制限。** コード上のPro表示がコミュニティ版にどう影響するかは不明です。',
          '**サーバーのGitHubソース。** npmパッケージが示すTiledesk/tiledesk-serverは、2026年12月25日には「見つかりません」のページでした。パッケージ自体はnpmから取得できます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Chatwoot](/ja/power-local-llm/chatwoot-review)',
            '対応環境': '自前運用、Web',
            '価格／ライセンス': 'フリーミアム／MITコア',
            '主な違い': 'サポート窓口中心でAIエージェントは有料',
          },
          {
            'アプリ': '[ChatterMate](/ja/power-local-llm/chattermate-review)',
            '対応環境': '自前運用、Web',
            '価格／ライセンス': 'フリーミアム／Apache-2.0',
            '主な違い': 'AI中心の窓口でローカルモデル対応',
          },
          {
            'アプリ': '[Typebot](/ja/power-local-llm/typebot-review)',
            '対応環境': '自前運用、Web',
            '価格／ライセンス': 'フリーミアム／FSL',
            '主な違い': 'フロー型のチャットボットとフォーム',
          },
          {
            'アプリ': '[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            '対応環境': 'Web',
            '価格／ライセンス': 'フリーミアム／Apache 2.0',
            '主な違い': 'LLMフロー作成向けで受信箱はなし',
          },
        ],
        note: '選ぶ前に各プロジェクトの最新条件を確認してください。いずれもTiledeskと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Tiledeskは本当にオープンソースですか？',
            a: '配備用リポジトリ、ダッシュボード、Design StudioはMITです。サーバーはnpmパッケージ内の2つの異なるライセンス表記を確認してください。一部のDockerイメージはEnterprise顧客向けです。',
          },
          {
            q: '自社ブランドで顧客に提供できますか？',
            a: 'Tiledeskはホワイトラベルを販売しています。公開コードを使う場合は、サーバーのライセンスと義務を専門家に確認してください。本記事は法的助言ではありません。',
          },
          {
            q: 'Kubernetesは必須ですか？',
            a: 'いいえ。試すにはDocker Composeの手順があります。Kubernetes向けのHelmチャートは、そのまま本番で使わないようプロジェクトが注意しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: '有人対応への引き継ぎ、複数チャネル、視覚的なエージェント作成を1つの自前システムで使いたく、多数のサービスを運用して守れる担当者がいるなら検討する価値があります。ノートPCの単体アプリを探している場合や、初期設定を変えずにローカル完結させたい場合には向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Tiledesk公式サイト](https://tiledesk.com)、[料金](https://tiledesk.com/chatbot-features-pricing/)、[プライバシーポリシー](https://tiledesk.com/privacy-html/)（2026年12月25日確認）。',
          '[配備用リポジトリ](https://github.com/Tiledesk/tiledesk)、[Compose手順](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md)、[Composeファイル](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml)。',
          '[ダッシュボードの連携一覧](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts)と[Design StudioのREADME](https://github.com/Tiledesk/design-studio)。',
          '[npmのサーバーパッケージ](https://www.npmjs.com/package/@tiledesk/tiledesk-server)と[ハードウェアページ](https://developer.tiledesk.com/installation/hardware.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Chatwootレビュー](/ja/power-local-llm/chatwoot-review)：自前運用のサポート窓口。',
          '[ChatterMateレビュー](/ja/power-local-llm/chattermate-review)：ローカルモデル対応のAIサポート窓口。',
          '[Typebotレビュー](/ja/power-local-llm/typebot-review)：フロー型チャットボット作成。',
          '[ローカルLLMソフト一覧](/ja/directory)：ローカルAIツールの総合カタログ。',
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
    title: 'Tiledesk self-hosted: Compose beta e login padrão',
    seoTitle: 'Tiledesk self-hosted: Compose beta e login padrão admin',
    intro: 'O Tiledesk é uma plataforma open source de agentes de IA e chat ao vivo da Tiledesk S.r.l., da Itália. Você pode usar a nuvem da empresa ou hospedar com Docker. Esta análise se baseia no site, nos repositórios e na documentação, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Tiledesk.',
    metaDescription: 'O Tiledesk chama de beta o Docker Compose comunitário e documenta uma senha padrão de administrador. O Ollama entra depois, como servidor externo.',
    twitterDescription: 'Análise do Tiledesk: Compose em beta, login padrão documentado e Ollama como servidor externo.',
    audience: 'Equipes que querem um agente de atendimento no próprio servidor e precisam saber o que a configuração padrão faz antes de expô-la.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Tiledesk',
    targetKeywords: [
      'tiledesk análise',
      'tiledesk self-hosted',
      'tiledesk docker compose',
      'tiledesk ollama',
      'tiledesk edição comunidade',
      'alternativa ao tiledesk',
      'licença do tiledesk',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA A100',
    ],
    leadAnswerBlock: '**O Tiledesk é uma plataforma de agentes de IA e chat ao vivo que você pode hospedar, com editor visual de fluxos, transferência para humanos e canais como web e WhatsApp.** **Hospedar não basta para virar IA local: o arquivo Compose aponta para a OpenAI por padrão e seus modelos precisam ser configurados.**',
    quickAnswerTop: {
      pt: {
        question: 'O Tiledesk funciona com modelos locais?',
        answer: 'Sim, segundo o guia Compose do projeto: em Configurações, Integrações, Ollama, você informa a URL de um servidor Ollama e os modelos. O arquivo Compose não traz servidor de modelos, então o Ollama roda por sua conta.',
        bullets: [
          'A instalação é via Docker Compose ou chart Helm; não há instalador de desktop.',
          'O arquivo Compose define 15 serviços, entre eles MongoDB, RabbitMQ, Redis e Qdrant.',
          'O painel também oferece vLLM como integração.',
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
        label: 'Antes de instalar o Tiledesk',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Tiledesk?',
        anchor: 'what-is-tiledesk',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locais e hardware',
        anchor: 'local-models',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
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
            text: 'O Tiledesk é uma plataforma open source de agentes de IA e chat ao vivo que você pode hospedar com Docker.',
          },
          {
            type: 'plain-terms',
            text: 'É um chat de suporte com um construtor de bots. Você sobe vários serviços em um servidor e depois indica qual modelo de IA usar.',
          },
        ],
        items: [
          'Manutenção: commits no painel em 24 de dezembro de 2026; pacote de servidor 3.9.0 publicado em 18 de dezembro de 2026.',
          'Licenças: MIT para arquivos de implantação, painel e Design Studio. O pacote de servidor no npm declara AGPL-3.0 no package.json, mas traz um arquivo LICENSE MIT; confirme qual vale.',
          'Custo: hospedar o código aberto não tem taxa de licença; o plano em nuvem Pro custa 149 € por mês, ou 124 € por mês no pagamento anual.',
          'Empresa: Tiledesk S.r.l., Soleto (Lecce), Itália.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou, executou nem mediu o Tiledesk. As informações vêm de arquivos e páginas do projeto, lidos em 25 de dezembro de 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Tiledesk',
        content: '**Trate o início rápido como ambiente de teste, não como algo para expor na internet sem mudanças.**',
        items: [
          'Beta e login padrão: o [guia Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) classifica a configuração comunitária como beta e informa uma conta de administrador padrão (admin@tiledesk.com, senha superadmin). Troque antes que outras pessoas alcancem o servidor.',
          'Diferença de versões: o [arquivo Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml) fixa a imagem do servidor em 2.13.23-op1, enquanto o [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) lista o servidor 3.9.0. Confira as tags antes de implantar.',
          'Padrões em nuvem: o arquivo define o endpoint da OpenAI, e o guia trata embeddings próprios como substituto opcional dos padrões da OpenAI. Ajuste os dois se o conteúdo precisa ficar no seu servidor.',
          'Marcação de plano: o [código do painel](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) marca as integrações Ollama e vLLM como Pro. Não conseguimos checar se isso limita uma instalação própria.',
          'Alternativas: [Chatwoot](/pt/power-local-llm/chatwoot-review) se o foco é o help desk, [ChatterMate](/pt/power-local-llm/chattermate-review) se quer um widget voltado para IA.',
        ],
        note: 'Lido em 25 de dezembro de 2026; não instalado nem testado pelo PromptQuorum.',
      },
      overview: {
        id: 'what-is-tiledesk',
        title: 'O que é o Tiledesk?',
        content: [
          '**O Tiledesk junta uma caixa de chat ao vivo a um construtor de agentes de IA.** O site descreve o desenho visual de conversas, uma base de conhecimento de onde o agente responde, canais como web, WhatsApp, voz e e-mail, ferramentas MCP e a passagem para um humano.',
          'As partes são projetos separados. O [Design Studio](https://github.com/Tiledesk/design-studio), o editor de fluxos, informa que não roda sozinho e precisa de um ambiente Tiledesk com login.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Hospede a partir do GitHub com Docker Compose ou Helm, ou assine a nuvem; para hospedar é preciso usar o terminal.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Self-hosted',
            'Como obter': '[Guia Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) ou chart Helm no [repositório](https://github.com/Tiledesk/tiledesk)',
          },
          {
            'Opção': 'Nuvem',
            'Como obter': '[Planos](https://tiledesk.com/chatbot-features-pricing/): teste de 14 dias e depois Pro, Business ou Enterprise',
          },
          {
            'Opção': 'Site',
            'Como obter': '[tiledesk.com](https://tiledesk.com)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Política de privacidade do Tiledesk](https://tiledesk.com/privacy-html/)',
          },
          {
            'Opção': 'Versão',
            'Como obter': 'Pacote de servidor 3.9.0 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))',
          },
          {
            'Opção': 'Última atualização',
            'Como obter': '24 de dezembro de 2026 (commits no painel)',
          },
        ],
        note: 'Os planos são cobrados pela Tiledesk em euros; valores lidos em 25 de dezembro de 2026. As imagens Docker exclusivas do Enterprise exigem credenciais da empresa.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locais e hardware',
        content: [
          '**Suba o conjunto, abra o painel na porta 8081 e adicione seu servidor Ollama em Configurações, Integrações.** O formulário pede a URL do servidor, uma chave de API opcional e a lista de modelos.',
        ],
        items: [
          'A [página de hardware](https://developer.tiledesk.com/installation/hardware.md) da documentação recomenda pelo menos dois servidores, um para a aplicação e outro para o MongoDB.',
          'Para testes cita uma AWS t2.small ou similar, e para produção uma c4.large.',
          'Para hospedar um modelo grande como o LLaMA 3, indica GPU com 40 GB de memória ou mais e 128 GB de RAM ou mais. Modelos menores pedem menos; a página não traz números.',
        ],
        note: 'A página de hardware é uma orientação do fornecedor, não uma medição do PromptQuorum.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Em uma implantação totalmente própria, a [política de privacidade](https://tiledesk.com/privacy-html/) diz que a Tiledesk pode não receber nem ter acesso aos dados de conversa armazenados ali.** A responsabilidade por esses dados é sua.',
          'No serviço em nuvem, a mesma política cita a OpenAI Ireland para as funções de IA quando recursos baseados na OpenAI são usados, e avisa que alguns provedores ou integrações escolhidos podem levar dados para fora do Espaço Econômico Europeu. Canais como o WhatsApp sempre envolvem o próprio provedor.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade das respostas.** Não rodamos conversas nem modelos.',
          '**Limites de plano ao hospedar.** Não sabemos o efeito das marcações Pro do código em uma instalação comunitária.',
          '**Código do servidor no GitHub.** O pacote npm aponta para um repositório Tiledesk/tiledesk-server que em 25 de dezembro de 2026 retornava "não encontrado"; o pacote em si pode ser baixado do npm.',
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
            App: '[Chatwoot](/pt/power-local-llm/chatwoot-review)',
            Plataformas: 'Self-hosted, web',
            'Preço / licença': 'Freemium / núcleo MIT',
            'Principal diferença': 'Antes de tudo help desk; o agente de IA é pago',
          },
          {
            App: '[ChatterMate](/pt/power-local-llm/chattermate-review)',
            Plataformas: 'Self-hosted, web',
            'Preço / licença': 'Freemium / Apache-2.0',
            'Principal diferença': 'Widget e caixa focados em IA, com modelos locais',
          },
          {
            App: '[Typebot](/pt/power-local-llm/typebot-review)',
            Plataformas: 'Self-hosted, web',
            'Preço / licença': 'Freemium / FSL',
            'Principal diferença': 'Chatbots e formulários em fluxos, código disponível',
          },
          {
            App: '[Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Plataformas: 'Web',
            'Preço / licença': 'Freemium / Apache 2.0',
            'Principal diferença': 'Construtor de fluxos LLM, sem caixa de suporte',
          },
        ],
        note: 'Confira as condições atuais de cada projeto antes de escolher; nenhum foi testado contra o Tiledesk.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Tiledesk é mesmo open source?',
            a: 'O repositório de implantação, o painel e o Design Studio usam licença MIT. Para o servidor, confira as duas indicações de licença diferentes no pacote npm. Algumas imagens Docker são reservadas a clientes Enterprise.',
          },
          {
            q: 'Posso oferecer o Tiledesk a clientes com minha marca?',
            a: 'A Tiledesk vende uma opção white label. Se usar o código aberto, peça a um profissional que avalie a licença do servidor e suas obrigações; isto não é aconselhamento jurídico.',
          },
          {
            q: 'Preciso de Kubernetes?',
            a: 'Não. Para experimentar há o Docker Compose documentado; existem charts Helm para Kubernetes que, segundo o projeto, não devem ser usados como estão em produção.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'Vale olhar o Tiledesk se você quer transferência para humanos, vários canais e um construtor visual de agentes em um único sistema próprio, com alguém capaz de operar e proteger muitos serviços. Não é para você se procura um único app no notebook ou uma solução só local sem mexer nos padrões.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Tiledesk](https://tiledesk.com), [preços](https://tiledesk.com/chatbot-features-pricing/) e [política de privacidade](https://tiledesk.com/privacy-html/), lidos em 25 de dezembro de 2026.',
          '[Repositório de implantação](https://github.com/Tiledesk/tiledesk), [guia Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) e [arquivo Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml).',
          '[Lista de integrações do painel](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) e [README do Design Studio](https://github.com/Tiledesk/design-studio).',
          '[Pacote de servidor no npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) e [página de hardware](https://developer.tiledesk.com/installation/hardware.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Chatwoot](/pt/power-local-llm/chatwoot-review), help desk self-hosted.',
          '[Análise do ChatterMate](/pt/power-local-llm/chattermate-review), widget de suporte com IA e modelos locais.',
          '[Análise do Typebot](/pt/power-local-llm/typebot-review), construtor de chatbots em fluxos.',
          '[Diretório de software para LLM local](/pt/directory), o catálogo completo de ferramentas de IA local.',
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
    title: 'Tiledesk ذاتي الاستضافة: Compose تجريبي وحساب افتراضي',
    seoTitle: 'Tiledesk ذاتي الاستضافة: Compose تجريبي وحساب افتراضي',
    intro: 'Tiledesk منصة مفتوحة المصدر لوكلاء الذكاء الاصطناعي والدردشة المباشرة من شركة Tiledesk S.r.l. الإيطالية. يمكنك استخدام سحابة الشركة أو تشغيلها بنفسك عبر Docker. تستند هذه المراجعة إلى الموقع والمستودعات والوثائق التي قُرئت في 25 ديسمبر 2026، ولم يقم PromptQuorum بتثبيت Tiledesk أو اختباره.',
    metaDescription: 'يصف Tiledesk إعداد Docker Compose المجتمعي بأنه تجريبي ويوثّق كلمة مرور افتراضية للمدير. ويُضاف Ollama لاحقًا بصفته خادمًا خارجيًا تشغّله أنت.',
    twitterDescription: 'مراجعة Tiledesk: إعداد Compose تجريبي، وحساب دخول افتراضي موثّق، وOllama خادمًا خارجيًا.',
    audience: 'فرق تريد وكيلًا لدعم العملاء على خادمها الخاص وتحتاج إلى معرفة ما يفعله الإعداد الافتراضي قبل إتاحته.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Tiledesk',
    targetKeywords: [
      'مراجعة Tiledesk',
      'Tiledesk استضافة ذاتية',
      'Tiledesk docker compose',
      'Tiledesk ollama',
      'Tiledesk النسخة المجتمعية',
      'بديل Tiledesk',
      'ترخيص Tiledesk',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA A100',
    ],
    leadAnswerBlock: '**Tiledesk منصة قابلة للاستضافة الذاتية لوكلاء الذكاء الاصطناعي والدردشة المباشرة، مع محرر مرئي للتدفقات وتحويل إلى موظف بشري وقنوات مثل الويب وWhatsApp.** **الاستضافة الذاتية وحدها لا تجعله ذكاءً اصطناعيًا محليًا: ملف Compose يشير إلى OpenAI افتراضيًا، ونماذجك الخاصة تحتاج إلى إعداد.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Tiledesk مع نماذج محلية؟',
        answer: 'نعم، وفق دليل Compose الخاص بالمشروع: من الإعدادات ثم التكاملات ثم Ollama تُدخل عنوان خادم Ollama وقائمة نماذجك. لا يتضمن ملف Compose خادم نماذج، لذا تشغّل Ollama بنفسك.',
        bullets: [
          'التثبيت عبر Docker Compose أو Helm، ولا يوجد مثبّت لسطح المكتب.',
          'يعرّف ملف Compose ‏15 خدمة، منها MongoDB وRabbitMQ وRedis وQdrant.',
          'تعرض لوحة التحكم تكامل vLLM أيضًا.',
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
        label: 'قبل تثبيت Tiledesk',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Tiledesk؟',
        anchor: 'what-is-tiledesk',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'النماذج المحلية والعتاد',
        anchor: 'local-models',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'Tiledesk منصة مفتوحة المصدر لوكلاء الذكاء الاصطناعي والدردشة المباشرة يمكنك استضافتها عبر Docker.',
          },
          {
            type: 'plain-terms',
            text: 'هي دردشة دعم مع أداة لبناء الروبوتات. تشغّل عدة خدمات على خادم ثم تحدد نموذج الذكاء الاصطناعي المستخدم.',
          },
        ],
        items: [
          'الصيانة: تعديلات على لوحة التحكم في 24 ديسمبر 2026، ونُشرت حزمة الخادم 3.9.0 في 18 ديسمبر 2026.',
          'التراخيص: MIT لملفات النشر ولوحة التحكم وDesign Studio. أما حزمة الخادم على npm فتعلن AGPL-3.0 في package.json وتتضمن ملف LICENSE بترخيص MIT، فتأكد أيهما يسري.',
          'التكلفة: لا رسوم ترخيص لاستضافة الشيفرة المفتوحة، وخطة Pro السحابية بسعر 149 يورو شهريًا، أو 124 يورو شهريًا عند الدفع سنويًا.',
          'الشركة: Tiledesk S.r.l. في سوليتو (ليتشي)، إيطاليا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يقم PromptQuorum بتثبيت Tiledesk أو تشغيله أو قياسه. المعلومات التالية من ملفات المشروع وصفحاته التي قُرئت في 25 ديسمبر 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Tiledesk',
        content: '**تعامل مع البدء السريع على أنه بيئة تجربة، لا شيئًا تنشره على الإنترنت كما هو.**',
        items: [
          'تجريبي وحساب افتراضي: يصف [دليل Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) الإعداد المجتمعي بأنه تجريبي ويذكر حساب مدير افتراضيًا (admin@tiledesk.com وكلمة المرور superadmin). غيّره قبل أن يصل إلى الخادم أحد غيرك.',
          'فارق الإصدارات: يثبّت [ملف Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml) صورة الخادم 2.13.23-op1، بينما يعرض [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) الخادم 3.9.0. تحقق من وسوم الصور قبل النشر.',
          'إعدادات سحابية افتراضية: يضبط الملف نقطة OpenAI، ويعرض الدليل التضمينات المخصصة بديلًا اختياريًا لتضمينات OpenAI الافتراضية. غيّر الاثنين إن كان يجب أن يبقى المحتوى على خادمك.',
          'وسوم الخطط: تضع [شيفرة لوحة التحكم](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) تكاملي Ollama وvLLM ضمن خطة Pro. ولم نتمكن من التحقق من أثر ذلك على التثبيت الذاتي.',
          'بدائل: [Chatwoot](/ar/power-local-llm/chatwoot-review) إن كان الأساس مكتب دعم، و[ChatterMate](/ar/power-local-llm/chattermate-review) إن أردت أداة دعم تقوم على الذكاء الاصطناعي.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026، ولم يثبّته PromptQuorum أو يختبره.',
      },
      overview: {
        id: 'what-is-tiledesk',
        title: 'ما هو Tiledesk؟',
        content: [
          '**يجمع Tiledesk بين صندوق دردشة مباشرة وأداة لبناء وكلاء الذكاء الاصطناعي.** يصف موقعه تصميم المحادثات مرئيًا، وقاعدة معرفة يجيب منها الوكيل، وقنوات منها الويب وWhatsApp والصوت والبريد، وأدوات MCP، والتحويل إلى موظف.',
          'المكوّنات مشاريع منفصلة. ويذكر [Design Studio](https://github.com/Tiledesk/design-studio)، محرر التدفقات، أنه لا يعمل وحده ويحتاج إلى بيئة Tiledesk مع تسجيل دخول.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**استضفه من GitHub عبر Docker Compose أو Helm، أو اشترك في السحابة. تتطلب الاستضافة الذاتية استخدام الطرفية.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'استضافة ذاتية',
            'طريقة الحصول': '[دليل Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) أو مخطط Helm في [المستودع](https://github.com/Tiledesk/tiledesk)',
          },
          {
            'الخيار': 'السحابة',
            'طريقة الحصول': '[الخطط](https://tiledesk.com/chatbot-features-pricing/): تجربة 14 يومًا ثم Pro أو Business أو Enterprise',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[tiledesk.com](https://tiledesk.com)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[سياسة خصوصية Tiledesk](https://tiledesk.com/privacy-html/)',
          },
          {
            'الخيار': 'الإصدار',
            'طريقة الحصول': 'حزمة الخادم 3.9.0 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))',
          },
          {
            'الخيار': 'آخر تحديث',
            'طريقة الحصول': '24 ديسمبر 2026 (تعديلات لوحة التحكم)',
          },
        ],
        note: 'تفوتر Tiledesk أسعار الخطط باليورو، وقُرئت في 25 ديسمبر 2026. وتتطلب صور Docker المخصصة لعملاء Enterprise بيانات دخول من الشركة.',
      },
      localModels: {
        id: 'local-models',
        title: 'النماذج المحلية والعتاد',
        content: [
          '**شغّل الحزمة وافتح لوحة التحكم على المنفذ 8081 ثم أضف خادم Ollama من الإعدادات ثم التكاملات.** يطلب النموذج عنوان الخادم ومفتاح API اختياريًا وقائمة النماذج.',
        ],
        items: [
          'توصي [صفحة العتاد](https://developer.tiledesk.com/installation/hardware.md) في وثائق المطورين بخادمين على الأقل، أحدهما للتطبيق والآخر لقاعدة MongoDB.',
          'وتذكر للاختبار خادم AWS من نوع t2.small أو ما يعادله، وللإنتاج c4.large.',
          'ولاستضافة نموذج كبير مثل LLaMA 3 تذكر بطاقة رسومية بذاكرة 40 GB أو أكثر وذاكرة RAM لا تقل عن 128 GB. النماذج الأصغر تحتاج أقل، ولا تذكر الصفحة أرقامًا لها.',
        ],
        note: 'صفحة العتاد إرشادات من الشركة وليست قياسًا من PromptQuorum.',
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**تقول [سياسة الخصوصية](https://tiledesk.com/privacy-html/) إنه في النشر الذاتي الكامل قد لا تستلم Tiledesk بيانات المحادثات المخزنة هناك ولا يمكنها الوصول إليها.** وتصبح المسؤولية عنها عليك.',
          'وفي الخدمة السحابية تذكر السياسة نفسها OpenAI Ireland لوظائف الذكاء الاصطناعي عند استخدام الميزات المعتمدة على OpenAI، وتنبّه إلى أن بعض المزوّدين أو التكاملات التي تختارها قد تنقل البيانات خارج المنطقة الاقتصادية الأوروبية. وقنوات مثل WhatsApp تمر دائمًا بمزوّدها.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الإجابات وسرعتها.** لم نشغّل أي محادثة أو نموذج.',
          '**حدود الخطط في الاستضافة الذاتية.** لا نعرف أثر وسوم Pro في شيفرة اللوحة على التثبيت المجتمعي.',
          '**شيفرة الخادم على GitHub.** تشير حزمة npm إلى مستودع Tiledesk/tiledesk-server الذي أعاد صفحة "غير موجود" في 25 ديسمبر 2026، أما الحزمة نفسها فيمكن تنزيلها من npm.',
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
            'التطبيق': '[Chatwoot](/ar/power-local-llm/chatwoot-review)',
            'المنصات': 'ذاتي الاستضافة، ويب',
            'السعر / الترخيص': 'مجاني جزئيًا / نواة MIT',
            'الفرق الأساسي': 'مكتب دعم أولًا، ووكيل الذكاء مدفوع',
          },
          {
            'التطبيق': '[ChatterMate](/ar/power-local-llm/chattermate-review)',
            'المنصات': 'ذاتي الاستضافة، ويب',
            'السعر / الترخيص': 'مجاني جزئيًا / Apache-2.0',
            'الفرق الأساسي': 'دعم قائم على الذكاء مع نماذج محلية',
          },
          {
            'التطبيق': '[Typebot](/ar/power-local-llm/typebot-review)',
            'المنصات': 'ذاتي الاستضافة، ويب',
            'السعر / الترخيص': 'مجاني جزئيًا / FSL',
            'الفرق الأساسي': 'روبوتات ونماذج بالتدفقات، مصدر متاح',
          },
          {
            'التطبيق': '[Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            'المنصات': 'ويب',
            'السعر / الترخيص': 'مجاني جزئيًا / Apache 2.0',
            'الفرق الأساسي': 'بناء تدفقات LLM دون صندوق دعم',
          },
        ],
        note: 'تحقق من الشروط الحالية لكل مشروع قبل الاختيار، فلم يُختبر أي منها مقابل Tiledesk.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Tiledesk مفتوح المصدر فعلًا؟',
            a: 'مستودع النشر ولوحة التحكم وDesign Studio بترخيص MIT. وبالنسبة إلى الخادم فراجع إشارتي الترخيص المختلفتين في حزمة npm. وبعض صور Docker محصورة بعملاء Enterprise.',
          },
          {
            q: 'هل يمكنني تقديمه لعملائي بعلامتي التجارية؟',
            a: 'تبيع Tiledesk خيار العلامة البيضاء. وإن استخدمت الشيفرة المفتوحة فاستشر مختصًا في ترخيص الخادم والتزاماته، فهذه ليست استشارة قانونية.',
          },
          {
            q: 'هل أحتاج إلى Kubernetes؟',
            a: 'لا. يوثّق المشروع Docker Compose للتجربة، ويقدم مخططات Helm لـ Kubernetes يقول إنه لا ينبغي استخدامها كما هي في الإنتاج.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق Tiledesk النظر إن أردت التحويل إلى موظفين وعدة قنوات وأداة مرئية لبناء الوكلاء في نظام واحد تستضيفه، ولديك من يشغّل ويؤمّن خدمات كثيرة. ولا يناسبك إن كنت تريد تطبيقًا واحدًا على حاسوب محمول أو حلًا محليًا بالكامل دون تغيير الإعدادات الافتراضية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Tiledesk](https://tiledesk.com) و[الأسعار](https://tiledesk.com/chatbot-features-pricing/) و[سياسة الخصوصية](https://tiledesk.com/privacy-html/)، قُرئت في 25 ديسمبر 2026.',
          '[مستودع النشر](https://github.com/Tiledesk/tiledesk) و[دليل Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) و[ملف Compose](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml).',
          '[قائمة تكاملات اللوحة](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts) و[ملف README لـ Design Studio](https://github.com/Tiledesk/design-studio).',
          '[حزمة الخادم على npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) و[صفحة العتاد](https://developer.tiledesk.com/installation/hardware.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Chatwoot](/ar/power-local-llm/chatwoot-review)، مكتب دعم ذاتي الاستضافة.',
          '[مراجعة ChatterMate](/ar/power-local-llm/chattermate-review)، أداة دعم بالذكاء الاصطناعي ونماذج محلية.',
          '[مراجعة Typebot](/ar/power-local-llm/typebot-review)، بناء روبوتات بالتدفقات.',
          '[دليل برمجيات LLM المحلية](/ar/directory)، الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: '自托管 Tiledesk：Compose 仍为测试版，注意默认登录',
    seoTitle: '自托管 Tiledesk：测试版 Compose 与默认密码',
    intro: 'Tiledesk 是意大利公司 Tiledesk S.r.l. 推出的开源 AI 智能体与在线客服平台。你可以使用该公司的云服务，也可以用 Docker 自行部署。本文基于 2026年12月25日阅读的官网、代码仓库和文档，PromptQuorum 未安装也未测试过 Tiledesk。',
    metaDescription: 'Tiledesk 将社区版 Docker Compose 标注为测试版，并公开了默认管理员密码。Ollama 需要另行接入，作为你自己运行的外部服务器。',
    twitterDescription: 'Tiledesk 评测：测试版 Compose、公开的默认登录账号，以及作为外部服务器接入的 Ollama。',
    audience: '想在自己服务器上运行客服智能体、并希望在对外开放前了解默认配置内容的团队。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tiledesk 评测',
    targetKeywords: [
      'tiledesk 评测',
      'tiledesk 自托管',
      'tiledesk docker compose',
      'tiledesk ollama',
      'tiledesk 社区版',
      'tiledesk 替代品',
      'tiledesk 许可证',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA A100',
    ],
    leadAnswerBlock: '**Tiledesk 是可自托管的 AI 智能体与在线客服平台，带可视化流程编辑器、人工接手以及网页、WhatsApp 等渠道。** **仅仅自托管并不等于本地 AI：Compose 文件默认指向 OpenAI，自己的模型需要另外配置。**',
    quickAnswerTop: {
      zh: {
        question: 'Tiledesk 能用本地模型吗？',
        answer: '按项目的 Compose 指南可以：在设置的集成中打开 Ollama，填入 Ollama 服务器地址和模型列表。Compose 文件不含模型服务器，需要你自己运行 Ollama。',
        bullets: [
          '通过 Docker Compose 或 Helm 图表安装，没有桌面安装程序。',
          'Compose 文件定义了 15 个服务，包括 MongoDB、RabbitMQ、Redis 和 Qdrant。',
          '控制台也提供 vLLM 集成。',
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
        label: '安装 Tiledesk 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Tiledesk 是什么？',
        anchor: 'what-is-tiledesk',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '本地模型与硬件',
        anchor: 'local-models',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '同类与替代产品',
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
            text: 'Tiledesk 是可以用 Docker 自托管的开源 AI 智能体与在线客服平台。',
          },
          {
            type: 'plain-terms',
            text: '它是带机器人搭建工具的客服聊天系统。你在服务器上运行多个服务，再指定使用哪个 AI 模型。',
          },
        ],
        items: [
          '维护情况：控制台在 2026年12月24日仍有提交，服务器软件包 3.9.0 于 2026年12月18日发布。',
          '许可证：部署文件、控制台和 Design Studio 为 MIT。npm 上的服务器软件包在 package.json 中声明 AGPL-3.0，却附带 MIT 的 LICENSE 文件，请确认以哪个为准。',
          '费用：自托管开源代码无许可费；云端 Pro 套餐每月 149 欧元，按年支付为每月 124 欧元。',
          '开发方：Tiledesk S.r.l.，位于意大利莱切省索莱托。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量过 Tiledesk。以下内容来自 2026年12月25日阅读的项目文件与网页。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Tiledesk 之前',
        content: '**请把快速启动当作试用环境，不要原样暴露到公网。**',
        items: [
          '测试版与默认登录：[Compose 指南](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md)将社区版配置标注为测试版，并给出默认管理员账号（admin@tiledesk.com，密码 superadmin）。在他人能访问服务器之前请先修改。',
          '版本差距：[Compose 文件](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml)将服务器镜像固定为 2.13.23-op1，而 [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) 上的服务器版本是 3.9.0。部署前请核对镜像标签。',
          '默认指向云端：该文件设置了 OpenAI 端点，指南把自定义向量嵌入描述为可替换 OpenAI 默认嵌入的可选项。如果内容必须留在自己的服务器上，两者都要改。',
          '套餐标记：[控制台源码](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts)把 Ollama 和 vLLM 集成标记为 Pro。我们无法核实这是否限制自托管安装。',
          '替代方案：以工单客服为主选 [Chatwoot](/zh/power-local-llm/chatwoot-review)，想要 AI 优先的客服组件选 [ChatterMate](/zh/power-local-llm/chattermate-review)。',
        ],
        note: '信息阅读于 2026年12月25日；PromptQuorum 未安装或测试。',
      },
      overview: {
        id: 'what-is-tiledesk',
        title: 'Tiledesk 是什么？',
        content: [
          '**Tiledesk 把在线客服收件箱和 AI 智能体搭建工具结合在一起。** 官网介绍了可视化对话设计、智能体据以回答的知识库、网页、WhatsApp、语音和邮件等渠道、MCP 工具以及转接人工。',
          '各部分是独立项目。流程编辑器 [Design Studio](https://github.com/Tiledesk/design-studio) 说明自己不能单独运行，需要已登录的 Tiledesk 环境。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**从 GitHub 用 Docker Compose 或 Helm 自托管，或订阅云服务；自托管需要使用终端。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': '自托管',
            '获取途径': '[Compose 指南](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md)或[代码仓库](https://github.com/Tiledesk/tiledesk)中的 Helm 图表',
          },
          {
            '方式': '云服务',
            '获取途径': '[套餐](https://tiledesk.com/chatbot-features-pricing/)：试用 14 天，之后为 Pro、Business 或 Enterprise',
          },
          {
            '方式': '官网',
            '获取途径': '[tiledesk.com](https://tiledesk.com)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '[Tiledesk 隐私政策](https://tiledesk.com/privacy-html/)',
          },
          {
            '方式': '版本',
            '获取途径': '服务器软件包 3.9.0（[npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server)）',
          },
          {
            '方式': '最近更新',
            '获取途径': '2026年12月24日（控制台提交）',
          },
        ],
        note: '套餐价格由 Tiledesk 以欧元收取，阅读于 2026年12月25日。仅限 Enterprise 的 Docker 镜像需要向该公司申请凭据。',
      },
      localModels: {
        id: 'local-models',
        title: '本地模型与硬件',
        content: [
          '**启动整套服务，打开 8081 端口的控制台，再在设置的集成中添加你的 Ollama 服务器。** 表单需要服务器地址、可选的 API 密钥和模型列表。',
        ],
        items: [
          '开发者文档的[硬件页面](https://developer.tiledesk.com/installation/hardware.md)建议至少两台服务器，一台跑应用，一台跑 MongoDB。',
          '测试环境举例为 AWS t2.small 或同级，生产环境为 c4.large。',
          '若要自行托管 LLaMA 3 这类大模型，页面列出显存 40GB 以上的 GPU 和 128GB 以上内存。小模型需求更低，页面未给出数字。',
        ],
        note: '硬件页面是厂商建议，并非 PromptQuorum 的实测。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**[隐私政策](https://tiledesk.com/privacy-html/)称，在完全自托管的部署中，Tiledesk 可能不会接收、也无法访问存放在那里的对话数据。** 这些数据由你负责。',
          '对于云服务，同一政策在使用基于 OpenAI 的功能时列出 OpenAI Ireland 处理 AI 请求，并说明你选择的某些服务商或集成可能将数据传到欧洲经济区之外。WhatsApp 等渠道总会经过其自身服务商。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**回答质量与速度。** 我们没有运行任何对话或模型。',
          '**自托管的套餐限制。** 源码中的 Pro 标记对社区版安装有何影响，尚不清楚。',
          '**GitHub 上的服务器源码。** npm 软件包指向的 Tiledesk/tiledesk-server 仓库在 2026年12月25日返回“未找到”页面；软件包本身可以从 npm 下载。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代产品',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Chatwoot](/zh/power-local-llm/chatwoot-review)',
            '平台': '自托管、网页',
            '价格／许可证': '免费增值／MIT 核心',
            '主要区别': '以客服工单为主，AI 智能体收费',
          },
          {
            '应用': '[ChatterMate](/zh/power-local-llm/chattermate-review)',
            '平台': '自托管、网页',
            '价格／许可证': '免费增值／Apache-2.0',
            '主要区别': 'AI 优先的组件与收件箱，支持本地模型',
          },
          {
            '应用': '[Typebot](/zh/power-local-llm/typebot-review)',
            '平台': '自托管、网页',
            '价格／许可证': '免费增值／FSL',
            '主要区别': '流程式聊天机器人与表单，源码可见',
          },
          {
            '应用': '[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            '平台': '网页',
            '价格／许可证': '免费增值／Apache 2.0',
            '主要区别': '搭建 LLM 流程，无客服收件箱',
          },
        ],
        note: '选择前请查看各项目的现行条款；我们没有将它们与 Tiledesk 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Tiledesk 真的是开源的吗？',
            a: '部署仓库、控制台和 Design Studio 采用 MIT 许可证。服务器部分请核对 npm 软件包中两处不一致的许可证标注。部分 Docker 镜像仅供 Enterprise 客户使用。',
          },
          {
            q: '可以用自己的品牌把它提供给客户吗？',
            a: 'Tiledesk 出售白标方案。若直接使用开源代码，请让专业人士核查服务器的许可证及相应义务；本文不构成法律意见。',
          },
          {
            q: '必须用 Kubernetes 吗？',
            a: '不必。试用有 Docker Compose 文档；项目提供 Kubernetes 的 Helm 图表，并说明不应原样用于生产环境。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你想在一套自托管系统里同时获得人工接手、多渠道和可视化智能体搭建，并且有人能运维和加固众多服务，Tiledesk 值得考虑。如果你只想在笔记本上装一个应用，或需要不改默认设置就完全本地运行，则不适合。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Tiledesk 官网](https://tiledesk.com)、[价格](https://tiledesk.com/chatbot-features-pricing/)与[隐私政策](https://tiledesk.com/privacy-html/)，阅读于 2026年12月25日。',
          '[部署仓库](https://github.com/Tiledesk/tiledesk)、[Compose 指南](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md)与 [Compose 文件](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml)。',
          '[控制台集成列表](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts)与 [Design Studio README](https://github.com/Tiledesk/design-studio)。',
          '[npm 上的服务器软件包](https://www.npmjs.com/package/@tiledesk/tiledesk-server)与[硬件页面](https://developer.tiledesk.com/installation/hardware.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Chatwoot 评测](/zh/power-local-llm/chatwoot-review)：自托管客服系统。',
          '[ChatterMate 评测](/zh/power-local-llm/chattermate-review)：支持本地模型的 AI 客服组件。',
          '[Typebot 评测](/zh/power-local-llm/typebot-review)：流程式聊天机器人搭建工具。',
          '[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整清单。',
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
    title: 'Tiledesk 자체 호스팅: 베타 Compose와 기본 로그인 주의',
    seoTitle: 'Tiledesk 자체 호스팅: 베타 Compose와 기본 관리자 계정',
    intro: 'Tiledesk는 이탈리아 Tiledesk S.r.l.이 제공하는 오픈 소스 AI 에이전트·라이브 채팅 플랫폼입니다. 회사의 클라우드를 쓰거나 Docker로 직접 운영할 수 있습니다. 이 글은 2026년 12월 25일에 읽은 웹사이트, 저장소, 문서를 바탕으로 하며, PromptQuorum은 Tiledesk를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Tiledesk는 커뮤니티 Docker Compose를 베타로 표시하고 기본 관리자 비밀번호를 공개합니다. Ollama는 직접 운영하는 외부 서버로 나중에 연결합니다.',
    twitterDescription: 'Tiledesk 검토: 베타 Compose, 문서에 공개된 기본 로그인, 외부 서버로 연결하는 Ollama.',
    audience: '자체 서버에서 고객 상담 에이전트를 운영하려 하며 공개 전에 기본 설정을 확인해야 하는 팀.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Tiledesk 리뷰',
    targetKeywords: [
      'tiledesk 리뷰',
      'tiledesk 자체 호스팅',
      'tiledesk docker compose',
      'tiledesk ollama',
      'tiledesk 커뮤니티 버전',
      'tiledesk 대안',
      'tiledesk 라이선스',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA A100',
    ],
    leadAnswerBlock: '**Tiledesk는 시각적 플로 빌더, 상담원 인계, 웹과 WhatsApp 같은 채널을 갖춘 자체 호스팅 가능한 AI 에이전트·라이브 채팅 플랫폼입니다.** **직접 호스팅한다고 해서 바로 로컬 AI가 되지는 않습니다. Compose 파일은 기본으로 OpenAI를 가리키며, 자체 모델은 따로 설정해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Tiledesk를 로컬 모델로 쓸 수 있습니까?',
        answer: '프로젝트의 Compose 안내에 따르면 가능합니다. 설정의 연동 메뉴에서 Ollama를 열고 Ollama 서버 주소와 모델 목록을 입력합니다. Compose 파일에는 모델 서버가 없으므로 Ollama는 직접 운영합니다.',
        bullets: [
          'Docker Compose 또는 Helm 차트로 설치하며 데스크톱 설치 프로그램은 없습니다.',
          'Compose 파일은 MongoDB, RabbitMQ, Redis, Qdrant를 포함해 15개 서비스를 정의합니다.',
          '대시보드에는 vLLM 연동도 있습니다.',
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
        label: 'Tiledesk 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Tiledesk란 무엇입니까?',
        anchor: 'what-is-tiledesk',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '로컬 모델과 하드웨어',
        anchor: 'local-models',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 사항',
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
            text: 'Tiledesk는 Docker로 직접 호스팅할 수 있는 오픈 소스 AI 에이전트·라이브 채팅 플랫폼입니다.',
          },
          {
            type: 'plain-terms',
            text: '봇을 만드는 도구가 달린 상담 채팅입니다. 서버에서 여러 서비스를 실행한 뒤 사용할 AI 모델을 지정합니다.',
          },
        ],
        items: [
          '유지 관리: 대시보드에 2026년 12월 24일 커밋이 있었고, 서버 패키지 3.9.0은 2026년 12월 18일에 배포됐습니다.',
          '라이선스: 배포 파일, 대시보드, Design Studio는 MIT입니다. npm의 서버 패키지는 package.json에 AGPL-3.0이라 적고 MIT LICENSE 파일을 함께 담고 있으니 어느 것이 적용되는지 확인하십시오.',
          '비용: 공개 코드를 직접 호스팅하면 라이선스 비용이 없으며, 클라우드 Pro는 월 149유로, 연간 결제 시 월 124유로입니다.',
          '개발사: Tiledesk S.r.l., 이탈리아 레체 주 솔레토.',
          '한국 사용자 참고: 대시보드 연동 목록에는 WhatsApp, Messenger, Telegram, SMS 등이 있으며 카카오톡은 찾지 못했습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Tiledesk를 설치, 실행, 측정하지 않았습니다. 아래 내용은 2026년 12월 25일에 읽은 프로젝트 파일과 페이지에 근거합니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Tiledesk 설치 전에',
        content: '**빠른 시작은 시험용 환경으로 보고, 그대로 인터넷에 공개하지 마십시오.**',
        items: [
          '베타와 기본 로그인: [Compose 안내](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md)는 커뮤니티 구성을 베타로 표시하고 기본 관리자 계정(admin@tiledesk.com, 비밀번호 superadmin)을 적어 두었습니다. 다른 사람이 서버에 접속하기 전에 바꾸십시오.',
          '버전 차이: [Compose 파일](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml)은 서버 이미지를 2.13.23-op1로 고정하지만 [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server)에는 서버 3.9.0이 있습니다. 배포 전에 이미지 태그를 확인하십시오.',
          '클라우드 기본값: 파일은 OpenAI 엔드포인트를 설정하며, 안내는 사용자 임베딩을 OpenAI 기본 임베딩을 대신하는 선택 사항으로 설명합니다. 내용이 자체 서버에 남아야 한다면 둘 다 바꾸십시오.',
          '요금제 표시: [대시보드 소스](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts)는 Ollama와 vLLM 연동을 Pro로 표시합니다. 자체 설치에서 제한되는지는 확인하지 못했습니다.',
          '대안: 고객지원 데스크가 우선이면 [Chatwoot](/ko/power-local-llm/chatwoot-review), AI 중심 상담 위젯이 필요하면 [ChatterMate](/ko/power-local-llm/chattermate-review).',
        ],
        note: '2026년 12월 25일에 확인한 내용이며 PromptQuorum은 설치나 시험을 하지 않았습니다.',
      },
      overview: {
        id: 'what-is-tiledesk',
        title: 'Tiledesk란 무엇입니까?',
        content: [
          '**Tiledesk는 라이브 채팅 받은편지함과 AI 에이전트 제작 도구를 결합합니다.** 웹사이트는 시각적 대화 설계, 에이전트가 답변에 쓰는 지식 베이스, 웹·WhatsApp·음성·이메일 채널, MCP 도구, 상담원 인계를 설명합니다.',
          '각 구성 요소는 별도 프로젝트입니다. 플로 빌더인 [Design Studio](https://github.com/Tiledesk/design-studio)는 단독으로 실행되지 않으며 로그인된 Tiledesk 환경이 필요하다고 밝힙니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**GitHub에서 Docker Compose나 Helm으로 직접 호스팅하거나 클라우드에 가입합니다. 직접 호스팅하려면 터미널이 필요합니다.**',
        ],
        columns: [
          '방식',
          '얻는 방법',
        ],
        rows: [
          {
            '방식': '자체 호스팅',
            '얻는 방법': '[Compose 안내](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md) 또는 [저장소](https://github.com/Tiledesk/tiledesk)의 Helm 차트',
          },
          {
            '방식': '클라우드',
            '얻는 방법': '[요금제](https://tiledesk.com/chatbot-features-pricing/): 14일 체험 후 Pro, Business, Enterprise',
          },
          {
            '방식': '웹사이트',
            '얻는 방법': '[tiledesk.com](https://tiledesk.com)',
          },
          {
            '방식': '개인정보',
            '얻는 방법': '[Tiledesk 개인정보 처리방침](https://tiledesk.com/privacy-html/)',
          },
          {
            '방식': '버전',
            '얻는 방법': '서버 패키지 3.9.0([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))',
          },
          {
            '방식': '최근 업데이트',
            '얻는 방법': '2026년 12월 24일(대시보드 커밋)',
          },
        ],
        note: '요금제 가격은 Tiledesk가 유로로 청구하며 2026년 12월 25일에 확인했습니다. Enterprise 전용 Docker 이미지는 회사가 발급한 자격 증명이 필요합니다.',
      },
      localModels: {
        id: 'local-models',
        title: '로컬 모델과 하드웨어',
        content: [
          '**스택을 실행해 8081 포트의 대시보드를 열고 설정의 연동 메뉴에서 Ollama 서버를 추가합니다.** 서버 주소, 선택적 API 키, 모델 목록을 입력합니다.',
        ],
        items: [
          '개발자 문서의 [하드웨어 페이지](https://developer.tiledesk.com/installation/hardware.md)는 애플리케이션용과 MongoDB용으로 최소 두 대의 서버를 권장합니다.',
          '테스트에는 AWS t2.small 급, 운영에는 c4.large를 예로 듭니다.',
          'LLaMA 3 같은 대형 모델을 직접 호스팅하려면 메모리 40GB 이상의 GPU와 128GB 이상의 RAM을 제시합니다. 작은 모델은 더 적게 필요하지만 수치는 없습니다.',
        ],
        note: '하드웨어 페이지는 업체의 안내이며 PromptQuorum의 측정값이 아닙니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[개인정보 처리방침](https://tiledesk.com/privacy-html/)은 완전한 자체 호스팅에서는 Tiledesk가 그곳에 저장된 대화 데이터를 받지 않거나 접근하지 못할 수 있다고 밝힙니다.** 그 데이터의 책임은 운영자에게 있습니다.',
          '클라우드 서비스의 경우 같은 방침은 OpenAI 기반 기능을 쓸 때 AI 처리 업체로 OpenAI Ireland를 들고, 선택한 업체나 연동에 따라 데이터가 유럽경제지역 밖으로 옮겨질 수 있다고 안내합니다. WhatsApp 같은 채널은 항상 해당 업체를 거칩니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**답변 품질과 속도.** 대화나 모델을 실행하지 않았습니다.',
          '**자체 호스팅의 요금제 제한.** 소스의 Pro 표시가 커뮤니티 설치에 어떤 영향을 주는지 알 수 없습니다.',
          '**GitHub의 서버 소스.** npm 패키지가 가리키는 Tiledesk/tiledesk-server 저장소는 2026년 12월 25일에 "찾을 수 없음" 페이지였습니다. 패키지 자체는 npm에서 받을 수 있습니다.',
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
            '앱': '[Chatwoot](/ko/power-local-llm/chatwoot-review)',
            '플랫폼': '자체 호스팅, 웹',
            '가격 / 라이선스': '부분 유료 / MIT 코어',
            '주요 차이': '상담 데스크 중심이며 AI 에이전트는 유료',
          },
          {
            '앱': '[ChatterMate](/ko/power-local-llm/chattermate-review)',
            '플랫폼': '자체 호스팅, 웹',
            '가격 / 라이선스': '부분 유료 / Apache-2.0',
            '주요 차이': 'AI 중심 위젯과 받은편지함, 로컬 모델 지원',
          },
          {
            '앱': '[Typebot](/ko/power-local-llm/typebot-review)',
            '플랫폼': '자체 호스팅, 웹',
            '가격 / 라이선스': '부분 유료 / FSL',
            '주요 차이': '플로 기반 챗봇과 양식, 소스 공개형',
          },
          {
            '앱': '[Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            '플랫폼': '웹',
            '가격 / 라이선스': '부분 유료 / Apache 2.0',
            '주요 차이': 'LLM 플로 제작 도구이며 상담함은 없음',
          },
        ],
        note: '선택 전에 각 프로젝트의 최신 조건을 확인하십시오. Tiledesk와 비교 시험한 제품은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Tiledesk는 정말 오픈 소스입니까?',
            a: '배포 저장소, 대시보드, Design Studio는 MIT입니다. 서버는 npm 패키지 안의 서로 다른 두 라이선스 표기를 확인하십시오. 일부 Docker 이미지는 Enterprise 고객 전용입니다.',
          },
          {
            q: '내 브랜드로 고객에게 제공할 수 있습니까?',
            a: 'Tiledesk는 화이트 라벨 옵션을 판매합니다. 공개 코드를 직접 쓴다면 서버의 라이선스와 의무를 전문가에게 확인받으십시오. 이 글은 법률 자문이 아닙니다.',
          },
          {
            q: 'Kubernetes가 필요합니까?',
            a: '아닙니다. 시험용으로는 Docker Compose가 문서화되어 있습니다. Kubernetes용 Helm 차트는 그대로 운영 환경에 쓰지 말라고 프로젝트가 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '상담원 인계, 여러 채널, 시각적 에이전트 제작을 하나의 자체 시스템에서 원하고 여러 서비스를 운영·보호할 담당자가 있다면 Tiledesk를 살펴볼 만합니다. 노트북의 단일 앱을 찾거나 기본값을 바꾸지 않고 완전 로컬로 쓰려는 경우에는 맞지 않습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Tiledesk 웹사이트](https://tiledesk.com), [요금](https://tiledesk.com/chatbot-features-pricing/), [개인정보 처리방침](https://tiledesk.com/privacy-html/), 2026년 12월 25일 확인.',
          '[배포 저장소](https://github.com/Tiledesk/tiledesk), [Compose 안내](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md), [Compose 파일](https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml).',
          '[대시보드 연동 목록](https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts)과 [Design Studio README](https://github.com/Tiledesk/design-studio).',
          '[npm 서버 패키지](https://www.npmjs.com/package/@tiledesk/tiledesk-server)와 [하드웨어 페이지](https://developer.tiledesk.com/installation/hardware.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Chatwoot 리뷰](/ko/power-local-llm/chatwoot-review): 자체 호스팅 상담 데스크.',
          '[ChatterMate 리뷰](/ko/power-local-llm/chattermate-review): 로컬 모델을 지원하는 AI 상담 위젯.',
          '[Typebot 리뷰](/ko/power-local-llm/typebot-review): 플로 기반 챗봇 제작 도구.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
