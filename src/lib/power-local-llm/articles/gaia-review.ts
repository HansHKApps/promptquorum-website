// GAIA Review: proactive personal assistant (The Experience Company). Not AMD GAIA (see amd-gaia-review).
// Slug: gaia-review
// Sources (all read 2026-12-25, no hands-on testing): heygaia.io (pricing, privacy effective 2026-12-25, terms), docs.heygaia.io
// (walkthrough, ai-models-and-tools, composio-integrations, desktop-app, overview), README, licence, posthog.py, release api-v0.28.0
// (2026-12-08); commits on master 2026-12-25. Vendor-billed USD price only (fallback note in de/fr/es/ja/pt/ko). No founder badge.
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
    originalSource: 'https://heygaia.io',
    nugget: {
      angle: 'self-hosted Gmail needs a Composio account',
      fact: 'On a self-hosted instance, Gmail, Calendar, Slack and other apps connect through your own Composio project.',
      sourceUrl: 'https://docs.heygaia.io/self-hosting/composio-integrations',
      readDate: '2026-12-25',
    },
    title: 'GAIA Review: Self-Hosted Gmail Needs a Composio Account',
    seoTitle: 'GAIA Review: Self-Hosted Gmail Needs a Composio Account',
    intro: 'GAIA from [The Experience Company](https://heygaia.io) is a personal assistant that triages mail, prepares meetings and runs workflows, hosted by the maker or on your own server. This review is based on the official site, docs and repository, read on 25 December 2026; PromptQuorum has not installed or tested GAIA.',
    metaDescription: 'GAIA review: on a self-hosted server, Gmail and Calendar connect through your own Composio project, and the licence allows noncommercial use only.',
    twitterDescription: 'GAIA review: self-hosted assistant, but app connections go through Composio and the licence is noncommercial.',
    audience: 'People who want a self-hosted assistant for mail and calendar and need to know which outside services, licence terms and hardware are involved.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gaia review',
    targetKeywords: [
      'gaia review',
      'heygaia',
      'gaia ai assistant',
      'gaia self-hosted',
      'heygaia ollama',
      'gaia composio',
      'gaia vs chatgpt',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
      'Gemini',
    ],
    current_hardware_mentioned: [
      'Linux server',
      'Mac',
    ],
    leadAnswerBlock: '**GAIA is a proactive assistant from The Experience Company that you can use as a paid service or self-host for noncommercial purposes.** **A self-hosted install can use a local Ollama model, but connecting Gmail or Calendar goes through a Composio project of your own.**',
    quickAnswerTop: {
      en: {
        question: 'Can GAIA run fully on your own machine?',
        answer: 'Partly. The server, database and files run on your hardware and the model can be a local Ollama, but app connections such as Gmail use Composio, an outside service.',
        bullets: [
          'Self-hosting needs about 8 GB of RAM on a Linux server or Mac.',
          'Self-hosting is free for noncommercial use only.',
          'The hosted Pro plan is listed at $30 per month.',
          'Local code execution is off by default.',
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
        label: 'Before You Install GAIA',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is GAIA?',
        anchor: 'what-is-gaia',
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
            text: 'GAIA is an assistant that works inside your email, calendar, tasks and other apps and can act on a schedule or on events.',
          },
          {
            type: 'plain-terms',
            text: 'You connect your accounts, and it prepares briefings and drafts, either on the maker’s cloud or on a server you run.',
          },
        ],
        items: [
          'Maintenance: the latest API release is 0.28.0 of 8 December 2026 and the repository had new commits on 25 December 2026, so no stale-project warning applies.',
          'Name: this is not AMD’s [GAIA](/power-local-llm/amd-gaia-review), which is a different project.',
          'Licence: PolyForm Noncommercial 1.0.0; use inside a business needs an enterprise licence.',
          'Maker: The Experience Company, Inc., a Delaware corporation in the United States.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the maker’s pages, the docs, the licence and the repository, read on 25 December 2026. PromptQuorum has not run GAIA, so the quality of its drafts and automations is not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install GAIA',
        content: '**Know which outside services you need and what the licence allows before you install.**',
        items: [
          'Not up front: per the [integration docs](https://docs.heygaia.io/self-hosting/composio-integrations), Gmail, Calendar, Slack and other apps need your own Composio project and key.',
          'Known limit: the [desktop guide](https://docs.heygaia.io/self-hosting/desktop-app) says connecting the app to your own server was missing from the release it names; check the current app, or use the browser.',
          'Be careful: the optional [local code sandbox](https://docs.heygaia.io/self-hosting/ai-models-and-tools) needs the Docker socket, which the docs describe as root access to the server.',
          'Alternatives: [CowAgent](/power-local-llm/cowagent-review) for an MIT-licensed agent with chat channels, or [Agentic Inbox](/power-local-llm/agentic-inbox-review) for mail on your own Cloudflare account.',
          'What this page adds: the outside services, licence limit and data flow in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-gaia',
        title: 'What Is GAIA?',
        content: [
          '**GAIA is an assistant that connects to your tools and works on its own: it sorts mail, drafts replies, briefs you before meetings and runs workflows.** It keeps a memory you can edit, export or delete.',
          'Besides the web app the maker lists desktop and mobile apps and chat access through WhatsApp, Telegram, Slack and Discord. MCP servers can be added as tools. The code is at [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Use the hosted service, or install a server with one command.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Self-host',
            'How to get it': 'curl -fsSL https://heygaia.io/install.sh | sh ([walkthrough](https://docs.heygaia.io/self-hosting/walkthrough))',
          },
          {
            Option: 'Desktop app',
            'How to get it': '[heygaia.io/download](https://heygaia.io/download) for macOS, Windows and Linux (beta per the repository)',
          },
          {
            Option: 'Hosted Pro',
            'How to get it': '$30 per month ([pricing](https://heygaia.io/pricing)); yearly billing gives two months free',
          },
          {
            Option: 'Website',
            'How to get it': '[heygaia.io](https://heygaia.io)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[heygaia.io/privacy](https://heygaia.io/privacy)',
          },
          {
            Option: 'Licence',
            'How to get it': '[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/theexperiencecompany/gaia)',
          },
        ],
        note: 'The install script installs the GAIA command-line tool and, if you agree, Docker and the server. PromptQuorum did not run it.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**About 8 GB of RAM and one AI provider are enough to start.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Hardware',
            'What the sources say': 'A Linux server or Mac with about 8 GB of RAM, per the README',
          },
          {
            Item: 'Software',
            'What the sources say': 'Docker, installed by the setup command if missing',
          },
          {
            Item: 'AI provider',
            'What the sources say': 'OpenAI, OpenRouter, Gemini, a local Ollama or an OpenAI-compatible server',
          },
          {
            Item: 'Ollama on Linux',
            'What the sources say': 'Must listen beyond localhost so the container can reach it; limit access with a firewall',
          },
          {
            Item: 'App connections',
            'What the sources say': 'A Composio project of your own',
          },
          {
            Item: 'Code execution',
            'What the sources say': 'Off by default; a local sandbox or the E2B cloud service',
          },
        ],
        note: 'The 8 GB figure covers GAIA itself; a local model needs additional memory.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The items below come from the README and docs; none has been tested.**',
        ],
        items: [
          '**Proactive jobs.** Inbox triage, meeting briefings and reminders start once the matching tool is connected.',
          '**Workflows.** Automations from plain English, on a schedule or on an event.',
          '**Tools without keys.** Web search works through DuckDuckGo and pages are read by a browser on your server ([docs](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).',
          '**Voice.** Calls and an on-device wake word are listed; availability in a self-hosted setup was not verified.',
          '**Team use.** One admin can invite members who share the AI keys.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Self-hosting keeps the database and files on your server, but not every request stays there.** With a hosted model, prompts go to that provider; with Composio, app connections and tool calls go through Composio; optional search and sandbox keys add further services.',
          'For the hosted service, the [privacy policy](https://heygaia.io/privacy) says submitted content and connected data are shared with AI model providers, and that content you submit may be used to improve the service, excluding content from connected accounts.',
          'In the source, the [PostHog analytics client](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) starts only when a project token and host are configured.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum did not capture network traffic from a self-hosted install. The terms say self-hosted use of the code is governed by the PolyForm licence.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Offline use.** Whether a self-hosted instance with Ollama works without internet was not tested.',
          '**Other telemetry.** Only the analytics client’s start condition was read, not every component.',
          '**Quality.** Drafting, triage and browser actions are untested here.',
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
            App: '[CowAgent](/power-local-llm/cowagent-review)',
            Platforms: 'macOS, Windows, Linux, Android, iOS',
            'Price / license': 'Free app, paid cloud / MIT',
            'Key difference': 'Agent with chat-app channels and a desktop app',
          },
          {
            App: '[Agentic Inbox](/power-local-llm/agentic-inbox-review)',
            Platforms: 'Web, on your Cloudflare account',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Email client with an agent that reads and drafts',
          },
        ],
        note: 'Check each project’s own page for current terms; none was tested against GAIA.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is GAIA open source?',
            a: 'The maker calls it open source. The licence is PolyForm Noncommercial, which limits use to noncommercial purposes and so is not an OSI-approved open-source licence.',
          },
          {
            q: 'Is self-hosting really free?',
            a: 'The code is free for noncommercial use; you still pay for model API usage, paid integrations and hosting.',
          },
          {
            q: 'Is there a cloud version?',
            a: 'Yes, a paid Pro plan and an enterprise offer with custom pricing.',
          },
          {
            q: 'Which version does this page describe?',
            a: 'API release 0.28.0 of 8 December 2026; the repository changes daily, so newer code may differ.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'GAIA is a broad assistant for people who want mail, calendar and chat apps handled in one place and accept a paid cloud or a server they maintain. It is a poor fit for business self-hosting without an enterprise licence, or for anyone who wants no outside services between the assistant and their accounts.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[GAIA repository and README](https://github.com/theexperiencecompany/gaia), read 25 December 2026.',
          '[Release api-v0.28.0](https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0), 8 December 2026.',
          '[Self-hosting walkthrough](https://docs.heygaia.io/self-hosting/walkthrough), [AI models and tools](https://docs.heygaia.io/self-hosting/ai-models-and-tools) and [integrations](https://docs.heygaia.io/self-hosting/composio-integrations).',
          '[Pricing](https://heygaia.io/pricing), [privacy policy](https://heygaia.io/privacy) and [terms](https://heygaia.io/terms).',
          '[PostHog client source](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) and [licence](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[CowAgent](/power-local-llm/cowagent-review) — a personal agent with memory and chat channels.',
          '[Agentic Inbox](/power-local-llm/agentic-inbox-review) — a self-hosted mail client with an AI agent.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'GAIA Review: Self-Hosted Gmail Needs a Composio Account',
      description: 'GAIA review: on a self-hosted server, Gmail and Calendar connect through your own Composio project, and the licence allows noncommercial use only.',
      url: 'https://www.promptquorum.com/power-local-llm/gaia-review',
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
        audienceType: 'People evaluating a self-hosted personal AI assistant',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'GAIA',
        },
        {
          '@type': 'Thing',
          name: 'The Experience Company',
        },
        {
          '@type': 'Thing',
          name: 'Personal AI assistant',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosting',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/gaia-review',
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
          name: 'GAIA Review',
          item: 'https://www.promptquorum.com/power-local-llm/gaia-review',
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
    title: 'GAIA Review: Gmail beim Self-Hosting nur mit Composio',
    seoTitle: 'GAIA Review: Gmail beim Self-Hosting nur mit Composio',
    intro: 'GAIA von [The Experience Company](https://heygaia.io) ist ein persönlicher Assistent, der E-Mails sortiert, Meetings vorbereitet und Workflows ausführt, beim Hersteller gehostet oder auf eigenem Server. Diese Rezension stützt sich auf die offizielle Website, die Dokumentation und das Repository, gelesen am 25. Dezember 2026; PromptQuorum hat GAIA weder installiert noch getestet.',
    metaDescription: 'GAIA Review: Auf eigenem Server laufen Gmail und Kalender über ein eigenes Composio-Projekt, und die Lizenz erlaubt nur nichtkommerzielle Nutzung.',
    twitterDescription: 'GAIA Review: selbst gehosteter Assistent, App-Verbindungen laufen über Composio, Lizenz nur nichtkommerziell.',
    audience: 'Menschen, die einen selbst gehosteten Assistenten für E-Mail und Kalender wollen und wissen müssen, welche externen Dienste, Lizenzbedingungen und Hardware dazugehören.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gaia review',
    targetKeywords: [
      'gaia review',
      'heygaia',
      'gaia ki assistent',
      'gaia self-hosting',
      'heygaia ollama',
      'gaia composio',
      'gaia vs chatgpt',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
      'Gemini',
    ],
    current_hardware_mentioned: [
      'Linux server',
      'Mac',
    ],
    leadAnswerBlock: '**GAIA ist ein proaktiver Assistent von The Experience Company, als Bezahldienst oder für nichtkommerzielle Zwecke selbst gehostet nutzbar.** **Ein eigener Server kann ein lokales Ollama-Modell nutzen, Gmail oder Kalender werden jedoch über ein eigenes Composio-Projekt verbunden.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft GAIA vollständig auf dem eigenen Rechner?',
        answer: 'Teilweise. Server, Datenbank und Dateien laufen auf Ihrer Hardware und das Modell kann ein lokales Ollama sein, App-Verbindungen wie Gmail nutzen aber den externen Dienst Composio.',
        bullets: [
          'Self-Hosting braucht etwa 8 GB RAM auf Linux-Server oder Mac.',
          'Kostenlos nur für nichtkommerzielle Nutzung.',
          'Der gehostete Pro-Tarif wird mit 30 $ pro Monat angegeben.',
          'Die lokale Codeausführung ist standardmäßig aus.',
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
        label: 'Vor der Installation von GAIA',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist GAIA?',
        anchor: 'what-is-gaia',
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
        label: 'Von den Quellen belegte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
            text: 'GAIA ist ein Assistent, der in E-Mail, Kalender, Aufgaben und weiteren Apps arbeitet und nach Zeitplan oder bei Ereignissen handeln kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie verbinden Ihre Konten, und er bereitet Übersichten und Entwürfe vor, in der Cloud des Herstellers oder auf Ihrem Server.',
          },
        ],
        items: [
          'Pflege: Die neueste API-Version ist 0.28.0 vom 8. Dezember 2026, und das Repository hatte am 25. Dezember 2026 neue Commits; kein Warnhinweis für veraltete Projekte.',
          'Name: Nicht zu verwechseln mit AMDs [GAIA](/de/power-local-llm/amd-gaia-review), einem anderen Projekt.',
          'Lizenz: PolyForm Noncommercial 1.0.0; der Einsatz im Unternehmen braucht eine Enterprise-Lizenz.',
          'Hersteller: The Experience Company, Inc., eine Gesellschaft aus Delaware, USA.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Herstellerseiten, Doku, Lizenz und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat GAIA nicht ausgeführt; die Qualität von Entwürfen und Automationen wird nicht bewertet. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von GAIA',
        content: '**Klären Sie vor der Installation, welche externen Dienste nötig sind und was die Lizenz erlaubt.**',
        items: [
          'Nicht sofort sichtbar: Laut [Integrationsdoku](https://docs.heygaia.io/self-hosting/composio-integrations) brauchen Gmail, Kalender, Slack und weitere Apps ein eigenes Composio-Projekt samt Schlüssel.',
          'Bekannte Grenze: Laut [Desktop-Anleitung](https://docs.heygaia.io/self-hosting/desktop-app) fehlte die Verbindung zum eigenen Server in der dort genannten Version; prüfen Sie die aktuelle App oder nutzen Sie den Browser.',
          'Vorsicht: Die optionale [lokale Code-Sandbox](https://docs.heygaia.io/self-hosting/ai-models-and-tools) braucht den Docker-Socket, laut Doku gleichbedeutend mit Root-Zugriff auf den Server.',
          'Alternativen: [CowAgent](/de/power-local-llm/cowagent-review) als MIT-lizenzierter Agent mit Chat-Kanälen oder [Agentic Inbox](/de/power-local-llm/agentic-inbox-review) für E-Mail im eigenen Cloudflare-Konto.',
          'Was diese Seite ergänzt: externe Dienste, Lizenzgrenze und Datenfluss an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-gaia',
        title: 'Was ist GAIA?',
        content: [
          '**GAIA ist ein Assistent, der sich mit Ihren Werkzeugen verbindet und selbstständig arbeitet: E-Mails sortieren, Antworten entwerfen, vor Meetings informieren und Workflows ausführen.** Er führt ein Gedächtnis, das Sie bearbeiten, exportieren oder löschen können.',
          'Neben der Web-App nennt der Hersteller Desktop- und Mobil-Apps sowie Chat über WhatsApp, Telegram, Slack und Discord. MCP-Server lassen sich als Werkzeuge ergänzen. Der Code liegt unter [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Sie nutzen den gehosteten Dienst oder installieren mit einem Befehl einen Server.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Self-Hosting',
            Bezug: 'curl -fsSL https://heygaia.io/install.sh | sh ([Anleitung](https://docs.heygaia.io/self-hosting/walkthrough))',
          },
          {
            Option: 'Desktop-App',
            Bezug: '[heygaia.io/download](https://heygaia.io/download) für macOS, Windows und Linux (laut Repository Beta)',
          },
          {
            Option: 'Gehostet Pro',
            Bezug: '30 $ pro Monat ([Preise](https://heygaia.io/pricing)); bei Jahreszahlung zwei Monate frei',
          },
          {
            Option: 'Website',
            Bezug: '[heygaia.io](https://heygaia.io)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[heygaia.io/privacy](https://heygaia.io/privacy)',
          },
          {
            Option: 'Lizenz',
            Bezug: '[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[GitHub](https://github.com/theexperiencecompany/gaia)',
          },
        ],
        note: 'Das Installationsskript richtet das GAIA-Kommandozeilenwerkzeug ein und nach Zustimmung auch Docker und den Server. PromptQuorum hat es nicht ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Etwa 8 GB RAM und ein KI-Anbieter reichen für den Start.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'Hardware',
            'Angaben der Quellen': 'Linux-Server oder Mac mit etwa 8 GB RAM, laut README',
          },
          {
            Punkt: 'Software',
            'Angaben der Quellen': 'Docker, wird bei Bedarf vom Einrichtungsbefehl installiert',
          },
          {
            Punkt: 'KI-Anbieter',
            'Angaben der Quellen': 'OpenAI, OpenRouter, Gemini, lokales Ollama oder ein OpenAI-kompatibler Server',
          },
          {
            Punkt: 'Ollama unter Linux',
            'Angaben der Quellen': 'Muss über localhost hinaus lauschen, damit der Container zugreift; Zugriff per Firewall begrenzen',
          },
          {
            Punkt: 'App-Verbindungen',
            'Angaben der Quellen': 'Ein eigenes Composio-Projekt',
          },
          {
            Punkt: 'Codeausführung',
            'Angaben der Quellen': 'Standardmäßig aus; lokale Sandbox oder der Cloud-Dienst E2B',
          },
        ],
        note: 'Die 8 GB gelten für GAIA selbst; ein lokales Modell braucht zusätzlichen Speicher.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen belegte Funktionen',
        content: [
          '**Die folgenden Punkte stammen aus README und Doku; keiner wurde getestet.**',
        ],
        items: [
          '**Proaktive Aufgaben.** E-Mail-Sortierung, Meeting-Briefings und Erinnerungen starten, sobald das passende Werkzeug verbunden ist.',
          '**Workflows.** Automationen aus normaler Sprache, nach Zeitplan oder Ereignis.',
          '**Werkzeuge ohne Schlüssel.** Die Websuche läuft über DuckDuckGo, Seiten liest ein Browser auf Ihrem Server ([Doku](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).',
          '**Sprache.** Anrufe und ein Aktivierungswort auf dem Gerät werden genannt; ihre Verfügbarkeit beim Self-Hosting ist ungeprüft.',
          '**Team.** Ein Administrator kann Mitglieder einladen, die die KI-Schlüssel mitnutzen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Beim Self-Hosting bleiben Datenbank und Dateien auf Ihrem Server, aber nicht jede Anfrage bleibt dort.** Mit gehostetem Modell gehen Prompts an diesen Anbieter; mit Composio laufen App-Verbindungen und Werkzeugaufrufe über Composio; optionale Such- und Sandbox-Schlüssel binden weitere Dienste ein.',
          'Für den gehosteten Dienst heißt es in der [Datenschutzerklärung](https://heygaia.io/privacy), dass eingereichte Inhalte und verbundene Daten an KI-Modellanbieter weitergegeben werden und eingereichte Inhalte zur Verbesserung des Dienstes genutzt werden können, Inhalte aus verbundenen Konten ausgenommen.',
          'Im Quellcode startet der [PostHog-Analyseclient](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) nur, wenn Projekt-Token und Host konfiguriert sind.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat keinen Netzwerkverkehr einer selbst gehosteten Installation aufgezeichnet. Laut Nutzungsbedingungen regelt die PolyForm-Lizenz die selbst gehostete Nutzung des Codes.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Offline-Betrieb.** Ob eine eigene Instanz mit Ollama ohne Internet arbeitet, wurde nicht getestet.',
          '**Weitere Telemetrie.** Gelesen wurde nur die Startbedingung des Analyseclients, nicht jede Komponente.',
          '**Qualität.** Entwürfe, Sortierung und Browser-Aktionen sind hier ungeprüft.',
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
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[CowAgent](/de/power-local-llm/cowagent-review)',
            Plattformen: 'macOS, Windows, Linux, Android, iOS',
            'Preis / Lizenz': 'App kostenlos, Cloud kostenpflichtig / MIT',
            Hauptunterschied: 'Agent mit Chat-Kanälen und Desktop-App',
          },
          {
            App: '[Agentic Inbox](/de/power-local-llm/agentic-inbox-review)',
            Plattformen: 'Web, im eigenen Cloudflare-Konto',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            Hauptunterschied: 'E-Mail-Client mit Agent zum Lesen und Entwerfen',
          },
        ],
        note: 'Aktuelle Bedingungen auf den Projektseiten prüfen; keines wurde gegen GAIA getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist GAIA Open Source?',
            a: 'Der Hersteller nennt es Open Source. Die Lizenz ist PolyForm Noncommercial und erlaubt nur nichtkommerzielle Zwecke; sie ist damit keine von der OSI anerkannte Open-Source-Lizenz.',
          },
          {
            q: 'Ist Self-Hosting wirklich kostenlos?',
            a: 'Der Code ist für nichtkommerzielle Nutzung kostenlos; Modell-API, kostenpflichtige Integrationen und Hosting zahlen Sie selbst.',
          },
          {
            q: 'Gibt es eine Cloud-Version?',
            a: 'Ja, einen kostenpflichtigen Pro-Tarif und ein Unternehmensangebot mit individuellem Preis.',
          },
          {
            q: 'Welche Version beschreibt diese Seite?',
            a: 'API-Version 0.28.0 vom 8. Dezember 2026; das Repository ändert sich täglich, neuerer Code kann abweichen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'GAIA ist ein breit angelegter Assistent für alle, die E-Mail, Kalender und Chat-Apps an einer Stelle bedienen lassen wollen und eine bezahlte Cloud oder einen selbst gepflegten Server akzeptieren. Weniger passend ist er für Firmen ohne Enterprise-Lizenz oder für alle, die keine externen Dienste zwischen Assistent und Konten wollen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[GAIA-Repository und README](https://github.com/theexperiencecompany/gaia), gelesen am 25. Dezember 2026.',
          '[Release api-v0.28.0](https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0), 8. Dezember 2026.',
          '[Self-Hosting-Anleitung](https://docs.heygaia.io/self-hosting/walkthrough), [KI-Modelle und Werkzeuge](https://docs.heygaia.io/self-hosting/ai-models-and-tools) und [Integrationen](https://docs.heygaia.io/self-hosting/composio-integrations).',
          '[Preise](https://heygaia.io/pricing), [Datenschutz](https://heygaia.io/privacy) und [Bedingungen](https://heygaia.io/terms).',
          '[Quellcode des PostHog-Clients](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) und [Lizenz](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[CowAgent](/de/power-local-llm/cowagent-review) — ein persönlicher Agent mit Gedächtnis und Chat-Kanälen.',
          '[Agentic Inbox](/de/power-local-llm/agentic-inbox-review) — ein selbst gehosteter E-Mail-Client mit KI-Agent.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge.',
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
    title: 'Avis GAIA : Gmail auto-hébergé passe par Composio',
    seoTitle: 'Avis GAIA : Gmail auto-hébergé passe par Composio',
    intro: 'GAIA, de [The Experience Company](https://heygaia.io), est un assistant personnel qui trie le courrier, prépare les réunions et exécute des workflows, hébergé par l’éditeur ou sur votre serveur. Cet avis s’appuie sur le site officiel, la documentation et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé GAIA.',
    metaDescription: 'Avis GAIA : en auto-hébergement, Gmail et l’agenda passent par votre propre projet Composio, et la licence est réservée à l’usage non commercial.',
    twitterDescription: 'Avis GAIA : assistant auto-hébergeable, connexions via Composio et licence non commerciale.',
    audience: 'Celles et ceux qui veulent un assistant auto-hébergé pour le courrier et l’agenda et doivent connaître les services externes, la licence et le matériel nécessaires.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gaia avis',
    targetKeywords: [
      'gaia avis',
      'heygaia',
      'assistant ia gaia',
      'gaia auto-hébergé',
      'heygaia ollama',
      'gaia composio',
      'gaia vs chatgpt',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
      'Gemini',
    ],
    current_hardware_mentioned: [
      'Linux server',
      'Mac',
    ],
    leadAnswerBlock: '**GAIA est un assistant proactif de The Experience Company, utilisable en service payant ou auto-hébergé à des fins non commerciales.** **Un serveur personnel peut utiliser un modèle Ollama local, mais la connexion à Gmail ou à l’agenda passe par votre propre projet Composio.**',
    quickAnswerTop: {
      fr: {
        question: 'GAIA tourne-t-il entièrement sur votre machine ?',
        answer: 'En partie. Serveur, base de données et fichiers tournent chez vous et le modèle peut être un Ollama local, mais les connexions comme Gmail utilisent Composio, un service externe.',
        bullets: [
          'L’auto-hébergement demande environ 8 Go de RAM sur serveur Linux ou Mac.',
          'Gratuit uniquement pour un usage non commercial.',
          'L’offre Pro hébergée est affichée à 30 $ par mois.',
          'L’exécution de code locale est désactivée par défaut.',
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
        label: 'Avant d’installer GAIA',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que GAIA ?',
        anchor: 'what-is-gaia',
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
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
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
            text: 'GAIA est un assistant qui travaille dans votre courrier, agenda, tâches et autres applications, sur horaire ou sur événement.',
          },
          {
            type: 'plain-terms',
            text: 'Vous reliez vos comptes et il prépare des points de situation et des brouillons, dans le cloud de l’éditeur ou sur votre serveur.',
          },
        ],
        items: [
          'Maintenance : la dernière version de l’API est la 0.28.0 du 8 décembre 2026 et le dépôt a reçu des commits le 25 décembre 2026 ; aucun avertissement de projet abandonné.',
          'Nom : à ne pas confondre avec le [GAIA d’AMD](/fr/power-local-llm/amd-gaia-review), un autre projet.',
          'Licence : PolyForm Noncommercial 1.0.0 ; l’usage en entreprise demande une licence entreprise.',
          'Éditeur : The Experience Company, Inc., société du Delaware, États-Unis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur les pages de l’éditeur, la documentation, la licence et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a pas exécuté GAIA : la qualité des brouillons et des automatisations n’est pas évaluée. Prix en dollars US ; les prix en France peuvent varier.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer GAIA',
        content: '**Avant d’installer, identifiez les services externes nécessaires et ce que permet la licence.**',
        items: [
          'Pas visible d’emblée : selon la [documentation des intégrations](https://docs.heygaia.io/self-hosting/composio-integrations), Gmail, l’agenda, Slack et d’autres exigent votre propre projet et clé Composio.',
          'Limite connue : le [guide de l’app de bureau](https://docs.heygaia.io/self-hosting/desktop-app) indique que la connexion à votre serveur manquait dans la version citée ; vérifiez l’app actuelle ou passez par le navigateur.',
          'Prudence : le [bac à sable local](https://docs.heygaia.io/self-hosting/ai-models-and-tools) facultatif exige la socket Docker, assimilée par la documentation à un accès root au serveur.',
          'Alternatives : [CowAgent](/fr/power-local-llm/cowagent-review), agent sous licence MIT avec canaux de chat, ou [Agentic Inbox](/fr/power-local-llm/agentic-inbox-review) pour le courrier sur votre compte Cloudflare.',
          'Ce que cette page ajoute : services externes, limite de licence et flux de données réunis.',
        ],
        note: 'Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-gaia',
        title: 'Qu’est-ce que GAIA ?',
        content: [
          '**GAIA est un assistant qui se connecte à vos outils et agit seul : tri du courrier, brouillons de réponses, préparation de réunions et workflows.** Il conserve une mémoire que vous pouvez modifier, exporter ou effacer.',
          'Outre l’app web, l’éditeur cite des apps de bureau et mobiles et un accès via WhatsApp, Telegram, Slack et Discord. Des serveurs MCP peuvent servir d’outils. Le code est sur [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Utilisez le service hébergé ou installez un serveur avec une commande.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Auto-hébergement',
            'Comment l’obtenir': 'curl -fsSL https://heygaia.io/install.sh | sh ([guide](https://docs.heygaia.io/self-hosting/walkthrough))',
          },
          {
            Option: 'App de bureau',
            'Comment l’obtenir': '[heygaia.io/download](https://heygaia.io/download) pour macOS, Windows et Linux (bêta selon le dépôt)',
          },
          {
            Option: 'Pro hébergé',
            'Comment l’obtenir': '30 $ par mois ([tarifs](https://heygaia.io/pricing)) ; deux mois offerts en paiement annuel',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[heygaia.io](https://heygaia.io)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[heygaia.io/privacy](https://heygaia.io/privacy)',
          },
          {
            Option: 'Licence',
            'Comment l’obtenir': '[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/theexperiencecompany/gaia)',
          },
        ],
        note: 'Le script installe l’outil en ligne de commande GAIA puis, avec votre accord, Docker et le serveur. PromptQuorum ne l’a pas exécuté.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Environ 8 Go de RAM et un fournisseur d’IA suffisent pour commencer.**',
        ],
        columns: [
          'Élément',
          'Ce qu’indiquent les sources',
        ],
        rows: [
          {
            'Élément': 'Matériel',
            'Ce qu’indiquent les sources': 'Serveur Linux ou Mac avec environ 8 Go de RAM, selon le README',
          },
          {
            'Élément': 'Logiciel',
            'Ce qu’indiquent les sources': 'Docker, installé par la commande s’il manque',
          },
          {
            'Élément': 'Fournisseur d’IA',
            'Ce qu’indiquent les sources': 'OpenAI, OpenRouter, Gemini, Ollama local ou serveur compatible OpenAI',
          },
          {
            'Élément': 'Ollama sous Linux',
            'Ce qu’indiquent les sources': 'Doit écouter au-delà de localhost pour le conteneur ; limitez l’accès par pare-feu',
          },
          {
            'Élément': 'Connexions aux apps',
            'Ce qu’indiquent les sources': 'Votre propre projet Composio',
          },
          {
            'Élément': 'Exécution de code',
            'Ce qu’indiquent les sources': 'Désactivée par défaut ; bac à sable local ou service cloud E2B',
          },
        ],
        note: 'Les 8 Go concernent GAIA seul ; un modèle local demande de la mémoire en plus.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Les points suivants viennent du README et de la documentation ; aucun n’a été testé.**',
        ],
        items: [
          '**Tâches proactives.** Tri du courrier, briefs de réunion et rappels démarrent dès que l’outil concerné est relié.',
          '**Workflows.** Automatisations décrites en langage courant, sur horaire ou événement.',
          '**Outils sans clé.** La recherche web passe par DuckDuckGo et un navigateur sur votre serveur lit les pages ([doc](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).',
          '**Voix.** Appels et mot d’activation sur l’appareil sont annoncés ; leur disponibilité en auto-hébergement n’a pas été vérifiée.',
          '**Équipe.** Un administrateur peut inviter des membres qui partagent les clés d’IA.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**En auto-hébergement, base et fichiers restent sur votre serveur, mais toutes les requêtes n’y restent pas.** Avec un modèle hébergé, les prompts partent chez ce fournisseur ; avec Composio, connexions et appels d’outils passent par Composio ; les clés de recherche et de bac à sable ajoutent d’autres services.',
          'Pour le service hébergé, la [politique de confidentialité](https://heygaia.io/privacy) indique que les contenus soumis et données connectées sont partagés avec des fournisseurs de modèles, et que les contenus soumis peuvent servir à améliorer le service, hors contenus des comptes connectés.',
          'Dans le code, le [client d’analyse PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) ne démarre que si un jeton de projet et un hôte sont configurés.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a pas capturé le trafic d’une installation auto-hébergée. Selon les conditions, l’usage auto-hébergé du code relève de la licence PolyForm.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Hors ligne.** Nous n’avons pas testé si une instance avec Ollama fonctionne sans internet.',
          '**Autre télémétrie.** Seule la condition de démarrage du client d’analyse a été lue.',
          '**Qualité.** Brouillons, tri et actions dans le navigateur ne sont pas vérifiés.',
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
            Application: '[CowAgent](/fr/power-local-llm/cowagent-review)',
            Plateformes: 'macOS, Windows, Linux, Android, iOS',
            'Prix / licence': 'App gratuite, cloud payant / MIT',
            'Différence principale': 'Agent avec canaux de chat et app de bureau',
          },
          {
            Application: '[Agentic Inbox](/fr/power-local-llm/agentic-inbox-review)',
            Plateformes: 'Web, sur votre compte Cloudflare',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Client mail avec agent qui lit et rédige',
          },
        ],
        note: 'Vérifiez les conditions à jour sur chaque projet ; aucun n’a été testé face à GAIA.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'GAIA est-il open source ?',
            a: 'L’éditeur le présente ainsi. La licence PolyForm Noncommercial limite l’usage au non commercial : ce n’est donc pas une licence open source approuvée par l’OSI.',
          },
          {
            q: 'L’auto-hébergement est-il vraiment gratuit ?',
            a: 'Le code est gratuit pour un usage non commercial ; vous payez l’API du modèle, les intégrations payantes et l’hébergement.',
          },
          {
            q: 'Existe-t-il une version cloud ?',
            a: 'Oui, une offre Pro payante et une offre entreprise sur devis.',
          },
          {
            q: 'Quelle version cette page décrit-elle ?',
            a: 'La version 0.28.0 de l’API du 8 décembre 2026 ; le dépôt change chaque jour.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'GAIA est un assistant large pour qui veut gérer courrier, agenda et messageries au même endroit et accepte un cloud payant ou un serveur à entretenir. Il convient mal à une entreprise sans licence dédiée, ou à qui ne veut aucun service externe entre l’assistant et ses comptes.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README de GAIA](https://github.com/theexperiencecompany/gaia), lus le 25 décembre 2026.',
          '[Version api-v0.28.0](https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0), 8 décembre 2026.',
          '[Guide d’auto-hébergement](https://docs.heygaia.io/self-hosting/walkthrough), [modèles et outils](https://docs.heygaia.io/self-hosting/ai-models-and-tools) et [intégrations](https://docs.heygaia.io/self-hosting/composio-integrations).',
          '[Tarifs](https://heygaia.io/pricing), [confidentialité](https://heygaia.io/privacy) et [conditions](https://heygaia.io/terms).',
          '[Code du client PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) et [licence](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[CowAgent](/fr/power-local-llm/cowagent-review) — un agent personnel avec mémoire et canaux de chat.',
          '[Agentic Inbox](/fr/power-local-llm/agentic-inbox-review) — un client mail auto-hébergé avec agent d’IA.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale.',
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
    title: 'Reseña de GAIA: Gmail autoalojado pasa por Composio',
    seoTitle: 'Reseña de GAIA: Gmail autoalojado pasa por Composio',
    intro: 'GAIA, de [The Experience Company](https://heygaia.io), es un asistente personal que clasifica el correo, prepara reuniones y ejecuta flujos de trabajo, alojado por el fabricante o en tu servidor. Esta reseña se basa en el sitio oficial, la documentación y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado GAIA.',
    metaDescription: 'Reseña de GAIA: en tu propio servidor, Gmail y Calendar se conectan con tu proyecto de Composio y la licencia solo permite uso no comercial.',
    twitterDescription: 'Reseña de GAIA: asistente autoalojable, conexiones vía Composio y licencia no comercial.',
    audience: 'Quienes quieren un asistente autoalojado para correo y calendario y necesitan saber qué servicios externos, licencia y hardware intervienen.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gaia reseña',
    targetKeywords: [
      'gaia reseña',
      'heygaia',
      'asistente ia gaia',
      'gaia autoalojado',
      'heygaia ollama',
      'gaia composio',
      'gaia vs chatgpt',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
      'Gemini',
    ],
    current_hardware_mentioned: [
      'Linux server',
      'Mac',
    ],
    leadAnswerBlock: '**GAIA es un asistente proactivo de The Experience Company que se usa como servicio de pago o autoalojado con fines no comerciales.** **Un servidor propio puede usar un modelo local de Ollama, pero conectar Gmail o Calendar pasa por tu propio proyecto de Composio.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede GAIA ejecutarse por completo en tu equipo?',
        answer: 'En parte. El servidor, la base de datos y los archivos corren en tu hardware y el modelo puede ser un Ollama local, pero conexiones como Gmail usan Composio, un servicio externo.',
        bullets: [
          'El autoalojamiento pide unos 8 GB de RAM en servidor Linux o Mac.',
          'Gratis solo para uso no comercial.',
          'El plan Pro alojado figura a 30 $ al mes.',
          'La ejecución local de código está desactivada por defecto.',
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
        label: 'Antes de instalar GAIA',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es GAIA?',
        anchor: 'what-is-gaia',
      },
      {
        label: 'Dónde conseguirlo',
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
            text: 'GAIA es un asistente que trabaja dentro de tu correo, calendario, tareas y otras apps y puede actuar por horario o por eventos.',
          },
          {
            type: 'plain-terms',
            text: 'Conectas tus cuentas y prepara resúmenes y borradores, en la nube del fabricante o en tu servidor.',
          },
        ],
        items: [
          'Mantenimiento: la última versión de la API es la 0.28.0, del 8 de diciembre de 2026, y el repositorio tuvo commits el 25 de diciembre de 2026; no aplica aviso de proyecto abandonado.',
          'Nombre: no es el [GAIA de AMD](/es/power-local-llm/amd-gaia-review), que es otro proyecto.',
          'Licencia: PolyForm Noncommercial 1.0.0; usarlo en una empresa requiere licencia enterprise.',
          'Fabricante: The Experience Company, Inc., sociedad de Delaware, Estados Unidos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se apoya en las páginas del fabricante, la documentación, la licencia y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado GAIA, así que no evalúa la calidad de borradores ni automatizaciones. Los precios en tu país pueden variar según impuestos locales.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar GAIA',
        content: '**Antes de instalar, identifica los servicios externos necesarios y lo que permite la licencia.**',
        items: [
          'No se ve de entrada: según la [documentación de integraciones](https://docs.heygaia.io/self-hosting/composio-integrations), Gmail, Calendar, Slack y otras apps necesitan tu propio proyecto y clave de Composio.',
          'Límite conocido: la [guía de escritorio](https://docs.heygaia.io/self-hosting/desktop-app) dice que conectar la app a tu servidor faltaba en la versión que cita; comprueba la actual o usa el navegador.',
          'Cuidado: el [entorno local de código](https://docs.heygaia.io/self-hosting/ai-models-and-tools), opcional, necesita el socket de Docker, que la documentación equipara a acceso root al servidor.',
          'Alternativas: [CowAgent](/es/power-local-llm/cowagent-review), agente con licencia MIT y canales de chat, o [Agentic Inbox](/es/power-local-llm/agentic-inbox-review) para correo en tu cuenta de Cloudflare.',
          'Lo que aporta esta página: servicios externos, límite de licencia y flujo de datos en un solo sitio.',
        ],
        note: 'Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-gaia',
        title: '¿Qué es GAIA?',
        content: [
          '**GAIA es un asistente que se conecta a tus herramientas y actúa solo: clasifica correo, redacta respuestas, prepara reuniones y ejecuta flujos.** Mantiene una memoria que puedes editar, exportar o borrar.',
          'Además de la web, el fabricante cita apps de escritorio y móvil y acceso por WhatsApp, Telegram, Slack y Discord. Se pueden añadir servidores MCP. El código está en [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Usa el servicio alojado o instala un servidor con un comando.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Autoalojado',
            'Cómo conseguirlo': 'curl -fsSL https://heygaia.io/install.sh | sh ([guía](https://docs.heygaia.io/self-hosting/walkthrough))',
          },
          {
            'Opción': 'App de escritorio',
            'Cómo conseguirlo': '[heygaia.io/download](https://heygaia.io/download) para macOS, Windows y Linux (beta según el repositorio)',
          },
          {
            'Opción': 'Pro alojado',
            'Cómo conseguirlo': '30 $ al mes ([precios](https://heygaia.io/pricing)); dos meses gratis al pagar por año',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[heygaia.io](https://heygaia.io)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[heygaia.io/privacy](https://heygaia.io/privacy)',
          },
          {
            'Opción': 'Licencia',
            'Cómo conseguirlo': '[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/theexperiencecompany/gaia)',
          },
        ],
        note: 'El script instala la herramienta de línea de comandos de GAIA y, si aceptas, Docker y el servidor. PromptQuorum no lo ha ejecutado.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Bastan unos 8 GB de RAM y un proveedor de IA para empezar.**',
        ],
        columns: [
          'Aspecto',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'Hardware',
            'Lo que dicen las fuentes': 'Servidor Linux o Mac con unos 8 GB de RAM, según el README',
          },
          {
            Aspecto: 'Software',
            'Lo que dicen las fuentes': 'Docker, que instala el comando si falta',
          },
          {
            Aspecto: 'Proveedor de IA',
            'Lo que dicen las fuentes': 'OpenAI, OpenRouter, Gemini, Ollama local o un servidor compatible con OpenAI',
          },
          {
            Aspecto: 'Ollama en Linux',
            'Lo que dicen las fuentes': 'Debe escuchar más allá de localhost para el contenedor; limita el acceso con un cortafuegos',
          },
          {
            Aspecto: 'Conexiones con apps',
            'Lo que dicen las fuentes': 'Tu propio proyecto de Composio',
          },
          {
            Aspecto: 'Ejecución de código',
            'Lo que dicen las fuentes': 'Desactivada por defecto; entorno local o el servicio en la nube E2B',
          },
        ],
        note: 'Los 8 GB son para GAIA; un modelo local necesita memoria adicional.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Los siguientes puntos salen del README y la documentación; no se ha probado ninguno.**',
        ],
        items: [
          '**Tareas proactivas.** La clasificación del correo, los resúmenes y recordatorios empiezan al conectar la herramienta.',
          '**Flujos de trabajo.** Automatizaciones en lenguaje natural, por horario o por evento.',
          '**Herramientas sin clave.** La búsqueda usa DuckDuckGo y un navegador en tu servidor lee las páginas ([documentación](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).',
          '**Voz.** Se anuncian llamadas y palabra de activación en el dispositivo; no se verificó su disponibilidad autoalojada.',
          '**Equipo.** Un administrador puede invitar miembros que comparten las claves de IA.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Al autoalojar, la base de datos y los archivos quedan en tu servidor, pero no todas las peticiones.** Con un modelo alojado, los prompts van a ese proveedor; con Composio, las conexiones y llamadas pasan por Composio; las claves de búsqueda y entorno añaden más servicios.',
          'Para el servicio alojado, la [política de privacidad](https://heygaia.io/privacy) dice que el contenido enviado y los datos conectados se comparten con proveedores de modelos, y que el contenido que envías puede usarse para mejorar el servicio, salvo el de cuentas conectadas.',
          'En el código, el [cliente de analítica PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) solo arranca si se configuran un token de proyecto y un host.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no capturó el tráfico de una instalación propia. Según los términos, el uso autoalojado del código se rige por la licencia PolyForm.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Sin conexión.** No se probó si una instancia con Ollama funciona sin internet.',
          '**Otra telemetría.** Solo se leyó la condición de arranque del cliente de analítica.',
          '**Calidad.** Borradores, clasificación y acciones en navegador no se han verificado.',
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
            'Aplicación': '[CowAgent](/es/power-local-llm/cowagent-review)',
            Plataformas: 'macOS, Windows, Linux, Android, iOS',
            'Precio / licencia': 'App gratis, nube de pago / MIT',
            'Diferencia clave': 'Agente con canales de chat y app de escritorio',
          },
          {
            'Aplicación': '[Agentic Inbox](/es/power-local-llm/agentic-inbox-review)',
            Plataformas: 'Web, en tu cuenta de Cloudflare',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Cliente de correo con agente que lee y redacta',
          },
        ],
        note: 'Comprueba las condiciones actuales en cada proyecto; ninguno se ha probado frente a GAIA.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es GAIA de código abierto?',
            a: 'El fabricante lo llama así. La licencia PolyForm Noncommercial limita el uso a fines no comerciales, por lo que no es una licencia de código abierto aprobada por la OSI.',
          },
          {
            q: '¿De verdad es gratis autoalojarlo?',
            a: 'El código es gratis para uso no comercial; pagas la API del modelo, las integraciones de pago y el alojamiento.',
          },
          {
            q: '¿Hay versión en la nube?',
            a: 'Sí, un plan Pro de pago y una oferta para empresas con precio a medida.',
          },
          {
            q: '¿Qué versión describe esta página?',
            a: 'La versión 0.28.0 de la API, del 8 de diciembre de 2026; el repositorio cambia a diario.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'GAIA es un asistente amplio para quien quiere gestionar correo, calendario y chats en un solo lugar y acepta una nube de pago o un servidor que mantener. Encaja mal en empresas sin licencia enterprise o en quien no quiera servicios externos entre el asistente y sus cuentas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README de GAIA](https://github.com/theexperiencecompany/gaia), leídos el 25 de diciembre de 2026.',
          '[Versión api-v0.28.0](https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0), 8 de diciembre de 2026.',
          '[Guía de autoalojamiento](https://docs.heygaia.io/self-hosting/walkthrough), [modelos y herramientas](https://docs.heygaia.io/self-hosting/ai-models-and-tools) e [integraciones](https://docs.heygaia.io/self-hosting/composio-integrations).',
          '[Precios](https://heygaia.io/pricing), [privacidad](https://heygaia.io/privacy) y [términos](https://heygaia.io/terms).',
          '[Código del cliente PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) y [licencia](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[CowAgent](/es/power-local-llm/cowagent-review) — un agente personal con memoria y canales de chat.',
          '[Agentic Inbox](/es/power-local-llm/agentic-inbox-review) — un cliente de correo autoalojado con agente de IA.',
          '[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local.',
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
    title: 'Análise do GAIA: Gmail auto-hospedado passa pela Composio',
    seoTitle: 'Análise do GAIA: Gmail próprio passa pela Composio',
    intro: 'O GAIA, da [The Experience Company](https://heygaia.io), é um assistente pessoal que faz a triagem de e-mails, prepara reuniões e executa fluxos, hospedado pelo fabricante ou no seu servidor. Esta análise se baseia no site oficial, na documentação e no repositório, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o GAIA.',
    metaDescription: 'Análise do GAIA: no servidor próprio, Gmail e Agenda se conectam por um projeto seu na Composio, e a licença permite somente uso não comercial.',
    twitterDescription: 'Análise do GAIA: assistente auto-hospedável, conexões via Composio e licença não comercial.',
    audience: 'Quem quer um assistente auto-hospedado para e-mail e agenda e precisa saber quais serviços externos, licença e hardware estão envolvidos.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gaia análise',
    targetKeywords: [
      'gaia análise',
      'heygaia',
      'assistente ia gaia',
      'gaia auto-hospedado',
      'heygaia ollama',
      'gaia composio',
      'gaia vs chatgpt',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
      'Gemini',
    ],
    current_hardware_mentioned: [
      'Linux server',
      'Mac',
    ],
    leadAnswerBlock: '**O GAIA é um assistente proativo da The Experience Company, usado como serviço pago ou auto-hospedado para fins não comerciais.** **Um servidor próprio pode usar um modelo local no Ollama, mas conectar Gmail ou Agenda passa por um projeto seu na Composio.**',
    quickAnswerTop: {
      pt: {
        question: 'O GAIA roda totalmente na sua máquina?',
        answer: 'Em parte. Servidor, banco de dados e arquivos rodam no seu hardware e o modelo pode ser um Ollama local, mas conexões como o Gmail usam a Composio, um serviço externo.',
        bullets: [
          'Auto-hospedar pede cerca de 8 GB de RAM em servidor Linux ou Mac.',
          'Grátis apenas para uso não comercial.',
          'O plano Pro hospedado aparece por US$ 30 ao mês.',
          'A execução local de código vem desativada.',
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
        label: 'Antes de instalar o GAIA',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o GAIA?',
        anchor: 'what-is-gaia',
      },
      {
        label: 'Onde obter',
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
            text: 'O GAIA é um assistente que trabalha no seu e-mail, agenda, tarefas e outros apps e age por horário ou por evento.',
          },
          {
            type: 'plain-terms',
            text: 'Você conecta suas contas e ele prepara resumos e rascunhos, na nuvem do fabricante ou no seu servidor.',
          },
        ],
        items: [
          'Manutenção: a versão mais recente da API é a 0.28.0, de 8 de dezembro de 2026, e o repositório teve commits em 25 de dezembro de 2026; sem aviso de projeto parado.',
          'Nome: não é o [GAIA da AMD](/pt/power-local-llm/amd-gaia-review), que é outro projeto.',
          'Licença: PolyForm Noncommercial 1.0.0; uso em empresa exige licença enterprise.',
          'Fabricante: The Experience Company, Inc., empresa de Delaware, Estados Unidos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se apoia nas páginas do fabricante, na documentação, na licença e no repositório, lidos em 25 de dezembro de 2026. O PromptQuorum não executou o GAIA, portanto não avalia a qualidade dos rascunhos e automações. Os preços no Brasil podem variar bastante devido a impostos de importação.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o GAIA',
        content: '**Antes de instalar, veja quais serviços externos são necessários e o que a licença permite.**',
        items: [
          'Não aparece de cara: segundo a [documentação de integrações](https://docs.heygaia.io/self-hosting/composio-integrations), Gmail, Agenda, Slack e outros exigem um projeto e uma chave seus na Composio.',
          'Limite conhecido: o [guia do app de desktop](https://docs.heygaia.io/self-hosting/desktop-app) diz que a conexão com servidor próprio faltava na versão citada; confira a atual ou use o navegador.',
          'Cuidado: o [ambiente local de código](https://docs.heygaia.io/self-hosting/ai-models-and-tools), opcional, precisa do socket do Docker, que a documentação equipara a acesso root ao servidor.',
          'Alternativas: [CowAgent](/pt/power-local-llm/cowagent-review), agente com licença MIT e canais de chat, ou [Agentic Inbox](/pt/power-local-llm/agentic-inbox-review) para e-mail na sua conta Cloudflare.',
          'O que esta página acrescenta: serviços externos, limite de licença e fluxo de dados em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-gaia',
        title: 'O que é o GAIA?',
        content: [
          '**O GAIA é um assistente que se conecta às suas ferramentas e trabalha sozinho: organiza e-mails, rascunha respostas, prepara reuniões e roda fluxos.** Mantém uma memória que você pode editar, exportar ou apagar.',
          'Além da web, o fabricante cita apps de desktop e celular e acesso por WhatsApp, Telegram, Slack e Discord. Servidores MCP podem virar ferramentas. O código está em [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Use o serviço hospedado ou instale um servidor com um comando.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Auto-hospedagem',
            'Como obter': 'curl -fsSL https://heygaia.io/install.sh | sh ([guia](https://docs.heygaia.io/self-hosting/walkthrough))',
          },
          {
            'Opção': 'App de desktop',
            'Como obter': '[heygaia.io/download](https://heygaia.io/download) para macOS, Windows e Linux (beta segundo o repositório)',
          },
          {
            'Opção': 'Pro hospedado',
            'Como obter': 'US$ 30 por mês ([preços](https://heygaia.io/pricing)); dois meses grátis no plano anual',
          },
          {
            'Opção': 'Site',
            'Como obter': '[heygaia.io](https://heygaia.io)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[heygaia.io/privacy](https://heygaia.io/privacy)',
          },
          {
            'Opção': 'Licença',
            'Como obter': '[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/theexperiencecompany/gaia)',
          },
        ],
        note: 'O script instala a ferramenta de linha de comando do GAIA e, com sua concordância, o Docker e o servidor. O PromptQuorum não o executou.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Cerca de 8 GB de RAM e um provedor de IA bastam para começar.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Hardware',
            'O que dizem as fontes': 'Servidor Linux ou Mac com cerca de 8 GB de RAM, segundo o README',
          },
          {
            Item: 'Software',
            'O que dizem as fontes': 'Docker, instalado pelo comando se faltar',
          },
          {
            Item: 'Provedor de IA',
            'O que dizem as fontes': 'OpenAI, OpenRouter, Gemini, Ollama local ou servidor compatível com OpenAI',
          },
          {
            Item: 'Ollama no Linux',
            'O que dizem as fontes': 'Precisa escutar além do localhost para o contêiner; limite o acesso com firewall',
          },
          {
            Item: 'Conexões com apps',
            'O que dizem as fontes': 'Um projeto seu na Composio',
          },
          {
            Item: 'Execução de código',
            'O que dizem as fontes': 'Desativada por padrão; ambiente local ou o serviço em nuvem E2B',
          },
        ],
        note: 'Os 8 GB valem para o GAIA; um modelo local precisa de memória extra.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Os itens abaixo vêm do README e da documentação; nenhum foi testado.**',
        ],
        items: [
          '**Tarefas proativas.** Triagem de e-mail, resumos de reunião e lembretes começam ao conectar a ferramenta.',
          '**Fluxos de trabalho.** Automações descritas em linguagem comum, por horário ou evento.',
          '**Ferramentas sem chave.** A busca usa DuckDuckGo e um navegador no seu servidor lê as páginas ([documentação](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).',
          '**Voz.** Chamadas e palavra de ativação no dispositivo são citadas; a disponibilidade auto-hospedada não foi verificada.',
          '**Equipe.** Um administrador pode convidar membros que compartilham as chaves de IA.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Ao auto-hospedar, banco e arquivos ficam no seu servidor, mas nem toda requisição fica.** Com modelo hospedado, os prompts vão para esse provedor; com a Composio, conexões e chamadas passam por ela; chaves de busca e ambiente adicionam outros serviços.',
          'No serviço hospedado, a [política de privacidade](https://heygaia.io/privacy) diz que o conteúdo enviado e os dados conectados são compartilhados com provedores de modelos, e que o conteúdo que você envia pode ser usado para melhorar o serviço, exceto o de contas conectadas.',
          'No código, o [cliente de análise PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) só inicia quando há um token de projeto e um host configurados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não capturou o tráfego de uma instalação própria. Segundo os termos, o uso auto-hospedado do código segue a licença PolyForm.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Sem internet.** Não foi testado se uma instância com Ollama funciona offline.',
          '**Outra telemetria.** Só foi lida a condição de início do cliente de análise.',
          '**Qualidade.** Rascunhos, triagem e ações no navegador não foram verificados.',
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
            Aplicativo: '[CowAgent](/pt/power-local-llm/cowagent-review)',
            Plataformas: 'macOS, Windows, Linux, Android, iOS',
            'Preço / licença': 'App grátis, nuvem paga / MIT',
            'Principal diferença': 'Agente com canais de chat e app de desktop',
          },
          {
            Aplicativo: '[Agentic Inbox](/pt/power-local-llm/agentic-inbox-review)',
            Plataformas: 'Web, na sua conta Cloudflare',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Cliente de e-mail com agente que lê e rascunha',
          },
        ],
        note: 'Confira os termos atuais em cada projeto; nenhum foi testado contra o GAIA.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O GAIA é código aberto?',
            a: 'O fabricante o chama assim. A licença PolyForm Noncommercial limita o uso a fins não comerciais, portanto não é uma licença de código aberto aprovada pela OSI.',
          },
          {
            q: 'Auto-hospedar é mesmo de graça?',
            a: 'O código é grátis para uso não comercial; você paga a API do modelo, integrações pagas e hospedagem.',
          },
          {
            q: 'Existe versão em nuvem?',
            a: 'Sim, um plano Pro pago e uma oferta para empresas com preço sob consulta.',
          },
          {
            q: 'Que versão esta página descreve?',
            a: 'A versão 0.28.0 da API, de 8 de dezembro de 2026; o repositório muda diariamente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O GAIA é um assistente abrangente para quem quer cuidar de e-mail, agenda e chats em um só lugar e aceita uma nuvem paga ou um servidor para manter. Serve mal a empresas sem licença enterprise ou a quem não quer serviços externos entre o assistente e suas contas.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README do GAIA](https://github.com/theexperiencecompany/gaia), lidos em 25 de dezembro de 2026.',
          '[Versão api-v0.28.0](https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0), 8 de dezembro de 2026.',
          '[Guia de auto-hospedagem](https://docs.heygaia.io/self-hosting/walkthrough), [modelos e ferramentas](https://docs.heygaia.io/self-hosting/ai-models-and-tools) e [integrações](https://docs.heygaia.io/self-hosting/composio-integrations).',
          '[Preços](https://heygaia.io/pricing), [privacidade](https://heygaia.io/privacy) e [termos](https://heygaia.io/terms).',
          '[Código do cliente PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) e [licença](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[CowAgent](/pt/power-local-llm/cowagent-review) — um agente pessoal com memória e canais de chat.',
          '[Agentic Inbox](/pt/power-local-llm/agentic-inbox-review) — um cliente de e-mail auto-hospedado com agente de IA.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local.',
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
    title: 'GAIAレビュー：自前運用のGmail接続はComposio経由',
    seoTitle: 'GAIAレビュー：自前運用のGmail接続はComposio経由',
    intro: '[The Experience Company](https://heygaia.io)のGAIAは、メールの仕分け、会議の準備、ワークフロー実行を行う個人向けアシスタントで、開発元のホスト版と自前サーバー版があります。本レビューは2026年12月25日に確認した公式サイト、文書、リポジトリに基づきます。PromptQuorumはGAIAを導入も検証もしていません。',
    metaDescription: 'GAIAレビュー。自前サーバーではGmailやカレンダーの接続に自分のComposioプロジェクトが必要で、ライセンスは非商用利用に限られます。要件と注意点を整理。',
    twitterDescription: 'GAIAレビュー：自前運用できるアシスタント。接続はComposio経由、ライセンスは非商用です。',
    audience: 'メールと予定を扱う自前運用アシスタントを検討し、必要な外部サービス、ライセンス、機材を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gaia レビュー',
    targetKeywords: [
      'gaia レビュー',
      'heygaia',
      'gaia aiアシスタント',
      'gaia セルフホスト',
      'heygaia ollama',
      'gaia composio',
      'gaia chatgpt 比較',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
      'Gemini',
    ],
    current_hardware_mentioned: [
      'Linux server',
      'Mac',
    ],
    leadAnswerBlock: '**GAIAはThe Experience Companyの先回り型アシスタントで、有料サービスか、非商用の自前運用で使えます。** **自前サーバーではローカルのOllamaモデルを使えますが、GmailやカレンダーはあなたのComposioプロジェクト経由で接続します。**',
    quickAnswerTop: {
      ja: {
        question: 'GAIAは手元の機材だけで動きますか？',
        answer: '一部は動きます。サーバー、データベース、ファイルは手元にあり、モデルもローカルのOllamaにできますが、Gmailなどの接続には外部サービスのComposioを使います。',
        bullets: [
          '自前運用はLinuxサーバーかMacで約8GBのRAMが目安です。',
          '無料なのは非商用利用のみです。',
          'ホスト版Proは月30ドルと掲載されています。',
          'ローカルのコード実行は初期状態で無効です。',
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
        label: 'GAIAを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'GAIAとは',
        anchor: 'what-is-gaia',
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
        label: '出典で確認できる機能',
        anchor: 'key-features',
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
            text: 'GAIAはメール、予定、タスクなどの中で働き、時刻やイベントをきっかけに動くアシスタントです。',
          },
          {
            type: 'plain-terms',
            text: 'アカウントを接続すると、開発元のクラウドか自分のサーバーで要約や下書きを用意します。',
          },
        ],
        items: [
          '保守状況：最新のAPI版は2026年12月8日の0.28.0で、2026年12月25日にもコミットがあり、更新停止の警告は対象外です。',
          '名称：AMDの[GAIA](/ja/power-local-llm/amd-gaia-review)とは別のプロジェクトです。',
          'ライセンス：PolyForm Noncommercial 1.0.0。企業内の利用にはエンタープライズ契約が必要です。',
          '開発元：The Experience Company, Inc.（米国デラウェア州の法人）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは2026年12月25日に確認した開発元のページ、文書、ライセンス、リポジトリに基づきます。PromptQuorumはGAIAを実行していないため、下書きや自動化の品質は評価していません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'GAIAを入れる前に',
        content: '**導入前に、必要な外部サービスとライセンスの範囲を確認してください。**',
        items: [
          '見落としやすい点：[連携の文書](https://docs.heygaia.io/self-hosting/composio-integrations)によると、Gmail、カレンダー、Slackなどには自分のComposioプロジェクトとキーが必要です。',
          '既知の制限：[デスクトップ版の案内](https://docs.heygaia.io/self-hosting/desktop-app)は、記載の版には自前サーバー接続がなかったとしています。現行版を確認するか、ブラウザを使ってください。',
          '注意：任意の[ローカルコード実行環境](https://docs.heygaia.io/self-hosting/ai-models-and-tools)はDockerソケットを必要とし、文書はサーバーのroot権限と同等だと説明しています。',
          '代替候補：チャット連携を持つMITライセンスの[CowAgent](/ja/power-local-llm/cowagent-review)や、自分のCloudflareで動くメール向けの[Agentic Inbox](/ja/power-local-llm/agentic-inbox-review)があります。',
          'このページの追加点：外部サービス、ライセンス制限、データの流れをまとめています。',
        ],
        note: '2026年12月25日に確認しました。',
      },
      overview: {
        id: 'what-is-gaia',
        title: 'GAIAとは',
        content: [
          '**GAIAはツールに接続して自分で動くアシスタントで、メール仕分け、返信の下書き、会議前の要約、ワークフローを担います。** 記憶は編集、書き出し、削除ができます。',
          'Web版のほか、デスクトップ版とモバイル版、WhatsApp、Telegram、Slack、Discordからの利用が案内されています。MCPサーバーを道具として追加できます。コードは[theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ホスト版を使うか、コマンド1つでサーバーを導入します。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '自前運用',
            '入手先': 'curl -fsSL https://heygaia.io/install.sh | sh（[手順](https://docs.heygaia.io/self-hosting/walkthrough)）',
          },
          {
            '項目': 'デスクトップ版',
            '入手先': '[heygaia.io/download](https://heygaia.io/download)。macOS、Windows、Linux向け（リポジトリではベータ）',
          },
          {
            '項目': 'ホスト版Pro',
            '入手先': '月30ドル（[料金](https://heygaia.io/pricing)）。年払いは2か月分無料',
          },
          {
            '項目': '公式サイト',
            '入手先': '[heygaia.io](https://heygaia.io)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先': '[heygaia.io/privacy](https://heygaia.io/privacy)',
          },
          {
            '項目': 'ライセンス',
            '入手先': '[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GitHub](https://github.com/theexperiencecompany/gaia)',
          },
        ],
        note: '導入スクリプトはGAIAのコマンドラインツールを入れ、同意するとDockerとサーバーも導入します。PromptQuorumは実行していません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**約8GBのRAMとAIプロバイダー1つで始められます。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'ハードウェア',
            '出典の記載': '約8GBのRAMを持つLinuxサーバーかMac（README記載）',
          },
          {
            '項目': 'ソフトウェア',
            '出典の記載': 'Docker。なければ導入コマンドが入れます',
          },
          {
            '項目': 'AIプロバイダー',
            '出典の記載': 'OpenAI、OpenRouter、Gemini、ローカルOllama、OpenAI互換サーバー',
          },
          {
            '項目': 'LinuxのOllama',
            '出典の記載': 'コンテナから届くようlocalhost以外でも待ち受ける必要があります。ファイアウォールで制限してください',
          },
          {
            '項目': 'アプリ接続',
            '出典の記載': '自分のComposioプロジェクト',
          },
          {
            '項目': 'コード実行',
            '出典の記載': '初期状態は無効。ローカル環境かクラウドのE2B',
          },
        ],
        note: '8GBはGAIA本体の目安で、ローカルモデルには追加のメモリが要ります。',
      },
      features: {
        id: 'key-features',
        title: '出典で確認できる機能',
        content: [
          '**以下はREADMEと文書に基づく内容で、いずれも未検証です。**',
        ],
        items: [
          '**先回りの処理。** 対応ツールを接続すると、メール仕分け、会議の要約、通知が始まります。',
          '**ワークフロー。** 普通の文章で指定し、時刻やイベントで実行します。',
          '**キー不要の道具。** Web検索はDuckDuckGoを使い、ページはサーバー上のブラウザが読みます（[文書](https://docs.heygaia.io/self-hosting/ai-models-and-tools)）。',
          '**音声。** 通話と端末内の起動語が案内されていますが、自前運用で使えるかは未確認です。',
          '**チーム利用。** 管理者はAIキーを共有するメンバーを招待できます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**自前運用ではデータベースとファイルは手元に残りますが、すべての通信が内部で完結するわけではありません。** ホスト型モデルならプロンプトはその提供元へ、Composioを使えば接続と操作はComposio経由になり、検索や実行環境のキーを足すと外部サービスが増えます。',
          'ホスト版について[プライバシーポリシー](https://heygaia.io/privacy)は、送信内容と接続データをAIモデル提供元と共有し、送信内容はサービス改善に使う場合があると述べています（接続アカウントの内容は除く）。',
          'ソース上、[PostHogの分析クライアント](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)はプロジェクトトークンとホストを設定した場合にのみ起動します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumは自前運用環境の通信を記録していません。利用規約では、自前運用でのコード利用はPolyFormライセンスに従います。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**オフライン利用。** Ollama構成がインターネットなしで動くかは試していません。',
          '**その他の計測。** 分析クライアントの起動条件のみ確認しました。',
          '**品質。** 下書き、仕分け、ブラウザ操作は未検証です。',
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
            'アプリ': '[CowAgent](/ja/power-local-llm/cowagent-review)',
            '対応環境': 'macOS、Windows、Linux、Android、iOS',
            '価格／ライセンス': 'アプリ無料、クラウドは有料／MIT',
            '主な違い': 'チャット連携とデスクトップ版を持つエージェント',
          },
          {
            'アプリ': '[Agentic Inbox](/ja/power-local-llm/agentic-inbox-review)',
            '対応環境': 'Web（自分のCloudflare）',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'メールを読んで下書きするクライアント',
          },
        ],
        note: '最新の条件は各プロジェクトで確認してください。GAIAとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'GAIAはオープンソースですか？',
            a: '開発元はそう呼んでいます。ただしPolyForm Noncommercialは非商用に限るため、OSI承認のオープンソースライセンスではありません。',
          },
          {
            q: '自前運用は本当に無料ですか？',
            a: '非商用ならコードは無料ですが、モデルAPI、有料連携、サーバー代は自己負担です。',
          },
          {
            q: 'クラウド版はありますか？',
            a: 'はい。有料のProプランと、個別見積もりの法人向けがあります。',
          },
          {
            q: 'このページはどの版が対象ですか？',
            a: '2026年12月8日のAPI版0.28.0です。リポジトリは毎日更新されます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'GAIAは、メール、予定、チャットをまとめて任せたい人向けの多機能アシスタントです。有料クラウドか自分で保守するサーバーが前提になります。法人契約のない企業や、アシスタントとアカウントの間に外部サービスを挟みたくない人には向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[GAIAのリポジトリとREADME](https://github.com/theexperiencecompany/gaia)、2026年12月25日確認。',
          '[リリースapi-v0.28.0](https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0)、2026年12月8日。',
          '[自前運用の手順](https://docs.heygaia.io/self-hosting/walkthrough)、[モデルと道具](https://docs.heygaia.io/self-hosting/ai-models-and-tools)、[連携](https://docs.heygaia.io/self-hosting/composio-integrations)。',
          '[料金](https://heygaia.io/pricing)、[プライバシー](https://heygaia.io/privacy)、[利用規約](https://heygaia.io/terms)。',
          '[PostHogクライアントのソース](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)と[ライセンス](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[CowAgent](/ja/power-local-llm/cowagent-review) — 記憶とチャット連携を持つ個人向けエージェント。',
          '[Agentic Inbox](/ja/power-local-llm/agentic-inbox-review) — AIエージェント付きの自前運用メールクライアント。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'GAIA 评测：自托管连接 Gmail 需经 Composio',
    seoTitle: 'GAIA 评测：自托管连接 Gmail 需经 Composio',
    intro: '[The Experience Company](https://heygaia.io) 的 GAIA 是个人助理，可分拣邮件、准备会议并运行工作流，既有厂商托管版，也可部署在自己的服务器上。本评测依据 2026年12月25日读取的官网、文档和代码仓库；PromptQuorum 没有安装或测试 GAIA。',
    metaDescription: 'GAIA 评测：自托管时 Gmail 和日历要通过你自己的 Composio 项目连接，许可证仅限非商业使用。整理硬件要求、费用、数据流向与安装前须知。',
    twitterDescription: 'GAIA 评测：可自托管的助理，但应用连接经由 Composio，许可证仅限非商业。',
    audience: '想要处理邮件和日历的自托管助理、并需了解外部服务、许可证和硬件要求的用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gaia 评测',
    targetKeywords: [
      'gaia 评测',
      'heygaia',
      'gaia ai 助理',
      'gaia 自托管',
      'heygaia ollama',
      'gaia composio',
      'gaia 对比 chatgpt',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
      'Gemini',
    ],
    current_hardware_mentioned: [
      'Linux server',
      'Mac',
    ],
    leadAnswerBlock: '**GAIA 是 The Experience Company 的主动式助理，可付费使用，或出于非商业目的自托管。** **自建服务器可使用本地 Ollama 模型，但连接 Gmail 或日历要经过你自己的 Composio 项目。**',
    quickAnswerTop: {
      zh: {
        question: 'GAIA 能完全在自己的机器上运行吗？',
        answer: '只能部分实现。服务器、数据库和文件在你的硬件上，模型可用本地 Ollama，但 Gmail 等应用连接依赖外部服务 Composio。',
        bullets: [
          '自托管需约 8GB 内存的 Linux 服务器或 Mac。',
          '仅非商业用途免费。',
          '托管版 Pro 标价每月 30 美元。',
          '本地代码执行默认关闭。',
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
        label: '安装 GAIA 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'GAIA 是什么？',
        anchor: 'what-is-gaia',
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
        label: '来源可证实的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '未能核实的内容',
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
            text: 'GAIA 是在邮件、日历、任务等应用中工作、可按时间或事件自动行动的助理。',
          },
          {
            type: 'plain-terms',
            text: '连接账号后，它在厂商云端或你的服务器上准备简报和草稿。',
          },
        ],
        items: [
          '维护情况：最新 API 版本为 2026年12月8日的 0.28.0，仓库在 2026年12月25日仍有提交，不适用停更警告。',
          '名称：与 AMD 的 [GAIA](/zh/power-local-llm/amd-gaia-review) 是不同项目。',
          '许可：PolyForm Noncommercial 1.0.0，企业内部使用需企业许可。',
          '厂商：The Experience Company, Inc.，美国特拉华州公司。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于 2026年12月25日读取的厂商页面、文档、许可证和代码仓库。PromptQuorum 未运行 GAIA，因此不评价草稿和自动化质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 GAIA 之前',
        content: '**安装前请弄清需要哪些外部服务，以及许可证允许什么。**',
        items: [
          '容易忽略：[集成文档](https://docs.heygaia.io/self-hosting/composio-integrations)说明，Gmail、日历、Slack 等应用需要你自己的 Composio 项目和密钥。',
          '已知限制：[桌面应用指南](https://docs.heygaia.io/self-hosting/desktop-app)称其提到的版本尚不能连接自建服务器；请核对当前版本或改用浏览器。',
          '注意：可选的[本地代码沙箱](https://docs.heygaia.io/self-hosting/ai-models-and-tools)需要 Docker 套接字，文档称其等同于服务器 root 权限。',
          '替代方案：带聊天渠道的 MIT 许可智能体 [CowAgent](/zh/power-local-llm/cowagent-review)，或在自己 Cloudflare 账户上处理邮件的 [Agentic Inbox](/zh/power-local-llm/agentic-inbox-review)。',
          '本页补充：把外部服务、许可限制和数据流向放在一处。',
        ],
        note: '读取日期：2026年12月25日。',
      },
      overview: {
        id: 'what-is-gaia',
        title: 'GAIA 是什么？',
        content: [
          '**GAIA 是连接你的工具后自行工作的助理：分拣邮件、起草回复、会前简报和运行工作流。** 它保存可编辑、导出或删除的记忆。',
          '除网页版外，厂商还列出桌面和移动应用，以及通过 WhatsApp、Telegram、Slack、Discord 使用。可添加 MCP 服务器作为工具。代码位于 [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可使用托管服务，或用一条命令安装服务器。**',
        ],
        columns: [
          '项目',
          '获取途径',
        ],
        rows: [
          {
            '项目': '自托管',
            '获取途径': 'curl -fsSL https://heygaia.io/install.sh | sh（[指南](https://docs.heygaia.io/self-hosting/walkthrough)）',
          },
          {
            '项目': '桌面应用',
            '获取途径': '[heygaia.io/download](https://heygaia.io/download)，支持 macOS、Windows、Linux（仓库标注为测试版）',
          },
          {
            '项目': '托管版 Pro',
            '获取途径': '每月 30 美元（[价格](https://heygaia.io/pricing)），年付免两个月',
          },
          {
            '项目': '官网',
            '获取途径': '[heygaia.io](https://heygaia.io)',
          },
          {
            '项目': '隐私政策',
            '获取途径': '[heygaia.io/privacy](https://heygaia.io/privacy)',
          },
          {
            '项目': '许可证',
            '获取途径': '[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)',
          },
          {
            '项目': '源代码',
            '获取途径': '[GitHub](https://github.com/theexperiencecompany/gaia)',
          },
        ],
        note: '安装脚本会安装 GAIA 命令行工具，经你同意后安装 Docker 和服务器。PromptQuorum 未运行该脚本。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**约 8GB 内存和一个 AI 服务商即可开始。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '硬件',
            '来源说明': '约 8GB 内存的 Linux 服务器或 Mac（README 所述）',
          },
          {
            '项目': '软件',
            '来源说明': 'Docker，缺少时由安装命令装好',
          },
          {
            '项目': 'AI 服务商',
            '来源说明': 'OpenAI、OpenRouter、Gemini、本地 Ollama 或 OpenAI 兼容服务器',
          },
          {
            '项目': 'Linux 上的 Ollama',
            '来源说明': '须监听 localhost 以外地址供容器访问，请用防火墙限制',
          },
          {
            '项目': '应用连接',
            '来源说明': '你自己的 Composio 项目',
          },
          {
            '项目': '代码执行',
            '来源说明': '默认关闭；本地沙箱或云服务 E2B',
          },
        ],
        note: '8GB 指 GAIA 本身，本地模型需另外占用内存。',
      },
      features: {
        id: 'key-features',
        title: '来源可证实的功能',
        content: [
          '**以下内容来自 README 和文档，均未经测试。**',
        ],
        items: [
          '**主动任务。** 连接相应工具后，邮件分拣、会议简报和提醒自动开始。',
          '**工作流。** 用日常语言描述，按时间或事件触发。',
          '**无需密钥的工具。** 网页搜索走 DuckDuckGo，页面由服务器上的浏览器读取（[文档](https://docs.heygaia.io/self-hosting/ai-models-and-tools)）。',
          '**语音。** 列有通话和设备端唤醒词，自托管下是否可用未核实。',
          '**团队使用。** 管理员可邀请共享 AI 密钥的成员。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**自托管时数据库和文件留在你的服务器，但并非所有请求都留在本地。** 使用托管模型时提示词发给该服务商；使用 Composio 时连接和工具调用经由 Composio；添加搜索或沙箱密钥会引入更多服务。',
          '对于托管服务，[隐私政策](https://heygaia.io/privacy)称提交内容和已连接数据会与 AI 模型服务商共享，你提交的内容可能用于改进服务，但不包括已连接账户中的内容。',
          '源代码显示，[PostHog 分析客户端](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)仅在配置了项目令牌和主机时启动。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未抓取自托管安装的网络流量。服务条款称，自托管使用代码受 PolyForm 许可证约束。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**离线使用。** 未测试搭配 Ollama 的实例能否断网运行。',
          '**其他遥测。** 仅阅读了分析客户端的启动条件。',
          '**质量。** 草稿、分拣和浏览器操作未经核实。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[CowAgent](/zh/power-local-llm/cowagent-review)',
            '平台': 'macOS、Windows、Linux、Android、iOS',
            '价格 / 许可': '应用免费、云服务付费 / MIT',
            '主要区别': '带聊天渠道和桌面应用的智能体',
          },
          {
            '应用': '[Agentic Inbox](/zh/power-local-llm/agentic-inbox-review)',
            '平台': '网页（自己的 Cloudflare 账户）',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '带读信与起草智能体的邮件客户端',
          },
        ],
        note: '请以各项目页面的现行条款为准；未与 GAIA 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'GAIA 是开源软件吗？',
            a: '厂商称其开源。但 PolyForm Noncommercial 仅限非商业用途，因此并非 OSI 认可的开源许可证。',
          },
          {
            q: '自托管真的免费吗？',
            a: '非商业用途下代码免费，模型 API、付费集成和服务器费用自付。',
          },
          {
            q: '有云版本吗？',
            a: '有，付费 Pro 套餐以及按需报价的企业方案。',
          },
          {
            q: '本页描述哪个版本？',
            a: '2026年12月8日的 API 版本 0.28.0；仓库每天都在变化。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'GAIA 适合想在一处处理邮件、日历和聊天应用、并接受付费云服务或自行维护服务器的人。没有企业许可的公司，或不希望在助理与账户之间有外部服务的人，不太适合。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[GAIA 代码仓库与 README](https://github.com/theexperiencecompany/gaia)，2026年12月25日读取。',
          '[版本 api-v0.28.0](https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0)，2026年12月8日。',
          '[自托管指南](https://docs.heygaia.io/self-hosting/walkthrough)、[模型与工具](https://docs.heygaia.io/self-hosting/ai-models-and-tools)和[集成](https://docs.heygaia.io/self-hosting/composio-integrations)。',
          '[价格](https://heygaia.io/pricing)、[隐私政策](https://heygaia.io/privacy)和[条款](https://heygaia.io/terms)。',
          '[PostHog 客户端源码](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)和[许可证](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[CowAgent](/zh/power-local-llm/cowagent-review) — 带记忆和聊天渠道的个人智能体。',
          '[Agentic Inbox](/zh/power-local-llm/agentic-inbox-review) — 带 AI 智能体的自托管邮件客户端。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'مراجعة GAIA: ربط Gmail في خادمك يمر عبر Composio',
    seoTitle: 'مراجعة GAIA: ربط Gmail في خادمك يمر عبر Composio',
    intro: 'GAIA من [The Experience Company](https://heygaia.io) مساعد شخصي يفرز البريد ويحضّر الاجتماعات ويشغّل سير العمل، مستضافا لدى الشركة أو على خادمك. تستند هذه المراجعة إلى الموقع الرسمي والتوثيق والمستودع كما قُرئت في 25 ديسمبر 2026، ولم يثبّت PromptQuorum أداة GAIA ولم يختبرها.',
    metaDescription: 'مراجعة GAIA: على خادمك يُربط Gmail والتقويم عبر مشروع Composio خاص بك، والرخصة تقتصر على الاستخدام غير التجاري. المتطلبات والتنبيهات.',
    twitterDescription: 'مراجعة GAIA: مساعد باستضافة ذاتية، والربط عبر Composio، والرخصة غير تجارية.',
    audience: 'من يريد مساعدا باستضافة ذاتية للبريد والتقويم ويحتاج إلى معرفة الخدمات الخارجية والرخصة والعتاد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة gaia',
    targetKeywords: [
      'مراجعة gaia',
      'heygaia',
      'مساعد gaia بالذكاء الاصطناعي',
      'gaia استضافة ذاتية',
      'heygaia ollama',
      'gaia composio',
      'gaia مقابل chatgpt',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
      'Gemini',
    ],
    current_hardware_mentioned: [
      'Linux server',
      'Mac',
    ],
    leadAnswerBlock: '**GAIA مساعد استباقي من The Experience Company يُستخدم كخدمة مدفوعة أو باستضافة ذاتية لأغراض غير تجارية.** **يمكن للخادم الخاص استخدام نموذج Ollama محلي، لكن ربط Gmail أو التقويم يمر عبر مشروع Composio خاص بك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل GAIA بالكامل على جهازك؟',
        answer: 'جزئيا. الخادم وقاعدة البيانات والملفات على عتادك ويمكن أن يكون النموذج Ollama محليا، لكن روابط مثل Gmail تستخدم Composio وهي خدمة خارجية.',
        bullets: [
          'تحتاج الاستضافة الذاتية إلى نحو 8 جيجابايت من الذاكرة على خادم Linux أو Mac.',
          'مجانية للاستخدام غير التجاري فقط.',
          'خطة Pro المستضافة معلنة بسعر 30 دولارا شهريا.',
          'تنفيذ الشيفرة محليا معطل افتراضيا.',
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
        label: 'قبل تثبيت GAIA',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو GAIA؟',
        anchor: 'what-is-gaia',
      },
      {
        label: 'طرق الحصول عليه',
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
            text: 'GAIA مساعد يعمل داخل بريدك وتقويمك ومهامك وتطبيقات أخرى ويتصرف وفق جدول أو عند وقوع أحداث.',
          },
          {
            type: 'plain-terms',
            text: 'تربط حساباتك فيعدّ ملخصات ومسودات، في سحابة الشركة أو على خادمك.',
          },
        ],
        items: [
          'الصيانة: أحدث إصدار للواجهة هو 0.28.0 بتاريخ 8 ديسمبر 2026، وفي المستودع تغييرات بتاريخ 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'الاسم: ليس هو [GAIA من AMD](/ar/power-local-llm/amd-gaia-review)، فذاك مشروع آخر.',
          'الرخصة: PolyForm Noncommercial 1.0.0، واستخدامه داخل شركة يتطلب رخصة مؤسسات.',
          'الشركة: The Experience Company, Inc.، شركة مسجلة في ولاية ديلاوير الأمريكية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد هذه المراجعة على صفحات الشركة والتوثيق والرخصة والمستودع كما قُرئت في 25 ديسمبر 2026. لم يشغّل PromptQuorum أداة GAIA، لذا لا يقيّم جودة المسودات أو الأتمتة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت GAIA',
        content: '**اعرف قبل التثبيت الخدمات الخارجية المطلوبة وما تسمح به الرخصة.**',
        items: [
          'ما لا يظهر أولا: وفق [توثيق التكاملات](https://docs.heygaia.io/self-hosting/composio-integrations) يحتاج Gmail والتقويم وSlack وغيرها إلى مشروع ومفتاح Composio خاصين بك.',
          'قيد معروف: يذكر [دليل تطبيق سطح المكتب](https://docs.heygaia.io/self-hosting/desktop-app) أن الاتصال بخادمك لم يكن متاحا في الإصدار الذي يشير إليه، فتحقق من الإصدار الحالي أو استخدم المتصفح.',
          'تنبيه: [بيئة تنفيذ الشيفرة المحلية](https://docs.heygaia.io/self-hosting/ai-models-and-tools) الاختيارية تحتاج إلى مقبس Docker، ويعدّه التوثيق مساويا لصلاحية root على الخادم.',
          'البدائل: [CowAgent](/ar/power-local-llm/cowagent-review) وكيل برخصة MIT مع قنوات دردشة، أو [Agentic Inbox](/ar/power-local-llm/agentic-inbox-review) للبريد على حساب Cloudflare الخاص بك.',
          'ما تضيفه هذه الصفحة: الخدمات الخارجية وقيد الرخصة وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-gaia',
        title: 'ما هو GAIA؟',
        content: [
          '**GAIA مساعد يتصل بأدواتك ويعمل بنفسه: يفرز البريد ويصوغ الردود ويلخص قبل الاجتماعات ويشغّل سير العمل.** ويحتفظ بذاكرة يمكنك تعديلها أو تصديرها أو حذفها.',
          'إلى جانب تطبيق الويب تذكر الشركة تطبيقات لسطح المكتب والهاتف والوصول عبر WhatsApp وTelegram وSlack وDiscord. ويمكن إضافة خوادم MCP كأدوات. الشيفرة في [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**استخدم الخدمة المستضافة أو ثبّت خادما بأمر واحد.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'استضافة ذاتية',
            'طريقة الحصول': 'curl -fsSL https://heygaia.io/install.sh | sh ([الدليل](https://docs.heygaia.io/self-hosting/walkthrough))',
          },
          {
            'الخيار': 'تطبيق سطح المكتب',
            'طريقة الحصول': '[heygaia.io/download](https://heygaia.io/download) لأنظمة macOS وWindows وLinux (تجريبي حسب المستودع)',
          },
          {
            'الخيار': 'Pro المستضافة',
            'طريقة الحصول': '30 دولارا شهريا ([الأسعار](https://heygaia.io/pricing))، وشهران مجانا عند الدفع سنويا',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[heygaia.io](https://heygaia.io)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[heygaia.io/privacy](https://heygaia.io/privacy)',
          },
          {
            'الخيار': 'الرخصة',
            'طريقة الحصول': '[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/theexperiencecompany/gaia)',
          },
        ],
        note: 'يثبّت السكربت أداة سطر الأوامر الخاصة بـ GAIA ثم، بموافقتك، Docker والخادم. لم يشغّله PromptQuorum.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يكفي نحو 8 جيجابايت من الذاكرة ومزوّد ذكاء اصطناعي واحد للبدء.**',
        ],
        columns: [
          'البند',
          'ما تذكره المصادر',
        ],
        rows: [
          {
            'البند': 'العتاد',
            'ما تذكره المصادر': 'خادم Linux أو Mac بنحو 8 جيجابايت من الذاكرة حسب README',
          },
          {
            'البند': 'البرمجيات',
            'ما تذكره المصادر': 'Docker، ويثبته أمر الإعداد إن لم يوجد',
          },
          {
            'البند': 'مزوّد الذكاء الاصطناعي',
            'ما تذكره المصادر': 'OpenAI أو OpenRouter أو Gemini أو Ollama محلي أو خادم متوافق مع OpenAI',
          },
          {
            'البند': 'Ollama على Linux',
            'ما تذكره المصادر': 'يجب أن يستمع خارج localhost ليصل إليه الحاوية، فقيّد الوصول بجدار ناري',
          },
          {
            'البند': 'ربط التطبيقات',
            'ما تذكره المصادر': 'مشروع Composio خاص بك',
          },
          {
            'البند': 'تنفيذ الشيفرة',
            'ما تذكره المصادر': 'معطل افتراضيا؛ بيئة محلية أو خدمة E2B السحابية',
          },
        ],
        note: 'رقم 8 جيجابايت يخص GAIA نفسه، ويحتاج النموذج المحلي إلى ذاكرة إضافية.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**البنود التالية من README والتوثيق، ولم يُختبر أي منها.**',
        ],
        items: [
          '**مهام استباقية.** يبدأ فرز البريد وملخصات الاجتماعات والتذكيرات بعد ربط الأداة المناسبة.',
          '**سير العمل.** أتمتة تُوصف بلغة عادية وتعمل وفق جدول أو حدث.',
          '**أدوات دون مفاتيح.** يعمل البحث عبر DuckDuckGo ويقرأ متصفح على خادمك الصفحات ([التوثيق](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).',
          '**الصوت.** تُذكر المكالمات وكلمة تنبيه على الجهاز، ولم يُتحقق من توفرها في الاستضافة الذاتية.',
          '**الفرق.** يستطيع المسؤول دعوة أعضاء يتشاركون مفاتيح الذكاء الاصطناعي.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**في الاستضافة الذاتية تبقى قاعدة البيانات والملفات على خادمك، لكن ليست كل الطلبات.** مع نموذج مستضاف تذهب المطالبات إلى مزوّده، ومع Composio تمر الروابط والاستدعاءات عبرها، وتضيف مفاتيح البحث والبيئة خدمات أخرى.',
          'بشأن الخدمة المستضافة تقول [سياسة الخصوصية](https://heygaia.io/privacy) إن المحتوى المرسل والبيانات المربوطة تُشارك مع مزوّدي النماذج، وإن ما ترسله قد يُستخدم لتحسين الخدمة باستثناء محتوى الحسابات المربوطة.',
          'في الشيفرة لا يبدأ [عميل تحليلات PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) إلا عند ضبط رمز المشروع والمضيف.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يرصد PromptQuorum حركة شبكة لتثبيت ذاتي. وتنص الشروط على أن استخدام الشيفرة ذاتيا تحكمه رخصة PolyForm.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**العمل دون إنترنت.** لم يُختبر عمل نسخة تعتمد Ollama دون اتصال.',
          '**قياسات أخرى.** قُرئ شرط تشغيل عميل التحليلات فقط.',
          '**الجودة.** المسودات والفرز وإجراءات المتصفح غير متحقق منها.',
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
            'التطبيق': '[CowAgent](/ar/power-local-llm/cowagent-review)',
            'المنصات': 'macOS وWindows وLinux وAndroid وiOS',
            'السعر / الترخيص': 'التطبيق مجاني والسحابة مدفوعة / MIT',
            'الفرق الرئيسي': 'وكيل مع قنوات دردشة وتطبيق سطح مكتب',
          },
          {
            'التطبيق': '[Agentic Inbox](/ar/power-local-llm/agentic-inbox-review)',
            'المنصات': 'الويب على حساب Cloudflare الخاص بك',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'عميل بريد مع وكيل يقرأ ويصوغ',
          },
        ],
        note: 'تحقق من الشروط الحالية لكل مشروع، ولم يُقارن أي منها بـ GAIA بالاختبار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل GAIA مفتوح المصدر؟',
            a: 'تصفه الشركة بذلك، لكن رخصة PolyForm Noncommercial تقصر الاستخدام على غير التجاري، فليست رخصة مفتوحة المصدر معتمدة من OSI.',
          },
          {
            q: 'هل الاستضافة الذاتية مجانية فعلا؟',
            a: 'الشيفرة مجانية للاستخدام غير التجاري، وتدفع أنت واجهة النموذج والتكاملات المدفوعة والخادم.',
          },
          {
            q: 'هل توجد نسخة سحابية؟',
            a: 'نعم، خطة Pro مدفوعة وعرض للمؤسسات بسعر حسب الطلب.',
          },
          {
            q: 'أي إصدار تصف هذه الصفحة؟',
            a: 'إصدار الواجهة 0.28.0 بتاريخ 8 ديسمبر 2026، والمستودع يتغير يوميا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'GAIA مساعد واسع الوظائف لمن يريد إدارة البريد والتقويم وتطبيقات الدردشة في مكان واحد ويقبل بسحابة مدفوعة أو خادم يصونه. ولا يناسب الشركات دون رخصة مؤسسات، أو من لا يريد خدمات خارجية بين المساعد وحساباته.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع GAIA وملف README](https://github.com/theexperiencecompany/gaia)، قُرئ في 25 ديسمبر 2026.',
          '[الإصدار api-v0.28.0](https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0) بتاريخ 8 ديسمبر 2026.',
          '[دليل الاستضافة الذاتية](https://docs.heygaia.io/self-hosting/walkthrough) و[النماذج والأدوات](https://docs.heygaia.io/self-hosting/ai-models-and-tools) و[التكاملات](https://docs.heygaia.io/self-hosting/composio-integrations).',
          '[الأسعار](https://heygaia.io/pricing) و[الخصوصية](https://heygaia.io/privacy) و[الشروط](https://heygaia.io/terms).',
          '[شيفرة عميل PostHog](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py) و[الرخصة](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[CowAgent](/ar/power-local-llm/cowagent-review) — وكيل شخصي بذاكرة وقنوات دردشة.',
          '[Agentic Inbox](/ar/power-local-llm/agentic-inbox-review) — عميل بريد باستضافة ذاتية مع وكيل ذكاء اصطناعي.',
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
    title: 'GAIA 리뷰: 자체 호스팅 Gmail은 Composio를 거칩니다',
    seoTitle: 'GAIA 리뷰: 자체 호스팅 Gmail은 Composio 경유',
    intro: '[The Experience Company](https://heygaia.io)의 GAIA는 메일을 분류하고 회의를 준비하며 워크플로를 실행하는 개인 비서로, 개발사 호스팅 또는 자체 서버에서 사용합니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 GAIA를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'GAIA 리뷰: 자체 서버에서는 Gmail과 캘린더를 본인의 Composio 프로젝트로 연결해야 하며, 라이선스는 비상업적 이용만 허용합니다.',
    twitterDescription: 'GAIA 리뷰: 자체 호스팅 비서이며 앱 연결은 Composio를 거치고 라이선스는 비상업용입니다.',
    audience: '메일과 일정을 맡길 자체 호스팅 비서를 원하며 외부 서비스, 라이선스, 하드웨어를 알아야 하는 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gaia 리뷰',
    targetKeywords: [
      'gaia 리뷰',
      'heygaia',
      'gaia ai 비서',
      'gaia 자체 호스팅',
      'heygaia ollama',
      'gaia composio',
      'gaia chatgpt 비교',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
      'Gemini',
    ],
    current_hardware_mentioned: [
      'Linux server',
      'Mac',
    ],
    leadAnswerBlock: '**GAIA는 The Experience Company의 선제형 비서로, 유료 서비스 또는 비상업 목적의 자체 호스팅으로 사용합니다.** **자체 서버는 로컬 Ollama 모델을 쓸 수 있지만 Gmail이나 캘린더 연결은 본인의 Composio 프로젝트를 거칩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'GAIA는 내 기기에서만 완전히 동작합니까?',
        answer: '일부만 그렇습니다. 서버, 데이터베이스, 파일은 본인 하드웨어에 있고 모델도 로컬 Ollama가 가능하지만, Gmail 같은 연결은 외부 서비스 Composio를 사용합니다.',
        bullets: [
          '자체 호스팅에는 약 8GB RAM의 Linux 서버나 Mac이 필요합니다.',
          '비상업적 이용만 무료입니다.',
          '호스팅 Pro 요금은 월 30달러로 안내됩니다.',
          '로컬 코드 실행은 기본으로 꺼져 있습니다.',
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
        label: 'GAIA 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'GAIA란 무엇입니까?',
        anchor: 'what-is-gaia',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인되는 기능',
        anchor: 'key-features',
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
            text: 'GAIA는 메일, 일정, 할 일 등 앱 안에서 일하며 시간이나 이벤트에 따라 움직이는 비서입니다.',
          },
          {
            type: 'plain-terms',
            text: '계정을 연결하면 개발사 클라우드나 내 서버에서 브리핑과 초안을 준비합니다.',
          },
        ],
        items: [
          '유지보수: 최신 API 버전은 2026년 12월 8일의 0.28.0이고 2026년 12월 25일에도 커밋이 있어 중단 프로젝트 경고는 해당하지 않습니다.',
          '이름: AMD의 [GAIA](/ko/power-local-llm/amd-gaia-review)와는 다른 프로젝트입니다.',
          '라이선스: PolyForm Noncommercial 1.0.0이며 기업 내 사용에는 엔터프라이즈 라이선스가 필요합니다.',
          '개발사: The Experience Company, Inc., 미국 델라웨어 법인.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 25일에 확인한 개발사 페이지, 문서, 라이선스, 저장소에 근거합니다. PromptQuorum은 GAIA를 실행하지 않았으므로 초안과 자동화 품질은 평가하지 않습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'GAIA 설치 전에',
        content: '**설치 전에 필요한 외부 서비스와 라이선스 허용 범위를 확인하십시오.**',
        items: [
          '처음에 드러나지 않는 점: [연동 문서](https://docs.heygaia.io/self-hosting/composio-integrations)에 따르면 Gmail, 캘린더, Slack 등에는 본인의 Composio 프로젝트와 키가 필요합니다.',
          '알려진 제한: [데스크톱 안내](https://docs.heygaia.io/self-hosting/desktop-app)는 언급한 버전에 자체 서버 연결 기능이 없었다고 합니다. 현재 버전을 확인하거나 브라우저를 사용하십시오.',
          '주의: 선택 사항인 [로컬 코드 샌드박스](https://docs.heygaia.io/self-hosting/ai-models-and-tools)는 Docker 소켓이 필요하며, 문서는 이를 서버 root 권한과 같다고 설명합니다.',
          '대안: 채팅 채널을 갖춘 MIT 라이선스 [CowAgent](/ko/power-local-llm/cowagent-review), 본인 Cloudflare 계정에서 메일을 다루는 [Agentic Inbox](/ko/power-local-llm/agentic-inbox-review)가 있습니다.',
          '이 페이지가 더하는 것: 외부 서비스, 라이선스 제한, 데이터 흐름을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다.',
      },
      overview: {
        id: 'what-is-gaia',
        title: 'GAIA란 무엇입니까?',
        content: [
          '**GAIA는 도구에 연결해 스스로 일하는 비서로, 메일 분류, 답장 초안, 회의 전 브리핑, 워크플로를 담당합니다.** 편집, 내보내기, 삭제가 가능한 기억을 유지합니다.',
          '웹 앱 외에 데스크톱·모바일 앱과 WhatsApp, Telegram, Slack, Discord 이용이 안내되어 있습니다. MCP 서버를 도구로 추가할 수 있습니다. 코드는 [theexperiencecompany/gaia](https://github.com/theexperiencecompany/gaia)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**호스팅 서비스를 쓰거나 명령 한 줄로 서버를 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 곳',
        ],
        rows: [
          {
            '항목': '자체 호스팅',
            '받는 곳': 'curl -fsSL https://heygaia.io/install.sh | sh ([안내](https://docs.heygaia.io/self-hosting/walkthrough))',
          },
          {
            '항목': '데스크톱 앱',
            '받는 곳': '[heygaia.io/download](https://heygaia.io/download), macOS·Windows·Linux(저장소 기준 베타)',
          },
          {
            '항목': '호스팅 Pro',
            '받는 곳': '월 30달러([요금](https://heygaia.io/pricing)), 연간 결제 시 2개월 무료',
          },
          {
            '항목': '웹사이트',
            '받는 곳': '[heygaia.io](https://heygaia.io)',
          },
          {
            '항목': '개인정보처리방침',
            '받는 곳': '[heygaia.io/privacy](https://heygaia.io/privacy)',
          },
          {
            '항목': '라이선스',
            '받는 곳': '[PolyForm Noncommercial](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md)',
          },
          {
            '항목': '소스 코드',
            '받는 곳': '[GitHub](https://github.com/theexperiencecompany/gaia)',
          },
        ],
        note: '설치 스크립트는 GAIA 명령줄 도구를 설치하고 동의하면 Docker와 서버도 설치합니다. PromptQuorum은 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**약 8GB RAM과 AI 제공업체 하나면 시작할 수 있습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '하드웨어',
            '출처의 설명': 'README 기준 약 8GB RAM의 Linux 서버 또는 Mac',
          },
          {
            '항목': '소프트웨어',
            '출처의 설명': 'Docker, 없으면 설치 명령이 설치합니다',
          },
          {
            '항목': 'AI 제공업체',
            '출처의 설명': 'OpenAI, OpenRouter, Gemini, 로컬 Ollama 또는 OpenAI 호환 서버',
          },
          {
            '항목': 'Linux의 Ollama',
            '출처의 설명': '컨테이너가 접근하도록 localhost 밖에서도 수신해야 하며 방화벽으로 제한하십시오',
          },
          {
            '항목': '앱 연결',
            '출처의 설명': '본인의 Composio 프로젝트',
          },
          {
            '항목': '코드 실행',
            '출처의 설명': '기본 꺼짐, 로컬 샌드박스 또는 E2B 클라우드',
          },
        ],
        note: '8GB는 GAIA 자체 기준이며 로컬 모델에는 추가 메모리가 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 항목은 README와 문서에서 가져왔으며 시험하지 않았습니다.**',
        ],
        items: [
          '**선제 작업.** 해당 도구를 연결하면 메일 분류, 회의 브리핑, 알림이 시작됩니다.',
          '**워크플로.** 평범한 문장으로 설명하고 일정이나 이벤트로 실행합니다.',
          '**키 없는 도구.** 웹 검색은 DuckDuckGo를 사용하고 서버의 브라우저가 페이지를 읽습니다([문서](https://docs.heygaia.io/self-hosting/ai-models-and-tools)).',
          '**음성.** 통화와 기기 내 호출어가 소개되지만 자체 호스팅에서의 지원은 확인하지 못했습니다.',
          '**팀 사용.** 관리자가 AI 키를 공유할 구성원을 초대할 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**자체 호스팅해도 데이터베이스와 파일은 서버에 남지만 모든 요청이 그런 것은 아닙니다.** 호스팅 모델을 쓰면 프롬프트가 해당 업체로, Composio를 쓰면 연결과 도구 호출이 Composio를 거치며, 검색·샌드박스 키를 더하면 서비스가 늘어납니다.',
          '호스팅 서비스에 대해 [개인정보처리방침](https://heygaia.io/privacy)은 제출한 콘텐츠와 연결된 데이터를 AI 모델 업체와 공유하며, 제출한 콘텐츠는 서비스 개선에 쓰일 수 있다고 밝힙니다(연결 계정의 콘텐츠 제외).',
          '소스상 [PostHog 분석 클라이언트](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)는 프로젝트 토큰과 호스트가 설정된 경우에만 시작합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 자체 호스팅 설치의 네트워크 트래픽을 수집하지 않았습니다. 약관에 따르면 코드의 자체 호스팅 사용은 PolyForm 라이선스를 따릅니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**오프라인 사용.** Ollama 구성이 인터넷 없이 동작하는지는 시험하지 않았습니다.',
          '**기타 원격 측정.** 분석 클라이언트의 시작 조건만 확인했습니다.',
          '**품질.** 초안, 분류, 브라우저 작업은 확인하지 않았습니다.',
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
            '앱': '[CowAgent](/ko/power-local-llm/cowagent-review)',
            '플랫폼': 'macOS, Windows, Linux, Android, iOS',
            '가격 / 라이선스': '앱 무료, 클라우드 유료 / MIT',
            '주요 차이': '채팅 채널과 데스크톱 앱을 갖춘 에이전트',
          },
          {
            '앱': '[Agentic Inbox](/ko/power-local-llm/agentic-inbox-review)',
            '플랫폼': '웹(본인 Cloudflare 계정)',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '읽고 초안을 쓰는 에이전트가 있는 메일 클라이언트',
          },
        ],
        note: '각 프로젝트의 현재 조건을 확인하십시오. GAIA와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'GAIA는 오픈소스입니까?',
            a: '개발사는 그렇게 부릅니다. 다만 PolyForm Noncommercial은 비상업 목적에 한정되므로 OSI 승인 오픈소스 라이선스가 아닙니다.',
          },
          {
            q: '자체 호스팅은 정말 무료입니까?',
            a: '비상업 용도라면 코드는 무료이며 모델 API, 유료 연동, 서버 비용은 본인 부담입니다.',
          },
          {
            q: '클라우드 버전이 있습니까?',
            a: '네, 유료 Pro 요금제와 별도 견적의 기업용 상품이 있습니다.',
          },
          {
            q: '이 페이지는 어느 버전을 설명합니까?',
            a: '2026년 12월 8일의 API 0.28.0입니다. 저장소는 매일 바뀝니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'GAIA는 메일, 일정, 채팅 앱을 한곳에서 맡기고 싶고 유료 클라우드나 직접 관리하는 서버를 받아들일 수 있는 분에게 맞는 폭넓은 비서입니다. 엔터프라이즈 라이선스가 없는 기업이나, 비서와 계정 사이에 외부 서비스를 원하지 않는 분에게는 맞지 않습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GAIA 저장소와 README](https://github.com/theexperiencecompany/gaia), 2026년 12월 25일 확인.',
          '[릴리스 api-v0.28.0](https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0), 2026년 12월 8일.',
          '[자체 호스팅 안내](https://docs.heygaia.io/self-hosting/walkthrough), [모델과 도구](https://docs.heygaia.io/self-hosting/ai-models-and-tools), [연동](https://docs.heygaia.io/self-hosting/composio-integrations).',
          '[요금](https://heygaia.io/pricing), [개인정보](https://heygaia.io/privacy), [약관](https://heygaia.io/terms).',
          '[PostHog 클라이언트 소스](https://github.com/theexperiencecompany/gaia/blob/master/apps/api/app/config/posthog.py)와 [라이선스](https://github.com/theexperiencecompany/gaia/blob/master/LICENSE.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[CowAgent](/ko/power-local-llm/cowagent-review) — 기억과 채팅 채널을 갖춘 개인 에이전트.',
          '[Agentic Inbox](/ko/power-local-llm/agentic-inbox-review) — AI 에이전트가 있는 자체 호스팅 메일 클라이언트.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 목록입니다.',
        ],
      },
    },
  },
}
