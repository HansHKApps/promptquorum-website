// Browser MCP Review: your own Chrome as a tool for MCP apps (Road to Ramen LLC)
// Slug: browser-mcp-review
// Companion to: tabpilot-review, browser-use-review, nanobrowser-review
// Sources (read 2026-12-25, no hands-on testing): browsermcp.io (home, docs, how-it-works, privacy, terms, changelog), github.com/BrowserMCP/mcp
// (README, packages/mcp/README.md, SECURITY.md, issues, commits), npm registry, Chrome Web Store listing. Fact file: docs/name-search-facts/browser-mcp.md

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
    originalSource: 'https://browsermcp.io',
    nugget: {
      angle: 'agents can overwrite your files',
      fact: 'Per the maker’s documentation, upload reads and screenshot --path, pdf and download write files anywhere you or the agent point them, with your permissions; agents can upload any file you can read and overwrite any file you can write.',
      sourceUrl: 'https://browsermcp.io/docs/how-it-works',
      readDate: '2026-12-25',
    },
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/browser-mcp-review-hero-en.webp',
    title: 'Browser MCP: Its Docs Say Agents Can Overwrite Files',
    seoTitle: 'Browser MCP: Its Docs Say Agents Can Overwrite Files',
    intro: 'Browser MCP is an open-source Chrome extension and MCP server that lets AI apps such as Claude Code, Cursor or VS Code use your own signed-in browser. Its maker is [Road to Ramen LLC](https://browsermcp.io/terms). This review is based on the official website and documentation, the source repository, the npm registry and the Chrome Web Store listing, read on 25 December 2026; PromptQuorum has not installed or tested Browser MCP.',
    metaDescription: 'Browser MCP lets AI apps drive your signed-in Chrome. Its docs say agents can overwrite any file you can write. What to check before you install it.',
    twitterDescription: 'Browser MCP review: the server runs on your computer, but its file commands reach beyond your project folder. What to check first.',
    audience: 'People who use an MCP-capable AI app and want to know what Browser MCP can reach on their computer and what leaves it.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Browser MCP review',
    targetKeywords: [
      'browser mcp review',
      'browser mcp',
      'browsermcp',
      'browser mcp extension',
      'is browser mcp safe',
      'browser mcp chrome',
      'browser mcp claude code',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Browser MCP gives an AI app control of tabs in your own Chrome, with the sites you are already signed in to.** **Its documentation also says agents can upload any file you can read and overwrite any file you can write, so use it only on pages you trust.**',
    quickAnswerTop: {
      en: {
        question: 'Does Browser MCP run locally?',
        answer: 'The server and the extension do: the background process listens only on 127.0.0.1, per the maker. The model is not included, so where page content goes depends on the AI app you connect.',
        bullets: [
          'Works with Chrome and other Chromium browsers such as Edge and Brave, not Firefox.',
          'Needs Node.js 20 or later for the MCP server.',
          'Version 2.0 was a rewrite: the extension and server from 1.x must both be updated.',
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
        label: 'What Is Browser MCP?',
        anchor: 'what-is-browser-mcp',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Setup',
        anchor: 'setup',
      },
      {
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Safety',
        anchor: 'privacy',
      },
      {
        label: 'Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
            text: 'Browser MCP is a free, Apache-2.0 bridge between MCP-capable AI apps and your own Chrome browser.',
          },
          {
            type: 'plain-terms',
            text: 'You add an extension and one server entry to your AI app, click Allow once, and the agent can then open pages, click and fill in forms in tabs of its own.',
          },
        ],
        items: [
          'Maintenance: extension 2.2.3 and MCP server 2.5.0 are dated 12 November 2026; the last commit we saw is from 24 December 2026.',
          'Price: the extension is free and needs no account.',
          'Licence: Apache-2.0. The documentation lists the server and the extension’s browser control as open source.',
          'Usage data: the extension sends some by default; a popup setting turns it off.',
          'Store figures: the Chrome Web Store showed 100,000 users and a 4.4 rating from 811 ratings.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the maker’s website, documentation, repository and store listing as read on 25 December 2026. PromptQuorum has not installed or tested Browser MCP, so reliability and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Browser MCP',
        content: '**Check the file access first: it matters more than the word "local".**',
        items: [
          'What the home page does not lead with: the upload, screenshot, pdf and download commands work with [files anywhere your user account can reach](https://browsermcp.io/docs/how-it-works), not only in your project folder.',
          'Known problems, as users report them in open issues: a [large file upload that hung the session](https://github.com/BrowserMCP/mcp/issues/229) and a [tab the agent could no longer close after a reconnect](https://github.com/BrowserMCP/mcp/issues/233).',
          'Permissions: the extension uses Chrome’s debugger and asks for access to all sites; the maker says it attaches only to tabs an agent is using.',
          'Alternatives: [TabPilot](/power-local-llm/tabpilot-review) if you want per-site approvals and an audit log; [Nanobrowser](/power-local-llm/nanobrowser-review) if you want the agent inside the browser with a local model.',
          'What this page adds: the file, data and maintenance points in one place, with a comparison.',
        ],
      },
      overview: {
        id: 'what-is-browser-mcp',
        title: 'What Is Browser MCP?',
        content: [
          '**Browser MCP is two parts: a browser extension and an MCP server that your AI app starts with npx.** MCP (Model Context Protocol) is a standard way for AI apps to call external tools. The server forwards the app’s commands to a background process on your computer, which drives the tabs through the extension.',
          'The maker says it rewrote the project from scratch and [released 2.0 on 26 October 2026](https://github.com/BrowserMCP/mcp/issues/212), after a long quiet period. Guides that describe clicking "Connect" on each tab refer to the old 1.x versions.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The extension comes from the Chrome Web Store and the server from npm.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Extension',
            'How to get it': '[Chrome Web Store](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc), version 2.2.3, free',
          },
          {
            Option: 'MCP server',
            'How to get it': '[@browsermcp/mcp on npm](https://www.npmjs.com/package/@browsermcp/mcp), 2.5.0',
          },
          {
            Option: 'Website',
            'How to get it': '[browsermcp.io](https://browsermcp.io)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[browsermcp.io/privacy](https://browsermcp.io/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/BrowserMCP/mcp), Apache-2.0',
          },
        ],
        note: 'The terms of service contain subscription clauses; we saw no paid plan or price on the website.',
      },
      setup: {
        id: 'setup',
        title: 'Setup',
        content: [
          '**Setup is one extension, one server entry and a one-time pairing.** The [quickstart](https://browsermcp.io/docs) has the steps for each AI app.',
        ],
        numberedItems: [
          'Install the extension in Chrome, Edge or Brave and pin it to the toolbar.',
          'Add the server to your AI app. In Claude Code: `claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest`.',
          'Restart the AI app and ask it to open a page.',
          'Compare the six-digit code in the extension popup with the one the agent shows, then click Allow.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          '**These points come from the documentation and changelog; none has been tested by us.**',
        ],
        items: [
          '**Own tabs.** Each AI app works in a named tab group; you can drag one of your tabs in to share it.',
          '**One tool.** Agents send command lines to a single `browser` tool and read only the parts of a page they ask for.',
          '**Several at once.** Several AI apps and up to 8 browsers or profiles can connect.',
          '**Stop button.** Stop in the popup pauses every agent in that browser.',
          '**Saving files.** Agents can save a page as PDF or download a file of up to 25 MB.',
          '**Limits.** Browser pages are off limits, and incognito tabs too unless you allow the extension there.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Safety',
        content: [
          '**The maker says page content and addresses go only to the server on your computer, not to the company.** The AI app does see what it reads and may send it to its own provider, so with a cloud model, page content leaves your machine.',
          'The [privacy policy](https://browsermcp.io/privacy), dated 25 December 2026, says the extension reports usage events (such as installs, connections and problem types, without page addresses or content) to the maker’s analytics service, Amplitude and PostHog, which also see your IP address. "Share usage data" in the popup settings turns this off. It also describes error reports and uninstall counting.',
          'Pairing means the extension obeys only a server you allowed. The maker states that this cannot protect you from malware running under your own user account.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements from its policy and documentation. PromptQuorum has not inspected the extension’s network traffic or audited the code.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Browser MCP Alternatives',
        columns: [
          'Tool',
          'How it runs',
          'Price / licence',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[TabPilot](/power-local-llm/tabpilot-review)',
            'How it runs': 'Extension and CLI',
            'Price / licence': 'Free / MIT',
            'Key difference': 'Per-site approvals and a local audit log',
          },
          {
            Tool: '[Nanobrowser](/power-local-llm/nanobrowser-review)',
            'How it runs': 'Extension with own agent',
            'Price / licence': 'Free / Apache-2.0',
            'Key difference': 'Connects to Ollama or LM Studio itself',
          },
          {
            Tool: '[Browser Use](/power-local-llm/browser-use-review)',
            'How it runs': 'Python library and CLI',
            'Price / licence': 'MIT library; paid cloud',
            'Key difference': 'For building your own automation',
          },
        ],
        note: 'Details come from each tool’s review; we have not tested them against each other.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use Browser MCP with a local model?',
            a: 'Browser MCP has no model setting of its own. You would need an MCP-capable AI app that itself runs on a local model; check that app’s documentation, as we have not tested such a setup.',
          },
          {
            q: 'I used Browser MCP 1.x. What changed?',
            a: 'You no longer connect tab by tab: agents open their own tabs after one approval. The old browser_* tools were replaced by a single `browser` tool.',
          },
          {
            q: 'Can I build the extension myself?',
            a: 'Yes. The [README](https://github.com/BrowserMCP/mcp) describes a build with Node.js 24 and pnpm, loaded unpacked. A self-built copy does not update itself.',
          },
          {
            q: 'Where do I report a security problem?',
            a: 'Privately, through GitHub’s vulnerability reporting or the email address in [SECURITY.md](https://github.com/BrowserMCP/mcp/blob/main/SECURITY.md).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Browser MCP suits people who already work in an MCP-capable AI app and want it to act on sites they are signed in to, with a visible tab group and a Stop button. The trade-off is reach: an agent can act as you on those sites and touch files your account can touch. Use a separate browser profile, avoid untrusted pages while agents work, and pick another tool if you need per-site approval.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Browser MCP website](https://browsermcp.io), [documentation](https://browsermcp.io/docs) and [changelog](https://browsermcp.io/changelog), read 25 December 2026.',
          '[Privacy policy](https://browsermcp.io/privacy) and [terms of service](https://browsermcp.io/terms) of Road to Ramen LLC.',
          '[GitHub repository](https://github.com/BrowserMCP/mcp): README, server README, security policy, issues and commits.',
          '[Chrome Web Store listing](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc) and the npm registry entry.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[TabPilot Review](/power-local-llm/tabpilot-review): browser control for coding agents.',
          '[Browser Use Review](/power-local-llm/browser-use-review): a library for browser agents.',
          '[Nanobrowser Review](/power-local-llm/nanobrowser-review): an agent extension with local model support.',
          '[Local LLM Software Directory](/directory): the catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Browser MCP: Its Docs Say Agents Can Overwrite Files',
      description: 'Browser MCP lets AI apps drive your signed-in Chrome. Its docs say agents can overwrite any file you can write. What to check before you install it.',
      url: 'https://www.promptquorum.com/power-local-llm/browser-mcp-review',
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
        audienceType: 'Users of MCP-capable AI apps who want an agent to use their browser',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Browser MCP',
          url: 'https://browsermcp.io',
          softwareVersion: '2.5.0',
          operatingSystem: 'macOS, Windows, Linux',
          applicationCategory: 'BrowserApplication',
          license: 'https://www.apache.org/licenses/LICENSE-2.0',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/browser-mcp-review',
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
          name: 'Browser MCP Review',
          item: 'https://www.promptquorum.com/power-local-llm/browser-mcp-review',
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
    heroImage: '/images/browser-mcp-review-hero-de.webp',
    title: 'Browser MCP: Laut Doku sind Dateien überschreibbar',
    seoTitle: 'Browser MCP: Laut Doku sind Dateien überschreibbar',
    intro: 'Browser MCP besteht aus einer quelloffenen Chrome-Erweiterung und einem MCP-Server, über die KI-Apps wie Claude Code, Cursor oder VS Code Ihren eigenen, angemeldeten Browser nutzen. Anbieter ist die [Road to Ramen LLC](https://browsermcp.io/terms). Grundlage dieses Überblicks sind die offizielle Website und Dokumentation, das Quellcode-Repository, die npm-Registry und der Eintrag im Chrome Web Store, gelesen am 25. Dezember 2026; PromptQuorum hat Browser MCP weder installiert noch getestet.',
    metaDescription: 'Browser MCP lässt KI-Apps Ihr angemeldetes Chrome steuern. Laut Doku können Agenten jede Datei überschreiben, die Sie ändern dürfen. Bitte prüfen.',
    twitterDescription: 'Browser MCP: Der Server läuft auf Ihrem Rechner, doch die Dateibefehle reichen über den Projektordner hinaus. Das sollten Sie vorher prüfen.',
    audience: 'Nutzer MCP-fähiger KI-Apps, die wissen wollen, worauf Browser MCP auf ihrem Rechner zugreifen kann und welche Daten ihn verlassen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Browser MCP Überblick',
    targetKeywords: [
      'browser mcp erfahrungen',
      'browser mcp',
      'browsermcp',
      'browser mcp erweiterung',
      'ist browser mcp sicher',
      'browser mcp chrome',
      'browser mcp claude code',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Browser MCP gibt einer KI-App die Steuerung von Tabs in Ihrem eigenen Chrome, mit den Seiten, auf denen Sie bereits angemeldet sind.** **Laut Dokumentation können Agenten außerdem jede Datei hochladen, die Sie lesen können, und jede überschreiben, die Sie ändern können. Nutzen Sie das Werkzeug deshalb nur auf vertrauenswürdigen Seiten.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Browser MCP lokal?',
        answer: 'Server und Erweiterung ja: Der Hintergrundprozess lauscht laut Anbieter nur auf 127.0.0.1. Ein Modell ist nicht enthalten, deshalb hängt der Weg der Seiteninhalte von der verbundenen KI-App ab.',
        bullets: [
          'Funktioniert mit Chrome und anderen Chromium-Browsern wie Edge und Brave, nicht mit Firefox.',
          'Der MCP-Server benötigt Node.js 20 oder neuer.',
          'Version 2.0 wurde neu geschrieben: Erweiterung und Server aus 1.x müssen beide aktualisiert werden.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Browser MCP?',
        anchor: 'what-is-browser-mcp',
      },
      {
        label: 'Bezug',
        anchor: 'get-it',
      },
      {
        label: 'Einrichtung',
        anchor: 'setup',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Sicherheit',
        anchor: 'privacy',
      },
      {
        label: 'Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
            text: 'Browser MCP ist eine kostenlose Brücke unter Apache-2.0 zwischen MCP-fähigen KI-Apps und Ihrem eigenen Chrome-Browser.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine Erweiterung, tragen den Server in Ihre KI-App ein, klicken einmal auf „Allow“, und der Agent kann in eigenen Tabs Seiten öffnen, klicken und Formulare ausfüllen.',
          },
        ],
        items: [
          'Pflege: Erweiterung 2.2.3 und MCP-Server 2.5.0 sind vom 12. November 2026; der letzte Commit, den wir gesehen haben, stammt vom 24. Dezember 2026.',
          'Preis: Die Erweiterung ist kostenlos und braucht kein Konto.',
          'Lizenz: Apache-2.0. Laut Dokumentation sind der Server und die Browsersteuerung der Erweiterung quelloffen.',
          'Nutzungsdaten: Die Erweiterung sendet ab Werk einige; eine Einstellung im Popup schaltet das ab.',
          'Store-Angaben: Der Chrome Web Store zeigte 100.000 Nutzer und eine Durchschnittsnote von 4,4 bei 811 Bewertungen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Stand der Website, Dokumentation, des Repositorys und des Store-Eintrags des Anbieters am 25. Dezember 2026. PromptQuorum hat Browser MCP nicht installiert oder getestet; Zuverlässigkeit und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Browser MCP',
        content: '**Prüfen Sie zuerst den Dateizugriff: Er ist wichtiger als das Wort „lokal“.**',
        items: [
          'Was die Startseite nicht in den Vordergrund stellt: Die Befehle upload, screenshot, pdf und download arbeiten mit [Dateien überall, wo Ihr Benutzerkonto hinkommt](https://browsermcp.io/docs/how-it-works), nicht nur im Projektordner.',
          'Bekannte Probleme, wie Nutzer sie in offenen Issues melden: ein [großer Upload, der die Sitzung blockierte](https://github.com/BrowserMCP/mcp/issues/229), und ein [Tab, den der Agent nach einem Verbindungsneuaufbau nicht mehr schließen konnte](https://github.com/BrowserMCP/mcp/issues/233).',
          'Berechtigungen: Die Erweiterung nutzt den Debugger von Chrome und verlangt Zugriff auf alle Websites; laut Anbieter hängt sie sich nur an Tabs, die ein Agent verwendet.',
          'Alternativen: [TabPilot](/de/power-local-llm/tabpilot-review), wenn Sie Freigaben pro Website und ein Protokoll wollen; [Nanobrowser](/de/power-local-llm/nanobrowser-review), wenn der Agent mit lokalem Modell direkt im Browser sitzen soll.',
          'Was diese Seite ergänzt: Datei-, Daten- und Pflegefragen an einer Stelle, mit Vergleich.',
        ],
      },
      overview: {
        id: 'what-is-browser-mcp',
        title: 'Was ist Browser MCP?',
        content: [
          '**Browser MCP hat zwei Teile: eine Browser-Erweiterung und einen MCP-Server, den Ihre KI-App mit npx startet.** MCP (Model Context Protocol) ist ein Standard, über den KI-Apps externe Werkzeuge aufrufen. Der Server reicht die Befehle an einen Hintergrundprozess auf Ihrem Rechner weiter, der die Tabs über die Erweiterung steuert.',
          'Laut Anbieter wurde das Projekt nach langer Pause von Grund auf neu geschrieben und [Version 2.0 am 26. Oktober 2026 veröffentlicht](https://github.com/BrowserMCP/mcp/issues/212). Anleitungen, in denen man bei jedem Tab auf „Connect“ klickt, beschreiben die alten 1.x-Versionen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug',
        content: [
          '**Die Erweiterung kommt aus dem Chrome Web Store, der Server von npm.**',
        ],
        columns: [
          'Variante',
          'Bezug',
        ],
        rows: [
          {
            Variante: 'Erweiterung',
            Bezug: '[Chrome Web Store](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc), Version 2.2.3, kostenlos',
          },
          {
            Variante: 'MCP-Server',
            Bezug: '[@browsermcp/mcp auf npm](https://www.npmjs.com/package/@browsermcp/mcp), 2.5.0',
          },
          {
            Variante: 'Website',
            Bezug: '[browsermcp.io](https://browsermcp.io)',
          },
          {
            Variante: 'Datenschutzerklärung',
            Bezug: '[browsermcp.io/privacy](https://browsermcp.io/privacy)',
          },
          {
            Variante: 'Quellcode',
            Bezug: '[GitHub](https://github.com/BrowserMCP/mcp), Apache-2.0',
          },
        ],
        note: 'Die Nutzungsbedingungen enthalten Abo-Klauseln; auf der Website haben wir keinen Bezahltarif und keinen Preis gesehen.',
      },
      setup: {
        id: 'setup',
        title: 'Einrichtung',
        content: [
          '**Zur Einrichtung gehören eine Erweiterung, ein Server-Eintrag und eine einmalige Kopplung.** Der [Quickstart](https://browsermcp.io/docs) zeigt die Schritte je KI-App.',
        ],
        numberedItems: [
          'Installieren Sie die Erweiterung in Chrome, Edge oder Brave und heften Sie sie an die Symbolleiste.',
          'Tragen Sie den Server in Ihre KI-App ein. In Claude Code: `claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest`.',
          'Starten Sie die KI-App neu und bitten Sie sie, eine Seite zu öffnen.',
          'Vergleichen Sie den sechsstelligen Code im Popup mit dem des Agenten und klicken Sie auf „Allow“.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Die Angaben stammen aus Dokumentation und Changelog; wir haben keine davon getestet.**',
        ],
        items: [
          '**Eigene Tabs.** Jede KI-App arbeitet in einer benannten Tabgruppe; Sie können einen Ihrer Tabs hineinziehen und so freigeben.',
          '**Ein Werkzeug.** Agenten senden Befehlszeilen an ein einziges Werkzeug `browser` und lesen nur die angefragten Teile einer Seite.',
          '**Mehrere gleichzeitig.** Mehrere KI-Apps und bis zu 8 Browser oder Profile können verbunden sein.',
          '**Stopp-Knopf.** „Stop“ im Popup pausiert alle Agenten in diesem Browser.',
          '**Dateien speichern.** Agenten können eine Seite als PDF sichern oder eine Datei bis 25 MB herunterladen.',
          '**Grenzen.** Interne Browserseiten sind gesperrt, Inkognito-Tabs ebenfalls, solange Sie die Erweiterung dort nicht zulassen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Sicherheit',
        content: [
          '**Laut Anbieter gehen Seiteninhalte und Adressen nur an den Server auf Ihrem Rechner, nicht an das Unternehmen.** Die KI-App sieht jedoch, was sie liest, und kann es an ihren Anbieter senden. Mit einem Cloud-Modell verlassen Seiteninhalte also Ihren Rechner.',
          'Nach der [Datenschutzerklärung](https://browsermcp.io/privacy) vom 25. Dezember 2026 meldet die Erweiterung Nutzungsereignisse (etwa Installation, Verbindungen und Fehlerarten, ohne Seitenadressen oder Inhalte) an den Analysedienst des Anbieters, Amplitude und PostHog, die dabei auch Ihre IP-Adresse sehen. „Share usage data“ in den Popup-Einstellungen schaltet das ab. Die Erklärung beschreibt außerdem Fehlerberichte und die Zählung von Deinstallationen.',
          'Durch die Kopplung gehorcht die Erweiterung nur einem Server, den Sie zugelassen haben. Vor Schadsoftware unter Ihrem eigenen Benutzerkonto schützt das laut Anbieter nicht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Anbieters aus Richtlinie und Dokumentation. PromptQuorum hat weder den Netzwerkverkehr der Erweiterung geprüft noch den Code auditiert.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen zu Browser MCP',
        columns: [
          'Werkzeug',
          'Betrieb',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            Werkzeug: '[TabPilot](/de/power-local-llm/tabpilot-review)',
            Betrieb: 'Erweiterung und CLI',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Freigaben pro Website und lokales Protokoll',
          },
          {
            Werkzeug: '[Nanobrowser](/de/power-local-llm/nanobrowser-review)',
            Betrieb: 'Erweiterung mit eigenem Agent',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            Hauptunterschied: 'Verbindet sich selbst mit Ollama oder LM Studio',
          },
          {
            Werkzeug: '[Browser Use](/de/power-local-llm/browser-use-review)',
            Betrieb: 'Python-Bibliothek und CLI',
            'Preis / Lizenz': 'MIT-Bibliothek; Cloud kostenpflichtig',
            Hauptunterschied: 'Für eigene Automatisierungen',
          },
        ],
        note: 'Angaben aus den jeweiligen Überblicken; wir haben die Werkzeuge nicht gegeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ich Browser MCP mit einem lokalen Modell nutzen?',
            a: 'Browser MCP hat keine eigene Modelleinstellung. Nötig wäre eine MCP-fähige KI-App, die selbst mit einem lokalen Modell arbeitet; prüfen Sie deren Dokumentation, wir haben eine solche Kombination nicht getestet.',
          },
          {
            q: 'Ich habe Browser MCP 1.x genutzt. Was ist neu?',
            a: 'Sie verbinden nicht mehr Tab für Tab: Nach einer einmaligen Freigabe öffnen Agenten eigene Tabs. Die alten browser_*-Werkzeuge wurden durch ein einziges Werkzeug `browser` ersetzt.',
          },
          {
            q: 'Kann ich die Erweiterung selbst bauen?',
            a: 'Ja. Die [README](https://github.com/BrowserMCP/mcp) beschreibt den Build mit Node.js 24 und pnpm, geladen als entpackte Erweiterung. Eine selbst gebaute Kopie aktualisiert sich nicht von allein.',
          },
          {
            q: 'Wo melde ich eine Sicherheitslücke?',
            a: 'Vertraulich über die Schwachstellenmeldung von GitHub oder die E-Mail-Adresse in [SECURITY.md](https://github.com/BrowserMCP/mcp/blob/main/SECURITY.md).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Browser MCP passt zu Menschen, die bereits mit einer MCP-fähigen KI-App arbeiten und sie auf Seiten handeln lassen wollen, auf denen sie angemeldet sind, mit sichtbarer Tabgruppe und Stopp-Knopf. Der Preis dafür ist die Reichweite: Ein Agent kann dort in Ihrem Namen handeln und Dateien anfassen, auf die Ihr Konto zugreifen darf. Nutzen Sie ein separates Browserprofil, meiden Sie fremde Seiten, solange Agenten arbeiten, und wählen Sie ein anderes Werkzeug, wenn Sie Freigaben pro Website brauchen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Browser MCP](https://browsermcp.io), [Dokumentation](https://browsermcp.io/docs) und [Changelog](https://browsermcp.io/changelog), gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://browsermcp.io/privacy) und [Nutzungsbedingungen](https://browsermcp.io/terms) der Road to Ramen LLC.',
          '[GitHub-Repository](https://github.com/BrowserMCP/mcp): README, Server-README, Sicherheitsrichtlinie, Issues und Commits.',
          '[Eintrag im Chrome Web Store](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc) und der Eintrag in der npm-Registry.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[TabPilot im Überblick](/de/power-local-llm/tabpilot-review): Browsersteuerung für Coding-Agenten.',
          '[Browser Use im Überblick](/de/power-local-llm/browser-use-review): eine Bibliothek für Browser-Agenten.',
          '[Nanobrowser im Überblick](/de/power-local-llm/nanobrowser-review): Agenten-Erweiterung mit lokalen Modellen.',
          '[Verzeichnis lokaler LLM-Software](/de/directory): der Katalog für lokale KI-Werkzeuge.',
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
    heroImage: '/images/browser-mcp-review-hero-es.webp',
    title: 'Browser MCP: según su guía, puede sobrescribir archivos',
    seoTitle: 'Browser MCP: según su guía, puede sobrescribir archivos',
    intro: 'Browser MCP es una extensión de Chrome de código abierto y un servidor MCP que permiten que apps de IA como Claude Code, Cursor o VS Code usen tu propio navegador con las sesiones iniciadas. Su responsable es [Road to Ramen LLC](https://browsermcp.io/terms). Este análisis se basa en la web y la documentación oficiales, el repositorio de código, el registro npm y la ficha de Chrome Web Store, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Browser MCP.',
    metaDescription: 'Browser MCP permite que apps de IA manejen tu Chrome. Según su documentación, los agentes pueden sobrescribir archivos. Qué revisar antes de instalarlo.',
    twitterDescription: 'Browser MCP: el servidor se ejecuta en tu equipo, pero sus comandos de archivos van más allá de la carpeta del proyecto. Revísalo antes.',
    audience: 'Usuarios de apps de IA compatibles con MCP que quieren saber a qué puede acceder Browser MCP en su equipo y qué datos salen de él.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Browser MCP opiniones',
    targetKeywords: [
      'browser mcp opiniones',
      'browser mcp',
      'browsermcp',
      'extensión browser mcp',
      'es seguro browser mcp',
      'browser mcp chrome',
      'browser mcp claude code',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Browser MCP da a una app de IA el control de pestañas de tu propio Chrome, con los sitios en los que ya has iniciado sesión.** **Su documentación indica además que los agentes pueden subir cualquier archivo que puedas leer y sobrescribir cualquiera que puedas modificar, así que úsalo solo en páginas de confianza.**',
    quickAnswerTop: {
      es: {
        question: '¿Browser MCP funciona en local?',
        answer: 'El servidor y la extensión sí: según el fabricante, el proceso en segundo plano solo escucha en 127.0.0.1. No incluye modelo, así que el destino del contenido depende de la app de IA que conectes.',
        bullets: [
          'Funciona con Chrome y otros navegadores Chromium como Edge y Brave, no con Firefox.',
          'El servidor MCP necesita Node.js 20 o posterior.',
          'La versión 2.0 se reescribió: hay que actualizar tanto la extensión como el servidor de la 1.x.',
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
        label: '¿Qué es Browser MCP?',
        anchor: 'what-is-browser-mcp',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Configuración',
        anchor: 'setup',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y seguridad',
        anchor: 'privacy',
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
            text: 'Browser MCP es un puente gratuito, con licencia Apache-2.0, entre apps de IA compatibles con MCP y tu propio navegador Chrome.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas una extensión, añades el servidor a tu app de IA, pulsas «Allow» una vez y el agente puede abrir páginas, hacer clic y rellenar formularios en sus propias pestañas.',
          },
        ],
        items: [
          'Mantenimiento: la extensión 2.2.3 y el servidor MCP 2.5.0 son del 12 de noviembre de 2026; el último commit que vimos es del 24 de diciembre de 2026.',
          'Precio: la extensión es gratuita y no requiere cuenta.',
          'Licencia: Apache-2.0. Según la documentación, son de código abierto el servidor y el control del navegador de la extensión.',
          'Datos de uso: la extensión envía algunos de forma predeterminada; un ajuste de la ventana emergente lo desactiva.',
          'Cifras de la tienda: Chrome Web Store mostraba 100.000 usuarios y una nota de 4,4 con 811 valoraciones.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, la documentación, el repositorio y la ficha de tienda del fabricante leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Browser MCP, por lo que no valora fiabilidad ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Browser MCP',
        content: '**Revisa primero el acceso a archivos: importa más que la palabra «local».**',
        items: [
          'Lo que la portada no destaca: los comandos upload, screenshot, pdf y download trabajan con [archivos en cualquier lugar al que llegue tu cuenta de usuario](https://browsermcp.io/docs/how-it-works), no solo en la carpeta del proyecto.',
          'Problemas conocidos, según informan usuarios en incidencias abiertas: una [subida de archivo grande que bloqueó la sesión](https://github.com/BrowserMCP/mcp/issues/229) y una [pestaña que el agente ya no pudo cerrar tras reconectar](https://github.com/BrowserMCP/mcp/issues/233).',
          'Permisos: la extensión usa el depurador de Chrome y pide acceso a todos los sitios; el fabricante dice que solo se acopla a las pestañas que usa un agente.',
          'Alternativas: [TabPilot](/es/power-local-llm/tabpilot-review) si quieres aprobaciones por sitio y un registro; [Nanobrowser](/es/power-local-llm/nanobrowser-review) si prefieres el agente dentro del navegador con un modelo local.',
          'Lo que aporta esta página: los puntos sobre archivos, datos y mantenimiento en un solo lugar, con comparación.',
        ],
      },
      overview: {
        id: 'what-is-browser-mcp',
        title: '¿Qué es Browser MCP?',
        content: [
          '**Browser MCP tiene dos partes: una extensión de navegador y un servidor MCP que tu app de IA arranca con npx.** MCP (Model Context Protocol) es un estándar para que las apps de IA llamen a herramientas externas. El servidor reenvía las órdenes a un proceso en segundo plano de tu equipo, que maneja las pestañas mediante la extensión.',
          'El fabricante afirma que reescribió el proyecto desde cero y [publicó la 2.0 el 26 de octubre de 2026](https://github.com/BrowserMCP/mcp/issues/212), tras un largo periodo sin actividad. Las guías que piden pulsar «Connect» en cada pestaña describen las antiguas versiones 1.x.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La extensión está en Chrome Web Store y el servidor en npm.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Extensión',
            'Cómo conseguirlo': '[Chrome Web Store](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc), versión 2.2.3, gratis',
          },
          {
            'Opción': 'Servidor MCP',
            'Cómo conseguirlo': '[@browsermcp/mcp en npm](https://www.npmjs.com/package/@browsermcp/mcp), 2.5.0',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[browsermcp.io](https://browsermcp.io)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[browsermcp.io/privacy](https://browsermcp.io/privacy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/BrowserMCP/mcp), Apache-2.0',
          },
        ],
        note: 'Las condiciones de servicio incluyen cláusulas de suscripción; no vimos ningún plan de pago ni precio en la web.',
      },
      setup: {
        id: 'setup',
        title: 'Configuración',
        content: [
          '**La configuración consiste en una extensión, una entrada de servidor y un emparejamiento único.** La [guía de inicio](https://browsermcp.io/docs) detalla los pasos para cada app de IA.',
        ],
        numberedItems: [
          'Instala la extensión en Chrome, Edge o Brave y fíjala en la barra de herramientas.',
          'Añade el servidor a tu app de IA. En Claude Code: `claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest`.',
          'Reinicia la app de IA y pídele que abra una página.',
          'Compara el código de seis dígitos de la ventana emergente con el que muestra el agente y pulsa «Allow».',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Estos puntos proceden de la documentación y el registro de cambios; no hemos probado ninguno.**',
        ],
        items: [
          '**Pestañas propias.** Cada app de IA trabaja en un grupo de pestañas con nombre; puedes arrastrar una pestaña tuya para compartirla.',
          '**Una sola herramienta.** Los agentes envían líneas de comandos a la herramienta `browser` y leen solo las partes de la página que piden.',
          '**Varios a la vez.** Pueden conectarse varias apps de IA y hasta 8 navegadores o perfiles.',
          '**Botón de parada.** «Stop» en la ventana emergente pausa todos los agentes de ese navegador.',
          '**Guardar archivos.** Los agentes pueden guardar una página como PDF o descargar un archivo de hasta 25 MB.',
          '**Límites.** Las páginas internas del navegador están vetadas, y también las pestañas de incógnito salvo que autorices ahí la extensión.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y seguridad',
        content: [
          '**El fabricante afirma que el contenido y las direcciones de las páginas van solo al servidor de tu equipo, no a la empresa.** La app de IA sí ve lo que lee y puede enviarlo a su proveedor, así que con un modelo en la nube el contenido sale de tu equipo.',
          'Según la [política de privacidad](https://browsermcp.io/privacy) del 25 de diciembre de 2026, la extensión comunica eventos de uso (instalación, conexiones o tipos de problema, sin direcciones ni contenido de páginas) al servicio de analítica del fabricante, a Amplitude y a PostHog, que además ven tu dirección IP. La opción «Share usage data» de la ventana emergente lo desactiva. La política describe también informes de errores y el recuento de desinstalaciones.',
          'El emparejamiento hace que la extensión obedezca solo a un servidor que hayas autorizado. El fabricante señala que no protege frente a malware que se ejecute con tu propia cuenta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante en su política y documentación. PromptQuorum no ha inspeccionado el tráfico de la extensión ni auditado el código.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas a Browser MCP',
        columns: [
          'Herramienta',
          'Cómo se ejecuta',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            Herramienta: '[TabPilot](/es/power-local-llm/tabpilot-review)',
            'Cómo se ejecuta': 'Extensión y CLI',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Aprobaciones por sitio y registro local',
          },
          {
            Herramienta: '[Nanobrowser](/es/power-local-llm/nanobrowser-review)',
            'Cómo se ejecuta': 'Extensión con agente propio',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Se conecta él mismo a Ollama o LM Studio',
          },
          {
            Herramienta: '[Browser Use](/es/power-local-llm/browser-use-review)',
            'Cómo se ejecuta': 'Biblioteca Python y CLI',
            'Precio / licencia': 'Biblioteca MIT; nube de pago',
            'Diferencia clave': 'Para crear tu propia automatización',
          },
        ],
        note: 'Los datos proceden del análisis de cada herramienta; no las hemos probado entre sí.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar Browser MCP con un modelo local?',
            a: 'Browser MCP no tiene ajuste de modelo propio. Necesitarías una app de IA compatible con MCP que funcione con un modelo local; consulta su documentación, ya que no hemos probado esa combinación.',
          },
          {
            q: 'Usaba Browser MCP 1.x. ¿Qué ha cambiado?',
            a: 'Ya no conectas pestaña por pestaña: tras una única aprobación, los agentes abren sus propias pestañas. Las antiguas herramientas browser_* se sustituyeron por una sola herramienta `browser`.',
          },
          {
            q: '¿Puedo compilar la extensión yo mismo?',
            a: 'Sí. El [README](https://github.com/BrowserMCP/mcp) describe la compilación con Node.js 24 y pnpm, cargada como extensión descomprimida. Una copia propia no se actualiza sola.',
          },
          {
            q: '¿Dónde informo de un fallo de seguridad?',
            a: 'En privado, mediante el aviso de vulnerabilidades de GitHub o el correo indicado en [SECURITY.md](https://github.com/BrowserMCP/mcp/blob/main/SECURITY.md).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Browser MCP encaja con quien ya trabaja en una app de IA compatible con MCP y quiere que actúe en sitios donde tiene la sesión iniciada, con un grupo de pestañas visible y botón de parada. La contrapartida es el alcance: un agente puede actuar en tu nombre en esos sitios y tocar los archivos que tu cuenta puede tocar. Usa un perfil de navegador aparte, evita páginas no fiables mientras trabajan los agentes y elige otra herramienta si necesitas aprobación por sitio.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Browser MCP](https://browsermcp.io), [documentación](https://browsermcp.io/docs) y [registro de cambios](https://browsermcp.io/changelog), leídos el 25 de diciembre de 2026.',
          '[Política de privacidad](https://browsermcp.io/privacy) y [condiciones de servicio](https://browsermcp.io/terms) de Road to Ramen LLC.',
          '[Repositorio en GitHub](https://github.com/BrowserMCP/mcp): README, README del servidor, política de seguridad, incidencias y commits.',
          '[Ficha en Chrome Web Store](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc) y entrada del registro npm.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de TabPilot](/es/power-local-llm/tabpilot-review): control del navegador para agentes de código.',
          '[Análisis de Browser Use](/es/power-local-llm/browser-use-review): una biblioteca para agentes de navegador.',
          '[Análisis de Nanobrowser](/es/power-local-llm/nanobrowser-review): extensión de agente con modelos locales.',
          '[Directorio de software LLM local](/es/directory): el catálogo de herramientas de IA local.',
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
    heroImage: '/images/browser-mcp-review-hero-fr.webp',
    title: 'Browser MCP : sa doc signale des fichiers écrasables',
    seoTitle: 'Browser MCP : sa doc signale des fichiers écrasables',
    intro: 'Browser MCP réunit une extension Chrome open source et un serveur MCP qui permettent à des applications d’IA comme Claude Code, Cursor ou VS Code d’utiliser votre propre navigateur, avec vos sessions ouvertes. Il est édité par [Road to Ramen LLC](https://browsermcp.io/terms). Cet avis s’appuie sur le site et la documentation officiels, le dépôt de code, le registre npm et la fiche du Chrome Web Store, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Browser MCP.',
    metaDescription: 'Browser MCP laisse des applis d’IA piloter votre Chrome. Selon sa doc, les agents peuvent écraser vos fichiers. Les points à vérifier avant installation.',
    twitterDescription: 'Browser MCP : le serveur tourne sur votre ordinateur, mais ses commandes de fichiers dépassent le dossier du projet. À vérifier avant.',
    audience: 'Utilisateurs d’applications d’IA compatibles MCP qui veulent savoir à quoi Browser MCP accède sur leur ordinateur et ce qui en sort.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avis Browser MCP',
    targetKeywords: [
      'browser mcp avis',
      'browser mcp',
      'browsermcp',
      'extension browser mcp',
      'browser mcp est-il sûr',
      'browser mcp chrome',
      'browser mcp claude code',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Browser MCP confie à une application d’IA des onglets de votre propre Chrome, avec les sites auxquels vous êtes déjà connecté.** **Sa documentation précise aussi que les agents peuvent envoyer tout fichier que vous pouvez lire et écraser tout fichier que vous pouvez modifier : ne l’utilisez que sur des pages de confiance.**',
    quickAnswerTop: {
      fr: {
        question: 'Browser MCP fonctionne-t-il en local ?',
        answer: 'Le serveur et l’extension, oui : d’après l’éditeur, le processus d’arrière-plan n’écoute que sur 127.0.0.1. Aucun modèle n’est fourni, le trajet du contenu dépend donc de l’application d’IA connectée.',
        bullets: [
          'Fonctionne avec Chrome et d’autres navigateurs Chromium comme Edge et Brave, pas avec Firefox.',
          'Le serveur MCP exige Node.js 20 ou plus récent.',
          'La version 2.0 est une réécriture : extension et serveur 1.x doivent être mis à jour tous les deux.',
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
        label: 'Qu’est-ce que Browser MCP ?',
        anchor: 'what-is-browser-mcp',
      },
      {
        label: 'L’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Installation',
        anchor: 'setup',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et sécurité',
        anchor: 'privacy',
      },
      {
        label: 'Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
            text: 'Browser MCP est une passerelle gratuite, sous licence Apache-2.0, entre les applications d’IA compatibles MCP et votre propre navigateur Chrome.',
          },
          {
            type: 'plain-terms',
            text: 'Vous ajoutez une extension et le serveur à votre application d’IA, cliquez une fois sur « Allow », et l’agent peut ouvrir des pages, cliquer et remplir des formulaires dans ses propres onglets.',
          },
        ],
        items: [
          'Maintenance : l’extension 2.2.3 et le serveur MCP 2.5.0 datent du 12 novembre 2026 ; le dernier commit constaté est du 24 décembre 2026.',
          'Prix : l’extension est gratuite et ne demande aucun compte.',
          'Licence : Apache-2.0. La documentation indique que le serveur et le pilotage du navigateur par l’extension sont open source.',
          'Données d’usage : l’extension en envoie par défaut ; un réglage du menu permet de l’arrêter.',
          'Chiffres de la boutique : le Chrome Web Store affichait 100 000 utilisateurs et une note de 4,4 sur 811 avis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, la documentation, le dépôt et la fiche boutique de l’éditeur, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Browser MCP ; fiabilité et rapidité ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Browser MCP',
        content: '**Vérifiez d’abord l’accès aux fichiers : il compte plus que le mot « local ».**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : les commandes upload, screenshot, pdf et download travaillent avec des [fichiers partout où votre compte utilisateur a accès](https://browsermcp.io/docs/how-it-works), pas seulement dans le dossier du projet.',
          'Problèmes connus, signalés par des utilisateurs dans des tickets ouverts : un [envoi de gros fichier qui a bloqué la session](https://github.com/BrowserMCP/mcp/issues/229) et un [onglet que l’agent ne pouvait plus fermer après reconnexion](https://github.com/BrowserMCP/mcp/issues/233).',
          'Autorisations : l’extension utilise le débogueur de Chrome et demande l’accès à tous les sites ; l’éditeur indique qu’elle ne s’attache qu’aux onglets utilisés par un agent.',
          'Alternatives : [TabPilot](/fr/power-local-llm/tabpilot-review) pour des autorisations par site et un journal ; [Nanobrowser](/fr/power-local-llm/nanobrowser-review) pour un agent intégré au navigateur avec un modèle local.',
          'L’apport de cette page : fichiers, données et maintenance réunis, avec une comparaison.',
        ],
      },
      overview: {
        id: 'what-is-browser-mcp',
        title: 'Qu’est-ce que Browser MCP ?',
        content: [
          '**Browser MCP se compose d’une extension de navigateur et d’un serveur MCP que votre application d’IA lance avec npx.** MCP (Model Context Protocol) est un standard permettant aux applications d’IA d’appeler des outils externes. Le serveur transmet les commandes à un processus en arrière-plan sur votre ordinateur, qui pilote les onglets via l’extension.',
          'L’éditeur dit avoir réécrit le projet de zéro et [publié la 2.0 le 26 octobre 2026](https://github.com/BrowserMCP/mcp/issues/212), après une longue période sans activité. Les guides qui demandent de cliquer sur « Connect » sur chaque onglet décrivent les anciennes versions 1.x.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'L’obtenir',
        content: [
          '**L’extension vient du Chrome Web Store, le serveur de npm.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Extension',
            'Comment l’obtenir': '[Chrome Web Store](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc), version 2.2.3, gratuite',
          },
          {
            Option: 'Serveur MCP',
            'Comment l’obtenir': '[@browsermcp/mcp sur npm](https://www.npmjs.com/package/@browsermcp/mcp), 2.5.0',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[browsermcp.io](https://browsermcp.io)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[browsermcp.io/privacy](https://browsermcp.io/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/BrowserMCP/mcp), Apache-2.0',
          },
        ],
        note: 'Les conditions d’utilisation contiennent des clauses d’abonnement ; nous n’avons vu ni offre payante ni prix sur le site.',
      },
      setup: {
        id: 'setup',
        title: 'Installation',
        content: [
          '**L’installation tient en une extension, une entrée de serveur et un appairage unique.** Le [guide de démarrage](https://browsermcp.io/docs) détaille les étapes par application.',
        ],
        numberedItems: [
          'Installez l’extension dans Chrome, Edge ou Brave et épinglez-la à la barre d’outils.',
          'Ajoutez le serveur à votre application d’IA. Dans Claude Code : `claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest`.',
          'Redémarrez l’application et demandez-lui d’ouvrir une page.',
          'Comparez le code à six chiffres du menu de l’extension avec celui de l’agent, puis cliquez sur « Allow ».',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Ces points viennent de la documentation et du journal des versions ; nous n’en avons testé aucun.**',
        ],
        items: [
          '**Onglets dédiés.** Chaque application d’IA travaille dans un groupe d’onglets nommé ; vous pouvez y glisser l’un des vôtres pour le partager.',
          '**Un seul outil.** Les agents envoient des lignes de commande à l’outil `browser` et ne lisent que les parties de page demandées.',
          '**Plusieurs à la fois.** Plusieurs applications d’IA et jusqu’à 8 navigateurs ou profils peuvent se connecter.',
          '**Bouton d’arrêt.** « Stop » dans le menu met en pause tous les agents de ce navigateur.',
          '**Enregistrement.** Les agents peuvent enregistrer une page en PDF ou télécharger un fichier jusqu’à 25 Mo.',
          '**Limites.** Les pages internes du navigateur sont interdites, tout comme les onglets privés sauf si vous y autorisez l’extension.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et sécurité',
        content: [
          '**Selon l’éditeur, le contenu et les adresses des pages ne vont qu’au serveur de votre ordinateur, pas à l’entreprise.** L’application d’IA voit toutefois ce qu’elle lit et peut l’envoyer à son fournisseur : avec un modèle cloud, le contenu quitte donc votre machine.',
          'La [politique de confidentialité](https://browsermcp.io/privacy) datée du 25 décembre 2026 indique que l’extension signale des événements d’usage (installation, connexions, types de problème, sans adresses ni contenu de page) au service d’analyse de l’éditeur, à Amplitude et à PostHog, qui voient aussi votre adresse IP. L’option « Share usage data » permet de le désactiver. La politique décrit aussi les rapports d’erreur et le comptage des désinstallations.',
          'Grâce à l’appairage, l’extension n’obéit qu’à un serveur que vous avez autorisé. L’éditeur précise que cela ne protège pas contre un logiciel malveillant exécuté sous votre compte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur dans sa politique et sa documentation. PromptQuorum n’a ni inspecté le trafic de l’extension ni audité le code.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives à Browser MCP',
        columns: [
          'Outil',
          'Fonctionnement',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[TabPilot](/fr/power-local-llm/tabpilot-review)',
            Fonctionnement: 'Extension et CLI',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Autorisations par site et journal local',
          },
          {
            Outil: '[Nanobrowser](/fr/power-local-llm/nanobrowser-review)',
            Fonctionnement: 'Extension avec son agent',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Se connecte lui-même à Ollama ou LM Studio',
          },
          {
            Outil: '[Browser Use](/fr/power-local-llm/browser-use-review)',
            Fonctionnement: 'Bibliothèque Python et CLI',
            'Prix / licence': 'Bibliothèque MIT ; cloud payant',
            'Différence principale': 'Pour créer sa propre automatisation',
          },
        ],
        note: 'Informations tirées de l’avis consacré à chaque outil ; nous ne les avons pas testés entre eux.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je utiliser Browser MCP avec un modèle local ?',
            a: 'Browser MCP n’a pas de réglage de modèle. Il faudrait une application d’IA compatible MCP fonctionnant elle-même avec un modèle local ; consultez sa documentation, nous n’avons pas testé cette combinaison.',
          },
          {
            q: 'J’utilisais Browser MCP 1.x. Qu’est-ce qui change ?',
            a: 'Fini la connexion onglet par onglet : après une seule autorisation, les agents ouvrent leurs propres onglets. Les anciens outils browser_* sont remplacés par un outil unique `browser`.',
          },
          {
            q: 'Puis-je compiler l’extension moi-même ?',
            a: 'Oui. Le [README](https://github.com/BrowserMCP/mcp) décrit une compilation avec Node.js 24 et pnpm, chargée en mode non empaqueté. Une copie compilée ne se met pas à jour seule.',
          },
          {
            q: 'Où signaler une faille de sécurité ?',
            a: 'En privé, via le signalement de vulnérabilités de GitHub ou l’adresse e-mail du fichier [SECURITY.md](https://github.com/BrowserMCP/mcp/blob/main/SECURITY.md).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Browser MCP convient à qui travaille déjà dans une application d’IA compatible MCP et veut la laisser agir sur des sites où il est connecté, avec un groupe d’onglets visible et un bouton d’arrêt. La contrepartie est la portée : un agent peut agir en votre nom sur ces sites et toucher aux fichiers accessibles à votre compte. Utilisez un profil de navigateur séparé, évitez les pages douteuses pendant que les agents travaillent et choisissez un autre outil s’il vous faut une autorisation par site.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Browser MCP](https://browsermcp.io), [documentation](https://browsermcp.io/docs) et [journal des versions](https://browsermcp.io/changelog), lus le 25 décembre 2026.',
          '[Politique de confidentialité](https://browsermcp.io/privacy) et [conditions d’utilisation](https://browsermcp.io/terms) de Road to Ramen LLC.',
          '[Dépôt GitHub](https://github.com/BrowserMCP/mcp) : README, README du serveur, politique de sécurité, tickets et commits.',
          '[Fiche du Chrome Web Store](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc) et entrée du registre npm.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis TabPilot](/fr/power-local-llm/tabpilot-review) : piloter le navigateur depuis un agent de code.',
          '[Avis Browser Use](/fr/power-local-llm/browser-use-review) : une bibliothèque pour agents de navigateur.',
          '[Avis Nanobrowser](/fr/power-local-llm/nanobrowser-review) : une extension agent compatible avec des modèles locaux.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue des outils d’IA locale.',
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
    heroImage: '/images/browser-mcp-review-hero-ja.webp',
    title: 'Browser MCP：公式文書が示すファイル上書き',
    seoTitle: 'Browser MCP：公式文書が示すファイル上書き',
    intro: 'Browser MCPは、Claude Code、Cursor、VS CodeなどのAIアプリがログイン済みのご自身のブラウザを使えるようにする、オープンソースのChrome拡張機能とMCPサーバーです。提供元は[Road to Ramen LLC](https://browsermcp.io/terms)です。本レビューは公式サイトとドキュメント、ソースコードのリポジトリ、npmレジストリ、Chromeウェブストアの掲載情報（2026年12月25日閲覧）に基づきます。PromptQuorumはBrowser MCPをインストールもテストもしていません。',
    metaDescription: 'Browser MCPはAIアプリがご自身のChromeを操作する仕組みです。公式文書では、エージェントは書き込み可能な任意のファイルを上書きできます。導入前の確認点を解説します。',
    twitterDescription: 'Browser MCP：サーバーは手元で動きますが、ファイル操作はプロジェクトフォルダの外にも及びます。導入前に確認してください。',
    audience: 'MCP対応のAIアプリを使い、Browser MCPがパソコン内のどこまで触れ、何が外部に出るのかを知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Browser MCP レビュー',
    targetKeywords: [
      'browser mcp レビュー',
      'browser mcp',
      'browsermcp',
      'browser mcp 拡張機能',
      'browser mcp 安全性',
      'browser mcp chrome',
      'browser mcp claude code',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Browser MCPは、ログイン済みのサイトを含むご自身のChromeのタブをAIアプリに操作させます。** **公式ドキュメントによると、エージェントは読み取れるファイルなら何でもアップロードでき、書き込めるファイルなら何でも上書きできます。信頼できるページでのみ使用してください。**',
    quickAnswerTop: {
      ja: {
        question: 'Browser MCPはローカルで動きますか？',
        answer: 'サーバーと拡張機能はローカルで動きます。提供元によると常駐プロセスは127.0.0.1のみで待ち受けます。モデルは含まれないため、ページ内容の行き先は接続するAIアプリ次第です。',
        bullets: [
          'ChromeやEdge、BraveなどのChromium系ブラウザで動作し、Firefoxは非対応です。',
          'MCPサーバーにはNode.js 20以降が必要です。',
          '2.0は作り直された版のため、1.xの拡張機能とサーバーは両方の更新が必要です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'かんたんな答え',
        anchor: 'quick-answer',
      },
      {
        label: '導入前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Browser MCPとは',
        anchor: 'what-is-browser-mcp',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'セットアップ',
        anchor: 'setup',
      },
      {
        label: '機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れと安全性',
        anchor: 'privacy',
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
            text: 'Browser MCPは、MCP対応のAIアプリとご自身のChromeをつなぐ、Apache-2.0の無料ツールです。',
          },
          {
            type: 'plain-terms',
            text: '拡張機能を入れてAIアプリにサーバーを登録し、一度「Allow」を押すと、エージェントが専用タブでページを開き、クリックやフォーム入力を行えるようになります。',
          },
        ],
        items: [
          '更新状況：拡張機能2.2.3とMCPサーバー2.5.0は2026年11月12日付で、確認した最新コミットは2026年12月24日です。',
          '料金：拡張機能は無料で、アカウントは不要です。',
          'ライセンス：Apache-2.0。ドキュメントでは、サーバーと拡張機能のブラウザ制御部分がオープンソースとされています。',
          '利用データ：初期設定で一部が送信され、ポップアップの設定で停止できます。',
          'ストアの数値：Chromeウェブストアの表示はユーザー10万人、評価4.4（811件）でした。',
        ],
        callouts: [
          {
            type: 'note',
            text: '提供元のサイト、ドキュメント、リポジトリ、ストア掲載情報を2026年12月25日に確認した内容です。PromptQuorumは未インストール・未テストのため、安定性や速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Browser MCPを入れる前に',
        content: '**まずファイルへのアクセス範囲を確認してください。「ローカル」という言葉より重要です。**',
        items: [
          'トップページで前面に出ていない点：upload、screenshot、pdf、downloadの各コマンドは、プロジェクトフォルダに限らず[ユーザーアカウントが届く場所のファイル](https://browsermcp.io/docs/how-it-works)を扱います。',
          '既知の問題（未解決のissueでの利用者報告）：[大きなファイルのアップロードでセッションが止まる](https://github.com/BrowserMCP/mcp/issues/229)、[再接続後にエージェントがタブを閉じられなくなる](https://github.com/BrowserMCP/mcp/issues/233)。',
          '権限：拡張機能はChromeのデバッガを使い、全サイトへのアクセスを求めます。提供元は、エージェントが使用中のタブにのみ接続すると説明しています。',
          '代替：サイトごとの許可と記録が欲しい場合は[TabPilot](/ja/power-local-llm/tabpilot-review)、ローカルモデルでブラウザ内エージェントを使うなら[Nanobrowser](/ja/power-local-llm/nanobrowser-review)。',
          'このページの役割：ファイル、データ、更新状況を比較とともに一か所にまとめています。',
        ],
      },
      overview: {
        id: 'what-is-browser-mcp',
        title: 'Browser MCPとは',
        content: [
          '**Browser MCPはブラウザ拡張機能と、AIアプリがnpxで起動するMCPサーバーの2つで構成されます。** MCP（Model Context Protocol）は、AIアプリが外部ツールを呼び出すための標準です。サーバーが命令を手元の常駐プロセスに渡し、常駐プロセスが拡張機能を通じてタブを操作します。',
          '提供元によると、長い休止期間のあとプロジェクトを一から書き直し、[2026年10月26日に2.0を公開しました](https://github.com/BrowserMCP/mcp/issues/212)。タブごとに「Connect」を押す手順の解説は旧1.xのものです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**拡張機能はChromeウェブストア、サーバーはnpmから入手します。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '拡張機能',
            '入手先': '[Chromeウェブストア](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc)、2.2.3、無料',
          },
          {
            '項目': 'MCPサーバー',
            '入手先': '[npmの@browsermcp/mcp](https://www.npmjs.com/package/@browsermcp/mcp)、2.5.0',
          },
          {
            '項目': '公式サイト',
            '入手先': '[browsermcp.io](https://browsermcp.io)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先': '[browsermcp.io/privacy](https://browsermcp.io/privacy)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GitHub](https://github.com/BrowserMCP/mcp)、Apache-2.0',
          },
        ],
        note: '利用規約にはサブスクリプションの条項がありますが、サイト上で有料プランや価格は確認できませんでした。',
      },
      setup: {
        id: 'setup',
        title: 'セットアップ',
        content: [
          '**必要なのは拡張機能、サーバー登録、初回のペアリングです。** AIアプリごとの手順は[クイックスタート](https://browsermcp.io/docs)にあります。',
        ],
        numberedItems: [
          'Chrome、Edge、Braveに拡張機能を入れ、ツールバーに固定します。',
          'AIアプリにサーバーを追加します。Claude Codeの場合は `claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest` です。',
          'AIアプリを再起動し、ページを開くよう依頼します。',
          '拡張機能のポップアップとエージェントが示す6桁のコードを照合し、「Allow」を押します。',
        ],
      },
      features: {
        id: 'key-features',
        title: '機能',
        content: [
          '**以下はドキュメントと変更履歴の記載で、当サイトではテストしていません。**',
        ],
        items: [
          '**専用タブ。** AIアプリごとに名前付きのタブグループで作業します。ご自身のタブをドラッグして共有することもできます。',
          '**ツールは1つ。** エージェントは `browser` ツールにコマンド行を送り、必要な部分だけを読み取ります。',
          '**同時接続。** 複数のAIアプリと、最大8つのブラウザまたはプロファイルが接続できます。',
          '**停止ボタン。** ポップアップの「Stop」でそのブラウザの全エージェントが一時停止します。',
          '**ファイル保存。** ページのPDF保存や、25MBまでのファイルのダウンロードができます。',
          '**制限。** ブラウザの内部ページは操作できず、シークレットタブも許可しない限り対象外です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れと安全性',
        content: [
          '**提供元によると、ページの内容とアドレスは手元のサーバーにだけ渡り、会社には送られません。** ただしAIアプリは読み取った内容を把握し、自社の提供元に送る場合があります。クラウドモデルを使えば、内容はパソコンの外に出ます。',
          '2026年12月25日付の[プライバシーポリシー](https://browsermcp.io/privacy)によると、拡張機能は利用状況（インストール、接続、問題の種類など。ページのアドレスや内容は含まない）を提供元の分析サービス、Amplitude、PostHogに送り、各社はIPアドレスも受け取ります。ポップアップ設定の「Share usage data」で停止できます。エラー報告やアンインストール数の集計も記載されています。',
          'ペアリングにより、拡張機能は許可したサーバーの命令にのみ従います。提供元は、ご自身のアカウントで動くマルウェアは防げないと述べています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上は提供元のポリシーとドキュメントの記載です。PromptQuorumは通信内容の調査もコード監査もしていません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Browser MCPの代替ツール',
        columns: [
          'ツール',
          '動作形式',
          '料金・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[TabPilot](/ja/power-local-llm/tabpilot-review)',
            '動作形式': '拡張機能とCLI',
            '料金・ライセンス': '無料 / MIT',
            '主な違い': 'サイトごとの許可と操作記録',
          },
          {
            'ツール': '[Nanobrowser](/ja/power-local-llm/nanobrowser-review)',
            '動作形式': 'エージェント内蔵拡張',
            '料金・ライセンス': '無料 / Apache-2.0',
            '主な違い': 'OllamaやLM Studioに直接接続',
          },
          {
            'ツール': '[Browser Use](/ja/power-local-llm/browser-use-review)',
            '動作形式': 'PythonライブラリとCLI',
            '料金・ライセンス': 'MITライブラリ、クラウドは有料',
            '主な違い': '独自の自動化を作る用途',
          },
        ],
        note: '各ツールのレビューに基づく情報で、相互の比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルモデルと一緒に使えますか？',
            a: 'Browser MCPにはモデル設定がありません。ローカルモデルで動くMCP対応のAIアプリが必要です。当サイトはその組み合わせを試していないため、各アプリの説明をご確認ください。',
          },
          {
            q: '1.xから何が変わりましたか？',
            a: 'タブごとの接続が不要になり、一度の許可でエージェントが専用タブを開きます。以前の browser_* ツール群は1つの `browser` ツールに置き換わりました。',
          },
          {
            q: '拡張機能は自分でビルドできますか？',
            a: 'できます。[README](https://github.com/BrowserMCP/mcp)にNode.js 24とpnpmでのビルドと、パッケージ化していない形での読み込み方法があります。自作版は自動更新されません。',
          },
          {
            q: '脆弱性はどこに報告しますか？',
            a: 'GitHubの脆弱性報告、または[SECURITY.md](https://github.com/BrowserMCP/mcp/blob/main/SECURITY.md)記載のメールアドレスへ非公開で報告します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Browser MCPは、MCP対応のAIアプリをすでに使っていて、ログイン済みのサイトで作業を任せたい方に向きます。タブグループで動きが見え、停止ボタンもあります。その代わり影響範囲は広く、エージェントはご本人として操作し、アカウントで扱えるファイルにも触れられます。専用のブラウザプロファイルを使い、作業中は信頼できないページを避けてください。サイトごとの許可が必要なら別のツールを選びましょう。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Browser MCP公式サイト](https://browsermcp.io)、[ドキュメント](https://browsermcp.io/docs)、[変更履歴](https://browsermcp.io/changelog)（2026年12月25日閲覧）。',
          'Road to Ramen LLCの[プライバシーポリシー](https://browsermcp.io/privacy)と[利用規約](https://browsermcp.io/terms)。',
          '[GitHubリポジトリ](https://github.com/BrowserMCP/mcp)：README、サーバーのREADME、セキュリティ方針、issue、コミット。',
          '[Chromeウェブストアの掲載ページ](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc)とnpmレジストリ。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[TabPilotレビュー](/ja/power-local-llm/tabpilot-review)：コーディングエージェント向けのブラウザ操作。',
          '[Browser Useレビュー](/ja/power-local-llm/browser-use-review)：ブラウザエージェント用ライブラリ。',
          '[Nanobrowserレビュー](/ja/power-local-llm/nanobrowser-review)：ローカルモデル対応のエージェント拡張。',
          '[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールのカタログ。',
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
    heroImage: '/images/browser-mcp-review-hero-pt.webp',
    title: 'Browser MCP: a documentação cita arquivos sobrescritos',
    seoTitle: 'Browser MCP: a documentação cita arquivos sobrescritos',
    intro: 'O Browser MCP é uma extensão de código aberto para o Chrome com um servidor MCP que permite que apps de IA como Claude Code, Cursor ou VS Code usem o seu próprio navegador, com as contas já conectadas. O responsável é a [Road to Ramen LLC](https://browsermcp.io/terms). Esta análise se baseia no site e na documentação oficiais, no repositório de código, no registro npm e na página da Chrome Web Store, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Browser MCP.',
    metaDescription: 'O Browser MCP deixa apps de IA controlarem seu Chrome. Segundo a documentação, agentes podem sobrescrever arquivos. O que checar antes de instalar.',
    twitterDescription: 'Browser MCP: o servidor roda no seu computador, mas os comandos de arquivo vão além da pasta do projeto. Confira antes de instalar.',
    audience: 'Usuários de apps de IA compatíveis com MCP que querem saber o que o Browser MCP alcança no computador e o que sai dele.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Browser MCP análise',
    targetKeywords: [
      'browser mcp análise',
      'browser mcp',
      'browsermcp',
      'extensão browser mcp',
      'browser mcp é seguro',
      'browser mcp chrome',
      'browser mcp claude code',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O Browser MCP dá a um app de IA o controle de abas do seu próprio Chrome, com os sites em que você já está conectado.** **A documentação também diz que os agentes podem enviar qualquer arquivo que você pode ler e sobrescrever qualquer arquivo que você pode alterar, então use só em páginas confiáveis.**',
    quickAnswerTop: {
      pt: {
        question: 'O Browser MCP roda localmente?',
        answer: 'O servidor e a extensão, sim: segundo o fabricante, o processo em segundo plano escuta apenas em 127.0.0.1. Não há modelo incluído, então o destino do conteúdo depende do app de IA conectado.',
        bullets: [
          'Funciona com o Chrome e outros navegadores Chromium, como Edge e Brave, mas não com o Firefox.',
          'O servidor MCP exige Node.js 20 ou mais recente.',
          'A versão 2.0 foi reescrita: extensão e servidor da 1.x precisam ser atualizados juntos.',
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
        label: 'O que é o Browser MCP?',
        anchor: 'what-is-browser-mcp',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Configuração',
        anchor: 'setup',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e segurança',
        anchor: 'privacy',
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
            text: 'O Browser MCP é uma ponte gratuita, sob licença Apache-2.0, entre apps de IA compatíveis com MCP e o seu próprio navegador Chrome.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala uma extensão, adiciona o servidor ao app de IA, clica em “Allow” uma vez e o agente passa a abrir páginas, clicar e preencher formulários em abas próprias.',
          },
        ],
        items: [
          'Manutenção: a extensão 2.2.3 e o servidor MCP 2.5.0 são de 12 de novembro de 2026; o último commit que vimos é de 24 de dezembro de 2026.',
          'Preço: a extensão é gratuita e não exige conta.',
          'Licença: Apache-2.0. Segundo a documentação, o servidor e o controle do navegador pela extensão têm código aberto.',
          'Dados de uso: a extensão envia alguns por padrão; uma opção no pop-up desliga o envio.',
          'Números da loja: a Chrome Web Store mostrava 100.000 usuários e nota 4,4 em 811 avaliações.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site, na documentação, no repositório e na página da loja do fabricante, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Browser MCP; confiabilidade e velocidade não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Browser MCP',
        content: '**Verifique primeiro o acesso a arquivos: ele pesa mais que a palavra “local”.**',
        items: [
          'O que a página inicial não destaca: os comandos upload, screenshot, pdf e download trabalham com [arquivos em qualquer lugar que sua conta de usuário alcance](https://browsermcp.io/docs/how-it-works), não só na pasta do projeto.',
          'Problemas conhecidos, relatados por usuários em issues abertas: um [envio de arquivo grande que travou a sessão](https://github.com/BrowserMCP/mcp/issues/229) e uma [aba que o agente não conseguiu mais fechar após reconectar](https://github.com/BrowserMCP/mcp/issues/233).',
          'Permissões: a extensão usa o depurador do Chrome e pede acesso a todos os sites; o fabricante diz que ela só se conecta às abas em uso por um agente.',
          'Alternativas: [TabPilot](/pt/power-local-llm/tabpilot-review) se você quer aprovação por site e registro; [Nanobrowser](/pt/power-local-llm/nanobrowser-review) se prefere o agente dentro do navegador com um modelo local.',
          'O que esta página acrescenta: arquivos, dados e manutenção reunidos, com comparação.',
        ],
      },
      overview: {
        id: 'what-is-browser-mcp',
        title: 'O que é o Browser MCP?',
        content: [
          '**O Browser MCP tem duas partes: uma extensão de navegador e um servidor MCP que o app de IA inicia com npx.** MCP (Model Context Protocol) é um padrão para apps de IA chamarem ferramentas externas. O servidor repassa os comandos a um processo em segundo plano no seu computador, que controla as abas pela extensão.',
          'O fabricante diz que reescreveu o projeto do zero e [lançou a 2.0 em 26 de outubro de 2026](https://github.com/BrowserMCP/mcp/issues/212), depois de um longo período parado. Guias que mandam clicar em “Connect” em cada aba descrevem as antigas versões 1.x.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A extensão vem da Chrome Web Store e o servidor, do npm.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Extensão',
            'Como obter': '[Chrome Web Store](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc), versão 2.2.3, grátis',
          },
          {
            'Opção': 'Servidor MCP',
            'Como obter': '[@browsermcp/mcp no npm](https://www.npmjs.com/package/@browsermcp/mcp), 2.5.0',
          },
          {
            'Opção': 'Site',
            'Como obter': '[browsermcp.io](https://browsermcp.io)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[browsermcp.io/privacy](https://browsermcp.io/privacy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/BrowserMCP/mcp), Apache-2.0',
          },
        ],
        note: 'Os termos de serviço têm cláusulas de assinatura; não vimos plano pago nem preço no site.',
      },
      setup: {
        id: 'setup',
        title: 'Configuração',
        content: [
          '**A configuração é uma extensão, uma entrada de servidor e um pareamento único.** O [guia rápido](https://browsermcp.io/docs) traz os passos para cada app de IA.',
        ],
        numberedItems: [
          'Instale a extensão no Chrome, Edge ou Brave e fixe-a na barra de ferramentas.',
          'Adicione o servidor ao app de IA. No Claude Code: `claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest`.',
          'Reinicie o app de IA e peça para abrir uma página.',
          'Compare o código de seis dígitos do pop-up com o mostrado pelo agente e clique em “Allow”.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Estes pontos vêm da documentação e do histórico de versões; não testamos nenhum.**',
        ],
        items: [
          '**Abas próprias.** Cada app de IA trabalha em um grupo de abas com nome; você pode arrastar uma aba sua para compartilhá-la.',
          '**Uma ferramenta.** Os agentes enviam linhas de comando para a ferramenta `browser` e leem só as partes da página que pedem.',
          '**Vários ao mesmo tempo.** Vários apps de IA e até 8 navegadores ou perfis podem se conectar.',
          '**Botão de parada.** “Stop” no pop-up pausa todos os agentes daquele navegador.',
          '**Salvar arquivos.** Os agentes podem salvar uma página em PDF ou baixar um arquivo de até 25 MB.',
          '**Limites.** Páginas internas do navegador são bloqueadas, assim como abas anônimas, a menos que você libere a extensão nelas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e segurança',
        content: [
          '**Segundo o fabricante, o conteúdo e os endereços das páginas vão apenas para o servidor no seu computador, não para a empresa.** Já o app de IA vê o que lê e pode enviar ao provedor dele; com um modelo na nuvem, o conteúdo sai da sua máquina.',
          'A [política de privacidade](https://browsermcp.io/privacy), datada de 25 de dezembro de 2026, diz que a extensão informa eventos de uso (instalação, conexões e tipos de problema, sem endereços nem conteúdo de páginas) ao serviço de análise do fabricante, à Amplitude e à PostHog, que também veem seu endereço IP. A opção “Share usage data” desliga isso. Ela descreve ainda relatórios de erro e contagem de desinstalações.',
          'O pareamento faz a extensão obedecer apenas a um servidor que você autorizou. O fabricante afirma que isso não protege contra malware rodando na sua própria conta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante em sua política e documentação. O PromptQuorum não inspecionou o tráfego da extensão nem auditou o código.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas ao Browser MCP',
        columns: [
          'Ferramenta',
          'Como funciona',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[TabPilot](/pt/power-local-llm/tabpilot-review)',
            'Como funciona': 'Extensão e CLI',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Aprovação por site e registro local',
          },
          {
            Ferramenta: '[Nanobrowser](/pt/power-local-llm/nanobrowser-review)',
            'Como funciona': 'Extensão com agente próprio',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Conecta-se sozinho ao Ollama ou LM Studio',
          },
          {
            Ferramenta: '[Browser Use](/pt/power-local-llm/browser-use-review)',
            'Como funciona': 'Biblioteca Python e CLI',
            'Preço / licença': 'Biblioteca MIT; nuvem paga',
            'Principal diferença': 'Para criar a própria automação',
          },
        ],
        note: 'Informações da análise de cada ferramenta; não as testamos entre si.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o Browser MCP com um modelo local?',
            a: 'O Browser MCP não tem configuração de modelo. Seria preciso um app de IA compatível com MCP que rode com um modelo local; consulte a documentação dele, pois não testamos essa combinação.',
          },
          {
            q: 'Eu usava o Browser MCP 1.x. O que mudou?',
            a: 'Você não conecta mais aba por aba: após uma única aprovação, os agentes abrem as próprias abas. As antigas ferramentas browser_* viraram uma só ferramenta, `browser`.',
          },
          {
            q: 'Posso compilar a extensão por conta própria?',
            a: 'Sim. O [README](https://github.com/BrowserMCP/mcp) descreve a compilação com Node.js 24 e pnpm, carregada sem empacotamento. A cópia compilada não se atualiza sozinha.',
          },
          {
            q: 'Onde informo uma falha de segurança?',
            a: 'Em privado, pelo relato de vulnerabilidades do GitHub ou pelo e-mail indicado em [SECURITY.md](https://github.com/BrowserMCP/mcp/blob/main/SECURITY.md).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Browser MCP serve para quem já trabalha em um app de IA compatível com MCP e quer que ele aja em sites onde a conta está conectada, com grupo de abas visível e botão de parada. O custo é o alcance: um agente pode agir em seu nome nesses sites e mexer nos arquivos que sua conta acessa. Use um perfil de navegador separado, evite páginas não confiáveis enquanto os agentes trabalham e escolha outra ferramenta se precisar de aprovação por site.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Browser MCP](https://browsermcp.io), [documentação](https://browsermcp.io/docs) e [histórico de versões](https://browsermcp.io/changelog), lidos em 25 de dezembro de 2026.',
          '[Política de privacidade](https://browsermcp.io/privacy) e [termos de serviço](https://browsermcp.io/terms) da Road to Ramen LLC.',
          '[Repositório no GitHub](https://github.com/BrowserMCP/mcp): README, README do servidor, política de segurança, issues e commits.',
          '[Página na Chrome Web Store](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc) e registro no npm.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do TabPilot](/pt/power-local-llm/tabpilot-review): controle do navegador para agentes de código.',
          '[Análise do Browser Use](/pt/power-local-llm/browser-use-review): uma biblioteca para agentes de navegador.',
          '[Análise do Nanobrowser](/pt/power-local-llm/nanobrowser-review): extensão de agente com modelos locais.',
          '[Diretório de software de LLM local](/pt/directory): o catálogo de ferramentas de IA local.',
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
    heroImage: '/images/browser-mcp-review-hero-ar.webp',
    title: 'Browser MCP: التوثيق يذكر إمكان استبدال الملفات',
    seoTitle: 'Browser MCP: التوثيق يذكر إمكانية استبدال الملفات',
    intro: '‏Browser MCP إضافة Chrome مفتوحة المصدر مع خادم MCP تتيح لتطبيقات الذكاء الاصطناعي مثل Claude Code وCursor وVS Code استخدام متصفحك أنت وأنت مسجّل الدخول. الجهة المسؤولة هي [Road to Ramen LLC](https://browsermcp.io/terms). تستند هذه المراجعة إلى الموقع والتوثيق الرسميين ومستودع الشيفرة وسجل npm وصفحة سوق Chrome الإلكتروني، وقد قرئت في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة Browser MCP ولم تختبرها.',
    metaDescription: 'يتيح Browser MCP لتطبيقات الذكاء الاصطناعي التحكم بمتصفح Chrome. يقول توثيقه إن الوكلاء يستطيعون استبدال أي ملف يمكنك تعديله. ما يجب فحصه قبل التثبيت.',
    twitterDescription: '‏Browser MCP: الخادم يعمل على جهازك، لكن أوامر الملفات تتجاوز مجلد المشروع. تحقّق من ذلك قبل التثبيت.',
    audience: 'مستخدمو تطبيقات الذكاء الاصطناعي الداعمة لبروتوكول MCP الذين يريدون معرفة ما تصل إليه الأداة على أجهزتهم وما يغادرها من بيانات.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Browser MCP',
    targetKeywords: [
      'مراجعة browser mcp',
      'browser mcp',
      'browsermcp',
      'إضافة browser mcp',
      'هل browser mcp آمن',
      'browser mcp chrome',
      'browser mcp claude code',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**يمنح Browser MCP تطبيق الذكاء الاصطناعي التحكم بعلامات تبويب في متصفح Chrome الخاص بك، بما فيها المواقع التي سجّلت الدخول إليها.** **ويذكر توثيقه أيضاً أن الوكلاء يستطيعون رفع أي ملف يمكنك قراءته واستبدال أي ملف يمكنك الكتابة فيه، فلا تستخدمه إلا على صفحات تثق بها.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Browser MCP محلياً؟',
        answer: 'الخادم والإضافة نعم: بحسب المطوّر لا تستمع العملية الخلفية إلا على 127.0.0.1. ولا يتضمن نموذجاً، لذا يتوقف مصير محتوى الصفحات على تطبيق الذكاء الاصطناعي الذي تربطه.',
        bullets: [
          'يعمل مع Chrome ومتصفحات Chromium الأخرى مثل Edge وBrave، لا مع Firefox.',
          'يحتاج خادم MCP إلى Node.js بالإصدار 20 أو أحدث.',
          'أعيدت كتابة الإصدار 2.0: يجب تحديث الإضافة والخادم معاً من 1.x.',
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
        label: 'ما هو Browser MCP؟',
        anchor: 'what-is-browser-mcp',
      },
      {
        label: 'من أين تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'الإعداد',
        anchor: 'setup',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والأمان',
        anchor: 'privacy',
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
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '‏Browser MCP أداة مجانية بترخيص Apache-2.0 تربط تطبيقات الذكاء الاصطناعي الداعمة لبروتوكول MCP بمتصفح Chrome الخاص بك.',
          },
          {
            type: 'plain-terms',
            text: 'تضيف إضافة وتسجّل الخادم في تطبيقك، ثم تضغط «Allow» مرة واحدة، فيتمكن الوكيل من فتح الصفحات والنقر وتعبئة النماذج في علامات تبويب خاصة به.',
          },
        ],
        items: [
          'الصيانة: الإضافة 2.2.3 وخادم MCP 2.5.0 مؤرخان في 12 نوفمبر 2026، وأحدث تعديل رأيناه بتاريخ 24 ديسمبر 2026.',
          'السعر: الإضافة مجانية ولا تتطلب حساباً.',
          'الترخيص: Apache-2.0. يذكر التوثيق أن الخادم وجزء التحكم بالمتصفح في الإضافة مفتوحا المصدر.',
          'بيانات الاستخدام: ترسل الإضافة بعضها افتراضياً، ويمكن إيقاف ذلك من إعدادات النافذة المنبثقة.',
          'أرقام المتجر: أظهر سوق Chrome الإلكتروني 100,000 مستخدم وتقييم 4.4 من 811 تقييماً.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استناداً إلى موقع المطوّر وتوثيقه ومستودعه وصفحة المتجر كما قرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum الأداة ولم تختبرها، لذا لا تقيّم الموثوقية أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Browser MCP',
        content: '**تحقّق أولاً من صلاحية الوصول إلى الملفات، فهي أهم من كلمة «محلي».**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: أوامر upload وscreenshot وpdf وdownload تتعامل مع [ملفات في أي موضع يصل إليه حساب المستخدم](https://browsermcp.io/docs/how-it-works)، لا في مجلد المشروع فقط.',
          'مشكلات معروفة أبلغ عنها مستخدمون في بلاغات مفتوحة: [رفع ملف كبير علّق الجلسة](https://github.com/BrowserMCP/mcp/issues/229)، و[علامة تبويب تعذّر على الوكيل إغلاقها بعد إعادة الاتصال](https://github.com/BrowserMCP/mcp/issues/233).',
          'الصلاحيات: تستخدم الإضافة مصحّح Chrome وتطلب الوصول إلى جميع المواقع، ويقول المطوّر إنها لا ترتبط إلا بعلامات التبويب التي يستخدمها وكيل.',
          'البدائل: [TabPilot](/ar/power-local-llm/tabpilot-review) إن أردت موافقة لكل موقع وسجلاً، و[Nanobrowser](/ar/power-local-llm/nanobrowser-review) إن أردت وكيلاً داخل المتصفح مع نموذج محلي.',
          'ما تضيفه هذه الصفحة: مسائل الملفات والبيانات والصيانة في مكان واحد مع مقارنة.',
        ],
      },
      overview: {
        id: 'what-is-browser-mcp',
        title: 'ما هو Browser MCP؟',
        content: [
          '**يتكون Browser MCP من جزأين: إضافة للمتصفح وخادم MCP يشغّله تطبيقك عبر npx.** ‏MCP (Model Context Protocol) معيار تستدعي به تطبيقات الذكاء الاصطناعي أدوات خارجية. يمرّر الخادم الأوامر إلى عملية خلفية على جهازك تتحكم بعلامات التبويب من خلال الإضافة.',
          'يقول المطوّر إنه أعاد كتابة المشروع من الصفر بعد توقف طويل و[أصدر النسخة 2.0 في 26 أكتوبر 2026](https://github.com/BrowserMCP/mcp/issues/212). والشروح التي تطلب الضغط على «Connect» في كل علامة تبويب تخص إصدارات 1.x القديمة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'من أين تحصل عليه',
        content: [
          '**تأتي الإضافة من سوق Chrome الإلكتروني والخادم من npm.**',
        ],
        columns: [
          'العنصر',
          'طريقة الحصول',
        ],
        rows: [
          {
            'العنصر': 'الإضافة',
            'طريقة الحصول': '[سوق Chrome الإلكتروني](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc)، الإصدار 2.2.3، مجانية',
          },
          {
            'العنصر': 'خادم MCP',
            'طريقة الحصول': '[‏@browsermcp/mcp على npm](https://www.npmjs.com/package/@browsermcp/mcp)، 2.5.0',
          },
          {
            'العنصر': 'الموقع',
            'طريقة الحصول': '[browsermcp.io](https://browsermcp.io)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'طريقة الحصول': '[browsermcp.io/privacy](https://browsermcp.io/privacy)',
          },
          {
            'العنصر': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/BrowserMCP/mcp)، Apache-2.0',
          },
        ],
        note: 'تتضمن شروط الخدمة بنوداً للاشتراك، لكننا لم نرَ خطة مدفوعة ولا سعراً على الموقع.',
      },
      setup: {
        id: 'setup',
        title: 'الإعداد',
        content: [
          '**الإعداد إضافة واحدة وإدخال خادم وإقران لمرة واحدة.** يعرض [دليل البدء](https://browsermcp.io/docs) الخطوات لكل تطبيق.',
        ],
        numberedItems: [
          'ثبّت الإضافة في Chrome أو Edge أو Brave وثبّتها على شريط الأدوات.',
          'أضف الخادم إلى تطبيقك. في Claude Code: `claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest`.',
          'أعد تشغيل التطبيق واطلب منه فتح صفحة.',
          'قارن الرمز المكوّن من ستة أرقام في نافذة الإضافة برمز الوكيل ثم اضغط «Allow».',
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          '**هذه النقاط من التوثيق وسجل التغييرات، ولم نختبر أياً منها.**',
        ],
        items: [
          '**علامات تبويب خاصة.** يعمل كل تطبيق في مجموعة تبويبات مسماة، ويمكنك سحب إحدى علاماتك إليها لمشاركتها.',
          '**أداة واحدة.** يرسل الوكلاء أسطر أوامر إلى الأداة `browser` ويقرؤون الأجزاء التي يطلبونها فقط.',
          '**اتصالات متعددة.** يمكن ربط عدة تطبيقات وما يصل إلى 8 متصفحات أو ملفات تعريف.',
          '**زر إيقاف.** يوقف «Stop» في النافذة المنبثقة جميع الوكلاء في ذلك المتصفح مؤقتاً.',
          '**حفظ الملفات.** يمكن للوكلاء حفظ صفحة بصيغة PDF أو تنزيل ملف حتى 25 MB.',
          '**الحدود.** صفحات المتصفح الداخلية محظورة، وكذلك علامات التصفح المتخفي ما لم تسمح للإضافة بها.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والأمان',
        content: [
          '**يقول المطوّر إن محتوى الصفحات وعناوينها تذهب إلى الخادم على جهازك فقط لا إلى الشركة.** لكن تطبيق الذكاء الاصطناعي يرى ما يقرؤه وقد يرسله إلى مزوّده، فمع نموذج سحابي يغادر المحتوى جهازك.',
          'تفيد [سياسة الخصوصية](https://browsermcp.io/privacy) المؤرخة في 25 ديسمبر 2026 بأن الإضافة ترسل أحداث استخدام (كالتثبيت والاتصال ونوع المشكلة، دون عناوين الصفحات أو محتواها) إلى خدمة التحليلات الخاصة بالمطوّر وإلى Amplitude وPostHog، وهي ترى أيضاً عنوان IP. يوقف خيار «Share usage data» ذلك. وتصف السياسة كذلك تقارير الأخطاء وإحصاء إلغاء التثبيت.',
          'يجعل الإقران الإضافة لا تطيع إلا خادماً وافقت عليه. ويذكر المطوّر أن ذلك لا يحمي من برمجيات خبيثة تعمل بحسابك نفسه.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر في سياسته وتوثيقه. لم تفحص PromptQuorum حركة شبكة الإضافة ولم تدقق الشيفرة.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'بدائل Browser MCP',
        columns: [
          'الأداة',
          'طريقة العمل',
          'السعر / الترخيص',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'الأداة': '[TabPilot](/ar/power-local-llm/tabpilot-review)',
            'طريقة العمل': 'إضافة وسطر أوامر',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'موافقة لكل موقع وسجل محلي',
          },
          {
            'الأداة': '[Nanobrowser](/ar/power-local-llm/nanobrowser-review)',
            'طريقة العمل': 'إضافة بوكيلها الخاص',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'يتصل بنفسه بـ Ollama أو LM Studio',
          },
          {
            'الأداة': '[Browser Use](/ar/power-local-llm/browser-use-review)',
            'طريقة العمل': 'مكتبة Python وسطر أوامر',
            'السعر / الترخيص': 'المكتبة MIT والسحابة مدفوعة',
            'الفرق الأساسي': 'لبناء أتمتة خاصة بك',
          },
        ],
        note: 'المعلومات من مراجعة كل أداة، ولم نقارنها باختبار مباشر.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن استخدامه مع نموذج محلي؟',
            a: 'لا يملك Browser MCP إعداداً للنموذج. تحتاج إلى تطبيق ذكاء اصطناعي يدعم MCP ويعمل بنموذج محلي؛ راجع توثيقه، فلم نختبر هذا التركيب.',
          },
          {
            q: 'استخدمت الإصدار 1.x، فما الذي تغيّر؟',
            a: 'لم تعد تربط كل علامة تبويب على حدة: بعد موافقة واحدة يفتح الوكلاء علاماتهم الخاصة. وحلّت أداة واحدة `browser` محل أدوات browser_* القديمة.',
          },
          {
            q: 'هل أستطيع بناء الإضافة بنفسي؟',
            a: 'نعم. يشرح [ملف README](https://github.com/BrowserMCP/mcp) البناء باستخدام Node.js 24 وpnpm وتحميلها غير محزومة. النسخة المبنية ذاتياً لا تتحدث تلقائياً.',
          },
          {
            q: 'أين أبلغ عن ثغرة أمنية؟',
            a: 'بشكل خاص عبر الإبلاغ عن الثغرات في GitHub أو البريد المذكور في [SECURITY.md](https://github.com/BrowserMCP/mcp/blob/main/SECURITY.md).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يناسب Browser MCP من يعمل أصلاً بتطبيق ذكاء اصطناعي يدعم MCP ويريده أن ينفذ مهام على مواقع سجّل الدخول إليها، مع مجموعة تبويبات ظاهرة وزر إيقاف. والمقابل هو اتساع المدى: يمكن للوكيل التصرف باسمك على تلك المواقع ولمس الملفات التي يصل إليها حسابك. استخدم ملف تعريف منفصلاً للمتصفح، وتجنب الصفحات غير الموثوقة أثناء عمل الوكلاء، واختر أداة أخرى إن احتجت إلى موافقة لكل موقع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Browser MCP](https://browsermcp.io) و[التوثيق](https://browsermcp.io/docs) و[سجل التغييرات](https://browsermcp.io/changelog)، قرئت في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://browsermcp.io/privacy) و[شروط الخدمة](https://browsermcp.io/terms) لشركة Road to Ramen LLC.',
          '[مستودع GitHub](https://github.com/BrowserMCP/mcp): ملفا README وسياسة الأمان والبلاغات وسجل التعديلات.',
          '[صفحة سوق Chrome الإلكتروني](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc) وسجل npm.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة TabPilot](/ar/power-local-llm/tabpilot-review): تحكم بالمتصفح لوكلاء البرمجة.',
          '[مراجعة Browser Use](/ar/power-local-llm/browser-use-review): مكتبة لوكلاء المتصفح.',
          '[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review): إضافة وكيل تدعم النماذج المحلية.',
          '[دليل برامج النماذج المحلية](/ar/directory): فهرس أدوات الذكاء الاصطناعي المحلي.',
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
    heroImage: '/images/browser-mcp-review-hero-zh.webp',
    title: 'Browser MCP 评测：文档称可覆盖文件',
    seoTitle: 'Browser MCP 评测：官方文档称可覆盖文件',
    intro: 'Browser MCP 由开源的 Chrome 扩展和 MCP 服务器组成，让 Claude Code、Cursor、VS Code 等 AI 应用使用你自己已登录的浏览器。开发方为 [Road to Ramen LLC](https://browsermcp.io/terms)。本文依据官网与文档、源代码仓库、npm 注册表和 Chrome 应用商店页面（2026年12月25日查阅）；PromptQuorum 未安装也未测试 Browser MCP。',
    metaDescription: 'Browser MCP 让 AI 应用操控你已登录的 Chrome。官方文档称，代理可以覆盖你有权写入的任何文件。本文梳理安装前应核对的权限、数据流向与维护状况，以及可选的替代工具。',
    twitterDescription: 'Browser MCP：服务器在本机运行，但文件命令可触及项目文件夹之外。安装前请先核对。',
    audience: '使用支持 MCP 的 AI 应用、想了解 Browser MCP 能在电脑上访问什么以及哪些数据会外传的用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Browser MCP 评测',
    targetKeywords: [
      'browser mcp 评测',
      'browser mcp',
      'browsermcp',
      'browser mcp 扩展',
      'browser mcp 安全吗',
      'browser mcp chrome',
      'browser mcp claude code',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Browser MCP 让 AI 应用控制你自己 Chrome 中的标签页，包括你已经登录的网站。** **官方文档还说明，代理可以上传你能读取的任何文件，也可以覆盖你能写入的任何文件，因此只应在可信页面上使用。**',
    quickAnswerTop: {
      zh: {
        question: 'Browser MCP 是在本地运行的吗？',
        answer: '服务器和扩展是：开发方称后台进程只监听 127.0.0.1。它不含模型，所以页面内容流向哪里取决于你连接的 AI 应用。',
        bullets: [
          '支持 Chrome 以及 Edge、Brave 等 Chromium 浏览器，不支持 Firefox。',
          'MCP 服务器需要 Node.js 20 或更高版本。',
          '2.0 是重写版本：1.x 的扩展和服务器都需要更新。',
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
        label: '什么是 Browser MCP？',
        anchor: 'what-is-browser-mcp',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '设置步骤',
        anchor: 'setup',
      },
      {
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与安全',
        anchor: 'privacy',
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
            text: 'Browser MCP 是一款采用 Apache-2.0 许可的免费工具，连接支持 MCP 的 AI 应用与你自己的 Chrome 浏览器。',
          },
          {
            type: 'plain-terms',
            text: '安装扩展，把服务器添加到 AI 应用，点一次“Allow”，代理就能在自己的标签页里打开网页、点击和填写表单。',
          },
        ],
        items: [
          '维护情况：扩展 2.2.3 与 MCP 服务器 2.5.0 的日期为2026年11月12日；我们看到的最新提交是2026年12月24日。',
          '价格：扩展免费，无需账号。',
          '许可证：Apache-2.0。文档称服务器和扩展的浏览器控制部分是开源的。',
          '使用数据：扩展默认会发送部分数据，可在弹出窗口设置中关闭。',
          '商店数据：Chrome 应用商店显示10万用户，811个评分，平均4.4分。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据开发方网站、文档、仓库和商店页面在2026年12月25日的内容。PromptQuorum 未安装或测试 Browser MCP，因此不评价稳定性和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Browser MCP 之前',
        content: '**先核对文件访问范围，它比“本地”这个词更重要。**',
        items: [
          '首页没有重点说明的一点：upload、screenshot、pdf、download 命令可处理[你的用户账户能访问的任意位置的文件](https://browsermcp.io/docs/how-it-works)，并不限于项目文件夹。',
          '已知问题（用户在未关闭的 issue 中反馈）：[大文件上传导致会话卡住](https://github.com/BrowserMCP/mcp/issues/229)，以及[重连后代理无法关闭自己打开的标签页](https://github.com/BrowserMCP/mcp/issues/233)。',
          '权限：扩展使用 Chrome 调试器并请求访问所有网站；开发方称它只附加到代理正在使用的标签页。',
          '替代方案：需要按网站授权和日志可看 [TabPilot](/zh/power-local-llm/tabpilot-review)；想让代理在浏览器内配合本地模型可看 [Nanobrowser](/zh/power-local-llm/nanobrowser-review)。',
          '本页补充的内容：把文件、数据和维护问题集中说明，并附对比。',
        ],
      },
      overview: {
        id: 'what-is-browser-mcp',
        title: '什么是 Browser MCP？',
        content: [
          '**Browser MCP 分两部分：浏览器扩展，以及由 AI 应用用 npx 启动的 MCP 服务器。** MCP（模型上下文协议）是 AI 应用调用外部工具的标准。服务器把指令交给电脑上的后台进程，后台进程通过扩展操作标签页。',
          '开发方称，项目在长时间停滞后被从头重写，[2.0 版于2026年10月26日发布](https://github.com/BrowserMCP/mcp/issues/212)。要求在每个标签页点击“Connect”的教程描述的是旧的 1.x 版本。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**扩展来自 Chrome 应用商店，服务器来自 npm。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '扩展',
            '获取方式': '[Chrome 应用商店](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc)，2.2.3 版，免费',
          },
          {
            '项目': 'MCP 服务器',
            '获取方式': '[npm 上的 @browsermcp/mcp](https://www.npmjs.com/package/@browsermcp/mcp)，2.5.0',
          },
          {
            '项目': '官网',
            '获取方式': '[browsermcp.io](https://browsermcp.io)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[browsermcp.io/privacy](https://browsermcp.io/privacy)',
          },
          {
            '项目': '源代码',
            '获取方式': '[GitHub](https://github.com/BrowserMCP/mcp)，Apache-2.0',
          },
        ],
        note: '服务条款中含有订阅条款；我们在网站上没有看到付费方案或价格。',
      },
      setup: {
        id: 'setup',
        title: '设置步骤',
        content: [
          '**设置包括安装扩展、添加服务器和一次性配对。** 各 AI 应用的步骤见[快速入门](https://browsermcp.io/docs)。',
        ],
        numberedItems: [
          '在 Chrome、Edge 或 Brave 中安装扩展并固定到工具栏。',
          '把服务器添加到 AI 应用。在 Claude Code 中运行：`claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest`。',
          '重启 AI 应用，让它打开一个网页。',
          '核对扩展弹窗与代理显示的六位代码，然后点击“Allow”。',
        ],
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: [
          '**以下内容来自文档和更新日志，我们均未实测。**',
        ],
        items: [
          '**独立标签页。** 每个 AI 应用在命名的标签组中工作；你可以把自己的标签页拖进去共享。',
          '**单一工具。** 代理向 `browser` 工具发送命令行，只读取所需的页面部分。',
          '**多路连接。** 多个 AI 应用和最多8个浏览器或配置文件可同时连接。',
          '**停止按钮。** 弹窗中的“Stop”会暂停该浏览器里的所有代理。',
          '**保存文件。** 代理可把网页存为 PDF，或下载不超过 25 MB 的文件。',
          '**限制。** 浏览器内部页面不可操作，无痕标签页也一样，除非你允许扩展在无痕模式运行。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与安全',
        content: [
          '**开发方称，页面内容和网址只发送到你电脑上的服务器，不会发给公司。** 但 AI 应用能看到它读取的内容，并可能发给自己的服务商，所以使用云端模型时内容会离开你的电脑。',
          '日期为2026年12月25日的[隐私政策](https://browsermcp.io/privacy)称，扩展会把使用事件（如安装、连接、问题类型，不含页面网址和内容）发送给开发方的分析服务、Amplitude 和 PostHog，这些服务也会看到你的 IP 地址。弹窗设置中的“Share usage data”可关闭。政策还说明了错误报告和卸载统计。',
          '配对机制使扩展只服从你批准过的服务器。开发方表示，这无法防范在你自己账户下运行的恶意软件。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发方在政策和文档中的说明。PromptQuorum 未检查扩展的网络流量，也未审计代码。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Browser MCP 的替代工具',
        columns: [
          '工具',
          '运行方式',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[TabPilot](/zh/power-local-llm/tabpilot-review)',
            '运行方式': '扩展加命令行',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '按网站授权并记录本地日志',
          },
          {
            '工具': '[Nanobrowser](/zh/power-local-llm/nanobrowser-review)',
            '运行方式': '自带代理的扩展',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '可直接连接 Ollama 或 LM Studio',
          },
          {
            '工具': '[Browser Use](/zh/power-local-llm/browser-use-review)',
            '运行方式': 'Python 库和命令行',
            '价格 / 许可': '库为 MIT；云服务收费',
            '主要区别': '适合自行开发自动化',
          },
        ],
        note: '信息来自各工具的评测页面，我们未做横向实测。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能配合本地模型使用吗？',
            a: 'Browser MCP 本身没有模型设置。你需要一款支持 MCP 且用本地模型运行的 AI 应用；请查阅该应用的文档，我们未测试过这种组合。',
          },
          {
            q: '我用过 1.x，有什么变化？',
            a: '不再需要逐个标签页连接：一次授权后，代理会打开自己的标签页。旧的 browser_* 工具合并为单一的 `browser` 工具。',
          },
          {
            q: '可以自己构建扩展吗？',
            a: '可以。[README](https://github.com/BrowserMCP/mcp) 说明了用 Node.js 24 和 pnpm 构建并以未打包方式加载。自行构建的版本不会自动更新。',
          },
          {
            q: '安全漏洞向哪里报告？',
            a: '通过 GitHub 的漏洞报告功能，或 [SECURITY.md](https://github.com/BrowserMCP/mcp/blob/main/SECURITY.md) 中的邮箱私下报告。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Browser MCP 适合已经在用支持 MCP 的 AI 应用、希望它在已登录网站上代为操作的人，标签组可见，也有停止按钮。代价是权限范围大：代理能以你的身份操作这些网站，并触及你的账户可访问的文件。建议使用单独的浏览器配置文件，代理工作时避开不可信页面；若需要按网站授权，请选择其他工具。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Browser MCP 官网](https://browsermcp.io)、[文档](https://browsermcp.io/docs)和[更新日志](https://browsermcp.io/changelog)，2026年12月25日查阅。',
          'Road to Ramen LLC 的[隐私政策](https://browsermcp.io/privacy)和[服务条款](https://browsermcp.io/terms)。',
          '[GitHub 仓库](https://github.com/BrowserMCP/mcp)：README、服务器 README、安全政策、issue 和提交记录。',
          '[Chrome 应用商店页面](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc)和 npm 注册表条目。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[TabPilot 评测](/zh/power-local-llm/tabpilot-review)：让编程代理控制浏览器。',
          '[Browser Use 评测](/zh/power-local-llm/browser-use-review)：浏览器代理开发库。',
          '[Nanobrowser 评测](/zh/power-local-llm/nanobrowser-review)：支持本地模型的代理扩展。',
          '[本地 LLM 软件目录](/zh/directory)：本地 AI 工具清单。',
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
    heroImage: '/images/browser-mcp-review-hero-ko.webp',
    title: 'Browser MCP 리뷰: 문서상 파일 덮어쓰기 가능',
    seoTitle: 'Browser MCP 리뷰: 문서상 파일 덮어쓰기 가능',
    intro: 'Browser MCP는 Claude Code, Cursor, VS Code 같은 AI 앱이 로그인된 사용자의 브라우저를 사용할 수 있게 하는 오픈소스 Chrome 확장 프로그램과 MCP 서버입니다. 운영사는 [Road to Ramen LLC](https://browsermcp.io/terms)입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 웹사이트와 문서, 소스 저장소, npm 레지스트리, Chrome 웹 스토어 등록 정보를 바탕으로 합니다. PromptQuorum은 Browser MCP를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Browser MCP는 AI 앱이 로그인된 Chrome을 조작하게 합니다. 공식 문서에 따르면 에이전트는 쓰기 가능한 모든 파일을 덮어쓸 수 있습니다. 설치 전 확인할 점을 정리했습니다.',
    twitterDescription: 'Browser MCP: 서버는 내 컴퓨터에서 실행되지만 파일 명령은 프로젝트 폴더 밖까지 미칩니다. 먼저 확인하십시오.',
    audience: 'MCP를 지원하는 AI 앱을 쓰며 Browser MCP가 컴퓨터에서 무엇에 접근하고 어떤 데이터가 나가는지 알고 싶은 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Browser MCP 리뷰',
    targetKeywords: [
      'browser mcp 리뷰',
      'browser mcp',
      'browsermcp',
      'browser mcp 확장 프로그램',
      'browser mcp 안전성',
      'browser mcp chrome',
      'browser mcp claude code',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Browser MCP는 이미 로그인한 사이트를 포함해 사용자 Chrome의 탭을 AI 앱이 조작하게 합니다.** **공식 문서에 따르면 에이전트는 사용자가 읽을 수 있는 모든 파일을 업로드하고 쓸 수 있는 모든 파일을 덮어쓸 수 있으므로, 신뢰하는 페이지에서만 사용하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Browser MCP는 로컬에서 실행됩니까?',
        answer: '서버와 확장 프로그램은 그렇습니다. 개발사에 따르면 백그라운드 프로세스는 127.0.0.1에서만 수신합니다. 모델은 포함되지 않으므로 페이지 내용이 어디로 가는지는 연결한 AI 앱에 달려 있습니다.',
        bullets: [
          'Chrome과 Edge, Brave 같은 Chromium 브라우저에서 작동하며 Firefox는 지원하지 않습니다.',
          'MCP 서버에는 Node.js 20 이상이 필요합니다.',
          '2.0은 새로 작성된 버전이라 1.x의 확장 프로그램과 서버를 모두 업데이트해야 합니다.',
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
        label: 'Browser MCP란?',
        anchor: 'what-is-browser-mcp',
      },
      {
        label: '받는 곳',
        anchor: 'get-it',
      },
      {
        label: '설정 방법',
        anchor: 'setup',
      },
      {
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 안전',
        anchor: 'privacy',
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
            text: 'Browser MCP는 MCP 지원 AI 앱과 사용자의 Chrome을 연결하는 Apache-2.0 라이선스의 무료 도구입니다.',
          },
          {
            type: 'plain-terms',
            text: '확장 프로그램을 설치하고 AI 앱에 서버를 등록한 뒤 “Allow”를 한 번 누르면, 에이전트가 자체 탭에서 페이지를 열고 클릭하고 양식을 입력합니다.',
          },
        ],
        items: [
          '유지 관리: 확장 프로그램 2.2.3과 MCP 서버 2.5.0은 2026년 11월 12일 자이며, 확인한 최신 커밋은 2026년 12월 24일입니다.',
          '가격: 확장 프로그램은 무료이며 계정이 필요 없습니다.',
          '라이선스: Apache-2.0. 문서에 따르면 서버와 확장 프로그램의 브라우저 제어 부분이 오픈소스입니다.',
          '사용 데이터: 기본적으로 일부가 전송되며 팝업 설정에서 끌 수 있습니다.',
          '스토어 수치: Chrome 웹 스토어에는 사용자 10만 명, 평점 4.4(811개)가 표시되었습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 개발사의 웹사이트, 문서, 저장소, 스토어 정보 기준입니다. PromptQuorum은 설치하거나 테스트하지 않았으므로 안정성과 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Browser MCP 설치 전 확인',
        content: '**파일 접근 범위를 먼저 확인하십시오. “로컬”이라는 말보다 중요합니다.**',
        items: [
          '첫 화면에서 강조하지 않는 점: upload, screenshot, pdf, download 명령은 프로젝트 폴더뿐 아니라 [사용자 계정이 접근할 수 있는 모든 위치의 파일](https://browsermcp.io/docs/how-it-works)을 다룹니다.',
          '알려진 문제(열린 이슈의 사용자 보고): [대용량 파일 업로드로 세션이 멈춘 사례](https://github.com/BrowserMCP/mcp/issues/229), [재연결 후 에이전트가 탭을 닫지 못한 사례](https://github.com/BrowserMCP/mcp/issues/233).',
          '권한: 확장 프로그램은 Chrome 디버거를 사용하고 모든 사이트 접근을 요청합니다. 개발사는 에이전트가 사용 중인 탭에만 연결한다고 설명합니다.',
          '대안: 사이트별 승인과 기록이 필요하면 [TabPilot](/ko/power-local-llm/tabpilot-review), 브라우저 안에서 로컬 모델로 에이전트를 쓰려면 [Nanobrowser](/ko/power-local-llm/nanobrowser-review).',
          '이 페이지가 더하는 것: 파일, 데이터, 유지 관리 사항을 비교와 함께 한곳에 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-browser-mcp',
        title: 'Browser MCP란?',
        content: [
          '**Browser MCP는 브라우저 확장 프로그램과, AI 앱이 npx로 실행하는 MCP 서버로 구성됩니다.** MCP(Model Context Protocol)는 AI 앱이 외부 도구를 호출하는 표준입니다. 서버는 명령을 컴퓨터의 백그라운드 프로세스에 전달하고, 이 프로세스가 확장 프로그램을 통해 탭을 조작합니다.',
          '개발사는 오랜 공백 끝에 프로젝트를 처음부터 다시 작성해 [2026년 10월 26일에 2.0을 출시했다](https://github.com/BrowserMCP/mcp/issues/212)고 밝혔습니다. 탭마다 “Connect”를 누르라는 안내는 이전 1.x 버전에 대한 것입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 곳',
        content: [
          '**확장 프로그램은 Chrome 웹 스토어에서, 서버는 npm에서 받습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '확장 프로그램',
            '받는 방법': '[Chrome 웹 스토어](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc), 2.2.3 버전, 무료',
          },
          {
            '항목': 'MCP 서버',
            '받는 방법': '[npm의 @browsermcp/mcp](https://www.npmjs.com/package/@browsermcp/mcp), 2.5.0',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[browsermcp.io](https://browsermcp.io)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[browsermcp.io/privacy](https://browsermcp.io/privacy)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[GitHub](https://github.com/BrowserMCP/mcp), Apache-2.0',
          },
        ],
        note: '서비스 약관에는 구독 조항이 있지만, 웹사이트에서 유료 요금제나 가격은 확인되지 않았습니다.',
      },
      setup: {
        id: 'setup',
        title: '설정 방법',
        content: [
          '**설정은 확장 프로그램 설치, 서버 등록, 최초 한 번의 페어링입니다.** AI 앱별 절차는 [빠른 시작 문서](https://browsermcp.io/docs)에 있습니다.',
        ],
        numberedItems: [
          'Chrome, Edge 또는 Brave에 확장 프로그램을 설치하고 도구 모음에 고정합니다.',
          'AI 앱에 서버를 추가합니다. Claude Code에서는 `claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest`를 실행합니다.',
          'AI 앱을 다시 시작하고 페이지를 열어 달라고 요청합니다.',
          '팝업의 6자리 코드와 에이전트가 보여 주는 코드를 비교한 뒤 “Allow”를 누릅니다.',
        ],
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: [
          '**아래 내용은 문서와 변경 기록에서 가져온 것이며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**전용 탭.** AI 앱마다 이름이 붙은 탭 그룹에서 작업하며, 내 탭을 끌어다 넣어 공유할 수 있습니다.',
          '**단일 도구.** 에이전트는 `browser` 도구에 명령 줄을 보내고 필요한 부분만 읽습니다.',
          '**동시 연결.** 여러 AI 앱과 최대 8개의 브라우저 또는 프로필이 연결됩니다.',
          '**중지 버튼.** 팝업의 “Stop”은 해당 브라우저의 모든 에이전트를 일시 중지합니다.',
          '**파일 저장.** 페이지를 PDF로 저장하거나 25MB 이하 파일을 내려받을 수 있습니다.',
          '**제한.** 브라우저 내부 페이지는 접근할 수 없고, 시크릿 탭도 허용하지 않으면 제외됩니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 안전',
        content: [
          '**개발사에 따르면 페이지 내용과 주소는 내 컴퓨터의 서버로만 전달되며 회사로 보내지 않습니다.** 다만 AI 앱은 읽은 내용을 보고 자사 제공업체에 보낼 수 있으므로, 클라우드 모델을 쓰면 내용이 컴퓨터 밖으로 나갑니다.',
          '2026년 12월 25일 자 [개인정보 처리방침](https://browsermcp.io/privacy)에 따르면 확장 프로그램은 사용 이벤트(설치, 연결, 문제 유형 등이며 페이지 주소나 내용은 제외)를 개발사의 분석 서비스, Amplitude, PostHog에 보내며 이들은 IP 주소도 확인합니다. 팝업 설정의 “Share usage data”로 끌 수 있습니다. 오류 보고와 제거 횟수 집계도 명시되어 있습니다.',
          '페어링을 거치면 확장 프로그램은 사용자가 허용한 서버만 따릅니다. 개발사는 사용자 계정에서 실행되는 악성 코드까지는 막지 못한다고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 처리방침과 문서에 적힌 내용입니다. PromptQuorum은 확장 프로그램의 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Browser MCP 대안',
        columns: [
          '도구',
          '실행 방식',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[TabPilot](/ko/power-local-llm/tabpilot-review)',
            '실행 방식': '확장 프로그램과 CLI',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '사이트별 승인과 로컬 감사 기록',
          },
          {
            '도구': '[Nanobrowser](/ko/power-local-llm/nanobrowser-review)',
            '실행 방식': '자체 에이전트 확장',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': 'Ollama나 LM Studio에 직접 연결',
          },
          {
            '도구': '[Browser Use](/ko/power-local-llm/browser-use-review)',
            '실행 방식': 'Python 라이브러리와 CLI',
            '가격 / 라이선스': '라이브러리 MIT, 클라우드 유료',
            '주요 차이': '직접 자동화를 만들 때',
          },
        ],
        note: '각 도구 리뷰의 정보이며 서로 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 모델과 함께 쓸 수 있습니까?',
            a: 'Browser MCP에는 모델 설정이 없습니다. 로컬 모델로 실행되는 MCP 지원 AI 앱이 필요합니다. 이 조합은 테스트하지 않았으므로 해당 앱의 문서를 확인하십시오.',
          },
          {
            q: '1.x를 썼는데 무엇이 달라졌습니까?',
            a: '탭마다 연결할 필요가 없어졌고, 한 번 승인하면 에이전트가 자체 탭을 엽니다. 이전 browser_* 도구는 하나의 `browser` 도구로 바뀌었습니다.',
          },
          {
            q: '확장 프로그램을 직접 빌드할 수 있습니까?',
            a: '가능합니다. [README](https://github.com/BrowserMCP/mcp)에 Node.js 24와 pnpm으로 빌드해 압축해제된 상태로 로드하는 방법이 있습니다. 직접 빌드한 사본은 자동 업데이트되지 않습니다.',
          },
          {
            q: '보안 문제는 어디에 신고합니까?',
            a: 'GitHub의 취약점 신고 기능이나 [SECURITY.md](https://github.com/BrowserMCP/mcp/blob/main/SECURITY.md)의 이메일로 비공개 신고합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Browser MCP는 이미 MCP 지원 AI 앱을 쓰면서 로그인한 사이트의 작업을 맡기고 싶은 사람에게 맞습니다. 탭 그룹이 눈에 보이고 중지 버튼이 있습니다. 대신 영향 범위가 넓어, 에이전트가 사용자 명의로 사이트를 조작하고 계정이 접근하는 파일에 손댈 수 있습니다. 별도의 브라우저 프로필을 쓰고, 에이전트 작업 중에는 신뢰할 수 없는 페이지를 피하며, 사이트별 승인이 필요하면 다른 도구를 고르십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Browser MCP 웹사이트](https://browsermcp.io), [문서](https://browsermcp.io/docs), [변경 기록](https://browsermcp.io/changelog), 2026년 12월 25일 확인.',
          'Road to Ramen LLC의 [개인정보 처리방침](https://browsermcp.io/privacy)과 [서비스 약관](https://browsermcp.io/terms).',
          '[GitHub 저장소](https://github.com/BrowserMCP/mcp): README, 서버 README, 보안 정책, 이슈, 커밋.',
          '[Chrome 웹 스토어 등록 정보](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc)와 npm 레지스트리.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[TabPilot 리뷰](/ko/power-local-llm/tabpilot-review): 코딩 에이전트용 브라우저 제어.',
          '[Browser Use 리뷰](/ko/power-local-llm/browser-use-review): 브라우저 에이전트 라이브러리.',
          '[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review): 로컬 모델을 지원하는 에이전트 확장.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
