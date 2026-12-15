// SpiritBox Ultimate Review: Windows Early Access (R7.14-rc1) for local AI users
// Slug: spiritbox-ultimate-review
// Companion to: lm-studio-review, jan-review, gpt4all-review, friedrichai-review
// Sources: the developer's Ultimate offer, setup checklist, requirements, release-evidence, privacy, buyer-policy and edition pages
// plus the Gumroad listing, all re-checked 2026-12-15 (version 1.12.14 / R7.14-rc1; bundled spiritbox-llm engine primary, LM Studio optional),
// and a maker comment from Ryan Lucas (2026-10, written when R6 was current) — no hands-on testing. Scope stays anchored to the offer at the
// developer's request: the download is NOT described as a qualified multi-service workstation, proven GPU orchestration or a ready-to-use RAG/automation bundle.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-16',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/spiritbox-ultimate-review-hero-en.webp',
    title: 'SpiritBox Ultimate Review: Windows Early Access Local AI App',
    seoTitle: 'SpiritBox Ultimate Review: Windows Early Access R7',
    intro: 'SpiritBox Ultimate is a separate Windows application that combines Guide-based conversations, saved chats and spoken replies for people who run local AI. This review covers the current offer, SpiritBox Ultimate 1.12.14 / R7.14-rc1, a Windows Early Access package that needs Docker Desktop with WSL2; its bundled spiritbox-llm engine is the primary chat backend and LM Studio is optional. It draws on the developer\'s [Ultimate offer page](https://spiritbox.ca/ultimate.html), [requirements](https://spiritbox.ca/requirements.html) and [release evidence](https://spiritbox.ca/release-status.html), plus a comment from the developer, Ryan Lucas. PromptQuorum has not installed or tested the software.',
    metaDescription: 'SpiritBox Ultimate review: Windows Early Access app with Guides, saved chats and spoken replies. Bundled engine, LM Studio optional; testing limits listed.',
    twitterDescription: 'SpiritBox Ultimate R7 review: a Windows Early Access app with Guides, saved chats and spoken replies. Bundled engine, optional LM Studio; Docker required.',
    audience: 'Technical Windows users who want to know exactly what the SpiritBox Ultimate R7 offer covers, what it requires, and what has not been verified.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'SpiritBox Ultimate review',
    targetKeywords: [
      'spiritbox ultimate review',
      'spiritbox ultimate lm studio',
      'spiritbox ultimate r7',
      'spiritbox early access windows',
      'lm studio spoken replies',
      'lm studio docker interface',
      'spiritbox vs lm studio',
    ],
    current_models_mentioned: [
      'GPT-OSS 20B',
      'Qwen3-14B',
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'Docker Desktop',
      'WSL2',
    ],
    leadAnswerBlock: '**SpiritBox Ultimate 1.12.14 / R7.14-rc1 is a Windows Early Access app that combines Guides, saved chats and spoken replies on a bundled engine, with LM Studio optional.** It needs Docker Desktop, and the developer\'s evidence leaves a paid checkout and a clean Docker install uncovered.',
    quickAnswerTop: {
      en: {
        question: 'Is SpiritBox Ultimate a complete local AI workstation?',
        answer: 'No, not as the current download. The developer\'s requirements page calls it a "Limited core release", and full-workstation features and other hardware configurations remain unqualified.',
        bullets: [
          'Windows 10 or 11 only; macOS, Linux, CPU-only, AMD GPU and Intel GPU customer support are not included.',
          'Email support is best-effort during Early Access, with no guaranteed response time.',
          'The checklist starts with the documented Minimal profile, extracted into a new empty folder.',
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
        label: 'What Is SpiritBox Ultimate?',
        anchor: 'what-is-spiritbox-ultimate',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements and Setup',
        anchor: 'requirements-setup',
      },
      {
        label: 'What the Package Includes and Excludes',
        anchor: 'package-scope',
      },
      {
        label: 'Privacy and Data Flow',
        anchor: 'privacy',
      },
      {
        label: 'Testing Status and Limits',
        anchor: 'testing-status',
      },
      {
        label: 'From the Maker',
        anchor: 'from-the-maker',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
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
            text: 'SpiritBox Ultimate is a separate Windows application, currently in Early Access, that ships its own chat engine and can optionally connect to LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'You download the application and supply the models; SpiritBox Ultimate provides the interface, the bundled spiritbox-llm engine and the Docker-based setup around them, and its developer says plainly which parts have not been tested yet.',
          },
        ],
        items: [
          'Price and licence: $199 USD once through Gumroad; the purchase grants use of the delivered edition under its included licence.',
          'Prerequisites: Docker Desktop with WSL2 and Linux containers; an LM Studio model and server is optional.',
          'Package: a Windows zip with the application, setup scripts and guides (QUICK_START.md, UPDATING.md, LMSTUDIO_FIRST.md); models are separate.',
          'Developer: Ryan Lucas of Alberta, Canada, who describes the release as aimed at technical Windows users.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the developer\'s Ultimate offer, setup checklist, requirements, release-evidence, privacy and policy pages, plus a comment from the developer. PromptQuorum has not installed or tested SpiritBox Ultimate.',
          },
        ],
      },
      overview: {
        id: 'what-is-spiritbox-ultimate',
        title: 'What Is SpiritBox Ultimate?',
        content: [
          '**SpiritBox Ultimate is a separate Windows application that adds Guide-based conversations, saved chats and spoken replies in one interface; its bundled spiritbox-llm engine is the primary backend, and an LM Studio model and server you already operate is optional.**',
          'In SpiritBox, a Guide is a reusable set of conversation instructions, as described on the developer\'s [Ultimate offer page](https://spiritbox.ca/ultimate.html). The developer\'s [edition comparison](https://spiritbox.ca/products.html) positions Basic as free local chat with custom guides, Pro as natural voice and focused conversations, and Ultimate as the expansive local AI workstation; this review covers Ultimate only.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**SpiritBox Ultimate R7 is a Windows download sold once for $199 USD through Gumroad.**',
        ],
        columns: [
          'Item',
          'Where to get it',
        ],
        rows: [
          {
            Item: 'Purchase',
            'Where to get it': '[Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo), $199 USD',
          },
          {
            Item: 'Website',
            'Where to get it': '[SpiritBox Ultimate page](https://spiritbox.ca/ultimate.html)',
          },
          {
            Item: 'Buyer checklist',
            'Where to get it': '[Setup checklist](https://spiritbox.ca/lm-studio-ultimate-checklist.html)',
          },
          {
            Item: 'Release evidence',
            'Where to get it': '[R7 release evidence](https://spiritbox.ca/release-status.html)',
          },
          {
            Item: 'Privacy policy',
            'Where to get it': '[SpiritBox privacy page](https://spiritbox.ca/privacy.html)',
          },
          {
            Item: 'Purchase terms',
            'Where to get it': '[Buyer policies](https://spiritbox.ca/buyer-policies.html)',
          },
          {
            Item: 'Other editions',
            'Where to get it': '[Edition comparison](https://spiritbox.ca/products.html)',
          },
        ],
        note: 'Version: SpiritBox Ultimate 1.12.14 / R7.14-rc1 (Windows Early Access, 82,739,959-byte zip), from the developer\'s release-evidence page, which gives no release date. Setup means extracting a zip archive and following the included scripts and guides; the sources describe no installer wizard, and a developer-level environment (Docker Desktop, WSL2) is required. Email support is best-effort during Early Access, with no guaranteed response time, uptime or installation success.',
      },
      requirements: {
        id: 'requirements-setup',
        title: 'Requirements and Setup',
        content: [
          '**R7 needs Windows 10 or 11 and Docker Desktop with Compose, WSL2 and Linux containers; the bundled spiritbox-llm engine is primary, LM Studio is optional, and macOS and Linux are not qualified.**',
          'Hardware is not fixed. The release does not establish a general RAM or VRAM minimum; fit depends on the chosen model, context length and other running workloads, and CPU-only, AMD GPU and Intel GPU customer support are not included. Models are separate downloads. The internet is needed for initial downloads and optional integrations, but core local use needs no SpiritBox cloud account.',
          'The steps below follow the developer\'s checklist and updating notes; PromptQuorum has not run them.',
        ],
        numberedItems: [
          {
            title: 'Install or check Docker Desktop',
            whyItMatters: 'The documented route needs WSL2 and Linux containers; see [Docker\'s Windows instructions](https://docs.docker.com/desktop/setup/install/windows-install/).',
          },
          {
            title: 'Back up, then extract into a new empty folder',
            whyItMatters: 'For an existing installation, the offer page says to read UPDATING.md, extract the new release into a new folder, never run a second installation against the same container names, back up your data and not delete Docker volumes.',
          },
          {
            title: 'Start with the Minimal profile and QUICK_START.md',
            whyItMatters: 'New installations follow the package\'s QUICK_START.md, which begins with the Minimal profile.',
          },
          {
            title: 'Optional: confirm the model works in LM Studio chat',
            whyItMatters: 'For the LM Studio route, start its server from the Developer tab and record the model identifier and server address; see [LM Studio\'s server documentation](https://lmstudio.ai/docs/developer/core/server). A working chat does not prove that SpiritBox can reach the server.',
          },
          {
            title: 'Optional: follow LMSTUDIO_FIRST.md',
            whyItMatters: 'The package\'s own guide covers the connection steps for the LM Studio route.',
          },
        ],
      },
      scope: {
        id: 'package-scope',
        title: 'What the Package Includes and Excludes',
        content: [
          '**The R7 download is a Windows zip covering Guide-based conversations, saved chats, local Piper spoken replies and the bundled spiritbox-llm engine, together with setup scripts and guides.**',
        ],
        items: [
          '**Models.** Not included; model files are supplied separately and should suit your hardware.',
          '**Workflow bundles.** ComfyUI and n8n need separate setup and are not provided as a tested bundle; full retrieval or graph features, VoiceLab training and live Telegram or n8n workflows also need separate configuration.',
          '**Optional services.** F5 needs separate setup, personal voices and reference files are excluded, and video is unqualified.',
          '**Descriptions to avoid.** At the developer\'s request, this review does not describe the download as a qualified multi-service AI workstation, a proven GPU-orchestration system or a ready-to-use RAG or automation bundle; the release evidence does not support those descriptions.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Data Flow',
        content: [
          '**The privacy page says SpiritBox is designed to keep core inference, conversations, project files and databases on systems you control, and that actual data locations must be documented by the final qualified package.**',
          'Optional features can send data to third parties when configured or used: the page lists model acquisition, web search, Telegram, software updates, external APIs, checkout, email and support tools. The policy is labelled a plain-language draft, does not address telemetry, and names no data controller beyond the site credit to Ryan Lucas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the developer\'s declarations, not audit results. PromptQuorum has not inspected network traffic; anyone handling confidential data should test with optional integrations switched off.',
          },
        ],
      },
      testing: {
        id: 'testing-status',
        title: 'Testing Status and Limits',
        content: [
          '**The developer\'s release evidence for R7.14-rc1 lists a paid checkout, a clean Docker installation, new voice generation and a live automation service as not covered, and PromptQuorum has not tested it either.**',
        ],
        items: [
          '**Verified (developer-reported).** The release-evidence page says the Gumroad seller download matched the release checksum, and an isolated Windows update from 1.12.12, with rollback, restored all 600 original files.',
          '**Browser checks (developer-reported).** Offline browser checks confirmed saved voice replay after reload, a clear error for missing audio and successful replay once the file was restored; Proposal, Checklist and Repurpose now keep a pending request visible after reload.',
          '**Earlier checklists (developer-reported).** The developer\'s edition comparison says the bundled Qwen3-14B checklist passed on R7.6 and that the optional LM Studio GPT-OSS 20B summary and restart persistence passed on R7.7.',
          '**Not covered.** A paid checkout, a clean Docker installation, new voice generation and a live automation service.',
          '**Unqualified.** Full-workstation features, the optional Full integrations, video, document recall, ComfyUI, and CPU-only, AMD GPU, Intel GPU, macOS and Linux setups.',
          '**Not stated.** The sources give no release dates and do not mention code signing or SmartScreen behaviour.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The developer\'s checklist states that it is not an installation certification or proof that your hardware and model configuration will work.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'Ryan Lucas, the developer of SpiritBox, supplied the following comment for this review in October 2026, when the current offer was the R6 release. It is presented as the developer\'s own words, not as PromptQuorum\'s independent editorial assessment:',
          '"The idea behind SpiritBox Ultimate is to bring Guide-based conversations, saved chats and spoken replies into one interface for people running local AI. The current Early Access release is aimed at Windows users who already operate LM Studio and are comfortable with Docker. The immediate priority is making that core experience dependable and clearly documenting what has and has not been verified."',
        ],
        note: '— Ryan Lucas, developer',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Technical Windows users who are comfortable with Docker, with or without an existing LM Studio setup.**',
          '**Buyers who want to test the whole combination before relying on it.**',
          '**Mac or Linux users, and anyone wanting a finished installer, should consider the alternatives below.**',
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
            App: '[FriedrichAI](/power-local-llm/friedrichai-review)',
            Platforms: 'Windows',
            'Price / license': '$9.99 USD / proprietary',
            'Key difference': 'Offline assistant with its own runtime, sold on Steam',
          },
          {
            App: '[Jan](/power-local-llm/jan-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / Apache 2.0 (variant)',
            'Key difference': 'Open-source desktop chat with MCP and a local API server',
          },
          {
            App: '[GPT4All](/power-local-llm/gpt4all-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source desktop app with local document chat',
          },
          {
            App: '[LM Studio](/power-local-llm/lm-studio-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / proprietary',
            'Key difference': 'Model runner and local server; optional backend for Ultimate',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license, and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is there a cheaper SpiritBox edition?',
            a: 'Yes. The developer\'s edition comparison lists Basic at $0+ (pay what you want) and Pro at $49 USD one-time; Pro adds opt-in Piper spoken replies and needs LM Studio plus a two-service Docker stack. Neither is covered by this review.',
          },
          {
            q: 'Can I get a refund?',
            a: 'The offer page states no refund policy of its own. The buyer policies say refund requests go through the Gumroad order and the terms shown at purchase, so read those before paying.',
          },
          {
            q: 'May I use it commercially or resell it?',
            a: 'The buyer policies allow personal modification and troubleshooting, but commercial redistribution, resale, white-label deployment or presenting SpiritBox as your own product requires separate written permission.',
          },
          {
            q: 'How can I check that my download is intact?',
            a: 'Compare the SHA-256 checksum of SpiritBox_Ultimate_v1.12.14_R7.14-rc1_Windows.zip (82,739,959 bytes) with the value on the release-evidence page before opening the archive.',
          },
          {
            q: 'Is this review sponsored?',
            a: 'The developer asked for unpaid editorial inclusion only, and this page contains no affiliate link.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SpiritBox Ultimate R7 is a narrowly scoped, openly caveated Early Access offer for technical Windows users who want to trial a bundled local engine with Guides, saved chats and spoken replies, optionally alongside LM Studio. Weigh that against the Docker and WSL2 prerequisites, the items the release evidence does not cover and the absence of hands-on testing here. Readers who only need saved chats and prompt presets can stay with [LM Studio](/power-local-llm/lm-studio-review), and those who want a packaged offline assistant can compare [FriedrichAI](/power-local-llm/friedrichai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[SpiritBox Ultimate offer](https://spiritbox.ca/ultimate.html) — R7 price, version, scope and testing limits.',
          '[Ultimate setup checklist](https://spiritbox.ca/lm-studio-ultimate-checklist.html) — steps, requirements and verification status.',
          '[R7 release evidence](https://spiritbox.ca/release-status.html) — version label, archive, checksum, and verified and unverified items.',
          '[Requirements](https://spiritbox.ca/requirements.html) — operating system, container, engine and hardware notes per edition.',
          '[Privacy](https://spiritbox.ca/privacy.html) and [buyer policies](https://spiritbox.ca/buyer-policies.html) — data flow, refund, licence and support terms.',
          '[SpiritBox editions](https://spiritbox.ca/products.html) — edition comparison, prices and developer-reported checklist results.',
          '[SpiritBox Ultimate on Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo) — checkout price in USD.',
          'Maker comment — supplied by Ryan Lucas by email in October 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LM Studio Review](/power-local-llm/lm-studio-review) — the optional model runner and local server SpiritBox Ultimate can connect to.',
          '[Jan Review](/power-local-llm/jan-review) — a free, open-source desktop chat app.',
          '[GPT4All Review](/power-local-llm/gpt4all-review) — an MIT-licensed desktop app with document chat.',
          '[FriedrichAI Review](/power-local-llm/friedrichai-review) — a bought-once offline Windows assistant sold on Steam.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SpiritBox Ultimate Review: Windows Early Access Local AI App',
      description: 'SpiritBox Ultimate review: a Windows Early Access application with Guide-based conversations, saved chats and spoken replies. Requirements, privacy, and what the release evidence does not confirm.',
      url: 'https://www.promptquorum.com/power-local-llm/spiritbox-ultimate-review',
      inLanguage: 'en',
      datePublished: '2026-10-16',
      dateModified: '2026-12-15',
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
        audienceType: 'Technical Windows users evaluating the SpiritBox Ultimate R7 Early Access offer',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'SpiritBox Ultimate',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'On-device AI',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/spiritbox-ultimate-review',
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
          name: 'SpiritBox Ultimate Review',
          item: 'https://www.promptquorum.com/power-local-llm/spiritbox-ultimate-review',
        },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-16',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/spiritbox-ultimate-review-hero-de.webp',
    title: 'SpiritBox-Ultimate-Rezension: Windows Early Access für lokale KI',
    seoTitle: 'SpiritBox-Ultimate-Rezension: Early Access R7 (Windows)',
    intro: 'SpiritBox Ultimate ist eine eigenständige Windows-Anwendung, die Guide-basierte Unterhaltungen, gespeicherte Chats und gesprochene Antworten für Menschen bündelt, die lokale KI betreiben. Diese Rezension bezieht sich auf das aktuelle Angebot, SpiritBox Ultimate 1.12.14 / R7.14-rc1, ein Early-Access-Paket für Windows, das Docker Desktop mit WSL2 voraussetzt; die mitgelieferte Engine spiritbox-llm ist das primäre Chat-Backend, LM Studio ist optional. Grundlage sind die [Angebotsseite zu Ultimate](https://spiritbox.ca/ultimate.html), die [Anforderungen](https://spiritbox.ca/requirements.html) und die [Release-Nachweise](https://spiritbox.ca/release-status.html) des Entwicklers sowie ein Kommentar des Entwicklers Ryan Lucas. PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'SpiritBox-Ultimate-Rezension: Early-Access-App für Windows mit Guides, gespeicherten Chats, Sprachausgabe. Eigene Engine, LM Studio optional; Testgrenzen.',
    twitterDescription: 'SpiritBox-Ultimate-R7-Rezension: eine Windows-App im Early Access mit Guides, gespeicherten Chats und gesprochenen Antworten. Eigene Engine, LM Studio optional; Docker nötig.',
    audience: 'Technisch versierte Windows-Nutzer, die genau wissen möchten, was das Angebot SpiritBox Ultimate R7 umfasst, was es voraussetzt und was nicht überprüft wurde.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'SpiritBox Ultimate Rezension',
    targetKeywords: [
      'spiritbox ultimate test',
      'spiritbox ultimate lm studio',
      'spiritbox ultimate r7',
      'spiritbox early access windows',
      'lm studio gesprochene antworten',
      'lm studio docker oberfläche',
      'spiritbox vs lm studio',
    ],
    current_models_mentioned: [
      'GPT-OSS 20B',
      'Qwen3-14B',
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'Docker Desktop',
      'WSL2',
    ],
    leadAnswerBlock: '**SpiritBox Ultimate 1.12.14 / R7.14-rc1 ist eine Windows-App im Early Access, die Guides, gespeicherte Chats und gesprochene Antworten auf einer mitgelieferten Engine bündelt; LM Studio ist optional.** Sie braucht Docker Desktop, und laut Entwickler sind ein bezahlter Checkout und eine saubere Docker-Installation nicht abgedeckt.',
    quickAnswerTop: {
      de: {
        question: 'Ist SpiritBox Ultimate eine vollständige lokale KI-Workstation?',
        answer: 'Nein, nicht in Form des aktuellen Downloads. Die Anforderungsseite des Entwicklers nennt ihn eine „Limited core release“; Funktionen einer vollständigen Workstation und andere Hardware-Konfigurationen bleiben unqualifiziert.',
        bullets: [
          'Nur Windows 10 oder 11; Support für macOS, Linux, reine CPU-Nutzung sowie AMD- und Intel-GPUs ist nicht enthalten.',
          'Der E-Mail-Support erfolgt im Early Access nach bestem Bemühen, ohne garantierte Antwortzeit.',
          'Die Checkliste beginnt mit dem dokumentierten Minimal-Profil, entpackt in einen neuen, leeren Ordner.',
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
        label: 'Was ist SpiritBox Ultimate?',
        anchor: 'what-is-spiritbox-ultimate',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen und Einrichtung',
        anchor: 'requirements-setup',
      },
      {
        label: 'Was das Paket enthält und was nicht',
        anchor: 'package-scope',
      },
      {
        label: 'Datenschutz und Datenfluss',
        anchor: 'privacy',
      },
      {
        label: 'Teststatus und Grenzen',
        anchor: 'testing-status',
      },
      {
        label: 'Vom Entwickler',
        anchor: 'from-the-maker',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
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
            text: 'SpiritBox Ultimate ist eine eigenständige Windows-Anwendung im Early Access, die eine eigene Chat-Engine mitbringt und sich optional mit LM Studio verbinden lässt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden die Anwendung herunter und stellen die Modelle selbst bereit; SpiritBox Ultimate liefert die Oberfläche, die mitgelieferte Engine spiritbox-llm und die Docker-basierte Einrichtung, und der Entwickler sagt offen, welche Teile noch nicht getestet wurden.',
          },
        ],
        items: [
          'Preis und Lizenz: einmalig 199 $ USD über Gumroad; der Kauf berechtigt zur Nutzung der gelieferten Edition im Rahmen der mitgelieferten Lizenz.',
          'Voraussetzungen: Docker Desktop mit WSL2 und Linux-Containern; ein LM-Studio-Modell samt Server ist optional.',
          'Paket: ein Windows-ZIP mit der Anwendung, Einrichtungsskripten und Anleitungen (QUICK_START.md, UPDATING.md, LMSTUDIO_FIRST.md); Modelle sind separat.',
          'Entwickler: Ryan Lucas aus Alberta, Kanada, der die Version als Angebot für technisch versierte Windows-Nutzer beschreibt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf die Angebotsseite zu Ultimate, die Einrichtungs-Checkliste, die Anforderungen, die Release-Nachweise sowie die Datenschutz- und Richtlinienseiten des Entwicklers und auf einen Kommentar des Entwicklers. PromptQuorum hat SpiritBox Ultimate weder installiert noch getestet.',
          },
        ],
      },
      overview: {
        id: 'what-is-spiritbox-ultimate',
        title: 'Was ist SpiritBox Ultimate?',
        content: [
          '**SpiritBox Ultimate ist eine eigenständige Windows-Anwendung, die Guide-basierte Unterhaltungen, gespeicherte Chats und gesprochene Antworten in einer Oberfläche vereint; die mitgelieferte Engine spiritbox-llm ist das primäre Backend, ein bereits betriebenes LM-Studio-Modell samt Server ist optional.**',
          'Ein Guide ist in SpiritBox ein wiederverwendbarer Satz von Gesprächsanweisungen, wie auf der [Angebotsseite zu Ultimate](https://spiritbox.ca/ultimate.html) beschrieben. Der [Editionsvergleich](https://spiritbox.ca/products.html) des Entwicklers beschreibt Basic als kostenlosen lokalen Chat mit eigenen Guides, Pro als natürliche Stimme und fokussierte Gespräche und Ultimate als die umfassende lokale KI-Workstation; diese Rezension behandelt nur Ultimate.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**SpiritBox Ultimate R7 ist ein Windows-Download, der einmalig für 199 $ USD über Gumroad verkauft wird.**',
        ],
        columns: [
          'Angebot',
          'Bezugsquelle',
        ],
        rows: [
          {
            Angebot: 'Kauf',
            Bezugsquelle: '[Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo), 199 $ USD',
          },
          {
            Angebot: 'Website',
            Bezugsquelle: '[Seite zu SpiritBox Ultimate](https://spiritbox.ca/ultimate.html)',
          },
          {
            Angebot: 'Käufer-Checkliste',
            Bezugsquelle: '[Einrichtungs-Checkliste](https://spiritbox.ca/lm-studio-ultimate-checklist.html)',
          },
          {
            Angebot: 'Release-Nachweise',
            Bezugsquelle: '[R7-Release-Nachweise](https://spiritbox.ca/release-status.html)',
          },
          {
            Angebot: 'Datenschutzerklärung',
            Bezugsquelle: '[Datenschutzseite von SpiritBox](https://spiritbox.ca/privacy.html)',
          },
          {
            Angebot: 'Kaufbedingungen',
            Bezugsquelle: '[Käuferrichtlinien](https://spiritbox.ca/buyer-policies.html)',
          },
          {
            Angebot: 'Weitere Editionen',
            Bezugsquelle: '[Editionsvergleich](https://spiritbox.ca/products.html)',
          },
        ],
        note: 'Version: SpiritBox Ultimate 1.12.14 / R7.14-rc1 (Windows Early Access, ZIP mit 82.739.959 Byte), laut der Release-Nachweis-Seite des Entwicklers, die kein Veröffentlichungsdatum nennt. Die Einrichtung besteht darin, ein ZIP-Archiv zu entpacken und den mitgelieferten Skripten und Anleitungen zu folgen; die Quellen beschreiben keinen Installationsassistenten, und eine Entwickler-Umgebung (Docker Desktop, WSL2) ist erforderlich. Der E-Mail-Support erfolgt im Early Access nach bestem Bemühen, ohne garantierte Antwortzeit, Verfügbarkeit oder Installationserfolg.',
      },
      requirements: {
        id: 'requirements-setup',
        title: 'Anforderungen und Einrichtung',
        content: [
          '**R7 benötigt Windows 10 oder 11 sowie Docker Desktop mit Compose, WSL2 und Linux-Containern; die mitgelieferte Engine spiritbox-llm ist primär, LM Studio optional, und macOS sowie Linux sind nicht qualifiziert.**',
          'Die Hardware ist nicht festgelegt. Die Version legt kein allgemeines RAM- oder VRAM-Minimum fest; was passt, hängt vom gewählten Modell, der Kontextlänge und anderen laufenden Lasten ab, und Support für reine CPU-Nutzung sowie AMD- und Intel-GPUs ist nicht enthalten. Modelle sind separate Downloads. Das Internet wird für die ersten Downloads und optionale Integrationen benötigt, die lokale Kernnutzung braucht jedoch kein SpiritBox-Cloud-Konto.',
          'Die folgenden Schritte folgen der Checkliste und den Update-Hinweisen des Entwicklers; PromptQuorum hat sie nicht ausgeführt.',
        ],
        numberedItems: [
          {
            title: 'Docker Desktop installieren oder prüfen',
            whyItMatters: 'Der dokumentierte Weg benötigt WSL2 und Linux-Container; siehe die [Windows-Anleitung von Docker](https://docs.docker.com/desktop/setup/install/windows-install/).',
          },
          {
            title: 'Sichern, dann in einen neuen, leeren Ordner entpacken',
            whyItMatters: 'Für eine bestehende Installation nennt die Angebotsseite: UPDATING.md lesen, die neue Version in einen neuen Ordner entpacken, keine zweite Installation mit denselben Container-Namen starten, Daten sichern und keine Docker-Volumes löschen.',
          },
          {
            title: 'Mit dem Minimal-Profil und QUICK_START.md beginnen',
            whyItMatters: 'Neue Installationen folgen der Datei QUICK_START.md des Pakets, die mit dem Minimal-Profil beginnt.',
          },
          {
            title: 'Optional: prüfen, ob das Modell im LM-Studio-Chat funktioniert',
            whyItMatters: 'Für den LM-Studio-Weg starten Sie dessen Server im Reiter „Developer“ und notieren Modellkennung und Serveradresse; siehe die [Server-Dokumentation von LM Studio](https://lmstudio.ai/docs/developer/core/server). Ein funktionierender Chat beweist nicht, dass SpiritBox den Server erreicht.',
          },
          {
            title: 'Optional: LMSTUDIO_FIRST.md befolgen',
            whyItMatters: 'Die Anleitung des Pakets beschreibt die Verbindungsschritte für den LM-Studio-Weg.',
          },
        ],
      },
      scope: {
        id: 'package-scope',
        title: 'Was das Paket enthält und was nicht',
        content: [
          '**Der R7-Download ist ein Windows-ZIP mit Guide-basierten Unterhaltungen, gespeicherten Chats, lokalen gesprochenen Antworten über Piper und der mitgelieferten Engine spiritbox-llm, dazu Einrichtungsskripte und Anleitungen.**',
        ],
        items: [
          '**Modelle.** Nicht enthalten; die Modelldateien werden separat bereitgestellt und sollten zu Ihrer Hardware passen.',
          '**Workflow-Bündel.** ComfyUI und n8n erfordern eine eigene Einrichtung und werden nicht als getestetes Bündel geliefert; auch vollständige Retrieval- oder Graph-Funktionen, VoiceLab-Training und Live-Workflows mit Telegram oder n8n müssen separat konfiguriert werden.',
          '**Optionale Dienste.** F5 erfordert eine eigene Einrichtung, persönliche Stimmen und Referenzdateien sind ausgeschlossen, und Video ist nicht qualifiziert.',
          '**Zu vermeidende Beschreibungen.** Auf Wunsch des Entwicklers beschreibt diese Rezension den Download nicht als qualifizierte Multi-Service-KI-Workstation, als bewährtes GPU-Orchestrierungssystem oder als sofort einsatzbereites RAG- oder Automatisierungspaket; die Release-Nachweise stützen diese Beschreibungen nicht.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Datenfluss',
        content: [
          '**Die Datenschutzseite besagt, dass SpiritBox so ausgelegt ist, dass Kerninferenz, Unterhaltungen, Projektdateien und Datenbanken auf Systemen bleiben, die Sie kontrollieren, und dass die tatsächlichen Speicherorte vom finalen, qualifizierten Paket dokumentiert werden müssen.**',
          'Optionale Funktionen können Daten an Dritte senden, wenn sie konfiguriert oder genutzt werden: Die Seite nennt Modellbezug, Websuche, Telegram, Software-Updates, externe APIs, Checkout, E-Mail und Support-Werkzeuge. Die Erklärung ist als allgemein verständlicher Entwurf gekennzeichnet, behandelt keine Telemetrie und nennt keinen Verantwortlichen außer dem Seitenhinweis auf Ryan Lucas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Erklärungen des Entwicklers, keine Auditergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht; wer vertrauliche Daten verarbeitet, sollte mit ausgeschalteten optionalen Integrationen testen.',
          },
        ],
      },
      testing: {
        id: 'testing-status',
        title: 'Teststatus und Grenzen',
        content: [
          '**Laut den Release-Nachweisen des Entwicklers zu R7.14-rc1 sind ein bezahlter Checkout, eine saubere Docker-Installation, neu erzeugte Sprachausgabe und ein Live-Automatisierungsdienst nicht abgedeckt; auch PromptQuorum hat die Software nicht getestet.**',
        ],
        items: [
          '**Geprüft (laut Entwickler).** Die Release-Nachweis-Seite gibt an, dass der Gumroad-Download des Verkäufers zur Release-Prüfsumme passte und ein isoliertes Windows-Update von 1.12.12 mit Rollback alle 600 Originaldateien wiederherstellte.',
          '**Browser-Prüfungen (laut Entwickler).** Offline-Browserprüfungen bestätigten die gespeicherte Sprachwiedergabe nach dem Neuladen, eine klare Fehlermeldung bei fehlendem Audio und die erfolgreiche Wiedergabe nach Wiederherstellen der Datei; Proposal, Checklist und Repurpose zeigen eine ausstehende Anfrage jetzt auch nach dem Neuladen an.',
          '**Frühere Checklisten (laut Entwickler).** Der Editionsvergleich des Entwicklers nennt die Checkliste mit dem mitgelieferten Qwen3-14B als bestanden auf R7.6 und die optionale LM-Studio-Zusammenfassung mit GPT-OSS 20B samt Neustart-Persistenz als bestanden auf R7.7.',
          '**Nicht abgedeckt.** Ein bezahlter Checkout, eine saubere Docker-Installation, neu erzeugte Sprachausgabe und ein Live-Automatisierungsdienst.',
          '**Nicht qualifiziert.** Funktionen einer vollständigen Workstation, die optionalen Full-Integrationen, Video, Dokumentenabruf, ComfyUI sowie Setups mit reiner CPU, AMD-GPU, Intel-GPU, macOS und Linux.',
          '**Nicht angegeben.** Die Quellen nennen keine Veröffentlichungsdaten und erwähnen weder Code-Signierung noch das Verhalten von SmartScreen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Checkliste des Entwicklers stellt klar, dass sie weder eine Installationszertifizierung noch ein Nachweis ist, dass Ihre Hardware- und Modellkonfiguration funktioniert.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          'Ryan Lucas, der Entwickler von SpiritBox, hat den folgenden Kommentar für diese Rezension im Oktober 2026 geliefert, als das aktuelle Angebot noch die Version R6 war. Er wird als Aussage des Entwicklers wiedergegeben, nicht als unabhängige redaktionelle Einschätzung von PromptQuorum:',
          '„Die Idee hinter SpiritBox Ultimate ist, Guide-basierte Unterhaltungen, gespeicherte Chats und gesprochene Antworten in einer Oberfläche für Menschen zusammenzubringen, die lokale KI betreiben. Die aktuelle Early-Access-Version richtet sich an Windows-Nutzer, die LM Studio bereits betreiben und mit Docker vertraut sind. Die oberste Priorität ist, dieses Kernerlebnis zuverlässig zu machen und klar zu dokumentieren, was überprüft wurde und was nicht.“',
        ],
        note: '— Ryan Lucas, Entwickler',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Technisch versierte Windows-Nutzer, die mit Docker vertraut sind, mit oder ohne bestehende LM-Studio-Einrichtung.**',
          '**Käufer, die die gesamte Kombination testen möchten, bevor sie sich darauf verlassen.**',
          '**Mac- und Linux-Nutzer sowie alle, die einen fertigen Installer wollen, sollten die Alternativen unten prüfen.**',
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
          'Wesentlicher Unterschied',
        ],
        rows: [
          {
            App: '[FriedrichAI](/de/power-local-llm/friedrichai-review)',
            Plattformen: 'Windows',
            'Preis / Lizenz': '9,99 $ USD / proprietär',
            'Wesentlicher Unterschied': 'Offline-Assistent mit eigener Laufzeitumgebung, verkauft auf Steam',
          },
          {
            App: '[Jan](/de/power-local-llm/jan-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0 (Variante)',
            'Wesentlicher Unterschied': 'Quelloffener Desktop-Chat mit MCP und lokalem API-Server',
          },
          {
            App: '[GPT4All](/de/power-local-llm/gpt4all-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffene Desktop-App mit lokalem Dokumenten-Chat',
          },
          {
            App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / proprietär',
            'Wesentlicher Unterschied': 'Modell-Runner und lokaler Server; optionales Backend für Ultimate',
          },
        ],
        note: 'Details zu Wettbewerbern ändern sich häufig; prüfen Sie aktuellen Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Gibt es eine günstigere SpiritBox-Edition?',
            a: 'Ja. Laut Editionsvergleich des Entwicklers kostet Basic ab 0 $ (Preis frei wählbar) und Pro einmalig 49 $ USD; Pro ergänzt optionale gesprochene Antworten mit Piper und braucht LM Studio sowie einen Docker-Stack mit zwei Diensten. Keine von beiden ist Gegenstand dieser Rezension.',
          },
          {
            q: 'Kann ich eine Rückerstattung erhalten?',
            a: 'Die Angebotsseite nennt keine eigene Rückerstattungsregel. Laut den Käuferrichtlinien laufen Erstattungsanfragen über die Gumroad-Bestellung und die beim Kauf angezeigten Bedingungen; lesen Sie diese vor der Zahlung.',
          },
          {
            q: 'Darf ich es kommerziell nutzen oder weiterverkaufen?',
            a: 'Die Käuferrichtlinien erlauben persönliche Anpassungen und Fehlersuche, doch kommerzielle Weitergabe, Weiterverkauf, White-Label-Einsatz oder die Darstellung von SpiritBox als eigenes Produkt erfordern eine gesonderte schriftliche Genehmigung.',
          },
          {
            q: 'Wie prüfe ich, ob mein Download unversehrt ist?',
            a: 'Vergleichen Sie vor dem Öffnen des Archivs die SHA-256-Prüfsumme von SpiritBox_Ultimate_v1.12.14_R7.14-rc1_Windows.zip (82.739.959 Byte) mit dem Wert auf der Release-Nachweis-Seite.',
          },
          {
            q: 'Ist diese Rezension gesponsert?',
            a: 'Der Entwickler bat ausschließlich um unbezahlte redaktionelle Aufnahme, und diese Seite enthält keinen Affiliate-Link.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'SpiritBox Ultimate R7 ist ein eng gefasstes, offen mit Einschränkungen versehenes Early-Access-Angebot für technisch versierte Windows-Nutzer, die eine mitgelieferte lokale Engine mit Guides, gespeicherten Chats und gesprochenen Antworten ausprobieren möchten, wahlweise zusammen mit LM Studio. Wägen Sie das gegen die Voraussetzungen Docker und WSL2, die von den Release-Nachweisen nicht abgedeckten Punkte und das Fehlen eigener Tests hier ab. Wer nur gespeicherte Chats und Prompt-Voreinstellungen braucht, kann bei [LM Studio](/de/power-local-llm/lm-studio-review) bleiben, und wer einen fertig gepackten Offline-Assistenten sucht, kann [FriedrichAI](/de/power-local-llm/friedrichai-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[SpiritBox Ultimate – Angebot](https://spiritbox.ca/ultimate.html) — Preis, Version, Umfang und Testgrenzen von R7.',
          '[Ultimate-Einrichtungs-Checkliste](https://spiritbox.ca/lm-studio-ultimate-checklist.html) — Schritte, Anforderungen und Prüfstatus.',
          '[R7-Release-Nachweise](https://spiritbox.ca/release-status.html) — Versionsbezeichnung, Archiv, Prüfsumme sowie geprüfte und ungeprüfte Punkte.',
          '[Anforderungen](https://spiritbox.ca/requirements.html) — Hinweise zu Betriebssystem, Containern, Engine und Hardware je Edition.',
          '[Datenschutz](https://spiritbox.ca/privacy.html) und [Käuferrichtlinien](https://spiritbox.ca/buyer-policies.html) — Datenfluss, Rückerstattung, Lizenz und Support.',
          '[SpiritBox-Editionen](https://spiritbox.ca/products.html) — Editionsvergleich, Preise und vom Entwickler berichtete Checklisten-Ergebnisse.',
          '[SpiritBox Ultimate auf Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo) — Kaufpreis in USD.',
          'Kommentar des Entwicklers — von Ryan Lucas im Oktober 2026 per E-Mail übermittelt.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — der optionale Modell-Runner und lokale Server, mit dem sich SpiritBox Ultimate verbinden kann.',
          '[Jan-Rezension](/de/power-local-llm/jan-review) — eine kostenlose, quelloffene Desktop-Chat-App.',
          '[GPT4All-Rezension](/de/power-local-llm/gpt4all-review) — eine MIT-lizenzierte Desktop-App mit Dokumenten-Chat.',
          '[FriedrichAI-Rezension](/de/power-local-llm/friedrichai-review) — ein einmalig gekaufter Offline-Assistent für Windows auf Steam.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-16',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/spiritbox-ultimate-review-hero-es.webp',
    title: 'Análisis de SpiritBox Ultimate: app de IA local en Early Access para Windows',
    seoTitle: 'Análisis de SpiritBox Ultimate: Early Access R7 en Windows',
    intro: 'SpiritBox Ultimate es una aplicación independiente para Windows que reúne conversaciones basadas en Guides, chats guardados y respuestas habladas para quienes ejecutan IA local. Este análisis se centra en la oferta actual, SpiritBox Ultimate 1.12.14 / R7.14-rc1, un paquete en Early Access para Windows que requiere Docker Desktop con WSL2; su motor incluido spiritbox-llm es el backend de chat principal y LM Studio es opcional. Se basa en la [página de la oferta Ultimate](https://spiritbox.ca/ultimate.html), los [requisitos](https://spiritbox.ca/requirements.html) y las [pruebas de la versión](https://spiritbox.ca/release-status.html) del desarrollador, además de un comentario del desarrollador, Ryan Lucas. PromptQuorum no ha instalado ni probado el software.',
    metaDescription: 'Análisis de SpiritBox Ultimate: app Early Access para Windows con Guides, chats guardados y voz. Motor propio, LM Studio opcional; límites de pruebas.',
    twitterDescription: 'Análisis de SpiritBox Ultimate R7: app en Early Access para Windows con Guides, chats guardados y respuestas habladas. Motor propio, LM Studio opcional; requiere Docker.',
    audience: 'Usuarios técnicos de Windows que quieren saber exactamente qué cubre la oferta SpiritBox Ultimate R7, qué requiere y qué no se ha verificado.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de SpiritBox Ultimate',
    targetKeywords: [
      'análisis spiritbox ultimate',
      'spiritbox ultimate lm studio',
      'spiritbox ultimate r7',
      'spiritbox early access windows',
      'lm studio respuestas habladas',
      'lm studio interfaz docker',
      'spiritbox vs lm studio',
    ],
    current_models_mentioned: [
      'GPT-OSS 20B',
      'Qwen3-14B',
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'Docker Desktop',
      'WSL2',
    ],
    leadAnswerBlock: '**SpiritBox Ultimate 1.12.14 / R7.14-rc1 es una app en Early Access para Windows que reúne Guides, chats guardados y respuestas habladas con un motor incluido; LM Studio es opcional.** Requiere Docker Desktop, y según el desarrollador un pago real y una instalación limpia de Docker no están cubiertos.',
    quickAnswerTop: {
      es: {
        question: '¿Es SpiritBox Ultimate una estación de trabajo de IA local completa?',
        answer: 'No, no tal como se ofrece hoy. La página de requisitos del desarrollador la llama «Limited core release», y las funciones de una estación de trabajo completa y otras configuraciones de hardware siguen sin cualificar.',
        bullets: [
          'Solo Windows 10 u 11; no se incluye soporte para macOS, Linux, solo CPU, GPU AMD ni GPU Intel.',
          'El soporte por correo es de mejor esfuerzo durante el Early Access, sin tiempo de respuesta garantizado.',
          'La lista de comprobación empieza con el perfil Minimal documentado, extraído en una carpeta nueva y vacía.',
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
        label: '¿Qué es SpiritBox Ultimate?',
        anchor: 'what-is-spiritbox-ultimate',
      },
      {
        label: 'Cómo obtenerla',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos y puesta en marcha',
        anchor: 'requirements-setup',
      },
      {
        label: 'Qué incluye y qué excluye el paquete',
        anchor: 'package-scope',
      },
      {
        label: 'Privacidad y flujo de datos',
        anchor: 'privacy',
      },
      {
        label: 'Estado de las pruebas y límites',
        anchor: 'testing-status',
      },
      {
        label: 'La voz del creador',
        anchor: 'from-the-maker',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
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
            text: 'SpiritBox Ultimate es una aplicación independiente para Windows, ahora en Early Access, que trae su propio motor de chat y puede conectarse de forma opcional a LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas la aplicación y aportas los modelos; SpiritBox Ultimate ofrece la interfaz, el motor incluido spiritbox-llm y la configuración basada en Docker, y su desarrollador dice con claridad qué partes aún no se han probado.',
          },
        ],
        items: [
          'Precio y licencia: $199 USD de pago único a través de Gumroad; la compra otorga el uso de la edición entregada bajo la licencia incluida.',
          'Requisitos: Docker Desktop con WSL2 y contenedores Linux; un modelo y servidor de LM Studio es opcional.',
          'Paquete: un zip para Windows con la aplicación, scripts de instalación y guías (QUICK_START.md, UPDATING.md, LMSTUDIO_FIRST.md); los modelos van aparte.',
          'Desarrollador: Ryan Lucas, de Alberta (Canadá), que describe la versión como dirigida a usuarios técnicos de Windows.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en la página de la oferta Ultimate, la lista de comprobación de configuración, los requisitos, las pruebas de la versión y las páginas de privacidad y políticas del desarrollador, además de un comentario del desarrollador. PromptQuorum no ha instalado ni probado SpiritBox Ultimate.',
          },
        ],
      },
      overview: {
        id: 'what-is-spiritbox-ultimate',
        title: '¿Qué es SpiritBox Ultimate?',
        content: [
          '**SpiritBox Ultimate es una aplicación independiente para Windows que reúne conversaciones basadas en Guides, chats guardados y respuestas habladas en una sola interfaz; su motor incluido spiritbox-llm es el backend principal, y un modelo y servidor de LM Studio que ya uses es opcional.**',
          'En SpiritBox, un Guide es un conjunto reutilizable de instrucciones de conversación, como se describe en la [página de la oferta Ultimate](https://spiritbox.ca/ultimate.html). La [comparación de ediciones](https://spiritbox.ca/products.html) del desarrollador presenta Basic como chat local gratuito con guides personalizados, Pro como voz natural y conversaciones enfocadas, y Ultimate como la estación de trabajo de IA local más amplia; este análisis cubre solo Ultimate.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerla',
        content: [
          '**SpiritBox Ultimate R7 es una descarga para Windows que se vende una sola vez por $199 USD a través de Gumroad.**',
        ],
        columns: [
          'Elemento',
          'Dónde obtenerla',
        ],
        rows: [
          {
            Elemento: 'Compra',
            'Dónde obtenerla': '[Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo), $199 USD',
          },
          {
            Elemento: 'Sitio web',
            'Dónde obtenerla': '[Página de SpiritBox Ultimate](https://spiritbox.ca/ultimate.html)',
          },
          {
            Elemento: 'Lista del comprador',
            'Dónde obtenerla': '[Lista de comprobación de configuración](https://spiritbox.ca/lm-studio-ultimate-checklist.html)',
          },
          {
            Elemento: 'Pruebas de la versión',
            'Dónde obtenerla': '[Pruebas de la versión R7](https://spiritbox.ca/release-status.html)',
          },
          {
            Elemento: 'Política de privacidad',
            'Dónde obtenerla': '[Página de privacidad de SpiritBox](https://spiritbox.ca/privacy.html)',
          },
          {
            Elemento: 'Condiciones de compra',
            'Dónde obtenerla': '[Políticas del comprador](https://spiritbox.ca/buyer-policies.html)',
          },
          {
            Elemento: 'Otras ediciones',
            'Dónde obtenerla': '[Comparación de ediciones](https://spiritbox.ca/products.html)',
          },
        ],
        note: 'Versión: SpiritBox Ultimate 1.12.14 / R7.14-rc1 (Early Access para Windows, zip de 82.739.959 bytes), según la página de pruebas de la versión del desarrollador, que no indica fecha de lanzamiento. La instalación consiste en extraer un archivo zip y seguir los scripts y guías incluidos; las fuentes no describen un asistente de instalación y se requiere un entorno de nivel desarrollador (Docker Desktop, WSL2). El soporte por correo es de mejor esfuerzo durante el Early Access, sin tiempo de respuesta, disponibilidad ni éxito de instalación garantizados.',
      },
      requirements: {
        id: 'requirements-setup',
        title: 'Requisitos y puesta en marcha',
        content: [
          '**R7 requiere Windows 10 u 11 y Docker Desktop con Compose, WSL2 y contenedores Linux; el motor incluido spiritbox-llm es el principal, LM Studio es opcional, y macOS y Linux no están cualificados.**',
          'El hardware no está fijado. La versión no establece un mínimo general de RAM o VRAM; lo que sirve depende del modelo elegido, la longitud de contexto y otras cargas en ejecución, y no se incluye soporte para solo CPU, GPU AMD ni GPU Intel. Los modelos se descargan aparte. Hace falta internet para las descargas iniciales y las integraciones opcionales, pero el uso local básico no necesita una cuenta en la nube de SpiritBox.',
          'Los pasos siguientes siguen la lista de comprobación y las notas de actualización del desarrollador; PromptQuorum no los ha ejecutado.',
        ],
        numberedItems: [
          {
            title: 'Instala o revisa Docker Desktop',
            whyItMatters: 'La ruta documentada requiere WSL2 y contenedores Linux; consulta las [instrucciones de Docker para Windows](https://docs.docker.com/desktop/setup/install/windows-install/).',
          },
          {
            title: 'Haz una copia de seguridad y extrae en una carpeta nueva y vacía',
            whyItMatters: 'Para una instalación existente, la página de la oferta indica leer UPDATING.md, extraer la versión nueva en una carpeta nueva, no ejecutar una segunda instalación con los mismos nombres de contenedor, hacer copia de tus datos y no borrar los volúmenes de Docker.',
          },
          {
            title: 'Empieza con el perfil Minimal y QUICK_START.md',
            whyItMatters: 'Las instalaciones nuevas siguen el QUICK_START.md del paquete, que empieza con el perfil Minimal.',
          },
          {
            title: 'Opcional: comprueba que el modelo funciona en el chat de LM Studio',
            whyItMatters: 'Para la ruta con LM Studio, inicia su servidor desde la pestaña Developer y anota el identificador del modelo y la dirección del servidor; consulta la [documentación del servidor de LM Studio](https://lmstudio.ai/docs/developer/core/server). Que el chat funcione no demuestra que SpiritBox pueda llegar al servidor.',
          },
          {
            title: 'Opcional: sigue LMSTUDIO_FIRST.md',
            whyItMatters: 'La guía del propio paquete cubre los pasos de conexión para la ruta con LM Studio.',
          },
        ],
      },
      scope: {
        id: 'package-scope',
        title: 'Qué incluye y qué excluye el paquete',
        content: [
          '**La descarga R7 es un zip para Windows con conversaciones basadas en Guides, chats guardados, respuestas habladas locales con Piper y el motor incluido spiritbox-llm, junto con scripts de instalación y guías.**',
        ],
        items: [
          '**Modelos.** No incluidos; los archivos de modelo se suministran aparte y deben ajustarse a tu hardware.',
          '**Paquetes de flujos de trabajo.** ComfyUI y n8n requieren configuración aparte y no se entregan como un paquete probado; las funciones completas de recuperación o grafo, el entrenamiento de VoiceLab y los flujos en vivo con Telegram o n8n también requieren configuración aparte.',
          '**Servicios opcionales.** F5 requiere configuración aparte, se excluyen las voces personales y los archivos de referencia, y el vídeo no está cualificado.',
          '**Descripciones que se evitan.** A petición del desarrollador, este análisis no describe la descarga como una estación de trabajo de IA multiservicio cualificada, un sistema probado de orquestación de GPU ni un paquete RAG o de automatización listo para usar; las pruebas de la versión no respaldan esas descripciones.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y flujo de datos',
        content: [
          '**La página de privacidad dice que SpiritBox está diseñado para mantener la inferencia básica, las conversaciones, los archivos de proyecto y las bases de datos en sistemas que controlas, y que las ubicaciones reales de los datos deben documentarse en el paquete final cualificado.**',
          'Las funciones opcionales pueden enviar datos a terceros cuando se configuran o se usan: la página menciona la obtención de modelos, la búsqueda web, Telegram, las actualizaciones de software, las API externas, el pago, el correo electrónico y las herramientas de soporte. La política se presenta como un borrador en lenguaje sencillo, no trata la telemetría y no nombra a ningún responsable del tratamiento más allá del crédito del sitio a Ryan Lucas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red; quien maneje datos confidenciales debería probar con las integraciones opcionales desactivadas.',
          },
        ],
      },
      testing: {
        id: 'testing-status',
        title: 'Estado de las pruebas y límites',
        content: [
          '**Las pruebas de la versión R7.14-rc1 del desarrollador indican que un pago real, una instalación limpia de Docker, la generación de voz nueva y un servicio de automatización en vivo no están cubiertos, y PromptQuorum tampoco lo ha probado.**',
        ],
        items: [
          '**Verificado (según el desarrollador).** La página de pruebas de la versión indica que la descarga del vendedor en Gumroad coincidió con la suma de comprobación de la versión y que una actualización aislada en Windows desde la 1.12.12, con reversión, restauró los 600 archivos originales.',
          '**Comprobaciones en el navegador (según el desarrollador).** Las comprobaciones sin conexión confirmaron la reproducción de voz guardada tras recargar, un error claro cuando falta el audio y la reproducción correcta una vez restaurado el archivo; Proposal, Checklist y Repurpose ahora mantienen visible una solicitud pendiente tras recargar.',
          '**Listas de comprobación anteriores (según el desarrollador).** La comparación de ediciones del desarrollador indica que la lista con el Qwen3-14B incluido se superó en R7.6 y que el resumen opcional con GPT-OSS 20B en LM Studio y la persistencia tras reiniciar se superaron en R7.7.',
          '**No cubierto.** Un pago real, una instalación limpia de Docker, la generación de voz nueva y un servicio de automatización en vivo.',
          '**Sin cualificar.** Las funciones de estación de trabajo completa, las integraciones Full opcionales, el vídeo, la recuperación de documentos, ComfyUI y las configuraciones con solo CPU, GPU AMD, GPU Intel, macOS y Linux.',
          '**No indicado.** Las fuentes no dan fechas de lanzamiento ni mencionan la firma de código ni el comportamiento de SmartScreen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La lista de comprobación del desarrollador indica que no es una certificación de instalación ni una prueba de que tu hardware y tu configuración de modelo vayan a funcionar.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La voz del creador',
        content: [
          'Ryan Lucas, desarrollador de SpiritBox, aportó el siguiente comentario para este análisis en octubre de 2026, cuando la oferta vigente era la versión R6. Se presenta como palabras del propio desarrollador, no como valoración editorial independiente de PromptQuorum:',
          '"La idea de SpiritBox Ultimate es reunir en una sola interfaz las conversaciones basadas en Guides, los chats guardados y las respuestas habladas para quienes ejecutan IA local. La versión actual en Early Access está dirigida a usuarios de Windows que ya utilizan LM Studio y se sienten cómodos con Docker. La prioridad inmediata es lograr que esa experiencia básica sea fiable y documentar con claridad lo que se ha verificado y lo que no."',
        ],
        note: '— Ryan Lucas, desarrollador',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios técnicos de Windows que se manejan con Docker, con o sin una configuración previa de LM Studio.**',
          '**Compradores que quieren probar toda la combinación antes de depender de ella.**',
          '**Quien use Mac o Linux, o quiera un instalador listo, debería mirar las alternativas de abajo.**',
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
            App: '[FriedrichAI](/es/power-local-llm/friedrichai-review)',
            Plataformas: 'Windows',
            'Precio / licencia': '$9.99 USD / propietaria',
            'Diferencia clave': 'Asistente offline con motor propio, a la venta en Steam',
          },
          {
            App: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0 (variante)',
            'Diferencia clave': 'Chat de escritorio de código abierto con MCP y servidor de API local',
          },
          {
            App: '[GPT4All](/es/power-local-llm/gpt4all-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de escritorio de código abierto con chat de documentos local',
          },
          {
            App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / propietaria',
            'Diferencia clave': 'Ejecutor de modelos y servidor local; backend opcional de Ultimate',
          },
        ],
        note: 'Los detalles de los competidores cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Hay una edición de SpiritBox más barata?',
            a: 'Sí. Según la comparación de ediciones del desarrollador, Basic cuesta desde $0 (el precio lo eliges tú) y Pro $49 USD de pago único; Pro añade respuestas habladas opcionales con Piper y necesita LM Studio y una pila de Docker de dos servicios. Ninguna de las dos se trata en este análisis.',
          },
          {
            q: '¿Puedo pedir un reembolso?',
            a: 'La página de la oferta no indica una política de reembolso propia. Las políticas del comprador dicen que las solicitudes se tramitan a través del pedido de Gumroad y las condiciones que se muestran al comprar, así que léelas antes de pagar.',
          },
          {
            q: '¿Puedo usarlo comercialmente o revenderlo?',
            a: 'Las políticas del comprador permiten la modificación personal y la resolución de problemas, pero la redistribución comercial, la reventa, el despliegue de marca blanca o presentar SpiritBox como producto propio requieren un permiso escrito aparte.',
          },
          {
            q: '¿Cómo compruebo que mi descarga está íntegra?',
            a: 'Compara la suma de comprobación SHA-256 de SpiritBox_Ultimate_v1.12.14_R7.14-rc1_Windows.zip (82.739.959 bytes) con el valor de la página de pruebas de la versión antes de abrir el archivo.',
          },
          {
            q: '¿Es este análisis patrocinado?',
            a: 'El desarrollador pidió únicamente una inclusión editorial sin pago, y esta página no contiene ningún enlace de afiliado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'SpiritBox Ultimate R7 es una oferta en Early Access de alcance acotado y con reservas declaradas abiertamente, pensada para usuarios técnicos de Windows que quieran probar un motor local incluido con Guides, chats guardados y respuestas habladas, de forma opcional junto a LM Studio. Sopesa eso frente a los requisitos de Docker y WSL2, lo que las pruebas de la versión no cubren y la ausencia de pruebas propias aquí. Quien solo necesite chats guardados y preajustes de prompts puede quedarse con [LM Studio](/es/power-local-llm/lm-studio-review), y quien quiera un asistente sin conexión ya empaquetado puede comparar [FriedrichAI](/es/power-local-llm/friedrichai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Oferta de SpiritBox Ultimate](https://spiritbox.ca/ultimate.html) — precio, versión, alcance y límites de pruebas de R7.',
          '[Lista de comprobación de configuración de Ultimate](https://spiritbox.ca/lm-studio-ultimate-checklist.html) — pasos, requisitos y estado de verificación.',
          '[Pruebas de la versión R7](https://spiritbox.ca/release-status.html) — etiqueta de versión, archivo, suma de comprobación y puntos verificados y sin verificar.',
          '[Requisitos](https://spiritbox.ca/requirements.html) — notas de sistema operativo, contenedores, motor y hardware por edición.',
          '[Privacidad](https://spiritbox.ca/privacy.html) y [políticas del comprador](https://spiritbox.ca/buyer-policies.html) — flujo de datos, reembolso, licencia y soporte.',
          '[Ediciones de SpiritBox](https://spiritbox.ca/products.html) — comparación de ediciones, precios y resultados de listas de comprobación informados por el desarrollador.',
          '[SpiritBox Ultimate en Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo) — precio de pago en USD.',
          'Comentario del creador — enviado por Ryan Lucas por correo electrónico en octubre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LM Studio](/es/power-local-llm/lm-studio-review) — el ejecutor de modelos y servidor local opcional al que SpiritBox Ultimate puede conectarse.',
          '[Análisis de Jan](/es/power-local-llm/jan-review) — una app de chat de escritorio gratuita y de código abierto.',
          '[Análisis de GPT4All](/es/power-local-llm/gpt4all-review) — una app de escritorio con licencia MIT y chat de documentos.',
          '[Análisis de FriedrichAI](/es/power-local-llm/friedrichai-review) — un asistente offline para Windows que se compra una vez en Steam.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-16',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/spiritbox-ultimate-review-hero-fr.webp',
    title: 'Avis SpiritBox Ultimate : application d\'IA locale en accès anticipé sous Windows',
    seoTitle: 'Avis SpiritBox Ultimate : accès anticipé R7 sous Windows',
    intro: 'SpiritBox Ultimate est une application Windows autonome qui réunit des conversations par Guides, des discussions enregistrées et des réponses parlées pour les personnes qui font tourner une IA locale. Cet avis porte sur l\'offre actuelle, SpiritBox Ultimate 1.12.14 / R7.14-rc1, un paquet en accès anticipé pour Windows qui exige Docker Desktop avec WSL2 ; son moteur intégré spiritbox-llm est le backend de chat principal et LM Studio est facultatif. Il s\'appuie sur la [page de l\'offre Ultimate](https://spiritbox.ca/ultimate.html), les [prérequis](https://spiritbox.ca/requirements.html) et les [preuves de version](https://spiritbox.ca/release-status.html) du développeur, ainsi que sur un commentaire du développeur, Ryan Lucas. PromptQuorum n\'a ni installé ni testé le logiciel.',
    metaDescription: 'Avis SpiritBox Ultimate : app Windows en accès anticipé avec Guides, discussions enregistrées et voix. Moteur intégré, LM Studio facultatif ; limites.',
    twitterDescription: 'Avis SpiritBox Ultimate R7 : application Windows en accès anticipé avec Guides, discussions enregistrées et réponses parlées. Moteur intégré, LM Studio facultatif ; Docker requis.',
    audience: 'Utilisateurs Windows techniques qui veulent savoir précisément ce que couvre l\'offre SpiritBox Ultimate R7, ce qu\'elle exige et ce qui n\'a pas été vérifié.',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis SpiritBox Ultimate',
    targetKeywords: [
      'avis spiritbox ultimate',
      'spiritbox ultimate lm studio',
      'spiritbox ultimate r7',
      'spiritbox early access windows',
      'lm studio réponses parlées',
      'lm studio interface docker',
      'spiritbox vs lm studio',
    ],
    current_models_mentioned: [
      'GPT-OSS 20B',
      'Qwen3-14B',
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'Docker Desktop',
      'WSL2',
    ],
    leadAnswerBlock: '**SpiritBox Ultimate 1.12.14 / R7.14-rc1 est une app Windows en accès anticipé qui réunit Guides, discussions enregistrées et réponses parlées sur un moteur intégré ; LM Studio est facultatif.** Elle exige Docker Desktop, et selon le développeur, un paiement réel et une installation Docker propre ne sont pas couverts.',
    quickAnswerTop: {
      fr: {
        question: 'SpiritBox Ultimate est-il une station de travail IA locale complète ?',
        answer: 'Non, pas dans sa forme de téléchargement actuelle. La page des prérequis du développeur la qualifie de « Limited core release », et les fonctions d\'une station de travail complète ainsi que d\'autres configurations matérielles restent non qualifiées.',
        bullets: [
          'Windows 10 ou 11 uniquement ; le support de macOS, Linux, du CPU seul, des GPU AMD et des GPU Intel n\'est pas inclus.',
          'Le support par e-mail est assuré au mieux pendant l\'accès anticipé, sans délai de réponse garanti.',
          'La liste de contrôle commence par le profil Minimal documenté, extrait dans un dossier neuf et vide.',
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
        label: 'Qu\'est-ce que SpiritBox Ultimate ?',
        anchor: 'what-is-spiritbox-ultimate',
      },
      {
        label: 'Où l\'obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise et mise en place',
        anchor: 'requirements-setup',
      },
      {
        label: 'Ce que le paquet inclut et exclut',
        anchor: 'package-scope',
      },
      {
        label: 'Confidentialité et flux de données',
        anchor: 'privacy',
      },
      {
        label: 'État des tests et limites',
        anchor: 'testing-status',
      },
      {
        label: 'Le mot du développeur',
        anchor: 'from-the-maker',
      },
      {
        label: 'À qui il convient',
        anchor: 'who-should-use',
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
        label: 'Lectures complémentaires',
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
            text: 'SpiritBox Ultimate est une application Windows autonome, actuellement en accès anticipé, qui embarque son propre moteur de chat et peut se connecter en option à LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez l\'application et fournissez les modèles ; SpiritBox Ultimate apporte l\'interface, le moteur intégré spiritbox-llm et la mise en place fondée sur Docker, et son développeur dit clairement quelles parties n\'ont pas encore été testées.',
          },
        ],
        items: [
          'Prix et licence : $199 USD en achat unique via Gumroad ; l\'achat donne le droit d\'utiliser l\'édition livrée selon la licence incluse.',
          'Prérequis : Docker Desktop avec WSL2 et conteneurs Linux ; un modèle et un serveur LM Studio sont facultatifs.',
          'Paquet : un zip Windows avec l\'application, des scripts d\'installation et des guides (QUICK_START.md, UPDATING.md, LMSTUDIO_FIRST.md) ; les modèles sont séparés.',
          'Développeur : Ryan Lucas, de l\'Alberta (Canada), qui présente cette version comme destinée aux utilisateurs Windows avertis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur la page de l\'offre Ultimate, la liste de contrôle de mise en place, les prérequis, les preuves de version ainsi que les pages de confidentialité et de conditions du développeur, et sur un commentaire du développeur. PromptQuorum n\'a ni installé ni testé SpiritBox Ultimate.',
          },
        ],
      },
      overview: {
        id: 'what-is-spiritbox-ultimate',
        title: 'Qu\'est-ce que SpiritBox Ultimate ?',
        content: [
          '**SpiritBox Ultimate est une application Windows autonome qui réunit conversations par Guides, discussions enregistrées et réponses parlées dans une seule interface ; son moteur intégré spiritbox-llm est le backend principal, et un modèle et un serveur LM Studio que vous utilisez déjà sont facultatifs.**',
          'Dans SpiritBox, un Guide est un ensemble réutilisable d\'instructions de conversation, comme le décrit la [page de l\'offre Ultimate](https://spiritbox.ca/ultimate.html). La [comparaison des éditions](https://spiritbox.ca/products.html) du développeur présente Basic comme un chat local gratuit avec des guides personnalisés, Pro comme une voix naturelle et des conversations ciblées, et Ultimate comme la station de travail d\'IA locale étendue ; cet avis ne couvre qu\'Ultimate.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l\'obtenir',
        content: [
          '**SpiritBox Ultimate R7 est un téléchargement Windows vendu en une seule fois $199 USD via Gumroad.**',
        ],
        columns: [
          'Élément',
          'Où l\'obtenir',
        ],
        rows: [
          {
            'Élément': 'Achat',
            'Où l\'obtenir': '[Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo), $199 USD',
          },
          {
            'Élément': 'Site web',
            'Où l\'obtenir': '[Page de SpiritBox Ultimate](https://spiritbox.ca/ultimate.html)',
          },
          {
            'Élément': 'Liste de l\'acheteur',
            'Où l\'obtenir': '[Liste de contrôle de mise en place](https://spiritbox.ca/lm-studio-ultimate-checklist.html)',
          },
          {
            'Élément': 'Preuves de version',
            'Où l\'obtenir': '[Preuves de version R7](https://spiritbox.ca/release-status.html)',
          },
          {
            'Élément': 'Politique de confidentialité',
            'Où l\'obtenir': '[Page de confidentialité de SpiritBox](https://spiritbox.ca/privacy.html)',
          },
          {
            'Élément': 'Conditions d\'achat',
            'Où l\'obtenir': '[Politiques acheteur](https://spiritbox.ca/buyer-policies.html)',
          },
          {
            'Élément': 'Autres éditions',
            'Où l\'obtenir': '[Comparatif des éditions](https://spiritbox.ca/products.html)',
          },
        ],
        note: 'Version : SpiritBox Ultimate 1.12.14 / R7.14-rc1 (accès anticipé Windows, zip de 82 739 959 octets), d\'après la page de preuves de version du développeur, qui n\'indique pas de date de publication. La mise en place consiste à extraire une archive zip et à suivre les scripts et guides inclus ; les sources ne décrivent aucun assistant d\'installation et un environnement de niveau développeur (Docker Desktop, WSL2) est requis. Le support par e-mail est au mieux pendant l\'accès anticipé, sans délai de réponse, disponibilité ni réussite d\'installation garantis.',
      },
      requirements: {
        id: 'requirements-setup',
        title: 'Configuration requise et mise en place',
        content: [
          '**R7 exige Windows 10 ou 11 et Docker Desktop avec Compose, WSL2 et conteneurs Linux ; le moteur intégré spiritbox-llm est principal, LM Studio est facultatif, et macOS et Linux ne sont pas qualifiés.**',
          'Le matériel n\'est pas fixé. La version n\'établit pas de minimum général de RAM ou de VRAM ; ce qui convient dépend du modèle choisi, de la longueur de contexte et des autres charges en cours, et le support du CPU seul, des GPU AMD et des GPU Intel n\'est pas inclus. Les modèles se téléchargent séparément. Internet est nécessaire pour les téléchargements initiaux et les intégrations facultatives, mais l\'usage local de base n\'exige aucun compte cloud SpiritBox.',
          'Les étapes ci-dessous suivent la liste de contrôle et les notes de mise à jour du développeur ; PromptQuorum ne les a pas exécutées.',
        ],
        numberedItems: [
          {
            title: 'Installez ou vérifiez Docker Desktop',
            whyItMatters: 'La voie documentée exige WSL2 et des conteneurs Linux ; voir les [instructions Docker pour Windows](https://docs.docker.com/desktop/setup/install/windows-install/).',
          },
          {
            title: 'Sauvegardez, puis extrayez dans un dossier neuf et vide',
            whyItMatters: 'Pour une installation existante, la page de l\'offre indique de lire UPDATING.md, d\'extraire la nouvelle version dans un nouveau dossier, de ne jamais lancer une seconde installation avec les mêmes noms de conteneurs, de sauvegarder vos données et de ne pas supprimer les volumes Docker.',
          },
          {
            title: 'Commencez par le profil Minimal et QUICK_START.md',
            whyItMatters: 'Les nouvelles installations suivent le fichier QUICK_START.md du paquet, qui commence par le profil Minimal.',
          },
          {
            title: 'Facultatif : vérifiez que le modèle fonctionne dans le chat de LM Studio',
            whyItMatters: 'Pour la voie LM Studio, démarrez son serveur depuis l\'onglet Developer et notez l\'identifiant du modèle et l\'adresse du serveur ; voir la [documentation du serveur LM Studio](https://lmstudio.ai/docs/developer/core/server). Un chat qui fonctionne ne prouve pas que SpiritBox peut joindre le serveur.',
          },
          {
            title: 'Facultatif : suivez LMSTUDIO_FIRST.md',
            whyItMatters: 'Le guide du paquet décrit les étapes de connexion pour la voie LM Studio.',
          },
        ],
      },
      scope: {
        id: 'package-scope',
        title: 'Ce que le paquet inclut et exclut',
        content: [
          '**Le téléchargement R7 est un zip Windows couvrant les conversations par Guides, les discussions enregistrées, les réponses parlées locales avec Piper et le moteur intégré spiritbox-llm, avec des scripts d\'installation et des guides.**',
        ],
        items: [
          '**Modèles.** Non inclus ; les fichiers de modèle sont fournis séparément et doivent convenir à votre matériel.',
          '**Ensembles de workflows.** ComfyUI et n8n demandent une mise en place séparée et ne sont pas fournis comme ensemble testé ; les fonctions complètes de recherche ou de graphe, l\'entraînement VoiceLab et les workflows en direct avec Telegram ou n8n demandent aussi une configuration séparée.',
          '**Services facultatifs.** F5 demande une mise en place séparée, les voix personnelles et les fichiers de référence sont exclus, et la vidéo n\'est pas qualifiée.',
          '**Descriptions à éviter.** À la demande du développeur, cet avis ne décrit pas le téléchargement comme une station de travail d\'IA multiservice qualifiée, un système éprouvé d\'orchestration de GPU ni un ensemble RAG ou d\'automatisation prêt à l\'emploi ; les preuves de version n\'étayent pas ces descriptions.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et flux de données',
        content: [
          '**La page de confidentialité indique que SpiritBox est conçu pour garder l\'inférence de base, les conversations, les fichiers de projet et les bases de données sur des systèmes que vous contrôlez, et que les emplacements réels des données doivent être documentés par le paquet final qualifié.**',
          'Des fonctions facultatives peuvent envoyer des données à des tiers lorsqu\'elles sont configurées ou utilisées : la page cite l\'obtention de modèles, la recherche web, Telegram, les mises à jour logicielles, les API externes, le paiement, l\'e-mail et les outils de support. La politique est présentée comme un brouillon en langage clair, ne traite pas de la télémétrie et ne désigne aucun responsable de traitement en dehors de la mention de Ryan Lucas sur le site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du développeur, non des résultats d\'audit. PromptQuorum n\'a pas inspecté le trafic réseau ; quiconque traite des données confidentielles devrait tester avec les intégrations facultatives désactivées.',
          },
        ],
      },
      testing: {
        id: 'testing-status',
        title: 'État des tests et limites',
        content: [
          '**Les preuves de version R7.14-rc1 du développeur indiquent qu\'un paiement réel, une installation Docker propre, la génération de voix nouvelle et un service d\'automatisation en direct ne sont pas couverts, et PromptQuorum ne l\'a pas testé non plus.**',
        ],
        items: [
          '**Vérifié (selon le développeur).** La page de preuves de version indique que le téléchargement du vendeur sur Gumroad correspondait à la somme de contrôle de la version et qu\'une mise à jour isolée sous Windows depuis la 1.12.12, avec retour arrière, a restauré les 600 fichiers d\'origine.',
          '**Contrôles dans le navigateur (selon le développeur).** Des contrôles hors ligne ont confirmé la relecture vocale enregistrée après rechargement, une erreur claire en l\'absence d\'audio et une relecture réussie une fois le fichier restauré ; Proposal, Checklist et Repurpose gardent désormais une demande en attente visible après rechargement.',
          '**Listes de contrôle antérieures (selon le développeur).** La comparaison des éditions du développeur indique que la liste avec le Qwen3-14B intégré a été réussie sur R7.6 et que le résumé facultatif avec GPT-OSS 20B dans LM Studio et la persistance après redémarrage l\'ont été sur R7.7.',
          '**Non couvert.** Un paiement réel, une installation Docker propre, la génération de voix nouvelle et un service d\'automatisation en direct.',
          '**Non qualifié.** Les fonctions de station de travail complète, les intégrations Full facultatives, la vidéo, le rappel de documents, ComfyUI et les configurations avec CPU seul, GPU AMD, GPU Intel, macOS et Linux.',
          '**Non précisé.** Les sources ne donnent pas de dates de publication et ne mentionnent ni la signature du code ni le comportement de SmartScreen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La liste de contrôle du développeur précise qu\'elle n\'est ni une certification d\'installation ni la preuve que votre matériel et votre configuration de modèle fonctionneront.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          'Ryan Lucas, développeur de SpiritBox, a fourni le commentaire suivant pour cet avis en octobre 2026, lorsque l\'offre en cours était la version R6. Il est présenté comme les propres mots du développeur, et non comme une évaluation éditoriale indépendante de PromptQuorum :',
          '« L\'idée de SpiritBox Ultimate est de réunir dans une seule interface les conversations fondées sur des Guides, les discussions enregistrées et les réponses parlées pour les personnes qui font tourner une IA locale. La version actuelle en accès anticipé s\'adresse aux utilisateurs Windows qui utilisent déjà LM Studio et sont à l\'aise avec Docker. La priorité immédiate est de rendre cette expérience de base fiable et de documenter clairement ce qui a été vérifié et ce qui ne l\'a pas été. »',
        ],
        note: '— Ryan Lucas, développeur',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Les utilisateurs Windows techniques à l\'aise avec Docker, avec ou sans configuration LM Studio existante.**',
          '**Acheteurs qui veulent tester l\'ensemble de la combinaison avant de s\'y fier.**',
          '**Les utilisateurs de Mac ou de Linux, ou ceux qui veulent un installateur clé en main, devraient voir les alternatives ci-dessous.**',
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
            Application: '[FriedrichAI](/fr/power-local-llm/friedrichai-review)',
            Plateformes: 'Windows',
            'Prix / licence': '$9.99 USD / propriétaire',
            'Différence clé': 'Assistant hors ligne avec son propre moteur, vendu sur Steam',
          },
          {
            Application: '[Jan](/fr/power-local-llm/jan-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuite / Apache 2.0 (variante)',
            'Différence clé': 'Chat de bureau open source avec MCP et serveur API local',
          },
          {
            Application: '[GPT4All](/fr/power-local-llm/gpt4all-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuite / MIT',
            'Différence clé': 'Application de bureau open source avec chat de documents local',
          },
          {
            Application: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuite / propriétaire',
            'Différence clé': 'Exécuteur de modèles et serveur local ; backend facultatif d\'Ultimate',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque application.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Existe-t-il une édition SpiritBox moins chère ?',
            a: 'Oui. D\'après la comparaison des éditions du développeur, Basic coûte à partir de $0 (prix libre) et Pro $49 USD en achat unique ; Pro ajoute des réponses parlées facultatives avec Piper et exige LM Studio ainsi qu\'une pile Docker de deux services. Aucune des deux n\'est couverte par cet avis.',
          },
          {
            q: 'Puis-je obtenir un remboursement ?',
            a: 'La page de l\'offre n\'indique pas de politique de remboursement propre. Les politiques acheteur précisent que les demandes passent par la commande Gumroad et les conditions affichées à l\'achat ; lisez-les avant de payer.',
          },
          {
            q: 'Puis-je l\'utiliser à des fins commerciales ou le revendre ?',
            a: 'Les politiques acheteur autorisent la modification personnelle et le dépannage, mais la redistribution commerciale, la revente, le déploiement en marque blanche ou la présentation de SpiritBox comme votre propre produit exigent une autorisation écrite distincte.',
          },
          {
            q: 'Comment vérifier que mon téléchargement est intact ?',
            a: 'Comparez la somme de contrôle SHA-256 de SpiritBox_Ultimate_v1.12.14_R7.14-rc1_Windows.zip (82 739 959 octets) avec la valeur de la page de preuves de version avant d\'ouvrir l\'archive.',
          },
          {
            q: 'Cet avis est-il sponsorisé ?',
            a: 'Le développeur a demandé uniquement une inclusion éditoriale non rémunérée, et cette page ne contient aucun lien d\'affiliation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SpiritBox Ultimate R7 est une offre en accès anticipé au périmètre étroit et aux réserves clairement exposées, destinée aux utilisateurs Windows techniques qui veulent essayer un moteur local intégré avec Guides, discussions enregistrées et réponses parlées, éventuellement avec LM Studio. Pesez cela face aux prérequis Docker et WSL2, aux points que les preuves de version ne couvrent pas et à l\'absence de test pratique ici. Ceux qui n\'ont besoin que de discussions enregistrées et de préréglages de prompts peuvent rester sur [LM Studio](/fr/power-local-llm/lm-studio-review), et ceux qui veulent un assistant hors ligne tout prêt peuvent comparer [FriedrichAI](/fr/power-local-llm/friedrichai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Offre SpiritBox Ultimate](https://spiritbox.ca/ultimate.html) — prix, version, périmètre et limites de test de R7.',
          '[Liste de contrôle de mise en place d\'Ultimate](https://spiritbox.ca/lm-studio-ultimate-checklist.html) — étapes, prérequis et état de vérification.',
          '[Preuves de version R7](https://spiritbox.ca/release-status.html) — libellé de version, archive, somme de contrôle et points vérifiés ou non.',
          '[Prérequis](https://spiritbox.ca/requirements.html) — notes sur le système, les conteneurs, le moteur et le matériel par édition.',
          '[Confidentialité](https://spiritbox.ca/privacy.html) et [conditions d\'achat](https://spiritbox.ca/buyer-policies.html) — flux de données, remboursement, licence et support.',
          '[Éditions SpiritBox](https://spiritbox.ca/products.html) — comparaison des éditions, prix et résultats de listes de contrôle rapportés par le développeur.',
          '[SpiritBox Ultimate sur Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo) — prix de paiement en USD.',
          'Commentaire du développeur — transmis par Ryan Lucas par e-mail en octobre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis LM Studio](/fr/power-local-llm/lm-studio-review) — l\'exécuteur de modèles et serveur local facultatif auquel SpiritBox Ultimate peut se connecter.',
          '[Avis Jan](/fr/power-local-llm/jan-review) — une application de chat de bureau gratuite et open source.',
          '[Avis GPT4All](/fr/power-local-llm/gpt4all-review) — une application de bureau sous licence MIT avec chat de documents.',
          '[Avis FriedrichAI](/fr/power-local-llm/friedrichai-review) — un assistant Windows hors ligne acheté une fois sur Steam.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-16',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/spiritbox-ultimate-review-hero-ja.webp',
    title: 'SpiritBox Ultimateレビュー：Windows先行アクセス版のローカルAIアプリ',
    seoTitle: 'SpiritBox Ultimateレビュー：R7先行版',
    intro: 'SpiritBox Ultimateは、ローカルAIを動かす人のために、Guideを軸にした会話、保存したチャット、音声での返答をまとめた独立したWindowsアプリです。本レビューは現在のオファーであるSpiritBox Ultimate 1.12.14 / R7.14-rc1（Docker DesktopとWSL2が必要な、Windows向けの先行アクセス（Early Access）パッケージ）を対象とします。同梱のspiritbox-llmエンジンが主なチャットバックエンドで、LM Studioは任意です。開発者の[Ultimateオファーページ](https://spiritbox.ca/ultimate.html)、[要件](https://spiritbox.ca/requirements.html)、[リリース証跡](https://spiritbox.ca/release-status.html)と、開発者のRyan Lucas氏からのコメントに基づいています。PromptQuorumはこのソフトウェアをインストールも検証もしていません。',
    metaDescription: 'SpiritBox Ultimateレビュー：Guide、保存チャット、音声返答を備えたWindows先行アクセスアプリ。同梱エンジンを搭載、LM Studioは任意。テストの限界を明記。',
    twitterDescription: 'SpiritBox Ultimate R7レビュー：Guide、保存チャット、音声返答を備えたWindows先行アクセスアプリ。同梱エンジン搭載、LM Studioは任意、Docker必須。',
    audience: 'SpiritBox Ultimate R7のオファーが何を含み、何を必要とし、何が未検証なのかを正確に知りたい、技術に明るいWindowsユーザー。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'SpiritBox Ultimate レビュー',
    targetKeywords: [
      'spiritbox ultimate レビュー',
      'spiritbox ultimate lm studio',
      'spiritbox ultimate r7',
      'spiritbox 先行アクセス windows',
      'lm studio 音声返答',
      'lm studio docker インターフェース',
      'spiritbox vs lm studio',
    ],
    current_models_mentioned: [
      'GPT-OSS 20B',
      'Qwen3-14B',
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'Docker Desktop',
      'WSL2',
    ],
    leadAnswerBlock: '**SpiritBox Ultimate 1.12.14 / R7.14-rc1は、Guideを軸にした会話、保存したチャット、音声での返答をまとめたWindows先行アクセスのアプリで、同梱のspiritbox-llmエンジンが主なチャットバックエンド、LM Studioは任意のバックエンドです。** Dockerに慣れた技術志向のWindowsユーザー向けで、開発者のリリース証跡では、有料チェックアウト、クリーンなDockerインストール、新たな音声生成は対象外とされています。',
    quickAnswerTop: {
      ja: {
        question: 'SpiritBox Ultimateは完成したローカルAIワークステーションですか？',
        answer: 'いいえ、現在のダウンロードはそうではありません。開発者の要件ページはこれを「Limited core release」と呼んでおり、フルワークステーション機能やその他のハードウェア構成は未検証のままです。',
        bullets: [
          'Windows 10または11のみ対応で、macOS、Linux、CPUのみ、AMD GPU、Intel GPUのカスタマーサポートは含まれません。',
          '先行アクセス期間中のメールサポートはベストエフォートで、返信時間の保証はありません。',
          'チェックリストは、文書化されたMinimalプロファイルを新しい空のフォルダーに展開するところから始まります。',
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
        label: 'SpiritBox Ultimateとは?',
        anchor: 'what-is-spiritbox-ultimate',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '要件とセットアップ',
        anchor: 'requirements-setup',
      },
      {
        label: 'パッケージに含まれるもの・含まれないもの',
        anchor: 'package-scope',
      },
      {
        label: 'プライバシーとデータの流れ',
        anchor: 'privacy',
      },
      {
        label: 'テストの状況と限界',
        anchor: 'testing-status',
      },
      {
        label: '開発者から',
        anchor: 'from-the-maker',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '競合と代替アプリ',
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
            text: 'SpiritBox Ultimateは、現在先行アクセス中の独立したWindowsアプリで、独自のチャットエンジンを同梱し、LM Studioにも任意で接続できます。',
          },
          {
            type: 'plain-terms',
            text: 'アプリをダウンロードし、モデルは自分で用意します。SpiritBox Ultimateはインターフェース、同梱のspiritbox-llmエンジン、Dockerベースのセットアップを提供し、まだ検証されていない部分は開発者自身が明示しています。',
          },
        ],
        items: [
          '価格とライセンス：Gumroadで一度きりの$199 USD。購入すると、同梱のライセンスに基づいて提供された版を利用できます。',
          '前提条件：WSL2とLinuxコンテナ対応のDocker Desktop。LM Studioのモデルとサーバーは任意です。',
          'パッケージ：アプリ、セットアップスクリプト、ガイド（QUICK_START.md、UPDATING.md、LMSTUDIO_FIRST.md）を収めたWindows用zip。モデルは別途です。',
          '開発者：カナダ・アルバータ州のRyan Lucas氏。技術志向のWindowsユーザー向けのリリースだと説明しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、開発者のUltimateオファーページ、セットアップチェックリスト、要件、リリース証跡、プライバシーおよびポリシーのページと、開発者からのコメントに基づいています。PromptQuorumはSpiritBox Ultimateをインストールも検証もしていません。',
          },
        ],
      },
      overview: {
        id: 'what-is-spiritbox-ultimate',
        title: 'SpiritBox Ultimateとは?',
        content: [
          '**SpiritBox Ultimateは、Guideを軸にした会話、保存したチャット、音声での返答をひとつのインターフェースにまとめた独立したWindowsアプリで、同梱のspiritbox-llmエンジンが主なバックエンドです。すでに運用中のLM Studioのモデルとサーバーは任意で使えます。**',
          'SpiritBoxにおけるGuideとは、再利用できる会話指示のまとまりで、開発者の[Ultimateオファーページ](https://spiritbox.ca/ultimate.html)で説明されています。開発者の[エディション比較](https://spiritbox.ca/products.html)では、Basicを独自guide付きの無料ローカルチャット、Proを自然な音声と焦点を絞った会話、Ultimateを拡張的なローカルAIワークステーションと位置づけています。本レビューの対象はUltimateのみです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**SpiritBox Ultimate R7は、Gumroadで$199 USDの買い切りで販売されるWindows向けダウンロードです。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '購入',
            '入手先': '[Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo)、$199 USD',
          },
          {
            '項目': 'ウェブサイト',
            '入手先': '[SpiritBox Ultimateのページ](https://spiritbox.ca/ultimate.html)',
          },
          {
            '項目': '購入者向けチェックリスト',
            '入手先': '[セットアップチェックリスト](https://spiritbox.ca/lm-studio-ultimate-checklist.html)',
          },
          {
            '項目': 'リリース証跡',
            '入手先': '[R7リリース証跡](https://spiritbox.ca/release-status.html)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先': '[SpiritBoxのプライバシーページ](https://spiritbox.ca/privacy.html)',
          },
          {
            '項目': '購入条件',
            '入手先': '[購入者向けポリシー](https://spiritbox.ca/buyer-policies.html)',
          },
          {
            '項目': '他のエディション',
            '入手先': '[エディション比較](https://spiritbox.ca/products.html)',
          },
        ],
        note: 'バージョン：SpiritBox Ultimate 1.12.14 / R7.14-rc1（Windows先行アクセス、82,739,959バイトのzip）。開発者のリリース証跡ページによりますが、同ページに公開日の記載はありません。セットアップはzipアーカイブを展開し、同梱のスクリプトとガイドに従う方式で、情報源にインストーラーの記載はなく、開発者レベルの環境（Docker Desktop、WSL2）が必要です。先行アクセス期間中のメールサポートはベストエフォートで、返信時間、稼働、インストール成功の保証はありません。',
      },
      requirements: {
        id: 'requirements-setup',
        title: '要件とセットアップ',
        content: [
          '**R7にはWindows 10または11と、Compose、WSL2、Linuxコンテナ対応のDocker Desktopが必要です。同梱のspiritbox-llmエンジンが主で、LM Studioは任意、macOSとLinuxは検証対象外です。**',
          'ハードウェアは固定されていません。このリリースは一般的なRAMやVRAMの最低要件を定めておらず、適合は選んだモデル、コンテキスト長、同時に動く他の負荷によって変わります。CPUのみ、AMD GPU、Intel GPUのカスタマーサポートは含まれません。モデルは別途ダウンロードです。初回のダウンロードと任意の連携にはインターネットが必要ですが、ローカルでの基本的な利用にSpiritBoxのクラウドアカウントは不要です。',
          '以下の手順は開発者のチェックリストと更新手順に沿ったもので、PromptQuorumは実行していません。',
        ],
        numberedItems: [
          {
            title: 'Docker Desktopをインストールまたは確認する',
            whyItMatters: '文書化された手順にはWSL2とLinuxコンテナが必要です。[DockerのWindows向け手順](https://docs.docker.com/desktop/setup/install/windows-install/)を参照してください。',
          },
          {
            title: 'バックアップを取り、新しい空のフォルダーに展開する',
            whyItMatters: '既存のインストールがある場合、オファーページはUPDATING.mdを読み、新しいリリースを新しいフォルダーに展開し、同じコンテナ名で2つ目のインストールを動かさず、データをバックアップし、Dockerボリュームを削除しないよう案内しています。',
          },
          {
            title: 'MinimalプロファイルとQUICK_START.mdから始める',
            whyItMatters: '新規インストールはパッケージ付属のQUICK_START.mdに従います。これはMinimalプロファイルから始まります。',
          },
          {
            title: '任意：LM Studioのチャットでモデルが動くか確認する',
            whyItMatters: 'LM Studio経由で使う場合は、Developerタブからサーバーを起動し、モデル識別子とサーバーアドレスを控えます。[LM Studioのサーバードキュメント](https://lmstudio.ai/docs/developer/core/server)を参照してください。チャットが動いても、SpiritBoxがサーバーに到達できる証明にはなりません。',
          },
          {
            title: '任意：LMSTUDIO_FIRST.md に従う',
            whyItMatters: 'パッケージ付属のガイドに、LM Studio経由で使う場合の接続手順が載っています。',
          },
        ],
      },
      scope: {
        id: 'package-scope',
        title: 'パッケージに含まれるもの・含まれないもの',
        content: [
          '**R7のダウンロードは、Guideを軸にした会話、保存したチャット、Piperによるローカルの音声返答、同梱のspiritbox-llmエンジンを収めたWindows用zipで、セットアップスクリプトとガイドが付属します。**',
        ],
        items: [
          '**モデル。** 含まれません。モデルファイルは別途提供され、お使いのハードウェアに合ったものを選びます。',
          '**ワークフローバンドル。** ComfyUIとn8nは別途セットアップが必要で、検証済みのバンドルとしては提供されません。完全な検索やグラフ機能、VoiceLabのトレーニング、Telegramやn8nのライブワークフローにも別途設定が必要です。',
          '**任意のサービス。** F5は別途セットアップが必要で、個人の音声と参照ファイルは対象外、動画は未検証です。',
          '**避けている表現。** 開発者の依頼により、本レビューはこのダウンロードを、検証済みのマルチサービスAIワークステーション、実績のあるGPUオーケストレーションシステム、すぐ使えるRAGや自動化バンドルとは表現しません。リリース証跡はこれらの表現を裏付けていないためです。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとデータの流れ',
        content: [
          '**プライバシーのページによると、SpiritBoxは中核の推論、会話、プロジェクトファイル、データベースを利用者が管理するシステム上に置く設計で、実際のデータの保存場所は、最終的に検証されたパッケージで文書化される必要があるとされています。**',
          'オプション機能は、設定または使用した場合に第三者へデータを送ることがあります。同ページは、モデルの取得、Web検索、Telegram、ソフトウェア更新、外部API、チェックアウト、メール、サポートツールを挙げています。このポリシーは平易な言葉の草案と表示されており、テレメトリには触れておらず、サイト上のRyan Lucas氏の表記以外に管理者の名称もありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の表明であり、監査の結果ではありません。PromptQuorumはネットワーク通信を検査していません。機密データを扱う場合は、オプション連携をオフにして確認してください。',
          },
        ],
      },
      testing: {
        id: 'testing-status',
        title: 'テストの状況と限界',
        content: [
          '**開発者によるR7.14-rc1のリリース証跡では、有料チェックアウト、クリーンなDockerインストール、新たな音声生成、ライブの自動化サービスは対象外とされており、PromptQuorumも検証していません。**',
        ],
        items: [
          '**確認済み（開発者の申告）。** リリース証跡ページによると、Gumroadの販売者ダウンロードはリリースのチェックサムと一致し、1.12.12からの分離されたWindows更新（ロールバック付き）で元の600ファイルすべてが復元されました。',
          '**ブラウザー確認（開発者の申告）。** オフラインのブラウザー確認で、再読み込み後の保存済み音声の再生、音声がない場合の明確なエラー、ファイル復元後の再生成功が確認されました。Proposal、Checklist、Repurposeは、再読み込み後も保留中のリクエストを表示し続けるようになりました。',
          '**以前のチェックリスト（開発者の申告）。** 開発者のエディション比較によると、同梱Qwen3-14Bのチェックリストは R7.6で、任意のLM Studio（GPT-OSS 20B）での要約と再起動後の保持は R7.7で合格しています。',
          '**対象外。** 有料チェックアウト、クリーンなDockerインストール、新たな音声生成、ライブの自動化サービス。',
          '**未検証。** フルワークステーション機能、任意のFull連携、動画、ドキュメントの呼び出し、ComfyUI、そしてCPUのみ・AMD GPU・Intel GPU・macOS・Linuxの構成。',
          '**記載なし。** 情報源には公開日の記載がなく、コード署名やSmartScreenの挙動への言及もありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '開発者のチェックリストは、インストールの認証でも、お使いのハードウェアとモデル構成で動作することの証明でもないと明記しています。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者から',
        content: [
          'SpiritBoxの開発者Ryan Lucas氏が、現行オファーがR6だった2026年10月に、本レビューのために次のコメントを寄せてくれました。開発者自身の言葉として掲載するもので、PromptQuorumの独立した編集上の評価ではありません。',
          '「SpiritBox Ultimateの狙いは、ローカルAIを動かしている人のために、Guideを軸にした会話、保存したチャット、音声での返答をひとつのインターフェースにまとめることです。現在の先行アクセス版は、すでにLM Studioを運用していて、Dockerに慣れているWindowsユーザーを対象としています。当面の最優先事項は、この中核の体験を信頼できるものにすること、そして何が検証され、何が検証されていないかを明確に文書化することです。」',
        ],
        note: '— Ryan Lucas氏、開発者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Dockerに慣れた技術志向のWindowsユーザー（LM Studio環境の有無は問いません）。**',
          '**この組み合わせ全体を、頼る前に試してみたい購入検討者。**',
          '**MacやLinuxのユーザー、完成したインストーラーが欲しい人は、下の代替アプリを検討してください。**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: [
          'アプリ',
          'プラットフォーム',
          '料金/ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[FriedrichAI](/ja/power-local-llm/friedrichai-review)',
            'プラットフォーム': 'Windows',
            '料金/ライセンス': '$9.99 USD / プロプライエタリ',
            '主な違い': '独自のランタイムを持つオフラインアシスタント。Steamで販売',
          },
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            'プラットフォーム': 'macOS、Windows、Linux',
            '料金/ライセンス': '無料 / Apache 2.0(派生版)',
            '主な違い': 'MCPとローカルAPIサーバーを備えた、オープンソースのデスクトップチャット',
          },
          {
            'アプリ': '[GPT4All](/ja/power-local-llm/gpt4all-review)',
            'プラットフォーム': 'macOS、Windows、Linux',
            '料金/ライセンス': '無料 / MIT',
            '主な違い': 'ローカルのドキュメントチャットを備えた、オープンソースのデスクトップアプリ',
          },
          {
            'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
            'プラットフォーム': 'macOS、Windows、Linux',
            '料金/ライセンス': '無料 / プロプライエタリ',
            '主な違い': 'モデル実行とローカルサーバー。Ultimateの任意バックエンド',
          },
        ],
        note: '競合の情報は頻繁に変わります。各アプリの最新の料金、ライセンス、対応プラットフォームは、それぞれの公式ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'もっと安いSpiritBoxのエディションはありますか?',
            a: 'はい。開発者のエディション比較では、Basicは$0〜（支払額は自由）、Proは$49 USDの買い切りです。ProはPiperによる任意の音声返答を追加し、LM Studioと2サービスのDockerスタックが必要です。どちらも本レビューの対象外です。',
          },
          {
            q: '返金は受けられますか?',
            a: 'オファーページには独自の返金ポリシーの記載がありません。購入者向けポリシーによると、返金依頼はGumroadの注文と購入時に表示される条件を通じて処理されるため、支払う前に確認してください。',
          },
          {
            q: '商用利用や再販はできますか?',
            a: '購入者向けポリシーは、個人的な改変とトラブルシューティングを認めていますが、商用の再配布、再販、ホワイトラベル展開、SpiritBoxを自社製品として提示することには、別途書面による許可が必要です。',
          },
          {
            q: 'ダウンロードが壊れていないか確認するには?',
            a: 'アーカイブを開く前に、SpiritBox_Ultimate_v1.12.14_R7.14-rc1_Windows.zip（82,739,959バイト）のSHA-256チェックサムを、リリース証跡ページの値と照合してください。',
          },
          {
            q: 'このレビューはスポンサー付きですか?',
            a: '開発者が求めたのは無償の編集上の掲載のみで、このページにアフィリエイトリンクは含まれていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'SpiritBox Ultimate R7は、同梱のローカルエンジンでGuide、保存チャット、音声返答を試したい技術志向のWindowsユーザー向けの、範囲を絞り、注意点を率直に示した先行アクセスのオファーで、LM Studioと併用することもできます。DockerとWSL2という前提条件、リリース証跡が対象外としている項目、そして本サイトでの実機検証がないことを踏まえて判断してください。保存チャットとプロンプトのプリセットだけで足りる方は[LM Studio](/ja/power-local-llm/lm-studio-review)のままで十分で、パッケージ化されたオフラインアシスタントを探す方は[FriedrichAI](/ja/power-local-llm/friedrichai-review)と比較できます。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[SpiritBox Ultimateのオファー](https://spiritbox.ca/ultimate.html) — R7の価格、バージョン、範囲、テストの限界。',
          '[Ultimateセットアップチェックリスト](https://spiritbox.ca/lm-studio-ultimate-checklist.html) — 手順、要件、検証状況。',
          '[R7リリース証跡](https://spiritbox.ca/release-status.html) — バージョン表記、アーカイブ、チェックサム、検証済み・未検証の項目。',
          '[要件](https://spiritbox.ca/requirements.html) — エディションごとのOS、コンテナ、エンジン、ハードウェアの注記。',
          '[プライバシー](https://spiritbox.ca/privacy.html)と[購入者ポリシー](https://spiritbox.ca/buyer-policies.html) — データの流れ、返金、ライセンス、サポート条件。',
          '[SpiritBoxのエディション](https://spiritbox.ca/products.html) — エディション比較、価格、開発者申告のチェックリスト結果。',
          '[GumroadのSpiritBox Ultimate](https://spiritadmin5.gumroad.com/l/yseqxo) — USDでのチェックアウト価格。',
          '開発者のコメント — Ryan Lucas氏から2026年10月にメールで提供。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — SpiritBox Ultimateが任意で接続できるモデル実行環境兼ローカルサーバー。',
          '[Janレビュー](/ja/power-local-llm/jan-review) — 無料のオープンソースのデスクトップチャットアプリ。',
          '[GPT4Allレビュー](/ja/power-local-llm/gpt4all-review) — ドキュメントチャットを備えた、MITライセンスのデスクトップアプリ。',
          '[FriedrichAIレビュー](/ja/power-local-llm/friedrichai-review) — Steamで買い切りのオフラインWindowsアシスタント。',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-16',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/spiritbox-ultimate-review-hero-pt.webp',
    title: 'Análise do SpiritBox Ultimate: app de IA local em Early Access para Windows',
    seoTitle: 'Análise do SpiritBox Ultimate: Early Access R7 no Windows',
    intro: 'O SpiritBox Ultimate é um aplicativo independente para Windows que reúne conversas baseadas em Guides, chats salvos e respostas faladas para quem executa IA local. Esta análise trata da oferta atual, o SpiritBox Ultimate 1.12.14 / R7.14-rc1, um pacote em Early Access para Windows que exige Docker Desktop com WSL2; o mecanismo incluído spiritbox-llm é o backend de chat principal e o LM Studio é opcional. Ela se baseia na [página da oferta Ultimate](https://spiritbox.ca/ultimate.html), nos [requisitos](https://spiritbox.ca/requirements.html) e nas [evidências da versão](https://spiritbox.ca/release-status.html) do desenvolvedor, além de um comentário do desenvolvedor, Ryan Lucas. A PromptQuorum não instalou nem testou o software.',
    metaDescription: 'Análise do SpiritBox Ultimate: app Early Access para Windows com Guides, chats salvos e voz. Mecanismo próprio, LM Studio opcional; limites de teste.',
    twitterDescription: 'Análise do SpiritBox Ultimate R7: app em Early Access para Windows com Guides, chats salvos e respostas faladas. Mecanismo próprio, LM Studio opcional; exige Docker.',
    audience: 'Usuários técnicos de Windows que querem saber exatamente o que a oferta SpiritBox Ultimate R7 cobre, o que ela exige e o que não foi verificado.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do SpiritBox Ultimate',
    targetKeywords: [
      'análise spiritbox ultimate',
      'spiritbox ultimate lm studio',
      'spiritbox ultimate r7',
      'spiritbox early access windows',
      'lm studio respostas faladas',
      'lm studio interface docker',
      'spiritbox vs lm studio',
    ],
    current_models_mentioned: [
      'GPT-OSS 20B',
      'Qwen3-14B',
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'Docker Desktop',
      'WSL2',
    ],
    leadAnswerBlock: '**O SpiritBox Ultimate 1.12.14 / R7.14-rc1 é um app em Early Access para Windows que reúne Guides, chats salvos e respostas faladas em um mecanismo incluído; LM Studio é opcional.** Exige Docker Desktop; segundo o desenvolvedor, checkout pago e instalação limpa do Docker não estão cobertos.',
    quickAnswerTop: {
      pt: {
        question: 'O SpiritBox Ultimate é uma estação de trabalho de IA local completa?',
        answer: 'Não, não como o download atual. A página de requisitos do desenvolvedor o chama de "Limited core release", e os recursos de uma estação de trabalho completa e outras configurações de hardware continuam sem qualificação.',
        bullets: [
          'Somente Windows 10 ou 11; o suporte a macOS, Linux, somente CPU, GPU AMD e GPU Intel não está incluído.',
          'O suporte por e-mail é feito com o melhor esforço durante o Early Access, sem prazo de resposta garantido.',
          'A lista de verificação começa pelo perfil Minimal documentado, extraído em uma pasta nova e vazia.',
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
        label: 'O que é o SpiritBox Ultimate?',
        anchor: 'what-is-spiritbox-ultimate',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos e configuração',
        anchor: 'requirements-setup',
      },
      {
        label: 'O que o pacote inclui e exclui',
        anchor: 'package-scope',
      },
      {
        label: 'Privacidade e fluxo de dados',
        anchor: 'privacy',
      },
      {
        label: 'Status dos testes e limites',
        anchor: 'testing-status',
      },
      {
        label: 'A palavra do criador',
        anchor: 'from-the-maker',
      },
      {
        label: 'Para quem é indicado',
        anchor: 'who-should-use',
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
            text: 'O SpiritBox Ultimate é um aplicativo independente para Windows, atualmente em Early Access, que traz seu próprio mecanismo de chat e pode se conectar opcionalmente ao LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa o aplicativo e fornece os modelos; o SpiritBox Ultimate oferece a interface, o mecanismo incluído spiritbox-llm e a configuração baseada em Docker, e o desenvolvedor diz com clareza quais partes ainda não foram testadas.',
          },
        ],
        items: [
          'Preço e licença: $199 USD em pagamento único pelo Gumroad; a compra concede o uso da edição entregue sob a licença incluída.',
          'Pré-requisitos: Docker Desktop com WSL2 e contêineres Linux; um modelo e servidor do LM Studio é opcional.',
          'Pacote: um zip para Windows com o aplicativo, scripts de instalação e guias (QUICK_START.md, UPDATING.md, LMSTUDIO_FIRST.md); os modelos são separados.',
          'Desenvolvedor: Ryan Lucas, de Alberta (Canadá), que descreve a versão como voltada a usuários técnicos de Windows.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia na página da oferta Ultimate, na lista de verificação de configuração, nos requisitos, nas evidências da versão e nas páginas de privacidade e de políticas do desenvolvedor, além de um comentário do desenvolvedor. A PromptQuorum não instalou nem testou o SpiritBox Ultimate.',
          },
        ],
      },
      overview: {
        id: 'what-is-spiritbox-ultimate',
        title: 'O que é o SpiritBox Ultimate?',
        content: [
          '**O SpiritBox Ultimate é um aplicativo independente para Windows que reúne conversas baseadas em Guides, chats salvos e respostas faladas em uma só interface; o mecanismo incluído spiritbox-llm é o backend principal, e um modelo e servidor do LM Studio que você já use é opcional.**',
          'No SpiritBox, um Guide é um conjunto reutilizável de instruções de conversa, conforme descrito na [página da oferta Ultimate](https://spiritbox.ca/ultimate.html). A [comparação de edições](https://spiritbox.ca/products.html) do desenvolvedor apresenta o Basic como chat local gratuito com guides personalizados, o Pro como voz natural e conversas focadas, e o Ultimate como a estação de trabalho de IA local ampliada; esta análise cobre apenas o Ultimate.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O SpiritBox Ultimate R7 é um download para Windows vendido uma única vez por $199 USD pelo Gumroad.**',
        ],
        columns: [
          'Item',
          'Onde obter',
        ],
        rows: [
          {
            Item: 'Compra',
            'Onde obter': '[Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo), $199 USD',
          },
          {
            Item: 'Site',
            'Onde obter': '[Página do SpiritBox Ultimate](https://spiritbox.ca/ultimate.html)',
          },
          {
            Item: 'Lista do comprador',
            'Onde obter': '[Lista de verificação de configuração](https://spiritbox.ca/lm-studio-ultimate-checklist.html)',
          },
          {
            Item: 'Evidências da versão',
            'Onde obter': '[Evidências da versão R7](https://spiritbox.ca/release-status.html)',
          },
          {
            Item: 'Política de privacidade',
            'Onde obter': '[Página de privacidade do SpiritBox](https://spiritbox.ca/privacy.html)',
          },
          {
            Item: 'Termos de compra',
            'Onde obter': '[Políticas do comprador](https://spiritbox.ca/buyer-policies.html)',
          },
          {
            Item: 'Outras edições',
            'Onde obter': '[Comparação de edições](https://spiritbox.ca/products.html)',
          },
        ],
        note: 'Versão: SpiritBox Ultimate 1.12.14 / R7.14-rc1 (Early Access para Windows, zip de 82.739.959 bytes), conforme a página de evidências da versão do desenvolvedor, que não informa data de lançamento. A configuração consiste em extrair um arquivo zip e seguir os scripts e guias incluídos; as fontes não descrevem um assistente de instalação, e é exigido um ambiente de nível de desenvolvedor (Docker Desktop, WSL2). O suporte por e-mail é de melhor esforço durante o Early Access, sem prazo de resposta, disponibilidade ou sucesso de instalação garantidos.',
      },
      requirements: {
        id: 'requirements-setup',
        title: 'Requisitos e configuração',
        content: [
          '**O R7 exige Windows 10 ou 11 e Docker Desktop com Compose, WSL2 e contêineres Linux; o mecanismo incluído spiritbox-llm é o principal, o LM Studio é opcional, e macOS e Linux não são qualificados.**',
          'O hardware não é fixo. A versão não estabelece um mínimo geral de RAM ou VRAM; o que serve depende do modelo escolhido, do tamanho do contexto e de outras cargas em execução, e o suporte a somente CPU, GPU AMD e GPU Intel não está incluído. Os modelos são downloads separados. A internet é necessária para os downloads iniciais e as integrações opcionais, mas o uso local básico não exige conta na nuvem do SpiritBox.',
          'As etapas abaixo seguem a lista de verificação e as notas de atualização do desenvolvedor; a PromptQuorum não as executou.',
        ],
        numberedItems: [
          {
            title: 'Instale ou verifique o Docker Desktop',
            whyItMatters: 'O caminho documentado exige WSL2 e contêineres Linux; veja as [instruções do Docker para Windows](https://docs.docker.com/desktop/setup/install/windows-install/).',
          },
          {
            title: 'Faça backup e extraia em uma pasta nova e vazia',
            whyItMatters: 'Para uma instalação existente, a página da oferta diz para ler o UPDATING.md, extrair a nova versão em uma pasta nova, nunca executar uma segunda instalação com os mesmos nomes de contêiner, fazer backup dos dados e não excluir os volumes do Docker.',
          },
          {
            title: 'Comece com o perfil Minimal e o QUICK_START.md',
            whyItMatters: 'As novas instalações seguem o QUICK_START.md do pacote, que começa com o perfil Minimal.',
          },
          {
            title: 'Opcional: confirme que o modelo funciona no chat do LM Studio',
            whyItMatters: 'Para o caminho com o LM Studio, inicie o servidor dele pela aba Developer e anote o identificador do modelo e o endereço do servidor; veja a [documentação do servidor do LM Studio](https://lmstudio.ai/docs/developer/core/server). Um chat funcionando não prova que o SpiritBox consegue alcançar o servidor.',
          },
          {
            title: 'Opcional: siga o LMSTUDIO_FIRST.md',
            whyItMatters: 'O guia do próprio pacote cobre as etapas de conexão para o caminho com o LM Studio.',
          },
        ],
      },
      scope: {
        id: 'package-scope',
        title: 'O que o pacote inclui e exclui',
        content: [
          '**O download R7 é um zip para Windows que cobre conversas baseadas em Guides, chats salvos, respostas faladas locais com Piper e o mecanismo incluído spiritbox-llm, com scripts de instalação e guias.**',
        ],
        items: [
          '**Modelos.** Não incluídos; os arquivos de modelo são fornecidos separadamente e devem se adequar ao seu hardware.',
          '**Pacotes de fluxo de trabalho.** ComfyUI e n8n exigem configuração separada e não são fornecidos como um pacote testado; recursos completos de recuperação ou grafo, o treinamento do VoiceLab e fluxos ao vivo com Telegram ou n8n também exigem configuração separada.',
          '**Serviços opcionais.** O F5 exige configuração separada, vozes pessoais e arquivos de referência ficam de fora, e o vídeo não é qualificado.',
          '**Descrições a evitar.** A pedido do desenvolvedor, esta análise não descreve o download como uma estação de trabalho de IA multisserviço qualificada, um sistema comprovado de orquestração de GPU nem um pacote de RAG ou automação pronto para uso; as evidências da versão não sustentam essas descrições.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e fluxo de dados',
        content: [
          '**A página de privacidade diz que o SpiritBox foi projetado para manter a inferência básica, as conversas, os arquivos de projeto e os bancos de dados em sistemas que você controla, e que os locais reais dos dados precisam ser documentados pelo pacote final qualificado.**',
          'Recursos opcionais podem enviar dados a terceiros quando configurados ou usados: a página cita obtenção de modelos, busca na web, Telegram, atualizações de software, APIs externas, checkout, e-mail e ferramentas de suporte. A política é rotulada como um rascunho em linguagem simples, não trata de telemetria e não nomeia um controlador de dados além do crédito do site a Ryan Lucas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede; quem lida com dados confidenciais deve testar com as integrações opcionais desativadas.',
          },
        ],
      },
      testing: {
        id: 'testing-status',
        title: 'Status dos testes e limites',
        content: [
          '**As evidências da versão R7.14-rc1 do desenvolvedor indicam que um checkout pago, uma instalação limpa do Docker, a geração de voz nova e um serviço de automação ao vivo não estão cobertos, e a PromptQuorum também não o testou.**',
        ],
        items: [
          '**Verificado (segundo o desenvolvedor).** A página de evidências da versão diz que o download do vendedor no Gumroad correspondeu ao checksum da versão e que uma atualização isolada no Windows a partir da 1.12.12, com reversão, restaurou os 600 arquivos originais.',
          '**Verificações no navegador (segundo o desenvolvedor).** Verificações offline confirmaram a reprodução de voz salva após recarregar, um erro claro quando falta o áudio e a reprodução bem-sucedida depois que o arquivo foi restaurado; Proposal, Checklist e Repurpose agora mantêm visível uma solicitação pendente após recarregar.',
          '**Listas de verificação anteriores (segundo o desenvolvedor).** A comparação de edições do desenvolvedor diz que a lista com o Qwen3-14B incluído passou no R7.6 e que o resumo opcional com o GPT-OSS 20B no LM Studio e a persistência após reiniciar passaram no R7.7.',
          '**Não coberto.** Um checkout pago, uma instalação limpa do Docker, a geração de voz nova e um serviço de automação ao vivo.',
          '**Sem qualificação.** Recursos de estação de trabalho completa, as integrações Full opcionais, vídeo, recuperação de documentos, ComfyUI e configurações com somente CPU, GPU AMD, GPU Intel, macOS e Linux.',
          '**Não informado.** As fontes não trazem datas de lançamento nem mencionam assinatura de código ou o comportamento do SmartScreen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A lista de verificação do desenvolvedor afirma que ela não é uma certificação de instalação nem prova de que seu hardware e sua configuração de modelo vão funcionar.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do criador',
        content: [
          'Ryan Lucas, desenvolvedor do SpiritBox, forneceu o comentário a seguir para esta análise em outubro de 2026, quando a oferta vigente era a versão R6. Ele é apresentado como palavras do próprio desenvolvedor, e não como avaliação editorial independente da PromptQuorum:',
          '"A ideia por trás do SpiritBox Ultimate é reunir em uma só interface conversas baseadas em Guides, chats salvos e respostas faladas para quem executa IA local. A versão atual em Early Access é voltada a usuários de Windows que já operam o LM Studio e estão à vontade com o Docker. A prioridade imediata é tornar essa experiência básica confiável e documentar com clareza o que foi e o que não foi verificado."',
        ],
        note: '— Ryan Lucas, desenvolvedor',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é indicado',
        items: [
          '**Usuários técnicos de Windows que se sentem à vontade com Docker, com ou sem uma configuração prévia do LM Studio.**',
          '**Compradores que querem testar toda a combinação antes de depender dela.**',
          '**Quem usa Mac ou Linux, ou quer um instalador pronto, deve ver as alternativas abaixo.**',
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
            App: '[FriedrichAI](/pt/power-local-llm/friedrichai-review)',
            Plataformas: 'Windows',
            'Preço / licença': '$9.99 USD / proprietária',
            'Principal diferença': 'Assistente offline com motor próprio, vendido na Steam',
          },
          {
            App: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Gratuito / Apache 2.0 (variante)',
            'Principal diferença': 'Chat de desktop open source com MCP e servidor de API local',
          },
          {
            App: '[GPT4All](/pt/power-local-llm/gpt4all-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'App de desktop open source com chat de documentos local',
          },
          {
            App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Gratuito / proprietário',
            'Principal diferença': 'Executor de modelos e servidor local; backend opcional do Ultimate',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme o preço, a licença e as plataformas atuais na página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Existe uma edição mais barata do SpiritBox?',
            a: 'Sim. Segundo a comparação de edições do desenvolvedor, o Basic custa a partir de $0 (você escolhe o valor) e o Pro $49 USD em pagamento único; o Pro adiciona respostas faladas opcionais com Piper e exige o LM Studio mais uma pilha Docker de dois serviços. Nenhuma das duas é tratada nesta análise.',
          },
          {
            q: 'Posso pedir reembolso?',
            a: 'A página da oferta não traz uma política de reembolso própria. As políticas do comprador dizem que os pedidos passam pelo pedido no Gumroad e pelos termos exibidos na compra, então leia-os antes de pagar.',
          },
          {
            q: 'Posso usar comercialmente ou revender?',
            a: 'As políticas do comprador permitem modificação pessoal e solução de problemas, mas redistribuição comercial, revenda, implantação white-label ou apresentar o SpiritBox como produto próprio exigem permissão escrita separada.',
          },
          {
            q: 'Como confirmo que meu download está íntegro?',
            a: 'Compare o checksum SHA-256 do SpiritBox_Ultimate_v1.12.14_R7.14-rc1_Windows.zip (82.739.959 bytes) com o valor da página de evidências da versão antes de abrir o arquivo.',
          },
          {
            q: 'Esta análise é patrocinada?',
            a: 'O desenvolvedor pediu apenas inclusão editorial sem pagamento, e esta página não contém link de afiliado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O SpiritBox Ultimate R7 é uma oferta em Early Access de escopo restrito e com ressalvas declaradas abertamente, para usuários técnicos de Windows que querem testar um mecanismo local incluído com Guides, chats salvos e respostas faladas, opcionalmente junto com o LM Studio. Pese isso contra os pré-requisitos de Docker e WSL2, os pontos que as evidências da versão não cobrem e a ausência de testes práticos aqui. Quem só precisa de chats salvos e predefinições de prompts pode ficar com o [LM Studio](/pt/power-local-llm/lm-studio-review), e quem quer um assistente offline já empacotado pode comparar o [FriedrichAI](/pt/power-local-llm/friedrichai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Oferta do SpiritBox Ultimate](https://spiritbox.ca/ultimate.html) — preço, versão, escopo e limites de teste do R7.',
          '[Lista de verificação de configuração do Ultimate](https://spiritbox.ca/lm-studio-ultimate-checklist.html) — etapas, requisitos e status de verificação.',
          '[Evidências da versão R7](https://spiritbox.ca/release-status.html) — rótulo da versão, arquivo, checksum e itens verificados e não verificados.',
          '[Requisitos](https://spiritbox.ca/requirements.html) — notas de sistema operacional, contêineres, mecanismo e hardware por edição.',
          '[Privacidade](https://spiritbox.ca/privacy.html) e [políticas do comprador](https://spiritbox.ca/buyer-policies.html) — fluxo de dados, reembolso, licença e suporte.',
          '[Edições do SpiritBox](https://spiritbox.ca/products.html) — comparação de edições, preços e resultados de listas de verificação informados pelo desenvolvedor.',
          '[SpiritBox Ultimate no Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo) — preço de checkout em USD.',
          'Comentário do criador — enviado por Ryan Lucas por e-mail em outubro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — o executor de modelos e servidor local opcional ao qual o SpiritBox Ultimate pode se conectar.',
          '[Análise do Jan](/pt/power-local-llm/jan-review) — um app de chat de desktop gratuito e open source.',
          '[Análise do GPT4All](/pt/power-local-llm/gpt4all-review) — um app de desktop com licença MIT e chat de documentos.',
          '[Análise do FriedrichAI](/pt/power-local-llm/friedrichai-review) — um assistente offline para Windows comprado uma vez na Steam.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-16',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/spiritbox-ultimate-review-hero-ar.webp',
    title: 'مراجعة SpiritBox Ultimate: تطبيق ذكاء اصطناعي محلي بوصول مبكر لويندوز',
    seoTitle: 'مراجعة SpiritBox Ultimate: وصول مبكر R7 لويندوز',
    intro: 'SpiritBox Ultimate تطبيق ويندوز مستقل يجمع المحادثات القائمة على Guides والمحادثات المحفوظة والردود المنطوقة لمن يشغّلون الذكاء الاصطناعي المحلي. تتناول هذه المراجعة العرض الحالي، SpiritBox Ultimate 1.12.14 / R7.14-rc1، وهو حزمة وصول مبكر (Early Access) لويندوز تتطلب Docker Desktop مع WSL2؛ ويُعد محرك spiritbox-llm المضمّن الواجهة الخلفية الأساسية للمحادثة، بينما LM Studio اختياري. وتستند إلى [صفحة عرض Ultimate](https://spiritbox.ca/ultimate.html) و[المتطلبات](https://spiritbox.ca/requirements.html) و[أدلة الإصدار](https://spiritbox.ca/release-status.html) لدى المطوّر، إضافةً إلى تعليق من المطوّر Ryan Lucas. لم تقم PromptQuorum بتثبيت البرنامج أو اختباره.',
    metaDescription: 'مراجعة SpiritBox Ultimate: تطبيق وصول مبكر لويندوز مع Guides ومحادثات محفوظة وردود منطوقة. محرك مضمّن وLM Studio اختياري، مع بيان حدود الاختبار.',
    twitterDescription: 'مراجعة SpiritBox Ultimate R7: تطبيق وصول مبكر لويندوز مع Guides ومحادثات محفوظة وردود منطوقة. محرك مضمّن وLM Studio اختياري؛ ويتطلب Docker.',
    audience: 'مستخدمو ويندوز التقنيون الذين يريدون معرفة ما يشمله عرض SpiritBox Ultimate R7 بدقة وما يتطلبه وما لم يجرِ التحقق منه.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة SpiritBox Ultimate',
    targetKeywords: [
      'مراجعة spiritbox ultimate',
      'spiritbox ultimate lm studio',
      'spiritbox ultimate r7',
      'spiritbox وصول مبكر ويندوز',
      'lm studio ردود منطوقة',
      'lm studio واجهة docker',
      'spiritbox vs lm studio',
    ],
    current_models_mentioned: [
      'GPT-OSS 20B',
      'Qwen3-14B',
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'Docker Desktop',
      'WSL2',
    ],
    leadAnswerBlock: '**SpiritBox Ultimate 1.12.14 / R7.14-rc1 تطبيق وصول مبكر لويندوز يجمع Guides والمحادثات المحفوظة والردود المنطوقة على محرك مضمّن، وLM Studio اختياري.** يتطلب Docker Desktop، وبحسب المطوّر لا يشمل الدفع الفعلي ولا تثبيت Docker على جهاز نظيف.',
    quickAnswerTop: {
      ar: {
        question: 'هل SpiritBox Ultimate محطة عمل ذكاء اصطناعي محلية متكاملة؟',
        answer: 'لا، ليس بصيغة التنزيل الحالية. فصفحة المتطلبات لدى المطوّر تصفه بأنه "Limited core release"، وتبقى ميزات محطة العمل الكاملة وتكوينات العتاد الأخرى غير مؤهَّلة.',
        bullets: [
          'يعمل على ويندوز 10 أو 11 فقط؛ ولا يشمل الدعم macOS أو Linux أو المعالج وحده أو وحدات AMD GPU أو Intel GPU.',
          'الدعم عبر البريد الإلكتروني خلال الوصول المبكر يُقدَّم بأقصى جهد ممكن، دون مدة استجابة مضمونة.',
          'تبدأ قائمة التحقق بملف التعريف Minimal الموثّق، مفكوكًا في مجلد جديد فارغ.',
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
        label: 'ما هو SpiritBox Ultimate؟',
        anchor: 'what-is-spiritbox-ultimate',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات والإعداد',
        anchor: 'requirements-setup',
      },
      {
        label: 'ما تتضمنه الحزمة وما تستثنيه',
        anchor: 'package-scope',
      },
      {
        label: 'الخصوصية وتدفق البيانات',
        anchor: 'privacy',
      },
      {
        label: 'حالة الاختبار وحدوده',
        anchor: 'testing-status',
      },
      {
        label: 'من صانع التطبيق',
        anchor: 'from-the-maker',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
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
            text: 'SpiritBox Ultimate تطبيق ويندوز مستقل في مرحلة الوصول المبكر، يأتي بمحرك محادثة خاص به ويمكنه الاتصال اختياريًا بـ LM Studio.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل التطبيق وتوفّر النماذج بنفسك؛ ويقدّم SpiritBox Ultimate الواجهة ومحرك spiritbox-llm المضمّن والإعداد المعتمد على Docker، ويذكر مطوّره بوضوح الأجزاء التي لم تُختبر بعد.',
          },
        ],
        items: [
          'السعر والترخيص: $199 USD دفعة واحدة عبر Gumroad؛ ويمنح الشراء حق استخدام الإصدار المسلَّم بموجب الترخيص المرفق.',
          'المتطلبات: Docker Desktop مع WSL2 وحاويات Linux؛ أما نموذج LM Studio وخادمه فاختياريان.',
          'الحزمة: أرشيف zip لويندوز يضم التطبيق ونصوص الإعداد والأدلة (QUICK_START.md وUPDATING.md وLMSTUDIO_FIRST.md)؛ والنماذج منفصلة.',
          'المطوّر: Ryan Lucas من ألبرتا في كندا، ويصف الإصدار بأنه موجّه لمستخدمي ويندوز ذوي الخبرة التقنية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحة عرض Ultimate وقائمة التحقق للإعداد والمتطلبات وأدلة الإصدار وصفحات الخصوصية والسياسات لدى المطوّر، إضافةً إلى تعليق من المطوّر. لم تقم PromptQuorum بتثبيت SpiritBox Ultimate أو اختباره.',
          },
        ],
      },
      overview: {
        id: 'what-is-spiritbox-ultimate',
        title: 'ما هو SpiritBox Ultimate؟',
        content: [
          '**SpiritBox Ultimate تطبيق ويندوز مستقل يضيف المحادثات القائمة على Guides والمحادثات المحفوظة والردود المنطوقة في واجهة واحدة؛ ومحرك spiritbox-llm المضمّن هو الواجهة الخلفية الأساسية، أما نموذج LM Studio وخادمه اللذان تشغّلهما بالفعل فاختياريان.**',
          'الـ Guide في SpiritBox مجموعة قابلة لإعادة الاستخدام من تعليمات المحادثة، كما تصفها [صفحة عرض Ultimate](https://spiritbox.ca/ultimate.html) لدى المطوّر. وتصف [مقارنة الإصدارات](https://spiritbox.ca/products.html) لدى المطوّر Basic بأنه محادثة محلية مجانية مع guides مخصصة، وPro بأنه صوت طبيعي ومحادثات مركّزة، وUltimate بأنه محطة عمل ذكاء اصطناعي محلية موسّعة؛ وتقتصر هذه المراجعة على Ultimate.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**SpiritBox Ultimate R7 تنزيل لويندوز يُباع مرة واحدة بسعر $199 USD عبر Gumroad.**',
        ],
        columns: [
          'العنصر',
          'مكان الحصول عليه',
        ],
        rows: [
          {
            'العنصر': 'الشراء',
            'مكان الحصول عليه': '[Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo)، $199 USD',
          },
          {
            'العنصر': 'الموقع',
            'مكان الحصول عليه': '[صفحة SpiritBox Ultimate](https://spiritbox.ca/ultimate.html)',
          },
          {
            'العنصر': 'قائمة تحقق المشتري',
            'مكان الحصول عليه': '[قائمة تحقق الإعداد](https://spiritbox.ca/lm-studio-ultimate-checklist.html)',
          },
          {
            'العنصر': 'أدلة الإصدار',
            'مكان الحصول عليه': '[أدلة إصدار R7](https://spiritbox.ca/release-status.html)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[صفحة الخصوصية في SpiritBox](https://spiritbox.ca/privacy.html)',
          },
          {
            'العنصر': 'شروط الشراء',
            'مكان الحصول عليه': '[سياسات المشتري](https://spiritbox.ca/buyer-policies.html)',
          },
          {
            'العنصر': 'إصدارات أخرى',
            'مكان الحصول عليه': '[مقارنة الإصدارات](https://spiritbox.ca/products.html)',
          },
        ],
        note: 'الإصدار: SpiritBox Ultimate 1.12.14 / R7.14-rc1 (وصول مبكر لويندوز، أرشيف zip بحجم 82,739,959 بايت)، بحسب صفحة أدلة الإصدار لدى المطوّر التي لا تذكر تاريخ الإصدار. يتم الإعداد بفك أرشيف zip واتباع النصوص والأدلة المرفقة؛ ولا تصف المصادر معالج تثبيت، كما يلزم توفر بيئة بمستوى المطوّرين (Docker Desktop وWSL2). والدعم عبر البريد الإلكتروني خلال الوصول المبكر يُقدَّم بأقصى جهد ممكن، دون ضمان لمدة الاستجابة أو التوافر أو نجاح التثبيت.',
      },
      requirements: {
        id: 'requirements-setup',
        title: 'المتطلبات والإعداد',
        content: [
          '**يتطلب R7 ويندوز 10 أو 11 وDocker Desktop مع Compose وWSL2 وحاويات Linux؛ ومحرك spiritbox-llm المضمّن هو الأساس وLM Studio اختياري، أما macOS وLinux فغير مؤهَّلين.**',
          'العتاد غير محدد. فالإصدار لا يضع حدًا أدنى عامًا لذاكرة RAM أو VRAM؛ والملاءمة تتوقف على النموذج المختار وطول السياق والأحمال الأخرى قيد التشغيل، ولا يشمل الدعم المعالج وحده أو وحدات AMD GPU أو Intel GPU. والنماذج تُنزَّل بشكل منفصل. يلزم الإنترنت للتنزيلات الأولى والتكاملات الاختيارية، لكن الاستخدام المحلي الأساسي لا يتطلب حساب سحابة لدى SpiritBox.',
          'تتبع الخطوات أدناه قائمة التحقق وملاحظات التحديث لدى المطوّر؛ ولم تنفّذها PromptQuorum.',
        ],
        numberedItems: [
          {
            title: 'ثبّت Docker Desktop أو تحقق منه',
            whyItMatters: 'يتطلب المسار الموثَّق WSL2 وحاويات Linux؛ راجع [تعليمات Docker لويندوز](https://docs.docker.com/desktop/setup/install/windows-install/).',
          },
          {
            title: 'خذ نسخة احتياطية ثم فك الأرشيف في مجلد جديد فارغ',
            whyItMatters: 'لتثبيت قائم، تنص صفحة العرض على قراءة UPDATING.md وفك الإصدار الجديد في مجلد جديد وعدم تشغيل تثبيت ثانٍ بأسماء الحاويات نفسها وأخذ نسخة احتياطية من بياناتك وعدم حذف وحدات تخزين Docker.',
          },
          {
            title: 'ابدأ بملف التعريف Minimal وQUICK_START.md',
            whyItMatters: 'تتبع التثبيتات الجديدة ملف QUICK_START.md المرفق بالحزمة، الذي يبدأ بملف التعريف Minimal.',
          },
          {
            title: 'اختياري: تأكد من أن النموذج يعمل في دردشة LM Studio',
            whyItMatters: 'لمسار LM Studio، شغّل خادمه من تبويب Developer ثم دوّن معرّف النموذج وعنوان الخادم؛ راجع [وثائق خادم LM Studio](https://lmstudio.ai/docs/developer/core/server). ونجاح الدردشة لا يثبت أن SpiritBox يستطيع الوصول إلى الخادم.',
          },
          {
            title: 'اختياري: اتبع LMSTUDIO_FIRST.md',
            whyItMatters: 'يغطي دليل الحزمة نفسه خطوات الاتصال لمسار LM Studio.',
          },
        ],
      },
      scope: {
        id: 'package-scope',
        title: 'ما تتضمنه الحزمة وما تستثنيه',
        content: [
          '**تنزيل R7 أرشيف zip لويندوز يغطي المحادثات القائمة على Guides والمحادثات المحفوظة والردود المنطوقة محليًا عبر Piper ومحرك spiritbox-llm المضمّن، مع نصوص الإعداد والأدلة.**',
        ],
        items: [
          '**النماذج.** غير مضمّنة؛ تُوفَّر ملفات النماذج بشكل منفصل ويجب أن تناسب عتادك.',
          '**حزم سير العمل.** يتطلب ComfyUI وn8n إعدادًا منفصلًا ولا يُقدَّمان كحزمة مختبَرة؛ كما تتطلب ميزات الاسترجاع أو الرسم البياني الكاملة وتدريب VoiceLab وسير عمل Telegram أو n8n المباشر تهيئة منفصلة.',
          '**الخدمات الاختيارية.** يتطلب F5 إعدادًا منفصلًا، وتُستثنى الأصوات الشخصية وملفات المرجع، والفيديو غير مؤهَّل.',
          '**أوصاف يُتجنَّب استخدامها.** بناءً على طلب المطوّر، لا تصف هذه المراجعة التنزيل بأنه محطة عمل ذكاء اصطناعي متعددة الخدمات مؤهَّلة، أو نظام مثبت لتنسيق وحدات GPU، أو حزمة RAG أو أتمتة جاهزة للاستخدام؛ فأدلة الإصدار لا تدعم هذه الأوصاف.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وتدفق البيانات',
        content: [
          '**تذكر صفحة الخصوصية أن SpiritBox مصمَّم لإبقاء الاستدلال الأساسي والمحادثات وملفات المشاريع وقواعد البيانات على أنظمة تتحكم بها، وأن أماكن البيانات الفعلية يجب أن توثّقها الحزمة النهائية المؤهَّلة.**',
          'قد ترسل الميزات الاختيارية بيانات إلى أطراف ثالثة عند إعدادها أو استخدامها: تذكر الصفحة الحصول على النماذج والبحث على الويب وTelegram وتحديثات البرنامج وواجهات API الخارجية والدفع والبريد الإلكتروني وأدوات الدعم. وتوصَف السياسة بأنها مسودة بلغة مبسطة، ولا تتناول القياس عن بُعد (telemetry)، ولا تسمّي جهة مسؤولة عن البيانات سوى ذكر الموقع لـ Ryan Lucas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه إفادات من المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة؛ وينبغي لمن يتعامل مع بيانات سرية أن يختبر مع إيقاف التكاملات الاختيارية.',
          },
        ],
      },
      testing: {
        id: 'testing-status',
        title: 'حالة الاختبار وحدوده',
        content: [
          '**تذكر أدلة إصدار R7.14-rc1 لدى المطوّر أن الدفع الفعلي وتثبيت Docker على جهاز نظيف وتوليد صوت جديد وخدمة أتمتة مباشرة غير مشمولة، ولم تختبره PromptQuorum أيضًا.**',
        ],
        items: [
          '**تم التحقق (بحسب المطوّر).** تذكر صفحة أدلة الإصدار أن تنزيل البائع من Gumroad طابق المجموع الاختباري للإصدار، وأن تحديثًا معزولًا على ويندوز من 1.12.12 مع التراجع استعاد جميع الملفات الأصلية البالغ عددها 600 ملف.',
          '**فحوص المتصفح (بحسب المطوّر).** أكدت فحوص المتصفح دون اتصال إعادة تشغيل الصوت المحفوظ بعد إعادة التحميل، وظهور خطأ واضح عند غياب الصوت، ونجاح إعادة التشغيل بعد استعادة الملف؛ وأصبحت Proposal وChecklist وRepurpose تُبقي الطلب المعلّق ظاهرًا بعد إعادة التحميل.',
          '**قوائم تحقق سابقة (بحسب المطوّر).** تذكر مقارنة الإصدارات لدى المطوّر أن قائمة التحقق مع Qwen3-14B المضمّن نجحت في R7.6، وأن الملخص الاختياري مع GPT-OSS 20B في LM Studio واستمرارية البيانات بعد إعادة التشغيل نجحا في R7.7.',
          '**غير مشمول.** الدفع الفعلي وتثبيت Docker على جهاز نظيف وتوليد صوت جديد وخدمة أتمتة مباشرة.',
          '**غير مؤهَّل.** ميزات محطة العمل الكاملة وتكاملات Full الاختيارية والفيديو واسترجاع المستندات وComfyUI، وتكوينات المعالج وحده وAMD GPU وIntel GPU وmacOS وLinux.',
          '**غير مذكور.** لا تذكر المصادر تواريخ الإصدار ولا تتطرق إلى توقيع الشيفرة أو سلوك SmartScreen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تنص قائمة تحقق المطوّر على أنها ليست شهادة تثبيت ولا دليلًا على أن عتادك وإعداد النموذج لديك سيعملان.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من صانع التطبيق',
        content: [
          'قدّم Ryan Lucas، مطوّر SpiritBox، التعليق التالي لهذه المراجعة في أكتوبر 2026، حين كان العرض الحالي هو الإصدار R6. يُعرض بوصفه كلام المطوّر نفسه، لا تقييمًا تحريريًا مستقلًا من PromptQuorum:',
          '"فكرة SpiritBox Ultimate هي جمع المحادثات القائمة على Guides والمحادثات المحفوظة والردود المنطوقة في واجهة واحدة لمن يشغّلون الذكاء الاصطناعي المحلي. والإصدار الحالي في مرحلة الوصول المبكر موجّه لمستخدمي ويندوز الذين يشغّلون LM Studio بالفعل ويرتاحون للعمل مع Docker. وأولويتنا الفورية هي جعل هذه التجربة الأساسية موثوقة وتوثيق ما جرى التحقق منه وما لم يجرِ التحقق منه بوضوح."',
        ],
        note: '— Ryan Lucas، مطوّر',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو ويندوز التقنيون المرتاحون للعمل مع Docker، سواء لديهم إعداد LM Studio أم لا.**',
          '**المشترون الراغبون في اختبار المجموعة كاملةً قبل الاعتماد عليها.**',
          '**مستخدمو Mac أو Linux ومن يريدون مثبّتًا جاهزًا عليهم النظر في البدائل أدناه.**',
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
            'التطبيق': '[FriedrichAI](/ar/power-local-llm/friedrichai-review)',
            'المنصات': 'ويندوز',
            'السعر / الترخيص': '$9.99 USD / مملوك',
            'الفرق الرئيسي': 'مساعد يعمل دون اتصال بمحرك خاص، يُباع على Steam',
          },
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'المنصات': 'macOS وويندوز ولينكس',
            'السعر / الترخيص': 'مجاني / Apache 2.0 (صيغة مختلفة)',
            'الفرق الرئيسي': 'دردشة سطح مكتب مفتوحة المصدر مع MCP وخادم API محلي',
          },
          {
            'التطبيق': '[GPT4All](/ar/power-local-llm/gpt4all-review)',
            'المنصات': 'macOS وويندوز ولينكس',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق سطح مكتب مفتوح المصدر مع دردشة مستندات محلية',
          },
          {
            'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
            'المنصات': 'macOS وويندوز ولينكس',
            'السعر / الترخيص': 'مجاني / مملوك',
            'الفرق الرئيسي': 'مشغّل نماذج وخادم محلي؛ واجهة خلفية اختيارية لـ Ultimate',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل هناك إصدار أرخص من SpiritBox؟',
            a: 'نعم. بحسب مقارنة الإصدارات لدى المطوّر، يبدأ سعر Basic من $0 (والمبلغ تختاره أنت) ويبلغ سعر Pro $49 USD دفعة واحدة؛ ويضيف Pro ردودًا منطوقة اختيارية عبر Piper ويحتاج إلى LM Studio إضافةً إلى حزمة Docker من خدمتين. ولا تتناول هذه المراجعة أيًّا منهما.',
          },
          {
            q: 'هل يمكنني استرداد المبلغ؟',
            a: 'لا تذكر صفحة العرض سياسة استرداد خاصة بها. وتقول سياسات المشتري إن طلبات الاسترداد تُعالَج عبر طلب Gumroad والشروط المعروضة عند الشراء، فاقرأها قبل الدفع.',
          },
          {
            q: 'هل يمكنني استخدامه تجاريًّا أو إعادة بيعه؟',
            a: 'تسمح سياسات المشتري بالتعديل الشخصي واستكشاف الأخطاء، لكن إعادة التوزيع التجاري أو إعادة البيع أو النشر بعلامة بيضاء أو تقديم SpiritBox بوصفه منتجك الخاص تتطلب إذنًا كتابيًّا منفصلًا.',
          },
          {
            q: 'كيف أتأكد من سلامة التنزيل؟',
            a: 'قارن المجموع الاختباري SHA-256 للملف SpiritBox_Ultimate_v1.12.14_R7.14-rc1_Windows.zip (82,739,959 بايت) بالقيمة المنشورة في صفحة أدلة الإصدار قبل فتح الأرشيف.',
          },
          {
            q: 'هل هذه المراجعة برعاية؟',
            a: 'طلب المطوّر إدراجًا تحريريًّا غير مدفوع فقط، ولا تحتوي هذه الصفحة على أي رابط إحالة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'SpiritBox Ultimate R7 عرض وصول مبكر محدود النطاق ومصرَّح بتحفظاته بوضوح، موجّه لمستخدمي ويندوز التقنيين الذين يريدون تجربة محرك محلي مضمّن مع Guides ومحادثات محفوظة وردود منطوقة، اختياريًا إلى جانب LM Studio. ووازن ذلك مع متطلبات Docker وWSL2 والبنود التي لا تغطيها أدلة الإصدار وغياب الاختبار العملي هنا. ومن يحتاج فقط إلى محادثات محفوظة وإعدادات مسبقة للمطالبات يمكنه البقاء مع [LM Studio](/ar/power-local-llm/lm-studio-review)، ومن يريد مساعدًا مغلّفًا يعمل دون اتصال يمكنه مقارنة [FriedrichAI](/ar/power-local-llm/friedrichai-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[عرض SpiritBox Ultimate](https://spiritbox.ca/ultimate.html) — سعر R7 والإصدار والنطاق وحدود الاختبار.',
          '[قائمة إعداد Ultimate](https://spiritbox.ca/lm-studio-ultimate-checklist.html) — الخطوات والمتطلبات وحالة التحقق.',
          '[أدلة إصدار R7](https://spiritbox.ca/release-status.html) — تسمية الإصدار والأرشيف والمجموع الاختباري والبنود التي جرى التحقق منها وتلك التي لم يجرِ.',
          '[المتطلبات](https://spiritbox.ca/requirements.html) — ملاحظات نظام التشغيل والحاويات والمحرك والعتاد لكل إصدار.',
          '[الخصوصية](https://spiritbox.ca/privacy.html) و[سياسات المشتري](https://spiritbox.ca/buyer-policies.html) — تدفق البيانات والاسترداد والترخيص وشروط الدعم.',
          '[إصدارات SpiritBox](https://spiritbox.ca/products.html) — مقارنة الإصدارات والأسعار ونتائج قوائم التحقق التي أبلغ عنها المطوّر.',
          '[SpiritBox Ultimate على Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo) — سعر الدفع بالدولار الأمريكي.',
          'تعليق المطوّر — قدّمه Ryan Lucas عبر البريد الإلكتروني في أكتوبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — مشغّل النماذج والخادم المحلي الاختياري الذي يمكن لـ SpiritBox Ultimate الاتصال به.',
          '[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق دردشة سطح مكتب مجاني ومفتوح المصدر.',
          '[مراجعة GPT4All](/ar/power-local-llm/gpt4all-review) — تطبيق سطح مكتب بترخيص MIT مع دردشة مستندات.',
          '[مراجعة FriedrichAI](/ar/power-local-llm/friedrichai-review) — مساعد ويندوز يعمل دون اتصال ويُشترى مرة واحدة على Steam.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-16',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/spiritbox-ultimate-review-hero-zh.webp',
    title: 'SpiritBox Ultimate 评测：Windows 抢先体验版本地 AI 应用',
    seoTitle: 'SpiritBox Ultimate 评测：R7 抢先体验版',
    intro: 'SpiritBox Ultimate 是一款独立的 Windows 应用，为运行本地 AI 的人整合 Guide 对话、已保存聊天和语音回复。本评测针对当前版本 SpiritBox Ultimate 1.12.14 / R7.14-rc1，这是一个需要 Docker Desktop 和 WSL2 的 Windows 抢先体验（Early Access）包；其内置的 spiritbox-llm 引擎是主要聊天后端，LM Studio 为可选。内容依据开发者的 [Ultimate 产品页](https://spiritbox.ca/ultimate.html)、[系统要求](https://spiritbox.ca/requirements.html)和[发布证据](https://spiritbox.ca/release-status.html)，以及开发者 Ryan Lucas 的留言。PromptQuorum 没有安装或测试过该软件。',
    metaDescription: 'SpiritBox Ultimate 评测：Windows 抢先体验应用，含 Guide 对话、已保存聊天和语音回复。内置引擎，LM Studio 可选，并列出测试局限。',
    twitterDescription: 'SpiritBox Ultimate R7 评测：Windows 抢先体验应用，含 Guide 对话、已保存聊天和语音回复。内置引擎，LM Studio 可选，需要 Docker。',
    audience: '想准确了解 SpiritBox Ultimate R7 涵盖什么、需要什么以及哪些内容尚未验证的 Windows 技术用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'SpiritBox Ultimate 评测',
    targetKeywords: [
      'spiritbox ultimate 评测',
      'spiritbox ultimate lm studio',
      'spiritbox ultimate r7',
      'spiritbox 抢先体验 windows',
      'lm studio 语音回复',
      'lm studio docker 界面',
      'spiritbox vs lm studio',
    ],
    current_models_mentioned: [
      'GPT-OSS 20B',
      'Qwen3-14B',
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'Docker Desktop',
      'WSL2',
    ],
    leadAnswerBlock: '**SpiritBox Ultimate 1.12.14 / R7.14-rc1 是一款 Windows 抢先体验应用，整合 Guide 对话、已保存聊天和语音回复，以内置的 spiritbox-llm 引擎为主要聊天后端，LM Studio 为可选后端。** 它面向熟悉 Docker 的 Windows 技术用户；开发者的发布证据称，付费结账、全新 Docker 安装和新的语音生成均未覆盖。',
    quickAnswerTop: {
      zh: {
        question: 'SpiritBox Ultimate 是一套完整的本地 AI 工作站吗？',
        answer: '不是，就当前下载包而言不是。开发者的系统要求页称其为“Limited core release”，完整工作站功能和其他硬件配置仍未经验证。',
        bullets: [
          '仅支持 Windows 10 或 11；不含对 macOS、Linux、纯 CPU、AMD GPU 和 Intel GPU 的客户支持。',
          '抢先体验期间的邮件支持仅尽力而为，不保证响应时间。',
          '清单从文档中的 Minimal 配置档开始，并要求解压到一个全新的空文件夹。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速解答',
        anchor: 'quick-answer',
      },
      {
        label: 'SpiritBox Ultimate 是什么?',
        anchor: 'what-is-spiritbox-ultimate',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '要求与设置',
        anchor: 'requirements-setup',
      },
      {
        label: '安装包包含与不包含的内容',
        anchor: 'package-scope',
      },
      {
        label: '隐私与数据流向',
        anchor: 'privacy',
      },
      {
        label: '测试状态与局限',
        anchor: 'testing-status',
      },
      {
        label: '来自开发者',
        anchor: 'from-the-maker',
      },
      {
        label: '适合谁使用',
        anchor: 'who-should-use',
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
            text: 'SpiritBox Ultimate 是一款独立的 Windows 应用，目前处于抢先体验阶段，自带聊天引擎，并可选择连接 LM Studio。',
          },
          {
            type: 'plain-terms',
            text: '你下载应用并自备模型；SpiritBox Ultimate 提供界面、内置的 spiritbox-llm 引擎和基于 Docker 的部署，开发者也明确说明了哪些部分尚未测试。',
          },
        ],
        items: [
          '价格与许可：通过 Gumroad 一次性购买，$199 USD；购买后可按随附许可使用所交付的版本。',
          '前提条件：带 WSL2 和 Linux 容器的 Docker Desktop；LM Studio 模型和服务器为可选。',
          '安装包：一个 Windows zip，含应用、安装脚本和指南（QUICK_START.md、UPDATING.md、LMSTUDIO_FIRST.md）；模型另行获取。',
          '开发者：来自加拿大艾伯塔省的 Ryan Lucas，他称此版本面向有技术基础的 Windows 用户。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据开发者的 Ultimate 产品页、设置清单、系统要求、发布证据、隐私与政策页面，以及开发者的一则留言。PromptQuorum 没有安装或测试过 SpiritBox Ultimate。',
          },
        ],
      },
      overview: {
        id: 'what-is-spiritbox-ultimate',
        title: 'SpiritBox Ultimate 是什么?',
        content: [
          '**SpiritBox Ultimate 是一款独立的 Windows 应用，在同一界面中提供 Guide 对话、已保存聊天和语音回复；其内置的 spiritbox-llm 引擎是主要后端，你已在运行的 LM Studio 模型和服务器为可选。**',
          '在 SpiritBox 中，Guide 是一组可重复使用的对话指令，详见开发者的 [Ultimate 产品页](https://spiritbox.ca/ultimate.html)。开发者的[版本对比页](https://spiritbox.ca/products.html)把 Basic 定位为带自定义 guide 的免费本地聊天，Pro 为自然语音与专注对话，Ultimate 为功能更广的本地 AI 工作站；本评测只涵盖 Ultimate。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**SpiritBox Ultimate R7 是通过 Gumroad 一次性购买的 Windows 下载包，售价 $199 USD。**',
        ],
        columns: [
          '项目',
          '获取途径',
        ],
        rows: [
          {
            '项目': '购买',
            '获取途径': '[Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo)，$199 USD',
          },
          {
            '项目': '网站',
            '获取途径': '[SpiritBox Ultimate 页面](https://spiritbox.ca/ultimate.html)',
          },
          {
            '项目': '购买者清单',
            '获取途径': '[设置清单](https://spiritbox.ca/lm-studio-ultimate-checklist.html)',
          },
          {
            '项目': '发布证据',
            '获取途径': '[R7 发布证据](https://spiritbox.ca/release-status.html)',
          },
          {
            '项目': '隐私政策',
            '获取途径': '[SpiritBox 隐私页面](https://spiritbox.ca/privacy.html)',
          },
          {
            '项目': '购买条款',
            '获取途径': '[购买者政策](https://spiritbox.ca/buyer-policies.html)',
          },
          {
            '项目': '其他版本',
            '获取途径': '[版本对比](https://spiritbox.ca/products.html)',
          },
        ],
        note: '版本：SpiritBox Ultimate 1.12.14 / R7.14-rc1（Windows 抢先体验，zip 大小 82,739,959 字节），依据开发者的发布证据页面，该页面未给出发布日期。设置方式是解压 zip 压缩包并按随附脚本和指南操作；资料中没有安装向导的描述，并且需要开发者级环境（Docker Desktop、WSL2）。抢先体验期间的邮件支持尽力而为，不保证响应时间、可用性或安装成功。',
      },
      requirements: {
        id: 'requirements-setup',
        title: '要求与设置',
        content: [
          '**R7 需要 Windows 10 或 11，以及带 Compose、WSL2 和 Linux 容器的 Docker Desktop；内置的 spiritbox-llm 引擎为主，LM Studio 为可选，macOS 和 Linux 未经验证。**',
          '硬件要求并不固定。该版本没有设定通用的 RAM 或 VRAM 下限；是否适用取决于所选模型、上下文长度和其他运行中的负载，且不含对纯 CPU、AMD GPU 和 Intel GPU 的客户支持。模型需另行下载。首次下载和可选集成需要联网，但核心本地使用不需要 SpiritBox 云账户。',
          '以下步骤依据开发者的清单和更新说明；PromptQuorum 没有执行过。',
        ],
        numberedItems: [
          {
            title: '安装或检查 Docker Desktop',
            whyItMatters: '文档中的路线需要 WSL2 和 Linux 容器；参见 [Docker 的 Windows 安装说明](https://docs.docker.com/desktop/setup/install/windows-install/)。',
          },
          {
            title: '先备份，再解压到全新的空文件夹',
            whyItMatters: '对于已有安装，产品页说明：阅读 UPDATING.md，把新版本解压到新文件夹，不要用相同容器名再运行第二个安装，备份数据，且不要删除 Docker 卷。',
          },
          {
            title: '从 Minimal 配置档和 QUICK_START.md 开始',
            whyItMatters: '新安装按安装包自带的 QUICK_START.md 操作，它从 Minimal 配置档开始。',
          },
          {
            title: '可选：确认模型能在 LM Studio 聊天中正常工作',
            whyItMatters: '若走 LM Studio 路线，请从 Developer 标签页启动其服务器，并记下模型标识符和服务器地址；参见 [LM Studio 服务器文档](https://lmstudio.ai/docs/developer/core/server)。聊天能用并不能证明 SpiritBox 能连上服务器。',
          },
          {
            title: '可选：按 LMSTUDIO_FIRST.md 操作',
            whyItMatters: '安装包自带的指南涵盖了 LM Studio 路线的连接步骤。',
          },
        ],
      },
      scope: {
        id: 'package-scope',
        title: '安装包包含与不包含的内容',
        content: [
          '**R7 下载包是一个 Windows zip，涵盖 Guide 对话、已保存聊天、基于 Piper 的本地语音回复和内置的 spiritbox-llm 引擎，另附安装脚本和指南。**',
        ],
        items: [
          '**模型。** 不包含；模型文件另行提供，应与你的硬件相匹配。',
          '**工作流套件。** ComfyUI 和 n8n 需要单独设置，并非作为经过测试的套件提供；完整的检索或图谱功能、VoiceLab 训练以及 Telegram 或 n8n 实时工作流同样需要单独配置。',
          '**可选服务。** F5 需要单独设置，个人声音和参考文件不在范围内，视频未经验证。',
          '**应避免的描述。** 应开发者要求，本评测不把该下载包描述为经过验证的多服务 AI 工作站、已证实的 GPU 编排系统或开箱即用的 RAG 或自动化套件；发布证据并不支持这些说法。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与数据流向',
        content: [
          '**隐私页面称，SpiritBox 的设计是让核心推理、对话、项目文件和数据库保留在你所控制的系统上，而数据的实际存放位置需要由最终通过验证的包来说明。**',
          '可选功能在配置或使用时可能把数据发送给第三方：页面列出了模型获取、网页搜索、Telegram、软件更新、外部 API、结账、电子邮件和支持工具。该政策被标注为通俗语言草稿，没有涉及遥测，除网站署名 Ryan Lucas 外也未指明数据控制者。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的声明，不是审计结果。PromptQuorum 没有检查网络流量；处理机密数据的用户应在关闭可选集成的情况下进行测试。',
          },
        ],
      },
      testing: {
        id: 'testing-status',
        title: '测试状态与局限',
        content: [
          '**开发者对 R7.14-rc1 的发布证据称，付费结账、全新 Docker 安装、新的语音生成和实时自动化服务均未覆盖，PromptQuorum 也没有测试过它。**',
        ],
        items: [
          '**已验证（开发者自述）。** 发布证据页面称，从 Gumroad 卖家处下载的文件与发布校验和一致，并且从 1.12.12 的隔离 Windows 更新（含回滚）恢复了全部 600 个原始文件。',
          '**浏览器检查（开发者自述）。** 离线浏览器检查确认了刷新后已保存语音的回放、音频缺失时的明确报错，以及文件恢复后回放成功；Proposal、Checklist 和 Repurpose 现在刷新后仍会显示待处理的请求。',
          '**更早的清单（开发者自述）。** 开发者的版本对比页称，内置 Qwen3-14B 的清单在 R7.6 通过，可选的 LM Studio GPT-OSS 20B 摘要和重启持久性在 R7.7 通过。',
          '**未覆盖。** 付费结账、全新 Docker 安装、新的语音生成和实时自动化服务。',
          '**未经验证。** 完整工作站功能、可选的 Full 集成、视频、文档召回、ComfyUI，以及纯 CPU、AMD GPU、Intel GPU、macOS 和 Linux 配置。',
          '**未说明。** 资料中没有给出发布日期，也没有提到代码签名或 SmartScreen 的行为。',
        ],
        callouts: [
          {
            type: 'note',
            text: '开发者的清单声明，它不是安装认证，也不能证明你的硬件和模型配置一定可以工作。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          'SpiritBox 的开发者 Ryan Lucas 于 2026 年 10 月（当时的当前版本为 R6）为本评测提供了以下留言。内容作为开发者本人的原话呈现，并非 PromptQuorum 的独立编辑评价：',
          '“SpiritBox Ultimate 的想法，是为运行本地 AI 的人，把 Guide 式对话、已保存聊天和语音回复集中到一个界面里。当前的抢先体验版面向已经在运行 LM Studio、且熟悉 Docker 的 Windows 用户。眼下的首要任务，是让这一核心体验变得可靠，并清楚地记录哪些已经验证、哪些尚未验证。”',
        ],
        note: '— Ryan Lucas，开发者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**熟悉 Docker 的 Windows 技术用户，无论是否已有 LM Studio 环境。**',
          '**想在依赖它之前先完整试用这套组合的购买者。**',
          '**Mac 或 Linux 用户，以及想要现成安装程序的人，请看下面的替代方案。**',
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
            '应用': '[FriedrichAI](/zh/power-local-llm/friedrichai-review)',
            '平台': 'Windows',
            '价格 / 许可证': '$9.99 USD / 专有',
            '主要区别': '自带运行时的离线助手，在 Steam 上销售',
          },
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / Apache 2.0(变体)',
            '主要区别': '开源桌面聊天,支持 MCP 和本地 API 服务器',
          },
          {
            '应用': '[GPT4All](/zh/power-local-llm/gpt4all-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '开源桌面应用,支持本地文档聊天',
          },
          {
            '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / 专有',
            '主要区别': '模型运行器和本地服务器；Ultimate 的可选后端',
          },
        ],
        note: '竞品信息变化频繁；请到各应用自己的页面确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '有更便宜的 SpiritBox 版本吗?',
            a: '有。据开发者的版本对比页，Basic 起价 $0（自定价格），Pro 为 $49 USD 一次性购买；Pro 增加可选的 Piper 语音回复，需要 LM Studio 和一个两服务的 Docker 组合。本评测不涵盖这两个版本。',
          },
          {
            q: '可以退款吗?',
            a: '产品页没有写明自己的退款政策。购买者政策称，退款请求通过 Gumroad 订单以及购买时显示的条款处理，请在付款前阅读。',
          },
          {
            q: '可以商用或转售吗?',
            a: '购买者政策允许个人修改和排错，但商业再分发、转售、贴牌部署，或把 SpiritBox 当作自己的产品展示，都需要另行取得书面许可。',
          },
          {
            q: '如何确认我下载的文件完整?',
            a: '打开压缩包之前，请把 SpiritBox_Ultimate_v1.12.14_R7.14-rc1_Windows.zip（82,739,959 字节）的 SHA-256 校验和与发布证据页面上的值进行比对。',
          },
          {
            q: '这篇评测有赞助吗?',
            a: '开发者只要求不付费的编辑收录，本页面不含任何联盟链接。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'SpiritBox Ultimate R7 是一个范围有限、局限说明坦率的抢先体验产品，适合想试用内置本地引擎，以及 Guide、已保存聊天和语音回复的 Windows 技术用户，也可搭配 LM Studio。请把它与 Docker 和 WSL2 的前提条件、发布证据未覆盖的内容以及本站没有实机测试这一点一并权衡。只需要已保存聊天和提示词预设的读者可以继续使用 [LM Studio](/zh/power-local-llm/lm-studio-review)，想要打包好的离线助手的读者可以比较 [FriedrichAI](/zh/power-local-llm/friedrichai-review)。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[SpiritBox Ultimate 产品页](https://spiritbox.ca/ultimate.html) — R7 的价格、版本、范围和测试局限。',
          '[Ultimate 设置清单](https://spiritbox.ca/lm-studio-ultimate-checklist.html) — 步骤、要求和验证状态。',
          '[R7 发布证据](https://spiritbox.ca/release-status.html) — 版本标签、压缩包、校验和，以及已验证与未验证的项目。',
          '[系统要求](https://spiritbox.ca/requirements.html) — 各版本的操作系统、容器、引擎和硬件说明。',
          '[隐私](https://spiritbox.ca/privacy.html)和[购买政策](https://spiritbox.ca/buyer-policies.html) — 数据流向、退款、许可和支持条款。',
          '[SpiritBox 版本介绍](https://spiritbox.ca/products.html) — 版本对比、价格和开发者自述的清单结果。',
          '[Gumroad 上的 SpiritBox Ultimate](https://spiritadmin5.gumroad.com/l/yseqxo) — 以美元计的结账价格。',
          '开发者留言 — 由 Ryan Lucas 于 2026 年 10 月通过电子邮件提供。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — SpiritBox Ultimate 可选连接的模型运行器和本地服务器。',
          '[Jan 评测](/zh/power-local-llm/jan-review) — 免费的开源桌面聊天应用。',
          '[GPT4All 评测](/zh/power-local-llm/gpt4all-review) — 采用 MIT 许可、支持文档聊天的桌面应用。',
          '[FriedrichAI 评测](/zh/power-local-llm/friedrichai-review) — 在 Steam 上一次性购买的 Windows 离线助手。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-16',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/spiritbox-ultimate-review-hero-ko.webp',
    title: 'SpiritBox Ultimate 리뷰: Windows 얼리 액세스 로컬 AI 앱',
    seoTitle: 'SpiritBox Ultimate 리뷰: R7 얼리 액세스',
    intro: 'SpiritBox Ultimate는 로컬 AI를 운영하는 사람들을 위해 Guide 기반 대화, 저장된 채팅, 음성 답변을 하나로 묶은 별도의 Windows 애플리케이션입니다. 이 리뷰는 현재 제공 중인 SpiritBox Ultimate 1.12.14 / R7.14-rc1, 즉 Docker Desktop과 WSL2가 필요한 Windows 얼리 액세스(Early Access) 패키지를 다룹니다. 번들된 spiritbox-llm 엔진이 기본 채팅 백엔드이고 LM Studio는 선택 사항입니다. 개발자의 [Ultimate 제품 페이지](https://spiritbox.ca/ultimate.html), [요구 사항](https://spiritbox.ca/requirements.html), [릴리스 증거](https://spiritbox.ca/release-status.html)와 개발자 Ryan Lucas의 코멘트를 근거로 합니다. PromptQuorum은 이 소프트웨어를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'SpiritBox Ultimate 리뷰: Guide, 저장된 채팅, 음성 답변을 갖춘 Windows 얼리 액세스 앱. 번들 엔진 탑재, LM Studio는 선택, 테스트 한계를 정리했습니다.',
    twitterDescription: 'SpiritBox Ultimate R7 리뷰: Guide, 저장된 채팅, 음성 답변을 갖춘 Windows 얼리 액세스 앱. 번들 엔진 탑재, LM Studio는 선택이며 Docker가 필요합니다.',
    audience: 'SpiritBox Ultimate R7 제공 내용이 무엇을 포함하고, 무엇을 요구하며, 무엇이 검증되지 않았는지 정확히 알고 싶은 기술 성향의 Windows 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'SpiritBox Ultimate 리뷰',
    targetKeywords: [
      'spiritbox ultimate 리뷰',
      'spiritbox ultimate lm studio',
      'spiritbox ultimate r7',
      'spiritbox 얼리 액세스 windows',
      'lm studio 음성 답변',
      'lm studio docker 인터페이스',
      'spiritbox vs lm studio',
    ],
    current_models_mentioned: [
      'GPT-OSS 20B',
      'Qwen3-14B',
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'Docker Desktop',
      'WSL2',
    ],
    leadAnswerBlock: '**SpiritBox Ultimate 1.12.14 / R7.14-rc1은 Guide 기반 대화, 저장된 채팅, 음성 답변을 결합한 Windows 얼리 액세스 애플리케이션으로, 번들된 spiritbox-llm 엔진이 기본 채팅 백엔드이고 LM Studio는 선택 백엔드입니다.** Docker에 익숙한 기술 성향의 Windows 사용자를 대상으로 하며, 개발자의 릴리스 증거는 유료 결제 과정, 깨끗한 Docker 설치, 새 음성 생성을 검증 범위 밖으로 명시합니다.',
    quickAnswerTop: {
      ko: {
        question: 'SpiritBox Ultimate는 완성된 로컬 AI 워크스테이션입니까?',
        answer: '아니요, 현재 다운로드는 그렇지 않습니다. 개발자의 요구 사항 페이지는 이를 “Limited core release”라고 부르며, 전체 워크스테이션 기능과 그 밖의 하드웨어 구성은 검증되지 않은 상태로 남아 있습니다.',
        bullets: [
          'Windows 10 또는 11만 지원하며 macOS, Linux, CPU 전용, AMD GPU, Intel GPU에 대한 고객 지원은 포함되지 않습니다.',
          '얼리 액세스 기간의 이메일 지원은 최선 노력 방식이며 응답 시간은 보장되지 않습니다.',
          '체크리스트는 문서화된 Minimal 프로필을 새 빈 폴더에 풀어 시작하도록 안내합니다.',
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
        label: 'SpiritBox Ultimate란 무엇인가?',
        anchor: 'what-is-spiritbox-ultimate',
      },
      {
        label: '어디서 받나요?',
        anchor: 'get-it',
      },
      {
        label: '요구 사항과 설정',
        anchor: 'requirements-setup',
      },
      {
        label: '패키지에 포함된 것과 제외된 것',
        anchor: 'package-scope',
      },
      {
        label: '개인정보와 데이터 흐름',
        anchor: 'privacy',
      },
      {
        label: '테스트 현황과 한계',
        anchor: 'testing-status',
      },
      {
        label: '개발자의 말',
        anchor: 'from-the-maker',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '경쟁 앱과 대안',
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
        label: '관련 읽을거리',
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
            text: 'SpiritBox Ultimate는 현재 얼리 액세스 중인 별도의 Windows 애플리케이션으로, 자체 채팅 엔진을 포함하며 LM Studio에는 선택적으로 연결할 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '애플리케이션을 내려받고 모델은 직접 준비합니다. SpiritBox Ultimate는 인터페이스, 번들된 spiritbox-llm 엔진, Docker 기반 설정을 제공하며, 아직 테스트되지 않은 부분은 개발자가 직접 분명히 밝힙니다.',
          },
        ],
        items: [
          '가격과 라이선스: Gumroad에서 한 번 결제하는 $199 USD이며, 구매하면 포함된 라이선스에 따라 제공된 에디션을 사용할 수 있습니다.',
          '사전 요구 사항: WSL2와 Linux 컨테이너를 갖춘 Docker Desktop. LM Studio 모델과 서버는 선택 사항입니다.',
          '패키지: 애플리케이션, 설치 스크립트, 안내서(QUICK_START.md, UPDATING.md, LMSTUDIO_FIRST.md)를 담은 Windows용 zip. 모델은 별도입니다.',
          '개발자: 캐나다 앨버타 주의 Ryan Lucas이며, 이 릴리스를 기술에 익숙한 Windows 사용자 대상이라고 설명합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 개발자의 Ultimate 제품 페이지, 설정 체크리스트, 요구 사항, 릴리스 증거, 개인정보 및 정책 페이지와 개발자의 코멘트를 근거로 합니다. PromptQuorum은 SpiritBox Ultimate를 설치하거나 테스트하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-spiritbox-ultimate',
        title: 'SpiritBox Ultimate란 무엇인가?',
        content: [
          '**SpiritBox Ultimate는 Guide 기반 대화, 저장된 채팅, 음성 답변을 하나의 인터페이스에 더하는 별도의 Windows 애플리케이션으로, 번들된 spiritbox-llm 엔진이 기본 백엔드이며 이미 운영 중인 LM Studio 모델과 서버는 선택 사항입니다.**',
          'SpiritBox에서 Guide는 재사용할 수 있는 대화 지침 묶음으로, 개발자의 [Ultimate 제품 페이지](https://spiritbox.ca/ultimate.html)에 설명되어 있습니다. 개발자의 [에디션 비교](https://spiritbox.ca/products.html)는 Basic을 맞춤 guide가 있는 무료 로컬 채팅, Pro를 자연스러운 음성과 집중 대화, Ultimate를 확장된 로컬 AI 워크스테이션으로 소개합니다. 이 리뷰는 Ultimate만 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '어디서 받나요?',
        content: [
          '**SpiritBox Ultimate R7은 Gumroad에서 $199 USD에 한 번 결제하는 Windows 다운로드입니다.**',
        ],
        columns: [
          '항목',
          '받는 곳',
        ],
        rows: [
          {
            '항목': '구매',
            '받는 곳': '[Gumroad](https://spiritadmin5.gumroad.com/l/yseqxo), $199 USD',
          },
          {
            '항목': '웹사이트',
            '받는 곳': '[SpiritBox Ultimate 페이지](https://spiritbox.ca/ultimate.html)',
          },
          {
            '항목': '구매자 체크리스트',
            '받는 곳': '[설정 체크리스트](https://spiritbox.ca/lm-studio-ultimate-checklist.html)',
          },
          {
            '항목': '릴리스 증거',
            '받는 곳': '[R7 릴리스 증거](https://spiritbox.ca/release-status.html)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 곳': '[SpiritBox 개인정보 페이지](https://spiritbox.ca/privacy.html)',
          },
          {
            '항목': '구매 조건',
            '받는 곳': '[구매자 정책](https://spiritbox.ca/buyer-policies.html)',
          },
          {
            '항목': '다른 에디션',
            '받는 곳': '[에디션 비교](https://spiritbox.ca/products.html)',
          },
        ],
        note: '버전: SpiritBox Ultimate 1.12.14 / R7.14-rc1(Windows 얼리 액세스, 82,739,959바이트 zip), 개발자의 릴리스 증거 페이지 기준이며 이 페이지에는 출시일이 적혀 있지 않습니다. 설정은 zip 압축 파일을 풀고 포함된 스크립트와 안내를 따르는 방식이며, 출처에는 설치 마법사에 대한 설명이 없고 개발자 수준의 환경(Docker Desktop, WSL2)이 필요합니다. 얼리 액세스 기간의 이메일 지원은 최선 노력 방식이며 응답 시간, 가동 시간, 설치 성공은 보장되지 않습니다.',
      },
      requirements: {
        id: 'requirements-setup',
        title: '요구 사항과 설정',
        content: [
          '**R7에는 Windows 10 또는 11과 Compose, WSL2, Linux 컨테이너를 갖춘 Docker Desktop이 필요합니다. 번들된 spiritbox-llm 엔진이 기본이고 LM Studio는 선택 사항이며, macOS와 Linux는 검증되지 않았습니다.**',
          '하드웨어는 고정되어 있지 않습니다. 이 릴리스는 일반적인 RAM 또는 VRAM 최소 사양을 정하지 않았으며, 적합 여부는 선택한 모델, 컨텍스트 길이, 함께 실행되는 다른 작업에 따라 달라집니다. CPU 전용, AMD GPU, Intel GPU에 대한 고객 지원은 포함되지 않습니다. 모델은 별도로 내려받습니다. 최초 다운로드와 선택적 연동에는 인터넷이 필요하지만, 로컬 핵심 사용에는 SpiritBox 클라우드 계정이 필요하지 않습니다.',
          '아래 단계는 개발자의 체크리스트와 업데이트 안내를 따른 것이며, PromptQuorum은 실행해 보지 않았습니다.',
        ],
        numberedItems: [
          {
            title: 'Docker Desktop을 설치하거나 확인합니다',
            whyItMatters: '문서화된 경로에는 WSL2와 Linux 컨테이너가 필요합니다. [Docker의 Windows 설치 안내](https://docs.docker.com/desktop/setup/install/windows-install/)를 참고하십시오.',
          },
          {
            title: '백업한 뒤 새 빈 폴더에 압축을 풉니다',
            whyItMatters: '기존 설치가 있다면 제품 페이지는 UPDATING.md를 읽고, 새 릴리스를 새 폴더에 풀고, 같은 컨테이너 이름으로 두 번째 설치를 실행하지 말고, 데이터를 백업하고, Docker 볼륨을 삭제하지 말라고 안내합니다.',
          },
          {
            title: 'Minimal 프로필과 QUICK_START.md로 시작합니다',
            whyItMatters: '새 설치는 패키지에 포함된 QUICK_START.md를 따르며, 이 문서는 Minimal 프로필로 시작합니다.',
          },
          {
            title: '선택: LM Studio 채팅에서 모델이 작동하는지 확인합니다',
            whyItMatters: 'LM Studio 경로를 쓰려면 Developer 탭에서 서버를 시작하고 모델 식별자와 서버 주소를 기록합니다. [LM Studio 서버 문서](https://lmstudio.ai/docs/developer/core/server)를 참고하십시오. 채팅이 작동하더라도 SpiritBox가 서버에 접속할 수 있다는 증거는 아닙니다.',
          },
          {
            title: '선택: LMSTUDIO_FIRST.md를 따릅니다',
            whyItMatters: '패키지에 포함된 안내서에 LM Studio 경로의 연결 단계가 담겨 있습니다.',
          },
        ],
      },
      scope: {
        id: 'package-scope',
        title: '패키지에 포함된 것과 제외된 것',
        content: [
          '**R7 다운로드는 Guide 기반 대화, 저장된 채팅, Piper 기반 로컬 음성 답변, 번들된 spiritbox-llm 엔진을 담은 Windows용 zip이며, 설치 스크립트와 안내서가 함께 들어 있습니다.**',
        ],
        items: [
          '**모델.** 포함되지 않습니다. 모델 파일은 별도로 제공되며 사용 중인 하드웨어에 맞춰 선택해야 합니다.',
          '**워크플로 번들.** ComfyUI와 n8n은 별도 설정이 필요하며 테스트된 번들로 제공되지 않습니다. 전체 검색 또는 그래프 기능, VoiceLab 학습, Telegram 또는 n8n 실시간 워크플로도 별도 구성이 필요합니다.',
          '**선택 서비스.** F5는 별도 설정이 필요하고, 개인 음성과 참조 파일은 제외되며, 동영상은 검증되지 않았습니다.',
          '**피하는 표현.** 개발자의 요청에 따라 이 리뷰는 해당 다운로드를 검증된 멀티 서비스 AI 워크스테이션, 입증된 GPU 오케스트레이션 시스템, 바로 쓸 수 있는 RAG 또는 자동화 번들로 설명하지 않습니다. 릴리스 증거가 이러한 설명을 뒷받침하지 않기 때문입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 데이터 흐름',
        content: [
          '**개인정보 페이지에 따르면 SpiritBox는 핵심 추론, 대화, 프로젝트 파일, 데이터베이스를 사용자가 관리하는 시스템에 두도록 설계되었으며, 실제 데이터 위치는 최종 검증된 패키지에서 문서화되어야 합니다.**',
          '선택 기능은 설정하거나 사용할 때 데이터를 제3자에게 보낼 수 있습니다. 페이지는 모델 확보, 웹 검색, Telegram, 소프트웨어 업데이트, 외부 API, 결제, 이메일, 지원 도구를 나열합니다. 이 정책은 쉬운 말로 쓴 초안으로 표시되어 있고, 텔레메트리는 다루지 않으며, 사이트에 표기된 Ryan Lucas 외에 데이터 관리자를 명시하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자의 선언이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았으므로, 기밀 데이터를 다루는 경우 선택 연동을 끈 상태에서 테스트하십시오.',
          },
        ],
      },
      testing: {
        id: 'testing-status',
        title: '테스트 현황과 한계',
        content: [
          '**개발자의 R7.14-rc1 릴리스 증거는 유료 결제 과정, 깨끗한 Docker 설치, 새 음성 생성, 실시간 자동화 서비스를 검증 범위 밖으로 명시하며, PromptQuorum도 테스트하지 않았습니다.**',
        ],
        items: [
          '**확인됨(개발자 보고).** 릴리스 증거 페이지에 따르면 Gumroad 판매자 다운로드가 릴리스 체크섬과 일치했고, 1.12.12에서의 격리된 Windows 업데이트(롤백 포함)로 원본 파일 600개가 모두 복원되었습니다.',
          '**브라우저 확인(개발자 보고).** 오프라인 브라우저 확인에서 새로 고침 후 저장된 음성 재생, 오디오가 없을 때의 명확한 오류, 파일 복원 후의 재생 성공이 확인되었습니다. Proposal, Checklist, Repurpose는 이제 새로 고침 후에도 대기 중인 요청을 계속 보여 줍니다.',
          '**이전 체크리스트(개발자 보고).** 개발자의 에디션 비교에 따르면 번들 Qwen3-14B 체크리스트는 R7.6에서, 선택 사항인 LM Studio GPT-OSS 20B 요약과 재시작 후 유지는 R7.7에서 통과했습니다.',
          '**범위 밖.** 유료 결제 과정, 깨끗한 Docker 설치, 새 음성 생성, 실시간 자동화 서비스.',
          '**검증되지 않음.** 전체 워크스테이션 기능, 선택 사항인 Full 연동, 동영상, 문서 불러오기, ComfyUI, 그리고 CPU 전용·AMD GPU·Intel GPU·macOS·Linux 구성.',
          '**명시되지 않음.** 출처에는 출시일이 없으며 코드 서명이나 SmartScreen 동작에 대한 언급도 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발자의 체크리스트는 이것이 설치 인증이 아니며, 사용자의 하드웨어와 모델 구성이 작동한다는 증거도 아니라고 밝히고 있습니다.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          'SpiritBox 개발자 Ryan Lucas가 현재 제공 버전이 R6이던 2026년 10월에 이 리뷰를 위해 다음 코멘트를 보내 왔습니다. 개발자 본인의 말로 소개하는 것이며 PromptQuorum의 독립적인 편집 평가가 아닙니다.',
          '"SpiritBox Ultimate의 취지는 로컬 AI를 운영하는 사람들을 위해 Guide 기반 대화, 저장된 채팅, 음성 답변을 하나의 인터페이스로 모으는 것입니다. 현재 얼리 액세스 릴리스는 이미 LM Studio를 운영하고 있고 Docker에 익숙한 Windows 사용자를 대상으로 합니다. 당장의 우선순위는 이 핵심 경험을 믿을 수 있게 만들고, 무엇이 검증되었고 무엇이 검증되지 않았는지 명확히 문서화하는 것입니다."',
        ],
        note: '— Ryan Lucas, 개발자',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Docker에 익숙한 기술 성향의 Windows 사용자(기존 LM Studio 환경 유무와 관계없음).**',
          '**이 조합 전체를 믿고 쓰기 전에 시험해 보려는 구매자.**',
          '**Mac이나 Linux 사용자, 완성된 설치 프로그램을 원하는 분은 아래 대안을 살펴보십시오.**',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[FriedrichAI](/ko/power-local-llm/friedrichai-review)',
            '플랫폼': 'Windows',
            '가격 / 라이선스': '$9.99 USD / 독점',
            '핵심 차이': '자체 런타임을 갖춘 오프라인 어시스턴트, Steam에서 판매',
          },
          {
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0 (변형)',
            '핵심 차이': 'MCP와 로컬 API 서버를 갖춘 오픈 소스 데스크톱 채팅',
          },
          {
            '앱': '[GPT4All](/ko/power-local-llm/gpt4all-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '로컬 문서 채팅을 갖춘 오픈 소스 데스크톱 앱',
          },
          {
            '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / 독점',
            '핵심 차이': '모델 실행기와 로컬 서버, Ultimate의 선택 백엔드',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀝니다. 각 앱의 최신 가격, 라이선스, 플랫폼은 해당 공식 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '더 저렴한 SpiritBox 에디션이 있습니까?',
            a: '네. 개발자의 에디션 비교에 따르면 Basic은 $0부터(금액 자유), Pro는 $49 USD 일회성입니다. Pro는 선택적 Piper 음성 답변을 추가하며 LM Studio와 두 서비스로 이루어진 Docker 스택이 필요합니다. 두 에디션 모두 이 리뷰의 대상이 아닙니다.',
          },
          {
            q: '환불받을 수 있습니까?',
            a: '제품 페이지에는 자체 환불 정책이 기재되어 있지 않습니다. 구매자 정책에 따르면 환불 요청은 Gumroad 주문과 구매 시 표시되는 조건을 통해 처리되므로, 결제 전에 확인하십시오.',
          },
          {
            q: '상업적으로 사용하거나 재판매해도 됩니까?',
            a: '구매자 정책은 개인적인 수정과 문제 해결을 허용하지만, 상업적 재배포, 재판매, 화이트 라벨 배포, SpiritBox를 자사 제품으로 내세우는 행위에는 별도의 서면 허가가 필요합니다.',
          },
          {
            q: '내려받은 파일이 온전한지 어떻게 확인합니까?',
            a: '아카이브를 열기 전에 SpiritBox_Ultimate_v1.12.14_R7.14-rc1_Windows.zip(82,739,959바이트)의 SHA-256 체크섬을 릴리스 증거 페이지의 값과 비교하십시오.',
          },
          {
            q: '이 리뷰는 후원을 받았습니까?',
            a: '개발자는 무료 편집 게재만 요청했으며, 이 페이지에는 제휴 링크가 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'SpiritBox Ultimate R7은 번들된 로컬 엔진으로 Guide, 저장된 채팅, 음성 답변을 써 보려는 기술 성향의 Windows 사용자를 위한, 범위를 좁히고 한계를 솔직하게 밝힌 얼리 액세스 제품이며 LM Studio와 함께 쓸 수도 있습니다. Docker와 WSL2라는 사전 요구 사항, 릴리스 증거가 다루지 않는 항목, 이 사이트의 직접 테스트가 없다는 점을 함께 따져 보십시오. 저장된 채팅과 프롬프트 프리셋만 필요하다면 [LM Studio](/ko/power-local-llm/lm-studio-review)를 그대로 쓰면 되고, 패키지로 제공되는 오프라인 어시스턴트를 원한다면 [FriedrichAI](/ko/power-local-llm/friedrichai-review)와 비교해 볼 수 있습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[SpiritBox Ultimate 제품 페이지](https://spiritbox.ca/ultimate.html) — R7의 가격, 버전, 범위, 테스트 한계.',
          '[Ultimate 설정 체크리스트](https://spiritbox.ca/lm-studio-ultimate-checklist.html) — 단계, 요구 사항, 검증 현황.',
          '[R7 릴리스 증거](https://spiritbox.ca/release-status.html) — 버전 표기, 아카이브, 체크섬, 검증된 항목과 검증되지 않은 항목.',
          '[요구 사항](https://spiritbox.ca/requirements.html) — 에디션별 운영 체제, 컨테이너, 엔진, 하드웨어 참고 사항.',
          '[개인정보](https://spiritbox.ca/privacy.html) 및 [구매자 정책](https://spiritbox.ca/buyer-policies.html) — 데이터 흐름, 환불, 라이선스, 지원 조건.',
          '[SpiritBox 에디션](https://spiritbox.ca/products.html) — 에디션 비교, 가격, 개발자가 보고한 체크리스트 결과.',
          '[Gumroad의 SpiritBox Ultimate](https://spiritadmin5.gumroad.com/l/yseqxo) — USD 결제 가격.',
          '개발자 코멘트 — Ryan Lucas가 2026년 10월 이메일로 제공.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — SpiritBox Ultimate가 선택적으로 연결할 수 있는 모델 실행기이자 로컬 서버.',
          '[Jan 리뷰](/ko/power-local-llm/jan-review) — 무료 오픈 소스 데스크톱 채팅 앱.',
          '[GPT4All 리뷰](/ko/power-local-llm/gpt4all-review) — 문서 채팅을 갖춘 MIT 라이선스 데스크톱 앱.',
          '[FriedrichAI 리뷰](/ko/power-local-llm/friedrichai-review) — Steam에서 한 번 구매하는 오프라인 Windows 어시스턴트.',
        ],
      },
    },
  },
}
