// Bodega One Code Review 2026 — local-first BYOLLM coding IDE
// Slug: bodega-one-code-review-2026
// Sources: bodegaone.ai, www.bodegaone.ai, github.com/BodegaoneAI/bodegaone-releases

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/bodega-one-code-review-2026-hero-en.webp',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-03',
    educationalLevel: 'Intermediate',
    audience: 'Developers evaluating a local-first AI coding IDE that lets them choose their own LLM provider instead of being locked to one vendor',
    primaryTerm: 'Bodega One Code',
    title: 'Bodega One Code Review: A Local-First BYOLLM Coding IDE',
    seoTitle: 'Bodega One Code Review: BYOLLM Coding IDE',
    intro:
      'Bodega One Code is a coding IDE that bundles a code editor, an AI chat panel, and an autonomous coding agent into one application that runs on your own machine. The distinguishing idea is "Bring Your Own LLM" (BYOLLM): instead of shipping with one fixed model provider, Bodega One Code lets you point it at Ollama, LM Studio, llama.cpp, or a cloud API like OpenAI or Anthropic, and — according to the product — switch between them without restarting. This review covers what the IDE includes, how the provider system and the agent work according to Bodega One Code\'s own product pages, what the current pricing and licensing terms are, and how it compares to other local-capable coding tools like Continue.dev, Cline, and Aider.',
    metaDescription:
      'Bodega One Code review: a local-first coding IDE with BYOLLM provider switching, a Monaco editor, and an autonomous agent. Pricing, licensing, air-gap mode, and how it compares to Continue.dev, Cline, and Aider.',
    twitterDescription:
      'Bodega One Code review 2026: local-first coding IDE, BYOLLM across 10+ providers, Monaco editor, autonomous agent, air-gap mode. Pricing, licensing, and how it stacks up against Continue.dev, Cline, and Aider.',
    readTime: '10 min read',
    targetKeywords: [
      'bodega one code review',
      'bodega one code ide',
      'byollm coding ide',
      'bodega one code pricing',
      'bodega one code vs cursor',
    ],
    leadAnswerBlock:
      '**Bodega One Code is worth evaluating if you want one local application that combines a code editor, AI chat, and an autonomous coding agent, and you want to choose which LLM powers it rather than being locked to a single vendor.** It supports Bring Your Own LLM (BYOLLM) with local runtimes such as Ollama, LM Studio, llama.cpp, and vLLM and cloud APIs such as OpenAI and Anthropic, and the vendor states you can switch providers without restarting the app. It is in open beta, and the [vendor\'s pricing page](https://bodegaone.ai/pricing) states it is free for personal and commercial work, with no license key, tiers, or machine limits. The page does not say whether it stays free after the full launch.',
    quickAnswerTop: {
      en: {
        question: 'Should I use Bodega One Code for local-first AI coding?',
        answer:
          'Use Bodega One Code if you want a single desktop IDE that runs an editor, AI chat, and an autonomous coding agent locally while letting you pick the LLM provider — local (Ollama, LM Studio, llama.cpp) or cloud (OpenAI, Anthropic, Groq). Weigh it against Continue.dev, Cline, or Aider if you already work inside VS Code and want an extension instead of a separate application, and note that the Quality Enforcement Layer and agentic orchestration are proprietary, not open source.',
        bullets: [
          'BYOLLM: 10+ provider presets, including Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Bodega One Code states providers can be switched without restarting the IDE.',
          'Monaco-based editor, tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools according to the vendor docs.',
          'Vendor-described verification loop (compile checks, tests, repair) and an air-gap mode with 27 enforcement layers as of beta.55; PromptQuorum has not tested either.',
          'Free during the open beta for personal and commercial work, with no license key or subscription. Cloud model providers bill you directly.',
          'Closed source: the app is developed in a private repository, and the vendor changelog says the source licensing is still being decided.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'What Is Bodega One Code?', anchor: 'what-is-bodega-one-code' },
      { label: 'Latest Version and Requirements', anchor: 'latest-version' },
      { label: 'Which LLM Providers Does It Support?', anchor: 'byollm-providers' },
      { label: 'What Does the Editor Include?', anchor: 'editor-and-tooling' },
      { label: 'What Is the Verification Loop?', anchor: 'quality-enforcement-loop' },
      { label: 'How Does Air-Gap Mode Work?', anchor: 'air-gap-mode' },
      { label: 'Pricing and Licensing', anchor: 'licensing-and-pricing' },
      { label: 'Trade-Offs', anchor: 'tradeoffs' },
      { label: 'Bodega One Code vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'Who Should Not Use It', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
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
          {
            type: 'one-sentence',
            text: 'Bodega One Code is a local-first AI coding IDE that lets developers bring their own LLM — through 10+ provider presets spanning local runtimes like Ollama and llama.cpp and cloud APIs like OpenAI and Anthropic — to power an in-editor chat and autonomous coding agent, with an optional air-gap mode for fully offline use.',
          },
          {
            type: 'plain-terms',
            text: 'It is a code editor, an AI chat panel, and an AI agent that can edit files and run commands, bundled into one desktop app, where you choose which AI model — running on your machine or in the cloud — does the work.',
          },
        ],
        items: [
          'Combines a code editor, AI chat, and an autonomous coding agent in one local application; positioned around "Bring Your Own LLM" (BYOLLM).',
          '10+ provider presets: Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Providers can reportedly be switched without restarting the application.',
          'Monaco-based editor (the same open-source editor component that powers VS Code), tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools.',
          'Vendor-described 5-step verification loop runs after every agent change: syntax checks, type checks, and tests, before the change is marked complete.',
          'Air-gap mode uses 27 enforcement layers as of beta.55 to block the app\'s outbound network paths, according to Bodega One Code.',
          'Free during the open beta for personal and commercial work: no license key, no tiers, no machine limits, no subscription.',
          'Closed source. The releases repository README mentions a Business Source License after distribution; the changelog says the source licensing is still being decided.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review describes what Bodega One Code publishes about itself on bodegaone.ai and its GitHub releases repository ([github.com/BodegaoneAI/bodegaone-releases](https://github.com/BodegaoneAI/bodegaone-releases)). PromptQuorum has not independently benchmarked the verification loop, the air-gap mode, or provider-switching latency, and no affiliate or commercial relationship exists between PromptQuorum and Bodega One Code.',
          },
        ],
      },
      whatIs: {
        id: 'what-is-bodega-one-code',
        title: 'What Is Bodega One Code?',
        content: [
          '**Bodega One Code is a desktop coding IDE that bundles an editor, an AI chat interface, and an autonomous coding agent, designed around the idea that the developer — not the vendor — chooses which LLM does the work.** Bodega One Code calls this approach "Bring Your Own LLM" (BYOLLM): the application itself is the interface and the tooling layer, while the model that answers chat questions or drives the coding agent can be a fully local model or a hosted cloud API, selected by the user.',
          'This is a different default from IDEs that ship tied to one model family. Because Bodega One Code separates the interface from the model provider, a developer can start on a cloud model like OpenAI or Anthropic for maximum capability, then move the same workflow to a local runtime such as Ollama or llama.cpp when working offline or on sensitive code, without switching applications.',
          'The product is distributed via bodegaone.ai (also reachable at www.bodegaone.ai), with release builds tracked on GitHub at github.com/BodegaoneAI/bodegaone-releases.',
        ],
      },
      requirements: {
        id: 'latest-version',
        title: 'Which Version Is Current and What Does It Need?',
        content: [
          '**The latest release is v1.0.0-beta.55, published on December 11, 2026** ([GitHub releases](https://github.com/BodegaoneAI/bodegaone-releases/releases)). The app is updated often and is still a beta.',
          'It runs on Windows 10 or later (64-bit), macOS 12 or later, and Linux. The vendor names 8 GB of RAM as the minimum, 16–32 GB for comfortable agent runs with mid-size local models, and 10 GB of free disk. A GPU is not required, but small models on CPU are limited.',
        ],
      },
      byollmProviders: {
        id: 'byollm-providers',
        itemHeadings: true,
        title: 'Which LLM Providers Does Bodega One Code Support?',
        content: [
          '**Bodega One Code ships with built-in provider presets for both local inference runtimes and cloud APIs; its changelog counted 36 presets in beta.38.** Selecting a preset points the editor, chat, and agent at that provider, and the vendor states the change takes effect without a restart. A custom OpenAI-compatible endpoint can also be added.',
        ],
        columns: ['Provider', 'Category', 'What it is'],
        rows: [
          { 'Provider': 'Ollama', 'Category': 'Local runtime', 'What it is': 'Popular local model server; a common default for running open-weight models on a personal machine.' },
          { 'Provider': 'LM Studio', 'Category': 'Local runtime', 'What it is': 'Desktop app for downloading and serving local models through an OpenAI-compatible local API.' },
          { 'Provider': 'llama.cpp', 'Category': 'Local runtime', 'What it is': 'The C/C++ inference engine that underlies many local-model tools; can be run directly as a server.' },
          { 'Provider': 'vLLM', 'Category': 'Local runtime', 'What it is': 'High-throughput inference server typically used for self-hosted or workstation/server-grade local deployments.' },
          { 'Provider': 'LocalAI', 'Category': 'Local runtime', 'What it is': 'Self-hosted, OpenAI-API-compatible inference server for running open models locally.' },
          { 'Provider': 'KoboldCpp', 'Category': 'Local runtime', 'What it is': 'A llama.cpp-based local inference server originally popular in the local-roleplay and creative-writing community.' },
          { 'Provider': 'GPT4All', 'Category': 'Local runtime', 'What it is': 'Desktop app and local inference engine for running open-weight models without a cloud connection.' },
          { 'Provider': 'MLX', 'Category': 'Local runtime', 'What it is': 'Apple\'s array-computation framework used to run local models efficiently on Apple Silicon.' },
          { 'Provider': 'Jan', 'Category': 'Local runtime', 'What it is': 'Open-source, ChatGPT-style desktop app for running local models via a bundled or external inference engine.' },
          { 'Provider': 'OpenAI', 'Category': 'Cloud API', 'What it is': 'Hosted API access to OpenAI\'s GPT model family; requires an OpenAI API key and internet access.' },
          { 'Provider': 'Anthropic', 'Category': 'Cloud API', 'What it is': 'Hosted API access to Anthropic\'s Claude model family; requires an Anthropic API key and internet access.' },
          { 'Provider': 'Groq', 'Category': 'Cloud API', 'What it is': 'Hosted inference API known for low-latency serving of open-weight models on custom LPU hardware.' },
          { 'Provider': 'Together AI', 'Category': 'Cloud API', 'What it is': 'Hosted inference API offering a catalog of open-weight models on shared cloud infrastructure.' },
          { 'Provider': 'OpenRouter', 'Category': 'Cloud API', 'What it is': 'Hosted API router that proxies requests to many underlying model providers through one endpoint and key.' },
        ],
        note: 'The table lists a selection. Later presets include xAI, Cerebras, SambaNova, DeepInfra, Novita, Nebius, TabbyAPI, and SGLang ([changelog](https://bodegaone.ai/changelog)). Presets can change between releases.',
      },
      editorTooling: {
        id: 'editor-and-tooling',
        title: 'What Does the Editor and Tooling Include?',
        content: [
          '**The core editor in Bodega One Code is built on Monaco, the same open-source editor component that powers Visual Studio Code**, so syntax highlighting, multi-file editing, and keyboard-driven navigation should feel familiar to anyone coming from VS Code or a VS Code fork.',
        ],
        items: [
          '**Tab autocomplete** — inline, model-driven code completion triggered as you type, similar in concept to the completion features in Copilot-style tools.',
          '**Git integration** — source-control operations are available inside the IDE rather than requiring a separate terminal or Git client.',
          '**34+ built-in tools** — the vendor docs list tools for file operations, shell commands, web search, memory, and more, which the agent can call during a task.',
          '**Chat plus agent, same application** — the chat interface for asking questions and the autonomous agent for making multi-step changes both run inside the same app and can use the same configured LLM provider.',
          '**MCP, CLI, and parallel agents** — MCP servers add more tools, a command-line version (Bodega One Code CLI) is available, and sub-agents can work in their own copy of the project, with changes waiting for your review.',
        ],
      },
      qualityEnforcement: {
        id: 'quality-enforcement-loop',
        title: 'What Is the 5-Step Verification Loop?',
        content: [
          '**Bodega One Code describes a verification loop, the Quality Enforcement Layer (QEL), that checks agent-made code with compiler and test commands.** According to the [vendor docs](https://bodegaone.ai/docs/code/qel-verification), it builds a checklist from your request, scores the output, runs compile and test gates for supported languages, and sends repair instructions when the score is too low. PromptQuorum has not tested its accuracy, false-positive rate, or effect on task time.',
          'The practical implication, according to the vendor\'s description, is that the agent is expected to catch broken syntax, type errors, and failing tests itself, rather than leaving that verification entirely to the developer after the fact. Whether that holds up depends on the project\'s language, test coverage, and configuration — none of which this review has tested directly.',
          'The Quality Enforcement Layer and the agentic orchestration around it are proprietary. A missing toolchain is scored as neutral and languages without a proof gate are reported as not verified, so a pass is not a guarantee.',
        ],
      },
      airGap: {
        id: 'air-gap-mode',
        title: 'How Does Air-Gap Mode Work?',
        content: [
          '**Bodega One Code offers an air-gap mode that, according to the vendor, checks 27 separate network paths as of beta.55, including web tools, update checks, cloud models, Git pushes, and remote MCP servers.** It is meant for work where code and prompts must stay on the local machine, so model endpoints must be local (for example Ollama, LM Studio, or llama.cpp).',
          'PromptQuorum has not tested these layers. The vendor itself notes that air-gap mode sets no operating-system firewall rules, that network shell commands are blocked by pattern (a script that downloads on its own is not caught), and that its attestation is evidence, not proof ([air-gap page](https://bodegaone.ai/air-gap)). If you have a real no-egress requirement, verify with a firewall or network monitor.',
        ],
      },
      licensingPricing: {
        id: 'licensing-and-pricing',
        itemHeadings: true,
        title: 'What Does Bodega One Code Cost, and What Is the License?',
        content: [
          '**Bodega One Code is in open beta, and the vendor states it is free to use for personal and commercial work.** No license key, account tier, or machine limit is listed. Cloud model providers charge you directly for API use. Some directory listings still show a one-time $39 Pro price; the [changelog](https://bodegaone.ai/changelog) says in beta.39 that this wording was removed.',
        ],
        columns: ['Plan', 'Price', 'Machines', 'Notes'],
        rows: [
          { 'Plan': 'Open beta (current)', 'Price': 'Free', 'Machines': 'No limit stated', 'Notes': 'Personal and commercial use; no license key' },
          { 'Plan': 'After full launch', 'Price': 'Not stated', 'Machines': 'Not stated', 'Notes': 'The vendor announces the full launch for later this year' },
        ],
        note: 'The app is closed source. The only restriction the changelog names is not to redistribute, resell, or rebrand it, and source licensing is still being decided. Confirm current terms on [bodegaone.ai](https://bodegaone.ai/pricing), since beta terms can change.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in practice', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'Provider choice (BYOLLM)',
            'What it means in practice': 'You are not locked into one model vendor — switch between local and cloud providers as a project or budget requires.',
            'Limitation / caveat': 'Output quality still depends entirely on the chosen model; a small local model will not match a frontier cloud model\'s reasoning.',
          },
          {
            'Benefit': 'One application for editor, chat, and agent',
            'What it means in practice': 'No context-switching between a separate editor and a separate AI chat tool.',
            'Limitation / caveat': 'It is a standalone application, not a VS Code extension — moving from an existing VS Code setup means adopting a new app rather than adding a plugin.',
          },
          {
            'Benefit': 'Local-first, with an air-gap option',
            'What it means in practice': 'Can be set to use only local models, with air-gap mode blocking the app\'s own outbound paths.',
            'Limitation / caveat': 'Air-gap effectiveness and the verification loop\'s accuracy are vendor claims that this review did not independently test.',
          },
          {
            'Benefit': 'No subscription pricing',
            'What it means in practice': 'The open beta is free for personal and commercial work, and there is no subscription.',
            'Limitation / caveat': 'The vendor does not say whether the app stays free after the full launch.',
          },
          {
            'Benefit': '34+ built-in tools plus MCP',
            'What it means in practice': 'File, shell, and web tools work out of the box, and MCP servers can add more.',
            'Limitation / caveat': 'More tools mean more permissions to review; in Act mode the agent runs without approval prompts.',
          },
          {
            'Benefit': 'Familiar editing surface',
            'What it means in practice': 'The Monaco-based editor and tab autocomplete should feel immediately familiar to VS Code users.',
            'Limitation / caveat': 'The Quality Enforcement Layer and agentic orchestration are proprietary — you cannot inspect or modify how the verification loop works internally.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Bodega One Code vs. Continue.dev, Cline, and Aider',
        columns: ['Tool', 'Link', 'Form factor', 'Model choice', 'Local-first design', 'Key difference'],
        rows: [
          {
            'Tool': 'Bodega One Code',
            'Link': '[bodegaone.ai](https://bodegaone.ai)',
            'Form factor': 'Standalone desktop IDE (editor + chat + agent in one app)',
            'Model choice': 'BYOLLM: 10+ presets, local and cloud',
            'Local-first design': 'Built around local providers, with an optional air-gap mode',
            'Key difference': 'One application replaces the editor, not just an AI layer added to an existing one; core agent components are proprietary.',
          },
          {
            'Tool': 'Continue.dev',
            'Link': '[docs.continue.dev](https://docs.continue.dev)',
            'Form factor': 'Open-source extension for VS Code and JetBrains; repository no longer maintained',
            'Model choice': 'Configurable to local (Ollama, LM Studio) or cloud providers',
            'Local-first design': 'Depends entirely on the configured provider; no dedicated air-gap feature',
            'Key difference': 'Adds AI to an editor you already use. Its [repository](https://github.com/continuedev/continue) says 2.0.0 was the final release.',
          },
          {
            'Tool': 'Cline',
            'Link': '[cline.bot](https://cline.bot)',
            'Form factor': 'Open-source autonomous-agent extension for VS Code',
            'Model choice': 'Configurable to local or cloud providers via API-compatible endpoints',
            'Local-first design': 'Depends on the configured provider',
            'Key difference': 'Agent-focused extension with human-in-the-loop approval for file edits and commands, inside VS Code.',
          },
          {
            'Tool': 'Aider',
            'Link': '[aider.chat](https://aider.chat)',
            'Form factor': 'Open-source, terminal-based AI pair-programming tool',
            'Model choice': 'Configurable to local or cloud providers via API-compatible endpoints',
            'Local-first design': 'Depends on the configured provider; no GUI editor of its own',
            'Key difference': 'Command-line workflow built around Git commits, with no bundled editor UI.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Bodega One Code',
        items: [
          '**Developers who want one app instead of an editor plus a separate AI layer.** If maintaining a VS Code extension stack for AI features feels like friction, a single bundled IDE with editor, chat, and agent may be simpler to set up and maintain.',
          '**Developers who want to switch between local and cloud models on the same project.** BYOLLM support across 10+ presets means you can prototype against a cloud model and move to a local one (or the reverse) without changing tools.',
          '**Teams evaluating local-first tooling for cost or privacy reasons.** Running fully against a local provider like Ollama or llama.cpp keeps code and prompts off third-party servers, and the optional air-gap mode targets stricter no-egress requirements.',
          '**Users who do not want a subscription.** The app is currently free in open beta, and there is no subscription; cloud API usage is billed by the model provider.',
          '**Early adopters comfortable evaluating beta software.** The current open-beta window gives free access, including commercial use, to test the IDE before committing to it long-term.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use Bodega One Code',
        items: [
          '**Developers who want to stay inside VS Code itself.** Bodega One Code is a separate application, not a VS Code extension. If you want AI features in your existing VS Code setup, Cline fits that model better.',
          '**Teams that require fully open-source tooling end to end.** The Quality Enforcement Layer and agentic orchestration are proprietary, and a Business Source License applies to some components after distribution — teams that need every layer to be open source (as with Aider, Continue.dev, or Cline) should evaluate the license terms first.',
          '**Anyone who needs the verification loop or air-gap claims independently audited before relying on them.** This review reports what Bodega One Code publishes; PromptQuorum has not benchmarked the verification loop or security-tested air-gap mode. Regulated or high-security environments should run their own checks.',
          '**Developers who want a mature terminal tool with open source code.** Bodega One Code now has a command-line version, but its source is private; Aider is an open-source terminal tool.',
          '**Anyone who needs a long-term price commitment.** The app is free in open beta, but the vendor does not state the terms after the full launch.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is Bodega One Code?',
            a: 'Bodega One Code is a desktop coding IDE that combines a code editor, an AI chat panel, and an autonomous coding agent in one local application. Its distinguishing feature is BYOLLM (Bring Your Own LLM): the developer chooses which model provider — local or cloud — powers the chat and the agent.',
          },
          {
            q: 'What does BYOLLM mean?',
            a: 'BYOLLM stands for "Bring Your Own LLM." Instead of the IDE shipping tied to one model vendor, Bodega One Code lets you connect it to a provider of your choice — a local runtime like Ollama or llama.cpp, or a cloud API like OpenAI or Anthropic — through built-in provider presets.',
          },
          {
            q: 'Which LLM providers does Bodega One Code support?',
            a: 'Bodega One Code ships with 10+ provider presets: Ollama, LM Studio, llama.cpp, vLLM, LocalAI, KoboldCpp, GPT4All, MLX, and Jan for local inference, plus OpenAI, Anthropic, Groq, Together AI, and OpenRouter for cloud APIs. Bodega One Code states you can switch between them without restarting the app.',
          },
          {
            q: 'Is Bodega One Code free?',
            a: 'Yes, during the open beta. The vendor states it is free for personal and commercial work, with no license key, tiers, or machine limits. It does not say whether that stays the case after the full launch, which it announces for later this year. You pay cloud model providers directly.',
          },
          {
            q: 'Is Bodega One Code open source?',
            a: 'No. The app is developed in a private repository. The releases repository README mentions a Business Source License after distribution and keeps the Quality Enforcement Layer and agentic orchestration proprietary, while the changelog says the source licensing is still being decided. For open-source options, look at Cline or Aider.',
          },
          {
            q: 'What editor does Bodega One Code use?',
            a: 'Bodega One Code is built on Monaco, the same open-source editor component used by Visual Studio Code, and adds tab autocomplete, Git integration, and 34+ built-in tools for the agent.',
          },
          {
            q: 'What is the 5-step verification loop?',
            a: 'It is a quality-check process Bodega One Code describes running after every agent-made change — covering syntax checks, type checks, and tests — before the change is marked complete. This is the vendor\'s own description of its Quality Enforcement Layer; PromptQuorum has not independently benchmarked its accuracy.',
          },
          {
            q: 'What is air-gap mode in Bodega One Code?',
            a: 'Air-gap mode is a setting that, according to the vendor, checks 27 separate network paths as of beta.55 to block outbound connections. It sets no operating-system firewall rules, and PromptQuorum has not tested it, so verify this yourself where no data may leave the machine.',
          },
          {
            q: 'How does Bodega One Code compare to Continue.dev, Cline, or Aider?',
            a: 'Cline is an open-source agent extension for VS Code that also offers a command-line version. Continue.dev is an open-source extension whose repository says it is no longer actively maintained. Aider is an open-source terminal tool. Bodega One Code is a standalone, closed-source application that bundles the editor with chat and an agent.',
          },
          {
            q: 'Can I use Bodega One Code fully offline?',
            a: 'Yes, if you use a local model (for example through Ollama, LM Studio, llama.cpp, vLLM, or Jan) and enable air-gap mode, which the vendor says blocks the app\'s outbound connections through 27 layers as of beta.55. Cloud models need an internet connection and are refused while air-gap mode is on.',
          },
          {
            q: 'Does Bodega One Code support MCP?',
            a: 'Yes. The vendor documentation says tools from connected MCP (Model Context Protocol) servers are registered alongside the built-in tools, and air-gap mode refuses remote and network-dependent MCP servers.',
          },
          {
            q: 'Which systems does Bodega One Code run on?',
            a: 'The [download page](https://bodegaone.ai/download) lists Windows 10 or later (64-bit), macOS 12 or later (Apple Silicon and Intel), and Linux (AppImage or .deb). It names 8 GB of RAM as the minimum, 16–32 GB for comfortable agent runs with mid-size local models, and 10 GB of free disk.',
          },
          {
            q: 'Does Bodega One Code send telemetry or need an account?',
            a: 'The vendor documentation states there is no usage analytics and no crash reporting. Beta builds ask for an email address on an activation screen and add it to the beta mailing list; air-gap mode disables that. With a cloud model, your prompts and code context go to that provider.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Bodega One Code\'s core idea — one local application that bundles an editor, AI chat, and an autonomous agent, with the model provider left up to the developer — suits developers who do not want to assemble that setup from extensions. The provider list covers the major local runtimes and cloud APIs, MCP servers extend the built-in tools, and the app is currently free in open beta for personal and commercial work. The verification loop and the 27-layer air-gap mode are vendor descriptions that PromptQuorum has not tested, the source is private, and terms after the full launch are not stated. Developers who accept that can try it during the beta; developers who need an open-source stack or want to stay inside VS Code are better served by Cline or Aider.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Bodega One Code official site](https://bodegaone.ai) — product overview, BYOLLM provider list, pricing and licensing terms.',
          '[Bodega One Code (www)](https://www.bodegaone.ai) — mirrored product site.',
          '[Bodega One Code releases on GitHub](https://github.com/BodegaoneAI/bodegaone-releases) — release notes and build history.',
          '[Bodega One Code pricing](https://bodegaone.ai/pricing) and [download page](https://bodegaone.ai/download) — beta terms, platforms, and system requirements.',
          '[Bodega One Code docs](https://bodegaone.ai/docs), [air-gap page](https://bodegaone.ai/air-gap), and [changelog](https://bodegaone.ai/changelog) — tools, verification, air-gap mode, and release history.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Continue.dev vs. Cline vs. Aider](/power-local-llm/continue-dev-vs-cline-vs-aider-local) — three open-source local coding tools that plug into an existing editor instead of replacing it.',
          '[Best Local Coding Models in 2026](/power-local-llm/best-local-coding-models-2026) — the model layer: which open-weight models to point a BYOLLM tool like Bodega One Code at.',
          '[Local AI Agents With MCP in 2026](/power-local-llm/local-ai-agents-with-mcp) — for readers comparing Bodega One Code\'s built-in tool list to an open MCP-based tool ecosystem.',
          '[Replace GitHub Copilot With a Local LLM](/power-local-llm/replace-github-copilot-with-local-llm) — broader context on moving AI coding assistance to local or self-hosted models.',
          '[Power Local LLM Hub](/power-local-llm) — full guide library.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/bodega-one-code-review-2026-hero-de.webp',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-03',
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die eine lokal-first KI-Coding-IDE evaluieren, bei der sie selbst den LLM-Anbieter wählen können, statt an einen Anbieter gebunden zu sein',
    primaryTerm: 'Bodega One Code',
    title: 'Bodega-One-Code-Rezension: Eine lokal-first BYOLLM-Coding-IDE',
    seoTitle: 'Bodega-One-Code-Rezension: BYOLLM-Coding-IDE',
    intro:
      'Bodega One Code ist eine Coding-IDE, die einen Code-Editor, ein KI-Chat-Fenster und einen autonomen Coding-Agenten in einer Anwendung bündelt, die auf dem eigenen Rechner läuft. Das zentrale Konzept ist „Bring Your Own LLM" (BYOLLM): Statt fest an einen Modellanbieter gebunden zu sein, lässt sich Bodega One Code auf Ollama, LM Studio, llama.cpp oder eine Cloud-API wie OpenAI oder Anthropic ausrichten — laut Hersteller lässt sich dabei zwischen Anbietern wechseln, ohne die Anwendung neu zu starten. Diese Rezension beschreibt, was die IDE laut den eigenen Produktseiten von Bodega One Code enthält, wie das Anbieter- und Agentensystem funktioniert, welche Preis- und Lizenzbedingungen aktuell gelten und wie das Tool im Vergleich zu anderen lokal-fähigen Coding-Tools wie Continue.dev, Cline und Aider abschneidet.',
    metaDescription:
      'Bodega-One-Code-Rezension: eine lokal-first Coding-IDE mit BYOLLM-Anbieterwechsel, Monaco-Editor und autonomem Agenten. Preise, Lizenz, Air-Gap-Modus und Vergleich mit Continue.dev, Cline und Aider.',
    twitterDescription:
      'Bodega-One-Code-Rezension 2026: lokal-first Coding-IDE, BYOLLM über 10+ Anbieter, Monaco-Editor, autonomer Agent, Air-Gap-Modus. Preise, Lizenz und Vergleich mit Continue.dev, Cline und Aider.',
    readTime: '10 Min. Lesezeit',
    targetKeywords: [
      'bodega one code test',
      'bodega one code ide',
      'byollm coding ide',
      'bodega one code preis',
      'bodega one code vs cursor',
    ],
    leadAnswerBlock:
      '**Bodega One Code ist einen Blick wert, wenn Sie eine lokale Anwendung mit Code-Editor, KI-Chat und autonomem Coding-Agenten wollen und selbst wählen möchten, welches LLM sie antreibt.** Die App unterstützt Bring Your Own LLM (BYOLLM) mit lokalen Laufzeiten wie Ollama, LM Studio, llama.cpp und vLLM sowie Cloud-APIs wie OpenAI und Anthropic; laut Hersteller lässt sich der Anbieter ohne Neustart wechseln. Sie befindet sich in der offenen Beta, und die [Preisseite des Herstellers](https://bodegaone.ai/pricing) nennt sie kostenlos für private und kommerzielle Arbeit, ohne Lizenzschlüssel, Stufen oder Gerätelimit. Ob das nach dem vollständigen Start so bleibt, steht dort nicht.',
    quickAnswerTop: {
      en: {
        question: 'Should I use Bodega One Code for local-first AI coding?',
        answer:
          'Use Bodega One Code if you want a single desktop IDE that runs an editor, AI chat, and an autonomous coding agent locally while letting you pick the LLM provider — local (Ollama, LM Studio, llama.cpp) or cloud (OpenAI, Anthropic, Groq). Weigh it against Continue.dev, Cline, or Aider if you already work inside VS Code and want an extension instead of a separate application, and note that the Quality Enforcement Layer and agentic orchestration are proprietary, not open source.',
        bullets: [
          'BYOLLM: 10+ provider presets, including Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Bodega One Code states providers can be switched without restarting the IDE.',
          'Monaco-based editor, tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools according to the vendor docs.',
          'Vendor-described verification loop (compile checks, tests, repair) and an air-gap mode with 27 enforcement layers as of beta.55; PromptQuorum has not tested either.',
          'Free during the open beta for personal and commercial work, with no license key or subscription. Cloud model providers bill you directly.',
          'Closed source: the app is developed in a private repository, and the vendor changelog says the source licensing is still being decided.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Sollte ich Bodega One Code für lokal-first KI-Coding nutzen?',
        answer:
          'Nutzen Sie Bodega One Code, wenn Sie eine einzelne Desktop-IDE wollen, die Editor, KI-Chat und einen autonomen Coding-Agenten lokal ausführt und dabei den LLM-Anbieter frei wählbar lässt — lokal (Ollama, LM Studio, llama.cpp) oder Cloud (OpenAI, Anthropic, Groq). Vergleichen Sie es mit Continue.dev, Cline oder Aider, wenn Sie bereits in VS Code arbeiten und eine Erweiterung statt einer eigenständigen Anwendung möchten, und beachten Sie, dass die Quality Enforcement Layer und die agentische Orchestrierung proprietär sind, nicht Open Source.',
        bullets: [
          'BYOLLM: 10+ Anbieter-Presets, u. a. Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX und Jan.',
          'Laut Bodega One Code lassen sich Anbieter wechseln, ohne die IDE neu zu starten.',
          'Monaco-basierter Editor, Tab-Autovervollständigung, Git-Integration, MCP-Server und laut Hersteller-Doku mehr als 34 eingebaute Agenten-Tools.',
          'Vom Hersteller beschriebene Verifikationsschleife (Kompilierprüfung, Tests, Reparatur) und Air-Gap-Modus mit 27 Schutzebenen (Stand beta.55); PromptQuorum hat beides nicht getestet.',
          'In der offenen Beta kostenlos für private und kommerzielle Arbeit, ohne Lizenzschlüssel und Abo. Cloud-Modellanbieter rechnen direkt ab.',
          'Closed Source: Die App wird in einem privaten Repository entwickelt; laut Changelog ist die Quellcode-Lizenzierung noch nicht entschieden.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Was ist Bodega One Code?', anchor: 'what-is-bodega-one-code' },
      { label: 'Aktuelle Version und Anforderungen', anchor: 'latest-version' },
      { label: 'Welche LLM-Anbieter werden unterstützt?', anchor: 'byollm-providers' },
      { label: 'Was bietet der Editor?', anchor: 'editor-and-tooling' },
      { label: 'Was ist die Verifikationsschleife?', anchor: 'quality-enforcement-loop' },
      { label: 'Wie funktioniert der Air-Gap-Modus?', anchor: 'air-gap-mode' },
      { label: 'Preise und Lizenz', anchor: 'licensing-and-pricing' },
      { label: 'Abwägungen', anchor: 'tradeoffs' },
      { label: 'Bodega One Code vs. Alternativen', anchor: 'vs-alternatives' },
      { label: 'Für wen es geeignet ist', anchor: 'who-should-use' },
      { label: 'Für wen es nicht geeignet ist', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Bodega One Code ist eine lokal-first KI-Coding-IDE, mit der Entwickler ihr eigenes LLM einbinden können — über 10+ Anbieter-Presets, die lokale Laufzeiten wie Ollama und llama.cpp sowie Cloud-APIs wie OpenAI und Anthropic umfassen —, um einen integrierten Chat und einen autonomen Coding-Agenten zu betreiben, mit optionalem Air-Gap-Modus für vollständig offline Nutzung.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist ein Code-Editor, ein KI-Chat-Fenster und ein KI-Agent, der Dateien bearbeiten und Befehle ausführen kann — gebündelt in einer Desktop-App, in der Sie selbst wählen, welches KI-Modell (auf dem eigenen Rechner oder in der Cloud) die Arbeit übernimmt.',
          },
        ],
        items: [
          'Vereint Code-Editor, KI-Chat und autonomen Coding-Agenten in einer lokalen Anwendung; ausgerichtet auf „Bring Your Own LLM" (BYOLLM).',
          '10+ Anbieter-Presets: Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX und Jan.',
          'Anbieter lassen sich laut Hersteller wechseln, ohne die Anwendung neu zu starten.',
          'Monaco-basierter Editor (dieselbe Open-Source-Komponente wie in VS Code), Tab-Autovervollständigung, Git-Integration, MCP-Server und mehr als 34 eingebaute Agenten-Tools.',
          'Vom Hersteller beschriebene 5-stufige Verifikationsschleife läuft nach jeder Agenten-Änderung: Syntaxprüfung, Typprüfung und Tests, bevor eine Änderung als abgeschlossen markiert wird.',
          'Der Air-Gap-Modus nutzt laut Bodega One Code 27 Schutzebenen (Stand beta.55), um ausgehende Netzwerkpfade der App zu blockieren.',
          'In der offenen Beta kostenlos für private und kommerzielle Arbeit: kein Lizenzschlüssel, keine Stufen, kein Gerätelimit, kein Abo.',
          'Closed Source. Die README des Release-Repositorys nennt eine Business Source License nach der Distribution; laut Changelog ist die Quellcode-Lizenzierung noch offen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension beschreibt, was Bodega One Code auf bodegaone.ai und im GitHub-Releases-Repository ([github.com/BodegaoneAI/bodegaone-releases](https://github.com/BodegaoneAI/bodegaone-releases)) über sich selbst veröffentlicht. PromptQuorum hat die Verifikationsschleife, den Air-Gap-Modus oder die Latenz beim Anbieterwechsel nicht unabhängig getestet, und es besteht keine Affiliate- oder Geschäftsbeziehung zwischen PromptQuorum und Bodega One Code.',
          },
        ],
      },
      whatIs: {
        id: 'what-is-bodega-one-code',
        title: 'Was ist Bodega One Code?',
        content: [
          '**Bodega One Code ist eine Desktop-Coding-IDE, die einen Editor, eine KI-Chat-Oberfläche und einen autonomen Coding-Agenten bündelt und darauf ausgelegt ist, dass die Entwicklerin oder der Entwickler — nicht der Hersteller — entscheidet, welches LLM die Arbeit übernimmt.** Bodega One Code nennt diesen Ansatz „Bring Your Own LLM" (BYOLLM): Die Anwendung selbst ist die Oberfläche und die Werkzeugschicht, während das Modell, das Chat-Fragen beantwortet oder den Coding-Agenten antreibt, ein vollständig lokales Modell oder eine gehostete Cloud-API sein kann, je nach Wahl der Nutzerin oder des Nutzers.',
          'Das unterscheidet sich vom Standard vieler IDEs, die fest an eine Modellfamilie gebunden sind. Weil Bodega One Code die Oberfläche vom Modellanbieter trennt, kann man mit einem Cloud-Modell wie OpenAI oder Anthropic für maximale Leistungsfähigkeit beginnen und denselben Workflow später auf eine lokale Laufzeit wie Ollama oder llama.cpp umstellen, etwa für Offline-Arbeit oder sensiblen Code, ohne die Anwendung zu wechseln.',
          'Das Produkt wird über bodegaone.ai (auch erreichbar unter www.bodegaone.ai) vertrieben, Release-Builds werden auf GitHub unter github.com/BodegaoneAI/bodegaone-releases nachverfolgt.',
        ],
      },
      requirements: {
        id: 'latest-version',
        title: 'Welche Version ist aktuell und was braucht sie?',
        content: [
          '**Die neueste Version ist v1.0.0-beta.55 vom 11. Dezember 2026** ([GitHub-Releases](https://github.com/BodegaoneAI/bodegaone-releases/releases)). Die App wird häufig aktualisiert und ist noch eine Beta.',
          'Sie läuft unter Windows 10 oder neuer (64 Bit), macOS 12 oder neuer und Linux. Der Hersteller nennt 8 GB RAM als Minimum, 16–32 GB für flüssige Agentenläufe mit mittelgroßen lokalen Modellen und 10 GB freien Speicherplatz. Eine GPU ist nicht vorgeschrieben, auf der CPU sind aber nur kleine Modelle sinnvoll.',
        ],
      },
      byollmProviders: {
        id: 'byollm-providers',
        itemHeadings: true,
        title: 'Welche LLM-Anbieter unterstützt Bodega One Code?',
        content: [
          '**Bodega One Code bringt Anbieter-Presets für lokale Laufzeiten und Cloud-APIs mit; das Changelog zählte in beta.38 bereits 36 Presets.** Ein Preset richtet Editor, Chat und Agent auf diesen Anbieter aus; laut Hersteller wirkt der Wechsel ohne Neustart. Auch ein eigener OpenAI-kompatibler Endpunkt lässt sich eintragen.',
        ],
        columns: ['Anbieter', 'Kategorie', 'Was es ist'],
        rows: [
          { 'Anbieter': 'Ollama', 'Kategorie': 'Lokale Laufzeit', 'Was es ist': 'Verbreiteter lokaler Modell-Server; häufig Standardwahl für offene Modelle auf dem eigenen Rechner.' },
          { 'Anbieter': 'LM Studio', 'Kategorie': 'Lokale Laufzeit', 'Was es ist': 'Desktop-App zum Herunterladen und Bereitstellen lokaler Modelle über eine OpenAI-kompatible lokale API.' },
          { 'Anbieter': 'llama.cpp', 'Kategorie': 'Lokale Laufzeit', 'Was es ist': 'Die C/C++-Inferenz-Engine, die vielen lokalen Modell-Tools zugrunde liegt; kann direkt als Server betrieben werden.' },
          { 'Anbieter': 'vLLM', 'Kategorie': 'Lokale Laufzeit', 'Was es ist': 'Inferenz-Server mit hohem Durchsatz, typischerweise für selbstgehostete Workstation- oder Server-Deployments.' },
          { 'Anbieter': 'LocalAI', 'Kategorie': 'Lokale Laufzeit', 'Was es ist': 'Selbstgehosteter, OpenAI-API-kompatibler Inferenz-Server für offene Modelle.' },
          { 'Anbieter': 'KoboldCpp', 'Kategorie': 'Lokale Laufzeit', 'Was es ist': 'Ein auf llama.cpp basierender lokaler Inferenz-Server, ursprünglich populär in der lokalen Rollenspiel- und Kreativ-Schreib-Community.' },
          { 'Anbieter': 'GPT4All', 'Kategorie': 'Lokale Laufzeit', 'Was es ist': 'Desktop-App und lokale Inferenz-Engine für offene Modelle ohne Cloud-Verbindung.' },
          { 'Anbieter': 'MLX', 'Kategorie': 'Lokale Laufzeit', 'Was es ist': 'Apples Framework für Array-Berechnungen, genutzt für effiziente lokale Modelle auf Apple Silicon.' },
          { 'Anbieter': 'Jan', 'Kategorie': 'Lokale Laufzeit', 'Was es ist': 'Open-Source-Desktop-App im ChatGPT-Stil für lokale Modelle über eine gebündelte oder externe Inferenz-Engine.' },
          { 'Anbieter': 'OpenAI', 'Kategorie': 'Cloud-API', 'Was es ist': 'Gehosteter API-Zugriff auf OpenAIs GPT-Modellfamilie; benötigt einen OpenAI-API-Schlüssel und Internetzugang.' },
          { 'Anbieter': 'Anthropic', 'Kategorie': 'Cloud-API', 'Was es ist': 'Gehosteter API-Zugriff auf Anthropics Claude-Modellfamilie; benötigt einen Anthropic-API-Schlüssel und Internetzugang.' },
          { 'Anbieter': 'Groq', 'Kategorie': 'Cloud-API', 'Was es ist': 'Gehostete Inferenz-API, bekannt für niedrige Latenz beim Bereitstellen offener Modelle auf eigener LPU-Hardware.' },
          { 'Anbieter': 'Together AI', 'Kategorie': 'Cloud-API', 'Was es ist': 'Gehostete Inferenz-API mit einem Katalog offener Modelle auf geteilter Cloud-Infrastruktur.' },
          { 'Anbieter': 'OpenRouter', 'Kategorie': 'Cloud-API', 'Was es ist': 'Gehosteter API-Router, der Anfragen über einen Endpunkt und Schlüssel an viele zugrunde liegende Modellanbieter weiterleitet.' },
        ],
        note: 'Die Tabelle zeigt eine Auswahl. Später hinzugekommene Presets sind unter anderem xAI, Cerebras, SambaNova, DeepInfra, Novita, Nebius, TabbyAPI und SGLang ([Changelog](https://bodegaone.ai/changelog)). Presets können sich zwischen Versionen ändern.',
      },
      editorTooling: {
        id: 'editor-and-tooling',
        title: 'Was umfasst Editor und Tooling?',
        content: [
          '**Der Kern-Editor in Bodega One Code basiert auf Monaco, derselben Open-Source-Editor-Komponente, die auch Visual Studio Code antreibt** — Syntax-Highlighting, Mehrdatei-Bearbeitung und tastaturgesteuerte Navigation sollten daher allen vertraut sein, die von VS Code oder einem VS-Code-Fork kommen.',
        ],
        items: [
          '**Tab-Autovervollständigung** — inline, modellgesteuerte Code-Vervollständigung während der Eingabe, konzeptionell ähnlich zu den Vervollständigungsfunktionen in Copilot-artigen Tools.',
          '**Git-Integration** — Versionskontroll-Operationen sind direkt in der IDE verfügbar, statt ein separates Terminal oder einen Git-Client zu erfordern.',
          '**Mehr als 34 eingebaute Tools** — die Hersteller-Doku nennt Tools für Dateien, Shell-Befehle, Websuche, Gedächtnis und mehr, die der Agent bei einer Aufgabe aufrufen kann.',
          '**Chat und Agent in derselben Anwendung** — die Chat-Oberfläche für Fragen und der autonome Agent für mehrstufige Änderungen laufen beide in derselben App und können denselben konfigurierten LLM-Anbieter nutzen.',
          '**MCP, CLI und parallele Agenten** — MCP-Server ergänzen weitere Tools, es gibt eine Kommandozeilen-Version (Bodega One Code CLI), und Sub-Agenten können in einer eigenen Projektkopie arbeiten; ihre Änderungen warten auf Ihre Prüfung.',
        ],
      },
      qualityEnforcement: {
        id: 'quality-enforcement-loop',
        title: 'Was ist die 5-stufige Verifikationsschleife?',
        content: [
          '**Bodega One Code beschreibt eine Verifikationsschleife, die Quality Enforcement Layer (QEL), die Agenten-Code mit Compiler- und Testbefehlen prüft.** Laut [Hersteller-Doku](https://bodegaone.ai/docs/code/qel-verification) leitet sie aus der Anfrage eine Checkliste ab, bewertet das Ergebnis, führt für unterstützte Sprachen Kompilier- und Testprüfungen aus und gibt bei zu niedriger Bewertung Reparaturhinweise. PromptQuorum hat Genauigkeit, Fehlalarmrate und Zeitaufwand nicht getestet.',
          'Die praktische Konsequenz laut Herstellerbeschreibung ist, dass der Agent defekte Syntax, Typfehler und fehlschlagende Tests selbst erkennen soll, statt diese Prüfung vollständig der Entwicklerin oder dem Entwickler im Nachhinein zu überlassen. Ob das in der Praxis trägt, hängt von Sprache, Testabdeckung und Konfiguration des jeweiligen Projekts ab — nichts davon wurde in dieser Rezension direkt geprüft.',
          'Die Quality Enforcement Layer und die agentische Orchestrierung sind proprietär. Eine fehlende Toolchain wird neutral gewertet, und Sprachen ohne Prüfung gelten als nicht verifiziert; ein Bestehen ist also keine Garantie.',
        ],
      },
      airGap: {
        id: 'air-gap-mode',
        title: 'Wie funktioniert der Air-Gap-Modus?',
        content: [
          '**Bodega One Code bietet einen Air-Gap-Modus, der laut Hersteller (Stand beta.55) 27 einzelne Netzwerkpfade prüft, darunter Web-Tools, Update-Checks, Cloud-Modelle, Git-Pushes und entfernte MCP-Server.** Gedacht ist er für Arbeit, bei der Code und Prompts auf dem eigenen Rechner bleiben sollen; Modell-Endpunkte müssen dann lokal sein (etwa Ollama, LM Studio oder llama.cpp).',
          'PromptQuorum hat diese Ebenen nicht getestet. Der Hersteller weist selbst darauf hin, dass der Modus keine Firewall-Regeln im Betriebssystem setzt, Netzwerkbefehle in der Shell nur nach Muster blockiert werden (ein selbst herunterladendes Skript wird nicht erfasst) und die Attestierung ein Indiz, aber kein Beweis ist ([Air-Gap-Seite](https://bodegaone.ai/air-gap)). Wer wirklich keinen Datenabfluss zulassen darf, sollte mit Firewall oder Netzwerkmonitor prüfen.',
        ],
      },
      licensingPricing: {
        id: 'licensing-and-pricing',
        itemHeadings: true,
        title: 'Was kostet Bodega One Code, und welche Lizenz gilt?',
        content: [
          '**Bodega One Code ist in der offenen Beta und laut Hersteller kostenlos für private und kommerzielle Arbeit.** Lizenzschlüssel, Kontostufen oder Gerätelimits werden nicht genannt. Die Nutzung von Cloud-APIs berechnet der jeweilige Modellanbieter. Manche Verzeichniseinträge nennen noch einen einmaligen Pro-Preis von 39 $; laut [Changelog](https://bodegaone.ai/changelog) wurde diese Angabe mit beta.39 entfernt.',
        ],
        columns: ['Plan', 'Preis', 'Geräte', 'Hinweise'],
        rows: [
          { 'Plan': 'Offene Beta (aktuell)', 'Preis': 'Kostenlos', 'Geräte': 'Kein Limit genannt', 'Hinweise': 'Private und kommerzielle Nutzung; kein Lizenzschlüssel' },
          { 'Plan': 'Nach vollem Start', 'Preis': 'Nicht genannt', 'Geräte': 'Nicht genannt', 'Hinweise': 'Der Hersteller kündigt den vollen Start für später in diesem Jahr an' },
        ],
        note: 'Die App ist Closed Source. Als Einschränkung nennt das Changelog nur: nicht weiterverteilen, weiterverkaufen oder umbenennen; die Quellcode-Lizenz ist noch offen. Aktuelle Bedingungen auf [bodegaone.ai](https://bodegaone.ai/pricing) prüfen, da sich Beta-Bedingungen ändern können.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Was das in der Praxis bedeutet', 'Einschränkung / Hinweis'],
        rows: [
          {
            'Vorteil': 'Anbieterwahl (BYOLLM)',
            'Was das in der Praxis bedeutet': 'Sie sind nicht an einen Modellanbieter gebunden — wechseln Sie zwischen lokalen und Cloud-Anbietern, je nach Projekt oder Budget.',
            'Einschränkung / Hinweis': 'Die Ausgabequalität hängt weiterhin vollständig vom gewählten Modell ab; ein kleines lokales Modell erreicht nicht das Reasoning eines Frontier-Cloud-Modells.',
          },
          {
            'Vorteil': 'Eine Anwendung für Editor, Chat und Agent',
            'Was das in der Praxis bedeutet': 'Kein Wechsel zwischen separatem Editor und separatem KI-Chat-Tool nötig.',
            'Einschränkung / Hinweis': 'Es ist eine eigenständige Anwendung, keine VS-Code-Erweiterung — der Umstieg von einem bestehenden VS-Code-Setup bedeutet eine neue App statt eines zusätzlichen Plugins.',
          },
          {
            'Vorteil': 'Lokal-first, mit Air-Gap-Option',
            'Was das in der Praxis bedeutet': 'Lässt sich auf rein lokale Modelle einstellen; der Air-Gap-Modus blockiert die ausgehenden Pfade der App.',
            'Einschränkung / Hinweis': 'Wirksamkeit des Air-Gap-Modus und Genauigkeit der Verifikationsschleife sind Herstellerangaben, die in dieser Rezension nicht unabhängig geprüft wurden.',
          },
          {
            'Vorteil': 'Keine Abo-Preise',
            'Was das in der Praxis bedeutet': 'Die offene Beta ist für private und kommerzielle Arbeit kostenlos, ein Abo gibt es nicht.',
            'Einschränkung / Hinweis': 'Ob die App nach dem vollen Start kostenlos bleibt, sagt der Hersteller nicht.',
          },
          {
            'Vorteil': 'Mehr als 34 Tools plus MCP',
            'Was das in der Praxis bedeutet': 'Datei-, Shell- und Web-Tools funktionieren sofort, MCP-Server ergänzen weitere.',
            'Einschränkung / Hinweis': 'Mehr Tools bedeuten mehr zu prüfende Rechte; im Act-Modus arbeitet der Agent ohne Rückfragen.',
          },
          {
            'Vorteil': 'Vertraute Editieroberfläche',
            'Was das in der Praxis bedeutet': 'Der Monaco-basierte Editor und die Tab-Autovervollständigung sollten VS-Code-Nutzerinnen und -Nutzern sofort vertraut vorkommen.',
            'Einschränkung / Hinweis': 'Die Quality Enforcement Layer und die agentische Orchestrierung sind proprietär — die interne Funktionsweise der Verifikationsschleife lässt sich nicht einsehen oder verändern.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Bodega One Code vs. Continue.dev, Cline und Aider',
        columns: ['Tool', 'Link', 'Formfaktor', 'Modellwahl', 'Lokal-first-Design', 'Wesentlicher Unterschied'],
        rows: [
          {
            'Tool': 'Bodega One Code',
            'Link': '[bodegaone.ai](https://bodegaone.ai)',
            'Formfaktor': 'Eigenständige Desktop-IDE (Editor + Chat + Agent in einer App)',
            'Modellwahl': 'BYOLLM: 10+ Presets, lokal und Cloud',
            'Lokal-first-Design': 'Ausgerichtet auf lokale Anbieter, mit optionalem Air-Gap-Modus',
            'Wesentlicher Unterschied': 'Eine Anwendung ersetzt den Editor selbst, statt nur eine KI-Schicht auf einen bestehenden Editor zu legen; zentrale Agenten-Komponenten sind proprietär.',
          },
          {
            'Tool': 'Continue.dev',
            'Link': '[docs.continue.dev](https://docs.continue.dev)',
            'Formfaktor': 'Open-Source-Erweiterung für VS Code und JetBrains; Repository nicht mehr gepflegt',
            'Modellwahl': 'Konfigurierbar auf lokale (Ollama, LM Studio) oder Cloud-Anbieter',
            'Lokal-first-Design': 'Hängt vollständig vom konfigurierten Anbieter ab; keine dedizierte Air-Gap-Funktion',
            'Wesentlicher Unterschied': 'Ergänzt einen vorhandenen Editor um KI. Laut [Repository](https://github.com/continuedev/continue) war 2.0.0 das letzte Release.',
          },
          {
            'Tool': 'Cline',
            'Link': '[cline.bot](https://cline.bot)',
            'Formfaktor': 'Open-Source-Erweiterung für autonome Agenten in VS Code',
            'Modellwahl': 'Konfigurierbar auf lokale oder Cloud-Anbieter über API-kompatible Endpunkte',
            'Lokal-first-Design': 'Hängt vom konfigurierten Anbieter ab',
            'Wesentlicher Unterschied': 'Agentenfokussierte Erweiterung mit Human-in-the-Loop-Freigabe für Dateiänderungen und Befehle, innerhalb von VS Code.',
          },
          {
            'Tool': 'Aider',
            'Link': '[aider.chat](https://aider.chat)',
            'Formfaktor': 'Open-Source-Terminal-Tool für KI-Pair-Programming',
            'Modellwahl': 'Konfigurierbar auf lokale oder Cloud-Anbieter über API-kompatible Endpunkte',
            'Lokal-first-Design': 'Hängt vom konfigurierten Anbieter ab; keine eigene grafische Editor-Oberfläche',
            'Wesentlicher Unterschied': 'Kommandozeilen-Workflow rund um Git-Commits, ohne eingebaute Editor-Oberfläche.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen Bodega One Code geeignet ist',
        items: [
          '**Entwickler, die eine App statt Editor plus separater KI-Schicht wollen.** Wenn das Pflegen eines Stapels von VS-Code-Erweiterungen für KI-Funktionen als Reibung empfunden wird, kann eine gebündelte IDE mit Editor, Chat und Agent einfacher einzurichten und zu pflegen sein.',
          '**Entwickler, die im selben Projekt zwischen lokalen und Cloud-Modellen wechseln wollen.** BYOLLM-Unterstützung über 10+ Presets erlaubt es, mit einem Cloud-Modell zu prototypen und später (oder umgekehrt) auf ein lokales umzusteigen, ohne das Tool zu wechseln.',
          '**Teams, die lokal-first Tooling aus Kosten- oder Datenschutzgründen evaluieren.** Der vollständige Betrieb über einen lokalen Anbieter wie Ollama oder llama.cpp hält Code und Prompts von fremden Servern fern, und der optionale Air-Gap-Modus zielt auf strengere No-Egress-Anforderungen.',
          '**Nutzer, die kein Abo wollen.** Die App ist derzeit in der offenen Beta kostenlos und ohne Abo; die Nutzung von Cloud-APIs rechnet der Modellanbieter ab.',
          '**Early Adopter, die mit dem Testen von Beta-Software vertraut sind.** Das aktuelle offene Beta-Fenster bietet kostenlosen Zugang inklusive kommerzieller Nutzung, um die IDE vor einer langfristigen Festlegung zu testen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen Bodega One Code nicht geeignet ist',
        items: [
          '**Entwickler, die in VS Code bleiben wollen.** Bodega One Code ist eine eigene Anwendung, keine VS-Code-Erweiterung. Wer KI-Funktionen im vorhandenen VS Code möchte, ist mit Cline besser bedient.',
          '**Teams, die durchgängig vollständig quelloffenes Tooling benötigen.** Die Quality Enforcement Layer und die agentische Orchestrierung sind proprietär, und für manche Komponenten gilt nach der Distribution eine Business Source License — Teams, die jede Schicht als Open Source benötigen (wie bei Aider, Continue.dev oder Cline), sollten zuerst die Lizenzbedingungen prüfen.',
          '**Wer eine unabhängige Prüfung der Aussagen zu Verifikationsschleife oder Air-Gap-Modus braucht.** Diese Rezension gibt die Angaben von Bodega One Code wieder; PromptQuorum hat weder die Schleife gemessen noch den Air-Gap-Modus auf Sicherheit getestet. Regulierte Umgebungen sollten selbst prüfen.',
          '**Entwickler, die ein etabliertes Terminal-Tool mit offenem Quellcode wollen.** Bodega One Code hat inzwischen eine Kommandozeilen-Version, der Quellcode ist aber privat; Aider ist ein Open-Source-Terminal-Tool.',
          '**Wer eine langfristige Preiszusage braucht.** In der offenen Beta ist die App kostenlos, die Bedingungen nach dem vollen Start nennt der Hersteller nicht.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist Bodega One Code?',
            a: 'Bodega One Code ist eine Desktop-Coding-IDE, die Code-Editor, KI-Chat-Fenster und einen autonomen Coding-Agenten in einer lokalen Anwendung vereint. Das zentrale Merkmal ist BYOLLM (Bring Your Own LLM): Die Entwicklerin oder der Entwickler wählt, welcher Modellanbieter — lokal oder Cloud — Chat und Agent antreibt.',
          },
          {
            q: 'Was bedeutet BYOLLM?',
            a: 'BYOLLM steht für „Bring Your Own LLM". Statt fest an einen Modellanbieter gebunden zu sein, lässt sich Bodega One Code über eingebaute Anbieter-Presets mit einem Anbieter Ihrer Wahl verbinden — einer lokalen Laufzeit wie Ollama oder llama.cpp oder einer Cloud-API wie OpenAI oder Anthropic.',
          },
          {
            q: 'Welche LLM-Anbieter unterstützt Bodega One Code?',
            a: 'Bodega One Code liefert 10+ Anbieter-Presets: Ollama, LM Studio, llama.cpp, vLLM, LocalAI, KoboldCpp, GPT4All, MLX und Jan für lokale Inferenz sowie OpenAI, Anthropic, Groq, Together AI und OpenRouter für Cloud-APIs. Laut Bodega One Code lässt sich zwischen ihnen wechseln, ohne die App neu zu starten.',
          },
          {
            q: 'Ist Bodega One Code kostenlos?',
            a: 'Ja, während der offenen Beta. Laut Hersteller ist die App für private und kommerzielle Arbeit kostenlos, ohne Lizenzschlüssel, Stufen oder Gerätelimit. Ob das nach dem vollen Start gilt, der für später in diesem Jahr angekündigt ist, sagt er nicht. Cloud-Modellanbieter rechnen direkt ab.',
          },
          {
            q: 'Ist Bodega One Code Open Source?',
            a: 'Nein. Die App wird in einem privaten Repository entwickelt. Die README des Release-Repositorys nennt eine Business Source License nach der Distribution und hält Quality Enforcement Layer und agentische Orchestrierung proprietär; laut Changelog ist die Quellcode-Lizenzierung noch offen. Open-Source-Alternativen sind Cline oder Aider.',
          },
          {
            q: 'Welchen Editor nutzt Bodega One Code?',
            a: 'Bodega One Code basiert auf Monaco, derselben Open-Source-Editor-Komponente wie Visual Studio Code, und ergänzt Tab-Autovervollständigung, Git-Integration und mehr als 34 eingebaute Agenten-Tools.',
          },
          {
            q: 'Was ist die 5-stufige Verifikationsschleife?',
            a: 'Es handelt sich um einen Qualitätsprüfungsprozess, den Bodega One Code nach jeder vom Agenten vorgenommenen Änderung beschreibt — mit Syntaxprüfung, Typprüfung und Tests —, bevor die Änderung als abgeschlossen markiert wird. Dies ist die Eigenbeschreibung des Herstellers zu seiner Quality Enforcement Layer; PromptQuorum hat die Genauigkeit nicht unabhängig geprüft.',
          },
          {
            q: 'Was ist der Air-Gap-Modus in Bodega One Code?',
            a: 'Der Air-Gap-Modus ist eine Einstellung, die laut Hersteller (Stand beta.55) 27 Netzwerkpfade prüft, um ausgehende Verbindungen zu blockieren. Er setzt keine Firewall-Regeln im Betriebssystem, und PromptQuorum hat ihn nicht getestet; wo keine Daten den Rechner verlassen dürfen, prüfen Sie das selbst.',
          },
          {
            q: 'Wie schneidet Bodega One Code im Vergleich zu Continue.dev, Cline oder Aider ab?',
            a: 'Cline ist eine Open-Source-Agenten-Erweiterung für VS Code, die es auch als Kommandozeilen-Version gibt. Continue.dev ist eine Open-Source-Erweiterung, deren Repository nicht mehr aktiv gepflegt wird. Aider ist ein Open-Source-Terminal-Tool. Bodega One Code ist eine eigenständige Closed-Source-Anwendung mit Editor, Chat und Agent.',
          },
          {
            q: 'Kann ich Bodega One Code vollständig offline nutzen?',
            a: 'Ja, wenn Sie ein lokales Modell nutzen (etwa über Ollama, LM Studio, llama.cpp, vLLM oder Jan) und den Air-Gap-Modus aktivieren, der laut Hersteller ausgehende Verbindungen der App über 27 Ebenen (Stand beta.55) blockiert. Cloud-Modelle brauchen Internet und werden im Air-Gap-Modus abgelehnt.',
          },
          {
            q: 'Unterstützt Bodega One Code MCP?',
            a: 'Ja. Laut Hersteller-Doku werden Tools verbundener MCP-Server (Model Context Protocol) neben den eingebauten Tools registriert; im Air-Gap-Modus werden entfernte und netzwerkabhängige MCP-Server abgelehnt.',
          },
          {
            q: 'Auf welchen Systemen läuft Bodega One Code?',
            a: 'Die [Download-Seite](https://bodegaone.ai/download) nennt Windows 10 oder neuer (64 Bit), macOS 12 oder neuer (Apple Silicon und Intel) und Linux (AppImage oder .deb). Als Minimum gelten 8 GB RAM, für flüssige Agentenläufe mit mittelgroßen lokalen Modellen 16–32 GB, dazu 10 GB freier Speicherplatz.',
          },
          {
            q: 'Sendet Bodega One Code Telemetrie oder braucht es ein Konto?',
            a: 'Laut Hersteller-Doku gibt es keine Nutzungsanalyse und keine Absturzberichte. Beta-Versionen fragen auf einem Aktivierungsbildschirm eine E-Mail-Adresse ab und nehmen sie in die Beta-Mailingliste auf; der Air-Gap-Modus deaktiviert das. Bei Cloud-Modellen gehen Prompts und Code-Kontext an den Anbieter.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Die Kernidee von Bodega One Code — eine lokale Anwendung mit Editor, KI-Chat und autonomem Agenten, bei der der Modellanbieter frei wählbar bleibt — passt zu Entwicklern, die sich das nicht aus Erweiterungen zusammenbauen wollen. Die Anbieterliste deckt die wichtigen lokalen Laufzeiten und Cloud-APIs ab, MCP-Server erweitern die Tools, und in der offenen Beta ist die App für private und kommerzielle Arbeit kostenlos. Verifikationsschleife und Air-Gap-Modus mit 27 Ebenen sind Herstellerangaben, die PromptQuorum nicht getestet hat, der Quellcode ist privat, und die Bedingungen nach dem vollen Start sind offen. Wer das akzeptiert, kann die Beta ausprobieren; wer Open Source braucht oder in VS Code bleiben will, ist mit Cline oder Aider besser bedient.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Bodega One Code offizielle Website](https://bodegaone.ai) — Produktübersicht, BYOLLM-Anbieterliste, Preis- und Lizenzbedingungen.',
          '[Bodega One Code (www)](https://www.bodegaone.ai) — gespiegelte Produktseite.',
          '[Bodega One Code Releases auf GitHub](https://github.com/BodegaoneAI/bodegaone-releases) — Release Notes und Build-Historie.',
          '[Preisseite](https://bodegaone.ai/pricing) und [Download-Seite](https://bodegaone.ai/download) von Bodega One Code — Beta-Bedingungen, Plattformen und Systemanforderungen.',
          '[Doku](https://bodegaone.ai/docs), [Air-Gap-Seite](https://bodegaone.ai/air-gap) und [Changelog](https://bodegaone.ai/changelog) — Tools, Verifikation, Air-Gap-Modus und Versionsgeschichte.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Continue.dev vs. Cline vs. Aider](/de/power-local-llm/continue-dev-vs-cline-vs-aider-local) — drei quelloffene lokale Coding-Tools, die einen bestehenden Editor erweitern statt ihn zu ersetzen.',
          '[Beste lokale Coding-Modelle 2026](/de/power-local-llm/best-local-coding-models-2026) — die Modellebene: welche offenen Modelle sich für ein BYOLLM-Tool wie Bodega One Code eignen.',
          '[Lokale KI-Agenten mit MCP 2026](/de/power-local-llm/local-ai-agents-with-mcp) — für Leser, die die eingebaute Tool-Liste von Bodega One Code mit einem offenen MCP-basierten Tool-Ökosystem vergleichen wollen.',
          '[GitHub Copilot durch ein lokales LLM ersetzen](/de/power-local-llm/replace-github-copilot-with-local-llm) — breiterer Kontext zum Umstieg auf lokale oder selbstgehostete Modelle für KI-Coding-Unterstützung.',
          '[Power Local LLM Hub](/de/power-local-llm) — vollständige Guide-Bibliothek.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/bodega-one-code-review-2026-hero-fr.webp',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-03',
    educationalLevel: 'Intermediate',
    audience: 'Développeurs évaluant un IDE de codage local-first qui leur laisse choisir leur propre fournisseur de LLM plutôt que d\'être liés à un seul fournisseur',
    primaryTerm: 'Bodega One Code',
    title: 'Bodega One Code: un IDE de codage local-first BYOLLM',
    seoTitle: 'Bodega One Code: IDE de codage BYOLLM',
    intro:
      'Bodega One Code est un IDE de codage qui réunit un éditeur de code, un panneau de chat IA et un agent de codage autonome dans une seule application qui s\'exécute sur votre propre machine. L\'idée centrale est le « Bring Your Own LLM » (BYOLLM, apportez votre propre LLM) : au lieu d\'être livré avec un fournisseur de modèle fixe, Bodega One Code peut être connecté à Ollama, LM Studio, llama.cpp, ou à une API cloud comme OpenAI ou Anthropic — et, selon l\'éditeur, permet de changer de fournisseur sans redémarrer l\'application. Cette évaluation détaille ce que contient l\'IDE d\'après les propres pages produit de Bodega One Code, le fonctionnement du système de fournisseurs et de l\'agent, les conditions de prix et de licence actuelles, et comment l\'outil se compare à d\'autres outils de codage compatibles local comme Continue.dev, Cline et Aider.',
    metaDescription:
      'Bodega One Code : un IDE de codage local-first avec changement de fournisseur BYOLLM, éditeur Monaco et agent autonome. Prix, licence, mode air-gap et comparaison avec Continue.dev, Cline et Aider.',
    twitterDescription:
      'Bodega One Code 2026 : IDE de codage local-first, BYOLLM sur 10+ fournisseurs, éditeur Monaco, agent autonome, mode air-gap. Prix, licence et comparaison avec Continue.dev, Cline et Aider.',
    readTime: '10 min de lecture',
    targetKeywords: [
      'bodega one code avis',
      'bodega one code ide',
      'byollm ide de codage',
      'bodega one code prix',
      'bodega one code vs cursor',
    ],
    leadAnswerBlock:
      '**Bodega One Code mérite un essai si vous voulez une seule application locale réunissant éditeur de code, chat IA et agent de programmation autonome, en choisissant vous-même le LLM.** Elle prend en charge le BYOLLM avec des moteurs locaux (Ollama, LM Studio, llama.cpp, vLLM) et des API cloud (OpenAI, Anthropic) ; selon l\'éditeur, on change de fournisseur sans redémarrer. Elle est en bêta ouverte et la [page tarifaire](https://bodegaone.ai/pricing) la déclare gratuite pour un usage personnel et commercial, sans clé de licence, palier ni limite de machines. La page ne dit pas si cela restera vrai après le lancement complet.',
    quickAnswerTop: {
      en: {
        question: 'Should I use Bodega One Code for local-first AI coding?',
        answer:
          'Use Bodega One Code if you want a single desktop IDE that runs an editor, AI chat, and an autonomous coding agent locally while letting you pick the LLM provider — local (Ollama, LM Studio, llama.cpp) or cloud (OpenAI, Anthropic, Groq). Weigh it against Continue.dev, Cline, or Aider if you already work inside VS Code and want an extension instead of a separate application, and note that the Quality Enforcement Layer and agentic orchestration are proprietary, not open source.',
        bullets: [
          'BYOLLM: 10+ provider presets, including Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Bodega One Code states providers can be switched without restarting the IDE.',
          'Monaco-based editor, tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools according to the vendor docs.',
          'Vendor-described verification loop (compile checks, tests, repair) and an air-gap mode with 27 enforcement layers as of beta.55; PromptQuorum has not tested either.',
          'Free during the open beta for personal and commercial work, with no license key or subscription. Cloud model providers bill you directly.',
          'Closed source: the app is developed in a private repository, and the vendor changelog says the source licensing is still being decided.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Dois-je utiliser Bodega One Code pour du codage IA local-first ?',
        answer:
          'Utilisez Bodega One Code si vous voulez un seul IDE de bureau qui exécute localement un éditeur, un chat IA et un agent de codage autonome, tout en choisissant le fournisseur de LLM — local (Ollama, LM Studio, llama.cpp) ou cloud (OpenAI, Anthropic, Groq). Comparez-le à Continue.dev, Cline ou Aider si vous travaillez déjà dans VS Code et préférez une extension à une application séparée, et notez que la Quality Enforcement Layer et l\'orchestration agentique sont propriétaires, pas open source.',
        bullets: [
          'BYOLLM : 10+ préréglages de fournisseurs, dont Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX et Jan.',
          'Bodega One Code indique que les fournisseurs peuvent être changés sans redémarrer l\'IDE.',
          'Éditeur basé sur Monaco, autocomplétion par tabulation, Git, serveurs MCP et plus de 34 outils d\'agent intégrés selon la documentation.',
          'Boucle de vérification décrite par l\'éditeur (compilation, tests, correction) et mode air-gap à 27 couches (beta.55) ; PromptQuorum n\'a testé ni l\'une ni l\'autre.',
          'Gratuit pendant la bêta ouverte, usage personnel et commercial, sans clé de licence ni abonnement. Les API cloud sont facturées par leur fournisseur.',
          'Code fermé : l\'application est développée dans un dépôt privé et, selon le journal des versions, la licence du code n\'est pas encore arrêtée.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Qu\'est-ce que Bodega One Code ?', anchor: 'what-is-bodega-one-code' },
      { label: 'Version actuelle et configuration', anchor: 'latest-version' },
      { label: 'Quels fournisseurs LLM sont pris en charge ?', anchor: 'byollm-providers' },
      { label: 'Que contient l\'éditeur ?', anchor: 'editor-and-tooling' },
      { label: 'Qu\'est-ce que la boucle de vérification ?', anchor: 'quality-enforcement-loop' },
      { label: 'Comment fonctionne le mode air-gap ?', anchor: 'air-gap-mode' },
      { label: 'Prix et licence', anchor: 'licensing-and-pricing' },
      { label: 'Compromis', anchor: 'tradeoffs' },
      { label: 'Bodega One Code vs. alternatives', anchor: 'vs-alternatives' },
      { label: 'Pour qui c\'est adapté', anchor: 'who-should-use' },
      { label: 'Pour qui ce n\'est pas adapté', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Bodega One Code est un IDE de codage IA local-first qui permet aux développeurs d\'apporter leur propre LLM — via plus de 10 préréglages de fournisseurs couvrant des runtimes locaux comme Ollama et llama.cpp, et des API cloud comme OpenAI et Anthropic — pour alimenter un chat intégré et un agent de codage autonome, avec un mode air-gap optionnel pour un usage entièrement hors ligne.',
          },
          {
            type: 'plain-terms',
            text: 'C\'est un éditeur de code, un panneau de chat IA et un agent IA capable de modifier des fichiers et d\'exécuter des commandes, réunis dans une application de bureau où vous choisissez quel modèle IA — sur votre machine ou dans le cloud — fait le travail.',
          },
        ],
        items: [
          'Réunit éditeur de code, chat IA et agent de codage autonome dans une application locale unique ; construit autour du « Bring Your Own LLM » (BYOLLM).',
          '10+ préréglages de fournisseurs : Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX et Jan.',
          'Les fournisseurs peuvent, selon l\'éditeur, être changés sans redémarrer l\'application.',
          'Éditeur basé sur Monaco (le composant open source de VS Code), autocomplétion par tabulation, Git, serveurs MCP et plus de 34 outils d\'agent intégrés.',
          'Une boucle de vérification en 5 étapes décrite par l\'éditeur s\'exécute après chaque modification de l\'agent : vérification de la syntaxe, des types et des tests, avant qu\'une modification ne soit marquée comme terminée.',
          'Selon Bodega One Code, le mode air-gap utilise 27 couches (beta.55) pour bloquer les accès réseau sortants de l\'application.',
          'Gratuit pendant la bêta ouverte pour un usage personnel et commercial : sans clé de licence, palier, limite de machines ni abonnement.',
          'Code fermé. Le README du dépôt de versions mentionne une Business Source License après distribution ; le journal indique que la licence du code reste à décider.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette évaluation décrit ce que Bodega One Code publie sur lui-même sur bodegaone.ai et son dépôt GitHub de releases ([github.com/BodegaoneAI/bodegaone-releases](https://github.com/BodegaoneAI/bodegaone-releases)). PromptQuorum n\'a pas testé indépendamment la boucle de vérification, le mode air-gap ni la latence de changement de fournisseur, et il n\'existe aucune relation d\'affiliation ou commerciale entre PromptQuorum et Bodega One Code.',
          },
        ],
      },
      whatIs: {
        id: 'what-is-bodega-one-code',
        title: 'Qu\'est-ce que Bodega One Code ?',
        content: [
          '**Bodega One Code est un IDE de codage de bureau qui réunit un éditeur, une interface de chat IA et un agent de codage autonome, conçu autour de l\'idée que c\'est le développeur — pas l\'éditeur logiciel — qui choisit quel LLM fait le travail.** Bodega One Code appelle cette approche « Bring Your Own LLM » (BYOLLM) : l\'application elle-même constitue l\'interface et la couche d\'outillage, tandis que le modèle qui répond aux questions du chat ou pilote l\'agent de codage peut être un modèle entièrement local ou une API cloud hébergée, au choix de l\'utilisateur.',
          'C\'est un choix par défaut différent des IDE livrés liés à une seule famille de modèles. Parce que Bodega One Code sépare l\'interface du fournisseur de modèle, un développeur peut commencer avec un modèle cloud comme OpenAI ou Anthropic pour une capacité maximale, puis déplacer le même flux de travail vers un runtime local comme Ollama ou llama.cpp pour travailler hors ligne ou sur du code sensible, sans changer d\'application.',
          'Le produit est distribué via bodegaone.ai (également accessible sur www.bodegaone.ai), avec les versions de production suivies sur GitHub à github.com/BodegaoneAI/bodegaone-releases.',
        ],
      },
      requirements: {
        id: 'latest-version',
        title: 'Quelle est la version actuelle et que faut-il ?',
        content: [
          '**La dernière version est la v1.0.0-beta.55, publiée le 11 décembre 2026** ([versions GitHub](https://github.com/BodegaoneAI/bodegaone-releases/releases)). L\'application évolue souvent et reste en bêta.',
          'Elle fonctionne sous Windows 10 ou ultérieur (64 bits), macOS 12 ou ultérieur et Linux. L\'éditeur indique 8 GB de RAM au minimum, 16–32 GB pour des agents confortables avec des modèles locaux moyens et 10 GB de disque libre. Un GPU n\'est pas obligatoire, mais sur CPU seuls de petits modèles restent utilisables.',
        ],
      },
      byollmProviders: {
        id: 'byollm-providers',
        itemHeadings: true,
        title: 'Quels fournisseurs de LLM Bodega One Code prend-il en charge ?',
        content: [
          '**Bodega One Code intègre des préréglages pour des moteurs locaux et des API cloud ; le journal des versions en comptait 36 dès la beta.38.** Choisir un préréglage dirige l\'éditeur, le chat et l\'agent vers ce fournisseur, et l\'éditeur affirme que le changement s\'applique sans redémarrage. Un point d\'accès compatible OpenAI peut aussi être ajouté.',
        ],
        columns: ['Fournisseur', 'Catégorie', 'Ce que c\'est'],
        rows: [
          { 'Fournisseur': 'Ollama', 'Catégorie': 'Runtime local', 'Ce que c\'est': 'Serveur de modèles locaux populaire ; choix par défaut courant pour exécuter des modèles ouverts sur une machine personnelle.' },
          { 'Fournisseur': 'LM Studio', 'Catégorie': 'Runtime local', 'Ce que c\'est': 'Application de bureau pour télécharger et servir des modèles locaux via une API locale compatible OpenAI.' },
          { 'Fournisseur': 'llama.cpp', 'Catégorie': 'Runtime local', 'Ce que c\'est': 'Le moteur d\'inférence en C/C++ qui sous-tend de nombreux outils de modèles locaux ; peut être exécuté directement comme serveur.' },
          { 'Fournisseur': 'vLLM', 'Catégorie': 'Runtime local', 'Ce que c\'est': 'Serveur d\'inférence à haut débit, typiquement utilisé pour des déploiements auto-hébergés de niveau station de travail ou serveur.' },
          { 'Fournisseur': 'LocalAI', 'Catégorie': 'Runtime local', 'Ce que c\'est': 'Serveur d\'inférence auto-hébergé, compatible API OpenAI, pour exécuter des modèles ouverts en local.' },
          { 'Fournisseur': 'KoboldCpp', 'Catégorie': 'Runtime local', 'Ce que c\'est': 'Serveur d\'inférence locale basé sur llama.cpp, initialement populaire dans la communauté du jeu de rôle et de l\'écriture créative en local.' },
          { 'Fournisseur': 'GPT4All', 'Catégorie': 'Runtime local', 'Ce que c\'est': 'Application de bureau et moteur d\'inférence local pour exécuter des modèles ouverts sans connexion cloud.' },
          { 'Fournisseur': 'MLX', 'Catégorie': 'Runtime local', 'Ce que c\'est': 'Framework de calcul matriciel d\'Apple utilisé pour exécuter efficacement des modèles locaux sur Apple Silicon.' },
          { 'Fournisseur': 'Jan', 'Catégorie': 'Runtime local', 'Ce que c\'est': 'Application de bureau open source, dans l\'esprit de ChatGPT, pour exécuter des modèles locaux via un moteur d\'inférence intégré ou externe.' },
          { 'Fournisseur': 'OpenAI', 'Catégorie': 'API cloud', 'Ce que c\'est': 'Accès API hébergé à la famille de modèles GPT d\'OpenAI ; nécessite une clé API OpenAI et un accès internet.' },
          { 'Fournisseur': 'Anthropic', 'Catégorie': 'API cloud', 'Ce que c\'est': 'Accès API hébergé à la famille de modèles Claude d\'Anthropic ; nécessite une clé API Anthropic et un accès internet.' },
          { 'Fournisseur': 'Groq', 'Catégorie': 'API cloud', 'Ce que c\'est': 'API d\'inférence hébergée connue pour sa faible latence, servant des modèles ouverts sur du matériel LPU propriétaire.' },
          { 'Fournisseur': 'Together AI', 'Catégorie': 'API cloud', 'Ce que c\'est': 'API d\'inférence hébergée proposant un catalogue de modèles ouverts sur une infrastructure cloud partagée.' },
          { 'Fournisseur': 'OpenRouter', 'Catégorie': 'API cloud', 'Ce que c\'est': 'Routeur API hébergé qui relaie les requêtes vers de nombreux fournisseurs de modèles sous-jacents via un seul point d\'accès et une seule clé.' },
        ],
        note: 'Le tableau en présente une sélection. Des préréglages ajoutés ensuite incluent xAI, Cerebras, SambaNova, DeepInfra, Novita, Nebius, TabbyAPI et SGLang ([journal des versions](https://bodegaone.ai/changelog)). La liste peut évoluer.',
      },
      editorTooling: {
        id: 'editor-and-tooling',
        title: 'Que contiennent l\'éditeur et l\'outillage ?',
        content: [
          '**L\'éditeur central de Bodega One Code est construit sur Monaco, le même composant open source qui alimente Visual Studio Code** — la coloration syntaxique, l\'édition multi-fichiers et la navigation au clavier devraient donc sembler familières à quiconque vient de VS Code ou d\'un fork de VS Code.',
        ],
        items: [
          '**Autocomplétion par tabulation** — complétion de code en ligne, pilotée par modèle, déclenchée pendant la frappe, similaire dans son principe aux fonctions de complétion des outils de type Copilot.',
          '**Intégration Git** — les opérations de contrôle de source sont disponibles directement dans l\'IDE, sans nécessiter de terminal ou de client Git séparé.',
          '**Plus de 34 outils intégrés** — la documentation cite des outils de fichiers, commandes shell, recherche web, mémoire et autres, que l\'agent peut appeler pendant une tâche.',
          '**Chat et agent dans la même application** — l\'interface de chat pour poser des questions et l\'agent autonome pour effectuer des modifications multi-étapes s\'exécutent tous deux dans la même application et peuvent utiliser le même fournisseur de LLM configuré.',
          '**MCP, CLI et agents en parallèle** — des serveurs MCP ajoutent des outils, une version en ligne de commande (Bodega One Code CLI) existe, et des sous-agents peuvent travailler dans leur propre copie du projet, leurs changements attendant votre relecture.',
        ],
      },
      qualityEnforcement: {
        id: 'quality-enforcement-loop',
        title: 'Qu\'est-ce que la boucle de vérification en 5 étapes ?',
        content: [
          '**Bodega One Code décrit une boucle de vérification, la Quality Enforcement Layer (QEL), qui contrôle le code de l\'agent avec des commandes de compilation et de test.** Selon la [documentation](https://bodegaone.ai/docs/code/qel-verification), elle tire une liste de contrôle de votre demande, note le résultat, exécute compilation et tests pour les langages pris en charge et renvoie des consignes de correction si la note est trop basse. PromptQuorum n\'a mesuré ni sa précision, ni les faux positifs, ni le temps ajouté.',
          'L\'implication pratique, selon la description de l\'éditeur, est que l\'agent est censé détecter lui-même une syntaxe incorrecte, des erreurs de type et des tests en échec, plutôt que de laisser cette vérification entièrement au développeur après coup. Que cela se vérifie en pratique dépend du langage du projet, de sa couverture de tests et de sa configuration — rien de tout cela n\'a été testé directement dans cette évaluation.',
          'La Quality Enforcement Layer et l\'orchestration agentique sont propriétaires. Une chaîne d\'outils absente est notée comme neutre et les langages sans contrôle sont signalés comme non vérifiés : une réussite n\'est donc pas une garantie.',
        ],
      },
      airGap: {
        id: 'air-gap-mode',
        title: 'Comment fonctionne le mode air-gap ?',
        content: [
          '**Bodega One Code propose un mode air-gap qui, selon l\'éditeur, contrôle 27 chemins réseau distincts (beta.55), dont les outils web, les mises à jour, les modèles cloud, les push Git et les serveurs MCP distants.** Il vise les travaux où code et prompts doivent rester sur la machine ; les modèles doivent alors être locaux (Ollama, LM Studio ou llama.cpp, par exemple).',
          'PromptQuorum n\'a pas testé ces couches. L\'éditeur précise lui-même que ce mode ne crée aucune règle de pare-feu système, que les commandes réseau du shell sont bloquées par motif (un script qui télécharge seul n\'est pas détecté) et que son attestation est un indice, pas une preuve ([page air-gap](https://bodegaone.ai/air-gap)). En cas d\'exigence réelle d\'isolement, vérifiez avec un pare-feu ou un moniteur réseau.',
        ],
      },
      licensingPricing: {
        id: 'licensing-and-pricing',
        itemHeadings: true,
        title: 'Combien coûte Bodega One Code, et quelle est sa licence ?',
        content: [
          '**Bodega One Code est en bêta ouverte et, selon l\'éditeur, gratuit pour un usage personnel et commercial.** Aucune clé de licence, formule de compte ou limite de machines n\'est mentionnée. Les fournisseurs de modèles cloud facturent directement l\'usage de leurs API. Certains annuaires affichent encore un prix Pro unique de 39 $ ; selon le [journal des versions](https://bodegaone.ai/changelog), cette mention a été retirée dans la beta.39.',
        ],
        columns: ['Offre', 'Prix', 'Machines', 'Remarques'],
        rows: [
          { 'Offre': 'Bêta ouverte (actuelle)', 'Prix': 'Gratuit', 'Machines': 'Aucune limite citée', 'Remarques': 'Usage personnel et commercial ; sans clé de licence' },
          { 'Offre': 'Après le lancement', 'Prix': 'Non précisé', 'Machines': 'Non précisé', 'Remarques': 'L’éditeur annonce le lancement complet pour plus tard dans l’année' },
        ],
        note: 'L\'application est à code fermé. La seule restriction citée dans le journal est de ne pas la redistribuer, revendre ou renommer, et la licence du code reste à décider. Vérifiez les conditions sur [bodegaone.ai](https://bodegaone.ai/pricing), elles peuvent changer pendant la bêta.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages vs limites',
        columns: ['Avantage', 'Ce que cela signifie en pratique', 'Limite / mise en garde'],
        rows: [
          {
            'Avantage': 'Choix du fournisseur (BYOLLM)',
            'Ce que cela signifie en pratique': 'Vous n\'êtes pas enfermé chez un seul fournisseur de modèle — changez entre fournisseurs locaux et cloud selon le projet ou le budget.',
            'Limite / mise en garde': 'La qualité des résultats dépend toujours entièrement du modèle choisi ; un petit modèle local n\'égalera pas le raisonnement d\'un modèle cloud de pointe.',
          },
          {
            'Avantage': 'Une application pour l\'éditeur, le chat et l\'agent',
            'Ce que cela signifie en pratique': 'Aucun changement de contexte entre un éditeur séparé et un outil de chat IA séparé.',
            'Limite / mise en garde': 'C\'est une application autonome, pas une extension VS Code — passer d\'une installation VS Code existante signifie adopter une nouvelle application plutôt qu\'ajouter un plugin.',
          },
          {
            'Avantage': 'Local-first, avec option air-gap',
            'Ce que cela signifie en pratique': 'Réglable sur des modèles uniquement locaux ; le mode air-gap bloque les accès sortants de l\'application.',
            'Limite / mise en garde': 'L\'efficacité du mode air-gap et la précision de la boucle de vérification sont des affirmations de l\'éditeur, non testées indépendamment dans cette évaluation.',
          },
          {
            'Avantage': 'Pas de tarification par abonnement',
            'Ce que cela signifie en pratique': 'La bêta ouverte est gratuite pour un usage personnel et commercial, sans abonnement.',
            'Limite / mise en garde': 'L\'éditeur ne dit pas si l\'application restera gratuite après le lancement complet.',
          },
          {
            'Avantage': 'Plus de 34 outils et MCP',
            'Ce que cela signifie en pratique': 'Les outils fichiers, shell et web fonctionnent d\'emblée ; des serveurs MCP en ajoutent.',
            'Limite / mise en garde': 'Plus d\'outils, plus de droits à surveiller ; en mode Act, l\'agent agit sans demander d\'approbation.',
          },
          {
            'Avantage': 'Surface d\'édition familière',
            'Ce que cela signifie en pratique': 'L\'éditeur basé sur Monaco et l\'autocomplétion par tabulation devraient sembler immédiatement familiers aux utilisateurs de VS Code.',
            'Limite / mise en garde': 'La Quality Enforcement Layer et l\'orchestration agentique sont propriétaires — impossible d\'inspecter ou de modifier le fonctionnement interne de la boucle de vérification.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Bodega One Code vs. Continue.dev, Cline et Aider',
        columns: ['Outil', 'Lien', 'Format', 'Choix du modèle', 'Conception local-first', 'Différence clé'],
        rows: [
          {
            'Outil': 'Bodega One Code',
            'Lien': '[bodegaone.ai](https://bodegaone.ai)',
            'Format': 'IDE de bureau autonome (éditeur + chat + agent dans une seule application)',
            'Choix du modèle': 'BYOLLM : 10+ préréglages, local et cloud',
            'Conception local-first': 'Construit autour de fournisseurs locaux, avec un mode air-gap optionnel',
            'Différence clé': 'Une seule application remplace l\'éditeur lui-même, plutôt que d\'ajouter une simple couche IA à un éditeur existant ; les composants centraux de l\'agent sont propriétaires.',
          },
          {
            'Outil': 'Continue.dev',
            'Lien': '[docs.continue.dev](https://docs.continue.dev)',
            'Format': 'Extension open source pour VS Code et JetBrains ; dépôt non maintenu',
            'Choix du modèle': 'Configurable sur des fournisseurs locaux (Ollama, LM Studio) ou cloud',
            'Conception local-first': 'Dépend entièrement du fournisseur configuré ; pas de fonctionnalité air-gap dédiée',
            'Différence clé': 'Ajoute l\'IA à votre éditeur. Son [dépôt](https://github.com/continuedev/continue) indique que la 2.0.0 est la dernière version.',
          },
          {
            'Outil': 'Cline',
            'Lien': '[cline.bot](https://cline.bot)',
            'Format': 'Extension open source pour agent autonome dans VS Code',
            'Choix du modèle': 'Configurable sur des fournisseurs locaux ou cloud via des points d\'accès compatibles API',
            'Conception local-first': 'Dépend du fournisseur configuré',
            'Différence clé': 'Extension centrée sur l\'agent, avec approbation humaine pour les modifications de fichiers et les commandes, à l\'intérieur de VS Code.',
          },
          {
            'Outil': 'Aider',
            'Lien': '[aider.chat](https://aider.chat)',
            'Format': 'Outil open source de programmation en binôme avec l\'IA, en terminal',
            'Choix du modèle': 'Configurable sur des fournisseurs locaux ou cloud via des points d\'accès compatibles API',
            'Conception local-first': 'Dépend du fournisseur configuré ; pas d\'éditeur graphique propre',
            'Différence clé': 'Flux de travail en ligne de commande construit autour des commits Git, sans interface d\'édition intégrée.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s\'adresse Bodega One Code',
        items: [
          '**Développeurs qui veulent une seule application plutôt qu\'un éditeur plus une couche IA séparée.** Si maintenir une pile d\'extensions VS Code pour les fonctions IA représente une friction, un IDE regroupé avec éditeur, chat et agent peut être plus simple à installer et à maintenir.',
          '**Développeurs qui veulent basculer entre modèles locaux et cloud sur le même projet.** Le support BYOLLM sur plus de 10 préréglages permet de prototyper avec un modèle cloud puis de passer à un modèle local (ou l\'inverse) sans changer d\'outil.',
          '**Équipes évaluant les outils local-first pour des raisons de coût ou de confidentialité.** Fonctionner entièrement avec un fournisseur local comme Ollama ou llama.cpp garde le code et les prompts hors des serveurs tiers, et le mode air-gap optionnel répond à des exigences de non-sortie plus strictes.',
          '**Les utilisateurs qui ne veulent pas d\'abonnement.** L\'application est gratuite pendant la bêta ouverte, sans abonnement ; l\'usage des API cloud est facturé par le fournisseur.',
          '**Premiers utilisateurs à l\'aise avec l\'évaluation de logiciels en bêta.** La fenêtre de bêta ouverte actuelle offre un accès gratuit, y compris commercial, pour tester l\'IDE avant de s\'y engager durablement.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'À qui Bodega One Code ne convient pas',
        items: [
          '**Les développeurs qui veulent rester dans VS Code.** Bodega One Code est une application distincte, pas une extension. Pour ajouter l\'IA à votre VS Code, Cline convient mieux.',
          '**Équipes exigeant un outillage entièrement open source de bout en bout.** La Quality Enforcement Layer et l\'orchestration agentique sont propriétaires, et une Business Source License s\'applique à certains composants après distribution — les équipes ayant besoin que chaque couche soit open source (comme avec Aider, Continue.dev ou Cline) devraient d\'abord examiner les conditions de licence.',
          '**Ceux qui exigent un audit indépendant de la boucle de vérification ou du mode air-gap.** Cet article rapporte les déclarations de Bodega One Code ; PromptQuorum n\'a ni mesuré la boucle ni testé la sécurité du mode air-gap. Les environnements réglementés doivent vérifier eux-mêmes.',
          '**Les développeurs qui veulent un outil terminal éprouvé et open source.** Bodega One Code a désormais une version en ligne de commande, mais son code est privé ; Aider est un outil terminal open source.',
          '**Ceux qui ont besoin d\'un engagement tarifaire durable.** L\'application est gratuite en bêta ouverte, mais les conditions après le lancement complet ne sont pas indiquées.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Qu\'est-ce que Bodega One Code ?',
            a: 'Bodega One Code est un IDE de codage de bureau qui réunit un éditeur de code, un panneau de chat IA et un agent de codage autonome dans une seule application locale. Sa caractéristique distinctive est le BYOLLM (Bring Your Own LLM) : le développeur choisit quel fournisseur de modèle — local ou cloud — alimente le chat et l\'agent.',
          },
          {
            q: 'Que signifie BYOLLM ?',
            a: 'BYOLLM signifie « Bring Your Own LLM » (apportez votre propre LLM). Au lieu d\'un IDE livré lié à un seul fournisseur de modèle, Bodega One Code peut être connecté à un fournisseur de votre choix — un runtime local comme Ollama ou llama.cpp, ou une API cloud comme OpenAI ou Anthropic — via des préréglages de fournisseurs intégrés.',
          },
          {
            q: 'Quels fournisseurs de LLM Bodega One Code prend-il en charge ?',
            a: 'Bodega One Code est livré avec plus de 10 préréglages de fournisseurs : Ollama, LM Studio, llama.cpp, vLLM, LocalAI, KoboldCpp, GPT4All, MLX et Jan pour l\'inférence locale, plus OpenAI, Anthropic, Groq, Together AI et OpenRouter pour les API cloud. Bodega One Code indique qu\'il est possible de changer de fournisseur sans redémarrer l\'application.',
          },
          {
            q: 'Bodega One Code est-il gratuit ?',
            a: 'Oui, pendant la bêta ouverte. L\'éditeur la déclare gratuite pour un usage personnel et commercial, sans clé de licence, palier ni limite de machines. Il ne dit pas si cela restera le cas après le lancement complet, annoncé pour plus tard dans l\'année. Les modèles cloud sont facturés par leur fournisseur.',
          },
          {
            q: 'Bodega One Code est-il open source ?',
            a: 'Non. L\'application est développée dans un dépôt privé. Le README du dépôt de versions mentionne une Business Source License après distribution et garde propriétaires la Quality Enforcement Layer et l\'orchestration agentique ; le journal indique que la licence du code reste à décider. Pour de l\'open source, voyez Cline ou Aider.',
          },
          {
            q: 'Quel éditeur Bodega One Code utilise-t-il ?',
            a: 'Bodega One Code repose sur Monaco, le composant open source de Visual Studio Code, avec autocomplétion par tabulation, intégration Git et plus de 34 outils intégrés pour l\'agent.',
          },
          {
            q: 'Qu\'est-ce que la boucle de vérification en 5 étapes ?',
            a: 'C\'est un processus de contrôle qualité que Bodega One Code décrit comme s\'exécutant après chaque modification effectuée par l\'agent — couvrant la vérification de la syntaxe, des types et des tests — avant que la modification ne soit marquée comme terminée. C\'est la propre description que l\'éditeur fait de sa Quality Enforcement Layer ; PromptQuorum n\'a pas benchmarké sa précision de façon indépendante.',
          },
          {
            q: 'Qu\'est-ce que le mode air-gap dans Bodega One Code ?',
            a: 'Le mode air-gap est un réglage qui, selon l\'éditeur, contrôle 27 chemins réseau (beta.55) pour bloquer les connexions sortantes. Il ne crée aucune règle de pare-feu et PromptQuorum ne l\'a pas testé : vérifiez vous-même si aucune donnée ne doit quitter la machine.',
          },
          {
            q: 'Comment Bodega One Code se compare-t-il à Continue.dev, Cline ou Aider ?',
            a: 'Cline est une extension d\'agent open source pour VS Code, également disponible en ligne de commande. Continue.dev est une extension open source dont le dépôt n\'est plus activement maintenu. Aider est un outil terminal open source. Bodega One Code est une application autonome à code fermé réunissant éditeur, chat et agent.',
          },
          {
            q: 'Puis-je utiliser Bodega One Code entièrement hors ligne ?',
            a: 'Oui, avec un modèle local (via Ollama, LM Studio, llama.cpp, vLLM ou Jan, par exemple) et le mode air-gap, qui selon l\'éditeur bloque les connexions sortantes de l\'application par 27 couches (beta.55). Les modèles cloud exigent Internet et sont refusés en mode air-gap.',
          },
          {
            q: 'Bodega One Code prend-il en charge MCP ?',
            a: 'Oui. La documentation indique que les outils des serveurs MCP (Model Context Protocol) connectés s\'ajoutent aux outils intégrés ; le mode air-gap refuse les serveurs MCP distants ou dépendants du réseau.',
          },
          {
            q: 'Sur quels systèmes fonctionne Bodega One Code ?',
            a: 'La [page de téléchargement](https://bodegaone.ai/download) cite Windows 10 ou ultérieur (64 bits), macOS 12 ou ultérieur (Apple Silicon et Intel) et Linux (AppImage ou .deb). Elle indique 8 GB de RAM au minimum, 16–32 GB pour des agents confortables avec des modèles locaux moyens, et 10 GB d\'espace disque libre.',
          },
          {
            q: 'Bodega One Code envoie-t-il de la télémétrie ou exige-t-il un compte ?',
            a: 'Selon la documentation, il n\'y a ni analyse d\'usage ni rapport de plantage. Les versions bêta demandent une adresse e-mail à l\'activation et l\'ajoutent à la liste de diffusion bêta ; le mode air-gap désactive cela. Avec un modèle cloud, vos prompts et le contexte de code partent chez ce fournisseur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'L\'idée centrale de Bodega One Code — une application locale réunissant éditeur, chat IA et agent autonome, avec un fournisseur de modèle au choix — convient aux développeurs qui ne veulent pas assembler cela avec des extensions. La liste des fournisseurs couvre les principaux moteurs locaux et API cloud, les serveurs MCP étendent les outils, et l\'application est gratuite pendant la bêta ouverte, usage commercial compris. La boucle de vérification et le mode air-gap à 27 couches sont des déclarations de l\'éditeur que PromptQuorum n\'a pas testées, le code est privé et les conditions après le lancement ne sont pas indiquées. Ceux qui l\'acceptent peuvent l\'essayer ; ceux qui veulent de l\'open source ou rester dans VS Code préféreront Cline ou Aider.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site officiel de Bodega One Code](https://bodegaone.ai) — présentation du produit, liste des fournisseurs BYOLLM, conditions de prix et de licence.',
          '[Bodega One Code (www)](https://www.bodegaone.ai) — site produit miroir.',
          '[Releases de Bodega One Code sur GitHub](https://github.com/BodegaoneAI/bodegaone-releases) — notes de version et historique des builds.',
          '[Tarifs](https://bodegaone.ai/pricing) et [téléchargement](https://bodegaone.ai/download) de Bodega One Code — conditions de la bêta, plateformes et configuration requise.',
          '[Documentation](https://bodegaone.ai/docs), [page air-gap](https://bodegaone.ai/air-gap) et [journal des versions](https://bodegaone.ai/changelog) — outils, vérification, mode air-gap et historique.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Continue.dev vs. Cline vs. Aider](/fr/power-local-llm/continue-dev-vs-cline-vs-aider-local) — trois outils de codage local open source qui s\'ajoutent à un éditeur existant plutôt que de le remplacer.',
          '[Meilleurs modèles de codage locaux en 2026](/fr/power-local-llm/best-local-coding-models-2026) — la couche modèle : quels modèles ouverts utiliser avec un outil BYOLLM comme Bodega One Code.',
          '[Agents IA locaux avec MCP en 2026](/fr/power-local-llm/local-ai-agents-with-mcp) — pour les lecteurs comparant la liste d\'outils intégrés de Bodega One Code à un écosystème d\'outils ouvert basé sur MCP.',
          '[Remplacer GitHub Copilot par un LLM local](/fr/power-local-llm/replace-github-copilot-with-local-llm) — contexte plus large sur le passage à des modèles locaux ou auto-hébergés pour l\'assistance de codage IA.',
          '[Hub Power Local LLM](/fr/power-local-llm) — bibliothèque complète de guides.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/bodega-one-code-review-2026-hero-es.webp',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-03',
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que evalúan un IDE de codificación local-first que les permite elegir su propio proveedor de LLM en lugar de depender de un único proveedor',
    primaryTerm: 'Bodega One Code',
    title: 'Bodega One Code: un IDE de codificación local-first BYOLLM',
    seoTitle: 'Bodega One Code: IDE de codificación BYOLLM',
    intro:
      'Bodega One Code es un IDE de codificación que combina un editor de código, un panel de chat con IA y un agente de codificación autónomo en una sola aplicación que se ejecuta en tu propia máquina. La idea central es "Bring Your Own LLM" (BYOLLM): en lugar de venir atado a un único proveedor de modelo, Bodega One Code puede conectarse a Ollama, LM Studio, llama.cpp o a una API en la nube como OpenAI o Anthropic, y, según el fabricante, permite cambiar de proveedor sin reiniciar la aplicación. Esta reseña cubre qué incluye el IDE según las propias páginas de producto de Bodega One Code, cómo funcionan el sistema de proveedores y el agente, cuáles son los términos de precio y licencia actuales, y cómo se compara con otras herramientas de codificación con capacidad local como Continue.dev, Cline y Aider.',
    metaDescription:
      'Bodega One Code: un IDE de codificación local-first con cambio de proveedor BYOLLM, editor Monaco y agente autónomo. Precios, licencia, modo air-gap y comparación con Continue.dev, Cline y Aider.',
    twitterDescription:
      'Bodega One Code 2026: IDE de codificación local-first, BYOLLM con 10+ proveedores, editor Monaco, agente autónomo, modo air-gap. Precios, licencia y comparación con Continue.dev, Cline y Aider.',
    readTime: '10 min de lectura',
    targetKeywords: [
      'bodega one code reseña',
      'bodega one code ide',
      'ide de codificación byollm',
      'bodega one code precio',
      'bodega one code vs cursor',
    ],
    leadAnswerBlock:
      '**Vale la pena evaluar Bodega One Code si quieres una sola aplicación local con editor de código, chat de IA y agente de programación autónomo, y elegir tú qué LLM la impulsa.** Admite BYOLLM con motores locales como Ollama, LM Studio, llama.cpp y vLLM, y API en la nube como OpenAI y Anthropic; según el fabricante, puedes cambiar de proveedor sin reiniciar. Está en beta abierta y su [página de precios](https://bodegaone.ai/pricing) indica que es gratis para uso personal y comercial, sin clave de licencia, niveles ni límite de equipos. No dice si seguirá así tras el lanzamiento completo.',
    quickAnswerTop: {
      en: {
        question: 'Should I use Bodega One Code for local-first AI coding?',
        answer:
          'Use Bodega One Code if you want a single desktop IDE that runs an editor, AI chat, and an autonomous coding agent locally while letting you pick the LLM provider — local (Ollama, LM Studio, llama.cpp) or cloud (OpenAI, Anthropic, Groq). Weigh it against Continue.dev, Cline, or Aider if you already work inside VS Code and want an extension instead of a separate application, and note that the Quality Enforcement Layer and agentic orchestration are proprietary, not open source.',
        bullets: [
          'BYOLLM: 10+ provider presets, including Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Bodega One Code states providers can be switched without restarting the IDE.',
          'Monaco-based editor, tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools according to the vendor docs.',
          'Vendor-described verification loop (compile checks, tests, repair) and an air-gap mode with 27 enforcement layers as of beta.55; PromptQuorum has not tested either.',
          'Free during the open beta for personal and commercial work, with no license key or subscription. Cloud model providers bill you directly.',
          'Closed source: the app is developed in a private repository, and the vendor changelog says the source licensing is still being decided.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Debería usar Bodega One Code para codificación IA local-first?',
        answer:
          'Usa Bodega One Code si quieres un único IDE de escritorio que ejecute localmente un editor, chat con IA y un agente de codificación autónomo, mientras eliges el proveedor de LLM — local (Ollama, LM Studio, llama.cpp) o en la nube (OpenAI, Anthropic, Groq). Compáralo con Continue.dev, Cline o Aider si ya trabajas dentro de VS Code y prefieres una extensión en lugar de una aplicación separada, y ten en cuenta que la Quality Enforcement Layer y la orquestación agéntica son propietarias, no de código abierto.',
        bullets: [
          'BYOLLM: 10+ perfiles de proveedor, incluidos Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX y Jan.',
          'Bodega One Code afirma que los proveedores pueden cambiarse sin reiniciar el IDE.',
          'Editor basado en Monaco, autocompletado con Tab, Git, servidores MCP y más de 34 herramientas de agente integradas según la documentación.',
          'Bucle de verificación descrito por el fabricante (compilación, pruebas, corrección) y modo air-gap de 27 capas (beta.55); PromptQuorum no ha probado ninguno.',
          'Gratis durante la beta abierta para uso personal y comercial, sin clave de licencia ni suscripción. Las API en la nube las cobra cada proveedor.',
          'Código cerrado: la app se desarrolla en un repositorio privado y, según el registro de cambios, la licencia del código aún se está decidiendo.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: '¿Qué es Bodega One Code?', anchor: 'what-is-bodega-one-code' },
      { label: 'Versión actual y requisitos', anchor: 'latest-version' },
      { label: '¿Qué proveedores de LLM admite?', anchor: 'byollm-providers' },
      { label: '¿Qué incluye el editor?', anchor: 'editor-and-tooling' },
      { label: '¿Qué es el bucle de verificación?', anchor: 'quality-enforcement-loop' },
      { label: '¿Cómo funciona el modo air-gap?', anchor: 'air-gap-mode' },
      { label: 'Precios y licencia', anchor: 'licensing-and-pricing' },
      { label: 'Ventajas y desventajas', anchor: 'tradeoffs' },
      { label: 'Bodega One Code vs. alternativas', anchor: 'vs-alternatives' },
      { label: 'Para quién es adecuado', anchor: 'who-should-use' },
      { label: 'Para quién no es adecuado', anchor: 'who-should-not-use' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Bodega One Code es un IDE de codificación con IA local-first que permite a los desarrolladores traer su propio LLM — mediante más de 10 perfiles de proveedor que abarcan tiempos de ejecución locales como Ollama y llama.cpp y APIs en la nube como OpenAI y Anthropic — para impulsar un chat integrado y un agente de codificación autónomo, con un modo air-gap opcional para uso totalmente sin conexión.',
          },
          {
            type: 'plain-terms',
            text: 'Es un editor de código, un panel de chat con IA y un agente de IA capaz de editar archivos y ejecutar comandos, todo en una sola aplicación de escritorio, donde tú eliges qué modelo de IA — en tu máquina o en la nube — hace el trabajo.',
          },
        ],
        items: [
          'Combina editor de código, chat con IA y agente de codificación autónomo en una única aplicación local; construido alrededor de "Bring Your Own LLM" (BYOLLM).',
          '10+ perfiles de proveedor: Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX y Jan.',
          'Los proveedores pueden, según el fabricante, cambiarse sin reiniciar la aplicación.',
          'Editor basado en Monaco (el componente de código abierto de VS Code), autocompletado con Tab, Git, servidores MCP y más de 34 herramientas de agente integradas.',
          'Un bucle de verificación en 5 pasos descrito por el fabricante se ejecuta tras cada cambio del agente: comprobación de sintaxis, de tipos y de pruebas, antes de marcar un cambio como completado.',
          'Según Bodega One Code, el modo air-gap usa 27 capas (beta.55) para bloquear las conexiones salientes de la aplicación.',
          'Gratis durante la beta abierta para uso personal y comercial: sin clave de licencia, niveles, límite de equipos ni suscripción.',
          'Código cerrado. El README del repositorio de versiones menciona una Business Source License tras la distribución; el registro de cambios dice que la licencia sigue por decidir.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña describe lo que Bodega One Code publica sobre sí mismo en bodegaone.ai y en su repositorio de versiones en GitHub ([github.com/BodegaoneAI/bodegaone-releases](https://github.com/BodegaoneAI/bodegaone-releases)). PromptQuorum no ha evaluado de forma independiente el bucle de verificación, el modo air-gap ni la latencia al cambiar de proveedor, y no existe ninguna relación de afiliación o comercial entre PromptQuorum y Bodega One Code.',
          },
        ],
      },
      whatIs: {
        id: 'what-is-bodega-one-code',
        title: '¿Qué es Bodega One Code?',
        content: [
          '**Bodega One Code es un IDE de codificación de escritorio que combina un editor, una interfaz de chat con IA y un agente de codificación autónomo, diseñado bajo la idea de que es el desarrollador — no el fabricante — quien decide qué LLM hace el trabajo.** Bodega One Code llama a este enfoque "Bring Your Own LLM" (BYOLLM): la aplicación en sí es la interfaz y la capa de herramientas, mientras que el modelo que responde en el chat o impulsa el agente de codificación puede ser un modelo totalmente local o una API en la nube alojada, según elija el usuario.',
          'Esto difiere del comportamiento predeterminado de los IDE que vienen atados a una única familia de modelos. Como Bodega One Code separa la interfaz del proveedor del modelo, un desarrollador puede empezar con un modelo en la nube como OpenAI o Anthropic para obtener máxima capacidad, y luego mover el mismo flujo de trabajo a un tiempo de ejecución local como Ollama o llama.cpp al trabajar sin conexión o con código sensible, sin cambiar de aplicación.',
          'El producto se distribuye a través de bodegaone.ai (accesible también en www.bodegaone.ai), con las compilaciones de lanzamiento registradas en GitHub en github.com/BodegaoneAI/bodegaone-releases.',
        ],
      },
      requirements: {
        id: 'latest-version',
        title: '¿Cuál es la versión actual y qué necesita?',
        content: [
          '**La última versión es la v1.0.0-beta.55, publicada el 11 de diciembre de 2026** ([versiones en GitHub](https://github.com/BodegaoneAI/bodegaone-releases/releases)). La app se actualiza a menudo y sigue en beta.',
          'Funciona en Windows 10 o posterior (64 bits), macOS 12 o posterior y Linux. El fabricante indica 8 GB de RAM como mínimo, 16–32 GB para agentes fluidos con modelos locales medianos y 10 GB de disco libre. No exige GPU, pero con CPU solo rinden modelos pequeños.',
        ],
      },
      byollmProviders: {
        id: 'byollm-providers',
        itemHeadings: true,
        title: '¿Qué proveedores de LLM admite Bodega One Code?',
        content: [
          '**Bodega One Code incluye preajustes para motores locales y API en la nube; su registro de cambios ya contaba 36 en la beta.38.** Al elegir uno, el editor, el chat y el agente usan ese proveedor, y según el fabricante el cambio se aplica sin reiniciar. También se puede añadir un endpoint compatible con OpenAI.',
        ],
        columns: ['Proveedor', 'Categoría', 'Qué es'],
        rows: [
          { 'Proveedor': 'Ollama', 'Categoría': 'Tiempo de ejecución local', 'Qué es': 'Servidor de modelos locales popular; opción predeterminada habitual para ejecutar modelos abiertos en una máquina personal.' },
          { 'Proveedor': 'LM Studio', 'Categoría': 'Tiempo de ejecución local', 'Qué es': 'App de escritorio para descargar y servir modelos locales mediante una API local compatible con OpenAI.' },
          { 'Proveedor': 'llama.cpp', 'Categoría': 'Tiempo de ejecución local', 'Qué es': 'El motor de inferencia en C/C++ que sustenta muchas herramientas de modelos locales; puede ejecutarse directamente como servidor.' },
          { 'Proveedor': 'vLLM', 'Categoría': 'Tiempo de ejecución local', 'Qué es': 'Servidor de inferencia de alto rendimiento, típicamente usado en despliegues autoalojados de nivel estación de trabajo o servidor.' },
          { 'Proveedor': 'LocalAI', 'Categoría': 'Tiempo de ejecución local', 'Qué es': 'Servidor de inferencia autoalojado, compatible con la API de OpenAI, para ejecutar modelos abiertos localmente.' },
          { 'Proveedor': 'KoboldCpp', 'Categoría': 'Tiempo de ejecución local', 'Qué es': 'Servidor de inferencia local basado en llama.cpp, originalmente popular en la comunidad de rol y escritura creativa local.' },
          { 'Proveedor': 'GPT4All', 'Categoría': 'Tiempo de ejecución local', 'Qué es': 'App de escritorio y motor de inferencia local para ejecutar modelos abiertos sin conexión a la nube.' },
          { 'Proveedor': 'MLX', 'Categoría': 'Tiempo de ejecución local', 'Qué es': 'Framework de cómputo con arrays de Apple usado para ejecutar modelos locales de forma eficiente en Apple Silicon.' },
          { 'Proveedor': 'Jan', 'Categoría': 'Tiempo de ejecución local', 'Qué es': 'App de escritorio de código abierto, al estilo de ChatGPT, para ejecutar modelos locales mediante un motor de inferencia integrado o externo.' },
          { 'Proveedor': 'OpenAI', 'Categoría': 'API en la nube', 'Qué es': 'Acceso API alojado a la familia de modelos GPT de OpenAI; requiere una clave API de OpenAI y acceso a internet.' },
          { 'Proveedor': 'Anthropic', 'Categoría': 'API en la nube', 'Qué es': 'Acceso API alojado a la familia de modelos Claude de Anthropic; requiere una clave API de Anthropic y acceso a internet.' },
          { 'Proveedor': 'Groq', 'Categoría': 'API en la nube', 'Qué es': 'API de inferencia alojada conocida por su baja latencia al servir modelos abiertos en hardware LPU propio.' },
          { 'Proveedor': 'Together AI', 'Categoría': 'API en la nube', 'Qué es': 'API de inferencia alojada que ofrece un catálogo de modelos abiertos en infraestructura de nube compartida.' },
          { 'Proveedor': 'OpenRouter', 'Categoría': 'API en la nube', 'Qué es': 'Enrutador de API alojado que reenvía solicitudes a muchos proveedores de modelos subyacentes a través de un único endpoint y clave.' },
        ],
        note: 'La tabla muestra una selección. Preajustes añadidos después incluyen xAI, Cerebras, SambaNova, DeepInfra, Novita, Nebius, TabbyAPI y SGLang ([registro de cambios](https://bodegaone.ai/changelog)). La lista puede cambiar entre versiones.',
      },
      editorTooling: {
        id: 'editor-and-tooling',
        title: '¿Qué incluyen el editor y las herramientas?',
        content: [
          '**El editor principal de Bodega One Code está construido sobre Monaco, el mismo componente de editor de código abierto que impulsa Visual Studio Code**, por lo que el resaltado de sintaxis, la edición multiarchivo y la navegación por teclado deberían resultar familiares a quien venga de VS Code o de una bifurcación de VS Code.',
        ],
        items: [
          '**Autocompletado por tabulación** — completado de código en línea, impulsado por el modelo, que se activa mientras escribes, similar en concepto a las funciones de completado de herramientas al estilo Copilot.',
          '**Integración con Git** — las operaciones de control de versiones están disponibles dentro del IDE en lugar de requerir un terminal o un cliente de Git aparte.',
          '**Más de 34 herramientas integradas** — la documentación enumera herramientas de archivos, comandos de shell, búsqueda web, memoria y más, que el agente puede usar en una tarea.',
          '**Chat y agente en la misma aplicación** — la interfaz de chat para hacer preguntas y el agente autónomo para realizar cambios de varios pasos se ejecutan ambos dentro de la misma app y pueden usar el mismo proveedor de LLM configurado.',
          '**MCP, CLI y agentes en paralelo** — los servidores MCP añaden herramientas, existe una versión de línea de comandos (Bodega One Code CLI) y los subagentes pueden trabajar en su propia copia del proyecto, con cambios que esperan tu revisión.',
        ],
      },
      qualityEnforcement: {
        id: 'quality-enforcement-loop',
        title: '¿Qué es el bucle de verificación en 5 pasos?',
        content: [
          '**Bodega One Code describe un bucle de verificación, la Quality Enforcement Layer (QEL), que revisa el código del agente con comandos de compilación y prueba.** Según la [documentación](https://bodegaone.ai/docs/code/qel-verification), crea una lista de control a partir de tu petición, puntúa el resultado, ejecuta compilación y pruebas en los lenguajes admitidos y envía instrucciones de corrección si la puntuación es baja. PromptQuorum no ha medido su precisión, falsos positivos ni tiempo añadido.',
          'La implicación práctica, según la descripción del fabricante, es que se espera que el agente detecte sintaxis rota, errores de tipos y pruebas fallidas por sí mismo, en lugar de dejar esa verificación por completo al desarrollador después. Que esto se cumpla depende del lenguaje del proyecto, su cobertura de pruebas y su configuración — nada de esto se ha probado directamente en esta reseña.',
          'La Quality Enforcement Layer y la orquestación agéntica son propietarias. Si falta la cadena de herramientas se puntúa como neutral y los lenguajes sin comprobación figuran como no verificados, así que aprobar no es una garantía.',
        ],
      },
      airGap: {
        id: 'air-gap-mode',
        title: '¿Cómo funciona el modo air-gap?',
        content: [
          '**Bodega One Code ofrece un modo air-gap que, según el fabricante, comprueba 27 rutas de red distintas (beta.55), entre ellas herramientas web, actualizaciones, modelos en la nube, envíos Git y servidores MCP remotos.** Está pensado para trabajos en los que el código y los prompts deben quedarse en el equipo, por lo que los modelos han de ser locales (por ejemplo, Ollama, LM Studio o llama.cpp).',
          'PromptQuorum no ha probado estas capas. El propio fabricante advierte que el modo no crea reglas de cortafuegos del sistema, que los comandos de red del shell se bloquean por patrón (un script que descarga por su cuenta no se detecta) y que su certificación es un indicio, no una prueba ([página air-gap](https://bodegaone.ai/air-gap)). Si no puede salir ningún dato, verifícalo con un cortafuegos o un monitor de red.',
        ],
      },
      licensingPricing: {
        id: 'licensing-and-pricing',
        itemHeadings: true,
        title: '¿Cuánto cuesta Bodega One Code y cuál es su licencia?',
        content: [
          '**Bodega One Code está en beta abierta y, según el fabricante, es gratis para uso personal y comercial.** No se mencionan claves de licencia, niveles de cuenta ni límites de equipos. Los proveedores de modelos en la nube cobran directamente el uso de sus API. Algunos directorios aún muestran un precio Pro único de 39 $; según el [registro de cambios](https://bodegaone.ai/changelog), esa mención se retiró en la beta.39.',
        ],
        columns: ['Plan', 'Precio', 'Máquinas', 'Notas'],
        rows: [
          { 'Plan': 'Beta abierta (actual)', 'Precio': 'Gratis', 'Máquinas': 'Sin límite indicado', 'Notas': 'Uso personal y comercial; sin clave de licencia' },
          { 'Plan': 'Tras el lanzamiento', 'Precio': 'No indicado', 'Máquinas': 'No indicado', 'Notas': 'El fabricante anuncia el lanzamiento completo para más adelante este año' },
        ],
        note: 'La aplicación es de código cerrado. La única restricción que cita el registro de cambios es no redistribuirla, revenderla ni cambiarle la marca, y la licencia del código sigue por decidir. Confirma las condiciones en [bodegaone.ai](https://bodegaone.ai/pricing), pueden cambiar en la beta.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas y desventajas',
        columns: ['Ventaja', 'Qué significa en la práctica', 'Limitación / advertencia'],
        rows: [
          {
            'Ventaja': 'Elección de proveedor (BYOLLM)',
            'Qué significa en la práctica': 'No estás atado a un único proveedor de modelo — cambia entre proveedores locales y en la nube según lo requiera un proyecto o presupuesto.',
            'Limitación / advertencia': 'La calidad de salida sigue dependiendo por completo del modelo elegido; un modelo local pequeño no igualará el razonamiento de un modelo en la nube de frontera.',
          },
          {
            'Ventaja': 'Una aplicación para editor, chat y agente',
            'Qué significa en la práctica': 'Sin cambio de contexto entre un editor separado y una herramienta de chat con IA aparte.',
            'Limitación / advertencia': 'Es una aplicación independiente, no una extensión de VS Code — pasar desde una instalación existente de VS Code implica adoptar una nueva app en lugar de añadir un plugin.',
          },
          {
            'Ventaja': 'Local-first, con opción air-gap',
            'Qué significa en la práctica': 'Se puede limitar a modelos locales, y el modo air-gap bloquea las rutas salientes de la propia app.',
            'Limitación / advertencia': 'La eficacia del modo air-gap y la precisión del bucle de verificación son afirmaciones del fabricante que esta reseña no ha probado de forma independiente.',
          },
          {
            'Ventaja': 'Sin precios por suscripción',
            'Qué significa en la práctica': 'La beta abierta es gratis para uso personal y comercial, sin suscripción.',
            'Limitación / advertencia': 'El fabricante no dice si la app seguirá siendo gratis tras el lanzamiento completo.',
          },
          {
            'Ventaja': 'Más de 34 herramientas y MCP',
            'Qué significa en la práctica': 'Las herramientas de archivos, shell y web vienen listas y los servidores MCP añaden más.',
            'Limitación / advertencia': 'Más herramientas implican más permisos que vigilar; en modo Act el agente actúa sin pedir aprobación.',
          },
          {
            'Ventaja': 'Superficie de edición familiar',
            'Qué significa en la práctica': 'El editor basado en Monaco y el autocompletado por tabulación deberían resultar inmediatamente familiares para los usuarios de VS Code.',
            'Limitación / advertencia': 'La Quality Enforcement Layer y la orquestación agéntica son propietarias — no es posible inspeccionar ni modificar cómo funciona internamente el bucle de verificación.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Bodega One Code vs. Continue.dev, Cline y Aider',
        columns: ['Herramienta', 'Enlace', 'Formato', 'Elección de modelo', 'Diseño local-first', 'Diferencia clave'],
        rows: [
          {
            'Herramienta': 'Bodega One Code',
            'Enlace': '[bodegaone.ai](https://bodegaone.ai)',
            'Formato': 'IDE de escritorio independiente (editor + chat + agente en una app)',
            'Elección de modelo': 'BYOLLM: 10+ perfiles, locales y en la nube',
            'Diseño local-first': 'Construido en torno a proveedores locales, con modo air-gap opcional',
            'Diferencia clave': 'Una sola aplicación sustituye al editor, en lugar de añadir solo una capa de IA a un editor existente; los componentes centrales del agente son propietarios.',
          },
          {
            'Herramienta': 'Continue.dev',
            'Enlace': '[docs.continue.dev](https://docs.continue.dev)',
            'Formato': 'Extensión de código abierto para VS Code y JetBrains; repositorio sin mantenimiento',
            'Elección de modelo': 'Configurable a proveedores locales (Ollama, LM Studio) o en la nube',
            'Diseño local-first': 'Depende por completo del proveedor configurado; sin función air-gap dedicada',
            'Diferencia clave': 'Añade IA al editor que ya usas. Su [repositorio](https://github.com/continuedev/continue) indica que la 2.0.0 fue la última versión.',
          },
          {
            'Herramienta': 'Cline',
            'Enlace': '[cline.bot](https://cline.bot)',
            'Formato': 'Extensión de código abierto para agente autónomo en VS Code',
            'Elección de modelo': 'Configurable a proveedores locales o en la nube mediante endpoints compatibles con la API',
            'Diseño local-first': 'Depende del proveedor configurado',
            'Diferencia clave': 'Extensión centrada en el agente, con aprobación humana para ediciones de archivos y comandos, dentro de VS Code.',
          },
          {
            'Herramienta': 'Aider',
            'Enlace': '[aider.chat](https://aider.chat)',
            'Formato': 'Herramienta de código abierto de programación en pareja con IA, en terminal',
            'Elección de modelo': 'Configurable a proveedores locales o en la nube mediante endpoints compatibles con la API',
            'Diseño local-first': 'Depende del proveedor configurado; sin editor gráfico propio',
            'Diferencia clave': 'Flujo de trabajo en línea de comandos construido en torno a los commits de Git, sin interfaz de edición integrada.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es adecuado Bodega One Code',
        items: [
          '**Desarrolladores que quieren una sola app en lugar de un editor más una capa de IA aparte.** Si mantener una pila de extensiones de VS Code para funciones de IA supone fricción, un IDE combinado con editor, chat y agente puede ser más simple de configurar y mantener.',
          '**Desarrolladores que quieren alternar entre modelos locales y en la nube en el mismo proyecto.** El soporte BYOLLM en más de 10 perfiles permite prototipar con un modelo en la nube y luego pasar a uno local (o al revés) sin cambiar de herramienta.',
          '**Equipos que evalúan herramientas local-first por motivos de coste o privacidad.** Funcionar por completo con un proveedor local como Ollama o llama.cpp mantiene el código y los prompts fuera de servidores de terceros, y el modo air-gap opcional atiende requisitos más estrictos de no salida de datos.',
          '**Quienes no quieren suscripciones.** La app es gratis en beta abierta y no tiene suscripción; el uso de API en la nube lo cobra el proveedor.',
          '**Early adopters cómodos evaluando software en beta.** La ventana de beta abierta actual ofrece acceso gratuito, incluido comercial, para probar el IDE antes de comprometerse a largo plazo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quién no es adecuado Bodega One Code',
        items: [
          '**Desarrolladores que quieren seguir en VS Code.** Bodega One Code es una aplicación aparte, no una extensión. Para añadir IA a tu VS Code, Cline encaja mejor.',
          '**Equipos que requieren herramientas totalmente de código abierto de principio a fin.** La Quality Enforcement Layer y la orquestación agéntica son propietarias, y se aplica una Business Source License a algunos componentes tras la distribución — los equipos que necesiten que cada capa sea de código abierto (como con Aider, Continue.dev o Cline) deberían revisar primero los términos de licencia.',
          '**Quien necesite una auditoría independiente del bucle de verificación o del modo air-gap.** Esta reseña recoge lo que publica Bodega One Code; PromptQuorum no ha medido el bucle ni probado la seguridad del air-gap. Los entornos regulados deben comprobarlo por su cuenta.',
          '**Desarrolladores que quieren una herramienta de terminal consolidada y de código abierto.** Bodega One Code ya tiene versión de línea de comandos, pero su código es privado; Aider es una herramienta de terminal de código abierto.',
          '**Quien necesite un compromiso de precio a largo plazo.** La app es gratis en beta abierta, pero el fabricante no indica las condiciones tras el lanzamiento completo.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es Bodega One Code?',
            a: 'Bodega One Code es un IDE de codificación de escritorio que combina un editor de código, un panel de chat con IA y un agente de codificación autónomo en una sola aplicación local. Su característica distintiva es BYOLLM (Bring Your Own LLM): el desarrollador elige qué proveedor de modelo — local o en la nube — impulsa el chat y el agente.',
          },
          {
            q: '¿Qué significa BYOLLM?',
            a: 'BYOLLM significa "Bring Your Own LLM" (trae tu propio LLM). En lugar de un IDE atado a un único proveedor de modelo, Bodega One Code puede conectarse a un proveedor de tu elección — un tiempo de ejecución local como Ollama o llama.cpp, o una API en la nube como OpenAI o Anthropic — mediante perfiles de proveedor integrados.',
          },
          {
            q: '¿Qué proveedores de LLM admite Bodega One Code?',
            a: 'Bodega One Code viene con más de 10 perfiles de proveedor: Ollama, LM Studio, llama.cpp, vLLM, LocalAI, KoboldCpp, GPT4All, MLX y Jan para inferencia local, además de OpenAI, Anthropic, Groq, Together AI y OpenRouter para APIs en la nube. Bodega One Code afirma que se puede cambiar entre ellos sin reiniciar la app.',
          },
          {
            q: '¿Es gratuito Bodega One Code?',
            a: 'Sí, durante la beta abierta. El fabricante indica que es gratis para uso personal y comercial, sin clave de licencia, niveles ni límite de equipos. No dice si seguirá así tras el lanzamiento completo, anunciado para más adelante este año. Los modelos en la nube los cobra cada proveedor.',
          },
          {
            q: '¿Es Bodega One Code de código abierto?',
            a: 'No. La app se desarrolla en un repositorio privado. El README del repositorio de versiones menciona una Business Source License tras la distribución y mantiene propietarias la Quality Enforcement Layer y la orquestación agéntica; el registro de cambios dice que la licencia sigue por decidir. Para código abierto, mira Cline o Aider.',
          },
          {
            q: '¿Qué editor usa Bodega One Code?',
            a: 'Bodega One Code se basa en Monaco, el componente de código abierto de Visual Studio Code, y añade autocompletado con Tab, integración con Git y más de 34 herramientas integradas para el agente.',
          },
          {
            q: '¿Qué es el bucle de verificación en 5 pasos?',
            a: 'Es un proceso de control de calidad que Bodega One Code describe como ejecutado tras cada cambio realizado por el agente — que abarca comprobaciones de sintaxis, de tipos y pruebas — antes de que el cambio se marque como completado. Esta es la propia descripción del fabricante sobre su Quality Enforcement Layer; PromptQuorum no ha evaluado su precisión de forma independiente.',
          },
          {
            q: '¿Qué es el modo air-gap en Bodega One Code?',
            a: 'El modo air-gap es un ajuste que, según el fabricante, comprueba 27 rutas de red (beta.55) para bloquear conexiones salientes. No crea reglas de cortafuegos y PromptQuorum no lo ha probado; verifícalo si ningún dato puede salir del equipo.',
          },
          {
            q: '¿Cómo se compara Bodega One Code con Continue.dev, Cline o Aider?',
            a: 'Cline es una extensión de agente de código abierto para VS Code, también disponible en línea de comandos. Continue.dev es una extensión de código abierto cuyo repositorio ya no se mantiene activamente. Aider es una herramienta de terminal de código abierto. Bodega One Code es una aplicación independiente de código cerrado con editor, chat y agente.',
          },
          {
            q: '¿Puedo usar Bodega One Code totalmente sin conexión?',
            a: 'Sí, con un modelo local (por ejemplo mediante Ollama, LM Studio, llama.cpp, vLLM o Jan) y el modo air-gap, que según el fabricante bloquea las conexiones salientes de la app con 27 capas (beta.55). Los modelos en la nube necesitan Internet y se rechazan con el modo activo.',
          },
          {
            q: '¿Bodega One Code admite MCP?',
            a: 'Sí. La documentación indica que las herramientas de los servidores MCP (Model Context Protocol) conectados se suman a las integradas; el modo air-gap rechaza servidores MCP remotos o que dependan de la red.',
          },
          {
            q: '¿En qué sistemas funciona Bodega One Code?',
            a: 'La [página de descargas](https://bodegaone.ai/download) indica Windows 10 o posterior (64 bits), macOS 12 o posterior (Apple Silicon e Intel) y Linux (AppImage o .deb). Señala 8 GB de RAM como mínimo, 16–32 GB para agentes fluidos con modelos locales medianos y 10 GB de disco libre.',
          },
          {
            q: '¿Bodega One Code envía telemetría o requiere cuenta?',
            a: 'Según la documentación, no hay analítica de uso ni informes de fallos. Las versiones beta piden un correo en la pantalla de activación y lo añaden a la lista de la beta; el modo air-gap lo desactiva. Con un modelo en la nube, tus prompts y el contexto del código van a ese proveedor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'La idea central de Bodega One Code — una aplicación local con editor, chat de IA y agente autónomo, dejando el proveedor de modelos a tu elección — encaja con quienes no quieren montarlo con extensiones. La lista de proveedores cubre los principales motores locales y API en la nube, los servidores MCP amplían las herramientas y la app es gratis en beta abierta, también para uso comercial. El bucle de verificación y el modo air-gap de 27 capas son descripciones del fabricante que PromptQuorum no ha probado, el código es privado y no se conocen las condiciones tras el lanzamiento. Quien lo acepte puede probarla; quien necesite código abierto o quiera seguir en VS Code estará mejor con Cline o Aider.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio oficial de Bodega One Code](https://bodegaone.ai) — resumen del producto, lista de proveedores BYOLLM, términos de precio y licencia.',
          '[Bodega One Code (www)](https://www.bodegaone.ai) — sitio de producto espejo.',
          '[Versiones de Bodega One Code en GitHub](https://github.com/BodegaoneAI/bodegaone-releases) — notas de versión e historial de compilaciones.',
          '[Precios](https://bodegaone.ai/pricing) y [descargas](https://bodegaone.ai/download) de Bodega One Code — condiciones de la beta, plataformas y requisitos.',
          '[Documentación](https://bodegaone.ai/docs), [página air-gap](https://bodegaone.ai/air-gap) y [registro de cambios](https://bodegaone.ai/changelog) — herramientas, verificación, modo air-gap e historial.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Continue.dev vs. Cline vs. Aider](/es/power-local-llm/continue-dev-vs-cline-vs-aider-local) — tres herramientas de codificación local de código abierto que se añaden a un editor existente en lugar de sustituirlo.',
          '[Mejores modelos de codificación locales en 2026](/es/power-local-llm/best-local-coding-models-2026) — la capa de modelos: qué modelos abiertos usar con una herramienta BYOLLM como Bodega One Code.',
          '[Agentes de IA locales con MCP en 2026](/es/power-local-llm/local-ai-agents-with-mcp) — para lectores que comparan la lista de herramientas integradas de Bodega One Code con un ecosistema de herramientas abierto basado en MCP.',
          '[Reemplazar GitHub Copilot con un LLM local](/es/power-local-llm/replace-github-copilot-with-local-llm) — contexto más amplio sobre trasladar la asistencia de codificación con IA a modelos locales o autoalojados.',
          '[Centro Power Local LLM](/es/power-local-llm) — biblioteca completa de guías.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/bodega-one-code-review-2026-hero-pt.webp',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-03',
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores avaliando uma IDE de codificação local-first que permite escolher o próprio provedor de LLM em vez de ficar preso a um único fornecedor',
    primaryTerm: 'Bodega One Code',
    title: 'Bodega One Code: uma IDE de codificação local-first BYOLLM',
    seoTitle: 'Bodega One Code: IDE de codificação BYOLLM',
    intro:
      'Bodega One Code é uma IDE de codificação que reúne um editor de código, um painel de chat com IA e um agente de codificação autônomo em um único aplicativo executado na sua própria máquina. A ideia central é "Bring Your Own LLM" (BYOLLM): em vez de vir vinculada a um único provedor de modelo, a Bodega One Code pode ser conectada ao Ollama, LM Studio, llama.cpp ou a uma API na nuvem como OpenAI ou Anthropic, e, segundo o fabricante, permite trocar de provedor sem reiniciar o aplicativo. Esta análise cobre o que a IDE inclui segundo as próprias páginas de produto da Bodega One Code, como funcionam o sistema de provedores e o agente, quais são os termos atuais de preço e licenciamento, e como ela se compara a outras ferramentas de codificação com capacidade local, como Continue.dev, Cline e Aider.',
    metaDescription:
      'Bodega One Code: uma IDE de codificação local-first com troca de provedor BYOLLM, editor Monaco e agente autônomo. Preços, licença, modo air-gap e comparação com Continue.dev, Cline e Aider.',
    twitterDescription:
      'Bodega One Code 2026: IDE de codificação local-first, BYOLLM com 10+ provedores, editor Monaco, agente autônomo, modo air-gap. Preços, licença e comparação com Continue.dev, Cline e Aider.',
    readTime: '10 min de leitura',
    targetKeywords: [
      'bodega one code análise',
      'bodega one code ide',
      'ide de codificação byollm',
      'bodega one code preço',
      'bodega one code vs cursor',
    ],
    leadAnswerBlock:
      '**Vale a pena avaliar o Bodega One Code se você quer um único aplicativo local com editor de código, chat de IA e agente de programação autônomo, escolhendo qual LLM o alimenta.** Ele aceita BYOLLM com motores locais como Ollama, LM Studio, llama.cpp e vLLM e APIs em nuvem como OpenAI e Anthropic; segundo o fabricante, dá para trocar de provedor sem reiniciar. Está em beta aberto, e a [página de preços](https://bodegaone.ai/pricing) informa que é gratuito para uso pessoal e comercial, sem chave de licença, planos ou limite de máquinas. A página não diz se isso continua após o lançamento completo.',
    quickAnswerTop: {
      en: {
        question: 'Should I use Bodega One Code for local-first AI coding?',
        answer:
          'Use Bodega One Code if you want a single desktop IDE that runs an editor, AI chat, and an autonomous coding agent locally while letting you pick the LLM provider — local (Ollama, LM Studio, llama.cpp) or cloud (OpenAI, Anthropic, Groq). Weigh it against Continue.dev, Cline, or Aider if you already work inside VS Code and want an extension instead of a separate application, and note that the Quality Enforcement Layer and agentic orchestration are proprietary, not open source.',
        bullets: [
          'BYOLLM: 10+ provider presets, including Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Bodega One Code states providers can be switched without restarting the IDE.',
          'Monaco-based editor, tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools according to the vendor docs.',
          'Vendor-described verification loop (compile checks, tests, repair) and an air-gap mode with 27 enforcement layers as of beta.55; PromptQuorum has not tested either.',
          'Free during the open beta for personal and commercial work, with no license key or subscription. Cloud model providers bill you directly.',
          'Closed source: the app is developed in a private repository, and the vendor changelog says the source licensing is still being decided.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'Devo usar a Bodega One Code para codificação com IA local-first?',
        answer:
          'Use a Bodega One Code se quiser uma única IDE de desktop que execute localmente um editor, chat com IA e um agente de codificação autônomo, permitindo escolher o provedor de LLM — local (Ollama, LM Studio, llama.cpp) ou nuvem (OpenAI, Anthropic, Groq). Compare-a com Continue.dev, Cline ou Aider se você já trabalha dentro do VS Code e prefere uma extensão em vez de um aplicativo separado, e observe que a Quality Enforcement Layer e a orquestração agêntica são proprietárias, não de código aberto.',
        bullets: [
          'BYOLLM: 10+ perfis de provedor, incluindo Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX e Jan.',
          'A Bodega One Code afirma que os provedores podem ser trocados sem reiniciar a IDE.',
          'Editor baseado no Monaco, preenchimento com Tab, Git, servidores MCP e mais de 34 ferramentas de agente integradas, segundo a documentação.',
          'Ciclo de verificação descrito pelo fabricante (compilação, testes, correção) e modo air-gap de 27 camadas (beta.55); o PromptQuorum não testou nenhum dos dois.',
          'Gratuito no beta aberto para uso pessoal e comercial, sem chave de licença nem assinatura. APIs em nuvem são cobradas pelo provedor.',
          'Código fechado: o app é desenvolvido em repositório privado e, segundo o registro de mudanças, a licença do código ainda está em decisão.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'O que é a Bodega One Code?', anchor: 'what-is-bodega-one-code' },
      { label: 'Versão atual e requisitos', anchor: 'latest-version' },
      { label: 'Quais provedores de LLM ela suporta?', anchor: 'byollm-providers' },
      { label: 'O que o editor inclui?', anchor: 'editor-and-tooling' },
      { label: 'O que é o ciclo de verificação?', anchor: 'quality-enforcement-loop' },
      { label: 'Como funciona o modo air-gap?', anchor: 'air-gap-mode' },
      { label: 'Preços e licença', anchor: 'licensing-and-pricing' },
      { label: 'Prós e contras', anchor: 'tradeoffs' },
      { label: 'Bodega One Code vs. alternativas', anchor: 'vs-alternatives' },
      { label: 'Para quem é indicada', anchor: 'who-should-use' },
      { label: 'Para quem não é indicada', anchor: 'who-should-not-use' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Bodega One Code é uma IDE de codificação com IA local-first que permite aos desenvolvedores trazer seu próprio LLM — por meio de mais de 10 perfis de provedor que abrangem runtimes locais como Ollama e llama.cpp e APIs em nuvem como OpenAI e Anthropic — para alimentar um chat integrado e um agente de codificação autônomo, com um modo air-gap opcional para uso totalmente offline.',
          },
          {
            type: 'plain-terms',
            text: 'É um editor de código, um painel de chat com IA e um agente de IA capaz de editar arquivos e executar comandos, tudo reunido em um aplicativo de desktop, onde você escolhe qual modelo de IA — na sua máquina ou na nuvem — faz o trabalho.',
          },
        ],
        items: [
          'Reúne editor de código, chat com IA e agente de codificação autônomo em um único aplicativo local; construído em torno de "Bring Your Own LLM" (BYOLLM).',
          '10+ perfis de provedor: Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX e Jan.',
          'Os provedores podem, segundo o fabricante, ser trocados sem reiniciar o aplicativo.',
          'Editor baseado no Monaco (componente de código aberto do VS Code), preenchimento com Tab, Git, servidores MCP e mais de 34 ferramentas de agente integradas.',
          'Um ciclo de verificação em 5 etapas descrito pelo fabricante roda após cada alteração do agente: checagem de sintaxe, de tipos e de testes, antes que uma alteração seja marcada como concluída.',
          'Segundo o Bodega One Code, o modo air-gap usa 27 camadas (beta.55) para bloquear as conexões de saída do aplicativo.',
          'Gratuito no beta aberto para uso pessoal e comercial: sem chave de licença, planos, limite de máquinas ou assinatura.',
          'Código fechado. O README do repositório de versões cita uma Business Source License após a distribuição; o registro de mudanças diz que a licença ainda está em decisão.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise descreve o que a Bodega One Code publica sobre si mesma em bodegaone.ai e em seu repositório de releases no GitHub ([github.com/BodegaoneAI/bodegaone-releases](https://github.com/BodegaoneAI/bodegaone-releases)). A PromptQuorum não avaliou de forma independente o ciclo de verificação, o modo air-gap nem a latência da troca de provedor, e não existe relação de afiliação ou comercial entre a PromptQuorum e a Bodega One Code.',
          },
        ],
      },
      whatIs: {
        id: 'what-is-bodega-one-code',
        title: 'O que é a Bodega One Code?',
        content: [
          '**Bodega One Code é uma IDE de codificação de desktop que reúne um editor, uma interface de chat com IA e um agente de codificação autônomo, projetada com a ideia de que é o desenvolvedor — não o fabricante — quem escolhe qual LLM faz o trabalho.** A Bodega One Code chama essa abordagem de "Bring Your Own LLM" (BYOLLM): o próprio aplicativo é a interface e a camada de ferramentas, enquanto o modelo que responde no chat ou conduz o agente de codificação pode ser um modelo totalmente local ou uma API em nuvem hospedada, à escolha do usuário.',
          'Isso difere do padrão de IDEs vinculadas a uma única família de modelos. Como a Bodega One Code separa a interface do provedor de modelo, um desenvolvedor pode começar com um modelo em nuvem como OpenAI ou Anthropic para capacidade máxima, e depois mover o mesmo fluxo de trabalho para um runtime local como Ollama ou llama.cpp ao trabalhar offline ou com código sensível, sem trocar de aplicativo.',
          'O produto é distribuído pelo site bodegaone.ai (também acessível em www.bodegaone.ai), com builds de release rastreados no GitHub em github.com/BodegaoneAI/bodegaone-releases.',
        ],
      },
      requirements: {
        id: 'latest-version',
        title: 'Qual é a versão atual e o que ela exige?',
        content: [
          '**A versão mais recente é a v1.0.0-beta.55, publicada em 11 de dezembro de 2026** ([versões no GitHub](https://github.com/BodegaoneAI/bodegaone-releases/releases)). O app é atualizado com frequência e ainda é um beta.',
          'Roda em Windows 10 ou mais recente (64 bits), macOS 12 ou mais recente e Linux. O fabricante indica 8 GB de RAM como mínimo, 16–32 GB para agentes confortáveis com modelos locais médios e 10 GB de disco livre. GPU não é obrigatória, mas só na CPU funcionam bem apenas modelos pequenos.',
        ],
      },
      byollmProviders: {
        id: 'byollm-providers',
        itemHeadings: true,
        title: 'Quais provedores de LLM a Bodega One Code suporta?',
        content: [
          '**O Bodega One Code traz predefinições para motores locais e APIs em nuvem; o registro de mudanças já contava 36 no beta.38.** Ao escolher uma, editor, chat e agente passam a usar aquele provedor, e segundo o fabricante a troca vale sem reiniciar. Também é possível adicionar um endpoint compatível com OpenAI.',
        ],
        columns: ['Provedor', 'Categoria', 'O que é'],
        rows: [
          { 'Provedor': 'Ollama', 'Categoria': 'Runtime local', 'O que é': 'Servidor de modelos locais popular; opção padrão comum para rodar modelos abertos em uma máquina pessoal.' },
          { 'Provedor': 'LM Studio', 'Categoria': 'Runtime local', 'O que é': 'App de desktop para baixar e servir modelos locais por meio de uma API local compatível com OpenAI.' },
          { 'Provedor': 'llama.cpp', 'Categoria': 'Runtime local', 'O que é': 'O motor de inferência em C/C++ que sustenta muitas ferramentas de modelos locais; pode rodar diretamente como servidor.' },
          { 'Provedor': 'vLLM', 'Categoria': 'Runtime local', 'O que é': 'Servidor de inferência de alto throughput, tipicamente usado em implantações autogerenciadas de nível workstation ou servidor.' },
          { 'Provedor': 'LocalAI', 'Categoria': 'Runtime local', 'O que é': 'Servidor de inferência autogerenciado, compatível com a API da OpenAI, para rodar modelos abertos localmente.' },
          { 'Provedor': 'KoboldCpp', 'Categoria': 'Runtime local', 'O que é': 'Servidor de inferência local baseado em llama.cpp, originalmente popular na comunidade de roleplay e escrita criativa local.' },
          { 'Provedor': 'GPT4All', 'Categoria': 'Runtime local', 'O que é': 'App de desktop e motor de inferência local para rodar modelos abertos sem conexão com a nuvem.' },
          { 'Provedor': 'MLX', 'Categoria': 'Runtime local', 'O que é': 'Framework de computação com arrays da Apple, usado para rodar modelos locais com eficiência em Apple Silicon.' },
          { 'Provedor': 'Jan', 'Categoria': 'Runtime local', 'O que é': 'App de desktop de código aberto, no estilo ChatGPT, para rodar modelos locais via um motor de inferência integrado ou externo.' },
          { 'Provedor': 'OpenAI', 'Categoria': 'API em nuvem', 'O que é': 'Acesso via API hospedada à família de modelos GPT da OpenAI; requer uma chave de API OpenAI e acesso à internet.' },
          { 'Provedor': 'Anthropic', 'Categoria': 'API em nuvem', 'O que é': 'Acesso via API hospedada à família de modelos Claude da Anthropic; requer uma chave de API Anthropic e acesso à internet.' },
          { 'Provedor': 'Groq', 'Categoria': 'API em nuvem', 'O que é': 'API de inferência hospedada conhecida pela baixa latência ao servir modelos abertos em hardware LPU próprio.' },
          { 'Provedor': 'Together AI', 'Categoria': 'API em nuvem', 'O que é': 'API de inferência hospedada com um catálogo de modelos abertos em infraestrutura de nuvem compartilhada.' },
          { 'Provedor': 'OpenRouter', 'Categoria': 'API em nuvem', 'O que é': 'Roteador de API hospedado que encaminha solicitações a muitos provedores de modelos subjacentes por meio de um único endpoint e chave.' },
        ],
        note: 'A tabela mostra uma seleção. Predefinições adicionadas depois incluem xAI, Cerebras, SambaNova, DeepInfra, Novita, Nebius, TabbyAPI e SGLang ([registro de mudanças](https://bodegaone.ai/changelog)). A lista pode mudar entre versões.',
      },
      editorTooling: {
        id: 'editor-and-tooling',
        title: 'O que o editor e as ferramentas incluem?',
        content: [
          '**O editor principal da Bodega One Code é construído sobre o Monaco, o mesmo componente de editor de código aberto que alimenta o Visual Studio Code**, então destaque de sintaxe, edição multiarquivo e navegação orientada por teclado devem parecer familiares para quem vem do VS Code ou de um fork dele.',
        ],
        items: [
          '**Autocompletar por tabulação** — completude de código em linha, orientada por modelo, acionada enquanto você digita, conceitualmente semelhante aos recursos de completude de ferramentas no estilo Copilot.',
          '**Integração com Git** — operações de controle de versão ficam disponíveis dentro da IDE, sem exigir um terminal ou cliente Git separado.',
          '**Mais de 34 ferramentas integradas** — a documentação lista ferramentas de arquivos, comandos de shell, busca na web, memória e outras, que o agente pode chamar numa tarefa.',
          '**Chat e agente no mesmo aplicativo** — a interface de chat para perguntas e o agente autônomo para alterações em várias etapas rodam ambos dentro do mesmo app e podem usar o mesmo provedor de LLM configurado.',
          '**MCP, CLI e agentes em paralelo** — servidores MCP adicionam ferramentas, há uma versão de linha de comando (Bodega One Code CLI) e subagentes podem trabalhar em uma cópia própria do projeto, com mudanças aguardando sua revisão.',
        ],
      },
      qualityEnforcement: {
        id: 'quality-enforcement-loop',
        title: 'O que é o ciclo de verificação em 5 etapas?',
        content: [
          '**O Bodega One Code descreve um ciclo de verificação, a Quality Enforcement Layer (QEL), que confere o código do agente com comandos de compilação e teste.** Segundo a [documentação](https://bodegaone.ai/docs/code/qel-verification), ela monta uma lista a partir do seu pedido, pontua o resultado, roda compilação e testes nas linguagens suportadas e envia instruções de correção quando a nota é baixa. O PromptQuorum não mediu precisão, falsos positivos nem tempo adicional.',
          'A implicação prática, segundo a descrição do fabricante, é que o agente deve detectar sintaxe quebrada, erros de tipo e testes falhos por conta própria, em vez de deixar essa verificação inteiramente para o desenvolvedor depois. Se isso se confirma na prática depende da linguagem do projeto, da cobertura de testes e da configuração — nada disso foi testado diretamente nesta análise.',
          'A Quality Enforcement Layer e a orquestração agêntica são proprietárias. Uma ferramenta ausente conta como neutra e linguagens sem verificação aparecem como não verificadas, então passar não é garantia.',
        ],
      },
      airGap: {
        id: 'air-gap-mode',
        title: 'Como funciona o modo air-gap?',
        content: [
          '**O Bodega One Code oferece um modo air-gap que, segundo o fabricante, verifica 27 caminhos de rede distintos (beta.55), incluindo ferramentas web, atualizações, modelos em nuvem, envios Git e servidores MCP remotos.** Serve para trabalhos em que código e prompts devem ficar na máquina; os modelos precisam ser locais (por exemplo, Ollama, LM Studio ou llama.cpp).',
          'O PromptQuorum não testou essas camadas. O próprio fabricante avisa que o modo não cria regras de firewall no sistema, que comandos de rede no shell são bloqueados por padrão de texto (um script que baixa por conta própria não é detectado) e que o atestado é um indício, não uma prova ([página air-gap](https://bodegaone.ai/air-gap)). Se nenhum dado pode sair, confira com firewall ou monitor de rede.',
        ],
      },
      licensingPricing: {
        id: 'licensing-and-pricing',
        itemHeadings: true,
        title: 'Quanto custa a Bodega One Code e qual é a licença?',
        content: [
          '**O Bodega One Code está em beta aberto e, segundo o fabricante, é gratuito para uso pessoal e comercial.** Não há menção a chave de licença, planos de conta ou limite de máquinas. Os provedores de modelos em nuvem cobram diretamente pelo uso das APIs. Alguns diretórios ainda mostram um preço Pro único de US$ 39; segundo o [registro de mudanças](https://bodegaone.ai/changelog), essa menção foi retirada no beta.39.',
        ],
        columns: ['Plano', 'Preço', 'Máquinas', 'Notas'],
        rows: [
          { 'Plano': 'Beta aberto (atual)', 'Preço': 'Gratuito', 'Máquinas': 'Sem limite citado', 'Notas': 'Uso pessoal e comercial; sem chave de licença' },
          { 'Plano': 'Após o lançamento', 'Preço': 'Não informado', 'Máquinas': 'Não informado', 'Notas': 'O fabricante anuncia o lançamento completo para mais adiante neste ano' },
        ],
        note: 'O aplicativo é de código fechado. A única restrição citada no registro de mudanças é não redistribuir, revender ou mudar a marca, e a licença do código segue em decisão. Confirme as condições em [bodegaone.ai](https://bodegaone.ai/pricing), pois podem mudar no beta.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras',
        columns: ['Vantagem', 'O que significa na prática', 'Limitação / ressalva'],
        rows: [
          {
            'Vantagem': 'Escolha de provedor (BYOLLM)',
            'O que significa na prática': 'Você não fica preso a um único fornecedor de modelo — alterne entre provedores locais e em nuvem conforme o projeto ou orçamento exigir.',
            'Limitação / ressalva': 'A qualidade da saída ainda depende inteiramente do modelo escolhido; um modelo local pequeno não vai igualar o raciocínio de um modelo de nuvem de ponta.',
          },
          {
            'Vantagem': 'Um aplicativo para editor, chat e agente',
            'O que significa na prática': 'Sem troca de contexto entre um editor separado e uma ferramenta de chat com IA à parte.',
            'Limitação / ressalva': 'É um aplicativo independente, não uma extensão do VS Code — migrar de uma instalação existente do VS Code significa adotar um novo app em vez de adicionar um plugin.',
          },
          {
            'Vantagem': 'Local-first, com opção air-gap',
            'O que significa na prática': 'Pode usar apenas modelos locais, e o modo air-gap bloqueia os caminhos de saída do próprio app.',
            'Limitação / ressalva': 'A eficácia do modo air-gap e a precisão do ciclo de verificação são afirmações do fabricante que esta análise não testou de forma independente.',
          },
          {
            'Vantagem': 'Sem preço por assinatura',
            'O que significa na prática': 'O beta aberto é gratuito para uso pessoal e comercial, sem assinatura.',
            'Limitação / ressalva': 'O fabricante não diz se o app continuará gratuito após o lançamento completo.',
          },
          {
            'Vantagem': 'Mais de 34 ferramentas e MCP',
            'O que significa na prática': 'Ferramentas de arquivos, shell e web já vêm prontas e servidores MCP adicionam outras.',
            'Limitação / ressalva': 'Mais ferramentas significam mais permissões a revisar; no modo Act o agente age sem pedir aprovação.',
          },
          {
            'Vantagem': 'Superfície de edição familiar',
            'O que significa na prática': 'O editor baseado em Monaco e o autocompletar por tabulação devem parecer imediatamente familiares para usuários do VS Code.',
            'Limitação / ressalva': 'A Quality Enforcement Layer e a orquestração agêntica são proprietárias — não é possível inspecionar ou modificar como o ciclo de verificação funciona internamente.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Bodega One Code vs. Continue.dev, Cline e Aider',
        columns: ['Ferramenta', 'Link', 'Formato', 'Escolha de modelo', 'Design local-first', 'Diferença principal'],
        rows: [
          {
            'Ferramenta': 'Bodega One Code',
            'Link': '[bodegaone.ai](https://bodegaone.ai)',
            'Formato': 'IDE de desktop independente (editor + chat + agente em um app)',
            'Escolha de modelo': 'BYOLLM: 10+ perfis, locais e em nuvem',
            'Design local-first': 'Construída em torno de provedores locais, com modo air-gap opcional',
            'Diferença principal': 'Um único aplicativo substitui o próprio editor, em vez de apenas adicionar uma camada de IA a um editor existente; os componentes centrais do agente são proprietários.',
          },
          {
            'Ferramenta': 'Continue.dev',
            'Link': '[docs.continue.dev](https://docs.continue.dev)',
            'Formato': 'Extensão de código aberto para VS Code e JetBrains; repositório sem manutenção',
            'Escolha de modelo': 'Configurável para provedores locais (Ollama, LM Studio) ou em nuvem',
            'Design local-first': 'Depende inteiramente do provedor configurado; sem recurso air-gap dedicado',
            'Diferença principal': 'Adiciona IA ao editor que você já usa. Seu [repositório](https://github.com/continuedev/continue) diz que a 2.0.0 foi a versão final.',
          },
          {
            'Ferramenta': 'Cline',
            'Link': '[cline.bot](https://cline.bot)',
            'Formato': 'Extensão de código aberto para agente autônomo no VS Code',
            'Escolha de modelo': 'Configurável para provedores locais ou em nuvem via endpoints compatíveis com API',
            'Design local-first': 'Depende do provedor configurado',
            'Diferença principal': 'Extensão focada em agente, com aprovação humana para edições de arquivos e comandos, dentro do VS Code.',
          },
          {
            'Ferramenta': 'Aider',
            'Link': '[aider.chat](https://aider.chat)',
            'Formato': 'Ferramenta de código aberto de programação em dupla com IA, baseada em terminal',
            'Escolha de modelo': 'Configurável para provedores locais ou em nuvem via endpoints compatíveis com API',
            'Design local-first': 'Depende do provedor configurado; sem editor gráfico próprio',
            'Diferença principal': 'Fluxo de trabalho em linha de comando construído em torno de commits do Git, sem interface de edição integrada.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem a Bodega One Code é indicada',
        items: [
          '**Desenvolvedores que querem um único app em vez de um editor mais uma camada de IA separada.** Se manter uma pilha de extensões do VS Code para recursos de IA parece uma fricção, uma IDE unificada com editor, chat e agente pode ser mais simples de configurar e manter.',
          '**Desenvolvedores que querem alternar entre modelos locais e em nuvem no mesmo projeto.** O suporte a BYOLLM em mais de 10 perfis permite prototipar com um modelo em nuvem e depois migrar para um local (ou o contrário) sem trocar de ferramenta.',
          '**Equipes avaliando ferramentas local-first por motivos de custo ou privacidade.** Rodar inteiramente com um provedor local como Ollama ou llama.cpp mantém código e prompts fora de servidores de terceiros, e o modo air-gap opcional atende requisitos mais rígidos de não saída de dados.',
          '**Quem não quer assinatura.** O app é gratuito no beta aberto e não tem assinatura; o uso de APIs em nuvem é cobrado pelo provedor.',
          '**Early adopters confortáveis avaliando software em beta.** A janela de beta aberto atual oferece acesso gratuito, inclusive comercial, para testar a IDE antes de um compromisso de longo prazo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quem a Bodega One Code não é indicada',
        items: [
          '**Desenvolvedores que querem continuar no VS Code.** O Bodega One Code é um aplicativo separado, não uma extensão. Para ter IA no seu VS Code, o Cline se encaixa melhor.',
          '**Equipes que exigem ferramentas totalmente de código aberto de ponta a ponta.** A Quality Enforcement Layer e a orquestração agêntica são proprietárias, e uma Business Source License se aplica a alguns componentes após a distribuição — equipes que precisam que cada camada seja de código aberto (como com Aider, Continue.dev ou Cline) devem revisar primeiro os termos de licença.',
          '**Quem precisa de auditoria independente do ciclo de verificação ou do modo air-gap.** Esta análise relata o que o Bodega One Code publica; o PromptQuorum não mediu o ciclo nem testou a segurança do air-gap. Ambientes regulados devem verificar por conta própria.',
          '**Desenvolvedores que querem uma ferramenta de terminal consolidada e de código aberto.** O Bodega One Code já tem versão de linha de comando, mas o código é privado; o Aider é uma ferramenta de terminal de código aberto.',
          '**Quem precisa de um compromisso de preço de longo prazo.** O app é gratuito no beta aberto, mas o fabricante não informa as condições após o lançamento completo.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que é a Bodega One Code?',
            a: 'Bodega One Code é uma IDE de codificação de desktop que reúne um editor de código, um painel de chat com IA e um agente de codificação autônomo em um único aplicativo local. Sua característica distintiva é o BYOLLM (Bring Your Own LLM): o desenvolvedor escolhe qual provedor de modelo — local ou nuvem — alimenta o chat e o agente.',
          },
          {
            q: 'O que significa BYOLLM?',
            a: 'BYOLLM significa "Bring Your Own LLM" (traga seu próprio LLM). Em vez de uma IDE vinculada a um único provedor de modelo, a Bodega One Code pode ser conectada a um provedor de sua escolha — um runtime local como Ollama ou llama.cpp, ou uma API em nuvem como OpenAI ou Anthropic — por meio de perfis de provedor integrados.',
          },
          {
            q: 'Quais provedores de LLM a Bodega One Code suporta?',
            a: 'A Bodega One Code vem com mais de 10 perfis de provedor: Ollama, LM Studio, llama.cpp, vLLM, LocalAI, KoboldCpp, GPT4All, MLX e Jan para inferência local, além de OpenAI, Anthropic, Groq, Together AI e OpenRouter para APIs em nuvem. A Bodega One Code afirma que é possível trocar entre eles sem reiniciar o app.',
          },
          {
            q: 'A Bodega One Code é gratuita?',
            a: 'Sim, durante o beta aberto. O fabricante informa que é gratuito para uso pessoal e comercial, sem chave de licença, planos ou limite de máquinas. Não diz se continuará assim após o lançamento completo, anunciado para mais adiante neste ano. Modelos em nuvem são cobrados pelo provedor.',
          },
          {
            q: 'A Bodega One Code é de código aberto?',
            a: 'Não. O app é desenvolvido em repositório privado. O README do repositório de versões cita uma Business Source License após a distribuição e mantém proprietárias a Quality Enforcement Layer e a orquestração agêntica; o registro de mudanças diz que a licença ainda está em decisão. Para código aberto, veja Cline ou Aider.',
          },
          {
            q: 'Qual editor a Bodega One Code usa?',
            a: 'O Bodega One Code é baseado no Monaco, componente de código aberto do Visual Studio Code, e adiciona preenchimento com Tab, integração com Git e mais de 34 ferramentas integradas para o agente.',
          },
          {
            q: 'O que é o ciclo de verificação em 5 etapas?',
            a: 'É um processo de controle de qualidade que a Bodega One Code descreve rodando após cada alteração feita pelo agente — cobrindo checagem de sintaxe, de tipos e testes — antes que a alteração seja marcada como concluída. Esta é a própria descrição do fabricante sobre sua Quality Enforcement Layer; a PromptQuorum não avaliou sua precisão de forma independente.',
          },
          {
            q: 'O que é o modo air-gap na Bodega One Code?',
            a: 'O modo air-gap é uma configuração que, segundo o fabricante, verifica 27 caminhos de rede (beta.55) para bloquear conexões de saída. Não cria regras de firewall e o PromptQuorum não o testou; verifique se nenhum dado puder sair da máquina.',
          },
          {
            q: 'Como a Bodega One Code se compara ao Continue.dev, Cline ou Aider?',
            a: 'O Cline é uma extensão de agente de código aberto para VS Code, também disponível em linha de comando. O Continue.dev é uma extensão de código aberto cujo repositório não é mais mantido ativamente. O Aider é uma ferramenta de terminal de código aberto. O Bodega One Code é um aplicativo independente de código fechado com editor, chat e agente.',
          },
          {
            q: 'Posso usar a Bodega One Code totalmente offline?',
            a: 'Sim, com um modelo local (por exemplo via Ollama, LM Studio, llama.cpp, vLLM ou Jan) e o modo air-gap, que segundo o fabricante bloqueia as conexões de saída do app com 27 camadas (beta.55). Modelos em nuvem precisam de internet e são recusados com o modo ativo.',
          },
          {
            q: 'O Bodega One Code é compatível com MCP?',
            a: 'Sim. A documentação informa que as ferramentas de servidores MCP (Model Context Protocol) conectados se somam às integradas; o modo air-gap recusa servidores MCP remotos ou dependentes de rede.',
          },
          {
            q: 'Em quais sistemas o Bodega One Code funciona?',
            a: 'A [página de download](https://bodegaone.ai/download) indica Windows 10 ou mais recente (64 bits), macOS 12 ou mais recente (Apple Silicon e Intel) e Linux (AppImage ou .deb). Cita 8 GB de RAM como mínimo, 16–32 GB para agentes confortáveis com modelos locais médios e 10 GB de disco livre.',
          },
          {
            q: 'O Bodega One Code envia telemetria ou exige conta?',
            a: 'Segundo a documentação, não há análise de uso nem relatórios de falha. As versões beta pedem um e-mail na tela de ativação e o incluem na lista do beta; o modo air-gap desativa isso. Com um modelo em nuvem, seus prompts e o contexto do código vão para esse provedor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'A ideia central do Bodega One Code — um aplicativo local com editor, chat de IA e agente autônomo, deixando o provedor de modelos à sua escolha — serve a quem não quer montar isso com extensões. A lista de provedores cobre os principais motores locais e APIs em nuvem, servidores MCP ampliam as ferramentas e o app é gratuito no beta aberto, inclusive para uso comercial. O ciclo de verificação e o modo air-gap de 27 camadas são descrições do fabricante que o PromptQuorum não testou, o código é privado e as condições após o lançamento não foram informadas. Quem aceita isso pode testar; quem precisa de código aberto ou quer ficar no VS Code fica melhor com Cline ou Aider.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site oficial da Bodega One Code](https://bodegaone.ai) — visão geral do produto, lista de provedores BYOLLM, termos de preço e licença.',
          '[Bodega One Code (www)](https://www.bodegaone.ai) — site espelho do produto.',
          '[Releases da Bodega One Code no GitHub](https://github.com/BodegaoneAI/bodegaone-releases) — notas de release e histórico de builds.',
          '[Preços](https://bodegaone.ai/pricing) e [download](https://bodegaone.ai/download) do Bodega One Code — condições do beta, plataformas e requisitos.',
          '[Documentação](https://bodegaone.ai/docs), [página air-gap](https://bodegaone.ai/air-gap) e [registro de mudanças](https://bodegaone.ai/changelog) — ferramentas, verificação, modo air-gap e histórico.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Continue.dev vs. Cline vs. Aider](/pt/power-local-llm/continue-dev-vs-cline-vs-aider-local) — três ferramentas de codificação local de código aberto que se conectam a um editor existente em vez de substituí-lo.',
          '[Melhores modelos de codificação locais em 2026](/pt/power-local-llm/best-local-coding-models-2026) — a camada de modelos: quais modelos abertos usar com uma ferramenta BYOLLM como a Bodega One Code.',
          '[Agentes de IA locais com MCP em 2026](/pt/power-local-llm/local-ai-agents-with-mcp) — para leitores que comparam a lista de ferramentas integradas da Bodega One Code a um ecossistema de ferramentas aberto baseado em MCP.',
          '[Substituir o GitHub Copilot por um LLM local](/pt/power-local-llm/replace-github-copilot-with-local-llm) — contexto mais amplo sobre mover a assistência de codificação com IA para modelos locais ou autogerenciados.',
          '[Hub Power Local LLM](/pt/power-local-llm) — biblioteca completa de guias.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/bodega-one-code-review-2026-hero-ja.webp',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-03',
    educationalLevel: 'Intermediate',
    audience: 'LLMプロバイダーを自分で選べるローカルファーストのAIコーディングIDEを検討している開発者',
    primaryTerm: 'Bodega One Code',
    title: 'Bodega One Codeレビュー：BYOLLM対応のローカルファーストIDE',
    seoTitle: 'Bodega One Codeレビュー：BYOLLM IDE',
    intro:
      'Bodega One Codeは、コードエディタ、AIチャット、自律型コーディングエージェントを1つのアプリにまとめ、自分のマシン上で動作させるコーディングIDEです。中心となる考え方は「Bring Your Own LLM」（BYOLLM）：1つのモデルプロバイダーに固定されるのではなく、Ollama、LM Studio、llama.cpp、あるいはOpenAIやAnthropicなどのクラウドAPIに接続でき、Bodega One Codeによれば、アプリを再起動せずにプロバイダーを切り替えられるとされています。本レビューでは、Bodega One Code自身の製品ページに基づきIDEに何が含まれるか、プロバイダーとエージェントの仕組み、現在の価格とライセンス条件、そしてContinue.dev、Cline、Aiderといった他のローカル対応コーディングツールとの比較を扱います。',
    metaDescription:
      'Bodega One Codeレビュー：BYOLLMプロバイダー切り替え、Monacoエディタ、自律エージェントを備えたローカルファーストのコーディングIDE。価格、ライセンス、エアギャップモード、Continue.dev・Cline・Aiderとの比較。',
    twitterDescription:
      'Bodega One Codeレビュー2026：ローカルファーストのコーディングIDE、10以上のプロバイダーに対応するBYOLLM、Monacoエディタ、自律エージェント、エアギャップモード。価格・ライセンス・Continue.dev/Cline/Aiderとの比較。',
    readTime: '10分で読了',
    targetKeywords: [
      'bodega one code レビュー',
      'bodega one code ide',
      'byollm コーディング ide',
      'bodega one code 価格',
      'bodega one code vs cursor',
    ],
    leadAnswerBlock:
      '**Bodega One Code は、コードエディタ、AIチャット、自律型コーディングエージェントをまとめたローカルアプリを1つ使いたく、動かす LLM を自分で選びたい人に検討の価値があります。** Ollama、LM Studio、llama.cpp、vLLM などのローカル実行環境と、OpenAI や Anthropic などのクラウドAPIに対応する BYOLLM 型で、開発元によると再起動なしで切り替えられます。現在はオープンベータで、[開発元の料金ページ](https://bodegaone.ai/pricing)は個人・商用ともに無料、ライセンスキーやプラン区分、台数制限なしと説明しています。正式公開後も無料かどうかは記載されていません。',
    quickAnswerTop: {
      en: {
        question: 'Should I use Bodega One Code for local-first AI coding?',
        answer:
          'Use Bodega One Code if you want a single desktop IDE that runs an editor, AI chat, and an autonomous coding agent locally while letting you pick the LLM provider — local (Ollama, LM Studio, llama.cpp) or cloud (OpenAI, Anthropic, Groq). Weigh it against Continue.dev, Cline, or Aider if you already work inside VS Code and want an extension instead of a separate application, and note that the Quality Enforcement Layer and agentic orchestration are proprietary, not open source.',
        bullets: [
          'BYOLLM: 10+ provider presets, including Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Bodega One Code states providers can be switched without restarting the IDE.',
          'Monaco-based editor, tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools according to the vendor docs.',
          'Vendor-described verification loop (compile checks, tests, repair) and an air-gap mode with 27 enforcement layers as of beta.55; PromptQuorum has not tested either.',
          'Free during the open beta for personal and commercial work, with no license key or subscription. Cloud model providers bill you directly.',
          'Closed source: the app is developed in a private repository, and the vendor changelog says the source licensing is still being decided.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'ローカルファーストのAIコーディングにBodega One Codeを使うべきですか？',
        answer:
          'エディタ、AIチャット、自律型コーディングエージェントをローカルで動かす単一のデスクトップIDEが欲しく、かつLLMプロバイダーを自分で選びたい場合（ローカル：Ollama、LM Studio、llama.cpp、クラウド：OpenAI、Anthropic、Groq）はBodega One Codeを使ってください。すでにVS Code内で作業しており、独立アプリではなく拡張機能を求める場合はContinue.dev、Cline、Aiderと比較検討してください。また、Quality Enforcement Layerとエージェントオーケストレーションはオープンソースではなく独自仕様である点に注意してください。',
        bullets: [
          'BYOLLM：Ollama、LM Studio、OpenAI、Anthropic、Groq、Together AI、OpenRouter、vLLM、llama.cpp、LocalAI、KoboldCpp、GPT4All、MLX、Janを含む10以上のプロバイダープリセット。',
          'Bodega One Codeによれば、IDEを再起動せずにプロバイダーを切り替えられるとされています。',
          'Monaco ベースのエディタ、Tab 補完、Git 連携、MCP サーバー対応、開発元ドキュメントによる34以上の内蔵エージェントツール。',
          '開発元が説明する検証ループ（コンパイル確認、テスト、修正）と、27層のエアギャップモード（beta.55時点）。PromptQuorum はいずれも未テストです。',
          'オープンベータ中は個人・商用とも無料で、ライセンスキーもサブスクもありません。クラウドAPIの料金は各提供元に支払います。',
          'クローズドソースです。非公開リポジトリで開発され、変更履歴によるとソースのライセンス方針は検討中です。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Bodega One Codeとは？', anchor: 'what-is-bodega-one-code' },
      { label: '最新版と動作要件', anchor: 'latest-version' },
      { label: 'どのLLMプロバイダーに対応？', anchor: 'byollm-providers' },
      { label: 'エディタには何が含まれる？', anchor: 'editor-and-tooling' },
      { label: '検証ループとは？', anchor: 'quality-enforcement-loop' },
      { label: 'エアギャップモードの仕組み', anchor: 'air-gap-mode' },
      { label: '価格とライセンス', anchor: 'licensing-and-pricing' },
      { label: 'トレードオフ', anchor: 'tradeoffs' },
      { label: 'Bodega One Code vs. 代替ツール', anchor: 'vs-alternatives' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '向いていない人', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Bodega One Codeはローカルファーストなコーディング用AI IDEで、Ollamaやllama.cppなどのローカルランタイムからOpenAIやAnthropicなどのクラウドAPIまで10以上のプロバイダープリセットを通じて自分のLLMを持ち込み、統合チャットと自律型コーディングエージェントを動かせます。完全オフライン利用向けのエアギャップモードもオプションで用意されています。',
          },
          {
            type: 'plain-terms',
            text: 'コードエディタ、AIチャットパネル、ファイル編集やコマンド実行ができるAIエージェントを1つのデスクトップアプリにまとめたもので、自分のマシンかクラウドか、どのAIモデルに作業させるかを自分で選べます。',
          },
        ],
        items: [
          'コードエディタ、AIチャット、自律型コーディングエージェントを1つのローカルアプリに統合。「Bring Your Own LLM」（BYOLLM）を中心に設計。',
          '10以上のプロバイダープリセット：Ollama、LM Studio、OpenAI、Anthropic、Groq、Together AI、OpenRouter、vLLM、llama.cpp、LocalAI、KoboldCpp、GPT4All、MLX、Jan。',
          'ベンダーによれば、アプリを再起動せずにプロバイダーを切り替え可能。',
          'Monaco ベースのエディタ（VS Code のオープンソース部品）、Tab 補完、Git 連携、MCP サーバー対応、34以上の内蔵エージェントツール。',
          'ベンダーが説明する5段階の検証ループがエージェントの変更ごとに実行される：構文チェック、型チェック、テストを経てから変更が完了とマークされる。',
          '開発元によると、エアギャップモードは27層（beta.55時点）でアプリの外向き通信を遮断します。',
          'オープンベータ中は個人・商用とも無料。ライセンスキー、プラン区分、台数制限、サブスクはありません。',
          'クローズドソースです。リリース用リポジトリの README は配布後の Business Source License に触れていますが、変更履歴ではライセンス方針は検討中です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、Bodega One Codeがbodegaone.aiおよびGitHubのリリースリポジトリ（github.com/BodegaoneAI/bodegaone-releases）で自ら公開している内容を記述したものです。PromptQuorumは検証ループ、エアギャップモード、プロバイダー切り替えの遅延を独自に検証しておらず、PromptQuorumとBodega One Codeの間にアフィリエイトや商業的な関係は存在しません。',
          },
        ],
      },
      whatIs: {
        id: 'what-is-bodega-one-code',
        title: 'Bodega One Codeとは？',
        content: [
          '**Bodega One Codeは、エディタ、AIチャットインターフェース、自律型コーディングエージェントをまとめたデスクトップ型コーディングIDEで、ベンダーではなく開発者自身がどのLLMに作業させるかを選ぶという考え方で設計されています。** Bodega One Codeはこのアプローチを「Bring Your Own LLM」（BYOLLM）と呼んでいます：アプリ自体がインターフェースとツールレイヤーであり、チャットに応答したりコーディングエージェントを動かしたりするモデルは、ユーザーが選ぶ完全ローカルモデルでも、ホスト型クラウドAPIでも構いません。',
          'これは1つのモデルファミリーに固定されるIDEの標準的な動作とは異なります。Bodega One Codeがインターフェースをモデルプロバイダーから分離しているため、開発者は最大限の能力を求めてOpenAIやAnthropicのようなクラウドモデルから始め、オフライン作業や機密性の高いコードを扱う際には、アプリを切り替えることなく同じワークフローをOllamaやllama.cppのようなローカルランタイムに移すことができます。',
          '製品はbodegaone.ai（www.bodegaone.aiでもアクセス可能）を通じて配布されており、リリースビルドはGitHub（github.com/BodegaoneAI/bodegaone-releases）で追跡されています。',
        ],
      },
      requirements: {
        id: 'latest-version',
        title: '最新版はどれで、何が必要ですか？',
        content: [
          '**最新版は2026年12月11日公開の v1.0.0-beta.55 です**（[GitHub リリース](https://github.com/BodegaoneAI/bodegaone-releases/releases)）。更新は頻繁で、まだベータ版です。',
          'Windows 10 以降（64ビット）、macOS 12 以降、Linux で動きます。開発元は最低 RAM を8 GB、中規模ローカルモデルで快適に使うには16〜32 GB、空き容量10 GBとしています。GPU は必須ではありませんが、CPU では小さなモデルが中心になります。',
        ],
      },
      byollmProviders: {
        id: 'byollm-providers',
        itemHeadings: true,
        title: 'Bodega One Codeはどのプロバイダーをサポートしていますか？',
        content: [
          '**Bodega One Code にはローカル実行環境とクラウドAPIのプリセットが内蔵され、変更履歴では beta.38 の時点で36件でした。** プリセットを選ぶとエディタ、チャット、エージェントがその提供元を使い、開発元によると再起動は不要です。OpenAI 互換の独自エンドポイントも追加できます。',
        ],
        columns: ['プロバイダー', 'カテゴリ', '概要'],
        rows: [
          { 'プロバイダー': 'Ollama', 'カテゴリ': 'ローカルランタイム', '概要': '人気のローカルモデルサーバー。個人マシンでオープンウェイトモデルを動かす際の一般的な既定選択肢。' },
          { 'プロバイダー': 'LM Studio', 'カテゴリ': 'ローカルランタイム', '概要': 'OpenAI互換のローカルAPI経由でローカルモデルをダウンロード・提供するデスクトップアプリ。' },
          { 'プロバイダー': 'llama.cpp', 'カテゴリ': 'ローカルランタイム', '概要': '多くのローカルモデルツールの基盤となるC/C++推論エンジン。サーバーとして直接実行可能。' },
          { 'プロバイダー': 'vLLM', 'カテゴリ': 'ローカルランタイム', '概要': 'ワークステーションやサーバー級の自己ホスト展開で使われることが多い高スループット推論サーバー。' },
          { 'プロバイダー': 'LocalAI', 'カテゴリ': 'ローカルランタイム', '概要': 'オープンモデルをローカルで動かすための、OpenAI API互換の自己ホスト型推論サーバー。' },
          { 'プロバイダー': 'KoboldCpp', 'カテゴリ': 'ローカルランタイム', '概要': 'llama.cppベースのローカル推論サーバーで、もともとローカルロールプレイや創作コミュニティで人気。' },
          { 'プロバイダー': 'GPT4All', 'カテゴリ': 'ローカルランタイム', '概要': 'クラウド接続なしでオープンモデルを動かすためのデスクトップアプリ兼ローカル推論エンジン。' },
          { 'プロバイダー': 'MLX', 'カテゴリ': 'ローカルランタイム', '概要': 'Apple Silicon上で効率的にローカルモデルを動かすためのAppleの配列計算フレームワーク。' },
          { 'プロバイダー': 'Jan', 'カテゴリ': 'ローカルランタイム', '概要': '内蔵または外部の推論エンジンでローカルモデルを動かす、ChatGPT風のオープンソースデスクトップアプリ。' },
          { 'プロバイダー': 'OpenAI', 'カテゴリ': 'クラウドAPI', '概要': 'OpenAIのGPTモデルファミリーへのホスト型APIアクセス。OpenAI APIキーとインターネット接続が必要。' },
          { 'プロバイダー': 'Anthropic', 'カテゴリ': 'クラウドAPI', '概要': 'AnthropicのClaudeモデルファミリーへのホスト型APIアクセス。Anthropic APIキーとインターネット接続が必要。' },
          { 'プロバイダー': 'Groq', 'カテゴリ': 'クラウドAPI', '概要': '独自のLPUハードウェアでオープンモデルを提供する低レイテンシで知られるホスト型推論API。' },
          { 'プロバイダー': 'Together AI', 'カテゴリ': 'クラウドAPI', '概要': '共有クラウドインフラ上でオープンモデルのカタログを提供するホスト型推論API。' },
          { 'プロバイダー': 'OpenRouter', 'カテゴリ': 'クラウドAPI', '概要': '1つのエンドポイントとキーを通じて多数の基盤モデルプロバイダーにリクエストを中継するホスト型APIルーター。' },
        ],
        note: '表は一部です。後から追加されたプリセットには xAI、Cerebras、SambaNova、DeepInfra、Novita、Nebius、TabbyAPI、SGLang などがあります（[変更履歴](https://bodegaone.ai/changelog)）。内容はバージョンで変わる場合があります。',
      },
      editorTooling: {
        id: 'editor-and-tooling',
        title: 'エディタとツールには何が含まれますか？',
        content: [
          '**Bodega One Codeの中核エディタは、Visual Studio Codeと同じオープンソースのエディタコンポーネントであるMonacoをベースにしています。** そのため、シンタックスハイライト、複数ファイル編集、キーボード主体のナビゲーションは、VS Codeやそのフォークに慣れている人には馴染みやすいはずです。',
        ],
        items: [
          '**タブ補完** — 入力中にトリガーされるインライン・モデル駆動のコード補完で、Copilot系ツールの補完機能と概念的に似ています。',
          '**Git連携** — バージョン管理操作は、別のターミナルやGitクライアントを必要とせず、IDE内で利用できます。',
          '**34以上の内蔵ツール** — 開発元ドキュメントには、ファイル操作、シェルコマンド、Web検索、メモリなどのツールがあり、エージェントが作業中に呼び出せます。',
          '**同一アプリ内のチャットとエージェント** — 質問用のチャットインターフェースと複数ステップの変更を行う自律型エージェントは、いずれも同じアプリ内で動作し、同じ設定済みLLMプロバイダーを使用できます。',
          '**MCP、CLI、並列エージェント** — MCP サーバーでツールを追加でき、コマンドライン版（Bodega One Code CLI）もあります。サブエージェントはプロジェクトの専用コピーで作業し、変更はレビュー待ちになります。',
        ],
      },
      qualityEnforcement: {
        id: 'quality-enforcement-loop',
        title: '5段階の検証ループとは？',
        content: [
          '**Bodega One Code は、エージェントが書いたコードをコンパイルやテストのコマンドで確認する検証ループ「Quality Enforcement Layer（QEL）」を説明しています。** [開発元ドキュメント](https://bodegaone.ai/docs/code/qel-verification)によると、依頼内容からチェックリストを作り、出力を採点し、対応言語ではコンパイルとテストを実行し、点数が低ければ修正指示を出します。精度、誤検知、作業時間への影響は PromptQuorum では測定していません。',
          'ベンダーの説明による実際的な意味合いは、エージェントが壊れた構文、型エラー、失敗するテストを自ら検知することを想定している、つまり後で開発者にすべての検証を委ねるわけではない、という点です。実際にそれが成り立つかどうかは、プロジェクトの言語、テストカバレッジ、設定に依存し、本レビューではいずれも直接検証していません。',
          'Quality Enforcement Layer とエージェントの制御部分は非公開のプロプライエタリです。ツールチェーンがない場合は中立扱い、検証手段のない言語は未検証と表示されるため、合格は保証ではありません。',
        ],
      },
      airGap: {
        id: 'air-gap-mode',
        title: 'エアギャップモードはどう機能しますか？',
        content: [
          '**Bodega One Code のエアギャップモードは、開発元によると27の通信経路（beta.55時点）を個別に確認します。Webツール、更新確認、クラウドモデル、Git push、リモート MCP サーバーなどが対象です。** コードやプロンプトをPC内に留める作業向けで、モデルはローカル（Ollama、LM Studio、llama.cpp など）である必要があります。',
          'PromptQuorum はこれらの層をテストしていません。開発元自身も、OS のファイアウォール規則は設定しないこと、シェルの通信コマンドはパターンで遮断するため自前でダウンロードするスクリプトは検出できないこと、証明出力は証拠であって立証ではないことを述べています（[エアギャップのページ](https://bodegaone.ai/air-gap)）。外部送信が許されない場合は、ファイアウォールや通信監視で確認してください。',
        ],
      },
      licensingPricing: {
        id: 'licensing-and-pricing',
        itemHeadings: true,
        title: 'Bodega One Codeの費用とライセンスは？',
        content: [
          '**Bodega One Code はオープンベータ中で、開発元によると個人・商用とも無料です。** ライセンスキー、アカウントのプラン、台数制限の記載はありません。クラウドモデルのAPI利用料は各提供元が請求します。 一部の紹介サイトには買い切り39ドルの Pro 価格が残っていますが、[変更履歴](https://bodegaone.ai/changelog)によるとこの記載は beta.39 で削除されました。',
        ],
        columns: ['プラン', '価格', 'マシン数', '備考'],
        rows: [
          { 'プラン': 'オープンベータ（現在）', '価格': '無料', 'マシン数': '制限の記載なし', '備考': '個人・商用利用可、ライセンスキー不要' },
          { 'プラン': '正式公開後', '価格': '記載なし', 'マシン数': '記載なし', '備考': '開発元は正式公開を年内の後日と告知' },
        ],
        note: 'アプリはクローズドソースです。変更履歴が挙げる制限は再配布・再販・別ブランド化の禁止で、ソースのライセンス方針は検討中です。ベータの条件は変わる可能性があるため、[bodegaone.ai](https://bodegaone.ai/pricing)で確認してください。',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ：利点と制約',
        columns: ['利点', '実際の意味', '制約・注意点'],
        rows: [
          {
            '利点': 'プロバイダーの選択（BYOLLM）',
            '実際の意味': '1社のモデルベンダーに縛られない——プロジェクトや予算に応じてローカルとクラウドのプロバイダーを切り替えられる。',
            '制約・注意点': '出力品質は選んだモデルに完全に依存する。小さなローカルモデルはフロンティア級クラウドモデルの推論力には及ばない。',
          },
          {
            '利点': 'エディタ・チャット・エージェントが1つのアプリに',
            '実際の意味': '別のエディタと別のAIチャットツールの間でコンテキストを切り替える必要がない。',
            '制約・注意点': '独立アプリであり、VS Code拡張機能ではない——既存のVS Codeセットアップから移行するには、プラグイン追加ではなく新しいアプリの導入が必要。',
          },
          {
            '利点': 'エアギャップオプション付きのローカルファースト',
            '実際の意味': 'ローカルモデルのみに設定でき、エアギャップモードがアプリ自身の外向き経路を遮断します。',
            '制約・注意点': 'エアギャップの有効性と検証ループの精度はベンダーの主張であり、本レビューでは独自に検証していない。',
          },
          {
            '利点': 'サブスクリプションなしの価格設定',
            '実際の意味': 'オープンベータは個人・商用とも無料で、サブスクはありません。',
            '制約・注意点': '正式公開後も無料かどうか、開発元は明らかにしていません。',
          },
          {
            '利点': '34以上の内蔵ツールと MCP',
            '実際の意味': 'ファイル、シェル、Web のツールがすぐ使え、MCP サーバーで追加できます。',
            '制約・注意点': 'ツールが多いほど権限の確認が必要です。Act モードでは承認なしで実行されます。',
          },
          {
            '利点': '馴染みのある編集環境',
            '実際の意味': 'Monacoベースのエディタとタブ補完は、VS Codeユーザーにとってすぐに馴染むはず。',
            '制約・注意点': 'Quality Enforcement Layerとエージェントオーケストレーションは独自仕様——検証ループの内部動作を確認・変更することはできない。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Bodega One Code vs. Continue.dev、Cline、Aider',
        columns: ['ツール', 'リンク', '形態', 'モデル選択', 'ローカルファースト設計', '主な違い'],
        rows: [
          {
            'ツール': 'Bodega One Code',
            'リンク': '[bodegaone.ai](https://bodegaone.ai)',
            '形態': '独立したデスクトップIDE（エディタ+チャット+エージェントを1つのアプリに）',
            'モデル選択': 'BYOLLM：10以上のプリセット、ローカルとクラウド',
            'ローカルファースト設計': 'ローカルプロバイダーを中心に構築、エアギャップモードをオプションで提供',
            '主な違い': '既存エディタにAI層を追加するのではなく、1つのアプリがエディタ自体を置き換える。中核エージェントコンポーネントは独自仕様。',
          },
          {
            'ツール': 'Continue.dev',
            'リンク': '[docs.continue.dev](https://docs.continue.dev)',
            '形態': 'VS Code / JetBrains 向けオープンソース拡張。リポジトリは保守終了',
            'モデル選択': 'ローカル（Ollama、LM Studio）またはクラウドプロバイダーに設定可能',
            'ローカルファースト設計': '設定したプロバイダーに完全に依存。専用のエアギャップ機能はない',
            '主な違い': '使い慣れたエディタに AI を追加します。[リポジトリ](https://github.com/continuedev/continue)は 2.0.0 が最終版と記載。',
          },
          {
            'ツール': 'Cline',
            'リンク': '[cline.bot](https://cline.bot)',
            '形態': 'VS Code向けの自律エージェント用オープンソース拡張機能',
            'モデル選択': 'API互換エンドポイント経由でローカルまたはクラウドプロバイダーに設定可能',
            'ローカルファースト設計': '設定したプロバイダーに依存',
            '主な違い': 'VS Code内で、ファイル編集やコマンドに人間の承認を挟むエージェント中心の拡張機能。',
          },
          {
            'ツール': 'Aider',
            'リンク': '[aider.chat](https://aider.chat)',
            '形態': 'ターミナルベースのオープンソースAIペアプログラミングツール',
            'モデル選択': 'API互換エンドポイント経由でローカルまたはクラウドプロバイダーに設定可能',
            'ローカルファースト設計': '設定したプロバイダーに依存。独自のGUIエディタはない',
            '主な違い': 'Gitコミットを中心としたコマンドラインワークフローで、組み込みのエディタUIはない。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Bodega One Codeが向いている人',
        items: [
          '**エディタ＋別のAI層ではなく、1つのアプリを求める開発者。** AI機能のためにVS Code拡張機能のスタックを維持することが負担になっているなら、エディタ・チャット・エージェントを一体化したIDEの方が導入・維持が簡単な場合がある。',
          '**同じプロジェクトでローカルとクラウドのモデルを切り替えたい開発者。** 10以上のプリセットに対応するBYOLLMサポートにより、クラウドモデルでプロトタイピングし、ツールを変えずにローカルモデルへ（あるいはその逆に）移行できる。',
          '**コストやプライバシーの理由でローカルファーストなツールを検討しているチーム。** Ollamaやllama.cppのようなローカルプロバイダーだけで完結させれば、コードやプロンプトがサードパーティのサーバーに渡らず、より厳格なノーエグレス要件にはオプションのエアギャップモードで対応できる。',
          '**サブスクを避けたい人。** オープンベータ中は無料でサブスクもありません。クラウドAPIの利用料は提供元が請求します。',
          '**ベータ版ソフトウェアの評価に抵抗がないアーリーアダプター。** 現在のオープンベータ期間中は、長期利用にコミットする前に商用利用を含め無料でIDEを試せる。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Bodega One Codeが向いていない人',
        items: [
          '**VS Code のまま使いたい開発者。** Bodega One Code は VS Code 拡張ではなく独立したアプリです。既存の VS Code に AI を足すなら Cline が向いています。',
          '**エンドツーエンドで完全にオープンソースのツールを必要とするチーム。** Quality Enforcement Layerとエージェントオーケストレーションは独自仕様であり、配布後は一部コンポーネントにBusiness Source Licenseが適用されます——すべての層をオープンソースにする必要があるチーム（Aider、Continue.dev、Clineのように）は、まずライセンス条件を確認すべきです。',
          '**検証ループやエアギャップの説明を第三者監査してから使いたい人。** 本レビューは開発元の公表内容を紹介するもので、PromptQuorum はループの測定もエアギャップの安全性テストもしていません。規制環境では自身で検証してください。',
          '**実績のあるオープンソースのターミナルツールが欲しい開発者。** Bodega One Code にもコマンドライン版はありますがソースは非公開です。Aider はオープンソースのターミナルツールです。',
          '**長期の価格保証が必要な人。** オープンベータ中は無料ですが、正式公開後の条件は示されていません。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Bodega One Codeとは何ですか？',
            a: 'Bodega One Codeは、コードエディタ、AIチャットパネル、自律型コーディングエージェントを1つのローカルアプリにまとめたデスクトップ型コーディングIDEです。特徴的な機能はBYOLLM（Bring Your Own LLM）で、開発者がどのモデルプロバイダー（ローカルまたはクラウド）でチャットとエージェントを動かすかを選べます。',
          },
          {
            q: 'BYOLLMとは何を意味しますか？',
            a: 'BYOLLMは「Bring Your Own LLM」（自分のLLMを持ち込む）の略です。1つのモデルベンダーに固定されるIDEではなく、Bodega One Codeは組み込みのプロバイダープリセットを通じて、Ollamaやllama.cppのようなローカルランタイム、あるいはOpenAIやAnthropicのようなクラウドAPIなど、好きなプロバイダーに接続できます。',
          },
          {
            q: 'Bodega One Codeはどのようなプロバイダーに対応していますか？',
            a: 'Bodega One Codeは10以上のプロバイダープリセットを備えています：ローカル推論向けにOllama、LM Studio、llama.cpp、vLLM、LocalAI、KoboldCpp、GPT4All、MLX、Jan、クラウドAPI向けにOpenAI、Anthropic、Groq、Together AI、OpenRouter。Bodega One Codeによれば、アプリを再起動せずにこれらを切り替えられるとされています。',
          },
          {
            q: 'Bodega One Codeは無料ですか？',
            a: 'はい、オープンベータ中は無料です。開発元は個人・商用とも無料で、ライセンスキー、プラン区分、台数制限はないとしています。年内の後日とされる正式公開後も同じかは述べていません。クラウドモデルの料金は提供元に支払います。',
          },
          {
            q: 'Bodega One Codeはオープンソースですか？',
            a: 'いいえ。非公開リポジトリで開発されています。リリース用リポジトリの README は配布後の Business Source License に触れ、Quality Enforcement Layer とエージェント制御はプロプライエタリとしていますが、変更履歴ではソースのライセンス方針は検討中です。オープンソースなら Cline や Aider があります。',
          },
          {
            q: 'Bodega One Codeはどのエディタを使っていますか？',
            a: 'Bodega One Code は Visual Studio Code と同じオープンソース部品 Monaco を基盤にし、Tab 補完、Git 連携、エージェント向けの34以上の内蔵ツールを備えます。',
          },
          {
            q: '5段階の検証ループとは何ですか？',
            a: 'Bodega One Codeがエージェントによる変更ごとに実行すると説明している品質チェックのプロセスで、構文チェック、型チェック、テストをカバーし、変更が完了とマークされる前に行われます。これはベンダー自身によるQuality Enforcement Layerの説明であり、PromptQuorumはその精度を独自に検証していません。',
          },
          {
            q: 'Bodega One Codeのエアギャップモードとは何ですか？',
            a: 'エアギャップモードは、開発元によると27の通信経路（beta.55時点）を確認して外向き接続を遮断する設定です。OS のファイアウォール規則は作らず、PromptQuorum は未テストです。データを一切外に出せない場合はご自身で確認してください。',
          },
          {
            q: 'Bodega One CodeはContinue.dev、Cline、Aiderとどう比較されますか？',
            a: 'Cline は VS Code 向けのオープンソースのエージェント拡張で、コマンドライン版もあります。Continue.dev はオープンソース拡張ですが、リポジトリは現在積極的に保守されていません。Aider はオープンソースのターミナルツールです。Bodega One Code はエディタ、チャット、エージェントをまとめた独立型のクローズドソースアプリです。',
          },
          {
            q: 'Bodega One Codeを完全にオフラインで使えますか？',
            a: 'はい。ローカルモデル（Ollama、LM Studio、llama.cpp、vLLM、Jan など）を使いエアギャップモードを有効にします。開発元によると27層（beta.55時点）でアプリの外向き通信を遮断します。クラウドモデルはインターネットが必要で、このモードでは拒否されます。',
          },
          {
            q: 'Bodega One Code は MCP に対応していますか？',
            a: 'はい。開発元ドキュメントによると、接続した MCP（Model Context Protocol）サーバーのツールが内蔵ツールと並んで登録されます。エアギャップモードでは、リモートや通信が必要な MCP サーバーは拒否されます。',
          },
          {
            q: 'Bodega One Code はどの環境で動きますか？',
            a: '[ダウンロードページ](https://bodegaone.ai/download)には Windows 10 以降（64ビット）、macOS 12 以降（Apple Silicon と Intel）、Linux（AppImage または .deb）とあります。RAM は最低8 GB、中規模ローカルモデルでエージェントを快適に使うには16〜32 GB、空き容量は10 GBが目安です。',
          },
          {
            q: 'Bodega One Code はテレメトリを送りますか。アカウントは必要ですか？',
            a: '開発元ドキュメントによると、利用状況の分析もクラッシュ報告もありません。ベータ版は起動時の認証画面でメールアドレスを求め、ベータ用メーリングリストに追加します。エアギャップモードではこれが無効になります。クラウドモデルを使う場合、プロンプトとコードの文脈はその提供元に送られます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'エディタ、AIチャット、自律型エージェントを1つのローカルアプリにまとめ、モデル提供元を開発者が選べるという Bodega One Code の考え方は、拡張機能を組み合わせたくない人に合います。主要なローカル実行環境とクラウドAPIに対応し、MCP サーバーでツールを増やせ、オープンベータ中は商用も含め無料です。一方、検証ループと27層のエアギャップは開発元の説明で PromptQuorum は未テストであり、ソースは非公開、正式公開後の条件も未定です。それを受け入れられる人はベータを試せます。オープンソースを求める人や VS Code を使い続けたい人には Cline や Aider が適しています。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Bodega One Code公式サイト](https://bodegaone.ai) — 製品概要、BYOLLMプロバイダーリスト、価格・ライセンス条件。',
          '[Bodega One Code（www）](https://www.bodegaone.ai) — ミラー製品サイト。',
          '[GitHub上のBodega One Codeリリース](https://github.com/BodegaoneAI/bodegaone-releases) — リリースノートとビルド履歴。',
          'Bodega One Code の[料金](https://bodegaone.ai/pricing)と[ダウンロード](https://bodegaone.ai/download)のページ — ベータ条件、対応環境、動作要件。',
          '[ドキュメント](https://bodegaone.ai/docs)、[エアギャップ](https://bodegaone.ai/air-gap)、[変更履歴](https://bodegaone.ai/changelog) — ツール、検証、エアギャップ、リリース履歴。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Continue.dev vs. Cline vs. Aider](/ja/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 既存エディタを置き換えるのではなく拡張する、3つのオープンソースのローカルコーディングツール。',
          '[2026年版：最良のローカルコーディングモデル](/ja/power-local-llm/best-local-coding-models-2026) — モデル層：Bodega One CodeのようなBYOLLMツールに接続すべきオープンウェイトモデル。',
          '[2026年版：MCPを使ったローカルAIエージェント](/ja/power-local-llm/local-ai-agents-with-mcp) — Bodega One Codeの組み込みツールリストをオープンなMCPベースのツールエコシステムと比較したい読者向け。',
          '[GitHub Copilotをローカルllmで置き換える](/ja/power-local-llm/replace-github-copilot-with-local-llm) — AIコーディング支援をローカルまたは自己ホスト型モデルに移すより広い文脈。',
          '[Power Local LLMハブ](/ja/power-local-llm) — ガイドライブラリ全体。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/bodega-one-code-review-2026-hero-zh.webp',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-03',
    educationalLevel: 'Intermediate',
    audience: '正在评估本地优先AI编程IDE、希望自行选择LLM提供商而非被单一厂商锁定的开发者',
    primaryTerm: 'Bodega One Code',
    title: 'Bodega One Code评测：本地优先的BYOLLM编程IDE',
    seoTitle: 'Bodega One Code评测：BYOLLM编程IDE',
    intro:
      'Bodega One Code是一款编程IDE，将代码编辑器、AI聊天面板和自主编程代理整合到一个在你自己电脑上运行的应用中。其核心理念是"自带LLM"（BYOLLM）：Bodega One Code不绑定单一模型提供商，而是可以连接Ollama、LM Studio、llama.cpp，或OpenAI、Anthropic等云端API，据厂商介绍，无需重启应用即可切换提供商。本评测基于Bodega One Code官方产品页面，介绍该IDE包含哪些内容、提供商与代理系统如何运作、当前的价格与许可条款，以及它与Continue.dev、Cline、Aider等其他支持本地部署的编程工具相比如何。',
    metaDescription:
      'Bodega One Code评测：具备BYOLLM提供商切换、Monaco编辑器和自主代理的本地优先编程IDE。价格、许可、气隙模式，以及与Continue.dev、Cline、Aider的对比。',
    twitterDescription:
      'Bodega One Code 2026评测：本地优先编程IDE，BYOLLM支持10多个提供商，Monaco编辑器，自主代理，气隙模式。价格、许可及与Continue.dev/Cline/Aider的对比。',
    readTime: '10分钟阅读',
    targetKeywords: [
      'bodega one code 评测',
      'bodega one code ide',
      'byollm 编程 ide',
      'bodega one code 价格',
      'bodega one code vs cursor',
    ],
    leadAnswerBlock:
      '**如果你想用一个本地应用同时获得代码编辑器、AI 聊天和自主编码智能体，并自己决定使用哪个 LLM，Bodega One Code 值得试用。** 它支持 BYOLLM，可连接 Ollama、LM Studio、llama.cpp、vLLM 等本地运行时以及 OpenAI、Anthropic 等云端 API，厂商称切换提供商无需重启。它目前处于公开测试阶段，[厂商价格页](https://bodegaone.ai/pricing)称个人和商业使用均免费，无需许可证密钥、没有分级和设备数量限制。该页面未说明正式发布后是否继续免费。',
    quickAnswerTop: {
      en: {
        question: 'Should I use Bodega One Code for local-first AI coding?',
        answer:
          'Use Bodega One Code if you want a single desktop IDE that runs an editor, AI chat, and an autonomous coding agent locally while letting you pick the LLM provider — local (Ollama, LM Studio, llama.cpp) or cloud (OpenAI, Anthropic, Groq). Weigh it against Continue.dev, Cline, or Aider if you already work inside VS Code and want an extension instead of a separate application, and note that the Quality Enforcement Layer and agentic orchestration are proprietary, not open source.',
        bullets: [
          'BYOLLM: 10+ provider presets, including Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Bodega One Code states providers can be switched without restarting the IDE.',
          'Monaco-based editor, tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools according to the vendor docs.',
          'Vendor-described verification loop (compile checks, tests, repair) and an air-gap mode with 27 enforcement layers as of beta.55; PromptQuorum has not tested either.',
          'Free during the open beta for personal and commercial work, with no license key or subscription. Cloud model providers bill you directly.',
          'Closed source: the app is developed in a private repository, and the vendor changelog says the source licensing is still being decided.',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '本地优先的AI编程应该使用Bodega One Code吗？',
        answer:
          '如果你想要一个单一的桌面IDE，在本地运行编辑器、AI聊天和自主编程代理，同时可以自行选择LLM提供商——本地（Ollama、LM Studio、llama.cpp）或云端（OpenAI、Anthropic、Groq）——那就使用Bodega One Code。如果你已经在VS Code中工作，并希望使用扩展而非独立应用，可与Continue.dev、Cline或Aider权衡比较，同时请注意Quality Enforcement Layer和代理编排是专有的，并非开源。',
        bullets: [
          'BYOLLM：10多种提供商预设，包括Ollama、LM Studio、OpenAI、Anthropic、Groq、Together AI、OpenRouter、vLLM、llama.cpp、LocalAI、KoboldCpp、GPT4All、MLX和Jan。',
          'Bodega One Code表示，提供商可以在不重启IDE的情况下切换。',
          '基于 Monaco 的编辑器、Tab 补全、Git 集成、MCP 服务器支持，厂商文档称内置 34 个以上智能体工具。',
          '厂商描述的验证循环（编译检查、测试、修复）和 27 层气隙模式（beta.55）；PromptQuorum 均未测试。',
          '公开测试期间个人和商业使用免费，无需许可证密钥和订阅。云端模型费用由各提供商收取。',
          '闭源：应用在私有仓库中开发，厂商更新日志称源代码许可方式仍在决定中。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Bodega One Code是什么？', anchor: 'what-is-bodega-one-code' },
      { label: '最新版本与系统要求', anchor: 'latest-version' },
      { label: '支持哪些LLM提供商？', anchor: 'byollm-providers' },
      { label: '编辑器包含哪些功能？', anchor: 'editor-and-tooling' },
      { label: '验证循环是什么？', anchor: 'quality-enforcement-loop' },
      { label: '气隙模式如何运作？', anchor: 'air-gap-mode' },
      { label: '价格与许可', anchor: 'licensing-and-pricing' },
      { label: '优劣权衡', anchor: 'tradeoffs' },
      { label: 'Bodega One Code 对比其他方案', anchor: 'vs-alternatives' },
      { label: '适合谁使用', anchor: 'who-should-use' },
      { label: '不适合谁使用', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Bodega One Code是一款本地优先的AI编程IDE，让开发者可以通过10多种提供商预设——涵盖Ollama、llama.cpp等本地运行时以及OpenAI、Anthropic等云端API——自带LLM，为内置聊天和自主编程代理提供动力，并提供可选的气隙模式以实现完全离线使用。',
          },
          {
            type: 'plain-terms',
            text: '它是一个代码编辑器、一个AI聊天面板，以及一个可以编辑文件、执行命令的AI代理，全部集成在一个桌面应用中，你可以自行选择由哪个AI模型（在你自己的电脑上还是在云端）来完成工作。',
          },
        ],
        items: [
          '将代码编辑器、AI聊天和自主编程代理整合到一个本地应用中；围绕"自带LLM"（BYOLLM）构建。',
          '10多种提供商预设：Ollama、LM Studio、OpenAI、Anthropic、Groq、Together AI、OpenRouter、vLLM、llama.cpp、LocalAI、KoboldCpp、GPT4All、MLX和Jan。',
          '据厂商介绍，提供商可在不重启应用的情况下切换。',
          '基于 Monaco 的编辑器（VS Code 使用的开源组件）、Tab 补全、Git 集成、MCP 服务器支持和 34 个以上内置智能体工具。',
          '厂商描述的5步验证循环在代理每次修改后运行：语法检查、类型检查和测试，之后才将修改标记为完成。',
          '据 Bodega One Code 称，气隙模式用 27 层（beta.55）阻断应用的对外网络路径。',
          '公开测试期间个人和商业使用免费：无许可证密钥、无分级、无设备限制、无订阅。',
          '闭源。发布仓库的 README 提到分发后适用 Business Source License；更新日志称源代码许可方式仍在决定中。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测描述的是Bodega One Code在bodegaone.ai及其GitHub发行版仓库（github.com/BodegaoneAI/bodegaone-releases）上自行公布的内容。PromptQuorum并未独立评测其验证循环、气隙模式或切换提供商的延迟，PromptQuorum与Bodega One Code之间不存在任何联盟营销或商业关系。',
          },
        ],
      },
      whatIs: {
        id: 'what-is-bodega-one-code',
        title: 'Bodega One Code是什么？',
        content: [
          '**Bodega One Code是一款桌面编程IDE，集成了编辑器、AI聊天界面和自主编程代理，其设计理念是由开发者——而非厂商——决定使用哪个LLM来完成工作。** Bodega One Code将这种方式称为"自带LLM"（BYOLLM）：应用本身构成界面和工具层，而回答聊天问题或驱动编程代理的模型，则可以是完全本地的模型，也可以是用户自行选择的托管云端API。',
          '这与许多绑定单一模型系列的IDE的默认方式不同。由于Bodega One Code将界面与模型提供商分离，开发者可以先使用OpenAI或Anthropic等云端模型以获得最强能力，之后在离线工作或处理敏感代码时，将同一工作流程迁移到Ollama或llama.cpp等本地运行时，而无需切换应用程序。',
          '该产品通过bodegaone.ai分发（也可通过www.bodegaone.ai访问），发行版本在GitHub上追踪：github.com/BodegaoneAI/bodegaone-releases。',
        ],
      },
      requirements: {
        id: 'latest-version',
        title: '当前版本是哪个，需要什么配置？',
        content: [
          '**最新版本是 2026年12月11日发布的 v1.0.0-beta.55**（[GitHub 发布页](https://github.com/BodegaoneAI/bodegaone-releases/releases)）。该应用更新频繁，目前仍是测试版。',
          '支持 Windows 10 及以上（64 位）、macOS 12 及以上和 Linux。厂商给出的最低内存为 8 GB，用中等规模本地模型流畅运行智能体建议 16–32 GB，可用磁盘 10 GB。GPU 不是必需的，但仅用 CPU 时适合小模型。',
        ],
      },
      byollmProviders: {
        id: 'byollm-providers',
        itemHeadings: true,
        title: 'Bodega One Code支持哪些LLM提供商？',
        content: [
          '**Bodega One Code 内置本地运行时和云端 API 的提供商预设，更新日志在 beta.38 时已统计为 36 个。** 选择预设后，编辑器、聊天和智能体都使用该提供商，厂商称切换无需重启。也可以添加自定义的 OpenAI 兼容端点。',
        ],
        columns: ['提供商', '类别', '简介'],
        rows: [
          { '提供商': 'Ollama', '类别': '本地运行时', '简介': '流行的本地模型服务器；在个人电脑上运行开放权重模型的常见默认选择。' },
          { '提供商': 'LM Studio', '类别': '本地运行时', '简介': '通过兼容OpenAI的本地API下载和提供本地模型的桌面应用。' },
          { '提供商': 'llama.cpp', '类别': '本地运行时', '简介': '支撑许多本地模型工具的C/C++推理引擎；可直接作为服务器运行。' },
          { '提供商': 'vLLM', '类别': '本地运行时', '简介': '高吞吐量推理服务器，通常用于工作站或服务器级别的自托管部署。' },
          { '提供商': 'LocalAI', '类别': '本地运行时', '简介': '兼容OpenAI API的自托管推理服务器，用于本地运行开放模型。' },
          { '提供商': 'KoboldCpp', '类别': '本地运行时', '简介': '基于llama.cpp的本地推理服务器，最初在本地角色扮演与创意写作社区中流行。' },
          { '提供商': 'GPT4All', '类别': '本地运行时', '简介': '无需云连接即可运行开放权重模型的桌面应用及本地推理引擎。' },
          { '提供商': 'MLX', '类别': '本地运行时', '简介': 'Apple的数组计算框架，用于在Apple Silicon上高效运行本地模型。' },
          { '提供商': 'Jan', '类别': '本地运行时', '简介': '类ChatGPT风格的开源桌面应用，通过内置或外部推理引擎运行本地模型。' },
          { '提供商': 'OpenAI', '类别': '云端API', '简介': '对OpenAI GPT模型系列的托管API访问；需要OpenAI API密钥和互联网连接。' },
          { '提供商': 'Anthropic', '类别': '云端API', '简介': '对Anthropic Claude模型系列的托管API访问；需要Anthropic API密钥和互联网连接。' },
          { '提供商': 'Groq', '类别': '云端API', '简介': '以在自有LPU硬件上提供开放模型的低延迟著称的托管推理API。' },
          { '提供商': 'Together AI', '类别': '云端API', '简介': '在共享云基础设施上提供开放模型目录的托管推理API。' },
          { '提供商': 'OpenRouter', '类别': '云端API', '简介': '通过单一端点和密钥将请求转发给众多底层模型提供商的托管API路由器。' },
        ],
        note: '表格仅列出部分。后续新增的预设包括 xAI、Cerebras、SambaNova、DeepInfra、Novita、Nebius、TabbyAPI 和 SGLang（[更新日志](https://bodegaone.ai/changelog)）。预设可能随版本变化。',
      },
      editorTooling: {
        id: 'editor-and-tooling',
        title: '编辑器和工具包含哪些内容？',
        content: [
          '**Bodega One Code的核心编辑器基于Monaco构建，这是与Visual Studio Code相同的开源编辑器组件**，因此语法高亮、多文件编辑和键盘驱动的导航，对于来自VS Code或其分支的用户来说应该都很熟悉。',
        ],
        items: [
          '**Tab键自动补全** — 在输入时触发的内联、模型驱动的代码补全，概念上类似于Copilot类工具的补全功能。',
          '**Git集成** — 版本控制操作可直接在IDE内完成，无需单独的终端或Git客户端。',
          '**34 个以上内置工具** — 厂商文档列出文件操作、shell 命令、网页搜索、记忆等工具，智能体可在任务中调用。',
          '**聊天与代理位于同一应用中** — 用于提问的聊天界面和用于执行多步骤修改的自主代理都在同一应用内运行，并可使用同一个已配置的LLM提供商。',
          '**MCP、CLI 与并行智能体** — MCP 服务器可增加工具，另有命令行版本（Bodega One Code CLI），子智能体可在项目的独立副本中工作，改动等待你审查。',
        ],
      },
      qualityEnforcement: {
        id: 'quality-enforcement-loop',
        title: '5步验证循环是什么？',
        content: [
          '**Bodega One Code 描述了一套验证循环 Quality Enforcement Layer（QEL），用编译和测试命令检查智能体编写的代码。** 据[厂商文档](https://bodegaone.ai/docs/code/qel-verification)，它根据你的请求生成清单、给结果打分、对支持的语言执行编译和测试关卡，分数过低时发出修复指令。PromptQuorum 未测量其准确率、误报率或对任务耗时的影响。',
          '按照厂商的描述，其实际含义是代理应能自行发现损坏的语法、类型错误和失败的测试，而不是将全部验证工作留给事后的开发者。这在实践中是否成立，取决于项目所用的语言、测试覆盖率和配置——本评测并未对此进行直接测试。',
          'Quality Enforcement Layer 及其智能体编排层是专有的。缺少工具链按中性计分，没有验证关卡的语言会标为未验证，因此通过并不等于保证。',
        ],
      },
      airGap: {
        id: 'air-gap-mode',
        title: '气隙模式如何运作？',
        content: [
          '**Bodega One Code 提供气隙模式，厂商称它逐一检查 27 条网络路径（beta.55），包括网页工具、更新检查、云端模型、Git 推送和远程 MCP 服务器。** 它面向代码和提示词必须留在本机的工作，因此模型端点必须是本地的（如 Ollama、LM Studio 或 llama.cpp）。',
          'PromptQuorum 未测试这些层。厂商自己也说明：该模式不设置操作系统防火墙规则，shell 网络命令按模式匹配拦截（自行下载的脚本不会被发现），其证明记录只是证据而非证明（[气隙页面](https://bodegaone.ai/air-gap)）。如确有不得外传的要求，请用防火墙或网络监控工具自行验证。',
        ],
      },
      licensingPricing: {
        id: 'licensing-and-pricing',
        itemHeadings: true,
        title: 'Bodega One Code的费用和许可条款是什么？',
        content: [
          '**Bodega One Code 处于公开测试阶段，厂商称个人和商业使用免费。** 未列出许可证密钥、账户分级或设备限制。云端模型的 API 费用由提供商直接收取。 部分目录网站仍显示一次性 39 美元的 Pro 价格；据[更新日志](https://bodegaone.ai/changelog)，该说法已在 beta.39 中删除。',
        ],
        columns: ['方案', '价格', '设备数量', '备注'],
        rows: [
          { '方案': '公开测试（当前）', '价格': '免费', '设备数量': '未注明限制', '备注': '个人和商业使用；无需许可证密钥' },
          { '方案': '正式发布后', '价格': '未说明', '设备数量': '未说明', '备注': '厂商宣布今年晚些时候正式发布' },
        ],
        note: '该应用为闭源。更新日志列出的限制仅为不得再分发、转售或改换品牌，源代码许可方式仍在决定中。测试期条款可能变化，请在 [bodegaone.ai](https://bodegaone.ai/pricing) 确认。',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '优劣权衡：优点与局限',
        columns: ['优点', '实际意味着什么', '局限/注意事项'],
        rows: [
          {
            '优点': '提供商选择（BYOLLM）',
            '实际意味着什么': '不被单一模型厂商锁定——可根据项目或预算需要在本地和云端提供商之间切换。',
            '局限/注意事项': '输出质量仍完全取决于所选模型；小型本地模型的推理能力无法与前沿云端模型相提并论。',
          },
          {
            '优点': '编辑器、聊天和代理集于一体',
            '实际意味着什么': '无需在独立的编辑器和独立的AI聊天工具之间切换上下文。',
            '局限/注意事项': '这是一个独立应用，而非VS Code扩展——从现有的VS Code配置迁移意味着要采用一个新应用，而不是添加插件。',
          },
          {
            '优点': '本地优先，并可选气隙模式',
            '实际意味着什么': '可设置为仅使用本地模型，气隙模式会阻断应用自身的对外路径。',
            '局限/注意事项': '气隙模式的有效性和验证循环的准确性均为厂商说法，本评测未对其进行独立测试。',
          },
          {
            '优点': '无订阅定价',
            '实际意味着什么': '公开测试版个人和商业使用免费，没有订阅。',
            '局限/注意事项': '厂商未说明正式发布后是否继续免费。',
          },
          {
            '优点': '34 个以上内置工具和 MCP',
            '实际意味着什么': '文件、shell 和网页工具开箱即用，MCP 服务器可再扩展。',
            '局限/注意事项': '工具越多，需要审查的权限越多；Act 模式下智能体不弹出审批。',
          },
          {
            '优点': '熟悉的编辑界面',
            '实际意味着什么': '基于Monaco的编辑器和Tab键自动补全，应该会让VS Code用户立刻感到熟悉。',
            '局限/注意事项': 'Quality Enforcement Layer和代理编排是专有的——无法检查或修改验证循环内部的工作方式。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Bodega One Code 对比 Continue.dev、Cline 和 Aider',
        columns: ['工具', '链接', '形态', '模型选择', '本地优先设计', '关键差异'],
        rows: [
          {
            '工具': 'Bodega One Code',
            '链接': '[bodegaone.ai](https://bodegaone.ai)',
            '形态': '独立桌面IDE（编辑器+聊天+代理集于一个应用）',
            '模型选择': 'BYOLLM：10多种预设，本地与云端',
            '本地优先设计': '围绕本地提供商构建，并提供可选气隙模式',
            '关键差异': '一个应用直接取代编辑器本身，而非只在现有编辑器上添加一层AI；核心代理组件为专有。',
          },
          {
            '工具': 'Continue.dev',
            '链接': '[docs.continue.dev](https://docs.continue.dev)',
            '形态': '面向 VS Code 和 JetBrains 的开源扩展；仓库已停止维护',
            '模型选择': '可配置为本地（Ollama、LM Studio）或云端提供商',
            '本地优先设计': '完全取决于所配置的提供商；没有专门的气隙功能',
            '关键差异': '为现有编辑器添加 AI。其[仓库](https://github.com/continuedev/continue)说明 2.0.0 是最终版本。',
          },
          {
            '工具': 'Cline',
            '链接': '[cline.bot](https://cline.bot)',
            '形态': '面向VS Code内自主代理的开源扩展',
            '模型选择': '可通过兼容API的端点配置为本地或云端提供商',
            '本地优先设计': '取决于所配置的提供商',
            '关键差异': '在VS Code内，以代理为中心的扩展，文件修改和命令需人工审批。',
          },
          {
            '工具': 'Aider',
            '链接': '[aider.chat](https://aider.chat)',
            '形态': '基于终端的开源AI结对编程工具',
            '模型选择': '可通过兼容API的端点配置为本地或云端提供商',
            '本地优先设计': '取决于所配置的提供商；没有自带的图形化编辑器',
            '关键差异': '围绕Git提交构建的命令行工作流，没有内置的编辑器界面。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Bodega One Code适合谁使用',
        items: [
          '**希望使用一个应用而非"编辑器+独立AI层"的开发者。** 如果维护一堆用于AI功能的VS Code扩展让人感到繁琐，一个集编辑器、聊天和代理于一体的IDE可能更容易配置和维护。',
          '**希望在同一个项目中在本地与云端模型之间切换的开发者。** 通过10多种预设支持BYOLLM，可以先用云端模型进行原型开发，再切换到本地模型（或反过来），无需更换工具。',
          '**出于成本或隐私原因评估本地优先工具的团队。** 完全使用Ollama或llama.cpp等本地提供商可将代码和提示词留在第三方服务器之外，可选的气隙模式还能满足更严格的零外泄要求。',
          '**不想订阅的用户。** 应用在公开测试期间免费且无订阅；云端 API 用量由模型提供商收费。',
          '**乐于评估测试版软件的早期采用者。** 当前的公开测试窗口提供免费访问（包括商业用途），可在长期投入之前试用该IDE。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Bodega One Code不适合谁使用',
        items: [
          '**想继续使用 VS Code 的开发者。** Bodega One Code 是独立应用，不是 VS Code 扩展。若要在现有 VS Code 中加入 AI，Cline 更合适。',
          '**需要端到端完全开源工具的团队。** Quality Enforcement Layer和代理编排是专有的，分发后部分组件还适用Business Source License——需要每一层都开源的团队（如使用Aider、Continue.dev或Cline那样）应先审查许可条款。',
          '**需要先对验证循环或气隙模式做独立审计的人。** 本评测转述 Bodega One Code 的公开说明；PromptQuorum 未对循环做基准测试，也未对气隙模式做安全测试。受监管环境应自行验证。',
          '**想要成熟的开源终端工具的开发者。** Bodega One Code 现在有命令行版本，但源代码不公开；Aider 是开源终端工具。',
          '**需要长期价格承诺的人。** 公开测试期间免费，但厂商未说明正式发布后的条款。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Bodega One Code是什么？',
            a: 'Bodega One Code是一款桌面编程IDE，将代码编辑器、AI聊天面板和自主编程代理整合到一个本地应用中。其显著特点是BYOLLM（自带LLM）：开发者可以选择由哪个模型提供商——本地或云端——驱动聊天和代理。',
          },
          {
            q: 'BYOLLM是什么意思？',
            a: 'BYOLLM即"Bring Your Own LLM"（自带LLM）。Bodega One Code不像某些IDE那样绑定单一模型厂商，而是通过内置的提供商预设，连接到你选择的提供商——本地运行时如Ollama或llama.cpp，或云端API如OpenAI或Anthropic。',
          },
          {
            q: 'Bodega One Code支持哪些LLM提供商？',
            a: 'Bodega One Code内置10多种提供商预设：用于本地推理的Ollama、LM Studio、llama.cpp、vLLM、LocalAI、KoboldCpp、GPT4All、MLX和Jan，以及用于云端API的OpenAI、Anthropic、Groq、Together AI和OpenRouter。据Bodega One Code介绍，可在不重启应用的情况下在它们之间切换。',
          },
          {
            q: 'Bodega One Code免费吗？',
            a: '是的，在公开测试期间免费。厂商称个人和商业使用免费，无许可证密钥、分级或设备限制。对于今年晚些时候正式发布后是否仍然如此，厂商没有说明。云端模型费用直接付给提供商。',
          },
          {
            q: 'Bodega One Code是开源的吗？',
            a: '不是。应用在私有仓库中开发。发布仓库的 README 提到分发后适用 Business Source License，并将 Quality Enforcement Layer 和智能体编排保留为专有；更新日志称源代码许可方式仍在决定中。需要开源可考虑 Cline 或 Aider。',
          },
          {
            q: 'Bodega One Code使用什么编辑器？',
            a: 'Bodega One Code 基于 Visual Studio Code 同款开源组件 Monaco，并提供 Tab 补全、Git 集成和 34 个以上供智能体使用的内置工具。',
          },
          {
            q: '5步验证循环是什么？',
            a: '这是Bodega One Code描述的一项质量检查流程，代理所做的每次修改都会经过该流程——涵盖语法检查、类型检查和测试——之后才会被标记为完成。这是厂商对其Quality Enforcement Layer的自我描述；PromptQuorum并未独立评测其准确性。',
          },
          {
            q: 'Bodega One Code中的气隙模式是什么？',
            a: '气隙模式是一项设置，厂商称它检查 27 条网络路径（beta.55）以阻断对外连接。它不设置操作系统防火墙规则，PromptQuorum 也未测试；若数据绝对不能离开本机，请自行验证。',
          },
          {
            q: 'Bodega One Code与Continue.dev、Cline或Aider相比如何？',
            a: 'Cline 是 VS Code 的开源智能体扩展，也提供命令行版本。Continue.dev 是开源扩展，但其仓库已不再积极维护。Aider 是开源终端工具。Bodega One Code 是把编辑器、聊天和智能体整合在一起的独立闭源应用。',
          },
          {
            q: '我可以完全离线使用Bodega One Code吗？',
            a: '可以。使用本地模型（如通过 Ollama、LM Studio、llama.cpp、vLLM 或 Jan）并开启气隙模式，厂商称它用 27 层（beta.55）阻断应用的对外连接。云端模型需要联网，在气隙模式下会被拒绝。',
          },
          {
            q: 'Bodega One Code 支持 MCP 吗？',
            a: '支持。厂商文档称，已连接的 MCP（Model Context Protocol）服务器的工具会与内置工具一起注册；气隙模式会拒绝远程或依赖网络的 MCP 服务器。',
          },
          {
            q: 'Bodega One Code 能在哪些系统上运行？',
            a: '[下载页面](https://bodegaone.ai/download)列出 Windows 10 及以上（64 位）、macOS 12 及以上（Apple Silicon 和 Intel）以及 Linux（AppImage 或 .deb）。最低内存 8 GB，用中等规模本地模型流畅运行智能体建议 16–32 GB，可用磁盘 10 GB。',
          },
          {
            q: 'Bodega One Code 会发送遥测数据或需要账户吗？',
            a: '厂商文档称没有使用情况分析，也没有崩溃报告。测试版会在激活界面要求填写邮箱并将其加入测试邮件列表，气隙模式会停用这一步。使用云端模型时，你的提示词和代码上下文会发送给该提供商。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Bodega One Code 的核心思路是把编辑器、AI 聊天和自主智能体放进一个本地应用，并由开发者自选模型提供商，适合不想用多个扩展拼装环境的人。它覆盖主流本地运行时和云端 API，可用 MCP 服务器扩展工具，公开测试期间商业使用也免费。验证循环和 27 层气隙模式是厂商说法，PromptQuorum 未测试；源代码不公开，正式发布后的条款未知。能接受这些的开发者可以在测试期试用；需要开源方案或想留在 VS Code 的开发者更适合 Cline 或 Aider。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Bodega One Code官方网站](https://bodegaone.ai) — 产品概览、BYOLLM提供商列表、价格与许可条款。',
          '[Bodega One Code（www）](https://www.bodegaone.ai) — 镜像产品网站。',
          '[GitHub上的Bodega One Code发行版](https://github.com/BodegaoneAI/bodegaone-releases) — 发行说明与构建历史。',
          'Bodega One Code [价格页](https://bodegaone.ai/pricing)与[下载页](https://bodegaone.ai/download) — 测试期条款、平台和系统要求。',
          '[文档](https://bodegaone.ai/docs)、[气隙页面](https://bodegaone.ai/air-gap)和[更新日志](https://bodegaone.ai/changelog) — 工具、验证、气隙模式和版本历史。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Continue.dev 对比 Cline 对比 Aider](/zh/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 三款开源本地编程工具，为现有编辑器添加功能而非取代它。',
          '[2026年最佳本地编程模型](/zh/power-local-llm/best-local-coding-models-2026) — 模型层面：应该为Bodega One Code这类BYOLLM工具搭配哪些开放权重模型。',
          '[2026年使用MCP的本地AI代理](/zh/power-local-llm/local-ai-agents-with-mcp) — 面向希望将Bodega One Code内置工具列表与开放的基于MCP的工具生态系统进行比较的读者。',
          '[用本地LLM取代GitHub Copilot](/zh/power-local-llm/replace-github-copilot-with-local-llm) — 关于将AI编程辅助迁移到本地或自托管模型的更广泛背景。',
          '[Power Local LLM中心](/zh/power-local-llm) — 完整指南库。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/bodega-one-code-review-2026-hero-ar.webp',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-03',
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يقيّمون بيئة تطوير متكاملة محلية أولاً تتيح لهم اختيار مزود LLM الخاص بهم بدلاً من الارتباط بمزود واحد',
    primaryTerm: 'Bodega One Code',
    title: 'مراجعة Bodega One Code: بيئة تطوير محلية أولاً بنظام BYOLLM',
    seoTitle: 'مراجعة Bodega One Code: بيئة تطوير BYOLLM',
    intro:
      'Bodega One Code هي بيئة تطوير برمجي (IDE) تجمع بين محرر أكواد، ولوحة محادثة بالذكاء الاصطناعي، ووكيل برمجة مستقل، في تطبيق واحد يعمل على جهازك الخاص. الفكرة المركزية هي "أحضر نموذج اللغة الخاص بك" (BYOLLM): بدلاً من الارتباط بمزود نموذج واحد ثابت، يمكن توجيه Bodega One Code نحو Ollama أو LM Studio أو llama.cpp أو واجهة برمجة تطبيقات سحابية مثل OpenAI أو Anthropic، ووفقًا للشركة المصنّعة، يمكن التبديل بين المزودين دون إعادة تشغيل التطبيق. تتناول هذه المراجعة ما تتضمنه بيئة التطوير وفقًا لصفحات المنتج الخاصة بـBodega One Code نفسها، وكيفية عمل نظام المزودين والوكيل، وشروط التسعير والترخيص الحالية، وكيف تقارن بأدوات برمجة أخرى قادرة على العمل محليًا مثل Continue.dev وCline وAider.',
    metaDescription:
      'مراجعة Bodega One Code: بيئة تطوير محلية أولاً مع تبديل مزودي BYOLLM، ومحرر Monaco، ووكيل مستقل. الأسعار والترخيص ووضع العزل الشبكي، والمقارنة مع Continue.dev وCline وAider.',
    twitterDescription:
      'مراجعة Bodega One Code 2026: بيئة تطوير محلية أولاً، BYOLLM عبر أكثر من 10 مزودين، محرر Monaco، وكيل مستقل، وضع عزل شبكي. الأسعار والترخيص والمقارنة مع Continue.dev وCline وAider.',
    readTime: '10 دقائق للقراءة',
    targetKeywords: [
      'مراجعة bodega one code',
      'bodega one code ide',
      'بيئة تطوير byollm',
      'سعر bodega one code',
      'bodega one code مقابل cursor',
    ],
    leadAnswerBlock:
      '**يستحق Bodega One Code التجربة إذا كنت تريد تطبيقًا محليًا واحدًا يجمع محرر شيفرة ومحادثة ذكاء اصطناعي ووكيل برمجة مستقلًا، وتختار بنفسك نموذج LLM الذي يشغّله.** يدعم BYOLLM مع بيئات محلية مثل Ollama وLM Studio وllama.cpp وvLLM وواجهات سحابية مثل OpenAI وAnthropic، وتقول الشركة إن تبديل المزوّد لا يتطلب إعادة تشغيل. وهو في مرحلة تجريبية مفتوحة، وتذكر [صفحة الأسعار](https://bodegaone.ai/pricing) أنه مجاني للاستخدام الشخصي والتجاري بلا مفتاح ترخيص ولا فئات ولا حد لعدد الأجهزة. ولا توضح الصفحة إن كان ذلك سيستمر بعد الإطلاق الكامل.',
    quickAnswerTop: {
      en: {
        question: 'Should I use Bodega One Code for local-first AI coding?',
        answer:
          'Use Bodega One Code if you want a single desktop IDE that runs an editor, AI chat, and an autonomous coding agent locally while letting you pick the LLM provider — local (Ollama, LM Studio, llama.cpp) or cloud (OpenAI, Anthropic, Groq). Weigh it against Continue.dev, Cline, or Aider if you already work inside VS Code and want an extension instead of a separate application, and note that the Quality Enforcement Layer and agentic orchestration are proprietary, not open source.',
        bullets: [
          'BYOLLM: 10+ provider presets, including Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Bodega One Code states providers can be switched without restarting the IDE.',
          'Monaco-based editor, tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools according to the vendor docs.',
          'Vendor-described verification loop (compile checks, tests, repair) and an air-gap mode with 27 enforcement layers as of beta.55; PromptQuorum has not tested either.',
          'Free during the open beta for personal and commercial work, with no license key or subscription. Cloud model providers bill you directly.',
          'Closed source: the app is developed in a private repository, and the vendor changelog says the source licensing is still being decided.',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يجب أن أستخدم Bodega One Code للبرمجة بالذكاء الاصطناعي المحلي أولاً؟',
        answer:
          'استخدم Bodega One Code إذا كنت تريد بيئة تطوير سطح مكتب واحدة تشغّل محررًا ومحادثة ذكاء اصطناعي ووكيل برمجة مستقل محليًا مع السماح لك باختيار مزود نموذج اللغة — محليًا (Ollama وLM Studio وllama.cpp) أو سحابيًا (OpenAI وAnthropic وGroq). قارنها بـContinue.dev أو Cline أو Aider إذا كنت تعمل بالفعل داخل VS Code وتفضل إضافة بدلاً من تطبيق منفصل، ولاحظ أن Quality Enforcement Layer والتنسيق الوكيلي مملوكان وليسا مفتوحَي المصدر.',
        bullets: [
          'BYOLLM: أكثر من 10 إعدادات مسبقة للمزودين، منها Ollama وLM Studio وOpenAI وAnthropic وGroq وTogether AI وOpenRouter وvLLM وllama.cpp وLocalAI وKoboldCpp وGPT4All وMLX وJan.',
          'تذكر Bodega One Code أنه يمكن تبديل المزودين دون إعادة تشغيل بيئة التطوير.',
          'محرر مبني على Monaco، وإكمال بمفتاح Tab، وتكامل Git، ودعم خوادم MCP، وأكثر من 34 أداة مدمجة للوكيل وفق وثائق الشركة.',
          'حلقة تحقق تصفها الشركة (ترجمة واختبارات وإصلاح) ووضع عزل شبكي من 27 طبقة (beta.55)، ولم يختبر PromptQuorum أيًّا منهما.',
          'مجاني خلال النسخة التجريبية المفتوحة للاستخدام الشخصي والتجاري بلا مفتاح ترخيص ولا اشتراك. ويحاسبك مزوّدو النماذج السحابية مباشرة.',
          'مغلق المصدر: يُطوَّر في مستودع خاص، ويذكر سجل التغييرات أن ترخيص الشيفرة لم يُحسم بعد.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'الملخص السريع', anchor: 'tldr' },
      { label: 'ما هي Bodega One Code؟', anchor: 'what-is-bodega-one-code' },
      { label: 'أحدث إصدار والمتطلبات', anchor: 'latest-version' },
      { label: 'ما مزودو LLM المدعومون؟', anchor: 'byollm-providers' },
      { label: 'ماذا يتضمن المحرر؟', anchor: 'editor-and-tooling' },
      { label: 'ما هي حلقة التحقق؟', anchor: 'quality-enforcement-loop' },
      { label: 'كيف يعمل وضع العزل الشبكي؟', anchor: 'air-gap-mode' },
      { label: 'التسعير والترخيص', anchor: 'licensing-and-pricing' },
      { label: 'المقايضات', anchor: 'tradeoffs' },
      { label: 'Bodega One Code مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'لمن تناسب', anchor: 'who-should-use' },
      { label: 'لمن لا تناسب', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الحكم النهائي', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'الملخص السريع',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Bodega One Code هي بيئة تطوير برمجي محلية أولاً بالذكاء الاصطناعي تتيح للمطورين إحضار نموذج اللغة الخاص بهم — عبر أكثر من 10 إعدادات مسبقة للمزودين تشمل بيئات تشغيل محلية مثل Ollama وllama.cpp وواجهات برمجة سحابية مثل OpenAI وAnthropic — لتشغيل محادثة مدمجة ووكيل برمجة مستقل، مع وضع عزل شبكي اختياري للاستخدام دون اتصال بالكامل.',
          },
          {
            type: 'plain-terms',
            text: 'هي محرر أكواد، ولوحة محادثة بالذكاء الاصطناعي، ووكيل ذكاء اصطناعي قادر على تعديل الملفات وتنفيذ الأوامر، مجمّعة كلها في تطبيق سطح مكتب واحد، حيث تختار أنت أي نموذج ذكاء اصطناعي — على جهازك أو في السحابة — يقوم بالعمل.',
          },
        ],
        items: [
          'تجمع بين محرر الأكواد ومحادثة الذكاء الاصطناعي ووكيل برمجة مستقل في تطبيق محلي واحد؛ مبنية حول "أحضر نموذج اللغة الخاص بك" (BYOLLM).',
          'أكثر من 10 إعدادات مسبقة للمزودين: Ollama وLM Studio وOpenAI وAnthropic وGroq وTogether AI وOpenRouter وvLLM وllama.cpp وLocalAI وKoboldCpp وGPT4All وMLX وJan.',
          'يمكن، وفقًا للشركة المصنّعة، تبديل المزودين دون إعادة تشغيل التطبيق.',
          'محرر مبني على Monaco (المكوّن مفتوح المصدر المستخدم في VS Code)، وإكمال بمفتاح Tab، وتكامل Git، ودعم خوادم MCP، وأكثر من 34 أداة مدمجة للوكيل.',
          'حلقة تحقق من 5 خطوات تصفها الشركة المصنّعة تعمل بعد كل تعديل من الوكيل: فحص بناء الجملة والأنواع والاختبارات، قبل تمييز التعديل كمكتمل.',
          'وفق Bodega One Code يستخدم وضع العزل 27 طبقة (beta.55) لحجب اتصالات التطبيق الصادرة.',
          'مجاني خلال النسخة التجريبية المفتوحة للاستخدام الشخصي والتجاري: بلا مفتاح ترخيص ولا فئات ولا حد للأجهزة ولا اشتراك.',
          'مغلق المصدر. يذكر ملف README في مستودع الإصدارات رخصة Business Source License بعد التوزيع، ويقول سجل التغييرات إن ترخيص الشيفرة لم يُحسم.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تصف هذه المراجعة ما تنشره Bodega One Code عن نفسها على bodegaone.ai ومستودع الإصدارات الخاص بها على GitHub ([github.com/BodegaoneAI/bodegaone-releases](https://github.com/BodegaoneAI/bodegaone-releases)). لم تقيّم PromptQuorum بشكل مستقل حلقة التحقق أو وضع العزل الشبكي أو زمن استجابة تبديل المزود، ولا توجد أي علاقة تابعة أو تجارية بين PromptQuorum وBodega One Code.',
          },
        ],
      },
      whatIs: {
        id: 'what-is-bodega-one-code',
        title: 'ما هي Bodega One Code؟',
        content: [
          '**Bodega One Code هي بيئة تطوير سطح مكتب تجمع بين محرر، وواجهة محادثة بالذكاء الاصطناعي، ووكيل برمجة مستقل، مصممة حول فكرة أن المطور — لا الشركة المصنّعة — هو من يختار نموذج اللغة الذي يقوم بالعمل.** تسمّي Bodega One Code هذا النهج "أحضر نموذج اللغة الخاص بك" (BYOLLM): التطبيق نفسه هو الواجهة وطبقة الأدوات، بينما يمكن أن يكون النموذج الذي يجيب على أسئلة المحادثة أو يدير وكيل البرمجة نموذجًا محليًا بالكامل أو واجهة برمجة تطبيقات سحابية مستضافة، حسب اختيار المستخدم.',
          'يختلف هذا عن السلوك الافتراضي لبيئات التطوير المرتبطة بعائلة نموذج واحدة. ولأن Bodega One Code تفصل الواجهة عن مزود النموذج، يمكن للمطور البدء بنموذج سحابي مثل OpenAI أو Anthropic لأقصى قدرة، ثم نقل نفس سير العمل إلى بيئة تشغيل محلية مثل Ollama أو llama.cpp عند العمل دون اتصال أو مع أكواد حساسة، دون تبديل التطبيق.',
          'يُوزَّع المنتج عبر bodegaone.ai (يمكن الوصول إليه أيضًا عبر www.bodegaone.ai)، وتُتابَع إصدارات البناء على GitHub عبر github.com/BodegaoneAI/bodegaone-releases.',
        ],
      },
      requirements: {
        id: 'latest-version',
        title: 'ما الإصدار الحالي وما الذي يحتاجه؟',
        content: [
          '**أحدث إصدار هو v1.0.0-beta.55 المنشور في 11 ديسمبر 2026** ([إصدارات GitHub](https://github.com/BodegaoneAI/bodegaone-releases/releases)). يُحدَّث التطبيق كثيرًا ولا يزال تجريبيًا.',
          'يعمل على Windows 10 أو أحدث (64 بت) وmacOS 12 أو أحدث وLinux. تذكر الشركة 8 GB ذاكرة حدًا أدنى، و16–32 GB لتشغيل مريح للوكيل مع نماذج محلية متوسطة، و10 GB مساحة حرة. لا يُشترط GPU، لكن المعالج وحده يناسب النماذج الصغيرة.',
        ],
      },
      byollmProviders: {
        id: 'byollm-providers',
        itemHeadings: true,
        title: 'ما مزودو LLM التي تدعمها Bodega One Code؟',
        content: [
          '**يتضمن Bodega One Code إعدادات مسبقة لبيئات محلية وواجهات سحابية، وأحصى سجل التغييرات 36 إعدادًا في beta.38.** عند اختيار أحدها يستخدم المحرر والمحادثة والوكيل ذلك المزوّد، وتقول الشركة إن التغيير يسري دون إعادة تشغيل. ويمكن أيضًا إضافة نقطة اتصال متوافقة مع OpenAI.',
        ],
        columns: ['المزود', 'الفئة', 'ما هو'],
        rows: [
          { 'المزود': 'Ollama', 'الفئة': 'بيئة تشغيل محلية', 'ما هو': 'خادم نماذج محلي شائع؛ خيار افتراضي معتاد لتشغيل النماذج مفتوحة الوزن على جهاز شخصي.' },
          { 'المزود': 'LM Studio', 'الفئة': 'بيئة تشغيل محلية', 'ما هو': 'تطبيق سطح مكتب لتنزيل وتشغيل النماذج المحلية عبر واجهة برمجة محلية متوافقة مع OpenAI.' },
          { 'المزود': 'llama.cpp', 'الفئة': 'بيئة تشغيل محلية', 'ما هو': 'محرك الاستدلال بلغة C/C++ الذي تعتمد عليه أدوات محلية كثيرة؛ يمكن تشغيله مباشرة كخادم.' },
          { 'المزود': 'vLLM', 'الفئة': 'بيئة تشغيل محلية', 'ما هو': 'خادم استدلال عالي الإنتاجية، يُستخدم عادةً في عمليات النشر الذاتية على مستوى محطة العمل أو الخادم.' },
          { 'المزود': 'LocalAI', 'الفئة': 'بيئة تشغيل محلية', 'ما هو': 'خادم استدلال مستضاف ذاتيًا ومتوافق مع واجهة برمجة تطبيقات OpenAI، لتشغيل النماذج المفتوحة محليًا.' },
          { 'المزود': 'KoboldCpp', 'الفئة': 'بيئة تشغيل محلية', 'ما هو': 'خادم استدلال محلي قائم على llama.cpp، كان شائعًا أصلًا في مجتمع تأدية الأدوار والكتابة الإبداعية المحلية.' },
          { 'المزود': 'GPT4All', 'الفئة': 'بيئة تشغيل محلية', 'ما هو': 'تطبيق سطح مكتب ومحرك استدلال محلي لتشغيل النماذج المفتوحة دون اتصال سحابي.' },
          { 'المزود': 'MLX', 'الفئة': 'بيئة تشغيل محلية', 'ما هو': 'إطار عمل Apple لحساب المصفوفات، يُستخدم لتشغيل النماذج المحلية بكفاءة على Apple Silicon.' },
          { 'المزود': 'Jan', 'الفئة': 'بيئة تشغيل محلية', 'ما هو': 'تطبيق سطح مكتب مفتوح المصدر بأسلوب ChatGPT لتشغيل النماذج المحلية عبر محرك استدلال مدمج أو خارجي.' },
          { 'المزود': 'OpenAI', 'الفئة': 'واجهة سحابية', 'ما هو': 'وصول مستضاف عبر واجهة برمجة التطبيقات إلى عائلة نماذج GPT من OpenAI؛ يتطلب مفتاح API من OpenAI واتصالاً بالإنترنت.' },
          { 'المزود': 'Anthropic', 'الفئة': 'واجهة سحابية', 'ما هو': 'وصول مستضاف عبر واجهة برمجة التطبيقات إلى عائلة نماذج Claude من Anthropic؛ يتطلب مفتاح API من Anthropic واتصالاً بالإنترنت.' },
          { 'المزود': 'Groq', 'الفئة': 'واجهة سحابية', 'ما هو': 'واجهة استدلال مستضافة معروفة بانخفاض زمن الاستجابة عند تقديم نماذج مفتوحة على أجهزة LPU خاصة.' },
          { 'المزود': 'Together AI', 'الفئة': 'واجهة سحابية', 'ما هو': 'واجهة استدلال مستضافة تقدّم كتالوجًا من النماذج المفتوحة على بنية تحتية سحابية مشتركة.' },
          { 'المزود': 'OpenRouter', 'الفئة': 'واجهة سحابية', 'ما هو': 'موجّه واجهة برمجة تطبيقات مستضاف يمرّر الطلبات إلى العديد من مزودي النماذج الأساسيين عبر نقطة نهاية ومفتاح واحد.' },
        ],
        note: 'الجدول يعرض مختارات. ومن الإعدادات المضافة لاحقًا xAI وCerebras وSambaNova وDeepInfra وNovita وNebius وTabbyAPI وSGLang ([سجل التغييرات](https://bodegaone.ai/changelog)). وقد تتغير القائمة بين الإصدارات.',
      },
      editorTooling: {
        id: 'editor-and-tooling',
        title: 'ماذا يتضمن المحرر والأدوات؟',
        content: [
          '**المحرر الأساسي في Bodega One Code مبني على Monaco، نفس مكوّن المحرر مفتوح المصدر الذي يشغّل Visual Studio Code**، لذا فإن تمييز بناء الجملة وتحرير الملفات المتعددة والتنقل بلوحة المفاتيح يجب أن تبدو مألوفة لأي شخص قادم من VS Code أو أحد فروعه.',
        ],
        items: [
          '**إكمال تلقائي بمفتاح Tab** — إكمال أكواد ضمن السطر مدفوع بالنموذج، يُفعَّل أثناء الكتابة، مشابه في المفهوم لميزات الإكمال في أدوات على غرار Copilot.',
          '**تكامل مع Git** — تتوفر عمليات التحكم في المصدر داخل بيئة التطوير دون الحاجة إلى طرفية أو عميل Git منفصل.',
          '**أكثر من 34 أداة مدمجة** — تذكر وثائق الشركة أدوات للملفات وأوامر الصدفة والبحث على الويب والذاكرة وغيرها، يستدعيها الوكيل أثناء المهمة.',
          '**المحادثة والوكيل في نفس التطبيق** — تعمل واجهة المحادثة لطرح الأسئلة والوكيل المستقل لإجراء تعديلات متعددة الخطوات كلاهما داخل نفس التطبيق ويمكنهما استخدام نفس مزود LLM المُعدّ.',
          '**MCP وCLI ووكلاء متوازيون** — تضيف خوادم MCP أدوات أخرى، وهناك نسخة لسطر الأوامر (Bodega One Code CLI)، ويمكن للوكلاء الفرعيين العمل على نسخة خاصة من المشروع وتنتظر تغييراتهم مراجعتك.',
        ],
      },
      qualityEnforcement: {
        id: 'quality-enforcement-loop',
        title: 'ما هي حلقة التحقق ذات الخطوات الخمس؟',
        content: [
          '**تصف Bodega One Code حلقة تحقق باسم Quality Enforcement Layer (QEL) تفحص شيفرة الوكيل بأوامر الترجمة والاختبار.** وفق [وثائق الشركة](https://bodegaone.ai/docs/code/qel-verification) تبني قائمة فحص من طلبك، وتقيّم الناتج، وتشغّل بوابات الترجمة والاختبار للغات المدعومة، وترسل تعليمات إصلاح إذا كانت الدرجة منخفضة. لم يقِس PromptQuorum دقتها ولا الإنذارات الكاذبة ولا أثرها على الوقت.',
          'الأثر العملي، وفقًا لوصف الشركة المصنّعة، هو أن الوكيل من المفترض أن يكتشف بنفسه بناء الجملة المعطوب وأخطاء الأنواع والاختبارات الفاشلة، بدلاً من ترك هذا التحقق بالكامل للمطور لاحقًا. ما إذا كان هذا يصمد عمليًا يعتمد على لغة المشروع وتغطية الاختبارات وإعداداته — لم تُختبَر أي من هذه العناصر مباشرة في هذه المراجعة.',
          'طبقة Quality Enforcement Layer وتنسيق الوكيل ملكية خاصة. وغياب سلسلة الأدوات يُحتسب محايدًا، واللغات التي لا بوابة لها تظهر بوصفها غير متحقق منها، فالنجاح ليس ضمانًا.',
        ],
      },
      airGap: {
        id: 'air-gap-mode',
        title: 'كيف يعمل وضع العزل الشبكي؟',
        content: [
          '**يوفّر Bodega One Code وضع عزل شبكي تقول الشركة إنه يفحص 27 مسارًا منفصلًا (beta.55)، منها أدوات الويب والتحديثات والنماذج السحابية ودفع Git وخوادم MCP البعيدة.** وهو موجّه للعمل الذي يجب أن تبقى فيه الشيفرة والأوامر على الجهاز، لذا يجب أن تكون النماذج محلية (مثل Ollama أو LM Studio أو llama.cpp).',
          'لم يختبر PromptQuorum هذه الطبقات. وتذكر الشركة نفسها أن الوضع لا يضبط قواعد جدار الحماية في نظام التشغيل، وأن أوامر الشبكة في الصدفة تُحجب حسب النمط (فلا يُكتشف برنامج نصي يقوم بالتنزيل بنفسه)، وأن شهادته قرينة وليست دليلًا قاطعًا ([صفحة العزل](https://bodegaone.ai/air-gap)). إذا كان خروج البيانات ممنوعًا فتحقق بجدار حماية أو مراقب شبكة.',
        ],
      },
      licensingPricing: {
        id: 'licensing-and-pricing',
        itemHeadings: true,
        title: 'كم تكلفة Bodega One Code وما ترخيصها؟',
        content: [
          '**Bodega One Code في مرحلة تجريبية مفتوحة، وتقول الشركة إنه مجاني للاستخدام الشخصي والتجاري.** لا يُذكر مفتاح ترخيص ولا فئات حسابات ولا حد للأجهزة. ويحاسبك مزوّدو النماذج السحابية على استخدام واجهاتهم مباشرة. لا تزال بعض الأدلة تعرض سعر Pro لمرة واحدة قدره 39 دولارًا، ويذكر [سجل التغييرات](https://bodegaone.ai/changelog) أن هذه الصيغة أُزيلت في beta.39.',
        ],
        columns: ['الخطة', 'السعر', 'الأجهزة', 'ملاحظات'],
        rows: [
          { 'الخطة': 'التجريبية المفتوحة (الآن)', 'السعر': 'مجاني', 'الأجهزة': 'لا حد مذكور', 'ملاحظات': 'استخدام شخصي وتجاري بلا مفتاح ترخيص' },
          { 'الخطة': 'بعد الإطلاق الكامل', 'السعر': 'غير مذكور', 'الأجهزة': 'غير مذكور', 'ملاحظات': 'تعلن الشركة الإطلاق الكامل لاحقًا هذا العام' },
        ],
        note: 'التطبيق مغلق المصدر. والقيد الوحيد المذكور في سجل التغييرات هو عدم إعادة توزيعه أو بيعه أو تغيير علامته، وترخيص الشيفرة لم يُحسم. قد تتغير شروط النسخة التجريبية، فتحقق منها على [bodegaone.ai](https://bodegaone.ai/pricing).',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المقايضات: المزايا مقابل القيود',
        columns: ['الميزة', 'ماذا تعني عمليًا', 'القيد / التحذير'],
        rows: [
          {
            'الميزة': 'اختيار المزود (BYOLLM)',
            'ماذا تعني عمليًا': 'لست مقيدًا بمزود نموذج واحد — بدّل بين المزودين المحليين والسحابيين وفقًا لما يتطلبه المشروع أو الميزانية.',
            'القيد / التحذير': 'تعتمد جودة المخرجات كليًا على النموذج المختار؛ لن يضاهي نموذج محلي صغير استدلال نموذج سحابي متقدم.',
          },
          {
            'الميزة': 'تطبيق واحد للمحرر والمحادثة والوكيل',
            'ماذا تعني عمليًا': 'لا حاجة للتنقل بين محرر منفصل وأداة محادثة ذكاء اصطناعي منفصلة.',
            'القيد / التحذير': 'إنه تطبيق مستقل، وليس إضافة لـVS Code — الانتقال من إعداد VS Code موجود يعني تبنّي تطبيق جديد بدلاً من إضافة ملحق.',
          },
          {
            'الميزة': 'محلية أولاً، مع خيار العزل الشبكي',
            'ماذا تعني عمليًا': 'يمكن ضبطه على النماذج المحلية فقط، ويحجب وضع العزل مسارات الاتصال الصادرة للتطبيق نفسه.',
            'القيد / التحذير': 'فعالية وضع العزل الشبكي ودقة حلقة التحقق هي ادعاءات من الشركة المصنّعة لم تختبرها هذه المراجعة بشكل مستقل.',
          },
          {
            'الميزة': 'بدون تسعير اشتراك',
            'ماذا تعني عمليًا': 'النسخة التجريبية المفتوحة مجانية للاستخدام الشخصي والتجاري بلا اشتراك.',
            'القيد / التحذير': 'لا تقول الشركة إن كان التطبيق سيبقى مجانيًا بعد الإطلاق الكامل.',
          },
          {
            'الميزة': 'أكثر من 34 أداة مع MCP',
            'ماذا تعني عمليًا': 'أدوات الملفات والصدفة والويب جاهزة، وتضيف خوادم MCP غيرها.',
            'القيد / التحذير': 'كثرة الأدوات تعني صلاحيات أكثر للمراجعة، وفي وضع Act ينفّذ الوكيل دون طلب موافقة.',
          },
          {
            'الميزة': 'سطح تحرير مألوف',
            'ماذا تعني عمليًا': 'يجب أن يبدو المحرر القائم على Monaco وإكمال Tab مألوفَين فورًا لمستخدمي VS Code.',
            'القيد / التحذير': 'طبقة Quality Enforcement Layer والتنسيق الوكيلي مملوكتان — لا يمكن فحص أو تعديل كيفية عمل حلقة التحقق داخليًا.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Bodega One Code مقابل Continue.dev وCline وAider',
        columns: ['الأداة', 'الرابط', 'الشكل', 'اختيار النموذج', 'التصميم المحلي أولاً', 'الفرق الرئيسي'],
        rows: [
          {
            'الأداة': 'Bodega One Code',
            'الرابط': '[bodegaone.ai](https://bodegaone.ai)',
            'الشكل': 'بيئة تطوير سطح مكتب مستقلة (محرر + محادثة + وكيل في تطبيق واحد)',
            'اختيار النموذج': 'BYOLLM: أكثر من 10 إعدادات، محلية وسحابية',
            'التصميم المحلي أولاً': 'مبنية حول مزودين محليين، مع وضع عزل شبكي اختياري',
            'الفرق الرئيسي': 'يستبدل تطبيق واحد المحرر نفسه، بدلاً من مجرد إضافة طبقة ذكاء اصطناعي إلى محرر موجود؛ مكونات الوكيل الأساسية مملوكة.',
          },
          {
            'الأداة': 'Continue.dev',
            'الرابط': '[docs.continue.dev](https://docs.continue.dev)',
            'الشكل': 'إضافة مفتوحة المصدر لـ VS Code وJetBrains، ومستودعها لم يعد يُصان',
            'اختيار النموذج': 'قابلة للإعداد لمزودين محليين (Ollama وLM Studio) أو سحابيين',
            'التصميم المحلي أولاً': 'تعتمد كليًا على المزود المُعدّ؛ لا ميزة عزل شبكي مخصصة',
            'الفرق الرئيسي': 'تضيف الذكاء الاصطناعي لمحررك الحالي. يذكر [مستودعها](https://github.com/continuedev/continue) أن 2.0.0 هو الإصدار الأخير.',
          },
          {
            'الأداة': 'Cline',
            'الرابط': '[cline.bot](https://cline.bot)',
            'الشكل': 'إضافة مفتوحة المصدر لوكيل مستقل داخل VS Code',
            'اختيار النموذج': 'قابلة للإعداد لمزودين محليين أو سحابيين عبر نقاط نهاية متوافقة مع واجهة البرمجة',
            'التصميم المحلي أولاً': 'يعتمد على المزود المُعدّ',
            'الفرق الرئيسي': 'إضافة تركّز على الوكيل مع موافقة بشرية على تعديلات الملفات والأوامر، داخل VS Code.',
          },
          {
            'الأداة': 'Aider',
            'الرابط': '[aider.chat](https://aider.chat)',
            'الشكل': 'أداة برمجة زوجية بالذكاء الاصطناعي مفتوحة المصدر تعمل عبر الطرفية',
            'اختيار النموذج': 'قابلة للإعداد لمزودين محليين أو سحابيين عبر نقاط نهاية متوافقة مع واجهة البرمجة',
            'التصميم المحلي أولاً': 'يعتمد على المزود المُعدّ؛ بدون محرر رسومي خاص بها',
            'الفرق الرئيسي': 'سير عمل يعتمد على سطر الأوامر مبني حول التزامات Git، دون واجهة تحرير مدمجة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن تناسب Bodega One Code',
        items: [
          '**المطورون الذين يريدون تطبيقًا واحدًا بدلاً من محرر مع طبقة ذكاء اصطناعي منفصلة.** إذا كان الاحتفاظ بمجموعة إضافات VS Code لميزات الذكاء الاصطناعي يمثل عبئًا، فقد تكون بيئة تطوير موحّدة بمحرر ومحادثة ووكيل أبسط في الإعداد والصيانة.',
          '**المطورون الذين يريدون التبديل بين النماذج المحلية والسحابية في نفس المشروع.** يتيح دعم BYOLLM عبر أكثر من 10 إعدادات مسبقة إنشاء نموذج أولي بنموذج سحابي ثم الانتقال إلى نموذج محلي (أو العكس) دون تغيير الأداة.',
          '**الفرق التي تقيّم أدوات محلية أولًا لأسباب تتعلق بالتكلفة أو الخصوصية.** يبقي التشغيل الكامل مع مزود محلي مثل Ollama أو llama.cpp الكود والموجّهات بعيدًا عن خوادم أطراف ثالثة، ويلبي وضع العزل الشبكي الاختياري متطلبات أكثر صرامة لعدم تسريب البيانات.',
          '**من لا يريد اشتراكًا.** التطبيق مجاني خلال التجربة المفتوحة وبلا اشتراك، ويحاسبك مزوّد النموذج على استخدام واجهته السحابية.',
          '**المتبنّون الأوائل المرتاحون لتقييم برامج في مرحلة اختبار.** توفر نافذة الاختبار المفتوح الحالية وصولًا مجانيًا، بما في ذلك تجاريًا، لتجربة بيئة التطوير قبل الالتزام بها على المدى الطويل.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'لمن لا تناسب Bodega One Code',
        items: [
          '**المطورون الذين يريدون البقاء داخل VS Code.** Bodega One Code تطبيق مستقل وليس إضافة. إن أردت الذكاء الاصطناعي في VS Code الحالي فـ Cline أنسب.',
          '**الفرق التي تتطلب أدوات مفتوحة المصدر بالكامل من طرف إلى طرف.** طبقة Quality Enforcement Layer والتنسيق الوكيلي مملوكتان، وتُطبَّق رخصة Business Source License على بعض المكونات بعد التوزيع — يجب على الفرق التي تحتاج أن تكون كل طبقة مفتوحة المصدر (كما هو الحال مع Aider أو Continue.dev أو Cline) مراجعة شروط الترخيص أولًا.',
          '**من يحتاج إلى تدقيق مستقل لحلقة التحقق أو وضع العزل قبل الاعتماد عليهما.** تنقل هذه المراجعة ما تنشره الشركة، ولم يقِس PromptQuorum الحلقة ولم يختبر أمان وضع العزل. على البيئات المنظَّمة التحقق بنفسها.',
          '**من يريد أداة طرفية راسخة مفتوحة المصدر.** صار لـ Bodega One Code نسخة لسطر الأوامر لكن شيفرته خاصة، أما Aider فأداة طرفية مفتوحة المصدر.',
          '**من يحتاج إلى التزام سعري طويل الأمد.** التطبيق مجاني خلال التجربة المفتوحة، ولا تذكر الشركة شروط ما بعد الإطلاق الكامل.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما هي Bodega One Code؟',
            a: 'Bodega One Code هي بيئة تطوير سطح مكتب تجمع بين محرر أكواد، ولوحة محادثة بالذكاء الاصطناعي، ووكيل برمجة مستقل في تطبيق محلي واحد. سمتها المميزة هي BYOLLM (أحضر نموذج اللغة الخاص بك): يختار المطور مزود النموذج — محليًا أو سحابيًا — الذي يشغّل المحادثة والوكيل.',
          },
          {
            q: 'ماذا يعني BYOLLM؟',
            a: 'تعني BYOLLM "أحضر نموذج اللغة الخاص بك". بدلاً من بيئة تطوير مرتبطة بمزود نموذج واحد، يمكن توصيل Bodega One Code بمزود من اختيارك — بيئة تشغيل محلية مثل Ollama أو llama.cpp، أو واجهة برمجة سحابية مثل OpenAI أو Anthropic — عبر إعدادات مسبقة مدمجة للمزودين.',
          },
          {
            q: 'ما مزودو LLM التي تدعمها Bodega One Code؟',
            a: 'تأتي Bodega One Code بأكثر من 10 إعدادات مسبقة للمزودين: Ollama وLM Studio وllama.cpp وvLLM وLocalAI وKoboldCpp وGPT4All وMLX وJan للاستدلال المحلي، بالإضافة إلى OpenAI وAnthropic وGroq وTogether AI وOpenRouter لواجهات البرمجة السحابية. وتذكر Bodega One Code أنه يمكن التبديل بينها دون إعادة تشغيل التطبيق.',
          },
          {
            q: 'هل Bodega One Code مجانية؟',
            a: 'نعم خلال النسخة التجريبية المفتوحة. تقول الشركة إنه مجاني للاستخدام الشخصي والتجاري بلا مفتاح ترخيص ولا فئات ولا حد للأجهزة. ولا تذكر إن كان ذلك سيستمر بعد الإطلاق الكامل المعلن لاحقًا هذا العام. وتدفع لمزوّدي النماذج السحابية مباشرة.',
          },
          {
            q: 'هل Bodega One Code مفتوحة المصدر؟',
            a: 'لا. يُطوَّر التطبيق في مستودع خاص. يذكر ملف README في مستودع الإصدارات رخصة Business Source License بعد التوزيع ويبقي Quality Enforcement Layer وتنسيق الوكيل ملكية خاصة، بينما يقول سجل التغييرات إن ترخيص الشيفرة لم يُحسم. للبدائل مفتوحة المصدر انظر Cline أو Aider.',
          },
          {
            q: 'ما المحرر الذي تستخدمه Bodega One Code؟',
            a: 'يعتمد Bodega One Code على Monaco، المكوّن مفتوح المصدر نفسه في Visual Studio Code، ويضيف الإكمال بمفتاح Tab وتكامل Git وأكثر من 34 أداة مدمجة للوكيل.',
          },
          {
            q: 'ما هي حلقة التحقق ذات الخطوات الخمس؟',
            a: 'إنها عملية فحص جودة تصف Bodega One Code أنها تعمل بعد كل تعديل يجريه الوكيل — تشمل فحص بناء الجملة والأنواع والاختبارات — قبل تمييز التعديل كمكتمل. هذا هو وصف الشركة المصنّعة نفسها لطبقة Quality Enforcement Layer الخاصة بها؛ لم تقيّم PromptQuorum دقتها بشكل مستقل.',
          },
          {
            q: 'ما وضع العزل الشبكي في Bodega One Code؟',
            a: 'وضع العزل إعداد تقول الشركة إنه يفحص 27 مسارًا للشبكة (beta.55) لحجب الاتصالات الصادرة. وهو لا ينشئ قواعد جدار حماية، ولم يختبره PromptQuorum، فتحقق بنفسك إن كان خروج البيانات ممنوعًا.',
          },
          {
            q: 'كيف تقارن Bodega One Code بـContinue.dev أو Cline أو Aider؟',
            a: 'Cline إضافة وكيل مفتوحة المصدر لـ VS Code ولها نسخة لسطر الأوامر. وContinue.dev إضافة مفتوحة المصدر لم يعد مستودعها يُصان بنشاط. وAider أداة طرفية مفتوحة المصدر. أما Bodega One Code فتطبيق مستقل مغلق المصدر يجمع المحرر والمحادثة والوكيل.',
          },
          {
            q: 'هل يمكنني استخدام Bodega One Code دون اتصال بالكامل؟',
            a: 'نعم، باستخدام نموذج محلي (مثلًا عبر Ollama أو LM Studio أو llama.cpp أو vLLM أو Jan) وتفعيل وضع العزل الذي تقول الشركة إنه يحجب اتصالات التطبيق الصادرة عبر 27 طبقة (beta.55). النماذج السحابية تحتاج الإنترنت وتُرفض أثناء العزل.',
          },
          {
            q: 'هل يدعم Bodega One Code بروتوكول MCP؟',
            a: 'نعم. تذكر وثائق الشركة أن أدوات خوادم MCP (Model Context Protocol) المتصلة تُسجَّل مع الأدوات المدمجة، ويرفض وضع العزل خوادم MCP البعيدة أو المعتمدة على الشبكة.',
          },
          {
            q: 'على أي أنظمة يعمل Bodega One Code؟',
            a: 'تذكر [صفحة التنزيل](https://bodegaone.ai/download) نظام Windows 10 أو أحدث (64 بت) وmacOS 12 أو أحدث (Apple Silicon وIntel) وLinux (بصيغة AppImage أو .deb). الحد الأدنى للذاكرة 8 GB، و16–32 GB لتشغيل مريح للوكيل مع نماذج محلية متوسطة، و10 GB مساحة قرص حرة.',
          },
          {
            q: 'هل يرسل Bodega One Code بيانات قياس أو يتطلب حسابًا؟',
            a: 'تقول وثائق الشركة إنه لا توجد تحليلات استخدام ولا تقارير أعطال. تطلب النسخ التجريبية بريدًا إلكترونيًا في شاشة التفعيل وتضيفه إلى القائمة البريدية للتجربة، ووضع العزل يعطّل ذلك. ومع نموذج سحابي تُرسَل أوامرك وسياق الشيفرة إلى ذلك المزوّد.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم النهائي',
        content:
          'الفكرة الأساسية في Bodega One Code هي تطبيق محلي واحد يضم المحرر ومحادثة الذكاء الاصطناعي ووكيلًا مستقلًا مع ترك اختيار مزوّد النموذج للمطور، وهي تناسب من لا يريد تجميع ذلك من إضافات. تغطي القائمة أهم البيئات المحلية والواجهات السحابية، وتوسّع خوادم MCP الأدوات، والتطبيق مجاني خلال التجربة المفتوحة حتى للاستخدام التجاري. أما حلقة التحقق ووضع العزل ذو الطبقات الـ27 فوصف من الشركة لم يختبره PromptQuorum، والشيفرة خاصة، وشروط ما بعد الإطلاق غير معلنة. من يقبل ذلك يمكنه تجربته، ومن يريد حلًا مفتوح المصدر أو البقاء في VS Code فالأنسب له Cline أو Aider.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الموقع الرسمي لـBodega One Code](https://bodegaone.ai) — نظرة عامة على المنتج، وقائمة مزودي BYOLLM، وشروط التسعير والترخيص.',
          '[Bodega One Code (www)](https://www.bodegaone.ai) — موقع منتج معكوس.',
          '[إصدارات Bodega One Code على GitHub](https://github.com/BodegaoneAI/bodegaone-releases) — ملاحظات الإصدار وتاريخ عمليات البناء.',
          'صفحتا [الأسعار](https://bodegaone.ai/pricing) و[التنزيل](https://bodegaone.ai/download) لـ Bodega One Code — شروط التجربة والمنصات ومتطلبات النظام.',
          '[الوثائق](https://bodegaone.ai/docs) و[صفحة العزل](https://bodegaone.ai/air-gap) و[سجل التغييرات](https://bodegaone.ai/changelog) — الأدوات والتحقق ووضع العزل وتاريخ الإصدارات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Continue.dev مقابل Cline مقابل Aider](/ar/power-local-llm/continue-dev-vs-cline-vs-aider-local) — ثلاث أدوات برمجة محلية مفتوحة المصدر تضاف إلى محرر موجود بدلاً من استبداله.',
          '[أفضل نماذج البرمجة المحلية في 2026](/ar/power-local-llm/best-local-coding-models-2026) — طبقة النماذج: أي النماذج المفتوحة الوزن تستخدمها مع أداة BYOLLM مثل Bodega One Code.',
          '[وكلاء الذكاء الاصطناعي المحليون باستخدام MCP في 2026](/ar/power-local-llm/local-ai-agents-with-mcp) — للقراء الذين يقارنون قائمة أدوات Bodega One Code المدمجة بنظام أدوات مفتوح قائم على MCP.',
          '[استبدال GitHub Copilot بنموذج لغة محلي](/ar/power-local-llm/replace-github-copilot-with-local-llm) — سياق أوسع حول نقل المساعدة البرمجية بالذكاء الاصطناعي إلى نماذج محلية أو مستضافة ذاتيًا.',
          '[مركز Power Local LLM](/ar/power-local-llm) — مكتبة الأدلة الكاملة.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/bodega-one-code-review-2026-hero-ko.webp',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-03',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-03',
    educationalLevel: 'Intermediate',
    audience: '단일 공급업체에 종속되지 않고 직접 LLM 제공업체를 선택할 수 있는 로컬 우선 AI 코딩 IDE를 검토 중인 개발자',
    primaryTerm: 'Bodega One Code',
    title: 'Bodega One Code 리뷰: 로컬 우선 BYOLLM 코딩 IDE',
    seoTitle: 'Bodega One Code 리뷰: BYOLLM 코딩 IDE',
    intro:
      'Bodega One Code는 코드 편집기, AI 채팅 패널, 자율 코딩 에이전트를 하나의 애플리케이션으로 묶어 자신의 컴퓨터에서 실행하는 코딩 IDE입니다. 핵심 개념은 "직접 LLM 가져오기"(BYOLLM)입니다. 하나의 모델 제공업체에 고정되는 대신, Bodega One Code는 Ollama, LM Studio, llama.cpp 또는 OpenAI나 Anthropic 같은 클라우드 API를 가리키도록 설정할 수 있으며, 제조사에 따르면 앱을 재시작하지 않고도 제공업체를 전환할 수 있습니다. 이 리뷰는 Bodega One Code 자체 제품 페이지를 근거로 IDE에 포함된 내용, 제공업체 및 에이전트 시스템의 작동 방식, 현재 가격 및 라이선스 조건, 그리고 Continue.dev, Cline, Aider 같은 다른 로컬 지원 코딩 도구와의 비교를 다룹니다.',
    metaDescription:
      'Bodega One Code 리뷰: BYOLLM 제공업체 전환, Monaco 에디터, 자율 에이전트를 갖춘 로컬 우선 코딩 IDE. 가격, 라이선스, 에어갭 모드, Continue.dev·Cline·Aider와의 비교.',
    twitterDescription:
      'Bodega One Code 2026 리뷰: 로컬 우선 코딩 IDE, 10개 이상 제공업체를 지원하는 BYOLLM, Monaco 에디터, 자율 에이전트, 에어갭 모드. 가격, 라이선스 및 Continue.dev/Cline/Aider와의 비교.',
    readTime: '10분 소요',
    targetKeywords: [
      'bodega one code 리뷰',
      'bodega one code ide',
      'byollm 코딩 ide',
      'bodega one code 가격',
      'bodega one code vs cursor',
    ],
    leadAnswerBlock:
      '**코드 편집기, AI 채팅, 자율 코딩 에이전트를 하나의 로컬 앱으로 쓰면서 어떤 LLM을 사용할지 직접 고르고 싶다면 Bodega One Code를 검토할 만합니다.** Ollama, LM Studio, llama.cpp, vLLM 같은 로컬 런타임과 OpenAI, Anthropic 같은 클라우드 API를 지원하는 BYOLLM 방식이며, 제조사에 따르면 재시작 없이 제공업체를 바꿀 수 있습니다. 현재 오픈 베타이고, [제조사 가격 페이지](https://bodegaone.ai/pricing)는 개인·상업 용도 모두 무료이며 라이선스 키, 등급, 기기 수 제한이 없다고 밝힙니다. 정식 출시 후에도 무료인지는 명시하지 않습니다.',
    quickAnswerTop: {
      en: {
        question: 'Should I use Bodega One Code for local-first AI coding?',
        answer:
          'Use Bodega One Code if you want a single desktop IDE that runs an editor, AI chat, and an autonomous coding agent locally while letting you pick the LLM provider — local (Ollama, LM Studio, llama.cpp) or cloud (OpenAI, Anthropic, Groq). Weigh it against Continue.dev, Cline, or Aider if you already work inside VS Code and want an extension instead of a separate application, and note that the Quality Enforcement Layer and agentic orchestration are proprietary, not open source.',
        bullets: [
          'BYOLLM: 10+ provider presets, including Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, and Jan.',
          'Bodega One Code states providers can be switched without restarting the IDE.',
          'Monaco-based editor, tab autocomplete, Git integration, MCP server support, and 34+ built-in agent tools according to the vendor docs.',
          'Vendor-described verification loop (compile checks, tests, repair) and an air-gap mode with 27 enforcement layers as of beta.55; PromptQuorum has not tested either.',
          'Free during the open beta for personal and commercial work, with no license key or subscription. Cloud model providers bill you directly.',
          'Closed source: the app is developed in a private repository, and the vendor changelog says the source licensing is still being decided.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: '로컬 우선 AI 코딩에 Bodega One Code를 사용해야 할까요?',
        answer:
          '편집기, AI 채팅, 자율 코딩 에이전트를 로컬에서 실행하는 단일 데스크톱 IDE를 원하면서 LLM 제공업체——로컬(Ollama, LM Studio, llama.cpp) 또는 클라우드(OpenAI, Anthropic, Groq)——를 직접 선택하고 싶다면 Bodega One Code를 사용하세요. 이미 VS Code 안에서 작업 중이고 별도 애플리케이션 대신 확장 프로그램을 원한다면 Continue.dev, Cline, Aider와 비교해 보세요. 또한 Quality Enforcement Layer와 에이전트 오케스트레이션은 오픈소스가 아닌 독점 소프트웨어라는 점에 유의하세요.',
        bullets: [
          'BYOLLM: Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, Jan을 포함한 10개 이상의 제공업체 사전 설정.',
          'Bodega One Code에 따르면 IDE를 재시작하지 않고도 제공업체를 전환할 수 있습니다.',
          'Monaco 기반 편집기, Tab 자동완성, Git 연동, MCP 서버 지원, 제조사 문서 기준 34개 이상의 내장 에이전트 도구.',
          '제조사가 설명하는 검증 루프(컴파일 확인, 테스트, 수정)와 27계층 에어갭 모드(beta.55). PromptQuorum은 둘 다 테스트하지 않았습니다.',
          '오픈 베타 기간에는 개인·상업 용도 모두 무료이며 라이선스 키와 구독이 없습니다. 클라우드 API 비용은 각 제공업체에 지불합니다.',
          '비공개 소스입니다. 비공개 저장소에서 개발되며, 변경 내역에 따르면 소스 라이선스 방식은 아직 결정 중입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: 'Bodega One Code란?', anchor: 'what-is-bodega-one-code' },
      { label: '최신 버전과 요구 사항', anchor: 'latest-version' },
      { label: '어떤 LLM 제공업체를 지원하나요?', anchor: 'byollm-providers' },
      { label: '에디터에는 무엇이 포함되나요?', anchor: 'editor-and-tooling' },
      { label: '검증 루프란 무엇인가요?', anchor: 'quality-enforcement-loop' },
      { label: '에어갭 모드는 어떻게 작동하나요?', anchor: 'air-gap-mode' },
      { label: '가격 및 라이선스', anchor: 'licensing-and-pricing' },
      { label: '장단점', anchor: 'tradeoffs' },
      { label: 'Bodega One Code vs. 대안', anchor: 'vs-alternatives' },
      { label: '누구에게 적합한가', anchor: 'who-should-use' },
      { label: '누구에게 적합하지 않은가', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 자료', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Bodega One Code는 로컬 우선 AI 코딩 IDE로, 개발자가 Ollama나 llama.cpp 같은 로컬 런타임부터 OpenAI, Anthropic 같은 클라우드 API까지 10개 이상의 제공업체 사전 설정을 통해 자신만의 LLM을 가져와 내장 채팅과 자율 코딩 에이전트를 구동할 수 있으며, 완전 오프라인 사용을 위한 에어갭 모드를 선택적으로 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: '코드 편집기, AI 채팅 패널, 파일을 수정하고 명령을 실행할 수 있는 AI 에이전트를 하나의 데스크톱 앱으로 묶은 것으로, 자신의 컴퓨터에서든 클라우드에서든 어떤 AI 모델이 작업을 수행할지 직접 선택할 수 있습니다.',
          },
        ],
        items: [
          '코드 편집기, AI 채팅, 자율 코딩 에이전트를 하나의 로컬 애플리케이션에 결합하며 "직접 LLM 가져오기"(BYOLLM)를 중심으로 구축됨.',
          '10개 이상의 제공업체 사전 설정: Ollama, LM Studio, OpenAI, Anthropic, Groq, Together AI, OpenRouter, vLLM, llama.cpp, LocalAI, KoboldCpp, GPT4All, MLX, Jan.',
          '제조사에 따르면 애플리케이션을 재시작하지 않고도 제공업체를 전환할 수 있음.',
          'Monaco 기반 편집기(VS Code에 쓰이는 오픈소스 컴포넌트), Tab 자동완성, Git 연동, MCP 서버 지원, 34개 이상의 내장 에이전트 도구.',
          '제조사가 설명하는 5단계 검증 루프가 에이전트가 변경할 때마다 실행됨: 변경 사항이 완료로 표시되기 전에 문법 검사, 타입 검사, 테스트를 거침.',
          'Bodega One Code에 따르면 에어갭 모드는 27개 계층(beta.55)으로 앱의 외부 네트워크 경로를 차단합니다.',
          '오픈 베타 기간에는 개인·상업 용도 모두 무료입니다. 라이선스 키, 등급, 기기 제한, 구독이 없습니다.',
          '비공개 소스입니다. 릴리스 저장소 README는 배포 후 Business Source License를 언급하지만, 변경 내역은 소스 라이선스를 결정 중이라고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 Bodega One Code가 bodegaone.ai와 GitHub 릴리스 저장소([github.com/BodegaoneAI/bodegaone-releases](https://github.com/BodegaoneAI/bodegaone-releases))에서 스스로 공개한 내용을 설명합니다. PromptQuorum은 검증 루프, 에어갭 모드, 제공업체 전환 지연 시간을 독립적으로 벤치마크하지 않았으며, PromptQuorum과 Bodega One Code 사이에는 제휴 또는 상업적 관계가 존재하지 않습니다.',
          },
        ],
      },
      whatIs: {
        id: 'what-is-bodega-one-code',
        title: 'Bodega One Code란?',
        content: [
          '**Bodega One Code는 에디터, AI 채팅 인터페이스, 자율 코딩 에이전트를 결합한 데스크톱 코딩 IDE로, 제조사가 아니라 개발자가 어떤 LLM이 작업을 수행할지 선택한다는 아이디어를 중심으로 설계되었습니다.** Bodega One Code는 이 접근 방식을 "직접 LLM 가져오기"(BYOLLM)라고 부릅니다. 애플리케이션 자체가 인터페이스와 도구 계층이며, 채팅 질문에 답하거나 코딩 에이전트를 구동하는 모델은 완전히 로컬 모델일 수도, 사용자가 선택한 호스팅형 클라우드 API일 수도 있습니다.',
          '이는 단일 모델 계열에 고정되어 제공되는 IDE의 기본 방식과는 다릅니다. Bodega One Code가 인터페이스를 모델 제공업체와 분리하기 때문에, 개발자는 최대 성능을 위해 OpenAI나 Anthropic 같은 클라우드 모델로 시작한 다음, 오프라인 작업이나 민감한 코드를 다룰 때는 애플리케이션을 바꾸지 않고도 동일한 워크플로를 Ollama나 llama.cpp 같은 로컬 런타임으로 옮길 수 있습니다.',
          '이 제품은 bodegaone.ai(www.bodegaone.ai에서도 접근 가능)를 통해 배포되며, 릴리스 빌드는 GitHub([github.com/BodegaoneAI/bodegaone-releases](https://github.com/BodegaoneAI/bodegaone-releases))에서 추적됩니다.',
        ],
      },
      requirements: {
        id: 'latest-version',
        title: '현재 버전은 무엇이며 무엇이 필요합니까?',
        content: [
          '**최신 릴리스는 2026년 12월 11일에 공개된 v1.0.0-beta.55입니다**([GitHub 릴리스](https://github.com/BodegaoneAI/bodegaone-releases/releases)). 업데이트가 잦으며 아직 베타입니다.',
          'Windows 10 이상(64비트), macOS 12 이상, Linux에서 실행됩니다. 제조사는 최소 RAM 8 GB, 중간 크기 로컬 모델에는 16–32 GB, 여유 디스크 10 GB를 제시합니다. GPU는 필수가 아니지만 CPU만으로는 작은 모델이 적합합니다.',
        ],
      },
      byollmProviders: {
        id: 'byollm-providers',
        itemHeadings: true,
        title: 'Bodega One Code는 어떤 LLM 제공업체를 지원하나요?',
        content: [
          '**Bodega One Code에는 로컬 런타임과 클라우드 API 제공업체 프리셋이 내장되어 있으며, 변경 내역은 beta.38 시점에 36개로 집계했습니다.** 프리셋을 선택하면 편집기, 채팅, 에이전트가 해당 제공업체를 사용하고, 제조사에 따르면 재시작이 필요 없습니다. OpenAI 호환 엔드포인트를 직접 추가할 수도 있습니다.',
        ],
        columns: ['제공업체', '카테고리', '설명'],
        rows: [
          { '제공업체': 'Ollama', '카테고리': '로컬 런타임', '설명': '인기 있는 로컬 모델 서버로, 개인 컴퓨터에서 오픈 웨이트 모델을 실행할 때 흔히 사용되는 기본 선택지.' },
          { '제공업체': 'LM Studio', '카테고리': '로컬 런타임', '설명': 'OpenAI 호환 로컬 API를 통해 로컬 모델을 다운로드하고 제공하는 데스크톱 앱.' },
          { '제공업체': 'llama.cpp', '카테고리': '로컬 런타임', '설명': '많은 로컬 모델 도구의 기반이 되는 C/C++ 추론 엔진으로, 직접 서버로 실행할 수 있음.' },
          { '제공업체': 'vLLM', '카테고리': '로컬 런타임', '설명': '워크스테이션 또는 서버급 자체 호스팅 배포에서 주로 사용되는 고처리량 추론 서버.' },
          { '제공업체': 'LocalAI', '카테고리': '로컬 런타임', '설명': '오픈 모델을 로컬에서 실행하기 위한, OpenAI API와 호환되는 자체 호스팅 추론 서버.' },
          { '제공업체': 'KoboldCpp', '카테고리': '로컬 런타임', '설명': 'llama.cpp 기반의 로컬 추론 서버로, 원래 로컬 롤플레이 및 창작 글쓰기 커뮤니티에서 인기가 있었음.' },
          { '제공업체': 'GPT4All', '카테고리': '로컬 런타임', '설명': '클라우드 연결 없이 오픈 모델을 실행하기 위한 데스크톱 앱 겸 로컬 추론 엔진.' },
          { '제공업체': 'MLX', '카테고리': '로컬 런타임', '설명': 'Apple Silicon에서 로컬 모델을 효율적으로 실행하는 데 사용되는 Apple의 배열 연산 프레임워크.' },
          { '제공업체': 'Jan', '카테고리': '로컬 런타임', '설명': '내장 또는 외부 추론 엔진을 통해 로컬 모델을 실행하는 ChatGPT 스타일의 오픈소스 데스크톱 앱.' },
          { '제공업체': 'OpenAI', '카테고리': '클라우드 API', '설명': 'OpenAI의 GPT 모델 계열에 대한 호스팅형 API 접근으로, OpenAI API 키와 인터넷 연결이 필요.' },
          { '제공업체': 'Anthropic', '카테고리': '클라우드 API', '설명': 'Anthropic의 Claude 모델 계열에 대한 호스팅형 API 접근으로, Anthropic API 키와 인터넷 연결이 필요.' },
          { '제공업체': 'Groq', '카테고리': '클라우드 API', '설명': '자체 LPU 하드웨어에서 오픈 모델을 낮은 지연 시간으로 제공하는 것으로 알려진 호스팅형 추론 API.' },
          { '제공업체': 'Together AI', '카테고리': '클라우드 API', '설명': '공유 클라우드 인프라에서 오픈 모델 카탈로그를 제공하는 호스팅형 추론 API.' },
          { '제공업체': 'OpenRouter', '카테고리': '클라우드 API', '설명': '하나의 엔드포인트와 키를 통해 여러 기반 모델 제공업체로 요청을 중계하는 호스팅형 API 라우터.' },
        ],
        note: '표는 일부만 보여 줍니다. 이후 추가된 프리셋에는 xAI, Cerebras, SambaNova, DeepInfra, Novita, Nebius, TabbyAPI, SGLang 등이 있습니다([변경 내역](https://bodegaone.ai/changelog)). 목록은 버전에 따라 달라질 수 있습니다.',
      },
      editorTooling: {
        id: 'editor-and-tooling',
        title: '에디터와 도구에는 무엇이 포함되나요?',
        content: [
          '**Bodega One Code의 핵심 에디터는 Visual Studio Code를 구동하는 것과 동일한 오픈소스 에디터 구성 요소인 Monaco를 기반으로 합니다.** 따라서 구문 강조, 다중 파일 편집, 키보드 중심 탐색은 VS Code나 그 포크에서 온 사람이라면 익숙하게 느껴질 것입니다.',
        ],
        items: [
          '**Tab 자동완성** — 입력하는 동안 트리거되는 인라인, 모델 기반 코드 완성으로, Copilot 스타일 도구의 완성 기능과 개념적으로 유사함.',
          '**Git 통합** — 별도의 터미널이나 Git 클라이언트 없이 IDE 내에서 소스 제어 작업을 사용할 수 있음.',
          '**34개 이상의 내장 도구** — 제조사 문서에는 파일 작업, 셸 명령, 웹 검색, 메모리 등의 도구가 있으며 에이전트가 작업 중에 호출할 수 있습니다.',
          '**같은 애플리케이션 안의 채팅과 에이전트** — 질문을 위한 채팅 인터페이스와 여러 단계에 걸친 변경을 수행하는 자율 에이전트가 모두 같은 앱 안에서 실행되며 같은 설정된 LLM 제공업체를 사용할 수 있음.',
          '**MCP, CLI, 병렬 에이전트** — MCP 서버로 도구를 추가할 수 있고 명령줄 버전(Bodega One Code CLI)도 있습니다. 하위 에이전트는 프로젝트의 별도 사본에서 작업하며 변경 사항은 검토를 기다립니다.',
        ],
      },
      qualityEnforcement: {
        id: 'quality-enforcement-loop',
        title: '5단계 검증 루프란 무엇인가요?',
        content: [
          '**Bodega One Code는 에이전트가 작성한 코드를 컴파일·테스트 명령으로 확인하는 검증 루프인 Quality Enforcement Layer(QEL)를 설명합니다.** [제조사 문서](https://bodegaone.ai/docs/code/qel-verification)에 따르면 요청에서 체크리스트를 만들고 결과에 점수를 매긴 뒤, 지원 언어에서 컴파일과 테스트를 실행하고 점수가 낮으면 수정 지시를 보냅니다. PromptQuorum은 정확도, 오탐, 작업 시간 영향을 측정하지 않았습니다.',
          '제조사의 설명에 따른 실질적인 의미는, 에이전트가 깨진 문법, 타입 오류, 실패하는 테스트를 스스로 감지할 것으로 기대된다는 점이며, 이 검증을 나중에 개발자에게 전적으로 맡기지 않는다는 것입니다. 실제로 이것이 성립하는지는 프로젝트의 언어, 테스트 커버리지, 설정에 따라 달라지며, 이 리뷰에서는 이를 직접 테스트하지 않았습니다.',
          'Quality Enforcement Layer와 에이전트 오케스트레이션은 독점 구성 요소입니다. 도구 체인이 없으면 중립으로 처리되고 검증 수단이 없는 언어는 미검증으로 표시되므로, 통과가 보장을 뜻하지는 않습니다.',
        ],
      },
      airGap: {
        id: 'air-gap-mode',
        title: '에어갭 모드는 어떻게 작동하나요?',
        content: [
          '**Bodega One Code의 에어갭 모드는 제조사에 따르면 27개의 네트워크 경로(beta.55)를 각각 점검하며, 웹 도구, 업데이트 확인, 클라우드 모델, Git push, 원격 MCP 서버가 포함됩니다.** 코드와 프롬프트가 기기에 남아야 하는 작업용이므로 모델 엔드포인트는 로컬(Ollama, LM Studio, llama.cpp 등)이어야 합니다.',
          'PromptQuorum은 이 계층들을 테스트하지 않았습니다. 제조사도 이 모드가 운영체제 방화벽 규칙을 설정하지 않고, 셸의 네트워크 명령은 패턴으로 차단해 스스로 다운로드하는 스크립트는 잡지 못하며, 증명 기록은 증거일 뿐 입증은 아니라고 설명합니다([에어갭 페이지](https://bodegaone.ai/air-gap)). 외부 전송이 절대 안 되는 환경이라면 방화벽이나 네트워크 모니터로 직접 확인하십시오.',
        ],
      },
      licensingPricing: {
        id: 'licensing-and-pricing',
        itemHeadings: true,
        title: 'Bodega One Code의 비용과 라이선스는 어떻게 되나요?',
        content: [
          '**Bodega One Code는 오픈 베타 상태이며, 제조사에 따르면 개인·상업 용도 모두 무료입니다.** 라이선스 키, 계정 등급, 기기 제한은 명시되어 있지 않습니다. 클라우드 모델 API 비용은 해당 제공업체가 청구합니다. 일부 디렉터리에는 39달러 일회성 Pro 가격이 남아 있지만, [변경 내역](https://bodegaone.ai/changelog)에 따르면 이 문구는 beta.39에서 삭제되었습니다.',
        ],
        columns: ['플랜', '가격', '기기 수', '비고'],
        rows: [
          { '플랜': '오픈 베타(현재)', '가격': '무료', '기기 수': '제한 명시 없음', '비고': '개인·상업 사용, 라이선스 키 불필요' },
          { '플랜': '정식 출시 후', '가격': '명시 없음', '기기 수': '명시 없음', '비고': '제조사는 올해 후반 정식 출시를 예고' },
        ],
        note: '앱은 비공개 소스입니다. 변경 내역이 밝힌 제한은 재배포, 재판매, 브랜드 변경 금지뿐이며 소스 라이선스는 결정 중입니다. 베타 조건은 바뀔 수 있으므로 [bodegaone.ai](https://bodegaone.ai/pricing)에서 확인하십시오.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점',
        columns: ['장점', '실제 의미', '제약 / 유의점'],
        rows: [
          {
            '장점': '제공업체 선택(BYOLLM)',
            '실제 의미': '단일 모델 공급업체에 종속되지 않고 프로젝트나 예산에 따라 로컬과 클라우드 제공업체를 전환할 수 있음.',
            '제약 / 유의점': '출력 품질은 여전히 전적으로 선택한 모델에 달려 있으며, 작은 로컬 모델은 최상위 클라우드 모델의 추론 능력을 따라잡지 못함.',
          },
          {
            '장점': '에디터, 채팅, 에이전트가 하나의 애플리케이션에',
            '실제 의미': '별도의 에디터와 별도의 AI 채팅 도구 사이를 전환할 필요가 없음.',
            '제약 / 유의점': 'VS Code 확장 프로그램이 아니라 독립 애플리케이션이므로, 기존 VS Code 설정에서 이전하려면 플러그인 추가가 아니라 새로운 앱을 도입해야 함.',
          },
          {
            '장점': '에어갭 옵션이 있는 로컬 우선',
            '실제 의미': '로컬 모델만 사용하도록 설정할 수 있고, 에어갭 모드가 앱 자체의 외부 경로를 차단합니다.',
            '제약 / 유의점': '에어갭 모드의 효과와 검증 루프의 정확도는 제조사의 주장이며, 이 리뷰에서 독립적으로 테스트하지 않았음.',
          },
          {
            '장점': '구독형 가격 없음',
            '실제 의미': '오픈 베타는 개인·상업 용도 모두 무료이며 구독이 없습니다.',
            '제약 / 유의점': '정식 출시 후에도 무료인지는 제조사가 밝히지 않았습니다.',
          },
          {
            '장점': '34개 이상의 도구와 MCP',
            '실제 의미': '파일, 셸, 웹 도구를 바로 쓸 수 있고 MCP 서버로 더 추가할 수 있습니다.',
            '제약 / 유의점': '도구가 많을수록 확인할 권한도 늘며, Act 모드에서는 승인 없이 실행됩니다.',
          },
          {
            '장점': '익숙한 편집 환경',
            '실제 의미': 'Monaco 기반 에디터와 Tab 자동완성은 VS Code 사용자에게 곧바로 익숙하게 느껴질 것.',
            '제약 / 유의점': 'Quality Enforcement Layer와 에이전트 오케스트레이션은 독점 소프트웨어라 검증 루프의 내부 동작을 확인하거나 수정할 수 없음.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Bodega One Code vs. Continue.dev, Cline, Aider',
        columns: ['도구', '링크', '형태', '모델 선택', '로컬 우선 설계', '핵심 차이'],
        rows: [
          {
            '도구': 'Bodega One Code',
            '링크': '[bodegaone.ai](https://bodegaone.ai)',
            '형태': '독립형 데스크톱 IDE(에디터+채팅+에이전트를 하나의 앱에)',
            '모델 선택': 'BYOLLM: 10개 이상 사전 설정, 로컬 및 클라우드',
            '로컬 우선 설계': '로컬 제공업체를 중심으로 구축되었으며 선택적 에어갭 모드 제공',
            '핵심 차이': '기존 에디터에 AI 계층만 추가하는 것이 아니라, 하나의 애플리케이션이 에디터 자체를 대체함. 핵심 에이전트 구성 요소는 독점 소프트웨어.',
          },
          {
            '도구': 'Continue.dev',
            '링크': '[docs.continue.dev](https://docs.continue.dev)',
            '형태': 'VS Code·JetBrains용 오픈소스 확장, 저장소는 유지보수 종료',
            '모델 선택': '로컬(Ollama, LM Studio) 또는 클라우드 제공업체로 설정 가능',
            '로컬 우선 설계': '전적으로 설정된 제공업체에 의존하며 전용 에어갭 기능은 없음',
            '핵심 차이': '기존 편집기에 AI를 더합니다. [저장소](https://github.com/continuedev/continue)는 2.0.0이 마지막 버전이라고 밝힙니다.',
          },
          {
            '도구': 'Cline',
            '링크': '[cline.bot](https://cline.bot)',
            '형태': 'VS Code 내 자율 에이전트용 오픈소스 확장 프로그램',
            '모델 선택': 'API 호환 엔드포인트를 통해 로컬 또는 클라우드 제공업체로 설정 가능',
            '로컬 우선 설계': '설정된 제공업체에 의존',
            '핵심 차이': 'VS Code 안에서 파일 편집과 명령에 대해 사람이 승인하는 방식의, 에이전트 중심 확장 프로그램.',
          },
          {
            '도구': 'Aider',
            '링크': '[aider.chat](https://aider.chat)',
            '형태': '터미널 기반의 오픈소스 AI 페어 프로그래밍 도구',
            '모델 선택': 'API 호환 엔드포인트를 통해 로컬 또는 클라우드 제공업체로 설정 가능',
            '로컬 우선 설계': '설정된 제공업체에 의존하며 자체 GUI 에디터는 없음',
            '핵심 차이': 'Git 커밋을 중심으로 구축된 커맨드라인 워크플로로, 내장된 편집 UI가 없음.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Bodega One Code가 적합한 사람',
        items: [
          '**에디터에 별도의 AI 계층을 더하는 대신 하나의 앱을 원하는 개발자.** AI 기능을 위해 VS Code 확장 프로그램 스택을 유지하는 것이 번거롭다면, 에디터·채팅·에이전트가 통합된 IDE가 설정과 유지 관리가 더 간단할 수 있습니다.',
          '**같은 프로젝트에서 로컬 모델과 클라우드 모델을 오가고 싶은 개발자.** 10개 이상의 사전 설정에 걸친 BYOLLM 지원 덕분에 클라우드 모델로 프로토타입을 만들고 도구를 바꾸지 않고도 로컬 모델로(또는 그 반대로) 이동할 수 있습니다.',
          '**비용이나 프라이버시 때문에 로컬 우선 도구를 검토하는 팀.** Ollama나 llama.cpp 같은 로컬 제공업체로만 완전히 운영하면 코드와 프롬프트가 제3자 서버에 노출되지 않으며, 선택적 에어갭 모드는 더 엄격한 데이터 유출 금지 요구 사항을 겨냥합니다.',
          '**구독을 원하지 않는 사용자.** 오픈 베타 동안 무료이고 구독이 없으며, 클라우드 API 사용료는 모델 제공업체가 청구합니다.',
          '**베타 소프트웨어 평가에 익숙한 얼리어답터.** 현재의 공개 베타 기간에는 상업적 용도를 포함해 무료로 접근할 수 있어, 장기적으로 도입을 결정하기 전에 IDE를 테스트할 수 있습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Bodega One Code가 적합하지 않은 사람',
        items: [
          '**VS Code를 계속 쓰려는 개발자.** Bodega One Code는 VS Code 확장이 아닌 별도 앱입니다. 기존 VS Code에 AI를 더하려면 Cline이 더 적합합니다.',
          '**처음부터 끝까지 완전히 오픈소스인 도구가 필요한 팀.** Quality Enforcement Layer와 에이전트 오케스트레이션은 독점 소프트웨어이며, 배포 후 일부 구성 요소에는 Business Source License가 적용됩니다——모든 계층이 오픈소스여야 하는 팀(Aider, Continue.dev, Cline처럼)은 먼저 라이선스 조건을 검토해야 합니다.',
          '**검증 루프나 에어갭 설명에 대한 독립 감사가 먼저 필요한 사람.** 이 리뷰는 Bodega One Code의 공개 내용을 전하며, PromptQuorum은 루프를 벤치마크하거나 에어갭 모드의 보안을 테스트하지 않았습니다. 규제 환경에서는 직접 검증해야 합니다.',
          '**검증된 오픈소스 터미널 도구를 원하는 개발자.** Bodega One Code에도 명령줄 버전이 있지만 소스는 비공개입니다. Aider는 오픈소스 터미널 도구입니다.',
          '**장기 가격 약속이 필요한 사람.** 오픈 베타에서는 무료지만 정식 출시 후 조건은 밝혀지지 않았습니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Bodega One Code는 무엇인가요?',
            a: 'Bodega One Code는 코드 편집기, AI 채팅 패널, 자율 코딩 에이전트를 하나의 로컬 애플리케이션으로 결합한 데스크톱 코딩 IDE입니다. 가장 두드러진 특징은 BYOLLM(직접 LLM 가져오기)으로, 개발자가 채팅과 에이전트를 구동할 모델 제공업체——로컬 또는 클라우드——를 직접 선택합니다.',
          },
          {
            q: 'BYOLLM은 무슨 의미인가요?',
            a: 'BYOLLM은 "직접 LLM 가져오기(Bring Your Own LLM)"의 약자입니다. 하나의 모델 공급업체에 고정된 IDE 대신, Bodega One Code는 내장 제공업체 사전 설정을 통해 Ollama나 llama.cpp 같은 로컬 런타임, 또는 OpenAI나 Anthropic 같은 클라우드 API 등 원하는 제공업체에 연결할 수 있습니다.',
          },
          {
            q: 'Bodega One Code는 어떤 LLM 제공업체를 지원하나요?',
            a: 'Bodega One Code에는 로컬 추론을 위한 Ollama, LM Studio, llama.cpp, vLLM, LocalAI, KoboldCpp, GPT4All, MLX, Jan과 클라우드 API를 위한 OpenAI, Anthropic, Groq, Together AI, OpenRouter 등 10개 이상의 제공업체 사전 설정이 포함되어 있습니다. Bodega One Code에 따르면 앱을 재시작하지 않고도 이들 사이를 전환할 수 있습니다.',
          },
          {
            q: 'Bodega One Code는 무료인가요?',
            a: '네, 오픈 베타 기간에는 무료입니다. 제조사는 개인·상업 용도 모두 무료이며 라이선스 키, 등급, 기기 제한이 없다고 밝힙니다. 올해 후반으로 예고한 정식 출시 후에도 같은지는 말하지 않습니다. 클라우드 모델 비용은 제공업체에 직접 지불합니다.',
          },
          {
            q: 'Bodega One Code는 오픈소스인가요?',
            a: '아니요. 비공개 저장소에서 개발됩니다. 릴리스 저장소 README는 배포 후 Business Source License를 언급하고 Quality Enforcement Layer와 에이전트 오케스트레이션은 독점으로 둔다고 하며, 변경 내역은 소스 라이선스를 결정 중이라고 밝힙니다. 오픈소스를 원하면 Cline이나 Aider를 보십시오.',
          },
          {
            q: 'Bodega One Code는 어떤 에디터를 사용하나요?',
            a: 'Bodega One Code는 Visual Studio Code와 같은 오픈소스 컴포넌트인 Monaco를 기반으로 하며 Tab 자동완성, Git 연동, 에이전트용 34개 이상의 내장 도구를 제공합니다.',
          },
          {
            q: '5단계 검증 루프란 무엇인가요?',
            a: 'Bodega One Code가 에이전트의 모든 변경 사항 이후 실행된다고 설명하는 품질 검사 과정으로, 변경 사항이 완료로 표시되기 전에 문법 검사, 타입 검사, 테스트를 포함합니다. 이는 자사의 Quality Enforcement Layer에 대한 제조사 자체 설명이며, PromptQuorum은 그 정확도를 독립적으로 검증하지 않았습니다.',
          },
          {
            q: 'Bodega One Code의 에어갭 모드란 무엇인가요?',
            a: '에어갭 모드는 제조사에 따르면 27개 네트워크 경로(beta.55)를 점검해 외부 연결을 차단하는 설정입니다. 운영체제 방화벽 규칙을 만들지 않으며 PromptQuorum은 테스트하지 않았으므로, 데이터가 기기를 벗어나면 안 된다면 직접 확인하십시오.',
          },
          {
            q: 'Bodega One Code는 Continue.dev, Cline, Aider와 비교해 어떤가요?',
            a: 'Cline은 VS Code용 오픈소스 에이전트 확장이며 명령줄 버전도 있습니다. Continue.dev는 오픈소스 확장이지만 저장소가 더 이상 적극적으로 유지보수되지 않습니다. Aider는 오픈소스 터미널 도구입니다. Bodega One Code는 편집기, 채팅, 에이전트를 묶은 독립형 비공개 소스 앱입니다.',
          },
          {
            q: 'Bodega One Code를 완전히 오프라인으로 사용할 수 있나요?',
            a: '네. 로컬 모델(Ollama, LM Studio, llama.cpp, vLLM, Jan 등)을 사용하고 에어갭 모드를 켜면 됩니다. 제조사는 27개 계층(beta.55)으로 앱의 외부 연결을 차단한다고 설명합니다. 클라우드 모델은 인터넷이 필요하며 에어갭 모드에서는 거부됩니다.',
          },
          {
            q: 'Bodega One Code는 MCP를 지원합니까?',
            a: '네. 제조사 문서에 따르면 연결한 MCP(Model Context Protocol) 서버의 도구가 내장 도구와 함께 등록되며, 에어갭 모드에서는 원격 또는 네트워크가 필요한 MCP 서버가 거부됩니다.',
          },
          {
            q: 'Bodega One Code는 어떤 시스템에서 실행됩니까?',
            a: '[다운로드 페이지](https://bodegaone.ai/download)는 Windows 10 이상(64비트), macOS 12 이상(Apple Silicon 및 Intel), Linux(AppImage 또는 .deb)를 안내합니다. 최소 RAM은 8 GB, 중간 크기 로컬 모델로 에이전트를 원활히 쓰려면 16–32 GB, 여유 디스크는 10 GB입니다.',
          },
          {
            q: 'Bodega One Code는 원격 측정 데이터를 보내거나 계정이 필요합니까?',
            a: '제조사 문서에 따르면 사용 분석과 충돌 보고가 없습니다. 베타 빌드는 활성화 화면에서 이메일 주소를 요청해 베타 메일링 목록에 추가하며, 에어갭 모드에서는 비활성화됩니다. 클라우드 모델을 쓰면 프롬프트와 코드 맥락이 해당 제공업체로 전송됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          '편집기, AI 채팅, 자율 에이전트를 하나의 로컬 앱에 담고 모델 제공업체는 개발자가 고르게 한다는 Bodega One Code의 방향은 확장 기능을 조합하고 싶지 않은 개발자에게 맞습니다. 주요 로컬 런타임과 클라우드 API를 지원하고 MCP 서버로 도구를 늘릴 수 있으며, 오픈 베타에서는 상업 용도까지 무료입니다. 검증 루프와 27계층 에어갭 모드는 PromptQuorum이 테스트하지 않은 제조사 설명이고, 소스는 비공개이며 정식 출시 후 조건은 알려지지 않았습니다. 이를 받아들일 수 있다면 베타를 써 보고, 오픈소스가 필요하거나 VS Code를 유지하려면 Cline이나 Aider가 낫습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Bodega One Code 공식 사이트](https://bodegaone.ai) — 제품 개요, BYOLLM 제공업체 목록, 가격 및 라이선스 조건.',
          '[Bodega One Code(www)](https://www.bodegaone.ai) — 미러 제품 사이트.',
          '[GitHub의 Bodega One Code 릴리스](https://github.com/BodegaoneAI/bodegaone-releases) — 릴리스 노트 및 빌드 이력.',
          'Bodega One Code [가격](https://bodegaone.ai/pricing) 및 [다운로드](https://bodegaone.ai/download) 페이지 — 베타 조건, 플랫폼, 시스템 요구 사항.',
          '[문서](https://bodegaone.ai/docs), [에어갭 페이지](https://bodegaone.ai/air-gap), [변경 내역](https://bodegaone.ai/changelog) — 도구, 검증, 에어갭 모드, 릴리스 기록.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[Continue.dev vs. Cline vs. Aider](/ko/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 기존 에디터를 대체하지 않고 확장하는 세 가지 오픈소스 로컬 코딩 도구.',
          '[2026년 최고의 로컬 코딩 모델](/ko/power-local-llm/best-local-coding-models-2026) — 모델 계층: Bodega One Code 같은 BYOLLM 도구에 연결할 오픈 웨이트 모델.',
          '[2026년 MCP를 활용한 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp) — Bodega One Code의 내장 도구 목록을 개방형 MCP 기반 도구 생태계와 비교하고 싶은 독자를 위한 자료.',
          '[GitHub Copilot을 로컬 LLM으로 대체하기](/ko/power-local-llm/replace-github-copilot-with-local-llm) — AI 코딩 지원을 로컬 또는 자체 호스팅 모델로 옮기는 것에 대한 더 넓은 맥락.',
          '[Power Local LLM 허브](/ko/power-local-llm) — 전체 가이드 라이브러리.',
        ],
      },
    },
  },
}
