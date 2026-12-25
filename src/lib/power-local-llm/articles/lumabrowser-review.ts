// LumaBrowser Review: What Its Agents Can See in Your Tabs
// Slug: lumabrowser-review
// Companion to: browseros-review, nanobrowser-review, jan-review, lm-studio-review
// Sources (all read 2026-12-25, no hands-on testing): lumabyte.com (home, /getting-started, /privacy, /terms), the amurgola/LumaBrowser README and its 2.3.12 release
// (published 2026-12-25, asset list). robots.txt of lumabyte.com allows ClaudeBot and other agents.
// HQ US: privacy policy "We're a US limited liability company"; terms name an Ohio limited liability company. No prices: the app is free, so no currency figures in any block.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://lumabyte.com',
    nugget: {
      angle: 'connected agents see your signed-in browser',
      fact: 'The README warns that browser automation hands an agent your browser: anything an MCP, WebDriver or CDP client can see, the model behind it can see.',
      sourceUrl: 'https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'LumaBrowser Review: What Its Agents Can See in Your Tabs',
    seoTitle: 'LumaBrowser: What Agents See in Your Signed-In Tabs',
    intro: 'LumaBrowser is a free, AGPL-licensed desktop browser for Windows, macOS and Linux that runs language, image, video and voice models on your own computer and can let agents work in the tabs you are signed in to. It is owned by Lumabyte, LLC, an Ohio company. This review reflects the official site, its privacy page, the GitHub README and the 2.3.12 release, read on 25 December 2026; PromptQuorum has not installed or tested LumaBrowser.',
    metaDescription: 'LumaBrowser runs local models in a free AGPL browser, but connected agents see your signed-in tabs and a usage ping is on by default. What the sources say.',
    twitterDescription: 'LumaBrowser runs local models in a free browser, but connected agents can see what you see, and a usage ping is on by default. What the sources say and leave open.',
    audience: 'People who want to know what LumaBrowser runs on their own computer, what an agent connected to it can see, what leaves the machine and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LumaBrowser review',
    targetKeywords: [
      'lumabrowser review',
      'lumabrowser local ai',
      'local ai browser',
      'browser agent mcp',
      'lumabrowser privacy',
      'lumabrowser agpl',
      'llama.cpp browser',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC with NVIDIA, AMD or Intel GPU',
      'Linux PC',
    ],
    leadAnswerBlock: '**LumaBrowser (version 2.3.12, released 25 December 2026) is a free AGPL browser that runs local language, image and voice models, and the README warns that anything a connected agent can see in your browser, the model behind it can see.** **Per the README, chats and files stay on your computer unless you choose a cloud model, while a usage ping and an update check go to the maker by default.**',
    quickAnswerTop: {
      en: {
        question: 'Does LumaBrowser keep everything on my computer?',
        answer: 'Per the maker, your browsing, chats, models, generated media and files stay on your machine, and nothing you type into a chat is sent anywhere unless you choose a cloud model. A usage ping every five minutes and an update check go to lumabyte.com by default and can be turned off in Settings.',
        bullets: [
          'Runs on Windows (x64 and Arm64), macOS with Apple Silicon and Linux.',
          'Free and open source under the AGPL-3.0-or-later; a commercial license is offered separately.',
          'Agent connections over MCP, WebDriver and CDP give a model access to your browser.',
          'Model speed depends on your graphics card; the app shows a fit estimate before download, per the maker.',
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
        label: 'Before You Install LumaBrowser',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is LumaBrowser?',
        anchor: 'what-is-lumabrowser',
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
            text: 'LumaBrowser is a free desktop browser that bundles local model runtimes, chat, image and voice tools and a way to connect outside agents.',
          },
          {
            type: 'plain-terms',
            text: 'You download a model sized for your hardware, chat with it or let an agent browse for you, and you can point tools such as Claude Code or Playwright at it; the maker says nothing leaves the machine unless you choose a cloud model.',
          },
        ],
        items: [
          'Maintenance: the repository dates from 9 October 2026 and release 2.3.12 was published on 25 December 2026, so no stale-project warning applies.',
          'License: AGPL-3.0-or-later per the README; Lumabyte, LLC offers a commercial license for private modifications.',
          'Installers: the getting-started page describes a Windows SmartScreen prompt and a macOS developer-not-verified prompt; Mac builds are for Apple Silicon only.',
          'Maker: Lumabyte, LLC, an Ohio company per the README and the terms page.',
          'Basis: the official site, privacy page, README and release page, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or tested LumaBrowser. Privacy, speed and accuracy statements below are the maker\'s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install LumaBrowser',
        content: '**LumaBrowser can hand an agent your signed-in browser, so decide which agents you connect before you turn any of the connections on.**',
        items: [
          'What a quick look does not show: the [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) warns that anything an MCP, WebDriver or CDP client can see, the model behind it can see, and that its REST API on port 3000 needs no key by default in Docker.',
          'Known limits: per the maker, a usage ping with version, platform and machine id goes to lumabyte.com every five minutes by default, Mac builds need Apple Silicon, and image generation on a Mac runs on the CPU.',
          'Be careful: the README lists voice cloning among its voice features and gives no consent guidance, so clone only a voice you have the right to use.',
          'Alternatives: [BrowserOS](/power-local-llm/browseros-review), [Nanobrowser](/power-local-llm/nanobrowser-review) or [Jan](/power-local-llm/jan-review).',
          'What this page adds: the list of what leaves the machine, the agent-access warning and the platform limits in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested LumaBrowser.',
      },
      overview: {
        id: 'what-is-lumabrowser',
        title: 'What Is LumaBrowser?',
        content: [
          '**LumaBrowser is a Chromium-based desktop browser that bundles runtimes for local language, image, video and voice models, a chat with web browsing and agents that work in your tabs.** Per the [official site](https://lumabyte.com), it aims to replace a separate model server, chat interface, image tool and voice stack with one app.',
          'It also exposes a local OpenAI- and Anthropic-compatible API, a command-line tool and connections for outside agents over MCP, ACP, WebDriver and CDP. The code lives at [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**LumaBrowser is downloaded from the GitHub release page or started with a single terminal command; the Windows, Mac and Linux files are listed below.**',
        ],
        columns: [
          'System',
          'Download',
        ],
        rows: [
          {
            System: 'Windows (x64)',
            Download: '[LumaBrowser.Setup.2.3.12.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12.exe)',
          },
          {
            System: 'Windows (Arm64)',
            Download: '[LumaBrowser.Setup.2.3.12-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12-arm64.exe)',
          },
          {
            System: 'Windows (portable)',
            Download: '[LumaBrowser-2.3.12-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-portable.exe)',
          },
          {
            System: 'Mac, Apple Silicon',
            Download: '[LumaBrowser-2.3.12-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.dmg)',
          },
          {
            System: 'Linux (x64)',
            Download: '[LumaBrowser-2.3.12.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12.AppImage)',
          },
          {
            System: 'Linux (arm64)',
            Download: '[LumaBrowser-2.3.12-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.AppImage)',
          },
          {
            System: 'Terminal (Node 18 or newer)',
            Download: 'npx lumabrowser start (command from the README)',
          },
          {
            System: 'Website',
            Download: '[lumabyte.com](https://lumabyte.com)',
          },
          {
            System: 'Privacy policy',
            Download: '[lumabyte.com/privacy](https://lumabyte.com/privacy)',
          },
          {
            System: 'Source code',
            Download: '[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)',
          },
          {
            System: 'Price and license',
            Download: 'Free; AGPL-3.0-or-later, commercial license on request',
          },
        ],
        note: 'Version reviewed: 2.3.12, published on 25 December 2026 per the GitHub release page. The getting-started page, read on the same day, still showed version 2.2.6 in its file names. It says Windows may show a "Windows protected your PC" SmartScreen box (More info, then Run anyway) and macOS may say the developer cannot be verified (right-click, Open).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'What You Need',
        content: [
          '**LumaBrowser needs Windows, an Apple Silicon Mac or Linux, and the maker sorts hardware into three tiers by video memory.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Windows x64 or Arm64, macOS on Apple Silicon (M1 or later), Linux x64 or arm64 AppImage',
          },
          {
            Item: 'Laptop tier',
            'What the sources say': 'Under 8 GB video memory or no GPU: small language models, speech and voices',
          },
          {
            Item: 'Gaming tier',
            'What the sources say': '8 to 24 GB: mid-size language models and image generation',
          },
          {
            Item: 'High-end tier',
            'What the sources say': '24 GB or more, or a Mac with 32 GB+: large models and video; music needs about 34 GB',
          },
          {
            Item: 'GPU support',
            'What the sources say': 'NVIDIA, AMD, Intel, Qualcomm Adreno and Apple Silicon; CPU builds of every runtime',
          },
          {
            Item: 'Disk',
            'What the sources say': 'Installer about 160 MB per the getting-started page; each model is extra',
          },
        ],
        note: 'Tiers follow your largest single card, per the README. Mac image generation runs on the CPU, so pictures take longer than on a gaming graphics card.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the official site or the README; none has been tested.**',
        ],
        items: [
          '**Local models.** llama.cpp and MLX runtimes; a fit badge and predicted speed appear on each model before download, and models already in LM Studio, Ollama or the Hugging Face cache can be linked.',
          '**Images, video, music and voice.** Image, video and music generation, speech to text, text to speech and voice cloning; the README lists no consent guidance for cloning.',
          '**Agents and coding.** Named agents, a coding agent that also runs in a terminal and editor, and connections for Claude Code, Codex, Cline and OpenCode from Settings.',
          '**Computer use.** The agent can operate other apps on your desktop and, per the README, always asks before a password field or a checkout.',
          '**Local API.** An OpenAI- and Anthropic-compatible API on 127.0.0.1:8317, and WebDriver and CDP ports, all off by default.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The README says your browsing, chats, models, generated media and files stay on your machine, and nothing you type into a chat is sent anywhere unless you choose a cloud model.** It lists what does go out: a usage ping (version, platform and machine id, every five minutes) and an update check to lumabyte.com, both on by default.',
          'Other connections happen on use: extension downloads to Google, CivitAI searches and downloads, ad-block lists, runtimes and models from their hosts. The ping and the update check can be turned off in Settings, and the README says no feature depends on the ping.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements. PromptQuorum has not inspected the code or the network traffic, and what a cloud model provider keeps is governed by that provider\'s own terms.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Users who want models, chat and a browser in one app** and have a graphics card or Apple Silicon Mac that fits the tiers.',
          '**Developers who want a local browser for their coding agents** and will keep the connection ports on localhost.',
          '**Anyone who reads the agent-access and data-sent lists first,** because connected agents see the same tabs you do.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Local-only behavior.** PromptQuorum did not inspect network traffic; the privacy statements are the maker\'s own.',
          '**Agent safety.** How well the app protects signed-in sessions from a connected agent; the README says to connect only agents you trust.',
          '**Download page version.** The getting-started page named an older version than the GitHub release.',
          '**Maturity.** The repository dates from October 2026 and the license is dual with a contributor agreement; no independent audit was found.',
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
            App: '[BrowserOS](/power-local-llm/browseros-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Chromium AI browser whose Chat Mode can use local Ollama or LM Studio models',
          },
          {
            App: '[Nanobrowser](/power-local-llm/nanobrowser-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Chrome and Edge extension agent in a side panel; no bundled model',
          },
          {
            App: '[Jan](/power-local-llm/jan-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0 variant',
            'Key difference': 'Offline chat app with its own engine; not a web browser',
          },
          {
            App: '[LM Studio](/power-local-llm/lm-studio-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / proprietary',
            'Key difference': 'Model browser and local server with a polished GUI; closed source',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can an agent see the sites I am signed in to?',
            a: 'Per the README, yes if you connect one: anything an MCP, WebDriver or CDP client can see, the model behind it can see. The README advises connecting only agents you trust and keeping the ports on localhost, and says saved passwords are never shown to a model.',
          },
          {
            q: 'What does LumaBrowser send to the maker?',
            a: 'The README lists a usage ping (version, platform and machine id, every five minutes) and an update check, both on by default and switchable in Settings. PromptQuorum has not inspected the traffic.',
          },
          {
            q: 'Does it run on an Intel Mac?',
            a: 'The README and the getting-started page list Mac downloads only for Apple Silicon (M1 or later).',
          },
          {
            q: 'Can a company use it?',
            a: 'The README says running unmodified official builds, including inside a company, needs nothing more; publishing modified versions, or running them for others over a network, falls under the AGPL, and a commercial license is available. Check the license text for your case.',
          },
          {
            q: 'What is the latest version of LumaBrowser?',
            a: 'The latest release on GitHub is [2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12), published on 25 December 2026. Checked on 25 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LumaBrowser is a free, open-source browser that puts local language, image and voice models, chat and agent connections in one app, with a published list of what leaves the machine. Against that, a usage ping is on by default, connected agents see your signed-in tabs, Mac builds need Apple Silicon and the project is a few months old with a download page that lags the release. It suits people who will read the agent-access warning and the data list first; readers who want a narrower tool can compare [Jan](/power-local-llm/jan-review) or [Nanobrowser](/power-local-llm/nanobrowser-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LumaBrowser website](https://lumabyte.com) — features, platforms, downloads and getting-started steps, checked 25 December 2026.',
          '[Privacy policy](https://lumabyte.com/privacy) — data practices and the company statement.',
          '[LumaBrowser on GitHub](https://github.com/amurgola/LumaBrowser) — README, hardware tiers, data-sent list and license.',
          '[2.3.12 release](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12) — release date and installer files.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[BrowserOS Review](/power-local-llm/browseros-review) — a Chromium AI browser with local chat models.',
          '[Nanobrowser Review](/power-local-llm/nanobrowser-review) — a browser agent in a side panel.',
          '[Jan Review](/power-local-llm/jan-review) — an offline chat app with its own engine.',
          '[LM Studio Review](/power-local-llm/lm-studio-review) — a model browser and local server.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LumaBrowser Review: What Its Agents Can See in Your Tabs',
      description: 'LumaBrowser review: a free, AGPL-3.0 desktop browser that runs local language, image and voice models and lets connected agents work in your signed-in tabs. What stays local, what is sent out and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/lumabrowser-review',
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
        audienceType: 'People evaluating a local AI browser that can run models and let agents use their tabs',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'LumaBrowser',
        },
        {
          '@type': 'Thing',
          name: 'Local AI browser',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/lumabrowser-review',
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
          name: 'LumaBrowser Review',
          item: 'https://www.promptquorum.com/power-local-llm/lumabrowser-review',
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
    title: 'LumaBrowser-Rezension: Was seine Agenten in Ihren Tabs sehen',
    seoTitle: 'LumaBrowser: Was Agenten in Ihren Tabs sehen können',
    intro: 'LumaBrowser ist ein kostenloser, unter der AGPL stehender Desktop-Browser für Windows, macOS und Linux, der Sprach-, Bild-, Video- und Stimmmodelle auf Ihrem eigenen Rechner ausführt und Agenten in den Tabs arbeiten lassen kann, in denen Sie angemeldet sind. Er gehört Lumabyte, LLC, einem Unternehmen aus Ohio. Diese Rezension gibt die offizielle Website, die Datenschutzseite, die GitHub-README und das Release 2.3.12 wieder, gelesen am 25. Dezember 2026; PromptQuorum hat LumaBrowser weder installiert noch getestet.',
    metaDescription: 'LumaBrowser führt lokale Modelle in einem kostenlosen AGPL-Browser aus, doch verbundene Agenten sehen Ihre angemeldeten Tabs; Nutzungs-Ping ist Standard.',
    twitterDescription: 'LumaBrowser führt lokale Modelle in einem kostenlosen Browser aus, doch verbundene Agenten sehen, was Sie sehen, und ein Nutzungs-Ping ist Standard. Was die Quellen sagen.',
    audience: 'Menschen, die wissen möchten, was LumaBrowser auf dem eigenen Rechner ausführt, was ein verbundener Agent sehen kann, was den Rechner verlässt und welche Aussagen die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LumaBrowser Rezension',
    targetKeywords: [
      'lumabrowser rezension',
      'lumabrowser lokale ki',
      'lokaler ki browser',
      'browser agent mcp',
      'lumabrowser datenschutz',
      'lumabrowser agpl',
      'llama.cpp browser',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC with NVIDIA, AMD or Intel GPU',
      'Linux PC',
    ],
    leadAnswerBlock: '**LumaBrowser (Version 2.3.12, veröffentlicht am 25. Dezember 2026) ist ein kostenloser AGPL-Browser mit lokalen Sprach-, Bild- und Stimmmodellen, und die README warnt, dass das Modell hinter einem verbundenen Agenten alles sehen kann, was der Agent in Ihrem Browser sehen kann.** **Laut README bleiben Chats und Dateien auf Ihrem Rechner, solange Sie kein Cloud-Modell wählen; ein Nutzungs-Ping und eine Update-Prüfung gehen standardmäßig an den Hersteller.**',
    quickAnswerTop: {
      de: {
        question: 'Bleibt bei LumaBrowser alles auf meinem Rechner?',
        answer: 'Laut Hersteller bleiben Browsing, Chats, Modelle, erzeugte Medien und Dateien auf Ihrem Rechner, und nichts, was Sie in einen Chat eingeben, wird gesendet, solange Sie kein Cloud-Modell wählen. Ein Nutzungs-Ping alle fünf Minuten und eine Update-Prüfung gehen standardmäßig an lumabyte.com und lassen sich in den Einstellungen abschalten.',
        bullets: [
          'Läuft unter Windows (x64 und Arm64), macOS mit Apple Silicon und Linux.',
          'Kostenlos und quelloffen unter der AGPL-3.0-or-later; eine kommerzielle Lizenz wird separat angeboten.',
          'Agenten-Verbindungen über MCP, WebDriver und CDP geben einem Modell Zugriff auf Ihren Browser.',
          'Die Modellgeschwindigkeit hängt von Ihrer Grafikkarte ab; laut Hersteller zeigt die App vor dem Download eine Eignungsschätzung.',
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
        label: 'Bevor Sie LumaBrowser installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist LumaBrowser?',
        anchor: 'what-is-lumabrowser',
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
            text: 'LumaBrowser ist ein kostenloser Desktop-Browser, der lokale Modell-Laufzeiten, Chat, Bild- und Stimmwerkzeuge und eine Anbindung externer Agenten bündelt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden ein zu Ihrer Hardware passendes Modell, chatten damit oder lassen einen Agenten für sich surfen und können Werkzeuge wie Claude Code oder Playwright anbinden; laut Hersteller verlässt nichts den Rechner, solange Sie kein Cloud-Modell wählen.',
          },
        ],
        items: [
          'Pflege: Das Repository stammt vom 9. Oktober 2026 und Release 2.3.12 erschien am 25. Dezember 2026; es gilt keine Warnung vor einem veralteten Projekt.',
          'Lizenz: laut README AGPL-3.0-or-later; Lumabyte, LLC bietet für private Änderungen eine kommerzielle Lizenz an.',
          'Installer: Die Einstieg-Seite beschreibt eine SmartScreen-Meldung unter Windows und eine Meldung zum nicht verifizierten Entwickler unter macOS; Mac-Builds gibt es nur für Apple Silicon.',
          'Hersteller: Lumabyte, LLC, ein Unternehmen aus Ohio laut README und Nutzungsbedingungen.',
          'Grundlage: Website, Datenschutzseite, README und Release-Seite, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat LumaBrowser weder installiert noch ausgeführt oder getestet. Angaben zu Datenschutz, Tempo und Genauigkeit stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie LumaBrowser installieren',
        content: '**LumaBrowser kann einem Agenten Ihren angemeldeten Browser überlassen; entscheiden Sie daher, welche Agenten Sie anbinden, bevor Sie eine Verbindung einschalten.**',
        items: [
          'Was ein kurzer Blick nicht zeigt: Die [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) warnt, dass das Modell hinter einem MCP-, WebDriver- oder CDP-Client alles sehen kann, was dieser sieht, und dass die REST-API auf Port 3000 in Docker standardmäßig keinen Schlüssel verlangt.',
          'Bekannte Grenzen: Laut Hersteller geht standardmäßig alle fünf Minuten ein Nutzungs-Ping mit Version, Plattform und Geräte-ID an lumabyte.com, Mac-Builds brauchen Apple Silicon, und die Bilderzeugung läuft auf dem Mac auf der CPU.',
          'Vorsicht: Die README nennt Stimmklonen unter den Sprachfunktionen und gibt keine Hinweise zur Einwilligung; klonen Sie daher nur eine Stimme, deren Nutzung Ihnen erlaubt ist.',
          'Alternativen: [BrowserOS](/de/power-local-llm/browseros-review), [Nanobrowser](/de/power-local-llm/nanobrowser-review) oder [Jan](/de/power-local-llm/jan-review).',
          'Was diese Seite ergänzt: die Liste dessen, was den Rechner verlässt, die Warnung zum Agentenzugriff und die Plattformgrenzen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat LumaBrowser nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-lumabrowser',
        title: 'Was ist LumaBrowser?',
        content: [
          '**LumaBrowser ist ein Desktop-Browser auf Chromium-Basis, der Laufzeiten für lokale Sprach-, Bild-, Video- und Stimmmodelle, einen Chat mit Websuche und Agenten bündelt, die in Ihren Tabs arbeiten.** Laut [offizieller Website](https://lumabyte.com) soll er einen separaten Modellserver, eine Chat-Oberfläche, ein Bildwerkzeug und einen Sprachstack durch eine App ersetzen.',
          'Er stellt außerdem eine lokale, zu OpenAI und Anthropic kompatible API, ein Kommandozeilenwerkzeug und Verbindungen für externe Agenten über MCP, ACP, WebDriver und CDP bereit. Der Code liegt unter [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        itemHeadings: true,
        content: [
          '**LumaBrowser wird von der GitHub-Release-Seite geladen oder mit einem einzigen Terminal-Befehl gestartet; die Dateien für Windows, Mac und Linux stehen unten.**',
        ],
        columns: [
          'System',
          'Download',
        ],
        rows: [
          {
            System: 'Windows (x64)',
            Download: '[LumaBrowser.Setup.2.3.12.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12.exe)',
          },
          {
            System: 'Windows (Arm64)',
            Download: '[LumaBrowser.Setup.2.3.12-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12-arm64.exe)',
          },
          {
            System: 'Windows (portabel)',
            Download: '[LumaBrowser-2.3.12-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-portable.exe)',
          },
          {
            System: 'Mac, Apple Silicon',
            Download: '[LumaBrowser-2.3.12-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.dmg)',
          },
          {
            System: 'Linux (x64)',
            Download: '[LumaBrowser-2.3.12.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12.AppImage)',
          },
          {
            System: 'Linux (arm64)',
            Download: '[LumaBrowser-2.3.12-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.AppImage)',
          },
          {
            System: 'Terminal (Node 18 oder neuer)',
            Download: 'npx lumabrowser start (Befehl aus der README)',
          },
          {
            System: 'Website',
            Download: '[lumabyte.com](https://lumabyte.com)',
          },
          {
            System: 'Datenschutzerklärung',
            Download: '[lumabyte.com/privacy](https://lumabyte.com/privacy)',
          },
          {
            System: 'Quellcode',
            Download: '[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)',
          },
          {
            System: 'Preis und Lizenz',
            Download: 'Kostenlos; AGPL-3.0-or-later, kommerzielle Lizenz auf Anfrage',
          },
        ],
        note: 'Geprüfte Version: 2.3.12, laut GitHub-Release-Seite am 25. Dezember 2026 veröffentlicht. Die Einstieg-Seite, am selben Tag gelesen, nannte in ihren Dateinamen noch Version 2.2.6. Sie sagt, dass Windows ein SmartScreen-Fenster „Der Computer wurde durch Windows geschützt“ zeigen kann (Weitere Informationen, dann Trotzdem ausführen) und macOS meldet, der Entwickler könne nicht überprüft werden (Rechtsklick, Öffnen).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Das brauchen Sie',
        content: [
          '**LumaBrowser braucht Windows, einen Mac mit Apple Silicon oder Linux, und der Hersteller teilt die Hardware nach Grafikspeicher in drei Stufen ein.**',
        ],
        columns: [
          'Posten',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Posten: 'Betriebssystem',
            'Was die Quellen sagen': 'Windows x64 oder Arm64, macOS mit Apple Silicon (M1 oder neuer), Linux x64 oder arm64 als AppImage',
          },
          {
            Posten: 'Laptop-Stufe',
            'Was die Quellen sagen': 'Unter 8 GB Grafikspeicher oder keine GPU: kleine Sprachmodelle, Sprache und Stimmen',
          },
          {
            Posten: 'Gaming-Stufe',
            'Was die Quellen sagen': '8 bis 24 GB: mittelgroße Sprachmodelle und Bilderzeugung',
          },
          {
            Posten: 'High-End-Stufe',
            'Was die Quellen sagen': '24 GB oder mehr, oder ein Mac mit 32 GB+: große Modelle und Video; Musik braucht etwa 34 GB',
          },
          {
            Posten: 'GPU-Unterstützung',
            'Was die Quellen sagen': 'NVIDIA, AMD, Intel, Qualcomm Adreno und Apple Silicon; CPU-Builds jeder Laufzeit',
          },
          {
            Posten: 'Speicherplatz',
            'Was die Quellen sagen': 'Installer etwa 160 MB laut Einstieg-Seite; jedes Modell kommt hinzu',
          },
        ],
        note: 'Die Stufen richten sich laut README nach Ihrer größten einzelnen Karte. Die Bilderzeugung läuft auf dem Mac auf der CPU, Bilder dauern daher länger als auf einer Gaming-Grafikkarte.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von der offiziellen Website oder aus der README; keiner wurde getestet.**',
        ],
        items: [
          '**Lokale Modelle.** Laufzeiten für llama.cpp und MLX; vor dem Download erscheinen bei jedem Modell ein Eignungs-Badge und die erwartete Geschwindigkeit, und Modelle aus LM Studio, Ollama oder dem Hugging-Face-Cache lassen sich verknüpfen.',
          '**Bilder, Video, Musik und Stimme.** Bild-, Video- und Musikerzeugung, Spracherkennung, Sprachausgabe und Stimmklonen; die README nennt keine Hinweise zur Einwilligung beim Klonen.',
          '**Agenten und Programmieren.** Benannte Agenten, ein Coding-Agent, der auch im Terminal und im Editor läuft, und in den Einstellungen Verbindungen für Claude Code, Codex, Cline und OpenCode.',
          '**Computersteuerung.** Der Agent kann andere Apps auf Ihrem Desktop bedienen und fragt laut README vor einem Passwortfeld oder einem Bezahlvorgang immer nach.',
          '**Lokale API.** Eine zu OpenAI und Anthropic kompatible API auf 127.0.0.1:8317 sowie WebDriver- und CDP-Ports, alle standardmäßig aus.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Die README sagt, Browsing, Chats, Modelle, erzeugte Medien und Dateien blieben auf Ihrem Rechner, und nichts, was Sie in einen Chat eingeben, werde gesendet, solange Sie kein Cloud-Modell wählen.** Sie listet auf, was hinausgeht: ein Nutzungs-Ping (Version, Plattform und Geräte-ID, alle fünf Minuten) und eine Update-Prüfung an lumabyte.com, beide standardmäßig aktiv.',
          'Weitere Verbindungen entstehen bei Nutzung: Erweiterungs-Downloads bei Google, CivitAI-Suchen und -Downloads, Werbeblocker-Listen, Laufzeiten und Modelle von ihren Hosts. Ping und Update-Prüfung lassen sich in den Einstellungen abschalten, und laut README hängt keine Funktion vom Ping ab.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers. PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft, und was ein Cloud-Modellanbieter speichert, richtet sich nach dessen eigenen Bedingungen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Nutzer, die Modelle, Chat und Browser in einer App wollen** und eine Grafikkarte oder einen Apple-Silicon-Mac haben, die zu den Stufen passen.',
          '**Entwickler, die einen lokalen Browser für ihre Coding-Agenten suchen** und die Verbindungsports auf localhost halten.',
          '**Alle, die zuerst die Listen zu Agentenzugriff und gesendeten Daten lesen,** denn verbundene Agenten sehen dieselben Tabs wie Sie.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Rein lokales Verhalten.** PromptQuorum hat den Netzwerkverkehr nicht geprüft; die Datenschutzangaben stammen vom Hersteller.',
          '**Agentensicherheit.** Wie gut die App angemeldete Sitzungen vor einem verbundenen Agenten schützt; die README rät, nur vertrauenswürdige Agenten anzubinden.',
          '**Version auf der Download-Seite.** Die Einstieg-Seite nannte eine ältere Version als das GitHub-Release.',
          '**Reife.** Das Repository stammt vom Oktober 2026, die Lizenz ist zweigleisig mit einer Beitragsvereinbarung; ein unabhängiges Audit wurde nicht gefunden.',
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
            App: '[BrowserOS](/de/power-local-llm/browseros-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            Hauptunterschied: 'Chromium-KI-Browser, dessen Chat-Modus lokale Ollama- oder LM-Studio-Modelle nutzen kann',
          },
          {
            App: '[Nanobrowser](/de/power-local-llm/nanobrowser-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            Hauptunterschied: 'Agent als Chrome- und Edge-Erweiterung in der Seitenleiste; kein mitgeliefertes Modell',
          },
          {
            App: '[Jan](/de/power-local-llm/jan-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0-Variante',
            Hauptunterschied: 'Offline-Chat-App mit eigener Engine; kein Webbrowser',
          },
          {
            App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / proprietär',
            Hauptunterschied: 'Modellbrowser und lokaler Server mit ausgereifter Oberfläche; Closed Source',
          },
        ],
        note: 'Wettbewerberdaten ändern sich häufig; prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ein Agent die Seiten sehen, bei denen ich angemeldet bin?',
            a: 'Laut README ja, wenn Sie einen anbinden: Das Modell hinter einem MCP-, WebDriver- oder CDP-Client sieht alles, was dieser sieht. Die README rät, nur vertrauenswürdige Agenten anzubinden und die Ports auf localhost zu halten, und sagt, gespeicherte Passwörter würden einem Modell nie gezeigt.',
          },
          {
            q: 'Was sendet LumaBrowser an den Hersteller?',
            a: 'Die README nennt einen Nutzungs-Ping (Version, Plattform und Geräte-ID, alle fünf Minuten) und eine Update-Prüfung, beide standardmäßig aktiv und in den Einstellungen abschaltbar. PromptQuorum hat den Verkehr nicht geprüft.',
          },
          {
            q: 'Läuft es auf einem Intel-Mac?',
            a: 'README und Einstieg-Seite nennen Mac-Downloads nur für Apple Silicon (M1 oder neuer).',
          },
          {
            q: 'Kann ein Unternehmen es nutzen?',
            a: 'Laut README braucht der Betrieb unveränderter offizieller Builds, auch in einem Unternehmen, nichts weiter; veränderte Versionen zu veröffentlichen oder für andere über ein Netzwerk zu betreiben, fällt unter die AGPL, und eine kommerzielle Lizenz ist erhältlich. Prüfen Sie den Lizenztext für Ihren Fall.',
          },
          {
            q: 'Was ist die neueste Version von LumaBrowser?',
            a: 'Das neueste Release auf GitHub ist [2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12), veröffentlicht am 25. Dezember 2026. Geprüft am 25. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'LumaBrowser ist ein kostenloser, quelloffener Browser, der lokale Sprach-, Bild- und Stimmmodelle, Chat und Agentenanbindung in einer App vereint und offenlegt, was den Rechner verlässt. Dagegen ist ein Nutzungs-Ping standardmäßig aktiv, verbundene Agenten sehen Ihre angemeldeten Tabs, Mac-Builds brauchen Apple Silicon, und das Projekt ist erst wenige Monate alt, mit einer Download-Seite, die dem Release hinterherhinkt. Er eignet sich für Menschen, die zuerst die Warnung zum Agentenzugriff und die Datenliste lesen; wer ein schlankeres Werkzeug möchte, kann [Jan](/de/power-local-llm/jan-review) oder [Nanobrowser](/de/power-local-llm/nanobrowser-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LumaBrowser-Website](https://lumabyte.com) — Funktionen, Plattformen, Downloads und Einstiegsschritte, geprüft am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://lumabyte.com/privacy) — Datenpraxis und Angaben zum Unternehmen.',
          '[LumaBrowser auf GitHub](https://github.com/amurgola/LumaBrowser) — README, Hardware-Stufen, Liste gesendeter Daten und Lizenz.',
          '[Release 2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12) — Veröffentlichungsdatum und Installer-Dateien.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[BrowserOS-Rezension](/de/power-local-llm/browseros-review) — ein Chromium-KI-Browser mit lokalen Chat-Modellen.',
          '[Nanobrowser-Rezension](/de/power-local-llm/nanobrowser-review) — ein Browser-Agent in der Seitenleiste.',
          '[Jan-Rezension](/de/power-local-llm/jan-review) — eine Offline-Chat-App mit eigener Engine.',
          '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — ein Modellbrowser und lokaler Server.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Avis sur LumaBrowser : ce que ses agents voient dans vos onglets',
    seoTitle: 'LumaBrowser : ce que les agents voient dans vos onglets',
    intro: 'LumaBrowser est un navigateur de bureau gratuit, sous licence AGPL, pour Windows, macOS et Linux, qui exécute des modèles de langage, d’image, de vidéo et de voix sur votre propre ordinateur et peut laisser des agents travailler dans les onglets où vous êtes connecté. Il appartient à Lumabyte, LLC, une société de l’Ohio. Cet avis reprend le site officiel, sa page de confidentialité, le README GitHub et la version 2.3.12, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LumaBrowser.',
    metaDescription: 'LumaBrowser exécute des modèles locaux dans un navigateur AGPL gratuit, mais les agents connectés voient vos onglets ; un ping d’usage est actif.',
    twitterDescription: 'LumaBrowser exécute des modèles locaux dans un navigateur gratuit, mais les agents connectés voient ce que vous voyez, et un ping d’usage est actif par défaut. Ce que disent les sources.',
    audience: 'Les personnes qui veulent savoir ce que LumaBrowser exécute sur leur ordinateur, ce qu’un agent connecté peut voir, ce qui quitte la machine et ce que les sources laissent non confirmé.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis LumaBrowser',
    targetKeywords: [
      'avis lumabrowser',
      'lumabrowser ia locale',
      'navigateur ia local',
      'agent navigateur mcp',
      'lumabrowser confidentialité',
      'lumabrowser agpl',
      'navigateur llama.cpp',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC with NVIDIA, AMD or Intel GPU',
      'Linux PC',
    ],
    leadAnswerBlock: '**LumaBrowser (version 2.3.12, publiée le 25 décembre 2026) est un navigateur AGPL gratuit qui exécute des modèles locaux de langage, d’image et de voix, et le README avertit que le modèle derrière un agent connecté peut voir tout ce que l’agent voit dans votre navigateur.** **Selon le README, les conversations et les fichiers restent sur votre ordinateur sauf si vous choisissez un modèle cloud, tandis qu’un ping d’usage et une vérification de mise à jour partent par défaut vers l’éditeur.**',
    quickAnswerTop: {
      fr: {
        question: 'LumaBrowser garde-t-il tout sur mon ordinateur ?',
        answer: 'Selon l’éditeur, votre navigation, vos conversations, vos modèles, vos médias générés et vos fichiers restent sur votre machine, et rien de ce que vous saisissez dans une conversation n’est envoyé sauf si vous choisissez un modèle cloud. Un ping d’usage toutes les cinq minutes et une vérification de mise à jour partent par défaut vers lumabyte.com et peuvent être désactivés dans les réglages.',
        bullets: [
          'Fonctionne sous Windows (x64 et Arm64), macOS avec Apple Silicon et Linux.',
          'Gratuit et open source sous AGPL-3.0-or-later ; une licence commerciale est proposée séparément.',
          'Les connexions d’agents via MCP, WebDriver et CDP donnent à un modèle accès à votre navigateur.',
          'La vitesse dépend de votre carte graphique ; selon l’éditeur, l’application affiche une estimation d’adéquation avant le téléchargement.',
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
        label: 'Avant d’installer LumaBrowser',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que LumaBrowser ?',
        anchor: 'what-is-lumabrowser',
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
            text: 'LumaBrowser est un navigateur de bureau gratuit qui réunit des moteurs de modèles locaux, un chat, des outils d’image et de voix et un moyen de connecter des agents externes.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez un modèle adapté à votre matériel, vous discutez avec lui ou laissez un agent naviguer pour vous, et vous pouvez y brancher des outils comme Claude Code ou Playwright ; selon l’éditeur, rien ne quitte la machine sauf si vous choisissez un modèle cloud.',
          },
        ],
        items: [
          'Maintenance : le dépôt date du 9 octobre 2026 et la version 2.3.12 a été publiée le 25 décembre 2026, donc aucun avertissement de projet abandonné ne s’applique.',
          'Licence : AGPL-3.0-or-later selon le README ; Lumabyte, LLC propose une licence commerciale pour les modifications privées.',
          'Installateurs : la page de prise en main décrit une alerte SmartScreen sous Windows et une alerte de développeur non vérifié sous macOS ; les versions Mac ne sont fournies que pour Apple Silicon.',
          'Éditeur : Lumabyte, LLC, une société de l’Ohio selon le README et les conditions d’utilisation.',
          'Base : le site officiel, la page de confidentialité, le README et la page de version, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni lancé, ni testé LumaBrowser. Les affirmations sur la confidentialité, la vitesse et la précision ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer LumaBrowser',
        content: '**LumaBrowser peut confier à un agent votre navigateur connecté ; décidez donc quels agents vous branchez avant d’activer la moindre connexion.**',
        items: [
          'Ce qu’un coup d’œil rapide ne montre pas : le [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) avertit que le modèle derrière un client MCP, WebDriver ou CDP voit tout ce que ce client voit, et que son API REST sur le port 3000 n’exige aucune clé par défaut dans Docker.',
          'Limites connues : selon l’éditeur, un ping d’usage avec version, plateforme et identifiant de machine part par défaut toutes les cinq minutes vers lumabyte.com, les versions Mac exigent Apple Silicon, et la génération d’images sur Mac s’exécute sur le processeur.',
          'Prudence : le README cite le clonage de voix parmi ses fonctions vocales sans donner de consigne sur le consentement ; ne clonez donc qu’une voix dont vous avez le droit de vous servir.',
          'Alternatives : [BrowserOS](/fr/power-local-llm/browseros-review), [Nanobrowser](/fr/power-local-llm/nanobrowser-review) ou [Jan](/fr/power-local-llm/jan-review).',
          'Ce que cette page apporte : la liste de ce qui quitte la machine, l’avertissement sur l’accès des agents et les limites par plateforme au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LumaBrowser.',
      },
      overview: {
        id: 'what-is-lumabrowser',
        title: 'Qu’est-ce que LumaBrowser ?',
        content: [
          '**LumaBrowser est un navigateur de bureau basé sur Chromium qui réunit des moteurs pour modèles locaux de langage, d’image, de vidéo et de voix, un chat avec navigation web et des agents qui travaillent dans vos onglets.** Selon le [site officiel](https://lumabyte.com), il vise à remplacer un serveur de modèles, une interface de chat, un outil d’image et une pile vocale séparés par une seule application.',
          'Il expose aussi une API locale compatible OpenAI et Anthropic, un outil en ligne de commande et des connexions pour agents externes via MCP, ACP, WebDriver et CDP. Le code se trouve sur [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        itemHeadings: true,
        content: [
          '**LumaBrowser se télécharge depuis la page de versions GitHub ou se lance avec une seule commande de terminal ; les fichiers pour Windows, Mac et Linux sont listés ci-dessous.**',
        ],
        columns: [
          'Système',
          'Téléchargement',
        ],
        rows: [
          {
            'Système': 'Windows (x64)',
            'Téléchargement': '[LumaBrowser.Setup.2.3.12.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12.exe)',
          },
          {
            'Système': 'Windows (Arm64)',
            'Téléchargement': '[LumaBrowser.Setup.2.3.12-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12-arm64.exe)',
          },
          {
            'Système': 'Windows (portable)',
            'Téléchargement': '[LumaBrowser-2.3.12-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-portable.exe)',
          },
          {
            'Système': 'Mac, Apple Silicon',
            'Téléchargement': '[LumaBrowser-2.3.12-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.dmg)',
          },
          {
            'Système': 'Linux (x64)',
            'Téléchargement': '[LumaBrowser-2.3.12.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12.AppImage)',
          },
          {
            'Système': 'Linux (arm64)',
            'Téléchargement': '[LumaBrowser-2.3.12-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.AppImage)',
          },
          {
            'Système': 'Terminal (Node 18 ou plus)',
            'Téléchargement': 'npx lumabrowser start (commande du README)',
          },
          {
            'Système': 'Site web',
            'Téléchargement': '[lumabyte.com](https://lumabyte.com)',
          },
          {
            'Système': 'Politique de confidentialité',
            'Téléchargement': '[lumabyte.com/privacy](https://lumabyte.com/privacy)',
          },
          {
            'Système': 'Code source',
            'Téléchargement': '[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)',
          },
          {
            'Système': 'Prix et licence',
            'Téléchargement': 'Gratuit ; AGPL-3.0-or-later, licence commerciale sur demande',
          },
        ],
        note: 'Version examinée : 2.3.12, publiée le 25 décembre 2026 selon la page de versions GitHub. La page de prise en main, lue le même jour, affichait encore la version 2.2.6 dans ses noms de fichiers. Elle indique que Windows peut afficher une fenêtre SmartScreen « Windows a protégé votre ordinateur » (Informations complémentaires, puis Exécuter quand même) et que macOS peut signaler que le développeur ne peut pas être vérifié (clic droit, Ouvrir).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Ce qu’il vous faut',
        content: [
          '**LumaBrowser demande Windows, un Mac Apple Silicon ou Linux, et l’éditeur classe le matériel en trois niveaux selon la mémoire vidéo.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'Windows x64 ou Arm64, macOS avec Apple Silicon (M1 ou plus récent), Linux x64 ou arm64 en AppImage',
          },
          {
            'Élément': 'Niveau portable',
            'Ce que disent les sources': 'Moins de 8 Go de mémoire vidéo ou pas de GPU : petits modèles de langage, voix et parole',
          },
          {
            'Élément': 'Niveau gaming',
            'Ce que disent les sources': '8 à 24 Go : modèles de langage de taille moyenne et génération d’images',
          },
          {
            'Élément': 'Niveau haut de gamme',
            'Ce que disent les sources': '24 Go ou plus, ou un Mac avec 32 Go et plus : grands modèles et vidéo ; la musique demande environ 34 Go',
          },
          {
            'Élément': 'Prise en charge GPU',
            'Ce que disent les sources': 'NVIDIA, AMD, Intel, Qualcomm Adreno et Apple Silicon ; versions CPU de chaque moteur',
          },
          {
            'Élément': 'Disque',
            'Ce que disent les sources': 'Installateur d’environ 160 Mo selon la page de prise en main ; chaque modèle s’ajoute',
          },
        ],
        note: 'Les niveaux suivent votre plus grande carte seule, selon le README. Sur Mac, la génération d’images s’exécute sur le processeur : les images demandent plus de temps que sur une carte graphique de joueur.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site officiel ou du README ; aucun n’a été testé.**',
        ],
        items: [
          '**Modèles locaux.** Moteurs llama.cpp et MLX ; un badge d’adéquation et la vitesse prévue s’affichent sur chaque modèle avant le téléchargement, et les modèles déjà présents dans LM Studio, Ollama ou le cache Hugging Face peuvent être liés.',
          '**Images, vidéo, musique et voix.** Génération d’images, de vidéo et de musique, reconnaissance vocale, synthèse vocale et clonage de voix ; le README ne donne aucune consigne de consentement pour le clonage.',
          '**Agents et programmation.** Agents nommés, un agent de code qui tourne aussi dans le terminal et l’éditeur, et des connexions pour Claude Code, Codex, Cline et OpenCode depuis les réglages.',
          '**Contrôle de l’ordinateur.** L’agent peut piloter d’autres applications de votre bureau et, selon le README, demande toujours avant un champ de mot de passe ou un paiement.',
          '**API locale.** Une API compatible OpenAI et Anthropic sur 127.0.0.1:8317, ainsi que des ports WebDriver et CDP, tous désactivés par défaut.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**Le README indique que votre navigation, vos conversations, vos modèles, vos médias générés et vos fichiers restent sur votre machine, et que rien de ce que vous saisissez dans une conversation n’est envoyé sauf si vous choisissez un modèle cloud.** Il liste ce qui sort : un ping d’usage (version, plateforme et identifiant de machine, toutes les cinq minutes) et une vérification de mise à jour vers lumabyte.com, tous deux actifs par défaut.',
          'D’autres connexions ont lieu à l’usage : téléchargements d’extensions chez Google, recherches et téléchargements CivitAI, listes de blocage de publicité, moteurs et modèles depuis leurs hébergeurs. Le ping et la vérification de mise à jour peuvent être désactivés dans les réglages, et selon le README aucune fonction ne dépend du ping.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur. PromptQuorum n’a inspecté ni le code ni le trafic réseau, et ce que conserve un fournisseur de modèle cloud relève de ses propres conditions.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les utilisateurs qui veulent modèles, chat et navigateur dans une seule application** et disposent d’une carte graphique ou d’un Mac Apple Silicon correspondant aux niveaux.',
          '**Les développeurs qui veulent un navigateur local pour leurs agents de code** et garderont les ports de connexion sur localhost.',
          '**Toute personne qui lit d’abord les listes sur l’accès des agents et les données envoyées,** car les agents connectés voient les mêmes onglets que vous.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Comportement purement local.** PromptQuorum n’a pas inspecté le trafic réseau ; les déclarations de confidentialité sont celles de l’éditeur.',
          '**Sécurité des agents.** Dans quelle mesure l’application protège les sessions ouvertes d’un agent connecté ; le README conseille de ne connecter que des agents de confiance.',
          '**Version de la page de téléchargement.** La page de prise en main citait une version plus ancienne que la version GitHub.',
          '**Maturité.** Le dépôt date d’octobre 2026, la licence est double avec un accord de contributeur ; aucun audit indépendant n’a été trouvé.',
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
          'Différence clé',
        ],
        rows: [
          {
            Application: '[BrowserOS](/fr/power-local-llm/browseros-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Navigateur IA Chromium dont le mode Chat peut utiliser des modèles locaux Ollama ou LM Studio',
          },
          {
            Application: '[Nanobrowser](/fr/power-local-llm/nanobrowser-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Agent en extension Chrome et Edge dans un panneau latéral ; aucun modèle inclus',
          },
          {
            Application: '[Jan](/fr/power-local-llm/jan-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / variante d’Apache 2.0',
            'Différence clé': 'Application de chat hors ligne avec son propre moteur ; pas un navigateur web',
          },
          {
            Application: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / propriétaire',
            'Différence clé': 'Navigateur de modèles et serveur local à l’interface soignée ; code fermé',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes de chaque application sur sa propre page.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Un agent peut-il voir les sites où je suis connecté ?',
            a: 'Selon le README, oui si vous en connectez un : le modèle derrière un client MCP, WebDriver ou CDP voit tout ce que ce client voit. Le README conseille de ne connecter que des agents de confiance et de garder les ports sur localhost, et dit que les mots de passe enregistrés ne sont jamais montrés à un modèle.',
          },
          {
            q: 'Qu’envoie LumaBrowser à l’éditeur ?',
            a: 'Le README cite un ping d’usage (version, plateforme et identifiant de machine, toutes les cinq minutes) et une vérification de mise à jour, tous deux actifs par défaut et désactivables dans les réglages. PromptQuorum n’a pas inspecté le trafic.',
          },
          {
            q: 'Fonctionne-t-il sur un Mac Intel ?',
            a: 'Le README et la page de prise en main ne listent des téléchargements Mac que pour Apple Silicon (M1 ou plus récent).',
          },
          {
            q: 'Une entreprise peut-elle l’utiliser ?',
            a: 'Selon le README, exécuter des versions officielles non modifiées, y compris dans une entreprise, ne demande rien de plus ; publier des versions modifiées ou les exécuter pour d’autres via un réseau relève de l’AGPL, et une licence commerciale est disponible. Vérifiez le texte de la licence pour votre cas.',
          },
          {
            q: 'Quelle est la dernière version de LumaBrowser ?',
            a: 'La dernière version sur GitHub est la [2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12), publiée le 25 décembre 2026. Vérifié le 25 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LumaBrowser est un navigateur gratuit et open source qui réunit dans une application des modèles locaux de langage, d’image et de voix, un chat et des connexions d’agents, avec une liste publiée de ce qui quitte la machine. En revanche, un ping d’usage est actif par défaut, les agents connectés voient vos onglets ouverts, les versions Mac exigent Apple Silicon et le projet n’a que quelques mois, avec une page de téléchargement en retard sur la version. Il convient à ceux qui liront d’abord l’avertissement sur l’accès des agents et la liste des données ; qui veut un outil plus étroit peut comparer [Jan](/fr/power-local-llm/jan-review) ou [Nanobrowser](/fr/power-local-llm/nanobrowser-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site LumaBrowser](https://lumabyte.com) — fonctions, plateformes, téléchargements et étapes de prise en main, vérifiés le 25 décembre 2026.',
          '[Politique de confidentialité](https://lumabyte.com/privacy) — pratiques de données et mention de la société.',
          '[LumaBrowser sur GitHub](https://github.com/amurgola/LumaBrowser) — README, niveaux matériels, liste des données envoyées et licence.',
          '[Version 2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12) — date de publication et fichiers d’installation.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis BrowserOS](/fr/power-local-llm/browseros-review) — un navigateur IA Chromium avec modèles de chat locaux.',
          '[Avis Nanobrowser](/fr/power-local-llm/nanobrowser-review) — un agent de navigateur dans un panneau latéral.',
          '[Avis Jan](/fr/power-local-llm/jan-review) — une application de chat hors ligne avec son propre moteur.',
          '[Avis LM Studio](/fr/power-local-llm/lm-studio-review) — un navigateur de modèles et serveur local.',
          '[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Reseña de LumaBrowser: qué ven sus agentes en tus pestañas',
    seoTitle: 'LumaBrowser: qué ven los agentes en tus pestañas',
    intro: 'LumaBrowser es un navegador de escritorio gratuito, con licencia AGPL, para Windows, macOS y Linux que ejecuta modelos de lenguaje, imagen, vídeo y voz en tu propio equipo y puede dejar que agentes trabajen en las pestañas donde has iniciado sesión. Pertenece a Lumabyte, LLC, una empresa de Ohio. Esta reseña recoge el sitio oficial, su página de privacidad, el README de GitHub y la versión 2.3.12, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LumaBrowser.',
    metaDescription: 'LumaBrowser ejecuta modelos locales en un navegador AGPL gratuito, pero los agentes conectados ven tus pestañas y un ping de uso viene activado.',
    twitterDescription: 'LumaBrowser ejecuta modelos locales en un navegador gratuito, pero los agentes conectados ven lo que ves tú, y un ping de uso viene activado. Lo que dicen las fuentes.',
    audience: 'Personas que quieren saber qué ejecuta LumaBrowser en su propio equipo, qué puede ver un agente conectado, qué sale de la máquina y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de LumaBrowser',
    targetKeywords: [
      'reseña lumabrowser',
      'lumabrowser ia local',
      'navegador ia local',
      'agente de navegador mcp',
      'lumabrowser privacidad',
      'lumabrowser agpl',
      'navegador llama.cpp',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC with NVIDIA, AMD or Intel GPU',
      'Linux PC',
    ],
    leadAnswerBlock: '**LumaBrowser (versión 2.3.12, publicada el 25 de diciembre de 2026) es un navegador AGPL gratuito que ejecuta modelos locales de lenguaje, imagen y voz, y el README advierte de que el modelo detrás de un agente conectado puede ver todo lo que el agente ve en tu navegador.** **Según el README, los chats y los archivos permanecen en tu equipo salvo que elijas un modelo en la nube, mientras que un ping de uso y una comprobación de actualizaciones van por defecto al fabricante.**',
    quickAnswerTop: {
      es: {
        question: '¿LumaBrowser mantiene todo en mi equipo?',
        answer: 'Según el fabricante, tu navegación, tus chats, los modelos, los medios generados y los archivos permanecen en tu máquina, y nada de lo que escribes en un chat se envía salvo que elijas un modelo en la nube. Un ping de uso cada cinco minutos y una comprobación de actualizaciones van por defecto a lumabyte.com y se pueden desactivar en los ajustes.',
        bullets: [
          'Funciona en Windows (x64 y Arm64), macOS con Apple Silicon y Linux.',
          'Gratuito y de código abierto bajo la AGPL-3.0-or-later; se ofrece aparte una licencia comercial.',
          'Las conexiones de agentes por MCP, WebDriver y CDP dan a un modelo acceso a tu navegador.',
          'La velocidad depende de tu tarjeta gráfica; según el fabricante, la app muestra una estimación de compatibilidad antes de la descarga.',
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
        label: 'Antes de instalar LumaBrowser',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es LumaBrowser?',
        anchor: 'what-is-lumabrowser',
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
            text: 'LumaBrowser es un navegador de escritorio gratuito que reúne motores de modelos locales, chat, herramientas de imagen y voz y una vía para conectar agentes externos.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas un modelo ajustado a tu hardware, chateas con él o dejas que un agente navegue por ti, y puedes conectar herramientas como Claude Code o Playwright; según el fabricante, nada sale de la máquina salvo que elijas un modelo en la nube.',
          },
        ],
        items: [
          'Mantenimiento: el repositorio es del 9 de octubre de 2026 y la versión 2.3.12 se publicó el 25 de diciembre de 2026, por lo que no se aplica ninguna advertencia de proyecto abandonado.',
          'Licencia: AGPL-3.0-or-later según el README; Lumabyte, LLC ofrece una licencia comercial para modificaciones privadas.',
          'Instaladores: la página de primeros pasos describe un aviso de SmartScreen en Windows y un aviso de desarrollador no verificado en macOS; las versiones para Mac son solo para Apple Silicon.',
          'Fabricante: Lumabyte, LLC, una empresa de Ohio según el README y los términos.',
          'Base: el sitio oficial, la página de privacidad, el README y la página de la versión, leídos el 25 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni probado LumaBrowser. Las afirmaciones sobre privacidad, velocidad y precisión de abajo son del propio fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar LumaBrowser',
        content: '**LumaBrowser puede entregar a un agente tu navegador con la sesión iniciada, así que decide qué agentes conectas antes de activar cualquier conexión.**',
        items: [
          'Lo que una ojeada rápida no muestra: el [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) advierte de que el modelo detrás de un cliente MCP, WebDriver o CDP ve todo lo que ese cliente ve, y de que su API REST en el puerto 3000 no pide clave por defecto en Docker.',
          'Límites conocidos: según el fabricante, un ping de uso con versión, plataforma e identificador de máquina va por defecto cada cinco minutos a lumabyte.com, las versiones para Mac necesitan Apple Silicon y la generación de imágenes en Mac se ejecuta en la CPU.',
          'Precaución: el README menciona la clonación de voz entre sus funciones de voz y no da pautas sobre el consentimiento, así que clona solo una voz que tengas derecho a usar.',
          'Alternativas: [BrowserOS](/es/power-local-llm/browseros-review), [Nanobrowser](/es/power-local-llm/nanobrowser-review) o [Jan](/es/power-local-llm/jan-review).',
          'Lo que añade esta página: la lista de lo que sale de la máquina, la advertencia sobre el acceso de los agentes y los límites por plataforma en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LumaBrowser.',
      },
      overview: {
        id: 'what-is-lumabrowser',
        title: '¿Qué es LumaBrowser?',
        content: [
          '**LumaBrowser es un navegador de escritorio basado en Chromium que reúne motores para modelos locales de lenguaje, imagen, vídeo y voz, un chat con navegación web y agentes que trabajan en tus pestañas.** Según el [sitio oficial](https://lumabyte.com), pretende sustituir un servidor de modelos, una interfaz de chat, una herramienta de imagen y una pila de voz por separado por una sola app.',
          'También ofrece una API local compatible con OpenAI y Anthropic, una herramienta de línea de comandos y conexiones para agentes externos por MCP, ACP, WebDriver y CDP. El código está en [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        itemHeadings: true,
        content: [
          '**LumaBrowser se descarga desde la página de versiones de GitHub o se inicia con un solo comando de terminal; los archivos para Windows, Mac y Linux aparecen abajo.**',
        ],
        columns: [
          'Sistema',
          'Descarga',
        ],
        rows: [
          {
            Sistema: 'Windows (x64)',
            Descarga: '[LumaBrowser.Setup.2.3.12.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12.exe)',
          },
          {
            Sistema: 'Windows (Arm64)',
            Descarga: '[LumaBrowser.Setup.2.3.12-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12-arm64.exe)',
          },
          {
            Sistema: 'Windows (portátil)',
            Descarga: '[LumaBrowser-2.3.12-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-portable.exe)',
          },
          {
            Sistema: 'Mac, Apple Silicon',
            Descarga: '[LumaBrowser-2.3.12-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.dmg)',
          },
          {
            Sistema: 'Linux (x64)',
            Descarga: '[LumaBrowser-2.3.12.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12.AppImage)',
          },
          {
            Sistema: 'Linux (arm64)',
            Descarga: '[LumaBrowser-2.3.12-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.AppImage)',
          },
          {
            Sistema: 'Terminal (Node 18 o superior)',
            Descarga: 'npx lumabrowser start (comando del README)',
          },
          {
            Sistema: 'Sitio web',
            Descarga: '[lumabyte.com](https://lumabyte.com)',
          },
          {
            Sistema: 'Política de privacidad',
            Descarga: '[lumabyte.com/privacy](https://lumabyte.com/privacy)',
          },
          {
            Sistema: 'Código fuente',
            Descarga: '[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)',
          },
          {
            Sistema: 'Precio y licencia',
            Descarga: 'Gratis; AGPL-3.0-or-later, licencia comercial bajo petición',
          },
        ],
        note: 'Versión revisada: 2.3.12, publicada el 25 de diciembre de 2026 según la página de versiones de GitHub. La página de primeros pasos, leída el mismo día, aún mostraba la versión 2.2.6 en los nombres de archivo. Indica que Windows puede mostrar un aviso de SmartScreen «Windows protegió su PC» (Más información y luego Ejecutar de todas formas) y que macOS puede decir que no se puede verificar al desarrollador (clic derecho, Abrir).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Qué necesitas',
        content: [
          '**LumaBrowser necesita Windows, un Mac con Apple Silicon o Linux, y el fabricante agrupa el hardware en tres niveles según la memoria de vídeo.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'Windows x64 o Arm64, macOS con Apple Silicon (M1 o posterior), Linux x64 o arm64 en AppImage',
          },
          {
            Elemento: 'Nivel portátil',
            'Lo que dicen las fuentes': 'Menos de 8 GB de memoria de vídeo o sin GPU: modelos de lenguaje pequeños, voz y habla',
          },
          {
            Elemento: 'Nivel gaming',
            'Lo que dicen las fuentes': 'De 8 a 24 GB: modelos de lenguaje medianos y generación de imágenes',
          },
          {
            Elemento: 'Nivel alto',
            'Lo que dicen las fuentes': '24 GB o más, o un Mac con 32 GB o más: modelos grandes y vídeo; la música necesita unos 34 GB',
          },
          {
            Elemento: 'Compatibilidad de GPU',
            'Lo que dicen las fuentes': 'NVIDIA, AMD, Intel, Qualcomm Adreno y Apple Silicon; versiones para CPU de cada motor',
          },
          {
            Elemento: 'Disco',
            'Lo que dicen las fuentes': 'Instalador de unos 160 MB según la página de primeros pasos; cada modelo se suma',
          },
        ],
        note: 'Los niveles siguen tu mayor tarjeta individual, según el README. En Mac la generación de imágenes se ejecuta en la CPU, por lo que tarda más que en una tarjeta gráfica para juegos.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede del sitio oficial o del README; ninguno se ha probado.**',
        ],
        items: [
          '**Modelos locales.** Motores llama.cpp y MLX; antes de descargar cada modelo aparecen una insignia de compatibilidad y la velocidad prevista, y se pueden enlazar los modelos que ya tengas en LM Studio, Ollama o la caché de Hugging Face.',
          '**Imágenes, vídeo, música y voz.** Generación de imágenes, vídeo y música, voz a texto, texto a voz y clonación de voz; el README no da pautas de consentimiento para clonar.',
          '**Agentes y programación.** Agentes con nombre, un agente de código que también funciona en el terminal y el editor, y conexiones para Claude Code, Codex, Cline y OpenCode desde los ajustes.',
          '**Control del equipo.** El agente puede manejar otras apps de tu escritorio y, según el README, siempre pregunta antes de un campo de contraseña o un pago.',
          '**API local.** Una API compatible con OpenAI y Anthropic en 127.0.0.1:8317, además de puertos WebDriver y CDP, todos desactivados por defecto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**El README dice que tu navegación, tus chats, los modelos, los medios generados y los archivos permanecen en tu máquina, y que nada de lo que escribes en un chat se envía salvo que elijas un modelo en la nube.** Enumera lo que sí sale: un ping de uso (versión, plataforma e identificador de máquina, cada cinco minutos) y una comprobación de actualizaciones a lumabyte.com, ambos activados por defecto.',
          'Otras conexiones ocurren al usar la app: descargas de extensiones desde Google, búsquedas y descargas de CivitAI, listas de bloqueo de anuncios, motores y modelos desde sus alojamientos. El ping y la comprobación de actualizaciones se pueden desactivar en los ajustes, y según el README ninguna función depende del ping.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante. PromptQuorum no ha inspeccionado ni el código ni el tráfico de red, y lo que conserve un proveedor de modelos en la nube depende de sus propios términos.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios que quieren modelos, chat y navegador en una sola app** y tienen una tarjeta gráfica o un Mac con Apple Silicon que encaje en los niveles.',
          '**Desarrolladores que quieren un navegador local para sus agentes de código** y mantendrán los puertos de conexión en localhost.',
          '**Quienes leen primero las listas sobre acceso de agentes y datos enviados,** porque los agentes conectados ven las mismas pestañas que tú.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Comportamiento solo local.** PromptQuorum no inspeccionó el tráfico de red; las afirmaciones de privacidad son del fabricante.',
          '**Seguridad de los agentes.** Hasta qué punto la app protege las sesiones iniciadas frente a un agente conectado; el README aconseja conectar solo agentes de confianza.',
          '**Versión de la página de descarga.** La página de primeros pasos citaba una versión más antigua que la de GitHub.',
          '**Madurez.** El repositorio es de octubre de 2026 y la licencia es doble con un acuerdo de colaborador; no se encontró ninguna auditoría independiente.',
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
            App: '[BrowserOS](/es/power-local-llm/browseros-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Navegador de IA basado en Chromium cuyo modo Chat puede usar modelos locales de Ollama o LM Studio',
          },
          {
            App: '[Nanobrowser](/es/power-local-llm/nanobrowser-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Agente como extensión de Chrome y Edge en un panel lateral; sin modelo incluido',
          },
          {
            App: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / variante de Apache 2.0',
            'Diferencia clave': 'App de chat sin conexión con motor propio; no es un navegador web',
          },
          {
            App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / propietaria',
            'Diferencia clave': 'Explorador de modelos y servidor local con interfaz cuidada; código cerrado',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia página.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede un agente ver los sitios en los que he iniciado sesión?',
            a: 'Según el README, sí si conectas uno: el modelo detrás de un cliente MCP, WebDriver o CDP ve todo lo que ese cliente ve. El README aconseja conectar solo agentes de confianza y mantener los puertos en localhost, y dice que las contraseñas guardadas nunca se muestran a un modelo.',
          },
          {
            q: '¿Qué envía LumaBrowser al fabricante?',
            a: 'El README cita un ping de uso (versión, plataforma e identificador de máquina, cada cinco minutos) y una comprobación de actualizaciones, ambos activados por defecto y desactivables en los ajustes. PromptQuorum no ha inspeccionado el tráfico.',
          },
          {
            q: '¿Funciona en un Mac con Intel?',
            a: 'El README y la página de primeros pasos solo listan descargas para Mac con Apple Silicon (M1 o posterior).',
          },
          {
            q: '¿Puede usarlo una empresa?',
            a: 'Según el README, ejecutar las versiones oficiales sin modificar, también dentro de una empresa, no requiere nada más; publicar versiones modificadas o ejecutarlas para otros a través de una red entra en la AGPL, y hay una licencia comercial disponible. Revisa el texto de la licencia para tu caso.',
          },
          {
            q: '¿Cuál es la última versión de LumaBrowser?',
            a: 'La última versión en GitHub es la [2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12), publicada el 25 de diciembre de 2026. Comprobado el 25 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'LumaBrowser es un navegador gratuito y de código abierto que reúne en una app modelos locales de lenguaje, imagen y voz, chat y conexiones de agentes, con una lista publicada de lo que sale de la máquina. En contra, un ping de uso viene activado por defecto, los agentes conectados ven tus pestañas con sesión iniciada, las versiones para Mac necesitan Apple Silicon y el proyecto tiene pocos meses, con una página de descarga que va por detrás de la versión. Encaja con quienes lean primero la advertencia sobre el acceso de los agentes y la lista de datos; quien busque una herramienta más acotada puede comparar [Jan](/es/power-local-llm/jan-review) o [Nanobrowser](/es/power-local-llm/nanobrowser-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de LumaBrowser](https://lumabyte.com) — funciones, plataformas, descargas y pasos de inicio, comprobado el 25 de diciembre de 2026.',
          '[Política de privacidad](https://lumabyte.com/privacy) — prácticas de datos e indicación de la empresa.',
          '[LumaBrowser en GitHub](https://github.com/amurgola/LumaBrowser) — README, niveles de hardware, lista de datos enviados y licencia.',
          '[Versión 2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12) — fecha de publicación y archivos del instalador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de BrowserOS](/es/power-local-llm/browseros-review) — un navegador de IA basado en Chromium con modelos de chat locales.',
          '[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review) — un agente de navegador en un panel lateral.',
          '[Reseña de Jan](/es/power-local-llm/jan-review) — una app de chat sin conexión con motor propio.',
          '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — un explorador de modelos y servidor local.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Análise do LumaBrowser: o que seus agentes veem nas suas abas',
    seoTitle: 'LumaBrowser: o que os agentes veem nas suas abas',
    intro: 'O LumaBrowser é um navegador de desktop gratuito, com licença AGPL, para Windows, macOS e Linux que executa modelos de linguagem, imagem, vídeo e voz no seu próprio computador e pode deixar agentes trabalharem nas abas em que você está conectado. Ele pertence à Lumabyte, LLC, uma empresa de Ohio. Esta análise reflete o site oficial, a página de privacidade, o README do GitHub e a versão 2.3.12, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o LumaBrowser.',
    metaDescription: 'O LumaBrowser roda modelos locais em um navegador AGPL gratuito, mas agentes conectados veem suas abas abertas e um ping de uso vem ativado por padrão.',
    twitterDescription: 'O LumaBrowser roda modelos locais em um navegador gratuito, mas agentes conectados veem o que você vê, e um ping de uso vem ativado. O que dizem as fontes.',
    audience: 'Pessoas que querem saber o que o LumaBrowser executa no próprio computador, o que um agente conectado pode ver, o que sai da máquina e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do LumaBrowser',
    targetKeywords: [
      'análise lumabrowser',
      'lumabrowser ia local',
      'navegador ia local',
      'agente de navegador mcp',
      'lumabrowser privacidade',
      'lumabrowser agpl',
      'navegador llama.cpp',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC with NVIDIA, AMD or Intel GPU',
      'Linux PC',
    ],
    leadAnswerBlock: '**O LumaBrowser (versão 2.3.12, lançada em 25 de dezembro de 2026) é um navegador AGPL gratuito que executa modelos locais de linguagem, imagem e voz, e o README avisa que o modelo por trás de um agente conectado pode ver tudo o que o agente vê no seu navegador.** **Segundo o README, chats e arquivos ficam no seu computador, a menos que você escolha um modelo na nuvem, enquanto um ping de uso e uma verificação de atualização vão por padrão ao fabricante.**',
    quickAnswerTop: {
      pt: {
        question: 'O LumaBrowser mantém tudo no meu computador?',
        answer: 'Segundo o fabricante, sua navegação, seus chats, os modelos, as mídias geradas e os arquivos ficam na sua máquina, e nada do que você digita em um chat é enviado, a menos que você escolha um modelo na nuvem. Um ping de uso a cada cinco minutos e uma verificação de atualização vão por padrão para lumabyte.com e podem ser desativados nas configurações.',
        bullets: [
          'Roda no Windows (x64 e Arm64), no macOS com Apple Silicon e no Linux.',
          'Gratuito e de código aberto sob a AGPL-3.0-or-later; uma licença comercial é oferecida à parte.',
          'As conexões de agentes por MCP, WebDriver e CDP dão a um modelo acesso ao seu navegador.',
          'A velocidade depende da sua placa de vídeo; segundo o fabricante, o app mostra uma estimativa de compatibilidade antes do download.',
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
        label: 'Antes de instalar o LumaBrowser',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o LumaBrowser?',
        anchor: 'what-is-lumabrowser',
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
            text: 'O LumaBrowser é um navegador de desktop gratuito que reúne motores de modelos locais, chat, ferramentas de imagem e voz e uma forma de conectar agentes externos.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa um modelo ajustado ao seu hardware, conversa com ele ou deixa um agente navegar por você, e pode conectar ferramentas como Claude Code ou Playwright; segundo o fabricante, nada sai da máquina, a menos que você escolha um modelo na nuvem.',
          },
        ],
        items: [
          'Manutenção: o repositório é de 9 de outubro de 2026 e a versão 2.3.12 foi lançada em 25 de dezembro de 2026, então não se aplica aviso de projeto abandonado.',
          'Licença: AGPL-3.0-or-later segundo o README; a Lumabyte, LLC oferece uma licença comercial para modificações privadas.',
          'Instaladores: a página de primeiros passos descreve um aviso do SmartScreen no Windows e um aviso de desenvolvedor não verificado no macOS; as versões para Mac são apenas para Apple Silicon.',
          'Fabricante: Lumabyte, LLC, uma empresa de Ohio segundo o README e os termos.',
          'Base: o site oficial, a página de privacidade, o README e a página da versão, lidos em 25 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem testou o LumaBrowser. As afirmações sobre privacidade, velocidade e precisão abaixo são do próprio fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o LumaBrowser',
        content: '**O LumaBrowser pode entregar a um agente o seu navegador com sessões abertas; por isso, decida quais agentes você conecta antes de ligar qualquer conexão.**',
        items: [
          'O que uma olhada rápida não mostra: o [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) avisa que o modelo por trás de um cliente MCP, WebDriver ou CDP vê tudo o que esse cliente vê, e que sua API REST na porta 3000 não exige chave por padrão no Docker.',
          'Limites conhecidos: segundo o fabricante, um ping de uso com versão, plataforma e ID da máquina vai por padrão a cada cinco minutos para lumabyte.com, as versões para Mac exigem Apple Silicon e a geração de imagens no Mac roda na CPU.',
          'Cuidado: o README cita a clonagem de voz entre os recursos de voz e não traz orientação sobre consentimento; por isso, clone apenas uma voz que você tenha direito de usar.',
          'Alternativas: [BrowserOS](/pt/power-local-llm/browseros-review), [Nanobrowser](/pt/power-local-llm/nanobrowser-review) ou [Jan](/pt/power-local-llm/jan-review).',
          'O que esta página acrescenta: a lista do que sai da máquina, o aviso sobre o acesso dos agentes e os limites por plataforma em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o LumaBrowser.',
      },
      overview: {
        id: 'what-is-lumabrowser',
        title: 'O que é o LumaBrowser?',
        content: [
          '**O LumaBrowser é um navegador de desktop baseado em Chromium que reúne motores para modelos locais de linguagem, imagem, vídeo e voz, um chat com navegação na web e agentes que trabalham nas suas abas.** Segundo o [site oficial](https://lumabyte.com), ele pretende substituir um servidor de modelos, uma interface de chat, uma ferramenta de imagem e uma pilha de voz separados por um único app.',
          'Ele também oferece uma API local compatível com OpenAI e Anthropic, uma ferramenta de linha de comando e conexões para agentes externos por MCP, ACP, WebDriver e CDP. O código está em [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        itemHeadings: true,
        content: [
          '**O LumaBrowser é baixado na página de versões do GitHub ou iniciado com um único comando de terminal; os arquivos para Windows, Mac e Linux estão listados abaixo.**',
        ],
        columns: [
          'Sistema',
          'Download',
        ],
        rows: [
          {
            Sistema: 'Windows (x64)',
            Download: '[LumaBrowser.Setup.2.3.12.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12.exe)',
          },
          {
            Sistema: 'Windows (Arm64)',
            Download: '[LumaBrowser.Setup.2.3.12-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12-arm64.exe)',
          },
          {
            Sistema: 'Windows (portátil)',
            Download: '[LumaBrowser-2.3.12-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-portable.exe)',
          },
          {
            Sistema: 'Mac, Apple Silicon',
            Download: '[LumaBrowser-2.3.12-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.dmg)',
          },
          {
            Sistema: 'Linux (x64)',
            Download: '[LumaBrowser-2.3.12.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12.AppImage)',
          },
          {
            Sistema: 'Linux (arm64)',
            Download: '[LumaBrowser-2.3.12-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.AppImage)',
          },
          {
            Sistema: 'Terminal (Node 18 ou mais novo)',
            Download: 'npx lumabrowser start (comando do README)',
          },
          {
            Sistema: 'Site',
            Download: '[lumabyte.com](https://lumabyte.com)',
          },
          {
            Sistema: 'Política de privacidade',
            Download: '[lumabyte.com/privacy](https://lumabyte.com/privacy)',
          },
          {
            Sistema: 'Código-fonte',
            Download: '[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)',
          },
          {
            Sistema: 'Preço e licença',
            Download: 'Grátis; AGPL-3.0-or-later, licença comercial sob consulta',
          },
        ],
        note: 'Versão analisada: 2.3.12, lançada em 25 de dezembro de 2026 segundo a página de versões do GitHub. A página de primeiros passos, lida no mesmo dia, ainda mostrava a versão 2.2.6 nos nomes de arquivo. Ela diz que o Windows pode exibir uma janela do SmartScreen «O Windows protegeu o computador» (Mais informações, depois Executar assim mesmo) e que o macOS pode dizer que o desenvolvedor não pode ser verificado (clique com o botão direito, Abrir).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'O que você precisa',
        content: [
          '**O LumaBrowser precisa de Windows, de um Mac com Apple Silicon ou de Linux, e o fabricante divide o hardware em três níveis conforme a memória de vídeo.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'Windows x64 ou Arm64, macOS com Apple Silicon (M1 ou posterior), Linux x64 ou arm64 em AppImage',
          },
          {
            Item: 'Nível notebook',
            'O que as fontes dizem': 'Menos de 8 GB de memória de vídeo ou sem GPU: modelos de linguagem pequenos, fala e vozes',
          },
          {
            Item: 'Nível gamer',
            'O que as fontes dizem': 'De 8 a 24 GB: modelos de linguagem médios e geração de imagens',
          },
          {
            Item: 'Nível topo de linha',
            'O que as fontes dizem': '24 GB ou mais, ou um Mac com 32 GB ou mais: modelos grandes e vídeo; música exige cerca de 34 GB',
          },
          {
            Item: 'Suporte a GPU',
            'O que as fontes dizem': 'NVIDIA, AMD, Intel, Qualcomm Adreno e Apple Silicon; versões para CPU de cada motor',
          },
          {
            Item: 'Disco',
            'O que as fontes dizem': 'Instalador de cerca de 160 MB segundo a página de primeiros passos; cada modelo é um adicional',
          },
        ],
        note: 'Os níveis seguem a sua maior placa individual, segundo o README. No Mac a geração de imagens roda na CPU, então as imagens demoram mais do que em uma placa de vídeo gamer.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site oficial ou do README; nenhum foi testado.**',
        ],
        items: [
          '**Modelos locais.** Motores llama.cpp e MLX; antes do download aparecem em cada modelo um selo de compatibilidade e a velocidade prevista, e modelos que você já tem no LM Studio, no Ollama ou no cache do Hugging Face podem ser vinculados.',
          '**Imagens, vídeo, música e voz.** Geração de imagens, vídeo e música, fala para texto, texto para fala e clonagem de voz; o README não traz orientação de consentimento para clonar.',
          '**Agentes e programação.** Agentes nomeados, um agente de código que também roda no terminal e no editor, e conexões para Claude Code, Codex, Cline e OpenCode nas configurações.',
          '**Controle do computador.** O agente pode operar outros apps da sua área de trabalho e, segundo o README, sempre pergunta antes de um campo de senha ou de um pagamento.',
          '**API local.** Uma API compatível com OpenAI e Anthropic em 127.0.0.1:8317, além de portas WebDriver e CDP, todas desativadas por padrão.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**O README diz que sua navegação, seus chats, os modelos, as mídias geradas e os arquivos ficam na sua máquina, e que nada do que você digita em um chat é enviado, a menos que você escolha um modelo na nuvem.** Ele lista o que sai: um ping de uso (versão, plataforma e ID da máquina, a cada cinco minutos) e uma verificação de atualização para lumabyte.com, ambos ativados por padrão.',
          'Outras conexões acontecem no uso: downloads de extensões do Google, buscas e downloads do CivitAI, listas de bloqueio de anúncios, motores e modelos de seus hospedeiros. O ping e a verificação de atualização podem ser desativados nas configurações, e segundo o README nenhum recurso depende do ping.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante. A PromptQuorum não inspecionou o código nem o tráfego de rede, e o que um provedor de modelos na nuvem guarda é regido pelos termos desse provedor.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários que querem modelos, chat e navegador em um só app** e têm uma placa de vídeo ou um Mac com Apple Silicon que se encaixe nos níveis.',
          '**Desenvolvedores que querem um navegador local para seus agentes de código** e vão manter as portas de conexão em localhost.',
          '**Quem lê primeiro as listas sobre acesso de agentes e dados enviados,** porque agentes conectados veem as mesmas abas que você.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Comportamento apenas local.** A PromptQuorum não inspecionou o tráfego de rede; as afirmações de privacidade são do fabricante.',
          '**Segurança dos agentes.** Quão bem o app protege sessões abertas de um agente conectado; o README aconselha conectar apenas agentes de confiança.',
          '**Versão na página de download.** A página de primeiros passos citava uma versão mais antiga que a do GitHub.',
          '**Maturidade.** O repositório é de outubro de 2026 e a licença é dupla, com acordo de contribuidor; nenhuma auditoria independente foi encontrada.',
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
          'Diferença principal',
        ],
        rows: [
          {
            App: '[BrowserOS](/pt/power-local-llm/browseros-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Navegador de IA baseado em Chromium cujo modo Chat pode usar modelos locais do Ollama ou LM Studio',
          },
          {
            App: '[Nanobrowser](/pt/power-local-llm/nanobrowser-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Agente como extensão do Chrome e Edge em um painel lateral; sem modelo incluído',
          },
          {
            App: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / variante da Apache 2.0',
            'Diferença principal': 'App de chat offline com motor próprio; não é um navegador web',
          },
          {
            App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / proprietária',
            'Diferença principal': 'Navegador de modelos e servidor local com interface polida; código fechado',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na página própria.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Um agente pode ver os sites em que estou conectado?',
            a: 'Segundo o README, sim, se você conectar um: o modelo por trás de um cliente MCP, WebDriver ou CDP vê tudo o que esse cliente vê. O README aconselha conectar apenas agentes de confiança e manter as portas em localhost, e diz que senhas salvas nunca são mostradas a um modelo.',
          },
          {
            q: 'O que o LumaBrowser envia ao fabricante?',
            a: 'O README cita um ping de uso (versão, plataforma e ID da máquina, a cada cinco minutos) e uma verificação de atualização, ambos ativados por padrão e desativáveis nas configurações. A PromptQuorum não inspecionou o tráfego.',
          },
          {
            q: 'Funciona em um Mac com Intel?',
            a: 'O README e a página de primeiros passos listam downloads para Mac apenas para Apple Silicon (M1 ou posterior).',
          },
          {
            q: 'Uma empresa pode usá-lo?',
            a: 'Segundo o README, executar as versões oficiais sem modificação, inclusive dentro de uma empresa, não exige nada além disso; publicar versões modificadas ou executá-las para outras pessoas por uma rede cai na AGPL, e há uma licença comercial disponível. Confira o texto da licença para o seu caso.',
          },
          {
            q: 'Qual é a versão mais recente do LumaBrowser?',
            a: 'A versão mais recente no GitHub é a [2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12), lançada em 25 de dezembro de 2026. Verificado em 25 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O LumaBrowser é um navegador gratuito e de código aberto que reúne em um app modelos locais de linguagem, imagem e voz, chat e conexões de agentes, com uma lista publicada do que sai da máquina. Em contrapartida, um ping de uso vem ativado por padrão, agentes conectados veem suas abas com sessão aberta, as versões para Mac exigem Apple Silicon e o projeto tem poucos meses, com uma página de download que fica atrás da versão. Serve a quem lê primeiro o aviso sobre o acesso dos agentes e a lista de dados; quem quer uma ferramenta mais enxuta pode comparar o [Jan](/pt/power-local-llm/jan-review) ou o [Nanobrowser](/pt/power-local-llm/nanobrowser-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do LumaBrowser](https://lumabyte.com) — recursos, plataformas, downloads e passos iniciais, verificados em 25 de dezembro de 2026.',
          '[Política de privacidade](https://lumabyte.com/privacy) — práticas de dados e indicação da empresa.',
          '[LumaBrowser no GitHub](https://github.com/amurgola/LumaBrowser) — README, níveis de hardware, lista de dados enviados e licença.',
          '[Versão 2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12) — data de lançamento e arquivos do instalador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do BrowserOS](/pt/power-local-llm/browseros-review) — um navegador de IA baseado em Chromium com modelos de chat locais.',
          '[Análise do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — um agente de navegador em um painel lateral.',
          '[Análise do Jan](/pt/power-local-llm/jan-review) — um app de chat offline com motor próprio.',
          '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um navegador de modelos e servidor local.',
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
    title: 'LumaBrowserレビュー：エージェントがタブで見られるもの',
    seoTitle: 'LumaBrowser：エージェントが見られるログイン中のタブ',
    intro: 'LumaBrowserは、Windows・macOS・Linux向けの無料のAGPLライセンスのデスクトップブラウザーです。言語・画像・動画・音声のモデルを自分のコンピューターで動かし、ログイン中のタブでエージェントに作業させることもできます。所有者は米オハイオ州の企業Lumabyte, LLCです。このレビューは公式サイト、プライバシーページ、GitHubのREADME、リリース2.3.12を2026年12月25日に確認した内容をまとめたもので、PromptQuorumはLumaBrowserをインストールも検証もしていません。',
    metaDescription: 'LumaBrowserは無料のAGPLブラウザーでローカルモデルを動かしますが、接続したエージェントはログイン中のタブを見られ、利用状況の送信は初期設定でオンです。',
    twitterDescription: 'LumaBrowserは無料のブラウザーでローカルモデルを動かしますが、接続したエージェントはあなたと同じ画面を見られ、利用状況の送信は初期設定でオンです。情報源の記載と未確認点を整理しました。',
    audience: 'LumaBrowserが自分のコンピューターで何を動かすのか、接続したエージェントに何が見えるのか、何が外部へ送られるのか、情報源が未確認のままにしている点は何かを知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LumaBrowser レビュー',
    targetKeywords: [
      'lumabrowser レビュー',
      'lumabrowser ローカルai',
      'ローカルaiブラウザー',
      'ブラウザーエージェント mcp',
      'lumabrowser プライバシー',
      'lumabrowser agpl',
      'llama.cpp ブラウザー',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC with NVIDIA, AMD or Intel GPU',
      'Linux PC',
    ],
    leadAnswerBlock: '**LumaBrowser（バージョン2.3.12、2026年12月25日公開）は、ローカルの言語・画像・音声モデルを動かす無料のAGPLブラウザーで、接続したエージェントがブラウザーで見られるものはすべて、その背後のモデルも見られるとREADMEは警告しています。** **READMEによると、クラウドモデルを選ばない限りチャットとファイルはお使いのコンピューターに残りますが、利用状況の送信とアップデート確認は初期設定で開発元へ送られます。**',
    quickAnswerTop: {
      ja: {
        question: 'LumaBrowserはすべてを自分のコンピューターに留めますか。',
        answer: '開発元によると、閲覧内容、チャット、モデル、生成したメディア、ファイルはお使いのマシンに残り、クラウドモデルを選ばない限りチャットに入力した内容はどこにも送られません。5分ごとの利用状況の送信とアップデート確認は初期設定でlumabyte.comへ送られ、設定でオフにできます。',
        bullets: [
          'Windows（x64とArm64）、Apple SiliconのmacOS、Linuxで動作します。',
          '無料でオープンソース（AGPL-3.0-or-later）です。商用ライセンスは別に提供されています。',
          'MCP・WebDriver・CDP経由のエージェント接続により、モデルがブラウザーにアクセスできます。',
          '速度はグラフィックスカード次第です。開発元によると、ダウンロード前に適合の目安が表示されます。',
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
        label: 'LumaBrowserをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'LumaBrowserとは',
        anchor: 'what-is-lumabrowser',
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
            text: 'LumaBrowserは、ローカルモデルの実行環境、チャット、画像・音声ツール、外部エージェントとの接続をまとめた無料のデスクトップブラウザーです。',
          },
          {
            type: 'plain-terms',
            text: 'ハードウェアに合ったモデルをダウンロードし、チャットしたり、エージェントに代わりにブラウジングさせたりできます。Claude CodeやPlaywrightなどのツールも接続できます。開発元によると、クラウドモデルを選ばない限り何もマシンの外へ出ません。',
          },
        ],
        items: [
          '保守状況：リポジトリは2026年10月9日に作成され、リリース2.3.12は2026年12月25日に公開されたため、放置プロジェクトの警告は該当しません。',
          'ライセンス：READMEによるとAGPL-3.0-or-laterです。非公開の改変向けにLumabyte, LLCが商用ライセンスを提供しています。',
          'インストーラー：はじめ方のページには、WindowsのSmartScreen警告と、macOSの「開発元を確認できない」警告が記載されています。Mac版はApple Siliconのみです。',
          '開発元：READMEと利用規約によると、米オハイオ州の企業Lumabyte, LLCです。',
          '根拠：公式サイト、プライバシーページ、README、リリースページを2026年12月25日に確認しました。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはLumaBrowserをインストール・実行・検証していません。以下のプライバシー・速度・精度に関する記述は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LumaBrowserをインストールする前に',
        content: '**LumaBrowserはログイン済みのブラウザーをエージェントに渡せるため、接続をオンにする前に、どのエージェントをつなぐかを決めてください。**',
        items: [
          'ざっと見ただけでは分からない点：[README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools)は、MCP・WebDriver・CDPのクライアントが見られるものはその背後のモデルにも見えること、またDockerではポート3000のREST APIが初期設定でキーを要求しないことを警告しています。',
          '既知の制限：開発元によると、バージョン・プラットフォーム・マシンIDを含む利用状況の送信が初期設定で5分ごとにlumabyte.comへ送られます。Mac版にはApple Siliconが必要で、Macでの画像生成はCPUで動きます。',
          'ご注意：READMEは音声機能の一つとして音声クローンを挙げていますが、同意に関する案内はありません。使用する権利のある音声だけをクローンしてください。',
          '代替候補：[BrowserOS](/ja/power-local-llm/browseros-review)、[Nanobrowser](/ja/power-local-llm/nanobrowser-review)、[Jan](/ja/power-local-llm/jan-review)。',
          'このページで分かること：外部へ送られるものの一覧、エージェントのアクセスに関する警告、プラットフォームごとの制限をまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはLumaBrowserをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-lumabrowser',
        title: 'LumaBrowserとは',
        content: [
          '**LumaBrowserは、ローカルの言語・画像・動画・音声モデルの実行環境、Web閲覧付きのチャット、タブ内で動くエージェントをまとめた、Chromiumベースのデスクトップブラウザーです。** [公式サイト](https://lumabyte.com)によると、別々のモデルサーバー、チャット画面、画像ツール、音声環境を1つのアプリに置き換えることを目指しています。',
          'OpenAIとAnthropic互換のローカルAPI、コマンドラインツール、MCP・ACP・WebDriver・CDP経由の外部エージェント接続も備えています。コードは[amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**LumaBrowserはGitHubのリリースページからダウンロードするか、端末で1つのコマンドを実行して起動します。Windows・Mac・Linux向けのファイルは下記のとおりです。**',
        ],
        columns: [
          'システム',
          'ダウンロード',
        ],
        rows: [
          {
            'システム': 'Windows（x64）',
            'ダウンロード': '[LumaBrowser.Setup.2.3.12.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12.exe)',
          },
          {
            'システム': 'Windows（Arm64）',
            'ダウンロード': '[LumaBrowser.Setup.2.3.12-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12-arm64.exe)',
          },
          {
            'システム': 'Windows（ポータブル）',
            'ダウンロード': '[LumaBrowser-2.3.12-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-portable.exe)',
          },
          {
            'システム': 'Mac（Apple Silicon）',
            'ダウンロード': '[LumaBrowser-2.3.12-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.dmg)',
          },
          {
            'システム': 'Linux（x64）',
            'ダウンロード': '[LumaBrowser-2.3.12.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12.AppImage)',
          },
          {
            'システム': 'Linux（arm64）',
            'ダウンロード': '[LumaBrowser-2.3.12-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.AppImage)',
          },
          {
            'システム': '端末（Node 18以降）',
            'ダウンロード': 'npx lumabrowser start（READMEのコマンド）',
          },
          {
            'システム': '公式サイト',
            'ダウンロード': '[lumabyte.com](https://lumabyte.com)',
          },
          {
            'システム': 'プライバシーポリシー',
            'ダウンロード': '[lumabyte.com/privacy](https://lumabyte.com/privacy)',
          },
          {
            'システム': 'ソースコード',
            'ダウンロード': '[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)',
          },
          {
            'システム': '価格とライセンス',
            'ダウンロード': '無料。AGPL-3.0-or-later、商用ライセンスは要問い合わせ',
          },
        ],
        note: '確認したバージョン：GitHubのリリースページによると2.3.12で、2026年12月25日に公開されています。同日に確認したはじめ方のページでは、ファイル名にまだバージョン2.2.6が表示されていました。同ページによると、Windowsでは「Windows によってPCが保護されました」というSmartScreenの画面（詳細情報、実行）が表示されることがあり、macOSでは開発元を確認できないと表示されることがあります（右クリックして開く）。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要な環境',
        content: [
          '**LumaBrowserにはWindows、Apple SiliconのMac、またはLinuxが必要で、開発元はビデオメモリに応じてハードウェアを3段階に分けています。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': '対応OS',
            '情報源の記載': 'Windows x64またはArm64、Apple SiliconのmacOS（M1以降）、Linux x64またはarm64のAppImage',
          },
          {
            '項目': 'ノートPC向け',
            '情報源の記載': 'ビデオメモリ8 GB未満またはGPUなし：小型の言語モデル、音声',
          },
          {
            '項目': 'ゲーミング向け',
            '情報源の記載': '8～24 GB：中規模の言語モデルと画像生成',
          },
          {
            '項目': 'ハイエンド向け',
            '情報源の記載': '24 GB以上、または32 GB以上のMac：大型モデルと動画。音楽生成には約34 GBが必要',
          },
          {
            '項目': 'GPU対応',
            '情報源の記載': 'NVIDIA、AMD、Intel、Qualcomm Adreno、Apple Silicon。各ランタイムにCPU版あり',
          },
          {
            '項目': 'ディスク',
            '情報源の記載': 'はじめ方のページによるとインストーラーは約160 MB。モデルは別途必要',
          },
        ],
        note: '段階はREADMEによると最も大きい単一カードで決まります。Macでは画像生成がCPUで動くため、ゲーミング向けのグラフィックスカードより時間がかかります。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて公式サイトまたはREADMEの記載で、いずれも検証していません。**',
        ],
        items: [
          '**ローカルモデル。** llama.cppとMLXのランタイム。ダウンロード前に各モデルへ適合バッジと予測速度が表示され、LM Studio、Ollama、Hugging Faceのキャッシュにあるモデルを連携できます。',
          '**画像・動画・音楽・音声。** 画像・動画・音楽の生成、音声認識、音声合成、音声クローン。READMEにはクローンに関する同意の案内はありません。',
          '**エージェントとコーディング。** 名前付きエージェント、端末とエディターでも動くコーディングエージェント、設定から行うClaude Code・Codex・Cline・OpenCodeとの接続。',
          '**コンピューター操作。** エージェントはデスクトップ上の他のアプリを操作でき、READMEによるとパスワード欄や決済の前には必ず確認します。',
          '**ローカルAPI。** 127.0.0.1:8317のOpenAI・Anthropic互換API、およびWebDriverとCDPのポート。いずれも初期設定ではオフです。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**READMEによると、閲覧内容、チャット、モデル、生成したメディア、ファイルはお使いのマシンに残り、クラウドモデルを選ばない限りチャットに入力した内容は送られません。** 外部へ送られるものも列挙されています。5分ごとの利用状況の送信（バージョン、プラットフォーム、マシンID）とアップデート確認がlumabyte.comへ送られ、どちらも初期設定でオンです。',
          'その他の通信は利用時に発生します。Googleからの拡張機能のダウンロード、CivitAIの検索とダウンロード、広告ブロックのリスト、各ホストからのランタイムとモデルです。利用状況の送信とアップデート確認は設定でオフにでき、READMEによると機能は利用状況の送信に依存しません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明です。PromptQuorumはコードもネットワーク通信も確認しておらず、クラウドモデル提供元が何を保持するかは、その提供元の規約によります。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**モデル、チャット、ブラウザーを1つのアプリで使いたい方。** 上記の段階に合うグラフィックスカードまたはApple SiliconのMacをお持ちの場合です。',
          '**コーディングエージェント用にローカルのブラウザーを使いたい開発者。** 接続用のポートをlocalhostのままにできる方です。',
          '**エージェントのアクセスと送信データの一覧を先に読む方。** 接続したエージェントはあなたと同じタブを見るためです。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**完全ローカルでの動作。** PromptQuorumはネットワーク通信を確認していません。プライバシーに関する記述は開発元のものです。',
          '**エージェントの安全性。** 接続したエージェントからログイン中のセッションをどこまで守れるか。READMEは信頼できるエージェントだけを接続するよう勧めています。',
          '**ダウンロードページのバージョン。** はじめ方のページはGitHubのリリースより古いバージョンを示していました。',
          '**成熟度。** リポジトリは2026年10月に作られ、ライセンスはデュアルで、貢献者向けの契約があります。独立した監査は見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応プラットフォーム',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[BrowserOS](/ja/power-local-llm/browseros-review)',
            '対応プラットフォーム': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'ChatモードでローカルのOllamaやLM Studioのモデルを使えるChromiumベースのAIブラウザー',
          },
          {
            'アプリ': '[Nanobrowser](/ja/power-local-llm/nanobrowser-review)',
            '対応プラットフォーム': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'サイドパネルで動くChrome・Edge拡張のエージェント。モデルは同梱されない',
          },
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '対応プラットフォーム': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache 2.0の派生',
            '主な違い': '独自エンジンのオフラインチャットアプリ。Webブラウザーではない',
          },
          {
            'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
            '対応プラットフォーム': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／プロプライエタリ',
            '主な違い': '洗練されたGUIのモデルブラウザーとローカルサーバー。クローズドソース',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格・ライセンス・対応プラットフォームは各アプリの公式ページでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'エージェントは私がログインしているサイトを見られますか。',
            a: 'READMEによると、接続した場合は見られます。MCP・WebDriver・CDPのクライアントが見られるものは、その背後のモデルにも見えます。READMEは信頼できるエージェントだけを接続し、ポートをlocalhostに保つよう勧めており、保存されたパスワードがモデルに表示されることはないとしています。',
          },
          {
            q: 'LumaBrowserは開発元に何を送りますか。',
            a: 'READMEには、5分ごとの利用状況の送信（バージョン、プラットフォーム、マシンID）とアップデート確認が挙げられており、どちらも初期設定でオンで、設定でオフにできます。PromptQuorumは通信を確認していません。',
          },
          {
            q: 'IntelのMacで動きますか。',
            a: 'READMEとはじめ方のページでは、MacのダウンロードはApple Silicon（M1以降）のみです。',
          },
          {
            q: '企業でも使えますか。',
            a: 'READMEによると、改変していない公式ビルドを企業内で実行する場合も追加の手続きは不要です。改変版の公開や、ネットワーク経由で他者向けに実行する場合はAGPLの対象となり、商用ライセンスも用意されています。ご自身のケースについてはライセンス本文をご確認ください。',
          },
          {
            q: 'LumaBrowserの最新バージョンは何ですか。',
            a: 'GitHubの最新リリースは[2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12)で、2026年12月25日に公開されました。2026年12月25日に確認しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'LumaBrowserは、ローカルの言語・画像・音声モデル、チャット、エージェント接続を1つのアプリにまとめた無料のオープンソースブラウザーで、外部へ送られるものの一覧も公開されています。一方で、利用状況の送信は初期設定でオンで、接続したエージェントはログイン中のタブを見られ、Mac版にはApple Siliconが必要です。プロジェクトは数か月前に始まったばかりで、ダウンロードページはリリースに追いついていません。エージェントのアクセスに関する警告と送信データの一覧を先に読む方に向いており、より用途の絞られたツールをお探しなら[Jan](/ja/power-local-llm/jan-review)や[Nanobrowser](/ja/power-local-llm/nanobrowser-review)と比べてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[LumaBrowser公式サイト](https://lumabyte.com) — 機能、プラットフォーム、ダウンロード、はじめ方の手順。2026年12月25日に確認。',
          '[プライバシーポリシー](https://lumabyte.com/privacy) — データの取り扱いと会社に関する記載。',
          '[GitHubのLumaBrowser](https://github.com/amurgola/LumaBrowser) — README、ハードウェアの段階、送信データの一覧、ライセンス。',
          '[リリース2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12) — 公開日とインストーラーのファイル。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[BrowserOSのレビュー](/ja/power-local-llm/browseros-review) — ローカルのチャットモデルを使えるChromiumベースのAIブラウザー。',
          '[Nanobrowserのレビュー](/ja/power-local-llm/nanobrowser-review) — サイドパネルで動くブラウザーエージェント。',
          '[Janのレビュー](/ja/power-local-llm/jan-review) — 独自エンジンのオフラインチャットアプリ。',
          '[LM Studioのレビュー](/ja/power-local-llm/lm-studio-review) — モデルブラウザーとローカルサーバー。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'LumaBrowser 评测：它的代理能在标签页里看到什么',
    seoTitle: 'LumaBrowser：代理能看到你已登录的标签页',
    intro: 'LumaBrowser 是一款免费、采用 AGPL 许可的桌面浏览器，支持 Windows、macOS 和 Linux，可在你自己的电脑上运行语言、图像、视频和语音模型，也能让代理在你已登录的标签页中工作。它归美国俄亥俄州公司 Lumabyte, LLC 所有。本评测依据官方网站、隐私页面、GitHub README 和 2.3.12 版本发布页，阅读日期为 2026年12月25日；PromptQuorum 未安装也未测试 LumaBrowser。',
    metaDescription: 'LumaBrowser 在免费的 AGPL 浏览器中运行本地模型，但已连接的代理能看到你已登录的标签页，且使用情况上报默认开启，来源也留有未确认之处。',
    twitterDescription: 'LumaBrowser 在免费浏览器中运行本地模型，但已连接的代理能看到你所看到的内容，使用情况上报默认开启。来源怎么说、还有哪些未确认。',
    audience: '想了解 LumaBrowser 在自己电脑上运行什么、连接的代理能看到什么、哪些数据会离开设备，以及来源尚未确认哪些说法的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LumaBrowser 评测',
    targetKeywords: [
      'lumabrowser 评测',
      'lumabrowser 本地ai',
      '本地 ai 浏览器',
      '浏览器代理 mcp',
      'lumabrowser 隐私',
      'lumabrowser agpl',
      'llama.cpp 浏览器',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC with NVIDIA, AMD or Intel GPU',
      'Linux PC',
    ],
    leadAnswerBlock: '**LumaBrowser（2.3.12 版，2026年12月25日发布）是一款免费的 AGPL 浏览器，可运行本地语言、图像和语音模型；README 警告，已连接的代理在你的浏览器里能看到的内容，它背后的模型也能看到。** **根据 README，除非你选择云端模型，聊天和文件都留在你的电脑上，而使用情况上报和更新检查默认会发送给开发者。**',
    quickAnswerTop: {
      zh: {
        question: 'LumaBrowser 会把所有内容都留在我的电脑上吗？',
        answer: '开发者表示，你的浏览记录、聊天、模型、生成的媒体和文件都留在你的设备上，除非你选择云端模型，否则你在聊天中输入的内容不会被发送到任何地方。每五分钟一次的使用情况上报和更新检查默认会发往 lumabyte.com，可在设置中关闭。',
        bullets: [
          '可在 Windows（x64 和 Arm64）、搭载 Apple Silicon 的 macOS 和 Linux 上运行。',
          '免费开源，采用 AGPL-3.0-or-later；另提供商业许可。',
          '通过 MCP、WebDriver 和 CDP 连接的代理会让模型能够访问你的浏览器。',
          '速度取决于你的显卡；开发者称，应用会在下载前显示适配估算。',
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
        label: '安装 LumaBrowser 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'LumaBrowser 是什么？',
        anchor: 'what-is-lumabrowser',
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
            text: 'LumaBrowser 是一款免费的桌面浏览器，集成了本地模型运行环境、聊天、图像和语音工具，并支持连接外部代理。',
          },
          {
            type: 'plain-terms',
            text: '你下载与自己硬件相匹配的模型，与它聊天或让代理替你浏览，还可以接入 Claude Code 或 Playwright 等工具；开发者称，除非你选择云端模型，否则不会有数据离开设备。',
          },
        ],
        items: [
          '维护情况：仓库创建于 2026年10月9日，2.3.12 版发布于 2026年12月25日，因此不适用项目停更警告。',
          '许可证：根据 README 为 AGPL-3.0-or-later；Lumabyte, LLC 为私有修改提供商业许可。',
          '安装包：入门页面描述了 Windows 的 SmartScreen 提示和 macOS 的“无法验证开发者”提示；Mac 版仅支持 Apple Silicon。',
          '开发者：根据 README 和服务条款，为美国俄亥俄州公司 Lumabyte, LLC。',
          '依据：官方网站、隐私页面、README 和版本发布页，阅读日期 2026年12月25日，未经实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测试 LumaBrowser。下文关于隐私、速度和准确性的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 LumaBrowser 之前',
        content: '**LumaBrowser 可以把你已登录的浏览器交给代理，因此在开启任何连接之前，请先决定要接入哪些代理。**',
        items: [
          '快速浏览看不到的内容：[README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) 警告，MCP、WebDriver 或 CDP 客户端能看到的内容，其背后的模型也能看到；在 Docker 中，其 3000 端口的 REST API 默认不需要密钥。',
          '已知限制：开发者称，包含版本、平台和设备 ID 的使用情况上报默认每五分钟发送一次到 lumabyte.com，Mac 版需要 Apple Silicon，Mac 上的图像生成在 CPU 上运行。',
          '请注意：README 把语音克隆列为语音功能之一，但没有给出同意方面的指引，因此请只克隆你有权使用的声音。',
          '替代方案：[BrowserOS](/zh/power-local-llm/browseros-review)、[Nanobrowser](/zh/power-local-llm/nanobrowser-review) 或 [Jan](/zh/power-local-llm/jan-review)。',
          '本页补充：把外发数据清单、代理访问警告和各平台限制汇总在一处。',
        ],
        note: '阅读日期 2026年12月25日；PromptQuorum 未安装也未测试 LumaBrowser。',
      },
      overview: {
        id: 'what-is-lumabrowser',
        title: 'LumaBrowser 是什么？',
        content: [
          '**LumaBrowser 是基于 Chromium 的桌面浏览器，集成了本地语言、图像、视频和语音模型的运行环境、可联网浏览的聊天，以及在你的标签页中工作的代理。** 根据[官方网站](https://lumabyte.com)，它希望用一个应用取代单独的模型服务器、聊天界面、图像工具和语音套件。',
          '它还提供兼容 OpenAI 和 Anthropic 的本地 API、命令行工具，以及通过 MCP、ACP、WebDriver 和 CDP 连接外部代理的方式。代码位于 [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        itemHeadings: true,
        content: [
          '**LumaBrowser 可从 GitHub 发布页下载，或用一条终端命令启动；Windows、Mac 和 Linux 的文件列在下方。**',
        ],
        columns: [
          '系统',
          '下载',
        ],
        rows: [
          {
            '系统': 'Windows（x64）',
            '下载': '[LumaBrowser.Setup.2.3.12.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12.exe)',
          },
          {
            '系统': 'Windows（Arm64）',
            '下载': '[LumaBrowser.Setup.2.3.12-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12-arm64.exe)',
          },
          {
            '系统': 'Windows（便携版）',
            '下载': '[LumaBrowser-2.3.12-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-portable.exe)',
          },
          {
            '系统': 'Mac（Apple Silicon）',
            '下载': '[LumaBrowser-2.3.12-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.dmg)',
          },
          {
            '系统': 'Linux（x64）',
            '下载': '[LumaBrowser-2.3.12.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12.AppImage)',
          },
          {
            '系统': 'Linux（arm64）',
            '下载': '[LumaBrowser-2.3.12-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.AppImage)',
          },
          {
            '系统': '终端（Node 18 或更高）',
            '下载': 'npx lumabrowser start（README 中的命令）',
          },
          {
            '系统': '官方网站',
            '下载': '[lumabyte.com](https://lumabyte.com)',
          },
          {
            '系统': '隐私政策',
            '下载': '[lumabyte.com/privacy](https://lumabyte.com/privacy)',
          },
          {
            '系统': '源代码',
            '下载': '[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)',
          },
          {
            '系统': '价格与许可证',
            '下载': '免费；AGPL-3.0-or-later，商业许可需另行咨询',
          },
        ],
        note: '评测版本：2.3.12，根据 GitHub 发布页于 2026年12月25日发布。同一天阅读的入门页面，其文件名中仍显示 2.2.6 版。该页面称，Windows 可能弹出“Windows 已保护你的电脑”的 SmartScreen 提示（点击更多信息，再点运行），macOS 可能提示无法验证开发者（右键点击，选择打开）。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '配置要求',
        content: [
          '**LumaBrowser 需要 Windows、Apple Silicon Mac 或 Linux，开发者按显存把硬件分为三个档次。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源说明': 'Windows x64 或 Arm64，搭载 Apple Silicon 的 macOS（M1 或更新），Linux x64 或 arm64 AppImage',
          },
          {
            '项目': '笔记本档',
            '来源说明': '显存不足 8 GB 或无 GPU：小型语言模型、语音',
          },
          {
            '项目': '游戏档',
            '来源说明': '8 至 24 GB：中型语言模型和图像生成',
          },
          {
            '项目': '高端档',
            '来源说明': '24 GB 或以上，或 32 GB 以上的 Mac：大型模型和视频；音乐生成约需 34 GB',
          },
          {
            '项目': 'GPU 支持',
            '来源说明': 'NVIDIA、AMD、Intel、Qualcomm Adreno 和 Apple Silicon；每个运行环境都有 CPU 版',
          },
          {
            '项目': '磁盘',
            '来源说明': '根据入门页面，安装包约 160 MB；模型另计',
          },
        ],
        note: '根据 README，档次按你最大的单张显卡划分。Mac 上的图像生成在 CPU 上运行，因此比游戏显卡更慢。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自官方网站或 README；均未经测试。**',
        ],
        items: [
          '**本地模型。** llama.cpp 和 MLX 运行环境；下载前每个模型都会显示适配徽章和预估速度，已在 LM Studio、Ollama 或 Hugging Face 缓存中的模型可以直接关联。',
          '**图像、视频、音乐和语音。** 图像、视频和音乐生成、语音转文字、文字转语音以及语音克隆；README 没有给出克隆的同意指引。',
          '**代理与编程。** 命名代理、同样可在终端和编辑器中运行的编程代理，以及在设置中为 Claude Code、Codex、Cline 和 OpenCode 建立的连接。',
          '**电脑操作。** 代理可以操作桌面上的其他应用，并且根据 README，在遇到密码输入框或结账时总会先询问。',
          '**本地 API。** 位于 127.0.0.1:8317 的兼容 OpenAI 和 Anthropic 的 API，以及 WebDriver 和 CDP 端口，默认均为关闭。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**README 称，你的浏览记录、聊天、模型、生成的媒体和文件都留在你的设备上，除非你选择云端模型，否则你在聊天中输入的内容不会被发送。** 它列出了会外发的内容：每五分钟一次的使用情况上报（版本、平台和设备 ID）和更新检查，发往 lumabyte.com，两者默认开启。',
          '其他连接在使用时发生：从 Google 下载扩展、CivitAI 的搜索和下载、广告拦截列表，以及来自各托管方的运行环境和模型。使用情况上报和更新检查可在设置中关闭，README 称没有任何功能依赖该上报。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法。PromptQuorum 未检查代码或网络流量，云端模型提供方保留哪些数据，取决于该提供方自己的条款。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想把模型、聊天和浏览器放进一个应用的用户**，并且拥有符合档次的显卡或 Apple Silicon Mac。',
          '**想为编程代理使用本地浏览器的开发者**，并且会把连接端口保持在 localhost。',
          '**会先阅读代理访问和外发数据清单的人**，因为已连接的代理看到的标签页与你相同。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**纯本地运行。** PromptQuorum 未检查网络流量；隐私说法均来自开发者。',
          '**代理安全性。** 应用在多大程度上能保护已登录会话免受已连接代理的影响；README 建议只连接你信任的代理。',
          '**下载页面的版本。** 入门页面给出的版本比 GitHub 发布页更旧。',
          '**成熟度。** 仓库创建于 2026年10月，许可为双重许可并附带贡献者协议；未发现独立审计。',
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
            '应用': '[BrowserOS](/zh/power-local-llm/browseros-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '基于 Chromium 的 AI 浏览器，聊天模式可使用本地 Ollama 或 LM Studio 模型',
          },
          {
            '应用': '[Nanobrowser](/zh/power-local-llm/nanobrowser-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '侧边栏中的 Chrome 和 Edge 扩展代理；不自带模型',
          },
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache 2.0 变体',
            '主要区别': '带自有引擎的离线聊天应用；不是网页浏览器',
          },
          {
            '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / 专有',
            '主要区别': '界面精致的模型浏览器和本地服务器；闭源',
          },
        ],
        note: '竞品信息经常变化，请以各应用自己的页面为准，确认其当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '代理能看到我已登录的网站吗？',
            a: '根据 README，如果你连接了代理就能看到：MCP、WebDriver 或 CDP 客户端能看到的内容，其背后的模型也能看到。README 建议只连接你信任的代理，并把端口保持在 localhost，还称已保存的密码从不会展示给模型。',
          },
          {
            q: 'LumaBrowser 会向开发者发送什么？',
            a: 'README 列出了每五分钟一次的使用情况上报（版本、平台和设备 ID）和更新检查，两者默认开启，可在设置中关闭。PromptQuorum 未检查其流量。',
          },
          {
            q: '能在 Intel Mac 上运行吗？',
            a: 'README 和入门页面只列出了 Apple Silicon（M1 或更新）的 Mac 下载。',
          },
          {
            q: '公司可以使用吗？',
            a: '根据 README，运行未经修改的官方版本（包括在公司内部）无需任何额外手续；发布修改版，或通过网络为他人运行修改版，适用 AGPL，并有商业许可可选。请根据你的情况查阅许可证文本。',
          },
          {
            q: 'LumaBrowser 的最新版本是什么？',
            a: 'GitHub 上的最新版本是 [2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12)，发布于 2026年12月25日。核对日期为 2026年12月25日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'LumaBrowser 是一款免费开源浏览器，把本地语言、图像和语音模型、聊天与代理连接集成在一个应用中，并公布了哪些数据会离开设备。不足在于，使用情况上报默认开启，已连接的代理能看到你已登录的标签页，Mac 版需要 Apple Silicon，项目只有几个月，下载页面也落后于最新版本。它适合会先阅读代理访问警告和数据清单的人；想要功能更集中的工具，可以对比 [Jan](/zh/power-local-llm/jan-review) 或 [Nanobrowser](/zh/power-local-llm/nanobrowser-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[LumaBrowser 官方网站](https://lumabyte.com) — 功能、平台、下载和入门步骤，核对日期 2026年12月25日。',
          '[隐私政策](https://lumabyte.com/privacy) — 数据处理方式和公司信息。',
          '[GitHub 上的 LumaBrowser](https://github.com/amurgola/LumaBrowser) — README、硬件档次、外发数据清单和许可证。',
          '[2.3.12 版本发布页](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12) — 发布日期和安装文件。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[BrowserOS 评测](/zh/power-local-llm/browseros-review) — 带本地聊天模型的 Chromium AI 浏览器。',
          '[Nanobrowser 评测](/zh/power-local-llm/nanobrowser-review) — 侧边栏中的浏览器代理。',
          '[Jan 评测](/zh/power-local-llm/jan-review) — 带自有引擎的离线聊天应用。',
          '[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 模型浏览器和本地服务器。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'مراجعة LumaBrowser: ما الذي يراه وكلاؤه في علامات التبويب لديك',
    seoTitle: 'LumaBrowser: ما يراه الوكلاء في علامات تبويبك المفتوحة',
    intro: 'LumaBrowser متصفح سطح مكتب مجاني برخصة AGPL لأنظمة Windows وmacOS وLinux، يشغّل نماذج اللغة والصور والفيديو والصوت على حاسوبك، ويمكنه أن يتيح للوكلاء العمل في علامات التبويب التي سجّلت الدخول فيها. تملكه شركة Lumabyte, LLC في ولاية أوهايو. تعكس هذه المراجعة الموقع الرسمي وصفحة الخصوصية وملف README على GitHub والإصدار 2.3.12، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum المتصفح ولم تختبره.',
    metaDescription: 'يشغّل LumaBrowser نماذج محلية في متصفح AGPL مجاني، لكن الوكلاء المتصلين يرون علامات تبويبك المسجَّل الدخول فيها، وإشعار الاستخدام مفعّل.',
    twitterDescription: 'يشغّل LumaBrowser نماذج محلية في متصفح مجاني، لكن الوكلاء المتصلين يرون ما تراه، وإرسال بيانات الاستخدام مفعّل افتراضيًا. ما تقوله المصادر وما تتركه دون تأكيد.',
    audience: 'من يريدون معرفة ما يشغّله LumaBrowser على حاسوبهم، وما يستطيع الوكيل المتصل رؤيته، وما يغادر الجهاز، وما تتركه المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LumaBrowser',
    targetKeywords: [
      'مراجعة lumabrowser',
      'lumabrowser ذكاء اصطناعي محلي',
      'متصفح ذكاء اصطناعي محلي',
      'وكيل متصفح mcp',
      'lumabrowser الخصوصية',
      'lumabrowser agpl',
      'متصفح llama.cpp',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC with NVIDIA, AMD or Intel GPU',
      'Linux PC',
    ],
    leadAnswerBlock: '**LumaBrowser (الإصدار 2.3.12، نُشر في 25 ديسمبر 2026) متصفح AGPL مجاني يشغّل نماذج لغة وصور وصوت محلية، ويحذّر ملف README من أن كل ما يراه وكيل متصل في متصفحك يراه النموذج خلفه أيضًا.** **بحسب README، تبقى المحادثات والملفات على حاسوبك ما لم تختر نموذجًا سحابيًا، بينما يُرسَل افتراضيًا إلى المطوّر إشعار استخدام وفحص للتحديثات.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي LumaBrowser كل شيء على حاسوبي؟',
        answer: 'بحسب المطوّر، يبقى التصفح والمحادثات والنماذج والوسائط المولَّدة والملفات على جهازك، ولا يُرسَل أي شيء تكتبه في محادثة ما لم تختر نموذجًا سحابيًا. أما إشعار الاستخدام كل خمس دقائق وفحص التحديثات فيُرسَلان افتراضيًا إلى lumabyte.com ويمكن إيقافهما من الإعدادات.',
        bullets: [
          'يعمل على Windows (x64 وArm64) وmacOS بمعالج Apple Silicon وLinux.',
          'مجاني ومفتوح المصدر برخصة AGPL-3.0-or-later؛ وتُعرض رخصة تجارية بشكل منفصل.',
          'اتصالات الوكلاء عبر MCP وWebDriver وCDP تمنح النموذج وصولًا إلى متصفحك.',
          'تعتمد السرعة على بطاقة الرسومات؛ وبحسب المطوّر يعرض التطبيق تقديرًا للملاءمة قبل التنزيل.',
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
        label: 'قبل تثبيت LumaBrowser',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو LumaBrowser؟',
        anchor: 'what-is-lumabrowser',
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
            text: 'LumaBrowser متصفح سطح مكتب مجاني يجمع بيئات تشغيل النماذج المحلية والمحادثة وأدوات الصور والصوت وطريقة لربط وكلاء خارجيين.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل نموذجًا مناسبًا لعتادك، وتحادثه أو تدع وكيلًا يتصفح نيابةً عنك، ويمكنك ربط أدوات مثل Claude Code أو Playwright؛ وبحسب المطوّر لا يغادر شيء الجهاز ما لم تختر نموذجًا سحابيًا.',
          },
        ],
        items: [
          'الصيانة: أُنشئ المستودع في 9 أكتوبر 2026 ونُشر الإصدار 2.3.12 في 25 ديسمبر 2026، لذلك لا ينطبق تحذير المشروع المتوقف.',
          'الرخصة: AGPL-3.0-or-later بحسب README؛ وتعرض Lumabyte, LLC رخصة تجارية للتعديلات الخاصة.',
          'المثبّتات: تصف صفحة البدء تنبيه SmartScreen في Windows وتنبيه المطوّر غير الموثّق في macOS؛ وإصدارات Mac لمعالجات Apple Silicon فقط.',
          'الجهة المطوِّرة: Lumabyte, LLC، شركة في ولاية أوهايو بحسب README وصفحة الشروط.',
          'الأساس: الموقع الرسمي وصفحة الخصوصية وREADME وصفحة الإصدار، قُرئت في 25 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum المتصفح ولم تشغّله ولم تختبره. ما يرد أدناه عن الخصوصية والسرعة والدقة هو من كلام المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت LumaBrowser',
        content: '**يمكن لـ LumaBrowser أن يسلّم وكيلًا متصفحك المسجَّل الدخول فيه، لذا حدّد الوكلاء الذين ستربطهم قبل تشغيل أي اتصال.**',
        items: [
          'ما لا تُظهره نظرة سريعة: يحذّر ملف [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) من أن ما يراه عميل MCP أو WebDriver أو CDP يراه النموذج خلفه، ومن أن واجهة REST على المنفذ 3000 لا تطلب مفتاحًا افتراضيًا في Docker.',
          'حدود معروفة: بحسب المطوّر، يُرسَل افتراضيًا كل خمس دقائق إشعار استخدام يتضمن الإصدار والمنصة ومعرّف الجهاز إلى lumabyte.com، وإصدارات Mac تتطلب Apple Silicon، وتوليد الصور على Mac يعمل على المعالج.',
          'تنبيه: يذكر README استنساخ الصوت ضمن ميزات الصوت ولا يقدّم إرشادًا بشأن الموافقة، لذا لا تستنسخ إلا صوتًا يحق لك استخدامه.',
          'البدائل: [BrowserOS](/ar/power-local-llm/browseros-review) أو [Nanobrowser](/ar/power-local-llm/nanobrowser-review) أو [Jan](/ar/power-local-llm/jan-review).',
          'ما تضيفه هذه الصفحة: قائمة ما يغادر الجهاز وتحذير وصول الوكلاء وحدود المنصات في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum LumaBrowser ولم تختبره.',
      },
      overview: {
        id: 'what-is-lumabrowser',
        title: 'ما هو LumaBrowser؟',
        content: [
          '**LumaBrowser متصفح سطح مكتب مبني على Chromium يجمع بيئات تشغيل لنماذج اللغة والصور والفيديو والصوت المحلية، ومحادثة مع تصفح الويب، ووكلاء يعملون في علامات التبويب لديك.** بحسب [الموقع الرسمي](https://lumabyte.com)، يهدف إلى استبدال خادم نماذج ومحادثة وأداة صور ومنظومة صوت منفصلة بتطبيق واحد.',
          'ويتيح كذلك واجهة محلية متوافقة مع OpenAI وAnthropic وأداة سطر أوامر واتصالات لوكلاء خارجيين عبر MCP وACP وWebDriver وCDP. الشيفرة في [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        itemHeadings: true,
        content: [
          '**يُنزَّل LumaBrowser من صفحة إصدارات GitHub أو يُشغَّل بأمر واحد في الطرفية؛ وملفات Windows وMac وLinux مدرجة أدناه.**',
        ],
        columns: [
          'النظام',
          'التنزيل',
        ],
        rows: [
          {
            'النظام': 'Windows (x64)',
            'التنزيل': '[LumaBrowser.Setup.2.3.12.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12.exe)',
          },
          {
            'النظام': 'Windows (Arm64)',
            'التنزيل': '[LumaBrowser.Setup.2.3.12-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12-arm64.exe)',
          },
          {
            'النظام': 'Windows (محمول)',
            'التنزيل': '[LumaBrowser-2.3.12-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-portable.exe)',
          },
          {
            'النظام': 'Mac (Apple Silicon)',
            'التنزيل': '[LumaBrowser-2.3.12-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.dmg)',
          },
          {
            'النظام': 'Linux (x64)',
            'التنزيل': '[LumaBrowser-2.3.12.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12.AppImage)',
          },
          {
            'النظام': 'Linux (arm64)',
            'التنزيل': '[LumaBrowser-2.3.12-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.AppImage)',
          },
          {
            'النظام': 'الطرفية (Node 18 أو أحدث)',
            'التنزيل': 'npx lumabrowser start (الأمر من README)',
          },
          {
            'النظام': 'الموقع',
            'التنزيل': '[lumabyte.com](https://lumabyte.com)',
          },
          {
            'النظام': 'سياسة الخصوصية',
            'التنزيل': '[lumabyte.com/privacy](https://lumabyte.com/privacy)',
          },
          {
            'النظام': 'الشيفرة المصدرية',
            'التنزيل': '[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)',
          },
          {
            'النظام': 'السعر والرخصة',
            'التنزيل': 'مجاني؛ AGPL-3.0-or-later، ورخصة تجارية عند الطلب',
          },
        ],
        note: 'الإصدار الذي رُوجع: 2.3.12، نُشر في 25 ديسمبر 2026 بحسب صفحة إصدارات GitHub. وكانت صفحة البدء، المقروءة في اليوم نفسه، لا تزال تعرض الإصدار 2.2.6 في أسماء الملفات. وتذكر أن Windows قد يعرض نافذة SmartScreen «Windows protected your PC» (مزيد من المعلومات ثم التشغيل على أي حال) وأن macOS قد يقول إنه لا يمكن التحقق من المطوّر (نقرة يمنى ثم فتح).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'ما تحتاجه',
        content: [
          '**يحتاج LumaBrowser إلى Windows أو Mac بمعالج Apple Silicon أو Linux، ويقسّم المطوّر العتاد إلى ثلاث فئات بحسب ذاكرة الفيديو.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Windows x64 أو Arm64، وmacOS بمعالج Apple Silicon (M1 أو أحدث)، وLinux بصيغة AppImage لمعمارية x64 أو arm64',
          },
          {
            'البند': 'فئة الحاسوب المحمول',
            'ما تقوله المصادر': 'أقل من 8 GB من ذاكرة الفيديو أو بلا GPU: نماذج لغة صغيرة وكلام وأصوات',
          },
          {
            'البند': 'فئة الألعاب',
            'ما تقوله المصادر': 'من 8 إلى 24 GB: نماذج لغة متوسطة وتوليد صور',
          },
          {
            'البند': 'الفئة العليا',
            'ما تقوله المصادر': '24 GB أو أكثر، أو Mac بذاكرة 32 GB فأكثر: نماذج كبيرة وفيديو؛ والموسيقى تحتاج نحو 34 GB',
          },
          {
            'البند': 'دعم GPU',
            'ما تقوله المصادر': 'NVIDIA وAMD وIntel وQualcomm Adreno وApple Silicon؛ ونسخ CPU لكل بيئة تشغيل',
          },
          {
            'البند': 'القرص',
            'ما تقوله المصادر': 'المثبّت نحو 160 MB بحسب صفحة البدء؛ وكل نموذج يُضاف إليه',
          },
        ],
        note: 'تُحدَّد الفئات بحسب أكبر بطاقة منفردة لديك، بحسب README. وتوليد الصور على Mac يعمل على المعالج، لذا تستغرق الصور وقتًا أطول من بطاقة رسومات للألعاب.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره الموقع الرسمي أو README؛ ولم يُختبر أيٌّ منها.**',
        ],
        items: [
          '**نماذج محلية.** بيئتا تشغيل llama.cpp وMLX؛ وتظهر شارة ملاءمة وسرعة متوقعة على كل نموذج قبل التنزيل، ويمكن ربط النماذج الموجودة في LM Studio أو Ollama أو ذاكرة Hugging Face المؤقتة.',
          '**الصور والفيديو والموسيقى والصوت.** توليد الصور والفيديو والموسيقى، وتحويل الكلام إلى نص، وتحويل النص إلى كلام، واستنساخ الصوت؛ ولا يقدّم README إرشادًا بشأن الموافقة عند الاستنساخ.',
          '**الوكلاء والبرمجة.** وكلاء مسمّون، ووكيل برمجة يعمل أيضًا في الطرفية والمحرر، واتصالات لـ Claude Code وCodex وCline وOpenCode من الإعدادات.',
          '**التحكم بالحاسوب.** يستطيع الوكيل تشغيل تطبيقات أخرى على سطح مكتبك، وبحسب README يسأل دائمًا قبل حقل كلمة المرور أو الدفع.',
          '**واجهة محلية.** واجهة متوافقة مع OpenAI وAnthropic على 127.0.0.1:8317، ومنفذا WebDriver وCDP، وكلها متوقفة افتراضيًا.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**يقول README إن التصفح والمحادثات والنماذج والوسائط المولَّدة والملفات تبقى على جهازك، وإن ما تكتبه في محادثة لا يُرسَل ما لم تختر نموذجًا سحابيًا.** ويسرد ما يخرج فعلًا: إشعار استخدام (الإصدار والمنصة ومعرّف الجهاز، كل خمس دقائق) وفحص تحديثات إلى lumabyte.com، وكلاهما مفعّل افتراضيًا.',
          'وتحدث اتصالات أخرى عند الاستخدام: تنزيل الإضافات من Google، وعمليات البحث والتنزيل من CivitAI، وقوائم حظر الإعلانات، وبيئات التشغيل والنماذج من مضيفيها. ويمكن إيقاف الإشعار وفحص التحديثات من الإعدادات، ويقول README إن لا ميزة تعتمد على الإشعار.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر. لم تفحص PromptQuorum الشيفرة ولا حركة الشبكة، وما يحتفظ به مزوّد النموذج السحابي تحكمه شروطه الخاصة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريدون النماذج والمحادثة والمتصفح في تطبيق واحد** ولديهم بطاقة رسومات أو Mac بمعالج Apple Silicon تناسب الفئات.',
          '**المطوّرون الذين يريدون متصفحًا محليًا لوكلاء البرمجة** وسيُبقون منافذ الاتصال على localhost.',
          '**من يقرؤون أولًا قائمتي وصول الوكلاء والبيانات المُرسَلة،** لأن الوكلاء المتصلين يرون علامات التبويب نفسها التي تراها.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السلوك المحلي بالكامل.** لم تفحص PromptQuorum حركة الشبكة؛ وأقوال الخصوصية هي أقوال المطوّر.',
          '**أمان الوكلاء.** إلى أي مدى يحمي التطبيق الجلسات المسجَّل الدخول فيها من وكيل متصل؛ وينصح README بربط وكلاء موثوقين فقط.',
          '**إصدار صفحة التنزيل.** ذكرت صفحة البدء إصدارًا أقدم من إصدار GitHub.',
          '**النضج.** المستودع من أكتوبر 2026 والرخصة مزدوجة مع اتفاقية للمساهمين؛ ولم يُعثر على تدقيق مستقل.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفرق الأبرز',
        ],
        rows: [
          {
            'التطبيق': '[BrowserOS](/ar/power-local-llm/browseros-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني / AGPL-3.0',
            'الفرق الأبرز': 'متصفح ذكاء اصطناعي مبني على Chromium يمكن لوضع المحادثة فيه استخدام نماذج Ollama أو LM Studio المحلية',
          },
          {
            'التطبيق': '[Nanobrowser](/ar/power-local-llm/nanobrowser-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني / Apache-2.0',
            'الفرق الأبرز': 'وكيل كإضافة لـ Chrome وEdge في لوحة جانبية؛ بلا نموذج مضمَّن',
          },
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني / نسخة معدّلة من Apache 2.0',
            'الفرق الأبرز': 'تطبيق محادثة دون اتصال بمحرك خاص؛ وليس متصفح ويب',
          },
          {
            'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني / مملوك',
            'الفرق الأبرز': 'متصفح نماذج وخادم محلي بواجهة متقنة؛ مغلق المصدر',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تحقق من السعر والرخصة والمنصات في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستطيع وكيل رؤية المواقع التي سجّلت الدخول فيها؟',
            a: 'بحسب README، نعم إن ربطتَ واحدًا: ما يراه عميل MCP أو WebDriver أو CDP يراه النموذج خلفه. وينصح README بربط وكلاء موثوقين فقط وإبقاء المنافذ على localhost، ويقول إن كلمات المرور المحفوظة لا تُعرض أبدًا على نموذج.',
          },
          {
            q: 'ماذا يرسل LumaBrowser إلى المطوّر؟',
            a: 'يذكر README إشعار استخدام (الإصدار والمنصة ومعرّف الجهاز، كل خمس دقائق) وفحص تحديثات، وكلاهما مفعّل افتراضيًا ويمكن إيقافه من الإعدادات. ولم تفحص PromptQuorum حركة الشبكة.',
          },
          {
            q: 'هل يعمل على Mac بمعالج Intel؟',
            a: 'يسرد README وصفحة البدء تنزيلات Mac لمعالجات Apple Silicon فقط (M1 أو أحدث).',
          },
          {
            q: 'هل يمكن لشركة استخدامه؟',
            a: 'بحسب README، لا يتطلب تشغيل الإصدارات الرسمية غير المعدّلة، ومنه داخل شركة، أي شيء إضافي؛ أما نشر نسخ معدّلة أو تشغيلها للآخرين عبر شبكة فيندرج تحت AGPL، وتتوفر رخصة تجارية. راجع نص الرخصة لحالتك.',
          },
          {
            q: 'ما أحدث إصدار من LumaBrowser؟',
            a: 'أحدث إصدار على GitHub هو [2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12)، نُشر في 25 ديسمبر 2026. جرى التحقق في 25 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'LumaBrowser متصفح مجاني ومفتوح المصدر يجمع نماذج اللغة والصور والصوت المحلية والمحادثة واتصالات الوكلاء في تطبيق واحد، مع قائمة منشورة بما يغادر الجهاز. في المقابل، إشعار الاستخدام مفعّل افتراضيًا، والوكلاء المتصلون يرون علامات تبويبك المسجَّل الدخول فيها، وإصدارات Mac تتطلب Apple Silicon، والمشروع عمره أشهر قليلة وصفحة تنزيله متأخرة عن الإصدار. يناسب من يقرؤون أولًا تحذير وصول الوكلاء وقائمة البيانات؛ ومن يريد أداة أضيق نطاقًا يمكنه مقارنة [Jan](/ar/power-local-llm/jan-review) أو [Nanobrowser](/ar/power-local-llm/nanobrowser-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع LumaBrowser](https://lumabyte.com) — الميزات والمنصات والتنزيلات وخطوات البدء، جرى التحقق في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://lumabyte.com/privacy) — ممارسات البيانات وبيان الشركة.',
          '[LumaBrowser على GitHub](https://github.com/amurgola/LumaBrowser) — README وفئات العتاد وقائمة البيانات المُرسَلة والرخصة.',
          '[الإصدار 2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12) — تاريخ النشر وملفات المثبّت.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة BrowserOS](/ar/power-local-llm/browseros-review) — متصفح ذكاء اصطناعي مبني على Chromium بنماذج محادثة محلية.',
          '[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — وكيل متصفح في لوحة جانبية.',
          '[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق محادثة دون اتصال بمحرك خاص.',
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — متصفح نماذج وخادم محلي.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'LumaBrowser 리뷰: 에이전트가 탭에서 볼 수 있는 것',
    seoTitle: 'LumaBrowser: 에이전트가 로그인한 탭에서 보는 것',
    intro: 'LumaBrowser는 Windows, macOS, Linux용 무료 AGPL 데스크톱 브라우저로, 언어·이미지·영상·음성 모델을 내 컴퓨터에서 실행하고 로그인해 둔 탭에서 에이전트가 작업하도록 할 수 있습니다. 소유자는 미국 오하이오주 회사인 Lumabyte, LLC입니다. 이 리뷰는 공식 사이트, 개인정보 페이지, GitHub README, 2.3.12 릴리스를 2026년 12월 25일에 확인한 내용을 담았으며, PromptQuorum은 LumaBrowser를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'LumaBrowser는 무료 AGPL 브라우저에서 로컬 모델을 실행하지만, 연결된 에이전트는 로그인한 탭을 볼 수 있고 사용 정보 전송이 기본으로 켜져 있습니다.',
    twitterDescription: 'LumaBrowser는 무료 브라우저에서 로컬 모델을 실행하지만, 연결된 에이전트는 사용자가 보는 것을 볼 수 있고 사용 정보 전송이 기본으로 켜져 있습니다. 출처가 말하는 것과 남은 확인 사항입니다.',
    audience: 'LumaBrowser가 내 컴퓨터에서 무엇을 실행하는지, 연결된 에이전트가 무엇을 볼 수 있는지, 무엇이 기기 밖으로 나가는지, 출처가 확인하지 못한 내용이 무엇인지 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LumaBrowser 리뷰',
    targetKeywords: [
      'lumabrowser 리뷰',
      'lumabrowser 로컬 ai',
      '로컬 ai 브라우저',
      '브라우저 에이전트 mcp',
      'lumabrowser 개인정보',
      'lumabrowser agpl',
      'llama.cpp 브라우저',
    ],
    current_hardware_mentioned: [
      'Mac with Apple Silicon',
      'Windows PC with NVIDIA, AMD or Intel GPU',
      'Linux PC',
    ],
    leadAnswerBlock: '**LumaBrowser(버전 2.3.12, 2026년 12월 25일 출시)는 로컬 언어·이미지·음성 모델을 실행하는 무료 AGPL 브라우저이며, README는 연결된 에이전트가 브라우저에서 볼 수 있는 것은 그 뒤의 모델도 볼 수 있다고 경고합니다.** **README에 따르면 클라우드 모델을 고르지 않는 한 채팅과 파일은 컴퓨터에 남지만, 사용 정보 전송과 업데이트 확인은 기본으로 개발사에 전송됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'LumaBrowser는 모든 것을 내 컴퓨터에만 두나요?',
        answer: '개발사에 따르면 탐색 기록, 채팅, 모델, 생성한 미디어, 파일은 내 기기에 남고, 클라우드 모델을 고르지 않는 한 채팅에 입력한 내용은 어디로도 전송되지 않습니다. 5분마다 보내는 사용 정보와 업데이트 확인은 기본으로 lumabyte.com에 전송되며 설정에서 끌 수 있습니다.',
        bullets: [
          'Windows(x64 및 Arm64), Apple Silicon 기반 macOS, Linux에서 실행됩니다.',
          '무료 오픈 소스(AGPL-3.0-or-later)이며 상용 라이선스는 별도로 제공됩니다.',
          'MCP, WebDriver, CDP로 연결된 에이전트는 모델이 브라우저에 접근하게 합니다.',
          '속도는 그래픽 카드에 따라 달라지며, 개발사에 따르면 다운로드 전에 적합도 추정치를 보여 줍니다.',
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
        label: 'LumaBrowser를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'LumaBrowser란?',
        anchor: 'what-is-lumabrowser',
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
            text: 'LumaBrowser는 로컬 모델 실행 환경, 채팅, 이미지·음성 도구, 외부 에이전트 연결을 묶은 무료 데스크톱 브라우저입니다.',
          },
          {
            type: 'plain-terms',
            text: '하드웨어에 맞는 모델을 내려받아 채팅하거나 에이전트가 대신 브라우징하게 할 수 있고, Claude Code나 Playwright 같은 도구도 연결할 수 있습니다. 개발사에 따르면 클라우드 모델을 고르지 않는 한 어떤 것도 기기를 떠나지 않습니다.',
          },
        ],
        items: [
          '유지보수: 저장소는 2026년 10월 9일에 만들어졌고 릴리스 2.3.12는 2026년 12월 25일에 공개되어 방치된 프로젝트 경고는 적용되지 않습니다.',
          '라이선스: README에 따르면 AGPL-3.0-or-later이며, Lumabyte, LLC가 비공개 수정용 상용 라이선스를 제공합니다.',
          '설치 파일: 시작하기 페이지는 Windows의 SmartScreen 알림과 macOS의 확인되지 않은 개발자 알림을 설명하며, Mac 빌드는 Apple Silicon 전용입니다.',
          '개발사: README와 이용 약관에 따르면 미국 오하이오주 회사인 Lumabyte, LLC입니다.',
          '근거: 공식 사이트, 개인정보 페이지, README, 릴리스 페이지를 2026년 12월 25일에 확인했으며 직접 테스트하지는 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 LumaBrowser를 설치, 실행, 테스트하지 않았습니다. 아래의 개인정보·속도·정확도 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LumaBrowser를 설치하기 전에',
        content: '**LumaBrowser는 로그인한 브라우저를 에이전트에 넘길 수 있으므로, 어떤 연결이든 켜기 전에 어떤 에이전트를 연결할지 정하십시오.**',
        items: [
          '훑어봐서는 알 수 없는 점: [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools)는 MCP, WebDriver, CDP 클라이언트가 볼 수 있는 것은 그 뒤의 모델도 볼 수 있다고, 그리고 Docker에서는 3000번 포트의 REST API가 기본으로 키를 요구하지 않는다고 경고합니다.',
          '알려진 제한: 개발사에 따르면 버전, 플랫폼, 기기 ID가 담긴 사용 정보가 기본으로 5분마다 lumabyte.com에 전송되고, Mac 빌드에는 Apple Silicon이 필요하며, Mac의 이미지 생성은 CPU에서 실행됩니다.',
          '주의: README는 음성 기능 중 하나로 음성 복제를 꼽으면서 동의에 관한 안내는 하지 않으므로, 사용할 권리가 있는 음성만 복제하십시오.',
          '대안: [BrowserOS](/ko/power-local-llm/browseros-review), [Nanobrowser](/ko/power-local-llm/nanobrowser-review), [Jan](/ko/power-local-llm/jan-review).',
          '이 페이지가 더하는 것: 기기 밖으로 나가는 항목 목록, 에이전트 접근 경고, 플랫폼별 제한을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 LumaBrowser를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-lumabrowser',
        title: 'LumaBrowser란?',
        content: [
          '**LumaBrowser는 로컬 언어·이미지·영상·음성 모델의 실행 환경, 웹 탐색이 되는 채팅, 탭에서 작업하는 에이전트를 묶은 Chromium 기반 데스크톱 브라우저입니다.** [공식 사이트](https://lumabyte.com)에 따르면 별도의 모델 서버, 채팅 화면, 이미지 도구, 음성 환경을 앱 하나로 대체하는 것을 목표로 합니다.',
          'OpenAI·Anthropic 호환 로컬 API, 명령줄 도구, MCP·ACP·WebDriver·CDP를 통한 외부 에이전트 연결도 제공합니다. 코드는 [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        itemHeadings: true,
        content: [
          '**LumaBrowser는 GitHub 릴리스 페이지에서 내려받거나 터미널 명령 하나로 실행합니다. Windows, Mac, Linux용 파일은 아래와 같습니다.**',
        ],
        columns: [
          '시스템',
          '다운로드',
        ],
        rows: [
          {
            '시스템': 'Windows(x64)',
            '다운로드': '[LumaBrowser.Setup.2.3.12.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12.exe)',
          },
          {
            '시스템': 'Windows(Arm64)',
            '다운로드': '[LumaBrowser.Setup.2.3.12-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser.Setup.2.3.12-arm64.exe)',
          },
          {
            '시스템': 'Windows(포터블)',
            '다운로드': '[LumaBrowser-2.3.12-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-portable.exe)',
          },
          {
            '시스템': 'Mac(Apple Silicon)',
            '다운로드': '[LumaBrowser-2.3.12-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.dmg)',
          },
          {
            '시스템': 'Linux(x64)',
            '다운로드': '[LumaBrowser-2.3.12.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12.AppImage)',
          },
          {
            '시스템': 'Linux(arm64)',
            '다운로드': '[LumaBrowser-2.3.12-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/2.3.12/LumaBrowser-2.3.12-arm64.AppImage)',
          },
          {
            '시스템': '터미널(Node 18 이상)',
            '다운로드': 'npx lumabrowser start(README의 명령)',
          },
          {
            '시스템': '웹사이트',
            '다운로드': '[lumabyte.com](https://lumabyte.com)',
          },
          {
            '시스템': '개인정보 처리방침',
            '다운로드': '[lumabyte.com/privacy](https://lumabyte.com/privacy)',
          },
          {
            '시스템': '소스 코드',
            '다운로드': '[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)',
          },
          {
            '시스템': '가격과 라이선스',
            '다운로드': '무료, AGPL-3.0-or-later, 상용 라이선스는 문의',
          },
        ],
        note: '확인한 버전: GitHub 릴리스 페이지에 따르면 2.3.12이며 2026년 12월 25일에 공개되었습니다. 같은 날 확인한 시작하기 페이지는 파일 이름에 아직 2.2.6 버전을 표시하고 있었습니다. 이 페이지에 따르면 Windows는 「Windows에서 PC를 보호했습니다」 SmartScreen 창(추가 정보, 실행)을 표시할 수 있고, macOS는 개발자를 확인할 수 없다고 알릴 수 있습니다(오른쪽 클릭 후 열기).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '필요한 사양',
        content: [
          '**LumaBrowser에는 Windows, Apple Silicon Mac 또는 Linux가 필요하며, 개발사는 비디오 메모리에 따라 하드웨어를 세 단계로 나눕니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'Windows x64 또는 Arm64, Apple Silicon 기반 macOS(M1 이상), Linux x64 또는 arm64 AppImage',
          },
          {
            '항목': '노트북 단계',
            '출처의 설명': '비디오 메모리 8 GB 미만 또는 GPU 없음: 소형 언어 모델, 음성',
          },
          {
            '항목': '게이밍 단계',
            '출처의 설명': '8~24 GB: 중형 언어 모델과 이미지 생성',
          },
          {
            '항목': '고사양 단계',
            '출처의 설명': '24 GB 이상 또는 32 GB 이상의 Mac: 대형 모델과 영상, 음악은 약 34 GB 필요',
          },
          {
            '항목': 'GPU 지원',
            '출처의 설명': 'NVIDIA, AMD, Intel, Qualcomm Adreno, Apple Silicon, 모든 런타임의 CPU 빌드',
          },
          {
            '항목': '디스크',
            '출처의 설명': '시작하기 페이지에 따르면 설치 파일 약 160 MB, 모델은 별도',
          },
        ],
        note: 'README에 따르면 단계는 가장 큰 단일 카드 기준입니다. Mac에서는 이미지 생성이 CPU에서 실행되므로 게이밍 그래픽 카드보다 오래 걸립니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트 또는 README에서 가져왔으며, 어느 것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**로컬 모델.** llama.cpp와 MLX 런타임, 다운로드 전에 모델마다 적합도 배지와 예상 속도가 표시되며, LM Studio, Ollama, Hugging Face 캐시에 있는 모델을 연결할 수 있습니다.',
          '**이미지, 영상, 음악, 음성.** 이미지·영상·음악 생성, 음성 인식, 음성 합성, 음성 복제. README에는 복제에 관한 동의 안내가 없습니다.',
          '**에이전트와 코딩.** 이름이 있는 에이전트, 터미널과 편집기에서도 실행되는 코딩 에이전트, 설정에서 하는 Claude Code·Codex·Cline·OpenCode 연결.',
          '**컴퓨터 사용.** 에이전트가 데스크톱의 다른 앱을 조작할 수 있으며, README에 따르면 비밀번호 입력란이나 결제 전에는 항상 먼저 묻습니다.',
          '**로컬 API.** 127.0.0.1:8317의 OpenAI·Anthropic 호환 API와 WebDriver, CDP 포트이며 모두 기본으로 꺼져 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 네트워크 사용',
        content: [
          '**README는 탐색 기록, 채팅, 모델, 생성한 미디어, 파일이 내 기기에 남고, 클라우드 모델을 고르지 않는 한 채팅에 입력한 내용은 전송되지 않는다고 밝힙니다.** 실제로 나가는 항목도 열거합니다. 5분마다의 사용 정보(버전, 플랫폼, 기기 ID)와 업데이트 확인이 lumabyte.com으로 전송되며 둘 다 기본으로 켜져 있습니다.',
          '그 밖의 연결은 사용할 때 발생합니다. Google에서의 확장 프로그램 다운로드, CivitAI 검색과 다운로드, 광고 차단 목록, 각 호스트의 런타임과 모델입니다. 사용 정보 전송과 업데이트 확인은 설정에서 끌 수 있고, README에 따르면 어떤 기능도 사용 정보 전송에 의존하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명입니다. PromptQuorum은 코드나 네트워크 트래픽을 확인하지 않았으며, 클라우드 모델 제공업체가 무엇을 보관하는지는 그 업체의 약관에 따릅니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**모델, 채팅, 브라우저를 앱 하나로 쓰고 싶은 분.** 위 단계에 맞는 그래픽 카드나 Apple Silicon Mac이 있는 경우입니다.',
          '**코딩 에이전트용 로컬 브라우저가 필요한 개발자.** 연결 포트를 localhost에 두는 분입니다.',
          '**에이전트 접근과 전송 데이터 목록을 먼저 읽는 분.** 연결된 에이전트는 내가 보는 것과 같은 탭을 보기 때문입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**완전한 로컬 동작.** PromptQuorum은 네트워크 트래픽을 확인하지 않았으며, 개인정보 관련 설명은 개발사의 주장입니다.',
          '**에이전트 안전성.** 연결된 에이전트로부터 로그인된 세션을 얼마나 잘 보호하는지. README는 신뢰하는 에이전트만 연결하라고 권합니다.',
          '**다운로드 페이지의 버전.** 시작하기 페이지가 GitHub 릴리스보다 오래된 버전을 표시했습니다.',
          '**성숙도.** 저장소는 2026년 10월에 만들어졌고 라이선스는 이중이며 기여자 계약이 있습니다. 독립적인 감사는 찾지 못했습니다.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[BrowserOS](/ko/power-local-llm/browseros-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '채팅 모드에서 로컬 Ollama나 LM Studio 모델을 쓸 수 있는 Chromium 기반 AI 브라우저',
          },
          {
            '앱': '[Nanobrowser](/ko/power-local-llm/nanobrowser-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '사이드 패널에서 동작하는 Chrome·Edge 확장 에이전트, 모델 미포함',
          },
          {
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0 변형',
            '핵심 차이': '자체 엔진을 갖춘 오프라인 채팅 앱, 웹 브라우저는 아님',
          },
          {
            '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 독점',
            '핵심 차이': '완성도 높은 GUI의 모델 브라우저와 로컬 서버, 비공개 소스',
          },
        ],
        note: '경쟁 제품 정보는 자주 바뀝니다. 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '에이전트가 내가 로그인한 사이트를 볼 수 있나요?',
            a: 'README에 따르면 에이전트를 연결하면 볼 수 있습니다. MCP, WebDriver, CDP 클라이언트가 볼 수 있는 것은 그 뒤의 모델도 볼 수 있습니다. README는 신뢰하는 에이전트만 연결하고 포트를 localhost에 두라고 권하며, 저장된 비밀번호는 모델에 표시되지 않는다고 밝힙니다.',
          },
          {
            q: 'LumaBrowser는 개발사에 무엇을 보내나요?',
            a: 'README는 5분마다의 사용 정보(버전, 플랫폼, 기기 ID)와 업데이트 확인을 열거하며, 둘 다 기본으로 켜져 있고 설정에서 끌 수 있습니다. PromptQuorum은 트래픽을 확인하지 않았습니다.',
          },
          {
            q: 'Intel Mac에서 실행되나요?',
            a: 'README와 시작하기 페이지는 Mac 다운로드를 Apple Silicon(M1 이상)용만 안내합니다.',
          },
          {
            q: '기업에서도 쓸 수 있나요?',
            a: 'README에 따르면 수정하지 않은 공식 빌드를 기업 내부를 포함해 실행하는 데는 추가 조건이 없습니다. 수정본을 공개하거나 네트워크로 타인에게 실행해 주는 경우에는 AGPL이 적용되며 상용 라이선스를 이용할 수 있습니다. 본인의 경우는 라이선스 본문을 확인하십시오.',
          },
          {
            q: 'LumaBrowser의 최신 버전은 무엇인가요?',
            a: 'GitHub의 최신 릴리스는 [2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12)이며 2026년 12월 25일에 공개되었습니다. 2026년 12월 25일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'LumaBrowser는 로컬 언어·이미지·음성 모델, 채팅, 에이전트 연결을 앱 하나에 담은 무료 오픈 소스 브라우저이며, 기기 밖으로 나가는 항목의 목록도 공개합니다. 반면 사용 정보 전송이 기본으로 켜져 있고, 연결된 에이전트는 로그인한 탭을 볼 수 있으며, Mac 빌드에는 Apple Silicon이 필요하고, 프로젝트는 몇 달밖에 안 되었으며 다운로드 페이지는 릴리스보다 뒤처져 있습니다. 에이전트 접근 경고와 데이터 목록을 먼저 읽는 분께 알맞고, 범위가 더 좁은 도구를 원한다면 [Jan](/ko/power-local-llm/jan-review)이나 [Nanobrowser](/ko/power-local-llm/nanobrowser-review)와 비교해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[LumaBrowser 웹사이트](https://lumabyte.com) — 기능, 플랫폼, 다운로드, 시작하기 단계, 2026년 12월 25일 확인.',
          '[개인정보 처리방침](https://lumabyte.com/privacy) — 데이터 처리 방식과 회사 정보.',
          '[GitHub의 LumaBrowser](https://github.com/amurgola/LumaBrowser) — README, 하드웨어 단계, 전송 데이터 목록, 라이선스.',
          '[릴리스 2.3.12](https://github.com/amurgola/LumaBrowser/releases/tag/2.3.12) — 공개 날짜와 설치 파일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[BrowserOS 리뷰](/ko/power-local-llm/browseros-review) — 로컬 채팅 모델을 쓰는 Chromium 기반 AI 브라우저.',
          '[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 사이드 패널의 브라우저 에이전트.',
          '[Jan 리뷰](/ko/power-local-llm/jan-review) — 자체 엔진을 갖춘 오프라인 채팅 앱.',
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 모델 브라우저와 로컬 서버.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
