// Local Operator Review: free, MIT-licensed desktop AI agent app (Mac, Windows, Linux)
// Slug: local-operator-review
// Companion to: open-interpreter-review, agent-zero-review, nanobot-review, goose-review, openclaw-review, hermes-agent-review, openhands-review
// Sources: local-operator.com (home, /download, /voice, /privacy-policy effective 2026-11-24), docs.local-operator.com (computer use, FAQ,
// why), github.com/damianvtran/local-operator-ui (releases: v0.80.3, 2026-12-22) and github.com/damianvtran/local-operator (README, MIT licence,
// releases: v0.130.9, 2026-12-22), all read 2026-12-22 — no hands-on testing. The website download page listed v0.80.2 the same day;
// GitHub Releases is the primary source for the version.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/local-operator-review-hero-en.webp',
    title: 'Local Operator Review: Free Desktop AI Agent for Your Computer',
    seoTitle: 'Local Operator Review: Free Desktop AI Agent App',
    intro:
      'Local Operator is a free, MIT-licensed desktop app from [Radient Inc.](https://radienthq.com) in which AI agents, alone or in teams, plan a task and then write and run code on your own Mac, Windows or Linux computer. The model behind it can be a local Ollama model, your own API keys or the maker\'s hosted Radient Pass. This review is based on the maker\'s website and documentation, its two GitHub repositories and its privacy policy, read on 22 December 2026; PromptQuorum has not tested the app hands-on.',
    metaDescription:
      'Local Operator review: free MIT-licensed desktop AI agent for Mac, Windows and Linux. Local Ollama or hosted models, privacy and install; untested.',
    twitterDescription:
      'Local Operator review: a free, open-source desktop agent that runs code on your computer with a local or hosted model. What the sources confirm and what they do not.',
    audience:
      'Mac, Windows and Linux users who want an approval-gated AI agent working on their own files, and need to know what stays on the computer, what the model provider sees and what the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Local Operator review',
    targetKeywords: [
      'local operator review',
      'local operator ai agent',
      'local operator ollama',
      'open source desktop ai agent',
      'ai agent that runs code on your computer',
      'local operator radient',
      'local operator download',
    ],
    current_models_mentioned: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
    current_hardware_mentioned: ['Apple silicon', 'x86_64'],
    leadAnswerBlock:
      '**Local Operator (desktop app 0.80.3, 22 December 2026) is a free, MIT-licensed desktop app whose AI agents write and run code on your computer.** Per the maker\'s FAQ, a hosted model receives the parts of the task it needs, including file content that becomes part of the conversation.',
    quickAnswerTop: {
      en: {
        question: 'Does Local Operator keep my data on my computer?',
        answer:
          'Only with a local model. Per the maker\'s FAQ, a hosted model receives the parts of the task it needs, including file content that becomes part of the conversation, while a local model server such as Ollama keeps the conversation on the machine. The agent also searches the web by default, which you can switch off.',
        bullets: [
          'You ask in plain language; per the README, writes, shell commands and scheduled wakes ask first and show the exact command.',
          'Per the maker\'s site, every step leaves a receipt in the conversation.',
          'Agents can work in teams, on schedules, from a terminal app or through a phone web relay.',
          'A separate helper for Mac desktop control is optional and needs macOS 14 or newer, per the docs.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Local Operator?', anchor: 'what-is-local-operator' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Mac Desktop Control and Voice', anchor: 'computer-use' },
      { label: 'Data Flow and Privacy', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Local Operator is a free, open-source desktop app in which AI agents write and run code on your computer, using a local Ollama model, your own API keys or the maker\'s hosted Radient Pass.' },
          { type: 'plain-terms', text: 'You describe a job such as sorting a folder of invoices, the app proposes a plan, asks before it writes files or runs commands, and the code runs on your machine.' },
        ],
        items: [
          'Maintenance: the desktop app (0.80.3) and the agent runtime (0.130.9) both shipped releases on 22 December 2026, so no stale-project warning applies.',
          'Models: local servers such as Ollama, LM Studio, vLLM and llama.cpp, or hosted providers through your own keys, Radient Pass or, per the README, some subscription sign-ins.',
          'Safety: per the README, reads run automatically, while file writes, shell commands and scheduled wakes ask first and show the exact command; approvals can be switched to automatic.',
          'Cost: the app is free and open source; per the site, the optional Radient Team plan is $9.95 per seat per month after a free 30-day trial, and hosted model usage is billed on top.',
          'Maker: Radient Inc., with both repositories published under the MIT license.',
        ],
        callouts: [
          { type: 'note', text: 'This review is based on the maker\'s website and documentation, its GitHub repositories and its privacy policy, read on 22 December 2026. PromptQuorum has not installed or run the app, so task quality and speed are not assessed.' },
        ],
      },
      overview: {
        id: 'what-is-local-operator',
        title: 'What Is Local Operator?',
        content: [
          '**Local Operator is an open-source agent app from Radient Inc. that turns a plain-language request into a plan and then runs real code on your computer to carry it out.** It has two parts: the desktop app in the repository [local-operator-ui](https://github.com/damianvtran/local-operator-ui) and the Python agent runtime in [local-operator](https://github.com/damianvtran/local-operator), which also runs as a terminal app called `lop`.',
          'The README describes it as an open-source hub for organizations of agents that run on your own machine: you can save agents, group them into teams with a manager, schedule wakes and borrow shared agents from the Agent Hub, which is powered by Radient. The core repository was created on 25 January 2025.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Local Operator is a free download for macOS, Windows and Linux (x86_64); the installers are hosted on GitHub Releases.**',
        ],
        columns: [ 'Option', 'How to get it' ],
        rows: [
          { 'Option': 'macOS', 'How to get it': '[GitHub Releases](https://github.com/damianvtran/local-operator-ui/releases/latest): .dmg for Apple silicon and Intel' },
          { 'Option': 'Windows', 'How to get it': 'Same release page: .exe for x64, Arm64 or combined' },
          { 'Option': 'Linux (x86_64)', 'How to get it': 'Same page: .AppImage, .deb, .rpm; no Arm64 Linux build' },
          { 'Option': 'Terminal', 'How to get it': '`npx local-operator-ui` (Node.js 22.13.1 or newer)' },
          { 'Option': 'Website', 'How to get it': '[local-operator.com](https://local-operator.com)' },
          { 'Option': 'Privacy policy', 'How to get it': '[local-operator.com/privacy-policy](https://local-operator.com/privacy-policy)' },
          { 'Option': 'Source code', 'How to get it': 'MIT: [agent runtime](https://github.com/damianvtran/local-operator) and [desktop app](https://github.com/damianvtran/local-operator-ui)' },
        ],
        note: 'Version read: desktop app 0.80.3, released on 22 December 2026 per its GitHub release, on top of agent runtime 0.130.9. The website\'s download page listed 0.80.2, published on the same day. Per the download page, the app updates itself from GitHub Releases.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The download page lists macOS 11 or newer, Windows 10 or newer and a recent x86_64 Linux, plus a model to talk to.** It states no RAM or VRAM minimum.',
        ],
        columns: [ 'Item', 'What the sources say' ],
        rows: [
          { 'Item': 'macOS', 'What the sources say': 'macOS 11 (Big Sur) or newer, Intel or Apple silicon' },
          { 'Item': 'Windows', 'What the sources say': 'Windows 10 or newer, x64 or Arm64' },
          { 'Item': 'Linux', 'What the sources say': 'x86_64 only, for example Ubuntu 18.04+, Debian 10+ or Fedora 32+; the .deb and .rpm install Python 3.12 packages and the AppImage expects Python 3.12' },
          { 'Item': 'First run', 'What the sources say': 'The app installs its backend: macOS uses a bundled Python, Windows downloads Python on first open, Linux uses Python 3.12 or newer already installed' },
          { 'Item': 'Mac desktop control', 'What the sources say': 'Optional helper; needs macOS 14 or newer and an Accessibility permission, per the docs' },
          { 'Item': 'Model', 'What the sources say': 'A local Ollama model (free, works offline), your own API keys or a Radient Pass balance' },
        ],
        note: 'How much memory a local model needs depends on the model you choose, not on the app. Per the download page, the app reuses a backend that already runs at `http://localhost:1111`.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**The steps follow the maker\'s download page and first-run description; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Install the app',
            whyItMatters: 'Run the installer for your system. Per the download page, the macOS app is signed with an Apple Developer ID and notarized by Apple, so macOS may ask you to confirm the first launch; the Windows installer is not yet signed with a certificate Windows recognizes, so SmartScreen may warn (More info, Run anyway).',
          },
          {
            title: 'Let it set up',
            whyItMatters: 'On first run the app installs its own backend, which takes a minute or two, and opens straight into a chat.',
          },
          {
            title: 'Connect a model',
            whyItMatters: 'Choose Ollama, your own API keys or Radient Pass; you can switch per agent or per conversation.',
          },
          {
            title: 'Ask for something small',
            whyItMatters: 'Per the site, approval is on by default: anything that writes a file or runs a command shows the exact command and waits for you before it runs.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker\'s website, documentation or the project README; none has been independently tested.**',
        ],
        items: [
          '**Plan, approve, receipt.** Per the README, reads run automatically while file writes, shell commands and scheduled wakes ask first and show the exact command, every tool call leaves a receipt, and roles cannot escalate their own permissions. `/approvals auto` or `--yolo` turns the prompts off.',
          '**Writes its own tools.** When a task needs a capability that does not exist, the agent writes code to provide it, and it shows each command and its output as a receipt.',
          '**Teams and subagents.** Agents can be grouped into teams with a manager and role-restricted subagents that run in parallel, each reporting how long it ran, how much context it used and what it cost; computers you own can be paired into a mesh with `lop network`.',
          '**Schedules and memory.** Recurring tasks run in the background on a schedule, and an agent keeps what you teach it for later requests.',
          '**Desktop extras.** A Chromium browser pane with an approval prompt before the agent acts on a page, and a file canvas that opens markdown, code, PDFs, spreadsheets, images, audio and video.',
          '**Other ways in.** MCP servers are supported. Besides the desktop app, the README lists the `lop` terminal app, headless runs with `lop exec`, a local API server with `lop serve` and a Chrome extension.',
          '**Phone access.** `lop mobile` starts a web relay for your phone, reachable through Cloudflare Tunnel or Tailscale; the README describes native iOS and Android apps as in development, and they are not in any store.',
        ],
        note: 'The phone relay, the Chrome extension and the mesh need extra setup that this review did not examine.',
      },
      computerUse: {
        id: 'computer-use',
        title: 'Mac Desktop Control and Voice',
        content: [
          '**Per the docs, an optional helper called Local Operator Computer lets the agent read and operate native Mac apps; it needs macOS 14 or newer and is set up under Settings, Computer.** The pages read describe this feature for macOS only.',
        ],
        items: [
          '**A broad system grant.** The docs say the macOS permission is broad: once granted, agents can use any app except the ones you block and a few always-protected ones, with no separate macOS approval per app. Security prompts, password fields, password managers and System Settings are always protected.',
          '**Interruption.** Per the docs, moving the mouse or pressing a key interrupts the agent; the Screen Recording permission is optional.',
          '**Dictation uses a cloud service.** Per the maker\'s voice page, even with a local model, batch transcription sends the full recording, including nearby voices, to ElevenLabs through Radient or through your own ElevenLabs key.',
          '**Voice Lock.** Per the docs, enrolling with "My voice only" needs a personal Radient account and stores an encrypted voiceprint; Radient deletes it after 18 months of inactivity, and you can choose Delete profile. Ordinary dictation and First speaker create no voiceprint.',
        ],
        callouts: [
          { type: 'note', text: 'Computer control, dictation and Voice Lock were not tested; their behavior is the maker\'s description.' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the maker\'s FAQ, a hosted model receives the parts of the task it needs, including file content that becomes part of the conversation; with a local model server such as Ollama the conversation stays on your machine.** The docs add that there is no Local Operator cloud holding your sessions and no account to create before the first prompt; Radient\'s cloud services are separate and optional.',
          'Per the repository\'s safety guide, web search is on by default and can be switched off with `lop search off`; fetching web pages has its own switch. By default a command the agent runs can see your environment variables.',
          'Per the download page, settings, saved keys and conversation history live in `~/.local-operator`, and files the agents create go to `~/local-operator-home`.',
          'The privacy policy of Radient Inc., effective 24 November 2026, lists account details such as name and email when you opt into the cloud platform, user content including data processed by AI agents through its services, device, usage and log data, and website cookies. It states that, as defined by the CCPA/CPRA, it has not sold or shared personal information in the preceding 12 months.',
        ],
        callouts: [
          { type: 'note', text: 'These are the maker\'s declarations, not audit results. PromptQuorum has not inspected the app\'s network traffic or confirmed which data each setting stops.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Desktop users with file chores** such as sorting, renaming or summarising documents, who want an agent that asks before it writes.',
          '**Ollama users** who want a graphical agent app that can run on a local model.',
          '**Tinkerers** who value an MIT-licensed project with open repositories and frequent releases.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Task quality and speed.** PromptQuorum did not run the app, so the maker\'s examples, such as the invoice job, are not reproduced.',
          '**Local-model results.** The sources give no minimum model or hardware for useful agent work, and local models were not tried.',
          '**The guardrails.** Per the site, a built-in guardrail checks delete commands and refuses one aimed at your home folder or the app\'s configuration; how reliably this and the approval prompts work was not tested.',
          '**Code signing.** The download page says the Windows installer is not yet signed with a certificate Windows recognizes, while the desktop app\'s README describes Windows and macOS builds as signed. The two sources differ, and no installer was checked.',
          '**Where data goes.** The docs say there is no Local Operator cloud holding your sessions, while the privacy policy lists data Radient may collect for its optional services; network traffic was not inspected, so the line between the two is the maker\'s description.',
          '**Version drift.** The desktop app and the agent runtime both released on 22 December 2026, so features can change between your download and this review.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[Open Interpreter](/power-local-llm/open-interpreter-review)', 'Platforms': 'Windows, macOS, Linux', 'Price / license': 'Free / Apache 2.0', 'Key difference': 'Terminal coding agent for open models, rewritten in Rust; check its own review for install path and license terms' },
          { 'App': '[Agent Zero](/power-local-llm/agent-zero-review)', 'Platforms': 'Windows, macOS, Linux', 'Price / license': 'Free / MIT', 'Key difference': 'Self-hosted agent that runs in Docker with a web interface rather than a native installer' },
          { 'App': '[Nanobot](/power-local-llm/nanobot-review)', 'Platforms': 'Windows, macOS, Linux', 'Price / license': 'Free / MIT', 'Key difference': 'Self-hosted personal agent with persistent memory, MCP tools and chat-app integrations, used from a web or command-line interface' },
        ],
        note: 'These are the PromptQuorum reviews in the same segment; confirm each app\'s current price, license and platforms on its own site.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Local Operator run fully offline?',
            a: 'Per the docs, yes with a local model; web search and fetching web pages need a connection. Web search is on by default, so switch it off if nothing should leave the machine.',
          },
          {
            q: 'Does Local Operator need an account?',
            a: 'Per the site and docs, no: the app works without one under the MIT license. Radient Pass, Voice Lock enrollment and the Radient Team plan use a Radient account.',
          },
          {
            q: 'Will the agent change files without asking?',
            a: 'By default it asks first. Per the site, anything that writes a file or runs a command shows the exact command and waits for approval, and a conversation can be switched to Auto; per the README, `--yolo` also turns approvals off.',
          },
          {
            q: 'Can a hosted model see my files?',
            a: 'Only what becomes part of the conversation. Per the maker\'s FAQ, a hosted model receives the parts of the task it needs, including file content that becomes part of the conversation; a local model server keeps the conversation on the machine.',
          },
          {
            q: 'Does it control my Mac apps?',
            a: 'Only if you set up the optional Local Operator Computer helper, which the docs describe for macOS 14 or newer. Per the docs, once the system permission is granted, agents can use any app that is not blocked or always protected.',
          },
          {
            q: 'What does the Radient Team plan cost?',
            a: 'Per the site, $9.95 per seat per month after a free 30-day trial; it adds Team Bridge, messaging with teammates\' agents, and a private Agent Hub. The app is free, your own agents reach each other at no charge, and hosted models are billed by the provider or through Radient Pass.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Local Operator is a frequently released, MIT-licensed way to run code-writing agents on your own computer, with approval before file writes and commands by default and the option to use a local Ollama model. Against that, it is untested here, a hosted model receives the parts of the task it needs, including file content that becomes part of the conversation, the download page describes the Windows installer as unsigned, and the project ships so often that this review will age quickly. It suits Mac, Windows and Linux users who want a graphical agent for their own files and will check the version, the model setting, the web-search setting and any Mac desktop-control permission before trusting it with anything sensitive.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Local Operator website](https://local-operator.com) — home page, download page, voice page, privacy and pricing sections, read on 22 December 2026.',
          '[Local Operator documentation](https://docs.local-operator.com) — Computer use, voice and FAQ pages, read on 22 December 2026.',
          '[local-operator-ui releases](https://github.com/damianvtran/local-operator-ui/releases) — desktop app 0.80.3 and its installer files, published on 22 December 2026.',
          '[local-operator repository](https://github.com/damianvtran/local-operator) — README, safety guide, MIT license and agent runtime 0.130.9, read on 22 December 2026.',
          '[Privacy policy](https://local-operator.com/privacy-policy) — data collection and sharing, policy dated 24 November 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Open Interpreter Review](/power-local-llm/open-interpreter-review) — a terminal coding agent for open models, rewritten in Rust.',
          '[Goose Review](/power-local-llm/goose-review) — a local-first agent with desktop app, CLI and API.',
          '[OpenClaw Review](/power-local-llm/openclaw-review) — an agent gateway that reaches you through messaging apps.',
          '[Hermes Agent Review](/power-local-llm/hermes-agent-review) — a self-hostable agent with persistent memory and self-written skills.',
          '[OpenHands Review](/power-local-llm/openhands-review) — a self-hosted platform for autonomous coding agents.',
          '[Agent Zero Review](/power-local-llm/agent-zero-review) — a self-hosted agent that runs in Docker.',
          '[Nanobot Review](/power-local-llm/nanobot-review) — a self-hosted personal agent with persistent memory.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Local Operator Review: Free Desktop AI Agent for Your Computer',
      description:
        'Local Operator review: a free, MIT-licensed desktop AI agent for Mac, Windows and Linux. Version, install, model options, privacy and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/local-operator-review',
      inLanguage: 'en',
      datePublished: '2026-10-24',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desktop users evaluating a free open-source AI agent app' },
      about: [
        { '@type': 'Thing', name: 'Local Operator' },
        { '@type': 'Thing', name: 'AI agents' },
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Desktop software' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-operator-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Local Operator Review', item: 'https://www.promptquorum.com/power-local-llm/local-operator-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/local-operator-review-hero-de.webp',
    title: 'Local-Operator-Rezension: Kostenloser KI-Agent für den Desktop',
    seoTitle: 'Local-Operator-Rezension: Kostenlose KI-Agenten-App',
    intro:
      'Local Operator ist eine kostenlose Desktop-App unter MIT-Lizenz von [Radient Inc.](https://radienthq.com), in der KI-Agenten allein oder im Team eine Aufgabe planen und dann Code auf Ihrem eigenen Mac-, Windows- oder Linux-Rechner schreiben und ausführen. Als Modell dient ein lokales Ollama-Modell, Ihr eigener API-Schlüssel oder das gehostete Radient Pass des Herstellers. Diese Rezension stützt sich auf die Website und die Dokumentation des Herstellers, seine beiden GitHub-Repositories und die Datenschutzerklärung, gelesen am 22. Dezember 2026; PromptQuorum hat die App nicht selbst getestet.',
    metaDescription:
      'Local-Operator-Rezension: kostenloser KI-Agent (MIT) für Mac, Windows und Linux. Lokales Ollama oder gehostete Modelle, Datenschutz, Version; ungetestet.',
    twitterDescription:
      'Local-Operator-Rezension: ein kostenloser Open-Source-Desktop-Agent, der Code auf Ihrem Rechner ausführt, mit lokalem oder gehostetem Modell. Was die Quellen bestätigen und was nicht.',
    audience:
      'Mac-, Windows- und Linux-Nutzer, die einen KI-Agenten mit Freigabeschritt für ihre eigenen Dateien suchen und wissen müssen, was auf dem Rechner bleibt, was der Modellanbieter sieht und was die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Local Operator Rezension',
    targetKeywords: [
      'local operator rezension',
      'local operator ki agent',
      'local operator ollama',
      'open source desktop ki agent',
      'ki agent der code auf dem rechner ausführt',
      'local operator radient',
      'local operator download',
    ],
    current_models_mentioned: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
    current_hardware_mentioned: ['Apple silicon', 'x86_64'],
    leadAnswerBlock:
      '**Local Operator (Desktop-App 0.80.3, 22. Dezember 2026) ist eine kostenlose Desktop-App unter MIT-Lizenz, deren KI-Agenten auf Ihrem Rechner Code schreiben und ausführen.** Laut FAQ des Herstellers erhält ein gehostetes Modell die Teile der Aufgabe, die es braucht, auch Dateiinhalte, die Teil der Unterhaltung werden.',
    quickAnswerTop: {
      de: {
        question: 'Behält Local Operator meine Daten auf meinem Rechner?',
        answer:
          'Nur mit einem lokalen Modell. Laut FAQ des Herstellers erhält ein gehostetes Modell die Teile der Aufgabe, die es braucht, auch Dateiinhalte, die Teil der Unterhaltung werden, während ein lokaler Modellserver wie Ollama die Unterhaltung auf dem Rechner behält. Der Agent sucht außerdem standardmäßig im Web, was sich abschalten lässt.',
        bullets: [
          'Sie fragen in normaler Sprache; laut README fragen Schreibvorgänge, Shell-Befehle und geplante Aufweckungen zuerst nach und zeigen den genauen Befehl.',
          'Laut Website des Herstellers hinterlässt jeder Schritt einen Beleg in der Unterhaltung.',
          'Agenten können in Teams, nach Zeitplan, über eine Terminal-App oder über ein Web-Relay auf dem Handy arbeiten.',
          'Ein separater Helfer für die Mac-Desktopsteuerung ist optional und setzt laut Dokumentation macOS 14 oder neuer voraus.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Local Operator?', anchor: 'what-is-local-operator' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Mac-Desktopsteuerung und Sprache', anchor: 'computer-use' },
      { label: 'Datenfluss und Datenschutz', anchor: 'privacy' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Local Operator ist eine kostenlose Open-Source-Desktop-App, in der KI-Agenten Code auf Ihrem Rechner schreiben und ausführen, mit einem lokalen Ollama-Modell, eigenen API-Schlüsseln oder dem gehosteten Radient Pass des Herstellers.' },
          { type: 'plain-terms', text: 'Sie beschreiben eine Aufgabe, etwa einen Ordner voller Rechnungen zu sortieren, die App schlägt einen Plan vor, fragt vor dem Schreiben von Dateien und dem Ausführen von Befehlen nach, und der Code läuft auf Ihrem Rechner.' },
        ],
        items: [
          'Pflege: Die Desktop-App (0.80.3) und die Agenten-Laufzeit (0.130.9) haben beide am 22. Dezember 2026 Releases veröffentlicht, daher gilt keine Warnung vor einem verwaisten Projekt.',
          'Modelle: lokale Server wie Ollama, LM Studio, vLLM und llama.cpp oder gehostete Anbieter über eigene Schlüssel, Radient Pass oder laut README teils per Abo-Anmeldung.',
          'Sicherheit: Laut README laufen Lesezugriffe automatisch, während Dateischreibvorgänge, Shell-Befehle und geplante Aufweckungen zuerst nachfragen und den genauen Befehl zeigen; die Rückfragen lassen sich auf automatisch umstellen.',
          'Kosten: Die App ist kostenlos und Open Source; laut Website kostet der optionale Radient-Team-Tarif 9,95 US-Dollar pro Platz und Monat nach 30 Tagen kostenloser Testphase, die Nutzung gehosteter Modelle kommt hinzu.',
          'Hersteller: Radient Inc., beide Repositories stehen unter MIT-Lizenz.',
        ],
        callouts: [
          { type: 'note', text: 'Diese Rezension stützt sich auf die Website und die Dokumentation des Herstellers, seine GitHub-Repositories und die Datenschutzerklärung, gelesen am 22. Dezember 2026. PromptQuorum hat die App weder installiert noch ausgeführt; Aufgabenqualität und Geschwindigkeit wurden daher nicht bewertet.' },
        ],
      },
      overview: {
        id: 'what-is-local-operator',
        title: 'Was ist Local Operator?',
        content: [
          '**Local Operator ist eine Open-Source-Agenten-App von Radient Inc., die eine Anfrage in normaler Sprache in einen Plan verwandelt und dann echten Code auf Ihrem Rechner ausführt.** Sie besteht aus zwei Teilen: der Desktop-App im Repository [local-operator-ui](https://github.com/damianvtran/local-operator-ui) und der Python-Agenten-Laufzeit in [local-operator](https://github.com/damianvtran/local-operator), die auch als Terminal-App namens `lop` läuft.',
          'Das README beschreibt sie als Open-Source-Hub für Organisationen von Agenten, die auf Ihrem eigenen Rechner laufen: Sie können Agenten speichern, in Teams mit einem Manager gruppieren, Aufweckungen planen und geteilte Agenten aus dem Agent Hub übernehmen, der von Radient betrieben wird. Das Haupt-Repository wurde am 25. Januar 2025 angelegt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Local Operator ist ein kostenloser Download für macOS, Windows und Linux (x86_64); die Installer liegen bei GitHub Releases.**',
        ],
        columns: [ 'Option', 'So erhalten Sie sie' ],
        rows: [
          { 'Option': 'macOS', 'So erhalten Sie sie': '[GitHub Releases](https://github.com/damianvtran/local-operator-ui/releases/latest): .dmg für Apple Silicon und Intel' },
          { 'Option': 'Windows', 'So erhalten Sie sie': 'Gleiche Release-Seite: .exe für x64, Arm64 oder kombiniert' },
          { 'Option': 'Linux (x86_64)', 'So erhalten Sie sie': 'Gleiche Seite: .AppImage, .deb, .rpm; kein Arm64-Build' },
          { 'Option': 'Terminal', 'So erhalten Sie sie': '`npx local-operator-ui` (Node.js 22.13.1 oder neuer)' },
          { 'Option': 'Website', 'So erhalten Sie sie': '[local-operator.com](https://local-operator.com)' },
          { 'Option': 'Datenschutzerklärung', 'So erhalten Sie sie': '[local-operator.com/privacy-policy](https://local-operator.com/privacy-policy)' },
          { 'Option': 'Quellcode', 'So erhalten Sie sie': 'MIT: [Agenten-Laufzeit](https://github.com/damianvtran/local-operator) und [Desktop-App](https://github.com/damianvtran/local-operator-ui)' },
        ],
        note: 'Gelesene Version: Desktop-App 0.80.3, laut GitHub-Release am 22. Dezember 2026 veröffentlicht, auf Basis der Agenten-Laufzeit 0.130.9. Die Download-Seite der Website nannte am selben Tag die Version 0.80.2. Laut Download-Seite aktualisiert sich die App selbst über GitHub Releases.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Die Download-Seite nennt macOS 11 oder neuer, Windows 10 oder neuer und ein aktuelles x86_64-Linux, dazu ein Modell als Gegenüber.** Ein Minimum an RAM oder VRAM wird nicht genannt.',
        ],
        columns: [ 'Posten', 'Was die Quellen sagen' ],
        rows: [
          { 'Posten': 'macOS', 'Was die Quellen sagen': 'macOS 11 (Big Sur) oder neuer, Intel oder Apple Silicon' },
          { 'Posten': 'Windows', 'Was die Quellen sagen': 'Windows 10 oder neuer, x64 oder Arm64' },
          { 'Posten': 'Linux', 'Was die Quellen sagen': 'Nur x86_64, zum Beispiel Ubuntu 18.04+, Debian 10+ oder Fedora 32+; .deb und .rpm installieren Python-3.12-Pakete, das AppImage erwartet Python 3.12' },
          { 'Posten': 'Erster Start', 'Was die Quellen sagen': 'Die App installiert ihr Backend: macOS nutzt ein mitgeliefertes Python, Windows lädt Python beim ersten Öffnen herunter, Linux nutzt ein bereits installiertes Python 3.12 oder neuer' },
          { 'Posten': 'Mac-Desktopsteuerung', 'Was die Quellen sagen': 'Optionaler Helfer; laut Dokumentation macOS 14 oder neuer und eine Bedienungshilfen-Berechtigung' },
          { 'Posten': 'Modell', 'Was die Quellen sagen': 'Ein lokales Ollama-Modell (kostenlos, offline nutzbar), eigene API-Schlüssel oder ein Radient-Pass-Guthaben' },
        ],
        note: 'Wie viel Speicher ein lokales Modell braucht, hängt vom gewählten Modell ab, nicht von der App. Laut Download-Seite nutzt die App ein Backend weiter, das bereits unter `http://localhost:1111` läuft.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Schritte folgen der Download-Seite des Herstellers und seiner Beschreibung des ersten Starts; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'App installieren',
            whyItMatters: 'Starten Sie den Installer für Ihr System. Laut Download-Seite ist die macOS-App mit einer Apple-Developer-ID signiert und von Apple notarisiert, sodass macOS beim ersten Start um Bestätigung bitten kann; der Windows-Installer ist noch nicht mit einem von Windows anerkannten Zertifikat signiert, daher kann SmartScreen warnen (Weitere Informationen, Trotzdem ausführen).',
          },
          {
            title: 'Einrichtung abwarten',
            whyItMatters: 'Beim ersten Start installiert die App ihr eigenes Backend, was ein bis zwei Minuten dauert, und öffnet direkt einen Chat.',
          },
          {
            title: 'Modell verbinden',
            whyItMatters: 'Wählen Sie Ollama, eigene API-Schlüssel oder Radient Pass; Sie können je Agent oder je Unterhaltung wechseln.',
          },
          {
            title: 'Etwas Kleines anfragen',
            whyItMatters: 'Laut Website ist die Freigabe standardmäßig aktiv: Alles, was eine Datei schreibt oder einen Befehl ausführt, zeigt den genauen Befehl und wartet auf Sie, bevor es läuft.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von der Website, aus der Dokumentation des Herstellers oder aus dem README; keiner wurde unabhängig getestet.**',
        ],
        items: [
          '**Planen, freigeben, Beleg.** Laut README laufen Lesezugriffe automatisch, während Dateischreibvorgänge, Shell-Befehle und geplante Aufweckungen zuerst nachfragen und den genauen Befehl zeigen; jeder Tool-Aufruf hinterlässt einen Beleg, und Rollen können ihre Berechtigungen nicht selbst erweitern. Mit `/approvals auto` oder `--yolo` entfallen die Rückfragen.',
          '**Schreibt eigene Werkzeuge.** Braucht eine Aufgabe eine nicht vorhandene Fähigkeit, schreibt der Agent Code dafür und zeigt jeden Befehl samt Ausgabe als Beleg.',
          '**Teams und Sub-Agenten.** Agenten lassen sich zu Teams mit einem Manager und rollenbeschränkten Sub-Agenten zusammenfassen, die parallel laufen und jeweils Laufzeit, Kontextnutzung und Kosten zeigen; eigene Rechner lassen sich mit `lop network` zu einem Mesh koppeln.',
          '**Zeitpläne und Gedächtnis.** Wiederkehrende Aufgaben laufen nach Zeitplan im Hintergrund, und ein Agent behält, was Sie ihm beibringen, für spätere Anfragen.',
          '**Desktop-Extras.** Ein Chromium-Browserbereich mit Freigabe-Abfrage, bevor der Agent auf einer Seite handelt, und eine Dateileinwand, die Markdown, Code, PDFs, Tabellen, Bilder, Audio und Video öffnet.',
          '**Weitere Zugänge.** MCP-Server werden unterstützt. Neben der Desktop-App nennt das README die Terminal-App `lop`, headless-Läufe mit `lop exec`, einen lokalen API-Server mit `lop serve` und eine Chrome-Erweiterung.',
          '**Handy-Zugriff.** `lop mobile` startet ein Web-Relay für Ihr Handy, erreichbar über Cloudflare Tunnel oder Tailscale; native iOS- und Android-Apps beschreibt das README als in Entwicklung, und sie sind in keinem Store verfügbar.',
        ],
        note: 'Das Handy-Relay, die Chrome-Erweiterung und das Mesh brauchen zusätzliche Einrichtung, die diese Rezension nicht geprüft hat.',
      },
      computerUse: {
        id: 'computer-use',
        title: 'Mac-Desktopsteuerung und Sprache',
        content: [
          '**Laut Dokumentation lässt ein optionaler Helfer namens Local Operator Computer den Agenten native Mac-Apps lesen und bedienen; er setzt macOS 14 oder neuer voraus und wird unter Einstellungen, Computer eingerichtet.** Die gelesenen Seiten beschreiben diese Funktion nur für macOS.',
        ],
        items: [
          '**Eine weitreichende Systemfreigabe.** Laut Dokumentation ist die macOS-Berechtigung weitreichend: Einmal erteilt, können Agenten jede App nutzen, außer den von Ihnen gesperrten und einigen dauerhaft geschützten, ohne zusätzliche macOS-Freigabe je App. Sicherheitsabfragen, Passwortfelder, Passwortmanager und die Systemeinstellungen sind immer geschützt.',
          '**Unterbrechung.** Laut Dokumentation unterbricht eine Mausbewegung oder ein Tastendruck den Agenten; die Berechtigung für die Bildschirmaufnahme ist optional.',
          '**Diktat nutzt einen Cloud-Dienst.** Laut Sprachseite des Herstellers sendet die Stapel-Transkription selbst mit einem lokalen Modell die gesamte Aufnahme samt Stimmen in der Nähe über Radient oder Ihren eigenen ElevenLabs-Schlüssel an ElevenLabs.',
          '**Voice Lock.** Laut Dokumentation erfordert die Einrichtung mit „Nur meine Stimme“ ein persönliches Radient-Konto und speichert einen verschlüsselten Stimmabdruck; Radient löscht ihn nach 18 Monaten Inaktivität, und Sie können Profil löschen wählen. Normales Diktat und „Erster Sprecher“ erzeugen keinen Stimmabdruck.',
        ],
        callouts: [
          { type: 'note', text: 'Computersteuerung, Diktat und Voice Lock wurden nicht getestet; ihr Verhalten ist die Beschreibung des Herstellers.' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut FAQ des Herstellers erhält ein gehostetes Modell die Teile der Aufgabe, die es braucht, auch Dateiinhalte, die Teil der Unterhaltung werden; mit einem lokalen Modellserver wie Ollama bleibt die Unterhaltung auf Ihrem Rechner.** Die Dokumentation ergänzt, dass keine Local-Operator-Cloud Ihre Sitzungen speichert und vor dem ersten Prompt kein Konto nötig ist; die Cloud-Dienste von Radient sind getrennt und optional.',
          'Laut Sicherheitsleitfaden im Repository ist die Websuche standardmäßig aktiv und lässt sich mit `lop search off` abschalten; das Abrufen von Webseiten hat einen eigenen Schalter. Standardmäßig kann ein vom Agenten ausgeführter Befehl Ihre Umgebungsvariablen sehen.',
          'Laut Download-Seite liegen Einstellungen, gespeicherte Schlüssel und Unterhaltungsverlauf in `~/.local-operator`, und von den Agenten erzeugte Dateien landen in `~/local-operator-home`.',
          'Die Datenschutzerklärung von Radient Inc., gültig seit 24. November 2026, nennt Kontodaten wie Name und E-Mail bei Nutzung der Cloud-Plattform, Nutzerinhalte einschließlich der Daten, die KI-Agenten über die Dienste verarbeiten, Geräte-, Nutzungs- und Protokolldaten sowie Website-Cookies. Sie gibt an, in den vorangegangenen 12 Monaten keine personenbezogenen Daten im Sinne des CCPA/CPRA verkauft oder weitergegeben zu haben.',
        ],
        callouts: [
          { type: 'note', text: 'Das sind Erklärungen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht und nicht bestätigt, welche Daten die einzelnen Einstellungen verhindern.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Desktop-Nutzer mit Dateiarbeit** wie Sortieren, Umbenennen oder Zusammenfassen von Dokumenten, die einen Agenten wollen, der vor dem Schreiben nachfragt.',
          '**Ollama-Nutzer**, die eine grafische Agenten-App suchen, die mit einem lokalen Modell laufen kann.',
          '**Tüftler**, denen ein MIT-lizenziertes Projekt mit offenen Repositories und häufigen Releases wichtig ist.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Aufgabenqualität und Geschwindigkeit.** PromptQuorum hat die App nicht ausgeführt; die Beispiele des Herstellers, etwa die Rechnungsaufgabe, wurden nicht nachvollzogen.',
          '**Ergebnisse mit lokalen Modellen.** Die Quellen nennen kein Mindestmodell und keine Mindest-Hardware für brauchbare Agentenarbeit, und lokale Modelle wurden nicht ausprobiert.',
          '**Die Schutzvorkehrungen.** Laut Website prüft eine eingebaute Schutzvorkehrung Löschbefehle und lehnt einen auf Ihren Home-Ordner oder die App-Konfiguration gerichteten ab; wie zuverlässig das und die Rückfragen funktionieren, wurde nicht getestet.',
          '**Code-Signierung.** Die Download-Seite sagt, der Windows-Installer sei noch nicht mit einem von Windows anerkannten Zertifikat signiert, während das README der Desktop-App Windows- und macOS-Builds als signiert beschreibt. Die beiden Quellen weichen ab, und kein Installer wurde geprüft.',
          '**Wohin Daten gehen.** Die Dokumentation sagt, keine Local-Operator-Cloud speichere Ihre Sitzungen, während die Datenschutzerklärung Daten nennt, die Radient für seine optionalen Dienste erheben kann; der Netzwerkverkehr wurde nicht untersucht, die Grenze zwischen beidem ist also die Beschreibung des Herstellers.',
          '**Versionsdrift.** Die Desktop-App und die Agenten-Laufzeit wurden beide am 22. Dezember 2026 veröffentlicht, daher können sich Funktionen zwischen Ihrem Download und dieser Rezension ändern.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          { 'App': '[Open Interpreter](/de/power-local-llm/open-interpreter-review)', 'Plattformen': 'Windows, macOS, Linux', 'Preis / Lizenz': 'Gratis / Apache 2.0', 'Wichtigster Unterschied': 'Terminal-Coding-Agent für offene Modelle, in Rust neu geschrieben; Installationsweg und Lizenz stehen in der eigenen Rezension' },
          { 'App': '[Agent Zero](/de/power-local-llm/agent-zero-review)', 'Plattformen': 'Windows, macOS, Linux', 'Preis / Lizenz': 'Gratis / MIT', 'Wichtigster Unterschied': 'Selbst gehosteter Agent, der in Docker mit Weboberfläche läuft statt mit nativem Installer' },
          { 'App': '[Nanobot](/de/power-local-llm/nanobot-review)', 'Plattformen': 'Windows, macOS, Linux', 'Preis / Lizenz': 'Gratis / MIT', 'Wichtigster Unterschied': 'Selbst gehosteter persönlicher Agent mit dauerhaftem Gedächtnis, MCP-Werkzeugen und Chat-App-Anbindungen, bedient über Web oder Kommandozeile' },
        ],
        note: 'Das sind die PromptQuorum-Rezensionen im selben Segment; prüfen Sie aktuellen Preis, Lizenz und Plattformen jeweils auf der Website der App.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann Local Operator komplett offline laufen?',
            a: 'Laut Dokumentation ja, mit einem lokalen Modell; Websuche und das Abrufen von Webseiten brauchen eine Verbindung. Die Websuche ist standardmäßig aktiv, schalten Sie sie also ab, wenn nichts den Rechner verlassen soll.',
          },
          {
            q: 'Braucht Local Operator ein Konto?',
            a: 'Laut Website und Dokumentation nein: Die App läuft unter MIT-Lizenz ohne Konto. Radient Pass, die Voice-Lock-Einrichtung und der Radient-Team-Tarif nutzen ein Radient-Konto.',
          },
          {
            q: 'Ändert der Agent Dateien, ohne zu fragen?',
            a: 'Standardmäßig fragt er zuerst. Laut Website zeigt alles, was eine Datei schreibt oder einen Befehl ausführt, den genauen Befehl und wartet auf Freigabe, und eine Unterhaltung lässt sich auf Auto umstellen; laut README schaltet auch `--yolo` die Freigaben ab.',
          },
          {
            q: 'Kann ein gehostetes Modell meine Dateien sehen?',
            a: 'Nur das, was Teil der Unterhaltung wird. Laut FAQ des Herstellers erhält ein gehostetes Modell die Teile der Aufgabe, die es braucht, auch Dateiinhalte, die Teil der Unterhaltung werden; ein lokaler Modellserver hält die Unterhaltung auf dem Rechner.',
          },
          {
            q: 'Steuert die App meine Mac-Programme?',
            a: 'Nur wenn Sie den optionalen Helfer Local Operator Computer einrichten, den die Dokumentation für macOS 14 oder neuer beschreibt. Laut Dokumentation können Agenten nach Erteilung der Systemberechtigung jede App nutzen, die nicht gesperrt oder dauerhaft geschützt ist.',
          },
          {
            q: 'Was kostet der Radient-Team-Tarif?',
            a: 'Laut Website 9,95 US-Dollar pro Platz und Monat nach 30 Tagen kostenloser Testphase; er ergänzt Team Bridge, die Nachrichten an Agenten von Teamkollegen, und einen privaten Agent Hub. Die App ist kostenlos, Ihre eigenen Agenten erreichen einander ohne Gebühr, und gehostete Modelle rechnet der Anbieter oder Radient Pass ab.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Local Operator ist ein häufig veröffentlichter, MIT-lizenzierter Weg, codeschreibende Agenten auf dem eigenen Rechner laufen zu lassen, standardmäßig mit Freigabe vor Dateischreibvorgängen und Befehlen und mit der Option auf ein lokales Ollama-Modell. Dagegen steht: Die App ist hier ungetestet, ein gehostetes Modell erhält die Teile der Aufgabe, die es braucht, auch Dateiinhalte, die Teil der Unterhaltung werden, die Download-Seite beschreibt den Windows-Installer als unsigniert, und das Projekt veröffentlicht so oft, dass diese Rezension schnell altert. Sie passt zu Mac-, Windows- und Linux-Nutzern, die einen grafischen Agenten für eigene Dateien wollen und vor sensiblen Aufgaben Version, Modelleinstellung, Websuche-Einstellung und eine etwaige Mac-Desktopberechtigung prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Local Operator](https://local-operator.com) — Startseite, Download-Seite, Sprachseite, Datenschutz- und Preisbereiche, gelesen am 22. Dezember 2026.',
          '[Dokumentation von Local Operator](https://docs.local-operator.com) — Seiten zu Computer-Steuerung, Sprache und FAQ, gelesen am 22. Dezember 2026.',
          '[Releases von local-operator-ui](https://github.com/damianvtran/local-operator-ui/releases) — Desktop-App 0.80.3 und ihre Installationsdateien, veröffentlicht am 22. Dezember 2026.',
          '[Repository local-operator](https://github.com/damianvtran/local-operator) — README, Sicherheitsleitfaden, MIT-Lizenz und Agenten-Laufzeit 0.130.9, gelesen am 22. Dezember 2026.',
          '[Datenschutzerklärung](https://local-operator.com/privacy-policy) — Datenerhebung und Weitergabe, Erklärung vom 24. November 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Open-Interpreter-Rezension](/de/power-local-llm/open-interpreter-review) — ein Terminal-Coding-Agent für offene Modelle, in Rust neu geschrieben.',
          '[Goose-Rezension](/de/power-local-llm/goose-review) — ein Local-first-Agent mit Desktop-App, CLI und API.',
          '[OpenClaw-Rezension](/de/power-local-llm/openclaw-review) — ein Agenten-Gateway, das Sie über Messenger erreicht.',
          '[Hermes-Agent-Rezension](/de/power-local-llm/hermes-agent-review) — ein selbst hostbarer Agent mit dauerhaftem Gedächtnis und selbst geschriebenen Skills.',
          '[OpenHands-Rezension](/de/power-local-llm/openhands-review) — eine selbst gehostete Plattform für autonome Coding-Agenten.',
          '[Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review) — ein selbst gehosteter Agent, der in Docker läuft.',
          '[Nanobot-Rezension](/de/power-local-llm/nanobot-review) — ein selbst gehosteter persönlicher Agent mit dauerhaftem Gedächtnis.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/local-operator-review-hero-es.webp',
    title: 'Reseña de Local Operator: agente de IA de escritorio gratuito',
    seoTitle: 'Reseña de Local Operator: app de agentes de IA gratis',
    intro:
      'Local Operator es una app de escritorio gratuita con licencia MIT de [Radient Inc.](https://radienthq.com) en la que agentes de IA, solos o en equipo, planifican una tarea y luego escriben y ejecutan código en tu propio Mac, Windows o Linux. El modelo puede ser uno local de Ollama, tus propias claves de API o el Radient Pass alojado del fabricante. Esta reseña se basa en el sitio web y la documentación del fabricante, sus dos repositorios de GitHub y su política de privacidad, leídos el 22 de diciembre de 2026; PromptQuorum no ha probado la app en la práctica.',
    metaDescription:
      'Reseña de Local Operator: agente de IA gratuito (MIT) para Mac, Windows y Linux. Ollama local o modelos alojados, privacidad y versión; sin probar.',
    twitterDescription:
      'Reseña de Local Operator: un agente de escritorio gratuito y de código abierto que ejecuta código en tu ordenador con un modelo local o alojado. Qué confirman las fuentes y qué no.',
    audience:
      'Usuarios de Mac, Windows y Linux que quieren un agente de IA con aprobación previa para sus propios archivos y necesitan saber qué se queda en el ordenador, qué ve el proveedor del modelo y qué dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Local Operator',
    targetKeywords: [
      'reseña local operator',
      'local operator agente ia',
      'local operator ollama',
      'agente de ia de escritorio de código abierto',
      'agente de ia que ejecuta código en tu ordenador',
      'local operator radient',
      'descargar local operator',
    ],
    current_models_mentioned: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
    current_hardware_mentioned: ['Apple silicon', 'x86_64'],
    leadAnswerBlock:
      '**Local Operator (0.80.3) es una app de escritorio gratuita con licencia MIT cuyos agentes de IA escriben y ejecutan código en tu ordenador.** Según el FAQ del fabricante, un modelo alojado recibe lo que necesita de la tarea, incluido el contenido de archivos que entra en la conversación.',
    quickAnswerTop: {
      es: {
        question: '¿Local Operator mantiene mis datos en mi ordenador?',
        answer:
          'Solo con un modelo local. Según las preguntas frecuentes del fabricante, un modelo alojado recibe las partes de la tarea que necesita, incluido el contenido de archivos que pasa a formar parte de la conversación, mientras que un servidor de modelos local como Ollama mantiene la conversación en el equipo. El agente también busca en la web de forma predeterminada, algo que se puede desactivar.',
        bullets: [
          'Pides en lenguaje normal; según el README, las escrituras, los comandos de shell y los despertares programados preguntan antes y muestran el comando exacto.',
          'Según el sitio del fabricante, cada paso deja un recibo en la conversación.',
          'Los agentes pueden trabajar en equipo, con horarios, desde una app de terminal o mediante un relé web en el móvil.',
          'Un ayudante aparte para controlar el escritorio del Mac es opcional y, según la documentación, requiere macOS 14 o posterior.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Local Operator?', anchor: 'what-is-local-operator' },
      { label: 'Dónde conseguirlo', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Control del escritorio del Mac y voz', anchor: 'computer-use' },
      { label: 'Flujo de datos y privacidad', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Local Operator es una app de escritorio gratuita y de código abierto en la que agentes de IA escriben y ejecutan código en tu ordenador, con un modelo local de Ollama, tus propias claves de API o el Radient Pass alojado del fabricante.' },
          { type: 'plain-terms', text: 'Describes un trabajo, por ejemplo ordenar una carpeta de facturas, la app propone un plan, pregunta antes de escribir archivos o ejecutar comandos, y el código se ejecuta en tu equipo.' },
        ],
        items: [
          'Mantenimiento: la app de escritorio (0.80.3) y el motor de agentes (0.130.9) publicaron versiones el 22 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Modelos: servidores locales como Ollama, LM Studio, vLLM y llama.cpp, o proveedores alojados con tus claves, Radient Pass o, según el README, el inicio de sesión de algunas suscripciones.',
          'Seguridad: según el README, las lecturas se ejecutan solas, mientras que las escrituras de archivos, los comandos de shell y los despertares programados preguntan antes y muestran el comando exacto; las confirmaciones se pueden pasar a automático.',
          'Coste: la app es gratuita y de código abierto; según el sitio, el plan opcional Radient Team cuesta 9,95 USD por puesto al mes tras 30 días de prueba gratuita, y el uso de modelos alojados se factura aparte.',
          'Fabricante: Radient Inc., con ambos repositorios publicados bajo licencia MIT.',
        ],
        callouts: [
          { type: 'note', text: 'Esta reseña se basa en el sitio web y la documentación del fabricante, sus repositorios de GitHub y su política de privacidad, leídos el 22 de diciembre de 2026. PromptQuorum no instaló ni ejecutó la app, así que no se evalúan la calidad de las tareas ni la velocidad.' },
        ],
      },
      overview: {
        id: 'what-is-local-operator',
        title: '¿Qué es Local Operator?',
        content: [
          '**Local Operator es una app de agentes de código abierto de Radient Inc. que convierte una petición en lenguaje normal en un plan y luego ejecuta código real en tu ordenador para llevarlo a cabo.** Tiene dos partes: la app de escritorio del repositorio [local-operator-ui](https://github.com/damianvtran/local-operator-ui) y el motor de agentes en Python de [local-operator](https://github.com/damianvtran/local-operator), que también funciona como app de terminal llamada `lop`.',
          'El README la describe como un centro de código abierto para organizaciones de agentes que se ejecutan en tu propio equipo: puedes guardar agentes, agruparlos en equipos con un responsable, programar despertares y tomar agentes compartidos del Agent Hub, impulsado por Radient. El repositorio principal se creó el 25 de enero de 2025.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Local Operator es una descarga gratuita para macOS, Windows y Linux (x86_64); los instaladores están en GitHub Releases.**',
        ],
        columns: [ 'Opción', 'Cómo conseguirlo' ],
        rows: [
          { 'Opción': 'macOS', 'Cómo conseguirlo': '[GitHub Releases](https://github.com/damianvtran/local-operator-ui/releases/latest): .dmg para Apple silicon e Intel' },
          { 'Opción': 'Windows', 'Cómo conseguirlo': 'Misma página: .exe para x64, Arm64 o combinado' },
          { 'Opción': 'Linux (x86_64)', 'Cómo conseguirlo': 'Misma página: .AppImage, .deb, .rpm; sin build Arm64' },
          { 'Opción': 'Terminal', 'Cómo conseguirlo': '`npx local-operator-ui` (Node.js 22.13.1 o posterior)' },
          { 'Opción': 'Sitio web', 'Cómo conseguirlo': '[local-operator.com](https://local-operator.com)' },
          { 'Opción': 'Política de privacidad', 'Cómo conseguirlo': '[local-operator.com/privacy-policy](https://local-operator.com/privacy-policy)' },
          { 'Opción': 'Código fuente', 'Cómo conseguirlo': 'MIT: [motor de agentes](https://github.com/damianvtran/local-operator) y [app de escritorio](https://github.com/damianvtran/local-operator-ui)' },
        ],
        note: 'Versión leída: app de escritorio 0.80.3, publicada el 22 de diciembre de 2026 según su versión de GitHub, sobre el motor de agentes 0.130.9. La página de descarga del sitio indicaba la 0.80.2 ese mismo día. Según la página de descarga, la app se actualiza sola desde GitHub Releases.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La página de descarga indica macOS 11 o posterior, Windows 10 o posterior y un Linux x86_64 reciente, además de un modelo con el que hablar.** No indica un mínimo de RAM ni de VRAM.',
        ],
        columns: [ 'Elemento', 'Qué dicen las fuentes' ],
        rows: [
          { 'Elemento': 'macOS', 'Qué dicen las fuentes': 'macOS 11 (Big Sur) o posterior, Intel o Apple silicon' },
          { 'Elemento': 'Windows', 'Qué dicen las fuentes': 'Windows 10 o posterior, x64 o Arm64' },
          { 'Elemento': 'Linux', 'Qué dicen las fuentes': 'Solo x86_64, por ejemplo Ubuntu 18.04+, Debian 10+ o Fedora 32+; los paquetes .deb y .rpm instalan paquetes de Python 3.12 y el AppImage espera Python 3.12' },
          { 'Elemento': 'Primer arranque', 'Qué dicen las fuentes': 'La app instala su backend: macOS usa un Python incluido, Windows descarga Python al abrirla por primera vez y Linux usa un Python 3.12 o posterior ya instalado' },
          { 'Elemento': 'Control del escritorio del Mac', 'Qué dicen las fuentes': 'Ayudante opcional; según la documentación, requiere macOS 14 o posterior y un permiso de Accesibilidad' },
          { 'Elemento': 'Modelo', 'Qué dicen las fuentes': 'Un modelo local de Ollama (gratuito, funciona sin conexión), tus propias claves de API o un saldo de Radient Pass' },
        ],
        note: 'La memoria que necesita un modelo local depende del modelo que elijas, no de la app. Según la página de descarga, la app reutiliza un backend que ya se esté ejecutando en `http://localhost:1111`.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Los pasos siguen la página de descarga y la descripción del primer arranque del fabricante; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Instala la app',
            whyItMatters: 'Ejecuta el instalador de tu sistema. Según la página de descarga, la app de macOS está firmada con un Apple Developer ID y notarizada por Apple, por lo que macOS puede pedirte confirmar el primer arranque; el instalador de Windows aún no está firmado con un certificado que Windows reconozca, así que SmartScreen puede mostrar un aviso (Más información, Ejecutar de todas formas).',
          },
          {
            title: 'Deja que se configure',
            whyItMatters: 'En el primer arranque la app instala su propio backend, lo que tarda uno o dos minutos, y se abre directamente en un chat.',
          },
          {
            title: 'Conecta un modelo',
            whyItMatters: 'Elige Ollama, tus propias claves de API o Radient Pass; puedes cambiar por agente o por conversación.',
          },
          {
            title: 'Pide algo pequeño',
            whyItMatters: 'Según el sitio, la aprobación viene activada de forma predeterminada: todo lo que escribe un archivo o ejecuta un comando muestra el comando exacto y espera tu respuesta antes de ejecutarse.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto siguiente procede del sitio web, la documentación del fabricante o el README del proyecto; ninguno se ha probado de forma independiente.**',
        ],
        items: [
          '**Planificar, aprobar, recibo.** Según el README, las lecturas se ejecutan solas mientras que las escrituras de archivos, los comandos de shell y los despertares programados preguntan antes y muestran el comando exacto; cada llamada a una herramienta deja un recibo y los roles no pueden ampliar sus propios permisos. `/approvals auto` o `--yolo` desactivan las confirmaciones.',
          '**Escribe sus propias herramientas.** Cuando una tarea necesita una capacidad que no existe, el agente escribe código para aportarla y muestra cada comando y su salida como recibo.',
          '**Equipos y subagentes.** Los agentes se pueden agrupar en equipos con un responsable y subagentes con roles restringidos que se ejecutan en paralelo, cada uno con su tiempo, uso de contexto y coste; los equipos propios se pueden emparejar en una malla con `lop network`.',
          '**Horarios y memoria.** Las tareas recurrentes se ejecutan en segundo plano según un horario, y un agente conserva lo que le enseñas para peticiones posteriores.',
          '**Extras de escritorio.** Un panel de navegador Chromium con una confirmación antes de que el agente actúe en una página, y un lienzo de archivos que abre Markdown, código, PDF, hojas de cálculo, imágenes, audio y vídeo.',
          '**Otras vías de acceso.** Se admiten servidores MCP. Además de la app de escritorio, el README menciona la app de terminal `lop`, ejecuciones sin interfaz con `lop exec`, un servidor de API local con `lop serve` y una extensión de Chrome.',
          '**Acceso desde el móvil.** `lop mobile` inicia un relé web para tu móvil, accesible mediante Cloudflare Tunnel o Tailscale; el README describe las apps nativas de iOS y Android como en desarrollo, y no están en ninguna tienda.',
        ],
        note: 'El relé del móvil, la extensión de Chrome y la malla requieren una configuración adicional que esta reseña no examinó.',
      },
      computerUse: {
        id: 'computer-use',
        title: 'Control del escritorio del Mac y voz',
        content: [
          '**Según la documentación, un ayudante opcional llamado Local Operator Computer permite que el agente lea y maneje apps nativas del Mac; requiere macOS 14 o posterior y se configura en Ajustes, Computer.** Las páginas leídas describen esta función solo para macOS.',
        ],
        items: [
          '**Un permiso de sistema amplio.** La documentación dice que el permiso de macOS es amplio: una vez concedido, los agentes pueden usar cualquier app salvo las que bloquees y unas pocas siempre protegidas, sin aprobación adicional de macOS por app. Los avisos de seguridad, los campos de contraseña, los gestores de contraseñas y Ajustes del Sistema están siempre protegidos.',
          '**Interrupción.** Según la documentación, mover el ratón o pulsar una tecla interrumpe al agente; el permiso de Grabación de pantalla es opcional.',
          '**El dictado usa un servicio en la nube.** Según la página de voz del fabricante, incluso con un modelo local, la transcripción por lotes envía la grabación completa, con las voces cercanas, a ElevenLabs a través de Radient o de tu propia clave de ElevenLabs.',
          '**Voice Lock.** Según la documentación, inscribirse con «Solo mi voz» requiere una cuenta personal de Radient y guarda una huella de voz cifrada; Radient la elimina tras 18 meses de inactividad y puedes elegir Eliminar perfil. El dictado normal y «Primer hablante» no crean huella de voz.',
        ],
        callouts: [
          { type: 'note', text: 'El control del ordenador, el dictado y Voice Lock no se probaron; su comportamiento es la descripción del fabricante.' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según las preguntas frecuentes del fabricante, un modelo alojado recibe las partes de la tarea que necesita, incluido el contenido de archivos que pasa a formar parte de la conversación; con un servidor de modelos local como Ollama la conversación se queda en tu equipo.** La documentación añade que no hay una nube de Local Operator que guarde tus sesiones ni una cuenta que crear antes del primer prompt; los servicios en la nube de Radient son aparte y opcionales.',
          'Según la guía de seguridad del repositorio, la búsqueda web está activada de forma predeterminada y se puede desactivar con `lop search off`; la descarga de páginas web tiene su propio interruptor. De forma predeterminada, un comando que ejecuta el agente puede ver tus variables de entorno.',
          'Según la página de descarga, los ajustes, las claves guardadas y el historial de conversaciones se guardan en `~/.local-operator`, y los archivos que crean los agentes van a `~/local-operator-home`.',
          'La política de privacidad de Radient Inc., en vigor desde el 24 de noviembre de 2026, enumera datos de cuenta como nombre y correo al optar por la plataforma en la nube, contenido del usuario incluidos los datos que procesan los agentes de IA a través de sus servicios, datos de dispositivo, uso y registros, y cookies del sitio web. Indica que, según la definición de la CCPA/CPRA, no ha vendido ni compartido información personal en los 12 meses anteriores.',
        ],
        callouts: [
          { type: 'note', text: 'Son declaraciones del fabricante, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red de la app ni confirmó qué datos impide cada ajuste.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de escritorio con tareas de archivos** como ordenar, renombrar o resumir documentos, que quieren un agente que pregunte antes de escribir.',
          '**Usuarios de Ollama** que buscan una app de agentes gráfica capaz de funcionar con un modelo local.',
          '**Aficionados a trastear** que valoran un proyecto con licencia MIT, repositorios abiertos y versiones frecuentes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de las tareas.** PromptQuorum no ejecutó la app, así que los ejemplos del fabricante, como el de las facturas, no se reprodujeron.',
          '**Resultados con modelos locales.** Las fuentes no dan un modelo ni un hardware mínimos para un trabajo útil de agente, y no se probaron modelos locales.',
          '**Las salvaguardas.** Según el sitio, una salvaguarda integrada revisa los comandos de borrado y rechaza uno dirigido a tu carpeta personal o a la configuración de la app; no se probó con qué fiabilidad funciona esto ni las confirmaciones.',
          '**Firma de código.** La página de descarga dice que el instalador de Windows aún no está firmado con un certificado que Windows reconozca, mientras que el README de la app de escritorio describe las compilaciones de Windows y macOS como firmadas. Las dos fuentes difieren y no se revisó ningún instalador.',
          '**Adónde van los datos.** La documentación dice que no hay una nube de Local Operator que guarde tus sesiones, mientras que la política de privacidad enumera datos que Radient puede recoger para sus servicios opcionales; no se inspeccionó el tráfico de red, así que la frontera entre ambos es la descripción del fabricante.',
          '**Deriva de versiones.** La app de escritorio y el motor de agentes publicaron versiones el 22 de diciembre de 2026, así que las funciones pueden cambiar entre tu descarga y esta reseña.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          { 'App': '[Open Interpreter](/es/power-local-llm/open-interpreter-review)', 'Plataformas': 'Windows, macOS, Linux', 'Precio / licencia': 'Gratis / Apache 2.0', 'Diferencia clave': 'Agente de código en terminal para modelos abiertos, reescrito en Rust; la vía de instalación y la licencia están en su propia reseña' },
          { 'App': '[Agent Zero](/es/power-local-llm/agent-zero-review)', 'Plataformas': 'Windows, macOS, Linux', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': 'Agente autoalojado que se ejecuta en Docker con interfaz web en lugar de un instalador nativo' },
          { 'App': '[Nanobot](/es/power-local-llm/nanobot-review)', 'Plataformas': 'Windows, macOS, Linux', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': 'Agente personal autoalojado con memoria persistente, herramientas MCP e integraciones con apps de mensajería, usado desde la web o la línea de comandos' },
        ],
        note: 'Son las reseñas de PromptQuorum del mismo segmento; confirma el precio, la licencia y las plataformas actuales en el sitio de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede Local Operator funcionar totalmente sin conexión?',
            a: 'Según la documentación, sí con un modelo local; la búsqueda web y la descarga de páginas web necesitan conexión. La búsqueda web está activada de forma predeterminada, así que desactívala si nada debe salir del equipo.',
          },
          {
            q: '¿Local Operator necesita una cuenta?',
            a: 'Según el sitio y la documentación, no: la app funciona sin ella bajo licencia MIT. Radient Pass, la inscripción en Voice Lock y el plan Radient Team usan una cuenta de Radient.',
          },
          {
            q: '¿El agente cambia archivos sin preguntar?',
            a: 'De forma predeterminada pregunta antes. Según el sitio, todo lo que escribe un archivo o ejecuta un comando muestra el comando exacto y espera aprobación, y una conversación se puede pasar a Auto; según el README, `--yolo` también desactiva las aprobaciones.',
          },
          {
            q: '¿Puede un modelo alojado ver mis archivos?',
            a: 'Solo lo que pasa a formar parte de la conversación. Según las preguntas frecuentes del fabricante, un modelo alojado recibe las partes de la tarea que necesita, incluido el contenido de archivos que pasa a formar parte de la conversación; un servidor de modelos local mantiene la conversación en el equipo.',
          },
          {
            q: '¿Controla las apps de mi Mac?',
            a: 'Solo si configuras el ayudante opcional Local Operator Computer, que la documentación describe para macOS 14 o posterior. Según la documentación, una vez concedido el permiso de sistema, los agentes pueden usar cualquier app que no esté bloqueada ni siempre protegida.',
          },
          {
            q: '¿Cuánto cuesta el plan Radient Team?',
            a: 'Según el sitio, 9,95 USD por puesto al mes tras 30 días de prueba gratuita; añade Team Bridge, la mensajería con los agentes de tus compañeros, y un Agent Hub privado. La app es gratuita, tus propios agentes se comunican entre sí sin coste y los modelos alojados los factura el proveedor o Radient Pass.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Local Operator es una forma, con versiones frecuentes y licencia MIT, de ejecutar agentes que escriben código en tu propio ordenador, con aprobación antes de escribir archivos y ejecutar comandos de forma predeterminada y la opción de usar un modelo local de Ollama. En contra, no se ha probado aquí, un modelo alojado recibe las partes de la tarea que necesita, incluido el contenido de archivos que pasa a formar parte de la conversación, la página de descarga describe el instalador de Windows como sin firmar y el proyecto publica tan a menudo que esta reseña envejecerá rápido. Sirve a usuarios de Mac, Windows y Linux que quieren un agente gráfico para sus propios archivos y que revisarán la versión, el ajuste del modelo, el de la búsqueda web y cualquier permiso de control del escritorio del Mac antes de confiarle algo sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Local Operator](https://local-operator.com) — página de inicio, página de descarga, página de voz, secciones de privacidad y precios, leídos el 22 de diciembre de 2026.',
          '[Documentación de Local Operator](https://docs.local-operator.com) — páginas de control del ordenador, voz y preguntas frecuentes, leídas el 22 de diciembre de 2026.',
          '[Versiones de local-operator-ui](https://github.com/damianvtran/local-operator-ui/releases) — app de escritorio 0.80.3 y sus archivos de instalación, publicada el 22 de diciembre de 2026.',
          '[Repositorio local-operator](https://github.com/damianvtran/local-operator) — README, guía de seguridad, licencia MIT y motor de agentes 0.130.9, leídos el 22 de diciembre de 2026.',
          '[Política de privacidad](https://local-operator.com/privacy-policy) — recogida y uso compartido de datos, política con fecha del 24 de noviembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Open Interpreter](/es/power-local-llm/open-interpreter-review) — un agente de código en terminal para modelos abiertos, reescrito en Rust.',
          '[Reseña de Goose](/es/power-local-llm/goose-review) — un agente local-first con app de escritorio, CLI y API.',
          '[Reseña de OpenClaw](/es/power-local-llm/openclaw-review) — una pasarela de agentes que te alcanza mediante apps de mensajería.',
          '[Reseña de Hermes Agent](/es/power-local-llm/hermes-agent-review) — un agente autoalojable con memoria persistente y habilidades que él mismo escribe.',
          '[Reseña de OpenHands](/es/power-local-llm/openhands-review) — una plataforma autoalojada para agentes de programación autónomos.',
          '[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autoalojado que se ejecuta en Docker.',
          '[Reseña de Nanobot](/es/power-local-llm/nanobot-review) — un agente personal autoalojado con memoria persistente.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/local-operator-review-hero-fr.webp',
    title: 'Avis sur Local Operator : agent IA de bureau gratuit',
    seoTitle: 'Avis sur Local Operator : appli d’agents IA gratuite',
    intro:
      'Local Operator est une appli de bureau gratuite sous licence MIT, éditée par [Radient Inc.](https://radienthq.com), dans laquelle des agents IA, seuls ou en équipe, planifient une tâche puis écrivent et exécutent du code sur votre propre Mac, PC Windows ou Linux. Le modèle peut être un modèle Ollama local, vos propres clés d’API ou le Radient Pass hébergé de l’éditeur. Cet avis s’appuie sur le site et la documentation de l’éditeur, ses deux dépôts GitHub et sa politique de confidentialité, lus le 22 décembre 2026 ; PromptQuorum n’a pas testé l’appli en pratique.',
    metaDescription:
      'Avis sur Local Operator : agent IA gratuit (MIT) pour Mac, Windows et Linux. Ollama local ou modèles hébergés, confidentialité, version ; non testé.',
    twitterDescription:
      'Avis sur Local Operator : un agent de bureau gratuit et open source qui exécute du code sur votre ordinateur avec un modèle local ou hébergé. Ce que les sources confirment ou non.',
    audience:
      'Utilisateurs de Mac, Windows et Linux qui veulent un agent IA soumis à validation pour leurs propres fichiers et doivent savoir ce qui reste sur l’ordinateur, ce que voit le fournisseur du modèle et ce que les sources laissent ouvert.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Local Operator',
    targetKeywords: [
      'avis local operator',
      'local operator agent ia',
      'local operator ollama',
      'agent ia de bureau open source',
      'agent ia qui exécute du code sur votre ordinateur',
      'local operator radient',
      'local operator téléchargement',
    ],
    current_models_mentioned: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
    current_hardware_mentioned: ['Apple silicon', 'x86_64'],
    leadAnswerBlock:
      '**Local Operator (0.80.3) est une appli de bureau gratuite sous licence MIT dont les agents IA écrivent et exécutent du code sur votre ordinateur.** D’après la FAQ de l’éditeur, un modèle hébergé reçoit ce dont il a besoin, y compris les contenus de fichiers intégrés à la conversation.',
    quickAnswerTop: {
      fr: {
        question: 'Local Operator garde-t-il mes données sur mon ordinateur ?',
        answer:
          'Seulement avec un modèle local. D’après la FAQ de l’éditeur, un modèle hébergé reçoit les parties de la tâche dont il a besoin, y compris le contenu de fichiers qui fait partie de la conversation, tandis qu’un serveur de modèles local comme Ollama garde la conversation sur la machine. L’agent effectue aussi des recherches web par défaut, ce qui se désactive.',
        bullets: [
          'Vous demandez en langage courant ; d’après le README, les écritures, les commandes shell et les réveils planifiés demandent d’abord et montrent la commande exacte.',
          'D’après le site de l’éditeur, chaque étape laisse un reçu dans la conversation.',
          'Les agents peuvent travailler en équipe, selon un calendrier, depuis une appli de terminal ou via un relais web sur téléphone.',
          'Un assistant distinct pour piloter le bureau du Mac est facultatif et, d’après la documentation, exige macOS 14 ou plus récent.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu’est-ce que Local Operator ?', anchor: 'what-is-local-operator' },
      { label: 'Où l’obtenir', anchor: 'get-it' },
      { label: 'Prérequis', anchor: 'requirements' },
      { label: 'Premiers pas', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Contrôle du bureau Mac et voix', anchor: 'computer-use' },
      { label: 'Flux de données et confidentialité', anchor: 'privacy' },
      { label: 'À qui elle s’adresse', anchor: 'who-should-use' },
      { label: 'Ce que nous n’avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Local Operator est une appli de bureau gratuite et open source dans laquelle des agents IA écrivent et exécutent du code sur votre ordinateur, avec un modèle Ollama local, vos propres clés d’API ou le Radient Pass hébergé de l’éditeur.' },
          { type: 'plain-terms', text: 'Vous décrivez une tâche, par exemple trier un dossier de factures, l’appli propose un plan, demande avant d’écrire des fichiers ou d’exécuter des commandes, et le code s’exécute sur votre machine.' },
        ],
        items: [
          'Maintenance : l’appli de bureau (0.80.3) et le moteur d’agents (0.130.9) ont tous deux publié des versions le 22 décembre 2026, donc aucun avertissement de projet délaissé ne s’applique.',
          'Modèles : serveurs locaux comme Ollama, LM Studio, vLLM et llama.cpp, ou fournisseurs hébergés via vos clés, Radient Pass ou, d’après le README, la connexion à certains abonnements.',
          'Sécurité : d’après le README, les lectures s’exécutent seules, tandis que les écritures de fichiers, les commandes shell et les réveils planifiés demandent d’abord et montrent la commande exacte ; les confirmations peuvent passer en automatique.',
          'Coût : l’appli est gratuite et open source ; d’après le site, l’offre facultative Radient Team coûte 9,95 $ US par poste et par mois après 30 jours d’essai gratuit, et l’usage de modèles hébergés est facturé en plus.',
          'Éditeur : Radient Inc., les deux dépôts étant publiés sous licence MIT.',
        ],
        callouts: [
          { type: 'note', text: 'Cet avis s’appuie sur le site et la documentation de l’éditeur, ses dépôts GitHub et sa politique de confidentialité, lus le 22 décembre 2026. PromptQuorum n’a ni installé ni exécuté l’appli : la qualité des résultats et la vitesse ne sont donc pas évaluées.' },
        ],
      },
      overview: {
        id: 'what-is-local-operator',
        title: 'Qu’est-ce que Local Operator ?',
        content: [
          '**Local Operator est une appli d’agents open source éditée par Radient Inc. qui transforme une demande en langage courant en plan, puis exécute du vrai code sur votre ordinateur pour l’accomplir.** Elle comprend deux parties : l’appli de bureau du dépôt [local-operator-ui](https://github.com/damianvtran/local-operator-ui) et le moteur d’agents Python du dépôt [local-operator](https://github.com/damianvtran/local-operator), qui fonctionne aussi comme appli de terminal nommée `lop`.',
          'Le README la décrit comme un hub open source pour des organisations d’agents qui tournent sur votre propre machine : vous pouvez enregistrer des agents, les regrouper en équipes avec un responsable, planifier des réveils et reprendre des agents partagés depuis l’Agent Hub, propulsé par Radient. Le dépôt principal a été créé le 25 janvier 2025.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Local Operator se télécharge gratuitement pour macOS, Windows et Linux (x86_64) ; les installateurs sont hébergés sur GitHub Releases.**',
        ],
        columns: [ 'Option', 'Comment l’obtenir' ],
        rows: [
          { 'Option': 'macOS', 'Comment l’obtenir': '[GitHub Releases](https://github.com/damianvtran/local-operator-ui/releases/latest) : .dmg pour Apple silicon et Intel' },
          { 'Option': 'Windows', 'Comment l’obtenir': 'Même page : .exe pour x64, Arm64 ou combiné' },
          { 'Option': 'Linux (x86_64)', 'Comment l’obtenir': 'Même page : .AppImage, .deb, .rpm ; pas de build Arm64' },
          { 'Option': 'Terminal', 'Comment l’obtenir': '`npx local-operator-ui` (Node.js 22.13.1 ou plus récent)' },
          { 'Option': 'Site web', 'Comment l’obtenir': '[local-operator.com](https://local-operator.com)' },
          { 'Option': 'Politique de confidentialité', 'Comment l’obtenir': '[local-operator.com/privacy-policy](https://local-operator.com/privacy-policy)' },
          { 'Option': 'Code source', 'Comment l’obtenir': 'MIT : [moteur d’agents](https://github.com/damianvtran/local-operator) et [appli de bureau](https://github.com/damianvtran/local-operator-ui)' },
        ],
        note: 'Version lue : appli de bureau 0.80.3, publiée le 22 décembre 2026 d’après sa version GitHub, sur le moteur d’agents 0.130.9. La page de téléchargement du site indiquait la version 0.80.2 le même jour. D’après cette page, l’appli se met à jour seule depuis GitHub Releases.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**La page de téléchargement indique macOS 11 ou plus récent, Windows 10 ou plus récent et un Linux x86_64 récent, plus un modèle avec lequel dialoguer.** Aucun minimum de RAM ou de VRAM n’est indiqué.',
        ],
        columns: [ 'Élément', 'Ce que disent les sources' ],
        rows: [
          { 'Élément': 'macOS', 'Ce que disent les sources': 'macOS 11 (Big Sur) ou plus récent, Intel ou Apple silicon' },
          { 'Élément': 'Windows', 'Ce que disent les sources': 'Windows 10 ou plus récent, x64 ou Arm64' },
          { 'Élément': 'Linux', 'Ce que disent les sources': 'x86_64 uniquement, par exemple Ubuntu 18.04+, Debian 10+ ou Fedora 32+ ; les paquets .deb et .rpm installent des paquets Python 3.12 et l’AppImage attend Python 3.12' },
          { 'Élément': 'Premier lancement', 'Ce que disent les sources': 'L’appli installe son moteur : macOS utilise un Python fourni, Windows télécharge Python à la première ouverture, Linux utilise un Python 3.12 ou plus récent déjà installé' },
          { 'Élément': 'Contrôle du bureau Mac', 'Ce que disent les sources': 'Assistant facultatif ; d’après la documentation, macOS 14 ou plus récent et une autorisation d’accessibilité' },
          { 'Élément': 'Modèle', 'Ce que disent les sources': 'Un modèle Ollama local (gratuit, utilisable hors ligne), vos propres clés d’API ou un solde Radient Pass' },
        ],
        note: 'La mémoire nécessaire à un modèle local dépend du modèle choisi, pas de l’appli. D’après la page de téléchargement, l’appli réutilise un moteur déjà actif à l’adresse `http://localhost:1111`.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Les étapes suivent la page de téléchargement et la description du premier lancement par l’éditeur ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Installer l’appli',
            whyItMatters: 'Lancez l’installateur de votre système. D’après la page de téléchargement, l’appli macOS est signée avec un Apple Developer ID et notarisée par Apple, si bien que macOS peut demander une confirmation au premier lancement ; l’installateur Windows n’est pas encore signé avec un certificat reconnu par Windows, donc SmartScreen peut afficher un avertissement (Informations complémentaires, Exécuter quand même).',
          },
          {
            title: 'Laisser la configuration se faire',
            whyItMatters: 'Au premier lancement, l’appli installe son propre moteur, ce qui prend une à deux minutes, et ouvre directement un chat.',
          },
          {
            title: 'Connecter un modèle',
            whyItMatters: 'Choisissez Ollama, vos propres clés d’API ou Radient Pass ; vous pouvez changer par agent ou par conversation.',
          },
          {
            title: 'Demander une petite tâche',
            whyItMatters: 'D’après le site, la validation est activée par défaut : tout ce qui écrit un fichier ou exécute une commande montre la commande exacte et attend votre réponse avant de s’exécuter.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque élément ci-dessous provient du site de l’éditeur, de sa documentation ou du README du projet ; aucun n’a été testé de façon indépendante.**',
        ],
        items: [
          '**Planifier, valider, reçu.** D’après le README, les lectures s’exécutent seules, tandis que les écritures de fichiers, les commandes shell et les réveils planifiés demandent d’abord et montrent la commande exacte ; chaque appel d’outil laisse un reçu et les rôles ne peuvent pas étendre leurs propres droits. `/approvals auto` ou `--yolo` désactive les demandes.',
          '**Écrit ses propres outils.** Quand une tâche exige une capacité inexistante, l’agent écrit du code pour la fournir et montre chaque commande et sa sortie sous forme de reçu.',
          '**Équipes et sous-agents.** Les agents peuvent être regroupés en équipes avec un responsable et des sous-agents à rôles restreints qui s’exécutent en parallèle, chacun affichant sa durée, son contexte utilisé et son coût ; vos propres ordinateurs peuvent être appairés en maillage avec `lop network`.',
          '**Planification et mémoire.** Les tâches récurrentes s’exécutent en arrière-plan selon un calendrier, et un agent retient ce que vous lui apprenez pour les demandes suivantes.',
          '**Extras du bureau.** Un volet navigateur Chromium avec confirmation avant que l’agent agisse sur une page, et un canevas de fichiers qui ouvre Markdown, code, PDF, tableurs, images, audio et vidéo.',
          '**Autres accès.** Les serveurs MCP sont pris en charge. Outre l’appli de bureau, le README cite l’appli de terminal `lop`, les exécutions sans interface avec `lop exec`, un serveur d’API local avec `lop serve` et une extension Chrome.',
          '**Accès depuis le téléphone.** `lop mobile` démarre un relais web pour votre téléphone, joignable via Cloudflare Tunnel ou Tailscale ; le README décrit des applis natives iOS et Android comme en développement, et elles ne sont dans aucune boutique.',
        ],
        note: 'Le relais téléphone, l’extension Chrome et le maillage exigent une configuration supplémentaire que cet avis n’a pas examinée.',
      },
      computerUse: {
        id: 'computer-use',
        title: 'Contrôle du bureau Mac et voix',
        content: [
          '**D’après la documentation, un assistant facultatif nommé Local Operator Computer permet à l’agent de lire et de manipuler des applis natives du Mac ; il exige macOS 14 ou plus récent et se configure dans Réglages, Computer.** Les pages lues décrivent cette fonction pour macOS uniquement.',
        ],
        items: [
          '**Une autorisation système large.** La documentation indique que l’autorisation macOS est large : une fois accordée, les agents peuvent utiliser toute appli sauf celles que vous bloquez et quelques-unes toujours protégées, sans approbation macOS distincte par appli. Les invites de sécurité, les champs de mot de passe, les gestionnaires de mots de passe et Réglages Système sont toujours protégés.',
          '**Interruption.** D’après la documentation, bouger la souris ou appuyer sur une touche interrompt l’agent ; l’autorisation d’enregistrement de l’écran est facultative.',
          '**La dictée passe par un service cloud.** D’après la page voix de l’éditeur, même avec un modèle local, la transcription par lots envoie l’enregistrement complet, voix proches comprises, à ElevenLabs via Radient ou via votre propre clé ElevenLabs.',
          '**Voice Lock.** D’après la documentation, l’inscription avec « Ma voix uniquement » exige un compte Radient personnel et enregistre une empreinte vocale chiffrée ; Radient la supprime après 18 mois d’inactivité et vous pouvez choisir Supprimer le profil. La dictée ordinaire et « Premier locuteur » ne créent aucune empreinte vocale.',
        ],
        callouts: [
          { type: 'note', text: 'Le contrôle de l’ordinateur, la dictée et Voice Lock n’ont pas été testés ; leur comportement relève de la description de l’éditeur.' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**D’après la FAQ de l’éditeur, un modèle hébergé reçoit les parties de la tâche dont il a besoin, y compris le contenu de fichiers qui fait partie de la conversation ; avec un serveur de modèles local comme Ollama, la conversation reste sur votre machine.** La documentation ajoute qu’aucun cloud Local Operator ne conserve vos sessions et qu’aucun compte n’est à créer avant la première requête ; les services cloud de Radient sont distincts et facultatifs.',
          'D’après le guide de sécurité du dépôt, la recherche web est active par défaut et se désactive avec `lop search off` ; la récupération de pages web a son propre interrupteur. Par défaut, une commande exécutée par l’agent peut voir vos variables d’environnement.',
          'D’après la page de téléchargement, les réglages, les clés enregistrées et l’historique des conversations se trouvent dans `~/.local-operator`, et les fichiers créés par les agents vont dans `~/local-operator-home`.',
          'La politique de confidentialité de Radient Inc., en vigueur depuis le 24 novembre 2026, cite des données de compte comme le nom et l’e-mail en cas d’adhésion à la plateforme cloud, le contenu des utilisateurs dont les données traitées par des agents IA via ses services, des données d’appareil, d’usage et de journaux, ainsi que des cookies du site. Elle indique que, au sens de la CCPA/CPRA, elle n’a ni vendu ni partagé d’informations personnelles au cours des 12 mois précédents.',
        ],
        callouts: [
          { type: 'note', text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau de l’appli ni confirmé quelles données chaque réglage empêche.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle s’adresse',
        items: [
          '**Utilisateurs de bureau ayant des corvées de fichiers** comme trier, renommer ou résumer des documents, qui veulent un agent qui demande avant d’écrire.',
          '**Utilisateurs d’Ollama** qui cherchent une appli d’agents graphique pouvant fonctionner avec un modèle local.',
          '**Bricoleurs** qui apprécient un projet sous licence MIT, aux dépôts ouverts et aux versions fréquentes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse des tâches.** PromptQuorum n’a pas exécuté l’appli ; les exemples de l’éditeur, comme la tâche sur les factures, n’ont pas été reproduits.',
          '**Résultats avec des modèles locaux.** Les sources ne donnent ni modèle ni matériel minimal pour un travail d’agent utile, et les modèles locaux n’ont pas été essayés.',
          '**Les garde-fous.** D’après le site, un garde-fou intégré contrôle les commandes de suppression et refuse celle visant votre dossier personnel ou la configuration de l’appli ; la fiabilité de ce garde-fou et des demandes de confirmation n’a pas été testée.',
          '**Signature du code.** La page de téléchargement indique que l’installateur Windows n’est pas encore signé avec un certificat reconnu par Windows, alors que le README de l’appli de bureau décrit les builds Windows et macOS comme signés. Les deux sources divergent et aucun installateur n’a été vérifié.',
          '**Où vont les données.** La documentation indique qu’aucun cloud Local Operator ne conserve vos sessions, tandis que la politique de confidentialité cite des données que Radient peut collecter pour ses services facultatifs ; le trafic réseau n’a pas été inspecté, la frontière entre les deux relève donc de la description de l’éditeur.',
          '**Dérive des versions.** L’appli de bureau et le moteur d’agents ont tous deux publié des versions le 22 décembre 2026 : les fonctions peuvent changer entre votre téléchargement et cet avis.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          { 'Application': '[Open Interpreter](/fr/power-local-llm/open-interpreter-review)', 'Plateformes': 'Windows, macOS, Linux', 'Prix / licence': 'Gratuit / Apache 2.0', 'Différence clé': 'Agent de code en terminal pour modèles ouverts, réécrit en Rust ; installation et licence détaillées dans son propre test' },
          { 'Application': '[Agent Zero](/fr/power-local-llm/agent-zero-review)', 'Plateformes': 'Windows, macOS, Linux', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': 'Agent auto-hébergé exécuté dans Docker avec une interface web plutôt qu’un installateur natif' },
          { 'Application': '[Nanobot](/fr/power-local-llm/nanobot-review)', 'Plateformes': 'Windows, macOS, Linux', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': 'Agent personnel auto-hébergé avec mémoire persistante, outils MCP et intégrations d’applis de messagerie, utilisé via le web ou la ligne de commande' },
        ],
        note: 'Ce sont les avis PromptQuorum du même segment ; vérifiez le prix, la licence et les plateformes actuels sur le site de chaque appli.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Local Operator peut-il fonctionner entièrement hors ligne ?',
            a: 'D’après la documentation, oui avec un modèle local ; la recherche web et la récupération de pages web exigent une connexion. La recherche web est active par défaut ; désactivez-la si rien ne doit quitter la machine.',
          },
          {
            q: 'Local Operator exige-t-il un compte ?',
            a: 'D’après le site et la documentation, non : l’appli fonctionne sans compte sous licence MIT. Radient Pass, l’inscription à Voice Lock et l’offre Radient Team utilisent un compte Radient.',
          },
          {
            q: 'L’agent modifie-t-il des fichiers sans demander ?',
            a: 'Par défaut, il demande d’abord. D’après le site, tout ce qui écrit un fichier ou exécute une commande montre la commande exacte et attend une validation, et une conversation peut passer en Auto ; d’après le README, `--yolo` désactive aussi les validations.',
          },
          {
            q: 'Un modèle hébergé peut-il voir mes fichiers ?',
            a: 'Seulement ce qui fait partie de la conversation. D’après la FAQ de l’éditeur, un modèle hébergé reçoit les parties de la tâche dont il a besoin, y compris le contenu de fichiers qui fait partie de la conversation ; un serveur de modèles local garde la conversation sur la machine.',
          },
          {
            q: 'Pilote-t-il les applis de mon Mac ?',
            a: 'Seulement si vous configurez l’assistant facultatif Local Operator Computer, que la documentation décrit pour macOS 14 ou plus récent. D’après la documentation, une fois l’autorisation système accordée, les agents peuvent utiliser toute appli non bloquée ni toujours protégée.',
          },
          {
            q: 'Combien coûte l’offre Radient Team ?',
            a: 'D’après le site, 9,95 $ US par poste et par mois après 30 jours d’essai gratuit ; elle ajoute Team Bridge, la messagerie avec les agents de vos collègues, et un Agent Hub privé. L’appli est gratuite, vos propres agents communiquent entre eux sans frais, et les modèles hébergés sont facturés par le fournisseur ou via Radient Pass.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Local Operator est une façon, avec des versions fréquentes et une licence MIT, de faire tourner des agents qui écrivent du code sur votre propre ordinateur, avec une validation avant toute écriture de fichier ou commande par défaut et la possibilité d’utiliser un modèle Ollama local. En contrepartie, il n’a pas été testé ici, un modèle hébergé reçoit les parties de la tâche dont il a besoin, y compris le contenu de fichiers qui fait partie de la conversation, la page de téléchargement décrit l’installateur Windows comme non signé, et le projet publie si souvent que cet avis vieillira vite. Il convient aux utilisateurs de Mac, Windows et Linux qui veulent un agent graphique pour leurs propres fichiers et qui vérifieront la version, le réglage du modèle, celui de la recherche web et toute autorisation de contrôle du bureau Mac avant de lui confier des données sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Local Operator](https://local-operator.com) — page d’accueil, page de téléchargement, page voix, sections confidentialité et tarifs, lus le 22 décembre 2026.',
          '[Documentation de Local Operator](https://docs.local-operator.com) — pages sur le contrôle de l’ordinateur, la voix et la FAQ, lues le 22 décembre 2026.',
          '[Versions de local-operator-ui](https://github.com/damianvtran/local-operator-ui/releases) — appli de bureau 0.80.3 et ses fichiers d’installation, publiée le 22 décembre 2026.',
          '[Dépôt local-operator](https://github.com/damianvtran/local-operator) — README, guide de sécurité, licence MIT et moteur d’agents 0.130.9, lus le 22 décembre 2026.',
          '[Politique de confidentialité](https://local-operator.com/privacy-policy) — collecte et partage des données, politique datée du 24 novembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Open Interpreter](/fr/power-local-llm/open-interpreter-review) — un agent de code en terminal pour modèles ouverts, réécrit en Rust.',
          '[Avis sur Goose](/fr/power-local-llm/goose-review) — un agent local-first avec appli de bureau, CLI et API.',
          '[Avis sur OpenClaw](/fr/power-local-llm/openclaw-review) — une passerelle d’agents qui vous joint via des applis de messagerie.',
          '[Avis sur Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un agent auto-hébergeable avec mémoire persistante et compétences qu’il écrit lui-même.',
          '[Avis sur OpenHands](/fr/power-local-llm/openhands-review) — une plateforme auto-hébergée d’agents de programmation autonomes.',
          '[Avis sur Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent auto-hébergé qui s’exécute dans Docker.',
          '[Avis sur Nanobot](/fr/power-local-llm/nanobot-review) — un agent personnel auto-hébergé avec mémoire persistante.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/local-operator-review-hero-ja.webp',
    title: 'Local Operatorレビュー：自分のPCでコードを実行する無料AIエージェント',
    seoTitle: 'Local Operatorレビュー：無料AIエージェントアプリ',
    intro:
      'Local Operatorは、[Radient Inc.](https://radienthq.com)が提供する、MITライセンスの無料デスクトップアプリです。AIエージェントが単独またはチームでタスクを計画し、お使いのMac・Windows・Linux上でコードを書いて実行します。モデルにはローカルのOllamaモデル、自分のAPIキー、開発元のホスト型Radient Passを使えます。このレビューは、開発元のウェブサイトとドキュメント、2つのGitHubリポジトリ、プライバシーポリシーを2026年12月22日に読み取った内容に基づいており、PromptQuorumはアプリを実際には試していません。',
    metaDescription:
      'Local Operatorレビュー：Mac・Windows・Linux向けのMITライセンスの無料AIエージェント。ローカルのOllamaやホスト型モデル、プライバシー、版数を解説（未検証）。',
    twitterDescription:
      'Local Operatorレビュー：ローカルまたはホスト型モデルで自分のPC上のコードを実行する、無料のオープンソース・デスクトップエージェント。情報源が確認した点と未確認の点。',
    audience:
      '自分のファイルを承認制のAIエージェントに任せたいMac・Windows・Linuxユーザーで、PCに残るデータ、モデル提供元が見るデータ、情報源が未確認としている点を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Local Operator レビュー',
    targetKeywords: [
      'local operator レビュー',
      'local operator aiエージェント',
      'local operator ollama',
      'オープンソース デスクトップ aiエージェント',
      'pcでコードを実行するaiエージェント',
      'local operator radient',
      'local operator ダウンロード',
    ],
    current_models_mentioned: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
    current_hardware_mentioned: ['Apple silicon', 'x86_64'],
    leadAnswerBlock:
      '**Local Operator（デスクトップアプリ0.80.3、2026年12月22日）は、AIエージェントが自分のPC上でコードを書いて実行する、MITライセンスの無料デスクトップアプリです。** 開発元のFAQによると、ホスト型モデルは、会話の一部となったファイルの内容を含め、作業に必要な部分を受け取ります。',
    quickAnswerTop: {
      ja: {
        question: 'Local Operatorはデータを自分のPCに留めますか？',
        answer:
          'ローカルモデルを使う場合のみです。開発元のFAQによると、ホスト型モデルは、会話の一部となったファイルの内容を含め、作業に必要な部分を受け取り、Ollamaなどのローカルモデルサーバーなら会話はPC内に留まります。エージェントは既定でウェブ検索も行いますが、オフにできます。',
        bullets: [
          '普通の言葉で依頼すると、READMEによれば、書き込み、シェルコマンド、スケジュールされた起動は事前に確認を求め、正確なコマンドを示します。',
          '開発元のサイトによると、各ステップは会話にレシートとして残ります。',
          'エージェントはチーム、スケジュール、ターミナルアプリ、スマートフォン向けウェブリレーで動かせます。',
          'Macのデスクトップ操作用の別ヘルパーは任意で、ドキュメントによればmacOS 14以降が必要です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Local Operatorとは', anchor: 'what-is-local-operator' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '始め方', anchor: 'getting-started' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: 'Macのデスクトップ操作と音声', anchor: 'computer-use' },
      { label: 'データの流れとプライバシー', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替ツール', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Local Operatorは、AIエージェントが自分のPC上でコードを書いて実行する無料のオープンソース・デスクトップアプリで、ローカルのOllamaモデル、自分のAPIキー、開発元のホスト型Radient Passを使えます。' },
          { type: 'plain-terms', text: '請求書フォルダの整理などの作業を伝えると、アプリが計画を示し、ファイルの書き込みやコマンドの実行の前に確認を求め、コードが自分のPC上で動きます。' },
        ],
        items: [
          'メンテナンス：デスクトップアプリ（0.80.3）とエージェント実行基盤（0.130.9）はどちらも2026年12月22日にリリースされており、更新停止の警告は該当しません。',
          'モデル：Ollama、LM Studio、vLLM、llama.cppなどのローカルサーバー、または自分のキー、Radient Pass、READMEによれば一部のサブスクリプションのログインで使うホスト型プロバイダー。',
          '安全性：READMEによると、読み取りは自動で実行され、ファイルの書き込み、シェルコマンド、スケジュールされた起動は事前に正確なコマンドを示して確認を求めます。確認は自動に切り替えられます。',
          '費用：アプリは無料のオープンソースです。サイトによると、任意のRadient Teamプランは1席あたり月額9.95米ドルで、最初の30日間は無料です。ホスト型モデルの利用料は別に請求されます。',
          '開発元：Radient Inc.で、2つのリポジトリはどちらもMITライセンスで公開されています。',
        ],
        callouts: [
          { type: 'note', text: 'このレビューは、開発元のウェブサイトとドキュメント、GitHubリポジトリ、プライバシーポリシーを2026年12月22日に読み取った内容に基づいています。PromptQuorumはアプリをインストールも実行もしていないため、タスクの品質や速度は評価していません。' },
        ],
      },
      overview: {
        id: 'what-is-local-operator',
        title: 'Local Operatorとは',
        content: [
          '**Local OperatorはRadient Inc.が提供するオープンソースのエージェントアプリで、普通の言葉の依頼を計画に変え、実際のコードを自分のPC上で実行して実現します。** 構成は2つで、リポジトリ[local-operator-ui](https://github.com/damianvtran/local-operator-ui)のデスクトップアプリと、[local-operator](https://github.com/damianvtran/local-operator)のPython製エージェント実行基盤です。後者は`lop`というターミナルアプリとしても動きます。',
          'READMEは、これを自分のマシン上で動くエージェントの組織のためのオープンソースのハブと説明しています。エージェントを保存し、マネージャー付きのチームにまとめ、起動をスケジュールし、Radientが提供するAgent Hubから共有エージェントを取り込めます。コアのリポジトリは2025年1月25日に作成されました。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Local OperatorはmacOS、Windows、Linux（x86_64）向けに無料でダウンロードでき、インストーラーはGitHub Releasesで配布されています。**',
        ],
        columns: [ '項目', '入手方法' ],
        rows: [
          { '項目': 'macOS', '入手方法': '[GitHub Releases](https://github.com/damianvtran/local-operator-ui/releases/latest)：Apple silicon・Intel用の.dmg' },
          { '項目': 'Windows', '入手方法': '同じページ：x64、Arm64、統合版の.exe' },
          { '項目': 'Linux（x86_64）', '入手方法': '同じページ：.AppImage、.deb、.rpm（Arm64版なし）' },
          { '項目': 'ターミナル', '入手方法': '`npx local-operator-ui`（Node.js 22.13.1以降）' },
          { '項目': 'ウェブサイト', '入手方法': '[local-operator.com](https://local-operator.com)' },
          { '項目': 'プライバシーポリシー', '入手方法': '[local-operator.com/privacy-policy](https://local-operator.com/privacy-policy)' },
          { '項目': 'ソースコード', '入手方法': 'MIT：[実行基盤](https://github.com/damianvtran/local-operator)と[デスクトップアプリ](https://github.com/damianvtran/local-operator-ui)' },
        ],
        note: '読み取った版：デスクトップアプリ0.80.3（GitHubのリリースによると2026年12月22日公開）、エージェント実行基盤は0.130.9です。サイトのダウンロードページには同日付で0.80.2が掲載されていました。ダウンロードページによると、アプリはGitHub Releasesから自動更新されます。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**ダウンロードページはmacOS 11以降、Windows 10以降、最近のx86_64 Linux、および対話相手のモデルを挙げています。** RAMやVRAMの最低要件は記載されていません。',
        ],
        columns: [ '項目', '情報源の記載' ],
        rows: [
          { '項目': 'macOS', '情報源の記載': 'macOS 11（Big Sur）以降、IntelまたはApple silicon' },
          { '項目': 'Windows', '情報源の記載': 'Windows 10以降、x64またはArm64' },
          { '項目': 'Linux', '情報源の記載': 'x86_64のみ。例：Ubuntu 18.04以降、Debian 10以降、Fedora 32以降。.debと.rpmはPython 3.12のパッケージを導入し、AppImageはPython 3.12を前提とします' },
          { '項目': '初回起動', '情報源の記載': 'アプリが独自のバックエンドを導入します。macOSは同梱のPython、Windowsは初回起動時にPythonをダウンロード、Linuxは導入済みのPython 3.12以降を使います' },
          { '項目': 'Macのデスクトップ操作', '情報源の記載': '任意のヘルパー。ドキュメントによればmacOS 14以降とアクセシビリティの許可が必要' },
          { '項目': 'モデル', '情報源の記載': 'ローカルのOllamaモデル（無料、オフライン可）、自分のAPIキー、またはRadient Passの残高' },
        ],
        note: 'ローカルモデルに必要なメモリはアプリではなく、選ぶモデルによって決まります。ダウンロードページによると、アプリは`http://localhost:1111`で既に動いているバックエンドを再利用します。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
          '**手順は開発元のダウンロードページと初回起動の説明に沿ったもので、PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'アプリをインストールする',
            whyItMatters: 'お使いのシステム用のインストーラーを実行します。ダウンロードページによると、macOS版はApple Developer IDで署名されAppleの公証を受けているため、初回起動時にmacOSが確認を求めることがあります。Windows版インストーラーはWindowsが認識する証明書でまだ署名されておらず、SmartScreenの警告（詳細情報、実行）が出ることがあります。',
          },
          {
            title: 'セットアップを待つ',
            whyItMatters: '初回起動時にアプリが独自のバックエンドを導入します。1〜2分かかり、そのままチャット画面が開きます。',
          },
          {
            title: 'モデルを接続する',
            whyItMatters: 'Ollama、自分のAPIキー、Radient Passから選びます。エージェントごと、または会話ごとに切り替えられます。',
          },
          {
            title: '小さな依頼から始める',
            whyItMatters: 'サイトによると、承認は既定でオンです。ファイルを書き込む、またはコマンドを実行する操作は、正確なコマンドを示し、実行前にあなたの返事を待ちます。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて開発元のウェブサイト、ドキュメント、プロジェクトのREADMEに基づくもので、独自のテストは行っていません。**',
        ],
        items: [
          '**計画、承認、レシート。** READMEによると、読み取りは自動で実行され、ファイルの書き込み、シェルコマンド、スケジュールされた起動は事前に確認を求めて正確なコマンドを示します。ツール呼び出しごとにレシートが残り、ロールは自分の権限を拡大できません。`/approvals auto`または`--yolo`で確認をオフにできます。',
          '**自分でツールを書く。** 必要な機能がない場合、エージェントがそのためのコードを書き、各コマンドとその出力をレシートとして示します。',
          '**チームとサブエージェント。** エージェントをマネージャーと役割を制限したサブエージェントのチームにまとめ、並列に動かせます。各サブエージェントは経過時間、コンテキスト使用量、コストを表示します。自分のコンピューター同士は`lop network`でメッシュとして接続できます。',
          '**スケジュールと記憶。** 繰り返しのタスクはスケジュールに従ってバックグラウンドで動き、エージェントは教えたことを覚えて以後の依頼に使います。',
          '**デスクトップの追加機能。** エージェントがページを操作する前に承認を求めるChromiumブラウザーペインと、Markdown、コード、PDF、表計算、画像、音声、動画を開けるファイルキャンバスです。',
          '**そのほかの入口。** MCPサーバーに対応しています。デスクトップアプリのほか、READMEは`lop`ターミナルアプリ、`lop exec`によるヘッドレス実行、`lop serve`によるローカルAPIサーバー、Chrome拡張機能を挙げています。',
          '**スマートフォンからの利用。** `lop mobile`がスマートフォン向けのウェブリレーを起動し、Cloudflare TunnelまたはTailscale経由で接続できます。READMEはネイティブのiOS・Androidアプリを開発中と説明しており、どのストアにもありません。',
        ],
        note: 'スマートフォン用リレー、Chrome拡張機能、メッシュには追加の設定が必要で、このレビューでは確認していません。',
      },
      computerUse: {
        id: 'computer-use',
        title: 'Macのデスクトップ操作と音声',
        content: [
          '**ドキュメントによると、Local Operator Computerという任意のヘルパーにより、エージェントがMacのネイティブアプリを読み取り・操作できます。macOS 14以降が必要で、設定のComputerから設定します。** 読み取ったページは、この機能をmacOS向けとしてのみ説明しています。',
        ],
        items: [
          '**範囲の広いシステム許可。** ドキュメントによると、macOSの許可は範囲が広く、一度付与すると、ブロックしたアプリと常に保護される一部のアプリを除くすべてのアプリを、アプリごとのmacOSの承認なしにエージェントが使えます。セキュリティの確認画面、パスワード欄、パスワードマネージャー、システム設定は常に保護されます。',
          '**中断。** ドキュメントによると、マウスを動かすかキーを押すとエージェントが中断されます。画面収録の許可は任意です。',
          '**音声入力はクラウドサービスを使う。** 開発元の音声ページによると、ローカルモデルを使っていても、一括文字起こしでは周囲の声を含む録音全体が、RadientまたはあなたのElevenLabsキーを通じてElevenLabsに送られます。',
          '**Voice Lock。** ドキュメントによると、「自分の声のみ」での登録には個人のRadientアカウントが必要で、暗号化された声紋が保存されます。Radientは18か月間使われないと削除し、「プロファイルを削除」も選べます。通常の音声入力と「最初の話者」では声紋は作られません。',
        ],
        callouts: [
          { type: 'note', text: 'コンピューター操作、音声入力、Voice Lockはテストしておらず、その動作は開発元の説明です。' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元のFAQによると、ホスト型モデルは、会話の一部となったファイルの内容を含め、作業に必要な部分を受け取ります。Ollamaなどのローカルのモデルサーバーなら、会話は自分のマシンに留まります。** ドキュメントは、セッションを保管するLocal Operatorのクラウドはなく、最初のプロンプトの前にアカウントを作る必要もないと補足しています。Radientのクラウドサービスは別で、任意です。',
          'リポジトリのセーフティガイドによると、ウェブ検索は既定でオンで、`lop search off`でオフにできます。ウェブページの取得には別のスイッチがあります。既定では、エージェントが実行するコマンドは環境変数を参照できます。',
          'ダウンロードページによると、設定、保存されたキー、会話履歴は`~/.local-operator`にあり、エージェントが作成したファイルは`~/local-operator-home`に置かれます。',
          'Radient Inc.のプライバシーポリシー（2026年11月24日施行）は、クラウドプラットフォームを選んだ場合の氏名やメールアドレスなどのアカウント情報、サービスを通じてAIエージェントが処理するデータを含むユーザーコンテンツ、デバイス・利用・ログのデータ、ウェブサイトのCookieを挙げています。直近12か月に、CCPA/CPRAで定義される個人情報の販売・共有は行っていないとも記しています。',
        ],
        callouts: [
          { type: 'note', text: 'これらは開発元の表明であり、監査結果ではありません。PromptQuorumはアプリのネットワーク通信を調べておらず、各設定がどのデータを止めるかも確認していません。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**ファイル整理などの作業があるデスクトップユーザー**：書類の仕分け、名前の変更、要約などを、書き込み前に確認してくれるエージェントに任せたい方。',
          '**Ollamaユーザー**：ローカルモデルで動かせるGUIのエージェントアプリを探している方。',
          '**試すのが好きな方**：MITライセンスで、リポジトリが公開され、リリースも頻繁なプロジェクトを重視する方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**タスクの品質と速度。** PromptQuorumはアプリを実行しておらず、請求書の例など開発元のデモは再現していません。',
          '**ローカルモデルでの結果。** 実用的なエージェント作業に必要な最低限のモデルやハードウェアは情報源にはなく、ローカルモデルも試していません。',
          '**安全機構。** サイトによると、組み込みの安全機構が削除コマンドを確認し、ホームフォルダーやアプリの設定を対象とするものは拒否します。この機構や承認の確認がどれだけ確実に働くかはテストしていません。',
          '**コード署名。** ダウンロードページはWindows版インストーラーがWindowsの認識する証明書でまだ署名されていないとしていますが、デスクトップアプリのREADMEはWindows版とmacOS版を署名済みと説明しています。2つの情報源は食い違っており、インストーラーは確認していません。',
          '**データの行き先。** ドキュメントはセッションを保管するLocal Operatorのクラウドはないとしていますが、プライバシーポリシーはRadientが任意のサービスのために収集しうるデータを挙げています。ネットワーク通信は調べておらず、両者の境界は開発元の説明です。',
          '**版のずれ。** デスクトップアプリとエージェント実行基盤はどちらも2026年12月22日にリリースされており、ダウンロード時点とこのレビューの間で機能が変わる可能性があります。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[Open Interpreter](/ja/power-local-llm/open-interpreter-review)', '対応プラットフォーム': 'Windows、macOS、Linux', '価格／ライセンス': '無料／Apache 2.0', '主な違い': 'オープンモデル向けのターミナル型コーディングエージェントで、Rustで書き直された。導入方法とライセンスは専用レビューを参照' },
          { 'アプリ': '[Agent Zero](/ja/power-local-llm/agent-zero-review)', '対応プラットフォーム': 'Windows、macOS、Linux', '価格／ライセンス': '無料／MIT', '主な違い': 'Docker上で動くセルフホスト型のエージェントで、ネイティブのインストーラーではなくウェブ画面を使う' },
          { 'アプリ': '[Nanobot](/ja/power-local-llm/nanobot-review)', '対応プラットフォーム': 'Windows、macOS、Linux', '価格／ライセンス': '無料／MIT', '主な違い': '永続メモリ、MCPツール、チャットアプリ連携を備えたセルフホスト型の個人用エージェント。ウェブまたはコマンドラインで使う' },
        ],
        note: '同じセグメントのPromptQuorumのレビューです。各アプリの現在の価格、ライセンス、対応プラットフォームは公式サイトで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Local Operatorは完全にオフラインで動きますか？',
            a: 'ドキュメントによると、ローカルモデルなら動きます。ウェブ検索とウェブページの取得には接続が必要です。ウェブ検索は既定でオンなので、何も外に出したくない場合はオフにしてください。',
          },
          {
            q: 'Local Operatorにはアカウントが必要ですか？',
            a: 'サイトとドキュメントによると不要です。アプリはMITライセンスでアカウントなしで動きます。Radient Pass、Voice Lockの登録、Radient Teamプランには、Radientのアカウントが使われます。',
          },
          {
            q: 'エージェントは確認なしにファイルを変更しますか？',
            a: '既定では先に確認します。サイトによると、ファイルを書き込む、またはコマンドを実行する操作は正確なコマンドを示して承認を待ち、会話をAutoに切り替えることもできます。READMEによると、`--yolo`でも承認をオフにできます。',
          },
          {
            q: 'ホスト型モデルは自分のファイルを見られますか？',
            a: '会話の一部になった内容だけです。開発元のFAQによると、ホスト型モデルは、会話の一部となったファイルの内容を含め、作業に必要な部分を受け取ります。ローカルのモデルサーバーなら会話はPC内に留まります。',
          },
          {
            q: 'Macのアプリを操作しますか？',
            a: '任意のLocal Operator Computerヘルパーを設定した場合のみです。ドキュメントはこれをmacOS 14以降向けと説明しています。ドキュメントによると、システムの許可を付与すると、ブロックされておらず常時保護の対象でもないアプリをエージェントが使えます。',
          },
          {
            q: 'Radient Teamプランの料金は？',
            a: 'サイトによると、1席あたり月額9.95米ドルで、最初の30日間は無料です。同僚のエージェントとのメッセージ機能であるTeam Bridgeと、非公開のAgent Hubが加わります。アプリは無料で、自分のエージェント同士の連絡は無料です。ホスト型モデルはプロバイダー、またはRadient Passで請求されます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'Local Operatorは、リリースが頻繁でMITライセンスのもと、コードを書くエージェントを自分のPC上で動かせるツールです。既定ではファイルの書き込みやコマンドの実行の前に承認があり、ローカルのOllamaモデルも使えます。一方で、ここでは未検証であること、ホスト型モデルは、会話の一部となったファイルの内容を含め、作業に必要な部分を受け取ること、ダウンロードページがWindows版インストーラーを未署名と説明していること、そしてリリースが頻繁なためこのレビューがすぐ古くなることが欠点です。自分のファイルに使えるGUIのエージェントを求めるMac、Windows、Linuxユーザーに向いており、機密性の高い作業を任せる前にバージョン、モデル設定、ウェブ検索設定、Macのデスクトップ操作の許可を確認する方に適しています。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Local Operatorのウェブサイト](https://local-operator.com) — ホーム、ダウンロードページ、音声ページ、プライバシーと料金のセクション。2026年12月22日に読み取りました。',
          '[Local Operatorのドキュメント](https://docs.local-operator.com) — コンピューター操作、音声、FAQのページ。2026年12月22日に読み取りました。',
          '[local-operator-uiのリリース](https://github.com/damianvtran/local-operator-ui/releases) — デスクトップアプリ0.80.3とそのインストールファイル。2026年12月22日公開。',
          '[local-operatorリポジトリ](https://github.com/damianvtran/local-operator) — README、セーフティガイド、MITライセンス、エージェント実行基盤0.130.9。2026年12月22日に読み取りました。',
          '[プライバシーポリシー](https://local-operator.com/privacy-policy) — データの収集と共有。2026年11月24日付のポリシー。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Open Interpreterレビュー](/ja/power-local-llm/open-interpreter-review) — オープンモデル向けのターミナル型コーディングエージェントで、Rustで書き直されました。',
          '[Gooseレビュー](/ja/power-local-llm/goose-review) — デスクトップアプリ、CLI、APIを備えたローカルファーストのエージェント。',
          '[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — メッセージングアプリ経由で連絡してくるエージェントゲートウェイ。',
          '[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review) — 永続メモリと自作スキルを持つ、セルフホスト可能なエージェント。',
          '[OpenHandsレビュー](/ja/power-local-llm/openhands-review) — 自律型コーディングエージェント向けのセルフホスト型プラットフォーム。',
          '[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — Dockerで動くセルフホスト型のエージェント。',
          '[Nanobotレビュー](/ja/power-local-llm/nanobot-review) — 永続メモリを持つセルフホスト型の個人用エージェント。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/local-operator-review-hero-pt.webp',
    title: 'Análise do Local Operator: agente de IA de desktop gratuito',
    seoTitle: 'Análise do Local Operator: app de agentes de IA grátis',
    intro:
      'O Local Operator é um app de desktop gratuito, com licença MIT, da [Radient Inc.](https://radienthq.com), em que agentes de IA, sozinhos ou em equipe, planejam uma tarefa e depois escrevem e executam código no seu próprio Mac, Windows ou Linux. O modelo pode ser um modelo local do Ollama, suas próprias chaves de API ou o Radient Pass hospedado do fabricante. Esta análise se baseia no site e na documentação do fabricante, nos seus dois repositórios do GitHub e na política de privacidade, lidos em 22 de dezembro de 2026; a PromptQuorum não testou o app na prática.',
    metaDescription:
      'Análise do Local Operator: agente de IA gratuito (MIT) para Mac, Windows e Linux. Ollama local ou modelos hospedados, privacidade e versão; sem teste.',
    twitterDescription:
      'Análise do Local Operator: um agente de desktop gratuito e de código aberto que executa código no seu computador com modelo local ou hospedado. O que as fontes confirmam e o que não.',
    audience:
      'Usuários de Mac, Windows e Linux que querem um agente de IA com aprovação prévia para os próprios arquivos e precisam saber o que fica no computador, o que o provedor do modelo vê e o que as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Local Operator',
    targetKeywords: [
      'análise local operator',
      'local operator agente de ia',
      'local operator ollama',
      'agente de ia de desktop de código aberto',
      'agente de ia que executa código no seu computador',
      'local operator radient',
      'baixar local operator',
    ],
    current_models_mentioned: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
    current_hardware_mentioned: ['Apple silicon', 'x86_64'],
    leadAnswerBlock:
      '**O Local Operator (versão 0.80.3) é um app de desktop gratuito, com licença MIT, cujos agentes de IA escrevem e executam código no seu computador.** Segundo o FAQ do fabricante, um modelo hospedado recebe o que precisa da tarefa, incluindo o conteúdo de arquivos que entra na conversa.',
    quickAnswerTop: {
      pt: {
        question: 'O Local Operator mantém meus dados no meu computador?',
        answer:
          'Só com um modelo local. Segundo o FAQ do fabricante, um modelo hospedado recebe as partes da tarefa de que precisa, incluindo o conteúdo de arquivos que passa a fazer parte da conversa, enquanto um servidor de modelos local como o Ollama mantém a conversa na máquina. O agente também pesquisa na web por padrão, o que pode ser desativado.',
        bullets: [
          'Você pede em linguagem comum; segundo o README, gravações, comandos de shell e despertares agendados perguntam antes e mostram o comando exato.',
          'Segundo o site do fabricante, cada passo deixa um recibo na conversa.',
          'Agentes podem trabalhar em equipes, em horários agendados, por um app de terminal ou por um relé web no celular.',
          'Um auxiliar separado para controlar a área de trabalho do Mac é opcional e, segundo a documentação, exige macOS 14 ou mais recente.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Local Operator?', anchor: 'what-is-local-operator' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Controle da área de trabalho do Mac e voz', anchor: 'computer-use' },
      { label: 'Fluxo de dados e privacidade', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'O Local Operator é um app de desktop gratuito e de código aberto em que agentes de IA escrevem e executam código no seu computador, com um modelo local do Ollama, suas próprias chaves de API ou o Radient Pass hospedado do fabricante.' },
          { type: 'plain-terms', text: 'Você descreve um trabalho, como organizar uma pasta de notas fiscais, o app propõe um plano, pergunta antes de gravar arquivos ou executar comandos, e o código roda na sua máquina.' },
        ],
        items: [
          'Manutenção: o app de desktop (0.80.3) e o motor de agentes (0.130.9) lançaram versões em 22 de dezembro de 2026, então nenhum aviso de projeto abandonado se aplica.',
          'Modelos: servidores locais como Ollama, LM Studio, vLLM e llama.cpp, ou provedores hospedados com suas chaves, o Radient Pass ou, segundo o README, o login de algumas assinaturas.',
          'Segurança: segundo o README, as leituras rodam sozinhas, enquanto gravações de arquivos, comandos de shell e despertares agendados perguntam antes e mostram o comando exato; as confirmações podem passar para automático.',
          'Custo: o app é gratuito e de código aberto; segundo o site, o plano opcional Radient Team custa US$ 9,95 por assento ao mês após 30 dias de teste grátis, e o uso de modelos hospedados é cobrado à parte.',
          'Fabricante: Radient Inc., com os dois repositórios publicados sob a licença MIT.',
        ],
        callouts: [
          { type: 'note', text: 'Esta análise se baseia no site e na documentação do fabricante, nos repositórios do GitHub e na política de privacidade, lidos em 22 de dezembro de 2026. A PromptQuorum não instalou nem executou o app, então a qualidade das tarefas e a velocidade não foram avaliadas.' },
        ],
      },
      overview: {
        id: 'what-is-local-operator',
        title: 'O que é o Local Operator?',
        content: [
          '**O Local Operator é um app de agentes de código aberto da Radient Inc. que transforma um pedido em linguagem comum em um plano e depois executa código de verdade no seu computador para cumpri-lo.** Ele tem duas partes: o app de desktop do repositório [local-operator-ui](https://github.com/damianvtran/local-operator-ui) e o motor de agentes em Python de [local-operator](https://github.com/damianvtran/local-operator), que também roda como app de terminal chamado `lop`.',
          'O README o descreve como um hub de código aberto para organizações de agentes que rodam na sua própria máquina: você pode salvar agentes, agrupá-los em equipes com um gerente, agendar despertares e puxar agentes compartilhados do Agent Hub, que é da Radient. O repositório principal foi criado em 25 de janeiro de 2025.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Local Operator é um download gratuito para macOS, Windows e Linux (x86_64); os instaladores ficam no GitHub Releases.**',
        ],
        columns: [ 'Opção', 'Onde obter' ],
        rows: [
          { 'Opção': 'macOS', 'Onde obter': '[GitHub Releases](https://github.com/damianvtran/local-operator-ui/releases/latest): .dmg para Apple silicon e Intel' },
          { 'Opção': 'Windows', 'Onde obter': 'Mesma página: .exe para x64, Arm64 ou combinado' },
          { 'Opção': 'Linux (x86_64)', 'Onde obter': 'Mesma página: .AppImage, .deb, .rpm; sem build Arm64' },
          { 'Opção': 'Terminal', 'Onde obter': '`npx local-operator-ui` (Node.js 22.13.1 ou mais recente)' },
          { 'Opção': 'Site', 'Onde obter': '[local-operator.com](https://local-operator.com)' },
          { 'Opção': 'Política de privacidade', 'Onde obter': '[local-operator.com/privacy-policy](https://local-operator.com/privacy-policy)' },
          { 'Opção': 'Código-fonte', 'Onde obter': 'MIT: [motor de agentes](https://github.com/damianvtran/local-operator) e [app de desktop](https://github.com/damianvtran/local-operator-ui)' },
        ],
        note: 'Versão lida: app de desktop 0.80.3, lançado em 22 de dezembro de 2026 segundo seu release no GitHub, sobre o motor de agentes 0.130.9. A página de download do site indicava a versão 0.80.2 no mesmo dia. Segundo essa página, o app se atualiza sozinho pelo GitHub Releases.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**A página de download indica macOS 11 ou mais recente, Windows 10 ou mais recente e um Linux x86_64 recente, além de um modelo para conversar.** Ela não informa mínimo de RAM nem de VRAM.',
        ],
        columns: [ 'Item', 'O que dizem as fontes' ],
        rows: [
          { 'Item': 'macOS', 'O que dizem as fontes': 'macOS 11 (Big Sur) ou mais recente, Intel ou Apple silicon' },
          { 'Item': 'Windows', 'O que dizem as fontes': 'Windows 10 ou mais recente, x64 ou Arm64' },
          { 'Item': 'Linux', 'O que dizem as fontes': 'Somente x86_64, por exemplo Ubuntu 18.04+, Debian 10+ ou Fedora 32+; os pacotes .deb e .rpm instalam pacotes do Python 3.12 e o AppImage espera o Python 3.12' },
          { 'Item': 'Primeira execução', 'O que dizem as fontes': 'O app instala seu backend: o macOS usa um Python incluído, o Windows baixa o Python na primeira abertura e o Linux usa um Python 3.12 ou mais recente já instalado' },
          { 'Item': 'Controle da área de trabalho do Mac', 'O que dizem as fontes': 'Auxiliar opcional; segundo a documentação, exige macOS 14 ou mais recente e uma permissão de Acessibilidade' },
          { 'Item': 'Modelo', 'O que dizem as fontes': 'Um modelo local do Ollama (gratuito, funciona offline), suas próprias chaves de API ou um saldo do Radient Pass' },
        ],
        note: 'A memória que um modelo local exige depende do modelo escolhido, não do app. Segundo a página de download, o app reaproveita um backend que já esteja rodando em `http://localhost:1111`.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**Os passos seguem a página de download e a descrição da primeira execução do fabricante; a PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Instale o app',
            whyItMatters: 'Execute o instalador do seu sistema. Segundo a página de download, o app do macOS é assinado com um Apple Developer ID e notarizado pela Apple, então o macOS pode pedir confirmação na primeira abertura; o instalador do Windows ainda não é assinado com um certificado que o Windows reconheça, então o SmartScreen pode exibir um aviso (Mais informações, Executar assim mesmo).',
          },
          {
            title: 'Deixe configurar',
            whyItMatters: 'Na primeira execução, o app instala seu próprio backend, o que leva um ou dois minutos, e abre direto um chat.',
          },
          {
            title: 'Conecte um modelo',
            whyItMatters: 'Escolha Ollama, suas próprias chaves de API ou o Radient Pass; dá para trocar por agente ou por conversa.',
          },
          {
            title: 'Peça algo pequeno',
            whyItMatters: 'Segundo o site, a aprovação vem ativada por padrão: tudo que grava um arquivo ou executa um comando mostra o comando exato e espera você antes de rodar.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site do fabricante, da documentação ou do README do projeto; nenhum foi testado de forma independente.**',
        ],
        items: [
          '**Planejar, aprovar, recibo.** Segundo o README, as leituras rodam sozinhas, enquanto gravações de arquivos, comandos de shell e despertares agendados perguntam antes e mostram o comando exato; cada chamada de ferramenta deixa um recibo e os papéis não podem ampliar as próprias permissões. `/approvals auto` ou `--yolo` desliga as perguntas.',
          '**Escreve as próprias ferramentas.** Quando uma tarefa exige uma capacidade que não existe, o agente escreve código para fornecê-la e mostra cada comando e sua saída como recibo.',
          '**Equipes e subagentes.** Os agentes podem ser agrupados em equipes com um gerente e subagentes de papéis restritos que rodam em paralelo, cada um mostrando seu tempo, uso de contexto e custo; computadores seus podem ser pareados numa malha com `lop network`.',
          '**Agendamentos e memória.** Tarefas recorrentes rodam em segundo plano num calendário, e um agente guarda o que você ensina para pedidos futuros.',
          '**Extras de desktop.** Um painel de navegador Chromium com confirmação antes de o agente agir numa página, e uma tela de arquivos que abre Markdown, código, PDFs, planilhas, imagens, áudio e vídeo.',
          '**Outras formas de acesso.** Há suporte a servidores MCP. Além do app de desktop, o README cita o app de terminal `lop`, execuções sem interface com `lop exec`, um servidor de API local com `lop serve` e uma extensão do Chrome.',
          '**Acesso pelo celular.** `lop mobile` inicia um relé web para o seu celular, acessível por Cloudflare Tunnel ou Tailscale; o README descreve apps nativos de iOS e Android como em desenvolvimento, e eles não estão em nenhuma loja.',
        ],
        note: 'O relé do celular, a extensão do Chrome e a malha exigem configuração extra que esta análise não examinou.',
      },
      computerUse: {
        id: 'computer-use',
        title: 'Controle da área de trabalho do Mac e voz',
        content: [
          '**Segundo a documentação, um auxiliar opcional chamado Local Operator Computer permite que o agente leia e opere apps nativos do Mac; ele exige macOS 14 ou mais recente e é configurado em Ajustes, Computer.** As páginas lidas descrevem esse recurso apenas para macOS.',
        ],
        items: [
          '**Uma permissão de sistema ampla.** A documentação diz que a permissão do macOS é ampla: depois de concedida, os agentes podem usar qualquer app, exceto os que você bloquear e alguns sempre protegidos, sem aprovação adicional do macOS por app. Avisos de segurança, campos de senha, gerenciadores de senhas e Ajustes do Sistema são sempre protegidos.',
          '**Interrupção.** Segundo a documentação, mover o mouse ou pressionar uma tecla interrompe o agente; a permissão de Gravação de Tela é opcional.',
          '**O ditado usa um serviço em nuvem.** Segundo a página de voz do fabricante, mesmo com um modelo local, a transcrição em lote envia a gravação completa, com as vozes próximas, ao ElevenLabs pela Radient ou pela sua própria chave do ElevenLabs.',
          '**Voice Lock.** Segundo a documentação, cadastrar-se com «Somente minha voz» exige uma conta pessoal da Radient e guarda uma impressão de voz criptografada; a Radient a exclui após 18 meses de inatividade, e você pode escolher Excluir perfil. O ditado comum e «Primeiro falante» não criam impressão de voz.',
        ],
        callouts: [
          { type: 'note', text: 'O controle do computador, o ditado e o Voice Lock não foram testados; o comportamento deles é a descrição do fabricante.' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o FAQ do fabricante, um modelo hospedado recebe as partes da tarefa de que precisa, incluindo o conteúdo de arquivos que passa a fazer parte da conversa; com um servidor de modelos local como o Ollama, a conversa fica na sua máquina.** A documentação acrescenta que não há uma nuvem do Local Operator guardando suas sessões nem conta a criar antes do primeiro prompt; os serviços em nuvem da Radient são separados e opcionais.',
          'Segundo o guia de segurança do repositório, a pesquisa na web vem ativada por padrão e pode ser desligada com `lop search off`; a busca de páginas web tem um interruptor próprio. Por padrão, um comando executado pelo agente pode ver suas variáveis de ambiente.',
          'Segundo a página de download, configurações, chaves salvas e histórico de conversas ficam em `~/.local-operator`, e os arquivos criados pelos agentes vão para `~/local-operator-home`.',
          'A política de privacidade da Radient Inc., em vigor desde 24 de novembro de 2026, lista dados de conta como nome e e-mail ao optar pela plataforma em nuvem, conteúdo do usuário incluindo dados processados por agentes de IA por meio de seus serviços, dados de dispositivo, de uso e de logs, e cookies do site. Ela afirma que, conforme definido pela CCPA/CPRA, não vendeu nem compartilhou informações pessoais nos 12 meses anteriores.',
        ],
        callouts: [
          { type: 'note', text: 'São declarações do fabricante, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do app nem confirmou quais dados cada configuração impede.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de desktop com tarefas de arquivos**, como organizar, renomear ou resumir documentos, que querem um agente que pergunte antes de gravar.',
          '**Usuários do Ollama** que procuram um app de agentes gráfico capaz de rodar com um modelo local.',
          '**Entusiastas** que valorizam um projeto com licença MIT, repositórios abertos e lançamentos frequentes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade das tarefas.** A PromptQuorum não executou o app, então os exemplos do fabricante, como o das notas fiscais, não foram reproduzidos.',
          '**Resultados com modelos locais.** As fontes não dão modelo nem hardware mínimos para um trabalho de agente útil, e modelos locais não foram testados.',
          '**As salvaguardas.** Segundo o site, uma salvaguarda embutida verifica comandos de exclusão e recusa um dirigido à sua pasta pessoal ou à configuração do app; não se testou a confiabilidade dela nem a das confirmações.',
          '**Assinatura de código.** A página de download diz que o instalador do Windows ainda não é assinado com um certificado que o Windows reconheça, enquanto o README do app de desktop descreve os builds de Windows e macOS como assinados. As duas fontes divergem e nenhum instalador foi conferido.',
          '**Para onde vão os dados.** A documentação diz que não há uma nuvem do Local Operator guardando suas sessões, enquanto a política de privacidade lista dados que a Radient pode coletar para seus serviços opcionais; o tráfego de rede não foi inspecionado, então a fronteira entre os dois é a descrição do fabricante.',
          '**Defasagem de versão.** O app de desktop e o motor de agentes lançaram versões em 22 de dezembro de 2026, então os recursos podem mudar entre o seu download e esta análise.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[Open Interpreter](/pt/power-local-llm/open-interpreter-review)', 'Plataformas': 'Windows, macOS, Linux', 'Preço / licença': 'Grátis / Apache 2.0', 'Diferença principal': 'Agente de código no terminal para modelos abertos, reescrito em Rust; instalação e licença estão na própria análise' },
          { 'App': '[Agent Zero](/pt/power-local-llm/agent-zero-review)', 'Plataformas': 'Windows, macOS, Linux', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': 'Agente auto-hospedado que roda no Docker com interface web, em vez de um instalador nativo' },
          { 'App': '[Nanobot](/pt/power-local-llm/nanobot-review)', 'Plataformas': 'Windows, macOS, Linux', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': 'Agente pessoal auto-hospedado com memória persistente, ferramentas MCP e integrações com apps de chat, usado pela web ou pela linha de comando' },
        ],
        note: 'São as análises da PromptQuorum do mesmo segmento; confirme preço, licença e plataformas atuais no site de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Local Operator pode rodar totalmente offline?',
            a: 'Segundo a documentação, sim, com um modelo local; a pesquisa na web e a busca de páginas web precisam de conexão. A pesquisa na web vem ativada por padrão; desligue-a se nada puder sair da máquina.',
          },
          {
            q: 'O Local Operator exige uma conta?',
            a: 'Segundo o site e a documentação, não: o app funciona sem conta sob a licença MIT. O Radient Pass, o cadastro no Voice Lock e o plano Radient Team usam uma conta da Radient.',
          },
          {
            q: 'O agente altera arquivos sem perguntar?',
            a: 'Por padrão ele pergunta antes. Segundo o site, tudo que grava um arquivo ou executa um comando mostra o comando exato e espera aprovação, e uma conversa pode passar para Auto; segundo o README, `--yolo` também desliga as aprovações.',
          },
          {
            q: 'Um modelo hospedado pode ver meus arquivos?',
            a: 'Só o que passa a fazer parte da conversa. Segundo o FAQ do fabricante, um modelo hospedado recebe as partes da tarefa de que precisa, incluindo o conteúdo de arquivos que passa a fazer parte da conversa; um servidor de modelos local mantém a conversa na máquina.',
          },
          {
            q: 'Ele controla os apps do meu Mac?',
            a: 'Só se você configurar o auxiliar opcional Local Operator Computer, que a documentação descreve para macOS 14 ou mais recente. Segundo a documentação, depois que a permissão do sistema é concedida, os agentes podem usar qualquer app que não esteja bloqueado nem sempre protegido.',
          },
          {
            q: 'Quanto custa o plano Radient Team?',
            a: 'Segundo o site, US$ 9,95 por assento ao mês após 30 dias de teste grátis; ele acrescenta o Team Bridge, a troca de mensagens com os agentes dos colegas, e um Agent Hub privado. O app é gratuito, seus próprios agentes se comunicam sem custo e os modelos hospedados são cobrados pelo provedor ou pelo Radient Pass.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'O Local Operator é uma forma, com lançamentos frequentes e licença MIT, de rodar agentes que escrevem código no seu próprio computador, com aprovação antes de gravar arquivos e executar comandos por padrão e a opção de usar um modelo local do Ollama. Em contrapartida, não foi testado aqui, um modelo hospedado recebe as partes da tarefa de que precisa, incluindo o conteúdo de arquivos que passa a fazer parte da conversa, a página de download descreve o instalador do Windows como sem assinatura e o projeto publica com tanta frequência que esta análise vai envelhecer rápido. Serve para usuários de Mac, Windows e Linux que querem um agente gráfico para os próprios arquivos e que vão conferir a versão, a configuração do modelo, a da pesquisa na web e qualquer permissão de controle da área de trabalho do Mac antes de confiar a ele algo sensível.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Local Operator](https://local-operator.com) — página inicial, página de download, página de voz, seções de privacidade e preços, lidos em 22 de dezembro de 2026.',
          '[Documentação do Local Operator](https://docs.local-operator.com) — páginas de controle do computador, voz e FAQ, lidas em 22 de dezembro de 2026.',
          '[Releases do local-operator-ui](https://github.com/damianvtran/local-operator-ui/releases) — app de desktop 0.80.3 e seus arquivos de instalação, publicados em 22 de dezembro de 2026.',
          '[Repositório local-operator](https://github.com/damianvtran/local-operator) — README, guia de segurança, licença MIT e motor de agentes 0.130.9, lidos em 22 de dezembro de 2026.',
          '[Política de privacidade](https://local-operator.com/privacy-policy) — coleta e compartilhamento de dados, política datada de 24 de novembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Open Interpreter](/pt/power-local-llm/open-interpreter-review) — um agente de código no terminal para modelos abertos, reescrito em Rust.',
          '[Análise do Goose](/pt/power-local-llm/goose-review) — um agente local-first com app de desktop, CLI e API.',
          '[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — um gateway de agentes que chega até você por apps de mensagens.',
          '[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — um agente auto-hospedável com memória persistente e habilidades que ele mesmo escreve.',
          '[Análise do OpenHands](/pt/power-local-llm/openhands-review) — uma plataforma auto-hospedada para agentes de programação autônomos.',
          '[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente auto-hospedado que roda no Docker.',
          '[Análise do Nanobot](/pt/power-local-llm/nanobot-review) — um agente pessoal auto-hospedado com memória persistente.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/local-operator-review-hero-ar.webp',
    title: 'مراجعة Local Operator: وكيل ذكاء اصطناعي مجاني يشغّل الشيفرة على حاسوبك',
    seoTitle: 'مراجعة Local Operator: تطبيق وكلاء ذكاء اصطناعي مجاني',
    intro:
      'Local Operator تطبيق سطح مكتب مجاني برخصة MIT من [Radient Inc.](https://radienthq.com) تخطّط فيه وكلاء الذكاء الاصطناعي، منفردين أو ضمن فرق، لمهمة ما، ثم تكتب الشيفرة وتنفّذها على حاسوبك الذي يعمل بنظام Mac أو Windows أو Linux. يمكن أن يكون النموذج نموذج Ollama محليًا أو مفاتيح API الخاصة بك أو خدمة Radient Pass المستضافة لدى الشركة. تستند هذه المراجعة إلى موقع الشركة ووثائقها ومستودعيها على GitHub وسياسة الخصوصية، وقد قُرئت في 22 ديسمبر 2026، ولم تجرّب PromptQuorum التطبيق عمليًا.',
    metaDescription:
      'مراجعة Local Operator: وكيل ذكاء اصطناعي مجاني برخصة MIT لأنظمة Mac وWindows وLinux. Ollama محلي أو نماذج مستضافة، والخصوصية والتثبيت؛ دون اختبار.',
    twitterDescription:
      'مراجعة Local Operator: وكيل سطح مكتب مجاني ومفتوح المصدر ينفّذ الشيفرة على حاسوبك بنموذج محلي أو مستضاف. ما تؤكده المصادر وما لا تؤكده.',
    audience:
      'مستخدمو Mac وWindows وLinux الذين يريدون وكيل ذكاء اصطناعي بخطوة موافقة يعمل على ملفاتهم، ويحتاجون إلى معرفة ما يبقى على الحاسوب وما يراه مزوّد النموذج وما تتركه المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Local Operator',
    targetKeywords: [
      'مراجعة local operator',
      'local operator وكيل ذكاء اصطناعي',
      'local operator ollama',
      'وكيل ذكاء اصطناعي مفتوح المصدر لسطح المكتب',
      'وكيل ذكاء اصطناعي ينفذ الشيفرة على حاسوبك',
      'local operator radient',
      'تنزيل local operator',
    ],
    current_models_mentioned: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
    current_hardware_mentioned: ['Apple silicon', 'x86_64'],
    leadAnswerBlock:
      '**Local Operator (تطبيق سطح المكتب 0.80.3، 22 ديسمبر 2026) تطبيق سطح مكتب مجاني برخصة MIT تكتب وكلاؤه الشيفرة وتنفّذها على حاسوبك.** وبحسب الأسئلة الشائعة لدى الشركة، يتلقى النموذج المستضاف الأجزاء التي يحتاجها من المهمة، بما فيها محتوى الملفات الذي يصبح جزءًا من المحادثة.',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي Local Operator بياناتي على حاسوبي؟',
        answer:
          'مع نموذج محلي فقط. بحسب الأسئلة الشائعة لدى الشركة، يتلقى النموذج المستضاف الأجزاء التي يحتاجها من المهمة، بما فيها محتوى الملفات الذي يصبح جزءًا من المحادثة، بينما يُبقي خادم نماذج محلي مثل Ollama المحادثة على الجهاز. كما يبحث الوكيل في الويب افتراضيًا ويمكن إيقاف ذلك.',
        bullets: [
          'تطلب بلغتك العادية؛ وبحسب README تسأل عمليات الكتابة وأوامر الصدفة وعمليات الإيقاظ المجدولة أولًا وتعرض الأمر بدقة.',
          'بحسب موقع الشركة، تترك كل خطوة إيصالًا في المحادثة.',
          'يمكن للوكلاء العمل ضمن فرق أو وفق جداول أو عبر تطبيق طرفية أو عبر مرحّل ويب على الهاتف.',
          'مساعد منفصل للتحكم بسطح مكتب Mac اختياري، وبحسب الوثائق يتطلب macOS 14 أو أحدث.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Local Operator؟', anchor: 'what-is-local-operator' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات التي أكدتها المصادر', anchor: 'key-features' },
      { label: 'التحكم بسطح مكتب Mac والصوت', anchor: 'computer-use' },
      { label: 'تدفق البيانات والخصوصية', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Local Operator تطبيق سطح مكتب مجاني ومفتوح المصدر تكتب فيه وكلاء الذكاء الاصطناعي الشيفرة وتنفّذها على حاسوبك، باستخدام نموذج Ollama محلي أو مفاتيح API الخاصة بك أو خدمة Radient Pass المستضافة لدى الشركة.' },
          { type: 'plain-terms', text: 'تصف مهمة مثل ترتيب مجلد فواتير، فيقترح التطبيق خطة ويسأل قبل كتابة الملفات أو تنفيذ الأوامر، ثم تعمل الشيفرة على جهازك.' },
        ],
        items: [
          'الصيانة: أصدر تطبيق سطح المكتب (0.80.3) ومحرك الوكلاء (0.130.9) إصدارات في 22 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'النماذج: خوادم محلية مثل Ollama وLM Studio وvLLM وllama.cpp، أو مزوّدون مستضافون عبر مفاتيحك أو Radient Pass أو، بحسب README، تسجيل الدخول ببعض الاشتراكات.',
          'الأمان: بحسب README تعمل عمليات القراءة تلقائيًا، أما كتابة الملفات وأوامر الصدفة وعمليات الإيقاظ المجدولة فتسأل أولًا وتعرض الأمر بدقة؛ ويمكن تحويل الموافقات إلى تلقائية.',
          'التكلفة: التطبيق مجاني ومفتوح المصدر؛ وبحسب الموقع تبلغ خطة Radient Team الاختيارية 9.95 دولارًا أمريكيًا لكل مقعد شهريًا بعد تجربة مجانية مدتها 30 يومًا، ويُحاسَب استخدام النماذج المستضافة بشكل منفصل.',
          'الشركة: Radient Inc.، وكلا المستودعين منشوران برخصة MIT.',
        ],
        callouts: [
          { type: 'note', text: 'تستند هذه المراجعة إلى موقع الشركة ووثائقها ومستودعاتها على GitHub وسياسة الخصوصية، وقد قُرئت في 22 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله، لذلك لم تُقيَّم جودة المهام ولا سرعتها.' },
        ],
      },
      overview: {
        id: 'what-is-local-operator',
        title: 'ما هو Local Operator؟',
        content: [
          '**Local Operator تطبيق وكلاء مفتوح المصدر من Radient Inc. يحوّل طلبًا بلغة عادية إلى خطة ثم ينفّذ شيفرة حقيقية على حاسوبك لإنجازها.** يتألف من جزأين: تطبيق سطح المكتب في المستودع [local-operator-ui](https://github.com/damianvtran/local-operator-ui) ومحرك الوكلاء المكتوب بلغة Python في [local-operator](https://github.com/damianvtran/local-operator)، ويعمل أيضًا كتطبيق طرفية باسم `lop`.',
          'يصفه README بأنه مركز مفتوح المصدر لمؤسسات من الوكلاء تعمل على جهازك: يمكنك حفظ الوكلاء وجمعهم في فرق يقودها مدير، وجدولة عمليات الإيقاظ، وسحب وكلاء مشتركين من Agent Hub الذي تشغّله Radient. أُنشئ المستودع الأساسي في 25 يناير 2025.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**Local Operator متاح للتنزيل مجانًا لأنظمة macOS وWindows وLinux (x86_64)، وملفات التثبيت مستضافة على GitHub Releases.**',
        ],
        columns: [ 'الخيار', 'مصدر الحصول عليه' ],
        rows: [
          { 'الخيار': 'macOS', 'مصدر الحصول عليه': '[GitHub Releases](https://github.com/damianvtran/local-operator-ui/releases/latest): ملف ‎.dmg لـ Apple silicon وIntel' },
          { 'الخيار': 'Windows', 'مصدر الحصول عليه': 'الصفحة نفسها: ‎.exe لمعمارية x64 أو Arm64 أو مشترك' },
          { 'الخيار': 'Linux (x86_64)', 'مصدر الحصول عليه': 'الصفحة نفسها: ‎.AppImage و‎.deb و‎.rpm؛ دون بناء Arm64' },
          { 'الخيار': 'الطرفية', 'مصدر الحصول عليه': '`npx local-operator-ui` (يتطلب Node.js 22.13.1 أو أحدث)' },
          { 'الخيار': 'الموقع', 'مصدر الحصول عليه': '[local-operator.com](https://local-operator.com)' },
          { 'الخيار': 'سياسة الخصوصية', 'مصدر الحصول عليه': '[local-operator.com/privacy-policy](https://local-operator.com/privacy-policy)' },
          { 'الخيار': 'الشيفرة المصدرية', 'مصدر الحصول عليه': 'MIT: ‏[المحرك](https://github.com/damianvtran/local-operator) و[التطبيق](https://github.com/damianvtran/local-operator-ui)' },
        ],
        note: 'الإصدار المقروء: تطبيق سطح المكتب 0.80.3، صدر في 22 ديسمبر 2026 بحسب إصداره على GitHub، فوق محرك الوكلاء 0.130.9. وكانت صفحة التنزيل في الموقع تذكر الإصدار 0.80.2 في اليوم نفسه. وبحسب صفحة التنزيل يحدّث التطبيق نفسه من GitHub Releases.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تذكر صفحة التنزيل نظام macOS 11 أو أحدث وWindows 10 أو أحدث وتوزيعة Linux حديثة بمعمارية x86_64، إضافة إلى نموذج للتحدث معه.** ولا تذكر حدًّا أدنى للذاكرة العشوائية أو لذاكرة الرسوميات.',
        ],
        columns: [ 'البند', 'ما تقوله المصادر' ],
        rows: [
          { 'البند': 'macOS', 'ما تقوله المصادر': 'نظام macOS 11 (Big Sur) أو أحدث، بمعالج Intel أو Apple silicon' },
          { 'البند': 'Windows', 'ما تقوله المصادر': 'نظام Windows 10 أو أحدث، بمعمارية x64 أو Arm64' },
          { 'البند': 'Linux', 'ما تقوله المصادر': 'معمارية x86_64 فقط، مثل Ubuntu 18.04+ أو Debian 10+ أو Fedora 32+؛ وتثبّت حزمتا ‎.deb و‎.rpm حزم Python 3.12 ويتوقع AppImage وجود Python 3.12' },
          { 'البند': 'أول تشغيل', 'ما تقوله المصادر': 'يثبّت التطبيق واجهته الخلفية: يستخدم macOS نسخة Python مرفقة، وينزّل Windows نسخة Python عند أول فتح، ويستخدم Linux نسخة Python 3.12 أو أحدث مثبّتة مسبقًا' },
          { 'البند': 'التحكم بسطح مكتب Mac', 'ما تقوله المصادر': 'مساعد اختياري؛ بحسب الوثائق يتطلب macOS 14 أو أحدث وإذن إمكانية الوصول' },
          { 'البند': 'النموذج', 'ما تقوله المصادر': 'نموذج Ollama محلي (مجاني ويعمل دون اتصال) أو مفاتيح API الخاصة بك أو رصيد Radient Pass' },
        ],
        note: 'حجم الذاكرة الذي يحتاجه النموذج المحلي يعتمد على النموذج الذي تختاره لا على التطبيق. وبحسب صفحة التنزيل يعيد التطبيق استخدام واجهة خلفية تعمل أصلًا على `http://localhost:1111`.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**تتبع الخطوات صفحة التنزيل ووصف أول تشغيل لدى الشركة؛ ولم تنفّذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'ثبّت التطبيق',
            whyItMatters: 'شغّل المثبّت الخاص بنظامك. بحسب صفحة التنزيل، تطبيق macOS موقَّع بمعرّف Apple Developer ومُوثَّق لدى Apple، لذا قد يطلب macOS تأكيد أول تشغيل؛ أما مثبّت Windows فلم يُوقَّع بعد بشهادة يعترف بها Windows، فقد يعرض SmartScreen تحذيرًا (مزيد من المعلومات، ثم تشغيل على أي حال).',
          },
          {
            title: 'دعه يُعدّ نفسه',
            whyItMatters: 'عند أول تشغيل يثبّت التطبيق واجهته الخلفية بنفسه وهذا يستغرق دقيقة أو دقيقتين، ثم يفتح محادثة مباشرة.',
          },
          {
            title: 'اربط نموذجًا',
            whyItMatters: 'اختر Ollama أو مفاتيح API الخاصة بك أو Radient Pass؛ ويمكنك التبديل لكل وكيل أو لكل محادثة.',
          },
          {
            title: 'اطلب شيئًا صغيرًا',
            whyItMatters: 'بحسب الموقع، الموافقة مفعّلة افتراضيًا: كل ما يكتب ملفًا أو ينفّذ أمرًا يعرض الأمر بدقة وينتظر ردّك قبل أن يعمل.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره موقع الشركة أو وثائقها أو ملف README للمشروع، ولم يُختبر أي منها بصورة مستقلة.**',
        ],
        items: [
          '**خطّط ووافق واحصل على إيصال.** بحسب README تعمل القراءة تلقائيًا، أما كتابة الملفات وأوامر الصدفة وعمليات الإيقاظ المجدولة فتسأل أولًا وتعرض الأمر بدقة؛ وكل استدعاء أداة يترك إيصالًا، ولا تستطيع الأدوار رفع صلاحياتها بنفسها. ويُلغي `/approvals auto` أو `--yolo` الأسئلة.',
          '**يكتب أدواته بنفسه.** حين تحتاج مهمة إلى قدرة غير موجودة يكتب الوكيل شيفرة لتوفيرها، ويعرض كل أمر ومخرجاته كإيصال.',
          '**الفرق والوكلاء الفرعيون.** يمكن جمع الوكلاء في فرق يقودها مدير مع وكلاء فرعيين محدودي الأدوار يعملون بالتوازي، يعرض كل منهم زمنه واستهلاكه للسياق وتكلفته؛ ويمكن إقران حواسيبك في شبكة متشابكة بالأمر `lop network`.',
          '**الجدولة والذاكرة.** تعمل المهام المتكررة في الخلفية وفق جدول، ويحتفظ الوكيل بما تعلّمه إياه للطلبات اللاحقة.',
          '**إضافات سطح المكتب.** لوحة متصفح Chromium تطلب موافقتك قبل أن يتصرف الوكيل في صفحة، ولوحة ملفات تفتح Markdown والشيفرة وملفات PDF والجداول والصور والصوت والفيديو.',
          '**طرق وصول أخرى.** تُدعم خوادم MCP. وإلى جانب تطبيق سطح المكتب يذكر README تطبيق الطرفية `lop` وتشغيلًا دون واجهة بالأمر `lop exec` وخادم API محليًا بالأمر `lop serve` وإضافة لمتصفح Chrome.',
          '**الوصول من الهاتف.** يشغّل `lop mobile` مرحّل ويب لهاتفك يمكن بلوغه عبر Cloudflare Tunnel أو Tailscale؛ ويصف README تطبيقي iOS وAndroid الأصليين بأنهما قيد التطوير، وهما غير متوفرين في أي متجر.',
        ],
        note: 'مرحّل الهاتف وإضافة Chrome والشبكة المتشابكة تحتاج إعدادًا إضافيًا لم تفحصه هذه المراجعة.',
      },
      computerUse: {
        id: 'computer-use',
        title: 'التحكم بسطح مكتب Mac والصوت',
        content: [
          '**بحسب الوثائق، يتيح مساعد اختياري اسمه Local Operator Computer للوكيل قراءة تطبيقات Mac الأصلية وتشغيلها؛ ويتطلب macOS 14 أو أحدث ويُعدّ من الإعدادات ثم Computer.** وتصف الصفحات المقروءة هذه الميزة لنظام macOS وحده.',
        ],
        items: [
          '**إذن نظام واسع.** تقول الوثائق إن إذن macOS واسع: فبعد منحه يستطيع الوكلاء استخدام أي تطبيق عدا ما تحظره وبعض التطبيقات المحمية دائمًا، دون موافقة macOS منفصلة لكل تطبيق. أما مطالبات الأمان وحقول كلمات المرور ومديرو كلمات المرور وإعدادات النظام فهي محمية دائمًا.',
          '**المقاطعة.** بحسب الوثائق، يقاطع تحريك الفأرة أو الضغط على مفتاح الوكيلَ؛ وإذن تسجيل الشاشة اختياري.',
          '**الإملاء يستخدم خدمة سحابية.** بحسب صفحة الصوت لدى الشركة، حتى مع نموذج محلي يُرسل التفريغ النصي الدفعي التسجيل كاملًا، بما فيه الأصوات القريبة، إلى ElevenLabs عبر Radient أو عبر مفتاح ElevenLabs الخاص بك.',
          '**Voice Lock.** بحسب الوثائق، يتطلب التسجيل بخيار «صوتي فقط» حساب Radient شخصيًا ويخزّن بصمة صوتية مشفّرة؛ وتحذفها Radient بعد 18 شهرًا من عدم النشاط، ويمكنك اختيار حذف الملف. أما الإملاء العادي و«المتحدث الأول» فلا ينشئان بصمة صوتية.',
        ],
        callouts: [
          { type: 'note', text: 'لم يُختبر التحكم بالحاسوب ولا الإملاء ولا Voice Lock؛ وسلوكها هو وصف الشركة.' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب الأسئلة الشائعة لدى الشركة، يتلقى النموذج المستضاف الأجزاء التي يحتاجها من المهمة، بما فيها محتوى الملفات الذي يصبح جزءًا من المحادثة؛ ومع خادم نماذج محلي مثل Ollama تبقى المحادثة على جهازك.** وتضيف الوثائق أنه لا توجد سحابة لـ Local Operator تحتفظ بجلساتك ولا حساب يلزم إنشاؤه قبل أول طلب؛ أما خدمات Radient السحابية فمنفصلة واختيارية.',
          'البحث في الويب مفعّل افتراضيًا بحسب دليل الأمان في المستودع ويمكن إيقافه بالأمر `lop search off`، ولجلب صفحات الويب مفتاح مستقل. وافتراضيًا يستطيع الأمر الذي ينفّذه الوكيل رؤية متغيرات البيئة لديك.',
          'بحسب صفحة التنزيل، توجد الإعدادات والمفاتيح المحفوظة وسجل المحادثات في `~/.local-operator`، وتُحفظ الملفات التي ينشئها الوكلاء في `~/local-operator-home`.',
          'تعدّد سياسة الخصوصية لدى Radient Inc.، السارية من 24 نوفمبر 2026، بيانات الحساب مثل الاسم والبريد الإلكتروني عند اختيار المنصة السحابية، ومحتوى المستخدم بما فيه البيانات التي تعالجها وكلاء الذكاء الاصطناعي عبر خدماتها، وبيانات الجهاز والاستخدام والسجلات، وملفات تعريف الارتباط للموقع. وتذكر أنها لم تبع ولم تشارك معلومات شخصية، بحسب تعريف CCPA/CPRA، خلال الأشهر الـ12 السابقة.',
        ],
        callouts: [
          { type: 'note', text: 'هذه إفادات من الشركة وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للتطبيق ولم تتأكد من البيانات التي يمنعها كل إعداد.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو سطح المكتب الذين لديهم أعمال ملفات** مثل فرز المستندات أو إعادة تسميتها أو تلخيصها، ويريدون وكيلًا يسأل قبل أن يكتب.',
          '**مستخدمو Ollama** الذين يبحثون عن تطبيق وكلاء رسومي يمكنه العمل بنموذج محلي.',
          '**المهتمون بالتجريب** ممن يقدّرون مشروعًا برخصة MIT ومستودعات مفتوحة وإصدارات متكررة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة المهام وسرعتها.** لم تشغّل PromptQuorum التطبيق، لذا لم تُعَد أمثلة الشركة، مثل مهمة الفواتير.',
          '**نتائج النماذج المحلية.** لا تذكر المصادر حدًّا أدنى للنموذج أو العتاد لعمل وكيل مفيد، ولم تُجرَّب النماذج المحلية.',
          '**آليات الحماية.** بحسب الموقع، تفحص آلية حماية مدمجة أوامر الحذف وترفض أمر حذف موجّهًا إلى مجلدك الرئيسي أو إلى إعدادات التطبيق؛ ولم تُختبر موثوقية ذلك ولا موثوقية مطالبات الموافقة.',
          '**توقيع الشيفرة.** تقول صفحة التنزيل إن مثبّت Windows لم يُوقَّع بعد بشهادة يعترف بها Windows، بينما يصف README تطبيق سطح المكتب إصدارات Windows وmacOS بأنها موقَّعة. والمصدران يختلفان، ولم يُفحص أي مثبّت.',
          '**أين تذهب البيانات.** تقول الوثائق إنه لا توجد سحابة لـ Local Operator تحتفظ بجلساتك، بينما تعدّد سياسة الخصوصية بيانات قد تجمعها Radient لخدماتها الاختيارية؛ ولم تُفحص حركة الشبكة، فالحدّ الفاصل بين الأمرين هو وصف الشركة.',
          '**اختلاف الإصدارات.** أصدر تطبيق سطح المكتب ومحرك الوكلاء إصدارات في 22 ديسمبر 2026، فقد تتغير الميزات بين تنزيلك وهذه المراجعة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الرخصة', 'الفرق الأبرز'],
        rows: [
          { 'التطبيق': '[Open Interpreter](/ar/power-local-llm/open-interpreter-review)', 'المنصات': 'Windows وmacOS وLinux', 'السعر / الرخصة': 'مجاني / Apache 2.0', 'الفرق الأبرز': 'وكيل برمجة في الطرفية للنماذج المفتوحة، أُعيدت كتابته بلغة Rust؛ طريقة التثبيت والرخصة في مراجعته الخاصة' },
          { 'التطبيق': '[Agent Zero](/ar/power-local-llm/agent-zero-review)', 'المنصات': 'Windows وmacOS وLinux', 'السعر / الرخصة': 'مجاني / MIT', 'الفرق الأبرز': 'وكيل مستضاف ذاتيًا يعمل داخل Docker بواجهة ويب بدل مثبّت أصلي' },
          { 'التطبيق': '[Nanobot](/ar/power-local-llm/nanobot-review)', 'المنصات': 'Windows وmacOS وLinux', 'السعر / الرخصة': 'مجاني / MIT', 'الفرق الأبرز': 'وكيل شخصي مستضاف ذاتيًا بذاكرة دائمة وأدوات MCP وتكامل مع تطبيقات المحادثة، يُستخدم عبر الويب أو سطر الأوامر' },
        ],
        note: 'هذه مراجعات PromptQuorum في القطاع نفسه؛ تأكد من السعر والرخصة والمنصات الحالية في موقع كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Local Operator دون اتصال بالإنترنت كليًا؟',
            a: 'بحسب الوثائق نعم، مع نموذج محلي؛ أما البحث في الويب وجلب صفحات الويب فيحتاجان إلى اتصال. البحث في الويب مفعّل افتراضيًا، فأوقفه إن كان يجب ألا يغادر شيء الجهاز.',
          },
          {
            q: 'هل يحتاج Local Operator إلى حساب؟',
            a: 'بحسب الموقع والوثائق، لا: يعمل التطبيق دون حساب برخصة MIT. أما Radient Pass والتسجيل في Voice Lock وخطة Radient Team فتستخدم حساب Radient.',
          },
          {
            q: 'هل يغيّر الوكيل الملفات دون سؤال؟',
            a: 'افتراضيًا يسأل أولًا. بحسب الموقع، كل ما يكتب ملفًا أو ينفّذ أمرًا يعرض الأمر بدقة وينتظر الموافقة، ويمكن تحويل المحادثة إلى Auto؛ وبحسب README يوقف `--yolo` الموافقات أيضًا.',
          },
          {
            q: 'هل يستطيع نموذج مستضاف رؤية ملفاتي؟',
            a: 'فقط ما يصبح جزءًا من المحادثة. بحسب الأسئلة الشائعة لدى الشركة، يتلقى النموذج المستضاف الأجزاء التي يحتاجها من المهمة، بما فيها محتوى الملفات الذي يصبح جزءًا من المحادثة؛ أما خادم النماذج المحلي فيُبقي المحادثة على الجهاز.',
          },
          {
            q: 'هل يتحكم في تطبيقات Mac لديّ؟',
            a: 'فقط إذا أعددتَ المساعد الاختياري Local Operator Computer الذي تصفه الوثائق لنظام macOS 14 أو أحدث. وبحسب الوثائق، بعد منح إذن النظام يستطيع الوكلاء استخدام أي تطبيق غير محظور أو محمي دائمًا.',
          },
          {
            q: 'كم تكلّف خطة Radient Team؟',
            a: 'بحسب الموقع، 9.95 دولارًا أمريكيًا لكل مقعد شهريًا بعد تجربة مجانية مدتها 30 يومًا؛ وهي تضيف Team Bridge، أي المراسلة مع وكلاء زملائك، وAgent Hub خاصًا. التطبيق مجاني، ويتواصل وكلاؤك فيما بينهم دون رسوم، ويحاسب المزوّد أو Radient Pass على النماذج المستضافة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'Local Operator طريقة بإصدارات متكررة ورخصة MIT لتشغيل وكلاء يكتبون الشيفرة على حاسوبك، مع موافقة قبل كتابة الملفات وتنفيذ الأوامر افتراضيًا وإمكانية استخدام نموذج Ollama محلي. في المقابل لم يُختبر هنا، والنموذج المستضاف يتلقى الأجزاء التي يحتاجها من المهمة، بما فيها محتوى الملفات الذي يصبح جزءًا من المحادثة، وتصف صفحة التنزيل مثبّت Windows بأنه غير موقَّع، والمشروع يُصدر بوتيرة تجعل هذه المراجعة تتقادم سريعًا. يناسب مستخدمي Mac وWindows وLinux الذين يريدون وكيلًا رسوميًا لملفاتهم ويتحققون من الإصدار وإعداد النموذج وإعداد البحث في الويب وأي إذن للتحكم بسطح مكتب Mac قبل أن يأتمنوه على أي شيء حساس.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Local Operator](https://local-operator.com) — الصفحة الرئيسية وصفحة التنزيل وصفحة الصوت وقسما الخصوصية والتسعير، قُرئت في 22 ديسمبر 2026.',
          '[وثائق Local Operator](https://docs.local-operator.com) — صفحات التحكم بالحاسوب والصوت والأسئلة الشائعة، قُرئت في 22 ديسمبر 2026.',
          '[إصدارات local-operator-ui](https://github.com/damianvtran/local-operator-ui/releases) — تطبيق سطح المكتب 0.80.3 وملفات تثبيته، نُشر في 22 ديسمبر 2026.',
          '[مستودع local-operator](https://github.com/damianvtran/local-operator) — README ودليل الأمان ورخصة MIT ومحرك الوكلاء 0.130.9، قُرئت في 22 ديسمبر 2026.',
          '[سياسة الخصوصية](https://local-operator.com/privacy-policy) — جمع البيانات ومشاركتها، سياسة مؤرخة في 24 نوفمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Open Interpreter](/ar/power-local-llm/open-interpreter-review) — وكيل برمجة في الطرفية للنماذج المفتوحة، أُعيدت كتابته بلغة Rust.',
          '[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل محلي أولًا بتطبيق سطح مكتب وواجهة سطر أوامر وAPI.',
          '[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — بوابة وكلاء تصل إليك عبر تطبيقات المراسلة.',
          '[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل قابل للاستضافة الذاتية بذاكرة دائمة ومهارات يكتبها بنفسه.',
          '[مراجعة OpenHands](/ar/power-local-llm/openhands-review) — منصة مستضافة ذاتيًا لوكلاء البرمجة المستقلين.',
          '[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستضاف ذاتيًا يعمل داخل Docker.',
          '[مراجعة Nanobot](/ar/power-local-llm/nanobot-review) — وكيل شخصي مستضاف ذاتيًا بذاكرة دائمة.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/local-operator-review-hero-zh.webp',
    title: 'Local Operator 评测：在你电脑上运行代码的免费桌面 AI 智能体',
    seoTitle: 'Local Operator 评测：免费桌面 AI 智能体应用',
    intro:
      'Local Operator 是 [Radient Inc.](https://radienthq.com) 推出的免费桌面应用，采用 MIT 许可证：AI 智能体单独或组成团队规划任务，再在你自己的 Mac、Windows 或 Linux 电脑上编写并运行代码。模型可以是本地 Ollama 模型、你自己的 API 密钥，或厂商托管的 Radient Pass。本评测依据厂商网站和文档、两个 GitHub 仓库及隐私政策（2026 年 12 月 22 日读取），PromptQuorum 未实际测试该应用。',
    metaDescription:
      'Local Operator 评测：适用于 Mac、Windows 和 Linux 的免费 MIT 许可 AI 智能体，支持本地 Ollama 与托管模型，涵盖隐私、版本与安装（未实测）。',
    twitterDescription:
      'Local Operator 评测：免费开源的桌面智能体，用本地或托管模型在你的电脑上运行代码。来源已证实和未证实的内容。',
    audience:
      '想让带审批步骤的 AI 智能体处理自己文件的 Mac、Windows 和 Linux 用户，需要了解哪些数据留在电脑上、模型提供方能看到什么，以及来源未能证实的内容。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Local Operator 评测',
    targetKeywords: [
      'local operator 评测',
      'local operator ai 智能体',
      'local operator ollama',
      '开源桌面 ai 智能体',
      '在电脑上运行代码的 ai 智能体',
      'local operator radient',
      'local operator 下载',
    ],
    current_models_mentioned: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
    current_hardware_mentioned: ['Apple silicon', 'x86_64'],
    leadAnswerBlock:
      '**Local Operator（桌面应用 0.80.3 版，2026 年 12 月 22 日）是一款免费、采用 MIT 许可证的桌面应用，其 AI 智能体在你自己的电脑上编写并运行代码。** 据厂商常见问题所述，托管模型会收到完成任务所需的部分，包括成为对话一部分的文件内容。',
    quickAnswerTop: {
      zh: {
        question: 'Local Operator 会把我的数据留在电脑上吗？',
        answer:
          '只有使用本地模型时才会。据厂商常见问题所述，托管模型会收到完成任务所需的部分，包括成为对话一部分的文件内容，而 Ollama 等本地模型服务器会把对话留在本机。智能体默认还会联网搜索，可以关闭。',
        bullets: [
          '你用日常语言提出需求；据 README，写入、shell 命令和定时唤醒会先询问并显示完整命令。',
          '据厂商网站，每一步都会在对话中留下记录。',
          '智能体可以组成团队、按计划运行、通过终端应用使用，或经由手机网页中继访问。',
          '控制 Mac 桌面的独立辅助程序是可选的，据文档需要 macOS 14 或更高版本。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'Local Operator 是什么？', anchor: 'what-is-local-operator' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '运行要求', anchor: 'requirements' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '来源已证实的功能', anchor: 'key-features' },
      { label: 'Mac 桌面控制与语音', anchor: 'computer-use' },
      { label: '数据流向与隐私', anchor: 'privacy' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: '我们未能核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Local Operator 是一款免费开源的桌面应用，AI 智能体在你的电脑上编写并运行代码，可使用本地 Ollama 模型、你自己的 API 密钥或厂商托管的 Radient Pass。' },
          { type: 'plain-terms', text: '你描述一项工作，比如整理发票文件夹，应用会提出计划，在写入文件或运行命令前先询问，代码就在你的电脑上运行。' },
        ],
        items: [
          '维护情况：桌面应用（0.80.3）和智能体运行时（0.130.9）都在 2026 年 12 月 22 日发布了版本，因此不适用项目停更警告。',
          '模型：Ollama、LM Studio、vLLM、llama.cpp 等本地服务器，或通过你自己的密钥、Radient Pass，以及据 README 的部分订阅登录使用托管服务商。',
          '安全：据 README，读取操作自动执行，写入文件、shell 命令和定时唤醒会先询问并显示完整命令；确认可以改为自动。',
          '费用：应用免费开源；据官网，可选的 Radient Team 方案每席位每月 9.95 美元，前 30 天免费试用，托管模型的使用另行计费。',
          '厂商：Radient Inc.，两个仓库均采用 MIT 许可证发布。',
        ],
        callouts: [
          { type: 'note', text: '本评测依据厂商网站和文档、GitHub 仓库及隐私政策（2026 年 12 月 22 日读取）。PromptQuorum 未安装或运行该应用，因此未评估任务质量与速度。' },
        ],
      },
      overview: {
        id: 'what-is-local-operator',
        title: 'Local Operator 是什么？',
        content: [
          '**Local Operator 是 Radient Inc. 推出的开源智能体应用，它把日常语言的请求变成计划，再在你的电脑上运行真实代码来完成。** 它由两部分组成：仓库 [local-operator-ui](https://github.com/damianvtran/local-operator-ui) 中的桌面应用，以及 [local-operator](https://github.com/damianvtran/local-operator) 中的 Python 智能体运行时，后者也可作为名为 `lop` 的终端应用使用。',
          'README 把它描述为一个开源中枢，用来运行在你自己机器上的智能体组织：你可以保存智能体，把它们与一名管理者组成团队，安排定时唤醒，并从由 Radient 提供支持的 Agent Hub 获取他人分享的智能体。核心仓库创建于 2025 年 1 月 25 日。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Local Operator 可免费下载，支持 macOS、Windows 和 Linux（x86_64），安装包托管在 GitHub Releases。**',
        ],
        columns: [ '选项', '获取方式' ],
        rows: [
          { '选项': 'macOS', '获取方式': '[GitHub Releases](https://github.com/damianvtran/local-operator-ui/releases/latest)：Apple 芯片版和 Intel 版 .dmg' },
          { '选项': 'Windows', '获取方式': '同一页面：x64、Arm64 或二合一 .exe' },
          { '选项': 'Linux（x86_64）', '获取方式': '同一页面：.AppImage、.deb、.rpm；无 Arm64 构建' },
          { '选项': '终端', '获取方式': '`npx local-operator-ui`（需要 Node.js 22.13.1 或更高版本）' },
          { '选项': '官方网站', '获取方式': '[local-operator.com](https://local-operator.com)' },
          { '选项': '隐私政策', '获取方式': '[local-operator.com/privacy-policy](https://local-operator.com/privacy-policy)' },
          { '选项': '源代码', '获取方式': 'MIT：[智能体运行时](https://github.com/damianvtran/local-operator)和[桌面应用](https://github.com/damianvtran/local-operator-ui)' },
        ],
        note: '读取到的版本：桌面应用 0.80.3（据 GitHub 发布页，2026 年 12 月 22 日发布），基于智能体运行时 0.130.9。官网下载页当天列出的是 0.80.2。据下载页，应用会通过 GitHub Releases 自行更新。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**下载页列出的要求是 macOS 11 或更高版本、Windows 10 或更高版本、较新的 x86_64 Linux，外加一个可对话的模型。** 页面未给出内存或显存的最低要求。',
        ],
        columns: [ '项目', '来源说明' ],
        rows: [
          { '项目': 'macOS', '来源说明': 'macOS 11（Big Sur）或更高版本，Intel 或 Apple 芯片' },
          { '项目': 'Windows', '来源说明': 'Windows 10 或更高版本，x64 或 Arm64' },
          { '项目': 'Linux', '来源说明': '仅限 x86_64，例如 Ubuntu 18.04+、Debian 10+ 或 Fedora 32+；.deb 和 .rpm 会安装 Python 3.12 软件包，AppImage 需要 Python 3.12' },
          { '项目': '首次运行', '来源说明': '应用会安装自己的后端：macOS 使用自带的 Python，Windows 在首次打开时下载 Python，Linux 使用系统中已有的 Python 3.12 或更高版本' },
          { '项目': 'Mac 桌面控制', '来源说明': '可选辅助程序；据文档需要 macOS 14 或更高版本，并授予辅助功能权限' },
          { '项目': '模型', '来源说明': '本地 Ollama 模型（免费，可离线）、你自己的 API 密钥，或 Radient Pass 余额' },
        ],
        note: '本地模型需要多少内存取决于你选的模型，而不是应用本身。据下载页，应用会复用已在 `http://localhost:1111` 运行的后端。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**以下步骤依据厂商的下载页和首次运行说明，PromptQuorum 未实际执行。**',
        ],
        numberedItems: [
          {
            title: '安装应用',
            whyItMatters: '运行适合你系统的安装程序。据下载页，macOS 应用使用 Apple 开发者 ID 签名并经 Apple 公证，因此 macOS 可能在首次启动时要求你确认；Windows 安装程序尚未使用 Windows 认可的证书签名，因此 SmartScreen 可能弹出警告（更多信息，仍要运行）。',
          },
          {
            title: '等待初始化',
            whyItMatters: '首次运行时应用会安装自己的后端，需要一到两分钟，并直接打开聊天界面。',
          },
          {
            title: '连接模型',
            whyItMatters: '在 Ollama、你自己的 API 密钥和 Radient Pass 中选择；可按智能体或按对话切换。',
          },
          {
            title: '先试一件小事',
            whyItMatters: '据官网，审批默认开启：凡是写入文件或运行命令的操作，都会显示完整命令，并在运行前等待你的确认。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自厂商网站、文档或项目 README，均未经独立测试。**',
        ],
        items: [
          '**计划、批准、记录。** 据 README，读取操作自动执行，写入文件、shell 命令和定时唤醒会先询问并显示完整命令；每次工具调用都会留下记录，角色无法自行提升权限。`/approvals auto` 或 `--yolo` 可关闭询问。',
          '**自己编写工具。** 当任务需要不存在的能力时，智能体会编写代码来补足，并把每条命令及其输出作为记录展示出来。',
          '**团队与子智能体。** 智能体可与管理者及权限受限的子智能体组成团队，子智能体并行运行，各自显示耗时、上下文用量和费用；你自己的电脑可以用 `lop network` 配对成网状网络。',
          '**定时与记忆。** 定期任务按计划在后台运行，智能体会记住你教给它的内容，用于之后的请求。',
          '**桌面端附加功能。** 带有操作前确认的 Chromium 浏览器窗格，以及可打开 Markdown、代码、PDF、电子表格、图片、音频和视频的文件画布。',
          '**其他入口。** 支持 MCP 服务器。除桌面应用外，README 还列出终端应用 `lop`、用 `lop exec` 的无界面运行、用 `lop serve` 的本地 API 服务器，以及 Chrome 扩展。',
          '**手机访问。** `lop mobile` 会为你的手机启动网页中继，可通过 Cloudflare Tunnel 或 Tailscale 访问；README 把原生 iOS 和 Android 应用描述为开发中，目前不在任何应用商店。',
        ],
        note: '手机中继、Chrome 扩展和网状网络都需要额外设置，本评测未予检验。',
      },
      computerUse: {
        id: 'computer-use',
        title: 'Mac 桌面控制与语音',
        content: [
          '**据文档，名为 Local Operator Computer 的可选辅助程序让智能体能读取并操作 Mac 原生应用；它需要 macOS 14 或更高版本，在“设置”的 Computer 中配置。** 所读页面仅针对 macOS 描述此功能。',
        ],
        items: [
          '**范围很大的系统授权。** 文档称 macOS 授权范围很大：一旦授予，智能体可以使用除你屏蔽的应用和少数始终受保护的应用之外的任何应用，无需 macOS 对每个应用单独批准。安全提示、密码输入框、密码管理器和系统设置始终受保护。',
          '**中断。** 据文档，移动鼠标或按下按键会中断智能体；屏幕录制权限是可选的。',
          '**听写会用到云服务。** 据厂商的语音页面，即使使用本地模型，批量转写也会把完整录音（包括附近的人声）通过 Radient 或你自己的 ElevenLabs 密钥发送给 ElevenLabs。',
          '**Voice Lock。** 据文档，选择“仅我的声音”登记需要个人 Radient 账户，并保存一份加密的声纹；Radient 在 18 个月不活跃后将其删除，你也可以选择“删除档案”。普通听写和“第一位说话者”不会创建声纹。',
        ],
        callouts: [
          { type: 'note', text: '电脑控制、听写和 Voice Lock 均未经测试；其行为只是厂商的描述。' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据厂商常见问题所述，托管模型会收到完成任务所需的部分，包括成为对话一部分的文件内容；使用 Ollama 等本地模型服务器时，对话留在你的机器上。** 文档补充说，没有保存你会话的 Local Operator 云，在发出第一个提示前也无需创建账户；Radient 的云服务是独立且可选的。',
          '据仓库中的安全指南，联网搜索默认开启，可用 `lop search off` 关闭；抓取网页另有单独开关。默认情况下，智能体运行的命令可以看到你的环境变量。',
          '据下载页，设置、已保存的密钥和对话历史位于 `~/.local-operator`，智能体创建的文件放在 `~/local-operator-home`。',
          'Radient Inc. 的隐私政策（2026 年 11 月 24 日生效）列出：选择云平台时的姓名和电子邮件等账户信息，包括 AI 智能体通过其服务处理的数据在内的用户内容，设备、使用和日志数据，以及网站 Cookie。政策称，在此前 12 个月内，按 CCPA/CPRA 的定义，未出售或共享个人信息。',
        ],
        callouts: [
          { type: 'note', text: '以上是厂商的声明，而非审计结果。PromptQuorum 未检查该应用的网络流量，也未确认每项设置究竟会阻止哪些数据。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**有文件整理需求的桌面用户**，例如分类、重命名或总结文档，希望智能体在写入前先询问。',
          '**Ollama 用户**，想要一个可配合本地模型运行的图形界面智能体应用。',
          '**喜欢折腾的人**，看重采用 MIT 许可证、仓库公开且更新频繁的项目。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**任务质量与速度。** PromptQuorum 未运行该应用，厂商的示例（如发票整理）未被复现。',
          '**本地模型的效果。** 来源没有给出有效完成智能体工作所需的最低模型或硬件，我们也没有试用本地模型。',
          '**防护机制。** 据官网，内置防护会检查删除命令，并拒绝指向你的主文件夹或应用配置的删除命令；这一机制和审批提示的可靠程度未经测试。',
          '**代码签名。** 下载页称 Windows 安装程序尚未使用 Windows 认可的证书签名，而桌面应用的 README 把 Windows 和 macOS 构建描述为已签名。两处说法不一致，我们也未检查任何安装程序。',
          '**数据去向。** 文档称没有保存你会话的 Local Operator 云，而隐私政策列出了 Radient 可能为其可选服务收集的数据；我们未检查网络流量，因此两者之间的界线只是厂商的描述。',
          '**版本漂移。** 桌面应用和智能体运行时都在 2026 年 12 月 22 日发布了版本，因此从你下载到本评测之间，功能可能已经变化。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          { '应用': '[Open Interpreter](/zh/power-local-llm/open-interpreter-review)', '平台': 'Windows、macOS、Linux', '价格 / 许可证': '免费 / Apache 2.0', '主要区别': '面向开放模型的终端编程智能体，已用 Rust 重写；安装方式和许可证见其自己的评测' },
          { '应用': '[Agent Zero](/zh/power-local-llm/agent-zero-review)', '平台': 'Windows、macOS、Linux', '价格 / 许可证': '免费 / MIT', '主要区别': '在 Docker 中运行的自托管智能体，使用网页界面而非原生安装程序' },
          { '应用': '[Nanobot](/zh/power-local-llm/nanobot-review)', '平台': 'Windows、macOS、Linux', '价格 / 许可证': '免费 / MIT', '主要区别': '带持久记忆、MCP 工具和聊天应用集成的自托管个人智能体，通过网页或命令行使用' },
        ],
        note: '这些是 PromptQuorum 同一细分领域的评测；请在各应用官网确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Local Operator 能完全离线运行吗？',
            a: '据文档，搭配本地模型可以；联网搜索和抓取网页需要网络连接。联网搜索默认开启，如果不希望任何内容离开本机，请将其关闭。',
          },
          {
            q: 'Local Operator 需要账户吗？',
            a: '据官网和文档，不需要：应用采用 MIT 许可证，无需账户即可使用。Radient Pass、Voice Lock 登记和 Radient Team 方案则使用 Radient 账户。',
          },
          {
            q: '智能体会在不询问的情况下修改文件吗？',
            a: '默认会先询问。据官网，凡是写入文件或运行命令的操作都会显示完整命令并等待批准，对话也可切换为 Auto；据 README，`--yolo` 同样会关闭审批。',
          },
          {
            q: '托管模型能看到我的文件吗？',
            a: '只能看到成为对话一部分的内容。据厂商常见问题所述，托管模型会收到完成任务所需的部分，包括成为对话一部分的文件内容；本地模型服务器则把对话留在本机。',
          },
          {
            q: '它会控制我的 Mac 应用吗？',
            a: '只有在你设置可选的 Local Operator Computer 辅助程序之后才会，文档称它适用于 macOS 14 或更高版本。据文档，授予系统权限后，智能体可以使用任何未被屏蔽、也不属于始终受保护的应用。',
          },
          {
            q: 'Radient Team 方案多少钱？',
            a: '据官网，每席位每月 9.95 美元，前 30 天免费试用；它增加 Team Bridge（与同事的智能体互发消息）和私有 Agent Hub。应用本身免费，你自己的智能体之间互相联系不收费，托管模型由服务商或通过 Radient Pass 计费。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Local Operator 是一种发布频繁、采用 MIT 许可证的方式，让会写代码的智能体在你自己的电脑上运行，默认在写入文件和执行命令之前有审批步骤，也可以使用本地 Ollama 模型。不足之处在于：本文未实测，托管模型会收到完成任务所需的部分，包括成为对话一部分的文件内容，下载页把 Windows 安装程序描述为未签名，而且项目发布太频繁，本评测很快就会过时。它适合想用图形界面智能体处理自己文件的 Mac、Windows 和 Linux 用户，并且需要在交给它敏感事务前先检查版本、模型设置、联网搜索设置以及任何 Mac 桌面控制权限。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Local Operator 官网](https://local-operator.com) — 首页、下载页、语音页，隐私与定价部分，2026 年 12 月 22 日读取。',
          '[Local Operator 文档](https://docs.local-operator.com) — 电脑控制、语音和常见问题页面，2026 年 12 月 22 日读取。',
          '[local-operator-ui 发布页](https://github.com/damianvtran/local-operator-ui/releases) — 桌面应用 0.80.3 及其安装文件，2026 年 12 月 22 日发布。',
          '[local-operator 仓库](https://github.com/damianvtran/local-operator) — README、安全指南、MIT 许可证和智能体运行时 0.130.9，2026 年 12 月 22 日读取。',
          '[隐私政策](https://local-operator.com/privacy-policy) — 数据收集与共享，政策日期为 2026 年 11 月 24 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Open Interpreter 评测](/zh/power-local-llm/open-interpreter-review) — 面向开放模型的终端编程智能体，已用 Rust 重写。',
          '[Goose 评测](/zh/power-local-llm/goose-review) — 本地优先的智能体，提供桌面应用、命令行和 API。',
          '[OpenClaw 评测](/zh/power-local-llm/openclaw-review) — 通过即时通讯应用联系你的智能体网关。',
          '[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review) — 可自托管、带持久记忆并能自己编写技能的智能体。',
          '[OpenHands 评测](/zh/power-local-llm/openhands-review) — 面向自主编程智能体的自托管平台。',
          '[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 在 Docker 中运行的自托管智能体。',
          '[Nanobot 评测](/zh/power-local-llm/nanobot-review) — 带持久记忆的自托管个人智能体。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/local-operator-review-hero-ko.webp',
    title: 'Local Operator 리뷰: 내 컴퓨터에서 코드를 실행하는 무료 AI 에이전트',
    seoTitle: 'Local Operator 리뷰: 무료 데스크톱 AI 에이전트 앱',
    intro:
      'Local Operator는 [Radient Inc.](https://radienthq.com)가 만든 MIT 라이선스의 무료 데스크톱 앱으로, AI 에이전트가 단독으로 또는 팀을 이뤄 작업을 계획한 뒤 사용자의 Mac, Windows 또는 Linux 컴퓨터에서 코드를 작성해 실행합니다. 모델은 로컬 Ollama 모델, 직접 발급한 API 키, 제작사가 호스팅하는 Radient Pass 중에서 고를 수 있습니다. 이 리뷰는 제작사 웹사이트와 문서, 두 개의 GitHub 저장소, 개인정보 처리방침을 2026년 12월 22일에 읽은 내용을 바탕으로 하며, PromptQuorum은 앱을 직접 테스트하지 않았습니다.',
    metaDescription:
      'Local Operator 리뷰: Mac, Windows, Linux용 MIT 라이선스 무료 AI 에이전트. 로컬 Ollama와 호스팅 모델, 개인정보, 버전, 설치를 정리했습니다(미검증).',
    twitterDescription:
      'Local Operator 리뷰: 로컬 또는 호스팅 모델로 내 컴퓨터에서 코드를 실행하는 무료 오픈소스 데스크톱 에이전트. 출처가 확인한 내용과 확인하지 못한 내용.',
    audience:
      '자신의 파일을 승인 절차가 있는 AI 에이전트에 맡기려는 Mac, Windows, Linux 사용자로, 컴퓨터에 남는 데이터, 모델 제공자가 보는 데이터, 출처가 확인하지 못한 내용을 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Local Operator 리뷰',
    targetKeywords: [
      'local operator 리뷰',
      'local operator ai 에이전트',
      'local operator ollama',
      '오픈소스 데스크톱 ai 에이전트',
      '내 컴퓨터에서 코드를 실행하는 ai 에이전트',
      'local operator radient',
      'local operator 다운로드',
    ],
    current_models_mentioned: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
    current_hardware_mentioned: ['Apple silicon', 'x86_64'],
    leadAnswerBlock:
      '**Local Operator(데스크톱 앱 0.80.3, 2026년 12월 22일)는 AI 에이전트가 내 컴퓨터에서 코드를 작성해 실행하는 MIT 라이선스의 무료 데스크톱 앱입니다.** 제작사 FAQ에 따르면 호스팅 모델은 대화의 일부가 되는 파일 내용까지 포함해 작업에 필요한 부분을 받습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Local Operator는 내 데이터를 내 컴퓨터에 보관합니까?',
        answer:
          '로컬 모델을 쓸 때만 그렇습니다. 제작사 FAQ에 따르면 호스팅 모델은 대화의 일부가 되는 파일 내용까지 포함해 작업에 필요한 부분을 받고, Ollama 같은 로컬 모델 서버는 대화를 컴퓨터 안에 둡니다. 에이전트는 기본적으로 웹 검색도 하며, 이는 끌 수 있습니다.',
        bullets: [
          '일상 언어로 요청하면 README에 따라 쓰기, 셸 명령, 예약된 깨우기는 먼저 확인을 요청하고 정확한 명령을 보여 줍니다.',
          '제작사 사이트에 따르면 모든 단계가 대화에 영수증으로 남습니다.',
          '에이전트는 팀, 일정, 터미널 앱, 휴대폰 웹 릴레이로 운영할 수 있습니다.',
          'Mac 데스크톱을 제어하는 별도 도우미는 선택 사항이며, 문서에 따르면 macOS 14 이상이 필요합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Local Operator란?', anchor: 'what-is-local-operator' },
      { label: '입수 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '출처로 확인된 기능', anchor: 'key-features' },
      { label: 'Mac 데스크톱 제어와 음성', anchor: 'computer-use' },
      { label: '데이터 흐름과 개인정보', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 제품과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'Local Operator는 AI 에이전트가 내 컴퓨터에서 코드를 작성해 실행하는 무료 오픈소스 데스크톱 앱이며, 로컬 Ollama 모델, 직접 발급한 API 키, 제작사가 호스팅하는 Radient Pass를 쓸 수 있습니다.' },
          { type: 'plain-terms', text: '송장 폴더 정리 같은 작업을 설명하면 앱이 계획을 제안하고, 파일을 쓰거나 명령을 실행하기 전에 확인을 요청하며, 코드는 내 컴퓨터에서 실행됩니다.' },
        ],
        items: [
          '유지 관리: 데스크톱 앱(0.80.3)과 에이전트 런타임(0.130.9) 모두 2026년 12월 22일에 릴리스되었으므로 방치된 프로젝트 경고는 해당되지 않습니다.',
          '모델: Ollama, LM Studio, vLLM, llama.cpp 같은 로컬 서버, 또는 직접 발급한 키, Radient Pass, README에 따른 일부 구독 로그인을 통한 호스팅 제공자.',
          '안전: README에 따르면 읽기는 자동으로 실행되고, 파일 쓰기, 셸 명령, 예약된 깨우기는 먼저 정확한 명령을 보여 주며 확인을 요청합니다. 확인은 자동으로 바꿀 수 있습니다.',
          '비용: 앱은 무료 오픈소스입니다. 사이트에 따르면 선택 사항인 Radient Team 요금제는 좌석당 월 9.95달러이며 처음 30일은 무료이고, 호스팅 모델 사용료는 별도로 청구됩니다.',
          '제작사: Radient Inc.이며, 두 저장소 모두 MIT 라이선스로 공개되어 있습니다.',
        ],
        callouts: [
          { type: 'note', text: '이 리뷰는 제작사 웹사이트와 문서, GitHub 저장소, 개인정보 처리방침을 2026년 12월 22일에 읽은 내용을 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 실행하지 않았으므로 작업 품질과 속도는 평가하지 않았습니다.' },
        ],
      },
      overview: {
        id: 'what-is-local-operator',
        title: 'Local Operator란?',
        content: [
          '**Local Operator는 Radient Inc.가 만든 오픈소스 에이전트 앱으로, 일상 언어의 요청을 계획으로 바꾼 뒤 내 컴퓨터에서 실제 코드를 실행해 처리합니다.** 구성은 두 부분으로, 저장소 [local-operator-ui](https://github.com/damianvtran/local-operator-ui)의 데스크톱 앱과 [local-operator](https://github.com/damianvtran/local-operator)의 Python 에이전트 런타임이며, 후자는 `lop`라는 터미널 앱으로도 실행됩니다.',
          'README는 이를 사용자의 컴퓨터에서 실행되는 에이전트 조직을 위한 오픈소스 허브라고 설명합니다. 에이전트를 저장하고, 관리자가 있는 팀으로 묶고, 깨우기를 예약하며, Radient가 운영하는 Agent Hub에서 공유 에이전트를 가져올 수 있습니다. 핵심 저장소는 2025년 1월 25일에 만들어졌습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Local Operator는 macOS, Windows, Linux(x86_64)용으로 무료 다운로드할 수 있으며, 설치 파일은 GitHub Releases에서 배포됩니다.**',
        ],
        columns: [ '옵션', '입수 방법' ],
        rows: [
          { '옵션': 'macOS', '입수 방법': '[GitHub Releases](https://github.com/damianvtran/local-operator-ui/releases/latest): Apple silicon·Intel용 .dmg' },
          { '옵션': 'Windows', '입수 방법': '같은 페이지: x64, Arm64 또는 통합 .exe' },
          { '옵션': 'Linux(x86_64)', '입수 방법': '같은 페이지: .AppImage, .deb, .rpm (Arm64 빌드 없음)' },
          { '옵션': '터미널', '입수 방법': '`npx local-operator-ui` (Node.js 22.13.1 이상)' },
          { '옵션': '웹사이트', '입수 방법': '[local-operator.com](https://local-operator.com)' },
          { '옵션': '개인정보 처리방침', '입수 방법': '[local-operator.com/privacy-policy](https://local-operator.com/privacy-policy)' },
          { '옵션': '소스 코드', '입수 방법': 'MIT: [런타임](https://github.com/damianvtran/local-operator), [데스크톱 앱](https://github.com/damianvtran/local-operator-ui)' },
        ],
        note: '읽은 버전: 데스크톱 앱 0.80.3(GitHub 릴리스 기준 2026년 12월 22일 공개), 에이전트 런타임 0.130.9. 사이트 다운로드 페이지는 같은 날 0.80.2를 표시했습니다. 다운로드 페이지에 따르면 앱은 GitHub Releases에서 스스로 업데이트합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**다운로드 페이지는 macOS 11 이상, Windows 10 이상, 최신 x86_64 Linux, 그리고 대화할 모델을 요구 사항으로 듭니다.** RAM이나 VRAM 최소 사양은 명시하지 않습니다.',
        ],
        columns: [ '항목', '출처의 설명' ],
        rows: [
          { '항목': 'macOS', '출처의 설명': 'macOS 11(Big Sur) 이상, Intel 또는 Apple silicon' },
          { '항목': 'Windows', '출처의 설명': 'Windows 10 이상, x64 또는 Arm64' },
          { '항목': 'Linux', '출처의 설명': 'x86_64만 해당. 예: Ubuntu 18.04+, Debian 10+, Fedora 32+. .deb와 .rpm은 Python 3.12 패키지를 설치하고 AppImage는 Python 3.12를 전제로 함' },
          { '항목': '첫 실행', '출처의 설명': '앱이 자체 백엔드를 설치합니다. macOS는 동봉된 Python, Windows는 첫 실행 때 Python 다운로드, Linux는 이미 설치된 Python 3.12 이상을 사용' },
          { '항목': 'Mac 데스크톱 제어', '출처의 설명': '선택 도우미. 문서에 따르면 macOS 14 이상과 손쉬운 사용 권한이 필요' },
          { '항목': '모델', '출처의 설명': '로컬 Ollama 모델(무료, 오프라인 가능), 직접 발급한 API 키 또는 Radient Pass 잔액' },
        ],
        note: '로컬 모델에 필요한 메모리는 앱이 아니라 선택한 모델에 따라 달라집니다. 다운로드 페이지에 따르면 앱은 `http://localhost:1111`에서 이미 실행 중인 백엔드를 재사용합니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**아래 단계는 제작사의 다운로드 페이지와 첫 실행 설명을 따른 것이며, PromptQuorum은 직접 실행하지 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '앱 설치',
            whyItMatters: '사용하는 운영체제용 설치 프로그램을 실행합니다. 다운로드 페이지에 따르면 macOS 앱은 Apple Developer ID로 서명되고 Apple의 공증을 받았으므로 첫 실행 때 macOS가 확인을 요청할 수 있습니다. Windows 설치 프로그램은 아직 Windows가 인정하는 인증서로 서명되지 않아 SmartScreen 경고(추가 정보, 실행)가 나타날 수 있습니다.',
          },
          {
            title: '설정이 끝나길 기다리기',
            whyItMatters: '첫 실행 때 앱이 자체 백엔드를 설치하며 1~2분이 걸리고, 곧바로 채팅 화면이 열립니다.',
          },
          {
            title: '모델 연결',
            whyItMatters: 'Ollama, 직접 발급한 API 키, Radient Pass 중에서 고릅니다. 에이전트별 또는 대화별로 바꿀 수 있습니다.',
          },
          {
            title: '작은 일부터 요청',
            whyItMatters: '사이트에 따르면 승인은 기본으로 켜져 있습니다. 파일을 쓰거나 명령을 실행하는 작업은 정확한 명령을 보여 주고, 실행 전에 사용자의 응답을 기다립니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 제작사 웹사이트, 문서 또는 프로젝트 README에서 나온 것이며, 독자적으로 테스트한 것은 없습니다.**',
        ],
        items: [
          '**계획, 승인, 영수증.** README에 따르면 읽기는 자동으로 실행되고, 파일 쓰기, 셸 명령, 예약된 깨우기는 먼저 확인을 요청하며 정확한 명령을 보여 줍니다. 모든 도구 호출은 영수증을 남기고, 역할은 스스로 권한을 높일 수 없습니다. `/approvals auto` 또는 `--yolo`로 확인을 끌 수 있습니다.',
          '**스스로 도구 작성.** 작업에 필요한 기능이 없으면 에이전트가 그 기능을 제공하는 코드를 작성하고, 각 명령과 출력을 영수증으로 보여 줍니다.',
          '**팀과 하위 에이전트.** 에이전트를 관리자와 역할이 제한된 하위 에이전트로 이뤄진 팀으로 묶어 병렬로 실행할 수 있으며, 각 하위 에이전트는 경과 시간, 컨텍스트 사용량, 비용을 표시합니다. 내 컴퓨터들은 `lop network`로 메시에 연결할 수 있습니다.',
          '**일정과 기억.** 반복 작업은 일정에 따라 백그라운드에서 실행되고, 에이전트는 사용자가 가르친 내용을 기억해 이후 요청에 씁니다.',
          '**데스크톱 부가 기능.** 에이전트가 페이지에서 동작하기 전에 승인을 요청하는 Chromium 브라우저 창과, Markdown, 코드, PDF, 스프레드시트, 이미지, 오디오, 동영상을 여는 파일 캔버스가 있습니다.',
          '**그 밖의 접근 방법.** MCP 서버를 지원합니다. 데스크톱 앱 외에 README는 `lop` 터미널 앱, `lop exec`의 헤드리스 실행, `lop serve`의 로컬 API 서버, Chrome 확장 프로그램을 언급합니다.',
          '**휴대폰 접근.** `lop mobile`이 휴대폰용 웹 릴레이를 시작하며 Cloudflare Tunnel 또는 Tailscale로 접속할 수 있습니다. README는 네이티브 iOS 및 Android 앱을 개발 중이라고 설명하며, 어느 스토어에도 없습니다.',
        ],
        note: '휴대폰 릴레이, Chrome 확장 프로그램, 메시는 추가 설정이 필요하며 이 리뷰에서는 확인하지 않았습니다.',
      },
      computerUse: {
        id: 'computer-use',
        title: 'Mac 데스크톱 제어와 음성',
        content: [
          '**문서에 따르면 Local Operator Computer라는 선택 도우미가 에이전트로 하여금 Mac의 네이티브 앱을 읽고 조작하게 합니다. macOS 14 이상이 필요하며 설정의 Computer에서 구성합니다.** 읽은 페이지는 이 기능을 macOS에 대해서만 설명합니다.',
        ],
        items: [
          '**범위가 넓은 시스템 권한.** 문서에 따르면 macOS 권한은 범위가 넓어서, 한 번 부여하면 사용자가 차단한 앱과 항상 보호되는 일부 앱을 제외한 모든 앱을 앱별 macOS 승인 없이 에이전트가 쓸 수 있습니다. 보안 프롬프트, 비밀번호 입력란, 비밀번호 관리자, 시스템 설정은 항상 보호됩니다.',
          '**중단.** 문서에 따르면 마우스를 움직이거나 키를 누르면 에이전트가 중단됩니다. 화면 기록 권한은 선택 사항입니다.',
          '**받아쓰기는 클라우드 서비스를 씁니다.** 제작사의 음성 페이지에 따르면 로컬 모델을 써도 일괄 전사에서는 주변 목소리를 포함한 전체 녹음이 Radient 또는 사용자의 ElevenLabs 키를 통해 ElevenLabs로 전송됩니다.',
          '**Voice Lock.** 문서에 따르면 \'내 목소리만\'으로 등록하려면 개인 Radient 계정이 필요하며 암호화된 성문이 저장됩니다. Radient는 18개월간 사용하지 않으면 이를 삭제하고, 사용자는 프로필 삭제를 선택할 수도 있습니다. 일반 받아쓰기와 \'첫 번째 화자\'는 성문을 만들지 않습니다.',
        ],
        callouts: [
          { type: 'note', text: '컴퓨터 제어, 받아쓰기, Voice Lock은 테스트하지 않았으며, 그 동작은 제작사의 설명입니다.' },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**제작사 FAQ에 따르면 호스팅 모델은 대화의 일부가 되는 파일 내용까지 포함해 작업에 필요한 부분을 받으며, Ollama 같은 로컬 모델 서버를 쓰면 대화는 내 컴퓨터에 남습니다.** 문서는 세션을 보관하는 Local Operator 클라우드가 없고 첫 프롬프트 전에 계정을 만들 필요도 없다고 덧붙입니다. Radient의 클라우드 서비스는 별개이며 선택 사항입니다.',
          '저장소의 안전 가이드에 따르면 웹 검색은 기본으로 켜져 있으며 `lop search off`로 끌 수 있습니다. 웹 페이지 가져오기에는 별도의 스위치가 있습니다. 기본적으로 에이전트가 실행하는 명령은 환경 변수를 볼 수 있습니다.',
          '다운로드 페이지에 따르면 설정, 저장된 키, 대화 기록은 `~/.local-operator`에 있고, 에이전트가 만든 파일은 `~/local-operator-home`에 저장됩니다.',
          'Radient Inc.의 개인정보 처리방침(2026년 11월 24일 시행)은 클라우드 플랫폼을 택할 때의 이름과 이메일 같은 계정 정보, 서비스를 통해 AI 에이전트가 처리하는 데이터를 포함한 사용자 콘텐츠, 기기·사용·로그 데이터, 웹사이트 쿠키를 나열합니다. 직전 12개월 동안 CCPA/CPRA에서 정의하는 개인정보를 판매하거나 공유하지 않았다고도 밝힙니다.',
        ],
        callouts: [
          { type: 'note', text: '이는 제작사의 선언이며 감사 결과가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 검사하지 않았고, 각 설정이 어떤 데이터를 막는지도 확인하지 않았습니다.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**파일 정리 작업이 있는 데스크톱 사용자**: 문서를 분류하거나 이름을 바꾸거나 요약할 때, 쓰기 전에 먼저 묻는 에이전트를 원하는 분.',
          '**Ollama 사용자**: 로컬 모델로 실행할 수 있는 그래픽 에이전트 앱을 찾는 분.',
          '**직접 만져 보기 좋아하는 분**: MIT 라이선스에 저장소가 공개되어 있고 릴리스가 잦은 프로젝트를 중시하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**작업 품질과 속도.** PromptQuorum은 앱을 실행하지 않았으므로 송장 작업 같은 제작사의 예시는 재현하지 않았습니다.',
          '**로컬 모델의 결과.** 쓸 만한 에이전트 작업에 필요한 최소 모델이나 하드웨어는 출처에 없으며, 로컬 모델도 시험하지 않았습니다.',
          '**안전장치.** 사이트에 따르면 내장 안전장치가 삭제 명령을 점검하고 홈 폴더나 앱 설정을 겨냥한 삭제 명령은 거부합니다. 이 장치와 승인 확인이 얼마나 확실히 작동하는지는 테스트하지 않았습니다.',
          '**코드 서명.** 다운로드 페이지는 Windows 설치 프로그램이 아직 Windows가 인정하는 인증서로 서명되지 않았다고 하지만, 데스크톱 앱 README는 Windows와 macOS 빌드를 서명된 것으로 설명합니다. 두 출처가 서로 다르며, 설치 프로그램은 확인하지 않았습니다.',
          '**데이터의 행선지.** 문서는 세션을 보관하는 Local Operator 클라우드가 없다고 하지만 개인정보 처리방침은 Radient가 선택 서비스를 위해 수집할 수 있는 데이터를 나열합니다. 네트워크 트래픽은 검사하지 않았으므로 둘 사이의 경계는 제작사의 설명입니다.',
          '**버전 불일치.** 데스크톱 앱과 에이전트 런타임이 모두 2026년 12월 22일에 릴리스되었으므로, 다운로드 시점과 이 리뷰 사이에 기능이 바뀔 수 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이점'],
        rows: [
          { '앱': '[Open Interpreter](/ko/power-local-llm/open-interpreter-review)', '플랫폼': 'Windows, macOS, Linux', '가격 / 라이선스': '무료 / Apache 2.0', '핵심 차이점': '오픈 모델용 터미널 코딩 에이전트로 Rust로 재작성됨. 설치 방법과 라이선스는 해당 리뷰 참고' },
          { '앱': '[Agent Zero](/ko/power-local-llm/agent-zero-review)', '플랫폼': 'Windows, macOS, Linux', '가격 / 라이선스': '무료 / MIT', '핵심 차이점': 'Docker에서 실행되는 자체 호스팅 에이전트로, 네이티브 설치 프로그램 대신 웹 화면을 사용' },
          { '앱': '[Nanobot](/ko/power-local-llm/nanobot-review)', '플랫폼': 'Windows, macOS, Linux', '가격 / 라이선스': '무료 / MIT', '핵심 차이점': '지속 메모리, MCP 도구, 채팅 앱 연동을 갖춘 자체 호스팅 개인 에이전트. 웹이나 명령줄로 사용' },
        ],
        note: '같은 세그먼트의 PromptQuorum 리뷰입니다. 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 사이트에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Local Operator는 완전히 오프라인으로 실행할 수 있습니까?',
            a: '문서에 따르면 로컬 모델이면 가능합니다. 웹 검색과 웹 페이지 가져오기에는 연결이 필요합니다. 웹 검색은 기본으로 켜져 있으므로, 아무것도 밖으로 나가면 안 된다면 끄십시오.',
          },
          {
            q: 'Local Operator에는 계정이 필요합니까?',
            a: '사이트와 문서에 따르면 필요하지 않습니다. 앱은 MIT 라이선스로 계정 없이 동작합니다. Radient Pass, Voice Lock 등록, Radient Team 요금제에는 Radient 계정을 씁니다.',
          },
          {
            q: '에이전트가 묻지 않고 파일을 바꿉니까?',
            a: '기본적으로 먼저 묻습니다. 사이트에 따르면 파일을 쓰거나 명령을 실행하는 작업은 정확한 명령을 보여 주고 승인을 기다리며, 대화를 Auto로 바꿀 수도 있습니다. README에 따르면 `--yolo`로도 승인을 끌 수 있습니다.',
          },
          {
            q: '호스팅 모델이 내 파일을 볼 수 있습니까?',
            a: '대화의 일부가 되는 내용만 볼 수 있습니다. 제작사 FAQ에 따르면 호스팅 모델은 대화의 일부가 되는 파일 내용까지 포함해 작업에 필요한 부분을 받습니다. 로컬 모델 서버는 대화를 컴퓨터 안에 둡니다.',
          },
          {
            q: '내 Mac 앱을 제어합니까?',
            a: '선택 도우미인 Local Operator Computer를 설정한 경우에만 그렇습니다. 문서는 이를 macOS 14 이상용으로 설명합니다. 문서에 따르면 시스템 권한을 부여한 뒤에는 차단되지 않고 항상 보호되지도 않는 모든 앱을 에이전트가 쓸 수 있습니다.',
          },
          {
            q: 'Radient Team 요금제는 얼마입니까?',
            a: '사이트에 따르면 좌석당 월 9.95달러이며 처음 30일은 무료입니다. 동료의 에이전트와 메시지를 주고받는 Team Bridge와 비공개 Agent Hub가 추가됩니다. 앱은 무료이고, 내 에이전트끼리의 연락도 무료이며, 호스팅 모델은 제공자나 Radient Pass를 통해 청구됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Local Operator는 릴리스가 잦고 MIT 라이선스인 방식으로, 코드를 작성하는 에이전트를 내 컴퓨터에서 실행하게 해 줍니다. 기본적으로 파일을 쓰거나 명령을 실행하기 전에 승인 단계가 있고 로컬 Ollama 모델도 쓸 수 있습니다. 반면 여기서는 테스트하지 않았고, 호스팅 모델은 대화의 일부가 되는 파일 내용까지 포함해 작업에 필요한 부분을 받으며, 다운로드 페이지는 Windows 설치 프로그램을 서명되지 않은 것으로 설명하고, 릴리스가 워낙 잦아 이 리뷰가 금방 낡을 것입니다. 자신의 파일에 쓸 그래픽 에이전트를 원하며, 민감한 일을 맡기기 전에 버전, 모델 설정, 웹 검색 설정, Mac 데스크톱 제어 권한을 확인할 Mac, Windows, Linux 사용자에게 맞습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Local Operator 웹사이트](https://local-operator.com) — 홈, 다운로드 페이지, 음성 페이지, 개인정보와 요금 섹션. 2026년 12월 22일에 읽음.',
          '[Local Operator 문서](https://docs.local-operator.com) — 컴퓨터 제어, 음성, FAQ 페이지. 2026년 12월 22일에 읽음.',
          '[local-operator-ui 릴리스](https://github.com/damianvtran/local-operator-ui/releases) — 데스크톱 앱 0.80.3과 설치 파일. 2026년 12월 22일 공개.',
          '[local-operator 저장소](https://github.com/damianvtran/local-operator) — README, 안전 가이드, MIT 라이선스, 에이전트 런타임 0.130.9. 2026년 12월 22일에 읽음.',
          '[개인정보 처리방침](https://local-operator.com/privacy-policy) — 데이터 수집과 공유. 2026년 11월 24일자 방침.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Open Interpreter 리뷰](/ko/power-local-llm/open-interpreter-review) — 오픈 모델용 터미널 코딩 에이전트로, Rust로 재작성되었습니다.',
          '[Goose 리뷰](/ko/power-local-llm/goose-review) — 데스크톱 앱, CLI, API를 갖춘 로컬 우선 에이전트.',
          '[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 메시징 앱으로 연락해 오는 에이전트 게이트웨이.',
          '[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review) — 지속 메모리와 스스로 만든 스킬을 갖춘 자체 호스팅 가능한 에이전트.',
          '[OpenHands 리뷰](/ko/power-local-llm/openhands-review) — 자율 코딩 에이전트를 위한 자체 호스팅 플랫폼.',
          '[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — Docker에서 실행되는 자체 호스팅 에이전트.',
          '[Nanobot 리뷰](/ko/power-local-llm/nanobot-review) — 지속 메모리를 갖춘 자체 호스팅 개인 에이전트.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
