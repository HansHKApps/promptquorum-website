// Strata Review: A 125B-Parameter Open Model on a Gaming PC
// Slug: strata-review
// Companion to: ollama-review, llama-cpp-explained, koboldcpp-review, lucebox-review
// Sources: the Niko1221/Strata GitHub repository (README, docs/SAFETY.md, docs/MAC.md, docs/HOW_IT_WORKS.md), its v0.2.42
// release page and asset list; facts re-checked 2026-12-24 — no hands-on testing.
// No separate product website exists (GitHub homepage field and profile link are empty; a web search found none), so there is no
// Website row. Prices: the app is free and the project lists no other prices, so non-EN blocks carry no currency figures.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://github.com/Niko1221/Strata",
    nugget: {"angle":"the chat agent reads files without asking","fact":"The safety notes say that in Manual mode reading files and look-only commands do not ask, and the chat folder does not confine the agent.","sourceUrl":"https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md","readDate":"2026-12-24"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-04-23',
    theme: 'Overview & Reference',
    heroImage: '/images/strata-review-hero-en.webp',
    title: 'Strata Review: A 125B-Parameter Open Model on a Gaming PC',
    seoTitle: "Strata Review: Check Before You Install",
    intro:
      "Strata is an MIT-licensed engine, desktop app and Terminal tool that runs large open models on your own computer by sharing the work between graphics memory, RAM and the SSD. This review reflects the project’s README, install, model and safety guides and the v0.2.42 release, as checked on 24 December 2026.",
    metaDescription:
      "Strata’s Windows installer is unsigned, and its chat agent reads files without asking. What to check first, memory needs by model and alternatives.",
    twitterDescription:
      "Strata’s Windows installer is unsigned, and its chat agent reads files without asking. What to check first, memory needs by model and alternatives.",
    audience:
      'People with a gaming PC or a high-memory Mac who want to know what Strata needs, what it costs, how it installs and which of its speed and privacy claims the sources leave unconfirmed.',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Strata review',
    targetKeywords: [
      'strata review',
      'run 125b model on gaming pc',
      'qwen3.8-flash-next local',
      'strata inference engine',
      'local openai compatible api',
      'strata vs ollama',
    ],
    current_hardware_mentioned: ['NVIDIA RTX GPU', 'AMD Radeon GPU', 'Intel Arc GPU', 'Mac with Apple Silicon', 'Ryzen AI Max'],
    leadAnswerBlock:
      "**Strata (version 0.2.42, released 24 December 2026) is a free, MIT-licensed app and Terminal tool that runs large open models on your own computer and serves them to other programs through a local API.** Every speed, quality and privacy statement in this review comes from the project; PromptQuorum has not installed or tested it.",
    quickAnswerTop: {
      en: {
        question: 'What do I need to run Strata?',
        answer:
          "A supported graphics card or an Apple Silicon Mac with macOS 15 or newer. Memory and disk needs depend on the model you choose. The app itself costs nothing.",
        bullets: [
  "Supports NVIDIA, AMD, Intel Arc, Apple Silicon and DGX Spark systems, with limits per platform.",
  "Offers OpenAI-compatible and Anthropic-compatible APIs for tools such as Claude Code, Codex CLI and OpenCode.",
  "Lists several model families, from small packs to very large ones.",
  "Installs with one app file per system or a one-line Terminal command.",
],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' }, { label: "Before You Install Strata", anchor: 'before-you-install' },
      { label: 'What Is Strata?', anchor: 'what-is-strata' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'What You Need', anchor: 'requirements' },
      { label: 'Pricing', anchor: 'pricing' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Model Sizes by Memory', anchor: 'model-sizes' },
      { label: "Speed: Community Reports", anchor: 'speed' },
      { label: 'Privacy and Network Use', anchor: 'privacy' },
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
          {
            type: 'one-sentence',
            text: "Strata is an MIT-licensed engine and desktop app that runs large open models on your own computer.",
          },
          {
            type: 'plain-terms',
            text: 'It spreads the model across your graphics card, RAM and SSD, then answers in a chat window or through a local API that other tools can call.',
          },
        ],
        items: [
          "Maintenance: the repository was created on 24 September 2026 and version 0.2.42 was released on 24 December 2026, so it is very active but only three months old.",
          'License: MIT for Strata itself; each model file carries its own licence.',
          'Cost: free, with no account; support is voluntary.',
          'Installers: the Windows installer is not code-signed yet, per the README.',
          "Basis: the README, project guides and release page, read on 24 December 2026, with no hands-on testing.",
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, tested or benchmarked Strata. Speed, quality and privacy statements below are the project\'s own.',
          },
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Before You Install Strata","content":"**Strata’s chats run through an agent that works with your files, so read its permission modes before the first chat.**","items":["What a quick install does not show: per the [safety notes](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md), the default Manual mode reads files and runs look-only commands without asking, and the chat folder does not confine the agent.","Known limit: the [install guide](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) says macOS 15 reads prompts much more slowly on the Qwen engine, and Intel Arc has no desktop installer.","Be careful: the Windows installer is not code-signed, saved API keys for outside services are not encrypted, and the notes say there has been no outside security audit.","Alternatives: [Ollama](/power-local-llm/ollama-review), [KoboldCpp](/power-local-llm/koboldcpp-review) or [llama.cpp](/power-local-llm/llama-cpp-explained)."],"note":"Read on 24 December 2026; PromptQuorum has not installed or tested Strata."},
      overview: {
        id: 'what-is-strata',
        title: 'What Is Strata?',
        content: [
  "**Strata is an inference engine, a desktop app and a Terminal client for running large open models locally.** It is published under the GitHub account Niko1221 and lists several model families, among them Qwen, DeepSeek, Mistral and Meta models.",
  "Per the README, one model pack places its parts on the graphics card, in RAM or on the SSD as needed, so a model can be larger than the graphics memory. The project explains the method in [How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md), and the code lives at [Niko1221/Strata](https://github.com/Niko1221/Strata).",
  "**The 125B model in the title is Qwen3.8-Flash-Next.** [Qwen’s model card](https://huggingface.co/Qwen/Qwen3.8-Flash-Next) gives 125B parameters with 6B active per token. The [model guide](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) lists 37.6 to 54.8 GB of RAM plus graphics memory for the four original packs (Q2_0 to IQ3_S), before what the operating system needs.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
  "**Strata is downloaded from the Releases page on GitHub, with one app installer per operating system.**",
],
        columns: ['System and card', 'Download'],
        rows: [
  { "System and card": "Windows (x64)", Download: "[Strata-0.2.42-windows-x64-setup.exe](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-windows-x64-setup.exe)" },
  { "System and card": "Linux (x86-64)", Download: "[Strata-0.2.42-linux-x86_64.AppImage](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-linux-x86_64.AppImage)" },
  { "System and card": "Mac, Apple Silicon (macOS 15+)", Download: "[Strata-0.2.42-macos-arm64.dmg](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-macos-arm64.dmg)" },
  { "System and card": "Terminal, Linux and Mac", Download: "[install.sh](https://github.com/Niko1221/Strata/releases/latest/download/install.sh) (one line from the README)" },
  { "System and card": "Terminal, Windows", Download: "[install.ps1](https://github.com/Niko1221/Strata/releases/latest/download/install.ps1) (one line from the README)" },
  { "System and card": "Source code", Download: "[github.com/Niko1221/Strata](https://github.com/Niko1221/Strata)" },
  { "System and card": "Safety and privacy notes", Download: "[docs/SAFETY.md](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)" },
],
        note: "Version reviewed: 0.2.42, published on 24 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. On Windows and Linux the app downloads the engine for your graphics card on first start. The Windows installer is not code-signed, so Windows shows \"Windows protected your PC\".",
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
  "**Strata needs a supported graphics card or Apple Silicon Mac, and memory and disk space that depend on the model.** x86-64 processors also need AVX2, FMA and F16C for the prebuilt engines.",
],
        columns: ['Computer', 'Support per the README'],
        rows: [
  { Computer: "NVIDIA", "Support per the README": "GeForce RTX 20 to 50 series; GTX 10, Tesla P40 and V100 have their own guides" },
  { Computer: "AMD", "Support per the README": "Radeon RX 6700 to 6900, RX 7600 to 7900, RX 9060 and 9070, AI PRO R9700" },
  { Computer: "Intel", "Support per the README": "Arc B-Series and Arc Pro B70; the install guide says Linux and Terminal only" },
  { Computer: "Apple Silicon", "Support per the README": "M1 or newer, macOS 15 or newer; Intel Macs cannot run it" },
  { Computer: "Ryzen AI Max (Strix Halo)", "Support per the README": "Windows and Linux; unified memory counts once" },
  { Computer: "NVIDIA DGX Spark", "Support per the README": "Linux ARM64, Terminal only (no desktop app)" },
],
        note: "Support differs by model and platform; check the project’s guide for your card before downloading a large model.",
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing',
        content: [
          '**Strata is free: the README states an MIT license, and no account needed.**',
        ],
        columns: ['Item', 'Cost (USD)'],
        rows: [
          { 'Item': 'App, Terminal and engine', 'Cost (USD)': '$0 (MIT license)' },
          { 'Item': 'Model files', 'Cost (USD)': 'No price listed; own licences apply' },
          { 'Item': 'Support the project', 'Cost (USD)': 'Optional, via [Buy Me a Coffee](https://buymeacoffee.com/strataengine)' },
        ],
        note: "Read from the README on 24 December 2026. The model download is the real cost in disk space and time; its size depends on the model, from about 10 GB to more than 100 GB.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
  "**The steps follow the project’s install guide; PromptQuorum has not run them.**",
],
        numberedItems: [
          {
            title: 'Compare your PC with the requirements',
            whyItMatters: 'Check your graphics card against the table above, and memory and disk space against the model you want.',
          },
          {
            title: 'Download the installer for your system and card',
            whyItMatters: 'Pick the matching file from the Get It table. Terminal users can run the one-line script instead and then start Strata with `strata launch`.',
          },
          {
            title: 'Install and let the app read your PC',
            whyItMatters: "On Windows and Linux the app first offers the engine for your graphics card; then choose a model and its storage folder and let it download.",
          },
          {
            title: 'Wait through the first load',
            whyItMatters: "The install guide says the first launch can take time to check and prepare large model files; there is no fixed startup time.",
          },
          {
            title: 'Chat, or connect your other tools',
            whyItMatters: 'Use the app\'s Chat page, or run `strata connect` to print settings for OpenCode, Codex CLI, Claude Code and others.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the README or the project\'s docs.**',
        ],
        items: [
  "**Local API.** OpenAI-compatible and Anthropic-compatible APIs; `strata connect` shows setup steps for your coding tool.",
  "**Pictures.** Several listed models have a vision add-on for reading images.",
  "**Chat app.** Chats run through an agent that can read files, run commands and search the web; in Manual mode, the default, changes need your approval.",
  "**Several cards.** The project documents [multi-GPU setups](https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md).",
  "**Terminal.** `strata launch` asks for model, context, storage folder and access; `--plan` shows what is missing before a download.",
],
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Model Sizes by Memory',
        content: [
  "**The model decides how much memory you need.** These are the README’s own figures, not our measurements.",
],
        columns: [
  "Model",
  "Memory per the project",
],
        rows: [
  { Model: "Qwen4-35B-A3B", "Memory per the project": "Starts on a 6 GB card or a 16 GB Mac; packs 11.49 to 28.08 GB" },
  { Model: "Mistral 5 NemoChonk Nano", "Memory per the project": "Starts on an 8 GB card; packs 35.53 or 47.22 GiB" },
  { Model: "Meta Muse-Glimmer 1.5 30B", "Memory per the project": "Fits 11 to 32 GB cards; smaller cards use RAM too" },
  { Model: "DeepSeek-V4.1-Flash", "Memory per the project": "12 GB cards or larger; packs from 96.71 GiB" },
  { Model: "Qwen3.8-Flash-Next", "Memory per the project": "37.6 to 54.8 GB of RAM plus VRAM (ISTA-DASLab sizes)" },
  { Model: "Tencent Hy4-Flash", "Memory per the project": "64 to 128 GB of RAM plus an 8 to 16 GB card" },
  { Model: "Ling 3.2 Air", "Memory per the project": "96 GB of RAM or more, or 128 GB unified memory" },
  { Model: "Inkling 2 Mini", "Memory per the project": "A 4 GB card is enough to start; packs about 10 to 19 GB" },
],
        note: "Card sizes are the README’s \"starts on\" or \"fits\" figures; more memory runs faster. Qwen3.8-Flash-Next figures come from the [model guide](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md), which also lists a coding variant for about 32 GB of RAM with a suitable card.",
      },
      speed: {
        id: 'speed',
        title: "Speed: Community Reports",
        content: [
  "**The README no longer prints speed tables, so these are two user reports from the project’s [community benchmarks](https://github.com/Niko1221/Strata/blob/main/docs/COMMUNITY_BENCHMARKS.md), not our measurements.** Both run Qwen3.8-Flash-Next. A Radeon VII 16 GB reported 24.7 tokens per second of output at an 8,192-token context (4 December 2026). An RX 9070 XT 16 GB with 31.6 GB RAM, reading model parts from a SATA SSD, reported 80 to 133 tokens per second with a smaller Gyro-S pack, and 119 seconds to the first token on a 120K-token prompt (6 December 2026).",
],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**Strata\'s safety notes say chats, prompts, files, pictures and models stay on your PC, that there is no telemetry and no account, and that starting or running a model never downloads anything.** They add that, once a model is downloaded, Strata runs without internet, and that the server listens on your PC only unless you give other devices access with an API key.',
          'Per the same notes, the internet is used only when you ask: model, engine and app-update downloads from Hugging Face and GitHub Releases, the agent\'s web search (DuckDuckGo, with Bing as the second source) and web pages, outside model services you add, and a Cloudflare tunnel if you switch it on. Web search sends the search words off your PC.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The notes say they come from reading the code of this version, but they are the maintainer\'s statements. PromptQuorum has not audited the code or the network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          "**Owners of a recent gaming PC or a high-memory Mac** who want large open models without renting a server.",
          '**Developers who use Claude Code, Codex CLI or OpenCode** and want a local OpenAI- or Anthropic-style endpoint.',
          '**People who want chats kept on their own machine,** per the project\'s safety notes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on quality and speed.** PromptQuorum did not run Strata, so answer quality, the speed figures and the claim of matching the full model are the project\'s.',
          '**Privacy and download checks.** The no-telemetry, offline and signed-update statements were not checked against the code or network traffic.',
          "**Maturity.** The repository dates from 24 September 2026 and showed 1,766 open issues on 26 December 2026 (pull requests not counted); support differs between NVIDIA, AMD, Intel Arc and Mac.",
          "**Model choice.** The README lists its own set of model families and packs; check that the model you want is on it.",
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[Ollama](/power-local-llm/ollama-review)', 'Platforms': 'Windows, macOS, Linux', 'Price / license': 'Free / MIT', 'Key difference': "One-command install and a broad general model library" },
          { 'App': '[llama.cpp](/power-local-llm/llama-cpp-explained)', 'Platforms': 'Windows, macOS, Linux', 'Price / license': 'Free / MIT', 'Key difference': "General C++ engine behind many tools; Strata uses its model-preparation scripts" },
          { 'App': '[KoboldCpp](/power-local-llm/koboldcpp-review)', 'Platforms': 'Windows, Linux, macOS', 'Price / license': 'Free / AGPL 3.0', 'Key difference': 'Lightweight llama.cpp wrapper with a built-in web UI' },
          { 'App': '[Lucebox](/power-local-llm/lucebox-review)', 'Platforms': 'Linux', 'Price / license': 'Free / Apache-2.0', 'Key difference': 'Hand-tuned kernels and speculative decoding for specific consumer GPUs' },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Strata work without a graphics card?',
            a: "The install guide lists a supported graphics card or an Apple Silicon Mac; it describes no CPU-only setup.",
          },
          {
            q: 'Can I use Strata with Claude Code?',
            a: "Per the README, yes, through the Anthropic-compatible API; `strata connect` shows the setup. The answers come from the local model you loaded, not from a Claude model.",
          },
          {
            q: 'Can I reach it from my phone or another PC?',
            a: "The safety notes say the server listens on your PC only by default; if you pick wider access in `strata launch`, it creates an API key.",
          },
          {
            q: 'Is the Windows installer safe to run?',
            a: "The project says the Windows installer is not code-signed yet. Its one-line install checks a SHA-256 hash that comes from the same release. PromptQuorum has not verified either.",
          },
          { q: "What is the latest version of Strata?", a: "The latest release on GitHub is [v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42), published on 24 December 2026. Checked on 24 December 2026." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          "Strata is a free, MIT-licensed app and Terminal tool that, per its README, makes large open models usable on your own computer and exposes them through OpenAI- and Anthropic-compatible APIs. It is updated very often and lists several model families. Against that, every speed, quality and privacy statement comes from the project, the repository is three months old, the Windows installer is not code-signed and support differs by graphics card. It suits people willing to follow a fast-changing project; readers who want a longer track record can compare [Ollama](/power-local-llm/ollama-review) or [llama.cpp](/power-local-llm/llama-cpp-explained).",
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
  "[Strata on GitHub](https://github.com/Niko1221/Strata) — README, MIT license, models and supported hardware, checked 24 December 2026.",
  "[Strata v0.2.42 release](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — release date and installer files.",
  "[Install guide](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) and [model guide](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) — requirements and memory figures.",
  "[Safety notes](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md) and [Mac guide](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md) — data handling, agent permissions and Mac limits.",
],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)",
          "[Basalt Review: Local AI Engine for Nvidia Blackwell](/power-local-llm/basalt-review)",
          '[Ollama Review](/power-local-llm/ollama-review) — a one-command local runtime with a large model library.',
          '[llama.cpp Explained](/power-local-llm/llama-cpp-explained) — the C++ inference engine behind many local tools.',
          '[KoboldCpp Review](/power-local-llm/koboldcpp-review) — a single-file llama.cpp wrapper with a built-in web UI.',
          '[Lucebox Review](/power-local-llm/lucebox-review) — hand-tuned local inference for specific consumer GPUs.',
          '[Local LLM Run & Serve Compared](/power-local-llm/local-llm-run-serve-compared) — the category comparison for runtimes and servers.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Strata Review: A 125B-Parameter Open Model on a Gaming PC',
      description:
        "Strata review: a free, MIT-licensed engine and app for running large open models locally. Requirements, installers, local API and what the sources leave unconfirmed.",
      url: 'https://promptquorum.com/power-local-llm/strata-review',
      inLanguage: 'en',
      datePublished: '2026-10-23',
      dateModified: "2026-12-24",
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'People evaluating a local inference engine for running a very large open model on a gaming PC' },
      about: [
        { '@type': 'Thing', name: 'Strata' },
        { '@type': 'Thing', name: 'Local LLM inference' },
        { '@type': 'Thing', name: 'Qwen3.8-Flash-Next' },
        { '@type': 'Thing', name: 'OpenAI-compatible API' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://promptquorum.com/power-local-llm/strata-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Strata Review', item: 'https://promptquorum.com/power-local-llm/strata-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-04-23',
    theme: 'Overview & Reference',
    heroImage: '/images/strata-review-hero-de.webp',
    title: 'Strata-Rezension: Ein Open-Modell mit 125B Parametern auf dem Gaming-PC',
    seoTitle: "Strata-Test: Vor der Installation prüfen",
    intro:
      "Strata ist eine unter MIT lizenzierte Engine, Desktop-App und Terminal-Anwendung, die große offene Modelle auf dem eigenen Rechner ausführt, indem sie die Arbeit auf Grafikspeicher, RAM und SSD verteilt. Dieser Test gibt README, Installations-, Modell- und Sicherheitsanleitung des Projekts sowie das Release v0.2.42 wieder, Stand 24. Dezember 2026.",
    metaDescription:
      "Der Windows-Installer von Strata ist unsigniert, und der Chat-Agent liest Dateien ohne Rückfrage. Was vorab zu prüfen ist, Speicherbedarf, Alternativen.",
    twitterDescription:
      "Der Windows-Installer von Strata ist unsigniert, und der Chat-Agent liest Dateien ohne Rückfrage. Was vorab zu prüfen ist, Speicherbedarf, Alternativen.",
    audience:
      'Menschen mit einem Gaming-PC oder einem Mac mit viel Speicher, die wissen möchten, was Strata benötigt, was es kostet, wie es sich installiert und welche Geschwindigkeits- und Datenschutzangaben die Quellen unbestätigt lassen.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Strata Rezension',
    targetKeywords: [
      'strata rezension',
      '125b modell auf gaming pc ausführen',
      'qwen3.8-flash-next lokal',
      'strata inferenz engine',
      'lokale openai kompatible api',
      'strata vs ollama',
    ],
    current_hardware_mentioned: ['NVIDIA RTX GPU', 'AMD Radeon GPU', 'Intel Arc GPU', 'Mac with Apple Silicon', 'Ryzen AI Max'],
    leadAnswerBlock:
      "**Strata (Version 0.2.42, veröffentlicht am 24. Dezember 2026) ist eine kostenlose App und Terminal-Anwendung unter MIT-Lizenz, die große offene Modelle auf dem eigenen Rechner ausführt und sie anderen Programmen über eine lokale API bereitstellt.** Alle Angaben zu Geschwindigkeit, Qualität und Datenschutz stammen vom Projekt; PromptQuorum hat Strata nicht installiert oder getestet.",
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich, um Strata auszuführen?',
        answer:
          "Eine unterstützte Grafikkarte oder einen Mac mit Apple Silicon und macOS 15 oder neuer. Speicher- und Plattenbedarf hängen vom gewählten Modell ab. Die App selbst kostet nichts.",
        bullets: [
  "Unterstützt Systeme mit NVIDIA, AMD, Intel Arc, Apple Silicon und DGX Spark, mit Einschränkungen je Plattform.",
  "Bietet OpenAI- und Anthropic-kompatible APIs für Werkzeuge wie Claude Code, Codex CLI und OpenCode.",
  "Listet mehrere Modellfamilien, von kleinen Paketen bis zu sehr großen.",
  "Installiert sich mit einer App-Datei pro System oder einem einzeiligen Terminal-Befehl.",
],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' }, { label: "Bevor Sie Strata installieren", anchor: 'before-you-install' },
      { label: 'Was ist Strata?', anchor: 'what-is-strata' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Das brauchen Sie', anchor: 'requirements' },
      { label: 'Preise', anchor: 'pricing' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Modellgrößen nach Speicher', anchor: 'model-sizes' },
      { label: "Geschwindigkeit: Berichte der Community", anchor: 'speed' },
      { label: 'Datenschutz und Netzwerknutzung', anchor: 'privacy' },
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
          {
            type: 'one-sentence',
            text: "Strata ist eine Engine und Desktop-App unter MIT-Lizenz, die große offene Modelle auf dem eigenen Rechner ausführt.",
          },
          {
            type: 'plain-terms',
            text: 'Sie verteilt das Modell auf Grafikkarte, RAM und SSD und antwortet in einem Chatfenster oder über eine lokale API, die andere Werkzeuge aufrufen können.',
          },
        ],
        items: [
          "Pflege: Das Repository wurde am 24. September 2026 angelegt, und Version 0.2.42 erschien am 24. Dezember 2026; das Projekt ist also sehr aktiv, aber erst drei Monate alt.",
          'Lizenz: MIT für Strata selbst; jede Modelldatei trägt ihre eigene Lizenz.',
          'Kosten: kostenlos und ohne Konto; Unterstützung ist freiwillig.',
          'Installer: Der Windows-Installer ist laut README noch nicht code-signiert.',
          "Grundlage: README, Projektanleitungen und Release-Seite, gelesen am 24. Dezember 2026, ohne eigenen Praxistest.",
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Strata weder installiert noch getestet oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz unten sind die des Projekts.',
          },
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Bevor Sie Strata installieren","content":"**Die Chats in Strata laufen über einen Agenten, der mit Ihren Dateien arbeitet. Lesen Sie daher vor dem ersten Chat die Berechtigungsmodi.**","items":["Was die schnelle Installation nicht zeigt: Laut den [Sicherheitshinweisen](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md) liest der Standardmodus Manual Dateien und führt reine Lesebefehle ohne Rückfrage aus; der Chat-Ordner begrenzt den Agenten nicht.","Bekannte Grenze: Laut [Installationsanleitung](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) liest die Qwen-Engine Prompts unter macOS 15 deutlich langsamer, und für Intel Arc gibt es keinen Desktop-Installer.","Vorsicht: Der Windows-Installer ist nicht code-signiert, gespeicherte API-Schlüssel für externe Dienste sind nicht verschlüsselt, und laut den Hinweisen gab es noch kein externes Sicherheitsaudit.","Alternativen: [Ollama](/de/power-local-llm/ollama-review), [KoboldCpp](/de/power-local-llm/koboldcpp-review) oder [llama.cpp](/de/power-local-llm/llama-cpp-explained)."],"note":"Gelesen am 24. Dezember 2026; PromptQuorum hat Strata nicht installiert oder getestet."},
      overview: {
        id: 'what-is-strata',
        title: 'Was ist Strata?',
        content: [
  "**Strata ist eine Inferenz-Engine, eine Desktop-App und ein Terminal-Client, um große offene Modelle lokal auszuführen.** Veröffentlicht wird es unter dem GitHub-Konto Niko1221; es listet mehrere Modellfamilien, darunter Modelle von Qwen, DeepSeek, Mistral und Meta.",
  "Laut README verteilt ein Modellpaket seine Teile je nach Bedarf auf Grafikkarte, RAM oder SSD, sodass ein Modell größer sein kann als der Grafikspeicher. Das Projekt erklärt das Verfahren unter [How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md); der Code liegt bei [Niko1221/Strata](https://github.com/Niko1221/Strata).",
  "**Das 125B-Modell aus dem Titel ist Qwen3.8-Flash-Next.** Laut [Modellkarte von Qwen](https://huggingface.co/Qwen/Qwen3.8-Flash-Next) hat es 125 Milliarden Parameter, davon 6 Milliarden je Token aktiv. Die [Modellanleitung](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) nennt für die vier Originalpakete (Q2_0 bis IQ3_S) 37,6 bis 54,8 GB RAM plus Grafikspeicher, zusätzlich zum Bedarf des Betriebssystems.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
  "**Strata wird von der Releases-Seite auf GitHub heruntergeladen, mit einem App-Installer pro Betriebssystem.**",
],
        columns: ['System und Karte', 'Download'],
        rows: [
  { "System und Karte": "Windows (x64)", Download: "[Strata-0.2.42-windows-x64-setup.exe](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-windows-x64-setup.exe)" },
  { "System und Karte": "Linux (x86-64)", Download: "[Strata-0.2.42-linux-x86_64.AppImage](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-linux-x86_64.AppImage)" },
  { "System und Karte": "Mac, Apple Silicon (macOS 15+)", Download: "[Strata-0.2.42-macos-arm64.dmg](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-macos-arm64.dmg)" },
  { "System und Karte": "Terminal, Linux und Mac", Download: "[install.sh](https://github.com/Niko1221/Strata/releases/latest/download/install.sh) (eine Zeile aus der README)" },
  { "System und Karte": "Terminal, Windows", Download: "[install.ps1](https://github.com/Niko1221/Strata/releases/latest/download/install.ps1) (eine Zeile aus der README)" },
  { "System und Karte": "Quellcode", Download: "[github.com/Niko1221/Strata](https://github.com/Niko1221/Strata)" },
  { "System und Karte": "Sicherheits- und Datenschutzhinweise", Download: "[docs/SAFETY.md](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)" },
],
        note: "Geprüfte Version: 0.2.42, laut GitHub-Release-Seite am 24. Dezember 2026 veröffentlicht; das ist das neueste Upstream-Update zum Zeitpunkt der Prüfung. Unter Windows und Linux lädt die App beim ersten Start die Engine für Ihre Grafikkarte herunter. Der Windows-Installer ist nicht code-signiert, daher zeigt Windows \"Windows protected your PC\".",
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
  "**Strata braucht eine unterstützte Grafikkarte oder einen Mac mit Apple Silicon sowie Speicher und Plattenplatz, die vom Modell abhängen.** x86-64-Prozessoren benötigen für die fertigen Engines außerdem AVX2, FMA und F16C.",
],
        columns: ['Rechner', 'Unterstützung laut README'],
        rows: [
  { Rechner: "NVIDIA", "Unterstützung laut README": "GeForce RTX 20 bis 50; für GTX 10, Tesla P40 und V100 gibt es eigene Anleitungen" },
  { Rechner: "AMD", "Unterstützung laut README": "Radeon RX 6700 bis 6900, RX 7600 bis 7900, RX 9060 und 9070, AI PRO R9700" },
  { Rechner: "Intel", "Unterstützung laut README": "Arc B-Serie und Arc Pro B70; laut Installationsanleitung nur Linux und Terminal" },
  { Rechner: "Apple Silicon", "Unterstützung laut README": "M1 oder neuer, macOS 15 oder neuer; Intel-Macs können es nicht ausführen" },
  { Rechner: "Ryzen AI Max (Strix Halo)", "Unterstützung laut README": "Windows und Linux; einheitlicher Speicher zählt nur einmal" },
  { Rechner: "NVIDIA DGX Spark", "Unterstützung laut README": "Linux ARM64, nur Terminal (keine Desktop-App)" },
],
        note: "Die Unterstützung unterscheidet sich je nach Modell und Plattform; prüfen Sie die Projektanleitung für Ihre Karte, bevor Sie ein großes Modell laden.",
      },
      pricing: {
        id: 'pricing',
        title: 'Preise',
        content: [
          '**Strata ist kostenlos: Die README nennt eine MIT-Lizenz, kein Konto erforderlich.**',
        ],
        columns: ['Posten', 'Kosten (USD)'],
        rows: [
          { 'Posten': 'App, Terminal und Engine', 'Kosten (USD)': '$0 (MIT-Lizenz)' },
          { 'Posten': 'Modelldateien', 'Kosten (USD)': 'Kein Preis genannt; eigene Lizenzen gelten' },
          { 'Posten': 'Das Projekt unterstützen', 'Kosten (USD)': 'Optional, über [Buy Me a Coffee](https://buymeacoffee.com/strataengine)' },
        ],
        note: "Aus der README gelesen am 24. Dezember 2026. Die eigentlichen Kosten sind Speicherplatz und Zeit für den Modell-Download; die Größe hängt vom Modell ab, von etwa 10 GB bis über 100 GB. Preise in US-Dollar; die Preise in Deutschland können abweichen.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
  "**Die Schritte folgen der Installationsanleitung des Projekts; PromptQuorum hat sie nicht ausgeführt.**",
],
        numberedItems: [
          {
            title: 'Den PC mit den Anforderungen abgleichen',
            whyItMatters: 'Prüfen Sie die Grafikkarte anhand der Tabelle oben sowie Speicher und Plattenplatz anhand des gewünschten Modells.',
          },
          {
            title: 'Den Installer für System und Karte herunterladen',
            whyItMatters: 'Wählen Sie die passende Datei aus der Tabelle „Bezugsquelle“. Terminal-Nutzer können stattdessen das einzeilige Skript ausführen und Strata danach mit `strata launch` starten.',
          },
          {
            title: 'Installieren und die App den PC auslesen lassen',
            whyItMatters: "Unter Windows und Linux bietet die App zuerst die Engine für Ihre Grafikkarte an; danach wählen Sie Modell und Speicherordner und lassen das Modell herunterladen.",
          },
          {
            title: 'Das erste Laden abwarten',
            whyItMatters: "Laut Installationsanleitung kann der erste Start dauern, weil große Modelldateien geprüft und vorbereitet werden; eine feste Startzeit gibt es nicht.",
          },
          {
            title: 'Chatten oder die anderen Werkzeuge verbinden',
            whyItMatters: 'Nutzen Sie die Chat-Seite der App oder führen Sie `strata connect` aus, um Einstellungen für OpenCode, Codex CLI, Claude Code und andere auszugeben.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder der folgenden Punkte stammt aus der README oder den Dokumenten des Projekts.**',
        ],
        items: [
  "**Lokale API.** OpenAI- und Anthropic-kompatible APIs; `strata connect` zeigt die Einrichtung für Ihr Coding-Werkzeug.",
  "**Bilder.** Mehrere gelistete Modelle haben ein Vision-Zusatzmodul zum Lesen von Bildern.",
  "**Chat-App.** Chats laufen über einen Agenten, der Dateien lesen, Befehle ausführen und im Web suchen kann; im Standardmodus Manual brauchen Änderungen Ihre Zustimmung.",
  "**Mehrere Karten.** Das Projekt dokumentiert [Multi-GPU-Setups](https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md).",
  "**Terminal.** `strata launch` fragt Modell, Kontext, Speicherordner und Zugriff ab; `--plan` zeigt vor dem Download, was fehlt.",
],
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Modellgrößen nach Speicher',
        content: [
  "**Das Modell bestimmt, wie viel Speicher Sie brauchen.** Dies sind die Angaben der README, keine eigenen Messungen.",
],
        columns: [
  "Modell",
  "Speicher laut Projekt",
],
        rows: [
  { Modell: "Qwen4-35B-A3B", "Speicher laut Projekt": "Startet auf einer 6-GB-Karte oder einem 16-GB-Mac; Pakete 11,49 bis 28,08 GB" },
  { Modell: "Mistral 5 NemoChonk Nano", "Speicher laut Projekt": "Startet auf einer 8-GB-Karte; Pakete 35,53 oder 47,22 GiB" },
  { Modell: "Meta Muse-Glimmer 1.5 30B", "Speicher laut Projekt": "Passt auf Karten mit 11 bis 32 GB; kleinere nutzen zusätzlich RAM" },
  { Modell: "DeepSeek-V4.1-Flash", "Speicher laut Projekt": "Karten ab 12 GB; Pakete ab 96,71 GiB" },
  { Modell: "Qwen3.8-Flash-Next", "Speicher laut Projekt": "37,6 bis 54,8 GB RAM plus VRAM (Größen von ISTA-DASLab)" },
  { Modell: "Tencent Hy4-Flash", "Speicher laut Projekt": "64 bis 128 GB RAM plus eine Karte mit 8 bis 16 GB" },
  { Modell: "Ling 3.2 Air", "Speicher laut Projekt": "96 GB RAM oder mehr, oder 128 GB einheitlicher Speicher" },
  { Modell: "Inkling 2 Mini", "Speicher laut Projekt": "Eine 4-GB-Karte reicht zum Start; Pakete etwa 10 bis 19 GB" },
],
        note: "Die Kartengrößen sind die README-Angaben „startet auf“ oder „passt auf“; mehr Speicher ist schneller. Die Werte für Qwen3.8-Flash-Next stammen aus der [Modellanleitung](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md), die auch eine Coding-Variante für etwa 32 GB RAM mit passender Karte nennt.",
      },
      speed: {
        id: 'speed',
        title: "Geschwindigkeit: Berichte der Community",
        content: [
  "**Die README enthält keine Geschwindigkeitstabellen mehr. Die folgenden zwei Nutzerberichte stammen aus den [Community-Benchmarks](https://github.com/Niko1221/Strata/blob/main/docs/COMMUNITY_BENCHMARKS.md) des Projekts und sind nicht unsere Messungen.** Beide nutzen Qwen3.8-Flash-Next. Eine Radeon VII mit 16 GB meldete 24,7 Tokens pro Sekunde Ausgabe bei 8.192 Tokens Kontext (4. Dezember 2026). Eine RX 9070 XT mit 16 GB und 31,6 GB RAM, die Modellteile von einer SATA-SSD liest, meldete mit dem kleineren Gyro-S-Paket 80 bis 133 Tokens pro Sekunde und 119 Sekunden bis zum ersten Token bei einem 120K-Prompt (6. Dezember 2026).",
],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Die Sicherheitshinweise von Strata sagen, dass Chats, Prompts, Dateien, Bilder und Modelle auf Ihrem PC bleiben, dass es keine Telemetrie und kein Konto gibt und dass das Starten oder Ausführen eines Modells nie etwas herunterlädt.** Sie ergänzen, dass Strata nach dem Download eines Modells ohne Internet läuft und dass der Server nur auf Ihrem PC lauscht, sofern Sie anderen Geräten nicht per API-Schlüssel Zugriff geben.',
          'Laut denselben Hinweisen wird das Internet nur genutzt, wenn Sie es verlangen: Downloads von Modellen, Engine und App-Updates von Hugging Face und GitHub Releases, die Websuche des Agenten (DuckDuckGo, als zweite Quelle Bing) und Webseiten, außerdem von Ihnen hinzugefügte externe Modelldienste und ein Cloudflare-Tunnel, wenn Sie ihn einschalten. Die Websuche sendet die Suchbegriffe von Ihrem PC weg.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Hinweise sagen, sie beruhten auf dem Lesen des Codes dieser Version, doch es sind Aussagen des Maintainers. PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          "**Besitzer eines aktuellen Gaming-PCs oder eines Macs mit viel Speicher,** die große offene Modelle ohne gemieteten Server nutzen möchten.",
          '**Entwickler, die Claude Code, Codex CLI oder OpenCode nutzen** und einen lokalen Endpunkt im OpenAI- oder Anthropic-Stil wünschen.',
          '**Menschen, die ihre Chats laut den Sicherheitshinweisen des Projekts auf dem eigenen Rechner behalten möchten.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit im Praxistest.** PromptQuorum hat Strata nicht ausgeführt; Antwortqualität, die Geschwindigkeitszahlen und die Aussage, dem vollständigen Modell zu entsprechen, stammen daher vom Projekt.',
          '**Datenschutz- und Download-Prüfungen.** Die Aussagen zu fehlender Telemetrie, Offline-Betrieb und signierten Updates wurden nicht anhand von Code oder Netzwerkverkehr geprüft.',
          "**Reife.** Das Repository stammt vom 24. September 2026 und zeigte am 26. Dezember 2026 1.766 offene Issues (ohne Pull Requests); die Unterstützung unterscheidet sich zwischen NVIDIA, AMD, Intel Arc und Mac.",
          "**Modellauswahl.** Die README listet eine eigene Auswahl an Modellfamilien und Paketen; prüfen Sie, ob Ihr Wunschmodell dabei ist.",
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Hauptunterschied'],
        rows: [
          { 'App': '[Ollama](/de/power-local-llm/ollama-review)', 'Plattformen': 'Windows, macOS, Linux', 'Preis / Lizenz': 'Kostenlos / MIT', 'Hauptunterschied': "Installation mit einem Befehl und breite allgemeine Modellbibliothek" },
          { 'App': '[llama.cpp](/de/power-local-llm/llama-cpp-explained)', 'Plattformen': 'Windows, macOS, Linux', 'Preis / Lizenz': 'Kostenlos / MIT', 'Hauptunterschied': "Allgemeine C++-Engine hinter vielen Werkzeugen; Strata nutzt ihre Skripte zur Modellaufbereitung" },
          { 'App': '[KoboldCpp](/de/power-local-llm/koboldcpp-review)', 'Plattformen': 'Windows, Linux, macOS', 'Preis / Lizenz': 'Kostenlos / AGPL 3.0', 'Hauptunterschied': 'Schlanker llama.cpp-Wrapper mit eingebauter Web-Oberfläche' },
          { 'App': '[Lucebox](/de/power-local-llm/lucebox-review)', 'Plattformen': 'Linux', 'Preis / Lizenz': 'Kostenlos / Apache-2.0', 'Hauptunterschied': 'Handoptimierte Kernels und spekulatives Decodieren für bestimmte Consumer-GPUs' },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Strata ohne Grafikkarte?',
            a: "Die Installationsanleitung nennt eine unterstützte Grafikkarte oder einen Mac mit Apple Silicon; einen reinen CPU-Betrieb beschreibt sie nicht.",
          },
          {
            q: 'Kann ich Strata mit Claude Code nutzen?',
            a: "Laut README ja, über die Anthropic-kompatible API; `strata connect` zeigt die Einrichtung. Die Antworten kommen vom geladenen lokalen Modell, nicht von einem Claude-Modell.",
          },
          {
            q: 'Kann ich von meinem Handy oder einem anderen PC darauf zugreifen?',
            a: "Laut Sicherheitshinweisen lauscht der Server standardmäßig nur auf Ihrem PC; wählen Sie in `strata launch` einen weiteren Zugriff, wird ein API-Schlüssel erzeugt.",
          },
          {
            q: 'Ist der Windows-Installer sicher auszuführen?',
            a: "Laut Projekt ist der Windows-Installer noch nicht code-signiert. Die einzeilige Installation prüft einen SHA-256-Hash aus demselben Release. PromptQuorum hat beides nicht überprüft.",
          },
          { q: "Was ist die neueste Version von Strata?", a: "Die neueste Version auf GitHub ist [v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42), veröffentlicht am 24. Dezember 2026. Stand: 24. Dezember 2026." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          "Strata ist eine kostenlose App und Terminal-Anwendung unter MIT-Lizenz, die laut README große offene Modelle auf dem eigenen Rechner nutzbar macht und über OpenAI- und Anthropic-kompatible APIs bereitstellt. Sie wird sehr häufig aktualisiert und listet mehrere Modellfamilien. Dagegen steht: Alle Angaben zu Geschwindigkeit, Qualität und Datenschutz stammen vom Projekt, das Repository ist drei Monate alt, der Windows-Installer ist nicht code-signiert, und die Unterstützung hängt von der Grafikkarte ab. Sie passt zu Menschen, die einem sich schnell ändernden Projekt folgen mögen; wer eine längere Erfolgsgeschichte möchte, kann [Ollama](/de/power-local-llm/ollama-review) oder [llama.cpp](/de/power-local-llm/llama-cpp-explained) vergleichen.",
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
  "[Strata auf GitHub](https://github.com/Niko1221/Strata) — README, MIT-Lizenz, Modelle und unterstützte Hardware, geprüft am 24. Dezember 2026.",
  "[Strata-Release v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — Veröffentlichungsdatum und Installer-Dateien.",
  "[Installationsanleitung](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) und [Modellanleitung](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) — Anforderungen und Speicherangaben.",
  "[Sicherheitshinweise](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md) und [Mac-Anleitung](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md) — Datenverarbeitung, Rechte des Agenten und Mac-Einschränkungen.",
],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)",
          "[Basalt im Test: Lokale KI-Engine für Nvidia Blackwell](/de/power-local-llm/basalt-review)",
          '[Ollama-Rezension](/de/power-local-llm/ollama-review) — eine lokale Laufzeitumgebung mit einem Befehl und großer Modellbibliothek.',
          '[llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained) — die C++-Inferenz-Engine hinter vielen lokalen Werkzeugen.',
          '[KoboldCpp-Rezension](/de/power-local-llm/koboldcpp-review) — ein llama.cpp-Wrapper in einer einzelnen Datei mit eingebauter Web-Oberfläche.',
          '[Lucebox-Rezension](/de/power-local-llm/lucebox-review) — handoptimierte lokale Inferenz für bestimmte Consumer-GPUs.',
          '[Lokale LLM-Laufzeit- und Server-Tools im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) — der Kategorievergleich für Laufzeitumgebungen und Server.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-04-23',
    theme: 'Overview & Reference',
    heroImage: '/images/strata-review-hero-es.webp',
    title: 'Reseña de Strata: un modelo abierto de 125B en un PC gamer',
    seoTitle: "Análisis de Strata: revisa esto antes de instalar",
    intro:
      "Strata es un motor, una aplicación de escritorio y una herramienta de terminal con licencia MIT que ejecuta grandes modelos abiertos en tu propio ordenador repartiendo el trabajo entre la memoria gráfica, la RAM y el SSD. Este análisis recoge el README, las guías de instalación, modelos y seguridad del proyecto y la versión v0.2.42, consultados el 24 de diciembre de 2026.",
    metaDescription:
      "El instalador de Strata para Windows no está firmado y su agente de chat lee archivos sin preguntar. Qué revisar antes, memoria por modelo y alternativas.",
    twitterDescription:
      "El instalador de Strata para Windows no está firmado y su agente de chat lee archivos sin preguntar. Qué revisar antes, memoria por modelo y alternativas.",
    audience:
      'Personas con un PC gamer o un Mac con mucha memoria que quieren saber qué necesita Strata, cuánto cuesta, cómo se instala y qué afirmaciones de velocidad y privacidad no confirman las fuentes.',
    readTime: '9 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Strata',
    targetKeywords: [
      'reseña strata',
      'ejecutar modelo de 125b en pc gamer',
      'qwen3.8-flash-next en local',
      'motor de inferencia strata',
      'api local compatible con openai',
      'strata frente a ollama',
    ],
    current_hardware_mentioned: ['NVIDIA RTX GPU', 'AMD Radeon GPU', 'Intel Arc GPU', 'Mac with Apple Silicon', 'Ryzen AI Max'],
    leadAnswerBlock:
      "**Strata (versión 0.2.42, publicada el 24 de diciembre de 2026) es una aplicación y herramienta de terminal gratuita con licencia MIT que ejecuta grandes modelos abiertos en tu ordenador y los ofrece a otros programas mediante una API local.** Todas las afirmaciones sobre velocidad, calidad y privacidad son del proyecto; PromptQuorum no la ha instalado ni probado.",
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para ejecutar Strata?',
        answer:
          "Una tarjeta gráfica compatible o un Mac con Apple Silicon y macOS 15 o posterior. La memoria y el disco necesarios dependen del modelo que elijas. La aplicación es gratuita.",
        bullets: [
  "Compatible con sistemas NVIDIA, AMD, Intel Arc, Apple Silicon y DGX Spark, con límites según la plataforma.",
  "Ofrece API compatibles con OpenAI y Anthropic para herramientas como Claude Code, Codex CLI y OpenCode.",
  "Incluye varias familias de modelos, desde paquetes pequeños hasta muy grandes.",
  "Se instala con un archivo de aplicación por sistema o con un comando de una línea en la terminal.",
],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' }, { label: "Antes de instalar Strata", anchor: 'before-you-install' },
      { label: '¿Qué es Strata?', anchor: 'what-is-strata' },
      { label: 'Dónde conseguirla', anchor: 'get-it' },
      { label: 'Qué necesitas', anchor: 'requirements' },
      { label: 'Precios', anchor: 'pricing' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Tamaños de modelo según la memoria', anchor: 'model-sizes' },
      { label: "Velocidad: informes de la comunidad", anchor: 'speed' },
      { label: 'Privacidad y uso de la red', anchor: 'privacy' },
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
          {
            type: 'one-sentence',
            text: "Strata es un motor y una aplicación de escritorio con licencia MIT que ejecuta grandes modelos abiertos en tu ordenador.",
          },
          {
            type: 'plain-terms',
            text: 'Reparte el modelo entre tu tarjeta gráfica, la RAM y el SSD, y responde en una ventana de chat o mediante una API local que otras herramientas pueden llamar.',
          },
        ],
        items: [
          "Mantenimiento: el repositorio se creó el 24 de septiembre de 2026 y la versión 0.2.42 salió el 24 de diciembre de 2026; el proyecto está muy activo pero solo tiene tres meses.",
          'Licencia: MIT para Strata; cada archivo de modelo tiene su propia licencia.',
          'Coste: gratis y sin cuenta; el apoyo es voluntario.',
          'Instaladores: el instalador de Windows aún no está firmado con certificado de código, según el README.',
          "Base: el README, las guías del proyecto y la página de la versión, leídos el 24 de diciembre de 2026, sin pruebas prácticas.",
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, probado ni medido Strata. Las afirmaciones de velocidad, calidad y privacidad que siguen son del propio proyecto.',
          },
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Antes de instalar Strata","content":"**Los chats de Strata usan un agente que trabaja con tus archivos, así que revisa sus modos de permiso antes del primer chat.**","items":["Lo que no muestra la instalación rápida: según las [notas de seguridad](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md), el modo Manual, el predeterminado, lee archivos y ejecuta comandos de solo consulta sin preguntar, y la carpeta del chat no limita al agente.","Límite conocido: la [guía de instalación](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) dice que en macOS 15 el motor Qwen lee los prompts mucho más despacio, y que Intel Arc no tiene instalador de escritorio.","Cuidado: el instalador de Windows no está firmado, las claves de API guardadas para servicios externos no están cifradas y, según las notas, no ha habido auditoría de seguridad externa.","Alternativas: [Ollama](/es/power-local-llm/ollama-review), [KoboldCpp](/es/power-local-llm/koboldcpp-review) o [llama.cpp](/es/power-local-llm/llama-cpp-explained)."],"note":"Consultado el 24 de diciembre de 2026; PromptQuorum no ha instalado ni probado Strata."},
      overview: {
        id: 'what-is-strata',
        title: '¿Qué es Strata?',
        content: [
  "**Strata es un motor de inferencia, una aplicación de escritorio y un cliente de terminal para ejecutar en local grandes modelos abiertos.** Se publica bajo la cuenta de GitHub Niko1221 e incluye varias familias de modelos, entre ellas modelos de Qwen, DeepSeek, Mistral y Meta.",
  "Según el README, un paquete de modelo coloca sus partes en la tarjeta gráfica, en la RAM o en el SSD según haga falta, así que un modelo puede ser mayor que la memoria gráfica. El proyecto explica el método en [How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md) y el código está en [Niko1221/Strata](https://github.com/Niko1221/Strata).",
  "**El modelo de 125B del título es Qwen3.8-Flash-Next.** La [ficha del modelo de Qwen](https://huggingface.co/Qwen/Qwen3.8-Flash-Next) indica 125.000 millones de parámetros, con 6.000 millones activos por token. La [guía de modelos](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) da entre 37,6 y 54,8 GB de RAM más memoria gráfica para los cuatro paquetes originales (Q2_0 a IQ3_S), sin contar lo que necesita el sistema operativo.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
  "**Strata se descarga desde la página Releases de GitHub, con un instalador de la aplicación por sistema operativo.**",
],
        columns: ['Sistema y tarjeta', 'Descarga'],
        rows: [
  { "Sistema y tarjeta": "Windows (x64)", Descarga: "[Strata-0.2.42-windows-x64-setup.exe](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-windows-x64-setup.exe)" },
  { "Sistema y tarjeta": "Linux (x86-64)", Descarga: "[Strata-0.2.42-linux-x86_64.AppImage](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-linux-x86_64.AppImage)" },
  { "Sistema y tarjeta": "Mac, Apple Silicon (macOS 15+)", Descarga: "[Strata-0.2.42-macos-arm64.dmg](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-macos-arm64.dmg)" },
  { "Sistema y tarjeta": "Terminal, Linux y Mac", Descarga: "[install.sh](https://github.com/Niko1221/Strata/releases/latest/download/install.sh) (una línea del README)" },
  { "Sistema y tarjeta": "Terminal, Windows", Descarga: "[install.ps1](https://github.com/Niko1221/Strata/releases/latest/download/install.ps1) (una línea del README)" },
  { "Sistema y tarjeta": "Código fuente", Descarga: "[github.com/Niko1221/Strata](https://github.com/Niko1221/Strata)" },
  { "Sistema y tarjeta": "Notas de seguridad y privacidad", Descarga: "[docs/SAFETY.md](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)" },
],
        note: "Versión analizada: 0.2.42, publicada el 24 de diciembre de 2026 según la página de la versión en GitHub; es la última actualización del proyecto en el momento de la comprobación. En Windows y Linux, la aplicación descarga en el primer arranque el motor para tu tarjeta gráfica. El instalador de Windows no está firmado, por lo que Windows muestra \"Windows protected your PC\".",
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
  "**Strata necesita una tarjeta gráfica compatible o un Mac con Apple Silicon, y memoria y espacio en disco que dependen del modelo.** Los procesadores x86-64 también necesitan AVX2, FMA y F16C para los motores precompilados.",
],
        columns: ['Equipo', 'Soporte según el README'],
        rows: [
  { Equipo: "NVIDIA", "Soporte según el README": "GeForce RTX 20 a 50; las GTX 10, Tesla P40 y V100 tienen guías propias" },
  { Equipo: "AMD", "Soporte según el README": "Radeon RX 6700 a 6900, RX 7600 a 7900, RX 9060 y 9070, AI PRO R9700" },
  { Equipo: "Intel", "Soporte según el README": "Arc serie B y Arc Pro B70; según la guía de instalación, solo Linux y terminal" },
  { Equipo: "Apple Silicon", "Soporte según el README": "M1 o posterior, macOS 15 o posterior; los Mac Intel no pueden ejecutarlo" },
  { Equipo: "Ryzen AI Max (Strix Halo)", "Soporte según el README": "Windows y Linux; la memoria unificada cuenta una sola vez" },
  { Equipo: "NVIDIA DGX Spark", "Soporte según el README": "Linux ARM64, solo terminal (sin aplicación de escritorio)" },
],
        note: "La compatibilidad varía según el modelo y la plataforma; revisa la guía del proyecto para tu tarjeta antes de descargar un modelo grande.",
      },
      pricing: {
        id: 'pricing',
        title: 'Precios',
        content: [
          '**Strata es gratuita: el README indica licencia MIT, sin necesidad de cuenta.**',
        ],
        columns: ['Elemento', 'Coste (USD)'],
        rows: [
          { 'Elemento': 'App, Terminal y motor', 'Coste (USD)': '$0 (licencia MIT)' },
          { 'Elemento': 'Archivos de modelo', 'Coste (USD)': 'Sin precio indicado; rigen sus licencias' },
          { 'Elemento': 'Apoyar el proyecto', 'Coste (USD)': 'Opcional, vía [Buy Me a Coffee](https://buymeacoffee.com/strataengine)' },
        ],
        note: "Leído en el README el 24 de diciembre de 2026. El coste real es el espacio en disco y el tiempo de descarga del modelo; su tamaño depende del modelo, de unos 10 GB a más de 100 GB. Los precios en tu país pueden variar según impuestos locales.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
  "**Los pasos siguen la guía de instalación del proyecto; PromptQuorum no los ha ejecutado.**",
],
        numberedItems: [
          {
            title: 'Compara tu PC con los requisitos',
            whyItMatters: 'Comprueba la tarjeta gráfica con la tabla anterior, y la memoria y el disco según el modelo que quieras.',
          },
          {
            title: 'Descarga el instalador de tu sistema y tarjeta',
            whyItMatters: 'Elige el archivo que corresponda en la tabla «Dónde conseguirla». Quien use la Terminal puede ejecutar el script de una línea y luego iniciar Strata con `strata launch`.',
          },
          {
            title: 'Instala y deja que la app lea tu PC',
            whyItMatters: "En Windows y Linux, la aplicación ofrece primero el motor para tu tarjeta gráfica; después elige un modelo y su carpeta y deja que se descargue.",
          },
          {
            title: 'Espera durante la primera carga',
            whyItMatters: "Según la guía de instalación, el primer arranque puede tardar mientras comprueba y prepara archivos grandes; no hay un tiempo fijo.",
          },
          {
            title: 'Chatea o conecta tus otras herramientas',
            whyItMatters: 'Usa la página Chat de la app o ejecuta `strata connect` para imprimir los ajustes de OpenCode, Codex CLI, Claude Code y otras.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto siguiente procede del README o de la documentación del proyecto.**',
        ],
        items: [
  "**API local.** API compatibles con OpenAI y Anthropic; `strata connect` muestra la configuración para tu herramienta de programación.",
  "**Imágenes.** Varios de los modelos incluidos tienen un complemento de visión para leer imágenes.",
  "**Aplicación de chat.** Los chats usan un agente que puede leer archivos, ejecutar comandos y buscar en la web; en modo Manual, el predeterminado, los cambios requieren tu aprobación.",
  "**Varias tarjetas.** El proyecto documenta [configuraciones multi-GPU](https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md).",
  "**Terminal.** `strata launch` pregunta el modelo, el contexto, la carpeta y el acceso; `--plan` muestra lo que falta antes de descargar.",
],
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Tamaños de modelo según la memoria',
        content: [
  "**El modelo decide cuánta memoria necesitas.** Estas son las cifras del README, no mediciones nuestras.",
],
        columns: [
  "Modelo",
  "Memoria según el proyecto",
],
        rows: [
  { Modelo: "Qwen4-35B-A3B", "Memoria según el proyecto": "Arranca con una tarjeta de 6 GB o un Mac de 16 GB; paquetes de 11,49 a 28,08 GB" },
  { Modelo: "Mistral 5 NemoChonk Nano", "Memoria según el proyecto": "Arranca con una tarjeta de 8 GB; paquetes de 35,53 o 47,22 GiB" },
  { Modelo: "Meta Muse-Glimmer 1.5 30B", "Memoria según el proyecto": "Cabe en tarjetas de 11 a 32 GB; las menores usan además la RAM" },
  { Modelo: "DeepSeek-V4.1-Flash", "Memoria según el proyecto": "Tarjetas de 12 GB o más; paquetes desde 96,71 GiB" },
  { Modelo: "Qwen3.8-Flash-Next", "Memoria según el proyecto": "37,6 a 54,8 GB de RAM más VRAM (tamaños de ISTA-DASLab)" },
  { Modelo: "Tencent Hy4-Flash", "Memoria según el proyecto": "64 a 128 GB de RAM más una tarjeta de 8 a 16 GB" },
  { Modelo: "Ling 3.2 Air", "Memoria según el proyecto": "96 GB de RAM o más, o 128 GB de memoria unificada" },
  { Modelo: "Inkling 2 Mini", "Memoria según el proyecto": "Una tarjeta de 4 GB basta para arrancar; paquetes de unos 10 a 19 GB" },
],
        note: "Los tamaños de tarjeta son los «arranca con» o «cabe en» del README; con más memoria va más rápido. Las cifras de Qwen3.8-Flash-Next proceden de la [guía de modelos](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md), que también cita una variante para programar con unos 32 GB de RAM y una tarjeta adecuada.",
      },
      speed: {
        id: 'speed',
        title: "Velocidad: informes de la comunidad",
        content: [
  "**El README ya no publica tablas de velocidad. Estos son dos informes de usuarios de los [benchmarks de la comunidad](https://github.com/Niko1221/Strata/blob/main/docs/COMMUNITY_BENCHMARKS.md) del proyecto, no mediciones nuestras.** Ambos usan Qwen3.8-Flash-Next. Una Radeon VII de 16 GB registró 24,7 tokens por segundo de salida con un contexto de 8.192 tokens (4 de diciembre de 2026). Una RX 9070 XT de 16 GB con 31,6 GB de RAM, que lee partes del modelo desde un SSD SATA, registró de 80 a 133 tokens por segundo con el paquete Gyro-S, más pequeño, y 119 segundos hasta el primer token con un prompt de 120K (6 de diciembre de 2026).",
],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**Las notas de seguridad de Strata dicen que los chats, los prompts, los archivos, las imágenes y los modelos permanecen en tu PC, que no hay telemetría ni cuenta, y que iniciar o ejecutar un modelo nunca descarga nada.** Añaden que, una vez descargado un modelo, Strata funciona sin internet y que el servidor solo escucha en tu PC, salvo que des acceso a otros dispositivos con una clave de API.',
          'Según las mismas notas, internet se usa solo cuando lo pides: descargas de modelos, del motor y de actualizaciones de la app desde Hugging Face y GitHub Releases, la búsqueda web del agente (DuckDuckGo, con Bing como segunda fuente) y las páginas web, fuera de los servicios de modelos que añadas, y un túnel de Cloudflare si lo activas. La búsqueda web envía los términos de búsqueda fuera de tu PC.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Las notas dicen que proceden de leer el código de esta versión, pero son afirmaciones del responsable. PromptQuorum no ha auditado el código ni el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          "**Quienes tienen un PC gaming reciente o un Mac con mucha memoria** y quieren grandes modelos abiertos sin alquilar un servidor.",
          '**Desarrolladores que usan Claude Code, Codex CLI u OpenCode** y quieren un endpoint local al estilo OpenAI o Anthropic.',
          '**Personas que quieren mantener sus chats en su propio equipo,** según las notas de seguridad del proyecto.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad en la práctica.** PromptQuorum no ejecutó Strata, así que la calidad de las respuestas, las cifras de velocidad y la afirmación de igualar al modelo completo son del proyecto.',
          '**Comprobaciones de privacidad y descargas.** Las afirmaciones de ausencia de telemetría, funcionamiento sin conexión y actualizaciones firmadas no se contrastaron con el código ni con el tráfico de red.',
          "**Madurez.** El repositorio es del 24 de septiembre de 2026 y el 26 de diciembre de 2026 tenía 1766 incidencias abiertas (sin contar pull requests); la compatibilidad difiere entre NVIDIA, AMD, Intel Arc y Mac.",
          "**Elección de modelos.** El README ofrece su propia selección de familias y paquetes; comprueba que esté el modelo que quieres.",
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          { 'App': '[Ollama](/es/power-local-llm/ollama-review)', 'Plataformas': 'Windows, macOS, Linux', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': "Instalación con un comando y amplia biblioteca general de modelos" },
          { 'App': '[llama.cpp](/es/power-local-llm/llama-cpp-explained)', 'Plataformas': 'Windows, macOS, Linux', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': "Motor C++ general detrás de muchas herramientas; Strata usa sus scripts de preparación de modelos" },
          { 'App': '[KoboldCpp](/es/power-local-llm/koboldcpp-review)', 'Plataformas': 'Windows, Linux, macOS', 'Precio / licencia': 'Gratis / AGPL 3.0', 'Diferencia clave': 'Envoltorio ligero de llama.cpp con interfaz web integrada' },
          { 'App': '[Lucebox](/es/power-local-llm/lucebox-review)', 'Plataformas': 'Linux', 'Precio / licencia': 'Gratis / Apache-2.0', 'Diferencia clave': 'Kernels ajustados a mano y decodificación especulativa para GPU de consumo concretas' },
        ],
        note: 'Los detalles de los competidores cambian con frecuencia; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Strata sin tarjeta gráfica?',
            a: "La guía de instalación pide una tarjeta gráfica compatible o un Mac con Apple Silicon; no describe un uso solo con CPU.",
          },
          {
            q: '¿Puedo usar Strata con Claude Code?',
            a: "Según el README, sí, mediante la API compatible con Anthropic; `strata connect` muestra la configuración. Las respuestas vienen del modelo local cargado, no de un modelo Claude.",
          },
          {
            q: '¿Puedo acceder desde el móvil o desde otro PC?',
            a: "Según las notas de seguridad, el servidor solo escucha en tu PC por defecto; si eliges un acceso más amplio en `strata launch`, crea una clave de API.",
          },
          {
            q: '¿Es seguro ejecutar el instalador de Windows?',
            a: "El proyecto indica que el instalador de Windows aún no está firmado. La instalación de una línea comprueba un hash SHA-256 de la misma versión. PromptQuorum no ha verificado ninguna de las dos cosas.",
          },
          { q: "¿Cuál es la última versión de Strata?", a: "La última versión en GitHub es [v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42), publicada el 24 de diciembre de 2026. Comprobado el 24 de diciembre de 2026." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          "Strata es una aplicación y herramienta de terminal gratuita con licencia MIT que, según su README, permite usar grandes modelos abiertos en tu ordenador y los expone mediante API compatibles con OpenAI y Anthropic. Se actualiza muy a menudo e incluye varias familias de modelos. En contra: todas las afirmaciones sobre velocidad, calidad y privacidad son del proyecto, el repositorio tiene tres meses, el instalador de Windows no está firmado y la compatibilidad depende de la tarjeta gráfica. Conviene a quien esté dispuesto a seguir un proyecto que cambia deprisa; para una trayectoria más larga, compara [Ollama](/es/power-local-llm/ollama-review) o [llama.cpp](/es/power-local-llm/llama-cpp-explained).",
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
  "[Strata en GitHub](https://github.com/Niko1221/Strata) — README, licencia MIT, modelos y hardware compatible, consultado el 24 de diciembre de 2026.",
  "[Versión Strata v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — fecha de publicación y archivos de instalación.",
  "[Guía de instalación](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) y [guía de modelos](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) — requisitos y memoria.",
  "[Notas de seguridad](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md) y [guía para Mac](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md) — tratamiento de datos, permisos del agente y límites en Mac.",
],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)",
          "[Basalt, reseña: motor de IA local para Nvidia Blackwell](/es/power-local-llm/basalt-review)",
          '[Reseña de Ollama](/es/power-local-llm/ollama-review) — un entorno local con un solo comando y una gran biblioteca de modelos.',
          '[llama.cpp explicado](/es/power-local-llm/llama-cpp-explained) — el motor de inferencia en C++ detrás de muchas herramientas locales.',
          '[Reseña de KoboldCpp](/es/power-local-llm/koboldcpp-review) — un envoltorio de llama.cpp en un solo archivo con interfaz web integrada.',
          '[Reseña de Lucebox](/es/power-local-llm/lucebox-review) — inferencia local ajustada a mano para GPU de consumo concretas.',
          '[Ejecución y servicio de LLM locales comparados](/es/power-local-llm/local-llm-run-serve-compared) — la comparativa de la categoría de entornos de ejecución y servidores.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-04-23',
    theme: 'Overview & Reference',
    heroImage: '/images/strata-review-hero-fr.webp',
    title: 'Test de Strata : un modèle ouvert de 125B sur un PC de jeu',
    seoTitle: "Test de Strata : à vérifier avant d’installer",
    intro:
      "Strata est un moteur, une application de bureau et un outil Terminal sous licence MIT qui fait tourner de grands modèles ouverts sur votre propre ordinateur en répartissant le travail entre la mémoire graphique, la RAM et le SSD. Ce test reprend le README, les guides d’installation, de modèles et de sécurité du projet ainsi que la version v0.2.42, consultés le 24 décembre 2026.",
    metaDescription:
      "L’installateur Windows de Strata n’est pas signé et son agent de chat lit des fichiers sans demander. À vérifier avant, mémoire par modèle, alternatives.",
    twitterDescription:
      "L’installateur Windows de Strata n’est pas signé et son agent de chat lit des fichiers sans demander. À vérifier avant, mémoire par modèle, alternatives.",
    audience:
      'Les personnes qui possèdent un PC de jeu ou un Mac à grande mémoire et veulent savoir ce que Strata exige, ce qu’il coûte, comment il s’installe et quelles affirmations de vitesse et de confidentialité les sources ne confirment pas.',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Strata',
    targetKeywords: [
      'test strata',
      'faire tourner un modèle 125b sur pc de jeu',
      'qwen3.8-flash-next en local',
      'moteur d’inférence strata',
      'api locale compatible openai',
      'strata contre ollama',
    ],
    current_hardware_mentioned: ['NVIDIA RTX GPU', 'AMD Radeon GPU', 'Intel Arc GPU', 'Mac with Apple Silicon', 'Ryzen AI Max'],
    leadAnswerBlock:
      "**Strata (version 0.2.42, publiée le 24 décembre 2026) est une application et un outil Terminal gratuits sous licence MIT qui font tourner de grands modèles ouverts sur votre ordinateur et les servent à d’autres programmes via une API locale.** Toutes les affirmations sur la vitesse, la qualité et la confidentialité viennent du projet ; PromptQuorum ne l’a ni installé ni testé.",
    quickAnswerTop: {
      fr: {
        question: 'De quoi ai-je besoin pour faire tourner Strata ?',
        answer:
          "Une carte graphique prise en charge ou un Mac Apple Silicon sous macOS 15 ou plus récent. Les besoins en mémoire et en disque dépendent du modèle choisi. L’application est gratuite.",
        bullets: [
  "Prend en charge les systèmes NVIDIA, AMD, Intel Arc, Apple Silicon et DGX Spark, avec des limites selon la plateforme.",
  "Propose des API compatibles OpenAI et Anthropic pour des outils comme Claude Code, Codex CLI et OpenCode.",
  "Répertorie plusieurs familles de modèles, des petits packs aux très grands.",
  "S’installe avec un fichier d’application par système ou une commande Terminal d’une ligne.",
],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' }, { label: "Avant d’installer Strata", anchor: 'before-you-install' },
      { label: 'Qu’est-ce que Strata ?', anchor: 'what-is-strata' },
      { label: 'Où l’obtenir', anchor: 'get-it' },
      { label: 'Ce qu’il vous faut', anchor: 'requirements' },
      { label: 'Tarifs', anchor: 'pricing' },
      { label: 'Premiers pas', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Tailles de modèle selon la mémoire', anchor: 'model-sizes' },
      { label: "Vitesse : les retours de la communauté", anchor: 'speed' },
      { label: 'Confidentialité et usage du réseau', anchor: 'privacy' },
      { label: 'À qui il s’adresse', anchor: 'who-should-use' },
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
          {
            type: 'one-sentence',
            text: "Strata est un moteur et une application de bureau sous licence MIT qui fait tourner de grands modèles ouverts sur votre ordinateur.",
          },
          {
            type: 'plain-terms',
            text: 'Il répartit le modèle entre votre carte graphique, votre RAM et votre SSD, puis répond dans une fenêtre de discussion ou via une API locale que d’autres outils peuvent appeler.',
          },
        ],
        items: [
          "Maintenance : le dépôt a été créé le 24 septembre 2026 et la version 0.2.42 est sortie le 24 décembre 2026 ; le projet est donc très actif mais n’a que trois mois.",
          'Licence : MIT pour Strata lui-même ; chaque fichier de modèle a sa propre licence.',
          'Coût : gratuit, sans compte ; le soutien financier est volontaire.',
          'Installeurs : l’installeur Windows n’est pas encore signé, selon le README.',
          "Base : le README, les guides du projet et la page de la version, lus le 24 décembre 2026, sans test pratique.",
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni testé, ni mesuré Strata. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles du projet.',
          },
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Avant d’installer Strata","content":"**Les discussions de Strata passent par un agent qui travaille avec vos fichiers : lisez ses modes d’autorisation avant la première.**","items":["Ce que l’installation rapide ne montre pas : selon les [notes de sécurité](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md), le mode Manual, par défaut, lit des fichiers et lance des commandes de simple consultation sans demander, et le dossier de discussion ne limite pas l’agent.","Limite connue : le [guide d’installation](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) indique que sous macOS 15 le moteur Qwen lit les prompts bien plus lentement, et qu’Intel Arc n’a pas d’installateur de bureau.","Prudence : l’installateur Windows n’est pas signé, les clés API enregistrées pour des services externes ne sont pas chiffrées et, selon ces notes, aucun audit de sécurité externe n’a eu lieu.","Alternatives : [Ollama](/fr/power-local-llm/ollama-review), [KoboldCpp](/fr/power-local-llm/koboldcpp-review) ou [llama.cpp](/fr/power-local-llm/llama-cpp-explained)."],"note":"Consulté le 24 décembre 2026 ; PromptQuorum n’a ni installé ni testé Strata."},
      overview: {
        id: 'what-is-strata',
        title: 'Qu’est-ce que Strata ?',
        content: [
  "**Strata est un moteur d’inférence, une application de bureau et un client Terminal pour faire tourner localement de grands modèles ouverts.** Il est publié sous le compte GitHub Niko1221 et répertorie plusieurs familles de modèles, dont des modèles Qwen, DeepSeek, Mistral et Meta.",
  "D’après le README, un pack de modèle place ses parties sur la carte graphique, en RAM ou sur le SSD selon les besoins ; un modèle peut donc dépasser la mémoire graphique. Le projet explique la méthode dans [How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md), et le code se trouve sur [Niko1221/Strata](https://github.com/Niko1221/Strata).",
  "**Le modèle 125B du titre est Qwen3.8-Flash-Next.** La [fiche du modèle de Qwen](https://huggingface.co/Qwen/Qwen3.8-Flash-Next) indique 125 milliards de paramètres, dont 6 milliards actifs par token. Le [guide des modèles](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) donne de 37,6 à 54,8 Go de RAM plus mémoire graphique pour les quatre paquets d’origine (Q2_0 à IQ3_S), hors besoins du système.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
  "**Strata se télécharge depuis la page Releases de GitHub, avec un installateur d’application par système d’exploitation.**",
],
        columns: ['Système et carte', 'Téléchargement'],
        rows: [
  { "Système et carte": "Windows (x64)", "Téléchargement": "[Strata-0.2.42-windows-x64-setup.exe](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-windows-x64-setup.exe)" },
  { "Système et carte": "Linux (x86-64)", "Téléchargement": "[Strata-0.2.42-linux-x86_64.AppImage](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-linux-x86_64.AppImage)" },
  { "Système et carte": "Mac, Apple Silicon (macOS 15+)", "Téléchargement": "[Strata-0.2.42-macos-arm64.dmg](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-macos-arm64.dmg)" },
  { "Système et carte": "Terminal, Linux et Mac", "Téléchargement": "[install.sh](https://github.com/Niko1221/Strata/releases/latest/download/install.sh) (une ligne du README)" },
  { "Système et carte": "Terminal, Windows", "Téléchargement": "[install.ps1](https://github.com/Niko1221/Strata/releases/latest/download/install.ps1) (une ligne du README)" },
  { "Système et carte": "Code source", "Téléchargement": "[github.com/Niko1221/Strata](https://github.com/Niko1221/Strata)" },
  { "Système et carte": "Notes de sécurité et de confidentialité", "Téléchargement": "[docs/SAFETY.md](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)" },
],
        note: "Version examinée : 0.2.42, publiée le 24 décembre 2026 selon la page de la version sur GitHub ; c’est la dernière mise à jour du projet au moment de la vérification. Sous Windows et Linux, l’application télécharge au premier démarrage le moteur adapté à votre carte graphique. L’installateur Windows n’est pas signé, Windows affiche donc \"Windows protected your PC\".",
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
  "**Strata demande une carte graphique prise en charge ou un Mac Apple Silicon, ainsi que de la mémoire et de l’espace disque qui dépendent du modèle.** Les processeurs x86-64 doivent aussi gérer AVX2, FMA et F16C pour les moteurs précompilés.",
],
        columns: ['Ordinateur', 'Prise en charge (README)'],
        rows: [
  { Ordinateur: "NVIDIA", "Prise en charge (README)": "GeForce RTX 20 à 50 ; les GTX 10, Tesla P40 et V100 ont leurs propres guides" },
  { Ordinateur: "AMD", "Prise en charge (README)": "Radeon RX 6700 à 6900, RX 7600 à 7900, RX 9060 et 9070, AI PRO R9700" },
  { Ordinateur: "Intel", "Prise en charge (README)": "Arc série B et Arc Pro B70 ; selon le guide d’installation, Linux et Terminal uniquement" },
  { Ordinateur: "Apple Silicon", "Prise en charge (README)": "M1 ou plus récent, macOS 15 ou plus récent ; les Mac Intel ne peuvent pas l’exécuter" },
  { Ordinateur: "Ryzen AI Max (Strix Halo)", "Prise en charge (README)": "Windows et Linux ; la mémoire unifiée ne compte qu’une fois" },
  { Ordinateur: "NVIDIA DGX Spark", "Prise en charge (README)": "Linux ARM64, Terminal uniquement (pas d’application de bureau)" },
],
        note: "La prise en charge varie selon le modèle et la plateforme ; consultez le guide du projet pour votre carte avant de télécharger un grand modèle.",
      },
      pricing: {
        id: 'pricing',
        title: 'Tarifs',
        content: [
          '**Strata est gratuit : le README indique une licence MIT, aucun compte nécessaire.**',
        ],
        columns: ['Élément', 'Coût (USD)'],
        rows: [
          { 'Élément': 'Application, Terminal et moteur', 'Coût (USD)': '$0 (licence MIT)' },
          { 'Élément': 'Fichiers de modèle', 'Coût (USD)': 'Aucun prix indiqué ; licences propres' },
          { 'Élément': 'Soutenir le projet', 'Coût (USD)': 'Facultatif, via [Buy Me a Coffee](https://buymeacoffee.com/strataengine)' },
        ],
        note: "Lu dans le README le 24 décembre 2026. Le vrai coût est l’espace disque et le temps de téléchargement du modèle ; sa taille dépend du modèle, d’environ 10 Go à plus de 100 Go. Prix en dollars US ; les prix en France peuvent varier.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
  "**Les étapes suivent le guide d’installation du projet ; PromptQuorum ne les a pas exécutées.**",
],
        numberedItems: [
          {
            title: 'Comparer votre PC aux prérequis',
            whyItMatters: 'Vérifiez la carte graphique avec le tableau ci-dessus, puis la mémoire et le disque selon le modèle voulu.',
          },
          {
            title: 'Télécharger l’installeur de votre système et de votre carte',
            whyItMatters: 'Choisissez le fichier correspondant dans le tableau « Où l’obtenir ». Les utilisateurs du Terminal peuvent exécuter le script d’une ligne, puis lancer Strata avec `strata launch`.',
          },
          {
            title: 'Installer et laisser l’application analyser votre PC',
            whyItMatters: "Sous Windows et Linux, l’application propose d’abord le moteur pour votre carte graphique ; choisissez ensuite un modèle et son dossier, puis laissez-le se télécharger.",
          },
          {
            title: 'Patienter pendant le premier chargement',
            whyItMatters: "Selon le guide d’installation, le premier lancement peut prendre du temps pour vérifier et préparer les gros fichiers ; il n’y a pas de durée fixe.",
          },
          {
            title: 'Discuter, ou connecter vos autres outils',
            whyItMatters: 'Utilisez la page Chat de l’application, ou lancez `strata connect` pour afficher les réglages d’OpenCode, de Codex CLI, de Claude Code et d’autres.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque élément ci-dessous provient du README ou de la documentation du projet.**',
        ],
        items: [
  "**API locale.** API compatibles OpenAI et Anthropic ; `strata connect` affiche la configuration pour votre outil de code.",
  "**Images.** Plusieurs modèles répertoriés ont un module de vision pour lire les images.",
  "**Application de chat.** Les discussions passent par un agent qui peut lire des fichiers, exécuter des commandes et chercher sur le web ; en mode Manual, par défaut, les modifications demandent votre accord.",
  "**Plusieurs cartes.** Le projet documente les [configurations multi-GPU](https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md).",
  "**Terminal.** `strata launch` demande le modèle, le contexte, le dossier et l’accès ; `--plan` montre ce qui manque avant un téléchargement.",
],
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Tailles de modèle selon la mémoire',
        content: [
  "**C’est le modèle qui détermine la mémoire nécessaire.** Ces chiffres sont ceux du README, pas nos mesures.",
],
        columns: [
  "Modèle",
  "Mémoire selon le projet",
],
        rows: [
  { "Modèle": "Qwen4-35B-A3B", "Mémoire selon le projet": "Démarre avec une carte de 6 Go ou un Mac de 16 Go ; packs de 11,49 à 28,08 Go" },
  { "Modèle": "Mistral 5 NemoChonk Nano", "Mémoire selon le projet": "Démarre avec une carte de 8 Go ; packs de 35,53 ou 47,22 Gio" },
  { "Modèle": "Meta Muse-Glimmer 1.5 30B", "Mémoire selon le projet": "Convient aux cartes de 11 à 32 Go ; les plus petites utilisent aussi la RAM" },
  { "Modèle": "DeepSeek-V4.1-Flash", "Mémoire selon le projet": "Cartes de 12 Go ou plus ; packs à partir de 96,71 Gio" },
  { "Modèle": "Qwen3.8-Flash-Next", "Mémoire selon le projet": "37,6 à 54,8 Go de RAM et VRAM (tailles ISTA-DASLab)" },
  { "Modèle": "Tencent Hy4-Flash", "Mémoire selon le projet": "64 à 128 Go de RAM plus une carte de 8 à 16 Go" },
  { "Modèle": "Ling 3.2 Air", "Mémoire selon le projet": "96 Go de RAM ou plus, ou 128 Go de mémoire unifiée" },
  { "Modèle": "Inkling 2 Mini", "Mémoire selon le projet": "Une carte de 4 Go suffit pour démarrer ; packs d’environ 10 à 19 Go" },
],
        note: "Les tailles de carte sont les mentions « démarre avec » ou « convient à » du README ; plus de mémoire va plus vite. Les chiffres de Qwen3.8-Flash-Next viennent du [guide des modèles](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md), qui cite aussi une variante pour le code avec environ 32 Go de RAM et une carte adaptée.",
      },
      speed: {
        id: 'speed',
        title: "Vitesse : les retours de la communauté",
        content: [
  "**Le README ne publie plus de tableaux de vitesse. Voici deux retours d’utilisateurs issus des [benchmarks communautaires](https://github.com/Niko1221/Strata/blob/main/docs/COMMUNITY_BENCHMARKS.md) du projet, et non nos mesures.** Les deux utilisent Qwen3.8-Flash-Next. Une Radeon VII 16 Go a relevé 24,7 tokens par seconde en sortie avec un contexte de 8 192 tokens (4 décembre 2026). Une RX 9070 XT 16 Go avec 31,6 Go de RAM, qui lit des parties du modèle sur un SSD SATA, a relevé 80 à 133 tokens par seconde avec le paquet Gyro-S, plus petit, et 119 secondes avant le premier token sur un prompt de 120K (6 décembre 2026).",
],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**Les notes de sécurité de Strata indiquent que les discussions, prompts, fichiers, images et modèles restent sur votre PC, qu’il n’y a ni télémétrie ni compte, et que démarrer ou exécuter un modèle ne télécharge jamais rien.** Elles ajoutent qu’une fois un modèle téléchargé, Strata fonctionne sans internet, et que le serveur n’écoute que sur votre PC, sauf si vous donnez accès à d’autres appareils avec une clé d’API.',
          'Selon les mêmes notes, internet n’est utilisé que sur votre demande : téléchargements de modèles, de moteurs et de mises à jour de l’application depuis Hugging Face et GitHub Releases, recherche web de l’agent (DuckDuckGo, avec Bing comme seconde source) et pages web, services de modèles externes que vous ajoutez, et un tunnel Cloudflare si vous l’activez. La recherche web envoie les mots recherchés hors de votre PC.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Les notes disent venir de la lecture du code de cette version, mais ce sont des déclarations du mainteneur. PromptQuorum n’a audité ni le code ni le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          "**Les propriétaires d’un PC de jeu récent ou d’un Mac à grande mémoire** qui veulent de grands modèles ouverts sans louer de serveur.",
          '**Les développeurs qui utilisent Claude Code, Codex CLI ou OpenCode** et veulent un point d’accès local de style OpenAI ou Anthropic.',
          '**Les personnes qui veulent garder leurs discussions sur leur propre machine,** selon les notes de sécurité du projet.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse en pratique.** PromptQuorum n’a pas exécuté Strata ; la qualité des réponses, les chiffres de vitesse et l’affirmation d’égaler le modèle complet sont donc ceux du projet.',
          '**Confidentialité et téléchargements.** Les déclarations d’absence de télémétrie, de fonctionnement hors ligne et de mises à jour signées n’ont été vérifiées ni dans le code ni dans le trafic réseau.',
          "**Maturité.** Le dépôt date du 24 septembre 2026 et comptait 1 766 tickets ouverts le 26 décembre 2026 (hors pull requests) ; la prise en charge diffère entre NVIDIA, AMD, Intel Arc et Mac.",
          "**Choix des modèles.** Le README propose sa propre sélection de familles et de packs ; vérifiez que le modèle voulu y figure.",
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          { 'Application': '[Ollama](/fr/power-local-llm/ollama-review)', 'Plateformes': 'Windows, macOS, Linux', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': "Installation en une commande et vaste bibliothèque de modèles générale" },
          { 'Application': '[llama.cpp](/fr/power-local-llm/llama-cpp-explained)', 'Plateformes': 'Windows, macOS, Linux', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': "Moteur C++ généraliste derrière de nombreux outils ; Strata utilise ses scripts de préparation de modèles" },
          { 'Application': '[KoboldCpp](/fr/power-local-llm/koboldcpp-review)', 'Plateformes': 'Windows, Linux, macOS', 'Prix / licence': 'Gratuit / AGPL 3.0', 'Différence clé': 'Surcouche légère de llama.cpp avec interface web intégrée' },
          { 'Application': '[Lucebox](/fr/power-local-llm/lucebox-review)', 'Plateformes': 'Linux', 'Prix / licence': 'Gratuit / Apache-2.0', 'Différence clé': 'Noyaux optimisés à la main et décodage spéculatif pour des GPU grand public précis' },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Strata fonctionne-t-il sans carte graphique ?',
            a: "Le guide d’installation exige une carte graphique prise en charge ou un Mac Apple Silicon ; il ne décrit pas de configuration sur processeur seul.",
          },
          {
            q: 'Puis-je utiliser Strata avec Claude Code ?',
            a: "D’après le README, oui, via l’API compatible Anthropic ; `strata connect` affiche la configuration. Les réponses viennent du modèle local chargé, pas d’un modèle Claude.",
          },
          {
            q: 'Puis-je y accéder depuis mon téléphone ou un autre PC ?',
            a: "Selon les notes de sécurité, le serveur n’écoute par défaut que sur votre PC ; si vous choisissez un accès plus large dans `strata launch`, il crée une clé API.",
          },
          {
            q: 'L’installeur Windows est-il sûr à exécuter ?',
            a: "Le projet indique que l’installateur Windows n’est pas encore signé. L’installation en une ligne vérifie une empreinte SHA-256 issue de la même version. PromptQuorum n’a vérifié aucun des deux points.",
          },
          { q: "Quelle est la dernière version de Strata ?", a: "La dernière version sur GitHub est [v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42), publiée le 24 décembre 2026. Vérifié le 24 décembre 2026." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          "Strata est une application et un outil Terminal gratuits sous licence MIT qui, d’après son README, rendent de grands modèles ouverts utilisables sur votre ordinateur et les exposent via des API compatibles OpenAI et Anthropic. Il est mis à jour très souvent et répertorie plusieurs familles de modèles. En revanche, toutes les affirmations sur la vitesse, la qualité et la confidentialité viennent du projet, le dépôt a trois mois, l’installateur Windows n’est pas signé et la prise en charge dépend de la carte graphique. Il convient à qui accepte de suivre un projet qui évolue vite ; pour un historique plus long, comparez [Ollama](/fr/power-local-llm/ollama-review) ou [llama.cpp](/fr/power-local-llm/llama-cpp-explained).",
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
  "[Strata sur GitHub](https://github.com/Niko1221/Strata) — README, licence MIT, modèles et matériel pris en charge, consulté le 24 décembre 2026.",
  "[Version Strata v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — date de publication et fichiers d’installation.",
  "[Guide d’installation](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) et [guide des modèles](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) — configuration requise et mémoire.",
  "[Notes de sécurité](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md) et [guide Mac](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md) — traitement des données, droits de l’agent et limites sur Mac.",
],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)",
          "[Test de Basalt : IA locale pour Nvidia Blackwell](/fr/power-local-llm/basalt-review)",
          '[Test d’Ollama](/fr/power-local-llm/ollama-review) — un environnement local en une commande avec une grande bibliothèque de modèles.',
          '[llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained) — le moteur d’inférence C++ derrière de nombreux outils locaux.',
          '[Test de KoboldCpp](/fr/power-local-llm/koboldcpp-review) — une surcouche de llama.cpp en un seul fichier avec interface web intégrée.',
          '[Test de Lucebox](/fr/power-local-llm/lucebox-review) — inférence locale optimisée à la main pour des GPU grand public précis.',
          '[Exécuter et servir des LLM locaux : comparatif](/fr/power-local-llm/local-llm-run-serve-compared) — le comparatif de catégorie des environnements d’exécution et serveurs.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-04-23',
    theme: 'Overview & Reference',
    heroImage: '/images/strata-review-hero-ja.webp',
    title: 'Strataレビュー：ゲーミングPCで動く125Bパラメータのオープンモデル',
    seoTitle: "Strataレビュー：導入前の確認点",
    intro:
      "Strataは、MITライセンスのエンジン、デスクトップアプリ、ターミナルツールです。処理をグラフィックスメモリ、RAM、SSDに分担させ、大規模なオープンモデルを自分のコンピュータで動かします。このレビューは、プロジェクトのREADME、インストール・モデル・安全性の各ガイド、v0.2.42リリースを2026年12月24日に確認した内容に基づきます。",
    metaDescription:
      "StrataのWindows版インストーラーは未署名で、チャットエージェントは確認なしにファイルを読みます。事前確認の要点、モデル別メモリ、代替候補を紹介します。",
    twitterDescription:
      "StrataのWindows版インストーラーは未署名で、チャットエージェントは確認なしにファイルを読みます。事前確認の要点、モデル別メモリ、代替候補を紹介します。",
    audience:
      'ゲーミングPCまたは大容量メモリのMacをお持ちで、Strataに必要な環境、費用、インストール方法、そして速度やプライバシーに関する主張のうち情報源で確認できない点を知りたい方。',
    readTime: '9分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Strata レビュー',
    targetKeywords: [
      'strata レビュー',
      '125b モデル ゲーミングPC 動かす',
      'qwen3.8-flash-next ローカル',
      'strata 推論エンジン',
      'ローカル openai互換 api',
      'strata ollama 比較',
    ],
    current_hardware_mentioned: ['NVIDIA RTX GPU', 'AMD Radeon GPU', 'Intel Arc GPU', 'Mac with Apple Silicon', 'Ryzen AI Max'],
    leadAnswerBlock:
      "**Strata（バージョン0.2.42、2026年12月24日公開）は、大規模なオープンモデルを自分のコンピュータで動かし、ローカルAPIで他のプログラムに提供する、MITライセンスの無料アプリ兼ターミナルツールです。** 速度、品質、プライバシーに関する記述はすべてプロジェクト側のものです。PromptQuorumはインストールもテストもしていません。",
    quickAnswerTop: {
      ja: {
        question: 'Strataを動かすには何が必要ですか？',
        answer:
          "対応するグラフィックカード、またはmacOS 15以降のApple Silicon搭載Macが必要です。必要なメモリとディスク容量は選ぶモデルによって変わります。アプリ自体は無料です。",
        bullets: [
  "NVIDIA、AMD、Intel Arc、Apple Silicon、DGX Sparkに対応しますが、プラットフォームごとに制限があります。",
  "Claude Code、Codex CLI、OpenCodeなどに使えるOpenAI互換・Anthropic互換APIを備えます。",
  "小さなパックから非常に大きなものまで、複数のモデルファミリーを掲載しています。",
  "OSごとに1つのアプリファイル、または1行のターミナルコマンドで導入できます。",
],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' }, { label: "Strataをインストールする前に", anchor: 'before-you-install' },
      { label: 'Strataとは', anchor: 'what-is-strata' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '必要な環境', anchor: 'requirements' },
      { label: '料金', anchor: 'pricing' },
      { label: '始め方', anchor: 'getting-started' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: 'メモリ別のモデルサイズ', anchor: 'model-sizes' },
      { label: "速度：コミュニティの報告", anchor: 'speed' },
      { label: 'プライバシーとネットワーク利用', anchor: 'privacy' },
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
          {
            type: 'one-sentence',
            text: "Strataは、大規模なオープンモデルを自分のコンピュータで動かすMITライセンスのエンジン兼デスクトップアプリです。",
          },
          {
            type: 'plain-terms',
            text: 'モデルをグラフィックスカード、RAM、SSDに分散して配置し、チャット画面や、他のツールから呼び出せるローカルAPIで応答します。',
          },
        ],
        items: [
          "メンテナンス：リポジトリは2026年9月24日に作成され、バージョン0.2.42は2026年12月24日に公開されました。非常に活発ですが、まだ3か月の新しいプロジェクトです。",
          'ライセンス：Strata本体はMITで、各モデルファイルには個別のライセンスが付いています。',
          '費用：無料でアカウントも不要で、支援は任意です。',
          'インストーラー：READMEによれば、Windows用インストーラーにはまだコード署名がありません。',
          "根拠：2026年12月24日に確認したREADME、プロジェクトのガイド、リリースページ。実機テストはしていません。",
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはStrataのインストール、テスト、ベンチマークを行っていません。以下の速度、品質、プライバシーに関する記述はプロジェクト自身のものです。',
          },
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Strataをインストールする前に","content":"**Strataのチャットはあなたのファイルを扱うエージェントを通るため、最初に使う前に権限モードを確認してください。**","items":["かんたん導入では分からないこと：[安全性の説明](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)によると、既定のManualモードはファイルの読み取りと参照のみのコマンドを確認なしで実行し、チャットのフォルダーはエージェントの範囲を限定しません。","既知の制限：[インストールガイド](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md)によると、macOS 15ではQwenエンジンのプロンプト読み込みが大幅に遅く、Intel Arc向けのデスクトップ版インストーラーはありません。","注意点：Windows版インストーラーは未署名で、外部サービス用に保存したAPIキーは暗号化されず、外部のセキュリティ監査はまだ受けていないと説明されています。","代替候補：[Ollama](/ja/power-local-llm/ollama-review)、[KoboldCpp](/ja/power-local-llm/koboldcpp-review)、[llama.cpp](/ja/power-local-llm/llama-cpp-explained)。"],"note":"2026年12月24日に確認しました。PromptQuorumはStrataをインストール・テストしていません。"},
      overview: {
        id: 'what-is-strata',
        title: 'Strataとは',
        content: [
  "**Strataは、大規模なオープンモデルをローカルで動かすための推論エンジン、デスクトップアプリ、ターミナルクライアントです。** GitHubアカウントNiko1221で公開され、Qwen、DeepSeek、Mistral、Metaのモデルなど複数のモデルファミリーを掲載しています。",
  "READMEによると、1つのモデルパックは必要に応じて各部分をグラフィックカード、RAM、SSDに配置するため、グラフィックスメモリより大きいモデルも扱えます。仕組みは[How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)で説明されており、コードは[Niko1221/Strata](https://github.com/Niko1221/Strata)にあります。",
  "**タイトルの125BモデルはQwen3.8-Flash-Nextです。**[Qwenのモデルカード](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)によると、パラメータは1,250億で、トークンごとに60億が動作します。[モデルガイド](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md)は、元の4つのパック（Q2_0〜IQ3_S）にRAMとグラフィックスメモリの合計で37.6〜54.8 GBを挙げています。OSが使う分は別に必要です。",
],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
  "**StrataはGitHubのReleasesページから入手します。アプリのインストーラーはOSごとに1つです。**",
],
        columns: ['システムとカード', 'ダウンロード'],
        rows: [
  { "システムとカード": "Windows (x64)", "ダウンロード": "[Strata-0.2.42-windows-x64-setup.exe](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-windows-x64-setup.exe)" },
  { "システムとカード": "Linux (x86-64)", "ダウンロード": "[Strata-0.2.42-linux-x86_64.AppImage](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-linux-x86_64.AppImage)" },
  { "システムとカード": "Mac、Apple Silicon（macOS 15以降）", "ダウンロード": "[Strata-0.2.42-macos-arm64.dmg](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-macos-arm64.dmg)" },
  { "システムとカード": "Terminal、LinuxとMac", "ダウンロード": "[install.sh](https://github.com/Niko1221/Strata/releases/latest/download/install.sh)（READMEの1行コマンド）" },
  { "システムとカード": "Terminal、Windows", "ダウンロード": "[install.ps1](https://github.com/Niko1221/Strata/releases/latest/download/install.ps1)（READMEの1行コマンド）" },
  { "システムとカード": "ソースコード", "ダウンロード": "[github.com/Niko1221/Strata](https://github.com/Niko1221/Strata)" },
  { "システムとカード": "安全とプライバシーの注意書き", "ダウンロード": "[docs/SAFETY.md](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)" },
],
        note: "確認したバージョン：0.2.42。GitHubのリリースページによると2026年12月24日公開で、確認時点で最新の更新です。WindowsとLinuxでは、初回起動時にグラフィックカード向けのエンジンをアプリがダウンロードします。Windows版インストーラーはコード署名されていないため、「Windows protected your PC」と表示されます。",
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
  "**Strataには対応するグラフィックカードかApple Silicon搭載Macが必要で、メモリとディスク容量はモデルによって変わります。** ビルド済みエンジンを使うx86-64 CPUには、AVX2、FMA、F16Cも必要です。",
],
        columns: ['PC', 'READMEの対応状況'],
        rows: [
  { PC: "NVIDIA", "READMEの対応状況": "GeForce RTX 20〜50シリーズ。GTX 10、Tesla P40、V100には専用ガイドがあります" },
  { PC: "AMD", "READMEの対応状況": "Radeon RX 6700〜6900、RX 7600〜7900、RX 9060・9070、AI PRO R9700" },
  { PC: "Intel", "READMEの対応状況": "Arc BシリーズとArc Pro B70。インストールガイドではLinuxのターミナルのみです" },
  { PC: "Apple Silicon", "READMEの対応状況": "M1以降、macOS 15以降。Intel Macでは動きません" },
  { PC: "Ryzen AI Max (Strix Halo)", "READMEの対応状況": "WindowsとLinux。ユニファイドメモリは1回だけ数えます" },
  { PC: "NVIDIA DGX Spark", "READMEの対応状況": "Linux ARM64、ターミナルのみ（デスクトップアプリはありません）" },
],
        note: "対応状況はモデルとプラットフォームで異なります。大きなモデルをダウンロードする前に、お使いのカードのガイドを確認してください。",
      },
      pricing: {
        id: 'pricing',
        title: '料金',
        content: [
          '**Strataは無料です。READMEには、MITライセンスで、アカウント不要と記載されています。**',
        ],
        columns: ['項目', '費用（USD）'],
        rows: [
          { '項目': 'アプリ、Terminal、エンジン', '費用（USD）': '$0（MITライセンス）' },
          { '項目': 'モデルファイル', '費用（USD）': '価格の記載なし。個別のライセンスが適用' },
          { '項目': 'プロジェクトを支援する', '費用（USD）': '任意。[Buy Me a Coffee](https://buymeacoffee.com/strataengine)から' },
        ],
        note: "2026年12月24日にREADMEで確認しました。実際の負担はモデルのダウンロードに必要な容量と時間で、サイズはモデルにより約10GBから100GB超です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。",
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
  "**手順はプロジェクトのインストールガイドに沿ったもので、PromptQuorumは実行していません。**",
],
        numberedItems: [
          {
            title: 'お使いのPCを必要な環境と照らし合わせる',
            whyItMatters: 'グラフィックスカードは上の表で、メモリと空き容量は使いたいモデルに合わせて確認します。',
          },
          {
            title: 'お使いのシステムとカード用のインストーラーをダウンロードする',
            whyItMatters: '「入手方法」の表から合うファイルを選びます。Terminalを使う場合は、代わりに1行のスクリプトを実行し、`strata launch`でStrataを起動できます。',
          },
          {
            title: 'インストールして、アプリにPCを読み取らせる',
            whyItMatters: "WindowsとLinuxでは、アプリがまずグラフィックカード向けのエンジンを提示します。次にモデルと保存先フォルダーを選び、ダウンロードします。",
          },
          {
            title: '初回のロードを待つ',
            whyItMatters: "インストールガイドによると、初回起動では大きなモデルファイルの確認と準備に時間がかかることがあります。起動時間は一定ではありません。",
          },
          {
            title: 'チャットするか、他のツールを接続する',
            whyItMatters: 'アプリのChatページを使うか、`strata connect`を実行して、OpenCode、Codex CLI、Claude Codeなどの設定を表示します。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて、READMEまたはプロジェクトのドキュメントに基づきます。**',
        ],
        items: [
  "**ローカルAPI。** OpenAI互換とAnthropic互換のAPIがあり、`strata connect`でコーディングツールの設定手順を表示します。",
  "**画像。** 掲載モデルのいくつかには、画像を読み取るビジョン用の追加ファイルがあります。",
  "**チャットアプリ。** チャットは、ファイルの読み取り、コマンド実行、Web検索ができるエージェントを通ります。既定のManualモードでは、変更には承認が必要です。",
  "**複数カード。** [マルチGPU構成](https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md)の説明があります。",
  "**ターミナル。** `strata launch`はモデル、コンテキスト、保存先、アクセス範囲を尋ねます。`--plan`でダウンロード前に不足分を確認できます。",
],
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'メモリ別のモデルサイズ',
        content: [
  "**必要なメモリはモデルで決まります。** 以下はREADMEの数値で、当サイトの実測ではありません。",
],
        columns: [
  "モデル",
  "プロジェクトが示すメモリ",
],
        rows: [
  { "モデル": "Qwen4-35B-A3B", "プロジェクトが示すメモリ": "6GBのカードか16GBのMacで起動。パックは11.49〜28.08GB" },
  { "モデル": "Mistral 5 NemoChonk Nano", "プロジェクトが示すメモリ": "8GBのカードで起動。パックは35.53または47.22GiB" },
  { "モデル": "Meta Muse-Glimmer 1.5 30B", "プロジェクトが示すメモリ": "11〜32GBのカードに収まり、小さいカードはRAMも使います" },
  { "モデル": "DeepSeek-V4.1-Flash", "プロジェクトが示すメモリ": "12GB以上のカード。パックは96.71GiBから" },
  { "モデル": "Qwen3.8-Flash-Next", "プロジェクトが示すメモリ": "RAMとVRAMで37.6〜54.8GB（ISTA-DASLab版）" },
  { "モデル": "Tencent Hy4-Flash", "プロジェクトが示すメモリ": "RAM 64〜128GBと8〜16GBのカード" },
  { "モデル": "Ling 3.2 Air", "プロジェクトが示すメモリ": "RAM 96GB以上、またはユニファイドメモリ128GB" },
  { "モデル": "Inkling 2 Mini", "プロジェクトが示すメモリ": "4GBのカードで起動可能。パックは約10〜19GB" },
],
        note: "カード容量はREADMEの「起動できる」「収まる」という記載で、メモリが多いほど速くなります。Qwen3.8-Flash-Nextの数値は[モデルガイド](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md)によるもので、適したカードとRAM約32GBで使えるコーディング向け版も掲載されています。",
      },
      speed: {
        id: 'speed',
        title: "速度：コミュニティの報告",
        content: [
  "**READMEは速度表を掲載しなくなりました。以下はプロジェクトの[コミュニティベンチマーク](https://github.com/Niko1221/Strata/blob/main/docs/COMMUNITY_BENCHMARKS.md)にある利用者の報告2件で、当サイトの測定ではありません。**どちらもQwen3.8-Flash-Nextを使っています。Radeon VII 16 GBは、コンテキスト8,192トークンで出力が毎秒24.7トークンでした（2026年12月4日）。RX 9070 XT 16 GBとRAM 31.6 GBの構成では、モデルの一部をSATA SSDから読み込み、小型のGyro-Sパックで毎秒80〜133トークン、120Kトークンのプロンプトで最初のトークンまで119秒でした（2026年12月6日）。",
],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**Strataの安全に関する注意書きによれば、チャット、プロンプト、ファイル、画像、モデルはPC上に残り、テレメトリもアカウントもなく、モデルの起動や実行でダウンロードが行われることはありません。** さらに、モデルをダウンロードしたあとはインターネットなしで動作し、他のデバイスにAPIキー付きでアクセスを許可しない限り、サーバーはそのPCからの接続だけを受け付けるとされています。',
          '同じ注意書きによれば、インターネットが使われるのは求めたときだけです。具体的には、Hugging FaceとGitHub Releasesからのモデル、エンジン、アプリ更新のダウンロード、エージェントのWeb検索（DuckDuckGoで、2番目の情報源はBing）とWebページの取得、追加したモデルサービス、オンにした場合のCloudflareトンネルです。Web検索では、検索語がPCの外へ送信されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '注意書きは、このバージョンのコードを読んだ上で書かれたとしていますが、メンテナー自身の説明です。PromptQuorumはコードもネットワーク通信も監査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          "**最近のゲーミングPCや大容量メモリのMacを持ち**、サーバーを借りずに大規模なオープンモデルを使いたい人。",
          '**Claude Code、Codex CLI、OpenCodeを使っていて、** ローカルのOpenAI型またはAnthropic型のエンドポイントが欲しい開発者。',
          '**チャットを自分のマシンに残したい人。** プロジェクトの安全に関する注意書きによります。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実際の品質と速度。** PromptQuorumはStrataを実行していないため、回答の質、速度の数値、フルモデルに並ぶという主張はプロジェクト側のものです。',
          '**プライバシーとダウンロードの検証。** テレメトリなし、オフライン動作、署名付き更新という説明は、コードやネットワーク通信と照合していません。',
          "**成熟度。** リポジトリは2026年9月24日作成で、2026年12月26日時点の未解決Issueは1,766件でした（プルリクエストを除く）。対応状況はNVIDIA、AMD、Intel Arc、Macで異なります。",
          "**モデルの選択肢。** READMEに掲載されたファミリーとパックが対象です。使いたいモデルがあるか確認してください。",
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[Ollama](/ja/power-local-llm/ollama-review)', '対応プラットフォーム': 'Windows、macOS、Linux', '価格／ライセンス': '無料／MIT', '主な違い': "1コマンドで導入でき、汎用モデルライブラリが幅広い" },
          { 'アプリ': '[llama.cpp](/ja/power-local-llm/llama-cpp-explained)', '対応プラットフォーム': 'Windows、macOS、Linux', '価格／ライセンス': '無料／MIT', '主な違い': "多くのツールの基盤となる汎用C++エンジン。Strataはモデル準備スクリプトを利用" },
          { 'アプリ': '[KoboldCpp](/ja/power-local-llm/koboldcpp-review)', '対応プラットフォーム': 'Windows、Linux、macOS', '価格／ライセンス': '無料／AGPL 3.0', '主な違い': 'Web UI内蔵の軽量なllama.cppラッパー' },
          { 'アプリ': '[Lucebox](/ja/power-local-llm/lucebox-review)', '対応プラットフォーム': 'Linux', '価格／ライセンス': '無料／Apache-2.0', '主な違い': '特定の一般向けGPU向けに手作業で調整したカーネルと投機的デコーディング' },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリの掲載ページでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Strataはグラフィックスカードなしで動きますか？',
            a: "インストールガイドは対応グラフィックカードかApple Silicon搭載Macを挙げており、CPUのみの構成は説明していません。",
          },
          {
            q: 'StrataをClaude Codeと使えますか？',
            a: "READMEによると、Anthropic互換APIで利用できます。設定は`strata connect`で表示します。回答するのは読み込んだローカルモデルで、Claudeのモデルではありません。",
          },
          {
            q: 'スマートフォンや別のPCからアクセスできますか？',
            a: "安全性の説明によると、サーバーは既定では自分のPCからのみ接続できます。`strata launch`で公開範囲を広げると、APIキーが作成されます。",
          },
          {
            q: 'Windows用インストーラーは安全に実行できますか？',
            a: "プロジェクトによると、Windows版インストーラーはまだコード署名されていません。1行インストールは同じリリースのSHA-256ハッシュを照合します。PromptQuorumはどちらも検証していません。",
          },
          { q: "Strataの最新バージョンは？", a: "GitHubの最新版は[v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42)で、2026年12月24日に公開されました。確認日は2026年12月24日です。" },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          "Strataは、READMEによると大規模なオープンモデルを自分のコンピュータで使えるようにし、OpenAI互換・Anthropic互換APIで提供する、MITライセンスの無料アプリ兼ターミナルツールです。更新は非常に頻繁で、複数のモデルファミリーを掲載しています。一方、速度・品質・プライバシーの記述はすべてプロジェクト側のもので、リポジトリはまだ3か月、Windows版インストーラーは未署名、対応状況はグラフィックカードで異なります。変化の速いプロジェクトに付き合える人向きです。実績の長さを重視するなら[Ollama](/ja/power-local-llm/ollama-review)や[llama.cpp](/ja/power-local-llm/llama-cpp-explained)と比較してください。",
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
  "[GitHubのStrata](https://github.com/Niko1221/Strata) — README、MITライセンス、モデルと対応ハードウェア。2026年12月24日確認。",
  "[Strata v0.2.42リリース](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — 公開日とインストーラー。",
  "[インストールガイド](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md)と[モデルガイド](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) — 要件とメモリの数値。",
  "[安全性の説明](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)と[Macガイド](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md) — データの扱い、エージェントの権限、Macの制限。",
],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)",
          "[Basaltレビュー：Blackwell向けエンジン](/ja/power-local-llm/basalt-review)",
          '[Ollamaレビュー](/ja/power-local-llm/ollama-review)：1コマンドで使え、モデルライブラリが豊富なローカルランタイム。',
          '[llama.cpp解説](/ja/power-local-llm/llama-cpp-explained)：多くのローカルツールの土台となるC++推論エンジン。',
          '[KoboldCppレビュー](/ja/power-local-llm/koboldcpp-review)：Web UI内蔵の、単一ファイルのllama.cppラッパー。',
          '[Luceboxレビュー](/ja/power-local-llm/lucebox-review)：特定の一般向けGPU向けに手作業で調整したローカル推論。',
          '[ローカルLLMの実行・サーブ環境比較](/ja/power-local-llm/local-llm-run-serve-compared)：ランタイムとサーバーのカテゴリ比較。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-04-23',
    theme: 'Overview & Reference',
    heroImage: '/images/strata-review-hero-pt.webp',
    title: 'Análise do Strata: um modelo aberto de 125B parâmetros em um PC gamer',
    seoTitle: "Análise do Strata: o que ver antes de instalar",
    intro:
      "O Strata é um motor, um aplicativo de desktop e uma ferramenta de terminal sob licença MIT que executa grandes modelos abertos no seu próprio computador, dividindo o trabalho entre a memória gráfica, a RAM e o SSD. Esta análise reflete o README, os guias de instalação, modelos e segurança do projeto e a versão v0.2.42, consultados em 24 de dezembro de 2026.",
    metaDescription:
      "O instalador do Strata para Windows não é assinado e o agente de chat lê arquivos sem perguntar. O que checar antes, memória por modelo e alternativas.",
    twitterDescription:
      "O instalador do Strata para Windows não é assinado e o agente de chat lê arquivos sem perguntar. O que checar antes, memória por modelo e alternativas.",
    audience:
      'Pessoas com um PC gamer ou um Mac com bastante memória que querem saber o que o Strata exige, quanto custa, como é instalado e quais afirmações de velocidade e privacidade as fontes deixam sem confirmação.',
    readTime: '9 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Strata',
    targetKeywords: [
      'análise strata',
      'rodar modelo 125b em pc gamer',
      'qwen3.8-flash-next local',
      'mecanismo de inferência strata',
      'api local compatível com openai',
      'strata vs ollama',
    ],
    current_hardware_mentioned: ['NVIDIA RTX GPU', 'AMD Radeon GPU', 'Intel Arc GPU', 'Mac with Apple Silicon', 'Ryzen AI Max'],
    leadAnswerBlock:
      "**O Strata (versão 0.2.42, publicada em 24 de dezembro de 2026) é um aplicativo e uma ferramenta de terminal gratuitos, sob licença MIT, que executam grandes modelos abertos no seu computador e os oferecem a outros programas por uma API local.** Todas as afirmações sobre velocidade, qualidade e privacidade são do projeto; a PromptQuorum não o instalou nem testou.",
    quickAnswerTop: {
      pt: {
        question: 'O que preciso para executar o Strata?',
        answer:
          "Uma placa de vídeo compatível ou um Mac com Apple Silicon e macOS 15 ou mais recente. A memória e o disco necessários dependem do modelo escolhido. O aplicativo é gratuito.",
        bullets: [
  "Compatível com sistemas NVIDIA, AMD, Intel Arc, Apple Silicon e DGX Spark, com limites conforme a plataforma.",
  "Oferece APIs compatíveis com OpenAI e Anthropic para ferramentas como Claude Code, Codex CLI e OpenCode.",
  "Lista várias famílias de modelos, de pacotes pequenos a muito grandes.",
  "Instala-se com um arquivo de aplicativo por sistema ou um comando de uma linha no terminal.",
],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' }, { label: "Antes de instalar o Strata", anchor: 'before-you-install' },
      { label: 'O que é o Strata?', anchor: 'what-is-strata' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'O que você precisa', anchor: 'requirements' },
      { label: 'Preços', anchor: 'pricing' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Tamanhos de modelo por memória', anchor: 'model-sizes' },
      { label: "Velocidade: relatos da comunidade", anchor: 'speed' },
      { label: 'Privacidade e uso da rede', anchor: 'privacy' },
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
          {
            type: 'one-sentence',
            text: "O Strata é um motor e um aplicativo de desktop sob licença MIT que executa grandes modelos abertos no seu computador.",
          },
          {
            type: 'plain-terms',
            text: 'Ele distribui o modelo entre a placa de vídeo, a RAM e o SSD e responde em uma janela de chat ou por uma API local que outras ferramentas podem chamar.',
          },
        ],
        items: [
          "Manutenção: o repositório foi criado em 24 de setembro de 2026 e a versão 0.2.42 saiu em 24 de dezembro de 2026; o projeto está muito ativo, mas tem apenas três meses.",
          'Licença: MIT para o próprio Strata; cada arquivo de modelo traz a sua licença.',
          'Custo: gratuito, sem conta; o apoio é voluntário.',
          'Instaladores: o instalador do Windows ainda não tem assinatura de código, segundo o README.',
          "Base: o README, os guias do projeto e a página da versão, lidos em 24 de dezembro de 2026, sem teste prático.",
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, testou nem mediu o Strata. As afirmações de velocidade, qualidade e privacidade abaixo são do próprio projeto.',
          },
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Antes de instalar o Strata","content":"**As conversas do Strata passam por um agente que trabalha com seus arquivos, então veja os modos de permissão antes da primeira.**","items":["O que a instalação rápida não mostra: segundo as [notas de segurança](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md), o modo Manual, o padrão, lê arquivos e executa comandos apenas de consulta sem perguntar, e a pasta da conversa não restringe o agente.","Limite conhecido: o [guia de instalação](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) diz que no macOS 15 o motor Qwen lê prompts bem mais devagar, e que o Intel Arc não tem instalador de desktop.","Cuidado: o instalador para Windows não é assinado, as chaves de API salvas para serviços externos não são criptografadas e, segundo as notas, não houve auditoria de segurança externa.","Alternativas: [Ollama](/pt/power-local-llm/ollama-review), [KoboldCpp](/pt/power-local-llm/koboldcpp-review) ou [llama.cpp](/pt/power-local-llm/llama-cpp-explained)."],"note":"Consultado em 24 de dezembro de 2026; a PromptQuorum não instalou nem testou o Strata."},
      overview: {
        id: 'what-is-strata',
        title: 'O que é o Strata?',
        content: [
  "**O Strata é um motor de inferência, um aplicativo de desktop e um cliente de terminal para rodar localmente grandes modelos abertos.** É publicado na conta do GitHub Niko1221 e lista várias famílias de modelos, entre elas modelos Qwen, DeepSeek, Mistral e Meta.",
  "Segundo o README, um pacote de modelo coloca suas partes na placa de vídeo, na RAM ou no SSD conforme necessário, então um modelo pode ser maior que a memória gráfica. O projeto explica o método em [How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md), e o código está em [Niko1221/Strata](https://github.com/Niko1221/Strata).",
  "**O modelo de 125B do título é o Qwen3.8-Flash-Next.** O [cartão do modelo da Qwen](https://huggingface.co/Qwen/Qwen3.8-Flash-Next) indica 125 bilhões de parâmetros, com 6 bilhões ativos por token. O [guia de modelos](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) lista de 37,6 a 54,8 GB de RAM mais memória gráfica para os quatro pacotes originais (Q2_0 a IQ3_S), fora o que o sistema operacional precisa.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
  "**O Strata é baixado da página Releases no GitHub, com um instalador do aplicativo por sistema operacional.**",
],
        columns: ['Sistema e placa', 'Download'],
        rows: [
  { "Sistema e placa": "Windows (x64)", Download: "[Strata-0.2.42-windows-x64-setup.exe](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-windows-x64-setup.exe)" },
  { "Sistema e placa": "Linux (x86-64)", Download: "[Strata-0.2.42-linux-x86_64.AppImage](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-linux-x86_64.AppImage)" },
  { "Sistema e placa": "Mac, Apple Silicon (macOS 15+)", Download: "[Strata-0.2.42-macos-arm64.dmg](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-macos-arm64.dmg)" },
  { "Sistema e placa": "Terminal, Linux e Mac", Download: "[install.sh](https://github.com/Niko1221/Strata/releases/latest/download/install.sh) (uma linha do README)" },
  { "Sistema e placa": "Terminal, Windows", Download: "[install.ps1](https://github.com/Niko1221/Strata/releases/latest/download/install.ps1) (uma linha do README)" },
  { "Sistema e placa": "Código-fonte", Download: "[github.com/Niko1221/Strata](https://github.com/Niko1221/Strata)" },
  { "Sistema e placa": "Notas de segurança e privacidade", Download: "[docs/SAFETY.md](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)" },
],
        note: "Versão analisada: 0.2.42, publicada em 24 de dezembro de 2026 segundo a página da versão no GitHub; é a atualização mais recente do projeto no momento da verificação. No Windows e no Linux, o aplicativo baixa na primeira execução o motor para a sua placa de vídeo. O instalador para Windows não é assinado, por isso o Windows mostra \"Windows protected your PC\".",
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
  "**O Strata precisa de uma placa de vídeo compatível ou de um Mac com Apple Silicon, e de memória e espaço em disco que dependem do modelo.** Processadores x86-64 também precisam de AVX2, FMA e F16C para os motores pré-compilados.",
],
        columns: ['Computador', 'Suporte segundo o README'],
        rows: [
  { Computador: "NVIDIA", "Suporte segundo o README": "GeForce RTX 20 a 50; GTX 10, Tesla P40 e V100 têm guias próprios" },
  { Computador: "AMD", "Suporte segundo o README": "Radeon RX 6700 a 6900, RX 7600 a 7900, RX 9060 e 9070, AI PRO R9700" },
  { Computador: "Intel", "Suporte segundo o README": "Arc série B e Arc Pro B70; segundo o guia de instalação, apenas Linux e terminal" },
  { Computador: "Apple Silicon", "Suporte segundo o README": "M1 ou mais recente, macOS 15 ou mais recente; Macs Intel não conseguem executá-lo" },
  { Computador: "Ryzen AI Max (Strix Halo)", "Suporte segundo o README": "Windows e Linux; a memória unificada conta uma só vez" },
  { Computador: "NVIDIA DGX Spark", "Suporte segundo o README": "Linux ARM64, apenas terminal (sem aplicativo de desktop)" },
],
        note: "A compatibilidade varia conforme o modelo e a plataforma; consulte o guia do projeto para a sua placa antes de baixar um modelo grande.",
      },
      pricing: {
        id: 'pricing',
        title: 'Preços',
        content: [
          '**O Strata é gratuito: o README informa licença MIT, sem necessidade de conta.**',
        ],
        columns: ['Item', 'Custo (USD)'],
        rows: [
          { 'Item': 'App, Terminal e mecanismo', 'Custo (USD)': '$0 (licença MIT)' },
          { 'Item': 'Arquivos de modelo', 'Custo (USD)': 'Sem preço listado; valem licenças próprias' },
          { 'Item': 'Apoiar o projeto', 'Custo (USD)': 'Opcional, via [Buy Me a Coffee](https://buymeacoffee.com/strataengine)' },
        ],
        note: "Lido no README em 24 de dezembro de 2026. O custo real é o espaço em disco e o tempo de download do modelo; o tamanho depende do modelo, de cerca de 10 GB a mais de 100 GB. Os preços no Brasil podem variar bastante devido a impostos de importação.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
  "**Os passos seguem o guia de instalação do projeto; a PromptQuorum não os executou.**",
],
        numberedItems: [
          {
            title: 'Compare o seu PC com os requisitos',
            whyItMatters: 'Confira a placa de vídeo na tabela acima, e a memória e o disco conforme o modelo desejado.',
          },
          {
            title: 'Baixe o instalador do seu sistema e da sua placa',
            whyItMatters: 'Escolha o arquivo correspondente na tabela Onde obter. Quem usa o Terminal pode executar o script de uma linha e depois iniciar o Strata com `strata launch`.',
          },
          {
            title: 'Instale e deixe o app ler o seu PC',
            whyItMatters: "No Windows e no Linux, o aplicativo oferece primeiro o motor para a sua placa de vídeo; depois escolha um modelo e a pasta e deixe baixar.",
          },
          {
            title: 'Aguarde o primeiro carregamento',
            whyItMatters: "Segundo o guia de instalação, a primeira execução pode demorar para verificar e preparar arquivos grandes; não há um tempo fixo.",
          },
          {
            title: 'Converse ou conecte as suas outras ferramentas',
            whyItMatters: 'Use a página Chat do app ou execute `strata connect` para exibir as configurações de OpenCode, Codex CLI, Claude Code e outros.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do README ou da documentação do projeto.**',
        ],
        items: [
  "**API local.** APIs compatíveis com OpenAI e Anthropic; `strata connect` mostra a configuração para a sua ferramenta de código.",
  "**Imagens.** Vários modelos listados têm um complemento de visão para ler imagens.",
  "**Aplicativo de chat.** As conversas passam por um agente que pode ler arquivos, executar comandos e pesquisar na web; no modo Manual, o padrão, alterações exigem sua aprovação.",
  "**Várias placas.** O projeto documenta [configurações multi-GPU](https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md).",
  "**Terminal.** `strata launch` pergunta modelo, contexto, pasta e acesso; `--plan` mostra o que falta antes do download.",
],
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'Tamanhos de modelo por memória',
        content: [
  "**O modelo determina quanta memória você precisa.** Estes são os números do README, não medições nossas.",
],
        columns: [
  "Modelo",
  "Memória segundo o projeto",
],
        rows: [
  { Modelo: "Qwen4-35B-A3B", "Memória segundo o projeto": "Inicia com uma placa de 6 GB ou um Mac de 16 GB; pacotes de 11,49 a 28,08 GB" },
  { Modelo: "Mistral 5 NemoChonk Nano", "Memória segundo o projeto": "Inicia com uma placa de 8 GB; pacotes de 35,53 ou 47,22 GiB" },
  { Modelo: "Meta Muse-Glimmer 1.5 30B", "Memória segundo o projeto": "Cabe em placas de 11 a 32 GB; menores usam também a RAM" },
  { Modelo: "DeepSeek-V4.1-Flash", "Memória segundo o projeto": "Placas de 12 GB ou mais; pacotes a partir de 96,71 GiB" },
  { Modelo: "Qwen3.8-Flash-Next", "Memória segundo o projeto": "37,6 a 54,8 GB de RAM mais VRAM (tamanhos da ISTA-DASLab)" },
  { Modelo: "Tencent Hy4-Flash", "Memória segundo o projeto": "64 a 128 GB de RAM mais uma placa de 8 a 16 GB" },
  { Modelo: "Ling 3.2 Air", "Memória segundo o projeto": "96 GB de RAM ou mais, ou 128 GB de memória unificada" },
  { Modelo: "Inkling 2 Mini", "Memória segundo o projeto": "Uma placa de 4 GB basta para iniciar; pacotes de cerca de 10 a 19 GB" },
],
        note: "Os tamanhos de placa são os “inicia com” ou “cabe em” do README; mais memória roda mais rápido. Os números do Qwen3.8-Flash-Next vêm do [guia de modelos](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md), que também cita uma variante para código com cerca de 32 GB de RAM e uma placa adequada.",
      },
      speed: {
        id: 'speed',
        title: "Velocidade: relatos da comunidade",
        content: [
  "**O README não publica mais tabelas de velocidade. Estes são dois relatos de usuários nos [benchmarks da comunidade](https://github.com/Niko1221/Strata/blob/main/docs/COMMUNITY_BENCHMARKS.md) do projeto, não medições nossas.** Ambos usam o Qwen3.8-Flash-Next. Uma Radeon VII de 16 GB registrou 24,7 tokens por segundo de saída com contexto de 8.192 tokens (4 de dezembro de 2026). Uma RX 9070 XT de 16 GB com 31,6 GB de RAM, lendo partes do modelo de um SSD SATA, registrou de 80 a 133 tokens por segundo com o pacote menor Gyro-S, e 119 segundos até o primeiro token em um prompt de 120K (6 de dezembro de 2026).",
],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**As notas de segurança do Strata dizem que chats, prompts, arquivos, imagens e modelos ficam no seu PC, que não há telemetria nem conta e que iniciar ou executar um modelo nunca baixa nada.** Elas acrescentam que, depois de baixado o modelo, o Strata funciona sem internet e que o servidor escuta apenas o seu PC, a menos que você libere outros dispositivos com uma chave de API.',
          'Segundo as mesmas notas, a internet só é usada quando você pede: downloads de modelo, mecanismo e atualizações do app pelo Hugging Face e pelo GitHub Releases, a busca na web do agente (DuckDuckGo, com o Bing como segunda fonte) e páginas da web, serviços de modelo externos que você adicionar e um túnel Cloudflare, se você o ativar. A busca na web envia as palavras pesquisadas para fora do seu PC.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'As notas dizem que vêm da leitura do código desta versão, mas são declarações do mantenedor. A PromptQuorum não auditou o código nem o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          "**Quem tem um PC gamer recente ou um Mac com muita memória** e quer grandes modelos abertos sem alugar um servidor.",
          '**Desenvolvedores que usam Claude Code, Codex CLI ou OpenCode** e querem um endpoint local no estilo OpenAI ou Anthropic.',
          '**Pessoas que querem os chats guardados na própria máquina,** segundo as notas de segurança do projeto.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade na prática.** A PromptQuorum não executou o Strata, então a qualidade das respostas, os números de velocidade e a afirmação de igualar o modelo completo são do projeto.',
          '**Verificações de privacidade e de download.** As afirmações de ausência de telemetria, de uso offline e de atualizações assinadas não foram conferidas com o código nem com o tráfego de rede.',
          "**Maturidade.** O repositório é de 24 de setembro de 2026 e tinha 1.766 issues abertas em 26 de dezembro de 2026 (sem contar pull requests); o suporte difere entre NVIDIA, AMD, Intel Arc e Mac.",
          "**Escolha de modelos.** O README oferece sua própria seleção de famílias e pacotes; confira se o modelo desejado está nela.",
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[Ollama](/pt/power-local-llm/ollama-review)', 'Plataformas': 'Windows, macOS, Linux', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': "Instalação com um comando e ampla biblioteca geral de modelos" },
          { 'App': '[llama.cpp](/pt/power-local-llm/llama-cpp-explained)', 'Plataformas': 'Windows, macOS, Linux', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': "Motor C++ geral por trás de muitas ferramentas; o Strata usa seus scripts de preparação de modelos" },
          { 'App': '[KoboldCpp](/pt/power-local-llm/koboldcpp-review)', 'Plataformas': 'Windows, Linux, macOS', 'Preço / licença': 'Grátis / AGPL 3.0', 'Diferença principal': 'Wrapper leve do llama.cpp com interface web integrada' },
          { 'App': '[Lucebox](/pt/power-local-llm/lucebox-review)', 'Plataformas': 'Linux', 'Preço / licença': 'Grátis / Apache-2.0', 'Diferença principal': 'Kernels ajustados à mão e decodificação especulativa para GPUs de consumo específicas' },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Strata funciona sem placa de vídeo?',
            a: "O guia de instalação pede uma placa de vídeo compatível ou um Mac com Apple Silicon; não descreve uso apenas com CPU.",
          },
          {
            q: 'Posso usar o Strata com o Claude Code?',
            a: "Segundo o README, sim, pela API compatível com Anthropic; `strata connect` mostra a configuração. As respostas vêm do modelo local carregado, não de um modelo Claude.",
          },
          {
            q: 'Posso acessá-lo do celular ou de outro PC?',
            a: "Segundo as notas de segurança, o servidor escuta por padrão apenas no seu PC; se você escolher um acesso mais amplo em `strata launch`, ele cria uma chave de API.",
          },
          {
            q: 'O instalador do Windows é seguro para executar?',
            a: "O projeto informa que o instalador para Windows ainda não é assinado. A instalação de uma linha confere um hash SHA-256 da mesma versão. A PromptQuorum não verificou nenhum dos dois pontos.",
          },
          { q: "Qual é a versão mais recente do Strata?", a: "A versão mais recente no GitHub é a [v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42), publicada em 24 de dezembro de 2026. Verificado em 24 de dezembro de 2026." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          "O Strata é um aplicativo e uma ferramenta de terminal gratuitos, sob licença MIT, que, segundo o README, permitem usar grandes modelos abertos no seu computador e os expõem por APIs compatíveis com OpenAI e Anthropic. É atualizado com muita frequência e lista várias famílias de modelos. Por outro lado, todas as afirmações sobre velocidade, qualidade e privacidade são do projeto, o repositório tem três meses, o instalador para Windows não é assinado e o suporte depende da placa de vídeo. Serve a quem aceita acompanhar um projeto que muda rápido; para um histórico mais longo, compare o [Ollama](/pt/power-local-llm/ollama-review) ou o [llama.cpp](/pt/power-local-llm/llama-cpp-explained).",
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
  "[Strata no GitHub](https://github.com/Niko1221/Strata) — README, licença MIT, modelos e hardware compatível, consultado em 24 de dezembro de 2026.",
  "[Versão Strata v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — data de publicação e arquivos de instalação.",
  "[Guia de instalação](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) e [guia de modelos](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) — requisitos e memória.",
  "[Notas de segurança](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md) e [guia para Mac](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md) — tratamento de dados, permissões do agente e limites no Mac.",
],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)",
          "[Análise do Basalt: IA local para Nvidia Blackwell](/pt/power-local-llm/basalt-review)",
          '[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime local com um comando e uma grande biblioteca de modelos.',
          '[llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained) — o mecanismo de inferência em C++ por trás de muitas ferramentas locais.',
          '[Análise do KoboldCpp](/pt/power-local-llm/koboldcpp-review) — um wrapper do llama.cpp em arquivo único com interface web integrada.',
          '[Análise do Lucebox](/pt/power-local-llm/lucebox-review) — inferência local ajustada à mão para GPUs de consumo específicas.',
          '[Runtimes e servidores de LLM locais comparados](/pt/power-local-llm/local-llm-run-serve-compared) — a comparação da categoria de runtimes e servidores.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-04-23',
    theme: 'Overview & Reference',
    heroImage: '/images/strata-review-hero-ar.webp',
    title: 'مراجعة Strata: نموذج مفتوح بـ 125 مليار معامل على حاسوب ألعاب',
    seoTitle: "مراجعة Strata: ما تتحقق منه قبل التثبيت",
    intro:
      "Strata محرك وتطبيق سطح مكتب وأداة طرفية برخصة MIT، يشغّل نماذج مفتوحة كبيرة على حاسوبك الخاص بتوزيع العمل بين ذاكرة الرسوميات والذاكرة العشوائية وقرص SSD. تعكس هذه المراجعة ملف README وأدلة التثبيت والنماذج والأمان الخاصة بالمشروع والإصدار v0.2.42، كما اطّلعنا عليها في 24 ديسمبر 2026.",
    metaDescription:
      "مثبّت Strata على Windows غير موقّع، ووكيل المحادثة يقرأ الملفات دون استئذان. ما يجب فحصه أولًا، والذاكرة لكل نموذج، والبدائل.",
    twitterDescription:
      "مثبّت Strata على Windows غير موقّع، ووكيل المحادثة يقرأ الملفات دون استئذان. ما يجب فحصه أولًا، والذاكرة لكل نموذج، والبدائل.",
    audience:
      'من لديهم حاسوب ألعاب أو جهاز Mac بذاكرة كبيرة ويريدون معرفة ما يحتاجه Strata وكلفته وطريقة تثبيته وأي ادعاءات السرعة والخصوصية فيه لا تؤكدها المصادر.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Strata',
    targetKeywords: [
      'مراجعة strata',
      'تشغيل نموذج 125b على حاسوب ألعاب',
      'qwen3.8-flash-next محليًا',
      'محرك استدلال strata',
      'واجهة api محلية متوافقة مع openai',
      'strata مقابل ollama',
    ],
    current_hardware_mentioned: ['NVIDIA RTX GPU', 'AMD Radeon GPU', 'Intel Arc GPU', 'Mac with Apple Silicon', 'Ryzen AI Max'],
    leadAnswerBlock:
      "**Strata (الإصدار 0.2.42، الصادر في 24 ديسمبر 2026) تطبيق وأداة طرفية مجانيان برخصة MIT، يشغّلان نماذج مفتوحة كبيرة على حاسوبك ويقدّمانها للبرامج الأخرى عبر واجهة API محلية.** جميع ما يُقال هنا عن السرعة والجودة والخصوصية صادر عن المشروع؛ ولم تقم PromptQuorum بتثبيته أو اختباره.",
    quickAnswerTop: {
      ar: {
        question: 'ماذا أحتاج لتشغيل Strata؟',
        answer:
          "بطاقة رسوميات مدعومة أو جهاز Mac بمعالج Apple Silicon ونظام macOS 15 أو أحدث. تعتمد الذاكرة ومساحة القرص المطلوبتان على النموذج الذي تختاره. التطبيق نفسه مجاني.",
        bullets: [
  "يدعم أنظمة NVIDIA وAMD وIntel Arc وApple Silicon وDGX Spark، مع قيود تختلف حسب المنصة.",
  "يوفّر واجهتي API متوافقتين مع OpenAI وAnthropic لأدوات مثل Claude Code وCodex CLI وOpenCode.",
  "يسرد عدة عائلات من النماذج، من الحزم الصغيرة إلى الكبيرة جدًا.",
  "يُثبَّت بملف تطبيق واحد لكل نظام أو بأمر طرفي من سطر واحد.",
],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' }, { label: "قبل تثبيت Strata", anchor: 'before-you-install' },
      { label: 'ما هو Strata؟', anchor: 'what-is-strata' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'ما تحتاجه', anchor: 'requirements' },
      { label: 'الأسعار', anchor: 'pricing' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات التي أكدتها المصادر', anchor: 'key-features' },
      { label: 'أحجام النموذج بحسب الذاكرة', anchor: 'model-sizes' },
      { label: "السرعة: تقارير المستخدمين", anchor: 'speed' },
      { label: 'الخصوصية واستخدام الشبكة', anchor: 'privacy' },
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
          {
            type: 'one-sentence',
            text: "Strata محرك وتطبيق سطح مكتب برخصة MIT يشغّل نماذج مفتوحة كبيرة على حاسوبك.",
          },
          {
            type: 'plain-terms',
            text: 'يوزّع النموذج على بطاقة الرسوميات وذاكرة RAM والقرص SSD، ثم يجيب في نافذة دردشة أو عبر واجهة API محلية تستطيع أدوات أخرى استدعاءها.',
          },
        ],
        items: [
          "الصيانة: أُنشئ المستودع في 24 سبتمبر 2026 وصدر الإصدار 0.2.42 في 24 ديسمبر 2026؛ فالمشروع نشط جدًا لكن عمره ثلاثة أشهر فقط.",
          'الرخصة: MIT لـ Strata نفسه؛ ولكل ملف نموذج رخصته الخاصة.',
          'التكلفة: مجاني ودون حساب؛ والدعم طوعي.',
          'المثبّتات: مثبّت Windows غير موقّع رقميًا بعد، بحسب ملف README.',
          "الأساس: ملف README وأدلة المشروع وصفحة الإصدار، قُرئت في 24 ديسمبر 2026، دون اختبار عملي.",
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Strata ولم تختبره ولم تقِس أداءه. ما يرد أدناه عن السرعة والجودة والخصوصية هو من أقوال المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"قبل تثبيت Strata","content":"**تمر محادثات Strata عبر وكيل يعمل على ملفاتك، لذا اقرأ أوضاع الأذونات قبل أول محادثة.**","items":["ما لا يظهره التثبيت السريع: وفق [ملاحظات الأمان](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)، يقرأ الوضع الافتراضي Manual الملفات وينفّذ أوامر الاطّلاع فقط دون استئذان، ولا يقيّد مجلدُ المحادثة الوكيلَ.","قيد معروف: يذكر [دليل التثبيت](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) أن محرك Qwen يقرأ المطالبات على macOS 15 ببطء أكبر بكثير، وأنه لا يوجد مثبّت سطح مكتب لبطاقات Intel Arc.","احذر: مثبّت Windows غير موقّع رقميًا، ومفاتيح API المحفوظة للخدمات الخارجية غير مشفّرة، وتذكر الملاحظات أنه لم يجرِ تدقيق أمني خارجي.","البدائل: [Ollama](/ar/power-local-llm/ollama-review) أو [KoboldCpp](/ar/power-local-llm/koboldcpp-review) أو [llama.cpp](/ar/power-local-llm/llama-cpp-explained)."],"note":"اطّلعنا عليها في 24 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Strata أو اختباره."},
      overview: {
        id: 'what-is-strata',
        title: 'ما هو Strata؟',
        content: [
  "**Strata محرك استدلال وتطبيق سطح مكتب وعميل طرفي لتشغيل نماذج مفتوحة كبيرة محليًا.** يُنشر تحت حساب GitHub باسم Niko1221، ويسرد عدة عائلات من النماذج، منها نماذج Qwen وDeepSeek وMistral وMeta.",
  "وفق ملف README، توزّع حزمة النموذج أجزاءها على بطاقة الرسوميات أو الذاكرة العشوائية أو قرص SSD حسب الحاجة، لذا يمكن أن يكون النموذج أكبر من ذاكرة الرسوميات. يشرح المشروع الطريقة في [How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)، والشيفرة متاحة في [Niko1221/Strata](https://github.com/Niko1221/Strata).",
  "**النموذج المذكور في العنوان بحجم 125B هو Qwen3.8-Flash-Next.** تذكر [بطاقة النموذج من Qwen](https://huggingface.co/Qwen/Qwen3.8-Flash-Next) أنه يضم 125 مليار معامل، منها 6 مليارات نشطة لكل رمز. ويحدد [دليل النماذج](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) ما بين 37.6 و54.8 GB من الذاكرة العشوائية مع ذاكرة الرسوميات للحزم الأصلية الأربع (Q2_0 إلى IQ3_S)، إضافة إلى ما يحتاجه نظام التشغيل.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
  "**يُنزَّل Strata من صفحة Releases على GitHub، بمثبّت تطبيق واحد لكل نظام تشغيل.**",
],
        columns: ['النظام والبطاقة', 'التنزيل'],
        rows: [
  { "النظام والبطاقة": "Windows (x64)", "التنزيل": "[Strata-0.2.42-windows-x64-setup.exe](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-windows-x64-setup.exe)" },
  { "النظام والبطاقة": "Linux (x86-64)", "التنزيل": "[Strata-0.2.42-linux-x86_64.AppImage](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-linux-x86_64.AppImage)" },
  { "النظام والبطاقة": "Mac وApple Silicon (macOS 15+)", "التنزيل": "[Strata-0.2.42-macos-arm64.dmg](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-macos-arm64.dmg)" },
  { "النظام والبطاقة": "الطرفية، Linux وMac", "التنزيل": "[install.sh](https://github.com/Niko1221/Strata/releases/latest/download/install.sh) (سطر واحد من README)" },
  { "النظام والبطاقة": "الطرفية، Windows", "التنزيل": "[install.ps1](https://github.com/Niko1221/Strata/releases/latest/download/install.ps1) (سطر واحد من README)" },
  { "النظام والبطاقة": "الشيفرة المصدرية", "التنزيل": "[github.com/Niko1221/Strata](https://github.com/Niko1221/Strata)" },
  { "النظام والبطاقة": "ملاحظات الأمان والخصوصية", "التنزيل": "[docs/SAFETY.md](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)" },
],
        note: "الإصدار المُراجَع: 0.2.42، المنشور في 24 ديسمبر 2026 وفق صفحة الإصدار على GitHub، وهو آخر تحديث للمشروع وقت التحقق. على Windows وLinux ينزّل التطبيق عند أول تشغيل المحرك المناسب لبطاقة الرسوميات لديك. مثبّت Windows غير موقّع رقميًا، لذا يعرض Windows رسالة \"Windows protected your PC\".",
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
  "**يحتاج Strata إلى بطاقة رسوميات مدعومة أو جهاز Mac بمعالج Apple Silicon، وإلى ذاكرة ومساحة قرص تعتمدان على النموذج.** كما تحتاج معالجات x86-64 إلى AVX2 وFMA وF16C للمحركات الجاهزة.",
],
        columns: ['الجهاز', 'الدعم بحسب README'],
        rows: [
  { "الجهاز": "NVIDIA", "الدعم بحسب README": "GeForce RTX من الفئة 20 إلى 50؛ ولبطاقات GTX 10 وTesla P40 وV100 أدلة خاصة" },
  { "الجهاز": "AMD", "الدعم بحسب README": "Radeon RX 6700 إلى 6900 وRX 7600 إلى 7900 وRX 9060 و9070 وAI PRO R9700" },
  { "الجهاز": "Intel", "الدعم بحسب README": "Arc من فئة B وArc Pro B70؛ وفق دليل التثبيت على Linux ومن الطرفية فقط" },
  { "الجهاز": "Apple Silicon", "الدعم بحسب README": "M1 أو أحدث مع macOS 15 أو أحدث؛ أجهزة Mac بمعالج Intel لا تشغّله" },
  { "الجهاز": "Ryzen AI Max (Strix Halo)", "الدعم بحسب README": "Windows وLinux؛ تُحتسب الذاكرة الموحّدة مرة واحدة" },
  { "الجهاز": "NVIDIA DGX Spark", "الدعم بحسب README": "Linux ARM64، من الطرفية فقط (دون تطبيق سطح مكتب)" },
],
        note: "يختلف الدعم حسب النموذج والمنصة؛ راجع دليل المشروع الخاص ببطاقتك قبل تنزيل نموذج كبير.",
      },
      pricing: {
        id: 'pricing',
        title: 'الأسعار',
        content: [
          '**Strata مجاني: يذكر ملف README رخصة MIT ودون الحاجة إلى حساب.**',
        ],
        columns: ['البند', 'التكلفة (USD)'],
        rows: [
          { 'البند': 'التطبيق والطرفية والمحرك', 'التكلفة (USD)': '$0 (رخصة MIT)' },
          { 'البند': 'ملفات النموذج', 'التكلفة (USD)': 'لا سعر مذكور؛ تسري رخصها الخاصة' },
          { 'البند': 'دعم المشروع', 'التكلفة (USD)': 'اختياري عبر [Buy Me a Coffee](https://buymeacoffee.com/strataengine)' },
        ],
        note: "قُرئ من ملف README في 24 ديسمبر 2026. التكلفة الحقيقية هي مساحة القرص ووقت تنزيل النموذج؛ ويعتمد الحجم على النموذج، من نحو 10 غيغابايت إلى أكثر من 100 غيغابايت.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
  "**تتبع الخطوات دليل التثبيت الخاص بالمشروع؛ ولم تنفّذها PromptQuorum.**",
],
        numberedItems: [
          {
            title: 'قارن حاسوبك بالمتطلبات',
            whyItMatters: 'تحقق من بطاقة الرسوميات بالجدول أعلاه، ومن الذاكرة ومساحة القرص حسب النموذج الذي تريده.',
          },
          {
            title: 'نزّل المثبّت المناسب لنظامك وبطاقتك',
            whyItMatters: 'اختر الملف المطابق من جدول «كيف تحصل عليه». ويمكن لمستخدمي الطرفية تشغيل السكربت ذي السطر الواحد ثم بدء Strata بالأمر `strata launch`.',
          },
          {
            title: 'ثبّت ودع التطبيق يقرأ حاسوبك',
            whyItMatters: "على Windows وLinux يعرض التطبيق أولًا محرك بطاقة الرسوميات لديك؛ ثم اختر نموذجًا ومجلد تخزينه ودعه يُنزَّل.",
          },
          {
            title: 'انتظر أثناء التحميل الأول',
            whyItMatters: "وفق دليل التثبيت، قد يستغرق التشغيل الأول وقتًا للتحقق من ملفات النموذج الكبيرة وتجهيزها؛ ولا يوجد وقت ثابت للبدء.",
          },
          {
            title: 'تحدّث، أو اربط أدواتك الأخرى',
            whyItMatters: 'استخدم صفحة الدردشة في التطبيق، أو شغّل `strata connect` لطباعة إعدادات OpenCode وCodex CLI وClaude Code وغيرها.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره ملف README أو وثائق المشروع.**',
        ],
        items: [
  "**واجهة API محلية.** واجهتان متوافقتان مع OpenAI وAnthropic؛ ويعرض `strata connect` خطوات الإعداد لأداة البرمجة لديك.",
  "**الصور.** لعدة نماذج مدرجة إضافة رؤية لقراءة الصور.",
  "**تطبيق المحادثة.** تمر المحادثات عبر وكيل يستطيع قراءة الملفات وتشغيل الأوامر والبحث في الويب؛ وفي الوضع الافتراضي Manual تتطلب التغييرات موافقتك.",
  "**عدة بطاقات.** يوثّق المشروع [إعدادات تعدد وحدات GPU](https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md).",
  "**الطرفية.** يسأل `strata launch` عن النموذج والسياق ومجلد التخزين والوصول؛ ويعرض `--plan` ما ينقص قبل التنزيل.",
],
      },
      modelSizes: {
        id: 'model-sizes',
        title: 'أحجام النموذج بحسب الذاكرة',
        content: [
  "**النموذج هو ما يحدد مقدار الذاكرة المطلوبة.** هذه أرقام ملف README وليست قياساتنا.",
],
        columns: [
  "النموذج",
  "الذاكرة وفق المشروع",
],
        rows: [
  { "النموذج": "Qwen4-35B-A3B", "الذاكرة وفق المشروع": "يبدأ على بطاقة 6 غيغابايت أو Mac بذاكرة 16 غيغابايت؛ الحزم من 11.49 إلى 28.08 غيغابايت" },
  { "النموذج": "Mistral 5 NemoChonk Nano", "الذاكرة وفق المشروع": "يبدأ على بطاقة 8 غيغابايت؛ الحزم 35.53 أو 47.22 GiB" },
  { "النموذج": "Meta Muse-Glimmer 1.5 30B", "الذاكرة وفق المشروع": "يناسب بطاقات من 11 إلى 32 غيغابايت؛ والأصغر تستعين بالذاكرة العشوائية" },
  { "النموذج": "DeepSeek-V4.1-Flash", "الذاكرة وفق المشروع": "بطاقات 12 غيغابايت أو أكبر؛ الحزم من 96.71 GiB فأكثر" },
  { "النموذج": "Qwen3.8-Flash-Next", "الذاكرة وفق المشروع": "من 37.6 إلى 54.8 غيغابايت من RAM مع VRAM (أحجام ISTA-DASLab)" },
  { "النموذج": "Tencent Hy4-Flash", "الذاكرة وفق المشروع": "من 64 إلى 128 غيغابايت RAM مع بطاقة من 8 إلى 16 غيغابايت" },
  { "النموذج": "Ling 3.2 Air", "الذاكرة وفق المشروع": "96 غيغابايت RAM أو أكثر، أو 128 غيغابايت ذاكرة موحّدة" },
  { "النموذج": "Inkling 2 Mini", "الذاكرة وفق المشروع": "تكفي بطاقة 4 غيغابايت للبدء؛ الحزم من نحو 10 إلى 19 غيغابايت" },
],
        note: "أحجام البطاقات هي ما يذكره README بعبارتي \"يبدأ على\" و\"يناسب\"؛ والذاكرة الأكبر أسرع. أرقام Qwen3.8-Flash-Next مأخوذة من [دليل النماذج](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md)، الذي يذكر أيضًا نسخة للبرمجة بنحو 32 غيغابايت RAM مع بطاقة مناسبة.",
      },
      speed: {
        id: 'speed',
        title: "السرعة: تقارير المستخدمين",
        content: [
  "**لم يعد ملف README ينشر جداول للسرعة. ما يلي تقريران من مستخدمين ضمن [اختبارات المجتمع](https://github.com/Niko1221/Strata/blob/main/docs/COMMUNITY_BENCHMARKS.md) التابعة للمشروع، وليسا من قياساتنا.** كلاهما يشغّل Qwen3.8-Flash-Next. سجّلت بطاقة Radeon VII بسعة 16 GB سرعة إخراج 24.7 رمزًا في الثانية مع سياق 8,192 رمزًا (4 ديسمبر 2026). وسجّلت RX 9070 XT بسعة 16 GB مع 31.6 GB من الذاكرة، وهي تقرأ أجزاء من النموذج من قرص SATA SSD، من 80 إلى 133 رمزًا في الثانية مع حزمة Gyro-S الأصغر، و119 ثانية حتى أول رمز لموجّه من 120K رمز (6 ديسمبر 2026).",
],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تقول ملاحظات الأمان في Strata إن المحادثات والمطالبات والملفات والصور والنماذج تبقى على حاسوبك، وإنه لا قياس عن بُعد ولا حساب، وإن بدء النموذج أو تشغيله لا ينزّل أي شيء.** وتضيف أنه بعد تنزيل النموذج يعمل Strata دون إنترنت، وأن الخادم يستمع على حاسوبك فقط ما لم تمنح أجهزة أخرى حق الوصول بمفتاح API.',
          'بحسب الملاحظات نفسها، لا يُستخدم الإنترنت إلا عند طلبك: تنزيلات النموذج والمحرك وتحديثات التطبيق من Hugging Face وGitHub Releases، وبحث الوكيل على الويب (DuckDuckGo ثم Bing مصدرًا ثانيًا) وصفحات الويب، وخدمات النماذج الخارجية التي تضيفها، ونفق Cloudflare إن فعّلته. ويرسل البحث على الويب كلمات البحث خارج حاسوبك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تقول الملاحظات إنها مستمدة من قراءة شيفرة هذا الإصدار، لكنها أقوال المشرف على المشروع. ولم تدقق PromptQuorum الشيفرة ولا حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          "**أصحاب حاسوب ألعاب حديث أو Mac بذاكرة كبيرة** ممن يريدون نماذج مفتوحة كبيرة دون استئجار خادم.",
          '**المطورون الذين يستخدمون Claude Code أو Codex CLI أو OpenCode** ويريدون نقطة وصول محلية بأسلوب OpenAI أو Anthropic.',
          '**من يريدون إبقاء محادثاتهم على أجهزتهم،** بحسب ملاحظات الأمان في المشروع.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة عمليًا.** لم تشغّل PromptQuorum تطبيق Strata، لذا فجودة الإجابات وأرقام السرعة وادعاء مطابقة النموذج الكامل كلها من أقوال المشروع.',
          '**فحوص الخصوصية والتنزيل.** لم تُقارن عبارات غياب القياس عن بُعد والعمل دون اتصال والتحديثات الموقّعة بالشيفرة أو بحركة الشبكة.',
          "**النضج.** يعود المستودع إلى 24 سبتمبر 2026 وكانت فيه 1766 مشكلة مفتوحة في 26 ديسمبر 2026 (دون طلبات السحب)؛ ويختلف الدعم بين NVIDIA وAMD وIntel Arc وMac.",
          "**اختيار النماذج.** يعرض README مجموعته الخاصة من العائلات والحزم؛ تأكّد أن النموذج الذي تريده ضمنها.",
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الرخصة', 'الفرق الأبرز'],
        rows: [
          { 'التطبيق': '[Ollama](/ar/power-local-llm/ollama-review)', 'المنصات': 'Windows وmacOS وLinux', 'السعر / الرخصة': 'مجاني / MIT', 'الفرق الأبرز': "تثبيت بأمر واحد ومكتبة نماذج عامة واسعة" },
          { 'التطبيق': '[llama.cpp](/ar/power-local-llm/llama-cpp-explained)', 'المنصات': 'Windows وmacOS وLinux', 'السعر / الرخصة': 'مجاني / MIT', 'الفرق الأبرز': "محرك C++ عام خلف أدوات كثيرة؛ ويستخدم Strata نصوصه لتجهيز النماذج" },
          { 'التطبيق': '[KoboldCpp](/ar/power-local-llm/koboldcpp-review)', 'المنصات': 'Windows وLinux وmacOS', 'السعر / الرخصة': 'مجاني / AGPL 3.0', 'الفرق الأبرز': 'غلاف خفيف لـ llama.cpp مع واجهة ويب مدمجة' },
          { 'التطبيق': '[Lucebox](/ar/power-local-llm/lucebox-review)', 'المنصات': 'Linux', 'السعر / الرخصة': 'مجاني / Apache-2.0', 'الفرق الأبرز': 'نوى مضبوطة يدويًا وفك ترميز استباقي لبطاقات رسوميات استهلاكية محددة' },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Strata دون بطاقة رسوميات؟',
            a: "يشترط دليل التثبيت بطاقة رسوميات مدعومة أو Mac بمعالج Apple Silicon؛ ولا يصف تشغيلًا على المعالج وحده.",
          },
          {
            q: 'هل يمكنني استخدام Strata مع Claude Code؟',
            a: "نعم وفق README، عبر الواجهة المتوافقة مع Anthropic؛ ويعرض `strata connect` الإعداد. تأتي الإجابات من النموذج المحلي الذي حمّلته، لا من نموذج Claude.",
          },
          {
            q: 'هل يمكنني الوصول إليه من هاتفي أو من حاسوب آخر؟',
            a: "وفق ملاحظات الأمان، لا يستمع الخادم افتراضيًا إلا على حاسوبك؛ وإذا اخترت وصولًا أوسع في `strata launch` فإنه ينشئ مفتاح API.",
          },
          {
            q: 'هل مثبّت Windows آمن للتشغيل؟',
            a: "يقول المشروع إن مثبّت Windows غير موقّع رقميًا بعد. ويتحقق التثبيت بسطر واحد من بصمة SHA-256 مأخوذة من الإصدار نفسه. ولم تتحقق PromptQuorum من أي منهما.",
          },
          { q: "ما أحدث إصدار من Strata؟", a: "أحدث إصدار على GitHub هو [v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42)، المنشور في 24 ديسمبر 2026. تم التحقق في 24 ديسمبر 2026." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          "Strata تطبيق وأداة طرفية مجانيان برخصة MIT يتيحان، وفق ملف README، استخدام نماذج مفتوحة كبيرة على حاسوبك ويقدّمانها عبر واجهات متوافقة مع OpenAI وAnthropic. يُحدَّث كثيرًا جدًا ويسرد عدة عائلات من النماذج. في المقابل، جميع ما يُقال عن السرعة والجودة والخصوصية صادر عن المشروع، وعمر المستودع ثلاثة أشهر، ومثبّت Windows غير موقّع، والدعم يختلف حسب بطاقة الرسوميات. يناسب من يقبل متابعة مشروع سريع التغير؛ ومن يريد سجلًا أطول يمكنه مقارنة [Ollama](/ar/power-local-llm/ollama-review) أو [llama.cpp](/ar/power-local-llm/llama-cpp-explained).",
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
  "[Strata على GitHub](https://github.com/Niko1221/Strata) — ملف README ورخصة MIT والنماذج والعتاد المدعوم، اطّلعنا عليه في 24 ديسمبر 2026.",
  "[إصدار Strata v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — تاريخ النشر وملفات التثبيت.",
  "[دليل التثبيت](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md) و[دليل النماذج](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) — المتطلبات وأرقام الذاكرة.",
  "[ملاحظات الأمان](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md) و[دليل Mac](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md) — معالجة البيانات وصلاحيات الوكيل وقيود Mac.",
],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)",
          "[مراجعة Basalt: محرك لبطاقات Nvidia Blackwell](/ar/power-local-llm/basalt-review)",
          '[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل محلية بأمر واحد مع مكتبة نماذج كبيرة.',
          '[شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained) — محرك الاستدلال بلغة C++ وراء أدوات محلية كثيرة.',
          '[مراجعة KoboldCpp](/ar/power-local-llm/koboldcpp-review) — غلاف أحادي الملف لـ llama.cpp مع واجهة ويب مدمجة.',
          '[مراجعة Lucebox](/ar/power-local-llm/lucebox-review) — استدلال محلي مضبوط يدويًا لبطاقات رسوميات استهلاكية محددة.',
          '[مقارنة أدوات التشغيل والخدمة للنماذج المحلية](/ar/power-local-llm/local-llm-run-serve-compared) — مقارنة الفئة لبيئات التشغيل والخوادم.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-04-23',
    theme: 'Overview & Reference',
    heroImage: '/images/strata-review-hero-zh.webp',
    title: 'Strata 评测：在游戏电脑上运行 125B 参数开源模型',
    seoTitle: "Strata 评测：安装前要确认什么",
    intro:
      "Strata 是一款采用 MIT 许可证的引擎、桌面应用和终端工具。它把工作分配给显存、内存和 SSD，让大型开源模型在你自己的电脑上运行。本评测依据项目的 README、安装、模型与安全指南以及 v0.2.42 版本，核对日期为 2026年12月24日。",
    metaDescription:
      "Strata 的 Windows 安装包未签名，其聊天代理读取文件时不会询问。本页介绍安装前应检查的事项、各模型所需内存，以及 Ollama 等替代方案。",
    twitterDescription:
      "Strata 的 Windows 安装包未签名，其聊天代理读取文件时不会询问。本页介绍安装前应检查的事项、各模型所需内存，以及 Ollama 等替代方案。",
    audience:
      '拥有游戏电脑或大内存 Mac，想了解 Strata 的配置要求、费用、安装方式，以及哪些速度和隐私说法在来源中未能证实的读者。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Strata 评测',
    targetKeywords: [
      'strata 评测',
      '游戏电脑运行 125b 模型',
      'qwen3.8-flash-next 本地部署',
      'strata 推理引擎',
      '本地 openai 兼容 api',
      'strata 与 ollama 对比',
    ],
    current_hardware_mentioned: ['NVIDIA RTX GPU', 'AMD Radeon GPU', 'Intel Arc GPU', 'Mac with Apple Silicon', 'Ryzen AI Max'],
    leadAnswerBlock:
      "**Strata（0.2.42 版，2026年12月24日发布）是一款免费、采用 MIT 许可证的应用和终端工具，可在你自己的电脑上运行大型开源模型，并通过本地 API 提供给其他程序。** 文中有关速度、质量和隐私的说法均来自项目方；PromptQuorum 未安装或测试过它。",
    quickAnswerTop: {
      zh: {
        question: '运行 Strata 需要什么？',
        answer:
          "你需要一块受支持的显卡，或一台运行 macOS 15 及以上的 Apple Silicon Mac。内存和磁盘需求取决于所选模型。应用本身免费。",
        bullets: [
  "支持 NVIDIA、AMD、Intel Arc、Apple Silicon 和 DGX Spark 系统，各平台有不同限制。",
  "提供兼容 OpenAI 和 Anthropic 的 API，可用于 Claude Code、Codex CLI、OpenCode 等工具。",
  "列出多个模型系列，从小型模型包到超大型模型包。",
  "每个系统一个应用安装文件，或用一行终端命令安装。",
],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' }, { label: "安装 Strata 之前", anchor: 'before-you-install' },
      { label: 'Strata 是什么？', anchor: 'what-is-strata' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '配置要求', anchor: 'requirements' },
      { label: '定价', anchor: 'pricing' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '来源已证实的功能', anchor: 'key-features' },
      { label: '按内存选择模型大小', anchor: 'model-sizes' },
      { label: "速度：社区用户报告", anchor: 'speed' },
      { label: '隐私与网络使用', anchor: 'privacy' },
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
          {
            type: 'one-sentence',
            text: "Strata 是一款采用 MIT 许可证的引擎和桌面应用，可在你自己的电脑上运行大型开源模型。",
          },
          {
            type: 'plain-terms',
            text: '它把模型分摊到你的显卡、内存和 SSD 上，然后通过聊天窗口或其他工具可调用的本地 API 作答。',
          },
        ],
        items: [
          "维护情况：仓库创建于 2026年9月24日，0.2.42 版发布于 2026年12月24日。项目非常活跃，但只有三个月历史。",
          '许可证：Strata 本身采用 MIT；每个模型文件各有自己的许可证。',
          '费用：免费，无需账号；支持项目属自愿。',
          '安装程序：据 README，Windows 安装程序尚未代码签名。',
          "依据：2026年12月24日查阅的 README、项目指南和版本发布页面，未做实机测试。",
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、测试或评测 Strata。下文关于速度、质量和隐私的说法均来自项目方。',
          },
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"安装 Strata 之前","content":"**Strata 的对话由会处理你文件的代理执行，因此首次对话前请先了解它的权限模式。**","items":["快速安装时看不到的内容：据[安全说明](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)，默认的 Manual 模式读取文件和执行只读命令时不会询问，对话文件夹也不会限制代理的访问范围。","已知限制：[安装指南](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md)称，在 macOS 15 上 Qwen 引擎读取提示词要慢得多，Intel Arc 也没有桌面安装包。","注意：Windows 安装包没有代码签名，保存的外部服务 API 密钥未加密，且说明称尚未进行过外部安全审计。","替代方案：[Ollama](/zh/power-local-llm/ollama-review)、[KoboldCpp](/zh/power-local-llm/koboldcpp-review) 或 [llama.cpp](/zh/power-local-llm/llama-cpp-explained)。"],"note":"查阅日期：2026年12月24日；PromptQuorum 未安装或测试 Strata。"},
      overview: {
        id: 'what-is-strata',
        title: 'Strata 是什么？',
        content: [
  "**Strata 是一个用于在本地运行大型开源模型的推理引擎、桌面应用和终端客户端。** 它发布在 GitHub 账号 Niko1221 下，列出多个模型系列，包括 Qwen、DeepSeek、Mistral 和 Meta 的模型。",
  "据 README 介绍，一个模型包会按需要把各部分放在显卡、内存或 SSD 上，因此模型可以大于显存。项目在 [How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md) 中说明了原理，代码位于 [Niko1221/Strata](https://github.com/Niko1221/Strata)。",
  "**标题中的 125B 模型是 Qwen3.8-Flash-Next。**据 [Qwen 模型卡](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)，它有 1250 亿参数，每个 token 激活 60 亿。[模型指南](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md)列出四个原版包（Q2_0 至 IQ3_S）需要内存加显存合计 37.6 至 54.8 GB，操作系统占用另计。",
],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
  "**Strata 从 GitHub 的 Releases 页面下载，每个操作系统一个应用安装包。**",
],
        columns: ['系统与显卡', '下载'],
        rows: [
  { "系统与显卡": "Windows (x64)", "下载": "[Strata-0.2.42-windows-x64-setup.exe](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-windows-x64-setup.exe)" },
  { "系统与显卡": "Linux (x86-64)", "下载": "[Strata-0.2.42-linux-x86_64.AppImage](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-linux-x86_64.AppImage)" },
  { "系统与显卡": "Mac，Apple Silicon（macOS 15+）", "下载": "[Strata-0.2.42-macos-arm64.dmg](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-macos-arm64.dmg)" },
  { "系统与显卡": "终端，Linux 和 Mac", "下载": "[install.sh](https://github.com/Niko1221/Strata/releases/latest/download/install.sh)（README 中的单行命令）" },
  { "系统与显卡": "终端，Windows", "下载": "[install.ps1](https://github.com/Niko1221/Strata/releases/latest/download/install.ps1)（README 中的单行命令）" },
  { "系统与显卡": "源代码", "下载": "[github.com/Niko1221/Strata](https://github.com/Niko1221/Strata)" },
  { "系统与显卡": "安全与隐私说明", "下载": "[docs/SAFETY.md](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)" },
],
        note: "评测版本：0.2.42，据 GitHub 版本页面发布于 2026年12月24日，是核对时最新的上游更新。在 Windows 和 Linux 上，应用首次启动时会下载适合你显卡的引擎。Windows 安装包没有代码签名，因此 Windows 会显示“Windows protected your PC”。",
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
  "**Strata 需要受支持的显卡或 Apple Silicon Mac，内存和磁盘空间取决于模型。** 使用预编译引擎的 x86-64 处理器还需支持 AVX2、FMA 和 F16C。",
],
        columns: ['电脑', 'README 中的支持情况'],
        rows: [
  { "电脑": "NVIDIA", "README 中的支持情况": "GeForce RTX 20 至 50 系列；GTX 10、Tesla P40 和 V100 有单独指南" },
  { "电脑": "AMD", "README 中的支持情况": "Radeon RX 6700 至 6900、RX 7600 至 7900、RX 9060 和 9070、AI PRO R9700" },
  { "电脑": "Intel", "README 中的支持情况": "Arc B 系列和 Arc Pro B70；安装指南称仅支持 Linux 终端" },
  { "电脑": "Apple Silicon", "README 中的支持情况": "M1 及以上、macOS 15 及以上；Intel Mac 无法运行" },
  { "电脑": "Ryzen AI Max（Strix Halo）", "README 中的支持情况": "Windows 和 Linux；统一内存只计一次" },
  { "电脑": "NVIDIA DGX Spark", "README 中的支持情况": "Linux ARM64，仅终端（无桌面应用）" },
],
        note: "支持情况因模型和平台而异；下载大型模型前，请先查看项目中针对你显卡的指南。",
      },
      pricing: {
        id: 'pricing',
        title: '定价',
        content: [
          '**Strata 免费：README 称其采用 MIT 许可，无需账号。**',
        ],
        columns: ['项目', '费用（USD）'],
        rows: [
          { '项目': '应用、终端和引擎', '费用（USD）': '$0（MIT 许可）' },
          { '项目': '模型文件', '费用（USD）': '未列出价格；适用各自的许可证' },
          { '项目': '支持项目', '费用（USD）': '可选，通过 [Buy Me a Coffee](https://buymeacoffee.com/strataengine)' },
        ],
        note: "2026年12月24日查阅 README。真正的成本是模型下载占用的磁盘和时间；大小取决于模型，从约 10 GB 到超过 100 GB。",
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
  "**以下步骤依据项目的安装指南，PromptQuorum 未实际执行。**",
],
        numberedItems: [
          {
            title: '对照配置要求检查你的电脑',
            whyItMatters: '先对照上表核对显卡，再按想用的模型核对内存和磁盘空间。',
          },
          {
            title: '下载适合你的系统和显卡的安装程序',
            whyItMatters: '从“获取方式”表中选择对应的文件。终端用户可改为运行单行脚本，然后用 `strata launch` 启动 Strata。',
          },
          {
            title: '安装，并让应用读取你的电脑配置',
            whyItMatters: "在 Windows 和 Linux 上，应用会先提供适合你显卡的引擎；然后选择模型和存储文件夹，等待下载完成。",
          },
          {
            title: '等待首次加载完成',
            whyItMatters: "安装指南称，首次启动需要检查并准备大型模型文件，可能耗时较长；没有固定的启动时间。",
          },
          {
            title: '开始聊天，或连接你的其他工具',
            whyItMatters: '使用应用的聊天页面，或运行 `strata connect`，为 OpenCode、Codex CLI、Claude Code 等工具打印设置。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自 README 或项目文档。**',
        ],
        items: [
  "**本地 API。** 提供兼容 OpenAI 和 Anthropic 的 API；`strata connect` 显示编程工具的配置方法。",
  "**图片。** 所列的多个模型带有用于读取图片的视觉附加文件。",
  "**聊天应用。** 对话由一个可读取文件、运行命令和搜索网页的代理处理；默认的 Manual 模式下，修改操作需要你批准。",
  "**多显卡。** 项目提供 [多 GPU 配置说明](https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md)。",
  "**终端。** `strata launch` 会询问模型、上下文、存储文件夹和访问范围；`--plan` 可在下载前列出缺少的内容。",
],
      },
      modelSizes: {
        id: 'model-sizes',
        title: '按内存选择模型大小',
        content: [
  "**需要多少内存由模型决定。** 以下为 README 给出的数字，并非本站实测。",
],
        columns: [
  "模型",
  "项目给出的内存需求",
],
        rows: [
  { "模型": "Qwen4-35B-A3B", "项目给出的内存需求": "6 GB 显卡或 16 GB Mac 即可启动；模型包 11.49 至 28.08 GB" },
  { "模型": "Mistral 5 NemoChonk Nano", "项目给出的内存需求": "8 GB 显卡即可启动；模型包 35.53 或 47.22 GiB" },
  { "模型": "Meta Muse-Glimmer 1.5 30B", "项目给出的内存需求": "适合 11 至 32 GB 显卡；更小的显卡会借用内存" },
  { "模型": "DeepSeek-V4.1-Flash", "项目给出的内存需求": "12 GB 及以上显卡；模型包 96.71 GiB 起" },
  { "模型": "Qwen3.8-Flash-Next", "项目给出的内存需求": "内存加显存 37.6 至 54.8 GB（ISTA-DASLab 版本）" },
  { "模型": "Tencent Hy4-Flash", "项目给出的内存需求": "64 至 128 GB 内存加 8 至 16 GB 显卡" },
  { "模型": "Ling 3.2 Air", "项目给出的内存需求": "96 GB 及以上内存，或 128 GB 统一内存" },
  { "模型": "Inkling 2 Mini", "项目给出的内存需求": "4 GB 显卡即可启动；模型包约 10 至 19 GB" },
],
        note: "显卡容量是 README 中“可启动”或“可容纳”的说法，内存越多越快。Qwen3.8-Flash-Next 的数字来自[模型指南](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md)，其中还列出一个编程版本，配合合适的显卡约需 32 GB 内存。",
      },
      speed: {
        id: 'speed',
        title: "速度：社区用户报告",
        content: [
  "**README 已不再列出速度表。以下是项目[社区基准](https://github.com/Niko1221/Strata/blob/main/docs/COMMUNITY_BENCHMARKS.md)中的两份用户报告，并非本站实测。**两者运行的都是 Qwen3.8-Flash-Next。一张 16 GB 的 Radeon VII 在 8,192 token 上下文下报告输出速度为每秒 24.7 个 token（2026年12月4日）。一台 RX 9070 XT 16 GB、内存 31.6 GB 的机器从 SATA SSD 读取部分模型，使用较小的 Gyro-S 包，报告每秒 80 至 133 个 token，在 120K token 提示词下首个 token 需 119 秒（2026年12月6日）。",
],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**Strata 的安全说明称，聊天、提示词、文件、图片和模型都保留在你的电脑上，没有遥测，没有账号，启动或运行模型时绝不会下载任何内容。** 说明还称，模型下载完成后，Strata 无需联网即可运行；除非你用 API 密钥向其他设备开放访问，否则服务器只监听你自己的电脑。',
          '同一份说明称，只有在你提出要求时才会使用互联网：从 Hugging Face 和 GitHub Releases 下载模型、引擎和应用更新，智能体的网页搜索（DuckDuckGo，Bing 为第二来源）和网页访问，你自行添加的外部模型服务，以及你开启后的 Cloudflare 隧道。网页搜索会把搜索词发送到你的电脑之外。',
        ],
        callouts: [
          {
            type: 'note',
            text: '说明称内容来自对该版本代码的阅读，但这些都是维护者的说法。PromptQuorum 未审计代码或网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          "**拥有较新游戏电脑或大内存 Mac**、想在不租服务器的情况下使用大型开源模型的人。",
          '**使用 Claude Code、Codex CLI 或 OpenCode 的开发者**，想要本地的 OpenAI 或 Anthropic 风格端点。',
          '**希望聊天内容留在自己电脑上的人**，依据项目方的安全说明。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**实际质量与速度。** PromptQuorum 未运行 Strata，因此回答质量、速度数字以及与完整模型相当的说法均来自项目方。',
          '**隐私与下载核查。** 无遥测、可离线和更新签名的说法，未与代码或网络流量对照核实。',
          "**成熟度。** 仓库建于 2026年9月24日，2026年12月26日时有 1,766 个未关闭 issue（不含 pull request）；NVIDIA、AMD、Intel Arc 和 Mac 的支持程度不同。",
          "**模型选择。** README 列出的是项目自己的模型系列和模型包；请确认其中有你想用的模型。",
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          { '应用': '[Ollama](/zh/power-local-llm/ollama-review)', '平台': 'Windows、macOS、Linux', '价格 / 许可证': '免费 / MIT', '主要区别': "一条命令即可安装，通用模型库广泛" },
          { '应用': '[llama.cpp](/zh/power-local-llm/llama-cpp-explained)', '平台': 'Windows、macOS、Linux', '价格 / 许可证': '免费 / MIT', '主要区别': "众多工具背后的通用 C++ 引擎；Strata 使用其模型准备脚本" },
          { '应用': '[KoboldCpp](/zh/power-local-llm/koboldcpp-review)', '平台': 'Windows、Linux、macOS', '价格 / 许可证': '免费 / AGPL 3.0', '主要区别': '轻量的 llama.cpp 封装，内置网页界面' },
          { '应用': '[Lucebox](/zh/power-local-llm/lucebox-review)', '平台': 'Linux', '价格 / 许可证': '免费 / Apache-2.0', '主要区别': '针对特定消费级 GPU 手工调优的内核和推测解码' },
        ],
        note: '竞品信息变化较快；请在各应用自己的页面上确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Strata 没有显卡能用吗？',
            a: "安装指南要求受支持的显卡或 Apple Silicon Mac，没有介绍仅用 CPU 的运行方式。",
          },
          {
            q: '能在 Claude Code 中使用 Strata 吗？',
            a: "据 README 介绍，可以，通过兼容 Anthropic 的 API；`strata connect` 会显示配置方法。回答来自你加载的本地模型，而不是 Claude 模型。",
          },
          {
            q: '能从手机或另一台电脑访问吗？',
            a: "安全说明称，服务器默认只在本机监听；如果在 `strata launch` 中选择更大的访问范围，它会生成 API 密钥。",
          },
          {
            q: 'Windows 安装程序运行起来安全吗？',
            a: "项目表示 Windows 安装包尚未做代码签名。一行安装命令会用同一版本提供的 SHA-256 进行校验。PromptQuorum 未核实这两点。",
          },
          { q: "Strata 的最新版本是什么？", a: "GitHub 上的最新版本是 [v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42)，发布于 2026年12月24日。核对日期：2026年12月24日。" },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          "Strata 是一款免费、采用 MIT 许可证的应用和终端工具。据其 README，它能让大型开源模型在你自己的电脑上使用，并通过兼容 OpenAI 和 Anthropic 的 API 提供服务。它更新非常频繁，并列出多个模型系列。但有关速度、质量和隐私的说法均来自项目方，仓库只有三个月历史，Windows 安装包未签名，支持情况也因显卡而异。它适合愿意跟进快速变化项目的人；看重长期积累的读者可以比较 [Ollama](/zh/power-local-llm/ollama-review) 或 [llama.cpp](/zh/power-local-llm/llama-cpp-explained)。",
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
  "[GitHub 上的 Strata](https://github.com/Niko1221/Strata) — README、MIT 许可证、模型与支持的硬件，2026年12月24日查阅。",
  "[Strata v0.2.42 版本](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — 发布日期和安装文件。",
  "[安装指南](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md)和[模型指南](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) — 系统要求与内存数字。",
  "[安全说明](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)和 [Mac 指南](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md) — 数据处理、代理权限和 Mac 限制。",
],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)",
          "[Basalt 评测：面向 Blackwell 显卡的引擎](/zh/power-local-llm/basalt-review)",
          '[Ollama 评测](/zh/power-local-llm/ollama-review)：一条命令即可使用、模型库庞大的本地运行时。',
          '[llama.cpp 详解](/zh/power-local-llm/llama-cpp-explained)：众多本地工具背后的 C++ 推理引擎。',
          '[KoboldCpp 评测](/zh/power-local-llm/koboldcpp-review)：内置网页界面的单文件 llama.cpp 封装。',
          '[Lucebox 评测](/zh/power-local-llm/lucebox-review)：针对特定消费级 GPU 手工调优的本地推理。',
          '[本地 LLM 运行与服务工具对比](/zh/power-local-llm/local-llm-run-serve-compared)：运行时与服务器的分类对比。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-04-23',
    theme: 'Overview & Reference',
    heroImage: '/images/strata-review-hero-ko.webp',
    title: 'Strata 리뷰: 게이밍 PC에서 125B 파라미터 오픈 모델 실행',
    seoTitle: "Strata 리뷰: 설치 전에 확인할 점",
    intro:
      "Strata는 MIT 라이선스의 엔진, 데스크톱 앱, 터미널 도구입니다. 그래픽 메모리, RAM, SSD에 작업을 나눠 대형 오픈 모델을 내 컴퓨터에서 실행합니다. 이 리뷰는 2026년 12월 24일에 확인한 프로젝트의 README, 설치·모델·안전 가이드와 v0.2.42 릴리스를 바탕으로 합니다.",
    metaDescription:
      "Strata의 Windows 설치 파일은 서명되지 않았고 채팅 에이전트는 묻지 않고 파일을 읽습니다. 설치 전 확인 사항, 모델별 메모리, 대안을 정리했습니다.",
    twitterDescription:
      "Strata의 Windows 설치 파일은 서명되지 않았고 채팅 에이전트는 묻지 않고 파일을 읽습니다. 설치 전 확인 사항, 모델별 메모리, 대안을 정리했습니다.",
    audience:
      '게이밍 PC나 고용량 메모리 Mac을 가진 독자 가운데 Strata에 무엇이 필요한지, 비용은 얼마인지, 어떻게 설치하는지, 속도와 개인정보 보호에 관한 어떤 주장을 출처로 확인할 수 없는지 알고 싶은 분.',
    readTime: '9분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Strata 리뷰',
    targetKeywords: [
      'strata 리뷰',
      '게이밍 pc 125b 모델 실행',
      'qwen3.8-flash-next 로컬',
      'strata 추론 엔진',
      '로컬 openai 호환 api',
      'strata ollama 비교',
    ],
    current_hardware_mentioned: ['NVIDIA RTX GPU', 'AMD Radeon GPU', 'Intel Arc GPU', 'Mac with Apple Silicon', 'Ryzen AI Max'],
    leadAnswerBlock:
      "**Strata(버전 0.2.42, 2026년 12월 24일 출시)는 대형 오픈 모델을 내 컴퓨터에서 실행하고 로컬 API로 다른 프로그램에 제공하는 MIT 라이선스의 무료 앱이자 터미널 도구입니다.** 속도, 품질, 개인정보에 관한 내용은 모두 프로젝트 측 설명이며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    quickAnswerTop: {
      ko: {
        question: 'Strata를 실행하려면 무엇이 필요한가요?',
        answer:
          "지원되는 그래픽 카드 또는 macOS 15 이상의 Apple Silicon Mac이 필요합니다. 필요한 메모리와 디스크 용량은 선택한 모델에 따라 다릅니다. 앱 자체는 무료입니다.",
        bullets: [
  "NVIDIA, AMD, Intel Arc, Apple Silicon, DGX Spark를 지원하며 플랫폼별 제한이 있습니다.",
  "Claude Code, Codex CLI, OpenCode 같은 도구를 위한 OpenAI 호환 및 Anthropic 호환 API를 제공합니다.",
  "작은 모델 팩부터 아주 큰 팩까지 여러 모델 계열을 제공합니다.",
  "운영체제별 앱 파일 하나 또는 터미널 명령 한 줄로 설치합니다.",
],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' }, { label: "Strata를 설치하기 전에", anchor: 'before-you-install' },
      { label: 'Strata란?', anchor: 'what-is-strata' },
      { label: '입수 방법', anchor: 'get-it' },
      { label: '필요한 사양', anchor: 'requirements' },
      { label: '요금', anchor: 'pricing' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '출처로 확인된 기능', anchor: 'key-features' },
      { label: '메모리별 모델 크기', anchor: 'model-sizes' },
      { label: "속도: 커뮤니티 보고", anchor: 'speed' },
      { label: '개인정보 보호와 네트워크 사용', anchor: 'privacy' },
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
          {
            type: 'one-sentence',
            text: "Strata는 대형 오픈 모델을 내 컴퓨터에서 실행하는 MIT 라이선스의 엔진 겸 데스크톱 앱입니다.",
          },
          {
            type: 'plain-terms',
            text: '모델을 그래픽카드, RAM, SSD에 나누어 올린 뒤 채팅 창이나 다른 도구가 호출할 수 있는 로컬 API로 답변합니다.',
          },
        ],
        items: [
          "유지보수: 저장소는 2026년 9월 24일에 만들어졌고 0.2.42 버전은 2026년 12월 24일에 출시되었습니다. 매우 활발하지만 3개월밖에 되지 않은 프로젝트이며.",
          '라이선스: Strata 자체는 MIT이며, 각 모델 파일에는 자체 라이선스가 있습니다.',
          '비용: 무료이며 계정이 필요 없고, 후원은 자발적입니다.',
          '설치 프로그램: README에 따르면 Windows 설치 프로그램은 아직 코드 서명이 되어 있지 않습니다.',
          "근거: 2026년 12월 24일에 확인한 README, 프로젝트 가이드, 릴리스 페이지이며 직접 테스트하지 않았습니다.",
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Strata를 설치, 테스트, 벤치마크하지 않았습니다. 아래의 속도, 품질, 개인정보 보호에 관한 설명은 프로젝트 측의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Strata를 설치하기 전에","content":"**Strata의 채팅은 파일을 다루는 에이전트를 거치므로 첫 채팅 전에 권한 모드를 확인하십시오.**","items":["빠른 설치만으로는 알 수 없는 점: [안전 안내](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)에 따르면 기본값인 Manual 모드는 파일 읽기와 조회 전용 명령을 묻지 않고 실행하며, 채팅 폴더가 에이전트의 접근 범위를 제한하지 않습니다.","알려진 제한: [설치 가이드](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md)에 따르면 macOS 15에서는 Qwen 엔진의 프롬프트 읽기가 훨씬 느리고, Intel Arc용 데스크톱 설치 파일은 없습니다.","주의: Windows 설치 파일은 코드 서명이 없고, 외부 서비스용으로 저장한 API 키는 암호화되지 않으며, 안내에 따르면 외부 보안 감사를 받은 적이 없습니다.","대안: [Ollama](/ko/power-local-llm/ollama-review), [KoboldCpp](/ko/power-local-llm/koboldcpp-review), [llama.cpp](/ko/power-local-llm/llama-cpp-explained)."],"note":"2026년 12월 24일에 확인했습니다. PromptQuorum은 Strata를 설치하거나 테스트하지 않았습니다."},
      overview: {
        id: 'what-is-strata',
        title: 'Strata란?',
        content: [
  "**Strata는 대형 오픈 모델을 로컬에서 실행하기 위한 추론 엔진, 데스크톱 앱, 터미널 클라이언트입니다.** GitHub 계정 Niko1221에서 공개하며 Qwen, DeepSeek, Mistral, Meta 모델 등 여러 모델 계열을 제공합니다.",
  "README에 따르면 하나의 모델 팩이 필요에 따라 각 부분을 그래픽 카드, RAM, SSD에 배치하므로 모델이 그래픽 메모리보다 클 수 있습니다. 작동 방식은 [How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)에 설명되어 있고 코드는 [Niko1221/Strata](https://github.com/Niko1221/Strata)에 있습니다.",
  "**제목의 125B 모델은 Qwen3.8-Flash-Next입니다.** [Qwen 모델 카드](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)에 따르면 파라미터는 1,250억 개이며 토큰마다 60억 개가 활성화됩니다. [모델 가이드](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md)는 원본 팩 네 가지(Q2_0~IQ3_S)에 RAM과 그래픽 메모리를 합쳐 37.6~54.8GB를 제시합니다. 운영체제가 쓰는 몫은 별도입니다.",
],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
  "**Strata는 GitHub의 Releases 페이지에서 내려받으며, 앱 설치 파일은 운영체제마다 하나입니다.**",
],
        columns: ['시스템과 그래픽카드', '다운로드'],
        rows: [
  { "시스템과 그래픽카드": "Windows (x64)", "다운로드": "[Strata-0.2.42-windows-x64-setup.exe](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-windows-x64-setup.exe)" },
  { "시스템과 그래픽카드": "Linux (x86-64)", "다운로드": "[Strata-0.2.42-linux-x86_64.AppImage](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-linux-x86_64.AppImage)" },
  { "시스템과 그래픽카드": "Mac, Apple Silicon(macOS 15+)", "다운로드": "[Strata-0.2.42-macos-arm64.dmg](https://github.com/Niko1221/Strata/releases/download/v0.2.42/Strata-0.2.42-macos-arm64.dmg)" },
  { "시스템과 그래픽카드": "Terminal, Linux 및 Mac", "다운로드": "[install.sh](https://github.com/Niko1221/Strata/releases/latest/download/install.sh)(README의 한 줄 명령)" },
  { "시스템과 그래픽카드": "Terminal, Windows", "다운로드": "[install.ps1](https://github.com/Niko1221/Strata/releases/latest/download/install.ps1)(README의 한 줄 명령)" },
  { "시스템과 그래픽카드": "소스 코드", "다운로드": "[github.com/Niko1221/Strata](https://github.com/Niko1221/Strata)" },
  { "시스템과 그래픽카드": "안전 및 개인정보 안내", "다운로드": "[docs/SAFETY.md](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)" },
],
        note: "검토 버전: 0.2.42. GitHub 릴리스 페이지 기준 2026년 12월 24일 공개이며 확인 시점의 최신 업데이트입니다. Windows와 Linux에서는 앱이 첫 실행 때 그래픽 카드에 맞는 엔진을 내려받습니다. Windows 설치 파일은 코드 서명이 되어 있지 않아 \"Windows protected your PC\" 메시지가 표시됩니다.",
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
  "**Strata에는 지원되는 그래픽 카드 또는 Apple Silicon Mac이 필요하며, 메모리와 디스크 용량은 모델에 따라 다릅니다.** 사전 빌드 엔진을 쓰는 x86-64 프로세서는 AVX2, FMA, F16C도 지원해야 합니다.",
],
        columns: ['컴퓨터', 'README 기준 지원'],
        rows: [
  { "컴퓨터": "NVIDIA", "README 기준 지원": "GeForce RTX 20~50 시리즈. GTX 10, Tesla P40, V100은 별도 가이드가 있습니다" },
  { "컴퓨터": "AMD", "README 기준 지원": "Radeon RX 6700~6900, RX 7600~7900, RX 9060·9070, AI PRO R9700" },
  { "컴퓨터": "Intel", "README 기준 지원": "Arc B 시리즈와 Arc Pro B70. 설치 가이드에 따르면 Linux 터미널 전용입니다" },
  { "컴퓨터": "Apple Silicon", "README 기준 지원": "M1 이상, macOS 15 이상. Intel Mac에서는 실행되지 않습니다" },
  { "컴퓨터": "Ryzen AI Max (Strix Halo)", "README 기준 지원": "Windows와 Linux. 통합 메모리는 한 번만 계산합니다" },
  { "컴퓨터": "NVIDIA DGX Spark", "README 기준 지원": "Linux ARM64, 터미널 전용(데스크톱 앱 없음)" },
],
        note: "지원 범위는 모델과 플랫폼마다 다릅니다. 큰 모델을 내려받기 전에 사용 중인 카드의 프로젝트 가이드를 확인하십시오.",
      },
      pricing: {
        id: 'pricing',
        title: '요금',
        content: [
          '**Strata는 무료이며, README는 MIT 라이선스, 계정 불필요를 명시합니다.**',
        ],
        columns: ['항목', '비용(USD)'],
        rows: [
          { '항목': '앱, Terminal, 엔진', '비용(USD)': '$0(MIT 라이선스)' },
          { '항목': '모델 파일', '비용(USD)': '표기된 가격 없음, 자체 라이선스 적용' },
          { '항목': '프로젝트 후원', '비용(USD)': '선택 사항, [Buy Me a Coffee](https://buymeacoffee.com/strataengine)' },
        ],
        note: "2026년 12월 24일 README에서 확인했습니다. 실제 비용은 모델 다운로드에 드는 디스크 공간과 시간이며, 크기는 모델에 따라 약 10GB에서 100GB 이상입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
  "**아래 단계는 프로젝트의 설치 가이드를 따른 것이며 PromptQuorum은 실행하지 않았습니다.**",
],
        numberedItems: [
          {
            title: '내 PC를 요구 사양과 비교',
            whyItMatters: '그래픽 카드는 위 표로, 메모리와 디스크 공간은 원하는 모델 기준으로 확인합니다.',
          },
          {
            title: '내 시스템과 카드에 맞는 설치 파일 다운로드',
            whyItMatters: '입수 방법 표에서 맞는 파일을 고릅니다. Terminal 사용자는 한 줄 스크립트를 실행한 뒤 `strata launch`로 Strata를 시작할 수 있습니다.',
          },
          {
            title: '설치하고 앱이 PC를 읽도록 하기',
            whyItMatters: "Windows와 Linux에서는 앱이 먼저 그래픽 카드용 엔진을 안내합니다. 그다음 모델과 저장 폴더를 선택해 내려받습니다.",
          },
          {
            title: '첫 로딩이 끝날 때까지 기다리기',
            whyItMatters: "설치 가이드에 따르면 첫 실행은 큰 모델 파일을 확인하고 준비하느라 시간이 걸릴 수 있으며, 정해진 시작 시간은 없습니다.",
          },
          {
            title: '채팅하거나 다른 도구 연결',
            whyItMatters: '앱의 Chat 페이지를 쓰거나, `strata connect`를 실행해 OpenCode, Codex CLI, Claude Code 등의 설정을 출력합니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 README나 프로젝트 문서에서 확인한 내용입니다.**',
        ],
        items: [
  "**로컬 API.** OpenAI 호환 및 Anthropic 호환 API를 제공하며, `strata connect`가 코딩 도구 설정 방법을 보여 줍니다.",
  "**이미지.** 제공 모델 중 여러 개에 이미지를 읽는 비전 추가 파일이 있습니다.",
  "**채팅 앱.** 채팅은 파일을 읽고 명령을 실행하며 웹을 검색할 수 있는 에이전트를 거칩니다. 기본값인 Manual 모드에서는 변경 작업에 승인이 필요합니다.",
  "**여러 카드.** 프로젝트는 [멀티 GPU 구성](https://github.com/Niko1221/Strata/blob/main/docs/MULTI_GPU.md)을 안내합니다.",
  "**터미널.** `strata launch`는 모델, 컨텍스트, 저장 폴더, 접근 범위를 묻고, `--plan`은 다운로드 전에 부족한 항목을 보여 줍니다.",
],
      },
      modelSizes: {
        id: 'model-sizes',
        title: '메모리별 모델 크기',
        content: [
  "**필요한 메모리는 모델이 결정합니다.** 아래는 README의 수치이며 자체 측정값이 아닙니다.",
],
        columns: [
  "모델",
  "프로젝트 기준 메모리",
],
        rows: [
  { "모델": "Qwen4-35B-A3B", "프로젝트 기준 메모리": "6GB 카드 또는 16GB Mac에서 시작. 팩 11.49~28.08GB" },
  { "모델": "Mistral 5 NemoChonk Nano", "프로젝트 기준 메모리": "8GB 카드에서 시작. 팩 35.53 또는 47.22GiB" },
  { "모델": "Meta Muse-Glimmer 1.5 30B", "프로젝트 기준 메모리": "11~32GB 카드에 적합하며 더 작은 카드는 RAM도 사용합니다" },
  { "모델": "DeepSeek-V4.1-Flash", "프로젝트 기준 메모리": "12GB 이상 카드. 팩 96.71GiB부터" },
  { "모델": "Qwen3.8-Flash-Next", "프로젝트 기준 메모리": "RAM과 VRAM 합계 37.6~54.8GB(ISTA-DASLab 크기)" },
  { "모델": "Tencent Hy4-Flash", "프로젝트 기준 메모리": "RAM 64~128GB와 8~16GB 카드" },
  { "모델": "Ling 3.2 Air", "프로젝트 기준 메모리": "RAM 96GB 이상 또는 통합 메모리 128GB" },
  { "모델": "Inkling 2 Mini", "프로젝트 기준 메모리": "4GB 카드로 시작 가능. 팩 약 10~19GB" },
],
        note: "카드 용량은 README의 \"시작 가능\" 또는 \"적합\" 표기이며 메모리가 많을수록 빠릅니다. Qwen3.8-Flash-Next 수치는 [모델 가이드](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md)에서 가져왔고, 가이드에는 알맞은 카드와 약 32GB RAM으로 쓰는 코딩용 버전도 있습니다.",
      },
      speed: {
        id: 'speed',
        title: "속도: 커뮤니티 보고",
        content: [
  "**README에는 더 이상 속도 표가 없습니다. 아래는 프로젝트의 [커뮤니티 벤치마크](https://github.com/Niko1221/Strata/blob/main/docs/COMMUNITY_BENCHMARKS.md)에 올라온 사용자 보고 두 건이며 당사의 측정이 아닙니다.** 둘 다 Qwen3.8-Flash-Next를 실행했습니다. Radeon VII 16GB는 8,192토큰 컨텍스트에서 초당 24.7토큰의 출력 속도를 보고했습니다(2026년 12월 4일). RAM 31.6GB와 RX 9070 XT 16GB 구성은 모델 일부를 SATA SSD에서 읽으며, 더 작은 Gyro-S 팩으로 초당 80~133토큰, 120K 토큰 프롬프트에서 첫 토큰까지 119초를 보고했습니다(2026년 12월 6일).",
],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 네트워크 사용',
        content: [
          '**Strata의 안전 안내에 따르면 채팅, 프롬프트, 파일, 이미지, 모델은 내 PC에 남고, 원격 측정과 계정이 없으며, 모델을 시작하거나 실행할 때 아무것도 다운로드하지 않습니다.** 안내는 또한 모델을 내려받은 뒤에는 인터넷 없이 실행되며, API 키로 다른 기기에 접근을 허용하지 않는 한 서버는 내 PC에서만 수신한다고 덧붙입니다.',
          '같은 안내에 따르면 인터넷은 사용자가 요청할 때만 쓰입니다. Hugging Face와 GitHub Releases에서 받는 모델, 엔진, 앱 업데이트 다운로드, 에이전트의 웹 검색(DuckDuckGo, 두 번째 출처는 Bing)과 웹 페이지 접근, 사용자가 추가한 외부 모델 서비스, 켜 두었을 때의 Cloudflare 터널이 여기에 해당합니다. 웹 검색은 검색어를 내 PC 밖으로 보냅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '안내는 이 버전의 코드를 읽고 작성했다고 밝히지만, 이는 관리자의 설명입니다. PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          "**최신 게이밍 PC나 메모리가 큰 Mac을 가지고** 서버를 빌리지 않고 대형 오픈 모델을 쓰려는 사람.",
          '**Claude Code, Codex CLI, OpenCode를 쓰는 개발자.** 로컬 OpenAI 방식 또는 Anthropic 방식 엔드포인트가 필요한 경우입니다.',
          '**채팅을 내 컴퓨터에 보관하고 싶은 분.** 프로젝트의 안전 안내에 따른 설명입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**실사용 품질과 속도.** PromptQuorum은 Strata를 실행하지 않았으므로 답변 품질, 속도 수치, 전체 모델과 동등하다는 주장은 모두 프로젝트 측의 설명입니다.',
          '**개인정보 보호와 다운로드 검증.** 원격 측정 없음, 오프라인 실행, 서명된 업데이트라는 설명은 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          "**성숙도.** 저장소는 2026년 9월 24일에 만들어졌고 2026년 12월 26일 기준 열린 이슈가 1,766개였습니다(풀 리퀘스트 제외). NVIDIA, AMD, Intel Arc, Mac의 지원 수준이 서로 다릅니다.",
          "**모델 선택.** README는 자체 모델 계열과 팩 목록을 제공합니다. 원하는 모델이 있는지 확인하십시오.",
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          { '앱': '[Ollama](/ko/power-local-llm/ollama-review)', '플랫폼': 'Windows, macOS, Linux', '가격 / 라이선스': '무료 / MIT', '핵심 차이': "명령 한 줄로 설치하고 범용 모델 라이브러리가 넓음" },
          { '앱': '[llama.cpp](/ko/power-local-llm/llama-cpp-explained)', '플랫폼': 'Windows, macOS, Linux', '가격 / 라이선스': '무료 / MIT', '핵심 차이': "많은 도구의 기반인 범용 C++ 엔진. Strata는 모델 준비 스크립트를 사용" },
          { '앱': '[KoboldCpp](/ko/power-local-llm/koboldcpp-review)', '플랫폼': 'Windows, Linux, macOS', '가격 / 라이선스': '무료 / AGPL 3.0', '핵심 차이': '웹 UI를 내장한 가벼운 llama.cpp 래퍼' },
          { '앱': '[Lucebox](/ko/power-local-llm/lucebox-review)', '플랫폼': 'Linux', '가격 / 라이선스': '무료 / Apache-2.0', '핵심 차이': '특정 소비자용 GPU를 위해 직접 튜닝한 커널과 추측 디코딩' },
        ],
        note: '경쟁 제품의 세부 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Strata는 그래픽카드 없이도 작동하나요?',
            a: "설치 가이드는 지원되는 그래픽 카드 또는 Apple Silicon Mac을 요구하며, CPU만으로 쓰는 구성은 설명하지 않습니다.",
          },
          {
            q: 'Strata를 Claude Code와 함께 쓸 수 있나요?',
            a: "README에 따르면 Anthropic 호환 API로 사용할 수 있으며 `strata connect`가 설정을 보여 줍니다. 답변은 Claude 모델이 아니라 불러온 로컬 모델이 생성합니다.",
          },
          {
            q: '휴대폰이나 다른 PC에서 접속할 수 있나요?',
            a: "안전 안내에 따르면 서버는 기본적으로 내 PC에서만 접속을 받습니다. `strata launch`에서 접근 범위를 넓히면 API 키를 만듭니다.",
          },
          {
            q: 'Windows 설치 프로그램을 실행해도 안전한가요?',
            a: "프로젝트는 Windows 설치 파일이 아직 코드 서명되지 않았다고 밝힙니다. 한 줄 설치는 같은 릴리스의 SHA-256 해시를 확인합니다. PromptQuorum은 두 가지 모두 검증하지 않았습니다.",
          },
          { q: "Strata의 최신 버전은 무엇인가요?", a: "GitHub의 최신 버전은 2026년 12월 24일에 공개된 [v0.2.42](https://github.com/Niko1221/Strata/releases/tag/v0.2.42)입니다. 2026년 12월 24일에 확인했습니다." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          "Strata는 README에 따르면 대형 오픈 모델을 내 컴퓨터에서 쓸 수 있게 하고 OpenAI·Anthropic 호환 API로 제공하는 MIT 라이선스의 무료 앱이자 터미널 도구입니다. 업데이트가 매우 잦고 여러 모델 계열을 제공합니다. 반면 속도, 품질, 개인정보에 관한 설명은 모두 프로젝트 측 주장이며, 저장소는 3개월 되었고, Windows 설치 파일은 서명되지 않았으며, 지원 범위는 그래픽 카드마다 다릅니다. 빠르게 바뀌는 프로젝트를 따라갈 수 있는 사람에게 맞습니다. 더 긴 이력을 원한다면 [Ollama](/ko/power-local-llm/ollama-review)나 [llama.cpp](/ko/power-local-llm/llama-cpp-explained)를 비교해 보십시오.",
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
  "[GitHub의 Strata](https://github.com/Niko1221/Strata) — README, MIT 라이선스, 모델과 지원 하드웨어. 2026년 12월 24일 확인.",
  "[Strata v0.2.42 릴리스](https://github.com/Niko1221/Strata/releases/tag/v0.2.42) — 출시일과 설치 파일.",
  "[설치 가이드](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md)와 [모델 가이드](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md) — 요구 사항과 메모리 수치.",
  "[안전 안내](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md)와 [Mac 가이드](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md) — 데이터 처리, 에이전트 권한, Mac 제한.",
],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)",
          "[Basalt 리뷰: Nvidia Blackwell용 로컬 AI 엔진](/ko/power-local-llm/basalt-review)",
          '[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 모델 라이브러리가 방대한 명령 한 줄짜리 로컬 런타임.',
          '[llama.cpp 설명](/ko/power-local-llm/llama-cpp-explained) — 많은 로컬 도구의 기반이 되는 C++ 추론 엔진.',
          '[KoboldCpp 리뷰](/ko/power-local-llm/koboldcpp-review) — 웹 UI를 내장한 단일 파일 llama.cpp 래퍼.',
          '[Lucebox 리뷰](/ko/power-local-llm/lucebox-review) — 특정 소비자용 GPU를 위해 직접 튜닝한 로컬 추론.',
          '[로컬 LLM 실행·서빙 도구 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 런타임과 서버 카테고리 비교.',
        ],
      },
    },
  },
}
