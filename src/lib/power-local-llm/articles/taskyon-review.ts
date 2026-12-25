// Taskyon Review: local-first AI task workspace (Xyntopia)
// Slug: taskyon-review
// Companion to: librechat-review, open-webui-review, agent-zero-review
// Sources (all read 2026-12-25, no hands-on testing): taskyon.space, xyntopia.com, the GitHub repo Xyntopia/taskyon at tag v0.6.1
// (README, user docs, taskyon_settings.json, docker-compose.yml, LICENSE). The default-provider fact is read from the settings file, not observed
// in a running app. Fact file: docs/name-search-facts/taskyon.md. No founder badge.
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
    originalSource: 'https://taskyon.space',
    nugget: {
      angle: 'the default AI provider is hosted',
      fact: 'The settings file in version 0.6.1 preselects the Taskyon-hosted provider at share.taskyon.space, with a limited free key shipped in the app; a local model server has to be chosen by the user.',
      sourceUrl: 'https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json',
      readDate: '2026-12-25',
    },
    theme: 'Local AI Agents & Tool Use',
    title: 'Taskyon Review: Default AI Provider Is Hosted, Not Local',
    seoTitle: 'Taskyon Review: Default AI Provider Is Hosted, Not Local',
    intro: '[Taskyon](https://taskyon.space) is an open-source web app from Xyntopia that keeps AI chats and tool runs as a tree of tasks. This review is based on the project site, the repository and its documentation at version 0.6.1 (24 October 2026), read on 25 December 2026; PromptQuorum has not installed or tested Taskyon.',
    metaDescription: 'Taskyon calls itself local-first, yet version 0.6.1 preselects its own hosted AI service. How to switch to a local model and what is stored where.',
    twitterDescription: 'Taskyon review: version 0.6.1 preselects a hosted AI provider. A local model server has to be chosen in the settings.',
    audience: 'People who want an inspectable AI workspace with local storage and need to know where their prompts go before they type anything private.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Taskyon review',
    targetKeywords: [
      'taskyon review',
      'taskyon space',
      'taskyon local llm',
      'taskyon ollama',
      'taskyon ai agent',
      'local-first ai workspace',
      'task tree ai chat',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Taskyon is a local-first workspace for research, design and tool use that records each step as a task in a tree, aimed at technical users.** **Out of the box, version 0.6.1 preselects the project\'s own hosted AI provider, not a model on your computer.**',
    quickAnswerTop: {
      en: {
        question: 'Does Taskyon run a local AI model by default?',
        answer: 'No. The settings file preselects the Taskyon-hosted provider, so, going by that file, prompts go to share.taskyon.space until you pick another one. A local OpenAI-compatible server is a choice in the settings.',
        bullets: [
          'Task records and files are stored locally, in the browser by default.',
          'Ollama, LM Studio, LocalAI and vLLM are named as local endpoint options.',
          'The code is published under the MIT licence.',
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
        label: 'Before You Install Taskyon',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Taskyon?',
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
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Features Stated by the Project',
        anchor: 'key-features',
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
            text: 'Taskyon is an AI workspace that stores questions, tool calls and answers as a tree you can inspect and reuse.',
          },
          {
            type: 'plain-terms',
            text: 'You use it in a browser or run it yourself, choose which AI service answers, and can branch a task instead of scrolling one long chat.',
          },
        ],
        items: [
          'Maintenance: version 0.6.1 is dated 24 October 2026 and the latest commit 25 October 2026, both within three months.',
          'Licence: MIT, copyright Xyntopia LLC.',
          'Ways to run it: the hosted web app, a local development server, or Docker Compose built from the repository.',
          'Cost: free code with a limited shipped key; the documentation also mentions a commercial app with a credit balance.',
          'Status: peer-to-peer chat, workflow replay and generated tools are labelled experimental.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the repository and documentation, read on 25 December 2026. PromptQuorum has not installed or run Taskyon, so answer quality, speed and reliability are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Taskyon',
        content: '**Local storage and a local model are two separate things in Taskyon; check both before entering private material.**',
        items: [
          'Not stated in the README: the [settings file](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) preselects the hosted Taskyon provider, and the [provider guide](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md) describes a shipped limited free key for it.',
          'Local model: the preset local profile points to port 8080, so an Ollama or LM Studio user has to change the address. In a browser the model server may also need to allow Taskyon\'s origin (CORS), per the [provider guide](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md).',
          'Be careful: according to the [storage notes](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), ordinary task records and files are kept unencrypted, while provider keys and tool secrets are encrypted. The project states it has had no formal security audit.',
          'Hosted browser: third-party providers go through a Taskyon-provided tunnel on the automatic network setting; local endpoints connect directly.',
          'Alternatives: [LibreChat](/power-local-llm/librechat-review) or [Open WebUI](/local-llms/open-webui-review) for a self-hosted chat interface, [Agent Zero](/power-local-llm/agent-zero-review) for an agent that works on tasks by itself.',
          'What this page adds: the default provider, the local setup catch and the storage facts in one place.',
        ],
        note: 'Read on 25 December 2026 from version 0.6.1. A saved profile or a later release may differ from the preset.',
      },
      overview: {
        id: 'what-is',
        title: 'What Is Taskyon?',
        content: [
          '**Taskyon is design automation software built around a task tree: a record of questions, evidence, decisions, tools and outputs that can be inspected and reused.** Xyntopia, the company behind it, says it is not meant to be another generic chat app.',
          'The stated goal is to solve a technical problem once through chat and tools, then replay or adapt the steps. Full workflow replay is still listed as a medium-term aim.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You can open the hosted app in a browser or run the code yourself; no desktop download was published on 25 December 2026.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website (web app)',
            'How to get it': '[taskyon.space](https://taskyon.space)',
          },
          {
            Option: 'From source',
            'How to get it': '[Getting started](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md): yarn install, then yarn dev',
          },
          {
            Option: 'Docker',
            'How to get it': 'docker-compose.yml in the repository',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/Xyntopia/taskyon)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No separate page found on the website',
          },
        ],
        note: 'Version reviewed: 0.6.1, prepared on 24 October 2026; the latest commit seen is dated 25 October 2026. The repository includes a desktop (Tauri) build setup, but no built installer.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The hosted app needs a browser; running it yourself needs a developer toolchain.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Hosted',
            'What the sources say': 'A web browser',
          },
          {
            Item: 'From source',
            'What the sources say': 'Node.js 20 or newer and Yarn 4',
          },
          {
            Item: 'Local model',
            'What the sources say': 'Separate OpenAI-compatible server',
          },
          {
            Item: 'Model features',
            'What the sources say': 'Tool calling depends on the model',
          },
          {
            Item: 'RAM and GPU',
            'What the sources say': 'No minimum published',
          },
        ],
        note: 'A local model server is installed separately; Taskyon does not run the model itself in the setups described here.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Task records, settings and attached files stay in local storage unless you send them somewhere.** A model call, a browser tool or an MCP server receives whatever is passed to it.',
          'The [limits page](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) says that fully local operation needs both a local model endpoint and local tools. Clearing browser data can erase your work, so export what matters.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These statements come from the project documentation and settings. PromptQuorum has not inspected the network traffic of the app.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Stated by the Project',
        content: [
          '**All items below are stated by the project and were not tested.**',
        ],
        items: [
          '**Task trees.** Conversations branch instead of running as one transcript.',
          '**Tools.** Typed tools record arguments, results and errors.',
          '**Sandboxed code.** JavaScript and Python tools run in isolated environments.',
          '**MCP import.** Tools from an MCP server can be saved as Taskyon tools.',
          '**Embedding.** The interface can be placed inside another web page.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Engineers and researchers** who want to see and reuse the steps behind an answer.',
          '**Developers** who want to write their own tools and connect a local server.',
          '**Embedders** who want an assistant inside their own web page.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Out-of-the-box privacy.** Choose a local provider first if prompts must not leave your computer.',
          '**Interface language.** The repository ships interface text in English only.',
          '**Hosted service terms.** We found no privacy policy or terms for the hosted provider.',
          '**Stability.** Several parts are labelled experimental and we ran none of them.',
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
            App: '[LibreChat](/power-local-llm/librechat-review)',
            Platforms: 'Web, self-hosted',
            'Price / license': 'Free / MIT',
            'Key difference': 'Multi-provider chat for several users',
          },
          {
            App: '[Open WebUI](/local-llms/open-webui-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / own licence',
            'Key difference': 'Chat interface often paired with Ollama',
          },
          {
            App: '[Agent Zero](/power-local-llm/agent-zero-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Autonomous agent framework',
          },
        ],
        note: 'Check each project\'s current licence and terms; none was tested against Taskyon.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Taskyon work without sending prompts to a hosted service?',
            a: 'The documentation says yes, with a local OpenAI-compatible endpoint. Tools that call remote services still send their requests out.',
          },
          {
            q: 'Do I need an account to try it?',
            a: 'The documentation describes a limited free key shipped with the app, alongside signed-in use in a commercial version. We did not try either.',
          },
          {
            q: 'Does Taskyon support MCP?',
            a: 'The documentation describes importing tools from an MCP tools list and a bridge that exposes Taskyon tools to other clients.',
          },
          {
            q: 'Is there a command line version?',
            a: 'The documentation describes tycli, which runs workflows in a terminal and can use host files and commands when those tools are registered.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Taskyon is an unusual, inspectable take on AI chat for technical work, with MIT-licensed code and local storage. The point to remember is that local-first describes where the work is kept, not which model answers: switch the provider before typing anything confidential. It suits developers and engineers who are willing to configure it; anyone who wants a ready local chat app will find the alternatives above simpler.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[taskyon.space](https://taskyon.space) and [xyntopia.com](https://xyntopia.com), read 25 December 2026.',
          '[Xyntopia/taskyon](https://github.com/Xyntopia/taskyon), README, licence and compose file.',
          '[Provider guide](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md), [storage notes](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), [limits](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) and [getting started](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md) at version 0.6.1.',
          '[taskyon_settings.json](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) at version 0.6.1.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LibreChat Review](/power-local-llm/librechat-review): self-hosted multi-provider chat.',
          '[Open WebUI Review](/local-llms/open-webui-review): browser interface for local models.',
          '[Agent Zero Review](/power-local-llm/agent-zero-review): an open-source agent framework.',
          '[Local AI Software Directory](/directory): all listed tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Taskyon Review: Default AI Provider Is Hosted, Not Local',
      description: 'Taskyon calls itself local-first, yet version 0.6.1 preselects its own hosted AI service. How to switch to a local model and what is stored where.',
      url: 'https://www.promptquorum.com/power-local-llm/taskyon-review',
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
        audienceType: 'People evaluating a local-first AI workspace for research and tool use',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Taskyon',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
        {
          '@type': 'Thing',
          name: 'AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Local-first software',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/taskyon-review',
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
          name: 'Taskyon Review',
          item: 'https://www.promptquorum.com/power-local-llm/taskyon-review',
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
    title: 'Taskyon-Rezension: Voreingestellt ist eine Cloud-KI',
    seoTitle: 'Taskyon-Rezension: Voreingestellt ist eine Cloud-KI',
    intro: '[Taskyon](https://taskyon.space) ist eine quelloffene Web-App von Xyntopia, die KI-Chats und Werkzeugläufe als Baum aus Aufgaben festhält. Diese Rezension stützt sich auf Projektseite, Repository und Dokumentation zur Version 0.6.1 (24. Oktober 2026), gelesen am 25. Dezember 2026; PromptQuorum hat Taskyon weder installiert noch getestet.',
    metaDescription: 'Taskyon nennt sich local-first, doch Version 0.6.1 wählt den eigenen gehosteten KI-Dienst vor. So wechseln Sie zum lokalen Modell, und was wo liegt.',
    twitterDescription: 'Taskyon: Version 0.6.1 wählt einen gehosteten KI-Anbieter vor. Einen lokalen Modellserver müssen Sie selbst einstellen.',
    audience: 'Für alle, die einen nachvollziehbaren KI-Arbeitsplatz mit lokaler Speicherung wollen und vor vertraulichen Eingaben wissen müssen, wohin ihre Prompts gehen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Taskyon Rezension',
    targetKeywords: [
      'taskyon rezension',
      'taskyon lokales modell',
      'taskyon ollama',
      'taskyon ki agent',
      'lokale ki arbeitsumgebung',
      'taskyon docker',
      'ki aufgabenbaum',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Taskyon ist ein Local-first-Arbeitsplatz für Recherche, Entwurf und Werkzeuge, der jeden Schritt als Aufgabe in einem Baum festhält und sich an technische Nutzer richtet.** **Ab Werk ist in Version 0.6.1 der gehostete Anbieter des Projekts ausgewählt, nicht ein Modell auf Ihrem Rechner.**',
    quickAnswerTop: {
      de: {
        question: 'Nutzt Taskyon standardmäßig ein lokales KI-Modell?',
        answer: 'Nein. Die Einstellungsdatei wählt den gehosteten Taskyon-Anbieter vor; laut dieser Datei gehen Prompts an share.taskyon.space, bis Sie einen anderen wählen. Ein lokaler OpenAI-kompatibler Server lässt sich einstellen.',
        bullets: [
          'Aufgaben und Dateien werden lokal gespeichert, standardmäßig im Browser.',
          'Ollama, LM Studio, LocalAI und vLLM werden als lokale Endpunkte genannt.',
          'Der Code steht unter MIT-Lizenz.',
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
        label: 'Vor der Nutzung von Taskyon',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Taskyon?',
        anchor: 'what-is',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Funktionen laut Projekt',
        anchor: 'key-features',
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
            text: 'Taskyon ist ein KI-Arbeitsplatz, der Fragen, Werkzeugaufrufe und Antworten als prüfbaren, wiederverwendbaren Baum speichert.',
          },
          {
            type: 'plain-terms',
            text: 'Sie nutzen ihn im Browser oder betreiben ihn selbst, wählen den antwortenden KI-Dienst und verzweigen Aufgaben, statt durch einen langen Chat zu scrollen.',
          },
        ],
        items: [
          'Pflege: Version 0.6.1 datiert vom 24. Oktober 2026, der letzte Commit vom 25. Oktober 2026, beides innerhalb von drei Monaten.',
          'Lizenz: MIT, Copyright Xyntopia LLC.',
          'Betrieb: gehostete Web-App, lokaler Entwicklungsserver oder Docker Compose aus dem Repository.',
          'Kosten: freier Code mit begrenztem mitgeliefertem Schlüssel; die Dokumentation erwähnt auch eine kommerzielle App mit Guthaben.',
          'Stand: Peer-to-Peer-Chat, Ablaufwiederholung und erzeugte Werkzeuge gelten als experimentell.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension beruht auf Repository und Dokumentation, gelesen am 25. Dezember 2026. PromptQuorum hat Taskyon nicht installiert oder ausgeführt; Antwortqualität, Tempo und Stabilität sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Nutzung von Taskyon',
        content: '**Lokale Speicherung und ein lokales Modell sind bei Taskyon zwei getrennte Dinge. Prüfen Sie beides vor vertraulichen Eingaben.**',
        items: [
          'Nicht in der README genannt: Die [Einstellungsdatei](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) wählt den gehosteten Taskyon-Anbieter vor, und die [Anbieter-Anleitung](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md) beschreibt dafür einen mitgelieferten, begrenzten Gratisschlüssel.',
          'Lokales Modell: Das voreingestellte lokale Profil zeigt auf Port 8080; wer Ollama oder LM Studio nutzt, muss die Adresse ändern. Im Browser muss der Modellserver laut [Anleitung](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md) eventuell die Herkunft von Taskyon zulassen (CORS).',
          'Vorsicht: Laut den [Speicherhinweisen](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md) liegen gewöhnliche Aufgaben und Dateien unverschlüsselt vor, Anbieterschlüssel und Werkzeug-Geheimnisse dagegen verschlüsselt. Nach eigener Angabe gab es kein formelles Sicherheitsaudit.',
          'Gehostet im Browser: Bei automatischer Netzeinstellung laufen Drittanbieter über einen von Taskyon bereitgestellten Tunnel; lokale Endpunkte werden direkt verbunden.',
          'Alternativen: [LibreChat](/de/power-local-llm/librechat-review) oder [Open WebUI](/de/local-llms/open-webui-review) als selbst gehostete Chat-Oberfläche, [Agent Zero](/de/power-local-llm/agent-zero-review) als eigenständig arbeitender Agent.',
          'Was diese Seite ergänzt: Voreinstellung, Haken beim lokalen Betrieb und Speicherfakten an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026 aus Version 0.6.1. Ein gespeichertes Profil oder eine spätere Version kann abweichen.',
      },
      overview: {
        id: 'what-is',
        title: 'Was ist Taskyon?',
        content: [
          '**Taskyon ist eine Software zur Entwurfsautomatisierung rund um einen Aufgabenbaum: ein Protokoll aus Fragen, Belegen, Entscheidungen, Werkzeugen und Ergebnissen, das sich prüfen und wiederverwenden lässt.** Laut Xyntopia soll es keine weitere allgemeine Chat-App sein.',
          'Ziel ist, ein technisches Problem einmal mit Chat und Werkzeugen zu lösen und die Schritte dann erneut auszuführen oder anzupassen. Die vollständige Wiederholung ist noch als mittelfristiges Ziel aufgeführt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Sie öffnen die gehostete App im Browser oder betreiben den Code selbst; ein Desktop-Download war am 25. Dezember 2026 nicht veröffentlicht.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'Website (Web-App)',
            'So erhalten Sie es': '[taskyon.space](https://taskyon.space)',
          },
          {
            Weg: 'Aus dem Quellcode',
            'So erhalten Sie es': '[Einstieg](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md): yarn install, dann yarn dev',
          },
          {
            Weg: 'Docker',
            'So erhalten Sie es': 'docker-compose.yml im Repository',
          },
          {
            Weg: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/Xyntopia/taskyon)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So erhalten Sie es': 'Keine eigene Seite auf der Website gefunden',
          },
        ],
        note: 'Geprüfte Version: 0.6.1, erstellt am 24. Oktober 2026; der jüngste gesehene Commit ist vom 25. Oktober 2026. Das Repository enthält eine Desktop-Build-Konfiguration (Tauri), aber keinen fertigen Installer.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Die gehostete App braucht nur einen Browser, der Eigenbetrieb eine Entwicklerumgebung.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'Gehostet',
            'Angaben der Quellen': 'Ein Webbrowser',
          },
          {
            Punkt: 'Quellcode',
            'Angaben der Quellen': 'Node.js 20 oder neuer und Yarn 4',
          },
          {
            Punkt: 'Lokales Modell',
            'Angaben der Quellen': 'Eigener OpenAI-kompatibler Server',
          },
          {
            Punkt: 'Modellfunktionen',
            'Angaben der Quellen': 'Werkzeugaufrufe hängen vom Modell ab',
          },
          {
            Punkt: 'RAM und GPU',
            'Angaben der Quellen': 'Kein Minimum veröffentlicht',
          },
        ],
        note: 'Ein lokaler Modellserver wird separat installiert; in den beschriebenen Aufbauten führt Taskyon das Modell nicht selbst aus.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Aufgaben, Einstellungen und Anhänge bleiben lokal gespeichert, solange Sie sie nicht weitergeben.** Ein Modellaufruf, ein Browser-Werkzeug oder ein MCP-Server erhält, was ihm übergeben wird.',
          'Laut der [Grenzen-Seite](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) braucht rein lokaler Betrieb einen lokalen Modellendpunkt und lokale Werkzeuge. Das Löschen von Browserdaten kann Ihre Arbeit entfernen; exportieren Sie Wichtiges.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Aussagen stammen aus Dokumentation und Einstellungen des Projekts. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projekt',
        content: [
          '**Alle folgenden Punkte sind Angaben des Projekts und wurden nicht getestet.**',
        ],
        items: [
          '**Aufgabenbäume.** Gespräche verzweigen sich statt in einem Verlauf zu laufen.',
          '**Werkzeuge.** Typisierte Werkzeuge protokollieren Argumente, Ergebnisse und Fehler.',
          '**Sandbox.** JavaScript- und Python-Werkzeuge laufen isoliert.',
          '**MCP-Import.** Werkzeuge eines MCP-Servers lassen sich als Taskyon-Werkzeuge speichern.',
          '**Einbettung.** Die Oberfläche lässt sich in andere Webseiten einbauen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Ingenieure und Forschende**, die die Schritte hinter einer Antwort sehen und wiederverwenden möchten.',
          '**Entwickler**, die eigene Werkzeuge schreiben und einen lokalen Server anbinden.',
          '**Integratoren**, die einen Assistenten in die eigene Webseite setzen wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Datenschutz ab Werk.** Wählen Sie zuerst einen lokalen Anbieter, wenn Prompts den Rechner nicht verlassen dürfen.',
          '**Sprache der Oberfläche.** Das Repository liefert Oberflächentexte nur auf Englisch.',
          '**Bedingungen des Dienstes.** Für den gehosteten Anbieter fanden wir weder Datenschutzerklärung noch Nutzungsbedingungen.',
          '**Stabilität.** Mehrere Teile gelten als experimentell, und wir haben keinen ausgeführt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[LibreChat](/de/power-local-llm/librechat-review)',
            Plattformen: 'Web, selbst gehostet',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Chat für mehrere Nutzer und Anbieter',
          },
          {
            App: '[Open WebUI](/de/local-llms/open-webui-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Gratis / eigene Lizenz',
            'Wichtigster Unterschied': 'Chat-Oberfläche, oft mit Ollama genutzt',
          },
          {
            App: '[Agent Zero](/de/power-local-llm/agent-zero-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Framework für autonome Agenten',
          },
        ],
        note: 'Prüfen Sie Lizenz und Bedingungen jedes Projekts aktuell; keines wurde gegen Taskyon getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann Taskyon arbeiten, ohne Prompts an einen gehosteten Dienst zu senden?',
            a: 'Laut Dokumentation ja, mit einem lokalen OpenAI-kompatiblen Endpunkt. Werkzeuge mit entfernten Diensten senden ihre Anfragen weiterhin nach außen.',
          },
          {
            q: 'Brauche ich ein Konto zum Ausprobieren?',
            a: 'Die Dokumentation beschreibt einen mitgelieferten, begrenzten Gratisschlüssel und daneben die angemeldete Nutzung einer kommerziellen Version. Wir haben beides nicht ausprobiert.',
          },
          {
            q: 'Unterstützt Taskyon MCP?',
            a: 'Die Dokumentation beschreibt den Import von Werkzeugen aus einer MCP-Werkzeugliste und eine Brücke, die Taskyon-Werkzeuge anderen Clients anbietet.',
          },
          {
            q: 'Gibt es eine Kommandozeilenversion?',
            a: 'Die Dokumentation beschreibt tycli, das Abläufe im Terminal ausführt und bei registrierten Werkzeugen Dateien und Befehle des Rechners nutzen kann.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Taskyon ist ein ungewöhnlicher, nachvollziehbarer Ansatz für KI-Chats in technischer Arbeit, mit MIT-lizenziertem Code und lokaler Speicherung. Merken sollten Sie sich: Local-first beschreibt, wo die Arbeit liegt, nicht welches Modell antwortet. Wechseln Sie den Anbieter vor vertraulichen Eingaben. Geeignet für Entwickler und Ingenieure, die gern konfigurieren; wer eine fertige lokale Chat-App sucht, ist mit den Alternativen oben einfacher bedient.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[taskyon.space](https://taskyon.space) und [xyntopia.com](https://xyntopia.com), gelesen am 25. Dezember 2026.',
          '[Xyntopia/taskyon](https://github.com/Xyntopia/taskyon), README, Lizenz und Compose-Datei.',
          '[Anbieter-Anleitung](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md), [Speicherhinweise](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), [Grenzen](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) und [Einstieg](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md) zur Version 0.6.1.',
          '[taskyon_settings.json](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) in Version 0.6.1.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LibreChat-Rezension](/de/power-local-llm/librechat-review): selbst gehosteter Chat mit mehreren Anbietern.',
          '[Open-WebUI-Rezension](/de/local-llms/open-webui-review): Browser-Oberfläche für lokale Modelle.',
          '[Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review): quelloffenes Agenten-Framework.',
          '[Verzeichnis lokaler KI-Software](/de/directory): alle gelisteten Werkzeuge.',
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
    title: 'Avis Taskyon : l’IA par défaut est hébergée, pas locale',
    seoTitle: 'Avis Taskyon : l’IA par défaut est hébergée, pas locale',
    intro: '[Taskyon](https://taskyon.space) est une application web libre de Xyntopia qui conserve les échanges avec l’IA et les exécutions d’outils sous forme d’arbre de tâches. Cet avis s’appuie sur le site, le dépôt et la documentation de la version 0.6.1 (24 octobre 2026), consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Taskyon.',
    metaDescription: 'Taskyon se dit local-first, mais la version 0.6.1 présélectionne son propre service d’IA hébergé. Comment passer en local et ce qui est stocké où.',
    twitterDescription: 'Taskyon 0.6.1 présélectionne un fournisseur d’IA hébergé. Le serveur de modèles local doit être choisi dans les réglages.',
    audience: 'Pour les personnes qui veulent un espace de travail IA traçable avec stockage local et savoir où partent leurs requêtes avant de saisir des données privées.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Taskyon',
    targetKeywords: [
      'avis taskyon',
      'taskyon modèle local',
      'taskyon ollama',
      'agent ia taskyon',
      'espace de travail ia locale',
      'taskyon docker',
      'arbre de tâches ia',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Taskyon est un espace de travail local-first pour la recherche, la conception et les outils, qui enregistre chaque étape comme tâche dans un arbre et vise un public technique.** **Par défaut, la version 0.6.1 présélectionne le fournisseur hébergé du projet, et non un modèle sur votre ordinateur.**',
    quickAnswerTop: {
      fr: {
        question: 'Taskyon utilise-t-il un modèle d’IA local par défaut ?',
        answer: 'Non. Le fichier de réglages présélectionne le fournisseur hébergé de Taskyon : d’après ce fichier, vos requêtes partent vers share.taskyon.space tant que vous n’en choisissez pas un autre. Un serveur local compatible OpenAI est possible.',
        bullets: [
          'Les tâches et fichiers sont stockés en local, dans le navigateur par défaut.',
          'Ollama, LM Studio, LocalAI et vLLM sont cités comme points d’accès locaux.',
          'Le code est publié sous licence MIT.',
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
        label: 'Avant d’utiliser Taskyon',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Taskyon ?',
        anchor: 'what-is',
      },
      {
        label: 'Obtenir Taskyon',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Fonctions annoncées',
        anchor: 'key-features',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas vérifié',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternatives et concurrents',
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
            text: 'Taskyon est un espace de travail IA qui conserve questions, appels d’outils et réponses dans un arbre consultable et réutilisable.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’utilisez dans un navigateur ou l’hébergez, choisissez le service d’IA qui répond et créez des branches au lieu de faire défiler une longue discussion.',
          },
        ],
        items: [
          'Maintenance : la version 0.6.1 date du 24 octobre 2026 et le dernier commit du 25 octobre 2026, soit moins de trois mois.',
          'Licence : MIT, copyright Xyntopia LLC.',
          'Usage : application web hébergée, serveur de développement local ou Docker Compose depuis le dépôt.',
          'Coût : code libre avec une clé gratuite limitée intégrée ; la documentation évoque aussi une application commerciale à crédits.',
          'État : la discussion pair à pair, la relecture de flux et les outils générés sont dits expérimentaux.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur le dépôt et la documentation, consultés le 25 décembre 2026. PromptQuorum n’a pas installé ni exécuté Taskyon : qualité des réponses, vitesse et stabilité ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’utiliser Taskyon',
        content: '**Stockage local et modèle local sont deux choses distinctes dans Taskyon ; vérifiez les deux avant de saisir des données privées.**',
        items: [
          'Absent du README : le [fichier de réglages](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) présélectionne le fournisseur hébergé Taskyon, et le [guide des fournisseurs](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md) décrit une clé gratuite limitée intégrée pour lui.',
          'Modèle local : le profil local prévu pointe vers le port 8080 ; avec Ollama ou LM Studio il faut changer l’adresse. Dans un navigateur, le serveur peut aussi devoir autoriser l’origine de Taskyon (CORS), selon le [guide](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md).',
          'Prudence : d’après les [notes de stockage](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), tâches et fichiers ordinaires ne sont pas chiffrés, tandis que les clés et secrets d’outils le sont. Le projet indique n’avoir pas fait d’audit de sécurité formel.',
          'Version hébergée : avec le réglage réseau automatique, les fournisseurs tiers passent par un tunnel fourni par Taskyon ; les points d’accès locaux se connectent directement.',
          'Alternatives : [LibreChat](/fr/power-local-llm/librechat-review) ou [Open WebUI](/fr/local-llms/open-webui-review) pour une interface de discussion auto-hébergée, [Agent Zero](/fr/power-local-llm/agent-zero-review) pour un agent autonome.',
          'Ce que cette page ajoute : le fournisseur par défaut, le piège de la configuration locale et le stockage réunis.',
        ],
        note: 'Lu le 25 décembre 2026 dans la version 0.6.1. Un profil enregistré ou une version ultérieure peut différer.',
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que Taskyon ?',
        content: [
          '**Taskyon est un logiciel d’automatisation de la conception bâti autour d’un arbre de tâches : questions, preuves, décisions, outils et résultats, consultables et réutilisables.** Selon Xyntopia, ce n’est pas une application de discussion générique de plus.',
          'L’objectif annoncé est de résoudre un problème technique une fois avec la discussion et les outils, puis de rejouer ou d’adapter les étapes. La relecture complète reste un objectif à moyen terme.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Taskyon',
        content: [
          '**Vous pouvez ouvrir l’application hébergée ou exécuter le code vous-même ; aucun téléchargement de bureau n’était publié au 25 décembre 2026.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web (application)',
            'Comment l’obtenir': '[taskyon.space](https://taskyon.space)',
          },
          {
            Option: 'Depuis le code',
            'Comment l’obtenir': '[Démarrage](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md) : yarn install puis yarn dev',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': 'docker-compose.yml dans le dépôt',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/Xyntopia/taskyon)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune page dédiée trouvée sur le site',
          },
        ],
        note: 'Version examinée : 0.6.1, préparée le 24 octobre 2026 ; le dernier commit vu date du 25 octobre 2026. Le dépôt contient une configuration de build de bureau (Tauri), mais aucun installateur prêt.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**L’application hébergée demande un navigateur ; l’auto-hébergement, un environnement de développement.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Hébergé',
            'Ce que disent les sources': 'Un navigateur web',
          },
          {
            'Élément': 'Depuis le code',
            'Ce que disent les sources': 'Node.js 20 ou plus et Yarn 4',
          },
          {
            'Élément': 'Modèle local',
            'Ce que disent les sources': 'Serveur compatible OpenAI séparé',
          },
          {
            'Élément': 'Fonctions',
            'Ce que disent les sources': 'L’appel d’outils dépend du modèle',
          },
          {
            'Élément': 'RAM et GPU',
            'Ce que disent les sources': 'Aucun minimum publié',
          },
        ],
        note: 'Le serveur de modèles local s’installe à part ; dans les montages décrits, Taskyon n’exécute pas lui-même le modèle.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Tâches, réglages et pièces jointes restent en stockage local tant que vous ne les envoyez pas.** Un appel de modèle, un outil de navigation ou un serveur MCP reçoit ce qu’on lui transmet.',
          'La [page des limites](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) précise qu’un fonctionnement entièrement local exige un modèle local et des outils locaux. Effacer les données du navigateur peut supprimer votre travail : exportez l’essentiel.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces points proviennent de la documentation et des réglages du projet. PromptQuorum n’a pas inspecté le trafic réseau de l’application.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées',
        content: [
          '**Tout ce qui suit est annoncé par le projet et n’a pas été testé.**',
        ],
        items: [
          '**Arbres de tâches.** Les échanges se ramifient au lieu de former un seul fil.',
          '**Outils.** Des outils typés enregistrent arguments, résultats et erreurs.',
          '**Bac à sable.** Les outils JavaScript et Python s’exécutent isolés.',
          '**Import MCP.** Les outils d’un serveur MCP peuvent être enregistrés.',
          '**Intégration.** L’interface peut être placée dans une autre page web.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Ingénieurs et chercheurs** qui veulent voir et réutiliser les étapes d’une réponse.',
          '**Développeurs** qui écrivent leurs outils et branchent un serveur local.',
          '**Intégrateurs** qui veulent un assistant dans leur propre page web.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas vérifié',
        items: [
          '**Confidentialité sans réglage.** Choisissez d’abord un fournisseur local si rien ne doit quitter l’ordinateur.',
          '**Langue de l’interface.** Le dépôt ne fournit les textes d’interface qu’en anglais.',
          '**Conditions du service.** Nous n’avons trouvé ni politique de confidentialité ni conditions pour le fournisseur hébergé.',
          '**Stabilité.** Plusieurs parties sont expérimentales et nous n’en avons exécuté aucune.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives et concurrents',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[LibreChat](/fr/power-local-llm/librechat-review)',
            Plateformes: 'Web, auto-hébergé',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Discussion multi-fournisseurs à plusieurs',
          },
          {
            Application: '[Open WebUI](/fr/local-llms/open-webui-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / licence propre',
            'Différence principale': 'Interface souvent associée à Ollama',
          },
          {
            Application: '[Agent Zero](/fr/power-local-llm/agent-zero-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Cadre d’agents autonomes',
          },
        ],
        note: 'Vérifiez licence et conditions actuelles de chaque projet ; aucun n’a été testé face à Taskyon.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Taskyon peut-il fonctionner sans envoyer de requêtes à un service hébergé ?',
            a: 'Oui selon la documentation, avec un point d’accès local compatible OpenAI. Les outils qui appellent des services distants envoient toujours leurs requêtes.',
          },
          {
            q: 'Faut-il un compte pour l’essayer ?',
            a: 'La documentation décrit une clé gratuite limitée intégrée, à côté d’un usage connecté dans une version commerciale. Nous n’avons essayé ni l’un ni l’autre.',
          },
          {
            q: 'Taskyon prend-il en charge MCP ?',
            a: 'La documentation décrit l’import d’outils depuis une liste MCP et une passerelle qui expose les outils Taskyon à d’autres clients.',
          },
          {
            q: 'Existe-t-il une version en ligne de commande ?',
            a: 'La documentation décrit tycli, qui exécute des flux dans un terminal et peut utiliser fichiers et commandes de la machine si ces outils sont enregistrés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Taskyon propose une approche originale et traçable de la discussion avec l’IA pour le travail technique, avec un code sous licence MIT et un stockage local. À retenir : local-first désigne le lieu de conservation du travail, pas le modèle qui répond ; changez de fournisseur avant toute donnée confidentielle. Il convient aux développeurs et ingénieurs prêts à le configurer ; pour une application de discussion locale clé en main, les alternatives ci-dessus sont plus simples.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[taskyon.space](https://taskyon.space) et [xyntopia.com](https://xyntopia.com), consultés le 25 décembre 2026.',
          '[Xyntopia/taskyon](https://github.com/Xyntopia/taskyon), README, licence et fichier compose.',
          '[Guide des fournisseurs](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md), [stockage](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), [limites](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) et [démarrage](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md) en version 0.6.1.',
          '[taskyon_settings.json](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) en version 0.6.1.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis LibreChat](/fr/power-local-llm/librechat-review) : discussion auto-hébergée multi-fournisseurs.',
          '[Avis Open WebUI](/fr/local-llms/open-webui-review) : interface web pour modèles locaux.',
          '[Avis Agent Zero](/fr/power-local-llm/agent-zero-review) : cadre d’agents libre.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : tous les outils répertoriés.',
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
    title: 'Reseña de Taskyon: la IA predeterminada no es local',
    seoTitle: 'Reseña de Taskyon: la IA predeterminada no es local',
    intro: '[Taskyon](https://taskyon.space) es una aplicación web de código abierto de Xyntopia que guarda los chats de IA y las ejecuciones de herramientas como un árbol de tareas. Esta reseña se basa en el sitio, el repositorio y la documentación de la versión 0.6.1 (24 de octubre de 2026), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Taskyon.',
    metaDescription: 'Taskyon se define como local-first, pero la versión 0.6.1 preselecciona su propio servicio de IA alojado. Cómo pasar a local y qué se guarda dónde.',
    twitterDescription: 'Taskyon 0.6.1 preselecciona un proveedor de IA alojado. El servidor de modelos local hay que elegirlo en los ajustes.',
    audience: 'Para quien quiere un espacio de trabajo de IA revisable con almacenamiento local y saber adónde van sus mensajes antes de escribir datos privados.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Taskyon',
    targetKeywords: [
      'reseña taskyon',
      'taskyon modelo local',
      'taskyon ollama',
      'agente ia taskyon',
      'espacio de trabajo de ia local',
      'taskyon docker',
      'árbol de tareas ia',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Taskyon es un espacio de trabajo local-first para investigar, diseñar y usar herramientas que registra cada paso como tarea en un árbol, pensado para usuarios técnicos.** **De fábrica, la versión 0.6.1 preselecciona el proveedor alojado del proyecto, no un modelo en tu equipo.**',
    quickAnswerTop: {
      es: {
        question: '¿Usa Taskyon por defecto un modelo de IA local?',
        answer: 'No. El archivo de ajustes preselecciona el proveedor alojado de Taskyon: según ese archivo, tus mensajes van a share.taskyon.space hasta que elijas otro. Puedes configurar un servidor local compatible con OpenAI.',
        bullets: [
          'Las tareas y los archivos se guardan en local, por defecto en el navegador.',
          'Ollama, LM Studio, LocalAI y vLLM se citan como opciones locales.',
          'El código se publica con licencia MIT.',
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
        label: 'Antes de usar Taskyon',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Taskyon?',
        anchor: 'what-is',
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
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Funciones según el proyecto',
        anchor: 'key-features',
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
            text: 'Taskyon es un espacio de trabajo de IA que guarda preguntas, llamadas a herramientas y respuestas en un árbol revisable y reutilizable.',
          },
          {
            type: 'plain-terms',
            text: 'Lo usas en el navegador o lo ejecutas tú, eliges qué servicio de IA responde y ramificas tareas en lugar de recorrer un chat interminable.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.6.1 es del 24 de octubre de 2026 y el último commit del 25 de octubre de 2026, dentro de los últimos tres meses.',
          'Licencia: MIT, copyright Xyntopia LLC.',
          'Formas de uso: aplicación web alojada, servidor de desarrollo local o Docker Compose desde el repositorio.',
          'Coste: código libre con una clave gratuita limitada incluida; la documentación menciona además una app comercial con saldo.',
          'Estado: el chat entre pares, la repetición de flujos y las herramientas generadas figuran como experimentales.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el repositorio y la documentación, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado Taskyon, así que no evalúa calidad de respuestas, velocidad ni estabilidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de usar Taskyon',
        content: '**En Taskyon, guardar en local y usar un modelo local son cosas distintas; revisa ambas antes de escribir datos privados.**',
        items: [
          'No figura en el README: el [archivo de ajustes](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) preselecciona el proveedor alojado de Taskyon, y la [guía de proveedores](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md) describe una clave gratuita limitada incluida para él.',
          'Modelo local: el perfil local predefinido apunta al puerto 8080; con Ollama o LM Studio hay que cambiar la dirección. En el navegador, el servidor puede tener que permitir el origen de Taskyon (CORS), según la [guía](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md).',
          'Cuidado: según las [notas de almacenamiento](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), las tareas y archivos normales no se cifran, mientras que las claves y secretos de herramientas sí. El proyecto declara no haber tenido una auditoría de seguridad formal.',
          'Versión alojada: con el ajuste de red automático, los proveedores externos pasan por un túnel de Taskyon; los puntos locales se conectan directamente.',
          'Alternativas: [LibreChat](/es/power-local-llm/librechat-review) u [Open WebUI](/es/local-llms/open-webui-review) como interfaz de chat autoalojada, [Agent Zero](/es/power-local-llm/agent-zero-review) como agente autónomo.',
          'Lo que añade esta página: el proveedor predeterminado, la trampa de la configuración local y el almacenamiento juntos.',
        ],
        note: 'Leído el 25 de diciembre de 2026 en la versión 0.6.1. Un perfil guardado o una versión posterior puede diferir.',
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es Taskyon?',
        content: [
          '**Taskyon es un software de automatización del diseño basado en un árbol de tareas: preguntas, pruebas, decisiones, herramientas y resultados que se pueden revisar y reutilizar.** Según Xyntopia, no pretende ser otra app de chat genérica.',
          'El objetivo declarado es resolver un problema técnico una vez con chat y herramientas y luego repetir o adaptar los pasos. La repetición completa aún es una meta a medio plazo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Puedes abrir la aplicación alojada o ejecutar el código; a 25 de diciembre de 2026 no había descarga de escritorio publicada.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            Opción: 'Sitio web (app)',
            'Cómo obtenerlo': '[taskyon.space](https://taskyon.space)',
          },
          {
            Opción: 'Desde el código',
            'Cómo obtenerlo': '[Inicio](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md): yarn install y después yarn dev',
          },
          {
            Opción: 'Docker',
            'Cómo obtenerlo': 'docker-compose.yml en el repositorio',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerlo': '[GitHub](https://github.com/Xyntopia/taskyon)',
          },
          {
            Opción: 'Privacidad',
            'Cómo obtenerlo': 'No se encontró una página propia en el sitio',
          },
        ],
        note: 'Versión revisada: 0.6.1, preparada el 24 de octubre de 2026; el commit más reciente visto es del 25 de octubre de 2026. El repositorio incluye la configuración de compilación de escritorio (Tauri), pero ningún instalador.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La app alojada solo pide un navegador; ejecutarla tú requiere un entorno de desarrollo.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Alojada',
            'Lo que dicen las fuentes': 'Un navegador web',
          },
          {
            Elemento: 'Desde el código',
            'Lo que dicen las fuentes': 'Node.js 20 o superior y Yarn 4',
          },
          {
            Elemento: 'Modelo local',
            'Lo que dicen las fuentes': 'Servidor compatible con OpenAI aparte',
          },
          {
            Elemento: 'Funciones',
            'Lo que dicen las fuentes': 'Las herramientas dependen del modelo',
          },
          {
            Elemento: 'RAM y GPU',
            'Lo que dicen las fuentes': 'No se publica un mínimo',
          },
        ],
        note: 'El servidor de modelos local se instala aparte; en las configuraciones descritas, Taskyon no ejecuta el modelo.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Tareas, ajustes y adjuntos quedan en almacenamiento local mientras no los envíes.** Una llamada a un modelo, una herramienta de navegación o un servidor MCP recibe lo que se le pase.',
          'La [página de límites](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) indica que funcionar totalmente en local exige un modelo local y herramientas locales. Borrar los datos del navegador puede eliminar tu trabajo; exporta lo importante.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estos puntos salen de la documentación y los ajustes del proyecto. PromptQuorum no ha inspeccionado el tráfico de red de la aplicación.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones según el proyecto',
        content: [
          '**Todo lo siguiente lo afirma el proyecto y no se ha probado.**',
        ],
        items: [
          '**Árboles de tareas.** Las conversaciones se ramifican en vez de formar un solo hilo.',
          '**Herramientas.** Herramientas tipadas registran argumentos, resultados y errores.',
          '**Entorno aislado.** Las herramientas en JavaScript y Python se ejecutan aisladas.',
          '**Importación MCP.** Las herramientas de un servidor MCP se pueden guardar.',
          '**Integración.** La interfaz puede insertarse en otra página web.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Ingenieros e investigadores** que quieren ver y reutilizar los pasos de una respuesta.',
          '**Desarrolladores** que crean herramientas y conectan un servidor local.',
          '**Integradores** que quieren un asistente dentro de su web.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Privacidad sin configurar.** Elige antes un proveedor local si nada debe salir del equipo.',
          '**Idioma de la interfaz.** El repositorio solo trae textos de interfaz en inglés.',
          '**Condiciones del servicio.** No encontramos política de privacidad ni condiciones del proveedor alojado.',
          '**Estabilidad.** Varias partes son experimentales y no ejecutamos ninguna.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            Aplicación: '[LibreChat](/es/power-local-llm/librechat-review)',
            Plataformas: 'Web, autoalojado',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Chat multiproveedor para varios usuarios',
          },
          {
            Aplicación: '[Open WebUI](/es/local-llms/open-webui-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / licencia propia',
            'Diferencia principal': 'Interfaz de chat usada a menudo con Ollama',
          },
          {
            Aplicación: '[Agent Zero](/es/power-local-llm/agent-zero-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Framework de agentes autónomos',
          },
        ],
        note: 'Comprueba la licencia y condiciones actuales de cada proyecto; ninguno se probó frente a Taskyon.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede Taskyon funcionar sin enviar mensajes a un servicio alojado?',
            a: 'Sí según la documentación, con un punto local compatible con OpenAI. Las herramientas que llaman a servicios remotos siguen enviando sus peticiones.',
          },
          {
            q: '¿Necesito una cuenta para probarlo?',
            a: 'La documentación describe una clave gratuita limitada incluida, además del uso con sesión en una versión comercial. No probamos ninguna de las dos.',
          },
          {
            q: '¿Admite Taskyon MCP?',
            a: 'La documentación describe importar herramientas desde una lista MCP y un puente que ofrece herramientas de Taskyon a otros clientes.',
          },
          {
            q: '¿Hay versión de línea de comandos?',
            a: 'La documentación describe tycli, que ejecuta flujos en la terminal y puede usar archivos y comandos del equipo si esas herramientas están registradas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Taskyon es una propuesta poco común y revisable de chat con IA para trabajo técnico, con código MIT y almacenamiento local. Conviene recordar que local-first describe dónde se guarda el trabajo, no qué modelo responde: cambia de proveedor antes de escribir algo confidencial. Encaja con desarrolladores e ingenieros dispuestos a configurarlo; quien quiera un chat local listo para usar tendrá más fácil las alternativas anteriores.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[taskyon.space](https://taskyon.space) y [xyntopia.com](https://xyntopia.com), leídos el 25 de diciembre de 2026.',
          '[Xyntopia/taskyon](https://github.com/Xyntopia/taskyon), README, licencia y archivo compose.',
          '[Guía de proveedores](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md), [almacenamiento](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), [límites](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) e [inicio](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md) en la versión 0.6.1.',
          '[taskyon_settings.json](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) en la versión 0.6.1.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LibreChat](/es/power-local-llm/librechat-review): chat autoalojado con varios proveedores.',
          '[Reseña de Open WebUI](/es/local-llms/open-webui-review): interfaz web para modelos locales.',
          '[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review): framework de agentes de código abierto.',
          '[Directorio de software de IA local](/es/directory): todas las herramientas listadas.',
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
    title: 'Análise do Taskyon: a IA padrão é hospedada, não local',
    seoTitle: 'Análise do Taskyon: a IA padrão é hospedada, não local',
    intro: 'O [Taskyon](https://taskyon.space) é um aplicativo web de código aberto da Xyntopia que guarda conversas com IA e execuções de ferramentas como uma árvore de tarefas. Esta análise se baseia no site, no repositório e na documentação da versão 0.6.1 (24 de outubro de 2026), lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Taskyon.',
    metaDescription: 'O Taskyon se diz local-first, mas a versão 0.6.1 pré-seleciona o próprio serviço de IA hospedado. Como mudar para local e o que fica armazenado onde.',
    twitterDescription: 'O Taskyon 0.6.1 pré-seleciona um provedor de IA hospedado. O servidor de modelos local precisa ser escolhido nas configurações.',
    audience: 'Para quem quer um espaço de trabalho de IA rastreável com armazenamento local e saber para onde vão as mensagens antes de digitar dados privados.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Taskyon',
    targetKeywords: [
      'análise taskyon',
      'taskyon modelo local',
      'taskyon ollama',
      'agente ia taskyon',
      'espaço de trabalho de ia local',
      'taskyon docker',
      'árvore de tarefas ia',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O Taskyon é um espaço de trabalho local-first para pesquisa, projeto e ferramentas, que registra cada passo como tarefa em uma árvore e é voltado a usuários técnicos.** **De fábrica, a versão 0.6.1 pré-seleciona o provedor hospedado do projeto, e não um modelo no seu computador.**',
    quickAnswerTop: {
      pt: {
        question: 'O Taskyon usa um modelo de IA local por padrão?',
        answer: 'Não. O arquivo de configurações pré-seleciona o provedor hospedado do Taskyon: segundo esse arquivo, as mensagens vão para share.taskyon.space até você escolher outro. Dá para configurar um servidor local compatível com OpenAI.',
        bullets: [
          'Tarefas e arquivos ficam armazenados localmente, por padrão no navegador.',
          'Ollama, LM Studio, LocalAI e vLLM são citados como opções locais.',
          'O código é publicado sob a licença MIT.',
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
        label: 'Antes de usar o Taskyon',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Taskyon?',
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
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Recursos segundo o projeto',
        anchor: 'key-features',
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
            text: 'O Taskyon é um espaço de trabalho de IA que guarda perguntas, chamadas de ferramentas e respostas em uma árvore que se pode revisar e reaproveitar.',
          },
          {
            type: 'plain-terms',
            text: 'Você usa no navegador ou roda por conta própria, escolhe qual serviço de IA responde e cria ramificações em vez de rolar uma conversa longa.',
          },
        ],
        items: [
          'Manutenção: a versão 0.6.1 é de 24 de outubro de 2026 e o último commit de 25 de outubro de 2026, dentro dos últimos três meses.',
          'Licença: MIT, copyright Xyntopia LLC.',
          'Formas de uso: app web hospedado, servidor de desenvolvimento local ou Docker Compose a partir do repositório.',
          'Custo: código livre com uma chave gratuita limitada embutida; a documentação também cita um app comercial com créditos.',
          'Situação: chat ponto a ponto, repetição de fluxos e ferramentas geradas são marcados como experimentais.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no repositório e na documentação, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem executou o Taskyon, portanto não avalia qualidade das respostas, velocidade ou estabilidade.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de usar o Taskyon',
        content: '**No Taskyon, armazenar localmente e usar um modelo local são coisas diferentes; confira as duas antes de digitar dados privados.**',
        items: [
          'Não consta no README: o [arquivo de configurações](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) pré-seleciona o provedor hospedado do Taskyon, e o [guia de provedores](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md) descreve uma chave gratuita limitada embutida para ele.',
          'Modelo local: o perfil local predefinido aponta para a porta 8080; quem usa Ollama ou LM Studio precisa mudar o endereço. No navegador, o servidor pode ter de permitir a origem do Taskyon (CORS), segundo o [guia](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md).',
          'Atenção: segundo as [notas de armazenamento](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), tarefas e arquivos comuns não são criptografados, já chaves e segredos de ferramentas são. O projeto informa não ter passado por auditoria formal de segurança.',
          'Versão hospedada: no ajuste de rede automático, provedores de terceiros passam por um túnel do Taskyon; pontos locais conectam direto.',
          'Alternativas: [LibreChat](/pt/power-local-llm/librechat-review) ou [Open WebUI](/pt/local-llms/open-webui-review) como interface de conversa auto-hospedada, [Agent Zero](/pt/power-local-llm/agent-zero-review) como agente autônomo.',
          'O que esta página acrescenta: o provedor padrão, o detalhe da configuração local e o armazenamento reunidos.',
        ],
        note: 'Lido em 25 de dezembro de 2026 na versão 0.6.1. Um perfil salvo ou uma versão posterior pode ser diferente.',
      },
      overview: {
        id: 'what-is',
        title: 'O que é o Taskyon?',
        content: [
          '**O Taskyon é um software de automação de projeto construído em torno de uma árvore de tarefas: perguntas, evidências, decisões, ferramentas e resultados que podem ser revisados e reaproveitados.** Segundo a Xyntopia, não é para ser mais um app genérico de conversa.',
          'A meta declarada é resolver um problema técnico uma vez com conversa e ferramentas e depois repetir ou adaptar os passos. A repetição completa ainda é objetivo de médio prazo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Você pode abrir o app hospedado ou rodar o código; em 25 de dezembro de 2026 não havia download para desktop publicado.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Site (app web)',
            'Como obter': '[taskyon.space](https://taskyon.space)',
          },
          {
            Opção: 'Pelo código',
            'Como obter': '[Início](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md): yarn install e depois yarn dev',
          },
          {
            Opção: 'Docker',
            'Como obter': 'docker-compose.yml no repositório',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/Xyntopia/taskyon)',
          },
          {
            Opção: 'Privacidade',
            'Como obter': 'Nenhuma página própria encontrada no site',
          },
        ],
        note: 'Versão analisada: 0.6.1, preparada em 24 de outubro de 2026; o commit mais recente visto é de 25 de outubro de 2026. O repositório traz a configuração de build para desktop (Tauri), mas nenhum instalador pronto.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O app hospedado só pede um navegador; rodar por conta própria exige ambiente de desenvolvimento.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Hospedado',
            'O que dizem as fontes': 'Um navegador web',
          },
          {
            Item: 'Pelo código',
            'O que dizem as fontes': 'Node.js 20 ou mais novo e Yarn 4',
          },
          {
            Item: 'Modelo local',
            'O que dizem as fontes': 'Servidor compatível com OpenAI à parte',
          },
          {
            Item: 'Funções',
            'O que dizem as fontes': 'Ferramentas dependem do modelo',
          },
          {
            Item: 'RAM e GPU',
            'O que dizem as fontes': 'Nenhum mínimo publicado',
          },
        ],
        note: 'O servidor de modelos local é instalado à parte; nas configurações descritas, o Taskyon não executa o modelo.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Tarefas, configurações e anexos ficam no armazenamento local enquanto você não os enviar.** Uma chamada de modelo, uma ferramenta de navegação ou um servidor MCP recebe o que for passado a ele.',
          'A [página de limites](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) diz que o funcionamento totalmente local exige um modelo local e ferramentas locais. Limpar os dados do navegador pode apagar seu trabalho; exporte o que for importante.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esses pontos vêm da documentação e das configurações do projeto. O PromptQuorum não inspecionou o tráfego de rede do aplicativo.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo o projeto',
        content: [
          '**Tudo abaixo é afirmado pelo projeto e não foi testado.**',
        ],
        items: [
          '**Árvores de tarefas.** As conversas se ramificam em vez de formar um único fio.',
          '**Ferramentas.** Ferramentas tipadas registram argumentos, resultados e erros.',
          '**Isolamento.** Ferramentas em JavaScript e Python rodam isoladas.',
          '**Importação MCP.** Ferramentas de um servidor MCP podem ser salvas.',
          '**Incorporação.** A interface pode ser colocada em outra página web.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Engenheiros e pesquisadores** que querem ver e reaproveitar os passos de uma resposta.',
          '**Desenvolvedores** que criam ferramentas e conectam um servidor local.',
          '**Integradores** que querem um assistente dentro do próprio site.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Privacidade sem configurar.** Escolha antes um provedor local se nada puder sair do computador.',
          '**Idioma da interface.** O repositório traz os textos da interface apenas em inglês.',
          '**Termos do serviço.** Não encontramos política de privacidade nem termos para o provedor hospedado.',
          '**Estabilidade.** Várias partes são experimentais e não executamos nenhuma.',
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
            Aplicativo: '[LibreChat](/pt/power-local-llm/librechat-review)',
            Plataformas: 'Web, auto-hospedado',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Conversa multiprovedor para vários usuários',
          },
          {
            Aplicativo: '[Open WebUI](/pt/local-llms/open-webui-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / licença própria',
            'Principal diferença': 'Interface muito usada com Ollama',
          },
          {
            Aplicativo: '[Agent Zero](/pt/power-local-llm/agent-zero-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Framework de agentes autônomos',
          },
        ],
        note: 'Confira a licença e os termos atuais de cada projeto; nenhum foi testado contra o Taskyon.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Taskyon pode funcionar sem enviar mensagens a um serviço hospedado?',
            a: 'Sim segundo a documentação, com um ponto local compatível com OpenAI. Ferramentas que chamam serviços remotos continuam enviando suas requisições.',
          },
          {
            q: 'Preciso de conta para experimentar?',
            a: 'A documentação descreve uma chave gratuita limitada embutida, além do uso com login em uma versão comercial. Não testamos nenhuma das duas.',
          },
          {
            q: 'O Taskyon suporta MCP?',
            a: 'A documentação descreve a importação de ferramentas de uma lista MCP e uma ponte que expõe ferramentas do Taskyon a outros clientes.',
          },
          {
            q: 'Existe versão de linha de comando?',
            a: 'A documentação descreve o tycli, que roda fluxos no terminal e pode usar arquivos e comandos da máquina quando essas ferramentas estão registradas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Taskyon é uma abordagem incomum e rastreável de conversa com IA para trabalho técnico, com código MIT e armazenamento local. Vale lembrar que local-first descreve onde o trabalho fica, não qual modelo responde: troque o provedor antes de digitar algo confidencial. Serve a desenvolvedores e engenheiros dispostos a configurar; quem quer um chat local pronto terá mais facilidade com as alternativas acima.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[taskyon.space](https://taskyon.space) e [xyntopia.com](https://xyntopia.com), lidos em 25 de dezembro de 2026.',
          '[Xyntopia/taskyon](https://github.com/Xyntopia/taskyon), README, licença e arquivo compose.',
          '[Guia de provedores](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md), [armazenamento](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), [limites](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) e [início](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md) na versão 0.6.1.',
          '[taskyon_settings.json](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) na versão 0.6.1.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LibreChat](/pt/power-local-llm/librechat-review): conversa auto-hospedada com vários provedores.',
          '[Análise do Open WebUI](/pt/local-llms/open-webui-review): interface web para modelos locais.',
          '[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review): framework de agentes de código aberto.',
          '[Diretório de software de IA local](/pt/directory): todas as ferramentas listadas.',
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
    title: 'Taskyonレビュー：初期設定のAIはクラウド側',
    seoTitle: 'Taskyonレビュー：初期設定のAIはクラウド側',
    intro: '[Taskyon](https://taskyon.space)は、AIとの対話やツール実行をタスクの木として残す、Xyntopiaのオープンソースのウェブアプリです。本レビューは公式サイト、リポジトリ、バージョン0.6.1（2026年10月24日）のドキュメントを2026年12月25日に確認したもので、PromptQuorumはインストールも試用もしていません。',
    metaDescription: 'Taskyonはローカルファーストを掲げますが、0.6.1の初期設定は自社ホストのAIサービスです。ローカルモデルへの切り替え方と保存先を整理します。',
    twitterDescription: 'Taskyon 0.6.1の初期設定はホスト型のAIプロバイダーです。ローカルのモデルサーバーは設定で選ぶ必要があります。',
    audience: '手元に保存できて過程を追えるAI作業環境が欲しく、機密を入力する前にプロンプトの送り先を知りたい方向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Taskyon レビュー',
    targetKeywords: [
      'taskyon レビュー',
      'taskyon ローカルモデル',
      'taskyon ollama',
      'taskyon aiエージェント',
      'ローカルai 作業環境',
      'taskyon docker',
      'タスクツリー ai',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Taskyonは、調査・設計・ツール利用の各ステップをタスクの木に記録する、技術者向けのローカルファーストな作業環境です。** **ただしバージョン0.6.1の初期状態で選ばれているのは、手元のモデルではなくプロジェクトのホスト型プロバイダーです。**',
    quickAnswerTop: {
      ja: {
        question: 'Taskyonは初期設定でローカルAIモデルを使いますか？',
        answer: 'いいえ。設定ファイルはTaskyonのホスト型プロバイダーを選んでおり、このファイルによれば、変更するまでプロンプトはshare.taskyon.spaceに送られます。OpenAI互換のローカルサーバーは設定で指定できます。',
        bullets: [
          'タスクとファイルは手元（標準ではブラウザ内）に保存されます。',
          'ローカル接続先としてOllama、LM Studio、LocalAI、vLLMが挙げられています。',
          'コードはMITライセンスで公開されています。',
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
        label: 'Taskyonを使う前の確認点',
        anchor: 'before-you-install',
      },
      {
        label: 'Taskyonとは',
        anchor: 'what-is',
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
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '公式が挙げる機能',
        anchor: 'key-features',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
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
            text: 'Taskyonは、質問、ツール呼び出し、回答を見返して再利用できる木構造で残すAI作業環境です。',
          },
          {
            type: 'plain-terms',
            text: 'ブラウザで使うか自分で動かし、回答するAIサービスを選び、長い会話をさかのぼる代わりに枝分かれさせます。',
          },
        ],
        items: [
          '更新状況：バージョン0.6.1は2026年10月24日、最新コミットは10月25日で、直近3か月以内です。',
          'ライセンス：MIT（著作権はXyntopia LLC）。',
          '使い方：ホスト版ウェブアプリ、ローカル開発サーバー、リポジトリからのDocker Compose。',
          '費用：コードは無料で、制限付きの無料キーを同梱。残高制の商用アプリにもドキュメントが触れています。',
          '状況：P2Pチャット、フロー再実行、生成ツールは実験的とされています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューはリポジトリとドキュメント（2026年12月25日確認）に基づきます。PromptQuorumはTaskyonを実行していないため、回答品質、速度、安定性は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Taskyonを使う前の確認点',
        content: '**Taskyonでは「手元に保存」と「手元のモデル」は別の話です。機密を入力する前に両方を確認してください。**',
        items: [
          'READMEに記載のない点：[設定ファイル](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json)はホスト型のTaskyonプロバイダーを選んでおり、[プロバイダーの説明](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md)にはそのための制限付き無料キーの同梱が書かれています。',
          'ローカルモデル：既定のローカル設定はポート8080を指すため、OllamaやLM Studioではアドレス変更が必要です。ブラウザでは、モデルサーバー側でTaskyonのオリジン許可（CORS）が要る場合があると[説明](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md)にあります。',
          '注意：[保存に関する説明](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md)によると、通常のタスクやファイルは暗号化されず、APIキーやツールの秘密情報は暗号化されます。正式なセキュリティ監査は受けていないとされています。',
          'ホスト版：ネットワーク設定が自動の場合、外部プロバイダーへはTaskyon提供のトンネルを経由します。ローカルの接続先は直接つながります。',
          '代替：セルフホストの対話画面なら[LibreChat](/ja/power-local-llm/librechat-review)や[Open WebUI](/ja/local-llms/open-webui-review)、自律エージェントなら[Agent Zero](/ja/power-local-llm/agent-zero-review)があります。',
          '本ページの付加情報：初期プロバイダー、ローカル設定の落とし穴、保存の扱いをまとめています。',
        ],
        note: '2026年12月25日にバージョン0.6.1で確認した内容です。保存済みの設定や今後の版では異なる場合があります。',
      },
      overview: {
        id: 'what-is',
        title: 'Taskyonとは',
        content: [
          '**Taskyonは、質問、根拠、判断、ツール、成果物を見返して再利用できるタスクの木を中心にした設計自動化ソフトです。** 開発元のXyntopiaは、よくある汎用チャットアプリではないとしています。',
          '技術的な問題を一度対話とツールで解き、手順を再実行・調整することが目標です。完全な再実行は中期の目標として挙げられています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ホスト版をブラウザで開くか、コードを自分で動かします。2026年12月25日時点でデスクトップ版の配布はありません。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': '公式サイト（ウェブ版）',
            '入手先': '[taskyon.space](https://taskyon.space)',
          },
          {
            '方法': 'ソースから',
            '入手先': '[導入手順](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md)：yarn install 後に yarn dev',
          },
          {
            '方法': 'Docker',
            '入手先': 'リポジトリの docker-compose.yml',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[GitHub](https://github.com/Xyntopia/taskyon)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手先': 'サイトに専用ページは見つかりません',
          },
        ],
        note: '確認したバージョン：0.6.1（2026年10月24日作成）。確認できた最新コミットは2026年10月25日です。デスクトップ版（Tauri）のビルド設定はありますが、完成したインストーラーはありません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**ホスト版はブラウザだけで使えます。自分で動かすには開発環境が必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'ホスト版',
            '情報源の記載': 'ウェブブラウザ',
          },
          {
            '項目': 'ソース実行',
            '情報源の記載': 'Node.js 20以上とYarn 4',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': '別途OpenAI互換サーバー',
          },
          {
            '項目': 'モデル機能',
            '情報源の記載': 'ツール呼び出しはモデル次第',
          },
          {
            '項目': 'RAMとGPU',
            '情報源の記載': '最低要件は公表なし',
          },
        ],
        note: 'ローカルのモデルサーバーは別に用意します。説明されている構成では、Taskyon自体はモデルを実行しません。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**タスク、設定、添付ファイルは、送らない限り手元に保存されます。** モデル呼び出し、ブラウザツール、MCPサーバーには、渡した内容がそのまま届きます。',
          '[制限事項のページ](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md)は、完全なローカル運用にはローカルのモデル接続先とローカルのツールの両方が必要だとしています。ブラウザのデータを消すと作業が失われることがあるため、大事なものは書き出してください。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはドキュメントと設定に基づく内容です。PromptQuorumはアプリの通信を調査していません。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '公式が挙げる機能',
        content: [
          '**以下はすべてプロジェクト側の記載で、未検証です。**',
        ],
        items: [
          '**タスクの木。** 会話は一本の履歴ではなく枝分かれします。',
          '**ツール。** 型付きツールが引数、結果、エラーを記録します。',
          '**サンドボックス。** JavaScriptとPythonのツールは隔離環境で動きます。',
          '**MCP取り込み。** MCPサーバーのツールを保存できます。',
          '**埋め込み。** 画面を別のウェブページに組み込めます。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**回答に至る手順を確認し再利用したい**技術者や研究者。',
          '**自作ツールを書き**、ローカルサーバーにつなぎたい開発者。',
          '**自分のウェブページに**アシスタントを置きたい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**設定前のプライバシー。** 外に出せない内容は、先にローカルのプロバイダーを選んでください。',
          '**画面の言語。** リポジトリの画面文言は英語のみで、日本語の表示はありません。',
          '**サービスの規約。** ホスト型プロバイダーのプライバシーポリシーや利用規約は見つかりませんでした。',
          '**安定性。** 実験的とされる部分があり、当サイトは実行していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[LibreChat](/ja/power-local-llm/librechat-review)',
            '対応環境': 'ウェブ、セルフホスト',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '複数ユーザー向けの対話画面',
          },
          {
            'アプリ': '[Open WebUI](/ja/local-llms/open-webui-review)',
            '対応環境': 'Windows、macOS、Linux',
            '価格 / ライセンス': '無料 / 独自ライセンス',
            '主な違い': 'Ollamaと併用されることが多い画面',
          },
          {
            'アプリ': '[Agent Zero](/ja/power-local-llm/agent-zero-review)',
            '対応環境': 'Windows、macOS、Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '自律エージェントの基盤',
          },
        ],
        note: '各プロジェクトの最新のライセンスと規約を確認してください。Taskyonとの比較試験はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ホスト型サービスにプロンプトを送らずに使えますか？',
            a: 'ドキュメントによれば、OpenAI互換のローカル接続先で可能です。外部サービスを呼ぶツールは、引き続き外部へ通信します。',
          },
          {
            q: '試すのにアカウントは必要ですか？',
            a: 'ドキュメントには同梱の制限付き無料キーと、商用版のログイン利用が書かれています。当サイトはどちらも試していません。',
          },
          {
            q: 'MCPに対応していますか？',
            a: 'MCPのツール一覧からの取り込みと、Taskyonのツールを他のクライアントに公開する橋渡しが説明されています。',
          },
          {
            q: 'コマンドライン版はありますか？',
            a: '端末でフローを実行するtycliが説明されています。登録されたツール次第で、PCのファイルやコマンドも使えます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Taskyonは、技術的な作業向けに過程を追える一風変わったAI対話の形で、MITライセンスのコードと手元保存が特徴です。覚えておきたいのは、ローカルファーストは保存場所の話で、回答するモデルの話ではないことです。機密を入力する前にプロバイダーを切り替えてください。設定をいとわない開発者や技術者向きで、すぐ使えるローカルチャットが欲しいなら上の代替のほうが簡単です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[taskyon.space](https://taskyon.space)と[xyntopia.com](https://xyntopia.com)（2026年12月25日確認）。',
          '[Xyntopia/taskyon](https://github.com/Xyntopia/taskyon)：README、ライセンス、composeファイル。',
          'バージョン0.6.1の[プロバイダー](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md)、[保存](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md)、[制限](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md)、[導入](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md)。',
          'バージョン0.6.1の[taskyon_settings.json](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LibreChatレビュー](/ja/power-local-llm/librechat-review)：複数プロバイダー対応のセルフホスト対話。',
          '[Open WebUIレビュー](/ja/local-llms/open-webui-review)：ローカルモデル向けのブラウザ画面。',
          '[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review)：オープンソースのエージェント基盤。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：掲載ツール全体。',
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
    title: 'Taskyon 评测：默认选用的 AI 服务并不在本地运行',
    seoTitle: 'Taskyon评测：默认选用的AI服务并不在本地运行',
    intro: '[Taskyon](https://taskyon.space) 是 Xyntopia 的开源网页应用，把 AI 对话和工具运行记录为任务树。本评测基于 2026 年 12 月 25 日查阅的官网、代码仓库和 0.6.1 版（2026 年 10 月 24 日）文档；PromptQuorum 未安装或测试 Taskyon。',
    metaDescription: 'Taskyon 自称本地优先，但 0.6.1 版默认选用项目自家托管的 AI 服务。本文说明如何改用本地模型、哪些内容保存在何处，以及安装方式。',
    twitterDescription: 'Taskyon 0.6.1 默认选用托管 AI 服务商，本地模型服务器需在设置中手动选择。',
    audience: '适合想要可追溯、本地存储的 AI 工作区，并在输入私密内容前想弄清提示词发往何处的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Taskyon 评测',
    targetKeywords: [
      'taskyon 评测',
      'taskyon 本地模型',
      'taskyon ollama',
      'taskyon ai 智能体',
      '本地ai 工作区',
      'taskyon docker',
      '任务树 ai',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Taskyon 是面向技术用户的本地优先工作区，把研究、设计和工具使用的每一步记录为任务树中的任务。** **但 0.6.1 版出厂默认选中的是项目自家托管的 AI 服务商，而不是你电脑上的模型。**',
    quickAnswerTop: {
      zh: {
        question: 'Taskyon 默认使用本地 AI 模型吗？',
        answer: '不是。设置文件默认选中 Taskyon 托管服务商，按该文件，在你改选之前提示词会发送到 share.taskyon.space。可在设置中改用兼容 OpenAI 的本地服务器。',
        bullets: [
          '任务记录和文件保存在本地，默认在浏览器中。',
          '文档提到的本地接口包括 Ollama、LM Studio、LocalAI 和 vLLM。',
          '代码以 MIT 许可证发布。',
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
        label: '使用 Taskyon 前要知道',
        anchor: 'before-you-install',
      },
      {
        label: 'Taskyon 是什么',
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
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '项目声明的功能',
        anchor: 'key-features',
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
            text: 'Taskyon 是把提问、工具调用和回答保存为可查看、可复用任务树的 AI 工作区。',
          },
          {
            type: 'plain-terms',
            text: '在浏览器中使用或自行运行，选择由哪个 AI 服务回答，用分支代替翻看很长的聊天记录。',
          },
        ],
        items: [
          '维护情况：0.6.1 版日期为 2026 年 10 月 24 日，最新提交为 10 月 25 日，均在近三个月内。',
          '许可证：MIT，版权归 Xyntopia LLC。',
          '运行方式：托管网页版、本地开发服务器，或用仓库里的 Docker Compose 构建。',
          '费用：代码免费，内置受限免费密钥；文档还提到按余额计费的商业版。',
          '状态：点对点聊天、流程回放和生成工具被标为实验性。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据 2026 年 12 月 25 日查阅的代码仓库和文档。PromptQuorum 未安装或运行 Taskyon，因此不评价回答质量、速度和稳定性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '使用 Taskyon 前要知道',
        content: '**在 Taskyon 中，数据存本地和模型在本地是两回事，输入私密内容前请两者都确认。**',
        items: [
          'README 未说明：[设置文件](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json)默认选中托管的 Taskyon 服务商，[服务商说明](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md)写明为其内置了一个受限的免费密钥。',
          '本地模型：预设的本地配置指向 8080 端口，使用 Ollama 或 LM Studio 需要改地址。[说明](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md)指出，在浏览器中模型服务器可能还需放行 Taskyon 的来源（CORS）。',
          '需留意：据[存储说明](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md)，普通任务记录和文件未加密，服务商密钥和工具机密则加密保存。项目表示尚未做过正式安全审计。',
          '托管网页版：网络设置为自动时，第三方服务商经由 Taskyon 提供的隧道访问；本地接口直接连接。',
          '替代方案：自托管聊天界面可看 [LibreChat](/zh/power-local-llm/librechat-review) 或 [Open WebUI](/zh/local-llms/open-webui-review)，自主智能体可看 [Agent Zero](/zh/power-local-llm/agent-zero-review)。',
          '本页补充：集中列出默认服务商、本地配置的坑和存储事实。',
        ],
        note: '以上于 2026 年 12 月 25 日依据 0.6.1 版查阅所得；已保存的配置或后续版本可能不同。',
      },
      overview: {
        id: 'what-is',
        title: 'Taskyon 是什么',
        content: [
          '**Taskyon 是围绕任务树构建的设计自动化软件：问题、证据、决策、工具和产出都可查看和复用。** 开发方 Xyntopia 称它并非又一个通用聊天应用。',
          '目标是用对话和工具解决一次技术问题，之后重放或调整步骤。完整的流程回放仍列为中期目标。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可在浏览器打开托管版，或自行运行代码；截至 2026 年 12 月 25 日没有发布桌面版下载。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': '官网（网页版）',
            '获取途径': '[taskyon.space](https://taskyon.space)',
          },
          {
            '方式': '源码运行',
            '获取途径': '[入门](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md)：yarn install 后执行 yarn dev',
          },
          {
            '方式': 'Docker',
            '获取途径': '仓库中的 docker-compose.yml',
          },
          {
            '方式': '源代码',
            '获取途径': '[GitHub](https://github.com/Xyntopia/taskyon)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '官网未找到单独页面',
          },
        ],
        note: '查阅版本：0.6.1（2026 年 10 月 24 日准备发布）；看到的最新提交日期为 2026 年 10 月 25 日。仓库含桌面版（Tauri）构建配置，但没有现成安装包。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**托管版只需浏览器；自行运行需要开发环境。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': '托管版',
            '资料说明': '网页浏览器',
          },
          {
            '项目': '源码运行',
            '资料说明': 'Node.js 20 及以上和 Yarn 4',
          },
          {
            '项目': '本地模型',
            '资料说明': '另装兼容 OpenAI 的服务器',
          },
          {
            '项目': '模型能力',
            '资料说明': '工具调用取决于模型',
          },
          {
            '项目': '内存与显卡',
            '资料说明': '未公布最低要求',
          },
        ],
        note: '本地模型服务器需另行安装；在所述配置中 Taskyon 本身不运行模型。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**任务记录、设置和附件在你不发送时保存在本地。** 模型调用、浏览器工具或 MCP 服务器会收到传给它的内容。',
          '[限制说明](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md)指出，完全本地运行需要本地模型接口和本地工具两者。清除浏览器数据可能丢失内容，请导出重要资料。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自项目文档和设置。PromptQuorum 未检查该应用的网络流量。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '项目声明的功能',
        content: [
          '**以下均为项目方说法，未经测试。**',
        ],
        items: [
          '**任务树。** 对话分支展开，而非一条记录。',
          '**工具。** 带类型的工具记录参数、结果和错误。',
          '**沙箱代码。** JavaScript 与 Python 工具在隔离环境运行。',
          '**MCP 导入。** 可把 MCP 服务器的工具保存下来。',
          '**嵌入。** 界面可放进其他网页。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**工程师和研究者**：想看清并复用回答背后的步骤。',
          '**开发者**：想编写工具并接入本地服务器。',
          '**集成方**：想在自己的网页里放一个助手。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**默认隐私。** 内容不能外传时，请先选择本地服务商。',
          '**界面语言。** 仓库只提供英文界面文本，没有中文界面。',
          '**服务条款。** 我们没有找到托管服务商的隐私政策或使用条款。',
          '**稳定性。** 部分功能标为实验性，我们均未运行。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[LibreChat](/zh/power-local-llm/librechat-review)',
            '平台': '网页，自托管',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '支持多用户的多服务商聊天',
          },
          {
            '应用': '[Open WebUI](/zh/local-llms/open-webui-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / 自有许可证',
            '主要区别': '常与 Ollama 搭配的聊天界面',
          },
          {
            '应用': '[Agent Zero](/zh/power-local-llm/agent-zero-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '自主智能体框架',
          },
        ],
        note: '请核对各项目现行许可证与条款；均未与 Taskyon 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '不向托管服务发送提示词能用吗？',
            a: '文档称可以，使用兼容 OpenAI 的本地接口即可。调用远程服务的工具仍会向外发送请求。',
          },
          {
            q: '试用需要账号吗？',
            a: '文档描述了内置的受限免费密钥，以及商业版的登录使用。我们两者都没有试过。',
          },
          {
            q: 'Taskyon 支持 MCP 吗？',
            a: '文档介绍了从 MCP 工具列表导入，以及向其他客户端开放 Taskyon 工具的桥接。',
          },
          {
            q: '有命令行版本吗？',
            a: '文档介绍了在终端运行流程的 tycli，在注册了相应工具时可使用本机文件和命令。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Taskyon 以可追溯的方式做面向技术工作的 AI 对话，代码为 MIT 许可、数据本地保存，思路与众不同。需要记住：本地优先说的是工作内容存在哪里，而不是哪个模型在回答；输入机密前请先切换服务商。它适合愿意动手配置的开发者和工程师；想要开箱即用的本地聊天，上面的替代品更省事。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[taskyon.space](https://taskyon.space) 与 [xyntopia.com](https://xyntopia.com)，2026 年 12 月 25 日查阅。',
          '[Xyntopia/taskyon](https://github.com/Xyntopia/taskyon)：README、许可证和 compose 文件。',
          '0.6.1 版的[服务商说明](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md)、[存储](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md)、[限制](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md)和[入门](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md)。',
          '0.6.1 版的 [taskyon_settings.json](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LibreChat 评测](/zh/power-local-llm/librechat-review)：自托管多服务商聊天。',
          '[Open WebUI 评测](/zh/local-llms/open-webui-review)：本地模型的网页界面。',
          '[Agent Zero 评测](/zh/power-local-llm/agent-zero-review)：开源智能体框架。',
          '[本地 AI 软件目录](/zh/directory)：全部收录工具。',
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
    title: 'مراجعة Taskyon: الذكاء الافتراضي مستضاف وليس محليًا',
    seoTitle: 'مراجعة Taskyon: الذكاء الافتراضي مستضاف وليس محليًا',
    intro: '[Taskyon](https://taskyon.space) تطبيق ويب مفتوح المصدر من Xyntopia يحفظ محادثات الذكاء الاصطناعي وتشغيل الأدوات على هيئة شجرة مهام. تستند هذه المراجعة إلى الموقع والمستودع ووثائق الإصدار 0.6.1 (24 أكتوبر 2026) بعد قراءتها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'يصف Taskyon نفسه بأنه محلي أولًا، لكن الإصدار 0.6.1 يختار مسبقًا خدمة الذكاء المستضافة الخاصة به. كيف تنتقل إلى نموذج محلي وأين تُحفظ البيانات.',
    twitterDescription: 'يختار Taskyon 0.6.1 مسبقًا مزوّد ذكاء اصطناعي مستضافًا، ويجب اختيار خادم النماذج المحلي من الإعدادات.',
    audience: 'لمن يريد مساحة عمل ذكية قابلة للتتبع بتخزين محلي ويحتاج إلى معرفة وجهة رسائله قبل كتابة أي شيء خاص.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Taskyon',
    targetKeywords: [
      'مراجعة taskyon',
      'taskyon نموذج محلي',
      'taskyon ollama',
      'وكيل ذكاء اصطناعي taskyon',
      'مساحة عمل ذكاء اصطناعي محلي',
      'taskyon docker',
      'شجرة مهام ذكية',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Taskyon مساحة عمل محلية أولًا للبحث والتصميم واستخدام الأدوات، تسجّل كل خطوة كمهمة في شجرة وتستهدف المستخدمين التقنيين.** **لكن الإصدار 0.6.1 يختار مسبقًا مزوّد المشروع المستضاف لا نموذجًا على حاسوبك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستخدم Taskyon نموذج ذكاء اصطناعي محليًا افتراضيًا؟',
        answer: 'لا. يختار ملف الإعدادات مزوّد Taskyon المستضاف، ووفق هذا الملف تذهب رسائلك إلى share.taskyon.space حتى تختار غيره. ويمكن ضبط خادم محلي متوافق مع OpenAI.',
        bullets: [
          'تُحفظ المهام والملفات محليًا، وفي المتصفح افتراضيًا.',
          'تُذكر Ollama وLM Studio وLocalAI وvLLM كخيارات محلية.',
          'الشيفرة منشورة برخصة MIT.',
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
        label: 'قبل استخدام Taskyon',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Taskyon؟',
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
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'الميزات كما يذكرها المشروع',
        anchor: 'key-features',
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
            text: 'Taskyon مساحة عمل ذكية تحفظ الأسئلة واستدعاءات الأدوات والإجابات في شجرة يمكن فحصها وإعادة استخدامها.',
          },
          {
            type: 'plain-terms',
            text: 'تستخدمه في المتصفح أو تشغّله بنفسك، وتختار خدمة الذكاء التي تجيب، وتفرّع المهام بدل التمرير في محادثة طويلة.',
          },
        ],
        items: [
          'الصيانة: الإصدار 0.6.1 بتاريخ 24 أكتوبر 2026 وآخر تعديل في 25 أكتوبر 2026، وكلاهما خلال ثلاثة أشهر.',
          'الترخيص: MIT، حقوق النشر لشركة Xyntopia LLC.',
          'طرق التشغيل: تطبيق ويب مستضاف، أو خادم تطوير محلي، أو Docker Compose من المستودع.',
          'التكلفة: شيفرة مجانية مع مفتاح مجاني محدود مدمج؛ وتذكر الوثائق تطبيقًا تجاريًا برصيد.',
          'الحالة: المحادثة بين الأقران وإعادة تشغيل المسارات والأدوات المولّدة موصوفة بأنها تجريبية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد المراجعة على المستودع والوثائق كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله، لذا لا تقيّم جودة الإجابات أو السرعة أو الاستقرار.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل استخدام Taskyon',
        content: '**التخزين المحلي والنموذج المحلي أمران منفصلان في Taskyon؛ تحقّق منهما قبل إدخال بيانات خاصة.**',
        items: [
          'ما لا يذكره ملف README: [ملف الإعدادات](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) يختار مزوّد Taskyon المستضاف مسبقًا، و[دليل المزوّدين](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md) يصف مفتاحًا مجانيًا محدودًا مدمجًا له.',
          'النموذج المحلي: الملف المحلي الجاهز يشير إلى المنفذ 8080، ومستخدم Ollama أو LM Studio يغيّر العنوان. وفي المتصفح قد يلزم أن يسمح خادم النماذج بمصدر Taskyon (CORS) حسب [الدليل](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md).',
          'انتبه: وفق [ملاحظات التخزين](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md) لا تُشفَّر المهام والملفات العادية، بينما تُشفَّر مفاتيح المزوّدين وأسرار الأدوات. ويذكر المشروع أنه لم يخضع لتدقيق أمني رسمي.',
          'النسخة المستضافة: مع إعداد الشبكة التلقائي تمر طلبات المزوّدين الخارجيين عبر نفق يوفّره Taskyon، أما النقاط المحلية فتتصل مباشرة.',
          'البدائل: [LibreChat](/ar/power-local-llm/librechat-review) أو [Open WebUI](/ar/local-llms/open-webui-review) لواجهة محادثة مستضافة ذاتيًا، و[Agent Zero](/ar/power-local-llm/agent-zero-review) لوكيل يعمل بنفسه.',
          'ما تضيفه هذه الصفحة: المزوّد الافتراضي وعقبة الإعداد المحلي وحقائق التخزين في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026 من الإصدار 0.6.1. قد يختلف ملف محفوظ أو إصدار لاحق.',
      },
      overview: {
        id: 'what-is',
        title: 'ما هو Taskyon؟',
        content: [
          '**Taskyon برنامج لأتمتة التصميم يقوم على شجرة مهام: أسئلة وأدلة وقرارات وأدوات ومخرجات يمكن فحصها وإعادة استخدامها.** وتقول Xyntopia إنه ليس تطبيق محادثة عامًا آخر.',
          'الهدف المعلن حل مشكلة تقنية مرة بالمحادثة والأدوات ثم إعادة الخطوات أو تعديلها. وما تزال الإعادة الكاملة هدفًا متوسط المدى.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**تفتح التطبيق المستضاف أو تشغّل الشيفرة بنفسك؛ ولم يُنشر تنزيل لسطح المكتب حتى 25 ديسمبر 2026.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الموقع (تطبيق الويب)',
            'طريقة الحصول': '[taskyon.space](https://taskyon.space)',
          },
          {
            'الخيار': 'من المصدر',
            'طريقة الحصول': '[البدء](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md): yarn install ثم yarn dev',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول': 'ملف docker-compose.yml في المستودع',
          },
          {
            'الخيار': 'الشيفرة',
            'طريقة الحصول': '[GitHub](https://github.com/Xyntopia/taskyon)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': 'لم نجد صفحة مستقلة في الموقع',
          },
        ],
        note: 'الإصدار المُراجَع: 0.6.1 المُعدّ في 24 أكتوبر 2026، وأحدث تعديل رأيناه في 25 أكتوبر 2026. يحتوي المستودع إعداد بناء لسطح المكتب (Tauri) دون مثبّت جاهز.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**النسخة المستضافة تحتاج متصفحًا فقط، والتشغيل الذاتي يحتاج بيئة تطوير.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'المستضافة',
            'ما تقوله المصادر': 'متصفح ويب',
          },
          {
            'البند': 'من المصدر',
            'ما تقوله المصادر': 'Node.js 20 فأحدث وYarn 4',
          },
          {
            'البند': 'النموذج المحلي',
            'ما تقوله المصادر': 'خادم متوافق مع OpenAI على حدة',
          },
          {
            'البند': 'قدرات النموذج',
            'ما تقوله المصادر': 'استدعاء الأدوات يعتمد على النموذج',
          },
          {
            'البند': 'الذاكرة والمعالج',
            'ما تقوله المصادر': 'لا حد أدنى منشور',
          },
        ],
        note: 'يُثبَّت خادم النماذج المحلي على حدة؛ وفي الإعدادات الموصوفة لا يشغّل Taskyon النموذج بنفسه.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تبقى المهام والإعدادات والمرفقات في التخزين المحلي ما لم ترسلها.** واستدعاء النموذج أو أداة التصفح أو خادم MCP يتلقى ما يُمرَّر إليه.',
          'تقول [صفحة الحدود](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) إن العمل المحلي بالكامل يتطلب نقطة نموذج محلية وأدوات محلية. وقد يمحو مسح بيانات المتصفح عملك، فصدّر المهم منه.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه النقاط من وثائق المشروع وإعداداته. لم تفحص PromptQuorum حركة الشبكة للتطبيق.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات كما يذكرها المشروع',
        content: [
          '**كل ما يلي من أقوال المشروع ولم يُختبر.**',
        ],
        items: [
          '**أشجار المهام.** تتفرع المحادثات بدل أن تكون سجلًا واحدًا.',
          '**الأدوات.** أدوات محددة الأنواع تسجّل المدخلات والنتائج والأخطاء.',
          '**بيئة معزولة.** أدوات JavaScript وPython تعمل معزولة.',
          '**استيراد MCP.** يمكن حفظ أدوات خادم MCP.',
          '**التضمين.** يمكن وضع الواجهة داخل صفحة ويب أخرى.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المهندسون والباحثون** الذين يريدون رؤية خطوات الإجابة وإعادة استخدامها.',
          '**المطورون** الذين يكتبون أدواتهم ويربطون خادمًا محليًا.',
          '**المدمجون** الذين يريدون مساعدًا داخل موقعهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الخصوصية دون ضبط.** اختر مزوّدًا محليًا أولًا إن لم يجز خروج شيء من الحاسوب.',
          '**لغة الواجهة.** يوفّر المستودع نصوص الواجهة بالإنجليزية فقط دون العربية.',
          '**شروط الخدمة.** لم نجد سياسة خصوصية أو شروطًا للمزوّد المستضاف.',
          '**الاستقرار.** أجزاء عدة تجريبية ولم نشغّل أيًا منها.',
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
            'التطبيق': '[LibreChat](/ar/power-local-llm/librechat-review)',
            'المنصات': 'ويب، استضافة ذاتية',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'محادثة متعددة المزوّدين لعدة مستخدمين',
          },
          {
            'التطبيق': '[Open WebUI](/ar/local-llms/open-webui-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني / رخصة خاصة',
            'الفرق الأساسي': 'واجهة محادثة تُقرن كثيرًا بـ Ollama',
          },
          {
            'التطبيق': '[Agent Zero](/ar/power-local-llm/agent-zero-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'إطار وكلاء مستقلين',
          },
        ],
        note: 'تحقّق من ترخيص كل مشروع وشروطه الحالية؛ لم يُختبر أي منها مقابل Taskyon.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Taskyon دون إرسال رسائل إلى خدمة مستضافة؟',
            a: 'نعم وفق الوثائق، عبر نقطة محلية متوافقة مع OpenAI. أما الأدوات التي تستدعي خدمات بعيدة فتظل ترسل طلباتها.',
          },
          {
            q: 'هل أحتاج حسابًا لتجربته؟',
            a: 'تصف الوثائق مفتاحًا مجانيًا محدودًا مدمجًا إلى جانب استخدام مسجّل في نسخة تجارية. لم نجرّب أيًا منهما.',
          },
          {
            q: 'هل يدعم Taskyon بروتوكول MCP؟',
            a: 'تصف الوثائق استيراد الأدوات من قائمة MCP وجسرًا يتيح أدوات Taskyon لعملاء آخرين.',
          },
          {
            q: 'هل توجد نسخة لسطر الأوامر؟',
            a: 'تصف الوثائق tycli الذي يشغّل المسارات في الطرفية ويمكنه استخدام ملفات الجهاز وأوامره إذا سُجّلت تلك الأدوات.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يقدّم Taskyon طريقة غير معتادة وقابلة للتتبع لمحادثة الذكاء الاصطناعي في العمل التقني، بشيفرة MIT وتخزين محلي. وتذكّر أن «محلي أولًا» يصف مكان حفظ العمل لا النموذج الذي يجيب، فبدّل المزوّد قبل كتابة أي شيء سري. يناسب المطورين والمهندسين المستعدين لضبطه، ومن يريد محادثة محلية جاهزة سيجد البدائل أعلاه أبسط.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[taskyon.space](https://taskyon.space) و[xyntopia.com](https://xyntopia.com)، قُرئا في 25 ديسمبر 2026.',
          '[Xyntopia/taskyon](https://github.com/Xyntopia/taskyon)، ملف README والرخصة وملف compose.',
          '[دليل المزوّدين](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md) و[التخزين](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md) و[الحدود](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md) و[البدء](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md) في الإصدار 0.6.1.',
          'ملف [taskyon_settings.json](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json) في الإصدار 0.6.1.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LibreChat](/ar/power-local-llm/librechat-review): محادثة مستضافة ذاتيًا بعدة مزوّدين.',
          '[مراجعة Open WebUI](/ar/local-llms/open-webui-review): واجهة متصفح للنماذج المحلية.',
          '[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review): إطار وكلاء مفتوح المصدر.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): جميع الأدوات المدرجة.',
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
    title: 'Taskyon 리뷰: 기본 AI 제공자는 로컬이 아닙니다',
    seoTitle: 'Taskyon 리뷰: 기본 AI 제공자는 로컬이 아닙니다',
    intro: '[Taskyon](https://taskyon.space)은 AI 대화와 도구 실행을 작업 트리로 남기는 Xyntopia의 오픈소스 웹 앱입니다. 이 리뷰는 2026년 12월 25일에 확인한 사이트, 저장소, 0.6.1 버전(2026년 10월 24일) 문서를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Taskyon은 로컬 우선을 내세우지만 0.6.1 버전은 자체 호스팅 AI 서비스를 미리 선택합니다. 로컬 모델로 바꾸는 법과 저장 위치를 정리했습니다.',
    twitterDescription: 'Taskyon 0.6.1은 호스팅 AI 제공자를 미리 선택합니다. 로컬 모델 서버는 설정에서 직접 골라야 합니다.',
    audience: '과정을 추적할 수 있고 로컬에 저장하는 AI 작업 공간을 원하며, 민감한 내용을 입력하기 전에 프롬프트가 어디로 가는지 알고 싶은 분을 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Taskyon 리뷰',
    targetKeywords: [
      'taskyon 리뷰',
      'taskyon 로컬 모델',
      'taskyon ollama',
      'taskyon ai 에이전트',
      '로컬 ai 작업 공간',
      'taskyon docker',
      '작업 트리 ai',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Taskyon은 조사, 설계, 도구 사용의 각 단계를 작업 트리에 기록하는 기술 사용자용 로컬 우선 작업 공간입니다.** **다만 0.6.1 버전은 기본으로 내 컴퓨터의 모델이 아니라 프로젝트의 호스팅 제공자를 선택합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Taskyon은 기본으로 로컬 AI 모델을 사용합니까?',
        answer: '아닙니다. 설정 파일이 Taskyon 호스팅 제공자를 미리 선택하므로, 이 파일에 따르면 다른 것을 고르기 전까지 프롬프트는 share.taskyon.space로 전송됩니다. OpenAI 호환 로컬 서버를 설정할 수 있습니다.',
        bullets: [
          '작업 기록과 파일은 로컬, 기본적으로 브라우저에 저장됩니다.',
          '로컬 연결 대상으로 Ollama, LM Studio, LocalAI, vLLM이 언급됩니다.',
          '코드는 MIT 라이선스로 공개됩니다.',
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
        label: 'Taskyon 사용 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Taskyon이란',
        anchor: 'what-is',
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
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '프로젝트가 밝힌 기능',
        anchor: 'key-features',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 항목',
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
            text: 'Taskyon은 질문, 도구 호출, 답변을 다시 보고 재사용할 수 있는 트리로 저장하는 AI 작업 공간입니다.',
          },
          {
            type: 'plain-terms',
            text: '브라우저에서 쓰거나 직접 실행하고, 답할 AI 서비스를 고른 뒤 긴 대화를 넘기는 대신 작업을 가지치기합니다.',
          },
        ],
        items: [
          '유지 관리: 0.6.1 버전은 2026년 10월 24일, 최신 커밋은 10월 25일로 모두 3개월 이내입니다.',
          '라이선스: MIT, 저작권은 Xyntopia LLC입니다.',
          '실행 방법: 호스팅 웹 앱, 로컬 개발 서버, 저장소의 Docker Compose.',
          '비용: 코드는 무료이며 제한된 무료 키를 포함합니다. 문서는 잔액 방식의 상용 앱도 언급합니다.',
          '상태: P2P 대화, 흐름 재실행, 생성 도구는 실험 기능으로 표시됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 25일에 확인한 저장소와 문서에 근거합니다. PromptQuorum은 Taskyon을 실행하지 않았으므로 답변 품질, 속도, 안정성은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Taskyon 사용 전 확인',
        content: '**Taskyon에서 로컬 저장과 로컬 모델은 별개입니다. 민감한 내용을 입력하기 전에 둘 다 확인하십시오.**',
        items: [
          'README에 없는 점: [설정 파일](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json)은 호스팅 Taskyon 제공자를 미리 선택하며, [제공자 안내](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md)는 이를 위한 제한된 무료 키가 포함된다고 설명합니다.',
          '로컬 모델: 기본 로컬 설정은 8080 포트를 가리키므로 Ollama나 LM Studio 사용자는 주소를 바꿔야 합니다. [안내](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md)에 따르면 브라우저에서는 모델 서버가 Taskyon 출처를 허용(CORS)해야 할 수 있습니다.',
          '주의: [저장 안내](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md)에 따르면 일반 작업 기록과 파일은 암호화되지 않고, 제공자 키와 도구 비밀 값은 암호화됩니다. 정식 보안 감사는 받지 않았다고 밝힙니다.',
          '호스팅 버전: 네트워크 설정이 자동이면 외부 제공자는 Taskyon이 제공하는 터널을 거치며, 로컬 대상은 직접 연결됩니다.',
          '대안: 셀프 호스팅 대화 화면은 [LibreChat](/ko/power-local-llm/librechat-review)이나 [Open WebUI](/ko/local-llms/open-webui-review), 스스로 작업하는 에이전트는 [Agent Zero](/ko/power-local-llm/agent-zero-review)가 있습니다.',
          '이 페이지가 더하는 것: 기본 제공자, 로컬 설정의 걸림돌, 저장 방식을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 0.6.1 버전에서 확인했습니다. 저장된 설정이나 이후 버전은 다를 수 있습니다.',
      },
      overview: {
        id: 'what-is',
        title: 'Taskyon이란',
        content: [
          '**Taskyon은 질문, 근거, 결정, 도구, 결과물을 살펴보고 재사용할 수 있는 작업 트리를 중심으로 한 설계 자동화 소프트웨어입니다.** 개발사 Xyntopia는 또 하나의 범용 채팅 앱이 아니라고 설명합니다.',
          '기술 문제를 대화와 도구로 한 번 풀고, 그 단계를 다시 실행하거나 고치는 것이 목표입니다. 완전한 재실행은 중기 목표로 남아 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**호스팅 앱을 브라우저로 열거나 코드를 직접 실행합니다. 2026년 12월 25일 현재 데스크톱 다운로드는 게시되지 않았습니다.**',
        ],
        columns: [
          '방식',
          '받는 곳',
        ],
        rows: [
          {
            '방식': '웹사이트(웹 앱)',
            '받는 곳': '[taskyon.space](https://taskyon.space)',
          },
          {
            '방식': '소스에서',
            '받는 곳': '[시작 안내](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md): yarn install 후 yarn dev',
          },
          {
            '방식': 'Docker',
            '받는 곳': '저장소의 docker-compose.yml',
          },
          {
            '방식': '소스 코드',
            '받는 곳': '[GitHub](https://github.com/Xyntopia/taskyon)',
          },
          {
            '방식': '개인정보 처리방침',
            '받는 곳': '사이트에서 별도 페이지를 찾지 못함',
          },
        ],
        note: '확인한 버전: 0.6.1(2026년 10월 24일 준비). 확인한 최신 커밋은 2026년 10월 25일입니다. 저장소에는 데스크톱(Tauri) 빌드 설정이 있으나 완성된 설치 파일은 없습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**호스팅 버전은 브라우저만 있으면 되고, 직접 실행하려면 개발 환경이 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '호스팅',
            '출처의 설명': '웹 브라우저',
          },
          {
            '항목': '소스 실행',
            '출처의 설명': 'Node.js 20 이상과 Yarn 4',
          },
          {
            '항목': '로컬 모델',
            '출처의 설명': '별도의 OpenAI 호환 서버',
          },
          {
            '항목': '모델 기능',
            '출처의 설명': '도구 호출은 모델에 따라 다름',
          },
          {
            '항목': 'RAM과 GPU',
            '출처의 설명': '최소 사양 미공개',
          },
        ],
        note: '로컬 모델 서버는 따로 설치합니다. 설명된 구성에서 Taskyon이 직접 모델을 실행하지는 않습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**작업 기록, 설정, 첨부 파일은 보내지 않는 한 로컬에 남습니다.** 모델 호출, 브라우저 도구, MCP 서버는 전달받은 내용을 그대로 받습니다.',
          '[제한 사항 문서](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md)는 완전한 로컬 운용에 로컬 모델과 로컬 도구가 모두 필요하다고 설명합니다. 브라우저 데이터를 지우면 작업이 사라질 수 있으니 중요한 것은 내보내십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 내용은 프로젝트 문서와 설정에 근거합니다. PromptQuorum은 앱의 네트워크 통신을 조사하지 않았습니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 밝힌 기능',
        content: [
          '**아래 항목은 모두 프로젝트가 밝힌 내용이며 시험하지 않았습니다.**',
        ],
        items: [
          '**작업 트리.** 대화가 한 줄 기록이 아니라 가지로 나뉩니다.',
          '**도구.** 형식이 정해진 도구가 인수, 결과, 오류를 기록합니다.',
          '**샌드박스.** JavaScript와 Python 도구는 격리되어 실행됩니다.',
          '**MCP 가져오기.** MCP 서버의 도구를 저장할 수 있습니다.',
          '**삽입.** 화면을 다른 웹페이지에 넣을 수 있습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**답의 과정을 보고 재사용하려는** 엔지니어와 연구자.',
          '**도구를 직접 만들고** 로컬 서버를 연결하려는 개발자.',
          '**자신의 웹페이지에** 도우미를 넣으려는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 항목',
        items: [
          '**설정 전 개인정보 보호.** 내용이 밖으로 나가면 안 된다면 먼저 로컬 제공자를 고르십시오.',
          '**화면 언어.** 저장소의 화면 문구는 영어뿐이며 한국어 화면은 없습니다.',
          '**서비스 약관.** 호스팅 제공자의 개인정보 처리방침이나 약관을 찾지 못했습니다.',
          '**안정성.** 여러 부분이 실험 기능이며 저희는 실행하지 않았습니다.',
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
            '앱': '[LibreChat](/ko/power-local-llm/librechat-review)',
            '플랫폼': '웹, 셀프 호스팅',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '여러 사용자를 위한 다중 제공자 대화',
          },
          {
            '앱': '[Open WebUI](/ko/local-llms/open-webui-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / 자체 라이선스',
            '주요 차이': 'Ollama와 자주 함께 쓰는 화면',
          },
          {
            '앱': '[Agent Zero](/ko/power-local-llm/agent-zero-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '자율 에이전트 프레임워크',
          },
        ],
        note: '각 프로젝트의 현재 라이선스와 약관을 확인하십시오. Taskyon과 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '호스팅 서비스로 프롬프트를 보내지 않고 쓸 수 있습니까?',
            a: '문서에 따르면 OpenAI 호환 로컬 대상으로 가능합니다. 원격 서비스를 부르는 도구는 여전히 외부로 요청을 보냅니다.',
          },
          {
            q: '체험하려면 계정이 필요합니까?',
            a: '문서는 포함된 제한 무료 키와 상용 버전의 로그인 사용을 설명합니다. 저희는 둘 다 시험하지 않았습니다.',
          },
          {
            q: 'MCP를 지원합니까?',
            a: 'MCP 도구 목록에서 가져오기와, Taskyon 도구를 다른 클라이언트에 제공하는 연결 기능이 설명되어 있습니다.',
          },
          {
            q: '명령줄 버전이 있습니까?',
            a: '터미널에서 흐름을 실행하는 tycli가 설명되어 있으며, 해당 도구가 등록되면 컴퓨터의 파일과 명령을 쓸 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Taskyon은 기술 작업을 위해 과정을 추적할 수 있는 색다른 형태의 AI 대화 도구로, MIT 코드와 로컬 저장이 특징입니다. 로컬 우선은 작업이 어디에 저장되는지를 뜻할 뿐 어느 모델이 답하는지를 뜻하지 않으므로, 비밀 정보를 입력하기 전에 제공자를 바꾸십시오. 설정을 마다하지 않는 개발자와 엔지니어에게 맞고, 바로 쓰는 로컬 채팅을 원하면 위의 대안이 더 간단합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[taskyon.space](https://taskyon.space)와 [xyntopia.com](https://xyntopia.com), 2026년 12월 25일 확인.',
          '[Xyntopia/taskyon](https://github.com/Xyntopia/taskyon), README, 라이선스, compose 파일.',
          '0.6.1 버전의 [제공자 안내](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/providers-and-models.md), [저장](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/storage-and-security.md), [제한](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/capabilities-and-limits.md), [시작](https://github.com/Xyntopia/taskyon/blob/v0.6.1/public/docs/user/getting-started.md).',
          '0.6.1 버전의 [taskyon_settings.json](https://github.com/Xyntopia/taskyon/blob/v0.6.1/src/assets/taskyon_settings.json).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LibreChat 리뷰](/ko/power-local-llm/librechat-review): 여러 제공자를 지원하는 셀프 호스팅 대화.',
          '[Open WebUI 리뷰](/ko/local-llms/open-webui-review): 로컬 모델용 브라우저 화면.',
          '[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review): 오픈소스 에이전트 프레임워크.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 등록된 모든 도구.',
        ],
      },
    },
  },
}
