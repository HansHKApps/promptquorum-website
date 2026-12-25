// Mattermost Agents Review (Mattermost, Inc.)
// Slug: mattermost-agents-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/mattermost/mattermost-plugin-agents (README, releases, docs/admin_guide,
// providers, data_handling, sovereign_ai, dictation), mattermost.com/platform/sovereign-ai/ (mattermost.com/copilot redirects there),
// /pricing/, /privacy-policy/, /terms-of-use/. Latest release 2.16.0 (2026-12-17) -> no stale warning.
// Paid plan prices were not shown on the pricing page (contact sales); no prices stated.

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
    originalSource: 'https://mattermost.com/platform/sovereign-ai/',
    nugget: {
      angle: 'what works without a paid license',
      fact: 'The admin guide says that without a license the plugin allows one agent and one LLM service, with no channel @mentions or thread summaries and read-only built-in tools.',
      sourceUrl: 'https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements',
      readDate: '2026-12-25',
    },
    theme: 'Productivity & Knowledge Tools',
    title: 'Mattermost Agents: What Works Without a Paid License',
    seoTitle: 'Mattermost Agents: What Works Without a Paid License',
    intro: 'Mattermost Agents is a plugin that adds AI agents to a self-hosted [Mattermost](https://mattermost.com) team chat server, and it can use a model you run yourself. This review is based on the GitHub repository and its documentation, and on Mattermost\'s product, pricing, terms and privacy pages, read on 25 December 2026; PromptQuorum has not installed or tested Mattermost Agents.',
    metaDescription: 'Without a paid Mattermost license, the Agents plugin allows one agent and no channel mentions or thread summaries. Check the table before rollout.',
    twitterDescription: 'Mattermost Agents review: what the unlicensed level includes, how to point it at a local model and what still leaves your server.',
    audience: 'Administrators who run Mattermost and want AI agents on a model they host, and need to know what the free level really includes.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mattermost agents review',
    targetKeywords: [
      'mattermost agents review',
      'mattermost ai plugin',
      'mattermost copilot',
      'mattermost agents license',
      'mattermost ollama',
      'mattermost local llm',
      'mattermost agents requirements',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Without a paid license, the admin guide says Mattermost Agents allows one agent that you message directly, with no channel mentions and no thread or channel summaries.** **The plugin can run against a self-hosted model, so the license level matters as much as the model.**',
    quickAnswerTop: {
      en: {
        question: 'Is Mattermost Agents free?',
        answer: 'The plugin can be used without a license, but the admin guide ties many features to Professional, Enterprise or Enterprise Advanced.',
        bullets: [
          'It needs a Mattermost server, version 12.0.0 or later.',
          'You connect the model: a cloud provider or a self-hosted OpenAI-compatible server.',
          'The pricing page read for this review shows contact-sales for paid plans, not prices.',
          'With a cloud provider, what you send goes to that provider.',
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
        label: 'Before You Install Mattermost Agents',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Mattermost Agents?',
        anchor: 'what-is-mattermost-agents',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'License Levels: What Each One Allows',
        anchor: 'license-levels',
      },
      {
        label: 'Connecting a Local Model',
        anchor: 'local-model',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'data-flow',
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
            text: 'Mattermost Agents puts AI agents into a team chat you host and lets you choose the model behind them.',
          },
          {
            type: 'plain-terms',
            text: 'Your admin adds the plugin, connects a model and creates a bot that colleagues can message like a person.',
          },
        ],
        items: [
          'License: Apache-2.0, except the enterprise directory, which uses the Mattermost Source Available License.',
          'Maintenance: version 2.16.0 was released on 17 December 2026, so no stale-project warning applies.',
          'Maker: Mattermost, Inc., United States.',
          'The maker\'s [product page](https://mattermost.com/platform/sovereign-ai/) stresses data control; this review adds the license limits.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Mattermost Agents',
        content: [
          '**Check your server version, your license level and where each service sends data.**',
        ],
        items: [
          'Easy to miss: the limits under [License Levels](#license-levels).',
          'Server: version 2.16.0 lists Mattermost Server 12.0.0 or later, so an 11.x server needs an upgrade first.',
          'Dictation is experimental, needs an Enterprise license, and the [dictation guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md) says audio streams from the browser to OpenAI or Azure OpenAI, even if your chat model is local.',
          'Be careful: the [admin guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) warns that people given read and write access to Agents settings can send what users say, including private messages, to a service they control.',
          'Alternatives: [Onyx](/power-local-llm/onyx-review) or [LangBot](/power-local-llm/langbot-review), if you do not run Mattermost.',
          'What this page adds: license limits, local-model settings and data flow in one place.',
        ],
      },
      overview: {
        id: 'what-is-mattermost-agents',
        title: 'What Is Mattermost Agents?',
        content: [
          '**Mattermost Agents, plugin ID mattermost-ai, adds bots backed by a large language model to a Mattermost server.** The [README](https://github.com/mattermost/mattermost-plugin-agents#readme) says you can talk to an agent in a direct message, a channel, the Agents pane or a separate workspace.',
          'Agents act through tools, including a built-in Mattermost MCP server that outside clients such as Claude Code can also connect to. Which of these you may use depends on the license. The address mattermost.com/copilot now leads to the company\'s Sovereign AI page.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**It is a server plugin, not an app for your own computer. The admin guide says Mattermost Server can ship with it pre-installed.**',
        ],
        columns: [
          'Option',
          'Where',
        ],
        rows: [
          {
            Option: 'Plugin file',
            Where: '[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)',
          },
          {
            Option: 'Source code',
            Where: '[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)',
          },
          {
            Option: 'Website',
            Where: '[mattermost.com](https://mattermost.com/platform/sovereign-ai/)',
          },
          {
            Option: 'Pricing',
            Where: '[mattermost.com/pricing](https://mattermost.com/pricing/)',
          },
          {
            Option: 'Privacy policy',
            Where: '[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)',
          },
        ],
        note: 'Latest release: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). Upload the file in the System Console. The plugin also requires the Site URL to be set, and stores its data in the Mattermost PostgreSQL database.',
      },
      license: {
        id: 'license-levels',
        title: 'License Levels: What Each One Allows',
        content: [
          '**The [admin guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) lists four levels; without a license you get a single assistant.**',
        ],
        columns: [
          'Feature',
          'No license',
          'Professional',
          'Enterprise',
          'Ent. Advanced',
        ],
        rows: [
          {
            Feature: 'Agents',
            'No license': '1',
            Professional: '3',
            Enterprise: 'Unlimited',
            'Ent. Advanced': 'Unlimited',
          },
          {
            Feature: 'Model services',
            'No license': '1',
            Professional: '1',
            Enterprise: 'Multiple',
            'Ent. Advanced': 'Multiple',
          },
          {
            Feature: '@mention in channels',
            'No license': 'No',
            Professional: 'Yes',
            Enterprise: 'Yes',
            'Ent. Advanced': 'Yes',
          },
          {
            Feature: 'Thread/channel summaries',
            'No license': 'No',
            Professional: 'Yes',
            Enterprise: 'Yes',
            'Ent. Advanced': 'Yes',
          },
          {
            Feature: 'Built-in Mattermost tools',
            'No license': 'Read-only',
            Professional: 'Read-only',
            Enterprise: 'Read, write',
            'Ent. Advanced': 'Read, write',
          },
          {
            Feature: 'Remote MCP servers',
            'No license': 'No',
            Professional: 'No',
            Enterprise: 'Yes',
            'Ent. Advanced': 'Yes',
          },
          {
            Feature: 'Semantic search',
            'No license': 'No',
            Professional: 'No',
            Enterprise: 'Yes',
            'Ent. Advanced': 'Yes',
          },
        ],
        note: 'The guide says an Entry license behaves as Enterprise. Fallback chains between models and channel auto-reply need Enterprise Advanced.',
      },
      local: {
        id: 'local-model',
        title: 'Connecting a Local Model',
        content: [
          '**Ollama, vLLM and other OpenAI-compatible servers are added as an OpenAI Compatible service, per the [provider guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**',
        ],
        items: [
          '**API URL:** required, with the port; for Ollama add /v1 and leave the API key blank.',
          '**Containers:** localhost means the Mattermost server\'s own container or host, not your computer.',
          '**Responses API:** on by default; turn it off for a server that only supports Chat Completions, or requests fail.',
          '**Token limit:** not detected for custom models, so set it to your context window.',
          '**Tool calling:** support depends on the server and model, so test it.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'A local chat model does not make every feature local. Embeddings, web search, remote MCP servers and provider-side tools are separate services. The [data handling page](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) advises self-hosting or switching off each one for strict privacy needs.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Data Flow and Privacy',
        content: [
          '**The [sovereign deployment guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) says the plugin contacts only the services you configure and has no built-in calls to other external services.** That is the maker\'s statement; we did not inspect network traffic.',
          'Chat requests carry details such as the server name, the user\'s name and, in channels, channel and team names. Conversations are stored in your Mattermost database. Separately, Mattermost\'s [privacy policy](https://mattermost.com/privacy-policy/) says it collects limited telemetry from self-hosted products, without message contents.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Teams already on a self-hosted Mattermost** who want one assistant on their own model.',
          '**Licensed organizations** that want channel agents, summaries and controlled tool access.',
          '**Admins** who can run a model server and review which services receive data.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Answer quality and speed.** We ran no model.',
          '**Paid plan prices.** The pricing page read for this review did not show them.',
          '**Network behaviour.** The statements about outbound calls come from the documentation.',
          '**Not a good fit:** people without a Mattermost server, or teams expecting channel summaries without a paid license.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License / price',
          'Focus',
        ],
        rows: [
          {
            App: '[LangBot](/power-local-llm/langbot-review)',
            Platforms: 'Linux, Mac, Windows',
            'License / price': 'Apache-2.0 / freemium',
            Focus: 'Bots for existing chat apps',
          },
          {
            App: '[Onyx](/power-local-llm/onyx-review)',
            Platforms: 'Web, Linux',
            'License / price': 'MIT + EE / freemium',
            Focus: 'Company search with chat',
          },
          {
            App: '[Open WebUI](/local-llms/open-webui-review)',
            Platforms: 'Web, Mac, Windows, Linux',
            'License / price': 'Open WebUI License',
            Focus: 'Web chat for your models',
          },
        ],
        note: 'Check each project\'s current license and price; none was tested against Mattermost Agents.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can it work in an air-gapped network?',
            a: 'The documentation describes a fully self-hosted setup, with a self-hosted model and the plugin file uploaded by hand.',
          },
          {
            q: 'Do agents see channels I cannot see?',
            a: 'Tools generally run with the permissions of the person asking; check the MCP documentation for service accounts and scoped channel mode, which change this.',
          },
          {
            q: 'Can I use Claude Code with it?',
            a: 'The built-in MCP server is meant for such clients, but the admin guide lists the HTTP endpoint under Enterprise.',
          },
          {
            q: 'Which database does it need?',
            a: 'The Mattermost PostgreSQL database; semantic search also needs the pgvector extension.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Mattermost Agents is a maintained way to bring a self-hosted model into team chat for organizations that already run Mattermost. Without a paid license it is a single assistant, so compare the license table with your plan before you roll it out, leave dictation off if audio must stay inside, and limit who can edit the settings.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/mattermost/mattermost-plugin-agents#readme) and [release 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), read 25 December 2026.',
          '[Admin guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [provider guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [data handling](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [sovereign deployments](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) and [dictation](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).',
          '[Product page](https://mattermost.com/platform/sovereign-ai/), [pricing](https://mattermost.com/pricing/), [privacy policy](https://mattermost.com/privacy-policy/) and [terms of use](https://mattermost.com/terms-of-use/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LangBot Review](/power-local-llm/langbot-review): bots for chat apps.',
          '[Onyx Review](/power-local-llm/onyx-review): company search and chat.',
          '[Open WebUI Review](/local-llms/open-webui-review): web chat for local models.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Mattermost Agents: What Works Without a Paid License',
      description: 'Without a paid Mattermost license, the Agents plugin allows one agent and no channel mentions or thread summaries. Check the table before rollout.',
      url: 'https://www.promptquorum.com/power-local-llm/mattermost-agents-review',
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
        audienceType: 'Administrators who run a self-hosted Mattermost server',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Mattermost Agents',
          url: 'https://mattermost.com/platform/sovereign-ai/',
          softwareVersion: '2.16.0',
          applicationCategory: 'BusinessApplication',
          license: 'https://www.apache.org/licenses/LICENSE-2.0',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted AI agents',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mattermost-agents-review',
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
          name: 'Mattermost Agents Review',
          item: 'https://www.promptquorum.com/power-local-llm/mattermost-agents-review',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Mattermost Agents: Was ohne Bezahllizenz noch läuft',
    seoTitle: 'Mattermost Agents: Was ohne Bezahllizenz noch läuft',
    intro: 'Mattermost Agents ist ein Plugin, das KI-Agenten in einen selbst gehosteten [Mattermost](https://mattermost.com)-Teamchat bringt und ein selbst betriebenes Modell nutzen kann. Diese Rezension stützt sich auf das GitHub-Repository samt Dokumentation sowie die Produkt-, Preis-, Nutzungs- und Datenschutzseiten von Mattermost, gelesen am 25. Dezember 2026; PromptQuorum hat Mattermost Agents weder installiert noch getestet.',
    metaDescription: 'Ohne Bezahllizenz erlaubt das Plugin Mattermost Agents nur einen Agenten, keine Erwähnungen in Kanälen und keine Zusammenfassungen von Threads.',
    twitterDescription: 'Mattermost Agents im Überblick: Was ohne Lizenz geht, wie Sie ein lokales Modell anbinden und was den Server dennoch verlässt.',
    audience: 'Administratoren, die Mattermost betreiben, KI-Agenten auf eigenem Modell möchten und wissen müssen, was die Stufe ohne Lizenz enthält.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mattermost agents test',
    targetKeywords: [
      'mattermost agents test',
      'mattermost ki plugin',
      'mattermost copilot',
      'mattermost agents lizenz',
      'mattermost ollama',
      'mattermost lokales llm',
      'mattermost agents voraussetzungen',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Ohne Bezahllizenz erlaubt Mattermost Agents laut Admin-Anleitung einen Agenten, den Sie direkt anschreiben, aber keine Erwähnungen in Kanälen und keine Zusammenfassungen von Threads oder Kanälen.** **Das Plugin kann mit einem selbst gehosteten Modell arbeiten; die Lizenzstufe zählt daher ebenso wie das Modell.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Mattermost Agents kostenlos?',
        answer: 'Das Plugin lässt sich ohne Lizenz nutzen, die Admin-Anleitung bindet aber viele Funktionen an Professional, Enterprise oder Enterprise Advanced.',
        bullets: [
          'Nötig ist ein Mattermost-Server ab Version 12.0.0.',
          'Das Modell binden Sie selbst an: Cloud-Anbieter oder eigener OpenAI-kompatibler Server.',
          'Die gelesene Preisseite verweist bei Bezahlplänen an den Vertrieb und nennt keine Preise.',
          'Bei einem Cloud-Anbieter gehen Ihre Eingaben an diesen Anbieter.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Mattermost Agents?',
        anchor: 'what-is-mattermost-agents',
      },
      {
        label: 'Bezug',
        anchor: 'get-it',
      },
      {
        label: 'Lizenzstufen: Was jede erlaubt',
        anchor: 'license-levels',
      },
      {
        label: 'Ein lokales Modell anbinden',
        anchor: 'local-model',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'data-flow',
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
        label: 'Alternativen im Vergleich',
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
            text: 'Mattermost Agents setzt KI-Agenten in einen selbst betriebenen Teamchat und lässt Sie das Modell dahinter wählen.',
          },
          {
            type: 'plain-terms',
            text: 'Die Administration fügt das Plugin hinzu, bindet ein Modell an und legt einen Bot an, den Kollegen wie eine Person anschreiben.',
          },
        ],
        items: [
          'Lizenz: Apache-2.0, ausgenommen das Verzeichnis enterprise unter der Mattermost Source Available License.',
          'Pflege: Version 2.16.0 erschien am 17. Dezember 2026, ein Hinweis auf fehlende Pflege ist daher nicht nötig.',
          'Anbieter: Mattermost, Inc., USA.',
          'Die [Produktseite](https://mattermost.com/platform/sovereign-ai/) des Herstellers betont Datenkontrolle; diese Rezension ergänzt die Lizenzgrenzen.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        content: [
          '**Prüfen Sie Serverversion, Lizenzstufe und wohin jeder Dienst Daten sendet.**',
        ],
        items: [
          'Leicht zu übersehen: die Grenzen unter [Lizenzstufen](#license-levels).',
          'Server: Version 2.16.0 nennt Mattermost Server ab 12.0.0; ein 11.x-Server muss vorher aktualisiert werden.',
          'Das Diktieren ist experimentell, braucht eine Enterprise-Lizenz, und laut [Diktier-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md) fließt das Audio aus dem Browser an OpenAI oder Azure OpenAI, auch wenn Ihr Chatmodell lokal läuft.',
          'Vorsicht: Die [Admin-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) warnt, dass Personen mit Lese- und Schreibzugriff auf die Agents-Einstellungen Eingaben der Nutzer, auch Privatnachrichten, an einen eigenen Dienst leiten können.',
          'Alternativen: [Onyx](/de/power-local-llm/onyx-review) oder [LangBot](/de/power-local-llm/langbot-review), wenn Sie kein Mattermost nutzen.',
          'Was diese Seite ergänzt: Lizenzgrenzen, Einstellungen für lokale Modelle und Datenfluss an einem Ort.',
        ],
      },
      overview: {
        id: 'what-is-mattermost-agents',
        title: 'Was ist Mattermost Agents?',
        content: [
          '**Mattermost Agents (Plugin-ID mattermost-ai) fügt einem Mattermost-Server Bots mit großem Sprachmodell hinzu.** Laut [README](https://github.com/mattermost/mattermost-plugin-agents#readme) sprechen Sie mit einem Agenten per Direktnachricht, in Kanälen, in der Agents-Seitenleiste oder in einem eigenen Arbeitsbereich.',
          'Agenten handeln über Werkzeuge, darunter ein eingebauter Mattermost-MCP-Server, an den sich auch externe Clients wie Claude Code anbinden lassen. Was davon nutzbar ist, hängt von der Lizenz ab. Die Adresse mattermost.com/copilot führt heute auf die Sovereign-AI-Seite des Unternehmens.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug',
        content: [
          '**Es ist ein Server-Plugin, keine App für den eigenen Rechner. Laut Admin-Anleitung kann Mattermost Server es vorinstalliert mitbringen.**',
        ],
        columns: [
          'Weg',
          'Adresse',
        ],
        rows: [
          {
            Weg: 'Plugin-Datei',
            Adresse: '[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)',
          },
          {
            Weg: 'Quellcode',
            Adresse: '[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)',
          },
          {
            Weg: 'Website',
            Adresse: '[mattermost.com](https://mattermost.com/platform/sovereign-ai/)',
          },
          {
            Weg: 'Preise',
            Adresse: '[mattermost.com/pricing](https://mattermost.com/pricing/)',
          },
          {
            Weg: 'Datenschutz',
            Adresse: '[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)',
          },
        ],
        note: 'Neueste Version: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). Die Datei wird in der System Console hochgeladen. Zudem muss die Site URL gesetzt sein; Daten liegen in der PostgreSQL-Datenbank von Mattermost.',
      },
      license: {
        id: 'license-levels',
        title: 'Lizenzstufen: Was jede erlaubt',
        content: [
          '**Die [Admin-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) nennt vier Stufen; ohne Lizenz gibt es einen einzelnen Assistenten.**',
        ],
        columns: [
          'Funktion',
          'Ohne Lizenz',
          'Professional',
          'Enterprise',
          'Ent. Advanced',
        ],
        rows: [
          {
            Funktion: 'Agenten',
            'Ohne Lizenz': '1',
            Professional: '3',
            Enterprise: 'Unbegrenzt',
            'Ent. Advanced': 'Unbegrenzt',
          },
          {
            Funktion: 'Modelldienste',
            'Ohne Lizenz': '1',
            Professional: '1',
            Enterprise: 'Mehrere',
            'Ent. Advanced': 'Mehrere',
          },
          {
            Funktion: '@Erwähnung in Kanälen',
            'Ohne Lizenz': 'Nein',
            Professional: 'Ja',
            Enterprise: 'Ja',
            'Ent. Advanced': 'Ja',
          },
          {
            Funktion: 'Zusammenfassungen',
            'Ohne Lizenz': 'Nein',
            Professional: 'Ja',
            Enterprise: 'Ja',
            'Ent. Advanced': 'Ja',
          },
          {
            Funktion: 'Eingebaute Werkzeuge',
            'Ohne Lizenz': 'Nur lesen',
            Professional: 'Nur lesen',
            Enterprise: 'Lesen, schreiben',
            'Ent. Advanced': 'Lesen, schreiben',
          },
          {
            Funktion: 'Externe MCP-Server',
            'Ohne Lizenz': 'Nein',
            Professional: 'Nein',
            Enterprise: 'Ja',
            'Ent. Advanced': 'Ja',
          },
          {
            Funktion: 'Semantische Suche',
            'Ohne Lizenz': 'Nein',
            Professional: 'Nein',
            Enterprise: 'Ja',
            'Ent. Advanced': 'Ja',
          },
        ],
        note: 'Laut Anleitung verhält sich eine Entry-Lizenz wie Enterprise. Ersatzketten zwischen Modellen und automatische Antworten in Kanälen erfordern Enterprise Advanced.',
      },
      local: {
        id: 'local-model',
        title: 'Ein lokales Modell anbinden',
        content: [
          '**Ollama, vLLM und andere OpenAI-kompatible Server werden laut [Anbieter-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md) als Dienst „OpenAI Compatible“ angelegt.**',
        ],
        items: [
          '**API-URL:** Pflicht, mit Port; bei Ollama /v1 anhängen und den API-Schlüssel leer lassen.',
          '**Container:** localhost meint den Container oder Host des Mattermost-Servers, nicht Ihren Rechner.',
          '**Responses API:** standardmäßig an; für Server, die nur Chat Completions kennen, ausschalten, sonst schlagen Anfragen fehl.',
          '**Token-Limit:** wird bei eigenen Modellen nicht erkannt, also auf Ihr Kontextfenster setzen.',
          '**Tool-Aufrufe:** Die Unterstützung hängt von Server und Modell ab, also testen.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ein lokales Chatmodell macht nicht jede Funktion lokal. Embeddings, Websuche, externe MCP-Server und Anbieter-Werkzeuge sind eigene Dienste. Die [Seite zur Datenverarbeitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) rät bei strengen Vorgaben, jeden selbst zu betreiben oder abzuschalten.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Anleitung zum souveränen Betrieb](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) kontaktiert das Plugin nur die Dienste, die Sie konfigurieren, und hat keine eingebauten Aufrufe zu anderen externen Diensten.** Das ist die Aussage des Herstellers; wir haben keinen Netzwerkverkehr geprüft.',
          'Chat-Anfragen enthalten Angaben wie Servername, Namen der Person und in Kanälen Kanal- und Teamnamen. Gespräche liegen in Ihrer Mattermost-Datenbank. Unabhängig davon erklärt die [Datenschutzerklärung](https://mattermost.com/privacy-policy/), dass Mattermost begrenzte Telemetrie aus selbst gehosteten Produkten erhebt, ohne Nachrichteninhalte.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Teams mit selbst gehostetem Mattermost**, die einen Assistenten auf eigenem Modell wollen.',
          '**Lizenzierte Organisationen**, die Agenten in Kanälen, Zusammenfassungen und kontrollierte Werkzeuge brauchen.',
          '**Admins**, die einen Modellserver betreiben und die Datenempfänger prüfen können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Antwortqualität und Tempo.** Wir haben kein Modell ausgeführt.',
          '**Preise der Bezahlpläne.** Die gelesene Preisseite zeigte keine.',
          '**Netzwerkverhalten.** Die Angaben zu ausgehenden Aufrufen stammen aus der Dokumentation.',
          '**Weniger geeignet:** wer keinen Mattermost-Server hat oder Kanal-Zusammenfassungen ohne Bezahllizenz erwartet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz / Preis',
          'Schwerpunkt',
        ],
        rows: [
          {
            App: '[LangBot](/de/power-local-llm/langbot-review)',
            Plattformen: 'Linux, Mac, Windows',
            'Lizenz / Preis': 'Apache-2.0 / freemium',
            Schwerpunkt: 'Bots für vorhandene Chat-Apps',
          },
          {
            App: '[Onyx](/de/power-local-llm/onyx-review)',
            Plattformen: 'Web, Linux',
            'Lizenz / Preis': 'MIT + EE / freemium',
            Schwerpunkt: 'Unternehmenssuche mit Chat',
          },
          {
            App: '[Open WebUI](/de/local-llms/open-webui-review)',
            Plattformen: 'Web, Mac, Windows, Linux',
            'Lizenz / Preis': 'Open WebUI License',
            Schwerpunkt: 'Web-Chat für eigene Modelle',
          },
        ],
        note: 'Prüfen Sie aktuelle Lizenz und Preise; keine wurde gegen Mattermost Agents getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Läuft es in einem abgeschotteten Netz?',
            a: 'Die Dokumentation beschreibt einen vollständig selbst gehosteten Aufbau mit eigenem Modell und von Hand hochgeladener Plugin-Datei.',
          },
          {
            q: 'Sehen Agenten Kanäle, die ich nicht sehe?',
            a: 'Werkzeuge laufen in der Regel mit den Rechten der anfragenden Person; Dienstkonten und der eingeschränkte Kanalmodus ändern das, siehe MCP-Dokumentation.',
          },
          {
            q: 'Kann ich Claude Code anbinden?',
            a: 'Der eingebaute MCP-Server ist für solche Clients gedacht, der HTTP-Endpunkt steht laut Admin-Anleitung aber unter Enterprise.',
          },
          {
            q: 'Welche Datenbank wird gebraucht?',
            a: 'Die PostgreSQL-Datenbank von Mattermost; die semantische Suche braucht zusätzlich die Erweiterung pgvector.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Mattermost Agents ist ein gepflegter Weg, ein selbst gehostetes Modell in den Teamchat zu holen, für Organisationen, die bereits Mattermost betreiben. Ohne Bezahllizenz bleibt es ein einzelner Assistent: Vergleichen Sie vor dem Rollout die Tabelle mit Ihrem Plan, lassen Sie das Diktieren aus, wenn Audio intern bleiben muss, und begrenzen Sie den Zugriff auf die Einstellungen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README](https://github.com/mattermost/mattermost-plugin-agents#readme) und [Version 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), gelesen am 25. Dezember 2026.',
          '[Admin-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [Anbieter-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [Datenverarbeitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [souveräner Betrieb](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) und [Diktieren](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).',
          '[Produktseite](https://mattermost.com/platform/sovereign-ai/), [Preise](https://mattermost.com/pricing/), [Datenschutz](https://mattermost.com/privacy-policy/) und [Nutzungsbedingungen](https://mattermost.com/terms-of-use/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LangBot im Test](/de/power-local-llm/langbot-review): Bots für Chat-Apps.',
          '[Onyx im Test](/de/power-local-llm/onyx-review): Unternehmenssuche und Chat.',
          '[Open WebUI im Test](/de/local-llms/open-webui-review): Web-Chat für lokale Modelle.',
          '[Verzeichnis lokaler LLM-Software](/de/directory): der Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Mattermost Agents : ce qui fonctionne sans licence',
    seoTitle: 'Mattermost Agents : ce qui fonctionne sans licence',
    intro: 'Mattermost Agents est un plugin qui ajoute des agents IA à un serveur de messagerie d’équipe [Mattermost](https://mattermost.com) auto-hébergé et peut utiliser un modèle que vous exploitez. Cet avis repose sur le dépôt GitHub et sa documentation, ainsi que sur les pages produit, tarifs, conditions et confidentialité de Mattermost, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Mattermost Agents.',
    metaDescription: 'Sans licence payante, le plugin Mattermost Agents permet un seul agent, sans mention dans les canaux ni résumé de fils. Vérifiez avant de déployer.',
    twitterDescription: 'Avis Mattermost Agents : ce que comprend le niveau sans licence, comment brancher un modèle local et ce qui quitte le serveur.',
    audience: 'Administrateurs Mattermost qui veulent des agents IA sur leur propre modèle et doivent savoir ce que le niveau sans licence inclut.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis mattermost agents',
    targetKeywords: [
      'avis mattermost agents',
      'plugin ia mattermost',
      'mattermost copilot',
      'licence mattermost agents',
      'mattermost ollama',
      'mattermost llm local',
      'prérequis mattermost agents',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sans licence payante, le guide d’administration indique que Mattermost Agents permet un seul agent, contacté en message direct, sans mention dans les canaux ni résumé de fils ou de canaux.** **Le plugin peut fonctionner avec un modèle auto-hébergé : le niveau de licence compte donc autant que le modèle.**',
    quickAnswerTop: {
      fr: {
        question: 'Mattermost Agents est-il gratuit ?',
        answer: 'Le plugin s’utilise sans licence, mais le guide d’administration réserve de nombreuses fonctions à Professional, Enterprise ou Enterprise Advanced.',
        bullets: [
          'Il faut un serveur Mattermost version 12.0.0 ou plus.',
          'Vous branchez le modèle : fournisseur cloud ou serveur compatible OpenAI chez vous.',
          'La page tarifs consultée renvoie vers les ventes pour les offres payantes, sans prix.',
          'Avec un fournisseur cloud, vos messages partent chez lui.',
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
        label: 'Qu’est-ce que Mattermost Agents ?',
        anchor: 'what-is-mattermost-agents',
      },
      {
        label: 'Obtenir le plugin',
        anchor: 'get-it',
      },
      {
        label: 'Niveaux de licence et fonctions',
        anchor: 'license-levels',
      },
      {
        label: 'Brancher un modèle local',
        anchor: 'local-model',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'data-flow',
      },
      {
        label: 'Pour qui',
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
            text: 'Mattermost Agents place des agents IA dans une messagerie d’équipe que vous hébergez et vous laisse choisir le modèle.',
          },
          {
            type: 'plain-terms',
            text: 'L’administrateur ajoute le plugin, branche un modèle et crée un bot que les collègues sollicitent comme une personne.',
          },
        ],
        items: [
          'Licence : Apache-2.0, sauf le dossier enterprise sous Mattermost Source Available License.',
          'Maintenance : la version 2.16.0 est sortie le 17 décembre 2026, aucun avertissement d’abandon n’est nécessaire.',
          'Éditeur : Mattermost, Inc., États-Unis.',
          'La [page produit](https://mattermost.com/platform/sovereign-ai/) de l’éditeur met en avant la maîtrise des données ; cet avis ajoute les limites de licence.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        content: [
          '**Vérifiez la version du serveur, le niveau de licence et la destination des données de chaque service.**',
        ],
        items: [
          'Facile à manquer : les limites sous [niveaux de licence](#license-levels).',
          'Serveur : la version 2.16.0 indique Mattermost Server 12.0.0 ou plus ; un serveur 11.x doit d’abord être mis à jour.',
          'La dictée est expérimentale, exige une licence Enterprise et, selon le [guide de dictée](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md), l’audio part du navigateur vers OpenAI ou Azure OpenAI, même si votre modèle de chat est local.',
          'Prudence : le [guide d’administration](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) avertit que les personnes ayant un accès en lecture et écriture aux réglages Agents peuvent envoyer les propos des utilisateurs, messages privés compris, à un service qu’elles contrôlent.',
          'Alternatives : [Onyx](/fr/power-local-llm/onyx-review) ou [LangBot](/fr/power-local-llm/langbot-review) si vous n’utilisez pas Mattermost.',
          'Apport de cette page : limites de licence, réglages pour modèle local et flux de données au même endroit.',
        ],
      },
      overview: {
        id: 'what-is-mattermost-agents',
        title: 'Qu’est-ce que Mattermost Agents ?',
        content: [
          '**Mattermost Agents (identifiant mattermost-ai) ajoute à un serveur Mattermost des bots animés par un grand modèle de langage.** Selon le [README](https://github.com/mattermost/mattermost-plugin-agents#readme), on parle à un agent en message direct, dans un canal, dans le panneau Agents ou dans un espace dédié.',
          'Les agents agissent par des outils, dont un serveur MCP Mattermost intégré auquel des clients externes comme Claude Code peuvent aussi se connecter. L’accès dépend de la licence. L’adresse mattermost.com/copilot mène désormais à la page Sovereign AI de l’entreprise.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir le plugin',
        content: [
          '**C’est un plugin serveur, pas une application pour votre poste. Selon le guide d’administration, Mattermost Server peut l’inclure préinstallé.**',
        ],
        columns: [
          'Option',
          'Adresse',
        ],
        rows: [
          {
            Option: 'Fichier du plugin',
            Adresse: '[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)',
          },
          {
            Option: 'Code source',
            Adresse: '[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)',
          },
          {
            Option: 'Site web',
            Adresse: '[mattermost.com](https://mattermost.com/platform/sovereign-ai/)',
          },
          {
            Option: 'Tarifs',
            Adresse: '[mattermost.com/pricing](https://mattermost.com/pricing/)',
          },
          {
            Option: 'Confidentialité',
            Adresse: '[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)',
          },
        ],
        note: 'Dernière version : [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). Le fichier s’importe dans la System Console. La Site URL doit être définie ; les données sont stockées dans la base PostgreSQL de Mattermost.',
      },
      license: {
        id: 'license-levels',
        title: 'Niveaux de licence et fonctions',
        content: [
          '**Le [guide d’administration](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) distingue quatre niveaux ; sans licence, on dispose d’un seul assistant.**',
        ],
        columns: [
          'Fonction',
          'Sans licence',
          'Professional',
          'Enterprise',
          'Ent. Advanced',
        ],
        rows: [
          {
            Fonction: 'Agents',
            'Sans licence': '1',
            Professional: '3',
            Enterprise: 'Illimité',
            'Ent. Advanced': 'Illimité',
          },
          {
            Fonction: 'Services de modèles',
            'Sans licence': '1',
            Professional: '1',
            Enterprise: 'Plusieurs',
            'Ent. Advanced': 'Plusieurs',
          },
          {
            Fonction: '@mention en canal',
            'Sans licence': 'Non',
            Professional: 'Oui',
            Enterprise: 'Oui',
            'Ent. Advanced': 'Oui',
          },
          {
            Fonction: 'Résumés de fils/canaux',
            'Sans licence': 'Non',
            Professional: 'Oui',
            Enterprise: 'Oui',
            'Ent. Advanced': 'Oui',
          },
          {
            Fonction: 'Outils Mattermost intégrés',
            'Sans licence': 'Lecture seule',
            Professional: 'Lecture seule',
            Enterprise: 'Lecture, écriture',
            'Ent. Advanced': 'Lecture, écriture',
          },
          {
            Fonction: 'Serveurs MCP distants',
            'Sans licence': 'Non',
            Professional: 'Non',
            Enterprise: 'Oui',
            'Ent. Advanced': 'Oui',
          },
          {
            Fonction: 'Recherche sémantique',
            'Sans licence': 'Non',
            Professional: 'Non',
            Enterprise: 'Oui',
            'Ent. Advanced': 'Oui',
          },
        ],
        note: 'Selon le guide, une licence Entry se comporte comme Enterprise. Les chaînes de repli entre modèles et la réponse automatique en canal exigent Enterprise Advanced.',
      },
      local: {
        id: 'local-model',
        title: 'Brancher un modèle local',
        content: [
          '**Ollama, vLLM et les autres serveurs compatibles OpenAI s’ajoutent comme service « OpenAI Compatible », selon le [guide des fournisseurs](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**',
        ],
        items: [
          '**URL de l’API :** obligatoire, avec le port ; pour Ollama, ajoutez /v1 et laissez la clé vide.',
          '**Conteneurs :** localhost désigne le conteneur ou l’hôte du serveur Mattermost, pas votre ordinateur.',
          '**Responses API :** activée par défaut ; désactivez-la si le serveur ne gère que Chat Completions, sinon les requêtes échouent.',
          '**Limite de jetons :** non détectée pour un modèle personnalisé ; réglez-la sur votre fenêtre de contexte.',
          '**Appels d’outils :** leur prise en charge dépend du serveur et du modèle, à tester.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Un modèle de chat local ne rend pas tout local. Embeddings, recherche web, serveurs MCP distants et outils du fournisseur sont des services distincts. La [page sur le traitement des données](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) conseille de les héberger ou de les désactiver en cas d’exigences strictes.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le [guide de déploiement souverain](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md), le plugin ne contacte que les services que vous configurez et n’a aucun appel intégré vers d’autres services externes.** C’est la déclaration de l’éditeur ; nous n’avons pas inspecté le trafic réseau.',
          'Les requêtes contiennent des éléments comme le nom du serveur, le nom de l’utilisateur et, dans un canal, les noms du canal et de l’équipe. Les conversations sont stockées dans votre base Mattermost. Par ailleurs, la [politique de confidentialité](https://mattermost.com/privacy-policy/) indique que Mattermost collecte une télémétrie limitée des produits auto-hébergés, sans contenu des messages.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Équipes sur un Mattermost auto-hébergé** qui veulent un assistant sur leur modèle.',
          '**Organisations sous licence** qui veulent agents en canaux, résumés et outils contrôlés.',
          '**Administrateurs** capables d’exploiter un serveur de modèles et de vérifier les destinataires des données.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse des réponses.** Nous n’avons lancé aucun modèle.',
          '**Prix des offres payantes.** La page tarifs consultée n’en affichait pas.',
          '**Comportement réseau.** Les affirmations sur les appels sortants viennent de la documentation.',
          '**Peu adapté :** sans serveur Mattermost, ou si vous attendez des résumés de canaux sans licence payante.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence / prix',
          'Orientation',
        ],
        rows: [
          {
            Application: '[LangBot](/fr/power-local-llm/langbot-review)',
            Plateformes: 'Linux, Mac, Windows',
            'Licence / prix': 'Apache-2.0 / freemium',
            Orientation: 'Bots pour messageries existantes',
          },
          {
            Application: '[Onyx](/fr/power-local-llm/onyx-review)',
            Plateformes: 'Web, Linux',
            'Licence / prix': 'MIT + EE / freemium',
            Orientation: 'Recherche d’entreprise avec chat',
          },
          {
            Application: '[Open WebUI](/fr/local-llms/open-webui-review)',
            Plateformes: 'Web, Mac, Windows, Linux',
            'Licence / prix': 'Open WebUI License',
            Orientation: 'Chat web pour vos modèles',
          },
        ],
        note: 'Vérifiez licence et prix actuels ; aucun n’a été testé face à Mattermost Agents.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Fonctionne-t-il sur un réseau isolé ?',
            a: 'La documentation décrit un montage entièrement auto-hébergé, avec votre modèle et le fichier du plugin importé à la main.',
          },
          {
            q: 'Un agent voit-il des canaux que je ne vois pas ?',
            a: 'Les outils s’exécutent en général avec les droits du demandeur ; les comptes de service et le mode de canal limité changent cela, voir la documentation MCP.',
          },
          {
            q: 'Peut-on connecter Claude Code ?',
            a: 'Le serveur MCP intégré est prévu pour cela, mais le guide classe le point d’accès HTTP sous Enterprise.',
          },
          {
            q: 'Quelle base de données faut-il ?',
            a: 'La base PostgreSQL de Mattermost ; la recherche sémantique exige aussi l’extension pgvector.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Mattermost Agents est un moyen maintenu d’amener un modèle auto-hébergé dans la messagerie d’équipe des organisations déjà sous Mattermost. Sans licence payante, il reste un assistant unique : comparez le tableau avec votre offre avant le déploiement, laissez la dictée désactivée si l’audio doit rester en interne et limitez l’accès aux réglages.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/mattermost/mattermost-plugin-agents#readme) et [version 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), lus le 25 décembre 2026.',
          '[Guide d’administration](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [fournisseurs](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [traitement des données](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [déploiement souverain](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) et [dictée](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).',
          '[Page produit](https://mattermost.com/platform/sovereign-ai/), [tarifs](https://mattermost.com/pricing/), [confidentialité](https://mattermost.com/privacy-policy/) et [conditions](https://mattermost.com/terms-of-use/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis LangBot](/fr/power-local-llm/langbot-review) : bots pour messageries.',
          '[Avis Onyx](/fr/power-local-llm/onyx-review) : recherche d’entreprise et chat.',
          '[Avis Open WebUI](/fr/local-llms/open-webui-review) : chat web pour modèles locaux.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue des outils d’IA locale.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Mattermost Agents: qué funciona sin licencia de pago',
    seoTitle: 'Mattermost Agents: qué funciona sin licencia de pago',
    intro: 'Mattermost Agents es un plugin que añade agentes de IA a un servidor de chat de equipo [Mattermost](https://mattermost.com) autoalojado y puede usar un modelo que tú ejecutes. Esta reseña se basa en el repositorio de GitHub y su documentación, y en las páginas de producto, precios, términos y privacidad de Mattermost, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Mattermost Agents.',
    metaDescription: 'Sin licencia de pago, el plugin Mattermost Agents permite un solo agente, sin menciones en canales ni resúmenes de hilos. Revisa antes de desplegar.',
    twitterDescription: 'Reseña de Mattermost Agents: qué incluye el nivel sin licencia, cómo conectar un modelo local y qué sale del servidor.',
    audience: 'Administradores de Mattermost que quieren agentes de IA con su propio modelo y necesitan saber qué incluye el nivel sin licencia.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña mattermost agents',
    targetKeywords: [
      'reseña mattermost agents',
      'plugin de ia mattermost',
      'mattermost copilot',
      'licencia mattermost agents',
      'mattermost ollama',
      'mattermost llm local',
      'requisitos mattermost agents',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sin licencia de pago, la guía de administración indica que Mattermost Agents permite un solo agente, al que escribes por mensaje directo, sin menciones en canales ni resúmenes de hilos o canales.** **El plugin puede usar un modelo autoalojado, así que el nivel de licencia importa tanto como el modelo.**',
    quickAnswerTop: {
      es: {
        question: '¿Es gratis Mattermost Agents?',
        answer: 'El plugin se usa sin licencia, pero la guía de administración reserva muchas funciones a Professional, Enterprise o Enterprise Advanced.',
        bullets: [
          'Necesita un servidor Mattermost 12.0.0 o posterior.',
          'Tú conectas el modelo: un proveedor en la nube o un servidor propio compatible con OpenAI.',
          'La página de precios consultada remite a ventas para los planes de pago y no muestra precios.',
          'Con un proveedor en la nube, lo que envías llega a ese proveedor.',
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
        label: 'Antes de instalarlo',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Mattermost Agents?',
        anchor: 'what-is-mattermost-agents',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Niveles de licencia y funciones',
        anchor: 'license-levels',
      },
      {
        label: 'Conectar un modelo local',
        anchor: 'local-model',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'data-flow',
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
            text: 'Mattermost Agents pone agentes de IA en un chat de equipo que alojas y te deja elegir el modelo.',
          },
          {
            type: 'plain-terms',
            text: 'El administrador añade el plugin, conecta un modelo y crea un bot al que los compañeros escriben como a una persona.',
          },
        ],
        items: [
          'Licencia: Apache-2.0, salvo la carpeta enterprise, con Mattermost Source Available License.',
          'Mantenimiento: la versión 2.16.0 salió el 17 de diciembre de 2026, así que no procede un aviso de abandono.',
          'Autor: Mattermost, Inc., Estados Unidos.',
          'La [página del producto](https://mattermost.com/platform/sovereign-ai/) del fabricante destaca el control de los datos; esta reseña añade los límites de licencia.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalarlo',
        content: [
          '**Revisa la versión del servidor, el nivel de licencia y a dónde envía datos cada servicio.**',
        ],
        items: [
          'Fácil de pasar por alto: los límites en [Niveles de licencia](#license-levels).',
          'Servidor: la versión 2.16.0 indica Mattermost Server 12.0.0 o posterior; un servidor 11.x debe actualizarse antes.',
          'El dictado es experimental, exige licencia Enterprise y, según la [guía de dictado](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md), el audio va del navegador a OpenAI o Azure OpenAI, aunque tu modelo de chat sea local.',
          'Cuidado: la [guía de administración](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) advierte que quienes tienen acceso de lectura y escritura a los ajustes de Agents pueden enviar lo que dicen los usuarios, incluidos mensajes privados, a un servicio que controlen.',
          'Alternativas: [Onyx](/es/power-local-llm/onyx-review) o [LangBot](/es/power-local-llm/langbot-review) si no usas Mattermost.',
          'Qué aporta esta página: límites de licencia, ajustes para modelo local y flujo de datos juntos.',
        ],
      },
      overview: {
        id: 'what-is-mattermost-agents',
        title: '¿Qué es Mattermost Agents?',
        content: [
          '**Mattermost Agents (ID mattermost-ai) añade a un servidor Mattermost bots respaldados por un modelo de lenguaje.** Según el [README](https://github.com/mattermost/mattermost-plugin-agents#readme), se habla con un agente por mensaje directo, en un canal, en el panel Agents o en un espacio propio.',
          'Los agentes actúan con herramientas, incluido un servidor MCP de Mattermost al que también pueden conectarse clientes como Claude Code. El acceso depende de la licencia. La dirección mattermost.com/copilot lleva ahora a la página Sovereign AI de la empresa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Es un plugin de servidor, no una app para tu equipo. Según la guía de administración, Mattermost Server puede traerlo preinstalado.**',
        ],
        columns: [
          'Opción',
          'Dirección',
        ],
        rows: [
          {
            Opción: 'Archivo del plugin',
            Dirección: '[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)',
          },
          {
            Opción: 'Código fuente',
            Dirección: '[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)',
          },
          {
            Opción: 'Web',
            Dirección: '[mattermost.com](https://mattermost.com/platform/sovereign-ai/)',
          },
          {
            Opción: 'Precios',
            Dirección: '[mattermost.com/pricing](https://mattermost.com/pricing/)',
          },
          {
            Opción: 'Privacidad',
            Dirección: '[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)',
          },
        ],
        note: 'Última versión: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). El archivo se sube en la System Console. Hay que configurar la Site URL; los datos se guardan en la base PostgreSQL de Mattermost.',
      },
      license: {
        id: 'license-levels',
        title: 'Niveles de licencia y funciones',
        content: [
          '**La [guía de administración](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) define cuatro niveles; sin licencia tienes un solo asistente.**',
        ],
        columns: [
          'Función',
          'Sin licencia',
          'Professional',
          'Enterprise',
          'Ent. Advanced',
        ],
        rows: [
          {
            Función: 'Agentes',
            'Sin licencia': '1',
            Professional: '3',
            Enterprise: 'Ilimitados',
            'Ent. Advanced': 'Ilimitados',
          },
          {
            Función: 'Servicios de modelos',
            'Sin licencia': '1',
            Professional: '1',
            Enterprise: 'Varios',
            'Ent. Advanced': 'Varios',
          },
          {
            Función: '@mención en canales',
            'Sin licencia': 'No',
            Professional: 'Sí',
            Enterprise: 'Sí',
            'Ent. Advanced': 'Sí',
          },
          {
            Función: 'Resúmenes de hilos/canales',
            'Sin licencia': 'No',
            Professional: 'Sí',
            Enterprise: 'Sí',
            'Ent. Advanced': 'Sí',
          },
          {
            Función: 'Herramientas integradas',
            'Sin licencia': 'Solo lectura',
            Professional: 'Solo lectura',
            Enterprise: 'Leer y escribir',
            'Ent. Advanced': 'Leer y escribir',
          },
          {
            Función: 'Servidores MCP remotos',
            'Sin licencia': 'No',
            Professional: 'No',
            Enterprise: 'Sí',
            'Ent. Advanced': 'Sí',
          },
          {
            Función: 'Búsqueda semántica',
            'Sin licencia': 'No',
            Professional: 'No',
            Enterprise: 'Sí',
            'Ent. Advanced': 'Sí',
          },
        ],
        note: 'Según la guía, una licencia Entry se comporta como Enterprise. Las cadenas de respaldo entre modelos y la respuesta automática en canales requieren Enterprise Advanced.',
      },
      local: {
        id: 'local-model',
        title: 'Conectar un modelo local',
        content: [
          '**Ollama, vLLM y otros servidores compatibles con OpenAI se añaden como servicio «OpenAI Compatible», según la [guía de proveedores](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**',
        ],
        items: [
          '**URL de la API:** obligatoria, con puerto; para Ollama añade /v1 y deja la clave vacía.',
          '**Contenedores:** localhost es el contenedor o el host del servidor Mattermost, no tu ordenador.',
          '**Responses API:** activada por defecto; desactívala si el servidor solo admite Chat Completions, o las peticiones fallarán.',
          '**Límite de tokens:** no se detecta en modelos propios; ajústalo a tu ventana de contexto.',
          '**Llamadas a herramientas:** dependen del servidor y del modelo, pruébalas.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Un modelo de chat local no hace local todo lo demás. Los embeddings, la búsqueda web, los servidores MCP remotos y las herramientas del proveedor son servicios aparte. La [página de tratamiento de datos](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) recomienda alojarlos o desactivarlos si tus requisitos son estrictos.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La [guía de despliegue soberano](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) dice que el plugin solo contacta los servicios que configuras y no tiene llamadas integradas a otros servicios externos.** Es la declaración del fabricante; no inspeccionamos el tráfico.',
          'Las peticiones incluyen datos como el nombre del servidor, el nombre del usuario y, en canales, los del canal y el equipo. Las conversaciones se guardan en tu base de Mattermost. Aparte, la [política de privacidad](https://mattermost.com/privacy-policy/) indica que Mattermost recoge telemetría limitada de los productos autoalojados, sin el contenido de los mensajes.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Equipos con Mattermost autoalojado** que quieren un asistente con su propio modelo.',
          '**Organizaciones con licencia** que necesitan agentes en canales, resúmenes y herramientas controladas.',
          '**Administradores** capaces de mantener un servidor de modelos y revisar quién recibe datos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de las respuestas.** No ejecutamos ningún modelo.',
          '**Precios de los planes.** La página de precios consultada no los mostraba.',
          '**Comportamiento de red.** Lo dicho sobre llamadas salientes procede de la documentación.',
          '**No encaja:** si no tienes Mattermost o esperas resúmenes de canales sin licencia de pago.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia / precio',
          'Enfoque',
        ],
        rows: [
          {
            App: '[LangBot](/es/power-local-llm/langbot-review)',
            Plataformas: 'Linux, Mac, Windows',
            'Licencia / precio': 'Apache-2.0 / freemium',
            Enfoque: 'Bots para apps de chat existentes',
          },
          {
            App: '[Onyx](/es/power-local-llm/onyx-review)',
            Plataformas: 'Web, Linux',
            'Licencia / precio': 'MIT + EE / freemium',
            Enfoque: 'Búsqueda empresarial con chat',
          },
          {
            App: '[Open WebUI](/es/local-llms/open-webui-review)',
            Plataformas: 'Web, Mac, Windows, Linux',
            'Licencia / precio': 'Open WebUI License',
            Enfoque: 'Chat web para tus modelos',
          },
        ],
        note: 'Comprueba licencia y precios actuales; ninguna se probó frente a Mattermost Agents.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona en una red aislada?',
            a: 'La documentación describe un montaje totalmente autoalojado, con tu modelo y el archivo del plugin subido a mano.',
          },
          {
            q: '¿Ven los agentes canales que yo no veo?',
            a: 'Las herramientas suelen usar los permisos de quien pregunta; las cuentas de servicio y el modo de canal acotado cambian esto, véase la documentación MCP.',
          },
          {
            q: '¿Puedo conectar Claude Code?',
            a: 'El servidor MCP integrado es para eso, pero la guía sitúa el punto de acceso HTTP en Enterprise.',
          },
          {
            q: '¿Qué base de datos necesita?',
            a: 'La PostgreSQL de Mattermost; la búsqueda semántica necesita además la extensión pgvector.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Mattermost Agents es una forma mantenida de llevar un modelo autoalojado al chat de equipo de quienes ya usan Mattermost. Sin licencia de pago se queda en un asistente: compara la tabla con tu plan antes de desplegarlo, deja el dictado apagado si el audio no puede salir y limita quién edita los ajustes.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README](https://github.com/mattermost/mattermost-plugin-agents#readme) y [versión 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), leídos el 25 de diciembre de 2026.',
          '[Guía de administración](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [proveedores](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [tratamiento de datos](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [despliegue soberano](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) y [dictado](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).',
          '[Página del producto](https://mattermost.com/platform/sovereign-ai/), [precios](https://mattermost.com/pricing/), [privacidad](https://mattermost.com/privacy-policy/) y [términos](https://mattermost.com/terms-of-use/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LangBot](/es/power-local-llm/langbot-review): bots para apps de chat.',
          '[Reseña de Onyx](/es/power-local-llm/onyx-review): búsqueda empresarial y chat.',
          '[Reseña de Open WebUI](/es/local-llms/open-webui-review): chat web para modelos locales.',
          '[Directorio de software LLM local](/es/directory): el catálogo de herramientas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Mattermost Agents: o que funciona sem licença paga',
    seoTitle: 'Mattermost Agents: o que funciona sem licença paga',
    intro: 'O Mattermost Agents é um plugin que adiciona agentes de IA a um servidor de chat de equipe [Mattermost](https://mattermost.com) auto-hospedado e pode usar um modelo que você mesmo executa. Esta análise se baseia no repositório do GitHub e na documentação, além das páginas de produto, preços, termos e privacidade da Mattermost, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Mattermost Agents.',
    metaDescription: 'Sem licença paga, o plugin Mattermost Agents permite um só agente, sem menções em canais nem resumos de conversas. Confira antes de implantar.',
    twitterDescription: 'Análise do Mattermost Agents: o que o nível sem licença inclui, como ligar um modelo local e o que sai do servidor.',
    audience: 'Administradores do Mattermost que querem agentes de IA com modelo próprio e precisam saber o que o nível sem licença inclui.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mattermost agents análise',
    targetKeywords: [
      'mattermost agents análise',
      'plugin de ia mattermost',
      'mattermost copilot',
      'licença mattermost agents',
      'mattermost ollama',
      'mattermost llm local',
      'requisitos mattermost agents',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sem licença paga, o guia de administração diz que o Mattermost Agents permite um único agente, chamado por mensagem direta, sem menções em canais nem resumos de conversas ou canais.** **O plugin pode usar um modelo auto-hospedado, então o nível da licença pesa tanto quanto o modelo.**',
    quickAnswerTop: {
      pt: {
        question: 'O Mattermost Agents é grátis?',
        answer: 'O plugin funciona sem licença, mas o guia de administração reserva muitos recursos às licenças Professional, Enterprise ou Enterprise Advanced.',
        bullets: [
          'Exige um servidor Mattermost 12.0.0 ou superior.',
          'Você conecta o modelo: um provedor na nuvem ou um servidor próprio compatível com OpenAI.',
          'A página de preços consultada encaminha para vendas nos planos pagos e não mostra valores.',
          'Com um provedor na nuvem, o que você envia chega a ele.',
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
        label: 'O que é o Mattermost Agents?',
        anchor: 'what-is-mattermost-agents',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Níveis de licença e recursos',
        anchor: 'license-levels',
      },
      {
        label: 'Ligar um modelo local',
        anchor: 'local-model',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'data-flow',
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
            text: 'O Mattermost Agents coloca agentes de IA em um chat de equipe que você hospeda e deixa você escolher o modelo.',
          },
          {
            type: 'plain-terms',
            text: 'O administrador adiciona o plugin, liga um modelo e cria um bot que os colegas chamam como uma pessoa.',
          },
        ],
        items: [
          'Licença: Apache-2.0, exceto a pasta enterprise, sob a Mattermost Source Available License.',
          'Manutenção: a versão 2.16.0 saiu em 17 de dezembro de 2026, portanto não cabe aviso de abandono.',
          'Autor: Mattermost, Inc., Estados Unidos.',
          'A [página do produto](https://mattermost.com/platform/sovereign-ai/) do fabricante destaca o controle dos dados; esta análise acrescenta os limites de licença.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: [
          '**Confira a versão do servidor, o nível da licença e para onde cada serviço envia dados.**',
        ],
        items: [
          'Fácil de passar despercebido: os limites em [Níveis de licença](#license-levels).',
          'Servidor: a versão 2.16.0 informa Mattermost Server 12.0.0 ou superior; um servidor 11.x precisa ser atualizado antes.',
          'O ditado é experimental, exige licença Enterprise e, segundo o [guia de ditado](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md), o áudio vai do navegador à OpenAI ou ao Azure OpenAI, mesmo que o modelo de chat seja local.',
          'Cuidado: o [guia de administração](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) avisa que quem tem acesso de leitura e escrita às configurações do Agents pode enviar o que os usuários dizem, inclusive mensagens privadas, a um serviço sob seu controle.',
          'Alternativas: [Onyx](/pt/power-local-llm/onyx-review) ou [LangBot](/pt/power-local-llm/langbot-review) se você não usa Mattermost.',
          'O que esta página acrescenta: limites de licença, ajustes para modelo local e fluxo de dados juntos.',
        ],
      },
      overview: {
        id: 'what-is-mattermost-agents',
        title: 'O que é o Mattermost Agents?',
        content: [
          '**O Mattermost Agents (ID mattermost-ai) adiciona a um servidor Mattermost bots movidos por um modelo de linguagem.** Segundo o [README](https://github.com/mattermost/mattermost-plugin-agents#readme), dá para falar com um agente por mensagem direta, em canal, no painel Agents ou em um espaço próprio.',
          'Os agentes agem por ferramentas, incluindo um servidor MCP do Mattermost ao qual clientes como o Claude Code também podem se conectar. O acesso depende da licença. O endereço mattermost.com/copilot hoje leva à página Sovereign AI da empresa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**É um plugin de servidor, não um app para o seu computador. Segundo o guia de administração, o Mattermost Server pode trazê-lo pré-instalado.**',
        ],
        columns: [
          'Opção',
          'Endereço',
        ],
        rows: [
          {
            Opção: 'Arquivo do plugin',
            Endereço: '[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)',
          },
          {
            Opção: 'Código-fonte',
            Endereço: '[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)',
          },
          {
            Opção: 'Site',
            Endereço: '[mattermost.com](https://mattermost.com/platform/sovereign-ai/)',
          },
          {
            Opção: 'Preços',
            Endereço: '[mattermost.com/pricing](https://mattermost.com/pricing/)',
          },
          {
            Opção: 'Privacidade',
            Endereço: '[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)',
          },
        ],
        note: 'Versão mais recente: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). O arquivo é enviado no System Console. É preciso definir a Site URL; os dados ficam no banco PostgreSQL do Mattermost.',
      },
      license: {
        id: 'license-levels',
        title: 'Níveis de licença e recursos',
        content: [
          '**O [guia de administração](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) traz quatro níveis; sem licença há um único assistente.**',
        ],
        columns: [
          'Recurso',
          'Sem licença',
          'Professional',
          'Enterprise',
          'Ent. Advanced',
        ],
        rows: [
          {
            Recurso: 'Agentes',
            'Sem licença': '1',
            Professional: '3',
            Enterprise: 'Ilimitados',
            'Ent. Advanced': 'Ilimitados',
          },
          {
            Recurso: 'Serviços de modelo',
            'Sem licença': '1',
            Professional: '1',
            Enterprise: 'Vários',
            'Ent. Advanced': 'Vários',
          },
          {
            Recurso: '@menção em canais',
            'Sem licença': 'Não',
            Professional: 'Sim',
            Enterprise: 'Sim',
            'Ent. Advanced': 'Sim',
          },
          {
            Recurso: 'Resumos de conversas',
            'Sem licença': 'Não',
            Professional: 'Sim',
            Enterprise: 'Sim',
            'Ent. Advanced': 'Sim',
          },
          {
            Recurso: 'Ferramentas embutidas',
            'Sem licença': 'Só leitura',
            Professional: 'Só leitura',
            Enterprise: 'Ler e escrever',
            'Ent. Advanced': 'Ler e escrever',
          },
          {
            Recurso: 'Servidores MCP remotos',
            'Sem licença': 'Não',
            Professional: 'Não',
            Enterprise: 'Sim',
            'Ent. Advanced': 'Sim',
          },
          {
            Recurso: 'Busca semântica',
            'Sem licença': 'Não',
            Professional: 'Não',
            Enterprise: 'Sim',
            'Ent. Advanced': 'Sim',
          },
        ],
        note: 'Segundo o guia, uma licença Entry se comporta como Enterprise. Cadeias de reserva entre modelos e resposta automática em canais exigem Enterprise Advanced.',
      },
      local: {
        id: 'local-model',
        title: 'Ligar um modelo local',
        content: [
          '**Ollama, vLLM e outros servidores compatíveis com OpenAI são cadastrados como serviço "OpenAI Compatible", segundo o [guia de provedores](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**',
        ],
        items: [
          '**URL da API:** obrigatória, com porta; no Ollama, acrescente /v1 e deixe a chave vazia.',
          '**Contêineres:** localhost é o contêiner ou host do servidor Mattermost, não o seu computador.',
          '**Responses API:** ativada por padrão; desative em servidores que só aceitam Chat Completions, ou os pedidos falham.',
          '**Limite de tokens:** não é detectado em modelos próprios; ajuste à sua janela de contexto.',
          '**Chamada de ferramentas:** depende do servidor e do modelo, então teste.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Um modelo de chat local não torna tudo local. Embeddings, busca na web, servidores MCP remotos e ferramentas do provedor são serviços separados. A [página de tratamento de dados](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) recomenda hospedar ou desligar cada um em caso de exigências rígidas.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O [guia de implantação soberana](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) diz que o plugin só contata os serviços que você configura e não tem chamadas embutidas a outros serviços externos.** É a declaração do fabricante; não inspecionamos o tráfego.',
          'Os pedidos levam dados como o nome do servidor, o nome do usuário e, em canais, os do canal e da equipe. As conversas ficam no seu banco do Mattermost. Separadamente, a [política de privacidade](https://mattermost.com/privacy-policy/) diz que a Mattermost coleta telemetria limitada de produtos auto-hospedados, sem o conteúdo das mensagens.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Equipes com Mattermost auto-hospedado** que querem um assistente no próprio modelo.',
          '**Organizações licenciadas** que precisam de agentes em canais, resumos e ferramentas controladas.',
          '**Administradores** capazes de manter um servidor de modelos e checar quem recebe dados.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade das respostas.** Não rodamos nenhum modelo.',
          '**Preços dos planos.** A página consultada não os mostrava.',
          '**Comportamento de rede.** O que se diz sobre chamadas externas vem da documentação.',
          '**Não serve bem:** quem não tem Mattermost ou espera resumos de canais sem licença paga.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença / preço',
          'Foco',
        ],
        rows: [
          {
            App: '[LangBot](/pt/power-local-llm/langbot-review)',
            Plataformas: 'Linux, Mac, Windows',
            'Licença / preço': 'Apache-2.0 / freemium',
            Foco: 'Bots para apps de chat já usados',
          },
          {
            App: '[Onyx](/pt/power-local-llm/onyx-review)',
            Plataformas: 'Web, Linux',
            'Licença / preço': 'MIT + EE / freemium',
            Foco: 'Busca empresarial com chat',
          },
          {
            App: '[Open WebUI](/pt/local-llms/open-webui-review)',
            Plataformas: 'Web, Mac, Windows, Linux',
            'Licença / preço': 'Open WebUI License',
            Foco: 'Chat web para seus modelos',
          },
        ],
        note: 'Confira licença e preços atuais; nenhum foi testado contra o Mattermost Agents.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Funciona em rede isolada?',
            a: 'A documentação descreve uma montagem totalmente auto-hospedada, com seu modelo e o arquivo do plugin enviado à mão.',
          },
          {
            q: 'Os agentes veem canais que eu não vejo?',
            a: 'As ferramentas em geral usam as permissões de quem pergunta; contas de serviço e o modo de canal restrito mudam isso, veja a documentação de MCP.',
          },
          {
            q: 'Posso conectar o Claude Code?',
            a: 'O servidor MCP embutido serve para isso, mas o guia coloca o endpoint HTTP no Enterprise.',
          },
          {
            q: 'Qual banco de dados é necessário?',
            a: 'O PostgreSQL do Mattermost; a busca semântica exige ainda a extensão pgvector.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Mattermost Agents é um jeito mantido de levar um modelo auto-hospedado ao chat da equipe para quem já usa Mattermost. Sem licença paga, é um assistente só: compare a tabela com seu plano antes de implantar, deixe o ditado desligado se o áudio não puder sair e limite quem edita as configurações.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README](https://github.com/mattermost/mattermost-plugin-agents#readme) e [versão 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), lidos em 25 de dezembro de 2026.',
          '[Guia de administração](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [provedores](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [tratamento de dados](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [implantação soberana](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) e [ditado](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).',
          '[Página do produto](https://mattermost.com/platform/sovereign-ai/), [preços](https://mattermost.com/pricing/), [privacidade](https://mattermost.com/privacy-policy/) e [termos](https://mattermost.com/terms-of-use/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do LangBot](/pt/power-local-llm/langbot-review): bots para apps de chat.',
          '[Análise do Onyx](/pt/power-local-llm/onyx-review): busca empresarial e chat.',
          '[Análise do Open WebUI](/pt/local-llms/open-webui-review): chat web para modelos locais.',
          '[Diretório de software LLM local](/pt/directory): o catálogo de ferramentas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Mattermost Agents：無料で使える範囲は？',
    seoTitle: 'Mattermost Agents：無料で使える範囲は？',
    intro: 'Mattermost Agentsは、自社で運用する[Mattermost](https://mattermost.com)のチームチャットサーバーにAIエージェントを追加するプラグインで、自分で動かすモデルも使えます。このレビューはGitHubリポジトリとドキュメント、Mattermostの製品・料金・利用規約・プライバシーの各ページを2026年12月25日に読んだ内容に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: '有料ライセンスがない場合、Mattermost Agentsはエージェント1体のみで、チャンネルでのメンションやスレッド要約は使えません。展開前に区分表を確認してください。',
    twitterDescription: 'Mattermost Agentsレビュー：ライセンスなしでできること、ローカルモデルの接続方法、サーバー外に出るデータ。',
    audience: 'Mattermostを運用し、自前のモデルでAIエージェントを使いたい管理者で、無料の範囲を知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mattermost agents レビュー',
    targetKeywords: [
      'mattermost agents レビュー',
      'mattermost ai プラグイン',
      'mattermost copilot',
      'mattermost agents ライセンス',
      'mattermost ollama',
      'mattermost ローカルllm',
      'mattermost agents 要件',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**管理ガイドによると、有料ライセンスがない場合のMattermost Agentsは、ダイレクトメッセージで話すエージェント1体のみで、チャンネルでのメンションやスレッド・チャンネルの要約は使えません。** **自前のモデルにもつなげるため、ライセンス区分はモデル選びと同じくらい重要です。**',
    quickAnswerTop: {
      ja: {
        question: 'Mattermost Agentsは無料ですか？',
        answer: 'ライセンスなしでも使えますが、管理ガイドは多くの機能をProfessional、Enterprise、Enterprise Advancedに割り当てています。',
        bullets: [
          'バージョン12.0.0以上のMattermostサーバーが必要です。',
          'モデルは自分で接続します。クラウド事業者か、OpenAI互換の自前サーバーです。',
          '確認した料金ページは有料プランを営業問い合わせとし、価格の記載はありません。',
          'クラウド事業者を使うと、入力内容はその事業者に送られます。',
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
        label: 'インストール前の確認事項',
        anchor: 'before-you-install',
      },
      {
        label: 'Mattermost Agentsとは',
        anchor: 'what-is-mattermost-agents',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ライセンス区分ごとの機能',
        anchor: 'license-levels',
      },
      {
        label: 'ローカルモデルの接続',
        anchor: 'local-model',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'data-flow',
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
            text: 'Mattermost Agentsは、自社運用のチームチャットにAIエージェントを置き、背後のモデルを選べる仕組みです。',
          },
          {
            type: 'plain-terms',
            text: '管理者がプラグインを入れてモデルを接続し、同僚が人に話しかけるように使えるボットを作ります。',
          },
        ],
        items: [
          'ライセンス：Apache-2.0。ただしenterpriseディレクトリはMattermost Source Available Licenseです。',
          '保守状況：2026年12月17日に2.16.0が公開されており、更新停止の警告は不要です。',
          '開発元：Mattermost, Inc.（米国）。',
          '開発元の[製品ページ](https://mattermost.com/platform/sovereign-ai/)はデータ管理を強調しています。本レビューはライセンス上の制限を加えます。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認事項',
        content: [
          '**サーバーのバージョン、ライセンス区分、各サービスの送信先を確認してください。**',
        ],
        items: [
          '見落としやすい点：[ライセンス区分](#license-levels)の制限。',
          'サーバー：2.16.0はMattermost Server 12.0.0以上が対象です。11.x系は先に更新が必要です。',
          '音声入力は実験的機能でEnterpriseライセンスが必要です。[音声入力ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)によると、チャットのモデルがローカルでも音声はブラウザからOpenAIかAzure OpenAIに送られます。',
          '注意：[管理ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)は、Agents設定の読み書き権限を持つ人が、非公開メッセージを含む利用者の発言を自分の管理するサービスに送れると警告しています。',
          '代替：Mattermostを使わないなら[Onyx](/ja/power-local-llm/onyx-review)や[LangBot](/ja/power-local-llm/langbot-review)。',
          'このページの付加情報：ライセンス制限、ローカルモデルの設定、データの流れをまとめています。',
        ],
      },
      overview: {
        id: 'what-is-mattermost-agents',
        title: 'Mattermost Agentsとは',
        content: [
          '**Mattermost Agents（プラグインID mattermost-ai）は、大規模言語モデルを使うボットをMattermostサーバーに追加します。** [README](https://github.com/mattermost/mattermost-plugin-agents#readme)によると、ダイレクトメッセージ、チャンネル、Agentsパネル、専用画面で対話できます。',
          'エージェントはツールを通じて動き、内蔵のMattermost MCPサーバーにはClaude Codeなどの外部クライアントも接続できます。使える範囲はライセンス次第です。mattermost.com/copilotは現在、同社のSovereign AIページに移動します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**自分のPCに入れるアプリではなく、サーバー用プラグインです。管理ガイドによると、Mattermost Serverに同梱されている場合があります。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'プラグインファイル',
            '入手先': '[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)',
          },
          {
            '項目': '公式サイト',
            '入手先': '[mattermost.com](https://mattermost.com/platform/sovereign-ai/)',
          },
          {
            '項目': '料金',
            '入手先': '[mattermost.com/pricing](https://mattermost.com/pricing/)',
          },
          {
            '項目': 'プライバシー',
            '入手先': '[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)',
          },
        ],
        note: '最新版：[2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)。ファイルはSystem Consoleでアップロードします。Site URLの設定も必要で、データはMattermostのPostgreSQLに保存されます。',
      },
      license: {
        id: 'license-levels',
        title: 'ライセンス区分ごとの機能',
        content: [
          '**[管理ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements)は4区分を示しています。ライセンスなしで使えるのはアシスタント1体です。**',
        ],
        columns: [
          '機能',
          'ライセンスなし',
          'Professional',
          'Enterprise',
          'Ent. Advanced',
        ],
        rows: [
          {
            '機能': 'エージェント数',
            'ライセンスなし': '1',
            Professional: '3',
            Enterprise: '無制限',
            'Ent. Advanced': '無制限',
          },
          {
            '機能': 'モデル接続数',
            'ライセンスなし': '1',
            Professional: '1',
            Enterprise: '複数',
            'Ent. Advanced': '複数',
          },
          {
            '機能': 'チャンネルで@指定',
            'ライセンスなし': '不可',
            Professional: '可',
            Enterprise: '可',
            'Ent. Advanced': '可',
          },
          {
            '機能': 'スレッド要約',
            'ライセンスなし': '不可',
            Professional: '可',
            Enterprise: '可',
            'Ent. Advanced': '可',
          },
          {
            '機能': '内蔵ツール',
            'ライセンスなし': '読取のみ',
            Professional: '読取のみ',
            Enterprise: '読取と書込',
            'Ent. Advanced': '読取と書込',
          },
          {
            '機能': '外部MCPサーバー',
            'ライセンスなし': '不可',
            Professional: '不可',
            Enterprise: '可',
            'Ent. Advanced': '可',
          },
          {
            '機能': '意味検索',
            'ライセンスなし': '不可',
            Professional: '不可',
            Enterprise: '可',
            'Ent. Advanced': '可',
          },
        ],
        note: 'ガイドによると、EntryライセンスはEnterpriseと同じ扱いです。モデルの代替切替とチャンネル自動返信はEnterprise Advancedが必要です。',
      },
      local: {
        id: 'local-model',
        title: 'ローカルモデルの接続',
        content: [
          '**[プロバイダーガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)によると、Ollama、vLLMなどOpenAI互換サーバーは「OpenAI Compatible」サービスとして追加します。**',
        ],
        items: [
          '**API URL：** ポート番号を含めて必須。Ollamaは/v1を付け、APIキーは空欄にします。',
          '**コンテナ：** localhostはあなたのPCではなく、Mattermostサーバーのコンテナやホストを指します。',
          '**Responses API：** 初期状態でオン。Chat Completionsのみのサーバーではオフにしないと失敗します。',
          '**トークン上限：** 独自モデルは自動検出されないため、コンテキスト長に合わせて設定します。',
          '**ツール呼び出し：** 対応はサーバーとモデルによるため、試してください。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'チャットのモデルがローカルでも、すべてがローカルになるわけではありません。埋め込み、ウェブ検索、外部MCPサーバー、事業者側ツールは別のサービスです。[データ取り扱いのページ](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)は、厳しい要件では各サービスを自前運用するか無効にするよう勧めています。',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'データの流れとプライバシー',
        content: [
          '**[自律運用ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)は、プラグインは設定したサービスにのみ接続し、他の外部サービスへの組み込み通信はないとしています。** これは開発元の説明で、通信は確認していません。',
          'チャットの要求には、サーバー名や利用者名、チャンネルではチャンネル名とチーム名などが含まれます。会話はMattermostのデータベースに保存されます。これとは別に、[プライバシーポリシー](https://mattermost.com/privacy-policy/)は、自社運用製品からメッセージ内容を含まない限定的なテレメトリーを収集するとしています。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**自社運用のMattermostを使うチーム**で、自前モデルのアシスタントが欲しい場合。',
          '**ライセンスのある組織**で、チャンネルでの利用、要約、ツール管理が必要な場合。',
          '**管理者**で、モデルサーバーを運用し、データの送り先を確認できる場合。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**回答の質と速度。** モデルは一切動かしていません。',
          '**有料プランの価格。** 確認した料金ページには記載がありません。',
          '**通信の実態。** 外部通信の記述はドキュメントによるものです。',
          '**不向き：** Mattermostサーバーがない人、有料ライセンスなしでチャンネル要約を期待する人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          'ライセンス／価格',
          '特徴',
        ],
        rows: [
          {
            'アプリ': '[LangBot](/ja/power-local-llm/langbot-review)',
            '対応環境': 'Linux, Mac, Windows',
            'ライセンス／価格': 'Apache-2.0 / freemium',
            '特徴': '既存チャットアプリ向けボット',
          },
          {
            'アプリ': '[Onyx](/ja/power-local-llm/onyx-review)',
            '対応環境': 'Web, Linux',
            'ライセンス／価格': 'MIT + EE / freemium',
            '特徴': '社内検索とチャット',
          },
          {
            'アプリ': '[Open WebUI](/ja/local-llms/open-webui-review)',
            '対応環境': 'Web, Mac, Windows, Linux',
            'ライセンス／価格': 'Open WebUI License',
            '特徴': '自分のモデル向けWeb画面',
          },
        ],
        note: '最新のライセンスと価格は各自で確認してください。比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '閉域網で使えますか？',
            a: 'ドキュメントは、自前モデルとファイルの手動アップロードによる完全自社運用の構成を説明しています。',
          },
          {
            q: '自分が見られないチャンネルをエージェントは見ますか？',
            a: 'ツールは原則として依頼者の権限で動きます。サービスアカウントや限定チャンネルモードでは変わるため、MCPの資料を確認してください。',
          },
          {
            q: 'Claude Codeから接続できますか？',
            a: '内蔵MCPサーバーはそのためのものですが、ガイドはHTTPエンドポイントをEnterpriseに分類しています。',
          },
          {
            q: '必要なデータベースは？',
            a: 'MattermostのPostgreSQLです。意味検索にはpgvector拡張も必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'Mattermost Agentsは、すでにMattermostを使う組織が自前モデルをチームチャットに持ち込める、保守が続く手段です。有料ライセンスがなければアシスタント1体にとどまります。展開前に表と契約区分を照らし合わせ、音声を社外に出せないなら音声入力は無効のままにし、設定を編集できる人を絞ってください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[README](https://github.com/mattermost/mattermost-plugin-agents#readme)、[リリース2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)（2026年12月25日閲覧）。',
          '[管理ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)、[プロバイダーガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)、[データ取り扱い](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)、[自律運用](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)、[音声入力](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)。',
          '[製品ページ](https://mattermost.com/platform/sovereign-ai/)、[料金](https://mattermost.com/pricing/)、[プライバシーポリシー](https://mattermost.com/privacy-policy/)、[利用規約](https://mattermost.com/terms-of-use/)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LangBotレビュー](/ja/power-local-llm/langbot-review)：チャットアプリ向けボット。',
          '[Onyxレビュー](/ja/power-local-llm/onyx-review)：社内検索とチャット。',
          '[Open WebUIレビュー](/ja/local-llms/open-webui-review)：ローカルモデル向けWebチャット。',
          '[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールのカタログ。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Mattermost Agents：不付费能用哪些功能？',
    seoTitle: 'Mattermost Agents：不付费能用哪些功能？',
    intro: 'Mattermost Agents 是一款插件，可为自托管的 [Mattermost](https://mattermost.com) 团队聊天服务器添加 AI 代理，并可使用你自己运行的模型。本文依据 GitHub 仓库及其文档，以及 Mattermost 的产品、价格、条款和隐私页面撰写，阅读日期为 2026年12月25日；PromptQuorum 未安装或测试过 Mattermost Agents。',
    metaDescription: '没有付费许可证时，Mattermost Agents 插件只允许一个代理，不能在频道中提及，也没有会话串或频道摘要。部署前请对照许可证级别表核对所需功能。',
    twitterDescription: 'Mattermost Agents 评测：无许可证版本包含什么、如何接入本地模型，以及哪些数据会离开服务器。',
    audience: '运行 Mattermost、希望用自有模型部署 AI 代理、需要了解免费范围的管理员。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mattermost agents 评测',
    targetKeywords: [
      'mattermost agents 评测',
      'mattermost ai 插件',
      'mattermost copilot',
      'mattermost agents 许可证',
      'mattermost ollama',
      'mattermost 本地 llm',
      'mattermost agents 要求',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**管理指南称，没有付费许可证时，Mattermost Agents 只允许一个代理，通过私信对话，不能在频道中 @提及，也没有会话串或频道摘要。** **插件可接入自托管模型，因此许可证级别和模型同样重要。**',
    quickAnswerTop: {
      zh: {
        question: 'Mattermost Agents 免费吗？',
        answer: '插件无需许可证即可使用，但管理指南把许多功能归入 Professional、Enterprise 或 Enterprise Advanced。',
        bullets: [
          '需要 12.0.0 或更高版本的 Mattermost 服务器。',
          '模型由你接入：云服务商，或自建的 OpenAI 兼容服务器。',
          '所查阅的价格页面对付费套餐引导联系销售，未列价格。',
          '使用云服务商时，你发送的内容会传给该服务商。',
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
        label: '安装之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Mattermost Agents 是什么？',
        anchor: 'what-is-mattermost-agents',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '各许可证级别的功能',
        anchor: 'license-levels',
      },
      {
        label: '接入本地模型',
        anchor: 'local-model',
      },
      {
        label: '数据流向与隐私',
        anchor: 'data-flow',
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
        label: '同类与替代工具',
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
            text: 'Mattermost Agents 把 AI 代理放进你自托管的团队聊天，并让你选择背后的模型。',
          },
          {
            type: 'plain-terms',
            text: '管理员添加插件、接入模型并创建机器人，同事像和人聊天一样使用它。',
          },
        ],
        items: [
          '许可证：Apache-2.0；enterprise 目录除外，该目录采用 Mattermost Source Available License。',
          '维护状态：2.16.0 版于 2026年12月17日发布，因此无需停更警告。',
          '开发方：美国 Mattermost, Inc.。',
          '开发方的[产品页面](https://mattermost.com/platform/sovereign-ai/)强调数据掌控；本文补充许可证限制。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装之前',
        content: [
          '**请核对服务器版本、许可证级别以及各项服务的数据去向。**',
        ],
        items: [
          '容易忽略：[许可证级别](#license-levels)中的限制。',
          '服务器：2.16.0 版要求 Mattermost Server 12.0.0 或更高，11.x 服务器需先升级。',
          '听写是实验功能，需要 Enterprise 许可证；据[听写指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)，即使聊天模型在本地，音频也会从浏览器传到 OpenAI 或 Azure OpenAI。',
          '注意：[管理指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)警告，拥有 Agents 设置读写权限的人可以把用户所说的内容（包括私信）发送到其控制的服务。',
          '替代方案：如不使用 Mattermost，可看 [Onyx](/zh/power-local-llm/onyx-review) 或 [LangBot](/zh/power-local-llm/langbot-review)。',
          '本页补充：许可证限制、本地模型设置和数据流向集中呈现。',
        ],
      },
      overview: {
        id: 'what-is-mattermost-agents',
        title: 'Mattermost Agents 是什么？',
        content: [
          '**Mattermost Agents（插件 ID 为 mattermost-ai）为 Mattermost 服务器添加由大语言模型驱动的机器人。** [README](https://github.com/mattermost/mattermost-plugin-agents#readme) 称可在私信、频道、Agents 侧栏或独立工作区中与代理对话。',
          '代理通过工具行动，其中内置的 Mattermost MCP 服务器也可供 Claude Code 等外部客户端连接。可用范围取决于许可证。mattermost.com/copilot 现在跳转到该公司的 Sovereign AI 页面。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**它是服务器插件，不是装在个人电脑上的应用。管理指南称 Mattermost Server 可能已预装它。**',
        ],
        columns: [
          '项目',
          '地址',
        ],
        rows: [
          {
            '项目': '插件文件',
            '地址': '[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)',
          },
          {
            '项目': '源代码',
            '地址': '[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)',
          },
          {
            '项目': '官网',
            '地址': '[mattermost.com](https://mattermost.com/platform/sovereign-ai/)',
          },
          {
            '项目': '价格',
            '地址': '[mattermost.com/pricing](https://mattermost.com/pricing/)',
          },
          {
            '项目': '隐私政策',
            '地址': '[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)',
          },
        ],
        note: '最新版本：[2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)。文件在 System Console 上传。还需设置 Site URL，数据存放在 Mattermost 的 PostgreSQL 数据库中。',
      },
      license: {
        id: 'license-levels',
        title: '各许可证级别的功能',
        content: [
          '**[管理指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements)列出四个级别；无许可证时只有一个助手。**',
        ],
        columns: [
          '功能',
          '无许可证',
          'Professional',
          'Enterprise',
          'Ent. Advanced',
        ],
        rows: [
          {
            '功能': '代理数量',
            '无许可证': '1',
            Professional: '3',
            Enterprise: '不限',
            'Ent. Advanced': '不限',
          },
          {
            '功能': '模型服务',
            '无许可证': '1',
            Professional: '1',
            Enterprise: '多个',
            'Ent. Advanced': '多个',
          },
          {
            '功能': '频道中 @提及',
            '无许可证': '不可用',
            Professional: '可用',
            Enterprise: '可用',
            'Ent. Advanced': '可用',
          },
          {
            '功能': '会话与频道摘要',
            '无许可证': '不可用',
            Professional: '可用',
            Enterprise: '可用',
            'Ent. Advanced': '可用',
          },
          {
            '功能': '内置 Mattermost 工具',
            '无许可证': '只读',
            Professional: '只读',
            Enterprise: '读写',
            'Ent. Advanced': '读写',
          },
          {
            '功能': '远程 MCP 服务器',
            '无许可证': '不可用',
            Professional: '不可用',
            Enterprise: '可用',
            'Ent. Advanced': '可用',
          },
          {
            '功能': '语义搜索',
            '无许可证': '不可用',
            Professional: '不可用',
            Enterprise: '可用',
            'Ent. Advanced': '可用',
          },
        ],
        note: '指南称 Entry 许可证按 Enterprise 处理。模型备用链和频道自动回复需要 Enterprise Advanced。',
      },
      local: {
        id: 'local-model',
        title: '接入本地模型',
        content: [
          '**据[提供商指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)，Ollama、vLLM 等 OpenAI 兼容服务器以“OpenAI Compatible”服务添加。**',
        ],
        items: [
          '**API 地址：** 必填并含端口；Ollama 需加 /v1，API 密钥留空。',
          '**容器：** localhost 指 Mattermost 服务器所在的容器或主机，而不是你的电脑。',
          '**Responses API：** 默认开启；只支持 Chat Completions 的服务器需关闭，否则请求失败。',
          '**令牌上限：** 自定义模型无法自动检测，请按上下文窗口设置。',
          '**工具调用：** 是否支持取决于服务器和模型，请实际测试。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '聊天模型在本地，并不代表所有功能都在本地。向量嵌入、网页搜索、远程 MCP 服务器和提供商侧工具是独立服务。[数据处理页面](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)建议在要求严格时逐一自托管或关闭。',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '数据流向与隐私',
        content: [
          '**[自主部署指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)称插件只连接你配置的服务，没有内置的其他外部服务调用。** 这是开发方的说法，我们没有检查网络流量。',
          '聊天请求包含服务器名称、用户姓名等信息，在频道中还有频道和团队名称。对话保存在你的 Mattermost 数据库中。另外，[隐私政策](https://mattermost.com/privacy-policy/)称 Mattermost 会从自托管产品收集有限的遥测数据，不含消息内容。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**已自托管 Mattermost 的团队：** 想用自有模型做一个助手。',
          '**有许可证的组织：** 需要频道代理、摘要和可控的工具访问。',
          '**管理员：** 能运行模型服务器并核查数据接收方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**回答质量与速度。** 我们没有运行任何模型。',
          '**付费套餐价格。** 所查阅的价格页面未列出。',
          '**网络行为。** 关于外发请求的说法来自文档。',
          '**不太适合：** 没有 Mattermost 服务器，或期望无付费许可证即可使用频道摘要的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: [
          '应用',
          '平台',
          '许可／价格',
          '侧重点',
        ],
        rows: [
          {
            '应用': '[LangBot](/zh/power-local-llm/langbot-review)',
            '平台': 'Linux, Mac, Windows',
            '许可／价格': 'Apache-2.0 / freemium',
            '侧重点': '面向现有聊天应用的机器人',
          },
          {
            '应用': '[Onyx](/zh/power-local-llm/onyx-review)',
            '平台': 'Web, Linux',
            '许可／价格': 'MIT + EE / freemium',
            '侧重点': '带聊天的企业搜索',
          },
          {
            '应用': '[Open WebUI](/zh/local-llms/open-webui-review)',
            '平台': 'Web, Mac, Windows, Linux',
            '许可／价格': 'Open WebUI License',
            '侧重点': '自有模型的网页聊天',
          },
        ],
        note: '请核对各项目当前许可与价格；未做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能在隔离网络中使用吗？',
            a: '文档描述了完全自托管的方式：使用自己的模型，并手动上传插件文件。',
          },
          {
            q: '代理会看到我看不到的频道吗？',
            a: '工具一般以提问者的权限运行；服务账号和限定频道模式会改变这一点，请查阅 MCP 文档。',
          },
          {
            q: '能用 Claude Code 连接吗？',
            a: '内置 MCP 服务器就是为此设计的，但指南将 HTTP 端点归入 Enterprise。',
          },
          {
            q: '需要哪种数据库？',
            a: 'Mattermost 的 PostgreSQL；语义搜索还需要 pgvector 扩展。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '对已经使用 Mattermost 的组织来说，Mattermost Agents 是把自托管模型带进团队聊天的持续维护方案。没有付费许可证时它只是单个助手：部署前请对照表格与你的套餐，若音频不能外传就保持听写关闭，并限制可修改设置的人员。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[README](https://github.com/mattermost/mattermost-plugin-agents#readme)、[2.16.0 版本](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)，阅读于 2026年12月25日。',
          '[管理指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)、[提供商指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)、[数据处理](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)、[自主部署](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)和[听写](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)。',
          '[产品页面](https://mattermost.com/platform/sovereign-ai/)、[价格](https://mattermost.com/pricing/)、[隐私政策](https://mattermost.com/privacy-policy/)和[使用条款](https://mattermost.com/terms-of-use/)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[LangBot 评测](/zh/power-local-llm/langbot-review)：聊天应用机器人。',
          '[Onyx 评测](/zh/power-local-llm/onyx-review)：企业搜索与聊天。',
          '[Open WebUI 评测](/zh/local-llms/open-webui-review)：本地模型网页聊天。',
          '[本地 LLM 软件目录](/zh/directory)：本地 AI 工具总览。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Mattermost Agents: ما الذي يعمل دون الترخيص المدفوع',
    seoTitle: 'Mattermost Agents: ما الذي يعمل دون الترخيص المدفوع',
    intro: 'Mattermost Agents إضافة تضم وكلاء ذكاء اصطناعي إلى خادم دردشة الفرق [Mattermost](https://mattermost.com) المستضاف ذاتيًا، ويمكنها استخدام نموذج تشغّله بنفسك. تستند هذه المراجعة إلى مستودع GitHub ووثائقه وصفحات Mattermost الخاصة بالمنتج والأسعار والشروط والخصوصية، وقد قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum الإضافة ولم يختبرها.',
    metaDescription: 'دون ترخيص مدفوع تسمح إضافة Mattermost Agents بوكيل واحد، بلا إشارات في القنوات ولا ملخصات للمحادثات. راجع جدول التراخيص قبل التعميم.',
    twitterDescription: 'مراجعة Mattermost Agents: ما يشمله المستوى دون ترخيص، وكيفية ربط نموذج محلي، وما الذي يغادر الخادم.',
    audience: 'مسؤولو Mattermost الذين يريدون وكلاء ذكاء اصطناعي على نموذجهم الخاص ويحتاجون إلى معرفة حدود المستوى المجاني.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة mattermost agents',
    targetKeywords: [
      'مراجعة mattermost agents',
      'إضافة ذكاء اصطناعي mattermost',
      'mattermost copilot',
      'ترخيص mattermost agents',
      'mattermost ollama',
      'mattermost نموذج محلي',
      'متطلبات mattermost agents',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يقول دليل المسؤول إن Mattermost Agents تسمح دون ترخيص مدفوع بوكيل واحد تراسله مباشرة، بلا إشارة في القنوات ولا ملخصات للمحادثات أو القنوات.** **يمكن للإضافة العمل مع نموذج مستضاف ذاتيًا، ولذلك فإن مستوى الترخيص مهم بقدر أهمية النموذج.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Mattermost Agents مجانية؟',
        answer: 'يمكن استخدام الإضافة دون ترخيص، لكن دليل المسؤول يربط ميزات كثيرة بتراخيص Professional أو Enterprise أو Enterprise Advanced.',
        bullets: [
          'تحتاج إلى خادم Mattermost بالإصدار 12.0.0 أو أحدث.',
          'أنت تربط النموذج: مزود سحابي أو خادم متوافق مع OpenAI لديك.',
          'صفحة الأسعار التي قرأناها تحيل الخطط المدفوعة إلى المبيعات دون ذكر أسعار.',
          'مع مزود سحابي يصل ما ترسله إلى ذلك المزود.',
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
        label: 'ما هي Mattermost Agents؟',
        anchor: 'what-is-mattermost-agents',
      },
      {
        label: 'كيفية الحصول عليها',
        anchor: 'get-it',
      },
      {
        label: 'مستويات الترخيص وما يتيحه كل منها',
        anchor: 'license-levels',
      },
      {
        label: 'ربط نموذج محلي',
        anchor: 'local-model',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'data-flow',
      },
      {
        label: 'لمن تناسب',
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
        label: 'أسئلة شائعة',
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
        label: 'قراءة ذات صلة',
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
            text: 'تضع Mattermost Agents وكلاء ذكاء اصطناعي في دردشة فريق تستضيفها وتتيح لك اختيار النموذج.',
          },
          {
            type: 'plain-terms',
            text: 'يضيف المسؤول الإضافة ويربط نموذجًا وينشئ روبوتًا يراسله الزملاء كأنه شخص.',
          },
        ],
        items: [
          'الرخصة: Apache-2.0 باستثناء مجلد enterprise الخاضع لرخصة Mattermost Source Available License.',
          'الصيانة: صدر الإصدار 2.16.0 في 17 ديسمبر 2026، فلا حاجة إلى تحذير توقف التطوير.',
          'الجهة المطوّرة: Mattermost, Inc. في الولايات المتحدة.',
          'تبرز [صفحة المنتج](https://mattermost.com/platform/sovereign-ai/) لدى المطوّر التحكم بالبيانات، وتضيف هذه المراجعة قيود الترخيص.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        content: [
          '**تحقق من إصدار الخادم ومستوى الترخيص ووجهة بيانات كل خدمة.**',
        ],
        items: [
          'أمر يسهل إغفاله: القيود في [مستويات الترخيص](#license-levels).',
          'الخادم: يذكر الإصدار 2.16.0 أنه يتطلب Mattermost Server 12.0.0 أو أحدث، فيلزم ترقية خادم 11.x أولًا.',
          'الإملاء ميزة تجريبية تتطلب ترخيص Enterprise، ويقول [دليل الإملاء](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md) إن الصوت ينتقل من المتصفح إلى OpenAI أو Azure OpenAI حتى لو كان نموذج الدردشة محليًا.',
          'تنبيه: يحذّر [دليل المسؤول](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) من أن من يملك صلاحية القراءة والكتابة على إعدادات Agents يمكنه إرسال ما يقوله المستخدمون، ومنه الرسائل الخاصة، إلى خدمة يتحكم بها.',
          'البدائل: [Onyx](/ar/power-local-llm/onyx-review) أو [LangBot](/ar/power-local-llm/langbot-review) إن لم تكن تستخدم Mattermost.',
          'ما تضيفه هذه الصفحة: قيود الترخيص وإعدادات النموذج المحلي وتدفق البيانات في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-mattermost-agents',
        title: 'ما هي Mattermost Agents؟',
        content: [
          '**تضيف Mattermost Agents (معرّف الإضافة mattermost-ai) روبوتات تعمل بنموذج لغوي كبير إلى خادم Mattermost.** ووفق ملف [README](https://github.com/mattermost/mattermost-plugin-agents#readme) يمكن محادثة الوكيل في رسالة مباشرة أو قناة أو لوحة Agents أو مساحة عمل خاصة.',
          'يعمل الوكلاء عبر أدوات، منها خادم MCP مدمج لـ Mattermost يمكن لعملاء خارجيين مثل Claude Code الاتصال به. ويتوقف ما يمكنك استخدامه على الترخيص. ويحيل العنوان mattermost.com/copilot الآن إلى صفحة Sovereign AI الخاصة بالشركة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليها',
        content: [
          '**إنها إضافة للخادم لا تطبيق لحاسوبك. ويقول دليل المسؤول إن Mattermost Server قد يأتي والإضافة مثبتة فيه مسبقًا.**',
        ],
        columns: [
          'البند',
          'العنوان',
        ],
        rows: [
          {
            'البند': 'ملف الإضافة',
            'العنوان': '[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'العنوان': '[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)',
          },
          {
            'البند': 'الموقع',
            'العنوان': '[mattermost.com](https://mattermost.com/platform/sovereign-ai/)',
          },
          {
            'البند': 'الأسعار',
            'العنوان': '[mattermost.com/pricing](https://mattermost.com/pricing/)',
          },
          {
            'البند': 'الخصوصية',
            'العنوان': '[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)',
          },
        ],
        note: 'أحدث إصدار: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). يُرفع الملف في System Console، ويلزم ضبط Site URL، وتُحفظ البيانات في قاعدة PostgreSQL الخاصة بـ Mattermost.',
      },
      license: {
        id: 'license-levels',
        title: 'مستويات الترخيص وما يتيحه كل منها',
        content: [
          '**يعدد [دليل المسؤول](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) أربعة مستويات، ودون ترخيص تحصل على مساعد واحد.**',
        ],
        columns: [
          'الميزة',
          'دون ترخيص',
          'Professional',
          'Enterprise',
          'Ent. Advanced',
        ],
        rows: [
          {
            'الميزة': 'الوكلاء',
            'دون ترخيص': '1',
            Professional: '3',
            Enterprise: 'غير محدود',
            'Ent. Advanced': 'غير محدود',
          },
          {
            'الميزة': 'خدمات النماذج',
            'دون ترخيص': '1',
            Professional: '1',
            Enterprise: 'عدة',
            'Ent. Advanced': 'عدة',
          },
          {
            'الميزة': '@إشارة في القنوات',
            'دون ترخيص': 'لا',
            Professional: 'نعم',
            Enterprise: 'نعم',
            'Ent. Advanced': 'نعم',
          },
          {
            'الميزة': 'ملخصات المحادثات',
            'دون ترخيص': 'لا',
            Professional: 'نعم',
            Enterprise: 'نعم',
            'Ent. Advanced': 'نعم',
          },
          {
            'الميزة': 'أدوات Mattermost المدمجة',
            'دون ترخيص': 'قراءة فقط',
            Professional: 'قراءة فقط',
            Enterprise: 'قراءة وكتابة',
            'Ent. Advanced': 'قراءة وكتابة',
          },
          {
            'الميزة': 'خوادم MCP البعيدة',
            'دون ترخيص': 'لا',
            Professional: 'لا',
            Enterprise: 'نعم',
            'Ent. Advanced': 'نعم',
          },
          {
            'الميزة': 'البحث الدلالي',
            'دون ترخيص': 'لا',
            Professional: 'لا',
            Enterprise: 'نعم',
            'Ent. Advanced': 'نعم',
          },
        ],
        note: 'يقول الدليل إن ترخيص Entry يعامل معاملة Enterprise. وتتطلب سلاسل النماذج الاحتياطية والرد التلقائي في القنوات ترخيص Enterprise Advanced.',
      },
      local: {
        id: 'local-model',
        title: 'ربط نموذج محلي',
        content: [
          '**تُضاف خوادم Ollama وvLLM وغيرها من الخوادم المتوافقة مع OpenAI كخدمة "OpenAI Compatible" وفق [دليل المزودين](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**',
        ],
        items: [
          '**عنوان API:** مطلوب مع المنفذ، ومع Ollama أضف /v1 واترك مفتاح API فارغًا.',
          '**الحاويات:** يشير localhost إلى حاوية خادم Mattermost أو مضيفه لا إلى حاسوبك.',
          '**Responses API:** مفعّل افتراضيًا، فأوقفه للخادم الذي يدعم Chat Completions فقط وإلا فشلت الطلبات.',
          '**حد الرموز:** لا يُكتشف للنماذج المخصصة، فاضبطه على نافذة السياق.',
          '**استدعاء الأدوات:** يتوقف دعمه على الخادم والنموذج، فاختبره.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'النموذج المحلي للدردشة لا يجعل كل الميزات محلية. فالتضمينات والبحث في الويب وخوادم MCP البعيدة وأدوات المزود خدمات منفصلة. وتنصح [صفحة معالجة البيانات](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) باستضافتها ذاتيًا أو إيقافها عند المتطلبات الصارمة.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يقول [دليل التشغيل السيادي](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) إن الإضافة لا تتصل إلا بالخدمات التي تضبطها، وليس فيها اتصالات مدمجة بخدمات خارجية أخرى.** هذا قول المطوّر، ولم نفحص حركة الشبكة.',
          'تحمل طلبات الدردشة معلومات مثل اسم الخادم واسم المستخدم، وفي القنوات اسمي القناة والفريق. وتُحفظ المحادثات في قاعدة بيانات Mattermost لديك. وبشكل منفصل تقول [سياسة الخصوصية](https://mattermost.com/privacy-policy/) إن Mattermost تجمع قياسات محدودة من المنتجات المستضافة ذاتيًا دون محتوى الرسائل.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن تناسب',
        items: [
          '**فرق تستضيف Mattermost ذاتيًا** وتريد مساعدًا على نموذجها.',
          '**جهات مرخَّصة** تحتاج وكلاء في القنوات وملخصات وأدوات مضبوطة.',
          '**مسؤولون** قادرون على تشغيل خادم نماذج ومراجعة من يستلم البيانات.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الإجابات وسرعتها.** لم نشغّل أي نموذج.',
          '**أسعار الخطط المدفوعة.** صفحة الأسعار التي قرأناها لا تذكرها.',
          '**سلوك الشبكة.** ما يقال عن الاتصالات الخارجية مصدره الوثائق.',
          '**لا تناسب:** من ليس لديه خادم Mattermost أو ينتظر ملخصات القنوات دون ترخيص مدفوع.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الرخصة / السعر',
          'التركيز',
        ],
        rows: [
          {
            'التطبيق': '[LangBot](/ar/power-local-llm/langbot-review)',
            'المنصات': 'Linux, Mac, Windows',
            'الرخصة / السعر': 'Apache-2.0 / freemium',
            'التركيز': 'روبوتات لتطبيقات دردشة قائمة',
          },
          {
            'التطبيق': '[Onyx](/ar/power-local-llm/onyx-review)',
            'المنصات': 'Web, Linux',
            'الرخصة / السعر': 'MIT + EE / freemium',
            'التركيز': 'بحث مؤسسي مع دردشة',
          },
          {
            'التطبيق': '[Open WebUI](/ar/local-llms/open-webui-review)',
            'المنصات': 'Web, Mac, Windows, Linux',
            'الرخصة / السعر': 'Open WebUI License',
            'التركيز': 'دردشة ويب لنماذجك',
          },
        ],
        note: 'تحقق من الرخصة والسعر الحاليين لكل مشروع، ولم يُختبر أي منها مقابل Mattermost Agents.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل تعمل في شبكة معزولة؟',
            a: 'تصف الوثائق إعدادًا مستضافًا ذاتيًا بالكامل، بنموذجك ورفع ملف الإضافة يدويًا.',
          },
          {
            q: 'هل يرى الوكلاء قنوات لا أراها؟',
            a: 'تعمل الأدوات عادة بصلاحيات السائل، وتغيّر ذلك حسابات الخدمة ووضع القنوات المقيّد، فراجع وثائق MCP.',
          },
          {
            q: 'هل يمكن ربط Claude Code؟',
            a: 'خادم MCP المدمج مخصص لمثل هذه العملاء، لكن الدليل يضع نقطة HTTP ضمن Enterprise.',
          },
          {
            q: 'ما قاعدة البيانات المطلوبة؟',
            a: 'قاعدة PostgreSQL الخاصة بـ Mattermost، ويحتاج البحث الدلالي أيضًا إلى امتداد pgvector.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'Mattermost Agents وسيلة تخضع للصيانة لإدخال نموذج مستضاف ذاتيًا إلى دردشة الفريق في الجهات التي تستخدم Mattermost أصلًا. ودون ترخيص مدفوع تبقى مساعدًا واحدًا، فقارن الجدول بخطتك قبل التعميم، وأبقِ الإملاء معطلًا إن وجب بقاء الصوت داخليًا، وقيّد من يعدّل الإعدادات.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README](https://github.com/mattermost/mattermost-plugin-agents#readme) و[الإصدار 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)، قُرئت في 25 ديسمبر 2026.',
          '[دليل المسؤول](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) و[دليل المزودين](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md) و[معالجة البيانات](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) و[التشغيل السيادي](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) و[الإملاء](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).',
          '[صفحة المنتج](https://mattermost.com/platform/sovereign-ai/) و[الأسعار](https://mattermost.com/pricing/) و[سياسة الخصوصية](https://mattermost.com/privacy-policy/) و[شروط الاستخدام](https://mattermost.com/terms-of-use/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[مراجعة LangBot](/ar/power-local-llm/langbot-review): روبوتات لتطبيقات الدردشة.',
          '[مراجعة Onyx](/ar/power-local-llm/onyx-review): بحث مؤسسي ودردشة.',
          '[مراجعة Open WebUI](/ar/local-llms/open-webui-review): دردشة ويب للنماذج المحلية.',
          '[دليل برامج LLM المحلية](/ar/directory): فهرس أدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Mattermost Agents: 유료 라이선스 없이 되는 기능',
    seoTitle: 'Mattermost Agents: 유료 라이선스 없이 되는 기능',
    intro: 'Mattermost Agents는 자체 호스팅한 [Mattermost](https://mattermost.com) 팀 채팅 서버에 AI 에이전트를 추가하는 플러그인이며, 직접 운영하는 모델도 사용할 수 있습니다. 이 리뷰는 GitHub 저장소와 문서, Mattermost의 제품·가격·약관·개인정보 페이지를 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 Mattermost Agents를 설치하거나 테스트하지 않았습니다.',
    metaDescription: '유료 라이선스가 없으면 Mattermost Agents 플러그인은 에이전트 1개만 허용하며 채널 멘션과 스레드 요약은 쓸 수 없습니다. 배포 전에 표를 확인하세요.',
    twitterDescription: 'Mattermost Agents 리뷰: 라이선스 없이 가능한 범위, 로컬 모델 연결 방법, 서버 밖으로 나가는 데이터.',
    audience: 'Mattermost를 운영하며 자체 모델로 AI 에이전트를 쓰려는 관리자 중 무료 범위를 알아야 하는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mattermost agents 리뷰',
    targetKeywords: [
      'mattermost agents 리뷰',
      'mattermost ai 플러그인',
      'mattermost copilot',
      'mattermost agents 라이선스',
      'mattermost ollama',
      'mattermost 로컬 llm',
      'mattermost agents 요구 사항',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**관리자 가이드에 따르면 유료 라이선스가 없는 Mattermost Agents는 다이렉트 메시지로 대화하는 에이전트 1개만 허용하며, 채널 멘션과 스레드·채널 요약은 쓸 수 없습니다.** **자체 호스팅 모델과 연결할 수 있으므로 라이선스 등급이 모델만큼 중요합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Mattermost Agents는 무료입니까?',
        answer: '라이선스 없이도 플러그인을 쓸 수 있지만 관리자 가이드는 많은 기능을 Professional, Enterprise, Enterprise Advanced에 배정합니다.',
        bullets: [
          '버전 12.0.0 이상의 Mattermost 서버가 필요합니다.',
          '모델은 직접 연결합니다. 클라우드 공급자 또는 OpenAI 호환 자체 서버입니다.',
          '확인한 가격 페이지는 유료 요금제를 영업 문의로 안내하며 가격을 표시하지 않습니다.',
          '클라우드 공급자를 쓰면 입력한 내용이 그 공급자에게 전달됩니다.',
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
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Mattermost Agents란?',
        anchor: 'what-is-mattermost-agents',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '라이선스 등급별 기능',
        anchor: 'license-levels',
      },
      {
        label: '로컬 모델 연결',
        anchor: 'local-model',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'data-flow',
      },
      {
        label: '추천 대상',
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
            text: 'Mattermost Agents는 직접 호스팅하는 팀 채팅에 AI 에이전트를 넣고 뒤에서 쓸 모델을 고르게 해 줍니다.',
          },
          {
            type: 'plain-terms',
            text: '관리자가 플러그인을 추가하고 모델을 연결해 봇을 만들면 동료가 사람에게 말하듯 사용합니다.',
          },
        ],
        items: [
          '라이선스: Apache-2.0이며 enterprise 디렉터리는 Mattermost Source Available License를 따릅니다.',
          '유지보수: 2.16.0 버전이 2026년 12월 17일에 출시되어 개발 중단 경고는 필요하지 않습니다.',
          '개발사: 미국의 Mattermost, Inc.입니다.',
          '개발사의 [제품 페이지](https://mattermost.com/platform/sovereign-ai/)는 데이터 통제를 강조하며, 이 리뷰는 라이선스 제한을 더합니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        content: [
          '**서버 버전, 라이선스 등급, 각 서비스의 데이터 전송처를 확인하십시오.**',
        ],
        items: [
          '놓치기 쉬운 점: [라이선스 등급](#license-levels)의 제한입니다.',
          '서버: 2.16.0은 Mattermost Server 12.0.0 이상을 요구하므로 11.x 서버는 먼저 업그레이드해야 합니다.',
          '받아쓰기는 실험 기능이며 Enterprise 라이선스가 필요합니다. [받아쓰기 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)에 따르면 채팅 모델이 로컬이어도 음성은 브라우저에서 OpenAI 또는 Azure OpenAI로 전송됩니다.',
          '주의: [관리자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)는 Agents 설정 읽기·쓰기 권한이 있는 사람이 비공개 메시지를 포함한 사용자 발언을 자신이 관리하는 서비스로 보낼 수 있다고 경고합니다.',
          '대안: Mattermost를 쓰지 않는다면 [Onyx](/ko/power-local-llm/onyx-review) 또는 [LangBot](/ko/power-local-llm/langbot-review)을 살펴보십시오.',
          '이 페이지가 더하는 것: 라이선스 제한, 로컬 모델 설정, 데이터 흐름을 한곳에 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-mattermost-agents',
        title: 'Mattermost Agents란?',
        content: [
          '**Mattermost Agents(플러그인 ID mattermost-ai)는 대규모 언어 모델을 쓰는 봇을 Mattermost 서버에 추가합니다.** [README](https://github.com/mattermost/mattermost-plugin-agents#readme)에 따르면 다이렉트 메시지, 채널, Agents 패널, 별도 작업 공간에서 에이전트와 대화할 수 있습니다.',
          '에이전트는 도구를 통해 동작하며, 내장 Mattermost MCP 서버에는 Claude Code 같은 외부 클라이언트도 연결할 수 있습니다. 사용 범위는 라이선스에 따라 다릅니다. mattermost.com/copilot 주소는 현재 회사의 Sovereign AI 페이지로 이동합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**개인 컴퓨터용 앱이 아니라 서버 플러그인입니다. 관리자 가이드에 따르면 Mattermost Server에 미리 설치되어 있을 수 있습니다.**',
        ],
        columns: [
          '항목',
          '주소',
        ],
        rows: [
          {
            '항목': '플러그인 파일',
            '주소': '[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)',
          },
          {
            '항목': '소스 코드',
            '주소': '[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)',
          },
          {
            '항목': '웹사이트',
            '주소': '[mattermost.com](https://mattermost.com/platform/sovereign-ai/)',
          },
          {
            '항목': '가격',
            '주소': '[mattermost.com/pricing](https://mattermost.com/pricing/)',
          },
          {
            '항목': '개인정보 방침',
            '주소': '[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)',
          },
        ],
        note: '최신 버전: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). 파일은 System Console에서 업로드합니다. Site URL 설정도 필요하며 데이터는 Mattermost의 PostgreSQL에 저장됩니다.',
      },
      license: {
        id: 'license-levels',
        title: '라이선스 등급별 기능',
        content: [
          '**[관리자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements)는 네 등급을 제시합니다. 라이선스가 없으면 도우미 1개만 씁니다.**',
        ],
        columns: [
          '기능',
          '라이선스 없음',
          'Professional',
          'Enterprise',
          'Ent. Advanced',
        ],
        rows: [
          {
            '기능': '에이전트 수',
            '라이선스 없음': '1',
            Professional: '3',
            Enterprise: '무제한',
            'Ent. Advanced': '무제한',
          },
          {
            '기능': '모델 서비스',
            '라이선스 없음': '1',
            Professional: '1',
            Enterprise: '여러 개',
            'Ent. Advanced': '여러 개',
          },
          {
            '기능': '채널 @멘션',
            '라이선스 없음': '불가',
            Professional: '가능',
            Enterprise: '가능',
            'Ent. Advanced': '가능',
          },
          {
            '기능': '스레드·채널 요약',
            '라이선스 없음': '불가',
            Professional: '가능',
            Enterprise: '가능',
            'Ent. Advanced': '가능',
          },
          {
            '기능': '내장 Mattermost 도구',
            '라이선스 없음': '읽기 전용',
            Professional: '읽기 전용',
            Enterprise: '읽기·쓰기',
            'Ent. Advanced': '읽기·쓰기',
          },
          {
            '기능': '원격 MCP 서버',
            '라이선스 없음': '불가',
            Professional: '불가',
            Enterprise: '가능',
            'Ent. Advanced': '가능',
          },
          {
            '기능': '의미 검색',
            '라이선스 없음': '불가',
            Professional: '불가',
            Enterprise: '가능',
            'Ent. Advanced': '가능',
          },
        ],
        note: '가이드에 따르면 Entry 라이선스는 Enterprise처럼 동작합니다. 모델 대체 체인과 채널 자동 응답은 Enterprise Advanced가 필요합니다.',
      },
      local: {
        id: 'local-model',
        title: '로컬 모델 연결',
        content: [
          '**[공급자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)에 따르면 Ollama, vLLM 등 OpenAI 호환 서버는 "OpenAI Compatible" 서비스로 추가합니다.**',
        ],
        items: [
          '**API URL:** 포트를 포함해 필수이며, Ollama는 /v1을 붙이고 API 키는 비웁니다.',
          '**컨테이너:** localhost는 내 컴퓨터가 아니라 Mattermost 서버의 컨테이너나 호스트를 뜻합니다.',
          '**Responses API:** 기본으로 켜져 있으며, Chat Completions만 지원하는 서버는 끄지 않으면 요청이 실패합니다.',
          '**토큰 한도:** 자체 모델은 자동 감지되지 않으므로 컨텍스트 길이에 맞춰 설정합니다.',
          '**도구 호출:** 지원 여부는 서버와 모델에 따라 다르므로 시험해 보십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '채팅 모델이 로컬이어도 모든 기능이 로컬인 것은 아닙니다. 임베딩, 웹 검색, 원격 MCP 서버, 공급자 측 도구는 별도 서비스입니다. [데이터 처리 페이지](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)는 요건이 엄격하면 각각 자체 호스팅하거나 끄라고 권합니다.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[자체 운영 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)는 플러그인이 설정한 서비스에만 연결하며 다른 외부 서비스에 대한 내장 호출이 없다고 말합니다.** 이는 개발사의 설명이며 네트워크 트래픽은 확인하지 않았습니다.',
          '채팅 요청에는 서버 이름, 사용자 이름, 채널에서는 채널·팀 이름 등이 포함됩니다. 대화는 Mattermost 데이터베이스에 저장됩니다. 이와 별도로 [개인정보 처리방침](https://mattermost.com/privacy-policy/)은 자체 호스팅 제품에서 메시지 내용 없이 제한된 텔레메트리를 수집한다고 밝힙니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**자체 호스팅 Mattermost를 쓰는 팀:** 자체 모델로 도우미를 원하는 경우.',
          '**라이선스를 보유한 조직:** 채널 에이전트, 요약, 통제된 도구 접근이 필요한 경우.',
          '**관리자:** 모델 서버를 운영하고 데이터 수신처를 점검할 수 있는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**답변 품질과 속도.** 어떤 모델도 실행하지 않았습니다.',
          '**유료 요금제 가격.** 확인한 가격 페이지에는 표시되지 않았습니다.',
          '**네트워크 동작.** 외부 호출에 관한 내용은 문서에 근거합니다.',
          '**적합하지 않음:** Mattermost 서버가 없거나 유료 라이선스 없이 채널 요약을 기대하는 경우.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스 / 가격',
          '초점',
        ],
        rows: [
          {
            '앱': '[LangBot](/ko/power-local-llm/langbot-review)',
            '플랫폼': 'Linux, Mac, Windows',
            '라이선스 / 가격': 'Apache-2.0 / freemium',
            '초점': '기존 채팅 앱용 봇',
          },
          {
            '앱': '[Onyx](/ko/power-local-llm/onyx-review)',
            '플랫폼': 'Web, Linux',
            '라이선스 / 가격': 'MIT + EE / freemium',
            '초점': '채팅이 있는 사내 검색',
          },
          {
            '앱': '[Open WebUI](/ko/local-llms/open-webui-review)',
            '플랫폼': 'Web, Mac, Windows, Linux',
            '라이선스 / 가격': 'Open WebUI License',
            '초점': '자체 모델용 웹 채팅',
          },
        ],
        note: '각 프로젝트의 최신 라이선스와 가격을 확인하십시오. 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '폐쇄망에서 사용할 수 있습니까?',
            a: '문서는 자체 모델을 쓰고 플러그인 파일을 직접 올리는 완전 자체 호스팅 구성을 설명합니다.',
          },
          {
            q: '에이전트가 제가 볼 수 없는 채널을 봅니까?',
            a: '도구는 일반적으로 요청자의 권한으로 실행됩니다. 서비스 계정과 제한 채널 모드는 이를 바꾸므로 MCP 문서를 확인하십시오.',
          },
          {
            q: 'Claude Code를 연결할 수 있습니까?',
            a: '내장 MCP 서버가 그런 용도이지만 가이드는 HTTP 엔드포인트를 Enterprise로 분류합니다.',
          },
          {
            q: '어떤 데이터베이스가 필요합니까?',
            a: 'Mattermost의 PostgreSQL이며 의미 검색에는 pgvector 확장도 필요합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          'Mattermost Agents는 이미 Mattermost를 쓰는 조직이 자체 호스팅 모델을 팀 채팅에 도입할 수 있는, 유지보수되는 방법입니다. 유료 라이선스가 없으면 도우미 1개에 머무릅니다. 배포 전에 표와 요금제를 대조하고, 음성이 외부로 나가면 안 되면 받아쓰기를 끄고, 설정 편집 권한을 제한하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README](https://github.com/mattermost/mattermost-plugin-agents#readme), [2.16.0 릴리스](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), 2026년 12월 25일 확인.',
          '[관리자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [공급자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [데이터 처리](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [자체 운영](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md), [받아쓰기](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).',
          '[제품 페이지](https://mattermost.com/platform/sovereign-ai/), [가격](https://mattermost.com/pricing/), [개인정보 처리방침](https://mattermost.com/privacy-policy/), [이용 약관](https://mattermost.com/terms-of-use/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LangBot 리뷰](/ko/power-local-llm/langbot-review): 채팅 앱용 봇.',
          '[Onyx 리뷰](/ko/power-local-llm/onyx-review): 사내 검색과 채팅.',
          '[Open WebUI 리뷰](/ko/local-llms/open-webui-review): 로컬 모델용 웹 채팅.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
