// Taskuary Review (ldbumble, local task list built from email, chat and tickets, with agents)
// Slug: taskuary-review. Companion to: openclaw-review, hermes-agent-review, inbox-zero-review.
// Sources (all read 2026-12-25, no hands-on testing): taskuary.com and docs (security, connections, faq), ldbumble/taskuary README,
// docs/PRIVACY.md, SECURITY.md, release v0.5.0.89. Facts file: docs/name-search-facts/taskuary.md.
// Free and open source (MIT), so no currency localisation. No founder badge.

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
    originalSource: 'https://taskuary.com',
    nugget: {"angle": "turns email and chat messages into one task list where AI agents prepare drafts", "fact": "Taskuary is a local app that turns incoming messages into tasks and lets AI agents prepare the work.", "sourceUrl": "https://taskuary.com/", "readDate": "2026-12-25"},
    theme: 'Productivity & Knowledge Tools',
    title: 'Taskuary Review: Email and Chat Become One Task List',
    seoTitle: 'Taskuary Review: Email and Chat Become One Task List',
    intro: '[Taskuary](https://taskuary.com) is a free, open-source app that collects email, chats and tickets into one task list on your own computer, where AI agents investigate and draft. This review rests on the website, documentation, repository and release notes, checked on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Taskuary is a local app that turns email and chat messages into one task list, where AI agents prepare drafts. Platforms, privacy and setup.',
    twitterDescription: 'Taskuary is a local app that turns email and chat messages into one task list, where AI agents prepare drafts. Platforms, privacy and setup.',
    audience: 'Anyone who handles many requests across mail and chat and is willing to review what agents prepare before it is sent.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'taskuary review',
    targetKeywords: [
      'taskuary review',
      'taskuary app',
      'local email task agent',
      'taskuary ollama',
      'taskuary linux',
      'taskuary install',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Taskuary is a local app that turns incoming messages into tasks and lets AI agents prepare the work.** **Its documentation says agents run on Windows and macOS only; on Linux you get the inbox and reports.**',
    quickAnswerTop: {
      en: {
        question: 'Does Taskuary run fully on your own computer?',
        answer: 'The app and its database do. Whether message text leaves depends on the model: the [privacy page](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) says prompts stay on your machine with a local model and go to the provider with a hosted one.',
        bullets: [
          'Connected mail, chat and tracker services are still contacted.',
          'Recognisable credentials are removed from prompts; personal and health data are not.',
          'The app checks GitHub for new versions.',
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
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Taskuary?',
        anchor: 'what-is-taskuary',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'how-it-works',
      },
      {
        label: 'Data Flow and Safety',
        anchor: 'data-and-security',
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
            text: 'Taskuary is a local web app that reads your connected mail and chats, sorts them into tasks and has AI agents draft what you then approve.',
          },
          {
            type: 'plain-terms',
            text: 'It is an inbox that writes your to-do list and prepares answers, while you press the send button.',
          },
        ],
        items: [
          'Maintenance: version 0.5.0.89 was released on 25 December 2026, so no stale-project warning applies.',
          'Stage: pre-1.0; the README says breaking changes are possible until version 1.0.',
          'Licence and price: MIT, free to self-host; a hosted model or coding tool may bill you separately.',
          'Systems: inbox and reports on Windows, macOS and Linux; agents on Windows and macOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on public project material checked on 25 December 2026. PromptQuorum has not run the app.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Taskuary',
        content: '**Decide which AI model will read your messages before you connect a work account.**',
        items: [
          'Triage: the [privacy page](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) says each new message from connected channels is sent to the chosen model.',
          'Agent rights: the same page says a coding agent runs as your user with permissions bypassed and can read the data folder; the [security page](https://taskuary.com/docs/security) describes an isolation wall that keeps agents out of it. Ask the maker which applies to your version.',
          'Installer: the website says no admin rights are needed, while the security page says the installer asks for one admin approval to set up the wall.',
          'WhatsApp: the FAQ says the link is a WhatsApp Web session and that WhatsApp can restrict the linked account.',
          'Alternatives: [OpenClaw](/power-local-llm/openclaw-review), [Hermes Agent](/power-local-llm/hermes-agent-review) and [Inbox Zero](/power-local-llm/inbox-zero-review) cover parts of the same job.',
          'What this page adds: system limits, data flow and the differences between the documents in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-taskuary',
        title: 'What Is Taskuary?',
        content: [
          '**Taskuary aims at the work of reading messages and deciding what to do with them.** It sorts new items into tasks or FYI, attaches follow-ups to the original task and, where allowed, starts an agent on it.',
          'Models can be hosted services such as Anthropic, OpenAI or Gemini, or a local server such as Ollama or LM Studio. Coding tools such as Claude Code and Codex can do agent work.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Get It',
        content: [
          '**There is a Windows installer, a Python package and a Docker setup.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows installer',
            'How to get it': '[TaskuarySetup.exe](https://github.com/ldbumble/taskuary/releases/latest/download/TaskuarySetup.exe), no separate Python needed',
          },
          {
            Option: 'Python 3.10+',
            'How to get it': '`python -m pip install taskuary` / `taskuary`',
          },
          {
            Option: 'Desktop window',
            'How to get it': '`python -m pip install "taskuary[desktop]"`',
          },
          {
            Option: 'Docker',
            'How to get it': '`git clone https://github.com/ldbumble/taskuary` / `docker compose up -d`',
          },
          {
            Option: 'Demo',
            'How to get it': '[taskuary.com/demo](https://taskuary.com/demo/) / `taskuary --demo`',
          },
          {
            Option: 'Website',
            'How to get it': '[taskuary.com](https://taskuary.com)',
          },
          {
            Option: 'Source code',
            'How to get it': '[ldbumble/taskuary](https://github.com/ldbumble/taskuary), MIT',
          },
          {
            Option: 'Privacy page',
            'How to get it': '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)',
          },
        ],
        note: 'On Linux, including Docker, the documentation says agent starts are refused; mail and reports work.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'What It Does',
        content: [
          '**Sorting, drafting and approvals are built around one local database.**',
        ],
        columns: [
          'Topic',
          'What the sources say',
        ],
        rows: [
          {
            Topic: 'Sources',
            'What the sources say': 'Outlook, Gmail, IMAP, Teams, Slack, WhatsApp, trackers and more',
          },
          {
            Topic: 'Triage',
            'What the sources say': 'A model reads each message with its tools switched off',
          },
          {
            Topic: 'Approvals',
            'What the sources say': 'Replies and posts wait for your press, unless you saved a permission',
          },
          {
            Topic: 'Memory',
            'What the sources say': 'LEARNED.md and other operator documents on disk',
          },
          {
            Topic: 'Voice',
            'What the sources say': 'Voice notes and dictation; Local Whisper option',
          },
          {
            Topic: 'Storage',
            'What the sources say': '`~/.taskuary/` with a SQLite database',
          },
        ],
        note: 'No minimum hardware is stated.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Data Flow and Safety',
        content: [
          '**The maker says there is no Taskuary account or server and that the app does not report usage back.** The app listens on `127.0.0.1:7787` unless you change it. Connection secrets are sealed by the operating system where possible and otherwise stored as text.',
          'Messages can carry instructions aimed at the agent. The documentation says unknown senders do not start an agent without your approval, and that no model reliably refuses such text. The website addresses healthcare, legal and finance users, while the [privacy page](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) says Taskuary is not HIPAA-certified and has had no compliance audit.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum did not inspect network traffic or the isolation wall. This is not legal advice.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Windows or Mac users** who want requests from several channels in one list.',
          '**People who already use a coding tool** such as Claude Code or Codex and want it fed with tasks.',
          '**Users of a local model** who want message triage without a hosted AI provider.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**The isolation wall.** It was not examined, and the two documents describe agent access differently.',
          '**Linux agents.** Not available according to the documentation.',
          '**Code signing and hardware needs.** Neither is stated.',
          '**Maker claims.** Testing history and data handling were not independently checked.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[OpenClaw](/power-local-llm/openclaw-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Framework for agent workflows',
          },
          {
            Tool: '[Hermes Agent](/power-local-llm/hermes-agent-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Self-improving personal agent with persistent memory',
          },
          {
            Tool: '[Inbox Zero](/power-local-llm/inbox-zero-review)',
            Platforms: 'Web, desktop, mobile, self-host',
            'Price / license': 'Freemium / AGPL-3.0 plus terms',
            'Key difference': 'Email assistant for Gmail and Outlook',
          },
        ],
        note: 'None of these was compared with Taskuary in use.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Taskuary free?',
            a: 'The code is MIT-licensed and free to self-host. Hosted models and coding tools have their own terms and costs.',
          },
          {
            q: 'Can it use a local model?',
            a: 'Yes, according to the documentation: Ollama or an OpenAI-compatible server such as LM Studio, llama.cpp or vLLM.',
          },
          {
            q: 'Does it send replies on its own?',
            a: 'By default nothing is sent without your approval. Saved permissions and a repository setting can allow some actions to run.',
          },
          {
            q: 'Does it work on Linux?',
            a: 'The inbox and reports do. The documentation says agents do not run there yet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Taskuary is a young, actively released project with broad reach into your accounts. It suits Windows and Mac users who read the security page first, start with a mailbox they can afford to expose and keep approvals on. Connect work or regulated data only after your own review.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Taskuary product page](https://taskuary.com): feature and installer statements, checked 25 December 2026.',
          '[taskuary repository and README](https://github.com/ldbumble/taskuary): install paths, systems and version, checked 25 December 2026.',
          '[Release v0.5.0.89](https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89): downloads and release date, checked 25 December 2026.',
          '[Security documentation](https://taskuary.com/docs/security): agent limits, injection and approvals, checked 25 December 2026.',
          '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md): data flow and compliance statement, checked 25 December 2026.',
          '[SECURITY.md](https://github.com/ldbumble/taskuary/blob/master/SECURITY.md): vulnerability reporting and local security model, checked 25 December 2026.',
          '[Connections documentation](https://taskuary.com/docs/connections): models, voice and connections, checked 25 December 2026.',
          '[FAQ](https://taskuary.com/docs/faq): WhatsApp risk and questions, checked 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenClaw Review](/power-local-llm/openclaw-review): a framework for agent workflows.',
          '[Hermes Agent Review](/power-local-llm/hermes-agent-review): a personal agent with persistent memory.',
          '[Inbox Zero Review](/power-local-llm/inbox-zero-review): an email assistant for Gmail and Outlook.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Taskuary Review: Email and Chat Become One Task List',
      description: 'Taskuary is a local app that turns email and chat messages into one task list, where AI agents prepare drafts. Platforms, privacy and setup.',
      url: 'https://www.promptquorum.com/power-local-llm/taskuary-review',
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
        audienceType: 'People and small teams who want email and chat turned into a local task list with agent drafts',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Taskuary',
        },
        {
          '@type': 'Thing',
          name: 'Personal AI assistant',
        },
        {
          '@type': 'Thing',
          name: 'Email triage',
        },
        {
          '@type': 'Thing',
          name: 'Coding agents',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/taskuary-review',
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
          name: 'Taskuary Review',
          item: 'https://www.promptquorum.com/power-local-llm/taskuary-review',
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
    title: 'Taskuary im Check: E-Mail und Chat als eine Aufgabenliste',
    seoTitle: 'Taskuary im Check: E-Mail und Chat als eine Aufgabenliste',
    intro: '[Taskuary](https://taskuary.com) ist eine kostenlose Open-Source-App, die E-Mails, Chats und Tickets auf Ihrem eigenen Rechner zu einer Aufgabenliste bündelt, in der KI-Agenten recherchieren und Entwürfe schreiben. Grundlage sind Website, Dokumentation, Repository und Release-Hinweise, geprüft am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'Taskuary ist eine lokale App, die E-Mails und Chatnachrichten in eine Aufgabenliste verwandelt, in der KI-Agenten Entwürfe vorbereiten.',
    twitterDescription: 'Taskuary ist eine lokale App, die E-Mails und Chatnachrichten in eine Aufgabenliste verwandelt, in der KI-Agenten Entwürfe vorbereiten.',
    audience: 'Alle, die viele Anfragen aus Mail und Chat bearbeiten und die Arbeit der Agenten vor dem Versand prüfen wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'taskuary test',
    targetKeywords: [
      'taskuary test',
      'taskuary app',
      'lokaler e-mail aufgaben agent',
      'taskuary ollama',
      'taskuary linux',
      'taskuary installieren',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Taskuary ist eine lokale App, die eingehende Nachrichten in Aufgaben verwandelt und KI-Agenten die Arbeit vorbereiten lässt.** **Laut Dokumentation laufen Agenten nur unter Windows und macOS; unter Linux gibt es Posteingang und Berichte.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Taskuary vollständig auf dem eigenen Rechner?',
        answer: 'App und Datenbank ja. Ob Nachrichtentext den Rechner verlässt, hängt vom Modell ab: Laut [Datenschutzseite](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) bleiben Prompts bei lokalem Modell auf dem Rechner und gehen bei gehostetem an den Anbieter.',
        bullets: [
          'Verbundene Mail-, Chat- und Tracker-Dienste werden weiterhin kontaktiert.',
          'Erkennbare Zugangsdaten werden aus Prompts entfernt, personenbezogene und Gesundheitsdaten nicht.',
          'Die App fragt bei GitHub nach neuen Versionen.',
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
        label: 'Was ist Taskuary?',
        anchor: 'what-is-taskuary',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die App tut',
        anchor: 'how-it-works',
      },
      {
        label: 'Datenfluss und Sicherheit',
        anchor: 'data-and-security',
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
            text: 'Taskuary ist eine lokale Web-App, die verbundene Mails und Chats liest, zu Aufgaben sortiert und KI-Agenten Entwürfe erstellen lässt, die Sie freigeben.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Posteingang, der Ihre To-do-Liste schreibt und Antworten vorbereitet; auf Senden drücken Sie.',
          },
        ],
        items: [
          'Pflege: Version 0.5.0.89 erschien am 25. Dezember 2026; eine Veraltet-Warnung ist nicht nötig.',
          'Stadium: vor Version 1.0; laut README sind bis dahin inkompatible Änderungen möglich.',
          'Lizenz und Preis: MIT, kostenlos selbst zu betreiben; gehostete Modelle oder Coding-Werkzeuge können Kosten verursachen.',
          'Systeme: Posteingang und Berichte unter Windows, macOS und Linux; Agenten unter Windows und macOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage ist öffentliches Projektmaterial, geprüft am 25. Dezember 2026. PromptQuorum hat die App nicht ausgeführt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Taskuary installieren',
        content: '**Legen Sie fest, welches KI-Modell Ihre Nachrichten liest, bevor Sie ein Arbeitskonto verbinden.**',
        items: [
          'Sortierung: Laut [Datenschutzseite](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) wird jede neue Nachricht aus verbundenen Kanälen an das gewählte Modell geschickt.',
          'Agentenrechte: Dieselbe Seite sagt, ein Coding-Agent laufe als Ihr Benutzer mit umgangenen Berechtigungen und könne den Datenordner lesen; die [Sicherheitsseite](https://taskuary.com/docs/security) beschreibt eine Abschottung, die Agenten davon fernhält. Klären Sie mit dem Anbieter, was für Ihre Version gilt.',
          'Installer: Die Website sagt, Admin-Rechte seien nicht nötig; laut Sicherheitsseite fragt der Installer einmal nach Admin-Freigabe für die Abschottung.',
          'WhatsApp: Laut FAQ ist die Verbindung eine WhatsApp-Web-Sitzung, und WhatsApp kann das verknüpfte Konto einschränken.',
          'Alternativen: [OpenClaw](/de/power-local-llm/openclaw-review), [Hermes Agent](/de/power-local-llm/hermes-agent-review) und [Inbox Zero](/de/power-local-llm/inbox-zero-review) decken Teile derselben Aufgabe ab.',
          'Was diese Seite ergänzt: Systemgrenzen, Datenfluss und Abweichungen der Dokumente an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-taskuary',
        title: 'Was ist Taskuary?',
        content: [
          '**Taskuary zielt auf die Arbeit, Nachrichten zu lesen und zu entscheiden, was damit geschieht.** Neues wird zu einer Aufgabe oder zur Info, Nachträge werden der ursprünglichen Aufgabe zugeordnet, und wo erlaubt startet ein Agent.',
          'Als Modelle dienen gehostete Dienste wie Anthropic, OpenAI oder Gemini oder ein lokaler Server wie Ollama oder LM Studio. Werkzeuge wie Claude Code und Codex können die Agentenarbeit übernehmen.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Bezugsquelle',
        content: [
          '**Es gibt einen Windows-Installer, ein Python-Paket und ein Docker-Setup.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Windows-Installer',
            'So erhalten Sie es': '[TaskuarySetup.exe](https://github.com/ldbumble/taskuary/releases/latest/download/TaskuarySetup.exe), ohne separates Python',
          },
          {
            Option: 'Python 3.10+',
            'So erhalten Sie es': '`python -m pip install taskuary` / `taskuary`',
          },
          {
            Option: 'Desktop-Fenster',
            'So erhalten Sie es': '`python -m pip install "taskuary[desktop]"`',
          },
          {
            Option: 'Docker',
            'So erhalten Sie es': '`git clone https://github.com/ldbumble/taskuary` / `docker compose up -d`',
          },
          {
            Option: 'Demo',
            'So erhalten Sie es': '[taskuary.com/demo](https://taskuary.com/demo/) / `taskuary --demo`',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[taskuary.com](https://taskuary.com)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[ldbumble/taskuary](https://github.com/ldbumble/taskuary), MIT',
          },
          {
            Option: 'Datenschutzseite',
            'So erhalten Sie es': '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)',
          },
        ],
        note: 'Unter Linux, auch in Docker, werden Agentenstarts laut Dokumentation abgelehnt; Mail und Berichte funktionieren.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Was die App tut',
        content: [
          '**Sortieren, Entwerfen und Freigeben bauen auf einer lokalen Datenbank auf.**',
        ],
        columns: [
          'Thema',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Thema: 'Quellen',
            'Was die Quellen sagen': 'Outlook, Gmail, IMAP, Teams, Slack, WhatsApp, Tracker und mehr',
          },
          {
            Thema: 'Sortierung',
            'Was die Quellen sagen': 'Ein Modell liest jede Nachricht bei abgeschalteten Werkzeugen',
          },
          {
            Thema: 'Freigaben',
            'Was die Quellen sagen': 'Antworten warten auf Ihren Klick, außer bei gespeicherter Erlaubnis',
          },
          {
            Thema: 'Gedächtnis',
            'Was die Quellen sagen': 'LEARNED.md und weitere Dokumente auf der Festplatte',
          },
          {
            Thema: 'Sprache',
            'Was die Quellen sagen': 'Sprachnachrichten und Diktat; Option Local Whisper',
          },
          {
            Thema: 'Speicher',
            'Was die Quellen sagen': '`~/.taskuary/` mit SQLite-Datenbank',
          },
        ],
        note: 'Mindesthardware ist nicht angegeben.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Datenfluss und Sicherheit',
        content: [
          '**Laut Anbieter gibt es weder Taskuary-Konto noch -Server, und die App meldet keine Nutzung zurück.** Sie lauscht auf `127.0.0.1:7787`, sofern Sie das nicht ändern. Zugangsgeheimnisse werden wenn möglich vom Betriebssystem versiegelt, sonst als Text gespeichert.',
          'Nachrichten können Anweisungen an den Agenten enthalten. Laut Dokumentation startet bei unbekannten Absendern kein Agent ohne Ihre Freigabe, und kein Modell lehnt solchen Text verlässlich ab. Die Website spricht Gesundheits-, Rechts- und Finanzbranche an, während die [Datenschutzseite](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) sagt, Taskuary sei nicht HIPAA-zertifiziert und nicht auditiert.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat weder Netzwerkverkehr noch Abschottung untersucht. Dies ist keine Rechtsberatung.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Windows- oder Mac-Nutzer**, die Anfragen aus mehreren Kanälen in einer Liste wollen.',
          '**Wer bereits ein Coding-Werkzeug** wie Claude Code oder Codex nutzt und es mit Aufgaben versorgen will.',
          '**Nutzer eines lokalen Modells**, die Nachrichten ohne gehosteten KI-Anbieter sortieren wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Die Abschottung.** Sie wurde nicht geprüft, und die beiden Dokumente beschreiben den Agentenzugriff unterschiedlich.',
          '**Agenten unter Linux.** Laut Dokumentation nicht verfügbar.',
          '**Code-Signatur und Hardwarebedarf.** Beides ist nicht angegeben.',
          '**Anbieterangaben.** Testhistorie und Datenumgang wurden nicht unabhängig geprüft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'Tool',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            Tool: '[OpenClaw](/de/power-local-llm/openclaw-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Framework für Agenten-Workflows',
          },
          {
            Tool: '[Hermes Agent](/de/power-local-llm/hermes-agent-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Selbstlernender persönlicher Agent mit Gedächtnis',
          },
          {
            Tool: '[Inbox Zero](/de/power-local-llm/inbox-zero-review)',
            Plattformen: 'Web, Desktop, Mobil, Self-Host',
            'Preis / Lizenz': 'Freemium / AGPL-3.0 mit Zusätzen',
            'Wichtigster Unterschied': 'E-Mail-Assistent für Gmail und Outlook',
          },
        ],
        note: 'Keines davon wurde im Betrieb mit Taskuary verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Taskuary kostenlos?',
            a: 'Der Code steht unter MIT-Lizenz und kann kostenlos selbst betrieben werden. Gehostete Modelle und Coding-Werkzeuge haben eigene Bedingungen und Kosten.',
          },
          {
            q: 'Kann es ein lokales Modell nutzen?',
            a: 'Laut Dokumentation ja: Ollama oder ein OpenAI-kompatibler Server wie LM Studio, llama.cpp oder vLLM.',
          },
          {
            q: 'Versendet es selbstständig Antworten?',
            a: 'Standardmäßig geht nichts ohne Ihre Freigabe hinaus. Gespeicherte Erlaubnisse und eine Repository-Einstellung können einzelne Aktionen zulassen.',
          },
          {
            q: 'Läuft es unter Linux?',
            a: 'Posteingang und Berichte ja. Agenten laufen dort laut Dokumentation noch nicht.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Taskuary ist ein junges, aktiv veröffentlichtes Projekt mit weitem Zugriff auf Ihre Konten. Es passt zu Windows- und Mac-Nutzern, die zuerst die Sicherheitsseite lesen, mit einem unkritischen Postfach beginnen und Freigaben eingeschaltet lassen. Arbeits- oder regulierte Daten erst nach eigener Prüfung verbinden.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Taskuary product page](https://taskuary.com): Funktions- und Installer-Angaben, geprüft am 25. Dezember 2026.',
          '[taskuary repository and README](https://github.com/ldbumble/taskuary): Installationswege, Systeme und Version, geprüft am 25. Dezember 2026.',
          '[Release v0.5.0.89](https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89): Downloads und Release-Datum, geprüft am 25. Dezember 2026.',
          '[Security documentation](https://taskuary.com/docs/security): Agentengrenzen, Injection und Freigaben, geprüft am 25. Dezember 2026.',
          '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md): Datenfluss und Compliance-Angabe, geprüft am 25. Dezember 2026.',
          '[SECURITY.md](https://github.com/ldbumble/taskuary/blob/master/SECURITY.md): Schwachstellenmeldung und lokales Sicherheitsmodell, geprüft am 25. Dezember 2026.',
          '[Connections documentation](https://taskuary.com/docs/connections): Modelle, Sprache und Anbindungen, geprüft am 25. Dezember 2026.',
          '[FAQ](https://taskuary.com/docs/faq): WhatsApp-Risiko und Fragen, geprüft am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[OpenClaw im Test der Quellen](/de/power-local-llm/openclaw-review): ein Framework für Agenten-Workflows.',
          '[Hermes Agent im Test der Quellen](/de/power-local-llm/hermes-agent-review): ein persönlicher Agent mit Gedächtnis.',
          '[Inbox Zero im Test der Quellen](/de/power-local-llm/inbox-zero-review): ein E-Mail-Assistent für Gmail und Outlook.',
          '[Verzeichnis lokaler LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Taskuary : e-mails et chats en une seule liste de tâches',
    seoTitle: 'Taskuary : e-mails et chats en une seule liste de tâches',
    intro: '[Taskuary](https://taskuary.com) est une application gratuite et open source qui rassemble e-mails, discussions et tickets en une liste de tâches sur votre ordinateur, où des agents d’IA enquêtent et rédigent. Cet avis repose sur le site, la documentation, le dépôt et les notes de version, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'Taskuary est une appli locale qui transforme e-mails et messages de chat en une liste de tâches où des agents IA préparent des brouillons.',
    twitterDescription: 'Taskuary est une appli locale qui transforme e-mails et messages de chat en une liste de tâches où des agents IA préparent des brouillons.',
    audience: 'Toute personne qui traite beaucoup de demandes par e-mail et messagerie et accepte de relire le travail des agents avant envoi.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis taskuary',
    targetKeywords: [
      'avis taskuary',
      'application taskuary',
      'agent local e-mail tâches',
      'taskuary ollama',
      'taskuary linux',
      'installer taskuary',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Taskuary est une application locale qui transforme les messages entrants en tâches et laisse des agents d’IA préparer le travail.** **Sa documentation indique que les agents tournent seulement sous Windows et macOS ; sous Linux, on a la boîte de réception et les rapports.**',
    quickAnswerTop: {
      fr: {
        question: 'Taskuary fonctionne-t-il entièrement sur votre ordinateur ?',
        answer: 'L’application et sa base, oui. Le sort du texte dépend du modèle : d’après la [page de confidentialité](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md), les requêtes restent sur la machine avec un modèle local et vont au fournisseur avec un modèle hébergé.',
        bullets: [
          'Les services de messagerie et de suivi connectés sont toujours contactés.',
          'Les identifiants reconnaissables sont retirés des requêtes, pas les données personnelles ou de santé.',
          'L’application vérifie sur GitHub l’existence de nouvelles versions.',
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
        label: 'Qu’est-ce que Taskuary ?',
        anchor: 'what-is-taskuary',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait l’application',
        anchor: 'how-it-works',
      },
      {
        label: 'Flux de données et sécurité',
        anchor: 'data-and-security',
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
            text: 'Taskuary est une application web locale qui lit vos messageries connectées, les trie en tâches et fait rédiger par des agents ce que vous approuvez ensuite.',
          },
          {
            type: 'plain-terms',
            text: 'Une boîte de réception qui écrit votre liste de tâches et prépare les réponses ; l’envoi reste à vous.',
          },
        ],
        items: [
          'Maintenance : la version 0.5.0.89 date du 25 décembre 2026 ; aucun avertissement d’abandon ne s’impose.',
          'Stade : avant la version 1.0 ; le README signale que des changements cassants restent possibles.',
          'Licence et prix : MIT, hébergement personnel gratuit ; un modèle hébergé ou un outil de code peut être facturé à part.',
          'Systèmes : boîte et rapports sous Windows, macOS et Linux ; agents sous Windows et macOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sources : documents publics du projet consultés le 25 décembre 2026. PromptQuorum n’a pas exécuté l’application.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Taskuary',
        content: '**Choisissez quel modèle d’IA lira vos messages avant de connecter un compte professionnel.**',
        items: [
          'Tri : d’après la [page de confidentialité](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md), chaque nouveau message des canaux connectés est envoyé au modèle choisi.',
          'Droits des agents : la même page dit qu’un agent de code s’exécute sous votre compte, permissions contournées, et peut lire le dossier de données ; la [page de sécurité](https://taskuary.com/docs/security) décrit une enceinte qui l’en empêche. Demandez à l’éditeur ce qui vaut pour votre version.',
          'Installateur : le site dit qu’aucun droit administrateur n’est requis, la page de sécurité qu’une approbation administrateur est demandée pour mettre en place l’enceinte.',
          'WhatsApp : la FAQ indique que la liaison est une session WhatsApp Web et que WhatsApp peut restreindre le compte lié.',
          'Alternatives : [OpenClaw](/fr/power-local-llm/openclaw-review), [Hermes Agent](/fr/power-local-llm/hermes-agent-review) et [Inbox Zero](/fr/power-local-llm/inbox-zero-review) couvrent une partie du même besoin.',
          'Ce que cette page ajoute : limites par système, flux de données et divergences entre documents au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-taskuary',
        title: 'Qu’est-ce que Taskuary ?',
        content: [
          '**Taskuary vise le travail de lecture des messages et de décision sur la suite.** Il classe chaque arrivée en tâche ou en information, rattache les relances à la tâche d’origine et, si vous l’autorisez, lance un agent.',
          'Les modèles peuvent être des services hébergés comme Anthropic, OpenAI ou Gemini, ou un serveur local comme Ollama ou LM Studio. Des outils comme Claude Code et Codex peuvent faire le travail d’agent.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Où l’obtenir',
        content: [
          '**Il existe un installateur Windows, un paquet Python et une configuration Docker.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Installateur Windows',
            'Comment l’obtenir': '[TaskuarySetup.exe](https://github.com/ldbumble/taskuary/releases/latest/download/TaskuarySetup.exe), sans Python séparé',
          },
          {
            Option: 'Python 3.10+',
            'Comment l’obtenir': '`python -m pip install taskuary` / `taskuary`',
          },
          {
            Option: 'Fenêtre de bureau',
            'Comment l’obtenir': '`python -m pip install "taskuary[desktop]"`',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '`git clone https://github.com/ldbumble/taskuary` / `docker compose up -d`',
          },
          {
            Option: 'Démo',
            'Comment l’obtenir': '[taskuary.com/demo](https://taskuary.com/demo/) / `taskuary --demo`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[taskuary.com](https://taskuary.com)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[ldbumble/taskuary](https://github.com/ldbumble/taskuary), MIT',
          },
          {
            Option: 'Page de confidentialité',
            'Comment l’obtenir': '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)',
          },
        ],
        note: 'Sous Linux, Docker compris, la documentation indique que le lancement d’agents est refusé ; messagerie et rapports fonctionnent.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Ce que fait l’application',
        content: [
          '**Tri, rédaction et approbations reposent sur une base locale.**',
        ],
        columns: [
          'Sujet',
          'Ce que disent les sources',
        ],
        rows: [
          {
            Sujet: 'Sources',
            'Ce que disent les sources': 'Outlook, Gmail, IMAP, Teams, Slack, WhatsApp, suivis et autres',
          },
          {
            Sujet: 'Tri',
            'Ce que disent les sources': 'Un modèle lit chaque message, outils désactivés',
          },
          {
            Sujet: 'Approbations',
            'Ce que disent les sources': 'Les réponses attendent votre clic, sauf permission enregistrée',
          },
          {
            Sujet: 'Mémoire',
            'Ce que disent les sources': 'LEARNED.md et autres documents sur le disque',
          },
          {
            Sujet: 'Voix',
            'Ce que disent les sources': 'Messages vocaux et dictée ; option Local Whisper',
          },
          {
            Sujet: 'Stockage',
            'Ce que disent les sources': '`~/.taskuary/` avec une base SQLite',
          },
        ],
        note: 'Aucune configuration minimale n’est indiquée.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Flux de données et sécurité',
        content: [
          '**Selon l’éditeur, il n’existe ni compte ni serveur Taskuary, et l’application ne remonte pas l’usage.** Elle écoute sur `127.0.0.1:7787` sauf modification. Les secrets de connexion sont scellés par le système quand c’est possible, sinon stockés en clair.',
          'Un message peut contenir des instructions destinées à l’agent. La documentation indique qu’un expéditeur inconnu ne lance pas d’agent sans votre accord et qu’aucun modèle ne refuse ce texte de façon fiable. Le site s’adresse à la santé, au droit et à la finance, tandis que la [page de confidentialité](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) précise que Taskuary n’est pas certifié HIPAA et n’a pas été audité.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a examiné ni le trafic réseau ni l’enceinte. Ceci n’est pas un conseil juridique.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Utilisateurs de Windows ou Mac** voulant réunir les demandes de plusieurs canaux.',
          '**Personnes qui utilisent déjà un outil de code** comme Claude Code ou Codex et veulent l’alimenter en tâches.',
          '**Utilisateurs d’un modèle local** souhaitant trier leurs messages sans fournisseur d’IA hébergé.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**L’enceinte d’isolation.** Non examinée, et les deux documents décrivent différemment l’accès des agents.',
          '**Agents sous Linux.** Indisponibles selon la documentation.',
          '**Signature du code et matériel.** Ni l’un ni l’autre n’est précisé.',
          '**Affirmations de l’éditeur.** L’historique de tests et le traitement des données n’ont pas été vérifiés indépendamment.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives et concurrents',
        columns: [
          'Outil',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[OpenClaw](/fr/power-local-llm/openclaw-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Framework pour les workflows d’agents',
          },
          {
            Outil: '[Hermes Agent](/fr/power-local-llm/hermes-agent-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Agent personnel évolutif à mémoire persistante',
          },
          {
            Outil: '[Inbox Zero](/fr/power-local-llm/inbox-zero-review)',
            Plateformes: 'Web, bureau, mobile, auto-hébergé',
            'Prix / licence': 'Freemium / AGPL-3.0 avec conditions',
            'Différence principale': 'Assistant e-mail pour Gmail et Outlook',
          },
        ],
        note: 'Aucun n’a été comparé à Taskuary à l’usage.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Taskuary est-il gratuit ?',
            a: 'Le code est sous licence MIT et s’héberge gratuitement. Les modèles hébergés et outils de code ont leurs propres conditions et coûts.',
          },
          {
            q: 'Peut-il utiliser un modèle local ?',
            a: 'Oui d’après la documentation : Ollama ou un serveur compatible OpenAI comme LM Studio, llama.cpp ou vLLM.',
          },
          {
            q: 'Envoie-t-il des réponses tout seul ?',
            a: 'Par défaut rien ne part sans votre approbation. Des permissions enregistrées et un réglage de dépôt peuvent autoriser certaines actions.',
          },
          {
            q: 'Fonctionne-t-il sous Linux ?',
            a: 'La boîte et les rapports, oui. La documentation indique que les agents n’y tournent pas encore.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Taskuary est un projet jeune, publié activement, avec un accès large à vos comptes. Il convient aux utilisateurs de Windows et de Mac qui lisent d’abord la page de sécurité, commencent par une boîte peu sensible et gardent les approbations actives. Ne connectez des données professionnelles ou réglementées qu’après votre propre examen.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Taskuary product page](https://taskuary.com): fonctions et installateur, consulté le 25 décembre 2026.',
          '[taskuary repository and README](https://github.com/ldbumble/taskuary): installation, systèmes et version, consulté le 25 décembre 2026.',
          '[Release v0.5.0.89](https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89): téléchargements et date de version, consulté le 25 décembre 2026.',
          '[Security documentation](https://taskuary.com/docs/security): limites des agents, injection et approbations, consulté le 25 décembre 2026.',
          '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md): flux de données et conformité, consulté le 25 décembre 2026.',
          '[SECURITY.md](https://github.com/ldbumble/taskuary/blob/master/SECURITY.md): signalement de failles et modèle de sécurité local, consulté le 25 décembre 2026.',
          '[Connections documentation](https://taskuary.com/docs/connections): modèles, voix et connexions, consulté le 25 décembre 2026.',
          '[FAQ](https://taskuary.com/docs/faq): risque WhatsApp et questions, consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur OpenClaw](/fr/power-local-llm/openclaw-review): un framework pour les workflows d’agents.',
          '[Avis sur Hermes Agent](/fr/power-local-llm/hermes-agent-review): un agent personnel à mémoire persistante.',
          '[Avis sur Inbox Zero](/fr/power-local-llm/inbox-zero-review): un assistant e-mail pour Gmail et Outlook.',
          '[Annuaire des logiciels LLM locaux](/fr/directory): le catalogue complet des outils d’IA locale.',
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
    title: 'Taskuary: correo y chat en una sola lista de tareas',
    seoTitle: 'Taskuary: correo y chat en una sola lista de tareas',
    intro: '[Taskuary](https://taskuary.com) es una aplicación gratuita y de código abierto que reúne correo, chats y tickets en una lista de tareas en tu propio equipo, donde agentes de IA investigan y redactan. Este análisis se basa en la web, la documentación, el repositorio y las notas de versión, consultados el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Taskuary es una app local que convierte correos y mensajes de chat en una lista de tareas donde agentes de IA preparan borradores.',
    twitterDescription: 'Taskuary es una app local que convierte correos y mensajes de chat en una lista de tareas donde agentes de IA preparan borradores.',
    audience: 'Quien gestiona muchas peticiones por correo y chat y está dispuesto a revisar lo que preparan los agentes antes de enviarlo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'taskuary análisis',
    targetKeywords: [
      'taskuary análisis',
      'app taskuary',
      'agente local correo tareas',
      'taskuary ollama',
      'taskuary linux',
      'instalar taskuary',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Taskuary es una aplicación local que convierte los mensajes entrantes en tareas y deja que agentes de IA preparen el trabajo.** **Su documentación dice que los agentes solo funcionan en Windows y macOS; en Linux hay bandeja e informes.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Taskuary por completo en tu equipo?',
        answer: 'La aplicación y su base de datos, sí. Si el texto sale depende del modelo: según la [página de privacidad](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md), con un modelo local los prompts se quedan en el equipo y con uno alojado van al proveedor.',
        bullets: [
          'Los servicios de correo, chat y seguimiento conectados se siguen consultando.',
          'Se eliminan las credenciales reconocibles, no los datos personales o de salud.',
          'La aplicación consulta GitHub para ver si hay versiones nuevas.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Taskuary?',
        anchor: 'what-is-taskuary',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'how-it-works',
      },
      {
        label: 'Flujo de datos y seguridad',
        anchor: 'data-and-security',
      },
      {
        label: 'A quién le sirve',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'Taskuary es una aplicación web local que lee tus correos y chats conectados, los ordena en tareas y hace que agentes redacten lo que luego apruebas.',
          },
          {
            type: 'plain-terms',
            text: 'Una bandeja que escribe tu lista de tareas y prepara respuestas; el botón de enviar lo pulsas tú.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.5.0.89 es del 25 de diciembre de 2026, así que no procede aviso de abandono.',
          'Fase: anterior a la 1.0; el README advierte que puede haber cambios incompatibles.',
          'Licencia y precio: MIT, autoalojamiento gratis; un modelo alojado o una herramienta de código puede cobrarse aparte.',
          'Sistemas: bandeja e informes en Windows, macOS y Linux; agentes en Windows y macOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en material público del proyecto, consultado el 25 de diciembre de 2026. PromptQuorum no ha ejecutado la aplicación.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Taskuary',
        content: '**Decide qué modelo de IA leerá tus mensajes antes de conectar una cuenta de trabajo.**',
        items: [
          'Clasificación: según la [página de privacidad](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md), cada mensaje nuevo de los canales conectados se envía al modelo elegido.',
          'Permisos de los agentes: esa misma página dice que un agente de código se ejecuta con tu usuario, sin pedir permisos, y puede leer la carpeta de datos; la [página de seguridad](https://taskuary.com/docs/security) describe un aislamiento que lo impide. Pregunta al autor cuál rige en tu versión.',
          'Instalador: la web dice que no hacen falta permisos de administrador; la página de seguridad, que pide una aprobación de administrador para montar el aislamiento.',
          'WhatsApp: las preguntas frecuentes indican que es una sesión de WhatsApp Web y que WhatsApp puede restringir la cuenta vinculada.',
          'Alternativas: [OpenClaw](/es/power-local-llm/openclaw-review), [Hermes Agent](/es/power-local-llm/hermes-agent-review) y [Inbox Zero](/es/power-local-llm/inbox-zero-review) cubren parte de la misma tarea.',
          'Lo que aporta esta página: límites por sistema, flujo de datos y diferencias entre documentos juntos.',
        ],
        note: 'Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-taskuary',
        title: '¿Qué es Taskuary?',
        content: [
          '**Taskuary apunta al trabajo de leer mensajes y decidir qué hacer con ellos.** Convierte cada novedad en tarea o en aviso, une los seguimientos a la tarea original y, si lo permites, inicia un agente.',
          'Los modelos pueden ser servicios alojados como Anthropic, OpenAI o Gemini, o un servidor local como Ollama o LM Studio. Herramientas como Claude Code y Codex pueden hacer el trabajo de agente.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Cómo conseguirlo',
        content: [
          '**Hay un instalador para Windows, un paquete de Python y una configuración de Docker.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Instalador de Windows',
            'Cómo conseguirlo': '[TaskuarySetup.exe](https://github.com/ldbumble/taskuary/releases/latest/download/TaskuarySetup.exe), sin instalar Python',
          },
          {
            Opción: 'Python 3.10+',
            'Cómo conseguirlo': '`python -m pip install taskuary` / `taskuary`',
          },
          {
            Opción: 'Ventana de escritorio',
            'Cómo conseguirlo': '`python -m pip install "taskuary[desktop]"`',
          },
          {
            Opción: 'Docker',
            'Cómo conseguirlo': '`git clone https://github.com/ldbumble/taskuary` / `docker compose up -d`',
          },
          {
            Opción: 'Demo',
            'Cómo conseguirlo': '[taskuary.com/demo](https://taskuary.com/demo/) / `taskuary --demo`',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[taskuary.com](https://taskuary.com)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[ldbumble/taskuary](https://github.com/ldbumble/taskuary), MIT',
          },
          {
            Opción: 'Página de privacidad',
            'Cómo conseguirlo': '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)',
          },
        ],
        note: 'En Linux, también con Docker, la documentación indica que no se permite iniciar agentes; correo e informes funcionan.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Qué hace',
        content: [
          '**La clasificación, los borradores y las aprobaciones se apoyan en una base de datos local.**',
        ],
        columns: [
          'Tema',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Tema: 'Fuentes',
            'Lo que dicen las fuentes': 'Outlook, Gmail, IMAP, Teams, Slack, WhatsApp, gestores y más',
          },
          {
            Tema: 'Clasificación',
            'Lo que dicen las fuentes': 'Un modelo lee cada mensaje con las herramientas desactivadas',
          },
          {
            Tema: 'Aprobaciones',
            'Lo que dicen las fuentes': 'Las respuestas esperan tu clic, salvo permiso guardado',
          },
          {
            Tema: 'Memoria',
            'Lo que dicen las fuentes': 'LEARNED.md y otros documentos en disco',
          },
          {
            Tema: 'Voz',
            'Lo que dicen las fuentes': 'Notas de voz y dictado; opción Local Whisper',
          },
          {
            Tema: 'Almacenamiento',
            'Lo que dicen las fuentes': '`~/.taskuary/` con base SQLite',
          },
        ],
        note: 'No se indica hardware mínimo.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Flujo de datos y seguridad',
        content: [
          '**Según el autor, no hay cuenta ni servidor de Taskuary y la aplicación no informa del uso.** Escucha en `127.0.0.1:7787` salvo que lo cambies. Los secretos de conexión los sella el sistema cuando puede; si no, quedan en texto.',
          'Un mensaje puede llevar instrucciones para el agente. La documentación dice que un remitente desconocido no inicia un agente sin tu aprobación y que ningún modelo rechaza de forma fiable ese texto. La web se dirige a sanidad, derecho y finanzas, mientras la [página de privacidad](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) afirma que Taskuary no tiene certificación HIPAA ni auditoría de cumplimiento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no inspeccionó el tráfico de red ni el aislamiento. Esto no es asesoramiento legal.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le sirve',
        items: [
          '**Usuarios de Windows o Mac** que quieren reunir peticiones de varios canales.',
          '**Quienes ya usan una herramienta de código** como Claude Code o Codex y quieren alimentarla con tareas.',
          '**Usuarios de un modelo local** que quieren clasificar mensajes sin proveedor de IA alojado.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**El aislamiento.** No se examinó, y los dos documentos describen de forma distinta el acceso de los agentes.',
          '**Agentes en Linux.** No disponibles según la documentación.',
          '**Firma de código y hardware.** No se indica ninguno.',
          '**Afirmaciones del autor.** El historial de pruebas y el manejo de datos no se comprobaron de forma independiente.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'Herramienta',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[OpenClaw](/es/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Framework para flujos de trabajo de agentes',
          },
          {
            Herramienta: '[Hermes Agent](/es/power-local-llm/hermes-agent-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Agente personal que mejora, con memoria persistente',
          },
          {
            Herramienta: '[Inbox Zero](/es/power-local-llm/inbox-zero-review)',
            Plataformas: 'Web, escritorio, móvil, autoalojado',
            'Precio / licencia': 'Freemium / AGPL-3.0 con condiciones',
            'Diferencia principal': 'Asistente de correo para Gmail y Outlook',
          },
        ],
        note: 'Ninguna se ha comparado con Taskuary en uso.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Taskuary es gratis?',
            a: 'El código tiene licencia MIT y se puede autoalojar gratis. Los modelos alojados y las herramientas de código tienen sus propias condiciones y costes.',
          },
          {
            q: '¿Puede usar un modelo local?',
            a: 'Sí, según la documentación: Ollama o un servidor compatible con OpenAI como LM Studio, llama.cpp o vLLM.',
          },
          {
            q: '¿Envía respuestas por su cuenta?',
            a: 'Por defecto nada sale sin tu aprobación. Los permisos guardados y un ajuste de repositorio pueden permitir algunas acciones.',
          },
          {
            q: '¿Funciona en Linux?',
            a: 'La bandeja y los informes, sí. La documentación dice que los agentes aún no funcionan allí.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Taskuary es un proyecto joven, con versiones frecuentes y un acceso amplio a tus cuentas. Encaja con usuarios de Windows y Mac que lean primero la página de seguridad, empiecen con un buzón poco sensible y mantengan las aprobaciones. Conecta datos de trabajo o regulados solo tras tu propia revisión.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Taskuary product page](https://taskuary.com): funciones e instalador, consultado el 25 de diciembre de 2026.',
          '[taskuary repository and README](https://github.com/ldbumble/taskuary): instalación, sistemas y versión, consultado el 25 de diciembre de 2026.',
          '[Release v0.5.0.89](https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89): descargas y fecha de la versión, consultado el 25 de diciembre de 2026.',
          '[Security documentation](https://taskuary.com/docs/security): límites de agentes, inyección y aprobaciones, consultado el 25 de diciembre de 2026.',
          '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md): flujo de datos y cumplimiento, consultado el 25 de diciembre de 2026.',
          '[SECURITY.md](https://github.com/ldbumble/taskuary/blob/master/SECURITY.md): avisos de vulnerabilidades y modelo de seguridad local, consultado el 25 de diciembre de 2026.',
          '[Connections documentation](https://taskuary.com/docs/connections): modelos, voz y conexiones, consultado el 25 de diciembre de 2026.',
          '[FAQ](https://taskuary.com/docs/faq): riesgo de WhatsApp y preguntas, consultado el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de OpenClaw](/es/power-local-llm/openclaw-review): un framework para flujos de agentes.',
          '[Análisis de Hermes Agent](/es/power-local-llm/hermes-agent-review): un agente personal con memoria persistente.',
          '[Análisis de Inbox Zero](/es/power-local-llm/inbox-zero-review): un asistente de correo para Gmail y Outlook.',
          '[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    title: 'Taskuary: e-mail e chat em uma única lista de tarefas',
    seoTitle: 'Taskuary: e-mail e chat em uma única lista de tarefas',
    intro: 'O [Taskuary](https://taskuary.com) é um app gratuito e de código aberto que reúne e-mails, chats e chamados em uma lista de tarefas no seu próprio computador, onde agentes de IA investigam e redigem. Esta análise se baseia no site, na documentação, no repositório e nas notas de versão, consultados em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'Taskuary é um app local que transforma e-mails e mensagens de chat em uma lista de tarefas em que agentes de IA preparam rascunhos.',
    twitterDescription: 'Taskuary é um app local que transforma e-mails e mensagens de chat em uma lista de tarefas em que agentes de IA preparam rascunhos.',
    audience: 'Quem lida com muitos pedidos por e-mail e chat e aceita revisar o que os agentes preparam antes de enviar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'taskuary análise',
    targetKeywords: [
      'taskuary análise',
      'app taskuary',
      'agente local de e-mail e tarefas',
      'taskuary ollama',
      'taskuary linux',
      'instalar taskuary',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Taskuary é um app local que transforma mensagens recebidas em tarefas e deixa agentes de IA prepararem o trabalho.** **A documentação diz que os agentes rodam só no Windows e no macOS; no Linux há a caixa de entrada e relatórios.**',
    quickAnswerTop: {
      pt: {
        question: 'O Taskuary roda inteiramente no seu computador?',
        answer: 'O app e o banco de dados, sim. Se o texto sai depende do modelo: segundo a [página de privacidade](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md), com modelo local os prompts ficam na máquina e com modelo hospedado vão para o provedor.',
        bullets: [
          'Os serviços de e-mail, chat e tickets conectados continuam sendo acessados.',
          'Credenciais reconhecíveis são removidas, mas dados pessoais ou de saúde não.',
          'O app consulta o GitHub para saber de novas versões.',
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
        label: 'O que é Taskuary?',
        anchor: 'what-is-taskuary',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'how-it-works',
      },
      {
        label: 'Fluxo de dados e segurança',
        anchor: 'data-and-security',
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
        label: 'Alternativas',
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
            text: 'O Taskuary é um app web local que lê e-mails e chats conectados, organiza tudo em tarefas e faz agentes redigirem o que você depois aprova.',
          },
          {
            type: 'plain-terms',
            text: 'Uma caixa de entrada que escreve sua lista de afazeres e prepara respostas; quem aperta enviar é você.',
          },
        ],
        items: [
          'Manutenção: a versão 0.5.0.89 saiu em 25 de dezembro de 2026; não cabe aviso de projeto parado.',
          'Fase: anterior à 1.0; o README avisa que mudanças incompatíveis ainda podem ocorrer.',
          'Licença e preço: MIT, auto-hospedagem gratuita; modelo hospedado ou ferramenta de código pode ser cobrado à parte.',
          'Sistemas: caixa e relatórios no Windows, macOS e Linux; agentes no Windows e macOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em material público do projeto, consultado em 25 de dezembro de 2026. A PromptQuorum não executou o app.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Taskuary',
        content: '**Decida qual modelo de IA vai ler suas mensagens antes de conectar uma conta de trabalho.**',
        items: [
          'Triagem: segundo a [página de privacidade](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md), cada mensagem nova dos canais conectados é enviada ao modelo escolhido.',
          'Permissões dos agentes: a mesma página diz que um agente de código roda como o seu usuário, com permissões ignoradas, e pode ler a pasta de dados; a [página de segurança](https://taskuary.com/docs/security) descreve um isolamento que o impede. Pergunte ao autor o que vale na sua versão.',
          'Instalador: o site diz que não precisa de direitos de administrador; a página de segurança, que pede uma aprovação de administrador para montar o isolamento.',
          'WhatsApp: o FAQ informa que a ligação é uma sessão do WhatsApp Web e que o WhatsApp pode restringir a conta vinculada.',
          'Alternativas: [OpenClaw](/pt/power-local-llm/openclaw-review), [Hermes Agent](/pt/power-local-llm/hermes-agent-review) e [Inbox Zero](/pt/power-local-llm/inbox-zero-review) cobrem parte da mesma tarefa.',
          'O que esta página acrescenta: limites por sistema, fluxo de dados e divergências entre documentos em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-taskuary',
        title: 'O que é Taskuary?',
        content: [
          '**O Taskuary mira o trabalho de ler mensagens e decidir o que fazer com elas.** Cada novidade vira tarefa ou informe, respostas posteriores são ligadas à tarefa original e, se permitido, um agente é iniciado.',
          'Os modelos podem ser serviços hospedados como Anthropic, OpenAI ou Gemini, ou um servidor local como Ollama ou LM Studio. Ferramentas como Claude Code e Codex podem fazer o trabalho de agente.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Como obter',
        content: [
          '**Há um instalador para Windows, um pacote Python e uma configuração Docker.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Instalador do Windows',
            'Como obter': '[TaskuarySetup.exe](https://github.com/ldbumble/taskuary/releases/latest/download/TaskuarySetup.exe), sem instalar Python',
          },
          {
            Opção: 'Python 3.10+',
            'Como obter': '`python -m pip install taskuary` / `taskuary`',
          },
          {
            Opção: 'Janela de desktop',
            'Como obter': '`python -m pip install "taskuary[desktop]"`',
          },
          {
            Opção: 'Docker',
            'Como obter': '`git clone https://github.com/ldbumble/taskuary` / `docker compose up -d`',
          },
          {
            Opção: 'Demo',
            'Como obter': '[taskuary.com/demo](https://taskuary.com/demo/) / `taskuary --demo`',
          },
          {
            Opção: 'Site',
            'Como obter': '[taskuary.com](https://taskuary.com)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[ldbumble/taskuary](https://github.com/ldbumble/taskuary), MIT',
          },
          {
            Opção: 'Página de privacidade',
            'Como obter': '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)',
          },
        ],
        note: 'No Linux, inclusive com Docker, a documentação diz que o início de agentes é recusado; e-mail e relatórios funcionam.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'O que ele faz',
        content: [
          '**Triagem, rascunhos e aprovações se apoiam em um banco de dados local.**',
        ],
        columns: [
          'Tema',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Tema: 'Fontes',
            'O que dizem as fontes': 'Outlook, Gmail, IMAP, Teams, Slack, WhatsApp, rastreadores e outros',
          },
          {
            Tema: 'Triagem',
            'O que dizem as fontes': 'Um modelo lê cada mensagem com as ferramentas desligadas',
          },
          {
            Tema: 'Aprovações',
            'O que dizem as fontes': 'Respostas esperam seu clique, salvo permissão salva',
          },
          {
            Tema: 'Memória',
            'O que dizem as fontes': 'LEARNED.md e outros documentos no disco',
          },
          {
            Tema: 'Voz',
            'O que dizem as fontes': 'Áudios e ditado; opção Local Whisper',
          },
          {
            Tema: 'Armazenamento',
            'O que dizem as fontes': '`~/.taskuary/` com banco SQLite',
          },
        ],
        note: 'Nenhum hardware mínimo é informado.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Fluxo de dados e segurança',
        content: [
          '**Segundo o autor, não há conta nem servidor do Taskuary, e o app não relata o uso.** Ele escuta em `127.0.0.1:7787`, a menos que você mude. Segredos de conexão são selados pelo sistema quando possível; caso contrário ficam em texto.',
          'Uma mensagem pode trazer instruções voltadas ao agente. A documentação diz que um remetente desconhecido não inicia um agente sem sua aprovação e que nenhum modelo recusa esse texto de forma confiável. O site se dirige a saúde, jurídico e finanças, enquanto a [página de privacidade](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) afirma que o Taskuary não tem certificação HIPAA nem auditoria de conformidade.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não inspecionou o tráfego de rede nem o isolamento. Isto não é aconselhamento jurídico.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Windows ou Mac** que querem reunir pedidos de vários canais.',
          '**Quem já usa uma ferramenta de código** como Claude Code ou Codex e quer abastecê-la com tarefas.',
          '**Usuários de modelo local** que querem triar mensagens sem provedor de IA hospedado.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**O isolamento.** Não foi examinado, e os dois documentos descrevem o acesso dos agentes de formas diferentes.',
          '**Agentes no Linux.** Indisponíveis segundo a documentação.',
          '**Assinatura de código e hardware.** Nenhum dos dois é informado.',
          '**Afirmações do autor.** O histórico de testes e o tratamento de dados não foram verificados de forma independente.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'Ferramenta',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[OpenClaw](/pt/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Framework para fluxos de trabalho de agentes',
          },
          {
            Ferramenta: '[Hermes Agent](/pt/power-local-llm/hermes-agent-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Agente pessoal que evolui, com memória persistente',
          },
          {
            Ferramenta: '[Inbox Zero](/pt/power-local-llm/inbox-zero-review)',
            Plataformas: 'Web, desktop, celular, auto-hospedado',
            'Preço / licença': 'Freemium / AGPL-3.0 com termos',
            'Principal diferença': 'Assistente de e-mail para Gmail e Outlook',
          },
        ],
        note: 'Nenhuma foi comparada com o Taskuary em uso.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Taskuary é gratuito?',
            a: 'O código tem licença MIT e pode ser auto-hospedado sem custo. Modelos hospedados e ferramentas de código têm termos e custos próprios.',
          },
          {
            q: 'Ele usa modelo local?',
            a: 'Sim, segundo a documentação: Ollama ou um servidor compatível com OpenAI como LM Studio, llama.cpp ou vLLM.',
          },
          {
            q: 'Ele envia respostas sozinho?',
            a: 'Por padrão nada sai sem sua aprovação. Permissões salvas e um ajuste de repositório podem liberar algumas ações.',
          },
          {
            q: 'Funciona no Linux?',
            a: 'A caixa de entrada e os relatórios, sim. A documentação diz que os agentes ainda não rodam ali.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Taskuary é um projeto jovem, com lançamentos ativos e acesso amplo às suas contas. Serve a usuários de Windows e Mac que leiam antes a página de segurança, comecem com uma caixa pouco sensível e mantenham as aprovações. Conecte dados de trabalho ou regulados só depois da sua própria análise.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Taskuary product page](https://taskuary.com): recursos e instalador, consultado em 25 de dezembro de 2026.',
          '[taskuary repository and README](https://github.com/ldbumble/taskuary): instalação, sistemas e versão, consultado em 25 de dezembro de 2026.',
          '[Release v0.5.0.89](https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89): downloads e data da versão, consultado em 25 de dezembro de 2026.',
          '[Security documentation](https://taskuary.com/docs/security): limites dos agentes, injeção e aprovações, consultado em 25 de dezembro de 2026.',
          '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md): fluxo de dados e conformidade, consultado em 25 de dezembro de 2026.',
          '[SECURITY.md](https://github.com/ldbumble/taskuary/blob/master/SECURITY.md): relato de falhas e modelo de segurança local, consultado em 25 de dezembro de 2026.',
          '[Connections documentation](https://taskuary.com/docs/connections): modelos, voz e conexões, consultado em 25 de dezembro de 2026.',
          '[FAQ](https://taskuary.com/docs/faq): risco no WhatsApp e perguntas, consultado em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do OpenClaw](/pt/power-local-llm/openclaw-review): um framework para fluxos de agentes.',
          '[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review): um agente pessoal com memória persistente.',
          '[Análise do Inbox Zero](/pt/power-local-llm/inbox-zero-review): um assistente de e-mail para Gmail e Outlook.',
          '[Diretório de software LLM local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    title: 'Taskuary：メールとチャットを1つのタスク一覧に',
    seoTitle: 'Taskuary：メールとチャットを1つのタスク一覧に',
    intro: '[Taskuary](https://taskuary.com)は、メール、チャット、チケットを手元のコンピューター上で1つのタスク一覧にまとめ、AIエージェントが調査と下書きを行う無料のオープンソースアプリです。本記事は公式サイト、ドキュメント、リポジトリ、リリースノート（2026年12月25日確認）に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Taskuaryはメールとチャットのメッセージを1つのタスク一覧にまとめるローカルアプリで、AIエージェントが下書きを用意します。',
    twitterDescription: 'Taskuaryはメールとチャットのメッセージを1つのタスク一覧にまとめるローカルアプリで、AIエージェントが下書きを用意します。',
    audience: 'メールやチャットの依頼が多く、送信前にエージェントの成果物を確認する手間をかけられる人向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'taskuary レビュー',
    targetKeywords: [
      'taskuary レビュー',
      'taskuary アプリ',
      'ローカル メール タスク エージェント',
      'taskuary ollama',
      'taskuary linux',
      'taskuary インストール',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Taskuaryは、受信メッセージをタスクに変え、AIエージェントに下準備をさせるローカルアプリです。** **公式文書によると、エージェントが動くのはWindowsとmacOSのみで、Linuxでは受信箱とレポートが使えます。**',
    quickAnswerTop: {
      ja: {
        question: 'Taskuaryはすべて手元のコンピューターで動きますか？',
        answer: 'アプリとデータベースは手元にあります。本文が外に出るかはモデル次第で、[プライバシーページ](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)によると、ローカルモデルならプロンプトは端末内にとどまり、ホスト型なら提供元に送られます。',
        bullets: [
          '接続したメール、チャット、チケットのサービスには引き続きアクセスします。',
          '認識できる認証情報は除去されますが、個人情報や健康情報は除去されません。',
          '新しい版の確認のためGitHubに問い合わせます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイック回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Taskuaryとは',
        anchor: 'what-is-taskuary',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'how-it-works',
      },
      {
        label: 'データの流れと安全性',
        anchor: 'data-and-security',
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
        label: '代替ツールとの比較',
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
            text: 'Taskuaryは、接続したメールやチャットを読んでタスクに仕分け、エージェントの下書きを利用者が承認して送るローカルWebアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'ToDoリストを作り返信を準備する受信箱で、送信ボタンは自分で押します。',
          },
        ],
        items: [
          '保守状況：バージョン0.5.0.89は2026年12月25日公開で、更新停止の警告はありません。',
          '開発段階：1.0未満で、READMEは互換性を壊す変更がありうるとしています。',
          'ライセンスと料金：MITで自己ホストは無料。ホスト型モデルやコーディングツールは別料金の場合があります。',
          '対応OS：受信箱とレポートはWindows、macOS、Linux。エージェントはWindowsとmacOSです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公開資料（2026年12月25日確認）に基づきます。PromptQuorumはアプリを実行していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Taskuaryをインストールする前に',
        content: '**仕事用アカウントをつなぐ前に、どのAIモデルにメッセージを読ませるか決めてください。**',
        items: [
          '仕分け：[プライバシーページ](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)によると、接続した経路の新着メッセージはすべて選んだモデルに送られます。',
          'エージェントの権限：同ページは、コーディングエージェントが権限確認を省いて利用者本人として動き、データフォルダーも読めると説明します。一方[セキュリティページ](https://taskuary.com/docs/security)は、それを防ぐ隔離の仕組みを説明しています。使う版でどちらが当てはまるか開発元に確認してください。',
          'インストーラー：公式サイトは管理者権限不要としますが、セキュリティページは隔離の設定に管理者の承認を1回求めるとしています。',
          'WhatsApp：FAQによると接続はWhatsApp Webのセッションで、WhatsApp側がアカウントを制限する可能性があります。',
          '代替案：[OpenClaw](/ja/power-local-llm/openclaw-review)、[Hermes Agent](/ja/power-local-llm/hermes-agent-review)、[Inbox Zero](/ja/power-local-llm/inbox-zero-review)は同じ作業の一部を担います。',
          'このページの付加情報：OSごとの制限、データの流れ、文書間の違いを1か所にまとめました。',
        ],
        note: '2026年12月25日に確認。日本語の公式文書は確認できなかったため、手順は英語の原文を参照してください。',
      },
      overview: {
        id: 'what-is-taskuary',
        title: 'Taskuaryとは',
        content: [
          '**狙いは、メッセージを読んで対応を決める作業の軽減です。** 新着をタスクか参考情報に分け、追加連絡は元のタスクにまとめ、許可された範囲でエージェントを開始します。',
          'モデルはAnthropic、OpenAI、Geminiなどのホスト型か、OllamaやLM Studioなどのローカルサーバーを使えます。Claude CodeやCodexにエージェント作業を任せることもできます。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '入手方法',
        content: [
          '**Windowsインストーラー、Pythonパッケージ、Docker構成があります。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Windowsインストーラー',
            '入手方法': '[TaskuarySetup.exe](https://github.com/ldbumble/taskuary/releases/latest/download/TaskuarySetup.exe)（Pythonの別途導入は不要）',
          },
          {
            '項目': 'Python 3.10以降',
            '入手方法': '`python -m pip install taskuary` / `taskuary`',
          },
          {
            '項目': 'デスクトップ表示',
            '入手方法': '`python -m pip install "taskuary[desktop]"`',
          },
          {
            '項目': 'Docker',
            '入手方法': '`git clone https://github.com/ldbumble/taskuary` / `docker compose up -d`',
          },
          {
            '項目': 'デモ',
            '入手方法': '[taskuary.com/demo](https://taskuary.com/demo/) / `taskuary --demo`',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[taskuary.com](https://taskuary.com)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[ldbumble/taskuary](https://github.com/ldbumble/taskuary), MIT',
          },
          {
            '項目': 'プライバシーページ',
            '入手方法': '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)',
          },
        ],
        note: 'Linux（Dockerを含む）ではエージェントの起動が拒否されると文書にあります。メールとレポートは使えます。',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'できること',
        content: [
          '**仕分け、下書き、承認は1つのローカルデータベースを基盤にしています。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': '接続先',
            '情報源の記載': 'Outlook、Gmail、IMAP、Teams、Slack、WhatsAppなど',
          },
          {
            '項目': '仕分け',
            '情報源の記載': 'ツールを無効にしたモデルが各メッセージを読む',
          },
          {
            '項目': '承認',
            '情報源の記載': '保存した許可がない限り、返信は承認待ち',
          },
          {
            '項目': '記憶',
            '情報源の記載': 'LEARNED.mdなどの文書をディスクに保存',
          },
          {
            '項目': '音声',
            '情報源の記載': '音声メモと音声入力。Local Whisperも選択可',
          },
          {
            '項目': '保存先',
            '情報源の記載': '`~/.taskuary/`のSQLiteデータベース',
          },
        ],
        note: '最低ハードウェア要件の記載はありません。',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'データの流れと安全性',
        content: [
          '**開発元は、Taskuaryのアカウントもサーバーもなく、利用状況を送信しないとしています。** 設定を変えない限り`127.0.0.1:7787`で待ち受けます。接続用の秘密情報は可能な場合はOSで封印され、できない場合は平文で保存されます。',
          'メッセージにはエージェント向けの指示が紛れ込むことがあります。文書によると、未知の送信者のものは承認なしにエージェントを起動せず、そうした文章を確実に拒否できるモデルはありません。公式サイトは医療、法務、金融向けを掲げる一方、[プライバシーページ](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)はHIPAA認証もコンプライアンス監査も受けていないと明記しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumは通信内容も隔離の仕組みも検査していません。本記事は法的助言ではありません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**WindowsやMacで**複数経路の依頼を1つの一覧にしたい人。',
          '**Claude CodeやCodexをすでに使い**、タスクを流し込みたい人。',
          '**ローカルモデル利用者**で、ホスト型AIを使わず仕分けしたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**隔離の仕組み。** 検証しておらず、2つの文書はエージェントの権限を異なる形で説明しています。',
          '**Linuxのエージェント。** 文書上は利用できません。',
          '**コード署名と必要スペック。** いずれも記載がありません。',
          '**開発元の主張。** テストの経緯やデータの扱いは独自に確認していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '代替ツールとの比較',
        columns: [
          'ツール',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[OpenClaw](/ja/power-local-llm/openclaw-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': '無料／MIT',
            '主な違い': 'エージェントのワークフロー用フレームワーク',
          },
          {
            'ツール': '[Hermes Agent](/ja/power-local-llm/hermes-agent-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': '無料／MIT',
            '主な違い': '記憶を持ち成長する個人向けエージェント',
          },
          {
            'ツール': '[Inbox Zero](/ja/power-local-llm/inbox-zero-review)',
            '対応環境': 'Web、デスクトップ、モバイル、自己ホスト',
            '価格・ライセンス': 'フリーミアム／AGPL-3.0（追加条件あり）',
            '主な違い': 'GmailとOutlook向けのメール補助',
          },
        ],
        note: 'いずれもTaskuaryと実際に使い比べてはいません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Taskuaryは無料ですか？',
            a: 'コードはMITライセンスで、自己ホストは無料です。ホスト型モデルやコーディングツールには各社の条件と費用があります。',
          },
          {
            q: 'ローカルモデルは使えますか？',
            a: '文書によると、Ollamaや、LM Studio、llama.cpp、vLLMなどのOpenAI互換サーバーが使えます。',
          },
          {
            q: '勝手に返信を送りますか？',
            a: '既定では承認なしに送信されません。保存した許可やリポジトリ設定により、一部の操作が自動で実行されることがあります。',
          },
          {
            q: 'Linuxで使えますか？',
            a: '受信箱とレポートは使えます。エージェントはまだ動かないと文書にあります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Taskuaryは、活発に更新されている若いプロジェクトで、アカウントへのアクセス範囲が広いのが特徴です。WindowsかMacの利用者で、まずセキュリティページを読み、影響の小さいメールボックスから始め、承認を有効にしておける人に向きます。仕事や規制対象のデータは自分で確認してから接続してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Taskuary product page](https://taskuary.com): 機能とインストーラーの説明, 2026年12月25日に確認.',
          '[taskuary repository and README](https://github.com/ldbumble/taskuary): 導入方法、対応OS、版, 2026年12月25日に確認.',
          '[Release v0.5.0.89](https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89): ダウンロードと公開日, 2026年12月25日に確認.',
          '[Security documentation](https://taskuary.com/docs/security): エージェントの制限、注入対策、承認, 2026年12月25日に確認.',
          '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md): データの流れとコンプライアンス, 2026年12月25日に確認.',
          '[SECURITY.md](https://github.com/ldbumble/taskuary/blob/master/SECURITY.md): 脆弱性報告とローカル安全モデル, 2026年12月25日に確認.',
          '[Connections documentation](https://taskuary.com/docs/connections): モデル、音声、接続先, 2026年12月25日に確認.',
          '[FAQ](https://taskuary.com/docs/faq): WhatsAppのリスクと質問, 2026年12月25日に確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenClawレビュー](/ja/power-local-llm/openclaw-review): エージェントのワークフロー用フレームワーク。',
          '[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review): 記憶を持つ個人向けエージェント。',
          '[Inbox Zeroレビュー](/ja/power-local-llm/inbox-zero-review): GmailとOutlook向けのメール補助。',
          '[ローカルLLMソフトウェア一覧](/ja/directory): ローカルAIツールの総合カタログ.',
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
    title: 'Taskuary：把邮件和聊天变成一份任务清单',
    seoTitle: 'Taskuary：把邮件和聊天变成一份任务清单',
    intro: '[Taskuary](https://taskuary.com) 是一款免费开源应用，在你自己的电脑上把邮件、聊天和工单汇总成任务清单，由 AI 智能体调查并起草。本文依据官网、文档、仓库和版本说明（2026年12月25日查阅）；PromptQuorum 未安装或测试该应用。',
    metaDescription: 'Taskuary 是本地应用，把邮件和聊天消息整理成一份任务清单，由 AI 代理准备草稿。介绍平台、隐私与设置。',
    twitterDescription: 'Taskuary 是本地应用，把邮件和聊天消息整理成一份任务清单，由 AI 代理准备草稿。介绍平台、隐私与设置。',
    audience: '每天处理大量邮件和聊天请求、愿意在发送前审核智能体结果的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'taskuary 评测',
    targetKeywords: [
      'taskuary 评测',
      'taskuary 应用',
      '本地 邮件 任务 智能体',
      'taskuary ollama',
      'taskuary linux',
      'taskuary 安装',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Taskuary 是一款本地应用，把收到的消息变成任务，并让 AI 智能体做好准备工作。** **官方文档称智能体只能在 Windows 和 macOS 上运行；Linux 上只有收件箱和报告。**',
    quickAnswerTop: {
      zh: {
        question: 'Taskuary 是否完全在你的电脑上运行？',
        answer: '应用和数据库在本地。消息内容是否外传取决于模型：[隐私页面](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)称使用本地模型时提示词留在本机，使用托管模型时会发给服务商。',
        bullets: [
          '已连接的邮件、聊天和工单服务仍会被访问。',
          '可识别的凭据会从提示词中移除，个人和健康信息不会。',
          '应用会向 GitHub 查询新版本。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'Taskuary 是什么',
        anchor: 'what-is-taskuary',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '主要功能',
        anchor: 'how-it-works',
      },
      {
        label: '数据流向与安全',
        anchor: 'data-and-security',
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
        label: '替代方案对比',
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
            text: 'Taskuary 是一款本地网页应用，读取已连接的邮件和聊天、分类成任务，并让智能体起草内容供你审批。',
          },
          {
            type: 'plain-terms',
            text: '它像一个会替你写待办清单、备好回复的收件箱，发送按钮仍由你按。',
          },
        ],
        items: [
          '维护情况：0.5.0.89 版发布于 2026年12月25日，无需停更警告。',
          '阶段：尚未到 1.0，README 提示可能出现不兼容改动。',
          '许可与价格：MIT，可免费自托管；托管模型或编程工具可能另行收费。',
          '系统：收件箱和报告支持 Windows、macOS、Linux；智能体支持 Windows 和 macOS。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据项目公开资料（2026年12月25日查阅）。PromptQuorum 未运行该应用。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Taskuary 之前',
        content: '**连接工作账户前，先决定让哪个 AI 模型读取你的消息。**',
        items: [
          '分类：[隐私页面](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)称，已连接渠道的每条新消息都会发给所选模型。',
          '智能体权限：同一页面称编程智能体以你的用户身份运行、跳过权限确认，并可读取数据文件夹；而[安全页面](https://taskuary.com/docs/security)描述了阻止其访问的隔离机制。请向开发者确认你的版本适用哪一种。',
          '安装程序：官网称无需管理员权限，安全页面则称安装程序会请求一次管理员批准以建立隔离。',
          'WhatsApp：常见问题称该连接是 WhatsApp Web 会话，WhatsApp 可能限制所关联的账户。',
          '替代方案：[OpenClaw](/zh/power-local-llm/openclaw-review)、[Hermes Agent](/zh/power-local-llm/hermes-agent-review) 和 [Inbox Zero](/zh/power-local-llm/inbox-zero-review) 覆盖部分相同工作。',
          '本页补充内容：把系统限制、数据流向和文档差异放在一处。',
        ],
        note: '查阅于 2026年12月25日。',
      },
      overview: {
        id: 'what-is-taskuary',
        title: 'Taskuary 是什么',
        content: [
          '**它针对的是阅读消息并决定如何处理这项工作。** 新消息被分为任务或仅供了解，后续消息归入原任务，在允许的情况下启动智能体。',
          '模型可以是 Anthropic、OpenAI、Gemini 等托管服务，也可以是 Ollama 或 LM Studio 等本地服务器。Claude Code、Codex 等工具可承担智能体工作。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '获取方式',
        content: [
          '**提供 Windows 安装程序、Python 包和 Docker 配置。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Windows 安装程序',
            '获取方式': '[TaskuarySetup.exe](https://github.com/ldbumble/taskuary/releases/latest/download/TaskuarySetup.exe)，无需单独安装 Python',
          },
          {
            '选项': 'Python 3.10+',
            '获取方式': '`python -m pip install taskuary` / `taskuary`',
          },
          {
            '选项': '桌面窗口',
            '获取方式': '`python -m pip install "taskuary[desktop]"`',
          },
          {
            '选项': 'Docker',
            '获取方式': '`git clone https://github.com/ldbumble/taskuary` / `docker compose up -d`',
          },
          {
            '选项': '演示',
            '获取方式': '[taskuary.com/demo](https://taskuary.com/demo/) / `taskuary --demo`',
          },
          {
            '选项': '官网',
            '获取方式': '[taskuary.com](https://taskuary.com)',
          },
          {
            '选项': '源代码',
            '获取方式': '[ldbumble/taskuary](https://github.com/ldbumble/taskuary), MIT',
          },
          {
            '选项': '隐私页面',
            '获取方式': '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)',
          },
        ],
        note: '文档称在 Linux（包括 Docker）上拒绝启动智能体；邮件和报告可用。',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: '主要功能',
        content: [
          '**分类、起草和审批都基于一个本地数据库。**',
        ],
        columns: [
          '主题',
          '来源的说法',
        ],
        rows: [
          {
            '主题': '来源',
            '来源的说法': 'Outlook、Gmail、IMAP、Teams、Slack、WhatsApp、工单系统等',
          },
          {
            '主题': '分类',
            '来源的说法': '模型在禁用工具的状态下阅读每条消息',
          },
          {
            '主题': '审批',
            '来源的说法': '除非保存过许可，回复需你点击确认',
          },
          {
            '主题': '记忆',
            '来源的说法': 'LEARNED.md 等文档保存在磁盘',
          },
          {
            '主题': '语音',
            '来源的说法': '语音消息和听写，可选 Local Whisper',
          },
          {
            '主题': '存储',
            '来源的说法': '`~/.taskuary/` 中的 SQLite 数据库',
          },
        ],
        note: '未说明最低硬件要求。',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: '数据流向与安全',
        content: [
          '**开发者称没有 Taskuary 账户或服务器，应用不回传使用情况。** 除非修改设置，它只监听 `127.0.0.1:7787`。连接密钥在可能时由操作系统加密封存，否则以明文保存。',
          '消息中可能夹带针对智能体的指令。文档称陌生发件人的内容未经你同意不会启动智能体，并且没有模型能可靠拒绝这类文本。官网面向医疗、法律和金融用户，而[隐私页面](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)说明 Taskuary 未获 HIPAA 认证，也未经过合规审计。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未检查网络流量和隔离机制。本文不构成法律建议。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**希望把多个渠道请求汇总到一处的** Windows 或 Mac 用户。',
          '**已在使用 Claude Code 或 Codex**、想把任务交给它们的用户。',
          '**本地模型用户**，希望不借助托管 AI 服务来分类消息。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**隔离机制。** 未经检查，两份文档对智能体访问范围的描述不同。',
          '**Linux 智能体。** 按文档目前不可用。',
          '**代码签名与硬件需求。** 均未说明。',
          '**开发者说法。** 测试历史和数据处理未经独立核实。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '替代方案对比',
        columns: [
          '工具',
          '支持平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[OpenClaw](/zh/power-local-llm/openclaw-review)',
            '支持平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '智能体工作流框架',
          },
          {
            '工具': '[Hermes Agent](/zh/power-local-llm/hermes-agent-review)',
            '支持平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '具备持久记忆、可自我改进的个人智能体',
          },
          {
            '工具': '[Inbox Zero](/zh/power-local-llm/inbox-zero-review)',
            '支持平台': '网页、桌面、移动、自托管',
            '价格 / 许可证': '免费增值 / AGPL-3.0（附加条款）',
            '主要区别': '面向 Gmail 和 Outlook 的邮件助手',
          },
        ],
        note: '以上工具均未与 Taskuary 做过实际使用对比。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Taskuary 免费吗？',
            a: '代码采用 MIT 许可证，可免费自托管。托管模型和编程工具有各自的条款和费用。',
          },
          {
            q: '能使用本地模型吗？',
            a: '按文档可以：Ollama，或 LM Studio、llama.cpp、vLLM 等兼容 OpenAI 的服务器。',
          },
          {
            q: '会自行发送回复吗？',
            a: '默认情况下未经批准不会发送任何内容。已保存的许可和某项仓库设置可能允许部分操作直接执行。',
          },
          {
            q: '能在 Linux 上用吗？',
            a: '收件箱和报告可以。文档称智能体暂时无法运行。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Taskuary 是一个年轻、更新活跃的项目，对你账户的访问范围很广。适合愿意先阅读安全页面、从不敏感的邮箱开始并保持审批开启的 Windows 和 Mac 用户。工作数据或受监管数据请在自行评估后再连接。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Taskuary product page](https://taskuary.com): 功能和安装程序说明, 2026年12月25日查阅.',
          '[taskuary repository and README](https://github.com/ldbumble/taskuary): 安装方式、系统和版本, 2026年12月25日查阅.',
          '[Release v0.5.0.89](https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89): 下载与发布日期, 2026年12月25日查阅.',
          '[Security documentation](https://taskuary.com/docs/security): 智能体限制、注入防护和审批, 2026年12月25日查阅.',
          '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md): 数据流向与合规说明, 2026年12月25日查阅.',
          '[SECURITY.md](https://github.com/ldbumble/taskuary/blob/master/SECURITY.md): 漏洞报告与本地安全模型, 2026年12月25日查阅.',
          '[Connections documentation](https://taskuary.com/docs/connections): 模型、语音和连接, 2026年12月25日查阅.',
          '[FAQ](https://taskuary.com/docs/faq): WhatsApp 风险与问题, 2026年12月25日查阅.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[OpenClaw 评测](/zh/power-local-llm/openclaw-review): 智能体工作流框架。',
          '[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review): 带持久记忆的个人智能体。',
          '[Inbox Zero 评测](/zh/power-local-llm/inbox-zero-review): 面向 Gmail 和 Outlook 的邮件助手。',
          '[本地 LLM 软件目录](/zh/directory): 本地 AI 工具完整目录.',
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
    title: 'Taskuary: البريد والدردشة في قائمة مهام واحدة',
    seoTitle: 'Taskuary: البريد والدردشة في قائمة مهام واحدة',
    intro: '[Taskuary](https://taskuary.com) تطبيق مجاني مفتوح المصدر يجمع البريد والمحادثات والتذاكر في قائمة مهام على حاسوبك، حيث يبحث وكلاء الذكاء الاصطناعي ويعدّون المسودات. تستند هذه المراجعة إلى الموقع والوثائق والمستودع وملاحظات الإصدار كما اطُّلع عليها في 25 ديسمبر 2026؛ ولم تثبّته PromptQuorum ولم تختبره.',
    metaDescription: 'Taskuary تطبيق محلي يحوّل رسائل البريد والدردشة إلى قائمة مهام واحدة يجهّز فيها وكلاء الذكاء الاصطناعي المسودات.',
    twitterDescription: 'Taskuary تطبيق محلي يحوّل رسائل البريد والدردشة إلى قائمة مهام واحدة يجهّز فيها وكلاء الذكاء الاصطناعي المسودات.',
    audience: 'كل من يتعامل مع طلبات كثيرة عبر البريد والمحادثة ومستعد لمراجعة ما يعدّه الوكلاء قبل إرساله.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة taskuary',
    targetKeywords: [
      'مراجعة taskuary',
      'تطبيق taskuary',
      'وكيل محلي للبريد والمهام',
      'taskuary ollama',
      'taskuary linux',
      'تثبيت taskuary',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Taskuary تطبيق محلي يحوّل الرسائل الواردة إلى مهام ويترك لوكلاء الذكاء الاصطناعي تجهيز العمل.** **وتقول وثائقه إن الوكلاء يعملون على Windows وmacOS فقط، وعلى Linux يتوفر صندوق الوارد والتقارير.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Taskuary بالكامل على حاسوبك؟',
        answer: 'التطبيق وقاعدة البيانات نعم. أما خروج النص فيتوقف على النموذج: تذكر [صفحة الخصوصية](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) أن الطلبات تبقى على جهازك مع نموذج محلي وتُرسل إلى المزود مع نموذج مستضاف.',
        bullets: [
          'يستمر الاتصال بخدمات البريد والمحادثة والتتبع المتصلة.',
          'تُزال بيانات الاعتماد المعروفة الشكل، لا البيانات الشخصية أو الصحية.',
          'يسأل التطبيق GitHub عن الإصدارات الجديدة.',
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
        label: 'ما هو Taskuary؟',
        anchor: 'what-is-taskuary',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'how-it-works',
      },
      {
        label: 'تدفق البيانات والأمان',
        anchor: 'data-and-security',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نستطع التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'البدائل والمنافسون',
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
            text: 'Taskuary تطبيق ويب محلي يقرأ بريدك ومحادثاتك المتصلة ويرتبها في مهام ويجعل الوكلاء يعدّون ما توافق عليه أنت.',
          },
          {
            type: 'plain-terms',
            text: 'صندوق وارد يكتب قائمة مهامك ويجهّز الردود، وأنت من يضغط زر الإرسال.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.5.0.89 في 25 ديسمبر 2026، فلا حاجة إلى تحذير من توقف المشروع.',
          'المرحلة: قبل الإصدار 1.0، ويشير README إلى احتمال تغييرات غير متوافقة.',
          'الترخيص والسعر: MIT، والاستضافة الذاتية مجانية، وقد تُحتسب تكلفة للنماذج المستضافة أو أدوات البرمجة.',
          'الأنظمة: الوارد والتقارير على Windows وmacOS وLinux، والوكلاء على Windows وmacOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يستند إلى مواد المشروع العامة كما اطُّلع عليها في 25 ديسمبر 2026. لم تشغّل PromptQuorum التطبيق.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Taskuary',
        content: '**قرّر أي نموذج ذكاء اصطناعي سيقرأ رسائلك قبل ربط حساب عمل.**',
        items: [
          'الفرز: تذكر [صفحة الخصوصية](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) أن كل رسالة جديدة من القنوات المتصلة تُرسل إلى النموذج المختار.',
          'صلاحيات الوكلاء: تقول الصفحة نفسها إن وكيل البرمجة يعمل بحساب المستخدم مع تجاوز الأذونات ويمكنه قراءة مجلد البيانات، بينما تصف [صفحة الأمان](https://taskuary.com/docs/security) عزلًا يمنعه منه. اسأل المطور أيهما ينطبق على إصدارك.',
          'المثبّت: يقول الموقع إن صلاحيات المسؤول غير مطلوبة، وتقول صفحة الأمان إن المثبّت يطلب موافقة مسؤول واحدة لإعداد العزل.',
          'WhatsApp: تذكر الأسئلة الشائعة أن الربط جلسة WhatsApp Web وأن WhatsApp قد يقيّد الحساب المرتبط.',
          'البدائل: تغطي [OpenClaw](/ar/power-local-llm/openclaw-review) و[Hermes Agent](/ar/power-local-llm/hermes-agent-review) و[Inbox Zero](/ar/power-local-llm/inbox-zero-review) أجزاءً من المهمة نفسها.',
          'ما تضيفه هذه الصفحة: حدود الأنظمة وتدفق البيانات واختلافات الوثائق في مكان واحد.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-taskuary',
        title: 'ما هو Taskuary؟',
        content: [
          '**يستهدف Taskuary عمل قراءة الرسائل وتقرير ما يجب فعله بها.** يصنف كل جديد كمهمة أو للعلم، ويضم المتابعات إلى المهمة الأصلية، ويشغّل وكيلًا حيث يُسمح بذلك.',
          'يمكن أن تكون النماذج خدمات مستضافة مثل Anthropic أو OpenAI أو Gemini، أو خادمًا محليًا مثل Ollama أو LM Studio. ويمكن لأدوات مثل Claude Code وCodex تنفيذ عمل الوكيل.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'طرق الحصول عليه',
        content: [
          '**يتوفر مثبّت لنظام Windows وحزمة Python وإعداد Docker.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'مثبّت Windows',
            'طريقة الحصول عليه': '[TaskuarySetup.exe](https://github.com/ldbumble/taskuary/releases/latest/download/TaskuarySetup.exe) دون تثبيت Python منفصلًا',
          },
          {
            'الخيار': 'Python 3.10+',
            'طريقة الحصول عليه': '`python -m pip install taskuary` / `taskuary`',
          },
          {
            'الخيار': 'نافذة سطح المكتب',
            'طريقة الحصول عليه': '`python -m pip install "taskuary[desktop]"`',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول عليه': '`git clone https://github.com/ldbumble/taskuary` / `docker compose up -d`',
          },
          {
            'الخيار': 'نسخة تجريبية',
            'طريقة الحصول عليه': '[taskuary.com/demo](https://taskuary.com/demo/) / `taskuary --demo`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[taskuary.com](https://taskuary.com)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[ldbumble/taskuary](https://github.com/ldbumble/taskuary), MIT',
          },
          {
            'الخيار': 'صفحة الخصوصية',
            'طريقة الحصول عليه': '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)',
          },
        ],
        note: 'تقول الوثائق إن تشغيل الوكلاء يُرفض على Linux بما في ذلك Docker، بينما يعمل البريد والتقارير.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'ماذا يفعل',
        content: [
          '**يقوم الفرز والمسودات والموافقات على قاعدة بيانات محلية واحدة.**',
        ],
        columns: [
          'الموضوع',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'الموضوع': 'المصادر',
            'ما تقوله المصادر': 'Outlook وGmail وIMAP وTeams وSlack وWhatsApp وأدوات التتبع وغيرها',
          },
          {
            'الموضوع': 'الفرز',
            'ما تقوله المصادر': 'نموذج يقرأ كل رسالة والأدوات معطلة',
          },
          {
            'الموضوع': 'الموافقات',
            'ما تقوله المصادر': 'تنتظر الردود ضغطك ما لم تحفظ إذنًا',
          },
          {
            'الموضوع': 'الذاكرة',
            'ما تقوله المصادر': 'LEARNED.md ومستندات أخرى على القرص',
          },
          {
            'الموضوع': 'الصوت',
            'ما تقوله المصادر': 'رسائل صوتية وإملاء، مع خيار Local Whisper',
          },
          {
            'الموضوع': 'التخزين',
            'ما تقوله المصادر': '`~/.taskuary/` بقاعدة SQLite',
          },
        ],
        note: 'لا يُذكر حد أدنى للعتاد.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'تدفق البيانات والأمان',
        content: [
          '**يقول المطور إنه لا يوجد حساب ولا خادم لـ Taskuary وإن التطبيق لا يبلّغ عن الاستخدام.** يستمع على `127.0.0.1:7787` ما لم تغيّر ذلك. تُختم أسرار الاتصال بنظام التشغيل حيث أمكن، وإلا تُحفظ نصًا.',
          'قد تحمل الرسائل تعليمات موجهة إلى الوكيل. تقول الوثائق إن المرسل المجهول لا يشغّل وكيلًا دون موافقتك وإنه لا يوجد نموذج يرفض مثل هذا النص بشكل موثوق. يخاطب الموقع قطاعات الصحة والقانون والمال، بينما تنص [صفحة الخصوصية](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md) على أن Taskuary غير معتمد وفق HIPAA ولم يخضع لتدقيق امتثال.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تفحص PromptQuorum حركة الشبكة ولا العزل. وهذا ليس استشارة قانونية.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Windows أو Mac** الذين يريدون جمع طلبات عدة قنوات في قائمة.',
          '**من يستخدم أداة برمجة** مثل Claude Code أو Codex ويريد تزويدها بالمهام.',
          '**مستخدمو النماذج المحلية** الراغبون في فرز الرسائل دون مزود ذكاء اصطناعي مستضاف.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نستطع التحقق منه',
        items: [
          '**العزل.** لم يُفحص، وتصف الوثيقتان وصول الوكلاء بشكل مختلف.',
          '**الوكلاء على Linux.** غير متاحين وفق الوثائق.',
          '**توقيع الشيفرة ومتطلبات العتاد.** لا يُذكر أي منهما.',
          '**أقوال المطور.** لم يُتحقق بشكل مستقل من سجل الاختبار ولا من التعامل مع البيانات.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل والمنافسون',
        columns: [
          'الأداة',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[OpenClaw](/ar/power-local-llm/openclaw-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إطار لسير عمل الوكلاء',
          },
          {
            'الأداة': '[Hermes Agent](/ar/power-local-llm/hermes-agent-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'وكيل شخصي يتحسن ذاتيًا بذاكرة دائمة',
          },
          {
            'الأداة': '[Inbox Zero](/ar/power-local-llm/inbox-zero-review)',
            'المنصات': 'ويب وسطح مكتب وجوال واستضافة ذاتية',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / AGPL-3.0 بشروط إضافية',
            'الفرق الرئيسي': 'مساعد بريد لـ Gmail وOutlook',
          },
        ],
        note: 'لم يُقارَن أي منها مع Taskuary أثناء الاستخدام.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Taskuary مجاني؟',
            a: 'الشيفرة برخصة MIT ويمكن استضافتها ذاتيًا مجانًا. وللنماذج المستضافة وأدوات البرمجة شروطها وتكاليفها.',
          },
          {
            q: 'هل يستخدم نموذجًا محليًا؟',
            a: 'نعم وفق الوثائق: Ollama أو خادم متوافق مع OpenAI مثل LM Studio أو llama.cpp أو vLLM.',
          },
          {
            q: 'هل يرسل الردود من تلقاء نفسه؟',
            a: 'افتراضيًا لا يُرسل شيء دون موافقتك. وقد تسمح الأذونات المحفوظة وإعداد للمستودع بتنفيذ بعض الإجراءات.',
          },
          {
            q: 'هل يعمل على Linux؟',
            a: 'الوارد والتقارير نعم. وتقول الوثائق إن الوكلاء لا يعملون هناك بعد.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Taskuary مشروع حديث بإصدارات نشطة وله وصول واسع إلى حساباتك. يناسب مستخدمي Windows وMac الذين يقرؤون صفحة الأمان أولًا ويبدؤون بصندوق بريد قليل الحساسية ويبقون الموافقات مفعّلة. لا تربط بيانات العمل أو البيانات المنظمة إلا بعد مراجعتك الخاصة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Taskuary product page](https://taskuary.com): الميزات والمثبّت, اطُّلع عليه في 25 ديسمبر 2026.',
          '[taskuary repository and README](https://github.com/ldbumble/taskuary): طرق التثبيت والأنظمة والإصدار, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Release v0.5.0.89](https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89): التنزيلات وتاريخ الإصدار, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Security documentation](https://taskuary.com/docs/security): حدود الوكلاء والحقن والموافقات, اطُّلع عليه في 25 ديسمبر 2026.',
          '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md): تدفق البيانات والامتثال, اطُّلع عليه في 25 ديسمبر 2026.',
          '[SECURITY.md](https://github.com/ldbumble/taskuary/blob/master/SECURITY.md): الإبلاغ عن الثغرات ونموذج الأمان المحلي, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Connections documentation](https://taskuary.com/docs/connections): النماذج والصوت والاتصالات, اطُّلع عليه في 25 ديسمبر 2026.',
          '[FAQ](https://taskuary.com/docs/faq): مخاطر WhatsApp والأسئلة, اطُّلع عليه في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review): إطار لسير عمل الوكلاء.',
          '[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review): وكيل شخصي بذاكرة دائمة.',
          '[مراجعة Inbox Zero](/ar/power-local-llm/inbox-zero-review): مساعد بريد لـ Gmail وOutlook.',
          '[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Taskuary: 이메일과 채팅을 하나의 할 일 목록으로',
    seoTitle: 'Taskuary: 이메일과 채팅을 하나의 할 일 목록으로',
    intro: '[Taskuary](https://taskuary.com)는 이메일, 채팅, 티켓을 내 컴퓨터의 작업 목록 하나로 모으고 AI 에이전트가 조사하고 초안을 쓰는 무료 오픈소스 앱입니다. 이 글은 웹사이트, 문서, 저장소, 릴리스 노트(2026년 12월 25일 확인)를 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Taskuary는 이메일과 채팅 메시지를 하나의 할 일 목록으로 바꾸고 AI 에이전트가 초안을 준비하는 로컬 앱입니다. 플랫폼과 개인정보를 다룹니다.',
    twitterDescription: 'Taskuary는 이메일과 채팅 메시지를 하나의 할 일 목록으로 바꾸고 AI 에이전트가 초안을 준비하는 로컬 앱입니다. 플랫폼과 개인정보를 다룹니다.',
    audience: '메일과 채팅 요청이 많고, 에이전트가 만든 결과를 보내기 전에 검토할 의향이 있는 분에게 맞습니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'taskuary 리뷰',
    targetKeywords: [
      'taskuary 리뷰',
      'taskuary 앱',
      '로컬 이메일 작업 에이전트',
      'taskuary ollama',
      'taskuary linux',
      'taskuary 설치',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Taskuary는 받은 메시지를 작업으로 바꾸고 AI 에이전트가 일을 준비하게 하는 로컬 앱입니다.** **공식 문서에 따르면 에이전트는 Windows와 macOS에서만 실행되며, Linux에서는 받은편지함과 보고서를 쓸 수 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Taskuary는 전부 내 컴퓨터에서 실행됩니까?',
        answer: '앱과 데이터베이스는 내 컴퓨터에 있습니다. 내용이 밖으로 나가는지는 모델에 달려 있습니다. [개인정보 페이지](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)에 따르면 로컬 모델이면 프롬프트가 기기에 남고, 호스팅 모델이면 제공업체로 전송됩니다.',
        bullets: [
          '연결한 메일, 채팅, 트래커 서비스에는 계속 접속합니다.',
          '식별 가능한 인증 정보는 제거되지만 개인정보와 건강정보는 제거되지 않습니다.',
          '새 버전 확인을 위해 GitHub에 요청합니다.',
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
        label: 'Taskuary란',
        anchor: 'what-is-taskuary',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'how-it-works',
      },
      {
        label: '데이터 흐름과 안전',
        anchor: 'data-and-security',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 점',
        anchor: 'who-should-not-use',
      },
      {
        label: '대안 비교',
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
            text: 'Taskuary는 연결한 메일과 채팅을 읽어 작업으로 분류하고, 에이전트 초안을 사용자가 승인하는 로컬 웹 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '할 일 목록을 대신 쓰고 답장을 준비해 두는 받은편지함이며, 보내기는 직접 누릅니다.',
          },
        ],
        items: [
          '유지보수: 0.5.0.89 버전이 2026년 12월 25일에 나와 방치 경고 대상이 아닙니다.',
          '단계: 1.0 이전이며 README는 호환성이 깨지는 변경이 있을 수 있다고 안내합니다.',
          '라이선스와 가격: MIT이며 직접 호스팅은 무료입니다. 호스팅 모델이나 코딩 도구는 별도 요금이 들 수 있습니다.',
          '운영체제: 받은편지함과 보고서는 Windows, macOS, Linux, 에이전트는 Windows와 macOS입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공개 자료(2026년 12월 25일 확인)를 근거로 합니다. PromptQuorum은 앱을 실행하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Taskuary 설치 전에 확인할 점',
        content: '**업무 계정을 연결하기 전에 어떤 AI 모델이 메시지를 읽을지 정하십시오.**',
        items: [
          '분류: [개인정보 페이지](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)에 따르면 연결한 채널의 새 메시지는 모두 선택한 모델로 전송됩니다.',
          '에이전트 권한: 같은 페이지는 코딩 에이전트가 권한 확인을 건너뛰고 사용자 계정으로 실행되며 데이터 폴더를 읽을 수 있다고 하지만, [보안 페이지](https://taskuary.com/docs/security)는 이를 막는 격리 장치를 설명합니다. 사용하는 버전에 어느 쪽이 해당하는지 개발자에게 확인하십시오.',
          '설치 프로그램: 웹사이트는 관리자 권한이 필요 없다고 하지만 보안 페이지는 격리 설정을 위해 관리자 승인을 한 번 요청한다고 합니다.',
          'WhatsApp: FAQ에 따르면 연결은 WhatsApp Web 세션이며 WhatsApp이 연결 계정을 제한할 수 있습니다.',
          '대안: [OpenClaw](/ko/power-local-llm/openclaw-review), [Hermes Agent](/ko/power-local-llm/hermes-agent-review), [Inbox Zero](/ko/power-local-llm/inbox-zero-review)는 같은 일의 일부를 담당합니다.',
          '이 페이지의 추가 정보: 운영체제별 제한, 데이터 흐름, 문서 간 차이를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 한국어 공식 문서는 확인하지 못했으므로 절차는 영어 원문을 보십시오.',
      },
      overview: {
        id: 'what-is-taskuary',
        title: 'Taskuary란',
        content: [
          '**메시지를 읽고 어떻게 처리할지 정하는 일을 덜어 주려는 도구입니다.** 새 항목을 작업 또는 참고로 나누고 후속 메시지는 원래 작업에 붙이며, 허용된 경우 에이전트를 시작합니다.',
          '모델은 Anthropic, OpenAI, Gemini 같은 호스팅 서비스나 Ollama, LM Studio 같은 로컬 서버를 쓸 수 있습니다. Claude Code와 Codex 같은 도구가 에이전트 작업을 맡을 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '설치 방법',
        content: [
          '**Windows 설치 프로그램, Python 패키지, Docker 구성이 있습니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': 'Windows 설치 프로그램',
            '설치 방법': '[TaskuarySetup.exe](https://github.com/ldbumble/taskuary/releases/latest/download/TaskuarySetup.exe), Python 별도 설치 불필요',
          },
          {
            '항목': 'Python 3.10 이상',
            '설치 방법': '`python -m pip install taskuary` / `taskuary`',
          },
          {
            '항목': '데스크톱 창',
            '설치 방법': '`python -m pip install "taskuary[desktop]"`',
          },
          {
            '항목': 'Docker',
            '설치 방법': '`git clone https://github.com/ldbumble/taskuary` / `docker compose up -d`',
          },
          {
            '항목': '데모',
            '설치 방법': '[taskuary.com/demo](https://taskuary.com/demo/) / `taskuary --demo`',
          },
          {
            '항목': '웹사이트',
            '설치 방법': '[taskuary.com](https://taskuary.com)',
          },
          {
            '항목': '소스 코드',
            '설치 방법': '[ldbumble/taskuary](https://github.com/ldbumble/taskuary), MIT',
          },
          {
            '항목': '개인정보 페이지',
            '설치 방법': '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)',
          },
        ],
        note: '문서에 따르면 Docker를 포함한 Linux에서는 에이전트 시작이 거부되며 메일과 보고서는 동작합니다.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: '주요 기능',
        content: [
          '**분류, 초안, 승인은 로컬 데이터베이스 하나를 기반으로 합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '연결 대상',
            '출처의 설명': 'Outlook, Gmail, IMAP, Teams, Slack, WhatsApp, 트래커 등',
          },
          {
            '항목': '분류',
            '출처의 설명': '도구를 끈 상태의 모델이 메시지를 읽음',
          },
          {
            '항목': '승인',
            '출처의 설명': '저장한 허용이 없으면 답장은 클릭을 기다림',
          },
          {
            '항목': '기억',
            '출처의 설명': 'LEARNED.md 등 문서를 디스크에 저장',
          },
          {
            '항목': '음성',
            '출처의 설명': '음성 메시지와 받아쓰기, Local Whisper 선택 가능',
          },
          {
            '항목': '저장 위치',
            '출처의 설명': '`~/.taskuary/`의 SQLite 데이터베이스',
          },
        ],
        note: '최소 하드웨어 사양은 명시되어 있지 않습니다.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: '데이터 흐름과 안전',
        content: [
          '**개발자는 Taskuary 계정이나 서버가 없으며 앱이 사용 현황을 보고하지 않는다고 밝힙니다.** 설정을 바꾸지 않으면 `127.0.0.1:7787`에서만 대기합니다. 연결 비밀값은 가능하면 운영체제가 봉인하고, 아니면 평문으로 저장됩니다.',
          '메시지에는 에이전트를 겨냥한 지시가 담길 수 있습니다. 문서에 따르면 모르는 발신자의 항목은 승인 없이 에이전트를 시작하지 않으며, 이런 문장을 확실히 거부하는 모델은 없습니다. 웹사이트는 의료, 법률, 금융 사용자를 겨냥하지만 [개인정보 페이지](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md)는 Taskuary가 HIPAA 인증도 규정 준수 감사도 받지 않았다고 명시합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 네트워크 트래픽과 격리 장치를 검사하지 않았습니다. 이 글은 법률 자문이 아닙니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**여러 채널의 요청을 한 목록에 모으려는** Windows 또는 Mac 사용자.',
          '**Claude Code나 Codex를 이미 쓰면서** 작업을 넘기고 싶은 분.',
          '**로컬 모델 사용자**로 호스팅 AI 없이 메시지를 분류하려는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 점',
        items: [
          '**격리 장치.** 검토하지 않았으며 두 문서가 에이전트 접근 범위를 다르게 설명합니다.',
          '**Linux 에이전트.** 문서상 사용할 수 없습니다.',
          '**코드 서명과 하드웨어 요구.** 둘 다 명시되어 있지 않습니다.',
          '**개발자 주장.** 시험 이력과 데이터 처리는 독립적으로 확인하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '대안 비교',
        columns: [
          '도구',
          '지원 플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[OpenClaw](/ko/power-local-llm/openclaw-review)',
            '지원 플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '에이전트 워크플로용 프레임워크',
          },
          {
            '도구': '[Hermes Agent](/ko/power-local-llm/hermes-agent-review)',
            '지원 플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '지속 기억을 갖고 스스로 개선하는 개인 에이전트',
          },
          {
            '도구': '[Inbox Zero](/ko/power-local-llm/inbox-zero-review)',
            '지원 플랫폼': '웹, 데스크톱, 모바일, 자체 호스팅',
            '가격 / 라이선스': '부분 유료 / AGPL-3.0(추가 조건)',
            '주요 차이': 'Gmail과 Outlook용 메일 도우미',
          },
        ],
        note: '어느 것도 Taskuary와 실제 사용 비교를 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Taskuary는 무료입니까?',
            a: '코드는 MIT 라이선스이며 직접 호스팅은 무료입니다. 호스팅 모델과 코딩 도구에는 각자의 약관과 비용이 있습니다.',
          },
          {
            q: '로컬 모델을 쓸 수 있습니까?',
            a: '문서에 따르면 가능합니다. Ollama 또는 LM Studio, llama.cpp, vLLM 같은 OpenAI 호환 서버입니다.',
          },
          {
            q: '답장을 알아서 보냅니까?',
            a: '기본적으로 승인 없이 나가는 것은 없습니다. 저장한 허용과 저장소 설정에 따라 일부 작업은 바로 실행될 수 있습니다.',
          },
          {
            q: 'Linux에서 됩니까?',
            a: '받은편지함과 보고서는 됩니다. 문서에 따르면 에이전트는 아직 실행되지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Taskuary는 활발히 배포 중인 초기 프로젝트이며 계정 접근 범위가 넓습니다. 보안 페이지를 먼저 읽고 민감하지 않은 메일함으로 시작해 승인을 켜 두는 Windows와 Mac 사용자에게 맞습니다. 업무 데이터나 규제 대상 데이터는 직접 검토한 뒤 연결하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Taskuary product page](https://taskuary.com): 기능과 설치 프로그램 설명, 2026년 12월 25일 확인.',
          '[taskuary repository and README](https://github.com/ldbumble/taskuary): 설치 방법, 운영체제, 버전, 2026년 12월 25일 확인.',
          '[Release v0.5.0.89](https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89): 다운로드와 출시일, 2026년 12월 25일 확인.',
          '[Security documentation](https://taskuary.com/docs/security): 에이전트 제한, 주입 대응, 승인, 2026년 12월 25일 확인.',
          '[PRIVACY.md](https://github.com/ldbumble/taskuary/blob/master/docs/PRIVACY.md): 데이터 흐름과 규정 준수 설명, 2026년 12월 25일 확인.',
          '[SECURITY.md](https://github.com/ldbumble/taskuary/blob/master/SECURITY.md): 취약점 신고와 로컬 보안 모델, 2026년 12월 25일 확인.',
          '[Connections documentation](https://taskuary.com/docs/connections): 모델, 음성, 연결, 2026년 12월 25일 확인.',
          '[FAQ](https://taskuary.com/docs/faq): WhatsApp 위험과 질문, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review): 에이전트 워크플로용 프레임워크.',
          '[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review): 지속 기억을 갖춘 개인 에이전트.',
          '[Inbox Zero 리뷰](/ko/power-local-llm/inbox-zero-review): Gmail과 Outlook용 메일 도우미.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
