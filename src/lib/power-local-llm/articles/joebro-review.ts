// JoeBro Review: macOS 26 and an Xcode-built iPhone app
// Slug: joebro-review
// Companion to: openchamber-review, claude-command-center-review, hermes-desktop-review, opencode-review
// Sources (all read 2026-12-25, no hands-on testing): joebro.pages.dev (home, /faq/, /privacy/, Windows and Linux page, robots.txt allows all), the joexk1/JoeBro GitHub
// repository (README, CHANGELOG.md, GETTING_STARTED.md, LICENSE = GPL-3.0), the v2.0.0 release page (published 2026-12-14, JoeBro-2.0.0.dmg).
// The site is a Cloudflare Pages site (privacy page); it names no company, person, address or country, so no HQ flag. Free, GPL-3.0: no prices to localise.
// The FAQ describes the Windows/Linux build as JoeBro Desktop (Python); the README points to JoeBro Legacy for a Rust app: both are stated, neither verified.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://joebro.pages.dev',
    nugget: {
      angle: 'the iPhone app is built in Xcode',
      fact: 'The FAQ says JoeBro Mobile is built from source in Xcode (a free Apple ID works) and that the Mac app needs Apple Silicon with macOS 26 or later.',
      sourceUrl: 'https://joebro.pages.dev/faq/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'JoeBro Needs macOS 26, and Its iPhone App Is Built in Xcode',
    seoTitle: 'Before You Install JoeBro: macOS 26, Xcode for iPhone',
    intro: '[JoeBro](https://joebro.pages.dev) is a free, GPL-3.0 Mac app that runs Claude Code, Codex, OpenCode and Antigravity side by side and adds a personal agent that can use local models such as Ollama or LM Studio. Version 2.0.0 was released on 14 December 2026. This review reflects the maker\'s site, privacy page and FAQ plus the GitHub README, changelog and release page, read on 25 December 2026; PromptQuorum has not installed or tested JoeBro.',
    metaDescription: 'JoeBro needs macOS 26 and an Xcode build for its iPhone app. What the Mac app does, how it uses local models, its privacy page and alternatives.',
    twitterDescription: 'JoeBro needs macOS 26 and an Xcode build for its iPhone app. What the Mac app does, how it uses local models, its privacy page and alternatives.',
    audience: 'Mac owners and developers who want to know what JoeBro needs, what it costs, how it handles local models and data, and which of its claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'JoeBro review',
    targetKeywords: [
      'joebro review',
      'joebro mac app',
      'joebro claude code codex opencode',
      'joebro ollama',
      'joebro iphone app',
      'joebro night shift',
      'local first agent workspace mac',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**JoeBro (version 2.0.0) is a free, open-source Mac workspace for coding agents and a personal agent that can run on local models.** **The Mac app needs macOS 26, and the iPhone companion is something you build yourself.**',
    quickAnswerTop: {
      en: {
        question: 'What do I need to run JoeBro?',
        answer: 'An Apple Silicon Mac with macOS 26 or later. Local models come from a server you run yourself, such as Ollama or LM Studio, or you add your own API keys; the sources do not mention a bundled model.',
        bullets: [
          'Mac app: a DMG on GitHub Releases or a one-line install command.',
          'iPhone: JoeBro Mobile is built in Xcode (iOS 17 or later), per the FAQ.',
          'Windows and Linux: a separate JoeBro Desktop, with an unsigned Windows build, per the maker.',
          'Cost: free; per the maker, no account and no JoeBro server.',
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
        label: 'Before You Install JoeBro',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is JoeBro?',
        anchor: 'what-is-joebro',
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
        label: 'Privacy and Network Use',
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
            text: 'JoeBro is a free Mac app that lets you run several coding agents side by side and talk to one personal agent that follows you to your iPhone.',
          },
          {
            type: 'plain-terms',
            text: 'You install one app, point it at your project folders and either local models or your own API keys, and the maker says nothing leaves your machine unless you pick a cloud model.',
          },
        ],
        items: [
          'Maintenance: version 2.0.0 was released on 14 December 2026 and 1.8.0 on 6 December 2026; the repository dates from 16 June 2026, so no stale-project warning applies.',
          'License: GPL-3.0, with source on GitHub for the Mac app, the iPhone app and the plugins.',
          'Agents: Claude Code, Codex, OpenCode and Antigravity as live threads; JoeBro links to the agents you already have installed.',
          'Local models: Ollama, LM Studio, localinf, llama.cpp and vLLM are listed for the personal agent.',
          'Basis: the maker pages and GitHub files, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked JoeBro. Statements about speed, privacy and local operation are the maker\'s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install JoeBro',
        content: '**JoeBro\'s Mac app needs macOS 26 and its iPhone app has to be built in Xcode.**',
        items: [
          'What a quick install does not show: per the [FAQ](https://joebro.pages.dev/faq/), the Mac app needs Apple Silicon with macOS 26 or later, and JoeBro Mobile for iPhone is built from source in Xcode (iOS 17 or later; a free Apple ID works).',
          'Known limits: the maker\'s [Windows and Linux page](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) says the Windows build is unsigned for now and that iPhone approvals do not yet work with the desktop app. The pages also describe the Windows and Linux route differently: the FAQ names JoeBro Desktop (Python), while the [README](https://github.com/joexk1/JoeBro) points to JoeBro Legacy for a Rust app.',
          'Be careful: agents work inside the folders you give them, and with phone access switched on the backend is reachable over your Wi-Fi or Tailscale with a pairing token; the [privacy page](https://joebro.pages.dev/privacy/) says it listens only on 127.0.0.1 otherwise.',
          'Alternatives: [OpenChamber](/power-local-llm/openchamber-review) or [Claude Command Center](/power-local-llm/claude-command-center-review) for a coding-agent workspace, [Hermes Desktop](/power-local-llm/hermes-desktop-review) for a personal-agent app.',
          'What this page adds: the platform limits per route, the privacy facts and alternatives in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested JoeBro.',
      },
      overview: {
        id: 'what-is-joebro',
        title: 'What Is JoeBro?',
        content: [
          '**JoeBro is a Mac app with a local backend and an iPhone companion for running coding agents and a personal agent.** Per the README it shows Claude Code, Codex, OpenCode and Antigravity as structured live threads with split panes, nested subagents, queued follow-ups, permission modes, effort controls and usage rings.',
          'The same backend holds a shared memory that the agents read and write over MCP, a Night Shift queue for overnight tasks and one personal agent shared between Mac and iPhone. The code is published under the GitHub account joexk1 at [joexk1/JoeBro](https://github.com/joexk1/JoeBro); the site names no company or person.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**JoeBro for Mac is a free download from GitHub Releases, or a one-line install from the maker\'s site.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon (macOS 26+)',
            'How to get it': '[JoeBro-2.0.0.dmg](https://github.com/joexk1/JoeBro/releases/latest), signed and notarised per the release notes',
          },
          {
            Option: 'Terminal, Mac',
            'How to get it': '[install.sh](https://joebro.pages.dev/install.sh) (one line from the README)',
          },
          {
            Option: 'iPhone (iOS 17+)',
            'How to get it': '[JoeBro Mobile](https://github.com/joexk1/JoeBro-Mobile), built in Xcode',
          },
          {
            Option: 'Windows and Linux',
            'How to get it': 'JoeBro Desktop, see the [maker\'s page](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/); Windows build unsigned',
          },
          {
            Option: 'Price',
            'How to get it': 'Free (GPL-3.0); you pay only for a hosted model you connect with your own key',
          },
          {
            Option: 'Website',
            'How to get it': '[joebro.pages.dev](https://joebro.pages.dev)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[joebro.pages.dev/privacy](https://joebro.pages.dev/privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/joexk1/JoeBro](https://github.com/joexk1/JoeBro)',
          },
        ],
        note: 'Version reviewed: 2.0.0, released on 14 December 2026 per the [GitHub release](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0), which is the latest upstream update at the time of checking.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The Mac app needs Apple Silicon and macOS 26; everything else depends on the models and agents you connect.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'Apple Silicon, macOS 26 or later',
          },
          {
            Item: 'iPhone',
            'What the sources say': 'iOS 17 or later, and Xcode to build the app',
          },
          {
            Item: 'Windows, Linux',
            'What the sources say': '64-bit Windows 10 or later or Linux, Python 3.10 or later',
          },
          {
            Item: 'Agents',
            'What the sources say': 'Your own Claude Code, Codex or OpenCode installs; you sign in to each separately',
          },
          {
            Item: 'Local models',
            'What the sources say': 'A server such as Ollama, LM Studio, llama.cpp or vLLM, or localinf',
          },
          {
            Item: 'Memory for models',
            'What the sources say': 'Not stated; depends on the model you run elsewhere',
          },
          {
            Item: 'Phone pairing',
            'What the sources say': 'QR code over Wi-Fi or Tailscale; the Mac must be awake with JoeBro open',
          },
        ],
        note: 'Sources: the FAQ, the Windows and Linux page, the README and GETTING_STARTED.md in the repository.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker\'s pages or the repository; none has been tested.**',
        ],
        items: [
          '**Agent threads.** Claude Code, Codex, OpenCode and Antigravity run as live threads; the changelog says nesting of subagents is verified for Claude Code and best effort for Codex and OpenCode.',
          '**Shared memory.** One project memory that the agents read and write over MCP; the changelog says the session brief is capped at about 400 tokens.',
          '**Night Shift.** Queue a repo and a prompt; each task runs in its own git branch and worktree, and in the morning you review the diff, the test result and a summary. The FAQ says it never pushes.',
          '**Personal agent.** One agent for Mac and iPhone that follows the model you choose, local or API; Live Voice is a speech-to-speech mode.',
          '**Cloak Mode.** On by default, it replaces keys, passwords, email addresses and card or account numbers with placeholders before a request goes to a cloud model, per the privacy page.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The privacy page says JoeBro collects nothing: no account, no developer-run server and no analytics, ads or tracking, and the app reports no usage or crashes to the developer.** Chats, files, memory, notes, settings and API keys are stored in the app\'s folder on your Mac, and the backend listens on 127.0.0.1 unless you turn on phone access.',
          'Per the same page, prompts sent to local models stay on your machine; with a cloud model and your own key the Mac sends the prompt directly to that provider. The app fetches an update list from GitHub, and the website is a static Cloudflare Pages site with no cookies or analytics, per the same page.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements, dated 22 November 2026 on the page. The source is public under GPL-3.0, but PromptQuorum has not audited the code or the network traffic. The page names no company, address or country; contact is the GitHub issue tracker.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac owners on macOS 26** who run several coding agents and want one place to watch, approve and queue their work.',
          '**People who want a personal agent on local models** such as Ollama or LM Studio and are willing to run that server themselves.',
          '**Developers comfortable building an iPhone app in Xcode** for approvals and the phone agent.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed and quality.** PromptQuorum ran no tasks, so how well local models work as the personal agent is untested.',
          '**Privacy statements.** The no-telemetry and local-only claims were not checked against the code or the network traffic.',
          '**Windows and Linux.** The FAQ and the README describe the route differently, and PromptQuorum did not check which build is current.',
          '**Maker.** No company, person, address or country is named on the site, and the repository was created on 16 June 2026.',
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
            App: '[OpenChamber](/power-local-llm/openchamber-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Workspace built on OpenCode with diff review and remote access',
          },
          {
            App: '[Claude Command Center](/power-local-llm/claude-command-center-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / FSL-1.1-MIT',
            'Key difference': 'Local dashboard that lists and steers Claude Code and Codex sessions',
          },
          {
            App: '[Hermes Desktop](/power-local-llm/hermes-desktop-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Community desktop app for Hermes Agent with local or cloud models',
          },
        ],
        note: 'Compare current price, license and platforms on each app\'s own page before choosing; none of these was tested against JoeBro.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does JoeBro run AI models itself?',
            a: 'The README lists Ollama, LM Studio, localinf, llama.cpp and vLLM as local sources for the personal agent, or your own API keys; no bundled model is mentioned. Whether Claude Code, Codex or OpenCode use local models depends on how you configure them.',
          },
          {
            q: 'Can I use JoeBro on Windows or Linux?',
            a: 'The FAQ names JoeBro Desktop for 64-bit Windows 10 or later and for Linux, installed with a one-line command, and calls the Windows build unsigned. The README sends users who want the older Windows and Linux Rust app to JoeBro Legacy.',
          },
          {
            q: 'Does Night Shift push my code?',
            a: 'Per the FAQ it never pushes: each task runs in its own branch and worktree and you review the diff in the morning.',
          },
          {
            q: 'Who makes JoeBro?',
            a: 'The site and privacy page name no company or person; the code sits under the GitHub account joexk1 and questions go to the issue tracker.',
          },
          {
            q: 'What is the latest version of JoeBro?',
            a: 'The latest release on GitHub is [v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0), published on 14 December 2026. Checked on 25 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'JoeBro is a free, GPL-3.0 Mac workspace that puts Claude Code, Codex, OpenCode and Antigravity in one window, adds shared memory and an overnight queue, and lets a personal agent use local models. It is updated often and its privacy page is specific. Against that, the Mac app needs macOS 26, the iPhone app has to be built in Xcode, the Windows and Linux route is described two ways, the maker is not named, and every speed, quality and privacy statement is the maker\'s own. It suits developers on a current Mac who accept those limits; readers who want another route can compare [OpenChamber](/power-local-llm/openchamber-review) or [Claude Command Center](/power-local-llm/claude-command-center-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[JoeBro website](https://joebro.pages.dev) and [FAQ](https://joebro.pages.dev/faq/) — product description, requirements and install, checked 25 December 2026.',
          '[JoeBro privacy page](https://joebro.pages.dev/privacy/) — data handling, dated 22 November 2026.',
          '[Windows and Linux page](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) — JoeBro Desktop install, signing and limits.',
          '[JoeBro on GitHub](https://github.com/joexk1/JoeBro) — README, CHANGELOG.md, GETTING_STARTED.md, GPL-3.0 license and the [v2.0.0 release](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenChamber](/power-local-llm/openchamber-review) — an open-source workspace for coding agents built on OpenCode.',
          '[Claude Command Center](/power-local-llm/claude-command-center-review) — a local dashboard for Claude Code and Codex sessions.',
          '[Hermes Desktop](/power-local-llm/hermes-desktop-review) — a desktop app for the Hermes personal agent.',
          '[OpenCode Review](/power-local-llm/opencode-review) — one of the coding agents JoeBro can run.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'JoeBro Needs macOS 26, and Its iPhone App Is Built in Xcode',
      description: 'JoeBro review: a free, GPL-3.0 Mac workspace for Claude Code, Codex and OpenCode with a personal agent that can use local models. Requirements, privacy and what is unverified.',
      url: 'https://www.promptquorum.com/power-local-llm/joebro-review',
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
        audienceType: 'Developers and Mac owners evaluating a local-first workspace for coding agents',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'JoeBro',
        },
        {
          '@type': 'Thing',
          name: 'Local AI agents',
        },
        {
          '@type': 'Thing',
          name: 'macOS',
        },
        {
          '@type': 'Thing',
          name: 'Coding agent orchestration',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/joebro-review',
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
          name: 'JoeBro Review',
          item: 'https://www.promptquorum.com/power-local-llm/joebro-review',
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
    title: 'JoeBro braucht macOS 26, die iPhone-App entsteht in Xcode',
    seoTitle: 'Vor dem JoeBro-Einsatz: macOS 26 und Xcode fürs iPhone',
    intro: '[JoeBro](https://joebro.pages.dev) ist eine kostenlose Mac-App unter GPL-3.0, die Claude Code, Codex, OpenCode und Antigravity nebeneinander ausführt und einen persönlichen Agenten ergänzt, der lokale Modelle wie Ollama oder LM Studio nutzen kann. Version 2.0.0 erschien am 14. Dezember 2026. Diese Rezension stützt sich auf Website, Datenschutzseite und FAQ des Entwicklers sowie auf README, Changelog und Release-Seite auf GitHub, gelesen am 25. Dezember 2026; PromptQuorum hat JoeBro weder installiert noch getestet.',
    metaDescription: 'JoeBro braucht macOS 26 und einen Xcode-Build für die iPhone-App. Was die Mac-App leistet, wie sie lokale Modelle nutzt, Datenschutz und Alternativen.',
    twitterDescription: 'JoeBro braucht macOS 26 und einen Xcode-Build für die iPhone-App. Was die Mac-App leistet, wie sie lokale Modelle nutzt, Datenschutz und Alternativen.',
    audience: 'Mac-Besitzer und Entwickler, die wissen möchten, was JoeBro braucht, was es kostet, wie es mit lokalen Modellen und Daten umgeht und welche Aussagen die Quellen offenlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'JoeBro Rezension',
    targetKeywords: [
      'joebro rezension',
      'joebro mac app',
      'joebro claude code codex opencode',
      'joebro ollama',
      'joebro iphone app',
      'joebro night shift',
      'lokaler agenten-arbeitsplatz mac',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**JoeBro (Version 2.0.0) ist ein kostenloser, quelloffener Mac-Arbeitsplatz für Coding-Agenten und einen persönlichen Agenten, der mit lokalen Modellen laufen kann.** **Die Mac-App braucht macOS 26, und die iPhone-App müssen Sie selbst bauen.**',
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich, um JoeBro zu nutzen?',
        answer: 'Einen Apple-Silicon-Mac mit macOS 26 oder neuer. Lokale Modelle kommen von einem Server, den Sie selbst betreiben, etwa Ollama oder LM Studio, oder Sie tragen eigene API-Schlüssel ein; ein mitgeliefertes Modell erwähnen die Quellen nicht.',
        bullets: [
          'Mac-App: ein DMG auf GitHub Releases oder ein Installationsbefehl in einer Zeile.',
          'iPhone: Laut FAQ wird JoeBro Mobile in Xcode gebaut (iOS 17 oder neuer).',
          'Windows und Linux: laut Entwickler ein separates JoeBro Desktop, der Windows-Build ist unsigniert.',
          'Kosten: kostenlos; laut Entwickler ohne Konto und ohne JoeBro-Server.',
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
        label: 'Bevor Sie JoeBro installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist JoeBro?',
        anchor: 'what-is-joebro',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Das brauchen Sie',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenschutz und Netzwerknutzung',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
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
            text: 'JoeBro ist eine kostenlose Mac-App, in der Sie mehrere Coding-Agenten nebeneinander laufen lassen und mit einem persönlichen Agenten sprechen, der auch auf dem iPhone zur Verfügung steht.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine App, verweisen sie auf Ihre Projektordner und auf lokale Modelle oder eigene API-Schlüssel; laut Entwickler verlässt nichts Ihren Rechner, solange Sie kein Cloud-Modell wählen.',
          },
        ],
        items: [
          'Pflege: Version 2.0.0 erschien am 14. Dezember 2026 und 1.8.0 am 6. Dezember 2026; das Repository stammt vom 16. Juni 2026, eine Warnung vor einem veralteten Projekt gilt daher nicht.',
          'Lizenz: GPL-3.0, mit Quellcode auf GitHub für die Mac-App, die iPhone-App und die Plugins.',
          'Agenten: Claude Code, Codex, OpenCode und Antigravity als Live-Threads; JoeBro verknüpft die Agenten, die Sie bereits installiert haben.',
          'Lokale Modelle: Für den persönlichen Agenten werden Ollama, LM Studio, localinf, llama.cpp und vLLM genannt.',
          'Grundlage: die Seiten des Entwicklers und die GitHub-Dateien, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat JoeBro weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Datenschutz und lokalem Betrieb stammen vom Entwickler.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie JoeBro installieren',
        content: '**Die Mac-App von JoeBro braucht macOS 26, und die iPhone-App muss in Xcode gebaut werden.**',
        items: [
          'Was die schnelle Installation nicht zeigt: Laut [FAQ](https://joebro.pages.dev/faq/) braucht die Mac-App Apple Silicon mit macOS 26 oder neuer, und JoeBro Mobile für das iPhone wird aus dem Quellcode in Xcode gebaut (iOS 17 oder neuer; eine kostenlose Apple-ID genügt).',
          'Bekannte Grenzen: Die [Seite zu Windows und Linux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) nennt den Windows-Build vorerst unsigniert und sagt, dass iPhone-Freigaben mit der Desktop-App noch nicht funktionieren. Die Seiten beschreiben den Weg für Windows und Linux außerdem unterschiedlich: Die FAQ nennt JoeBro Desktop (Python), das [README](https://github.com/joexk1/JoeBro) verweist für eine Rust-App auf JoeBro Legacy.',
          'Vorsicht: Agenten arbeiten in den Ordnern, die Sie ihnen geben, und bei aktiviertem Handyzugriff ist das Backend über Ihr WLAN oder Tailscale mit einem Kopplungstoken erreichbar; sonst lauscht es laut [Datenschutzseite](https://joebro.pages.dev/privacy/) nur auf 127.0.0.1.',
          'Alternativen: [OpenChamber](/de/power-local-llm/openchamber-review) oder [Claude Command Center](/de/power-local-llm/claude-command-center-review) als Arbeitsplatz für Coding-Agenten, [Hermes Desktop](/de/power-local-llm/hermes-desktop-review) als App für einen persönlichen Agenten.',
          'Was diese Seite ergänzt: die Grenzen je Plattform, die Datenschutzfakten und Alternativen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat JoeBro nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-joebro',
        title: 'Was ist JoeBro?',
        content: [
          '**JoeBro ist eine Mac-App mit lokalem Backend und iPhone-Begleiter, mit der Sie Coding-Agenten und einen persönlichen Agenten betreiben.** Laut README zeigt sie Claude Code, Codex, OpenCode und Antigravity als strukturierte Live-Threads mit geteilten Fenstern, verschachtelten Subagenten, Folgeaufgaben in der Warteschlange, Berechtigungsmodi, Aufwandsreglern und Nutzungsringen.',
          'Dasselbe Backend enthält ein gemeinsames Gedächtnis, das die Agenten über MCP lesen und schreiben, eine Night-Shift-Warteschlange für Aufgaben über Nacht und einen persönlichen Agenten, der zwischen Mac und iPhone geteilt wird. Der Code liegt unter dem GitHub-Konto joexk1 bei [joexk1/JoeBro](https://github.com/joexk1/JoeBro); die Website nennt weder ein Unternehmen noch eine Person.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**JoeBro für den Mac ist ein kostenloser Download von GitHub Releases oder eine Installation in einer Zeile von der Seite des Entwicklers.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon (macOS 26+)',
            'So erhalten Sie es': '[JoeBro-2.0.0.dmg](https://github.com/joexk1/JoeBro/releases/latest), laut Release-Notizen signiert und notarisiert',
          },
          {
            Option: 'Terminal, Mac',
            'So erhalten Sie es': '[install.sh](https://joebro.pages.dev/install.sh) (eine Zeile aus dem README)',
          },
          {
            Option: 'iPhone (iOS 17+)',
            'So erhalten Sie es': '[JoeBro Mobile](https://github.com/joexk1/JoeBro-Mobile), in Xcode gebaut',
          },
          {
            Option: 'Windows und Linux',
            'So erhalten Sie es': 'JoeBro Desktop, siehe [Seite des Entwicklers](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/); Windows-Build unsigniert',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos (GPL-3.0); Kosten entstehen nur für ein gehostetes Modell mit eigenem Schlüssel',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[joebro.pages.dev](https://joebro.pages.dev)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[joebro.pages.dev/privacy](https://joebro.pages.dev/privacy/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/joexk1/JoeBro](https://github.com/joexk1/JoeBro)',
          },
        ],
        note: 'Geprüfte Version: 2.0.0, veröffentlicht am 14. Dezember 2026 laut [GitHub-Release](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0); das ist zum Prüfzeitpunkt das jüngste Update des Projekts.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Mac-App braucht Apple Silicon und macOS 26; alles Weitere hängt von den Modellen und Agenten ab, die Sie anbinden.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'Apple Silicon, macOS 26 oder neuer',
          },
          {
            Punkt: 'iPhone',
            'Was die Quellen sagen': 'iOS 17 oder neuer sowie Xcode zum Bauen der App',
          },
          {
            Punkt: 'Windows, Linux',
            'Was die Quellen sagen': '64-Bit-Windows 10 oder neuer bzw. Linux, Python 3.10 oder neuer',
          },
          {
            Punkt: 'Agenten',
            'Was die Quellen sagen': 'Eigene Installationen von Claude Code, Codex oder OpenCode; Sie melden sich bei jedem getrennt an',
          },
          {
            Punkt: 'Lokale Modelle',
            'Was die Quellen sagen': 'Ein Server wie Ollama, LM Studio, llama.cpp oder vLLM oder localinf',
          },
          {
            Punkt: 'Speicher für Modelle',
            'Was die Quellen sagen': 'Nicht angegeben; hängt vom Modell ab, das Sie anderswo betreiben',
          },
          {
            Punkt: 'Handy-Kopplung',
            'Was die Quellen sagen': 'QR-Code über WLAN oder Tailscale; der Mac muss wach und JoeBro geöffnet sein',
          },
        ],
        note: 'Quellen: FAQ, Seite zu Windows und Linux, README und GETTING_STARTED.md im Repository.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt von den Seiten des Entwicklers oder aus dem Repository; nichts davon wurde getestet.**',
        ],
        items: [
          '**Agenten-Threads.** Claude Code, Codex, OpenCode und Antigravity laufen als Live-Threads; laut Changelog ist die Verschachtelung von Subagenten für Claude Code geprüft und für Codex und OpenCode nach bestem Bemühen umgesetzt.',
          '**Gemeinsames Gedächtnis.** Ein Projektgedächtnis, das die Agenten über MCP lesen und schreiben; laut Changelog ist die Sitzungsübersicht auf etwa 400 Token begrenzt.',
          '**Night Shift.** Sie stellen ein Repository und einen Prompt in die Warteschlange; jede Aufgabe läuft in einem eigenen Git-Branch und Worktree, und morgens prüfen Sie Diff, Testergebnis und Zusammenfassung. Laut FAQ wird nie gepusht.',
          '**Persönlicher Agent.** Ein Agent für Mac und iPhone, der dem gewählten Modell folgt, lokal oder per API; Live Voice ist ein Sprache-zu-Sprache-Modus.',
          '**Cloak Mode.** Standardmäßig aktiv; laut Datenschutzseite ersetzt er Schlüssel, Passwörter, E-Mail-Adressen sowie Karten- und Kontonummern durch Platzhalter, bevor eine Anfrage an ein Cloud-Modell geht.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Laut Datenschutzseite erhebt JoeBro nichts: kein Konto, kein vom Entwickler betriebener Server und keine Analyse, Werbung oder Nachverfolgung; die App meldet weder Nutzung noch Abstürze an den Entwickler.** Chats, Dateien, Gedächtnis, Notizen, Einstellungen und API-Schlüssel liegen im App-Ordner auf Ihrem Mac, und das Backend lauscht nur auf 127.0.0.1, solange Sie den Handyzugriff nicht einschalten.',
          'Laut derselben Seite bleiben Prompts an lokale Modelle auf Ihrem Rechner; bei einem Cloud-Modell mit eigenem Schlüssel sendet der Mac den Prompt direkt an diesen Anbieter. Die App ruft eine Update-Liste von GitHub ab, und die Website ist laut derselben Seite eine statische Cloudflare-Pages-Seite ohne Cookies und Analyse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Entwicklers, auf der Seite datiert auf den 22. November 2026. Der Quellcode ist unter GPL-3.0 öffentlich, doch PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft. Die Seite nennt kein Unternehmen, keine Adresse und kein Land; Kontakt ist der GitHub-Issue-Tracker.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Mac-Besitzer mit macOS 26,** die mehrere Coding-Agenten betreiben und einen Ort suchen, um deren Arbeit zu beobachten, freizugeben und einzuplanen.',
          '**Menschen, die einen persönlichen Agenten mit lokalen Modellen** wie Ollama oder LM Studio möchten und den Server dafür selbst betreiben.',
          '**Entwickler, die eine iPhone-App in Xcode bauen können,** um Freigaben und den Handy-Agenten zu nutzen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo und Qualität.** PromptQuorum hat keine Aufgaben ausgeführt; wie gut lokale Modelle als persönlicher Agent arbeiten, ist ungeprüft.',
          '**Datenschutzaussagen.** Die Angaben zu fehlender Telemetrie und rein lokalem Betrieb wurden nicht mit dem Code oder dem Netzwerkverkehr abgeglichen.',
          '**Windows und Linux.** FAQ und README beschreiben den Weg unterschiedlich, und PromptQuorum hat nicht geprüft, welcher Build aktuell ist.',
          '**Entwickler.** Die Website nennt weder Unternehmen noch Person, Adresse oder Land, und das Repository wurde am 16. Juni 2026 angelegt.',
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
            App: '[OpenChamber](/de/power-local-llm/openchamber-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Arbeitsplatz auf Basis von OpenCode mit Diff-Prüfung und Fernzugriff',
          },
          {
            App: '[Claude Command Center](/de/power-local-llm/claude-command-center-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / FSL-1.1-MIT',
            'Wichtigster Unterschied': 'Lokales Dashboard, das Claude-Code- und Codex-Sitzungen auflistet und steuert',
          },
          {
            App: '[Hermes Desktop](/de/power-local-llm/hermes-desktop-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Community-Desktop-App für Hermes Agent mit lokalen oder Cloud-Modellen',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite der App, bevor Sie sich entscheiden; keine dieser Apps wurde gegen JoeBro getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Führt JoeBro KI-Modelle selbst aus?',
            a: 'Das README nennt Ollama, LM Studio, localinf, llama.cpp und vLLM als lokale Quellen für den persönlichen Agenten oder eigene API-Schlüssel; ein mitgeliefertes Modell wird nicht erwähnt. Ob Claude Code, Codex oder OpenCode lokale Modelle nutzen, hängt von Ihrer Konfiguration ab.',
          },
          {
            q: 'Kann ich JoeBro unter Windows oder Linux nutzen?',
            a: 'Die FAQ nennt JoeBro Desktop für 64-Bit-Windows 10 oder neuer und für Linux, installiert mit einem Befehl in einer Zeile, und bezeichnet den Windows-Build als unsigniert. Das README verweist Nutzer der älteren Rust-App für Windows und Linux auf JoeBro Legacy.',
          },
          {
            q: 'Pusht Night Shift meinen Code?',
            a: 'Laut FAQ nie: Jede Aufgabe läuft in einem eigenen Branch und Worktree, und Sie prüfen den Diff am Morgen.',
          },
          {
            q: 'Wer steht hinter JoeBro?',
            a: 'Website und Datenschutzseite nennen weder Unternehmen noch Person; der Code liegt unter dem GitHub-Konto joexk1, Fragen gehen an den Issue-Tracker.',
          },
          {
            q: 'Was ist die aktuelle Version von JoeBro?',
            a: 'Das neueste Release auf GitHub ist [v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0), veröffentlicht am 14. Dezember 2026. Geprüft am 25. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'JoeBro ist ein kostenloser Mac-Arbeitsplatz unter GPL-3.0, der Claude Code, Codex, OpenCode und Antigravity in einem Fenster vereint, ein gemeinsames Gedächtnis und eine Warteschlange für die Nacht ergänzt und einen persönlichen Agenten mit lokalen Modellen arbeiten lässt. Das Projekt wird oft aktualisiert, und seine Datenschutzseite ist konkret. Dagegen braucht die Mac-App macOS 26, die iPhone-App muss in Xcode gebaut werden, der Weg für Windows und Linux wird auf zwei Arten beschrieben, der Entwickler bleibt ungenannt, und jede Aussage zu Tempo, Qualität und Datenschutz stammt von ihm selbst. Es eignet sich für Entwickler mit aktuellem Mac, die diese Grenzen akzeptieren; wer einen anderen Weg sucht, kann [OpenChamber](/de/power-local-llm/openchamber-review) oder [Claude Command Center](/de/power-local-llm/claude-command-center-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[JoeBro-Website](https://joebro.pages.dev) und [FAQ](https://joebro.pages.dev/faq/) — Produktbeschreibung, Anforderungen und Installation, geprüft am 25. Dezember 2026.',
          '[JoeBro-Datenschutzseite](https://joebro.pages.dev/privacy/) — Datenverarbeitung, datiert auf den 22. November 2026.',
          '[Seite zu Windows und Linux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) — Installation, Signierung und Grenzen von JoeBro Desktop.',
          '[JoeBro auf GitHub](https://github.com/joexk1/JoeBro) — README, CHANGELOG.md, GETTING_STARTED.md, GPL-3.0-Lizenz und das [Release v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[OpenChamber](/de/power-local-llm/openchamber-review) — ein quelloffener Arbeitsplatz für Coding-Agenten auf Basis von OpenCode.',
          '[Claude Command Center](/de/power-local-llm/claude-command-center-review) — ein lokales Dashboard für Claude-Code- und Codex-Sitzungen.',
          '[Hermes Desktop](/de/power-local-llm/hermes-desktop-review) — eine Desktop-App für den persönlichen Agenten Hermes.',
          '[OpenCode-Rezension](/de/power-local-llm/opencode-review) — einer der Coding-Agenten, die JoeBro ausführen kann.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'JoeBro exige macOS 26, l’appli iPhone se compile dans Xcode',
    seoTitle: 'Avant d’installer JoeBro : macOS 26 et Xcode pour iPhone',
    intro: '[JoeBro](https://joebro.pages.dev) est une appli Mac gratuite sous GPL-3.0 qui exécute côte à côte Claude Code, Codex, OpenCode et Antigravity et ajoute un agent personnel capable d’utiliser des modèles locaux comme Ollama ou LM Studio. La version 2.0.0 est sortie le 14 décembre 2026. Cet article s’appuie sur le site, la page de confidentialité et la FAQ du développeur, ainsi que sur le README, le journal des modifications et la page de version sur GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé JoeBro.',
    metaDescription: 'JoeBro exige macOS 26 et une compilation Xcode pour l’appli iPhone. Ce que fait l’appli Mac, ses modèles locaux, sa confidentialité et ses alternatives.',
    twitterDescription: 'JoeBro exige macOS 26 et une compilation Xcode pour l’appli iPhone. Ce que fait l’appli Mac, ses modèles locaux, sa confidentialité et ses alternatives.',
    audience: 'Propriétaires de Mac et développeurs qui veulent savoir ce dont JoeBro a besoin, ce qu’il coûte, comment il traite les modèles locaux et les données, et quelles affirmations les sources laissent sans confirmation.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis JoeBro',
    targetKeywords: [
      'avis joebro',
      'joebro appli mac',
      'joebro claude code codex opencode',
      'joebro ollama',
      'joebro appli iphone',
      'joebro night shift',
      'espace de travail d’agents local mac',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**JoeBro (version 2.0.0) est un espace de travail Mac gratuit et open source pour agents de code et un agent personnel pouvant tourner sur des modèles locaux.** **L’appli Mac exige macOS 26, et l’appli iPhone, vous devez la compiler vous-même.**',
    quickAnswerTop: {
      fr: {
        question: 'De quoi ai-je besoin pour utiliser JoeBro ?',
        answer: 'D’un Mac Apple Silicon sous macOS 26 ou plus récent. Les modèles locaux viennent d’un serveur que vous gérez vous-même, comme Ollama ou LM Studio, ou vous ajoutez vos propres clés d’API ; les sources ne mentionnent aucun modèle fourni.',
        bullets: [
          'Appli Mac : un DMG sur GitHub Releases ou une commande d’installation d’une ligne.',
          'iPhone : d’après la FAQ, JoeBro Mobile se compile dans Xcode (iOS 17 ou plus récent).',
          'Windows et Linux : un JoeBro Desktop distinct selon le développeur, avec une version Windows non signée.',
          'Coût : gratuit ; selon l’éditeur, sans compte et sans serveur JoeBro.',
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
        label: 'Avant d’installer JoeBro',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que JoeBro ?',
        anchor: 'what-is-joebro',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Confidentialité et usage du réseau',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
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
            text: 'JoeBro est une appli Mac gratuite qui permet de lancer plusieurs agents de code côte à côte et de parler à un agent personnel qui vous suit sur l’iPhone.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez une appli, vous la pointez vers vos dossiers de projet et vers des modèles locaux ou vos propres clés d’API ; selon le développeur, rien ne quitte votre machine tant que vous ne choisissez pas un modèle cloud.',
          },
        ],
        items: [
          'Maintenance : la version 2.0.0 est sortie le 14 décembre 2026 et la 1.8.0 le 6 décembre 2026 ; le dépôt date du 16 juin 2026, aucun avertissement de projet abandonné ne s’applique.',
          'Licence : GPL-3.0, avec le code source sur GitHub pour l’appli Mac, l’appli iPhone et les plugins.',
          'Agents : Claude Code, Codex, OpenCode et Antigravity en fils actifs ; JoeBro se relie aux agents déjà installés.',
          'Modèles locaux : Ollama, LM Studio, localinf, llama.cpp et vLLM sont cités pour l’agent personnel.',
          'Base : les pages du développeur et les fichiers GitHub, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré JoeBro. Les affirmations sur la vitesse, la confidentialité et le fonctionnement local sont celles du développeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer JoeBro',
        content: '**L’appli Mac de JoeBro exige macOS 26 et son appli iPhone doit être compilée dans Xcode.**',
        items: [
          'Ce que l’installation rapide ne montre pas : d’après la [FAQ](https://joebro.pages.dev/faq/), l’appli Mac exige un Mac Apple Silicon sous macOS 26 ou plus récent, et JoeBro Mobile pour iPhone se compile depuis le code source dans Xcode (iOS 17 ou plus récent ; un identifiant Apple gratuit suffit).',
          'Limites connues : la [page Windows et Linux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) indique que la version Windows n’est pas signée pour l’instant et que les validations depuis l’iPhone ne fonctionnent pas encore avec l’appli de bureau. Les pages décrivent aussi la voie Windows et Linux de deux façons : la FAQ cite JoeBro Desktop (Python), tandis que le [README](https://github.com/joexk1/JoeBro) renvoie vers JoeBro Legacy pour une appli en Rust.',
          'Prudence : les agents travaillent dans les dossiers que vous leur donnez, et quand l’accès par téléphone est activé, le serveur local est joignable par votre Wi-Fi ou Tailscale avec un jeton d’appairage ; sinon il n’écoute que sur 127.0.0.1, selon la [page de confidentialité](https://joebro.pages.dev/privacy/).',
          'Alternatives : [OpenChamber](/fr/power-local-llm/openchamber-review) ou [Claude Command Center](/fr/power-local-llm/claude-command-center-review) comme espace de travail pour agents de code, [Hermes Desktop](/fr/power-local-llm/hermes-desktop-review) pour une appli d’agent personnel.',
          'Ce que cette page apporte : les limites par plateforme, les faits de confidentialité et les alternatives au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé JoeBro.',
      },
      overview: {
        id: 'what-is-joebro',
        title: 'Qu’est-ce que JoeBro ?',
        content: [
          '**JoeBro est une appli Mac avec un serveur local et un compagnon iPhone pour exécuter des agents de code et un agent personnel.** D’après le README, elle affiche Claude Code, Codex, OpenCode et Antigravity en fils actifs structurés, avec volets séparés, sous-agents imbriqués, suites en file d’attente, modes d’autorisation, réglages d’effort et jauges d’utilisation.',
          'Le même serveur contient une mémoire partagée que les agents lisent et écrivent via MCP, une file Night Shift pour les tâches de nuit et un agent personnel partagé entre Mac et iPhone. Le code est publié sous le compte GitHub joexk1 à l’adresse [joexk1/JoeBro](https://github.com/joexk1/JoeBro) ; le site ne nomme ni entreprise ni personne.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**JoeBro pour Mac se télécharge gratuitement sur GitHub Releases, ou s’installe en une ligne depuis le site du développeur.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon (macOS 26+)',
            'Comment l’obtenir': '[JoeBro-2.0.0.dmg](https://github.com/joexk1/JoeBro/releases/latest), signé et notarisé selon les notes de version',
          },
          {
            Option: 'Terminal, Mac',
            'Comment l’obtenir': '[install.sh](https://joebro.pages.dev/install.sh) (une ligne du README)',
          },
          {
            Option: 'iPhone (iOS 17+)',
            'Comment l’obtenir': '[JoeBro Mobile](https://github.com/joexk1/JoeBro-Mobile), compilé dans Xcode',
          },
          {
            Option: 'Windows et Linux',
            'Comment l’obtenir': 'JoeBro Desktop, voir la [page du développeur](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) ; version Windows non signée',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit (GPL-3.0) ; vous ne payez que pour un modèle hébergé avec votre propre clé',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[joebro.pages.dev](https://joebro.pages.dev)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[joebro.pages.dev/privacy](https://joebro.pages.dev/privacy/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/joexk1/JoeBro](https://github.com/joexk1/JoeBro)',
          },
        ],
        note: 'Version examinée : 2.0.0, publiée le 14 décembre 2026 selon la [version GitHub](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0), soit la dernière mise à jour du projet au moment de la vérification.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**L’appli Mac exige Apple Silicon et macOS 26 ; le reste dépend des modèles et des agents que vous connectez.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'Apple Silicon, macOS 26 ou plus récent',
          },
          {
            'Élément': 'iPhone',
            'Ce que disent les sources': 'iOS 17 ou plus récent, et Xcode pour compiler l’appli',
          },
          {
            'Élément': 'Windows, Linux',
            'Ce que disent les sources': 'Windows 10 ou plus récent en 64 bits, ou Linux, Python 3.10 ou plus récent',
          },
          {
            'Élément': 'Agents',
            'Ce que disent les sources': 'Vos propres installations de Claude Code, Codex ou OpenCode ; vous vous connectez à chacun séparément',
          },
          {
            'Élément': 'Modèles locaux',
            'Ce que disent les sources': 'Un serveur comme Ollama, LM Studio, llama.cpp ou vLLM, ou localinf',
          },
          {
            'Élément': 'Mémoire pour les modèles',
            'Ce que disent les sources': 'Non indiquée ; dépend du modèle que vous exécutez ailleurs',
          },
          {
            'Élément': 'Appairage du téléphone',
            'Ce que disent les sources': 'Code QR via Wi-Fi ou Tailscale ; le Mac doit être éveillé avec JoeBro ouvert',
          },
        ],
        note: 'Sources : la FAQ, la page Windows et Linux, le README et GETTING_STARTED.md du dépôt.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient des pages du développeur ou du dépôt ; rien n’a été testé.**',
        ],
        items: [
          '**Fils d’agents.** Claude Code, Codex, OpenCode et Antigravity tournent en fils actifs ; selon le journal des modifications, l’imbrication des sous-agents est vérifiée pour Claude Code et assurée au mieux pour Codex et OpenCode.',
          '**Mémoire partagée.** Une mémoire de projet que les agents lisent et écrivent via MCP ; d’après le journal, le résumé de session est plafonné à environ 400 jetons.',
          '**Night Shift.** Vous mettez un dépôt et une consigne en file ; chaque tâche tourne dans sa propre branche Git et son propre worktree, et le matin vous examinez le diff, le résultat des tests et un résumé. D’après la FAQ, rien n’est jamais poussé.',
          '**Agent personnel.** Un agent pour Mac et iPhone qui suit le modèle choisi, local ou par API ; Live Voice est un mode voix à voix.',
          '**Cloak Mode.** Actif par défaut, il remplace clés, mots de passe, adresses e-mail et numéros de carte ou de compte par des marqueurs avant l’envoi d’une requête à un modèle cloud, selon la page de confidentialité.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**La page de confidentialité affirme que JoeBro ne collecte rien : ni compte, ni serveur exploité par le développeur, ni analyse, publicité ou suivi, et l’appli ne signale ni usage ni plantage au développeur.** Conversations, fichiers, mémoire, notes, réglages et clés d’API sont stockés dans le dossier de l’appli sur votre Mac, et le serveur local n’écoute que sur 127.0.0.1 tant que vous n’activez pas l’accès par téléphone.',
          'Selon la même page, les consignes envoyées à des modèles locaux restent sur votre machine ; avec un modèle cloud et votre propre clé, le Mac envoie la consigne directement à ce fournisseur. L’appli récupère une liste de mises à jour sur GitHub, et le site est, selon la même page, un site statique Cloudflare Pages sans cookies ni analyse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du développeur, datées du 22 novembre 2026 sur la page. Le code source est public sous GPL-3.0, mais PromptQuorum n’a audité ni le code ni le trafic réseau. La page ne nomme ni entreprise, ni adresse, ni pays ; le contact passe par le suivi des tickets GitHub.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les possesseurs de Mac sous macOS 26** qui font tourner plusieurs agents de code et veulent un lieu unique pour suivre, valider et planifier leur travail.',
          '**Les personnes qui veulent un agent personnel sur des modèles locaux** comme Ollama ou LM Studio et acceptent de gérer ce serveur elles-mêmes.',
          '**Les développeurs capables de compiler une appli iPhone dans Xcode** pour les validations et l’agent sur téléphone.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Vitesse et qualité.** PromptQuorum n’a exécuté aucune tâche ; le comportement des modèles locaux comme agent personnel n’a pas été testé.',
          '**Déclarations de confidentialité.** L’absence de télémétrie et le fonctionnement purement local n’ont pas été comparés au code ni au trafic réseau.',
          '**Windows et Linux.** La FAQ et le README décrivent la voie différemment, et PromptQuorum n’a pas vérifié quelle version est à jour.',
          '**Développeur.** Le site ne nomme ni entreprise, ni personne, ni adresse, ni pays, et le dépôt a été créé le 16 juin 2026.',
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
            Application: '[OpenChamber](/fr/power-local-llm/openchamber-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Espace de travail bâti sur OpenCode avec revue des diffs et accès à distance',
          },
          {
            Application: '[Claude Command Center](/fr/power-local-llm/claude-command-center-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / FSL-1.1-MIT',
            'Différence principale': 'Tableau de bord local qui liste et pilote les sessions Claude Code et Codex',
          },
          {
            Application: '[Hermes Desktop](/fr/power-local-llm/hermes-desktop-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Appli de bureau communautaire pour Hermes Agent avec modèles locaux ou cloud',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes sur la page de chaque appli avant de choisir ; aucune n’a été testée face à JoeBro.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'JoeBro exécute-t-il lui-même des modèles d’IA ?',
            a: 'Le README cite Ollama, LM Studio, localinf, llama.cpp et vLLM comme sources locales pour l’agent personnel, ou vos propres clés d’API ; aucun modèle fourni n’est mentionné. Que Claude Code, Codex ou OpenCode utilisent des modèles locaux dépend de votre configuration.',
          },
          {
            q: 'Puis-je utiliser JoeBro sous Windows ou Linux ?',
            a: 'La FAQ cite JoeBro Desktop pour Windows 10 ou plus récent en 64 bits et pour Linux, installé par une commande d’une ligne, et qualifie la version Windows de non signée. Le README renvoie vers JoeBro Legacy pour l’ancienne appli Rust Windows et Linux.',
          },
          {
            q: 'Night Shift pousse-t-il mon code ?',
            a: 'Selon la FAQ, jamais : chaque tâche tourne dans sa propre branche et son propre worktree, et vous examinez le diff le matin.',
          },
          {
            q: 'Qui est derrière JoeBro ?',
            a: 'Le site et la page de confidentialité ne nomment ni entreprise ni personne ; le code est sous le compte GitHub joexk1 et les questions vont au suivi des tickets.',
          },
          {
            q: 'Quelle est la dernière version de JoeBro ?',
            a: 'La dernière version sur GitHub est la [v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0), publiée le 14 décembre 2026. Vérifié le 25 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'JoeBro est un espace de travail Mac gratuit sous GPL-3.0 qui réunit Claude Code, Codex, OpenCode et Antigravity dans une fenêtre, ajoute une mémoire partagée et une file de nuit, et laisse un agent personnel utiliser des modèles locaux. Il est mis à jour souvent et sa page de confidentialité est précise. En contrepartie, l’appli Mac exige macOS 26, l’appli iPhone doit être compilée dans Xcode, la voie Windows et Linux est décrite de deux façons, le développeur n’est pas nommé et chaque affirmation sur la vitesse, la qualité et la confidentialité vient de lui. Il convient aux développeurs sur un Mac récent qui acceptent ces limites ; qui cherche une autre voie peut comparer [OpenChamber](/fr/power-local-llm/openchamber-review) ou [Claude Command Center](/fr/power-local-llm/claude-command-center-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de JoeBro](https://joebro.pages.dev) et [FAQ](https://joebro.pages.dev/faq/) — description du produit, prérequis et installation, consultés le 25 décembre 2026.',
          '[Page de confidentialité de JoeBro](https://joebro.pages.dev/privacy/) — traitement des données, datée du 22 novembre 2026.',
          '[Page Windows et Linux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) — installation, signature et limites de JoeBro Desktop.',
          '[JoeBro sur GitHub](https://github.com/joexk1/JoeBro) — README, CHANGELOG.md, GETTING_STARTED.md, licence GPL-3.0 et [version v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[OpenChamber](/fr/power-local-llm/openchamber-review) — un espace de travail open source pour agents de code bâti sur OpenCode.',
          '[Claude Command Center](/fr/power-local-llm/claude-command-center-review) — un tableau de bord local pour les sessions Claude Code et Codex.',
          '[Hermes Desktop](/fr/power-local-llm/hermes-desktop-review) — une appli de bureau pour l’agent personnel Hermes.',
          '[Avis sur OpenCode](/fr/power-local-llm/opencode-review) — l’un des agents de code que JoeBro peut exécuter.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'JoeBro pide macOS 26 y su app de iPhone se compila en Xcode',
    seoTitle: 'Antes de instalar JoeBro: macOS 26 y Xcode para iPhone',
    intro: '[JoeBro](https://joebro.pages.dev) es una app gratuita para Mac con licencia GPL-3.0 que ejecuta Claude Code, Codex, OpenCode y Antigravity en paralelo y añade un agente personal que puede usar modelos locales como Ollama o LM Studio. La versión 2.0.0 salió el 14 de diciembre de 2026. Esta reseña se basa en el sitio, la página de privacidad y las preguntas frecuentes del desarrollador, además del README, el registro de cambios y la página de la versión en GitHub, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado JoeBro.',
    metaDescription: 'JoeBro pide macOS 26 y una compilación en Xcode para su app de iPhone. Qué hace la app de Mac, cómo usa modelos locales, su privacidad y alternativas.',
    twitterDescription: 'JoeBro pide macOS 26 y una compilación en Xcode para su app de iPhone. Qué hace la app de Mac, cómo usa modelos locales, su privacidad y alternativas.',
    audience: 'Usuarios de Mac y desarrolladores que quieren saber qué necesita JoeBro, cuánto cuesta, cómo trata los modelos locales y los datos, y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña JoeBro',
    targetKeywords: [
      'reseña joebro',
      'joebro app mac',
      'joebro claude code codex opencode',
      'joebro ollama',
      'joebro app iphone',
      'joebro night shift',
      'espacio de trabajo de agentes local mac',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**JoeBro (versión 2.0.0) es un espacio de trabajo gratuito y de código abierto para Mac, pensado para agentes de programación y un agente personal que puede funcionar con modelos locales.** **La app de Mac pide macOS 26, y la app de iPhone tienes que compilarla tú.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para usar JoeBro?',
        answer: 'Un Mac con Apple Silicon y macOS 26 o posterior. Los modelos locales vienen de un servidor que ejecutas tú, como Ollama o LM Studio, o añades tus propias claves de API; las fuentes no mencionan ningún modelo incluido.',
        bullets: [
          'App de Mac: un DMG en GitHub Releases o un comando de instalación de una línea.',
          'iPhone: según las preguntas frecuentes, JoeBro Mobile se compila en Xcode (iOS 17 o posterior).',
          'Windows y Linux: un JoeBro Desktop aparte según el desarrollador, con una versión de Windows sin firmar.',
          'Coste: gratis; según el desarrollador, sin cuenta y sin servidor de JoeBro.',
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
        label: 'Antes de instalar JoeBro',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es JoeBro?',
        anchor: 'what-is-joebro',
      },
      {
        label: 'Dónde conseguirla',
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
        label: 'Privacidad y uso de la red',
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
            text: 'JoeBro es una app gratuita para Mac que permite ejecutar varios agentes de programación en paralelo y hablar con un agente personal que te acompaña también en el iPhone.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas una app, la apuntas a tus carpetas de proyecto y a modelos locales o a tus propias claves de API; según el desarrollador, nada sale de tu equipo salvo que elijas un modelo en la nube.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2.0.0 salió el 14 de diciembre de 2026 y la 1.8.0 el 6 de diciembre de 2026; el repositorio es del 16 de junio de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Licencia: GPL-3.0, con el código en GitHub para la app de Mac, la de iPhone y los plugins.',
          'Agentes: Claude Code, Codex, OpenCode y Antigravity como hilos en vivo; JoeBro se enlaza con los agentes que ya tienes instalados.',
          'Modelos locales: para el agente personal se citan Ollama, LM Studio, localinf, llama.cpp y vLLM.',
          'Base: las páginas del desarrollador y los archivos de GitHub, leídos el 25 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido JoeBro. Las afirmaciones sobre velocidad, privacidad y funcionamiento local son del propio desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar JoeBro',
        content: '**La app de Mac de JoeBro pide macOS 26 y su app de iPhone hay que compilarla en Xcode.**',
        items: [
          'Lo que no muestra la instalación rápida: según las [preguntas frecuentes](https://joebro.pages.dev/faq/), la app de Mac pide Apple Silicon con macOS 26 o posterior, y JoeBro Mobile para iPhone se compila desde el código fuente en Xcode (iOS 17 o posterior; basta un ID de Apple gratuito).',
          'Límites conocidos: la [página de Windows y Linux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) dice que la versión de Windows no está firmada por ahora y que las aprobaciones desde el iPhone aún no funcionan con la app de escritorio. Las páginas también describen de dos maneras la vía para Windows y Linux: las preguntas frecuentes citan JoeBro Desktop (Python), mientras que el [README](https://github.com/joexk1/JoeBro) remite a JoeBro Legacy para una app en Rust.',
          'Cuidado: los agentes trabajan en las carpetas que les das, y con el acceso desde el móvil activado el servidor local es accesible por tu Wi-Fi o Tailscale con un token de emparejamiento; si no, solo escucha en 127.0.0.1, según la [página de privacidad](https://joebro.pages.dev/privacy/).',
          'Alternativas: [OpenChamber](/es/power-local-llm/openchamber-review) o [Claude Command Center](/es/power-local-llm/claude-command-center-review) como espacio de trabajo para agentes de programación, [Hermes Desktop](/es/power-local-llm/hermes-desktop-review) como app de agente personal.',
          'Lo que añade esta página: los límites por plataforma, los datos de privacidad y las alternativas en un solo lugar.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado JoeBro.',
      },
      overview: {
        id: 'what-is-joebro',
        title: '¿Qué es JoeBro?',
        content: [
          '**JoeBro es una app de Mac con un servidor local y un acompañante para iPhone, pensada para ejecutar agentes de programación y un agente personal.** Según el README, muestra Claude Code, Codex, OpenCode y Antigravity como hilos en vivo estructurados, con paneles divididos, subagentes anidados, seguimientos en cola, modos de permisos, controles de esfuerzo y anillos de uso.',
          'El mismo servidor contiene una memoria compartida que los agentes leen y escriben mediante MCP, una cola Night Shift para tareas nocturnas y un agente personal compartido entre Mac y iPhone. El código está publicado bajo la cuenta de GitHub joexk1 en [joexk1/JoeBro](https://github.com/joexk1/JoeBro); el sitio no nombra ninguna empresa ni persona.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**JoeBro para Mac es una descarga gratuita desde GitHub Releases, o una instalación de una línea desde el sitio del desarrollador.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Mac, Apple Silicon (macOS 26+)',
            'Cómo conseguirlo': '[JoeBro-2.0.0.dmg](https://github.com/joexk1/JoeBro/releases/latest), firmado y notarizado según las notas de la versión',
          },
          {
            'Opción': 'Terminal, Mac',
            'Cómo conseguirlo': '[install.sh](https://joebro.pages.dev/install.sh) (una línea del README)',
          },
          {
            'Opción': 'iPhone (iOS 17+)',
            'Cómo conseguirlo': '[JoeBro Mobile](https://github.com/joexk1/JoeBro-Mobile), compilado en Xcode',
          },
          {
            'Opción': 'Windows y Linux',
            'Cómo conseguirlo': 'JoeBro Desktop, consulta la [página del desarrollador](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/); versión de Windows sin firmar',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirlo': 'Gratis (GPL-3.0); solo pagas un modelo alojado que conectes con tu propia clave',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[joebro.pages.dev](https://joebro.pages.dev)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[joebro.pages.dev/privacy](https://joebro.pages.dev/privacy/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/joexk1/JoeBro](https://github.com/joexk1/JoeBro)',
          },
        ],
        note: 'Versión revisada: 2.0.0, publicada el 14 de diciembre de 2026 según la [versión de GitHub](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0), la última actualización del proyecto en el momento de la comprobación.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La app de Mac pide Apple Silicon y macOS 26; el resto depende de los modelos y agentes que conectes.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'Apple Silicon, macOS 26 o posterior',
          },
          {
            Elemento: 'iPhone',
            'Qué dicen las fuentes': 'iOS 17 o posterior, y Xcode para compilar la app',
          },
          {
            Elemento: 'Windows, Linux',
            'Qué dicen las fuentes': 'Windows 10 o posterior de 64 bits, o Linux, Python 3.10 o posterior',
          },
          {
            Elemento: 'Agentes',
            'Qué dicen las fuentes': 'Tus propias instalaciones de Claude Code, Codex u OpenCode; inicias sesión en cada una por separado',
          },
          {
            Elemento: 'Modelos locales',
            'Qué dicen las fuentes': 'Un servidor como Ollama, LM Studio, llama.cpp o vLLM, o localinf',
          },
          {
            Elemento: 'Memoria para modelos',
            'Qué dicen las fuentes': 'No se indica; depende del modelo que ejecutes en otro sitio',
          },
          {
            Elemento: 'Emparejar el móvil',
            'Qué dicen las fuentes': 'Código QR por Wi-Fi o Tailscale; el Mac debe estar activo con JoeBro abierto',
          },
        ],
        note: 'Fuentes: las preguntas frecuentes, la página de Windows y Linux, el README y GETTING_STARTED.md del repositorio.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de las páginas del desarrollador o del repositorio; nada se ha probado.**',
        ],
        items: [
          '**Hilos de agentes.** Claude Code, Codex, OpenCode y Antigravity se ejecutan como hilos en vivo; según el registro de cambios, el anidado de subagentes está verificado para Claude Code y se ofrece con el mejor esfuerzo para Codex y OpenCode.',
          '**Memoria compartida.** Una memoria de proyecto que los agentes leen y escriben mediante MCP; según el registro de cambios, el resumen de sesión se limita a unos 400 tokens.',
          '**Night Shift.** Pones en cola un repositorio y una instrucción; cada tarea se ejecuta en su propia rama de Git y su propio worktree, y por la mañana revisas el diff, el resultado de las pruebas y un resumen. Según las preguntas frecuentes, nunca hace push.',
          '**Agente personal.** Un agente para Mac e iPhone que sigue el modelo que elijas, local o por API; Live Voice es un modo de voz a voz.',
          '**Cloak Mode.** Activado por defecto, sustituye claves, contraseñas, correos y números de tarjeta o de cuenta por marcadores antes de enviar una petición a un modelo en la nube, según la página de privacidad.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**La página de privacidad dice que JoeBro no recopila nada: ni cuenta, ni servidor del desarrollador, ni analítica, publicidad o rastreo, y que la app no informa al desarrollador de uso ni de fallos.** Los chats, archivos, memoria, notas, ajustes y claves de API se guardan en la carpeta de la app en tu Mac, y el servidor local solo escucha en 127.0.0.1 mientras no actives el acceso desde el móvil.',
          'Según la misma página, las instrucciones enviadas a modelos locales se quedan en tu equipo; con un modelo en la nube y tu propia clave, el Mac envía la instrucción directamente a ese proveedor. La app descarga una lista de actualizaciones de GitHub, y el sitio es, según la misma página, un sitio estático de Cloudflare Pages sin cookies ni analítica.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, fechadas el 22 de noviembre de 2026 en la página. El código es público bajo GPL-3.0, pero PromptQuorum no ha auditado ni el código ni el tráfico de red. La página no nombra empresa, dirección ni país; el contacto es el gestor de incidencias de GitHub.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac con macOS 26** que ejecutan varios agentes de programación y quieren un único sitio para seguir, aprobar y poner en cola su trabajo.',
          '**Quienes quieren un agente personal con modelos locales** como Ollama o LM Studio y están dispuestos a ejecutar ese servidor por su cuenta.',
          '**Desarrolladores que saben compilar una app de iPhone en Xcode** para las aprobaciones y el agente en el móvil.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad y calidad.** PromptQuorum no ejecutó tareas, así que no se ha probado cómo funcionan los modelos locales como agente personal.',
          '**Declaraciones de privacidad.** La ausencia de telemetría y el funcionamiento solo local no se contrastaron con el código ni con el tráfico de red.',
          '**Windows y Linux.** Las preguntas frecuentes y el README describen la vía de forma distinta, y PromptQuorum no comprobó qué versión es la vigente.',
          '**Desarrollador.** El sitio no nombra empresa, persona, dirección ni país, y el repositorio se creó el 16 de junio de 2026.',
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
            App: '[OpenChamber](/es/power-local-llm/openchamber-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Espacio de trabajo sobre OpenCode con revisión de diffs y acceso remoto',
          },
          {
            App: '[Claude Command Center](/es/power-local-llm/claude-command-center-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / FSL-1.1-MIT',
            'Diferencia clave': 'Panel local que lista y dirige sesiones de Claude Code y Codex',
          },
          {
            App: '[Hermes Desktop](/es/power-local-llm/hermes-desktop-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de escritorio comunitaria para Hermes Agent con modelos locales o en la nube',
          },
        ],
        note: 'Comprueba el precio, la licencia y las plataformas en la página de cada app antes de elegir; ninguna se probó frente a JoeBro.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿JoeBro ejecuta modelos de IA por sí mismo?',
            a: 'El README cita Ollama, LM Studio, localinf, llama.cpp y vLLM como fuentes locales para el agente personal, o tus propias claves de API; no menciona ningún modelo incluido. Que Claude Code, Codex u OpenCode usen modelos locales depende de cómo los configures.',
          },
          {
            q: '¿Puedo usar JoeBro en Windows o Linux?',
            a: 'Las preguntas frecuentes citan JoeBro Desktop para Windows 10 o posterior de 64 bits y para Linux, que se instala con un comando de una línea, y describen la versión de Windows como sin firmar. El README remite a JoeBro Legacy para la antigua app en Rust de Windows y Linux.',
          },
          {
            q: '¿Night Shift sube mi código con push?',
            a: 'Según las preguntas frecuentes, nunca: cada tarea se ejecuta en su propia rama y worktree, y revisas el diff por la mañana.',
          },
          {
            q: '¿Quién está detrás de JoeBro?',
            a: 'El sitio y la página de privacidad no nombran empresa ni persona; el código está bajo la cuenta de GitHub joexk1 y las consultas van al gestor de incidencias.',
          },
          {
            q: '¿Cuál es la última versión de JoeBro?',
            a: 'La última versión en GitHub es la [v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0), publicada el 14 de diciembre de 2026. Comprobado el 25 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'JoeBro es un espacio de trabajo gratuito para Mac con licencia GPL-3.0 que reúne Claude Code, Codex, OpenCode y Antigravity en una ventana, añade memoria compartida y una cola nocturna, y deja que un agente personal use modelos locales. Se actualiza a menudo y su página de privacidad es concreta. En contra, la app de Mac pide macOS 26, la de iPhone hay que compilarla en Xcode, la vía para Windows y Linux se describe de dos maneras, no se nombra al desarrollador y cada afirmación sobre velocidad, calidad y privacidad es suya. Encaja con desarrolladores con un Mac reciente que acepten esos límites; quien busque otra vía puede comparar [OpenChamber](/es/power-local-llm/openchamber-review) o [Claude Command Center](/es/power-local-llm/claude-command-center-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de JoeBro](https://joebro.pages.dev) y [preguntas frecuentes](https://joebro.pages.dev/faq/) — descripción del producto, requisitos e instalación, consultados el 25 de diciembre de 2026.',
          '[Página de privacidad de JoeBro](https://joebro.pages.dev/privacy/) — tratamiento de datos, fechada el 22 de noviembre de 2026.',
          '[Página de Windows y Linux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) — instalación, firma y límites de JoeBro Desktop.',
          '[JoeBro en GitHub](https://github.com/joexk1/JoeBro) — README, CHANGELOG.md, GETTING_STARTED.md, licencia GPL-3.0 y la [versión v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[OpenChamber](/es/power-local-llm/openchamber-review) — un espacio de trabajo de código abierto para agentes de programación sobre OpenCode.',
          '[Claude Command Center](/es/power-local-llm/claude-command-center-review) — un panel local para sesiones de Claude Code y Codex.',
          '[Hermes Desktop](/es/power-local-llm/hermes-desktop-review) — una app de escritorio para el agente personal Hermes.',
          '[Reseña de OpenCode](/es/power-local-llm/opencode-review) — uno de los agentes de programación que JoeBro puede ejecutar.',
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
    title: 'JoeBro exige macOS 26 e o app de iPhone é compilado no Xcode',
    seoTitle: 'Antes de instalar o JoeBro: macOS 26 e Xcode no iPhone',
    intro: 'O [JoeBro](https://joebro.pages.dev) é um app gratuito para Mac sob a licença GPL-3.0 que executa Claude Code, Codex, OpenCode e Antigravity lado a lado e acrescenta um agente pessoal capaz de usar modelos locais como Ollama ou LM Studio. A versão 2.0.0 foi lançada em 14 de dezembro de 2026. Esta análise se baseia no site, na página de privacidade e no FAQ do desenvolvedor, além do README, do registro de mudanças e da página de lançamento no GitHub, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o JoeBro.',
    metaDescription: 'O JoeBro exige macOS 26 e uma compilação no Xcode para o app de iPhone. O que o app de Mac faz, como usa modelos locais, privacidade e alternativas.',
    twitterDescription: 'O JoeBro exige macOS 26 e uma compilação no Xcode para o app de iPhone. O que o app de Mac faz, como usa modelos locais, privacidade e alternativas.',
    audience: 'Usuários de Mac e desenvolvedores que querem saber o que o JoeBro exige, quanto custa, como trata modelos locais e dados, e quais afirmações as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise JoeBro',
    targetKeywords: [
      'análise joebro',
      'joebro app mac',
      'joebro claude code codex opencode',
      'joebro ollama',
      'joebro app iphone',
      'joebro night shift',
      'espaço de trabalho de agentes local mac',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**O JoeBro (versão 2.0.0) é um espaço de trabalho gratuito e de código aberto para Mac, voltado a agentes de programação e a um agente pessoal que pode rodar com modelos locais.** **O app de Mac exige macOS 26, e o app de iPhone você mesmo precisa compilar.**',
    quickAnswerTop: {
      pt: {
        question: 'O que preciso para usar o JoeBro?',
        answer: 'Um Mac com Apple Silicon e macOS 26 ou mais recente. Os modelos locais vêm de um servidor que você mesmo executa, como Ollama ou LM Studio, ou você adiciona suas próprias chaves de API; as fontes não mencionam nenhum modelo incluído.',
        bullets: [
          'App de Mac: um DMG no GitHub Releases ou um comando de instalação de uma linha.',
          'iPhone: segundo o FAQ, o JoeBro Mobile é compilado no Xcode (iOS 17 ou mais recente).',
          'Windows e Linux: um JoeBro Desktop separado, segundo o desenvolvedor, com versão para Windows sem assinatura.',
          'Custo: gratuito; segundo o desenvolvedor, sem conta e sem servidor do JoeBro.',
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
        label: 'Antes de instalar o JoeBro',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o JoeBro?',
        anchor: 'what-is-joebro',
      },
      {
        label: 'Onde obter',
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
        label: 'Privacidade e uso da rede',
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
            text: 'O JoeBro é um app gratuito para Mac que permite rodar vários agentes de programação lado a lado e conversar com um agente pessoal que acompanha você no iPhone.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um app, aponta para suas pastas de projeto e para modelos locais ou suas próprias chaves de API; segundo o desenvolvedor, nada sai do seu computador a menos que você escolha um modelo na nuvem.',
          },
        ],
        items: [
          'Manutenção: a versão 2.0.0 foi lançada em 14 de dezembro de 2026 e a 1.8.0 em 6 de dezembro de 2026; o repositório é de 16 de junho de 2026, então nenhum aviso de projeto abandonado se aplica.',
          'Licença: GPL-3.0, com código-fonte no GitHub para o app de Mac, o de iPhone e os plugins.',
          'Agentes: Claude Code, Codex, OpenCode e Antigravity como threads ao vivo; o JoeBro se conecta aos agentes que você já tem instalados.',
          'Modelos locais: para o agente pessoal são citados Ollama, LM Studio, localinf, llama.cpp e vLLM.',
          'Base: as páginas do desenvolvedor e os arquivos do GitHub, lidos em 25 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o JoeBro. As afirmações sobre velocidade, privacidade e funcionamento local são do próprio desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o JoeBro',
        content: '**O app de Mac do JoeBro exige macOS 26 e o app de iPhone precisa ser compilado no Xcode.**',
        items: [
          'O que a instalação rápida não mostra: segundo o [FAQ](https://joebro.pages.dev/faq/), o app de Mac exige Apple Silicon com macOS 26 ou mais recente, e o JoeBro Mobile para iPhone é compilado a partir do código-fonte no Xcode (iOS 17 ou mais recente; um Apple ID gratuito basta).',
          'Limites conhecidos: a [página de Windows e Linux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) diz que a versão para Windows ainda não é assinada e que as aprovações pelo iPhone ainda não funcionam com o app de desktop. As páginas também descrevem de duas formas o caminho para Windows e Linux: o FAQ cita o JoeBro Desktop (Python), enquanto o [README](https://github.com/joexk1/JoeBro) indica o JoeBro Legacy para um app em Rust.',
          'Cuidado: os agentes trabalham nas pastas que você der a eles, e com o acesso pelo celular ligado o servidor local fica acessível pelo seu Wi-Fi ou pelo Tailscale com um token de pareamento; caso contrário, ele escuta apenas em 127.0.0.1, segundo a [página de privacidade](https://joebro.pages.dev/privacy/).',
          'Alternativas: [OpenChamber](/pt/power-local-llm/openchamber-review) ou [Claude Command Center](/pt/power-local-llm/claude-command-center-review) como espaço de trabalho para agentes de programação, [Hermes Desktop](/pt/power-local-llm/hermes-desktop-review) como app de agente pessoal.',
          'O que esta página acrescenta: os limites por plataforma, os fatos de privacidade e as alternativas em um só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o JoeBro.',
      },
      overview: {
        id: 'what-is-joebro',
        title: 'O que é o JoeBro?',
        content: [
          '**O JoeBro é um app de Mac com servidor local e um companheiro para iPhone, feito para executar agentes de programação e um agente pessoal.** Segundo o README, ele mostra Claude Code, Codex, OpenCode e Antigravity como threads ao vivo estruturadas, com painéis divididos, subagentes aninhados, acompanhamentos na fila, modos de permissão, controles de esforço e anéis de uso.',
          'O mesmo servidor reúne uma memória compartilhada que os agentes leem e escrevem via MCP, uma fila Night Shift para tarefas noturnas e um agente pessoal compartilhado entre Mac e iPhone. O código é publicado na conta do GitHub joexk1, em [joexk1/JoeBro](https://github.com/joexk1/JoeBro); o site não cita empresa nem pessoa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O JoeBro para Mac é um download gratuito no GitHub Releases, ou uma instalação de uma linha pelo site do desenvolvedor.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac, Apple Silicon (macOS 26+)',
            'Como obter': '[JoeBro-2.0.0.dmg](https://github.com/joexk1/JoeBro/releases/latest), assinado e notarizado segundo as notas da versão',
          },
          {
            'Opção': 'Terminal, Mac',
            'Como obter': '[install.sh](https://joebro.pages.dev/install.sh) (uma linha do README)',
          },
          {
            'Opção': 'iPhone (iOS 17+)',
            'Como obter': '[JoeBro Mobile](https://github.com/joexk1/JoeBro-Mobile), compilado no Xcode',
          },
          {
            'Opção': 'Windows e Linux',
            'Como obter': 'JoeBro Desktop, veja a [página do desenvolvedor](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/); versão para Windows sem assinatura',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito (GPL-3.0); você só paga por um modelo hospedado conectado com sua própria chave',
          },
          {
            'Opção': 'Site',
            'Como obter': '[joebro.pages.dev](https://joebro.pages.dev)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[joebro.pages.dev/privacy](https://joebro.pages.dev/privacy/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/joexk1/JoeBro](https://github.com/joexk1/JoeBro)',
          },
        ],
        note: 'Versão analisada: 2.0.0, lançada em 14 de dezembro de 2026 segundo a [versão no GitHub](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0), a atualização mais recente do projeto no momento da verificação.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O app de Mac exige Apple Silicon e macOS 26; o resto depende dos modelos e agentes que você conectar.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Mac',
            'O que as fontes dizem': 'Apple Silicon, macOS 26 ou mais recente',
          },
          {
            Item: 'iPhone',
            'O que as fontes dizem': 'iOS 17 ou mais recente, e Xcode para compilar o app',
          },
          {
            Item: 'Windows, Linux',
            'O que as fontes dizem': 'Windows 10 ou mais recente de 64 bits, ou Linux, Python 3.10 ou mais recente',
          },
          {
            Item: 'Agentes',
            'O que as fontes dizem': 'Suas próprias instalações de Claude Code, Codex ou OpenCode; você entra em cada um separadamente',
          },
          {
            Item: 'Modelos locais',
            'O que as fontes dizem': 'Um servidor como Ollama, LM Studio, llama.cpp ou vLLM, ou localinf',
          },
          {
            Item: 'Memória para modelos',
            'O que as fontes dizem': 'Não informada; depende do modelo que você executa em outro lugar',
          },
          {
            Item: 'Pareamento do celular',
            'O que as fontes dizem': 'Código QR por Wi-Fi ou Tailscale; o Mac precisa estar ativo com o JoeBro aberto',
          },
        ],
        note: 'Fontes: o FAQ, a página de Windows e Linux, o README e o GETTING_STARTED.md do repositório.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem das páginas do desenvolvedor ou do repositório; nada foi testado.**',
        ],
        items: [
          '**Threads de agentes.** Claude Code, Codex, OpenCode e Antigravity rodam como threads ao vivo; segundo o registro de mudanças, o aninhamento de subagentes está verificado para o Claude Code e é feito com o melhor esforço para Codex e OpenCode.',
          '**Memória compartilhada.** Uma memória de projeto que os agentes leem e escrevem via MCP; segundo o registro de mudanças, o resumo da sessão é limitado a cerca de 400 tokens.',
          '**Night Shift.** Você coloca na fila um repositório e um prompt; cada tarefa roda em seu próprio branch do Git e worktree, e de manhã você revisa o diff, o resultado dos testes e um resumo. Segundo o FAQ, nunca faz push.',
          '**Agente pessoal.** Um agente para Mac e iPhone que segue o modelo escolhido, local ou por API; o Live Voice é um modo de voz para voz.',
          '**Cloak Mode.** Ativado por padrão, substitui chaves, senhas, e-mails e números de cartão ou conta por marcadores antes de uma requisição ir para um modelo na nuvem, segundo a página de privacidade.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**A página de privacidade diz que o JoeBro não coleta nada: sem conta, sem servidor do desenvolvedor e sem análise, anúncios ou rastreamento, e o app não informa uso nem falhas ao desenvolvedor.** Chats, arquivos, memória, notas, configurações e chaves de API ficam na pasta do app no seu Mac, e o servidor local escuta apenas em 127.0.0.1 enquanto você não ligar o acesso pelo celular.',
          'Segundo a mesma página, os prompts enviados a modelos locais ficam no seu computador; com um modelo na nuvem e sua própria chave, o Mac envia o prompt diretamente a esse provedor. O app busca uma lista de atualizações no GitHub, e o site é, segundo a mesma página, um site estático do Cloudflare Pages sem cookies nem análise.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, datadas de 22 de novembro de 2026 na página. O código-fonte é público sob a GPL-3.0, mas a PromptQuorum não auditou o código nem o tráfego de rede. A página não cita empresa, endereço nem país; o contato é o rastreador de issues do GitHub.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Mac com macOS 26** que rodam vários agentes de programação e querem um só lugar para acompanhar, aprovar e enfileirar o trabalho.',
          '**Quem quer um agente pessoal com modelos locais** como Ollama ou LM Studio e aceita executar esse servidor por conta própria.',
          '**Desenvolvedores que sabem compilar um app de iPhone no Xcode** para as aprovações e o agente no celular.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade e qualidade.** A PromptQuorum não executou tarefas, então o desempenho de modelos locais como agente pessoal não foi testado.',
          '**Declarações de privacidade.** A ausência de telemetria e o funcionamento apenas local não foram conferidos com o código nem com o tráfego de rede.',
          '**Windows e Linux.** O FAQ e o README descrevem o caminho de formas diferentes, e a PromptQuorum não verificou qual versão está atual.',
          '**Desenvolvedor.** O site não cita empresa, pessoa, endereço nem país, e o repositório foi criado em 16 de junho de 2026.',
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
            App: '[OpenChamber](/pt/power-local-llm/openchamber-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Espaço de trabalho sobre o OpenCode com revisão de diffs e acesso remoto',
          },
          {
            App: '[Claude Command Center](/pt/power-local-llm/claude-command-center-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / FSL-1.1-MIT',
            'Principal diferença': 'Painel local que lista e conduz sessões do Claude Code e do Codex',
          },
          {
            App: '[Hermes Desktop](/pt/power-local-llm/hermes-desktop-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App de desktop da comunidade para o Hermes Agent com modelos locais ou na nuvem',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada app antes de escolher; nenhum deles foi testado frente ao JoeBro.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O JoeBro executa modelos de IA por conta própria?',
            a: 'O README cita Ollama, LM Studio, localinf, llama.cpp e vLLM como fontes locais para o agente pessoal, ou suas próprias chaves de API; nenhum modelo incluído é mencionado. Se Claude Code, Codex ou OpenCode usam modelos locais depende de como você os configura.',
          },
          {
            q: 'Posso usar o JoeBro no Windows ou Linux?',
            a: 'O FAQ cita o JoeBro Desktop para Windows 10 ou mais recente de 64 bits e para Linux, instalado com um comando de uma linha, e descreve a versão para Windows como sem assinatura. O README indica o JoeBro Legacy para o antigo app em Rust para Windows e Linux.',
          },
          {
            q: 'O Night Shift faz push do meu código?',
            a: 'Segundo o FAQ, nunca: cada tarefa roda em seu próprio branch e worktree, e você revisa o diff de manhã.',
          },
          {
            q: 'Quem está por trás do JoeBro?',
            a: 'O site e a página de privacidade não citam empresa nem pessoa; o código está na conta do GitHub joexk1 e as dúvidas vão para o rastreador de issues.',
          },
          {
            q: 'Qual é a versão mais recente do JoeBro?',
            a: 'A versão mais recente no GitHub é a [v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0), lançada em 14 de dezembro de 2026. Verificado em 25 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O JoeBro é um espaço de trabalho gratuito para Mac sob a GPL-3.0 que reúne Claude Code, Codex, OpenCode e Antigravity em uma janela, acrescenta memória compartilhada e uma fila noturna, e deixa um agente pessoal usar modelos locais. É atualizado com frequência e sua página de privacidade é específica. Em contrapartida, o app de Mac exige macOS 26, o de iPhone precisa ser compilado no Xcode, o caminho para Windows e Linux é descrito de duas formas, o desenvolvedor não é nomeado e toda afirmação sobre velocidade, qualidade e privacidade é dele mesmo. Serve a desenvolvedores com um Mac recente que aceitem esses limites; quem busca outro caminho pode comparar [OpenChamber](/pt/power-local-llm/openchamber-review) ou [Claude Command Center](/pt/power-local-llm/claude-command-center-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do JoeBro](https://joebro.pages.dev) e [FAQ](https://joebro.pages.dev/faq/) — descrição do produto, requisitos e instalação, consultados em 25 de dezembro de 2026.',
          '[Página de privacidade do JoeBro](https://joebro.pages.dev/privacy/) — tratamento de dados, datada de 22 de novembro de 2026.',
          '[Página de Windows e Linux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) — instalação, assinatura e limites do JoeBro Desktop.',
          '[JoeBro no GitHub](https://github.com/joexk1/JoeBro) — README, CHANGELOG.md, GETTING_STARTED.md, licença GPL-3.0 e a [versão v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[OpenChamber](/pt/power-local-llm/openchamber-review) — um espaço de trabalho de código aberto para agentes de programação sobre o OpenCode.',
          '[Claude Command Center](/pt/power-local-llm/claude-command-center-review) — um painel local para sessões do Claude Code e do Codex.',
          '[Hermes Desktop](/pt/power-local-llm/hermes-desktop-review) — um app de desktop para o agente pessoal Hermes.',
          '[Análise do OpenCode](/pt/power-local-llm/opencode-review) — um dos agentes de programação que o JoeBro pode executar.',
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
    title: 'JoeBroはmacOS 26が必要、iPhone版はXcodeで自分でビルド',
    seoTitle: 'JoeBroの導入前に：macOS 26とXcodeビルドのiPhone版',
    intro: '[JoeBro](https://joebro.pages.dev)は、Claude Code、Codex、OpenCode、Antigravityを並べて動かせる無料のMacアプリ（GPL-3.0）で、OllamaやLM Studioなどのローカルモデルを使える個人エージェントも備えています。バージョン2.0.0は2026年12月14日に公開されました。この記事は、開発者のサイト、プライバシーページ、FAQと、GitHubのREADME、変更履歴、リリースページを2026年12月25日に確認した内容に基づきます。PromptQuorumはJoeBroをインストールもテストもしていません。',
    metaDescription: 'JoeBroはmacOS 26が必要で、iPhone版はXcodeでビルドします。Mac版でできること、ローカルモデルの使い方、プライバシー、代替アプリを整理します。',
    twitterDescription: 'JoeBroはmacOS 26が必要で、iPhone版はXcodeでビルドします。Mac版でできること、ローカルモデルの使い方、プライバシー、代替アプリを整理します。',
    audience: 'JoeBroに何が必要か、費用、ローカルモデルとデータの扱い、情報源が確認していない主張を知りたいMacユーザーと開発者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'JoeBro レビュー',
    targetKeywords: [
      'joebro レビュー',
      'joebro mac アプリ',
      'joebro claude code codex opencode',
      'joebro ollama',
      'joebro iphone アプリ',
      'joebro night shift',
      'ローカル エージェント ワークスペース mac',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**JoeBro（バージョン2.0.0）は、コーディングエージェントと、ローカルモデルでも動かせる個人エージェント向けの、無料でオープンソースのMac用ワークスペースです。** **Mac版はmacOS 26が必要で、iPhone版は自分でビルドする必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'JoeBroを使うには何が必要ですか？',
        answer: 'macOS 26以降のApple Silicon搭載Macです。ローカルモデルはOllamaやLM Studioなど自分で動かすサーバーから使うか、自分のAPIキーを追加します。モデルが同梱されるという記述は情報源にありません。',
        bullets: [
          'Mac版：GitHub ReleasesのDMGか、1行のインストールコマンド。',
          'iPhone：FAQによると、JoeBro MobileはXcodeでビルドします（iOS 17以降）。',
          'WindowsとLinux：開発者によれば別アプリのJoeBro Desktopで、Windows版は未署名です。',
          '費用：無料。開発元によると、アカウントもJoeBroのサーバーも不要です。',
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
        label: 'JoeBroをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'JoeBroとは',
        anchor: 'what-is-joebro',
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
        label: 'プライバシーとネットワーク利用',
        anchor: 'privacy',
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
            text: 'JoeBroは、複数のコーディングエージェントを並べて動かし、iPhoneにも付いてくる個人エージェントと話せる無料のMacアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを1つ入れ、プロジェクトのフォルダーとローカルモデルまたは自分のAPIキーを指定します。開発者によれば、クラウドモデルを選ばない限りデータはマシンの外に出ません。',
          },
        ],
        items: [
          '更新状況：バージョン2.0.0は2026年12月14日、1.8.0は2026年12月6日に公開され、リポジトリは2026年6月16日に作成されています。放置プロジェクトの警告は該当しません。',
          'ライセンス：GPL-3.0。Mac版、iPhone版、プラグインのソースがGitHubにあります。',
          'エージェント：Claude Code、Codex、OpenCode、Antigravityをライブスレッドとして表示し、すでに入れているエージェントと連携します。',
          'ローカルモデル：個人エージェント用にOllama、LM Studio、localinf、llama.cpp、vLLMが挙げられています。',
          '根拠：開発者のページとGitHubのファイルを2026年12月25日に確認したもので、実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはJoeBroをインストール・実行・計測していません。速度、プライバシー、ローカル動作に関する記述は開発者自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'JoeBroをインストールする前に',
        content: '**JoeBroのMac版はmacOS 26が必要で、iPhone版はXcodeでビルドする必要があります。**',
        items: [
          'かんたん導入では分からないこと：[FAQ](https://joebro.pages.dev/faq/)によると、Mac版はmacOS 26以降のApple Siliconが必要で、iPhone向けのJoeBro Mobileはソースコードから自分でXcodeでビルドします（iOS 17以降。無料のApple IDで可）。',
          '既知の制限：[WindowsとLinuxのページ](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/)は、Windows版は当面未署名で、iPhoneからの承認はデスクトップ版ではまだ動かないと説明しています。また、WindowsとLinuxの入手経路の説明が食い違っています。FAQはJoeBro Desktop（Python）を挙げ、[README](https://github.com/joexk1/JoeBro)はRust製アプリについてJoeBro Legacyを案内しています。',
          '注意点：エージェントは渡したフォルダー内で作業します。スマートフォンからのアクセスをオンにすると、バックエンドはWi-FiまたはTailscale経由でペアリングトークン付きで到達可能になり、それ以外は[プライバシーページ](https://joebro.pages.dev/privacy/)によると127.0.0.1でのみ待ち受けます。',
          '代替候補：コーディングエージェント用のワークスペースなら[OpenChamber](/ja/power-local-llm/openchamber-review)や[Claude Command Center](/ja/power-local-llm/claude-command-center-review)、個人エージェントのアプリなら[Hermes Desktop](/ja/power-local-llm/hermes-desktop-review)。',
          'このページで分かること：プラットフォームごとの制限、プライバシーの事実、代替候補をまとめています。',
        ],
        note: '2026年12月25日に確認しました。PromptQuorumはJoeBroをインストール・テストしていません。',
      },
      overview: {
        id: 'what-is-joebro',
        title: 'JoeBroとは',
        content: [
          '**JoeBroは、コーディングエージェントと個人エージェントを動かすための、ローカルバックエンド付きのMacアプリとiPhoneコンパニオンです。** READMEによると、Claude Code、Codex、OpenCode、Antigravityを構造化されたライブスレッドとして表示し、分割ペイン、入れ子のサブエージェント、フォローアップのキュー、権限モード、負荷設定、使用量リングを備えます。',
          '同じバックエンドには、エージェントがMCP経由で読み書きする共有メモリ、夜間タスク用のNight Shiftキュー、MacとiPhoneで共有する個人エージェントがあります。コードはGitHubアカウントjoexk1の[joexk1/JoeBro](https://github.com/joexk1/JoeBro)で公開され、サイトに企業名や個人名の記載はありません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Mac版JoeBroは、GitHub Releasesからの無料ダウンロード、または開発者サイトの1行コマンドで入手できます。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac、Apple Silicon（macOS 26以降）',
            '入手方法': '[JoeBro-2.0.0.dmg](https://github.com/joexk1/JoeBro/releases/latest)。リリースノートでは署名・公証済み',
          },
          {
            '項目': 'ターミナル（Mac）',
            '入手方法': '[install.sh](https://joebro.pages.dev/install.sh)（READMEの1行コマンド）',
          },
          {
            '項目': 'iPhone（iOS 17以降）',
            '入手方法': '[JoeBro Mobile](https://github.com/joexk1/JoeBro-Mobile)、Xcodeでビルド',
          },
          {
            '項目': 'WindowsとLinux',
            '入手方法': 'JoeBro Desktop。[開発者のページ](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/)を参照。Windows版は未署名',
          },
          {
            '項目': '価格',
            '入手方法': '無料（GPL-3.0）。自分のキーで接続するホスト型モデルの利用料のみ',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[joebro.pages.dev](https://joebro.pages.dev)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[joebro.pages.dev/privacy](https://joebro.pages.dev/privacy/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/joexk1/JoeBro](https://github.com/joexk1/JoeBro)',
          },
        ],
        note: '確認したバージョン：2.0.0。[GitHubのリリース](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)では2026年12月14日公開で、確認時点でのプロジェクトの最新更新です。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**Mac版にはApple SiliconとmacOS 26が必要です。それ以外は、接続するモデルとエージェント次第です。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記述': 'Apple Silicon、macOS 26以降',
          },
          {
            '項目': 'iPhone',
            '情報源の記述': 'iOS 17以降、アプリのビルドにXcode',
          },
          {
            '項目': 'Windows、Linux',
            '情報源の記述': '64ビットのWindows 10以降またはLinux、Python 3.10以降',
          },
          {
            '項目': 'エージェント',
            '情報源の記述': '自分で入れたClaude Code、Codex、OpenCode。それぞれ個別にサインイン',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記述': 'Ollama、LM Studio、llama.cpp、vLLMなどのサーバー、またはlocalinf',
          },
          {
            '項目': 'モデル用メモリ',
            '情報源の記述': '記載なし。別の場所で動かすモデルによる',
          },
          {
            '項目': 'スマホのペアリング',
            '情報源の記述': 'Wi-FiまたはTailscale経由のQRコード。Macが起動中でJoeBroを開いている必要あり',
          },
        ],
        note: '情報源：FAQ、WindowsとLinuxのページ、リポジトリのREADMEとGETTING_STARTED.md。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発者のページまたはリポジトリの記述で、テストはしていません。**',
        ],
        items: [
          '**エージェントのスレッド。** Claude Code、Codex、OpenCode、Antigravityをライブスレッドで実行します。変更履歴によると、サブエージェントの入れ子表示はClaude Codeで確認済み、CodexとOpenCodeはベストエフォートです。',
          '**共有メモリ。** エージェントがMCP経由で読み書きするプロジェクト単位のメモリ。変更履歴によると、セッションの要約は約400トークンに制限されます。',
          '**Night Shift。** リポジトリとプロンプトをキューに入れると、各タスクは専用のGitブランチとワークツリーで動き、朝にdiff、テスト結果、要約を確認します。FAQによると、pushはしません。',
          '**個人エージェント。** MacとiPhoneで共通の1つのエージェントで、選んだモデル（ローカルまたはAPI）に従います。Live Voiceは音声から音声へのモードです。',
          '**Cloak Mode。** 既定でオンで、プライバシーページによると、クラウドモデルへ送る前にキー、パスワード、メールアドレス、カード・口座番号をプレースホルダーに置き換えます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**プライバシーページによると、JoeBroは何も収集しません。アカウント、開発者運営のサーバー、分析・広告・追跡はなく、アプリは利用状況もクラッシュも開発者に送りません。** チャット、ファイル、メモリ、メモ、設定、APIキーはMac上のアプリ用フォルダーに保存され、スマホからのアクセスをオンにしない限りバックエンドは127.0.0.1でのみ待ち受けます。',
          '同ページによると、ローカルモデルに送るプロンプトはマシンの外に出ません。クラウドモデルを自分のキーで使う場合は、Macからそのプロバイダーに直接送信されます。アプリはGitHubから更新リストを取得し、サイトは同ページによるとCookieも分析もない静的なCloudflare Pagesサイトです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の記述で、ページ上の日付は2026年11月22日です。ソースはGPL-3.0で公開されていますが、PromptQuorumはコードもネットワーク通信も監査していません。ページに企業名、住所、国の記載はなく、連絡先はGitHubのIssueトラッカーです。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**macOS 26のMacユーザー**で、複数のコーディングエージェントを動かし、作業の確認・承認・キュー投入を一か所で行いたい人。',
          '**OllamaやLM Studioなどのローカルモデルで個人エージェントを使いたい人**で、そのサーバーを自分で動かせる人。',
          '**XcodeでiPhoneアプリをビルドできる開発者**で、承認機能とスマホ用エージェントを使いたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**速度と品質。** PromptQuorumはタスクを実行しておらず、ローカルモデルが個人エージェントとしてどこまで使えるかは未検証です。',
          '**プライバシーの記述。** テレメトリなし・ローカルのみという説明は、コードやネットワーク通信と照合していません。',
          '**WindowsとLinux。** FAQとREADMEで経路の説明が異なり、どのビルドが最新かは確認していません。',
          '**開発者。** サイトに企業名、個人名、住所、国の記載はなく、リポジトリの作成は2026年6月16日です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[OpenChamber](/ja/power-local-llm/openchamber-review)',
            '対応': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'OpenCodeを基盤に、diffレビューと遠隔操作を備えたワークスペース',
          },
          {
            'アプリ': '[Claude Command Center](/ja/power-local-llm/claude-command-center-review)',
            '対応': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料 / FSL-1.1-MIT',
            '主な違い': 'Claude CodeとCodexのセッションを一覧・操作するローカルダッシュボード',
          },
          {
            'アプリ': '[Hermes Desktop](/ja/power-local-llm/hermes-desktop-review)',
            '対応': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'ローカルまたはクラウドのモデルで使えるHermes Agent用コミュニティ製デスクトップアプリ',
          },
        ],
        note: '選ぶ前に、各アプリの公式ページで現在の価格、ライセンス、対応プラットフォームを確認してください。いずれもJoeBroと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'JoeBro自身がAIモデルを実行しますか？',
            a: 'READMEは、個人エージェント用のローカルソースとしてOllama、LM Studio、localinf、llama.cpp、vLLMを、または自分のAPIキーを挙げており、同梱モデルへの言及はありません。Claude Code、Codex、OpenCodeがローカルモデルを使うかどうかは設定次第です。',
          },
          {
            q: 'WindowsやLinuxでも使えますか？',
            a: 'FAQは64ビットのWindows 10以降とLinux向けのJoeBro Desktopを挙げ、1行のコマンドで導入し、Windows版は未署名としています。READMEは、Windows・Linux向けの旧Rust製アプリについてJoeBro Legacyを案内しています。',
          },
          {
            q: 'Night Shiftはコードをpushしますか？',
            a: 'FAQによると、pushはしません。各タスクは専用のブランチとワークツリーで動き、朝にdiffを確認します。',
          },
          {
            q: 'JoeBroは誰が作っていますか？',
            a: 'サイトとプライバシーページに企業名も個人名もありません。コードはGitHubアカウントjoexk1にあり、問い合わせはIssueトラッカーです。',
          },
          {
            q: 'JoeBroの最新バージョンは？',
            a: 'GitHubの最新リリースは[v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)で、2026年12月14日に公開されました。2026年12月25日に確認しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'JoeBroは、Claude Code、Codex、OpenCode、Antigravityを1つのウィンドウにまとめ、共有メモリと夜間キューを加え、個人エージェントがローカルモデルを使えるようにする、無料のGPL-3.0のMac用ワークスペースです。更新が頻繁で、プライバシーページも具体的です。一方で、Mac版はmacOS 26が必要、iPhone版はXcodeでビルドが必要、WindowsとLinuxの経路は2通りに説明され、開発者の名前はなく、速度・品質・プライバシーの記述はすべて開発者自身のものです。最新のMacを使い、これらの制約を受け入れられる開発者向けです。別の経路を探す場合は[OpenChamber](/ja/power-local-llm/openchamber-review)や[Claude Command Center](/ja/power-local-llm/claude-command-center-review)と比べてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[JoeBroのサイト](https://joebro.pages.dev)と[FAQ](https://joebro.pages.dev/faq/) — 製品説明、必要環境、導入方法。2026年12月25日に確認。',
          '[JoeBroのプライバシーページ](https://joebro.pages.dev/privacy/) — データの扱い。ページ上の日付は2026年11月22日。',
          '[WindowsとLinuxのページ](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) — JoeBro Desktopの導入、署名、制限。',
          '[GitHubのJoeBro](https://github.com/joexk1/JoeBro) — README、CHANGELOG.md、GETTING_STARTED.md、GPL-3.0ライセンス、[v2.0.0リリース](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenChamber](/ja/power-local-llm/openchamber-review) — OpenCodeを基盤にしたコーディングエージェント向けのオープンソースのワークスペース。',
          '[Claude Command Center](/ja/power-local-llm/claude-command-center-review) — Claude CodeとCodexのセッション用ローカルダッシュボード。',
          '[Hermes Desktop](/ja/power-local-llm/hermes-desktop-review) — 個人エージェントHermes用のデスクトップアプリ。',
          '[OpenCodeのレビュー](/ja/power-local-llm/opencode-review) — JoeBroが実行できるコーディングエージェントの1つ。',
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
    title: 'JoeBro 需要 macOS 26，iPhone 版要用 Xcode 自行构建',
    seoTitle: 'JoeBro 安装前：macOS 26 与 Xcode',
    intro: '[JoeBro](https://joebro.pages.dev) 是一款免费的 Mac 应用（GPL-3.0），可并排运行 Claude Code、Codex、OpenCode 和 Antigravity，并附带可使用 Ollama、LM Studio 等本地模型的个人智能体。2.0.0 版于 2026 年 12 月 14 日发布。本文依据开发者网站、隐私页面和常见问题，以及 GitHub 上的 README、更新日志和发布页面，查阅日期为 2026 年 12 月 25 日；PromptQuorum 未安装或测试过 JoeBro。',
    metaDescription: 'JoeBro 需要 macOS 26，iPhone 版要用 Xcode 构建。介绍 Mac 版的功能、本地模型的用法、官方隐私页面的说明，以及可选的替代方案。',
    twitterDescription: 'JoeBro 需要 macOS 26，iPhone 版要用 Xcode 构建。介绍 Mac 版的功能、本地模型的用法、官方隐私页面的说明，以及可选的替代方案。',
    audience: '想了解 JoeBro 需要什么、费用多少、如何处理本地模型和数据，以及哪些说法来源未能证实的 Mac 用户和开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'JoeBro 点评',
    targetKeywords: [
      'joebro 点评',
      'joebro mac 应用',
      'joebro claude code codex opencode',
      'joebro ollama',
      'joebro iphone 应用',
      'joebro night shift',
      '本地智能体工作区 mac',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**JoeBro（2.0.0 版）是一款免费、开源的 Mac 工作区，面向编程智能体和可用本地模型运行的个人智能体。** **Mac 版需要 macOS 26，iPhone 版则要自己构建。**',
    quickAnswerTop: {
      zh: {
        question: '运行 JoeBro 需要什么？',
        answer: '需要搭载 Apple Silicon、系统为 macOS 26 或更新版本的 Mac。本地模型来自你自己运行的服务器，如 Ollama 或 LM Studio，也可以填入自己的 API 密钥；来源中没有提到内置模型。',
        bullets: [
          'Mac 版：GitHub Releases 上的 DMG，或一行安装命令。',
          'iPhone：据常见问题，JoeBro Mobile 需在 Xcode 中构建（iOS 17 或更新）。',
          'Windows 和 Linux：开发者称为单独的 JoeBro Desktop，Windows 版未签名。',
          '费用：免费；据开发者称，无需账号，也没有 JoeBro 服务器。',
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
        label: '安装 JoeBro 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'JoeBro 是什么？',
        anchor: 'what-is-joebro',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '配置要求',
        anchor: 'requirements',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
      },
      {
        label: '隐私与网络使用',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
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
            text: 'JoeBro 是一款免费的 Mac 应用，可并排运行多个编程智能体，并与一个同样能用在 iPhone 上的个人智能体对话。',
          },
          {
            type: 'plain-terms',
            text: '你只需安装一个应用，指向项目文件夹，并选择本地模型或自己的 API 密钥；开发者称，除非你选择云端模型，数据不会离开你的设备。',
          },
        ],
        items: [
          '维护：2.0.0 版于 2026 年 12 月 14 日发布，1.8.0 版于 2026 年 12 月 6 日发布；仓库创建于 2026 年 6 月 16 日，因此不适用项目停更警告。',
          '许可证：GPL-3.0，Mac 版、iPhone 版和插件的源码都在 GitHub 上。',
          '智能体：Claude Code、Codex、OpenCode 和 Antigravity 以实时线程显示；JoeBro 与你已安装的智能体对接。',
          '本地模型：个人智能体可用 Ollama、LM Studio、localinf、llama.cpp 和 vLLM。',
          '依据：开发者页面和 GitHub 文件，查阅于 2026 年 12 月 25 日，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测量过 JoeBro。关于速度、隐私和本地运行的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 JoeBro 之前',
        content: '**JoeBro 的 Mac 版需要 macOS 26，iPhone 版必须在 Xcode 中构建。**',
        items: [
          '快速安装看不到的内容：据[常见问题](https://joebro.pages.dev/faq/)，Mac 版需要 Apple Silicon 和 macOS 26 或更新版本，iPhone 版 JoeBro Mobile 需从源码在 Xcode 中构建（iOS 17 或更新；免费 Apple ID 即可）。',
          '已知限制：[Windows 和 Linux 页面](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/)称 Windows 版暂未签名，iPhone 上的审批目前还不能配合桌面版使用。几个页面对 Windows 和 Linux 路径的描述也不一致：常见问题提到 JoeBro Desktop（Python），而 [README](https://github.com/joexk1/JoeBro) 则把 Rust 版应用指向 JoeBro Legacy。',
          '注意：智能体会在你提供的文件夹内工作；开启手机访问后，后端可通过 Wi-Fi 或 Tailscale 用配对令牌访问，否则据[隐私页面](https://joebro.pages.dev/privacy/)只监听 127.0.0.1。',
          '替代方案：编程智能体工作区可看 [OpenChamber](/zh/power-local-llm/openchamber-review) 或 [Claude Command Center](/zh/power-local-llm/claude-command-center-review)，个人智能体应用可看 [Hermes Desktop](/zh/power-local-llm/hermes-desktop-review)。',
          '本页补充：各平台的限制、隐私事实和替代方案汇总在一处。',
        ],
        note: '查阅日期：2026 年 12 月 25 日；PromptQuorum 未安装或测试 JoeBro。',
      },
      overview: {
        id: 'what-is-joebro',
        title: 'JoeBro 是什么？',
        content: [
          '**JoeBro 是一款带本地后端和 iPhone 配套应用的 Mac 应用，用于运行编程智能体和个人智能体。** 据 README，它把 Claude Code、Codex、OpenCode 和 Antigravity 显示为结构化的实时线程，支持分屏、嵌套子智能体、排队的后续任务、权限模式、投入程度控制和用量环。',
          '同一后端还包含智能体通过 MCP 读写的共享记忆、用于夜间任务的 Night Shift 队列，以及在 Mac 与 iPhone 之间共用的个人智能体。代码发布在 GitHub 账号 joexk1 下的 [joexk1/JoeBro](https://github.com/joexk1/JoeBro)；网站没有提到公司或个人。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Mac 版 JoeBro 可从 GitHub Releases 免费下载，也可用开发者网站上的一行命令安装。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac，Apple Silicon（macOS 26+）',
            '获取方式': '[JoeBro-2.0.0.dmg](https://github.com/joexk1/JoeBro/releases/latest)，发布说明称已签名并公证',
          },
          {
            '选项': '终端（Mac）',
            '获取方式': '[install.sh](https://joebro.pages.dev/install.sh)（README 中的一行命令）',
          },
          {
            '选项': 'iPhone（iOS 17+）',
            '获取方式': '[JoeBro Mobile](https://github.com/joexk1/JoeBro-Mobile)，在 Xcode 中构建',
          },
          {
            '选项': 'Windows 和 Linux',
            '获取方式': 'JoeBro Desktop，见[开发者页面](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/)；Windows 版未签名',
          },
          {
            '选项': '价格',
            '获取方式': '免费（GPL-3.0）；仅在用自己的密钥连接托管模型时才需付费',
          },
          {
            '选项': '官方网站',
            '获取方式': '[joebro.pages.dev](https://joebro.pages.dev)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[joebro.pages.dev/privacy](https://joebro.pages.dev/privacy/)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/joexk1/JoeBro](https://github.com/joexk1/JoeBro)',
          },
        ],
        note: '评测版本：2.0.0，据 [GitHub 发布页](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)于 2026 年 12 月 14 日发布，是核查时项目的最新更新。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Mac 版需要 Apple Silicon 和 macOS 26；其余取决于你连接的模型和智能体。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': 'Mac',
            '来源的说法': 'Apple Silicon，macOS 26 或更新',
          },
          {
            '项目': 'iPhone',
            '来源的说法': 'iOS 17 或更新，并需 Xcode 构建应用',
          },
          {
            '项目': 'Windows、Linux',
            '来源的说法': '64 位 Windows 10 或更新，或 Linux，Python 3.10 或更新',
          },
          {
            '项目': '智能体',
            '来源的说法': '你自己安装的 Claude Code、Codex 或 OpenCode；需分别登录',
          },
          {
            '项目': '本地模型',
            '来源的说法': 'Ollama、LM Studio、llama.cpp 或 vLLM 等服务器，或 localinf',
          },
          {
            '项目': '模型所需内存',
            '来源的说法': '未说明；取决于你在别处运行的模型',
          },
          {
            '项目': '手机配对',
            '来源的说法': '通过 Wi-Fi 或 Tailscale 扫二维码；Mac 须处于唤醒状态且 JoeBro 保持打开',
          },
        ],
        note: '来源：常见问题、Windows 和 Linux 页面、仓库中的 README 和 GETTING_STARTED.md。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自开发者页面或代码仓库，均未经测试。**',
        ],
        items: [
          '**智能体线程。** Claude Code、Codex、OpenCode 和 Antigravity 以实时线程运行；据更新日志，子智能体嵌套显示已在 Claude Code 上验证，Codex 和 OpenCode 为尽力支持。',
          '**共享记忆。** 智能体通过 MCP 读写的项目记忆；据更新日志，会话简报上限约 400 个 token。',
          '**Night Shift。** 把仓库和提示词排入队列，每个任务在独立的 Git 分支和 worktree 中运行，早上查看 diff、测试结果和摘要。据常见问题，它从不推送。',
          '**个人智能体。** Mac 和 iPhone 共用一个智能体，跟随你选择的模型（本地或 API）；Live Voice 是语音对语音模式。',
          '**Cloak Mode。** 默认开启；据隐私页面，请求发往云端模型之前，它会把密钥、密码、邮箱地址以及银行卡和账号号码替换为占位符。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**隐私页面称 JoeBro 不收集任何数据：没有账号、没有开发者运营的服务器，也没有分析、广告或追踪，应用不会向开发者报告使用情况或崩溃。** 聊天、文件、记忆、笔记、设置和 API 密钥保存在 Mac 上的应用文件夹中，除非开启手机访问，后端只监听 127.0.0.1。',
          '同一页面称，发给本地模型的提示词留在你的设备上；使用云端模型和自己的密钥时，Mac 会把提示词直接发给该提供商。应用会从 GitHub 获取更新列表，同一页面称网站是没有 Cookie 和分析的静态 Cloudflare Pages 站点。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，页面标注日期为 2026 年 11 月 22 日。源码以 GPL-3.0 公开，但 PromptQuorum 未审计代码或网络流量。页面未提及公司、地址或国家；联系方式是 GitHub 问题跟踪器。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用 macOS 26 的 Mac 用户**，同时运行多个编程智能体，想在一处查看、批准和排队安排工作。',
          '**想用 Ollama 或 LM Studio 等本地模型驱动个人智能体的人**，并愿意自己运行该服务器。',
          '**会在 Xcode 中构建 iPhone 应用的开发者**，用于审批和手机端智能体。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**速度和质量。** PromptQuorum 没有运行任务，本地模型作为个人智能体的表现未经测试。',
          '**隐私说法。** 无遥测和纯本地运行的说法未与代码或网络流量核对。',
          '**Windows 和 Linux。** 常见问题与 README 对路径的描述不同，PromptQuorum 未核实哪个构建是当前版本。',
          '**开发者。** 网站未提及公司、个人、地址或国家，仓库创建于 2026 年 6 月 16 日。',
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
            '应用': '[OpenChamber](/zh/power-local-llm/openchamber-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '基于 OpenCode 的工作区，带 diff 审查和远程访问',
          },
          {
            '应用': '[Claude Command Center](/zh/power-local-llm/claude-command-center-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / FSL-1.1-MIT',
            '主要区别': '本地仪表盘，列出并操控 Claude Code 和 Codex 会话',
          },
          {
            '应用': '[Hermes Desktop](/zh/power-local-llm/hermes-desktop-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '面向 Hermes Agent 的社区桌面应用，可用本地或云端模型',
          },
        ],
        note: '选择前请在各应用自己的页面核对当前价格、许可证和平台；这些应用均未与 JoeBro 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'JoeBro 自己运行 AI 模型吗？',
            a: 'README 把 Ollama、LM Studio、localinf、llama.cpp 和 vLLM 列为个人智能体的本地来源，也可用你自己的 API 密钥；没有提到内置模型。Claude Code、Codex 或 OpenCode 是否使用本地模型，取决于你的配置。',
          },
          {
            q: '能在 Windows 或 Linux 上用吗？',
            a: '常见问题提到面向 64 位 Windows 10 或更新版本和 Linux 的 JoeBro Desktop，用一行命令安装，并称 Windows 版未签名。README 则把旧的 Windows 和 Linux Rust 应用指向 JoeBro Legacy。',
          },
          {
            q: 'Night Shift 会推送我的代码吗？',
            a: '据常见问题，从不推送：每个任务在独立分支和 worktree 中运行，你在早上查看 diff。',
          },
          {
            q: '谁开发了 JoeBro？',
            a: '网站和隐私页面都没有提到公司或个人；代码在 GitHub 账号 joexk1 下，问题提交到问题跟踪器。',
          },
          {
            q: 'JoeBro 的最新版本是什么？',
            a: 'GitHub 上的最新版本是 [v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)，发布于 2026 年 12 月 14 日。查阅于 2026 年 12 月 25 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'JoeBro 是一款免费的 GPL-3.0 Mac 工作区，把 Claude Code、Codex、OpenCode 和 Antigravity 放在一个窗口里，加上共享记忆和夜间队列，并让个人智能体使用本地模型。它更新频繁，隐私页面也写得具体。但 Mac 版需要 macOS 26，iPhone 版必须在 Xcode 中构建，Windows 和 Linux 的路径有两种说法，开发者没有署名，所有关于速度、质量和隐私的说法都出自开发者本人。它适合使用较新 Mac、能接受这些限制的开发者；想走别的路线，可对比 [OpenChamber](/zh/power-local-llm/openchamber-review) 或 [Claude Command Center](/zh/power-local-llm/claude-command-center-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[JoeBro 网站](https://joebro.pages.dev)和[常见问题](https://joebro.pages.dev/faq/) — 产品说明、要求与安装，查阅于 2026 年 12 月 25 日。',
          '[JoeBro 隐私页面](https://joebro.pages.dev/privacy/) — 数据处理，页面标注日期为 2026 年 11 月 22 日。',
          '[Windows 和 Linux 页面](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) — JoeBro Desktop 的安装、签名与限制。',
          '[GitHub 上的 JoeBro](https://github.com/joexk1/JoeBro) — README、CHANGELOG.md、GETTING_STARTED.md、GPL-3.0 许可证和 [v2.0.0 发布](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[OpenChamber](/zh/power-local-llm/openchamber-review) — 基于 OpenCode 的开源编程智能体工作区。',
          '[Claude Command Center](/zh/power-local-llm/claude-command-center-review) — Claude Code 和 Codex 会话的本地仪表盘。',
          '[Hermes Desktop](/zh/power-local-llm/hermes-desktop-review) — 个人智能体 Hermes 的桌面应用。',
          '[OpenCode 评测](/zh/power-local-llm/opencode-review) — JoeBro 可运行的编程智能体之一。',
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
    title: 'JoeBro يتطلب macOS 26 وتطبيق iPhone يُبنى عبر Xcode',
    seoTitle: 'قبل تثبيت JoeBro: macOS 26 وتطبيق iPhone يُبنى في Xcode',
    intro: '[JoeBro](https://joebro.pages.dev) تطبيق مجاني لنظام Mac بترخيص GPL-3.0، يشغّل Claude Code وCodex وOpenCode وAntigravity جنبًا إلى جنب ويضيف وكيلًا شخصيًا يستطيع استخدام نماذج محلية مثل Ollama أو LM Studio. صدر الإصدار 2.0.0 في 14 ديسمبر 2026. تستند هذه المراجعة إلى موقع المطوّر وصفحة الخصوصية والأسئلة الشائعة، وإلى ملف README وسجل التغييرات وصفحة الإصدار على GitHub، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت JoeBro أو اختباره.',
    metaDescription: 'يتطلب JoeBro نظام macOS 26 وبناءً عبر Xcode لتطبيق iPhone. ما يفعله تطبيق Mac، وكيف يستخدم النماذج المحلية، وصفحة الخصوصية والبدائل.',
    twitterDescription: 'يتطلب JoeBro نظام macOS 26 وبناءً عبر Xcode لتطبيق iPhone. ما يفعله تطبيق Mac، وكيف يستخدم النماذج المحلية، وصفحة الخصوصية والبدائل.',
    audience: 'مستخدمو Mac والمطوّرون الذين يريدون معرفة ما يحتاجه JoeBro وكلفته وطريقة تعامله مع النماذج المحلية والبيانات، وأي ادعاءات تتركها المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة JoeBro',
    targetKeywords: [
      'مراجعة joebro',
      'joebro تطبيق mac',
      'joebro claude code codex opencode',
      'joebro ollama',
      'joebro تطبيق iphone',
      'joebro night shift',
      'مساحة عمل وكلاء محلية على mac',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**JoeBro (الإصدار 2.0.0) مساحة عمل مجانية ومفتوحة المصدر لنظام Mac، مخصصة لوكلاء البرمجة ولوكيل شخصي يمكن تشغيله بنماذج محلية.** **يتطلب تطبيق Mac نظام macOS 26، أما تطبيق iPhone فعليك بناؤه بنفسك.**',
    quickAnswerTop: {
      ar: {
        question: 'ماذا أحتاج لتشغيل JoeBro؟',
        answer: 'جهاز Mac بمعالج Apple Silicon ونظام macOS 26 أو أحدث. تأتي النماذج المحلية من خادم تشغّله بنفسك مثل Ollama أو LM Studio، أو تضيف مفاتيح API الخاصة بك؛ ولا تذكر المصادر نموذجًا مدمجًا.',
        bullets: [
          'تطبيق Mac: ملف DMG على GitHub Releases أو أمر تثبيت من سطر واحد.',
          'iPhone: بحسب الأسئلة الشائعة يُبنى JoeBro Mobile في Xcode (iOS 17 أو أحدث).',
          'Windows وLinux: تطبيق JoeBro Desktop منفصل بحسب المطوّر، ونسخة Windows غير موقّعة.',
          'التكلفة: مجاني؛ وبحسب المطوّر بلا حساب وبلا خادم خاص بـ JoeBro.',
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
        label: 'قبل تثبيت JoeBro',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو JoeBro؟',
        anchor: 'what-is-joebro',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'الخصوصية واستخدام الشبكة',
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
            text: 'JoeBro تطبيق Mac مجاني يتيح تشغيل عدة وكلاء برمجة جنبًا إلى جنب والتحدث مع وكيل شخصي يرافقك على iPhone.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت تطبيقًا واحدًا وتوجّهه إلى مجلدات مشاريعك وإلى نماذج محلية أو مفاتيح API الخاصة بك؛ ويقول المطوّر إن شيئًا لا يغادر جهازك ما لم تختر نموذجًا سحابيًا.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 2.0.0 في 14 ديسمبر 2026 والإصدار 1.8.0 في 6 ديسمبر 2026؛ وأُنشئ المستودع في 16 يونيو 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'الترخيص: GPL-3.0، ومصدر تطبيق Mac وتطبيق iPhone والإضافات متاح على GitHub.',
          'الوكلاء: Claude Code وCodex وOpenCode وAntigravity كمسارات حية؛ ويرتبط JoeBro بالوكلاء المثبّتين لديك أصلًا.',
          'النماذج المحلية: يُذكر Ollama وLM Studio وlocalinf وllama.cpp وvLLM للوكيل الشخصي.',
          'الأساس: صفحات المطوّر وملفات GitHub، اطّلعنا عليها في 25 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تقم PromptQuorum بتثبيت JoeBro أو تشغيله أو قياس أدائه. العبارات حول السرعة والخصوصية والتشغيل المحلي هي من المطوّر نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت JoeBro',
        content: '**يتطلب تطبيق Mac من JoeBro نظام macOS 26، ويجب بناء تطبيق iPhone في Xcode.**',
        items: [
          'ما لا يظهره التثبيت السريع: بحسب [الأسئلة الشائعة](https://joebro.pages.dev/faq/) يتطلب تطبيق Mac معالج Apple Silicon ونظام macOS 26 أو أحدث، ويُبنى JoeBro Mobile لجهاز iPhone من الشيفرة المصدرية في Xcode (iOS 17 أو أحدث؛ ويكفي معرّف Apple مجاني).',
          'قيود معروفة: تقول [صفحة Windows وLinux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) إن نسخة Windows غير موقّعة حاليًا وإن الموافقات من iPhone لا تعمل بعد مع تطبيق سطح المكتب. كما تصف الصفحات مسار Windows وLinux بطريقتين: تذكر الأسئلة الشائعة JoeBro Desktop (بايثون)، بينما يحيل [README](https://github.com/joexk1/JoeBro) إلى JoeBro Legacy لتطبيق مكتوب بلغة Rust.',
          'احذر: يعمل الوكلاء داخل المجلدات التي تمنحها لهم، وعند تفعيل الوصول من الهاتف يمكن الوصول إلى الخادم المحلي عبر Wi-Fi أو Tailscale برمز اقتران؛ وإلا فهو يستمع على 127.0.0.1 فقط بحسب [صفحة الخصوصية](https://joebro.pages.dev/privacy/).',
          'البدائل: [OpenChamber](/ar/power-local-llm/openchamber-review) أو [Claude Command Center](/ar/power-local-llm/claude-command-center-review) كمساحة عمل لوكلاء البرمجة، و[Hermes Desktop](/ar/power-local-llm/hermes-desktop-review) كتطبيق لوكيل شخصي.',
          'ما تضيفه هذه الصفحة: قيود كل منصة وحقائق الخصوصية والبدائل في مكان واحد.',
        ],
        note: 'اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت JoeBro أو اختباره.',
      },
      overview: {
        id: 'what-is-joebro',
        title: 'ما هو JoeBro؟',
        content: [
          '**JoeBro تطبيق Mac بخادم محلي وتطبيق مرافق لـ iPhone لتشغيل وكلاء البرمجة ووكيل شخصي.** بحسب README يعرض Claude Code وCodex وOpenCode وAntigravity كمسارات حية منظّمة مع ألواح منقسمة ووكلاء فرعيين متداخلين ومتابعات في قائمة الانتظار وأوضاع أذونات وضبط للجهد وحلقات استخدام.',
          'يضم الخادم نفسه ذاكرة مشتركة يقرأها الوكلاء ويكتبون فيها عبر MCP، وقائمة Night Shift لمهام الليل، ووكيلًا شخصيًا واحدًا مشتركًا بين Mac وiPhone. الشيفرة منشورة تحت حساب GitHub باسم joexk1 في [joexk1/JoeBro](https://github.com/joexk1/JoeBro)؛ ولا يذكر الموقع شركة أو شخصًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يمكن تنزيل JoeBro لنظام Mac مجانًا من GitHub Releases أو تثبيته بسطر واحد من موقع المطوّر.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac بمعالج Apple Silicon (macOS 26+)',
            'طريقة الحصول عليه': '[JoeBro-2.0.0.dmg](https://github.com/joexk1/JoeBro/releases/latest)، موقّع ومصدّق بحسب ملاحظات الإصدار',
          },
          {
            'الخيار': 'الطرفية (Mac)',
            'طريقة الحصول عليه': '[install.sh](https://joebro.pages.dev/install.sh) (سطر واحد من README)',
          },
          {
            'الخيار': 'iPhone (iOS 17+)',
            'طريقة الحصول عليه': '[JoeBro Mobile](https://github.com/joexk1/JoeBro-Mobile)، يُبنى في Xcode',
          },
          {
            'الخيار': 'Windows وLinux',
            'طريقة الحصول عليه': 'JoeBro Desktop، راجع [صفحة المطوّر](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/)؛ نسخة Windows غير موقّعة',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني (GPL-3.0)؛ تدفع فقط مقابل نموذج مستضاف تربطه بمفتاحك الخاص',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[joebro.pages.dev](https://joebro.pages.dev)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[joebro.pages.dev/privacy](https://joebro.pages.dev/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/joexk1/JoeBro](https://github.com/joexk1/JoeBro)',
          },
        ],
        note: 'الإصدار الذي راجعناه: 2.0.0، صدر في 14 ديسمبر 2026 بحسب [إصدار GitHub](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)، وهو آخر تحديث للمشروع وقت التحقق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يتطلب تطبيق Mac معالج Apple Silicon ونظام macOS 26؛ وبقية المتطلبات تعتمد على النماذج والوكلاء الذين تربطهم.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'Apple Silicon، macOS 26 أو أحدث',
          },
          {
            'البند': 'iPhone',
            'ما تقوله المصادر': 'iOS 17 أو أحدث، وXcode لبناء التطبيق',
          },
          {
            'البند': 'Windows وLinux',
            'ما تقوله المصادر': 'Windows 10 أو أحدث بنظام 64 بت أو Linux، وPython 3.10 أو أحدث',
          },
          {
            'البند': 'الوكلاء',
            'ما تقوله المصادر': 'نسخك الخاصة من Claude Code أو Codex أو OpenCode؛ وتسجّل الدخول إلى كلٍّ منها على حدة',
          },
          {
            'البند': 'النماذج المحلية',
            'ما تقوله المصادر': 'خادم مثل Ollama أو LM Studio أو llama.cpp أو vLLM، أو localinf',
          },
          {
            'البند': 'ذاكرة النماذج',
            'ما تقوله المصادر': 'غير مذكورة؛ تعتمد على النموذج الذي تشغّله في مكان آخر',
          },
          {
            'البند': 'اقتران الهاتف',
            'ما تقوله المصادر': 'رمز QR عبر Wi-Fi أو Tailscale؛ ويجب أن يكون Mac مستيقظًا وJoeBro مفتوحًا',
          },
        ],
        note: 'المصادر: الأسئلة الشائعة وصفحة Windows وLinux وملفا README وGETTING_STARTED.md في المستودع.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره صفحات المطوّر أو المستودع، ولم يُختبر منه شيء.**',
        ],
        items: [
          '**مسارات الوكلاء.** يعمل Claude Code وCodex وOpenCode وAntigravity كمسارات حية؛ وبحسب سجل التغييرات فإن تداخل الوكلاء الفرعيين متحقَّق منه مع Claude Code ومدعوم بأفضل جهد مع Codex وOpenCode.',
          '**ذاكرة مشتركة.** ذاكرة مشروع يقرأها الوكلاء ويكتبون فيها عبر MCP؛ وبحسب سجل التغييرات يُحدَّد ملخص الجلسة بنحو 400 رمز.',
          '**Night Shift.** تضع مستودعًا وتعليمة في قائمة الانتظار؛ وتعمل كل مهمة في فرع Git ومساحة عمل worktree خاصة بها، وفي الصباح تراجع الفروقات ونتيجة الاختبار وملخصًا. وبحسب الأسئلة الشائعة لا يدفع الشيفرة أبدًا.',
          '**الوكيل الشخصي.** وكيل واحد لـ Mac وiPhone يتبع النموذج الذي تختاره، محليًا أو عبر API؛ وLive Voice وضع كلام إلى كلام.',
          '**Cloak Mode.** مفعّل افتراضيًا؛ وبحسب صفحة الخصوصية يستبدل المفاتيح وكلمات المرور وعناوين البريد وأرقام البطاقات والحسابات برموز بديلة قبل إرسال الطلب إلى نموذج سحابي.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تقول صفحة الخصوصية إن JoeBro لا يجمع أي شيء: لا حساب ولا خادم يديره المطوّر ولا تحليلات أو إعلانات أو تتبّع، ولا يرسل التطبيق بيانات الاستخدام أو الأعطال إلى المطوّر.** تُحفظ المحادثات والملفات والذاكرة والملاحظات والإعدادات ومفاتيح API في مجلد التطبيق على جهاز Mac، ويستمع الخادم المحلي على 127.0.0.1 فقط ما لم تفعّل الوصول من الهاتف.',
          'بحسب الصفحة نفسها، تبقى التعليمات المرسلة إلى النماذج المحلية على جهازك؛ وعند استخدام نموذج سحابي بمفتاحك الخاص يرسل Mac التعليمة مباشرة إلى ذلك المزوّد. يجلب التطبيق قائمة تحديثات من GitHub، والموقع بحسب الصفحة نفسها موقع ثابت على Cloudflare Pages بلا ملفات تعريف ارتباط ولا تحليلات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر، وتاريخ الصفحة 22 نوفمبر 2026. الشيفرة المصدرية علنية بترخيص GPL-3.0، لكن PromptQuorum لم تدقّق الشيفرة ولا حركة الشبكة. ولا تذكر الصفحة شركة أو عنوانًا أو بلدًا؛ وجهة الاتصال هي متتبّع المشكلات على GitHub.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Mac بنظام macOS 26** الذين يشغّلون عدة وكلاء برمجة ويريدون مكانًا واحدًا لمتابعة العمل والموافقة عليه وجدولته.',
          '**من يريدون وكيلًا شخصيًا بنماذج محلية** مثل Ollama أو LM Studio ولا مانع لديهم من تشغيل ذلك الخادم بأنفسهم.',
          '**المطوّرون القادرون على بناء تطبيق iPhone في Xcode** لاستخدام الموافقات والوكيل على الهاتف.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة والجودة.** لم تشغّل PromptQuorum أي مهام، لذا لم يُختبر أداء النماذج المحلية كوكيل شخصي.',
          '**تصريحات الخصوصية.** لم تُقارَن عبارات انعدام القياس عن بُعد والتشغيل المحلي فقط بالشيفرة أو بحركة الشبكة.',
          '**Windows وLinux.** تصف الأسئلة الشائعة وREADME المسار بشكل مختلف، ولم تتحقق PromptQuorum من النسخة الحالية.',
          '**المطوّر.** لا يذكر الموقع شركة أو شخصًا أو عنوانًا أو بلدًا، وقد أُنشئ المستودع في 16 يونيو 2026.',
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
            'التطبيق': '[OpenChamber](/ar/power-local-llm/openchamber-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'مساحة عمل مبنية على OpenCode مع مراجعة الفروقات ووصول عن بُعد',
          },
          {
            'التطبيق': '[Claude Command Center](/ar/power-local-llm/claude-command-center-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني / FSL-1.1-MIT',
            'الفرق الأبرز': 'لوحة محلية تعرض جلسات Claude Code وCodex وتتحكم بها',
          },
          {
            'التطبيق': '[Hermes Desktop](/ar/power-local-llm/hermes-desktop-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'تطبيق سطح مكتب مجتمعي لـ Hermes Agent بنماذج محلية أو سحابية',
          },
        ],
        note: 'تحقق من السعر والترخيص والمنصات في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي منها مقابل JoeBro.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يشغّل JoeBro نماذج الذكاء الاصطناعي بنفسه؟',
            a: 'يذكر README كلًّا من Ollama وLM Studio وlocalinf وllama.cpp وvLLM كمصادر محلية للوكيل الشخصي، أو مفاتيح API الخاصة بك؛ ولا يُذكر نموذج مدمج. وكون Claude Code أو Codex أو OpenCode تستخدم نماذج محلية يعتمد على إعدادك لها.',
          },
          {
            q: 'هل يمكنني استخدام JoeBro على Windows أو Linux؟',
            a: 'تذكر الأسئلة الشائعة JoeBro Desktop لنظام Windows 10 أو أحدث بنظام 64 بت ولنظام Linux، ويُثبَّت بأمر من سطر واحد، وتصف نسخة Windows بأنها غير موقّعة. ويحيل README إلى JoeBro Legacy لتطبيق Rust القديم لنظامي Windows وLinux.',
          },
          {
            q: 'هل يدفع Night Shift شيفرتي إلى المستودع؟',
            a: 'بحسب الأسئلة الشائعة لا يفعل ذلك أبدًا: تعمل كل مهمة في فرع ومساحة worktree خاصين بها وتراجع الفروقات في الصباح.',
          },
          {
            q: 'من يقف وراء JoeBro؟',
            a: 'لا يذكر الموقع ولا صفحة الخصوصية شركة أو شخصًا؛ والشيفرة تحت حساب GitHub باسم joexk1 والأسئلة تُرسل إلى متتبّع المشكلات.',
          },
          {
            q: 'ما أحدث إصدار من JoeBro؟',
            a: 'أحدث إصدار على GitHub هو [v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)، نُشر في 14 ديسمبر 2026. جرى التحقق في 25 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'JoeBro مساحة عمل مجانية لنظام Mac بترخيص GPL-3.0 تجمع Claude Code وCodex وOpenCode وAntigravity في نافذة واحدة، وتضيف ذاكرة مشتركة وقائمة ليلية، وتتيح لوكيل شخصي استخدام نماذج محلية. يُحدَّث كثيرًا وصفحة الخصوصية فيه محددة. في المقابل يتطلب تطبيق Mac نظام macOS 26، ويجب بناء تطبيق iPhone في Xcode، ويوصف مسار Windows وLinux بطريقتين، ولا يُذكر اسم المطوّر، وكل عبارة عن السرعة والجودة والخصوصية صادرة عنه. يناسب المطوّرين الذين لديهم جهاز Mac حديث ويقبلون هذه القيود؛ ومن يبحث عن مسار آخر يمكنه مقارنة [OpenChamber](/ar/power-local-llm/openchamber-review) أو [Claude Command Center](/ar/power-local-llm/claude-command-center-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع JoeBro](https://joebro.pages.dev) و[الأسئلة الشائعة](https://joebro.pages.dev/faq/) — وصف المنتج والمتطلبات والتثبيت، اطّلعنا عليها في 25 ديسمبر 2026.',
          '[صفحة خصوصية JoeBro](https://joebro.pages.dev/privacy/) — معالجة البيانات، بتاريخ 22 نوفمبر 2026.',
          '[صفحة Windows وLinux](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) — تثبيت JoeBro Desktop وتوقيعه وقيوده.',
          '[JoeBro على GitHub](https://github.com/joexk1/JoeBro) — README وCHANGELOG.md وGETTING_STARTED.md وترخيص GPL-3.0 و[إصدار v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[OpenChamber](/ar/power-local-llm/openchamber-review) — مساحة عمل مفتوحة المصدر لوكلاء البرمجة مبنية على OpenCode.',
          '[Claude Command Center](/ar/power-local-llm/claude-command-center-review) — لوحة محلية لجلسات Claude Code وCodex.',
          '[Hermes Desktop](/ar/power-local-llm/hermes-desktop-review) — تطبيق سطح مكتب للوكيل الشخصي Hermes.',
          '[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — أحد وكلاء البرمجة التي يستطيع JoeBro تشغيلها.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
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
    title: 'JoeBro는 macOS 26 필요, iPhone 앱은 Xcode로 빌드',
    seoTitle: 'JoeBro 설치 전: macOS 26과 Xcode',
    intro: '[JoeBro](https://joebro.pages.dev)는 Claude Code, Codex, OpenCode, Antigravity를 나란히 실행하고 Ollama나 LM Studio 같은 로컬 모델도 쓸 수 있는 개인 에이전트를 더한 무료 Mac 앱(GPL-3.0)입니다. 버전 2.0.0은 2026년 12월 14일에 공개되었습니다. 이 글은 개발자의 사이트, 개인정보 페이지, FAQ와 GitHub의 README, 변경 내역, 릴리스 페이지를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 JoeBro를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'JoeBro는 macOS 26이 필요하고 iPhone 앱은 Xcode로 빌드합니다. Mac 앱 기능, 로컬 모델 사용법, 개인정보 페이지와 대안을 정리했습니다.',
    twitterDescription: 'JoeBro는 macOS 26이 필요하고 iPhone 앱은 Xcode로 빌드합니다. Mac 앱 기능, 로컬 모델 사용법, 개인정보 페이지와 대안을 정리했습니다.',
    audience: 'JoeBro에 무엇이 필요한지, 비용은 얼마인지, 로컬 모델과 데이터를 어떻게 다루는지, 출처가 확인하지 못한 주장은 무엇인지 알고 싶은 Mac 사용자와 개발자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'JoeBro 리뷰',
    targetKeywords: [
      'joebro 리뷰',
      'joebro mac 앱',
      'joebro claude code codex opencode',
      'joebro ollama',
      'joebro iphone 앱',
      'joebro night shift',
      '로컬 에이전트 워크스페이스 mac',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**JoeBro(버전 2.0.0)는 코딩 에이전트와 로컬 모델로도 실행할 수 있는 개인 에이전트를 위한 무료 오픈소스 Mac 워크스페이스입니다.** **Mac 앱은 macOS 26이 필요하고, iPhone 앱은 직접 빌드해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'JoeBro를 쓰려면 무엇이 필요한가요?',
        answer: 'macOS 26 이상이 설치된 Apple Silicon Mac이 필요합니다. 로컬 모델은 Ollama나 LM Studio처럼 직접 실행하는 서버에서 가져오거나 본인의 API 키를 추가합니다. 모델이 함께 제공된다는 언급은 출처에 없습니다.',
        bullets: [
          'Mac 앱: GitHub Releases의 DMG 또는 한 줄 설치 명령.',
          'iPhone: FAQ에 따르면 JoeBro Mobile은 Xcode에서 빌드합니다(iOS 17 이상).',
          'Windows와 Linux: 개발자에 따르면 별도의 JoeBro Desktop이며 Windows 빌드는 서명되지 않았습니다.',
          '비용: 무료이며, 개발자에 따르면 계정도 JoeBro 서버도 필요하지 않습니다.',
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
        label: 'JoeBro를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'JoeBro란?',
        anchor: 'what-is-joebro',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '개인정보 보호와 네트워크 사용',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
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
            text: 'JoeBro는 여러 코딩 에이전트를 나란히 실행하고 iPhone에서도 이어지는 개인 에이전트와 대화할 수 있는 무료 Mac 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱 하나를 설치해 프로젝트 폴더와 로컬 모델 또는 본인의 API 키를 지정하면 되며, 개발자에 따르면 클라우드 모델을 고르지 않는 한 데이터가 기기 밖으로 나가지 않습니다.',
          },
        ],
        items: [
          '유지 관리: 버전 2.0.0은 2026년 12월 14일, 1.8.0은 2026년 12월 6일에 공개되었고 저장소는 2026년 6월 16일에 만들어졌으므로 방치 프로젝트 경고는 해당하지 않습니다.',
          '라이선스: GPL-3.0이며 Mac 앱, iPhone 앱, 플러그인의 소스가 GitHub에 있습니다.',
          '에이전트: Claude Code, Codex, OpenCode, Antigravity를 라이브 스레드로 보여 주며, 이미 설치한 에이전트와 연결됩니다.',
          '로컬 모델: 개인 에이전트용으로 Ollama, LM Studio, localinf, llama.cpp, vLLM이 언급됩니다.',
          '근거: 개발자 페이지와 GitHub 파일을 2026년 12월 25일에 확인한 것이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 JoeBro를 설치, 실행, 측정하지 않았습니다. 속도, 개인정보, 로컬 동작에 관한 설명은 개발자의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'JoeBro를 설치하기 전에',
        content: '**JoeBro의 Mac 앱은 macOS 26이 필요하고 iPhone 앱은 Xcode에서 빌드해야 합니다.**',
        items: [
          '간편 설치로는 알 수 없는 점: [FAQ](https://joebro.pages.dev/faq/)에 따르면 Mac 앱은 macOS 26 이상의 Apple Silicon이 필요하고, iPhone용 JoeBro Mobile은 소스 코드를 Xcode에서 직접 빌드합니다(iOS 17 이상, 무료 Apple ID로 가능).',
          '알려진 제한: [Windows·Linux 페이지](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/)는 Windows 빌드가 당분간 서명되지 않았고 iPhone 승인이 아직 데스크톱 앱과는 동작하지 않는다고 설명합니다. 또한 Windows·Linux 경로 설명이 서로 다릅니다. FAQ는 JoeBro Desktop(Python)을 언급하고, [README](https://github.com/joexk1/JoeBro)는 Rust 앱에 대해 JoeBro Legacy를 안내합니다.',
          '주의할 점: 에이전트는 지정한 폴더 안에서 작업합니다. 휴대폰 접속을 켜면 백엔드가 Wi-Fi 또는 Tailscale을 통해 페어링 토큰으로 접속 가능해지고, 그렇지 않으면 [개인정보 페이지](https://joebro.pages.dev/privacy/)에 따라 127.0.0.1에서만 대기합니다.',
          '대안: 코딩 에이전트 워크스페이스는 [OpenChamber](/ko/power-local-llm/openchamber-review)나 [Claude Command Center](/ko/power-local-llm/claude-command-center-review), 개인 에이전트 앱은 [Hermes Desktop](/ko/power-local-llm/hermes-desktop-review).',
          '이 페이지가 더하는 것: 플랫폼별 제한, 개인정보 관련 사실, 대안을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 JoeBro를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-joebro',
        title: 'JoeBro란?',
        content: [
          '**JoeBro는 코딩 에이전트와 개인 에이전트를 실행하기 위한, 로컬 백엔드와 iPhone 동반 앱을 갖춘 Mac 앱입니다.** README에 따르면 Claude Code, Codex, OpenCode, Antigravity를 분할 창, 중첩 하위 에이전트, 대기열 후속 작업, 권한 모드, 작업량 조절, 사용량 링을 갖춘 구조화된 라이브 스레드로 보여 줍니다.',
          '같은 백엔드에는 에이전트가 MCP로 읽고 쓰는 공유 메모리, 야간 작업용 Night Shift 대기열, Mac과 iPhone이 함께 쓰는 개인 에이전트가 들어 있습니다. 코드는 GitHub 계정 joexk1의 [joexk1/JoeBro](https://github.com/joexk1/JoeBro)에 공개되어 있으며, 사이트는 회사나 개인을 밝히지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Mac용 JoeBro는 GitHub Releases에서 무료로 내려받거나 개발자 사이트의 한 줄 명령으로 설치할 수 있습니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': 'Mac, Apple Silicon(macOS 26+)',
            '입수 방법': '[JoeBro-2.0.0.dmg](https://github.com/joexk1/JoeBro/releases/latest), 릴리스 노트상 서명·공증 완료',
          },
          {
            '옵션': '터미널(Mac)',
            '입수 방법': '[install.sh](https://joebro.pages.dev/install.sh) (README의 한 줄 명령)',
          },
          {
            '옵션': 'iPhone(iOS 17+)',
            '입수 방법': '[JoeBro Mobile](https://github.com/joexk1/JoeBro-Mobile), Xcode에서 빌드',
          },
          {
            '옵션': 'Windows와 Linux',
            '입수 방법': 'JoeBro Desktop, [개발자 페이지](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) 참고, Windows 빌드는 서명되지 않음',
          },
          {
            '옵션': '가격',
            '입수 방법': '무료(GPL-3.0), 본인 키로 연결하는 호스팅 모델 사용료만 발생',
          },
          {
            '옵션': '웹사이트',
            '입수 방법': '[joebro.pages.dev](https://joebro.pages.dev)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': '[joebro.pages.dev/privacy](https://joebro.pages.dev/privacy/)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[github.com/joexk1/JoeBro](https://github.com/joexk1/JoeBro)',
          },
        ],
        note: '확인한 버전: 2.0.0, [GitHub 릴리스](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)에 따르면 2026년 12월 14일에 공개되었으며 확인 시점의 프로젝트 최신 업데이트입니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Mac 앱에는 Apple Silicon과 macOS 26이 필요하며, 나머지는 연결하는 모델과 에이전트에 따라 달라집니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처의 설명': 'Apple Silicon, macOS 26 이상',
          },
          {
            '항목': 'iPhone',
            '출처의 설명': 'iOS 17 이상, 앱 빌드용 Xcode',
          },
          {
            '항목': 'Windows, Linux',
            '출처의 설명': '64비트 Windows 10 이상 또는 Linux, Python 3.10 이상',
          },
          {
            '항목': '에이전트',
            '출처의 설명': '직접 설치한 Claude Code, Codex, OpenCode, 각각 따로 로그인',
          },
          {
            '항목': '로컬 모델',
            '출처의 설명': 'Ollama, LM Studio, llama.cpp, vLLM 같은 서버 또는 localinf',
          },
          {
            '항목': '모델용 메모리',
            '출처의 설명': '명시되지 않음, 다른 곳에서 실행하는 모델에 따라 다름',
          },
          {
            '항목': '휴대폰 페어링',
            '출처의 설명': 'Wi-Fi 또는 Tailscale로 QR 코드, Mac이 켜져 있고 JoeBro가 열려 있어야 함',
          },
        ],
        note: '출처: FAQ, Windows·Linux 페이지, 저장소의 README와 GETTING_STARTED.md.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 개발자 페이지나 저장소에서 가져온 것이며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**에이전트 스레드.** Claude Code, Codex, OpenCode, Antigravity가 라이브 스레드로 실행되며, 변경 내역에 따르면 하위 에이전트 중첩 표시는 Claude Code에서 검증되었고 Codex와 OpenCode는 최선을 다해 지원합니다.',
          '**공유 메모리.** 에이전트가 MCP로 읽고 쓰는 프로젝트 메모리이며, 변경 내역에 따르면 세션 요약은 약 400토큰으로 제한됩니다.',
          '**Night Shift.** 저장소와 프롬프트를 대기열에 넣으면 각 작업이 별도의 Git 브랜치와 worktree에서 실행되고, 아침에 diff, 테스트 결과, 요약을 검토합니다. FAQ에 따르면 push는 하지 않습니다.',
          '**개인 에이전트.** Mac과 iPhone이 함께 쓰는 에이전트 하나가 선택한 모델(로컬 또는 API)을 따르며, Live Voice는 음성 대 음성 모드입니다.',
          '**Cloak Mode.** 기본으로 켜져 있으며, 개인정보 페이지에 따르면 클라우드 모델로 요청을 보내기 전에 키, 비밀번호, 이메일 주소, 카드·계좌 번호를 자리 표시자로 바꿉니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 네트워크 사용',
        content: [
          '**개인정보 페이지는 JoeBro가 아무것도 수집하지 않는다고 밝힙니다. 계정, 개발자가 운영하는 서버, 분석·광고·추적이 없고 앱은 사용 현황이나 충돌 정보를 개발자에게 보내지 않습니다.** 채팅, 파일, 메모리, 메모, 설정, API 키는 Mac의 앱 폴더에 저장되며, 휴대폰 접속을 켜지 않는 한 백엔드는 127.0.0.1에서만 대기합니다.',
          '같은 페이지에 따르면 로컬 모델로 보내는 프롬프트는 기기 안에 머무르고, 클라우드 모델을 본인의 키로 쓰면 Mac이 해당 제공업체로 프롬프트를 직접 보냅니다. 앱은 GitHub에서 업데이트 목록을 가져오며, 같은 페이지에 따르면 웹사이트는 쿠키와 분석이 없는 정적 Cloudflare Pages 사이트입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자의 설명이며 페이지에 적힌 날짜는 2026년 11월 22일입니다. 소스는 GPL-3.0으로 공개되어 있지만 PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았습니다. 페이지에는 회사, 주소, 국가가 없으며 연락 창구는 GitHub 이슈 트래커입니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**macOS 26을 쓰는 Mac 사용자**로, 여러 코딩 에이전트를 돌리면서 작업을 한곳에서 지켜보고 승인하고 대기열에 넣고 싶은 분.',
          '**Ollama나 LM Studio 같은 로컬 모델로 개인 에이전트를 쓰고 싶은 분**으로, 그 서버를 직접 운영할 수 있는 분.',
          '**Xcode에서 iPhone 앱을 빌드할 수 있는 개발자**로, 승인 기능과 휴대폰 에이전트를 쓰고 싶은 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**속도와 품질.** PromptQuorum은 작업을 실행하지 않았으므로 로컬 모델이 개인 에이전트로 얼마나 잘 동작하는지는 검증되지 않았습니다.',
          '**개인정보 관련 설명.** 텔레메트리 없음과 로컬 전용 동작이라는 설명은 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**Windows와 Linux.** FAQ와 README가 경로를 다르게 설명하며, 어느 빌드가 최신인지는 확인하지 않았습니다.',
          '**개발자.** 사이트는 회사, 개인, 주소, 국가를 밝히지 않으며 저장소는 2026년 6월 16일에 만들어졌습니다.',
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
            '앱': '[OpenChamber](/ko/power-local-llm/openchamber-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'OpenCode 기반이며 diff 검토와 원격 접속을 갖춘 워크스페이스',
          },
          {
            '앱': '[Claude Command Center](/ko/power-local-llm/claude-command-center-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / FSL-1.1-MIT',
            '주요 차이': 'Claude Code와 Codex 세션을 나열하고 제어하는 로컬 대시보드',
          },
          {
            '앱': '[Hermes Desktop](/ko/power-local-llm/hermes-desktop-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '로컬 또는 클라우드 모델로 쓰는 Hermes Agent용 커뮤니티 데스크톱 앱',
          },
        ],
        note: '선택하기 전에 각 앱의 공식 페이지에서 현재 가격, 라이선스, 플랫폼을 확인하세요. 이 중 어느 것도 JoeBro와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'JoeBro가 AI 모델을 직접 실행하나요?',
            a: 'README는 개인 에이전트용 로컬 소스로 Ollama, LM Studio, localinf, llama.cpp, vLLM을, 또는 본인의 API 키를 언급하며 내장 모델은 언급하지 않습니다. Claude Code, Codex, OpenCode가 로컬 모델을 쓰는지는 설정에 달려 있습니다.',
          },
          {
            q: 'Windows나 Linux에서도 쓸 수 있나요?',
            a: 'FAQ는 64비트 Windows 10 이상과 Linux용 JoeBro Desktop을 한 줄 명령으로 설치한다고 하며 Windows 빌드는 서명되지 않았다고 합니다. README는 예전 Windows·Linux용 Rust 앱에 대해 JoeBro Legacy를 안내합니다.',
          },
          {
            q: 'Night Shift가 코드를 push하나요?',
            a: 'FAQ에 따르면 하지 않습니다. 각 작업은 별도의 브랜치와 worktree에서 실행되고 아침에 diff를 검토합니다.',
          },
          {
            q: 'JoeBro는 누가 만들었나요?',
            a: '사이트와 개인정보 페이지는 회사나 개인을 밝히지 않습니다. 코드는 GitHub 계정 joexk1에 있고 문의는 이슈 트래커로 받습니다.',
          },
          {
            q: 'JoeBro의 최신 버전은 무엇인가요?',
            a: 'GitHub의 최신 릴리스는 [v2.0.0](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0)이며 2026년 12월 14일에 공개되었습니다. 2026년 12월 25일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'JoeBro는 Claude Code, Codex, OpenCode, Antigravity를 한 창에 모으고 공유 메모리와 야간 대기열을 더하며 개인 에이전트가 로컬 모델을 쓰게 해 주는 무료 GPL-3.0 Mac 워크스페이스입니다. 업데이트가 잦고 개인정보 페이지도 구체적입니다. 반면 Mac 앱은 macOS 26이 필요하고, iPhone 앱은 Xcode에서 빌드해야 하며, Windows·Linux 경로는 두 가지로 설명되고, 개발자는 이름을 밝히지 않았으며, 속도·품질·개인정보에 관한 모든 설명은 개발자 본인의 것입니다. 최신 Mac을 쓰며 이런 제한을 받아들일 수 있는 개발자에게 맞고, 다른 경로를 찾는다면 [OpenChamber](/ko/power-local-llm/openchamber-review)나 [Claude Command Center](/ko/power-local-llm/claude-command-center-review)를 비교해 볼 수 있습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[JoeBro 웹사이트](https://joebro.pages.dev)와 [FAQ](https://joebro.pages.dev/faq/) — 제품 설명, 요구 사항, 설치 방법. 2026년 12월 25일 확인.',
          '[JoeBro 개인정보 페이지](https://joebro.pages.dev/privacy/) — 데이터 처리, 페이지 기재일 2026년 11월 22일.',
          '[Windows·Linux 페이지](https://joebro.pages.dev/claude-code-codex-opencode-app-windows-linux/) — JoeBro Desktop의 설치, 서명, 제한.',
          '[GitHub의 JoeBro](https://github.com/joexk1/JoeBro) — README, CHANGELOG.md, GETTING_STARTED.md, GPL-3.0 라이선스, [v2.0.0 릴리스](https://github.com/joexk1/JoeBro/releases/tag/v2.0.0).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenChamber](/ko/power-local-llm/openchamber-review) — OpenCode 기반의 오픈소스 코딩 에이전트 워크스페이스.',
          '[Claude Command Center](/ko/power-local-llm/claude-command-center-review) — Claude Code와 Codex 세션용 로컬 대시보드.',
          '[Hermes Desktop](/ko/power-local-llm/hermes-desktop-review) — 개인 에이전트 Hermes용 데스크톱 앱.',
          '[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — JoeBro가 실행할 수 있는 코딩 에이전트 중 하나.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
