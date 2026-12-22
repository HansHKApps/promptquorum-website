// Zero1LLM Review: A Desktop Chat App for Open Models with Web Search and Browser Control
// Slug: zero1llm-review
// Companion to: jan-review, gpt4all-review, lm-studio-review, msty-review
// Sources: zero1llm.ai (home, /download, /docs/install, /pricing, /refunds, /privacy, /terms, /about, help pages on local API, command line, meetings and privacy), registry.npmjs.org/z1llm and Google Play, read 2026-12-22 — no hands-on testing.
// Prices: the site lists USD, so non-EN blocks keep the USD figures — no conversion.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-en.webp',
    title: 'Zero1LLM Review: Local Chat App with Web Search and Browser Control',
    seoTitle: 'Zero1LLM Review: Local AI Chat App with Web Search',
    intro: 'Zero1LLM is an app for Windows, Apple Silicon Macs, Linux and Android that, per its website, runs open models on your own device and adds web search with sources, file and chart work and a permissioned AI browser. This review reflects [zero1llm.ai](https://www.zero1llm.ai/) as it stood on 22 December 2026, when the Windows and Linux downloads were version 0.4.0 and the Mac download was 0.3.0.',
    metaDescription: 'Zero1LLM review: local AI chat for Windows, Mac, Linux and Android, with web search, file chat, browser control, prices and privacy per the maker.',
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
    leadAnswerBlock: '**Zero1LLM is a local AI app for desktop and Android that, per its website, keeps chats and local models on your device and can search the web or use a browser with your permission.** The Free plan has no time limit; PromptQuorum has not tested it.',
    quickAnswerTop: {
      en: {
        question: 'What do I need to run Zero1LLM?',
        answer: 'A Windows 10 or 11 PC (64-bit), a Mac with an M1 chip or newer, or a 64-bit Linux PC (Ubuntu 22.04, Debian 12, Fedora 39 or newer), with at least 8 GB of memory (16 GB recommended) and a free account. A graphics card is optional, and there is an Android app.',
        bullets: [
          'Runs open models from Hugging Face on your own computer.',
          'Chats with your documents and analyses spreadsheets with charts.',
          'Browser control asks permission for each site (Windows and macOS).',
          'According to the installation guide, the Windows installer is code-signed and the Mac app is signed and notarised; it does not say whether the Linux packages are signed.',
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
          'Maintenance: the Windows and Linux 0.4.0 installers are dated 22 December 2026, the Mac installer 1 December 2026 and the Android listing 16 December 2026, so no stale-project warning applies.',
          'License: proprietary under the maker\'s terms, with open-source components under their own licences; no source repository is linked.',
          'Cost: Free tier with no time limit; Pro is $15 a month, with higher plans above it.',
          'Cloud use: hosted models and your own API keys need a paid plan.',
          'Basis: the maker\'s website and the Google Play listing, read on 22 December 2026, with no hands-on testing.',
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
          'Open models come from Hugging Face. The desktop app covers Windows, macOS and Linux, and the Android app can run a model on the phone or connect to your computer. A command line tool, z1llm, installs through npm and uses the desktop app; on macOS and Linux it can also serve models without the app.',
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
            Download: '[Zero1LLM_0.4.0_x64-setup.exe](https://www.zero1llm.ai/download) (81 MB)',
          },
          {
            System: 'Mac with Apple Silicon (M1 or newer)',
            Download: '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            System: 'Linux (x64)',
            Download: '[Zero1LLM_0.4.0_amd64.deb](https://www.zero1llm.ai/download) (99 MB)',
          },
          {
            System: 'Android',
            Download: '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)',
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
        note: 'Desktop versions listed by the website: 0.4.0 for Windows and Linux, with installer files dated 22 December 2026 on the download server, and 0.3.0 for Mac, dated 1 December 2026; the download page labels the app 0.4.0 but still offers the 0.3.0 Mac file. The Android listing shows an update on 16 December 2026, so the latest upstream update found is 22 December 2026. The [installation guide](https://www.zero1llm.ai/docs/install) says the Windows installer is code-signed and the Mac app is signed and notarised by Apple; PromptQuorum has not checked this. The download page says Intel Macs are not supported yet, and the guide lists only Apple Silicon. On Fedora, the download page offers a one-line install; the website home page marks an App Store version as coming soon. No public release notes were found.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Zero1LLM needs 8 GB of memory at minimum and recommends 16 GB; a graphics card speeds up answers but is optional.** Memory decides which models are practical.',
        ],
        columns: [
          'Memory',
          'Suggested models',
        ],
        rows: [
          {
            Memory: '8 GB',
            'Suggested models': 'Small models, 1B to 4B parameters',
          },
          {
            Memory: '16 GB',
            'Suggested models': '7B to 12B parameters',
          },
          {
            Memory: '32 GB or more',
            'Suggested models': 'Larger and mixture-of-experts models, plus image reading',
          },
        ],
        note: 'A graphics card is optional on Windows and Linux. A free account is required, and after one sign-in the app and local models work offline; web search, the browser and hosted models need a connection. The terms set a minimum age of 18. The installation guide asks for macOS 11 or newer on Apple Silicon and a few GB of disk space per model.',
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
            'What the page lists': '1 device, local models, web search, browser, mobile app',
          },
          {
            Plan: 'Pro',
            'Price (USD)': '$15 per month',
            'What the page lists': '2 devices, hosted models with limits, own keys or cloud',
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
        note: 'Read from [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) on 22 December 2026; prices can change. According to the [refund policy](https://www.zero1llm.ai/refunds), each payment buys 30 days, nothing renews by itself, and a started plan is not refunded except for duplicate or wrongly charged amounts. Pro lists hosted open-source models including DeepSeek V4 Flash, GLM 5.3 and Kimi K3, and the list grows. Models on your own computer have no usage limits. With your own key or cloud account, the provider bills you directly.',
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
            whyItMatters: 'Compare memory and system with the requirements above; the download page says Intel Macs are not supported yet.',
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
          '**Every item below comes from the website and its help pages.**',
        ],
        items: [
          '**Web search.** Answers come with sources, using DuckDuckGo, Brave, Bing or your own SearXNG server.',
          '**Browser control.** The AI uses a browser only where you allow it, site by site. This is available on Windows and macOS, not yet on Linux.',
          '**Files, data and charts.** The app answers from your documents with page sources, analyses spreadsheets with charts and creates PDF, Word, Excel and PowerPoint files.',
          '**Pictures, video and voice.** Image and short video generation and offline voice typing are listed; image generation on Linux needs Ubuntu 24.04 or newer.',
          '**Memory, projects and connectors.** You can view and edit saved memory, work in project folders with reviewed changes, and connect services such as GitHub through MCP.',
          '**Cloud models (paid plans).** Hosted open-source models, or OpenAI, Anthropic, Gemini, OpenRouter and other servers with your own key or cloud account.',
          '**Android app.** Runs models on the phone, connects to your Mac or PC, and syncs conversations, according to the Play listing.',
          '**Local API and command line.** Programs on your computer can use your models through an OpenAI-style or Anthropic-style local address on port 47820; according to the setup steps, you start it in Settings, and every request needs a key. The z1llm tool needs Node.js 20 or later, and on macOS and Linux z1llm serve can run models without the app on a plan that includes the local API, per the [help pages](https://www.zero1llm.ai/docs/local-api); the page does not say which plan includes it.',
          '**Meeting notes.** The app records a call on your computer with no bot joining, then writes a transcript, summary and tasks. The [meetings page](https://www.zero1llm.ai/docs/meetings) lists English, Spanish, French, German, Portuguese, Italian, Hindi, Chinese, Japanese, Korean and Arabic, with every language except English in beta.',
          '**Knowledge base.** Datasets marked "Local models only" are never sent to cloud models, according to the [privacy and security help page](https://www.zero1llm.ai/docs/privacy); the page does not say what happens to datasets without that mark.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The maker says local models, chats, memory and files stay on your device.** Web searches and allowed pages go from your computer to the search engine and the sites concerned, and API keys sit in the operating system\'s keychain.',
          'According to the [privacy policy](https://www.zero1llm.ai/privacy) (in force from 13 November 2026, revised 21 December 2026), messages to hosted models pass through the maker\'s servers to DeepInfra, Fireworks AI or OpenRouter in the United States. The policy says the maker does not store or log the content of these messages and records only usage counts; what the three providers keep is not covered by that statement. Messages between phone and computer are relayed through the maker\'s servers and deleted 2 minutes after the reply ends, after 15 minutes if no computer picks them up, and after 3 hours at most. The policy states that it uses no advertising trackers, third-party analytics or crash reporting.',
          'The policy names the company as controller under the GDPR and as Data Fiduciary under India\'s Digital Personal Data Protection Act, puts its main servers in India (Google Cloud, Mumbai region) with some providers processing data in the United States, and relies on the European Commission\'s Standard Contractual Clauses for transfers from the EEA. It lists account data such as name and email address, while the developer\'s Data safety declaration on Google Play says no data collected and no data shared with third parties; read both before deciding. For meetings, the help pages say recordings and notes stay on your computer unless you turn on cloud transcription or use a cloud notes model, and the [terms](https://www.zero1llm.ai/terms) leave telling participants and any legal consent to you.',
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
          '**Source code.** No repository for the desktop app is linked. The npm package of the z1llm command line tool states an MIT licence, but the repository it lists returned "not found" on 22 December 2026, so the privacy statements cannot be checked against code.',
          '**Track record.** The product is young: the maker\'s introduction post is dated 7 October 2026, and the Google Play listing showed 10+ downloads on 22 December 2026.',
          '**Release notes.** No public changelog was found, so the changes up to desktop 0.4.0 are not documented; only the npm registry dates the command line tool\'s releases (0.2.7 on 15 December 2026).',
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
            'Key difference': 'Model browser and local server for downloaded models',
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
            'Key difference': 'Multi-provider chat client, free tier plus paid plans',
          },
        ],
        note: 'Competitor entries follow each app\'s listing in the PromptQuorum directory; the Jan licence is shown as a variant of Apache 2.0, and Msty is listed as closed source. Details change often; confirm each app\'s current price, license and platforms on its own listing.',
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
          {
            q: 'Can Zero1LLM run without the desktop app, for example on a server?',
            a: 'According to its help pages, z1llm serve runs models without the app on macOS and Linux, on a plan that includes the local API (the page does not say which); Windows is not supported yet. It needs Node.js 20 or later, and the page says this is new in version 0.2.0 of the command line tool and has been tried most on macOS.',
          },
          {
            q: 'Can Zero1LLM record and summarise meetings?',
            a: 'Yes, according to the help pages: it records on your computer without a bot, then writes a transcript, summary and tasks. Meeting languages are English, Spanish, French, German, Portuguese, Italian, Hindi, Chinese, Japanese, Korean and Arabic, with every language except English in beta. Telling participants and getting any legal consent is up to you under the terms.',
          },
          {
            q: 'Where does Zero1LLM keep account data?',
            a: 'The privacy policy says its main servers are in India (Google Cloud, Mumbai region), with some providers processing data in the United States, and that it relies on Standard Contractual Clauses for transfers from the EEA. Chats with local models stay on your device, according to the maker.',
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
          '[Zero1LLM website](https://www.zero1llm.ai/) and [download page](https://www.zero1llm.ai/download): version, installers and requirements, read 22 December 2026.',
          '[Installation guide](https://www.zero1llm.ai/docs/install): systems, signing and updates.',
          '[Pricing](https://www.zero1llm.ai/pricing) and [refund policy](https://www.zero1llm.ai/refunds): plans and payment terms.',
          '[Privacy policy](https://www.zero1llm.ai/privacy) and [terms](https://www.zero1llm.ai/terms): data flows, licence and company details.',
          '[Google Play listing](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): Android features and update date.',
          '[Local API](https://www.zero1llm.ai/docs/local-api), [command line](https://www.zero1llm.ai/docs/command-line), [without the app](https://www.zero1llm.ai/docs/without-the-app), [meetings](https://www.zero1llm.ai/docs/meetings), [meeting privacy](https://www.zero1llm.ai/docs/meeting-privacy) and [privacy and security](https://www.zero1llm.ai/docs/privacy) help pages: developer features, meetings and data flows, read 22 December 2026.',
          '[z1llm on the npm registry](https://registry.npmjs.org/z1llm): command line tool version, licence and release dates.',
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
      dateModified: '2026-12-22',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-de.webp',
    title: 'Zero1LLM-Rezension: Lokale Chat-App mit Websuche und Browsersteuerung',
    seoTitle: 'Zero1LLM-Rezension: Lokale Chat-App mit Websuche',
    intro: 'Zero1LLM ist eine App für Windows, Macs mit Apple Silicon, Linux und Android, die laut ihrer Website offene Modelle auf dem eigenen Gerät ausführt und Websuche mit Quellen, Arbeit mit Dateien und Diagrammen sowie einen KI-Browser mit Berechtigungen ergänzt. Diese Rezension gibt [zero1llm.ai](https://www.zero1llm.ai/) wieder, wie am 22. Dezember 2026 gelesen, als die Downloads für Windows und Linux die Version 0.4.0 hatten und der Mac-Download die Version 0.3.0.',
    metaDescription: 'Zero1LLM-Rezension: lokale KI für Windows, Mac, Linux und Android mit Websuche, Datei-Chat und Browsersteuerung. Preise und Datenschutz laut Anbieter.',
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
    leadAnswerBlock: '**Zero1LLM ist eine lokale KI-App für Desktop und Android, die laut Website Chats und lokale Modelle auf Ihrem Gerät behält und mit Ihrer Erlaubnis im Web suchen oder einen Browser bedienen kann.** Der Gratis-Tarif ist unbegrenzt; PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich, um Zero1LLM auszuführen?',
        answer: 'Einen Windows-10- oder -11-PC (64 Bit), einen Mac mit M1-Chip oder neuer oder einen 64-Bit-Linux-PC (Ubuntu 22.04, Debian 12, Fedora 39 oder neuer), mindestens 8 GB Arbeitsspeicher (empfohlen 16 GB) und ein kostenloses Konto. Eine Grafikkarte ist optional, und es gibt eine Android-App.',
        bullets: [
          'Führt offene Modelle von Hugging Face auf dem eigenen Computer aus.',
          'Chattet mit Ihren Dokumenten und wertet Tabellen mit Diagrammen aus.',
          'Die Browsersteuerung fragt für jede Website nach Erlaubnis (Windows und macOS).',
          'Laut Installationsanleitung ist der Windows-Installer codesigniert und die Mac-App signiert und notarisiert; zu den Linux-Paketen macht sie keine Angabe.',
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
          'Pflege: Die 0.4.0-Installer für Windows und Linux sind vom 22. Dezember 2026, der Mac-Installer vom 1. Dezember 2026 und der Android-Eintrag vom 16. Dezember 2026; eine Warnung wegen Inaktivität entfällt.',
          'Lizenz: proprietär nach den Bedingungen des Anbieters, Open-Source-Komponenten unter eigenen Lizenzen; ein Quellcode-Repository ist nicht verlinkt.',
          'Kosten: Gratis-Tarif ohne Zeitlimit; Pro kostet 15 $ im Monat, darüber liegen weitere Tarife.',
          'Cloud: Gehostete Modelle und eigene API-Schlüssel erfordern einen Bezahltarif.',
          'Grundlage: Website des Anbieters und Google-Play-Eintrag, gelesen am 22. Dezember 2026, ohne eigenen Test.',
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
          'Die offenen Modelle stammen von Hugging Face. Die Desktop-App läuft unter Windows, macOS und Linux; die Android-App führt ein Modell auf dem Smartphone aus oder verbindet sich mit Ihrem Computer. Das Kommandozeilenwerkzeug z1llm wird über npm installiert und nutzt die Desktop-App; unter macOS und Linux kann es Modelle auch ohne die App bereitstellen.',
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
            Download: '[Zero1LLM_0.4.0_x64-setup.exe](https://www.zero1llm.ai/download) (81 MB)',
          },
          {
            System: 'Mac mit Apple Silicon (M1 oder neuer)',
            Download: '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            System: 'Linux (x64)',
            Download: '[Zero1LLM_0.4.0_amd64.deb](https://www.zero1llm.ai/download) (99 MB)',
          },
          {
            System: 'Android',
            Download: '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)',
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
        note: 'Desktop-Versionen laut Website: 0.4.0 für Windows und Linux, mit Installerdateien vom 22. Dezember 2026 auf dem Download-Server, und 0.3.0 für den Mac, datiert auf den 1. Dezember 2026; die Download-Seite nennt die App 0.4.0, bietet aber weiterhin die Mac-Datei 0.3.0 an. Der Android-Eintrag zeigt eine Aktualisierung am 16. Dezember 2026; das jüngste gefundene Update des Anbieters ist damit der 22. Dezember 2026. Laut [Installationsanleitung](https://www.zero1llm.ai/docs/install) ist der Windows-Installer codesigniert und die Mac-App von Apple signiert und notarisiert; PromptQuorum hat das nicht geprüft. Laut Download-Seite werden Intel-Macs noch nicht unterstützt; die Anleitung nennt nur Apple Silicon. Unter Fedora bietet die Download-Seite eine Einzeiler-Installation; die Startseite der Website kündigt eine App-Store-Version als „bald verfügbar“ an. Öffentliche Versionshinweise wurden nicht gefunden.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Zero1LLM braucht mindestens 8 GB Arbeitsspeicher und empfiehlt 16 GB; eine Grafikkarte beschleunigt die Antworten, ist aber optional.** Der Arbeitsspeicher entscheidet, welche Modelle praktikabel sind.',
        ],
        columns: [
          'Arbeitsspeicher',
          'Empfohlene Modelle',
        ],
        rows: [
          {
            Arbeitsspeicher: '8 GB',
            'Empfohlene Modelle': 'Kleine Modelle mit 1B bis 4B Parametern',
          },
          {
            Arbeitsspeicher: '16 GB',
            'Empfohlene Modelle': '7B bis 12B Parameter',
          },
          {
            Arbeitsspeicher: '32 GB oder mehr',
            'Empfohlene Modelle': 'Größere und Mixture-of-Experts-Modelle, Bildlesen',
          },
        ],
        note: 'Unter Windows und Linux ist eine Grafikkarte optional. Ein kostenloses Konto ist erforderlich; nach einmaliger Anmeldung arbeiten App und lokale Modelle offline, Websuche, Browser und gehostete Modelle brauchen eine Verbindung. Die Bedingungen setzen ein Mindestalter von 18 Jahren. Laut Installationsanleitung braucht der Mac macOS 11 oder neuer auf Apple Silicon, und jedes Modell belegt einige GB Speicherplatz.',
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
            'Laut Seite enthalten': '1 Gerät, lokale Modelle, Websuche, Browser, mobile App',
          },
          {
            Tarif: 'Pro',
            'Preis (USD)': '15 $ pro Monat',
            'Laut Seite enthalten': '2 Geräte, gehostete Modelle, eigene Schlüssel oder Cloud',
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
        note: 'Gelesen auf [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) am 22. Dezember 2026; Preise in US-Dollar, Änderungen sind möglich. Laut [Erstattungsrichtlinie](https://www.zero1llm.ai/refunds) gilt jede Zahlung für 30 Tage, nichts verlängert sich automatisch, und ein begonnener Tarif wird nicht erstattet, außer bei doppelt oder falsch berechneten Beträgen. Pro nennt gehostete Open-Source-Modelle wie Kimi K3, GLM 5.3 und DeepSeek V4 Flash; die Liste wächst. Modelle auf dem eigenen Computer haben keine Nutzungslimits. Mit eigenem Schlüssel oder Cloud-Konto rechnet der Anbieter des Modells direkt ab.',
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
            whyItMatters: 'Vergleichen Sie Speicher und System mit den Anforderungen oben; laut Download-Seite werden Intel-Macs noch nicht unterstützt.',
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
          '**Jeder der folgenden Punkte stammt von der Website und ihren Hilfeseiten.**',
        ],
        items: [
          '**Websuche.** Antworten kommen mit Quellen, über DuckDuckGo, Brave, Bing oder den eigenen SearXNG-Server.',
          '**Browsersteuerung.** Die KI nutzt einen Browser nur dort, wo Sie es erlauben, Website für Website. Verfügbar unter Windows und macOS, noch nicht unter Linux.',
          '**Dateien, Daten und Diagramme.** Die App antwortet aus Ihren Dokumenten mit Seitenangaben, wertet Tabellen mit Diagrammen aus und erstellt PDF-, Word-, Excel- und PowerPoint-Dateien.',
          '**Bilder, Video und Sprache.** Genannt werden Bild- und Kurzvideoerzeugung sowie Offline-Spracheingabe; Bilderzeugung unter Linux braucht Ubuntu 24.04 oder neuer.',
          '**Gedächtnis, Projekte und Konnektoren.** Gespeicherte Erinnerungen lassen sich ansehen und bearbeiten, Projektordner mit geprüften Änderungen nutzen und Dienste wie GitHub über MCP verbinden.',
          '**Cloud-Modelle (Bezahltarife).** Gehostete Open-Source-Modelle oder OpenAI, Anthropic, Gemini, OpenRouter und weitere Server mit eigenem Schlüssel oder Cloud-Konto.',
          '**Android-App.** Führt laut Play-Eintrag Modelle auf dem Smartphone aus, verbindet sich mit Mac oder PC und synchronisiert Unterhaltungen.',
          '**Lokale API und Kommandozeile.** Programme auf Ihrem Computer können Ihre Modelle über eine lokale Adresse im OpenAI- oder Anthropic-Format auf Port 47820 nutzen; laut Einrichtungsschritten starten Sie sie in den Einstellungen, und jede Anfrage braucht einen Schlüssel. Das Werkzeug z1llm benötigt Node.js 20 oder neuer, und unter macOS und Linux kann z1llm serve Modelle ohne die App bereitstellen, in einem Tarif mit lokaler API, laut [Hilfeseiten](https://www.zero1llm.ai/docs/local-api); welcher Tarif sie enthält, nennt die Seite nicht.',
          '**Besprechungsnotizen.** Die App nimmt einen Anruf auf Ihrem Computer auf, ohne dass ein Bot beitritt, und erstellt Transkript, Zusammenfassung und Aufgaben. Die [Besprechungsseite](https://www.zero1llm.ai/docs/meetings) nennt Englisch, Spanisch, Französisch, Deutsch, Portugiesisch, Italienisch, Hindi, Chinesisch, Japanisch, Koreanisch und Arabisch; jede Sprache außer Englisch ist in der Beta-Phase.',
          '**Wissensdatenbank.** Datensätze mit der Markierung „Nur lokale Modelle“ werden laut [Hilfeseite zu Datenschutz und Sicherheit](https://www.zero1llm.ai/docs/privacy) nie an Cloud-Modelle gesendet; was mit Datensätzen ohne diese Markierung geschieht, sagt die Seite nicht.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Laut Anbieter bleiben lokale Modelle, Chats, Erinnerungen und Dateien auf Ihrem Gerät.** Websuchen und erlaubte Seiten gehen von Ihrem Computer direkt an Suchmaschine und Websites, API-Schlüssel liegen im Schlüsselbund des Betriebssystems.',
          'Laut [Datenschutzerklärung](https://www.zero1llm.ai/privacy) (gültig ab 13. November 2026, zuletzt geändert am 21. Dezember 2026) laufen Nachrichten an gehostete Modelle über die Server des Anbieters zu DeepInfra, Fireworks AI oder OpenRouter in den USA. Laut Erklärung speichert und protokolliert der Anbieter den Inhalt dieser Nachrichten nicht und erfasst nur Nutzungszahlen; was die drei Dienstleister speichern, deckt diese Aussage nicht ab. Nachrichten zwischen Smartphone und Computer werden über die Server des Anbieters weitergeleitet und 2 Minuten nach Ende der Antwort gelöscht, nach 15 Minuten, wenn kein Computer sie abholt, und spätestens nach 3 Stunden. Der Erklärung zufolge gibt es keine Werbe-Tracker, keine Drittanbieter-Analyse und kein Crash-Reporting.',
          'Die Erklärung nennt das Unternehmen als Verantwortlichen nach DSGVO und als Data Fiduciary nach Indiens Digital Personal Data Protection Act, verortet die Hauptserver in Indien (Google Cloud, Region Mumbai), wobei einige Dienstleister Daten in den USA verarbeiten, und stützt Übermittlungen aus dem EWR auf die Standardvertragsklauseln der Europäischen Kommission. Sie führt Kontodaten wie Name und E-Mail-Adresse auf, während die Angabe des Entwicklers zur Datensicherheit bei Google Play lautet: keine Daten erhoben, keine Daten an Dritte weitergegeben; lesen Sie beides, bevor Sie entscheiden. Für Besprechungen sagen die Hilfeseiten, Aufnahmen und Notizen blieben auf Ihrem Computer, sofern Sie keine Cloud-Transkription einschalten oder ein Cloud-Modell für Notizen nutzen; laut [Nutzungsbedingungen](https://www.zero1llm.ai/terms) liegt es bei Ihnen, Teilnehmende zu informieren und eine rechtlich nötige Einwilligung einzuholen.',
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
          '**Quellcode.** Für die Desktop-App ist kein Repository verlinkt. Das npm-Paket des Kommandozeilenwerkzeugs z1llm nennt eine MIT-Lizenz, doch das dort angegebene Repository meldete am 22. Dezember 2026 „nicht gefunden“; die Datenschutzangaben lassen sich also nicht am Code prüfen.',
          '**Bisherige Entwicklung.** Das Produkt ist jung: Der Vorstellungsbeitrag des Anbieters ist auf den 7. Oktober 2026 datiert, und der Google-Play-Eintrag zeigte am 22. Dezember 2026 mehr als 10 Downloads.',
          '**Versionshinweise.** Ein öffentliches Changelog wurde nicht gefunden, die Änderungen bis Desktop-Version 0.4.0 sind also nicht dokumentiert; nur die npm-Registry datiert die Veröffentlichungen des Kommandozeilenwerkzeugs (0.2.7 am 15. Dezember 2026).',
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
            Hauptunterschied: 'Modellbrowser und lokaler Server für geladene Modelle',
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
            Hauptunterschied: 'Einfacher quelloffener Desktop-Chat mit Dokumenten-Chat',
          },
          {
            App: '[Msty](/de/power-local-llm/msty-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Freemium / Closed Source',
            Hauptunterschied: 'Mehrfach-Anbieter-Chat, Gratis-Tarif und Bezahlstufen',
          },
        ],
        note: 'Die Einträge zu den Wettbewerbern folgen dem jeweiligen Eintrag im PromptQuorum-Verzeichnis; die Jan-Lizenz ist als Variante der Apache 2.0 angegeben, Msty als Closed Source geführt. Details ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag der App.',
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
          {
            q: 'Läuft Zero1LLM ohne die Desktop-App, zum Beispiel auf einem Server?',
            a: 'Laut Hilfeseiten stellt z1llm serve unter macOS und Linux Modelle ohne die App bereit, in einem Tarif mit lokaler API (welcher, steht dort nicht); Windows wird noch nicht unterstützt. Es braucht Node.js 20 oder neuer, und die Seite nennt die Funktion neu in Version 0.2.0 des Kommandozeilenwerkzeugs und am meisten unter macOS erprobt.',
          },
          {
            q: 'Kann Zero1LLM Besprechungen aufnehmen und zusammenfassen?',
            a: 'Ja, laut Hilfeseiten: Es nimmt auf Ihrem Computer ohne Bot auf und erstellt dann Transkript, Zusammenfassung und Aufgaben. Besprechungssprachen sind Englisch, Spanisch, Französisch, Deutsch, Portugiesisch, Italienisch, Hindi, Chinesisch, Japanisch, Koreanisch und Arabisch; jede Sprache außer Englisch ist in der Beta-Phase. Teilnehmende zu informieren und eine rechtlich nötige Einwilligung einzuholen liegt laut Nutzungsbedingungen bei Ihnen.',
          },
          {
            q: 'Wo speichert Zero1LLM Kontodaten?',
            a: 'Laut Datenschutzerklärung stehen die Hauptserver in Indien (Google Cloud, Region Mumbai), einige Dienstleister verarbeiten Daten in den USA, und für Übermittlungen aus dem EWR gelten Standardvertragsklauseln. Chats mit lokalen Modellen bleiben laut Anbieter auf Ihrem Gerät.',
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
          '[Zero1LLM-Website](https://www.zero1llm.ai/) und [Download-Seite](https://www.zero1llm.ai/download): Version, Installer und Anforderungen, gelesen am 22. Dezember 2026.',
          '[Installationsanleitung](https://www.zero1llm.ai/docs/install): Systeme, Signierung und Updates.',
          '[Preise](https://www.zero1llm.ai/pricing) und [Erstattungsrichtlinie](https://www.zero1llm.ai/refunds): Tarife und Zahlungsbedingungen.',
          '[Datenschutzerklärung](https://www.zero1llm.ai/privacy) und [Nutzungsbedingungen](https://www.zero1llm.ai/terms): Datenflüsse, Lizenz und Unternehmensangaben.',
          '[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): Android-Funktionen und Aktualisierungsdatum.',
          'Hilfeseiten zu [lokaler API](https://www.zero1llm.ai/docs/local-api), [Kommandozeile](https://www.zero1llm.ai/docs/command-line), [Betrieb ohne App](https://www.zero1llm.ai/docs/without-the-app), [Besprechungen](https://www.zero1llm.ai/docs/meetings), [Datenschutz bei Besprechungen](https://www.zero1llm.ai/docs/meeting-privacy) und [Datenschutz und Sicherheit](https://www.zero1llm.ai/docs/privacy): Entwicklerfunktionen, Besprechungen und Datenflüsse, gelesen am 22. Dezember 2026.',
          '[z1llm in der npm-Registry](https://registry.npmjs.org/z1llm): Version, Lizenz und Veröffentlichungsdaten des Kommandozeilenwerkzeugs.',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-es.webp',
    title: 'Reseña de Zero1LLM: chat local con búsqueda web y control del navegador',
    seoTitle: 'Reseña de Zero1LLM: app de chat local con búsqueda web',
    intro: 'Zero1LLM es una app para Windows, Mac con Apple Silicon, Linux y Android que, según su web, ejecuta modelos abiertos en tu dispositivo y añade búsqueda web con fuentes, trabajo con archivos y gráficos y un navegador de IA con permisos. Esta reseña refleja [zero1llm.ai](https://www.zero1llm.ai/) tal como se leyó el 22 de diciembre de 2026, cuando las descargas de Windows y Linux eran la versión 0.4.0 y la de Mac, la 0.3.0.',
    metaDescription: 'Reseña de Zero1LLM: IA local en Windows, Mac, Linux y Android con búsqueda web, chat con archivos y navegador. Precios y privacidad según el fabricante.',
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
    leadAnswerBlock: '**Zero1LLM es una app de IA local para escritorio y Android que, según su web, guarda chats y modelos locales en tu dispositivo y puede buscar en la web o usar un navegador con tu permiso.** El plan gratis no caduca; PromptQuorum no la ha probado.',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para ejecutar Zero1LLM?',
        answer: 'Un PC con Windows 10 u 11 (64 bits), un Mac con chip M1 o posterior, o un PC Linux de 64 bits (Ubuntu 22.04, Debian 12, Fedora 39 o posterior), al menos 8 GB de memoria (16 GB recomendados) y una cuenta gratuita. La tarjeta gráfica es opcional y hay app para Android.',
        bullets: [
          'Ejecuta modelos abiertos de Hugging Face en tu ordenador.',
          'Conversa con tus documentos y analiza hojas de cálculo con gráficos.',
          'El control del navegador pide permiso para cada sitio (Windows y macOS).',
          'Según la guía de instalación, el instalador de Windows lleva firma de código y la app de Mac está firmada y notarizada; no indica si los paquetes de Linux están firmados.',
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
          'Mantenimiento: los instaladores 0.4.0 de Windows y Linux son del 22 de diciembre de 2026, el de Mac del 1 de diciembre de 2026 y la ficha de Android del 16 de diciembre de 2026; no procede aviso de abandono.',
          'Licencia: propietaria según las condiciones del fabricante, con componentes de código abierto bajo sus licencias; no se enlaza repositorio.',
          'Coste: plan gratis sin límite de tiempo; Pro cuesta 15 $ al mes y hay planes superiores.',
          'Nube: los modelos alojados y tus propias claves de API exigen un plan de pago.',
          'Base: web del fabricante y ficha de Google Play, leídas el 22 de diciembre de 2026, sin pruebas propias.',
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
          'Los modelos abiertos vienen de Hugging Face. La app de escritorio cubre Windows, macOS y Linux; la de Android ejecuta un modelo en el teléfono o se conecta a tu ordenador. La herramienta de terminal z1llm se instala con npm y usa la app de escritorio; en macOS y Linux también puede servir modelos sin la app.',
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
            Descarga: '[Zero1LLM_0.4.0_x64-setup.exe](https://www.zero1llm.ai/download) (81 MB)',
          },
          {
            Sistema: 'Mac con Apple Silicon (M1 o posterior)',
            Descarga: '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            Sistema: 'Linux (x64)',
            Descarga: '[Zero1LLM_0.4.0_amd64.deb](https://www.zero1llm.ai/download) (99 MB)',
          },
          {
            Sistema: 'Android',
            Descarga: '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)',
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
        note: 'Versiones de escritorio según la web: 0.4.0 para Windows y Linux, con instaladores fechados el 22 de diciembre de 2026 en el servidor de descargas, y 0.3.0 para Mac, del 1 de diciembre de 2026; la página de descargas llama a la app 0.4.0, pero sigue ofreciendo el archivo 0.3.0 para Mac. La ficha de Android muestra una actualización el 16 de diciembre de 2026, así que la actualización más reciente encontrada es la del 22 de diciembre de 2026. Según la [guía de instalación](https://www.zero1llm.ai/docs/install), el instalador de Windows está firmado y la app de Mac está firmada y notarizada por Apple; PromptQuorum no lo ha comprobado. Según la página de descargas, los Mac con Intel aún no se admiten; la guía solo menciona Apple Silicon. En Fedora, la página de descargas ofrece instalación en una línea; la página de inicio de la web marca una versión para App Store como próxima. No se hallaron notas de versión públicas.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Zero1LLM necesita 8 GB de memoria como mínimo y recomienda 16 GB; una tarjeta gráfica acelera las respuestas, pero es opcional.** La memoria decide qué modelos resultan prácticos.',
        ],
        columns: [
          'Memoria',
          'Modelos sugeridos',
        ],
        rows: [
          {
            Memoria: '8 GB',
            'Modelos sugeridos': 'Modelos pequeños, de 1B a 4B parámetros',
          },
          {
            Memoria: '16 GB',
            'Modelos sugeridos': 'De 7B a 12B parámetros',
          },
          {
            Memoria: '32 GB o más',
            'Modelos sugeridos': 'Modelos mayores, de mezcla de expertos, imágenes',
          },
        ],
        note: 'La tarjeta gráfica es opcional en Windows y Linux. Se necesita una cuenta gratuita; tras iniciar sesión una vez, la app y los modelos locales funcionan sin conexión, pero la búsqueda web, el navegador y los modelos alojados requieren internet. Las condiciones fijan una edad mínima de 18 años. La guía de instalación pide macOS 11 o posterior en Apple Silicon y unos GB de disco por modelo.',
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
            'Qué indica la página': '1 dispositivo, modelos locales, búsqueda web, navegador',
          },
          {
            Plan: 'Pro',
            'Precio (USD)': '15 $ al mes',
            'Qué indica la página': '2 dispositivos, modelos alojados, tus claves o tu nube',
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
        note: 'Leído en [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) el 22 de diciembre de 2026; precios en dólares estadounidenses, que pueden cambiar. Según la [política de reembolsos](https://www.zero1llm.ai/refunds), cada pago cubre 30 días, nada se renueva solo y un plan ya iniciado no se reembolsa, salvo cobros duplicados o erróneos. Pro menciona modelos abiertos alojados como Kimi K3, GLM 5.3 y DeepSeek V4 Flash, y la lista crece. Los modelos en tu ordenador no tienen límites de uso. Con tu propia clave o cuenta de nube, el proveedor te factura directamente.',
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
            whyItMatters: 'Compara memoria y sistema con los requisitos; según la página de descargas, aún no se admiten Mac con Intel.',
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
          '**Cada punto siguiente procede del sitio web y de sus páginas de ayuda.**',
        ],
        items: [
          '**Búsqueda web.** Respuestas con fuentes, mediante DuckDuckGo, Brave, Bing o tu propio servidor SearXNG.',
          '**Control del navegador.** La IA usa un navegador solo donde lo permites, sitio por sitio. Disponible en Windows y macOS, aún no en Linux.',
          '**Archivos, datos y gráficos.** La app responde a partir de tus documentos citando páginas, analiza hojas de cálculo con gráficos y crea archivos PDF, Word, Excel y PowerPoint.',
          '**Imágenes, vídeo y voz.** Se anuncian generación de imágenes y vídeos cortos y dictado sin conexión; generar imágenes en Linux requiere Ubuntu 24.04 o posterior.',
          '**Memoria, proyectos y conectores.** Puedes ver y editar la memoria guardada, trabajar en carpetas de proyecto con cambios revisados y conectar servicios como GitHub mediante MCP.',
          '**Modelos en la nube (planes de pago).** Modelos abiertos alojados, o OpenAI, Anthropic, Gemini, OpenRouter y otros servidores con tu clave o tu nube.',
          '**App de Android.** Según la ficha de Play, ejecuta modelos en el teléfono, se conecta a tu Mac o PC y sincroniza conversaciones.',
          '**API local y línea de comandos.** Los programas de tu ordenador pueden usar tus modelos mediante una dirección local en formato OpenAI o Anthropic en el puerto 47820; según los pasos de configuración, la inicias en Ajustes y cada petición necesita una clave. La herramienta z1llm requiere Node.js 20 o posterior y, en macOS y Linux, z1llm serve puede ofrecer modelos sin la app con un plan que incluya la API local, según las [páginas de ayuda](https://www.zero1llm.ai/docs/local-api); la página no indica qué plan la incluye.',
          '**Notas de reuniones.** La app graba una llamada en tu ordenador sin que se una ningún bot y genera transcripción, resumen y tareas. La [página de reuniones](https://www.zero1llm.ai/docs/meetings) enumera inglés, español, francés, alemán, portugués, italiano, hindi, chino, japonés, coreano y árabe; todos salvo el inglés están en beta.',
          '**Base de conocimiento.** Según la [página de ayuda sobre privacidad y seguridad](https://www.zero1llm.ai/docs/privacy), los conjuntos de datos marcados como “Solo modelos locales” nunca se envían a modelos en la nube; la página no indica qué ocurre con los conjuntos de datos sin esa marca.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**El fabricante afirma que los modelos locales, chats, memoria y archivos permanecen en tu dispositivo.** Las búsquedas y las páginas permitidas van desde tu ordenador al buscador y a los sitios, y las claves de API se guardan en el llavero del sistema.',
          'Según la [política de privacidad](https://www.zero1llm.ai/privacy) (en vigor desde el 13 de noviembre de 2026, actualizada por última vez el 21 de diciembre de 2026), los mensajes a modelos alojados pasan por los servidores del fabricante hacia DeepInfra, Fireworks AI u OpenRouter en Estados Unidos. La política dice que el fabricante no almacena ni registra el contenido de estos mensajes y solo anota recuentos de uso; lo que conservan los tres proveedores no lo cubre esa declaración. Los mensajes entre teléfono y ordenador se retransmiten por esos servidores y se borran 2 minutos después de terminar la respuesta, a los 15 minutos si ningún ordenador los recoge y, como máximo, a las 3 horas. La política declara que no usa rastreadores publicitarios, analítica de terceros ni informes de fallos.',
          'La política nombra a la empresa como responsable del tratamiento según el RGPD y como Data Fiduciary según la ley india de protección de datos personales (DPDP), sitúa sus servidores principales en la India (Google Cloud, región de Bombay) con algunos proveedores que tratan datos en Estados Unidos, y se apoya en las cláusulas contractuales tipo de la Comisión Europea para las transferencias desde el EEE. Enumera datos de cuenta como nombre y correo electrónico, mientras que la declaración del desarrollador en la sección de seguridad de los datos de Google Play indica que no se recopilan datos ni se comparten con terceros; lee ambas antes de decidir. Para las reuniones, las páginas de ayuda dicen que grabaciones y notas se quedan en tu ordenador salvo que actives la transcripción en la nube o uses un modelo en la nube para las notas, y las [condiciones](https://www.zero1llm.ai/terms) dejan en tus manos informar a los participantes y obtener el consentimiento legal necesario.',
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
          '**Código fuente.** No se enlaza repositorio de la app de escritorio. El paquete npm de la herramienta de terminal z1llm indica licencia MIT, pero el repositorio que figura respondió “no encontrado” el 22 de diciembre de 2026, por lo que las declaraciones de privacidad no pueden comprobarse en el código.',
          '**Trayectoria.** El producto es joven: la entrada de presentación del fabricante es del 7 de octubre de 2026 y la ficha de Google Play mostraba más de 10 descargas el 22 de diciembre de 2026.',
          '**Notas de versión.** No se encontró registro público de cambios, así que los cambios hasta la 0.4.0 de escritorio no están documentados; solo el registro de npm fecha las versiones de la herramienta de terminal (0.2.7 el 15 de diciembre de 2026).',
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
            'Diferencia clave': 'Explorador de modelos y servidor local para descargas',
          },
          {
            App: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / variante de Apache 2.0',
            'Diferencia clave': 'Chat sin conexión de código abierto, repositorio público',
          },
          {
            App: '[GPT4All](/es/power-local-llm/gpt4all-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat sencillo de código abierto con documentos locales',
          },
          {
            App: '[Msty](/es/power-local-llm/msty-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'Chat multiproveedor con nivel gratuito y planes de pago',
          },
        ],
        note: 'Las entradas de la competencia siguen la ficha de cada app en el directorio de PromptQuorum; la licencia de Jan figura como variante de Apache 2.0 y Msty como código cerrado. Los detalles cambian con frecuencia; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app.',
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
          {
            q: '¿Puede Zero1LLM funcionar sin la app de escritorio, por ejemplo en un servidor?',
            a: 'Según sus páginas de ayuda, z1llm serve ejecuta modelos sin la app en macOS y Linux, con un plan que incluya la API local (no indica cuál); Windows aún no es compatible. Requiere Node.js 20 o posterior, y la página indica que es novedad de la versión 0.2.0 de la herramienta de terminal y que se ha probado sobre todo en macOS.',
          },
          {
            q: '¿Puede Zero1LLM grabar y resumir reuniones?',
            a: 'Sí, según las páginas de ayuda: graba en tu ordenador sin bot y luego genera transcripción, resumen y tareas. Los idiomas de reunión son inglés, español, francés, alemán, portugués, italiano, hindi, chino, japonés, coreano y árabe, y todos salvo el inglés están en beta. Informar a los participantes y obtener el consentimiento legal necesario corresponde a ti según las condiciones.',
          },
          {
            q: '¿Dónde guarda Zero1LLM los datos de la cuenta?',
            a: 'La política de privacidad dice que sus servidores principales están en la India (Google Cloud, región de Bombay), que algunos proveedores tratan datos en Estados Unidos y que usa cláusulas contractuales tipo para las transferencias desde el EEE. Los chats con modelos locales permanecen en tu dispositivo, según el fabricante.',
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
          '[Web de Zero1LLM](https://www.zero1llm.ai/) y [página de descargas](https://www.zero1llm.ai/download): versión, instaladores y requisitos, leídos el 22 de diciembre de 2026.',
          '[Guía de instalación](https://www.zero1llm.ai/docs/install): sistemas, firma y actualizaciones.',
          '[Precios](https://www.zero1llm.ai/pricing) y [reembolsos](https://www.zero1llm.ai/refunds): planes y condiciones de pago.',
          '[Privacidad](https://www.zero1llm.ai/privacy) y [condiciones](https://www.zero1llm.ai/terms): flujos de datos, licencia y empresa.',
          '[Ficha de Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): funciones de Android y fecha de actualización.',
          'Páginas de ayuda de [API local](https://www.zero1llm.ai/docs/local-api), [línea de comandos](https://www.zero1llm.ai/docs/command-line), [uso sin la app](https://www.zero1llm.ai/docs/without-the-app), [reuniones](https://www.zero1llm.ai/docs/meetings), [privacidad en reuniones](https://www.zero1llm.ai/docs/meeting-privacy) y [privacidad y seguridad](https://www.zero1llm.ai/docs/privacy): funciones para desarrolladores, reuniones y flujos de datos, leídas el 22 de diciembre de 2026.',
          '[z1llm en el registro de npm](https://registry.npmjs.org/z1llm): versión, licencia y fechas de lanzamiento de la herramienta de terminal.',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-fr.webp',
    title: 'Test de Zero1LLM : chat local avec recherche web et contrôle du navigateur',
    seoTitle: 'Test de Zero1LLM : chat local avec recherche web',
    intro: 'Zero1LLM est une application pour Windows, Mac Apple Silicon, Linux et Android qui, selon son site, exécute des modèles ouverts sur votre appareil et ajoute la recherche web avec sources, le travail sur fichiers et graphiques et un navigateur IA soumis à autorisation. Ce test reflète [zero1llm.ai](https://www.zero1llm.ai/) tel que lu le 22 décembre 2026, quand les téléchargements Windows et Linux étaient en version 0.4.0 et celui du Mac en version 0.3.0.',
    metaDescription: 'Test de Zero1LLM : IA locale sur Windows, Mac, Linux et Android avec recherche web, chat sur fichiers, navigateur. Prix et confidentialité selon l’éditeur.',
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
    leadAnswerBlock: '**Zero1LLM est une application d’IA locale pour ordinateur et Android qui, selon son site, garde discussions et modèles locaux sur votre appareil et peut chercher sur le web ou utiliser un navigateur avec votre accord.** L’offre gratuite est illimitée dans le temps ; PromptQuorum ne l’a pas testée.',
    quickAnswerTop: {
      fr: {
        question: 'De quoi ai-je besoin pour faire tourner Zero1LLM ?',
        answer: 'Un PC Windows 10 ou 11 (64 bits), un Mac à puce M1 ou plus récente, ou un PC Linux 64 bits (Ubuntu 22.04, Debian 12, Fedora 39 ou plus récent), au moins 8 Go de mémoire (16 Go recommandés) et un compte gratuit. La carte graphique est facultative et une application Android existe.',
        bullets: [
          'Exécute des modèles ouverts de Hugging Face sur votre ordinateur.',
          'Dialogue avec vos documents et analyse des tableurs avec des graphiques.',
          'Le contrôle du navigateur demande l’autorisation site par site (Windows et macOS).',
          'Selon le guide d’installation, l’installateur Windows est signé (code signing) et l’application Mac est signée et notariée ; il ne dit pas si les paquets Linux sont signés.',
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
          'Maintenance : les installateurs 0.4.0 pour Windows et Linux datent du 22 décembre 2026, celui du Mac du 1er décembre 2026 et la fiche Android du 16 décembre 2026 ; aucun avertissement d’abandon.',
          'Licence : propriétaire selon les conditions de l’éditeur, composants open source sous leurs propres licences ; aucun dépôt de code n’est lié.',
          'Coût : offre gratuite sans limite de durée ; Pro à 15 $ par mois, puis des offres supérieures.',
          'Cloud : les modèles hébergés et vos propres clés d’API exigent une offre payante.',
          'Base : site de l’éditeur et fiche Google Play, lus le 22 décembre 2026, sans essai pratique.',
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
          'Les modèles ouverts viennent de Hugging Face. L’application de bureau couvre Windows, macOS et Linux ; l’application Android exécute un modèle sur le téléphone ou se connecte à votre ordinateur. L’outil en ligne de commande z1llm s’installe via npm et s’appuie sur l’application de bureau ; sous macOS et Linux, il peut aussi servir des modèles sans l’application.',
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
            'Téléchargement': '[Zero1LLM_0.4.0_x64-setup.exe](https://www.zero1llm.ai/download) (81 Mo)',
          },
          {
            'Système': 'Mac Apple Silicon (M1 ou plus récent)',
            'Téléchargement': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 Mo)',
          },
          {
            'Système': 'Linux (x64)',
            'Téléchargement': '[Zero1LLM_0.4.0_amd64.deb](https://www.zero1llm.ai/download) (99 Mo)',
          },
          {
            'Système': 'Android',
            'Téléchargement': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)',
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
        note: 'Versions de bureau selon le site : 0.4.0 pour Windows et Linux, avec des fichiers d’installation datés du 22 décembre 2026 sur le serveur de téléchargement, et 0.3.0 pour Mac, daté du 1er décembre 2026 ; la page de téléchargement nomme l’application 0.4.0 mais propose encore le fichier Mac 0.3.0. La fiche Android indique une mise à jour le 16 décembre 2026, donc la mise à jour la plus récente trouvée est celle du 22 décembre 2026. Selon le [guide d’installation](https://www.zero1llm.ai/docs/install), l’installateur Windows est signé et l’application Mac est signée et notariée par Apple ; PromptQuorum ne l’a pas vérifié. Selon la page de téléchargement, les Mac Intel ne sont pas encore pris en charge ; le guide ne cite qu’Apple Silicon. Sous Fedora, la page de téléchargement propose une installation en une ligne ; la page d’accueil du site annonce une version App Store comme bientôt disponible. Aucune note de version publique n’a été trouvée.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Zero1LLM exige au moins 8 GB de mémoire et en recommande 16 GB ; une carte graphique accélère les réponses mais reste facultative.** La mémoire détermine quels modèles sont utilisables en pratique.',
        ],
        columns: [
          'Mémoire',
          'Modèles suggérés',
        ],
        rows: [
          {
            'Mémoire': '8 GB',
            'Modèles suggérés': 'Petits modèles, de 1B à 4B paramètres',
          },
          {
            'Mémoire': '16 GB',
            'Modèles suggérés': 'De 7B à 12B paramètres',
          },
          {
            'Mémoire': '32 GB ou plus',
            'Modèles suggérés': 'Modèles plus grands, mélange d’experts, images',
          },
        ],
        note: 'La carte graphique est facultative sous Windows et Linux. Un compte gratuit est obligatoire ; après une première connexion, l’application et les modèles locaux fonctionnent hors ligne, mais la recherche web, le navigateur et les modèles hébergés demandent une connexion. Les conditions fixent l’âge minimal à 18 ans. Le guide d’installation demande macOS 11 ou plus récent sur Apple Silicon et quelques Go d’espace disque par modèle.',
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
            'Ce que la page indique': '1 appareil, modèles locaux, recherche web, navigateur',
          },
          {
            Offre: 'Pro',
            'Prix (USD)': '15 $ par mois',
            'Ce que la page indique': '2 appareils, modèles hébergés, vos clés ou votre cloud',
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
        note: 'Relevé sur [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) le 22 décembre 2026 ; prix en dollars US, susceptibles de changer. Selon la [politique de remboursement](https://www.zero1llm.ai/refunds), chaque paiement couvre 30 jours, rien ne se renouvelle automatiquement et une offre entamée n’est pas remboursée, sauf paiement en double ou montant erroné. L’offre Pro cite des modèles open source hébergés tels que Kimi K3, GLM 5.3 et DeepSeek V4 Flash, et la liste s’allonge. Les modèles sur votre ordinateur n’ont pas de limite d’usage. Avec votre propre clé ou compte cloud, le fournisseur vous facture directement.',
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
            whyItMatters: 'Comparez mémoire et système avec la configuration ci-dessus ; selon la page de téléchargement, les Mac Intel ne sont pas encore pris en charge.',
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
          '**Chaque élément ci-dessous provient du site et de ses pages d’aide.**',
        ],
        items: [
          '**Recherche web.** Réponses avec sources, via DuckDuckGo, Brave, Bing ou votre propre serveur SearXNG.',
          '**Contrôle du navigateur.** L’IA n’utilise un navigateur que là où vous l’autorisez, site par site. Disponible sous Windows et macOS, pas encore sous Linux.',
          '**Fichiers, données et graphiques.** L’application répond à partir de vos documents en citant les pages, analyse des tableurs avec des graphiques et crée des fichiers PDF, Word, Excel et PowerPoint.',
          '**Images, vidéo et voix.** Génération d’images et de courtes vidéos et saisie vocale hors ligne sont annoncées ; la génération d’images sous Linux exige Ubuntu 24.04 ou plus récent.',
          '**Mémoire, projets et connecteurs.** La mémoire enregistrée est consultable et modifiable, les dossiers de projet montrent les changements à valider et des services comme GitHub se connectent via MCP.',
          '**Modèles cloud (offres payantes).** Modèles open source hébergés, ou OpenAI, Anthropic, Gemini, OpenRouter et d’autres serveurs avec votre clé ou votre cloud.',
          '**Application Android.** Selon la fiche Play, elle exécute des modèles sur le téléphone, se connecte à votre Mac ou PC et synchronise les conversations.',
          '**API locale et ligne de commande.** Les programmes de votre ordinateur peuvent utiliser vos modèles via une adresse locale au format OpenAI ou Anthropic sur le port 47820 ; selon les étapes de configuration, vous la démarrez dans les réglages, et chaque requête exige une clé. L’outil z1llm demande Node.js 20 ou plus récent, et sous macOS et Linux, z1llm serve peut servir des modèles sans l’application avec une offre incluant l’API locale, selon les [pages d’aide](https://www.zero1llm.ai/docs/local-api) ; la page n’indique pas quelle offre l’inclut.',
          '**Notes de réunion.** L’application enregistre un appel sur votre ordinateur sans qu’aucun robot ne rejoigne, puis produit transcription, résumé et tâches. La [page sur les réunions](https://www.zero1llm.ai/docs/meetings) cite l’anglais, l’espagnol, le français, l’allemand, le portugais, l’italien, l’hindi, le chinois, le japonais, le coréen et l’arabe, toutes les langues sauf l’anglais étant en bêta.',
          '**Base de connaissances.** Selon la [page d’aide sur la confidentialité et la sécurité](https://www.zero1llm.ai/docs/privacy), les jeux de données marqués « Modèles locaux uniquement » ne sont jamais envoyés à des modèles cloud ; la page n’indique pas ce qu’il en est des jeux de données sans ce marquage.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**L’éditeur indique que modèles locaux, discussions, mémoire et fichiers restent sur votre appareil.** Les recherches web et pages autorisées partent de votre ordinateur vers le moteur et les sites concernés, et les clés d’API sont dans le trousseau du système.',
          'Selon la [politique de confidentialité](https://www.zero1llm.ai/privacy) (en vigueur depuis le 13 novembre 2026, dernière mise à jour le 21 décembre 2026), les messages destinés aux modèles hébergés transitent par les serveurs de l’éditeur vers DeepInfra, Fireworks AI ou OpenRouter aux États-Unis. La politique indique que l’éditeur ne conserve ni n’enregistre le contenu de ces messages et ne relève que des compteurs d’usage ; ce que conservent les trois prestataires n’est pas couvert par cette déclaration. Les messages entre téléphone et ordinateur sont relayés par ces serveurs puis supprimés 2 minutes après la fin de la réponse, après 15 minutes si aucun ordinateur ne les récupère, et au plus tard après 3 heures. La politique indique n’utiliser ni traceurs publicitaires, ni analyse tierce, ni rapport de plantage.',
          'La politique désigne la société comme responsable du traitement au sens du RGPD et comme Data Fiduciary au sens de la loi indienne DPDP, place ses principaux serveurs en Inde (Google Cloud, région de Mumbai) tandis que certains prestataires traitent des données aux États-Unis, et s’appuie sur les clauses contractuelles types de la Commission européenne pour les transferts depuis l’EEE. Elle énumère des données de compte comme le nom et l’adresse e-mail, alors que la déclaration du développeur dans la rubrique de sécurité des données de Google Play indique qu’aucune donnée n’est collectée ni partagée avec des tiers ; lisez les deux avant de décider. Pour les réunions, les pages d’aide disent que les enregistrements et notes restent sur votre ordinateur, sauf si vous activez la transcription cloud ou un modèle cloud pour les notes, et les [conditions](https://www.zero1llm.ai/terms) vous laissent le soin d’informer les participants et d’obtenir tout consentement légalement requis.',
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
          '**Code source.** Aucun dépôt n’est lié pour l’application de bureau. Le paquet npm de l’outil en ligne de commande z1llm indique une licence MIT, mais le dépôt qu’il mentionne a répondu « introuvable » le 22 décembre 2026 ; les déclarations de confidentialité ne peuvent donc pas être vérifiées dans le code.',
          '**Recul.** Le produit est jeune : le billet de présentation de l’éditeur date du 7 octobre 2026, et la fiche Google Play affichait plus de 10 téléchargements le 22 décembre 2026.',
          '**Notes de version.** Aucun journal public n’a été trouvé ; les changements jusqu’à la version de bureau 0.4.0 ne sont pas documentés, et seul le registre npm date les versions de l’outil en ligne de commande (0.2.7 le 15 décembre 2026).',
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
            'Différence clé': 'Navigateur de modèles et serveur local pour modèles',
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
            'Différence clé': 'Chat de bureau open source simple, avec documents locaux',
          },
          {
            Application: '[Msty](/fr/power-local-llm/msty-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Freemium / code fermé',
            'Différence clé': 'Chat multifournisseur, offre gratuite et offres payantes',
          },
        ],
        note: 'Les entrées des concurrents suivent la fiche de chaque application dans l’annuaire PromptQuorum ; la licence de Jan est indiquée comme variante d’Apache 2.0 et Msty comme code fermé. Les détails changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application.',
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
          {
            q: 'Zero1LLM fonctionne-t-il sans l’application de bureau, par exemple sur un serveur ?',
            a: 'Selon ses pages d’aide, z1llm serve exécute des modèles sans l’application sous macOS et Linux, avec une offre incluant l’API locale (sans dire laquelle) ; Windows n’est pas encore pris en charge. Il faut Node.js 20 ou plus récent, et la page indique que c’est nouveau dans la version 0.2.0 de l’outil en ligne de commande, surtout testé sous macOS.',
          },
          {
            q: 'Zero1LLM peut-il enregistrer et résumer des réunions ?',
            a: 'Oui, selon les pages d’aide : il enregistre sur votre ordinateur sans robot, puis produit transcription, résumé et tâches. Les langues de réunion sont l’anglais, l’espagnol, le français, l’allemand, le portugais, l’italien, l’hindi, le chinois, le japonais, le coréen et l’arabe, toutes sauf l’anglais en bêta. Informer les participants et obtenir tout consentement légalement requis vous incombe selon les conditions.',
          },
          {
            q: 'Où Zero1LLM conserve-t-il les données du compte ?',
            a: 'La politique de confidentialité indique que les principaux serveurs sont en Inde (Google Cloud, région de Mumbai), que certains prestataires traitent des données aux États-Unis et que des clauses contractuelles types s’appliquent aux transferts depuis l’EEE. Les discussions avec des modèles locaux restent sur votre appareil, selon l’éditeur.',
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
          '[Site de Zero1LLM](https://www.zero1llm.ai/) et [page de téléchargement](https://www.zero1llm.ai/download) : version, installateurs et configuration, lus le 22 décembre 2026.',
          '[Guide d’installation](https://www.zero1llm.ai/docs/install) : systèmes, signature et mises à jour.',
          '[Prix](https://www.zero1llm.ai/pricing) et [remboursements](https://www.zero1llm.ai/refunds) : offres et conditions de paiement.',
          '[Confidentialité](https://www.zero1llm.ai/privacy) et [conditions](https://www.zero1llm.ai/terms) : flux de données, licence et société.',
          '[Fiche Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm) : fonctions Android et date de mise à jour.',
          'Pages d’aide sur l’[API locale](https://www.zero1llm.ai/docs/local-api), la [ligne de commande](https://www.zero1llm.ai/docs/command-line), l’[usage sans l’application](https://www.zero1llm.ai/docs/without-the-app), les [réunions](https://www.zero1llm.ai/docs/meetings), la [confidentialité des réunions](https://www.zero1llm.ai/docs/meeting-privacy) et la [confidentialité et sécurité](https://www.zero1llm.ai/docs/privacy) : fonctions pour développeurs, réunions et flux de données, lues le 22 décembre 2026.',
          '[z1llm dans le registre npm](https://registry.npmjs.org/z1llm) : version, licence et dates de publication de l’outil en ligne de commande.',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-ja.webp',
    title: 'Zero1LLMレビュー：Web検索とブラウザー操作を備えたローカルチャットアプリ',
    seoTitle: 'Zero1LLMレビュー：Web検索付きのローカルチャットアプリ',
    intro: 'Zero1LLMは、Windows、Apple Silicon搭載Mac、Linux、Android向けのアプリです。公式サイトによると、オープンモデルを手元の端末で動かし、出典付きWeb検索、ファイルとグラフの処理、許可制のAIブラウザを加えます。本レビューは2026年12月22日に読み取った[zero1llm.ai](https://www.zero1llm.ai/)の内容で、当時のダウンロードはWindows版とLinux版が0.4.0、Mac版が0.3.0でした。',
    metaDescription: 'Zero1LLMレビュー：Windows・Mac・Linux・Androidで使えるローカルAI。Web検索、ファイル対話、ブラウザ操作、料金とプライバシーは開発元の説明に基づく。',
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
    leadAnswerBlock: '**Zero1LLMは、Windows、Apple Silicon搭載Mac、Linux、Android向けのローカルAIアプリです。公式サイトによると、チャットとローカルモデルは端末内に保存され、許可すればWeb検索やブラウザ操作もできます。** 無料プランに期限はありません。PromptQuorumは本アプリを試用していません。',
    quickAnswerTop: {
      ja: {
        question: 'Zero1LLMを動かすには何が必要ですか？',
        answer: 'Windows 10/11（64ビット）のPC、M1以降のMac、または64ビットLinux（Ubuntu 22.04、Debian 12、Fedora 39以降）に、8GB以上のメモリ（推奨16GB）と無料アカウントが必要です。グラフィックカードは任意で、Androidアプリもあります。',
        bullets: [
          'Hugging Faceのオープンモデルを自分のPCで実行します。',
          '文書と対話し、表計算データをグラフ付きで分析します。',
          'ブラウザ操作はサイトごとに許可を求めます（WindowsとmacOS）。',
          'インストールガイドによると、Windows版インストーラーはコード署名済み、Mac版アプリはAppleの署名と公証を受けています。Linuxパッケージの署名には触れていません。',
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
          '保守状況：Windows版とLinux版の0.4.0インストーラーは2026年12月22日付、Mac版は2026年12月1日付、Android版の掲載情報は2026年12月16日の更新のため、放置の警告は不要です。',
          'ライセンス：開発元の利用規約に基づくプロプライエタリで、オープンソース部品は各ライセンスに従います。ソースのリポジトリへのリンクは確認できません。',
          '料金：無料プランは無期限。Proは月15ドルで、上位プランもあります。',
          'クラウド：ホスト型モデルや自分のAPIキーの利用には有料プランが必要です。',
          '根拠：開発元サイトとGoogle Playの掲載情報（2026年12月22日に読み取り）。実機テストはしていません。',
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
          'オープンモデルはHugging Faceから取得します。デスクトップ版はWindows、macOS、Linuxに対応し、Android版はスマートフォン上でモデルを動かすか、自分のPCに接続します。コマンドラインツールz1llmはnpmで導入し、デスクトップアプリを利用します。macOSとLinuxではアプリなしでモデルを提供することもできます。',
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
            'ダウンロード': '[Zero1LLM_0.4.0_x64-setup.exe](https://www.zero1llm.ai/download)（81MB）',
          },
          {
            'システム': 'Apple Silicon搭載Mac（M1以降）',
            'ダウンロード': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download)（79MB）',
          },
          {
            'システム': 'Linux（x64）',
            'ダウンロード': '[Zero1LLM_0.4.0_amd64.deb](https://www.zero1llm.ai/download)（99MB）',
          },
          {
            'システム': 'Android',
            'ダウンロード': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)',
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
        note: '公式サイトによるデスクトップ版は、WindowsとLinuxが0.4.0（ダウンロードサーバー上のインストーラーは2026年12月22日付）、Macが0.3.0（2026年12月1日付）です。ダウンロードページはアプリを0.4.0と表記していますが、Mac用ファイルは0.3.0のままです。Android版の掲載情報には2026年12月16日の更新があり、確認できた最新の更新は2026年12月22日です。[インストールガイド](https://www.zero1llm.ai/docs/install)によると、Windows版はコード署名済み、Mac版はAppleの署名と公証を受けています（PromptQuorumは未確認）。ダウンロードページはIntel Macを「未対応」と案内しており、ガイドが挙げるのはApple Siliconのみです。Fedoraでは、ダウンロードページが1行コマンドでの導入を案内しています。公式サイトのトップページはApp Store版を近日公開としています。公開されたリリースノートは見つかりませんでした。',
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
        note: 'WindowsとLinuxではグラフィックカードは任意です。無料アカウントが必要で、一度サインインすればアプリとローカルモデルはオフラインで動きます。Web検索、ブラウザ、ホスト型モデルには接続が必要です。利用規約の対象年齢は18歳以上です。インストールガイドでは、MacはApple SiliconでmacOS 11以降、モデルごとに数GBのディスク容量が必要とされています。',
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
        note: '2026年12月22日に[zero1llm.ai/pricing](https://www.zero1llm.ai/pricing)で読み取り。価格は米ドルで、変更される場合があります。[返金ポリシー](https://www.zero1llm.ai/refunds)によると、1回の支払いで30日間利用でき、自動更新はなく、開始したプランは二重請求や請求額の誤りを除いて返金されません。Proの欄にはKimi K3、GLM 5.3、DeepSeek V4 Flashなどのホスト型オープンモデルが挙げられ、一覧は増えていくとされています。自分のPC上のモデルに利用上限はありません。自分のキーやクラウドを使う場合は、提供元から直接請求されます。',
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
            whyItMatters: '上記の要件とメモリやOSを照らし合わせます。ダウンロードページによると、Intel Macは未対応です。',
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
          '**以下の項目はすべて、公式サイトとそのヘルプページに基づきます。**',
        ],
        items: [
          '**Web検索。** DuckDuckGo、Brave、Bing、または自前のSearXNGサーバーを使い、出典付きで回答します。',
          '**ブラウザ操作。** AIは許可したサイトでのみブラウザを使います。WindowsとmacOSで利用でき、Linuxは未対応です。',
          '**ファイル・データ・グラフ。** 文書からページの出典を示して回答し、表計算データをグラフで分析し、PDF・Word・Excel・PowerPointを作成します。',
          '**画像・動画・音声。** 画像と短い動画の生成、オフライン音声入力が挙げられています。Linuxの画像生成にはUbuntu 24.04以降が必要です。',
          '**メモリ・プロジェクト・コネクタ。** 保存された記憶は閲覧・編集でき、プロジェクトフォルダーでは変更を確認して作業し、GitHubなどとMCPで接続できます。',
          '**クラウドモデル（有料プラン）。** ホスト型オープンモデル、または自分のキーやクラウドでOpenAI、Anthropic、Gemini、OpenRouterなどを利用します。',
          '**Androidアプリ。** Playの掲載情報によると、スマートフォン上でモデルを実行し、MacやPCに接続して会話を同期します。',
          '**ローカルAPIとコマンドライン。** 同じPC上のプログラムは、ポート47820のOpenAI形式またはAnthropic形式のローカルアドレスから、手元のモデルを利用できます。設定手順によると、設定画面から起動し、すべてのリクエストにキーが必要です。z1llmにはNode.js 20以降が必要で、[ヘルプページ](https://www.zero1llm.ai/docs/local-api)によると、macOSとLinuxではローカルAPIを含むプランでz1llm serveによりアプリなしでモデルを提供できます。どのプランがローカルAPIを含むかは、同ページに記載がありません。',
          '**会議メモ。** 通話をPC上で録音し（ボットは参加しません）、文字起こし、要約、タスクを作成します。[会議ページ](https://www.zero1llm.ai/docs/meetings)が挙げる会議の言語は、英語、スペイン語、フランス語、ドイツ語、ポルトガル語、イタリア語、ヒンディー語、中国語、日本語、韓国語、アラビア語で、英語以外はすべてベータ版です。',
          '**ナレッジベース。** [プライバシーとセキュリティのヘルプページ](https://www.zero1llm.ai/docs/privacy)によると、「ローカルモデルのみ」と設定したデータセットはクラウドモデルに送信されません。マークのないデータセットの扱いは同ページに記載がありません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**開発元によると、ローカルモデル、チャット、記憶、ファイルは端末内に残ります。** Web検索と許可したページへの通信はPCから検索エンジンや各サイトへ直接送られ、APIキーはOSのキーチェーンに保存されます。',
          '[プライバシーポリシー](https://www.zero1llm.ai/privacy)（2026年11月13日施行、2026年12月21日最終更新）によると、ホスト型モデルへのメッセージは開発元のサーバーを経由して米国のDeepInfra、Fireworks AI、OpenRouterに送られます。同ポリシーは、開発元がこれらのメッセージの内容を保存も記録もせず利用回数だけを記録するとしており、3社が保持する内容はこの記述の対象外です。スマートフォンとPC間のメッセージも同社サーバーで中継され、返信の終了から2分後、PCが受け取らない場合は15分後、遅くとも3時間後に削除されます。広告トラッカー、第三者の解析ツール、クラッシュレポートは使わないと記載されています。',
          '同ポリシーは、同社をGDPR上の管理者およびインドのデジタル個人データ保護法（DPDP）上のData Fiduciaryと位置づけ、主なサーバーはインド（Google Cloudのムンバイリージョン）にあり、一部の委託先は米国でデータを処理すると記載し、EEAからの移転には欧州委員会の標準契約条項を用いるとしています。氏名やメールアドレスなどのアカウント情報が挙げられている一方、Google Playのデータセーフティでは、開発元の申告として「データの収集なし、第三者とのデータ共有なし」と表示されています。判断前に両方をご確認ください。会議については、ヘルプページによると、クラウド文字起こしやクラウドのノート用モデルを有効にしない限り、録音とノートはPC内に残ります。参加者への告知と法的に必要な同意の取得は、[利用規約](https://www.zero1llm.ai/terms)上、利用者の責任です。',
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
          '**ソースコード。** デスクトップアプリのリポジトリへのリンクは確認できません。コマンドラインツールz1llmのnpmパッケージはMITライセンスと記していますが、記載のリポジトリは2026年12月22日時点で「見つかりません」と表示されたため、プライバシーの説明をコードで確かめられません。',
          '**実績。** 新しい製品で、開発元の紹介記事は2026年10月7日付、Google Playの掲載情報のダウンロード数は2026年12月22日時点で10回以上でした。',
          '**リリースノート。** 公開の変更履歴が見つからず、デスクトップ版0.4.0までの変更内容は分かりません。リリース日が分かるのはnpmレジストリ上のコマンドラインツールだけです（0.2.7は2026年12月15日）。',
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
            '主な違い': 'モデルの検索と、ダウンロード済みモデル向けローカルサーバー',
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
        note: '競合の情報は、PromptQuorumのディレクトリにある各アプリの掲載内容に基づきます。JanのライセンスはApache 2.0の派生と表記し、Mstyはクローズドソースとして掲載しています。情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリの掲載ページでご確認ください。',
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
          {
            q: 'Zero1LLMはデスクトップアプリなし、たとえばサーバーで動かせますか。',
            a: 'ヘルプページによると、macOSとLinuxではローカルAPIを含むプランでz1llm serveによりアプリなしでモデルを動かせます（どのプランかは記載なし）。Windowsは未対応です。Node.js 20以降が必要で、同ページはコマンドラインツールのバージョン0.2.0で追加された新機能で、macOSで最も多く試されていると説明しています。',
          },
          {
            q: 'Zero1LLMは会議を録音して要約できますか。',
            a: 'はい、ヘルプページによるとPC上でボットなしに録音し、文字起こし、要約、タスクを作成します。会議の言語は英語、スペイン語、フランス語、ドイツ語、ポルトガル語、イタリア語、ヒンディー語、中国語、日本語、韓国語、アラビア語で、英語以外はベータ版です。参加者への告知と法的に必要な同意の取得は、利用規約上、利用者の責任です。',
          },
          {
            q: 'Zero1LLMはアカウント情報をどこに保管しますか。',
            a: 'プライバシーポリシーによると、主なサーバーはインド（Google Cloudのムンバイリージョン）にあり、一部の委託先は米国でデータを処理し、EEAからの移転には標準契約条項を用います。ローカルモデルとのチャットは端末内に残ると開発元は説明しています。',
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
          '[Zero1LLM公式サイト](https://www.zero1llm.ai/)と[ダウンロードページ](https://www.zero1llm.ai/download)：バージョン、インストーラー、要件（2026年12月22日に読み取り）。',
          '[インストールガイド](https://www.zero1llm.ai/docs/install)：対応OS、署名、更新。',
          '[料金](https://www.zero1llm.ai/pricing)と[返金ポリシー](https://www.zero1llm.ai/refunds)：プランと支払条件。',
          '[プライバシーポリシー](https://www.zero1llm.ai/privacy)と[利用規約](https://www.zero1llm.ai/terms)：データの流れ、ライセンス、会社情報。',
          '[Google Play掲載情報](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)：Android版の機能と更新日。',
          'ヘルプページ：[ローカルAPI](https://www.zero1llm.ai/docs/local-api)、[コマンドライン](https://www.zero1llm.ai/docs/command-line)、[アプリなしでの利用](https://www.zero1llm.ai/docs/without-the-app)、[会議](https://www.zero1llm.ai/docs/meetings)、[会議のプライバシー](https://www.zero1llm.ai/docs/meeting-privacy)、[プライバシーとセキュリティ](https://www.zero1llm.ai/docs/privacy)：開発者向け機能、会議、データの流れ（2026年12月22日に読み取り）。',
          '[npmレジストリのz1llm](https://registry.npmjs.org/z1llm)：コマンドラインツールのバージョン、ライセンス、リリース日。',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-pt.webp',
    title: 'Análise do Zero1LLM: chat local com busca na web e controle do navegador',
    seoTitle: 'Análise do Zero1LLM: chat local com busca na web',
    intro: 'O Zero1LLM é um app para Windows, Macs com Apple Silicon, Linux e Android que, segundo o site, executa modelos abertos no seu dispositivo e acrescenta busca na web com fontes, trabalho com arquivos e gráficos e um navegador de IA com permissões. Esta análise reflete o [zero1llm.ai](https://www.zero1llm.ai/) lido em 22 de dezembro de 2026, quando os downloads para Windows e Linux eram a versão 0.4.0 e o do Mac, a 0.3.0.',
    metaDescription: 'Análise do Zero1LLM: IA local no Windows, Mac, Linux e Android com busca na web, chat com arquivos e navegador. Preços e privacidade segundo o fabricante.',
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
    leadAnswerBlock: '**O Zero1LLM é um app de IA local para desktop e Android que, segundo o site, mantém chats e modelos locais no dispositivo e pode buscar na web ou usar um navegador com sua permissão.** O plano gratuito não expira; a PromptQuorum não testou o app.',
    quickAnswerTop: {
      pt: {
        question: 'O que preciso para executar o Zero1LLM?',
        answer: 'Um PC com Windows 10 ou 11 (64 bits), um Mac com chip M1 ou mais novo, ou um PC Linux de 64 bits (Ubuntu 22.04, Debian 12, Fedora 39 ou mais novo), pelo menos 8 GB de memória (16 GB recomendados) e uma conta gratuita. A placa de vídeo é opcional e há app para Android.',
        bullets: [
          'Executa modelos abertos do Hugging Face no seu computador.',
          'Conversa com seus documentos e analisa planilhas com gráficos.',
          'O controle do navegador pede permissão por site (Windows e macOS).',
          'Segundo o guia de instalação, o instalador do Windows é assinado e o app do Mac é assinado e notarizado pela Apple; o guia não diz se os pacotes Linux são assinados.',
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
          'Manutenção: os instaladores 0.4.0 de Windows e Linux são de 22 de dezembro de 2026, o do Mac de 1º de dezembro de 2026 e a ficha do Android de 16 de dezembro de 2026; não há aviso de abandono.',
          'Licença: proprietária conforme os termos do fabricante, com componentes de código aberto sob suas licenças; nenhum repositório é indicado.',
          'Custo: plano gratuito sem prazo; o Pro custa US$ 15 por mês e há planos acima.',
          'Nuvem: modelos hospedados e chaves de API próprias exigem plano pago.',
          'Base: site do fabricante e ficha do Google Play, lidos em 22 de dezembro de 2026, sem testes próprios.',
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
          'Os modelos abertos vêm do Hugging Face. O app de desktop cobre Windows, macOS e Linux; o de Android executa um modelo no celular ou se conecta ao seu computador. A ferramenta de terminal z1llm é instalada via npm e usa o app de desktop; no macOS e no Linux, também pode servir modelos sem o app.',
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
            Download: '[Zero1LLM_0.4.0_x64-setup.exe](https://www.zero1llm.ai/download) (81 MB)',
          },
          {
            Sistema: 'Mac com Apple Silicon (M1 ou mais novo)',
            Download: '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            Sistema: 'Linux (x64)',
            Download: '[Zero1LLM_0.4.0_amd64.deb](https://www.zero1llm.ai/download) (99 MB)',
          },
          {
            Sistema: 'Android',
            Download: '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)',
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
        note: 'Versões de desktop segundo o site: 0.4.0 para Windows e Linux, com instaladores datados de 22 de dezembro de 2026 no servidor de download, e 0.3.0 para Mac, de 1º de dezembro de 2026; a página de download chama o app de 0.4.0, mas ainda oferece o arquivo 0.3.0 para Mac. A ficha do Android mostra atualização em 16 de dezembro de 2026, portanto a atualização mais recente encontrada é a de 22 de dezembro de 2026. Segundo o [guia de instalação](https://www.zero1llm.ai/docs/install), o instalador do Windows é assinado e o app do Mac é assinado e notarizado pela Apple; a PromptQuorum não verificou isso. Segundo a página de download, Macs Intel ainda não são compatíveis; o guia cita apenas Apple Silicon. No Fedora, a página de download oferece instalação em uma linha; a página inicial do site marca uma versão para a App Store como em breve. Não foram encontradas notas de versão públicas.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Zero1LLM exige no mínimo 8 GB de memória e recomenda 16 GB; uma placa de vídeo acelera as respostas, mas é opcional.** A memória decide quais modelos são práticos.',
        ],
        columns: [
          'Memória',
          'Modelos sugeridos',
        ],
        rows: [
          {
            'Memória': '8 GB',
            'Modelos sugeridos': 'Modelos pequenos, de 1B a 4B de parâmetros',
          },
          {
            'Memória': '16 GB',
            'Modelos sugeridos': 'De 7B a 12B de parâmetros',
          },
          {
            'Memória': '32 GB ou mais',
            'Modelos sugeridos': 'Modelos maiores, de mistura de especialistas, imagens',
          },
        ],
        note: 'A placa de vídeo é opcional no Windows e no Linux. É necessária uma conta gratuita; após um login, o app e os modelos locais funcionam offline, mas busca na web, navegador e modelos hospedados exigem conexão. Os termos fixam idade mínima de 18 anos. O guia de instalação pede macOS 11 ou mais novo em Apple Silicon e alguns GB de disco por modelo.',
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
            'O que a página lista': '1 dispositivo, modelos locais, busca na web, navegador',
          },
          {
            Plano: 'Pro',
            'Preço (USD)': 'US$ 15 por mês',
            'O que a página lista': '2 dispositivos, modelos hospedados, suas chaves ou nuvem',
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
        note: 'Lido em [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) em 22 de dezembro de 2026; preços em dólares americanos, sujeitos a mudança. Segundo a [política de reembolso](https://www.zero1llm.ai/refunds), cada pagamento vale 30 dias, nada se renova sozinho e um plano já iniciado não é reembolsado, exceto cobranças duplicadas ou erradas. O Pro lista modelos abertos hospedados como Kimi K3, GLM 5.3 e DeepSeek V4 Flash, e a lista cresce. Modelos no seu computador não têm limite de uso. Com chave ou conta de nuvem próprias, o provedor cobra você diretamente.',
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
            whyItMatters: 'Compare memória e sistema com os requisitos; segundo a página de download, Macs Intel ainda não são compatíveis.',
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
          '**Cada item abaixo vem do site e das páginas de ajuda dele.**',
        ],
        items: [
          '**Busca na web.** Respostas com fontes, via DuckDuckGo, Brave, Bing ou seu servidor SearXNG.',
          '**Controle do navegador.** A IA usa um navegador só onde você permite, site por site. Disponível no Windows e macOS, ainda não no Linux.',
          '**Arquivos, dados e gráficos.** O app responde com base em seus documentos citando páginas, analisa planilhas com gráficos e cria arquivos PDF, Word, Excel e PowerPoint.',
          '**Imagens, vídeo e voz.** São anunciados geração de imagens e vídeos curtos e ditado offline; gerar imagens no Linux exige Ubuntu 24.04 ou mais novo.',
          '**Memória, projetos e conectores.** Dá para ver e editar a memória salva, trabalhar em pastas de projeto com alterações revisadas e conectar serviços como GitHub via MCP.',
          '**Modelos em nuvem (planos pagos).** Modelos abertos hospedados, ou OpenAI, Anthropic, Gemini, OpenRouter e outros servidores com sua chave ou nuvem.',
          '**App Android.** Segundo a ficha do Play, executa modelos no celular, conecta-se ao seu Mac ou PC e sincroniza conversas.',
          '**API local e linha de comando.** Programas no seu computador podem usar seus modelos por um endereço local no formato OpenAI ou Anthropic, na porta 47820; segundo os passos de configuração, você o inicia nas configurações e cada requisição precisa de uma chave. A ferramenta z1llm exige Node.js 20 ou mais novo e, no macOS e no Linux, z1llm serve pode servir modelos sem o app em um plano que inclua a API local, segundo as [páginas de ajuda](https://www.zero1llm.ai/docs/local-api); a página não diz qual plano o inclui.',
          '**Notas de reuniões.** O app grava uma chamada no seu computador sem que nenhum bot entre e gera transcrição, resumo e tarefas. A [página de reuniões](https://www.zero1llm.ai/docs/meetings) lista inglês, espanhol, francês, alemão, português, italiano, hindi, chinês, japonês, coreano e árabe; todos, exceto o inglês, estão em beta.',
          '**Base de conhecimento.** Segundo a [página de ajuda sobre privacidade e segurança](https://www.zero1llm.ai/docs/privacy), conjuntos de dados marcados como “Somente modelos locais” nunca são enviados a modelos na nuvem; a página não diz o que acontece com conjuntos de dados sem essa marcação.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**O fabricante afirma que modelos locais, chats, memória e arquivos ficam no seu dispositivo.** Buscas e páginas permitidas vão do seu computador ao buscador e aos sites, e as chaves de API ficam no chaveiro do sistema.',
          'Segundo a [política de privacidade](https://www.zero1llm.ai/privacy) (em vigor desde 13 de novembro de 2026, atualizada pela última vez em 21 de dezembro de 2026), mensagens para modelos hospedados passam pelos servidores do fabricante até DeepInfra, Fireworks AI ou OpenRouter nos Estados Unidos. A política diz que o fabricante não armazena nem registra o conteúdo dessas mensagens e anota apenas contagens de uso; o que os três provedores guardam não é coberto por essa declaração. Mensagens entre celular e computador são retransmitidas por esses servidores e apagadas 2 minutos depois de a resposta terminar, após 15 minutos se nenhum computador as buscar e, no máximo, em 3 horas. A política declara não usar rastreadores de publicidade, análise de terceiros nem relatórios de falhas.',
          'A política indica a empresa como controladora segundo o GDPR e como Data Fiduciary segundo a lei indiana de proteção de dados pessoais (DPDP), coloca os servidores principais na Índia (Google Cloud, região de Mumbai), com alguns provedores processando dados nos Estados Unidos, e usa as cláusulas contratuais padrão da Comissão Europeia para transferências do EEE. Ela lista dados de conta como nome e e-mail, enquanto a declaração do desenvolvedor na seção de segurança dos dados do Google Play informa que nenhum dado é coletado nem compartilhado com terceiros; leia as duas antes de decidir. Para reuniões, as páginas de ajuda dizem que gravações e notas ficam no seu computador, a menos que você ative a transcrição na nuvem ou use um modelo em nuvem para as notas, e os [termos](https://www.zero1llm.ai/terms) deixam com você avisar os participantes e obter o consentimento legal necessário.',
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
          '**Código-fonte.** Nenhum repositório do app de desktop é indicado. O pacote npm da ferramenta de terminal z1llm informa licença MIT, mas o repositório listado respondeu “não encontrado” em 22 de dezembro de 2026, então as declarações de privacidade não podem ser conferidas no código.',
          '**Histórico.** O produto é novo: a publicação de apresentação do fabricante é de 7 de outubro de 2026 e a ficha do Google Play mostrava mais de 10 downloads em 22 de dezembro de 2026.',
          '**Notas de versão.** Não há registro público de mudanças, então as alterações até a 0.4.0 de desktop não estão documentadas; só o registro do npm data os lançamentos da ferramenta de terminal (0.2.7 em 15 de dezembro de 2026).',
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
            'Diferença principal': 'Navegador de modelos e servidor local para downloads',
          },
          {
            App: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / variante do Apache 2.0',
            'Diferença principal': 'Chat offline de código aberto com repositório público',
          },
          {
            App: '[GPT4All](/pt/power-local-llm/gpt4all-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Chat de desktop simples e aberto, com documentos locais',
          },
          {
            App: '[Msty](/pt/power-local-llm/msty-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Chat com vários provedores, plano gratuito e planos pagos',
          },
        ],
        note: 'As entradas dos concorrentes seguem a ficha de cada app no diretório da PromptQuorum; a licença do Jan aparece como variante da Apache 2.0 e o Msty como código fechado. Os detalhes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app.',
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
          {
            q: 'O Zero1LLM funciona sem o app de desktop, por exemplo em um servidor?',
            a: 'Segundo as páginas de ajuda, z1llm serve executa modelos sem o app no macOS e no Linux, em um plano que inclua a API local (a página não diz qual); o Windows ainda não é compatível. Exige Node.js 20 ou mais novo, e a página diz que é novidade da versão 0.2.0 da ferramenta de terminal e foi mais testada no macOS.',
          },
          {
            q: 'O Zero1LLM grava e resume reuniões?',
            a: 'Sim, segundo as páginas de ajuda: ele grava no seu computador sem bot e depois gera transcrição, resumo e tarefas. Os idiomas de reunião são inglês, espanhol, francês, alemão, português, italiano, hindi, chinês, japonês, coreano e árabe, todos, exceto o inglês, em beta. Avisar os participantes e obter o consentimento legal necessário cabe a você, segundo os termos.',
          },
          {
            q: 'Onde o Zero1LLM guarda os dados da conta?',
            a: 'A política de privacidade diz que os servidores principais ficam na Índia (Google Cloud, região de Mumbai), que alguns provedores processam dados nos Estados Unidos e que cláusulas contratuais padrão se aplicam às transferências do EEE. Os chats com modelos locais ficam no seu dispositivo, segundo o fabricante.',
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
          '[Site do Zero1LLM](https://www.zero1llm.ai/) e [página de download](https://www.zero1llm.ai/download): versão, instaladores e requisitos, lidos em 22 de dezembro de 2026.',
          '[Guia de instalação](https://www.zero1llm.ai/docs/install): sistemas, assinatura e atualizações.',
          '[Preços](https://www.zero1llm.ai/pricing) e [reembolsos](https://www.zero1llm.ai/refunds): planos e condições de pagamento.',
          '[Privacidade](https://www.zero1llm.ai/privacy) e [termos](https://www.zero1llm.ai/terms): fluxo de dados, licença e empresa.',
          '[Ficha do Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): recursos no Android e data de atualização.',
          'Páginas de ajuda de [API local](https://www.zero1llm.ai/docs/local-api), [linha de comando](https://www.zero1llm.ai/docs/command-line), [uso sem o app](https://www.zero1llm.ai/docs/without-the-app), [reuniões](https://www.zero1llm.ai/docs/meetings), [privacidade em reuniões](https://www.zero1llm.ai/docs/meeting-privacy) e [privacidade e segurança](https://www.zero1llm.ai/docs/privacy): recursos para desenvolvedores, reuniões e fluxo de dados, lidas em 22 de dezembro de 2026.',
          '[z1llm no registro do npm](https://registry.npmjs.org/z1llm): versão, licença e datas de lançamento da ferramenta de terminal.',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-ar.webp',
    title: 'مراجعة Zero1LLM: تطبيق دردشة محلي مع بحث على الويب وتحكم بالمتصفح',
    seoTitle: 'مراجعة Zero1LLM: تطبيق دردشة محلي مع بحث على الويب',
    intro: 'Zero1LLM تطبيق لأنظمة Windows وأجهزة Mac بمعالجات Apple Silicon وLinux وAndroid، يشغّل وفق موقعه النماذج المفتوحة على جهازك ويضيف البحث على الويب مع المصادر والعمل على الملفات والرسوم البيانية ومتصفح ذكاء اصطناعي بإذن منك. تعكس هذه المراجعة ما ورد في [zero1llm.ai](https://www.zero1llm.ai/) كما قُرئ في 22 ديسمبر 2026، حين كان تنزيلا Windows وLinux بالإصدار 0.4.0 وتنزيل Mac بالإصدار 0.3.0.',
    metaDescription: "مراجعة Zero1LLM: ذكاء اصطناعي محلي على Windows وMac وLinux وAndroid مع بحث الويب ومحادثة الملفات والتحكم بالمتصفح، مع الأسعار والخصوصية بحسب الشركة.",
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
    leadAnswerBlock: '**Zero1LLM تطبيق ذكاء اصطناعي محلي لأنظمة Windows وMac بمعالجات Apple Silicon وLinux وAndroid، ويُبقي وفق موقعه محادثاتك ونماذجك المحلية على جهازك، ويمكنه البحث على الويب أو استخدام المتصفح بإذنك.** الخطة المجانية بلا حد زمني؛ ولم تختبر PromptQuorum التطبيق.',
    quickAnswerTop: {
      ar: {
        question: 'ماذا أحتاج لتشغيل Zero1LLM؟',
        answer: 'حاسوب بنظام Windows 10 أو 11 (64 بت) أو Mac بشريحة M1 أو أحدث أو حاسوب Linux بمعمارية 64 بت (Ubuntu 22.04 أو Debian 12 أو Fedora 39 فأحدث)، وذاكرة 8 GB على الأقل (يُنصح بـ16 GB) وحساب مجاني. بطاقة الرسوميات اختيارية، ويوجد تطبيق لـAndroid.',
        bullets: [
          'يشغّل النماذج المفتوحة من Hugging Face على حاسوبك.',
          'يحادث مستنداتك ويحلل جداول البيانات برسوم بيانية.',
          'يطلب التحكم بالمتصفح الإذن لكل موقع (Windows وmacOS).',
          'بحسب دليل التثبيت، مثبّت Windows موقّع رقمياً وتطبيق Mac موقّع وموثّق من Apple؛ ولا يذكر الدليل هل حزم Linux موقّعة.',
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
          'الصيانة: ملفات التثبيت 0.4.0 لنظامي Windows وLinux مؤرخة في 22 ديسمبر 2026، وملف Mac في 1 ديسمبر 2026، وحُدّثت صفحة Android في 16 ديسمبر 2026، فلا حاجة إلى تحذير التوقف.',
          'الترخيص: ملكية خاصة وفق شروط الشركة، مع مكونات مفتوحة المصدر بتراخيصها؛ ولا يوجد رابط لمستودع الشيفرة.',
          'التكلفة: خطة مجانية بلا حد زمني؛ وخطة Pro بسعر 15 دولاراً شهرياً وفوقها خطط أعلى.',
          'السحابة: النماذج المستضافة ومفاتيح API الخاصة بك تتطلب خطة مدفوعة.',
          'الأساس: موقع الشركة وصفحة Google Play، قُرئا في 22 ديسمبر 2026، دون اختبار عملي.',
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
          'تأتي النماذج المفتوحة من Hugging Face. يغطي تطبيق سطح المكتب Windows وmacOS وLinux، ويشغّل تطبيق Android نموذجاً على الهاتف أو يتصل بحاسوبك. أداة سطر الأوامر z1llm تُثبَّت عبر npm وتستخدم تطبيق سطح المكتب؛ وعلى macOS وLinux يمكنها أيضاً تقديم النماذج دون التطبيق.',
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
            'التنزيل': '[Zero1LLM_0.4.0_x64-setup.exe](https://www.zero1llm.ai/download) (81 MB)',
          },
          {
            'النظام': 'Mac بمعالج Apple Silicon (M1 أو أحدث)',
            'التنزيل': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79 MB)',
          },
          {
            'النظام': 'Linux (x64)',
            'التنزيل': '[Zero1LLM_0.4.0_amd64.deb](https://www.zero1llm.ai/download) (99 MB)',
          },
          {
            'النظام': 'Android',
            'التنزيل': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)',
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
        note: 'إصدارات سطح المكتب بحسب الموقع: 0.4.0 لنظامي Windows وLinux، وملفات التثبيت مؤرخة في 22 ديسمبر 2026 على خادم التنزيل، و0.3.0 لنظام Mac بتاريخ 1 ديسمبر 2026؛ وتسمّي صفحة التنزيل التطبيق 0.4.0 لكنها ما زالت تعرض ملف Mac بالإصدار 0.3.0. وتُظهر صفحة Android تحديثاً في 16 ديسمبر 2026، فأحدث تحديث عُثر عليه هو 22 ديسمبر 2026. ويذكر [دليل التثبيت](https://www.zero1llm.ai/docs/install) أن مثبّت Windows موقّع رقمياً وأن تطبيق Mac موقّع وموثّق من Apple؛ ولم تتحقق PromptQuorum من ذلك. تقول صفحة التنزيل إن أجهزة Mac بمعالج Intel غير مدعومة بعد، ولا يذكر الدليل سوى Apple Silicon. وعلى Fedora تعرض صفحة التنزيل تثبيتاً بسطر واحد، وتصنّف الصفحة الرئيسية للموقع نسخة App Store «قريباً». ولم يُعثر على ملاحظات إصدار منشورة.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج Zero1LLM إلى 8 GB من الذاكرة كحد أدنى ويوصي بـ 16 GB؛ وبطاقة الرسوميات تسرّع الإجابات لكنها اختيارية.** والذاكرة هي التي تحدد النماذج العملية.',
        ],
        columns: [
          'الذاكرة',
          'النماذج المقترحة',
        ],
        rows: [
          {
            'الذاكرة': '8 GB',
            'النماذج المقترحة': 'نماذج صغيرة، من 1B إلى 4B معامل',
          },
          {
            'الذاكرة': '16 GB',
            'النماذج المقترحة': 'من 7B إلى 12B معامل',
          },
          {
            'الذاكرة': '32 GB أو أكثر',
            'النماذج المقترحة': 'نماذج أكبر ونماذج خليط الخبراء، مع قراءة الصور',
          },
        ],
        note: 'بطاقة الرسوميات اختيارية على Windows وLinux. يلزم حساب مجاني؛ وبعد تسجيل الدخول مرة واحدة يعمل التطبيق والنماذج المحلية دون اتصال، أما بحث الويب والمتصفح والنماذج المستضافة فتحتاج إلى الإنترنت. وتشترط الشروط سن 18 عاماً على الأقل. ويشترط دليل التثبيت macOS 11 أو أحدث على Apple Silicon ومساحة قرص بضعة GB لكل نموذج.',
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
            'ما تذكره الصفحة': 'جهاز واحد، نماذج محلية، بحث ويب، متصفح',
          },
          {
            'الخطة': 'Pro',
            'السعر (USD)': '15 دولاراً شهرياً',
            'ما تذكره الصفحة': 'جهازان، نماذج مستضافة، مفاتيحك أو سحابتك',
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
        note: 'قُرئت من [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing) في 22 ديسمبر 2026، والأسعار بالدولار الأمريكي وقد تتغير. ووفق [سياسة الاسترداد](https://www.zero1llm.ai/refunds) تغطي كل دفعة 30 يوماً ولا يتجدد شيء تلقائياً، ولا يُسترد المبلغ بعد بدء الخطة إلا في حالتي الدفع المكرر أو المبلغ الخاطئ. وتذكر خطة Pro نماذج مفتوحة مستضافة مثل Kimi K3 وGLM 5.3 وDeepSeek V4 Flash، وتتسع القائمة. لا حدود استخدام للنماذج على حاسوبك. ومع مفتاحك أو حسابك السحابي يحاسبك المزوّد مباشرة.',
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
            whyItMatters: 'قارن الذاكرة والنظام بالمتطلبات أعلاه؛ وتقول صفحة التنزيل إن أجهزة Mac بمعالج Intel غير مدعومة بعد.',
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
          '**كل بند أدناه مصدره الموقع وصفحات المساعدة فيه.**',
        ],
        items: [
          '**بحث الويب.** إجابات مع المصادر عبر DuckDuckGo أو Brave أو Bing أو خادم SearXNG الخاص بك.',
          '**التحكم بالمتصفح.** لا يستخدم الذكاء الاصطناعي المتصفح إلا حيث تسمح، موقعاً بموقع. متاح على Windows وmacOS وليس بعد على Linux.',
          '**الملفات والبيانات والرسوم.** يجيب من مستنداتك مع ذكر الصفحات، ويحلل جداول البيانات برسوم بيانية، وينشئ ملفات PDF وWord وExcel وPowerPoint.',
          '**الصور والفيديو والصوت.** يُذكر توليد الصور ومقاطع قصيرة وإملاء صوتي دون اتصال؛ ويحتاج توليد الصور على Linux إلى Ubuntu 24.04 أو أحدث.',
          '**الذاكرة والمشاريع والموصلات.** يمكنك عرض الذاكرة المحفوظة وتعديلها، والعمل في مجلدات مشاريع مع مراجعة التغييرات، وربط خدمات مثل GitHub عبر MCP.',
          '**النماذج السحابية (الخطط المدفوعة).** نماذج مفتوحة مستضافة، أو OpenAI وAnthropic وGemini وOpenRouter وخوادم أخرى بمفتاحك أو سحابتك.',
          '**تطبيق Android.** وفق صفحة Play يشغّل النماذج على الهاتف ويتصل بجهاز Mac أو PC ويزامن المحادثات.',
          '**واجهة API محلية وسطر الأوامر.** يمكن للبرامج على حاسوبك استخدام نماذجك عبر عنوان محلي بصيغة OpenAI أو Anthropic على المنفذ 47820؛ وبحسب خطوات الإعداد تبدأ تشغيلها من الإعدادات، ويحتاج كل طلب إلى مفتاح. تحتاج أداة z1llm إلى Node.js 20 أو أحدث، وعلى macOS وLinux يمكن لأمر z1llm serve تشغيل النماذج دون التطبيق ضمن خطة تتضمن الواجهة المحلية، بحسب [صفحات المساعدة](https://www.zero1llm.ai/docs/local-api)؛ ولا تذكر الصفحة أي خطة تتضمنها.',
          '**ملاحظات الاجتماعات.** يسجّل التطبيق المكالمة على حاسوبك دون انضمام أي روبوت، ثم يكتب نصاً مفرغاً وملخصاً ومهام. وتذكر [صفحة الاجتماعات](https://www.zero1llm.ai/docs/meetings) الإنجليزية والإسبانية والفرنسية والألمانية والبرتغالية والإيطالية والهندية والصينية واليابانية والكورية والعربية، وجميعها عدا الإنجليزية في مرحلة تجريبية.',
          '**قاعدة المعرفة.** بحسب [صفحة المساعدة عن الخصوصية والأمان](https://www.zero1llm.ai/docs/privacy)، لا تُرسل مجموعات البيانات الموسومة «النماذج المحلية فقط» إلى النماذج السحابية؛ ولا توضح الصفحة ما يحدث لمجموعات البيانات غير الموسومة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تقول الشركة إن النماذج المحلية والمحادثات والذاكرة والملفات تبقى على جهازك.** تنتقل عمليات البحث والصفحات المسموح بها من حاسوبك إلى محرك البحث والمواقع المعنية، وتُحفظ مفاتيح API في سلسلة مفاتيح النظام.',
          'وفق [سياسة الخصوصية](https://www.zero1llm.ai/privacy) (سارية من 13 نوفمبر 2026 وآخر تحديث لها في 21 ديسمبر 2026) تمر الرسائل الموجهة إلى النماذج المستضافة عبر خوادم الشركة إلى DeepInfra أو Fireworks AI أو OpenRouter في الولايات المتحدة. وتقول السياسة إن الشركة لا تخزّن محتوى هذه الرسائل ولا تسجّله وتكتفي بتسجيل أعداد الاستخدام؛ أما ما يحتفظ به المزودون الثلاثة فلا يشمله هذا التصريح. وتُنقل الرسائل بين الهاتف والحاسوب عبر خوادم الشركة وتُحذف بعد دقيقتين من انتهاء الرد، أو بعد 15 دقيقة إن لم يستلمها حاسوب، وخلال 3 ساعات على الأكثر. وتنص السياسة على عدم استخدام متتبعات إعلانية أو تحليلات من أطراف ثالثة أو تقارير أعطال.',
          'تسمّي السياسة الشركة جهة تحكم بموجب GDPR وData Fiduciary بموجب قانون حماية البيانات الشخصية الهندي (DPDP)، وتضع خوادمها الرئيسية في الهند (Google Cloud، منطقة مومباي) مع معالجة بعض المزودين للبيانات في الولايات المتحدة، وتعتمد على البنود التعاقدية النموذجية للمفوضية الأوروبية لعمليات النقل من المنطقة الاقتصادية الأوروبية. وهي تذكر بيانات الحساب مثل الاسم والبريد الإلكتروني، بينما يذكر إقرار المطوّر في قسم أمان البيانات في Google Play أنه لا تُجمع بيانات ولا تُشارك مع جهات خارجية؛ فاقرأ الاثنين قبل أن تقرر. وفي الاجتماعات تقول صفحات المساعدة إن التسجيلات والملاحظات تبقى على حاسوبك ما لم تفعّل النسخ السحابي أو تستخدم نموذجاً سحابياً للملاحظات، وتترك [الشروط](https://www.zero1llm.ai/terms) لك إبلاغ المشاركين والحصول على أي موافقة يقتضيها القانون.',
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
          '**الشيفرة المصدرية.** لا يوجد رابط لمستودع تطبيق سطح المكتب. تذكر حزمة npm لأداة سطر الأوامر z1llm رخصة MIT، لكن المستودع المدرج فيها أعاد «غير موجود» في 22 ديسمبر 2026، فلا يمكن التحقق من تصريحات الخصوصية عبر الشيفرة.',
          '**سجل الاستخدام.** المنتج حديث: مقال التعريف من الشركة مؤرخ في 7 أكتوبر 2026، وأظهرت صفحة Google Play أكثر من 10 تنزيلات في 22 ديسمبر 2026.',
          '**ملاحظات الإصدار.** لم يُعثر على سجل تغييرات منشور، فالتغييرات حتى إصدار سطح المكتب 0.4.0 غير موثقة؛ وحده سجل npm يؤرخ إصدارات أداة سطر الأوامر (0.2.7 في 15 ديسمبر 2026).',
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
            'الفرق الأبرز': 'متصفح نماذج وخادم محلي للنماذج المنزَّلة',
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
            'الفرق الأبرز': 'دردشة مكتبية بسيطة مفتوحة المصدر مع مستندات محلية',
          },
          {
            'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الرخصة': 'مجاني جزئيًا / مغلق المصدر',
            'الفرق الأبرز': 'عميل دردشة متعدد المزوّدين بطبقة مجانية وترقيات مدفوعة',
          },
        ],
        note: 'تتبع بيانات المنافسين صفحة كل تطبيق في دليل PromptQuorum؛ وتظهر رخصة Jan كصيغة معدّلة من Apache 2.0 ويُدرج Msty كتطبيق مغلق المصدر. تتغير التفاصيل كثيرًا؛ تأكد من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق.',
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
          {
            q: 'هل يعمل Zero1LLM دون تطبيق سطح المكتب، مثلاً على خادم؟',
            a: 'بحسب صفحات المساعدة، يشغّل الأمر z1llm serve النماذج دون التطبيق على macOS وLinux ضمن خطة تتضمن الواجهة المحلية (دون ذكر أيها)؛ أما Windows فغير مدعوم بعد. ويتطلب Node.js 20 أو أحدث، وتقول الصفحة إن الميزة جديدة في الإصدار 0.2.0 من أداة سطر الأوامر وإنها جُرّبت أكثر على macOS.',
          },
          {
            q: 'هل يستطيع Zero1LLM تسجيل الاجتماعات وتلخيصها؟',
            a: 'نعم، بحسب صفحات المساعدة: يسجّل على حاسوبك دون روبوت ثم يكتب نصاً مفرغاً وملخصاً ومهام. لغات الاجتماعات هي الإنجليزية والإسبانية والفرنسية والألمانية والبرتغالية والإيطالية والهندية والصينية واليابانية والكورية والعربية، وجميعها عدا الإنجليزية تجريبية. وبحسب الشروط فإن إبلاغ المشاركين والحصول على أي موافقة قانونية مسؤوليتك.',
          },
          {
            q: 'أين يحتفظ Zero1LLM ببيانات الحساب؟',
            a: 'تقول سياسة الخصوصية إن الخوادم الرئيسية في الهند (Google Cloud، منطقة مومباي)، وإن بعض المزودين يعالجون البيانات في الولايات المتحدة، وإنها تعتمد على البنود التعاقدية النموذجية لعمليات النقل من المنطقة الاقتصادية الأوروبية. وتبقى المحادثات مع النماذج المحلية على جهازك بحسب الشركة.',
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
          '[موقع Zero1LLM](https://www.zero1llm.ai/) و[صفحة التنزيل](https://www.zero1llm.ai/download): الإصدار وملفات التثبيت والمتطلبات، قُرئت في 22 ديسمبر 2026.',
          '[دليل التثبيت](https://www.zero1llm.ai/docs/install): الأنظمة والتوقيع والتحديثات.',
          '[الأسعار](https://www.zero1llm.ai/pricing) و[سياسة الاسترداد](https://www.zero1llm.ai/refunds): الخطط وشروط الدفع.',
          '[سياسة الخصوصية](https://www.zero1llm.ai/privacy) و[الشروط](https://www.zero1llm.ai/terms): تدفق البيانات والترخيص وبيانات الشركة.',
          '[صفحة Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): مزايا Android وتاريخ التحديث.',
          'صفحات المساعدة: [الواجهة المحلية](https://www.zero1llm.ai/docs/local-api) و[سطر الأوامر](https://www.zero1llm.ai/docs/command-line) و[التشغيل دون التطبيق](https://www.zero1llm.ai/docs/without-the-app) و[الاجتماعات](https://www.zero1llm.ai/docs/meetings) و[خصوصية الاجتماعات](https://www.zero1llm.ai/docs/meeting-privacy) و[الخصوصية والأمان](https://www.zero1llm.ai/docs/privacy): ميزات المطورين والاجتماعات وتدفق البيانات، قُرئت في 22 ديسمبر 2026.',
          '[z1llm في سجل npm](https://registry.npmjs.org/z1llm): إصدار أداة سطر الأوامر وترخيصها وتواريخ إصداراتها.',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-zh.webp',
    title: 'Zero1LLM 评测：支持联网搜索和浏览器控制的本地聊天应用',
    seoTitle: 'Zero1LLM 评测：带联网搜索和浏览器控制的聊天应用',
    intro: 'Zero1LLM 是一款面向 Windows、Apple Silicon Mac、Linux 和 Android 的应用。据其官网介绍，它在您自己的设备上运行开源模型，并提供带来源的网页搜索、文件与图表处理以及需授权的 AI 浏览器。本评测依据 2026 年 12 月 22 日查阅的 [zero1llm.ai](https://www.zero1llm.ai/)，当时 Windows 和 Linux 版下载为 0.4.0，Mac 版下载为 0.3.0。',
    metaDescription: 'Zero1LLM 评测：支持 Windows、Mac、Linux 和 Android 的本地 AI，提供网页搜索、文件对话与浏览器控制，价格和隐私以开发商说明为准。',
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
    leadAnswerBlock: '**Zero1LLM 是一款支持 Windows、Apple Silicon Mac、Linux 和 Android 的本地 AI 应用。据官网称，聊天记录和本地模型保存在您的设备上，经您许可后还可搜索网页或操作浏览器。** 免费套餐不限时长；PromptQuorum 未测试该应用。',
    quickAnswerTop: {
      zh: {
        question: '运行 Zero1LLM 需要什么？',
        answer: '需要 Windows 10 或 11（64 位）电脑、搭载 M1 或更新芯片的 Mac，或 64 位 Linux 电脑（Ubuntu 22.04、Debian 12、Fedora 39 或更新版本），至少 8 GB 内存（建议 16 GB）以及一个免费账户。显卡为可选项，另有 Android 应用。',
        bullets: [
          '在自己的电脑上运行 Hugging Face 的开源模型。',
          '可与文档对话，并用图表分析电子表格。',
          '浏览器控制按网站逐一请求授权（Windows 和 macOS）。',
          '据安装指南，Windows 安装程序带代码签名，Mac 应用已由 Apple 签名并公证；未说明 Linux 软件包是否签名。',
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
          '维护情况：Windows 和 Linux 的 0.4.0 安装包日期为 2026 年 12 月 22 日，Mac 安装包为 2026 年 12 月 1 日，Android 页面于 2026 年 12 月 16 日更新，无需标注停更警告。',
          '许可：依开发商条款为专有软件，开源组件沿用各自许可；未提供源代码仓库链接。',
          '费用：免费套餐不限时长；Pro 每月 15 美元，另有更高档套餐。',
          '云端：托管模型和自备 API 密钥需付费套餐。',
          '依据：2026 年 12 月 22 日查阅的开发商网站和 Google Play 页面，未做实测。',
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
          '开源模型来自 Hugging Face。桌面版支持 Windows、macOS 和 Linux；Android 版可在手机上运行模型，或连接到您的电脑。命令行工具 z1llm 通过 npm 安装，使用桌面应用；在 macOS 和 Linux 上也可不借助应用直接提供模型服务。',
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
            '下载': '[Zero1LLM_0.4.0_x64-setup.exe](https://www.zero1llm.ai/download)（81 MB）',
          },
          {
            '系统': 'Apple Silicon Mac（M1 或更新）',
            '下载': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download)（79 MB）',
          },
          {
            '系统': 'Linux（x64）',
            '下载': '[Zero1LLM_0.4.0_amd64.deb](https://www.zero1llm.ai/download)（99 MB）',
          },
          {
            '系统': 'Android',
            '下载': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)',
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
        note: '官网列出的桌面版本：Windows 和 Linux 为 0.4.0，下载服务器上的安装包日期为 2026 年 12 月 22 日；Mac 为 0.3.0，日期为 2026 年 12 月 1 日。下载页将应用标为 0.4.0，但 Mac 文件仍是 0.3.0。Android 页面显示 2026 年 12 月 16 日更新，因此目前查到的最新更新为 2026 年 12 月 22 日。[安装指南](https://www.zero1llm.ai/docs/install)称 Windows 安装程序带代码签名，Mac 应用已由 Apple 签名并公证；PromptQuorum 未核实。下载页称暂不支持 Intel Mac，安装指南只列出 Apple Silicon。Fedora 可用下载页提供的一行命令安装；官网首页将 App Store 版标为即将推出。未找到公开的版本说明。',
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
        note: 'Windows 和 Linux 上显卡为可选项。需要免费账户；登录一次后，应用和本地模型可离线使用，网页搜索、浏览器和托管模型需要联网。服务条款规定用户须年满 18 岁。安装指南要求 Apple Silicon Mac 运行 macOS 11 或更新版本，每个模型需要数 GB 磁盘空间。',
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
        note: '2026 年 12 月 22 日读取自 [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing)，价格以美元计，可能变动。[退款政策](https://www.zero1llm.ai/refunds)称每次付款购买 30 天，不会自动续费；套餐一经开始即不退款，重复扣款或金额有误的情况除外。Pro 列出 Kimi K3、GLM 5.3、DeepSeek V4 Flash 等托管开源模型，且名单会增加。本机模型没有用量限制。使用自备密钥或云账户时，由相应提供商直接向您收费。',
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
            whyItMatters: '对照上述要求检查内存和系统；下载页称暂不支持 Intel Mac。',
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
          '**以下每一项都来自官网及其帮助页面。**',
        ],
        items: [
          '**网页搜索。** 通过 DuckDuckGo、Brave、Bing 或自建 SearXNG 服务器，回答附带来源。',
          '**浏览器控制。** AI 仅在您逐站允许的网站使用浏览器。目前支持 Windows 和 macOS，Linux 尚未支持。',
          '**文件、数据与图表。** 依据您的文档回答并标注页码，用图表分析电子表格，并生成 PDF、Word、Excel 和 PowerPoint 文件。',
          '**图片、视频与语音。** 列出的功能包括图片和短视频生成以及离线语音输入；Linux 上生成图片需 Ubuntu 24.04 或更新版本。',
          '**记忆、项目与连接器。** 可查看和编辑已保存的记忆，在项目文件夹中审阅改动，并通过 MCP 连接 GitHub 等服务。',
          '**云端模型（付费套餐）。** 托管开源模型，或用自备密钥、云账户调用 OpenAI、Anthropic、Gemini、OpenRouter 及其他服务器。',
          '**Android 应用。** 据 Play 页面介绍，可在手机上运行模型、连接 Mac 或 PC 并同步对话。',
          '**本地 API 与命令行。** 您电脑上的程序可通过 47820 端口的 OpenAI 或 Anthropic 格式本地地址使用您的模型；据设置步骤，需在设置中启动，每次请求都需要密钥。z1llm 需要 Node.js 20 或更高版本，据[帮助页面](https://www.zero1llm.ai/docs/local-api)，在 macOS 和 Linux 上，包含本地 API 的套餐可用 z1llm serve 在没有应用的情况下提供模型；页面未说明哪个套餐包含它。',
          '**会议纪要。** 应用在您的电脑上录制通话，没有机器人加入，然后生成转写、摘要和待办事项。[会议页面](https://www.zero1llm.ai/docs/meetings)列出英语、西班牙语、法语、德语、葡萄牙语、意大利语、印地语、中文、日语、韩语和阿拉伯语，除英语外均为测试版。',
          '**知识库。** 据[隐私与安全帮助页面](https://www.zero1llm.ai/docs/privacy)，标记为“仅限本地模型”的数据集不会发送给云端模型；页面未说明未标记数据集的处理方式。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**开发商称本地模型、聊天记录、记忆和文件都保留在您的设备上。** 网页搜索和获准访问的页面由电脑直接发往搜索引擎和相应网站，API 密钥存放在系统钥匙串中。',
          '据[隐私政策](https://www.zero1llm.ai/privacy)（2026 年 11 月 13 日生效，2026 年 12 月 21 日最后更新），发给托管模型的消息经开发商服务器转给位于美国的 DeepInfra、Fireworks AI 或 OpenRouter。政策称开发商不存储也不记录这些消息的内容，仅记录用量计数；三家服务商保留什么，不在该说明范围内。手机与电脑之间的消息也经其服务器中转，回复结束后 2 分钟删除；若无电脑领取，则 15 分钟后删除，最迟 3 小时。政策声明不使用广告跟踪器、第三方分析或崩溃上报。',
          '政策将该公司列为 GDPR 下的控制者和印度《数字个人数据保护法》（DPDP）下的 Data Fiduciary，主服务器位于印度（Google Cloud 孟买区域），部分服务商在美国处理数据，从欧洲经济区传输数据时依据欧盟委员会的标准合同条款。政策列出姓名、电子邮件等账户数据，而开发者在 Google Play 数据安全栏中声明未收集数据、未与第三方共享数据；决定前请两者都看。至于会议，帮助页面称，除非您开启云端转写或使用云端模型写笔记，录音和笔记都保存在您的电脑上；根据[服务条款](https://www.zero1llm.ai/terms)，告知参与者并取得法律要求的同意由您负责。',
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
          '**源代码。** 桌面应用未提供仓库链接。命令行工具 z1llm 的 npm 包注明 MIT 许可证，但其列出的仓库在 2026 年 12 月 22 日显示“未找到”，因此隐私声明无法对照代码核实。',
          '**使用积累。** 产品较新：开发商的发布介绍文章日期为 2026 年 10 月 7 日，Google Play 页面在 2026 年 12 月 22 日显示下载量 10 次以上。',
          '**版本说明。** 未找到公开更新日志，截至桌面版 0.4.0 的改动没有记录；只有 npm 注册表给出了命令行工具的发布日期（0.2.7 为 2026 年 12 月 15 日）。',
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
            '主要区别': '模型浏览器和面向已下载模型的本地服务器',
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
        note: '竞品条目依据 PromptQuorum 目录中各应用的页面；Jan 的许可证标为 Apache 2.0 的变体，Msty 列为闭源。信息变化较快；请在各应用自己的页面上确认当前价格、许可证和平台。',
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
          {
            q: 'Zero1LLM 能否不借助桌面应用运行，例如在服务器上？',
            a: '据帮助页面，在 macOS 和 Linux 上，包含本地 API 的套餐可用 z1llm serve 在没有应用的情况下运行模型（未说明是哪个套餐）；暂不支持 Windows。需要 Node.js 20 或更高版本，页面称这是命令行工具 0.2.0 版新增的功能，在 macOS 上试用最多。',
          },
          {
            q: 'Zero1LLM 能录制并总结会议吗？',
            a: '可以，据帮助页面：它在您的电脑上录音，没有机器人加入，随后生成转写、摘要和待办事项。会议语言包括英语、西班牙语、法语、德语、葡萄牙语、意大利语、印地语、中文、日语、韩语和阿拉伯语，除英语外均为测试版。根据服务条款，告知参与者并取得法律要求的同意由您负责。',
          },
          {
            q: 'Zero1LLM 把账户数据存放在哪里？',
            a: '隐私政策称主服务器位于印度（Google Cloud 孟买区域），部分服务商在美国处理数据，从欧洲经济区传输数据时采用标准合同条款。据开发商称，与本地模型的聊天保留在您的设备上。',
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
          '[Zero1LLM 官网](https://www.zero1llm.ai/)和[下载页](https://www.zero1llm.ai/download)：版本、安装包和要求，2026 年 12 月 22 日查阅。',
          '[安装指南](https://www.zero1llm.ai/docs/install)：支持系统、签名和更新。',
          '[价格](https://www.zero1llm.ai/pricing)与[退款政策](https://www.zero1llm.ai/refunds)：套餐和付款条款。',
          '[隐私政策](https://www.zero1llm.ai/privacy)与[服务条款](https://www.zero1llm.ai/terms)：数据流向、许可和公司信息。',
          '[Google Play 页面](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)：Android 功能和更新日期。',
          '帮助页面：[本地 API](https://www.zero1llm.ai/docs/local-api)、[命令行](https://www.zero1llm.ai/docs/command-line)、[无需应用运行](https://www.zero1llm.ai/docs/without-the-app)、[会议](https://www.zero1llm.ai/docs/meetings)、[会议隐私](https://www.zero1llm.ai/docs/meeting-privacy)和[隐私与安全](https://www.zero1llm.ai/docs/privacy)：开发者功能、会议和数据流向，2026 年 12 月 22 日查阅。',
          '[npm 注册表中的 z1llm](https://registry.npmjs.org/z1llm)：命令行工具的版本、许可证和发布日期。',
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
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/zero1llm-review-hero-ko.webp',
    title: 'Zero1LLM 리뷰: 웹 검색과 브라우저 제어를 갖춘 로컬 채팅 앱',
    seoTitle: 'Zero1LLM 리뷰: 웹 검색 지원 로컬 채팅 앱',
    intro: 'Zero1LLM은 Windows, Apple Silicon Mac, Linux, Android용 앱입니다. 웹사이트에 따르면 오픈 모델을 사용자의 기기에서 실행하고, 출처가 표시되는 웹 검색, 파일·차트 작업, 권한 기반 AI 브라우저를 더합니다. 이 리뷰는 2026년 12월 22일에 읽은 [zero1llm.ai](https://www.zero1llm.ai/) 내용을 반영하며, 당시 다운로드는 Windows·Linux가 0.4.0, Mac이 0.3.0 버전이었습니다.',
    metaDescription: 'Zero1LLM 리뷰: Windows, Mac, Linux, Android용 로컬 AI. 웹 검색, 파일 대화, 브라우저 제어, 제작사 설명 기준 요금과 개인정보.',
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
    leadAnswerBlock: '**Zero1LLM은 Windows, Apple Silicon Mac, Linux, Android용 로컬 AI 앱입니다. 웹사이트에 따르면 채팅과 로컬 모델은 기기에 보관되며, 허용하면 웹 검색이나 브라우저 조작도 할 수 있습니다.** 무료 플랜은 기간 제한이 없습니다. PromptQuorum은 앱을 시험하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Zero1LLM을 실행하려면 무엇이 필요한가요?',
        answer: 'Windows 10 또는 11(64비트) PC, M1 이상 Mac, 또는 64비트 Linux PC(Ubuntu 22.04, Debian 12, Fedora 39 이상)와 8GB 이상 메모리(권장 16GB), 무료 계정이 필요합니다. 그래픽 카드는 선택 사항이며 Android 앱도 있습니다.',
        bullets: [
          'Hugging Face의 오픈 모델을 내 컴퓨터에서 실행합니다.',
          '문서와 대화하고 스프레드시트를 차트로 분석합니다.',
          '브라우저 제어는 사이트마다 권한을 요청합니다(Windows와 macOS).',
          '설치 안내에 따르면 Windows 설치 파일은 코드 서명되었고 Mac 앱은 서명과 공증을 받았습니다. Linux 패키지의 서명 여부는 언급되지 않습니다.',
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
          '유지 관리: Windows·Linux 0.4.0 설치 파일은 2026년 12월 22일, Mac 설치 파일은 2026년 12월 1일 날짜이고 Android 등록 정보는 2026년 12월 16일에 업데이트되어 방치 경고 대상이 아닙니다.',
          '라이선스: 제작사 약관에 따른 독점 소프트웨어이며 오픈 소스 구성 요소는 각 라이선스를 따릅니다. 소스 저장소 링크는 없습니다.',
          '비용: 무료 플랜은 기간 제한이 없고, Pro는 월 15달러이며 상위 플랜도 있습니다.',
          '클라우드: 호스팅 모델과 개인 API 키는 유료 플랜이 필요합니다.',
          '근거: 2026년 12월 22일에 읽은 제작사 웹사이트와 Google Play 등록 정보. 직접 시험하지 않았습니다.',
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
          '오픈 모델은 Hugging Face에서 받습니다. 데스크톱 앱은 Windows, macOS, Linux를 지원하고, Android 앱은 휴대폰에서 모델을 실행하거나 내 컴퓨터에 연결합니다. 명령줄 도구 z1llm은 npm으로 설치하며 데스크톱 앱을 이용하고, macOS와 Linux에서는 앱 없이 모델을 제공할 수도 있습니다.',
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
            '다운로드': '[Zero1LLM_0.4.0_x64-setup.exe](https://www.zero1llm.ai/download) (81MB)',
          },
          {
            '시스템': 'Apple Silicon Mac(M1 이상)',
            '다운로드': '[Zero1LLM_0.3.0_aarch64.dmg](https://www.zero1llm.ai/download) (79MB)',
          },
          {
            '시스템': 'Linux(x64)',
            '다운로드': '[Zero1LLM_0.4.0_amd64.deb](https://www.zero1llm.ai/download) (99MB)',
          },
          {
            '시스템': 'Android',
            '다운로드': '[Google Play](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm)',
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
        note: '웹사이트가 밝힌 데스크톱 버전은 Windows·Linux가 0.4.0(다운로드 서버의 설치 파일 날짜 2026년 12월 22일), Mac이 0.3.0(2026년 12월 1일)입니다. 다운로드 페이지는 앱을 0.4.0으로 표기하지만 Mac 파일은 아직 0.3.0입니다. Android 등록 정보에는 2026년 12월 16일 업데이트가 표시되며, 확인된 가장 최근 업데이트는 2026년 12월 22일입니다. [설치 안내](https://www.zero1llm.ai/docs/install)에 따르면 Windows 설치 파일은 코드 서명되었고 Mac 앱은 Apple의 서명과 공증을 받았습니다. PromptQuorum은 이를 확인하지 않았습니다. 다운로드 페이지는 Intel Mac을 아직 지원하지 않는다고 밝히며, 설치 안내는 Apple Silicon만 나열합니다. Fedora는 다운로드 페이지의 한 줄 명령으로 설치할 수 있으며, 웹사이트 홈페이지는 App Store 버전을 출시 예정으로 표시합니다. 공개된 릴리스 노트는 찾지 못했습니다.',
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
        note: 'Windows와 Linux에서 그래픽 카드는 선택 사항입니다. 무료 계정이 필요하며, 한 번 로그인하면 앱과 로컬 모델은 오프라인에서 작동합니다. 웹 검색, 브라우저, 호스팅 모델은 연결이 필요합니다. 약관상 최소 연령은 18세입니다. 설치 안내는 Apple Silicon에서 macOS 11 이상과 모델당 수 GB의 디스크 공간을 요구합니다.',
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
        note: '2026년 12월 22일에 [zero1llm.ai/pricing](https://www.zero1llm.ai/pricing)에서 읽었으며 가격은 미국 달러이고 바뀔 수 있습니다. [환불 정책](https://www.zero1llm.ai/refunds)에 따르면 결제 한 번으로 30일을 이용하며 자동 갱신은 없고, 시작된 플랜은 이중 결제나 금액 오류를 제외하면 환불되지 않습니다. Pro에는 Kimi K3, GLM 5.3, DeepSeek V4 Flash 같은 호스팅 오픈 모델이 나열되어 있으며 목록은 늘어난다고 합니다. 내 컴퓨터의 모델은 사용 한도가 없습니다. 개인 키나 클라우드 계정을 쓰면 해당 제공업체가 직접 청구합니다.',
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
            whyItMatters: '위 요구 사항과 메모리·운영체제를 비교하세요. 다운로드 페이지는 Intel Mac을 아직 지원하지 않는다고 밝힙니다.',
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
          '**아래 항목은 모두 웹사이트와 도움말 페이지에서 확인한 내용입니다.**',
        ],
        items: [
          '**웹 검색.** DuckDuckGo, Brave, Bing 또는 자체 SearXNG 서버로 출처와 함께 답합니다.',
          '**브라우저 제어.** AI는 사이트별로 허용한 곳에서만 브라우저를 씁니다. Windows와 macOS에서 지원하며 Linux는 아직 지원하지 않습니다.',
          '**파일·데이터·차트.** 문서를 근거로 페이지를 표시해 답하고, 스프레드시트를 차트로 분석하며 PDF, Word, Excel, PowerPoint 파일을 만듭니다.',
          '**이미지·영상·음성.** 이미지와 짧은 영상 생성, 오프라인 음성 입력이 안내되어 있으며 Linux 이미지 생성은 Ubuntu 24.04 이상이 필요합니다.',
          '**메모리·프로젝트·커넥터.** 저장된 기억을 보고 편집하며, 프로젝트 폴더에서 변경 사항을 검토하고, MCP로 GitHub 같은 서비스를 연결합니다.',
          '**클라우드 모델(유료 플랜).** 호스팅 오픈 모델 또는 개인 키·클라우드를 통한 OpenAI, Anthropic, Gemini, OpenRouter 등.',
          '**Android 앱.** Play 등록 정보에 따르면 휴대폰에서 모델을 실행하고 Mac이나 PC에 연결하며 대화를 동기화합니다.',
          '**로컬 API와 명령줄.** 내 컴퓨터의 프로그램이 47820번 포트의 OpenAI 또는 Anthropic 형식 로컬 주소로 내 모델을 사용할 수 있습니다. 설정 절차에 따르면 설정에서 직접 시작하며 모든 요청에 키가 필요합니다. z1llm에는 Node.js 20 이상이 필요하며, [도움말 페이지](https://www.zero1llm.ai/docs/local-api)에 따르면 macOS와 Linux에서는 로컬 API가 포함된 플랜에서 z1llm serve로 앱 없이 모델을 제공할 수 있습니다. 어느 플랜에 포함되는지는 해당 페이지에 나와 있지 않습니다.',
          '**회의 노트.** 앱이 내 컴퓨터에서 통화를 녹음하며(봇이 참여하지 않음) 전사본, 요약, 할 일을 만듭니다. [회의 페이지](https://www.zero1llm.ai/docs/meetings)에는 영어, 스페인어, 프랑스어, 독일어, 포르투갈어, 이탈리아어, 힌디어, 중국어, 일본어, 한국어, 아랍어가 나열되며 영어 외에는 모두 베타입니다.',
          '**지식 베이스.** [개인정보 및 보안 도움말 페이지](https://www.zero1llm.ai/docs/privacy)에 따르면 "로컬 모델 전용"으로 표시한 데이터셋은 클라우드 모델로 전송되지 않습니다. 표시가 없는 데이터셋이 어떻게 처리되는지는 해당 페이지에 나와 있지 않습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 네트워크 사용',
        content: [
          '**제작사는 로컬 모델, 채팅, 기억, 파일이 기기에 남는다고 밝힙니다.** 웹 검색과 허용한 페이지는 컴퓨터에서 검색 엔진과 해당 사이트로 직접 전송되며 API 키는 운영체제 키체인에 저장됩니다.',
          '[개인정보 처리방침](https://www.zero1llm.ai/privacy)(2026년 11월 13일 시행, 2026년 12월 21일 최종 수정)에 따르면 호스팅 모델에 보내는 메시지는 제작사 서버를 거쳐 미국의 DeepInfra, Fireworks AI, OpenRouter로 전달됩니다. 방침은 제작사가 이 메시지의 내용을 저장하거나 기록하지 않고 사용 횟수만 기록한다고 밝히며, 세 제공업체가 보관하는 내용은 이 설명에 포함되지 않습니다. 휴대폰과 컴퓨터 간 메시지도 제작사 서버가 중계하며 응답이 끝난 뒤 2분, 컴퓨터가 가져가지 않으면 15분 뒤, 늦어도 3시간 안에 삭제됩니다. 광고 추적기, 제3자 분석 도구, 충돌 보고는 사용하지 않는다고 명시합니다.',
          '방침은 회사를 GDPR상의 관리자이자 인도 디지털 개인정보 보호법(DPDP)상의 Data Fiduciary로 규정하고, 주요 서버는 인도(Google Cloud 뭄바이 리전)에 두며 일부 제공업체는 미국에서 데이터를 처리한다고 밝힙니다. EEA에서의 이전에는 유럽연합 집행위원회의 표준계약조항을 적용합니다. 이름과 이메일 주소 같은 계정 정보를 나열하는 반면 Google Play의 데이터 보안 항목에는 개발자 신고로 수집되는 데이터도 제3자와 공유되는 데이터도 없다고 표시되어 있으니 결정하기 전에 둘 다 확인하십시오. 회의의 경우 도움말 페이지에 따르면 클라우드 전사나 클라우드 노트 모델을 켜지 않는 한 녹음과 노트는 내 컴퓨터에 남으며, 참가자에게 알리고 법적으로 필요한 동의를 받는 일은 [약관](https://www.zero1llm.ai/terms)상 사용자의 몫입니다.',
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
          '**소스 코드.** 데스크톱 앱의 저장소 링크가 없습니다. 명령줄 도구 z1llm의 npm 패키지는 MIT 라이선스를 표기하지만, 거기에 적힌 저장소는 2026년 12월 22일에 "찾을 수 없음"으로 응답해 개인정보 관련 설명을 코드로 확인할 수 없습니다.',
          '**운영 이력.** 새 제품입니다. 제작사의 소개 글 날짜는 2026년 10월 7일이며, Google Play 등록 정보에는 2026년 12월 22일에 다운로드 10회 이상으로 표시되었습니다.',
          '**릴리스 노트.** 공개된 변경 기록을 찾지 못해 데스크톱 0.4.0까지의 변경 내용은 문서화되어 있지 않습니다. 날짜를 확인할 수 있는 것은 npm 레지스트리의 명령줄 도구 릴리스뿐입니다(0.2.7은 2026년 12월 15일).',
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
            '핵심 차이': '모델 탐색기와 내려받은 모델용 로컬 서버',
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
        note: '경쟁 제품 항목은 PromptQuorum 디렉터리의 각 앱 등록 정보를 따르며, Jan의 라이선스는 Apache 2.0 변형으로, Msty는 비공개 소스로 표기합니다. 자세한 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오.',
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
          {
            q: 'Zero1LLM을 데스크톱 앱 없이, 예를 들어 서버에서 실행할 수 있습니까?',
            a: '도움말 페이지에 따르면 macOS와 Linux에서는 로컬 API가 포함된 플랜(어느 플랜인지는 명시되어 있지 않음)에서 z1llm serve로 앱 없이 모델을 실행할 수 있으며 Windows는 아직 지원하지 않습니다. Node.js 20 이상이 필요하고, 해당 페이지는 명령줄 도구 0.2.0에서 추가된 기능이며 macOS에서 가장 많이 시험되었다고 설명합니다.',
          },
          {
            q: 'Zero1LLM으로 회의를 녹음하고 요약할 수 있습니까?',
            a: '도움말 페이지에 따르면 가능합니다. 내 컴퓨터에서 봇 없이 녹음한 뒤 전사본, 요약, 할 일을 만듭니다. 회의 언어는 영어, 스페인어, 프랑스어, 독일어, 포르투갈어, 이탈리아어, 힌디어, 중국어, 일본어, 한국어, 아랍어이며 영어 외에는 모두 베타입니다. 참가자에게 알리고 법적으로 필요한 동의를 받는 일은 약관상 사용자의 몫입니다.',
          },
          {
            q: 'Zero1LLM은 계정 데이터를 어디에 보관합니까?',
            a: '개인정보 처리방침에 따르면 주요 서버는 인도(Google Cloud 뭄바이 리전)에 있고 일부 제공업체는 미국에서 데이터를 처리하며, EEA에서의 이전에는 표준계약조항을 적용합니다. 로컬 모델과의 채팅은 기기에 남는다고 제작사는 밝힙니다.',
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
          '[Zero1LLM 웹사이트](https://www.zero1llm.ai/)와 [다운로드 페이지](https://www.zero1llm.ai/download): 버전, 설치 파일, 요구 사항(2026년 12월 22일에 읽음).',
          '[설치 안내](https://www.zero1llm.ai/docs/install): 지원 시스템, 서명, 업데이트.',
          '[요금](https://www.zero1llm.ai/pricing)과 [환불 정책](https://www.zero1llm.ai/refunds): 플랜과 결제 조건.',
          '[개인정보 처리방침](https://www.zero1llm.ai/privacy)과 [약관](https://www.zero1llm.ai/terms): 데이터 흐름, 라이선스, 회사 정보.',
          '[Google Play 등록 정보](https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm): Android 기능과 업데이트 날짜.',
          '도움말 페이지 [로컬 API](https://www.zero1llm.ai/docs/local-api), [명령줄](https://www.zero1llm.ai/docs/command-line), [앱 없이 사용](https://www.zero1llm.ai/docs/without-the-app), [회의](https://www.zero1llm.ai/docs/meetings), [회의 개인정보](https://www.zero1llm.ai/docs/meeting-privacy), [개인정보 및 보안](https://www.zero1llm.ai/docs/privacy): 개발자 기능, 회의, 데이터 흐름(2026년 12월 22일에 읽음).',
          '[npm 레지스트리의 z1llm](https://registry.npmjs.org/z1llm): 명령줄 도구의 버전, 라이선스, 릴리스 날짜.',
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
