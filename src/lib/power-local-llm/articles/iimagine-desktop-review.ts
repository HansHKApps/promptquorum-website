// IIMAGINE Desktop Review: open-source local AI chat app (macOS, Windows, Linux)
// Slug: iimagine-desktop-review
// Companion to: jan-review, gpt4all-review, lm-studio-review
// Sources: iimagine.ai/open-source, /downloads, /features/local-ai, /privacy (updated August 2026), github.com/iimagine-ai/desktop (README, MIT licence,
// release v0.1.2 published 2026-08-31 with .dmg/.exe/.AppImage assets), site pages read 2026-10-24, GitHub README, releases and source files read 2026-12-22 — no hands-on testing.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/iimagine-desktop-review-hero-en.webp',
    title: 'IIMAGINE Desktop Review: Open-Source Local AI Chat App',
    seoTitle: 'IIMAGINE Desktop Review: Open-Source Local AI Chat',
    intro: 'IIMAGINE Desktop is a free, MIT-licensed desktop chat app from [IIMAGINE](https://www.iimagine.ai/open-source) for macOS, Windows and Linux. It bundles a local inference engine, chats with your documents (per its README), speaks, and exposes an OpenAI-compatible API on localhost, with optional cloud providers. Its latest release, 0.1.2, is dated 31 August 2026, so the project has had no update for more than three months. This review is based on the GitHub repository, its release page and source files (read on 22 December 2026) and on the maker\'s website and privacy policy (read on 24 October 2026; the website returned HTTP 403 to PromptQuorum\'s automated request on 22 December 2026); PromptQuorum has not tested the app hands-on.',
    metaDescription: 'IIMAGINE Desktop review: MIT open-source desktop app; per its README a bundled local engine, document chat, voice, localhost API. Version 0.1.2; untested.',
    twitterDescription: 'IIMAGINE Desktop review: free MIT desktop chat app with a bundled local engine, optional cloud keys and a localhost API. What the sources confirm and what they do not.',
    audience: 'Desktop users who want a free, open-source chat app that runs local models without a terminal and need to know what the sources confirm, what stays optional cloud and what is still unproven.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'IIMAGINE Desktop review',
    targetKeywords: [
      'iimagine desktop review',
      'iimagine desktop',
      'open-source local ai desktop app',
      'local ai chat app with localhost api',
      'private ai desktop app mit license',
      'iimagine local ai',
    ],
    current_models_mentioned: ['Gemma 4', 'Qwen 3', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon', 'Windows 10', 'Ubuntu 20.04'],
    leadAnswerBlock: '**IIMAGINE Desktop 0.1.2 (released 31 August 2026) is an open-source desktop chat app that runs local models through a bundled engine, with cloud providers optional.** GitHub shows no update since, so it may be unmaintained; its privacy claims come from the maker, not from tests.',
    quickAnswerTop: {
      en: {
        question: 'Is IIMAGINE Desktop fully local?',
        answer: 'By default, per the maker: models run through the bundled engine and, in local mode, no data leaves the machine. It is a hybrid tool, though: you can switch a conversation to cloud providers with your own API keys, use opt-in web search or cloud text-to-speech, and install paid premium plugins.',
        bullets: [
          'Document chat for PDF, Word, CSV and Markdown files, per the README; the source files PromptQuorum read do not confirm it.',
          'Voice input, voice chat and local text-to-speech with the Kokoro model.',
          'MCP client, agent runner, skills, personas, plugins and an OpenAI-compatible endpoint on localhost.',
          'Latest version 0.1.2 is dated 31 August 2026; GitHub showed nothing newer on 22 December 2026 (113 days), so the project may be unmaintained.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is IIMAGINE Desktop?', anchor: 'what-is-iimagine-desktop' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'Features Listed by the Maker', anchor: 'key-features' },
      { label: 'Local and Cloud Data Flow', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What PromptQuorum Could Not Verify', anchor: 'who-should-not-use' },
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
            text: 'IIMAGINE Desktop is an open-source Electron app that downloads GGUF models, runs them on your computer and chats with your files, with cloud providers as an opt-in extra.',
          },
          {
            type: 'plain-terms',
            text: 'You install it like any app, let it pick a model that fits your RAM, and chat; per the maker the app itself needs no account, and sending a chat to a cloud provider is a choice you make per conversation.',
          },
        ],
        items: [
          'Maintenance: version 0.1.2 was published on 31 August 2026, 113 days before 22 December 2026; GitHub showed no later release or commit, so the project is past the three-month line and may be unmaintained.',
          'Maturity: a 0.x line; the GitHub release page lists v0.1.1 (24 July 2026) and v0.1.2 (31 August 2026), so expect rough edges.',
          'Engine: a bundled "iimagine-engine", which the repository identifies as a renamed llama.cpp server build (b9524, dated 5 June 2026), running GGUF models from Hugging Face.',
          'Reach: cloud providers, opt-in web search, cloud text-to-speech and paid premium plugins all sit outside the local default.',
          'Maker: IIMAGINE, which also sells a separate cloud platform that this review does not cover.',
        ],
        callouts: [
          { type: 'warning', text: 'Warning: IIMAGINE Desktop has had no update since 31 August 2026 (version 0.1.2), so it may be unmaintained: check that it still works on your system before relying on it.' },
          {
            type: 'note',
            text: 'This review is based on the GitHub repository (README, release page and source files, read on 22 December 2026) and on iimagine.ai and its privacy policy (read on 24 October 2026; the site returned HTTP 403 to PromptQuorum\'s automated request on 22 December 2026, so those pages could not be re-read). PromptQuorum has not installed, run or benchmarked the app, so speed and answer quality are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-iimagine-desktop',
        title: 'What Is IIMAGINE Desktop?',
        content: [
          '**IIMAGINE Desktop is a standalone desktop app for chatting with open models on your own machine, published under the MIT license in the GitHub repository iimagine-ai/desktop.** It is built with Electron and, per the maker, stores conversations in an encrypted SQLite database and works without an account.',
          'The company IIMAGINE also runs a separate cloud platform with accounts and credit-based plans. That platform is a different product; this review covers only the desktop app, and it treats the maker\'s cloud options as part of the app only where the app itself offers them.',
          'The repository\'s ARCHITECTURE.md and engine/version.json describe the engine as a renamed llama-server binary from llama.cpp, pinned to build b9524 (release dated 5 June 2026), which starts when a model is selected or a message is sent (read on 22 December 2026).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The app is a normal installer download for macOS, Windows and Linux; the files are hosted as GitHub release assets and linked from the maker\'s download page.**',
        ],
        columns: ['Platform', 'How to get it'],
        rows: [
          {
            Platform: 'macOS',
            'How to get it': '[.dmg for Apple Silicon](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2-arm64.dmg), macOS 12 or later, 132 MB',
          },
          {
            Platform: 'Windows',
            'How to get it': '[Setup .exe, 64-bit](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop.Setup.0.1.2.exe), Windows 10 or later, 266 MB',
          },
          {
            Platform: 'Linux',
            'How to get it': '[.AppImage](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2.AppImage), Ubuntu 20.04 or equivalent, 139 MB',
          },
          {
            Platform: 'Website',
            'How to get it': '[iimagine.ai/open-source](https://www.iimagine.ai/open-source) and [downloads page](https://www.iimagine.ai/downloads)',
          },
          {
            Platform: 'Privacy policy',
            'How to get it': '[iimagine.ai/privacy](https://www.iimagine.ai/privacy)',
          },
          {
            Platform: 'Source code',
            'How to get it': '[github.com/iimagine-ai/desktop](https://github.com/iimagine-ai/desktop), MIT',
          },
        ],
        note: 'Version reviewed: 0.1.2, the latest release on the GitHub release page on 22 December 2026. The release files confirm a macOS build for Apple Silicon only (arm64 .dmg and .zip) and a Linux AppImage that first appears in 0.1.2. The maker\'s download page (read on 24 October 2026) describes the macOS build as signed and notarized and says the Windows installer is not code-signed, so SmartScreen may warn; PromptQuorum could not re-read that page on 22 December 2026 (HTTP 403). The app is free and needs no account, per the maker; building from source with Node.js 18 or later is the developer path in the README.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The sources give operating-system minimums but no RAM or disk requirement for the app; the models you download decide what your machine needs.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'macOS 12 or later (Apple Silicon), Windows 10 or later (64-bit), Ubuntu 20.04 or equivalent',
          },
          {
            Item: 'Model choice',
            'What the sources say': 'A Model Advisor scans RAM and GPU and recommends a model; the README maps 4, 8, 16 and 32 GB or more to four Gemma 4 sizes',
          },
          {
            Item: 'Model list',
            'What the sources say': 'The bundled list (model-registry-bundled.json) has 25 entries: 17 chat models from Gemma 4, Qwen 3, Llama, Mistral, DeepSeek R1 Distill and Phi 4, three MOSS TTS, three image-generation and two embedding models; one is a community "Uncensored (Aggressive)" Qwen build',
          },
          {
            Item: 'Model download',
            'What the sources say': 'GGUF files come from Hugging Face through the in-app Model Browser, so the first model needs internet; most registry links point to bartowski quantizations',
          },
          {
            Item: 'GPU',
            'What the sources say': 'GPU offloading is supported (engine-manager.js asks for all layers on the GPU unless set otherwise); a GPU is not stated as required',
          },
          {
            Item: 'Disk space',
            'What the sources say': 'Not stated for the app; each model is a separate download',
          },
          {
            Item: 'Memory use',
            'What the sources say': 'The user guide says one model is active in memory at a time and unloads after two minutes idle by default; typical model sizes are 1.5 to 8 GB',
          },
          {
            Item: 'Context window',
            'What the sources say': 'engine-manager.js defaults to 4096 tokens unless you change it in settings',
          },
          {
            Item: 'Text-to-speech',
            'What the sources say': 'tts-service.js creates a Python virtual environment and runs pip install for kokoro, soundfile and numpy, so Python 3.10 or newer is needed for local speech',
          },
        ],
        note: 'Model list and defaults come from model-registry-bundled.json, engine-manager.js, tts-service.js and the user guide in the repository (read on 22 December 2026). The README says no external software is needed; local text-to-speech is the exception found in the source. PromptQuorum did not run the app, so it did not see the in-app catalog. The operating-system minimums come from the maker\'s download page (read on 24 October 2026) and were not re-read.',
      },
      features: {
        id: 'key-features',
        title: 'Features Listed by the Maker',
        content: [
          '**Every item below comes from the maker\'s website or README; none has been tested, and the source files PromptQuorum read do not confirm all of them (see "What PromptQuorum Could Not Verify").**',
        ],
        items: [
          '**Chat and models.** Streaming chat, conversation history and model switching on a bundled engine, with a curated GGUF catalog, resumable downloads and a hardware-based recommendation.',
          '**Documents.** A knowledge base for PDF, Word, CSV and Markdown files with vector search, plus Folder Connect, which indexes a folder and watches it for changes.',
          '**Voice.** Voice input, a voice chat mode and local text-to-speech with the Kokoro model; the README also mentions cloud text-to-speech.',
          '**Tools and extensions.** An MCP client, an agent runner for multi-step tasks with tool calling, markdown skills, personas, a prompt manager, opt-in web search and a hook-based plugin system.',
          '**Local API.** An OpenAI-compatible endpoint on localhost, which the maker says other tools such as Cursor and VS Code can use; in the source it is the bundled engine\'s server, started on 127.0.0.1.',
          '**Storage.** The README says conversations are kept in SQLite with SQLCipher (AES-256) encryption; PromptQuorum could not find that encryption in the source files it read (see "What PromptQuorum Could Not Verify").',
        ],
        note: 'Premium plugins (memory, client management, industry tools) are sold separately on the maker\'s plugin marketplace and require a subscription; the base app does not.',
      },
      privacy: {
        id: 'privacy',
        title: 'Local and Cloud Data Flow',
        content: [
          '**The maker describes three privacy levels you choose per conversation: local models on your machine, your organization\'s regional cloud (Azure, AWS or Google Cloud) with your own credentials, or third-party providers such as OpenAI, Anthropic, Google or OpenRouter with your own API keys.** Only the first keeps data on the device. The README adds that every message shows whether it stayed local or went to a cloud provider.',
          'The site and README state that the app collects no telemetry and needs no account, and that a local model makes no network calls; the repository\'s user guide adds that all models "run locally on your machine, meaning your data never leaves your computer." Model downloads, web search, cloud text-to-speech and the premium plugin marketplace do need the internet by their nature. The privacy policy (dated August 2026 on the page itself, read on 24 October 2026) lists "desktop applications" in its scope but describes data handling for the web platform and a future "Desktop Companion"; it does not mention IIMAGINE Desktop 0.1.2 or the no-telemetry claim.',
          'PromptQuorum also read source files in the public repository on 22 December 2026. engine-manager.js starts the model server with --host 127.0.0.1, so it listens on the loopback address. manifest-manager.js requests a model list from raw.githubusercontent.com/iimagine-ai/model-registry when the app starts and falls back to the bundled list; that address returned HTTP 404 to PromptQuorum on 22 December 2026. tts-service.js installs the Kokoro packages with pip. main.js sends cloud chat to OpenAI, Anthropic, Google or OpenRouter with the key you store; with no key and a stored token it posts to app.iimagine.ai, while validateToken() in the same file always returns a guest user, so PromptQuorum could not tell whether that route is reachable in 0.1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s declarations and PromptQuorum\'s reading of public source files, not an audit. PromptQuorum has not run the app or inspected its network traffic, so treat "no telemetry" and "no data leaves the machine" as unverified here.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Privacy-minded desktop users** who want to download an installer, pick a local model and chat with their own documents without a terminal.',
          '**Developers** who want an OpenAI-compatible localhost endpoint and an MIT-licensed codebase they can read.',
          '**Teams that also use approved cloud models** and want one app that can switch between local and their own cloud credentials.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What PromptQuorum Could Not Verify',
        items: [
          '**Real-world behavior.** PromptQuorum did not run the app, so speed, stability, answer quality and document-chat accuracy are not assessed.',
          '**Maintenance.** On 22 December 2026 the GitHub repository showed no release or commit after 31 August 2026 (113 days). PromptQuorum could not tell whether development continues privately or elsewhere.',
          '**Privacy claims.** "No telemetry" and "works fully offline with local models" come from the README (the website was not re-read); the policy has no desktop-specific section for this release and the traffic was not inspected. The source shows a startup request for a model list, an optional pip install for text-to-speech and optional cloud routes (see the data flow section).',
          '**Encrypted storage.** The README and ARCHITECTURE.md say AES-256 via SQLCipher with a key from the operating-system keychain. In storage.js the database is opened with better-sqlite3 as new Database(dbPath), with no key or cipher setting; package.json lists no SQLCipher package, and PromptQuorum found no call to the keytar dependency in the JavaScript files. The encryption claim is therefore unconfirmed.',
          '**Documents and images.** The README lists a knowledge base and Folder Connect with the files kb-storage.js and folder-connect.js; neither is in the repository tree PromptQuorum read, although main.js has code that attaches PDF (up to 20 MB), Word, text and image files (images up to 10 MB). ARCHITECTURE.md also names a Stable Diffusion engine file that is absent, while the model list holds three image-generation entries. The repository\'s commit history shows kb-storage.js, folder-connect.js and assistant-storage.js removed in a commit dated 19 August 2026 (read on 22 December 2026), so the README and ARCHITECTURE.md may be out of date. Whether either feature works in 0.1.2 is unconfirmed.',
          '**Local API.** ARCHITECTURE.md says the engine serves an OpenAI-compatible API on a dynamic localhost port; the code defaults to port 8847 and its launch arguments contain no API-key option. Whether the app offers this endpoint to other tools as the maker says, and what protects it beyond the loopback address, is unconfirmed.',
          '**Maturity.** The repository was created on 11 July 2026 and lists two releases; on 22 December 2026 the GitHub API reported zero forks and zero open issues, so there is little community track record.',
          '**Maker\'s website.** iimagine.ai returned HTTP 403 to PromptQuorum\'s automated requests on 22 December 2026, so statements taken from the download page, the features page and the privacy policy date from the read on 24 October 2026 and were not re-read.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[Jan](/power-local-llm/jan-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / Apache 2.0 variant',
            'Key difference': 'Open-source desktop chat app with its own model hub, MCP support and optional cloud connections',
          },
          {
            App: '[GPT4All](/power-local-llm/gpt4all-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Local-first desktop app with LocalDocs file chat',
          },
          {
            App: '[LM Studio](/power-local-llm/lm-studio-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / closed source',
            'Key difference': 'Polished model runner with a local server; the app itself is not open source',
          },
        ],
        note: 'Confirm each app\'s current price, license and platforms on its own page before choosing; this table is a starting point, not a ranking.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need an IIMAGINE account?',
            a: 'No, per the maker: the desktop app works without an account. Premium plugins and the company\'s separate cloud platform are the places where an account or subscription comes in.',
          },
          {
            q: 'Does it run on an Intel Mac?',
            a: 'Not in the release files: GitHub release v0.1.2 offers only arm64 macOS builds (.dmg and .zip), and the maker\'s download page (read on 24 October 2026) lists Apple Silicon (M1 to M4) only. Windows and Linux builds are 64-bit.',
          },
          {
            q: 'Why does Windows show a security warning?',
            a: 'The maker\'s download page (read on 24 October 2026) states that the Windows installer is not yet code-signed, so SmartScreen may show a warning that you have to click through with "More info" and "Run anyway".',
          },
          {
            q: 'Can other apps use its models?',
            a: 'The maker says it serves an OpenAI-compatible API on localhost that tools such as Cursor and VS Code can connect to. In the source, the bundled engine is started with --host 127.0.0.1 and exposes /v1/chat/completions, /v1/embeddings and /health according to ARCHITECTURE.md; the launch arguments contain no API-key option, and PromptQuorum did not confirm whether the endpoint is meant for other tools.',
          },
          {
            q: 'Is IIMAGINE Desktop still being updated?',
            a: 'Version 0.1.2 is dated 31 August 2026. On 22 December 2026, 113 days later, the GitHub repository showed no newer release or commit, which is past PromptQuorum\'s three-month line for a possibly unmaintained project. PromptQuorum found no statement in the sources it read that the project is archived or discontinued.',
          },
          {
            q: 'How much memory does it need?',
            a: 'The sources state no minimum for the app itself. The README maps 4, 8, 16 and 32 GB or more of RAM to four Gemma 4 sizes, and the user guide warns that a model needing 16 GB does not fit on a 16 GB machine because the operating system and other programs need memory too. Only one model is loaded at a time, and by default it unloads after two minutes without use.',
          },
          {
            q: 'Does the app update itself?',
            a: 'PromptQuorum found no auto-update code in main.js or package.json on 22 December 2026, and ARCHITECTURE.md says engine updates ship with app updates only. How the maker delivers new versions is not stated in the sources PromptQuorum read, so check the GitHub release page.',
          },
          {
            q: 'Can I use it in languages other than English?',
            a: 'PromptQuorum found no translation files in the repository on 22 December 2026 and the README names no interface languages, so expect an English interface. How well a model answers in another language depends on the model; the bundled list describes Qwen 3 8B as having "multilingual support", and PromptQuorum did not test it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'IIMAGINE Desktop is a promising-looking way to get an open-source desktop chat app that installs like normal software, runs local models, chats with your files and offers a localhost API, with cloud providers kept optional. Against that, it is an early 0.x release whose repository showed no update after 31 August 2026, so it may be unmaintained, with no public track record, an Apple-Silicon-only Mac build, a Windows installer its maker calls unsigned, and privacy and encryption claims that PromptQuorum could not confirm in the source. It suits desktop users who want to try a free, readable MIT codebase and accept the maintenance risk, after checking that the latest release still works on their system; anyone handling sensitive data should confirm for themselves, for example in local-only mode with the network monitored, that nothing leaves the machine.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[IIMAGINE Desktop on iimagine.ai](https://www.iimagine.ai/open-source) — feature list, technology stack, privacy levels and platforms, read on 24 October 2026; the site returned HTTP 403 to PromptQuorum\'s automated request on 22 December 2026.',
          '[IIMAGINE Desktop downloads](https://www.iimagine.ai/downloads) — version 0.1.2, platform requirements and installation notes, read on 24 October 2026 (HTTP 403 on 22 December 2026).',
          '[IIMAGINE Desktop on GitHub](https://github.com/iimagine-ai/desktop) — README, MIT licence, repository data and the release page (v0.1.2 published 31 August 2026, v0.1.1 on 24 July 2026), read on 22 December 2026.',
          '[Source files of IIMAGINE Desktop](https://github.com/iimagine-ai/desktop/tree/main) — ARCHITECTURE.md, engine/version.json, engine-manager.js, manifest-manager.js, main.js, storage.js, tts-service.js, model-registry-bundled.json, package.json and docs/user-guide/models.md, read on 22 December 2026.',
          '[Local AI page](https://www.iimagine.ai/features/local-ai) — the maker\'s description of the desktop app, local API and model recommendations, read on 24 October 2026 (HTTP 403 on 22 December 2026).',
          '[IIMAGINE privacy policy](https://www.iimagine.ai/privacy) — scope, third parties and the Desktop Companion section, dated August 2026 on the page itself, read on 24 October 2026 (HTTP 403 on 22 December 2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Jan Review](/power-local-llm/jan-review) — an open-source offline desktop chat app.',
          '[GPT4All Review](/power-local-llm/gpt4all-review) — a local-first desktop app with document chat.',
          '[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop model runner with a local server.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'IIMAGINE Desktop Review: Open-Source Local AI Chat App',
      description: 'IIMAGINE Desktop review: an MIT-licensed desktop chat app with a bundled local engine, document chat per its README, voice and a localhost API. Platforms, privacy and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/iimagine-desktop-review',
      inLanguage: 'en',
      datePublished: '2026-10-24',
      dateModified: '2026-12-22',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Desktop users evaluating an open-source local AI chat app',
      },
      about: [
        { '@type': 'Thing', name: 'IIMAGINE Desktop' },
        { '@type': 'Thing', name: 'Local AI chat app' },
        { '@type': 'Thing', name: 'Open-source software' },
        { '@type': 'Thing', name: 'Desktop application' },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/iimagine-desktop-review',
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
          name: 'IIMAGINE Desktop Review',
          item: 'https://www.promptquorum.com/power-local-llm/iimagine-desktop-review',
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
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/iimagine-desktop-review-hero-de.webp',
    title: 'IIMAGINE Desktop Rezension: quelloffene lokale KI-Chat-App',
    seoTitle: 'IIMAGINE Desktop Rezension: Lokaler KI-Chat, Open Source',
    intro: 'IIMAGINE Desktop ist eine kostenlose Desktop-Chat-App von [IIMAGINE](https://www.iimagine.ai/open-source) unter MIT-Lizenz für macOS, Windows und Linux. Sie bringt eine lokale Inferenz-Engine mit, chattet laut README mit Ihren Dokumenten, spricht und stellt auf localhost eine OpenAI-kompatible API bereit; Cloud-Anbieter sind optional. Das jüngste Release 0.1.2 stammt vom 31. August 2026, das Projekt hat also seit mehr als drei Monaten kein Update erhalten. Diese Rezension stützt sich auf das GitHub-Repository mit Release-Seite und Quelldateien (gelesen am 22. Dezember 2026) sowie auf die Website und die Datenschutzerklärung des Herstellers (gelesen am 24. Oktober 2026; die Website lieferte auf die automatisierte Anfrage von PromptQuorum am 22. Dezember 2026 HTTP 403); PromptQuorum hat die App nicht selbst getestet.',
    metaDescription: 'IIMAGINE Desktop Rezension: quelloffene MIT-App mit lokaler Engine, laut README Dokumenten-Chat, Sprache, localhost-API. Version 0.1.2, ungetestet.',
    twitterDescription: 'IIMAGINE Desktop Rezension: kostenlose MIT-Desktop-Chat-App mit lokaler Engine, optionalen Cloud-Schlüsseln und localhost-API. Was die Quellen bestätigen und was nicht.',
    audience: 'Desktop-Nutzer, die eine kostenlose, quelloffene Chat-App suchen, die lokale Modelle ohne Terminal ausführt, und wissen müssen, was die Quellen bestätigen, was optional in der Cloud läuft und was unbewiesen ist.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'IIMAGINE Desktop Rezension',
    targetKeywords: [
      'iimagine desktop rezension',
      'iimagine desktop',
      'quelloffene lokale ki desktop app',
      'lokale ki chat app mit localhost api',
      'private ki desktop app mit mit-lizenz',
      'iimagine lokale ki',
    ],
    current_models_mentioned: ['Gemma 4', 'Qwen 3', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon', 'Windows 10', 'Ubuntu 20.04'],
    leadAnswerBlock: '**IIMAGINE Desktop 0.1.2 (veröffentlicht am 31. August 2026) ist eine quelloffene Desktop-Chat-App, die lokale Modelle über eine mitgelieferte Engine ausführt; Cloud-Anbieter sind optional.** GitHub zeigt seither kein Update, sie wird womöglich nicht mehr gepflegt; Datenschutzangaben stammen vom Hersteller, nicht aus Tests.',
    quickAnswerTop: {
      de: {
        question: 'Läuft IIMAGINE Desktop vollständig lokal?',
        answer: 'Standardmäßig laut Hersteller ja: Die Modelle laufen über die mitgelieferte Engine, und im lokalen Modus verlassen keine Daten den Rechner. Es ist aber ein Hybrid-Werkzeug: Sie können einzelne Unterhaltungen mit eigenen API-Schlüsseln an Cloud-Anbieter schicken, die optionale Websuche oder Cloud-Sprachausgabe nutzen und kostenpflichtige Premium-Plugins installieren.',
        bullets: [
          'Dokumenten-Chat für PDF-, Word-, CSV- und Markdown-Dateien laut README; die von PromptQuorum gelesenen Quelldateien bestätigen ihn nicht.',
          'Spracheingabe, Sprachchat und lokale Sprachausgabe mit dem Modell Kokoro.',
          'MCP-Client, Agent-Runner, Skills, Personas, Plugins und ein OpenAI-kompatibler Endpunkt auf localhost.',
          'Version 0.1.2 stammt vom 31. August 2026; GitHub zeigte am 22. Dezember 2026 (113 Tage später) nichts Neueres, das Projekt wird womöglich nicht mehr gepflegt.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist IIMAGINE Desktop?', anchor: 'what-is-iimagine-desktop' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'Vom Hersteller genannte Funktionen', anchor: 'key-features' },
      { label: 'Datenfluss: lokal und Cloud', anchor: 'privacy' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was PromptQuorum nicht überprüfen konnte', anchor: 'who-should-not-use' },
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
            text: 'IIMAGINE Desktop ist eine quelloffene Electron-App, die GGUF-Modelle lädt, auf Ihrem Computer ausführt und mit Ihren Dateien chattet; Cloud-Anbieter sind ein optionales Extra.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie wie jede andere App, lassen sich ein zum Arbeitsspeicher passendes Modell vorschlagen und chatten; die App selbst braucht laut Hersteller kein Konto, und ob ein Chat an einen Cloud-Anbieter geht, entscheiden Sie pro Unterhaltung.',
          },
        ],
        items: [
          'Pflege: Version 0.1.2 erschien am 31. August 2026, 113 Tage vor dem 22. Dezember 2026; GitHub zeigte kein späteres Release und keinen späteren Commit, das Projekt liegt damit jenseits der Drei-Monats-Grenze und wird womöglich nicht mehr gepflegt.',
          'Reifegrad: eine 0.x-Linie; die Release-Seite auf GitHub nennt v0.1.1 (24. Juli 2026) und v0.1.2 (31. August 2026), mit entsprechenden Ecken und Kanten.',
          'Engine: eine mitgelieferte „iimagine-engine“, die das Repository als umbenannten llama.cpp-Server (Build b9524 vom 5. Juni 2026) ausweist und die GGUF-Modelle von Hugging Face ausführt.',
          'Reichweite: Cloud-Anbieter, optionale Websuche, Cloud-Sprachausgabe und kostenpflichtige Premium-Plugins liegen außerhalb des lokalen Standards.',
          'Hersteller: IIMAGINE, das außerdem eine separate Cloud-Plattform verkauft, die diese Rezension nicht behandelt.',
        ],
        callouts: [
          { type: 'warning', text: 'Warnung: IIMAGINE Desktop hat seit dem 31. August 2026 (Version 0.1.2) kein Update mehr erhalten und wird womöglich nicht mehr gepflegt; prüfen Sie, ob die App auf Ihrem System noch funktioniert, bevor Sie sich darauf verlassen.' },
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf das GitHub-Repository (README, Release-Seite und Quelldateien, gelesen am 22. Dezember 2026) sowie auf iimagine.ai und die Datenschutzerklärung (gelesen am 24. Oktober 2026; die Website lieferte auf die automatisierte Anfrage von PromptQuorum am 22. Dezember 2026 HTTP 403, diese Seiten konnten daher nicht erneut gelesen werden). PromptQuorum hat die App weder installiert noch ausgeführt oder gemessen; Geschwindigkeit und Antwortqualität werden daher nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-iimagine-desktop',
        title: 'Was ist IIMAGINE Desktop?',
        content: [
          '**IIMAGINE Desktop ist eine eigenständige Desktop-App zum Chatten mit offenen Modellen auf Ihrem eigenen Rechner, veröffentlicht unter der MIT-Lizenz im GitHub-Repository iimagine-ai/desktop.** Sie basiert auf Electron und speichert Unterhaltungen laut Hersteller in einer verschlüsselten SQLite-Datenbank und funktioniert ohne Konto.',
          'Das Unternehmen IIMAGINE betreibt außerdem eine separate Cloud-Plattform mit Konten und Guthaben-Tarifen. Das ist ein anderes Produkt; diese Rezension behandelt nur die Desktop-App und die Cloud-Optionen des Herstellers nur dort, wo die App selbst sie anbietet.',
          'ARCHITECTURE.md und engine/version.json des Repositorys beschreiben die Engine als umbenannte llama-server-Binärdatei von llama.cpp, festgelegt auf Build b9524 (Release vom 5. Juni 2026); sie startet, sobald ein Modell gewählt oder eine Nachricht gesendet wird (gelesen am 22. Dezember 2026).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die App ist ein normaler Installer-Download für macOS, Windows und Linux; die Dateien liegen als GitHub-Release-Assets und sind von der Download-Seite des Herstellers verlinkt.**',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            Plattform: 'macOS',
            Bezugsquelle: '[.dmg für Apple Silicon](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2-arm64.dmg), macOS 12 oder neuer, 132 MB',
          },
          {
            Plattform: 'Windows',
            Bezugsquelle: '[Setup-.exe, 64-Bit](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop.Setup.0.1.2.exe), Windows 10 oder neuer, 266 MB',
          },
          {
            Plattform: 'Linux',
            Bezugsquelle: '[.AppImage](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2.AppImage), Ubuntu 20.04 oder gleichwertig, 139 MB',
          },
          {
            Plattform: 'Website',
            Bezugsquelle: '[iimagine.ai/open-source](https://www.iimagine.ai/open-source) und [Download-Seite](https://www.iimagine.ai/downloads)',
          },
          {
            Plattform: 'Datenschutzerklärung',
            Bezugsquelle: '[iimagine.ai/privacy](https://www.iimagine.ai/privacy)',
          },
          {
            Plattform: 'Quellcode',
            Bezugsquelle: '[github.com/iimagine-ai/desktop](https://github.com/iimagine-ai/desktop), MIT',
          },
        ],
        note: 'Besprochene Version: 0.1.2, das jüngste Release auf der GitHub-Release-Seite am 22. Dezember 2026. Die Release-Dateien bestätigen einen macOS-Build nur für Apple Silicon (arm64-.dmg und -.zip) und ein Linux-AppImage, das erstmals in 0.1.2 auftaucht. Die Download-Seite des Herstellers (gelesen am 24. Oktober 2026) beschreibt den macOS-Build als signiert und notarisiert und nennt den Windows-Installer nicht code-signiert, sodass SmartScreen warnen kann; PromptQuorum konnte diese Seite am 22. Dezember 2026 nicht erneut lesen (HTTP 403). Die App ist laut Hersteller kostenlos und braucht kein Konto; der Selbstbau aus dem Quellcode mit Node.js 18 oder neuer ist der Entwicklerweg aus der README.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Die Quellen nennen Mindestversionen des Betriebssystems, aber keine RAM- oder Speicheranforderung für die App; welche Hardware Sie brauchen, bestimmen die heruntergeladenen Modelle.**',
        ],
        columns: ['Punkt', 'Angaben der Quellen'],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Angaben der Quellen': 'macOS 12 oder neuer (Apple Silicon), Windows 10 oder neuer (64-Bit), Ubuntu 20.04 oder gleichwertig',
          },
          {
            Punkt: 'Modellwahl',
            'Angaben der Quellen': 'Ein Model Advisor prüft RAM und GPU und empfiehlt ein Modell; die README ordnet 4, 8, 16 und 32 GB oder mehr vier Gemma-4-Größen zu',
          },
          {
            Punkt: 'Modellliste',
            'Angaben der Quellen': 'Die mitgelieferte Liste (model-registry-bundled.json) hat 25 Einträge: 17 Chat-Modelle aus Gemma 4, Qwen 3, Llama, Mistral, DeepSeek R1 Distill und Phi 4, drei MOSS-TTS-, drei Bildgenerierungs- und zwei Embedding-Modelle; ein Eintrag ist ein Community-Qwen-Build mit dem Zusatz „Uncensored (Aggressive)“',
          },
          {
            Punkt: 'Modell-Download',
            'Angaben der Quellen': 'GGUF-Dateien kommen über den integrierten Model Browser von Hugging Face, das erste Modell braucht also Internet; die meisten Registry-Links verweisen auf Quantisierungen von bartowski',
          },
          {
            Punkt: 'GPU',
            'Angaben der Quellen': 'GPU-Offloading wird unterstützt (engine-manager.js verlangt standardmäßig alle Schichten auf der GPU); eine GPU ist nicht als Pflicht genannt',
          },
          {
            Punkt: 'Speicherplatz',
            'Angaben der Quellen': 'Für die App nicht angegeben; jedes Modell ist ein eigener Download',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Angaben der Quellen': 'Laut Benutzerhandbuch ist jeweils ein Modell im Speicher aktiv und wird standardmäßig nach zwei Minuten Leerlauf entladen; typische Modellgrößen liegen bei 1,5 bis 8 GB',
          },
          {
            Punkt: 'Kontextfenster',
            'Angaben der Quellen': 'engine-manager.js setzt standardmäßig 4096 Token, sofern Sie es in den Einstellungen nicht ändern',
          },
          {
            Punkt: 'Sprachausgabe',
            'Angaben der Quellen': 'tts-service.js legt eine virtuelle Python-Umgebung an und führt pip install für kokoro, soundfile und numpy aus; für lokale Sprachausgabe ist daher Python 3.10 oder neuer nötig',
          },
        ],
        note: 'Modellliste und Standardwerte stammen aus model-registry-bundled.json, engine-manager.js, tts-service.js und dem Benutzerhandbuch im Repository (gelesen am 22. Dezember 2026). Die README sagt, dass keine externe Software nötig ist; die lokale Sprachausgabe ist die Ausnahme, die im Quellcode zu finden war. PromptQuorum hat die App nicht ausgeführt und den App-Katalog daher nicht gesehen. Die Mindestversionen der Betriebssysteme stammen von der Download-Seite des Herstellers (gelesen am 24. Oktober 2026) und wurden nicht erneut gelesen.',
      },
      features: {
        id: 'key-features',
        title: 'Vom Hersteller genannte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von der Website oder der README des Herstellers; keiner wurde getestet, und die von PromptQuorum gelesenen Quelldateien bestätigen nicht alle (siehe „Was PromptQuorum nicht überprüfen konnte“).**',
        ],
        items: [
          '**Chat und Modelle.** Streaming-Chat, Unterhaltungsverlauf und Modellwechsel auf einer mitgelieferten Engine, mit kuratiertem GGUF-Katalog, fortsetzbaren Downloads und einer hardwarebasierten Empfehlung.',
          '**Dokumente.** Eine Wissensdatenbank für PDF-, Word-, CSV- und Markdown-Dateien mit Vektorsuche sowie Folder Connect, das einen Ordner indiziert und auf Änderungen überwacht.',
          '**Sprache.** Spracheingabe, ein Sprachchat-Modus und lokale Sprachausgabe mit dem Modell Kokoro; die README erwähnt auch Cloud-Sprachausgabe.',
          '**Werkzeuge und Erweiterungen.** Ein MCP-Client, ein Agent-Runner für mehrstufige Aufgaben mit Tool-Aufrufen, Markdown-Skills, Personas, ein Prompt-Manager, optionale Websuche und ein Hook-basiertes Plugin-System.',
          '**Lokale API.** Ein OpenAI-kompatibler Endpunkt auf localhost, den laut Hersteller andere Werkzeuge wie Cursor und VS Code nutzen können; im Quellcode ist es der Server der mitgelieferten Engine, gestartet auf 127.0.0.1.',
          '**Speicherung.** Laut README liegen Unterhaltungen in SQLite mit SQLCipher-Verschlüsselung (AES-256); PromptQuorum konnte diese Verschlüsselung in den gelesenen Quelldateien nicht finden (siehe „Was PromptQuorum nicht überprüfen konnte“).',
        ],
        note: 'Premium-Plugins (Gedächtnis, Kundenverwaltung, Branchenwerkzeuge) werden separat im Plugin-Marktplatz des Herstellers verkauft und erfordern ein Abonnement; die Basis-App nicht.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss: lokal und Cloud',
        content: [
          '**Der Hersteller beschreibt drei Datenschutzstufen, die Sie pro Unterhaltung wählen: lokale Modelle auf Ihrem Rechner, die regionale Cloud Ihrer Organisation (Azure, AWS oder Google Cloud) mit Ihren eigenen Zugangsdaten oder Drittanbieter wie OpenAI, Anthropic, Google oder OpenRouter mit Ihren eigenen API-Schlüsseln.** Nur die erste hält die Daten auf dem Gerät. Die README ergänzt, dass jede Nachricht anzeigt, ob sie lokal blieb oder an einen Cloud-Anbieter ging.',
          'Website und README geben an, dass die App keine Telemetrie erhebt und kein Konto braucht und dass ein lokales Modell keine Netzwerkaufrufe auslöst; das Benutzerhandbuch im Repository ergänzt sinngemäß, alle Modelle liefen lokal auf Ihrem Rechner, Ihre Daten verließen den Computer also nicht. Modell-Downloads, Websuche, Cloud-Sprachausgabe und der Marktplatz für Premium-Plugins brauchen naturgemäß Internet. Die Datenschutzerklärung (Stand August 2026, gelesen am 24. Oktober 2026) nennt „desktop applications“ in ihrem Geltungsbereich, beschreibt aber den Umgang mit Daten bei der Web-Plattform und einem künftigen „Desktop Companion“; IIMAGINE Desktop 0.1.2 und die Aussage zur fehlenden Telemetrie erwähnt sie nicht.',
          'PromptQuorum hat am 22. Dezember 2026 außerdem Quelldateien im öffentlichen Repository gelesen. engine-manager.js startet den Modellserver mit --host 127.0.0.1, er lauscht also auf der Loopback-Adresse. manifest-manager.js fragt beim Start der App eine Modellliste von raw.githubusercontent.com/iimagine-ai/model-registry ab und fällt auf die mitgelieferte Liste zurück; diese Adresse lieferte PromptQuorum am 22. Dezember 2026 HTTP 404. tts-service.js installiert die Kokoro-Pakete mit pip. main.js sendet Cloud-Chats mit dem gespeicherten Schlüssel an OpenAI, Anthropic, Google oder OpenRouter; ohne Schlüssel, aber mit gespeichertem Token, geht die Anfrage an app.iimagine.ai, während validateToken() in derselben Datei immer einen Gastnutzer zurückgibt – PromptQuorum konnte daher nicht beurteilen, ob dieser Weg in 0.1.2 erreichbar ist.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Erklärungen des Herstellers und PromptQuorums Lektüre öffentlicher Quelldateien, kein Audit. PromptQuorum hat die App nicht ausgeführt und ihren Netzwerkverkehr nicht untersucht; „keine Telemetrie“ und „keine Daten verlassen den Rechner“ gelten hier daher als nicht überprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Datenschutzbewusste Desktop-Nutzer**, die einen Installer laden, ein lokales Modell wählen und ohne Terminal mit eigenen Dokumenten chatten möchten.',
          '**Entwickler**, die einen OpenAI-kompatiblen localhost-Endpunkt und eine lesbare, MIT-lizenzierte Codebasis wünschen.',
          '**Teams, die auch freigegebene Cloud-Modelle nutzen** und eine App möchten, die zwischen lokal und den eigenen Cloud-Zugangsdaten wechseln kann.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was PromptQuorum nicht überprüfen konnte',
        items: [
          '**Praxisverhalten.** PromptQuorum hat die App nicht ausgeführt; Geschwindigkeit, Stabilität, Antwortqualität und die Genauigkeit des Dokumenten-Chats werden nicht bewertet.',
          '**Pflege.** Am 22. Dezember 2026 zeigte das GitHub-Repository kein Release und keinen Commit nach dem 31. August 2026 (113 Tage). PromptQuorum konnte nicht beurteilen, ob die Entwicklung privat oder anderswo weitergeht.',
          '**Datenschutzangaben.** „Keine Telemetrie“ und „funktioniert vollständig offline mit lokalen Modellen“ stammen aus der README (die Website wurde nicht erneut gelesen); die Erklärung hat für diese Version keinen desktopspezifischen Abschnitt, und der Datenverkehr wurde nicht untersucht. Der Quellcode zeigt eine Modelllisten-Anfrage beim Start, eine optionale pip-Installation für die Sprachausgabe und optionale Cloud-Wege (siehe Abschnitt zum Datenfluss).',
          '**Verschlüsselte Speicherung.** README und ARCHITECTURE.md nennen AES-256 über SQLCipher mit einem Schlüssel aus dem Schlüsselbund des Betriebssystems. In storage.js wird die Datenbank mit better-sqlite3 als new Database(dbPath) geöffnet, ohne Schlüssel oder Cipher-Einstellung; package.json führt kein SQLCipher-Paket, und PromptQuorum fand in den JavaScript-Dateien keinen Aufruf der Abhängigkeit keytar. Die Verschlüsselungsangabe ist daher unbestätigt.',
          '**Dokumente und Bilder.** Die README nennt eine Wissensdatenbank und Folder Connect samt den Dateien kb-storage.js und folder-connect.js; keine davon liegt im gelesenen Repository-Baum, obwohl main.js Code zum Anhängen von PDF- (bis 20 MB), Word-, Text- und Bilddateien (Bilder bis 10 MB) enthält. ARCHITECTURE.md nennt außerdem eine Stable-Diffusion-Engine-Datei, die ebenfalls fehlt, während die Modellliste drei Bildgenerierungs-Einträge enthält. Der Commit-Verlauf des Repositorys zeigt, dass kb-storage.js, folder-connect.js und assistant-storage.js in einem Commit vom 19. August 2026 entfernt wurden (gelesen am 22. Dezember 2026); README und ARCHITECTURE.md sind daher möglicherweise veraltet. Ob eine der beiden Funktionen in 0.1.2 funktioniert, ist unbestätigt.',
          '**Lokale API.** ARCHITECTURE.md zufolge stellt die Engine eine OpenAI-kompatible API auf einem dynamischen localhost-Port bereit; der Code nutzt standardmäßig Port 8847, und die Startargumente enthalten keine Option für einen API-Schlüssel. Ob die App diesen Endpunkt wie vom Hersteller angegeben anderen Werkzeugen anbietet und was ihn über die Loopback-Adresse hinaus schützt, ist unbestätigt.',
          '**Reife.** Das Repository entstand am 11. Juli 2026 und führt zwei Releases; am 22. Dezember 2026 meldete die GitHub-API null Forks und null offene Issues, es gibt also kaum Erfahrungswerte aus der Community.',
          '**Website des Herstellers.** iimagine.ai lieferte auf die automatisierten Anfragen von PromptQuorum am 22. Dezember 2026 HTTP 403; Angaben von Download-Seite, Funktionsseite und Datenschutzerklärung stammen daher aus der Lektüre vom 24. Oktober 2026 und wurden nicht erneut gelesen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            App: '[Jan](/de/power-local-llm/jan-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Gratis / Apache-2.0-Variante',
            'Wesentlicher Unterschied': 'Quelloffene Desktop-Chat-App mit eigenem Modell-Hub, MCP-Unterstützung und optionalen Cloud-Anbindungen',
          },
          {
            App: '[GPT4All](/de/power-local-llm/gpt4all-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wesentlicher Unterschied': 'Lokal ausgerichtete Desktop-App mit Datei-Chat über LocalDocs',
          },
          {
            App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Gratis / Closed Source',
            'Wesentlicher Unterschied': 'Ausgereifter Modell-Runner mit lokalem Server; die App selbst ist nicht quelloffen',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen jeder App vor der Wahl auf deren eigener Seite; die Tabelle ist ein Ausgangspunkt, kein Ranking.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Brauche ich ein IIMAGINE-Konto?',
            a: 'Nein, laut Hersteller funktioniert die Desktop-App ohne Konto. Ein Konto oder Abonnement kommt bei Premium-Plugins und der separaten Cloud-Plattform des Unternehmens ins Spiel.',
          },
          {
            q: 'Läuft sie auf einem Intel-Mac?',
            a: 'Laut Release-Dateien nicht: Das GitHub-Release v0.1.2 enthält nur macOS-Builds für arm64 (.dmg und .zip), und die Download-Seite des Herstellers (gelesen am 24. Oktober 2026) nennt nur Apple Silicon (M1 bis M4). Die Windows- und Linux-Builds sind 64-Bit.',
          },
          {
            q: 'Warum zeigt Windows eine Sicherheitswarnung?',
            a: 'Die Download-Seite des Herstellers (gelesen am 24. Oktober 2026) gibt an, dass der Windows-Installer noch nicht code-signiert ist; SmartScreen kann daher eine Warnung zeigen, die Sie mit „Weitere Informationen“ und „Trotzdem ausführen“ bestätigen müssen.',
          },
          {
            q: 'Können andere Programme ihre Modelle nutzen?',
            a: 'Der Hersteller sagt, dass eine OpenAI-kompatible API auf localhost bereitsteht, mit der sich Werkzeuge wie Cursor und VS Code verbinden können. Im Quellcode wird die mitgelieferte Engine mit --host 127.0.0.1 gestartet und bietet laut ARCHITECTURE.md /v1/chat/completions, /v1/embeddings und /health; die Startargumente enthalten keine Option für einen API-Schlüssel, und PromptQuorum hat nicht bestätigt, ob der Endpunkt für andere Werkzeuge gedacht ist.',
          },
          {
            q: 'Wird IIMAGINE Desktop noch weiterentwickelt?',
            a: 'Version 0.1.2 stammt vom 31. August 2026. Am 22. Dezember 2026, 113 Tage später, zeigte das GitHub-Repository kein neueres Release und keinen neueren Commit; das liegt jenseits der Drei-Monats-Grenze, ab der PromptQuorum ein Projekt als möglicherweise nicht mehr gepflegt kennzeichnet. In den gelesenen Quellen fand PromptQuorum keine Aussage, dass das Projekt archiviert oder eingestellt ist.',
          },
          {
            q: 'Wie viel Arbeitsspeicher braucht die App?',
            a: 'Die Quellen nennen kein Minimum für die App selbst. Die README ordnet 4, 8, 16 und 32 GB oder mehr RAM vier Gemma-4-Größen zu, und das Benutzerhandbuch warnt, dass ein Modell mit 16 GB Bedarf auf einem Rechner mit 16 GB nicht passt, weil auch Betriebssystem und andere Programme Speicher brauchen. Es ist immer nur ein Modell geladen, und es wird standardmäßig nach zwei Minuten ohne Nutzung entladen.',
          },
          {
            q: 'Aktualisiert sich die App selbst?',
            a: 'PromptQuorum fand am 22. Dezember 2026 weder in main.js noch in package.json Code für automatische Updates, und ARCHITECTURE.md sagt, Engine-Updates kämen nur mit App-Updates. Wie der Hersteller neue Versionen ausliefert, steht in den gelesenen Quellen nicht; prüfen Sie die Release-Seite auf GitHub.',
          },
          {
            q: 'Kann ich sie auch in anderen Sprachen als Englisch nutzen?',
            a: 'PromptQuorum fand am 22. Dezember 2026 keine Übersetzungsdateien im Repository, und die README nennt keine Oberflächensprachen; rechnen Sie also mit einer englischen Oberfläche. Wie gut ein Modell in einer anderen Sprache antwortet, hängt vom Modell ab; die mitgelieferte Liste beschreibt Qwen 3 8B mit „multilingual support“, und PromptQuorum hat das nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'IIMAGINE Desktop wirkt wie ein vielversprechender Weg zu einer quelloffenen Desktop-Chat-App, die sich wie normale Software installieren lässt, lokale Modelle ausführt, mit Ihren Dateien chattet und eine localhost-API bietet, wobei Cloud-Anbieter optional bleiben. Dem stehen eine frühe 0.x-Version, deren Repository nach dem 31. August 2026 kein Update zeigte und die daher womöglich nicht mehr gepflegt wird, fehlende öffentliche Erfahrungswerte, ein Mac-Build nur für Apple Silicon, ein laut Hersteller nicht signierter Windows-Installer sowie Datenschutz- und Verschlüsselungsangaben gegenüber, die PromptQuorum im Quellcode nicht bestätigen konnte. Die App passt zu Desktop-Nutzern, die eine kostenlose, lesbare MIT-Codebasis ausprobieren und das Wartungsrisiko in Kauf nehmen, nachdem sie geprüft haben, dass das jüngste Release auf ihrem System noch läuft; wer sensible Daten verarbeitet, sollte selbst prüfen, etwa im rein lokalen Modus mit überwachtem Netzwerk, dass nichts den Rechner verlässt.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[IIMAGINE Desktop auf iimagine.ai](https://www.iimagine.ai/open-source) — Funktionsliste, Technologie-Stack, Datenschutzstufen und Plattformen, gelesen am 24. Oktober 2026; die Website lieferte auf die automatisierte Anfrage von PromptQuorum am 22. Dezember 2026 HTTP 403.',
          '[Downloads von IIMAGINE Desktop](https://www.iimagine.ai/downloads) — Version 0.1.2, Plattformanforderungen und Installationshinweise, gelesen am 24. Oktober 2026 (HTTP 403 am 22. Dezember 2026).',
          '[IIMAGINE Desktop auf GitHub](https://github.com/iimagine-ai/desktop) — README, MIT-Lizenz, Repository-Daten und Release-Seite (v0.1.2 veröffentlicht am 31. August 2026, v0.1.1 am 24. Juli 2026), gelesen am 22. Dezember 2026.',
          '[Quelldateien von IIMAGINE Desktop](https://github.com/iimagine-ai/desktop/tree/main) — ARCHITECTURE.md, engine/version.json, engine-manager.js, manifest-manager.js, main.js, storage.js, tts-service.js, model-registry-bundled.json, package.json und docs/user-guide/models.md, gelesen am 22. Dezember 2026.',
          '[Seite „Local AI“](https://www.iimagine.ai/features/local-ai) — Beschreibung der Desktop-App, der lokalen API und der Modellempfehlungen durch den Hersteller, gelesen am 24. Oktober 2026 (HTTP 403 am 22. Dezember 2026).',
          '[Datenschutzerklärung von IIMAGINE](https://www.iimagine.ai/privacy) — Geltungsbereich, Drittanbieter und Abschnitt zum Desktop Companion, zuletzt aktualisiert im August 2026, gelesen am 24. Oktober 2026 (HTTP 403 am 22. Dezember 2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Jan-Rezension](/de/power-local-llm/jan-review) — eine quelloffene Offline-Desktop-Chat-App.',
          '[GPT4All-Rezension](/de/power-local-llm/gpt4all-review) — eine lokal ausgerichtete Desktop-App mit Dokumenten-Chat.',
          '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — ein Desktop-Modell-Runner mit lokalem Server.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/iimagine-desktop-review-hero-es.webp',
    title: 'Reseña de IIMAGINE Desktop: app de chat con IA local y código abierto',
    seoTitle: 'Reseña de IIMAGINE Desktop: chat con IA local, open source',
    intro: 'IIMAGINE Desktop es una app de chat de escritorio gratuita, con licencia MIT, de [IIMAGINE](https://www.iimagine.ai/open-source) para macOS, Windows y Linux. Incluye un motor de inferencia local, chatea con tus documentos (según el README), habla y expone en localhost una API compatible con OpenAI, con proveedores en la nube como opción. Su última versión, la 0.1.2, es del 31 de agosto de 2026, así que el proyecto lleva más de tres meses sin actualización. Esta reseña se basa en el repositorio de GitHub, su página de versiones y sus archivos de código fuente (leídos el 22 de diciembre de 2026) y en el sitio web y la política de privacidad del fabricante (leídos el 24 de octubre de 2026; el sitio devolvió HTTP 403 a la petición automatizada de PromptQuorum el 22 de diciembre de 2026); PromptQuorum no ha probado la app en persona.',
    metaDescription: 'Reseña de IIMAGINE Desktop: app MIT de código abierto con motor local; según el README, chat con documentos, voz y API localhost. v0.1.2; sin probar.',
    twitterDescription: 'Reseña de IIMAGINE Desktop: app de chat MIT gratuita con motor local incluido, claves de nube opcionales y API localhost. Qué confirman las fuentes y qué no.',
    audience: 'Usuarios de escritorio que quieren una app de chat gratuita y de código abierto que ejecute modelos locales sin terminal, y necesitan saber qué confirman las fuentes, qué sigue siendo nube opcional y qué no está probado.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña IIMAGINE Desktop',
    targetKeywords: [
      'reseña iimagine desktop',
      'iimagine desktop',
      'app de escritorio de ia local de código abierto',
      'app de chat con ia local y api localhost',
      'app de ia privada para escritorio licencia mit',
      'iimagine ia local',
    ],
    current_models_mentioned: ['Gemma 4', 'Qwen 3', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon', 'Windows 10', 'Ubuntu 20.04'],
    leadAnswerBlock: '**IIMAGINE Desktop 0.1.2 (31 de agosto de 2026) es una app de chat de escritorio de código abierto que ejecuta modelos locales con un motor incluido; la nube es opcional.** GitHub no muestra novedades desde entonces, así que puede estar sin mantenimiento; la privacidad la declara el fabricante.',
    quickAnswerTop: {
      es: {
        question: '¿IIMAGINE Desktop es totalmente local?',
        answer: 'Por defecto, según el fabricante: los modelos se ejecutan con el motor incluido y, en modo local, ningún dato sale del equipo. Aun así es una herramienta híbrida: puedes enviar una conversación a proveedores en la nube con tus propias claves de API, usar la búsqueda web opcional o la voz en la nube e instalar plugins premium de pago.',
        bullets: [
          'Chat con documentos PDF, Word, CSV y Markdown según el README; los archivos de código fuente que PromptQuorum leyó no lo confirman.',
          'Entrada de voz, chat de voz y síntesis de voz local con el modelo Kokoro.',
          'Cliente MCP, ejecutor de agentes, skills, personas, plugins y un endpoint compatible con OpenAI en localhost.',
          'La versión 0.1.2 es del 31 de agosto de 2026; GitHub no mostraba nada más reciente el 22 de diciembre de 2026 (113 días después), así que el proyecto puede estar sin mantenimiento.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es IIMAGINE Desktop?', anchor: 'what-is-iimagine-desktop' },
      { label: 'Cómo obtenerla', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Funciones indicadas por el fabricante', anchor: 'key-features' },
      { label: 'Flujo de datos: local y nube', anchor: 'privacy' },
      { label: 'Quién debería usarla', anchor: 'who-should-use' },
      { label: 'Lo que PromptQuorum no pudo verificar', anchor: 'who-should-not-use' },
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
            text: 'IIMAGINE Desktop es una app Electron de código abierto que descarga modelos GGUF, los ejecuta en tu ordenador y chatea con tus archivos; los proveedores en la nube son un extra opcional.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas como cualquier app, dejas que elija un modelo acorde con tu RAM y chateas; según el fabricante, la app en sí no necesita cuenta, y enviar un chat a un proveedor en la nube es una decisión que tomas en cada conversación.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.1.2 se publicó el 31 de agosto de 2026, 113 días antes del 22 de diciembre de 2026; GitHub no mostraba ninguna versión ni commit posterior, así que el proyecto supera el límite de tres meses y puede estar sin mantenimiento.',
          'Madurez: una serie 0.x; la página de versiones de GitHub lista la v0.1.1 (24 de julio de 2026) y la v0.1.2 (31 de agosto de 2026), así que cabe esperar aristas sin pulir.',
          'Motor: un «iimagine-engine» incluido que el repositorio identifica como un servidor llama.cpp renombrado (compilación b9524 del 5 de junio de 2026) y que ejecuta modelos GGUF de Hugging Face.',
          'Alcance: los proveedores en la nube, la búsqueda web opcional, la voz en la nube y los plugins premium de pago quedan fuera del modo local por defecto.',
          'Fabricante: IIMAGINE, que también vende una plataforma en la nube aparte que esta reseña no cubre.',
        ],
        callouts: [
          { type: 'warning', text: 'Aviso: IIMAGINE Desktop no recibe ninguna actualización desde el 31 de agosto de 2026 (versión 0.1.2) y puede estar sin mantenimiento; comprueba que sigue funcionando en tu sistema antes de depender de ella.' },
          {
            type: 'note',
            text: 'Esta reseña se basa en el repositorio de GitHub (README, página de versiones y archivos de código fuente, leídos el 22 de diciembre de 2026) y en iimagine.ai y su política de privacidad (leídos el 24 de octubre de 2026; el sitio devolvió HTTP 403 a la petición automatizada de PromptQuorum el 22 de diciembre de 2026, por lo que esas páginas no se pudieron volver a leer). PromptQuorum no ha instalado, ejecutado ni medido la app, por lo que no se evalúan la velocidad ni la calidad de las respuestas.',
          },
        ],
      },
      overview: {
        id: 'what-is-iimagine-desktop',
        title: '¿Qué es IIMAGINE Desktop?',
        content: [
          '**IIMAGINE Desktop es una app de escritorio independiente para chatear con modelos abiertos en tu propio equipo, publicada con licencia MIT en el repositorio de GitHub iimagine-ai/desktop.** Está construida con Electron y, según el fabricante, guarda las conversaciones en una base de datos SQLite cifrada y funciona sin cuenta.',
          'La empresa IIMAGINE también gestiona una plataforma en la nube aparte, con cuentas y planes de créditos. Es otro producto; esta reseña cubre solo la app de escritorio y trata las opciones de nube del fabricante únicamente donde la propia app las ofrece.',
          'ARCHITECTURE.md y engine/version.json del repositorio describen el motor como un binario llama-server de llama.cpp renombrado, fijado en la compilación b9524 (versión del 5 de junio de 2026), que se inicia al elegir un modelo o enviar un mensaje (leído el 22 de diciembre de 2026).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerla',
        content: [
          '**La app es una descarga con instalador normal para macOS, Windows y Linux; los archivos están alojados como recursos de versiones en GitHub y enlazados desde la página de descargas del fabricante.**',
        ],
        columns: ['Plataforma', 'Cómo obtenerla'],
        rows: [
          {
            Plataforma: 'macOS',
            'Cómo obtenerla': '[.dmg para Apple Silicon](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2-arm64.dmg), macOS 12 o posterior, 132 MB',
          },
          {
            Plataforma: 'Windows',
            'Cómo obtenerla': '[Instalador .exe de 64 bits](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop.Setup.0.1.2.exe), Windows 10 o posterior, 266 MB',
          },
          {
            Plataforma: 'Linux',
            'Cómo obtenerla': '[.AppImage](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2.AppImage), Ubuntu 20.04 o equivalente, 139 MB',
          },
          {
            Plataforma: 'Sitio web',
            'Cómo obtenerla': '[iimagine.ai/open-source](https://www.iimagine.ai/open-source) y [página de descargas](https://www.iimagine.ai/downloads)',
          },
          {
            Plataforma: 'Política de privacidad',
            'Cómo obtenerla': '[iimagine.ai/privacy](https://www.iimagine.ai/privacy)',
          },
          {
            Plataforma: 'Código fuente',
            'Cómo obtenerla': '[github.com/iimagine-ai/desktop](https://github.com/iimagine-ai/desktop), MIT',
          },
        ],
        note: 'Versión reseñada: 0.1.2, la última en la página de versiones de GitHub el 22 de diciembre de 2026. Los archivos de la versión confirman una compilación para macOS solo para Apple Silicon (.dmg y .zip arm64) y un AppImage de Linux que aparece por primera vez en la 0.1.2. La página de descargas del fabricante (leída el 24 de octubre de 2026) describe la compilación de macOS como firmada y notarizada y dice que el instalador de Windows no está firmado con certificado de código, por lo que SmartScreen puede mostrar un aviso; PromptQuorum no pudo volver a leer esa página el 22 de diciembre de 2026 (HTTP 403). La app es gratuita y no necesita cuenta, según el fabricante; compilar desde el código fuente con Node.js 18 o posterior es la vía para desarrolladores del README.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Las fuentes indican versiones mínimas del sistema operativo, pero ningún requisito de RAM ni de disco para la app; los modelos que descargues determinan lo que necesita tu equipo.**',
        ],
        columns: ['Elemento', 'Lo que dicen las fuentes'],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'macOS 12 o posterior (Apple Silicon), Windows 10 o posterior (64 bits), Ubuntu 20.04 o equivalente',
          },
          {
            Elemento: 'Elección de modelo',
            'Lo que dicen las fuentes': 'Un Model Advisor analiza la RAM y la GPU y recomienda un modelo; el README asocia 4, 8, 16 y 32 GB o más con cuatro tamaños de Gemma 4',
          },
          {
            Elemento: 'Lista de modelos',
            'Lo que dicen las fuentes': 'La lista incluida (model-registry-bundled.json) tiene 25 entradas: 17 modelos de chat de Gemma 4, Qwen 3, Llama, Mistral, DeepSeek R1 Distill y Phi 4, tres modelos MOSS TTS, tres de generación de imágenes y dos de embeddings; una entrada es una versión comunitaria de Qwen con la etiqueta «Uncensored (Aggressive)»',
          },
          {
            Elemento: 'Descarga de modelos',
            'Lo que dicen las fuentes': 'Los archivos GGUF vienen de Hugging Face mediante el Model Browser integrado, así que el primer modelo requiere internet; la mayoría de los enlaces del registro apuntan a cuantizaciones de bartowski',
          },
          {
            Elemento: 'GPU',
            'Lo que dicen las fuentes': 'Se admite la descarga de capas a la GPU (engine-manager.js pide todas las capas en la GPU salvo que se cambie); no se indica que sea obligatoria',
          },
          {
            Elemento: 'Espacio en disco',
            'Lo que dicen las fuentes': 'No se indica para la app; cada modelo es una descarga aparte',
          },
          {
            Elemento: 'Uso de memoria',
            'Lo que dicen las fuentes': 'Según la guía de usuario, solo hay un modelo activo en memoria a la vez y se descarga tras dos minutos de inactividad por defecto; los tamaños habituales van de 1,5 a 8 GB',
          },
          {
            Elemento: 'Ventana de contexto',
            'Lo que dicen las fuentes': 'engine-manager.js usa 4096 tokens por defecto, salvo que lo cambies en los ajustes',
          },
          {
            Elemento: 'Síntesis de voz',
            'Lo que dicen las fuentes': 'tts-service.js crea un entorno virtual de Python y ejecuta pip install de kokoro, soundfile y numpy, así que la voz local necesita Python 3.10 o posterior',
          },
        ],
        note: 'La lista de modelos y los valores por defecto proceden de model-registry-bundled.json, engine-manager.js, tts-service.js y la guía de usuario del repositorio (leídos el 22 de diciembre de 2026). El README dice que no hace falta software externo; la síntesis de voz local es la excepción que se encontró en el código fuente. PromptQuorum no ejecutó la app, así que no vio el catálogo integrado. Los mínimos del sistema operativo proceden de la página de descargas del fabricante (leída el 24 de octubre de 2026) y no se volvieron a leer.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones indicadas por el fabricante',
        content: [
          '**Cada punto de abajo procede del sitio web o del README del fabricante; ninguno se ha probado, y los archivos de código fuente que PromptQuorum leyó no confirman todos (véase «Lo que PromptQuorum no pudo verificar»).**',
        ],
        items: [
          '**Chat y modelos.** Chat con respuesta en streaming, historial de conversaciones y cambio de modelo sobre un motor incluido, con un catálogo GGUF seleccionado, descargas reanudables y una recomendación basada en el hardware.',
          '**Documentos.** Una base de conocimiento para archivos PDF, Word, CSV y Markdown con búsqueda vectorial, más Folder Connect, que indexa una carpeta y vigila sus cambios.',
          '**Voz.** Entrada de voz, un modo de chat de voz y síntesis de voz local con el modelo Kokoro; el README también menciona síntesis de voz en la nube.',
          '**Herramientas y extensiones.** Un cliente MCP, un ejecutor de agentes para tareas de varios pasos con llamadas a herramientas, skills en Markdown, personas, un gestor de prompts, búsqueda web opcional y un sistema de plugins basado en hooks.',
          '**API local.** Un endpoint compatible con OpenAI en localhost que, según el fabricante, otras herramientas como Cursor y VS Code pueden usar; en el código fuente es el servidor del motor incluido, iniciado en 127.0.0.1.',
          '**Almacenamiento.** El README dice que las conversaciones se guardan en SQLite con cifrado SQLCipher (AES-256); PromptQuorum no encontró ese cifrado en los archivos de código fuente que leyó (véase «Lo que PromptQuorum no pudo verificar»).',
        ],
        note: 'Los plugins premium (memoria, gestión de clientes, herramientas sectoriales) se venden aparte en el mercado de plugins del fabricante y requieren suscripción; la app base no.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos: local y nube',
        content: [
          '**El fabricante describe tres niveles de privacidad que eliges en cada conversación: modelos locales en tu equipo, la nube regional de tu organización (Azure, AWS o Google Cloud) con tus propias credenciales, o proveedores externos como OpenAI, Anthropic, Google u OpenRouter con tus propias claves de API.** Solo el primero mantiene los datos en el dispositivo. El README añade que cada mensaje indica si se quedó en local o fue a un proveedor en la nube.',
          'El sitio y el README afirman que la app no recopila telemetría ni necesita cuenta, y que un modelo local no realiza llamadas de red; la guía de usuario del repositorio añade, en esencia, que todos los modelos se ejecutan en tu equipo y que tus datos no salen de él. Las descargas de modelos, la búsqueda web, la voz en la nube y el mercado de plugins premium necesitan internet por naturaleza. La política de privacidad (actualizada en agosto de 2026, leída el 24 de octubre de 2026) menciona las «desktop applications» en su ámbito, pero describe el tratamiento de datos de la plataforma web y de un futuro «Desktop Companion»; no cita IIMAGINE Desktop 0.1.2 ni la afirmación de que no hay telemetría.',
          'PromptQuorum también leyó archivos de código fuente del repositorio público el 22 de diciembre de 2026. engine-manager.js inicia el servidor de modelos con --host 127.0.0.1, así que escucha en la dirección de bucle local. manifest-manager.js pide una lista de modelos a raw.githubusercontent.com/iimagine-ai/model-registry al iniciar la app y recurre a la lista incluida; esa dirección devolvió HTTP 404 a PromptQuorum el 22 de diciembre de 2026. tts-service.js instala los paquetes de Kokoro con pip. main.js envía el chat en la nube a OpenAI, Anthropic, Google u OpenRouter con la clave que guardas; sin clave y con un token guardado, hace la petición a app.iimagine.ai, mientras que validateToken() en el mismo archivo siempre devuelve un usuario invitado, así que PromptQuorum no pudo saber si esa ruta es accesible en la 0.1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante y la lectura de PromptQuorum de archivos de código fuente públicos, no una auditoría. PromptQuorum no ha ejecutado la app ni ha inspeccionado su tráfico de red, así que «sin telemetría» y «ningún dato sale del equipo» se consideran aquí no verificados.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usarla',
        items: [
          '**Usuarios de escritorio preocupados por la privacidad** que quieren descargar un instalador, elegir un modelo local y chatear con sus propios documentos sin terminal.',
          '**Desarrolladores** que buscan un endpoint localhost compatible con OpenAI y un código con licencia MIT que puedan leer.',
          '**Equipos que también usan modelos en la nube aprobados** y quieren una sola app que cambie entre local y sus propias credenciales de nube.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que PromptQuorum no pudo verificar',
        items: [
          '**Comportamiento real.** PromptQuorum no ejecutó la app, por lo que no se evalúan la velocidad, la estabilidad, la calidad de las respuestas ni la precisión del chat con documentos.',
          '**Mantenimiento.** El 22 de diciembre de 2026 el repositorio de GitHub no mostraba ninguna versión ni commit posterior al 31 de agosto de 2026 (113 días). PromptQuorum no pudo saber si el desarrollo continúa en privado o en otro sitio.',
          '**Afirmaciones de privacidad.** «Sin telemetría» y «funciona totalmente sin conexión con modelos locales» proceden del README (el sitio web no se volvió a leer); la política no tiene una sección específica de escritorio para esta versión y no se inspeccionó el tráfico. El código fuente muestra una petición de lista de modelos al iniciar, una instalación opcional con pip para la voz y rutas opcionales a la nube (véase la sección de flujo de datos).',
          '**Almacenamiento cifrado.** El README y ARCHITECTURE.md hablan de AES-256 con SQLCipher y una clave del llavero del sistema operativo. En storage.js la base de datos se abre con better-sqlite3 como new Database(dbPath), sin clave ni ajuste de cifrado; package.json no lista ningún paquete SQLCipher y PromptQuorum no encontró ninguna llamada a la dependencia keytar en los archivos JavaScript. Por eso la afirmación de cifrado no está confirmada.',
          '**Documentos e imágenes.** El README menciona una base de conocimiento y Folder Connect con los archivos kb-storage.js y folder-connect.js; ninguno está en el árbol del repositorio que PromptQuorum leyó, aunque main.js contiene código para adjuntar archivos PDF (hasta 20 MB), Word, de texto e imágenes (hasta 10 MB). ARCHITECTURE.md también nombra un archivo de motor Stable Diffusion que tampoco está, mientras que la lista de modelos incluye tres entradas de generación de imágenes. El historial de commits del repositorio muestra que kb-storage.js, folder-connect.js y assistant-storage.js se eliminaron en un commit del 19 de agosto de 2026 (leído el 22 de diciembre de 2026), por lo que el README y ARCHITECTURE.md podrían estar desactualizados. No está confirmado que alguna de las dos funciones opere en la 0.1.2.',
          '**API local.** ARCHITECTURE.md dice que el motor sirve una API compatible con OpenAI en un puerto localhost dinámico; el código usa por defecto el puerto 8847 y sus argumentos de arranque no incluyen ninguna opción de clave de API. No está confirmado que la app ofrezca ese endpoint a otras herramientas como dice el fabricante, ni qué lo protege más allá de la dirección de bucle local.',
          '**Madurez.** El repositorio se creó el 11 de julio de 2026 y lista dos versiones; el 22 de diciembre de 2026 la API de GitHub informaba de cero forks y cero incidencias abiertas, así que apenas hay trayectoria en la comunidad.',
          '**Sitio web del fabricante.** iimagine.ai devolvió HTTP 403 a las peticiones automatizadas de PromptQuorum el 22 de diciembre de 2026, así que lo tomado de la página de descargas, la página de funciones y la política de privacidad procede de la lectura del 24 de octubre de 2026 y no se volvió a leer.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / variante de Apache 2.0',
            'Diferencia clave': 'App de chat de escritorio de código abierto con su propio hub de modelos, compatibilidad con MCP y conexiones opcionales a la nube',
          },
          {
            App: '[GPT4All](/es/power-local-llm/gpt4all-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de escritorio centrada en lo local, con chat con archivos mediante LocalDocs',
          },
          {
            App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'Ejecutor de modelos pulido con servidor local; la propia app no es de código abierto',
          },
        ],
        note: 'Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página antes de decidir; la tabla es un punto de partida, no un ranking.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una cuenta de IIMAGINE?',
            a: 'No, según el fabricante: la app de escritorio funciona sin cuenta. Una cuenta o suscripción aparece en los plugins premium y en la plataforma en la nube aparte de la empresa.',
          },
          {
            q: '¿Funciona en un Mac con Intel?',
            a: 'No según los archivos de la versión: la versión v0.1.2 de GitHub ofrece solo compilaciones de macOS para arm64 (.dmg y .zip), y la página de descargas del fabricante (leída el 24 de octubre de 2026) lista solo Apple Silicon (M1 a M4). Las compilaciones de Windows y Linux son de 64 bits.',
          },
          {
            q: '¿Por qué Windows muestra una advertencia de seguridad?',
            a: 'La página de descargas del fabricante (leída el 24 de octubre de 2026) indica que el instalador de Windows aún no está firmado con certificado de código, por lo que SmartScreen puede mostrar un aviso que debes superar con «Más información» y «Ejecutar de todas formas».',
          },
          {
            q: '¿Pueden otras apps usar sus modelos?',
            a: 'El fabricante dice que sirve una API compatible con OpenAI en localhost a la que pueden conectarse herramientas como Cursor y VS Code. En el código fuente, el motor incluido se inicia con --host 127.0.0.1 y, según ARCHITECTURE.md, ofrece /v1/chat/completions, /v1/embeddings y /health; los argumentos de arranque no incluyen ninguna opción de clave de API, y PromptQuorum no confirmó si el endpoint está pensado para otras herramientas.',
          },
          {
            q: '¿Se sigue actualizando IIMAGINE Desktop?',
            a: 'La versión 0.1.2 es del 31 de agosto de 2026. El 22 de diciembre de 2026, 113 días después, el repositorio de GitHub no mostraba ninguna versión ni commit más reciente, lo que supera el límite de tres meses con el que PromptQuorum marca un proyecto posiblemente sin mantenimiento. En las fuentes que leyó, PromptQuorum no encontró ninguna declaración de que el proyecto esté archivado o descontinuado.',
          },
          {
            q: '¿Cuánta memoria necesita?',
            a: 'Las fuentes no indican un mínimo para la app en sí. El README asocia 4, 8, 16 y 32 GB o más de RAM con cuatro tamaños de Gemma 4, y la guía de usuario advierte de que un modelo que necesita 16 GB no cabe en un equipo de 16 GB, porque el sistema operativo y otros programas también necesitan memoria. Solo se carga un modelo a la vez y, por defecto, se descarga tras dos minutos sin uso.',
          },
          {
            q: '¿Se actualiza sola la app?',
            a: 'PromptQuorum no encontró el 22 de diciembre de 2026 código de actualización automática en main.js ni en package.json, y ARCHITECTURE.md dice que las actualizaciones del motor llegan solo con las de la app. Las fuentes que leyó PromptQuorum no explican cómo entrega el fabricante las nuevas versiones; consulta la página de versiones de GitHub.',
          },
          {
            q: '¿Puedo usarla en otros idiomas además del inglés?',
            a: 'PromptQuorum no encontró archivos de traducción en el repositorio el 22 de diciembre de 2026 y el README no nombra idiomas de interfaz, así que cuenta con una interfaz en inglés. Lo bien que responda un modelo en otro idioma depende del modelo; la lista incluida describe Qwen 3 8B con «multilingual support», y PromptQuorum no lo probó.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'IIMAGINE Desktop parece una opción prometedora para tener una app de chat de escritorio de código abierto que se instala como un programa normal, ejecuta modelos locales, chatea con tus archivos y ofrece una API localhost, con los proveedores en la nube como algo opcional. En contra, es una versión 0.x temprana cuyo repositorio no mostraba ninguna actualización después del 31 de agosto de 2026, por lo que puede estar sin mantenimiento, sin trayectoria pública, con una compilación para Mac solo para Apple Silicon, un instalador de Windows que su fabricante dice que no está firmado y afirmaciones de privacidad y cifrado que PromptQuorum no pudo confirmar en el código fuente. Encaja con usuarios de escritorio que quieren probar un código MIT gratuito y legible y aceptan el riesgo de mantenimiento, tras comprobar que la última versión sigue funcionando en su sistema; quien maneje datos sensibles debería comprobar por su cuenta, por ejemplo en modo solo local con la red monitorizada, que nada sale del equipo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[IIMAGINE Desktop en iimagine.ai](https://www.iimagine.ai/open-source) — lista de funciones, pila tecnológica, niveles de privacidad y plataformas, leído el 24 de octubre de 2026; el sitio devolvió HTTP 403 a la petición automatizada de PromptQuorum el 22 de diciembre de 2026.',
          '[Descargas de IIMAGINE Desktop](https://www.iimagine.ai/downloads) — versión 0.1.2, requisitos de plataforma y notas de instalación, leído el 24 de octubre de 2026 (HTTP 403 el 22 de diciembre de 2026).',
          '[IIMAGINE Desktop en GitHub](https://github.com/iimagine-ai/desktop) — README, licencia MIT, datos del repositorio y página de versiones (v0.1.2 publicada el 31 de agosto de 2026, v0.1.1 el 24 de julio de 2026), leídos el 22 de diciembre de 2026.',
          '[Archivos de código fuente de IIMAGINE Desktop](https://github.com/iimagine-ai/desktop/tree/main) — ARCHITECTURE.md, engine/version.json, engine-manager.js, manifest-manager.js, main.js, storage.js, tts-service.js, model-registry-bundled.json, package.json y docs/user-guide/models.md, leídos el 22 de diciembre de 2026.',
          '[Página Local AI](https://www.iimagine.ai/features/local-ai) — descripción del fabricante de la app de escritorio, la API local y las recomendaciones de modelos, leída el 24 de octubre de 2026 (HTTP 403 el 22 de diciembre de 2026).',
          '[Política de privacidad de IIMAGINE](https://www.iimagine.ai/privacy) — ámbito, terceros y la sección del Desktop Companion, actualizada por última vez en agosto de 2026, leída el 24 de octubre de 2026 (HTTP 403 el 22 de diciembre de 2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Jan](/es/power-local-llm/jan-review) — una app de chat de escritorio de código abierto y sin conexión.',
          '[Reseña de GPT4All](/es/power-local-llm/gpt4all-review) — una app de escritorio centrada en lo local con chat con documentos.',
          '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — un ejecutor de modelos de escritorio con servidor local.',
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
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/iimagine-desktop-review-hero-fr.webp',
    title: 'Avis sur IIMAGINE Desktop : appli de chat IA locale open source',
    seoTitle: 'Avis sur IIMAGINE Desktop : chat IA local open source',
    intro: 'IIMAGINE Desktop est une application de chat de bureau gratuite, sous licence MIT, éditée par [IIMAGINE](https://www.iimagine.ai/open-source) pour macOS, Windows et Linux. Elle embarque un moteur d\'inférence local, discute avec vos documents (selon le README), parle et expose sur localhost une API compatible OpenAI, avec des fournisseurs cloud en option. Sa dernière version, la 0.1.2, date du 31 août 2026 : le projet n\'a donc reçu aucune mise à jour depuis plus de trois mois. Cet avis s\'appuie sur le dépôt GitHub, sa page des versions et ses fichiers sources (lus le 22 décembre 2026) ainsi que sur le site et la politique de confidentialité de l\'éditeur (lus le 24 octobre 2026 ; le site a répondu HTTP 403 à la requête automatisée de PromptQuorum le 22 décembre 2026) ; PromptQuorum n\'a pas testé l\'application lui-même.',
    metaDescription: 'Avis sur IIMAGINE Desktop : appli MIT open source, moteur local ; selon le README, chat avec documents, voix, API localhost. 0.1.2 ; non testée.',
    twitterDescription: 'Avis sur IIMAGINE Desktop : appli de chat MIT gratuite avec moteur local, clés cloud facultatives et API localhost. Ce que confirment les sources, et ce qu\'elles ne confirment pas.',
    audience: 'Utilisateurs de bureau qui veulent une appli de chat gratuite et open source exécutant des modèles locaux sans terminal, et qui doivent savoir ce que confirment les sources, ce qui reste du cloud facultatif et ce qui n\'est pas prouvé.',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis IIMAGINE Desktop',
    targetKeywords: [
      'avis iimagine desktop',
      'iimagine desktop',
      'appli de bureau ia locale open source',
      'appli de chat ia locale avec api localhost',
      'appli ia privée de bureau licence mit',
      'iimagine ia locale',
    ],
    current_models_mentioned: ['Gemma 4', 'Qwen 3', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon', 'Windows 10', 'Ubuntu 20.04'],
    leadAnswerBlock: '**IIMAGINE Desktop 0.1.2 (publiée le 31 août 2026) est une appli de chat de bureau open source qui exécute des modèles locaux via un moteur intégré, avec des fournisseurs cloud facultatifs.** GitHub n\'affiche aucune mise à jour depuis, projet peut-être abandonné ; confidentialité selon l\'éditeur.',
    quickAnswerTop: {
      fr: {
        question: 'IIMAGINE Desktop est-elle entièrement locale ?',
        answer: 'Par défaut, selon l\'éditeur : les modèles tournent via le moteur intégré et, en mode local, aucune donnée ne quitte la machine. C\'est toutefois un outil hybride : vous pouvez envoyer une conversation à des fournisseurs cloud avec vos propres clés d\'API, utiliser la recherche web facultative ou la voix dans le cloud, et installer des plugins premium payants.',
        bullets: [
          'Chat avec des fichiers PDF, Word, CSV et Markdown selon le README ; les fichiers sources lus par PromptQuorum ne le confirment pas.',
          'Saisie vocale, chat vocal et synthèse vocale locale avec le modèle Kokoro.',
          'Client MCP, exécuteur d\'agents, skills, personas, plugins et un point d\'accès compatible OpenAI sur localhost.',
          'La version 0.1.2 date du 31 août 2026 ; GitHub n\'affichait rien de plus récent le 22 décembre 2026 (113 jours plus tard) : le projet est peut-être abandonné.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce qu\'IIMAGINE Desktop ?', anchor: 'what-is-iimagine-desktop' },
      { label: 'Où l\'obtenir', anchor: 'get-it' },
      { label: 'Configuration requise', anchor: 'requirements' },
      { label: 'Fonctions annoncées par l\'éditeur', anchor: 'key-features' },
      { label: 'Flux de données : local et cloud', anchor: 'privacy' },
      { label: 'Pour qui', anchor: 'who-should-use' },
      { label: 'Ce que PromptQuorum n\'a pas pu vérifier', anchor: 'who-should-not-use' },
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
            text: 'IIMAGINE Desktop est une appli Electron open source qui télécharge des modèles GGUF, les exécute sur votre ordinateur et discute avec vos fichiers, les fournisseurs cloud étant un complément facultatif.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l\'installez comme n\'importe quelle appli, la laissez choisir un modèle adapté à votre RAM et discutez ; selon l\'éditeur, l\'application elle-même n\'exige aucun compte, et envoyer une conversation à un fournisseur cloud est un choix que vous faites au cas par cas.',
          },
        ],
        items: [
          'Maintenance : la version 0.1.2 a été publiée le 31 août 2026, 113 jours avant le 22 décembre 2026 ; GitHub n\'affichait ni version ni commit plus récents, le projet dépasse donc la limite de trois mois et est peut-être abandonné.',
          'Maturité : une série 0.x ; la page des versions GitHub liste la v0.1.1 (24 juillet 2026) et la v0.1.2 (31 août 2026) ; attendez-vous à des aspérités.',
          'Moteur : un « iimagine-engine » intégré que le dépôt présente comme un serveur llama.cpp renommé (build b9524 du 5 juin 2026), exécutant des modèles GGUF issus de Hugging Face.',
          'Portée : fournisseurs cloud, recherche web facultative, voix dans le cloud et plugins premium payants sortent du cadre local par défaut.',
          'Éditeur : IIMAGINE, qui vend aussi une plateforme cloud distincte que cet avis ne couvre pas.',
        ],
        callouts: [
          { type: 'warning', text: 'Avertissement : IIMAGINE Desktop n\'a reçu aucune mise à jour depuis le 31 août 2026 (version 0.1.2) et est peut-être abandonné ; vérifiez qu\'il fonctionne encore sur votre système avant de vous y fier.' },
          {
            type: 'note',
            text: 'Cet avis s\'appuie sur le dépôt GitHub (README, page des versions et fichiers sources, lus le 22 décembre 2026) ainsi que sur iimagine.ai et sa politique de confidentialité (lus le 24 octobre 2026 ; le site a répondu HTTP 403 à la requête automatisée de PromptQuorum le 22 décembre 2026, ces pages n\'ont donc pas pu être relues). PromptQuorum n\'a ni installé, ni exécuté, ni mesuré l\'application : la vitesse et la qualité des réponses ne sont donc pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is-iimagine-desktop',
        title: 'Qu\'est-ce qu\'IIMAGINE Desktop ?',
        content: [
          '**IIMAGINE Desktop est une application de bureau autonome pour discuter avec des modèles ouverts sur votre propre machine, publiée sous licence MIT dans le dépôt GitHub iimagine-ai/desktop.** Elle repose sur Electron et, selon l\'éditeur, stocke les conversations dans une base SQLite chiffrée et fonctionne sans compte.',
          'L\'entreprise IIMAGINE exploite aussi une plateforme cloud distincte, avec comptes et forfaits à crédits. C\'est un autre produit ; cet avis ne couvre que l\'application de bureau et ne traite les options cloud de l\'éditeur que là où l\'application elle-même les propose.',
          'ARCHITECTURE.md et engine/version.json du dépôt décrivent le moteur comme un binaire llama-server de llama.cpp renommé, figé sur le build b9524 (version du 5 juin 2026), qui démarre quand on choisit un modèle ou envoie un message (lu le 22 décembre 2026).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l\'obtenir',
        content: [
          '**L\'application se télécharge comme un installateur classique pour macOS, Windows et Linux ; les fichiers sont hébergés comme ressources de version GitHub et liés depuis la page de téléchargement de l\'éditeur.**',
        ],
        columns: ['Plateforme', 'Où l\'obtenir'],
        rows: [
          {
            Plateforme: 'macOS',
            'Où l\'obtenir': '[.dmg pour Apple Silicon](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2-arm64.dmg), macOS 12 ou ultérieur, 132 Mo',
          },
          {
            Plateforme: 'Windows',
            'Où l\'obtenir': '[Installateur .exe 64 bits](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop.Setup.0.1.2.exe), Windows 10 ou ultérieur, 266 Mo',
          },
          {
            Plateforme: 'Linux',
            'Où l\'obtenir': '[.AppImage](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2.AppImage), Ubuntu 20.04 ou équivalent, 139 Mo',
          },
          {
            Plateforme: 'Site web',
            'Où l\'obtenir': '[iimagine.ai/open-source](https://www.iimagine.ai/open-source) et [page de téléchargement](https://www.iimagine.ai/downloads)',
          },
          {
            Plateforme: 'Confidentialité',
            'Où l\'obtenir': '[iimagine.ai/privacy](https://www.iimagine.ai/privacy)',
          },
          {
            Plateforme: 'Code source',
            'Où l\'obtenir': '[github.com/iimagine-ai/desktop](https://github.com/iimagine-ai/desktop), MIT',
          },
        ],
        note: 'Version examinée : 0.1.2, la dernière sur la page des versions GitHub le 22 décembre 2026. Les fichiers de la version confirment une version macOS réservée à Apple Silicon (.dmg et .zip arm64) et un AppImage Linux qui apparaît pour la première fois dans la 0.1.2. La page de téléchargement de l\'éditeur (lue le 24 octobre 2026) décrit la version macOS comme signée et notariée et indique que l\'installateur Windows n\'est pas signé, si bien que SmartScreen peut afficher un avertissement ; PromptQuorum n\'a pas pu relire cette page le 22 décembre 2026 (HTTP 403). L\'application est gratuite et sans compte, selon l\'éditeur ; la compilation depuis les sources avec Node.js 18 ou ultérieur est la voie développeur du README.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Les sources donnent des versions minimales de système, mais aucune exigence de RAM ou de disque pour l\'application ; ce sont les modèles téléchargés qui déterminent ce qu\'il faut à votre machine.**',
        ],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'macOS 12 ou ultérieur (Apple Silicon), Windows 10 ou ultérieur (64 bits), Ubuntu 20.04 ou équivalent',
          },
          {
            'Élément': 'Choix du modèle',
            'Ce que disent les sources': 'Un Model Advisor analyse la RAM et le GPU et recommande un modèle ; le README associe 4, 8, 16 et 32 Go ou plus à quatre tailles de Gemma 4',
          },
          {
            'Élément': 'Liste de modèles',
            'Ce que disent les sources': 'La liste intégrée (model-registry-bundled.json) compte 25 entrées : 17 modèles de chat issus de Gemma 4, Qwen 3, Llama, Mistral, DeepSeek R1 Distill et Phi 4, trois modèles MOSS TTS, trois de génération d\'images et deux d\'embeddings ; une entrée est un Qwen communautaire libellé « Uncensored (Aggressive) »',
          },
          {
            'Élément': 'Téléchargement',
            'Ce que disent les sources': 'Les fichiers GGUF viennent de Hugging Face via le Model Browser intégré : le premier modèle nécessite donc internet ; la plupart des liens du registre pointent vers des quantifications de bartowski',
          },
          {
            'Élément': 'GPU',
            'Ce que disent les sources': 'Le déchargement sur GPU est pris en charge (engine-manager.js demande toutes les couches sur le GPU sauf réglage contraire) ; un GPU n\'est pas indiqué comme obligatoire',
          },
          {
            'Élément': 'Espace disque',
            'Ce que disent les sources': 'Non indiqué pour l\'application ; chaque modèle est un téléchargement distinct',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Selon le guide utilisateur, un seul modèle est actif en mémoire à la fois et il est déchargé après deux minutes d\'inactivité par défaut ; les tailles courantes vont de 1,5 à 8 Go',
          },
          {
            'Élément': 'Fenêtre de contexte',
            'Ce que disent les sources': 'engine-manager.js utilise 4096 jetons par défaut, sauf réglage contraire dans les paramètres',
          },
          {
            'Élément': 'Synthèse vocale',
            'Ce que disent les sources': 'tts-service.js crée un environnement virtuel Python et exécute pip install pour kokoro, soundfile et numpy ; la voix locale exige donc Python 3.10 ou ultérieur',
          },
        ],
        note: 'La liste de modèles et les valeurs par défaut viennent de model-registry-bundled.json, engine-manager.js, tts-service.js et du guide utilisateur du dépôt (lus le 22 décembre 2026). Le README dit qu\'aucun logiciel externe n\'est nécessaire ; la synthèse vocale locale est l\'exception trouvée dans le code source. PromptQuorum n\'a pas exécuté l\'application et n\'a donc pas vu son catalogue intégré. Les versions minimales du système proviennent de la page de téléchargement de l\'éditeur (lue le 24 octobre 2026) et n\'ont pas été relues.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées par l\'éditeur',
        content: [
          '**Chaque point ci-dessous provient du site ou du README de l\'éditeur ; aucun n\'a été testé, et les fichiers sources lus par PromptQuorum ne les confirment pas tous (voir « Ce que PromptQuorum n\'a pas pu vérifier »).**',
        ],
        items: [
          '**Chat et modèles.** Chat en streaming, historique des conversations et changement de modèle sur un moteur intégré, avec un catalogue GGUF sélectionné, des téléchargements reprenables et une recommandation selon le matériel.',
          '**Documents.** Une base de connaissances pour les fichiers PDF, Word, CSV et Markdown avec recherche vectorielle, plus Folder Connect, qui indexe un dossier et surveille ses modifications.',
          '**Voix.** Saisie vocale, mode de chat vocal et synthèse vocale locale avec le modèle Kokoro ; le README mentionne aussi la synthèse vocale dans le cloud.',
          '**Outils et extensions.** Un client MCP, un exécuteur d\'agents pour les tâches en plusieurs étapes avec appels d\'outils, des skills en Markdown, des personas, un gestionnaire de prompts, la recherche web facultative et un système de plugins fondé sur des hooks.',
          '**API locale.** Un point d\'accès compatible OpenAI sur localhost que, selon l\'éditeur, d\'autres outils comme Cursor et VS Code peuvent utiliser ; dans le code source, c\'est le serveur du moteur intégré, lancé sur 127.0.0.1.',
          '**Stockage.** Le README indique que les conversations sont conservées dans SQLite avec chiffrement SQLCipher (AES-256) ; PromptQuorum n\'a pas trouvé ce chiffrement dans les fichiers sources lus (voir « Ce que PromptQuorum n\'a pas pu vérifier »).',
        ],
        note: 'Les plugins premium (mémoire, gestion de clients, outils métiers) sont vendus séparément sur la place de marché de l\'éditeur et exigent un abonnement ; l\'application de base, non.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données : local et cloud',
        content: [
          '**L\'éditeur décrit trois niveaux de confidentialité que vous choisissez à chaque conversation : modèles locaux sur votre machine, cloud régional de votre organisation (Azure, AWS ou Google Cloud) avec vos propres identifiants, ou fournisseurs tiers comme OpenAI, Anthropic, Google ou OpenRouter avec vos propres clés d\'API.** Seul le premier garde les données sur l\'appareil. Le README ajoute que chaque message indique s\'il est resté local ou parti chez un fournisseur cloud.',
          'Le site et le README affirment que l\'application ne collecte aucune télémétrie, n\'exige pas de compte et qu\'un modèle local n\'effectue aucun appel réseau ; le guide utilisateur du dépôt ajoute en substance que tous les modèles tournent sur votre machine et que vos données ne la quittent pas. Les téléchargements de modèles, la recherche web, la voix dans le cloud et la place de marché des plugins premium ont par nature besoin d\'internet. La politique de confidentialité (mise à jour en août 2026, lue le 24 octobre 2026) cite les « desktop applications » dans son champ, mais décrit le traitement des données de la plateforme web et d\'un futur « Desktop Companion » ; elle ne mentionne ni IIMAGINE Desktop 0.1.2 ni l\'affirmation d\'absence de télémétrie.',
          'PromptQuorum a aussi lu des fichiers sources du dépôt public le 22 décembre 2026. engine-manager.js lance le serveur de modèles avec --host 127.0.0.1 : il écoute donc sur l\'adresse de bouclage. manifest-manager.js demande une liste de modèles à raw.githubusercontent.com/iimagine-ai/model-registry au démarrage de l\'application et se rabat sur la liste intégrée ; cette adresse a renvoyé HTTP 404 à PromptQuorum le 22 décembre 2026. tts-service.js installe les paquets Kokoro avec pip. main.js envoie le chat cloud à OpenAI, Anthropic, Google ou OpenRouter avec la clé que vous enregistrez ; sans clé mais avec un jeton enregistré, la requête part vers app.iimagine.ai, alors que validateToken() dans le même fichier renvoie toujours un utilisateur invité : PromptQuorum n\'a donc pas pu savoir si cette voie est accessible dans la 0.1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l\'éditeur et la lecture par PromptQuorum de fichiers sources publics, pas un audit. PromptQuorum n\'a pas exécuté l\'application ni inspecté son trafic réseau ; « pas de télémétrie » et « aucune donnée ne quitte la machine » sont donc ici considérés comme non vérifiés.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les utilisateurs de bureau attentifs à la confidentialité**, qui veulent télécharger un installateur, choisir un modèle local et discuter avec leurs propres documents sans terminal.',
          '**Les développeurs** qui souhaitent un point d\'accès localhost compatible OpenAI et une base de code sous licence MIT qu\'ils peuvent lire.',
          '**Les équipes qui utilisent aussi des modèles cloud approuvés** et veulent une seule appli capable de passer du local à leurs propres identifiants cloud.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que PromptQuorum n\'a pas pu vérifier',
        items: [
          '**Comportement réel.** PromptQuorum n\'a pas exécuté l\'application : vitesse, stabilité, qualité des réponses et exactitude du chat avec documents ne sont pas évaluées.',
          '**Maintenance.** Le 22 décembre 2026, le dépôt GitHub n\'affichait ni version ni commit postérieur au 31 août 2026 (113 jours). PromptQuorum n\'a pas pu savoir si le développement se poursuit en privé ou ailleurs.',
          '**Affirmations de confidentialité.** « Pas de télémétrie » et « fonctionne entièrement hors ligne avec des modèles locaux » viennent du README (le site n\'a pas été relu) ; la politique n\'a pas de section propre au bureau pour cette version et le trafic n\'a pas été inspecté. Le code source montre une requête de liste de modèles au démarrage, une installation pip facultative pour la voix et des voies cloud facultatives (voir la section sur le flux de données).',
          '**Stockage chiffré.** Le README et ARCHITECTURE.md parlent d\'AES-256 via SQLCipher avec une clé issue du trousseau du système. Dans storage.js, la base est ouverte avec better-sqlite3 sous la forme new Database(dbPath), sans clé ni réglage de chiffrement ; package.json ne liste aucun paquet SQLCipher et PromptQuorum n\'a trouvé aucun appel à la dépendance keytar dans les fichiers JavaScript. L\'affirmation de chiffrement n\'est donc pas confirmée.',
          '**Documents et images.** Le README cite une base de connaissances et Folder Connect avec les fichiers kb-storage.js et folder-connect.js ; ni l\'un ni l\'autre ne figure dans l\'arborescence du dépôt lue par PromptQuorum, alors que main.js contient du code pour joindre des fichiers PDF (jusqu\'à 20 Mo), Word, texte et image (images jusqu\'à 10 Mo). ARCHITECTURE.md nomme aussi un fichier de moteur Stable Diffusion qui est également absent, tandis que la liste de modèles contient trois entrées de génération d\'images. L\'historique des commits du dépôt montre que kb-storage.js, folder-connect.js et assistant-storage.js ont été supprimés dans un commit du 19 août 2026 (lu le 22 décembre 2026) ; le README et ARCHITECTURE.md sont donc peut-être périmés. Le fonctionnement de l\'une ou l\'autre fonction dans la 0.1.2 n\'est pas confirmé.',
          '**API locale.** ARCHITECTURE.md indique que le moteur sert une API compatible OpenAI sur un port localhost dynamique ; le code utilise par défaut le port 8847 et ses arguments de lancement ne comportent aucune option de clé d\'API. Que l\'application propose ce point d\'accès à d\'autres outils comme l\'affirme l\'éditeur, et ce qui le protège au-delà de l\'adresse de bouclage, n\'est pas confirmé.',
          '**Maturité.** Le dépôt a été créé le 11 juillet 2026 et liste deux versions ; le 22 décembre 2026, l\'API GitHub indiquait zéro fork et zéro ticket ouvert : le recul de la communauté est faible.',
          '**Site de l\'éditeur.** iimagine.ai a répondu HTTP 403 aux requêtes automatisées de PromptQuorum le 22 décembre 2026 ; ce qui provient de la page de téléchargement, de la page de fonctions et de la politique de confidentialité date donc de la lecture du 24 octobre 2026 et n\'a pas été relu.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Appli', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            Appli: '[Jan](/fr/power-local-llm/jan-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / variante d\'Apache 2.0',
            'Différence clé': 'Appli de chat de bureau open source avec son propre hub de modèles, la prise en charge de MCP et des connexions cloud facultatives',
          },
          {
            Appli: '[GPT4All](/fr/power-local-llm/gpt4all-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Appli de bureau axée sur le local, avec chat avec fichiers via LocalDocs',
          },
          {
            Appli: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence clé': 'Exécuteur de modèles abouti avec serveur local ; l\'appli elle-même n\'est pas open source',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes actuels de chaque appli sur sa propre page avant de choisir ; ce tableau est un point de départ, pas un classement.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il un compte IIMAGINE ?',
            a: 'Non, selon l\'éditeur : l\'application de bureau fonctionne sans compte. Un compte ou un abonnement n\'intervient que pour les plugins premium et la plateforme cloud distincte de l\'entreprise.',
          },
          {
            q: 'Fonctionne-t-elle sur un Mac Intel ?',
            a: 'Pas d\'après les fichiers de la version : la version GitHub v0.1.2 ne propose que des versions macOS arm64 (.dmg et .zip), et la page de téléchargement de l\'éditeur (lue le 24 octobre 2026) ne liste qu\'Apple Silicon (M1 à M4). Les versions Windows et Linux sont en 64 bits.',
          },
          {
            q: 'Pourquoi Windows affiche-t-il un avertissement de sécurité ?',
            a: 'La page de téléchargement de l\'éditeur (lue le 24 octobre 2026) indique que l\'installateur Windows n\'est pas encore signé ; SmartScreen peut donc afficher un avertissement qu\'il faut passer avec « Informations complémentaires » puis « Exécuter quand même ».',
          },
          {
            q: 'D\'autres applis peuvent-elles utiliser ses modèles ?',
            a: 'L\'éditeur indique qu\'elle sert une API compatible OpenAI sur localhost à laquelle des outils comme Cursor et VS Code peuvent se connecter. Dans le code source, le moteur intégré est lancé avec --host 127.0.0.1 et expose /v1/chat/completions, /v1/embeddings et /health selon ARCHITECTURE.md ; les arguments de lancement ne comportent aucune option de clé d\'API, et PromptQuorum n\'a pas confirmé que ce point d\'accès soit destiné à d\'autres outils.',
          },
          {
            q: 'IIMAGINE Desktop est-elle toujours mise à jour ?',
            a: 'La version 0.1.2 date du 31 août 2026. Le 22 décembre 2026, 113 jours plus tard, le dépôt GitHub n\'affichait ni version ni commit plus récents, ce qui dépasse la limite de trois mois à partir de laquelle PromptQuorum signale un projet peut-être abandonné. Dans les sources lues, PromptQuorum n\'a trouvé aucune déclaration indiquant que le projet est archivé ou arrêté.',
          },
          {
            q: 'De combien de mémoire a-t-elle besoin ?',
            a: 'Les sources n\'indiquent aucun minimum pour l\'application elle-même. Le README associe 4, 8, 16 et 32 Go de RAM ou plus à quatre tailles de Gemma 4, et le guide utilisateur prévient qu\'un modèle qui exige 16 Go ne tient pas sur une machine de 16 Go, car le système et les autres programmes ont aussi besoin de mémoire. Un seul modèle est chargé à la fois et, par défaut, il est déchargé après deux minutes sans utilisation.',
          },
          {
            q: 'L\'application se met-elle à jour toute seule ?',
            a: 'PromptQuorum n\'a trouvé le 22 décembre 2026 aucun code de mise à jour automatique dans main.js ni dans package.json, et ARCHITECTURE.md indique que les mises à jour du moteur n\'arrivent qu\'avec celles de l\'application. Les sources lues par PromptQuorum ne disent pas comment l\'éditeur livre les nouvelles versions ; consultez la page des versions sur GitHub.',
          },
          {
            q: 'Puis-je l\'utiliser dans d\'autres langues que l\'anglais ?',
            a: 'PromptQuorum n\'a trouvé aucun fichier de traduction dans le dépôt le 22 décembre 2026 et le README ne cite aucune langue d\'interface : comptez sur une interface en anglais. La qualité des réponses d\'un modèle dans une autre langue dépend du modèle ; la liste intégrée décrit Qwen 3 8B avec « multilingual support », et PromptQuorum ne l\'a pas testé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'IIMAGINE Desktop semble une piste prometteuse pour obtenir une appli de chat de bureau open source qui s\'installe comme un logiciel ordinaire, exécute des modèles locaux, discute avec vos fichiers et offre une API localhost, les fournisseurs cloud restant facultatifs. En face, on trouve une version 0.x précoce dont le dépôt n\'affichait aucune mise à jour après le 31 août 2026 et qui est donc peut-être abandonnée, sans recul public, une version Mac réservée à Apple Silicon, un installateur Windows que son éditeur dit non signé et des affirmations de confidentialité et de chiffrement que PromptQuorum n\'a pas pu confirmer dans le code source. Elle convient aux utilisateurs de bureau qui veulent essayer une base de code MIT gratuite et lisible et acceptent le risque de maintenance, après avoir vérifié que la dernière version fonctionne encore sur leur système ; quiconque traite des données sensibles devrait vérifier lui-même, par exemple en mode purement local avec le réseau surveillé, que rien ne quitte la machine.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[IIMAGINE Desktop sur iimagine.ai](https://www.iimagine.ai/open-source) — liste des fonctions, pile technique, niveaux de confidentialité et plateformes, lue le 24 octobre 2026 ; le site a répondu HTTP 403 à la requête automatisée de PromptQuorum le 22 décembre 2026.',
          '[Téléchargements d\'IIMAGINE Desktop](https://www.iimagine.ai/downloads) — version 0.1.2, exigences par plateforme et notes d\'installation, lus le 24 octobre 2026 (HTTP 403 le 22 décembre 2026).',
          '[IIMAGINE Desktop sur GitHub](https://github.com/iimagine-ai/desktop) — README, licence MIT, données du dépôt et page des versions (v0.1.2 publiée le 31 août 2026, v0.1.1 le 24 juillet 2026), lus le 22 décembre 2026.',
          '[Fichiers sources d\'IIMAGINE Desktop](https://github.com/iimagine-ai/desktop/tree/main) — ARCHITECTURE.md, engine/version.json, engine-manager.js, manifest-manager.js, main.js, storage.js, tts-service.js, model-registry-bundled.json, package.json et docs/user-guide/models.md, lus le 22 décembre 2026.',
          '[Page Local AI](https://www.iimagine.ai/features/local-ai) — description par l\'éditeur de l\'application de bureau, de l\'API locale et des recommandations de modèles, lue le 24 octobre 2026 (HTTP 403 le 22 décembre 2026).',
          '[Politique de confidentialité d\'IIMAGINE](https://www.iimagine.ai/privacy) — champ d\'application, tiers et section sur le Desktop Companion, mise à jour en août 2026, lue le 24 octobre 2026 (HTTP 403 le 22 décembre 2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Jan](/fr/power-local-llm/jan-review) — une appli de chat de bureau open source et hors ligne.',
          '[Avis sur GPT4All](/fr/power-local-llm/gpt4all-review) — une appli de bureau axée sur le local avec chat avec documents.',
          '[Avis sur LM Studio](/fr/power-local-llm/lm-studio-review) — un exécuteur de modèles de bureau avec serveur local.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d\'IA locale.',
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
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/iimagine-desktop-review-hero-ja.webp',
    title: 'IIMAGINE Desktop レビュー：オープンソースのローカルAIチャットアプリ',
    seoTitle: 'IIMAGINE Desktop レビュー：ローカルAIチャット',
    intro: 'IIMAGINE Desktopは、[IIMAGINE](https://www.iimagine.ai/open-source)が提供する、macOS・Windows・Linux向けの無料のMITライセンス製デスクトップチャットアプリです。ローカル推論エンジンを同梱し、READMEによれば文書とのチャットや音声読み上げに対応し、localhostにOpenAI互換APIを公開します。クラウドのプロバイダーは任意です。最新のリリース0.1.2は2026年8月31日の公開で、3か月以上更新がありません。このレビューは、GitHubリポジトリ（リリースページとソースファイル、2026年12月22日に読み取った内容）と、提供元のウェブサイトおよびプライバシーポリシー（2026年10月24日に読み取った内容）に基づいています。提供元のサイトは2026年12月22日のPromptQuorumの自動リクエストにHTTP 403を返しました。PromptQuorumは実機での検証を行っていません。',
    metaDescription: 'IIMAGINE Desktopのレビュー。MITのオープンソースアプリ。ローカルエンジン同梱、READMEによれば文書チャット、音声、localhost APIを備える。バージョン0.1.2、未検証。',
    twitterDescription: 'IIMAGINE Desktopのレビュー。ローカルエンジン同梱で、クラウドキーは任意、localhost APIも備える無料のMITチャットアプリ。確認できた点とできなかった点を整理します。',
    audience: 'ターミナル不要でローカルモデルを動かせる無料のオープンソースのチャットアプリを探し、情報源が確認していること、任意のクラウド部分、未検証の点を知りたいデスクトップユーザー。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'IIMAGINE Desktop レビュー',
    targetKeywords: [
      'iimagine desktop レビュー',
      'iimagine desktop',
      'オープンソース ローカルAI デスクトップアプリ',
      'localhost API 付き ローカルAI チャットアプリ',
      'MITライセンス プライベートAI デスクトップ',
      'iimagine ローカルAI',
    ],
    current_models_mentioned: ['Gemma 4', 'Qwen 3', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon', 'Windows 10', 'Ubuntu 20.04'],
    leadAnswerBlock: '**IIMAGINE Desktop（バージョン0.1.2、2026年8月31日公開）は、同梱エンジンでローカルモデルを動かし、クラウドのプロバイダーは任意とするオープンソースのデスクトップチャットアプリです。** GitHubではその後の更新がなく、保守が止まっている可能性があります。プライバシーの記述は検証結果ではなく提供元自身の主張です。',
    quickAnswerTop: {
      ja: {
        question: 'IIMAGINE Desktopは完全にローカルで動きますか？',
        answer: '提供元によれば、既定ではそうです。モデルは同梱エンジンで動作し、ローカルモードではデータが端末の外に出ません。ただしハイブリッド型のツールでもあり、会話ごとに自分のAPIキーでクラウドのプロバイダーに切り替えたり、任意のウェブ検索やクラウド音声を使ったり、有料のプレミアムプラグインを導入したりできます。',
        bullets: [
          'README上はPDF・Word・CSV・Markdownのファイルとチャットできますが、PromptQuorumが読んだソースファイルでは確認できませんでした。',
          '音声入力、音声チャット、Kokoroモデルによるローカルの音声読み上げに対応しています。',
          'MCPクライアント、エージェントランナー、スキル、ペルソナ、プラグインの仕組みがあり、localhostにOpenAI互換のエンドポイントがあります。',
          'バージョン0.1.2は2026年8月31日の公開で、2026年12月22日（113日後）時点のGitHubにそれ以降の更新はなく、保守が止まっている可能性があります。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'IIMAGINE Desktopとは', anchor: 'what-is-iimagine-desktop' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '提供元が挙げる機能', anchor: 'key-features' },
      { label: 'ローカルとクラウドのデータの流れ', anchor: 'privacy' },
      { label: 'おすすめの人', anchor: 'who-should-use' },
      { label: 'PromptQuorumが確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替', anchor: 'vs-alternatives' },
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
            text: 'IIMAGINE Desktopは、GGUFモデルをダウンロードして手元のPCで動かし、ファイルとチャットできるオープンソースのElectronアプリで、クラウドは任意の追加機能です。',
          },
          {
            type: 'plain-terms',
            text: '普通のアプリと同じようにインストールし、RAMに合ったモデルを選んでもらってチャットします。アプリ自体にアカウントは不要と提供元は説明しており、会話をクラウドに送るかどうかは会話ごとに自分で決めます。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.1.2は2026年8月31日に公開され、2026年12月22日の時点で113日前です。GitHubにそれ以降のリリースもコミットもなく、3か月の目安を超えているため、保守が止まっている可能性があります。',
          '成熟度：0.xのシリーズで、GitHubのリリースページにはv0.1.1（2026年7月24日）とv0.1.2（2026年8月31日）が載っており、粗い部分が残ると考えられます。',
          'エンジン：同梱の「iimagine-engine」は、リポジトリによればllama.cpp（ビルドb9524、2026年6月5日）のサーバーを改名したもので、Hugging FaceのGGUFモデルを実行します。',
          '範囲：クラウドのプロバイダー、任意のウェブ検索、クラウド音声、有料のプレミアムプラグインは、ローカルという既定の外側にあります。',
          '提供元：IIMAGINEで、別のクラウドプラットフォームも販売していますが、このレビューの対象外です。',
        ],
        callouts: [
          { type: 'warning', text: '警告：IIMAGINE Desktopは2026年8月31日（バージョン0.1.2）以降更新がなく、保守が止まっている可能性があります。頼る前に、お使いの環境で今も動くかを確かめてください。' },
          {
            type: 'note',
            text: 'このレビューは、GitHubリポジトリ（README、リリースページ、ソースファイル。2026年12月22日に読み取った内容）と、iimagine.aiおよびプライバシーポリシー（2026年10月24日に読み取った内容）に基づきます。iimagine.aiは2026年12月22日のPromptQuorumの自動リクエストにHTTP 403を返したため、それらのページは再読できませんでした。PromptQuorumはアプリのインストール、実行、計測を行っていないため、速度や回答品質は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-iimagine-desktop',
        title: 'IIMAGINE Desktopとは',
        content: [
          '**IIMAGINE Desktopは、自分のマシン上でオープンモデルとチャットするための単体のデスクトップアプリで、GitHubリポジトリiimagine-ai/desktopでMITライセンスのもと公開されています。** Electronで作られ、提供元によれば、会話を暗号化したSQLiteデータベースに保存し、アカウントなしで動作します。',
          'IIMAGINE社は、アカウントとクレジット制プランを持つ別のクラウドプラットフォームも運営しています。それは別の製品であり、このレビューが扱うのはデスクトップアプリのみで、提供元のクラウドの選択肢もアプリ自体が提供する範囲に限って触れます。',
          'リポジトリのARCHITECTURE.mdとengine/version.jsonは、エンジンをllama.cppのllama-serverバイナリを改名したもので、ビルドb9524（2026年6月5日のリリース）に固定されていると説明しています。モデルを選ぶかメッセージを送ると起動します（2026年12月22日に読み取った内容）。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**macOS・Windows・Linux向けの通常のインストーラーをダウンロードする形式で、ファイルはGitHubのリリース資産として置かれ、提供元のダウンロードページからリンクされています。**',
        ],
        columns: ['プラットフォーム', '入手方法'],
        rows: [
          {
            'プラットフォーム': 'macOS',
            '入手方法': '[Apple Silicon用.dmg](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2-arm64.dmg)、macOS 12以降、132 MB',
          },
          {
            'プラットフォーム': 'Windows',
            '入手方法': '[64ビット用セットアップ.exe](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop.Setup.0.1.2.exe)、Windows 10以降、266 MB',
          },
          {
            'プラットフォーム': 'Linux',
            '入手方法': '[.AppImage](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2.AppImage)、Ubuntu 20.04または同等、139 MB',
          },
          {
            'プラットフォーム': 'ウェブサイト',
            '入手方法': '[iimagine.ai/open-source](https://www.iimagine.ai/open-source)と[ダウンロードページ](https://www.iimagine.ai/downloads)',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手方法': '[iimagine.ai/privacy](https://www.iimagine.ai/privacy)',
          },
          {
            'プラットフォーム': 'ソースコード',
            '入手方法': '[github.com/iimagine-ai/desktop](https://github.com/iimagine-ai/desktop)、MIT',
          },
        ],
        note: 'レビュー対象のバージョンは0.1.2で、2026年12月22日時点でGitHubのリリースページにある最新のリリースです。リリースファイルで確認できるmacOS版はApple Silicon向け（arm64の.dmgと.zip）のみで、LinuxのAppImageは0.1.2で初めて登場します。提供元のダウンロードページ（2026年10月24日に読み取った内容）は、macOS版を署名と公証済み、Windowsのインストーラーをコード署名なしと説明しており、SmartScreenが警告を出す場合があります。PromptQuorumは2026年12月22日にこのページを再読できませんでした（HTTP 403）。提供元によればアプリは無料でアカウントも不要です。Node.js 18以降でソースからビルドする方法は、READMEの開発者向けの手順です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: ['**情報源にはOSの最低バージョンはありますが、アプリ自体のRAMやディスクの要件はなく、必要なハードウェアはダウンロードするモデルで決まります。**'],
        columns: ['項目', '情報源の記述'],
        rows: [
          {
            '項目': 'OS',
            '情報源の記述': 'macOS 12以降（Apple Silicon）、Windows 10以降（64ビット）、Ubuntu 20.04または同等',
          },
          {
            '項目': 'モデル選び',
            '情報源の記述': 'Model AdvisorがRAMとGPUを調べて推奨し、READMEは4・8・16・32 GB以上をGemma 4の4サイズに対応づけています',
          },
          {
            '項目': 'モデルの一覧',
            '情報源の記述': '同梱の一覧（model-registry-bundled.json）は25件です。チャット向け17件はGemma 4、Qwen 3、Llama、Mistral、DeepSeek R1 Distill、Phi 4で、ほかにMOSSの音声読み上げ3件、画像生成3件、埋め込み2件があります。1件はコミュニティ製のQwenモデルで、名称に「Uncensored (Aggressive)」とあります',
          },
          {
            '項目': 'モデル取得',
            '情報源の記述': 'GGUFファイルはアプリ内のModel BrowserからHugging Faceで取得するため、最初のモデルにはインターネットが必要です。一覧の多くはbartowskiによる量子化版へのリンクです',
          },
          {
            '項目': 'GPU',
            '情報源の記述': 'GPUオフロードに対応しています（engine-manager.jsの既定は全レイヤーをGPUに載せる設定）。GPUが必須とは書かれていません',
          },
          {
            '項目': 'ディスク容量',
            '情報源の記述': 'アプリ自体の記載はなく、モデルは1つずつ別のダウンロードです',
          },
          {
            '項目': 'メモリ',
            '情報源の記述': 'ユーザーガイドによれば、メモリ上のモデルは1つだけで、既定では2分間使わないと解放されます。モデルの一般的なサイズは1.5〜8 GBです',
          },
          {
            '項目': 'コンテキスト長',
            '情報源の記述': 'engine-manager.jsの既定は4096トークンで、設定で変更しない限りこの値です',
          },
          {
            '項目': '音声読み上げ',
            '情報源の記述': 'tts-service.jsは仮想のPython環境を作ってkokoro、soundfile、numpyをpipでインストールするため、ローカルの音声読み上げにはPython 3.10以降が必要になります',
          },
        ],
        note: 'モデルの一覧と既定値は、リポジトリのmodel-registry-bundled.json、engine-manager.js、tts-service.js、ユーザーガイドから読み取りました（2026年12月22日に読み取った内容）。READMEは外部ソフトは不要としていますが、ローカルの音声読み上げはソースコードで見つかった例外です。PromptQuorumはアプリを実行していないため、アプリ内のカタログは見ていません。OSの最低バージョンは提供元のダウンロードページ（2026年10月24日に読み取った内容）によるもので、再読していません。',
      },
      features: {
        id: 'key-features',
        title: '提供元が挙げる機能',
        content: ['**以下の項目はすべて提供元のウェブサイトまたはREADMEに基づいており、いずれもテストしていません。PromptQuorumが読んだソースファイルでは確認できない項目もあります（「PromptQuorumが確認できなかった点」を参照）。**'],
        items: [
          '**チャットとモデル。** 同梱エンジン上でのストリーミングチャット、会話履歴、モデル切り替えに加え、厳選したGGUFカタログ、再開可能なダウンロード、ハードウェアに応じた推奨があります。',
          '**文書。** PDF・Word・CSV・Markdown向けのベクター検索付きナレッジベースと、フォルダーを索引化して変更を監視するFolder Connectがあります。',
          '**音声。** 音声入力、音声チャットモード、Kokoroモデルによるローカルの音声読み上げがあり、READMEにはクラウドの音声読み上げも記載されています。',
          '**ツールと拡張。** MCPクライアント、ツール呼び出しで複数ステップの作業をこなすエージェントランナー、Markdownのスキル、ペルソナ、プロンプト管理、任意のウェブ検索、フックベースのプラグインの仕組みがあります。',
          '**ローカルAPI。** localhostのOpenAI互換エンドポイントで、提供元によればCursorやVS Codeなどのツールから使えます。ソースコードでは同梱エンジンのサーバーで、127.0.0.1で起動します。',
          '**保存。** READMEによれば、会話はディスク上のSQLiteにSQLCipher（AES-256）で暗号化して保存されます。PromptQuorumが読んだソースファイルでは、この暗号化は見つかりませんでした（「PromptQuorumが確認できなかった点」を参照）。',
        ],
        note: 'プレミアムプラグイン（メモリ、顧客管理、業界向けツール）は提供元のプラグインマーケットプレイスで別売りで、サブスクリプションが必要です。基本アプリには不要です。',
      },
      privacy: {
        id: 'privacy',
        title: 'ローカルとクラウドのデータの流れ',
        content: [
          '**提供元は会話ごとに選べる3つのプライバシーレベルを説明しています。自分のマシン上のローカルモデル、自分の資格情報で使う組織のリージョナルクラウド（Azure・AWS・Google Cloud）、自分のAPIキーで使うOpenAI・Anthropic・Google・OpenRouterなどの外部プロバイダーです。** データが端末に残るのは最初の1つだけです。READMEには、各メッセージがローカルで処理されたかクラウドに送られたかが表示されるとも書かれています。',
          'サイトとREADMEは、テレメトリを収集せずアカウントも不要で、ローカルモデルはネットワーク通信を行わないとしています。リポジトリのユーザーガイドも、すべてのモデルは自分のマシン上で動くため、データはコンピューターの外に出ないという趣旨を述べています。モデルのダウンロード、ウェブ検索、クラウド音声、プレミアムプラグインのマーケットプレイスは、性質上インターネットを必要とします。プライバシーポリシー（2026年8月更新、2026年10月24日に読み取った内容）は適用範囲に「desktop applications」を挙げていますが、説明しているのはウェブプラットフォームと将来の「Desktop Companion」のデータの扱いで、IIMAGINE Desktop 0.1.2やテレメトリなしという主張には触れていません。',
          'PromptQuorumは2026年12月22日に、公開リポジトリのソースファイルも読みました。engine-manager.jsはモデルサーバーを--host 127.0.0.1で起動するため、ループバックアドレスで待ち受けます。manifest-manager.jsはアプリの起動時にraw.githubusercontent.com/iimagine-ai/model-registryからモデル一覧を取得し、失敗すれば同梱の一覧に戻ります。このアドレスは2026年12月22日にHTTP 404を返しました。tts-service.jsはKokoroのパッケージをpipでインストールします。main.jsはクラウドのチャットを、保存したキーでOpenAI、Anthropic、Google、OpenRouterに送ります。キーがなくトークンだけが保存されている場合はapp.iimagine.aiに送りますが、同じファイルのvalidateToken()は常にゲストユーザーを返すため、この経路が0.1.2で使えるかどうかはPromptQuorumには判断できませんでした。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは提供元の主張と、PromptQuorumによる公開ソースファイルの読み取りであり、監査の結果ではありません。PromptQuorumはアプリを実行しておらず、通信も調べていないため、「テレメトリなし」や「データが端末の外に出ない」は未検証として扱います。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'おすすめの人',
        items: [
          '**プライバシーを重視するデスクトップユーザー。** インストーラーを入手し、ローカルモデルを選んで、ターミナルなしで自分の文書とチャットしたい人に向いています。',
          '**開発者。** OpenAI互換のlocalhostエンドポイントと、読めるMITライセンスのコードベースを求める人に向いています。',
          '**承認済みのクラウドモデルも使うチーム。** ローカルと自社のクラウド資格情報を1つのアプリで切り替えたい場合に向いています。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorumが確認できなかった点',
        items: [
          '**実際の挙動。** PromptQuorumはアプリを実行していないため、速度、安定性、回答品質、文書チャットの精度は評価していません。',
          '**メンテナンス。** 2026年12月22日の時点で、GitHubのリポジトリに2026年8月31日（113日前）より新しいリリースもコミットもありませんでした。非公開や別の場所で開発が続いているかどうかは、PromptQuorumには判断できませんでした。',
          '**プライバシーの主張。** 「テレメトリなし」「ローカルモデルなら完全にオフラインで動作」はREADMEの記述です（サイトの文言は再読していません）。ポリシーにこのリリース向けのデスクトップ専用の節はなく、通信も調べていません。ソースコードには、起動時のモデル一覧の取得、音声読み上げ用の任意のpipインストール、任意のクラウド経路があります（「ローカルとクラウドのデータの流れ」を参照）。',
          '**暗号化された保存。** READMEとARCHITECTURE.mdは、OSのキーチェーンの鍵を使うSQLCipher経由のAES-256としています。storage.jsはbetter-sqlite3でnew Database(dbPath)としてデータベースを開いており、鍵も暗号の設定もありません。package.jsonにSQLCipherのパッケージはなく、依存関係のkeytarを呼ぶコードもJavaScriptファイルの中で見つかりませんでした。そのため、暗号化の記述は未確認です。',
          '**文書と画像。** READMEはナレッジベースとFolder Connect、およびkb-storage.jsとfolder-connect.jsに言及しますが、読み取ったリポジトリのツリーにどちらのファイルもありません。一方でmain.jsには、PDF（20 MBまで）、Word、テキスト、画像（10 MBまで）を添付するコードがあります。ARCHITECTURE.mdが挙げるStable Diffusionのエンジンのファイルも見当たらず、モデルの一覧には画像生成が3件あります。リポジトリのコミット履歴では、kb-storage.js、folder-connect.js、assistant-storage.jsは2026年8月19日付のコミットで削除されており（2026年12月22日に読み取った内容）、READMEとARCHITECTURE.mdは古い可能性があります。どちらの機能が0.1.2で動くかは未確認です。',
          '**ローカルAPI。** ARCHITECTURE.mdによれば、エンジンはOpenAI互換のAPIを動的なlocalhostのポートで提供します。コードの既定ポートは8847で、起動引数にAPIキーのオプションはありません。提供元の説明どおり他のツールにこのエンドポイントを開放するのか、ループバックアドレス以外に何が保護しているのかは未確認です。',
          '**成熟度。** リポジトリは2026年7月11日に作成され、リリースは2回です。2026年12月22日にGitHub APIが返したフォークと未解決のIssueはどちらも0で、コミュニティの実績はほとんどありません。',
          '**提供元のウェブサイト。** iimagine.aiは2026年12月22日のPromptQuorumの自動リクエストにHTTP 403を返しました。ダウンロードページ、機能ページ、プライバシーポリシーの内容は2026年10月24日に読み取ったもので、再読していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: ['アプリ', '対応OS', '価格・ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '対応OS': 'macOS、Windows、Linux',
            '価格・ライセンス': '無料／Apache 2.0の派生',
            '主な違い': '独自のモデルハブ、MCP対応、任意のクラウド接続を備えたオープンソースのデスクトップチャットアプリ',
          },
          {
            'アプリ': '[GPT4All](/ja/power-local-llm/gpt4all-review)',
            '対応OS': 'macOS、Windows、Linux',
            '価格・ライセンス': '無料／MIT',
            '主な違い': 'LocalDocsでファイルとチャットできる、ローカル重視のデスクトップアプリ',
          },
          {
            'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
            '対応OS': 'macOS、Windows、Linux',
            '価格・ライセンス': '無料／クローズドソース',
            '主な違い': 'ローカルサーバー付きの洗練されたモデル実行アプリで、アプリ自体はオープンソースではありません',
          },
        ],
        note: '選ぶ前に、各アプリの現在の価格、ライセンス、対応OSをそれぞれの公式ページで確認してください。この表は出発点であり、順位づけではありません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'IIMAGINEのアカウントは必要ですか？',
            a: '提供元によれば不要で、デスクトップアプリはアカウントなしで動作します。アカウントやサブスクリプションが関わるのは、プレミアムプラグインと同社の別のクラウドプラットフォームです。',
          },
          {
            q: 'IntelのMacで動きますか？',
            a: 'リリースファイルによれば動かない見込みです。GitHubのv0.1.2のリリースにあるmacOS版はarm64（.dmgと.zip）のみで、提供元のダウンロードページ（2026年10月24日に読み取った内容）もApple Silicon（M1〜M4）のみを記載しています。WindowsとLinuxのビルドは64ビットです。',
          },
          {
            q: 'Windowsでセキュリティ警告が出るのはなぜですか？',
            a: '提供元のダウンロードページ（2026年10月24日に読み取った内容）は、Windows版のインストーラーがまだコード署名されていないと説明しています。そのためSmartScreenの警告が出る場合があり、「詳細情報」から「実行」を選んで進みます。',
          },
          {
            q: '他のアプリからモデルを使えますか？',
            a: '提供元は、CursorやVS Codeなどのツールが接続できるOpenAI互換APIをlocalhostで提供するとしています。ソースコードでは同梱エンジンが--host 127.0.0.1で起動し、ARCHITECTURE.mdによれば/v1/chat/completions、/v1/embeddings、/healthを備えます。起動引数にAPIキーのオプションはなく、他のツールから使う前提のエンドポイントかどうかは、PromptQuorumは確認していません。',
          },
          {
            q: 'IIMAGINE Desktopは今も開発されていますか？',
            a: 'バージョン0.1.2は2026年8月31日の公開です。2026年12月22日（113日後）のGitHubには、それより新しいリリースもコミットもありませんでした。PromptQuorumが保守が止まっている可能性があるとして扱う3か月の目安を超えています。読み取った情報源に、プロジェクトがアーカイブや終了されたという記述はありませんでした。',
          },
          {
            q: 'アプリにはどれくらいのメモリが必要ですか？',
            a: '情報源にアプリ自体の最小要件はありません。READMEはRAM 4・8・16・32 GB以上をGemma 4の4サイズに対応づけ、ユーザーガイドは、OSや他のソフトもメモリを使うため、16 GBを要するモデルは16 GBのマシンには収まらないと注意しています。読み込まれるモデルは常に1つで、既定では2分間使わないと解放されます。',
          },
          {
            q: 'アプリは自動で更新されますか？',
            a: 'PromptQuorumが2026年12月22日にmain.jsとpackage.jsonを読んだ範囲では、自動更新のコードは見つかりませんでした。ARCHITECTURE.mdは、エンジンの更新はアプリの更新と一緒にのみ届くとしています。新しいバージョンをどう配布するかは読み取った情報源になく、GitHubのリリースページで確認してください。',
          },
          {
            q: '日本語など英語以外でも使えますか？',
            a: 'PromptQuorumが2026年12月22日にリポジトリを調べた範囲では翻訳ファイルはなく、READMEにも画面の言語の記載がないため、画面は英語を想定してください。日本語や韓国語での回答の質はモデルによります。同梱の一覧はQwen 3 8Bを「multilingual support」と説明していますが、PromptQuorumはテストしていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'IIMAGINE Desktopは、通常のソフトのようにインストールでき、ローカルモデルを動かし、ファイルとチャットし、localhost APIも備えたオープンソースのデスクトップチャットアプリで、クラウドは任意のまま使えるという点で有望に見えます。一方で、2026年8月31日以降の更新がGitHubになく保守が止まっている可能性がある初期の0.xリリースで、公開された実績がなく、Mac版はApple Silicon専用、提供元によればWindowsのインストーラーは未署名で、プライバシーと暗号化の記述はソースコードでは確認できませんでした。無料で読みやすいMITのコードを試し、保守のリスクを受け入れたうえで、最新のリリースが手元の環境で動くかを確かめられるデスクトップユーザーに向いています。機密データを扱う場合は、ローカル専用モードでネットワークを監視するなどして、何も外に出ないことを自分で確かめてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[iimagine.aiのIIMAGINE Desktop](https://www.iimagine.ai/open-source) — 機能一覧、技術スタック、プライバシーレベル、対応OS。2026年10月24日に読み取った内容で、2026年12月22日のPromptQuorumの自動リクエストにはHTTP 403が返りました。',
          '[IIMAGINE Desktopのダウンロード](https://www.iimagine.ai/downloads) — バージョン0.1.2、プラットフォーム別の要件、インストール手順。2026年10月24日に読み取った内容（2026年12月22日はHTTP 403）。',
          '[GitHubのIIMAGINE Desktop](https://github.com/iimagine-ai/desktop) — README、MITライセンス、リポジトリ情報、リリースページ（v0.1.2は2026年8月31日、v0.1.1は2026年7月24日の公開）。2026年12月22日に読み取った内容。',
          '[IIMAGINE Desktopのソースファイル](https://github.com/iimagine-ai/desktop/tree/main) — ARCHITECTURE.md、engine/version.json、engine-manager.js、manifest-manager.js、main.js、storage.js、tts-service.js、model-registry-bundled.json、package.json、docs/user-guide/models.md。2026年12月22日に読み取った内容。',
          '[Local AIのページ](https://www.iimagine.ai/features/local-ai) — 提供元によるデスクトップアプリ、ローカルAPI、モデル推奨の説明。2026年10月24日に読み取った内容（2026年12月22日はHTTP 403）。',
          '[IIMAGINEのプライバシーポリシー](https://www.iimagine.ai/privacy) — 適用範囲、第三者、Desktop Companionの節。最終更新は2026年8月で、2026年10月24日に読み取った内容（2026年12月22日はHTTP 403）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Janのレビュー](/ja/power-local-llm/jan-review) — オープンソースのオフライン向けデスクトップチャットアプリ。',
          '[GPT4Allのレビュー](/ja/power-local-llm/gpt4all-review) — 文書チャットを備えたローカル重視のデスクトップアプリ。',
          '[LM Studioのレビュー](/ja/power-local-llm/lm-studio-review) — ローカルサーバー付きのデスクトップ向けモデル実行アプリ。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの完全なカタログ。',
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
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/iimagine-desktop-review-hero-pt.webp',
    title: 'Análise do IIMAGINE Desktop: app de chat com IA local e código aberto',
    seoTitle: 'Análise do IIMAGINE Desktop: chat com IA local (MIT)',
    intro: 'O IIMAGINE Desktop é um app de chat para desktop gratuito, com licença MIT, da [IIMAGINE](https://www.iimagine.ai/open-source) para macOS, Windows e Linux. Ele traz um motor de inferência local, conversa com seus documentos (segundo o README), fala e expõe no localhost uma API compatível com a OpenAI, com provedores em nuvem como opção. A versão mais recente, a 0.1.2, é de 31 de agosto de 2026, ou seja, o projeto está há mais de três meses sem atualização. Esta análise se baseia no repositório do GitHub, com a página de versões e os arquivos-fonte (lidos em 22 de dezembro de 2026), e no site e na política de privacidade do fabricante (lidos em 24 de outubro de 2026; o site respondeu com HTTP 403 à requisição automatizada do PromptQuorum em 22 de dezembro de 2026). O PromptQuorum não testou o app pessoalmente.',
    metaDescription: 'Análise do IIMAGINE Desktop: app MIT de código aberto com motor local; segundo o README, chat com documentos, voz e API localhost. v0.1.2; não testado.',
    twitterDescription: 'Análise do IIMAGINE Desktop: app de chat MIT gratuito com motor local, chaves de nuvem opcionais e API localhost. O que as fontes confirmam e o que não confirmam.',
    audience: 'Usuários de desktop que querem um app de chat gratuito e de código aberto que rode modelos locais sem terminal e precisam saber o que as fontes confirmam, o que continua sendo nuvem opcional e o que ainda não foi comprovado.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise IIMAGINE Desktop',
    targetKeywords: [
      'análise iimagine desktop',
      'iimagine desktop',
      'app de desktop de ia local de código aberto',
      'app de chat com ia local e api localhost',
      'app de ia privado para desktop licença mit',
      'iimagine ia local',
    ],
    current_models_mentioned: ['Gemma 4', 'Qwen 3', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon', 'Windows 10', 'Ubuntu 20.04'],
    leadAnswerBlock: '**O IIMAGINE Desktop 0.1.2 (31 de agosto de 2026) é um app de chat de código aberto que roda modelos locais por um motor incluído, com nuvem opcional.** O GitHub não mostra atualização desde então, então pode estar sem manutenção; a privacidade vem do fabricante.',
    quickAnswerTop: {
      pt: {
        question: 'O IIMAGINE Desktop é totalmente local?',
        answer: 'Por padrão, segundo o fabricante: os modelos rodam pelo motor incluído e, no modo local, nenhum dado sai do computador. Mesmo assim, é uma ferramenta híbrida: você pode enviar uma conversa a provedores em nuvem com suas próprias chaves de API, usar a busca na web opcional ou a voz em nuvem e instalar plugins premium pagos.',
        bullets: [
          'Chat com arquivos PDF, Word, CSV e Markdown, segundo o README; os arquivos-fonte lidos pelo PromptQuorum não o confirmam.',
          'Entrada de voz, chat por voz e síntese de voz local com o modelo Kokoro.',
          'Cliente MCP, executor de agentes, skills, personas, plugins e um endpoint compatível com a OpenAI no localhost.',
          'A versão 0.1.2 é de 31 de agosto de 2026; em 22 de dezembro de 2026 (113 dias depois), o GitHub não mostrava nada mais novo, e o projeto pode estar sem manutenção.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o IIMAGINE Desktop?', anchor: 'what-is-iimagine-desktop' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Recursos informados pelo fabricante', anchor: 'key-features' },
      { label: 'Fluxo de dados: local e nuvem', anchor: 'privacy' },
      { label: 'Quem deve usar', anchor: 'who-should-use' },
      { label: 'O que o PromptQuorum não conseguiu verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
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
            text: 'O IIMAGINE Desktop é um app Electron de código aberto que baixa modelos GGUF, executa no seu computador e conversa com seus arquivos; os provedores em nuvem são um extra opcional.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala como qualquer app, deixa que ele sugira um modelo compatível com sua RAM e conversa; segundo o fabricante, o app não exige conta, e enviar um chat a um provedor em nuvem é uma escolha sua a cada conversa.',
          },
        ],
        items: [
          'Manutenção: a versão 0.1.2 foi publicada em 31 de agosto de 2026, 113 dias antes de 22 de dezembro de 2026; o GitHub não mostrava versão nem commit posterior, o que passa do limite de três meses, e o projeto pode estar sem manutenção.',
          'Maturidade: uma linha 0.x; a página de versões do GitHub lista a v0.1.1 (24 de julho de 2026) e a v0.1.2 (31 de agosto de 2026), com as arestas esperadas.',
          'Motor: um "iimagine-engine" incluído que o repositório identifica como o servidor do llama.cpp renomeado (build b9524, de 5 de junho de 2026) e que executa modelos GGUF do Hugging Face.',
          'Alcance: provedores em nuvem, busca na web opcional, voz em nuvem e plugins premium pagos ficam fora do padrão local.',
          'Fabricante: a IIMAGINE, que também vende uma plataforma em nuvem separada, não coberta por esta análise.',
        ],
        callouts: [
          { type: 'warning', text: 'Aviso: o IIMAGINE Desktop não recebe atualização desde 31 de agosto de 2026 (versão 0.1.2) e pode estar sem manutenção; confirme que o app ainda funciona no seu sistema antes de depender dele.' },
          {
            type: 'note',
            text: 'Esta análise se baseia no repositório do GitHub (README, página de versões e arquivos-fonte, lidos em 22 de dezembro de 2026) e no iimagine.ai e na política de privacidade (lidos em 24 de outubro de 2026; o site respondeu com HTTP 403 à requisição automatizada do PromptQuorum em 22 de dezembro de 2026, então essas páginas não puderam ser lidas de novo). O PromptQuorum não instalou, executou nem mediu o app, então velocidade e qualidade das respostas não são avaliadas.',
          },
        ],
      },
      overview: {
        id: 'what-is-iimagine-desktop',
        title: 'O que é o IIMAGINE Desktop?',
        content: [
          '**O IIMAGINE Desktop é um app de desktop independente para conversar com modelos abertos no seu próprio computador, publicado sob a licença MIT no repositório do GitHub iimagine-ai/desktop.** Ele é construído com Electron e, segundo o fabricante, guarda as conversas em um banco SQLite criptografado e funciona sem conta.',
          'A empresa IIMAGINE também mantém uma plataforma em nuvem separada, com contas e planos de créditos. Esse é outro produto; esta análise cobre apenas o app de desktop e só trata das opções de nuvem do fabricante quando o próprio app as oferece.',
          'O ARCHITECTURE.md e o engine/version.json do repositório descrevem o motor como o binário llama-server do llama.cpp renomeado e fixado no build b9524 (versão de 5 de junho de 2026); ele inicia quando um modelo é escolhido ou uma mensagem é enviada (lido em 22 de dezembro de 2026).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O app é um download com instalador comum para macOS, Windows e Linux; os arquivos ficam hospedados como recursos de versão no GitHub e são linkados na página de downloads do fabricante.**',
        ],
        columns: ['Plataforma', 'Como obter'],
        rows: [
          {
            Plataforma: 'macOS',
            'Como obter': '[.dmg para Apple Silicon](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2-arm64.dmg), macOS 12 ou posterior, 132 MB',
          },
          {
            Plataforma: 'Windows',
            'Como obter': '[Instalador .exe de 64 bits](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop.Setup.0.1.2.exe), Windows 10 ou posterior, 266 MB',
          },
          {
            Plataforma: 'Linux',
            'Como obter': '[.AppImage](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2.AppImage), Ubuntu 20.04 ou equivalente, 139 MB',
          },
          {
            Plataforma: 'Site',
            'Como obter': '[iimagine.ai/open-source](https://www.iimagine.ai/open-source) e [página de downloads](https://www.iimagine.ai/downloads)',
          },
          {
            Plataforma: 'Política de privacidade',
            'Como obter': '[iimagine.ai/privacy](https://www.iimagine.ai/privacy)',
          },
          {
            Plataforma: 'Código-fonte',
            'Como obter': '[github.com/iimagine-ai/desktop](https://github.com/iimagine-ai/desktop), MIT',
          },
        ],
        note: 'Versão analisada: 0.1.2, a mais recente na página de versões do GitHub em 22 de dezembro de 2026. Os arquivos da versão confirmam um build para macOS só para Apple Silicon (arm64, .dmg e .zip) e um AppImage do Linux que aparece pela primeira vez na 0.1.2. A página de downloads do fabricante (lida em 24 de outubro de 2026) descreve o build do macOS como assinado e notarizado e o instalador do Windows como sem assinatura de código, então o SmartScreen pode exibir um aviso; o PromptQuorum não conseguiu ler essa página de novo em 22 de dezembro de 2026 (HTTP 403). Segundo o fabricante, o app é gratuito e dispensa conta; compilar a partir do código-fonte com Node.js 18 ou posterior é o caminho para desenvolvedores descrito no README.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**As fontes informam versões mínimas do sistema operacional, mas nenhum requisito de RAM ou disco para o app; o que seu computador precisa depende dos modelos que você baixar.**',
        ],
        columns: ['Item', 'O que as fontes dizem'],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'macOS 12 ou posterior (Apple Silicon), Windows 10 ou posterior (64 bits), Ubuntu 20.04 ou equivalente',
          },
          {
            Item: 'Escolha do modelo',
            'O que as fontes dizem': 'Um Model Advisor analisa RAM e GPU e recomenda um modelo; o README associa 4, 8, 16 e 32 GB ou mais a quatro tamanhos do Gemma 4',
          },
          {
            Item: 'Lista de modelos',
            'O que as fontes dizem': 'A lista incluída (model-registry-bundled.json) tem 25 entradas: 17 modelos de chat entre Gemma 4, Qwen 3, Llama, Mistral, DeepSeek R1 Distill e Phi 4, três de síntese de voz MOSS, três de geração de imagens e dois de embeddings; uma entrada é um modelo Qwen da comunidade com o sufixo "Uncensored (Aggressive)"',
          },
          {
            Item: 'Download de modelos',
            'O que as fontes dizem': 'Os arquivos GGUF vêm do Hugging Face pelo Model Browser integrado, então o primeiro modelo exige internet; a maioria dos links da lista aponta para quantizações de bartowski',
          },
          {
            Item: 'GPU',
            'O que as fontes dizem': 'Há suporte a offload para a GPU (o engine-manager.js pede todas as camadas na GPU por padrão); não se diz que ela seja obrigatória',
          },
          {
            Item: 'Espaço em disco',
            'O que as fontes dizem': 'Não informado para o app; cada modelo é um download separado',
          },
          {
            Item: 'Memória',
            'O que as fontes dizem': 'Segundo o guia do usuário, só um modelo fica ativo na memória por vez e, por padrão, ele é descarregado após dois minutos de inatividade; os tamanhos típicos de modelo vão de 1,5 a 8 GB',
          },
          {
            Item: 'Janela de contexto',
            'O que as fontes dizem': 'O engine-manager.js usa 4096 tokens por padrão, a menos que você mude isso nas configurações',
          },
          {
            Item: 'Síntese de voz',
            'O que as fontes dizem': 'O tts-service.js cria um ambiente virtual do Python e executa pip install de kokoro, soundfile e numpy; por isso a síntese de voz local exige Python 3.10 ou posterior',
          },
        ],
        note: 'A lista de modelos e os valores padrão vêm do model-registry-bundled.json, do engine-manager.js, do tts-service.js e do guia do usuário do repositório (lidos em 22 de dezembro de 2026). O README diz que nenhum software externo é necessário; a síntese de voz local é a exceção encontrada no código-fonte. O PromptQuorum não executou o app e, por isso, não viu o catálogo dele. Os mínimos de sistema operacional vêm da página de downloads do fabricante (lida em 24 de outubro de 2026) e não foram relidos.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos informados pelo fabricante',
        content: [
          '**Cada item abaixo vem do site ou do README do fabricante; nenhum foi testado, e os arquivos-fonte lidos pelo PromptQuorum não confirmam todos (veja "O que o PromptQuorum não conseguiu verificar").**',
        ],
        items: [
          '**Chat e modelos.** Chat com resposta em streaming, histórico de conversas e troca de modelo sobre um motor incluído, com um catálogo GGUF selecionado, downloads retomáveis e uma recomendação baseada no hardware.',
          '**Documentos.** Uma base de conhecimento para arquivos PDF, Word, CSV e Markdown com busca vetorial, mais o Folder Connect, que indexa uma pasta e monitora suas alterações.',
          '**Voz.** Entrada de voz, um modo de chat por voz e síntese de voz local com o modelo Kokoro; o README também menciona síntese de voz em nuvem.',
          '**Ferramentas e extensões.** Um cliente MCP, um executor de agentes para tarefas em várias etapas com chamadas de ferramentas, skills em Markdown, personas, um gerenciador de prompts, busca na web opcional e um sistema de plugins baseado em hooks.',
          '**API local.** Um endpoint compatível com a OpenAI no localhost que, segundo o fabricante, outras ferramentas como Cursor e VS Code podem usar; no código-fonte, é o servidor do motor incluído, iniciado em 127.0.0.1.',
          '**Armazenamento.** Segundo o README, as conversas ficam em SQLite com criptografia SQLCipher (AES-256) no seu disco; o PromptQuorum não encontrou essa criptografia nos arquivos-fonte lidos (veja "O que o PromptQuorum não conseguiu verificar").',
        ],
        note: 'Os plugins premium (memória, gestão de clientes, ferramentas setoriais) são vendidos à parte no marketplace de plugins do fabricante e exigem assinatura; o app básico, não.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados: local e nuvem',
        content: [
          '**O fabricante descreve três níveis de privacidade que você escolhe a cada conversa: modelos locais no seu computador, a nuvem regional da sua organização (Azure, AWS ou Google Cloud) com suas próprias credenciais, ou provedores externos como OpenAI, Anthropic, Google ou OpenRouter com suas próprias chaves de API.** Só o primeiro mantém os dados no dispositivo. O README acrescenta que cada mensagem mostra se ficou no local ou foi para um provedor em nuvem.',
          'O site e o README afirmam que o app não coleta telemetria nem exige conta, e que um modelo local não faz chamadas de rede; o guia do usuário do repositório acrescenta, em essência, que todos os modelos rodam localmente no seu computador e, portanto, seus dados não saem dele. Downloads de modelos, busca na web, voz em nuvem e o marketplace de plugins premium precisam de internet por natureza. A política de privacidade (atualizada em agosto de 2026, lida em 24 de outubro de 2026) cita "desktop applications" em seu escopo, mas descreve o tratamento de dados da plataforma web e de um futuro "Desktop Companion"; ela não menciona o IIMAGINE Desktop 0.1.2 nem a afirmação de ausência de telemetria.',
          'Em 22 de dezembro de 2026, o PromptQuorum também leu arquivos-fonte do repositório público. O engine-manager.js inicia o servidor de modelos com --host 127.0.0.1, ou seja, ele escuta no endereço de loopback. O manifest-manager.js busca uma lista de modelos em raw.githubusercontent.com/iimagine-ai/model-registry quando o app inicia e recorre à lista incluída; esse endereço devolveu HTTP 404 ao PromptQuorum em 22 de dezembro de 2026. O tts-service.js instala os pacotes do Kokoro com pip. O main.js envia chats em nuvem à OpenAI, à Anthropic, ao Google ou ao OpenRouter com a chave armazenada; sem chave, mas com um token armazenado, a requisição vai ao app.iimagine.ai, enquanto o validateToken() do mesmo arquivo sempre devolve um usuário convidado, e por isso o PromptQuorum não conseguiu avaliar se esse caminho funciona na 0.1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante e a leitura de arquivos-fonte públicos pelo PromptQuorum, não uma auditoria. O PromptQuorum não executou o app nem inspecionou o tráfego de rede dele; por isso, "sem telemetria" e "nenhum dado sai do computador" são tratados aqui como não verificados.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deve usar',
        items: [
          '**Usuários de desktop atentos à privacidade**, que querem baixar um instalador, escolher um modelo local e conversar com seus próprios documentos sem terminal.',
          '**Desenvolvedores** que buscam um endpoint localhost compatível com a OpenAI e uma base de código com licença MIT que possam ler.',
          '**Equipes que também usam modelos em nuvem aprovados** e querem um único app capaz de alternar entre o local e as próprias credenciais de nuvem.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que o PromptQuorum não conseguiu verificar',
        items: [
          '**Comportamento real.** O PromptQuorum não executou o app, então velocidade, estabilidade, qualidade das respostas e precisão do chat com documentos não são avaliadas.',
          '**Manutenção.** Em 22 de dezembro de 2026, o repositório do GitHub não mostrava versão nem commit depois de 31 de agosto de 2026 (113 dias). O PromptQuorum não conseguiu avaliar se o desenvolvimento continua em privado ou em outro lugar.',
          '**Afirmações de privacidade.** "Sem telemetria" e "funciona totalmente offline com modelos locais" vêm do README (o site não foi relido); a política não tem uma seção específica de desktop para esta versão, e o tráfego não foi inspecionado. O código-fonte mostra uma busca de lista de modelos na inicialização, uma instalação opcional com pip para a síntese de voz e caminhos opcionais para a nuvem (veja a seção sobre o fluxo de dados).',
          '**Armazenamento criptografado.** O README e o ARCHITECTURE.md citam AES-256 via SQLCipher, com uma chave do chaveiro do sistema operacional. No storage.js, o banco é aberto com o better-sqlite3 como new Database(dbPath), sem chave nem configuração de cifra; o package.json não lista nenhum pacote SQLCipher, e o PromptQuorum não encontrou nos arquivos JavaScript nenhuma chamada à dependência keytar. Por isso, a afirmação de criptografia não está confirmada.',
          '**Documentos e imagens.** O README cita uma base de conhecimento e o Folder Connect, com os arquivos kb-storage.js e folder-connect.js; nenhum deles está na árvore do repositório lida, embora o main.js tenha código para anexar arquivos PDF (até 20 MB), Word, de texto e imagens (até 10 MB). O ARCHITECTURE.md também cita um arquivo de motor do Stable Diffusion que igualmente não existe, enquanto a lista de modelos tem três entradas de geração de imagens. O histórico de commits do repositório mostra que kb-storage.js, folder-connect.js e assistant-storage.js foram removidos em um commit de 19 de agosto de 2026 (lido em 22 de dezembro de 2026), então o README e o ARCHITECTURE.md podem estar desatualizados. Não está confirmado se alguma das duas funções funciona na 0.1.2.',
          '**API local.** Segundo o ARCHITECTURE.md, o motor serve uma API compatível com a OpenAI em uma porta dinâmica do localhost; o código usa a porta 8847 por padrão, e os argumentos de inicialização não têm opção de chave de API. Não está confirmado se o app expõe esse endpoint a outras ferramentas como o fabricante descreve, nem o que o protege além do endereço de loopback.',
          '**Maturidade.** O repositório foi criado em 11 de julho de 2026 e tem duas versões; em 22 de dezembro de 2026, a API do GitHub informava zero forks e zero issues abertas, então quase não há histórico na comunidade.',
          '**Site do fabricante.** O iimagine.ai respondeu com HTTP 403 às requisições automatizadas do PromptQuorum em 22 de dezembro de 2026; o que vem da página de downloads, da página de recursos e da política de privacidade foi lido em 24 de outubro de 2026 e não foi relido.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            App: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / variante da Apache 2.0',
            'Diferença principal': 'App de chat para desktop de código aberto com hub de modelos próprio, suporte a MCP e conexões opcionais com a nuvem',
          },
          {
            App: '[GPT4All](/pt/power-local-llm/gpt4all-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de desktop focado no local, com chat com arquivos via LocalDocs',
          },
          {
            App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / código fechado',
            'Diferença principal': 'Executor de modelos refinado com servidor local; o app em si não é de código aberto',
          },
        ],
        note: 'Confirme o preço, a licença e as plataformas atuais de cada app na própria página antes de escolher; a tabela é um ponto de partida, não um ranking.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de uma conta IIMAGINE?',
            a: 'Não, segundo o fabricante: o app de desktop funciona sem conta. Conta ou assinatura entram nos plugins premium e na plataforma em nuvem separada da empresa.',
          },
          {
            q: 'Funciona em um Mac com Intel?',
            a: 'Segundo os arquivos da versão, não: a v0.1.2 do GitHub traz apenas builds de macOS para arm64 (.dmg e .zip), e a página de downloads do fabricante (lida em 24 de outubro de 2026) lista só Apple Silicon (M1 a M4). As versões para Windows e Linux são de 64 bits.',
          },
          {
            q: 'Por que o Windows mostra um aviso de segurança?',
            a: 'A página de downloads do fabricante (lida em 24 de outubro de 2026) informa que o instalador do Windows ainda não tem assinatura de código; o SmartScreen pode exibir um aviso que você precisa superar com "Mais informações" e "Executar mesmo assim".',
          },
          {
            q: 'Outros apps podem usar os modelos dele?',
            a: 'O fabricante diz que serve uma API compatível com a OpenAI no localhost à qual ferramentas como Cursor e VS Code podem se conectar. No código-fonte, o motor incluído é iniciado com --host 127.0.0.1 e, segundo o ARCHITECTURE.md, oferece /v1/chat/completions, /v1/embeddings e /health; os argumentos de inicialização não têm opção de chave de API, e o PromptQuorum não confirmou se o endpoint foi pensado para uso por outras ferramentas.',
          },
          {
            q: 'O IIMAGINE Desktop ainda recebe atualizações?',
            a: 'A versão 0.1.2 é de 31 de agosto de 2026. Em 22 de dezembro de 2026, 113 dias depois, o repositório do GitHub não mostrava versão nem commit mais novo; isso passa do limite de três meses a partir do qual o PromptQuorum sinaliza um projeto como possivelmente sem manutenção. Nas fontes lidas, o PromptQuorum não encontrou nenhuma declaração de que o projeto foi arquivado ou encerrado.',
          },
          {
            q: 'De quanta memória o app precisa?',
            a: 'As fontes não informam um mínimo para o app em si. O README associa 4, 8, 16 e 32 GB ou mais de RAM a quatro tamanhos do Gemma 4, e o guia do usuário avisa que um modelo que pede 16 GB não cabe em um computador de 16 GB, porque o sistema e outros programas também usam memória. Só um modelo fica carregado por vez, e ele é descarregado por padrão após dois minutos sem uso.',
          },
          {
            q: 'O app se atualiza sozinho?',
            a: 'Em 22 de dezembro de 2026, o PromptQuorum não encontrou código de atualização automática no main.js nem no package.json, e o ARCHITECTURE.md diz que as atualizações do motor só chegam com as atualizações do app. Como o fabricante entrega novas versões não consta nas fontes lidas; confira a página de versões do GitHub.',
          },
          {
            q: 'Posso usar o app em português ou em outros idiomas?',
            a: 'Em 22 de dezembro de 2026, o PromptQuorum não encontrou arquivos de tradução no repositório, e o README não cita idiomas de interface; espere, portanto, uma interface em inglês. A qualidade das respostas em português ou em outro idioma depende do modelo; a lista incluída descreve o Qwen 3 8B com "multilingual support", e o PromptQuorum não testou isso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O IIMAGINE Desktop parece uma opção promissora para ter um app de chat para desktop de código aberto que se instala como um programa comum, roda modelos locais, conversa com seus arquivos e oferece uma API localhost, com os provedores em nuvem mantidos como opcionais. Em contrapartida, é uma versão 0.x inicial cujo repositório não mostrava atualização depois de 31 de agosto de 2026 e que, por isso, pode estar sem manutenção, sem histórico público, com build para Mac só para Apple Silicon, instalador do Windows sem assinatura, segundo o fabricante, e afirmações de privacidade e de criptografia que o PromptQuorum não conseguiu confirmar no código-fonte. Serve a usuários de desktop que querem experimentar um código MIT gratuito e legível e aceitam o risco de manutenção, depois de conferir que a versão mais recente ainda funciona no seu sistema; quem lida com dados sensíveis deve verificar por conta própria, por exemplo no modo somente local com a rede monitorada, que nada sai do computador.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[IIMAGINE Desktop no iimagine.ai](https://www.iimagine.ai/open-source) — lista de recursos, pilha tecnológica, níveis de privacidade e plataformas, lidos em 24 de outubro de 2026; o site respondeu com HTTP 403 à requisição automatizada do PromptQuorum em 22 de dezembro de 2026.',
          '[Downloads do IIMAGINE Desktop](https://www.iimagine.ai/downloads) — versão 0.1.2, requisitos por plataforma e notas de instalação, lidos em 24 de outubro de 2026 (HTTP 403 em 22 de dezembro de 2026).',
          '[IIMAGINE Desktop no GitHub](https://github.com/iimagine-ai/desktop) — README, licença MIT, dados do repositório e página de versões (v0.1.2 publicada em 31 de agosto de 2026, v0.1.1 em 24 de julho de 2026), lidos em 22 de dezembro de 2026.',
          '[Arquivos-fonte do IIMAGINE Desktop](https://github.com/iimagine-ai/desktop/tree/main) — ARCHITECTURE.md, engine/version.json, engine-manager.js, manifest-manager.js, main.js, storage.js, tts-service.js, model-registry-bundled.json, package.json e docs/user-guide/models.md, lidos em 22 de dezembro de 2026.',
          '[Página Local AI](https://www.iimagine.ai/features/local-ai) — descrição do fabricante sobre o app de desktop, a API local e as recomendações de modelos, lida em 24 de outubro de 2026 (HTTP 403 em 22 de dezembro de 2026).',
          '[Política de privacidade da IIMAGINE](https://www.iimagine.ai/privacy) — escopo, terceiros e a seção do Desktop Companion, atualizada pela última vez em agosto de 2026 e lida em 24 de outubro de 2026 (HTTP 403 em 22 de dezembro de 2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Jan](/pt/power-local-llm/jan-review) — um app de chat para desktop de código aberto e offline.',
          '[Análise do GPT4All](/pt/power-local-llm/gpt4all-review) — um app de desktop focado no local, com chat com documentos.',
          '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um executor de modelos para desktop com servidor local.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/iimagine-desktop-review-hero-ar.webp',
    title: 'مراجعة IIMAGINE Desktop: تطبيق دردشة بذكاء اصطناعي محلي مفتوح المصدر',
    seoTitle: 'مراجعة IIMAGINE Desktop: دردشة ذكاء اصطناعي محلية',
    intro: 'IIMAGINE Desktop تطبيق دردشة مجاني لسطح المكتب بترخيص MIT من [IIMAGINE](https://www.iimagine.ai/open-source) يعمل على macOS وWindows وLinux. يضم محرك استدلال محليًا، ويدردش بحسب README مع مستنداتك، وينطق الردود، ويتيح واجهة API متوافقة مع OpenAI على localhost، مع مزوّدي سحابة اختياريين. أحدث إصدار هو 0.1.2 بتاريخ 31 أغسطس 2026، أي أن المشروع لم يتلقَّ أي تحديث منذ أكثر من ثلاثة أشهر. تستند هذه المراجعة إلى مستودع GitHub مع صفحة الإصدارات وملفات الشيفرة المصدرية (قُرئت في 22 ديسمبر 2026)، وإلى موقع الشركة المطوّرة وسياسة الخصوصية (قُرئا في 24 أكتوبر 2026؛ وقد ردّ الموقع على طلب PromptQuorum الآلي في 22 ديسمبر 2026 برمز HTTP 403). ولم يجرّب PromptQuorum التطبيق عمليًا.',
    metaDescription: 'مراجعة IIMAGINE Desktop: تطبيق مفتوح المصدر (MIT) بمحرك محلي؛ وبحسب README دردشة مع المستندات وصوت وAPI على localhost. الإصدار 0.1.2؛ لم يُختبر.',
    twitterDescription: 'مراجعة IIMAGINE Desktop: تطبيق دردشة مجاني بترخيص MIT بمحرك محلي ومفاتيح سحابة اختيارية وواجهة localhost. ما تؤكده المصادر وما لا تؤكده.',
    audience: 'مستخدمو سطح المكتب الذين يريدون تطبيق دردشة مجانيًا ومفتوح المصدر يشغّل النماذج المحلية دون طرفية، ويحتاجون إلى معرفة ما تؤكده المصادر وما يبقى سحابة اختيارية وما لم يثبت بعد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة IIMAGINE Desktop',
    targetKeywords: [
      'مراجعة iimagine desktop',
      'iimagine desktop',
      'تطبيق ذكاء اصطناعي محلي مفتوح المصدر لسطح المكتب',
      'تطبيق دردشة ذكاء اصطناعي محلي مع واجهة localhost',
      'تطبيق ذكاء اصطناعي خاص لسطح المكتب بترخيص MIT',
      'iimagine ذكاء اصطناعي محلي',
    ],
    current_models_mentioned: ['Gemma 4', 'Qwen 3', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon', 'Windows 10', 'Ubuntu 20.04'],
    leadAnswerBlock: '**IIMAGINE Desktop 0.1.2 (نُشر في 31 أغسطس 2026) تطبيق دردشة مفتوح المصدر لسطح المكتب يشغّل النماذج المحلية عبر محرك مدمج، ومزوّدو السحابة اختياريون.** لا يُظهر GitHub أي تحديث منذ ذلك الحين، فقد يكون بلا صيانة؛ وتأتي ادعاءات الخصوصية من الشركة لا من اختبارات.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل IIMAGINE Desktop محليًا بالكامل؟',
        answer: 'افتراضيًا نعم بحسب الشركة: تعمل النماذج عبر المحرك المدمج، وفي الوضع المحلي لا تغادر البيانات الجهاز. لكنه أداة هجينة أيضًا: يمكنك تحويل محادثة إلى مزوّدي السحابة بمفاتيح API الخاصة بك، واستخدام البحث على الويب الاختياري أو الصوت السحابي، وتثبيت إضافات مميزة مدفوعة.',
        bullets: [
          'دردشة مع ملفات PDF وWord وCSV وMarkdown بحسب README؛ ولم تؤكدها ملفات الشيفرة المصدرية التي قرأها PromptQuorum.',
          'إدخال صوتي ودردشة صوتية ونطق محلي بنموذج Kokoro.',
          'عميل MCP ومشغّل وكلاء ومهارات وشخصيات وإضافات، ونقطة نهاية متوافقة مع OpenAI على localhost.',
          'صدر الإصدار 0.1.2 في 31 أغسطس 2026؛ وفي 22 ديسمبر 2026 (بعد 113 يومًا) لم يُظهر GitHub أي شيء أحدث، فقد يكون المشروع بلا صيانة.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'ما هو IIMAGINE Desktop؟', anchor: 'what-is-iimagine-desktop' },
      { label: 'كيفية الحصول عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'المزايا التي تذكرها الشركة', anchor: 'key-features' },
      { label: 'تدفق البيانات: محلي وسحابي', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم يستطع PromptQuorum التحقق منه', anchor: 'who-should-not-use' },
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
            text: 'IIMAGINE Desktop تطبيق Electron مفتوح المصدر ينزّل نماذج GGUF ويشغّلها على حاسوبك ويدردش مع ملفاتك، ومزوّدو السحابة إضافة اختيارية.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته كأي تطبيق، وتدعه يقترح نموذجًا يناسب ذاكرتك، ثم تدردش؛ ولا يحتاج التطبيق إلى حساب بحسب الشركة، وقرار إرسال محادثة إلى مزوّد سحابي يعود إليك في كل محادثة.',
          },
        ],
        items: [
          'الصيانة: نُشر الإصدار 0.1.2 في 31 أغسطس 2026، أي قبل 113 يومًا من 22 ديسمبر 2026؛ ولم يُظهر GitHub إصدارًا ولا commit أحدث، وهذا يتجاوز حد الأشهر الثلاثة، فقد يكون المشروع بلا صيانة.',
          'النضج: سلسلة 0.x؛ وتسرد صفحة الإصدارات على GitHub الإصدارين v0.1.1 (24 يوليو 2026) وv0.1.2 (31 أغسطس 2026)، فتوقّع بعض الجوانب غير المصقولة.',
          'المحرك: «iimagine-engine» مدمج يحدده المستودع بأنه خادم llama.cpp بعد إعادة تسميته (البناء b9524 بتاريخ 5 يونيو 2026)، ويشغّل نماذج GGUF من Hugging Face.',
          'النطاق: مزوّدو السحابة والبحث الاختياري على الويب والصوت السحابي والإضافات المميزة المدفوعة تقع خارج الوضع المحلي الافتراضي.',
          'الشركة: IIMAGINE، وتبيع أيضًا منصة سحابية منفصلة لا تشملها هذه المراجعة.',
        ],
        callouts: [
          { type: 'warning', text: 'تحذير: لم يتلقَّ IIMAGINE Desktop أي تحديث منذ 31 أغسطس 2026 (الإصدار 0.1.2)، وقد يكون بلا صيانة؛ تأكد من أنه ما زال يعمل على نظامك قبل أن تعتمد عليه.' },
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى مستودع GitHub (README وصفحة الإصدارات وملفات الشيفرة المصدرية، قُرئت في 22 ديسمبر 2026) وإلى iimagine.ai وسياسة الخصوصية (قُرئا في 24 أكتوبر 2026؛ وقد ردّ الموقع على طلب PromptQuorum الآلي في 22 ديسمبر 2026 برمز HTTP 403، فتعذّرت إعادة قراءة هاتين الصفحتين). لم يثبّت PromptQuorum التطبيق ولم يشغّله ولم يقِس أداءه، لذلك لا تُقيَّم السرعة ولا جودة الإجابات.',
          },
        ],
      },
      overview: {
        id: 'what-is-iimagine-desktop',
        title: 'ما هو IIMAGINE Desktop؟',
        content: [
          '**IIMAGINE Desktop تطبيق مستقل لسطح المكتب للدردشة مع النماذج المفتوحة على جهازك، ويُنشر بترخيص MIT في مستودع GitHub باسم iimagine-ai/desktop.** بُني بـ Electron، ويحفظ المحادثات بحسب الشركة في قاعدة بيانات SQLite مشفّرة، ويعمل دون حساب.',
          'تدير شركة IIMAGINE أيضًا منصة سحابية منفصلة بحسابات وخطط قائمة على الأرصدة. وهي منتج آخر؛ تغطي هذه المراجعة تطبيق سطح المكتب وحده، ولا تتناول خيارات السحابة لدى الشركة إلا حيث يوفّرها التطبيق نفسه.',
          'يصف ملفا ARCHITECTURE.md وengine/version.json في المستودع المحرك بأنه الملف التنفيذي llama-server من llama.cpp بعد إعادة تسميته ومثبّت على البناء b9524 (إصدار 5 يونيو 2026)؛ ويبدأ عند اختيار نموذج أو إرسال رسالة (قُرئ في 22 ديسمبر 2026).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**التطبيق تنزيل عادي بمثبّت لأنظمة macOS وWindows وLinux؛ وتُستضاف الملفات كأصول إصدار على GitHub وتُربط من صفحة التنزيل لدى الشركة.**',
        ],
        columns: ['المنصة', 'كيفية الحصول عليه'],
        rows: [
          {
            'المنصة': 'macOS',
            'كيفية الحصول عليه': '[ملف .dmg لمعالجات Apple Silicon](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2-arm64.dmg)، macOS 12 أو أحدث، 132 MB',
          },
          {
            'المنصة': 'Windows',
            'كيفية الحصول عليه': '[مثبّت .exe بنظام 64 بت](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop.Setup.0.1.2.exe)، Windows 10 أو أحدث، 266 MB',
          },
          {
            'المنصة': 'Linux',
            'كيفية الحصول عليه': '[ملف .AppImage](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2.AppImage)، Ubuntu 20.04 أو ما يعادله، 139 MB',
          },
          {
            'المنصة': 'الموقع',
            'كيفية الحصول عليه': '[iimagine.ai/open-source](https://www.iimagine.ai/open-source) و[صفحة التنزيل](https://www.iimagine.ai/downloads)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[iimagine.ai/privacy](https://www.iimagine.ai/privacy)',
          },
          {
            'المنصة': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/iimagine-ai/desktop](https://github.com/iimagine-ai/desktop)، MIT',
          },
        ],
        note: 'الإصدار الذي رُوجع: 0.1.2، وهو الأحدث في صفحة الإصدارات على GitHub في 22 ديسمبر 2026. تؤكد ملفات الإصدار وجود بناء macOS لمعالجات Apple Silicon فقط (arm64 بصيغتي .dmg و.zip) وملف AppImage لنظام Linux يظهر لأول مرة في الإصدار 0.1.2. وتصف صفحة التنزيل لدى الشركة (قُرئت في 24 أكتوبر 2026) بناء macOS بأنه موقّع وموثَّق ومثبّت Windows بأنه غير موقّع رقميًا، لذا قد يعرض SmartScreen تحذيرًا؛ وتعذّرت على PromptQuorum إعادة قراءة تلك الصفحة في 22 ديسمبر 2026 (HTTP 403). التطبيق مجاني ولا يحتاج إلى حساب بحسب الشركة؛ والبناء من الشيفرة المصدرية باستخدام Node.js 18 أو أحدث هو مسار المطوّرين في ملف README.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تذكر المصادر الحد الأدنى لإصدار نظام التشغيل، لكنها لا تذكر متطلبات للذاكرة أو القرص للتطبيق نفسه؛ فالنماذج التي تنزّلها هي التي تحدد ما يحتاجه جهازك.**',
        ],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'macOS 12 أو أحدث (Apple Silicon)، وWindows 10 أو أحدث (64 بت)، وUbuntu 20.04 أو ما يعادله',
          },
          {
            'البند': 'اختيار النموذج',
            'ما تقوله المصادر': 'يفحص Model Advisor الذاكرة وGPU ويوصي بنموذج؛ ويربط README بين 4 و8 و16 و32 GB أو أكثر وأربعة أحجام من Gemma 4',
          },
          {
            'البند': 'قائمة النماذج',
            'ما تقوله المصادر': 'تضم القائمة المدمجة (model-registry-bundled.json) 25 إدخالًا: 17 نموذج دردشة من Gemma 4 وQwen 3 وLlama وMistral وDeepSeek R1 Distill وPhi 4، وثلاثة نماذج نطق MOSS، وثلاثة لتوليد الصور، واثنان للتضمين؛ وأحد الإدخالات نموذج Qwen من إنتاج المجتمع تحمل اللاحقة «Uncensored (Aggressive)»',
          },
          {
            'البند': 'تنزيل النماذج',
            'ما تقوله المصادر': 'تأتي ملفات GGUF من Hugging Face عبر Model Browser المدمج، فيحتاج النموذج الأول إلى الإنترنت؛ وتشير معظم روابط القائمة إلى نسخ مكمَّمة من bartowski',
          },
          {
            'البند': 'GPU',
            'ما تقوله المصادر': 'يدعم نقل جزء من الحمل إلى GPU (يطلب engine-manager.js كل الطبقات على GPU افتراضيًا)؛ ولا يُذكر أنه إلزامي',
          },
          {
            'البند': 'مساحة القرص',
            'ما تقوله المصادر': 'غير مذكورة للتطبيق؛ وكل نموذج تنزيل مستقل',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'بحسب دليل المستخدم يبقى نموذج واحد فقط نشطًا في الذاكرة، ويُفرَّغ افتراضيًا بعد دقيقتين من الخمول؛ وتتراوح أحجام النماذج المعتادة بين 1.5 و8 GB',
          },
          {
            'البند': 'نافذة السياق',
            'ما تقوله المصادر': 'يستخدم engine-manager.js القيمة 4096 رمزًا افتراضيًا ما لم تغيّرها في الإعدادات',
          },
          {
            'البند': 'النطق',
            'ما تقوله المصادر': 'ينشئ tts-service.js بيئة Python افتراضية وينفّذ pip install لـ kokoro وsoundfile وnumpy؛ لذا يتطلب النطق المحلي Python 3.10 أو أحدث',
          },
        ],
        note: 'تأتي قائمة النماذج والقيم الافتراضية من model-registry-bundled.json وengine-manager.js وtts-service.js ودليل المستخدم في المستودع (قُرئت في 22 ديسمبر 2026). يقول README إن لا حاجة إلى برنامج خارجي؛ والنطق المحلي هو الاستثناء الذي وُجد في الشيفرة المصدرية. ولم يشغّل PromptQuorum التطبيق، فلم يرَ الفهرس داخله. وتأتي الحدود الدنيا لأنظمة التشغيل من صفحة التنزيل لدى الشركة (قُرئت في 24 أكتوبر 2026) ولم تُعد قراءتها.',
      },
      features: {
        id: 'key-features',
        title: 'المزايا التي تذكرها الشركة',
        content: [
          '**كل بند أدناه مأخوذ من موقع الشركة أو ملف README؛ ولم يُختبر أي منها، ولا تؤكد ملفات الشيفرة المصدرية التي قرأها PromptQuorum كل البنود (انظر «ما لم يستطع PromptQuorum التحقق منه»).**',
        ],
        items: [
          '**الدردشة والنماذج.** دردشة بالبث المباشر وسجل محادثات وتبديل بين النماذج على محرك مدمج، مع فهرس GGUF منتقى وتنزيلات قابلة للاستئناف وتوصية مبنية على العتاد.',
          '**المستندات.** قاعدة معرفة لملفات PDF وWord وCSV وMarkdown مع بحث متجهي، إضافةً إلى Folder Connect الذي يفهرس مجلدًا ويراقب تغيّراته.',
          '**الصوت.** إدخال صوتي ووضع دردشة صوتية ونطق محلي بنموذج Kokoro؛ ويذكر README أيضًا نطقًا سحابيًا.',
          '**الأدوات والإضافات.** عميل MCP ومشغّل وكلاء للمهام متعددة الخطوات مع استدعاء الأدوات، ومهارات بصيغة Markdown، وشخصيات، ومدير للأوامر النصية، وبحث اختياري على الويب، ونظام إضافات قائم على الخطافات.',
          '**واجهة API محلية.** نقطة نهاية متوافقة مع OpenAI على localhost تقول الشركة إن أدوات مثل Cursor وVS Code تستطيع استخدامها؛ وهي في الشيفرة المصدرية خادم المحرك المدمج الذي يبدأ على 127.0.0.1.',
          '**التخزين.** بحسب README تُحفظ المحادثات في SQLite بتشفير SQLCipher (AES-256) على قرصك؛ ولم يجد PromptQuorum هذا التشفير في ملفات الشيفرة المصدرية التي قرأها (انظر «ما لم يستطع PromptQuorum التحقق منه»).',
        ],
        note: 'تُباع الإضافات المميزة (الذاكرة وإدارة العملاء وأدوات القطاعات) بشكل منفصل في سوق الإضافات لدى الشركة وتتطلب اشتراكًا؛ أما التطبيق الأساسي فلا.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات: محلي وسحابي',
        content: [
          '**تصف الشركة ثلاثة مستويات للخصوصية تختار بينها في كل محادثة: نماذج محلية على جهازك، أو سحابة إقليمية لمؤسستك (Azure أو AWS أو Google Cloud) ببيانات اعتمادك الخاصة، أو مزوّدون خارجيون مثل OpenAI وAnthropic وGoogle وOpenRouter بمفاتيح API الخاصة بك.** والأول وحده يُبقي البيانات على الجهاز. ويضيف README أن كل رسالة تُظهر هل بقيت محليًا أم ذهبت إلى مزوّد سحابي.',
          'يذكر الموقع وREADME أن التطبيق لا يجمع بيانات قياس عن بُعد ولا يحتاج إلى حساب، وأن النموذج المحلي لا يجري أي اتصال بالشبكة؛ ويضيف دليل المستخدم في المستودع، بمعناه، أن كل النماذج تعمل محليًا على جهازك وأن بياناتك لا تغادره. أما تنزيل النماذج والبحث على الويب والنطق السحابي وسوق الإضافات المميزة فتحتاج إلى الإنترنت بطبيعتها. وتذكر سياسة الخصوصية (المحدّثة في أغسطس 2026، قُرئت في 24 أكتوبر 2026) «desktop applications» ضمن نطاقها، لكنها تصف معالجة البيانات للمنصة السحابية ولـ«Desktop Companion» المستقبلي؛ ولا تذكر IIMAGINE Desktop 0.1.2 ولا ادعاء غياب القياس عن بُعد.',
          'قرأ PromptQuorum في 22 ديسمبر 2026 أيضًا ملفات شيفرة مصدرية في المستودع العام. يشغّل engine-manager.js خادم النماذج بالخيار --host 127.0.0.1، فهو يستمع على عنوان الاسترجاع الذاتي. ويجلب manifest-manager.js قائمة نماذج من raw.githubusercontent.com/iimagine-ai/model-registry عند بدء التطبيق ثم يعود إلى القائمة المدمجة؛ وقد أعاد هذا العنوان رمز HTTP 404 إلى PromptQuorum في 22 ديسمبر 2026. ويثبّت tts-service.js حزم Kokoro عبر pip. ويرسل main.js الدردشات السحابية إلى OpenAI أو Anthropic أو Google أو OpenRouter بالمفتاح المخزّن؛ وبلا مفتاح لكن مع رمز مخزّن يتجه الطلب إلى app.iimagine.ai، بينما تعيد الدالة validateToken() في الملف نفسه مستخدمًا ضيفًا دائمًا، لذلك لم يستطع PromptQuorum تقدير ما إذا كان هذا المسار يعمل في 0.1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات من الشركة وقراءة PromptQuorum لملفات شيفرة مصدرية عامة، وليست تدقيقًا. لم يشغّل PromptQuorum التطبيق ولم يفحص حركة الشبكة له، لذلك يُعدّ «لا قياس عن بُعد» و«لا بيانات تغادر جهازك» غير متحقَّق منهما هنا.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو سطح المكتب المهتمون بالخصوصية** الذين يريدون تنزيل مثبّت واختيار نموذج محلي والدردشة مع مستنداتهم دون طرفية.',
          '**المطوّرون** الذين يريدون نقطة نهاية localhost متوافقة مع OpenAI وقاعدة شيفرة بترخيص MIT يمكن قراءتها.',
          '**الفرق التي تستخدم أيضًا نماذج سحابية معتمدة** وتريد تطبيقًا واحدًا يبدّل بين الوضع المحلي وبيانات اعتماد السحابة الخاصة بها.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم يستطع PromptQuorum التحقق منه',
        items: [
          '**السلوك الفعلي.** لم يشغّل PromptQuorum التطبيق، لذا لا تُقيَّم السرعة والاستقرار وجودة الإجابات ودقة الدردشة مع المستندات.',
          '**الصيانة.** في 22 ديسمبر 2026 لم يُظهر مستودع GitHub أي إصدار ولا commit بعد 31 أغسطس 2026 (113 يومًا). ولم يستطع PromptQuorum تقدير ما إذا كان التطوير مستمرًا بشكل خاص أو في مكان آخر.',
          '**ادعاءات الخصوصية.** «لا قياس عن بُعد» و«يعمل دون اتصال بالكامل مع النماذج المحلية» مصدرهما README (ولم تُعد قراءة الموقع)؛ وليس في السياسة قسم خاص بسطح المكتب لهذا الإصدار، ولم تُفحص حركة الشبكة. وتُظهر الشيفرة المصدرية جلب قائمة نماذج عند البدء، وتثبيتًا اختياريًا عبر pip للنطق، ومسارات سحابية اختيارية (انظر قسم تدفق البيانات).',
          '**التخزين المشفّر.** يذكر README وARCHITECTURE.md تشفير AES-256 عبر SQLCipher بمفتاح من سلسلة مفاتيح نظام التشغيل. وفي storage.js تُفتح قاعدة البيانات بـ better-sqlite3 على الصورة new Database(dbPath) دون مفتاح ولا إعداد تشفير؛ ولا يضم package.json أي حزمة SQLCipher، ولم يجد PromptQuorum في ملفات JavaScript أي استدعاء للاعتمادية keytar. لذلك يبقى ادعاء التشفير غير مؤكد.',
          '**المستندات والصور.** يذكر README قاعدة معرفة وFolder Connect مع الملفين kb-storage.js وfolder-connect.js؛ وليس أي منهما في شجرة المستودع المقروءة، مع أن main.js يحتوي شيفرة لإرفاق ملفات PDF (حتى 20 MB) وWord ونصية وصور (حتى 10 MB). ويذكر ARCHITECTURE.md أيضًا ملف محرك Stable Diffusion غير الموجود كذلك، بينما تضم قائمة النماذج ثلاثة إدخالات لتوليد الصور. ويُظهر سجل commits في المستودع أن kb-storage.js وfolder-connect.js وassistant-storage.js حُذفت في commit بتاريخ 19 أغسطس 2026 (قُرئ في 22 ديسمبر 2026)، فقد يكون README وARCHITECTURE.md قديمين. ولا يُعرف هل تعمل أي من الميزتين في 0.1.2.',
          '**واجهة API المحلية.** بحسب ARCHITECTURE.md يقدّم المحرك واجهة API متوافقة مع OpenAI على منفذ localhost ديناميكي؛ وتستخدم الشيفرة المنفذ 8847 افتراضيًا، وليس بين وسائط البدء خيار لمفتاح API. ولا يُعرف هل يتيح التطبيق نقطة النهاية هذه لأدوات أخرى كما تصف الشركة، ولا ما الذي يحميها غير عنوان الاسترجاع الذاتي.',
          '**النضج.** أُنشئ المستودع في 11 يوليو 2026 وله إصداران؛ وفي 22 ديسمبر 2026 أفادت واجهة GitHub البرمجية بصفر فروع وصفر مسائل مفتوحة، فلا يوجد سجل مجتمعي يُذكر.',
          '**موقع الشركة.** ردّ iimagine.ai على الطلبات الآلية من PromptQuorum في 22 ديسمبر 2026 برمز HTTP 403؛ لذا فإن ما يخص صفحة التنزيل وصفحة المزايا وسياسة الخصوصية قُرئ في 24 أكتوبر 2026 ولم تُعد قراءته.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'المنصات': 'macOS وWindows وLinux',
            'السعر / الترخيص': 'مجاني / صيغة من Apache 2.0',
            'الفرق الأساسي': 'تطبيق دردشة مفتوح المصدر لسطح المكتب بمركز نماذج خاص به ودعم MCP واتصالات سحابية اختيارية',
          },
          {
            'التطبيق': '[GPT4All](/ar/power-local-llm/gpt4all-review)',
            'المنصات': 'macOS وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'تطبيق سطح مكتب يركّز على المحلي مع دردشة مع الملفات عبر LocalDocs',
          },
          {
            'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
            'المنصات': 'macOS وWindows وLinux',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الأساسي': 'مشغّل نماذج مصقول بخادم محلي؛ والتطبيق نفسه ليس مفتوح المصدر',
          },
        ],
        note: 'تحقق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة قبل الاختيار؛ هذا الجدول نقطة بداية وليس ترتيبًا.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى حساب IIMAGINE؟',
            a: 'لا بحسب الشركة: يعمل تطبيق سطح المكتب دون حساب. ويظهر الحساب أو الاشتراك مع الإضافات المميزة ومع المنصة السحابية المنفصلة للشركة.',
          },
          {
            q: 'هل يعمل على جهاز Mac بمعالج Intel؟',
            a: 'لا بحسب ملفات الإصدار: يضم إصدار v0.1.2 على GitHub بناءات macOS لمعالجات arm64 فقط (.dmg و.zip)، وتذكر صفحة التنزيل لدى الشركة (قُرئت في 24 أكتوبر 2026) Apple Silicon فقط (من M1 إلى M4). أما بناءا Windows وLinux فبنظام 64 بت.',
          },
          {
            q: 'لماذا يعرض Windows تحذيرًا أمنيًا؟',
            a: 'تذكر صفحة التنزيل لدى الشركة (قُرئت في 24 أكتوبر 2026) أن مثبّت Windows غير موقّع رقميًا بعد، لذا قد يعرض SmartScreen تحذيرًا يلزم تجاوزه بالنقر على «مزيد من المعلومات» ثم «تشغيل على أي حال».',
          },
          {
            q: 'هل تستطيع تطبيقات أخرى استخدام نماذجه؟',
            a: 'تقول الشركة إنه يقدّم واجهة API متوافقة مع OpenAI على localhost يمكن لأدوات مثل Cursor وVS Code الاتصال بها. وفي الشيفرة المصدرية يبدأ المحرك المدمج بالخيار --host 127.0.0.1 ويوفّر بحسب ARCHITECTURE.md المسارات /v1/chat/completions و/v1/embeddings و/health؛ وليس بين وسائط البدء خيار لمفتاح API، ولم يؤكد PromptQuorum هل نقطة النهاية مخصصة لاستخدام أدوات أخرى.',
          },
          {
            q: 'هل ما زال IIMAGINE Desktop يتلقى تحديثات؟',
            a: 'الإصدار 0.1.2 بتاريخ 31 أغسطس 2026. وفي 22 ديسمبر 2026، بعد 113 يومًا، لم يُظهر مستودع GitHub إصدارًا ولا commit أحدث؛ وهذا يتجاوز حد الأشهر الثلاثة الذي يضع PromptQuorum عنده علامة «قد يكون بلا صيانة» على المشروع. ولم يجد PromptQuorum في المصادر المقروءة أي بيان بأن المشروع أُرشف أو أُوقف.',
          },
          {
            q: 'كم ذاكرة يحتاج التطبيق؟',
            a: 'لا تذكر المصادر حدًا أدنى للتطبيق نفسه. يربط README بين 4 و8 و16 و32 GB من الذاكرة أو أكثر وأربعة أحجام من Gemma 4، ويحذّر دليل المستخدم من أن نموذجًا يحتاج 16 GB لا يتسع في حاسوب بذاكرة 16 GB لأن النظام والبرامج الأخرى تستهلك ذاكرة أيضًا. ولا يُحمَّل إلا نموذج واحد في كل مرة، ويُفرَّغ افتراضيًا بعد دقيقتين دون استخدام.',
          },
          {
            q: 'هل يحدّث التطبيق نفسه تلقائيًا؟',
            a: 'في 22 ديسمبر 2026 لم يجد PromptQuorum شيفرة تحديث تلقائي في main.js ولا في package.json، ويقول ARCHITECTURE.md إن تحديثات المحرك تصل مع تحديثات التطبيق فقط. وكيف تسلّم الشركة الإصدارات الجديدة غير مذكور في المصادر المقروءة؛ راجع صفحة الإصدارات على GitHub.',
          },
          {
            q: 'هل أستطيع استخدامه بالعربية أو بلغات أخرى غير الإنجليزية؟',
            a: 'في 22 ديسمبر 2026 لم يجد PromptQuorum ملفات ترجمة في المستودع، ولا يذكر README لغات للواجهة؛ فتوقّع واجهة بالإنجليزية. وتعتمد جودة الإجابات بالعربية أو بلغة أخرى على النموذج؛ وتصف القائمة المدمجة نموذج Qwen 3 8B بعبارة «multilingual support»، ولم يختبر PromptQuorum ذلك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يبدو IIMAGINE Desktop خيارًا واعدًا للحصول على تطبيق دردشة مفتوح المصدر لسطح المكتب يُثبَّت كالبرامج العادية ويشغّل نماذج محلية ويدردش مع ملفاتك ويوفّر واجهة API على localhost، مع بقاء مزوّدي السحابة اختياريين. في المقابل، هو إصدار 0.x مبكر لم يُظهر مستودعه أي تحديث بعد 31 أغسطس 2026 فقد يكون بلا صيانة، وبلا سجل عام، وإصدار Mac مخصص لـ Apple Silicon فقط، ومثبّت Windows غير موقّع بحسب الشركة، وادعاءات خصوصية وتشفير لم يستطع PromptQuorum تأكيدها في الشيفرة المصدرية. يناسب مستخدمي سطح المكتب الذين يريدون تجربة شيفرة MIT مجانية وقابلة للقراءة ويقبلون مخاطر الصيانة بعد التأكد من أن أحدث إصدار ما زال يعمل على نظامهم؛ ومن يتعامل مع بيانات حساسة فعليه أن يتحقق بنفسه، مثلًا في الوضع المحلي فقط مع مراقبة الشبكة، من أن شيئًا لا يغادر الجهاز.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[IIMAGINE Desktop على iimagine.ai](https://www.iimagine.ai/open-source) — قائمة المزايا وحزمة التقنيات ومستويات الخصوصية والمنصات، قُرئت في 24 أكتوبر 2026؛ وردّ الموقع على طلب PromptQuorum الآلي في 22 ديسمبر 2026 برمز HTTP 403.',
          '[تنزيلات IIMAGINE Desktop](https://www.iimagine.ai/downloads) — الإصدار 0.1.2 ومتطلبات المنصات وملاحظات التثبيت، قُرئت في 24 أكتوبر 2026 (HTTP 403 في 22 ديسمبر 2026).',
          '[IIMAGINE Desktop على GitHub](https://github.com/iimagine-ai/desktop) — README وترخيص MIT وبيانات المستودع وصفحة الإصدارات (v0.1.2 بتاريخ 31 أغسطس 2026 وv0.1.1 بتاريخ 24 يوليو 2026)، قُرئت في 22 ديسمبر 2026.',
          '[ملفات الشيفرة المصدرية لـ IIMAGINE Desktop](https://github.com/iimagine-ai/desktop/tree/main) — ARCHITECTURE.md وengine/version.json وengine-manager.js وmanifest-manager.js وmain.js وstorage.js وtts-service.js وmodel-registry-bundled.json وpackage.json وdocs/user-guide/models.md، قُرئت في 22 ديسمبر 2026.',
          '[صفحة Local AI](https://www.iimagine.ai/features/local-ai) — وصف الشركة لتطبيق سطح المكتب وواجهة API المحلية وتوصيات النماذج، قُرئت في 24 أكتوبر 2026 (HTTP 403 في 22 ديسمبر 2026).',
          '[سياسة خصوصية IIMAGINE](https://www.iimagine.ai/privacy) — النطاق والأطراف الثالثة وقسم Desktop Companion، آخر تحديث في أغسطس 2026، قُرئت في 24 أكتوبر 2026 (HTTP 403 في 22 ديسمبر 2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق دردشة مفتوح المصدر لسطح المكتب يعمل دون اتصال.',
          '[مراجعة GPT4All](/ar/power-local-llm/gpt4all-review) — تطبيق سطح مكتب يركّز على المحلي مع دردشة مع المستندات.',
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — مشغّل نماذج لسطح المكتب بخادم محلي.',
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
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/iimagine-desktop-review-hero-zh.webp',
    title: 'IIMAGINE Desktop 评测：开源本地 AI 聊天应用',
    seoTitle: 'IIMAGINE Desktop 评测：开源本地 AI 聊天',
    intro: 'IIMAGINE Desktop 是 [IIMAGINE](https://www.iimagine.ai/open-source) 推出的免费桌面聊天应用，采用 MIT 许可证，支持 macOS、Windows 和 Linux。它内置本地推理引擎，据 README 可与你的文档对话、朗读回答，并在 localhost 上提供兼容 OpenAI 的 API，云端服务商为可选项。最新版本 0.1.2 发布于 2026 年 8 月 31 日，项目已超过三个月没有更新。本评测依据 GitHub 仓库（发布页面和源文件，读取于 2026 年 12 月 22 日）以及开发方的网站和隐私政策（读取于 2026 年 10 月 24 日；该网站在 2026 年 12 月 22 日对 PromptQuorum 的自动请求返回了 HTTP 403）；PromptQuorum 未亲自测试该应用。',
    metaDescription: 'IIMAGINE Desktop 评测：MIT 开源桌面应用，内置本地引擎；据 README，支持文档对话、语音和 localhost API。版本 0.1.2，未经实测。',
    twitterDescription: 'IIMAGINE Desktop 评测：免费的 MIT 桌面聊天应用，内置本地引擎，云端密钥可选，并提供 localhost API。资料已证实什么，尚未证实什么。',
    audience: '希望使用免费开源聊天应用、无需终端即可运行本地模型的桌面用户，需要了解资料证实了什么、哪些属于可选云端功能、哪些尚未得到验证。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'IIMAGINE Desktop 评测',
    targetKeywords: [
      'iimagine desktop 评测',
      'iimagine desktop',
      '开源本地 AI 桌面应用',
      '带 localhost API 的本地 AI 聊天应用',
      'MIT 许可证 私有 AI 桌面应用',
      'iimagine 本地 AI',
    ],
    current_models_mentioned: ['Gemma 4', 'Qwen 3', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon', 'Windows 10', 'Ubuntu 20.04'],
    leadAnswerBlock: '**IIMAGINE Desktop（版本 0.1.2，2026 年 8 月 31 日发布）是一款开源桌面聊天应用，通过内置引擎运行本地模型，云端服务商为可选项。** GitHub 上此后没有更新，可能已停止维护；隐私方面的说法来自开发方自己，而非测试结果。',
    quickAnswerTop: {
      zh: {
        question: 'IIMAGINE Desktop 是完全本地运行的吗？',
        answer: '据开发方称，默认如此：模型通过内置引擎运行，在本地模式下数据不会离开这台电脑。但它也是混合型工具：你可以用自己的 API 密钥把某次对话切换到云端服务商，使用可选的联网搜索或云端语音，并安装付费的高级插件。',
        bullets: [
          '据 README，可与 PDF、Word、CSV 和 Markdown 文件对话；PromptQuorum 读取的源文件未能证实这一点。',
          '支持语音输入、语音聊天，以及使用 Kokoro 模型的本地语音朗读。',
          '提供 MCP 客户端、智能体运行器、技能、角色和插件系统，并在 localhost 上提供兼容 OpenAI 的端点。',
          '0.1.2 版发布于 2026 年 8 月 31 日；截至 2026 年 12 月 22 日（113 天后），GitHub 上没有更新的内容，项目可能已停止维护。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'IIMAGINE Desktop 是什么？', anchor: 'what-is-iimagine-desktop' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '系统要求', anchor: 'requirements' },
      { label: '开发方列出的功能', anchor: 'key-features' },
      { label: '本地与云端的数据流向', anchor: 'privacy' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: 'PromptQuorum 无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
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
            text: 'IIMAGINE Desktop 是一款开源的 Electron 应用，可下载 GGUF 模型并在你的电脑上运行，还能与你的文件对话；云端服务商只是可选的附加项。',
          },
          {
            type: 'plain-terms',
            text: '像普通软件一样安装，让它按你的内存推荐一个模型就能聊天；据开发方称应用本身无需账号，是否把某次对话发送给云端服务商，由你逐次决定。',
          },
        ],
        items: [
          '维护情况：0.1.2 版发布于 2026 年 8 月 31 日，距 2026 年 12 月 22 日已 113 天；GitHub 上没有更晚的发布或提交，已超过三个月的界线，项目可能已停止维护。',
          '成熟度：0.x 阶段；GitHub 发布页面列出 v0.1.1（2026 年 7 月 24 日）和 v0.1.2（2026 年 8 月 31 日），预计仍有不少粗糙之处。',
          '引擎：内置的“iimagine-engine”，仓库将其标明为改名后的 llama.cpp 服务器（构建 b9524，2026 年 6 月 5 日），运行来自 Hugging Face 的 GGUF 模型。',
          '范围：云端服务商、可选联网搜索、云端语音和付费高级插件都在本地默认模式之外。',
          '开发方：IIMAGINE，同时销售一个独立的云平台，本评测不涉及。',
        ],
        callouts: [
          { type: 'warning', text: '警告：IIMAGINE Desktop 自 2026 年 8 月 31 日（0.1.2 版）以来没有更新，可能已停止维护；依赖它之前，请先确认它在你的系统上仍能运行。' },
          {
            type: 'note',
            text: '本评测依据 GitHub 仓库（README、发布页面和源文件，读取于 2026 年 12 月 22 日）以及 iimagine.ai 和隐私政策（读取于 2026 年 10 月 24 日；该网站在 2026 年 12 月 22 日对 PromptQuorum 的自动请求返回了 HTTP 403，因此这些页面无法重新读取）。PromptQuorum 未安装、运行或测评该应用，因此不评估速度和回答质量。',
          },
        ],
      },
      overview: {
        id: 'what-is-iimagine-desktop',
        title: 'IIMAGINE Desktop 是什么？',
        content: [
          '**IIMAGINE Desktop 是一款独立的桌面应用，用于在你自己的电脑上与开放模型对话，以 MIT 许可证发布在 GitHub 仓库 iimagine-ai/desktop。** 它基于 Electron 构建，据开发方称，它把对话保存在加密的 SQLite 数据库中，无需账号即可使用。',
          'IIMAGINE 公司另运营一个带账号和积分套餐的云平台。那是另一款产品；本评测只涉及桌面应用，并且仅在应用本身提供云端选项时才提到开发方的云端功能。',
          '仓库中的 ARCHITECTURE.md 和 engine/version.json 把该引擎描述为改名后的 llama.cpp llama-server 可执行文件，固定在构建 b9524（2026 年 6 月 5 日发布）；选择模型或发送消息时启动（读取于 2026 年 12 月 22 日）。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**这是面向 macOS、Windows 和 Linux 的常规安装包下载；文件作为 GitHub 发布资源托管，并从开发方的下载页链接。**'],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': 'macOS',
            '获取方式': '[Apple Silicon 版 .dmg](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2-arm64.dmg)，需要 macOS 12 或更高，132 MB',
          },
          {
            '平台': 'Windows',
            '获取方式': '[64 位安装程序 .exe](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop.Setup.0.1.2.exe)，需要 Windows 10 或更高，266 MB',
          },
          {
            '平台': 'Linux',
            '获取方式': '[.AppImage](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2.AppImage)，Ubuntu 20.04 或同等系统，139 MB',
          },
          {
            '平台': '官方网站',
            '获取方式': '[iimagine.ai/open-source](https://www.iimagine.ai/open-source) 和[下载页](https://www.iimagine.ai/downloads)',
          },
          { '平台': '隐私政策', '获取方式': '[iimagine.ai/privacy](https://www.iimagine.ai/privacy)' },
          {
            '平台': '源代码',
            '获取方式': '[github.com/iimagine-ai/desktop](https://github.com/iimagine-ai/desktop)，MIT',
          },
        ],
        note: '评测版本：0.1.2，即 2026 年 12 月 22 日 GitHub 发布页面上的最新版本。发布文件证实的 macOS 版仅支持 Apple Silicon（arm64 的 .dmg 和 .zip），Linux 的 AppImage 在 0.1.2 中首次出现。开发方的下载页（读取于 2026 年 10 月 24 日）称 macOS 版已签名并经过公证，Windows 安装程序未做代码签名，SmartScreen 可能弹出警告；PromptQuorum 在 2026 年 12 月 22 日无法重新读取该页面（HTTP 403）。据开发方称应用免费且无需账号；使用 Node.js 18 或更高版本从源码构建是 README 中面向开发者的方式。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: ['**资料给出了操作系统的最低版本，但没有给出应用本身的内存或磁盘要求；你的电脑需要什么配置，取决于下载的模型。**'],
        columns: ['项目', '资料中的说法'],
        rows: [
          {
            '项目': '操作系统',
            '资料中的说法': 'macOS 12 或更高（Apple Silicon）、Windows 10 或更高（64 位）、Ubuntu 20.04 或同等系统',
          },
          {
            '项目': '模型选择',
            '资料中的说法': 'Model Advisor 会扫描内存和 GPU 并推荐模型；README 把 4、8、16 和 32 GB 以上分别对应四种 Gemma 4 规格',
          },
          {
            '项目': '模型列表',
            '资料中的说法': '内置列表（model-registry-bundled.json）共 25 项：17 个聊天模型来自 Gemma 4、Qwen 3、Llama、Mistral、DeepSeek R1 Distill 和 Phi 4，另有 3 个 MOSS 语音朗读模型、3 个图像生成模型和 2 个嵌入模型；其中一项是社区制作的 Qwen 模型，名称带有“Uncensored (Aggressive)”',
          },
          {
            '项目': '模型下载',
            '资料中的说法': 'GGUF 文件通过应用内的 Model Browser 从 Hugging Face 获取，因此第一个模型需要联网；列表中的多数链接指向 bartowski 的量化版本',
          },
          {
            '项目': 'GPU',
            '资料中的说法': '支持 GPU 卸载（engine-manager.js 默认要求把所有层放在 GPU 上）；资料未说明必须有 GPU',
          },
          {
            '项目': '磁盘空间',
            '资料中的说法': '应用本身未说明；每个模型都是单独下载',
          },
          {
            '项目': '内存',
            '资料中的说法': '据用户指南，内存中同一时间只有一个模型处于活动状态，默认闲置两分钟后卸载；常见模型大小为 1.5 至 8 GB',
          },
          {
            '项目': '上下文长度',
            '资料中的说法': 'engine-manager.js 默认使用 4096 个词元，除非你在设置中更改',
          },
          {
            '项目': '语音朗读',
            '资料中的说法': 'tts-service.js 会创建 Python 虚拟环境并用 pip 安装 kokoro、soundfile 和 numpy，因此本地语音朗读需要 Python 3.10 或更高版本',
          },
        ],
        note: '模型列表和默认值来自仓库中的 model-registry-bundled.json、engine-manager.js、tts-service.js 和用户指南（读取于 2026 年 12 月 22 日）。README 称无需外部软件；本地语音朗读是在源代码中发现的例外。PromptQuorum 没有运行该应用，因此没有看到应用内的目录。操作系统的最低版本来自开发方的下载页（读取于 2026 年 10 月 24 日），没有重新读取。',
      },
      features: {
        id: 'key-features',
        title: '开发方列出的功能',
        content: ['**以下各项均来自开发方的网站或 README，均未经测试，PromptQuorum 读取的源文件也并未证实全部内容（见“PromptQuorum 无法核实的内容”）。**'],
        items: [
          '**聊天与模型。** 在内置引擎上提供流式聊天、对话历史和模型切换，附带精选的 GGUF 目录、可续传的下载，以及按硬件给出的推荐。',
          '**文档。** 支持 PDF、Word、CSV 和 Markdown 文件的向量检索知识库，以及会为文件夹建立索引并监视变化的 Folder Connect。',
          '**语音。** 提供语音输入、语音聊天模式，以及使用 Kokoro 模型的本地语音朗读；README 还提到云端语音朗读。',
          '**工具与扩展。** 包含 MCP 客户端、可调用工具完成多步任务的智能体运行器、Markdown 技能、角色、提示词管理器、可选联网搜索，以及基于钩子的插件系统。',
          '**本地 API。** 在 localhost 上提供兼容 OpenAI 的端点，据开发方称 Cursor 和 VS Code 等工具可以使用；在源代码中它是内置引擎的服务器，绑定在 127.0.0.1 上。',
          '**存储。** 据 README，对话保存在你磁盘上的 SQLite 中，并使用 SQLCipher（AES-256）加密；PromptQuorum 在读取的源文件中没有找到这种加密（见“PromptQuorum 无法核实的内容”）。',
        ],
        note: '高级插件（记忆、客户管理、行业工具）在开发方的插件市场单独销售，需要订阅；基础应用则不需要。',
      },
      privacy: {
        id: 'privacy',
        title: '本地与云端的数据流向',
        content: [
          '**开发方描述了可按对话选择的三个隐私级别：在你电脑上运行的本地模型；使用你自己凭据的组织区域云（Azure、AWS 或 Google Cloud）；以及使用你自己 API 密钥的 OpenAI、Anthropic、Google 或 OpenRouter 等第三方服务商。** 只有第一种会把数据留在设备上。README 还补充说，每条消息都会显示它留在本地还是发送到了云端服务商。',
          '网站和 README 声称应用不收集遥测数据、无需账号，本地模型也不发起网络调用；仓库中的用户指南大意补充说，所有模型都在你的电脑上本地运行，数据不会离开电脑。模型下载、联网搜索、云端语音和高级插件市场本身都需要联网。隐私政策（2026 年 8 月更新，读取于 2026 年 10 月 24 日）在适用范围中列出了“desktop applications”，但其内容讲的是网页平台和未来的“Desktop Companion”的数据处理，并未提及 IIMAGINE Desktop 0.1.2，也未提及“无遥测”的说法。',
          'PromptQuorum 在 2026 年 12 月 22 日还读取了公开仓库中的源文件。engine-manager.js 以 --host 127.0.0.1 启动模型服务器，因此它只监听回环地址。manifest-manager.js 在应用启动时从 raw.githubusercontent.com/iimagine-ai/model-registry 获取模型列表，失败时回退到内置列表；这个地址在 2026 年 12 月 22 日返回了 HTTP 404。tts-service.js 用 pip 安装 Kokoro 软件包。main.js 用保存的密钥把云端聊天发送给 OpenAI、Anthropic、Google 或 OpenRouter；没有密钥但保存了令牌时，请求发往 app.iimagine.ai，而同一文件中的 validateToken() 总是返回访客用户，因此 PromptQuorum 无法判断该路径在 0.1.2 中是否可用。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发方的声明和 PromptQuorum 对公开源文件的读取，而非审计结果。PromptQuorum 没有运行该应用，也没有检查其网络流量，因此“无遥测”和“没有数据离开你的设备”在此视为未经验证。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**注重隐私的桌面用户**：想下载安装包、选一个本地模型，并在不用终端的情况下与自己的文档对话。',
          '**开发者**：需要兼容 OpenAI 的 localhost 端点，以及可以阅读的 MIT 许可代码库。',
          '**同时使用已获批云端模型的团队**：希望一个应用就能在本地和自己的云端凭据之间切换。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum 无法核实的内容',
        items: [
          '**实际表现。** PromptQuorum 没有运行该应用，因此不评估速度、稳定性、回答质量和文档对话的准确度。',
          '**维护情况。** 2026 年 12 月 22 日，GitHub 仓库中没有晚于 2026 年 8 月 31 日（113 天前）的发布或提交。PromptQuorum 无法判断开发是否在私下或其他地方继续。',
          '**隐私说法。**“无遥测”和“使用本地模型时可完全离线运行”来自 README（网站的措辞没有重新读取）；政策中没有针对此版本的桌面专门章节，也未检查流量。源代码显示启动时会获取模型列表，语音朗读可选用 pip 安装，并有可选的云端路径（见数据流向一节）。',
          '**加密存储。** README 和 ARCHITECTURE.md 称通过 SQLCipher 使用 AES-256，密钥来自操作系统的钥匙串。storage.js 用 better-sqlite3 以 new Database(dbPath) 打开数据库，没有密钥或加密设置；package.json 没有列出任何 SQLCipher 软件包，PromptQuorum 在 JavaScript 文件中也没有找到对依赖项 keytar 的调用。因此加密的说法尚未得到证实。',
          '**文档与图像。** README 提到知识库和 Folder Connect，以及 kb-storage.js 和 folder-connect.js 两个文件；读取到的仓库目录树中都没有它们，不过 main.js 中有附加 PDF（最大 20 MB）、Word、文本和图像（最大 10 MB）文件的代码。ARCHITECTURE.md 还提到一个 Stable Diffusion 引擎文件，同样不存在，而模型列表中有三个图像生成条目。仓库的提交历史显示，kb-storage.js、folder-connect.js 和 assistant-storage.js 在 2026 年 8 月 19 日的一次提交中被删除（读取于 2026 年 12 月 22 日），因此 README 和 ARCHITECTURE.md 可能已经过时。这两项功能在 0.1.2 中是否可用尚未得到证实。',
          '**本地 API。** 据 ARCHITECTURE.md，引擎在动态的 localhost 端口上提供兼容 OpenAI 的 API；代码默认使用端口 8847，启动参数中没有 API 密钥选项。应用是否像开发方所称向其他工具开放该端点，以及除回环地址外还有什么保护它，尚未得到证实。',
          '**成熟度。** 仓库创建于 2026 年 7 月 11 日，只有两次发布；2026 年 12 月 22 日 GitHub API 显示复刻数和未解决的议题数均为 0，几乎没有社区使用记录。',
          '**开发方网站。** iimagine.ai 在 2026 年 12 月 22 日对 PromptQuorum 的自动请求返回 HTTP 403；下载页、功能页和隐私政策的内容读取于 2026 年 10 月 24 日，没有重新读取。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / Apache 2.0 变体',
            '主要区别': '开源桌面聊天应用，自带模型库，支持 MCP，并可选连接云端',
          },
          {
            '应用': '[GPT4All](/zh/power-local-llm/gpt4all-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '以本地为先的桌面应用，通过 LocalDocs 与文件对话',
          },
          {
            '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / 闭源',
            '主要区别': '打磨成熟的模型运行器，带本地服务器；应用本身不开源',
          },
        ],
        note: '选择之前，请在各应用自己的页面上确认当前价格、许可证和平台；此表只是起点，不是排名。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要 IIMAGINE 账号吗？',
            a: '不需要，据开发方称桌面应用无需账号即可使用。只有高级插件和公司另外的云平台才涉及账号或订阅。',
          },
          {
            q: '能在 Intel 版 Mac 上运行吗？',
            a: '据发布文件，不能：GitHub 上 v0.1.2 的 macOS 版只有 arm64（.dmg 和 .zip），开发方下载页（读取于 2026 年 10 月 24 日）也只列出 Apple Silicon（M1 至 M4）。Windows 和 Linux 版本均为 64 位。',
          },
          {
            q: '为什么 Windows 会弹出安全警告？',
            a: '开发方下载页（读取于 2026 年 10 月 24 日）说明 Windows 安装程序尚未做代码签名，因此 SmartScreen 可能弹出警告，需要点击“更多信息”再选择“仍要运行”。',
          },
          {
            q: '其他应用能使用它的模型吗？',
            a: '开发方称它在 localhost 上提供兼容 OpenAI 的 API，Cursor 和 VS Code 等工具可以连接。在源代码中，内置引擎以 --host 127.0.0.1 启动，据 ARCHITECTURE.md 提供 /v1/chat/completions、/v1/embeddings 和 /health；启动参数中没有 API 密钥选项，PromptQuorum 也没有确认该端点是否面向其他工具使用。',
          },
          {
            q: 'IIMAGINE Desktop 还在更新吗？',
            a: '0.1.2 版发布于 2026 年 8 月 31 日。2026 年 12 月 22 日（113 天后），GitHub 仓库中没有更新的发布或提交；这超过了 PromptQuorum 将项目标为可能已停止维护的三个月界线。在读取的资料中，PromptQuorum 没有找到项目已归档或终止的说明。',
          },
          {
            q: '应用需要多少内存？',
            a: '资料没有给出应用本身的最低要求。README 把 4、8、16 和 32 GB 以上内存分别对应四种 Gemma 4 规格，用户指南提醒，需要 16 GB 的模型无法装进 16 GB 的电脑，因为系统和其他程序也要占用内存。同一时间只加载一个模型，默认闲置两分钟后卸载。',
          },
          {
            q: '应用会自动更新吗？',
            a: '2026 年 12 月 22 日，PromptQuorum 在 main.js 和 package.json 中没有找到自动更新代码，ARCHITECTURE.md 说引擎更新只随应用更新一起提供。开发方如何分发新版本，读取的资料中没有说明；请查看 GitHub 的发布页面。',
          },
          {
            q: '可以用中文或其他语言吗？',
            a: '2026 年 12 月 22 日，PromptQuorum 没有在仓库中找到翻译文件，README 也没有列出界面语言，因此请预期界面为英文。用中文或其他语言得到的回答质量取决于模型；内置列表把 Qwen 3 8B 描述为“multilingual support”，PromptQuorum 没有测试这一点。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'IIMAGINE Desktop 看起来是一个有前景的选择：这款开源桌面聊天应用能像普通软件一样安装，运行本地模型，与你的文件对话，并提供 localhost API，云端服务商保持可选。另一方面，它是 2026 年 8 月 31 日之后仓库没有更新、因此可能已停止维护的早期 0.x 版本，缺乏公开使用记录，Mac 版仅支持 Apple Silicon，据开发方称 Windows 安装程序未签名，隐私和加密的说法 PromptQuorum 也未能在源代码中证实。它适合想试用免费、可读的 MIT 代码、能接受维护风险并先确认最新版本在自己系统上仍能运行的桌面用户；处理敏感数据的人应自行验证，例如在纯本地模式下监控网络，确认没有数据离开电脑。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[iimagine.ai 上的 IIMAGINE Desktop](https://www.iimagine.ai/open-source) — 功能列表、技术栈、隐私级别和平台，读取于 2026 年 10 月 24 日；该网站在 2026 年 12 月 22 日对 PromptQuorum 的自动请求返回了 HTTP 403。',
          '[IIMAGINE Desktop 下载页](https://www.iimagine.ai/downloads) — 版本 0.1.2、各平台要求和安装说明，读取于 2026 年 10 月 24 日（2026 年 12 月 22 日为 HTTP 403）。',
          '[GitHub 上的 IIMAGINE Desktop](https://github.com/iimagine-ai/desktop) — README、MIT 许可证、仓库数据和发布页面（v0.1.2 发布于 2026 年 8 月 31 日，v0.1.1 发布于 2026 年 7 月 24 日），读取于 2026 年 12 月 22 日。',
          '[IIMAGINE Desktop 源文件](https://github.com/iimagine-ai/desktop/tree/main) — ARCHITECTURE.md、engine/version.json、engine-manager.js、manifest-manager.js、main.js、storage.js、tts-service.js、model-registry-bundled.json、package.json 和 docs/user-guide/models.md，读取于 2026 年 12 月 22 日。',
          '[Local AI 页面](https://www.iimagine.ai/features/local-ai) — 开发方对桌面应用、本地 API 和模型推荐的说明，读取于 2026 年 10 月 24 日（2026 年 12 月 22 日为 HTTP 403）。',
          '[IIMAGINE 隐私政策](https://www.iimagine.ai/privacy) — 适用范围、第三方和 Desktop Companion 章节，最近更新于 2026 年 8 月，读取于 2026 年 10 月 24 日（2026 年 12 月 22 日为 HTTP 403）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Jan 评测](/zh/power-local-llm/jan-review) — 一款开源的离线桌面聊天应用。',
          '[GPT4All 评测](/zh/power-local-llm/gpt4all-review) — 以本地为先、支持文档对话的桌面应用。',
          '[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 带本地服务器的桌面模型运行器。',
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
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/iimagine-desktop-review-hero-ko.webp',
    title: 'IIMAGINE Desktop 리뷰: 오픈소스 로컬 AI 채팅 앱',
    seoTitle: 'IIMAGINE Desktop 리뷰: 오픈소스 로컬 AI 채팅',
    intro: 'IIMAGINE Desktop은 [IIMAGINE](https://www.iimagine.ai/open-source)이 macOS, Windows, Linux용으로 내놓은 무료 MIT 라이선스 데스크톱 채팅 앱입니다. 로컬 추론 엔진을 내장하고, README에 따르면 문서와 대화하며, 음성으로 읽어 주고, localhost에 OpenAI 호환 API를 제공하며, 클라우드 제공자는 선택 사항입니다. 최신 릴리스 0.1.2는 2026년 8월 31일에 공개되었고, 3개월 넘게 업데이트가 없습니다. 이 리뷰는 GitHub 저장소(릴리스 페이지와 소스 파일, 2026년 12월 22일에 읽은 내용)와 제작사 웹사이트 및 개인정보 처리방침(2026년 10월 24일에 읽은 내용)에 근거합니다. 제작사 사이트는 2026년 12월 22일 PromptQuorum의 자동 요청에 HTTP 403으로 응답했습니다. PromptQuorum은 앱을 직접 테스트하지 않았습니다.',
    metaDescription: 'IIMAGINE Desktop 리뷰: MIT 오픈소스 앱. README에 따르면 로컬 엔진, 문서 채팅, 음성, localhost API 제공. 0.1.2, 미검증.',
    twitterDescription: 'IIMAGINE Desktop 리뷰: 로컬 엔진을 내장한 무료 MIT 채팅 앱으로 클라우드 키는 선택이며 localhost API를 제공합니다. 출처가 확인한 것과 확인하지 못한 것을 정리했습니다.',
    audience: '터미널 없이 로컬 모델을 실행하는 무료 오픈소스 채팅 앱을 찾으며, 출처가 확인한 내용과 선택적 클라우드 부분, 아직 검증되지 않은 부분을 알고 싶은 데스크톱 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'IIMAGINE Desktop 리뷰',
    targetKeywords: [
      'iimagine desktop 리뷰',
      'iimagine desktop',
      '오픈소스 로컬 AI 데스크톱 앱',
      'localhost API가 있는 로컬 AI 채팅 앱',
      'MIT 라이선스 프라이빗 AI 데스크톱 앱',
      'iimagine 로컬 AI',
    ],
    current_models_mentioned: ['Gemma 4', 'Qwen 3', 'Kokoro'],
    current_hardware_mentioned: ['Apple Silicon', 'Windows 10', 'Ubuntu 20.04'],
    leadAnswerBlock: '**IIMAGINE Desktop 0.1.2(2026년 8월 31일 공개)는 내장 엔진으로 로컬 모델을 실행하는 오픈소스 데스크톱 채팅 앱이며, 클라우드 제공자는 선택 사항입니다.** GitHub에 이후 업데이트가 없어 유지보수가 중단되었을 수 있으며, 개인정보 설명은 테스트가 아니라 제작사 주장에 근거합니다.',
    quickAnswerTop: {
      ko: {
        question: 'IIMAGINE Desktop은 완전히 로컬에서 동작합니까?',
        answer: '제작사에 따르면 기본값은 그렇습니다. 모델은 내장 엔진으로 실행되고 로컬 모드에서는 데이터가 기기 밖으로 나가지 않습니다. 다만 하이브리드 도구이기도 해서, 대화별로 자신의 API 키로 클라우드 제공자로 전환하거나 선택형 웹 검색과 클라우드 음성을 쓰고 유료 프리미엄 플러그인을 설치할 수 있습니다.',
        bullets: [
          'README에 따르면 PDF, Word, CSV, Markdown 파일과 대화할 수 있지만, PromptQuorum이 읽은 소스 파일에서는 확인되지 않았습니다.',
          '음성 입력, 음성 채팅, Kokoro 모델을 이용한 로컬 음성 읽기를 지원합니다.',
          'MCP 클라이언트, 에이전트 러너, 스킬, 페르소나, 플러그인 시스템이 있고, localhost에 OpenAI 호환 엔드포인트를 제공합니다.',
          '버전 0.1.2는 2026년 8월 31일에 공개되었고, 2026년 12월 22일(113일 뒤) GitHub에서 더 새로운 내용은 보이지 않았으므로 유지보수가 중단되었을 수 있습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'IIMAGINE Desktop이란?', anchor: 'what-is-iimagine-desktop' },
      { label: '받는 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '제작사가 밝힌 기능', anchor: 'key-features' },
      { label: '로컬과 클라우드의 데이터 흐름', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: 'PromptQuorum이 확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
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
            text: 'IIMAGINE Desktop은 GGUF 모델을 내려받아 내 컴퓨터에서 실행하고 파일과 대화하는 오픈소스 Electron 앱이며, 클라우드 제공자는 선택 사항입니다.',
          },
          {
            type: 'plain-terms',
            text: '일반 앱처럼 설치하고 RAM에 맞는 모델을 추천받아 대화하면 됩니다. 제작사에 따르면 앱 자체에는 계정이 필요 없으며, 대화를 클라우드 제공자에게 보낼지는 대화마다 직접 정합니다.',
          },
        ],
        items: [
          '유지보수: 버전 0.1.2는 2026년 8월 31일에 공개되어 2026년 12월 22일 기준 113일 전입니다. GitHub에는 그 이후의 릴리스도 커밋도 없었고 3개월 기준을 넘었으므로 유지보수가 중단되었을 수 있습니다.',
          '성숙도: 0.x 계열이며, GitHub 릴리스 페이지에는 v0.1.1(2026년 7월 24일)과 v0.1.2(2026년 8월 31일)가 올라 있어 거친 부분이 있을 수 있습니다.',
          '엔진: 내장된 "iimagine-engine"은 저장소에 따르면 이름을 바꾼 llama.cpp 서버(빌드 b9524, 2026년 6월 5일)이며 Hugging Face의 GGUF 모델을 실행합니다.',
          '범위: 클라우드 제공자, 선택형 웹 검색, 클라우드 음성, 유료 프리미엄 플러그인은 로컬 기본값 밖에 있습니다.',
          '제작사: IIMAGINE이며, 이 리뷰에서 다루지 않는 별도의 클라우드 플랫폼도 판매합니다.',
        ],
        callouts: [
          { type: 'warning', text: '경고: IIMAGINE Desktop은 2026년 8월 31일(버전 0.1.2) 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다. 의존하기 전에 내 시스템에서 여전히 실행되는지 확인하십시오.' },
          {
            type: 'note',
            text: '이 리뷰는 GitHub 저장소(README, 릴리스 페이지, 소스 파일. 2026년 12월 22일에 읽은 내용)와 iimagine.ai 및 개인정보 처리방침(2026년 10월 24일에 읽은 내용)에 근거합니다. iimagine.ai는 2026년 12월 22일 PromptQuorum의 자동 요청에 HTTP 403으로 응답해 이 페이지들은 다시 읽지 못했습니다. PromptQuorum은 앱을 설치하거나 실행하거나 측정하지 않았으므로 속도와 답변 품질은 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-iimagine-desktop',
        title: 'IIMAGINE Desktop이란?',
        content: [
          '**IIMAGINE Desktop은 내 컴퓨터에서 오픈 모델과 대화하는 독립 실행형 데스크톱 앱으로, GitHub 저장소 iimagine-ai/desktop에 MIT 라이선스로 공개되어 있습니다.** Electron으로 만들었고, 제작사에 따르면 대화를 암호화된 SQLite 데이터베이스에 저장하며 계정 없이 작동합니다.',
          'IIMAGINE은 계정과 크레딧 요금제가 있는 별도의 클라우드 플랫폼도 운영합니다. 그것은 다른 제품이며, 이 리뷰는 데스크톱 앱만 다루고 제작사의 클라우드 옵션도 앱 자체가 제공하는 범위에서만 언급합니다.',
          '저장소의 ARCHITECTURE.md와 engine/version.json은 엔진을 이름을 바꾼 llama.cpp의 llama-server 실행 파일로 설명하며 빌드 b9524(2026년 6월 5일 릴리스)에 고정되어 있다고 밝힙니다. 모델을 고르거나 메시지를 보내면 시작됩니다(2026년 12월 22일에 읽은 내용).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**macOS, Windows, Linux용 일반 설치 파일을 내려받는 방식이며, 파일은 GitHub 릴리스 자산으로 호스팅되고 제작사의 다운로드 페이지에서 연결됩니다.**',
        ],
        columns: ['플랫폼', '받는 방법'],
        rows: [
          {
            '플랫폼': 'macOS',
            '받는 방법': '[Apple Silicon용 .dmg](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2-arm64.dmg), macOS 12 이상, 132 MB',
          },
          {
            '플랫폼': 'Windows',
            '받는 방법': '[64비트 설치 .exe](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop.Setup.0.1.2.exe), Windows 10 이상, 266 MB',
          },
          {
            '플랫폼': 'Linux',
            '받는 방법': '[.AppImage](https://github.com/iimagine-ai/desktop/releases/download/v0.1.2/IIMAGINE.Desktop-0.1.2.AppImage), Ubuntu 20.04 또는 동급, 139 MB',
          },
          {
            '플랫폼': '웹사이트',
            '받는 방법': '[iimagine.ai/open-source](https://www.iimagine.ai/open-source) 및 [다운로드 페이지](https://www.iimagine.ai/downloads)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 방법': '[iimagine.ai/privacy](https://www.iimagine.ai/privacy)',
          },
          {
            '플랫폼': '소스 코드',
            '받는 방법': '[github.com/iimagine-ai/desktop](https://github.com/iimagine-ai/desktop), MIT',
          },
        ],
        note: '리뷰한 버전은 0.1.2이며, 2026년 12월 22일 기준 GitHub 릴리스 페이지의 최신 릴리스입니다. 릴리스 파일로 확인되는 macOS 빌드는 Apple Silicon용(arm64 .dmg와 .zip)뿐이고, Linux AppImage는 0.1.2에서 처음 등장합니다. 제작사의 다운로드 페이지(2026년 10월 24일에 읽은 내용)는 macOS 빌드를 서명 및 공증을 마친 것으로, Windows 설치 파일은 코드 서명이 없는 것으로 설명하므로 SmartScreen 경고가 나타날 수 있습니다. PromptQuorum은 2026년 12월 22일 이 페이지를 다시 읽지 못했습니다(HTTP 403). 제작사에 따르면 앱은 무료이며 계정이 필요 없습니다. Node.js 18 이상으로 소스에서 빌드하는 것은 README의 개발자용 경로입니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: ['**출처에는 운영체제 최소 버전은 있지만 앱 자체의 RAM이나 디스크 요구 사항은 없으며, 필요한 사양은 내려받는 모델이 결정합니다.**'],
        columns: ['항목', '출처의 설명'],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'macOS 12 이상(Apple Silicon), Windows 10 이상(64비트), Ubuntu 20.04 또는 동급',
          },
          {
            '항목': '모델 선택',
            '출처의 설명': 'Model Advisor가 RAM과 GPU를 검사해 모델을 추천하며, README는 4, 8, 16, 32 GB 이상을 Gemma 4의 네 가지 크기에 대응시킵니다',
          },
          {
            '항목': '모델 목록',
            '출처의 설명': '내장 목록(model-registry-bundled.json)은 25개 항목입니다. 채팅 모델 17개는 Gemma 4, Qwen 3, Llama, Mistral, DeepSeek R1 Distill, Phi 4이고, 그 밖에 MOSS 음성 읽기 3개, 이미지 생성 3개, 임베딩 2개가 있습니다. 한 항목은 이름에 "Uncensored (Aggressive)"가 붙은 커뮤니티가 만든 Qwen 모델입니다',
          },
          {
            '항목': '모델 다운로드',
            '출처의 설명': 'GGUF 파일은 앱 내 Model Browser를 통해 Hugging Face에서 받으므로 첫 모델에는 인터넷이 필요합니다. 목록의 링크 대부분은 bartowski의 양자화 버전을 가리킵니다',
          },
          {
            '항목': 'GPU',
            '출처의 설명': 'GPU 오프로딩을 지원합니다(engine-manager.js는 기본으로 모든 레이어를 GPU에 올리도록 요청합니다). GPU가 필수라는 언급은 없습니다',
          },
          {
            '항목': '디스크 공간',
            '출처의 설명': '앱 자체에 대한 언급은 없고 모델마다 별도 다운로드입니다',
          },
          {
            '항목': '메모리',
            '출처의 설명': '사용자 가이드에 따르면 메모리에서 활성 상태인 모델은 한 번에 하나이며 기본적으로 2분간 사용하지 않으면 해제됩니다. 일반적인 모델 크기는 1.5~8 GB입니다',
          },
          {
            '항목': '컨텍스트 길이',
            '출처의 설명': 'engine-manager.js는 기본으로 4096 토큰을 쓰며, 설정에서 바꾸지 않는 한 이 값입니다',
          },
          {
            '항목': '음성 읽기',
            '출처의 설명': 'tts-service.js는 Python 가상 환경을 만들어 kokoro, soundfile, numpy를 pip로 설치하므로 로컬 음성 읽기에는 Python 3.10 이상이 필요합니다',
          },
        ],
        note: '모델 목록과 기본값은 저장소의 model-registry-bundled.json, engine-manager.js, tts-service.js, 사용자 가이드에서 읽었습니다(2026년 12월 22일에 읽은 내용). README는 외부 소프트웨어가 필요 없다고 밝히지만, 로컬 음성 읽기는 소스 코드에서 발견된 예외입니다. PromptQuorum은 앱을 실행하지 않았으므로 앱 내 카탈로그는 보지 못했습니다. 운영체제 최소 버전은 제작사의 다운로드 페이지(2026년 10월 24일에 읽은 내용)에서 가져왔으며 다시 읽지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '제작사가 밝힌 기능',
        content: ['**아래 항목은 모두 제작사의 웹사이트나 README에서 가져왔으며 테스트하지 않았습니다. PromptQuorum이 읽은 소스 파일에서 확인되지 않는 항목도 있습니다("PromptQuorum이 확인하지 못한 내용" 참조).**'],
        items: [
          '**채팅과 모델.** 내장 엔진 위에서 스트리밍 채팅, 대화 기록, 모델 전환을 제공하며, 엄선된 GGUF 카탈로그, 이어받기가 되는 다운로드, 하드웨어 기반 추천이 있습니다.',
          '**문서.** PDF, Word, CSV, Markdown 파일용 벡터 검색 지식 베이스와, 폴더를 색인하고 변경을 감시하는 Folder Connect가 있습니다.',
          '**음성.** 음성 입력, 음성 채팅 모드, Kokoro 모델을 이용한 로컬 음성 읽기를 지원하며, README에는 클라우드 음성 읽기도 언급되어 있습니다.',
          '**도구와 확장.** MCP 클라이언트, 도구 호출로 여러 단계 작업을 처리하는 에이전트 러너, Markdown 스킬, 페르소나, 프롬프트 관리자, 선택형 웹 검색, 훅 기반 플러그인 시스템이 있습니다.',
          '**로컬 API.** localhost의 OpenAI 호환 엔드포인트로, 제작사에 따르면 Cursor나 VS Code 같은 도구가 사용할 수 있습니다. 소스 코드에서는 내장 엔진의 서버이며 127.0.0.1에서 시작합니다.',
          '**저장.** README에 따르면 대화는 디스크의 SQLite에 SQLCipher(AES-256) 암호화로 저장됩니다. PromptQuorum이 읽은 소스 파일에서는 이 암호화를 찾지 못했습니다("PromptQuorum이 확인하지 못한 내용" 참조).',
        ],
        note: '프리미엄 플러그인(메모리, 고객 관리, 업종별 도구)은 제작사의 플러그인 마켓플레이스에서 따로 판매되며 구독이 필요합니다. 기본 앱에는 필요하지 않습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '로컬과 클라우드의 데이터 흐름',
        content: [
          '**제작사는 대화마다 고를 수 있는 세 가지 개인정보 보호 수준을 설명합니다. 내 컴퓨터의 로컬 모델, 내 자격 증명으로 쓰는 조직의 리전 클라우드(Azure, AWS, Google Cloud), 내 API 키로 쓰는 OpenAI, Anthropic, Google, OpenRouter 같은 외부 제공자입니다.** 데이터가 기기에 남는 것은 첫 번째뿐입니다. README는 각 메시지가 로컬에 머물렀는지 클라우드 제공자로 갔는지 표시된다고 덧붙입니다.',
          '사이트와 README는 앱이 텔레메트리를 수집하지 않고 계정도 필요 없으며 로컬 모델은 네트워크 호출을 하지 않는다고 밝힙니다. 저장소의 사용자 가이드도 모든 모델이 내 컴퓨터에서 로컬로 실행되므로 데이터가 컴퓨터 밖으로 나가지 않는다는 취지로 덧붙입니다. 모델 다운로드, 웹 검색, 클라우드 음성, 프리미엄 플러그인 마켓플레이스는 성격상 인터넷이 필요합니다. 개인정보 처리방침(2026년 8월 업데이트, 2026년 10월 24일에 읽은 내용)은 적용 범위에 "desktop applications"를 포함하지만, 설명하는 것은 웹 플랫폼과 향후의 "Desktop Companion"의 데이터 처리이며 IIMAGINE Desktop 0.1.2나 텔레메트리 없음 주장은 언급하지 않습니다.',
          'PromptQuorum은 2026년 12월 22일 공개 저장소의 소스 파일도 읽었습니다. engine-manager.js는 모델 서버를 --host 127.0.0.1로 시작하므로 루프백 주소에서만 수신합니다. manifest-manager.js는 앱을 시작할 때 raw.githubusercontent.com/iimagine-ai/model-registry에서 모델 목록을 가져오고, 실패하면 내장 목록으로 돌아갑니다. 이 주소는 2026년 12월 22일 HTTP 404를 반환했습니다. tts-service.js는 Kokoro 패키지를 pip로 설치합니다. main.js는 클라우드 채팅을 저장된 키로 OpenAI, Anthropic, Google, OpenRouter에 보냅니다. 키가 없고 토큰만 저장되어 있으면 요청은 app.iimagine.ai로 가지만, 같은 파일의 validateToken()은 항상 게스트 사용자를 반환하므로 이 경로가 0.1.2에서 쓸 수 있는지는 PromptQuorum이 판단하지 못했습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 선언과 PromptQuorum이 공개 소스 파일을 읽은 내용이며 감사 결과가 아닙니다. PromptQuorum은 앱을 실행하지 않았고 네트워크 트래픽도 점검하지 않았으므로, "텔레메트리 없음"과 "기기 밖으로 데이터가 나가지 않음"는 여기서 검증되지 않은 것으로 봅니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**개인정보를 중시하는 데스크톱 사용자**: 설치 파일을 받아 로컬 모델을 고르고 터미널 없이 자신의 문서와 대화하고 싶은 분.',
          '**개발자**: OpenAI 호환 localhost 엔드포인트와 읽을 수 있는 MIT 라이선스 코드베이스를 원하는 분.',
          '**승인된 클라우드 모델도 쓰는 팀**: 로컬과 자사 클라우드 자격 증명 사이를 하나의 앱에서 전환하고 싶은 팀.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum이 확인하지 못한 내용',
        items: [
          '**실제 동작.** PromptQuorum은 앱을 실행하지 않았으므로 속도, 안정성, 답변 품질, 문서 채팅의 정확도는 평가하지 않습니다.',
          '**유지보수.** 2026년 12월 22일 GitHub 저장소에는 2026년 8월 31일(113일 전) 이후의 릴리스도 커밋도 없었습니다. 개발이 비공개로 또는 다른 곳에서 이어지는지는 PromptQuorum이 판단하지 못했습니다.',
          '**개인정보 주장.** "텔레메트리 없음"과 "로컬 모델에서는 완전히 오프라인으로 작동"은 README의 설명입니다(웹사이트의 문구는 다시 읽지 않았습니다). 정책에는 이 릴리스를 다루는 데스크톱 전용 항목이 없고 트래픽도 점검하지 않았습니다. 소스 코드에는 시작 시 모델 목록 요청, 음성 읽기를 위한 선택적 pip 설치, 선택적 클라우드 경로가 있습니다("로컬과 클라우드의 데이터 흐름" 참조).',
          '**암호화된 저장.** README와 ARCHITECTURE.md는 운영체제 키체인의 키를 쓰는 SQLCipher 기반 AES-256이라고 밝힙니다. storage.js는 better-sqlite3로 new Database(dbPath) 형태로 데이터베이스를 열며 키나 암호 설정이 없습니다. package.json에는 SQLCipher 패키지가 없고, 의존성 keytar를 호출하는 코드도 JavaScript 파일에서 찾지 못했습니다. 따라서 암호화 주장은 확인되지 않았습니다.',
          '**문서와 이미지.** README는 지식 베이스와 Folder Connect, 그리고 kb-storage.js와 folder-connect.js 파일을 언급하지만, 읽은 저장소 트리에는 둘 다 없습니다. 반면 main.js에는 PDF(최대 20 MB), Word, 텍스트, 이미지(최대 10 MB) 파일을 첨부하는 코드가 있습니다. ARCHITECTURE.md가 언급하는 Stable Diffusion 엔진 파일도 없고, 모델 목록에는 이미지 생성 항목이 3개 있습니다. 저장소의 커밋 기록에 따르면 kb-storage.js, folder-connect.js, assistant-storage.js는 2026년 8월 19일자 커밋에서 삭제되었으며(2026년 12월 22일에 읽은 내용), README와 ARCHITECTURE.md는 오래되었을 수 있습니다. 두 기능이 0.1.2에서 동작하는지는 확인되지 않았습니다.',
          '**로컬 API.** ARCHITECTURE.md에 따르면 엔진은 동적 localhost 포트에서 OpenAI 호환 API를 제공합니다. 코드의 기본 포트는 8847이고 시작 인자에 API 키 옵션은 없습니다. 제작사의 설명대로 앱이 이 엔드포인트를 다른 도구에 열어 주는지, 루프백 주소 외에 무엇이 보호하는지는 확인되지 않았습니다.',
          '**성숙도.** 저장소는 2026년 7월 11일에 만들어졌고 릴리스는 두 번입니다. 2026년 12월 22일 GitHub API는 포크와 열린 이슈가 모두 0이라고 응답했으므로 커뮤니티 이력이 거의 없습니다.',
          '**제작사 웹사이트.** iimagine.ai는 2026년 12월 22일 PromptQuorum의 자동 요청에 HTTP 403으로 응답했습니다. 다운로드 페이지, 기능 페이지, 개인정보 처리방침의 내용은 2026년 10월 24일에 읽은 것이며 다시 읽지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0 변형',
            '주요 차이': '자체 모델 허브, MCP 지원, 선택형 클라우드 연결을 갖춘 오픈소스 데스크톱 채팅 앱',
          },
          {
            '앱': '[GPT4All](/ko/power-local-llm/gpt4all-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'LocalDocs로 파일과 대화하는 로컬 중심 데스크톱 앱',
          },
          {
            '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / 클로즈드 소스',
            '주요 차이': '로컬 서버를 갖춘 세련된 모델 실행기로, 앱 자체는 오픈소스가 아닙니다',
          },
        ],
        note: '선택하기 전에 각 앱의 현재 가격, 라이선스, 플랫폼을 해당 앱의 페이지에서 확인하십시오. 이 표는 출발점일 뿐 순위가 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'IIMAGINE 계정이 필요합니까?',
            a: '제작사에 따르면 필요 없으며 데스크톱 앱은 계정 없이 작동합니다. 계정이나 구독이 등장하는 곳은 프리미엄 플러그인과 회사의 별도 클라우드 플랫폼입니다.',
          },
          {
            q: '인텔 Mac에서 실행됩니까?',
            a: '릴리스 파일에 따르면 실행되지 않는 것으로 보입니다. GitHub의 v0.1.2 릴리스에서 macOS 빌드는 arm64(.dmg와 .zip)뿐이고, 제작사의 다운로드 페이지(2026년 10월 24일에 읽은 내용)도 Apple Silicon(M1~M4)만 표기합니다. Windows와 Linux 빌드는 64비트입니다.',
          },
          {
            q: 'Windows에서 보안 경고가 나오는 이유는 무엇입니까?',
            a: '제작사의 다운로드 페이지(2026년 10월 24일에 읽은 내용)는 Windows 설치 파일에 아직 코드 서명이 없다고 밝힙니다. 그래서 SmartScreen 경고가 나타날 수 있으며 "추가 정보"와 "실행"을 눌러 진행해야 합니다.',
          },
          {
            q: '다른 앱이 이 앱의 모델을 쓸 수 있습니까?',
            a: '제작사는 Cursor나 VS Code 같은 도구가 연결할 수 있는 OpenAI 호환 API를 localhost에서 제공한다고 합니다. 소스 코드에서 내장 엔진은 --host 127.0.0.1로 시작하며 ARCHITECTURE.md에 따르면 /v1/chat/completions, /v1/embeddings, /health를 제공합니다. 시작 인자에 API 키 옵션은 없고, 이 엔드포인트가 다른 도구가 쓰도록 만든 것인지는 PromptQuorum이 확인하지 않았습니다.',
          },
          {
            q: 'IIMAGINE Desktop은 아직 업데이트되고 있습니까?',
            a: '버전 0.1.2는 2026년 8월 31일에 공개되었습니다. 2026년 12월 22일(113일 뒤) GitHub 저장소에는 더 새로운 릴리스도 커밋도 없었습니다. PromptQuorum이 유지보수가 중단되었을 수 있다고 표시하는 3개월 기준을 넘은 것입니다. 읽은 출처에서 프로젝트가 보관되었거나 종료되었다는 설명은 찾지 못했습니다.',
          },
          {
            q: '앱에는 메모리가 얼마나 필요합니까?',
            a: '출처에는 앱 자체의 최소 요구 사항이 없습니다. README는 RAM 4, 8, 16, 32 GB 이상을 Gemma 4의 네 가지 크기에 대응시키고, 사용자 가이드는 운영체제와 다른 프로그램도 메모리를 쓰므로 16 GB가 필요한 모델은 16 GB 컴퓨터에 들어가지 않는다고 경고합니다. 한 번에 모델 하나만 로드되며 기본적으로 2분간 사용하지 않으면 해제됩니다.',
          },
          {
            q: '앱이 스스로 업데이트됩니까?',
            a: 'PromptQuorum은 2026년 12월 22일 main.js와 package.json에서 자동 업데이트 코드를 찾지 못했고, ARCHITECTURE.md는 엔진 업데이트가 앱 업데이트와 함께만 제공된다고 밝힙니다. 제작사가 새 버전을 어떻게 배포하는지는 읽은 출처에 없으므로 GitHub의 릴리스 페이지를 확인하십시오.',
          },
          {
            q: '한국어나 영어 외의 다른 언어로도 쓸 수 있습니까?',
            a: 'PromptQuorum은 2026년 12월 22일 저장소에서 번역 파일을 찾지 못했고 README에도 화면 언어에 관한 언급이 없으므로, 화면은 영어일 것으로 예상하십시오. 한국어나 다른 언어의 답변 품질은 모델에 따라 다릅니다. 내장 목록은 Qwen 3 8B를 "multilingual support"로 설명하지만 PromptQuorum은 이를 테스트하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'IIMAGINE Desktop은 일반 소프트웨어처럼 설치되고, 로컬 모델을 실행하며, 파일과 대화하고, localhost API를 제공하면서 클라우드 제공자는 선택 사항으로 남겨 둔 오픈소스 데스크톱 채팅 앱이라는 점에서 유망해 보입니다. 반면 2026년 8월 31일 이후 저장소에 업데이트가 없어 유지보수가 중단되었을 수 있는 초기 0.x 릴리스이고, 공개된 이력이 없으며, Mac 빌드는 Apple Silicon 전용이고, 제작사에 따르면 Windows 설치 파일은 서명되지 않았으며, 개인정보와 암호화 주장은 PromptQuorum이 소스 코드에서 확인하지 못했습니다. 무료이고 읽을 수 있는 MIT 코드를 시험해 보며 유지보수 위험을 받아들이고 최신 릴리스가 내 시스템에서 여전히 실행되는지 확인할 수 있는 데스크톱 사용자에게 적합합니다. 민감한 데이터를 다루는 분은 예를 들어 로컬 전용 모드에서 네트워크를 모니터링하는 등으로 아무것도 기기 밖으로 나가지 않는지 직접 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[iimagine.ai의 IIMAGINE Desktop](https://www.iimagine.ai/open-source) — 기능 목록, 기술 스택, 개인정보 보호 수준, 플랫폼. 2026년 10월 24일에 읽은 내용이며, 사이트는 2026년 12월 22일 PromptQuorum의 자동 요청에 HTTP 403으로 응답했습니다.',
          '[IIMAGINE Desktop 다운로드](https://www.iimagine.ai/downloads) — 버전 0.1.2, 플랫폼별 요구 사항, 설치 안내. 2026년 10월 24일에 읽은 내용(2026년 12월 22일은 HTTP 403).',
          '[GitHub의 IIMAGINE Desktop](https://github.com/iimagine-ai/desktop) — README, MIT 라이선스, 저장소 정보, 릴리스 페이지(v0.1.2는 2026년 8월 31일, v0.1.1은 2026년 7월 24일 공개). 2026년 12월 22일에 읽은 내용.',
          '[IIMAGINE Desktop 소스 파일](https://github.com/iimagine-ai/desktop/tree/main) — ARCHITECTURE.md, engine/version.json, engine-manager.js, manifest-manager.js, main.js, storage.js, tts-service.js, model-registry-bundled.json, package.json, docs/user-guide/models.md. 2026년 12월 22일에 읽은 내용.',
          '[Local AI 페이지](https://www.iimagine.ai/features/local-ai) — 제작사의 데스크톱 앱, 로컬 API, 모델 추천 설명. 2026년 10월 24일에 읽은 내용(2026년 12월 22일은 HTTP 403).',
          '[IIMAGINE 개인정보 처리방침](https://www.iimagine.ai/privacy) — 적용 범위, 제3자, Desktop Companion 항목. 최종 업데이트 2026년 8월, 2026년 10월 24일에 읽은 내용(2026년 12월 22일은 HTTP 403).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Jan 리뷰](/ko/power-local-llm/jan-review) — 오프라인으로 쓰는 오픈소스 데스크톱 채팅 앱.',
          '[GPT4All 리뷰](/ko/power-local-llm/gpt4all-review) — 문서 채팅을 갖춘 로컬 중심 데스크톱 앱.',
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 로컬 서버를 갖춘 데스크톱 모델 실행기.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
