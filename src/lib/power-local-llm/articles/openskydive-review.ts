// openSkydive Review: unsigned installers, plain-text logs, local Ollama use and data flow (FeatureAppPost)
// Slug: openskydive-review
// Companion to: cua-review, usecomputer-review, open-interpreter-review, openclaw-review
// Sources (all read 2026-12-25, no hands-on testing): thinkflowlab.ai/openskydive (robots.txt allows all agents; /privacy, /about and /impressum return 404),
// the ThinkFlowLab/openSkydive GitHub repository (README, docs/privacy.md, docs/models.md, SECURITY.md, LICENSE Apache-2.0),
// release v0.3.2 published 2026-12-25 with assets and SHA256SUMS. The "10x faster" figure, the click-test numbers and the 93.5% OSWorld-Verified score are
// maker claims and are attributed, never stated as fact; the README and site comparison tables against OpenAI Skydive are deliberately not repeated.
// The operator is the ThinkFlow Lab project; no address or country on the site, in the repository privacy document or on GitHub: no HQ country, no flag.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found. No currency figures (free app, model costs depend on the provider), so no currency localisation.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://thinkflowlab.ai/openskydive/',
    nugget: {
      angle: 'plain-text logs and unsigned installers',
      fact: 'Per the maker’s privacy document, text the agent types, passwords included, is kept in plain text in a log folder with no setting to turn it off, and per the release notes the Mac app has no Apple notarization and the Windows installer has no code signature.',
      sourceUrl: 'https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'openSkydive Review: Unsigned Installers and Plain-Text Logs',
    seoTitle: 'openSkydive Review: Unsigned Installers, Plain-Text Logs',
    intro: 'openSkydive is a free desktop agent that, per its maker, takes a spoken or typed task and clicks and types through your apps on macOS, Windows and Linux, with any model including local Ollama or LM Studio. This review reflects its website, README, privacy document and release notes read on 25 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'openSkydive is a free desktop agent that can use local Ollama. Per its maker, installers are unsigned and typed text is logged in plain text.',
    twitterDescription: 'openSkydive is a free desktop agent that can use local Ollama. Per its maker, installers are unsigned and typed text is logged in plain text.',
    audience: 'People who want to know whether openSkydive can run with a local model, what its unsigned installers and plain-text logs mean, what leaves the computer, and which maker claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'openSkydive review',
    targetKeywords: [
      'openskydive review',
      'openskydive',
      'openskydive ollama',
      'openskydive local model',
      'openskydive mcp',
      'openskydive privacy',
      'thinkflowlab openskydive',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
      'Mac Studio',
    ],
    leadAnswerBlock: '**openSkydive (version 0.3.2, released 25 December 2026) is a free Apache-2.0 desktop agent for macOS, Windows and Linux that, per its maker, works with any model that accepts images and calls tools, including local Ollama and LM Studio; per its privacy document, text the agent types is kept in plain text, and per the release notes the Mac app has no Apple notarization and the Windows installer has no code signature.** It is labelled alpha on GitHub, and every behavior described here is the project’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Can openSkydive run with a local model?',
        answer: 'Yes, per its documentation: you pick Ollama or LM Studio in Settings and model calls stay on your computer unless you enter another computer’s address. The model must accept images and call tools, and the maker tested only one Ollama model on one Mac.',
        bullets: [
          'It installs from a Mac disk image, a Windows setup file or a Linux .deb package.',
          'Cloud models need your own key from a provider such as OpenRouter, Anthropic, OpenAI, Google or DeepSeek.',
          'Per the README, voice is separate from the model setting: cloud voice sends speech to its provider even with a local model.',
          'Per the maker, the check that asks before risky steps misses some, so a hard-confirm setting exists.',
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
        label: 'Before You Install openSkydive',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is openSkydive?',
        anchor: 'what-is-openskydive',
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
            text: 'openSkydive is a free open-source desktop agent that clicks and types through your apps from a spoken or typed task, using a cloud model or a local one.',
          },
          {
            type: 'plain-terms',
            text: 'You install it, connect a model or the built-in demo, press a shortcut, and describe the task; other coding agents can also start tasks over MCP.',
          },
        ],
        items: [
          'Maintenance: version 0.3.2 was published on 25 December 2026 after four releases in four days, and GitHub lists the repository as created on 15 December 2026; no stale-project warning applies.',
          'Setup: one installer per system; a scripted demo needs no key and clicks nothing.',
          'Models: eight providers, from OpenRouter to Ollama and LM Studio on your own computer; the model must accept images and call tools.',
          'Maker: ThinkFlow Lab; the site has no privacy, about or imprint page, and no country is named.',
          'Basis: website, README, privacy document and release notes, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked openSkydive. Speed, safety and privacy statements below are the project’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install openSkydive',
        content: '**openSkydive can click and type in your apps and sends screenshots to the model provider you pick, so read its unsigned-installer and logging notes before you run it.**',
        items: [
          'What the website does not lead with: per the [privacy document](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md), text the agent types, passwords included, is written in plain text to a log folder in your user folder, and the app has no setting to turn that off.',
          'Installers: per the [release notes](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2), the Mac app has no Apple notarization and the Windows installer has no Windows code signature, so both systems may show a security warning; the README says to check the SHA-256 value first.',
          'Known limits: Linux needs an X11 session because Wayland cannot take screenshots, click or type, and the maker tested local models only with Ollama on one Mac, not with LM Studio, Windows, Linux or NVIDIA graphics cards.',
          'Be careful: the maker says the check that asks before sending, deleting or paying misses some risky steps and suggests the “Ask before every click or keystroke” setting; start in Dry run mode, which clicks nothing.',
          'Alternatives: [Cua](/power-local-llm/cua-review), [usecomputer](/power-local-llm/usecomputer-review) or [Open Interpreter](/power-local-llm/open-interpreter-review), depending on whether you want sandboxes, a plain command-line layer or a code-running agent.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested openSkydive.',
      },
      overview: {
        id: 'what-is-openskydive',
        title: 'What Is openSkydive?',
        content: [
          '**openSkydive is an overlay app, built with Tauri, Rust and a Python bridge, that lets a model read an app’s accessibility text and screenshots and then click and type for you.** Per the README, you press a shortcut, say or type a task, and an agent built on the openJiuwen framework carries it out; Claude Code, Codex or Cursor can also start tasks through its MCP server, which is off until you turn it on.',
          'It is published on [GitHub](https://github.com/ThinkFlowLab/openSkydive) and on [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/) by ThinkFlow Lab, and it presents itself as an independent open-source alternative to OpenAI Skydive; PromptQuorum has not compared the two. The site names no person, company address or country.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**openSkydive is downloaded as one installer per system from GitHub Releases, or built from source.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon',
            'How to get it': '[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-macOS.dmg)',
          },
          {
            Option: 'Windows (x64)',
            'How to get it': '[Setup .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Windows-setup.exe)',
          },
          {
            Option: 'Linux x64 (Debian, Ubuntu)',
            'How to get it': '[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Linux.deb)',
          },
          {
            Option: 'Checksums',
            'How to get it': '[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/SHA256SUMS)',
          },
          {
            Option: 'Website',
            'How to get it': '[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)',
          },
          {
            Option: 'Privacy document',
            'How to get it': '[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)',
          },
        ],
        note: 'Version reviewed: 0.3.2, published on 25 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The maker says to compare each installer with SHA256SUMS before opening it. The project is free under Apache-2.0 and needs no account; you pay only your model provider. PromptQuorum did not download or run it.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**openSkydive needs no graphics card by default; what you need depends on the model you connect and on your system.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'macOS',
            'What the sources say': '14 or later, Apple Silicon; Accessibility and Screen Recording permissions',
          },
          {
            Item: 'Windows',
            'What the sources say': 'x64, Windows 10 build 19041 or later, .NET Framework 4.8',
          },
          {
            Item: 'Linux',
            'What the sources say': 'x64 Debian or Ubuntu, X11 session, Python 3.11 to 3.14',
          },
          {
            Item: 'Model',
            'What the sources say': 'Must accept images and call tools',
          },
          {
            Item: 'Local model',
            'What the sources say': 'Ollama or LM Studio; maker advises a 64k context in Ollama',
          },
          {
            Item: 'Source build',
            'What the sources say': 'Git, uv, Rust and Node.js 22.12 or later',
          },
        ],
        note: 'The maker’s local test ran Qwen3.5 9B in Ollama on a Mac Studio with 36 GB and saw memory use rise to 26 GB during a form task; no other hardware figure was found.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the README or the project’s pages; none has been tested.**',
        ],
        items: [
          '**Four modes.** Act does the task, Background does it without bringing the app to the front, Dry run shows each step and clicks nothing, and Guide shows you each step to do yourself.',
          '**Stop and pause.** Pressing Esc twice stops a task, and touching the mouse or keyboard pauses it in Act mode.',
          '**Private mode.** The agent works in one app you pick; the maker says code written to get past its check could still reach another app.',
          '**MCP server.** `run_task`, `task_status`, `stop` and `set_mode` let other agents start tasks; it is off until you turn it on in Settings.',
          '**Voice.** Dictation runs on your Mac on macOS, and an experimental cloud voice option lets you talk over a running task.',
          '**Local history.** Finished tasks are listed on your computer without screenshots, and you can switch history off.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the maker, your model provider receives your task and the screenshots and accessibility text of the apps the agent works in, and with Ollama or LM Studio those calls stay on your computer unless you enter another computer’s address.** Outside Private mode it also receives the names of running apps, and cloud voice sends speech to Google, OpenAI, OpenRouter or Alibaba Cloud, even with a local model.',
          'Per the privacy document, keys are kept in the system keychain, the history file is plain text, GitHub gets one update-check request a day that you can turn off, and the computer-use driver writes a log of every step, including typed text and window titles, that stays until you delete it. The website has no separate privacy policy page.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maintainers’ statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who want to try a desktop agent** with a local Ollama model on a Mac and accept an alpha project.',
          '**Developers who use Claude Code, Codex or Cursor** and want them to drive a desktop through MCP.',
          '**Windows and Linux users** looking for a free open-source overlay, as long as Linux runs an X11 session.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed.** The maker says it is 10x faster than a traditional computer-use agent on macOS, based on a 60-second click test on a MacBook Air M5; PromptQuorum ran no tasks and the comparison figure is the maker’s own.',
          '**Benchmark score.** The maker’s page shows 93.5% on OSWorld-Verified and calls it #1; per the page, that score belongs to the openJiuwen agent used on Windows with Claude Opus 5, not to openSkydive itself, and the cited paper was not checked.',
          '**Privacy and safety claims.** The local-only and ask-first statements were not checked against the code or network traffic.',
          '**Maturity.** GitHub shows a repository created on 15 December 2026 and alpha releases, and no company or country is named.',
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
            App: '[Cua](/power-local-llm/cua-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free tools, paid hosted plans / MIT (parts FSL-1.1-MIT)',
            'Key difference': 'Open-source tools and sandboxes that let agents operate desktop apps',
          },
          {
            App: '[usecomputer](/power-local-llm/usecomputer-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Command-line tool for screenshots, clicks and typing; no model included',
          },
          {
            App: '[Open Interpreter](/power-local-llm/open-interpreter-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Lets a model run code and control the computer',
          },
          {
            App: '[OpenClaw](/power-local-llm/openclaw-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Orchestration framework for agent workflows',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against openSkydive.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can openSkydive work without internet?',
            a: 'The docs say Ollama or LM Studio calls stay on your computer, and that typing the task keeps voice local. PromptQuorum has not tested openSkydive with the network off, and it still contacts GitHub for update checks unless you turn them off.',
          },
          {
            q: 'Does it need a ChatGPT subscription?',
            a: 'No, per the README: it does not use ChatGPT, and you use a key from a provider such as OpenRouter or a model on your own computer.',
          },
          {
            q: 'Is it safe to let it control my computer?',
            a: 'The maker built Esc Esc, pause-on-touch, Dry run and an ask-before-every-click setting, but says its risk check misses some steps. Try Dry run first with no private data on screen. This is not security advice.',
          },
          {
            q: 'Do the unsigned installers matter?',
            a: 'Your system may warn you when you open them, so compare each installer’s SHA-256 value with SHA256SUMS first, as the README advises; PromptQuorum has not run any of them.',
          },
          {
            q: 'Who makes openSkydive, and what is the latest version?',
            a: 'ThinkFlow Lab makes it; the site and repository name no company address or country, so the directory shows no headquarters flag. The latest release is [v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2), published on 25 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'openSkydive is a fast-moving, free open-source desktop agent that, per its maker, works with local Ollama or LM Studio models as well as cloud providers. Against that, the maker reports that the Mac app is not notarized, the Windows installer is not code-signed, typed text is kept in plain text logs, its ask-first check misses some steps and local models were tested only with Ollama on one Mac; its speed and benchmark figures are unverified here. Check the installer hashes, start in Dry run, keep private data off screen and prefer typing to cloud voice.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[openSkydive website](https://thinkflowlab.ai/openskydive/) — product summary, install notes and maker figures, checked 25 December 2026.',
          '[openSkydive on GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, Apache-2.0 license and SECURITY.md.',
          '[Privacy document](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — what leaves the computer and what is kept locally.',
          '[Models guide](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — providers, requirements and the local-model test.',
          '[Release v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) — release notes, installers and signing status.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Cua Review](/power-local-llm/cua-review) — open-source tools that let agents operate desktop apps.',
          '[usecomputer Review](/power-local-llm/usecomputer-review) — a command-line layer for screenshots and input.',
          '[Open Interpreter Review](/power-local-llm/open-interpreter-review) — a model that runs code and controls the computer.',
          '[OpenClaw Review](/power-local-llm/openclaw-review) — an orchestration framework for agent workflows.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'openSkydive Review: Unsigned Installers and Plain-Text Logs',
      description: 'openSkydive review: free open-source desktop agent for Mac, Windows and Linux that works with any model including local Ollama and LM Studio. Unsigned installers, data flow, plain-text logs and maker claims.',
      url: 'https://www.promptquorum.com/power-local-llm/openskydive-review',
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
        audienceType: 'People evaluating a desktop-control agent that can use local models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'openSkydive',
          url: 'https://thinkflowlab.ai/openskydive/',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS, Windows, Linux',
          softwareVersion: '0.3.2',
          license: 'https://www.apache.org/licenses/LICENSE-2.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/openskydive-review',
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
          name: 'openSkydive Review',
          item: 'https://www.promptquorum.com/power-local-llm/openskydive-review',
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
    title: 'openSkydive-Rezension: Unsignierte Installer und Klartext-Logs',
    seoTitle: 'openSkydive-Rezension: Unsignierte Installer, Klartext-Log',
    intro: 'openSkydive ist ein kostenloser Desktop-Agent, der laut Hersteller eine gesprochene oder getippte Aufgabe entgegennimmt und unter macOS, Windows und Linux durch Ihre Apps klickt und tippt, mit jedem Modell, auch mit lokalem Ollama oder LM Studio. Diese Rezension gibt Website, README, Datenschutzdokument und Release-Notizen wieder, gelesen am 25. Dezember 2026; PromptQuorum hat openSkydive weder installiert noch ausgeführt.',
    metaDescription: 'openSkydive ist ein kostenloser Desktop-Agent mit Ollama. Laut Hersteller sind Installer unsigniert und getippter Text wird im Klartext protokolliert.',
    twitterDescription: 'openSkydive ist ein kostenloser Desktop-Agent mit Ollama. Laut Hersteller sind Installer unsigniert und getippter Text wird im Klartext protokolliert.',
    audience: 'Menschen, die wissen möchten, ob openSkydive mit einem lokalen Modell läuft, was unsignierte Installer und Klartext-Logs bedeuten, was den Rechner verlässt und welche Herstellerangaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'openSkydive Rezension',
    targetKeywords: [
      'openskydive rezension',
      'openskydive',
      'openskydive ollama',
      'openskydive lokales modell',
      'openskydive mcp',
      'openskydive datenschutz',
      'thinkflowlab openskydive',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
      'Mac Studio',
    ],
    leadAnswerBlock: '**openSkydive (Version 0.3.2, veröffentlicht am 25. Dezember 2026) ist ein kostenloser Desktop-Agent unter Apache-2.0 für macOS, Windows und Linux, der laut Hersteller mit jedem Modell läuft, das Bilder annimmt und Werkzeuge aufruft, auch mit lokalem Ollama und LM Studio; laut Datenschutzdokument wird vom Agenten getippter Text im Klartext gespeichert, und laut Release-Notizen hat die Mac-App keine Apple-Notarisierung und der Windows-Installer keine Codesignatur.** Auf GitHub ist es als Alpha gekennzeichnet, und alle hier beschriebenen Verhaltensweisen sind Aussagen des Projekts selbst.',
    quickAnswerTop: {
      de: {
        question: 'Kann openSkydive mit einem lokalen Modell laufen?',
        answer: 'Ja, laut Dokumentation: Sie wählen in den Einstellungen Ollama oder LM Studio, und die Modellaufrufe bleiben auf Ihrem Rechner, solange Sie keine Adresse eines anderen Rechners eintragen. Das Modell muss Bilder annehmen und Werkzeuge aufrufen; getestet hat der Hersteller nur ein Ollama-Modell auf einem Mac.',
        bullets: [
          'Es lässt sich als Mac-Disk-Image, Windows-Setup-Datei oder Linux-.deb-Paket installieren.',
          'Cloud-Modelle brauchen Ihren eigenen Schlüssel eines Anbieters wie OpenRouter, Anthropic, OpenAI, Google oder DeepSeek.',
          'Laut README ist Sprache von der Modelleinstellung getrennt: Cloud-Sprache sendet Ihre Sprache auch bei lokalem Modell an den Anbieter.',
          'Laut Hersteller übersieht die Prüfung vor riskanten Schritten manche davon, deshalb gibt es eine Einstellung für Bestätigung bei jedem Schritt.',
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
        label: 'Vor der Installation von openSkydive',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist openSkydive?',
        anchor: 'what-is-openskydive',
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
            text: 'openSkydive ist ein kostenloser Open-Source-Desktop-Agent, der aus einer gesprochenen oder getippten Aufgabe durch Ihre Apps klickt und tippt, mit einem Cloud-Modell oder einem lokalen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren es, verbinden ein Modell oder die integrierte Demo, drücken ein Tastenkürzel und beschreiben die Aufgabe; andere Coding-Agenten können Aufgaben auch per MCP starten.',
          },
        ],
        items: [
          'Pflege: Version 0.3.2 erschien am 25. Dezember 2026 nach vier Releases in vier Tagen, und GitHub nennt den 15. Dezember 2026 als Erstellungsdatum des Repositorys; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Einrichtung: ein Installer pro System; eine Demo mit Skript braucht keinen Schlüssel und klickt nichts.',
          'Modelle: acht Anbieter, von OpenRouter bis Ollama und LM Studio auf dem eigenen Rechner; das Modell muss Bilder annehmen und Werkzeuge aufrufen.',
          'Hersteller: ThinkFlow Lab; die Website hat keine Datenschutz-, Über-uns- oder Impressumsseite, und es wird kein Land genannt.',
          'Grundlage: Website, README, Datenschutzdokument und Release-Notizen, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat openSkydive weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Sicherheit und Datenschutz sind die des Projekts selbst.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von openSkydive',
        content: '**openSkydive kann in Ihren Apps klicken und tippen und sendet Bildschirmfotos an den gewählten Modellanbieter; lesen Sie daher die Hinweise zu unsignierten Installern und Protokollen, bevor Sie es starten.**',
        items: [
          'Was die Website nicht in den Vordergrund stellt: Laut [Datenschutzdokument](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) wird vom Agenten getippter Text, auch Passwörter, im Klartext in einen Log-Ordner im Benutzerordner geschrieben, und die App hat keine Einstellung, das abzuschalten.',
          'Installer: Laut [Release-Notizen](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) hat die Mac-App keine Apple-Notarisierung und der Windows-Installer keine Windows-Codesignatur, daher können beide Systeme eine Sicherheitswarnung zeigen; das README rät, zuerst den SHA-256-Wert zu prüfen.',
          'Bekannte Grenzen: Linux braucht eine X11-Sitzung, weil Wayland keine Bildschirmfotos, Klicks oder Eingaben erlaubt, und der Hersteller testete lokale Modelle nur mit Ollama auf einem Mac, nicht mit LM Studio, Windows, Linux oder NVIDIA-Grafikkarten.',
          'Vorsicht: Der Hersteller sagt, die Prüfung vor Senden, Löschen oder Bezahlen übersehe manche riskanten Schritte, und empfiehlt die Einstellung „Ask before every click or keystroke“; starten Sie im Modus Dry run, der nichts anklickt.',
          'Alternativen: [Cua](/de/power-local-llm/cua-review), [usecomputer](/de/power-local-llm/usecomputer-review) oder [Open Interpreter](/de/power-local-llm/open-interpreter-review), je nachdem, ob Sie Sandboxes, eine schlichte Kommandozeilenschicht oder einen Code ausführenden Agenten wollen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat openSkydive weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-openskydive',
        title: 'Was ist openSkydive?',
        content: [
          '**openSkydive ist eine Overlay-App, gebaut mit Tauri, Rust und einer Python-Brücke, mit der ein Modell den Zugänglichkeitstext und Bildschirmfotos einer App liest und dann für Sie klickt und tippt.** Laut README drücken Sie ein Tastenkürzel, sprechen oder tippen eine Aufgabe, und ein auf dem openJiuwen-Framework aufbauender Agent führt sie aus; auch Claude Code, Codex oder Cursor können Aufgaben über den MCP-Server starten, der ausgeschaltet ist, bis Sie ihn aktivieren.',
          'Veröffentlicht wird es auf [GitHub](https://github.com/ThinkFlowLab/openSkydive) und auf [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/) von ThinkFlow Lab und versteht sich als unabhängige Open-Source-Alternative zu OpenAI Skydive; PromptQuorum hat beide nicht verglichen. Die Website nennt weder Person noch Firmenadresse noch Land.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**openSkydive wird als ein Installer pro System von GitHub Releases geladen oder aus dem Quellcode gebaut.**',
        ],
        columns: [
          'Option',
          'Bezugsquelle',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon',
            Bezugsquelle: '[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-macOS.dmg)',
          },
          {
            Option: 'Windows (x64)',
            Bezugsquelle: '[Setup-.exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Windows-setup.exe)',
          },
          {
            Option: 'Linux x64 (Debian, Ubuntu)',
            Bezugsquelle: '[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Linux.deb)',
          },
          {
            Option: 'Prüfsummen',
            Bezugsquelle: '[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/SHA256SUMS)',
          },
          {
            Option: 'Website',
            Bezugsquelle: '[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)',
          },
          {
            Option: 'Datenschutzdokument',
            Bezugsquelle: '[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)',
          },
          {
            Option: 'Quellcode',
            Bezugsquelle: '[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)',
          },
        ],
        note: 'Geprüfte Version: 0.3.2, laut GitHub-Release-Seite am 25. Dezember 2026 veröffentlicht und zum Prüfzeitpunkt das jüngste Update des Projekts. Der Hersteller rät, jeden Installer vor dem Öffnen mit SHA256SUMS zu vergleichen. Das Projekt ist unter Apache-2.0 kostenlos und braucht kein Konto; Sie zahlen nur Ihren Modellanbieter. PromptQuorum hat es weder heruntergeladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**openSkydive braucht standardmäßig keine Grafikkarte; was Sie brauchen, hängt vom verbundenen Modell und Ihrem System ab.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'macOS',
            'Das sagen die Quellen': '14 oder neuer, Apple Silicon; Rechte für Bedienungshilfen und Bildschirmaufnahme',
          },
          {
            Punkt: 'Windows',
            'Das sagen die Quellen': 'x64, Windows 10 ab Build 19041, .NET Framework 4.8',
          },
          {
            Punkt: 'Linux',
            'Das sagen die Quellen': 'x64 Debian oder Ubuntu, X11-Sitzung, Python 3.11 bis 3.14',
          },
          {
            Punkt: 'Modell',
            'Das sagen die Quellen': 'Muss Bilder annehmen und Werkzeuge aufrufen',
          },
          {
            Punkt: 'Lokales Modell',
            'Das sagen die Quellen': 'Ollama oder LM Studio; Hersteller rät in Ollama zu 64k Kontext',
          },
          {
            Punkt: 'Quellcode-Build',
            'Das sagen die Quellen': 'Git, uv, Rust und Node.js ab 22.12',
          },
        ],
        note: 'Der lokale Test des Herstellers lief mit Qwen3.5 9B in Ollama auf einem Mac Studio mit 36 GB, und der Speicherverbrauch stieg bei einer Formularaufgabe auf 26 GB; weitere Hardwareangaben fanden sich nicht.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen aus dem README oder den Seiten des Projekts; keiner wurde getestet.**',
        ],
        items: [
          '**Vier Modi.** Act erledigt die Aufgabe, Background erledigt sie, ohne die App nach vorn zu holen, Dry run zeigt jeden Schritt und klickt nichts, und Guide zeigt Ihnen jeden Schritt zum Selbermachen.',
          '**Stopp und Pause.** Zweimal Esc stoppt eine Aufgabe, und eine Berührung von Maus oder Tastatur pausiert sie im Modus Act.',
          '**Private mode.** Der Agent arbeitet in einer App Ihrer Wahl; laut Hersteller könnte Code, der die Prüfung umgehen soll, trotzdem eine andere App erreichen.',
          '**MCP-Server.** `run_task`, `task_status`, `stop` und `set_mode` lassen andere Agenten Aufgaben starten; er ist aus, bis Sie ihn in den Einstellungen einschalten.',
          '**Sprache.** Das Diktat läuft unter macOS auf Ihrem Mac, und eine experimentelle Cloud-Sprache lässt Sie in eine laufende Aufgabe hineinsprechen.',
          '**Lokaler Verlauf.** Abgeschlossene Aufgaben stehen ohne Bildschirmfotos auf Ihrem Rechner, und der Verlauf lässt sich abschalten.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Hersteller erhält Ihr Modellanbieter Ihre Aufgabe sowie Bildschirmfotos und Zugänglichkeitstext der Apps, in denen der Agent arbeitet; mit Ollama oder LM Studio bleiben diese Aufrufe auf Ihrem Rechner, es sei denn, Sie tragen die Adresse eines anderen Rechners ein.** Außerhalb des Private mode erhält er auch die Namen laufender Apps, und Cloud-Sprache sendet Ihre Sprache an Google, OpenAI, OpenRouter oder Alibaba Cloud, auch bei lokalem Modell.',
          'Laut Datenschutzdokument liegen Schlüssel im System-Schlüsselbund, die Verlaufsdatei ist Klartext, GitHub erhält einmal täglich eine Update-Anfrage, die sich abschalten lässt, und der Computer-Use-Treiber schreibt ein Protokoll jedes Schritts samt getipptem Text und Fenstertiteln, das bis zum Löschen bleibt. Die Website hat keine eigene Datenschutzerklärung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen der Maintainer, keine Prüfergebnisse. PromptQuorum hat weder den Quellcode eingehend gelesen noch den Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die einen Desktop-Agenten ausprobieren möchten**, mit lokalem Ollama-Modell auf einem Mac und bereit für ein Alpha-Projekt.',
          '**Entwickler, die Claude Code, Codex oder Cursor nutzen** und diese per MCP einen Desktop bedienen lassen wollen.',
          '**Windows- und Linux-Nutzer**, die ein kostenloses Open-Source-Overlay suchen, sofern Linux eine X11-Sitzung hat.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo.** Der Hersteller nennt es auf macOS zehnmal schneller als einen klassischen Computer-Use-Agenten, gestützt auf einen 60-Sekunden-Klicktest auf einem MacBook Air M5; PromptQuorum führte keine Aufgaben aus, und der Vergleichswert stammt vom Hersteller.',
          '**Benchmark-Wert.** Die Herstellerseite zeigt 93,5 % bei OSWorld-Verified und nennt das Platz 1; laut Seite gehört dieser Wert dem unter Windows genutzten openJiuwen-Agenten mit Claude Opus 5, nicht openSkydive selbst, und das zitierte Paper wurde nicht geprüft.',
          '**Datenschutz- und Sicherheitsaussagen.** Die Angaben zu rein lokalem Betrieb und Nachfragen vor Aktionen wurden weder am Code noch am Netzwerkverkehr geprüft.',
          '**Reife.** GitHub zeigt ein am 15. Dezember 2026 erstelltes Repository und Alpha-Releases, und es wird weder Firma noch Land genannt.',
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
            App: '[Cua](/de/power-local-llm/cua-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Werkzeuge kostenlos, gehostete Tarife kostenpflichtig / MIT (Teile FSL-1.1-MIT)',
            'Wesentlicher Unterschied': 'Open-Source-Werkzeuge und Sandboxes, mit denen Agenten Desktop-Apps bedienen',
          },
          {
            App: '[usecomputer](/de/power-local-llm/usecomputer-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Kommandozeilenwerkzeug für Bildschirmfotos, Klicks und Eingaben; ohne Modell',
          },
          {
            App: '[Open Interpreter](/de/power-local-llm/open-interpreter-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wesentlicher Unterschied': 'Lässt ein Modell Code ausführen und den Computer steuern',
          },
          {
            App: '[OpenClaw](/de/power-local-llm/openclaw-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Orchestrierungs-Framework für Agent-Workflows',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf ihrer eigenen Seite. Keine wurde gegen openSkydive getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert openSkydive ohne Internet?',
            a: 'Laut Dokumentation bleiben Aufrufe an Ollama oder LM Studio auf Ihrem Rechner, und wer die Aufgabe tippt, hält die Sprache lokal. PromptQuorum hat openSkydive nicht ohne Netzwerk getestet, und für Update-Prüfungen kontaktiert es GitHub, solange Sie sie nicht abschalten.',
          },
          {
            q: 'Braucht es ein ChatGPT-Abo?',
            a: 'Nein, laut README: Es nutzt ChatGPT nicht, und Sie verwenden den Schlüssel eines Anbieters wie OpenRouter oder ein Modell auf Ihrem eigenen Rechner.',
          },
          {
            q: 'Ist es sicher, ihm meinen Computer zu überlassen?',
            a: 'Der Hersteller baute zweimal Esc, Pause bei Berührung, Dry run und eine Einstellung für Rückfrage bei jedem Klick ein, sagt aber, seine Risikoprüfung übersehe manche Schritte. Probieren Sie zuerst Dry run ohne private Daten auf dem Bildschirm. Das ist keine Sicherheitsberatung.',
          },
          {
            q: 'Sind die unsignierten Installer ein Problem?',
            a: 'Ihr System kann beim Öffnen warnen, daher vergleichen Sie wie im README empfohlen zuerst den SHA-256-Wert jedes Installers mit SHA256SUMS; PromptQuorum hat keinen davon ausgeführt.',
          },
          {
            q: 'Wer steht hinter openSkydive, und was ist die neueste Version?',
            a: 'ThinkFlow Lab entwickelt es; Website und Repository nennen weder Firmenadresse noch Land, daher zeigt das Verzeichnis keine Hauptsitz-Flagge. Das neueste Release ist [v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2), veröffentlicht am 25. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'openSkydive ist ein schnell wachsender, kostenloser Open-Source-Desktop-Agent, der laut Hersteller mit lokalen Ollama- oder LM-Studio-Modellen ebenso läuft wie mit Cloud-Anbietern. Dagegen berichtet der Hersteller, die Mac-App sei nicht notarisiert, der Windows-Installer nicht codesigniert, getippter Text liege in Klartext-Logs, seine Rückfrage-Prüfung übersehe manche Schritte und lokale Modelle seien nur mit Ollama auf einem Mac getestet; seine Tempo- und Benchmark-Werte sind hier unüberprüft. Prüfen Sie die Installer-Hashes, starten Sie im Dry run, halten Sie private Daten vom Bildschirm fern und tippen Sie lieber, als Cloud-Sprache zu nutzen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[openSkydive-Website](https://thinkflowlab.ai/openskydive/) — Produktüberblick, Installationshinweise und Herstellerwerte, geprüft am 25. Dezember 2026.',
          '[openSkydive auf GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, Apache-2.0-Lizenz und SECURITY.md.',
          '[Datenschutzdokument](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — was den Rechner verlässt und was lokal gespeichert bleibt.',
          '[Modellanleitung](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — Anbieter, Anforderungen und der Test mit lokalem Modell.',
          '[Release v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) — Release-Notizen, Installer und Signaturstatus.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Cua-Rezension](/de/power-local-llm/cua-review) — Open-Source-Werkzeuge, mit denen Agenten Desktop-Apps bedienen.',
          '[usecomputer-Rezension](/de/power-local-llm/usecomputer-review) — eine Kommandozeilenschicht für Bildschirmfotos und Eingaben.',
          '[Open-Interpreter-Rezension](/de/power-local-llm/open-interpreter-review) — ein Modell, das Code ausführt und den Computer steuert.',
          '[OpenClaw-Rezension](/de/power-local-llm/openclaw-review) — ein Orchestrierungs-Framework für Agent-Workflows.',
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
    title: 'Reseña de openSkydive: instaladores sin firmar y registros en texto plano',
    seoTitle: 'Reseña de openSkydive: sin firmar y logs en texto plano',
    intro: 'openSkydive es un agente de escritorio gratuito que, según su creador, recibe una tarea hablada o escrita y hace clic y teclea en tus apps de macOS, Windows y Linux, con cualquier modelo, también con Ollama o LM Studio en local. Esta reseña recoge su web, su README, su documento de privacidad y las notas de versión leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni ejecutado.',
    metaDescription: 'openSkydive es un agente de escritorio gratuito con Ollama local. Según su creador, los instaladores no están firmados y el texto se registra sin cifrar.',
    twitterDescription: 'openSkydive es un agente de escritorio gratuito con Ollama local. Según su creador, los instaladores no están firmados y el texto se registra sin cifrar.',
    audience: 'Personas que quieren saber si openSkydive funciona con un modelo local, qué implican sus instaladores sin firmar y sus registros en texto plano, qué sale del equipo y qué afirmaciones del creador las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de openSkydive',
    targetKeywords: [
      'reseña openskydive',
      'openskydive',
      'openskydive ollama',
      'openskydive modelo local',
      'openskydive mcp',
      'openskydive privacidad',
      'thinkflowlab openskydive',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
      'Mac Studio',
    ],
    leadAnswerBlock: '**openSkydive (versión 0.3.2, publicada el 25 de diciembre de 2026) es un agente de escritorio gratuito con licencia Apache-2.0 para macOS, Windows y Linux que, según su creador, funciona con cualquier modelo que acepte imágenes y llame a herramientas, incluidos Ollama y LM Studio en local; según su documento de privacidad, el texto que escribe el agente se guarda en texto plano, y según las notas de versión la app de Mac no está notarizada por Apple y el instalador de Windows no tiene firma de código.** En GitHub figura como alfa, y todo lo descrito aquí son afirmaciones del propio proyecto.',
    quickAnswerTop: {
      es: {
        question: '¿Puede openSkydive funcionar con un modelo local?',
        answer: 'Sí, según su documentación: eliges Ollama o LM Studio en Ajustes y las llamadas al modelo se quedan en tu equipo, salvo que indiques la dirección de otro ordenador. El modelo debe aceptar imágenes y llamar a herramientas, y el creador solo probó un modelo de Ollama en un Mac.',
        bullets: [
          'Se instala desde una imagen de disco de Mac, un archivo de instalación de Windows o un paquete .deb de Linux.',
          'Los modelos en la nube necesitan tu propia clave de un proveedor como OpenRouter, Anthropic, OpenAI, Google o DeepSeek.',
          'Según el README, la voz va aparte del ajuste del modelo: la voz en la nube envía tu voz a su proveedor incluso con un modelo local.',
          'Según el creador, la comprobación que pregunta antes de pasos arriesgados se deja algunos, por eso existe un ajuste de confirmación en cada paso.',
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
        label: 'Antes de instalar openSkydive',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es openSkydive?',
        anchor: 'what-is-openskydive',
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
            text: 'openSkydive es un agente de escritorio de código abierto y gratuito que hace clic y teclea en tus apps a partir de una tarea hablada o escrita, con un modelo en la nube o uno local.',
          },
          {
            type: 'plain-terms',
            text: 'Lo instalas, conectas un modelo o la demostración integrada, pulsas un atajo y describes la tarea; otros agentes de programación también pueden lanzar tareas por MCP.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.3.2 se publicó el 25 de diciembre de 2026 tras cuatro versiones en cuatro días, y GitHub indica que el repositorio se creó el 15 de diciembre de 2026; no se aplica aviso de proyecto abandonado.',
          'Instalación: un instalador por sistema; una demostración con guion no necesita clave y no hace clic en nada.',
          'Modelos: ocho proveedores, desde OpenRouter hasta Ollama y LM Studio en tu propio equipo; el modelo debe aceptar imágenes y llamar a herramientas.',
          'Creador: ThinkFlow Lab; la web no tiene página de privacidad, de información ni aviso legal, y no se nombra ningún país.',
          'Base: web, README, documento de privacidad y notas de versión, leídos el 25 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido openSkydive. Las afirmaciones sobre velocidad, seguridad y privacidad son las del propio proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar openSkydive',
        content: '**openSkydive puede hacer clic y teclear en tus apps y envía capturas de pantalla al proveedor de modelos que elijas, así que lee sus notas sobre instaladores sin firmar y registros antes de ejecutarlo.**',
        items: [
          'Lo que la web no destaca: según el [documento de privacidad](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md), el texto que escribe el agente, contraseñas incluidas, se guarda en texto plano en una carpeta de registros dentro de tu carpeta de usuario, y la app no tiene ajuste para desactivarlo.',
          'Instaladores: según las [notas de versión](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2), la app de Mac no está notarizada por Apple y el instalador de Windows no tiene firma de código, así que ambos sistemas pueden mostrar un aviso de seguridad; el README indica comprobar antes el valor SHA-256.',
          'Límites conocidos: Linux necesita una sesión X11 porque Wayland no permite capturas, clics ni escritura, y el creador probó modelos locales solo con Ollama en un Mac, no con LM Studio, Windows, Linux ni tarjetas NVIDIA.',
          'Precaución: el creador dice que la comprobación previa a enviar, borrar o pagar se deja algunos pasos arriesgados y sugiere el ajuste «Ask before every click or keystroke»; empieza en el modo Dry run, que no hace clic en nada.',
          'Alternativas: [Cua](/es/power-local-llm/cua-review), [usecomputer](/es/power-local-llm/usecomputer-review) u [Open Interpreter](/es/power-local-llm/open-interpreter-review), según quieras sandboxes, una capa sencilla de línea de comandos o un agente que ejecute código.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado openSkydive.',
      },
      overview: {
        id: 'what-is-openskydive',
        title: '¿Qué es openSkydive?',
        content: [
          '**openSkydive es una app superpuesta, creada con Tauri, Rust y un puente en Python, con la que un modelo lee el texto de accesibilidad y las capturas de una app y luego hace clic y teclea por ti.** Según el README, pulsas un atajo, dices o escribes una tarea y un agente basado en el marco openJiuwen la ejecuta; Claude Code, Codex o Cursor también pueden lanzar tareas mediante su servidor MCP, desactivado hasta que lo actives.',
          'Lo publica ThinkFlow Lab en [GitHub](https://github.com/ThinkFlowLab/openSkydive) y en [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/), y se presenta como alternativa independiente de código abierto a OpenAI Skydive; PromptQuorum no los ha comparado. La web no nombra a ninguna persona, dirección de empresa ni país.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**openSkydive se descarga como un instalador por sistema desde GitHub Releases, o se compila desde el código fuente.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Mac, Apple Silicon',
            'Cómo conseguirlo': '[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-macOS.dmg)',
          },
          {
            'Opción': 'Windows (x64)',
            'Cómo conseguirlo': '[Instalador .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Windows-setup.exe)',
          },
          {
            'Opción': 'Linux x64 (Debian, Ubuntu)',
            'Cómo conseguirlo': '[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Linux.deb)',
          },
          {
            'Opción': 'Sumas de verificación',
            'Cómo conseguirlo': '[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/SHA256SUMS)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)',
          },
          {
            'Opción': 'Documento de privacidad',
            'Cómo conseguirlo': '[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)',
          },
        ],
        note: 'Versión revisada: 0.3.2, publicada el 25 de diciembre de 2026 según la página de versiones de GitHub, que es la última actualización del proyecto en el momento de la comprobación. El creador indica comparar cada instalador con SHA256SUMS antes de abrirlo. El proyecto es gratuito con licencia Apache-2.0 y no requiere cuenta; solo pagas a tu proveedor de modelos. PromptQuorum no lo descargó ni lo ejecutó.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**openSkydive no necesita tarjeta gráfica por defecto; lo que necesites depende del modelo que conectes y de tu sistema.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'macOS',
            'Lo que dicen las fuentes': '14 o posterior, Apple Silicon; permisos de Accesibilidad y Grabación de pantalla',
          },
          {
            Elemento: 'Windows',
            'Lo que dicen las fuentes': 'x64, Windows 10 compilación 19041 o posterior, .NET Framework 4.8',
          },
          {
            Elemento: 'Linux',
            'Lo que dicen las fuentes': 'x64 Debian o Ubuntu, sesión X11, Python 3.11 a 3.14',
          },
          {
            Elemento: 'Modelo',
            'Lo que dicen las fuentes': 'Debe aceptar imágenes y llamar a herramientas',
          },
          {
            Elemento: 'Modelo local',
            'Lo que dicen las fuentes': 'Ollama o LM Studio; el creador aconseja 64k de contexto en Ollama',
          },
          {
            Elemento: 'Compilación',
            'Lo que dicen las fuentes': 'Git, uv, Rust y Node.js 22.12 o posterior',
          },
        ],
        note: 'La prueba local del creador usó Qwen3.5 9B en Ollama en un Mac Studio con 36 GB y vio subir la memoria a 26 GB durante una tarea de formulario; no se encontró ninguna otra cifra de hardware.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo que sigue procede del README o de las páginas del proyecto; nada se ha probado.**',
        ],
        items: [
          '**Cuatro modos.** Act hace la tarea, Background la hace sin traer la app al frente, Dry run muestra cada paso sin hacer clic y Guide te indica cada paso para que lo hagas tú.',
          '**Parar y pausar.** Pulsar Esc dos veces detiene una tarea, y tocar el ratón o el teclado la pausa en el modo Act.',
          '**Private mode.** El agente trabaja en una sola app que eliges; según el creador, el código escrito para eludir su comprobación aún podría llegar a otra app.',
          '**Servidor MCP.** `run_task`, `task_status`, `stop` y `set_mode` permiten a otros agentes lanzar tareas; está desactivado hasta que lo actives en Ajustes.',
          '**Voz.** El dictado se ejecuta en tu Mac en macOS, y una opción experimental de voz en la nube permite hablar mientras una tarea se ejecuta.',
          '**Historial local.** Las tareas terminadas se listan en tu equipo sin capturas, y el historial se puede desactivar.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el creador, tu proveedor de modelos recibe tu tarea y las capturas y el texto de accesibilidad de las apps en las que trabaja el agente, y con Ollama o LM Studio esas llamadas se quedan en tu equipo salvo que indiques la dirección de otro ordenador.** Fuera del Private mode recibe también los nombres de las apps en ejecución, y la voz en la nube envía tu voz a Google, OpenAI, OpenRouter o Alibaba Cloud, incluso con un modelo local.',
          'Según el documento de privacidad, las claves se guardan en el llavero del sistema, el archivo de historial es texto plano, GitHub recibe una consulta diaria de actualización que se puede desactivar, y el controlador de uso del equipo escribe un registro de cada paso, con el texto tecleado y los títulos de ventana, que permanece hasta que lo borres. La web no tiene una política de privacidad aparte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones de los responsables, no resultados de una auditoría. PromptQuorum no ha leído el código fuente a fondo ni inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren probar un agente de escritorio** con un modelo Ollama local en un Mac y aceptan un proyecto en alfa.',
          '**Desarrolladores que usan Claude Code, Codex o Cursor** y quieren que manejen un escritorio por MCP.',
          '**Usuarios de Windows y Linux** que buscan una capa gratuita de código abierto, siempre que Linux ejecute una sesión X11.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad.** El creador afirma que en macOS es diez veces más rápido que un agente clásico de uso del ordenador, a partir de una prueba de clics de 60 segundos en un MacBook Air M5; PromptQuorum no ejecutó tareas y la cifra de comparación es del creador.',
          '**Puntuación de benchmark.** La página del creador muestra un 93,5 % en OSWorld-Verified y lo llama n.º 1; según la página, esa puntuación es del agente openJiuwen que se usa en Windows con Claude Opus 5, no de openSkydive en sí, y no se revisó el artículo citado.',
          '**Afirmaciones de privacidad y seguridad.** Lo de funcionar solo en local y preguntar antes de actuar no se comparó con el código ni con el tráfico de red.',
          '**Madurez.** GitHub muestra un repositorio creado el 15 de diciembre de 2026 y versiones alfa, y no se nombra empresa ni país.',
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
            App: '[Cua](/es/power-local-llm/cua-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Herramientas gratuitas, planes alojados de pago / MIT (partes FSL-1.1-MIT)',
            'Diferencia clave': 'Herramientas de código abierto y sandboxes para que los agentes manejen apps de escritorio',
          },
          {
            App: '[usecomputer](/es/power-local-llm/usecomputer-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Herramienta de línea de comandos para capturas, clics y escritura; sin modelo incluido',
          },
          {
            App: '[Open Interpreter](/es/power-local-llm/open-interpreter-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Deja que un modelo ejecute código y controle el equipo',
          },
          {
            App: '[OpenClaw](/es/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Marco de orquestación para flujos de trabajo de agentes',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha. Ninguna se probó frente a openSkydive.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona openSkydive sin internet?',
            a: 'Según la documentación, las llamadas a Ollama o LM Studio se quedan en tu equipo, y escribir la tarea mantiene la voz en local. PromptQuorum no ha probado openSkydive sin red, y contacta con GitHub para buscar actualizaciones mientras no lo desactives.',
          },
          {
            q: '¿Necesita una suscripción a ChatGPT?',
            a: 'No, según el README: no usa ChatGPT, y empleas la clave de un proveedor como OpenRouter o un modelo en tu propio equipo.',
          },
          {
            q: '¿Es seguro dejarle controlar mi ordenador?',
            a: 'El creador incluyó Esc dos veces, pausa al tocar, Dry run y un ajuste para preguntar en cada clic, pero dice que su comprobación de riesgo se deja algunos pasos. Prueba primero Dry run sin datos privados en pantalla. No es asesoramiento de seguridad.',
          },
          {
            q: '¿Importan los instaladores sin firmar?',
            a: 'Tu sistema puede avisarte al abrirlos, así que compara primero el valor SHA-256 de cada instalador con SHA256SUMS, como aconseja el README; PromptQuorum no ha ejecutado ninguno.',
          },
          {
            q: '¿Quién hace openSkydive y cuál es la última versión?',
            a: 'Lo desarrolla ThinkFlow Lab; la web y el repositorio no nombran dirección de empresa ni país, así que el directorio no muestra bandera de sede. La última versión es [v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2), publicada el 25 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'openSkydive es un agente de escritorio de código abierto, gratuito y de rápida evolución que, según su creador, funciona con modelos locales de Ollama o LM Studio y con proveedores en la nube. En contra, el creador indica que la app de Mac no está notarizada, el instalador de Windows no tiene firma de código, el texto tecleado queda en registros de texto plano, su comprobación previa se deja algunos pasos y los modelos locales solo se probaron con Ollama en un Mac; sus cifras de velocidad y benchmark no se han verificado aquí. Comprueba los hashes, empieza con Dry run, mantén los datos privados fuera de la pantalla y prefiere escribir a usar la voz en la nube.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de openSkydive](https://thinkflowlab.ai/openskydive/) — resumen del producto, notas de instalación y cifras del creador, consultado el 25 de diciembre de 2026.',
          '[openSkydive en GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, licencia Apache-2.0 y SECURITY.md.',
          '[Documento de privacidad](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — qué sale del equipo y qué se guarda en local.',
          '[Guía de modelos](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — proveedores, requisitos y la prueba con modelo local.',
          '[Versión v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) — notas de versión, instaladores y estado de firma.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Cua](/es/power-local-llm/cua-review) — herramientas de código abierto para que los agentes manejen apps de escritorio.',
          '[Reseña de usecomputer](/es/power-local-llm/usecomputer-review) — una capa de línea de comandos para capturas y entradas.',
          '[Reseña de Open Interpreter](/es/power-local-llm/open-interpreter-review) — un modelo que ejecuta código y controla el equipo.',
          '[Reseña de OpenClaw](/es/power-local-llm/openclaw-review) — un marco de orquestación para flujos de trabajo de agentes.',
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
    title: 'Avis sur openSkydive : installateurs non signés et journaux en clair',
    seoTitle: 'Avis openSkydive : non signé, journaux en texte clair',
    intro: 'openSkydive est un agent de bureau gratuit qui, selon son éditeur, prend une tâche dictée ou saisie et clique et tape dans vos applications sous macOS, Windows et Linux, avec n’importe quel modèle, y compris Ollama ou LM Studio en local. Cet avis reprend son site, son README, son document de confidentialité et ses notes de version lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.',
    metaDescription: 'openSkydive est un agent de bureau gratuit avec Ollama local. Selon l’éditeur, installateurs non signés et texte saisi journalisé en clair dans les logs.',
    twitterDescription: 'openSkydive est un agent de bureau gratuit avec Ollama local. Selon l’éditeur, installateurs non signés et texte saisi journalisé en clair dans les logs.',
    audience: 'Les personnes qui veulent savoir si openSkydive fonctionne avec un modèle local, ce que signifient ses installateurs non signés et ses journaux en clair, ce qui quitte l’ordinateur et quelles affirmations de l’éditeur les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis openSkydive',
    targetKeywords: [
      'avis openskydive',
      'openskydive',
      'openskydive ollama',
      'openskydive modèle local',
      'openskydive mcp',
      'openskydive confidentialité',
      'thinkflowlab openskydive',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
      'Mac Studio',
    ],
    leadAnswerBlock: '**openSkydive (version 0.3.2, publiée le 25 décembre 2026) est un agent de bureau gratuit sous licence Apache-2.0 pour macOS, Windows et Linux qui, selon son éditeur, fonctionne avec tout modèle acceptant les images et appelant des outils, dont Ollama et LM Studio en local ; selon son document de confidentialité, le texte saisi par l’agent est conservé en clair, et selon les notes de version l’app Mac n’est pas notariée par Apple et l’installateur Windows n’a pas de signature de code.** Il est étiqueté alpha sur GitHub, et tout ce qui est décrit ici relève des déclarations du projet lui-même.',
    quickAnswerTop: {
      fr: {
        question: 'openSkydive peut-il fonctionner avec un modèle local ?',
        answer: 'Oui, selon sa documentation : vous choisissez Ollama ou LM Studio dans les réglages et les appels au modèle restent sur votre ordinateur, sauf si vous saisissez l’adresse d’un autre ordinateur. Le modèle doit accepter les images et appeler des outils, et l’éditeur n’a testé qu’un modèle Ollama sur un Mac.',
        bullets: [
          'Il s’installe depuis une image disque Mac, un fichier d’installation Windows ou un paquet .deb Linux.',
          'Les modèles cloud demandent votre propre clé chez un fournisseur comme OpenRouter, Anthropic, OpenAI, Google ou DeepSeek.',
          'Selon le README, la voix est distincte du réglage du modèle : la voix cloud envoie votre voix à son fournisseur même avec un modèle local.',
          'Selon l’éditeur, la vérification qui demande avant les étapes risquées en manque certaines, d’où un réglage de confirmation à chaque étape.',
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
        label: 'Avant d’installer openSkydive',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’openSkydive ?',
        anchor: 'what-is-openskydive',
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
            text: 'openSkydive est un agent de bureau open source gratuit qui clique et tape dans vos applications à partir d’une tâche dictée ou saisie, avec un modèle cloud ou local.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez, connectez un modèle ou la démo intégrée, appuyez sur un raccourci et décrivez la tâche ; d’autres agents de programmation peuvent aussi lancer des tâches via MCP.',
          },
        ],
        items: [
          'Maintenance : la version 0.3.2 est parue le 25 décembre 2026 après quatre versions en quatre jours, et GitHub indique que le dépôt a été créé le 15 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Installation : un installateur par système ; une démo scriptée n’exige aucune clé et ne clique sur rien.',
          'Modèles : huit fournisseurs, d’OpenRouter à Ollama et LM Studio sur votre propre ordinateur ; le modèle doit accepter les images et appeler des outils.',
          'Éditeur : ThinkFlow Lab ; le site n’a ni page de confidentialité, ni page à propos, ni mentions légales, et aucun pays n’est cité.',
          'Base : site, README, document de confidentialité et notes de version, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré openSkydive. Les affirmations sur la vitesse, la sécurité et la confidentialité sont celles du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer openSkydive',
        content: '**openSkydive peut cliquer et taper dans vos applications et envoie des captures d’écran au fournisseur de modèle que vous choisissez ; lisez donc ses notes sur les installateurs non signés et les journaux avant de le lancer.**',
        items: [
          'Ce que le site ne met pas en avant : selon le [document de confidentialité](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md), le texte saisi par l’agent, mots de passe compris, est écrit en clair dans un dossier de journaux de votre dossier utilisateur, et l’app n’a aucun réglage pour le désactiver.',
          'Installateurs : selon les [notes de version](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2), l’app Mac n’est pas notariée par Apple et l’installateur Windows n’a pas de signature de code ; les deux systèmes peuvent donc afficher un avertissement, et le README conseille de vérifier d’abord la valeur SHA-256.',
          'Limites connues : Linux exige une session X11 car Wayland ne permet ni captures, ni clics, ni saisie, et l’éditeur n’a testé les modèles locaux qu’avec Ollama sur un Mac, pas avec LM Studio, Windows, Linux ni cartes NVIDIA.',
          'Prudence : l’éditeur dit que la vérification avant d’envoyer, de supprimer ou de payer manque certaines étapes risquées et propose le réglage « Ask before every click or keystroke » ; commencez en mode Dry run, qui ne clique sur rien.',
          'Alternatives : [Cua](/fr/power-local-llm/cua-review), [usecomputer](/fr/power-local-llm/usecomputer-review) ou [Open Interpreter](/fr/power-local-llm/open-interpreter-review), selon que vous voulez des bacs à sable, une couche simple en ligne de commande ou un agent qui exécute du code.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé openSkydive.',
      },
      overview: {
        id: 'what-is-openskydive',
        title: 'Qu’est-ce qu’openSkydive ?',
        content: [
          '**openSkydive est une app en surimpression, construite avec Tauri, Rust et un pont Python, qui laisse un modèle lire le texte d’accessibilité et les captures d’une app, puis cliquer et taper à votre place.** Selon le README, vous appuyez sur un raccourci, dites ou saisissez une tâche et un agent construit sur le cadre openJiuwen l’exécute ; Claude Code, Codex ou Cursor peuvent aussi lancer des tâches via son serveur MCP, désactivé tant que vous ne l’activez pas.',
          'Il est publié par ThinkFlow Lab sur [GitHub](https://github.com/ThinkFlowLab/openSkydive) et sur [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/), et se présente comme une alternative open source indépendante à OpenAI Skydive ; PromptQuorum ne les a pas comparés. Le site ne nomme ni personne, ni adresse d’entreprise, ni pays.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**openSkydive se télécharge sous forme d’un installateur par système depuis GitHub Releases, ou se compile depuis les sources.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon',
            'Comment l’obtenir': '[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-macOS.dmg)',
          },
          {
            Option: 'Windows (x64)',
            'Comment l’obtenir': '[Installateur .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Windows-setup.exe)',
          },
          {
            Option: 'Linux x64 (Debian, Ubuntu)',
            'Comment l’obtenir': '[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Linux.deb)',
          },
          {
            Option: 'Sommes de contrôle',
            'Comment l’obtenir': '[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/SHA256SUMS)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)',
          },
          {
            Option: 'Document de confidentialité',
            'Comment l’obtenir': '[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)',
          },
        ],
        note: 'Version examinée : 0.3.2, publiée le 25 décembre 2026 selon la page de versions GitHub, soit la dernière mise à jour du projet au moment de la vérification. L’éditeur conseille de comparer chaque installateur à SHA256SUMS avant de l’ouvrir. Le projet est gratuit sous licence Apache-2.0 et n’exige aucun compte ; vous ne payez que votre fournisseur de modèle. PromptQuorum ne l’a ni téléchargé ni exécuté.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**openSkydive n’exige pas de carte graphique par défaut ; ce qu’il vous faut dépend du modèle connecté et de votre système.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'macOS',
            'Ce que disent les sources': '14 ou plus récent, Apple Silicon ; autorisations Accessibilité et Enregistrement d’écran',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'x64, Windows 10 build 19041 ou plus, .NET Framework 4.8',
          },
          {
            'Élément': 'Linux',
            'Ce que disent les sources': 'x64 Debian ou Ubuntu, session X11, Python 3.11 à 3.14',
          },
          {
            'Élément': 'Modèle',
            'Ce que disent les sources': 'Doit accepter les images et appeler des outils',
          },
          {
            'Élément': 'Modèle local',
            'Ce que disent les sources': 'Ollama ou LM Studio ; l’éditeur conseille un contexte de 64k dans Ollama',
          },
          {
            'Élément': 'Compilation',
            'Ce que disent les sources': 'Git, uv, Rust et Node.js 22.12 ou plus',
          },
        ],
        note: 'Le test local de l’éditeur a utilisé Qwen3.5 9B dans Ollama sur un Mac Studio de 36 Go et vu la mémoire monter à 26 Go pendant une tâche de formulaire ; aucun autre chiffre matériel n’a été trouvé.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du README ou des pages du projet ; rien n’a été testé.**',
        ],
        items: [
          '**Quatre modes.** Act exécute la tâche, Background l’exécute sans passer l’app au premier plan, Dry run montre chaque étape sans cliquer, et Guide vous indique chaque étape à faire vous-même.',
          '**Arrêt et pause.** Appuyer deux fois sur Échap arrête une tâche, et toucher la souris ou le clavier la met en pause en mode Act.',
          '**Private mode.** L’agent travaille dans une seule app de votre choix ; selon l’éditeur, du code écrit pour contourner sa vérification pourrait encore atteindre une autre app.',
          '**Serveur MCP.** `run_task`, `task_status`, `stop` et `set_mode` permettent à d’autres agents de lancer des tâches ; il est désactivé tant que vous ne l’activez pas dans les réglages.',
          '**Voix.** La dictée s’exécute sur votre Mac sous macOS, et une option expérimentale de voix cloud permet de parler pendant qu’une tâche tourne.',
          '**Historique local.** Les tâches terminées sont listées sur votre ordinateur sans captures, et l’historique peut être désactivé.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon l’éditeur, votre fournisseur de modèle reçoit votre tâche ainsi que les captures et le texte d’accessibilité des apps où l’agent travaille, et avec Ollama ou LM Studio ces appels restent sur votre ordinateur, sauf si vous saisissez l’adresse d’un autre ordinateur.** Hors Private mode, il reçoit aussi les noms des apps en cours d’exécution, et la voix cloud envoie votre voix à Google, OpenAI, OpenRouter ou Alibaba Cloud, même avec un modèle local.',
          'Selon le document de confidentialité, les clés sont conservées dans le trousseau du système, le fichier d’historique est en texte clair, GitHub reçoit une requête de mise à jour par jour que l’on peut désactiver, et le pilote d’utilisation de l’ordinateur écrit un journal de chaque étape, avec le texte saisi et les titres de fenêtres, qui reste jusqu’à sa suppression. Le site n’a pas de politique de confidentialité distincte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations des responsables, pas des résultats d’audit. PromptQuorum n’a ni lu le code source en profondeur ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes qui veulent essayer un agent de bureau** avec un modèle Ollama local sur un Mac et acceptent un projet en alpha.',
          '**Les développeurs qui utilisent Claude Code, Codex ou Cursor** et veulent qu’ils pilotent un bureau via MCP.',
          '**Les utilisateurs de Windows et Linux** qui cherchent une surcouche open source gratuite, tant que Linux tourne en session X11.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Vitesse.** L’éditeur la dit dix fois plus rapide qu’un agent classique d’utilisation de l’ordinateur sous macOS, d’après un test de clics de 60 secondes sur un MacBook Air M5 ; PromptQuorum n’a exécuté aucune tâche et le chiffre de comparaison vient de l’éditeur.',
          '**Score de benchmark.** La page de l’éditeur affiche 93,5 % sur OSWorld-Verified et le qualifie de n° 1 ; selon la page, ce score est celui de l’agent openJiuwen utilisé sous Windows avec Claude Opus 5, pas d’openSkydive lui-même, et l’article cité n’a pas été vérifié.',
          '**Affirmations de confidentialité et de sécurité.** Le fonctionnement purement local et la demande préalable n’ont été comparés ni au code ni au trafic réseau.',
          '**Maturité.** GitHub montre un dépôt créé le 15 décembre 2026 et des versions alpha, et ni entreprise ni pays ne sont cités.',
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
            App: '[Cua](/fr/power-local-llm/cua-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Outils gratuits, offres hébergées payantes / MIT (parties FSL-1.1-MIT)',
            'Différence clé': 'Outils open source et bacs à sable pour que les agents pilotent des applications de bureau',
          },
          {
            App: '[usecomputer](/fr/power-local-llm/usecomputer-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Outil en ligne de commande pour captures, clics et saisie ; aucun modèle inclus',
          },
          {
            App: '[Open Interpreter](/fr/power-local-llm/open-interpreter-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Laisse un modèle exécuter du code et contrôler l’ordinateur',
          },
          {
            App: '[OpenClaw](/fr/power-local-llm/openclaw-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Cadre d’orchestration pour des flux de travail d’agents',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque application sur sa propre fiche. Aucune n’a été testée face à openSkydive.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'openSkydive fonctionne-t-il sans internet ?',
            a: 'Selon la documentation, les appels à Ollama ou LM Studio restent sur votre ordinateur, et saisir la tâche garde la voix en local. PromptQuorum n’a pas testé openSkydive sans réseau, et il contacte GitHub pour les mises à jour tant que vous ne le désactivez pas.',
          },
          {
            q: 'Faut-il un abonnement ChatGPT ?',
            a: 'Non, selon le README : il n’utilise pas ChatGPT, et vous employez la clé d’un fournisseur comme OpenRouter ou un modèle sur votre propre ordinateur.',
          },
          {
            q: 'Est-il sûr de lui laisser piloter mon ordinateur ?',
            a: 'L’éditeur a prévu Échap deux fois, la pause au toucher, Dry run et un réglage de confirmation à chaque clic, mais dit que sa vérification des risques manque certaines étapes. Essayez d’abord Dry run sans données privées à l’écran. Ce n’est pas un conseil de sécurité.',
          },
          {
            q: 'Les installateurs non signés posent-ils problème ?',
            a: 'Votre système peut vous avertir à l’ouverture ; comparez donc d’abord la valeur SHA-256 de chaque installateur à SHA256SUMS, comme le conseille le README. PromptQuorum n’en a exécuté aucun.',
          },
          {
            q: 'Qui fait openSkydive, et quelle est la dernière version ?',
            a: 'ThinkFlow Lab le développe ; le site et le dépôt ne citent ni adresse d’entreprise ni pays, donc l’annuaire n’affiche pas de drapeau de siège. La dernière version est [v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2), publiée le 25 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'openSkydive est un agent de bureau open source gratuit, qui évolue vite et qui, selon son éditeur, fonctionne avec des modèles locaux Ollama ou LM Studio comme avec des fournisseurs cloud. En contrepartie, l’éditeur indique que l’app Mac n’est pas notariée, que l’installateur Windows n’a pas de signature de code, que le texte saisi reste dans des journaux en clair, que sa vérification préalable manque certaines étapes et que les modèles locaux n’ont été testés qu’avec Ollama sur un Mac ; ses chiffres de vitesse et de benchmark ne sont pas vérifiés ici. Vérifiez les empreintes, commencez en Dry run, gardez les données privées hors écran et préférez la saisie à la voix cloud.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’openSkydive](https://thinkflowlab.ai/openskydive/) — présentation du produit, notes d’installation et chiffres de l’éditeur, consultés le 25 décembre 2026.',
          '[openSkydive sur GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, licence Apache-2.0 et SECURITY.md.',
          '[Document de confidentialité](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — ce qui quitte l’ordinateur et ce qui reste en local.',
          '[Guide des modèles](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — fournisseurs, prérequis et test avec un modèle local.',
          '[Version v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) — notes de version, installateurs et état de la signature.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Cua](/fr/power-local-llm/cua-review) — des outils open source pour que les agents pilotent des applications de bureau.',
          '[Avis sur usecomputer](/fr/power-local-llm/usecomputer-review) — une couche en ligne de commande pour captures et saisies.',
          '[Avis sur Open Interpreter](/fr/power-local-llm/open-interpreter-review) — un modèle qui exécute du code et contrôle l’ordinateur.',
          '[Avis sur OpenClaw](/fr/power-local-llm/openclaw-review) — un cadre d’orchestration pour des flux de travail d’agents.',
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
    title: 'openSkydiveレビュー：未署名インストーラーと入力文字の平文ログ',
    seoTitle: 'openSkydiveレビュー：未署名と平文ログの注意点',
    intro: 'openSkydiveは無料のデスクトップエージェントで、開発元によると、音声または文字で伝えた作業をmacOS・Windows・Linuxのアプリ上でクリックと入力により実行します。ローカルのOllamaやLM Studioを含むあらゆるモデルを使えます。本レビューは2026年12月25日に確認した公式サイト、README、プライバシー文書、リリースノートに基づいており、PromptQuorumはopenSkydiveをインストールも実行もしていません。',
    metaDescription: 'openSkydiveはローカルのOllamaも使える無料のデスクトップエージェントです。開発元によるとインストーラーは未署名で、入力した文字は平文でログに残ります。',
    twitterDescription: 'openSkydiveはローカルのOllamaも使える無料のデスクトップエージェントです。開発元によるとインストーラーは未署名で、入力した文字は平文でログに残ります。',
    audience: 'openSkydiveがローカルモデルで動くか、未署名のインストーラーと平文ログが何を意味するか、何が端末の外へ出るか、情報源で確認できなかった開発元の主張は何かを知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'openSkydive レビュー',
    targetKeywords: [
      'openskydive レビュー',
      'openskydive',
      'openskydive ollama',
      'openskydive ローカルモデル',
      'openskydive mcp',
      'openskydive プライバシー',
      'thinkflowlab openskydive',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
      'Mac Studio',
    ],
    leadAnswerBlock: '**openSkydive（バージョン0.3.2、2026年12月25日公開）は、Apache-2.0ライセンスの無料のデスクトップエージェントで、macOS・Windows・Linuxに対応します。開発元によると、画像を受け取りツールを呼び出せるモデルならローカルのOllamaやLM Studioを含めて使えます。プライバシー文書によるとエージェントが入力した文字は平文で保存され、リリースノートによるとMac版はAppleの公証がなく、Windows版インストーラーにはコード署名がありません。** GitHubではアルファ版と表示されており、ここに書いた動作はすべてプロジェクト自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'openSkydiveはローカルモデルで動きますか？',
        answer: 'ドキュメントによると動きます。設定でOllamaまたはLM Studioを選べば、別のコンピューターのアドレスを入力しない限りモデルへの呼び出しは端末内にとどまります。モデルは画像を受け取りツールを呼び出せる必要があり、開発元が試したのはMac上のOllamaモデル1つだけです。',
        bullets: [
          'Macのディスクイメージ、Windowsのセットアップファイル、Linuxの.debパッケージからインストールします。',
          'クラウドモデルにはOpenRouter、Anthropic、OpenAI、Google、DeepSeekなどの自分のキーが必要です。',
          'READMEによると、音声はモデル設定とは別で、クラウド音声はローカルモデルでも話した内容を事業者に送ります。',
          '開発元によると、危険な操作の前に確認する仕組みは一部を見逃すため、毎回確認する設定が用意されています。',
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
        label: 'openSkydiveをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'openSkydiveとは',
        anchor: 'what-is-openskydive',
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
            text: 'openSkydiveは、音声または文字で伝えた作業をアプリ上のクリックと入力で実行する無料のオープンソースのデスクトップエージェントで、クラウドモデルもローカルモデルも使えます。',
          },
          {
            type: 'plain-terms',
            text: 'インストールし、モデルか内蔵デモを接続してショートカットを押し、作業を伝えます。ほかのコーディングエージェントもMCP経由で作業を開始できます。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.3.2は4日間で4回目のリリースとして2026年12月25日に公開され、GitHubではリポジトリの作成日が2026年12月15日となっています。更新停止の警告は該当しません。',
          '導入：システムごとにインストーラーが1つあり、台本どおりに動くデモはキー不要で何もクリックしません。',
          'モデル：OpenRouterから自分のコンピューター上のOllamaやLM Studioまで8つの事業者。モデルは画像を受け取りツールを呼び出せる必要があります。',
          '開発元：ThinkFlow Lab。サイトにプライバシー、会社概要、運営者情報のページはなく、国も示されていません。',
          '根拠：2026年12月25日に確認したサイト、README、プライバシー文書、リリースノート。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはopenSkydiveをインストールも実行も計測もしていません。以下の速度・安全性・プライバシーに関する記述はプロジェクト自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'openSkydiveをインストールする前に',
        content: '**openSkydiveはアプリ上でクリックと入力を行い、画面のスクリーンショットを選んだモデル事業者に送ります。実行する前に、未署名インストーラーとログの注意点を読んでください。**',
        items: [
          '公式サイトが前面に出していない点：[プライバシー文書](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)によると、エージェントが入力した文字はパスワードも含めてユーザーフォルダー内のログフォルダーに平文で書き込まれ、これを止める設定はありません。',
          'インストーラー：[リリースノート](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2)によると、Mac版はAppleの公証がなく、Windows版インストーラーにはコード署名がないため、どちらのOSでも警告が出ることがあります。READMEは先にSHA-256値を確認するよう勧めています。',
          '既知の制限：Waylandではスクリーンショットもクリックも入力もできないため、LinuxにはX11セッションが必要です。開発元がローカルモデルを試したのはMac上のOllamaだけで、LM Studio、Windows、Linux、NVIDIAのグラフィックスカードでは試していません。',
          '注意点：開発元は、送信・削除・支払いの前に確認する仕組みが危険な操作の一部を見逃すと述べ、「Ask before every click or keystroke」設定を勧めています。何もクリックしないDry runモードから始めてください。',
          '代替ツール：サンドボックスなら[Cua](/ja/power-local-llm/cua-review)、シンプルなコマンドライン層なら[usecomputer](/ja/power-local-llm/usecomputer-review)、コードを実行するエージェントなら[Open Interpreter](/ja/power-local-llm/open-interpreter-review)。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはopenSkydiveをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-openskydive',
        title: 'openSkydiveとは',
        content: [
          '**openSkydiveは、Tauri、Rust、Pythonブリッジで作られたオーバーレイ型アプリで、モデルがアプリのアクセシビリティ情報とスクリーンショットを読み取り、代わりにクリックと入力を行います。** READMEによると、ショートカットを押して作業を話すか入力すると、openJiuwenフレームワーク上に作られたエージェントが実行します。Claude Code、Codex、CursorもMCPサーバー経由で作業を開始できますが、MCPサーバーは有効にするまでオフです。',
          'ThinkFlow Labが[GitHub](https://github.com/ThinkFlowLab/openSkydive)と[thinkflowlab.ai](https://thinkflowlab.ai/openskydive/)で公開しており、OpenAI Skydiveの独立したオープンソースの代替を名乗っています。PromptQuorumは両者を比較していません。サイトは個人も会社の住所も国も挙げていません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**openSkydiveはGitHub Releasesからシステムごとのインストーラーをダウンロードするか、ソースからビルドして使います。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac（Apple Silicon）',
            '入手方法': '[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-macOS.dmg)',
          },
          {
            '項目': 'Windows（x64）',
            '入手方法': '[セットアップ.exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Windows-setup.exe)',
          },
          {
            '項目': 'Linux x64（Debian、Ubuntu）',
            '入手方法': '[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Linux.deb)',
          },
          {
            '項目': 'チェックサム',
            '入手方法': '[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/SHA256SUMS)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)',
          },
          {
            '項目': 'プライバシー文書',
            '入手方法': '[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)',
          },
        ],
        note: '確認したバージョン：0.3.2。GitHubのリリースページによると2026年12月25日に公開されており、確認時点でのプロジェクトの最新の更新です。開発元は、開く前に各インストーラーをSHA256SUMSと照合するよう案内しています。プロジェクトはApache-2.0で無料、アカウントは不要で、支払うのはモデル事業者への利用料だけです。PromptQuorumはダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**openSkydiveは初期設定ではグラフィックスカードを必要としません。必要なものは接続するモデルとお使いのシステムによって変わります。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'macOS',
            '情報源の記述': '14以降、Apple Silicon。アクセシビリティと画面収録の許可',
          },
          {
            '項目': 'Windows',
            '情報源の記述': 'x64、Windows 10 ビルド19041以降、.NET Framework 4.8',
          },
          {
            '項目': 'Linux',
            '情報源の記述': 'x64のDebianまたはUbuntu、X11セッション、Python 3.11〜3.14',
          },
          {
            '項目': 'モデル',
            '情報源の記述': '画像を受け取りツールを呼び出せること',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記述': 'OllamaまたはLM Studio。開発元はOllamaで64kのコンテキストを推奨',
          },
          {
            '項目': 'ソースビルド',
            '情報源の記述': 'Git、uv、Rust、Node.js 22.12以降',
          },
        ],
        note: '開発元のローカルテストは36 GBのMac StudioでOllamaのQwen3.5 9Bを使い、フォーム作業中にメモリ使用量が26 GBまで増えたとしています。ほかのハードウェアの数値は見つかりませんでした。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべてREADMEまたはプロジェクトのページに基づく内容で、テストはしていません。**',
        ],
        items: [
          '**4つのモード。** Actは作業を実行し、Backgroundはアプリを前面に出さずに実行し、Dry runは各手順を見せるだけで何もクリックせず、Guideは各手順を自分で行えるよう案内します。',
          '**停止と一時停止。** Escを2回押すと作業が止まり、Actモードではマウスやキーボードに触れると一時停止します。',
          '**Private mode。** エージェントは選んだ1つのアプリだけで動きます。開発元によると、確認をすり抜けるよう書かれたコードは別のアプリに届く可能性があります。',
          '**MCPサーバー。** `run_task`、`task_status`、`stop`、`set_mode`でほかのエージェントが作業を開始できます。設定で有効にするまでオフです。',
          '**音声。** macOSでは音声入力が自分のMac上で動き、実験的なクラウド音声では実行中の作業に話しかけて内容を変えられます。',
          '**ローカル履歴。** 完了した作業はスクリーンショットなしで端末に一覧表示され、履歴はオフにできます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元によると、モデル事業者には作業内容と、エージェントが操作するアプリのスクリーンショットおよびアクセシビリティ情報が送られ、OllamaやLM Studioでは別のコンピューターのアドレスを入力しない限りこれらの呼び出しは端末内にとどまります。** Private mode以外では実行中のアプリ名も送られ、クラウド音声はローカルモデルを使っていても話した内容をGoogle、OpenAI、OpenRouter、Alibaba Cloudに送ります。',
          'プライバシー文書によると、キーはシステムのキーチェーンに保存され、履歴ファイルは平文で、GitHubには1日1回の更新確認が送られ（オフにできます）、コンピューター操作ドライバーは入力した文字とウィンドウタイトルを含む各手順のログを、削除するまで保存します。サイトに独立したプライバシーポリシーのページはありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**デスクトップエージェントを試したい人**。MacのローカルOllamaモデルで、アルファ版のプロジェクトを許容できる場合。',
          '**Claude Code、Codex、Cursorを使う開発者**で、MCP経由でデスクトップを操作させたい人。',
          '**WindowsやLinuxのユーザー**で、無料のオープンソースのオーバーレイを探していて、LinuxがX11セッションの人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**速度。** 開発元はmacOSで従来のコンピューター操作エージェントの10倍速いとしており、根拠はMacBook Air M5での60秒のクリックテストです。PromptQuorumは作業を実行しておらず、比較に使われた数値も開発元のものです。',
          '**ベンチマークの点数。** 開発元のページはOSWorld-Verifiedで93.5%と示して1位としていますが、ページによるとこの点数はWindowsで使われるopenJiuwenのエージェントとClaude Opus 5によるもので、openSkydive自体のものではありません。引用された論文は確認していません。',
          '**プライバシーと安全性の主張。** ローカルのみで動くことや事前確認についての記述は、コードやネットワーク通信と照合していません。',
          '**成熟度。** GitHubでは2026年12月15日に作成されたリポジトリとアルファ版のリリースが確認でき、会社も国も示されていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '料金／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Cua](/ja/power-local-llm/cua-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': 'ツールは無料、ホスト型は有料／MIT（一部FSL-1.1-MIT）',
            '主な違い': 'エージェントがデスクトップアプリを操作するためのオープンソースのツールとサンドボックス',
          },
          {
            'アプリ': '[usecomputer](/ja/power-local-llm/usecomputer-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': '無料／MIT',
            '主な違い': 'スクリーンショット、クリック、入力のためのコマンドラインツール。モデルは含まれない',
          },
          {
            'アプリ': '[Open Interpreter](/ja/power-local-llm/open-interpreter-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': '無料／Apache-2.0',
            '主な違い': 'モデルにコードを実行させ、コンピューターを操作させる',
          },
          {
            'アプリ': '[OpenClaw](/ja/power-local-llm/openclaw-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': '無料／MIT',
            '主な違い': 'エージェントのワークフロー向けオーケストレーションフレームワーク',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの現在の料金、ライセンス、対応OSは公式ページで確認してください。いずれもopenSkydiveとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'openSkydiveはインターネットなしで動きますか？',
            a: 'ドキュメントによると、OllamaやLM Studioへの呼び出しは端末内にとどまり、作業を文字で入力すれば音声も端末内に保てます。PromptQuorumはネットワークなしでは試しておらず、更新確認をオフにしない限りGitHubに接続します。',
          },
          {
            q: 'ChatGPTの契約は必要ですか？',
            a: 'READMEによると不要です。ChatGPTは使わず、OpenRouterなどの事業者のキーか、自分のコンピューター上のモデルを使います。',
          },
          {
            q: 'コンピューターを操作させて安全ですか？',
            a: '開発元はEsc 2回、触れたときの一時停止、Dry run、毎回確認する設定を用意していますが、リスク確認は一部の手順を見逃すと述べています。画面に個人データがない状態でまずDry runを試してください。これはセキュリティ上の助言ではありません。',
          },
          {
            q: '未署名のインストーラーは問題ですか？',
            a: '開くときにシステムが警告することがあるため、READMEの案内どおり、先に各インストーラーのSHA-256値をSHA256SUMSと照合してください。PromptQuorumはどれも実行していません。',
          },
          {
            q: 'openSkydiveを作っているのは誰で、最新バージョンは何ですか？',
            a: '開発しているのはThinkFlow Labで、サイトにもリポジトリにも会社の住所や国はないため、ディレクトリに本社の旗は表示していません。最新リリースは2026年12月25日公開の[v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2)です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'openSkydiveは、開発元によるとローカルのOllamaやLM Studioのモデルにもクラウド事業者にも対応する、無料でオープンソースの更新が速いデスクトップエージェントです。一方で開発元は、Mac版は公証されておらず、Windows版インストーラーにはコード署名がなく、入力した文字は平文ログに残り、確認の仕組みは一部の手順を見逃し、ローカルモデルはMac上のOllamaでしか試していないと述べています。速度とベンチマークの数値は本ページでは検証していません。ハッシュを確認し、Dry runから始め、個人データを画面に出さず、クラウド音声より文字入力を選んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[openSkydive公式サイト](https://thinkflowlab.ai/openskydive/) — 製品概要、インストール案内、開発元の数値。2026年12月25日に確認。',
          '[GitHubのopenSkydive](https://github.com/ThinkFlowLab/openSkydive) — README、Apache-2.0ライセンス、SECURITY.md。',
          '[プライバシー文書](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — 端末の外へ出るものとローカルに残るもの。',
          '[モデルガイド](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — 事業者、要件、ローカルモデルのテスト。',
          '[リリースv0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) — リリースノート、インストーラー、署名の状況。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Cuaレビュー](/ja/power-local-llm/cua-review) — エージェントにデスクトップアプリを操作させるオープンソースのツール。',
          '[usecomputerレビュー](/ja/power-local-llm/usecomputer-review) — スクリーンショットと入力のためのコマンドライン層。',
          '[Open Interpreterレビュー](/ja/power-local-llm/open-interpreter-review) — コードを実行しコンピューターを操作するモデル。',
          '[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — エージェントのワークフロー向けオーケストレーションフレームワーク。',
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
    title: 'Análise do openSkydive: instaladores sem assinatura e logs em texto puro',
    seoTitle: 'Análise do openSkydive: sem assinatura e logs em texto',
    intro: 'O openSkydive é um agente de desktop gratuito que, segundo o criador, recebe uma tarefa falada ou digitada e clica e digita nos seus apps no macOS, Windows e Linux, com qualquer modelo, inclusive Ollama ou LM Studio local. Esta análise reflete o site, o README, o documento de privacidade e as notas de versão lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O openSkydive é um agente de desktop gratuito com Ollama local. Segundo o criador, os instaladores não são assinados e o texto digitado fica em log puro.',
    twitterDescription: 'O openSkydive é um agente de desktop gratuito com Ollama local. Segundo o criador, os instaladores não são assinados e o texto digitado fica em log puro.',
    audience: 'Pessoas que querem saber se o openSkydive funciona com um modelo local, o que significam seus instaladores sem assinatura e seus logs em texto puro, o que sai do computador e quais afirmações do criador as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do openSkydive',
    targetKeywords: [
      'análise openskydive',
      'openskydive',
      'openskydive ollama',
      'openskydive modelo local',
      'openskydive mcp',
      'openskydive privacidade',
      'thinkflowlab openskydive',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
      'Mac Studio',
    ],
    leadAnswerBlock: '**O openSkydive (versão 0.3.2, publicada em 25 de dezembro de 2026) é um agente de desktop gratuito, com licença Apache-2.0, para macOS, Windows e Linux que, segundo o criador, funciona com qualquer modelo que aceite imagens e chame ferramentas, incluindo Ollama e LM Studio locais; segundo o documento de privacidade, o texto que o agente digita é guardado em texto puro, e segundo as notas de versão o app para Mac não tem notarização da Apple e o instalador do Windows não tem assinatura de código.** No GitHub ele está marcado como alfa, e tudo o que é descrito aqui são declarações do próprio projeto.',
    quickAnswerTop: {
      pt: {
        question: 'O openSkydive funciona com um modelo local?',
        answer: 'Sim, segundo a documentação: você escolhe Ollama ou LM Studio nos ajustes e as chamadas ao modelo ficam no seu computador, a menos que você informe o endereço de outro computador. O modelo precisa aceitar imagens e chamar ferramentas, e o criador testou apenas um modelo do Ollama em um Mac.',
        bullets: [
          'Instala-se a partir de uma imagem de disco do Mac, de um arquivo de instalação do Windows ou de um pacote .deb do Linux.',
          'Modelos na nuvem exigem sua própria chave de um provedor como OpenRouter, Anthropic, OpenAI, Google ou DeepSeek.',
          'Segundo o README, a voz é separada do ajuste do modelo: a voz na nuvem envia sua fala ao provedor mesmo com um modelo local.',
          'Segundo o criador, a verificação que pergunta antes de passos arriscados deixa passar alguns, por isso existe um ajuste de confirmação a cada passo.',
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
        label: 'Antes de instalar o openSkydive',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o openSkydive?',
        anchor: 'what-is-openskydive',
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
            text: 'O openSkydive é um agente de desktop de código aberto e gratuito que clica e digita nos seus apps a partir de uma tarefa falada ou digitada, com um modelo na nuvem ou local.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala, conecta um modelo ou a demonstração integrada, aperta um atalho e descreve a tarefa; outros agentes de programação também podem iniciar tarefas por MCP.',
          },
        ],
        items: [
          'Manutenção: a versão 0.3.2 saiu em 25 de dezembro de 2026, após quatro versões em quatro dias, e o GitHub indica que o repositório foi criado em 15 de dezembro de 2026; não se aplica aviso de projeto abandonado.',
          'Instalação: um instalador por sistema; uma demonstração com roteiro não precisa de chave e não clica em nada.',
          'Modelos: oito provedores, do OpenRouter ao Ollama e LM Studio no seu próprio computador; o modelo precisa aceitar imagens e chamar ferramentas.',
          'Criador: ThinkFlow Lab; o site não tem página de privacidade, sobre ou aviso legal, e nenhum país é citado.',
          'Base: site, README, documento de privacidade e notas de versão, lidos em 25 de dezembro de 2026, sem teste próprio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o openSkydive. As afirmações sobre velocidade, segurança e privacidade são as do próprio projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o openSkydive',
        content: '**O openSkydive pode clicar e digitar nos seus apps e envia capturas de tela ao provedor de modelo que você escolher; leia as notas sobre instaladores sem assinatura e logs antes de executá-lo.**',
        items: [
          'O que o site não destaca: segundo o [documento de privacidade](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md), o texto que o agente digita, inclusive senhas, é gravado em texto puro em uma pasta de logs dentro da sua pasta de usuário, e o app não tem ajuste para desativar isso.',
          'Instaladores: segundo as [notas de versão](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2), o app para Mac não tem notarização da Apple e o instalador do Windows não tem assinatura de código, então os dois sistemas podem mostrar um aviso de segurança; o README manda conferir antes o valor SHA-256.',
          'Limites conhecidos: o Linux precisa de uma sessão X11 porque o Wayland não permite capturas, cliques nem digitação, e o criador testou modelos locais só com Ollama em um Mac, não com LM Studio, Windows, Linux ou placas NVIDIA.',
          'Cuidado: o criador diz que a verificação antes de enviar, apagar ou pagar deixa passar alguns passos arriscados e sugere o ajuste “Ask before every click or keystroke”; comece no modo Dry run, que não clica em nada.',
          'Alternativas: [Cua](/pt/power-local-llm/cua-review), [usecomputer](/pt/power-local-llm/usecomputer-review) ou [Open Interpreter](/pt/power-local-llm/open-interpreter-review), conforme você queira sandboxes, uma camada simples de linha de comando ou um agente que executa código.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o openSkydive.',
      },
      overview: {
        id: 'what-is-openskydive',
        title: 'O que é o openSkydive?',
        content: [
          '**O openSkydive é um app de sobreposição, feito com Tauri, Rust e uma ponte em Python, com o qual um modelo lê o texto de acessibilidade e as capturas de um app e depois clica e digita por você.** Segundo o README, você aperta um atalho, fala ou digita uma tarefa e um agente construído sobre o framework openJiuwen a executa; Claude Code, Codex ou Cursor também podem iniciar tarefas pelo servidor MCP, que fica desligado até você ativá-lo.',
          'É publicado pela ThinkFlow Lab no [GitHub](https://github.com/ThinkFlowLab/openSkydive) e em [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/), e se apresenta como alternativa independente de código aberto ao OpenAI Skydive; a PromptQuorum não comparou os dois. O site não cita pessoa, endereço de empresa nem país.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O openSkydive é baixado como um instalador por sistema no GitHub Releases, ou compilado a partir do código-fonte.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac, Apple Silicon',
            'Como obter': '[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-macOS.dmg)',
          },
          {
            'Opção': 'Windows (x64)',
            'Como obter': '[Instalador .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Windows-setup.exe)',
          },
          {
            'Opção': 'Linux x64 (Debian, Ubuntu)',
            'Como obter': '[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Linux.deb)',
          },
          {
            'Opção': 'Somas de verificação',
            'Como obter': '[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/SHA256SUMS)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)',
          },
          {
            'Opção': 'Documento de privacidade',
            'Como obter': '[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)',
          },
        ],
        note: 'Versão analisada: 0.3.2, publicada em 25 de dezembro de 2026 segundo a página de versões do GitHub, a atualização mais recente do projeto na hora da verificação. O criador manda comparar cada instalador com o SHA256SUMS antes de abri-lo. O projeto é gratuito sob Apache-2.0 e não exige conta; você paga só ao seu provedor de modelo. A PromptQuorum não o baixou nem o executou.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O openSkydive não exige placa de vídeo por padrão; o que você precisa depende do modelo conectado e do seu sistema.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'macOS',
            'O que dizem as fontes': '14 ou posterior, Apple Silicon; permissões de Acessibilidade e Gravação de Tela',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'x64, Windows 10 build 19041 ou posterior, .NET Framework 4.8',
          },
          {
            Item: 'Linux',
            'O que dizem as fontes': 'x64 Debian ou Ubuntu, sessão X11, Python 3.11 a 3.14',
          },
          {
            Item: 'Modelo',
            'O que dizem as fontes': 'Precisa aceitar imagens e chamar ferramentas',
          },
          {
            Item: 'Modelo local',
            'O que dizem as fontes': 'Ollama ou LM Studio; o criador aconselha contexto de 64k no Ollama',
          },
          {
            Item: 'Compilação',
            'O que dizem as fontes': 'Git, uv, Rust e Node.js 22.12 ou posterior',
          },
        ],
        note: 'O teste local do criador usou o Qwen3.5 9B no Ollama em um Mac Studio com 36 GB e viu a memória subir a 26 GB durante uma tarefa de formulário; nenhum outro número de hardware foi encontrado.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo o que segue vem do README ou das páginas do projeto; nada foi testado.**',
        ],
        items: [
          '**Quatro modos.** Act faz a tarefa, Background faz sem trazer o app para a frente, Dry run mostra cada passo sem clicar e Guide mostra cada passo para você mesmo fazer.',
          '**Parar e pausar.** Apertar Esc duas vezes interrompe uma tarefa, e tocar no mouse ou no teclado a pausa no modo Act.',
          '**Private mode.** O agente trabalha em um único app que você escolhe; segundo o criador, código escrito para driblar a verificação ainda poderia alcançar outro app.',
          '**Servidor MCP.** `run_task`, `task_status`, `stop` e `set_mode` deixam outros agentes iniciar tarefas; fica desligado até você ativá-lo nos ajustes.',
          '**Voz.** O ditado roda no seu Mac no macOS, e uma opção experimental de voz na nuvem permite falar durante uma tarefa em andamento.',
          '**Histórico local.** As tarefas concluídas são listadas no seu computador sem capturas, e o histórico pode ser desligado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o criador, seu provedor de modelo recebe sua tarefa e as capturas e o texto de acessibilidade dos apps em que o agente trabalha, e com Ollama ou LM Studio essas chamadas ficam no seu computador, a menos que você informe o endereço de outro computador.** Fora do Private mode ele também recebe os nomes dos apps em execução, e a voz na nuvem envia sua fala ao Google, OpenAI, OpenRouter ou Alibaba Cloud, mesmo com modelo local.',
          'Segundo o documento de privacidade, as chaves ficam no chaveiro do sistema, o arquivo de histórico é texto puro, o GitHub recebe uma consulta de atualização por dia que pode ser desligada, e o driver de uso do computador grava um log de cada passo, com o texto digitado e títulos de janelas, que permanece até você apagá-lo. O site não tem uma política de privacidade separada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações dos mantenedores, não resultados de auditoria. A PromptQuorum não leu o código-fonte a fundo nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas que querem experimentar um agente de desktop** com um modelo Ollama local em um Mac e aceitam um projeto em alfa.',
          '**Desenvolvedores que usam Claude Code, Codex ou Cursor** e querem que eles operem um desktop por MCP.',
          '**Usuários de Windows e Linux** que procuram uma camada gratuita de código aberto, desde que o Linux rode uma sessão X11.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade.** O criador diz que no macOS é dez vezes mais rápido que um agente clássico de uso do computador, com base em um teste de cliques de 60 segundos em um MacBook Air M5; a PromptQuorum não executou tarefas e o número de comparação é do criador.',
          '**Pontuação de benchmark.** A página do criador mostra 93,5% no OSWorld-Verified e o chama de nº 1; segundo a página, essa pontuação é do agente openJiuwen usado no Windows com o Claude Opus 5, não do próprio openSkydive, e o artigo citado não foi conferido.',
          '**Afirmações de privacidade e segurança.** O funcionamento só local e o pedido de confirmação prévia não foram comparados com o código nem com o tráfego de rede.',
          '**Maturidade.** O GitHub mostra um repositório criado em 15 de dezembro de 2026 e versões alfa, e nenhuma empresa ou país é citado.',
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
            App: '[Cua](/pt/power-local-llm/cua-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Ferramentas gratuitas, planos hospedados pagos / MIT (partes FSL-1.1-MIT)',
            'Diferença principal': 'Ferramentas de código aberto e sandboxes para agentes operarem apps de desktop',
          },
          {
            App: '[usecomputer](/pt/power-local-llm/usecomputer-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Ferramenta de linha de comando para capturas, cliques e digitação; sem modelo incluído',
          },
          {
            App: '[Open Interpreter](/pt/power-local-llm/open-interpreter-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Deixa um modelo executar código e controlar o computador',
          },
          {
            App: '[OpenClaw](/pt/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Framework de orquestração para fluxos de trabalho de agentes',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página. Nenhum foi testado em comparação com o openSkydive.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O openSkydive funciona sem internet?',
            a: 'Segundo a documentação, as chamadas ao Ollama ou LM Studio ficam no seu computador, e digitar a tarefa mantém a voz local. A PromptQuorum não testou o openSkydive sem rede, e ele consulta o GitHub para atualizações enquanto você não desativar isso.',
          },
          {
            q: 'Precisa de assinatura do ChatGPT?',
            a: 'Não, segundo o README: ele não usa o ChatGPT, e você usa a chave de um provedor como OpenRouter ou um modelo no seu próprio computador.',
          },
          {
            q: 'É seguro deixá-lo controlar meu computador?',
            a: 'O criador incluiu Esc duas vezes, pausa ao toque, Dry run e um ajuste para perguntar a cada clique, mas diz que sua verificação de risco deixa passar alguns passos. Experimente primeiro o Dry run sem dados privados na tela. Isto não é aconselhamento de segurança.',
          },
          {
            q: 'Os instaladores sem assinatura importam?',
            a: 'Seu sistema pode avisar ao abri-los, então compare primeiro o valor SHA-256 de cada instalador com o SHA256SUMS, como o README recomenda; a PromptQuorum não executou nenhum.',
          },
          {
            q: 'Quem faz o openSkydive e qual é a versão mais recente?',
            a: 'Quem o desenvolve é a ThinkFlow Lab; o site e o repositório não citam endereço de empresa nem país, então o diretório não mostra bandeira de sede. A versão mais recente é a [v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2), publicada em 25 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O openSkydive é um agente de desktop de código aberto, gratuito e de evolução rápida que, segundo o criador, funciona com modelos locais do Ollama ou LM Studio e com provedores na nuvem. Em contrapartida, o criador informa que o app para Mac não é notarizado, o instalador do Windows não tem assinatura de código, o texto digitado fica em logs de texto puro, sua verificação prévia deixa passar alguns passos e os modelos locais foram testados só com Ollama em um Mac; seus números de velocidade e benchmark não foram verificados aqui. Confira os hashes, comece no Dry run, mantenha dados privados fora da tela e prefira digitar a usar a voz na nuvem.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do openSkydive](https://thinkflowlab.ai/openskydive/) — resumo do produto, notas de instalação e números do criador, consultado em 25 de dezembro de 2026.',
          '[openSkydive no GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, licença Apache-2.0 e SECURITY.md.',
          '[Documento de privacidade](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — o que sai do computador e o que fica guardado localmente.',
          '[Guia de modelos](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — provedores, requisitos e o teste com modelo local.',
          '[Versão v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) — notas de versão, instaladores e situação da assinatura.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Cua](/pt/power-local-llm/cua-review) — ferramentas de código aberto para agentes operarem apps de desktop.',
          '[Análise do usecomputer](/pt/power-local-llm/usecomputer-review) — uma camada de linha de comando para capturas e entradas.',
          '[Análise do Open Interpreter](/pt/power-local-llm/open-interpreter-review) — um modelo que executa código e controla o computador.',
          '[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — um framework de orquestração para fluxos de trabalho de agentes.',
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
    title: 'مراجعة openSkydive: مثبّتات غير موقّعة وسجلات بنص صريح',
    seoTitle: 'مراجعة openSkydive: مثبّتات غير موقّعة وسجلات نصية',
    intro: 'openSkydive وكيل مجاني لسطح المكتب يتلقى بحسب مطوّره مهمة منطوقة أو مكتوبة وينقر ويكتب داخل تطبيقاتك على macOS وWindows وLinux، مع أي نموذج بما فيه Ollama أو LM Studio محليًا. تعتمد هذه المراجعة على موقعه وملف README ووثيقة الخصوصية وملاحظات الإصدار التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum البرنامج ولم تشغّله.',
    metaDescription: 'openSkydive وكيل مجاني لسطح المكتب يعمل مع Ollama محليًا. بحسب مطوّره، المثبّتات غير موقّعة والنص المكتوب يُسجَّل بنص صريح.',
    twitterDescription: 'openSkydive وكيل مجاني لسطح المكتب يعمل مع Ollama محليًا. بحسب مطوّره، المثبّتات غير موقّعة والنص المكتوب يُسجَّل بنص صريح.',
    audience: 'من يريد معرفة ما إذا كان openSkydive يعمل مع نموذج محلي، وما معنى المثبّتات غير الموقّعة والسجلات بنص صريح، وما يغادر الجهاز، وما لم تؤكده المصادر من ادعاءات المطوّر.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة openSkydive',
    targetKeywords: [
      'مراجعة openskydive',
      'openskydive',
      'openskydive ollama',
      'openskydive نموذج محلي',
      'openskydive mcp',
      'openskydive الخصوصية',
      'thinkflowlab openskydive',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
      'Mac Studio',
    ],
    leadAnswerBlock: '**openSkydive (الإصدار 0.3.2، المنشور في 25 ديسمبر 2026) وكيل مجاني لسطح المكتب بترخيص Apache-2.0 لأنظمة macOS وWindows وLinux، يعمل بحسب مطوّره مع أي نموذج يقبل الصور ويستدعي الأدوات، بما في ذلك Ollama وLM Studio محليًا؛ وبحسب وثيقة الخصوصية يُحفظ النص الذي يكتبه الوكيل بنص صريح، وبحسب ملاحظات الإصدار لا يحمل تطبيق Mac توثيقًا من Apple ولا يحمل مثبّت Windows توقيعًا برمجيًا.** وهو موسوم بأنه نسخة ألفا على GitHub، وكل ما يرد هنا هو أقوال المشروع نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل openSkydive مع نموذج محلي؟',
        answer: 'نعم بحسب الوثائق: تختار Ollama أو LM Studio في الإعدادات فتبقى استدعاءات النموذج على جهازك ما لم تُدخل عنوان حاسوب آخر. يجب أن يقبل النموذج الصور ويستدعي الأدوات، وقد اختبر المطوّر نموذج Ollama واحدًا فقط على جهاز Mac واحد.',
        bullets: [
          'يُثبَّت من صورة قرص لنظام Mac أو ملف إعداد لنظام Windows أو حزمة .deb لنظام Linux.',
          'تحتاج النماذج السحابية إلى مفتاحك الخاص من مزوّد مثل OpenRouter أو Anthropic أو OpenAI أو Google أو DeepSeek.',
          'بحسب README، الصوت منفصل عن إعداد النموذج: الصوت السحابي يرسل كلامك إلى مزوّده حتى مع نموذج محلي.',
          'بحسب المطوّر، يفوّت فحص السؤال قبل الخطوات الخطرة بعضها، لذلك يوجد إعداد لطلب التأكيد عند كل خطوة.',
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
        label: 'قبل تثبيت openSkydive',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو openSkydive؟',
        anchor: 'what-is-openskydive',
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
            text: 'openSkydive وكيل مجاني ومفتوح المصدر لسطح المكتب ينقر ويكتب داخل تطبيقاتك انطلاقًا من مهمة منطوقة أو مكتوبة، بنموذج سحابي أو محلي.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته وتربطه بنموذج أو بالعرض التجريبي المدمج وتضغط اختصارًا وتصف المهمة؛ ويمكن لوكلاء برمجة آخرين بدء المهام عبر MCP.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.3.2 في 25 ديسمبر 2026 بعد أربعة إصدارات في أربعة أيام، ويذكر GitHub أن المستودع أُنشئ في 15 ديسمبر 2026؛ ولا ينطبق تحذير المشروع المهجور.',
          'الإعداد: مثبّت واحد لكل نظام؛ والعرض التجريبي المكتوب لا يحتاج مفتاحًا ولا ينقر على شيء.',
          'النماذج: ثمانية مزوّدين، من OpenRouter إلى Ollama وLM Studio على جهازك؛ ويجب أن يقبل النموذج الصور ويستدعي الأدوات.',
          'المطوّر: ThinkFlow Lab؛ لا يحتوي الموقع على صفحة خصوصية أو تعريف أو بيانات قانونية، ولا يُذكر أي بلد.',
          'الأساس: الموقع وREADME ووثيقة الخصوصية وملاحظات الإصدار، قُرئت في 25 ديسمبر 2026، دون تجربة عملية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum برنامج openSkydive ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والأمان والخصوصية هو أقوال المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت openSkydive',
        content: '**يستطيع openSkydive النقر والكتابة داخل تطبيقاتك ويرسل لقطات الشاشة إلى مزوّد النموذج الذي تختاره، لذا اقرأ ملاحظاته عن المثبّتات غير الموقّعة والسجلات قبل تشغيله.**',
        items: [
          'ما لا يبرزه الموقع: بحسب [وثيقة الخصوصية](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) يُكتب النص الذي يكتبه الوكيل، بما فيه كلمات المرور، بنص صريح في مجلد سجلات داخل مجلد المستخدم، وليس في التطبيق إعداد لإيقاف ذلك.',
          'المثبّتات: بحسب [ملاحظات الإصدار](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) لا يحمل تطبيق Mac توثيقًا من Apple ولا يحمل مثبّت Windows توقيعًا برمجيًا، فقد يعرض النظامان تحذيرًا أمنيًا؛ وينصح README بفحص قيمة SHA-256 أولًا.',
          'حدود معروفة: يحتاج Linux إلى جلسة X11 لأن Wayland لا يتيح لقطات الشاشة ولا النقر ولا الكتابة، واختبر المطوّر النماذج المحلية مع Ollama على جهاز Mac فقط، لا مع LM Studio ولا Windows ولا Linux ولا بطاقات NVIDIA.',
          'احتياط: يقول المطوّر إن الفحص قبل الإرسال أو الحذف أو الدفع يفوّت بعض الخطوات الخطرة، وينصح بإعداد «Ask before every click or keystroke»؛ ابدأ بوضع Dry run الذي لا ينقر على شيء.',
          'بدائل: [Cua](/ar/power-local-llm/cua-review) أو [usecomputer](/ar/power-local-llm/usecomputer-review) أو [Open Interpreter](/ar/power-local-llm/open-interpreter-review)، بحسب ما تريده من بيئات معزولة أو طبقة بسيطة لسطر الأوامر أو وكيل ينفّذ الشيفرة.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum برنامج openSkydive ولم تختبره.',
      },
      overview: {
        id: 'what-is-openskydive',
        title: 'ما هو openSkydive؟',
        content: [
          '**openSkydive تطبيق بطبقة علوية مبني بـ Tauri وRust وجسر Python، يتيح لنموذج قراءة نص إمكانية الوصول ولقطات الشاشة لتطبيق ما ثم النقر والكتابة نيابةً عنك.** بحسب README تضغط اختصارًا وتنطق مهمة أو تكتبها فينفّذها وكيل مبني على إطار openJiuwen؛ ويمكن لـ Claude Code أو Codex أو Cursor بدء المهام عبر خادم MCP الخاص به، وهو متوقف حتى تفعّله.',
          'ينشره ThinkFlow Lab على [GitHub](https://github.com/ThinkFlowLab/openSkydive) وعلى [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/)، ويقدّم نفسه بديلًا مستقلًا مفتوح المصدر لـ OpenAI Skydive؛ ولم تقارن PromptQuorum بينهما. لا يذكر الموقع شخصًا ولا عنوان شركة ولا بلدًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل openSkydive كمثبّت واحد لكل نظام من GitHub Releases، أو يُبنى من الشيفرة المصدرية.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac (Apple Silicon)',
            'كيف تحصل عليه': '[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-macOS.dmg)',
          },
          {
            'الخيار': 'Windows (x64)',
            'كيف تحصل عليه': '[ملف الإعداد .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Windows-setup.exe)',
          },
          {
            'الخيار': 'Linux x64 (Debian وUbuntu)',
            'كيف تحصل عليه': '[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Linux.deb)',
          },
          {
            'الخيار': 'مجاميع التحقق',
            'كيف تحصل عليه': '[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/SHA256SUMS)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)',
          },
          {
            'الخيار': 'وثيقة الخصوصية',
            'كيف تحصل عليه': '[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)',
          },
        ],
        note: 'الإصدار المراجَع: 0.3.2، نُشر في 25 ديسمبر 2026 بحسب صفحة الإصدارات على GitHub، وهو آخر تحديث للمشروع وقت التحقق. ينصح المطوّر بمقارنة كل مثبّت بملف SHA256SUMS قبل فتحه. المشروع مجاني بترخيص Apache-2.0 ولا يتطلب حسابًا؛ تدفع لمزوّد النموذج فقط. لم تنزّله PromptQuorum ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**لا يحتاج openSkydive إلى بطاقة رسوميات افتراضيًا؛ وما تحتاجه يتوقف على النموذج الذي تربطه ونظامك.**',
        ],
        columns: [
          'العنصر',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'العنصر': 'macOS',
            'ما تقوله المصادر': 'الإصدار 14 أو أحدث، Apple Silicon؛ أذونات إمكانية الوصول وتسجيل الشاشة',
          },
          {
            'العنصر': 'Windows',
            'ما تقوله المصادر': 'x64، نظام Windows 10 بناء 19041 أو أحدث، و.NET Framework 4.8',
          },
          {
            'العنصر': 'Linux',
            'ما تقوله المصادر': 'x64 على Debian أو Ubuntu، جلسة X11، وPython من 3.11 إلى 3.14',
          },
          {
            'العنصر': 'النموذج',
            'ما تقوله المصادر': 'يجب أن يقبل الصور ويستدعي الأدوات',
          },
          {
            'العنصر': 'نموذج محلي',
            'ما تقوله المصادر': 'Ollama أو LM Studio؛ وينصح المطوّر بسياق 64k في Ollama',
          },
          {
            'العنصر': 'البناء من المصدر',
            'ما تقوله المصادر': 'Git وuv وRust وNode.js 22.12 أو أحدث',
          },
        ],
        note: 'استخدم اختبار المطوّر المحلي Qwen3.5 9B في Ollama على Mac Studio بذاكرة 36 غيغابايت، ولاحظ ارتفاع استهلاك الذاكرة إلى 26 غيغابايت أثناء مهمة نموذج؛ ولم يُعثر على أرقام عتاد أخرى.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مأخوذ من README أو صفحات المشروع، ولم يُختبر منه شيء.**',
        ],
        items: [
          '**أربعة أوضاع.** يؤدي Act المهمة، ويؤديها Background دون إحضار التطبيق إلى الواجهة، ويعرض Dry run كل خطوة دون نقر، ويرشدك Guide إلى كل خطوة لتنفذها بنفسك.',
          '**الإيقاف والإيقاف المؤقت.** الضغط على Esc مرتين يوقف المهمة، ولمس الفأرة أو لوحة المفاتيح يوقفها مؤقتًا في وضع Act.',
          '**Private mode.** يعمل الوكيل داخل تطبيق واحد تختاره؛ وبحسب المطوّر قد تصل شيفرة مكتوبة للالتفاف على الفحص إلى تطبيق آخر.',
          '**خادم MCP.** تتيح `run_task` و`task_status` و`stop` و`set_mode` لوكلاء آخرين بدء المهام؛ وهو متوقف حتى تشغّله من الإعدادات.',
          '**الصوت.** يعمل الإملاء على جهاز Mac نفسه في macOS، ويتيح خيار الصوت السحابي التجريبي التحدث أثناء تشغيل مهمة.',
          '**سجل محلي.** تُعرض المهام المنتهية على جهازك بلا لقطات شاشة، ويمكن إيقاف السجل.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المطوّر، يتلقى مزوّد النموذج مهمتك ولقطات شاشة وإمكانية وصول للتطبيقات التي يعمل فيها الوكيل، ومع Ollama أو LM Studio تبقى هذه الاستدعاءات على جهازك ما لم تُدخل عنوان حاسوب آخر.** وخارج Private mode يتلقى أيضًا أسماء التطبيقات العاملة، ويرسل الصوت السحابي كلامك إلى Google أو OpenAI أو OpenRouter أو Alibaba Cloud حتى مع نموذج محلي.',
          'بحسب وثيقة الخصوصية، تُحفظ المفاتيح في سلسلة مفاتيح النظام، وملف السجل نص صريح، ويتلقى GitHub طلب فحص تحديث واحدًا يوميًا يمكن إيقافه، ويكتب مشغّل التحكم بالحاسوب سجلًا لكل خطوة يتضمن النص المكتوب وعناوين النوافذ ويبقى حتى تحذفه. ليس للموقع صفحة سياسة خصوصية مستقلة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال القائمين على المشروع وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بتعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريد تجربة وكيل لسطح المكتب** مع نموذج Ollama محلي على Mac ويقبل مشروعًا في مرحلة ألفا.',
          '**المطورون الذين يستخدمون Claude Code أو Codex أو Cursor** ويريدون أن يشغّلوا سطح المكتب عبر MCP.',
          '**مستخدمو Windows وLinux** الباحثون عن طبقة مفتوحة المصدر ومجانية، ما دام Linux يعمل بجلسة X11.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة.** يقول المطوّر إنه أسرع عشر مرات من وكيل تقليدي لاستخدام الحاسوب على macOS، استنادًا إلى اختبار نقر مدته 60 ثانية على MacBook Air M5؛ ولم تشغّل PromptQuorum أي مهمة ورقم المقارنة من المطوّر.',
          '**درجة المعيار.** تعرض صفحة المطوّر 93.5% في OSWorld-Verified وتصفها بالأولى؛ وبحسب الصفحة تعود الدرجة إلى وكيل openJiuwen المستخدم على Windows مع Claude Opus 5 لا إلى openSkydive نفسه، ولم تُراجع الورقة المذكورة.',
          '**ادعاءات الخصوصية والأمان.** لم تُقارن عبارات التشغيل المحلي فقط والسؤال قبل التنفيذ بالشيفرة ولا بحركة الشبكة.',
          '**النضج.** يظهر في GitHub مستودع أُنشئ في 15 ديسمبر 2026 وإصدارات ألفا، ولا يُذكر اسم شركة ولا بلد.',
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
            'التطبيق': '[Cua](/ar/power-local-llm/cua-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'أدوات مجانية وخطط استضافة مدفوعة / MIT (أجزاء FSL-1.1-MIT)',
            'الفرق الرئيسي': 'أدوات مفتوحة المصدر وبيئات معزولة تتيح للوكلاء تشغيل تطبيقات سطح المكتب',
          },
          {
            'التطبيق': '[usecomputer](/ar/power-local-llm/usecomputer-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'أداة سطر أوامر للقطات الشاشة والنقر والكتابة؛ دون نموذج',
          },
          {
            'التطبيق': '[Open Interpreter](/ar/power-local-llm/open-interpreter-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'يتيح لنموذج تنفيذ الشيفرة والتحكم في الحاسوب',
          },
          {
            'التطبيق': '[OpenClaw](/ar/power-local-llm/openclaw-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إطار تنسيق لسير عمل الوكلاء',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل openSkydive.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل openSkydive دون إنترنت؟',
            a: 'بحسب الوثائق تبقى استدعاءات Ollama أو LM Studio على جهازك، وكتابة المهمة تُبقي الصوت محليًا. لم تختبر PromptQuorum البرنامج دون شبكة، وهو يتصل بـ GitHub لفحص التحديثات ما لم توقف ذلك.',
          },
          {
            q: 'هل يحتاج اشتراك ChatGPT؟',
            a: 'لا بحسب README: لا يستخدم ChatGPT، وتستخدم مفتاح مزوّد مثل OpenRouter أو نموذجًا على حاسوبك.',
          },
          {
            q: 'هل من الآمن تركه يتحكم بحاسوبي؟',
            a: 'وفّر المطوّر Esc مرتين والإيقاف المؤقت عند اللمس وDry run وإعدادًا للسؤال عند كل نقرة، لكنه يقول إن فحص المخاطر يفوّت بعض الخطوات. جرّب Dry run أولًا دون بيانات خاصة على الشاشة. هذا ليس نصيحة أمنية.',
          },
          {
            q: 'هل تهم المثبّتات غير الموقّعة؟',
            a: 'قد يحذّرك نظامك عند فتحها، لذا قارن أولًا قيمة SHA-256 لكل مثبّت بملف SHA256SUMS كما ينصح README؛ ولم تشغّل PromptQuorum أيًّا منها.',
          },
          {
            q: 'من يصنع openSkydive وما أحدث إصدار؟',
            a: 'يطوّره ThinkFlow Lab؛ ولا يذكر الموقع ولا المستودع عنوان شركة ولا بلدًا، لذلك لا يعرض الدليل علم المقر. أحدث إصدار هو [v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) المنشور في 25 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'openSkydive وكيل مجاني ومفتوح المصدر لسطح المكتب سريع التطور، يعمل بحسب مطوّره مع نماذج Ollama أو LM Studio المحلية ومع مزوّدي السحابة. في المقابل يذكر المطوّر أن تطبيق Mac غير موثّق من Apple وأن مثبّت Windows بلا توقيع برمجي وأن النص المكتوب يبقى في سجلات بنص صريح وأن فحص السؤال المسبق يفوّت بعض الخطوات وأن النماذج المحلية اختُبرت مع Ollama على جهاز Mac واحد فقط؛ أما أرقام السرعة والمعيار فلم تُتحقق هنا. افحص قيم التجزئة وابدأ بوضع Dry run وأبقِ البيانات الخاصة بعيدًا عن الشاشة وفضّل الكتابة على الصوت السحابي.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع openSkydive](https://thinkflowlab.ai/openskydive/) — ملخص المنتج وملاحظات التثبيت وأرقام المطوّر، اطُّلع عليه في 25 ديسمبر 2026.',
          '[openSkydive على GitHub](https://github.com/ThinkFlowLab/openSkydive) — README وترخيص Apache-2.0 وSECURITY.md.',
          '[وثيقة الخصوصية](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — ما يغادر الحاسوب وما يُحفظ محليًا.',
          '[دليل النماذج](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — المزوّدون والمتطلبات واختبار النموذج المحلي.',
          '[الإصدار v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) — ملاحظات الإصدار والمثبّتات وحالة التوقيع.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Cua](/ar/power-local-llm/cua-review) — أدوات مفتوحة المصدر تتيح للوكلاء تشغيل تطبيقات سطح المكتب.',
          '[مراجعة usecomputer](/ar/power-local-llm/usecomputer-review) — طبقة سطر أوامر للقطات الشاشة والإدخال.',
          '[مراجعة Open Interpreter](/ar/power-local-llm/open-interpreter-review) — نموذج ينفّذ الشيفرة ويتحكم في الحاسوب.',
          '[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — إطار تنسيق لسير عمل الوكلاء.',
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
    title: 'openSkydive 点评：安装包未签名且输入内容明文记录',
    seoTitle: 'openSkydive 点评：未签名安装包与明文日志',
    intro: 'openSkydive 是一款免费的桌面智能体，据开发方称，它接收语音或文字任务，在 macOS、Windows 和 Linux 的应用里点击并输入，可搭配任何模型，包括本地的 Ollama 或 LM Studio。本文基于 2026 年 12 月 25 日阅读的官网、README、隐私文档和发布说明；PromptQuorum 没有安装或运行过 openSkydive。',
    metaDescription: 'openSkydive 是可搭配本地 Ollama 的免费桌面智能体，可在 Mac、Windows 和 Linux 上操作应用。据开发方称，安装包未签名，输入的文字会以明文写入日志。',
    twitterDescription: 'openSkydive 是可搭配本地 Ollama 的免费桌面智能体，可在 Mac、Windows 和 Linux 上操作应用。据开发方称，安装包未签名，输入的文字会以明文写入日志。',
    audience: '想知道 openSkydive 能否搭配本地模型、未签名安装包和明文日志意味着什么、哪些数据会离开电脑，以及哪些开发方说法来源中无法确认的读者。',
    readTime: '阅读约 7 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'openSkydive 点评',
    targetKeywords: [
      'openskydive 点评',
      'openskydive',
      'openskydive ollama',
      'openskydive 本地模型',
      'openskydive mcp',
      'openskydive 隐私',
      'thinkflowlab openskydive',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
      'Mac Studio',
    ],
    leadAnswerBlock: '**openSkydive（0.3.2 版，2026 年 12 月 25 日发布）是采用 Apache-2.0 许可的免费桌面智能体，支持 macOS、Windows 和 Linux；据开发方称，只要模型能接收图像并调用工具即可使用，包括本地的 Ollama 和 LM Studio。据其隐私文档，智能体输入的文字以明文保存；据发布说明，Mac 应用没有 Apple 公证，Windows 安装程序没有代码签名。** 它在 GitHub 上标为 alpha 版，这里描述的所有行为都是项目自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'openSkydive 能搭配本地模型运行吗？',
        answer: '据文档，可以：在设置中选择 Ollama 或 LM Studio，除非你填入另一台电脑的地址，否则模型调用都留在本机。模型必须能接收图像并调用工具，开发方只在一台 Mac 上测试过一个 Ollama 模型。',
        bullets: [
          '可通过 Mac 磁盘映像、Windows 安装程序或 Linux 的 .deb 包安装。',
          '云端模型需要你自己在 OpenRouter、Anthropic、OpenAI、Google 或 DeepSeek 等服务商申请的密钥。',
          '据 README，语音与模型设置是分开的：即使使用本地模型，云端语音也会把你的语音发给其服务商。',
          '据开发方称，操作前的确认检查会漏掉一些风险步骤，因此提供了每一步都确认的设置。',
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
        label: '安装 openSkydive 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'openSkydive 是什么',
        anchor: 'what-is-openskydive',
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
            text: 'openSkydive 是免费开源的桌面智能体，根据语音或文字任务在你的应用里点击和输入，可使用云端模型或本地模型。',
          },
          {
            type: 'plain-terms',
            text: '安装后连接一个模型或内置演示，按下快捷键并描述任务；其他编程智能体也可以通过 MCP 发起任务。',
          },
        ],
        items: [
          '维护情况：0.3.2 版在四天内第四次发布，于 2026 年 12 月 25 日发布，GitHub 显示仓库创建于 2026 年 12 月 15 日，不适用停止维护警告。',
          '安装：每个系统一个安装包；按脚本运行的演示无需密钥，也不点击任何内容。',
          '模型：八家服务商，从 OpenRouter 到你自己电脑上的 Ollama 和 LM Studio；模型必须能接收图像并调用工具。',
          '开发方：ThinkFlow Lab；官网没有隐私、关于或法律声明页面，也未提及国家。',
          '依据：2026 年 12 月 25 日阅读的官网、README、隐私文档和发布说明，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量过 openSkydive。以下关于速度、安全和隐私的说法均为项目自己的陈述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 openSkydive 之前',
        content: '**openSkydive 会在你的应用里点击和输入，并把屏幕截图发给你选的模型服务商，运行前请先读一下关于未签名安装包和日志的说明。**',
        items: [
          '官网没有突出的内容：据[隐私文档](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)，智能体输入的文字（包括密码）会以明文写入用户文件夹中的日志文件夹，应用没有关闭它的设置。',
          '安装包：据[发布说明](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2)，Mac 应用没有 Apple 公证，Windows 安装程序没有代码签名，两个系统都可能弹出安全警告；README 建议先核对 SHA-256 值。',
          '已知限制：Linux 需要 X11 会话，因为 Wayland 下无法截图、点击或输入；开发方只在一台 Mac 上用 Ollama 测试过本地模型，没有测试 LM Studio、Windows、Linux 或 NVIDIA 显卡。',
          '注意：开发方称，发送、删除或付款前的确认检查会漏掉一些风险步骤，并建议开启“Ask before every click or keystroke”设置；建议先用不会点击任何内容的 Dry run 模式。',
          '替代方案：需要沙盒可看 [Cua](/zh/power-local-llm/cua-review)，需要简单的命令行层可看 [usecomputer](/zh/power-local-llm/usecomputer-review)，需要能运行代码的智能体可看 [Open Interpreter](/zh/power-local-llm/open-interpreter-review)。',
        ],
        note: '2026 年 12 月 25 日阅读；PromptQuorum 没有安装或测试过 openSkydive。',
      },
      overview: {
        id: 'what-is-openskydive',
        title: 'openSkydive 是什么',
        content: [
          '**openSkydive 是一款覆盖层应用，用 Tauri、Rust 和 Python 桥接构建，让模型读取应用的辅助功能文本和屏幕截图，然后替你点击和输入。** 据 README，你按下快捷键，说出或输入任务，由基于 openJiuwen 框架的智能体执行；Claude Code、Codex 或 Cursor 也能通过它的 MCP 服务器发起任务，该服务器默认关闭，需要你手动开启。',
          '它由 ThinkFlow Lab 发布在 [GitHub](https://github.com/ThinkFlowLab/openSkydive) 和 [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/)，自称是 OpenAI Skydive 的独立开源替代品；PromptQuorum 没有对二者做过比较。官网没有写明个人、公司地址或国家。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**openSkydive 从 GitHub Releases 下载各系统的安装包，或从源码构建。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac（Apple Silicon）',
            '获取方式': '[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-macOS.dmg)',
          },
          {
            '选项': 'Windows（x64）',
            '获取方式': '[安装程序 .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Windows-setup.exe)',
          },
          {
            '选项': 'Linux x64（Debian、Ubuntu）',
            '获取方式': '[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Linux.deb)',
          },
          {
            '选项': '校验和',
            '获取方式': '[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/SHA256SUMS)',
          },
          {
            '选项': '官网',
            '获取方式': '[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)',
          },
          {
            '选项': '隐私文档',
            '获取方式': '[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)',
          },
        ],
        note: '审阅版本：0.3.2，据 GitHub 发布页于 2026 年 12 月 25 日发布，是检查时项目的最新更新。开发方建议打开前将每个安装包与 SHA256SUMS 核对。项目采用 Apache-2.0 许可，免费且无需账号，你只需向模型服务商付费。PromptQuorum 没有下载或运行它。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**openSkydive 默认不需要显卡；所需配置取决于你连接的模型和你的系统。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'macOS',
            '来源所述': '14 或更高版本，Apple Silicon；需要辅助功能和屏幕录制权限',
          },
          {
            '项目': 'Windows',
            '来源所述': 'x64，Windows 10 build 19041 或更高，.NET Framework 4.8',
          },
          {
            '项目': 'Linux',
            '来源所述': 'x64 Debian 或 Ubuntu，X11 会话，Python 3.11 至 3.14',
          },
          {
            '项目': '模型',
            '来源所述': '必须能接收图像并调用工具',
          },
          {
            '项目': '本地模型',
            '来源所述': 'Ollama 或 LM Studio；开发方建议 Ollama 使用 64k 上下文',
          },
          {
            '项目': '源码构建',
            '来源所述': 'Git、uv、Rust 和 Node.js 22.12 或更高',
          },
        ],
        note: '开发方的本地测试在 36 GB 内存的 Mac Studio 上用 Ollama 运行 Qwen3.5 9B，表单任务期间内存占用升至 26 GB；没有找到其他硬件数据。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自 README 或项目页面，均未经测试。**',
        ],
        items: [
          '**四种模式。** Act 执行任务，Background 在不把应用切到前台的情况下执行，Dry run 只展示每一步而不点击，Guide 指引你自己完成每一步。',
          '**停止与暂停。** 连按两次 Esc 停止任务，Act 模式下触碰鼠标或键盘会暂停任务。',
          '**Private mode。** 智能体只在你选定的一个应用里工作；据开发方称，为绕过其检查而写的代码仍可能触及其他应用。',
          '**MCP 服务器。** `run_task`、`task_status`、`stop` 和 `set_mode` 让其他智能体发起任务；需要在设置中开启，默认关闭。',
          '**语音。** macOS 上的听写在你的 Mac 本机运行，实验性的云端语音可以在任务运行时插话修改。',
          '**本地历史。** 已完成的任务不带截图地列在本机，历史记录可以关闭。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据开发方称，你的模型服务商会收到你的任务，以及智能体所操作应用的截图和辅助功能文本；使用 Ollama 或 LM Studio 时，这些调用留在本机，除非你填入另一台电脑的地址。** 在 Private mode 之外，它还会收到正在运行的应用名称；云端语音会把你的语音发给 Google、OpenAI、OpenRouter 或阿里云，即使使用本地模型。',
          '据隐私文档，密钥保存在系统钥匙串，历史文件是明文，GitHub 每天收到一次可关闭的更新检查请求，电脑操作驱动会写入每一步的日志，包括输入的文字和窗口标题，直到你删除为止。官网没有单独的隐私政策页面。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是维护者的陈述，不是审计结果。PromptQuorum 没有深入阅读源代码，也没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想试用桌面智能体的人**：在 Mac 上用本地 Ollama 模型，并能接受 alpha 阶段的项目。',
          '**使用 Claude Code、Codex 或 Cursor 的开发者**，想让它们通过 MCP 操作桌面。',
          '**Windows 和 Linux 用户**：在找免费的开源覆盖层，且 Linux 运行 X11 会话。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**速度。** 开发方称在 macOS 上比传统电脑操作智能体快 10 倍，依据是在 MacBook Air M5 上进行的 60 秒点击测试；PromptQuorum 没有运行任何任务，对比数字来自开发方。',
          '**基准测试得分。** 开发方页面显示 OSWorld-Verified 得分 93.5% 并称其排名第一；据页面，这一得分属于 Windows 上使用的 openJiuwen 智能体（搭配 Claude Opus 5），并非 openSkydive 本身，所引论文也未核对。',
          '**隐私与安全说法。** 仅本地运行和操作前确认的说法，没有与代码或网络流量对照。',
          '**成熟度。** GitHub 显示仓库创建于 2026 年 12 月 15 日，发布的是 alpha 版，也未提及公司或国家。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Cua](/zh/power-local-llm/cua-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '工具免费，托管方案付费 / MIT（部分 FSL-1.1-MIT）',
            '主要区别': '让智能体操作桌面应用的开源工具和沙盒',
          },
          {
            '应用': '[usecomputer](/zh/power-local-llm/usecomputer-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '用于截图、点击和输入的命令行工具；不含模型',
          },
          {
            '应用': '[Open Interpreter](/zh/power-local-llm/open-interpreter-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '让模型运行代码并控制电脑',
          },
          {
            '应用': '[OpenClaw](/zh/power-local-llm/openclaw-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '面向智能体工作流的编排框架',
          },
        ],
        note: '竞品信息变化较快，请在各应用自己的页面确认当前价格、许可和平台。以上均未与 openSkydive 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'openSkydive 没有网络也能用吗？',
            a: '据文档，对 Ollama 或 LM Studio 的调用留在本机，手动输入任务可让语音也留在本机。PromptQuorum 没有在断网情况下测试过，而且除非关闭更新检查，它会联系 GitHub。',
          },
          {
            q: '需要 ChatGPT 订阅吗？',
            a: '据 README，不需要：它不使用 ChatGPT，你可以使用 OpenRouter 等服务商的密钥，或你自己电脑上的模型。',
          },
          {
            q: '让它控制我的电脑安全吗？',
            a: '开发方提供了连按两次 Esc、触碰即暂停、Dry run 和每次点击都确认的设置，但称其风险检查会漏掉一些步骤。请先在屏幕上没有隐私数据时试用 Dry run。这不是安全建议。',
          },
          {
            q: '未签名的安装包有影响吗？',
            a: '打开时系统可能会发出警告，因此请按 README 的建议，先将每个安装包的 SHA-256 值与 SHA256SUMS 核对；PromptQuorum 没有运行过其中任何一个。',
          },
          {
            q: 'openSkydive 由谁开发，最新版本是什么？',
            a: '由 ThinkFlow Lab 开发；官网和仓库都没有公司地址或国家，因此目录不显示总部旗帜。最新版本是 2026 年 12 月 25 日发布的 [v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2)。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'openSkydive 是一款免费开源、更新很快的桌面智能体，据开发方称，既能搭配本地 Ollama 或 LM Studio 模型，也能使用云端服务商。另一方面，开发方表示 Mac 应用未经公证，Windows 安装程序没有代码签名，输入的文字保存在明文日志中，其确认检查会漏掉一些步骤，本地模型只在一台 Mac 上用 Ollama 测试过；其速度和基准数据在这里未经验证。请核对安装包哈希，从 Dry run 开始，不要让私人数据出现在屏幕上，并尽量手动输入而不是使用云端语音。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[openSkydive 官网](https://thinkflowlab.ai/openskydive/) — 产品概述、安装说明和开发方给出的数字，2026 年 12 月 25 日查阅。',
          '[GitHub 上的 openSkydive](https://github.com/ThinkFlowLab/openSkydive) — README、Apache-2.0 许可和 SECURITY.md。',
          '[隐私文档](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — 哪些数据离开电脑、哪些保存在本地。',
          '[模型指南](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — 服务商、要求和本地模型测试。',
          '[v0.3.2 发布页](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) — 发布说明、安装包和签名状态。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Cua 点评](/zh/power-local-llm/cua-review) — 让智能体操作桌面应用的开源工具。',
          '[usecomputer 点评](/zh/power-local-llm/usecomputer-review) — 用于截图和输入的命令行层。',
          '[Open Interpreter 点评](/zh/power-local-llm/open-interpreter-review) — 能运行代码并控制电脑的模型。',
          '[OpenClaw 点评](/zh/power-local-llm/openclaw-review) — 面向智能体工作流的编排框架。',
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
    title: 'openSkydive 리뷰: 서명 없는 설치 파일과 평문 로그',
    seoTitle: 'openSkydive 리뷰: 서명 없는 설치 파일, 평문 로그',
    intro: 'openSkydive는 무료 데스크톱 에이전트로, 개발사에 따르면 음성이나 글로 전달한 작업을 macOS, Windows, Linux 앱에서 클릭과 입력으로 수행하며 로컬 Ollama나 LM Studio를 포함한 모든 모델을 쓸 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, README, 개인정보 문서, 릴리스 노트를 바탕으로 하며, PromptQuorum은 openSkydive를 설치하거나 실행하지 않았습니다.',
    metaDescription: 'openSkydive는 로컬 Ollama를 쓸 수 있는 무료 데스크톱 에이전트입니다. 개발사에 따르면 설치 파일은 서명이 없고 입력한 글자는 평문으로 로그에 남습니다.',
    twitterDescription: 'openSkydive는 로컬 Ollama를 쓸 수 있는 무료 데스크톱 에이전트입니다. 개발사에 따르면 설치 파일은 서명이 없고 입력한 글자는 평문으로 로그에 남습니다.',
    audience: 'openSkydive가 로컬 모델로 동작하는지, 서명 없는 설치 파일과 평문 로그가 무엇을 뜻하는지, 무엇이 컴퓨터 밖으로 나가는지, 출처로 확인되지 않은 개발사 주장은 무엇인지 알고 싶은 사람.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'openSkydive 리뷰',
    targetKeywords: [
      'openskydive 리뷰',
      'openskydive',
      'openskydive ollama',
      'openskydive 로컬 모델',
      'openskydive mcp',
      'openskydive 개인정보',
      'thinkflowlab openskydive',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
      'Mac Studio',
    ],
    leadAnswerBlock: '**openSkydive(버전 0.3.2, 2026년 12월 25일 공개)는 Apache-2.0 라이선스의 무료 데스크톱 에이전트로 macOS, Windows, Linux를 지원하며, 개발사에 따르면 이미지를 받고 도구를 호출할 수 있는 모델이면 로컬 Ollama와 LM Studio를 포함해 모두 쓸 수 있습니다. 개인정보 문서에 따르면 에이전트가 입력한 글자는 평문으로 저장되고, 릴리스 노트에 따르면 Mac 앱에는 Apple 공증이 없고 Windows 설치 파일에는 코드 서명이 없습니다.** GitHub에서는 알파 버전으로 표시되며, 여기에 적은 동작은 모두 프로젝트 자신의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'openSkydive는 로컬 모델로 동작하나요?',
        answer: '문서에 따르면 그렇습니다. 설정에서 Ollama나 LM Studio를 고르면, 다른 컴퓨터의 주소를 입력하지 않는 한 모델 호출은 내 컴퓨터 안에 머뭅니다. 모델은 이미지를 받고 도구를 호출할 수 있어야 하며, 개발사가 시험한 것은 Mac의 Ollama 모델 하나뿐입니다.',
        bullets: [
          'Mac 디스크 이미지, Windows 설치 파일, Linux .deb 패키지로 설치합니다.',
          '클라우드 모델에는 OpenRouter, Anthropic, OpenAI, Google, DeepSeek 같은 사업자의 본인 키가 필요합니다.',
          'README에 따르면 음성은 모델 설정과 별개여서, 클라우드 음성은 로컬 모델을 써도 음성을 사업자에게 보냅니다.',
          '개발사에 따르면 위험한 단계 전에 묻는 점검은 일부를 놓치므로, 매 단계 확인하는 설정이 있습니다.',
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
        label: 'openSkydive를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'openSkydive란',
        anchor: 'what-is-openskydive',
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
            text: 'openSkydive는 음성이나 글로 전달한 작업을 앱에서 클릭과 입력으로 수행하는 무료 오픈소스 데스크톱 에이전트로, 클라우드 모델과 로컬 모델을 모두 쓸 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '설치한 뒤 모델이나 내장 데모를 연결하고 단축키를 눌러 작업을 설명합니다. 다른 코딩 에이전트도 MCP로 작업을 시작할 수 있습니다.',
          },
        ],
        items: [
          '유지보수: 버전 0.3.2는 나흘 동안 네 번째 릴리스로 2026년 12월 25일에 공개되었고, GitHub에는 저장소 생성일이 2026년 12월 15일로 표시됩니다. 방치 경고는 해당하지 않습니다.',
          '설치: 시스템마다 설치 파일이 하나 있고, 각본대로 움직이는 데모는 키가 필요 없으며 아무것도 클릭하지 않습니다.',
          '모델: OpenRouter부터 내 컴퓨터의 Ollama와 LM Studio까지 8개 사업자. 모델은 이미지를 받고 도구를 호출할 수 있어야 합니다.',
          '개발사: ThinkFlow Lab. 사이트에 개인정보, 소개, 사업자 정보 페이지가 없고 국가도 밝히지 않습니다.',
          '근거: 2026년 12월 25일에 확인한 사이트, README, 개인정보 문서, 릴리스 노트. 직접 시험은 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 openSkydive를 설치, 실행, 측정하지 않았습니다. 아래 속도, 안전성, 개인정보 관련 서술은 프로젝트 자신의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'openSkydive를 설치하기 전에',
        content: '**openSkydive는 앱에서 클릭과 입력을 하고 화면 스크린샷을 선택한 모델 사업자에게 보내므로, 실행하기 전에 서명 없는 설치 파일과 로그에 관한 설명을 읽어 보세요.**',
        items: [
          '공식 사이트가 앞세우지 않는 점: [개인정보 문서](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)에 따르면 에이전트가 입력한 글자는 비밀번호를 포함해 사용자 폴더의 로그 폴더에 평문으로 기록되며, 이를 끄는 설정은 없습니다.',
          '설치 파일: [릴리스 노트](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2)에 따르면 Mac 앱에는 Apple 공증이 없고 Windows 설치 파일에는 코드 서명이 없어서 두 시스템 모두 보안 경고가 뜰 수 있으며, README는 먼저 SHA-256 값을 확인하라고 안내합니다.',
          '알려진 한계: Wayland에서는 스크린샷, 클릭, 입력이 되지 않아 Linux에는 X11 세션이 필요하고, 개발사가 로컬 모델을 시험한 것은 Mac의 Ollama뿐이며 LM Studio, Windows, Linux, NVIDIA 그래픽 카드에서는 시험하지 않았습니다.',
          '주의: 개발사는 전송, 삭제, 결제 전에 묻는 점검이 위험한 단계 일부를 놓친다고 말하며 “Ask before every click or keystroke” 설정을 권합니다. 아무것도 클릭하지 않는 Dry run 모드로 시작하세요.',
          '대안: 샌드박스가 필요하면 [Cua](/ko/power-local-llm/cua-review), 단순한 명령줄 계층이면 [usecomputer](/ko/power-local-llm/usecomputer-review), 코드를 실행하는 에이전트면 [Open Interpreter](/ko/power-local-llm/open-interpreter-review).',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 openSkydive를 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-openskydive',
        title: 'openSkydive란',
        content: [
          '**openSkydive는 Tauri, Rust, Python 브리지로 만든 오버레이 앱으로, 모델이 앱의 접근성 텍스트와 스크린샷을 읽은 뒤 대신 클릭하고 입력합니다.** README에 따르면 단축키를 누르고 작업을 말하거나 입력하면 openJiuwen 프레임워크 위에 만든 에이전트가 수행합니다. Claude Code, Codex, Cursor도 MCP 서버로 작업을 시작할 수 있으며, 이 서버는 켜기 전까지 꺼져 있습니다.',
          'ThinkFlow Lab이 [GitHub](https://github.com/ThinkFlowLab/openSkydive)와 [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/)에서 공개하며, OpenAI Skydive의 독립적인 오픈소스 대안을 자처합니다. PromptQuorum은 둘을 비교하지 않았습니다. 사이트는 개인, 회사 주소, 국가를 밝히지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**openSkydive는 GitHub Releases에서 시스템별 설치 파일을 내려받거나 소스에서 빌드합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Mac(Apple Silicon)',
            '입수 방법': '[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-macOS.dmg)',
          },
          {
            '항목': 'Windows(x64)',
            '입수 방법': '[설치 .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Windows-setup.exe)',
          },
          {
            '항목': 'Linux x64(Debian, Ubuntu)',
            '입수 방법': '[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/openSkydive-Linux.deb)',
          },
          {
            '항목': '체크섬',
            '입수 방법': '[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.3.2/SHA256SUMS)',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)',
          },
          {
            '항목': '개인정보 문서',
            '입수 방법': '[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)',
          },
        ],
        note: '확인한 버전: 0.3.2. GitHub 릴리스 페이지에 따르면 2026년 12월 25일에 공개되었고, 확인 시점의 프로젝트 최신 업데이트입니다. 개발사는 열기 전에 각 설치 파일을 SHA256SUMS와 대조하라고 안내합니다. 프로젝트는 Apache-2.0으로 무료이며 계정이 필요 없고, 모델 사업자에게만 비용을 냅니다. PromptQuorum은 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**openSkydive는 기본적으로 그래픽 카드가 필요 없으며, 필요한 사양은 연결하는 모델과 시스템에 따라 달라집니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'macOS',
            '출처의 설명': '14 이상, Apple Silicon. 손쉬운 사용과 화면 기록 권한',
          },
          {
            '항목': 'Windows',
            '출처의 설명': 'x64, Windows 10 빌드 19041 이상, .NET Framework 4.8',
          },
          {
            '항목': 'Linux',
            '출처의 설명': 'x64 Debian 또는 Ubuntu, X11 세션, Python 3.11~3.14',
          },
          {
            '항목': '모델',
            '출처의 설명': '이미지를 받고 도구를 호출할 수 있어야 함',
          },
          {
            '항목': '로컬 모델',
            '출처의 설명': 'Ollama 또는 LM Studio. 개발사는 Ollama에서 64k 컨텍스트를 권장',
          },
          {
            '항목': '소스 빌드',
            '출처의 설명': 'Git, uv, Rust, Node.js 22.12 이상',
          },
        ],
        note: '개발사의 로컬 시험은 36 GB Mac Studio에서 Ollama의 Qwen3.5 9B를 썼고, 양식 작업 중 메모리 사용량이 26 GB까지 늘었다고 합니다. 다른 하드웨어 수치는 찾지 못했습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 README나 프로젝트 페이지에서 가져왔으며, 시험하지 않았습니다.**',
        ],
        items: [
          '**네 가지 모드.** Act는 작업을 수행하고, Background는 앱을 앞으로 가져오지 않고 수행하며, Dry run은 클릭 없이 각 단계를 보여 주고, Guide는 각 단계를 직접 하도록 안내합니다.',
          '**중지와 일시정지.** Esc를 두 번 누르면 작업이 멈추고, Act 모드에서는 마우스나 키보드를 건드리면 일시정지됩니다.',
          '**Private mode.** 에이전트는 내가 고른 앱 하나에서만 일하며, 개발사에 따르면 점검을 우회하도록 쓴 코드는 다른 앱에 닿을 수 있습니다.',
          '**MCP 서버.** `run_task`, `task_status`, `stop`, `set_mode`로 다른 에이전트가 작업을 시작할 수 있으며, 설정에서 켜기 전까지 꺼져 있습니다.',
          '**음성.** macOS에서는 받아쓰기가 내 Mac에서 실행되고, 실험적인 클라우드 음성으로는 실행 중인 작업에 끼어들어 말할 수 있습니다.',
          '**로컬 기록.** 끝난 작업은 스크린샷 없이 내 컴퓨터에 목록으로 남고, 기록은 끌 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개발사에 따르면 모델 사업자는 내 작업과 에이전트가 쓰는 앱의 스크린샷, 접근성 텍스트를 받으며, Ollama나 LM Studio에서는 다른 컴퓨터의 주소를 입력하지 않는 한 이 호출이 내 컴퓨터 안에 머뭅니다.** Private mode 밖에서는 실행 중인 앱 이름도 받고, 클라우드 음성은 로컬 모델을 써도 음성을 Google, OpenAI, OpenRouter, Alibaba Cloud에 보냅니다.',
          '개인정보 문서에 따르면 키는 시스템 키체인에 저장되고, 기록 파일은 평문이며, GitHub에는 하루 한 번 끌 수 있는 업데이트 확인 요청이 가고, 컴퓨터 조작 드라이버는 입력한 글자와 창 제목을 포함한 모든 단계의 로그를 지울 때까지 남깁니다. 사이트에는 별도의 개인정보 처리방침 페이지가 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 관리자의 설명이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽거나 네트워크 트래픽을 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**데스크톱 에이전트를 써 보고 싶은 사람.** Mac에서 로컬 Ollama 모델로, 알파 단계 프로젝트를 감수할 수 있는 경우.',
          '**Claude Code, Codex, Cursor를 쓰는 개발자.** MCP로 데스크톱을 조작하게 하려는 경우.',
          '**Windows와 Linux 사용자.** 무료 오픈소스 오버레이를 찾고, Linux가 X11 세션인 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**속도.** 개발사는 macOS에서 기존 컴퓨터 조작 에이전트보다 10배 빠르다고 하며 근거는 MacBook Air M5의 60초 클릭 시험입니다. PromptQuorum은 작업을 실행하지 않았고 비교 수치도 개발사의 것입니다.',
          '**벤치마크 점수.** 개발사 페이지는 OSWorld-Verified 93.5%를 보여 주며 1위라고 하지만, 페이지에 따르면 이 점수는 Windows에서 쓰는 openJiuwen 에이전트와 Claude Opus 5의 것이며 openSkydive 자체의 점수가 아닙니다. 인용된 논문은 확인하지 않았습니다.',
          '**개인정보와 안전성 주장.** 로컬 전용 동작과 사전 확인에 관한 설명은 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**성숙도.** GitHub에는 2026년 12월 15일에 만든 저장소와 알파 릴리스가 보이며, 회사나 국가는 밝혀져 있지 않습니다.',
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
            '앱': '[Cua](/ko/power-local-llm/cua-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '도구는 무료, 호스팅 요금제는 유료 / MIT(일부 FSL-1.1-MIT)',
            '핵심 차이': '에이전트가 데스크톱 앱을 조작하게 하는 오픈 소스 도구와 샌드박스',
          },
          {
            '앱': '[usecomputer](/ko/power-local-llm/usecomputer-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '스크린샷, 클릭, 입력을 위한 명령줄 도구. 모델은 포함되지 않음',
          },
          {
            '앱': '[Open Interpreter](/ko/power-local-llm/open-interpreter-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '모델이 코드를 실행하고 컴퓨터를 제어하게 함',
          },
          {
            '앱': '[OpenClaw](/ko/power-local-llm/openclaw-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '에이전트 워크플로를 위한 오케스트레이션 프레임워크',
          },
        ],
        note: '경쟁 제품 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 공식 페이지에서 확인하세요. openSkydive와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'openSkydive는 인터넷 없이 동작하나요?',
            a: '문서에 따르면 Ollama나 LM Studio 호출은 내 컴퓨터 안에 머물고, 작업을 글로 입력하면 음성도 로컬에 남습니다. PromptQuorum은 네트워크 없이 시험하지 않았으며, 업데이트 확인을 끄지 않으면 GitHub에 접속합니다.',
          },
          {
            q: 'ChatGPT 구독이 필요한가요?',
            a: 'README에 따르면 필요 없습니다. ChatGPT를 쓰지 않고, OpenRouter 같은 사업자의 키나 내 컴퓨터의 모델을 씁니다.',
          },
          {
            q: '컴퓨터를 맡겨도 안전한가요?',
            a: '개발사는 Esc 두 번, 터치 시 일시정지, Dry run, 매 클릭 확인 설정을 마련했지만 위험 점검이 일부 단계를 놓친다고 말합니다. 화면에 개인 데이터가 없는 상태에서 먼저 Dry run을 써 보세요. 보안 조언이 아닙니다.',
          },
          {
            q: '서명 없는 설치 파일이 문제가 되나요?',
            a: '열 때 시스템이 경고할 수 있으므로 README의 안내대로 먼저 각 설치 파일의 SHA-256 값을 SHA256SUMS와 대조하세요. PromptQuorum은 어느 것도 실행하지 않았습니다.',
          },
          {
            q: 'openSkydive는 누가 만들고 최신 버전은 무엇인가요?',
            a: 'ThinkFlow Lab이 만들며, 사이트와 저장소 어디에도 회사 주소나 국가가 없어 디렉터리에는 본사 국기를 표시하지 않습니다. 최신 릴리스는 2026년 12월 25일에 공개된 [v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2)입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'openSkydive는 개발사에 따르면 로컬 Ollama나 LM Studio 모델과 클라우드 사업자 모두에서 동작하는, 무료 오픈소스이며 빠르게 바뀌는 데스크톱 에이전트입니다. 반면 개발사는 Mac 앱이 공증되지 않았고, Windows 설치 파일에 코드 서명이 없으며, 입력한 글자가 평문 로그에 남고, 확인 점검이 일부 단계를 놓치며, 로컬 모델은 Mac의 Ollama로만 시험했다고 밝힙니다. 속도와 벤치마크 수치는 여기서 검증하지 않았습니다. 해시를 확인하고, Dry run으로 시작하고, 개인 데이터를 화면에 두지 말고, 클라우드 음성보다 글 입력을 선택하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[openSkydive 공식 사이트](https://thinkflowlab.ai/openskydive/) — 제품 개요, 설치 안내, 개발사 수치. 2026년 12월 25일 확인.',
          '[GitHub의 openSkydive](https://github.com/ThinkFlowLab/openSkydive) — README, Apache-2.0 라이선스, SECURITY.md.',
          '[개인정보 문서](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — 컴퓨터 밖으로 나가는 것과 로컬에 남는 것.',
          '[모델 가이드](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — 사업자, 요구 사항, 로컬 모델 시험.',
          '[릴리스 v0.3.2](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2) — 릴리스 노트, 설치 파일, 서명 상태.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Cua 리뷰](/ko/power-local-llm/cua-review) — 에이전트가 데스크톱 앱을 조작하게 하는 오픈 소스 도구.',
          '[usecomputer 리뷰](/ko/power-local-llm/usecomputer-review) — 스크린샷과 입력을 위한 명령줄 계층.',
          '[Open Interpreter 리뷰](/ko/power-local-llm/open-interpreter-review) — 코드를 실행하고 컴퓨터를 제어하는 모델.',
          '[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 에이전트 워크플로를 위한 오케스트레이션 프레임워크.',
        ],
      },
    },
  },
}
