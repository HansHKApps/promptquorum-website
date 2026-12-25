// Inferpal Review
// Slug: inferpal-review
// Sources read 2026-12-25, no hands-on testing: inferpal.estaxnet.fr (home), github.com/EstaxNet/Inferpal (README, docs/providers.md, docs/remote-inference.md,
// release v1.9.4 of 2026-11-26). Free software: no storefront prices, so no currency localisation needed.
// HQ: site has no privacy page, imprint or address (/privacy, /imprint, /about return 404) -> no flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://inferpal.estaxnet.fr/',
    nugget: {
      angle: 'Needs your own model server and graphics card',
      fact: 'The site says Inferpal talks to a model server you run and has no Inferpal server, but you must install Ollama or LM Studio first, and the maker measured graphics cards from 8 GB to 24 GB only.',
      sourceUrl: 'https://inferpal.estaxnet.fr/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    title: 'Inferpal Review: Local Coding Agent for Visual Studio and VS Code',
    seoTitle: 'Inferpal Review: Local Coding Agent for Visual Studio',
    intro: '[Inferpal](https://inferpal.estaxnet.fr/) is a free, GPL-3.0 coding agent that works inside Visual Studio and VS Code and talks to a model server you run yourself, such as Ollama or LM Studio. Per its website, it has no account, no telemetry and no Inferpal server, and every write waits for your approval. This review covers version 1.9.4, released on 26 November 2026, and rests on the project website, its README, two documentation pages and the GitHub release, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Inferpal review: free GPL-3.0 coding agent for Visual Studio and VS Code that uses your own Ollama or LM Studio. Per its site, no account or telemetry.',
    twitterDescription: 'Inferpal review: free GPL-3.0 coding agent for Visual Studio and VS Code on your own model server. Per its site, no account, no telemetry, and every write asks first.',
    audience: 'Developers who want a coding agent in Visual Studio or VS Code that works with a model server they run themselves.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'inferpal review',
    targetKeywords: [
      'inferpal review',
      'inferpal',
      'inferpal visual studio',
      'local ai coding agent visual studio',
      'local coding agent vs code ollama',
      'inferpal ollama',
    ],
    current_models_mentioned: [
      'Granite 4.2 8B',
      'Gemma 4 12B',
      'Qwen3.8 27B',
    ],
    current_hardware_mentioned: [
      '8 GB graphics memory',
    ],
    leadAnswerBlock: '**Inferpal is a free, open source coding agent for Visual Studio and VS Code that, per its maker, sends your code only to a model server you set up, such as Ollama, LM Studio, llama.cpp or vLLM.** **The thing to weigh: it needs a model server and a capable graphics card or a machine on your network, and the benchmark results on its site are the maker’s own.**',
    quickAnswerTop: {
      en: {
        question: 'Does Inferpal send my code to a cloud service?',
        answer: 'Per the maker, no. Inferpal talks to the model server you point it at, on your machine or your network, and there is no Inferpal server and no account. A few things can still go out when you set them up or approve them: MCP servers you add, a web search or page fetch the agent asks about, and the name of a package it wants to add, checked on a public registry.',
        bullets: [
          'GPL-3.0 licence and free; you pay for your own hardware and power.',
          'Works in Visual Studio 2026 and 2022 and in VS Code; other editors use a separate Agent Client Protocol package.',
          'Needs a model server such as Ollama or LM Studio, which you install yourself.',
          'Latest release: 1.9.4, dated 26 November 2026.',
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
        label: 'Before You Install Inferpal',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Inferpal?',
        anchor: 'what-is-inferpal',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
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
            text: 'Inferpal is a free, GPL-3.0 coding agent for Visual Studio and VS Code that works with a model server you run, such as Ollama or LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'You install the extension, point it at your own model server, and it plans, edits, builds and debugs in your editor, with every write, command and web call waiting for your approval and an undo for each run.',
          },
        ],
        items: [
          'Price: free under GPL-3.0; the cost is your own hardware and electricity.',
          'Platform: Visual Studio 2026 and 2022 (from 17.14) and VS Code on Windows, Linux and macOS; other editors through a separate package.',
          'Local or cloud: per the maker, your code goes to the model server you set and nowhere else; there is no Inferpal server.',
          'Control: per the site, every write waits for an Allow card, and one click takes back a whole run.',
          'Maintenance: release 1.9.4 is dated 26 November 2026, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on public sources read on 25 December 2026. PromptQuorum has not run Inferpal, so how well it works is not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Inferpal',
        content: '**Check four things before you install Inferpal: that you need your own model server, what hardware that takes, which features exist only in Visual Studio and VS Code, and what can still leave your machine.**',
        items: [
          'Worth knowing first: Inferpal is the agent, not the model. Per the [getting-started steps on the site](https://inferpal.estaxnet.fr/), you install Ollama or LM Studio and pull a model before the first run; on Windows the extension can install Ollama for you.',
          'Hardware: the maker’s own test battery measured nothing below 8 GB of graphics memory and recommends nothing above 24 GB, because it could not be verified. The server can also run on another machine in your network.',
          'Be careful: it runs commands and edits files. Per the site, every write, command and web call waits for approval, a cloned repository can tighten your rules but never approve anything for you, and the software is GPL-3.0 licensed.',
          'Limits: ghost-text completion and the debugger step are available in Visual Studio and VS Code only; editors such as Zed, JetBrains IDEs, Qt Creator, Neovim and Emacs get the agent through the Agent Client Protocol, per the site.',
          'Alternatives: [Cline](/power-local-llm/cline-review) is an Apache 2.0 coding agent for VS Code, [Kilo Code](/power-local-llm/kilo-code-review) is an MIT agent for VS Code, JetBrains and the command line, and [Tabby](/power-local-llm/tabby-review) is a self-hosted completion server; none was tested here.',
          'What this page adds: what stays on your machine, what can still go out, what hardware the maker measured and what to check before you let an agent edit your code, in one place.',
        ],
        note: 'Read on 25 December 2026; these are the maker’s statements, not test results.',
      },
      overview: {
        id: 'what-is-inferpal',
        title: 'What Is Inferpal?',
        content: [
          '**Inferpal is a coding agent that lives in the menus of Visual Studio and VS Code: it can fix a build error, edit a selection, analyse a debugger stop, repair a failing test and draft a commit message, all against a model server you run.** Per its website, there is no account, no API key for your own server and no telemetry.',
          'The project is published on GitHub by EstaxNet under GPL-3.0, with the website at [inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/). The site calls it an independent open source project by EstaxNet and names no company address or country, so no headquarters is shown here.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**Inferpal installs as an extension from the Visual Studio or VS Code marketplace, or from a downloaded package.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Visual Studio',
            'How to get it': '[Visual Studio Marketplace listing](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) or the .vsix on the [Releases page](https://github.com/EstaxNet/Inferpal/releases/latest)',
          },
          {
            Option: 'VS Code',
            'How to get it': '[VS Code Marketplace listing](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode), Open VSX per the README, or a per-platform .vsix on the Releases page',
          },
          {
            Option: 'Other editors',
            'How to get it': 'Agent Client Protocol package per system from the Releases page, per the site',
          },
          {
            Option: 'Website',
            'How to get it': '[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/EstaxNet/Inferpal](https://github.com/EstaxNet/Inferpal)',
          },
          {
            Option: 'Checksums',
            'How to get it': 'SHA256SUMS.txt on each GitHub release, per the site',
          },
        ],
        note: 'Version reviewed: 1.9.4, released on 26 November 2026 per GitHub, the latest release at the time of checking. PromptQuorum did not verify any signature or checksum.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        itemHeadings: true,
        content: [
          '**You need a supported editor and a model server, plus enough graphics memory for the model you pick.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Editor',
            'What the sources say': 'Visual Studio 2026 or 2022 from 17.14, or VS Code on Windows, Linux and Apple silicon per the site; releases also list Intel macOS builds',
          },
          {
            Item: 'Model server',
            'What the sources say': 'Ollama, LM Studio, llama.cpp, vLLM or any OpenAI-compatible server, on this machine or on your network',
          },
          {
            Item: 'Graphics memory',
            'What the sources say': 'The maker measured from 8 GB up to 24 GB; below 8 GB nothing was measured',
          },
          {
            Item: 'Models',
            'What the sources say': 'Any model that supports tool calls works, per the README; the maker names Granite 4.2 8B, Gemma 4 12B and Qwen3.8 27B on its own bench',
          },
          {
            Item: 'API key',
            'What the sources say': 'Not needed for your own server; optional for an OpenAI-compatible endpoint that asks for one',
          },
          {
            Item: 'Price',
            'What the sources say': 'Free; no seat or token bill, per the site',
          },
        ],
        note: 'The task counts the maker publishes (for example 14 of 14 coding tasks for Granite 4.2 8B on an 8 GB card) are measurements on its own bench; PromptQuorum did not repeat them.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Each item comes from the website or the README; none was tested.**',
        ],
        items: [
          '**Approvals.** Every write, command and web call waits on a card; Enter allows and Esc denies, per the site.',
          '**Review and undo.** You see the diff before it writes, a copy of the old file is kept, and one click takes back a whole run, including what its commands changed in a git repository.',
          '**Debugger-aware test fixing.** The /tdd command reruns a failing test under a real debugger and feeds the exception, call stack and locals into the fix, in Visual Studio and VS Code.',
          '**Editor menus.** Fix with Inferpal on a build error, Edit with AI on a selection, Analyze on a debugger stop and Fix Failing Tests in Test Explorer.',
          '**Autocomplete and search.** Ghost-text completions as you type and a search that finds code by meaning and by name.',
          '**Project rules and MCP.** It reads AGENTS.md, CLAUDE.md and the Copilot, Cursor, Cline, Roo and Continue instruction files, and uses MCP servers through the same approvals.',
          '**Import.** The /import command reads a Continue or Roo Code configuration and shows what it will write before anything changes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the maker, your code goes to the model server you set and nowhere else, and there is no Inferpal server, no account and no telemetry.** The [README](https://github.com/EstaxNet/Inferpal#readme) says the model runs on a server you choose, on this computer or a machine you own.',
          '**A few things can still go out, and the maker lists them.** They are the MCP servers you add, a documentation site you index, a web search or a page the agent asks to read, and the name of a package it wants to add, checked on its public registry such as nuget.org, npm or PyPI; one setting turns that registry check off. If you point Inferpal at a hosted OpenAI-compatible endpoint, that provider sees what you send.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum did not inspect Inferpal’s network traffic. An agent that edits files and runs commands needs the same care as any tool with that access.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who cannot send code to a cloud assistant,** for example under NDA or an employer policy, and who can run a model server.',
          '**Visual Studio users,** where the site shows the fullest feature set, including the debugger step and the editor menus.',
          '**Teams with a shared GPU machine,** since the site says each editor can point at one shared model server.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Agent quality.** PromptQuorum ran no tasks, so how well Inferpal and the models it names do real work was not assessed; the maker’s task counts come from its own bench.',
          '**Approvals and undo.** The approval and undo design is the maker’s description; PromptQuorum did not test it, so try it on a disposable project first.',
          '**Speed and fit.** The maker’s speed and memory figures come from its own machines; none was measured here, and the site says frontier cloud models still go further.',
          '**Package signing.** PromptQuorum did not check how the extension packages are signed.',
          '**Platforms.** Ghost text and the debugger are in Visual Studio and VS Code only; other editors get a reduced set through the Agent Client Protocol.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'Tool',
          'License',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Cline](/power-local-llm/cline-review)',
            License: 'Apache 2.0',
            'Key difference': 'Autonomous coding agent for VS Code with file editing, per the directory entry',
          },
          {
            Tool: '[Kilo Code](/power-local-llm/kilo-code-review)',
            License: 'MIT',
            'Key difference': 'Model-agnostic coding agent for VS Code, JetBrains and the command line with local model support, per the directory entry',
          },
          {
            Tool: '[Tabby](/power-local-llm/tabby-review)',
            License: 'Apache 2.0',
            'Key difference': 'Self-hosted code completion server, per the directory entry',
          },
        ],
        note: 'Licences and descriptions come from the directory entries; none was tested against Inferpal. Inferpal is GPL-3.0.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Inferpal free?',
            a: 'Yes. It is GPL-3.0 and the site says there is no seat, token bill or plan. You pay for your own hardware and electricity, per the maker.',
          },
          {
            q: 'Can Inferpal work offline?',
            a: 'Per the maker, with a local model server the network can stay unplugged. Web search, page fetches and the package-name check do use the network when you allow them.',
          },
          {
            q: 'What does Inferpal need to run a local model?',
            a: 'A model server such as Ollama or LM Studio and a model. The maker measured cards from 8 GB to 24 GB of graphics memory, and the server can sit on another machine in your network.',
          },
          {
            q: 'Does Inferpal work in JetBrains or Neovim?',
            a: 'Per the site, through a separate Agent Client Protocol package, with plans, approvals and undo; ghost text and the debugger step stay in Visual Studio and VS Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Inferpal suits developers who want a coding agent in Visual Studio or VS Code that works against a model server they run, with every write behind an approval and an undo, and who have the graphics memory or a machine on their network to host a model. Treat the privacy claim as the maker’s: check the short list of things that can still leave your machine, keep the package-name check off if registry lookups are unwanted, and try the approvals and undo on a disposable project before you trust an agent with real code. If your code may go to a cloud service and you want no setup, the maker itself says a cloud assistant is the better choice.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Inferpal website](https://inferpal.estaxnet.fr/) — official site, features, install steps and questions.',
          '[Repository and README](https://github.com/EstaxNet/Inferpal#readme) — features, privacy posture and GPL-3.0 licence.',
          '[Providers guide](https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md) — Ollama, LM Studio and OpenAI-compatible servers.',
          '[Remote inference guide](https://github.com/EstaxNet/Inferpal/blob/main/docs/remote-inference.md) — using a model server on another machine.',
          '[Release v1.9.4](https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4) — release notes dated 26 November 2026 and the package list.',
          '[Visual Studio Marketplace listing](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) — extension for Visual Studio.',
          '[VS Code Marketplace listing](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) — extension for VS Code.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Cline](/power-local-llm/cline-review) — autonomous coding agent for VS Code',
          '[Kilo Code](/power-local-llm/kilo-code-review) — model-agnostic coding agent',
          '[Tabby](/power-local-llm/tabby-review) — self-hosted completion server',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Inferpal Review: Local Coding Agent for Visual Studio and VS Code',
      description: 'Inferpal review: free GPL-3.0 coding agent for Visual Studio and VS Code that uses your own Ollama or LM Studio. Per its site, no account or telemetry.',
      url: 'https://www.promptquorum.com/power-local-llm/inferpal-review',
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
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Inferpal',
          url: 'https://inferpal.estaxnet.fr/',
          operatingSystem: 'Visual Studio 2026/2022, VS Code (Windows, Linux, macOS)',
          license: 'GPL-3.0',
          softwareVersion: '1.9.4',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/inferpal-review',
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
          name: 'Inferpal Review',
          item: 'https://www.promptquorum.com/power-local-llm/inferpal-review',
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
    theme: 'Coding Assistants',
    title: 'Inferpal: lokaler Coding-Agent für Visual Studio und VS Code',
    seoTitle: 'Inferpal-Rezension: lokaler Coding-Agent für Visual Studio',
    intro: '[Inferpal](https://inferpal.estaxnet.fr/) ist ein kostenloser Coding-Agent unter GPL-3.0, der in Visual Studio und VS Code arbeitet und mit einem Modellserver spricht, den Sie selbst betreiben, etwa Ollama oder LM Studio. Laut Website gibt es kein Konto, keine Telemetrie und keinen Inferpal-Server, und jeder Schreibvorgang wartet auf Ihre Freigabe. Diese Rezension behandelt Version 1.9.4 vom 26. November 2026 und stützt sich auf die Projektwebsite, die README, zwei Dokumentationsseiten und das GitHub-Release, gelesen am 25. Dezember 2026; PromptQuorum hat sie weder installiert noch getestet.',
    metaDescription: 'Inferpal-Rezension: kostenloser GPL-3.0-Coding-Agent für Visual Studio und VS Code mit eigenem Ollama. Laut Website kein Konto, keine Telemetrie.',
    twitterDescription: 'Inferpal-Rezension: kostenloser GPL-3.0-Coding-Agent für Visual Studio und VS Code mit eigenem Modellserver. Laut Website ohne Konto, ohne Telemetrie, jeder Schreibvorgang fragt vorher.',
    audience: 'Entwickler, die einen Coding-Agenten in Visual Studio oder VS Code mit einem selbst betriebenen Modellserver wollen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'inferpal rezension',
    targetKeywords: [
      'inferpal rezension',
      'inferpal',
      'inferpal visual studio',
      'lokaler ki coding agent visual studio',
      'lokaler coding agent vs code ollama',
      'inferpal ollama',
    ],
    current_models_mentioned: [
      'Granite 4.2 8B',
      'Gemma 4 12B',
      'Qwen3.8 27B',
    ],
    current_hardware_mentioned: [
      '8 GB graphics memory',
    ],
    leadAnswerBlock: '**Inferpal ist ein kostenloser Open-Source-Coding-Agent für Visual Studio und VS Code, der laut Hersteller Ihren Code nur an einen Modellserver schickt, den Sie einrichten, etwa Ollama, LM Studio, llama.cpp oder vLLM.** **Zu bedenken: Er braucht einen Modellserver und eine leistungsfähige Grafikkarte oder einen Rechner im Netzwerk, und die Benchmark-Ergebnisse auf der Website stammen vom Hersteller selbst.**',
    quickAnswerTop: {
      de: {
        question: 'Schickt Inferpal meinen Code an einen Cloud-Dienst?',
        answer: 'Laut Hersteller nein. Inferpal spricht mit dem Modellserver, auf den Sie es richten, auf Ihrem Rechner oder in Ihrem Netzwerk; es gibt keinen Inferpal-Server und kein Konto. Einiges kann dennoch hinausgehen, wenn Sie es einrichten oder freigeben: MCP-Server, die Sie hinzufügen, eine Websuche oder ein Seitenabruf, nach dem der Agent fragt, und der Name eines Pakets, das er hinzufügen will und das in einer öffentlichen Registry geprüft wird.',
        bullets: [
          'Lizenz GPL-3.0 und kostenlos; Sie zahlen für Ihre eigene Hardware und den Strom.',
          'Läuft in Visual Studio 2026 und 2022 sowie in VS Code; andere Editoren nutzen ein separates Paket für das Agent Client Protocol.',
          'Braucht einen Modellserver wie Ollama oder LM Studio, den Sie selbst installieren.',
          'Neuestes Release: 1.9.4 vom 26. November 2026.',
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
        label: 'Vor der Installation von Inferpal',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Inferpal?',
        anchor: 'what-is-inferpal',
      },
      {
        label: 'Bezug und Download',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Konkurrenten und Alternativen',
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
            text: 'Inferpal ist ein kostenloser Coding-Agent unter GPL-3.0 für Visual Studio und VS Code, der mit einem selbst betriebenen Modellserver wie Ollama oder LM Studio arbeitet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die Erweiterung, richten sie auf Ihren eigenen Modellserver, und sie plant, bearbeitet, baut und debuggt in Ihrem Editor; jeder Schreibvorgang, Befehl und Webzugriff wartet auf Ihre Freigabe, und jeder Lauf lässt sich rückgängig machen.',
          },
        ],
        items: [
          'Preis: kostenlos unter GPL-3.0; Kosten entstehen für Ihre eigene Hardware und den Strom.',
          'Plattform: Visual Studio 2026 und 2022 (ab 17.14) sowie VS Code unter Windows, Linux und macOS; andere Editoren über ein separates Paket.',
          'Lokal oder Cloud: Laut Hersteller geht Ihr Code nur an den Modellserver, den Sie festlegen; einen Inferpal-Server gibt es nicht.',
          'Kontrolle: Laut Website wartet jeder Schreibvorgang auf eine Allow-Karte, und ein Klick nimmt einen ganzen Lauf zurück.',
          'Pflege: Release 1.9.4 ist auf den 26. November 2026 datiert, daher gilt keine Warnung vor einem veralteten Projekt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Auf Grundlage öffentlicher Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat Inferpal nicht ausgeführt, daher ist nicht bewertet, wie gut es funktioniert.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Inferpal',
        content: '**Prüfen Sie vier Dinge, bevor Sie Inferpal installieren: dass Sie einen eigenen Modellserver brauchen, welche Hardware das erfordert, welche Funktionen nur in Visual Studio und VS Code existieren und was Ihren Rechner trotzdem verlassen kann.**',
        items: [
          'Zuerst wichtig: Inferpal ist der Agent, nicht das Modell. Laut den [Einstiegsschritten auf der Website](https://inferpal.estaxnet.fr/) installieren Sie vor dem ersten Start Ollama oder LM Studio und laden ein Modell; unter Windows kann die Erweiterung Ollama für Sie installieren.',
          'Hardware: Die eigene Testbatterie des Herstellers hat nichts unter 8 GB Grafikspeicher gemessen und empfiehlt nichts über 24 GB, weil es sich nicht prüfen ließ. Der Server kann auch auf einem anderen Rechner im Netzwerk laufen.',
          'Vorsicht: Es führt Befehle aus und bearbeitet Dateien. Laut Website wartet jeder Schreibvorgang, Befehl und Webzugriff auf Freigabe, ein geklontes Repository kann Ihre Regeln verschärfen, aber nie etwas für Sie freigeben, und die Software steht unter GPL-3.0.',
          'Grenzen: Ghost-Text-Vervollständigung und der Debugger-Schritt gibt es nur in Visual Studio und VS Code; Editoren wie Zed, JetBrains-IDEs, Qt Creator, Neovim und Emacs bekommen den Agenten laut Website über das Agent Client Protocol.',
          'Alternativen: [Cline](/de/power-local-llm/cline-review) ist ein Coding-Agent unter Apache 2.0 für VS Code, [Kilo Code](/de/power-local-llm/kilo-code-review) ein MIT-Agent für VS Code, JetBrains und die Kommandozeile und [Tabby](/de/power-local-llm/tabby-review) ein selbst gehosteter Vervollständigungsserver; keines wurde hier getestet.',
          'Was diese Seite ergänzt: was auf Ihrem Rechner bleibt, was trotzdem hinausgehen kann, welche Hardware der Hersteller gemessen hat und was Sie prüfen sollten, bevor ein Agent Ihren Code ändert, an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; es sind Aussagen des Herstellers, keine Testergebnisse.',
      },
      overview: {
        id: 'what-is-inferpal',
        title: 'Was ist Inferpal?',
        content: [
          '**Inferpal ist ein Coding-Agent in den Menüs von Visual Studio und VS Code: Er kann einen Build-Fehler beheben, eine Auswahl bearbeiten, einen Debugger-Halt analysieren, einen fehlgeschlagenen Test reparieren und eine Commit-Nachricht entwerfen, jeweils gegen einen Modellserver, den Sie betreiben.** Laut Website gibt es kein Konto, keinen API-Schlüssel für Ihren eigenen Server und keine Telemetrie.',
          'Das Projekt wird von EstaxNet unter GPL-3.0 auf GitHub veröffentlicht, die Website ist [inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/). Die Seite nennt es ein unabhängiges Open-Source-Projekt von EstaxNet und nennt weder Firmenanschrift noch Land, daher wird hier kein Firmensitz angezeigt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Download',
        itemHeadings: true,
        content: [
          '**Inferpal wird als Erweiterung aus dem Marketplace von Visual Studio oder VS Code oder aus einem heruntergeladenen Paket installiert.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'Visual Studio',
            'So erhalten Sie es': '[Eintrag im Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) oder die .vsix auf der [Releases-Seite](https://github.com/EstaxNet/Inferpal/releases/latest)',
          },
          {
            Weg: 'VS Code',
            'So erhalten Sie es': '[Eintrag im VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode), laut README Open VSX, oder eine .vsix je Plattform auf der Releases-Seite',
          },
          {
            Weg: 'Andere Editoren',
            'So erhalten Sie es': 'Laut Website ein Agent-Client-Protocol-Paket je System von der Releases-Seite',
          },
          {
            Weg: 'Website',
            'So erhalten Sie es': '[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)',
          },
          {
            Weg: 'Quellcode',
            'So erhalten Sie es': '[github.com/EstaxNet/Inferpal](https://github.com/EstaxNet/Inferpal)',
          },
          {
            Weg: 'Prüfsummen',
            'So erhalten Sie es': 'Laut Website SHA256SUMS.txt bei jedem GitHub-Release',
          },
        ],
        note: 'Geprüfte Version: 1.9.4, laut GitHub am 26. November 2026 veröffentlicht, zum Zeitpunkt der Prüfung das neueste Release. PromptQuorum hat keine Signatur und keine Prüfsumme verifiziert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Sie brauchen einen unterstützten Editor und einen Modellserver sowie genug Grafikspeicher für das gewählte Modell.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Editor',
            'Laut Quellen': 'Visual Studio 2026 oder 2022 ab 17.14 oder VS Code unter Windows, Linux und Apple Silicon laut Website; die Releases führen auch macOS-Builds für Intel auf',
          },
          {
            Punkt: 'Modellserver',
            'Laut Quellen': 'Ollama, LM Studio, llama.cpp, vLLM oder ein beliebiger OpenAI-kompatibler Server, auf diesem Rechner oder in Ihrem Netzwerk',
          },
          {
            Punkt: 'Grafikspeicher',
            'Laut Quellen': 'Der Hersteller hat von 8 GB bis 24 GB gemessen; unter 8 GB wurde nichts gemessen',
          },
          {
            Punkt: 'Modelle',
            'Laut Quellen': 'Laut README funktioniert jedes Modell mit Tool-Aufrufen; der Hersteller nennt auf seinem eigenen Bench Granite 4.2 8B, Gemma 4 12B und Qwen3.8 27B',
          },
          {
            Punkt: 'API-Schlüssel',
            'Laut Quellen': 'Für Ihren eigenen Server nicht nötig; optional für einen OpenAI-kompatiblen Endpunkt, der einen verlangt',
          },
          {
            Punkt: 'Preis',
            'Laut Quellen': 'Kostenlos; laut Website keine Sitzplatz- oder Token-Rechnung',
          },
        ],
        note: 'Die Aufgabenzahlen des Herstellers (zum Beispiel 14 von 14 Coding-Aufgaben für Granite 4.2 8B auf einer 8-GB-Karte) sind Messungen auf seinem eigenen Bench; PromptQuorum hat sie nicht wiederholt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt von der Website oder der README; nichts wurde getestet.**',
        ],
        items: [
          '**Freigaben.** Jeder Schreibvorgang, Befehl und Webzugriff wartet auf eine Karte; Enter erlaubt, Esc verweigert, laut Website.',
          '**Prüfen und Rückgängig.** Sie sehen den Diff vor dem Schreiben, eine Kopie der alten Datei bleibt erhalten, und ein Klick nimmt einen ganzen Lauf zurück, in einem Git-Repository auch das, was seine Befehle geändert haben.',
          '**Debugger-gestützte Testreparatur.** Der Befehl /tdd führt einen fehlgeschlagenen Test erneut unter einem echten Debugger aus und speist Ausnahme, Aufrufliste und lokale Werte in die Korrektur ein, in Visual Studio und VS Code.',
          '**Editor-Menüs.** Fix with Inferpal bei einem Build-Fehler, Edit with AI bei einer Auswahl, Analyze bei einem Debugger-Halt und Fix Failing Tests im Test-Explorer.',
          '**Autovervollständigung und Suche.** Ghost-Text-Vorschläge beim Tippen und eine Suche, die Code nach Bedeutung und Namen findet.',
          '**Projektregeln und MCP.** Es liest AGENTS.md, CLAUDE.md und die Anweisungsdateien von Copilot, Cursor, Cline, Roo und Continue und nutzt MCP-Server über dieselben Freigaben.',
          '**Import.** Der Befehl /import liest eine Continue- oder Roo-Code-Konfiguration und zeigt, was er schreiben wird, bevor sich etwas ändert.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Hersteller geht Ihr Code nur an den von Ihnen festgelegten Modellserver, und es gibt keinen Inferpal-Server, kein Konto und keine Telemetrie.** Die [README](https://github.com/EstaxNet/Inferpal#readme) sagt, das Modell laufe auf einem Server Ihrer Wahl, auf diesem Rechner oder einer Maschine, die Ihnen gehört.',
          '**Einiges kann dennoch hinausgehen, und der Hersteller listet es auf.** Das sind die MCP-Server, die Sie hinzufügen, eine Dokumentationsseite, die Sie indexieren, eine Websuche oder eine Seite, die der Agent lesen will, und der Name eines Pakets, das er hinzufügen will und das in seiner öffentlichen Registry wie nuget.org, npm oder PyPI geprüft wird; eine Einstellung schaltet diese Registry-Prüfung ab. Richten Sie Inferpal auf einen gehosteten OpenAI-kompatiblen Endpunkt, sieht dieser Anbieter, was Sie senden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Auditergebnisse. PromptQuorum hat den Netzwerkverkehr von Inferpal nicht untersucht. Ein Agent, der Dateien ändert und Befehle ausführt, braucht dieselbe Sorgfalt wie jedes Werkzeug mit solchem Zugriff.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Entwickler, die Code nicht an einen Cloud-Assistenten schicken dürfen,** etwa unter NDA oder einer Richtlinie des Arbeitgebers, und einen Modellserver betreiben können.',
          '**Visual-Studio-Nutzer,** bei denen die Website den größten Funktionsumfang zeigt, einschließlich Debugger-Schritt und Editor-Menüs.',
          '**Teams mit einem gemeinsamen GPU-Rechner,** denn laut Website kann jeder Editor auf einen geteilten Modellserver zeigen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Qualität des Agenten.** PromptQuorum hat keine Aufgaben ausgeführt, daher ist nicht bewertet, wie gut Inferpal und die genannten Modelle echte Arbeit erledigen; die Aufgabenzahlen des Herstellers stammen von seinem eigenen Bench.',
          '**Freigaben und Rückgängig.** Freigabe- und Rückgängig-Konzept sind die Beschreibung des Herstellers; PromptQuorum hat sie nicht getestet, probieren Sie sie daher zuerst an einem Wegwerfprojekt aus.',
          '**Tempo und Passung.** Die Geschwindigkeits- und Speicherwerte des Herstellers stammen von seinen eigenen Rechnern; keiner wurde hier gemessen, und laut Website gehen Cloud-Spitzenmodelle weiterhin weiter.',
          '**Paketsignierung.** PromptQuorum hat nicht geprüft, wie die Erweiterungspakete signiert sind.',
          '**Plattformen.** Ghost-Text und Debugger gibt es nur in Visual Studio und VS Code; andere Editoren erhalten über das Agent Client Protocol einen reduzierten Umfang.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: [
          'Tool',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            Tool: '[Cline](/de/power-local-llm/cline-review)',
            Lizenz: 'Apache 2.0',
            'Wichtigster Unterschied': 'Autonomer Coding-Agent für VS Code mit Dateibearbeitung, laut Verzeichniseintrag',
          },
          {
            Tool: '[Kilo Code](/de/power-local-llm/kilo-code-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Modellunabhängiger Coding-Agent für VS Code, JetBrains und die Kommandozeile mit Unterstützung für lokale Modelle, laut Verzeichniseintrag',
          },
          {
            Tool: '[Tabby](/de/power-local-llm/tabby-review)',
            Lizenz: 'Apache 2.0',
            'Wichtigster Unterschied': 'Selbst gehosteter Server für Code-Vervollständigung, laut Verzeichniseintrag',
          },
        ],
        note: 'Lizenzen und Beschreibungen stammen aus den Verzeichniseinträgen; keines wurde gegen Inferpal getestet. Inferpal steht unter GPL-3.0.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Inferpal kostenlos?',
            a: 'Ja. Es steht unter GPL-3.0, und laut Website gibt es keine Platz-, Token- oder Tarifrechnung. Sie zahlen für Ihre eigene Hardware und den Strom, laut Hersteller.',
          },
          {
            q: 'Kann Inferpal offline arbeiten?',
            a: 'Laut Hersteller kann das Netzwerk mit einem lokalen Modellserver getrennt bleiben. Websuche, Seitenabrufe und die Paketnamen-Prüfung nutzen das Netzwerk, wenn Sie sie erlauben.',
          },
          {
            q: 'Was braucht Inferpal, um ein lokales Modell zu nutzen?',
            a: 'Einen Modellserver wie Ollama oder LM Studio und ein Modell. Der Hersteller hat Karten von 8 GB bis 24 GB Grafikspeicher gemessen, und der Server kann auf einem anderen Rechner im Netzwerk stehen.',
          },
          {
            q: 'Funktioniert Inferpal in JetBrains oder Neovim?',
            a: 'Laut Website über ein separates Agent-Client-Protocol-Paket, mit Plänen, Freigaben und Rückgängig; Ghost-Text und der Debugger-Schritt bleiben in Visual Studio und VS Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Inferpal passt zu Entwicklern, die in Visual Studio oder VS Code einen Coding-Agenten gegen einen selbst betriebenen Modellserver wollen, mit jedem Schreibvorgang hinter einer Freigabe und einem Rückgängig, und die den Grafikspeicher oder einen Rechner im Netzwerk haben, um ein Modell zu hosten. Betrachten Sie die Datenschutzaussage als die des Herstellers: Prüfen Sie die kurze Liste dessen, was Ihren Rechner trotzdem verlassen kann, lassen Sie die Paketnamen-Prüfung aus, wenn Registry-Abfragen unerwünscht sind, und probieren Sie Freigaben und Rückgängig an einem Wegwerfprojekt aus, bevor Sie einem Agenten echten Code anvertrauen. Darf Ihr Code an einen Cloud-Dienst gehen und wollen Sie keine Einrichtung, sagt der Hersteller selbst, dass ein Cloud-Assistent die bessere Wahl ist.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Inferpal-Website](https://inferpal.estaxnet.fr/) — offizielle Seite, Funktionen, Installationsschritte und Fragen.',
          '[Repository und README](https://github.com/EstaxNet/Inferpal#readme) — Funktionen, Datenschutzhaltung und GPL-3.0-Lizenz.',
          '[Anbieter-Anleitung](https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md) — Ollama, LM Studio und OpenAI-kompatible Server.',
          '[Anleitung für Remote-Inferenz](https://github.com/EstaxNet/Inferpal/blob/main/docs/remote-inference.md) — ein Modellserver auf einem anderen Rechner.',
          '[Release v1.9.4](https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4) — Versionshinweise vom 26. November 2026 und Paketliste.',
          '[Eintrag im Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) — Erweiterung für Visual Studio.',
          '[Eintrag im VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) — Erweiterung für VS Code.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Cline](/de/power-local-llm/cline-review) — autonomer Coding-Agent für VS Code',
          '[Kilo Code](/de/power-local-llm/kilo-code-review) — modellunabhängiger Coding-Agent',
          '[Tabby](/de/power-local-llm/tabby-review) — selbst gehosteter Vervollständigungsserver',
          '[Verzeichnis für Software für lokale KI](/de/directory) — der vollständige Katalog der Werkzeuge für lokale KI.',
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
    theme: 'Coding Assistants',
    title: 'Avis Inferpal : agent de code local pour Visual Studio et VS Code',
    seoTitle: 'Avis Inferpal : agent de code local pour Visual Studio',
    intro: '[Inferpal](https://inferpal.estaxnet.fr/) est un agent de code gratuit sous licence GPL-3.0 qui travaille dans Visual Studio et VS Code et dialogue avec un serveur de modèles que vous exploitez vous-même, comme Ollama ou LM Studio. Selon son site, il n’y a ni compte, ni télémétrie, ni serveur Inferpal, et chaque écriture attend votre approbation. Cet avis porte sur la version 1.9.4 du 26 novembre 2026 et s’appuie sur le site du projet, son README, deux pages de documentation et la version GitHub, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Avis Inferpal : agent de code gratuit GPL-3.0 pour Visual Studio et VS Code avec votre Ollama ou LM Studio. Selon son site, sans compte ni télémétrie.',
    twitterDescription: 'Avis Inferpal : agent de code gratuit GPL-3.0 pour Visual Studio et VS Code sur votre propre serveur de modèles. Selon son site, sans compte ni télémétrie, chaque écriture demande d’abord.',
    audience: 'Développeurs qui veulent un agent de code dans Visual Studio ou VS Code avec un serveur de modèles qu’ils exploitent eux-mêmes.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis inferpal',
    targetKeywords: [
      'avis inferpal',
      'inferpal',
      'inferpal visual studio',
      'agent de code ia local visual studio',
      'agent de code local vs code ollama',
      'inferpal ollama',
    ],
    current_models_mentioned: [
      'Granite 4.2 8B',
      'Gemma 4 12B',
      'Qwen3.8 27B',
    ],
    current_hardware_mentioned: [
      '8 GB graphics memory',
    ],
    leadAnswerBlock: '**Inferpal est un agent de code gratuit et open source pour Visual Studio et VS Code qui, selon l’éditeur, n’envoie votre code qu’à un serveur de modèles que vous configurez, comme Ollama, LM Studio, llama.cpp ou vLLM.** **Ce qu’il faut peser : il exige un serveur de modèles et une carte graphique capable, ou une machine sur votre réseau, et les résultats de benchmark du site sont ceux de l’éditeur.**',
    quickAnswerTop: {
      fr: {
        question: 'Inferpal envoie-t-il mon code à un service cloud ?',
        answer: 'Selon l’éditeur, non. Inferpal dialogue avec le serveur de modèles que vous désignez, sur votre machine ou votre réseau, sans serveur Inferpal ni compte. Certaines choses peuvent tout de même sortir quand vous les configurez ou les approuvez : les serveurs MCP que vous ajoutez, une recherche web ou une lecture de page dont l’agent demande l’accord, et le nom d’un paquet qu’il veut ajouter, vérifié sur un registre public.',
        bullets: [
          'Licence GPL-3.0 et gratuit ; vous payez votre propre matériel et votre électricité.',
          'Fonctionne dans Visual Studio 2026 et 2022 et dans VS Code ; les autres éditeurs passent par un paquet Agent Client Protocol distinct.',
          'Exige un serveur de modèles comme Ollama ou LM Studio, à installer vous-même.',
          'Dernière version : 1.9.4 du 26 novembre 2026.',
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
        label: 'Avant d’installer Inferpal',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Inferpal ?',
        anchor: 'what-is-inferpal',
      },
      {
        label: 'Obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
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
        label: 'À qui il convient',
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
            text: 'Inferpal est un agent de code gratuit sous GPL-3.0 pour Visual Studio et VS Code qui travaille avec un serveur de modèles que vous exploitez, comme Ollama ou LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’extension, la pointez vers votre propre serveur de modèles, et elle planifie, modifie, compile et débogue dans votre éditeur ; chaque écriture, commande et accès web attend votre approbation, et chaque exécution peut être annulée.',
          },
        ],
        items: [
          'Prix : gratuit sous GPL-3.0 ; le coût, c’est votre matériel et votre électricité.',
          'Plateforme : Visual Studio 2026 et 2022 (à partir de 17.14) et VS Code sous Windows, Linux et macOS ; autres éditeurs via un paquet distinct.',
          'Local ou cloud : selon l’éditeur, votre code ne va qu’au serveur de modèles que vous définissez ; il n’y a pas de serveur Inferpal.',
          'Contrôle : selon le site, chaque écriture attend une carte Allow, et un clic annule toute une exécution.',
          'Maintenance : la version 1.9.4 est datée du 26 novembre 2026, donc aucun avertissement de projet délaissé ne s’applique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après des sources publiques lues le 25 décembre 2026. PromptQuorum n’a pas exécuté Inferpal, donc la qualité de son fonctionnement n’est pas évaluée.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Inferpal',
        content: '**Vérifiez quatre points avant d’installer Inferpal : qu’il vous faut votre propre serveur de modèles, le matériel que cela demande, les fonctions réservées à Visual Studio et VS Code, et ce qui peut tout de même quitter votre machine.**',
        items: [
          'À savoir d’abord : Inferpal est l’agent, pas le modèle. Selon les [étapes de démarrage du site](https://inferpal.estaxnet.fr/), vous installez Ollama ou LM Studio et téléchargez un modèle avant le premier lancement ; sous Windows, l’extension peut installer Ollama pour vous.',
          'Matériel : la batterie de tests de l’éditeur n’a rien mesuré sous 8 Go de mémoire graphique et ne recommande rien au-delà de 24 Go, faute de vérification. Le serveur peut aussi tourner sur une autre machine de votre réseau.',
          'Prudence : il exécute des commandes et modifie des fichiers. Selon le site, chaque écriture, commande et accès web attend une approbation, un dépôt cloné peut durcir vos règles mais jamais rien approuver à votre place, et le logiciel est sous licence GPL-3.0.',
          'Limites : la complétion en texte fantôme et l’étape du débogueur n’existent que dans Visual Studio et VS Code ; Zed, les IDE JetBrains, Qt Creator, Neovim et Emacs reçoivent l’agent via l’Agent Client Protocol, selon le site.',
          'Alternatives : [Cline](/fr/power-local-llm/cline-review) est un agent de code Apache 2.0 pour VS Code, [Kilo Code](/fr/power-local-llm/kilo-code-review) un agent MIT pour VS Code, JetBrains et la ligne de commande, et [Tabby](/fr/power-local-llm/tabby-review) un serveur de complétion auto-hébergé ; aucun n’a été testé ici.',
          'Ce que cette page apporte : ce qui reste sur votre machine, ce qui peut tout de même sortir, le matériel mesuré par l’éditeur et ce qu’il faut vérifier avant de laisser un agent modifier votre code, au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; ce sont des déclarations de l’éditeur, pas des résultats de test.',
      },
      overview: {
        id: 'what-is-inferpal',
        title: 'Qu’est-ce que Inferpal ?',
        content: [
          '**Inferpal est un agent de code qui vit dans les menus de Visual Studio et VS Code : il peut corriger une erreur de compilation, modifier une sélection, analyser un arrêt du débogueur, réparer un test en échec et rédiger un message de commit, le tout face à un serveur de modèles que vous exploitez.** Selon son site, il n’y a ni compte, ni clé d’API pour votre propre serveur, ni télémétrie.',
          'Le projet est publié sur GitHub par EstaxNet sous GPL-3.0, avec le site [inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/). Le site le présente comme un projet open source indépendant d’EstaxNet et ne donne ni adresse d’entreprise ni pays, donc aucun siège n’est indiqué ici.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        itemHeadings: true,
        content: [
          '**Inferpal s’installe comme extension depuis le Marketplace de Visual Studio ou de VS Code, ou depuis un paquet téléchargé.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Visual Studio',
            'Comment l’obtenir': '[Fiche du Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) ou le .vsix de la [page des versions](https://github.com/EstaxNet/Inferpal/releases/latest)',
          },
          {
            Option: 'VS Code',
            'Comment l’obtenir': '[Fiche du VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode), Open VSX selon le README, ou un .vsix par plateforme sur la page des versions',
          },
          {
            Option: 'Autres éditeurs',
            'Comment l’obtenir': 'Selon le site, un paquet Agent Client Protocol par système sur la page des versions',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/EstaxNet/Inferpal](https://github.com/EstaxNet/Inferpal)',
          },
          {
            Option: 'Sommes de contrôle',
            'Comment l’obtenir': 'Selon le site, SHA256SUMS.txt dans chaque version GitHub',
          },
        ],
        note: 'Version examinée : 1.9.4, publiée le 26 novembre 2026 selon GitHub, la plus récente au moment de la vérification. PromptQuorum n’a vérifié ni signature ni somme de contrôle.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Il vous faut un éditeur pris en charge et un serveur de modèles, avec assez de mémoire graphique pour le modèle choisi.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Éditeur',
            'Selon les sources': 'Visual Studio 2026 ou 2022 à partir de 17.14, ou VS Code sous Windows, Linux et Apple silicon selon le site ; les versions listent aussi des builds macOS Intel',
          },
          {
            'Élément': 'Serveur de modèles',
            'Selon les sources': 'Ollama, LM Studio, llama.cpp, vLLM ou tout serveur compatible OpenAI, sur cette machine ou sur votre réseau',
          },
          {
            'Élément': 'Mémoire graphique',
            'Selon les sources': 'L’éditeur a mesuré de 8 Go à 24 Go ; rien n’a été mesuré sous 8 Go',
          },
          {
            'Élément': 'Modèles',
            'Selon les sources': 'Selon le README, tout modèle qui appelle des outils convient ; l’éditeur cite Granite 4.2 8B, Gemma 4 12B et Qwen3.8 27B sur son propre banc',
          },
          {
            'Élément': 'Clé d’API',
            'Selon les sources': 'Inutile pour votre propre serveur ; facultative pour un point d’accès compatible OpenAI qui en demande une',
          },
          {
            'Élément': 'Prix',
            'Selon les sources': 'Gratuit ; ni siège ni facture de jetons, selon le site',
          },
        ],
        note: 'Les nombres de tâches publiés par l’éditeur (par exemple 14 sur 14 tâches de code pour Granite 4.2 8B sur une carte de 8 Go) sont des mesures sur son propre banc ; PromptQuorum ne les a pas reproduites.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point vient du site ou du README ; rien n’a été testé.**',
        ],
        items: [
          '**Approbations.** Chaque écriture, commande et accès web attend une carte ; Entrée autorise et Échap refuse, selon le site.',
          '**Revue et annulation.** Vous voyez le diff avant l’écriture, une copie de l’ancien fichier est conservée, et un clic annule toute une exécution, y compris ce que ses commandes ont changé dans un dépôt git.',
          '**Correction de tests avec débogueur.** La commande /tdd relance un test en échec sous un vrai débogueur et injecte l’exception, la pile d’appels et les valeurs locales dans la correction, dans Visual Studio et VS Code.',
          '**Menus de l’éditeur.** Fix with Inferpal sur une erreur de compilation, Edit with AI sur une sélection, Analyze sur un arrêt du débogueur et Fix Failing Tests dans l’explorateur de tests.',
          '**Complétion et recherche.** Complétions en texte fantôme pendant la frappe et une recherche qui trouve le code par sens et par nom.',
          '**Règles de projet et MCP.** Il lit AGENTS.md, CLAUDE.md et les fichiers d’instructions de Copilot, Cursor, Cline, Roo et Continue, et utilise les serveurs MCP via les mêmes approbations.',
          '**Import.** La commande /import lit une configuration Continue ou Roo Code et montre ce qu’elle va écrire avant tout changement.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon l’éditeur, votre code ne va qu’au serveur de modèles que vous définissez, et il n’y a ni serveur Inferpal, ni compte, ni télémétrie.** Le [README](https://github.com/EstaxNet/Inferpal#readme) indique que le modèle tourne sur un serveur de votre choix, sur cet ordinateur ou une machine qui vous appartient.',
          '**Certaines choses peuvent tout de même sortir, et l’éditeur les énumère.** Ce sont les serveurs MCP que vous ajoutez, un site de documentation que vous indexez, une recherche web ou une page que l’agent demande à lire, et le nom d’un paquet qu’il veut ajouter, vérifié sur son registre public comme nuget.org, npm ou PyPI ; un réglage désactive cette vérification. Si vous pointez Inferpal vers un point d’accès compatible OpenAI hébergé, ce fournisseur voit ce que vous envoyez.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau d’Inferpal. Un agent qui modifie des fichiers et exécute des commandes exige la même prudence que tout outil disposant de cet accès.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Les développeurs qui ne peuvent pas envoyer leur code à un assistant cloud,** par exemple sous NDA ou selon une politique de l’employeur, et qui peuvent exploiter un serveur de modèles.',
          '**Les utilisateurs de Visual Studio,** où le site montre l’ensemble de fonctions le plus complet, avec l’étape du débogueur et les menus de l’éditeur.',
          '**Les équipes avec une machine GPU partagée,** car selon le site chaque éditeur peut pointer vers un même serveur de modèles.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité de l’agent.** PromptQuorum n’a exécuté aucune tâche, donc la qualité du travail réel d’Inferpal et des modèles cités n’a pas été évaluée ; les nombres de tâches de l’éditeur viennent de son propre banc.',
          '**Approbations et annulation.** Le principe d’approbation et d’annulation est la description de l’éditeur ; PromptQuorum ne l’a pas testé, essayez-le d’abord sur un projet jetable.',
          '**Vitesse et adéquation.** Les chiffres de vitesse et de mémoire de l’éditeur viennent de ses propres machines ; aucun n’a été mesuré ici, et selon le site les modèles cloud de pointe vont encore plus loin.',
          '**Signature des paquets.** PromptQuorum n’a pas vérifié comment les paquets d’extension sont signés.',
          '**Plateformes.** Le texte fantôme et le débogueur n’existent que dans Visual Studio et VS Code ; les autres éditeurs reçoivent un ensemble réduit via l’Agent Client Protocol.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Outil',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[Cline](/fr/power-local-llm/cline-review)',
            Licence: 'Apache 2.0',
            'Différence principale': 'Agent de code autonome pour VS Code avec modification de fichiers, selon la fiche de l’annuaire',
          },
          {
            Outil: '[Kilo Code](/fr/power-local-llm/kilo-code-review)',
            Licence: 'MIT',
            'Différence principale': 'Agent de code indépendant du modèle pour VS Code, JetBrains et la ligne de commande avec prise en charge des modèles locaux, selon la fiche de l’annuaire',
          },
          {
            Outil: '[Tabby](/fr/power-local-llm/tabby-review)',
            Licence: 'Apache 2.0',
            'Différence principale': 'Serveur de complétion de code auto-hébergé, selon la fiche de l’annuaire',
          },
        ],
        note: 'Licences et descriptions tirées des fiches de l’annuaire ; aucun n’a été testé face à Inferpal. Inferpal est sous GPL-3.0.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Inferpal est-il gratuit ?',
            a: 'Oui. Il est sous GPL-3.0 et, selon le site, il n’y a ni siège, ni facture de jetons, ni forfait. Vous payez votre propre matériel et votre électricité, selon l’éditeur.',
          },
          {
            q: 'Inferpal peut-il fonctionner hors ligne ?',
            a: 'Selon l’éditeur, avec un serveur de modèles local, le réseau peut rester débranché. La recherche web, la lecture de pages et la vérification des noms de paquets utilisent le réseau quand vous les autorisez.',
          },
          {
            q: 'De quoi Inferpal a-t-il besoin pour utiliser un modèle local ?',
            a: 'D’un serveur de modèles comme Ollama ou LM Studio et d’un modèle. L’éditeur a mesuré des cartes de 8 Go à 24 Go de mémoire graphique, et le serveur peut se trouver sur une autre machine de votre réseau.',
          },
          {
            q: 'Inferpal fonctionne-t-il dans JetBrains ou Neovim ?',
            a: 'Selon le site, via un paquet Agent Client Protocol distinct, avec plans, approbations et annulation ; le texte fantôme et l’étape du débogueur restent dans Visual Studio et VS Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Inferpal convient aux développeurs qui veulent dans Visual Studio ou VS Code un agent de code face à un serveur de modèles qu’ils exploitent, chaque écriture étant soumise à approbation et annulable, et qui disposent de la mémoire graphique ou d’une machine sur leur réseau pour héberger un modèle. Prenez l’affirmation sur la confidentialité comme celle de l’éditeur : vérifiez la courte liste de ce qui peut tout de même quitter votre machine, laissez la vérification des noms de paquets désactivée si les requêtes de registre sont indésirables, et essayez approbations et annulation sur un projet jetable avant de confier du vrai code à un agent. Si votre code peut aller vers un service cloud et que vous ne voulez aucune configuration, l’éditeur dit lui-même qu’un assistant cloud est le meilleur choix.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’Inferpal](https://inferpal.estaxnet.fr/) — site officiel, fonctions, étapes d’installation et questions.',
          '[Dépôt et README](https://github.com/EstaxNet/Inferpal#readme) — fonctions, posture de confidentialité et licence GPL-3.0.',
          '[Guide des fournisseurs](https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md) — Ollama, LM Studio et serveurs compatibles OpenAI.',
          '[Guide de l’inférence distante](https://github.com/EstaxNet/Inferpal/blob/main/docs/remote-inference.md) — utiliser un serveur de modèles sur une autre machine.',
          '[Version v1.9.4](https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4) — notes de version du 26 novembre 2026 et liste des paquets.',
          '[Fiche du Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) — extension pour Visual Studio.',
          '[Fiche du VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) — extension pour VS Code.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Cline](/fr/power-local-llm/cline-review) — agent de code autonome pour VS Code',
          '[Kilo Code](/fr/power-local-llm/kilo-code-review) — agent de code indépendant du modèle',
          '[Tabby](/fr/power-local-llm/tabby-review) — serveur de complétion auto-hébergé',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Coding Assistants',
    title: 'Reseña de Inferpal: agente de código local para Visual Studio y VS Code',
    seoTitle: 'Reseña de Inferpal: agente de código local para VS Code',
    intro: '[Inferpal](https://inferpal.estaxnet.fr/) es un agente de código gratuito con licencia GPL-3.0 que trabaja dentro de Visual Studio y VS Code y habla con un servidor de modelos que tú mismo ejecutas, como Ollama o LM Studio. Según su sitio web, no hay cuenta, telemetría ni servidor de Inferpal, y cada escritura espera tu aprobación. Esta reseña cubre la versión 1.9.4, publicada el 26 de noviembre de 2026, y se basa en el sitio del proyecto, su README, dos páginas de documentación y la versión de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Reseña de Inferpal: agente de código gratuito GPL-3.0 para Visual Studio y VS Code con tu Ollama o LM Studio. Según su sitio, sin cuenta ni telemetría.',
    twitterDescription: 'Reseña de Inferpal: agente de código gratuito GPL-3.0 para Visual Studio y VS Code con tu propio servidor de modelos. Según su sitio, sin cuenta ni telemetría, y cada escritura pregunta antes.',
    audience: 'Desarrolladores que quieren un agente de código en Visual Studio o VS Code con un servidor de modelos que ejecutan ellos mismos.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña inferpal',
    targetKeywords: [
      'reseña inferpal',
      'inferpal',
      'inferpal visual studio',
      'agente de código ia local visual studio',
      'agente de código local vs code ollama',
      'inferpal ollama',
    ],
    current_models_mentioned: [
      'Granite 4.2 8B',
      'Gemma 4 12B',
      'Qwen3.8 27B',
    ],
    current_hardware_mentioned: [
      '8 GB graphics memory',
    ],
    leadAnswerBlock: '**Inferpal es un agente de código gratuito y de código abierto para Visual Studio y VS Code que, según el fabricante, solo envía tu código a un servidor de modelos que tú configuras, como Ollama, LM Studio, llama.cpp o vLLM.** **Lo que hay que valorar: necesita un servidor de modelos y una tarjeta gráfica capaz o una máquina en tu red, y los resultados de rendimiento del sitio son del propio fabricante.**',
    quickAnswerTop: {
      es: {
        question: '¿Inferpal envía mi código a un servicio en la nube?',
        answer: 'Según el fabricante, no. Inferpal habla con el servidor de modelos al que lo apuntas, en tu equipo o en tu red, y no hay servidor de Inferpal ni cuenta. Aun así pueden salir algunas cosas cuando las configuras o las apruebas: los servidores MCP que añades, una búsqueda web o la lectura de una página que el agente pide, y el nombre de un paquete que quiere añadir, comprobado en un registro público.',
        bullets: [
          'Licencia GPL-3.0 y gratuito; pagas tu propio hardware y la electricidad.',
          'Funciona en Visual Studio 2026 y 2022 y en VS Code; otros editores usan un paquete aparte del Agent Client Protocol.',
          'Necesita un servidor de modelos como Ollama o LM Studio, que instalas tú.',
          'Última versión: 1.9.4, del 26 de noviembre de 2026.',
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
        label: 'Antes de instalar Inferpal',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Inferpal?',
        anchor: 'what-is-inferpal',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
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
            text: 'Inferpal es un agente de código gratuito con licencia GPL-3.0 para Visual Studio y VS Code que trabaja con un servidor de modelos que tú ejecutas, como Ollama o LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la extensión, la apuntas a tu propio servidor de modelos, y planifica, edita, compila y depura en tu editor; cada escritura, comando y acceso web espera tu aprobación, y cada ejecución se puede deshacer.',
          },
        ],
        items: [
          'Precio: gratis con licencia GPL-3.0; el coste es tu propio hardware y la electricidad.',
          'Plataforma: Visual Studio 2026 y 2022 (desde 17.14) y VS Code en Windows, Linux y macOS; otros editores con un paquete aparte.',
          'Local o nube: según el fabricante, tu código solo va al servidor de modelos que fijas; no hay servidor de Inferpal.',
          'Control: según el sitio, cada escritura espera una tarjeta Allow, y un clic revierte toda una ejecución.',
          'Mantenimiento: la versión 1.9.4 tiene fecha del 26 de noviembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en fuentes públicas leídas el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Inferpal, así que no se evalúa qué tan bien funciona.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Inferpal',
        content: '**Comprueba cuatro cosas antes de instalar Inferpal: que necesitas tu propio servidor de modelos, qué hardware requiere, qué funciones existen solo en Visual Studio y VS Code y qué puede salir aún de tu equipo.**',
        items: [
          'Lo primero que conviene saber: Inferpal es el agente, no el modelo. Según los [pasos de inicio del sitio](https://inferpal.estaxnet.fr/), instalas Ollama o LM Studio y descargas un modelo antes del primer arranque; en Windows la extensión puede instalar Ollama por ti.',
          'Hardware: la batería de pruebas del propio fabricante no midió nada por debajo de 8 GB de memoria gráfica y no recomienda nada por encima de 24 GB, porque no se pudo verificar. El servidor también puede ejecutarse en otra máquina de tu red.',
          'Cuidado: ejecuta comandos y edita archivos. Según el sitio, cada escritura, comando y acceso web espera aprobación, un repositorio clonado puede endurecer tus reglas pero nunca aprobar nada por ti, y el software tiene licencia GPL-3.0.',
          'Límites: el autocompletado en texto fantasma y el paso del depurador existen solo en Visual Studio y VS Code; Zed, los IDE de JetBrains, Qt Creator, Neovim y Emacs reciben el agente por el Agent Client Protocol, según el sitio.',
          'Alternativas: [Cline](/es/power-local-llm/cline-review) es un agente de código Apache 2.0 para VS Code, [Kilo Code](/es/power-local-llm/kilo-code-review) un agente MIT para VS Code, JetBrains y la línea de comandos, y [Tabby](/es/power-local-llm/tabby-review) un servidor de autocompletado autoalojado; ninguno se probó aquí.',
          'Qué aporta esta página: qué se queda en tu equipo, qué puede salir aún, qué hardware midió el fabricante y qué revisar antes de dejar que un agente edite tu código, todo en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; son declaraciones del fabricante, no resultados de pruebas.',
      },
      overview: {
        id: 'what-is-inferpal',
        title: '¿Qué es Inferpal?',
        content: [
          '**Inferpal es un agente de código que vive en los menús de Visual Studio y VS Code: puede corregir un error de compilación, editar una selección, analizar una parada del depurador, reparar una prueba fallida y redactar un mensaje de commit, siempre contra un servidor de modelos que tú ejecutas.** Según su sitio web, no hay cuenta, ni clave de API para tu propio servidor, ni telemetría.',
          'El proyecto lo publica EstaxNet en GitHub con licencia GPL-3.0, con el sitio [inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/). El sitio lo describe como un proyecto de código abierto independiente de EstaxNet y no da dirección de empresa ni país, así que aquí no se muestra sede.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**Inferpal se instala como extensión desde el Marketplace de Visual Studio o de VS Code, o desde un paquete descargado.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Visual Studio',
            'Cómo conseguirlo': '[Ficha del Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) o el .vsix de la [página de versiones](https://github.com/EstaxNet/Inferpal/releases/latest)',
          },
          {
            'Opción': 'VS Code',
            'Cómo conseguirlo': '[Ficha del VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode), Open VSX según el README, o un .vsix por plataforma en la página de versiones',
          },
          {
            'Opción': 'Otros editores',
            'Cómo conseguirlo': 'Según el sitio, un paquete del Agent Client Protocol por sistema en la página de versiones',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/EstaxNet/Inferpal](https://github.com/EstaxNet/Inferpal)',
          },
          {
            'Opción': 'Sumas de comprobación',
            'Cómo conseguirlo': 'Según el sitio, SHA256SUMS.txt en cada versión de GitHub',
          },
        ],
        note: 'Versión revisada: 1.9.4, publicada el 26 de noviembre de 2026 según GitHub, la más reciente en el momento de la comprobación. PromptQuorum no verificó ninguna firma ni suma de comprobación.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        itemHeadings: true,
        content: [
          '**Necesitas un editor compatible y un servidor de modelos, con memoria gráfica suficiente para el modelo que elijas.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Editor',
            'Según las fuentes': 'Visual Studio 2026 o 2022 desde 17.14, o VS Code en Windows, Linux y Apple silicon según el sitio; las versiones también incluyen compilaciones de macOS para Intel',
          },
          {
            Elemento: 'Servidor de modelos',
            'Según las fuentes': 'Ollama, LM Studio, llama.cpp, vLLM o cualquier servidor compatible con OpenAI, en este equipo o en tu red',
          },
          {
            Elemento: 'Memoria gráfica',
            'Según las fuentes': 'El fabricante midió de 8 GB a 24 GB; por debajo de 8 GB no se midió nada',
          },
          {
            Elemento: 'Modelos',
            'Según las fuentes': 'Según el README, sirve cualquier modelo que llame a herramientas; el fabricante nombra Granite 4.2 8B, Gemma 4 12B y Qwen3.8 27B en su propio banco de pruebas',
          },
          {
            Elemento: 'Clave de API',
            'Según las fuentes': 'No hace falta para tu propio servidor; opcional para un endpoint compatible con OpenAI que la pida',
          },
          {
            Elemento: 'Precio',
            'Según las fuentes': 'Gratis; sin cuota por puesto ni factura de tokens, según el sitio',
          },
        ],
        note: 'Los recuentos de tareas que publica el fabricante (por ejemplo 14 de 14 tareas de código para Granite 4.2 8B en una tarjeta de 8 GB) son mediciones en su propio banco de pruebas; PromptQuorum no las repitió.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede del sitio o del README; nada se probó.**',
        ],
        items: [
          '**Aprobaciones.** Cada escritura, comando y acceso web espera una tarjeta; Enter permite y Esc deniega, según el sitio.',
          '**Revisión y deshacer.** Ves el diff antes de escribir, se conserva una copia del archivo antiguo, y un clic revierte toda una ejecución, incluido lo que sus comandos cambiaron en un repositorio git.',
          '**Reparación de pruebas con depurador.** El comando /tdd vuelve a ejecutar una prueba fallida bajo un depurador real y pasa la excepción, la pila de llamadas y los valores locales a la corrección, en Visual Studio y VS Code.',
          '**Menús del editor.** Fix with Inferpal en un error de compilación, Edit with AI en una selección, Analyze en una parada del depurador y Fix Failing Tests en el explorador de pruebas.',
          '**Autocompletado y búsqueda.** Sugerencias en texto fantasma al escribir y una búsqueda que encuentra código por significado y por nombre.',
          '**Reglas del proyecto y MCP.** Lee AGENTS.md, CLAUDE.md y los archivos de instrucciones de Copilot, Cursor, Cline, Roo y Continue, y usa servidores MCP con las mismas aprobaciones.',
          '**Importación.** El comando /import lee una configuración de Continue o Roo Code y muestra lo que va a escribir antes de cambiar nada.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el fabricante, tu código solo va al servidor de modelos que fijas, y no hay servidor de Inferpal, ni cuenta, ni telemetría.** El [README](https://github.com/EstaxNet/Inferpal#readme) dice que el modelo se ejecuta en un servidor que eliges, en este ordenador o en una máquina tuya.',
          '**Aun así pueden salir algunas cosas, y el fabricante las enumera.** Son los servidores MCP que añades, un sitio de documentación que indexas, una búsqueda web o una página que el agente pide leer, y el nombre de un paquete que quiere añadir, comprobado en su registro público como nuget.org, npm o PyPI; un ajuste desactiva esa comprobación. Si apuntas Inferpal a un endpoint alojado compatible con OpenAI, ese proveedor ve lo que envías.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red de Inferpal. Un agente que edita archivos y ejecuta comandos exige el mismo cuidado que cualquier herramienta con ese acceso.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que no pueden enviar código a un asistente en la nube,** por ejemplo por un NDA o una política del empleador, y que pueden ejecutar un servidor de modelos.',
          '**Usuarios de Visual Studio,** donde el sitio muestra el conjunto de funciones más completo, con el paso del depurador y los menús del editor.',
          '**Equipos con una máquina GPU compartida,** ya que según el sitio cada editor puede apuntar a un mismo servidor de modelos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad del agente.** PromptQuorum no ejecutó tareas, así que no se evaluó qué tan bien hacen trabajo real Inferpal y los modelos que nombra; los recuentos de tareas del fabricante proceden de su propio banco de pruebas.',
          '**Aprobaciones y deshacer.** El diseño de aprobación y deshacer es la descripción del fabricante; PromptQuorum no lo probó, así que pruébalo primero en un proyecto desechable.',
          '**Velocidad y ajuste.** Las cifras de velocidad y memoria del fabricante proceden de sus propias máquinas; ninguna se midió aquí, y según el sitio los modelos de nube más avanzados siguen llegando más lejos.',
          '**Firma de los paquetes.** PromptQuorum no comprobó cómo se firman los paquetes de la extensión.',
          '**Plataformas.** El texto fantasma y el depurador están solo en Visual Studio y VS Code; otros editores reciben un conjunto reducido por el Agent Client Protocol.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Herramienta',
          'Licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[Cline](/es/power-local-llm/cline-review)',
            Licencia: 'Apache 2.0',
            'Diferencia principal': 'Agente de código autónomo para VS Code con edición de archivos, según la ficha del directorio',
          },
          {
            Herramienta: '[Kilo Code](/es/power-local-llm/kilo-code-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Agente de código independiente del modelo para VS Code, JetBrains y la línea de comandos con soporte de modelos locales, según la ficha del directorio',
          },
          {
            Herramienta: '[Tabby](/es/power-local-llm/tabby-review)',
            Licencia: 'Apache 2.0',
            'Diferencia principal': 'Servidor de autocompletado de código autoalojado, según la ficha del directorio',
          },
        ],
        note: 'Licencias y descripciones tomadas de las fichas del directorio; ninguno se probó frente a Inferpal. Inferpal tiene licencia GPL-3.0.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Inferpal es gratis?',
            a: 'Sí. Tiene licencia GPL-3.0 y, según el sitio, no hay cuota por puesto, factura de tokens ni plan. Pagas tu propio hardware y la electricidad, según el fabricante.',
          },
          {
            q: '¿Puede Inferpal funcionar sin conexión?',
            a: 'Según el fabricante, con un servidor de modelos local la red puede quedar desconectada. La búsqueda web, la lectura de páginas y la comprobación de nombres de paquetes usan la red cuando las permites.',
          },
          {
            q: '¿Qué necesita Inferpal para usar un modelo local?',
            a: 'Un servidor de modelos como Ollama o LM Studio y un modelo. El fabricante midió tarjetas de 8 GB a 24 GB de memoria gráfica, y el servidor puede estar en otra máquina de tu red.',
          },
          {
            q: '¿Funciona Inferpal en JetBrains o Neovim?',
            a: 'Según el sitio, mediante un paquete aparte del Agent Client Protocol, con planes, aprobaciones y deshacer; el texto fantasma y el paso del depurador se quedan en Visual Studio y VS Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Inferpal encaja con desarrolladores que quieren en Visual Studio o VS Code un agente de código frente a un servidor de modelos que ellos ejecutan, con cada escritura tras una aprobación y un deshacer, y que tienen la memoria gráfica o una máquina en su red para alojar un modelo. Toma la afirmación de privacidad como del fabricante: revisa la breve lista de lo que aún puede salir de tu equipo, deja desactivada la comprobación de nombres de paquetes si no quieres consultas al registro, y prueba aprobaciones y deshacer en un proyecto desechable antes de confiar código real a un agente. Si tu código puede ir a un servicio en la nube y no quieres configurar nada, el propio fabricante dice que un asistente en la nube es mejor opción.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Inferpal](https://inferpal.estaxnet.fr/) — sitio oficial, funciones, pasos de instalación y preguntas.',
          '[Repositorio y README](https://github.com/EstaxNet/Inferpal#readme) — funciones, postura de privacidad y licencia GPL-3.0.',
          '[Guía de proveedores](https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md) — Ollama, LM Studio y servidores compatibles con OpenAI.',
          '[Guía de inferencia remota](https://github.com/EstaxNet/Inferpal/blob/main/docs/remote-inference.md) — usar un servidor de modelos en otra máquina.',
          '[Versión v1.9.4](https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4) — notas de la versión del 26 de noviembre de 2026 y lista de paquetes.',
          '[Ficha del Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) — extensión para Visual Studio.',
          '[Ficha del VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) — extensión para VS Code.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Cline](/es/power-local-llm/cline-review) — agente de código autónomo para VS Code',
          '[Kilo Code](/es/power-local-llm/kilo-code-review) — agente de código independiente del modelo',
          '[Tabby](/es/power-local-llm/tabby-review) — servidor de autocompletado autoalojado',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Coding Assistants',
    title: 'Análise do Inferpal: agente de código local para Visual Studio e VS Code',
    seoTitle: 'Análise do Inferpal: agente de código local para VS Code',
    intro: 'O [Inferpal](https://inferpal.estaxnet.fr/) é um agente de código gratuito, sob a licença GPL-3.0, que trabalha dentro do Visual Studio e do VS Code e conversa com um servidor de modelos que você mesmo executa, como Ollama ou LM Studio. Segundo o site, não há conta, telemetria nem servidor do Inferpal, e cada gravação espera a sua aprovação. Esta análise cobre a versão 1.9.4, lançada em 26 de novembro de 2026, e se baseia no site do projeto, no README, em duas páginas de documentação e na versão do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem o testou.',
    metaDescription: 'Análise do Inferpal: agente de código gratuito GPL-3.0 para Visual Studio e VS Code com seu Ollama ou LM Studio. Segundo o site, sem conta nem telemetria.',
    twitterDescription: 'Análise do Inferpal: agente de código gratuito GPL-3.0 para Visual Studio e VS Code com seu próprio servidor de modelos. Segundo o site, sem conta nem telemetria, e cada gravação pergunta antes.',
    audience: 'Desenvolvedores que querem um agente de código no Visual Studio ou no VS Code com um servidor de modelos que eles mesmos executam.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise inferpal',
    targetKeywords: [
      'análise inferpal',
      'inferpal',
      'inferpal visual studio',
      'agente de código ia local visual studio',
      'agente de código local vs code ollama',
      'inferpal ollama',
    ],
    current_models_mentioned: [
      'Granite 4.2 8B',
      'Gemma 4 12B',
      'Qwen3.8 27B',
    ],
    current_hardware_mentioned: [
      '8 GB graphics memory',
    ],
    leadAnswerBlock: '**O Inferpal é um agente de código gratuito e de código aberto para Visual Studio e VS Code que, segundo o fabricante, só envia o seu código a um servidor de modelos que você configura, como Ollama, LM Studio, llama.cpp ou vLLM.** **O ponto a pesar: ele exige um servidor de modelos e uma placa de vídeo capaz ou uma máquina na sua rede, e os resultados de desempenho do site são do próprio fabricante.**',
    quickAnswerTop: {
      pt: {
        question: 'O Inferpal envia meu código a um serviço na nuvem?',
        answer: 'Segundo o fabricante, não. O Inferpal conversa com o servidor de modelos para o qual você o aponta, na sua máquina ou na sua rede, e não há servidor do Inferpal nem conta. Ainda assim, algumas coisas podem sair quando você as configura ou aprova: os servidores MCP que você adiciona, uma busca na web ou a leitura de uma página que o agente pede, e o nome de um pacote que ele quer adicionar, verificado em um registro público.',
        bullets: [
          'Licença GPL-3.0 e gratuito; você paga o seu próprio hardware e a energia.',
          'Funciona no Visual Studio 2026 e 2022 e no VS Code; outros editores usam um pacote separado do Agent Client Protocol.',
          'Exige um servidor de modelos como Ollama ou LM Studio, que você mesmo instala.',
          'Versão mais recente: 1.9.4, de 26 de novembro de 2026.',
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
        label: 'Antes de instalar o Inferpal',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Inferpal?',
        anchor: 'what-is-inferpal',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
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
            text: 'O Inferpal é um agente de código gratuito, sob a licença GPL-3.0, para Visual Studio e VS Code, que funciona com um servidor de modelos que você executa, como Ollama ou LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala a extensão, aponta para o seu próprio servidor de modelos, e ela planeja, edita, compila e depura no seu editor; cada gravação, comando e acesso à web espera a sua aprovação, e cada execução pode ser desfeita.',
          },
        ],
        items: [
          'Preço: gratuito sob a GPL-3.0; o custo é o seu hardware e a energia.',
          'Plataforma: Visual Studio 2026 e 2022 (a partir de 17.14) e VS Code no Windows, Linux e macOS; outros editores com um pacote separado.',
          'Local ou nuvem: segundo o fabricante, o seu código só vai ao servidor de modelos que você define; não há servidor do Inferpal.',
          'Controle: segundo o site, cada gravação espera um cartão Allow, e um clique desfaz toda uma execução.',
          'Manutenção: a versão 1.9.4 é de 26 de novembro de 2026, então nenhum aviso de projeto parado se aplica.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base em fontes públicas lidas em 25 de dezembro de 2026. A PromptQuorum não executou o Inferpal, então o quanto ele funciona bem não foi avaliado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Inferpal',
        content: '**Verifique quatro coisas antes de instalar o Inferpal: que você precisa do seu próprio servidor de modelos, que hardware isso exige, quais funções existem só no Visual Studio e no VS Code e o que ainda pode sair da sua máquina.**',
        items: [
          'Primeiro, vale saber: o Inferpal é o agente, não o modelo. Segundo as [etapas iniciais do site](https://inferpal.estaxnet.fr/), você instala Ollama ou LM Studio e baixa um modelo antes do primeiro uso; no Windows, a extensão pode instalar o Ollama para você.',
          'Hardware: a bateria de testes do próprio fabricante não mediu nada abaixo de 8 GB de memória de vídeo e não recomenda nada acima de 24 GB, porque não pôde ser verificado. O servidor também pode rodar em outra máquina da sua rede.',
          'Cuidado: ele executa comandos e edita arquivos. Segundo o site, cada gravação, comando e acesso à web espera aprovação, um repositório clonado pode endurecer suas regras mas nunca aprovar nada por você, e o software é licenciado sob a GPL-3.0.',
          'Limites: a conclusão em texto fantasma e a etapa do depurador existem só no Visual Studio e no VS Code; Zed, IDEs da JetBrains, Qt Creator, Neovim e Emacs recebem o agente pelo Agent Client Protocol, segundo o site.',
          'Alternativas: [Cline](/pt/power-local-llm/cline-review) é um agente de código Apache 2.0 para VS Code, [Kilo Code](/pt/power-local-llm/kilo-code-review) um agente MIT para VS Code, JetBrains e linha de comando, e [Tabby](/pt/power-local-llm/tabby-review) um servidor de conclusão auto-hospedado; nenhum foi testado aqui.',
          'O que esta página acrescenta: o que fica na sua máquina, o que ainda pode sair, que hardware o fabricante mediu e o que verificar antes de deixar um agente editar o seu código, tudo em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; são declarações do fabricante, não resultados de teste.',
      },
      overview: {
        id: 'what-is-inferpal',
        title: 'O que é o Inferpal?',
        content: [
          '**O Inferpal é um agente de código que vive nos menus do Visual Studio e do VS Code: pode corrigir um erro de compilação, editar uma seleção, analisar uma parada do depurador, consertar um teste que falha e redigir uma mensagem de commit, sempre contra um servidor de modelos que você executa.** Segundo o site, não há conta, chave de API para o seu próprio servidor nem telemetria.',
          'O projeto é publicado pela EstaxNet no GitHub sob a GPL-3.0, com o site [inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/). O site o descreve como um projeto de código aberto independente da EstaxNet e não informa endereço de empresa nem país, então nenhuma sede é mostrada aqui.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**O Inferpal se instala como extensão a partir do Marketplace do Visual Studio ou do VS Code, ou de um pacote baixado.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Visual Studio',
            'Como obter': '[Página do Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) ou o .vsix da [página de versões](https://github.com/EstaxNet/Inferpal/releases/latest)',
          },
          {
            'Opção': 'VS Code',
            'Como obter': '[Página do VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode), Open VSX segundo o README, ou um .vsix por plataforma na página de versões',
          },
          {
            'Opção': 'Outros editores',
            'Como obter': 'Segundo o site, um pacote do Agent Client Protocol por sistema na página de versões',
          },
          {
            'Opção': 'Site',
            'Como obter': '[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/EstaxNet/Inferpal](https://github.com/EstaxNet/Inferpal)',
          },
          {
            'Opção': 'Somas de verificação',
            'Como obter': 'Segundo o site, SHA256SUMS.txt em cada versão do GitHub',
          },
        ],
        note: 'Versão analisada: 1.9.4, lançada em 26 de novembro de 2026 segundo o GitHub, a mais recente no momento da verificação. A PromptQuorum não verificou nenhuma assinatura nem soma de verificação.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        itemHeadings: true,
        content: [
          '**Você precisa de um editor compatível e de um servidor de modelos, com memória de vídeo suficiente para o modelo escolhido.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Editor',
            'Segundo as fontes': 'Visual Studio 2026 ou 2022 a partir de 17.14, ou VS Code no Windows, Linux e Apple silicon segundo o site; as versões também listam compilações de macOS para Intel',
          },
          {
            Item: 'Servidor de modelos',
            'Segundo as fontes': 'Ollama, LM Studio, llama.cpp, vLLM ou qualquer servidor compatível com OpenAI, nesta máquina ou na sua rede',
          },
          {
            Item: 'Memória de vídeo',
            'Segundo as fontes': 'O fabricante mediu de 8 GB a 24 GB; abaixo de 8 GB nada foi medido',
          },
          {
            Item: 'Modelos',
            'Segundo as fontes': 'Segundo o README, qualquer modelo que chame ferramentas funciona; o fabricante cita Granite 4.2 8B, Gemma 4 12B e Qwen3.8 27B no seu próprio banco de testes',
          },
          {
            Item: 'Chave de API',
            'Segundo as fontes': 'Desnecessária para o seu próprio servidor; opcional para um endpoint compatível com OpenAI que peça uma',
          },
          {
            Item: 'Preço',
            'Segundo as fontes': 'Gratuito; sem cobrança por usuário nem por tokens, segundo o site',
          },
        ],
        note: 'As contagens de tarefas que o fabricante publica (por exemplo 14 de 14 tarefas de código para o Granite 4.2 8B em uma placa de 8 GB) são medições no seu próprio banco de testes; a PromptQuorum não as repetiu.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem do site ou do README; nada foi testado.**',
        ],
        items: [
          '**Aprovações.** Cada gravação, comando e acesso à web espera um cartão; Enter permite e Esc nega, segundo o site.',
          '**Revisão e desfazer.** Você vê o diff antes de gravar, uma cópia do arquivo antigo é mantida, e um clique desfaz toda uma execução, inclusive o que os comandos mudaram em um repositório git.',
          '**Correção de testes com depurador.** O comando /tdd executa de novo um teste que falha sob um depurador real e passa a exceção, a pilha de chamadas e os valores locais para a correção, no Visual Studio e no VS Code.',
          '**Menus do editor.** Fix with Inferpal em um erro de compilação, Edit with AI em uma seleção, Analyze em uma parada do depurador e Fix Failing Tests no explorador de testes.',
          '**Conclusão e busca.** Sugestões em texto fantasma enquanto você digita e uma busca que encontra código por significado e por nome.',
          '**Regras do projeto e MCP.** Lê AGENTS.md, CLAUDE.md e os arquivos de instruções de Copilot, Cursor, Cline, Roo e Continue, e usa servidores MCP com as mesmas aprovações.',
          '**Importação.** O comando /import lê uma configuração do Continue ou do Roo Code e mostra o que vai gravar antes de mudar qualquer coisa.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o fabricante, o seu código só vai ao servidor de modelos que você define, e não há servidor do Inferpal, conta nem telemetria.** O [README](https://github.com/EstaxNet/Inferpal#readme) diz que o modelo roda em um servidor à sua escolha, neste computador ou em uma máquina que seja sua.',
          '**Ainda assim, algumas coisas podem sair, e o fabricante as lista.** São os servidores MCP que você adiciona, um site de documentação que você indexa, uma busca na web ou uma página que o agente pede para ler, e o nome de um pacote que ele quer adicionar, verificado no registro público, como nuget.org, npm ou PyPI; uma configuração desliga essa verificação. Se você apontar o Inferpal para um endpoint hospedado compatível com OpenAI, esse provedor vê o que você envia.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do Inferpal. Um agente que edita arquivos e executa comandos exige o mesmo cuidado que qualquer ferramenta com esse acesso.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores que não podem enviar código a um assistente na nuvem,** por exemplo por um NDA ou política do empregador, e que conseguem executar um servidor de modelos.',
          '**Usuários do Visual Studio,** onde o site mostra o conjunto de funções mais completo, com a etapa do depurador e os menus do editor.',
          '**Equipes com uma máquina de GPU compartilhada,** pois segundo o site cada editor pode apontar para um mesmo servidor de modelos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade do agente.** A PromptQuorum não executou tarefas, então não avaliou o quão bem o Inferpal e os modelos citados fazem trabalho real; as contagens de tarefas do fabricante vêm do seu próprio banco de testes.',
          '**Aprovações e desfazer.** O desenho de aprovação e desfazer é a descrição do fabricante; a PromptQuorum não o testou, então experimente primeiro em um projeto descartável.',
          '**Velocidade e adequação.** Os números de velocidade e memória do fabricante vêm das suas próprias máquinas; nenhum foi medido aqui, e segundo o site os modelos de ponta na nuvem ainda vão mais longe.',
          '**Assinatura dos pacotes.** A PromptQuorum não verificou como os pacotes da extensão são assinados.',
          '**Plataformas.** O texto fantasma e o depurador existem só no Visual Studio e no VS Code; outros editores recebem um conjunto reduzido pelo Agent Client Protocol.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Ferramenta',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[Cline](/pt/power-local-llm/cline-review)',
            'Licença': 'Apache 2.0',
            'Principal diferença': 'Agente de código autônomo para VS Code com edição de arquivos, segundo a ficha do diretório',
          },
          {
            Ferramenta: '[Kilo Code](/pt/power-local-llm/kilo-code-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Agente de código independente de modelo para VS Code, JetBrains e linha de comando com suporte a modelos locais, segundo a ficha do diretório',
          },
          {
            Ferramenta: '[Tabby](/pt/power-local-llm/tabby-review)',
            'Licença': 'Apache 2.0',
            'Principal diferença': 'Servidor de conclusão de código auto-hospedado, segundo a ficha do diretório',
          },
        ],
        note: 'Licenças e descrições vêm das fichas do diretório; nenhum foi testado frente ao Inferpal. O Inferpal tem licença GPL-3.0.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Inferpal é gratuito?',
            a: 'Sim. Ele é GPL-3.0 e, segundo o site, não há cobrança por usuário, por tokens nem plano. Você paga o seu próprio hardware e a energia, segundo o fabricante.',
          },
          {
            q: 'O Inferpal funciona offline?',
            a: 'Segundo o fabricante, com um servidor de modelos local a rede pode ficar desligada. A busca na web, a leitura de páginas e a verificação de nomes de pacotes usam a rede quando você as permite.',
          },
          {
            q: 'O que o Inferpal precisa para usar um modelo local?',
            a: 'Um servidor de modelos como Ollama ou LM Studio e um modelo. O fabricante mediu placas de 8 GB a 24 GB de memória de vídeo, e o servidor pode ficar em outra máquina da sua rede.',
          },
          {
            q: 'O Inferpal funciona no JetBrains ou no Neovim?',
            a: 'Segundo o site, por um pacote separado do Agent Client Protocol, com planos, aprovações e desfazer; o texto fantasma e a etapa do depurador ficam no Visual Studio e no VS Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Inferpal serve a desenvolvedores que querem no Visual Studio ou no VS Code um agente de código contra um servidor de modelos que eles executam, com cada gravação atrás de uma aprovação e de um desfazer, e que têm a memória de vídeo ou uma máquina na rede para hospedar um modelo. Trate a afirmação de privacidade como do fabricante: verifique a curta lista do que ainda pode sair da sua máquina, deixe desligada a verificação de nomes de pacotes se consultas ao registro não forem desejadas, e teste aprovações e desfazer em um projeto descartável antes de confiar código real a um agente. Se o seu código pode ir a um serviço na nuvem e você não quer configurar nada, o próprio fabricante diz que um assistente na nuvem é a melhor escolha.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Inferpal](https://inferpal.estaxnet.fr/) — site oficial, funções, etapas de instalação e perguntas.',
          '[Repositório e README](https://github.com/EstaxNet/Inferpal#readme) — funções, postura de privacidade e licença GPL-3.0.',
          '[Guia de provedores](https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md) — Ollama, LM Studio e servidores compatíveis com OpenAI.',
          '[Guia de inferência remota](https://github.com/EstaxNet/Inferpal/blob/main/docs/remote-inference.md) — usar um servidor de modelos em outra máquina.',
          '[Versão v1.9.4](https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4) — notas da versão de 26 de novembro de 2026 e lista de pacotes.',
          '[Página do Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) — extensão para Visual Studio.',
          '[Página do VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) — extensão para VS Code.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Cline](/pt/power-local-llm/cline-review) — agente de código autônomo para VS Code',
          '[Kilo Code](/pt/power-local-llm/kilo-code-review) — agente de código independente de modelo',
          '[Tabby](/pt/power-local-llm/tabby-review) — servidor de conclusão auto-hospedado',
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
    theme: 'Coding Assistants',
    title: 'Inferpalレビュー：Visual StudioとVS Code向けローカルエージェント',
    seoTitle: 'Inferpalレビュー：VS Code向けローカルAIエージェント',
    intro: '[Inferpal](https://inferpal.estaxnet.fr/)は、Visual StudioとVS Codeの中で動き、OllamaやLM Studioなど自分で動かすモデルサーバーと通信する、GPL-3.0ライセンスの無料コーディングエージェントです。公式サイトによると、アカウントもテレメトリもInferpalのサーバーもなく、すべての書き込みは承認を待ちます。本レビューは2026年11月26日公開のバージョン1.9.4が対象で、2026年12月25日に確認したプロジェクトサイト、README、ドキュメント2ページ、GitHubのリリースに基づいています。PromptQuorumはインストールも動作確認も行っていません。',
    metaDescription: 'Inferpalのレビュー。自分のOllamaやLM Studioを使う、Visual StudioとVS Code向けGPL-3.0無料エージェント。公式サイトによるとアカウントもテレメトリもありません。',
    twitterDescription: 'Inferpalのレビュー。自分のモデルサーバーで動く、Visual StudioとVS Code向けのGPL-3.0無料コーディングエージェント。公式サイトによるとアカウントもテレメトリもなく、書き込みは必ず事前に確認されます。',
    audience: '自分で動かすモデルサーバーを使って、Visual StudioまたはVS Codeでコーディングエージェントを使いたい開発者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'inferpal レビュー',
    targetKeywords: [
      'inferpal レビュー',
      'inferpal',
      'inferpal visual studio',
      'ローカル ai コーディングエージェント visual studio',
      'ローカル コーディングエージェント vs code ollama',
      'inferpal ollama',
    ],
    current_models_mentioned: [
      'Granite 4.2 8B',
      'Gemma 4 12B',
      'Qwen3.8 27B',
    ],
    current_hardware_mentioned: [
      '8 GB graphics memory',
    ],
    leadAnswerBlock: '**Inferpalは、Visual StudioとVS Code向けの無料のオープンソースのコーディングエージェントで、開発元によると、コードを送る先は自分で設定したモデルサーバー（Ollama、LM Studio、llama.cpp、vLLMなど）だけです。**　**見極めるべき点：モデルサーバーと、十分なグラフィックスカードまたはネットワーク上のマシンが必要で、サイトのベンチマーク結果は開発元自身のものです。**',
    quickAnswerTop: {
      ja: {
        question: 'Inferpalはコードをクラウドサービスへ送りますか。',
        answer: '開発元によると、送りません。Inferpalは、指定したモデルサーバー（自分のマシンまたはネットワーク上）と通信し、Inferpalのサーバーもアカウントもありません。ただし、設定または承認した場合には一部が外へ出ます。追加したMCPサーバー、エージェントが許可を求めるWeb検索やページ取得、追加したいパッケージの名前を公開レジストリで確認する処理です。',
        bullets: [
          'GPL-3.0ライセンスで無料です。自分のハードウェアと電気代を負担します。',
          'Visual Studio 2026と2022、およびVS Codeで動作します。他のエディターは別のAgent Client Protocolパッケージを使います。',
          'OllamaやLM Studioなどのモデルサーバーが必要で、自分でインストールします。',
          '最新リリースは2026年11月26日の1.9.4です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'Inferpalをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Inferpalとは',
        anchor: 'what-is-inferpal',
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
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
            text: 'Inferpalは、OllamaやLM Studioなど自分で動かすモデルサーバーと連携する、Visual StudioとVS Code向けのGPL-3.0無料コーディングエージェントです。',
          },
          {
            type: 'plain-terms',
            text: '拡張機能をインストールして自分のモデルサーバーに向けると、エディター内で計画、編集、ビルド、デバッグを行い、すべての書き込み、コマンド、Webアクセスは承認を待ち、各実行は元に戻せます。',
          },
        ],
        items: [
          '価格：GPL-3.0で無料。費用は自分のハードウェアと電気代です。',
          '対応環境：Visual Studio 2026と2022（17.14以降）、およびWindows、Linux、macOSのVS Code。他のエディターは別パッケージ。',
          'ローカルかクラウドか：開発元によると、コードは設定したモデルサーバーにだけ送られ、Inferpalのサーバーはありません。',
          '制御：サイトによると、すべての書き込みはAllowカードを待ち、ワンクリックで実行全体を取り消せます。',
          '保守状況：リリース1.9.4は2026年11月26日付で、放置プロジェクトの警告は付きません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認した公開情報に基づいています。PromptQuorumはInferpalを実行していないため、性能は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Inferpalをインストールする前に',
        content: '**Inferpalをインストールする前に、自分のモデルサーバーが必要なこと、そのために必要なハードウェア、Visual StudioとVS Codeだけにある機能、それでも外へ出うるものの4点を確認してください。**',
        items: [
          '最初に知っておくこと：Inferpalはエージェントであり、モデルではありません。[サイトの導入手順](https://inferpal.estaxnet.fr/)によると、初回起動の前にOllamaまたはLM Studioを入れてモデルを取得します。Windowsでは拡張機能がOllamaをインストールすることもできます。',
          'ハードウェア：開発元の独自テストは8 GB未満のグラフィックスメモリでは測定しておらず、検証できないため24 GBを超える環境も推奨していません。サーバーはネットワーク上の別のマシンでも動かせます。',
          '注意：コマンドを実行しファイルを編集します。サイトによると、すべての書き込み、コマンド、Webアクセスは承認を待ち、クローンしたリポジトリはルールを厳しくできても承認を代行することはなく、ソフトウェアはGPL-3.0でライセンスされています。',
          '制限：ゴーストテキスト補完とデバッガーの手順はVisual StudioとVS Codeにのみあります。サイトによると、Zed、JetBrains IDE、Qt Creator、Neovim、EmacsにはAgent Client Protocol経由でエージェントが提供されます。',
          '代替案：[Cline](/ja/power-local-llm/cline-review)はVS Code向けのApache 2.0のコーディングエージェント、[Kilo Code](/ja/power-local-llm/kilo-code-review)はVS Code、JetBrains、コマンドライン向けのMITエージェント、[Tabby](/ja/power-local-llm/tabby-review)はセルフホスト型の補完サーバーです。いずれもここでは検証していません。',
          'このページが加えるもの：マシンにとどまるもの、それでも外へ出うるもの、開発元が測定したハードウェア、エージェントにコードを編集させる前に確認すべきことを一か所にまとめています。',
        ],
        note: '2026年12月25日に確認。開発元の記述であり、テスト結果ではありません。',
      },
      overview: {
        id: 'what-is-inferpal',
        title: 'Inferpalとは',
        content: [
          '**Inferpalは、Visual StudioとVS Codeのメニューの中で動くコーディングエージェントです。ビルドエラーの修正、選択範囲の編集、デバッガー停止の分析、失敗したテストの修復、コミットメッセージの下書きを、自分で動かすモデルサーバーに対して行えます。**公式サイトによると、アカウントも、自分のサーバー用のAPIキーも、テレメトリもありません。',
          'プロジェクトはEstaxNetがGPL-3.0でGitHubに公開しており、サイトは[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)です。サイトはEstaxNetによる独立したオープンソースプロジェクトとしており、会社の住所や国は示していないため、ここでは所在地を表示していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**Inferpalは、Visual StudioまたはVS Codeのマーケットプレイスの拡張機能として、またはダウンロードしたパッケージからインストールします。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Visual Studio',
            '入手方法': '[Visual Studio Marketplaceのページ](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs)、または[リリースページ](https://github.com/EstaxNet/Inferpal/releases/latest)の.vsix',
          },
          {
            '項目': 'VS Code',
            '入手方法': '[VS Code Marketplaceのページ](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode)、READMEによるOpen VSX、またはリリースページのプラットフォーム別.vsix',
          },
          {
            '項目': '他のエディター',
            '入手方法': 'サイトによると、リリースページにあるシステム別のAgent Client Protocolパッケージ',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/EstaxNet/Inferpal](https://github.com/EstaxNet/Inferpal)',
          },
          {
            '項目': 'チェックサム',
            '入手方法': 'サイトによると、各GitHubリリースのSHA256SUMS.txt',
          },
        ],
        note: '確認したバージョン：1.9.4。GitHubによると2026年11月26日公開で、確認時点の最新です。PromptQuorumは署名もチェックサムも検証していません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        itemHeadings: true,
        content: [
          '**対応エディターとモデルサーバー、そして選んだモデルに十分なグラフィックスメモリが必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'エディター',
            '情報源の記載': 'サイトによると、Visual Studio 2026または2022（17.14以降）、またはWindows、Linux、Appleシリコン対応のmacOS上のVS Code。リリースにはIntel向けmacOSビルドも含まれます',
          },
          {
            '項目': 'モデルサーバー',
            '情報源の記載': 'Ollama、LM Studio、llama.cpp、vLLM、またはOpenAI互換サーバー。このマシン上でもネットワーク上でも可',
          },
          {
            '項目': 'グラフィックスメモリ',
            '情報源の記載': '開発元は8 GBから24 GBで測定しており、8 GB未満は測定していません',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'READMEによると、ツール呼び出しに対応するモデルなら動作します。開発元は自社ベンチでGranite 4.2 8B、Gemma 4 12B、Qwen3.8 27Bを挙げています',
          },
          {
            '項目': 'APIキー',
            '情報源の記載': '自分のサーバーには不要。キーを求めるOpenAI互換エンドポイントでは任意',
          },
          {
            '項目': '価格',
            '情報源の記載': '無料。サイトによると、席数課金もトークン課金もありません',
          },
        ],
        note: '開発元が公表しているタスク数（例：8 GBカードでGranite 4.2 8Bがコーディングタスク14件中14件）は自社ベンチでの測定値であり、PromptQuorumは再現していません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**各項目は公式サイトまたはREADMEに基づいており、動作確認はしていません。**',
        ],
        items: [
          '**承認。**サイトによると、すべての書き込み、コマンド、Webアクセスがカードで承認を待ち、Enterで許可、Escで拒否します。',
          '**レビューと取り消し。**書き込み前にdiffを確認でき、古いファイルのコピーが残り、ワンクリックで実行全体を取り消せます。gitリポジトリではコマンドが変更した内容も含みます。',
          '**デバッガーを使ったテスト修復。**/tddコマンドは失敗したテストを実際のデバッガーで再実行し、例外、コールスタック、ローカル値を修正に渡します（Visual StudioとVS Code）。',
          '**エディターのメニュー。**ビルドエラーにはFix with Inferpal、選択範囲にはEdit with AI、デバッガー停止にはAnalyze、テストエクスプローラーにはFix Failing Testsがあります。',
          '**補完と検索。**入力中のゴーストテキスト補完と、意味と名前でコードを探す検索。',
          '**プロジェクトルールとMCP。**AGENTS.md、CLAUDE.md、およびCopilot、Cursor、Cline、Roo、Continueの指示ファイルを読み、MCPサーバーも同じ承認の下で使います。',
          '**インポート。**/importコマンドはContinueまたはRoo Codeの設定を読み込み、何かを変える前に書き込む内容を表示します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元によると、コードは設定したモデルサーバーにだけ送られ、Inferpalのサーバー、アカウント、テレメトリはありません。**[README](https://github.com/EstaxNet/Inferpal#readme)には、モデルは自分で選んだサーバー（このコンピューターまたは自分のマシン）で動くとあります。',
          '**それでも外へ出うるものがあり、開発元はそれを列挙しています。**追加したMCPサーバー、インデックスしたドキュメントサイト、エージェントが読もうとするWeb検索やページ、追加したいパッケージの名前をnuget.org、npm、PyPIなどの公開レジストリで確認する処理です。このレジストリ確認は設定でオフにできます。ホスト型のOpenAI互換エンドポイントを指定した場合は、その提供元が送信内容を見ます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の記述であり、監査の結果ではありません。PromptQuorumはInferpalのネットワーク通信を検査していません。ファイルを編集しコマンドを実行するエージェントには、そうした権限を持つあらゆるツールと同じ注意が必要です。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**コードをクラウドアシスタントに送れない開発者**（NDAや雇用主の方針など）で、モデルサーバーを動かせる人。',
          '**Visual Studioのユーザー。**サイトで最も機能がそろっているのがここで、デバッガーの手順やエディターのメニューも含みます。',
          '**GPUマシンを共有するチーム。**サイトによると、各エディターが共有のモデルサーバーを指せます。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**エージェントの品質。**PromptQuorumはタスクを実行していないため、Inferpalと挙げられたモデルが実際の作業をどれだけこなせるかは評価していません。開発元のタスク数は自社ベンチによるものです。',
          '**承認と取り消し。**承認と取り消しの設計は開発元の説明であり、PromptQuorumは試していません。まず使い捨てのプロジェクトで試してください。',
          '**速度と適合性。**開発元の速度とメモリの数値は自社のマシンでのものです。ここでは何も測っておらず、サイトによると最先端のクラウドモデルの方が依然として高い性能を示します。',
          '**パッケージの署名。**PromptQuorumは拡張機能パッケージがどう署名されているかを確認していません。',
          '**プラットフォーム。**ゴーストテキストとデバッガーはVisual StudioとVS Codeだけにあり、他のエディターはAgent Client Protocol経由で機能が絞られます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替',
        itemHeadings: true,
        columns: [
          'ツール',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Cline](/ja/power-local-llm/cline-review)',
            'ライセンス': 'Apache 2.0',
            '主な違い': 'ディレクトリの掲載によると、ファイル編集ができるVS Code向けの自律型コーディングエージェント',
          },
          {
            'ツール': '[Kilo Code](/ja/power-local-llm/kilo-code-review)',
            'ライセンス': 'MIT',
            '主な違い': 'ディレクトリの掲載によると、ローカルモデルに対応し、VS Code、JetBrains、コマンドラインで使えるモデル非依存のコーディングエージェント',
          },
          {
            'ツール': '[Tabby](/ja/power-local-llm/tabby-review)',
            'ライセンス': 'Apache 2.0',
            '主な違い': 'ディレクトリの掲載によると、セルフホスト型のコード補完サーバー',
          },
        ],
        note: 'ライセンスと説明はディレクトリの掲載情報に基づきます。Inferpalとの比較検証は行っていません。InferpalのライセンスはGPL-3.0です。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Inferpalは無料ですか。',
            a: 'はい。GPL-3.0で、サイトによると席数課金、トークン課金、プランはありません。開発元によると、自分のハードウェアと電気代を負担します。',
          },
          {
            q: 'Inferpalはオフラインで使えますか。',
            a: '開発元によると、ローカルのモデルサーバーならネットワークを切ったままにできます。Web検索、ページ取得、パッケージ名の確認は、許可した場合にネットワークを使います。',
          },
          {
            q: 'Inferpalでローカルモデルを使うには何が必要ですか。',
            a: 'OllamaやLM Studioなどのモデルサーバーとモデルです。開発元は8 GBから24 GBのグラフィックスメモリのカードで測定しており、サーバーはネットワーク上の別のマシンにも置けます。',
          },
          {
            q: 'InferpalはJetBrainsやNeovimで使えますか。',
            a: 'サイトによると、別のAgent Client Protocolパッケージで、計画、承認、取り消しとともに使えます。ゴーストテキストとデバッガーの手順はVisual StudioとVS Codeに残ります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Inferpalは、Visual StudioやVS Codeで、自分で動かすモデルサーバーに対するコーディングエージェントを、すべての書き込みを承認と取り消しの下に置いて使いたく、モデルを動かすグラフィックスメモリまたはネットワーク上のマシンがある開発者に向いています。プライバシーに関する主張は開発元のものとして扱い、それでも外へ出うるものの短いリストを確認し、レジストリへの問い合わせを避けたいならパッケージ名の確認をオフにし、本物のコードを任せる前に使い捨てのプロジェクトで承認と取り消しを試してください。コードをクラウドに送ってよく、設定もしたくないなら、開発元自身がクラウドアシスタントの方が適していると述べています。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Inferpal公式サイト](https://inferpal.estaxnet.fr/) — 公式サイト、機能、導入手順、よくある質問。',
          '[リポジトリとREADME](https://github.com/EstaxNet/Inferpal#readme) — 機能、プライバシー方針、GPL-3.0ライセンス。',
          '[プロバイダーガイド](https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md) — Ollama、LM Studio、OpenAI互換サーバー。',
          '[リモート推論ガイド](https://github.com/EstaxNet/Inferpal/blob/main/docs/remote-inference.md) — 別のマシンのモデルサーバーを使う方法。',
          '[リリースv1.9.4](https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4) — 2026年11月26日付のリリースノートとパッケージ一覧。',
          '[Visual Studio Marketplaceのページ](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) — Visual Studio向け拡張機能。',
          '[VS Code Marketplaceのページ](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) — VS Code向け拡張機能。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Cline](/ja/power-local-llm/cline-review) — VS Code向けの自律型コーディングエージェント',
          '[Kilo Code](/ja/power-local-llm/kilo-code-review) — モデル非依存のコーディングエージェント',
          '[Tabby](/ja/power-local-llm/tabby-review) — セルフホスト型の補完サーバー',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    theme: 'Coding Assistants',
    title: 'Inferpal评测：面向Visual Studio和VS Code的本地编码智能体',
    seoTitle: 'Inferpal评测：Visual Studio本地编码智能体',
    intro: '[Inferpal](https://inferpal.estaxnet.fr/)是一款免费的GPL-3.0许可编码智能体，在Visual Studio和VS Code中工作，并与你自己运行的模型服务器（如Ollama或LM Studio）通信。据其官网，没有账号、遥测，也没有Inferpal服务器，每次写入都要等待你批准。本评测针对2026年11月26日发布的1.9.4版，依据是2026年12月25日查阅的项目官网、README、两个文档页面和GitHub发布页；PromptQuorum没有安装或测试过它。',
    metaDescription: 'Inferpal评测：免费GPL-3.0编码智能体，用于Visual Studio和VS Code，使用你自己的Ollama或LM Studio。据官网，无账号、无遥测。',
    twitterDescription: 'Inferpal评测：面向Visual Studio和VS Code的免费GPL-3.0编码智能体，使用你自己的模型服务器。据官网，无账号、无遥测，每次写入都会先询问。',
    audience: '想在Visual Studio或VS Code中使用编码智能体、并使用自己运行的模型服务器的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'inferpal 评测',
    targetKeywords: [
      'inferpal 评测',
      'inferpal',
      'inferpal visual studio',
      '本地 ai 编码智能体 visual studio',
      '本地编码智能体 vs code ollama',
      'inferpal ollama',
    ],
    current_models_mentioned: [
      'Granite 4.2 8B',
      'Gemma 4 12B',
      'Qwen3.8 27B',
    ],
    current_hardware_mentioned: [
      '8 GB graphics memory',
    ],
    leadAnswerBlock: '**Inferpal是面向Visual Studio和VS Code的免费开源编码智能体，据开发者称，只会把你的代码发给你自己设置的模型服务器，例如Ollama、LM Studio、llama.cpp或vLLM。**　**需要权衡的是：它需要模型服务器，以及性能足够的显卡或网络中的另一台机器，而网站上的基准测试结果出自开发者自己。**',
    quickAnswerTop: {
      zh: {
        question: 'Inferpal会把我的代码发给云服务吗？',
        answer: '据开发者称不会。Inferpal只与你指定的模型服务器（在你的机器或网络上）通信，没有Inferpal服务器，也没有账号。不过在你设置或批准时，仍有一些内容会发出：你添加的MCP服务器、智能体请求的网页搜索或页面读取，以及它想添加的软件包名称（在公共注册表中核对）。',
        bullets: [
          'GPL-3.0许可，免费；你自己承担硬件和电费。',
          '可在Visual Studio 2026和2022以及VS Code中使用；其他编辑器使用单独的Agent Client Protocol包。',
          '需要Ollama或LM Studio之类的模型服务器，由你自行安装。',
          '最新版本：2026年11月26日发布的1.9.4。',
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
        label: '安装 Inferpal 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Inferpal 是什么？',
        anchor: 'what-is-inferpal',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用条件',
        anchor: 'requirements',
      },
      {
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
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
            text: 'Inferpal是面向Visual Studio和VS Code的免费GPL-3.0编码智能体，可配合你自己运行的模型服务器（如Ollama或LM Studio）使用。',
          },
          {
            type: 'plain-terms',
            text: '你安装扩展并指向自己的模型服务器，它就能在编辑器中规划、编辑、构建和调试；每次写入、命令和联网访问都等待你批准，每次运行都可撤销。',
          },
        ],
        items: [
          '价格：GPL-3.0，免费；成本是你自己的硬件和电费。',
          '平台：Visual Studio 2026和2022（17.14及以上），以及Windows、Linux和macOS上的VS Code；其他编辑器使用单独的包。',
          '本地还是云端：据开发者称，你的代码只发给你设置的模型服务器；没有Inferpal服务器。',
          '控制：据官网，每次写入都等待Allow卡片，一次点击即可撤销整个运行。',
          '维护情况：1.9.4版日期为2026年11月26日，因此不触发停更警告。',
        ],
        callouts: [
          {
            type: 'note',
            text: '基于2026年12月25日查阅的公开资料。PromptQuorum没有运行过Inferpal，因此未评估其实际表现。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Inferpal 之前',
        content: '**安装Inferpal前请确认四点：你需要自己的模型服务器、这需要什么硬件、哪些功能只在Visual Studio和VS Code中提供，以及仍可能离开你机器的内容。**',
        items: [
          '首先要知道：Inferpal是智能体，不是模型。据[官网的入门步骤](https://inferpal.estaxnet.fr/)，首次运行前需要安装Ollama或LM Studio并拉取模型；在Windows上，扩展可以为你安装Ollama。',
          '硬件：开发者自己的测试集没有测过8 GB以下的显存，也不推荐超过24 GB的配置，因为无法验证。服务器也可以运行在网络中的另一台机器上。',
          '注意：它会执行命令并编辑文件。据官网，每次写入、命令和联网访问都等待批准，克隆来的仓库可以收紧你的规则，但永远不能替你批准任何事，软件采用GPL-3.0许可。',
          '限制：幽灵文本补全和调试器步骤只在Visual Studio和VS Code中提供；据官网，Zed、JetBrains IDE、Qt Creator、Neovim和Emacs通过Agent Client Protocol获得该智能体。',
          '替代方案：[Cline](/zh/power-local-llm/cline-review)是适用于VS Code的Apache 2.0编码智能体，[Kilo Code](/zh/power-local-llm/kilo-code-review)是适用于VS Code、JetBrains和命令行的MIT智能体，[Tabby](/zh/power-local-llm/tabby-review)是自托管的补全服务器；此处均未测试。',
          '本页的价值：把留在你机器上的内容、仍可能发出的内容、开发者测过的硬件，以及让智能体编辑你的代码前该检查什么，集中在一处说明。',
        ],
        note: '2026年12月25日查阅；均为开发者的说法，不是测试结果。',
      },
      overview: {
        id: 'what-is-inferpal',
        title: 'Inferpal 是什么？',
        content: [
          '**Inferpal是一个住在Visual Studio和VS Code菜单里的编码智能体：它可以修复构建错误、编辑选中的代码、分析调试器中断、修复失败的测试并起草提交信息，全部面向你自己运行的模型服务器。**据官网，没有账号，自己的服务器无需API密钥，也没有遥测。',
          '项目由EstaxNet在GitHub上以GPL-3.0发布，官网为[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)。网站称其为EstaxNet的独立开源项目，没有给出公司地址或国家，因此这里不显示总部。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        itemHeadings: true,
        content: [
          '**Inferpal作为扩展从Visual Studio或VS Code的市场安装，也可使用下载的安装包。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': 'Visual Studio',
            '获取方法': '[Visual Studio Marketplace页面](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs)，或[发布页面](https://github.com/EstaxNet/Inferpal/releases/latest)上的.vsix',
          },
          {
            '项目': 'VS Code',
            '获取方法': '[VS Code Marketplace页面](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode)、据README的Open VSX，或发布页面上各平台的.vsix',
          },
          {
            '项目': '其他编辑器',
            '获取方法': '据官网，发布页面上按系统提供的Agent Client Protocol包',
          },
          {
            '项目': '官网',
            '获取方法': '[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/EstaxNet/Inferpal](https://github.com/EstaxNet/Inferpal)',
          },
          {
            '项目': '校验和',
            '获取方法': '据官网，每个GitHub发布包含SHA256SUMS.txt',
          },
        ],
        note: '核查的版本：1.9.4，据GitHub发布于2026年11月26日，是核查时的最新版本。PromptQuorum没有验证任何签名或校验和。',
      },
      requirements: {
        id: 'requirements',
        title: '使用条件',
        itemHeadings: true,
        content: [
          '**需要受支持的编辑器、模型服务器，以及足够所选模型使用的显存。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '编辑器',
            '来源说明': '据官网，Visual Studio 2026或2022（17.14及以上），或Windows、Linux和Apple芯片上的VS Code；发布包中也列出Intel版macOS构建',
          },
          {
            '项目': '模型服务器',
            '来源说明': 'Ollama、LM Studio、llama.cpp、vLLM或任何兼容OpenAI的服务器，可在本机或你的网络上',
          },
          {
            '项目': '显存',
            '来源说明': '开发者测过8 GB到24 GB；8 GB以下没有测过',
          },
          {
            '项目': '模型',
            '来源说明': '据README，任何支持工具调用的模型都可用；开发者在自己的测试集上列出Granite 4.2 8B、Gemma 4 12B和Qwen3.8 27B',
          },
          {
            '项目': 'API密钥',
            '来源说明': '自己的服务器无需；对要求密钥的OpenAI兼容端点为可选',
          },
          {
            '项目': '价格',
            '来源说明': '免费；据官网无席位费，也无按令牌计费',
          },
        ],
        note: '开发者公布的任务数（例如在8 GB显卡上Granite 4.2 8B完成14项编码任务中的14项）是在其自己的测试集上测得的，PromptQuorum没有复现。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**每一项都来自官网或README；均未经测试。**',
        ],
        items: [
          '**批准。**据官网，每次写入、命令和联网访问都等待卡片确认；按Enter允许，按Esc拒绝。',
          '**审阅与撤销。**写入前可看到diff，旧文件的副本会保留，一次点击即可撤销整个运行，在git仓库中也包括其命令所做的更改。',
          '**借助调试器修复测试。**/tdd命令会在真实调试器下重新运行失败的测试，并把异常、调用栈和局部变量值带入修复，适用于Visual Studio和VS Code。',
          '**编辑器菜单。**构建错误上的Fix with Inferpal、选中内容上的Edit with AI、调试器中断上的Analyze，以及测试资源管理器中的Fix Failing Tests。',
          '**补全与搜索。**输入时的幽灵文本补全，以及按含义和名称查找代码的搜索。',
          '**项目规则与MCP。**读取AGENTS.md、CLAUDE.md以及Copilot、Cursor、Cline、Roo和Continue的指令文件，并通过同样的批准机制使用MCP服务器。',
          '**导入。**/import命令读取Continue或Roo Code的配置，并在改动任何内容之前显示将要写入什么。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据开发者称，你的代码只发给你设置的模型服务器，没有Inferpal服务器、账号或遥测。**[README](https://github.com/EstaxNet/Inferpal#readme)说，模型运行在你选择的服务器上，可以是本机或你拥有的机器。',
          '**不过仍有些内容可能发出，开发者对此列出了清单。**包括你添加的MCP服务器、你建立索引的文档站点、智能体请求读取的网页搜索或页面，以及它想添加的软件包名称（在nuget.org、npm或PyPI等公共注册表中核对）；有一个设置可关闭该注册表核对。如果把Inferpal指向托管的OpenAI兼容端点，该提供方会看到你发送的内容。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum没有检查Inferpal的网络流量。能编辑文件并执行命令的智能体，需要像对待任何拥有此类权限的工具一样谨慎。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**不能把代码发给云端助手的开发者**（例如因保密协议或雇主政策），且能运行模型服务器。',
          '**Visual Studio用户**，官网在这里展示的功能最完整，包括调试器步骤和编辑器菜单。',
          '**共用一台GPU机器的团队**，因为据官网，每个编辑器都可以指向同一个共享的模型服务器。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**智能体质量。**PromptQuorum没有运行任何任务，因此没有评估Inferpal及其所列模型完成真实工作的能力；开发者公布的任务数来自其自己的测试集。',
          '**批准与撤销。**批准和撤销的设计是开发者的描述；PromptQuorum没有测试，请先在一次性项目上试用。',
          '**速度与适配。**开发者给出的速度和内存数据来自其自己的机器；这里没有测量任何一项，而且据官网，顶级云模型仍然更强。',
          '**软件包签名。**PromptQuorum没有核实扩展包是如何签名的。',
          '**平台。**幽灵文本和调试器只在Visual Studio和VS Code中提供；其他编辑器通过Agent Client Protocol获得精简的功能集。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Cline](/zh/power-local-llm/cline-review)',
            '许可证': 'Apache 2.0',
            '主要区别': '据目录条目，适用于VS Code、可编辑文件的自主编码智能体',
          },
          {
            '工具': '[Kilo Code](/zh/power-local-llm/kilo-code-review)',
            '许可证': 'MIT',
            '主要区别': '据目录条目，支持本地模型、适用于VS Code、JetBrains和命令行的模型无关编码智能体',
          },
          {
            '工具': '[Tabby](/zh/power-local-llm/tabby-review)',
            '许可证': 'Apache 2.0',
            '主要区别': '据目录条目，自托管的代码补全服务器',
          },
        ],
        note: '许可证与描述依据目录条目；均未与Inferpal对比测试。Inferpal采用GPL-3.0许可证。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Inferpal免费吗？',
            a: '是的。它采用GPL-3.0，据官网没有席位费、令牌账单或套餐。据开发者称，你只需承担自己的硬件和电费。',
          },
          {
            q: 'Inferpal可以离线使用吗？',
            a: '据开发者称，使用本地模型服务器时网络可以保持断开。网页搜索、页面读取和软件包名称核对在你允许时会使用网络。',
          },
          {
            q: 'Inferpal使用本地模型需要什么？',
            a: '需要Ollama或LM Studio之类的模型服务器和一个模型。开发者测过8 GB到24 GB显存的显卡，服务器也可以放在网络中的另一台机器上。',
          },
          {
            q: 'Inferpal能在JetBrains或Neovim中使用吗？',
            a: '据官网，可通过单独的Agent Client Protocol包使用，提供计划、批准和撤销；幽灵文本和调试器步骤仍只在Visual Studio和VS Code中。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Inferpal适合这样的开发者：想在Visual Studio或VS Code中使用面向自己运行的模型服务器的编码智能体，每次写入都有批准和撤销保护，并且有足够的显存或网络中的机器来托管模型。请把隐私说法当作开发者的说法：核对仍可能离开你机器的那份简短清单，若不想查询注册表就关闭软件包名称核对，并在把真实代码交给智能体之前，用一次性项目试验批准和撤销。如果你的代码可以发往云服务、又不想做任何设置，开发者自己也说云端助手是更好的选择。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Inferpal官网](https://inferpal.estaxnet.fr/) — 官方网站、功能、安装步骤和问答。',
          '[仓库与README](https://github.com/EstaxNet/Inferpal#readme) — 功能、隐私立场和GPL-3.0许可证。',
          '[提供方指南](https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md) — Ollama、LM Studio和兼容OpenAI的服务器。',
          '[远程推理指南](https://github.com/EstaxNet/Inferpal/blob/main/docs/remote-inference.md) — 使用另一台机器上的模型服务器。',
          '[版本v1.9.4](https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4) — 2026年11月26日的发布说明和软件包列表。',
          '[Visual Studio Marketplace页面](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) — Visual Studio扩展。',
          '[VS Code Marketplace页面](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) — VS Code扩展。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Cline](/zh/power-local-llm/cline-review) — 适用于VS Code的自主编码智能体',
          '[Kilo Code](/zh/power-local-llm/kilo-code-review) — 模型无关的编码智能体',
          '[Tabby](/zh/power-local-llm/tabby-review) — 自托管的补全服务器',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    theme: 'Coding Assistants',
    title: 'مراجعة Inferpal: وكيل برمجة محلي لـ Visual Studio وVS Code',
    seoTitle: 'مراجعة Inferpal: وكيل برمجة محلي لـ Visual Studio وVS Code',
    intro: '[Inferpal](https://inferpal.estaxnet.fr/) وكيل برمجة مجاني بترخيص GPL-3.0 يعمل داخل Visual Studio وVS Code ويتحدث مع خادم نماذج تشغّله بنفسك، مثل Ollama أو LM Studio. بحسب موقعه، لا يوجد حساب ولا تتبّع (telemetry) ولا خادم Inferpal، وكل عملية كتابة تنتظر موافقتك. تغطي هذه المراجعة الإصدار 1.9.4 الصادر في 26 نوفمبر 2026، وتستند إلى موقع المشروع وملف README وصفحتين من التوثيق وإصدار GitHub التي قُرئت في 25 ديسمبر 2026؛ لم تثبّته PromptQuorum ولم تختبره.',
    metaDescription: 'مراجعة Inferpal: وكيل برمجة مجاني بترخيص GPL-3.0 لـ Visual Studio وVS Code مع Ollama أو LM Studio لديك. بحسب موقعه لا حساب ولا تتبّع.',
    twitterDescription: 'مراجعة Inferpal: وكيل برمجة مجاني بترخيص GPL-3.0 لـ Visual Studio وVS Code مع خادم النماذج الخاص بك. بحسب موقعه لا حساب ولا تتبّع، وكل كتابة تسأل أولًا.',
    audience: 'المطوّرون الذين يريدون وكيل برمجة في Visual Studio أو VS Code مع خادم نماذج يشغّلونه بأنفسهم.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة inferpal',
    targetKeywords: [
      'مراجعة inferpal',
      'inferpal',
      'inferpal visual studio',
      'وكيل برمجة ذكاء اصطناعي محلي visual studio',
      'وكيل برمجة محلي vs code ollama',
      'inferpal ollama',
    ],
    current_models_mentioned: [
      'Granite 4.2 8B',
      'Gemma 4 12B',
      'Qwen3.8 27B',
    ],
    current_hardware_mentioned: [
      '8 GB graphics memory',
    ],
    leadAnswerBlock: '**Inferpal وكيل برمجة مجاني ومفتوح المصدر لـ Visual Studio وVS Code يرسل، بحسب المطوّر، شيفرتك فقط إلى خادم نماذج تُعدّه أنت، مثل Ollama أو LM Studio أو llama.cpp أو vLLM.** **الأمر الذي يستحق الموازنة: يحتاج إلى خادم نماذج وبطاقة رسوميات قادرة أو جهاز في شبكتك، ونتائج الاختبارات في موقعه هي نتائج المطوّر نفسه.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Inferpal شيفرتي إلى خدمة سحابية؟',
        answer: 'بحسب المطوّر، لا. يتحدث Inferpal مع خادم النماذج الذي توجّهه إليه، على جهازك أو في شبكتك، ولا يوجد خادم Inferpal ولا حساب. ومع ذلك قد يخرج بعض الأشياء عندما تُعدّها أو توافق عليها: خوادم MCP التي تضيفها، وبحث ويب أو قراءة صفحة يطلب الوكيل إذنها، واسم حزمة يريد إضافتها يُتحقق منه في سجل عام.',
        bullets: [
          'ترخيص GPL-3.0 ومجاني؛ تتحمل تكلفة عتادك والكهرباء.',
          'يعمل في Visual Studio 2026 و2022 وفي VS Code؛ وتستخدم المحررات الأخرى حزمة منفصلة لـ Agent Client Protocol.',
          'يحتاج إلى خادم نماذج مثل Ollama أو LM Studio تثبّته بنفسك.',
          'أحدث إصدار: 1.9.4 بتاريخ 26 نوفمبر 2026.',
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
        label: 'قبل تثبيت Inferpal',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Inferpal؟',
        anchor: 'what-is-inferpal',
      },
      {
        label: 'طريقة الحصول عليه',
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
            text: 'Inferpal وكيل برمجة مجاني بترخيص GPL-3.0 لـ Visual Studio وVS Code يعمل مع خادم نماذج تشغّله بنفسك، مثل Ollama أو LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت الإضافة وتوجّهها إلى خادم النماذج الخاص بك، فتخطط وتعدّل وتبني وتصحّح الأخطاء في محررك؛ وكل كتابة وأمر ووصول إلى الويب ينتظر موافقتك، ويمكن التراجع عن كل تشغيل.',
          },
        ],
        items: [
          'السعر: مجاني بترخيص GPL-3.0؛ التكلفة هي عتادك والكهرباء.',
          'المنصة: Visual Studio 2026 و2022 (من 17.14) وVS Code على Windows وLinux وmacOS؛ والمحررات الأخرى عبر حزمة منفصلة.',
          'محلي أم سحابي: بحسب المطوّر، تذهب شيفرتك فقط إلى خادم النماذج الذي تحدده؛ ولا يوجد خادم Inferpal.',
          'التحكم: بحسب الموقع، تنتظر كل كتابة بطاقة Allow، وبنقرة واحدة تتراجع عن تشغيل كامل.',
          'الصيانة: الإصدار 1.9.4 بتاريخ 26 نوفمبر 2026، فلا ينطبق تحذير توقف المشروع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى مصادر عامة قُرئت في 25 ديسمبر 2026. لم تشغّل PromptQuorum تطبيق Inferpal، لذا لم يُقيَّم مدى جودة أدائه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Inferpal',
        content: '**تحقق من أربعة أمور قبل تثبيت Inferpal: أنك تحتاج إلى خادم نماذج خاص بك، وما العتاد الذي يتطلبه، وأي الميزات موجودة في Visual Studio وVS Code فقط، وما قد يخرج من جهازك رغم ذلك.**',
        items: [
          'أول ما ينبغي معرفته: Inferpal هو الوكيل لا النموذج. بحسب [خطوات البدء في الموقع](https://inferpal.estaxnet.fr/)، تثبّت Ollama أو LM Studio وتنزّل نموذجًا قبل التشغيل الأول؛ وفي Windows يمكن للإضافة تثبيت Ollama لك.',
          'العتاد: لم تقِس مجموعة اختبارات المطوّر نفسه شيئًا دون 8 GB من ذاكرة الرسوميات ولا توصي بشيء فوق 24 GB لأنه لم يمكن التحقق منه. ويمكن أيضًا تشغيل الخادم على جهاز آخر في شبكتك.',
          'تنبيه: ينفّذ أوامر ويعدّل ملفات. بحسب الموقع، تنتظر كل كتابة وأمر ووصول إلى الويب موافقة، ويمكن لمستودع مُستنسَخ أن يشدّد قواعدك لكنه لا يوافق على شيء نيابة عنك أبدًا، والبرنامج مرخّص بـ GPL-3.0.',
          'حدود: الإكمال بالنص الشبحي وخطوة المصحّح (debugger) موجودان في Visual Studio وVS Code فقط؛ أما Zed ومحررات JetBrains وQt Creator وNeovim وEmacs فتحصل على الوكيل عبر Agent Client Protocol، بحسب الموقع.',
          'بدائل: [Cline](/ar/power-local-llm/cline-review) وكيل برمجة بترخيص Apache 2.0 لـ VS Code، و[Kilo Code](/ar/power-local-llm/kilo-code-review) وكيل MIT لـ VS Code وJetBrains وسطر الأوامر، و[Tabby](/ar/power-local-llm/tabby-review) خادم إكمال مستضاف ذاتيًا؛ لم يُختبر أي منها هنا.',
          'ما تضيفه هذه الصفحة: ما يبقى على جهازك، وما قد يخرج رغم ذلك، وأي عتاد قاسه المطوّر، وما ينبغي فحصه قبل أن تدع وكيلًا يعدّل شيفرتك، في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ هذه أقوال المطوّر وليست نتائج اختبار.',
      },
      overview: {
        id: 'what-is-inferpal',
        title: 'ما هو Inferpal؟',
        content: [
          '**Inferpal وكيل برمجة يعيش في قوائم Visual Studio وVS Code: يمكنه إصلاح خطأ بناء، وتعديل تحديد، وتحليل توقف المصحّح، وإصلاح اختبار فاشل، وصياغة رسالة commit، كل ذلك مقابل خادم نماذج تشغّله.** بحسب موقعه، لا يوجد حساب ولا مفتاح API لخادمك الخاص ولا تتبّع.',
          'يُنشر المشروع على GitHub بواسطة EstaxNet بترخيص GPL-3.0، وموقعه [inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/). يصفه الموقع بأنه مشروع مفتوح المصدر مستقل من EstaxNet ولا يذكر عنوان شركة ولا بلدًا، لذا لا يُعرض هنا مقر.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُثبَّت Inferpal كإضافة من متجر Visual Studio أو VS Code أو من حزمة منزَّلة.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Visual Studio',
            'كيفية الحصول عليه': '[صفحة Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) أو ملف .vsix في [صفحة الإصدارات](https://github.com/EstaxNet/Inferpal/releases/latest)',
          },
          {
            'الخيار': 'VS Code',
            'كيفية الحصول عليه': '[صفحة VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) أو Open VSX بحسب README أو ملف .vsix لكل منصة في صفحة الإصدارات',
          },
          {
            'الخيار': 'محررات أخرى',
            'كيفية الحصول عليه': 'بحسب الموقع، حزمة Agent Client Protocol لكل نظام من صفحة الإصدارات',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/EstaxNet/Inferpal](https://github.com/EstaxNet/Inferpal)',
          },
          {
            'الخيار': 'مجاميع التحقق',
            'كيفية الحصول عليه': 'بحسب الموقع، ملف SHA256SUMS.txt في كل إصدار على GitHub',
          },
        ],
        note: 'الإصدار المفحوص: 1.9.4، صدر في 26 نوفمبر 2026 بحسب GitHub، وهو الأحدث وقت الفحص. لم تتحقق PromptQuorum من أي توقيع أو مجموع تحقق.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: [
          '**تحتاج إلى محرر مدعوم وخادم نماذج، مع ذاكرة رسوميات كافية للنموذج الذي تختاره.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'المحرر',
            'ما تقوله المصادر': 'Visual Studio 2026 أو 2022 من 17.14، أو VS Code على Windows وLinux وApple silicon بحسب الموقع؛ وتضم الإصدارات أيضًا بناءات macOS لمعالجات Intel',
          },
          {
            'البند': 'خادم النماذج',
            'ما تقوله المصادر': 'Ollama أو LM Studio أو llama.cpp أو vLLM أو أي خادم متوافق مع OpenAI، على هذا الجهاز أو في شبكتك',
          },
          {
            'البند': 'ذاكرة الرسوميات',
            'ما تقوله المصادر': 'قاس المطوّر من 8 GB إلى 24 GB؛ ولم يُقَس شيء دون 8 GB',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'بحسب README يعمل أي نموذج يستدعي الأدوات؛ ويذكر المطوّر Granite 4.2 8B وGemma 4 12B وQwen3.8 27B في اختباراته الخاصة',
          },
          {
            'البند': 'مفتاح API',
            'ما تقوله المصادر': 'غير لازم لخادمك الخاص؛ اختياري لنقطة نهاية متوافقة مع OpenAI تطلب مفتاحًا',
          },
          {
            'البند': 'السعر',
            'ما تقوله المصادر': 'مجاني؛ بلا رسوم مقاعد ولا فاتورة رموز (tokens)، بحسب الموقع',
          },
        ],
        note: 'أعداد المهام التي ينشرها المطوّر (مثل 14 من 14 مهمة برمجة لنموذج Granite 4.2 8B على بطاقة 8 GB) هي قياسات على مجموعة اختباراته الخاصة؛ لم تكررها PromptQuorum.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**كل بند مأخوذ من الموقع أو ملف README؛ ولم يُختبر شيء منها.**',
        ],
        items: [
          '**الموافقات.** كل كتابة وأمر ووصول إلى الويب ينتظر بطاقة؛ Enter للسماح وEsc للرفض، بحسب الموقع.',
          '**المراجعة والتراجع.** ترى الفرق (diff) قبل الكتابة، وتُحفظ نسخة من الملف القديم، وبنقرة واحدة تتراجع عن تشغيل كامل، بما في ذلك ما غيّرته أوامره في مستودع git.',
          '**إصلاح الاختبارات بمساعدة المصحّح.** يعيد الأمر /tdd تشغيل اختبار فاشل تحت مصحّح حقيقي ويمرّر الاستثناء ومكدّس الاستدعاءات والقيم المحلية إلى الإصلاح، في Visual Studio وVS Code.',
          '**قوائم المحرر.** Fix with Inferpal عند خطأ بناء، وEdit with AI على تحديد، وAnalyze عند توقف المصحّح، وFix Failing Tests في مستكشف الاختبارات.',
          '**الإكمال والبحث.** إكمال بالنص الشبحي أثناء الكتابة وبحث يجد الشيفرة بالمعنى وبالاسم.',
          '**قواعد المشروع وMCP.** يقرأ AGENTS.md وCLAUDE.md وملفات تعليمات Copilot وCursor وCline وRoo وContinue، ويستخدم خوادم MCP عبر الموافقات نفسها.',
          '**الاستيراد.** يقرأ الأمر /import إعداد Continue أو Roo Code ويعرض ما سيكتبه قبل تغيير أي شيء.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المطوّر، تذهب شيفرتك فقط إلى خادم النماذج الذي تحدده، ولا يوجد خادم Inferpal ولا حساب ولا تتبّع.** يقول [README](https://github.com/EstaxNet/Inferpal#readme) إن النموذج يعمل على خادم من اختيارك، على هذا الحاسوب أو على جهاز تملكه.',
          '**ومع ذلك قد يخرج بعض الأشياء، ويسردها المطوّر.** وهي خوادم MCP التي تضيفها، وموقع توثيق تفهرسه، وبحث ويب أو صفحة يطلب الوكيل قراءتها، واسم حزمة يريد إضافتها يُتحقق منه في سجلها العام مثل nuget.org أو npm أو PyPI؛ ويوقف إعداد واحد هذا التحقق من السجل. وإذا وجّهت Inferpal إلى نقطة نهاية مستضافة متوافقة مع OpenAI، فإن ذلك المزوّد يرى ما ترسله.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة في Inferpal. الوكيل الذي يعدّل الملفات وينفّذ الأوامر يتطلب الحذر نفسه الذي تتطلبه أي أداة بهذه الصلاحيات.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مطوّرون لا يستطيعون إرسال الشيفرة إلى مساعد سحابي،** مثلًا بسبب اتفاقية سرية أو سياسة صاحب العمل، ويستطيعون تشغيل خادم نماذج.',
          '**مستخدمو Visual Studio،** حيث يعرض الموقع أكمل مجموعة ميزات، بما فيها خطوة المصحّح وقوائم المحرر.',
          '**فرق تتشارك جهاز GPU،** لأن الموقع يقول إن كل محرر يمكنه الإشارة إلى خادم نماذج مشترك.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الوكيل.** لم تنفّذ PromptQuorum أي مهمة، فلم يُقيَّم مدى جودة أداء Inferpal والنماذج التي يذكرها في عمل حقيقي؛ وأعداد المهام لدى المطوّر مصدرها اختباراته الخاصة.',
          '**الموافقات والتراجع.** تصميم الموافقة والتراجع هو وصف المطوّر؛ لم تختبره PromptQuorum، فجرّبه أولًا على مشروع للتجربة.',
          '**السرعة والملاءمة.** أرقام السرعة والذاكرة لدى المطوّر من أجهزته الخاصة؛ ولم يُقَس أي منها هنا، وبحسب الموقع ما زالت النماذج السحابية المتقدمة تذهب أبعد.',
          '**توقيع الحزم.** لم تتحقق PromptQuorum من كيفية توقيع حزم الإضافة.',
          '**المنصات.** النص الشبحي والمصحّح في Visual Studio وVS Code فقط؛ وتحصل المحررات الأخرى على مجموعة مخفّضة عبر Agent Client Protocol.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[Cline](/ar/power-local-llm/cline-review)',
            'الترخيص': 'Apache 2.0',
            'الفرق الرئيسي': 'وكيل برمجة مستقل لـ VS Code مع تحرير الملفات، بحسب بطاقة الدليل',
          },
          {
            'الأداة': '[Kilo Code](/ar/power-local-llm/kilo-code-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'وكيل برمجة غير مرتبط بنموذج لـ VS Code وJetBrains وسطر الأوامر مع دعم النماذج المحلية، بحسب بطاقة الدليل',
          },
          {
            'الأداة': '[Tabby](/ar/power-local-llm/tabby-review)',
            'الترخيص': 'Apache 2.0',
            'الفرق الرئيسي': 'خادم إكمال شيفرة مستضاف ذاتيًا، بحسب بطاقة الدليل',
          },
        ],
        note: 'التراخيص والأوصاف من بطاقات الدليل؛ لم يُختبر أي منها مقابل Inferpal. ترخيص Inferpal هو GPL-3.0.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Inferpal مجاني؟',
            a: 'نعم. هو بترخيص GPL-3.0، وبحسب الموقع لا توجد رسوم مقاعد ولا فاتورة رموز ولا خطة. تدفع تكلفة عتادك والكهرباء، بحسب المطوّر.',
          },
          {
            q: 'هل يعمل Inferpal دون اتصال؟',
            a: 'بحسب المطوّر، مع خادم نماذج محلي يمكن أن تبقى الشبكة مفصولة. أما بحث الويب وقراءة الصفحات والتحقق من اسم الحزمة فتستخدم الشبكة عندما تسمح بها.',
          },
          {
            q: 'ماذا يحتاج Inferpal لاستخدام نموذج محلي؟',
            a: 'خادم نماذج مثل Ollama أو LM Studio ونموذجًا. قاس المطوّر بطاقات من 8 GB إلى 24 GB من ذاكرة الرسوميات، ويمكن أن يكون الخادم على جهاز آخر في شبكتك.',
          },
          {
            q: 'هل يعمل Inferpal في JetBrains أو Neovim؟',
            a: 'بحسب الموقع، عبر حزمة Agent Client Protocol منفصلة، مع الخطط والموافقات والتراجع؛ ويبقى النص الشبحي وخطوة المصحّح في Visual Studio وVS Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Inferpal المطوّرين الذين يريدون في Visual Studio أو VS Code وكيل برمجة مقابل خادم نماذج يشغّلونه، مع وضع كل كتابة خلف موافقة وتراجع، ولديهم ذاكرة الرسوميات أو جهاز في شبكتهم لاستضافة نموذج. تعامل مع ادعاء الخصوصية على أنه ادعاء المطوّر: افحص القائمة القصيرة لما قد يخرج من جهازك رغم ذلك، وأبقِ التحقق من أسماء الحزم معطّلًا إن لم ترغب في استعلامات السجل، وجرّب الموافقات والتراجع على مشروع للتجربة قبل أن تأتمن وكيلًا على شيفرة حقيقية. وإذا كان يجوز أن تذهب شيفرتك إلى خدمة سحابية ولا تريد أي إعداد، فالمطوّر نفسه يقول إن المساعد السحابي هو الخيار الأفضل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Inferpal](https://inferpal.estaxnet.fr/) — الموقع الرسمي والميزات وخطوات التثبيت والأسئلة.',
          '[المستودع وREADME](https://github.com/EstaxNet/Inferpal#readme) — الميزات وموقف الخصوصية وترخيص GPL-3.0.',
          '[دليل المزوّدين](https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md) — Ollama وLM Studio والخوادم المتوافقة مع OpenAI.',
          '[دليل الاستدلال عن بُعد](https://github.com/EstaxNet/Inferpal/blob/main/docs/remote-inference.md) — استخدام خادم نماذج على جهاز آخر.',
          '[الإصدار v1.9.4](https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4) — ملاحظات إصدار 26 نوفمبر 2026 وقائمة الحزم.',
          '[صفحة Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) — إضافة Visual Studio.',
          '[صفحة VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) — إضافة VS Code.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Cline](/ar/power-local-llm/cline-review) — وكيل برمجة مستقل لـ VS Code',
          '[Kilo Code](/ar/power-local-llm/kilo-code-review) — وكيل برمجة غير مرتبط بنموذج',
          '[Tabby](/ar/power-local-llm/tabby-review) — خادم إكمال مستضاف ذاتيًا',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Coding Assistants',
    title: 'Inferpal 리뷰: Visual Studio와 VS Code용 로컬 코딩 에이전트',
    seoTitle: 'Inferpal 리뷰: Visual Studio용 로컬 코딩 에이전트',
    intro: '[Inferpal](https://inferpal.estaxnet.fr/)은 Visual Studio와 VS Code 안에서 동작하며 Ollama나 LM Studio처럼 직접 운영하는 모델 서버와 통신하는 GPL-3.0 라이선스의 무료 코딩 에이전트입니다. 공식 사이트에 따르면 계정, 텔레메트리, Inferpal 서버가 없고 모든 쓰기는 승인을 기다립니다. 이 리뷰는 2026년 11월 26일 공개된 1.9.4 버전을 다루며, 2026년 12월 25일에 확인한 프로젝트 사이트, README, 문서 두 페이지, GitHub 릴리스에 근거합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Inferpal 리뷰: 내 Ollama나 LM Studio를 쓰는 Visual Studio와 VS Code용 GPL-3.0 무료 코딩 에이전트. 공식 사이트에 따르면 계정과 텔레메트리가 없습니다.',
    twitterDescription: 'Inferpal 리뷰: 자체 모델 서버로 동작하는 Visual Studio와 VS Code용 GPL-3.0 무료 코딩 에이전트. 공식 사이트에 따르면 계정과 텔레메트리가 없고 모든 쓰기는 먼저 확인합니다.',
    audience: '직접 운영하는 모델 서버로 Visual Studio나 VS Code에서 코딩 에이전트를 쓰고 싶은 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'inferpal 리뷰',
    targetKeywords: [
      'inferpal 리뷰',
      'inferpal',
      'inferpal visual studio',
      '로컬 ai 코딩 에이전트 visual studio',
      '로컬 코딩 에이전트 vs code ollama',
      'inferpal ollama',
    ],
    current_models_mentioned: [
      'Granite 4.2 8B',
      'Gemma 4 12B',
      'Qwen3.8 27B',
    ],
    current_hardware_mentioned: [
      '8 GB graphics memory',
    ],
    leadAnswerBlock: '**Inferpal은 Visual Studio와 VS Code용 무료 오픈소스 코딩 에이전트로, 개발자에 따르면 코드를 Ollama, LM Studio, llama.cpp, vLLM 같은 직접 설정한 모델 서버에만 보냅니다.** **따져 볼 점: 모델 서버와 성능이 충분한 그래픽 카드 또는 네트워크의 다른 기기가 필요하며, 사이트의 벤치마크 결과는 개발자 자신의 것입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Inferpal은 내 코드를 클라우드 서비스로 보내나요?',
        answer: '개발자에 따르면 보내지 않습니다. Inferpal은 지정한 모델 서버(내 기기 또는 네트워크)와만 통신하며 Inferpal 서버도 계정도 없습니다. 다만 설정하거나 승인하면 일부가 나갈 수 있습니다. 추가한 MCP 서버, 에이전트가 허락을 구하는 웹 검색이나 페이지 읽기, 추가하려는 패키지 이름을 공개 레지스트리에서 확인하는 것입니다.',
        bullets: [
          'GPL-3.0 라이선스에 무료이며, 자신의 하드웨어와 전기 요금을 부담합니다.',
          'Visual Studio 2026과 2022, VS Code에서 동작하며 다른 편집기는 별도의 Agent Client Protocol 패키지를 씁니다.',
          'Ollama나 LM Studio 같은 모델 서버가 필요하며 직접 설치합니다.',
          '최신 릴리스는 2026년 11월 26일의 1.9.4입니다.',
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
        label: 'Inferpal 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Inferpal란?',
        anchor: 'what-is-inferpal',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 환경',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '누구에게 적합한가',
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
            text: 'Inferpal은 Ollama나 LM Studio처럼 직접 운영하는 모델 서버와 함께 쓰는 Visual Studio와 VS Code용 GPL-3.0 무료 코딩 에이전트입니다.',
          },
          {
            type: 'plain-terms',
            text: '확장을 설치하고 자신의 모델 서버를 지정하면 편집기 안에서 계획, 편집, 빌드, 디버깅을 하며, 모든 쓰기, 명령, 웹 접근은 승인을 기다리고 각 실행은 되돌릴 수 있습니다.',
          },
        ],
        items: [
          '가격: GPL-3.0으로 무료이며 비용은 자신의 하드웨어와 전기 요금입니다.',
          '플랫폼: Visual Studio 2026과 2022(17.14 이상), Windows, Linux, macOS의 VS Code이며 다른 편집기는 별도 패키지를 씁니다.',
          '로컬 또는 클라우드: 개발자에 따르면 코드는 설정한 모델 서버에만 가며 Inferpal 서버는 없습니다.',
          '제어: 사이트에 따르면 모든 쓰기는 Allow 카드를 기다리고 한 번의 클릭으로 실행 전체를 되돌립니다.',
          '유지보수: 릴리스 1.9.4는 2026년 11월 26일자이므로 방치 프로젝트 경고는 적용되지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 공개 자료에 근거합니다. PromptQuorum은 Inferpal을 실행하지 않았으므로 성능은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Inferpal 설치 전에',
        content: '**Inferpal을 설치하기 전에 네 가지를 확인하십시오. 자신의 모델 서버가 필요하다는 점, 그에 필요한 하드웨어, Visual Studio와 VS Code에만 있는 기능, 그래도 기기 밖으로 나갈 수 있는 것입니다.**',
        items: [
          '먼저 알아 둘 점: Inferpal은 에이전트이지 모델이 아닙니다. [사이트의 시작 단계](https://inferpal.estaxnet.fr/)에 따르면 첫 실행 전에 Ollama나 LM Studio를 설치하고 모델을 받아야 하며, Windows에서는 확장이 Ollama를 대신 설치해 줄 수 있습니다.',
          '하드웨어: 개발자 자체 테스트는 그래픽 메모리 8 GB 미만을 측정하지 않았고 검증할 수 없어 24 GB 초과도 권하지 않습니다. 서버는 네트워크의 다른 기기에서 실행할 수도 있습니다.',
          '주의: 명령을 실행하고 파일을 편집합니다. 사이트에 따르면 모든 쓰기, 명령, 웹 접근은 승인을 기다리고, 클론한 저장소는 규칙을 강화할 수는 있어도 대신 승인할 수는 없으며, 소프트웨어는 GPL-3.0 라이선스입니다.',
          '제한: 고스트 텍스트 자동 완성과 디버거 단계는 Visual Studio와 VS Code에만 있으며, 사이트에 따르면 Zed, JetBrains IDE, Qt Creator, Neovim, Emacs는 Agent Client Protocol로 에이전트를 받습니다.',
          '대안: [Cline](/ko/power-local-llm/cline-review)은 VS Code용 Apache 2.0 코딩 에이전트, [Kilo Code](/ko/power-local-llm/kilo-code-review)는 VS Code, JetBrains, 명령줄용 MIT 에이전트, [Tabby](/ko/power-local-llm/tabby-review)는 자체 호스팅 자동 완성 서버입니다. 어느 것도 여기서 테스트하지 않았습니다.',
          '이 페이지가 더하는 것: 기기에 머무는 것, 그래도 나갈 수 있는 것, 개발자가 측정한 하드웨어, 에이전트에게 코드를 편집하게 하기 전에 확인할 것을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, 개발자의 주장이지 테스트 결과가 아닙니다.',
      },
      overview: {
        id: 'what-is-inferpal',
        title: 'Inferpal란?',
        content: [
          '**Inferpal은 Visual Studio와 VS Code의 메뉴 안에서 동작하는 코딩 에이전트입니다. 빌드 오류 수정, 선택 영역 편집, 디버거 중단 분석, 실패한 테스트 수리, 커밋 메시지 초안 작성을 직접 운영하는 모델 서버를 상대로 할 수 있습니다.** 공식 사이트에 따르면 계정도, 자체 서버용 API 키도, 텔레메트리도 없습니다.',
          '프로젝트는 EstaxNet이 GPL-3.0으로 GitHub에 공개했으며 사이트는 [inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)입니다. 사이트는 EstaxNet의 독립 오픈소스 프로젝트라고만 밝히고 회사 주소나 국가를 제시하지 않으므로 여기서는 본사를 표시하지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**Inferpal은 Visual Studio 또는 VS Code 마켓플레이스의 확장으로, 또는 내려받은 패키지로 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Visual Studio',
            '받는 방법': '[Visual Studio Marketplace 페이지](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) 또는 [릴리스 페이지](https://github.com/EstaxNet/Inferpal/releases/latest)의 .vsix',
          },
          {
            '항목': 'VS Code',
            '받는 방법': '[VS Code Marketplace 페이지](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode), README에 따른 Open VSX, 또는 릴리스 페이지의 플랫폼별 .vsix',
          },
          {
            '항목': '다른 편집기',
            '받는 방법': '사이트에 따르면 릴리스 페이지의 시스템별 Agent Client Protocol 패키지',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[inferpal.estaxnet.fr](https://inferpal.estaxnet.fr/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/EstaxNet/Inferpal](https://github.com/EstaxNet/Inferpal)',
          },
          {
            '항목': '체크섬',
            '받는 방법': '사이트에 따르면 각 GitHub 릴리스의 SHA256SUMS.txt',
          },
        ],
        note: '확인한 버전: 1.9.4, GitHub에 따르면 2026년 11월 26일 공개되었으며 확인 시점의 최신입니다. PromptQuorum은 서명이나 체크섬을 검증하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 환경',
        itemHeadings: true,
        content: [
          '**지원되는 편집기와 모델 서버, 그리고 선택한 모델에 충분한 그래픽 메모리가 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': '편집기',
            '출처 내용': '사이트에 따르면 Visual Studio 2026 또는 2022(17.14 이상), 또는 Windows, Linux, Apple 실리콘의 VS Code이며, 릴리스에는 Intel macOS 빌드도 있습니다',
          },
          {
            '항목': '모델 서버',
            '출처 내용': 'Ollama, LM Studio, llama.cpp, vLLM 또는 OpenAI 호환 서버, 이 기기 또는 네트워크',
          },
          {
            '항목': '그래픽 메모리',
            '출처 내용': '개발자는 8 GB에서 24 GB까지 측정했으며 8 GB 미만은 측정하지 않았습니다',
          },
          {
            '항목': '모델',
            '출처 내용': 'README에 따르면 도구 호출을 지원하는 모델이면 동작하며, 개발자는 자체 벤치에서 Granite 4.2 8B, Gemma 4 12B, Qwen3.8 27B를 언급합니다',
          },
          {
            '항목': 'API 키',
            '출처 내용': '자체 서버에는 불필요하며, 키를 요구하는 OpenAI 호환 엔드포인트에서는 선택 사항',
          },
          {
            '항목': '가격',
            '출처 내용': '무료이며 사이트에 따르면 좌석 요금도 토큰 요금도 없습니다',
          },
        ],
        note: '개발자가 공개한 작업 수(예: 8 GB 카드에서 Granite 4.2 8B가 코딩 작업 14개 중 14개)는 자체 벤치에서의 측정값이며 PromptQuorum은 재현하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**각 항목은 공식 사이트 또는 README에 근거하며 아무것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**승인.** 사이트에 따르면 모든 쓰기, 명령, 웹 접근이 카드에서 승인을 기다리며, Enter는 허용, Esc는 거부입니다.',
          '**검토와 되돌리기.** 쓰기 전에 diff를 보고, 이전 파일의 사본이 남으며, 한 번의 클릭으로 실행 전체를 되돌립니다. git 저장소에서는 명령이 바꾼 내용도 포함합니다.',
          '**디버거를 쓴 테스트 수리.** /tdd 명령은 실패한 테스트를 실제 디버거에서 다시 실행하고 예외, 호출 스택, 지역 값을 수정에 전달합니다(Visual Studio와 VS Code).',
          '**편집기 메뉴.** 빌드 오류의 Fix with Inferpal, 선택 영역의 Edit with AI, 디버거 중단의 Analyze, 테스트 탐색기의 Fix Failing Tests.',
          '**자동 완성과 검색.** 입력 중 고스트 텍스트 완성과 의미와 이름으로 코드를 찾는 검색.',
          '**프로젝트 규칙과 MCP.** AGENTS.md, CLAUDE.md와 Copilot, Cursor, Cline, Roo, Continue의 지침 파일을 읽고 같은 승인 아래 MCP 서버를 씁니다.',
          '**가져오기.** /import 명령은 Continue나 Roo Code 설정을 읽고 무엇을 쓸지 먼저 보여 준 뒤에야 바꿉니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개발자에 따르면 코드는 설정한 모델 서버에만 가며 Inferpal 서버, 계정, 텔레메트리는 없습니다.** [README](https://github.com/EstaxNet/Inferpal#readme)는 모델이 선택한 서버(이 컴퓨터 또는 소유한 기기)에서 실행된다고 설명합니다.',
          '**그래도 나갈 수 있는 것이 있으며 개발자가 목록으로 밝힙니다.** 추가한 MCP 서버, 색인한 문서 사이트, 에이전트가 읽으려는 웹 검색이나 페이지, 추가하려는 패키지의 이름을 nuget.org, npm, PyPI 같은 공개 레지스트리에서 확인하는 것입니다. 이 레지스트리 확인은 설정 하나로 끌 수 있습니다. 호스팅된 OpenAI 호환 엔드포인트를 지정하면 그 제공업체가 보낸 내용을 봅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자의 주장이며 감사 결과가 아닙니다. PromptQuorum은 Inferpal의 네트워크 트래픽을 검사하지 않았습니다. 파일을 편집하고 명령을 실행하는 에이전트는 그런 권한을 가진 어떤 도구와도 같은 주의가 필요합니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**코드를 클라우드 어시스턴트에 보낼 수 없는 개발자**(예: NDA나 고용주 정책)로 모델 서버를 운영할 수 있는 사람.',
          '**Visual Studio 사용자.** 사이트가 디버거 단계와 편집기 메뉴를 포함해 가장 완전한 기능을 보여 주는 곳입니다.',
          '**GPU 기기를 공유하는 팀.** 사이트에 따르면 각 편집기가 공유 모델 서버를 가리킬 수 있습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**에이전트 품질.** PromptQuorum은 작업을 실행하지 않았으므로 Inferpal과 언급된 모델이 실제 업무를 얼마나 잘 하는지 평가하지 않았으며, 개발자의 작업 수는 자체 벤치에서 나온 것입니다.',
          '**승인과 되돌리기.** 승인과 되돌리기 설계는 개발자의 설명이며 PromptQuorum은 테스트하지 않았습니다. 먼저 버려도 되는 프로젝트에서 시험하십시오.',
          '**속도와 적합성.** 개발자의 속도와 메모리 수치는 자체 기기에서 나온 것이며 여기서는 아무것도 측정하지 않았고, 사이트에 따르면 최첨단 클라우드 모델이 여전히 더 멀리 갑니다.',
          '**패키지 서명.** PromptQuorum은 확장 패키지가 어떻게 서명되는지 확인하지 않았습니다.',
          '**플랫폼.** 고스트 텍스트와 디버거는 Visual Studio와 VS Code에만 있고, 다른 편집기는 Agent Client Protocol로 축소된 기능을 받습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '도구',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Cline](/ko/power-local-llm/cline-review)',
            '라이선스': 'Apache 2.0',
            '주요 차이': '디렉터리 항목에 따르면 파일 편집이 가능한 VS Code용 자율 코딩 에이전트',
          },
          {
            '도구': '[Kilo Code](/ko/power-local-llm/kilo-code-review)',
            '라이선스': 'MIT',
            '주요 차이': '디렉터리 항목에 따르면 로컬 모델을 지원하는 VS Code, JetBrains, 명령줄용 모델 독립 코딩 에이전트',
          },
          {
            '도구': '[Tabby](/ko/power-local-llm/tabby-review)',
            '라이선스': 'Apache 2.0',
            '주요 차이': '디렉터리 항목에 따르면 자체 호스팅 코드 자동 완성 서버',
          },
        ],
        note: '라이선스와 설명은 디렉터리 항목에 따르며 Inferpal과 비교 테스트하지 않았습니다. Inferpal은 GPL-3.0 라이선스입니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Inferpal은 무료인가요?',
            a: '네. GPL-3.0이며 사이트에 따르면 좌석, 토큰 요금, 요금제가 없습니다. 개발자에 따르면 자신의 하드웨어와 전기 요금을 부담합니다.',
          },
          {
            q: 'Inferpal은 오프라인으로 쓸 수 있나요?',
            a: '개발자에 따르면 로컬 모델 서버를 쓰면 네트워크를 끊어 둘 수 있습니다. 웹 검색, 페이지 가져오기, 패키지 이름 확인은 허용하면 네트워크를 씁니다.',
          },
          {
            q: 'Inferpal이 로컬 모델을 쓰려면 무엇이 필요한가요?',
            a: 'Ollama나 LM Studio 같은 모델 서버와 모델입니다. 개발자는 그래픽 메모리 8 GB에서 24 GB의 카드를 측정했고, 서버는 네트워크의 다른 기기에 둘 수도 있습니다.',
          },
          {
            q: 'Inferpal은 JetBrains나 Neovim에서 동작하나요?',
            a: '사이트에 따르면 별도의 Agent Client Protocol 패키지로 계획, 승인, 되돌리기와 함께 동작하며, 고스트 텍스트와 디버거 단계는 Visual Studio와 VS Code에 남습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Inferpal은 Visual Studio나 VS Code에서 직접 운영하는 모델 서버를 상대로 하는 코딩 에이전트를 원하고, 모든 쓰기를 승인과 되돌리기 아래에 두고 싶으며, 모델을 호스팅할 그래픽 메모리나 네트워크의 기기가 있는 개발자에게 맞습니다. 개인정보 주장은 개발자의 주장으로 받아들이고, 그래도 기기 밖으로 나갈 수 있는 짧은 목록을 확인하며, 레지스트리 조회를 원하지 않으면 패키지 이름 확인을 끄고, 실제 코드를 맡기기 전에 버려도 되는 프로젝트에서 승인과 되돌리기를 시험하십시오. 코드를 클라우드로 보내도 되고 설정이 싫다면 개발자 스스로도 클라우드 어시스턴트가 더 낫다고 말합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Inferpal 웹사이트](https://inferpal.estaxnet.fr/) — 공식 사이트, 기능, 설치 단계, 질문.',
          '[저장소와 README](https://github.com/EstaxNet/Inferpal#readme) — 기능, 개인정보 입장, GPL-3.0 라이선스.',
          '[제공자 가이드](https://github.com/EstaxNet/Inferpal/blob/main/docs/providers.md) — Ollama, LM Studio, OpenAI 호환 서버.',
          '[원격 추론 가이드](https://github.com/EstaxNet/Inferpal/blob/main/docs/remote-inference.md) — 다른 기기의 모델 서버 사용.',
          '[릴리스 v1.9.4](https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4) — 2026년 11월 26일자 릴리스 노트와 패키지 목록.',
          '[Visual Studio Marketplace 페이지](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vs) — Visual Studio용 확장.',
          '[VS Code Marketplace 페이지](https://marketplace.visualstudio.com/items?itemName=EstaxNet.inferpal-vscode) — VS Code용 확장.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Cline](/ko/power-local-llm/cline-review) — VS Code용 자율 코딩 에이전트',
          '[Kilo Code](/ko/power-local-llm/kilo-code-review) — 모델 독립 코딩 에이전트',
          '[Tabby](/ko/power-local-llm/tabby-review) — 자체 호스팅 자동 완성 서버',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
