// BISHENG Review: open-source enterprise agent platform (DataElem)
// Slug: bisheng-review
// Companion to: fastgpt-review, maxkb-review, dify-ai-workflow-builder-review, weknora-review
// Sources (read 2026-12-25, no hands-on testing): GitHub dataelement/bisheng (README_EN, LICENSE, releases, docker/.env.example on main and
// at tag v3.1.3, llm/domain/const.py, security advisories), dataelement/bisheng-desktop releases, dshdesktop.com/zh/enterprise, bisheng.ai.
// Latest stable release v3.1.3 (2026-12-23). No privacy policy or impressum found, so no HQ flag. No price published for the commercial edition.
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
    originalSource: 'https://github.com/dataelement/bisheng',
    nugget: {
      angle: '32 GB RAM server floor',
      fact: 'The README lists at least 8 CPU cores, 32 GB of RAM and Docker, and the default deployment starts MySQL, Redis, MinIO, OpenFGA, Elasticsearch and Milvus.',
      sourceUrl: 'https://github.com/dataelement/bisheng',
      readDate: '2026-12-25',
    },
    theme: 'Local AI Agents & Tool Use',
    title: 'BISHENG Needs 32 GB RAM: Check Your Server First',
    seoTitle: 'BISHENG Needs 32 GB RAM: Check Your Server First',
    intro: 'BISHENG is an open-source agent platform for companies, published by DataElem under the Apache-2.0 licence on [GitHub](https://github.com/dataelement/bisheng), with its own site at [bisheng.ai](https://www.bisheng.ai). This review is based on the repository, its releases and configuration files, read on 25 December 2026; PromptQuorum has not installed or tested BISHENG.',
    metaDescription: 'BISHENG is an open-source agent and knowledge platform. It asks for 8 cores and 32 GB RAM and runs a multi-service Docker stack. What to check first.',
    twitterDescription: 'BISHENG is an Apache-2.0 agent platform that needs a real server: 8 cores, 32 GB RAM and Docker. What to check before installing.',
    audience: 'Teams that want to host an agent and knowledge platform themselves and need to know the server, setup and data questions first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'BISHENG review',
    targetKeywords: [
      'BISHENG review',
      'bisheng ai',
      'bisheng self hosted',
      'bisheng docker install',
      'bisheng hardware requirements',
      'enterprise agent platform open source',
      'dataelement bisheng',
    ],
    current_models_mentioned: [
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Server',
      'Docker host',
    ],
    leadAnswerBlock: '**BISHENG is a self-hosted platform for agents, workflows and team knowledge bases.** **It is a server product, not a desktop download: plan for 32 GB of RAM and a Docker stack before anything else.**',
    quickAnswerTop: {
      en: {
        question: 'Can BISHENG run with local models?',
        answer: 'The source code lists Ollama, Xinference, llama.cpp, vLLM and OpenAI-compatible servers as model providers ([code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py)). The models need their own hardware on top of the platform.',
        bullets: [
          'Stable release 3.1.3, published 23 December 2026.',
          'Minimum 8 CPU cores and 32 GB RAM.',
          'Apache-2.0; some dashboards are commercial only.',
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
        label: 'Before You Install BISHENG',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is BISHENG?',
        anchor: 'what-is',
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
        label: 'What the Sources Confirm',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Skip It, and Open Points',
        anchor: 'limits',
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
            text: 'BISHENG is a web platform you host yourself to build agents and workflows and to share knowledge bases with a team.',
          },
          {
            type: 'plain-terms',
            text: 'You set it up once on a server, connect a model, and colleagues use it in the browser or in the companion desktop app.',
          },
        ],
        items: [
          'Maker’s description: an open-source, all-in-one enterprise agent platform.',
          'Latest stable release: [3.1.3](https://github.com/dataelement/bisheng/releases); a 3.2.0 alpha is published next to it.',
          'Includes a workflow builder, a task agent, knowledge spaces with citations and permissions down to single files.',
          'No price for the commercial edition was found in the sources read.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on published documents and code. PromptQuorum has not run BISHENG, so quality and stability are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install BISHENG',
        content: '**Check the server and the image tags before you run the installer.**',
        items: [
          'Hardware floor: at least 8 CPU cores, 32 GB RAM, Docker, Docker Compose and Bash ([README](https://github.com/dataelement/bisheng#readme)).',
          'Many services: the default deployment starts MySQL, Redis, MinIO, OpenFGA, Elasticsearch and Milvus, among others.',
          'Version tags differ: on 25 December the [image template on the main branch](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) named the 3.2.0-alpha2 pre-release, while the template inside the 3.1.3 tag named 3.1.1. Read the tags in docker/.env.',
          'Security history: three critical remote-code-execution [advisories](https://github.com/dataelement/bisheng/security/advisories) were published on 23 December 2026. They concern versions before 1.0.0 and list 1.0.0 as fixed, so an old install needs an upgrade.',
          'ARM64 servers: the template says to add -arm64 to the five BISHENG image tags.',
        ],
        note: 'Read on 25 December 2026. These files change often, so check them again.',
      },
      overview: {
        id: 'what-is',
        title: 'What Is BISHENG?',
        content: [
          '**BISHENG is a browser-based platform that combines agents, a workflow editor and a shared knowledge base.** A task mode takes a goal, splits it into steps and can deliver Word, Excel, PowerPoint, HTML or Markdown files.',
          'Knowledge spaces answer questions with links back to the cited passage, and access can be granted by person, department or group. The workflow editor supports loops, parallel branches, batch runs and pauses for human input, according to the README.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The platform is installed with Docker from the repository; the desktop client is a separate installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Platform (server)',
            'How to get it': '`git clone`, then `bash docker/install.sh`',
          },
          {
            Option: 'First login',
            'How to get it': 'Port 3001; the first registered user is admin',
          },
          {
            Option: 'Desktop client',
            'How to get it': '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases): Mac and Windows',
          },
          {
            Option: 'Website',
            'How to get it': '[bisheng.ai](https://www.bisheng.ai)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/dataelement/bisheng)',
          },
        ],
        note: 'This needs a terminal and someone who can run a server. The desktop client connects to a BISHENG platform; the README points individual users to the separate DSH Desktop app.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The published minimum covers the platform, not the language model.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'CPU',
            'What the sources say': '8 cores or more',
          },
          {
            Item: 'RAM',
            'What the sources say': '32 GB or more',
          },
          {
            Item: 'Software',
            'What the sources say': 'Docker, Docker Compose (V2 advised), Bash',
          },
          {
            Item: 'Services',
            'What the sources say': 'MySQL, Redis, MinIO, OpenFGA, Elasticsearch, Milvus',
          },
          {
            Item: 'Optional',
            'What the sources say': 'OnlyOffice, fine-tuning service',
          },
          {
            Item: 'Model',
            'What the sources say': 'Your own server or a provider account',
          },
        ],
        note: 'The README states no disk space or graphics-card minimum.',
      },
      features: {
        id: 'key-features',
        title: 'What the Sources Confirm',
        content: [
          '**Each item comes from the README and has not been tested.**',
        ],
        items: [
          '**Task agent:** plans steps, runs sub-agents in parallel and asks you when it needs information.',
          '**Skills:** four built-in packs for Word, Excel, PowerPoint and HTML reports, plus imports.',
          '**Workflow editor:** one framework for chat flows and automation, with loops and batches.',
          '**Knowledge spaces:** folders, tags, permissions per space, folder or file, cited answers.',
          '**Administration:** roles, approvals, audit logs, SSO/LDAP and API keys with scoped rights.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**You host the platform, so it stores files and chats on your server; what leaves it depends on the services you connect and on the software itself, which was not inspected.** A cloud model provider receives whatever a request contains; a local model server avoids that step.',
          'The platform records conversation content and system logs for auditing, according to the README, so tell users who can read them. PromptQuorum found no privacy policy and did not check what the software sends elsewhere.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These points rest on the maker’s documentation; no network traffic was inspected.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Who Should Skip It, and Open Points',
        items: [
          '**Single users** and laptops are a poor fit because of the server floor.',
          '**Commercial features:** the preset usage dashboards are limited to the commercial edition.',
          '**Documentation:** the linked wiki is hosted on Feishu, and part of the README material is Chinese first.',
          '**Not checked:** upgrade effort, performance and the quality of the document parsing models.',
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
            App: '[FastGPT](/power-local-llm/fastgpt-review)',
            Platforms: 'Web, Linux, Mac, Win',
            'Price / license': 'Freemium / Apache-2.0+',
            'Key difference': 'Knowledge-base and workflow platform; its licence adds conditions',
          },
          {
            App: '[MaxKB](/power-local-llm/maxkb-review)',
            Platforms: 'Web, Linux',
            'Price / license': 'Freemium / GPL-3.0',
            'Key difference': 'Knowledge-base Q&A platform',
          },
          {
            App: '[Dify](/power-local-llm/dify-ai-workflow-builder-review)',
            Platforms: 'Web, Linux',
            'Price / license': 'Freemium / mod. Apache',
            'Key difference': 'App and workflow builder with a modified licence',
          },
          {
            App: '[WeKnora](/power-local-llm/weknora-review)',
            Platforms: 'Self-hosted',
            'Price / license': 'Free / MIT',
            'Key difference': 'Retrieval and wiki focus under a plain MIT licence',
          },
        ],
        note: 'Choose by the job and the licence terms; none of these was tested against BISHENG.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is BISHENG free?',
            a: 'The repository is under Apache-2.0. A commercial edition exists, and no price for it was found in the sources read.',
          },
          {
            q: 'Is there a desktop app?',
            a: 'Yes, BISHENG Desktop has Mac and Windows installers and is meant to work with a BISHENG platform.',
          },
          {
            q: 'Which release should I install?',
            a: 'Use a stable release rather than an alpha, and confirm the image tags in docker/.env before starting.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'BISHENG suits teams that can run a multi-service server and want agents, workflows and permissioned knowledge in one place. For one person or a small machine it is too heavy. Before installing, check which image version your checkout names.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[BISHENG repository and README](https://github.com/dataelement/bisheng) — what the product does, requirements and install steps.',
          '[BISHENG releases](https://github.com/dataelement/bisheng/releases) — version and date.',
          '[docker/.env.example](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) — image tags named on the main branch.',
          '[Model provider list in the source code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py) — supported model providers.',
          '[Security advisories](https://github.com/dataelement/bisheng/security/advisories) — published vulnerabilities and affected versions.',
          '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases) — desktop installers.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[FastGPT](/power-local-llm/fastgpt-review) — another self-hosted knowledge platform.',
          '[MaxKB](/power-local-llm/maxkb-review) — knowledge-base answers you host yourself.',
          '[Dify](/power-local-llm/dify-ai-workflow-builder-review) — an app and workflow builder.',
          '[WeKnora](/power-local-llm/weknora-review) — retrieval and wiki platform.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'BISHENG Needs 32 GB RAM: Check Your Server First',
      description: 'BISHENG is an open-source agent and knowledge platform. It asks for 8 cores and 32 GB RAM and runs a multi-service Docker stack. What to check first.',
      url: 'https://www.promptquorum.com/power-local-llm/bisheng-review',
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
      about: [
        {
          '@type': 'Thing',
          name: 'BISHENG',
        },
        {
          '@type': 'Thing',
          name: 'AI agent platform',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosting',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/bisheng-review',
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
          name: 'BISHENG Review',
          item: 'https://www.promptquorum.com/power-local-llm/bisheng-review',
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
    title: 'BISHENG braucht 32 GB RAM: erst den Server prüfen',
    seoTitle: 'BISHENG braucht 32 GB RAM: erst den Server prüfen',
    intro: 'BISHENG ist eine quelloffene Agentenplattform für Unternehmen, von DataElem unter Apache-2.0 auf [GitHub](https://github.com/dataelement/bisheng) veröffentlicht, mit eigener Website [bisheng.ai](https://www.bisheng.ai). Diese Rezension stützt sich auf Repository, Releases und Konfigurationsdateien, gelesen am 25. Dezember 2026; PromptQuorum hat BISHENG weder installiert noch getestet.',
    metaDescription: 'BISHENG ist eine quelloffene Agenten- und Wissensplattform. Sie verlangt 8 Kerne, 32 GB RAM und einen Docker-Stack mit vielen Diensten. Was zuerst prüfen.',
    twitterDescription: 'BISHENG ist eine Agentenplattform unter Apache-2.0 und braucht einen richtigen Server: 8 Kerne, 32 GB RAM und Docker.',
    audience: 'Teams, die eine Agenten- und Wissensplattform selbst betreiben wollen und zuerst Server-, Einrichtungs- und Datenfragen klären müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'BISHENG Rezension',
    targetKeywords: [
      'BISHENG Rezension',
      'bisheng ai',
      'bisheng selbst hosten',
      'bisheng docker installation',
      'bisheng systemanforderungen',
      'open source agentenplattform unternehmen',
      'dataelement bisheng',
    ],
    current_models_mentioned: [
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Server',
      'Docker host',
    ],
    leadAnswerBlock: '**BISHENG ist eine selbst gehostete Plattform für Agenten, Workflows und Wissensdatenbanken im Team.** **Es ist ein Serverprodukt und kein Desktop-Download: Rechnen Sie vor allem anderen mit 32 GB RAM und einem Docker-Stack.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft BISHENG mit lokalen Modellen?',
        answer: 'Der Quellcode nennt Ollama, Xinference, llama.cpp, vLLM und OpenAI-kompatible Server als Modellanbieter ([Code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py)). Die Modelle brauchen zusätzlich zur Plattform eigene Hardware.',
        bullets: [
          'Stabile Version 3.1.3, erschienen am 23. Dezember 2026.',
          'Mindestens 8 CPU-Kerne und 32 GB RAM.',
          'Apache-2.0; einige Dashboards nur kommerziell.',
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
        label: 'Vor der Installation von BISHENG',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist BISHENG?',
        anchor: 'what-is',
      },
      {
        label: 'Download und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Was die Quellen belegen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es nicht passt und offene Punkte',
        anchor: 'limits',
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
            text: 'BISHENG ist eine selbst betriebene Webplattform zum Bauen von Agenten und Workflows und zum Teilen von Wissen im Team.',
          },
          {
            type: 'plain-terms',
            text: 'Sie richten sie einmal auf einem Server ein, verbinden ein Modell, und Kolleginnen und Kollegen nutzen sie im Browser oder in der Desktop-App.',
          },
        ],
        items: [
          'Selbstbeschreibung des Herstellers: quelloffene All-in-one-Agentenplattform für Unternehmen.',
          'Aktuelle stabile Version: [3.1.3](https://github.com/dataelement/bisheng/releases); daneben steht eine 3.2.0-Alpha.',
          'Enthält Workflow-Editor, Aufgaben-Agent, Wissensräume mit Quellenangaben und Rechte bis zur einzelnen Datei.',
          'In den gelesenen Quellen fand sich kein Preis für die kommerzielle Edition.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind veröffentlichte Dokumente und Code. PromptQuorum hat BISHENG nicht betrieben und bewertet Qualität und Stabilität nicht.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von BISHENG',
        content: '**Prüfen Sie Server und Image-Tags, bevor Sie das Installationsskript starten.**',
        items: [
          'Hardware-Untergrenze: mindestens 8 CPU-Kerne, 32 GB RAM, Docker, Docker Compose und Bash ([README](https://github.com/dataelement/bisheng#readme)).',
          'Viele Dienste: Die Standardinstallation startet unter anderem MySQL, Redis, MinIO, OpenFGA, Elasticsearch und Milvus.',
          'Versions-Tags weichen ab: Am 25. Dezember nannte die [Image-Vorlage im main-Branch](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) die Vorabversion 3.2.0-alpha2, die Vorlage im Tag 3.1.3 dagegen 3.1.1. Lesen Sie die Tags in docker/.env.',
          'Sicherheitshistorie: Am 23. Dezember 2026 wurden drei kritische [Sicherheitshinweise](https://github.com/dataelement/bisheng/security/advisories) zu Codeausführung aus der Ferne veröffentlicht. Sie betreffen Versionen vor 1.0.0 und nennen 1.0.0 als behoben; alte Installationen sollten aktualisiert werden.',
          'ARM64-Server: Laut Vorlage ist an die fünf BISHENG-Image-Tags -arm64 anzuhängen.',
        ],
        note: 'Gelesen am 25. Dezember 2026. Diese Dateien ändern sich oft, prüfen Sie sie erneut.',
      },
      overview: {
        id: 'what-is',
        title: 'Was ist BISHENG?',
        content: [
          '**BISHENG ist eine Plattform im Browser, die Agenten, einen Workflow-Editor und eine gemeinsame Wissensbasis verbindet.** Ein Aufgabenmodus nimmt ein Ziel, zerlegt es in Schritte und kann Word-, Excel-, PowerPoint-, HTML- oder Markdown-Dateien liefern.',
          'Wissensräume beantworten Fragen mit Verweis auf die zitierte Stelle, Zugriff lässt sich nach Person, Abteilung oder Gruppe vergeben. Der Workflow-Editor unterstützt laut README Schleifen, parallele Zweige, Stapelläufe und Pausen für Eingaben.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Installation',
        content: [
          '**Die Plattform wird mit Docker aus dem Repository installiert; der Desktop-Client ist ein eigener Installer.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'Plattform (Server)',
            Bezugsweg: '`git clone`, dann `bash docker/install.sh`',
          },
          {
            Option: 'Erste Anmeldung',
            Bezugsweg: 'Port 3001; erster Nutzer wird Admin',
          },
          {
            Option: 'Desktop-Client',
            Bezugsweg: '[BISHENG-Desktop-Releases](https://github.com/dataelement/bisheng-desktop/releases): Mac, Windows',
          },
          {
            Option: 'Website',
            Bezugsweg: '[bisheng.ai](https://www.bisheng.ai)',
          },
          {
            Option: 'Quellcode',
            Bezugsweg: '[GitHub](https://github.com/dataelement/bisheng)',
          },
        ],
        note: 'Dafür braucht es ein Terminal und jemanden, der einen Server betreuen kann. Der Desktop-Client verbindet sich mit einer BISHENG-Plattform; Einzelnutzern nennt das README die separate App DSH Desktop.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Die veröffentlichte Mindestausstattung gilt für die Plattform, nicht für das Sprachmodell.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'CPU',
            'Angaben der Quellen': '8 Kerne oder mehr',
          },
          {
            Punkt: 'RAM',
            'Angaben der Quellen': '32 GB oder mehr',
          },
          {
            Punkt: 'Software',
            'Angaben der Quellen': 'Docker, Docker Compose (V2 empfohlen), Bash',
          },
          {
            Punkt: 'Dienste',
            'Angaben der Quellen': 'MySQL, Redis, MinIO, OpenFGA, Elasticsearch, Milvus',
          },
          {
            Punkt: 'Optional',
            'Angaben der Quellen': 'OnlyOffice, Fine-Tuning-Dienst',
          },
          {
            Punkt: 'Modell',
            'Angaben der Quellen': 'Eigener Server oder Anbieterkonto',
          },
        ],
        note: 'Ein Minimum für Speicherplatz oder Grafikkarte nennt das README nicht.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Quellen belegen',
        content: [
          '**Alle Punkte stammen aus dem README und wurden nicht getestet.**',
        ],
        items: [
          '**Aufgaben-Agent:** plant Schritte, startet parallele Unteragenten und fragt nach fehlenden Informationen.',
          '**Skills:** vier mitgelieferte Pakete für Word, Excel, PowerPoint und HTML-Berichte, dazu Importe.',
          '**Workflow-Editor:** ein Rahmen für Chatabläufe und Automatisierung, mit Schleifen und Stapeln.',
          '**Wissensräume:** Ordner, Tags, Rechte je Raum, Ordner oder Datei, Antworten mit Quellen.',
          '**Verwaltung:** Rollen, Freigaben, Audit-Protokolle, SSO/LDAP und API-Schlüssel mit begrenzten Rechten.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Sie betreiben die Plattform selbst, daher speichert sie Dateien und Chats auf Ihrem Server; was ihn verlässt, hängt von den angebundenen Diensten und von der Software ab, die nicht untersucht wurde.** Ein Cloud-Modellanbieter erhält den Inhalt jeder Anfrage; ein lokaler Modellserver vermeidet diesen Schritt.',
          'Laut README protokolliert die Plattform Gesprächsinhalte und Systemvorgänge für Prüfungen. Sagen Sie den Nutzern, wer diese lesen darf. PromptQuorum fand keine Datenschutzerklärung und hat nicht geprüft, was die Software anderswohin sendet.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Angaben beruhen auf der Dokumentation des Herstellers; Netzwerkverkehr wurde nicht untersucht.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Für wen es nicht passt und offene Punkte',
        items: [
          '**Einzelnutzer** und Laptops passen wegen der Serveranforderungen schlecht.',
          '**Kommerzielle Funktionen:** Die vorgefertigten Nutzungs-Dashboards gibt es nur in der kommerziellen Edition.',
          '**Dokumentation:** Das verlinkte Wiki liegt bei Feishu, und Teile des Materials sind zuerst auf Chinesisch.',
          '**Nicht geprüft:** Aufwand für Updates, Leistung und Qualität der Dokumentenmodelle.',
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
            App: '[FastGPT](/de/power-local-llm/fastgpt-review)',
            Plattformen: 'Web, Linux, Mac, Win',
            'Preis / Lizenz': 'Freemium / Apache-2.0+',
            'Wichtigster Unterschied': 'Wissens- und Workflow-Plattform mit Zusatzbedingungen in der Lizenz',
          },
          {
            App: '[MaxKB](/de/power-local-llm/maxkb-review)',
            Plattformen: 'Web, Linux',
            'Preis / Lizenz': 'Freemium / GPL-3.0',
            'Wichtigster Unterschied': 'Plattform für Fragen an die Wissensbasis',
          },
          {
            App: '[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)',
            Plattformen: 'Web, Linux',
            'Preis / Lizenz': 'Freemium / mod. Apache',
            'Wichtigster Unterschied': 'App- und Workflow-Builder mit angepasster Lizenz',
          },
          {
            App: '[WeKnora](/de/power-local-llm/weknora-review)',
            Plattformen: 'Self-hosted',
            'Preis / Lizenz': 'Free / MIT',
            'Wichtigster Unterschied': 'Schwerpunkt Retrieval und Wiki unter reiner MIT-Lizenz',
          },
        ],
        note: 'Entscheiden Sie nach Aufgabe und Lizenz; keines dieser Werkzeuge wurde gegen BISHENG getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist BISHENG kostenlos?',
            a: 'Das Repository steht unter Apache-2.0. Es gibt eine kommerzielle Edition, für die in den gelesenen Quellen kein Preis stand.',
          },
          {
            q: 'Gibt es eine Desktop-App?',
            a: 'Ja, BISHENG Desktop hat Installer für Mac und Windows und ist für die Arbeit mit einer BISHENG-Plattform gedacht.',
          },
          {
            q: 'Welche Version soll ich installieren?',
            a: 'Nehmen Sie eine stabile Version statt einer Alpha und prüfen Sie vor dem Start die Image-Tags in docker/.env.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'BISHENG passt zu Teams, die einen Server mit mehreren Diensten betreiben können und Agenten, Workflows und rechteverwaltetes Wissen an einem Ort wollen. Für eine Person oder einen kleinen Rechner ist es zu schwer. Prüfen Sie vorher, welche Image-Version Ihr Checkout nennt.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[BISHENG repository and README](https://github.com/dataelement/bisheng) — Funktionsumfang, Voraussetzungen und Installation.',
          '[BISHENG releases](https://github.com/dataelement/bisheng/releases) — Version und Datum.',
          '[docker/.env.example](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) — Im main-Branch genannte Image-Tags.',
          '[Model provider list in the source code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py) — unterstützte Modellanbieter.',
          '[Security advisories](https://github.com/dataelement/bisheng/security/advisories) — veröffentlichte Schwachstellen und betroffene Versionen.',
          '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases) — Desktop-Installer.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[FastGPT](/de/power-local-llm/fastgpt-review) — eine weitere selbst gehostete Wissensplattform.',
          '[MaxKB](/de/power-local-llm/maxkb-review) — Antworten aus der Wissensbasis, selbst betrieben.',
          '[Dify](/de/power-local-llm/dify-ai-workflow-builder-review) — ein App- und Workflow-Builder.',
          '[WeKnora](/de/power-local-llm/weknora-review) — Plattform für Retrieval und Wiki.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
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
    title: 'BISHENG exige 32 Go de RAM : vérifiez votre serveur',
    seoTitle: 'BISHENG exige 32 Go de RAM : vérifiez votre serveur',
    intro: 'BISHENG est une plateforme d’agents open source pour les entreprises, publiée par DataElem sous licence Apache-2.0 sur [GitHub](https://github.com/dataelement/bisheng), avec son propre site [bisheng.ai](https://www.bisheng.ai). Cet avis repose sur le dépôt, ses versions et ses fichiers de configuration, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé BISHENG.',
    metaDescription: 'BISHENG, plateforme open source d’agents et de connaissances, demande 8 cœurs, 32 Go de RAM et une pile Docker à plusieurs services. À vérifier d’abord.',
    twitterDescription: 'BISHENG est une plateforme d’agents sous Apache-2.0 qui exige un vrai serveur : 8 cœurs, 32 Go de RAM et Docker.',
    audience: 'Les équipes qui veulent héberger elles-mêmes une plateforme d’agents et de connaissances et doivent d’abord régler les questions de serveur, d’installation et de données.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis BISHENG',
    targetKeywords: [
      'avis BISHENG',
      'bisheng ai',
      'bisheng auto-hébergé',
      'installation bisheng docker',
      'configuration requise bisheng',
      'plateforme d’agents open source entreprise',
      'dataelement bisheng',
    ],
    current_models_mentioned: [
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Server',
      'Docker host',
    ],
    leadAnswerBlock: '**BISHENG est une plateforme auto-hébergée pour les agents, les workflows et les bases de connaissances d’équipe.** **C’est un produit serveur, pas un logiciel de bureau : prévoyez avant tout 32 Go de RAM et une pile Docker.**',
    quickAnswerTop: {
      fr: {
        question: 'BISHENG fonctionne-t-il avec des modèles locaux ?',
        answer: 'Le code source cite Ollama, Xinference, llama.cpp, vLLM et les serveurs compatibles OpenAI comme fournisseurs de modèles ([code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py)). Les modèles demandent leur propre matériel en plus de la plateforme.',
        bullets: [
          'Version stable 3.1.3, publiée le 23 décembre 2026.',
          'Au minimum 8 cœurs CPU et 32 Go de RAM.',
          'Apache-2.0 ; certains tableaux de bord sont commerciaux.',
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
        label: 'Avant d’installer BISHENG',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que BISHENG ?',
        anchor: 'what-is',
      },
      {
        label: 'Obtenir l’application',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Ce que les sources confirment',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui ce n’est pas adapté, et points ouverts',
        anchor: 'limits',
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
        label: 'Lectures connexes',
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
            text: 'BISHENG est une plateforme web que vous hébergez pour créer des agents et des workflows et partager des connaissances en équipe.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez une fois sur un serveur, vous connectez un modèle, et vos collègues l’utilisent dans le navigateur ou l’application de bureau.',
          },
        ],
        items: [
          'Description de l’éditeur : une plateforme d’agents d’entreprise, open source et complète.',
          'Dernière version stable : [3.1.3](https://github.com/dataelement/bisheng/releases) ; une alpha 3.2.0 est publiée à côté.',
          'Éditeur de workflows, agent de tâches, espaces de connaissances avec citations et droits jusqu’au fichier.',
          'Aucun prix de l’édition commerciale dans les sources lues.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basé sur des documents et du code publiés. PromptQuorum n’a pas exécuté BISHENG et n’évalue ni la qualité ni la stabilité.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer BISHENG',
        content: '**Vérifiez le serveur et les versions d’images avant de lancer l’installateur.**',
        items: [
          'Matériel minimal : 8 cœurs CPU, 32 Go de RAM, Docker, Docker Compose et Bash ([README](https://github.com/dataelement/bisheng#readme)).',
          'Nombreux services : le déploiement par défaut démarre notamment MySQL, Redis, MinIO, OpenFGA, Elasticsearch et Milvus.',
          'Tags de version différents : le 25 décembre, le [modèle d’images de la branche main](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) désignait la préversion 3.2.0-alpha2, et celui du tag 3.1.3 désignait la 3.1.1. Lisez les tags dans docker/.env.',
          'Historique de sécurité : trois [avis critiques](https://github.com/dataelement/bisheng/security/advisories) d’exécution de code à distance ont été publiés le 23 décembre 2026. Ils visent les versions antérieures à 1.0.0 et indiquent 1.0.0 comme version corrigée ; une ancienne installation doit être mise à jour.',
          'Serveurs ARM64 : le modèle demande d’ajouter -arm64 aux cinq tags d’images BISHENG.',
        ],
        note: 'Lu le 25 décembre 2026. Ces fichiers changent souvent, revérifiez-les.',
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que BISHENG ?',
        content: [
          '**BISHENG est une plateforme dans le navigateur qui réunit des agents, un éditeur de workflows et une base de connaissances partagée.** Un mode tâche part d’un objectif, le découpe en étapes et peut livrer des fichiers Word, Excel, PowerPoint, HTML ou Markdown.',
          'Les espaces de connaissances répondent avec un lien vers le passage cité, et l’accès s’accorde par personne, service ou groupe. Selon le README, l’éditeur gère boucles, branches parallèles, traitements par lot et pauses pour une saisie humaine.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**La plateforme s’installe avec Docker depuis le dépôt ; le client de bureau a son propre installateur.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Plateforme (serveur)',
            'Comment l’obtenir': '`git clone`, puis `bash docker/install.sh`',
          },
          {
            Option: 'Première connexion',
            'Comment l’obtenir': 'Port 3001 ; le premier inscrit est admin',
          },
          {
            Option: 'Client de bureau',
            'Comment l’obtenir': '[Versions BISHENG Desktop](https://github.com/dataelement/bisheng-desktop/releases) : Mac, Windows',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[bisheng.ai](https://www.bisheng.ai)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/dataelement/bisheng)',
          },
        ],
        note: 'Il faut un terminal et quelqu’un capable d’administrer un serveur. Le client de bureau se connecte à une plateforme BISHENG ; pour les particuliers, le README renvoie vers l’application distincte DSH Desktop.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Le minimum publié concerne la plateforme, pas le modèle de langage.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'CPU',
            'Ce que disent les sources': '8 cœurs ou plus',
          },
          {
            'Élément': 'RAM',
            'Ce que disent les sources': '32 Go ou plus',
          },
          {
            'Élément': 'Logiciels',
            'Ce que disent les sources': 'Docker, Docker Compose (V2 conseillé), Bash',
          },
          {
            'Élément': 'Services',
            'Ce que disent les sources': 'MySQL, Redis, MinIO, OpenFGA, Elasticsearch, Milvus',
          },
          {
            'Élément': 'En option',
            'Ce que disent les sources': 'OnlyOffice, service de fine-tuning',
          },
          {
            'Élément': 'Modèle',
            'Ce que disent les sources': 'Votre serveur ou un compte fournisseur',
          },
        ],
        note: 'Le README n’indique aucun minimum de disque ni de carte graphique.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que les sources confirment',
        content: [
          '**Chaque point vient du README et n’a pas été testé.**',
        ],
        items: [
          '**Agent de tâches :** planifie les étapes, lance des sous-agents en parallèle et demande les informations manquantes.',
          '**Compétences :** quatre lots intégrés pour Word, Excel, PowerPoint et rapports HTML, plus des imports.',
          '**Éditeur de workflows :** un seul cadre pour conversations et automatisation, avec boucles et lots.',
          '**Espaces de connaissances :** dossiers, tags, droits par espace, dossier ou fichier, réponses sourcées.',
          '**Administration :** rôles, validations, journaux d’audit, SSO/LDAP et clés API à droits limités.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Vous hébergez la plateforme : elle stocke fichiers et conversations sur votre serveur ; ce qui en sort dépend des services branchés et du logiciel lui-même, qui n’a pas été inspecté.** Un fournisseur de modèle cloud reçoit le contenu de chaque requête ; un serveur de modèles local évite cette étape.',
          'Selon le README, la plateforme enregistre le contenu des conversations et les journaux système à des fins d’audit : dites aux utilisateurs qui peut les lire. PromptQuorum n’a trouvé aucune politique de confidentialité et n’a pas vérifié ce que le logiciel envoie ailleurs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces points reposent sur la documentation de l’éditeur ; aucun trafic réseau n’a été inspecté.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Pour qui ce n’est pas adapté, et points ouverts',
        items: [
          '**Particuliers** et ordinateurs portables : mauvais choix à cause des exigences serveur.',
          '**Fonctions commerciales :** les tableaux de bord d’usage préconfigurés sont réservés à l’édition commerciale.',
          '**Documentation :** le wiki lié est hébergé sur Feishu et une partie du contenu est d’abord en chinois.',
          '**Non vérifié :** effort de mise à jour, performances et qualité des modèles d’analyse de documents.',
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
            Application: '[FastGPT](/fr/power-local-llm/fastgpt-review)',
            Plateformes: 'Web, Linux, Mac, Win',
            'Prix / licence': 'Freemium / Apache-2.0+',
            'Différence principale': 'Plateforme de connaissances et workflows, licence avec conditions',
          },
          {
            Application: '[MaxKB](/fr/power-local-llm/maxkb-review)',
            Plateformes: 'Web, Linux',
            'Prix / licence': 'Freemium / GPL-3.0',
            'Différence principale': 'Plateforme de questions-réponses sur une base de connaissances',
          },
          {
            Application: '[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)',
            Plateformes: 'Web, Linux',
            'Prix / licence': 'Freemium / mod. Apache',
            'Différence principale': 'Créateur d’apps et de workflows, licence modifiée',
          },
          {
            Application: '[WeKnora](/fr/power-local-llm/weknora-review)',
            Plateformes: 'Self-hosted',
            'Prix / licence': 'Free / MIT',
            'Différence principale': 'Axé recherche et wiki, sous licence MIT simple',
          },
        ],
        note: 'Choisissez selon la tâche et la licence ; aucun de ces outils n’a été comparé en test à BISHENG.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'BISHENG est-il gratuit ?',
            a: 'Le dépôt est sous Apache-2.0. Une édition commerciale existe, sans prix dans les sources lues.',
          },
          {
            q: 'Existe-t-il une application de bureau ?',
            a: 'Oui, BISHENG Desktop propose des installateurs Mac et Windows et s’utilise avec une plateforme BISHENG.',
          },
          {
            q: 'Quelle version installer ?',
            a: 'Préférez une version stable à une alpha et vérifiez les tags d’images dans docker/.env avant de démarrer.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'BISHENG convient aux équipes capables d’exploiter un serveur à plusieurs services et qui veulent agents, workflows et connaissances à droits contrôlés au même endroit. Pour une seule personne ou une petite machine, c’est trop lourd. Vérifiez d’abord la version d’image désignée par votre copie du dépôt.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[BISHENG repository and README](https://github.com/dataelement/bisheng) — fonctions, prérequis et installation.',
          '[BISHENG releases](https://github.com/dataelement/bisheng/releases) — version et date.',
          '[docker/.env.example](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) — tags d’images de la branche main.',
          '[Model provider list in the source code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py) — fournisseurs de modèles pris en charge.',
          '[Security advisories](https://github.com/dataelement/bisheng/security/advisories) — vulnérabilités publiées et versions touchées.',
          '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases) — installateurs de bureau.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[FastGPT](/fr/power-local-llm/fastgpt-review) — une autre plateforme de connaissances auto-hébergée.',
          '[MaxKB](/fr/power-local-llm/maxkb-review) — des réponses sur vos documents, hébergées chez vous.',
          '[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) — un créateur d’apps et de workflows.',
          '[WeKnora](/fr/power-local-llm/weknora-review) — plateforme de recherche et de wiki.',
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
    title: 'BISHENG necesita 32 GB de RAM: revisa tu servidor',
    seoTitle: 'BISHENG necesita 32 GB de RAM: revisa tu servidor',
    intro: 'BISHENG es una plataforma de agentes de código abierto para empresas, publicada por DataElem bajo licencia Apache-2.0 en [GitHub](https://github.com/dataelement/bisheng), con sitio propio en [bisheng.ai](https://www.bisheng.ai). Esta reseña se basa en el repositorio, sus versiones y archivos de configuración, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado BISHENG.',
    metaDescription: 'BISHENG es una plataforma abierta de agentes y conocimiento. Pide 8 núcleos, 32 GB de RAM y una pila Docker con varios servicios. Qué revisar antes.',
    twitterDescription: 'BISHENG es una plataforma de agentes Apache-2.0 que exige un servidor de verdad: 8 núcleos, 32 GB de RAM y Docker.',
    audience: 'Equipos que quieren alojar su propia plataforma de agentes y conocimiento y necesitan resolver antes las dudas de servidor, instalación y datos.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña BISHENG',
    targetKeywords: [
      'reseña BISHENG',
      'bisheng ai',
      'bisheng autoalojado',
      'instalar bisheng con docker',
      'requisitos de bisheng',
      'plataforma de agentes open source para empresas',
      'dataelement bisheng',
    ],
    current_models_mentioned: [
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Server',
      'Docker host',
    ],
    leadAnswerBlock: '**BISHENG es una plataforma autoalojada para agentes, flujos de trabajo y bases de conocimiento de equipo.** **Es un producto de servidor, no una descarga de escritorio: prevé ante todo 32 GB de RAM y una pila Docker.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona BISHENG con modelos locales?',
        answer: 'El código fuente enumera Ollama, Xinference, llama.cpp, vLLM y servidores compatibles con OpenAI como proveedores de modelos ([código](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py)). Los modelos necesitan hardware propio además de la plataforma.',
        bullets: [
          'Versión estable 3.1.3, publicada el 23 de diciembre de 2026.',
          'Mínimo 8 núcleos de CPU y 32 GB de RAM.',
          'Apache-2.0; algunos paneles son solo comerciales.',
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
        label: 'Antes de instalar BISHENG',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es BISHENG?',
        anchor: 'what-is',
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
        label: 'Lo que confirman las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Quién no debería usarlo y puntos abiertos',
        anchor: 'limits',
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
            text: 'BISHENG es una plataforma web que alojas tú para crear agentes y flujos y compartir conocimiento con tu equipo.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas una vez en un servidor, conectas un modelo y tus compañeros la usan en el navegador o en la app de escritorio.',
          },
        ],
        items: [
          'Descripción del fabricante: plataforma empresarial de agentes, completa y de código abierto.',
          'Última versión estable: [3.1.3](https://github.com/dataelement/bisheng/releases); junto a ella hay una alfa 3.2.0.',
          'Editor de flujos, agente de tareas, espacios de conocimiento con citas y permisos hasta el archivo.',
          'En las fuentes leídas no aparece precio de la edición comercial.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en documentos y código publicados. PromptQuorum no ha ejecutado BISHENG y no evalúa calidad ni estabilidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar BISHENG',
        content: '**Revisa el servidor y las etiquetas de imagen antes de lanzar el instalador.**',
        items: [
          'Mínimo de hardware: 8 núcleos de CPU, 32 GB de RAM, Docker, Docker Compose y Bash ([README](https://github.com/dataelement/bisheng#readme)).',
          'Muchos servicios: el despliegue por defecto arranca, entre otros, MySQL, Redis, MinIO, OpenFGA, Elasticsearch y Milvus.',
          'Las etiquetas de versión difieren: el 25 de diciembre la [plantilla de imágenes de la rama main](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) indicaba la versión preliminar 3.2.0-alpha2, y la del tag 3.1.3 indicaba la 3.1.1. Lee las etiquetas en docker/.env.',
          'Historial de seguridad: el 23 de diciembre de 2026 se publicaron tres [avisos críticos](https://github.com/dataelement/bisheng/security/advisories) de ejecución remota de código. Afectan a versiones anteriores a 1.0.0 y dan la 1.0.0 como corregida; una instalación antigua debe actualizarse.',
          'Servidores ARM64: la plantilla pide añadir -arm64 a las cinco etiquetas de imagen de BISHENG.',
        ],
        note: 'Leído el 25 de diciembre de 2026. Estos archivos cambian a menudo; vuelve a revisarlos.',
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es BISHENG?',
        content: [
          '**BISHENG es una plataforma en el navegador que une agentes, un editor de flujos y una base de conocimiento compartida.** Un modo de tareas toma un objetivo, lo divide en pasos y puede entregar archivos Word, Excel, PowerPoint, HTML o Markdown.',
          'Los espacios de conocimiento responden enlazando el pasaje citado, y el acceso se concede por persona, departamento o grupo. Según el README, el editor admite bucles, ramas paralelas, ejecuciones por lotes y pausas para que intervenga una persona.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La plataforma se instala con Docker desde el repositorio; el cliente de escritorio tiene su propio instalador.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Plataforma (servidor)',
            'Cómo conseguirlo': '`git clone` y luego `bash docker/install.sh`',
          },
          {
            'Opción': 'Primer acceso',
            'Cómo conseguirlo': 'Puerto 3001; el primer usuario es admin',
          },
          {
            'Opción': 'Cliente de escritorio',
            'Cómo conseguirlo': '[Versiones de BISHENG Desktop](https://github.com/dataelement/bisheng-desktop/releases): Mac, Windows',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[bisheng.ai](https://www.bisheng.ai)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/dataelement/bisheng)',
          },
        ],
        note: 'Hace falta una terminal y alguien que sepa administrar un servidor. El cliente de escritorio se conecta a una plataforma BISHENG; para particulares, el README remite a la app aparte DSH Desktop.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**El mínimo publicado cubre la plataforma, no el modelo de lenguaje.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'CPU',
            'Lo que dicen las fuentes': '8 núcleos o más',
          },
          {
            Elemento: 'RAM',
            'Lo que dicen las fuentes': '32 GB o más',
          },
          {
            Elemento: 'Software',
            'Lo que dicen las fuentes': 'Docker, Docker Compose (se aconseja V2), Bash',
          },
          {
            Elemento: 'Servicios',
            'Lo que dicen las fuentes': 'MySQL, Redis, MinIO, OpenFGA, Elasticsearch, Milvus',
          },
          {
            Elemento: 'Opcional',
            'Lo que dicen las fuentes': 'OnlyOffice, servicio de fine-tuning',
          },
          {
            Elemento: 'Modelo',
            'Lo que dicen las fuentes': 'Tu servidor o una cuenta de proveedor',
          },
        ],
        note: 'El README no indica mínimo de disco ni de tarjeta gráfica.',
      },
      features: {
        id: 'key-features',
        title: 'Lo que confirman las fuentes',
        content: [
          '**Cada punto procede del README y no se ha probado.**',
        ],
        items: [
          '**Agente de tareas:** planifica pasos, lanza subagentes en paralelo y pide la información que falta.',
          '**Skills:** cuatro paquetes incluidos para Word, Excel, PowerPoint e informes HTML, más importaciones.',
          '**Editor de flujos:** un mismo marco para chats y automatización, con bucles y lotes.',
          '**Espacios de conocimiento:** carpetas, etiquetas, permisos por espacio, carpeta o archivo y respuestas citadas.',
          '**Administración:** roles, aprobaciones, registros de auditoría, SSO/LDAP y claves API con permisos limitados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Tú alojas la plataforma, así que guarda archivos y chats en tu servidor; lo que sale de él depende de los servicios que conectes y del propio software, que no se inspeccionó.** Un proveedor de modelos en la nube recibe el contenido de cada petición; un servidor de modelos local evita ese paso.',
          'Según el README, la plataforma registra el contenido de las conversaciones y los registros del sistema para auditoría: avisa a los usuarios de quién puede leerlos. PromptQuorum no encontró política de privacidad y no comprobó qué envía el software a otros sitios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estos puntos se basan en la documentación del fabricante; no se inspeccionó tráfico de red.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Quién no debería usarlo y puntos abiertos',
        items: [
          '**Usuarios individuales** y portátiles: mala opción por los requisitos de servidor.',
          '**Funciones comerciales:** los paneles de uso preconfigurados solo están en la edición comercial.',
          '**Documentación:** la wiki enlazada está en Feishu y parte del material aparece primero en chino.',
          '**Sin comprobar:** esfuerzo de actualización, rendimiento y calidad de los modelos de análisis de documentos.',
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
          'Diferencia clave',
        ],
        rows: [
          {
            'Aplicación': '[FastGPT](/es/power-local-llm/fastgpt-review)',
            Plataformas: 'Web, Linux, Mac, Win',
            'Precio / licencia': 'Freemium / Apache-2.0+',
            'Diferencia clave': 'Plataforma de conocimiento y flujos; su licencia añade condiciones',
          },
          {
            'Aplicación': '[MaxKB](/es/power-local-llm/maxkb-review)',
            Plataformas: 'Web, Linux',
            'Precio / licencia': 'Freemium / GPL-3.0',
            'Diferencia clave': 'Plataforma de preguntas sobre documentos',
          },
          {
            'Aplicación': '[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)',
            Plataformas: 'Web, Linux',
            'Precio / licencia': 'Freemium / mod. Apache',
            'Diferencia clave': 'Creador de apps y flujos con licencia modificada',
          },
          {
            'Aplicación': '[WeKnora](/es/power-local-llm/weknora-review)',
            Plataformas: 'Self-hosted',
            'Precio / licencia': 'Free / MIT',
            'Diferencia clave': 'Centrado en recuperación y wiki, con licencia MIT',
          },
        ],
        note: 'Elige según la tarea y la licencia; ninguno se ha probado frente a BISHENG.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis BISHENG?',
            a: 'El repositorio es Apache-2.0. Existe una edición comercial sin precio en las fuentes leídas.',
          },
          {
            q: '¿Hay app de escritorio?',
            a: 'Sí, BISHENG Desktop tiene instaladores para Mac y Windows y está pensada para usarse con una plataforma BISHENG.',
          },
          {
            q: '¿Qué versión conviene instalar?',
            a: 'Usa una versión estable en lugar de una alfa y confirma las etiquetas de imagen en docker/.env antes de arrancar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'BISHENG encaja en equipos capaces de operar un servidor con varios servicios que quieren agentes, flujos y conocimiento con permisos en un solo lugar. Para una persona o un equipo pequeño resulta demasiado pesado. Antes, comprueba qué versión de imagen indica tu copia del repositorio.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[BISHENG repository and README](https://github.com/dataelement/bisheng) — funciones, requisitos e instalación.',
          '[BISHENG releases](https://github.com/dataelement/bisheng/releases) — versión y fecha.',
          '[docker/.env.example](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) — etiquetas de imagen en la rama main.',
          '[Model provider list in the source code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py) — proveedores de modelos admitidos.',
          '[Security advisories](https://github.com/dataelement/bisheng/security/advisories) — vulnerabilidades publicadas y versiones afectadas.',
          '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases) — instaladores de escritorio.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[FastGPT](/es/power-local-llm/fastgpt-review) — otra plataforma de conocimiento autoalojada.',
          '[MaxKB](/es/power-local-llm/maxkb-review) — respuestas sobre tu base de conocimiento, alojada por ti.',
          '[Dify](/es/power-local-llm/dify-ai-workflow-builder-review) — un creador de apps y flujos.',
          '[WeKnora](/es/power-local-llm/weknora-review) — plataforma de recuperación y wiki.',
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
    title: 'BISHENG exige 32 GB de RAM: confira seu servidor',
    seoTitle: 'BISHENG exige 32 GB de RAM: confira seu servidor',
    intro: 'O BISHENG é uma plataforma de agentes de código aberto para empresas, publicada pela DataElem sob licença Apache-2.0 no [GitHub](https://github.com/dataelement/bisheng), com site próprio em [bisheng.ai](https://www.bisheng.ai). Esta análise se baseia no repositório, nas versões e nos arquivos de configuração, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o BISHENG.',
    metaDescription: 'O BISHENG é uma plataforma aberta de agentes e conhecimento. Pede 8 núcleos, 32 GB de RAM e uma pilha Docker com vários serviços. O que conferir antes.',
    twitterDescription: 'O BISHENG é uma plataforma de agentes Apache-2.0 que exige um servidor de verdade: 8 núcleos, 32 GB de RAM e Docker.',
    audience: 'Equipes que querem hospedar a própria plataforma de agentes e conhecimento e precisam resolver antes as dúvidas de servidor, instalação e dados.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise BISHENG',
    targetKeywords: [
      'análise BISHENG',
      'bisheng ai',
      'bisheng auto-hospedado',
      'instalar bisheng com docker',
      'requisitos do bisheng',
      'plataforma de agentes open source para empresas',
      'dataelement bisheng',
    ],
    current_models_mentioned: [
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Server',
      'Docker host',
    ],
    leadAnswerBlock: '**O BISHENG é uma plataforma auto-hospedada para agentes, fluxos de trabalho e bases de conhecimento de equipe.** **É um produto de servidor, não um programa de desktop: planeje antes de tudo 32 GB de RAM e uma pilha Docker.**',
    quickAnswerTop: {
      pt: {
        question: 'O BISHENG funciona com modelos locais?',
        answer: 'O código-fonte lista Ollama, Xinference, llama.cpp, vLLM e servidores compatíveis com OpenAI como provedores de modelos ([código](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py)). Os modelos precisam de hardware próprio além da plataforma.',
        bullets: [
          'Versão estável 3.1.3, publicada em 23 de dezembro de 2026.',
          'Mínimo de 8 núcleos de CPU e 32 GB de RAM.',
          'Apache-2.0; alguns painéis são apenas comerciais.',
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
        label: 'Antes de instalar o BISHENG',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o BISHENG?',
        anchor: 'what-is',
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
        label: 'O que as fontes confirmam',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Quem deve evitar e pontos em aberto',
        anchor: 'limits',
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
            text: 'O BISHENG é uma plataforma web que você hospeda para criar agentes e fluxos e compartilhar conhecimento com a equipe.',
          },
          {
            type: 'plain-terms',
            text: 'Você a instala uma vez em um servidor, conecta um modelo e os colegas usam no navegador ou no aplicativo de desktop.',
          },
        ],
        items: [
          'Descrição do fabricante: plataforma empresarial de agentes, completa e de código aberto.',
          'Última versão estável: [3.1.3](https://github.com/dataelement/bisheng/releases); ao lado dela há uma alfa 3.2.0.',
          'Editor de fluxos, agente de tarefas, espaços de conhecimento com citações e permissões até o arquivo.',
          'As fontes lidas não trazem preço da edição comercial.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em documentos e código publicados. O PromptQuorum não executou o BISHENG e não avalia qualidade nem estabilidade.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o BISHENG',
        content: '**Confira o servidor e as tags de imagem antes de rodar o instalador.**',
        items: [
          'Mínimo de hardware: 8 núcleos de CPU, 32 GB de RAM, Docker, Docker Compose e Bash ([README](https://github.com/dataelement/bisheng#readme)).',
          'Muitos serviços: a implantação padrão sobe, entre outros, MySQL, Redis, MinIO, OpenFGA, Elasticsearch e Milvus.',
          'As tags de versão divergem: em 25 de dezembro, o [modelo de imagens da branch main](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) indicava a pré-versão 3.2.0-alpha2, e o da tag 3.1.3 indicava a 3.1.1. Leia as tags em docker/.env.',
          'Histórico de segurança: em 23 de dezembro de 2026 foram publicados três [alertas críticos](https://github.com/dataelement/bisheng/security/advisories) de execução remota de código. Eles atingem versões anteriores à 1.0.0 e indicam a 1.0.0 como corrigida; instalações antigas precisam ser atualizadas.',
          'Servidores ARM64: o modelo pede acrescentar -arm64 às cinco tags de imagem do BISHENG.',
        ],
        note: 'Lido em 25 de dezembro de 2026. Esses arquivos mudam com frequência; confira de novo.',
      },
      overview: {
        id: 'what-is',
        title: 'O que é o BISHENG?',
        content: [
          '**O BISHENG é uma plataforma no navegador que reúne agentes, um editor de fluxos e uma base de conhecimento compartilhada.** Um modo de tarefas recebe um objetivo, divide em etapas e pode entregar arquivos Word, Excel, PowerPoint, HTML ou Markdown.',
          'Os espaços de conhecimento respondem com link para o trecho citado, e o acesso é concedido por pessoa, departamento ou grupo. Segundo o README, o editor aceita laços, ramos paralelos, execuções em lote e pausas para entrada humana.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A plataforma é instalada com Docker a partir do repositório; o cliente de desktop tem instalador próprio.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Plataforma (servidor)',
            'Como obter': '`git clone` e depois `bash docker/install.sh`',
          },
          {
            'Opção': 'Primeiro acesso',
            'Como obter': 'Porta 3001; o primeiro usuário vira admin',
          },
          {
            'Opção': 'Cliente de desktop',
            'Como obter': '[Versões do BISHENG Desktop](https://github.com/dataelement/bisheng-desktop/releases): Mac, Windows',
          },
          {
            'Opção': 'Site',
            'Como obter': '[bisheng.ai](https://www.bisheng.ai)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/dataelement/bisheng)',
          },
        ],
        note: 'É preciso um terminal e alguém capaz de administrar um servidor. O cliente de desktop se conecta a uma plataforma BISHENG; para usuários individuais, o README indica o aplicativo separado DSH Desktop.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O mínimo publicado cobre a plataforma, não o modelo de linguagem.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'CPU',
            'O que dizem as fontes': '8 núcleos ou mais',
          },
          {
            Item: 'RAM',
            'O que dizem as fontes': '32 GB ou mais',
          },
          {
            Item: 'Software',
            'O que dizem as fontes': 'Docker, Docker Compose (V2 indicado), Bash',
          },
          {
            Item: 'Serviços',
            'O que dizem as fontes': 'MySQL, Redis, MinIO, OpenFGA, Elasticsearch, Milvus',
          },
          {
            Item: 'Opcional',
            'O que dizem as fontes': 'OnlyOffice, serviço de fine-tuning',
          },
          {
            Item: 'Modelo',
            'O que dizem as fontes': 'Seu servidor ou uma conta de provedor',
          },
        ],
        note: 'O README não informa mínimo de disco nem de placa de vídeo.',
      },
      features: {
        id: 'key-features',
        title: 'O que as fontes confirmam',
        content: [
          '**Cada item vem do README e não foi testado.**',
        ],
        items: [
          '**Agente de tarefas:** planeja etapas, dispara subagentes em paralelo e pergunta o que falta.',
          '**Skills:** quatro pacotes incluídos para Word, Excel, PowerPoint e relatórios HTML, além de importações.',
          '**Editor de fluxos:** uma única estrutura para conversas e automação, com laços e lotes.',
          '**Espaços de conhecimento:** pastas, tags, permissões por espaço, pasta ou arquivo e respostas com fontes.',
          '**Administração:** papéis, aprovações, logs de auditoria, SSO/LDAP e chaves de API com direitos limitados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Você hospeda a plataforma, então ela guarda arquivos e conversas no seu servidor; o que sai dele depende dos serviços conectados e do próprio software, que não foi inspecionado.** Um provedor de modelo na nuvem recebe o conteúdo de cada solicitação; um servidor de modelos local evita essa etapa.',
          'Segundo o README, a plataforma registra o conteúdo das conversas e logs do sistema para auditoria: avise os usuários sobre quem pode lê-los. O PromptQuorum não encontrou política de privacidade e não verificou o que o software envia para fora.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esses pontos se baseiam na documentação do fabricante; o tráfego de rede não foi inspecionado.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Quem deve evitar e pontos em aberto',
        items: [
          '**Usuários individuais** e notebooks: opção ruim por causa dos requisitos de servidor.',
          '**Recursos comerciais:** os painéis de uso prontos são exclusivos da edição comercial.',
          '**Documentação:** a wiki vinculada fica no Feishu e parte do material sai primeiro em chinês.',
          '**Não verificado:** esforço de atualização, desempenho e qualidade dos modelos de análise de documentos.',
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
            Aplicativo: '[FastGPT](/pt/power-local-llm/fastgpt-review)',
            Plataformas: 'Web, Linux, Mac, Win',
            'Preço / licença': 'Freemium / Apache-2.0+',
            'Principal diferença': 'Plataforma de conhecimento e fluxos; licença com condições',
          },
          {
            Aplicativo: '[MaxKB](/pt/power-local-llm/maxkb-review)',
            Plataformas: 'Web, Linux',
            'Preço / licença': 'Freemium / GPL-3.0',
            'Principal diferença': 'Plataforma de perguntas sobre documentos',
          },
          {
            Aplicativo: '[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)',
            Plataformas: 'Web, Linux',
            'Preço / licença': 'Freemium / mod. Apache',
            'Principal diferença': 'Criador de apps e fluxos com licença modificada',
          },
          {
            Aplicativo: '[WeKnora](/pt/power-local-llm/weknora-review)',
            Plataformas: 'Self-hosted',
            'Preço / licença': 'Free / MIT',
            'Principal diferença': 'Foco em recuperação e wiki, sob licença MIT',
          },
        ],
        note: 'Escolha pela tarefa e pela licença; nenhum foi testado contra o BISHENG.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O BISHENG é gratuito?',
            a: 'O repositório é Apache-2.0. Existe uma edição comercial sem preço nas fontes lidas.',
          },
          {
            q: 'Há aplicativo de desktop?',
            a: 'Sim, o BISHENG Desktop tem instaladores para Mac e Windows e é feito para funcionar com uma plataforma BISHENG.',
          },
          {
            q: 'Qual versão instalar?',
            a: 'Use uma versão estável em vez de uma alfa e confira as tags de imagem em docker/.env antes de iniciar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O BISHENG serve a equipes que conseguem operar um servidor com vários serviços e querem agentes, fluxos e conhecimento com permissões em um só lugar. Para uma pessoa ou uma máquina pequena, é pesado demais. Antes, confira qual versão de imagem sua cópia do repositório indica.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[BISHENG repository and README](https://github.com/dataelement/bisheng) — funções, requisitos e instalação.',
          '[BISHENG releases](https://github.com/dataelement/bisheng/releases) — versão e data.',
          '[docker/.env.example](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) — tags de imagem na branch main.',
          '[Model provider list in the source code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py) — provedores de modelos suportados.',
          '[Security advisories](https://github.com/dataelement/bisheng/security/advisories) — vulnerabilidades publicadas e versões afetadas.',
          '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases) — instaladores de desktop.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[FastGPT](/pt/power-local-llm/fastgpt-review) — outra plataforma de conhecimento auto-hospedada.',
          '[MaxKB](/pt/power-local-llm/maxkb-review) — respostas sobre sua base de conhecimento, hospedada por você.',
          '[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) — um criador de apps e fluxos.',
          '[WeKnora](/pt/power-local-llm/weknora-review) — plataforma de recuperação e wiki.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'BISHENGはRAM 32GBが必要：サーバーを先に確認',
    seoTitle: 'BISHENGはRAM 32GBが必要：サーバーを先に確認',
    intro: 'BISHENGは企業向けのオープンソースのエージェント基盤で、DataElemがApache-2.0ライセンスで[GitHub](https://github.com/dataelement/bisheng)に公開し、公式サイト[bisheng.ai](https://www.bisheng.ai)もあります。本レビューはリポジトリ、リリース、設定ファイル（2026年12月25日に確認）に基づきます。PromptQuorumはBISHENGをインストールも検証もしていません。',
    metaDescription: 'BISHENGはオープンソースのエージェント兼ナレッジ基盤です。8コアと32GBのRAM、複数サービスのDocker構成が必要です。導入前の確認点をまとめます。',
    twitterDescription: 'BISHENGはApache-2.0のエージェント基盤。8コア、RAM 32GB、Dockerを備えた本格的なサーバーが必要です。',
    audience: 'エージェントとナレッジの基盤を自社で運用したいが、サーバー、導入、データの点を先に確認したいチーム。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'BISHENG レビュー',
    targetKeywords: [
      'BISHENG レビュー',
      'bisheng ai',
      'bisheng セルフホスト',
      'bisheng docker インストール',
      'bisheng 必要スペック',
      'オープンソース 企業向け エージェント基盤',
      'dataelement bisheng',
    ],
    current_models_mentioned: [
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Server',
      'Docker host',
    ],
    leadAnswerBlock: '**BISHENGは、エージェント、ワークフロー、チームのナレッジベースを自社で運用する基盤です。** **デスクトップアプリではなくサーバー製品なので、まずRAM 32GBとDocker構成を用意する必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'BISHENGはローカルモデルで動きますか？',
        answer: 'ソースコードにはモデル提供元としてOllama、Xinference、llama.cpp、vLLM、OpenAI互換サーバーが挙げられています（[コード](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py)）。モデルには基盤とは別のハードウェアが必要です。',
        bullets: [
          '安定版3.1.3は2026年12月23日公開。',
          '最低8コアのCPUと32GBのRAM。',
          'Apache-2.0。一部のダッシュボードは商用版のみ。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'BISHENGをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'BISHENGとは？',
        anchor: 'what-is',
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
        label: '情報源で確認できること',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向かない人と未確認の点',
        anchor: 'limits',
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
            text: 'BISHENGは、エージェントやワークフローを作り、チームで知識を共有するためのセルフホスト型ウェブ基盤です。',
          },
          {
            type: 'plain-terms',
            text: 'サーバーに一度構築してモデルを接続すれば、同僚はブラウザやデスクトップアプリから利用できます。',
          },
        ],
        items: [
          '開発元の説明：企業向けオールインワンのオープンソース・エージェント基盤。',
          '最新の安定版は[3.1.3](https://github.com/dataelement/bisheng/releases)で、3.2.0のアルファ版も公開されています。',
          'ワークフローエディタ、タスクエージェント、引用付きのナレッジ空間、ファイル単位の権限を備えます。',
          '確認した資料には商用版の価格がありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公開された文書とコードに基づきます。PromptQuorumはBISHENGを実行していないため、品質や安定性は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'BISHENGをインストールする前に',
        content: '**インストーラーを実行する前に、サーバーとイメージのタグを確認してください。**',
        items: [
          '最低要件：CPU 8コア、RAM 32GB、Docker、Docker Compose、Bash（[README](https://github.com/dataelement/bisheng#readme)）。',
          'サービスが多い：標準構成ではMySQL、Redis、MinIO、OpenFGA、Elasticsearch、Milvusなどが起動します。',
          'バージョンタグの不一致：12月25日時点で、[mainブランチのイメージ設定](https://github.com/dataelement/bisheng/blob/main/docker/.env.example)はプレリリースの3.2.0-alpha2を指し、3.1.3タグ内の設定は3.1.1を指していました。docker/.envのタグを確認してください。',
          'セキュリティの経緯：2026年12月23日に、遠隔コード実行に関する重大な[勧告](https://github.com/dataelement/bisheng/security/advisories)が3件公開されました。対象は1.0.0より前の版で、1.0.0で修正済みとされています。そのため古い環境は更新が必要です。',
          'ARM64サーバー：設定ファイルは5つのBISHENGイメージのタグに-arm64を付けるよう指示しています。',
        ],
        note: '2026年12月25日に確認した内容です。これらのファイルは頻繁に変わるため、再確認してください。',
      },
      overview: {
        id: 'what-is',
        title: 'BISHENGとは？',
        content: [
          '**BISHENGは、エージェント、ワークフローエディタ、共有ナレッジベースをまとめたブラウザ型の基盤です。** タスクモードは目標を手順に分割し、Word、Excel、PowerPoint、HTML、Markdownのファイルを出力できます。',
          'ナレッジ空間は引用箇所へのリンク付きで回答し、アクセス権は個人、部署、グループ単位で付与できます。READMEによると、エディタはループ、並列分岐、一括実行、人の入力待ちに対応します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**基盤はリポジトリからDockerで導入します。デスクトップクライアントは別のインストーラーです。**',
        ],
        columns: [
          '項目',
          '入手先・手順',
        ],
        rows: [
          {
            '項目': '基盤（サーバー）',
            '入手先・手順': '`git clone`の後に`bash docker/install.sh`',
          },
          {
            '項目': '初回ログイン',
            '入手先・手順': 'ポート3001。最初の登録者が管理者',
          },
          {
            '項目': 'デスクトップ版',
            '入手先・手順': '[BISHENG Desktopのリリース](https://github.com/dataelement/bisheng-desktop/releases)：Mac、Windows',
          },
          {
            '項目': '公式サイト',
            '入手先・手順': '[bisheng.ai](https://www.bisheng.ai)',
          },
          {
            '項目': 'ソースコード',
            '入手先・手順': '[GitHub](https://github.com/dataelement/bisheng)',
          },
        ],
        note: 'ターミナル操作と、サーバーを運用できる担当者が必要です。デスクトップ版はBISHENG基盤に接続して使います。個人利用者には、READMEは別アプリのDSH Desktopを案内しています。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要な環境',
        content: [
          '**公開されている最低要件は基盤のもので、言語モデル分は含みません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'CPU',
            '情報源の記載': '8コア以上',
          },
          {
            '項目': 'RAM',
            '情報源の記載': '32GB以上',
          },
          {
            '項目': 'ソフトウェア',
            '情報源の記載': 'Docker、Docker Compose（V2推奨）、Bash',
          },
          {
            '項目': 'サービス',
            '情報源の記載': 'MySQL、Redis、MinIO、OpenFGA、Elasticsearch、Milvus',
          },
          {
            '項目': '任意',
            '情報源の記載': 'OnlyOffice、ファインチューニング用サービス',
          },
          {
            '項目': 'モデル',
            '情報源の記載': '自前のサーバーか提供元のアカウント',
          },
        ],
        note: 'READMEにはディスク容量やGPUの最低要件は書かれていません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できること',
        content: [
          '**以下はいずれもREADMEの記載で、検証していません。**',
        ],
        items: [
          '**タスクエージェント：** 手順を計画し、サブエージェントを並列実行し、不足情報は利用者に尋ねます。',
          '**スキル：** Word、Excel、PowerPoint、HTMLレポート用の4種を内蔵し、追加取り込みも可能です。',
          '**ワークフローエディタ：** 対話と自動化を一つの仕組みで扱い、ループや一括実行に対応します。',
          '**ナレッジ空間：** フォルダ、タグ、空間・フォルダ・ファイル単位の権限、引用付き回答。',
          '**管理：** ロール、承認、監査ログ、SSO/LDAP、権限を絞ったAPIキー。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**基盤は自社で運用するため、ファイルや会話は自社サーバーに保存されます。外部に何が出るかは、接続するサービスとソフトウェア自体に左右され、後者は調査していません。** クラウドのモデル提供元にはリクエストの内容が届きます。ローカルのモデルサーバーならこの経路はありません。',
          'READMEによると、会話内容とシステムログが監査用に記録されます。誰が閲覧できるかを利用者に伝えてください。PromptQuorumはプライバシーポリシーを確認できず、ソフトウェアが外部に何を送るかも調べていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の文書に基づくもので、通信内容は調査していません。',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '向かない人と未確認の点',
        items: [
          '**個人利用**やノートPCには、サーバー要件の面で向きません。',
          '**商用機能：** あらかじめ用意された利用状況ダッシュボードは商用版のみです。',
          '**ドキュメント：** 案内されているWikiはFeishu上にあり、中国語が先行する部分があります。',
          '**未確認：** 更新の手間、性能、文書解析モデルの品質。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[FastGPT](/ja/power-local-llm/fastgpt-review)',
            '対応環境': 'Web, Linux, Mac, Win',
            '価格・ライセンス': 'Freemium / Apache-2.0+',
            '主な違い': 'ナレッジとワークフローの基盤。ライセンスに追加条件',
          },
          {
            'アプリ': '[MaxKB](/ja/power-local-llm/maxkb-review)',
            '対応環境': 'Web, Linux',
            '価格・ライセンス': 'Freemium / GPL-3.0',
            '主な違い': '知識ベースへの質問応答の基盤',
          },
          {
            'アプリ': '[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)',
            '対応環境': 'Web, Linux',
            '価格・ライセンス': 'Freemium / mod. Apache',
            '主な違い': 'アプリ・ワークフロー作成ツール。改変ライセンス',
          },
          {
            'アプリ': '[WeKnora](/ja/power-local-llm/weknora-review)',
            '対応環境': 'Self-hosted',
            '価格・ライセンス': 'Free / MIT',
            '主な違い': '検索とWikiが中心。MITライセンス',
          },
        ],
        note: '用途とライセンス条件で選んでください。BISHENGと比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'BISHENGは無料ですか？',
            a: 'リポジトリはApache-2.0です。商用版がありますが、確認した資料に価格はありません。',
          },
          {
            q: 'デスクトップアプリはありますか？',
            a: 'はい。BISHENG DesktopにはMacとWindows用のインストーラーがあり、BISHENG基盤と組み合わせて使います。',
          },
          {
            q: 'どのバージョンを入れるべきですか？',
            a: 'アルファ版より安定版を選び、起動前にdocker/.envのイメージタグを確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'BISHENGは、複数サービスのサーバーを運用でき、エージェント、ワークフロー、権限付きナレッジを一か所にまとめたいチームに向きます。個人や小型のマシンには重すぎます。導入前に、手元のリポジトリがどの版のイメージを指すかを確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[BISHENG repository and README](https://github.com/dataelement/bisheng) — 機能、要件、導入手順。',
          '[BISHENG releases](https://github.com/dataelement/bisheng/releases) — 版と日付。',
          '[docker/.env.example](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) — mainブランチのイメージタグ。',
          '[Model provider list in the source code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py) — 対応するモデル提供元。',
          '[Security advisories](https://github.com/dataelement/bisheng/security/advisories) — 公開された脆弱性と対象版。',
          '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases) — デスクトップ版のインストーラー。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[FastGPT](/ja/power-local-llm/fastgpt-review) — 別のセルフホスト型ナレッジ基盤。',
          '[MaxKB](/ja/power-local-llm/maxkb-review) — 自前で運用する知識ベースの回答システム。',
          '[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review) — アプリとワークフローの作成ツール。',
          '[WeKnora](/ja/power-local-llm/weknora-review) — 検索とWikiの基盤。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ.',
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
    title: 'BISHENG 需要 32GB 内存：先检查服务器',
    seoTitle: 'BISHENG 需要 32GB 内存：先检查服务器',
    intro: 'BISHENG 是面向企业的开源智能体平台，由 DataElem 以 Apache-2.0 许可证发布在 [GitHub](https://github.com/dataelement/bisheng) 上，官网为 [bisheng.ai](https://www.bisheng.ai)。本评测依据仓库、发布记录和配置文件（2026年12月25日查阅）；PromptQuorum 未安装也未测试过 BISHENG。',
    metaDescription: 'BISHENG 是开源的智能体与知识库平台，要求至少 8 核 CPU、32GB 内存，并以多服务的 Docker 方式部署。本文列出安装前需要确认的要点。',
    twitterDescription: 'BISHENG 是 Apache-2.0 智能体平台，需要真正的服务器：8 核、32GB 内存和 Docker。',
    audience: '希望自行部署智能体与知识平台、需要先弄清服务器、安装和数据问题的团队。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'BISHENG 评测',
    targetKeywords: [
      'BISHENG 评测',
      '毕昇 智能体平台',
      'bisheng 私有化部署',
      'bisheng docker 安装',
      'bisheng 配置要求',
      '开源企业级智能体平台',
      'dataelement bisheng',
    ],
    current_models_mentioned: [
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Server',
      'Docker host',
    ],
    leadAnswerBlock: '**BISHENG 是可自行部署的平台，用于智能体、工作流和团队知识库。** **它是服务器产品而不是桌面软件，首先要准备 32GB 内存和一套 Docker 环境。**',
    quickAnswerTop: {
      zh: {
        question: 'BISHENG 能接入本地模型吗？',
        answer: '源代码把 Ollama、Xinference、llama.cpp、vLLM 以及 OpenAI 兼容服务列为模型提供方（[代码](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py)）。模型需要在平台之外单独配备硬件。',
        bullets: [
          '稳定版 3.1.3 于 2026年12月23日发布。',
          '至少 8 核 CPU 和 32GB 内存。',
          'Apache-2.0；部分看板仅商业版提供。',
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
        label: '安装 BISHENG 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'BISHENG 是什么？',
        anchor: 'what-is',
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
        label: '资料可以确认的内容',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '不适合谁，以及未解问题',
        anchor: 'limits',
      },
      {
        label: '同类与替代方案',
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
            text: 'BISHENG 是自行部署的网页平台，用来搭建智能体和工作流，并在团队内共享知识。',
          },
          {
            type: 'plain-terms',
            text: '在服务器上装好一次、接入模型后，同事即可在浏览器或桌面端使用。',
          },
        ],
        items: [
          '开发方的定位：开源的企业级一站式 Agent 平台。',
          '最新稳定版为 [3.1.3](https://github.com/dataelement/bisheng/releases)，同时发布了 3.2.0 的 alpha 版。',
          '包含工作流编辑器、任务智能体、带引用的知识空间，以及细到单个文件的权限。',
          '查阅的资料中没有商业版价格。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据公开文档和代码整理。PromptQuorum 未运行过 BISHENG，不对质量和稳定性作评价。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 BISHENG 之前',
        content: '**运行安装脚本前，请先确认服务器配置和镜像版本号。**',
        items: [
          '最低要求：8 核 CPU、32GB 内存、Docker、Docker Compose 和 Bash（[README](https://github.com/dataelement/bisheng#readme)）。',
          '服务众多：默认部署会启动 MySQL、Redis、MinIO、OpenFGA、Elasticsearch、Milvus 等组件。',
          '版本标签不一致：12月25日时，[main 分支的镜像模板](https://github.com/dataelement/bisheng/blob/main/docker/.env.example)指向预发布版 3.2.0-alpha2，而 3.1.3 标签内的模板指向 3.1.1。请查看 docker/.env 中的标签。',
          '安全记录：2026年12月23日公开了三条严重级别的远程代码执行[安全公告](https://github.com/dataelement/bisheng/security/advisories)，涉及 1.0.0 之前的版本，并标明 1.0.0 已修复，旧部署应当升级。',
          'ARM64 服务器：模板要求在五个 BISHENG 镜像标签后加 -arm64。',
        ],
        note: '2026年12月25日查阅。这些文件经常变动，请再次核对。',
      },
      overview: {
        id: 'what-is',
        title: 'BISHENG 是什么？',
        content: [
          '**BISHENG 是浏览器端平台，把智能体、工作流编辑器和共享知识库结合在一起。** 任务模式接收目标后拆分步骤，可以交付 Word、Excel、PowerPoint、HTML 或 Markdown 文件。',
          '知识空间回答问题时会链接到引用段落，访问权限可按个人、部门或用户组授予。README 称工作流编辑器支持循环、并行分支、批量运行和人工介入暂停。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**平台从代码仓库用 Docker 安装；桌面客户端另有安装包。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '平台（服务器）',
            '获取方法': '`git clone` 后运行 `bash docker/install.sh`',
          },
          {
            '项目': '首次登录',
            '获取方法': '端口 3001，首个注册用户为管理员',
          },
          {
            '项目': '桌面客户端',
            '获取方法': '[BISHENG Desktop 发布页](https://github.com/dataelement/bisheng-desktop/releases)：Mac、Windows',
          },
          {
            '项目': '官网',
            '获取方法': '[bisheng.ai](https://www.bisheng.ai)',
          },
          {
            '项目': '源代码',
            '获取方法': '[GitHub](https://github.com/dataelement/bisheng)',
          },
        ],
        note: '安装需要使用终端，并有人能够维护服务器。桌面客户端要连接 BISHENG 平台；对个人用户，README 推荐另一款应用 DSH Desktop。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**公开的最低配置只针对平台本身，不包含语言模型。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': 'CPU',
            '资料说明': '8 核及以上',
          },
          {
            '项目': '内存',
            '资料说明': '32GB 及以上',
          },
          {
            '项目': '软件',
            '资料说明': 'Docker、Docker Compose（建议 V2）、Bash',
          },
          {
            '项目': '服务',
            '资料说明': 'MySQL、Redis、MinIO、OpenFGA、Elasticsearch、Milvus',
          },
          {
            '项目': '可选',
            '资料说明': 'OnlyOffice、微调服务',
          },
          {
            '项目': '模型',
            '资料说明': '自有推理服务器或服务商账号',
          },
        ],
        note: 'README 未给出磁盘空间和显卡的最低要求。',
      },
      features: {
        id: 'key-features',
        title: '资料可以确认的内容',
        content: [
          '**以下内容均来自 README，未经测试。**',
        ],
        items: [
          '**任务智能体：** 规划步骤，并行运行子智能体，缺少信息时向用户提问。',
          '**技能：** 内置 Word、Excel、PPT 和 HTML 报告四个技能包，也可导入其他技能。',
          '**工作流编辑器：** 用一套框架处理对话流程和自动化，支持循环与批量。',
          '**知识空间：** 文件夹、标签，空间、文件夹、文件三级权限，回答附引用。',
          '**管理：** 角色、审批、审计日志、SSO/LDAP，以及权限受限的 API 密钥。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**平台由你部署，文件和对话保存在自己的服务器上；哪些数据会流出，取决于所接入的服务以及软件本身，而软件本身未经检查。** 云端模型服务商会收到每次请求的内容，使用本地模型服务器则不经过这一步。',
          'README 称平台会记录会话内容和系统日志以供审计，应告知用户谁可以查看。PromptQuorum 没有找到隐私政策，也未核查软件向外发送哪些数据。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上依据开发方文档，未检查网络流量。',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '不适合谁，以及未解问题',
        items: [
          '**个人用户**和笔记本电脑不适合，服务器要求较高。',
          '**商业版功能：** 预置的用量统计看板仅商业版提供。',
          '**文档：** 链接的 Wiki 托管在飞书，部分资料以中文为主。',
          '**未核实：** 升级成本、性能以及文档解析模型的质量。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[FastGPT](/zh/power-local-llm/fastgpt-review)',
            '平台': 'Web, Linux, Mac, Win',
            '价格 / 许可证': 'Freemium / Apache-2.0+',
            '主要区别': '知识库与工作流平台，许可证附加条件',
          },
          {
            '应用': '[MaxKB](/zh/power-local-llm/maxkb-review)',
            '平台': 'Web, Linux',
            '价格 / 许可证': 'Freemium / GPL-3.0',
            '主要区别': '知识库问答平台',
          },
          {
            '应用': '[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)',
            '平台': 'Web, Linux',
            '价格 / 许可证': 'Freemium / mod. Apache',
            '主要区别': '应用与工作流搭建工具，许可证经过修改',
          },
          {
            '应用': '[WeKnora](/zh/power-local-llm/weknora-review)',
            '平台': 'Self-hosted',
            '价格 / 许可证': 'Free / MIT',
            '主要区别': '侧重检索与 Wiki，MIT 许可证',
          },
        ],
        note: '请按任务和许可条款选择；以上工具均未与 BISHENG 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'BISHENG 免费吗？',
            a: '代码仓库采用 Apache-2.0。另有商业版，查阅的资料中没有标价。',
          },
          {
            q: '有桌面应用吗？',
            a: '有，BISHENG Desktop 提供 Mac 和 Windows 安装包，需配合 BISHENG 平台使用。',
          },
          {
            q: '应该安装哪个版本？',
            a: '优先使用稳定版而不是 alpha 版，启动前确认 docker/.env 中的镜像标签。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'BISHENG 适合能够维护多服务服务器、希望把智能体、工作流和带权限的知识库放在一处的团队。对个人或小型机器来说过于沉重。安装前请确认本地代码指向哪个版本的镜像。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[BISHENG repository and README](https://github.com/dataelement/bisheng) — 功能、配置要求和安装步骤。',
          '[BISHENG releases](https://github.com/dataelement/bisheng/releases) — 版本与日期。',
          '[docker/.env.example](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) — main 分支中的镜像标签。',
          '[Model provider list in the source code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py) — 支持的模型提供方。',
          '[Security advisories](https://github.com/dataelement/bisheng/security/advisories) — 已公开的漏洞及受影响版本。',
          '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases) — 桌面端安装包。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[FastGPT](/zh/power-local-llm/fastgpt-review) — 另一款可自行部署的知识平台。',
          '[MaxKB](/zh/power-local-llm/maxkb-review) — 自行部署的知识库问答。',
          '[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review) — 应用与工作流搭建工具。',
          '[WeKnora](/zh/power-local-llm/weknora-review) — 检索与 Wiki 平台。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录.',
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
    title: 'BISHENG يتطلب 32GB من RAM: افحص خادمك أولاً',
    seoTitle: 'BISHENG يتطلب 32GB من RAM: افحص خادمك قبل التثبيت',
    intro: 'BISHENG منصة وكلاء مفتوحة المصدر للمؤسسات، تنشرها DataElem برخصة Apache-2.0 على [GitHub](https://github.com/dataelement/bisheng)، ولها موقعها [bisheng.ai](https://www.bisheng.ai). تستند هذه المراجعة إلى المستودع وإصداراته وملفات الإعداد كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum منصة BISHENG ولم يختبرها.',
    metaDescription: 'BISHENG منصة مفتوحة المصدر للوكلاء والمعرفة تتطلب 8 أنوية و32GB من RAM وحزمة Docker بعدة خدمات. تعرّف على ما يجب فحصه قبل التثبيت.',
    twitterDescription: 'BISHENG منصة وكلاء برخصة Apache-2.0 تحتاج إلى خادم حقيقي: 8 أنوية و32GB من RAM وDocker.',
    audience: 'الفرق التي تريد استضافة منصة وكلاء ومعرفة بنفسها وتحتاج إلى حسم أسئلة الخادم والتثبيت والبيانات أولاً.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة BISHENG',
    targetKeywords: [
      'مراجعة BISHENG',
      'bisheng ai',
      'استضافة bisheng ذاتياً',
      'تثبيت bisheng عبر docker',
      'متطلبات bisheng',
      'منصة وكلاء مفتوحة المصدر للمؤسسات',
      'dataelement bisheng',
    ],
    current_models_mentioned: [
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Server',
      'Docker host',
    ],
    leadAnswerBlock: '**BISHENG منصة تستضيفها بنفسك للوكلاء وسير العمل وقواعد المعرفة الجماعية.** **إنها منتج خادم وليست تطبيق سطح مكتب: جهّز قبل كل شيء 32GB من RAM وحزمة Docker.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل BISHENG مع نماذج محلية؟',
        answer: 'يذكر الكود المصدري Ollama وXinference وllama.cpp وvLLM والخوادم المتوافقة مع OpenAI ضمن مزوّدي النماذج ([الكود](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py)). وتحتاج النماذج إلى عتاد خاص بها إضافة إلى المنصة.',
        bullets: [
          'الإصدار المستقر 3.1.3 نُشر في 23 ديسمبر 2026.',
          '8 أنوية CPU و32GB من RAM كحد أدنى.',
          'Apache-2.0؛ وبعض لوحات المتابعة تجارية فقط.',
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
        label: 'قبل تثبيت BISHENG',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو BISHENG؟',
        anchor: 'what-is',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ما تؤكده المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن لا يناسب، ونقاط مفتوحة',
        anchor: 'limits',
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
            text: 'BISHENG منصة ويب تستضيفها لبناء الوكلاء وسير العمل ومشاركة المعرفة مع فريقك.',
          },
          {
            type: 'plain-terms',
            text: 'تجهّزها مرة على خادم وتربط نموذجاً، ثم يستخدمها الزملاء من المتصفح أو من تطبيق سطح المكتب.',
          },
        ],
        items: [
          'وصف المطوّر: منصة وكلاء مؤسسية متكاملة ومفتوحة المصدر.',
          'أحدث إصدار مستقر: [3.1.3](https://github.com/dataelement/bisheng/releases)، وإلى جانبه نسخة ألفا 3.2.0.',
          'محرر سير عمل، ووكيل مهام، ومساحات معرفة باقتباسات، وصلاحيات حتى مستوى الملف.',
          'لم يرد في المصادر المقروءة سعر للنسخة التجارية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مبني على وثائق وكود منشورين. لم يشغّل PromptQuorum منصة BISHENG، لذا لا يقيّم الجودة أو الاستقرار.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت BISHENG',
        content: '**تحقق من الخادم ومن وسوم الصور قبل تشغيل المثبّت.**',
        items: [
          'الحد الأدنى للعتاد: 8 أنوية CPU و32GB من RAM وDocker وDocker Compose وBash ([README](https://github.com/dataelement/bisheng#readme)).',
          'خدمات كثيرة: النشر الافتراضي يشغّل MySQL وRedis وMinIO وOpenFGA وElasticsearch وMilvus وغيرها.',
          'وسوم الإصدارات مختلفة: في 25 ديسمبر كان [قالب الصور في فرع main](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) يشير إلى الإصدار التجريبي 3.2.0-alpha2، بينما يشير القالب داخل وسم 3.1.3 إلى 3.1.1. اقرأ الوسوم في docker/.env.',
          'سجل أمني: نُشرت في 23 ديسمبر 2026 ثلاثة [تنبيهات حرجة](https://github.com/dataelement/bisheng/security/advisories) لتنفيذ كود عن بعد. تخص الإصدارات السابقة لـ 1.0.0 وتذكر أن 1.0.0 أصلحتها، فيجب تحديث أي تثبيت قديم.',
          'خوادم ARM64: يطلب القالب إضافة -arm64 إلى وسوم صور BISHENG الخمس.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026. تتغير هذه الملفات كثيراً، فأعد فحصها.',
      },
      overview: {
        id: 'what-is',
        title: 'ما هو BISHENG؟',
        content: [
          '**BISHENG منصة تعمل في المتصفح تجمع الوكلاء ومحرر سير العمل وقاعدة معرفة مشتركة.** يأخذ وضع المهام هدفاً ويقسمه إلى خطوات، ويمكنه تسليم ملفات Word أو Excel أو PowerPoint أو HTML أو Markdown.',
          'تجيب مساحات المعرفة مع رابط إلى المقطع المقتبس، ويُمنح الوصول حسب الشخص أو القسم أو المجموعة. ووفق ملف README يدعم المحرر الحلقات والفروع المتوازية والتشغيل على دفعات والتوقف لإدخال بشري.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**تُثبّت المنصة عبر Docker من المستودع، ولعميل سطح المكتب مثبّت مستقل.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'المنصة (الخادم)',
            'طريقة الحصول': '`git clone` ثم `bash docker/install.sh`',
          },
          {
            'الخيار': 'أول دخول',
            'طريقة الحصول': 'المنفذ 3001، وأول مسجّل هو المدير',
          },
          {
            'الخيار': 'عميل سطح المكتب',
            'طريقة الحصول': '[إصدارات BISHENG Desktop](https://github.com/dataelement/bisheng-desktop/releases): Mac وWindows',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[bisheng.ai](https://www.bisheng.ai)',
          },
          {
            'الخيار': 'الكود المصدري',
            'طريقة الحصول': '[GitHub](https://github.com/dataelement/bisheng)',
          },
        ],
        note: 'يتطلب ذلك سطر أوامر وشخصاً قادراً على إدارة خادم. يتصل عميل سطح المكتب بمنصة BISHENG، ويوجّه ملف README المستخدمين الأفراد إلى تطبيق DSH Desktop المنفصل.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**الحد الأدنى المنشور يخص المنصة لا النموذج اللغوي.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'CPU',
            'ما تقوله المصادر': '8 أنوية فأكثر',
          },
          {
            'البند': 'RAM',
            'ما تقوله المصادر': '32GB فأكثر',
          },
          {
            'البند': 'البرمجيات',
            'ما تقوله المصادر': 'Docker وDocker Compose (يُنصح بـ V2) وBash',
          },
          {
            'البند': 'الخدمات',
            'ما تقوله المصادر': 'MySQL وRedis وMinIO وOpenFGA وElasticsearch وMilvus',
          },
          {
            'البند': 'اختياري',
            'ما تقوله المصادر': 'OnlyOffice وخدمة الضبط الدقيق',
          },
          {
            'البند': 'النموذج',
            'ما تقوله المصادر': 'خادمك الخاص أو حساب لدى مزوّد',
          },
        ],
        note: 'لا يذكر ملف README حداً أدنى لمساحة القرص أو لبطاقة الرسوميات.',
      },
      features: {
        id: 'key-features',
        title: 'ما تؤكده المصادر',
        content: [
          '**كل بند مأخوذ من ملف README ولم يُختبر.**',
        ],
        items: [
          '**وكيل المهام:** يخطط الخطوات ويشغّل وكلاء فرعيين بالتوازي ويسأل عن المعلومات الناقصة.',
          '**المهارات:** أربع حزم مدمجة لـ Word وExcel وPowerPoint وتقارير HTML مع إمكانية الاستيراد.',
          '**محرر سير العمل:** إطار واحد للمحادثات والأتمتة، مع حلقات ودفعات.',
          '**مساحات المعرفة:** مجلدات ووسوم وصلاحيات على المساحة أو المجلد أو الملف وإجابات موثقة.',
          '**الإدارة:** أدوار وموافقات وسجلات تدقيق وSSO/LDAP ومفاتيح API بصلاحيات محددة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**أنت تستضيف المنصة، فتُخزَّن الملفات والمحادثات على خادمك؛ أما ما يغادره فيتوقف على الخدمات التي تربطها وعلى البرنامج نفسه الذي لم يُفحص.** يتلقى مزوّد النماذج السحابي محتوى كل طلب، أما خادم النماذج المحلي فيلغي هذه الخطوة.',
          'ووفق ملف README تسجّل المنصة محتوى المحادثات وسجلات النظام لأغراض التدقيق، فأخبر المستخدمين بمن يمكنه قراءتها. لم يجد PromptQuorum سياسة خصوصية ولم يتحقق مما يرسله البرنامج إلى الخارج.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه النقاط إلى وثائق المطوّر، ولم تُفحص حركة الشبكة.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'لمن لا يناسب، ونقاط مفتوحة',
        items: [
          '**المستخدم الفرد** والحواسيب المحمولة لا تناسبهم متطلبات الخادم.',
          '**ميزات تجارية:** لوحات الاستخدام الجاهزة متاحة في النسخة التجارية فقط.',
          '**التوثيق:** الويكي المرتبط مستضاف على Feishu، وبعض المواد تصدر بالصينية أولاً.',
          '**غير متحقق منه:** جهد التحديث والأداء وجودة نماذج تحليل المستندات.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[FastGPT](/ar/power-local-llm/fastgpt-review)',
            'المنصات': 'Web, Linux, Mac, Win',
            'السعر / الترخيص': 'Freemium / Apache-2.0+',
            'الفرق الرئيسي': 'منصة معرفة وسير عمل، برخصة تضيف شروطاً',
          },
          {
            'التطبيق': '[MaxKB](/ar/power-local-llm/maxkb-review)',
            'المنصات': 'Web, Linux',
            'السعر / الترخيص': 'Freemium / GPL-3.0',
            'الفرق الرئيسي': 'منصة أسئلة على قاعدة المعرفة',
          },
          {
            'التطبيق': '[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)',
            'المنصات': 'Web, Linux',
            'السعر / الترخيص': 'Freemium / mod. Apache',
            'الفرق الرئيسي': 'أداة لبناء التطبيقات وسير العمل برخصة معدّلة',
          },
          {
            'التطبيق': '[WeKnora](/ar/power-local-llm/weknora-review)',
            'المنصات': 'Self-hosted',
            'السعر / الترخيص': 'Free / MIT',
            'الفرق الرئيسي': 'تركيز على الاسترجاع والويكي برخصة MIT',
          },
        ],
        note: 'اختر حسب المهمة وشروط الترخيص؛ لم يُختبر أي منها مقابل BISHENG.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل BISHENG مجاني؟',
            a: 'المستودع برخصة Apache-2.0. توجد نسخة تجارية لم يرد لها سعر في المصادر المقروءة.',
          },
          {
            q: 'هل يوجد تطبيق سطح مكتب؟',
            a: 'نعم، لدى BISHENG Desktop مثبّتات لـ Mac وWindows وهو مخصص للعمل مع منصة BISHENG.',
          },
          {
            q: 'أي إصدار أثبّت؟',
            a: 'اختر إصداراً مستقراً لا نسخة ألفا، وتأكد من وسوم الصور في docker/.env قبل التشغيل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب BISHENG الفرق القادرة على تشغيل خادم بعدة خدمات والتي تريد الوكلاء وسير العمل والمعرفة المحكومة بالصلاحيات في مكان واحد. أما لشخص واحد أو جهاز صغير فهو ثقيل جداً. تحقق قبل التثبيت من إصدار الصور الذي تشير إليه نسختك من المستودع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[BISHENG repository and README](https://github.com/dataelement/bisheng) — الوظائف والمتطلبات وخطوات التثبيت.',
          '[BISHENG releases](https://github.com/dataelement/bisheng/releases) — الإصدار والتاريخ.',
          '[docker/.env.example](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) — وسوم الصور في فرع main.',
          '[Model provider list in the source code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py) — مزوّدو النماذج المدعومون.',
          '[Security advisories](https://github.com/dataelement/bisheng/security/advisories) — الثغرات المنشورة والإصدارات المتأثرة.',
          '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases) — مثبّتات سطح المكتب.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[FastGPT](/ar/power-local-llm/fastgpt-review) — منصة معرفة أخرى تستضيفها بنفسك.',
          '[MaxKB](/ar/power-local-llm/maxkb-review) — إجابات من قاعدة معرفتك على خادمك.',
          '[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) — أداة لبناء التطبيقات وسير العمل.',
          '[WeKnora](/ar/power-local-llm/weknora-review) — منصة للاسترجاع والويكي.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'BISHENG은 RAM 32GB 필요: 서버부터 확인',
    seoTitle: 'BISHENG은 RAM 32GB 필요: 서버부터 확인',
    intro: 'BISHENG은 기업용 오픈소스 에이전트 플랫폼으로, DataElem이 Apache-2.0 라이선스로 [GitHub](https://github.com/dataelement/bisheng)에 공개하며 공식 사이트 [bisheng.ai](https://www.bisheng.ai)를 운영합니다. 이 리뷰는 저장소, 릴리스, 설정 파일(2026년 12월 25일 확인)을 근거로 합니다. PromptQuorum은 BISHENG을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'BISHENG은 오픈소스 에이전트·지식 플랫폼입니다. 8코어와 RAM 32GB, 여러 서비스로 구성된 Docker 환경이 필요합니다. 설치 전 확인할 점을 정리했습니다.',
    twitterDescription: 'BISHENG은 Apache-2.0 에이전트 플랫폼으로 8코어, RAM 32GB, Docker를 갖춘 서버가 필요합니다.',
    audience: '에이전트와 지식 플랫폼을 직접 운영하려 하며 서버, 설치, 데이터 문제를 먼저 확인해야 하는 팀.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'BISHENG 리뷰',
    targetKeywords: [
      'BISHENG 리뷰',
      'bisheng ai',
      'bisheng 셀프 호스팅',
      'bisheng docker 설치',
      'bisheng 요구 사양',
      '기업용 오픈소스 에이전트 플랫폼',
      'dataelement bisheng',
    ],
    current_models_mentioned: [
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Server',
      'Docker host',
    ],
    leadAnswerBlock: '**BISHENG은 에이전트, 워크플로, 팀 지식 베이스를 직접 운영하는 플랫폼입니다.** **데스크톱 다운로드가 아닌 서버 제품이므로 무엇보다 RAM 32GB와 Docker 환경을 준비해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'BISHENG은 로컬 모델로 사용할 수 있습니까?',
        answer: '소스 코드에는 모델 제공자로 Ollama, Xinference, llama.cpp, vLLM, OpenAI 호환 서버가 나와 있습니다([코드](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py)). 모델에는 플랫폼과 별도의 하드웨어가 필요합니다.',
        bullets: [
          '안정 버전 3.1.3은 2026년 12월 23일에 나왔습니다.',
          'CPU 8코어, RAM 32GB가 최소입니다.',
          'Apache-2.0이며 일부 대시보드는 상용 전용입니다.',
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
        label: 'BISHENG 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'BISHENG란 무엇입니까?',
        anchor: 'what-is',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '시스템 요구 사항',
        anchor: 'requirements',
      },
      {
        label: '자료에서 확인되는 내용',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '맞지 않는 사용자와 미확인 사항',
        anchor: 'limits',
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
            text: 'BISHENG은 에이전트와 워크플로를 만들고 팀이 지식을 공유하는 셀프 호스팅 웹 플랫폼입니다.',
          },
          {
            type: 'plain-terms',
            text: '서버에 한 번 구축하고 모델을 연결하면 동료들이 브라우저나 데스크톱 앱에서 사용합니다.',
          },
        ],
        items: [
          '개발사의 설명: 기업용 올인원 오픈소스 에이전트 플랫폼입니다.',
          '최신 안정 버전은 [3.1.3](https://github.com/dataelement/bisheng/releases)이며 3.2.0 알파 버전도 함께 공개되어 있습니다.',
          '워크플로 편집기, 작업 에이전트, 인용이 붙는 지식 공간, 파일 단위 권한을 제공합니다.',
          '확인한 자료에는 상용판 가격이 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공개 문서와 코드를 근거로 합니다. PromptQuorum은 BISHENG을 실행하지 않아 품질과 안정성은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'BISHENG 설치 전에',
        content: '**설치 스크립트를 실행하기 전에 서버와 이미지 태그를 확인하십시오.**',
        items: [
          '최소 사양: CPU 8코어, RAM 32GB, Docker, Docker Compose, Bash([README](https://github.com/dataelement/bisheng#readme)).',
          '서비스가 많습니다: 기본 배포는 MySQL, Redis, MinIO, OpenFGA, Elasticsearch, Milvus 등을 시작합니다.',
          '버전 태그 불일치: 12월 25일 기준 [main 브랜치의 이미지 설정](https://github.com/dataelement/bisheng/blob/main/docker/.env.example)은 사전 출시판 3.2.0-alpha2를, 3.1.3 태그 안의 설정은 3.1.1을 가리켰습니다. docker/.env의 태그를 확인하십시오.',
          '보안 이력: 2026년 12월 23일에 원격 코드 실행 관련 심각 등급 [보안 권고](https://github.com/dataelement/bisheng/security/advisories) 3건이 공개되었습니다. 1.0.0 이전 버전에 해당하고 1.0.0에서 수정되었다고 되어 있으므로 오래된 설치는 업그레이드해야 합니다.',
          'ARM64 서버: 설정 파일은 BISHENG 이미지 태그 다섯 개에 -arm64를 붙이라고 안내합니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 이 파일들은 자주 바뀌므로 다시 확인하십시오.',
      },
      overview: {
        id: 'what-is',
        title: 'BISHENG란 무엇입니까?',
        content: [
          '**BISHENG은 에이전트, 워크플로 편집기, 공유 지식 베이스를 묶은 브라우저 기반 플랫폼입니다.** 작업 모드는 목표를 단계로 나누고 Word, Excel, PowerPoint, HTML, Markdown 파일을 만들 수 있습니다.',
          '지식 공간은 인용한 문단으로 연결되는 답변을 제공하며 개인, 부서, 그룹 단위로 접근 권한을 줄 수 있습니다. README에 따르면 편집기는 반복, 병렬 분기, 일괄 실행, 사람 입력 대기를 지원합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**플랫폼은 저장소에서 Docker로 설치하며, 데스크톱 클라이언트는 별도 설치 파일입니다.**',
        ],
        columns: [
          '옵션',
          '받는 방법',
        ],
        rows: [
          {
            '옵션': '플랫폼(서버)',
            '받는 방법': '`git clone` 후 `bash docker/install.sh`',
          },
          {
            '옵션': '첫 로그인',
            '받는 방법': '3001 포트, 첫 가입자가 관리자',
          },
          {
            '옵션': '데스크톱 클라이언트',
            '받는 방법': '[BISHENG Desktop 릴리스](https://github.com/dataelement/bisheng-desktop/releases): Mac, Windows',
          },
          {
            '옵션': '웹사이트',
            '받는 방법': '[bisheng.ai](https://www.bisheng.ai)',
          },
          {
            '옵션': '소스 코드',
            '받는 방법': '[GitHub](https://github.com/dataelement/bisheng)',
          },
        ],
        note: '터미널과 서버를 운영할 수 있는 담당자가 필요합니다. 데스크톱 클라이언트는 BISHENG 플랫폼에 연결해 사용하며, 개인 사용자에게는 README가 별도 앱인 DSH Desktop을 안내합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '시스템 요구 사항',
        content: [
          '**공개된 최소 사양은 플랫폼 기준이며 언어 모델은 포함하지 않습니다.**',
        ],
        columns: [
          '항목',
          '자료의 설명',
        ],
        rows: [
          {
            '항목': 'CPU',
            '자료의 설명': '8코어 이상',
          },
          {
            '항목': 'RAM',
            '자료의 설명': '32GB 이상',
          },
          {
            '항목': '소프트웨어',
            '자료의 설명': 'Docker, Docker Compose(V2 권장), Bash',
          },
          {
            '항목': '서비스',
            '자료의 설명': 'MySQL, Redis, MinIO, OpenFGA, Elasticsearch, Milvus',
          },
          {
            '항목': '선택',
            '자료의 설명': 'OnlyOffice, 파인튜닝 서비스',
          },
          {
            '항목': '모델',
            '자료의 설명': '직접 운영하는 서버 또는 제공사 계정',
          },
        ],
        note: 'README에는 디스크 용량이나 그래픽 카드 최소 사양이 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '자료에서 확인되는 내용',
        content: [
          '**아래 항목은 모두 README 기준이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**작업 에이전트:** 단계를 계획하고 하위 에이전트를 병렬 실행하며 필요한 정보는 사용자에게 묻습니다.',
          '**스킬:** Word, Excel, PowerPoint, HTML 보고서용 4종이 내장되어 있고 추가로 가져올 수 있습니다.',
          '**워크플로 편집기:** 대화 흐름과 자동화를 하나의 구조로 다루며 반복과 일괄 실행을 지원합니다.',
          '**지식 공간:** 폴더, 태그, 공간·폴더·파일별 권한, 출처가 표시되는 답변.',
          '**관리:** 역할, 승인, 감사 로그, SSO/LDAP, 권한을 제한한 API 키.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**플랫폼을 직접 운영하므로 파일과 대화는 서버에 저장됩니다. 외부로 나가는 내용은 연결한 서비스와 소프트웨어 자체에 달려 있으며, 소프트웨어는 조사하지 않았습니다.** 클라우드 모델 제공사는 요청 내용을 전달받으며, 로컬 모델 서버를 쓰면 이 단계가 없습니다.',
          'README에 따르면 플랫폼은 감사를 위해 대화 내용과 시스템 로그를 기록하므로 누가 볼 수 있는지 사용자에게 알려야 합니다. PromptQuorum은 개인정보 처리방침을 찾지 못했고 소프트웨어가 외부로 보내는 내용도 확인하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발사 문서를 근거로 하며 네트워크 트래픽은 조사하지 않았습니다.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '맞지 않는 사용자와 미확인 사항',
        items: [
          '**개인 사용자**와 노트북에는 서버 사양 때문에 맞지 않습니다.',
          '**상용 기능:** 미리 구성된 사용량 대시보드는 상용판에서만 제공됩니다.',
          '**문서:** 연결된 위키는 Feishu에 있으며 일부 자료는 중국어가 우선입니다.',
          '**미확인:** 업그레이드 부담, 성능, 문서 분석 모델의 품질.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[FastGPT](/ko/power-local-llm/fastgpt-review)',
            '플랫폼': 'Web, Linux, Mac, Win',
            '가격 / 라이선스': 'Freemium / Apache-2.0+',
            '주요 차이': '지식·워크플로 플랫폼, 라이선스에 추가 조건',
          },
          {
            '앱': '[MaxKB](/ko/power-local-llm/maxkb-review)',
            '플랫폼': 'Web, Linux',
            '가격 / 라이선스': 'Freemium / GPL-3.0',
            '주요 차이': '지식 베이스 질의응답 플랫폼',
          },
          {
            '앱': '[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)',
            '플랫폼': 'Web, Linux',
            '가격 / 라이선스': 'Freemium / mod. Apache',
            '주요 차이': '앱·워크플로 빌더, 수정 라이선스',
          },
          {
            '앱': '[WeKnora](/ko/power-local-llm/weknora-review)',
            '플랫폼': 'Self-hosted',
            '가격 / 라이선스': 'Free / MIT',
            '주요 차이': '검색과 위키 중심, MIT 라이선스',
          },
        ],
        note: '작업과 라이선스 조건으로 선택하십시오. BISHENG과 비교 테스트한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'BISHENG은 무료입니까?',
            a: '저장소는 Apache-2.0입니다. 상용판이 있으나 확인한 자료에는 가격이 없습니다.',
          },
          {
            q: '데스크톱 앱이 있습니까?',
            a: '네, BISHENG Desktop은 Mac과 Windows 설치 파일을 제공하며 BISHENG 플랫폼과 함께 사용합니다.',
          },
          {
            q: '어느 버전을 설치해야 합니까?',
            a: '알파보다 안정 버전을 선택하고, 시작 전에 docker/.env의 이미지 태그를 확인하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'BISHENG은 여러 서비스로 구성된 서버를 운영할 수 있고 에이전트, 워크플로, 권한이 관리되는 지식을 한곳에 두려는 팀에 맞습니다. 한 사람이나 작은 장비에는 무겁습니다. 설치 전에 내려받은 저장소가 어떤 이미지 버전을 가리키는지 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[BISHENG repository and README](https://github.com/dataelement/bisheng) — 기능, 요구 사양, 설치 절차.',
          '[BISHENG releases](https://github.com/dataelement/bisheng/releases) — 버전과 날짜.',
          '[docker/.env.example](https://github.com/dataelement/bisheng/blob/main/docker/.env.example) — main 브랜치의 이미지 태그.',
          '[Model provider list in the source code](https://github.com/dataelement/bisheng/blob/main/src/backend/bisheng/llm/domain/const.py) — 지원하는 모델 제공자.',
          '[Security advisories](https://github.com/dataelement/bisheng/security/advisories) — 공개된 취약점과 해당 버전.',
          '[BISHENG Desktop releases](https://github.com/dataelement/bisheng-desktop/releases) — 데스크톱 설치 파일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[FastGPT](/ko/power-local-llm/fastgpt-review) — 또 다른 셀프 호스팅 지식 플랫폼.',
          '[MaxKB](/ko/power-local-llm/maxkb-review) — 직접 운영하는 지식 베이스 답변 시스템.',
          '[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review) — 앱·워크플로 빌더.',
          '[WeKnora](/ko/power-local-llm/weknora-review) — 검색·위키 플랫폼.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
