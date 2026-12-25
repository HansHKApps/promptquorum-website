// Dreamshift Review: background AI agents on your own computer or server
// Slug: dreamshift-review
// Companion to: agent-zero-review, eigent-review, agenta-review
// Sources (all read 2026-12-25, no hands-on testing): dreamshift.dev (home, download, privacy, legal notice), the dreamshiftdev/dreamshift GitHub
// repository (README, MIT LICENSE, docs/security-model.md, v0.6.4 release and release feed). Free: no prices typed, so no currency localisation.
// HQ DE from the privacy policy and legal notice (Sauerbier & Gutberlet GmbH, Dossenheim). No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://dreamshift.dev',
    nugget: {
      angle: 'agents run in bypass-permissions mode and normal chats are not sandboxed',
      fact: 'The security model says agents run Claude Code or Codex in bypass-permissions mode, change files and run commands as their Unix user without asking, and that Dreamshift does not sandbox normal chats.',
      sourceUrl: 'https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Dreamshift: Its Agents Run Without Permission Prompts',
    seoTitle: 'Dreamshift: Agents Run Without Permission Prompts',
    intro: 'Dreamshift (formerly Taskdesk) is a free, MIT-licensed app that runs background AI agents on your own computer or server, published by Sauerbier & Gutberlet GmbH with a website at [dreamshift.dev](https://dreamshift.dev). This review reflects its website, README, security model, privacy policy, legal notice and release feed, checked on 25 December 2026; PromptQuorum has not installed or tested Dreamshift.',
    metaDescription: 'Dreamshift review: its docs say agents run in bypass-permissions mode and normal chats are not sandboxed. Local models, install paths and alternatives.',
    twitterDescription: 'Dreamshift review: its docs say agents run in bypass-permissions mode and normal chats are not sandboxed. Local models, install paths and alternatives.',
    audience: 'Developers who want background AI agents on their own machine or server and need to know which engines it supports, how it installs and what the permission default means before connecting real accounts.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dreamshift review',
    targetKeywords: [
      'dreamshift review',
      'dreamshift taskdesk',
      'dreamshift ollama',
      'dreamshift local model',
      'dreamshift security',
      'dreamshift vs agent zero',
      'background ai agents',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Antigravity',
    ],
    current_hardware_mentioned: [
      'Ubuntu 24.04 server',
      'Apple silicon Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dreamshift (version 0.6.4, released 22 December 2026) is a free, MIT-licensed app that runs background AI agents on your own computer or server, and it can drive a local model through Ollama or LM Studio as well as cloud engines.** **Its security model says agents run in bypass-permissions mode and normal chats are not sandboxed, so use a machine and accounts you can afford to lose.**',
    quickAnswerTop: {
      en: {
        question: 'Is Dreamshift safe to give my real accounts?',
        answer: 'PromptQuorum has not tested it. The README advises starting on a machine and accounts you can afford to lose, because agents act with your real logins, files and money.',
        bullets: [
          'Desktop apps for macOS, Windows and Linux; the agents run on a small Ubuntu server or on your own computer.',
          'Engines: Claude Code, Codex, Antigravity, OpenRouter, Ollama, LM Studio or any Anthropic-compatible endpoint; a local model is optional.',
          'Free under MIT; the model account and any rented server are paid to those providers.',
          'The privacy policy says the publisher receives none of your chats and the apps contain no analytics.',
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
        label: 'Before You Install Dreamshift',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Dreamshift?',
        anchor: 'what-is-dreamshift',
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
        label: 'Data Flow and Network Use',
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
            text: 'Dreamshift is an MIT-licensed app that runs AI agent sessions in the background on your computer or server and sends you a card when a decision needs you.',
          },
          {
            type: 'plain-terms',
            text: 'You start a chat with an agent and close the laptop; according to the project the work keeps running on your server, and you answer its questions later from the web, desktop or phone app.',
          },
        ],
        items: [
          'Maintenance: stable version 0.6.4 was published on 22 December 2026 and desktop and phone builds followed on 25 December 2026; GitHub shows the repository as created on 3 December 2026 under the earlier name Taskdesk, so no stale-project warning applies.',
          'Local models: the README lists Ollama and LM Studio next to Claude Code, Codex, Antigravity and OpenRouter and says all engines get the same tools, connectors and cards; PromptQuorum did not check that for local models.',
          'Hardware: a server with 4 vCPU and 8 GB RAM is called a good start; the pages read name no GPU requirement.',
          'Cost: free under MIT; you bring a model account or a local model, and a rented server is paid to its hosting provider.',
          'Basis: website, README, security model, privacy policy, legal notice and release feed, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Dreamshift. Statements about what it does are the maker\'s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Dreamshift',
        content: '**Dreamshift gives agents your real logins and runs them without permission prompts, so the way you set it up decides how much can go wrong.**',
        items: [
          'What a quick install does not show: the [security model](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) says agents run in bypass-permissions mode, change files and run commands as their Unix user without asking, and that normal chats are not sandboxed.',
          'Account terms: the README says Dreamshift uses the Claude Agent SDK and the Codex SDK, which have their own terms, and that it is not affiliated with Anthropic or OpenAI; check your provider\'s terms before you connect a subscription.',
          'Setup: the recommended path is a desktop app that rents or connects a server, and the server installer on the [download page](https://dreamshift.dev/download) is a script run as root with `sudo bash`, so read it before you run it.',
          'Alternatives: [Agent Zero](/power-local-llm/agent-zero-review), [Eigent](/power-local-llm/eigent-review) or [Agenta](/power-local-llm/agenta-review).',
          'What this page adds: the permission default, the engine and local-model options and the account-terms note in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Dreamshift.',
      },
      overview: {
        id: 'what-is-dreamshift',
        title: 'What Is Dreamshift?',
        content: [
          '**Dreamshift is an app that runs each chat as a background agent session and brings you only the decisions that need you.** According to the README, a session is an agent such as Claude Code, Codex, Antigravity or a model of your choice on your own computer or server; after every stop an orchestrator decides whether to go on, answer for the agent or ask you, and the question arrives as a card with buttons in a list called "Needs you".',
          'The project was called Taskdesk before the rename, and commands, folders and settings that say `taskdesk` keep working, per the README. It is MIT-licensed and published by Sauerbier & Gutberlet GmbH in Dossenheim, Germany, per its [legal notice](https://dreamshift.dev/legal); the code is at [dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift). The README also describes scheduled chats, long-running "Bots" with a budget, a browser per agent with saved sign-ins and a shared server for teams; PromptQuorum has not tried any of these.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Dreamshift installs as a desktop app for macOS, Windows or Linux, or as a script on an Ubuntu server; the phone apps are listed with caveats.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Desktop app (macOS)',
            'How to get it': 'Apple silicon or Intel `.dmg` from the [download page](https://dreamshift.dev/download)',
          },
          {
            Option: 'Desktop app (Windows)',
            'How to get it': '`DreamshiftSetup.exe` for Windows 10 or 11 from the [download page](https://dreamshift.dev/download)',
          },
          {
            Option: 'Desktop app (Linux)',
            'How to get it': '`apt` or `dnf` from the project\'s repositories, or a `.deb`, `.rpm` or AppImage',
          },
          {
            Option: 'Server',
            'How to get it': 'The download page gives a one-line script, run with `sudo` on a fresh Ubuntu server',
          },
          {
            Option: 'Phone apps',
            'How to get it': 'The README links an iPhone App Store listing and lists Google Play as coming soon; the download page shows both as "Coming soon"',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, MIT; model accounts and rented servers are paid to their providers',
          },
          {
            Option: 'Website',
            'How to get it': '[dreamshift.dev](https://dreamshift.dev)',
          },
          {
            Option: 'Source code',
            'How to get it': '[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[dreamshift.dev/privacy](https://dreamshift.dev/privacy)',
          },
        ],
        note: 'GitHub lists stable release v0.6.4 of 22 December 2026 and a desktop build 0.6.5 of 25 December 2026. PromptQuorum did not install any of them.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Dreamshift needs a Mac, Windows or Linux computer for the desktop app or an Ubuntu 24.04 server for the agents, plus a model account or a local model.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Computer',
            'What the sources say': 'macOS (Apple silicon M1 or newer, or Intel), Windows 10 or 11, or Linux (Ubuntu, Debian, Fedora) for the desktop app',
          },
          {
            Item: 'Server',
            'What the sources say': 'Ubuntu 24.04; 4 vCPU and 8 GB RAM described as a good start',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Only the service needs Linux or macOS; a Windows PC uses the desktop app or the web app to reach a server',
          },
          {
            Item: 'Engine',
            'What the sources say': 'A Claude, Codex, Google or OpenRouter account, or a local model through Ollama or LM Studio that you set up yourself',
          },
          {
            Item: 'GPU or VRAM',
            'What the sources say': 'No figure given; depends on the model you choose',
          },
          {
            Item: 'Network',
            'What the sources say': 'The web UI is not on the public internet; a built-in private network joins devices to a server, per the security model',
          },
        ],
        note: 'The README says the Mac app adds computer use and Touch ID approvals; PromptQuorum could not confirm hardware needs for a local model.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Network Use',
        content: [
          '**The privacy policy says the publisher receives none of your chats, messages, files or account data, and that the apps contain no analytics, ads or tracking.** It names exceptions: masked bug reports, a push relay for iPhone and Android notifications on Cloudflare with end-to-end encrypted content, and Firebase Cloud Messaging on Android with Firebase Analytics turned off.',
          'Prompts, files and results still go to whichever engine you connect: a cloud provider if you pick one, or only your own machine with a local model. The README says Dreamshift talks only to the providers and services you turn on and lists them in the security model; PromptQuorum has not inspected network traffic.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements from its privacy policy and README; PromptQuorum did not verify them against the code.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Local-model behaviour.** The README says every engine gets the same tools, connectors and cards; how well agents work with a small local model was not tested.',
          '**Safety controls.** Approvals for logins, cards and SMS codes are described in the security model; they were not tested here.',
          '**Phone apps.** The download page shows them as coming soon while the README links an App Store listing; the stores were not checked.',
          '**Install script.** The server script was not read or run.',
          '**History.** The repository shows creation on 3 December 2026; how long the project existed as Taskdesk was not checked.',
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
            App: '[Agent Zero](/power-local-llm/agent-zero-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Minimal autonomous agent with coding ability',
          },
          {
            App: '[Eigent](/power-local-llm/eigent-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / Apache 2.0',
            'Key difference': 'Open-source workspace where one agent or a team works on your files, browser and terminal; the desktop app asks you to sign in',
          },
          {
            App: '[Agenta](/power-local-llm/agenta-review)',
            Platforms: 'Web, self-hosted',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Self-hostable agent workspace for teams; its docs say local runs are not sandboxed by default',
          },
        ],
        note: 'Dreamshift manages background agent sessions rather than running a model itself; confirm each project\'s current platforms, license and price on its own page. None was tested against Dreamshift here.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Dreamshift use a local model?',
            a: 'Per the README, Ollama and LM Studio are listed as engines next to Claude Code, Codex, Antigravity and OpenRouter, and "a local model at no cost" is named as one way to connect. Which Dreamshift features work with each engine was not checked.',
          },
          {
            q: 'Who makes Dreamshift?',
            a: 'Sauerbier & Gutberlet GmbH of Dossenheim, Germany, according to its legal notice, which names Janik Sauerbier and Tim Gutberlet as managing directors.',
          },
          {
            q: 'How do I report a bug or get help?',
            a: 'The README points to GitHub Issues, GitHub Discussions and a Discord server, and security issues go through the SECURITY.md file in the repository.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dreamshift is a young, free and MIT-licensed way to keep background agents running on your own server with cards for decisions, and it lets you choose a cloud engine or a local model. Against that, its docs say agents run in bypass-permissions mode with normal chats not sandboxed, the README warns that mistakes can cost money, the download page shows the phone apps as coming soon, and none of its claims was tested here. It suits developers who can dedicate a machine and accounts they can afford to lose; anyone comparing options should also read the Agent Zero, Eigent and Agenta reviews.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dreamshift website](https://dreamshift.dev) and [download page](https://dreamshift.dev/download) — apps and server script, checked 25 December 2026.',
          '[Privacy policy](https://dreamshift.dev/privacy) and [legal notice](https://dreamshift.dev/legal) — data flow and publisher, checked 25 December 2026.',
          '[Dreamshift on GitHub](https://github.com/dreamshiftdev/dreamshift) — README, MIT license, release v0.6.4 and release feed, checked 25 December 2026.',
          '[Security model](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) — permission mode, network and keys, checked 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Agent Zero Review](/power-local-llm/agent-zero-review) — a minimal autonomous agent with coding ability.',
          '[Eigent Review](/power-local-llm/eigent-review) — a desktop workspace where agents work on files, browser and terminal.',
          '[Agenta Review](/power-local-llm/agenta-review) — a self-hostable agent workspace for teams.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Dreamshift: Its Agents Run Without Permission Prompts',
      description: 'Dreamshift review: a free MIT-licensed app that runs background AI agents on your own computer or server. Engines including local models, install paths and the permission mode its docs describe.',
      url: 'https://www.promptquorum.com/power-local-llm/dreamshift-review',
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
        audienceType: 'Developers evaluating a self-hosted background agent app that can use local models',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Dreamshift',
        },
        {
          '@type': 'Thing',
          name: 'Local AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'Agent Zero',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/dreamshift-review',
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
          name: 'Dreamshift Review',
          item: 'https://www.promptquorum.com/power-local-llm/dreamshift-review',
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
    title: 'Dreamshift: Die Agenten laufen ohne Berechtigungsabfrage',
    seoTitle: 'Dreamshift: Agenten laufen ohne Berechtigungsabfrage',
    intro: 'Dreamshift (früher Taskdesk) ist eine kostenlose App unter MIT-Lizenz, die KI-Agenten im Hintergrund auf Ihrem eigenen Rechner oder Server ausführt; veröffentlicht von der Sauerbier & Gutberlet GmbH, Website [dreamshift.dev](https://dreamshift.dev). Diese Besprechung stützt sich auf Website, README, Sicherheitsmodell, Datenschutzerklärung, Impressum und Release-Feed, geprüft am 25. Dezember 2026; PromptQuorum hat Dreamshift weder installiert noch getestet.',
    metaDescription: 'Dreamshift im Überblick: Laut Doku laufen Agenten im Bypass-Modus, normale Chats sind nicht abgeschottet. Lokale Modelle, Installation, Alternativen.',
    twitterDescription: 'Dreamshift im Überblick: Laut Doku laufen Agenten im Bypass-Modus, normale Chats sind nicht abgeschottet. Lokale Modelle, Installation, Alternativen.',
    audience: 'Entwickler, die KI-Agenten im Hintergrund auf eigenem Rechner oder Server betreiben wollen und vor dem Anbinden echter Konten wissen müssen, welche Engines unterstützt werden, wie die Installation läuft und was die Berechtigungs-Voreinstellung bedeutet.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dreamshift Überblick',
    targetKeywords: [
      'dreamshift test',
      'dreamshift taskdesk',
      'dreamshift ollama',
      'lokales modell dreamshift',
      'dreamshift sicherheit',
      'dreamshift vs agent zero',
      'ki-agenten im hintergrund',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Antigravity',
    ],
    current_hardware_mentioned: [
      'Ubuntu 24.04 server',
      'Apple silicon Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dreamshift (Version 0.6.4, veröffentlicht am 22. Dezember 2026) ist eine kostenlose App unter MIT-Lizenz, die KI-Agenten im Hintergrund auf Ihrem Rechner oder Server ausführt und neben Cloud-Engines auch ein lokales Modell über Ollama oder LM Studio ansteuern kann.** **Laut Sicherheitsmodell laufen Agenten im Bypass-Permissions-Modus und normale Chats sind nicht abgeschottet; nutzen Sie daher einen Rechner und Konten, die Sie sich zu verlieren leisten können.**',
    quickAnswerTop: {
      de: {
        question: 'Kann ich Dreamshift meine echten Konten anvertrauen?',
        answer: 'PromptQuorum hat es nicht getestet. Die README rät, mit einem Rechner und Konten zu beginnen, die Sie verschmerzen können, weil Agenten mit Ihren echten Zugängen, Dateien und Ihrem Geld arbeiten.',
        bullets: [
          'Desktop-Apps für macOS, Windows und Linux; die Agenten laufen auf einem kleinen Ubuntu-Server oder auf Ihrem eigenen Rechner.',
          'Engines: Claude Code, Codex, Antigravity, OpenRouter, Ollama, LM Studio oder jeder Anthropic-kompatible Endpunkt; ein lokales Modell ist optional.',
          'Kostenlos unter MIT; Modellkonto und gemieteter Server werden direkt beim jeweiligen Anbieter bezahlt.',
          'Laut Datenschutzerklärung erhält der Herausgeber keine Ihrer Chats, und die Apps enthalten keine Analyse-Werkzeuge.',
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
        label: 'Bevor Sie Dreamshift installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Dreamshift?',
        anchor: 'what-is-dreamshift',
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
        label: 'Datenfluss und Netzwerknutzung',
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
            text: 'Dreamshift ist eine MIT-lizenzierte App, die KI-Agentensitzungen im Hintergrund auf Ihrem Rechner oder Server ausführt und Ihnen eine Karte schickt, wenn eine Entscheidung nötig ist.',
          },
          {
            type: 'plain-terms',
            text: 'Sie starten einen Chat mit einem Agenten und klappen den Laptop zu; laut Projekt läuft die Arbeit auf Ihrem Server weiter, und Sie beantworten Rückfragen später in der Web-, Desktop- oder Handy-App.',
          },
        ],
        items: [
          'Pflege: Die stabile Version 0.6.4 erschien am 22. Dezember 2026, Desktop- und Handy-Builds folgten am 25. Dezember 2026; GitHub zeigt das Repository als am 3. Dezember 2026 angelegt, früher unter dem Namen Taskdesk, daher gilt keine Warnung vor einem verwaisten Projekt.',
          'Lokale Modelle: Die README nennt Ollama und LM Studio neben Claude Code, Codex, Antigravity und OpenRouter und sagt, alle Engines erhielten dieselben Werkzeuge, Konnektoren und Karten; für lokale Modelle hat PromptQuorum das nicht geprüft.',
          'Hardware: Ein Server mit 4 vCPU und 8 GB RAM gilt als guter Start; die gelesenen Seiten nennen keine GPU-Anforderung.',
          'Kosten: kostenlos unter MIT; Sie bringen ein Modellkonto oder ein lokales Modell mit, ein gemieteter Server wird beim Hoster bezahlt.',
          'Grundlage: Website, README, Sicherheitsmodell, Datenschutzerklärung, Impressum und Release-Feed, gelesen am 25. Dezember 2026, ohne eigene Tests.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Dreamshift weder installiert, ausgeführt noch gemessen. Aussagen darüber, was es kann, stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Dreamshift installieren',
        content: '**Dreamshift gibt Agenten Ihre echten Zugänge und lässt sie ohne Berechtigungsabfrage arbeiten; die Einrichtung entscheidet daher, wie viel schiefgehen kann.**',
        items: [
          'Was eine schnelle Installation nicht zeigt: Laut [Sicherheitsmodell](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) laufen Agenten im Bypass-Permissions-Modus, ändern Dateien und führen Befehle als ihr Unix-Benutzer ohne Nachfrage aus, und normale Chats sind nicht abgeschottet.',
          'Kontobedingungen: Die README sagt, Dreamshift nutze das Claude Agent SDK und das Codex SDK mit eigenen Bedingungen und sei nicht mit Anthropic oder OpenAI verbunden; prüfen Sie die Bedingungen Ihres Anbieters, bevor Sie ein Abonnement verbinden.',
          'Einrichtung: Der empfohlene Weg ist eine Desktop-App, die einen Server mietet oder anbindet; das Server-Installationsskript auf der [Download-Seite](https://dreamshift.dev/download) läuft mit `sudo bash` als root, lesen Sie es daher vor dem Start.',
          'Alternativen: [Agent Zero](/de/power-local-llm/agent-zero-review), [Eigent](/de/power-local-llm/eigent-review) oder [Agenta](/de/power-local-llm/agenta-review).',
          'Was diese Seite ergänzt: Berechtigungs-Voreinstellung, Engine- und Lokalmodell-Optionen und den Hinweis zu Kontobedingungen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Dreamshift weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-dreamshift',
        title: 'Was ist Dreamshift?',
        content: [
          '**Dreamshift ist eine App, die jeden Chat als Agentensitzung im Hintergrund ausführt und Ihnen nur die Entscheidungen vorlegt, die Sie brauchen.** Laut README ist eine Sitzung ein Agent wie Claude Code, Codex, Antigravity oder ein Modell Ihrer Wahl auf Ihrem Rechner oder Server; nach jedem Halt entscheidet ein Orchestrator, ob es weitergeht, ob er für den Agenten antwortet oder Sie fragt, und die Frage kommt als Karte mit Schaltflächen in einer Liste namens „Needs you“.',
          'Das Projekt hieß vor der Umbenennung Taskdesk; Befehle, Ordner und Einstellungen mit `taskdesk` funktionieren laut README weiter. Es steht unter MIT-Lizenz und wird laut [Impressum](https://dreamshift.dev/legal) von der Sauerbier & Gutberlet GmbH in Dossenheim, Deutschland, herausgegeben; der Code liegt bei [dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift). Die README beschreibt außerdem geplante Chats, dauerhaft laufende „Bots“ mit Budget, einen Browser pro Agent mit gespeicherten Anmeldungen und einen gemeinsamen Server für Teams; PromptQuorum hat nichts davon ausprobiert.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Dreamshift installiert sich als Desktop-App für macOS, Windows oder Linux oder als Skript auf einem Ubuntu-Server; die Handy-Apps stehen mit Einschränkungen in der Liste.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Desktop-App (macOS)',
            Bezug: '`.dmg` für Apple Silicon oder Intel von der [Download-Seite](https://dreamshift.dev/download)',
          },
          {
            Option: 'Desktop-App (Windows)',
            Bezug: '`DreamshiftSetup.exe` für Windows 10 oder 11 von der [Download-Seite](https://dreamshift.dev/download)',
          },
          {
            Option: 'Desktop-App (Linux)',
            Bezug: '`apt` oder `dnf` aus den Repositories des Projekts oder `.deb`, `.rpm` bzw. AppImage',
          },
          {
            Option: 'Server',
            Bezug: 'Die Download-Seite nennt ein einzeiliges Skript, das mit `sudo` auf einem frischen Ubuntu-Server läuft',
          },
          {
            Option: 'Handy-Apps',
            Bezug: 'Die README verlinkt einen iPhone-Eintrag im App Store und nennt Google Play als „bald verfügbar“; die Download-Seite zeigt beide als „Coming soon“',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos, MIT; Modellkonten und gemietete Server zahlen Sie beim jeweiligen Anbieter',
          },
          {
            Option: 'Website',
            Bezug: '[dreamshift.dev](https://dreamshift.dev)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[dreamshift.dev/privacy](https://dreamshift.dev/privacy)',
          },
        ],
        note: 'GitHub führt die stabile Version v0.6.4 vom 22. Dezember 2026 und einen Desktop-Build 0.6.5 vom 25. Dezember 2026. PromptQuorum hat keinen davon installiert.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Dreamshift braucht für die Desktop-App einen Mac-, Windows- oder Linux-Rechner oder für die Agenten einen Ubuntu-24.04-Server, dazu ein Modellkonto oder ein lokales Modell.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'Rechner',
            'Angaben der Quellen': 'macOS (Apple Silicon M1 oder neuer, oder Intel), Windows 10 oder 11 oder Linux (Ubuntu, Debian, Fedora) für die Desktop-App',
          },
          {
            Punkt: 'Server',
            'Angaben der Quellen': 'Ubuntu 24.04; 4 vCPU und 8 GB RAM gelten als guter Start',
          },
          {
            Punkt: 'Windows',
            'Angaben der Quellen': 'Nur der Dienst braucht Linux oder macOS; ein Windows-PC nutzt die Desktop- oder Web-App, um einen Server zu erreichen',
          },
          {
            Punkt: 'Engine',
            'Angaben der Quellen': 'Ein Konto bei Claude, Codex, Google oder OpenRouter oder ein lokales Modell über Ollama oder LM Studio, das Sie selbst einrichten',
          },
          {
            Punkt: 'GPU oder VRAM',
            'Angaben der Quellen': 'Keine Angabe; hängt vom gewählten Modell ab',
          },
          {
            Punkt: 'Netzwerk',
            'Angaben der Quellen': 'Die Weboberfläche liegt laut Sicherheitsmodell nicht im öffentlichen Internet; ein eingebautes privates Netz verbindet Geräte mit dem Server',
          },
        ],
        note: 'Laut README ergänzt die Mac-App Computersteuerung und Touch-ID-Freigaben; die Hardwareanforderungen für ein lokales Modell konnte PromptQuorum nicht bestätigen.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Netzwerknutzung',
        content: [
          '**Laut Datenschutzerklärung erhält der Herausgeber weder Ihre Chats, Nachrichten und Dateien noch Kontodaten, und die Apps enthalten keine Analyse, Werbung oder Tracking.** Genannt werden Ausnahmen: maskierte Fehlerberichte, ein Push-Relay für iPhone- und Android-Benachrichtigungen bei Cloudflare mit Ende-zu-Ende-verschlüsseltem Inhalt sowie Firebase Cloud Messaging unter Android bei abgeschaltetem Firebase Analytics.',
          'Prompts, Dateien und Ergebnisse gehen weiterhin an die Engine, die Sie anbinden: an einen Cloud-Anbieter, wenn Sie einen wählen, oder nur an Ihren eigenen Rechner bei einem lokalen Modell. Laut README spricht Dreamshift nur mit den Anbietern und Diensten, die Sie einschalten, und listet sie im Sicherheitsmodell auf; PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers aus Datenschutzerklärung und README; PromptQuorum hat sie nicht am Code geprüft.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Verhalten mit lokalen Modellen.** Laut README erhält jede Engine dieselben Werkzeuge, Konnektoren und Karten; wie gut Agenten mit einem kleinen lokalen Modell arbeiten, wurde nicht getestet.',
          '**Schutzfunktionen.** Freigaben für Anmeldungen, Karten und SMS-Codes beschreibt das Sicherheitsmodell; sie wurden hier nicht getestet.',
          '**Handy-Apps.** Die Download-Seite zeigt sie als bald verfügbar, während die README einen App-Store-Eintrag verlinkt; die Stores wurden nicht geprüft.',
          '**Installationsskript.** Das Server-Skript wurde weder gelesen noch ausgeführt.',
          '**Vorgeschichte.** Das Repository zeigt die Anlage am 3. Dezember 2026; wie lange das Projekt als Taskdesk bestand, wurde nicht geprüft.',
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
            App: '[Agent Zero](/de/power-local-llm/agent-zero-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Minimaler autonomer Agent mit Programmierfähigkeit',
          },
          {
            App: '[Eigent](/de/power-local-llm/eigent-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Apache 2.0',
            'Wichtigster Unterschied': 'Open-Source-Arbeitsbereich, in dem ein Agent oder ein Team an Dateien, Browser und Terminal arbeitet; die Desktop-App verlangt eine Anmeldung',
          },
          {
            App: '[Agenta](/de/power-local-llm/agenta-review)',
            Plattformen: 'Web, selbst gehostet',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtigster Unterschied': 'Selbst hostbarer Agenten-Arbeitsbereich für Teams; laut Doku sind lokale Läufe ab Werk nicht abgeschottet',
          },
        ],
        note: 'Dreamshift verwaltet Agentensitzungen im Hintergrund und führt selbst kein Modell aus; prüfen Sie Plattformen, Lizenz und Preis jedes Projekts auf dessen eigener Seite. Keines wurde hier gegen Dreamshift getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann Dreamshift ein lokales Modell nutzen?',
            a: 'Laut README stehen Ollama und LM Studio als Engines neben Claude Code, Codex, Antigravity und OpenRouter, und „a local model at no cost“ wird als eine Anbindung genannt. Welche Dreamshift-Funktionen mit welcher Engine laufen, wurde nicht geprüft.',
          },
          {
            q: 'Wer steckt hinter Dreamshift?',
            a: 'Laut Impressum die Sauerbier & Gutberlet GmbH in Dossenheim, Deutschland; als Geschäftsführer sind Janik Sauerbier und Tim Gutberlet genannt.',
          },
          {
            q: 'Wie melde ich einen Fehler oder bekomme Hilfe?',
            a: 'Die README verweist auf GitHub Issues, GitHub Discussions und einen Discord-Server; Sicherheitsprobleme gehen über die Datei SECURITY.md im Repository.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Dreamshift ist ein junger, kostenloser und MIT-lizenzierter Weg, Hintergrund-Agenten auf dem eigenen Server laufen zu lassen, mit Karten für Entscheidungen, und lässt die Wahl zwischen Cloud-Engine und lokalem Modell. Dagegen laufen Agenten laut Doku im Bypass-Permissions-Modus bei nicht abgeschotteten normalen Chats, die README warnt, dass Fehler Geld kosten können, die Download-Seite zeigt die Handy-Apps als bald verfügbar, und keine seiner Aussagen wurde hier getestet. Es eignet sich für Entwickler, die einen Rechner und Konten opfern können; wer Optionen vergleicht, liest auch die Berichte zu Agent Zero, Eigent und Agenta.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Dreamshift-Website](https://dreamshift.dev) und [Download-Seite](https://dreamshift.dev/download) — Apps und Server-Skript, geprüft am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://dreamshift.dev/privacy) und [Impressum](https://dreamshift.dev/legal) — Datenfluss und Herausgeber, geprüft am 25. Dezember 2026.',
          '[Dreamshift auf GitHub](https://github.com/dreamshiftdev/dreamshift) — README, MIT-Lizenz, Release v0.6.4 und Release-Feed, geprüft am 25. Dezember 2026.',
          '[Sicherheitsmodell](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) — Berechtigungsmodus, Netzwerk und Schlüssel, geprüft am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Agent Zero im Überblick](/de/power-local-llm/agent-zero-review) — ein minimaler autonomer Agent mit Programmierfähigkeit.',
          '[Eigent im Überblick](/de/power-local-llm/eigent-review) — ein Desktop-Arbeitsbereich, in dem Agenten an Dateien, Browser und Terminal arbeiten.',
          '[Agenta im Überblick](/de/power-local-llm/agenta-review) — ein selbst hostbarer Agenten-Arbeitsbereich für Teams.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Dreamshift: sus agentes se ejecutan sin pedir permisos',
    seoTitle: 'Dreamshift: sus agentes se ejecutan sin pedir permisos',
    intro: 'Dreamshift (antes Taskdesk) es una app gratuita con licencia MIT que ejecuta agentes de IA en segundo plano en tu propio ordenador o servidor, publicada por Sauerbier & Gutberlet GmbH con sitio web en [dreamshift.dev](https://dreamshift.dev). Esta reseña refleja su web, README, modelo de seguridad, política de privacidad, aviso legal y feed de versiones, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Dreamshift.',
    metaDescription: 'Reseña de Dreamshift: sus docs dicen que los agentes corren en modo bypass-permissions y los chats normales no están aislados. Modelos locales.',
    twitterDescription: 'Reseña de Dreamshift: sus docs dicen que los agentes corren en modo bypass-permissions y los chats normales no están aislados. Modelos locales.',
    audience: 'Desarrolladores que quieren agentes de IA en segundo plano en su propia máquina o servidor y necesitan saber qué motores admite, cómo se instala y qué significa el permiso por defecto antes de conectar cuentas reales.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Dreamshift',
    targetKeywords: [
      'reseña dreamshift',
      'dreamshift taskdesk',
      'dreamshift ollama',
      'dreamshift modelo local',
      'dreamshift seguridad',
      'dreamshift vs agent zero',
      'agentes de ia en segundo plano',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Antigravity',
    ],
    current_hardware_mentioned: [
      'Ubuntu 24.04 server',
      'Apple silicon Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dreamshift (versión 0.6.4, publicada el 22 de diciembre de 2026) es una app gratuita con licencia MIT que ejecuta agentes de IA en segundo plano en tu ordenador o servidor, y puede manejar un modelo local mediante Ollama o LM Studio además de motores en la nube.** **Su modelo de seguridad dice que los agentes corren en modo bypass-permissions y que los chats normales no están aislados; usa una máquina y cuentas que puedas permitirte perder.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedo confiar mis cuentas reales a Dreamshift?',
        answer: 'PromptQuorum no lo ha probado. El README aconseja empezar con una máquina y cuentas que puedas permitirte perder, porque los agentes actúan con tus accesos, archivos y dinero reales.',
        bullets: [
          'Apps de escritorio para macOS, Windows y Linux; los agentes corren en un servidor Ubuntu pequeño o en tu propio ordenador.',
          'Motores: Claude Code, Codex, Antigravity, OpenRouter, Ollama, LM Studio o cualquier endpoint compatible con Anthropic; un modelo local es opcional.',
          'Gratis con MIT; la cuenta del modelo y el servidor alquilado se pagan a esos proveedores.',
          'Según su política de privacidad, el editor no recibe tus chats y las apps no incluyen analítica.',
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
        label: 'Antes de instalar Dreamshift',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Dreamshift?',
        anchor: 'what-is-dreamshift',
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
        label: 'Flujo de datos y uso de red',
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
            text: 'Dreamshift es una app con licencia MIT que ejecuta sesiones de agentes de IA en segundo plano en tu ordenador o servidor y te envía una tarjeta cuando hace falta una decisión.',
          },
          {
            type: 'plain-terms',
            text: 'Inicias un chat con un agente y cierras el portátil; según el proyecto el trabajo sigue en tu servidor, y respondes a sus preguntas más tarde desde la app web, de escritorio o del móvil.',
          },
        ],
        items: [
          'Mantenimiento: la versión estable 0.6.4 se publicó el 22 de diciembre de 2026 y las compilaciones de escritorio y móvil llegaron el 25 de diciembre de 2026; GitHub muestra el repositorio creado el 3 de diciembre de 2026 con el nombre anterior Taskdesk, así que no se aplica aviso de proyecto abandonado.',
          'Modelos locales: el README lista Ollama y LM Studio junto a Claude Code, Codex, Antigravity y OpenRouter y dice que todos los motores reciben las mismas herramientas, conectores y tarjetas; PromptQuorum no lo comprobó con modelos locales.',
          'Hardware: un servidor con 4 vCPU y 8 GB de RAM se llama un buen comienzo; las páginas leídas no indican requisito de GPU.',
          'Coste: gratis con MIT; aportas una cuenta de modelo o un modelo local, y el servidor alquilado se paga al proveedor de alojamiento.',
          'Base: web, README, modelo de seguridad, política de privacidad, aviso legal y feed de versiones, leídos el 25 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Dreamshift. Lo que se dice sobre lo que hace procede del propio fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Dreamshift',
        content: '**Dreamshift da a los agentes tus accesos reales y los ejecuta sin pedir permisos, así que cómo lo configures decide cuánto puede salir mal.**',
        items: [
          'Lo que una instalación rápida no muestra: según el [modelo de seguridad](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md), los agentes corren en modo bypass-permissions, cambian archivos y ejecutan comandos como su usuario Unix sin preguntar, y los chats normales no están aislados.',
          'Condiciones de las cuentas: el README dice que Dreamshift usa el Claude Agent SDK y el Codex SDK, con condiciones propias, y que no está afiliado a Anthropic ni a OpenAI; revisa las condiciones de tu proveedor antes de conectar una suscripción.',
          'Instalación: la vía recomendada es una app de escritorio que alquila o conecta un servidor, y el instalador de servidor de la [página de descarga](https://dreamshift.dev/download) es un script que se ejecuta como root con `sudo bash`, así que léelo antes de ejecutarlo.',
          'Alternativas: [Agent Zero](/es/power-local-llm/agent-zero-review), [Eigent](/es/power-local-llm/eigent-review) o [Agenta](/es/power-local-llm/agenta-review).',
          'Lo que añade esta página: el permiso por defecto, las opciones de motor y modelo local y la nota sobre condiciones de cuenta en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Dreamshift.',
      },
      overview: {
        id: 'what-is-dreamshift',
        title: '¿Qué es Dreamshift?',
        content: [
          '**Dreamshift es una app que ejecuta cada chat como una sesión de agente en segundo plano y solo te trae las decisiones que te necesitan.** Según el README, una sesión es un agente como Claude Code, Codex, Antigravity o un modelo a tu elección en tu ordenador o servidor; tras cada parada un orquestador decide si continúa, responde por el agente o te pregunta, y la pregunta llega como una tarjeta con botones en una lista llamada «Needs you».',
          'El proyecto se llamaba Taskdesk antes del cambio de nombre, y los comandos, carpetas y ajustes que dicen `taskdesk` siguen funcionando, según el README. Tiene licencia MIT y lo publica Sauerbier & Gutberlet GmbH en Dossenheim, Alemania, según su [aviso legal](https://dreamshift.dev/legal); el código está en [dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift). El README describe además chats programados, «Bots» de larga duración con presupuesto, un navegador por agente con sesiones guardadas y un servidor compartido para equipos; PromptQuorum no ha probado nada de esto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Dreamshift se instala como app de escritorio para macOS, Windows o Linux, o como script en un servidor Ubuntu; las apps móviles figuran con salvedades.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'App de escritorio (macOS)',
            'Cómo obtenerlo': '`.dmg` para Apple silicon o Intel desde la [página de descarga](https://dreamshift.dev/download)',
          },
          {
            'Opción': 'App de escritorio (Windows)',
            'Cómo obtenerlo': '`DreamshiftSetup.exe` para Windows 10 u 11 desde la [página de descarga](https://dreamshift.dev/download)',
          },
          {
            'Opción': 'App de escritorio (Linux)',
            'Cómo obtenerlo': '`apt` o `dnf` desde los repositorios del proyecto, o un `.deb`, `.rpm` o AppImage',
          },
          {
            'Opción': 'Servidor',
            'Cómo obtenerlo': 'La página de descarga da un script de una línea, que se ejecuta con `sudo` en un servidor Ubuntu limpio',
          },
          {
            'Opción': 'Apps móviles',
            'Cómo obtenerlo': 'El README enlaza una ficha de iPhone en la App Store y da Google Play como próximamente; la página de descarga muestra ambas como «Coming soon»',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis, MIT; las cuentas de modelo y los servidores alquilados se pagan a sus proveedores',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[dreamshift.dev](https://dreamshift.dev)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': '[dreamshift.dev/privacy](https://dreamshift.dev/privacy)',
          },
        ],
        note: 'GitHub lista la versión estable v0.6.4 del 22 de diciembre de 2026 y una compilación de escritorio 0.6.5 del 25 de diciembre de 2026. PromptQuorum no instaló ninguna.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Dreamshift necesita un ordenador Mac, Windows o Linux para la app de escritorio o un servidor Ubuntu 24.04 para los agentes, más una cuenta de modelo o un modelo local.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Ordenador',
            'Lo que dicen las fuentes': 'macOS (Apple silicon M1 o posterior, o Intel), Windows 10 u 11, o Linux (Ubuntu, Debian, Fedora) para la app de escritorio',
          },
          {
            Elemento: 'Servidor',
            'Lo que dicen las fuentes': 'Ubuntu 24.04; 4 vCPU y 8 GB de RAM se describen como un buen comienzo',
          },
          {
            Elemento: 'Windows',
            'Lo que dicen las fuentes': 'Solo el servicio necesita Linux o macOS; un PC con Windows usa la app de escritorio o la web para llegar a un servidor',
          },
          {
            Elemento: 'Motor',
            'Lo que dicen las fuentes': 'Una cuenta de Claude, Codex, Google u OpenRouter, o un modelo local mediante Ollama o LM Studio que configuras tú',
          },
          {
            Elemento: 'GPU o VRAM',
            'Lo que dicen las fuentes': 'No se da cifra; depende del modelo que elijas',
          },
          {
            Elemento: 'Red',
            'Lo que dicen las fuentes': 'La interfaz web no está en internet público; una red privada integrada une los dispositivos al servidor, según el modelo de seguridad',
          },
        ],
        note: 'El README dice que la app de Mac añade uso del ordenador y aprobaciones con Touch ID; PromptQuorum no pudo confirmar los requisitos de hardware de un modelo local.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y uso de red',
        content: [
          '**La política de privacidad dice que el editor no recibe tus chats, mensajes, archivos ni datos de cuenta, y que las apps no contienen analítica, anuncios ni seguimiento.** Nombra excepciones: informes de errores enmascarados, un relé de notificaciones push para iPhone y Android en Cloudflare con contenido cifrado de extremo a extremo, y Firebase Cloud Messaging en Android con Firebase Analytics desactivado.',
          'Los prompts, archivos y resultados siguen yendo al motor que conectes: un proveedor en la nube si eliges uno, o solo tu propia máquina con un modelo local. El README dice que Dreamshift solo habla con los proveedores y servicios que activas y los lista en el modelo de seguridad; PromptQuorum no ha inspeccionado el tráfico de red.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del fabricante tomadas de su política de privacidad y su README; PromptQuorum no las verificó en el código.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Comportamiento con modelos locales.** El README dice que cada motor recibe las mismas herramientas, conectores y tarjetas; no se probó qué tal funcionan los agentes con un modelo local pequeño.',
          '**Controles de seguridad.** Las aprobaciones para inicios de sesión, tarjetas y códigos SMS se describen en el modelo de seguridad; aquí no se probaron.',
          '**Apps móviles.** La página de descarga las muestra como próximamente mientras el README enlaza una ficha de la App Store; no se revisaron las tiendas.',
          '**Script de instalación.** El script del servidor no se leyó ni se ejecutó.',
          '**Historia.** El repositorio muestra su creación el 3 de diciembre de 2026; no se comprobó cuánto existió el proyecto como Taskdesk.',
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
            App: '[Agent Zero](/es/power-local-llm/agent-zero-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Agente autónomo mínimo con capacidad de programar',
          },
          {
            App: '[Eigent](/es/power-local-llm/eigent-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / Apache 2.0',
            'Diferencia clave': 'Espacio abierto donde un agente o un equipo trabaja en tus archivos, navegador y terminal; la app de escritorio pide iniciar sesión',
          },
          {
            App: '[Agenta](/es/power-local-llm/agenta-review)',
            Plataformas: 'Web, autoalojado',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Espacio de agentes autoalojable para equipos; según su documentación, las ejecuciones locales no se aíslan por defecto',
          },
        ],
        note: 'Dreamshift gestiona sesiones de agentes en segundo plano en lugar de ejecutar un modelo; confirma plataformas, licencia y precio actuales de cada proyecto en su propia página. Ninguno se probó frente a Dreamshift.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede Dreamshift usar un modelo local?',
            a: 'Según el README, Ollama y LM Studio figuran como motores junto a Claude Code, Codex, Antigravity y OpenRouter, y «a local model at no cost» se nombra como una forma de conectar. No se comprobó qué funciones de Dreamshift van con cada motor.',
          },
          {
            q: '¿Quién hace Dreamshift?',
            a: 'Sauerbier & Gutberlet GmbH, de Dossenheim (Alemania), según su aviso legal, que nombra a Janik Sauerbier y Tim Gutberlet como gerentes.',
          },
          {
            q: '¿Cómo informo de un fallo o pido ayuda?',
            a: 'El README remite a GitHub Issues, GitHub Discussions y un servidor de Discord; los problemas de seguridad van por el archivo SECURITY.md del repositorio.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Dreamshift es una forma joven, gratuita y con licencia MIT de mantener agentes en segundo plano en tu propio servidor con tarjetas para las decisiones, y permite elegir entre un motor en la nube y un modelo local. En contra, sus documentos dicen que los agentes corren en modo bypass-permissions con chats normales no aislados, el README avisa de que los errores pueden costar dinero, la página de descarga muestra las apps móviles como próximamente y ninguna de sus afirmaciones se probó aquí. Encaja con desarrolladores que pueden dedicar una máquina y cuentas que puedan permitirse perder; quien compare opciones debería leer también las reseñas de Agent Zero, Eigent y Agenta.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Dreamshift](https://dreamshift.dev) y [página de descarga](https://dreamshift.dev/download) — apps y script de servidor, consultados el 25 de diciembre de 2026.',
          '[Política de privacidad](https://dreamshift.dev/privacy) y [aviso legal](https://dreamshift.dev/legal) — flujo de datos y editor, consultados el 25 de diciembre de 2026.',
          '[Dreamshift en GitHub](https://github.com/dreamshiftdev/dreamshift) — README, licencia MIT, versión v0.6.4 y feed de versiones, consultados el 25 de diciembre de 2026.',
          '[Modelo de seguridad](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) — modo de permisos, red y claves, consultado el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo mínimo con capacidad de programar.',
          '[Reseña de Eigent](/es/power-local-llm/eigent-review) — un espacio de escritorio donde los agentes trabajan en archivos, navegador y terminal.',
          '[Reseña de Agenta](/es/power-local-llm/agenta-review) — un espacio de agentes autoalojable para equipos.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Dreamshift : agents lancés sans demande de permission',
    seoTitle: 'Dreamshift : agents lancés sans demande de permission',
    intro: 'Dreamshift (anciennement Taskdesk) est une application gratuite sous licence MIT qui exécute des agents d’IA en arrière-plan sur votre propre ordinateur ou serveur, publiée par Sauerbier & Gutberlet GmbH avec un site sur [dreamshift.dev](https://dreamshift.dev). Cette fiche reflète son site, son README, son modèle de sécurité, sa politique de confidentialité, ses mentions légales et son flux de versions, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Dreamshift.',
    metaDescription: 'Avis sur Dreamshift : selon ses docs, les agents tournent en mode bypass-permissions et les chats normaux ne sont pas isolés. Modèles locaux, installation.',
    twitterDescription: 'Avis sur Dreamshift : selon ses docs, les agents tournent en mode bypass-permissions et les chats normaux ne sont pas isolés. Modèles locaux, installation.',
    audience: 'Développeurs qui veulent des agents d’IA en arrière-plan sur leur machine ou serveur et doivent savoir quels moteurs sont pris en charge, comment l’installer et ce que signifie la permission par défaut avant de connecter de vrais comptes.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Dreamshift',
    targetKeywords: [
      'avis dreamshift',
      'dreamshift taskdesk',
      'dreamshift ollama',
      'dreamshift modèle local',
      'dreamshift sécurité',
      'dreamshift vs agent zero',
      'agents ia en arrière-plan',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Antigravity',
    ],
    current_hardware_mentioned: [
      'Ubuntu 24.04 server',
      'Apple silicon Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dreamshift (version 0.6.4, publiée le 22 décembre 2026) est une application gratuite sous licence MIT qui exécute des agents d’IA en arrière-plan sur votre ordinateur ou serveur, et peut piloter un modèle local via Ollama ou LM Studio en plus des moteurs cloud.** **Son modèle de sécurité indique que les agents tournent en mode bypass-permissions et que les chats normaux ne sont pas isolés ; utilisez une machine et des comptes que vous pouvez vous permettre de perdre.**',
    quickAnswerTop: {
      fr: {
        question: 'Puis-je confier mes vrais comptes à Dreamshift ?',
        answer: 'PromptQuorum ne l’a pas testé. Le README conseille de commencer avec une machine et des comptes que vous pouvez perdre, car les agents agissent avec vos vrais accès, fichiers et argent.',
        bullets: [
          'Applications de bureau pour macOS, Windows et Linux ; les agents tournent sur un petit serveur Ubuntu ou sur votre ordinateur.',
          'Moteurs : Claude Code, Codex, Antigravity, OpenRouter, Ollama, LM Studio ou tout point d’accès compatible Anthropic ; un modèle local est facultatif.',
          'Gratuit sous MIT ; le compte du modèle et le serveur loué se paient à ces fournisseurs.',
          'Selon la politique de confidentialité, l’éditeur ne reçoit aucun de vos chats et les applications n’incluent pas d’analytique.',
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
        label: 'Avant d’installer Dreamshift',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Dreamshift ?',
        anchor: 'what-is-dreamshift',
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
        label: 'Flux de données et usage du réseau',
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
            text: 'Dreamshift est une application sous licence MIT qui exécute des sessions d’agents d’IA en arrière-plan sur votre ordinateur ou serveur et vous envoie une carte quand une décision est nécessaire.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lancez un chat avec un agent et fermez l’ordinateur ; selon le projet, le travail continue sur votre serveur et vous répondez à ses questions plus tard depuis l’application web, de bureau ou mobile.',
          },
        ],
        items: [
          'Maintenance : la version stable 0.6.4 a été publiée le 22 décembre 2026 et des builds bureau et mobile ont suivi le 25 décembre 2026 ; GitHub montre le dépôt créé le 3 décembre 2026 sous l’ancien nom Taskdesk, donc aucun avertissement de projet abandonné ne s’applique.',
          'Modèles locaux : le README cite Ollama et LM Studio à côté de Claude Code, Codex, Antigravity et OpenRouter et dit que tous les moteurs reçoivent les mêmes outils, connecteurs et cartes ; PromptQuorum ne l’a pas vérifié pour les modèles locaux.',
          'Matériel : un serveur de 4 vCPU et 8 Go de RAM est qualifié de bon départ ; les pages lues n’indiquent aucune exigence de GPU.',
          'Coût : gratuit sous MIT ; vous apportez un compte de modèle ou un modèle local, et un serveur loué se paie à son hébergeur.',
          'Base : site, README, modèle de sécurité, politique de confidentialité, mentions légales et flux de versions, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Dreamshift. Ce qui est dit de ses fonctions vient de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Dreamshift',
        content: '**Dreamshift donne aux agents vos vrais accès et les exécute sans demande de permission ; la façon dont vous le configurez décide donc de ce qui peut mal tourner.**',
        items: [
          'Ce qu’une installation rapide ne montre pas : selon le [modèle de sécurité](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md), les agents tournent en mode bypass-permissions, modifient des fichiers et exécutent des commandes comme leur utilisateur Unix sans demander, et les chats normaux ne sont pas isolés.',
          'Conditions des comptes : le README dit que Dreamshift utilise le Claude Agent SDK et le Codex SDK, qui ont leurs propres conditions, et qu’il n’est pas affilié à Anthropic ni OpenAI ; vérifiez les conditions de votre fournisseur avant de connecter un abonnement.',
          'Installation : la voie recommandée est une application de bureau qui loue ou connecte un serveur, et l’installeur de serveur de la [page de téléchargement](https://dreamshift.dev/download) est un script lancé en root avec `sudo bash` ; lisez-le avant de l’exécuter.',
          'Alternatives : [Agent Zero](/fr/power-local-llm/agent-zero-review), [Eigent](/fr/power-local-llm/eigent-review) ou [Agenta](/fr/power-local-llm/agenta-review).',
          'Ce que cette page ajoute : la permission par défaut, les options de moteur et de modèle local et la note sur les conditions des comptes en un seul endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Dreamshift.',
      },
      overview: {
        id: 'what-is-dreamshift',
        title: 'Qu’est-ce que Dreamshift ?',
        content: [
          '**Dreamshift est une application qui exécute chaque chat comme une session d’agent en arrière-plan et ne vous apporte que les décisions qui vous concernent.** Selon le README, une session est un agent comme Claude Code, Codex, Antigravity ou un modèle de votre choix sur votre ordinateur ou serveur ; après chaque arrêt, un orchestrateur décide de continuer, de répondre à la place de l’agent ou de vous demander, et la question arrive sous forme de carte à boutons dans une liste nommée « Needs you ».',
          'Le projet s’appelait Taskdesk avant son changement de nom, et les commandes, dossiers et réglages qui disent `taskdesk` continuent de fonctionner, selon le README. Il est sous licence MIT et publié par Sauerbier & Gutberlet GmbH à Dossenheim, en Allemagne, selon ses [mentions légales](https://dreamshift.dev/legal) ; le code est sur [dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift). Le README décrit aussi des chats planifiés, des « Bots » de longue durée avec un budget, un navigateur par agent avec connexions enregistrées et un serveur partagé pour les équipes ; PromptQuorum n’a rien essayé de cela.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Dreamshift s’installe comme application de bureau pour macOS, Windows ou Linux, ou comme script sur un serveur Ubuntu ; les applications mobiles sont listées avec des réserves.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Application de bureau (macOS)',
            'Comment l’obtenir': '`.dmg` pour Apple silicon ou Intel depuis la [page de téléchargement](https://dreamshift.dev/download)',
          },
          {
            Option: 'Application de bureau (Windows)',
            'Comment l’obtenir': '`DreamshiftSetup.exe` pour Windows 10 ou 11 depuis la [page de téléchargement](https://dreamshift.dev/download)',
          },
          {
            Option: 'Application de bureau (Linux)',
            'Comment l’obtenir': '`apt` ou `dnf` depuis les dépôts du projet, ou un `.deb`, `.rpm` ou AppImage',
          },
          {
            Option: 'Serveur',
            'Comment l’obtenir': 'La page de téléchargement donne un script d’une ligne, lancé avec `sudo` sur un serveur Ubuntu neuf',
          },
          {
            Option: 'Applications mobiles',
            'Comment l’obtenir': 'Le README lie une fiche iPhone sur l’App Store et indique Google Play comme bientôt disponible ; la page de téléchargement affiche les deux « Coming soon »',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, MIT ; les comptes de modèle et serveurs loués se paient à leurs fournisseurs',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[dreamshift.dev](https://dreamshift.dev)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[dreamshift.dev/privacy](https://dreamshift.dev/privacy)',
          },
        ],
        note: 'GitHub liste la version stable v0.6.4 du 22 décembre 2026 et un build de bureau 0.6.5 du 25 décembre 2026. PromptQuorum n’en a installé aucun.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Dreamshift demande un ordinateur Mac, Windows ou Linux pour l’application de bureau ou un serveur Ubuntu 24.04 pour les agents, plus un compte de modèle ou un modèle local.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Ordinateur',
            'Ce que disent les sources': 'macOS (Apple silicon M1 ou plus récent, ou Intel), Windows 10 ou 11, ou Linux (Ubuntu, Debian, Fedora) pour l’application de bureau',
          },
          {
            'Élément': 'Serveur',
            'Ce que disent les sources': 'Ubuntu 24.04 ; 4 vCPU et 8 Go de RAM décrits comme un bon départ',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Seul le service exige Linux ou macOS ; un PC Windows utilise l’application de bureau ou web pour joindre un serveur',
          },
          {
            'Élément': 'Moteur',
            'Ce que disent les sources': 'Un compte Claude, Codex, Google ou OpenRouter, ou un modèle local via Ollama ou LM Studio que vous installez vous-même',
          },
          {
            'Élément': 'GPU ou VRAM',
            'Ce que disent les sources': 'Aucun chiffre donné ; dépend du modèle choisi',
          },
          {
            'Élément': 'Réseau',
            'Ce que disent les sources': 'L’interface web n’est pas sur l’internet public ; un réseau privé intégré relie les appareils au serveur, selon le modèle de sécurité',
          },
        ],
        note: 'Le README dit que l’application Mac ajoute l’usage de l’ordinateur et les validations Touch ID ; PromptQuorum n’a pu confirmer les besoins matériels d’un modèle local.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et usage du réseau',
        content: [
          '**La politique de confidentialité dit que l’éditeur ne reçoit ni vos chats, messages ou fichiers ni vos données de compte, et que les applications ne contiennent ni analytique, ni publicité, ni suivi.** Elle cite des exceptions : rapports d’erreur masqués, un relais push pour les notifications iPhone et Android chez Cloudflare avec contenu chiffré de bout en bout, et Firebase Cloud Messaging sur Android avec Firebase Analytics désactivé.',
          'Les prompts, fichiers et résultats vont toujours au moteur que vous connectez : un fournisseur cloud si vous en choisissez un, ou seulement votre propre machine avec un modèle local. Le README dit que Dreamshift ne parle qu’aux fournisseurs et services que vous activez et les liste dans le modèle de sécurité ; PromptQuorum n’a pas inspecté le trafic réseau.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur tirées de sa politique de confidentialité et de son README ; PromptQuorum ne les a pas vérifiées dans le code.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Comportement avec les modèles locaux.** Le README dit que chaque moteur reçoit les mêmes outils, connecteurs et cartes ; la qualité des agents avec un petit modèle local n’a pas été testée.',
          '**Contrôles de sécurité.** Les validations pour connexions, cartes et codes SMS sont décrites dans le modèle de sécurité ; elles n’ont pas été testées ici.',
          '**Applications mobiles.** La page de téléchargement les montre comme bientôt disponibles alors que le README lie une fiche App Store ; les boutiques n’ont pas été vérifiées.',
          '**Script d’installation.** Le script du serveur n’a été ni lu ni exécuté.',
          '**Historique.** Le dépôt montre une création le 3 décembre 2026 ; la durée d’existence sous le nom Taskdesk n’a pas été vérifiée.',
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
            Application: '[Agent Zero](/fr/power-local-llm/agent-zero-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Agent autonome minimal capable de coder',
          },
          {
            Application: '[Eigent](/fr/power-local-llm/eigent-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / Apache 2.0',
            'Différence principale': 'Espace open source où un agent ou une équipe travaille sur vos fichiers, navigateur et terminal ; l’application de bureau demande une connexion',
          },
          {
            Application: '[Agenta](/fr/power-local-llm/agenta-review)',
            Plateformes: 'Web, auto-hébergé',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Espace d’agents auto-hébergeable pour équipes ; selon sa doc, les exécutions locales ne sont pas isolées par défaut',
          },
        ],
        note: 'Dreamshift gère des sessions d’agents en arrière-plan plutôt que d’exécuter un modèle ; vérifiez plateformes, licence et prix actuels de chaque projet sur sa page. Aucun n’a été testé face à Dreamshift ici.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Dreamshift peut-il utiliser un modèle local ?',
            a: 'Selon le README, Ollama et LM Studio figurent comme moteurs à côté de Claude Code, Codex, Antigravity et OpenRouter, et « a local model at no cost » est cité comme un moyen de connexion. Les fonctions de Dreamshift compatibles avec chaque moteur n’ont pas été vérifiées.',
          },
          {
            q: 'Qui fait Dreamshift ?',
            a: 'Sauerbier & Gutberlet GmbH, à Dossenheim (Allemagne), selon ses mentions légales, qui nomment Janik Sauerbier et Tim Gutberlet comme gérants.',
          },
          {
            q: 'Comment signaler un bug ou obtenir de l’aide ?',
            a: 'Le README renvoie vers GitHub Issues, GitHub Discussions et un serveur Discord ; les problèmes de sécurité passent par le fichier SECURITY.md du dépôt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dreamshift est un moyen jeune, gratuit et sous licence MIT de garder des agents en arrière-plan sur votre propre serveur avec des cartes pour les décisions, et il laisse choisir entre un moteur cloud et un modèle local. En revanche, ses docs disent que les agents tournent en mode bypass-permissions avec des chats normaux non isolés, le README avertit que des erreurs peuvent coûter de l’argent, la page de téléchargement montre les applications mobiles comme bientôt disponibles, et aucune de ses affirmations n’a été testée ici. Il convient aux développeurs qui peuvent y consacrer une machine et des comptes qu’ils peuvent perdre ; qui compare les options lira aussi les fiches Agent Zero, Eigent et Agenta.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Dreamshift](https://dreamshift.dev) et [page de téléchargement](https://dreamshift.dev/download) — applications et script serveur, consultés le 25 décembre 2026.',
          '[Politique de confidentialité](https://dreamshift.dev/privacy) et [mentions légales](https://dreamshift.dev/legal) — flux de données et éditeur, consultés le 25 décembre 2026.',
          '[Dreamshift sur GitHub](https://github.com/dreamshiftdev/dreamshift) — README, licence MIT, version v0.6.4 et flux de versions, consultés le 25 décembre 2026.',
          '[Modèle de sécurité](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) — mode de permissions, réseau et clés, consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome minimal capable de coder.',
          '[Avis sur Eigent](/fr/power-local-llm/eigent-review) — un espace de bureau où des agents travaillent sur fichiers, navigateur et terminal.',
          '[Avis sur Agenta](/fr/power-local-llm/agenta-review) — un espace d’agents auto-hébergeable pour équipes.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Dreamshift：エージェントは権限確認なしで動く',
    seoTitle: 'Dreamshift：権限確認なしで動くエージェント',
    intro: 'Dreamshift（旧Taskdesk）は、自分のコンピューターやサーバーでバックグラウンドのAIエージェントを動かす、無料のMITライセンスのアプリです。公開元はSauerbier & Gutberlet GmbHで、サイトは[dreamshift.dev](https://dreamshift.dev)です。本稿は2026年12月25日に確認したサイト、README、セキュリティモデル、プライバシーポリシー、法的表示、リリースフィードに基づいており、PromptQuorumはDreamshiftをインストールも検証もしていません。',
    metaDescription: 'Dreamshiftのレビュー。公式文書ではエージェントがbypass-permissionsモードで動き、通常のチャットは隔離されません。ローカルモデル、導入、代替を整理。',
    twitterDescription: 'Dreamshiftのレビュー。公式文書ではエージェントがbypass-permissionsモードで動き、通常のチャットは隔離されません。ローカルモデル、導入、代替を整理。',
    audience: '自分のマシンやサーバーでバックグラウンドのAIエージェントを動かしたい開発者で、対応エンジン、導入方法、既定の権限設定の意味を実アカウントを接続する前に知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dreamshift レビュー',
    targetKeywords: [
      'dreamshift レビュー',
      'dreamshift taskdesk',
      'dreamshift ollama',
      'dreamshift ローカルモデル',
      'dreamshift セキュリティ',
      'dreamshift agent zero 比較',
      'バックグラウンド AIエージェント',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Antigravity',
    ],
    current_hardware_mentioned: [
      'Ubuntu 24.04 server',
      'Apple silicon Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dreamshift（バージョン0.6.4、2026年12月22日公開）は、自分のコンピューターやサーバーでバックグラウンドのAIエージェントを動かす無料のMITライセンスのアプリで、クラウドのエンジンに加えてOllamaやLM Studio経由のローカルモデルも使えます。** **セキュリティモデルによると、エージェントはbypass-permissionsモードで動き、通常のチャットは隔離されません。失ってもよいマシンとアカウントで使ってください。**',
    quickAnswerTop: {
      ja: {
        question: 'Dreamshiftに実際のアカウントを任せて大丈夫ですか。',
        answer: 'PromptQuorumは検証していません。エージェントは実際のログイン、ファイル、お金を使って動くため、READMEは失ってもよいマシンとアカウントから始めるよう勧めています。',
        bullets: [
          'macOS、Windows、Linux向けのデスクトップアプリがあり、エージェントは小さなUbuntuサーバーか自分のコンピューターで動きます。',
          'エンジンはClaude Code、Codex、Antigravity、OpenRouter、Ollama、LM Studio、またはAnthropic互換のエンドポイントで、ローカルモデルは任意です。',
          'MITライセンスで無料ですが、モデルのアカウントと借りたサーバーは各提供元に支払います。',
          'プライバシーポリシーによると、公開元はチャットを受け取らず、アプリに解析機能はありません。',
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
        label: 'Dreamshiftをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Dreamshiftとは',
        anchor: 'what-is-dreamshift',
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
        label: 'データの流れとネットワーク利用',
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
            text: 'Dreamshiftは、MITライセンスのアプリで、AIエージェントのセッションをコンピューターやサーバーのバックグラウンドで動かし、判断が必要なときにカードを送ります。',
          },
          {
            type: 'plain-terms',
            text: 'エージェントとのチャットを始めてノートPCを閉じても、プロジェクトによれば作業はサーバーで続き、質問にはあとでWeb、デスクトップ、スマートフォンのアプリから答えます。',
          },
        ],
        items: [
          '保守：安定版0.6.4は2026年12月22日に公開され、デスクトップとスマートフォンのビルドが2026年12月25日に続きました。GitHubではリポジトリが2026年12月3日作成で旧名はTaskdeskと表示されるため、放置プロジェクトの警告は付けません。',
          'ローカルモデル：READMEはClaude Code、Codex、Antigravity、OpenRouterと並べてOllamaとLM Studioを挙げ、全エンジンに同じツール、コネクタ、カードが使えると述べています。ローカルモデルでの確認はしていません。',
          'ハードウェア：4 vCPUと8 GB RAMのサーバーが良い出発点とされ、読んだページにGPU要件の記載はありません。',
          '費用：MITライセンスで無料です。モデルのアカウントまたはローカルモデルは自分で用意し、借りたサーバーはホスティング事業者に支払います。',
          '根拠：2026年12月25日に読んだサイト、README、セキュリティモデル、プライバシーポリシー、法的表示、リリースフィードで、実機での検証はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはDreamshiftをインストール、実行、ベンチマークしていません。機能に関する記述は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dreamshiftをインストールする前に',
        content: '**Dreamshiftはエージェントに実際のログインを与え、権限確認なしで動かすため、設定の仕方で起こりうる被害の大きさが決まります。**',
        items: [
          '簡単なインストールでは見えないこと：[セキュリティモデル](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md)によれば、エージェントはbypass-permissionsモードで動き、Unixユーザーとして確認なしにファイルを変更しコマンドを実行します。通常のチャットは隔離されません。',
          'アカウントの規約：READMEによれば、DreamshiftはClaude Agent SDKとCodex SDKを使い、それぞれ独自の規約があり、AnthropicやOpenAIとは提携していません。サブスクリプションを接続する前に提供元の規約を確認してください。',
          'セットアップ：推奨はサーバーを借りるか接続するデスクトップアプリです。[ダウンロードページ](https://dreamshift.dev/download)のサーバー用インストーラーはrootで`sudo bash`により実行するスクリプトなので、実行前に内容を読んでください。',
          '代替：[Agent Zero](/ja/power-local-llm/agent-zero-review)、[Eigent](/ja/power-local-llm/eigent-review)、[Agenta](/ja/power-local-llm/agenta-review)。',
          'このページの付加価値：既定の権限設定、エンジンとローカルモデルの選択肢、アカウント規約の注意を1か所にまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはDreamshiftをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-dreamshift',
        title: 'Dreamshiftとは',
        content: [
          '**Dreamshiftは、各チャットをバックグラウンドのエージェントセッションとして動かし、あなたの判断が必要なものだけを届けるアプリです。** READMEによれば、セッションはClaude Code、Codex、Antigravity、または選んだモデルのエージェントで、自分のコンピューターやサーバー上で動きます。停止のたびにオーケストレーターが、続行、エージェントの代わりに回答、あなたへの質問のいずれかを決め、質問は「Needs you」という一覧にボタン付きのカードで届きます。',
          'プロジェクトは改名前はTaskdeskと呼ばれ、READMEによれば`taskdesk`と書かれたコマンド、フォルダー、設定は引き続き使えます。MITライセンスで、[法的表示](https://dreamshift.dev/legal)によればドイツのDossenheimにあるSauerbier & Gutberlet GmbHが公開しています。コードは[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)にあります。READMEには、定期チャット、予算を持つ長時間稼働の「Bots」、保存済みログイン付きのエージェントごとのブラウザー、チーム向けの共有サーバーも書かれていますが、PromptQuorumはいずれも試していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Dreamshiftは、macOS、Windows、Linux向けのデスクトップアプリか、Ubuntuサーバー上のスクリプトとして導入します。スマートフォンアプリには注意点があります。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'デスクトップアプリ（macOS）',
            '入手方法': '[ダウンロードページ](https://dreamshift.dev/download)のApple siliconまたはIntel用`.dmg`',
          },
          {
            '項目': 'デスクトップアプリ（Windows）',
            '入手方法': '[ダウンロードページ](https://dreamshift.dev/download)のWindows 10または11用`DreamshiftSetup.exe`',
          },
          {
            '項目': 'デスクトップアプリ（Linux）',
            '入手方法': 'プロジェクトのリポジトリの`apt`または`dnf`、あるいは`.deb`、`.rpm`、AppImage',
          },
          {
            '項目': 'サーバー',
            '入手方法': 'ダウンロードページに1行のスクリプトがあり、新しいUbuntuサーバーで`sudo`付きで実行します',
          },
          {
            '項目': 'スマートフォンアプリ',
            '入手方法': 'READMEはiPhone用のApp Storeページを示しGoogle Playは近日公開としていますが、ダウンロードページでは両方とも「Coming soon」です',
          },
          {
            '項目': '価格',
            '入手方法': '無料、MIT。モデルのアカウントと借りたサーバーは各提供元に支払います',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[dreamshift.dev](https://dreamshift.dev)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[dreamshift.dev/privacy](https://dreamshift.dev/privacy)',
          },
        ],
        note: 'GitHubには2026年12月22日の安定版v0.6.4と、2026年12月25日のデスクトップビルド0.6.5があります。PromptQuorumはどれもインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要環境',
        content: [
          '**Dreamshiftには、デスクトップアプリ用のMac、Windows、Linuxのコンピューターか、エージェント用のUbuntu 24.04サーバーと、モデルのアカウントまたはローカルモデルが必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'コンピューター',
            '情報源の記載': 'デスクトップアプリ用にmacOS（Apple silicon M1以降またはIntel）、Windows 10または11、Linux（Ubuntu、Debian、Fedora）',
          },
          {
            '項目': 'サーバー',
            '情報源の記載': 'Ubuntu 24.04。4 vCPUと8 GB RAMが良い出発点とされています',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'サービス本体だけがLinuxまたはmacOSを必要とし、WindowsのPCはデスクトップアプリかWebアプリでサーバーに接続します',
          },
          {
            '項目': 'エンジン',
            '情報源の記載': 'Claude、Codex、Google、OpenRouterのアカウント、または自分で設定するOllamaやLM Studio経由のローカルモデル',
          },
          {
            '項目': 'GPUまたはVRAM',
            '情報源の記載': '数値の記載なし。選ぶモデル次第です',
          },
          {
            '項目': 'ネットワーク',
            '情報源の記載': 'セキュリティモデルによれば、WebのUIは公開インターネット上になく、内蔵の専用ネットワークで端末とサーバーを結びます',
          },
        ],
        note: 'READMEによればMacアプリではコンピューター操作とTouch IDによる承認が加わります。ローカルモデルに必要なハードウェアは確認できませんでした。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとネットワーク利用',
        content: [
          '**プライバシーポリシーによると、公開元はチャット、メッセージ、ファイル、アカウントデータを受け取らず、アプリに解析、広告、追跡はありません。** 例外として、マスクされた不具合報告、Cloudflare上のiPhoneとAndroid向けプッシュ通知中継（内容はエンドツーエンド暗号化）、Firebase Analyticsを無効にしたAndroidのFirebase Cloud Messagingが挙げられています。',
          'プロンプト、ファイル、結果は、接続したエンジンに送られます。クラウドを選べばクラウドの提供元へ、ローカルモデルなら自分のマシンだけです。READMEによればDreamshiftは有効にした提供元とサービスとしか通信せず、その一覧はセキュリティモデルにあります。PromptQuorumはネットワーク通信を調べていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプライバシーポリシーとREADMEにある開発元の説明で、PromptQuorumはコードで確認していません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**ローカルモデルでの挙動。** READMEは全エンジンに同じツール、コネクタ、カードが使えるとしていますが、小さなローカルモデルでエージェントがどこまで動くかは検証していません。',
          '**安全機能。** ログイン、カード、SMSコードの承認はセキュリティモデルに説明がありますが、ここでは検証していません。',
          '**スマートフォンアプリ。** ダウンロードページは近日公開としているのにREADMEはApp Storeのページを示しており、ストアは確認していません。',
          '**インストールスクリプト。** サーバー用スクリプトは読んでおらず、実行もしていません。',
          '**経緯。** リポジトリは2026年12月3日の作成と表示され、Taskdeskとしてどれだけ続いたかは確認していません。',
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
            'アプリ': '[Agent Zero](/ja/power-local-llm/agent-zero-review)',
            '対応': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'コーディングもできる最小構成の自律エージェント',
          },
          {
            'アプリ': '[Eigent](/ja/power-local-llm/eigent-review)',
            '対応': 'Mac、Windows、Linux',
            '価格／ライセンス': 'フリーミアム／Apache 2.0',
            '主な違い': '1つのエージェントやチームがファイル、ブラウザー、ターミナルで作業するオープンソースの作業空間。デスクトップアプリはサインインを求める',
          },
          {
            'アプリ': '[Agenta](/ja/power-local-llm/agenta-review)',
            '対応': 'Web、自己ホスト',
            '価格／ライセンス': 'フリーミアム／MIT',
            '主な違い': 'チーム向けの自己ホスト型エージェント作業空間。公式文書では既定でローカル実行は隔離されない',
          },
        ],
        note: 'Dreamshiftはモデル自体を動かすのではなくバックグラウンドのエージェントセッションを管理します。各プロジェクトの最新の対応環境、ライセンス、価格は公式ページで確認してください。ここではDreamshiftとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Dreamshiftはローカルモデルを使えますか。',
            a: 'READMEでは、Claude Code、Codex、Antigravity、OpenRouterと並んでOllamaとLM Studioがエンジンとして挙げられ、接続方法の1つとして「a local model at no cost」が書かれています。各エンジンで使えるDreamshiftの機能は確認していません。',
          },
          {
            q: 'Dreamshiftは誰が作っていますか。',
            a: '法的表示によれば、ドイツDossenheimのSauerbier & Gutberlet GmbHで、業務執行取締役としてJanik SauerbierとTim Gutberletの名前が挙がっています。',
          },
          {
            q: '不具合の報告や質問はどこにすればよいですか。',
            a: 'READMEはGitHub Issues、GitHub Discussions、Discordサーバーを案内しており、セキュリティ上の問題はリポジトリのSECURITY.mdに従います。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Dreamshiftは、判断が必要なときだけカードで知らせる形で、バックグラウンドのエージェントを自分のサーバーで動かし続けられる、新しい無料のMITライセンスの選択肢で、クラウドのエンジンとローカルモデルのどちらも選べます。一方で、公式文書ではエージェントがbypass-permissionsモードで動き通常のチャットは隔離されず、READMEは失敗がお金の損失につながりうると警告し、ダウンロードページではスマートフォンアプリは近日公開で、主張はここでは1つも検証していません。失ってもよいマシンとアカウントを用意できる開発者向けで、比較するならAgent Zero、Eigent、Agentaのレビューも合わせてお読みください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Dreamshiftのサイト](https://dreamshift.dev)と[ダウンロードページ](https://dreamshift.dev/download) — アプリとサーバー用スクリプト、2026年12月25日に確認。',
          '[プライバシーポリシー](https://dreamshift.dev/privacy)と[法的表示](https://dreamshift.dev/legal) — データの流れと公開元、2026年12月25日に確認。',
          '[GitHubのDreamshift](https://github.com/dreamshiftdev/dreamshift) — README、MITライセンス、リリースv0.6.4とリリースフィード、2026年12月25日に確認。',
          '[セキュリティモデル](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) — 権限モード、ネットワーク、鍵、2026年12月25日に確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — コーディングもできる最小構成の自律エージェント。',
          '[Eigentレビュー](/ja/power-local-llm/eigent-review) — エージェントがファイル、ブラウザー、ターミナルで作業するデスクトップの作業空間。',
          '[Agentaレビュー](/ja/power-local-llm/agenta-review) — チーム向けの自己ホスト型エージェント作業空間。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Dreamshift: seus agentes rodam sem pedir permissões',
    seoTitle: 'Dreamshift: seus agentes rodam sem pedir permissões',
    intro: 'O Dreamshift (antes Taskdesk) é um app gratuito com licença MIT que executa agentes de IA em segundo plano no seu próprio computador ou servidor, publicado pela Sauerbier & Gutberlet GmbH com site em [dreamshift.dev](https://dreamshift.dev). Esta análise reflete o site, o README, o modelo de segurança, a política de privacidade, o aviso legal e o feed de versões, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Dreamshift.',
    metaDescription: 'Análise do Dreamshift: segundo seus docs, agentes rodam em modo bypass-permissions e chats normais não são isolados. Modelos locais e instalação.',
    twitterDescription: 'Análise do Dreamshift: segundo seus docs, agentes rodam em modo bypass-permissions e chats normais não são isolados. Modelos locais e instalação.',
    audience: 'Desenvolvedores que querem agentes de IA em segundo plano na própria máquina ou servidor e precisam saber quais motores ele aceita, como se instala e o que significa a permissão padrão antes de conectar contas reais.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Dreamshift',
    targetKeywords: [
      'análise dreamshift',
      'dreamshift taskdesk',
      'dreamshift ollama',
      'dreamshift modelo local',
      'dreamshift segurança',
      'dreamshift vs agent zero',
      'agentes de ia em segundo plano',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Antigravity',
    ],
    current_hardware_mentioned: [
      'Ubuntu 24.04 server',
      'Apple silicon Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**O Dreamshift (versão 0.6.4, lançada em 22 de dezembro de 2026) é um app gratuito com licença MIT que executa agentes de IA em segundo plano no seu computador ou servidor e pode usar um modelo local via Ollama ou LM Studio além de motores na nuvem.** **Seu modelo de segurança diz que os agentes rodam em modo bypass-permissions e que chats normais não são isolados; use uma máquina e contas que você possa se dar ao luxo de perder.**',
    quickAnswerTop: {
      pt: {
        question: 'Posso confiar minhas contas reais ao Dreamshift?',
        answer: 'A PromptQuorum não o testou. O README aconselha começar com uma máquina e contas que você possa perder, porque os agentes agem com seus acessos, arquivos e dinheiro reais.',
        bullets: [
          'Apps de desktop para macOS, Windows e Linux; os agentes rodam em um pequeno servidor Ubuntu ou no seu próprio computador.',
          'Motores: Claude Code, Codex, Antigravity, OpenRouter, Ollama, LM Studio ou qualquer endpoint compatível com a Anthropic; um modelo local é opcional.',
          'Gratuito sob MIT; a conta do modelo e o servidor alugado são pagos a esses provedores.',
          'Segundo a política de privacidade, o editor não recebe seus chats e os apps não têm análise de uso.',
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
        label: 'Antes de instalar o Dreamshift',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Dreamshift?',
        anchor: 'what-is-dreamshift',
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
        label: 'Fluxo de dados e uso de rede',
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
            text: 'O Dreamshift é um app com licença MIT que executa sessões de agentes de IA em segundo plano no seu computador ou servidor e envia um cartão quando uma decisão é necessária.',
          },
          {
            type: 'plain-terms',
            text: 'Você inicia um chat com um agente e fecha o notebook; segundo o projeto, o trabalho continua no seu servidor e você responde às perguntas depois, no app web, de desktop ou do celular.',
          },
        ],
        items: [
          'Manutenção: a versão estável 0.6.4 saiu em 22 de dezembro de 2026 e as versões de desktop e celular vieram em 25 de dezembro de 2026; o GitHub mostra o repositório criado em 3 de dezembro de 2026 com o nome anterior Taskdesk, então não se aplica aviso de projeto abandonado.',
          'Modelos locais: o README lista Ollama e LM Studio ao lado de Claude Code, Codex, Antigravity e OpenRouter e diz que todos os motores recebem as mesmas ferramentas, conectores e cartões; a PromptQuorum não verificou isso para modelos locais.',
          'Hardware: um servidor com 4 vCPU e 8 GB de RAM é chamado de bom começo; as páginas lidas não citam exigência de GPU.',
          'Custo: gratuito sob MIT; você traz uma conta de modelo ou um modelo local, e o servidor alugado é pago ao provedor de hospedagem.',
          'Base: site, README, modelo de segurança, política de privacidade, aviso legal e feed de versões, lidos em 25 de dezembro de 2026, sem testes próprios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Dreamshift. O que se diz sobre suas funções vem do próprio fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Dreamshift',
        content: '**O Dreamshift dá aos agentes seus acessos reais e os executa sem pedir permissões; por isso, a forma como você o configura decide quanto pode dar errado.**',
        items: [
          'O que uma instalação rápida não mostra: segundo o [modelo de segurança](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md), os agentes rodam em modo bypass-permissions, alteram arquivos e executam comandos como seu usuário Unix sem perguntar, e chats normais não são isolados.',
          'Termos das contas: o README diz que o Dreamshift usa o Claude Agent SDK e o Codex SDK, com termos próprios, e que não é afiliado à Anthropic nem à OpenAI; confira os termos do seu provedor antes de conectar uma assinatura.',
          'Instalação: o caminho recomendado é um app de desktop que aluga ou conecta um servidor, e o instalador de servidor da [página de download](https://dreamshift.dev/download) é um script executado como root com `sudo bash`; leia-o antes de rodar.',
          'Alternativas: [Agent Zero](/pt/power-local-llm/agent-zero-review), [Eigent](/pt/power-local-llm/eigent-review) ou [Agenta](/pt/power-local-llm/agenta-review).',
          'O que esta página acrescenta: a permissão padrão, as opções de motor e modelo local e a nota sobre termos de conta em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Dreamshift.',
      },
      overview: {
        id: 'what-is-dreamshift',
        title: 'O que é o Dreamshift?',
        content: [
          '**O Dreamshift é um app que executa cada chat como uma sessão de agente em segundo plano e traz a você apenas as decisões que precisam de você.** Segundo o README, uma sessão é um agente como Claude Code, Codex, Antigravity ou um modelo à sua escolha no seu computador ou servidor; a cada parada um orquestrador decide se continua, responde pelo agente ou pergunta a você, e a pergunta chega como um cartão com botões em uma lista chamada «Needs you».',
          'O projeto se chamava Taskdesk antes da mudança de nome, e comandos, pastas e configurações que dizem `taskdesk` continuam funcionando, segundo o README. Tem licença MIT e é publicado pela Sauerbier & Gutberlet GmbH em Dossenheim, Alemanha, conforme seu [aviso legal](https://dreamshift.dev/legal); o código está em [dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift). O README também descreve chats agendados, «Bots» de longa duração com orçamento, um navegador por agente com logins salvos e um servidor compartilhado para equipes; a PromptQuorum não testou nada disso.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Dreamshift se instala como app de desktop para macOS, Windows ou Linux, ou como script em um servidor Ubuntu; os apps de celular constam com ressalvas.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'App de desktop (macOS)',
            'Como obter': '`.dmg` para Apple silicon ou Intel na [página de download](https://dreamshift.dev/download)',
          },
          {
            'Opção': 'App de desktop (Windows)',
            'Como obter': '`DreamshiftSetup.exe` para Windows 10 ou 11 na [página de download](https://dreamshift.dev/download)',
          },
          {
            'Opção': 'App de desktop (Linux)',
            'Como obter': '`apt` ou `dnf` dos repositórios do projeto, ou um `.deb`, `.rpm` ou AppImage',
          },
          {
            'Opção': 'Servidor',
            'Como obter': 'A página de download traz um script de uma linha, executado com `sudo` em um servidor Ubuntu novo',
          },
          {
            'Opção': 'Apps de celular',
            'Como obter': 'O README liga uma página do iPhone na App Store e lista o Google Play como em breve; a página de download mostra ambos como «Coming soon»',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito, MIT; contas de modelo e servidores alugados são pagos aos seus provedores',
          },
          {
            'Opção': 'Site',
            'Como obter': '[dreamshift.dev](https://dreamshift.dev)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[dreamshift.dev/privacy](https://dreamshift.dev/privacy)',
          },
        ],
        note: 'O GitHub lista a versão estável v0.6.4 de 22 de dezembro de 2026 e um build de desktop 0.6.5 de 25 de dezembro de 2026. A PromptQuorum não instalou nenhum.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Dreamshift exige um computador Mac, Windows ou Linux para o app de desktop ou um servidor Ubuntu 24.04 para os agentes, além de uma conta de modelo ou um modelo local.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Computador',
            'O que dizem as fontes': 'macOS (Apple silicon M1 ou mais novo, ou Intel), Windows 10 ou 11, ou Linux (Ubuntu, Debian, Fedora) para o app de desktop',
          },
          {
            Item: 'Servidor',
            'O que dizem as fontes': 'Ubuntu 24.04; 4 vCPU e 8 GB de RAM descritos como bom começo',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'Só o serviço exige Linux ou macOS; um PC com Windows usa o app de desktop ou web para alcançar um servidor',
          },
          {
            Item: 'Motor',
            'O que dizem as fontes': 'Uma conta Claude, Codex, Google ou OpenRouter, ou um modelo local via Ollama ou LM Studio que você mesmo configura',
          },
          {
            Item: 'GPU ou VRAM',
            'O que dizem as fontes': 'Nenhum valor informado; depende do modelo escolhido',
          },
          {
            Item: 'Rede',
            'O que dizem as fontes': 'A interface web não fica na internet pública; uma rede privada embutida liga os dispositivos ao servidor, segundo o modelo de segurança',
          },
        ],
        note: 'O README diz que o app de Mac acrescenta uso do computador e aprovações com Touch ID; a PromptQuorum não conseguiu confirmar as exigências de hardware de um modelo local.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e uso de rede',
        content: [
          '**A política de privacidade diz que o editor não recebe seus chats, mensagens, arquivos nem dados de conta, e que os apps não têm análise de uso, anúncios nem rastreamento.** Ela cita exceções: relatórios de erro mascarados, um relay de push para notificações de iPhone e Android na Cloudflare com conteúdo criptografado de ponta a ponta e o Firebase Cloud Messaging no Android com o Firebase Analytics desativado.',
          'Prompts, arquivos e resultados continuam indo ao motor que você conectar: um provedor na nuvem, se escolher um, ou apenas sua própria máquina com um modelo local. O README diz que o Dreamshift só fala com os provedores e serviços que você ativa e os lista no modelo de segurança; a PromptQuorum não inspecionou o tráfego de rede.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do fabricante tiradas da política de privacidade e do README; a PromptQuorum não as verificou no código.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Comportamento com modelos locais.** O README diz que cada motor recebe as mesmas ferramentas, conectores e cartões; o desempenho dos agentes com um modelo local pequeno não foi testado.',
          '**Controles de segurança.** As aprovações para logins, cartões e códigos SMS são descritas no modelo de segurança; não foram testadas aqui.',
          '**Apps de celular.** A página de download os mostra como em breve enquanto o README liga uma página da App Store; as lojas não foram verificadas.',
          '**Script de instalação.** O script do servidor não foi lido nem executado.',
          '**Histórico.** O repositório mostra criação em 3 de dezembro de 2026; não se verificou quanto tempo o projeto existiu como Taskdesk.',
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
            App: '[Agent Zero](/pt/power-local-llm/agent-zero-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Agente autônomo mínimo com capacidade de programar',
          },
          {
            App: '[Eigent](/pt/power-local-llm/eigent-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / Apache 2.0',
            'Principal diferença': 'Espaço aberto em que um agente ou equipe trabalha nos seus arquivos, navegador e terminal; o app de desktop pede login',
          },
          {
            App: '[Agenta](/pt/power-local-llm/agenta-review)',
            Plataformas: 'Web, auto-hospedado',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Espaço de agentes auto-hospedável para equipes; segundo seus docs, execuções locais não são isoladas por padrão',
          },
        ],
        note: 'O Dreamshift gerencia sessões de agentes em segundo plano em vez de executar um modelo; confirme plataformas, licença e preço atuais de cada projeto na página dele. Nenhum foi testado contra o Dreamshift aqui.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Dreamshift pode usar um modelo local?',
            a: 'Segundo o README, Ollama e LM Studio constam como motores ao lado de Claude Code, Codex, Antigravity e OpenRouter, e «a local model at no cost» é citado como uma forma de conectar. Não se verificou quais funções do Dreamshift funcionam com cada motor.',
          },
          {
            q: 'Quem faz o Dreamshift?',
            a: 'A Sauerbier & Gutberlet GmbH, de Dossenheim (Alemanha), segundo seu aviso legal, que nomeia Janik Sauerbier e Tim Gutberlet como diretores.',
          },
          {
            q: 'Como relato um bug ou peço ajuda?',
            a: 'O README aponta para GitHub Issues, GitHub Discussions e um servidor do Discord; problemas de segurança vão pelo arquivo SECURITY.md do repositório.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Dreamshift é um jeito jovem, gratuito e com licença MIT de manter agentes em segundo plano no seu próprio servidor com cartões para as decisões, e deixa escolher entre um motor na nuvem e um modelo local. Em contrapartida, seus docs dizem que os agentes rodam em modo bypass-permissions com chats normais não isolados, o README avisa que erros podem custar dinheiro, a página de download mostra os apps de celular como em breve e nenhuma de suas afirmações foi testada aqui. Serve para desenvolvedores que podem dedicar uma máquina e contas que possam perder; quem compara opções deve ler também as análises de Agent Zero, Eigent e Agenta.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Dreamshift](https://dreamshift.dev) e [página de download](https://dreamshift.dev/download) — apps e script de servidor, consultados em 25 de dezembro de 2026.',
          '[Política de privacidade](https://dreamshift.dev/privacy) e [aviso legal](https://dreamshift.dev/legal) — fluxo de dados e editor, consultados em 25 de dezembro de 2026.',
          '[Dreamshift no GitHub](https://github.com/dreamshiftdev/dreamshift) — README, licença MIT, versão v0.6.4 e feed de versões, consultados em 25 de dezembro de 2026.',
          '[Modelo de segurança](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) — modo de permissões, rede e chaves, consultado em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo mínimo com capacidade de programar.',
          '[Análise do Eigent](/pt/power-local-llm/eigent-review) — um espaço de desktop em que agentes trabalham em arquivos, navegador e terminal.',
          '[Análise do Agenta](/pt/power-local-llm/agenta-review) — um espaço de agentes auto-hospedável para equipes.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Dreamshift: وكلاؤه يعملون دون طلب أذونات منك أثناء العمل',
    seoTitle: 'Dreamshift: وكلاؤه يعملون دون طلب أذونات منك أثناء العمل',
    intro: 'Dreamshift (كان اسمه Taskdesk) تطبيق مجاني برخصة MIT يشغّل وكلاء ذكاء اصطناعي في الخلفية على حاسوبك أو خادمك، تنشره شركة Sauerbier & Gutberlet GmbH وموقعه [dreamshift.dev](https://dreamshift.dev). تعكس هذه المراجعة موقعه وملف README ونموذج الأمان وسياسة الخصوصية والإشعار القانوني وخلاصة الإصدارات، وقد اطُّلع عليها في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Dreamshift ولم تختبره.',
    metaDescription: 'مراجعة Dreamshift: تقول وثائقه إن الوكلاء يعملون بوضع bypass-permissions وإن المحادثات العادية غير معزولة. النماذج المحلية والتثبيت والبدائل.',
    twitterDescription: 'مراجعة Dreamshift: تقول وثائقه إن الوكلاء يعملون بوضع bypass-permissions وإن المحادثات العادية غير معزولة. النماذج المحلية والتثبيت والبدائل.',
    audience: 'مطوّرون يريدون تشغيل وكلاء ذكاء اصطناعي في الخلفية على جهازهم أو خادمهم، ويحتاجون إلى معرفة المحركات المدعومة وطريقة التثبيت ومعنى الإذن الافتراضي قبل ربط حسابات حقيقية.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Dreamshift',
    targetKeywords: [
      'مراجعة dreamshift',
      'dreamshift taskdesk',
      'dreamshift ollama',
      'dreamshift نموذج محلي',
      'أمان dreamshift',
      'dreamshift مقابل agent zero',
      'وكلاء ذكاء اصطناعي في الخلفية',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Antigravity',
    ],
    current_hardware_mentioned: [
      'Ubuntu 24.04 server',
      'Apple silicon Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dreamshift (الإصدار 0.6.4، صدر في 22 ديسمبر 2026) تطبيق مجاني برخصة MIT يشغّل وكلاء ذكاء اصطناعي في الخلفية على حاسوبك أو خادمك، ويمكنه تشغيل نموذج محلي عبر Ollama أو LM Studio إضافة إلى المحركات السحابية.** **يقول نموذج الأمان فيه إن الوكلاء يعملون بوضع bypass-permissions وإن المحادثات العادية غير معزولة، فاستخدمه على جهاز وحسابات تتحمّل خسارتها.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنني أن أمنح Dreamshift حساباتي الحقيقية؟',
        answer: 'لم تختبره PromptQuorum. ينصح README بالبدء بجهاز وحسابات تتحمّل خسارتها، لأن الوكلاء يعملون بتسجيلات دخولك وملفاتك وأموالك الحقيقية.',
        bullets: [
          'تطبيقات سطح مكتب لأنظمة macOS وWindows وLinux؛ ويعمل الوكلاء على خادم Ubuntu صغير أو على حاسوبك.',
          'المحركات: Claude Code وCodex وAntigravity وOpenRouter وOllama وLM Studio أو أي نقطة اتصال متوافقة مع Anthropic؛ والنموذج المحلي اختياري.',
          'مجاني برخصة MIT؛ ويُدفع ثمن حساب النموذج والخادم المستأجر لمزوّديهما.',
          'بحسب سياسة الخصوصية، لا يتلقى الناشر محادثاتك ولا تتضمن التطبيقات أدوات تحليل.',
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
        label: 'قبل تثبيت Dreamshift',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Dreamshift؟',
        anchor: 'what-is-dreamshift',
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
        label: 'تدفق البيانات واستخدام الشبكة',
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
            text: 'Dreamshift تطبيق برخصة MIT يشغّل جلسات وكلاء الذكاء الاصطناعي في الخلفية على حاسوبك أو خادمك ويرسل إليك بطاقة حين يلزم قرار.',
          },
          {
            type: 'plain-terms',
            text: 'تبدأ محادثة مع وكيل وتغلق الحاسوب المحمول؛ وبحسب المشروع يستمر العمل على خادمك، وتجيب عن أسئلته لاحقًا من تطبيق الويب أو سطح المكتب أو الهاتف.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار المستقر 0.6.4 في 22 ديسمبر 2026 وتبعته نسخ سطح المكتب والهاتف في 25 ديسمبر 2026؛ ويُظهر GitHub أن المستودع أُنشئ في 3 ديسمبر 2026 باسمه السابق Taskdesk، فلا ينطبق تحذير المشروع المهجور.',
          'النماذج المحلية: يذكر README منصتي Ollama وLM Studio إلى جانب Claude Code وCodex وAntigravity وOpenRouter، ويقول إن جميع المحركات تحصل على الأدوات والموصلات والبطاقات نفسها؛ ولم تتحقق PromptQuorum من ذلك للنماذج المحلية.',
          'العتاد: يُوصف خادم بأربع نوى افتراضية و8 غيغابايت من الذاكرة بأنه بداية جيدة؛ ولا تذكر الصفحات المقروءة أي شرط لوحدة معالجة رسومات.',
          'التكلفة: مجاني برخصة MIT؛ تأتي بحساب نموذج أو بنموذج محلي، ويُدفع الخادم المستأجر لمزوّد الاستضافة.',
          'الأساس: الموقع وREADME ونموذج الأمان وسياسة الخصوصية والإشعار القانوني وخلاصة الإصدارات، قُرئت في 25 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Dreamshift ولم تشغّله ولم تقِس أداءه. وما يُقال عن وظائفه من كلام الجهة المطوّرة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Dreamshift',
        content: '**يمنح Dreamshift الوكلاء تسجيلات دخولك الحقيقية ويشغّلهم دون طلب أذونات، لذا فطريقة إعداده تحدد حجم ما قد يسوء.**',
        items: [
          'ما لا يظهره التثبيت السريع: بحسب [نموذج الأمان](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) يعمل الوكلاء بوضع bypass-permissions، ويغيّرون الملفات وينفذون الأوامر بصفة مستخدم Unix دون سؤال، والمحادثات العادية غير معزولة.',
          'شروط الحسابات: يقول README إن Dreamshift يستخدم Claude Agent SDK وCodex SDK ولكل منهما شروطه، وإنه غير تابع لـ Anthropic أو OpenAI؛ راجع شروط مزوّدك قبل ربط اشتراك.',
          'الإعداد: الطريق الموصى به تطبيق سطح مكتب يستأجر خادمًا أو يتصل بخادم، ومثبّت الخادم في [صفحة التنزيل](https://dreamshift.dev/download) سكربت يُشغَّل بصلاحية root عبر `sudo bash`، فاقرأه قبل تشغيله.',
          'البدائل: [Agent Zero](/ar/power-local-llm/agent-zero-review) أو [Eigent](/ar/power-local-llm/eigent-review) أو [Agenta](/ar/power-local-llm/agenta-review).',
          'ما تضيفه هذه الصفحة: الإذن الافتراضي وخيارات المحرك والنموذج المحلي وملاحظة شروط الحسابات في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Dreamshift ولم تختبره.',
      },
      overview: {
        id: 'what-is-dreamshift',
        title: 'ما هو Dreamshift؟',
        content: [
          '**Dreamshift تطبيق يشغّل كل محادثة كجلسة وكيل في الخلفية ولا يعرض عليك إلا القرارات التي تحتاج إليك.** بحسب README الجلسة وكيل مثل Claude Code أو Codex أو Antigravity أو نموذج تختاره على حاسوبك أو خادمك؛ وبعد كل توقف يقرر منسّق هل يواصل أو يجيب عن الوكيل أو يسألك، ويصلك السؤال بطاقة بأزرار في قائمة اسمها «Needs you».',
          'كان المشروع يسمى Taskdesk قبل تغيير اسمه، ولا تزال الأوامر والمجلدات والإعدادات التي تحمل `taskdesk` تعمل بحسب README. وهو برخصة MIT وتنشره بحسب [إشعاره القانوني](https://dreamshift.dev/legal) شركة Sauerbier & Gutberlet GmbH في Dossenheim بألمانيا؛ والشيفرة في [dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift). ويصف README أيضًا محادثات مجدولة و«Bots» طويلة التشغيل بميزانية ومتصفحًا لكل وكيل بتسجيلات دخول محفوظة وخادمًا مشتركًا للفرق؛ ولم تجرّب PromptQuorum شيئًا من ذلك.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُثبَّت Dreamshift كتطبيق سطح مكتب لأنظمة macOS أو Windows أو Linux، أو كسكربت على خادم Ubuntu؛ وتطبيقات الهاتف مذكورة مع تحفظات.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'تطبيق سطح المكتب (macOS)',
            'كيفية الحصول عليه': 'ملف `.dmg` لمعالج Apple silicon أو Intel من [صفحة التنزيل](https://dreamshift.dev/download)',
          },
          {
            'الخيار': 'تطبيق سطح المكتب (Windows)',
            'كيفية الحصول عليه': 'الملف `DreamshiftSetup.exe` لنظام Windows 10 أو 11 من [صفحة التنزيل](https://dreamshift.dev/download)',
          },
          {
            'الخيار': 'تطبيق سطح المكتب (Linux)',
            'كيفية الحصول عليه': '`apt` أو `dnf` من مستودعات المشروع، أو `.deb` أو `.rpm` أو AppImage',
          },
          {
            'الخيار': 'الخادم',
            'كيفية الحصول عليه': 'تعرض صفحة التنزيل سكربتًا من سطر واحد يُشغَّل بـ `sudo` على خادم Ubuntu جديد',
          },
          {
            'الخيار': 'تطبيقات الهاتف',
            'كيفية الحصول عليه': 'يربط README صفحة iPhone في App Store ويذكر Google Play «قريبًا»؛ أما صفحة التنزيل فتعرض كليهما بعبارة «Coming soon»',
          },
          {
            'الخيار': 'السعر',
            'كيفية الحصول عليه': 'مجاني، MIT؛ وتُدفع حسابات النماذج والخوادم المستأجرة لمزوّديها',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيفية الحصول عليه': '[dreamshift.dev](https://dreamshift.dev)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[dreamshift.dev/privacy](https://dreamshift.dev/privacy)',
          },
        ],
        note: 'يسرد GitHub الإصدار المستقر v0.6.4 بتاريخ 22 ديسمبر 2026 ونسخة سطح مكتب 0.6.5 بتاريخ 25 ديسمبر 2026. ولم تثبّت PromptQuorum أيًّا منها.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحتاج Dreamshift إلى حاسوب Mac أو Windows أو Linux لتطبيق سطح المكتب أو خادم Ubuntu 24.04 للوكلاء، إضافة إلى حساب نموذج أو نموذج محلي.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'الحاسوب',
            'ما تقوله المصادر': 'لتطبيق سطح المكتب: macOS (Apple silicon من M1 فأحدث، أو Intel) أو Windows 10 أو 11 أو Linux (Ubuntu وDebian وFedora)',
          },
          {
            'البند': 'الخادم',
            'ما تقوله المصادر': 'Ubuntu 24.04؛ ويوصف 4 نوى افتراضية و8 غيغابايت ذاكرة بأنه بداية جيدة',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'الخدمة وحدها تحتاج Linux أو macOS؛ وحاسوب Windows يستخدم تطبيق سطح المكتب أو الويب للوصول إلى خادم',
          },
          {
            'البند': 'المحرك',
            'ما تقوله المصادر': 'حساب Claude أو Codex أو Google أو OpenRouter، أو نموذج محلي عبر Ollama أو LM Studio تُعدّه بنفسك',
          },
          {
            'البند': 'وحدة الرسوميات أو VRAM',
            'ما تقوله المصادر': 'لا يُذكر رقم؛ يتوقف على النموذج الذي تختاره',
          },
          {
            'البند': 'الشبكة',
            'ما تقوله المصادر': 'بحسب نموذج الأمان، واجهة الويب ليست على الإنترنت العام؛ وتربط شبكة خاصة مدمجة الأجهزة بالخادم',
          },
        ],
        note: 'يقول README إن تطبيق Mac يضيف التحكم بالحاسوب وموافقات Touch ID؛ ولم تستطع PromptQuorum تأكيد متطلبات العتاد لنموذج محلي.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات واستخدام الشبكة',
        content: [
          '**تقول سياسة الخصوصية إن الناشر لا يتلقى محادثاتك ولا رسائلك ولا ملفاتك ولا بيانات حسابك، وإن التطبيقات لا تتضمن تحليلات أو إعلانات أو تتبعًا.** وتذكر استثناءات: تقارير أخطاء مموَّهة، ومرحّل إشعارات لهاتفي iPhone وAndroid على Cloudflare بمحتوى مشفّر من طرف إلى طرف، وFirebase Cloud Messaging على Android مع إيقاف Firebase Analytics.',
          'تذهب الأوامر والملفات والنتائج إلى المحرك الذي تربطه: مزوّد سحابي إن اخترته، أو جهازك وحده مع نموذج محلي. ويقول README إن Dreamshift لا يتواصل إلا مع المزوّدين والخدمات التي تفعّلها ويسردها في نموذج الأمان؛ ولم تفحص PromptQuorum حركة الشبكة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الجهة المطوّرة من سياسة الخصوصية وREADME؛ ولم تتحقق PromptQuorum منها في الشيفرة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**سلوك النماذج المحلية.** يقول README إن كل محرك يحصل على الأدوات والموصلات والبطاقات نفسها؛ ولم يُختبر أداء الوكلاء مع نموذج محلي صغير.',
          '**ضوابط الأمان.** تُوصف موافقات تسجيلات الدخول والبطاقات ورموز الرسائل القصيرة في نموذج الأمان؛ ولم تُختبر هنا.',
          '**تطبيقات الهاتف.** تعرضها صفحة التنزيل «قريبًا» بينما يربط README صفحة في App Store؛ ولم تُفحص المتاجر.',
          '**سكربت التثبيت.** لم يُقرأ سكربت الخادم ولم يُشغَّل.',
          '**التاريخ.** يُظهر المستودع إنشاءه في 3 ديسمبر 2026؛ ولم يُتحقق من المدة التي وُجد فيها المشروع باسم Taskdesk.',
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
            'التطبيق': '[Agent Zero](/ar/power-local-llm/agent-zero-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'وكيل مستقل بسيط قادر على البرمجة',
          },
          {
            'التطبيق': '[Eigent](/ar/power-local-llm/eigent-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني جزئيًا / Apache 2.0',
            'الفرق الأبرز': 'مساحة عمل مفتوحة المصدر يعمل فيها وكيل أو فريق على ملفاتك ومتصفحك وطرفيتك؛ ويطلب تطبيق سطح المكتب تسجيل الدخول',
          },
          {
            'التطبيق': '[Agenta](/ar/power-local-llm/agenta-review)',
            'المنصات': 'ويب، استضافة ذاتية',
            'السعر / الترخيص': 'مجاني جزئيًا / MIT',
            'الفرق الأبرز': 'مساحة وكلاء للفرق قابلة للاستضافة الذاتية؛ وتقول وثائقه إن التشغيل المحلي غير معزول افتراضيًا',
          },
        ],
        note: 'يدير Dreamshift جلسات الوكلاء في الخلفية ولا يشغّل نموذجًا بنفسه؛ فتأكد من المنصات والترخيص والسعر الحالية لكل مشروع في صفحته. ولم يُختبر أي منها مقابل Dreamshift هنا.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستطيع Dreamshift استخدام نموذج محلي؟',
            a: 'بحسب README، تُذكر Ollama وLM Studio محركين إلى جانب Claude Code وCodex وAntigravity وOpenRouter، ويُذكر «a local model at no cost» طريقة للربط. ولم يُتحقق من الوظائف التي تعمل مع كل محرك.',
          },
          {
            q: 'من يصنع Dreamshift؟',
            a: 'شركة Sauerbier & Gutberlet GmbH في Dossenheim بألمانيا بحسب إشعارها القانوني، الذي يسمّي Janik Sauerbier وTim Gutberlet مديرين.',
          },
          {
            q: 'كيف أبلّغ عن خطأ أو أطلب مساعدة؟',
            a: 'يشير README إلى GitHub Issues وGitHub Discussions وخادم Discord، وتُرسل مشكلات الأمان وفق ملف SECURITY.md في المستودع.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Dreamshift وسيلة حديثة ومجانية برخصة MIT لإبقاء وكلاء الخلفية يعملون على خادمك مع بطاقات للقرارات، وتتيح الاختيار بين محرك سحابي ونموذج محلي. في المقابل، تقول وثائقه إن الوكلاء يعملون بوضع bypass-permissions وإن المحادثات العادية غير معزولة، ويحذّر README من أن الأخطاء قد تكلّف مالًا، وتعرض صفحة التنزيل تطبيقات الهاتف «قريبًا»، ولم يُختبر أي من ادعاءاته هنا. يناسب المطوّرين القادرين على تخصيص جهاز وحسابات يتحملون خسارتها؛ ومن يقارن الخيارات فليقرأ أيضًا مراجعات Agent Zero وEigent وAgenta.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Dreamshift](https://dreamshift.dev) و[صفحة التنزيل](https://dreamshift.dev/download) — التطبيقات وسكربت الخادم، اطُّلع عليهما في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://dreamshift.dev/privacy) و[الإشعار القانوني](https://dreamshift.dev/legal) — تدفق البيانات والناشر، اطُّلع عليهما في 25 ديسمبر 2026.',
          '[Dreamshift على GitHub](https://github.com/dreamshiftdev/dreamshift) — README ورخصة MIT والإصدار v0.6.4 وخلاصة الإصدارات، اطُّلع عليها في 25 ديسمبر 2026.',
          '[نموذج الأمان](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) — وضع الأذونات والشبكة والمفاتيح، اطُّلع عليه في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل بسيط قادر على البرمجة.',
          '[مراجعة Eigent](/ar/power-local-llm/eigent-review) — مساحة عمل لسطح المكتب يعمل فيها الوكلاء على الملفات والمتصفح والطرفية.',
          '[مراجعة Agenta](/ar/power-local-llm/agenta-review) — مساحة وكلاء للفرق قابلة للاستضافة الذاتية.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Dreamshift：智能体运行时无需权限确认',
    seoTitle: 'Dreamshift：智能体无需权限确认即可运行',
    intro: 'Dreamshift（原名 Taskdesk）是一款免费、采用 MIT 许可的应用，可在你自己的电脑或服务器上运行后台 AI 智能体，由 Sauerbier & Gutberlet GmbH 发布，网站为 [dreamshift.dev](https://dreamshift.dev)。本文依据 2026 年 12 月 25 日查阅的网站、README、安全模型、隐私政策、法律声明和发布源；PromptQuorum 未安装也未测试过 Dreamshift。',
    metaDescription: 'Dreamshift 评测：其文档称智能体以 bypass-permissions 模式运行，普通聊天不做隔离。含本地模型、安装方式和替代方案。',
    twitterDescription: 'Dreamshift 评测：其文档称智能体以 bypass-permissions 模式运行，普通聊天不做隔离。含本地模型、安装方式和替代方案。',
    audience: '想在自己的机器或服务器上运行后台 AI 智能体的开发者，需要在连接真实账户之前了解它支持哪些引擎、如何安装以及默认权限设置的含义。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dreamshift 评测',
    targetKeywords: [
      'dreamshift 评测',
      'dreamshift taskdesk',
      'dreamshift ollama',
      'dreamshift 本地模型',
      'dreamshift 安全',
      'dreamshift 对比 agent zero',
      '后台 AI 智能体',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Antigravity',
    ],
    current_hardware_mentioned: [
      'Ubuntu 24.04 server',
      'Apple silicon Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dreamshift（版本 0.6.4，2026 年 12 月 22 日发布）是一款免费、采用 MIT 许可的应用，在你的电脑或服务器上运行后台 AI 智能体，除云端引擎外也可通过 Ollama 或 LM Studio 调用本地模型。** **其安全模型称，智能体以 bypass-permissions 模式运行，普通聊天不做隔离，请使用你承担得起损失的机器和账户。**',
    quickAnswerTop: {
      zh: {
        question: '可以把真实账户交给 Dreamshift 吗？',
        answer: 'PromptQuorum 未测试。README 建议先在承担得起损失的机器和账户上使用，因为智能体会用你真实的登录、文件和资金工作。',
        bullets: [
          '提供 macOS、Windows 和 Linux 桌面应用；智能体运行在小型 Ubuntu 服务器或你自己的电脑上。',
          '引擎包括 Claude Code、Codex、Antigravity、OpenRouter、Ollama、LM Studio 或任何兼容 Anthropic 的端点；本地模型为可选。',
          '采用 MIT 许可，免费；模型账户和租用的服务器需向相应提供商付费。',
          '据其隐私政策，发布方不接收你的聊天，应用不含分析功能。',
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
        label: '安装 Dreamshift 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Dreamshift 是什么？',
        anchor: 'what-is-dreamshift',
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
        label: '数据流向与网络使用',
        anchor: 'privacy',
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
            text: 'Dreamshift 是一款采用 MIT 许可的应用，在你的电脑或服务器上于后台运行 AI 智能体会话，需要你决策时向你发送卡片。',
          },
          {
            type: 'plain-terms',
            text: '你与智能体开始聊天后合上笔记本；据项目介绍，工作会在你的服务器上继续，你稍后再通过网页、桌面或手机应用回答它的问题。',
          },
        ],
        items: [
          '维护：稳定版 0.6.4 于 2026 年 12 月 22 日发布，桌面和手机构建于 2026 年 12 月 25 日跟进；GitHub 显示仓库创建于 2026 年 12 月 3 日，旧名为 Taskdesk，因此不适用停更警告。',
          '本地模型：README 在 Claude Code、Codex、Antigravity 和 OpenRouter 之外列出了 Ollama 和 LM Studio，并称所有引擎使用相同的工具、连接器和卡片；PromptQuorum 未针对本地模型核实。',
          '硬件：4 个 vCPU 和 8 GB 内存的服务器被称为不错的起点；已读页面未提出 GPU 要求。',
          '费用：MIT 许可，免费；模型账户或本地模型需自备，租用的服务器向托管商付费。',
          '依据：2026 年 12 月 25 日阅读的网站、README、安全模型、隐私政策、法律声明和发布源，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测评 Dreamshift。关于其功能的说法均来自开发方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Dreamshift 之前',
        content: '**Dreamshift 把你真实的登录交给智能体并让其无需权限确认地运行，因此你如何配置它决定了可能出多大问题。**',
        items: [
          '快速安装看不到的是：据[安全模型](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md)，智能体以 bypass-permissions 模式运行，以其 Unix 用户身份不经询问地修改文件、执行命令，普通聊天不做隔离。',
          '账户条款：README 称 Dreamshift 使用 Claude Agent SDK 和 Codex SDK，二者各有自己的条款，且它与 Anthropic、OpenAI 无关联；连接订阅前请先查看你的提供商条款。',
          '安装：推荐方式是桌面应用，由它租用或连接服务器；[下载页](https://dreamshift.dev/download)上的服务器安装程序是以 root 身份用 `sudo bash` 运行的脚本，运行前请先阅读。',
          '替代方案：[Agent Zero](/zh/power-local-llm/agent-zero-review)、[Eigent](/zh/power-local-llm/eigent-review) 或 [Agenta](/zh/power-local-llm/agenta-review)。',
          '本页补充：默认权限设置、引擎与本地模型选项以及账户条款提示，集中在一处。',
        ],
        note: '2026 年 12 月 25 日阅读；PromptQuorum 未安装也未测试 Dreamshift。',
      },
      overview: {
        id: 'what-is-dreamshift',
        title: 'Dreamshift 是什么？',
        content: [
          '**Dreamshift 是一款应用，把每次聊天作为后台智能体会话运行，只把需要你决策的事项带给你。** 据 README，会话是运行在你电脑或服务器上的智能体，例如 Claude Code、Codex、Antigravity 或你选的模型；每次停下后，编排器决定继续、代智能体回答还是询问你，问题以带按钮的卡片形式出现在名为“Needs you”的列表中。',
          '项目更名前叫 Taskdesk，据 README，写有 `taskdesk` 的命令、文件夹和设置仍然有效。它采用 MIT 许可，据其[法律声明](https://dreamshift.dev/legal)，由德国 Dossenheim 的 Sauerbier & Gutberlet GmbH 发布；代码在 [dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)。README 还介绍了定时聊天、带预算的长期运行“Bots”、每个智能体带已保存登录的浏览器以及团队共享服务器；PromptQuorum 均未试用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Dreamshift 可作为 macOS、Windows 或 Linux 桌面应用安装，也可作为脚本装在 Ubuntu 服务器上；手机应用附带说明。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': '桌面应用（macOS）',
            '获取方式': '[下载页](https://dreamshift.dev/download)上适用于 Apple silicon 或 Intel 的 `.dmg`',
          },
          {
            '选项': '桌面应用（Windows）',
            '获取方式': '[下载页](https://dreamshift.dev/download)上适用于 Windows 10 或 11 的 `DreamshiftSetup.exe`',
          },
          {
            '选项': '桌面应用（Linux）',
            '获取方式': '项目仓库的 `apt` 或 `dnf`，或 `.deb`、`.rpm`、AppImage',
          },
          {
            '选项': '服务器',
            '获取方式': '下载页给出一行脚本，在全新的 Ubuntu 服务器上用 `sudo` 运行',
          },
          {
            '选项': '手机应用',
            '获取方式': 'README 链接了 iPhone 的 App Store 页面，并称 Google Play 即将推出；下载页则把两者都标为“Coming soon”',
          },
          {
            '选项': '价格',
            '获取方式': '免费，MIT；模型账户和租用的服务器向各自提供商付费',
          },
          {
            '选项': '官方网站',
            '获取方式': '[dreamshift.dev](https://dreamshift.dev)',
          },
          {
            '选项': '源代码',
            '获取方式': '[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[dreamshift.dev/privacy](https://dreamshift.dev/privacy)',
          },
        ],
        note: 'GitHub 列有 2026 年 12 月 22 日的稳定版 v0.6.4 和 2026 年 12 月 25 日的桌面构建 0.6.5。PromptQuorum 均未安装。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**Dreamshift 需要用于桌面应用的 Mac、Windows 或 Linux 电脑，或用于智能体的 Ubuntu 24.04 服务器，另需模型账户或本地模型。**',
        ],
        columns: [
          '项目',
          '资料所述',
        ],
        rows: [
          {
            '项目': '电脑',
            '资料所述': '桌面应用：macOS（Apple silicon M1 或更新，或 Intel）、Windows 10 或 11，或 Linux（Ubuntu、Debian、Fedora）',
          },
          {
            '项目': '服务器',
            '资料所述': 'Ubuntu 24.04；4 个 vCPU 和 8 GB 内存被称为不错的起点',
          },
          {
            '项目': 'Windows',
            '资料所述': '只有服务本身需要 Linux 或 macOS；Windows 电脑通过桌面应用或网页应用连接服务器',
          },
          {
            '项目': '引擎',
            '资料所述': 'Claude、Codex、Google 或 OpenRouter 账户，或你自己配置的、通过 Ollama 或 LM Studio 使用的本地模型',
          },
          {
            '项目': 'GPU 或显存',
            '资料所述': '未给出数字；取决于所选模型',
          },
          {
            '项目': '网络',
            '资料所述': '据安全模型，网页界面不在公网上；内置专用网络把设备连到服务器',
          },
        ],
        note: '据 README，Mac 应用额外提供电脑操作和 Touch ID 授权；PromptQuorum 未能确认本地模型所需的硬件。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与网络使用',
        content: [
          '**隐私政策称，发布方不接收你的聊天、消息、文件或账户数据，应用不含分析、广告或跟踪。** 其列出的例外包括：经遮蔽的错误报告、托管在 Cloudflare 的 iPhone 和 Android 推送通知中继（内容端到端加密），以及关闭 Firebase Analytics 的 Android 版 Firebase Cloud Messaging。',
          '提示词、文件和结果仍会发往你连接的引擎：选云端则发往云端提供商，用本地模型则只在你自己的机器上。README 称 Dreamshift 只与你开启的提供商和服务通信，清单见安全模型；PromptQuorum 未检查网络流量。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发方在隐私政策和 README 中的说法；PromptQuorum 未对照代码核实。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**本地模型表现。** README 称每个引擎使用相同的工具、连接器和卡片；智能体搭配小型本地模型的效果未测试。',
          '**安全控制。** 登录、银行卡和短信验证码的授权在安全模型中有说明，此处未测试。',
          '**手机应用。** 下载页标为即将推出，而 README 链接了 App Store 页面；未核查应用商店。',
          '**安装脚本。** 服务器脚本未阅读也未运行。',
          '**历史。** 仓库显示创建于 2026 年 12 月 3 日；该项目以 Taskdesk 之名存续了多久，未核查。',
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
            '应用': '[Agent Zero](/zh/power-local-llm/agent-zero-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '具备编码能力的极简自主智能体',
          },
          {
            '应用': '[Eigent](/zh/power-local-llm/eigent-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费增值 / Apache 2.0',
            '主要区别': '开源工作区，一个智能体或团队处理你的文件、浏览器和终端；桌面应用要求登录',
          },
          {
            '应用': '[Agenta](/zh/power-local-llm/agenta-review)',
            '平台': '网页、自托管',
            '价格 / 许可证': '免费增值 / MIT',
            '主要区别': '面向团队、可自托管的智能体工作区；其文档称本地运行默认不做隔离',
          },
        ],
        note: 'Dreamshift 管理后台智能体会话，自身并不运行模型；请到各项目自己的页面确认其当前平台、许可证和价格。此处未将其与 Dreamshift 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Dreamshift 能用本地模型吗？',
            a: '据 README，Ollama 和 LM Studio 与 Claude Code、Codex、Antigravity、OpenRouter 一并列为引擎，“a local model at no cost”被称为一种连接方式。各引擎支持 Dreamshift 的哪些功能，未核实。',
          },
          {
            q: 'Dreamshift 由谁开发？',
            a: '据其法律声明，是德国 Dossenheim 的 Sauerbier & Gutberlet GmbH，声明列出 Janik Sauerbier 和 Tim Gutberlet 为董事总经理。',
          },
          {
            q: '如何报告错误或获得帮助？',
            a: 'README 指向 GitHub Issues、GitHub Discussions 和 Discord 服务器；安全问题按仓库中的 SECURITY.md 处理。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Dreamshift 是一个较新、免费且采用 MIT 许可的方案，让后台智能体在你自己的服务器上持续运行，并用卡片提示需要决策的事项，可在云端引擎和本地模型之间选择。但其文档称智能体以 bypass-permissions 模式运行、普通聊天不做隔离，README 警告错误可能造成资金损失，下载页把手机应用标为即将推出，其各项说法在此均未测试。它适合能专门拿出一台机器和承担得起损失的账户的开发者；比较方案时也请阅读 Agent Zero、Eigent 和 Agenta 的评测。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Dreamshift 网站](https://dreamshift.dev)和[下载页](https://dreamshift.dev/download) — 应用与服务器脚本，2026 年 12 月 25 日查阅。',
          '[隐私政策](https://dreamshift.dev/privacy)和[法律声明](https://dreamshift.dev/legal) — 数据流向与发布方，2026 年 12 月 25 日查阅。',
          '[GitHub 上的 Dreamshift](https://github.com/dreamshiftdev/dreamshift) — README、MIT 许可、版本 v0.6.4 和发布源，2026 年 12 月 25 日查阅。',
          '[安全模型](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) — 权限模式、网络与密钥，2026 年 12 月 25 日查阅。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 具备编码能力的极简自主智能体。',
          '[Eigent 评测](/zh/power-local-llm/eigent-review) — 智能体处理文件、浏览器和终端的桌面工作区。',
          '[Agenta 评测](/zh/power-local-llm/agenta-review) — 面向团队、可自托管的智能体工作区。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'Dreamshift: 에이전트가 권한 확인 없이 실행',
    seoTitle: 'Dreamshift: 권한 확인 없이 도는 에이전트',
    intro: 'Dreamshift(구 Taskdesk)는 내 컴퓨터나 서버에서 백그라운드 AI 에이전트를 실행하는 무료 MIT 라이선스 앱으로, Sauerbier & Gutberlet GmbH가 배포하며 웹사이트는 [dreamshift.dev](https://dreamshift.dev)입니다. 이 리뷰는 2026년 12월 25일에 확인한 웹사이트, README, 보안 모델, 개인정보 처리방침, 법적 고지, 릴리스 피드를 바탕으로 하며, PromptQuorum은 Dreamshift를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Dreamshift 리뷰: 공식 문서에 따르면 에이전트는 bypass-permissions 모드로 실행되고 일반 채팅은 격리되지 않습니다. 로컬 모델, 설치, 대안을 정리했습니다.',
    twitterDescription: 'Dreamshift 리뷰: 공식 문서에 따르면 에이전트는 bypass-permissions 모드로 실행되고 일반 채팅은 격리되지 않습니다. 로컬 모델, 설치, 대안을 정리했습니다.',
    audience: '자신의 컴퓨터나 서버에서 백그라운드 AI 에이전트를 돌리려는 개발자로, 실제 계정을 연결하기 전에 지원 엔진, 설치 방법, 기본 권한 설정의 의미를 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dreamshift 리뷰',
    targetKeywords: [
      'dreamshift 리뷰',
      'dreamshift taskdesk',
      'dreamshift ollama',
      'dreamshift 로컬 모델',
      'dreamshift 보안',
      'dreamshift agent zero 비교',
      '백그라운드 AI 에이전트',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Antigravity',
    ],
    current_hardware_mentioned: [
      'Ubuntu 24.04 server',
      'Apple silicon Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**Dreamshift(버전 0.6.4, 2026년 12월 22일 공개)는 내 컴퓨터나 서버에서 백그라운드 AI 에이전트를 실행하는 무료 MIT 라이선스 앱이며, 클라우드 엔진 외에 Ollama나 LM Studio를 통한 로컬 모델도 쓸 수 있습니다.** **보안 모델에 따르면 에이전트는 bypass-permissions 모드로 실행되고 일반 채팅은 격리되지 않으므로, 잃어도 되는 기기와 계정에서 사용하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Dreamshift에 실제 계정을 맡겨도 될까요?',
        answer: 'PromptQuorum은 테스트하지 않았습니다. 에이전트가 실제 로그인, 파일, 돈으로 작업하므로 README는 잃어도 되는 기기와 계정에서 시작하라고 권합니다.',
        bullets: [
          'macOS, Windows, Linux용 데스크톱 앱이 있고, 에이전트는 작은 Ubuntu 서버나 내 컴퓨터에서 실행됩니다.',
          '엔진은 Claude Code, Codex, Antigravity, OpenRouter, Ollama, LM Studio 또는 Anthropic 호환 엔드포인트이며, 로컬 모델은 선택 사항입니다.',
          'MIT 라이선스로 무료이며, 모델 계정과 임대한 서버는 각 제공업체에 직접 지불합니다.',
          '개인정보 처리방침에 따르면 배포자는 채팅을 받지 않으며 앱에는 분석 기능이 없습니다.',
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
        label: 'Dreamshift 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Dreamshift란 무엇인가',
        anchor: 'what-is-dreamshift',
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
        label: '데이터 흐름과 네트워크 사용',
        anchor: 'privacy',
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
            text: 'Dreamshift는 MIT 라이선스 앱으로, AI 에이전트 세션을 컴퓨터나 서버의 백그라운드에서 실행하고 결정이 필요할 때 카드를 보냅니다.',
          },
          {
            type: 'plain-terms',
            text: '에이전트와 채팅을 시작하고 노트북을 닫아도, 프로젝트에 따르면 작업은 서버에서 계속되며 질문에는 나중에 웹, 데스크톱, 휴대폰 앱에서 답합니다.',
          },
        ],
        items: [
          '유지보수: 안정 버전 0.6.4는 2026년 12월 22일에 공개되었고 데스크톱과 휴대폰 빌드가 2026년 12월 25일에 이어졌습니다. GitHub에는 저장소가 2026년 12월 3일에 만들어졌고 이전 이름이 Taskdesk라고 표시되어 방치 프로젝트 경고는 적용하지 않습니다.',
          '로컬 모델: README는 Claude Code, Codex, Antigravity, OpenRouter와 함께 Ollama와 LM Studio를 나열하고 모든 엔진이 같은 도구, 커넥터, 카드를 쓴다고 말합니다. 로컬 모델에서는 확인하지 않았습니다.',
          '하드웨어: 4 vCPU와 8 GB RAM 서버를 좋은 출발점이라 하며, 읽은 페이지에는 GPU 요구 사항이 없습니다.',
          '비용: MIT 라이선스로 무료이며, 모델 계정이나 로컬 모델은 직접 준비하고 임대 서버는 호스팅 업체에 지불합니다.',
          '근거: 2026년 12월 25일에 읽은 웹사이트, README, 보안 모델, 개인정보 처리방침, 법적 고지, 릴리스 피드이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Dreamshift를 설치, 실행, 벤치마크하지 않았습니다. 기능에 대한 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dreamshift 설치 전 확인',
        content: '**Dreamshift는 에이전트에게 실제 로그인을 주고 권한 확인 없이 실행하므로, 어떻게 설정하느냐가 사고의 크기를 좌우합니다.**',
        items: [
          '간단한 설치로는 보이지 않는 점: [보안 모델](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md)에 따르면 에이전트는 bypass-permissions 모드로 실행되어 자신의 Unix 사용자로서 묻지 않고 파일을 바꾸고 명령을 실행하며, 일반 채팅은 격리되지 않습니다.',
          '계정 약관: README에 따르면 Dreamshift는 각자 약관이 있는 Claude Agent SDK와 Codex SDK를 사용하며 Anthropic이나 OpenAI와 제휴 관계가 아닙니다. 구독을 연결하기 전에 제공업체의 약관을 확인하십시오.',
          '설정: 권장 경로는 서버를 임대하거나 연결하는 데스크톱 앱이며, [다운로드 페이지](https://dreamshift.dev/download)의 서버 설치 프로그램은 root로 `sudo bash`로 실행하는 스크립트이므로 실행 전에 읽어 보십시오.',
          '대안: [Agent Zero](/ko/power-local-llm/agent-zero-review), [Eigent](/ko/power-local-llm/eigent-review), [Agenta](/ko/power-local-llm/agenta-review).',
          '이 페이지가 더하는 것: 기본 권한 설정, 엔진과 로컬 모델 선택지, 계정 약관 안내를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 Dreamshift를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-dreamshift',
        title: 'Dreamshift란 무엇인가',
        content: [
          '**Dreamshift는 각 채팅을 백그라운드 에이전트 세션으로 실행하고 사용자가 필요한 결정만 전달하는 앱입니다.** README에 따르면 세션은 내 컴퓨터나 서버에서 도는 Claude Code, Codex, Antigravity 또는 선택한 모델 같은 에이전트이며, 멈출 때마다 오케스트레이터가 계속할지, 에이전트 대신 답할지, 사용자에게 물을지를 정하고 질문은 “Needs you”라는 목록에 버튼이 달린 카드로 도착합니다.',
          '프로젝트는 이름을 바꾸기 전에 Taskdesk였고, README에 따르면 `taskdesk`라고 된 명령, 폴더, 설정은 계속 동작합니다. MIT 라이선스이며 [법적 고지](https://dreamshift.dev/legal)에 따르면 독일 Dossenheim의 Sauerbier & Gutberlet GmbH가 배포합니다. 코드는 [dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)에 있습니다. README에는 예약 채팅, 예산이 있는 장기 실행 “Bots”, 저장된 로그인이 있는 에이전트별 브라우저, 팀용 공유 서버도 설명되어 있으나 PromptQuorum은 어느 것도 써 보지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Dreamshift는 macOS, Windows, Linux용 데스크톱 앱이나 Ubuntu 서버의 스크립트로 설치하며, 휴대폰 앱은 단서가 붙습니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': '데스크톱 앱(macOS)',
            '입수 방법': '[다운로드 페이지](https://dreamshift.dev/download)의 Apple silicon 또는 Intel용 `.dmg`',
          },
          {
            '옵션': '데스크톱 앱(Windows)',
            '입수 방법': '[다운로드 페이지](https://dreamshift.dev/download)의 Windows 10 또는 11용 `DreamshiftSetup.exe`',
          },
          {
            '옵션': '데스크톱 앱(Linux)',
            '입수 방법': '프로젝트 저장소의 `apt` 또는 `dnf`, 또는 `.deb`, `.rpm`, AppImage',
          },
          {
            '옵션': '서버',
            '입수 방법': '다운로드 페이지에 한 줄 스크립트가 있으며 새 Ubuntu 서버에서 `sudo`로 실행합니다',
          },
          {
            '옵션': '휴대폰 앱',
            '입수 방법': 'README는 iPhone App Store 페이지를 연결하고 Google Play는 곧 제공이라고 하지만, 다운로드 페이지는 둘 다 “Coming soon”으로 표시합니다',
          },
          {
            '옵션': '가격',
            '입수 방법': '무료, MIT. 모델 계정과 임대 서버는 각 제공업체에 지불합니다',
          },
          {
            '옵션': '웹사이트',
            '입수 방법': '[dreamshift.dev](https://dreamshift.dev)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[dreamshiftdev/dreamshift](https://github.com/dreamshiftdev/dreamshift)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': '[dreamshift.dev/privacy](https://dreamshift.dev/privacy)',
          },
        ],
        note: 'GitHub에는 2026년 12월 22일의 안정 릴리스 v0.6.4와 2026년 12월 25일의 데스크톱 빌드 0.6.5가 있습니다. PromptQuorum은 어느 것도 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Dreamshift에는 데스크톱 앱용 Mac, Windows, Linux 컴퓨터 또는 에이전트용 Ubuntu 24.04 서버와 모델 계정 또는 로컬 모델이 필요합니다.**',
        ],
        columns: [
          '항목',
          '자료의 설명',
        ],
        rows: [
          {
            '항목': '컴퓨터',
            '자료의 설명': '데스크톱 앱용 macOS(Apple silicon M1 이상 또는 Intel), Windows 10 또는 11, Linux(Ubuntu, Debian, Fedora)',
          },
          {
            '항목': '서버',
            '자료의 설명': 'Ubuntu 24.04. 4 vCPU와 8 GB RAM을 좋은 출발점이라 설명합니다',
          },
          {
            '항목': 'Windows',
            '자료의 설명': '서비스만 Linux나 macOS가 필요하며, Windows PC는 데스크톱 앱이나 웹 앱으로 서버에 접속합니다',
          },
          {
            '항목': '엔진',
            '자료의 설명': 'Claude, Codex, Google, OpenRouter 계정 또는 직접 설정하는 Ollama나 LM Studio 기반 로컬 모델',
          },
          {
            '항목': 'GPU 또는 VRAM',
            '자료의 설명': '수치 없음. 선택한 모델에 따라 다릅니다',
          },
          {
            '항목': '네트워크',
            '자료의 설명': '보안 모델에 따르면 웹 UI는 공용 인터넷에 있지 않으며 내장 사설 네트워크가 기기와 서버를 연결합니다',
          },
        ],
        note: 'README에 따르면 Mac 앱에는 컴퓨터 조작과 Touch ID 승인이 추가됩니다. 로컬 모델에 필요한 하드웨어는 확인하지 못했습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 네트워크 사용',
        content: [
          '**개인정보 처리방침에 따르면 배포자는 채팅, 메시지, 파일, 계정 데이터를 받지 않으며 앱에는 분석, 광고, 추적이 없습니다.** 예외로는 가려진 오류 보고서, Cloudflare의 iPhone·Android 푸시 알림 중계(내용은 종단 간 암호화), Firebase Analytics를 끈 Android의 Firebase Cloud Messaging이 언급됩니다.',
          '프롬프트, 파일, 결과는 연결한 엔진으로 갑니다. 클라우드를 고르면 클라우드 제공업체로, 로컬 모델이면 내 기기에서만 처리됩니다. README에 따르면 Dreamshift는 사용자가 켠 제공업체와 서비스하고만 통신하며 목록은 보안 모델에 있습니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개인정보 처리방침과 README에 있는 개발사의 설명이며, PromptQuorum은 코드로 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**로컬 모델 동작.** README는 모든 엔진이 같은 도구, 커넥터, 카드를 쓴다고 하지만, 작은 로컬 모델에서 에이전트가 얼마나 잘 동작하는지는 테스트하지 않았습니다.',
          '**안전 장치.** 로그인, 카드, SMS 코드 승인은 보안 모델에 설명되어 있으나 여기서는 테스트하지 않았습니다.',
          '**휴대폰 앱.** 다운로드 페이지는 곧 제공이라 하는데 README는 App Store 페이지를 연결하며, 스토어는 확인하지 않았습니다.',
          '**설치 스크립트.** 서버 스크립트는 읽지도 실행하지도 않았습니다.',
          '**이력.** 저장소는 2026년 12월 3일 생성으로 표시되며, Taskdesk로 얼마나 존재했는지는 확인하지 않았습니다.',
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
            '앱': '[Agent Zero](/ko/power-local-llm/agent-zero-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '코딩 능력이 있는 최소형 자율 에이전트',
          },
          {
            '앱': '[Eigent](/ko/power-local-llm/eigent-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '프리미엄 / Apache 2.0',
            '주요 차이': '에이전트 하나 또는 팀이 파일, 브라우저, 터미널에서 작업하는 오픈 소스 작업 공간. 데스크톱 앱은 로그인을 요구',
          },
          {
            '앱': '[Agenta](/ko/power-local-llm/agenta-review)',
            '플랫폼': '웹, 자체 호스팅',
            '가격 / 라이선스': '프리미엄 / MIT',
            '주요 차이': '팀용 자체 호스팅 에이전트 작업 공간. 문서상 기본 로컬 실행은 격리되지 않음',
          },
        ],
        note: 'Dreamshift는 모델을 직접 실행하지 않고 백그라운드 에이전트 세션을 관리합니다. 각 프로젝트의 최신 플랫폼, 라이선스, 가격은 해당 페이지에서 확인하십시오. 여기서는 Dreamshift와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Dreamshift는 로컬 모델을 쓸 수 있나요?',
            a: 'README에서는 Claude Code, Codex, Antigravity, OpenRouter와 함께 Ollama와 LM Studio가 엔진으로 나열되고, 연결 방법의 하나로 “a local model at no cost”가 언급됩니다. 각 엔진에서 되는 Dreamshift 기능은 확인하지 않았습니다.',
          },
          {
            q: 'Dreamshift는 누가 만드나요?',
            a: '법적 고지에 따르면 독일 Dossenheim의 Sauerbier & Gutberlet GmbH이며, 대표이사로 Janik Sauerbier와 Tim Gutberlet이 기재되어 있습니다.',
          },
          {
            q: '버그를 신고하거나 도움을 받으려면 어떻게 하나요?',
            a: 'README는 GitHub Issues, GitHub Discussions, Discord 서버를 안내하며, 보안 문제는 저장소의 SECURITY.md를 따릅니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Dreamshift는 결정이 필요할 때 카드로 알려 주며 백그라운드 에이전트를 내 서버에서 계속 돌리게 해 주는 새롭고 무료인 MIT 라이선스 선택지이고, 클라우드 엔진과 로컬 모델 중에서 고를 수 있습니다. 반면 공식 문서상 에이전트는 bypass-permissions 모드로 실행되고 일반 채팅은 격리되지 않으며, README는 실수가 돈으로 이어질 수 있다고 경고하고, 다운로드 페이지는 휴대폰 앱을 곧 제공으로 표시하며, 그 주장 가운데 어느 것도 여기서 테스트하지 않았습니다. 기기 한 대와 잃어도 되는 계정을 따로 마련할 수 있는 개발자에게 맞으며, 선택지를 비교한다면 Agent Zero, Eigent, Agenta 리뷰도 함께 읽어 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Dreamshift 웹사이트](https://dreamshift.dev)와 [다운로드 페이지](https://dreamshift.dev/download) — 앱과 서버 스크립트, 2026년 12월 25일 확인.',
          '[개인정보 처리방침](https://dreamshift.dev/privacy)과 [법적 고지](https://dreamshift.dev/legal) — 데이터 흐름과 배포자, 2026년 12월 25일 확인.',
          '[GitHub의 Dreamshift](https://github.com/dreamshiftdev/dreamshift) — README, MIT 라이선스, 릴리스 v0.6.4와 릴리스 피드, 2026년 12월 25일 확인.',
          '[보안 모델](https://github.com/dreamshiftdev/dreamshift/blob/master/docs/security-model.md) — 권한 모드, 네트워크, 키, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — 코딩 능력이 있는 최소형 자율 에이전트.',
          '[Eigent 리뷰](/ko/power-local-llm/eigent-review) — 에이전트가 파일, 브라우저, 터미널에서 작업하는 데스크톱 작업 공간.',
          '[Agenta 리뷰](/ko/power-local-llm/agenta-review) — 팀용 자체 호스팅 에이전트 작업 공간.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
