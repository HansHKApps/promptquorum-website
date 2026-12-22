// Zero1LLM Review: A Desktop Chat App for Open Models with Web Search and Browser Control
// Slug: zero1llm-review
// Companion to: jan-review, gpt4all-review, lm-studio-review, msty-review
// Sources: zero1llm.ai (home, /download, /docs/install, /pricing, /refunds, /privacy, /terms, /about) and Google Play, read 2026-12-21 — no hands-on testing.
// Prices: the site lists USD, so non-EN blocks keep the USD figures — no conversion.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-21',
    next_refresh_due: '2027-04-24',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-en.webp',
    title: 'Zero1LLM Review: Local Chat App with Web Search and Browser Control',
    seoTitle: 'Zero1LLM Review: Local AI Chat App with Web Search',
    intro: 'Zero1LLM is an app for Windows, Apple Silicon Macs, Linux and Android that, per its website, runs open models on your own device and adds web search with sources, file and chart work and a permissioned AI browser. This review reflects [zero1llm.ai](https://www.zero1llm.ai/) as checked on 21 December 2026, when the desktop download was version 0.3.0.',
    metaDescription: 'Zero1LLM review: local AI chat for Windows, Mac, Linux and Android, with web search, file chat, browser control, prices and privacy checked.',
    twitterDescription: 'Zero1LLM review: open models on your own device, with web search and file reading. Platforms, installers, plans and privacy.',
    audience: 'People comparing local AI chat apps who want to know what Zero1LLM needs, what it costs, how it installs and what data leaves the device.',
    readTime: '8 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Zero1LLM review',
    targetKeywords: [
      'zero1llm review',
      'zero1llm',
      'local ai chat app with web search',
      'run open models on windows mac linux and android',
      'local llm browser control',
      'zero1llm vs lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'NVIDIA GPU',
      'AMD GPU',
    ],
    leadAnswerBlock: '**Zero1LLM (desktop version 0.3.0) is a local AI app for Windows, Apple Silicon Macs, Linux and Android that, per its website, keeps your chats and local models on your device and can search the web or use a browser with your permission.** The Free plan has no time limit; PromptQuorum has not installed or tested the app, so every claim here comes from the maker and the store listing.',
    quickAnswerTop: {
      en: {
        question: 'What do I need to run Zero1LLM?',
        answer: 'A Windows 10 or 11 PC (64-bit), a Mac with an M1 chip or newer, or a 64-bit Linux PC (Ubuntu 22.04, Debian 12, Fedora 39 or newer), with at least 8 GB of memory (16 GB recommended) and a free account. A graphics card is optional, and there is an Android app.',
        bullets: [
          'Runs open models from Hugging Face on your own computer.',
          'Chats with your documents and analyses spreadsheets with charts.',
          'Browser control asks permission for each site (Windows and macOS).',
          'Desktop installers are signed, according to the installation guide.',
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
        label: 'What Is Zero1LLM?',
        anchor: 'what-is-zero1llm',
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
        label: 'Pricing',
        anchor: 'pricing',
      },
      {
        label: 'How to Get Started',
        anchor: 'getting-started',
      },
      {
        label: 'Features Listed by the Website',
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
            text: 'Zero1LLM is a local AI app for desktop and Android that adds web search, browser control and file reading.',
          },
          {
            type: 'plain-terms',
            text: 'You download a model, chat with it on your own device, and can let it search the web or use a browser site by site.',
          },
        ],
        items: [
          'Maintenance: the Android listing was updated on 16 December 2026 and the 0.3.0 desktop installers are dated 1 December 2026, so no stale-project warning applies.',
          'License: proprietary under the maker\'s terms, with open-source components under their own licences; no source repository is linked.',
          'Cost: Free tier with no time limit; Pro is $15 a month, with higher plans above it.',
          'Cloud use: hosted models and your own API keys need a paid plan.',
          'Basis: the maker\'s website and the Google Play listing, read on 21 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, tested or benchmarked Zero1LLM. Feature, privacy and price statements below are the maker\'s own.',
          },
        ],
      },
      overview: {
        id: 'what-is-zero1llm',
        title: 'What Is Zero1LLM?',
        content: [
          '**Zero1LLM is a local AI app that runs open models on your own computer or phone, with optional cloud models on paid plans.** The [website](https://www.zero1llm.ai/) names Zeronex Systems Private Limited of Bengaluru, India, as the company behind it.',
          'Open models come from Hugging Face. The desktop app covers Windows, macOS and Linux, and the Android app can run a model on the phone or connect to your computer. A command line tool, z1llm, installs through npm and needs the desktop app open.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Desktop installers come from the Zero1LLM website; the Android app comes from Google Play.**',
        ],
        columns: [
          'System',
          'Download',
        ],
        rows: [
          {
            System: 'Windows 10 or 11 (64-bit)',
            Download: '[Zero1LLM_0.3.0_x64-setup.exe](https://www.zero1llm.ai/download) (73 MB)',
          },
          {
            System: 'Mac with Apple Silicon (M1 or newer)',
            Download: '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            System: 'Linux (x64)',
            Download: '[Zero1LLM_0.3.0_amd64.deb](https://www.zero1llm.ai/download) (81 MB); Fedora uses a one-line install',
          },
          {
            System: 'Android',
            Download: '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm); iPhone app announced as coming soon',
          },
          {
            System: 'Website',
            Download: '[zero1llm.ai](https://www.zero1llm.ai/)',
          },
          {
            System: 'Privacy policy',
            Download: '[zero1llm.ai/privacy](https://www.zero1llm.ai/privacy)',
          },
        ],
        note: 'Desktop version reviewed: 0.3.0, with installer files dated 1 December 2026 on the download server. The Android listing shows an update on 16 December 2026, the latest upstream update found. The [installation guide](https://www.zero1llm.ai/docs/install) says the Windows installer is code-signed and the Mac app is signed and notarised by Apple; PromptQuorum has not checked this. Intel Macs are not supported. No public release notes were found.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Zero1LLM needs 8 GB of memory at minimum and recommends 16 GB; a graphics card speeds up answers but is optional.** Memory decides which models are practical.',
        ],
        columns: [
          'Memory',
          'Models the website suggests',
        ],
        rows: [
          {
            Memory: '8 GB',
            'Models the website suggests': 'Small models, 1B to 4B parameters',
          },
          {
            Memory: '16 GB',
            'Models the website suggests': '7B to 12B parameters',
          },
          {
            Memory: '32 GB or more',
            'Models the website suggests': 'Larger and mixture-of-experts models, plus image reading',
          },
        ],
        note: 'A graphics card is optional on Windows and Linux. A free account is required, and after one sign-in the app and local models work offline; web search, the browser and hosted models need a connection. The terms set a minimum age of 18.',
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing',
        content: [
          '**Zero1LLM has a Free tier with no time limit; paid plans add hosted models, your own cloud keys and more devices.**',
        ],
        columns: [
          'Plan',
          'Price (USD)',
          'What the page lists',
        ],
        rows: [
          {
            Plan: 'Free',
            'Price (USD)': '$0',
            'What the page lists': '1 device, local models, web search, browser beside chat, mobile app',
          },
          {
            Plan: 'Pro',
            'Price (USD)': '$15 per month',
            'What the page lists': '2 devices, hosted open-source models with usage limits, your own keys or cloud',
          },
          {
            Plan: 'Teams',
            'Price (USD)': '$20 per member per month, minimum 3',
            'What the page lists': '2 devices per member, 1.5× Pro usage limits',
          },
          {
            Plan: 'Pro Max',
            'Price (USD)': '$65 per month',
            'What the page lists': '5 devices, 5× Pro usage limits',
          },
          {
            Plan: 'Enterprise',
            'Price (USD)': 'Custom',
            'What the page lists': 'Custom device and usage limits, dedicated support',
          },
        ],
        note: 'Read from [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) on 21 December 2026. According to the [refund policy](https://www.zero1llm.ai/refunds), each payment buys 30 days and nothing renews by itself. Models on your own computer have no usage limits. With your own key or cloud account, the provider bills you directly.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**These steps follow the download page and the feature list; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Check your computer',
            whyItMatters: 'Compare memory and system with the requirements above; Intel Macs are not supported.',
          },
          {
            title: 'Download and open the installer',
            whyItMatters: 'Take the file for your system from the download page, or the Android app from Google Play.',
          },
          {
            title: 'Sign in with a free account',
            whyItMatters: 'The pricing page says a free account is required; after one sign-in local models work offline.',
          },
          {
            title: 'Pick a model that fits your memory',
            whyItMatters: 'The app checks your computer and shows which models it expects to run well.',
          },
          {
            title: 'Chat, then add web search or files',
            whyItMatters: 'Ask the web for sourced answers, attach documents or images, and allow or deny browser actions when asked.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Listed by the Website',
        content: [
          '**Every item below comes from the website or its changelog.**',
        ],
        items: [
          '**Web search.** Answers come with sources, using DuckDuckGo, Brave, Bing or your own SearXNG server.',
          '**Browser control.** The AI uses a browser only where you allow it, site by site. This is available on Windows and macOS, not yet on Linux.',
          '**Files, data and charts.** The app answers from your documents with page sources, analyses spreadsheets with charts and creates PDF, Word, Excel and PowerPoint files.',
          '**Pictures, video and voice.** Image and short video generation and offline voice typing are listed; image generation on Linux needs Ubuntu 24.04 or newer.',
          '**Memory, projects and connectors.** You can view and edit saved memory, work in project folders with reviewed changes, and connect services such as GitHub through MCP.',
          '**Cloud models (paid plans).** Hosted open-source models, or OpenAI, Anthropic, Gemini, OpenRouter and other servers with your own key or cloud account.',
          '**Android app.** Runs models on the phone, connects to your Mac or PC, and syncs conversations, according to the Play listing.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The maker says local models, chats, memory and files stay on your device.** Web searches and allowed pages go from your computer to the search engine and the sites concerned, and API keys sit in the operating system\'s keychain.',
          'According to the [privacy policy](https://www.zero1llm.ai/privacy) (dated 13 November 2026), messages to hosted models pass through the maker\'s servers to DeepInfra, Fireworks AI or OpenRouter in the United States, and their content is not stored. Messages between phone and computer are relayed through the maker\'s servers and deleted after delivery, after three hours at most. The policy states that it uses no third-party analytics or crash reporting.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements. PromptQuorum has not audited the app or its network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Windows, Apple Silicon and Linux users with 16 GB or more** who want one app for local chat, web search and file reading.',
          '**People who want browser actions approved site by site** instead of an agent with open-ended access.',
          '**People who want their phone to reach models on their own computer**, and who accept a free account.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on quality and speed.** PromptQuorum did not run Zero1LLM, so model performance and browser control are the maker\'s claims.',
          '**Source code.** No repository is linked, so the privacy statements cannot be checked against the code.',
          '**Track record.** The product is young: the maker\'s introduction post is dated 7 October 2026.',
          '**Release notes.** No public changelog was found, so the changes up to 0.3.0 are not documented.',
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
            App: '[LM Studio](/power-local-llm/lm-studio-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / proprietary',
            'Key difference': 'Mature model browser and local server; no built-in browser control',
          },
          {
            App: '[Jan](/power-local-llm/jan-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / Apache 2.0 variant',
            'Key difference': 'Open-source offline chat client with a public repository',
          },
          {
            App: '[GPT4All](/power-local-llm/gpt4all-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Simple open-source desktop chat with local document chat',
          },
          {
            App: '[Msty](/power-local-llm/msty-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Multi-provider chat client with a free tier and paid upgrades',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Zero1LLM work offline?',
            a: 'The pricing page says yes after one sign-in, once a model is downloaded. Web search, the browser and hosted models need a connection.',
          },
          {
            q: 'Can I use ChatGPT or Claude models in it?',
            a: 'Yes, on Pro and higher plans, with your own OpenAI or Anthropic key; messages go straight to that provider, which bills you.',
          },
          {
            q: 'Is there an iPhone app?',
            a: 'Not yet: the website marks the App Store version as coming soon.',
          },
          {
            q: 'Can Windows still warn me when I install it?',
            a: 'The installation guide says SmartScreen can appear for a new release even though the installer is signed; check that the publisher is Zeronex.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Zero1LLM is a free-to-start app that, per its website, pairs local open models with sourced web search, file and chart work and site-by-site browser permissions on Windows, Mac and Linux, with an Android companion. Against that, it is a young product with a mandatory account, a proprietary licence and no published release notes, and PromptQuorum has not tested it. It suits readers who want that combination in one app; those who want a public repository can compare [Jan](/power-local-llm/jan-review) or [GPT4All](/power-local-llm/gpt4all-review), and [LM Studio](/power-local-llm/lm-studio-review) is another desktop option.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Zero1LLM website](https://www.zero1llm.ai/) and [download page](https://www.zero1llm.ai/download): version, installers and requirements, checked 21 December 2026.',
          '[Installation guide](https://www.zero1llm.ai/docs/install): systems, signing and updates.',
          '[Pricing](https://www.zero1llm.ai/pricing) and [refund policy](https://www.zero1llm.ai/refunds): plans and payment terms.',
          '[Privacy policy](https://www.zero1llm.ai/privacy) and [terms](https://www.zero1llm.ai/terms): data flows, licence and company details.',
          '[Google Play listing](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): Android features and update date.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop app for downloading and running local models.',
          '[Jan Review](/power-local-llm/jan-review) — an open-source offline chat client.',
          '[GPT4All Review](/power-local-llm/gpt4all-review) — a simple desktop chat app with local document chat.',
          '[Msty Review](/power-local-llm/msty-review) — a multi-provider chat client with a free tier.',
          '[Local LLM Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — the category comparison for chat apps.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Zero1LLM Review: Local Chat App with Web Search and Browser Control',
      description: 'Zero1LLM review: a free-to-start desktop chat app for open models. Plans, installers, privacy and what the website leaves unconfirmed.',
      url: 'https://promptquorum.com/power-local-llm/zero1llm-review',
      inLanguage: 'en',
      datePublished: '2026-10-24',
      dateModified: '2026-12-21',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating a local AI chat app for Windows, Apple Silicon, Linux or Android',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Zero1LLM',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM chat apps',
        },
        {
          '@type': 'Thing',
          name: 'Web search for local models',
        },
        {
          '@type': 'Thing',
          name: 'Browser control',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://promptquorum.com/power-local-llm/zero1llm-review',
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
          item: 'https://promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Zero1LLM Review',
          item: 'https://promptquorum.com/power-local-llm/zero1llm-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-21',
    next_refresh_due: '2027-04-24',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-de.webp',
    title: 'Zero1LLM-Rezension: Lokale Chat-App mit Websuche und Browsersteuerung',
    seoTitle: 'Zero1LLM-Rezension: Lokale Chat-App mit Websuche',
    intro: 'Zero1LLM ist eine App für Windows, Macs mit Apple Silicon, Linux und Android, die laut ihrer Website offene Modelle auf dem eigenen Gerät ausführt und Websuche mit Quellen, Arbeit mit Dateien und Diagrammen sowie einen KI-Browser mit Berechtigungen ergänzt. Diese Rezension gibt [zero1llm.ai](https://www.zero1llm.ai/) wieder, wie am 21. Dezember 2026 geprüft, als der Desktop-Download die Version 0.3.0 war.',
    metaDescription: 'Zero1LLM-Rezension: lokale KI für Windows, Mac, Linux und Android mit Websuche, Datei-Chat und Browsersteuerung. Preise und Datenschutz geprüft.',
    twitterDescription: 'Zero1LLM-Rezension: offene Modelle auf dem eigenen Gerät, mit Websuche und Dateilesen. Plattformen, Installer, Tarife und Datenschutz.',
    audience: 'Nutzer, die lokale KI-Chat-Apps vergleichen und wissen möchten, was Zero1LLM benötigt, was es kostet, wie es sich installiert und welche Daten das Gerät verlassen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Zero1LLM Rezension',
    targetKeywords: [
      'zero1llm rezension',
      'zero1llm',
      'lokale ki chat app mit websuche',
      'offene modelle unter windows mac linux und android ausführen',
      'lokales llm browsersteuerung',
      'zero1llm vs lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'NVIDIA GPU',
      'AMD GPU',
    ],
    leadAnswerBlock: '**Zero1LLM (Desktop-Version 0.3.0) ist eine lokale KI-App für Windows, Macs mit Apple Silicon, Linux und Android, die laut ihrer Website Chats und lokale Modelle auf Ihrem Gerät behält und mit Ihrer Erlaubnis im Web suchen oder einen Browser bedienen kann.** Der Gratis-Tarif ist zeitlich unbegrenzt; PromptQuorum hat die App weder installiert noch getestet, alle Angaben stammen vom Anbieter und aus dem Store-Eintrag.',
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich, um Zero1LLM auszuführen?',
        answer: 'Einen Windows-10- oder -11-PC (64 Bit), einen Mac mit M1-Chip oder neuer oder einen 64-Bit-Linux-PC (Ubuntu 22.04, Debian 12, Fedora 39 oder neuer), mindestens 8 GB Arbeitsspeicher (empfohlen 16 GB) und ein kostenloses Konto. Eine Grafikkarte ist optional, und es gibt eine Android-App.',
        bullets: [
          'Führt offene Modelle von Hugging Face auf dem eigenen Computer aus.',
          'Chattet mit Ihren Dokumenten und wertet Tabellen mit Diagrammen aus.',
          'Die Browsersteuerung fragt für jede Website nach Erlaubnis (Windows und macOS).',
          'Die Desktop-Installer sind laut Installationsanleitung signiert.',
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
        label: 'Was ist Zero1LLM?',
        anchor: 'what-is-zero1llm',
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
        label: 'Preise',
        anchor: 'pricing',
      },
      {
        label: 'So gelingt der Einstieg',
        anchor: 'getting-started',
      },
      {
        label: 'Von der Website genannte Funktionen',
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
            text: 'Zero1LLM ist eine lokale KI-App für Desktop und Android mit Websuche, Browsersteuerung und Dateilesen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden ein Modell, chatten damit auf Ihrem Gerät und können es im Web suchen oder Website für Website einen Browser bedienen lassen.',
          },
        ],
        items: [
          'Pflege: Der Android-Eintrag wurde am 16. Dezember 2026 aktualisiert, die Desktop-Installer 0.3.0 sind vom 1. Dezember 2026; eine Warnung wegen Inaktivität entfällt.',
          'Lizenz: proprietär nach den Bedingungen des Anbieters, Open-Source-Komponenten unter eigenen Lizenzen; ein Quellcode-Repository ist nicht verlinkt.',
          'Kosten: Gratis-Tarif ohne Zeitlimit; Pro kostet 15 $ im Monat, darüber liegen weitere Tarife.',
          'Cloud: Gehostete Modelle und eigene API-Schlüssel erfordern einen Bezahltarif.',
          'Grundlage: Website des Anbieters und Google-Play-Eintrag, gelesen am 21. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Zero1LLM weder installiert noch getestet oder gemessen. Aussagen zu Funktionen, Datenschutz und Preisen unten sind die des Herstellers.',
          },
        ],
      },
      overview: {
        id: 'what-is-zero1llm',
        title: 'Was ist Zero1LLM?',
        content: [
          '**Zero1LLM ist eine lokale KI-App, die offene Modelle auf Ihrem Computer oder Smartphone ausführt; Cloud-Modelle gibt es optional in Bezahltarifen.** Die [Website](https://www.zero1llm.ai/) nennt Zeronex Systems Private Limited aus Bengaluru, Indien, als Unternehmen dahinter.',
          'Die offenen Modelle stammen von Hugging Face. Die Desktop-App läuft unter Windows, macOS und Linux; die Android-App führt ein Modell auf dem Smartphone aus oder verbindet sich mit Ihrem Computer. Das Kommandozeilenwerkzeug z1llm wird über npm installiert und benötigt die geöffnete Desktop-App.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die Desktop-Installer gibt es auf der Zero1LLM-Website, die Android-App bei Google Play.**',
        ],
        columns: [
          'System',
          'Download',
        ],
        rows: [
          {
            System: 'Windows 10 oder 11 (64 Bit)',
            Download: '[Zero1LLM_0.3.0_x64-setup.exe](https://www.zero1llm.ai/download) (73 MB)',
          },
          {
            System: 'Mac mit Apple Silicon (M1 oder neuer)',
            Download: '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            System: 'Linux (x64)',
            Download: '[Zero1LLM_0.3.0_amd64.deb](https://www.zero1llm.ai/download) (81 MB); unter Fedora per Einzeiler',
          },
          {
            System: 'Android',
            Download: '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm); iPhone-App als „demnächst“ angekündigt',
          },
          {
            System: 'Website',
            Download: '[zero1llm.ai](https://www.zero1llm.ai/)',
          },
          {
            System: 'Datenschutzerklärung',
            Download: '[zero1llm.ai/privacy](https://www.zero1llm.ai/privacy)',
          },
        ],
        note: 'Geprüfte Desktop-Version: 0.3.0, mit Installerdateien vom 1. Dezember 2026 auf dem Download-Server. Der Android-Eintrag zeigt eine Aktualisierung am 16. Dezember 2026, das jüngste gefundene Update. Laut [Installationsanleitung](https://www.zero1llm.ai/docs/install) ist der Windows-Installer codesigniert und die Mac-App von Apple signiert und notarisiert; PromptQuorum hat das nicht geprüft. Intel-Macs werden nicht unterstützt. Öffentliche Versionshinweise wurden nicht gefunden.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Zero1LLM braucht mindestens 8 GB Arbeitsspeicher und empfiehlt 16 GB; eine Grafikkarte beschleunigt die Antworten, ist aber optional.** Der Arbeitsspeicher entscheidet, welche Modelle praktikabel sind.',
        ],
        columns: [
          'Arbeitsspeicher',
          'Von der Website empfohlene Modelle',
        ],
        rows: [
          {
            Arbeitsspeicher: '8 GB',
            'Von der Website empfohlene Modelle': 'Kleine Modelle mit 1B bis 4B Parametern',
          },
          {
            Arbeitsspeicher: '16 GB',
            'Von der Website empfohlene Modelle': '7B bis 12B Parameter',
          },
          {
            Arbeitsspeicher: '32 GB oder mehr',
            'Von der Website empfohlene Modelle': 'Größere und Mixture-of-Experts-Modelle sowie das Lesen von Bildern',
          },
        ],
        note: 'Unter Windows und Linux ist eine Grafikkarte optional. Ein kostenloses Konto ist erforderlich; nach einmaliger Anmeldung arbeiten App und lokale Modelle offline, Websuche, Browser und gehostete Modelle brauchen eine Verbindung. Die Bedingungen setzen ein Mindestalter von 18 Jahren.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preise',
        content: [
          '**Zero1LLM hat einen Gratis-Tarif ohne Zeitlimit; Bezahltarife ergänzen gehostete Modelle, eigene Cloud-Schlüssel und mehr Geräte.**',
        ],
        columns: [
          'Tarif',
          'Preis (USD)',
          'Laut Seite enthalten',
        ],
        rows: [
          {
            Tarif: 'Free',
            'Preis (USD)': '0 $',
            'Laut Seite enthalten': '1 Gerät, lokale Modelle, Websuche, Browser neben dem Chat, mobile App',
          },
          {
            Tarif: 'Pro',
            'Preis (USD)': '15 $ pro Monat',
            'Laut Seite enthalten': '2 Geräte, gehostete Open-Source-Modelle mit Nutzungslimits, eigene Schlüssel oder Cloud',
          },
          {
            Tarif: 'Teams',
            'Preis (USD)': '20 $ pro Mitglied und Monat, mindestens 3',
            'Laut Seite enthalten': '2 Geräte pro Mitglied, 1,5-fache Pro-Limits',
          },
          {
            Tarif: 'Pro Max',
            'Preis (USD)': '65 $ pro Monat',
            'Laut Seite enthalten': '5 Geräte, 5-fache Pro-Limits',
          },
          {
            Tarif: 'Enterprise',
            'Preis (USD)': 'Individuell',
            'Laut Seite enthalten': 'Individuelle Geräte- und Nutzungslimits, eigener Support',
          },
        ],
        note: 'Gelesen auf [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) am 21. Dezember 2026; Preise in US-Dollar. Laut [Erstattungsrichtlinie](https://www.zero1llm.ai/refunds) gilt jede Zahlung für 30 Tage, nichts verlängert sich automatisch. Modelle auf dem eigenen Computer haben keine Nutzungslimits. Mit eigenem Schlüssel oder Cloud-Konto rechnet der Anbieter des Modells direkt ab.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Schritte folgen der Download-Seite und der Funktionsliste; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Den Computer prüfen',
            whyItMatters: 'Vergleichen Sie Speicher und System mit den Anforderungen oben; Intel-Macs werden nicht unterstützt.',
          },
          {
            title: 'Den Installer herunterladen und öffnen',
            whyItMatters: 'Laden Sie die Datei für Ihr System von der Download-Seite oder die Android-App bei Google Play.',
          },
          {
            title: 'Mit einem kostenlosen Konto anmelden',
            whyItMatters: 'Laut Preisseite ist ein kostenloses Konto nötig; nach einmaliger Anmeldung laufen lokale Modelle offline.',
          },
          {
            title: 'Ein Modell wählen, das zum Arbeitsspeicher passt',
            whyItMatters: 'Die App prüft Ihren Computer und zeigt, welche Modelle voraussichtlich gut laufen.',
          },
          {
            title: 'Chatten, dann Websuche oder Dateien hinzufügen',
            whyItMatters: 'Lassen Sie im Web mit Quellen suchen, hängen Sie Dokumente oder Bilder an und erlauben oder verweigern Sie Browseraktionen.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von der Website genannte Funktionen',
        content: [
          '**Jeder der folgenden Punkte stammt von der Website oder aus dem Änderungsprotokoll.**',
        ],
        items: [
          '**Websuche.** Antworten kommen mit Quellen, über DuckDuckGo, Brave, Bing oder den eigenen SearXNG-Server.',
          '**Browsersteuerung.** Die KI nutzt einen Browser nur dort, wo Sie es erlauben, Website für Website. Verfügbar unter Windows und macOS, noch nicht unter Linux.',
          '**Dateien, Daten und Diagramme.** Die App antwortet aus Ihren Dokumenten mit Seitenangaben, wertet Tabellen mit Diagrammen aus und erstellt PDF-, Word-, Excel- und PowerPoint-Dateien.',
          '**Bilder, Video und Sprache.** Genannt werden Bild- und Kurzvideoerzeugung sowie Offline-Spracheingabe; Bilderzeugung unter Linux braucht Ubuntu 24.04 oder neuer.',
          '**Gedächtnis, Projekte und Konnektoren.** Gespeicherte Erinnerungen lassen sich ansehen und bearbeiten, Projektordner mit geprüften Änderungen nutzen und Dienste wie GitHub über MCP verbinden.',
          '**Cloud-Modelle (Bezahltarife).** Gehostete Open-Source-Modelle oder OpenAI, Anthropic, Gemini, OpenRouter und weitere Server mit eigenem Schlüssel oder Cloud-Konto.',
          '**Android-App.** Führt laut Play-Eintrag Modelle auf dem Smartphone aus, verbindet sich mit Mac oder PC und synchronisiert Unterhaltungen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Laut Anbieter bleiben lokale Modelle, Chats, Erinnerungen und Dateien auf Ihrem Gerät.** Websuchen und erlaubte Seiten gehen von Ihrem Computer direkt an Suchmaschine und Websites, API-Schlüssel liegen im Schlüsselbund des Betriebssystems.',
          'Laut [Datenschutzerklärung](https://www.zero1llm.ai/privacy) (Stand 13. November 2026) laufen Nachrichten an gehostete Modelle über die Server des Anbieters zu DeepInfra, Fireworks AI oder OpenRouter in den USA; Inhalte werden demnach nicht gespeichert. Nachrichten zwischen Smartphone und Computer werden über die Server des Anbieters weitergeleitet und nach Zustellung, spätestens nach drei Stunden, gelöscht. Der Erklärung zufolge gibt es keine Drittanbieter-Analyse und kein Crash-Reporting.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers. PromptQuorum hat weder die App noch ihren Netzwerkverkehr geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Nutzer von Windows, Apple Silicon und Linux mit 16 GB oder mehr**, die eine App für lokalen Chat, Websuche und Dateilesen wollen.',
          '**Menschen, die Browseraktionen Website für Website freigeben möchten,** statt einem Agenten mit unbegrenztem Zugriff.',
          '**Wer vom Smartphone auf Modelle auf dem eigenen Computer zugreifen möchte** und ein kostenloses Konto akzeptiert.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Tempo in der Praxis.** PromptQuorum hat Zero1LLM nicht ausgeführt; Modellleistung und Browsersteuerung sind Angaben des Anbieters.',
          '**Quellcode.** Ein Repository ist nicht verlinkt, die Datenschutzangaben lassen sich also nicht am Code prüfen.',
          '**Erfahrungsgeschichte.** Das Produkt ist jung: Der Vorstellungsbeitrag des Anbieters ist auf den 7. Oktober 2026 datiert.',
          '**Versionshinweise.** Ein öffentliches Changelog wurde nicht gefunden, die Änderungen bis 0.3.0 sind also nicht dokumentiert.',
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
            App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / proprietär',
            Hauptunterschied: 'Ausgereifter Modellbrowser und lokaler Server; keine eingebaute Browsersteuerung',
          },
          {
            App: '[Jan](/de/power-local-llm/jan-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0-Variante',
            Hauptunterschied: 'Quelloffener Offline-Chat-Client mit öffentlichem Repository',
          },
          {
            App: '[GPT4All](/de/power-local-llm/gpt4all-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Einfacher quelloffener Desktop-Chat mit lokalem Dokumenten-Chat',
          },
          {
            App: '[Msty](/de/power-local-llm/msty-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Freemium / Closed Source',
            Hauptunterschied: 'Chat-Client für mehrere Anbieter mit Gratis-Tarif und kostenpflichtigen Upgrades',
          },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag der App.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Zero1LLM offline?',
            a: 'Laut Preisseite ja, nach einmaliger Anmeldung und mit geladenem Modell. Websuche, Browser und gehostete Modelle brauchen eine Verbindung.',
          },
          {
            q: 'Kann ich darin ChatGPT- oder Claude-Modelle nutzen?',
            a: 'Ja, ab dem Pro-Tarif mit eigenem OpenAI- oder Anthropic-Schlüssel; die Nachrichten gehen direkt an diesen Anbieter, der auch abrechnet.',
          },
          {
            q: 'Gibt es eine iPhone-App?',
            a: 'Noch nicht: Die Website kennzeichnet die App-Store-Version als demnächst verfügbar.',
          },
          {
            q: 'Kann Windows bei der Installation trotzdem warnen?',
            a: 'Laut Installationsanleitung kann SmartScreen bei einer neuen Version erscheinen, obwohl der Installer signiert ist; prüfen Sie, dass der Herausgeber Zeronex ist.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Zero1LLM ist eine kostenlos startbare App, die laut ihrer Website lokale offene Modelle unter Windows, Mac und Linux mit Websuche samt Quellen, Datei- und Diagrammarbeit und Browserrechten pro Website verbindet, dazu eine Android-App. Dagegen stehen das geringe Alter, ein Pflichtkonto, eine proprietäre Lizenz und fehlende Versionshinweise, und PromptQuorum hat sie nicht getestet. Sie passt für alle, die diese Kombination in einer App suchen; wer ein öffentliches Repository will, kann [Jan](/de/power-local-llm/jan-review) oder [GPT4All](/de/power-local-llm/gpt4all-review) vergleichen, und [LM Studio](/de/power-local-llm/lm-studio-review) ist eine weitere Desktop-Option.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Zero1LLM-Website](https://www.zero1llm.ai/) und [Download-Seite](https://www.zero1llm.ai/download): Version, Installer und Anforderungen, geprüft am 21. Dezember 2026.',
          '[Installationsanleitung](https://www.zero1llm.ai/docs/install): Systeme, Signierung und Updates.',
          '[Preise](https://www.zero1llm.ai/pricing) und [Erstattungsrichtlinie](https://www.zero1llm.ai/refunds): Tarife und Zahlungsbedingungen.',
          '[Datenschutzerklärung](https://www.zero1llm.ai/privacy) und [Nutzungsbedingungen](https://www.zero1llm.ai/terms): Datenflüsse, Lizenz und Unternehmensangaben.',
          '[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): Android-Funktionen und Aktualisierungsdatum.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — eine Desktop-App zum Herunterladen und Ausführen lokaler Modelle.',
          '[Jan-Rezension](/de/power-local-llm/jan-review) — ein quelloffener Offline-Chat-Client.',
          '[GPT4All-Rezension](/de/power-local-llm/gpt4all-review) — eine einfache Desktop-Chat-App mit lokalem Dokumenten-Chat.',
          '[Msty-Rezension](/de/power-local-llm/msty-review) — ein Chat-Client für mehrere Anbieter mit Gratis-Tarif.',
          '[Lokale LLM-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — der Kategorievergleich für Chat-Apps.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-21',
    next_refresh_due: '2027-04-24',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-es.webp',
    title: 'Reseña de Zero1LLM: chat local con búsqueda web y control del navegador',
    seoTitle: 'Reseña de Zero1LLM: app de chat local con búsqueda web',
    intro: 'Zero1LLM es una app para Windows, Mac con Apple Silicon, Linux y Android que, según su web, ejecuta modelos abiertos en tu dispositivo y añade búsqueda web con fuentes, trabajo con archivos y gráficos y un navegador de IA con permisos. Esta reseña refleja [zero1llm.ai](https://www.zero1llm.ai/) tal como se consultó el 21 de diciembre de 2026, cuando la descarga de escritorio era la versión 0.3.0.',
    metaDescription: 'Reseña de Zero1LLM: IA local en Windows, Mac, Linux y Android con búsqueda web, chat con archivos y navegador. Precios y privacidad revisados.',
    twitterDescription: 'Reseña de Zero1LLM: modelos abiertos en tu dispositivo, con búsqueda web y lectura de archivos. Plataformas, instaladores, planes y privacidad.',
    audience: 'Quienes comparan apps de chat de IA local y quieren saber qué necesita Zero1LLM, cuánto cuesta, cómo se instala y qué datos salen del dispositivo.',
    readTime: '8 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Zero1LLM',
    targetKeywords: [
      'reseña zero1llm',
      'zero1llm',
      'app de chat con ia local y búsqueda web',
      'ejecutar modelos abiertos en windows mac linux y android',
      'control del navegador con llm local',
      'zero1llm frente a lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'NVIDIA GPU',
      'AMD GPU',
    ],
    leadAnswerBlock: '**Zero1LLM (versión de escritorio 0.3.0) es una app de IA local para Windows, Mac con Apple Silicon, Linux y Android que, según su web, guarda tus chats y modelos locales en tu dispositivo y puede buscar en la web o usar un navegador con tu permiso.** El plan gratis no caduca; PromptQuorum no ha instalado ni probado la app, así que todo procede del fabricante y de la ficha de la tienda.',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para ejecutar Zero1LLM?',
        answer: 'Un PC con Windows 10 u 11 (64 bits), un Mac con chip M1 o posterior, o un PC Linux de 64 bits (Ubuntu 22.04, Debian 12, Fedora 39 o posterior), al menos 8 GB de memoria (16 GB recomendados) y una cuenta gratuita. La tarjeta gráfica es opcional y hay app para Android.',
        bullets: [
          'Ejecuta modelos abiertos de Hugging Face en tu ordenador.',
          'Conversa con tus documentos y analiza hojas de cálculo con gráficos.',
          'El control del navegador pide permiso para cada sitio (Windows y macOS).',
          'Los instaladores de escritorio están firmados, según la guía de instalación.',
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
        label: '¿Qué es Zero1LLM?',
        anchor: 'what-is-zero1llm',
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
        label: 'Precios',
        anchor: 'pricing',
      },
      {
        label: 'Cómo empezar',
        anchor: 'getting-started',
      },
      {
        label: 'Funciones que indica el sitio web',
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
            text: 'Zero1LLM es una app de IA local para escritorio y Android con búsqueda web, navegador y lectura de archivos.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas un modelo, chateas con él en tu dispositivo y puedes dejar que busque en la web o use un navegador sitio por sitio.',
          },
        ],
        items: [
          'Mantenimiento: la ficha de Android se actualizó el 16 de diciembre de 2026 y los instaladores 0.3.0 son del 1 de diciembre de 2026; no procede aviso de abandono.',
          'Licencia: propietaria según las condiciones del fabricante, con componentes de código abierto bajo sus licencias; no se enlaza repositorio.',
          'Coste: plan gratis sin límite de tiempo; Pro cuesta 15 $ al mes y hay planes superiores.',
          'Nube: los modelos alojados y tus propias claves de API exigen un plan de pago.',
          'Base: web del fabricante y ficha de Google Play, leídas el 21 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, probado ni medido Zero1LLM. Las afirmaciones sobre funciones, privacidad y precios que siguen son del propio responsable.',
          },
        ],
      },
      overview: {
        id: 'what-is-zero1llm',
        title: '¿Qué es Zero1LLM?',
        content: [
          '**Zero1LLM es una app de IA local que ejecuta modelos abiertos en tu ordenador o teléfono, con modelos en la nube opcionales en los planes de pago.** La [web](https://www.zero1llm.ai/) nombra como empresa responsable a Zeronex Systems Private Limited, de Bengaluru (India).',
          'Los modelos abiertos vienen de Hugging Face. La app de escritorio cubre Windows, macOS y Linux; la de Android ejecuta un modelo en el teléfono o se conecta a tu ordenador. La herramienta de terminal z1llm se instala con npm y requiere la app de escritorio abierta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Los instaladores de escritorio están en la web de Zero1LLM y la app de Android en Google Play.**',
        ],
        columns: [
          'Sistema',
          'Descarga',
        ],
        rows: [
          {
            Sistema: 'Windows 10 u 11 (64 bits)',
            Descarga: '[Zero1LLM_0.3.0_x64-setup.exe](https://www.zero1llm.ai/download) (73 MB)',
          },
          {
            Sistema: 'Mac con Apple Silicon (M1 o posterior)',
            Descarga: '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            Sistema: 'Linux (x64)',
            Descarga: '[Zero1LLM_0.3.0_amd64.deb](https://www.zero1llm.ai/download) (81 MB); en Fedora, instalación en una línea',
          },
          {
            Sistema: 'Android',
            Descarga: '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm); app para iPhone anunciada como «próximamente»',
          },
          {
            Sistema: 'Sitio web',
            Descarga: '[zero1llm.ai](https://www.zero1llm.ai/)',
          },
          {
            Sistema: 'Política de privacidad',
            Descarga: '[zero1llm.ai/privacy](https://www.zero1llm.ai/privacy)',
          },
        ],
        note: 'Versión de escritorio revisada: 0.3.0, con instaladores fechados el 1 de diciembre de 2026 en el servidor de descargas. La ficha de Android muestra una actualización el 16 de diciembre de 2026, la más reciente encontrada. Según la [guía de instalación](https://www.zero1llm.ai/docs/install), el instalador de Windows está firmado y la app de Mac está firmada y notarizada por Apple; PromptQuorum no lo ha comprobado. No se admiten Mac con Intel. No se hallaron notas de versión públicas.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Zero1LLM necesita 8 GB de memoria como mínimo y recomienda 16 GB; una tarjeta gráfica acelera las respuestas, pero es opcional.** La memoria decide qué modelos resultan prácticos.',
        ],
        columns: [
          'Memoria',
          'Modelos que sugiere el sitio web',
        ],
        rows: [
          {
            Memoria: '8 GB',
            'Modelos que sugiere el sitio web': 'Modelos pequeños, de 1B a 4B parámetros',
          },
          {
            Memoria: '16 GB',
            'Modelos que sugiere el sitio web': 'De 7B a 12B parámetros',
          },
          {
            Memoria: '32 GB o más',
            'Modelos que sugiere el sitio web': 'Modelos mayores y de mezcla de expertos, además de lectura de imágenes',
          },
        ],
        note: 'La tarjeta gráfica es opcional en Windows y Linux. Se necesita una cuenta gratuita; tras iniciar sesión una vez, la app y los modelos locales funcionan sin conexión, pero la búsqueda web, el navegador y los modelos alojados requieren internet. Las condiciones fijan una edad mínima de 18 años.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precios',
        content: [
          '**Zero1LLM tiene un plan gratis sin límite de tiempo; los de pago añaden modelos alojados, claves de nube propias y más dispositivos.**',
        ],
        columns: [
          'Plan',
          'Precio (USD)',
          'Qué indica la página',
        ],
        rows: [
          {
            Plan: 'Free',
            'Precio (USD)': '0 $',
            'Qué indica la página': '1 dispositivo, modelos locales, búsqueda web, navegador junto al chat, app móvil',
          },
          {
            Plan: 'Pro',
            'Precio (USD)': '15 $ al mes',
            'Qué indica la página': '2 dispositivos, modelos abiertos alojados con límites de uso, tus claves o tu nube',
          },
          {
            Plan: 'Teams',
            'Precio (USD)': '20 $ por miembro al mes, mínimo 3',
            'Qué indica la página': '2 dispositivos por miembro, límites 1,5× Pro',
          },
          {
            Plan: 'Pro Max',
            'Precio (USD)': '65 $ al mes',
            'Qué indica la página': '5 dispositivos, límites 5× Pro',
          },
          {
            Plan: 'Enterprise',
            'Precio (USD)': 'A medida',
            'Qué indica la página': 'Límites de dispositivos y uso a medida, soporte dedicado',
          },
        ],
        note: 'Leído en [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) el 21 de diciembre de 2026; precios en dólares estadounidenses. Según la [política de reembolsos](https://www.zero1llm.ai/refunds), cada pago cubre 30 días y nada se renueva solo. Los modelos en tu ordenador no tienen límites de uso. Con tu propia clave o cuenta de nube, el proveedor te factura directamente.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Los pasos siguen la página de descarga y la lista de funciones; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Comprueba tu equipo',
            whyItMatters: 'Compara memoria y sistema con los requisitos; no se admiten Mac con Intel.',
          },
          {
            title: 'Descarga y abre el instalador',
            whyItMatters: 'Toma el archivo de tu sistema en la página de descargas, o la app de Android en Google Play.',
          },
          {
            title: 'Inicia sesión con una cuenta gratuita',
            whyItMatters: 'La página de precios pide una cuenta gratuita; tras iniciar sesión, los modelos locales funcionan sin conexión.',
          },
          {
            title: 'Elige un modelo que quepa en tu memoria',
            whyItMatters: 'La app revisa tu ordenador y muestra qué modelos deberían funcionar bien.',
          },
          {
            title: 'Chatea y luego añade búsqueda web o archivos',
            whyItMatters: 'Pide respuestas con fuentes de la web, adjunta documentos o imágenes y permite o deniega las acciones del navegador.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones que indica el sitio web',
        content: [
          '**Cada punto siguiente procede del sitio web o de su registro de cambios.**',
        ],
        items: [
          '**Búsqueda web.** Respuestas con fuentes, mediante DuckDuckGo, Brave, Bing o tu propio servidor SearXNG.',
          '**Control del navegador.** La IA usa un navegador solo donde lo permites, sitio por sitio. Disponible en Windows y macOS, aún no en Linux.',
          '**Archivos, datos y gráficos.** La app responde a partir de tus documentos citando páginas, analiza hojas de cálculo con gráficos y crea archivos PDF, Word, Excel y PowerPoint.',
          '**Imágenes, vídeo y voz.** Se anuncian generación de imágenes y vídeos cortos y dictado sin conexión; generar imágenes en Linux requiere Ubuntu 24.04 o posterior.',
          '**Memoria, proyectos y conectores.** Puedes ver y editar la memoria guardada, trabajar en carpetas de proyecto con cambios revisados y conectar servicios como GitHub mediante MCP.',
          '**Modelos en la nube (planes de pago).** Modelos abiertos alojados, o OpenAI, Anthropic, Gemini, OpenRouter y otros servidores con tu clave o tu nube.',
          '**App de Android.** Según la ficha de Play, ejecuta modelos en el teléfono, se conecta a tu Mac o PC y sincroniza conversaciones.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**El fabricante afirma que los modelos locales, chats, memoria y archivos permanecen en tu dispositivo.** Las búsquedas y las páginas permitidas van desde tu ordenador al buscador y a los sitios, y las claves de API se guardan en el llavero del sistema.',
          'Según la [política de privacidad](https://www.zero1llm.ai/privacy) (del 13 de noviembre de 2026), los mensajes a modelos alojados pasan por los servidores del fabricante hacia DeepInfra, Fireworks AI u OpenRouter en Estados Unidos, sin que se almacene su contenido. Los mensajes entre teléfono y ordenador se retransmiten por esos servidores y se borran tras la entrega, como máximo a las tres horas. La política declara que no usa analítica de terceros ni informes de fallos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas son afirmaciones del responsable. PromptQuorum no ha auditado la aplicación ni su tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Windows, Apple Silicon y Linux con 16 GB o más** que quieren una sola app para chat local, búsqueda web y lectura de archivos.',
          '**Personas que quieren aprobar las acciones del navegador sitio por sitio** en lugar de un agente con acceso sin límites.',
          '**Quienes quieren llegar desde el teléfono a los modelos de su ordenador** y aceptan una cuenta gratuita.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad reales.** PromptQuorum no ejecutó Zero1LLM: el rendimiento y el control del navegador son afirmaciones del fabricante.',
          '**Código fuente.** No se enlaza repositorio, por lo que las declaraciones de privacidad no pueden comprobarse en el código.',
          '**Trayectoria.** El producto es joven: la entrada de presentación del fabricante es del 7 de octubre de 2026.',
          '**Notas de versión.** No se encontró registro público de cambios, así que los cambios hasta la 0.3.0 no están documentados.',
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
            App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / propietaria',
            'Diferencia clave': 'Explorador de modelos maduro y servidor local; sin control del navegador integrado',
          },
          {
            App: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / variante de Apache 2.0',
            'Diferencia clave': 'Cliente de chat sin conexión y de código abierto, con repositorio público',
          },
          {
            App: '[GPT4All](/es/power-local-llm/gpt4all-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat de escritorio sencillo y de código abierto, con chat con documentos locales',
          },
          {
            App: '[Msty](/es/power-local-llm/msty-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'Cliente de chat multiproveedor con nivel gratuito y mejoras de pago',
          },
        ],
        note: 'Los detalles de los competidores cambian con frecuencia; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Zero1LLM sin conexión?',
            a: 'Según la página de precios, sí, tras iniciar sesión una vez y con un modelo descargado. La búsqueda web, el navegador y los modelos alojados necesitan internet.',
          },
          {
            q: '¿Puedo usar modelos de ChatGPT o Claude?',
            a: 'Sí, a partir del plan Pro, con tu clave de OpenAI o Anthropic; los mensajes van directamente a ese proveedor, que te factura.',
          },
          {
            q: '¿Hay app para iPhone?',
            a: 'Todavía no: la web marca la versión de App Store como próximamente.',
          },
          {
            q: '¿Puede Windows avisarme al instalar?',
            a: 'La guía de instalación dice que SmartScreen puede aparecer con una versión nueva aunque el instalador esté firmado; comprueba que el editor sea Zeronex.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Zero1LLM es una app gratuita para empezar que, según su web, une modelos abiertos locales con búsqueda web con fuentes, trabajo con archivos y gráficos y permisos de navegador por sitio en Windows, Mac y Linux, con app para Android. En contra: es un producto joven, exige cuenta, tiene licencia propietaria y no publica notas de versión, y PromptQuorum no la ha probado. Encaja con quien quiera esa combinación en una sola app; si buscas un repositorio público, compara [Jan](/es/power-local-llm/jan-review) o [GPT4All](/es/power-local-llm/gpt4all-review), y [LM Studio](/es/power-local-llm/lm-studio-review) es otra opción de escritorio.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Zero1LLM](https://www.zero1llm.ai/) y [página de descargas](https://www.zero1llm.ai/download): versión, instaladores y requisitos, consultados el 21 de diciembre de 2026.',
          '[Guía de instalación](https://www.zero1llm.ai/docs/install): sistemas, firma y actualizaciones.',
          '[Precios](https://www.zero1llm.ai/pricing) y [reembolsos](https://www.zero1llm.ai/refunds): planes y condiciones de pago.',
          '[Privacidad](https://www.zero1llm.ai/privacy) y [condiciones](https://www.zero1llm.ai/terms): flujos de datos, licencia y empresa.',
          '[Ficha de Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): funciones de Android y fecha de actualización.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una aplicación de escritorio para descargar y ejecutar modelos locales.',
          '[Reseña de Jan](/es/power-local-llm/jan-review) — un cliente de chat sin conexión y de código abierto.',
          '[Reseña de GPT4All](/es/power-local-llm/gpt4all-review) — una aplicación de chat de escritorio sencilla con chat con documentos locales.',
          '[Reseña de Msty](/es/power-local-llm/msty-review) — un cliente de chat multiproveedor con nivel gratuito.',
          '[Asistentes de chat con LLM locales comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — la comparativa de la categoría de aplicaciones de chat.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-21',
    next_refresh_due: '2027-04-24',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-fr.webp',
    title: 'Test de Zero1LLM : chat local avec recherche web et contrôle du navigateur',
    seoTitle: 'Test de Zero1LLM : chat local avec recherche web',
    intro: 'Zero1LLM est une application pour Windows, Mac Apple Silicon, Linux et Android qui, selon son site, exécute des modèles ouverts sur votre appareil et ajoute la recherche web avec sources, le travail sur fichiers et graphiques et un navigateur IA soumis à autorisation. Ce test reflète [zero1llm.ai](https://www.zero1llm.ai/) tel que consulté le 21 décembre 2026, quand la version de bureau téléchargeable était la 0.3.0.',
    metaDescription: 'Test de Zero1LLM : IA locale sur Windows, Mac, Linux et Android avec recherche web, chat sur fichiers et navigateur. Prix et confidentialité.',
    twitterDescription: 'Test de Zero1LLM : des modèles ouverts sur votre appareil, avec recherche web et lecture de fichiers. Plateformes, installation, offres et données.',
    audience: 'Les personnes qui comparent des applications de chat IA locales et veulent savoir ce que Zero1LLM exige, coûte, comment il s’installe et quelles données quittent l’appareil.',
    readTime: '8 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test Zero1LLM',
    targetKeywords: [
      'test zero1llm',
      'zero1llm',
      'application de chat ia locale avec recherche web',
      'exécuter des modèles ouverts sur windows mac linux et android',
      'llm local contrôle du navigateur',
      'zero1llm contre lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'NVIDIA GPU',
      'AMD GPU',
    ],
    leadAnswerBlock: '**Zero1LLM (version de bureau 0.3.0) est une application d’IA locale pour Windows, Mac Apple Silicon, Linux et Android qui, selon son site, garde vos discussions et modèles locaux sur votre appareil et peut chercher sur le web ou utiliser un navigateur avec votre accord.** L’offre gratuite est sans limite de durée ; PromptQuorum n’a ni installé ni testé l’application, tout ce qui suit vient de l’éditeur et de la fiche de la boutique.',
    quickAnswerTop: {
      fr: {
        question: 'De quoi ai-je besoin pour faire tourner Zero1LLM ?',
        answer: 'Un PC Windows 10 ou 11 (64 bits), un Mac à puce M1 ou plus récente, ou un PC Linux 64 bits (Ubuntu 22.04, Debian 12, Fedora 39 ou plus récent), au moins 8 Go de mémoire (16 Go recommandés) et un compte gratuit. La carte graphique est facultative et une application Android existe.',
        bullets: [
          'Exécute des modèles ouverts de Hugging Face sur votre ordinateur.',
          'Dialogue avec vos documents et analyse des tableurs avec des graphiques.',
          'Le contrôle du navigateur demande l’autorisation site par site (Windows et macOS).',
          'Les installateurs de bureau sont signés, selon le guide d’installation.',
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
        label: 'Qu’est-ce que Zero1LLM ?',
        anchor: 'what-is-zero1llm',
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
        label: 'Tarifs',
        anchor: 'pricing',
      },
      {
        label: 'Premiers pas',
        anchor: 'getting-started',
      },
      {
        label: 'Fonctions listées par le site',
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
            text: 'Zero1LLM est une application d’IA locale pour ordinateur et Android, avec recherche web, navigateur et lecture de fichiers.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez un modèle, discutez avec lui sur votre appareil et pouvez le laisser chercher sur le web ou utiliser un navigateur site par site.',
          },
        ],
        items: [
          'Maintenance : la fiche Android a été mise à jour le 16 décembre 2026 et les installateurs 0.3.0 datent du 1er décembre 2026 ; aucun avertissement d’abandon.',
          'Licence : propriétaire selon les conditions de l’éditeur, composants open source sous leurs propres licences ; aucun dépôt de code n’est lié.',
          'Coût : offre gratuite sans limite de durée ; Pro à 15 $ par mois, puis des offres supérieures.',
          'Cloud : les modèles hébergés et vos propres clés d’API exigent une offre payante.',
          'Base : site de l’éditeur et fiche Google Play, consultés le 21 décembre 2026, sans essai pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni testé, ni mesuré Zero1LLM. Les déclarations sur les fonctions, la confidentialité et les prix ci-dessous sont celles du fabricant.',
          },
        ],
      },
      overview: {
        id: 'what-is-zero1llm',
        title: 'Qu’est-ce que Zero1LLM ?',
        content: [
          '**Zero1LLM est une application d’IA locale qui exécute des modèles ouverts sur votre ordinateur ou votre téléphone, avec des modèles cloud en option dans les offres payantes.** Le [site](https://www.zero1llm.ai/) désigne Zeronex Systems Private Limited, à Bengaluru (Inde), comme société éditrice.',
          'Les modèles ouverts viennent de Hugging Face. L’application de bureau couvre Windows, macOS et Linux ; l’application Android exécute un modèle sur le téléphone ou se connecte à votre ordinateur. L’outil en ligne de commande z1llm s’installe via npm et nécessite l’application de bureau ouverte.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Les installateurs de bureau sont sur le site de Zero1LLM, l’application Android sur Google Play.**',
        ],
        columns: [
          'Système',
          'Téléchargement',
        ],
        rows: [
          {
            'Système': 'Windows 10 ou 11 (64 bits)',
            'Téléchargement': '[Zero1LLM_0.3.0_x64-setup.exe](https://www.zero1llm.ai/download) (73 Mo)',
          },
          {
            'Système': 'Mac Apple Silicon (M1 ou plus récent)',
            'Téléchargement': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 Mo)',
          },
          {
            'Système': 'Linux (x64)',
            'Téléchargement': '[Zero1LLM_0.3.0_amd64.deb](https://www.zero1llm.ai/download) (81 Mo) ; sous Fedora, installation en une ligne',
          },
          {
            'Système': 'Android',
            'Téléchargement': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm) ; application iPhone annoncée comme « bientôt disponible »',
          },
          {
            'Système': 'Site web',
            'Téléchargement': '[zero1llm.ai](https://www.zero1llm.ai/)',
          },
          {
            'Système': 'Politique de confidentialité',
            'Téléchargement': '[zero1llm.ai/privacy](https://www.zero1llm.ai/privacy)',
          },
        ],
        note: 'Version de bureau examinée : 0.3.0, fichiers d’installation datés du 1er décembre 2026 sur le serveur de téléchargement. La fiche Android indique une mise à jour le 16 décembre 2026, la plus récente trouvée. Selon le [guide d’installation](https://www.zero1llm.ai/docs/install), l’installateur Windows est signé et l’application Mac est signée et notariée par Apple ; PromptQuorum ne l’a pas vérifié. Les Mac Intel ne sont pas pris en charge. Aucune note de version publique n’a été trouvée.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Zero1LLM exige au moins 8 GB de mémoire et en recommande 16 GB ; une carte graphique accélère les réponses mais reste facultative.** La mémoire détermine quels modèles sont utilisables en pratique.',
        ],
        columns: [
          'Mémoire',
          'Modèles suggérés par le site',
        ],
        rows: [
          {
            'Mémoire': '8 GB',
            'Modèles suggérés par le site': 'Petits modèles, de 1B à 4B paramètres',
          },
          {
            'Mémoire': '16 GB',
            'Modèles suggérés par le site': 'De 7B à 12B paramètres',
          },
          {
            'Mémoire': '32 GB ou plus',
            'Modèles suggérés par le site': 'Modèles plus grands et modèles à mélange d’experts, ainsi que la lecture d’images',
          },
        ],
        note: 'La carte graphique est facultative sous Windows et Linux. Un compte gratuit est obligatoire ; après une première connexion, l’application et les modèles locaux fonctionnent hors ligne, mais la recherche web, le navigateur et les modèles hébergés demandent une connexion. Les conditions fixent l’âge minimal à 18 ans.',
      },
      pricing: {
        id: 'pricing',
        title: 'Tarifs',
        content: [
          '**Zero1LLM propose une offre gratuite sans limite de durée ; les offres payantes ajoutent des modèles hébergés, vos propres clés cloud et plus d’appareils.**',
        ],
        columns: [
          'Offre',
          'Prix (USD)',
          'Ce que la page indique',
        ],
        rows: [
          {
            Offre: 'Free',
            'Prix (USD)': '0 $',
            'Ce que la page indique': '1 appareil, modèles locaux, recherche web, navigateur à côté du chat, application mobile',
          },
          {
            Offre: 'Pro',
            'Prix (USD)': '15 $ par mois',
            'Ce que la page indique': '2 appareils, modèles open source hébergés avec limites d’usage, vos clés ou votre cloud',
          },
          {
            Offre: 'Teams',
            'Prix (USD)': '20 $ par membre et par mois, 3 minimum',
            'Ce que la page indique': '2 appareils par membre, limites 1,5× Pro',
          },
          {
            Offre: 'Pro Max',
            'Prix (USD)': '65 $ par mois',
            'Ce que la page indique': '5 appareils, limites 5× Pro',
          },
          {
            Offre: 'Enterprise',
            'Prix (USD)': 'Sur devis',
            'Ce que la page indique': 'Limites d’appareils et d’usage sur mesure, assistance dédiée',
          },
        ],
        note: 'Relevé sur [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) le 21 décembre 2026 ; prix en dollars US. Selon la [politique de remboursement](https://www.zero1llm.ai/refunds), chaque paiement couvre 30 jours et rien ne se renouvelle automatiquement. Les modèles sur votre ordinateur n’ont pas de limite d’usage. Avec votre propre clé ou compte cloud, le fournisseur vous facture directement.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Ces étapes suivent la page de téléchargement et la liste des fonctions ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Vérifier votre ordinateur',
            whyItMatters: 'Comparez mémoire et système avec la configuration ci-dessus ; les Mac Intel ne sont pas pris en charge.',
          },
          {
            title: 'Télécharger et ouvrir l’installeur',
            whyItMatters: 'Prenez le fichier de votre système sur la page de téléchargement, ou l’application Android sur Google Play.',
          },
          {
            title: 'Se connecter avec un compte gratuit',
            whyItMatters: 'La page des prix indique qu’un compte gratuit est requis ; après une connexion, les modèles locaux fonctionnent hors ligne.',
          },
          {
            title: 'Choisir un modèle adapté à votre mémoire',
            whyItMatters: 'L’application examine votre ordinateur et indique les modèles qui devraient bien tourner.',
          },
          {
            title: 'Discuter, puis ajouter la recherche web ou des fichiers',
            whyItMatters: 'Demandez des réponses sourcées au web, joignez documents ou images, et autorisez ou refusez les actions du navigateur.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions listées par le site',
        content: [
          '**Chaque élément ci-dessous provient du site ou de son journal des modifications.**',
        ],
        items: [
          '**Recherche web.** Réponses avec sources, via DuckDuckGo, Brave, Bing ou votre propre serveur SearXNG.',
          '**Contrôle du navigateur.** L’IA n’utilise un navigateur que là où vous l’autorisez, site par site. Disponible sous Windows et macOS, pas encore sous Linux.',
          '**Fichiers, données et graphiques.** L’application répond à partir de vos documents en citant les pages, analyse des tableurs avec des graphiques et crée des fichiers PDF, Word, Excel et PowerPoint.',
          '**Images, vidéo et voix.** Génération d’images et de courtes vidéos et saisie vocale hors ligne sont annoncées ; la génération d’images sous Linux exige Ubuntu 24.04 ou plus récent.',
          '**Mémoire, projets et connecteurs.** La mémoire enregistrée est consultable et modifiable, les dossiers de projet montrent les changements à valider et des services comme GitHub se connectent via MCP.',
          '**Modèles cloud (offres payantes).** Modèles open source hébergés, ou OpenAI, Anthropic, Gemini, OpenRouter et d’autres serveurs avec votre clé ou votre cloud.',
          '**Application Android.** Selon la fiche Play, elle exécute des modèles sur le téléphone, se connecte à votre Mac ou PC et synchronise les conversations.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**L’éditeur indique que modèles locaux, discussions, mémoire et fichiers restent sur votre appareil.** Les recherches web et pages autorisées partent de votre ordinateur vers le moteur et les sites concernés, et les clés d’API sont dans le trousseau du système.',
          'Selon la [politique de confidentialité](https://www.zero1llm.ai/privacy) (datée du 13 novembre 2026), les messages destinés aux modèles hébergés transitent par les serveurs de l’éditeur vers DeepInfra, Fireworks AI ou OpenRouter aux États-Unis, sans que leur contenu soit conservé. Les messages entre téléphone et ordinateur sont relayés par ces serveurs puis supprimés après remise, au plus tard après trois heures. La politique indique n’utiliser ni analyse tierce ni rapport de plantage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du fabricant. PromptQuorum n’a audité ni l’application ni son trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Utilisateurs de Windows, Apple Silicon et Linux avec 16 Go ou plus** qui veulent une seule application pour le chat local, la recherche web et la lecture de fichiers.',
          '**Les personnes qui veulent valider les actions du navigateur site par site** plutôt que de confier un accès illimité à un agent.',
          '**Ceux qui veulent accéder depuis leur téléphone aux modèles de leur ordinateur** et acceptent un compte gratuit.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse réelles.** PromptQuorum n’a pas exécuté Zero1LLM : performances et contrôle du navigateur sont les affirmations de l’éditeur.',
          '**Code source.** Aucun dépôt n’est lié, les déclarations de confidentialité ne peuvent donc pas être vérifiées dans le code.',
          '**Recul.** Le produit est jeune : le billet de présentation de l’éditeur date du 7 octobre 2026.',
          '**Notes de version.** Aucun journal public n’a été trouvé ; les changements jusqu’à la 0.3.0 ne sont pas documentés.',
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
            Application: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / propriétaire',
            'Différence clé': 'Navigateur de modèles abouti et serveur local ; pas de contrôle du navigateur intégré',
          },
          {
            Application: '[Jan](/fr/power-local-llm/jan-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / variante Apache 2.0',
            'Différence clé': 'Client de chat hors ligne open source avec un dépôt public',
          },
          {
            Application: '[GPT4All](/fr/power-local-llm/gpt4all-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Chat de bureau open source simple, avec discussion sur documents locaux',
          },
          {
            Application: '[Msty](/fr/power-local-llm/msty-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Freemium / code fermé',
            'Différence clé': 'Client de chat multifournisseur avec offre gratuite et mises à niveau payantes',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Zero1LLM fonctionne-t-il hors ligne ?',
            a: 'Oui selon la page des prix, après une connexion et une fois un modèle téléchargé. Recherche web, navigateur et modèles hébergés demandent une connexion.',
          },
          {
            q: 'Puis-je y utiliser des modèles ChatGPT ou Claude ?',
            a: 'Oui à partir de l’offre Pro, avec votre propre clé OpenAI ou Anthropic ; les messages vont directement à ce fournisseur, qui vous facture.',
          },
          {
            q: 'Existe-t-il une application iPhone ?',
            a: 'Pas encore : le site présente la version App Store comme bientôt disponible.',
          },
          {
            q: 'Windows peut-il quand même afficher un avertissement ?',
            a: 'Le guide d’installation précise que SmartScreen peut apparaître pour une version récente malgré la signature ; vérifiez que l’éditeur est Zeronex.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Zero1LLM est une application gratuite au départ qui, selon son site, associe des modèles ouverts locaux à une recherche web sourcée, au travail sur fichiers et graphiques et à des autorisations de navigateur site par site sous Windows, Mac et Linux, avec une application Android. En face : un produit jeune, un compte obligatoire, une licence propriétaire et pas de notes de version, et PromptQuorum ne l’a pas testé. Elle convient à qui veut cet ensemble dans une seule application ; pour un dépôt public, comparez [Jan](/fr/power-local-llm/jan-review) ou [GPT4All](/fr/power-local-llm/gpt4all-review), et [LM Studio](/fr/power-local-llm/lm-studio-review) est une autre option de bureau.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Zero1LLM](https://www.zero1llm.ai/) et [page de téléchargement](https://www.zero1llm.ai/download) : version, installateurs et configuration, consultés le 21 décembre 2026.',
          '[Guide d’installation](https://www.zero1llm.ai/docs/install) : systèmes, signature et mises à jour.',
          '[Prix](https://www.zero1llm.ai/pricing) et [remboursements](https://www.zero1llm.ai/refunds) : offres et conditions de paiement.',
          '[Confidentialité](https://www.zero1llm.ai/privacy) et [conditions](https://www.zero1llm.ai/terms) : flux de données, licence et société.',
          '[Fiche Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm) : fonctions Android et date de mise à jour.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de LM Studio](/fr/power-local-llm/lm-studio-review) — une application de bureau pour télécharger et exécuter des modèles locaux.',
          '[Test de Jan](/fr/power-local-llm/jan-review) — un client de chat hors ligne open source.',
          '[Test de GPT4All](/fr/power-local-llm/gpt4all-review) — une application de chat de bureau simple avec discussion sur documents locaux.',
          '[Test de Msty](/fr/power-local-llm/msty-review) — un client de chat multifournisseur avec offre gratuite.',
          '[Assistants de chat LLM locaux : comparatif](/fr/power-local-llm/local-llm-chat-assistants-compared) — le comparatif de catégorie des applications de chat.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-21',
    next_refresh_due: '2027-04-24',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-ja.webp',
    title: 'Zero1LLMレビュー：Web検索とブラウザー操作を備えたローカルチャットアプリ',
    seoTitle: 'Zero1LLMレビュー：Web検索付きのローカルチャットアプリ',
    intro: 'Zero1LLMは、Windows、Apple Silicon搭載Mac、Linux、Android向けのアプリです。公式サイトによると、オープンモデルを手元の端末で動かし、出典付きWeb検索、ファイルとグラフの処理、許可制のAIブラウザを加えます。本レビューは2026年12月21日に確認した[zero1llm.ai](https://www.zero1llm.ai/)の内容で、当時のデスクトップ版はバージョン0.3.0でした。',
    metaDescription: 'Zero1LLMレビュー：Windows・Mac・Linux・Androidで使えるローカルAI。Web検索、ファイル対話、ブラウザ操作、料金とプライバシーを確認。',
    twitterDescription: 'Zero1LLMレビュー：手元の端末でオープンモデルを実行し、Web検索とファイル読み取りも。対応環境、インストーラー、料金、データの扱い。',
    audience: 'ローカルAIチャットアプリを比較し、Zero1LLMの必要環境、料金、導入方法、端末の外に出るデータを知りたい人。',
    readTime: '8分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Zero1LLM レビュー',
    targetKeywords: [
      'zero1llm レビュー',
      'zero1llm',
      'web検索付き ローカルai チャットアプリ',
      'windows mac linux android でオープンモデルを実行',
      'ローカルllm ブラウザー操作',
      'zero1llm lm studio 比較',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'NVIDIA GPU',
      'AMD GPU',
    ],
    leadAnswerBlock: '**Zero1LLM（デスクトップ版0.3.0）は、Windows、Apple Silicon搭載Mac、Linux、Android向けのローカルAIアプリです。公式サイトによると、チャットとローカルモデルは端末内に保存され、許可すればWeb検索やブラウザ操作もできます。** 無料プランに期限はありません。PromptQuorumは本アプリをインストールも試用もしておらず、記載内容は開発元とストア掲載情報に基づきます。',
    quickAnswerTop: {
      ja: {
        question: 'Zero1LLMを動かすには何が必要ですか？',
        answer: 'Windows 10/11（64ビット）のPC、M1以降のMac、または64ビットLinux（Ubuntu 22.04、Debian 12、Fedora 39以降）に、8GB以上のメモリ（推奨16GB）と無料アカウントが必要です。グラフィックカードは任意で、Androidアプリもあります。',
        bullets: [
          'Hugging Faceのオープンモデルを自分のPCで実行します。',
          '文書と対話し、表計算データをグラフ付きで分析します。',
          'ブラウザ操作はサイトごとに許可を求めます（WindowsとmacOS）。',
          'インストールガイドによると、デスクトップ版のインストーラーは署名済みです。',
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
        label: 'Zero1LLMとは',
        anchor: 'what-is-zero1llm',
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
        label: '料金',
        anchor: 'pricing',
      },
      {
        label: '始め方',
        anchor: 'getting-started',
      },
      {
        label: '公式サイトに記載された機能',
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
            text: 'Zero1LLMは、Web検索、ブラウザ操作、ファイル読み取りを備えた、デスクトップとAndroid向けのローカルAIアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'モデルをダウンロードして端末上でチャットし、必要に応じてサイトごとにWeb検索やブラウザ操作を任せられます。',
          },
        ],
        items: [
          '保守状況：Android版の掲載情報は2026年12月16日に更新され、0.3.0のインストーラーは2026年12月1日付のため、放置の警告は不要です。',
          'ライセンス：開発元の利用規約に基づくプロプライエタリで、オープンソース部品は各ライセンスに従います。ソースのリポジトリは公開されていません。',
          '料金：無料プランは無期限。Proは月15ドルで、上位プランもあります。',
          'クラウド：ホスト型モデルや自分のAPIキーの利用には有料プランが必要です。',
          '根拠：開発元サイトとGoogle Playの掲載情報（2026年12月21日確認）。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはZero1LLMのインストール、テスト、ベンチマークを行っていません。以下の機能、プライバシー、料金に関する記述は開発元自身のものです。',
          },
        ],
      },
      overview: {
        id: 'what-is-zero1llm',
        title: 'Zero1LLMとは',
        content: [
          '**Zero1LLMは、オープンモデルをPCやスマートフォンで実行するローカルAIアプリで、有料プランではクラウドモデルも選べます。** [公式サイト](https://www.zero1llm.ai/)は、運営会社をインド・ベンガルールのZeronex Systems Private Limitedと記載しています。',
          'オープンモデルはHugging Faceから取得します。デスクトップ版はWindows、macOS、Linuxに対応し、Android版はスマートフォン上でモデルを動かすか、自分のPCに接続します。コマンドラインツールz1llmはnpmで導入し、デスクトップアプリの起動が必要です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**デスクトップ版はZero1LLMの公式サイトから、Android版はGoogle Playから入手します。**',
        ],
        columns: [
          'システム',
          'ダウンロード',
        ],
        rows: [
          {
            'システム': 'Windows 10／11（64ビット）',
            'ダウンロード': '[Zero1LLM_0.3.0_x64-setup.exe](https://www.zero1llm.ai/download)（73MB）',
          },
          {
            'システム': 'Apple Silicon搭載Mac（M1以降）',
            'ダウンロード': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download)（79MB）',
          },
          {
            'システム': 'Linux（x64）',
            'ダウンロード': '[Zero1LLM_0.3.0_amd64.deb](https://www.zero1llm.ai/download)（81MB）。Fedoraは1行コマンドで導入',
          },
          {
            'システム': 'Android',
            'ダウンロード': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)。iPhoneアプリは「近日公開」',
          },
          {
            'システム': '公式サイト',
            'ダウンロード': '[zero1llm.ai](https://www.zero1llm.ai/)',
          },
          {
            'システム': 'プライバシーポリシー',
            'ダウンロード': '[zero1llm.ai/privacy](https://www.zero1llm.ai/privacy)',
          },
        ],
        note: '確認したデスクトップ版は0.3.0で、ダウンロードサーバー上のインストーラーは2026年12月1日付です。Android版の掲載情報には2026年12月16日の更新があり、確認できた最新の更新です。[インストールガイド](https://www.zero1llm.ai/docs/install)によると、Windows版はコード署名済み、Mac版はAppleの署名と公証を受けています（PromptQuorumは未確認）。Intel Macは非対応です。公開されたリリースノートは見つかりませんでした。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**Zero1LLMには最低8 GBのメモリが必要で、16 GBが推奨されています。グラフィックスカードは応答を速めますが、必須ではありません。** どのモデルが実用的かは、メモリで決まります。',
        ],
        columns: [
          'メモリ',
          '公式サイトが示すモデル',
        ],
        rows: [
          {
            'メモリ': '8 GB',
            '公式サイトが示すモデル': '小型モデル（1B〜4Bパラメータ）',
          },
          {
            'メモリ': '16 GB',
            '公式サイトが示すモデル': '7B〜12Bパラメータ',
          },
          {
            'メモリ': '32 GB以上',
            '公式サイトが示すモデル': 'より大きなモデルとMixture-of-Expertsモデル、および画像の読み取り',
          },
        ],
        note: 'WindowsとLinuxではグラフィックカードは任意です。無料アカウントが必要で、一度サインインすればアプリとローカルモデルはオフラインで動きます。Web検索、ブラウザ、ホスト型モデルには接続が必要です。利用規約の対象年齢は18歳以上です。',
      },
      pricing: {
        id: 'pricing',
        title: '料金',
        content: [
          '**Zero1LLMには無期限の無料プランがあり、有料プランではホスト型モデル、自分のクラウドキー、利用端末の追加が可能です。**',
        ],
        columns: [
          'プラン',
          '価格（USD）',
          'ページに記載の内容',
        ],
        rows: [
          {
            'プラン': 'Free',
            '価格（USD）': '0ドル',
            'ページに記載の内容': '1台、ローカルモデル、Web検索、チャット横のブラウザ、モバイルアプリ',
          },
          {
            'プラン': 'Pro',
            '価格（USD）': '月15ドル',
            'ページに記載の内容': '2台、利用上限付きのホスト型オープンモデル、自分のキーやクラウド',
          },
          {
            'プラン': 'Teams',
            '価格（USD）': '1人あたり月20ドル（3人から）',
            'ページに記載の内容': '1人2台、Proの1.5倍の利用上限',
          },
          {
            'プラン': 'Pro Max',
            '価格（USD）': '月65ドル',
            'ページに記載の内容': '5台、Proの5倍の利用上限',
          },
          {
            'プラン': 'Enterprise',
            '価格（USD）': '個別見積り',
            'ページに記載の内容': '端末数と利用上限を個別設定、専任サポート',
          },
        ],
        note: '2026年12月21日に[zero1llm.ai/pricing](https://www.zero1llm.ai/pricing)で確認。価格は米ドルです。[返金ポリシー](https://www.zero1llm.ai/refunds)によると、1回の支払いで30日間利用でき、自動更新はありません。自分のPC上のモデルに利用上限はありません。自分のキーやクラウドを使う場合は、提供元から直接請求されます。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
          '**以下の手順はダウンロードページと機能一覧に沿ったもので、PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'お使いのPCを確認する',
            whyItMatters: '上記の要件とメモリやOSを照らし合わせます。Intel Macは非対応です。',
          },
          {
            title: 'インストーラーをダウンロードして開く',
            whyItMatters: 'ダウンロードページでお使いのOS用ファイルを、AndroidはGoogle Playで入手します。',
          },
          {
            title: '無料アカウントでサインインする',
            whyItMatters: '料金ページによると無料アカウントが必要で、一度サインインすればローカルモデルはオフラインで使えます。',
          },
          {
            title: 'メモリに合ったモデルを選ぶ',
            whyItMatters: 'アプリがPCを確認し、快適に動く見込みのモデルを表示します。',
          },
          {
            title: 'チャットし、Web検索やファイルを追加する',
            whyItMatters: '出典付きでWebに質問し、文書や画像を添付して、ブラウザ操作は求められたら許可か拒否を選びます。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '公式サイトに記載された機能',
        content: [
          '**以下の項目はすべて、公式サイトまたはその変更履歴に基づきます。**',
        ],
        items: [
          '**Web検索。** DuckDuckGo、Brave、Bing、または自前のSearXNGサーバーを使い、出典付きで回答します。',
          '**ブラウザ操作。** AIは許可したサイトでのみブラウザを使います。WindowsとmacOSで利用でき、Linuxは未対応です。',
          '**ファイル・データ・グラフ。** 文書からページの出典を示して回答し、表計算データをグラフで分析し、PDF・Word・Excel・PowerPointを作成します。',
          '**画像・動画・音声。** 画像と短い動画の生成、オフライン音声入力が挙げられています。Linuxの画像生成にはUbuntu 24.04以降が必要です。',
          '**メモリ・プロジェクト・コネクタ。** 保存された記憶は閲覧・編集でき、プロジェクトフォルダーでは変更を確認して作業し、GitHubなどとMCPで接続できます。',
          '**クラウドモデル（有料プラン）。** ホスト型オープンモデル、または自分のキーやクラウドでOpenAI、Anthropic、Gemini、OpenRouterなどを利用します。',
          '**Androidアプリ。** Playの掲載情報によると、スマートフォン上でモデルを実行し、MacやPCに接続して会話を同期します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**開発元によると、ローカルモデル、チャット、記憶、ファイルは端末内に残ります。** Web検索と許可したページへの通信はPCから検索エンジンや各サイトへ直接送られ、APIキーはOSのキーチェーンに保存されます。',
          '[プライバシーポリシー](https://www.zero1llm.ai/privacy)（2026年11月13日付）によると、ホスト型モデルへのメッセージは開発元のサーバーを経由して米国のDeepInfra、Fireworks AI、OpenRouterに送られ、内容は保存されません。スマートフォンとPC間のメッセージも同社サーバーで中継され、配信後（遅くとも3時間後）に削除されます。第三者の解析ツールやクラッシュレポートは使わないと記載されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元自身の説明です。PromptQuorumはアプリもそのネットワーク通信も監査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**16GB以上のWindows、Apple Silicon、Linuxユーザー**で、ローカルチャット、Web検索、ファイル読み取りを1つのアプリで使いたい人。',
          '**制限のない権限を持つエージェントではなく、** ブラウザー操作をサイトごとに承認したい人。',
          '**スマートフォンから自分のPCのモデルを使いたい人**で、無料アカウントの作成に抵抗がない人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実際の品質と速度。** PromptQuorumはZero1LLMを実行していないため、性能やブラウザ操作は開発元の説明です。',
          '**ソースコード。** リポジトリが公開されていないため、プライバシーの説明をコードで確かめられません。',
          '**実績。** 新しい製品で、開発元の紹介記事は2026年10月7日付です。',
          '**リリースノート。** 公開の変更履歴が見つからず、0.3.0までの変更内容は分かりません。',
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
            'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
            '対応プラットフォーム': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料／プロプライエタリ',
            '主な違い': '成熟したモデルブラウザーとローカルサーバーを備える。ブラウザー操作は内蔵していない',
          },
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '対応プラットフォーム': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料／Apache 2.0系',
            '主な違い': '公開リポジトリのあるオープンソースのオフラインチャットクライアント',
          },
          {
            'アプリ': '[GPT4All](/ja/power-local-llm/gpt4all-review)',
            '対応プラットフォーム': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'ローカルの文書チャットを備えた、シンプルなオープンソースのデスクトップチャット',
          },
          {
            'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
            '対応プラットフォーム': 'Windows、macOS、Linux',
            '価格／ライセンス': 'フリーミアム／クローズドソース',
            '主な違い': '無料枠と有料アップグレードのある、複数プロバイダー対応のチャットクライアント',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリの掲載ページでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Zero1LLMはオフラインで使えますか？',
            a: '料金ページによると、一度サインインしてモデルをダウンロードすれば使えます。Web検索、ブラウザ、ホスト型モデルには接続が必要です。',
          },
          {
            q: 'ChatGPTやClaudeのモデルは使えますか？',
            a: 'はい、Pro以上で自分のOpenAIまたはAnthropicのキーを使えます。メッセージは提供元へ直接送られ、請求もそこから届きます。',
          },
          {
            q: 'iPhoneアプリはありますか？',
            a: 'まだありません。公式サイトはApp Store版を近日公開としています。',
          },
          {
            q: 'インストール時にWindowsが警告することはありますか？',
            a: 'インストールガイドによると、署名済みでも新しい版ではSmartScreenが表示される場合があります。発行元がZeronexか確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Zero1LLMは無料で始められるアプリで、公式サイトによると、Windows、Mac、Linuxでローカルのオープンモデルに出典付きWeb検索、ファイルとグラフの処理、サイトごとのブラウザ許可を組み合わせ、Androidアプリも用意しています。一方で、新しい製品であり、アカウントが必須で、ライセンスはプロプライエタリ、リリースノートはなく、PromptQuorumは試していません。この組み合わせを1つのアプリで使いたい人向けです。公開リポジトリを重視するなら[Jan](/ja/power-local-llm/jan-review)や[GPT4All](/ja/power-local-llm/gpt4all-review)を比較し、[LM Studio](/ja/power-local-llm/lm-studio-review)もデスクトップの選択肢です。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Zero1LLM公式サイト](https://www.zero1llm.ai/)と[ダウンロードページ](https://www.zero1llm.ai/download)：バージョン、インストーラー、要件（2026年12月21日確認）。',
          '[インストールガイド](https://www.zero1llm.ai/docs/install)：対応OS、署名、更新。',
          '[料金](https://www.zero1llm.ai/pricing)と[返金ポリシー](https://www.zero1llm.ai/refunds)：プランと支払条件。',
          '[プライバシーポリシー](https://www.zero1llm.ai/privacy)と[利用規約](https://www.zero1llm.ai/terms)：データの流れ、ライセンス、会社情報。',
          '[Google Play掲載情報](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)：Android版の機能と更新日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review)：ローカルモデルのダウンロードと実行ができるデスクトップアプリ。',
          '[Janレビュー](/ja/power-local-llm/jan-review)：オープンソースのオフラインチャットクライアント。',
          '[GPT4Allレビュー](/ja/power-local-llm/gpt4all-review)：ローカルの文書チャットを備えた、シンプルなデスクトップチャットアプリ。',
          '[Mstyレビュー](/ja/power-local-llm/msty-review)：無料枠のある、複数プロバイダー対応のチャットクライアント。',
          '[ローカルLLMチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared)：チャットアプリのカテゴリ比較。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-21',
    next_refresh_due: '2027-04-24',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-pt.webp',
    title: 'Análise do Zero1LLM: chat local com busca na web e controle do navegador',
    seoTitle: 'Análise do Zero1LLM: chat local com busca na web',
    intro: 'O Zero1LLM é um app para Windows, Macs com Apple Silicon, Linux e Android que, segundo o site, executa modelos abertos no seu dispositivo e acrescenta busca na web com fontes, trabalho com arquivos e gráficos e um navegador de IA com permissões. Esta análise reflete o [zero1llm.ai](https://www.zero1llm.ai/) consultado em 21 de dezembro de 2026, quando o download para desktop era a versão 0.3.0.',
    metaDescription: 'Análise do Zero1LLM: IA local no Windows, Mac, Linux e Android com busca na web, chat com arquivos e navegador. Preços e privacidade revisados.',
    twitterDescription: 'Análise do Zero1LLM: modelos abertos no seu dispositivo, com busca na web e leitura de arquivos. Plataformas, instaladores, planos e privacidade.',
    audience: 'Quem compara apps de chat de IA local e quer saber do que o Zero1LLM precisa, quanto custa, como se instala e que dados saem do dispositivo.',
    readTime: '8 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Zero1LLM',
    targetKeywords: [
      'análise zero1llm',
      'zero1llm',
      'app de chat de ia local com busca na web',
      'executar modelos abertos no windows mac linux e android',
      'controle de navegador llm local',
      'zero1llm vs lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'NVIDIA GPU',
      'AMD GPU',
    ],
    leadAnswerBlock: '**O Zero1LLM (versão de desktop 0.3.0) é um app de IA local para Windows, Macs com Apple Silicon, Linux e Android que, segundo o site, mantém seus chats e modelos locais no dispositivo e pode buscar na web ou usar um navegador com sua permissão.** O plano gratuito não expira; a PromptQuorum não instalou nem testou o app, portanto tudo vem do fabricante e da ficha da loja.',
    quickAnswerTop: {
      pt: {
        question: 'O que preciso para executar o Zero1LLM?',
        answer: 'Um PC com Windows 10 ou 11 (64 bits), um Mac com chip M1 ou mais novo, ou um PC Linux de 64 bits (Ubuntu 22.04, Debian 12, Fedora 39 ou mais novo), pelo menos 8 GB de memória (16 GB recomendados) e uma conta gratuita. A placa de vídeo é opcional e há app para Android.',
        bullets: [
          'Executa modelos abertos do Hugging Face no seu computador.',
          'Conversa com seus documentos e analisa planilhas com gráficos.',
          'O controle do navegador pede permissão por site (Windows e macOS).',
          'Os instaladores de desktop são assinados, segundo o guia de instalação.',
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
        label: 'O que é o Zero1LLM?',
        anchor: 'what-is-zero1llm',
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
        label: 'Preços',
        anchor: 'pricing',
      },
      {
        label: 'Como começar',
        anchor: 'getting-started',
      },
      {
        label: 'Recursos listados pelo site',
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
            text: 'O Zero1LLM é um app de IA local para desktop e Android com busca na web, navegador e leitura de arquivos.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa um modelo, conversa com ele no seu dispositivo e pode deixá-lo buscar na web ou usar um navegador site por site.',
          },
        ],
        items: [
          'Manutenção: a ficha do Android foi atualizada em 16 de dezembro de 2026 e os instaladores 0.3.0 são de 1º de dezembro de 2026; não há aviso de abandono.',
          'Licença: proprietária conforme os termos do fabricante, com componentes de código aberto sob suas licenças; nenhum repositório é indicado.',
          'Custo: plano gratuito sem prazo; o Pro custa US$ 15 por mês e há planos acima.',
          'Nuvem: modelos hospedados e chaves de API próprias exigem plano pago.',
          'Base: site do fabricante e ficha do Google Play, lidos em 21 de dezembro de 2026, sem testes próprios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, testou nem mediu o Zero1LLM. As afirmações de recursos, privacidade e preço abaixo são do próprio fabricante.',
          },
        ],
      },
      overview: {
        id: 'what-is-zero1llm',
        title: 'O que é o Zero1LLM?',
        content: [
          '**O Zero1LLM é um app de IA local que executa modelos abertos no computador ou celular, com modelos em nuvem opcionais nos planos pagos.** O [site](https://www.zero1llm.ai/) indica a Zeronex Systems Private Limited, de Bengaluru (Índia), como a empresa responsável.',
          'Os modelos abertos vêm do Hugging Face. O app de desktop cobre Windows, macOS e Linux; o de Android executa um modelo no celular ou se conecta ao seu computador. A ferramenta de terminal z1llm é instalada via npm e precisa do app de desktop aberto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Os instaladores de desktop estão no site do Zero1LLM e o app Android no Google Play.**',
        ],
        columns: [
          'Sistema',
          'Download',
        ],
        rows: [
          {
            Sistema: 'Windows 10 ou 11 (64 bits)',
            Download: '[Zero1LLM_0.3.0_x64-setup.exe](https://www.zero1llm.ai/download) (73 MB)',
          },
          {
            Sistema: 'Mac com Apple Silicon (M1 ou mais novo)',
            Download: '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            Sistema: 'Linux (x64)',
            Download: '[Zero1LLM_0.3.0_amd64.deb](https://www.zero1llm.ai/download) (81 MB); no Fedora, instalação em uma linha',
          },
          {
            Sistema: 'Android',
            Download: '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm); app para iPhone anunciado como “em breve”',
          },
          {
            Sistema: 'Site',
            Download: '[zero1llm.ai](https://www.zero1llm.ai/)',
          },
          {
            Sistema: 'Política de privacidade',
            Download: '[zero1llm.ai/privacy](https://www.zero1llm.ai/privacy)',
          },
        ],
        note: 'Versão de desktop analisada: 0.3.0, com instaladores datados de 1º de dezembro de 2026 no servidor de download. A ficha do Android mostra atualização em 16 de dezembro de 2026, a mais recente encontrada. Segundo o [guia de instalação](https://www.zero1llm.ai/docs/install), o instalador do Windows é assinado e o app do Mac é assinado e autenticado pela Apple; a PromptQuorum não verificou isso. Macs Intel não são compatíveis. Não foram encontradas notas de versão públicas.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Zero1LLM exige no mínimo 8 GB de memória e recomenda 16 GB; uma placa de vídeo acelera as respostas, mas é opcional.** A memória decide quais modelos são práticos.',
        ],
        columns: [
          'Memória',
          'Modelos sugeridos pelo site',
        ],
        rows: [
          {
            'Memória': '8 GB',
            'Modelos sugeridos pelo site': 'Modelos pequenos, de 1B a 4B de parâmetros',
          },
          {
            'Memória': '16 GB',
            'Modelos sugeridos pelo site': 'De 7B a 12B de parâmetros',
          },
          {
            'Memória': '32 GB ou mais',
            'Modelos sugeridos pelo site': 'Modelos maiores e de mistura de especialistas, além de leitura de imagens',
          },
        ],
        note: 'A placa de vídeo é opcional no Windows e no Linux. É necessária uma conta gratuita; após um login, o app e os modelos locais funcionam offline, mas busca na web, navegador e modelos hospedados exigem conexão. Os termos fixam idade mínima de 18 anos.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preços',
        content: [
          '**O Zero1LLM tem um plano gratuito sem prazo; os pagos acrescentam modelos hospedados, chaves de nuvem próprias e mais dispositivos.**',
        ],
        columns: [
          'Plano',
          'Preço (USD)',
          'O que a página lista',
        ],
        rows: [
          {
            Plano: 'Free',
            'Preço (USD)': 'US$ 0',
            'O que a página lista': '1 dispositivo, modelos locais, busca na web, navegador ao lado do chat, app móvel',
          },
          {
            Plano: 'Pro',
            'Preço (USD)': 'US$ 15 por mês',
            'O que a página lista': '2 dispositivos, modelos abertos hospedados com limites de uso, suas chaves ou nuvem',
          },
          {
            Plano: 'Teams',
            'Preço (USD)': 'US$ 20 por membro por mês, mínimo 3',
            'O que a página lista': '2 dispositivos por membro, limites 1,5× Pro',
          },
          {
            Plano: 'Pro Max',
            'Preço (USD)': 'US$ 65 por mês',
            'O que a página lista': '5 dispositivos, limites 5× Pro',
          },
          {
            Plano: 'Enterprise',
            'Preço (USD)': 'Sob consulta',
            'O que a página lista': 'Limites de dispositivos e uso sob medida, suporte dedicado',
          },
        ],
        note: 'Lido em [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) em 21 de dezembro de 2026; preços em dólares americanos. Segundo a [política de reembolso](https://www.zero1llm.ai/refunds), cada pagamento vale 30 dias e nada se renova sozinho. Modelos no seu computador não têm limite de uso. Com chave ou conta de nuvem próprias, o provedor cobra você diretamente.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**Os passos seguem a página de download e a lista de recursos; a PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Confira o seu computador',
            whyItMatters: 'Compare memória e sistema com os requisitos; Macs Intel não são compatíveis.',
          },
          {
            title: 'Baixe e abra o instalador',
            whyItMatters: 'Baixe o arquivo do seu sistema na página de download, ou o app Android no Google Play.',
          },
          {
            title: 'Entre com uma conta gratuita',
            whyItMatters: 'A página de preços exige conta gratuita; após o login, os modelos locais funcionam offline.',
          },
          {
            title: 'Escolha um modelo que caiba na sua memória',
            whyItMatters: 'O app avalia seu computador e mostra quais modelos devem rodar bem.',
          },
          {
            title: 'Converse e depois acrescente busca na web ou arquivos',
            whyItMatters: 'Peça respostas da web com fontes, anexe documentos ou imagens e permita ou negue ações do navegador.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos listados pelo site',
        content: [
          '**Cada item abaixo vem do site ou do changelog dele.**',
        ],
        items: [
          '**Busca na web.** Respostas com fontes, via DuckDuckGo, Brave, Bing ou seu servidor SearXNG.',
          '**Controle do navegador.** A IA usa um navegador só onde você permite, site por site. Disponível no Windows e macOS, ainda não no Linux.',
          '**Arquivos, dados e gráficos.** O app responde com base em seus documentos citando páginas, analisa planilhas com gráficos e cria arquivos PDF, Word, Excel e PowerPoint.',
          '**Imagens, vídeo e voz.** São anunciados geração de imagens e vídeos curtos e ditado offline; gerar imagens no Linux exige Ubuntu 24.04 ou mais novo.',
          '**Memória, projetos e conectores.** Dá para ver e editar a memória salva, trabalhar em pastas de projeto com alterações revisadas e conectar serviços como GitHub via MCP.',
          '**Modelos em nuvem (planos pagos).** Modelos abertos hospedados, ou OpenAI, Anthropic, Gemini, OpenRouter e outros servidores com sua chave ou nuvem.',
          '**App Android.** Segundo a ficha do Play, executa modelos no celular, conecta-se ao seu Mac ou PC e sincroniza conversas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**O fabricante afirma que modelos locais, chats, memória e arquivos ficam no seu dispositivo.** Buscas e páginas permitidas vão do seu computador ao buscador e aos sites, e as chaves de API ficam no chaveiro do sistema.',
          'Segundo a [política de privacidade](https://www.zero1llm.ai/privacy) (de 13 de novembro de 2026), mensagens para modelos hospedados passam pelos servidores do fabricante até DeepInfra, Fireworks AI ou OpenRouter nos Estados Unidos, sem armazenamento do conteúdo. Mensagens entre celular e computador são retransmitidas por esses servidores e apagadas após a entrega, no máximo em três horas. A política declara não usar análise de terceiros nem relatórios de falhas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são declarações do fabricante. A PromptQuorum não auditou o aplicativo nem o tráfego de rede dele.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Windows, Apple Silicon e Linux com 16 GB ou mais** que querem um só app para chat local, busca na web e leitura de arquivos.',
          '**Pessoas que querem aprovar as ações do navegador site a site** em vez de um agente com acesso irrestrito.',
          '**Quem quer acessar pelo celular os modelos do próprio computador** e aceita uma conta gratuita.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade reais.** A PromptQuorum não executou o Zero1LLM: desempenho e controle do navegador são afirmações do fabricante.',
          '**Código-fonte.** Nenhum repositório é indicado, então as declarações de privacidade não podem ser conferidas no código.',
          '**Histórico.** O produto é novo: a publicação de apresentação do fabricante é de 7 de outubro de 2026.',
          '**Notas de versão.** Não há registro público de mudanças, então as alterações até a 0.3.0 não estão documentadas.',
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
            App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / proprietário',
            'Diferença principal': 'Navegador de modelos maduro e servidor local; sem controle de navegador integrado',
          },
          {
            App: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / variante do Apache 2.0',
            'Diferença principal': 'Cliente de chat offline de código aberto com repositório público',
          },
          {
            App: '[GPT4All](/pt/power-local-llm/gpt4all-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Chat de desktop simples e de código aberto, com chat com documentos locais',
          },
          {
            App: '[Msty](/pt/power-local-llm/msty-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Cliente de chat com vários provedores, com plano gratuito e upgrades pagos',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Zero1LLM funciona offline?',
            a: 'Segundo a página de preços, sim, após um login e com um modelo baixado. Busca na web, navegador e modelos hospedados precisam de conexão.',
          },
          {
            q: 'Posso usar modelos do ChatGPT ou do Claude?',
            a: 'Sim, a partir do plano Pro, com sua chave da OpenAI ou Anthropic; as mensagens vão direto ao provedor, que cobra você.',
          },
          {
            q: 'Existe app para iPhone?',
            a: 'Ainda não: o site marca a versão da App Store como em breve.',
          },
          {
            q: 'O Windows pode avisar na instalação?',
            a: 'O guia de instalação diz que o SmartScreen pode aparecer em uma versão nova mesmo com o instalador assinado; confira se o editor é a Zeronex.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Zero1LLM é um app gratuito para começar que, segundo o site, une modelos abertos locais a busca na web com fontes, trabalho com arquivos e gráficos e permissões de navegador por site no Windows, Mac e Linux, com app Android. Contra: é um produto novo, exige conta, tem licença proprietária e não publica notas de versão, e a PromptQuorum não o testou. Serve a quem quer esse conjunto em um só app; se quiser repositório público, compare [Jan](/pt/power-local-llm/jan-review) ou [GPT4All](/pt/power-local-llm/gpt4all-review), e o [LM Studio](/pt/power-local-llm/lm-studio-review) é outra opção de desktop.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Zero1LLM](https://www.zero1llm.ai/) e [página de download](https://www.zero1llm.ai/download): versão, instaladores e requisitos, consultados em 21 de dezembro de 2026.',
          '[Guia de instalação](https://www.zero1llm.ai/docs/install): sistemas, assinatura e atualizações.',
          '[Preços](https://www.zero1llm.ai/pricing) e [reembolsos](https://www.zero1llm.ai/refunds): planos e condições de pagamento.',
          '[Privacidade](https://www.zero1llm.ai/privacy) e [termos](https://www.zero1llm.ai/terms): fluxo de dados, licença e empresa.',
          '[Ficha do Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): recursos no Android e data de atualização.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um aplicativo de desktop para baixar e executar modelos locais.',
          '[Análise do Jan](/pt/power-local-llm/jan-review) — um cliente de chat offline de código aberto.',
          '[Análise do GPT4All](/pt/power-local-llm/gpt4all-review) — um aplicativo de chat de desktop simples, com chat com documentos locais.',
          '[Análise do Msty](/pt/power-local-llm/msty-review) — um cliente de chat com vários provedores e plano gratuito.',
          '[Assistentes de chat de LLM locais comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — a comparação da categoria de apps de chat.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-21',
    next_refresh_due: '2027-04-24',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-ar.webp',
    title: 'مراجعة Zero1LLM: تطبيق دردشة محلي مع بحث على الويب وتحكم بالمتصفح',
    seoTitle: 'مراجعة Zero1LLM: تطبيق دردشة محلي مع بحث على الويب',
    intro: 'Zero1LLM تطبيق لأنظمة Windows وأجهزة Mac بمعالجات Apple Silicon وLinux وAndroid، يشغّل وفق موقعه النماذج المفتوحة على جهازك ويضيف البحث على الويب مع المصادر والعمل على الملفات والرسوم البيانية ومتصفح ذكاء اصطناعي بإذن منك. تعكس هذه المراجعة ما ورد في [zero1llm.ai](https://www.zero1llm.ai/) عند فحصه في 21 ديسمبر 2026، حين كان إصدار سطح المكتب المتاح للتنزيل 0.3.0.',
    metaDescription: "مراجعة Zero1LLM: ذكاء اصطناعي محلي على Windows وMac وLinux وAndroid مع بحث الويب ومحادثة الملفات والتحكم بالمتصفح، مع مراجعة الأسعار والخصوصية.",
    twitterDescription: 'مراجعة Zero1LLM: نماذج مفتوحة على جهازك مع بحث الويب وقراءة الملفات. المنصات وملفات التثبيت والخطط والخصوصية.',
    audience: 'من يقارنون تطبيقات الدردشة المحلية بالذكاء الاصطناعي ويريدون معرفة متطلبات Zero1LLM وتكلفته وطريقة تثبيته وما يغادر الجهاز من بيانات.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Zero1LLM',
    targetKeywords: [
      'مراجعة zero1llm',
      'zero1llm',
      'تطبيق دردشة محلي مع بحث على الويب',
      'تشغيل النماذج المفتوحة على windows وmac وlinux وandroid',
      'تحكم المتصفح بالنماذج المحلية',
      'zero1llm مقابل lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'NVIDIA GPU',
      'AMD GPU',
    ],
    leadAnswerBlock: '**Zero1LLM (إصدار سطح المكتب 0.3.0) تطبيق ذكاء اصطناعي محلي لأنظمة Windows وMac بمعالجات Apple Silicon وLinux وAndroid، ويُبقي وفق موقعه محادثاتك ونماذجك المحلية على جهازك، ويمكنه البحث على الويب أو استخدام المتصفح بإذنك.** الخطة المجانية بلا حد زمني؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره، فكل ما هنا منقول عن الشركة المطوّرة وصفحة المتجر.',
    quickAnswerTop: {
      ar: {
        question: 'ماذا أحتاج لتشغيل Zero1LLM؟',
        answer: 'حاسوب بنظام Windows 10 أو 11 (64 بت) أو Mac بشريحة M1 أو أحدث أو حاسوب Linux بمعمارية 64 بت (Ubuntu 22.04 أو Debian 12 أو Fedora 39 فأحدث)، وذاكرة 8 GB على الأقل (يُنصح بـ16 GB) وحساب مجاني. بطاقة الرسوميات اختيارية، ويوجد تطبيق لـAndroid.',
        bullets: [
          'يشغّل النماذج المفتوحة من Hugging Face على حاسوبك.',
          'يحادث مستنداتك ويحلل جداول البيانات برسوم بيانية.',
          'يطلب التحكم بالمتصفح الإذن لكل موقع (Windows وmacOS).',
          'ملفات التثبيت لسطح المكتب موقّعة وفق دليل التثبيت.',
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
        label: 'ما هو Zero1LLM؟',
        anchor: 'what-is-zero1llm',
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
        label: 'الأسعار',
        anchor: 'pricing',
      },
      {
        label: 'كيف تبدأ',
        anchor: 'getting-started',
      },
      {
        label: 'الميزات التي يذكرها الموقع',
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
            text: 'Zero1LLM تطبيق ذكاء اصطناعي محلي لسطح المكتب وAndroid مع بحث الويب والتحكم بالمتصفح وقراءة الملفات.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل نموذجاً وتحادثه على جهازك، ويمكنك السماح له بالبحث على الويب أو استخدام المتصفح موقعاً بموقع.',
          },
        ],
        items: [
          'الصيانة: حُدّثت صفحة Android في 16 ديسمبر 2026 وملفات الإصدار 0.3.0 مؤرخة في 1 ديسمبر 2026، فلا حاجة إلى تحذير التوقف.',
          'الترخيص: ملكية خاصة وفق شروط الشركة، مع مكونات مفتوحة المصدر بتراخيصها؛ ولا يوجد رابط لمستودع الشيفرة.',
          'التكلفة: خطة مجانية بلا حد زمني؛ وخطة Pro بسعر 15 دولاراً شهرياً وفوقها خطط أعلى.',
          'السحابة: النماذج المستضافة ومفاتيح API الخاصة بك تتطلب خطة مدفوعة.',
          'الأساس: موقع الشركة وصفحة Google Play، قُرئا في 21 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Zero1LLM ولم تختبره ولم تجرِ عليه قياسات أداء. عبارات الميزات والخصوصية والأسعار أدناه هي عبارات الصانع نفسه.',
          },
        ],
      },
      overview: {
        id: 'what-is-zero1llm',
        title: 'ما هو Zero1LLM؟',
        content: [
          '**Zero1LLM تطبيق ذكاء اصطناعي محلي يشغّل النماذج المفتوحة على حاسوبك أو هاتفك، مع نماذج سحابية اختيارية في الخطط المدفوعة.** يذكر [الموقع](https://www.zero1llm.ai/) أن الشركة المطوّرة هي Zeronex Systems Private Limited في بنغالورو بالهند.',
          'تأتي النماذج المفتوحة من Hugging Face. يغطي تطبيق سطح المكتب Windows وmacOS وLinux، ويشغّل تطبيق Android نموذجاً على الهاتف أو يتصل بحاسوبك. أداة سطر الأوامر z1llm تُثبَّت عبر npm وتحتاج إلى تشغيل تطبيق سطح المكتب.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**ملفات تثبيت سطح المكتب على موقع Zero1LLM، وتطبيق Android على Google Play.**',
        ],
        columns: [
          'النظام',
          'التنزيل',
        ],
        rows: [
          {
            'النظام': 'Windows 10 أو 11 (64 بت)',
            'التنزيل': '[Zero1LLM_0.3.0_x64-setup.exe](https://www.zero1llm.ai/download) (73 MB)',
          },
          {
            'النظام': 'Mac بمعالج Apple Silicon (M1 أو أحدث)',
            'التنزيل': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            'النظام': 'Linux (x64)',
            'التنزيل': '[Zero1LLM_0.3.0_amd64.deb](https://www.zero1llm.ai/download) (81 MB)؛ وعلى Fedora تثبيت بسطر واحد',
          },
          {
            'النظام': 'Android',
            'التنزيل': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)؛ وتطبيق iPhone معلَن أنه قادم قريباً',
          },
          {
            'النظام': 'الموقع الرسمي',
            'التنزيل': '[zero1llm.ai](https://www.zero1llm.ai/)',
          },
          {
            'النظام': 'سياسة الخصوصية',
            'التنزيل': '[zero1llm.ai/privacy](https://www.zero1llm.ai/privacy)',
          },
        ],
        note: 'إصدار سطح المكتب المُراجَع: 0.3.0، وملفات التثبيت مؤرخة في 1 ديسمبر 2026 على خادم التنزيل. وتُظهر صفحة Android تحديثاً في 16 ديسمبر 2026، وهو أحدث تحديث عُثر عليه. ويذكر [دليل التثبيت](https://www.zero1llm.ai/docs/install) أن مثبّت Windows موقّع رقمياً وأن تطبيق Mac موقّع وموثّق من Apple؛ ولم تتحقق PromptQuorum من ذلك. أجهزة Mac بمعالج Intel غير مدعومة. ولم يُعثر على ملاحظات إصدار منشورة.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج Zero1LLM إلى 8 GB من الذاكرة كحد أدنى ويوصي بـ 16 GB؛ وبطاقة الرسوميات تسرّع الإجابات لكنها اختيارية.** والذاكرة هي التي تحدد النماذج العملية.',
        ],
        columns: [
          'الذاكرة',
          'النماذج التي يقترحها الموقع',
        ],
        rows: [
          {
            'الذاكرة': '8 GB',
            'النماذج التي يقترحها الموقع': 'نماذج صغيرة، من 1B إلى 4B معامل',
          },
          {
            'الذاكرة': '16 GB',
            'النماذج التي يقترحها الموقع': 'من 7B إلى 12B معامل',
          },
          {
            'الذاكرة': '32 GB أو أكثر',
            'النماذج التي يقترحها الموقع': 'نماذج أكبر ونماذج خليط الخبراء، مع قراءة الصور',
          },
        ],
        note: 'بطاقة الرسوميات اختيارية على Windows وLinux. يلزم حساب مجاني؛ وبعد تسجيل الدخول مرة واحدة يعمل التطبيق والنماذج المحلية دون اتصال، أما بحث الويب والمتصفح والنماذج المستضافة فتحتاج إلى الإنترنت. وتشترط الشروط سن 18 عاماً على الأقل.',
      },
      pricing: {
        id: 'pricing',
        title: 'الأسعار',
        content: [
          '**لدى Zero1LLM خطة مجانية بلا حد زمني؛ وتضيف الخطط المدفوعة نماذج مستضافة ومفاتيحك السحابية وأجهزة أكثر.**',
        ],
        columns: [
          'الخطة',
          'السعر (USD)',
          'ما تذكره الصفحة',
        ],
        rows: [
          {
            'الخطة': 'Free',
            'السعر (USD)': '0 دولار',
            'ما تذكره الصفحة': 'جهاز واحد، نماذج محلية، بحث ويب، متصفح بجانب الدردشة، تطبيق الهاتف',
          },
          {
            'الخطة': 'Pro',
            'السعر (USD)': '15 دولاراً شهرياً',
            'ما تذكره الصفحة': 'جهازان، نماذج مفتوحة مستضافة بحدود استخدام، مفاتيحك أو سحابتك',
          },
          {
            'الخطة': 'Teams',
            'السعر (USD)': '20 دولاراً للعضو شهرياً، 3 أعضاء على الأقل',
            'ما تذكره الصفحة': 'جهازان للعضو، حدود تعادل 1.5 ضعف Pro',
          },
          {
            'الخطة': 'Pro Max',
            'السعر (USD)': '65 دولاراً شهرياً',
            'ما تذكره الصفحة': '5 أجهزة، حدود تعادل 5 أضعاف Pro',
          },
          {
            'الخطة': 'Enterprise',
            'السعر (USD)': 'سعر مخصص',
            'ما تذكره الصفحة': 'حدود أجهزة واستخدام مخصصة ودعم خاص',
          },
        ],
        note: 'قُرئت من [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) في 21 ديسمبر 2026، والأسعار بالدولار الأمريكي. ووفق [سياسة الاسترداد](https://www.zero1llm.ai/refunds) تغطي كل دفعة 30 يوماً ولا يتجدد شيء تلقائياً. لا حدود استخدام للنماذج على حاسوبك. ومع مفتاحك أو حسابك السحابي يحاسبك المزوّد مباشرة.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**تتبع هذه الخطوات صفحة التنزيل وقائمة الميزات؛ ولم تنفّذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'افحص حاسوبك',
            whyItMatters: 'قارن الذاكرة والنظام بالمتطلبات أعلاه؛ أجهزة Mac بمعالج Intel غير مدعومة.',
          },
          {
            title: 'نزّل المثبّت وافتحه',
            whyItMatters: 'نزّل ملف نظامك من صفحة التنزيل، أو تطبيق Android من Google Play.',
          },
          {
            title: 'سجّل الدخول بحساب مجاني',
            whyItMatters: 'تذكر صفحة الأسعار أن الحساب المجاني مطلوب؛ وبعد تسجيل الدخول تعمل النماذج المحلية دون اتصال.',
          },
          {
            title: 'اختر نموذجًا يناسب ذاكرتك',
            whyItMatters: 'يفحص التطبيق حاسوبك ويعرض النماذج المتوقع أن تعمل جيداً.',
          },
          {
            title: 'تحدّث، ثم أضف البحث على الويب أو الملفات',
            whyItMatters: 'اطلب إجابات من الويب مع المصادر، وأرفق مستندات أو صوراً، واسمح بإجراءات المتصفح أو ارفضها عند السؤال.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي يذكرها الموقع',
        content: [
          '**كل بند أدناه مصدره الموقع أو سجل التغييرات.**',
        ],
        items: [
          '**بحث الويب.** إجابات مع المصادر عبر DuckDuckGo أو Brave أو Bing أو خادم SearXNG الخاص بك.',
          '**التحكم بالمتصفح.** لا يستخدم الذكاء الاصطناعي المتصفح إلا حيث تسمح، موقعاً بموقع. متاح على Windows وmacOS وليس بعد على Linux.',
          '**الملفات والبيانات والرسوم.** يجيب من مستنداتك مع ذكر الصفحات، ويحلل جداول البيانات برسوم بيانية، وينشئ ملفات PDF وWord وExcel وPowerPoint.',
          '**الصور والفيديو والصوت.** يُذكر توليد الصور ومقاطع قصيرة وإملاء صوتي دون اتصال؛ ويحتاج توليد الصور على Linux إلى Ubuntu 24.04 أو أحدث.',
          '**الذاكرة والمشاريع والموصلات.** يمكنك عرض الذاكرة المحفوظة وتعديلها، والعمل في مجلدات مشاريع مع مراجعة التغييرات، وربط خدمات مثل GitHub عبر MCP.',
          '**النماذج السحابية (الخطط المدفوعة).** نماذج مفتوحة مستضافة، أو OpenAI وAnthropic وGemini وOpenRouter وخوادم أخرى بمفتاحك أو سحابتك.',
          '**تطبيق Android.** وفق صفحة Play يشغّل النماذج على الهاتف ويتصل بجهاز Mac أو PC ويزامن المحادثات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تقول الشركة إن النماذج المحلية والمحادثات والذاكرة والملفات تبقى على جهازك.** تنتقل عمليات البحث والصفحات المسموح بها من حاسوبك إلى محرك البحث والمواقع المعنية، وتُحفظ مفاتيح API في سلسلة مفاتيح النظام.',
          'وفق [سياسة الخصوصية](https://www.zero1llm.ai/privacy) (بتاريخ 13 نوفمبر 2026) تمر الرسائل الموجهة إلى النماذج المستضافة عبر خوادم الشركة إلى DeepInfra أو Fireworks AI أو OpenRouter في الولايات المتحدة دون تخزين محتواها. وتُنقل الرسائل بين الهاتف والحاسوب عبر خوادم الشركة وتُحذف بعد التسليم، وخلال ثلاث ساعات على الأكثر. وتنص السياسة على عدم استخدام تحليلات من أطراف ثالثة أو تقارير أعطال.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه عبارات الصانع. لم تدقق PromptQuorum التطبيق ولا حركة الشبكة فيه.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Windows وApple Silicon وLinux بذاكرة 16 GB أو أكثر** ممن يريدون تطبيقاً واحداً للدردشة المحلية وبحث الويب وقراءة الملفات.',
          '**من يريدون اعتماد إجراءات المتصفح موقعًا بعد موقع** بدل وكيل بصلاحيات مفتوحة.',
          '**من يريد الوصول من هاتفه إلى نماذج حاسوبه** ولا يمانع إنشاء حساب مجاني.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة عملياً.** لم تشغّل PromptQuorum تطبيق Zero1LLM، فالأداء والتحكم بالمتصفح من ادعاءات الشركة.',
          '**الشيفرة المصدرية.** لا رابط لمستودع، فلا يمكن التحقق من تصريحات الخصوصية عبر الشيفرة.',
          '**سجل الاستخدام.** المنتج حديث: مقال التعريف من الشركة مؤرخ في 7 أكتوبر 2026.',
          '**ملاحظات الإصدار.** لم يُعثر على سجل تغييرات منشور، فالتغييرات حتى 0.3.0 غير موثقة.',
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
            'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الرخصة': 'مجاني / مملوك',
            'الفرق الأبرز': 'متصفح نماذج ناضج وخادم محلي؛ دون تحكم مدمج بالمتصفح',
          },
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الرخصة': 'مجاني / صيغة من Apache 2.0',
            'الفرق الأبرز': 'عميل دردشة مفتوح المصدر يعمل دون اتصال ومستودعه علني',
          },
          {
            'التطبيق': '[GPT4All](/ar/power-local-llm/gpt4all-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الأبرز': 'دردشة مكتبية مفتوحة المصدر بسيطة مع دردشة على المستندات محليًا',
          },
          {
            'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الرخصة': 'مجاني جزئيًا / مغلق المصدر',
            'الفرق الأبرز': 'عميل دردشة متعدد المزوّدين بطبقة مجانية وترقيات مدفوعة',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Zero1LLM دون اتصال؟',
            a: 'تقول صفحة الأسعار نعم، بعد تسجيل الدخول مرة وتنزيل نموذج. أما بحث الويب والمتصفح والنماذج المستضافة فتحتاج إلى اتصال.',
          },
          {
            q: 'هل يمكنني استخدام نماذج ChatGPT أو Claude فيه؟',
            a: 'نعم، من خطة Pro فأعلى بمفتاح OpenAI أو Anthropic الخاص بك؛ تذهب الرسائل مباشرة إلى المزوّد وهو من يحاسبك.',
          },
          {
            q: 'هل يوجد تطبيق لـiPhone؟',
            a: 'ليس بعد: يصف الموقع إصدار App Store بأنه قادم قريباً.',
          },
          {
            q: 'هل قد يحذرني Windows عند التثبيت؟',
            a: 'يذكر دليل التثبيت أن SmartScreen قد يظهر مع إصدار جديد رغم توقيع المثبّت؛ تأكد أن الناشر هو Zeronex.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Zero1LLM تطبيق يمكن البدء به مجاناً، ويجمع وفق موقعه بين النماذج المفتوحة المحلية وبحث الويب المُسنَد والعمل على الملفات والرسوم وأذونات المتصفح لكل موقع على Windows وMac وLinux، مع تطبيق لـAndroid. في المقابل، المنتج حديث، ويشترط حساباً، وترخيصه ملكية خاصة، ولا ينشر ملاحظات إصدار، ولم تختبره PromptQuorum. يناسب من يريد هذه المزايا في تطبيق واحد؛ ومن يفضّل مستودعاً علنياً يمكنه مقارنة [Jan](/ar/power-local-llm/jan-review) أو [GPT4All](/ar/power-local-llm/gpt4all-review)، كما أن [LM Studio](/ar/power-local-llm/lm-studio-review) خيار آخر لسطح المكتب.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Zero1LLM](https://www.zero1llm.ai/) و[صفحة التنزيل](https://www.zero1llm.ai/download): الإصدار وملفات التثبيت والمتطلبات، في 21 ديسمبر 2026.',
          '[دليل التثبيت](https://www.zero1llm.ai/docs/install): الأنظمة والتوقيع والتحديثات.',
          '[الأسعار](https://www.zero1llm.ai/pricing) و[سياسة الاسترداد](https://www.zero1llm.ai/refunds): الخطط وشروط الدفع.',
          '[سياسة الخصوصية](https://www.zero1llm.ai/privacy) و[الشروط](https://www.zero1llm.ai/terms): تدفق البيانات والترخيص وبيانات الشركة.',
          '[صفحة Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): مزايا Android وتاريخ التحديث.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق مكتبي لتنزيل النماذج المحلية وتشغيلها.',
          '[مراجعة Jan](/ar/power-local-llm/jan-review) — عميل دردشة مفتوح المصدر يعمل دون اتصال.',
          '[مراجعة GPT4All](/ar/power-local-llm/gpt4all-review) — تطبيق دردشة مكتبي بسيط مع دردشة على المستندات محليًا.',
          '[مراجعة Msty](/ar/power-local-llm/msty-review) — عميل دردشة متعدد المزوّدين بطبقة مجانية.',
          '[مقارنة مساعدي الدردشة المحليين](/ar/power-local-llm/local-llm-chat-assistants-compared) — مقارنة الفئة لتطبيقات الدردشة.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-21',
    next_refresh_due: '2027-04-24',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-zh.webp',
    title: 'Zero1LLM 评测：支持联网搜索和浏览器控制的本地聊天应用',
    seoTitle: 'Zero1LLM 评测：带联网搜索和浏览器控制的聊天应用',
    intro: 'Zero1LLM 是一款面向 Windows、Apple Silicon Mac、Linux 和 Android 的应用。据其官网介绍，它在您自己的设备上运行开源模型，并提供带来源的网页搜索、文件与图表处理以及需授权的 AI 浏览器。本评测依据 2026 年 12 月 21 日查阅的 [zero1llm.ai](https://www.zero1llm.ai/)，当时桌面版下载版本为 0.3.0。',
    metaDescription: 'Zero1LLM 评测：支持 Windows、Mac、Linux 和 Android 的本地 AI，提供网页搜索、文件对话与浏览器控制，并核查价格和隐私政策。',
    twitterDescription: 'Zero1LLM 评测：在自己的设备上运行开源模型，支持网页搜索和文件读取。涵盖平台、安装包、套餐与数据处理。',
    audience: '正在比较本地 AI 聊天应用，想了解 Zero1LLM 的运行要求、价格、安装方式以及哪些数据会离开设备的读者。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Zero1LLM 评测',
    targetKeywords: [
      'zero1llm 评测',
      'zero1llm',
      '带联网搜索的本地 ai 聊天应用',
      '在 windows mac linux 和 android 上运行开源模型',
      '本地大模型浏览器控制',
      'zero1llm 与 lm studio 对比',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'NVIDIA GPU',
      'AMD GPU',
    ],
    leadAnswerBlock: '**Zero1LLM（桌面版 0.3.0）是一款支持 Windows、Apple Silicon Mac、Linux 和 Android 的本地 AI 应用。据官网称，聊天记录和本地模型保存在您的设备上，经您许可后还可搜索网页或操作浏览器。** 免费套餐不限时长；PromptQuorum 未安装或测试该应用，以下内容均来自开发商和应用商店页面。',
    quickAnswerTop: {
      zh: {
        question: '运行 Zero1LLM 需要什么？',
        answer: '需要 Windows 10 或 11（64 位）电脑、搭载 M1 或更新芯片的 Mac，或 64 位 Linux 电脑（Ubuntu 22.04、Debian 12、Fedora 39 或更新版本），至少 8 GB 内存（建议 16 GB）以及一个免费账户。显卡为可选项，另有 Android 应用。',
        bullets: [
          '在自己的电脑上运行 Hugging Face 的开源模型。',
          '可与文档对话，并用图表分析电子表格。',
          '浏览器控制按网站逐一请求授权（Windows 和 macOS）。',
          '安装指南称桌面版安装包已签名。',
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
        label: 'Zero1LLM 是什么？',
        anchor: 'what-is-zero1llm',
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
        label: '定价',
        anchor: 'pricing',
      },
      {
        label: '上手步骤',
        anchor: 'getting-started',
      },
      {
        label: '官网列出的功能',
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
            text: 'Zero1LLM 是一款面向桌面和 Android 的本地 AI 应用，支持网页搜索、浏览器控制和文件读取。',
          },
          {
            type: 'plain-terms',
            text: '下载一个模型，在自己的设备上对话，还可以按网站授权让它搜索网页或使用浏览器。',
          },
        ],
        items: [
          '维护情况：Android 页面于 2026 年 12 月 16 日更新，0.3.0 桌面安装包日期为 2026 年 12 月 1 日，无需标注停更警告。',
          '许可：依开发商条款为专有软件，开源组件沿用各自许可；未提供源代码仓库链接。',
          '费用：免费套餐不限时长；Pro 每月 15 美元，另有更高档套餐。',
          '云端：托管模型和自备 API 密钥需付费套餐。',
          '依据：2026 年 12 月 21 日查阅的开发商网站和 Google Play 页面，未做实测。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、测试或评测 Zero1LLM。下文关于功能、隐私和价格的说法均来自开发方。',
          },
        ],
      },
      overview: {
        id: 'what-is-zero1llm',
        title: 'Zero1LLM 是什么？',
        content: [
          '**Zero1LLM 是一款在电脑或手机上运行开源模型的本地 AI 应用，付费套餐可选用云端模型。** [官网](https://www.zero1llm.ai/)写明背后公司为位于印度班加罗尔的 Zeronex Systems Private Limited。',
          '开源模型来自 Hugging Face。桌面版支持 Windows、macOS 和 Linux；Android 版可在手机上运行模型，或连接到您的电脑。命令行工具 z1llm 通过 npm 安装，需要桌面应用处于打开状态。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**桌面版安装包来自 Zero1LLM 官网，Android 版来自 Google Play。**',
        ],
        columns: [
          '系统',
          '下载',
        ],
        rows: [
          {
            '系统': 'Windows 10 或 11（64 位）',
            '下载': '[Zero1LLM_0.3.0_x64-setup.exe](https://www.zero1llm.ai/download)（73 MB）',
          },
          {
            '系统': 'Apple Silicon Mac（M1 或更新）',
            '下载': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download)（79 MB）',
          },
          {
            '系统': 'Linux（x64）',
            '下载': '[Zero1LLM_0.3.0_amd64.deb](https://www.zero1llm.ai/download)（81 MB）；Fedora 用一行命令安装',
          },
          {
            '系统': 'Android',
            '下载': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)；iPhone 版标注为即将推出',
          },
          {
            '系统': '官方网站',
            '下载': '[zero1llm.ai](https://www.zero1llm.ai/)',
          },
          {
            '系统': '隐私政策',
            '下载': '[zero1llm.ai/privacy](https://www.zero1llm.ai/privacy)',
          },
        ],
        note: '评测的桌面版本为 0.3.0，下载服务器上的安装包日期为 2026 年 12 月 1 日。Android 页面显示 2026 年 12 月 16 日更新，是目前查到的最新更新。[安装指南](https://www.zero1llm.ai/docs/install)称 Windows 安装程序带代码签名，Mac 应用已由 Apple 签名并公证；PromptQuorum 未核实。不支持 Intel Mac。未找到公开的版本说明。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Zero1LLM 要求至少 8 GB 内存，建议 16 GB；显卡可加快回答速度，但并非必需。** 内存大小决定了哪些模型实际可用。',
        ],
        columns: [
          '内存',
          '官网建议的模型',
        ],
        rows: [
          {
            '内存': '8 GB',
            '官网建议的模型': '小型模型，10 亿至 40 亿参数',
          },
          {
            '内存': '16 GB',
            '官网建议的模型': '70 亿至 120 亿参数',
          },
          {
            '内存': '32 GB 或以上',
            '官网建议的模型': '更大的模型和混合专家模型，以及图片读取',
          },
        ],
        note: 'Windows 和 Linux 上显卡为可选项。需要免费账户；登录一次后，应用和本地模型可离线使用，网页搜索、浏览器和托管模型需要联网。服务条款规定用户须年满 18 岁。',
      },
      pricing: {
        id: 'pricing',
        title: '定价',
        content: [
          '**Zero1LLM 提供不限时长的免费套餐；付费套餐增加托管模型、自备云端密钥和更多设备。**',
        ],
        columns: [
          '方案',
          '价格（USD）',
          '页面列出的内容',
        ],
        rows: [
          {
            '方案': 'Free',
            '价格（USD）': '0 美元',
            '页面列出的内容': '1 台设备、本地模型、网页搜索、聊天旁的浏览器、移动应用',
          },
          {
            '方案': 'Pro',
            '价格（USD）': '每月 15 美元',
            '页面列出的内容': '2 台设备、带用量限制的托管开源模型、自备密钥或云账户',
          },
          {
            '方案': 'Teams',
            '价格（USD）': '每人每月 20 美元，至少 3 人',
            '页面列出的内容': '每人 2 台设备，用量上限为 Pro 的 1.5 倍',
          },
          {
            '方案': 'Pro Max',
            '价格（USD）': '每月 65 美元',
            '页面列出的内容': '5 台设备，用量上限为 Pro 的 5 倍',
          },
          {
            '方案': 'Enterprise',
            '价格（USD）': '定制报价',
            '页面列出的内容': '定制设备与用量上限、专属支持',
          },
        ],
        note: '2026 年 12 月 21 日读取自 [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing)，价格以美元计。[退款政策](https://www.zero1llm.ai/refunds)称每次付款购买 30 天，不会自动续费。本机模型没有用量限制。使用自备密钥或云账户时，由相应提供商直接向您收费。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**以下步骤依照下载页面和功能列表；PromptQuorum 未实际执行。**',
        ],
        numberedItems: [
          {
            title: '检查你的电脑',
            whyItMatters: '对照上述要求检查内存和系统；不支持 Intel Mac。',
          },
          {
            title: '下载并打开安装程序',
            whyItMatters: '在下载页获取对应系统的文件，Android 用户从 Google Play 安装。',
          },
          {
            title: '使用免费账号登录',
            whyItMatters: '价格页说明需要免费账户；登录一次后本地模型可离线使用。',
          },
          {
            title: '选择与你的内存相匹配的模型',
            whyItMatters: '应用会检测您的电脑，显示预计能流畅运行的模型。',
          },
          {
            title: '开始聊天，再添加联网搜索或文件',
            whyItMatters: '让它联网查询并给出来源，附加文档或图片，并在提示时允许或拒绝浏览器操作。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '官网列出的功能',
        content: [
          '**以下每一项都来自官网或其更新日志。**',
        ],
        items: [
          '**网页搜索。** 通过 DuckDuckGo、Brave、Bing 或自建 SearXNG 服务器，回答附带来源。',
          '**浏览器控制。** AI 仅在您逐站允许的网站使用浏览器。目前支持 Windows 和 macOS，Linux 尚未支持。',
          '**文件、数据与图表。** 依据您的文档回答并标注页码，用图表分析电子表格，并生成 PDF、Word、Excel 和 PowerPoint 文件。',
          '**图片、视频与语音。** 列出的功能包括图片和短视频生成以及离线语音输入；Linux 上生成图片需 Ubuntu 24.04 或更新版本。',
          '**记忆、项目与连接器。** 可查看和编辑已保存的记忆，在项目文件夹中审阅改动，并通过 MCP 连接 GitHub 等服务。',
          '**云端模型（付费套餐）。** 托管开源模型，或用自备密钥、云账户调用 OpenAI、Anthropic、Gemini、OpenRouter 及其他服务器。',
          '**Android 应用。** 据 Play 页面介绍，可在手机上运行模型、连接 Mac 或 PC 并同步对话。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**开发商称本地模型、聊天记录、记忆和文件都保留在您的设备上。** 网页搜索和获准访问的页面由电脑直接发往搜索引擎和相应网站，API 密钥存放在系统钥匙串中。',
          '据[隐私政策](https://www.zero1llm.ai/privacy)（2026 年 11 月 13 日版），发给托管模型的消息经开发商服务器转给位于美国的 DeepInfra、Fireworks AI 或 OpenRouter，内容不予存储。手机与电脑之间的消息也经其服务器中转，送达后删除，最迟三小时。政策声明不使用第三方分析或崩溃上报。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些都是开发方的说法。PromptQuorum 未审计该应用或其网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**内存 16 GB 及以上的 Windows、Apple Silicon 和 Linux 用户**，希望用一个应用完成本地聊天、网页搜索和文件读取。',
          '**希望逐个网站批准浏览器操作的人**，而不是给予智能体不受限制的访问权限。',
          '**想用手机访问自己电脑上模型的用户**，且能接受注册免费账户。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**实际质量与速度。** PromptQuorum 未运行 Zero1LLM，模型性能和浏览器控制均为开发商说法。',
          '**源代码。** 未提供仓库链接，隐私声明无法对照代码核实。',
          '**使用积累。** 产品较新：开发商的发布介绍文章日期为 2026 年 10 月 7 日。',
          '**版本说明。** 未找到公开更新日志，截至 0.3.0 的改动没有记录。',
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
            '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / 专有',
            '主要区别': '成熟的模型浏览器和本地服务器；没有内置浏览器控制',
          },
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / Apache 2.0 变体',
            '主要区别': '开源的离线聊天客户端，有公开代码仓库',
          },
          {
            '应用': '[GPT4All](/zh/power-local-llm/gpt4all-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '简单的开源桌面聊天应用，支持本地文档聊天',
          },
          {
            '应用': '[Msty](/zh/power-local-llm/msty-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费增值 / 闭源',
            '主要区别': '多提供商聊天客户端，有免费版和付费升级',
          },
        ],
        note: '竞品信息变化较快；请在各应用自己的页面上确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Zero1LLM 能离线使用吗？',
            a: '价格页称可以：登录一次并下载模型之后即可。网页搜索、浏览器和托管模型需要联网。',
          },
          {
            q: '能在里面使用 ChatGPT 或 Claude 模型吗？',
            a: '可以，Pro 及以上套餐支持自备 OpenAI 或 Anthropic 密钥；消息直接发给该提供商，由其收费。',
          },
          {
            q: '有 iPhone 应用吗？',
            a: '暂时没有：官网将 App Store 版本标为即将推出。',
          },
          {
            q: '安装时 Windows 还会弹出警告吗？',
            a: '安装指南称，即使安装程序已签名，新版本仍可能触发 SmartScreen；请确认发布者为 Zeronex。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Zero1LLM 可免费起步。据官网介绍，它在 Windows、Mac 和 Linux 上把本地开源模型与带来源的网页搜索、文件和图表处理、逐站浏览器授权结合在一起，并配有 Android 应用。不足之处是产品较新、必须注册账户、专有许可、没有版本说明，且 PromptQuorum 未做测试。适合想在一个应用里获得这些功能的读者；看重公开仓库的可比较 [Jan](/zh/power-local-llm/jan-review) 或 [GPT4All](/zh/power-local-llm/gpt4all-review)，[LM Studio](/zh/power-local-llm/lm-studio-review) 也是一个桌面端选择。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Zero1LLM 官网](https://www.zero1llm.ai/)和[下载页](https://www.zero1llm.ai/download)：版本、安装包和要求，2026 年 12 月 21 日查阅。',
          '[安装指南](https://www.zero1llm.ai/docs/install)：支持系统、签名和更新。',
          '[价格](https://www.zero1llm.ai/pricing)与[退款政策](https://www.zero1llm.ai/refunds)：套餐和付款条款。',
          '[隐私政策](https://www.zero1llm.ai/privacy)与[服务条款](https://www.zero1llm.ai/terms)：数据流向、许可和公司信息。',
          '[Google Play 页面](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)：Android 功能和更新日期。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LM Studio 评测](/zh/power-local-llm/lm-studio-review)：用于下载和运行本地模型的桌面应用。',
          '[Jan 评测](/zh/power-local-llm/jan-review)：开源的离线聊天客户端。',
          '[GPT4All 评测](/zh/power-local-llm/gpt4all-review)：支持本地文档聊天的简单桌面聊天应用。',
          '[Msty 评测](/zh/power-local-llm/msty-review)：有免费版的多提供商聊天客户端。',
          '[本地 LLM 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared)：聊天应用的分类对比。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-21',
    next_refresh_due: '2027-04-24',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-ko.webp',
    title: 'Zero1LLM 리뷰: 웹 검색과 브라우저 제어를 갖춘 로컬 채팅 앱',
    seoTitle: 'Zero1LLM 리뷰: 웹 검색 지원 로컬 채팅 앱',
    intro: 'Zero1LLM은 Windows, Apple Silicon Mac, Linux, Android용 앱입니다. 웹사이트에 따르면 오픈 모델을 사용자의 기기에서 실행하고, 출처가 표시되는 웹 검색, 파일·차트 작업, 권한 기반 AI 브라우저를 더합니다. 이 리뷰는 2026년 12월 21일에 확인한 [zero1llm.ai](https://www.zero1llm.ai/) 내용을 반영하며, 당시 데스크톱 다운로드는 0.3.0 버전이었습니다.',
    metaDescription: 'Zero1LLM 리뷰: Windows, Mac, Linux, Android용 로컬 AI. 웹 검색, 파일 대화, 브라우저 제어, 요금과 개인정보 확인.',
    twitterDescription: 'Zero1LLM 리뷰: 내 기기에서 오픈 모델을 실행하고 웹 검색과 파일 읽기까지. 플랫폼, 설치 파일, 요금제, 데이터 처리.',
    audience: '로컬 AI 채팅 앱을 비교하며 Zero1LLM의 필요 사양, 비용, 설치 방법, 기기 밖으로 나가는 데이터를 알고 싶은 사람.',
    readTime: '8분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Zero1LLM 리뷰',
    targetKeywords: [
      'zero1llm 리뷰',
      'zero1llm',
      '웹 검색 로컬 ai 채팅 앱',
      'windows mac linux android에서 오픈 모델 실행',
      '로컬 llm 브라우저 제어',
      'zero1llm lm studio 비교',
    ],
    current_hardware_mentioned: [
      'Apple Silicon Mac',
      'NVIDIA GPU',
      'AMD GPU',
    ],
    leadAnswerBlock: '**Zero1LLM(데스크톱 0.3.0)은 Windows, Apple Silicon Mac, Linux, Android용 로컬 AI 앱입니다. 웹사이트에 따르면 채팅과 로컬 모델은 기기에 보관되며, 허용하면 웹 검색이나 브라우저 조작도 할 수 있습니다.** 무료 플랜은 기간 제한이 없습니다. PromptQuorum은 앱을 설치하거나 시험하지 않았으므로 모든 내용은 제작사와 스토어 정보에 근거합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Zero1LLM을 실행하려면 무엇이 필요한가요?',
        answer: 'Windows 10 또는 11(64비트) PC, M1 이상 Mac, 또는 64비트 Linux PC(Ubuntu 22.04, Debian 12, Fedora 39 이상)와 8GB 이상 메모리(권장 16GB), 무료 계정이 필요합니다. 그래픽 카드는 선택 사항이며 Android 앱도 있습니다.',
        bullets: [
          'Hugging Face의 오픈 모델을 내 컴퓨터에서 실행합니다.',
          '문서와 대화하고 스프레드시트를 차트로 분석합니다.',
          '브라우저 제어는 사이트마다 권한을 요청합니다(Windows와 macOS).',
          '설치 안내에 따르면 데스크톱 설치 파일은 서명되어 있습니다.',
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
        label: 'Zero1LLM이란?',
        anchor: 'what-is-zero1llm',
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
        label: '요금',
        anchor: 'pricing',
      },
      {
        label: '시작하는 방법',
        anchor: 'getting-started',
      },
      {
        label: '웹사이트에 표시된 기능',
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
            text: 'Zero1LLM은 웹 검색, 브라우저 제어, 파일 읽기를 갖춘 데스크톱·Android용 로컬 AI 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델을 내려받아 기기에서 대화하고, 사이트별로 허용해 웹 검색이나 브라우저 조작을 맡길 수 있습니다.',
          },
        ],
        items: [
          '유지 관리: Android 등록 정보는 2026년 12월 16일에 업데이트되었고 0.3.0 설치 파일 날짜는 2026년 12월 1일이어서 방치 경고 대상이 아닙니다.',
          '라이선스: 제작사 약관에 따른 독점 소프트웨어이며 오픈 소스 구성 요소는 각 라이선스를 따릅니다. 소스 저장소 링크는 없습니다.',
          '비용: 무료 플랜은 기간 제한이 없고, Pro는 월 15달러이며 상위 플랜도 있습니다.',
          '클라우드: 호스팅 모델과 개인 API 키는 유료 플랜이 필요합니다.',
          '근거: 2026년 12월 21일에 확인한 제작사 웹사이트와 Google Play 등록 정보. 직접 시험하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Zero1LLM을 설치, 테스트, 벤치마크하지 않았습니다. 아래의 기능, 개인정보 보호, 가격에 관한 설명은 제작사 측의 설명입니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-zero1llm',
        title: 'Zero1LLM이란?',
        content: [
          '**Zero1LLM은 컴퓨터나 휴대폰에서 오픈 모델을 실행하는 로컬 AI 앱이며, 유료 플랜에서는 클라우드 모델을 선택할 수 있습니다.** [웹사이트](https://www.zero1llm.ai/)는 인도 벵갈루루의 Zeronex Systems Private Limited를 운영 회사로 밝힙니다.',
          '오픈 모델은 Hugging Face에서 받습니다. 데스크톱 앱은 Windows, macOS, Linux를 지원하고, Android 앱은 휴대폰에서 모델을 실행하거나 내 컴퓨터에 연결합니다. 명령줄 도구 z1llm은 npm으로 설치하며 데스크톱 앱이 열려 있어야 합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**데스크톱 설치 파일은 Zero1LLM 웹사이트에서, Android 앱은 Google Play에서 받습니다.**',
        ],
        columns: [
          '시스템',
          '다운로드',
        ],
        rows: [
          {
            '시스템': 'Windows 10 또는 11(64비트)',
            '다운로드': '[Zero1LLM_0.3.0_x64-setup.exe](https://www.zero1llm.ai/download) (73MB)',
          },
          {
            '시스템': 'Apple Silicon Mac(M1 이상)',
            '다운로드': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79MB)',
          },
          {
            '시스템': 'Linux(x64)',
            '다운로드': '[Zero1LLM_0.3.0_amd64.deb](https://www.zero1llm.ai/download) (81MB). Fedora는 한 줄 명령으로 설치',
          },
          {
            '시스템': 'Android',
            '다운로드': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm). iPhone 앱은 출시 예정으로 표기',
          },
          {
            '시스템': '웹사이트',
            '다운로드': '[zero1llm.ai](https://www.zero1llm.ai/)',
          },
          {
            '시스템': '개인정보 처리방침',
            '다운로드': '[zero1llm.ai/privacy](https://www.zero1llm.ai/privacy)',
          },
        ],
        note: '확인한 데스크톱 버전은 0.3.0이며 다운로드 서버의 설치 파일 날짜는 2026년 12월 1일입니다. Android 등록 정보에는 2026년 12월 16일 업데이트가 표시되며, 확인된 가장 최근 업데이트입니다. [설치 안내](https://www.zero1llm.ai/docs/install)에 따르면 Windows 설치 파일은 코드 서명되었고 Mac 앱은 Apple의 서명과 공증을 받았습니다. PromptQuorum은 이를 확인하지 않았습니다. Intel Mac은 지원하지 않습니다. 공개된 릴리스 노트는 찾지 못했습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Zero1LLM에는 최소 8 GB 메모리가 필요하고 16 GB를 권장하며, 그래픽카드는 답변 속도를 높여 주지만 선택 사항입니다.** 어떤 모델이 현실적인지는 메모리가 좌우합니다.',
        ],
        columns: [
          '메모리',
          '웹사이트가 제안하는 모델',
        ],
        rows: [
          {
            '메모리': '8 GB',
            '웹사이트가 제안하는 모델': '소형 모델, 파라미터 1B~4B',
          },
          {
            '메모리': '16 GB',
            '웹사이트가 제안하는 모델': '파라미터 7B~12B',
          },
          {
            '메모리': '32 GB 이상',
            '웹사이트가 제안하는 모델': '더 큰 모델과 mixture-of-experts 모델, 이미지 읽기',
          },
        ],
        note: 'Windows와 Linux에서 그래픽 카드는 선택 사항입니다. 무료 계정이 필요하며, 한 번 로그인하면 앱과 로컬 모델은 오프라인에서 작동합니다. 웹 검색, 브라우저, 호스팅 모델은 연결이 필요합니다. 약관상 최소 연령은 18세입니다.',
      },
      pricing: {
        id: 'pricing',
        title: '요금',
        content: [
          '**Zero1LLM에는 기간 제한 없는 무료 플랜이 있으며, 유료 플랜은 호스팅 모델, 개인 클라우드 키, 더 많은 기기를 추가합니다.**',
        ],
        columns: [
          '요금제',
          '가격(USD)',
          '페이지에 표시된 내용',
        ],
        rows: [
          {
            '요금제': 'Free',
            '가격(USD)': '0달러',
            '페이지에 표시된 내용': '기기 1대, 로컬 모델, 웹 검색, 채팅 옆 브라우저, 모바일 앱',
          },
          {
            '요금제': 'Pro',
            '가격(USD)': '월 15달러',
            '페이지에 표시된 내용': '기기 2대, 사용 한도가 있는 호스팅 오픈 모델, 개인 키 또는 클라우드',
          },
          {
            '요금제': 'Teams',
            '가격(USD)': '1인당 월 20달러, 최소 3명',
            '페이지에 표시된 내용': '1인당 기기 2대, Pro의 1.5배 사용 한도',
          },
          {
            '요금제': 'Pro Max',
            '가격(USD)': '월 65달러',
            '페이지에 표시된 내용': '기기 5대, Pro의 5배 사용 한도',
          },
          {
            '요금제': 'Enterprise',
            '가격(USD)': '맞춤 견적',
            '페이지에 표시된 내용': '맞춤 기기·사용 한도, 전담 지원',
          },
        ],
        note: '2026년 12월 21일에 [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing)에서 확인했으며 가격은 미국 달러입니다. [환불 정책](https://www.zero1llm.ai/refunds)에 따르면 결제 한 번으로 30일을 이용하며 자동 갱신은 없습니다. 내 컴퓨터의 모델은 사용 한도가 없습니다. 개인 키나 클라우드 계정을 쓰면 해당 제공업체가 직접 청구합니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**아래 단계는 다운로드 페이지와 기능 목록을 따른 것이며 PromptQuorum이 직접 실행하지는 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '내 컴퓨터 확인',
            whyItMatters: '위 요구 사항과 메모리·운영체제를 비교하세요. Intel Mac은 지원하지 않습니다.',
          },
          {
            title: '설치 파일을 내려받아 열기',
            whyItMatters: '다운로드 페이지에서 운영체제에 맞는 파일을, Android는 Google Play에서 받으세요.',
          },
          {
            title: '무료 계정으로 로그인',
            whyItMatters: '요금 페이지에 따르면 무료 계정이 필요하며, 한 번 로그인하면 로컬 모델은 오프라인에서 작동합니다.',
          },
          {
            title: '메모리에 맞는 모델 고르기',
            whyItMatters: '앱이 컴퓨터를 검사해 잘 실행될 것으로 보이는 모델을 보여 줍니다.',
          },
          {
            title: '채팅한 뒤 웹 검색이나 파일 추가',
            whyItMatters: '출처가 있는 웹 답변을 요청하고 문서나 이미지를 첨부하며, 브라우저 동작은 요청 시 허용하거나 거부하세요.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '웹사이트에 표시된 기능',
        content: [
          '**아래 항목은 모두 웹사이트나 변경 이력에서 확인한 내용입니다.**',
        ],
        items: [
          '**웹 검색.** DuckDuckGo, Brave, Bing 또는 자체 SearXNG 서버로 출처와 함께 답합니다.',
          '**브라우저 제어.** AI는 사이트별로 허용한 곳에서만 브라우저를 씁니다. Windows와 macOS에서 지원하며 Linux는 아직 지원하지 않습니다.',
          '**파일·데이터·차트.** 문서를 근거로 페이지를 표시해 답하고, 스프레드시트를 차트로 분석하며 PDF, Word, Excel, PowerPoint 파일을 만듭니다.',
          '**이미지·영상·음성.** 이미지와 짧은 영상 생성, 오프라인 음성 입력이 안내되어 있으며 Linux 이미지 생성은 Ubuntu 24.04 이상이 필요합니다.',
          '**메모리·프로젝트·커넥터.** 저장된 기억을 보고 편집하며, 프로젝트 폴더에서 변경 사항을 검토하고, MCP로 GitHub 같은 서비스를 연결합니다.',
          '**클라우드 모델(유료 플랜).** 호스팅 오픈 모델 또는 개인 키·클라우드를 통한 OpenAI, Anthropic, Gemini, OpenRouter 등.',
          '**Android 앱.** Play 등록 정보에 따르면 휴대폰에서 모델을 실행하고 Mac이나 PC에 연결하며 대화를 동기화합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 네트워크 사용',
        content: [
          '**제작사는 로컬 모델, 채팅, 기억, 파일이 기기에 남는다고 밝힙니다.** 웹 검색과 허용한 페이지는 컴퓨터에서 검색 엔진과 해당 사이트로 직접 전송되며 API 키는 운영체제 키체인에 저장됩니다.',
          '[개인정보 처리방침](https://www.zero1llm.ai/privacy)(2026년 11월 13일자)에 따르면 호스팅 모델에 보내는 메시지는 제작사 서버를 거쳐 미국의 DeepInfra, Fireworks AI, OpenRouter로 전달되며 내용은 저장되지 않습니다. 휴대폰과 컴퓨터 간 메시지도 제작사 서버가 중계하며 전달 후, 늦어도 3시간 안에 삭제됩니다. 제3자 분석 도구나 충돌 보고는 사용하지 않는다고 명시합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 설명입니다. PromptQuorum은 앱이나 네트워크 트래픽을 감사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**16GB 이상의 Windows, Apple Silicon, Linux 사용자** 중 로컬 채팅, 웹 검색, 파일 읽기를 한 앱에서 쓰려는 사람.',
          '**브라우저 동작을 사이트별로 승인하고 싶은 분.** 접근 범위에 제한이 없는 에이전트를 원하지 않는 경우입니다.',
          '**휴대폰으로 자기 컴퓨터의 모델에 접속하려는 사람** 중 무료 계정 생성에 거부감이 없는 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**실제 품질과 속도.** PromptQuorum은 Zero1LLM을 실행하지 않았으므로 성능과 브라우저 제어는 제작사의 설명입니다.',
          '**소스 코드.** 저장소 링크가 없어 개인정보 관련 설명을 코드로 확인할 수 없습니다.',
          '**운영 이력.** 새 제품입니다. 제작사의 소개 글 날짜는 2026년 10월 7일입니다.',
          '**릴리스 노트.** 공개된 변경 기록을 찾지 못해 0.3.0까지의 변경 내용은 문서화되어 있지 않습니다.',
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
            '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / 독점',
            '핵심 차이': '성숙한 모델 브라우저와 로컬 서버, 내장 브라우저 제어는 없음',
          },
          {
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0 변형',
            '핵심 차이': '공개 저장소가 있는 오픈 소스 오프라인 채팅 클라이언트',
          },
          {
            '앱': '[GPT4All](/ko/power-local-llm/gpt4all-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '로컬 문서 채팅을 갖춘 간단한 오픈 소스 데스크톱 채팅',
          },
          {
            '앱': '[Msty](/ko/power-local-llm/msty-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': 'Freemium / 비공개 소스',
            '핵심 차이': '무료 티어와 유료 업그레이드가 있는 다중 제공업체 채팅 클라이언트',
          },
        ],
        note: '경쟁 제품의 세부 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Zero1LLM은 오프라인에서 작동하나요?',
            a: '요금 페이지에 따르면 한 번 로그인하고 모델을 내려받으면 가능합니다. 웹 검색, 브라우저, 호스팅 모델은 연결이 필요합니다.',
          },
          {
            q: 'ChatGPT나 Claude 모델을 쓸 수 있나요?',
            a: '네, Pro 이상에서 본인의 OpenAI 또는 Anthropic 키로 가능합니다. 메시지는 해당 업체로 직접 전송되며 그 업체가 청구합니다.',
          },
          {
            q: 'iPhone 앱이 있나요?',
            a: '아직 없습니다. 웹사이트는 App Store 버전을 출시 예정으로 표시합니다.',
          },
          {
            q: '설치할 때 Windows 경고가 뜰 수 있나요?',
            a: '설치 안내에 따르면 서명된 설치 파일이라도 새 버전에서는 SmartScreen이 나타날 수 있습니다. 게시자가 Zeronex인지 확인하세요.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Zero1LLM은 무료로 시작할 수 있는 앱으로, 웹사이트에 따르면 Windows, Mac, Linux에서 로컬 오픈 모델에 출처 있는 웹 검색, 파일·차트 작업, 사이트별 브라우저 권한을 결합하며 Android 앱도 제공합니다. 반면 새 제품이고 계정이 필수이며 독점 라이선스에 릴리스 노트가 없고, PromptQuorum은 시험하지 않았습니다. 이 조합을 한 앱에서 원하는 사람에게 맞습니다. 공개 저장소를 원한다면 [Jan](/ko/power-local-llm/jan-review)이나 [GPT4All](/ko/power-local-llm/gpt4all-review)을 비교하고, [LM Studio](/ko/power-local-llm/lm-studio-review)도 데스크톱 대안입니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Zero1LLM 웹사이트](https://www.zero1llm.ai/)와 [다운로드 페이지](https://www.zero1llm.ai/download): 버전, 설치 파일, 요구 사항(2026년 12월 21일 확인).',
          '[설치 안내](https://www.zero1llm.ai/docs/install): 지원 시스템, 서명, 업데이트.',
          '[요금](https://www.zero1llm.ai/pricing)과 [환불 정책](https://www.zero1llm.ai/refunds): 플랜과 결제 조건.',
          '[개인정보 처리방침](https://www.zero1llm.ai/privacy)과 [약관](https://www.zero1llm.ai/terms): 데이터 흐름, 라이선스, 회사 정보.',
          '[Google Play 등록 정보](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): Android 기능과 업데이트 날짜.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 로컬 모델을 내려받아 실행하는 데스크톱 앱.',
          '[Jan 리뷰](/ko/power-local-llm/jan-review) — 오픈 소스 오프라인 채팅 클라이언트.',
          '[GPT4All 리뷰](/ko/power-local-llm/gpt4all-review) — 로컬 문서 채팅을 갖춘 간단한 데스크톱 채팅 앱.',
          '[Msty 리뷰](/ko/power-local-llm/msty-review) — 무료 티어가 있는 다중 제공업체 채팅 클라이언트.',
          '[로컬 LLM 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅 앱 카테고리 비교.',
        ],
      },
    },
  },
}
