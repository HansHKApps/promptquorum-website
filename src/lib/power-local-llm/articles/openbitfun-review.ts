// OpenBitFun Review: open-source agent workspace (desktop and CLI)
// Slug: openbitfun-review. Companions: opencode-review, goose-review, openhands-review
// Sources (all read 2026-12-25, nothing installed or run): openbitfun.com, github.com/openBitFun/OpenBitFun (README, LICENSE, SECURITY.md,
// relay FAQ, verify-downloads, permission code, help page and config at v2.0.0-preview, release assets, commits, open issues 3733/3971).
// Free and MIT: no storefront prices, so no currency localisation needed. No founder badge. Maker benchmark figures deliberately left out.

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
    heroImage: '/images/openbitfun-review-hero-en.webp',
    originalSource: 'https://openbitfun.com',
    nugget: {
      angle: 'Full access is the code default',
      fact: 'At v2.0.0-preview the tool permission preset in the source code defaults to FullAccess, while the bundled help page calls Ask the default.',
      sourceUrl: 'https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs',
      readDate: '2026-12-25',
    },
    title: 'OpenBitFun: Its Code Sets Full Access as the Default',
    seoTitle: 'OpenBitFun: Its Code Sets Full Access as the Default',
    intro: '[OpenBitFun](https://openbitfun.com) is a free, MIT-licensed workspace in which AI agents work on your files, terminal and browser. It has desktop apps for macOS, Windows and Linux and a command-line version. This review is based on the project website, its repository and source files, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'OpenBitFun is a free agent app for desktop and terminal. In the source we read, Full access is the default: tools run without asking. Check it first.',
    twitterDescription: 'OpenBitFun review: a free open-source agent workspace, the permission default to check before your first task, and what the sources confirm.',
    audience: 'Developers and power users who want an open-source agent app and need to know what it may do on their computer before they give it a task.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'OpenBitFun review',
    targetKeywords: [
      'openbitfun',
      'openbitfun review',
      'bitfun agent',
      'open source agent workspace',
      'openbitfun download',
      'openbitfun permissions',
      'openbitfun local model',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**OpenBitFun is a free, open-source app in which AI agents edit files, run commands and use a browser on your computer.** **Set the permission mode to Ask before your first task: the source code we read defaults to Full access, which runs tool calls without asking.**',
    quickAnswerTop: {
      en: {
        question: 'Is OpenBitFun safe to use?',
        answer: 'That depends on the permission mode. The code defaults to Full access, so check the setting and choose Ask before you point an agent at files that matter.',
        bullets: [
          'Open Settings, then Permissions, and set the default mode to Ask.',
          'Try it first in a copy of a project.',
          'Sign in only if you want to control the computer from another device.',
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
        label: 'What Is OpenBitFun?',
        anchor: 'what-is-openbitfun',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'key-features',
      },
      {
        label: 'Accounts and Data',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'Alternatives',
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
            text: 'OpenBitFun is an agent application that connects to a model you choose and lets it act on your computer.',
          },
          {
            type: 'plain-terms',
            text: 'It gives an AI model hands: it can open files, type commands and click around in a browser, so the settings decide how much it asks you first.',
          },
        ],
        items: [
          'Latest release: 2.0.0-preview, published 17 December 2026; last repository update 25 December 2026.',
          'Free and open source under the MIT licence.',
          'Desktop apps and a command-line version for macOS, Windows and Linux.',
          'It ships no model; you connect a provider or a custom endpoint.',
          'Local work and SSH or Docker workspaces need no OpenBitFun account.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Everything here comes from the project’s website, repository and source files. PromptQuorum has not installed, run or security-tested the app.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install OpenBitFun',
        content: '**The main thing to check is the permission mode, because it decides whether agents ask before they act.**',
        items: [
          'What a quick install does not show: the [permission code](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs) makes FullAccess the default preset, and a [project test](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs) expects exactly that. The [settings text](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts) says: “Full access runs every tool call without asking, including commands that change this machine.”',
          'The documentation disagrees: the [bundled help page](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) calls Ask the default. Do not rely on either; open Settings, then Permissions, and look at the default permission mode. The help page adds that Full access keeps the product’s hard safety limits.',
          'Fix: choose Ask. According to the help page, Ask still allows ordinary workspace edits and recognized read-only commands, and asks before other commands, deletions, sensitive files and publishing.',
          'Also check: the same help page says that accepting jobs from OpenBitFun, and letting it answer their approval requests, are both on by default on each device.',
          'User reports: [an open issue](https://github.com/openBitFun/OpenBitFun/issues/3971) describes approval prompts for read-only commands in version 1.0.11, and [another](https://github.com/openBitFun/OpenBitFun/issues/3733) reports high GPU load on macOS with version 1.0.8.',
          'What this page adds: the default read from the code, the conflict with the help page and the one setting to change, plus the alternatives below.',
        ],
        note: 'Read on 25 December 2026. This is a reading of the code, not a run of the app and not a security audit. Your version or an upgraded configuration may differ.',
      },
      overview: {
        id: 'what-is-openbitfun',
        title: 'What Is OpenBitFun?',
        content: [
          '**OpenBitFun is an [open-source agent workspace](https://github.com/openBitFun/OpenBitFun) written mainly in Rust, with a desktop app, a command-line interface and remote access from other devices.** The repository was formerly GCWing/OpenBitFun, and that address now redirects to openBitFun/OpenBitFun.',
          'The newest release is [version 2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview) of 17 December 2026. The last 1.x release was [version 1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13) of 4 December 2026. The [commit history](https://github.com/openBitFun/OpenBitFun/commits/main) showed changes on 25 December 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Download a package from the project’s download page or from GitHub releases.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS',
            'How to get it': '[arm64 or x64 .dmg](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'Windows',
            'How to get it': '[x64 .exe or .zip](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'Linux',
            'How to get it': '[AppImage, deb, rpm or tar.gz](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'CLI',
            'How to get it': '[x64 and arm64 archives](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'Website',
            'How to get it': '[openbitfun.com](https://openbitfun.com/download)',
          },
          {
            Option: 'Source code',
            'How to get it': '[openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun), MIT',
          },
        ],
        note: 'Version 2.0.0 carries “preview” in its name. Releases include signature files, and the project explains how to [verify downloads](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
      },
      features: {
        id: 'key-features',
        title: 'What OpenBitFun Does',
        content: [
          '**These features are described in the README and help pages; none was tested here.**',
        ],
        items: [
          '**Four working modes.** Minimal, Standard, Ultimate (several agents) and Creative.',
          '**Specialist modes.** Deep Research, Computer Use, Personal Assistants and a /goal command for long runs.',
          '**Tools.** Terminal, files, Git, a built-in browser and web search.',
          '**Extensions.** MCP servers, reusable Skills, Hooks, scheduled Routines and small self-made Mini Apps.',
          '**Memory and reach.** Optional long-term memory, plus workspaces over SSH, Docker or WSL.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Accounts and Data',
        content: [
          '**According to the project’s [connection FAQ](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md), local work and SSH or Docker workspaces need no OpenBitFun account.** Signing in with GitHub or an email code connects your devices, and signed-in computers join that device network while remote control is enabled.',
          'The FAQ says device-control content is encrypted end to end, while the hosted services still process account IDs, device registrations, public keys and routing data. Requests to a model provider are a separate data flow. The [configuration code](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs) sets usage telemetry to off by default.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project’s own statements and code. We found no privacy policy on the website, and PromptQuorum did not inspect network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers** who want one agent app for both a window and a terminal.',
          '**People with several computers** who want to follow long runs from a phone or browser and accept a hosted account service for that.',
          '**Not for unattended use on important files** until you have set permissions and tried it on a copy.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'OpenBitFun Alternatives',
        columns: [
          'App',
          'What it is',
          'License',
          'Pick it when',
        ],
        rows: [
          {
            App: '[opencode](/power-local-llm/opencode-review)',
            'What it is': 'Terminal-first coding agent',
            License: 'MIT',
            'Pick it when': 'You want documented local-model providers',
          },
          {
            App: '[goose](/power-local-llm/goose-review)',
            'What it is': 'Agent for coding and automation',
            License: 'Apache-2.0',
            'Pick it when': 'You want desktop and CLI from another project',
          },
          {
            App: '[OpenHands](/power-local-llm/openhands-review)',
            'What it is': 'Software engineering agent',
            License: 'MIT',
            'Pick it when': 'Your tasks are mainly software development',
          },
        ],
        note: 'None of these was tested against OpenBitFun. Check each project’s permission settings, licence and platforms before choosing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does OpenBitFun work with local models?',
            a: 'The model settings offer a custom endpoint with its own base URL, including OpenAI-compatible formats, and a source comment mentions Ollama, LM Studio and llama.cpp on your own machine. We found no setup guide for them in the README, and we did not test it.',
          },
          {
            q: 'Do I need an account?',
            a: 'Not for local work or for SSH and Docker workspaces, according to the connection FAQ. You need one to control a computer from another device.',
          },
          {
            q: 'Is the hosted relay free?',
            a: 'The app’s code is free under MIT. The project’s FAQ publishes no price schedule, traffic allowance or service-level agreement for its official relay, so ask before relying on it.',
          },
          {
            q: 'Which version should I install?',
            a: 'The release marked latest is 2.0.0-preview. The README says existing 1.x sessions and settings carry over, and that remote control needs 2.0 on both ends.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'OpenBitFun packs many agent features into one free, open-source app, and the project is very actively developed. The thing to fix first is permissions: set the mode to Ask, check the job settings and start on a copy of your work. If you need a documented local-model setup, one of the alternatives may be simpler.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Project website](https://openbitfun.com) and [README](https://github.com/openBitFun/OpenBitFun), read 25 December 2026.',
          '[Version 2.0.0-preview release](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview), [commit history](https://github.com/openBitFun/OpenBitFun/commits/main) and [security policy](https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md).',
          '[Permission code](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs), [test](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs), [help page](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) and [configuration code](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs).',
          '[Connection and privacy FAQ](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) and [download verification](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
          'Open user reports [3971](https://github.com/openBitFun/OpenBitFun/issues/3971) and [3733](https://github.com/openBitFun/OpenBitFun/issues/3733).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[opencode Review](/power-local-llm/opencode-review) — a terminal coding agent with local-model providers.',
          '[goose Review](/power-local-llm/goose-review) — an open-source agent with desktop app and CLI.',
          '[OpenHands Review](/power-local-llm/openhands-review) — an agent for software development tasks.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'OpenBitFun: Its Code Sets Full Access as the Default',
      description: 'OpenBitFun is a free agent app for desktop and terminal. In the source we read, Full access is the default: tools run without asking. Check it first.',
      url: 'https://www.promptquorum.com/power-local-llm/openbitfun-review',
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
        audienceType: 'Developers and power users who want an agent app for files, terminal and browser',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'OpenBitFun',
        },
        {
          '@type': 'Thing',
          name: 'AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Tool permissions',
        },
        {
          '@type': 'Thing',
          name: 'Open source',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/openbitfun-review',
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
          name: 'OpenBitFun Review',
          item: 'https://www.promptquorum.com/power-local-llm/openbitfun-review',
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
    heroImage: '/images/openbitfun-review-hero-de.webp',
    title: 'OpenBitFun: Im Code ist Vollzugriff die Voreinstellung',
    seoTitle: 'OpenBitFun: Im Code ist Vollzugriff die Voreinstellung',
    intro: '[OpenBitFun](https://openbitfun.com) ist ein kostenloser Arbeitsplatz unter MIT-Lizenz, in dem KI-Agenten mit Ihren Dateien, dem Terminal und dem Browser arbeiten. Es gibt Desktop-Apps für macOS, Windows und Linux sowie eine Kommandozeilenversion. Grundlage sind die Projektwebsite, das Repository und die Quelldateien, gelesen am 25. Dezember 2026; PromptQuorum hat die App nicht installiert oder getestet.',
    metaDescription: 'OpenBitFun ist eine kostenlose Agenten-App. Im gelesenen Quellcode ist Vollzugriff voreingestellt: Werkzeuge laufen ohne Nachfrage. Vorher prüfen.',
    twitterDescription: 'OpenBitFun im Überblick: kostenloser Open-Source-Arbeitsplatz für Agenten, die Rechte-Voreinstellung und was die Quellen belegen.',
    audience: 'Entwickler und erfahrene Nutzer, die eine quelloffene Agenten-App suchen und vor der ersten Aufgabe wissen wollen, was sie auf dem Rechner darf.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'OpenBitFun Test',
    targetKeywords: [
      'openbitfun',
      'openbitfun test',
      'bitfun agent',
      'open source agenten app',
      'openbitfun download',
      'openbitfun berechtigungen',
      'openbitfun lokales modell',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**OpenBitFun ist eine kostenlose, quelloffene App, in der KI-Agenten auf Ihrem Rechner Dateien bearbeiten, Befehle ausführen und einen Browser nutzen.** **Stellen Sie vor der ersten Aufgabe den Rechte-Modus auf „Ask“: Der gelesene Quellcode nutzt als Voreinstellung „Full access“, also Werkzeugaufrufe ohne Nachfrage.**',
    quickAnswerTop: {
      de: {
        question: 'Kann man OpenBitFun bedenkenlos nutzen?',
        answer: 'Das hängt vom Rechte-Modus ab. Im Code ist Vollzugriff voreingestellt. Prüfen Sie die Einstellung und wählen Sie „Ask“, bevor ein Agent an wichtige Dateien geht.',
        bullets: [
          'Öffnen Sie Settings, dann Permissions, und setzen Sie den Standardmodus auf „Ask“.',
          'Probieren Sie die App zuerst an einer Kopie eines Projekts.',
          'Melden Sie sich nur an, wenn Sie den Rechner von einem anderen Gerät steuern wollen.',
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
        label: 'Was ist OpenBitFun?',
        anchor: 'what-is-openbitfun',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionsumfang',
        anchor: 'key-features',
      },
      {
        label: 'Konten und Daten',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Alternativen',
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
            text: 'OpenBitFun ist eine Agenten-Anwendung, die ein von Ihnen gewähltes Modell anbindet und es auf Ihrem Rechner handeln lässt.',
          },
          {
            type: 'plain-terms',
            text: 'Die App gibt einem KI-Modell Hände: Es kann Dateien öffnen, Befehle eingeben und im Browser klicken. Die Einstellungen bestimmen, wie oft es vorher fragt.',
          },
        ],
        items: [
          'Neueste Ausgabe: 2.0.0-preview vom 17. Dezember 2026; letzte Änderung im Repository am 25. Dezember 2026.',
          'Kostenlos und quelloffen unter der MIT-Lizenz.',
          'Desktop-Apps und Kommandozeilenversion für macOS, Windows und Linux.',
          'Ein Modell liegt nicht bei; Sie verbinden einen Anbieter oder einen eigenen Endpunkt.',
          'Lokale Arbeit sowie SSH- oder Docker-Arbeitsbereiche brauchen kein OpenBitFun-Konto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Alle Angaben stammen von der Website, aus dem Repository und aus den Quelldateien. PromptQuorum hat die App nicht installiert, ausgeführt oder sicherheitsgeprüft.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von OpenBitFun',
        content: '**Am wichtigsten ist der Rechte-Modus, denn er entscheidet, ob Agenten vor dem Handeln fragen.**',
        items: [
          'Was die schnelle Installation nicht zeigt: Der [Rechte-Code](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs) setzt FullAccess als Voreinstellung, und ein [Test des Projekts](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs) erwartet genau das. Der [Einstellungstext](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts) lautet: „Full access runs every tool call without asking, including commands that change this machine.“ Gemeint ist: Jeder Werkzeugaufruf läuft ohne Rückfrage, auch Befehle, die den Rechner verändern.',
          'Die Dokumentation widerspricht: Die [mitgelieferte Hilfeseite](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) nennt „Ask“ als Standard. Verlassen Sie sich auf keines von beiden, sondern öffnen Sie Settings, dann Permissions, und sehen Sie nach. Laut Hilfeseite bleiben auch bei „Full access“ die festen Sicherheitsgrenzen des Produkts bestehen.',
          'Abhilfe: Wählen Sie „Ask“. Laut Hilfeseite erlaubt dieser Modus weiterhin gewöhnliche Änderungen im Arbeitsbereich und erkannte reine Lesebefehle und fragt vor anderen Befehlen, Löschungen, sensiblen Dateien und Veröffentlichungen.',
          'Ebenfalls prüfen: Laut derselben Hilfeseite sind auf jedem Gerät zwei Dinge ab Werk aktiv: die Annahme von Aufträgen von OpenBitFun und dessen Erlaubnis, deren Freigabeanfragen zu beantworten.',
          'Nutzerberichte: [Ein offenes Issue](https://github.com/openBitFun/OpenBitFun/issues/3971) beschreibt Freigabeabfragen für reine Lesebefehle in Version 1.0.11, [ein weiteres](https://github.com/openBitFun/OpenBitFun/issues/3733) meldet hohe GPU-Last unter macOS mit Version 1.0.8.',
          'Was diese Seite ergänzt: die aus dem Code gelesene Voreinstellung, den Widerspruch zur Hilfeseite und die eine zu ändernde Einstellung, dazu die Alternativen unten.',
        ],
        note: 'Gelesen am 25. Dezember 2026. Das ist eine Lektüre des Codes, kein Testlauf und kein Sicherheitsaudit. Ihre Version oder eine übernommene Konfiguration kann abweichen.',
      },
      overview: {
        id: 'what-is-openbitfun',
        title: 'Was ist OpenBitFun?',
        content: [
          '**OpenBitFun ist ein [quelloffener Agenten-Arbeitsplatz](https://github.com/openBitFun/OpenBitFun), hauptsächlich in Rust geschrieben, mit Desktop-App, Kommandozeile und Fernzugriff von anderen Geräten.** Das Repository hieß früher GCWing/OpenBitFun; diese Adresse leitet heute auf openBitFun/OpenBitFun weiter.',
          'Neueste Ausgabe ist [Version 2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview) vom 17. Dezember 2026. Die letzte 1.x-Ausgabe war [Version 1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13) vom 4. Dezember 2026. Der [Commit-Verlauf](https://github.com/openBitFun/OpenBitFun/commits/main) zeigte Änderungen am 25. Dezember 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Laden Sie ein Paket von der Download-Seite des Projekts oder aus den GitHub-Releases.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'macOS',
            'So bekommen Sie es': '[.dmg für arm64 oder x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'Windows',
            'So bekommen Sie es': '[.exe oder .zip für x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'Linux',
            'So bekommen Sie es': '[AppImage, deb, rpm oder tar.gz](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'CLI',
            'So bekommen Sie es': '[Archive für x64 und arm64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[openbitfun.com](https://openbitfun.com/download)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun), MIT',
          },
        ],
        note: 'Version 2.0.0 trägt „preview“ im Namen. Die Releases enthalten Signaturdateien, und das Projekt erklärt, wie man [Downloads prüft](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
      },
      features: {
        id: 'key-features',
        title: 'Was OpenBitFun kann',
        content: [
          '**Diese Funktionen stehen im README und in den Hilfeseiten; getestet wurde keine davon.**',
        ],
        items: [
          '**Vier Arbeitsmodi.** Minimal, Standard, Ultimate (mehrere Agenten) und Creative.',
          '**Spezialmodi.** Deep Research, Computer Use, Personal Assistants und der Befehl /goal für lange Läufe.',
          '**Werkzeuge.** Terminal, Dateien, Git, eingebauter Browser und Websuche.',
          '**Erweiterungen.** MCP-Server, wiederverwendbare Skills, Hooks, geplante Routinen und kleine selbst gebaute Mini Apps.',
          '**Gedächtnis und Reichweite.** Optionales Langzeitgedächtnis sowie Arbeitsbereiche über SSH, Docker oder WSL.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Konten und Daten',
        content: [
          '**Laut der [Verbindungs-FAQ](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) des Projekts brauchen lokale Arbeit und SSH- oder Docker-Arbeitsbereiche kein OpenBitFun-Konto.** Eine Anmeldung per GitHub oder E-Mail-Code verbindet Ihre Geräte; angemeldete Rechner treten diesem Gerätenetz bei, solange die Fernsteuerung aktiv ist.',
          'Laut FAQ sind die Inhalte der Gerätesteuerung Ende-zu-Ende verschlüsselt, während die betriebenen Dienste Konto-IDs, Geräteregistrierungen, öffentliche Schlüssel und Routing-Daten weiterhin verarbeiten. Anfragen an einen Modellanbieter sind ein eigener Datenfluss. Im [Konfigurationscode](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs) ist die Nutzungstelemetrie ab Werk aus.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben und Code des Projekts. Eine Datenschutzerklärung haben wir auf der Website nicht gefunden, und PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Entwickler**, die eine Agenten-App für Fenster und Terminal wollen.',
          '**Wer mehrere Rechner nutzt** und lange Läufe von Telefon oder Browser verfolgen will und dafür einen betriebenen Kontodienst akzeptiert.',
          '**Nicht für unbeaufsichtigte Arbeit an wichtigen Dateien**, solange die Rechte nicht eingestellt und an einer Kopie erprobt sind.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen zu OpenBitFun',
        columns: [
          'App',
          'Was es ist',
          'Lizenz',
          'Passt, wenn',
        ],
        rows: [
          {
            App: '[opencode](/de/power-local-llm/opencode-review)',
            'Was es ist': 'Coding-Agent fürs Terminal',
            Lizenz: 'MIT',
            'Passt, wenn': 'Sie dokumentierte lokale Modellanbieter wollen',
          },
          {
            App: '[goose](/de/power-local-llm/goose-review)',
            'Was es ist': 'Agent für Code und Automatisierung',
            Lizenz: 'Apache-2.0',
            'Passt, wenn': 'Sie Desktop und CLI aus einem anderen Projekt wollen',
          },
          {
            App: '[OpenHands](/de/power-local-llm/openhands-review)',
            'Was es ist': 'Agent für Softwareentwicklung',
            Lizenz: 'MIT',
            'Passt, wenn': 'Ihre Aufgaben vor allem Softwareentwicklung sind',
          },
        ],
        note: 'Keine davon wurde gegen OpenBitFun getestet. Prüfen Sie vor der Wahl Rechte-Einstellungen, Lizenz und Plattformen beim jeweiligen Projekt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Arbeitet OpenBitFun mit lokalen Modellen?',
            a: 'Die Modelleinstellungen bieten einen eigenen Endpunkt mit eigener Basis-URL, auch in OpenAI-kompatiblen Formaten, und ein Kommentar im Quellcode nennt Ollama, LM Studio und llama.cpp auf dem eigenen Rechner. Eine Einrichtungsanleitung dafür haben wir im README nicht gefunden, und wir haben es nicht getestet.',
          },
          {
            q: 'Brauche ich ein Konto?',
            a: 'Laut Verbindungs-FAQ nicht für lokale Arbeit oder SSH- und Docker-Arbeitsbereiche. Eines brauchen Sie, um einen Rechner von einem anderen Gerät zu steuern.',
          },
          {
            q: 'Ist der betriebene Relay-Dienst kostenlos?',
            a: 'Der Code der App ist unter MIT frei. Die FAQ des Projekts nennt für den offiziellen Relay weder Preisliste noch Datenkontingent oder Service-Level-Vereinbarung; fragen Sie nach, bevor Sie sich darauf verlassen.',
          },
          {
            q: 'Welche Version sollte ich installieren?',
            a: 'Als neueste markiert ist 2.0.0-preview. Laut README werden vorhandene 1.x-Sitzungen und Einstellungen übernommen, und die Fernsteuerung verlangt 2.0 auf beiden Seiten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'OpenBitFun bündelt viele Agentenfunktionen in einer kostenlosen, quelloffenen App, und das Projekt wird sehr rege entwickelt. Zuerst gehören die Rechte geklärt: Modus auf „Ask“ setzen, Auftragseinstellungen prüfen und an einer Kopie beginnen. Wer eine dokumentierte Einrichtung für lokale Modelle braucht, kommt mit einer der Alternativen vermutlich einfacher ans Ziel.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Projektwebsite](https://openbitfun.com) und [README](https://github.com/openBitFun/OpenBitFun), gelesen am 25. Dezember 2026.',
          '[Release 2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview), [Commit-Verlauf](https://github.com/openBitFun/OpenBitFun/commits/main) und [Sicherheitsrichtlinie](https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md).',
          '[Rechte-Code](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs), [Test](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs), [Hilfeseite](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) und [Konfigurationscode](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs).',
          '[FAQ zu Verbindung und Datenschutz](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) und [Prüfung der Downloads](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
          'Offene Nutzerberichte [3971](https://github.com/openBitFun/OpenBitFun/issues/3971) und [3733](https://github.com/openBitFun/OpenBitFun/issues/3733).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[opencode im Test](/de/power-local-llm/opencode-review) — Coding-Agent fürs Terminal mit lokalen Modellanbietern.',
          '[goose im Test](/de/power-local-llm/goose-review) — quelloffener Agent mit Desktop-App und CLI.',
          '[OpenHands im Test](/de/power-local-llm/openhands-review) — Agent für Aufgaben der Softwareentwicklung.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    heroImage: '/images/openbitfun-review-hero-es.webp',
    title: 'OpenBitFun: el código trae el acceso total de serie',
    seoTitle: 'OpenBitFun: el código trae el acceso total de serie',
    intro: '[OpenBitFun](https://openbitfun.com) es un espacio de trabajo gratuito con licencia MIT en el que agentes de IA trabajan con tus archivos, tu terminal y tu navegador. Tiene aplicaciones de escritorio para macOS, Windows y Linux y una versión de línea de comandos. Se basa en la web, el repositorio y los archivos fuente del proyecto, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'OpenBitFun es una app gratuita de agentes. En el código leído, el acceso total viene por defecto: las herramientas actúan sin preguntar. Revísalo.',
    twitterDescription: 'OpenBitFun: espacio de trabajo abierto para agentes, el permiso de serie que conviene revisar antes de empezar y lo que dicen las fuentes.',
    audience: 'Desarrolladores y usuarios avanzados que buscan una app de agentes de código abierto y quieren saber qué puede hacer antes de darle una tarea.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de OpenBitFun',
    targetKeywords: [
      'openbitfun',
      'análisis openbitfun',
      'agente bitfun',
      'app de agentes código abierto',
      'descargar openbitfun',
      'permisos openbitfun',
      'openbitfun modelo local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**OpenBitFun es una aplicación gratuita de código abierto en la que agentes de IA editan archivos, ejecutan comandos y usan un navegador en tu equipo.** **Pon el modo de permisos en «Ask» antes de la primera tarea: el código fuente leído parte de «Full access», que ejecuta herramientas sin preguntar.**',
    quickAnswerTop: {
      es: {
        question: '¿Es seguro usar OpenBitFun?',
        answer: 'Depende del modo de permisos. El código parte del acceso total, así que revisa el ajuste y elige «Ask» antes de dejar un agente con archivos importantes.',
        bullets: [
          'Abre Settings, luego Permissions, y fija el modo por defecto en «Ask».',
          'Pruébalo primero en una copia de un proyecto.',
          'Inicia sesión solo si quieres controlar el equipo desde otro dispositivo.',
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
        label: 'Qué es OpenBitFun',
        anchor: 'what-is-openbitfun',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'key-features',
      },
      {
        label: 'Cuentas y datos',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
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
            text: 'OpenBitFun es una aplicación de agentes que se conecta al modelo que elijas y le deja actuar en tu equipo.',
          },
          {
            type: 'plain-terms',
            text: 'Le da manos a un modelo de IA: puede abrir archivos, escribir comandos y hacer clic en un navegador. Los ajustes deciden cuánto te pregunta antes.',
          },
        ],
        items: [
          'Última versión: 2.0.0-preview, publicada el 17 de diciembre de 2026; última actualización del repositorio el 25 de diciembre de 2026.',
          'Gratis y de código abierto con licencia MIT.',
          'Aplicaciones de escritorio y versión de terminal para macOS, Windows y Linux.',
          'No incluye modelo; conectas un proveedor o un punto de acceso propio.',
          'El trabajo local y los espacios SSH o Docker no requieren cuenta de OpenBitFun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Todo procede de la web, el repositorio y los archivos fuente del proyecto. PromptQuorum no ha instalado, ejecutado ni auditado la aplicación.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar OpenBitFun',
        content: '**Lo principal es el modo de permisos, porque decide si los agentes preguntan antes de actuar.**',
        items: [
          'Lo que no muestra la instalación rápida: el [código de permisos](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs) pone FullAccess como valor por defecto, y una [prueba del proyecto](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs) espera justo eso. El [texto de los ajustes](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts) dice: «Full access runs every tool call without asking, including commands that change this machine». Es decir, cada herramienta se ejecuta sin preguntar, también los comandos que modifican el equipo.',
          'La documentación dice otra cosa: la [página de ayuda incluida](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) presenta «Ask» como valor por defecto. No te fíes de ninguna: abre Settings, luego Permissions, y compruébalo. La ayuda añade que «Full access» mantiene los límites de seguridad estrictos del producto.',
          'Solución: elige «Ask». Según la ayuda, este modo sigue permitiendo ediciones normales del espacio de trabajo y comandos reconocidos de solo lectura, y pregunta antes de otros comandos, borrados, archivos sensibles y publicaciones.',
          'Revisa además: según la misma ayuda, en cada dispositivo vienen activadas dos opciones: aceptar tareas de OpenBitFun y permitirle responder a sus solicitudes de aprobación.',
          'Informes de usuarios: [una incidencia abierta](https://github.com/openBitFun/OpenBitFun/issues/3971) describe avisos de aprobación para comandos de solo lectura en la versión 1.0.11, y [otra](https://github.com/openBitFun/OpenBitFun/issues/3733) una carga alta de GPU en macOS con la versión 1.0.8.',
          'Lo que añade esta página: el valor por defecto leído en el código, la contradicción con la ayuda y el único ajuste que cambiar, más las alternativas de abajo.',
        ],
        note: 'Consultado el 25 de diciembre de 2026. Es una lectura del código, no una ejecución ni una auditoría de seguridad. Tu versión o una configuración heredada pueden diferir.',
      },
      overview: {
        id: 'what-is-openbitfun',
        title: 'Qué es OpenBitFun',
        content: [
          '**OpenBitFun es un [espacio de trabajo de código abierto para agentes](https://github.com/openBitFun/OpenBitFun), escrito sobre todo en Rust, con aplicación de escritorio, terminal y acceso remoto.** El repositorio se llamaba GCWing/OpenBitFun; esa dirección redirige ahora a openBitFun/OpenBitFun.',
          'La publicación más reciente es la [versión 2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview), del 17 de diciembre de 2026. La última 1.x fue la [versión 1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13), del 4 de diciembre de 2026. El [historial de commits](https://github.com/openBitFun/OpenBitFun/commits/main) mostraba cambios el 25 de diciembre de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Descarga un paquete desde la página de descargas del proyecto o desde las versiones de GitHub.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'macOS',
            'Cómo conseguirlo': '[.dmg para arm64 o x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '[.exe o .zip para x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': '[AppImage, deb, rpm o tar.gz](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'Opción': 'CLI',
            'Cómo conseguirlo': '[archivos para x64 y arm64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[openbitfun.com](https://openbitfun.com/download)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun), MIT',
          },
        ],
        note: 'La versión 2.0.0 lleva «preview» en el nombre. Las publicaciones incluyen archivos de firma y el proyecto explica cómo [verificar las descargas](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace OpenBitFun',
        content: [
          '**Estas funciones figuran en el README y las páginas de ayuda; aquí no se probó ninguna.**',
        ],
        items: [
          '**Cuatro modos de trabajo.** Minimal, Standard, Ultimate (varios agentes) y Creative.',
          '**Modos especializados.** Deep Research, Computer Use, Personal Assistants y el comando /goal para ejecuciones largas.',
          '**Herramientas.** Terminal, archivos, Git, navegador integrado y búsqueda web.',
          '**Extensiones.** Servidores MCP, Skills reutilizables, Hooks, rutinas programadas y pequeñas Mini Apps propias.',
          '**Memoria y alcance.** Memoria a largo plazo opcional y espacios de trabajo por SSH, Docker o WSL.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Cuentas y datos',
        content: [
          '**Según las [preguntas sobre conexión](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) del proyecto, el trabajo local y los espacios SSH o Docker no requieren cuenta de OpenBitFun.** Iniciar sesión con GitHub o un código por correo une tus dispositivos; los equipos con sesión entran en esa red mientras el control remoto esté activo.',
          'El mismo documento dice que el contenido del control entre dispositivos va cifrado de extremo a extremo, mientras los servicios alojados siguen tratando identificadores de cuenta, registros de dispositivos, claves públicas y datos de enrutado. Las peticiones a un proveedor de modelos son otro flujo. En el [código de configuración](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs), la telemetría de uso viene desactivada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones y código del propio proyecto. No encontramos política de privacidad en la web y PromptQuorum no inspeccionó el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores** que quieren la misma app de agentes en ventana y en terminal.',
          '**Quien usa varios ordenadores** y quiere seguir tareas largas desde el móvil o el navegador, aceptando para ello un servicio de cuentas alojado.',
          '**No para trabajo sin supervisión sobre archivos importantes** hasta que hayas fijado los permisos y probado en una copia.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas a OpenBitFun',
        columns: [
          'App',
          'Qué es',
          'Licencia',
          'Elígela si',
        ],
        rows: [
          {
            App: '[opencode](/es/power-local-llm/opencode-review)',
            'Qué es': 'Agente de código para terminal',
            Licencia: 'MIT',
            'Elígela si': 'Quieres proveedores locales documentados',
          },
          {
            App: '[goose](/es/power-local-llm/goose-review)',
            'Qué es': 'Agente para código y automatización',
            Licencia: 'Apache-2.0',
            'Elígela si': 'Quieres escritorio y CLI de otro proyecto',
          },
          {
            App: '[OpenHands](/es/power-local-llm/openhands-review)',
            'Qué es': 'Agente de ingeniería de software',
            Licencia: 'MIT',
            'Elígela si': 'Tus tareas son sobre todo de desarrollo',
          },
        ],
        note: 'Ninguna se probó frente a OpenBitFun. Comprueba permisos, licencia y plataformas de cada proyecto antes de elegir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿OpenBitFun funciona con modelos locales?',
            a: 'Los ajustes de modelos ofrecen un punto de acceso personalizado con su propia URL base, también en formatos compatibles con OpenAI, y un comentario del código menciona Ollama, LM Studio y llama.cpp en tu equipo. No encontramos una guía de configuración en el README y no lo probamos.',
          },
          {
            q: '¿Necesito una cuenta?',
            a: 'No para el trabajo local ni para espacios SSH y Docker, según las preguntas sobre conexión. Sí para controlar un equipo desde otro dispositivo.',
          },
          {
            q: '¿El relé alojado es gratis?',
            a: 'El código de la aplicación es libre con licencia MIT. El proyecto no publica tarifas, cupo de tráfico ni acuerdo de nivel de servicio para su relé oficial; pregunta antes de depender de él.',
          },
          {
            q: '¿Qué versión instalo?',
            a: 'La publicación marcada como última es la 2.0.0-preview. El README indica que las sesiones y ajustes 1.x se conservan y que el control remoto exige la 2.0 en ambos extremos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'OpenBitFun reúne muchas funciones de agente en una aplicación gratuita y abierta, y el proyecto se desarrolla con mucha actividad. Lo primero son los permisos: modo «Ask», opciones de tareas revisadas y primeras pruebas sobre una copia. Si necesitas una configuración de modelo local documentada, alguna alternativa puede resultar más sencilla.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web del proyecto](https://openbitfun.com) y [README](https://github.com/openBitFun/OpenBitFun), consultados el 25 de diciembre de 2026.',
          '[Versión 2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview), [historial de commits](https://github.com/openBitFun/OpenBitFun/commits/main) y [política de seguridad](https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md).',
          '[Código de permisos](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs), [prueba](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs), [página de ayuda](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) y [código de configuración](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs).',
          '[Preguntas sobre conexión y privacidad](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) y [verificación de descargas](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
          'Informes de usuarios abiertos [3971](https://github.com/openBitFun/OpenBitFun/issues/3971) y [3733](https://github.com/openBitFun/OpenBitFun/issues/3733).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de opencode](/es/power-local-llm/opencode-review) — agente de código en terminal con proveedores locales.',
          '[Análisis de goose](/es/power-local-llm/goose-review) — agente abierto con app de escritorio y CLI.',
          '[Análisis de OpenHands](/es/power-local-llm/openhands-review) — agente para tareas de desarrollo.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    heroImage: '/images/openbitfun-review-hero-fr.webp',
    title: 'OpenBitFun : dans le code, accès total par défaut',
    seoTitle: 'OpenBitFun : dans le code, accès total par défaut',
    intro: '[OpenBitFun](https://openbitfun.com) est un espace de travail gratuit sous licence MIT où des agents IA travaillent sur vos fichiers, votre terminal et votre navigateur. Il existe en applications de bureau pour macOS, Windows et Linux et en ligne de commande. Cet avis repose sur le site, le dépôt et les fichiers sources du projet, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'OpenBitFun est une application d’agents gratuite. Dans le code consulté, l’accès total est le réglage par défaut : les outils agissent sans demander.',
    twitterDescription: 'OpenBitFun : un espace de travail libre pour agents, le réglage d’autorisation à vérifier avant tout et ce que confirment les sources.',
    audience: 'Développeurs et utilisateurs avancés qui veulent une application d’agents open source et savoir ce qu’elle peut faire avant de lui confier une tâche.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis OpenBitFun',
    targetKeywords: [
      'openbitfun',
      'avis openbitfun',
      'agent bitfun',
      'application d’agents open source',
      'télécharger openbitfun',
      'autorisations openbitfun',
      'openbitfun modèle local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**OpenBitFun est une application gratuite et open source où des agents IA modifient des fichiers, lancent des commandes et utilisent un navigateur sur votre ordinateur.** **Passez le mode d’autorisation sur « Ask » avant la première tâche : le code source consulté part en « Full access », qui exécute les outils sans demander.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on utiliser OpenBitFun sans risque ?',
        answer: 'Cela dépend du mode d’autorisation. Le code part en accès total : vérifiez le réglage et choisissez « Ask » avant de lui confier des fichiers importants.',
        bullets: [
          'Ouvrez Settings, puis Permissions, et réglez le mode par défaut sur « Ask ».',
          'Essayez-le d’abord sur une copie d’un projet.',
          'Ne vous connectez que pour piloter la machine depuis un autre appareil.',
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
        label: 'Qu’est-ce qu’OpenBitFun',
        anchor: 'what-is-openbitfun',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il fait',
        anchor: 'key-features',
      },
      {
        label: 'Comptes et données',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
      },
      {
        label: 'Alternatives',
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
            text: 'OpenBitFun est une application d’agents qui se connecte au modèle de votre choix et le laisse agir sur votre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Elle donne des mains à un modèle d’IA : il peut ouvrir des fichiers, taper des commandes et cliquer dans un navigateur. Les réglages décident quand il vous consulte.',
          },
        ],
        items: [
          'Dernière version : 2.0.0-preview, publiée le 17 décembre 2026 ; dernière mise à jour du dépôt le 25 décembre 2026.',
          'Gratuit et open source sous licence MIT.',
          'Applications de bureau et version en ligne de commande pour macOS, Windows et Linux.',
          'Aucun modèle fourni ; vous branchez un fournisseur ou un point d’accès personnalisé.',
          'Le travail local et les espaces SSH ou Docker ne demandent pas de compte OpenBitFun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tout provient du site, du dépôt et des fichiers sources du projet. PromptQuorum n’a ni installé, ni exécuté, ni audité l’application.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer OpenBitFun',
        content: '**Le point essentiel est le mode d’autorisation, car il décide si les agents demandent avant d’agir.**',
        items: [
          'Ce que l’installation rapide ne montre pas : le [code des autorisations](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs) fait de FullAccess le préréglage par défaut, et un [test du projet](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs) attend exactement cela. Le [texte des réglages](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts) dit : « Full access runs every tool call without asking, including commands that change this machine. » Autrement dit, chaque appel d’outil s’exécute sans question, y compris les commandes qui modifient la machine.',
          'La documentation dit autre chose : la [page d’aide intégrée](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) présente « Ask » comme le mode par défaut. Ne vous fiez à aucune des deux : ouvrez Settings, puis Permissions, et vérifiez. La page d’aide précise que « Full access » conserve les limites de sécurité strictes du produit.',
          'Correction : choisissez « Ask ». Selon la page d’aide, ce mode autorise encore les modifications ordinaires de l’espace de travail et les commandes reconnues en lecture seule, et demande avant les autres commandes, les suppressions, les fichiers sensibles et les publications.',
          'À vérifier aussi : d’après cette même page, deux options sont actives par défaut sur chaque appareil : accepter des tâches d’OpenBitFun et le laisser répondre à leurs demandes d’approbation.',
          'Signalements d’utilisateurs : [un ticket ouvert](https://github.com/openBitFun/OpenBitFun/issues/3971) décrit des demandes d’approbation pour des commandes en lecture seule en version 1.0.11, et [un autre](https://github.com/openBitFun/OpenBitFun/issues/3733) une forte charge du GPU sous macOS en version 1.0.8.',
          'Ce que cette page apporte : le préréglage lu dans le code, la contradiction avec la page d’aide et le seul réglage à changer, avec les alternatives ci-dessous.',
        ],
        note: 'Consulté le 25 décembre 2026. Il s’agit d’une lecture du code, pas d’une exécution ni d’un audit de sécurité. Votre version ou une configuration reprise peut différer.',
      },
      overview: {
        id: 'what-is-openbitfun',
        title: 'Qu’est-ce qu’OpenBitFun',
        content: [
          '**OpenBitFun est un [espace de travail open source pour agents](https://github.com/openBitFun/OpenBitFun), écrit principalement en Rust, avec application de bureau, ligne de commande et accès à distance.** Le dépôt s’appelait GCWing/OpenBitFun ; cette adresse redirige désormais vers openBitFun/OpenBitFun.',
          'La version la plus récente est la [2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview) du 17 décembre 2026. La dernière 1.x était la [version 1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13) du 4 décembre 2026. L’[historique des commits](https://github.com/openBitFun/OpenBitFun/commits/main) montrait des changements le 25 décembre 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Téléchargez un paquet depuis la page de téléchargement du projet ou les versions GitHub.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'macOS',
            'Comment l’obtenir': '[.dmg arm64 ou x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[.exe ou .zip x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': '[AppImage, deb, rpm ou tar.gz](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'CLI',
            'Comment l’obtenir': '[archives x64 et arm64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[openbitfun.com](https://openbitfun.com/download)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun), MIT',
          },
        ],
        note: 'La version 2.0.0 porte la mention « preview ». Les publications contiennent des fichiers de signature, et le projet explique comment [vérifier les téléchargements](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait OpenBitFun',
        content: [
          '**Ces fonctions figurent dans le README et les pages d’aide ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Quatre modes de travail.** Minimal, Standard, Ultimate (plusieurs agents) et Creative.',
          '**Modes spécialisés.** Deep Research, Computer Use, Personal Assistants et la commande /goal pour les longues exécutions.',
          '**Outils.** Terminal, fichiers, Git, navigateur intégré et recherche web.',
          '**Extensions.** Serveurs MCP, Skills réutilisables, Hooks, routines programmées et petites Mini Apps à créer soi-même.',
          '**Mémoire et portée.** Mémoire à long terme en option, espaces de travail via SSH, Docker ou WSL.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Comptes et données',
        content: [
          '**Selon la [FAQ de connexion](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) du projet, le travail local et les espaces SSH ou Docker ne demandent pas de compte OpenBitFun.** Se connecter avec GitHub ou un code e-mail relie vos appareils ; les ordinateurs connectés rejoignent ce réseau tant que le contrôle à distance est actif.',
          'D’après la FAQ, les contenus de contrôle entre appareils sont chiffrés de bout en bout, tandis que les services hébergés traitent toujours identifiants de compte, enregistrements d’appareils, clés publiques et données de routage. Les requêtes vers un fournisseur de modèle forment un flux distinct. Dans le [code de configuration](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs), la télémétrie d’usage est désactivée par défaut.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations et le code du projet. Nous n’avons pas trouvé de politique de confidentialité sur le site, et PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Développeurs** qui veulent la même application d’agents en fenêtre et au terminal.',
          '**Utilisateurs de plusieurs ordinateurs** qui souhaitent suivre de longues tâches depuis un téléphone ou un navigateur et acceptent pour cela un service de compte hébergé.',
          '**Pas pour un travail sans surveillance sur des fichiers importants** tant que les autorisations ne sont pas réglées et essayées sur une copie.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives à OpenBitFun',
        columns: [
          'App',
          'Ce que c’est',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            App: '[opencode](/fr/power-local-llm/opencode-review)',
            'Ce que c’est': 'Agent de code pour le terminal',
            Licence: 'MIT',
            'À choisir si': 'Vous voulez des fournisseurs locaux documentés',
          },
          {
            App: '[goose](/fr/power-local-llm/goose-review)',
            'Ce que c’est': 'Agent pour code et automatisation',
            Licence: 'Apache-2.0',
            'À choisir si': 'Vous voulez bureau et CLI d’un autre projet',
          },
          {
            App: '[OpenHands](/fr/power-local-llm/openhands-review)',
            'Ce que c’est': 'Agent de génie logiciel',
            Licence: 'MIT',
            'À choisir si': 'Vos tâches relèvent surtout du développement',
          },
        ],
        note: 'Aucune n’a été testée face à OpenBitFun. Vérifiez les autorisations, la licence et les plateformes de chaque projet avant de choisir.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'OpenBitFun fonctionne-t-il avec des modèles locaux ?',
            a: 'Les réglages de modèles proposent un point d’accès personnalisé avec sa propre URL de base, y compris en formats compatibles OpenAI, et un commentaire du code cite Ollama, LM Studio et llama.cpp sur votre machine. Nous n’avons pas trouvé de guide de configuration dans le README, et nous ne l’avons pas testé.',
          },
          {
            q: 'Faut-il un compte ?',
            a: 'Pas pour le travail local ni pour les espaces SSH et Docker, selon la FAQ de connexion. Il en faut un pour piloter un ordinateur depuis un autre appareil.',
          },
          {
            q: 'Le relais hébergé est-il gratuit ?',
            a: 'Le code de l’application est libre sous MIT. La FAQ du projet ne publie ni tarif, ni quota de trafic, ni engagement de service pour son relais officiel ; renseignez-vous avant d’en dépendre.',
          },
          {
            q: 'Quelle version installer ?',
            a: 'La publication marquée comme dernière est la 2.0.0-preview. Le README indique que les sessions et réglages 1.x sont repris, et que le contrôle à distance exige la 2.0 des deux côtés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'OpenBitFun réunit beaucoup de fonctions d’agent dans une application gratuite et open source, et le projet est très actif. Réglez d’abord les autorisations : mode « Ask », options de tâches vérifiées, premiers essais sur une copie. Pour une configuration de modèle local documentée, une des alternatives sera sans doute plus simple.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site du projet](https://openbitfun.com) et [README](https://github.com/openBitFun/OpenBitFun), consultés le 25 décembre 2026.',
          '[Version 2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview), [historique des commits](https://github.com/openBitFun/OpenBitFun/commits/main) et [politique de sécurité](https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md).',
          '[Code des autorisations](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs), [test](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs), [page d’aide](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) et [code de configuration](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs).',
          '[FAQ connexion et confidentialité](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) et [vérification des téléchargements](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
          'Signalements ouverts [3971](https://github.com/openBitFun/OpenBitFun/issues/3971) et [3733](https://github.com/openBitFun/OpenBitFun/issues/3733).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur opencode](/fr/power-local-llm/opencode-review) — agent de code en terminal avec fournisseurs locaux.',
          '[Avis sur goose](/fr/power-local-llm/goose-review) — agent open source avec application de bureau et CLI.',
          '[Avis sur OpenHands](/fr/power-local-llm/openhands-review) — agent pour les tâches de développement.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    heroImage: '/images/openbitfun-review-hero-pt.webp',
    title: 'OpenBitFun: no código, o acesso total já vem ativo',
    seoTitle: 'OpenBitFun: no código, o acesso total já vem ativo',
    intro: '[OpenBitFun](https://openbitfun.com) é um ambiente de trabalho gratuito, com licença MIT, em que agentes de IA atuam nos seus arquivos, no terminal e no navegador. Há aplicativos para macOS, Windows e Linux e uma versão de linha de comando. Esta análise se baseia no site, no repositório e nos arquivos-fonte do projeto, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.',
    metaDescription: 'OpenBitFun é um app gratuito de agentes. No código lido, o acesso total é o padrão: as ferramentas rodam sem perguntar. Confira antes de começar.',
    twitterDescription: 'OpenBitFun: ambiente aberto para agentes, a permissão padrão a conferir antes da primeira tarefa e o que as fontes confirmam.',
    audience: 'Desenvolvedores e usuários avançados que querem um app de agentes de código aberto e saber o que ele pode fazer antes de receber uma tarefa.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do OpenBitFun',
    targetKeywords: [
      'openbitfun',
      'análise openbitfun',
      'agente bitfun',
      'app de agentes código aberto',
      'baixar openbitfun',
      'permissões openbitfun',
      'openbitfun modelo local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**OpenBitFun é um app gratuito e de código aberto em que agentes de IA editam arquivos, executam comandos e usam um navegador no seu computador.** **Coloque o modo de permissão em “Ask” antes da primeira tarefa: o código-fonte lido tem como padrão “Full access”, que executa ferramentas sem perguntar.**',
    quickAnswerTop: {
      pt: {
        question: 'É seguro usar o OpenBitFun?',
        answer: 'Depende do modo de permissão. O código parte do acesso total, então confira a configuração e escolha “Ask” antes de liberar arquivos importantes a um agente.',
        bullets: [
          'Abra Settings, depois Permissions, e defina o modo padrão como “Ask”.',
          'Teste primeiro em uma cópia de um projeto.',
          'Faça login apenas se quiser controlar o computador por outro aparelho.',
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
        label: 'O que é o OpenBitFun',
        anchor: 'what-is-openbitfun',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'key-features',
      },
      {
        label: 'Contas e dados',
        anchor: 'privacy',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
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
            text: 'OpenBitFun é um aplicativo de agentes que se conecta ao modelo que você escolher e o deixa agir no seu computador.',
          },
          {
            type: 'plain-terms',
            text: 'Ele dá mãos a um modelo de IA: pode abrir arquivos, digitar comandos e clicar no navegador. As configurações decidem quanto ele pergunta antes.',
          },
        ],
        items: [
          'Versão mais recente: 2.0.0-preview, publicada em 17 de dezembro de 2026; última atualização do repositório em 25 de dezembro de 2026.',
          'Gratuito e de código aberto sob a licença MIT.',
          'Aplicativos de desktop e versão de terminal para macOS, Windows e Linux.',
          'Não traz modelo; você conecta um provedor ou um endpoint próprio.',
          'Trabalho local e ambientes SSH ou Docker não exigem conta OpenBitFun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tudo vem do site, do repositório e dos arquivos-fonte do projeto. A PromptQuorum não instalou, executou nem auditou o aplicativo.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o OpenBitFun',
        content: '**O principal é o modo de permissão, porque ele decide se os agentes perguntam antes de agir.**',
        items: [
          'O que a instalação rápida não mostra: o [código de permissões](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs) define FullAccess como padrão, e um [teste do projeto](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs) espera exatamente isso. O [texto das configurações](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts) diz: “Full access runs every tool call without asking, including commands that change this machine”. Ou seja, toda ferramenta roda sem perguntar, inclusive comandos que alteram a máquina.',
          'A documentação diz outra coisa: a [página de ajuda incluída](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) apresenta “Ask” como padrão. Não confie em nenhuma das duas: abra Settings, depois Permissions, e confira. A ajuda acrescenta que “Full access” mantém os limites rígidos de segurança do produto.',
          'Correção: escolha “Ask”. Segundo a ajuda, esse modo ainda permite edições comuns no ambiente de trabalho e comandos reconhecidos de somente leitura, e pergunta antes de outros comandos, exclusões, arquivos sensíveis e publicações.',
          'Confira também: segundo a mesma ajuda, duas opções vêm ligadas em cada aparelho: aceitar tarefas do OpenBitFun e permitir que ele responda aos pedidos de aprovação delas.',
          'Relatos de usuários: [uma issue aberta](https://github.com/openBitFun/OpenBitFun/issues/3971) descreve pedidos de aprovação para comandos de leitura na versão 1.0.11, e [outra](https://github.com/openBitFun/OpenBitFun/issues/3733) relata alto uso de GPU no macOS com a versão 1.0.8.',
          'O que esta página acrescenta: o padrão lido no código, a contradição com a ajuda e a única configuração a mudar, além das alternativas abaixo.',
        ],
        note: 'Consultado em 25 de dezembro de 2026. É uma leitura do código, não uma execução nem uma auditoria de segurança. Sua versão ou uma configuração herdada pode ser diferente.',
      },
      overview: {
        id: 'what-is-openbitfun',
        title: 'O que é o OpenBitFun',
        content: [
          '**OpenBitFun é um [ambiente de agentes de código aberto](https://github.com/openBitFun/OpenBitFun), escrito principalmente em Rust, com app de desktop, linha de comando e acesso remoto.** O repositório se chamava GCWing/OpenBitFun; esse endereço hoje redireciona para openBitFun/OpenBitFun.',
          'A publicação mais recente é a [versão 2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview), de 17 de dezembro de 2026. A última 1.x foi a [versão 1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13), de 4 de dezembro de 2026. O [histórico de commits](https://github.com/openBitFun/OpenBitFun/commits/main) mostrava mudanças em 25 de dezembro de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Baixe um pacote na página de download do projeto ou nas versões do GitHub.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'macOS',
            'Como obter': '[.dmg para arm64 ou x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[.exe ou .zip para x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'Opção': 'Linux',
            'Como obter': '[AppImage, deb, rpm ou tar.gz](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'Opção': 'CLI',
            'Como obter': '[pacotes para x64 e arm64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[openbitfun.com](https://openbitfun.com/download)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun), MIT',
          },
        ],
        note: 'A versão 2.0.0 traz “preview” no nome. As publicações incluem arquivos de assinatura, e o projeto explica como [verificar os downloads](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
      },
      features: {
        id: 'key-features',
        title: 'O que o OpenBitFun faz',
        content: [
          '**Estas funções constam no README e nas páginas de ajuda; nenhuma foi testada aqui.**',
        ],
        items: [
          '**Quatro modos de trabalho.** Minimal, Standard, Ultimate (vários agentes) e Creative.',
          '**Modos especializados.** Deep Research, Computer Use, Personal Assistants e o comando /goal para execuções longas.',
          '**Ferramentas.** Terminal, arquivos, Git, navegador embutido e busca na web.',
          '**Extensões.** Servidores MCP, Skills reutilizáveis, Hooks, rotinas agendadas e pequenos Mini Apps próprios.',
          '**Memória e alcance.** Memória de longo prazo opcional e ambientes via SSH, Docker ou WSL.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Contas e dados',
        content: [
          '**Segundo o [FAQ de conexão](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) do projeto, trabalho local e ambientes SSH ou Docker não exigem conta OpenBitFun.** O login com GitHub ou código por e-mail liga seus aparelhos; computadores logados entram nessa rede enquanto o controle remoto estiver ativo.',
          'O FAQ afirma que o conteúdo do controle entre aparelhos é criptografado de ponta a ponta, enquanto os serviços hospedados ainda processam IDs de conta, registros de aparelhos, chaves públicas e dados de roteamento. Pedidos a um provedor de modelos são um fluxo separado. No [código de configuração](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs), a telemetria de uso vem desligada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações e código do próprio projeto. Não encontramos política de privacidade no site, e a PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores** que querem o mesmo app de agentes em janela e no terminal.',
          '**Quem usa vários computadores** e quer acompanhar tarefas longas pelo celular ou navegador, aceitando para isso um serviço de contas hospedado.',
          '**Não para trabalho sem supervisão em arquivos importantes** até ajustar as permissões e testar em uma cópia.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas ao OpenBitFun',
        columns: [
          'App',
          'O que é',
          'Licença',
          'Escolha se',
        ],
        rows: [
          {
            App: '[opencode](/pt/power-local-llm/opencode-review)',
            'O que é': 'Agente de código para terminal',
            'Licença': 'MIT',
            'Escolha se': 'Quer provedores locais documentados',
          },
          {
            App: '[goose](/pt/power-local-llm/goose-review)',
            'O que é': 'Agente para código e automação',
            'Licença': 'Apache-2.0',
            'Escolha se': 'Quer desktop e CLI de outro projeto',
          },
          {
            App: '[OpenHands](/pt/power-local-llm/openhands-review)',
            'O que é': 'Agente de engenharia de software',
            'Licença': 'MIT',
            'Escolha se': 'Suas tarefas são sobretudo de desenvolvimento',
          },
        ],
        note: 'Nenhum foi testado contra o OpenBitFun. Confira permissões, licença e plataformas de cada projeto antes de escolher.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O OpenBitFun funciona com modelos locais?',
            a: 'As configurações de modelos oferecem um endpoint personalizado com URL base própria, inclusive em formatos compatíveis com OpenAI, e um comentário no código cita Ollama, LM Studio e llama.cpp na sua máquina. Não encontramos um guia de configuração no README e não testamos.',
          },
          {
            q: 'Preciso de conta?',
            a: 'Não para trabalho local nem para ambientes SSH e Docker, segundo o FAQ de conexão. Precisa para controlar um computador por outro aparelho.',
          },
          {
            q: 'O relay hospedado é gratuito?',
            a: 'O código do aplicativo é livre sob a licença MIT. O projeto não publica preços, franquia de tráfego nem acordo de nível de serviço para o relay oficial; pergunte antes de depender dele.',
          },
          {
            q: 'Qual versão instalar?',
            a: 'A publicação marcada como mais recente é a 2.0.0-preview. O README diz que sessões e configurações 1.x são mantidas e que o controle remoto exige a 2.0 nas duas pontas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'OpenBitFun reúne muitas funções de agente em um app gratuito e aberto, e o projeto tem desenvolvimento muito ativo. Primeiro resolva as permissões: modo “Ask”, opções de tarefas conferidas e testes iniciais em uma cópia. Se você precisa de uma configuração de modelo local documentada, uma das alternativas pode ser mais simples.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do projeto](https://openbitfun.com) e [README](https://github.com/openBitFun/OpenBitFun), lidos em 25 de dezembro de 2026.',
          '[Versão 2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview), [histórico de commits](https://github.com/openBitFun/OpenBitFun/commits/main) e [política de segurança](https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md).',
          '[Código de permissões](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs), [teste](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs), [página de ajuda](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) e [código de configuração](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs).',
          '[FAQ de conexão e privacidade](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) e [verificação de downloads](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
          'Relatos abertos [3971](https://github.com/openBitFun/OpenBitFun/issues/3971) e [3733](https://github.com/openBitFun/OpenBitFun/issues/3733).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do opencode](/pt/power-local-llm/opencode-review) — agente de código no terminal com provedores locais.',
          '[Análise do goose](/pt/power-local-llm/goose-review) — agente aberto com app de desktop e CLI.',
          '[Análise do OpenHands](/pt/power-local-llm/openhands-review) — agente para tarefas de desenvolvimento.',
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
    heroImage: '/images/openbitfun-review-hero-ja.webp',
    title: 'OpenBitFun：コード上の既定はフルアクセス',
    seoTitle: 'OpenBitFun：コード上の既定はフルアクセス',
    intro: '[OpenBitFun](https://openbitfun.com)は、AIエージェントがファイル、端末、ブラウザを操作するMITライセンスの無料ワークスペースです。macOS、Windows、Linux向けのデスクトップ版とコマンドライン版があります。本記事はプロジェクトのサイト、リポジトリ、ソースファイルを2026年12月25日に読んでまとめたもので、PromptQuorumはインストールも動作確認もしていません。',
    metaDescription: 'OpenBitFunは無料のエージェントアプリです。確認したソースコードでは既定がフルアクセスで、ツールが確認なしに実行されます。最初の作業の前に権限モードを見直し、確認ありの設定に変えてください。',
    twitterDescription: 'OpenBitFunの紹介。無料のオープンソース製エージェント環境と、最初に確認すべき権限の既定値、出典で分かることをまとめました。',
    audience: 'オープンソースのエージェントアプリを探していて、作業を任せる前にパソコン上で何ができるのかを知りたい開発者や上級ユーザー。',
    readTime: '約6分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'OpenBitFun レビュー',
    targetKeywords: [
      'openbitfun',
      'openbitfun レビュー',
      'bitfun エージェント',
      'オープンソース エージェントアプリ',
      'openbitfun ダウンロード',
      'openbitfun 権限',
      'openbitfun ローカルモデル',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**OpenBitFunは、AIエージェントがあなたのパソコンでファイルを編集し、コマンドを実行し、ブラウザを使う無料のオープンソースアプリです。** **最初の作業の前に権限モードを「Ask」にしてください。読んだソースコードの既定は、ツールを確認なしで実行する「Full access」です。**',
    quickAnswerTop: {
      ja: {
        question: 'OpenBitFunは安全に使えますか',
        answer: '権限モード次第です。コード上の既定はフルアクセスなので、大事なファイルを扱わせる前に設定を確認し、「Ask」を選んでください。',
        bullets: [
          'Settings、続いてPermissionsを開き、既定のモードを「Ask」にします。',
          'まずはプロジェクトのコピーで試します。',
          '別の端末から操作したい場合にだけサインインします。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'まず結論',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'OpenBitFunとは',
        anchor: 'what-is-openbitfun',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'key-features',
      },
      {
        label: 'アカウントとデータ',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '代替ツール',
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
        title: '要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenBitFunは、選んだモデルに接続してパソコン上で作業させるエージェントアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'AIモデルに手を与えるアプリで、ファイルを開き、コマンドを打ち、ブラウザを操作できます。事前にどれだけ確認するかは設定で決まります。',
          },
        ],
        items: [
          '最新版は2026年12月17日公開の2.0.0-preview。リポジトリの最終更新は2026年12月25日です。',
          'MITライセンスの無料オープンソースです。',
          'macOS、Windows、Linux向けのデスクトップ版とコマンドライン版があります。',
          'モデルは同梱されず、提供元か独自のエンドポイントを接続します。',
          'ローカル作業とSSHやDockerの作業環境にはOpenBitFunのアカウントは不要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '内容はすべてプロジェクトのサイト、リポジトリ、ソースファイルに基づきます。PromptQuorumはインストール、実行、安全性の検証をしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'OpenBitFunを入れる前に',
        content: '**いちばん確認すべきは権限モードです。エージェントが実行前に確認するかどうかがここで決まります。**',
        items: [
          '手早く入れただけでは分からない点です。[権限のコード](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs)は既定の設定をFullAccessにしており、[プロジェクトのテスト](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs)もそれを前提にしています。[設定画面の文言](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts)は「Full access runs every tool call without asking, including commands that change this machine.」で、パソコンを変更するコマンドも含め、すべてのツール呼び出しが確認なしに実行されるという意味です。',
          '説明は食い違っています。[同梱のヘルプ](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md)は「Ask」を既定としています。どちらも当てにせず、Settings、続いてPermissionsを開いて確かめてください。ヘルプによると、「Full access」でも製品に組み込まれた厳格な安全制限は残ります。',
          '対処は「Ask」を選ぶことです。ヘルプによると、このモードでも作業フォルダの通常の編集と、読み取り専用と認識されるコマンドは許可され、それ以外のコマンド、削除、機密ファイル、公開の操作では確認されます。',
          '合わせて確認してください。同じヘルプによると、OpenBitFunからの依頼の受け入れと、その承認要求にOpenBitFunが回答することは、端末ごとに既定で有効です。',
          '利用者の報告では、[未解決の報告](https://github.com/openBitFun/OpenBitFun/issues/3971)がバージョン1.0.11で読み取り専用コマンドにも承認を求められる例を、[別の報告](https://github.com/openBitFun/OpenBitFun/issues/3733)がmacOSのバージョン1.0.8で高いGPU負荷を挙げています。',
          '本記事では、コードから読み取った既定値、ヘルプとの食い違い、変えるべき設定を一か所にまとめ、下に代替ツールも示します。',
        ],
        note: '2026年12月25日時点の確認です。コードを読んだだけで、実行や安全性監査はしていません。お使いの版や引き継いだ設定では異なる場合があります。',
      },
      overview: {
        id: 'what-is-openbitfun',
        title: 'OpenBitFunとは',
        content: [
          '**OpenBitFunは主にRustで書かれた[オープンソースのエージェント環境](https://github.com/openBitFun/OpenBitFun)で、デスクトップアプリ、コマンドライン、他端末からのリモート操作を備えています。** リポジトリは以前GCWing/OpenBitFunでしたが、現在はopenBitFun/OpenBitFunに転送されます。',
          '最新版は2026年12月17日の[バージョン2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview)です。1.x系の最後は2026年12月4日の[バージョン1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13)でした。[コミット履歴](https://github.com/openBitFun/OpenBitFun/commits/main)には2026年12月25日の変更があります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**プロジェクトのダウンロードページかGitHubのリリースからパッケージを入手します。**',
        ],
        columns: [
          '対象',
          '入手方法',
        ],
        rows: [
          {
            '対象': 'macOS',
            '入手方法': '[arm64またはx64の.dmg](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '対象': 'Windows',
            '入手方法': '[x64の.exeまたは.zip](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '対象': 'Linux',
            '入手方法': '[AppImage, deb, rpm または tar.gz](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '対象': 'CLI',
            '入手方法': '[x64とarm64のアーカイブ](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '対象': 'Webサイト',
            '入手方法': '[openbitfun.com](https://openbitfun.com/download)',
          },
          {
            '対象': 'ソースコード',
            '入手方法': '[openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun), MIT',
          },
        ],
        note: '2.0.0は名前に「preview」が付いています。リリースには署名ファイルがあり、[ダウンロードの検証方法](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md)も説明されています。',
      },
      features: {
        id: 'key-features',
        title: 'OpenBitFunでできること',
        content: [
          '**以下はREADMEとヘルプに書かれた機能で、本記事では試していません。**',
        ],
        items: [
          '**4つの作業モード。** Minimal、Standard、Ultimate(複数エージェント)、Creative。',
          '**専用モード。** Deep Research、Computer Use、Personal Assistants、長時間実行向けの/goalコマンド。',
          '**ツール。** 端末、ファイル、Git、内蔵ブラウザ、Web検索。',
          '**拡張。** MCPサーバー、再利用できるSkills、Hooks、定期実行、自作の小さなMini Apps。',
          '**記憶と接続先。** 任意の長期記憶と、SSH、Docker、WSLの作業環境。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'アカウントとデータ',
        content: [
          '**プロジェクトの[接続に関するFAQ](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md)によると、ローカル作業とSSHやDockerの作業環境にはアカウントが要りません。** GitHubかメールの認証コードでサインインすると端末がつながり、リモート操作が有効な間、サインイン済みのパソコンはその端末ネットワークに参加します。',
          '同FAQでは、端末操作の内容はエンドツーエンドで暗号化される一方、運営側のサービスはアカウントID、端末登録、公開鍵、経路情報を処理するとしています。モデル提供元への送信は別の流れです。[設定のコード](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs)では利用状況の送信は既定でオフです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'いずれもプロジェクト側の説明とコードです。サイトにプライバシーポリシーは見つからず、PromptQuorumは通信内容を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**開発者**で、画面と端末の両方で同じエージェントアプリを使いたい人。',
          '**複数のパソコンを使う人**で、長い作業をスマートフォンやブラウザから追いたく、そのための運営型アカウントサービスを受け入れられる人。',
          '**大事なファイルを無人で任せる用途には不向きです。** 権限を設定し、コピーで試してからにしてください。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'OpenBitFunの代替ツール',
        columns: [
          'アプリ',
          '内容',
          'ライセンス',
          '選ぶ場面',
        ],
        rows: [
          {
            'アプリ': '[opencode](/ja/power-local-llm/opencode-review)',
            '内容': '端末向けコーディングエージェント',
            'ライセンス': 'MIT',
            '選ぶ場面': 'ローカルモデル対応の説明がほしい',
          },
          {
            'アプリ': '[goose](/ja/power-local-llm/goose-review)',
            '内容': 'コードと自動化のエージェント',
            'ライセンス': 'Apache-2.0',
            '選ぶ場面': '別系統のデスクトップ版とCLIがほしい',
          },
          {
            'アプリ': '[OpenHands](/ja/power-local-llm/openhands-review)',
            '内容': 'ソフトウェア開発向けエージェント',
            'ライセンス': 'MIT',
            '選ぶ場面': '作業の中心が開発である',
          },
        ],
        note: 'いずれもOpenBitFunと比較検証はしていません。選ぶ前に各プロジェクトの権限設定、ライセンス、対応OSを確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルモデルで使えますか',
            a: 'モデル設定には独自のベースURLを指定するカスタムエンドポイントがあり、OpenAI互換形式も選べます。ソースのコメントには自分のパソコン上のOllama、LM Studio、llama.cppが出てきます。ただしREADMEに設定手順は見つからず、動作確認もしていません。',
          },
          {
            q: 'アカウントは必要ですか',
            a: '接続に関するFAQによると、ローカル作業やSSH、Dockerの作業環境には不要です。別の端末からパソコンを操作する場合は必要です。',
          },
          {
            q: '運営の中継サービスは無料ですか',
            a: 'アプリのコードはMITで無料です。公式の中継サービスについて、料金表、通信量の上限、サービス水準の取り決めはFAQに公開されていないため、頼る前に確認してください。',
          },
          {
            q: 'どの版を入れればよいですか',
            a: '最新版の表示は2.0.0-previewです。READMEによると1.xのセッションと設定は引き継がれ、リモート操作には両側とも2.0が必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'OpenBitFunは多くのエージェント機能を無料のオープンソースアプリにまとめており、開発はとても活発です。まず権限を整えてください。モードを「Ask」にし、依頼の設定を確認し、コピーから始めます。ローカルモデルの設定手順が文書化されたものが必要なら、代替ツールのほうが簡単かもしれません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[プロジェクトサイト](https://openbitfun.com)と[README](https://github.com/openBitFun/OpenBitFun)、2026年12月25日に確認。',
          '[2.0.0-previewのリリース](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview)、[コミット履歴](https://github.com/openBitFun/OpenBitFun/commits/main)、[セキュリティ方針](https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md)。',
          '[権限のコード](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs)、[テスト](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs)、[ヘルプ](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md)、[設定のコード](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs)。',
          '[接続とプライバシーのFAQ](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md)と[ダウンロードの検証](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md)。',
          '未解決の利用者報告[3971](https://github.com/openBitFun/OpenBitFun/issues/3971)と[3733](https://github.com/openBitFun/OpenBitFun/issues/3733)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[opencodeのレビュー](/ja/power-local-llm/opencode-review) — ローカルモデル対応の端末向けコーディングエージェント。',
          '[gooseのレビュー](/ja/power-local-llm/goose-review) — デスクトップ版とCLIを持つオープンソースのエージェント。',
          '[OpenHandsのレビュー](/ja/power-local-llm/openhands-review) — ソフトウェア開発向けのエージェント。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    heroImage: '/images/openbitfun-review-hero-ar.webp',
    title: 'OpenBitFun: الوصول الكامل هو الإعداد الافتراضي في الكود',
    seoTitle: 'OpenBitFun: الوصول الكامل هو الإعداد الافتراضي في الكود',
    intro: '[OpenBitFun](https://openbitfun.com) بيئة عمل مجانية برخصة MIT يعمل فيها وكلاء الذكاء الاصطناعي على ملفاتك والطرفية والمتصفح. تتوفر تطبيقات لسطح المكتب على macOS وWindows وLinux ونسخة لسطر الأوامر. تستند هذه المراجعة إلى موقع المشروع ومستودعه وملفاته المصدرية كما قُرئت في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.',
    metaDescription: 'OpenBitFun تطبيق وكلاء مجاني. في الكود الذي قرأناه، الوصول الكامل هو الافتراضي، فتعمل الأدوات دون سؤال. تحقّق من هذا الإعداد قبل أول مهمة.',
    twitterDescription: 'مراجعة OpenBitFun: بيئة مفتوحة المصدر للوكلاء، وإعداد الأذونات الذي يجب فحصه أولاً، وما تؤكده المصادر.',
    audience: 'المطورون والمستخدمون المتقدمون الذين يريدون تطبيق وكلاء مفتوح المصدر ومعرفة ما يمكنه فعله على حاسوبهم قبل تكليفه بمهمة.',
    readTime: '6 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة OpenBitFun',
    targetKeywords: [
      'openbitfun',
      'مراجعة openbitfun',
      'وكيل bitfun',
      'تطبيق وكلاء مفتوح المصدر',
      'تنزيل openbitfun',
      'أذونات openbitfun',
      'openbitfun نموذج محلي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**OpenBitFun تطبيق مجاني مفتوح المصدر يعدّل فيه وكلاء الذكاء الاصطناعي الملفات وينفذون الأوامر ويستخدمون المتصفح على حاسوبك.** **اضبط وضع الأذونات على «Ask» قبل أول مهمة: الإعداد الافتراضي في الكود الذي قرأناه هو «Full access» الذي يشغّل الأدوات دون سؤال.**',
    quickAnswerTop: {
      ar: {
        question: 'هل استخدام OpenBitFun آمن؟',
        answer: 'يتوقف ذلك على وضع الأذونات. الافتراضي في الكود هو الوصول الكامل، لذا تحقق من الإعداد واختر «Ask» قبل أن يلمس الوكيل ملفات مهمة.',
        bullets: [
          'افتح Settings ثم Permissions واجعل الوضع الافتراضي «Ask».',
          'جرّبه أولاً على نسخة من المشروع.',
          'سجّل الدخول فقط إذا أردت التحكم بالحاسوب من جهاز آخر.',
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
        label: 'ما هو OpenBitFun',
        anchor: 'what-is-openbitfun',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما الذي يفعله',
        anchor: 'key-features',
      },
      {
        label: 'الحسابات والبيانات',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'البدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الحكم',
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
        title: 'الخلاصة',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenBitFun تطبيق وكلاء يتصل بالنموذج الذي تختاره ويتيح له العمل على حاسوبك.',
          },
          {
            type: 'plain-terms',
            text: 'يمنح نموذج الذكاء الاصطناعي يدين: يمكنه فتح الملفات وكتابة الأوامر والنقر في المتصفح، والإعدادات تحدد كم مرة يسألك قبل ذلك.',
          },
        ],
        items: [
          'أحدث إصدار 2.0.0-preview المنشور في 17 ديسمبر 2026، وآخر تحديث للمستودع في 25 ديسمبر 2026.',
          'مجاني ومفتوح المصدر برخصة MIT.',
          'تطبيقات لسطح المكتب ونسخة لسطر الأوامر على macOS وWindows وLinux.',
          'لا يأتي مع نموذج؛ تربطه بمزوّد أو بنقطة وصول مخصصة.',
          'العمل المحلي وبيئات SSH أو Docker لا تحتاج إلى حساب OpenBitFun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'كل ما هنا مأخوذ من موقع المشروع ومستودعه وملفاته المصدرية. لم تقم PromptQuorum بتثبيت التطبيق أو تشغيله أو فحص أمانه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت OpenBitFun',
        content: '**أهم ما يجب فحصه هو وضع الأذونات، فهو يقرر هل يسأل الوكلاء قبل التنفيذ.**',
        items: [
          'ما لا يظهره التثبيت السريع: [كود الأذونات](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs) يجعل FullAccess الإعداد الافتراضي، و[اختبار في المشروع](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs) يتوقع ذلك تماماً. ويقول [نص الإعدادات](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts): «Full access runs every tool call without asking, including commands that change this machine»، أي أن كل أداة تعمل دون سؤال، ومنها الأوامر التي تغيّر الجهاز.',
          'التوثيق يقول غير ذلك: [صفحة المساعدة المرفقة](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) تعدّ «Ask» هو الافتراضي. لا تعتمد على أي منهما: افتح Settings ثم Permissions وتحقق بنفسك. وتضيف صفحة المساعدة أن «Full access» يُبقي حدود الأمان الصارمة المدمجة في المنتج.',
          'الحل: اختر «Ask». وفق صفحة المساعدة، يظل هذا الوضع يسمح بالتعديلات العادية في مساحة العمل وأوامر القراءة المعروفة، ويسأل قبل الأوامر الأخرى والحذف والملفات الحساسة والنشر.',
          'تحقق أيضاً: وفق الصفحة نفسها، خياران مفعّلان افتراضياً على كل جهاز: قبول المهام من OpenBitFun، والسماح له بالرد على طلبات الموافقة الخاصة بها.',
          'بلاغات المستخدمين: [مشكلة مفتوحة](https://github.com/openBitFun/OpenBitFun/issues/3971) تصف طلبات موافقة لأوامر قراءة في الإصدار 1.0.11، و[أخرى](https://github.com/openBitFun/OpenBitFun/issues/3733) تبلغ عن حمل مرتفع على معالج الرسوميات في macOS مع الإصدار 1.0.8.',
          'ما تضيفه هذه الصفحة: الإعداد الافتراضي كما يظهر في الكود، وتعارضه مع صفحة المساعدة، والإعداد الوحيد الواجب تغييره، مع البدائل أدناه.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026. هذه قراءة للكود وليست تشغيلاً للتطبيق ولا تدقيقاً أمنياً. قد يختلف إصدارك أو إعداداتك المنقولة.',
      },
      overview: {
        id: 'what-is-openbitfun',
        title: 'ما هو OpenBitFun',
        content: [
          '**OpenBitFun [بيئة وكلاء مفتوحة المصدر](https://github.com/openBitFun/OpenBitFun) مكتوبة أساساً بلغة Rust، مع تطبيق لسطح المكتب وواجهة سطر أوامر ووصول عن بُعد.** كان المستودع يسمى GCWing/OpenBitFun، وهذا العنوان يحوّل الآن إلى openBitFun/OpenBitFun.',
          'أحدث إصدار هو [2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview) بتاريخ 17 ديسمبر 2026. وآخر إصدار 1.x كان [1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13) بتاريخ 4 ديسمبر 2026. ويُظهر [سجل التغييرات](https://github.com/openBitFun/OpenBitFun/commits/main) تعديلات في 25 ديسمبر 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**نزّل الحزمة من صفحة التنزيل في المشروع أو من إصدارات GitHub.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'طريقة الحصول عليه': '[.dmg لمعالجات arm64 أو x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول عليه': '[.exe أو .zip لمعالج x64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول عليه': '[AppImage, deb, rpm أو tar.gz](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'الخيار': 'CLI',
            'طريقة الحصول عليه': '[حزم x64 وarm64](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[openbitfun.com](https://openbitfun.com/download)',
          },
          {
            'الخيار': 'الكود المصدري',
            'طريقة الحصول عليه': '[openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun), MIT',
          },
        ],
        note: 'يحمل الإصدار 2.0.0 كلمة «preview» في اسمه. تتضمن الإصدارات ملفات توقيع، ويشرح المشروع كيفية [التحقق من التنزيلات](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
      },
      features: {
        id: 'key-features',
        title: 'ما الذي يفعله OpenBitFun',
        content: [
          '**هذه الميزات مذكورة في ملف README وصفحات المساعدة، ولم نختبر أياً منها.**',
        ],
        items: [
          '**أربعة أوضاع عمل.** Minimal وStandard وUltimate (عدة وكلاء) وCreative.',
          '**أوضاع متخصصة.** Deep Research وComputer Use وPersonal Assistants، وأمر /goal للمهام الطويلة.',
          '**الأدوات.** الطرفية والملفات وGit ومتصفح مدمج والبحث في الويب.',
          '**الإضافات.** خوادم MCP ومهارات قابلة لإعادة الاستخدام وHooks ومهام مجدولة وتطبيقات Mini Apps صغيرة تصنعها بنفسك.',
          '**الذاكرة والاتصال.** ذاكرة طويلة المدى اختيارية، ومساحات عمل عبر SSH أو Docker أو WSL.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الحسابات والبيانات',
        content: [
          '**وفق [أسئلة الاتصال الشائعة](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) في المشروع، لا يحتاج العمل المحلي وبيئات SSH أو Docker إلى حساب OpenBitFun.** تسجيل الدخول عبر GitHub أو رمز بالبريد يربط أجهزتك، وتنضم الحواسيب المسجّلة إلى هذه الشبكة ما دام التحكم عن بُعد مفعّلاً.',
          'ويقول المستند إن محتوى التحكم بين الأجهزة مشفّر من الطرف إلى الطرف، بينما تظل الخدمات المستضافة تعالج معرّفات الحساب وتسجيلات الأجهزة والمفاتيح العامة وبيانات التوجيه. أما الطلبات إلى مزوّد النموذج فمسار بيانات منفصل. وفي [كود الإعدادات](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs) يكون إرسال بيانات الاستخدام معطلاً افتراضياً.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المشروع وكوده. لم نجد سياسة خصوصية على الموقع، ولم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون** الذين يريدون تطبيق الوكلاء نفسه في نافذة وفي الطرفية.',
          '**من يستخدم عدة حواسيب** ويريد متابعة المهام الطويلة من الهاتف أو المتصفح ويقبل لذلك خدمة حسابات مستضافة.',
          '**لا يناسب العمل دون إشراف على ملفات مهمة** قبل ضبط الأذونات وتجربته على نسخة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'بدائل OpenBitFun',
        columns: [
          'التطبيق',
          'ما هو',
          'الرخصة',
          'اختره إذا',
        ],
        rows: [
          {
            'التطبيق': '[opencode](/ar/power-local-llm/opencode-review)',
            'ما هو': 'وكيل برمجة للطرفية',
            'الرخصة': 'MIT',
            'اختره إذا': 'أردت مزوّدين محليين موثقين',
          },
          {
            'التطبيق': '[goose](/ar/power-local-llm/goose-review)',
            'ما هو': 'وكيل للبرمجة والأتمتة',
            'الرخصة': 'Apache-2.0',
            'اختره إذا': 'أردت سطح مكتب وسطر أوامر من مشروع آخر',
          },
          {
            'التطبيق': '[OpenHands](/ar/power-local-llm/openhands-review)',
            'ما هو': 'وكيل لهندسة البرمجيات',
            'الرخصة': 'MIT',
            'اختره إذا': 'كانت مهامك في تطوير البرمجيات أساساً',
          },
        ],
        note: 'لم يُختبر أي منها مقابل OpenBitFun. تحقق من أذونات كل مشروع ورخصته ومنصاته قبل الاختيار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل OpenBitFun مع النماذج المحلية؟',
            a: 'تتيح إعدادات النماذج نقطة وصول مخصصة بعنوان أساسي خاص، ومنها صيغ متوافقة مع OpenAI، ويذكر تعليق في الكود Ollama وLM Studio وllama.cpp على جهازك. لم نجد دليلاً لإعدادها في ملف README، ولم نختبر ذلك.',
          },
          {
            q: 'هل أحتاج إلى حساب؟',
            a: 'ليس للعمل المحلي ولا لبيئات SSH وDocker وفق أسئلة الاتصال الشائعة. تحتاجه للتحكم بحاسوب من جهاز آخر.',
          },
          {
            q: 'هل خدمة الترحيل المستضافة مجانية؟',
            a: 'كود التطبيق مجاني برخصة MIT. لا ينشر المشروع قائمة أسعار ولا حصة بيانات ولا اتفاقية مستوى خدمة لخدمة الترحيل الرسمية، فاسأل قبل الاعتماد عليها.',
          },
          {
            q: 'أي إصدار أثبّت؟',
            a: 'الإصدار المعلّم بأنه الأحدث هو 2.0.0-preview. ويقول ملف README إن جلسات وإعدادات 1.x تنتقل معك، وإن التحكم عن بُعد يتطلب 2.0 في الطرفين.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يجمع OpenBitFun كثيراً من ميزات الوكلاء في تطبيق مجاني مفتوح المصدر، والمشروع نشط جداً. ابدأ بالأذونات: اختر «Ask»، وراجع إعدادات المهام، وجرّب على نسخة من عملك. وإذا احتجت إلى إعداد موثق لنموذج محلي فقد يكون أحد البدائل أبسط.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع المشروع](https://openbitfun.com) و[ملف README](https://github.com/openBitFun/OpenBitFun)، قُرئا في 25 ديسمبر 2026.',
          '[إصدار 2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview) و[سجل التغييرات](https://github.com/openBitFun/OpenBitFun/commits/main) و[سياسة الأمان](https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md).',
          '[كود الأذونات](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs) و[الاختبار](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs) و[صفحة المساعدة](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md) و[كود الإعدادات](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs).',
          '[أسئلة الاتصال والخصوصية](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md) و[التحقق من التنزيلات](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
          'بلاغات مفتوحة [3971](https://github.com/openBitFun/OpenBitFun/issues/3971) و[3733](https://github.com/openBitFun/OpenBitFun/issues/3733).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة opencode](/ar/power-local-llm/opencode-review) — وكيل برمجة للطرفية يدعم مزوّدين محليين.',
          '[مراجعة goose](/ar/power-local-llm/goose-review) — وكيل مفتوح المصدر بتطبيق سطح مكتب وسطر أوامر.',
          '[مراجعة OpenHands](/ar/power-local-llm/openhands-review) — وكيل لمهام تطوير البرمجيات.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    heroImage: '/images/openbitfun-review-hero-zh.webp',
    title: 'OpenBitFun：源码默认启用“完全访问”权限',
    seoTitle: 'OpenBitFun：源码默认启用“完全访问”权限',
    intro: '[OpenBitFun](https://openbitfun.com) 是一款免费的 MIT 许可工作台，AI 智能体可以在其中处理你的文件、终端和浏览器。它提供 macOS、Windows、Linux 桌面应用和命令行版本。本文依据项目网站、代码仓库和源文件撰写，查阅日期为 2026年12月25日；PromptQuorum 未安装、未测试。',
    metaDescription: 'OpenBitFun 是免费的智能体应用。我们读到的源码默认是“完全访问”，工具调用不经询问就会执行。开始第一个任务前，请打开权限设置，改为“先询问”，并先在项目副本上试用。',
    twitterDescription: 'OpenBitFun 介绍：免费开源的智能体工作台、首次使用前应检查的默认权限，以及资料能够证实的内容。',
    audience: '想使用开源智能体应用、并希望在交给它任务之前弄清它能在电脑上做什么的开发者和进阶用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'OpenBitFun 评测',
    targetKeywords: [
      'openbitfun',
      'openbitfun 评测',
      'bitfun 智能体',
      '开源智能体应用',
      'openbitfun 下载',
      'openbitfun 权限',
      'openbitfun 本地模型',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**OpenBitFun 是一款免费开源应用，AI 智能体可以在你的电脑上编辑文件、执行命令并使用浏览器。** **开始第一个任务前，请把权限模式改为“先询问”：我们读到的源码默认是“完全访问”，工具调用不经询问就会执行。**',
    quickAnswerTop: {
      zh: {
        question: 'OpenBitFun 用起来安全吗',
        answer: '取决于权限模式。源码默认是完全访问，让智能体接触重要文件之前，请先检查设置并选择“先询问”。',
        bullets: [
          '打开设置中的“权限策略”，把默认权限模式设为“先询问”。',
          '先在项目副本上试用。',
          '只有需要从其他设备控制电脑时才登录。',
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
        label: 'OpenBitFun 是什么',
        anchor: 'what-is-openbitfun',
      },
      {
        label: '如何获取',
        anchor: 'get-it',
      },
      {
        label: '主要功能',
        anchor: 'key-features',
      },
      {
        label: '账号与数据',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '替代工具',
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
        title: '要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenBitFun 是一款智能体应用，连接你选择的模型，并让它在你的电脑上执行操作。',
          },
          {
            type: 'plain-terms',
            text: '它给 AI 模型装上了手：可以打开文件、输入命令、在浏览器里点击。动手前问你多少次，由设置决定。',
          },
        ],
        items: [
          '最新版本为 2026年12月17日发布的 2.0.0-preview；仓库最近一次更新为 2026年12月25日。',
          '免费开源，采用 MIT 许可证。',
          '提供 macOS、Windows、Linux 桌面应用和命令行版本。',
          '不附带模型，需要自行连接模型服务商或自定义端点。',
          '本地工作以及 SSH、Docker 工作区不需要 OpenBitFun 账号。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文内容均来自项目网站、代码仓库和源文件。PromptQuorum 未安装、未运行，也未做安全测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 OpenBitFun 之前',
        content: '**最需要确认的是权限模式，它决定智能体动手前是否询问你。**',
        items: [
          '快速安装时看不到的一点：[权限代码](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs)把 FullAccess 设为默认预设，[项目测试](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs)也以此为预期。[设置界面文字](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts)的意思是：完全授权模式会直接运行所有工具调用，包括修改本机文件的命令，不再弹出确认。',
          '文档说法不一致：[内置帮助页](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md)称默认是“需要确认”。两者都不要照信，请打开设置中的“权限策略”亲自查看默认权限模式。帮助页补充说，“完全访问”下仍保留产品内置的硬性安全限制。',
          '解决办法：选择“先询问”。帮助页称，该模式仍放行普通的工作区编辑和识别出的只读命令，对其他命令、删除、敏感文件和发布操作会先询问。',
          '另请检查：同一帮助页称，每台设备上默认开启两项：接收 OpenBitFun 派发的任务，以及允许它代你回答这些任务的审批请求。',
          '用户反馈：[一个未关闭的问题](https://github.com/openBitFun/OpenBitFun/issues/3971)称 1.0.11 版在自动审批下仍对只读命令请求权限，[另一个](https://github.com/openBitFun/OpenBitFun/issues/3733)称 1.0.8 版在 macOS 上 GPU 占用偏高。',
          '本页补充的内容：从源码读到的默认值、与帮助页的矛盾、需要改的那一项设置，以及下面的替代工具。',
        ],
        note: '查阅日期为 2026年12月25日。这只是阅读代码，并非实际运行，也不是安全审计。你的版本或沿用的旧配置可能不同。',
      },
      overview: {
        id: 'what-is-openbitfun',
        title: 'OpenBitFun 是什么',
        content: [
          '**OpenBitFun 是一个主要用 Rust 编写的[开源智能体工作台](https://github.com/openBitFun/OpenBitFun)，提供桌面应用、命令行界面和跨设备远程访问。** 仓库原名 GCWing/OpenBitFun，该地址现在会跳转到 openBitFun/OpenBitFun。',
          '最新版本是 2026年12月17日发布的 [2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview)。最后一个 1.x 版本是 2026年12月4日的 [1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13)。[提交记录](https://github.com/openBitFun/OpenBitFun/commits/main)显示 2026年12月25日仍有改动。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**从项目下载页或 GitHub Releases 下载安装包。**',
        ],
        columns: [
          '类型',
          '获取方式',
        ],
        rows: [
          {
            '类型': 'macOS',
            '获取方式': '[arm64 或 x64 的 .dmg](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '类型': 'Windows',
            '获取方式': '[x64 的 .exe 或 .zip](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '类型': 'Linux',
            '获取方式': '[AppImage, deb, rpm 或 tar.gz](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '类型': 'CLI',
            '获取方式': '[x64 与 arm64 压缩包](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '类型': '网站',
            '获取方式': '[openbitfun.com](https://openbitfun.com/download)',
          },
          {
            '类型': '源代码',
            '获取方式': '[openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun), MIT',
          },
        ],
        note: '2.0.0 版本名称中带有“preview”。发布页附有签名文件，项目也说明了如何[校验下载文件](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md)。',
      },
      features: {
        id: 'key-features',
        title: 'OpenBitFun 的功能',
        content: [
          '**以下功能来自 README 和帮助页，本文没有逐一测试。**',
        ],
        items: [
          '**四种工作模式。** Minimal、Standard、Ultimate(多智能体)和 Creative。',
          '**专项模式。** Deep Research、Computer Use、Personal Assistants，以及用于长时间运行的 /goal 命令。',
          '**工具。** 终端、文件、Git、内置浏览器和网页搜索。',
          '**扩展。** MCP 服务器、可复用的 Skills、Hooks、定时任务和自制的小型 Mini Apps。',
          '**记忆与连接。** 可选的长期记忆，以及通过 SSH、Docker 或 WSL 打开工作区。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '账号与数据',
        content: [
          '**项目的[连接常见问题](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md)称，本地工作以及 SSH、Docker 工作区不需要 OpenBitFun 账号。** 用 GitHub 或邮箱验证码登录后设备即可互联；在远程控制开启期间，已登录的电脑会加入该设备网络。',
          '该文档称设备控制内容经端到端加密，但托管服务仍会处理账号 ID、设备注册信息、公钥和路由数据。发给模型服务商的请求是另一条数据流。[配置代码](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs)中使用情况遥测默认关闭。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目自己的说明和代码。我们在网站上没有找到隐私政策，PromptQuorum 也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**开发者**：希望在窗口和终端里使用同一款智能体应用。',
          '**使用多台电脑的人**：想用手机或浏览器跟进长任务，并接受为此使用托管账号服务。',
          '**不适合让它无人值守处理重要文件**，除非已设置好权限并在副本上试过。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'OpenBitFun 的替代工具',
        columns: [
          '应用',
          '类型',
          '许可证',
          '适合情况',
        ],
        rows: [
          {
            '应用': '[opencode](/zh/power-local-llm/opencode-review)',
            '类型': '终端编程智能体',
            '许可证': 'MIT',
            '适合情况': '需要有文档说明的本地模型接入',
          },
          {
            '应用': '[goose](/zh/power-local-llm/goose-review)',
            '类型': '编程与自动化智能体',
            '许可证': 'Apache-2.0',
            '适合情况': '想要另一项目的桌面版和命令行',
          },
          {
            '应用': '[OpenHands](/zh/power-local-llm/openhands-review)',
            '类型': '软件工程智能体',
            '许可证': 'MIT',
            '适合情况': '任务以软件开发为主',
          },
        ],
        note: '以上工具均未与 OpenBitFun 做过对比测试。选择前请核对各项目的权限设置、许可证和支持平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'OpenBitFun 能用本地模型吗',
            a: '模型设置提供带独立 Base URL 的自定义端点，包含 OpenAI 兼容格式；源码注释提到了本机上的 Ollama、LM Studio 和 llama.cpp。我们在 README 中没有找到配置指南，也没有实测。',
          },
          {
            q: '需要账号吗',
            a: '据连接常见问题，本地工作和 SSH、Docker 工作区不需要；从其他设备控制电脑时需要。',
          },
          {
            q: '官方中继服务免费吗',
            a: '应用代码按 MIT 许可免费。项目文档没有公布官方中继的价格表、流量额度或服务等级协议，依赖它之前请先确认。',
          },
          {
            q: '应该装哪个版本',
            a: '标记为最新的是 2.0.0-preview。README 称 1.x 的会话和设置会沿用，远程控制要求两端都是 2.0。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'OpenBitFun 把大量智能体功能放进一款免费开源应用，项目开发非常活跃。首先要处理权限：改为“先询问”，检查任务派发设置，从副本开始。如果你需要有文档的本地模型配置方法，某个替代工具可能更省事。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[项目网站](https://openbitfun.com)和 [README](https://github.com/openBitFun/OpenBitFun)，查阅于 2026年12月25日。',
          '[2.0.0-preview 发布页](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview)、[提交记录](https://github.com/openBitFun/OpenBitFun/commits/main)和[安全政策](https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md)。',
          '[权限代码](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs)、[测试](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs)、[帮助页](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md)和[配置代码](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs)。',
          '[连接与隐私常见问题](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md)和[下载校验说明](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md)。',
          '未关闭的用户反馈 [3971](https://github.com/openBitFun/OpenBitFun/issues/3971) 和 [3733](https://github.com/openBitFun/OpenBitFun/issues/3733)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[opencode 评测](/zh/power-local-llm/opencode-review) — 支持本地模型的终端编程智能体。',
          '[goose 评测](/zh/power-local-llm/goose-review) — 带桌面应用和命令行的开源智能体。',
          '[OpenHands 评测](/zh/power-local-llm/openhands-review) — 面向软件开发任务的智能体。',
          '[本地AI软件目录](/zh/directory) — 全部本地AI工具清单。',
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
    heroImage: '/images/openbitfun-review-hero-ko.webp',
    title: 'OpenBitFun: 코드상 기본 권한은 전체 액세스',
    seoTitle: 'OpenBitFun: 코드상 기본 권한은 전체 액세스',
    intro: '[OpenBitFun](https://openbitfun.com)은 AI 에이전트가 파일, 터미널, 브라우저를 다루는 MIT 라이선스 무료 작업 공간입니다. macOS, Windows, Linux용 데스크톱 앱과 명령줄 버전이 있습니다. 이 글은 프로젝트 웹사이트, 저장소, 소스 파일을 2026년 12월 25일에 읽고 작성했으며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'OpenBitFun은 무료 에이전트 앱입니다. 읽어 본 소스 코드의 기본값은 전체 액세스라서 도구가 묻지 않고 실행됩니다. 첫 작업 전에 권한 모드를 확인 방식으로 바꾸세요.',
    twitterDescription: 'OpenBitFun 소개: 무료 오픈소스 에이전트 작업 공간, 처음에 확인할 권한 기본값, 자료로 확인되는 내용.',
    audience: '오픈소스 에이전트 앱을 찾으며, 작업을 맡기기 전에 컴퓨터에서 무엇을 할 수 있는지 알고 싶은 개발자와 고급 사용자.',
    readTime: '6분 분량',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'OpenBitFun 리뷰',
    targetKeywords: [
      'openbitfun',
      'openbitfun 리뷰',
      'bitfun 에이전트',
      '오픈소스 에이전트 앱',
      'openbitfun 다운로드',
      'openbitfun 권한',
      'openbitfun 로컬 모델',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**OpenBitFun은 AI 에이전트가 내 컴퓨터에서 파일을 편집하고 명령을 실행하며 브라우저를 사용하는 무료 오픈소스 앱입니다.** **첫 작업 전에 권한 모드를 “Ask”로 바꾸세요. 읽어 본 소스 코드의 기본값은 도구를 묻지 않고 실행하는 “Full access”입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'OpenBitFun은 안전하게 쓸 수 있나요',
        answer: '권한 모드에 달려 있습니다. 코드의 기본값이 전체 액세스이므로, 중요한 파일을 맡기기 전에 설정을 확인하고 “Ask”를 고르세요.',
        bullets: [
          'Settings, Permissions 순서로 열어 기본 모드를 “Ask”로 설정합니다.',
          '먼저 프로젝트 사본에서 써 봅니다.',
          '다른 기기에서 조작하려는 경우에만 로그인합니다.',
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
        label: 'OpenBitFun이란',
        anchor: 'what-is-openbitfun',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '계정과 데이터',
        anchor: 'privacy',
      },
      {
        label: '어울리는 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '대안',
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
        title: '핵심 요약',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenBitFun은 선택한 모델에 연결해 내 컴퓨터에서 작업하게 하는 에이전트 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'AI 모델에 손을 달아 주는 앱입니다. 파일을 열고 명령을 입력하고 브라우저를 클릭할 수 있으며, 그 전에 얼마나 물어볼지는 설정이 정합니다.',
          },
        ],
        items: [
          '최신 버전은 2026년 12월 17일 공개된 2.0.0-preview이며, 저장소의 마지막 갱신은 2026년 12월 25일입니다.',
          'MIT 라이선스의 무료 오픈소스입니다.',
          'macOS, Windows, Linux용 데스크톱 앱과 명령줄 버전이 있습니다.',
          '모델은 포함되지 않으며 제공업체나 사용자 지정 엔드포인트를 연결합니다.',
          '로컬 작업과 SSH, Docker 작업 공간에는 OpenBitFun 계정이 필요 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '모든 내용은 프로젝트 웹사이트, 저장소, 소스 파일에서 가져왔습니다. PromptQuorum은 설치, 실행, 보안 점검을 하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'OpenBitFun을 설치하기 전에',
        content: '**가장 먼저 확인할 것은 권한 모드입니다. 에이전트가 실행 전에 물어볼지를 결정합니다.**',
        items: [
          '빠른 설치만으로는 보이지 않는 점입니다. [권한 코드](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs)는 FullAccess를 기본 설정으로 두며, [프로젝트 테스트](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs)도 이를 기대값으로 삼습니다. [설정 화면 문구](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/nsh-ui/src/locales/en-US.ts)는 “Full access runs every tool call without asking, including commands that change this machine.”로, 컴퓨터를 변경하는 명령까지 모든 도구 호출이 묻지 않고 실행된다는 뜻입니다.',
          '문서의 설명은 다릅니다. [내장 도움말](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md)은 “Ask”를 기본값이라고 합니다. 어느 쪽도 믿지 말고 Settings, Permissions를 열어 직접 확인하세요. 도움말에 따르면 “Full access”에서도 제품에 내장된 엄격한 안전 제한은 유지됩니다.',
          '해결 방법은 “Ask”를 고르는 것입니다. 도움말에 따르면 이 모드에서도 작업 공간의 일반 편집과 인식된 읽기 전용 명령은 허용되고, 그 밖의 명령, 삭제, 민감한 파일, 게시 작업은 먼저 묻습니다.',
          '함께 확인할 점도 있습니다. 같은 도움말에 따르면 OpenBitFun의 작업 받기와, 그 작업의 승인 요청에 OpenBitFun이 대신 답하기가 기기마다 기본으로 켜져 있습니다.',
          '사용자 보고로는 [열린 이슈](https://github.com/openBitFun/OpenBitFun/issues/3971)가 1.0.11 버전에서 읽기 전용 명령에도 승인을 요청한 사례를, [다른 이슈](https://github.com/openBitFun/OpenBitFun/issues/3733)가 macOS의 1.0.8 버전에서 높은 GPU 부하를 알립니다.',
          '이 글은 코드에서 읽은 기본값, 도움말과의 불일치, 바꿔야 할 설정 하나를 한곳에 정리하고 아래에 대안을 함께 제시합니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 코드를 읽은 것이며 실행이나 보안 감사가 아닙니다. 사용하는 버전이나 이전된 설정에 따라 다를 수 있습니다.',
      },
      overview: {
        id: 'what-is-openbitfun',
        title: 'OpenBitFun이란',
        content: [
          '**OpenBitFun은 주로 Rust로 작성된 [오픈소스 에이전트 작업 공간](https://github.com/openBitFun/OpenBitFun)으로, 데스크톱 앱, 명령줄 인터페이스, 원격 접속을 제공합니다.** 저장소의 이전 이름은 GCWing/OpenBitFun이며, 지금은 openBitFun/OpenBitFun으로 이동합니다.',
          '최신 버전은 2026년 12월 17일의 [2.0.0-preview](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview)입니다. 마지막 1.x 버전은 2026년 12월 4일의 [1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13)입니다. [커밋 기록](https://github.com/openBitFun/OpenBitFun/commits/main)에는 2026년 12월 25일 변경이 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**프로젝트 다운로드 페이지나 GitHub 릴리스에서 패키지를 받습니다.**',
        ],
        columns: [
          '대상',
          '받는 방법',
        ],
        rows: [
          {
            '대상': 'macOS',
            '받는 방법': '[arm64 또는 x64용 .dmg](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '대상': 'Windows',
            '받는 방법': '[x64용 .exe 또는 .zip](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '대상': 'Linux',
            '받는 방법': '[AppImage, deb, rpm 또는 tar.gz](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '대상': 'CLI',
            '받는 방법': '[x64 및 arm64 압축 파일](https://github.com/openBitFun/OpenBitFun/releases/latest)',
          },
          {
            '대상': '웹사이트',
            '받는 방법': '[openbitfun.com](https://openbitfun.com/download)',
          },
          {
            '대상': '소스 코드',
            '받는 방법': '[openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun), MIT',
          },
        ],
        note: '2.0.0은 이름에 “preview”가 붙어 있습니다. 릴리스에는 서명 파일이 있으며 [다운로드 검증 방법](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md)도 안내되어 있습니다.',
      },
      features: {
        id: 'key-features',
        title: 'OpenBitFun의 기능',
        content: [
          '**아래 기능은 README와 도움말에 적힌 내용이며, 직접 시험하지 않았습니다.**',
        ],
        items: [
          '**네 가지 작업 모드.** Minimal, Standard, Ultimate(여러 에이전트), Creative.',
          '**전용 모드.** Deep Research, Computer Use, Personal Assistants, 긴 작업용 /goal 명령.',
          '**도구.** 터미널, 파일, Git, 내장 브라우저, 웹 검색.',
          '**확장.** MCP 서버, 재사용 Skills, Hooks, 예약 루틴, 직접 만드는 작은 Mini Apps.',
          '**기억과 연결.** 선택형 장기 기억, SSH, Docker, WSL 작업 공간.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '계정과 데이터',
        content: [
          '**프로젝트의 [연결 FAQ](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md)에 따르면 로컬 작업과 SSH, Docker 작업 공간에는 계정이 필요 없습니다.** GitHub나 이메일 코드로 로그인하면 기기가 연결되며, 원격 제어가 켜져 있는 동안 로그인한 컴퓨터는 이 기기 네트워크에 참여합니다.',
          'FAQ는 기기 제어 내용이 종단간 암호화되지만 호스팅 서비스는 계정 ID, 기기 등록, 공개 키, 라우팅 데이터를 계속 처리한다고 설명합니다. 모델 제공업체로 보내는 요청은 별도의 데이터 흐름입니다. [설정 코드](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs)에서 사용 통계 전송은 기본으로 꺼져 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '모두 프로젝트의 설명과 코드입니다. 웹사이트에서 개인정보 처리방침을 찾지 못했고, PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '어울리는 사용자',
        items: [
          '**개발자** 가운데 창과 터미널에서 같은 에이전트 앱을 쓰려는 사람.',
          '**컴퓨터를 여러 대 쓰는 사람** 가운데 긴 작업을 휴대폰이나 브라우저로 확인하고, 이를 위한 호스팅 계정 서비스를 받아들일 수 있는 사람.',
          '**중요한 파일을 감독 없이 맡기는 용도에는 맞지 않습니다.** 권한을 설정하고 사본에서 먼저 써 보세요.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'OpenBitFun 대안',
        columns: [
          '앱',
          '성격',
          '라이선스',
          '고를 때',
        ],
        rows: [
          {
            '앱': '[opencode](/ko/power-local-llm/opencode-review)',
            '성격': '터미널 코딩 에이전트',
            '라이선스': 'MIT',
            '고를 때': '문서화된 로컬 모델 제공자가 필요할 때',
          },
          {
            '앱': '[goose](/ko/power-local-llm/goose-review)',
            '성격': '코딩·자동화 에이전트',
            '라이선스': 'Apache-2.0',
            '고를 때': '다른 프로젝트의 데스크톱과 CLI를 원할 때',
          },
          {
            '앱': '[OpenHands](/ko/power-local-llm/openhands-review)',
            '성격': '소프트웨어 개발 에이전트',
            '라이선스': 'MIT',
            '고를 때': '작업이 주로 개발일 때',
          },
        ],
        note: '어느 것도 OpenBitFun과 비교 시험하지 않았습니다. 고르기 전에 각 프로젝트의 권한 설정, 라이선스, 플랫폼을 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 모델로 쓸 수 있나요',
            a: '모델 설정에는 별도의 기본 URL을 지정하는 사용자 지정 엔드포인트가 있고 OpenAI 호환 형식도 있습니다. 소스 주석에는 내 컴퓨터의 Ollama, LM Studio, llama.cpp가 언급됩니다. README에서 설정 안내는 찾지 못했고 시험하지도 않았습니다.',
          },
          {
            q: '계정이 필요한가요',
            a: '연결 FAQ에 따르면 로컬 작업과 SSH, Docker 작업 공간에는 필요 없습니다. 다른 기기에서 컴퓨터를 조작할 때는 필요합니다.',
          },
          {
            q: '호스팅 중계 서비스는 무료인가요',
            a: '앱 코드는 MIT 라이선스로 무료입니다. 공식 중계 서비스의 요금표, 트래픽 한도, 서비스 수준 협약은 FAQ에 공개되어 있지 않으므로 의존하기 전에 확인하세요.',
          },
          {
            q: '어떤 버전을 설치해야 하나요',
            a: '최신으로 표시된 것은 2.0.0-preview입니다. README에 따르면 1.x의 세션과 설정은 이어지며, 원격 제어는 양쪽 모두 2.0이어야 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'OpenBitFun은 많은 에이전트 기능을 무료 오픈소스 앱에 담았고 개발이 매우 활발합니다. 먼저 권한을 정리하세요. 모드를 “Ask”로 바꾸고 작업 설정을 확인한 뒤 사본에서 시작합니다. 문서화된 로컬 모델 설정이 필요하다면 대안 중 하나가 더 간단할 수 있습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[프로젝트 웹사이트](https://openbitfun.com)와 [README](https://github.com/openBitFun/OpenBitFun), 2026년 12월 25일 확인.',
          '[2.0.0-preview 릴리스](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview), [커밋 기록](https://github.com/openBitFun/OpenBitFun/commits/main), [보안 정책](https://github.com/openBitFun/OpenBitFun/blob/main/SECURITY.md).',
          '[권한 코드](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/third_party/agent-sdk/src/crates/core/src/permissions/mod.rs), [테스트](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/product-domains/tests/product_domain_contracts/tool_permission_contracts.rs), [도움말](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/interactive-capabilities/capabilities/setting.ai.permissions.md), [설정 코드](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/crates/contracts/config-contracts/src/types.rs).',
          '[연결 및 개인정보 FAQ](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/src/apps/relay-server/FAQ.md)와 [다운로드 검증](https://github.com/openBitFun/OpenBitFun/blob/v2.0.0-preview/docs/verify-downloads.md).',
          '열린 사용자 보고 [3971](https://github.com/openBitFun/OpenBitFun/issues/3971), [3733](https://github.com/openBitFun/OpenBitFun/issues/3733).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[opencode 리뷰](/ko/power-local-llm/opencode-review) — 로컬 모델 제공자를 지원하는 터미널 코딩 에이전트.',
          '[goose 리뷰](/ko/power-local-llm/goose-review) — 데스크톱 앱과 CLI를 갖춘 오픈소스 에이전트.',
          '[OpenHands 리뷰](/ko/power-local-llm/openhands-review) — 소프트웨어 개발 작업용 에이전트.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
