// Verzeta Studio Review: local engine without tool calling, platforms and data flow (FeatureAppPost)
// Slug: verzeta-studio-review
// Companion to: jan-review, anythingllm-review, msty-review, 5ire-review
// Sources (all read 2026-12-26, no hands-on testing): verzeta.com (robots.txt allows all; llms.txt, llms-full.txt documentation, /privacy/, /faq/, /download/),
// GitHub Verzeta/Verzeta-Studio (release v1.0.1 published 2026-09-28 with notes and asset list, LICENSING.md, README; no issues listed by the API).
// No price page; the project says free and open source. The FAQ names an individual developer, no company address or country: no HQ flag.
// Free app, no currency figures, so no currency localisation. geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://verzeta.com',
    nugget: {
      angle: 'built-in local engine limits',
      fact: 'The Local AI edition is a separate download, and its built-in llama.cpp engine has no tool calling or heartbeats and caps replies at 1,024 tokens on the Auto setting, per the documentation.',
      sourceUrl: 'https://verzeta.com/llms-full.txt',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Verzeta Studio Review: Local AI Edition Lacks Tool Calling',
    seoTitle: 'Verzeta Studio Review: Local Engine, No Tool Calling',
    intro: 'Verzeta Studio is a desktop app for Linux and Windows that, per its maker, lets several AI agents work as a team in one conversation, with local or cloud models. This review reflects its website, documentation, privacy policy and GitHub release read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Verzeta Studio runs local models in a multi-agent chat for Linux and Windows, but its built-in engine has no tool calling. Downloads, license and privacy.',
    twitterDescription: 'Verzeta Studio runs local models in a multi-agent chat for Linux and Windows, but its built-in engine has no tool calling. Downloads, license and privacy.',
    audience: 'People who want to know whether Verzeta Studio can run local AI models, what its built-in engine cannot do, which platforms it supports, and what leaves the machine.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verzeta Studio review',
    targetKeywords: [
      'verzeta studio review',
      'verzeta studio',
      'verzeta ai',
      'verzeta.com',
      'verzeta local ai edition',
      'verzeta multi-agent chat',
      'verzeta llama.cpp',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Verzeta Studio (version 1.0.1, released 28 September 2026) is a desktop app for Linux and Windows that the project calls free and open source, and its separate Local AI edition runs models on your own computer.** The built-in engine does not support tool calling, so agents that need tools must use Ollama or a cloud provider instead.',
    quickAnswerTop: {
      en: {
        question: 'Does Verzeta Studio run local AI models?',
        answer: 'Yes, in the Local AI edition. It bundles a llama.cpp engine that runs GGUF models you pick or download in the app; the Standard edition connects to Ollama, a llama.cpp server or cloud providers instead. Per the documentation, the built-in engine has no tool calling and no heartbeats.',
        bullets: [
          'Prebuilt downloads exist for Linux (AppImage) and Windows (zip); macOS builds from source.',
          'Models are not bundled: the recommended routing model is a download of about 2.3 GB.',
          'Cloud providers such as OpenAI, Anthropic and Gemini are optional and use your own API keys.',
          'Per the maker there is no telemetry, no account and no Verzeta server.',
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
        label: 'Before You Install Verzeta Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Verzeta Studio?',
        anchor: 'what-is-verzeta-studio',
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
            text: 'Verzeta Studio is a desktop chat app where several named agents, each with its own model and tools, work together in one conversation.',
          },
          {
            type: 'plain-terms',
            text: 'You install one app, choose a local engine or a provider key, and create a team of agents that can write files and run allowed commands, with approvals, according to the documentation.',
          },
        ],
        items: [
          'Maintenance: version 1.0.1 was published on 28 September 2026 and no later release or commit was found on 26 December 2026; the repository is new (created 25 September 2026).',
          'Editions: Standard (cloud and self-hosted servers) and Local AI (adds the bundled llama.cpp engine), each as a Linux AppImage and a Windows zip.',
          'Models: the built-in engine has no tool calling; Ollama, llama.cpp servers and OpenAI-compatible servers are supported.',
          'Maker: the FAQ names an individual developer; no company address or country was found, so the directory shows no headquarters flag.',
          'Basis: website, documentation, privacy policy and GitHub release, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Verzeta Studio. Speed, quality and privacy statements below are the project’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Verzeta Studio',
        content: '**Verzeta Studio’s built-in local engine cannot call tools, and the project is young, so check both before building a workflow on it.**',
        items: [
          'What the home page does not lead with: the [Local AI edition](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1) is a separate download, and the documentation says its engine has no tool calling, no heartbeats and caps replies at 1,024 tokens on the Auto setting.',
          'Known limits, per the project’s own pages: prebuilt downloads cover Linux and Windows only, the Android client is not on Google Play yet, and on Windows there is no native sandbox for canvas scripts, only a scanner for dangerous patterns.',
          'Be careful: the [privacy policy](https://verzeta.com/privacy/) says API keys are obfuscated, not encrypted, and Remote Access traffic is unencrypted until you turn TLS on.',
          'Licensing: files carry GPL-3.0-or-later or LGPL-3.0-or-later headers, and a commercial license is offered for closed-source use.',
          'Alternatives: [Jan](/power-local-llm/jan-review), [AnythingLLM](/power-local-llm/anythingllm-review) or [Msty](/power-local-llm/msty-review).',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Verzeta Studio.',
      },
      overview: {
        id: 'what-is-verzeta-studio',
        title: 'What Is Verzeta Studio?',
        content: [
          '**Verzeta Studio is the host of a small family of apps: it runs the agents, models and tools on your machine, while the Android and VS Code clients only pair in over a WebSocket.** Per the documentation, each agent in a conversation has its own model, role, system prompt and tool list, and agents hand work to each other with @mentions.',
          'The project is published on [verzeta.com](https://verzeta.com) and as [Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio) on GitHub. The FAQ names Aditya Mehra as the developer who runs no service that receives user data; it names no company. Other optional parts are web search (DuckDuckGo by default), image generation and skills from the ClawHub catalog.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Verzeta Studio is downloaded from GitHub Releases as an AppImage for Linux or a zip for Windows, in a Standard and a Local AI edition.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Linux, Standard',
            'How to get it': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-x86_64.AppImage)',
          },
          {
            Option: 'Linux, Local AI',
            'How to get it': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-localai-x86_64.AppImage)',
          },
          {
            Option: 'Windows, Standard',
            'How to get it': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64.zip)',
          },
          {
            Option: 'Windows, Local AI',
            'How to get it': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64-localai.zip)',
          },
          {
            Option: 'macOS',
            'How to get it': 'No prebuilt download; builds from source',
          },
          {
            Option: 'Android client',
            'How to get it': '[Verzeta-Android on GitHub](https://github.com/Verzeta/Verzeta-Android)',
          },
          {
            Option: 'VS Code client',
            'How to get it': '[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=verzeta.verzeta)',
          },
          {
            Option: 'Website',
            'How to get it': '[verzeta.com](https://verzeta.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[verzeta.com/privacy](https://verzeta.com/privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)',
          },
        ],
        note: 'Version reviewed: 1.0.1, published on 28 September 2026 per the GitHub release page, which is the latest upstream update found on 26 December 2026. The downloads are about 217 to 292 MB per the release asset sizes; models are downloaded separately. No price is stated and the project calls itself free and open source; PromptQuorum did not download or run the files.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The documentation gives memory figures per model rather than a minimum computer; a 7B Q4_K_M model uses about 4 GiB, per the docs.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Linux (x86-64) and Windows (x64)',
          },
          {
            Item: 'Local engine',
            'What the sources say': 'Local AI edition; Vulkan GPU, CPU fallback',
          },
          {
            Item: 'Model files',
            'What the sources say': 'GGUF; none bundled, chosen or downloaded in app',
          },
          {
            Item: 'Recommended model',
            'What the sources say': 'Routing model, about 2.3 GB download',
          },
          {
            Item: 'Local servers',
            'What the sources say': 'Ollama, llama.cpp server, OpenAI-compatible',
          },
          {
            Item: 'Cloud providers',
            'What the sources say': 'Your own keys: OpenAI, Anthropic, Gemini, others',
          },
        ],
        note: 'No minimum RAM, disk or GPU is published, so speed on your computer is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the project’s website or documentation; none has been tested.**',
        ],
        items: [
          '**Agent teams.** Named agents with their own provider, model, tool whitelist and @mention aliases, plus project rooms with shared goals and documents.',
          '**Providers.** OpenAI, Anthropic, Gemini, OpenRouter and DeepSeek in the cloud; Ollama and llama.cpp servers; any OpenAI-compatible server such as vLLM or LM Studio.',
          '**Built-in local engine.** llama.cpp in a separate helper process, so a model crash does not close the app.',
          '**Agent safety.** Shell commands run only programs on an allow-list, a scanner refuses destructive patterns, and skills need your approval first.',
          '**Memory and audit.** Long chats are summarized automatically while the full transcript stays visible, and an activity timeline records agent actions.',
          '**Clients.** An Android app and a VS Code extension pair with the desktop host using a six-digit code.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, conversations, attachments and skills are stored in a local SQLite database, and the app has no telemetry, analytics, cloud sync or account.** Network traffic goes only to services you set up: model providers, paired devices, web search, image or embedding providers, ClawHub skill search and Hugging Face model downloads.',
          'Choosing a cloud provider sends the message and relevant history to that provider. The policy adds that API keys are scrambled but not encrypted, so anyone who can read your user account’s files can recover them, and that Remote Access is unencrypted until TLS is switched on.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maintainer’s statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Linux and Windows users with Ollama or llama.cpp** who want several differently configured agents in one chat.',
          '**Developers** who want agent teams reachable from VS Code or an Android phone via their own computer.',
          '**Open-source-minded users** who prefer GPL and LGPL licensing and no account.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The project publishes no benchmark and PromptQuorum ran no tasks.',
          '**Privacy statements.** The no-telemetry and local-storage claims were not checked against the code or network traffic.',
          '**Hardware needs.** No minimum RAM, disk or GPU is published.',
          '**Maintenance.** Only two releases exist, both from 25 and 28 September 2026, and no later update was found; the directory warns once the last update is older than 90 days.',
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
            App: '[Jan](/power-local-llm/jan-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0 (variant)',
            'Key difference': 'Local-first desktop chat app with local models',
          },
          {
            App: '[AnythingLLM](/power-local-llm/anythingllm-review)',
            Platforms: 'Mac, Windows, Linux, web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Document chat with agents and many providers',
          },
          {
            App: '[Msty](/power-local-llm/msty-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Desktop chat client for local and cloud models',
          },
          {
            App: '[5ire](/power-local-llm/5ire-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0 (modified)',
            'Key difference': 'Desktop AI assistant with MCP tools and your own keys',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Verzeta Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Verzeta Studio free?',
            a: 'The documentation and FAQ describe it as free and open source and state no price. Cloud providers bill your own accounts per token, and a commercial license is offered for organizations that cannot use GPL or LGPL.',
          },
          {
            q: 'Does Verzeta Studio work without internet?',
            a: 'The docs say connectivity is needed only for cloud providers, web search, model downloads and remote pairing, so local models can run without it after a model is on disk. PromptQuorum has not tested it with the network off.',
          },
          {
            q: 'Does it run on a Mac?',
            a: 'There is no prebuilt macOS download; the documentation says macOS builds from source. The Android and VS Code clients need a running Verzeta Studio host.',
          },
          {
            q: 'Who makes Verzeta Studio?',
            a: 'The FAQ names Aditya Mehra as the developer; no company address, imprint or country was found, so the directory shows no headquarters flag.',
          },
          {
            q: 'What is the latest version of Verzeta Studio?',
            a: 'The latest release on GitHub is [v1.0.1](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1), published on 28 September 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Verzeta Studio is a young, open-source desktop host that, per its documentation, runs several agents on local or cloud models and keeps data on your machine. Against that, its built-in local engine has no tool calling, there is no prebuilt Mac download, no hardware requirements are published, only two releases exist and none of its privacy or speed claims was tested here. Try it first with Ollama or the Local AI edition on a non-sensitive project.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Verzeta website](https://verzeta.com) — product summary and FAQ, read 26 December 2026.',
          '[Verzeta documentation](https://verzeta.com/docs/) — providers, local engine and safety settings.',
          '[Verzeta privacy policy](https://verzeta.com/privacy/) — data storage and network traffic.',
          '[Verzeta Studio on GitHub](https://github.com/Verzeta/Verzeta-Studio) — release v1.0.1 and asset list.',
          '[Verzeta licensing notes](https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md) — GPL, LGPL and commercial terms.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Jan Review](/power-local-llm/jan-review) — a local-first desktop chat app.',
          '[AnythingLLM Review](/power-local-llm/anythingllm-review) — document chat with agents and many providers.',
          '[Msty Review](/power-local-llm/msty-review) — a desktop chat client for local and cloud models.',
          '[5ire Review](/power-local-llm/5ire-review) — a desktop AI assistant with MCP tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Verzeta Studio Review: Local AI Edition Lacks Tool Calling',
      description: 'Verzeta Studio review: open-source multi-agent desktop chat for Linux and Windows with an optional local llama.cpp engine. Editions, tool-calling limits, license and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/verzeta-studio-review',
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
        audienceType: 'People evaluating a desktop multi-agent chat app that can use local models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Verzeta Studio',
          url: 'https://verzeta.com',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Linux, Windows',
          softwareVersion: '1.0.1',
          license: 'https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/verzeta-studio-review',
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
          name: 'Verzeta Studio Review',
          item: 'https://www.promptquorum.com/power-local-llm/verzeta-studio-review',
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
    title: 'Verzeta Studio Review: Lokale KI-Edition ohne Tool-Aufrufe',
    seoTitle: 'Verzeta Studio Review: Lokale Engine ohne Tool-Aufrufe',
    intro: 'Verzeta Studio ist eine Desktop-App für Linux und Windows, in der laut Hersteller mehrere KI-Agenten als Team in einer Unterhaltung arbeiten, mit lokalen oder Cloud-Modellen. Dieser Test stützt sich auf Website, Dokumentation, Datenschutzerklärung und GitHub-Release, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Verzeta Studio führt lokale Modelle im Multi-Agenten-Chat für Linux und Windows aus, die integrierte Engine ruft aber keine Tools auf. Lizenz, Datenschutz.',
    twitterDescription: 'Verzeta Studio führt lokale Modelle im Multi-Agenten-Chat für Linux und Windows aus, die integrierte Engine ruft aber keine Tools auf. Lizenz, Datenschutz.',
    audience: 'Leser, die wissen möchten, ob Verzeta Studio lokale KI-Modelle ausführen kann, was die integrierte Engine nicht kann, welche Plattformen unterstützt werden und was den Rechner verlässt.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verzeta Studio Review',
    targetKeywords: [
      'verzeta studio review',
      'verzeta studio',
      'verzeta ki',
      'verzeta.com',
      'verzeta lokale ki edition',
      'verzeta multi-agenten chat',
      'verzeta llama.cpp',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Verzeta Studio (Version 1.0.1, veröffentlicht am 28. September 2026) ist eine Desktop-App für Linux und Windows, die das Projekt als kostenlos und Open Source bezeichnet; die separate Edition „Local AI“ führt Modelle auf dem eigenen Rechner aus.** Die integrierte Engine unterstützt keine Tool-Aufrufe, Agenten mit Werkzeugen brauchen daher Ollama oder einen Cloud-Anbieter.',
    quickAnswerTop: {
      de: {
        question: 'Führt Verzeta Studio lokale KI-Modelle aus?',
        answer: 'Ja, in der Edition Local AI. Sie enthält eine llama.cpp-Engine, die GGUF-Modelle ausführt, die Sie in der App auswählen oder herunterladen; die Standard-Edition verbindet sich stattdessen mit Ollama, einem llama.cpp-Server oder Cloud-Anbietern. Laut Dokumentation hat die integrierte Engine keine Tool-Aufrufe und keine Heartbeats.',
        bullets: [
          'Fertige Downloads gibt es für Linux (AppImage) und Windows (ZIP); macOS wird aus dem Quellcode gebaut.',
          'Modelle sind nicht enthalten: Das empfohlene Routing-Modell ist ein Download von etwa 2,3 GB.',
          'Cloud-Anbieter wie OpenAI, Anthropic und Gemini sind optional und nutzen Ihre eigenen API-Schlüssel.',
          'Laut Hersteller gibt es keine Telemetrie, kein Konto und keinen Verzeta-Server.',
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
        label: 'Vor der Installation von Verzeta Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Verzeta Studio?',
        anchor: 'what-is-verzeta-studio',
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
        label: 'Datenfluss und Datenschutz',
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
            text: 'Verzeta Studio ist eine Desktop-Chat-App, in der mehrere benannte Agenten mit je eigenem Modell und eigenen Werkzeugen in einer Unterhaltung zusammenarbeiten.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine App, wählen eine lokale Engine oder einen Anbieter-Schlüssel und bauen ein Agententeam, das laut Dokumentation Dateien schreiben und erlaubte Befehle ausführen kann, mit Freigaben.',
          },
        ],
        items: [
          'Pflege: Version 1.0.1 erschien am 28. September 2026; am 26. Dezember 2026 wurde keine spätere Version und kein späterer Commit gefunden; das Repository ist neu (angelegt am 25. September 2026).',
          'Editionen: Standard (Cloud und eigene Server) und Local AI (zusätzlich die integrierte llama.cpp-Engine), jeweils als Linux-AppImage und Windows-ZIP.',
          'Modelle: Die integrierte Engine hat keine Tool-Aufrufe; Ollama, llama.cpp-Server und OpenAI-kompatible Server werden unterstützt.',
          'Hersteller: Die FAQ nennt einen einzelnen Entwickler; Firmenadresse oder Land wurden nicht gefunden, daher zeigt das Verzeichnis keine Landesflagge.',
          'Grundlage: Website, Dokumentation, Datenschutzerklärung und GitHub-Release, gelesen am 26. Dezember 2026, ohne eigene Praxistests.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Verzeta Studio weder installiert, ausgeführt noch gemessen. Aussagen zu Tempo, Qualität und Datenschutz sind die des Projekts.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Verzeta Studio',
        content: '**Die integrierte lokale Engine von Verzeta Studio kann keine Werkzeuge aufrufen und das Projekt ist jung; prüfen Sie beides, bevor Sie einen Arbeitsablauf darauf aufbauen.**',
        items: [
          'Was die Startseite nicht in den Vordergrund stellt: Die [Edition Local AI](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1) ist ein eigener Download, und laut Dokumentation hat ihre Engine keine Tool-Aufrufe, keine Heartbeats und begrenzt Antworten in der Einstellung „Auto“ auf 1.024 Token.',
          'Bekannte Grenzen laut Projektseiten: Fertige Downloads gibt es nur für Linux und Windows, der Android-Client ist noch nicht bei Google Play, und unter Windows gibt es keine native Sandbox für Canvas-Skripte, nur einen Scanner für gefährliche Muster.',
          'Vorsicht: Laut [Datenschutzerklärung](https://verzeta.com/privacy/) sind API-Schlüssel nur verschleiert, nicht verschlüsselt, und der Fernzugriff ist unverschlüsselt, bis TLS eingeschaltet wird.',
          'Lizenz: Die Dateien tragen GPL-3.0-or-later- oder LGPL-3.0-or-later-Kennungen, für proprietäre Nutzung wird eine kommerzielle Lizenz angeboten.',
          'Alternativen: [Jan](/de/power-local-llm/jan-review), [AnythingLLM](/de/power-local-llm/anythingllm-review) oder [Msty](/de/power-local-llm/msty-review).',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Verzeta Studio weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-verzeta-studio',
        title: 'Was ist Verzeta Studio?',
        content: [
          '**Verzeta Studio ist der Host einer kleinen App-Familie: Er führt Agenten, Modelle und Werkzeuge auf Ihrem Rechner aus, während die Android- und VS-Code-Clients sich nur per WebSocket verbinden.** Laut Dokumentation hat jeder Agent einer Unterhaltung ein eigenes Modell, eine Rolle, einen Systemprompt und eine Werkzeugliste; Agenten geben sich Aufgaben per @-Erwähnung weiter.',
          'Das Projekt erscheint auf [verzeta.com](https://verzeta.com) und als [Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio) auf GitHub. Die FAQ nennt Aditya Mehra als Entwickler, der keinen Dienst betreibt, der Nutzerdaten empfängt; eine Firma wird nicht genannt. Weitere optionale Teile sind Websuche (standardmäßig DuckDuckGo), Bilderzeugung und Skills aus dem ClawHub-Katalog.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Verzeta Studio wird von GitHub Releases geladen, als AppImage für Linux oder ZIP für Windows, jeweils als Standard- und als Local-AI-Edition.**',
        ],
        columns: [
          'Option',
          'Bezugsquelle',
        ],
        rows: [
          {
            Option: 'Linux, Standard',
            Bezugsquelle: '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-x86_64.AppImage)',
          },
          {
            Option: 'Linux, Local AI',
            Bezugsquelle: '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-localai-x86_64.AppImage)',
          },
          {
            Option: 'Windows, Standard',
            Bezugsquelle: '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64.zip)',
          },
          {
            Option: 'Windows, Local AI',
            Bezugsquelle: '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64-localai.zip)',
          },
          {
            Option: 'macOS',
            Bezugsquelle: 'Kein fertiger Download; Bau aus dem Quellcode',
          },
          {
            Option: 'Android-Client',
            Bezugsquelle: '[Verzeta-Android auf GitHub](https://github.com/Verzeta/Verzeta-Android)',
          },
          {
            Option: 'VS-Code-Client',
            Bezugsquelle: '[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=verzeta.verzeta)',
          },
          {
            Option: 'Website',
            Bezugsquelle: '[verzeta.com](https://verzeta.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsquelle: '[verzeta.com/privacy](https://verzeta.com/privacy/)',
          },
          {
            Option: 'Quellcode',
            Bezugsquelle: '[github.com/Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)',
          },
        ],
        note: 'Geprüfte Version: 1.0.1, laut GitHub-Release-Seite am 28. September 2026 veröffentlicht; das ist das neueste gefundene Upstream-Update vom 26. Dezember 2026. Die Downloads sind laut Asset-Größen etwa 217 bis 292 MB groß; Modelle werden separat geladen. Ein Preis wird nicht genannt, das Projekt bezeichnet sich als kostenlos und Open Source; PromptQuorum hat die Dateien weder geladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Dokumentation nennt Speicherwerte je Modell statt eines Mindest-Rechners; ein 7B-Modell in Q4_K_M belegt laut Dokumentation etwa 4 GiB.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Das sagen die Quellen': 'Linux (x86-64) und Windows (x64)',
          },
          {
            Punkt: 'Lokale Engine',
            'Das sagen die Quellen': 'Edition Local AI; Vulkan-GPU, CPU-Ersatz',
          },
          {
            Punkt: 'Modelldateien',
            'Das sagen die Quellen': 'GGUF; keine enthalten, Wahl oder Download in der App',
          },
          {
            Punkt: 'Empfohlenes Modell',
            'Das sagen die Quellen': 'Routing-Modell, Download von etwa 2,3 GB',
          },
          {
            Punkt: 'Lokale Server',
            'Das sagen die Quellen': 'Ollama, llama.cpp-Server, OpenAI-kompatibel',
          },
          {
            Punkt: 'Cloud-Anbieter',
            'Das sagen die Quellen': 'Eigene Schlüssel: OpenAI, Anthropic, Gemini u. a.',
          },
        ],
        note: 'Es sind weder RAM noch Speicherplatz noch GPU als Minimum veröffentlicht; das Tempo auf Ihrem Rechner ist unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von Website oder Dokumentation des Projekts; keiner wurde getestet.**',
        ],
        items: [
          '**Agententeams.** Benannte Agenten mit eigenem Anbieter, Modell, Werkzeug-Freigabeliste und @-Alias sowie Projekträume mit gemeinsamen Zielen und Dokumenten.',
          '**Anbieter.** OpenAI, Anthropic, Gemini, OpenRouter und DeepSeek in der Cloud; Ollama und llama.cpp-Server; jeder OpenAI-kompatible Server wie vLLM oder LM Studio.',
          '**Integrierte lokale Engine.** llama.cpp in einem eigenen Hilfsprozess, sodass ein Modellabsturz die App nicht schließt.',
          '**Agentensicherheit.** Shell-Befehle starten nur Programme einer Erlaubnisliste, ein Scanner lehnt zerstörerische Muster ab, und Skills brauchen zuerst Ihre Freigabe.',
          '**Gedächtnis und Protokoll.** Lange Chats werden automatisch zusammengefasst, das volle Transkript bleibt sichtbar, und eine Aktivitätszeitleiste hält Agentenaktionen fest.',
          '**Clients.** Eine Android-App und eine VS-Code-Erweiterung koppeln sich per sechsstelligem Code an den Desktop-Host.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung liegen Unterhaltungen, Anhänge und Skills in einer lokalen SQLite-Datenbank, und die App hat keine Telemetrie, keine Analyse, keine Cloud-Synchronisierung und kein Konto.** Netzwerkverkehr geht nur an Dienste, die Sie einrichten: Modellanbieter, gekoppelte Geräte, Websuche, Bild- oder Embedding-Anbieter, ClawHub-Skill-Suche und Hugging-Face-Modell-Downloads.',
          'Bei einem Cloud-Anbieter gehen Nachricht und relevanter Verlauf an diesen Anbieter. Die Erklärung ergänzt, dass API-Schlüssel nur verschleiert, nicht verschlüsselt sind, sodass jeder mit Lesezugriff auf Ihr Benutzerkonto sie wiederherstellen kann, und dass der Fernzugriff unverschlüsselt bleibt, bis TLS aktiviert ist.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Maintainers, keine Prüfergebnisse. PromptQuorum hat den Quellcode nicht im Detail gelesen und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Linux- und Windows-Nutzer mit Ollama oder llama.cpp**, die mehrere unterschiedlich konfigurierte Agenten in einem Chat wollen.',
          '**Entwickler**, die Agententeams in VS Code oder auf einem Android-Handy über den eigenen Rechner erreichen möchten.',
          '**Open-Source-Orientierte**, die GPL- und LGPL-Lizenzen und kein Konto bevorzugen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Tempo.** Das Projekt veröffentlicht keinen Benchmark, und PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Datenschutzaussagen.** Die Angaben zu keiner Telemetrie und lokaler Speicherung wurden nicht gegen Code oder Netzwerkverkehr geprüft.',
          '**Hardwarebedarf.** Kein Minimum für RAM, Speicher oder GPU ist veröffentlicht.',
          '**Pflege.** Es gibt nur zwei Versionen vom 25. und 28. September 2026, ein späteres Update wurde nicht gefunden; das Verzeichnis warnt, sobald das letzte Update älter als 90 Tage ist.',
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
            App: '[Jan](/de/power-local-llm/jan-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / Apache 2.0 (Variante)',
            Hauptunterschied: 'Lokale Desktop-Chat-App mit lokalen Modellen',
          },
          {
            App: '[AnythingLLM](/de/power-local-llm/anythingllm-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Gratis / MIT',
            Hauptunterschied: 'Dokumenten-Chat mit Agenten und vielen Anbietern',
          },
          {
            App: '[Msty](/de/power-local-llm/msty-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Closed Source',
            Hauptunterschied: 'Desktop-Chat-Client für lokale und Cloud-Modelle',
          },
          {
            App: '[5ire](/de/power-local-llm/5ire-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / Apache 2.0 (geändert)',
            Hauptunterschied: 'Desktop-Assistent mit MCP-Werkzeugen und eigenen Schlüsseln',
          },
        ],
        note: 'Wettbewerberdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeweils beim Anbieter. Keine App wurde gegen Verzeta Studio getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Verzeta Studio kostenlos?',
            a: 'Dokumentation und FAQ nennen es kostenlos und Open Source und geben keinen Preis an. Cloud-Anbieter rechnen pro Token mit Ihrem eigenen Konto ab, und für Organisationen, die GPL oder LGPL nicht nutzen können, wird eine kommerzielle Lizenz angeboten.',
          },
          {
            q: 'Funktioniert Verzeta Studio ohne Internet?',
            a: 'Laut Dokumentation braucht es eine Verbindung nur für Cloud-Anbieter, Websuche, Modell-Downloads und Fernkopplung; lokale Modelle können also laufen, sobald eine Modelldatei vorliegt. PromptQuorum hat es nicht ohne Netzwerk getestet.',
          },
          {
            q: 'Läuft es auf einem Mac?',
            a: 'Es gibt keinen fertigen macOS-Download; laut Dokumentation wird macOS aus dem Quellcode gebaut. Die Android- und VS-Code-Clients benötigen einen laufenden Verzeta-Studio-Host.',
          },
          {
            q: 'Wer entwickelt Verzeta Studio?',
            a: 'Die FAQ nennt Aditya Mehra als Entwickler; Firmenadresse, Impressum oder Land wurden nicht gefunden, daher zeigt das Verzeichnis keine Landesflagge.',
          },
          {
            q: 'Was ist die neueste Version von Verzeta Studio?',
            a: 'Das neueste GitHub-Release ist [v1.0.1](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1), veröffentlicht am 28. September 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Verzeta Studio ist ein junger Open-Source-Desktop-Host, der laut Dokumentation mehrere Agenten mit lokalen oder Cloud-Modellen ausführt und Daten auf Ihrem Rechner hält. Dagegen stehen: Die integrierte lokale Engine kennt keine Tool-Aufrufe, es gibt keinen fertigen Mac-Download, keine Hardwareanforderungen, nur zwei Versionen, und keine Datenschutz- oder Tempoaussage wurde hier getestet. Probieren Sie es zuerst mit Ollama oder der Edition Local AI an einem unkritischen Projekt.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Verzeta-Website](https://verzeta.com) — Produktübersicht und FAQ, gelesen am 26. Dezember 2026.',
          '[Verzeta-Dokumentation](https://verzeta.com/docs/) — Anbieter, lokale Engine und Sicherheitseinstellungen.',
          '[Verzeta-Datenschutzerklärung](https://verzeta.com/privacy/) — Datenspeicherung und Netzwerkverkehr.',
          '[Verzeta Studio auf GitHub](https://github.com/Verzeta/Verzeta-Studio) — Release v1.0.1 und Dateiliste.',
          '[Verzeta-Lizenzhinweise](https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md) — GPL, LGPL und kommerzielle Bedingungen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Jan Review](/de/power-local-llm/jan-review) — eine lokale Desktop-Chat-App.',
          '[AnythingLLM Review](/de/power-local-llm/anythingllm-review) — Dokumenten-Chat mit Agenten und vielen Anbietern.',
          '[Msty Review](/de/power-local-llm/msty-review) — ein Desktop-Chat-Client für lokale und Cloud-Modelle.',
          '[5ire Review](/de/power-local-llm/5ire-review) — ein Desktop-Assistent mit MCP-Werkzeugen.',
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
    title: 'Verzeta Studio Review: la edición de IA local sin llamadas a herramientas',
    seoTitle: 'Verzeta Studio Review: motor local sin herramientas',
    intro: 'Verzeta Studio es una aplicación de escritorio para Linux y Windows en la que, según su desarrollador, varios agentes de IA trabajan en equipo dentro de una conversación, con modelos locales o en la nube. Esta reseña se basa en su sitio web, su documentación, su política de privacidad y su versión de GitHub, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Verzeta Studio ejecuta modelos locales en un chat multiagente para Linux y Windows, pero su motor integrado no admite herramientas. Licencia y datos.',
    twitterDescription: 'Verzeta Studio ejecuta modelos locales en un chat multiagente para Linux y Windows, pero su motor integrado no admite herramientas. Licencia y datos.',
    audience: 'Lectores que quieren saber si Verzeta Studio puede ejecutar modelos de IA local, qué no puede hacer su motor integrado, qué plataformas admite y qué sale del equipo.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verzeta Studio review',
    targetKeywords: [
      'verzeta studio reseña',
      'verzeta studio',
      'verzeta ia',
      'verzeta.com',
      'verzeta edición ia local',
      'verzeta chat multiagente',
      'verzeta llama.cpp',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Verzeta Studio (versión 1.0.1, publicada el 28 de septiembre de 2026) es una aplicación de escritorio para Linux y Windows que el proyecto describe como gratuita y de código abierto; su edición aparte Local AI ejecuta modelos en tu propio equipo.** El motor integrado no admite llamadas a herramientas, así que los agentes que las necesiten deben usar Ollama o un proveedor en la nube.',
    quickAnswerTop: {
      es: {
        question: '¿Verzeta Studio ejecuta modelos de IA local?',
        answer: 'Sí, en la edición Local AI. Incluye un motor llama.cpp que ejecuta modelos GGUF que eliges o descargas en la aplicación; la edición Standard se conecta en cambio a Ollama, a un servidor llama.cpp o a proveedores en la nube. Según la documentación, el motor integrado no tiene llamadas a herramientas ni heartbeats.',
        bullets: [
          'Hay descargas listas para Linux (AppImage) y Windows (zip); macOS se compila desde el código fuente.',
          'Los modelos no vienen incluidos: el modelo de enrutamiento recomendado es una descarga de unos 2,3 GB.',
          'Los proveedores en la nube, como OpenAI, Anthropic y Gemini, son opcionales y usan tus propias claves de API.',
          'Según el desarrollador, no hay telemetría, cuenta ni servidor de Verzeta.',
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
        label: 'Antes de instalar Verzeta Studio',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Verzeta Studio?',
        anchor: 'what-is-verzeta-studio',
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
            text: 'Verzeta Studio es una aplicación de chat de escritorio en la que varios agentes con nombre, cada uno con su modelo y sus herramientas, colaboran en una misma conversación.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas una aplicación, eliges un motor local o una clave de proveedor y montas un equipo de agentes que, según la documentación, pueden escribir archivos y ejecutar comandos permitidos, con aprobaciones.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.0.1 se publicó el 28 de septiembre de 2026; el 26 de diciembre de 2026 no se encontró ninguna versión ni commit posterior; el repositorio es nuevo (creado el 25 de septiembre de 2026).',
          'Ediciones: Standard (nube y servidores propios) y Local AI (añade el motor llama.cpp integrado), cada una como AppImage para Linux y zip para Windows.',
          'Modelos: el motor integrado no tiene llamadas a herramientas; se admiten Ollama, servidores llama.cpp y servidores compatibles con OpenAI.',
          'Desarrollador: la FAQ nombra a una persona; no se encontró dirección de empresa ni país, por lo que el directorio no muestra bandera.',
          'Base: sitio web, documentación, política de privacidad y versión de GitHub, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Verzeta Studio. Las afirmaciones de velocidad, calidad y privacidad que siguen son las del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Verzeta Studio',
        content: '**El motor local integrado de Verzeta Studio no puede llamar a herramientas y el proyecto es joven; comprueba ambas cosas antes de montar un flujo de trabajo sobre él.**',
        items: [
          'Lo que la página de inicio no destaca: la [edición Local AI](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1) es una descarga aparte, y la documentación indica que su motor no tiene llamadas a herramientas ni heartbeats y limita las respuestas a 1.024 tokens con el ajuste Auto.',
          'Límites conocidos, según las páginas del proyecto: las descargas listas cubren solo Linux y Windows, el cliente de Android aún no está en Google Play y en Windows no hay un sandbox nativo para los scripts del lienzo, solo un analizador de patrones peligrosos.',
          'Cuidado: según la [política de privacidad](https://verzeta.com/privacy/), las claves de API están ofuscadas, no cifradas, y el acceso remoto no va cifrado hasta que activas TLS.',
          'Licencia: los archivos llevan cabeceras GPL-3.0-or-later o LGPL-3.0-or-later, y se ofrece una licencia comercial para uso propietario.',
          'Alternativas: [Jan](/es/power-local-llm/jan-review), [AnythingLLM](/es/power-local-llm/anythingllm-review) o [Msty](/es/power-local-llm/msty-review).',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Verzeta Studio.',
      },
      overview: {
        id: 'what-is-verzeta-studio',
        title: '¿Qué es Verzeta Studio?',
        content: [
          '**Verzeta Studio es el anfitrión de una pequeña familia de aplicaciones: ejecuta los agentes, los modelos y las herramientas en tu equipo, mientras que los clientes de Android y VS Code solo se conectan por WebSocket.** Según la documentación, cada agente de una conversación tiene su propio modelo, rol, prompt de sistema y lista de herramientas; los agentes se pasan el trabajo con @menciones.',
          'El proyecto se publica en [verzeta.com](https://verzeta.com) y en GitHub como [Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio). La FAQ nombra a Aditya Mehra como desarrollador que no opera ningún servicio que reciba datos de usuarios; no cita ninguna empresa. Otras partes opcionales son la búsqueda web (DuckDuckGo por defecto), la generación de imágenes y las skills del catálogo ClawHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Verzeta Studio se descarga de GitHub Releases, como AppImage para Linux o zip para Windows, en una edición Standard y otra Local AI.**',
        ],
        columns: [
          'Opción',
          'Dónde conseguirla',
        ],
        rows: [
          {
            'Opción': 'Linux, Standard',
            'Dónde conseguirla': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-x86_64.AppImage)',
          },
          {
            'Opción': 'Linux, Local AI',
            'Dónde conseguirla': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-localai-x86_64.AppImage)',
          },
          {
            'Opción': 'Windows, Standard',
            'Dónde conseguirla': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64.zip)',
          },
          {
            'Opción': 'Windows, Local AI',
            'Dónde conseguirla': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64-localai.zip)',
          },
          {
            'Opción': 'macOS',
            'Dónde conseguirla': 'Sin descarga lista; se compila desde el código fuente',
          },
          {
            'Opción': 'Cliente de Android',
            'Dónde conseguirla': '[Verzeta-Android en GitHub](https://github.com/Verzeta/Verzeta-Android)',
          },
          {
            'Opción': 'Cliente de VS Code',
            'Dónde conseguirla': '[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=verzeta.verzeta)',
          },
          {
            'Opción': 'Sitio web',
            'Dónde conseguirla': '[verzeta.com](https://verzeta.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Dónde conseguirla': '[verzeta.com/privacy](https://verzeta.com/privacy/)',
          },
          {
            'Opción': 'Código fuente',
            'Dónde conseguirla': '[github.com/Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)',
          },
        ],
        note: 'Versión revisada: 1.0.1, publicada el 28 de septiembre de 2026 según la página de versiones de GitHub, la última actualización del proyecto encontrada el 26 de diciembre de 2026. Las descargas pesan entre unos 217 y 292 MB según los archivos de la versión; los modelos se descargan aparte. No se indica precio y el proyecto se presenta como gratuito y de código abierto; PromptQuorum no descargó ni ejecutó los archivos.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La documentación da la memoria necesaria por modelo en lugar de un equipo mínimo; un modelo 7B en Q4_K_M ocupa unos 4 GiB, según ella.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'Linux (x86-64) y Windows (x64)',
          },
          {
            Elemento: 'Motor local',
            'Qué dicen las fuentes': 'Edición Local AI; GPU con Vulkan, CPU de respaldo',
          },
          {
            Elemento: 'Archivos de modelo',
            'Qué dicen las fuentes': 'GGUF; ninguno incluido, se elige o descarga en la app',
          },
          {
            Elemento: 'Modelo recomendado',
            'Qué dicen las fuentes': 'Modelo de enrutamiento, descarga de unos 2,3 GB',
          },
          {
            Elemento: 'Servidores locales',
            'Qué dicen las fuentes': 'Ollama, servidor llama.cpp, compatible con OpenAI',
          },
          {
            Elemento: 'Proveedores en la nube',
            'Qué dicen las fuentes': 'Tus claves: OpenAI, Anthropic, Gemini y otros',
          },
        ],
        note: 'No se publica un mínimo de RAM, disco o GPU, así que la velocidad en tu equipo es desconocida.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto siguiente procede del sitio web o la documentación del proyecto; ninguno se ha probado.**',
        ],
        items: [
          '**Equipos de agentes.** Agentes con nombre, con su propio proveedor, modelo, lista de herramientas permitidas y alias @, además de salas de proyecto con objetivos y documentos compartidos.',
          '**Proveedores.** OpenAI, Anthropic, Gemini, OpenRouter y DeepSeek en la nube; Ollama y servidores llama.cpp; cualquier servidor compatible con OpenAI, como vLLM o LM Studio.',
          '**Motor local integrado.** llama.cpp en un proceso auxiliar aparte, de modo que un fallo del modelo no cierra la aplicación.',
          '**Seguridad de los agentes.** Los comandos de shell solo ejecutan programas de una lista permitida, un analizador rechaza patrones destructivos y las skills necesitan tu aprobación antes.',
          '**Memoria y registro.** Las conversaciones largas se resumen automáticamente mientras la transcripción completa sigue visible, y una cronología de actividad registra las acciones de los agentes.',
          '**Clientes.** Una aplicación de Android y una extensión de VS Code se emparejan con el anfitrión de escritorio mediante un código de seis dígitos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, las conversaciones, los adjuntos y las skills se guardan en una base de datos SQLite local, y la aplicación no tiene telemetría, analíticas, sincronización en la nube ni cuenta.** El tráfico de red solo va a servicios que configuras tú: proveedores de modelos, dispositivos emparejados, búsqueda web, proveedores de imágenes o embeddings, búsqueda de skills en ClawHub y descargas de modelos de Hugging Face.',
          'Con un proveedor en la nube, el mensaje y el historial relevante se envían a ese proveedor. La política añade que las claves de API están ofuscadas pero no cifradas, por lo que cualquiera que pueda leer los archivos de tu cuenta de usuario puede recuperarlas, y que el acceso remoto no va cifrado hasta activar TLS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del mantenedor, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en detalle ni inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Linux y Windows con Ollama o llama.cpp** que quieren varios agentes configurados de forma distinta en un solo chat.',
          '**Desarrolladores** que quieren acceder a equipos de agentes desde VS Code o un teléfono Android a través de su propio equipo.',
          '**Personas aficionadas al código abierto** que prefieren licencias GPL y LGPL y no tener cuenta.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** El proyecto no publica ningún benchmark y PromptQuorum no ejecutó tareas.',
          '**Declaraciones de privacidad.** Las afirmaciones de ausencia de telemetría y almacenamiento local no se contrastaron con el código ni con el tráfico de red.',
          '**Requisitos de hardware.** No se publica un mínimo de RAM, disco o GPU.',
          '**Mantenimiento.** Solo existen dos versiones, del 25 y el 28 de septiembre de 2026, y no se encontró ninguna actualización posterior; el directorio avisa cuando la última actualización supera los 90 días.',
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
            App: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0 (variante)',
            'Diferencia clave': 'Chat de escritorio local con modelos locales',
          },
          {
            App: '[AnythingLLM](/es/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat con documentos, agentes y muchos proveedores',
          },
          {
            App: '[Msty](/es/power-local-llm/msty-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'Cliente de chat de escritorio para modelos locales y en la nube',
          },
          {
            App: '[5ire](/es/power-local-llm/5ire-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0 (modificada)',
            'Diferencia clave': 'Asistente de escritorio con herramientas MCP y tus claves',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Verzeta Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Verzeta Studio es gratis?',
            a: 'La documentación y la FAQ lo describen como gratuito y de código abierto, sin indicar precio. Los proveedores en la nube cobran por token en tu propia cuenta, y se ofrece una licencia comercial a las organizaciones que no puedan usar GPL o LGPL.',
          },
          {
            q: '¿Verzeta Studio funciona sin internet?',
            a: 'Según la documentación, solo hace falta conexión para los proveedores en la nube, la búsqueda web, las descargas de modelos y el emparejamiento remoto; los modelos locales pueden funcionar una vez que el archivo está en disco. PromptQuorum no lo probó sin red.',
          },
          {
            q: '¿Funciona en Mac?',
            a: 'No hay una descarga de macOS lista para usar; según la documentación, macOS se compila desde el código fuente. Los clientes de Android y VS Code necesitan un anfitrión Verzeta Studio en marcha.',
          },
          {
            q: '¿Quién desarrolla Verzeta Studio?',
            a: 'La FAQ nombra a Aditya Mehra como desarrollador; no se encontró dirección de empresa, aviso legal ni país, por lo que el directorio no muestra bandera.',
          },
          {
            q: '¿Cuál es la última versión de Verzeta Studio?',
            a: 'La última versión en GitHub es la [v1.0.1](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1), publicada el 28 de septiembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Verzeta Studio es un anfitrión de escritorio joven y de código abierto que, según su documentación, ejecuta varios agentes con modelos locales o en la nube y mantiene los datos en tu equipo. En contra: su motor local integrado no tiene llamadas a herramientas, no hay descarga lista para Mac, no se publican requisitos de hardware, solo existen dos versiones y ninguna afirmación de privacidad o velocidad se probó aquí. Pruébalo primero con Ollama o la edición Local AI en un proyecto no sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Verzeta](https://verzeta.com) — resumen del producto y FAQ, leídos el 26 de diciembre de 2026.',
          '[Documentación de Verzeta](https://verzeta.com/docs/) — proveedores, motor local y ajustes de seguridad.',
          '[Política de privacidad de Verzeta](https://verzeta.com/privacy/) — almacenamiento de datos y tráfico de red.',
          '[Verzeta Studio en GitHub](https://github.com/Verzeta/Verzeta-Studio) — versión v1.0.1 y lista de archivos.',
          '[Notas de licencia de Verzeta](https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md) — GPL, LGPL y condiciones comerciales.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Jan Review](/es/power-local-llm/jan-review) — una aplicación de chat de escritorio local.',
          '[AnythingLLM Review](/es/power-local-llm/anythingllm-review) — chat con documentos, agentes y muchos proveedores.',
          '[Msty Review](/es/power-local-llm/msty-review) — un cliente de chat de escritorio para modelos locales y en la nube.',
          '[5ire Review](/es/power-local-llm/5ire-review) — un asistente de escritorio con herramientas MCP.',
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
    title: 'Verzeta Studio Review : l’édition IA locale sans appels d’outils',
    seoTitle: 'Verzeta Studio Review : moteur local sans appels d’outils',
    intro: 'Verzeta Studio est une application de bureau pour Linux et Windows où, selon son éditeur, plusieurs agents d’IA travaillent en équipe dans une même conversation, avec des modèles locaux ou cloud. Cet avis repose sur son site, sa documentation, sa politique de confidentialité et sa version GitHub, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Verzeta Studio exécute des modèles locaux en chat multi-agents sous Linux et Windows, mais son moteur intégré n’appelle pas d’outils. Licence, vie privée.',
    twitterDescription: 'Verzeta Studio exécute des modèles locaux en chat multi-agents sous Linux et Windows, mais son moteur intégré n’appelle pas d’outils. Licence, vie privée.',
    audience: 'Lecteurs qui veulent savoir si Verzeta Studio peut exécuter des modèles d’IA locale, ce que son moteur intégré ne sait pas faire, quelles plateformes il prend en charge et ce qui quitte la machine.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verzeta Studio review',
    targetKeywords: [
      'verzeta studio avis',
      'verzeta studio',
      'verzeta ia',
      'verzeta.com',
      'verzeta édition ia locale',
      'verzeta chat multi-agents',
      'verzeta llama.cpp',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Verzeta Studio (version 1.0.1, publiée le 28 septembre 2026) est une application de bureau pour Linux et Windows que le projet dit gratuite et open source ; son édition distincte Local AI exécute des modèles sur votre propre ordinateur.** Le moteur intégré ne prend pas en charge les appels d’outils : les agents qui en ont besoin doivent passer par Ollama ou un fournisseur cloud.',
    quickAnswerTop: {
      fr: {
        question: 'Verzeta Studio exécute-t-il des modèles d’IA locale ?',
        answer: 'Oui, dans l’édition Local AI. Elle inclut un moteur llama.cpp qui exécute des modèles GGUF que vous choisissez ou téléchargez dans l’application ; l’édition Standard se connecte à la place à Ollama, à un serveur llama.cpp ou à des fournisseurs cloud. Selon la documentation, le moteur intégré n’a ni appels d’outils ni heartbeats.',
        bullets: [
          'Des téléchargements prêts à l’emploi existent pour Linux (AppImage) et Windows (zip) ; macOS se compile à partir des sources.',
          'Les modèles ne sont pas inclus : le modèle de routage recommandé représente un téléchargement d’environ 2,3 Go.',
          'Les fournisseurs cloud comme OpenAI, Anthropic et Gemini sont facultatifs et utilisent vos propres clés d’API.',
          'Selon l’éditeur, il n’y a ni télémétrie, ni compte, ni serveur Verzeta.',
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
        label: 'Avant d’installer Verzeta Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Verzeta Studio ?',
        anchor: 'what-is-verzeta-studio',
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
        label: 'Flux de données et confidentialité',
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
            text: 'Verzeta Studio est une application de chat de bureau où plusieurs agents nommés, chacun avec son modèle et ses outils, collaborent dans une même conversation.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez une application, choisissez un moteur local ou une clé de fournisseur, puis composez une équipe d’agents qui peuvent, selon la documentation, écrire des fichiers et lancer des commandes autorisées, avec validation.',
          },
        ],
        items: [
          'Maintenance : la version 1.0.1 a été publiée le 28 septembre 2026 ; aucune version ni aucun commit plus récent n’a été trouvé le 26 décembre 2026 ; le dépôt est récent (créé le 25 septembre 2026).',
          'Éditions : Standard (cloud et serveurs auto-hébergés) et Local AI (ajoute le moteur llama.cpp intégré), chacune en AppImage Linux et en zip Windows.',
          'Modèles : le moteur intégré n’a pas d’appels d’outils ; Ollama, les serveurs llama.cpp et les serveurs compatibles OpenAI sont pris en charge.',
          'Éditeur : la FAQ cite un développeur individuel ; aucune adresse d’entreprise ni aucun pays n’a été trouvé, donc l’annuaire n’affiche pas de drapeau.',
          'Base : site, documentation, politique de confidentialité et version GitHub, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Verzeta Studio. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Verzeta Studio',
        content: '**Le moteur local intégré de Verzeta Studio ne peut pas appeler d’outils et le projet est jeune ; vérifiez les deux avant de bâtir un flux de travail dessus.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : l’[édition Local AI](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1) est un téléchargement distinct, et la documentation indique que son moteur n’a ni appels d’outils ni heartbeats et limite les réponses à 1 024 tokens avec le réglage Auto.',
          'Limites connues, selon les pages du projet : les téléchargements prêts à l’emploi ne couvrent que Linux et Windows, le client Android n’est pas encore sur Google Play, et sous Windows il n’y a pas de bac à sable natif pour les scripts du canevas, seulement un analyseur de motifs dangereux.',
          'À surveiller : selon la [politique de confidentialité](https://verzeta.com/privacy/), les clés d’API sont brouillées, pas chiffrées, et l’accès à distance n’est pas chiffré tant que TLS n’est pas activé.',
          'Licence : les fichiers portent des en-têtes GPL-3.0-or-later ou LGPL-3.0-or-later, et une licence commerciale est proposée pour un usage propriétaire.',
          'Alternatives : [Jan](/fr/power-local-llm/jan-review), [AnythingLLM](/fr/power-local-llm/anythingllm-review) ou [Msty](/fr/power-local-llm/msty-review).',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Verzeta Studio.',
      },
      overview: {
        id: 'what-is-verzeta-studio',
        title: 'Qu’est-ce que Verzeta Studio ?',
        content: [
          '**Verzeta Studio est l’hôte d’une petite famille d’applications : il exécute les agents, les modèles et les outils sur votre machine, tandis que les clients Android et VS Code s’y connectent seulement par WebSocket.** Selon la documentation, chaque agent d’une conversation a son modèle, son rôle, son prompt système et sa liste d’outils ; les agents se passent le travail par @mention.',
          'Le projet est publié sur [verzeta.com](https://verzeta.com) et sur GitHub sous [Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio). La FAQ nomme Aditya Mehra comme développeur n’exploitant aucun service qui reçoive des données d’utilisateurs ; aucune société n’est citée. Les autres éléments facultatifs sont la recherche web (DuckDuckGo par défaut), la génération d’images et les skills du catalogue ClawHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Verzeta Studio se télécharge sur GitHub Releases, en AppImage pour Linux ou en zip pour Windows, dans une édition Standard et une édition Local AI.**',
        ],
        columns: [
          'Option',
          'Où l’obtenir',
        ],
        rows: [
          {
            Option: 'Linux, Standard',
            'Où l’obtenir': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-x86_64.AppImage)',
          },
          {
            Option: 'Linux, Local AI',
            'Où l’obtenir': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-localai-x86_64.AppImage)',
          },
          {
            Option: 'Windows, Standard',
            'Où l’obtenir': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64.zip)',
          },
          {
            Option: 'Windows, Local AI',
            'Où l’obtenir': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64-localai.zip)',
          },
          {
            Option: 'macOS',
            'Où l’obtenir': 'Pas de téléchargement prêt ; compilation depuis les sources',
          },
          {
            Option: 'Client Android',
            'Où l’obtenir': '[Verzeta-Android sur GitHub](https://github.com/Verzeta/Verzeta-Android)',
          },
          {
            Option: 'Client VS Code',
            'Où l’obtenir': '[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=verzeta.verzeta)',
          },
          {
            Option: 'Site web',
            'Où l’obtenir': '[verzeta.com](https://verzeta.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Où l’obtenir': '[verzeta.com/privacy](https://verzeta.com/privacy/)',
          },
          {
            Option: 'Code source',
            'Où l’obtenir': '[github.com/Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)',
          },
        ],
        note: 'Version examinée : 1.0.1, publiée le 28 septembre 2026 selon la page de version GitHub, dernière mise à jour amont trouvée le 26 décembre 2026. Les téléchargements pèsent environ 217 à 292 Mo selon la taille des fichiers de la version ; les modèles se téléchargent à part. Aucun prix n’est indiqué et le projet se dit gratuit et open source ; PromptQuorum n’a ni téléchargé ni exécuté les fichiers.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**La documentation donne des besoins en mémoire par modèle plutôt qu’une configuration minimale ; un modèle 7B en Q4_K_M occupe environ 4 Gio, selon elle.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'Linux (x86-64) et Windows (x64)',
          },
          {
            'Élément': 'Moteur local',
            'Ce que disent les sources': 'Édition Local AI ; GPU Vulkan, repli CPU',
          },
          {
            'Élément': 'Fichiers de modèle',
            'Ce que disent les sources': 'GGUF ; aucun inclus, choix ou téléchargement dans l’app',
          },
          {
            'Élément': 'Modèle recommandé',
            'Ce que disent les sources': 'Modèle de routage, téléchargement d’environ 2,3 Go',
          },
          {
            'Élément': 'Serveurs locaux',
            'Ce que disent les sources': 'Ollama, serveur llama.cpp, compatible OpenAI',
          },
          {
            'Élément': 'Fournisseurs cloud',
            'Ce que disent les sources': 'Vos clés : OpenAI, Anthropic, Gemini, autres',
          },
        ],
        note: 'Aucun minimum de RAM, de disque ou de GPU n’est publié ; la vitesse sur votre ordinateur est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site ou de la documentation du projet ; aucun n’a été testé.**',
        ],
        items: [
          '**Équipes d’agents.** Des agents nommés avec leur fournisseur, leur modèle, leur liste d’outils autorisés et leur alias @, plus des salles de projet avec objectifs et documents partagés.',
          '**Fournisseurs.** OpenAI, Anthropic, Gemini, OpenRouter et DeepSeek dans le cloud ; Ollama et serveurs llama.cpp ; tout serveur compatible OpenAI comme vLLM ou LM Studio.',
          '**Moteur local intégré.** llama.cpp dans un processus auxiliaire séparé, si bien qu’un plantage du modèle ne ferme pas l’application.',
          '**Sécurité des agents.** Les commandes shell ne lancent que des programmes d’une liste autorisée, un analyseur refuse les motifs destructeurs et les skills exigent votre accord préalable.',
          '**Mémoire et journal.** Les longues conversations sont résumées automatiquement tandis que la transcription complète reste visible, et une chronologie d’activité consigne les actions des agents.',
          '**Clients.** Une application Android et une extension VS Code se couplent à l’hôte de bureau avec un code à six chiffres.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, conversations, pièces jointes et skills sont stockées dans une base SQLite locale, et l’application n’a ni télémétrie, ni analyse, ni synchronisation cloud, ni compte.** Le trafic réseau ne va qu’aux services que vous configurez : fournisseurs de modèles, appareils couplés, recherche web, fournisseurs d’images ou d’embeddings, recherche de skills ClawHub et téléchargements de modèles Hugging Face.',
          'Avec un fournisseur cloud, le message et l’historique pertinent sont envoyés à ce fournisseur. La politique ajoute que les clés d’API sont brouillées mais non chiffrées, donc récupérables par quiconque peut lire les fichiers de votre compte, et que l’accès à distance n’est pas chiffré tant que TLS n’est pas activé.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du mainteneur, pas des résultats d’audit. PromptQuorum n’a pas lu le code source en détail ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Utilisateurs Linux et Windows avec Ollama ou llama.cpp** qui veulent plusieurs agents configurés différemment dans un seul chat.',
          '**Développeurs** qui veulent joindre des équipes d’agents depuis VS Code ou un téléphone Android via leur propre ordinateur.',
          '**Amateurs d’open source** qui préfèrent les licences GPL et LGPL et l’absence de compte.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Le projet ne publie aucun benchmark et PromptQuorum n’a exécuté aucune tâche.',
          '**Déclarations de confidentialité.** Les affirmations d’absence de télémétrie et de stockage local n’ont pas été vérifiées par rapport au code ou au trafic réseau.',
          '**Besoins matériels.** Aucun minimum de RAM, de disque ou de GPU n’est publié.',
          '**Maintenance.** Il n’existe que deux versions, du 25 et du 28 septembre 2026, et aucune mise à jour plus récente n’a été trouvée ; l’annuaire affiche un avertissement dès que la dernière mise à jour dépasse 90 jours.',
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
          'Différence clé',
        ],
        rows: [
          {
            App: '[Jan](/fr/power-local-llm/jan-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0 (variante)',
            'Différence clé': 'Chat de bureau local avec modèles locaux',
          },
          {
            App: '[AnythingLLM](/fr/power-local-llm/anythingllm-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Chat documentaire avec agents et nombreux fournisseurs',
          },
          {
            App: '[Msty](/fr/power-local-llm/msty-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / code fermé',
            'Différence clé': 'Client de chat de bureau pour modèles locaux et cloud',
          },
          {
            App: '[5ire](/fr/power-local-llm/5ire-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0 (modifiée)',
            'Différence clé': 'Assistant de bureau avec outils MCP et vos clés',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application. Aucune n’a été testée face à Verzeta Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Verzeta Studio est-il gratuit ?',
            a: 'La documentation et la FAQ le décrivent comme gratuit et open source sans indiquer de prix. Les fournisseurs cloud facturent au token sur votre propre compte, et une licence commerciale est proposée aux organisations qui ne peuvent pas utiliser la GPL ou la LGPL.',
          },
          {
            q: 'Verzeta Studio fonctionne-t-il sans internet ?',
            a: 'Selon la documentation, une connexion n’est nécessaire que pour les fournisseurs cloud, la recherche web, les téléchargements de modèles et le couplage à distance ; les modèles locaux peuvent donc tourner une fois le fichier sur le disque. PromptQuorum ne l’a pas testé sans réseau.',
          },
          {
            q: 'Fonctionne-t-il sur Mac ?',
            a: 'Il n’existe pas de téléchargement macOS prêt à l’emploi ; selon la documentation, macOS se compile à partir des sources. Les clients Android et VS Code ont besoin d’un hôte Verzeta Studio en fonctionnement.',
          },
          {
            q: 'Qui édite Verzeta Studio ?',
            a: 'La FAQ cite Aditya Mehra comme développeur ; aucune adresse d’entreprise, mention légale ni pays n’a été trouvé, donc l’annuaire n’affiche pas de drapeau.',
          },
          {
            q: 'Quelle est la dernière version de Verzeta Studio ?',
            a: 'La dernière version sur GitHub est la [v1.0.1](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1), publiée le 28 septembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Verzeta Studio est un hôte de bureau open source récent qui, selon sa documentation, exécute plusieurs agents sur des modèles locaux ou cloud et garde les données sur votre machine. En face : son moteur local intégré n’a pas d’appels d’outils, il n’y a pas de téléchargement Mac prêt à l’emploi, aucune exigence matérielle n’est publiée, il n’existe que deux versions et aucune affirmation de confidentialité ou de vitesse n’a été testée ici. Essayez-le d’abord avec Ollama ou l’édition Local AI sur un projet non sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Verzeta](https://verzeta.com) — présentation du produit et FAQ, lus le 26 décembre 2026.',
          '[Documentation de Verzeta](https://verzeta.com/docs/) — fournisseurs, moteur local et réglages de sécurité.',
          '[Politique de confidentialité de Verzeta](https://verzeta.com/privacy/) — stockage des données et trafic réseau.',
          '[Verzeta Studio sur GitHub](https://github.com/Verzeta/Verzeta-Studio) — version v1.0.1 et liste des fichiers.',
          '[Notes de licence de Verzeta](https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md) — GPL, LGPL et conditions commerciales.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Jan Review](/fr/power-local-llm/jan-review) — une application de chat de bureau locale.',
          '[AnythingLLM Review](/fr/power-local-llm/anythingllm-review) — chat documentaire avec agents et nombreux fournisseurs.',
          '[Msty Review](/fr/power-local-llm/msty-review) — un client de chat de bureau pour modèles locaux et cloud.',
          '[5ire Review](/fr/power-local-llm/5ire-review) — un assistant de bureau avec outils MCP.',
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
    title: 'Verzeta Studioレビュー：ローカルAI版にツール呼び出しなし',
    seoTitle: 'Verzeta Studioレビュー：ローカルエンジンの制限',
    intro: 'Verzeta StudioはLinuxとWindows向けのデスクトップアプリで、開発元によれば、複数のAIエージェントが1つの会話でチームとして働き、ローカルモデルもクラウドモデルも使えます。このレビューは2026年12月26日に確認した公式サイト、ドキュメント、プライバシーポリシー、GitHubのリリースに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Verzeta StudioはLinuxとWindowsでローカルモデルを使うマルチエージェントチャットですが、内蔵エンジンはツール呼び出し非対応です。入手先、ライセンス、プライバシーを整理。',
    twitterDescription: 'Verzeta StudioはLinuxとWindowsでローカルモデルを使うマルチエージェントチャットですが、内蔵エンジンはツール呼び出し非対応です。入手先、ライセンス、プライバシーを整理。',
    audience: 'Verzeta StudioがローカルのAIモデルを実行できるか、内蔵エンジンに何ができないか、対応プラットフォームと外部へ送られるデータを知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verzeta Studio レビュー',
    targetKeywords: [
      'verzeta studio レビュー',
      'verzeta studio',
      'verzeta ai',
      'verzeta.com',
      'verzeta ローカルAI版',
      'verzeta マルチエージェント チャット',
      'verzeta llama.cpp',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Verzeta Studio（バージョン1.0.1、2026年9月28日公開）はLinuxとWindows向けのデスクトップアプリで、プロジェクト側は無料のオープンソースと説明しています。別配布のLocal AI版は自分のPC上でモデルを実行します。** 内蔵エンジンはツール呼び出しに対応していないため、ツールが必要なエージェントにはOllamaまたはクラウドプロバイダーが必要です。',
    quickAnswerTop: {
      ja: {
        question: 'Verzeta StudioはローカルのAIモデルを実行できますか？',
        answer: 'はい、Local AI版で可能です。アプリ内で選ぶかダウンロードしたGGUFモデルを実行するllama.cppエンジンが同梱されています。Standard版は代わりにOllama、llama.cppサーバー、クラウドプロバイダーに接続します。ドキュメントによると、内蔵エンジンにはツール呼び出しもハートビートもありません。',
        bullets: [
          'ビルド済みのダウンロードはLinux（AppImage）とWindows（zip）向けで、macOSはソースからビルドします。',
          'モデルは同梱されておらず、推奨のルーティング用モデルは約2.3 GBのダウンロードです。',
          'OpenAI、Anthropic、Geminiなどのクラウドプロバイダーは任意で、自分のAPIキーを使います。',
          '開発元によると、テレメトリー、アカウント、Verzetaのサーバーはありません。',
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
        label: 'Verzeta Studioを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Verzeta Studioとは',
        anchor: 'what-is-verzeta-studio',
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
            text: 'Verzeta Studioは、それぞれ専用のモデルとツールを持つ複数の名前付きエージェントが1つの会話で協力するデスクトップのチャットアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを1つインストールし、ローカルエンジンかプロバイダーのキーを選んで、エージェントのチームを作ります。ドキュメントによると、エージェントはファイルを書き込み、許可されたコマンドを承認付きで実行できます。',
          },
        ],
        items: [
          'メンテナンス：バージョン1.0.1は2026年9月28日に公開され、2026年12月26日時点でそれ以降のリリースやコミットは見つかりませんでした。リポジトリは新しく、2026年9月25日に作成されています。',
          'エディション：Standard（クラウドと自前サーバー）とLocal AI（内蔵のllama.cppエンジンを追加）があり、それぞれLinux用AppImageとWindows用zipです。',
          'モデル：内蔵エンジンはツール呼び出し非対応で、Ollama、llama.cppサーバー、OpenAI互換サーバーに対応します。',
          '開発元：FAQには個人の開発者名が示されており、会社の住所や国は見つからなかったため、ディレクトリには国旗を表示していません。',
          '根拠：2026年12月26日に確認した公式サイト、ドキュメント、プライバシーポリシー、GitHubのリリース。実機テストは行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはVerzeta Studioをインストール・実行・計測していません。以下の速度、品質、プライバシーに関する記述はプロジェクト側の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Verzeta Studioを入れる前に',
        content: '**Verzeta Studioの内蔵ローカルエンジンはツールを呼び出せず、プロジェクト自体も新しいため、業務フローを組む前に両方を確認してください。**',
        items: [
          'トップページで目立たない点：[Local AI版](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1)は別ダウンロードで、ドキュメントによるとそのエンジンにはツール呼び出しもハートビートもなく、Autoの設定では返信が1,024トークンに制限されます。',
          '既知の制限（プロジェクトの公式ページによる）：ビルド済みはLinuxとWindowsのみ、AndroidクライアントはまだGoogle Playにありません。Windowsではキャンバスのスクリプト用のネイティブなサンドボックスがなく、危険なパターンを検出するスキャナーのみです。',
          '注意点：[プライバシーポリシー](https://verzeta.com/privacy/)によると、APIキーは暗号化ではなく難読化されており、リモートアクセスはTLSを有効にするまで暗号化されません。',
          'ライセンス：ファイルにはGPL-3.0-or-laterまたはLGPL-3.0-or-laterの表記があり、クローズドな利用向けに商用ライセンスが用意されています。',
          '代替：[Jan](/ja/power-local-llm/jan-review)、[AnythingLLM](/ja/power-local-llm/anythingllm-review)、[Msty](/ja/power-local-llm/msty-review)。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはVerzeta Studioをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-verzeta-studio',
        title: 'Verzeta Studioとは',
        content: [
          '**Verzeta Studioは小さなアプリ群のホストで、エージェント、モデル、ツールを自分のPC上で動かし、AndroidとVS CodeのクライアントはWebSocketで接続するだけです。** ドキュメントによると、会話内の各エージェントは専用のモデル、役割、システムプロンプト、ツール一覧を持ち、@メンションで作業を受け渡します。',
          'プロジェクトは[verzeta.com](https://verzeta.com)とGitHubの[Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)で公開されています。FAQはユーザーデータを受け取るサービスを運営していない開発者としてAditya Mehra氏の名前を挙げており、会社名はありません。任意の機能として、Web検索（標準はDuckDuckGo）、画像生成、ClawHubカタログのスキルがあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Verzeta StudioはGitHub Releasesから、LinuxはAppImage、Windowsはzipで入手します。StandardとLocal AIの2エディションがあります。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Linux、Standard',
            '入手方法': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-x86_64.AppImage)',
          },
          {
            '項目': 'Linux、Local AI',
            '入手方法': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-localai-x86_64.AppImage)',
          },
          {
            '項目': 'Windows、Standard',
            '入手方法': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64.zip)',
          },
          {
            '項目': 'Windows、Local AI',
            '入手方法': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64-localai.zip)',
          },
          {
            '項目': 'macOS',
            '入手方法': 'ビルド済みなし。ソースからビルド',
          },
          {
            '項目': 'Androidクライアント',
            '入手方法': '[GitHubのVerzeta-Android](https://github.com/Verzeta/Verzeta-Android)',
          },
          {
            '項目': 'VS Codeクライアント',
            '入手方法': '[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=verzeta.verzeta)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[verzeta.com](https://verzeta.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[verzeta.com/privacy](https://verzeta.com/privacy/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)',
          },
        ],
        note: '確認したバージョン：1.0.1。GitHubのリリースページによると2026年9月28日公開で、2026年12月26日時点で見つかった最新のアップストリーム更新です。ダウンロードサイズはリリースのアセット情報で約217〜292 MBで、モデルは別途ダウンロードします。価格の記載はなく、プロジェクトは無料のオープンソースとしています。PromptQuorumはファイルをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**ドキュメントは最小スペックではなくモデルごとのメモリ量を示しており、7BのQ4_K_Mモデルで約4 GiBとされています。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'Linux（x86-64）とWindows（x64）',
          },
          {
            '項目': 'ローカルエンジン',
            '情報源の記載': 'Local AI版。VulkanのGPU、CPUにも対応',
          },
          {
            '項目': 'モデルファイル',
            '情報源の記載': 'GGUF。同梱なし、アプリ内で選択・取得',
          },
          {
            '項目': '推奨モデル',
            '情報源の記載': 'ルーティング用、約2.3 GBのダウンロード',
          },
          {
            '項目': 'ローカルサーバー',
            '情報源の記載': 'Ollama、llama.cppサーバー、OpenAI互換',
          },
          {
            '項目': 'クラウド',
            '情報源の記載': '自分のキー：OpenAI、Anthropic、Geminiなど',
          },
        ],
        note: 'RAM、ディスク、GPUの最小要件は公開されておらず、お使いのPCでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべてプロジェクトのサイトまたはドキュメントの記載で、テストはしていません。**',
        ],
        items: [
          '**エージェントチーム。** プロバイダー、モデル、許可ツール一覧、@エイリアスを個別に持つ名前付きエージェントと、共有の目標や文書を持つプロジェクトルーム。',
          '**プロバイダー。** クラウドはOpenAI、Anthropic、Gemini、OpenRouter、DeepSeek。ほかにOllama、llama.cppサーバー、vLLMやLM StudioなどOpenAI互換のサーバー。',
          '**内蔵ローカルエンジン。** llama.cppを別プロセスで動かすため、モデルがクラッシュしてもアプリは終了しません。',
          '**エージェントの安全策。** シェルコマンドは許可リストのプログラムのみ実行し、破壊的なパターンはスキャナーが拒否し、スキルは事前の承認が必要です。',
          '**メモリとログ。** 長い会話は自動で要約され、全文は表示されたままで、アクティビティのタイムラインにエージェントの操作が記録されます。',
          '**クライアント。** AndroidアプリとVS Code拡張機能は、6桁のコードでデスクトップのホストとペアリングします。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、会話、添付ファイル、スキルはローカルのSQLiteデータベースに保存され、アプリにはテレメトリー、分析、クラウド同期、アカウントがありません。** ネットワーク通信は、ユーザーが設定したサービスにのみ行われます。モデルプロバイダー、ペアリングした端末、Web検索、画像や埋め込みのプロバイダー、ClawHubのスキル検索、Hugging Faceのモデルダウンロードです。',
          'クラウドプロバイダーを選ぶと、メッセージと関連する履歴がそのプロバイダーに送られます。ポリシーによると、APIキーは難読化されているだけで暗号化されておらず、ユーザーアカウントのファイルを読める人は復元でき、リモートアクセスはTLSを有効にするまで暗号化されません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはメンテナーの説明であり、監査の結果ではありません。PromptQuorumはソースコードを詳細には読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Ollamaやllama.cppを使うLinux・Windowsユーザー**で、設定の異なる複数のエージェントを1つのチャットで使いたい方。',
          '**開発者**で、自分のPCを介してVS CodeやAndroidスマートフォンからエージェントチームを使いたい方。',
          '**オープンソース志向の方**で、GPL・LGPLライセンスとアカウント不要を好む方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** プロジェクトはベンチマークを公開しておらず、PromptQuorumもタスクを実行していません。',
          '**プライバシーの説明。** テレメトリーなし・ローカル保存という主張は、コードやネットワーク通信と照合していません。',
          '**必要なハードウェア。** RAM、ディスク、GPUの最小要件は公開されていません。',
          '**メンテナンス。** リリースは2026年9月25日と28日の2つだけで、それ以降の更新は見つかりませんでした。最終更新から90日を超えるとディレクトリが警告を表示します。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格 / ライセンス': '無料 / Apache 2.0（変種）',
            '主な違い': 'ローカルモデルを使うローカル重視のデスクトップチャット',
          },
          {
            'アプリ': '[AnythingLLM](/ja/power-local-llm/anythingllm-review)',
            '対応OS': 'Mac、Windows、Linux、Web',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '文書チャット、エージェント、多数のプロバイダー',
          },
          {
            'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格 / ライセンス': 'フリーミアム / クローズドソース',
            '主な違い': 'ローカルとクラウドのモデル向けデスクトップチャット',
          },
          {
            'アプリ': '[5ire](/ja/power-local-llm/5ire-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格 / ライセンス': '無料 / Apache 2.0（改変）',
            '主な違い': 'MCPツールと自分のキーを使うデスクトップアシスタント',
          },
        ],
        note: '競合の情報は変わりやすいため、価格・ライセンス・対応OSは各アプリの公式ページで確認してください。いずれもVerzeta Studioとは比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Verzeta Studioは無料ですか？',
            a: 'ドキュメントとFAQは無料のオープンソースと説明しており、価格の記載はありません。クラウドプロバイダーは自分のアカウントでトークン課金され、GPLやLGPLを使えない組織向けに商用ライセンスが提供されています。',
          },
          {
            q: 'Verzeta Studioはオフラインで動きますか？',
            a: 'ドキュメントによると、接続が必要なのはクラウドプロバイダー、Web検索、モデルのダウンロード、リモートのペアリングのときだけで、モデルファイルがディスクにあればローカルモデルは動作します。PromptQuorumはネットワークなしでは試していません。',
          },
          {
            q: 'Macで動きますか？',
            a: 'ビルド済みのmacOS版はなく、ドキュメントによるとmacOSはソースからビルドします。AndroidとVS Codeのクライアントには、稼働中のVerzeta Studioのホストが必要です。',
          },
          {
            q: 'Verzeta Studioは誰が作っていますか？',
            a: 'FAQはAditya Mehra氏を開発者としています。会社の住所、特定商取引法等の表記、国は見つからなかったため、ディレクトリには国旗を表示していません。',
          },
          {
            q: 'Verzeta Studioの最新バージョンは？',
            a: 'GitHubの最新リリースは[v1.0.1](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1)で、2026年9月28日に公開されました。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Verzeta Studioは新しいオープンソースのデスクトップホストで、ドキュメントによると複数のエージェントをローカルまたはクラウドのモデルで動かし、データを自分のPCに置きます。一方で、内蔵ローカルエンジンはツール呼び出し非対応、ビルド済みのMac版はなく、必要なハードウェアも公開されておらず、リリースは2つだけで、プライバシーや速度の説明はここでは検証していません。まずOllamaまたはLocal AI版で、機密性の低いプロジェクトから試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Verzetaの公式サイト](https://verzeta.com) — 製品概要とFAQ。2026年12月26日に確認。',
          '[Verzetaのドキュメント](https://verzeta.com/docs/) — プロバイダー、ローカルエンジン、安全設定。',
          '[Verzetaのプライバシーポリシー](https://verzeta.com/privacy/) — データ保存とネットワーク通信。',
          '[GitHubのVerzeta Studio](https://github.com/Verzeta/Verzeta-Studio) — リリースv1.0.1とファイル一覧。',
          '[Verzetaのライセンス案内](https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md) — GPL、LGPL、商用条件。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Janレビュー](/ja/power-local-llm/jan-review) — ローカル重視のデスクトップチャットアプリ。',
          '[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review) — 文書チャット、エージェント、多数のプロバイダー。',
          '[Mstyレビュー](/ja/power-local-llm/msty-review) — ローカルとクラウドのモデル向けデスクトップチャット。',
          '[5ireレビュー](/ja/power-local-llm/5ire-review) — MCPツール対応のデスクトップアシスタント。',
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
    title: 'Verzeta Studio Review: edição de IA local sem chamadas de ferramentas',
    seoTitle: 'Verzeta Studio Review: motor local sem ferramentas',
    intro: 'O Verzeta Studio é um aplicativo de desktop para Linux e Windows em que, segundo o desenvolvedor, vários agentes de IA trabalham em equipe numa mesma conversa, com modelos locais ou na nuvem. Esta análise se baseia no site, na documentação, na política de privacidade e na versão do GitHub, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O Verzeta Studio roda modelos locais num chat multiagente para Linux e Windows, mas o motor integrado não chama ferramentas. Licença e privacidade.',
    twitterDescription: 'O Verzeta Studio roda modelos locais num chat multiagente para Linux e Windows, mas o motor integrado não chama ferramentas. Licença e privacidade.',
    audience: 'Leitores que querem saber se o Verzeta Studio roda modelos de IA local, o que o motor integrado não faz, quais plataformas suporta e o que sai do computador.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verzeta Studio review',
    targetKeywords: [
      'verzeta studio análise',
      'verzeta studio',
      'verzeta ia',
      'verzeta.com',
      'verzeta edição ia local',
      'verzeta chat multiagente',
      'verzeta llama.cpp',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**O Verzeta Studio (versão 1.0.1, lançada em 28 de setembro de 2026) é um aplicativo de desktop para Linux e Windows que o projeto descreve como gratuito e de código aberto; a edição separada Local AI roda modelos no seu próprio computador.** O motor integrado não oferece chamadas de ferramentas, então agentes que precisam delas devem usar o Ollama ou um provedor na nuvem.',
    quickAnswerTop: {
      pt: {
        question: 'O Verzeta Studio roda modelos de IA local?',
        answer: 'Sim, na edição Local AI. Ela inclui um motor llama.cpp que roda modelos GGUF que você escolhe ou baixa no aplicativo; a edição Standard se conecta, em vez disso, ao Ollama, a um servidor llama.cpp ou a provedores na nuvem. Segundo a documentação, o motor integrado não tem chamadas de ferramentas nem heartbeats.',
        bullets: [
          'Há downloads prontos para Linux (AppImage) e Windows (zip); o macOS é compilado a partir do código-fonte.',
          'Os modelos não vêm incluídos: o modelo de roteamento recomendado é um download de cerca de 2,3 GB.',
          'Provedores na nuvem como OpenAI, Anthropic e Gemini são opcionais e usam suas próprias chaves de API.',
          'Segundo o desenvolvedor, não há telemetria, conta nem servidor da Verzeta.',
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
        label: 'Antes de instalar o Verzeta Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Verzeta Studio?',
        anchor: 'what-is-verzeta-studio',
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
            text: 'O Verzeta Studio é um aplicativo de chat para desktop em que vários agentes nomeados, cada um com seu modelo e suas ferramentas, colaboram numa mesma conversa.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um aplicativo, escolhe um motor local ou uma chave de provedor e monta uma equipe de agentes que, segundo a documentação, podem gravar arquivos e executar comandos permitidos, com aprovações.',
          },
        ],
        items: [
          'Manutenção: a versão 1.0.1 foi lançada em 28 de setembro de 2026; em 26 de dezembro de 2026 não se encontrou versão nem commit posterior; o repositório é novo (criado em 25 de setembro de 2026).',
          'Edições: Standard (nuvem e servidores próprios) e Local AI (acrescenta o motor llama.cpp integrado), cada uma como AppImage para Linux e zip para Windows.',
          'Modelos: o motor integrado não tem chamadas de ferramentas; Ollama, servidores llama.cpp e servidores compatíveis com OpenAI são suportados.',
          'Desenvolvedor: o FAQ cita uma pessoa; não se encontrou endereço de empresa nem país, então o diretório não mostra bandeira.',
          'Base: site, documentação, política de privacidade e versão do GitHub, lidos em 26 de dezembro de 2026, sem testes práticos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Verzeta Studio. As afirmações de velocidade, qualidade e privacidade abaixo são do próprio projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Verzeta Studio',
        content: '**O motor local integrado do Verzeta Studio não consegue chamar ferramentas e o projeto é jovem; confira os dois pontos antes de montar um fluxo de trabalho nele.**',
        items: [
          'O que a página inicial não destaca: a [edição Local AI](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1) é um download à parte, e a documentação diz que seu motor não tem chamadas de ferramentas nem heartbeats e limita as respostas a 1.024 tokens no ajuste Auto.',
          'Limites conhecidos, segundo as páginas do projeto: os downloads prontos cobrem só Linux e Windows, o cliente Android ainda não está no Google Play e no Windows não há sandbox nativo para os scripts do canvas, apenas um verificador de padrões perigosos.',
          'Cuidado: segundo a [política de privacidade](https://verzeta.com/privacy/), as chaves de API são ofuscadas, não criptografadas, e o acesso remoto fica sem criptografia até você ativar o TLS.',
          'Licença: os arquivos trazem cabeçalhos GPL-3.0-or-later ou LGPL-3.0-or-later, e uma licença comercial é oferecida para uso proprietário.',
          'Alternativas: [Jan](/pt/power-local-llm/jan-review), [AnythingLLM](/pt/power-local-llm/anythingllm-review) ou [Msty](/pt/power-local-llm/msty-review).',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Verzeta Studio.',
      },
      overview: {
        id: 'what-is-verzeta-studio',
        title: 'O que é o Verzeta Studio?',
        content: [
          '**O Verzeta Studio é o host de uma pequena família de aplicativos: ele executa os agentes, os modelos e as ferramentas no seu computador, enquanto os clientes Android e VS Code apenas se conectam por WebSocket.** Segundo a documentação, cada agente de uma conversa tem seu próprio modelo, papel, prompt de sistema e lista de ferramentas; os agentes passam o trabalho uns aos outros com @menções.',
          'O projeto é publicado em [verzeta.com](https://verzeta.com) e no GitHub como [Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio). O FAQ cita Aditya Mehra como o desenvolvedor, que não opera nenhum serviço que receba dados de usuários; nenhuma empresa é citada. Outras partes opcionais são a busca na web (DuckDuckGo por padrão), a geração de imagens e as skills do catálogo ClawHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Verzeta Studio é baixado no GitHub Releases, como AppImage para Linux ou zip para Windows, numa edição Standard e numa Local AI.**',
        ],
        columns: [
          'Opção',
          'Onde obter',
        ],
        rows: [
          {
            'Opção': 'Linux, Standard',
            'Onde obter': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-x86_64.AppImage)',
          },
          {
            'Opção': 'Linux, Local AI',
            'Onde obter': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-localai-x86_64.AppImage)',
          },
          {
            'Opção': 'Windows, Standard',
            'Onde obter': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64.zip)',
          },
          {
            'Opção': 'Windows, Local AI',
            'Onde obter': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64-localai.zip)',
          },
          {
            'Opção': 'macOS',
            'Onde obter': 'Sem download pronto; compilação a partir do código-fonte',
          },
          {
            'Opção': 'Cliente Android',
            'Onde obter': '[Verzeta-Android no GitHub](https://github.com/Verzeta/Verzeta-Android)',
          },
          {
            'Opção': 'Cliente VS Code',
            'Onde obter': '[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=verzeta.verzeta)',
          },
          {
            'Opção': 'Site',
            'Onde obter': '[verzeta.com](https://verzeta.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Onde obter': '[verzeta.com/privacy](https://verzeta.com/privacy/)',
          },
          {
            'Opção': 'Código-fonte',
            'Onde obter': '[github.com/Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)',
          },
        ],
        note: 'Versão analisada: 1.0.1, lançada em 28 de setembro de 2026 segundo a página de releases do GitHub, a atualização mais recente do projeto encontrada em 26 de dezembro de 2026. Os downloads têm cerca de 217 a 292 MB segundo o tamanho dos arquivos da versão; os modelos são baixados à parte. Nenhum preço é informado e o projeto se declara gratuito e de código aberto; a PromptQuorum não baixou nem executou os arquivos.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A documentação informa a memória por modelo em vez de um computador mínimo; um modelo 7B em Q4_K_M usa cerca de 4 GiB, segundo ela.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'Linux (x86-64) e Windows (x64)',
          },
          {
            Item: 'Motor local',
            'O que dizem as fontes': 'Edição Local AI; GPU Vulkan, CPU como reserva',
          },
          {
            Item: 'Arquivos de modelo',
            'O que dizem as fontes': 'GGUF; nenhum incluído, escolha ou baixe no app',
          },
          {
            Item: 'Modelo recomendado',
            'O que dizem as fontes': 'Modelo de roteamento, download de cerca de 2,3 GB',
          },
          {
            Item: 'Servidores locais',
            'O que dizem as fontes': 'Ollama, servidor llama.cpp, compatível com OpenAI',
          },
          {
            Item: 'Provedores na nuvem',
            'O que dizem as fontes': 'Suas chaves: OpenAI, Anthropic, Gemini e outros',
          },
        ],
        note: 'Não há mínimo publicado de RAM, disco ou GPU, então a velocidade no seu computador é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou da documentação do projeto; nenhum foi testado.**',
        ],
        items: [
          '**Equipes de agentes.** Agentes nomeados com provedor, modelo, lista de ferramentas permitidas e alias @ próprios, além de salas de projeto com objetivos e documentos compartilhados.',
          '**Provedores.** OpenAI, Anthropic, Gemini, OpenRouter e DeepSeek na nuvem; Ollama e servidores llama.cpp; qualquer servidor compatível com OpenAI, como vLLM ou LM Studio.',
          '**Motor local integrado.** llama.cpp num processo auxiliar separado, de modo que uma falha do modelo não fecha o aplicativo.',
          '**Segurança dos agentes.** Comandos de shell só executam programas de uma lista permitida, um verificador recusa padrões destrutivos e as skills precisam da sua aprovação antes.',
          '**Memória e registro.** Conversas longas são resumidas automaticamente enquanto a transcrição completa continua visível, e uma linha do tempo de atividade registra as ações dos agentes.',
          '**Clientes.** Um aplicativo Android e uma extensão do VS Code se emparelham com o host de desktop por um código de seis dígitos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, conversas, anexos e skills ficam num banco SQLite local, e o aplicativo não tem telemetria, análise, sincronização na nuvem nem conta.** O tráfego de rede vai apenas para serviços que você configura: provedores de modelos, dispositivos emparelhados, busca na web, provedores de imagem ou embeddings, busca de skills no ClawHub e downloads de modelos do Hugging Face.',
          'Com um provedor na nuvem, a mensagem e o histórico relevante são enviados a esse provedor. A política acrescenta que as chaves de API são ofuscadas, mas não criptografadas, e por isso qualquer pessoa que leia os arquivos da sua conta de usuário pode recuperá-las, e que o acesso remoto fica sem criptografia até o TLS ser ativado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do mantenedor, não resultados de auditoria. A PromptQuorum não leu o código-fonte em detalhe nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Linux e Windows com Ollama ou llama.cpp** que querem vários agentes configurados de modos diferentes num só chat.',
          '**Desenvolvedores** que querem acessar equipes de agentes pelo VS Code ou por um celular Android, via o próprio computador.',
          '**Entusiastas de código aberto** que preferem licenças GPL e LGPL e nenhuma conta.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** O projeto não publica benchmark e a PromptQuorum não executou tarefas.',
          '**Declarações de privacidade.** As afirmações de ausência de telemetria e de armazenamento local não foram conferidas com o código nem com o tráfego de rede.',
          '**Necessidades de hardware.** Não há mínimo publicado de RAM, disco ou GPU.',
          '**Manutenção.** Existem só duas versões, de 25 e 28 de setembro de 2026, e nenhuma atualização posterior foi encontrada; o diretório avisa quando a última atualização passa de 90 dias.',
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
            App: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0 (variante)',
            'Diferença principal': 'Chat de desktop local com modelos locais',
          },
          {
            App: '[AnythingLLM](/pt/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Chat com documentos, agentes e muitos provedores',
          },
          {
            App: '[Msty](/pt/power-local-llm/msty-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Cliente de chat de desktop para modelos locais e na nuvem',
          },
          {
            App: '[5ire](/pt/power-local-llm/5ire-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0 (modificada)',
            'Diferença principal': 'Assistente de desktop com ferramentas MCP e suas chaves',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o Verzeta Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Verzeta Studio é gratuito?',
            a: 'A documentação e o FAQ o descrevem como gratuito e de código aberto e não informam preço. Os provedores na nuvem cobram por token na sua própria conta, e uma licença comercial é oferecida a organizações que não possam usar GPL ou LGPL.',
          },
          {
            q: 'O Verzeta Studio funciona sem internet?',
            a: 'Segundo a documentação, só é preciso conexão para provedores na nuvem, busca na web, downloads de modelos e emparelhamento remoto; os modelos locais podem rodar depois que o arquivo estiver no disco. A PromptQuorum não o testou sem rede.',
          },
          {
            q: 'Ele roda no Mac?',
            a: 'Não há download pronto para macOS; segundo a documentação, o macOS é compilado a partir do código-fonte. Os clientes Android e VS Code precisam de um host Verzeta Studio em execução.',
          },
          {
            q: 'Quem faz o Verzeta Studio?',
            a: 'O FAQ cita Aditya Mehra como desenvolvedor; não se encontrou endereço de empresa, aviso legal nem país, então o diretório não mostra bandeira.',
          },
          {
            q: 'Qual é a versão mais recente do Verzeta Studio?',
            a: 'A versão mais recente no GitHub é a [v1.0.1](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1), lançada em 28 de setembro de 2026. Conferido em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Verzeta Studio é um host de desktop jovem e de código aberto que, segundo a documentação, executa vários agentes com modelos locais ou na nuvem e mantém os dados no seu computador. Em contrapartida, o motor local integrado não tem chamadas de ferramentas, não há download pronto para Mac, não se publicam requisitos de hardware, existem só duas versões e nenhuma afirmação de privacidade ou velocidade foi testada aqui. Experimente primeiro com o Ollama ou a edição Local AI num projeto sem dados sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Verzeta](https://verzeta.com) — resumo do produto e FAQ, lidos em 26 de dezembro de 2026.',
          '[Documentação do Verzeta](https://verzeta.com/docs/) — provedores, motor local e ajustes de segurança.',
          '[Política de privacidade do Verzeta](https://verzeta.com/privacy/) — armazenamento de dados e tráfego de rede.',
          '[Verzeta Studio no GitHub](https://github.com/Verzeta/Verzeta-Studio) — versão v1.0.1 e lista de arquivos.',
          '[Notas de licenciamento do Verzeta](https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md) — GPL, LGPL e termos comerciais.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Jan Review](/pt/power-local-llm/jan-review) — um aplicativo de chat de desktop local.',
          '[AnythingLLM Review](/pt/power-local-llm/anythingllm-review) — chat com documentos, agentes e muitos provedores.',
          '[Msty Review](/pt/power-local-llm/msty-review) — um cliente de chat de desktop para modelos locais e na nuvem.',
          '[5ire Review](/pt/power-local-llm/5ire-review) — um assistente de desktop com ferramentas MCP.',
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
    title: 'مراجعة Verzeta Studio: إصدار الذكاء الاصطناعي المحلي بلا استدعاء للأدوات',
    seoTitle: 'مراجعة Verzeta Studio: المحرك المحلي بلا استدعاء أدوات',
    intro: 'Verzeta Studio تطبيق سطح مكتب لنظامي Linux وWindows يعمل فيه، بحسب مطوّره، عدة وكلاء ذكاء اصطناعي كفريق واحد في محادثة واحدة، بنماذج محلية أو سحابية. تعتمد هذه المراجعة على موقعه ووثائقه وسياسة الخصوصية وإصدار GitHub التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّته PromptQuorum ولم تشغّله.',
    metaDescription: 'يشغّل Verzeta Studio نماذج محلية في دردشة متعددة الوكلاء على Linux وWindows، لكن محركه المدمج لا يدعم استدعاء الأدوات. التنزيل والترخيص والخصوصية.',
    twitterDescription: 'يشغّل Verzeta Studio نماذج محلية في دردشة متعددة الوكلاء على Linux وWindows، لكن محركه المدمج لا يدعم استدعاء الأدوات. التنزيل والترخيص والخصوصية.',
    audience: 'قراء يريدون معرفة هل يشغّل Verzeta Studio نماذج ذكاء اصطناعي محلية، وما الذي لا يستطيعه محركه المدمج، وما المنصات المدعومة، وما الذي يغادر الجهاز.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Verzeta Studio',
    targetKeywords: [
      'مراجعة verzeta studio',
      'verzeta studio',
      'verzeta ai',
      'verzeta.com',
      'verzeta إصدار الذكاء الاصطناعي المحلي',
      'verzeta دردشة متعددة الوكلاء',
      'verzeta llama.cpp',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Verzeta Studio (الإصدار 1.0.1، نُشر في 28 سبتمبر 2026) تطبيق سطح مكتب لنظامي Linux وWindows يصفه المشروع بأنه مجاني ومفتوح المصدر، ويشغّل إصداره المنفصل Local AI النماذج على جهازك.** المحرك المدمج لا يدعم استدعاء الأدوات، لذا يحتاج الوكلاء الذين يستعملون أدوات إلى Ollama أو مزوّد سحابي.',
    quickAnswerTop: {
      ar: {
        question: 'هل يشغّل Verzeta Studio نماذج ذكاء اصطناعي محلية؟',
        answer: 'نعم، في إصدار Local AI. يتضمن محرك llama.cpp يشغّل نماذج GGUF التي تختارها أو تنزّلها داخل التطبيق؛ أما إصدار Standard فيتصل بدلًا من ذلك بـ Ollama أو خادم llama.cpp أو مزوّدين سحابيين. بحسب الوثائق، لا يدعم المحرك المدمج استدعاء الأدوات ولا نبضات heartbeat.',
        bullets: [
          'تتوفر تنزيلات جاهزة لنظام Linux (AppImage) وWindows (zip)، أما macOS فيُبنى من الشيفرة المصدرية.',
          'النماذج غير مضمّنة: نموذج التوجيه الموصى به تنزيل بحجم نحو 2.3 GB.',
          'المزوّدون السحابيون مثل OpenAI وAnthropic وGemini اختياريون ويستخدمون مفاتيح API الخاصة بك.',
          'بحسب المطوّر لا توجد بيانات قياس ولا حساب ولا خادم تابع لـ Verzeta.',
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
        label: 'قبل تثبيت Verzeta Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Verzeta Studio؟',
        anchor: 'what-is-verzeta-studio',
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
            text: 'Verzeta Studio تطبيق دردشة لسطح المكتب يتعاون فيه عدة وكلاء مسمّون، لكل منهم نموذجه وأدواته، في محادثة واحدة.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت تطبيقًا واحدًا، وتختار محركًا محليًا أو مفتاح مزوّد، ثم تكوّن فريق وكلاء يستطيعون بحسب الوثائق كتابة الملفات وتشغيل أوامر مسموح بها بعد موافقتك.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.0.1 في 28 سبتمبر 2026، ولم يُعثر في 26 ديسمبر 2026 على إصدار أو commit أحدث؛ والمستودع جديد (أُنشئ في 25 سبتمبر 2026).',
          'الإصداران: Standard (السحابة والخوادم الذاتية) وLocal AI (يضيف محرك llama.cpp المدمج)، وكلاهما متاح كـ AppImage لـ Linux وzip لـ Windows.',
          'النماذج: المحرك المدمج لا يدعم استدعاء الأدوات؛ ويُدعم Ollama وخوادم llama.cpp والخوادم المتوافقة مع OpenAI.',
          'المطوّر: تذكر الأسئلة الشائعة مطوّرًا فردًا؛ ولم يُعثر على عنوان شركة أو دولة، لذا لا يعرض الدليل علمًا.',
          'الأساس: الموقع والوثائق وسياسة الخصوصية وإصدار GitHub التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Verzeta Studio ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والجودة والخصوصية هو كلام المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Verzeta Studio',
        content: '**المحرك المحلي المدمج في Verzeta Studio لا يستطيع استدعاء الأدوات والمشروع حديث، فتحقق من الأمرين قبل بناء سير عمل عليه.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: [إصدار Local AI](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1) تنزيل منفصل، وتقول الوثائق إن محركه بلا استدعاء أدوات ولا heartbeat ويحدّ الردود بـ 1,024 رمزًا في إعداد Auto.',
          'حدود معروفة بحسب صفحات المشروع نفسه: التنزيلات الجاهزة لـ Linux وWindows فقط، وعميل Android ليس على Google Play بعد، وفي Windows لا توجد بيئة معزولة أصلية لنصوص اللوحة، بل ماسح للأنماط الخطرة فقط.',
          'احذر: بحسب [سياسة الخصوصية](https://verzeta.com/privacy/) مفاتيح API مموَّهة وليست مشفّرة، والوصول عن بُعد غير مشفّر حتى تفعّل TLS.',
          'الترخيص: تحمل الملفات وسوم GPL-3.0-or-later أو LGPL-3.0-or-later، وتُعرض رخصة تجارية للاستخدام المغلق المصدر.',
          'بدائل: [Jan](/ar/power-local-llm/jan-review) أو [AnythingLLM](/ar/power-local-llm/anythingllm-review) أو [Msty](/ar/power-local-llm/msty-review).',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Verzeta Studio ولم تختبره.',
      },
      overview: {
        id: 'what-is-verzeta-studio',
        title: 'ما هو Verzeta Studio؟',
        content: [
          '**Verzeta Studio هو المضيف في عائلة تطبيقات صغيرة: يشغّل الوكلاء والنماذج والأدوات على جهازك، بينما يتصل عميلا Android وVS Code عبر WebSocket فقط.** بحسب الوثائق، لكل وكيل في المحادثة نموذجه ودوره وموجّه النظام وقائمة أدواته، ويسلّم الوكلاء العمل بعضهم لبعض عبر الإشارات @.',
          'يُنشر المشروع على [verzeta.com](https://verzeta.com) وعلى GitHub باسم [Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio). تذكر الأسئلة الشائعة Aditya Mehra مطوّرًا لا يشغّل أي خدمة تستقبل بيانات المستخدمين، ولا تذكر شركة. من الأجزاء الاختيارية الأخرى البحث على الويب (DuckDuckGo افتراضيًا) وتوليد الصور ومهارات من فهرس ClawHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Verzeta Studio من GitHub Releases بصيغة AppImage لنظام Linux أو zip لنظام Windows، في إصدارين: Standard وLocal AI.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Linux، Standard',
            'كيف تحصل عليه': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-x86_64.AppImage)',
          },
          {
            'الخيار': 'Linux، Local AI',
            'كيف تحصل عليه': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-localai-x86_64.AppImage)',
          },
          {
            'الخيار': 'Windows، Standard',
            'كيف تحصل عليه': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64.zip)',
          },
          {
            'الخيار': 'Windows، Local AI',
            'كيف تحصل عليه': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64-localai.zip)',
          },
          {
            'الخيار': 'macOS',
            'كيف تحصل عليه': 'لا تنزيل جاهز؛ يُبنى من المصدر',
          },
          {
            'الخيار': 'عميل Android',
            'كيف تحصل عليه': '[Verzeta-Android على GitHub](https://github.com/Verzeta/Verzeta-Android)',
          },
          {
            'الخيار': 'عميل VS Code',
            'كيف تحصل عليه': '[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=verzeta.verzeta)',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيف تحصل عليه': '[verzeta.com](https://verzeta.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[verzeta.com/privacy](https://verzeta.com/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)',
          },
        ],
        note: 'الإصدار المراجَع: 1.0.1، نُشر في 28 سبتمبر 2026 بحسب صفحة إصدارات GitHub، وهو أحدث تحديث من المشروع وُجد في 26 ديسمبر 2026. تبلغ أحجام التنزيلات نحو 217 إلى 292 MB بحسب ملفات الإصدار؛ وتُنزَّل النماذج منفصلة. لا يُذكر سعر ويصف المشروع نفسه بأنه مجاني ومفتوح المصدر؛ ولم تنزّل PromptQuorum الملفات ولم تشغّلها.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تذكر الوثائق الذاكرة اللازمة لكل نموذج بدل حد أدنى للجهاز؛ فنموذج 7B بصيغة Q4_K_M يستهلك نحو 4 GiB بحسبها.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Linux (x86-64) وWindows (x64)',
          },
          {
            'البند': 'المحرك المحلي',
            'ما تقوله المصادر': 'إصدار Local AI؛ GPU عبر Vulkan أو CPU',
          },
          {
            'البند': 'ملفات النماذج',
            'ما تقوله المصادر': 'GGUF؛ غير مضمّنة، تُختار أو تُنزَّل في التطبيق',
          },
          {
            'البند': 'النموذج الموصى به',
            'ما تقوله المصادر': 'نموذج توجيه، تنزيل بحجم نحو 2.3 GB',
          },
          {
            'البند': 'الخوادم المحلية',
            'ما تقوله المصادر': 'Ollama وخادم llama.cpp ومتوافق مع OpenAI',
          },
          {
            'البند': 'المزوّدون السحابيون',
            'ما تقوله المصادر': 'مفاتيحك: OpenAI وAnthropic وGemini وغيرها',
          },
        ],
        note: 'لا يُنشر حد أدنى لـ RAM أو القرص أو GPU، لذا فالسرعة على جهازك مجهولة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من موقع المشروع أو وثائقه؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**فرق الوكلاء.** وكلاء مسمّون لكل منهم مزوّده ونموذجه وقائمة أدواته المسموحة واسمه المستعار @، مع غرف مشاريع بأهداف ومستندات مشتركة.',
          '**المزوّدون.** OpenAI وAnthropic وGemini وOpenRouter وDeepSeek سحابيًا؛ وOllama وخوادم llama.cpp؛ وأي خادم متوافق مع OpenAI مثل vLLM أو LM Studio.',
          '**محرك محلي مدمج.** يعمل llama.cpp في عملية مساعدة منفصلة، فلا يُغلق التطبيق إذا تعطّل النموذج.',
          '**أمان الوكلاء.** أوامر الصدفة تشغّل برامج قائمة مسموحة فقط، وماسح يرفض الأنماط المدمّرة، والمهارات تحتاج موافقتك أولًا.',
          '**الذاكرة والسجل.** تُلخَّص المحادثات الطويلة تلقائيًا مع بقاء النص الكامل ظاهرًا، ويسجّل خط زمني للنشاط إجراءات الوكلاء.',
          '**العملاء.** يقترن تطبيق Android وامتداد VS Code بمضيف سطح المكتب برمز من ستة أرقام.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، تُخزَّن المحادثات والمرفقات والمهارات في قاعدة بيانات SQLite محلية، ولا يملك التطبيق قياسًا عن بُعد ولا تحليلات ولا مزامنة سحابية ولا حسابًا.** تذهب حركة الشبكة فقط إلى خدمات تضبطها بنفسك: مزوّدو النماذج، والأجهزة المقترنة، والبحث على الويب، ومزوّدو الصور أو التضمينات، وبحث مهارات ClawHub، وتنزيلات نماذج Hugging Face.',
          'عند اختيار مزوّد سحابي تُرسل الرسالة والسجل ذو الصلة إلى ذلك المزوّد. وتضيف السياسة أن مفاتيح API مموَّهة وليست مشفّرة، فيمكن لمن يقرأ ملفات حسابك استعادتها، وأن الوصول عن بُعد غير مشفّر حتى يُفعَّل TLS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال القائم على الصيانة وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بتعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Linux وWindows مع Ollama أو llama.cpp** الذين يريدون عدة وكلاء بإعدادات مختلفة في دردشة واحدة.',
          '**المطوّرون** الذين يريدون الوصول إلى فرق الوكلاء من VS Code أو هاتف Android عبر جهازهم.',
          '**المهتمون بالمصدر المفتوح** الذين يفضّلون تراخيص GPL وLGPL وعدم وجود حساب.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا ينشر المشروع أي قياس أداء ولم تنفّذ PromptQuorum أي مهام.',
          '**ادعاءات الخصوصية.** لم يُتحقق من غياب القياس عن بُعد والتخزين المحلي مقابل الشيفرة أو حركة الشبكة.',
          '**متطلبات العتاد.** لا يُنشر حد أدنى لـ RAM أو القرص أو GPU.',
          '**الصيانة.** لا يوجد سوى إصدارين من 25 و28 سبتمبر 2026 ولم يُعثر على تحديث أحدث؛ ويحذّر الدليل حين يتجاوز آخر تحديث 90 يومًا.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache 2.0 (نسخة معدّلة)',
            'الفرق الرئيسي': 'دردشة سطح مكتب محلية بنماذج محلية',
          },
          {
            'التطبيق': '[AnythingLLM](/ar/power-local-llm/anythingllm-review)',
            'المنصات': 'Mac وWindows وLinux وويب',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'دردشة مع المستندات ووكلاء ومزوّدين كثر',
          },
          {
            'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني جزئيًا / مغلق المصدر',
            'الفرق الرئيسي': 'عميل دردشة لسطح المكتب للنماذج المحلية والسحابية',
          },
          {
            'التطبيق': '[5ire](/ar/power-local-llm/5ire-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache 2.0 (معدّل)',
            'الفرق الرئيسي': 'مساعد سطح مكتب بأدوات MCP ومفاتيحك',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Verzeta Studio.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Verzeta Studio مجاني؟',
            a: 'تصفه الوثائق والأسئلة الشائعة بأنه مجاني ومفتوح المصدر ولا تذكر سعرًا. يحاسبك المزوّدون السحابيون لكل رمز على حسابك الخاص، وتُعرض رخصة تجارية للمؤسسات التي لا تستطيع استخدام GPL أو LGPL.',
          },
          {
            q: 'هل يعمل Verzeta Studio دون إنترنت؟',
            a: 'بحسب الوثائق لا يلزم الاتصال إلا للمزوّدين السحابيين والبحث على الويب وتنزيل النماذج والاقتران عن بُعد، فيمكن تشغيل النماذج المحلية بعد وجود ملف النموذج على القرص. لم تختبره PromptQuorum دون شبكة.',
          },
          {
            q: 'هل يعمل على Mac؟',
            a: 'لا يوجد تنزيل جاهز لـ macOS؛ وبحسب الوثائق يُبنى macOS من الشيفرة المصدرية. يحتاج عميلا Android وVS Code إلى مضيف Verzeta Studio يعمل.',
          },
          {
            q: 'من يطوّر Verzeta Studio؟',
            a: 'تذكر الأسئلة الشائعة Aditya Mehra مطوّرًا؛ ولم يُعثر على عنوان شركة أو إشعار قانوني أو دولة، لذا لا يعرض الدليل علمًا.',
          },
          {
            q: 'ما أحدث إصدار من Verzeta Studio؟',
            a: 'أحدث إصدار على GitHub هو [v1.0.1](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1)، نُشر في 28 سبتمبر 2026. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Verzeta Studio مضيف سطح مكتب مفتوح المصدر وحديث يشغّل، بحسب وثائقه، عدة وكلاء بنماذج محلية أو سحابية ويُبقي البيانات على جهازك. في المقابل لا يدعم محركه المحلي المدمج استدعاء الأدوات، ولا يوجد تنزيل جاهز لـ Mac، ولا تُنشر متطلبات العتاد، ولا يوجد سوى إصدارين، ولم يُختبر هنا أي ادعاء عن الخصوصية أو السرعة. جرّبه أولًا مع Ollama أو إصدار Local AI على مشروع غير حساس.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Verzeta](https://verzeta.com) — ملخص المنتج والأسئلة الشائعة، قُرئا في 26 ديسمبر 2026.',
          '[وثائق Verzeta](https://verzeta.com/docs/) — المزوّدون والمحرك المحلي وإعدادات الأمان.',
          '[سياسة خصوصية Verzeta](https://verzeta.com/privacy/) — تخزين البيانات وحركة الشبكة.',
          '[Verzeta Studio على GitHub](https://github.com/Verzeta/Verzeta-Studio) — الإصدار v1.0.1 وقائمة الملفات.',
          '[ملاحظات ترخيص Verzeta](https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md) — GPL وLGPL والشروط التجارية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق دردشة محلي لسطح المكتب.',
          '[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — دردشة مع المستندات ووكلاء ومزوّدين كثر.',
          '[مراجعة Msty](/ar/power-local-llm/msty-review) — عميل دردشة لسطح المكتب للنماذج المحلية والسحابية.',
          '[مراجعة 5ire](/ar/power-local-llm/5ire-review) — مساعد سطح مكتب بأدوات MCP.',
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
    title: 'Verzeta Studio 评测：本地 AI 版不支持工具调用',
    seoTitle: 'Verzeta Studio 评测：内置本地引擎不支持工具调用',
    intro: 'Verzeta Studio 是面向 Linux 和 Windows 的桌面应用，据开发者介绍，多个 AI 智能体可在同一对话中组队协作，既能用本地模型也能用云端模型。本评测基于 2026 年 12 月 26 日读取的官网、文档、隐私政策和 GitHub 发布页；PromptQuorum 未安装也未运行该应用。',
    metaDescription: 'Verzeta Studio 可在 Linux 和 Windows 的多智能体聊天中运行本地模型，但内置引擎不支持工具调用。下载方式、许可证与隐私一次看清。',
    twitterDescription: 'Verzeta Studio 可在 Linux 和 Windows 的多智能体聊天中运行本地模型，但内置引擎不支持工具调用。下载方式、许可证与隐私一次看清。',
    audience: '想了解 Verzeta Studio 能否运行本地 AI 模型、内置引擎有哪些限制、支持哪些平台以及哪些数据会离开本机的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verzeta Studio 评测',
    targetKeywords: [
      'verzeta studio 评测',
      'verzeta studio',
      'verzeta ai',
      'verzeta.com',
      'verzeta 本地 AI 版',
      'verzeta 多智能体聊天',
      'verzeta llama.cpp',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Verzeta Studio（版本 1.0.1，2026 年 9 月 28 日发布）是面向 Linux 和 Windows 的桌面应用，项目方称其免费且开源，单独提供的 Local AI 版可在你自己的电脑上运行模型。** 内置引擎不支持工具调用，需要工具的智能体必须改用 Ollama 或云端服务商。',
    quickAnswerTop: {
      zh: {
        question: 'Verzeta Studio 能运行本地 AI 模型吗？',
        answer: '能，需使用 Local AI 版。它内置 llama.cpp 引擎，可运行你在应用内选择或下载的 GGUF 模型；Standard 版则改为连接 Ollama、llama.cpp 服务器或云端服务商。据文档说明，内置引擎没有工具调用和心跳功能。',
        bullets: [
          '提供 Linux（AppImage）和 Windows（zip）的现成下载，macOS 需从源码构建。',
          '模型不随附：推荐的路由模型需另行下载，约 2.3 GB。',
          'OpenAI、Anthropic、Gemini 等云端服务商为可选项，使用你自己的 API 密钥。',
          '据开发者称，没有遥测、没有账号、也没有 Verzeta 服务器。',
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
        label: '安装 Verzeta Studio 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Verzeta Studio 是什么？',
        anchor: 'what-is-verzeta-studio',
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
        label: '数据流向与隐私',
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
            text: 'Verzeta Studio 是一款桌面聊天应用，多个命名智能体各自使用独立的模型和工具，在同一对话中协作。',
          },
          {
            type: 'plain-terms',
            text: '你安装一个应用，选择本地引擎或服务商密钥，再组建智能体团队；据文档说明，智能体可以写入文件并在经批准后运行允许的命令。',
          },
        ],
        items: [
          '维护情况：1.0.1 版发布于 2026 年 9 月 28 日，截至 2026 年 12 月 26 日未发现更新的版本或提交；仓库创建于 2026 年 9 月 25 日，较新。',
          '版本：Standard（云端与自建服务器）和 Local AI（另含内置 llama.cpp 引擎），均提供 Linux AppImage 和 Windows zip。',
          '模型：内置引擎不支持工具调用；支持 Ollama、llama.cpp 服务器和兼容 OpenAI 的服务器。',
          '开发者：FAQ 提到一位个人开发者；未找到公司地址或所在国家，因此目录不显示国旗。',
          '依据：2026 年 12 月 26 日读取的官网、文档、隐私政策和 GitHub 发布页，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测评 Verzeta Studio。以下关于速度、质量和隐私的说法均来自项目方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Verzeta Studio 之前',
        content: '**Verzeta Studio 的内置本地引擎无法调用工具，且项目较新；在基于它搭建工作流之前，请先确认这两点。**',
        items: [
          '首页没有突出的一点：[Local AI 版](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1)是单独的下载，文档说明其引擎没有工具调用和心跳，且在 Auto 设置下回复上限为 1,024 个 token。',
          '已知限制（据项目自己的页面）：现成下载仅覆盖 Linux 和 Windows，Android 客户端尚未上架 Google Play；在 Windows 上，画布脚本没有原生沙箱，只有危险模式扫描器。',
          '需要留意：据[隐私政策](https://verzeta.com/privacy/)，API 密钥只是被混淆而非加密，远程访问在开启 TLS 之前不加密。',
          '许可证：文件带有 GPL-3.0-or-later 或 LGPL-3.0-or-later 标识，闭源使用可购买商业许可证。',
          '替代方案：[Jan](/zh/power-local-llm/jan-review)、[AnythingLLM](/zh/power-local-llm/anythingllm-review) 或 [Msty](/zh/power-local-llm/msty-review)。',
        ],
        note: '读取于 2026 年 12 月 26 日；PromptQuorum 未安装或测试 Verzeta Studio。',
      },
      overview: {
        id: 'what-is-verzeta-studio',
        title: 'Verzeta Studio 是什么？',
        content: [
          '**Verzeta Studio 是一个小型应用家族的主机：它在你的电脑上运行智能体、模型和工具，Android 与 VS Code 客户端只通过 WebSocket 连入。** 据文档说明，对话中的每个智能体都有自己的模型、角色、系统提示词和工具列表，并通过 @提及 互相交接工作。',
          '项目发布于 [verzeta.com](https://verzeta.com)，GitHub 仓库为 [Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)。FAQ 将 Aditya Mehra 列为开发者，称其不运营任何接收用户数据的服务；未提到任何公司。其他可选部分包括网页搜索（默认 DuckDuckGo）、图像生成和 ClawHub 目录中的技能。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Verzeta Studio 从 GitHub Releases 下载，Linux 为 AppImage，Windows 为 zip，分 Standard 和 Local AI 两个版本。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Linux，Standard',
            '获取方式': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-x86_64.AppImage)',
          },
          {
            '选项': 'Linux，Local AI',
            '获取方式': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-localai-x86_64.AppImage)',
          },
          {
            '选项': 'Windows，Standard',
            '获取方式': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64.zip)',
          },
          {
            '选项': 'Windows，Local AI',
            '获取方式': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64-localai.zip)',
          },
          {
            '选项': 'macOS',
            '获取方式': '无现成下载；需从源码构建',
          },
          {
            '选项': 'Android 客户端',
            '获取方式': '[GitHub 上的 Verzeta-Android](https://github.com/Verzeta/Verzeta-Android)',
          },
          {
            '选项': 'VS Code 客户端',
            '获取方式': '[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=verzeta.verzeta)',
          },
          {
            '选项': '官网',
            '获取方式': '[verzeta.com](https://verzeta.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[verzeta.com/privacy](https://verzeta.com/privacy/)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)',
          },
        ],
        note: '评测版本：1.0.1，据 GitHub 发布页发布于 2026 年 9 月 28 日，是 2026 年 12 月 26 日查到的最新上游更新。据发布文件大小，下载包约 217 至 292 MB；模型需另行下载。文档未标注价格，项目自称免费开源；PromptQuorum 未下载或运行这些文件。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**文档按模型给出内存占用，而非最低配置；据文档，7B 的 Q4_K_M 模型约占 4 GiB。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源说明': 'Linux（x86-64）和 Windows（x64）',
          },
          {
            '项目': '本地引擎',
            '来源说明': 'Local AI 版；Vulkan GPU，可回退 CPU',
          },
          {
            '项目': '模型文件',
            '来源说明': 'GGUF；不随附，在应用内选择或下载',
          },
          {
            '项目': '推荐模型',
            '来源说明': '路由模型，需下载约 2.3 GB',
          },
          {
            '项目': '本地服务器',
            '来源说明': 'Ollama、llama.cpp 服务器、兼容 OpenAI',
          },
          {
            '项目': '云端服务商',
            '来源说明': '自备密钥：OpenAI、Anthropic、Gemini 等',
          },
        ],
        note: '未公布 RAM、磁盘或 GPU 的最低要求，因此在你的电脑上速度如何尚不清楚。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自项目官网或文档，均未经测试。**',
        ],
        items: [
          '**智能体团队。** 命名智能体各有独立的服务商、模型、工具白名单和 @别名，另有带共享目标与文档的项目房间。',
          '**服务商。** 云端有 OpenAI、Anthropic、Gemini、OpenRouter、DeepSeek；本地有 Ollama 和 llama.cpp 服务器；任何兼容 OpenAI 的服务器（如 vLLM、LM Studio）均可接入。',
          '**内置本地引擎。** llama.cpp 运行在独立的辅助进程中，模型崩溃不会关闭应用。',
          '**智能体安全。** Shell 命令只运行白名单中的程序，扫描器会拒绝破坏性模式，技能须先经你批准。',
          '**记忆与日志。** 长对话自动摘要，完整记录仍可见，活动时间线会记录智能体的操作。',
          '**客户端。** Android 应用和 VS Code 扩展通过六位配对码与桌面主机配对。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，对话、附件和技能保存在本地 SQLite 数据库中，应用没有遥测、分析、云同步或账号。** 网络流量只发往你自己设置的服务：模型服务商、已配对设备、网页搜索、图像或嵌入服务商、ClawHub 技能搜索，以及 Hugging Face 的模型下载。',
          '使用云端服务商时，消息及相关历史会发送给该服务商。政策还指出，API 密钥只是被混淆而非加密，能读取你用户账户文件的人可以还原它们，且远程访问在开启 TLS 之前不加密。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是维护者的说法，并非审计结果。PromptQuorum 未深入阅读源代码，也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用 Ollama 或 llama.cpp 的 Linux 和 Windows 用户**，想在一个聊天里使用多个配置各异的智能体。',
          '**开发者**，想通过自己的电脑在 VS Code 或 Android 手机上使用智能体团队。',
          '**偏好开源的用户**，更看重 GPL 与 LGPL 许可证且不想注册账号。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 项目未公布基准测试，PromptQuorum 也未运行任何任务。',
          '**隐私说法。** 无遥测、本地存储等说法未与代码或网络流量核对。',
          '**硬件需求。** 未公布 RAM、磁盘或 GPU 的最低要求。',
          '**维护情况。** 目前只有 2026 年 9 月 25 日和 28 日两个版本，未发现更新；最后更新超过 90 天后，目录会显示警告。',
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
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache 2.0（变体）',
            '主要区别': '使用本地模型的本地优先桌面聊天应用',
          },
          {
            '应用': '[AnythingLLM](/zh/power-local-llm/anythingllm-review)',
            '平台': 'Mac、Windows、Linux、网页',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '文档聊天，含智能体和多家服务商',
          },
          {
            '应用': '[Msty](/zh/power-local-llm/msty-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费增值 / 闭源',
            '主要区别': '面向本地与云端模型的桌面聊天客户端',
          },
          {
            '应用': '[5ire](/zh/power-local-llm/5ire-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache 2.0（修改版）',
            '主要区别': '支持 MCP 工具与自备密钥的桌面助手',
          },
        ],
        note: '竞品信息变化较快，请在各应用官方页面确认当前价格、许可证和平台。均未与 Verzeta Studio 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Verzeta Studio 免费吗？',
            a: '文档和 FAQ 称其免费且开源，未标注价格。云端服务商按 token 向你自己的账户计费；无法使用 GPL 或 LGPL 的组织可购买商业许可证。',
          },
          {
            q: 'Verzeta Studio 能离线使用吗？',
            a: '据文档，只有云端服务商、网页搜索、模型下载和远程配对才需要联网，因此模型文件在磁盘上之后，本地模型可以运行。PromptQuorum 未在断网状态下测试。',
          },
          {
            q: '能在 Mac 上运行吗？',
            a: '没有现成的 macOS 下载；据文档，macOS 需从源码构建。Android 和 VS Code 客户端需要一台正在运行的 Verzeta Studio 主机。',
          },
          {
            q: 'Verzeta Studio 由谁开发？',
            a: 'FAQ 将 Aditya Mehra 列为开发者；未找到公司地址、法律声明或所在国家，因此目录不显示国旗。',
          },
          {
            q: 'Verzeta Studio 的最新版本是什么？',
            a: 'GitHub 上的最新发布是 [v1.0.1](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1)，发布于 2026 年 9 月 28 日。核对于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Verzeta Studio 是一个较新的开源桌面主机，据其文档可用本地或云端模型运行多个智能体，并把数据留在你的电脑上。但内置本地引擎不支持工具调用，没有现成的 Mac 下载，未公布硬件要求，仅有两个版本，其隐私和速度说法也未在此测试。建议先用 Ollama 或 Local AI 版，在不涉及敏感信息的项目上试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Verzeta 官网](https://verzeta.com) — 产品概述和 FAQ，读取于 2026 年 12 月 26 日。',
          '[Verzeta 文档](https://verzeta.com/docs/) — 服务商、本地引擎和安全设置。',
          '[Verzeta 隐私政策](https://verzeta.com/privacy/) — 数据存储和网络流量。',
          '[GitHub 上的 Verzeta Studio](https://github.com/Verzeta/Verzeta-Studio) — v1.0.1 发布页和文件列表。',
          '[Verzeta 许可说明](https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md) — GPL、LGPL 和商业条款。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Jan 评测](/zh/power-local-llm/jan-review) — 本地优先的桌面聊天应用。',
          '[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review) — 文档聊天，含智能体和多家服务商。',
          '[Msty 评测](/zh/power-local-llm/msty-review) — 面向本地与云端模型的桌面聊天客户端。',
          '[5ire 评测](/zh/power-local-llm/5ire-review) — 支持 MCP 工具的桌面助手。',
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
    title: 'Verzeta Studio 리뷰: 로컬 AI 에디션은 도구 호출 불가',
    seoTitle: 'Verzeta Studio 리뷰: 내장 로컬 엔진의 한계',
    intro: 'Verzeta Studio는 Linux와 Windows용 데스크톱 앱으로, 개발자에 따르면 여러 AI 에이전트가 한 대화에서 팀으로 일하며 로컬 모델과 클라우드 모델을 모두 쓸 수 있습니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 문서, 개인정보 처리방침, GitHub 릴리스를 바탕으로 하며 PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Verzeta Studio는 Linux와 Windows에서 로컬 모델을 쓰는 멀티 에이전트 채팅이지만 내장 엔진은 도구 호출이 안 됩니다. 다운로드, 라이선스, 개인정보를 정리했습니다.',
    twitterDescription: 'Verzeta Studio는 Linux와 Windows에서 로컬 모델을 쓰는 멀티 에이전트 채팅이지만 내장 엔진은 도구 호출이 안 됩니다. 다운로드, 라이선스, 개인정보를 정리했습니다.',
    audience: 'Verzeta Studio가 로컬 AI 모델을 실행할 수 있는지, 내장 엔진이 하지 못하는 일, 지원 플랫폼, 기기 밖으로 나가는 데이터를 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verzeta Studio 리뷰',
    targetKeywords: [
      'verzeta studio 리뷰',
      'verzeta studio',
      'verzeta ai',
      'verzeta.com',
      'verzeta 로컬 AI 에디션',
      'verzeta 멀티 에이전트 채팅',
      'verzeta llama.cpp',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Verzeta Studio(버전 1.0.1, 2026년 9월 28일 공개)는 Linux와 Windows용 데스크톱 앱으로 프로젝트 측은 무료 오픈소스라고 밝히며, 별도 배포되는 Local AI 에디션은 내 컴퓨터에서 모델을 실행합니다.** 내장 엔진은 도구 호출을 지원하지 않으므로 도구가 필요한 에이전트는 Ollama나 클라우드 제공업체를 써야 합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Verzeta Studio는 로컬 AI 모델을 실행할 수 있습니까?',
        answer: '네, Local AI 에디션에서 가능합니다. 앱에서 고르거나 내려받은 GGUF 모델을 실행하는 llama.cpp 엔진이 들어 있으며, Standard 에디션은 대신 Ollama, llama.cpp 서버, 클라우드 제공업체에 연결합니다. 문서에 따르면 내장 엔진에는 도구 호출과 하트비트가 없습니다.',
        bullets: [
          '미리 빌드된 다운로드는 Linux(AppImage)와 Windows(zip)용이며, macOS는 소스에서 빌드합니다.',
          '모델은 포함되어 있지 않으며, 권장 라우팅 모델은 약 2.3 GB를 내려받아야 합니다.',
          'OpenAI, Anthropic, Gemini 같은 클라우드 제공업체는 선택 사항이며 본인의 API 키를 씁니다.',
          '개발자에 따르면 텔레메트리, 계정, Verzeta 서버가 없습니다.',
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
        label: 'Verzeta Studio 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Verzeta Studio란 무엇입니까?',
        anchor: 'what-is-verzeta-studio',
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
        label: '데이터 흐름과 개인정보 보호',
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
            text: 'Verzeta Studio는 각자 모델과 도구를 가진 이름 붙은 여러 에이전트가 한 대화에서 협업하는 데스크톱 채팅 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱 하나를 설치하고 로컬 엔진이나 제공업체 키를 고른 뒤 에이전트 팀을 구성합니다. 문서에 따르면 에이전트는 파일을 쓰고 허용된 명령을 승인 후 실행할 수 있습니다.',
          },
        ],
        items: [
          '유지보수: 버전 1.0.1은 2026년 9월 28일에 공개되었고, 2026년 12월 26일 기준으로 더 최신 릴리스나 커밋은 찾지 못했습니다. 저장소는 2026년 9월 25일에 만들어진 새 프로젝트입니다.',
          '에디션: Standard(클라우드와 자체 서버)와 Local AI(내장 llama.cpp 엔진 추가)가 있으며 각각 Linux AppImage와 Windows zip으로 제공됩니다.',
          '모델: 내장 엔진은 도구 호출이 안 되며, Ollama, llama.cpp 서버, OpenAI 호환 서버를 지원합니다.',
          '개발자: FAQ에는 개인 개발자가 언급되어 있고 회사 주소나 국가는 찾지 못해 디렉터리에 국기를 표시하지 않았습니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 문서, 개인정보 처리방침, GitHub 릴리스이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Verzeta Studio를 설치, 실행, 측정하지 않았습니다. 아래의 속도, 품질, 개인정보 관련 내용은 프로젝트 측 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Verzeta Studio 설치 전에 확인할 점',
        content: '**Verzeta Studio의 내장 로컬 엔진은 도구를 호출할 수 없고 프로젝트도 신생이므로, 업무 흐름을 구축하기 전에 두 가지를 확인하십시오.**',
        items: [
          '홈페이지가 앞세우지 않는 점: [Local AI 에디션](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1)은 별도 다운로드이며, 문서에 따르면 이 엔진에는 도구 호출과 하트비트가 없고 Auto 설정에서는 응답이 1,024 토큰으로 제한됩니다.',
          '알려진 한계(프로젝트 자체 페이지 기준): 미리 빌드된 파일은 Linux와 Windows뿐이고 Android 클라이언트는 아직 Google Play에 없습니다. Windows에는 캔버스 스크립트용 기본 샌드박스가 없고 위험 패턴 스캐너만 있습니다.',
          '주의: [개인정보 처리방침](https://verzeta.com/privacy/)에 따르면 API 키는 암호화가 아니라 난독화되어 있으며, 원격 접속은 TLS를 켜기 전까지 암호화되지 않습니다.',
          '라이선스: 파일에는 GPL-3.0-or-later 또는 LGPL-3.0-or-later 표기가 있고, 비공개 소스 사용을 위한 상용 라이선스가 제공됩니다.',
          '대안: [Jan](/ko/power-local-llm/jan-review), [AnythingLLM](/ko/power-local-llm/anythingllm-review), [Msty](/ko/power-local-llm/msty-review).',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Verzeta Studio를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-verzeta-studio',
        title: 'Verzeta Studio란 무엇입니까?',
        content: [
          '**Verzeta Studio는 작은 앱 묶음의 호스트로, 에이전트, 모델, 도구를 내 컴퓨터에서 실행하고 Android와 VS Code 클라이언트는 WebSocket으로 접속만 합니다.** 문서에 따르면 대화 속 각 에이전트는 자신의 모델, 역할, 시스템 프롬프트, 도구 목록을 가지며 @멘션으로 작업을 넘깁니다.',
          '프로젝트는 [verzeta.com](https://verzeta.com)과 GitHub의 [Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)에 공개되어 있습니다. FAQ는 사용자 데이터를 받는 서비스를 운영하지 않는 개발자로 Aditya Mehra를 언급하며 회사는 나오지 않습니다. 선택 기능으로 웹 검색(기본 DuckDuckGo), 이미지 생성, ClawHub 카탈로그의 스킬이 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Verzeta Studio는 GitHub Releases에서 Linux는 AppImage, Windows는 zip으로 내려받으며 Standard와 Local AI 두 에디션이 있습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Linux, Standard',
            '입수 방법': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-x86_64.AppImage)',
          },
          {
            '항목': 'Linux, Local AI',
            '입수 방법': '[AppImage](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-localai-x86_64.AppImage)',
          },
          {
            '항목': 'Windows, Standard',
            '입수 방법': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64.zip)',
          },
          {
            '항목': 'Windows, Local AI',
            '입수 방법': '[ZIP](https://github.com/Verzeta/Verzeta-Studio/releases/download/v1.0.1/Verzeta-Studio-1.0.1-windows-x64-localai.zip)',
          },
          {
            '항목': 'macOS',
            '입수 방법': '미리 빌드된 파일 없음, 소스에서 빌드',
          },
          {
            '항목': 'Android 클라이언트',
            '입수 방법': '[GitHub의 Verzeta-Android](https://github.com/Verzeta/Verzeta-Android)',
          },
          {
            '항목': 'VS Code 클라이언트',
            '입수 방법': '[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=verzeta.verzeta)',
          },
          {
            '항목': '공식 웹사이트',
            '입수 방법': '[verzeta.com](https://verzeta.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[verzeta.com/privacy](https://verzeta.com/privacy/)',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[github.com/Verzeta/Verzeta-Studio](https://github.com/Verzeta/Verzeta-Studio)',
          },
        ],
        note: '확인한 버전: 1.0.1. GitHub 릴리스 페이지에 따르면 2026년 9월 28일에 공개되었으며, 2026년 12월 26일에 확인한 가장 최신의 업스트림 업데이트입니다. 릴리스 파일 크기 기준으로 다운로드는 약 217~292 MB이고 모델은 따로 내려받습니다. 가격은 표시되어 있지 않으며 프로젝트는 무료 오픈소스라고 밝힙니다. PromptQuorum은 파일을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**문서는 최소 사양이 아니라 모델별 메모리 사용량을 제시하며, 7B Q4_K_M 모델은 약 4 GiB를 쓴다고 합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'Linux(x86-64)와 Windows(x64)',
          },
          {
            '항목': '로컬 엔진',
            '출처의 설명': 'Local AI 에디션, Vulkan GPU, CPU 대체',
          },
          {
            '항목': '모델 파일',
            '출처의 설명': 'GGUF, 미포함, 앱에서 선택 또는 다운로드',
          },
          {
            '항목': '권장 모델',
            '출처의 설명': '라우팅 모델, 약 2.3 GB 다운로드',
          },
          {
            '항목': '로컬 서버',
            '출처의 설명': 'Ollama, llama.cpp 서버, OpenAI 호환',
          },
          {
            '항목': '클라우드',
            '출처의 설명': '본인 키: OpenAI, Anthropic, Gemini 등',
          },
        ],
        note: 'RAM, 디스크, GPU의 최소 사양은 공개되어 있지 않아 내 컴퓨터에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 프로젝트의 사이트나 문서에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**에이전트 팀.** 제공업체, 모델, 허용 도구 목록, @별칭을 각자 가진 이름 붙은 에이전트와 공유 목표·문서가 있는 프로젝트 룸.',
          '**제공업체.** 클라우드는 OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek, 그 외 Ollama와 llama.cpp 서버, vLLM이나 LM Studio 같은 OpenAI 호환 서버.',
          '**내장 로컬 엔진.** llama.cpp를 별도 보조 프로세스로 실행해 모델이 충돌해도 앱이 닫히지 않습니다.',
          '**에이전트 안전장치.** 셸 명령은 허용 목록의 프로그램만 실행하고 파괴적 패턴은 스캐너가 거부하며 스킬은 먼저 승인해야 합니다.',
          '**메모리와 기록.** 긴 대화는 자동 요약되지만 전체 기록은 계속 보이고 활동 타임라인에 에이전트 동작이 기록됩니다.',
          '**클라이언트.** Android 앱과 VS Code 확장은 6자리 코드로 데스크톱 호스트와 페어링합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 대화, 첨부 파일, 스킬은 로컬 SQLite 데이터베이스에 저장되며 앱에는 텔레메트리, 분석, 클라우드 동기화, 계정이 없습니다.** 네트워크 트래픽은 사용자가 설정한 서비스로만 갑니다. 모델 제공업체, 페어링된 기기, 웹 검색, 이미지·임베딩 제공업체, ClawHub 스킬 검색, Hugging Face 모델 다운로드입니다.',
          '클라우드 제공업체를 쓰면 메시지와 관련 기록이 그 업체로 전송됩니다. 방침은 API 키가 암호화가 아니라 난독화되어 있어 사용자 계정 파일을 읽을 수 있는 사람은 복구할 수 있고, 원격 접속은 TLS를 켜기 전까지 암호화되지 않는다고 덧붙입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 유지관리자의 설명이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 자세히 읽지 않았고 네트워크 트래픽도 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Ollama나 llama.cpp를 쓰는 Linux·Windows 사용자**로 설정이 서로 다른 여러 에이전트를 한 채팅에서 쓰고 싶은 분.',
          '**개발자**로 자신의 컴퓨터를 거쳐 VS Code나 Android 휴대폰에서 에이전트 팀을 쓰고 싶은 분.',
          '**오픈소스 지향 사용자**로 GPL·LGPL 라이선스와 계정 없는 사용을 선호하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 프로젝트는 벤치마크를 공개하지 않았고 PromptQuorum도 작업을 실행하지 않았습니다.',
          '**개인정보 관련 설명.** 텔레메트리 없음과 로컬 저장 주장은 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**하드웨어 요건.** RAM, 디스크, GPU의 최소 사양이 공개되어 있지 않습니다.',
          '**유지보수.** 릴리스는 2026년 9월 25일과 28일의 두 개뿐이고 이후 업데이트는 찾지 못했습니다. 마지막 업데이트가 90일을 넘으면 디렉터리가 경고를 표시합니다.',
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
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0(변형)',
            '핵심 차이': '로컬 모델을 쓰는 로컬 우선 데스크톱 채팅 앱',
          },
          {
            '앱': '[AnythingLLM](/ko/power-local-llm/anythingllm-review)',
            '플랫폼': 'Mac, Windows, Linux, 웹',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '문서 채팅, 에이전트, 다수의 제공업체',
          },
          {
            '앱': '[Msty](/ko/power-local-llm/msty-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '프리미엄 / 비공개 소스',
            '핵심 차이': '로컬·클라우드 모델용 데스크톱 채팅 클라이언트',
          },
          {
            '앱': '[5ire](/ko/power-local-llm/5ire-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0(수정)',
            '핵심 차이': 'MCP 도구와 본인 키를 쓰는 데스크톱 어시스턴트',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오. 어느 것도 Verzeta Studio와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Verzeta Studio는 무료입니까?',
            a: '문서와 FAQ는 무료 오픈소스라고 설명하며 가격은 밝히지 않습니다. 클라우드 제공업체는 본인 계정으로 토큰 단위 과금되고, GPL이나 LGPL을 쓸 수 없는 조직에는 상용 라이선스가 제공됩니다.',
          },
          {
            q: 'Verzeta Studio는 인터넷 없이 작동합니까?',
            a: '문서에 따르면 연결이 필요한 경우는 클라우드 제공업체, 웹 검색, 모델 다운로드, 원격 페어링뿐이므로 모델 파일이 디스크에 있으면 로컬 모델은 실행될 수 있습니다. PromptQuorum은 네트워크 없이 테스트하지 않았습니다.',
          },
          {
            q: 'Mac에서 실행됩니까?',
            a: '미리 빌드된 macOS 다운로드는 없으며 문서에 따르면 macOS는 소스에서 빌드합니다. Android와 VS Code 클라이언트에는 실행 중인 Verzeta Studio 호스트가 필요합니다.',
          },
          {
            q: 'Verzeta Studio는 누가 만듭니까?',
            a: 'FAQ는 Aditya Mehra를 개발자로 언급합니다. 회사 주소, 법적 고지, 국가는 찾지 못해 디렉터리에 국기를 표시하지 않았습니다.',
          },
          {
            q: 'Verzeta Studio의 최신 버전은 무엇입니까?',
            a: 'GitHub의 최신 릴리스는 [v1.0.1](https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1)이며 2026년 9월 28일에 공개되었습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Verzeta Studio는 문서에 따르면 로컬 또는 클라우드 모델로 여러 에이전트를 실행하고 데이터를 내 컴퓨터에 두는 신생 오픈소스 데스크톱 호스트입니다. 반면 내장 로컬 엔진은 도구 호출이 안 되고, 미리 빌드된 Mac 버전이 없으며, 하드웨어 요건이 공개되지 않았고, 릴리스는 두 개뿐이며, 개인정보와 속도 관련 설명은 여기서 검증하지 않았습니다. 먼저 Ollama나 Local AI 에디션으로 민감하지 않은 프로젝트에서 시험해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Verzeta 공식 사이트](https://verzeta.com) — 제품 요약과 FAQ, 2026년 12월 26일 확인.',
          '[Verzeta 문서](https://verzeta.com/docs/) — 제공업체, 로컬 엔진, 보안 설정.',
          '[Verzeta 개인정보 처리방침](https://verzeta.com/privacy/) — 데이터 저장과 네트워크 트래픽.',
          '[GitHub의 Verzeta Studio](https://github.com/Verzeta/Verzeta-Studio) — 릴리스 v1.0.1과 파일 목록.',
          '[Verzeta 라이선스 안내](https://github.com/Verzeta/Verzeta-Studio/blob/main/LICENSING.md) — GPL, LGPL, 상용 조건.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Jan 리뷰](/ko/power-local-llm/jan-review) — 로컬 우선 데스크톱 채팅 앱.',
          '[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review) — 문서 채팅, 에이전트, 다수의 제공업체.',
          '[Msty 리뷰](/ko/power-local-llm/msty-review) — 로컬·클라우드 모델용 데스크톱 채팅 클라이언트.',
          '[5ire 리뷰](/ko/power-local-llm/5ire-review) — MCP 도구를 지원하는 데스크톱 어시스턴트.',
        ],
      },
    },
  },
}
