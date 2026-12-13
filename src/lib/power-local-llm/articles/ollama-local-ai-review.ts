// Ollama Local AI Review (app renamed on Google Play to "AI Workspace: LLM & Terminal", package com.llmproxy)
// Slug: ollama-local-ai-review
// Companion to: pocketpal-ai-review, layla-review, maid-review, rikkahub-review, litellm-review,
// local-ai-on-android-guide, best-local-llm-apps-android-2026
// Sources: Google Play listing, developer privacy policy and website, Ollama docs; no hands-on testing.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-02',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ollama-local-ai-review-hero-en.webp',
    title: 'Ollama Local AI Review: Now AI Workspace, LLM & Terminal',
    seoTitle: 'Ollama Local AI Review: Now AI Workspace for Android',
    intro: 'Ollama Local AI, an independent third-party Android app, is now listed on Google Play as [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy) (same package, com.llmproxy, developer FreeRouter Team). It is not the Ollama software and is not made by the Ollama project. The current listing describes a client for your own Ollama servers and cloud AI providers, a LAN router and proxy, MCP and agents, a Linux terminal and an app builder. This review rests on the Google Play listing, the developer\'s privacy policy and the developer\'s website, read on 13 December 2026. PromptQuorum has not tested the app.',
    metaDescription: 'Ollama Local AI is now AI Workspace: LLM & Terminal, an Android app for Ollama servers and cloud AI. Features, price, privacy and Ollama on Android.',
    twitterDescription: 'Ollama Local AI was renamed AI Workspace: LLM & Terminal. What the Android app does now, what it costs, what its privacy policy says, and how to use Ollama on a phone.',
    audience: 'Android users and developers who want to reach their own Ollama server or cloud AI from a phone, or route desktop coding tools through it, and who need to know what the developer actually documents.',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ollama Local AI review',
    targetKeywords: [
      'ollama local ai android',
      'ollama android app',
      'ollama ai review',
      'ai workspace llm terminal',
      'ollama on android',
      'com.llmproxy',
      'freerouter team android app',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Ollama Local AI is now called AI Workspace: LLM & Terminal, an independent Android app by FreeRouter Team that connects to your own Ollama server or to cloud AI providers and can route requests for other devices on your LAN.** It is not the Ollama project\'s app. The listing says that connecting to an Ollama server or an external API does not run the model on your phone. No license or source code is published, so treat it as an unaudited utility.',
    quickAnswerTop: {
      en: {
        question: 'Is Ollama Local AI the official Ollama app for Android?',
        answer: 'No. It is an independent third-party app, now listed as AI Workspace: LLM & Terminal, and its listing disclaims any affiliation with or endorsement by Ollama. Ollama publishes its own software for macOS, Windows, Linux and Docker; its README lists no Android app.',
        bullets: [
          'Renamed: the same Google Play package, com.llmproxy, is now AI Workspace: LLM & Terminal.',
          'Connects to your own Ollama server or cloud AI, and can route requests for other devices on your Wi-Fi.',
          'Android only; free tier with ads, in-app purchases listed at $14.99 to $29.99 per item (13 December 2026).',
          'Google Play on 13 December 2026: 50K+ downloads, 4.5 from 561 reviews, latest release 28 November 2026.',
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
        label: 'What Is It?',
        anchor: 'what-is-ollama-local-ai',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Quick Start',
        anchor: 'getting-started',
      },
      {
        label: 'Features in the Listing',
        anchor: 'key-features',
      },
      {
        label: 'Privacy and Data Safety',
        anchor: 'privacy',
      },
      {
        label: 'Trade-Offs',
        anchor: 'tradeoffs',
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
        label: 'Using Ollama on Android',
        anchor: 'ollama-on-android',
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
            text: 'Ollama Local AI, now AI Workspace: LLM & Terminal, is a third-party Android app by FreeRouter Team that works with your own Ollama server and cloud AI, and it is not affiliated with Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'You install it on an Android phone, add your Ollama server address or a cloud API key, and chat. If you start its local proxy, other devices on your network can send their requests through the phone. With an Ollama server or cloud provider, that machine does the computing, not the phone.',
          },
        ],
        items: [
          'Name and maker: [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy), formerly Ollama Local AI, by FreeRouter Team (category Productivity), with a [developer website](https://shannsingh.com).',
          'Latest update: 28 November 2026, version 1.74 as shown by Google Play.',
          'Price: free tier with ads; in-app purchases listed at $14.99 to $29.99 per item in the US store on 13 December 2026.',
          'Main jobs: client for self-hosted Ollama and cloud AI, LAN router and proxy, MCP tools, Linux terminal and app builder.',
          'Store signals on 13 December 2026: 50K+ downloads and 4.5 stars from 561 reviews.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Entity warning: the old name contained "Ollama", but this app is independent. It is not made by, affiliated with, sponsored by or endorsed by the [Ollama project](https://ollama.com). It can connect to Ollama servers; it is not the Ollama software.',
          },
          {
            type: 'note',
            text: 'PromptQuorum has not tested or benchmarked the app. Features below are the developer\'s own statements.',
          },
        ],
      },
      overview: {
        id: 'what-is-ollama-local-ai',
        title: 'What Is Ollama Local AI (Now AI Workspace)?',
        content: [
          '**AI Workspace: LLM & Terminal is an Android client and router for self-hosted and cloud AI.** Its [Google Play listing](https://play.google.com/store/apps/details?id=com.llmproxy) describes connections to Ollama servers over LAN or remote endpoints, cloud AI providers managed in one dashboard, and a local proxy that routes requests across them for other devices on your network.',
          'On running models on the phone itself, the two documents say different amounts. The developer\'s [privacy policy](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama) mentions downloaded GGUF models kept in the app\'s private storage. The current store description does not explain which engine runs them or which models fit a given phone.',
          'Three terms are used strictly here: **Ollama** is the separate open-source project; **AI Workspace** (formerly Ollama Local AI) is the Android app reviewed here; an **Ollama server** is an Ollama installation you run yourself.',
        ],
        note: 'The developer also publishes a separate app, [Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde), which its listing describes as running GGUF models on the phone with llama.cpp. It is a different product with its own package.',
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The listing links one download channel, Google Play; it names no iOS or desktop build and no GitHub release.**',
        ],
        columns: [
          'Platform',
          'Where to get it',
        ],
        rows: [
          {
            Platform: 'Android',
            'Where to get it': '[Google Play](https://play.google.com/store/apps/details?id=com.llmproxy)',
          },
          {
            Platform: 'iOS / desktop',
            'Where to get it': 'Not offered in the listing',
          },
        ],
        note: 'Google Play shows version 1.74 with a release date of 28 November 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Quick Start From the Listing',
        content: [
          '**The developer\'s quick start begins with adding a provider and ends with the LAN proxy.** PromptQuorum has not run these steps.',
        ],
        numberedItems: [
          {
            title: 'Add providers',
            whyItMatters: 'Enter your self-hosted Ollama server address or set up a cloud AI provider with its key.',
          },
          {
            title: 'Set routing and limits',
            whyItMatters: 'Set requests-per-minute and tokens-per-minute limits, and optionally turn on Auto-Switch failover or Orchestrator Mode.',
          },
          {
            title: 'Customize the workspace',
            whyItMatters: 'Enable MCP tools, set up memory and agent rules, or pick a built-in prompt mode.',
          },
          {
            title: 'Start the LAN proxy',
            whyItMatters: 'Open the WebUI from another device, or point a desktop IDE at the app\'s network router.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features in the Listing',
        content: [
          '**Every item comes from the developer\'s current Play description; none has been independently tested.**',
        ],
        items: [
          '**LAN router and proxy.** Routes requests across your configured cloud and self-hosted providers.',
          '**Auto-Switch and Orchestrator Mode.** Falls back to another provider when a quota is reached, and coordinates multi-step tasks.',
          '**Cross-device WebUI.** The chat interface opens in a browser on a phone, tablet or computer in the same network.',
          '**Request logs and limits.** Visual API logs plus RPM and TPM caps.',
          '**MCP, agents, memory and rules.** External tools via Model Context Protocol, with persistent rules.',
          '**App builder and terminal.** Build and preview web projects, and run Linux tools on the phone.',
          '**Ollama client.** Chat and build with models on your own Ollama servers.',
          '**Not included.** The listing says local-model image generation is not supported.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Data Safety',
        content: [
          '**The Google Play Data safety section says no data is collected or shared, while the developer\'s privacy policy describes analytics, crash reporting and ads.** The section also says data is encrypted in transit and cannot be deleted on request.',
          'The [privacy policy](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama), dated 26 November 2026, says API keys are stored on the device with AES-256, chats stay in a local database, and Android cloud backup is off. It also lists Firebase analytics and crash reports, ads in the free tier through Google AdMob and Meta Audience Network (which may process the advertising ID and IP address), TikTok install attribution and optional Google sign-in.',
          'Where your prompt goes depends on the route. With an external or self-hosted provider, prompts and attachments are sent from the phone to that provider under its own terms.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No public source code was identified, so these statements cannot be checked against code. Verify the behavior yourself before using confidential data.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: [
          'Benefit',
          'What it means in real use',
          'Limitation / caveat',
        ],
        rows: [
          {
            Benefit: 'Many backends in one app',
            'What it means in real use': 'Ollama servers and cloud keys are managed in one dashboard.',
            'Limitation / caveat': 'Cloud requests leave your network and follow that provider\'s terms.',
          },
          {
            Benefit: 'Phone as router',
            'What it means in real use': 'Desktop tools on the LAN can send requests through the phone.',
            'Limitation / caveat': 'The phone must stay on and reachable on the same network.',
          },
          {
            Benefit: 'Terminal and app builder',
            'What it means in real use': 'Small web projects can be built and previewed on the phone.',
            'Limitation / caveat': 'Not tested by PromptQuorum; no performance figures are published.',
          },
          {
            Benefit: 'Free tier',
            'What it means in real use': 'You can try it before paying.',
            'Limitation / caveat': 'The free tier shows ads; paid items have a separate price.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who already run Ollama at home** and want to reach it from an Android phone.',
          '**Developers who juggle several AI providers** and want limits and failover in one place.',
          '**Tinkerers who want a terminal and app preview on the phone** and accept an unaudited app with no published source.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**License and source code.** Neither the listing nor the privacy policy states a license or links a public repository.',
          '**On-device performance.** No minimum RAM, engine details or speed figures are published for local models.',
          '**Endpoint paths.** The current description does not list the API paths the proxy exposes.',
          '**What each purchase unlocks.** Google Play shows a price range and the release notes mention Pro plans, but no feature split.',
          '**Audit of the privacy statements.** The Data safety form and the privacy policy are developer declarations.',
          '**iOS and desktop.** The app is Android only.',
        ],
      },
      ollamaOnAndroid: {
        id: 'ollama-on-android',
        title: 'How to Use Ollama on an Android Phone',
        content: [
          '**There are three routes: connect a phone client to Ollama on your computer, run Ollama inside Termux, or use an app that runs GGUF models itself.** The first keeps the heavy work on the computer.',
          'For the first route, Ollama listens only on the computer itself by default. The [Ollama FAQ](https://docs.ollama.com/faq) explains how to set `OLLAMA_HOST` to `0.0.0.0:11434` so other devices can connect. The [local API needs no authentication](https://docs.ollama.com/api/authentication), so do this only on a network you trust and never forward the port to the internet.',
          'Termux ships an [ollama package](https://github.com/termux/termux-packages/tree/master/packages/ollama) in its official repository. An open-source client-only alternative is [Ollama App by JHubi1](https://github.com/JHubi1/ollama-app) (Apache-2.0); its latest tagged release, 1.2.0, dates from 14 September 2024.',
        ],
        columns: [
          'Route',
          'Where the model runs',
          'What you need',
        ],
        rows: [
          {
            Route: 'Client app plus computer',
            'Where the model runs': 'On your computer',
            'What you need': 'Ollama on the computer, same network, and a client such as AI Workspace',
          },
          {
            Route: 'Ollama in Termux',
            'Where the model runs': 'On the phone',
            'What you need': 'Termux, then `pkg install ollama` and `ollama serve`',
          },
          {
            Route: 'On-device GGUF app',
            'Where the model runs': 'On the phone',
            'What you need': 'An app such as PocketPal AI and enough free RAM and storage',
          },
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
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'Android, iOS',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source on-device chat client',
          },
          {
            App: '[Maid](/power-local-llm/maid-review)',
            Platforms: 'Android, iOS',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source app for local GGUF or remote providers',
          },
          {
            App: '[RikkaHub](/power-local-llm/rikkahub-review)',
            Platforms: 'Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Multi-provider chat client',
          },
          {
            App: '[Layla](/power-local-llm/layla-review)',
            Platforms: 'Android, iOS',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Companion and roleplay focus with an optional cloud mode',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s price and license on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Ollama Local AI made by the Ollama team?',
            a: 'No. The app, now called AI Workspace: LLM & Terminal, states that it is independent and not affiliated with or endorsed by Ollama. It can connect to an Ollama server that you run.',
          },
          {
            q: 'Why can\'t I find Ollama Local AI on Google Play?',
            a: 'The listing was renamed to AI Workspace: LLM & Terminal. The package ID is still com.llmproxy and the developer is still listed as FreeRouter Team.',
          },
          {
            q: 'Who makes it, and is there a website?',
            a: 'Google Play lists FreeRouter Team, with a support email, a German contact address and the website shannsingh.com. That developer is not the maker of Ollama.',
          },
          {
            q: 'Does it work on iPhone or desktop?',
            a: 'Not according to the listing: it offers an Android app only. Other devices on your network can open its WebUI in a browser.',
          },
          {
            q: 'Does it run models on the phone?',
            a: 'The privacy policy mentions downloaded GGUF models, but the store description gives no engine or model details. Ollama and cloud requests run on the server or provider, not the phone.',
          },
          {
            q: 'Can I use it with a desktop IDE?',
            a: 'The listing says you can connect a desktop IDE on the local network to the app\'s router. PromptQuorum has not tested this.',
          },
          {
            q: 'Does my data stay on the phone?',
            a: 'Keys and chats are stored on the device according to the privacy policy. Prompts go to whichever provider you use, and the policy also describes analytics, crash reports and ads.',
          },
          {
            q: 'Is it open source?',
            a: 'No license or public source repository was found, so PromptQuorum cannot call it open source.',
          },
          {
            q: 'How much does it cost?',
            a: 'It is free to install with ads. On 13 December 2026 the US listing showed in-app purchases from $14.99 to $29.99 per item. Check the price in your store before buying.',
          },
          {
            q: 'What is Ollama?',
            a: 'Ollama is a separate open-source project for running language models on your own computer, with builds for macOS, Windows, Linux and Docker. This app is a third-party client that can connect to it.',
          },
          {
            q: 'How do I use Ollama from an Android phone?',
            a: 'Run Ollama on your computer, allow network access with OLLAMA_HOST, and enter the computer\'s address and port 11434 in a client app. Alternatively, install Ollama inside Termux.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Ollama Local AI has become a broader tool under a new name. AI Workspace: LLM & Terminal is worth a look if you want one Android app for your own Ollama server and several cloud providers, with routing, limits, MCP and a terminal. Google Play showed 50K+ downloads, a 4.5 rating and an update on 28 November 2026. Against that, no license or source is published, PromptQuorum has not tested it, and the privacy policy describes analytics and ads that the Data safety section does not mention. If you need auditable code or iOS support, start with [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Maid](/power-local-llm/maid-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[AI Workspace: LLM & Terminal on Google Play](https://play.google.com/store/apps/details?id=com.llmproxy): description, developer, version, update date, price range, ratings, Data safety.',
          '[Developer privacy policy](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama): storage, permissions, analytics, ads and third-party providers.',
          '[Developer website](https://shannsingh.com) and [Llama.cpp Local AI LLM listing](https://play.google.com/store/apps/details?id=com.llamaappde).',
          '[Ollama README](https://github.com/ollama/ollama), [FAQ](https://docs.ollama.com/faq) and [API authentication](https://docs.ollama.com/api/authentication).',
          '[Termux ollama package](https://github.com/termux/termux-packages/tree/master/packages/ollama) and [Ollama App](https://github.com/JHubi1/ollama-app).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local AI on Android guide](/power-local-llm/local-ai-on-android-guide): the ways to run local AI on a phone.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review): open-source on-device chat for Android and iOS.',
          '[Maid Review](/power-local-llm/maid-review): open-source app for local GGUF or remote providers.',
          '[RikkaHub Review](/power-local-llm/rikkahub-review): a multi-provider Android client.',
          '[LiteLLM Review](/power-local-llm/litellm-review): the server-side route to one endpoint.',
          '[Best Local LLM Apps for Android in 2026](/power-local-llm/best-local-llm-apps-android-2026): the broader Android roundup.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollama Local AI Review: Now AI Workspace, LLM & Terminal',
      description: 'Ollama Local AI is now AI Workspace: LLM & Terminal, an Android app for Ollama servers and cloud AI. Features, price, privacy and Ollama on Android.',
      url: 'https://www.promptquorum.com/power-local-llm/ollama-local-ai-review',
      inLanguage: 'en',
      datePublished: '2026-10-02',
      dateModified: '2026-12-13',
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
        audienceType: 'Android users and developers evaluating a client and router for self-hosted and cloud AI',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'AI Workspace: LLM & Terminal',
        },
        {
          '@type': 'Thing',
          name: 'Ollama Local AI',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'OpenAI-compatible API',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/ollama-local-ai-review',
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
          name: 'Ollama Local AI Review',
          item: 'https://www.promptquorum.com/power-local-llm/ollama-local-ai-review',
        },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-02',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ollama-local-ai-review-hero-de.webp',
    title: 'Ollama Local AI Test: heißt jetzt AI Workspace, LLM & Terminal',
    seoTitle: 'Ollama Local AI Test: jetzt AI Workspace für Android',
    intro: 'Ollama Local AI, eine unabhängige Android-App eines Drittanbieters, steht bei Google Play inzwischen als [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy) (gleiches Paket com.llmproxy, Entwickler FreeRouter Team). Sie ist nicht die Ollama-Software und stammt nicht vom Ollama-Projekt. Der aktuelle Eintrag beschreibt einen Client für eigene Ollama-Server und Cloud-KI, einen LAN-Router mit Proxy, MCP und Agenten, ein Linux-Terminal und einen App-Builder. Grundlage sind der Play-Eintrag, die Datenschutzerklärung und die Website des Entwicklers, gelesen am 13. Dezember 2026. PromptQuorum hat die App nicht getestet.',
    metaDescription: 'Ollama Local AI heißt jetzt AI Workspace: LLM & Terminal, eine Android-App für Ollama-Server und Cloud-KI. Funktionen, Preis, Datenschutz und Ollama.',
    twitterDescription: 'Ollama Local AI wurde in AI Workspace: LLM & Terminal umbenannt. Was die Android-App heute kann, was sie kostet und wie man Ollama am Smartphone nutzt.',
    audience: 'Android-Nutzer und Entwickler, die vom Smartphone aus den eigenen Ollama-Server oder Cloud-KI erreichen wollen und wissen möchten, was der Entwickler tatsächlich dokumentiert.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ollama Local AI Test',
    targetKeywords: [
      'ollama android',
      'ollama erfahrungen',
      'ollama test',
      'ollama android app',
      'ollama app android',
      'ai workspace llm terminal',
      'com.llmproxy',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Ollama Local AI heißt jetzt AI Workspace: LLM & Terminal, eine unabhängige Android-App von FreeRouter Team, die sich mit Ihrem eigenen Ollama-Server oder mit Cloud-KI verbindet und Anfragen anderer Geräte im LAN weiterleiten kann.** Es ist nicht die App des Ollama-Projekts. Laut Eintrag läuft das Modell bei einem Ollama-Server oder externen Dienst nicht auf dem Smartphone. Lizenz und Quellcode sind nicht veröffentlicht; behandeln Sie die App als ungeprüft.',
    quickAnswerTop: {
      de: {
        question: 'Ist Ollama Local AI die offizielle Ollama-App für Android?',
        answer: 'Nein. Es ist eine unabhängige App, die jetzt AI Workspace: LLM & Terminal heißt; laut Eintrag ist sie weder mit Ollama verbunden noch von Ollama unterstützt. Ollama selbst veröffentlicht Software für macOS, Windows, Linux und Docker; die README nennt keine Android-App.',
        bullets: [
          'Umbenannt: Dasselbe Play-Paket com.llmproxy heißt nun AI Workspace: LLM & Terminal.',
          'Verbindet sich mit eigenem Ollama-Server oder Cloud-KI und leitet Anfragen im WLAN weiter.',
          'Nur Android; Gratisversion mit Werbung, In-App-Käufe 14,99 € bis 32,99 € pro Artikel (13. Dezember 2026).',
          'Google Play am 13. Dezember 2026: 50K+ Downloads, 4,5 bei 561 Rezensionen, Update vom 28. November 2026.',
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
        label: 'Was ist die App?',
        anchor: 'what-is-ollama-local-ai',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Schnellstart',
        anchor: 'getting-started',
      },
      {
        label: 'Funktionen laut Eintrag',
        anchor: 'key-features',
      },
      {
        label: 'Datenschutz und Datensicherheit',
        anchor: 'privacy',
      },
      {
        label: 'Abwägungen',
        anchor: 'tradeoffs',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was offen bleibt',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Ollama auf Android nutzen',
        anchor: 'ollama-on-android',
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
            text: 'Ollama Local AI, jetzt AI Workspace: LLM & Terminal, ist eine Android-App von FreeRouter Team für eigene Ollama-Server und Cloud-KI und nicht mit Ollama verbunden.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, tragen die Adresse Ihres Ollama-Servers oder einen Cloud-API-Schlüssel ein und chatten. Starten Sie den lokalen Proxy, können andere Geräte im Netzwerk ihre Anfragen über das Smartphone schicken. Gerechnet wird dann beim Server oder Anbieter, nicht auf dem Smartphone.',
          },
        ],
        items: [
          'Name und Anbieter: [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy), früher Ollama Local AI, von FreeRouter Team (Kategorie Produktivität), mit [Entwickler-Website](https://shannsingh.com).',
          'Letztes Update: 28. November 2026, Version 1.74 laut Google Play.',
          'Preis: Gratisversion mit Werbung; In-App-Käufe von 14,99 € bis 32,99 € pro Artikel im deutschen Store (13. Dezember 2026).',
          'Kernaufgaben: Client für eigene Ollama-Server und Cloud-KI, LAN-Router mit Proxy, MCP, Linux-Terminal, App-Builder.',
          'Store-Werte am 13. Dezember 2026: 50K+ Downloads und 4,5 Sterne aus 561 Rezensionen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Verwechslungsgefahr: Der alte Name enthielt „Ollama“, die App ist aber unabhängig. Sie wird nicht vom [Ollama-Projekt](https://ollama.com) entwickelt, gesponsert oder unterstützt. Sie kann sich mit Ollama-Servern verbinden, ist aber nicht die Ollama-Software.',
          },
          {
            type: 'note',
            text: 'PromptQuorum hat die App weder getestet noch gemessen. Die folgenden Funktionen sind Angaben des Entwicklers.',
          },
        ],
      },
      overview: {
        id: 'what-is-ollama-local-ai',
        title: 'Was ist Ollama Local AI (jetzt AI Workspace)?',
        content: [
          '**AI Workspace: LLM & Terminal ist ein Android-Client und Router für selbst betriebene und Cloud-KI.** Der [Play-Eintrag](https://play.google.com/store/apps/details?id=com.llmproxy) beschreibt Verbindungen zu Ollama-Servern im LAN oder entfernt, mehrere Cloud-Anbieter in einer Oberfläche und einen lokalen Proxy, der Anfragen anderer Geräte verteilt.',
          'Zum Ausführen von Modellen auf dem Smartphone sagen die Dokumente unterschiedlich viel. Die [Datenschutzerklärung](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama) erwähnt heruntergeladene GGUF-Modelle im privaten App-Speicher. Die aktuelle Store-Beschreibung erklärt nicht, welche Engine sie ausführt und welche Modelle auf welches Gerät passen.',
          'Drei Begriffe werden hier streng getrennt: **Ollama** ist das eigenständige Open-Source-Projekt, **AI Workspace** (früher Ollama Local AI) die hier besprochene App, ein **Ollama-Server** eine von Ihnen betriebene Ollama-Installation.',
        ],
        note: 'Der Entwickler bietet außerdem die separate App [Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde) an, die laut Eintrag GGUF-Modelle mit llama.cpp auf dem Gerät ausführt. Sie ist ein eigenes Produkt mit eigenem Paket.',
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Der Eintrag nennt nur einen Bezugsweg, Google Play; weder iOS- noch Desktop-Version oder GitHub-Release.**',
        ],
        columns: [
          'Plattform',
          'Bezugsquelle',
        ],
        rows: [
          {
            Plattform: 'Android',
            Bezugsquelle: '[Google Play](https://play.google.com/store/apps/details?id=com.llmproxy)',
          },
          {
            Plattform: 'iOS / Desktop',
            Bezugsquelle: 'Laut Eintrag nicht angeboten',
          },
        ],
        note: 'Google Play zeigte Version 1.74 mit Stand 28. November 2026, gelesen am 13. Dezember 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Schnellstart laut Eintrag',
        content: [
          '**Der Schnellstart des Entwicklers beginnt beim Anbieter und endet beim LAN-Proxy.** PromptQuorum hat diese Schritte nicht ausgeführt.',
        ],
        numberedItems: [
          {
            title: 'Anbieter hinzufügen',
            whyItMatters: 'Adresse Ihres Ollama-Servers eintragen oder einen Cloud-Anbieter mit Schlüssel einrichten.',
          },
          {
            title: 'Routing und Limits setzen',
            whyItMatters: 'Grenzen für Anfragen und Tokens pro Minute festlegen und bei Bedarf Auto-Switch oder Orchestrator-Modus aktivieren.',
          },
          {
            title: 'Arbeitsbereich anpassen',
            whyItMatters: 'MCP-Werkzeuge, Memory und Agentenregeln einrichten oder einen Prompt-Modus wählen.',
          },
          {
            title: 'LAN-Proxy starten',
            whyItMatters: 'Die WebUI von einem anderen Gerät öffnen oder eine Desktop-IDE auf den Netzwerk-Router richten.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Eintrag',
        content: [
          '**Alle Punkte stammen aus der aktuellen Play-Beschreibung; keiner wurde unabhängig geprüft.**',
        ],
        items: [
          '**LAN-Router und Proxy.** Verteilt Anfragen auf konfigurierte Cloud- und eigene Anbieter.',
          '**Auto-Switch und Orchestrator-Modus.** Wechselt bei erschöpftem Kontingent den Anbieter und koordiniert mehrstufige Aufgaben.',
          '**Geräteübergreifende WebUI.** Chat im Browser von Smartphone, Tablet oder Rechner im selben Netz.',
          '**Protokolle und Limits.** Visuelle API-Logs sowie RPM- und TPM-Grenzen.',
          '**MCP, Agenten, Memory, Regeln.** Externe Werkzeuge über Model Context Protocol und dauerhafte Regeln.',
          '**App-Builder und Terminal.** Web-Projekte bauen und ansehen, Linux-Werkzeuge auf dem Smartphone nutzen.',
          '**Ollama-Client.** Mit Modellen auf Ihren Ollama-Servern chatten und entwickeln.',
          '**Nicht enthalten.** Laut Eintrag keine Bildgenerierung mit lokalen Modellen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Datensicherheit',
        content: [
          '**Laut Abschnitt „Datensicherheit“ bei Google Play werden keine Daten erhoben oder geteilt, die Datenschutzerklärung beschreibt jedoch Analyse, Absturzberichte und Werbung.** Der Abschnitt nennt außerdem verschlüsselte Übertragung und keine Löschung auf Anfrage.',
          'Die [Datenschutzerklärung](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama) vom 26. November 2026 sagt: API-Schlüssel liegen mit AES-256 auf dem Gerät, Chats in einer lokalen Datenbank, das Android-Cloud-Backup ist aus. Sie nennt auch Firebase-Analyse und Absturzberichte, Werbung in der Gratisversion über Google AdMob und Meta Audience Network (die Werbe-ID und IP-Adresse verarbeiten können), TikTok-Installationsmessung und optional Google-Anmeldung.',
          'Wohin Ihr Prompt geht, hängt vom Weg ab. Bei externen oder eigenen Anbietern werden Prompts und Anhänge vom Smartphone dorthin gesendet und unterliegen deren Bedingungen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Es wurde kein öffentlicher Quellcode gefunden, die Angaben lassen sich also nicht am Code prüfen. Prüfen Sie das Verhalten selbst, bevor Sie vertrauliche Daten eingeben.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile und Grenzen',
        columns: [
          'Vorteil',
          'Im Alltag',
          'Grenze / Vorbehalt',
        ],
        rows: [
          {
            Vorteil: 'Viele Backends in einer App',
            'Im Alltag': 'Ollama-Server und Cloud-Schlüssel an einer Stelle.',
            'Grenze / Vorbehalt': 'Cloud-Anfragen verlassen Ihr Netz; es gelten die Anbieterregeln.',
          },
          {
            Vorteil: 'Smartphone als Router',
            'Im Alltag': 'Desktop-Tools im LAN senden Anfragen über das Telefon.',
            'Grenze / Vorbehalt': 'Das Telefon muss laufen und im selben Netz erreichbar sein.',
          },
          {
            Vorteil: 'Terminal und App-Builder',
            'Im Alltag': 'Kleine Web-Projekte lassen sich am Telefon bauen.',
            'Grenze / Vorbehalt': 'Von PromptQuorum nicht getestet; keine Leistungsangaben.',
          },
          {
            Vorteil: 'Gratisversion',
            'Im Alltag': 'Ausprobieren ohne Bezahlung.',
            'Grenze / Vorbehalt': 'Mit Werbung; Zusatzkäufe kosten extra.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Wer zu Hause schon Ollama betreibt** und es vom Android-Smartphone erreichen will.',
          '**Entwickler mit mehreren KI-Anbietern**, die Limits und Ausweichlogik bündeln möchten.',
          '**Bastler, die Terminal und App-Vorschau am Telefon wollen** und eine ungeprüfte App ohne veröffentlichten Quellcode akzeptieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was offen bleibt',
        items: [
          '**Lizenz und Quellcode.** Weder Eintrag noch Datenschutzerklärung nennen eine Lizenz oder ein öffentliches Repository.',
          '**Leistung auf dem Gerät.** Keine Angaben zu Mindest-RAM, Engine oder Tempo lokaler Modelle.',
          '**API-Pfade.** Die aktuelle Beschreibung nennt die Pfade des Proxys nicht.',
          '**Inhalt der Käufe.** Es gibt eine Preisspanne und Pro-Tarife, aber keine Funktionsaufteilung.',
          '**Prüfung der Datenschutzangaben.** Formular und Erklärung sind Selbstauskünfte des Entwicklers.',
          '**iOS und Desktop.** Die App gibt es nur für Android.',
        ],
      },
      ollamaOnAndroid: {
        id: 'ollama-on-android',
        title: 'Ollama auf dem Android-Smartphone nutzen',
        content: [
          '**Es gibt drei Wege: Client am Smartphone mit Ollama am Rechner, Ollama in Termux oder eine App, die GGUF-Modelle selbst ausführt.** Beim ersten rechnet der Computer.',
          'Beim ersten Weg lauscht Ollama standardmäßig nur auf dem Rechner selbst. Die [Ollama-FAQ](https://docs.ollama.com/faq) erklärt, wie `OLLAMA_HOST` auf `0.0.0.0:11434` gesetzt wird. Die [lokale API verlangt keine Anmeldung](https://docs.ollama.com/api/authentication): Tun Sie das nur in vertrauenswürdigen Netzen und leiten Sie den Port nie ins Internet weiter.',
          'Termux führt ein [Ollama-Paket](https://github.com/termux/termux-packages/tree/master/packages/ollama) im offiziellen Repository. Eine reine Open-Source-Client-Alternative ist [Ollama App von JHubi1](https://github.com/JHubi1/ollama-app) (Apache-2.0); das letzte getaggte Release 1.2.0 stammt vom 14. September 2024.',
        ],
        columns: [
          'Weg',
          'Wo das Modell läuft',
          'Was Sie brauchen',
        ],
        rows: [
          {
            Weg: 'Client-App plus Rechner',
            'Wo das Modell läuft': 'Auf dem Rechner',
            'Was Sie brauchen': 'Ollama am Rechner, gleiches Netz und ein Client wie AI Workspace',
          },
          {
            Weg: 'Ollama in Termux',
            'Wo das Modell läuft': 'Auf dem Smartphone',
            'Was Sie brauchen': 'Termux, dann `pkg install ollama` und `ollama serve`',
          },
          {
            Weg: 'GGUF-App auf dem Gerät',
            'Wo das Modell läuft': 'Auf dem Smartphone',
            'Was Sie brauchen': 'Eine App wie PocketPal AI sowie genug freier RAM und Speicher',
          },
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
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'Android, iOS',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Open-Source-Chat auf dem Gerät',
          },
          {
            App: '[Maid](/de/power-local-llm/maid-review)',
            Plattformen: 'Android, iOS',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Open-Source-App für lokale GGUF oder entfernte Anbieter',
          },
          {
            App: '[RikkaHub](/de/power-local-llm/rikkahub-review)',
            Plattformen: 'Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Chat-Client für mehrere Anbieter',
          },
          {
            App: '[Layla](/de/power-local-llm/layla-review)',
            Plattformen: 'Android, iOS',
            'Preis / Lizenz': 'Freemium / nicht offen',
            Hauptunterschied: 'Begleiter und Rollenspiel mit optionalem Cloud-Modus',
          },
        ],
        note: 'Angaben zu anderen Apps ändern sich oft; prüfen Sie Preis und Lizenz im jeweiligen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Stammt Ollama Local AI vom Ollama-Team?',
            a: 'Nein. Die App, jetzt AI Workspace: LLM & Terminal, ist laut eigener Angabe unabhängig und weder mit Ollama verbunden noch von Ollama unterstützt. Sie kann sich mit Ihrem Ollama-Server verbinden.',
          },
          {
            q: 'Warum finde ich Ollama Local AI nicht mehr bei Google Play?',
            a: 'Der Eintrag wurde in AI Workspace: LLM & Terminal umbenannt. Die Paket-ID bleibt com.llmproxy, als Entwickler steht weiter FreeRouter Team.',
          },
          {
            q: 'Wer steckt dahinter, und gibt es eine Website?',
            a: 'Google Play nennt FreeRouter Team mit Support-E-Mail, einer Kontaktadresse in Deutschland und der Website shannsingh.com. Es ist nicht der Hersteller von Ollama.',
          },
          {
            q: 'Läuft die App auf iPhone oder Desktop?',
            a: 'Laut Eintrag nicht, angeboten wird nur Android. Andere Geräte im Netz können die WebUI im Browser öffnen.',
          },
          {
            q: 'Führt sie Modelle auf dem Smartphone aus?',
            a: 'Die Datenschutzerklärung erwähnt heruntergeladene GGUF-Modelle, die Store-Beschreibung nennt aber keine Engine oder Modelldetails. Ollama- und Cloud-Anfragen rechnen beim Server oder Anbieter.',
          },
          {
            q: 'Kann ich sie mit einer Desktop-IDE nutzen?',
            a: 'Laut Eintrag lässt sich eine Desktop-IDE im lokalen Netz mit dem Router der App verbinden. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Bleiben meine Daten auf dem Smartphone?',
            a: 'Schlüssel und Chats liegen laut Datenschutzerklärung auf dem Gerät. Prompts gehen an den genutzten Anbieter, und die Erklärung nennt auch Analyse, Absturzberichte und Werbung.',
          },
          {
            q: 'Ist die App Open Source?',
            a: 'Es wurde weder eine Lizenz noch ein öffentliches Repository gefunden, daher kann PromptQuorum sie nicht als Open Source bezeichnen.',
          },
          {
            q: 'Was kostet die App?',
            a: 'Die Installation ist kostenlos, mit Werbung. Am 13. Dezember 2026 zeigte der deutsche Store In-App-Käufe von 14,99 € bis 32,99 € pro Artikel. Prüfen Sie den Preis vor dem Kauf.',
          },
          {
            q: 'Was ist Ollama?',
            a: 'Ollama ist ein eigenständiges Open-Source-Projekt, um Sprachmodelle auf dem eigenen Rechner auszuführen, mit Versionen für macOS, Windows, Linux und Docker. Diese App ist ein Drittanbieter-Client dafür.',
          },
          {
            q: 'Wie nutze ich Ollama vom Android-Smartphone aus?',
            a: 'Ollama am Rechner betreiben, den Netzzugriff über OLLAMA_HOST freigeben und in einer Client-App die Rechneradresse mit Port 11434 eintragen. Alternativ Ollama in Termux installieren.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Aus Ollama Local AI ist unter neuem Namen ein breiteres Werkzeug geworden. AI Workspace: LLM & Terminal lohnt einen Blick, wenn Sie eine Android-App für den eigenen Ollama-Server und mehrere Cloud-Anbieter suchen, mit Routing, Limits, MCP und Terminal. Google Play zeigte 50K+ Downloads, 4,5 Sterne und ein Update vom 28. November 2026. Dagegen stehen: Eine öffentliche Lizenz fehlt, PromptQuorum hat die App nicht getestet, und die Datenschutzerklärung beschreibt Analyse und Werbung, die der Abschnitt „Datensicherheit“ nicht nennt. Wer prüfbaren Code oder iOS braucht, beginnt mit [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Maid](/de/power-local-llm/maid-review).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[AI Workspace: LLM & Terminal bei Google Play](https://play.google.com/store/apps/details?id=com.llmproxy): Beschreibung, Entwickler, Version, Update, Preisspanne, Bewertungen, Datensicherheit.',
          '[Datenschutzerklärung des Entwicklers](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama): Speicherung, Berechtigungen, Analyse, Werbung, Drittanbieter.',
          '[Website des Entwicklers](https://shannsingh.com) und [Eintrag zu Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde).',
          '[Ollama-README](https://github.com/ollama/ollama), [FAQ](https://docs.ollama.com/faq) und [API-Authentifizierung](https://docs.ollama.com/api/authentication).',
          '[Ollama-Paket in Termux](https://github.com/termux/termux-packages/tree/master/packages/ollama) und [Ollama App](https://github.com/JHubi1/ollama-app).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Lokale KI auf Android](/de/power-local-llm/local-ai-on-android-guide): die Wege zu lokaler KI am Smartphone.',
          '[PocketPal AI Test](/de/power-local-llm/pocketpal-ai-review): Open-Source-Chat auf dem Gerät für Android und iOS.',
          '[Maid Test](/de/power-local-llm/maid-review): offene App für lokale GGUF oder entfernte Anbieter.',
          '[RikkaHub Test](/de/power-local-llm/rikkahub-review): ein Android-Client für mehrere Anbieter.',
          '[LiteLLM Test](/de/power-local-llm/litellm-review): der serverseitige Weg zu einem Endpunkt.',
          '[Beste lokale LLM-Apps für Android 2026](/de/power-local-llm/best-local-llm-apps-android-2026): die Übersicht.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-02',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ollama-local-ai-review-hero-es.webp',
    title: 'Ollama Local AI, análisis: ahora es AI Workspace, LLM & Terminal',
    seoTitle: 'Ollama Local AI: ahora AI Workspace para Android',
    intro: 'Ollama Local AI, una app de Android independiente y de terceros, figura ahora en Google Play como [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy) (mismo paquete com.llmproxy, desarrollador FreeRouter Team). No es el software Ollama ni la hace el proyecto Ollama. La ficha describe un cliente para tus servidores Ollama e IA en la nube, un router y proxy en la LAN, MCP y agentes, un terminal Linux y un creador de apps. Este análisis se basa en la ficha, la política de privacidad y la web del desarrollador, leídas el 13 de diciembre de 2026. PromptQuorum no ha probado la app.',
    metaDescription: 'Ollama Local AI ahora es AI Workspace: LLM & Terminal, app Android para servidores Ollama e IA en la nube. Funciones, precio, privacidad y Ollama.',
    twitterDescription: 'Ollama Local AI pasa a llamarse AI Workspace: LLM & Terminal. Qué hace, cuánto cuesta, qué dice su política de privacidad y cómo usar Ollama en el móvil.',
    audience: 'Usuarios de Android y desarrolladores que quieren llegar a su servidor Ollama o a IA en la nube desde el móvil y saber qué documenta realmente el desarrollador.',
    readTime: '9 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ollama Local AI análisis',
    targetKeywords: [
      'ollama android',
      'ollama en android',
      'ollama para android',
      'ollama ai android',
      'ollama local ai android',
      'ai workspace llm terminal',
      'com.llmproxy',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Ollama Local AI se llama ahora AI Workspace: LLM & Terminal, una app de Android independiente de FreeRouter Team que se conecta a tu servidor Ollama o a IA en la nube y puede enrutar peticiones de otros equipos de tu red.** No es la app del proyecto Ollama. Según la ficha, con un servidor Ollama o una API externa el modelo no se ejecuta en el móvil. No se publica licencia ni código fuente: trátala como no auditada.',
    quickAnswerTop: {
      es: {
        question: '¿Es Ollama Local AI la app oficial de Ollama para Android?',
        answer: 'No. Es una app de terceros, ahora llamada AI Workspace: LLM & Terminal, y su ficha indica que no está afiliada a Ollama ni respaldada por él. Ollama publica su software para macOS, Windows, Linux y Docker; su README no menciona ninguna app de Android.',
        bullets: [
          'Cambio de nombre: el mismo paquete com.llmproxy es ahora AI Workspace: LLM & Terminal.',
          'Se conecta a tu servidor Ollama o a IA en la nube y enruta peticiones en tu Wi-Fi.',
          'Solo Android; versión gratis con anuncios, compras de 15,99 € a 32,99 € por artículo (13 de diciembre de 2026).',
          'Google Play el 13 de diciembre de 2026: 50K+ descargas, 4,5 con 561 reseñas, actualizada el 28 de noviembre de 2026.',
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
        label: '¿Qué es?',
        anchor: 'what-is-ollama-local-ai',
      },
      {
        label: 'Dónde obtenerla',
        anchor: 'get-it',
      },
      {
        label: 'Inicio rápido',
        anchor: 'getting-started',
      },
      {
        label: 'Funciones de la ficha',
        anchor: 'key-features',
      },
      {
        label: 'Privacidad y seguridad de datos',
        anchor: 'privacy',
      },
      {
        label: 'Ventajas y límites',
        anchor: 'tradeoffs',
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
        label: 'Usar Ollama en Android',
        anchor: 'ollama-on-android',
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
            text: 'Ollama Local AI, ahora AI Workspace: LLM & Terminal, es una app de Android de FreeRouter Team para servidores Ollama e IA en la nube, sin relación con Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, añades la dirección de tu servidor Ollama o una clave de API en la nube y chateas. Si arrancas el proxy local, otros equipos de la red pueden enviar sus peticiones a través del móvil. El cálculo lo hace el servidor o el proveedor, no el teléfono.',
          },
        ],
        items: [
          'Nombre y autor: [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy), antes Ollama Local AI, de FreeRouter Team (categoría Productividad), con [web del desarrollador](https://shannsingh.com).',
          'Última actualización: 28 de noviembre de 2026, versión 1.74 según Google Play.',
          'Precio: versión gratuita con anuncios; compras de 15,99 € a 32,99 € por artículo en la tienda española (13 de diciembre de 2026).',
          'Funciones principales: cliente de Ollama e IA en la nube, router y proxy en la LAN, MCP, terminal Linux, creador de apps.',
          'Tienda el 13 de diciembre de 2026: 50K+ descargas y 4,5 estrellas de 561 reseñas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cuidado con la confusión: el nombre antiguo incluía «Ollama», pero la app es independiente. No la crea, patrocina ni respalda el [proyecto Ollama](https://ollama.com). Puede conectarse a servidores Ollama, pero no es el software Ollama.',
          },
          {
            type: 'note',
            text: 'PromptQuorum no ha probado ni medido la app. Las funciones siguientes son declaraciones del desarrollador.',
          },
        ],
      },
      overview: {
        id: 'what-is-ollama-local-ai',
        title: '¿Qué es Ollama Local AI (ahora AI Workspace)?',
        content: [
          '**AI Workspace: LLM & Terminal es un cliente y router de Android para IA propia y en la nube.** Su [ficha de Google Play](https://play.google.com/store/apps/details?id=com.llmproxy) describe conexiones a servidores Ollama en la LAN o remotos, varios proveedores en un panel y un proxy local que enruta peticiones de otros equipos.',
          'Sobre ejecutar modelos en el móvil, los dos documentos no dicen lo mismo. La [política de privacidad](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama) menciona modelos GGUF descargados en el almacenamiento privado de la app. La descripción actual no explica qué motor los ejecuta ni qué modelos caben en cada teléfono.',
          'Aquí distinguimos tres términos: **Ollama** es el proyecto de código abierto independiente; **AI Workspace** (antes Ollama Local AI) es la app analizada; un **servidor Ollama** es una instalación de Ollama que tú ejecutas.',
        ],
        note: 'El desarrollador publica además otra app, [Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde), que según su ficha ejecuta modelos GGUF en el teléfono con llama.cpp. Es un producto distinto con su propio paquete.',
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde obtenerla',
        content: [
          '**La ficha solo indica un canal, Google Play; no nombra versión para iOS o escritorio ni publicaciones en GitHub.**',
        ],
        columns: [
          'Plataforma',
          'Dónde obtenerla',
        ],
        rows: [
          {
            Plataforma: 'Android',
            'Dónde obtenerla': '[Google Play](https://play.google.com/store/apps/details?id=com.llmproxy)',
          },
          {
            Plataforma: 'iOS / escritorio',
            'Dónde obtenerla': 'No se ofrece según la ficha',
          },
        ],
        note: 'Google Play mostraba la versión 1.74, actualizada el 28 de noviembre de 2026, al leerla el 13 de diciembre de 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Inicio rápido según la ficha',
        content: [
          '**La guía del desarrollador empieza al añadir un proveedor y termina en el proxy de la LAN.** PromptQuorum no ha ejecutado estos pasos.',
        ],
        numberedItems: [
          {
            title: 'Añadir proveedores',
            whyItMatters: 'Introduce la dirección de tu servidor Ollama o configura un proveedor en la nube con su clave.',
          },
          {
            title: 'Ajustar enrutado y límites',
            whyItMatters: 'Fija límites de peticiones y tokens por minuto y activa si quieres Auto-Switch o el modo Orquestador.',
          },
          {
            title: 'Personalizar el espacio',
            whyItMatters: 'Activa herramientas MCP, memoria y reglas de agentes, o elige un modo de prompt integrado.',
          },
          {
            title: 'Arrancar el proxy',
            whyItMatters: 'Abre la WebUI desde otro equipo o apunta un IDE de escritorio al router de la app.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones según la ficha',
        content: [
          '**Todo procede de la descripción actual; nada se ha comprobado de forma independiente.**',
        ],
        items: [
          '**Router y proxy en la LAN.** Reparte peticiones entre tus proveedores en la nube y propios.',
          '**Auto-Switch y Orquestador.** Cambia de proveedor al agotarse una cuota y coordina tareas de varios pasos.',
          '**WebUI para varios equipos.** El chat se abre en el navegador dentro de la misma red.',
          '**Registros y límites.** Registros visuales de API y topes de RPM y TPM.',
          '**MCP, agentes, memoria y reglas.** Herramientas externas mediante Model Context Protocol y reglas persistentes.',
          '**Creador de apps y terminal.** Proyectos web con vista previa y herramientas Linux en el móvil.',
          '**Cliente de Ollama.** Chatear y desarrollar con los modelos de tus servidores.',
          '**No incluido.** La ficha dice que no admite generación de imágenes con modelos locales.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y seguridad de datos',
        content: [
          '**El apartado Seguridad de los datos de Google Play declara que no se recogen ni comparten datos, mientras la política de privacidad describe analítica, informes de fallos y anuncios.** El apartado indica además cifrado en tránsito y que no se puede pedir el borrado.',
          'La [política](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama), fechada el 26 de noviembre de 2026, dice que las claves de API se guardan en el dispositivo con AES-256, los chats en una base local y la copia en la nube de Android está desactivada. También cita analítica e informes de Firebase, anuncios en la versión gratis vía Google AdMob y Meta Audience Network (pueden tratar el ID publicitario y la IP), atribución de instalaciones de TikTok e inicio de sesión opcional con Google.',
          'El destino de tu prompt depende de la ruta. Con un proveedor externo o propio, los prompts y adjuntos se envían desde el móvil a ese proveedor, bajo sus condiciones.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No se ha encontrado código fuente público, así que estas declaraciones no pueden comprobarse en el código. Verifica el comportamiento antes de usar datos confidenciales.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas y limitaciones',
        columns: [
          'Ventaja',
          'Uso real',
          'Limitación / advertencia',
        ],
        rows: [
          {
            Ventaja: 'Varios backends en una app',
            'Uso real': 'Servidores Ollama y claves en la nube juntos.',
            'Limitación / advertencia': 'Las peticiones a la nube salen de tu red y siguen las condiciones del proveedor.',
          },
          {
            Ventaja: 'El móvil como router',
            'Uso real': 'Herramientas de escritorio de la red pasan por el móvil.',
            'Limitación / advertencia': 'El teléfono debe estar encendido y accesible.',
          },
          {
            Ventaja: 'Terminal y creador de apps',
            'Uso real': 'Proyectos web pequeños en el propio móvil.',
            'Limitación / advertencia': 'PromptQuorum no lo ha probado; no hay cifras publicadas.',
          },
          {
            Ventaja: 'Versión gratuita',
            'Uso real': 'Puedes probarla sin pagar.',
            'Limitación / advertencia': 'Muestra anuncios; las compras se pagan aparte.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quien ya ejecuta Ollama en casa** y quiere llegar a él desde Android.',
          '**Desarrolladores con varios proveedores de IA** que quieren límites y conmutación en un sitio.',
          '**Curiosos que quieren terminal y vista previa en el móvil** y aceptan una app no auditada y sin código publicado.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Licencia y código.** Ni la ficha ni la política indican licencia o repositorio público.',
          '**Rendimiento local.** No se publica RAM mínima, motor ni velocidad para modelos locales.',
          '**Rutas de API.** La descripción actual no las enumera.',
          '**Contenido de las compras.** Hay un rango de precios y planes Pro, sin reparto de funciones.',
          '**Auditoría de privacidad.** El formulario y la política son declaraciones del desarrollador.',
          '**iOS y escritorio.** La app es solo para Android.',
        ],
      },
      ollamaOnAndroid: {
        id: 'ollama-on-android',
        title: 'Cómo usar Ollama en un móvil Android',
        content: [
          '**Hay tres vías: un cliente conectado a Ollama en tu ordenador, Ollama dentro de Termux o una app que ejecuta modelos GGUF.** En la primera calcula el ordenador.',
          'En la primera vía, Ollama solo escucha en el propio ordenador por defecto. La [FAQ de Ollama](https://docs.ollama.com/faq) explica cómo poner `OLLAMA_HOST` en `0.0.0.0:11434`. La [API local no exige autenticación](https://docs.ollama.com/api/authentication): hazlo solo en una red de confianza y no abras el puerto a internet.',
          'Termux incluye un [paquete ollama](https://github.com/termux/termux-packages/tree/master/packages/ollama) en su repositorio oficial. Un cliente puro de código abierto es [Ollama App de JHubi1](https://github.com/JHubi1/ollama-app) (Apache-2.0); su última versión etiquetada, 1.2.0, es del 14 de septiembre de 2024.',
        ],
        columns: [
          'Vía',
          'Dónde corre el modelo',
          'Qué necesitas',
        ],
        rows: [
          {
            'Vía': 'App cliente y ordenador',
            'Dónde corre el modelo': 'En tu ordenador',
            'Qué necesitas': 'Ollama en el ordenador, misma red y un cliente como AI Workspace',
          },
          {
            'Vía': 'Ollama en Termux',
            'Dónde corre el modelo': 'En el móvil',
            'Qué necesitas': 'Termux, luego `pkg install ollama` y `ollama serve`',
          },
          {
            'Vía': 'App GGUF en el dispositivo',
            'Dónde corre el modelo': 'En el móvil',
            'Qué necesitas': 'Una app como PocketPal AI y RAM y espacio suficientes',
          },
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
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'Android, iOS',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat de código abierto en el dispositivo',
          },
          {
            App: '[Maid](/es/power-local-llm/maid-review)',
            Plataformas: 'Android, iOS',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App abierta para GGUF local o proveedores remotos',
          },
          {
            App: '[RikkaHub](/es/power-local-llm/rikkahub-review)',
            Plataformas: 'Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente de chat multiproveedor',
          },
          {
            App: '[Layla](/es/power-local-llm/layla-review)',
            Plataformas: 'Android, iOS',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'Compañero y rol con modo nube opcional',
          },
        ],
        note: 'Los datos cambian a menudo; confirma precio y licencia en cada ficha.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Ollama Local AI es del equipo de Ollama?',
            a: 'No. La app, ahora AI Workspace: LLM & Terminal, declara ser independiente y no estar afiliada ni respaldada por Ollama. Puede conectarse a tu servidor Ollama.',
          },
          {
            q: '¿Por qué ya no encuentro Ollama Local AI en Google Play?',
            a: 'La ficha pasó a llamarse AI Workspace: LLM & Terminal. El identificador sigue siendo com.llmproxy y el desarrollador FreeRouter Team.',
          },
          {
            q: '¿Quién la hace y tiene web?',
            a: 'Google Play muestra FreeRouter Team, con correo de soporte, una dirección en Alemania y la web shannsingh.com. No es el creador de Ollama.',
          },
          {
            q: '¿Funciona en iPhone o en el ordenador?',
            a: 'Según la ficha no: solo hay app de Android. Otros equipos de la red pueden abrir la WebUI en un navegador.',
          },
          {
            q: '¿Ejecuta modelos en el móvil?',
            a: 'La política de privacidad menciona modelos GGUF descargados, pero la descripción no da motor ni detalles. Las peticiones a Ollama y a la nube se calculan en el servidor o el proveedor.',
          },
          {
            q: '¿Puedo usarla con un IDE de escritorio?',
            a: 'La ficha dice que un IDE de escritorio en la red local puede conectarse al router de la app. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Mis datos se quedan en el móvil?',
            a: 'Claves y chats se guardan en el dispositivo según la política. Los prompts van al proveedor que uses, y la política también describe analítica, informes de fallos y anuncios.',
          },
          {
            q: '¿Es de código abierto?',
            a: 'No se encontró licencia ni repositorio público, así que PromptQuorum no puede llamarla de código abierto.',
          },
          {
            q: '¿Cuánto cuesta?',
            a: 'Se instala gratis, con anuncios. El 13 de diciembre de 2026 la tienda española mostraba compras de 15,99 € a 32,99 € por artículo. Comprueba el precio antes de comprar.',
          },
          {
            q: '¿Qué es Ollama?',
            a: 'Ollama es un proyecto de código abierto independiente para ejecutar modelos de lenguaje en tu ordenador, con versiones para macOS, Windows, Linux y Docker. Esta app es un cliente de terceros.',
          },
          {
            q: '¿Cómo uso Ollama desde un móvil Android?',
            a: 'Ejecuta Ollama en el ordenador, permite el acceso de red con OLLAMA_HOST e introduce la dirección y el puerto 11434 en un cliente. O instala Ollama en Termux.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Con nombre nuevo, Ollama Local AI es ahora una herramienta más amplia. AI Workspace: LLM & Terminal merece una prueba si quieres una app de Android para tu servidor Ollama y varios proveedores, con enrutado, límites, MCP y terminal. Google Play mostraba 50K+ descargas, 4,5 de valoración y una actualización del 28 de noviembre de 2026. En contra: no hay licencia pública, PromptQuorum no la ha probado y la política de privacidad describe analítica y anuncios que el apartado Seguridad de los datos no menciona. Si necesitas código auditable o iOS, empieza por [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Maid](/es/power-local-llm/maid-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[AI Workspace: LLM & Terminal en Google Play](https://play.google.com/store/apps/details?id=com.llmproxy): descripción, desarrollador, versión, actualización, precios, valoraciones, seguridad de datos.',
          '[Política de privacidad](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama): almacenamiento, permisos, analítica, anuncios y terceros.',
          '[Web del desarrollador](https://shannsingh.com) y [ficha de Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde).',
          '[README de Ollama](https://github.com/ollama/ollama), [FAQ](https://docs.ollama.com/faq) y [autenticación de la API](https://docs.ollama.com/api/authentication).',
          '[Paquete ollama de Termux](https://github.com/termux/termux-packages/tree/master/packages/ollama) y [Ollama App](https://github.com/JHubi1/ollama-app).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[IA local en Android](/es/power-local-llm/local-ai-on-android-guide): formas de usar IA local en el móvil.',
          '[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review): chat abierto en el dispositivo.',
          '[Análisis de Maid](/es/power-local-llm/maid-review): app abierta para GGUF local o remoto.',
          '[Análisis de RikkaHub](/es/power-local-llm/rikkahub-review): cliente Android multiproveedor.',
          '[Análisis de LiteLLM](/es/power-local-llm/litellm-review): la vía en servidor hacia un único endpoint.',
          '[Mejores apps de LLM local para Android 2026](/es/power-local-llm/best-local-llm-apps-android-2026): el panorama.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-02',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ollama-local-ai-review-hero-fr.webp',
    title: 'Ollama Local AI avis : devenu AI Workspace, LLM & Terminal',
    seoTitle: 'Avis Ollama Local AI : devenu AI Workspace sur Android',
    intro: 'Ollama Local AI, application Android tierce et indépendante, figure désormais sur Google Play sous le nom [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy) (même paquet com.llmproxy, développeur FreeRouter Team). Ce n\'est ni le logiciel Ollama ni une application du projet Ollama. La fiche décrit un client pour vos serveurs Ollama et l\'IA cloud, un routeur et proxy réseau, MCP et agents, un terminal Linux et un créateur d\'applications. Cet avis repose sur la fiche, la politique de confidentialité et le site du développeur, lus le 13 décembre 2026. PromptQuorum n\'a pas testé l\'application.',
    metaDescription: 'Ollama Local AI devient AI Workspace: LLM & Terminal, appli Android pour serveurs Ollama et IA cloud. Fonctions, prix, confidentialité et Ollama.',
    twitterDescription: 'Ollama Local AI s\'appelle désormais AI Workspace: LLM & Terminal. Ses fonctions, son prix, sa politique de confidentialité et Ollama sur smartphone.',
    audience: 'Utilisateurs Android et développeurs qui veulent joindre leur serveur Ollama ou une IA cloud depuis un téléphone et savoir ce que le développeur documente réellement.',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Ollama Local AI',
    targetKeywords: [
      'ollama avis',
      'avis ollama',
      'ollama android',
      'ollama mobile',
      'ollama android app',
      'ai workspace llm terminal',
      'com.llmproxy',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Ollama Local AI s\'appelle désormais AI Workspace: LLM & Terminal, une application Android indépendante de FreeRouter Team qui se connecte à votre serveur Ollama ou à une IA cloud et peut router les requêtes d\'autres appareils du réseau.** Ce n\'est pas l\'application du projet Ollama. Selon la fiche, avec un serveur Ollama ou une API externe, le modèle ne tourne pas sur le téléphone. Aucune licence ni code source n\'est publié : considérez-la comme non auditée.',
    quickAnswerTop: {
      fr: {
        question: 'Ollama Local AI est-elle l\'application Ollama officielle pour Android ?',
        answer: 'Non. C\'est une application tierce, désormais nommée AI Workspace: LLM & Terminal, et sa fiche précise qu\'elle n\'est ni affiliée à Ollama ni approuvée par lui. Ollama publie ses logiciels pour macOS, Windows, Linux et Docker ; son README ne mentionne aucune application Android.',
        bullets: [
          'Renommée : le même paquet com.llmproxy s\'appelle AI Workspace: LLM & Terminal.',
          'Se connecte à votre serveur Ollama ou à une IA cloud et route les requêtes sur le Wi-Fi.',
          'Android seulement ; version gratuite avec publicité, achats de 14,99 € à 32,99 € par article (13 décembre 2026).',
          'Google Play au 13 décembre 2026 : 50K+ téléchargements, 4,5 pour 561 avis, mise à jour du 28 novembre 2026.',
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
        label: 'Qu\'est-ce que c\'est ?',
        anchor: 'what-is-ollama-local-ai',
      },
      {
        label: 'Où la trouver',
        anchor: 'get-it',
      },
      {
        label: 'Démarrage rapide',
        anchor: 'getting-started',
      },
      {
        label: 'Fonctions de la fiche',
        anchor: 'key-features',
      },
      {
        label: 'Confidentialité et sécurité',
        anchor: 'privacy',
      },
      {
        label: 'Compromis',
        anchor: 'tradeoffs',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce qui reste à vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Utiliser Ollama sur Android',
        anchor: 'ollama-on-android',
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
            text: 'Ollama Local AI, devenue AI Workspace: LLM & Terminal, est une application Android de FreeRouter Team pour serveurs Ollama et IA cloud, sans lien avec Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l\'application, saisissez l\'adresse de votre serveur Ollama ou une clé d\'API cloud, puis discutez. Si vous lancez le proxy local, d\'autres appareils du réseau peuvent passer par le téléphone. Le calcul se fait alors sur le serveur ou chez le fournisseur, pas sur le téléphone.',
          },
        ],
        items: [
          'Nom et éditeur : [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy), ex-Ollama Local AI, par FreeRouter Team (catégorie Productivité), avec un [site du développeur](https://shannsingh.com).',
          'Dernière mise à jour : 28 novembre 2026, version 1.74 selon Google Play.',
          'Prix : version gratuite avec publicité ; achats intégrés de 14,99 € à 32,99 € par article sur la boutique française (13 décembre 2026).',
          'Rôles : client de serveurs Ollama et d\'IA cloud, routeur et proxy réseau, MCP, terminal Linux, créateur d\'applications.',
          'Boutique au 13 décembre 2026 : 50K+ téléchargements et 4,5 étoiles sur 561 avis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Attention à la confusion : l\'ancien nom contenait « Ollama », mais l\'application est indépendante. Elle n\'est ni créée, ni parrainée, ni approuvée par le [projet Ollama](https://ollama.com). Elle peut se connecter à des serveurs Ollama sans être le logiciel Ollama.',
          },
          {
            type: 'note',
            text: 'PromptQuorum n\'a ni testé ni mesuré l\'application. Les fonctions ci-dessous sont les déclarations du développeur.',
          },
        ],
      },
      overview: {
        id: 'what-is-ollama-local-ai',
        title: 'Qu\'est-ce qu\'Ollama Local AI (devenue AI Workspace) ?',
        content: [
          '**AI Workspace: LLM & Terminal est un client et routeur Android pour l\'IA auto-hébergée et cloud.** La [fiche Google Play](https://play.google.com/store/apps/details?id=com.llmproxy) décrit des connexions à des serveurs Ollama locaux ou distants, plusieurs fournisseurs cloud dans un tableau de bord et un proxy local qui route les requêtes d\'autres appareils.',
          'Sur l\'exécution de modèles sur le téléphone, les deux documents n\'en disent pas autant. La [politique de confidentialité](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama) mentionne des modèles GGUF téléchargés dans le stockage privé de l\'application. La description actuelle n\'indique ni le moteur utilisé ni les modèles adaptés à un téléphone donné.',
          'Trois termes sont distingués ici : **Ollama** est le projet open source distinct ; **AI Workspace** (ex-Ollama Local AI) est l\'application examinée ; un **serveur Ollama** est une installation d\'Ollama que vous exploitez.',
        ],
        note: 'Le développeur publie aussi une application distincte, [Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde), dont la fiche indique qu\'elle exécute des modèles GGUF sur le téléphone avec llama.cpp. C\'est un autre produit, avec son propre paquet.',
      },
      getIt: {
        id: 'get-it',
        title: 'Où la trouver',
        content: [
          '**La fiche n\'indique qu\'un canal, Google Play ; ni version iOS ou bureau, ni publication GitHub.**',
        ],
        columns: [
          'Plateforme',
          'Où la trouver',
        ],
        rows: [
          {
            Plateforme: 'Android',
            'Où la trouver': '[Google Play](https://play.google.com/store/apps/details?id=com.llmproxy)',
          },
          {
            Plateforme: 'iOS / bureau',
            'Où la trouver': 'Non proposé dans la fiche',
          },
        ],
        note: 'Google Play affichait la version 1.74, mise à jour le 28 novembre 2026, lors de la lecture du 13 décembre 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Démarrage rapide selon la fiche',
        content: [
          '**Le guide du développeur commence par l\'ajout d\'un fournisseur et finit par le proxy réseau.** PromptQuorum n\'a pas exécuté ces étapes.',
        ],
        numberedItems: [
          {
            title: 'Ajouter des fournisseurs',
            whyItMatters: 'Saisissez l\'adresse de votre serveur Ollama ou configurez un fournisseur cloud avec sa clé.',
          },
          {
            title: 'Régler routage et limites',
            whyItMatters: 'Fixez les limites de requêtes et de jetons par minute, activez au besoin Auto-Switch ou le mode Orchestrateur.',
          },
          {
            title: 'Personnaliser l\'espace',
            whyItMatters: 'Activez MCP, la mémoire et les règles d\'agents, ou choisissez un mode de prompt intégré.',
          },
          {
            title: 'Lancer le proxy réseau',
            whyItMatters: 'Ouvrez la WebUI depuis un autre appareil ou pointez un IDE de bureau vers le routeur de l\'application.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées',
        content: [
          '**Tous les points viennent de la description actuelle ; aucun n\'a été vérifié de manière indépendante.**',
        ],
        items: [
          '**Routeur et proxy réseau.** Répartit les requêtes entre vos fournisseurs cloud et auto-hébergés.',
          '**Auto-Switch et Orchestrateur.** Change de fournisseur quand un quota est atteint et coordonne des tâches en plusieurs étapes.',
          '**WebUI multi-appareils.** Le chat s\'ouvre dans un navigateur sur le même réseau.',
          '**Journaux et limites.** Journaux d\'API visuels et plafonds RPM et TPM.',
          '**MCP, agents, mémoire et règles.** Outils externes via Model Context Protocol et règles persistantes.',
          '**Créateur d\'applications et terminal.** Projets web avec aperçu et outils Linux sur le téléphone.',
          '**Client Ollama.** Discussion et développement avec les modèles de vos serveurs.',
          '**Absent.** La fiche indique que la génération d\'images avec des modèles locaux n\'est pas prise en charge.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et sécurité des données',
        content: [
          '**La section Sécurité des données de Google Play déclare qu\'aucune donnée n\'est collectée ni partagée, tandis que la politique de confidentialité décrit analyse, rapports de plantage et publicité.** La section indique aussi un chiffrement en transit et l\'impossibilité de demander la suppression.',
          'La [politique](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama), datée du 26 novembre 2026, précise que les clés d\'API sont stockées sur l\'appareil en AES-256, les discussions dans une base locale, sauvegarde cloud Android désactivée. Elle cite aussi l\'analyse et les rapports Firebase, la publicité de la version gratuite via Google AdMob et Meta Audience Network (pouvant traiter l\'identifiant publicitaire et l\'adresse IP), l\'attribution d\'installation TikTok et une connexion Google facultative.',
          'La destination de votre prompt dépend du trajet. Avec un fournisseur externe ou auto-hébergé, prompts et pièces jointes sont envoyés depuis le téléphone vers ce fournisseur, selon ses conditions.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Aucun code source public n\'a été trouvé : ces déclarations ne peuvent pas être vérifiées dans le code. Contrôlez le comportement avant d\'y mettre des données confidentielles.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages et limites',
        columns: [
          'Avantage',
          'En pratique',
          'Limite / réserve',
        ],
        rows: [
          {
            Avantage: 'Plusieurs backends réunis',
            'En pratique': 'Serveurs Ollama et clés cloud au même endroit.',
            'Limite / réserve': 'Les requêtes cloud quittent votre réseau et suivent les conditions du fournisseur.',
          },
          {
            Avantage: 'Téléphone routeur',
            'En pratique': 'Des outils de bureau du réseau passent par le téléphone.',
            'Limite / réserve': 'Le téléphone doit rester allumé et joignable.',
          },
          {
            Avantage: 'Terminal et créateur d\'applications',
            'En pratique': 'De petits projets web se construisent sur le téléphone.',
            'Limite / réserve': 'Non testé par PromptQuorum ; aucune mesure publiée.',
          },
          {
            Avantage: 'Version gratuite',
            'En pratique': 'Essai possible sans payer.',
            'Limite / réserve': 'Publicité ; les achats sont facturés à part.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Ceux qui font déjà tourner Ollama chez eux** et veulent l\'atteindre depuis Android.',
          '**Développeurs avec plusieurs fournisseurs d\'IA** qui veulent limites et bascule au même endroit.',
          '**Bricoleurs voulant terminal et aperçu sur téléphone**, acceptant une application non auditée et sans code publié.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce qui reste à vérifier',
        items: [
          '**Licence et code source.** Ni la fiche ni la politique n\'indiquent de licence ou de dépôt public.',
          '**Performances sur l\'appareil.** Aucune RAM minimale, moteur ou vitesse publiés pour les modèles locaux.',
          '**Chemins d\'API.** La description actuelle ne les liste pas.',
          '**Contenu des achats.** Une fourchette de prix et des offres Pro, mais pas de répartition des fonctions.',
          '**Audit de la confidentialité.** Formulaire et politique sont des déclarations du développeur.',
          '**iOS et bureau.** Application Android uniquement.',
        ],
      },
      ollamaOnAndroid: {
        id: 'ollama-on-android',
        title: 'Utiliser Ollama sur un téléphone Android',
        content: [
          '**Trois voies existent : un client relié à Ollama sur votre ordinateur, Ollama dans Termux, ou une application qui exécute des modèles GGUF.** Avec la première, l\'ordinateur fait le calcul.',
          'Pour la première voie, Ollama n\'écoute par défaut que sur l\'ordinateur lui-même. La [FAQ d\'Ollama](https://docs.ollama.com/faq) explique comment définir `OLLAMA_HOST` sur `0.0.0.0:11434`. L\'[API locale ne demande aucune authentification](https://docs.ollama.com/api/authentication) : faites-le uniquement sur un réseau de confiance et ne redirigez jamais le port vers Internet.',
          'Termux propose un [paquet ollama](https://github.com/termux/termux-packages/tree/master/packages/ollama) dans son dépôt officiel. Un client open source seul : [Ollama App de JHubi1](https://github.com/JHubi1/ollama-app) (Apache-2.0), dont la dernière version étiquetée, 1.2.0, date du 14 septembre 2024.',
        ],
        columns: [
          'Voie',
          'Où tourne le modèle',
          'Ce qu\'il faut',
        ],
        rows: [
          {
            Voie: 'Client et ordinateur',
            'Où tourne le modèle': 'Sur l\'ordinateur',
            'Ce qu\'il faut': 'Ollama sur l\'ordinateur, même réseau et un client comme AI Workspace',
          },
          {
            Voie: 'Ollama dans Termux',
            'Où tourne le modèle': 'Sur le téléphone',
            'Ce qu\'il faut': 'Termux, puis `pkg install ollama` et `ollama serve`',
          },
          {
            Voie: 'Application GGUF locale',
            'Où tourne le modèle': 'Sur le téléphone',
            'Ce qu\'il faut': 'Une application comme PocketPal AI, assez de RAM et de stockage',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            App: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'Android, iOS',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Chat open source sur l\'appareil',
          },
          {
            App: '[Maid](/fr/power-local-llm/maid-review)',
            Plateformes: 'Android, iOS',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'App open source pour GGUF local ou fournisseurs distants',
          },
          {
            App: '[RikkaHub](/fr/power-local-llm/rikkahub-review)',
            Plateformes: 'Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Client de chat multi-fournisseurs',
          },
          {
            App: '[Layla](/fr/power-local-llm/layla-review)',
            Plateformes: 'Android, iOS',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence principale': 'Compagnon et jeu de rôle avec mode cloud facultatif',
          },
        ],
        note: 'Les caractéristiques changent souvent ; vérifiez prix et licence sur chaque fiche.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Ollama Local AI est-elle créée par l\'équipe Ollama ?',
            a: 'Non. L\'application, désormais AI Workspace: LLM & Terminal, se déclare indépendante, ni affiliée à Ollama ni approuvée par lui. Elle peut se connecter à votre serveur Ollama.',
          },
          {
            q: 'Pourquoi ne trouve-t-on plus Ollama Local AI sur Google Play ?',
            a: 'La fiche a été renommée AI Workspace: LLM & Terminal. L\'identifiant reste com.llmproxy et le développeur reste FreeRouter Team.',
          },
          {
            q: 'Qui la développe, et y a-t-il un site ?',
            a: 'Google Play indique FreeRouter Team, avec un e-mail d\'assistance, une adresse en Allemagne et le site shannsingh.com. Ce n\'est pas l\'éditeur d\'Ollama.',
          },
          {
            q: 'Fonctionne-t-elle sur iPhone ou ordinateur ?',
            a: 'Pas selon la fiche : seule une application Android est proposée. D\'autres appareils du réseau peuvent ouvrir la WebUI dans un navigateur.',
          },
          {
            q: 'Exécute-t-elle des modèles sur le téléphone ?',
            a: 'La politique de confidentialité mentionne des modèles GGUF téléchargés, mais la description ne donne ni moteur ni détails. Les requêtes Ollama et cloud sont calculées sur le serveur ou chez le fournisseur.',
          },
          {
            q: 'Puis-je l\'utiliser avec un IDE de bureau ?',
            a: 'La fiche indique qu\'un IDE de bureau du réseau local peut se connecter au routeur de l\'application. PromptQuorum ne l\'a pas testé.',
          },
          {
            q: 'Mes données restent-elles sur le téléphone ?',
            a: 'Clés et discussions sont stockées sur l\'appareil selon la politique. Les prompts vont au fournisseur choisi, et la politique décrit aussi analyse, rapports de plantage et publicité.',
          },
          {
            q: 'Est-elle open source ?',
            a: 'Aucune licence ni dépôt public n\'a été trouvé ; PromptQuorum ne peut donc pas la qualifier d\'open source.',
          },
          {
            q: 'Combien coûte-t-elle ?',
            a: 'L\'installation est gratuite, avec publicité. Le 13 décembre 2026, la boutique française affichait des achats de 14,99 € à 32,99 € par article. Vérifiez le prix avant d\'acheter.',
          },
          {
            q: 'Qu\'est-ce qu\'Ollama ?',
            a: 'Ollama est un projet open source distinct pour exécuter des modèles de langage sur son ordinateur, pour macOS, Windows, Linux et Docker. Cette application est un client tiers.',
          },
          {
            q: 'Comment utiliser Ollama depuis un téléphone Android ?',
            a: 'Lancez Ollama sur l\'ordinateur, ouvrez l\'accès réseau avec OLLAMA_HOST et saisissez l\'adresse et le port 11434 dans un client. Sinon, installez Ollama dans Termux.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Sous un nouveau nom, Ollama Local AI est devenue un outil plus large. AI Workspace: LLM & Terminal mérite un essai si vous voulez une application Android pour votre serveur Ollama et plusieurs fournisseurs cloud, avec routage, limites, MCP et terminal. Google Play affichait 50K+ téléchargements, une note de 4,5 et une mise à jour le 28 novembre 2026. En face : aucune licence publique, aucun test par PromptQuorum, et une politique de confidentialité qui décrit analyse et publicité absentes de la section Sécurité des données. Pour un code vérifiable ou iOS, commencez par [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Maid](/fr/power-local-llm/maid-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[AI Workspace: LLM & Terminal sur Google Play](https://play.google.com/store/apps/details?id=com.llmproxy) : description, développeur, version, mise à jour, prix, notes, sécurité des données.',
          '[Politique de confidentialité](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama) : stockage, autorisations, analyse, publicité, fournisseurs tiers.',
          '[Site du développeur](https://shannsingh.com) et [fiche Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde).',
          '[README d\'Ollama](https://github.com/ollama/ollama), [FAQ](https://docs.ollama.com/faq) et [authentification de l\'API](https://docs.ollama.com/api/authentication).',
          '[Paquet ollama de Termux](https://github.com/termux/termux-packages/tree/master/packages/ollama) et [Ollama App](https://github.com/JHubi1/ollama-app).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[IA locale sur Android](/fr/power-local-llm/local-ai-on-android-guide) : les façons d\'utiliser une IA locale sur téléphone.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) : chat open source sur l\'appareil.',
          '[Avis Maid](/fr/power-local-llm/maid-review) : application ouverte pour GGUF local ou fournisseurs distants.',
          '[Avis RikkaHub](/fr/power-local-llm/rikkahub-review) : client Android multi-fournisseurs.',
          '[Avis LiteLLM](/fr/power-local-llm/litellm-review) : la voie côté serveur vers un seul point d\'accès.',
          '[Meilleures apps LLM locales Android 2026](/fr/power-local-llm/best-local-llm-apps-android-2026) : le panorama.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-02',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ollama-local-ai-review-hero-ja.webp',
    title: 'Ollama Local AI レビュー：現在はAI Workspace',
    seoTitle: 'Ollama Local AI レビュー：改名と機能',
    intro: '独立した第三者製AndroidアプリのOllama Local AIは、現在Google Playで[AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy)という名称で掲載されています（パッケージは同じcom.llmproxy、開発者はFreeRouter Team）。OllamaのソフトウェアでもOllamaプロジェクト製でもありません。掲載内容は、自分のOllamaサーバーとクラウドAI向けのクライアント、LANルーター兼プロキシ、MCPとエージェント、Linuxターミナル、アプリビルダーです。本記事は掲載ページ、開発者のプライバシーポリシーとウェブサイト（2026年12月13日確認）に基づきます。PromptQuorumはアプリをテストしていません。',
    metaDescription: 'Ollama Local AIはAI Workspace: LLM & Terminalに改名。OllamaサーバーとクラウドAI向けAndroidアプリの機能、料金、プライバシーを解説。',
    twitterDescription: 'Ollama Local AIはAI Workspace: LLM & Terminalに改名しました。できること、料金、プライバシーポリシー、スマホでOllamaを使う方法をまとめます。',
    audience: 'スマホから自分のOllamaサーバーやクラウドAIを使いたいAndroidユーザーと開発者で、開発者が実際に何を公開しているかを知りたい人。',
    readTime: '9分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ollama Local AI レビュー',
    targetKeywords: [
      'ollama android',
      'ollama スマホ',
      'android ollama',
      'ollama androidアプリ',
      'ollama スマホから',
      'ai workspace llm terminal',
      'com.llmproxy',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Ollama Local AIは現在AI Workspace: LLM & Terminalという名称の、FreeRouter Teamによる独立系Androidアプリで、自分のOllamaサーバーやクラウドAIに接続し、LAN内の他の端末のリクエストを中継できます。** Ollamaプロジェクトのアプリではありません。掲載文によると、Ollamaサーバーや外部APIを使う場合、モデルはスマホ上では動きません。ライセンスやソースコードは公開されていないため、未監査のツールとして扱ってください。',
    quickAnswerTop: {
      ja: {
        question: 'Ollama Local AIはAndroid向けの公式Ollamaアプリですか？',
        answer: 'いいえ。現在はAI Workspace: LLM & Terminalという名称の第三者アプリで、掲載文はOllamaと提携も推奨もされていないと明記しています。OllamaはmacOS、Windows、Linux、Docker向けに配布しており、READMEにAndroidアプリはありません。',
        bullets: [
          '改名：同じパッケージcom.llmproxyがAI Workspace: LLM & Terminalになりました。',
          '自分のOllamaサーバーやクラウドAIに接続し、Wi-Fi内でリクエストを中継します。',
          'Android専用。無料版は広告あり、アプリ内購入は1点￥2,540～￥5,300（2026年12月13日）。',
          '2026年12月13日のGoogle Play：50K+ダウンロード、評価4.5（561件）、2026年11月28日更新。',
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
        label: 'どんなアプリか',
        anchor: 'what-is-ollama-local-ai',
      },
      {
        label: '入手先',
        anchor: 'get-it',
      },
      {
        label: 'クイックスタート',
        anchor: 'getting-started',
      },
      {
        label: '掲載されている機能',
        anchor: 'key-features',
      },
      {
        label: 'プライバシーとデータセーフティ',
        anchor: 'privacy',
      },
      {
        label: '利点と制約',
        anchor: 'tradeoffs',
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
        label: 'AndroidでOllamaを使う',
        anchor: 'ollama-on-android',
      },
      {
        label: '代替アプリ',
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
            text: 'Ollama Local AI（現AI Workspace: LLM & Terminal）はFreeRouter TeamによるOllamaサーバーとクラウドAI向けのAndroidアプリで、Ollamaとは無関係です。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを入れてOllamaサーバーのアドレスかクラウドのAPIキーを登録し、チャットします。ローカルプロキシを起動すると、同じネットワークの端末はスマホ経由でリクエストを送れます。計算はサーバーや事業者側で行われ、スマホ上ではありません。',
          },
        ],
        items: [
          '名称と開発者：[AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy)（旧Ollama Local AI）、FreeRouter Team（仕事効率化カテゴリ）。[開発者サイト](https://shannsingh.com)あり。',
          '最終更新：2026年11月28日、Google Play表示のバージョンは1.74。',
          '料金：無料版は広告あり。日本のストアのアプリ内購入は1点￥2,540～￥5,300（2026年12月13日）。',
          '主な役割：自前OllamaとクラウドAIのクライアント、LANルーター兼プロキシ、MCP、Linuxターミナル、アプリビルダー。',
          '2026年12月13日時点：50K+ダウンロード、評価4.5（561件）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '混同にご注意ください。旧名に「Ollama」が含まれていましたが、このアプリは独立しており、[Ollamaプロジェクト](https://ollama.com)が開発・後援・推奨するものではありません。Ollamaサーバーに接続できますが、Ollamaのソフトウェアではありません。',
          },
          {
            type: 'note',
            text: 'PromptQuorumはこのアプリをテストも計測もしていません。以下の機能は開発者の説明です。',
          },
        ],
      },
      overview: {
        id: 'what-is-ollama-local-ai',
        title: 'Ollama Local AI（現AI Workspace）とは',
        content: [
          '**AI Workspace: LLM & Terminalは、自前のAIとクラウドAI向けのAndroidクライアント兼ルーターです。** [Google Playの掲載ページ](https://play.google.com/store/apps/details?id=com.llmproxy)は、LAN内や遠隔のOllamaサーバー接続、複数のクラウド事業者の一括管理、他の端末のリクエストを振り分けるローカルプロキシを説明しています。',
          '端末内でのモデル実行については、2つの文書の説明量が異なります。[プライバシーポリシー](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama)は、アプリ専用領域に保存するダウンロード済みGGUFモデルに触れています。現在のストア説明には、実行エンジンや端末ごとの対応モデルの記載がありません。',
          '用語を区別します。**Ollama**は別のオープンソースプロジェクト、**AI Workspace**（旧Ollama Local AI）は本記事のアプリ、**Ollamaサーバー**は自分で動かすOllamaです。',
        ],
        note: '同じ開発者は別アプリ[Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde)も公開しており、掲載文ではllama.cppでGGUFモデルを端末上で動かすとされます。パッケージが異なる別製品です。',
      },
      getIt: {
        id: 'get-it',
        title: '入手先',
        content: [
          '**掲載されている入手先はGoogle Playのみで、iOS版、デスクトップ版、GitHubリリースの案内はありません。**',
        ],
        columns: [
          'プラットフォーム',
          '入手先',
        ],
        rows: [
          {
            'プラットフォーム': 'Android',
            '入手先': '[Google Play](https://play.google.com/store/apps/details?id=com.llmproxy)',
          },
          {
            'プラットフォーム': 'iOS／デスクトップ',
            '入手先': '掲載ページでは提供なし',
          },
        ],
        note: '2026年12月13日の確認時、Google Playの表示はバージョン1.74、2026年11月28日更新でした。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '掲載文のクイックスタート',
        content: [
          '**開発者の手順は事業者の追加から始まり、LANプロキシの起動で終わります。** PromptQuorumはこの手順を実行していません。',
        ],
        numberedItems: [
          {
            title: '事業者を追加',
            whyItMatters: '自分のOllamaサーバーのアドレスを入力するか、クラウド事業者をキーで設定します。',
          },
          {
            title: 'ルーティングと制限',
            whyItMatters: '1分あたりのリクエスト数とトークン数の上限を設定し、必要ならAuto-Switchやオーケストレーターを有効にします。',
          },
          {
            title: '作業環境を調整',
            whyItMatters: 'MCPツール、メモリ、エージェントルールを設定するか、内蔵プロンプトモードを選びます。',
          },
          {
            title: 'LANプロキシを起動',
            whyItMatters: '別の端末からWebUIを開くか、デスクトップIDEをアプリのルーターに向けます。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '掲載されている機能',
        content: [
          '**すべて現在のストア説明に基づくもので、独立した検証はしていません。**',
        ],
        items: [
          '**LANルーター兼プロキシ。** 設定したクラウドと自前の接続先にリクエストを振り分けます。',
          '**Auto-Switchとオーケストレーター。** 上限に達すると別の事業者に切り替え、複数段階の作業を調整します。',
          '**複数端末のWebUI。** 同じネットワークのブラウザでチャットできます。',
          '**ログと制限。** APIログの可視化とRPM・TPMの上限設定。',
          '**MCP、エージェント、メモリ、ルール。** Model Context Protocolで外部ツールを接続します。',
          '**アプリビルダーとターミナル。** Webプロジェクトのプレビューと端末上のLinuxツール。',
          '**Ollamaクライアント。** 自分のサーバーのモデルとチャット・開発。',
          '**非対応。** ローカルモデルの画像生成は非対応と掲載されています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとデータセーフティ',
        content: [
          '**Google Playのデータセーフティ欄は収集も共有もないと申告していますが、開発者のプライバシーポリシーには解析、クラッシュ報告、広告の記載があります。** 同欄には通信の暗号化と、削除依頼ができない旨もあります。',
          '2026年11月26日付の[ポリシー](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama)によると、APIキーはAES-256で端末に保存し、会話はローカルDB、Androidのクラウドバックアップは無効です。あわせてFirebaseの解析とクラッシュ報告、無料版のGoogle AdMobとMeta Audience Networkによる広告（広告IDやIPアドレスを処理する場合あり）、TikTokのインストール計測、任意のGoogleログインが挙げられています。',
          'プロンプトの送り先は経路で決まります。外部や自前の事業者を使う場合、プロンプトと添付はスマホから直接送られ、その事業者の条件が適用されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公開ソースコードが見つからないため、上記はコードで確認できません。機密データを扱う前にご自身で挙動を確認してください。',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '利点と制約',
        columns: [
          '利点',
          '実際の利用での意味',
          '制約・注意点',
        ],
        rows: [
          {
            '利点': '複数の接続先を一つに',
            '実際の利用での意味': 'Ollamaサーバーとクラウドのキーをまとめて管理。',
            '制約・注意点': 'クラウド宛ての通信は外に出て、事業者の条件が適用されます。',
          },
          {
            '利点': 'スマホがルーターに',
            '実際の利用での意味': 'LAN内のデスクトップツールがスマホを経由できます。',
            '制約・注意点': 'スマホを起動し、同じネットワークで到達できる必要があります。',
          },
          {
            '利点': 'ターミナルとビルダー',
            '実際の利用での意味': '小さなWeb開発をスマホ上で試せます。',
            '制約・注意点': 'PromptQuorumは未テストで、性能値の公開もありません。',
          },
          {
            '利点': '無料版',
            '実際の利用での意味': '支払い前に試せます。',
            '制約・注意点': '広告があり、追加購入は別料金です。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**自宅でOllamaを動かしている人**で、Androidから使いたい場合。',
          '**複数のAI事業者を使う開発者**で、上限と切り替えをまとめたい場合。',
          '**スマホでターミナルとプレビューを試したい人**で、ソース未公開の未監査アプリを許容できる場合。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**ライセンスとソース。** 掲載ページにもポリシーにもライセンスや公開リポジトリの記載がありません。',
          '**端末上の性能。** ローカルモデルの最小RAM、エンジン、速度は未公開です。',
          '**APIのパス。** 現在の説明には記載がありません。',
          '**購入内容。** 価格帯とProプランはありますが、機能の内訳はありません。',
          '**プライバシーの監査。** 申告欄もポリシーも開発者の自己申告です。',
          '**iOSとデスクトップ。** アプリはAndroid専用です。',
        ],
      },
      ollamaOnAndroid: {
        id: 'ollama-on-android',
        title: 'AndroidスマホでOllamaを使う方法',
        content: [
          '**方法は3つです。PCのOllamaにクライアントでつなぐ、Termux内でOllamaを動かす、GGUFモデルを自分で動かすアプリを使う。** 1つ目はPCが計算します。',
          '1つ目の方法では、Ollamaは初期状態でそのPCからしか受け付けません。[OllamaのFAQ](https://docs.ollama.com/faq)に `OLLAMA_HOST` を `0.0.0.0:11434` にする手順があります。[ローカルAPIに認証はありません](https://docs.ollama.com/api/authentication)。信頼できるネットワークでのみ設定し、ポートをインターネットに公開しないでください。',
          'Termuxの公式リポジトリには[ollamaパッケージ](https://github.com/termux/termux-packages/tree/master/packages/ollama)があります。クライアント専用のオープンソースには[JHubi1のOllama App](https://github.com/JHubi1/ollama-app)（Apache-2.0）があり、最新のタグ付きリリース1.2.0は2024年9月14日です。',
        ],
        columns: [
          '方法',
          'モデルが動く場所',
          '必要なもの',
        ],
        rows: [
          {
            '方法': 'クライアント＋PC',
            'モデルが動く場所': 'PC上',
            '必要なもの': 'PCのOllama、同じネットワーク、AI Workspaceなどのクライアント',
          },
          {
            '方法': 'Termux内のOllama',
            'モデルが動く場所': 'スマホ上',
            '必要なもの': 'Termuxで `pkg install ollama` と `ollama serve`',
          },
          {
            '方法': '端末内GGUFアプリ',
            'モデルが動く場所': 'スマホ上',
            '必要なもの': 'PocketPal AIなどのアプリと十分なRAM・空き容量',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合・代替アプリ',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応OS': 'Android, iOS',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '端末内で動くオープンソースのチャット',
          },
          {
            'アプリ': '[Maid](/ja/power-local-llm/maid-review)',
            '対応OS': 'Android, iOS',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'ローカルGGUFか遠隔接続のオープンソースアプリ',
          },
          {
            'アプリ': '[RikkaHub](/ja/power-local-llm/rikkahub-review)',
            '対応OS': 'Android',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '複数事業者対応のチャットクライアント',
          },
          {
            'アプリ': '[Layla](/ja/power-local-llm/layla-review)',
            '対応OS': 'Android, iOS',
            '価格／ライセンス': '基本無料／非公開',
            '主な違い': 'コンパニオンとロールプレイ向け、クラウドは任意',
          },
        ],
        note: '他アプリの情報は変わりやすいため、価格とライセンスは各掲載ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ollama Local AIはOllamaのチームが作ったものですか？',
            a: 'いいえ。現在のAI Workspace: LLM & Terminalは独立したアプリで、Ollamaと提携も推奨もされていないと明記しています。自分のOllamaサーバーには接続できます。',
          },
          {
            q: 'Google PlayでOllama Local AIが見つからないのはなぜですか？',
            a: '掲載名がAI Workspace: LLM & Terminalに変わりました。パッケージIDはcom.llmproxy、開発者表記はFreeRouter Teamのままです。',
          },
          {
            q: '開発者は誰で、ウェブサイトはありますか？',
            a: 'Google PlayはFreeRouter Teamを掲載し、サポートのメール、ドイツの連絡先住所、shannsingh.comを示しています。Ollamaの開発元ではありません。',
          },
          {
            q: 'iPhoneやPCで使えますか？',
            a: '掲載ページではAndroidアプリのみです。同じネットワークの端末はブラウザでWebUIを開けます。',
          },
          {
            q: 'スマホ上でモデルを動かせますか？',
            a: 'プライバシーポリシーはダウンロードしたGGUFモデルに触れていますが、ストア説明にエンジンや詳細はありません。Ollamaやクラウドへの要求はサーバー側で処理されます。',
          },
          {
            q: 'デスクトップIDEと併用できますか？',
            a: '掲載文では、LAN内のデスクトップIDEをアプリのルーターに接続できるとされます。PromptQuorumは未確認です。',
          },
          {
            q: 'データはスマホ内に残りますか？',
            a: 'ポリシーによるとキーと会話は端末に保存されます。プロンプトは利用する事業者に送られ、解析、クラッシュ報告、広告の記載もあります。',
          },
          {
            q: 'オープンソースですか？',
            a: 'ライセンスも公開リポジトリも見つからないため、PromptQuorumはオープンソースと判断できません。',
          },
          {
            q: '料金はいくらですか？',
            a: 'インストールは無料で広告があります。2026年12月13日の日本のストアではアプリ内購入が1点￥2,540～￥5,300でした。購入前にご確認ください。',
          },
          {
            q: 'Ollamaとは何ですか？',
            a: 'Ollamaは、自分のPCで言語モデルを動かす別のオープンソースプロジェクトで、macOS、Windows、Linux、Dockerに対応します。本アプリは第三者のクライアントです。',
          },
          {
            q: 'AndroidスマホからOllamaを使うには？',
            a: 'PCでOllamaを動かし、OLLAMA_HOSTでネットワーク接続を許可して、クライアントにPCのアドレスとポート11434を入力します。Termuxに入れる方法もあります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Ollama Local AIは名称を変え、より幅広いツールになりました。自分のOllamaサーバーと複数のクラウド事業者を、ルーティング、上限設定、MCP、ターミナル付きの1つのAndroidアプリで扱いたいならAI Workspace: LLM & Terminalは候補になります。Google Playの表示は50K+ダウンロード、評価4.5、2026年11月28日更新でした。一方で公開ライセンスはなく、PromptQuorumは未テストで、ポリシーにはデータセーフティ欄にない解析と広告の記載があります。監査できるコードやiOS対応が必要なら[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)か[Maid](/ja/power-local-llm/maid-review)から始めてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Google PlayのAI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy)：説明、開発者、バージョン、更新日、価格帯、評価、データセーフティ。',
          '[開発者のプライバシーポリシー](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama)：保存、権限、解析、広告、第三者事業者。',
          '[開発者サイト](https://shannsingh.com)と[Llama.cpp Local AI LLMの掲載ページ](https://play.google.com/store/apps/details?id=com.llamaappde)。',
          '[OllamaのREADME](https://github.com/ollama/ollama)、[FAQ](https://docs.ollama.com/faq)、[API認証](https://docs.ollama.com/api/authentication)。',
          '[Termuxのollamaパッケージ](https://github.com/termux/termux-packages/tree/master/packages/ollama)と[Ollama App](https://github.com/JHubi1/ollama-app)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[AndroidのローカルAIガイド](/ja/power-local-llm/local-ai-on-android-guide)：スマホでローカルAIを使う方法。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review)：端末内で動くオープンソースのチャット。',
          '[Maidレビュー](/ja/power-local-llm/maid-review)：ローカルGGUFと遠隔接続に対応。',
          '[RikkaHubレビュー](/ja/power-local-llm/rikkahub-review)：複数事業者対応のAndroidクライアント。',
          '[LiteLLMレビュー](/ja/power-local-llm/litellm-review)：サーバー側で窓口を一本化する方法。',
          '[2026年版Android向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-android-2026)：まとめ。',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-02',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ollama-local-ai-review-hero-pt.webp',
    title: 'Ollama Local AI: análise do app, agora AI Workspace',
    seoTitle: 'Análise Ollama Local AI: agora AI Workspace no Android',
    intro: 'O Ollama Local AI, um app Android independente e de terceiros, agora aparece no Google Play como [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy) (mesmo pacote com.llmproxy, desenvolvedor FreeRouter Team). Não é o software Ollama nem é feito pelo projeto Ollama. A página descreve um cliente para seus servidores Ollama e IA na nuvem, roteador e proxy na LAN, MCP e agentes, terminal Linux e criador de apps. Esta análise usa a página da loja, a política de privacidade e o site do desenvolvedor, lidos em 13 de dezembro de 2026. A PromptQuorum não testou o app.',
    metaDescription: 'Ollama Local AI agora é AI Workspace: LLM & Terminal, app Android para servidores Ollama e IA na nuvem. Recursos, preço, privacidade e Ollama.',
    twitterDescription: 'O Ollama Local AI virou AI Workspace: LLM & Terminal. O que o app faz, quanto custa, o que diz a política de privacidade e como usar o Ollama no celular.',
    audience: 'Usuários de Android e desenvolvedores que querem acessar seu servidor Ollama ou IA na nuvem pelo celular e saber o que o desenvolvedor realmente documenta.',
    readTime: '9 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ollama Local AI análise',
    targetKeywords: [
      'ollama android',
      'ollama para android',
      'o que é ollama',
      'ollama ai android',
      'ollama local ai',
      'ai workspace llm terminal',
      'com.llmproxy',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**O Ollama Local AI agora se chama AI Workspace: LLM & Terminal, um app Android independente da FreeRouter Team que se conecta ao seu servidor Ollama ou a IA na nuvem e pode rotear pedidos de outros aparelhos da rede.** Não é o app do projeto Ollama. Segundo a loja, com um servidor Ollama ou API externa o modelo não roda no celular. Não há licença nem código publicados: trate-o como não auditado.',
    quickAnswerTop: {
      pt: {
        question: 'O Ollama Local AI é o app oficial do Ollama para Android?',
        answer: 'Não. É um app de terceiros, agora chamado AI Workspace: LLM & Terminal, e a própria página diz que não é afiliado ao Ollama nem endossado por ele. O Ollama publica software para macOS, Windows, Linux e Docker; o README não lista app para Android.',
        bullets: [
          'Novo nome: o mesmo pacote com.llmproxy agora é AI Workspace: LLM & Terminal.',
          'Conecta-se ao seu servidor Ollama ou a IA na nuvem e roteia pedidos no Wi-Fi.',
          'Só Android; versão grátis com anúncios, compras de R$ 75,99 a R$ 169,99 por item (13 de dezembro de 2026).',
          'Google Play em 13 de dezembro de 2026: 50 mil+ downloads, 4,5 em 561 avaliações, atualizado em 28 de novembro de 2026.',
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
        label: 'O que é?',
        anchor: 'what-is-ollama-local-ai',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Início rápido',
        anchor: 'getting-started',
      },
      {
        label: 'Recursos listados',
        anchor: 'key-features',
      },
      {
        label: 'Privacidade e segurança de dados',
        anchor: 'privacy',
      },
      {
        label: 'Prós e limites',
        anchor: 'tradeoffs',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não verificamos',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Usar Ollama no Android',
        anchor: 'ollama-on-android',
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
        label: 'Leia também',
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
            text: 'O Ollama Local AI, agora AI Workspace: LLM & Terminal, é um app Android da FreeRouter Team para servidores Ollama e IA na nuvem, sem vínculo com o Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, informa o endereço do seu servidor Ollama ou uma chave de API na nuvem e conversa. Ao iniciar o proxy local, outros aparelhos da rede podem enviar pedidos pelo celular. O processamento fica no servidor ou no provedor, não no telefone.',
          },
        ],
        items: [
          'Nome e autor: [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy), antes Ollama Local AI, da FreeRouter Team (categoria Produtividade), com [site do desenvolvedor](https://shannsingh.com).',
          'Última atualização: 28 de novembro de 2026, versão 1.74 segundo o Google Play.',
          'Preço: versão grátis com anúncios; compras de R$ 75,99 a R$ 169,99 por item na loja brasileira (13 de dezembro de 2026).',
          'Funções centrais: cliente de Ollama e IA na nuvem, roteador e proxy na LAN, MCP, terminal Linux, criador de apps.',
          'Loja em 13 de dezembro de 2026: 50 mil+ downloads e 4,5 estrelas em 561 avaliações.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Atenção à confusão: o nome antigo tinha "Ollama", mas o app é independente. Ele não é feito, patrocinado nem endossado pelo [projeto Ollama](https://ollama.com). Pode se conectar a servidores Ollama, mas não é o software Ollama.',
          },
          {
            type: 'note',
            text: 'A PromptQuorum não testou nem mediu o app. Os recursos abaixo são declarações do desenvolvedor.',
          },
        ],
      },
      overview: {
        id: 'what-is-ollama-local-ai',
        title: 'O que é o Ollama Local AI (agora AI Workspace)?',
        content: [
          '**O AI Workspace: LLM & Terminal é um cliente e roteador Android para IA própria e na nuvem.** A [página no Google Play](https://play.google.com/store/apps/details?id=com.llmproxy) descreve conexões com servidores Ollama na LAN ou remotos, vários provedores em um painel e um proxy local que roteia pedidos de outros aparelhos.',
          'Sobre rodar modelos no celular, os dois documentos dizem coisas em níveis diferentes. A [política de privacidade](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama) cita modelos GGUF baixados no armazenamento privado do app. A descrição atual não explica qual motor os executa nem quais modelos cabem em cada aparelho.',
          'Três termos são separados aqui: **Ollama** é o projeto de código aberto independente; **AI Workspace** (antes Ollama Local AI) é o app analisado; um **servidor Ollama** é uma instalação do Ollama que você mantém.',
        ],
        note: 'O desenvolvedor também publica outro app, [Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde), que segundo sua página roda modelos GGUF no celular com llama.cpp. É um produto diferente, com pacote próprio.',
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**A página indica um único canal, o Google Play; não há versão para iOS ou desktop nem release no GitHub.**',
        ],
        columns: [
          'Plataforma',
          'Onde obter',
        ],
        rows: [
          {
            Plataforma: 'Android',
            'Onde obter': '[Google Play](https://play.google.com/store/apps/details?id=com.llmproxy)',
          },
          {
            Plataforma: 'iOS / desktop',
            'Onde obter': 'Não oferecido, segundo a página',
          },
        ],
        note: 'O Google Play mostrava a versão 1.74, atualizada em 28 de novembro de 2026, quando lido em 13 de dezembro de 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Início rápido segundo a página',
        content: [
          '**O guia do desenvolvedor começa ao adicionar um provedor e termina no proxy da LAN.** A PromptQuorum não executou esses passos.',
        ],
        numberedItems: [
          {
            title: 'Adicionar provedores',
            whyItMatters: 'Informe o endereço do seu servidor Ollama ou configure um provedor na nuvem com a chave.',
          },
          {
            title: 'Definir rotas e limites',
            whyItMatters: 'Defina limites de pedidos e tokens por minuto e, se quiser, ative o Auto-Switch ou o modo Orquestrador.',
          },
          {
            title: 'Personalizar o espaço',
            whyItMatters: 'Ative ferramentas MCP, memória e regras de agentes ou escolha um modo de prompt pronto.',
          },
          {
            title: 'Iniciar o proxy',
            whyItMatters: 'Abra a WebUI em outro aparelho ou aponte uma IDE de desktop para o roteador do app.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos listados',
        content: [
          '**Todos os itens vêm da descrição atual; nenhum foi testado de forma independente.**',
        ],
        items: [
          '**Roteador e proxy na LAN.** Distribui pedidos entre provedores na nuvem e próprios.',
          '**Auto-Switch e Orquestrador.** Troca de provedor quando a cota acaba e coordena tarefas em etapas.',
          '**WebUI em vários aparelhos.** O chat abre no navegador dentro da mesma rede.',
          '**Logs e limites.** Registros visuais de API e tetos de RPM e TPM.',
          '**MCP, agentes, memória e regras.** Ferramentas externas via Model Context Protocol e regras persistentes.',
          '**Criador de apps e terminal.** Projetos web com prévia e ferramentas Linux no celular.',
          '**Cliente Ollama.** Converse e crie com os modelos dos seus servidores.',
          '**Fora do app.** A página diz que não há geração de imagens com modelos locais.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e segurança de dados',
        content: [
          '**A seção Segurança dos dados do Google Play declara que nada é coletado ou compartilhado, mas a política de privacidade descreve análise, relatórios de falhas e anúncios.** A seção ainda informa criptografia em trânsito e que não há pedido de exclusão.',
          'A [política](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama), de 26 de novembro de 2026, diz que as chaves de API ficam no aparelho com AES-256, as conversas em banco local e o backup em nuvem do Android fica desligado. Ela também cita análise e relatórios do Firebase, anúncios na versão grátis via Google AdMob e Meta Audience Network (que podem tratar o ID de publicidade e o IP), atribuição de instalação do TikTok e login opcional com Google.',
          'O destino do seu prompt depende da rota. Com provedor externo ou próprio, prompts e anexos saem do celular para ele, sob os termos dele.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não foi encontrado código-fonte público, então essas declarações não podem ser conferidas no código. Verifique o comportamento antes de usar dados sigilosos.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Benefícios e limitações',
        columns: [
          'Benefício',
          'Na prática',
          'Limitação / ressalva',
        ],
        rows: [
          {
            'Benefício': 'Vários backends em um app',
            'Na prática': 'Servidores Ollama e chaves de nuvem juntos.',
            'Limitação / ressalva': 'Pedidos à nuvem saem da sua rede e seguem os termos do provedor.',
          },
          {
            'Benefício': 'Celular como roteador',
            'Na prática': 'Ferramentas de desktop da rede passam pelo celular.',
            'Limitação / ressalva': 'O aparelho precisa ficar ligado e acessível.',
          },
          {
            'Benefício': 'Terminal e criador de apps',
            'Na prática': 'Pequenos projetos web no próprio celular.',
            'Limitação / ressalva': 'Não testado pela PromptQuorum; sem números publicados.',
          },
          {
            'Benefício': 'Versão grátis',
            'Na prática': 'Dá para experimentar sem pagar.',
            'Limitação / ressalva': 'Exibe anúncios; compras são cobradas à parte.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Quem já roda Ollama em casa** e quer acessá-lo pelo Android.',
          '**Desenvolvedores com vários provedores de IA** que querem limites e troca automática num só lugar.',
          '**Curiosos que querem terminal e prévia no celular** e aceitam um app não auditado e sem código publicado.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não verificamos',
        items: [
          '**Licença e código.** Nem a página nem a política indicam licença ou repositório público.',
          '**Desempenho local.** Sem RAM mínima, motor ou velocidade publicados para modelos locais.',
          '**Caminhos de API.** A descrição atual não os lista.',
          '**Conteúdo das compras.** Há faixa de preço e planos Pro, sem divisão de recursos.',
          '**Auditoria de privacidade.** Formulário e política são declarações do desenvolvedor.',
          '**iOS e desktop.** O app é só para Android.',
        ],
      },
      ollamaOnAndroid: {
        id: 'ollama-on-android',
        title: 'Como usar o Ollama em um celular Android',
        content: [
          '**Há três caminhos: um cliente ligado ao Ollama no computador, o Ollama dentro do Termux ou um app que roda modelos GGUF.** No primeiro, o computador processa.',
          'No primeiro caminho, o Ollama por padrão só atende no próprio computador. O [FAQ do Ollama](https://docs.ollama.com/faq) explica como definir `OLLAMA_HOST` como `0.0.0.0:11434`. A [API local não exige autenticação](https://docs.ollama.com/api/authentication): faça isso só em rede confiável e nunca exponha a porta à internet.',
          'O Termux tem um [pacote ollama](https://github.com/termux/termux-packages/tree/master/packages/ollama) no repositório oficial. Um cliente puro de código aberto é o [Ollama App de JHubi1](https://github.com/JHubi1/ollama-app) (Apache-2.0); a última versão marcada, 1.2.0, é de 14 de setembro de 2024.',
        ],
        columns: [
          'Caminho',
          'Onde o modelo roda',
          'O que você precisa',
        ],
        rows: [
          {
            Caminho: 'App cliente e computador',
            'Onde o modelo roda': 'No computador',
            'O que você precisa': 'Ollama no computador, mesma rede e um cliente como o AI Workspace',
          },
          {
            Caminho: 'Ollama no Termux',
            'Onde o modelo roda': 'No celular',
            'O que você precisa': 'Termux, depois `pkg install ollama` e `ollama serve`',
          },
          {
            Caminho: 'App GGUF no aparelho',
            'Onde o modelo roda': 'No celular',
            'O que você precisa': 'Um app como o PocketPal AI, além de RAM e espaço livres',
          },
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
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'Android, iOS',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Chat de código aberto no aparelho',
          },
          {
            App: '[Maid](/pt/power-local-llm/maid-review)',
            Plataformas: 'Android, iOS',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App aberto para GGUF local ou provedores remotos',
          },
          {
            App: '[RikkaHub](/pt/power-local-llm/rikkahub-review)',
            Plataformas: 'Android',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Cliente de chat com vários provedores',
          },
          {
            App: '[Layla](/pt/power-local-llm/layla-review)',
            Plataformas: 'Android, iOS',
            'Preço / licença': 'Freemium / fechado',
            'Principal diferença': 'Companheiro e roleplay com modo nuvem opcional',
          },
        ],
        note: 'Os dados mudam com frequência; confirme preço e licença em cada página.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Ollama Local AI é feito pela equipe do Ollama?',
            a: 'Não. O app, agora AI Workspace: LLM & Terminal, se declara independente, sem afiliação nem endosso do Ollama. Ele pode se conectar ao seu servidor Ollama.',
          },
          {
            q: 'Por que não encontro mais o Ollama Local AI no Google Play?',
            a: 'A página foi renomeada para AI Workspace: LLM & Terminal. O ID continua com.llmproxy e o desenvolvedor, FreeRouter Team.',
          },
          {
            q: 'Quem faz o app e há um site?',
            a: 'O Google Play lista a FreeRouter Team, com e-mail de suporte, endereço na Alemanha e o site shannsingh.com. Não é o criador do Ollama.',
          },
          {
            q: 'Funciona em iPhone ou computador?',
            a: 'Segundo a página, não: só há app Android. Outros aparelhos da rede podem abrir a WebUI no navegador.',
          },
          {
            q: 'Ele roda modelos no celular?',
            a: 'A política de privacidade cita modelos GGUF baixados, mas a descrição não informa motor nem detalhes. Pedidos a Ollama e nuvem são processados no servidor ou provedor.',
          },
          {
            q: 'Posso usar com uma IDE de desktop?',
            a: 'A página diz que uma IDE de desktop na rede local pode se conectar ao roteador do app. A PromptQuorum não testou isso.',
          },
          {
            q: 'Meus dados ficam no celular?',
            a: 'Chaves e conversas ficam no aparelho, segundo a política. Os prompts vão ao provedor usado, e a política também descreve análise, falhas e anúncios.',
          },
          {
            q: 'É de código aberto?',
            a: 'Não foi encontrada licença nem repositório público, então a PromptQuorum não pode chamá-lo de código aberto.',
          },
          {
            q: 'Quanto custa?',
            a: 'A instalação é grátis, com anúncios. Em 13 de dezembro de 2026, a loja brasileira mostrava compras de R$ 75,99 a R$ 169,99 por item. Confira antes de comprar.',
          },
          {
            q: 'O que é o Ollama?',
            a: 'O Ollama é um projeto de código aberto independente para rodar modelos de linguagem no seu computador, com versões para macOS, Windows, Linux e Docker. Este app é um cliente de terceiros.',
          },
          {
            q: 'Como uso o Ollama a partir de um celular Android?',
            a: 'Rode o Ollama no computador, libere o acesso pela rede com OLLAMA_HOST e informe o endereço e a porta 11434 em um cliente. Ou instale o Ollama no Termux.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'Com nome novo, o Ollama Local AI virou uma ferramenta mais ampla. O AI Workspace: LLM & Terminal vale um teste se você quer um app Android para seu servidor Ollama e vários provedores, com roteamento, limites, MCP e terminal. O Google Play mostrava 50 mil+ downloads, nota 4,5 e atualização em 28 de novembro de 2026. Contra: não há licença pública, a PromptQuorum não testou o app e a política de privacidade descreve análise e anúncios que a seção Segurança dos dados não menciona. Para código auditável ou iOS, comece por [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Maid](/pt/power-local-llm/maid-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[AI Workspace: LLM & Terminal no Google Play](https://play.google.com/store/apps/details?id=com.llmproxy): descrição, desenvolvedor, versão, atualização, preços, avaliações, segurança dos dados.',
          '[Política de privacidade](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama): armazenamento, permissões, análise, anúncios e terceiros.',
          '[Site do desenvolvedor](https://shannsingh.com) e [página do Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde).',
          '[README do Ollama](https://github.com/ollama/ollama), [FAQ](https://docs.ollama.com/faq) e [autenticação da API](https://docs.ollama.com/api/authentication).',
          '[Pacote ollama do Termux](https://github.com/termux/termux-packages/tree/master/packages/ollama) e [Ollama App](https://github.com/JHubi1/ollama-app).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[IA local no Android](/pt/power-local-llm/local-ai-on-android-guide): caminhos para IA local no celular.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review): chat aberto no aparelho.',
          '[Análise do Maid](/pt/power-local-llm/maid-review): app aberto para GGUF local ou remoto.',
          '[Análise do RikkaHub](/pt/power-local-llm/rikkahub-review): cliente Android com vários provedores.',
          '[Análise do LiteLLM](/pt/power-local-llm/litellm-review): o caminho no servidor para um único endpoint.',
          '[Melhores apps de LLM local para Android em 2026](/pt/power-local-llm/best-local-llm-apps-android-2026): o panorama.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-02',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ollama-local-ai-review-hero-ar.webp',
    title: 'مراجعة Ollama Local AI: أصبح الآن AI Workspace',
    seoTitle: 'مراجعة Ollama Local AI: أصبح AI Workspace',
    intro: 'تطبيق Ollama Local AI، وهو تطبيق أندرويد مستقل من طرف ثالث، مدرج الآن في Google Play باسم [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy) (الحزمة نفسها com.llmproxy والمطوّر FreeRouter Team). وهو ليس برنامج Ollama ولا من إنتاج مشروع Ollama. تصف الصفحة عميلاً لخوادم Ollama الخاصة بك ولخدمات الذكاء الاصطناعي السحابية، وموجّهاً ووكيلاً على الشبكة المحلية، وMCP ووكلاء، وطرفية Linux، وأداة لبناء التطبيقات. تستند المراجعة إلى صفحة المتجر وسياسة الخصوصية وموقع المطوّر كما قُرئت في 13 ديسمبر 2026. لم تختبر PromptQuorum التطبيق.',
    metaDescription: 'أصبح Ollama Local AI باسم AI Workspace: LLM & Terminal، تطبيق أندرويد لخوادم Ollama والذكاء السحابي. الميزات والسعر والخصوصية وOllama على الهاتف.',
    twitterDescription: 'غيّر Ollama Local AI اسمه إلى AI Workspace: LLM & Terminal. ماذا يقدّم الآن، وكم يكلّف، وما تقوله سياسة خصوصيته، وكيف تستخدم Ollama على الهاتف.',
    audience: 'مستخدمو أندرويد والمطوّرون الراغبون في الوصول إلى خادم Ollama أو خدمة سحابية من الهاتف ومعرفة ما يوثّقه المطوّر فعلاً.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Ollama Local AI',
    targetKeywords: [
      'ollama أندرويد',
      'تطبيق ollama للأندرويد',
      'ollama على الهاتف',
      'ollama local ai',
      'ai workspace llm terminal',
      'com.llmproxy',
      'freerouter team',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**أصبح اسم Ollama Local AI الآن AI Workspace: LLM & Terminal، وهو تطبيق أندرويد مستقل من FreeRouter Team يتصل بخادم Ollama الخاص بك أو بالذكاء السحابي ويمكنه تمرير طلبات الأجهزة الأخرى على الشبكة.** وهو ليس تطبيق مشروع Ollama. تقول صفحة المتجر إن النموذج لا يعمل على الهاتف عند استخدام خادم Ollama أو واجهة خارجية. لا ترخيص ولا شيفرة مصدرية منشورة، فتعامل معه على أنه غير مدقَّق.',
    quickAnswerTop: {
      ar: {
        question: 'هل Ollama Local AI هو تطبيق Ollama الرسمي لأندرويد؟',
        answer: 'لا. إنه تطبيق من طرف ثالث يحمل الآن اسم AI Workspace: LLM & Terminal، وتذكر صفحته أنه غير تابع لـ Ollama ولا معتمَد منه. ينشر Ollama برامجه لأنظمة macOS وWindows وLinux وDocker، ولا يذكر ملف README أي تطبيق أندرويد.',
        bullets: [
          'اسم جديد: الحزمة نفسها com.llmproxy صارت AI Workspace: LLM & Terminal.',
          'يتصل بخادم Ollama أو الذكاء السحابي ويمرّر الطلبات عبر Wi-Fi.',
          'لأندرويد فقط؛ مجاني مع إعلانات، ومشتريات من 64.99 إلى 129.99 ر.س للعنصر (13 ديسمبر 2026).',
          'في Google Play يوم 13 ديسمبر 2026: أكثر من 50 ألف تنزيل، 4.5 من 561 تقييماً، وتحديث في 28 نوفمبر 2026.',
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
        label: 'ما هو التطبيق',
        anchor: 'what-is-ollama-local-ai',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'البدء السريع',
        anchor: 'getting-started',
      },
      {
        label: 'الميزات المذكورة',
        anchor: 'key-features',
      },
      {
        label: 'الخصوصية وأمان البيانات',
        anchor: 'privacy',
      },
      {
        label: 'المزايا والقيود',
        anchor: 'tradeoffs',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما تعذّر التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'استخدام Ollama على أندرويد',
        anchor: 'ollama-on-android',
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
            text: 'تطبيق Ollama Local AI، المسمّى الآن AI Workspace: LLM & Terminal، من FreeRouter Team لخوادم Ollama والذكاء السحابي، ولا صلة له بمشروع Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتدخل عنوان خادم Ollama أو مفتاح واجهة سحابية ثم تحادث. وعند تشغيل الوكيل المحلي تستطيع أجهزة أخرى على الشبكة إرسال طلباتها عبر الهاتف. المعالجة تتم على الخادم أو لدى المزوّد لا على الهاتف.',
          },
        ],
        items: [
          'الاسم والمطوّر: [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy)، المعروف سابقاً باسم Ollama Local AI، من FreeRouter Team (فئة الإنتاجية)، وله [موقع للمطوّر](https://shannsingh.com).',
          'آخر تحديث: 28 نوفمبر 2026، والإصدار 1.74 بحسب Google Play.',
          'السعر: نسخة مجانية مع إعلانات؛ المشتريات من 64.99 إلى 129.99 ر.س للعنصر في السعودية، ومن $14.99 إلى $29.99 في أمريكا (13 ديسمبر 2026).',
          'المهام الأساسية: عميل لـ Ollama والذكاء السحابي، وموجّه ووكيل على الشبكة، وMCP، وطرفية Linux، وبناء تطبيقات.',
          'بيانات المتجر في 13 ديسمبر 2026: أكثر من 50 ألف تنزيل و4.5 نجوم من 561 تقييماً.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تنبيه للتشابه: كان الاسم القديم يتضمن «Ollama»، لكن التطبيق مستقل، ولا يطوّره [مشروع Ollama](https://ollama.com) ولا يرعاه ولا يعتمده. يمكنه الاتصال بخوادم Ollama لكنه ليس برنامج Ollama.',
          },
          {
            type: 'note',
            text: 'لم تختبر PromptQuorum التطبيق ولم تقِس أداءه. الميزات التالية تصريحات المطوّر نفسه.',
          },
        ],
      },
      overview: {
        id: 'what-is-ollama-local-ai',
        title: 'ما هو Ollama Local AI (المسمّى الآن AI Workspace)؟',
        content: [
          '**AI Workspace: LLM & Terminal عميل وموجّه على أندرويد للذكاء المستضاف ذاتياً والسحابي.** تصف [صفحته في Google Play](https://play.google.com/store/apps/details?id=com.llmproxy) الاتصال بخوادم Ollama على الشبكة المحلية أو البعيدة، وإدارة مزوّدين سحابيين في لوحة واحدة، ووكيلاً محلياً يوزّع طلبات الأجهزة الأخرى.',
          'أما تشغيل النماذج على الهاتف فيختلف مقدار ما يقوله المستندان. تذكر [سياسة الخصوصية](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama) نماذج GGUF منزّلة تُحفظ في مساحة التطبيق الخاصة، ولا يوضّح وصف المتجر الحالي المحرّك الذي يشغّلها ولا النماذج المناسبة لكل هاتف.',
          'نفرّق هنا بين: **Ollama** المشروع مفتوح المصدر المستقل، و**AI Workspace** (Ollama Local AI سابقاً) التطبيق موضوع المراجعة، و**خادم Ollama** وهو تثبيت تشغّله بنفسك.',
        ],
        note: 'ينشر المطوّر أيضاً تطبيقاً منفصلاً هو [Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde)، وتقول صفحته إنه يشغّل نماذج GGUF على الهاتف عبر llama.cpp. إنه منتج مختلف بحزمة خاصة.',
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على التطبيق',
        content: [
          '**تذكر الصفحة قناة واحدة هي Google Play، دون نسخة iOS أو سطح مكتب أو إصدار على GitHub.**',
        ],
        columns: [
          'المنصة',
          'مكان الحصول عليه',
        ],
        rows: [
          {
            'المنصة': 'أندرويد',
            'مكان الحصول عليه': '[Google Play](https://play.google.com/store/apps/details?id=com.llmproxy)',
          },
          {
            'المنصة': 'iOS / سطح المكتب',
            'مكان الحصول عليه': 'غير متاح بحسب الصفحة',
          },
        ],
        note: 'عرض Google Play الإصدار 1.74 المحدَّث في 28 نوفمبر 2026 عند القراءة يوم 13 ديسمبر 2026.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'البدء السريع بحسب صفحة المتجر',
        content: [
          '**يبدأ دليل المطوّر بإضافة مزوّد وينتهي بتشغيل وكيل الشبكة.** لم تنفّذ PromptQuorum هذه الخطوات.',
        ],
        numberedItems: [
          {
            title: 'إضافة المزوّدين',
            whyItMatters: 'أدخل عنوان خادم Ollama الخاص بك أو أعدّ مزوّداً سحابياً بمفتاحه.',
          },
          {
            title: 'ضبط التوجيه والحدود',
            whyItMatters: 'حدّد الطلبات والرموز في الدقيقة، وفعّل عند الحاجة Auto-Switch أو وضع التنسيق.',
          },
          {
            title: 'تخصيص مساحة العمل',
            whyItMatters: 'فعّل أدوات MCP والذاكرة وقواعد الوكلاء، أو اختر أحد أوضاع الأوامر الجاهزة.',
          },
          {
            title: 'تشغيل وكيل الشبكة',
            whyItMatters: 'افتح الواجهة من جهاز آخر أو وجّه بيئة تطوير مكتبية إلى موجّه التطبيق.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات المذكورة في الصفحة',
        content: [
          '**كل ما يلي من وصف المتجر الحالي، ولم يُتحقق منه بشكل مستقل.**',
        ],
        items: [
          '**موجّه ووكيل على الشبكة.** يوزّع الطلبات على المزوّدين السحابيين والمستضافين ذاتياً.',
          '**Auto-Switch ووضع التنسيق.** يبدّل المزوّد عند بلوغ الحصة وينسّق المهام متعددة الخطوات.',
          '**واجهة ويب متعددة الأجهزة.** تُفتح المحادثة من المتصفح داخل الشبكة نفسها.',
          '**سجلات وحدود.** سجلات مرئية للطلبات وسقوف RPM وTPM.',
          '**MCP ووكلاء وذاكرة وقواعد.** أدوات خارجية عبر Model Context Protocol.',
          '**بناء تطبيقات وطرفية.** معاينة مشاريع الويب وأدوات Linux على الهاتف.',
          '**عميل Ollama.** المحادثة والتطوير مع نماذج خوادمك.',
          '**غير متوفر.** تذكر الصفحة أن توليد الصور بالنماذج المحلية غير مدعوم.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وأمان البيانات',
        content: [
          '**يصرّح قسم أمان البيانات في Google Play بعدم جمع البيانات أو مشاركتها، بينما تصف سياسة الخصوصية التحليلات وتقارير الأعطال والإعلانات.** ويذكر القسم أيضاً التشفير أثناء النقل وتعذّر طلب الحذف.',
          'تفيد [السياسة](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama) المؤرخة 26 نوفمبر 2026 بأن مفاتيح الواجهات محفوظة على الجهاز بتشفير AES-256، والمحادثات في قاعدة محلية، والنسخ السحابي في أندرويد معطّل. وتذكر كذلك تحليلات Firebase وتقارير الأعطال، وإعلانات النسخة المجانية عبر Google AdMob وMeta Audience Network (وقد تعالج معرّف الإعلانات وعنوان IP)، وقياس التثبيت من TikTok، وتسجيل دخول اختيارياً بحساب Google.',
          'وجهة طلبك تتوقف على المسار. فمع مزوّد خارجي أو مستضاف ذاتياً تُرسل الأوامر والمرفقات من الهاتف إليه وتخضع لشروطه.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يُعثر على شيفرة مصدرية عامة، فلا يمكن التحقق من هذه التصريحات في الكود. تأكد من سلوك التطبيق بنفسك قبل إدخال بيانات سرية.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المزايا والقيود',
        columns: [
          'الميزة',
          'المعنى في الاستخدام',
          'القيد / التحفّظ',
        ],
        rows: [
          {
            'الميزة': 'عدة خلفيات في تطبيق',
            'المعنى في الاستخدام': 'خوادم Ollama ومفاتيح السحابة في مكان واحد.',
            'القيد / التحفّظ': 'الطلبات السحابية تغادر شبكتك وتخضع لشروط المزوّد.',
          },
          {
            'الميزة': 'الهاتف كموجّه',
            'المعنى في الاستخدام': 'أدوات سطح المكتب على الشبكة تمر عبر الهاتف.',
            'القيد / التحفّظ': 'يجب أن يبقى الهاتف يعمل ومتاحاً على الشبكة.',
          },
          {
            'الميزة': 'طرفية وأداة بناء',
            'المعنى في الاستخدام': 'مشاريع ويب صغيرة على الهاتف.',
            'القيد / التحفّظ': 'لم تختبرها PromptQuorum ولا أرقام أداء منشورة.',
          },
          {
            'الميزة': 'نسخة مجانية',
            'المعنى في الاستخدام': 'تجربة قبل الدفع.',
            'القيد / التحفّظ': 'تعرض إعلانات، والمشتريات مدفوعة بشكل منفصل.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يشغّل Ollama في المنزل** ويريد الوصول إليه من أندرويد.',
          '**مطوّرون يستخدمون عدة مزوّدين** ويريدون الحدود والتبديل في مكان واحد.',
          '**هواة يريدون طرفية ومعاينة على الهاتف** ويقبلون تطبيقاً غير مدقَّق بلا شيفرة منشورة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما تعذّر التحقق منه',
        items: [
          '**الترخيص والشيفرة.** لا تذكر الصفحة ولا السياسة ترخيصاً أو مستودعاً عاماً.',
          '**الأداء على الجهاز.** لا حد أدنى للذاكرة ولا محرّك أو سرعة منشورة للنماذج المحلية.',
          '**مسارات الواجهة.** لا يسردها الوصف الحالي.',
          '**محتوى المشتريات.** يوجد نطاق أسعار وخطط Pro دون توزيع للميزات.',
          '**تدقيق الخصوصية.** النموذج والسياسة تصريحات من المطوّر.',
          '**iOS وسطح المكتب.** التطبيق لأندرويد فقط.',
        ],
      },
      ollamaOnAndroid: {
        id: 'ollama-on-android',
        title: 'كيف تستخدم Ollama على هاتف أندرويد',
        content: [
          '**هناك ثلاثة طرق: عميل متصل بـ Ollama على حاسوبك، أو Ollama داخل Termux، أو تطبيق يشغّل نماذج GGUF بنفسه.** في الأولى يتولى الحاسوب المعالجة.',
          'في الطريقة الأولى يستمع Ollama افتراضياً للحاسوب نفسه فقط. تشرح [أسئلة Ollama الشائعة](https://docs.ollama.com/faq) كيفية ضبط `OLLAMA_HOST` على `0.0.0.0:11434`. [الواجهة المحلية لا تتطلب مصادقة](https://docs.ollama.com/api/authentication)، فافعل ذلك في شبكة موثوقة فقط ولا تفتح المنفذ على الإنترنت.',
          'يوفّر Termux [حزمة ollama](https://github.com/termux/termux-packages/tree/master/packages/ollama) في مستودعه الرسمي. وهناك عميل مفتوح المصدر فقط هو [Ollama App من JHubi1](https://github.com/JHubi1/ollama-app) (Apache-2.0)، وآخر إصدار موسوم له 1.2.0 بتاريخ 14 سبتمبر 2024.',
        ],
        columns: [
          'الطريقة',
          'مكان تشغيل النموذج',
          'ما تحتاجه',
        ],
        rows: [
          {
            'الطريقة': 'تطبيق عميل وحاسوب',
            'مكان تشغيل النموذج': 'على الحاسوب',
            'ما تحتاجه': 'Ollama على الحاسوب وشبكة واحدة وعميل مثل AI Workspace',
          },
          {
            'الطريقة': 'Ollama داخل Termux',
            'مكان تشغيل النموذج': 'على الهاتف',
            'ما تحتاجه': 'Termux ثم `pkg install ollama` و`ollama serve`',
          },
          {
            'الطريقة': 'تطبيق GGUF على الجهاز',
            'مكان تشغيل النموذج': 'على الهاتف',
            'ما تحتاجه': 'تطبيق مثل PocketPal AI وذاكرة ومساحة كافيتان',
          },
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
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'Android, iOS',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'عميل محادثة مفتوح المصدر على الجهاز',
          },
          {
            'التطبيق': '[Maid](/ar/power-local-llm/maid-review)',
            'المنصات': 'Android, iOS',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'تطبيق مفتوح لنماذج GGUF المحلية أو مزوّدين بعيدين',
          },
          {
            'التطبيق': '[RikkaHub](/ar/power-local-llm/rikkahub-review)',
            'المنصات': 'Android',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'عميل محادثة متعدد المزوّدين',
          },
          {
            'التطبيق': '[Layla](/ar/power-local-llm/layla-review)',
            'المنصات': 'Android, iOS',
            'السعر / الترخيص': 'مجاني جزئياً / مغلق المصدر',
            'الفرق الأساسي': 'مرافق وتقمّص أدوار مع وضع سحابي اختياري',
          },
        ],
        note: 'تتغير تفاصيل التطبيقات كثيراً؛ تأكد من السعر والترخيص في صفحة كل منها.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Ollama Local AI من فريق Ollama؟',
            a: 'لا. يصرّح التطبيق، المسمّى الآن AI Workspace: LLM & Terminal، بأنه مستقل وغير تابع لـ Ollama ولا معتمَد منه. ويمكنه الاتصال بخادم Ollama الخاص بك.',
          },
          {
            q: 'لماذا لم أعد أجد Ollama Local AI في Google Play؟',
            a: 'تغيّر اسم الصفحة إلى AI Workspace: LLM & Terminal. ولا يزال معرّف الحزمة com.llmproxy والمطوّر FreeRouter Team.',
          },
          {
            q: 'من المطوّر، وهل له موقع؟',
            a: 'تعرض Google Play اسم FreeRouter Team مع بريد دعم وعنوان في ألمانيا وموقع shannsingh.com. وهو ليس مطوّر Ollama.',
          },
          {
            q: 'هل يعمل على آيفون أو الحاسوب؟',
            a: 'بحسب الصفحة لا، فالمتاح تطبيق أندرويد فقط. ويمكن لأجهزة الشبكة فتح واجهة الويب من المتصفح.',
          },
          {
            q: 'هل يشغّل النماذج على الهاتف؟',
            a: 'تذكر سياسة الخصوصية نماذج GGUF منزّلة، لكن وصف المتجر لا يبيّن المحرّك أو التفاصيل. طلبات Ollama والسحابة تُعالج على الخادم أو لدى المزوّد.',
          },
          {
            q: 'هل أستطيع استخدامه مع بيئة تطوير مكتبية؟',
            a: 'تقول الصفحة إن بيئة تطوير على الشبكة المحلية يمكنها الاتصال بموجّه التطبيق. لم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'هل تبقى بياناتي على الهاتف؟',
            a: 'تحفظ المفاتيح والمحادثات على الجهاز بحسب السياسة. وتُرسل الأوامر إلى المزوّد المستخدم، وتذكر السياسة أيضاً التحليلات وتقارير الأعطال والإعلانات.',
          },
          {
            q: 'هل هو مفتوح المصدر؟',
            a: 'لم يُعثر على ترخيص أو مستودع عام، لذا لا يمكن لـ PromptQuorum وصفه بأنه مفتوح المصدر.',
          },
          {
            q: 'كم سعره؟',
            a: 'التثبيت مجاني مع إعلانات. في 13 ديسمبر 2026 كانت المشتريات من 64.99 إلى 129.99 ر.س للعنصر في السعودية، ومن 57.99 إلى 114.99 د.إ في الإمارات. تحقق قبل الشراء.',
          },
          {
            q: 'ما هو Ollama؟',
            a: 'Ollama مشروع مفتوح المصدر مستقل لتشغيل النماذج اللغوية على حاسوبك، لأنظمة macOS وWindows وLinux وDocker. وهذا التطبيق عميل من طرف ثالث.',
          },
          {
            q: 'كيف أستخدم Ollama من هاتف أندرويد؟',
            a: 'شغّل Ollama على الحاسوب، واسمح بالوصول عبر الشبكة باستخدام OLLAMA_HOST، ثم أدخل العنوان والمنفذ 11434 في تطبيق عميل. أو ثبّت Ollama داخل Termux.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'تحوّل Ollama Local AI باسمه الجديد إلى أداة أوسع. يستحق AI Workspace: LLM & Terminal التجربة إن أردت تطبيق أندرويد واحداً لخادم Ollama وعدة مزوّدين مع التوجيه والحدود وMCP وطرفية. عرض Google Play أكثر من 50 ألف تنزيل وتقييم 4.5 وتحديثاً في 28 نوفمبر 2026. في المقابل لا ترخيص عاماً، ولم تختبره PromptQuorum، وتصف سياسة الخصوصية تحليلات وإعلانات لا يذكرها قسم أمان البيانات. إن احتجت كوداً قابلاً للتدقيق أو نسخة iOS فابدأ بـ [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Maid](/ar/power-local-llm/maid-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[AI Workspace: LLM & Terminal في Google Play](https://play.google.com/store/apps/details?id=com.llmproxy): الوصف والمطوّر والإصدار والتحديث والأسعار والتقييمات وأمان البيانات.',
          '[سياسة خصوصية المطوّر](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama): التخزين والأذونات والتحليلات والإعلانات والمزوّدون.',
          '[موقع المطوّر](https://shannsingh.com) و[صفحة Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde).',
          '[ملف README لـ Ollama](https://github.com/ollama/ollama) و[الأسئلة الشائعة](https://docs.ollama.com/faq) و[مصادقة الواجهة](https://docs.ollama.com/api/authentication).',
          '[حزمة ollama في Termux](https://github.com/termux/termux-packages/tree/master/packages/ollama) و[Ollama App](https://github.com/JHubi1/ollama-app).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[دليل الذكاء المحلي على أندرويد](/ar/power-local-llm/local-ai-on-android-guide): طرق استخدامه على الهاتف.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review): محادثة مفتوحة المصدر على الجهاز.',
          '[مراجعة Maid](/ar/power-local-llm/maid-review): تطبيق مفتوح للنماذج المحلية أو البعيدة.',
          '[مراجعة RikkaHub](/ar/power-local-llm/rikkahub-review): عميل أندرويد متعدد المزوّدين.',
          '[مراجعة LiteLLM](/ar/power-local-llm/litellm-review): توحيد الواجهة على الخادم.',
          '[أفضل تطبيقات النماذج المحلية لأندرويد 2026](/ar/power-local-llm/best-local-llm-apps-android-2026): نظرة أوسع.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-02',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ollama-local-ai-review-hero-zh.webp',
    title: 'Ollama Local AI 评测：现已更名为 AI Workspace',
    seoTitle: 'Ollama Local AI 评测：改名后的功能',
    intro: '独立第三方 Android 应用 Ollama Local AI 现在在 Google Play 上名为 [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy)（包名仍为 com.llmproxy，开发者 FreeRouter Team）。它不是 Ollama 软件，也并非 Ollama 项目出品。当前页面描述的是：连接自有 Ollama 服务器和云端 AI 的客户端、局域网路由与代理、MCP 与智能体、Linux 终端和应用构建器。本文依据该页面、开发者的隐私政策和网站（2026年12月13日查阅）。PromptQuorum 未测试过该应用。',
    metaDescription: 'Ollama Local AI 现名 AI Workspace: LLM & Terminal，一款连接 Ollama 服务器与云端 AI 的 Android 应用。功能、价格、隐私及手机使用 Ollama 的方法。',
    twitterDescription: 'Ollama Local AI 已更名为 AI Workspace: LLM & Terminal。它现在能做什么、价格多少、隐私政策怎么写，以及如何在手机上使用 Ollama。',
    audience: '想在 Android 手机上访问自己的 Ollama 服务器或云端 AI，并想了解开发者实际公开了哪些信息的用户和开发者。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ollama Local AI 评测',
    targetKeywords: [
      'ollama local ai',
      'ollama android',
      '安卓 ollama',
      '手机使用 ollama',
      'ai workspace llm terminal',
      'com.llmproxy',
      'freerouter team',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Ollama Local AI 现名 AI Workspace: LLM & Terminal，是 FreeRouter Team 的独立 Android 应用，可连接您自己的 Ollama 服务器或云端 AI，并为局域网内其他设备转发请求。** 它不是 Ollama 项目的应用。页面说明：使用 Ollama 服务器或外部 API 时，模型并不在手机上运行。未公开许可证和源代码，请按未经审计的工具对待。',
    quickAnswerTop: {
      zh: {
        question: 'Ollama Local AI 是 Android 版官方 Ollama 应用吗？',
        answer: '不是。它是第三方应用，现名 AI Workspace: LLM & Terminal，页面声明与 Ollama 无隶属、赞助或认可关系。Ollama 自己发布的是 macOS、Windows、Linux 和 Docker 版本，其 README 未列出 Android 应用。',
        bullets: [
          '已更名：同一包名 com.llmproxy 现为 AI Workspace: LLM & Terminal。',
          '连接自有 Ollama 服务器或云端 AI，并在 Wi-Fi 内转发请求。',
          '仅限 Android；免费版含广告，应用内购买每项 $14.99 至 $29.99（2026年12月13日）。',
          '2026年12月13日 Google Play：50K+ 下载，4.5 分（561 条评价），2026年11月28日更新。',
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
        label: '这是什么应用',
        anchor: 'what-is-ollama-local-ai',
      },
      {
        label: '获取渠道',
        anchor: 'get-it',
      },
      {
        label: '快速上手',
        anchor: 'getting-started',
      },
      {
        label: '页面列出的功能',
        anchor: 'key-features',
      },
      {
        label: '隐私与数据安全',
        anchor: 'privacy',
      },
      {
        label: '优缺点',
        anchor: 'tradeoffs',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '无法核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '在 Android 上使用 Ollama',
        anchor: 'ollama-on-android',
      },
      {
        label: '同类替代',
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
            text: 'Ollama Local AI（现名 AI Workspace: LLM & Terminal）是 FreeRouter Team 面向 Ollama 服务器和云端 AI 的 Android 应用，与 Ollama 无隶属关系。',
          },
          {
            type: 'plain-terms',
            text: '在手机上安装应用，填入 Ollama 服务器地址或云端 API 密钥即可对话。启动本地代理后，同一网络的其他设备可以经由手机发送请求。计算在服务器或服务商处完成，而不是在手机上。',
          },
        ],
        items: [
          '名称与开发者：[AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy)（原 Ollama Local AI），FreeRouter Team（效率类），并有[开发者网站](https://shannsingh.com)。',
          '最近更新：2026年11月28日，Google Play 显示版本 1.74。',
          '价格：免费版含广告；美国商店应用内购买每项 $14.99 至 $29.99（2026年12月13日）。',
          '主要功能：自建 Ollama 与云端 AI 客户端、局域网路由与代理、MCP、Linux 终端、应用构建器。',
          '2026年12月13日商店数据：50K+ 下载，4.5 分，561 条评价。',
        ],
        callouts: [
          {
            type: 'note',
            text: '名称提醒：旧名含有“Ollama”，但该应用是独立产品，并非由 [Ollama 项目](https://ollama.com)开发、赞助或认可。它可以连接 Ollama 服务器，但不是 Ollama 软件。',
          },
          {
            type: 'note',
            text: 'PromptQuorum 未测试或测量过该应用。以下功能均为开发者自述。',
          },
        ],
      },
      overview: {
        id: 'what-is-ollama-local-ai',
        title: '什么是 Ollama Local AI（现名 AI Workspace）',
        content: [
          '**AI Workspace: LLM & Terminal 是面向自建与云端 AI 的 Android 客户端兼路由器。** 其 [Google Play 页面](https://play.google.com/store/apps/details?id=com.llmproxy)描述了连接局域网或远程 Ollama 服务器、在一个面板中管理多家云服务商，以及为其他设备分发请求的本地代理。',
          '关于在手机上运行模型，两份文件的说明详略不同。开发者的[隐私政策](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama)提到下载的 GGUF 模型保存在应用私有存储中；当前商店描述没有说明由什么引擎运行，也没有说明哪些机型适合哪些模型。',
          '本文严格区分：**Ollama** 是独立的开源项目；**AI Workspace**（原 Ollama Local AI）是本文评测的应用；**Ollama 服务器**是您自己运行的 Ollama。',
        ],
        note: '同一开发者另有一款应用 [Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde)，其页面称使用 llama.cpp 在手机上运行 GGUF 模型。这是包名不同的另一款产品。',
      },
      getIt: {
        id: 'get-it',
        title: '获取渠道',
        content: [
          '**页面只给出 Google Play 一个渠道，未提及 iOS 版、桌面版或 GitHub 发布。**',
        ],
        columns: [
          '平台',
          '获取渠道',
        ],
        rows: [
          {
            '平台': 'Android',
            '获取渠道': '[Google Play](https://play.google.com/store/apps/details?id=com.llmproxy)',
          },
          {
            '平台': 'iOS / 桌面端',
            '获取渠道': '页面未提供',
          },
        ],
        note: '2026年12月13日查阅时，Google Play 显示版本 1.74，更新于 2026年11月28日。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '页面给出的快速上手',
        content: [
          '**开发者的步骤从添加服务商开始，到启动局域网代理结束。** PromptQuorum 未执行过这些步骤。',
        ],
        numberedItems: [
          {
            title: '添加服务商',
            whyItMatters: '填入自建 Ollama 服务器地址，或用密钥配置云服务商。',
          },
          {
            title: '设置路由与限额',
            whyItMatters: '设置每分钟请求数和 token 数上限，按需开启 Auto-Switch 或编排模式。',
          },
          {
            title: '定制工作区',
            whyItMatters: '启用 MCP 工具、记忆与智能体规则，或选择内置提示词模式。',
          },
          {
            title: '启动局域网代理',
            whyItMatters: '在另一台设备打开 WebUI，或让桌面 IDE 指向应用的网络路由器。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '页面列出的功能',
        content: [
          '**以下各项均来自当前商店描述，未经独立验证。**',
        ],
        items: [
          '**局域网路由与代理。** 在已配置的云端与自建服务间分发请求。',
          '**Auto-Switch 与编排模式。** 配额用尽时切换服务商，并协调多步任务。',
          '**跨设备 WebUI。** 同一网络内可用浏览器打开聊天界面。',
          '**日志与限额。** 可视化 API 日志以及 RPM、TPM 上限。',
          '**MCP、智能体、记忆与规则。** 通过 Model Context Protocol 接入外部工具。',
          '**应用构建器与终端。** 网页项目预览以及手机上的 Linux 工具。',
          '**Ollama 客户端。** 与您服务器上的模型对话和开发。',
          '**不支持。** 页面注明不支持用本地模型生成图片。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与数据安全',
        content: [
          '**Google Play 的数据安全栏声明不收集、不分享数据，而开发者的隐私政策描述了分析、崩溃报告和广告。** 该栏还注明传输加密，且无法申请删除数据。',
          '日期为 2026年11月26日的[隐私政策](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama)称：API 密钥以 AES-256 保存在设备上，聊天存于本地数据库，Android 云备份已关闭。政策同时列出 Firebase 分析与崩溃报告、免费版通过 Google AdMob 和 Meta Audience Network 投放广告（可能处理广告 ID 和 IP 地址）、TikTok 安装归因以及可选的 Google 登录。',
          '提示词发往何处取决于路径。使用外部或自建服务时，提示词和附件从手机发送给该服务，适用其条款。',
        ],
        callouts: [
          {
            type: 'note',
            text: '未找到公开源代码，上述声明无法对照代码核实。处理机密数据前请自行验证应用行为。',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '优点与局限',
        columns: [
          '优点',
          '实际使用中的含义',
          '局限 / 提醒',
        ],
        rows: [
          {
            '优点': '多种后端合一',
            '实际使用中的含义': 'Ollama 服务器与云端密钥集中管理。',
            '局限 / 提醒': '云端请求会离开您的网络，并受服务商条款约束。',
          },
          {
            '优点': '手机当路由器',
            '实际使用中的含义': '局域网内的桌面工具可经手机发送请求。',
            '局限 / 提醒': '手机须保持开启并在同一网络内可达。',
          },
          {
            '优点': '终端与构建器',
            '实际使用中的含义': '可在手机上做小型网页项目。',
            '局限 / 提醒': 'PromptQuorum 未测试，也没有公开的性能数据。',
          },
          {
            '优点': '免费版',
            '实际使用中的含义': '付费前可先试用。',
            '局限 / 提醒': '含广告；附加购买另行收费。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**已在家中运行 Ollama 的人**，希望从 Android 手机访问。',
          '**同时使用多家 AI 服务商的开发者**，想集中管理限额和切换。',
          '**想在手机上用终端和预览的爱好者**，并能接受未经审计、未公开源码的应用。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '无法核实的内容',
        items: [
          '**许可证与源码。** 页面和隐私政策都未给出许可证或公开仓库。',
          '**端侧性能。** 未公布本地模型的最低内存、引擎或速度。',
          '**API 路径。** 当前描述未列出代理提供的路径。',
          '**购买内容。** 有价格区间和 Pro 方案，但无功能划分。',
          '**隐私审计。** 数据安全表和政策都是开发者自述。',
          '**iOS 与桌面端。** 该应用仅支持 Android。',
        ],
      },
      ollamaOnAndroid: {
        id: 'ollama-on-android',
        title: '如何在 Android 手机上使用 Ollama',
        content: [
          '**有三种方式：手机客户端连接电脑上的 Ollama、在 Termux 中运行 Ollama，或使用自行运行 GGUF 模型的应用。** 第一种由电脑完成计算。',
          '第一种方式中，Ollama 默认只接受本机连接。[Ollama FAQ](https://docs.ollama.com/faq) 说明了如何把 `OLLAMA_HOST` 设为 `0.0.0.0:11434`。[本地 API 不做身份验证](https://docs.ollama.com/api/authentication)，请只在可信网络中这样设置，不要把端口暴露到互联网。',
          'Termux 官方仓库提供 [ollama 软件包](https://github.com/termux/termux-packages/tree/master/packages/ollama)。纯客户端的开源选择有 [JHubi1 的 Ollama App](https://github.com/JHubi1/ollama-app)（Apache-2.0），最近的标签版本 1.2.0 发布于 2024年9月14日。',
        ],
        columns: [
          '方式',
          '模型运行位置',
          '需要什么',
        ],
        rows: [
          {
            '方式': '客户端加电脑',
            '模型运行位置': '在电脑上',
            '需要什么': '电脑装 Ollama、同一网络，以及 AI Workspace 等客户端',
          },
          {
            '方式': 'Termux 中的 Ollama',
            '模型运行位置': '在手机上',
            '需要什么': '安装 Termux 后执行 `pkg install ollama` 和 `ollama serve`',
          },
          {
            '方式': '端侧 GGUF 应用',
            '模型运行位置': '在手机上',
            '需要什么': 'PocketPal AI 等应用，以及足够的内存和存储',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代应用',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'Android, iOS',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '开源的端侧聊天客户端',
          },
          {
            '应用': '[Maid](/zh/power-local-llm/maid-review)',
            '平台': 'Android, iOS',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '支持本地 GGUF 或远程服务的开源应用',
          },
          {
            '应用': '[RikkaHub](/zh/power-local-llm/rikkahub-review)',
            '平台': 'Android',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '多服务商聊天客户端',
          },
          {
            '应用': '[Layla](/zh/power-local-llm/layla-review)',
            '平台': 'Android, iOS',
            '价格 / 许可': '免费增值 / 闭源',
            '主要区别': '陪伴与角色扮演为主，云端模式可选',
          },
        ],
        note: '其他应用的信息变化较快，请以各自页面的价格和许可为准。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Ollama Local AI 是 Ollama 团队做的吗？',
            a: '不是。现名 AI Workspace: LLM & Terminal 的该应用声明独立，与 Ollama 无隶属或认可关系。它可以连接您自己的 Ollama 服务器。',
          },
          {
            q: '为什么在 Google Play 找不到 Ollama Local AI？',
            a: '应用页面已更名为 AI Workspace: LLM & Terminal。包名仍是 com.llmproxy，开发者仍为 FreeRouter Team。',
          },
          {
            q: '开发者是谁，有网站吗？',
            a: 'Google Play 列出 FreeRouter Team，并提供支持邮箱、德国联系地址和网站 shannsingh.com。它并非 Ollama 的开发方。',
          },
          {
            q: '能在 iPhone 或电脑上用吗？',
            a: '按页面说明不能，只提供 Android 应用。同一网络的其他设备可用浏览器打开 WebUI。',
          },
          {
            q: '它能在手机上运行模型吗？',
            a: '隐私政策提到下载的 GGUF 模型，但商店描述未说明引擎和细节。发给 Ollama 或云端的请求在服务器端处理。',
          },
          {
            q: '可以搭配桌面 IDE 吗？',
            a: '页面称局域网内的桌面 IDE 可以连接应用的路由器。PromptQuorum 未验证。',
          },
          {
            q: '数据会留在手机上吗？',
            a: '按隐私政策，密钥和聊天保存在设备上。提示词会发给您使用的服务商，政策还提到分析、崩溃报告和广告。',
          },
          {
            q: '它是开源的吗？',
            a: '未找到许可证或公开仓库，因此 PromptQuorum 无法称其为开源。',
          },
          {
            q: '价格是多少？',
            a: '可免费安装，含广告。2026年12月13日美国商店显示应用内购买每项 $14.99 至 $29.99。购买前请在所在地区核对。',
          },
          {
            q: '什么是 Ollama？',
            a: 'Ollama 是另一个开源项目，用于在自己的电脑上运行语言模型，支持 macOS、Windows、Linux 和 Docker。本应用是第三方客户端。',
          },
          {
            q: '如何从 Android 手机使用 Ollama？',
            a: '在电脑上运行 Ollama，用 OLLAMA_HOST 开放网络访问，在客户端填写电脑地址和端口 11434。也可在 Termux 中安装 Ollama。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '换了名字之后，Ollama Local AI 成了功能更广的工具。如果您想用一款 Android 应用管理自建 Ollama 服务器和多家云服务商，并带路由、限额、MCP 和终端，AI Workspace: LLM & Terminal 值得一看。Google Play 显示 50K+ 下载、4.5 分，2026年11月28日更新。不足是：没有公开许可证，PromptQuorum 未测试，隐私政策提到的分析和广告在数据安全栏中没有体现。如需可审计代码或 iOS，请先看 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 或 [Maid](/zh/power-local-llm/maid-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Google Play 上的 AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy)：描述、开发者、版本、更新日期、价格区间、评分、数据安全。',
          '[开发者隐私政策](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama)：存储、权限、分析、广告与第三方服务。',
          '[开发者网站](https://shannsingh.com)与 [Llama.cpp Local AI LLM 页面](https://play.google.com/store/apps/details?id=com.llamaappde)。',
          '[Ollama README](https://github.com/ollama/ollama)、[FAQ](https://docs.ollama.com/faq) 与 [API 认证](https://docs.ollama.com/api/authentication)。',
          '[Termux 的 ollama 软件包](https://github.com/termux/termux-packages/tree/master/packages/ollama)与 [Ollama App](https://github.com/JHubi1/ollama-app)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Android 本地 AI 指南](/zh/power-local-llm/local-ai-on-android-guide)：在手机上使用本地 AI 的几种方式。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review)：开源端侧聊天应用。',
          '[Maid 评测](/zh/power-local-llm/maid-review)：支持本地 GGUF 或远程服务的开源应用。',
          '[RikkaHub 评测](/zh/power-local-llm/rikkahub-review)：多服务商 Android 客户端。',
          '[LiteLLM 评测](/zh/power-local-llm/litellm-review)：在服务器端统一接口的做法。',
          '[2026 年 Android 本地 LLM 应用推荐](/zh/power-local-llm/best-local-llm-apps-android-2026)：更全面的汇总。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-02',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-02',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ollama-local-ai-review-hero-ko.webp',
    title: 'Ollama Local AI 리뷰: 이제 AI Workspace로 이름 변경',
    seoTitle: 'Ollama Local AI 리뷰: AI Workspace로 변경',
    intro: '독립적인 서드파티 Android 앱 Ollama Local AI는 현재 Google Play에 [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy)이라는 이름으로 등록되어 있습니다(패키지는 동일한 com.llmproxy, 개발자 FreeRouter Team). Ollama 소프트웨어가 아니며 Ollama 프로젝트가 만든 것도 아닙니다. 현재 설명은 자체 Ollama 서버와 클라우드 AI용 클라이언트, LAN 라우터·프록시, MCP와 에이전트, Linux 터미널, 앱 빌더입니다. 이 리뷰는 2026년 12월 13일에 확인한 스토어 설명, 개발자의 개인정보처리방침과 웹사이트를 바탕으로 합니다. PromptQuorum은 앱을 테스트하지 않았습니다.',
    metaDescription: 'Ollama Local AI가 AI Workspace: LLM & Terminal로 바뀌었습니다. Ollama 서버와 클라우드 AI용 Android 앱의 기능, 가격, 개인정보를 정리합니다.',
    twitterDescription: 'Ollama Local AI는 AI Workspace: LLM & Terminal로 이름을 바꿨습니다. 현재 기능, 가격, 개인정보처리방침, 휴대폰에서 Ollama를 쓰는 방법을 정리합니다.',
    audience: '휴대폰에서 자체 Ollama 서버나 클라우드 AI를 사용하려 하며 개발자가 실제로 무엇을 공개했는지 알고 싶은 Android 사용자와 개발자.',
    readTime: '9분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ollama Local AI 리뷰',
    targetKeywords: [
      'ollama android',
      'android ollama',
      '안드로이드 로컬 ai',
      'ollama 후기',
      'ollama 장단점',
      'ai workspace llm terminal',
      'com.llmproxy',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Ollama Local AI는 이제 AI Workspace: LLM & Terminal이라는 이름의 FreeRouter Team 독립 Android 앱으로, 자체 Ollama 서버나 클라우드 AI에 연결하고 LAN의 다른 기기 요청을 전달할 수 있습니다.** Ollama 프로젝트의 앱이 아닙니다. 설명에 따르면 Ollama 서버나 외부 API를 쓸 때 모델은 휴대폰에서 실행되지 않습니다. 라이선스와 소스 코드가 공개되지 않았으므로 감사되지 않은 도구로 취급하시기 바랍니다.',
    quickAnswerTop: {
      ko: {
        question: 'Ollama Local AI는 Android용 공식 Ollama 앱입니까?',
        answer: '아닙니다. 현재 AI Workspace: LLM & Terminal이라는 서드파티 앱이며, 설명에 Ollama와 제휴하거나 승인받지 않았다고 명시되어 있습니다. Ollama는 macOS, Windows, Linux, Docker용을 배포하며 README에는 Android 앱이 없습니다.',
        bullets: [
          '이름 변경: 같은 패키지 com.llmproxy가 AI Workspace: LLM & Terminal이 되었습니다.',
          '자체 Ollama 서버나 클라우드 AI에 연결하고 Wi-Fi에서 요청을 전달합니다.',
          'Android 전용. 무료 버전은 광고 포함, 인앱 구매는 항목당 ₩22,000~₩44,000(2026년 12월 13일).',
          '2026년 12월 13일 Google Play: 5만+ 다운로드, 평점 4.5(리뷰 561개), 2026년 11월 28일 업데이트.',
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
        label: '어떤 앱입니까',
        anchor: 'what-is-ollama-local-ai',
      },
      {
        label: '받는 곳',
        anchor: 'get-it',
      },
      {
        label: '빠른 시작',
        anchor: 'getting-started',
      },
      {
        label: '설명에 있는 기능',
        anchor: 'key-features',
      },
      {
        label: '개인정보와 데이터 보안',
        anchor: 'privacy',
      },
      {
        label: '장점과 한계',
        anchor: 'tradeoffs',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Android에서 Ollama 사용',
        anchor: 'ollama-on-android',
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
            text: 'Ollama Local AI(현 AI Workspace: LLM & Terminal)는 FreeRouter Team의 Ollama 서버·클라우드 AI용 Android 앱이며 Ollama와 관련이 없습니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 Ollama 서버 주소나 클라우드 API 키를 입력해 대화합니다. 로컬 프록시를 켜면 같은 네트워크의 다른 기기가 휴대폰을 거쳐 요청을 보낼 수 있습니다. 연산은 서버나 공급자에서 이루어지며 휴대폰에서 하지 않습니다.',
          },
        ],
        items: [
          '이름과 개발자: [AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy)(이전 Ollama Local AI), FreeRouter Team(생산성 분류), [개발자 웹사이트](https://shannsingh.com) 있음.',
          '최근 업데이트: 2026년 11월 28일, Google Play 표시 버전 1.74.',
          '가격: 무료 버전은 광고 포함, 한국 스토어 인앱 구매는 항목당 ₩22,000~₩44,000(2026년 12월 13일).',
          '핵심 기능: 자체 Ollama와 클라우드 AI 클라이언트, LAN 라우터·프록시, MCP, Linux 터미널, 앱 빌더.',
          '2026년 12월 13일 기준 5만+ 다운로드, 리뷰 561개에 평점 4.5.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이름에 주의하시기 바랍니다. 이전 이름에 "Ollama"가 있었지만 이 앱은 독립 제품이며 [Ollama 프로젝트](https://ollama.com)가 만들거나 후원하거나 승인한 것이 아닙니다. Ollama 서버에 연결할 수 있을 뿐 Ollama 소프트웨어는 아닙니다.',
          },
          {
            type: 'note',
            text: 'PromptQuorum은 이 앱을 테스트하거나 측정하지 않았습니다. 아래 기능은 개발자의 설명입니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-ollama-local-ai',
        title: 'Ollama Local AI(현 AI Workspace)란 무엇입니까',
        content: [
          '**AI Workspace: LLM & Terminal은 자체 호스팅 AI와 클라우드 AI를 위한 Android 클라이언트 겸 라우터입니다.** [Google Play 설명](https://play.google.com/store/apps/details?id=com.llmproxy)에는 LAN 또는 원격 Ollama 서버 연결, 여러 클라우드 공급자 통합 관리, 다른 기기의 요청을 분배하는 로컬 프록시가 나옵니다.',
          '휴대폰에서의 모델 실행은 두 문서의 설명 수준이 다릅니다. [개인정보처리방침](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama)은 앱 전용 저장 공간에 보관하는 다운로드한 GGUF 모델을 언급합니다. 현재 스토어 설명에는 실행 엔진이나 기기별 적합 모델이 없습니다.',
          '용어를 구분합니다. **Ollama**는 별도의 오픈소스 프로젝트, **AI Workspace**(이전 Ollama Local AI)는 이 리뷰의 앱, **Ollama 서버**는 직접 운영하는 Ollama 설치본입니다.',
        ],
        note: '같은 개발자는 별도 앱 [Llama.cpp Local AI LLM](https://play.google.com/store/apps/details?id=com.llamaappde)도 배포하며, 설명상 llama.cpp로 휴대폰에서 GGUF 모델을 실행합니다. 패키지가 다른 별개의 제품입니다.',
      },
      getIt: {
        id: 'get-it',
        title: '받는 곳',
        content: [
          '**설명에는 Google Play 한 곳만 나오며 iOS·데스크톱 버전이나 GitHub 릴리스는 없습니다.**',
        ],
        columns: [
          '플랫폼',
          '받는 곳',
        ],
        rows: [
          {
            '플랫폼': 'Android',
            '받는 곳': '[Google Play](https://play.google.com/store/apps/details?id=com.llmproxy)',
          },
          {
            '플랫폼': 'iOS / 데스크톱',
            '받는 곳': '설명상 제공하지 않음',
          },
        ],
        note: '2026년 12월 13일 확인 시 Google Play는 버전 1.74, 2026년 11월 28일 업데이트로 표시했습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '설명에 있는 빠른 시작',
        content: [
          '**개발자의 안내는 공급자 추가로 시작해 LAN 프록시 실행으로 끝납니다.** PromptQuorum은 이 단계를 실행하지 않았습니다.',
        ],
        numberedItems: [
          {
            title: '공급자 추가',
            whyItMatters: '자체 Ollama 서버 주소를 입력하거나 클라우드 공급자를 키로 설정합니다.',
          },
          {
            title: '라우팅과 한도 설정',
            whyItMatters: '분당 요청 수와 토큰 수 한도를 정하고 필요하면 Auto-Switch나 오케스트레이터 모드를 켭니다.',
          },
          {
            title: '작업 환경 설정',
            whyItMatters: 'MCP 도구, 메모리, 에이전트 규칙을 켜거나 내장 프롬프트 모드를 선택합니다.',
          },
          {
            title: 'LAN 프록시 시작',
            whyItMatters: '다른 기기에서 WebUI를 열거나 데스크톱 IDE를 앱의 라우터로 연결합니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '설명에 있는 기능',
        content: [
          '**모두 현재 스토어 설명에 근거하며 독립적으로 검증하지 않았습니다.**',
        ],
        items: [
          '**LAN 라우터·프록시.** 설정한 클라우드와 자체 공급자에 요청을 분배합니다.',
          '**Auto-Switch와 오케스트레이터.** 할당량이 차면 공급자를 바꾸고 여러 단계 작업을 조율합니다.',
          '**여러 기기용 WebUI.** 같은 네트워크의 브라우저에서 대화할 수 있습니다.',
          '**로그와 한도.** 시각적 API 로그와 RPM·TPM 상한.',
          '**MCP, 에이전트, 메모리, 규칙.** Model Context Protocol로 외부 도구를 연결합니다.',
          '**앱 빌더와 터미널.** 웹 프로젝트 미리보기와 휴대폰의 Linux 도구.',
          '**Ollama 클라이언트.** 자체 서버의 모델과 대화하고 개발합니다.',
          '**미지원.** 로컬 모델 이미지 생성은 지원하지 않는다고 명시되어 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 데이터 보안',
        content: [
          '**Google Play 데이터 보안 항목은 수집·공유가 없다고 신고하지만, 개발자의 개인정보처리방침은 분석, 오류 보고, 광고를 설명합니다.** 해당 항목에는 전송 암호화와 삭제 요청 불가도 표시되어 있습니다.',
          '2026년 11월 26일자 [방침](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama)에 따르면 API 키는 AES-256으로 기기에 저장되고 대화는 로컬 DB에 있으며 Android 클라우드 백업은 꺼져 있습니다. 또한 Firebase 분석과 오류 보고, 무료 버전의 Google AdMob·Meta Audience Network 광고(광고 ID와 IP 주소를 처리할 수 있음), TikTok 설치 측정, 선택적 Google 로그인이 나열되어 있습니다.',
          '프롬프트의 목적지는 경로에 따라 다릅니다. 외부 또는 자체 공급자를 쓰면 프롬프트와 첨부 파일이 휴대폰에서 그 공급자로 전송되며 해당 약관이 적용됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공개 소스 코드가 확인되지 않아 위 내용을 코드로 검증할 수 없습니다. 기밀 데이터를 입력하기 전에 직접 확인하시기 바랍니다.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장점과 한계',
        columns: [
          '이점',
          '실제 사용에서의 의미',
          '한계 / 유의사항',
        ],
        rows: [
          {
            '이점': '여러 백엔드를 한 앱에',
            '실제 사용에서의 의미': 'Ollama 서버와 클라우드 키를 한곳에서 관리합니다.',
            '한계 / 유의사항': '클라우드 요청은 외부로 나가며 공급자 약관이 적용됩니다.',
          },
          {
            '이점': '휴대폰이 라우터',
            '실제 사용에서의 의미': 'LAN의 데스크톱 도구가 휴대폰을 거칩니다.',
            '한계 / 유의사항': '휴대폰이 켜져 있고 같은 네트워크에서 접근 가능해야 합니다.',
          },
          {
            '이점': '터미널과 앱 빌더',
            '실제 사용에서의 의미': '작은 웹 작업을 휴대폰에서 해볼 수 있습니다.',
            '한계 / 유의사항': 'PromptQuorum 미테스트이며 성능 수치가 없습니다.',
          },
          {
            '이점': '무료 버전',
            '실제 사용에서의 의미': '결제 전에 써볼 수 있습니다.',
            '한계 / 유의사항': '광고가 있고 추가 구매는 별도입니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**집에서 Ollama를 운영하며** Android에서 접속하려는 분.',
          '**여러 AI 공급자를 쓰는 개발자**로 한도와 전환을 한곳에서 관리하려는 분.',
          '**휴대폰에서 터미널과 미리보기를 쓰려는 분**으로, 감사되지 않았고 소스가 없는 앱을 감수할 수 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**라이선스와 소스.** 설명과 방침 모두 라이선스나 공개 저장소를 제시하지 않습니다.',
          '**기기 내 성능.** 로컬 모델의 최소 RAM, 엔진, 속도가 공개되지 않았습니다.',
          '**API 경로.** 현재 설명에 나와 있지 않습니다.',
          '**구매 내용.** 가격대와 Pro 요금제는 있으나 기능 구분이 없습니다.',
          '**개인정보 감사.** 신고 항목과 방침은 개발자의 자기 신고입니다.',
          '**iOS와 데스크톱.** Android 전용 앱입니다.',
        ],
      },
      ollamaOnAndroid: {
        id: 'ollama-on-android',
        title: 'Android 휴대폰에서 Ollama를 사용하는 방법',
        content: [
          '**방법은 세 가지입니다. 컴퓨터의 Ollama에 클라이언트로 연결하거나, Termux에서 Ollama를 실행하거나, GGUF 모델을 직접 실행하는 앱을 씁니다.** 첫 번째는 컴퓨터가 연산합니다.',
          '첫 번째 방법에서 Ollama는 기본적으로 해당 컴퓨터의 접속만 받습니다. [Ollama FAQ](https://docs.ollama.com/faq)에 `OLLAMA_HOST`를 `0.0.0.0:11434`로 설정하는 방법이 있습니다. [로컬 API에는 인증이 없으므로](https://docs.ollama.com/api/authentication) 신뢰할 수 있는 네트워크에서만 설정하고 포트를 인터넷에 열지 마시기 바랍니다.',
          'Termux 공식 저장소에는 [ollama 패키지](https://github.com/termux/termux-packages/tree/master/packages/ollama)가 있습니다. 클라이언트 전용 오픈소스로는 [JHubi1의 Ollama App](https://github.com/JHubi1/ollama-app)(Apache-2.0)이 있으며 최신 태그 릴리스 1.2.0은 2024년 9월 14일자입니다.',
        ],
        columns: [
          '방법',
          '모델 실행 위치',
          '필요한 것',
        ],
        rows: [
          {
            '방법': '클라이언트와 컴퓨터',
            '모델 실행 위치': '컴퓨터',
            '필요한 것': '컴퓨터의 Ollama, 같은 네트워크, AI Workspace 같은 클라이언트',
          },
          {
            '방법': 'Termux의 Ollama',
            '모델 실행 위치': '휴대폰',
            '필요한 것': 'Termux에서 `pkg install ollama`와 `ollama serve`',
          },
          {
            '방법': '기기 내 GGUF 앱',
            '모델 실행 위치': '휴대폰',
            '필요한 것': 'PocketPal AI 같은 앱과 충분한 RAM·저장 공간',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'Android, iOS',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '기기에서 동작하는 오픈소스 대화 앱',
          },
          {
            '앱': '[Maid](/ko/power-local-llm/maid-review)',
            '플랫폼': 'Android, iOS',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '로컬 GGUF 또는 원격 공급자용 오픈소스 앱',
          },
          {
            '앱': '[RikkaHub](/ko/power-local-llm/rikkahub-review)',
            '플랫폼': 'Android',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '여러 공급자를 지원하는 대화 클라이언트',
          },
          {
            '앱': '[Layla](/ko/power-local-llm/layla-review)',
            '플랫폼': 'Android, iOS',
            '가격 / 라이선스': '부분 유료 / 비공개 소스',
            '주요 차이': '동반자·역할극 중심, 클라우드 모드는 선택',
          },
        ],
        note: '다른 앱의 정보는 자주 바뀌므로 각 스토어에서 가격과 라이선스를 확인하시기 바랍니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ollama Local AI는 Ollama 팀이 만들었습니까?',
            a: '아닙니다. 현재 AI Workspace: LLM & Terminal인 이 앱은 독립 제품이며 Ollama와 제휴하거나 승인받지 않았다고 밝힙니다. 자체 Ollama 서버에 연결할 수 있습니다.',
          },
          {
            q: 'Google Play에서 Ollama Local AI를 찾을 수 없는 이유는 무엇입니까?',
            a: '등록 이름이 AI Workspace: LLM & Terminal로 바뀌었습니다. 패키지 ID com.llmproxy와 개발자 FreeRouter Team은 그대로입니다.',
          },
          {
            q: '누가 만들었고 웹사이트가 있습니까?',
            a: 'Google Play에는 FreeRouter Team, 지원 이메일, 독일 연락처 주소, shannsingh.com이 표시됩니다. Ollama 개발사가 아닙니다.',
          },
          {
            q: 'iPhone이나 컴퓨터에서도 됩니까?',
            a: '설명상 Android 앱만 제공합니다. 같은 네트워크의 기기는 브라우저로 WebUI를 열 수 있습니다.',
          },
          {
            q: '휴대폰에서 모델을 실행합니까?',
            a: '개인정보처리방침은 다운로드한 GGUF 모델을 언급하지만 스토어 설명에는 엔진이나 세부 정보가 없습니다. Ollama와 클라우드 요청은 서버에서 처리됩니다.',
          },
          {
            q: '데스크톱 IDE와 함께 쓸 수 있습니까?',
            a: '설명에 따르면 LAN의 데스크톱 IDE를 앱의 라우터에 연결할 수 있습니다. PromptQuorum은 테스트하지 않았습니다.',
          },
          {
            q: '데이터가 휴대폰에 남습니까?',
            a: '방침상 키와 대화는 기기에 저장됩니다. 프롬프트는 사용하는 공급자에게 전송되며 방침은 분석, 오류 보고, 광고도 설명합니다.',
          },
          {
            q: '오픈소스입니까?',
            a: '라이선스나 공개 저장소를 찾지 못했으므로 PromptQuorum은 오픈소스라고 말할 수 없습니다.',
          },
          {
            q: '가격은 얼마입니까?',
            a: '설치는 무료이며 광고가 있습니다. 2026년 12월 13일 한국 스토어의 인앱 구매는 항목당 ₩22,000~₩44,000였습니다. 구매 전에 확인하시기 바랍니다.',
          },
          {
            q: 'Ollama란 무엇입니까?',
            a: 'Ollama는 자신의 컴퓨터에서 언어 모델을 실행하는 별도의 오픈소스 프로젝트로 macOS, Windows, Linux, Docker를 지원합니다. 이 앱은 서드파티 클라이언트입니다.',
          },
          {
            q: 'Android 휴대폰에서 Ollama를 어떻게 사용합니까?',
            a: '컴퓨터에서 Ollama를 실행하고 OLLAMA_HOST로 네트워크 접속을 허용한 뒤 클라이언트에 주소와 포트 11434를 입력합니다. Termux에 설치할 수도 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Ollama Local AI는 이름을 바꾸며 범위가 넓은 도구가 되었습니다. 자체 Ollama 서버와 여러 클라우드 공급자를 라우팅, 한도, MCP, 터미널과 함께 하나의 Android 앱에서 다루려면 AI Workspace: LLM & Terminal을 살펴볼 만합니다. Google Play는 5만+ 다운로드, 평점 4.5, 2026년 11월 28일 업데이트를 표시했습니다. 반면 공개 라이선스가 없고 PromptQuorum은 테스트하지 않았으며, 방침은 데이터 보안 항목에 없는 분석과 광고를 설명합니다. 감사 가능한 코드나 iOS가 필요하면 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)나 [Maid](/ko/power-local-llm/maid-review)부터 보시기 바랍니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Google Play의 AI Workspace: LLM & Terminal](https://play.google.com/store/apps/details?id=com.llmproxy): 설명, 개발자, 버전, 업데이트, 가격대, 평점, 데이터 보안.',
          '[개발자 개인정보처리방침](https://htmlpreview.github.io/?https://gist.githubusercontent.com/Singh-army/1b4923508ccf19ba2e5c38e17363a616/raw/e42b9b32cd163ec476b2a562649ca20aeed8b232/ollama): 저장, 권한, 분석, 광고, 제3자 공급자.',
          '[개발자 웹사이트](https://shannsingh.com)와 [Llama.cpp Local AI LLM 설명](https://play.google.com/store/apps/details?id=com.llamaappde).',
          '[Ollama README](https://github.com/ollama/ollama), [FAQ](https://docs.ollama.com/faq), [API 인증](https://docs.ollama.com/api/authentication).',
          '[Termux ollama 패키지](https://github.com/termux/termux-packages/tree/master/packages/ollama)와 [Ollama App](https://github.com/JHubi1/ollama-app).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Android 로컬 AI 가이드](/ko/power-local-llm/local-ai-on-android-guide): 휴대폰에서 로컬 AI를 쓰는 방법.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review): 기기에서 동작하는 오픈소스 대화 앱.',
          '[Maid 리뷰](/ko/power-local-llm/maid-review): 로컬 GGUF 또는 원격 공급자용 앱.',
          '[RikkaHub 리뷰](/ko/power-local-llm/rikkahub-review): 여러 공급자를 지원하는 Android 클라이언트.',
          '[LiteLLM 리뷰](/ko/power-local-llm/litellm-review): 서버에서 창구를 하나로 만드는 방법.',
          '[2026년 Android 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-android-2026): 전체 정리.',
        ],
      },
    },
  },
}
