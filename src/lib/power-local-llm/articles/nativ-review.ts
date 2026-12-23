// Nativ Review: Free Open-Source Local AI App for Mac with MLX
// Slug: nativ-review
// Companion to: lm-studio-review, jan-review, omlx-review, osaurus-ai-review
// Sources (read 2026-11-18 and again 2026-12-23, no hands-on testing): maker website (home page, FAQ, privacy policy, terms of use), GitHub repository Neywa-Labs/nativ
// (API metadata, README, repository documentation, project.yml, commits, releases v0.4.3-v1.1.0 with release notes), the mlx-vlm README and the Homebrew cask entry for nativ.
// The request came from the site owner, not from the maker.
// Last upstream update 2026-12-16 (release v1.1.0, GitHub Releases; the last app-source commit on main is 2026-11-16) => no stale warning.
// Theme: 'Easiest Desktop Apps' (canonical, as jan-review and lm-studio-review).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nativ-review-hero-en.webp',
    title: 'Nativ Review: Free Open-Source Local AI App for Mac with MLX',
    seoTitle: 'Nativ Review: Free Open-Source Local AI App for Mac',
    intro:
      'Nativ is a free Mac app from Neywa Labs that runs open AI models on Apple Silicon through a bundled MLX server. It offers chat with image input, image generation, dictation and meeting notes, and a local OpenAI- and Anthropic-compatible API that coding agents can use. Version 1.0 added optional sign-in for an early-access iPhone feature. This review is based on the maker\'s website, its privacy policy and terms, the GitHub repository and its release notes, read on 23 December 2026. PromptQuorum has not tested the app hands-on.',
    metaDescription:
      'Per the maker, Nativ is a free Mac app that runs open AI models on Apple Silicon with MLX: chat, images, dictation and a local API for coding agents.',
    twitterDescription:
      'Nativ runs open models on your Mac with MLX: chat, image generation, dictation and a local API for coding agents. Free, MIT, Apple Silicon only. Per the maker.',
    audience:
      'Mac users with Apple Silicon who want a free, open-source local AI app, developers who point coding agents at a local model, and anyone weighing a young open-source project',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Nativ review',
    targetKeywords: [
      'Nativ review',
      'local AI app for Mac',
      'MLX app Apple Silicon',
      'Nativ Neywa Labs',
      'LM Studio alternative Mac',
      'Nativ install',
      'what is Nativ',
      'Nativ MLX',
      'Nativ Pro',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Nativ is a free Mac app from Neywa Labs that runs open AI models on Apple Silicon through a bundled MLX server and adds chat, images, dictation and a local API for coding agents, per the maker; PromptQuorum has not tested it.**',
    quickAnswerTop: {
      en: {
        question: 'What is Nativ and who is it for?',
        answer:
          'Nativ is a native macOS app that bundles an mlx-vlm server, a model library, chat, an image tab, dictation and a local API. It suits Apple Silicon owners who want local AI without an account and developers who want to connect Claude Code, Codex or an editor to a model on their own Mac.',
        bullets: [
          'Free and MIT-licensed; Mac only, Apple Silicon (M1 or later), macOS 26 or newer.',
          'Chat with image input, image generation and editing, speech models, meeting notes and dictation, all on the Mac per the maker.',
          'Local server with OpenAI- and Anthropic-compatible endpoints; set-up helpers for named coding agents and editors.',
          'Models come from Hugging Face in MLX format; the app warns when a model may not fit your memory.',
          'Version 1.0 (2 December 2026) added optional sign-in for Nativ Connect, an early-access iPhone feature; the privacy policy (27 November 2026) says content sent through that relay is not end-to-end encrypted.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Overview', anchor: 'overview' },
      { label: 'How to Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'Features', anchor: 'features' },
      { label: 'Privacy and Data Flow', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What Remains Unverified', anchor: 'who-should-not-use' },
      { label: 'Alternatives', anchor: 'alternatives' },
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
            text: 'Nativ is a free, open-source Mac app that runs open AI models on Apple Silicon and adds chat, images, dictation and a local API for coding tools.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a ChatGPT-style app that runs on your own Mac instead of a company\'s servers. You pick a model, it downloads once, and after that chatting, dictating and generating images work without an internet connection, according to the maker.',
          },
        ],
        items: [
          'Free, with no account or subscription needed for the Mac app, per the maker; the terms say that if paid plans such as Nativ Pro are offered, their terms will be shown before purchase. PromptQuorum found no Nativ Pro plan or price on the home page or in the FAQ on 23 December 2026.',
          'Runs only on Macs with Apple Silicon (M1 or later) and macOS 26 or newer; MLX does not run on Intel Macs.',
          'Features: chat with image input, image generation and editing, speech models, dictation in any app, meeting notes, scheduled prompts and MCP servers with per-tool consent.',
          'Version 1.0 and later add early-access Nativ Connect (use the Mac\'s models from an iPhone, optional sign-in) and Nativ Distributed (split a model across Thunderbolt-linked Macs), per the release notes.',
          'A local server on port 8080 offers OpenAI- and Anthropic-compatible endpoints, and the app sets up coding agents such as Claude Code, Codex, OpenCode, Aider and Goose to use it.',
          'PromptQuorum has not tested the app. The privacy policy (27 November 2026) says content sent through the Nativ Connect relay in Frankfurt is encrypted in transit but not end-to-end encrypted, and that diagnostic events include the model name; the repository\'s version file still shows 0.4.8 while the release page lists 1.x builds.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The privacy policy says Neywa Labs does not store or use your chats, prompts, files or outputs, and that diagnostic data is collected only with your consent, which the Mac app asks for at first launch. The app still goes online to download models from Hugging Face and to check for updates.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Overview',
        content: [
          '**Nativ is a SwiftUI Mac app that wraps a bundled mlx-vlm server and the MLX runtime, so open models run on Apple Silicon without a separate server to set up.**',
          'The project is developed at [github.com/Neywa-Labs/nativ](https://github.com/Neywa-Labs/nativ) by [Neywa Labs](https://neywalabs.ai), a company the terms of use name as Neywa Labs sp. z o.o. in Kraków, Poland. The maker describes itself as the team behind the open-source libraries mlx-vlm and mlx-audio, and the mlx-vlm README calls Neywa Labs the local AI company behind Nativ. The repository was created in July 2026. GitHub lists release v1.1.0 on 16 December 2026, v1.0.0 on 2 December 2026 and v0.4.8 on 23 November 2026, so releases are active and no stale-project warning applies. The v1.1.0 release notes say Nativ now ships MLX-VLM 0.8.5.',
          'According to the README, which still describes the 0.4 feature set, the app combines a chat window, a model library, an Images tab, an audio extension for dictation and meeting notes, a developer page with the local API, analytics, a system monitor and menu-bar controls. It also lets you open documents, code and web pages in a work pane beside the chat.',
          'On 23 December 2026 the repository\'s project.yml still listed version 0.4.8 and the last change to the app source was dated 16 November 2026; later commits on main only update download and star-history data. The release page lists v1.0.0 to v1.1.0, and the FAQ says the source is public on GitHub under the MIT licence. PromptQuorum did not check whether the source of the 1.x builds is published.',
          'These descriptions are maker statements. PromptQuorum has not run the app and has not checked speed, answer quality, image quality or dictation accuracy.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'How to Get It',
        content: [
          '**You install Nativ like any Mac app: download the DMG and drag it to Applications, or use Homebrew.**',
          'The latest release page that lists a download is v1.0.2 (Nativ-1.0.2.dmg, 7 December 2026); v1.1.0 (16 December 2026) lists no files. The website and the Homebrew cask list version 1.0.2. The README gives a Homebrew command, and after installation the app updates itself through Sparkle, according to the README. The FAQ says every release is signed and notarized by Apple and that Nativ is not on the Mac App Store.',
        ],
        columns: ['Route', 'How to get it'],
        rows: [
          { 'Route': '[DMG](https://github.com/Neywa-Labs/nativ/releases/latest)', 'How to get it': 'Download, drag Nativ to Applications' },
          { 'Route': '[Website](https://runnativ.ai)', 'How to get it': 'Download for macOS button' },
          { 'Route': 'Homebrew', 'How to get it': 'brew install --cask nativ' },
          { 'Route': '[Source](https://github.com/Neywa-Labs/nativ)', 'How to get it': 'make xcode-generate, make xcode-run (Xcode needed)' },
        ],
        note: 'On first launch the README lists optional steps: pick or download a model, set a server API key, and grant microphone, accessibility and screen-recording permissions now or later. PromptQuorum did not run the installer, scan the download or check the notarization.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        content: [
          '**Nativ needs a Mac with Apple Silicon (M1 or later), macOS 26 or newer and enough unified memory for the model you choose.**',
          'The list comes from the README and the FAQ, which says MLX does not run on Intel Macs. No app-level memory floor is published. The website says small models run on 8 GB and 16 GB or more handles mid-size models, and the FAQ says a model needs about as much memory as its file size plus some extra for long conversations. The home page features models of 3.20 GB, 10.28 GB and 19.38 GB, and the model library shows fit warnings for your Mac. PromptQuorum did not measure memory use or speed.',
        ],
        columns: ['Item', 'Stated figure'],
        rows: [
          { 'Item': 'Chip', 'Stated figure': 'Apple Silicon (M1 or later)' },
          { 'Item': 'Operating system', 'Stated figure': 'macOS 26 or newer' },
          { 'Item': 'Memory', 'Stated figure': 'Enough unified memory for the model' },
          { 'Item': 'Memory guide', 'Stated figure': 'About the model file size, plus extra' },
          { 'Item': 'Internet', 'Stated figure': 'Only for model downloads and updates' },
          { 'Item': 'Hugging Face token', 'Stated figure': 'Optional, for gated models' },
          { 'Item': 'Building from source', 'Stated figure': 'Xcode, xcodegen, Python 3' },
        ],
        note: 'The README says model downloads and first-time build dependencies still need network access. Optional permissions (microphone, accessibility, screen recording) switch on dictation, meeting capture and screenshots, and the FAQ says you can skip any of them.',
      },
      features: {
        id: 'features',
        title: 'Features',
        content: [
          '**Nativ\'s core is a local chat app and model manager, with images, audio, a local API and agent integrations around it.** All items below are maker claims from the README, the repository documentation, the FAQ and the release notes.',
        ],
        items: [
          'Chat and vision: streaming conversations, image attachments, reasoning output, response metrics and persistent chat history, with several independent windows sharing one server.',
          'Images: a dedicated tab that generates and edits images with compatible MLX image models.',
          'Model library: browse and download compatible Hugging Face models with memory-fit warnings, move the cache to an external APFS drive, and preload language, image, speech and embedding models together.',
          'Local API: OpenAI-compatible chat, responses, image, audio, embeddings and model endpoints plus Anthropic Messages endpoints on 127.0.0.1:8080 by default, with an optional API key for management routes.',
          'Coding-tool integrations: set-up for Codex, Claude Code, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code and OpenClaw, and for VS Code, Cursor, Zed, JetBrains, Cline and Continue.',
          'Audio extension: dictation in any app (optionally started by saying "hey nativ"), transcript history, meeting notes with a transcript and summary, on-demand meeting recording and, per the 1.1.0 release notes, live dictation and live meeting captions; export to PDF, DOCX or TXT; raw dictation audio is deleted after five minutes.',
          'MCP servers with per-tool consent, scheduled prompts with task kits, an artifacts library with semantic search, a system monitor and advanced inference controls such as KV-cache quantization and speculative decoding.',
          'Project chats: chats can read and search files in an authorised project folder, with a shared work pane for documents, code and websites and, per the repository documentation, an optional separate Git worktree for each chat.',
          'Version 1.x: the release notes list Nativ Connect (early access, uses your Mac\'s models from an iPhone, optional sign-in), Nativ Distributed (early access, splits a model across Thunderbolt-linked Macs), browsing with an access level you choose, and chat search over saved documents and recordings.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Data Flow',
        content: [
          '**According to the maker, your chats, prompts, files and outputs stay on your Mac; the app goes online to download models and check for updates, diagnostic data is opt-in, and content you route through Nativ Connect or outside-service tools leaves the Mac.**',
          'According to the privacy policy (last updated 27 November 2026), models run on your own devices, and Neywa Labs does not store your content, does not use it, does not use it to train AI models and does not sell personal information. Diagnostic data may be collected only with consent, which the Mac app asks for at first launch. The policy lists app, macOS and hardware information, performance figures, error logs configured to exclude content, and usage events that include the name of the model that produced each reply, and it says none of this captures the content of any session.',
          'The FAQ adds that models are downloaded straight from Hugging Face and that update checks reach Neywa Labs or its update provider, which may see request details such as an IP address and app version. The policy also names Firebase Remote Config, a Google service, for app configuration (the request includes your Nativ Connect account identifier if you are signed in, but no content), and says that when a model uses a tool that fetches live information, the app sends the request directly to the service, which receives the item being looked up and your IP address. The website uses PostHog analytics and, per the policy, sets an identifier only if you accept the cookie banner.',
          'Nativ Connect (early access) is the exception to the on-device rule: the policy says prompts, attachments and replies travel between your iPhone and your Mac through a relay server hosted with Amazon Web Services in Frankfurt, encrypted in transit but not end-to-end encrypted, handled briefly in memory and not retained (the policy\'s retention table lists Nativ Connect connection logs for 365 days); if you do not use the relay, no content passes through Nativ Connect.',
          'The policy also covers registration, licence keys and purchases for people who create an account or buy a licence, and the terms say paid plans such as Nativ Pro might be offered later. The repository is public and MIT-licensed, so the data flow can in principle be inspected; PromptQuorum has not done so, and the repository\'s version file still shows 0.4.8.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        content: [
          '**Nativ fits Apple Silicon owners who want a free, open-source local AI app without an account.**',
        ],
        items: [
          'Mac users who want chat, image generation and dictation in one app that runs models on their own machine.',
          'Developers who want Claude Code, Codex, Aider or an editor to use a local model through OpenAI- or Anthropic-compatible endpoints.',
          'People who want to browse and download MLX models from Hugging Face with memory-fit warnings.',
          'Readers who prefer a project with a public repository and an MIT licence; compare the repository\'s version file with the build you install.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What Remains Unverified',
        content: [
          '**Nativ is a poor fit in some situations, and several details remain unverified.**',
        ],
        items: [
          'Not a fit: Windows, Linux or Intel Mac users. The app runs only on Apple Silicon with macOS 26 or newer.',
          'Not a fit: people who need a long track record. The repository was created in July 2026, and the release page lists 1.x builds only since 2 December 2026.',
          'Unverified: speed, memory use, answer quality, image quality and dictation accuracy. PromptQuorum has not run the app.',
          'Unverified: that nothing leaves the Mac beyond model downloads and update checks. The claim is the maker\'s; the policy itself lists optional diagnostic events with model names, Firebase Remote Config, outside-service tools and the Nativ Connect relay. PromptQuorum did not audit the code or inspect network traffic.',
          'Unverified: what "Nativ Pro" would include and whether paid plans will exist. PromptQuorum found no such plan or price on the website on 23 December 2026.',
          'Unverified: the maker\'s statement that it is the team behind mlx-vlm and mlx-audio (the mlx-vlm README describes Neywa Labs as the local AI company behind Nativ), the number of models that run in the app, and user numbers. The independent coverage PromptQuorum read on 23 December 2026 is a blog post by Simon Willison (21 July 2026), who wrote that the app picked up MLX models already in his Hugging Face cache; PromptQuorum found no longer hands-on review.',
          'Unverified: whether the DMG is notarized (the FAQ says every release is), whether the source of the 1.x builds is published in the repository, and what minimum memory a given model needs on your Mac.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Nativ vs Alternatives',
        itemHeadings: true,
        content: [
          '**Nativ competes with other local desktop apps and Mac inference tools; PromptQuorum has not compared it with them hands-on.** The tools below are in the directory and are described from the reviews on this site.',
        ],
        columns: ['Tool', 'Noted in sources'],
        rows: [
          { 'Tool': 'Nativ', 'Noted in sources': 'MIT; Mac only; free; bundled MLX server' },
          { 'Tool': '[LM Studio](/power-local-llm/lm-studio-review)', 'Noted in sources': 'Proprietary, free; Mac/Windows/Linux; model browser' },
          { 'Tool': '[Jan](/power-local-llm/jan-review)', 'Noted in sources': 'Apache 2.0; Mac/Windows/Linux; free; offline chat' },
          { 'Tool': '[oMLX](/power-local-llm/omlx-review)', 'Noted in sources': 'Apache-2.0; Mac; MLX inference server and CLI' },
          { 'Tool': '[Osaurus](/power-local-llm/osaurus-ai-review)', 'Noted in sources': 'MIT (Mac app); Mac/Windows; free; Swift on Mac' },
          { 'Tool': '[Ollama](/power-local-llm/ollama-review)', 'Noted in sources': 'MIT; Mac/Windows/Linux; free; CLI and API server' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Is Nativ free?',
            a: 'Yes, per the maker. The website says there are no accounts to create and no credits to buy, and the FAQ describes the app as free, with no subscription, and open source under the MIT licence. The terms say that if paid plans such as Nativ Pro are offered, their price, billing and cancellation terms will be shown before you buy.',
          },
          {
            q: 'Which Macs does Nativ run on?',
            a: 'Macs with Apple Silicon (M1 or later) running macOS 26 or newer. The FAQ explains that Nativ uses the MLX framework, which does not run on Intel Macs, so Intel Macs, Windows and Linux are not supported. PromptQuorum has not tested it on any Mac.',
          },
          {
            q: 'Can I use Nativ with Claude Code or Codex?',
            a: 'Yes, per the maker. Nativ serves the loaded model through OpenAI- and Anthropic-compatible endpoints, and its Integrations page sets up Claude Code, Codex, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code and OpenClaw, plus editors such as VS Code, Cursor, Zed and JetBrains. PromptQuorum has not tested the set-up.',
          },
          {
            q: 'How do I install Nativ?',
            a: 'Download the DMG from the website or the GitHub releases page and drag Nativ to Applications, or run brew install --cask nativ. The latest release that lists a DMG is v1.0.2; the app then updates itself through Sparkle. PromptQuorum did not run the installation.',
          },
          {
            q: 'Does Nativ send my chats anywhere?',
            a: 'Not by default, per the maker: chats, prompts, files and answers stay on your Mac. The app goes online to download models from Hugging Face and to check for updates, and diagnostic data, which includes the model name for each reply but no content, is sent only if you consent at first launch. If you use the early-access Nativ Connect to chat from an iPhone, the policy says content passes through a relay that is not end-to-end encrypted. PromptQuorum has not inspected network traffic.',
          },
          {
            q: 'What can Nativ do besides chat?',
            a: 'According to the maker, it has an Images tab that generates and edits images with compatible MLX image models, an audio extension for dictation in any app and meeting notes with a transcript and summary, and support for speech models. PromptQuorum has not tested any of them.',
          },
          {
            q: 'Where do Nativ models come from?',
            a: 'From Hugging Face, through the in-app model library, which shows memory-fit warnings for your Mac, according to the README. The FAQ describes open models in MLX format; the repository documentation excludes optional GGUF files from its download sizes, and PromptQuorum found no statement that Nativ runs GGUF models. A Hugging Face token is optional and only needed for gated models. The terms say each model has its own licence and you are responsible for following it.',
          },
          {
            q: 'Does Nativ work offline?',
            a: 'According to the maker, chatting, dictating and generating images work without an internet connection once a model is downloaded. Model downloads, first-time build dependencies and update checks still need the network. PromptQuorum has not tested offline use.',
          },
          {
            q: 'What does the Nativ local API offer?',
            a: 'According to the README, OpenAI-compatible chat, responses, image, audio, embeddings and model endpoints plus Anthropic Messages endpoints, served on 127.0.0.1:8080 by default, with an optional API key for management routes. PromptQuorum has not tested the API.',
          },
          {
            q: 'Does Nativ support MCP servers?',
            a: 'Yes, per the maker: you can connect MCP servers and expose their tools to chat, with per-tool consent. The README also lists scheduled prompts with task kits. PromptQuorum has not tested the MCP support.',
          },
          {
            q: 'Who makes Nativ, and how mature is it?',
            a: 'The terms of use name the provider as Neywa Labs sp. z o.o. in Kraków, Poland, under Polish law. The repository was created in July 2026 and the release page lists v1.1.0 on 16 December 2026, so expect change. Check the releases page for the latest version before you rely on it.',
          },
          {
            q: 'How does Nativ handle dictation audio and permissions?',
            a: 'According to the README, raw dictation audio is deleted after five minutes, and transcripts can be exported to PDF, DOCX or TXT. Microphone, accessibility and screen-recording permissions are optional, and the FAQ says you can skip any of them. PromptQuorum has not checked this.',
          },
          {
            q: 'Is Nativ safe to install?',
            a: 'The FAQ says every release is signed by the team and notarized by Apple, that Nativ is not on the Mac App Store and that the source is public on GitHub under the MIT licence. PromptQuorum did not check the notarization, scan the download or audit the code, and the repository\'s version file still shows 0.4.8 while the release page lists 1.x builds.',
          },
          {
            q: 'Is there a Nativ Pro (Nativpro)?',
            a: 'The terms of use (last updated 17 September 2026) say the services are currently free and that if paid plans such as Nativ Pro are offered, their terms will be shown before purchase. PromptQuorum found no Nativ Pro plan or price on the home page or in the FAQ on 23 December 2026.',
          },
          {
            q: 'How much memory does Nativ need?',
            a: 'No app-level minimum is published. The website says small models run on 8 GB and 16 GB or more handles mid-size models, and the FAQ says a model needs about as much memory as its file size plus some extra for long conversations, so pick one well under your Mac\'s total memory. The home page features models of 3.20 GB, 10.28 GB and 19.38 GB. PromptQuorum has not measured memory use.',
          },
          {
            q: 'What is Nativ Connect?',
            a: 'According to the 1.0.0 release notes, Nativ Connect (early access) lets you use your Mac\'s models from an iPhone, and chats you start on the iPhone run on the Mac; sign-in through your default browser is optional and needed only for it. The privacy policy says content travels between the devices through a relay hosted with Amazon Web Services in Frankfurt, encrypted in transit but not end-to-end encrypted, and not retained; the policy\'s retention table lists connection logs for 365 days. PromptQuorum has not tested it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**Nativ is worth a look if you own an Apple Silicon Mac and want a free, open-source local AI app that bundles chat, images, dictation and a local API for coding agents.**',
          'On paper it covers a lot: a bundled MLX server, a Hugging Face model library with fit warnings, OpenAI- and Anthropic-compatible endpoints, set-up for ten coding agents and six editors, an audio extension with dictation and meeting notes, project chats and MCP support, plus early-access iPhone and multi-Mac features since version 1.0, with v1.1.0 released on 16 December 2026.',
          'The trade-offs are real. It runs only on Apple Silicon with macOS 26 or newer, it is a young project, the privacy policy describes a Nativ Connect relay that is not end-to-end encrypted and diagnostic events that include model names, and the repository\'s version file still shows 0.4.8 although the release page lists 1.1.0. PromptQuorum has not tested the app, so start with a small model, read the current privacy policy and check that dictation, image generation and the API work for your use before relying on it.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Nativ website](https://runnativ.ai) — features, requirements, memory guide and version, read on 23 December 2026.',
          '[FAQ](https://runnativ.ai/faq) — requirements, installation, privacy and integrations, last updated 4 December 2026, read on 23 December 2026.',
          '[Privacy policy](https://runnativ.ai/privacy) — data handling, Nativ Connect and diagnostic data, last updated 27 November 2026, read on 23 December 2026.',
          '[Terms of use](https://runnativ.ai/terms) — provider, licence and paid-plan wording, last updated 17 September 2026, read on 23 December 2026.',
          '[GitHub repository](https://github.com/Neywa-Labs/nativ) — licence, creation date, version file and commits, read on 23 December 2026.',
          '[README](https://github.com/Neywa-Labs/nativ#readme) — features, install, requirements and local API, read on 23 December 2026.',
          '[Releases](https://github.com/Neywa-Labs/nativ/releases) — v1.0.0 to v1.1.0 release notes and dates, read on 23 December 2026.',
          '[Homebrew cask](https://formulae.brew.sh/cask/nativ) — cask version 1.0.2, read on 23 December 2026.',
          '[Repository documentation](https://github.com/Neywa-Labs/nativ/tree/main/Docs) — chat, voice and model pages, read on 23 December 2026.',
          '[mlx-vlm README](https://github.com/Neywa-Labs/mlx-vlm) — maintainer statement, read on 23 December 2026.',
          '[Simon Willison\'s blog](https://simonwillison.net/2026/Jul/21/nativ/) — independent remark on model-cache discovery, 21 July 2026, read on 23 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop app with a built-in model browser and server mode.',
          '[Jan Review](/power-local-llm/jan-review) — an open-source, offline-first desktop chat app.',
          '[oMLX Review](/power-local-llm/omlx-review) — an MLX-based inference server for Apple Silicon with SSD caching.',
          '[Osaurus Review](/power-local-llm/osaurus-ai-review) — a free, MIT-licensed native Swift app for Apple Silicon Macs.',
          '[Ollama Review](/power-local-llm/ollama-review) — a cross-platform runner with a command line and local API.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nativ-review-hero-de.webp',
    title: 'Nativ-Rezension: Kostenlose lokale KI-App für den Mac mit MLX',
    seoTitle: 'Nativ-Rezension: Kostenlose lokale KI-App für den Mac',
    intro:
      'Nativ ist eine kostenlose Mac-App von Neywa Labs, die offene KI-Modelle über einen mitgelieferten MLX-Server auf Apple Silicon ausführt. Sie bietet Chat mit Bildeingabe, Bilderzeugung, Diktat und Meeting-Notizen sowie eine lokale, OpenAI- und Anthropic-kompatible API, die Coding-Agenten nutzen können. Version 1.0 brachte eine optionale Anmeldung für eine iPhone-Funktion im Early Access. Diese Rezension stützt sich auf die Website des Entwicklers, die Datenschutzerklärung und die Nutzungsbedingungen, das GitHub-Repository und die Release-Notizen, gelesen am 23. Dezember 2026. PromptQuorum hat die App nicht selbst getestet.',
    metaDescription:
      'Nativ ist eine kostenlose Mac-App, die offene KI-Modelle mit MLX auf Apple Silicon ausführt: Chat, Bilder, Diktat und lokale API für Coding-Agenten.',
    twitterDescription:
      'Nativ führt offene Modelle mit MLX auf Ihrem Mac aus: Chat, Bilderzeugung, Diktat und lokale API für Coding-Agenten. Kostenlos, MIT, nur Apple Silicon. Laut Hersteller.',
    audience:
      'Mac-Nutzer mit Apple Silicon, die eine kostenlose Open-Source-App für lokale KI wollen, Entwickler, die Coding-Agenten auf ein lokales Modell richten, und alle, die ein junges Open-Source-Projekt einschätzen möchten',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Nativ Rezension',
    targetKeywords: [
      'Nativ Rezension',
      'lokale KI-App für Mac',
      'MLX-App Apple Silicon',
      'Nativ Neywa Labs',
      'LM-Studio-Alternative Mac',
      'Nativ installieren',
      'was ist Nativ',
      'Nativ MLX',
      'Nativ Pro',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Nativ ist eine kostenlose Mac-App von Neywa Labs, die offene KI-Modelle über einen mitgelieferten MLX-Server auf Apple Silicon ausführt und laut Entwickler Chat, Bilder, Diktat und eine lokale API für Coding-Agenten ergänzt; PromptQuorum hat sie nicht getestet.**',
    quickAnswerTop: {
      de: {
        question: 'Was ist Nativ, und für wen ist es gedacht?',
        answer:
          'Nativ ist eine native macOS-App mit mitgeliefertem mlx-vlm-Server, Modellbibliothek, Chat, Bilder-Tab, Diktat und lokaler API. Sie eignet sich für Besitzer von Apple-Silicon-Macs, die lokale KI ohne Konto wollen, und für Entwickler, die Claude Code, Codex oder einen Editor mit einem Modell auf dem eigenen Mac verbinden möchten.',
        bullets: [
          'Kostenlos und MIT-lizenziert; nur Mac, Apple Silicon (M1 oder neuer), macOS 26 oder neuer.',
          'Chat mit Bildeingabe, Bilderzeugung und -bearbeitung, Spracherkennungsmodelle, Meeting-Notizen und Diktat, laut Entwickler alles auf dem Mac.',
          'Lokaler Server mit OpenAI- und Anthropic-kompatiblen Endpunkten; Einrichtungshilfen für genannte Coding-Agenten und Editoren.',
          'Modelle stammen von Hugging Face im MLX-Format; die App warnt, wenn ein Modell möglicherweise nicht in den Speicher passt.',
          'Version 1.0 (2. Dezember 2026) brachte eine optionale Anmeldung für Nativ Connect, eine iPhone-Funktion im Early Access; laut Datenschutzerklärung (27. November 2026) ist über dieses Relay gesendeter Inhalt nicht Ende-zu-Ende-verschlüsselt.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'Überblick', anchor: 'overview' },
      { label: 'So bekommen Sie die App', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'Datenschutz und Datenfluss', anchor: 'privacy' },
      { label: 'Für wen geeignet', anchor: 'who-should-use' },
      { label: 'Was ungeprüft bleibt', anchor: 'who-should-not-use' },
      { label: 'Alternativen', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'Nativ ist eine kostenlose Open-Source-Mac-App, die offene KI-Modelle auf Apple Silicon ausführt und Chat, Bilder, Diktat und eine lokale API für Coding-Werkzeuge ergänzt.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich eine ChatGPT-ähnliche App vor, die auf Ihrem eigenen Mac statt auf den Servern eines Unternehmens läuft. Sie wählen ein Modell, es wird einmal geladen, und danach funktionieren Chat, Diktat und Bilderzeugung laut Entwickler ohne Internetverbindung.',
          },
        ],
        items: [
          'Kostenlos, laut Entwickler ohne Konto oder Abonnement für die Mac-App; die Bedingungen sagen, dass bei bezahlten Tarifen wie Nativ Pro deren Konditionen vor einem Kauf angezeigt würden. PromptQuorum fand am 23. Dezember 2026 weder auf der Startseite noch in der FAQ einen Nativ-Pro-Tarif oder -Preis.',
          'Läuft nur auf Macs mit Apple Silicon (M1 oder neuer) und macOS 26 oder neuer; MLX läuft nicht auf Intel-Macs.',
          'Funktionen: Chat mit Bildeingabe, Bilderzeugung und -bearbeitung, Spracherkennungsmodelle, Diktat in jeder App, Meeting-Notizen, geplante Prompts und MCP-Server mit Zustimmung pro Werkzeug.',
          'Version 1.0 und später ergänzen Nativ Connect (Early Access: die Modelle des Macs vom iPhone aus nutzen, Anmeldung optional) und Nativ Distributed (Early Access: ein Modell auf mehrere per Thunderbolt verbundene Macs verteilen), laut Release-Notizen.',
          'Ein lokaler Server auf Port 8080 bietet OpenAI- und Anthropic-kompatible Endpunkte, und die App richtet Coding-Agenten wie Claude Code, Codex, OpenCode, Aider und Goose dafür ein.',
          'PromptQuorum hat die App nicht getestet. Laut Datenschutzerklärung (27. November 2026) ist über das Nativ-Connect-Relay in Frankfurt gesendeter Inhalt auf dem Transportweg, aber nicht Ende-zu-Ende verschlüsselt, und Diagnoseereignisse enthalten den Modellnamen; die Versionsdatei des Repositorys zeigt weiterhin 0.4.8, während die Release-Seite 1.x-Builds nennt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Laut Datenschutzerklärung speichert und nutzt Neywa Labs Ihre Chats, Prompts, Dateien und Ausgaben nicht, und Diagnosedaten werden nur mit Ihrer Einwilligung erhoben, die die Mac-App beim ersten Start abfragt. Die App geht dennoch online, um Modelle von Hugging Face zu laden und nach Updates zu suchen.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Überblick',
        content: [
          '**Nativ ist eine SwiftUI-Mac-App, die einen mitgelieferten mlx-vlm-Server und die MLX-Laufzeit kapselt, sodass offene Modelle auf Apple Silicon laufen, ohne dass ein separater Server eingerichtet werden muss.**',
          'Das Projekt wird auf [github.com/Neywa-Labs/nativ](https://github.com/Neywa-Labs/nativ) von [Neywa Labs](https://neywalabs.ai) entwickelt, einem Unternehmen, das die Nutzungsbedingungen als Neywa Labs sp. z o.o. in Krakau, Polen, nennen. Der Entwickler bezeichnet sich als das Team hinter den Open-Source-Bibliotheken mlx-vlm und mlx-audio, und die README von mlx-vlm nennt Neywa Labs das Local-AI-Unternehmen hinter Nativ. Das Repository wurde im Juli 2026 angelegt. GitHub listet das Release v1.1.0 vom 16. Dezember 2026, v1.0.0 vom 2. Dezember 2026 und v0.4.8 vom 23. November 2026; Releases erscheinen also regelmäßig, und es gilt keine Warnung für inaktive Projekte. Laut den Notizen zu v1.1.0 liefert Nativ jetzt MLX-VLM 0.8.5 mit.',
          'Laut README, das noch den Funktionsumfang der 0.4-Reihe beschreibt, vereint die App ein Chatfenster, eine Modellbibliothek, einen Bilder-Tab, eine Audio-Erweiterung für Diktat und Meeting-Notizen, eine Entwicklerseite mit der lokalen API, Analysen, einen Systemmonitor und Menüleisten-Steuerung. Außerdem lassen sich Dokumente, Code und Webseiten in einem Arbeitsbereich neben dem Chat öffnen.',
          'Am 23. Dezember 2026 nannte die Datei project.yml des Repositorys weiterhin Version 0.4.8, und die letzte Änderung am App-Quellcode stammte vom 16. November 2026; spätere Commits auf main aktualisieren nur Download- und Stern-Verlaufsdaten. Die Release-Seite listet v1.0.0 bis v1.1.0, und laut FAQ ist der Quellcode öffentlich auf GitHub unter MIT-Lizenz. PromptQuorum hat nicht geprüft, ob der Quellcode der 1.x-Builds veröffentlicht ist.',
          'Diese Beschreibungen sind Aussagen des Entwicklers. PromptQuorum hat die App nicht ausgeführt und weder Geschwindigkeit noch Antwortqualität, Bildqualität oder Diktiergenauigkeit geprüft.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'So bekommen Sie die App',
        content: [
          '**Sie installieren Nativ wie jede Mac-App: DMG herunterladen und in den Programme-Ordner ziehen oder Homebrew verwenden.**',
          'Das neueste Release mit Download-Datei ist v1.0.2 (Nativ-1.0.2.dmg, 7. Dezember 2026); v1.1.0 (16. Dezember 2026) listet keine Dateien. Website und Homebrew-Cask nennen Version 1.0.2. Das README nennt einen Homebrew-Befehl, und nach der Installation aktualisiert sich die App laut README selbst über Sparkle. Laut FAQ ist jedes Release signiert und von Apple notarisiert, und Nativ ist nicht im Mac App Store.',
        ],
        columns: ['Weg', 'So bekommen Sie sie'],
        rows: [
          { 'Weg': '[DMG](https://github.com/Neywa-Labs/nativ/releases/latest)', 'So bekommen Sie sie': 'Herunterladen, Nativ in „Programme“ ziehen' },
          { 'Weg': '[Website](https://runnativ.ai)', 'So bekommen Sie sie': 'Schaltfläche „Download for macOS“' },
          { 'Weg': 'Homebrew', 'So bekommen Sie sie': 'brew install --cask nativ' },
          { 'Weg': '[Quellcode](https://github.com/Neywa-Labs/nativ)', 'So bekommen Sie sie': 'make xcode-generate, make xcode-run (Xcode nötig)' },
        ],
        note: 'Beim ersten Start nennt das README optionale Schritte: ein Modell wählen oder laden, einen API-Schlüssel für den Server setzen und Zugriffe auf Mikrofon, Bedienungshilfen und Bildschirmaufnahme jetzt oder später erteilen. PromptQuorum hat den Installer nicht ausgeführt, den Download nicht geprüft und die Notarisierung nicht kontrolliert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Anforderungen',
        content: [
          '**Nativ benötigt einen Mac mit Apple Silicon (M1 oder neuer), macOS 26 oder neuer und genug Unified Memory für das gewählte Modell.**',
          'Die Liste stammt aus dem README und der FAQ, die erklärt, dass MLX nicht auf Intel-Macs läuft. Eine Speichergrenze für die App selbst wird nicht veröffentlicht. Die Website nennt, dass kleine Modelle mit 8 GB laufen und 16 GB oder mehr für mittelgroße Modelle reichen, und laut FAQ braucht ein Modell etwa so viel Speicher wie seine Dateigröße plus Reserve für lange Unterhaltungen. Auf der Startseite stehen Modelle mit 3,20 GB, 10,28 GB und 19,38 GB, und die Modellbibliothek zeigt Hinweise, ob ein Modell zu Ihrem Mac passt. PromptQuorum hat weder Speicherbedarf noch Geschwindigkeit gemessen.',
        ],
        columns: ['Punkt', 'Angegebener Wert'],
        rows: [
          { 'Punkt': 'Chip', 'Angegebener Wert': 'Apple Silicon (M1 oder neuer)' },
          { 'Punkt': 'Betriebssystem', 'Angegebener Wert': 'macOS 26 oder neuer' },
          { 'Punkt': 'Speicher', 'Angegebener Wert': 'Genug Unified Memory für das Modell' },
          { 'Punkt': 'Speicherrichtwert', 'Angegebener Wert': 'Dateigröße des Modells plus Reserve' },
          { 'Punkt': 'Internet', 'Angegebener Wert': 'Nur für Modell-Downloads und Updates' },
          { 'Punkt': 'Hugging-Face-Token', 'Angegebener Wert': 'Optional, für geschützte Modelle' },
          { 'Punkt': 'Selbst bauen', 'Angegebener Wert': 'Xcode, xcodegen, Python 3' },
        ],
        note: 'Laut README brauchen Modell-Downloads und die Abhängigkeiten beim ersten Build weiterhin Netzzugang. Optionale Berechtigungen (Mikrofon, Bedienungshilfen, Bildschirmaufnahme) schalten Diktat, Meeting-Aufnahme und Screenshots frei, und laut FAQ lässt sich jede davon überspringen.',
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        content: [
          '**Der Kern von Nativ ist eine lokale Chat-App mit Modellverwaltung, ergänzt um Bilder, Audio, eine lokale API und Agenten-Integrationen.** Alle folgenden Punkte sind Aussagen des Entwicklers aus README, Repository-Dokumentation, FAQ und Release-Notizen.',
        ],
        items: [
          'Chat und Bildverständnis: Streaming-Unterhaltungen, Bildanhänge, Ausgabe der Denkschritte, Antwortmetriken und dauerhafter Chatverlauf, mit mehreren unabhängigen Fenstern, die sich einen Server teilen.',
          'Bilder: ein eigener Tab, der mit kompatiblen MLX-Bildmodellen Bilder erzeugt und bearbeitet.',
          'Modellbibliothek: kompatible Hugging-Face-Modelle durchsuchen und laden, mit Hinweisen zur Speicherpassung, Cache auf ein externes APFS-Laufwerk verlegen und Text-, Bild-, Sprach- und Embedding-Modelle gleichzeitig vorladen.',
          'Lokale API: OpenAI-kompatible Endpunkte für Chat, Responses, Bilder, Audio, Embeddings und Modelle sowie Anthropic-Messages-Endpunkte, standardmäßig auf 127.0.0.1:8080, mit optionalem API-Schlüssel für Verwaltungsrouten.',
          'Integrationen für Coding-Werkzeuge: Einrichtung für Codex, Claude Code, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code und OpenClaw sowie für VS Code, Cursor, Zed, JetBrains, Cline und Continue.',
          'Audio-Erweiterung: Diktat in jeder App (optional per Sprachbefehl „hey nativ“ gestartet), Transkriptverlauf, Meeting-Notizen mit Transkript und Zusammenfassung, Meeting-Aufnahme auf Abruf und laut Notizen zu v1.1.0 Live-Diktat und Live-Untertitel für Meetings; Export als PDF, DOCX oder TXT; rohes Diktat-Audio wird nach fünf Minuten gelöscht.',
          'MCP-Server mit Zustimmung pro Werkzeug, geplante Prompts mit Aufgaben-Kits, eine Artefakt-Bibliothek mit semantischer Suche, ein Systemmonitor und erweiterte Inferenz-Einstellungen wie KV-Cache-Quantisierung und Speculative Decoding.',
          'Projekt-Chats: Chats können Dateien in einem freigegebenen Projektordner lesen und durchsuchen, mit einem gemeinsamen Arbeitsbereich für Dokumente, Code und Webseiten und laut Repository-Dokumentation optional einem eigenen Git-Worktree je Chat.',
          'Version 1.x: Die Release-Notizen nennen Nativ Connect (Early Access, nutzt die Modelle Ihres Macs vom iPhone aus, Anmeldung optional), Nativ Distributed (Early Access, verteilt ein Modell auf per Thunderbolt verbundene Macs), Browsen mit einer wählbaren Zugriffsstufe und eine Chat-Suche in gespeicherten Dokumenten und Aufnahmen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Datenfluss',
        content: [
          '**Laut Entwickler bleiben Ihre Chats, Prompts, Dateien und Ausgaben auf Ihrem Mac; die App geht online, um Modelle zu laden und nach Updates zu suchen, Diagnosedaten sind freiwillig, und Inhalte, die Sie über Nativ Connect oder Werkzeuge mit externen Diensten leiten, verlassen den Mac.**',
          'Laut Datenschutzerklärung (zuletzt aktualisiert am 27. November 2026) laufen Modelle auf Ihren eigenen Geräten, und Neywa Labs speichert Ihre Inhalte nicht, nutzt sie nicht, verwendet sie nicht zum Trainieren von KI-Modellen und verkauft keine personenbezogenen Daten. Diagnosedaten dürfen nur mit Einwilligung erhoben werden, die die Mac-App beim ersten Start abfragt. Die Erklärung nennt App-, macOS- und Hardware-Angaben, Leistungswerte, Fehlerprotokolle ohne Inhalte und Nutzungsereignisse, die den Namen des Modells enthalten, das jede Antwort erzeugt hat, und sagt, dass nichts davon den Inhalt einer Sitzung erfasst.',
          'Die FAQ ergänzt, dass Modelle direkt von Hugging Face geladen werden und dass Update-Prüfungen Neywa Labs oder dessen Update-Anbieter erreichen, der Anfragedetails wie IP-Adresse und App-Version sehen kann. Die Erklärung nennt außerdem Firebase Remote Config, einen Google-Dienst, für die App-Konfiguration (die Anfrage enthält Ihre Nativ-Connect-Konto-Kennung, wenn Sie angemeldet sind, aber keine Inhalte) und sagt, dass die App bei einem Werkzeug, das Live-Informationen abruft, die Anfrage direkt an den Dienst sendet, der das gesuchte Element und Ihre IP-Adresse erhält. Die Website nutzt PostHog-Analysen und setzt laut Erklärung nur dann eine Kennung, wenn Sie das Cookie-Banner akzeptieren.',
          'Nativ Connect (Early Access) ist die Ausnahme von der Regel, dass alles auf dem Gerät bleibt: Laut Erklärung laufen Prompts, Anhänge und Antworten zwischen Ihrem iPhone und Ihrem Mac über einen Relay-Server bei Amazon Web Services in Frankfurt, auf dem Transportweg, aber nicht Ende-zu-Ende verschlüsselt, kurz im Arbeitsspeicher verarbeitet und nicht aufbewahrt (die Aufbewahrungstabelle der Erklärung nennt für Nativ-Connect-Verbindungsprotokolle 365 Tage); wenn Sie das Relay nicht nutzen, läuft kein Inhalt über Nativ Connect.',
          'Die Erklärung behandelt außerdem Registrierung, Lizenzschlüssel und Käufe für Personen, die ein Konto anlegen oder eine Lizenz kaufen, und die Bedingungen sagen, dass später bezahlte Tarife wie Nativ Pro kommen könnten. Das Repository ist öffentlich und MIT-lizenziert, der Datenfluss lässt sich also grundsätzlich prüfen; PromptQuorum hat das nicht getan, und die Versionsdatei des Repositorys zeigt weiterhin 0.4.8.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        content: [
          '**Nativ passt zu Besitzern von Apple-Silicon-Macs, die eine kostenlose Open-Source-App für lokale KI ohne Konto wollen.**',
        ],
        items: [
          'Mac-Nutzer, die Chat, Bilderzeugung und Diktat in einer App wollen, die Modelle auf dem eigenen Rechner ausführt.',
          'Entwickler, die Claude Code, Codex, Aider oder einen Editor über OpenAI- oder Anthropic-kompatible Endpunkte ein lokales Modell nutzen lassen wollen.',
          'Menschen, die MLX-Modelle von Hugging Face mit Hinweisen zur Speicherpassung durchsuchen und laden möchten.',
          'Leser, die ein Projekt mit öffentlichem Repository und MIT-Lizenz bevorzugen; vergleichen Sie die Versionsdatei des Repositorys mit dem Build, den Sie installieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was ungeprüft bleibt',
        content: [
          '**Nativ passt in manchen Situationen nicht, und mehrere Details bleiben ungeprüft.**',
        ],
        items: [
          'Nicht geeignet: Windows-, Linux- oder Intel-Mac-Nutzer. Die App läuft nur auf Apple Silicon mit macOS 26 oder neuer.',
          'Nicht geeignet: Menschen, die eine lange Erfolgsgeschichte brauchen. Das Repository wurde im Juli 2026 angelegt, und die Release-Seite nennt 1.x-Builds erst seit dem 2. Dezember 2026.',
          'Ungeprüft: Geschwindigkeit, Speicherbedarf, Antwortqualität, Bildqualität und Diktiergenauigkeit. PromptQuorum hat die App nicht ausgeführt.',
          'Ungeprüft: dass außer Modell-Downloads und Update-Prüfungen nichts den Mac verlässt. Die Aussage stammt vom Entwickler; die Erklärung selbst nennt optionale Diagnoseereignisse mit Modellnamen, Firebase Remote Config, Werkzeuge mit externen Diensten und das Nativ-Connect-Relay. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr untersucht.',
          'Ungeprüft: was „Nativ Pro“ enthalten würde und ob es bezahlte Tarife geben wird. PromptQuorum fand am 23. Dezember 2026 keinen solchen Tarif und keinen Preis auf der Website.',
          'Ungeprüft: die Aussage des Entwicklers, das Team hinter mlx-vlm und mlx-audio zu sein (die README von mlx-vlm nennt Neywa Labs das Local-AI-Unternehmen hinter Nativ), die Zahl der in der App lauffähigen Modelle und Nutzerzahlen. Die unabhängige Berichterstattung, die PromptQuorum am 23. Dezember 2026 las, besteht aus einem Blogbeitrag von Simon Willison (21. Juli 2026), der schrieb, die App habe MLX-Modelle erkannt, die bereits in seinem Hugging-Face-Cache lagen; eine längere praktische Rezension fand PromptQuorum nicht.',
          'Ungeprüft: ob die DMG notarisiert ist (laut FAQ ist es jedes Release), ob der Quellcode der 1.x-Builds im Repository veröffentlicht ist und welchen Mindestspeicher ein bestimmtes Modell auf Ihrem Mac braucht.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Nativ im Vergleich zu Alternativen',
        itemHeadings: true,
        content: [
          '**Nativ konkurriert mit anderen lokalen Desktop-Apps und Mac-Inferenz-Werkzeugen; PromptQuorum hat sie nicht praktisch miteinander verglichen.** Die folgenden Werkzeuge stehen im Verzeichnis und werden nach den Rezensionen auf dieser Website beschrieben.',
        ],
        columns: ['Werkzeug', 'In Quellen genannt'],
        rows: [
          { 'Werkzeug': 'Nativ', 'In Quellen genannt': 'MIT; nur Mac; kostenlos; MLX-Server mitgeliefert' },
          { 'Werkzeug': '[LM Studio](/de/power-local-llm/lm-studio-review)', 'In Quellen genannt': 'Proprietär, kostenlos; Mac/Windows/Linux; Modellbrowser' },
          { 'Werkzeug': '[Jan](/de/power-local-llm/jan-review)', 'In Quellen genannt': 'Apache 2.0; Mac/Windows/Linux; kostenlos; Offline-Chat' },
          { 'Werkzeug': '[oMLX](/de/power-local-llm/omlx-review)', 'In Quellen genannt': 'Apache-2.0; Mac; MLX-Inferenzserver und CLI' },
          { 'Werkzeug': '[Osaurus](/de/power-local-llm/osaurus-ai-review)', 'In Quellen genannt': 'MIT (Mac-App); Mac/Windows; kostenlos; Swift auf dem Mac' },
          { 'Werkzeug': '[Ollama](/de/power-local-llm/ollama-review)', 'In Quellen genannt': 'MIT; Mac/Windows/Linux; kostenlos; CLI und API-Server' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Ist Nativ kostenlos?',
            a: 'Ja, laut Entwickler. Die Website sagt, dass kein Konto angelegt und keine Credits gekauft werden müssen, und die FAQ beschreibt die App als kostenlos, ohne Abonnement, und quelloffen unter MIT-Lizenz. Die Bedingungen sagen, dass bei bezahlten Tarifen wie Nativ Pro Preis, Abrechnung und Kündigung vor dem Kauf angezeigt werden.',
          },
          {
            q: 'Auf welchen Macs läuft Nativ?',
            a: 'Auf Macs mit Apple Silicon (M1 oder neuer) unter macOS 26 oder neuer. Die FAQ erklärt, dass Nativ das MLX-Framework nutzt, das nicht auf Intel-Macs läuft; Intel-Macs, Windows und Linux werden daher nicht unterstützt. PromptQuorum hat es auf keinem Mac getestet.',
          },
          {
            q: 'Kann ich Nativ mit Claude Code oder Codex nutzen?',
            a: 'Ja, laut Entwickler. Nativ stellt das geladene Modell über OpenAI- und Anthropic-kompatible Endpunkte bereit, und die Integrations-Seite richtet Claude Code, Codex, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code und OpenClaw sowie Editoren wie VS Code, Cursor, Zed und JetBrains ein. PromptQuorum hat die Einrichtung nicht getestet.',
          },
          {
            q: 'Wie installiere ich Nativ?',
            a: 'Laden Sie die DMG von der Website oder der GitHub-Release-Seite herunter und ziehen Sie Nativ in den Programme-Ordner, oder führen Sie brew install --cask nativ aus. Das neueste Release mit DMG ist v1.0.2; danach aktualisiert sich die App über Sparkle selbst. PromptQuorum hat die Installation nicht ausgeführt.',
          },
          {
            q: 'Sendet Nativ meine Chats irgendwohin?',
            a: 'Laut Entwickler standardmäßig nicht: Chats, Prompts, Dateien und Antworten bleiben auf Ihrem Mac. Die App geht online, um Modelle von Hugging Face zu laden und nach Updates zu suchen, und Diagnosedaten, die für jede Antwort den Modellnamen, aber keine Inhalte enthalten, werden nur gesendet, wenn Sie beim ersten Start einwilligen. Wenn Sie das Nativ Connect (Early Access) nutzen, um vom iPhone aus zu chatten, läuft der Inhalt laut Datenschutzerklärung über ein Relay, das nicht Ende-zu-Ende verschlüsselt ist. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
          {
            q: 'Was kann Nativ außer Chat?',
            a: 'Laut Hersteller gibt es einen Bilder-Tab, der mit kompatiblen MLX-Bildmodellen Bilder erzeugt und bearbeitet, eine Audio-Erweiterung für Diktat in jeder App und Meeting-Notizen mit Transkript und Zusammenfassung sowie Unterstützung für Sprachmodelle. PromptQuorum hat nichts davon getestet.',
          },
          {
            q: 'Woher stammen die Modelle in Nativ?',
            a: 'Laut README von Hugging Face über die Modellbibliothek in der App, die Warnungen zeigt, wenn ein Modell womöglich nicht in den Speicher Ihres Macs passt. Die FAQ spricht von offenen Modellen im MLX-Format; die Repository-Dokumentation schließt optionale GGUF-Dateien aus den Download-Größen aus, und PromptQuorum fand keine Aussage, dass Nativ GGUF-Modelle ausführt. Ein Hugging-Face-Token ist optional und nur für geschützte Modelle nötig. Laut Nutzungsbedingungen hat jedes Modell eine eigene Lizenz, und Sie sind für deren Einhaltung verantwortlich.',
          },
          {
            q: 'Funktioniert Nativ offline?',
            a: 'Laut Hersteller funktionieren Chat, Diktat und Bilderzeugung ohne Internetverbindung, sobald ein Modell heruntergeladen ist. Modell-Downloads, Abhängigkeiten beim ersten Build und Update-Prüfungen brauchen weiterhin das Netz. PromptQuorum hat die Offline-Nutzung nicht getestet.',
          },
          {
            q: 'Was bietet die lokale API von Nativ?',
            a: 'Laut README OpenAI-kompatible Endpunkte für Chat, Responses, Bilder, Audio, Embeddings und Modelle sowie Anthropic-Messages-Endpunkte, standardmäßig unter 127.0.0.1:8080, mit optionalem API-Schlüssel für Verwaltungsrouten. PromptQuorum hat die API nicht getestet.',
          },
          {
            q: 'Unterstützt Nativ MCP-Server?',
            a: 'Ja, laut Hersteller: Sie können MCP-Server verbinden und deren Werkzeuge im Chat bereitstellen, mit Zustimmung pro Werkzeug. Das README nennt außerdem geplante Prompts mit Aufgabenpaketen. PromptQuorum hat die MCP-Unterstützung nicht getestet.',
          },
          {
            q: 'Wer steckt hinter Nativ, und wie ausgereift ist es?',
            a: 'Die Nutzungsbedingungen nennen als Anbieter die Neywa Labs sp. z o.o. in Krakau, Polen, nach polnischem Recht. Das Repository wurde im Juli 2026 angelegt, und die Release-Seite nennt v1.1.0 vom 16. Dezember 2026; rechnen Sie also mit Änderungen. Prüfen Sie die Releases-Seite auf die neueste Version, bevor Sie sich darauf verlassen.',
          },
          {
            q: 'Wie geht Nativ mit Diktat-Audio und Berechtigungen um?',
            a: 'Laut README werden rohe Diktat-Audiodaten nach fünf Minuten gelöscht, und Transkripte lassen sich als PDF, DOCX oder TXT exportieren. Berechtigungen für Mikrofon, Bedienungshilfen und Bildschirmaufnahme sind optional, und laut FAQ können Sie jede davon überspringen. PromptQuorum hat das nicht geprüft.',
          },
          {
            q: 'Ist Nativ sicher zu installieren?',
            a: 'Laut FAQ ist jedes Release vom Team signiert und von Apple notarisiert, Nativ ist nicht im Mac App Store, und der Quellcode ist öffentlich auf GitHub unter MIT-Lizenz. PromptQuorum hat weder die Notarisierung geprüft noch den Download untersucht noch den Code geprüft, und die Versionsdatei des Repositorys zeigt weiterhin 0.4.8, während die Release-Seite 1.x-Builds nennt.',
          },
          {
            q: 'Gibt es ein Nativ Pro?',
            a: 'Die Nutzungsbedingungen (zuletzt aktualisiert am 17. September 2026) sagen, dass die Dienste derzeit kostenlos sind und dass bei bezahlten Tarifen wie Nativ Pro deren Konditionen vor dem Kauf angezeigt würden. PromptQuorum fand am 23. Dezember 2026 weder auf der Startseite noch in der FAQ einen Nativ-Pro-Tarif oder -Preis.',
          },
          {
            q: 'Wie viel Speicher braucht Nativ?',
            a: 'Ein Mindestwert für die App selbst wird nicht veröffentlicht. Die Website nennt, dass kleine Modelle mit 8 GB laufen und 16 GB oder mehr für mittelgroße Modelle reichen, und laut FAQ braucht ein Modell etwa so viel Speicher wie seine Dateigröße plus Reserve für lange Unterhaltungen; wählen Sie also eines deutlich unter dem Gesamtspeicher Ihres Macs. Auf der Startseite stehen Modelle mit 3,20 GB, 10,28 GB und 19,38 GB. PromptQuorum hat den Speicherbedarf nicht gemessen.',
          },
          {
            q: 'Was ist Nativ Connect?',
            a: 'Laut den Notizen zu Version 1.0.0 lässt Nativ Connect (Early Access) die Modelle Ihres Macs vom iPhone aus nutzen, und auf dem iPhone gestartete Chats laufen auf dem Mac; die Anmeldung über Ihren Standardbrowser ist optional und nur dafür nötig. Laut Datenschutzerklärung läuft der Inhalt zwischen den Geräten über ein Relay bei Amazon Web Services in Frankfurt, auf dem Transportweg, aber nicht Ende-zu-Ende verschlüsselt, und wird nicht aufbewahrt; die Aufbewahrungstabelle der Erklärung nennt für Verbindungsprotokolle 365 Tage. PromptQuorum hat es nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          '**Nativ ist einen Blick wert, wenn Sie einen Apple-Silicon-Mac besitzen und eine kostenlose Open-Source-App für lokale KI wollen, die Chat, Bilder, Diktat und eine lokale API für Coding-Agenten bündelt.**',
          'Auf dem Papier deckt sie viel ab: einen mitgelieferten MLX-Server, eine Hugging-Face-Modellbibliothek mit Passungshinweisen, OpenAI- und Anthropic-kompatible Endpunkte, Einrichtung für zehn Coding-Agenten und sechs Editoren, eine Audio-Erweiterung mit Diktat und Meeting-Notizen, Projekt-Chats und MCP-Unterstützung, dazu seit Version 1.0 iPhone- und Multi-Mac-Funktionen im Early Access, mit v1.1.0 am 16. Dezember 2026.',
          'Die Kompromisse sind real. Sie läuft nur auf Apple Silicon mit macOS 26 oder neuer, ist ein junges Projekt, die Datenschutzerklärung beschreibt ein Nativ-Connect-Relay ohne Ende-zu-Ende-Verschlüsselung und Diagnoseereignisse mit Modellnamen, und die Versionsdatei des Repositorys zeigt weiterhin 0.4.8, obwohl die Release-Seite 1.1.0 nennt. PromptQuorum hat die App nicht getestet; beginnen Sie mit einem kleinen Modell, lesen Sie die aktuelle Datenschutzerklärung und prüfen Sie, ob Diktat, Bilderzeugung und API für Ihren Zweck funktionieren, bevor Sie sich darauf verlassen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Nativ-Website](https://runnativ.ai) — Funktionen, Anforderungen, Speicherrichtwerte und Version, gelesen am 23. Dezember 2026.',
          '[FAQ](https://runnativ.ai/faq) — Anforderungen, Installation, Datenschutz und Integrationen, zuletzt aktualisiert am 4. Dezember 2026, gelesen am 23. Dezember 2026.',
          '[Datenschutzerklärung](https://runnativ.ai/privacy) — Datenverarbeitung, Nativ Connect und Diagnosedaten, zuletzt aktualisiert am 27. November 2026, gelesen am 23. Dezember 2026.',
          '[Nutzungsbedingungen](https://runnativ.ai/terms) — Anbieter, Lizenz und Formulierung zu bezahlten Tarifen, zuletzt aktualisiert am 17. September 2026, gelesen am 23. Dezember 2026.',
          '[GitHub-Repository](https://github.com/Neywa-Labs/nativ) — Lizenz, Erstellungsdatum, Versionsdatei und Commits, gelesen am 23. Dezember 2026.',
          '[README](https://github.com/Neywa-Labs/nativ#readme) — Funktionen, Installation, Anforderungen und lokale API, gelesen am 23. Dezember 2026.',
          '[Releases](https://github.com/Neywa-Labs/nativ/releases) — Release-Notizen und Daten von v1.0.0 bis v1.1.0, gelesen am 23. Dezember 2026.',
          '[Homebrew-Cask](https://formulae.brew.sh/cask/nativ) — Cask-Version 1.0.2, gelesen am 23. Dezember 2026.',
          '[Repository-Dokumentation](https://github.com/Neywa-Labs/nativ/tree/main/Docs) — Seiten zu Chat, Sprache und Modellen, gelesen am 23. Dezember 2026.',
          '[README von mlx-vlm](https://github.com/Neywa-Labs/mlx-vlm) — Aussage des Betreuers, gelesen am 23. Dezember 2026.',
          '[Blog von Simon Willison](https://simonwillison.net/2026/Jul/21/nativ/) — unabhängige Bemerkung zur Erkennung des Modell-Caches, 21. Juli 2026, gelesen am 23. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — eine Desktop-App mit eingebautem Modellbrowser und Servermodus.',
          '[Jan-Rezension](/de/power-local-llm/jan-review) — eine quelloffene Desktop-Chat-App mit Offline-Fokus.',
          '[oMLX-Rezension](/de/power-local-llm/omlx-review) — ein MLX-basierter Inferenzserver für Apple Silicon mit SSD-Cache.',
          '[Osaurus-Rezension](/de/power-local-llm/osaurus-ai-review) — eine kostenlose, MIT-lizenzierte native Swift-App für Macs mit Apple Silicon.',
          '[Ollama-Rezension](/de/power-local-llm/ollama-review) — ein plattformübergreifender Runner mit Kommandozeile und lokaler API.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nativ-review-hero-fr.webp',
    title: 'Avis sur Nativ : application Mac gratuite et open source pour l\'IA locale avec MLX',
    seoTitle: 'Avis sur Nativ : app d\'IA locale gratuite pour Mac',
    intro:
      'Nativ est une application Mac gratuite, éditée par Neywa Labs, qui exécute des modèles d\'IA ouverts sur Apple Silicon grâce à un serveur MLX intégré. Elle propose le chat avec envoi d\'images, la génération d\'images, la dictée et les notes de réunion, ainsi qu\'une API locale compatible OpenAI et Anthropic que les agents de code peuvent utiliser. La version 1.0 a ajouté une connexion facultative pour une fonction iPhone en accès anticipé. Cet avis s\'appuie sur le site du développeur, sa politique de confidentialité et ses conditions d\'utilisation, le dépôt GitHub et ses notes de version, lus le 23 décembre 2026. PromptQuorum n\'a pas testé l\'application.',
    metaDescription:
      'Nativ est une app Mac gratuite qui exécute des modèles d\'IA ouverts avec MLX sur Apple Silicon : chat, images, dictée et API locale pour agents de code.',
    twitterDescription:
      'Nativ exécute des modèles ouverts sur votre Mac avec MLX : chat, images, dictée et API locale pour agents de code. Gratuit, MIT, Apple Silicon uniquement. Selon l\'éditeur.',
    audience:
      'Utilisateurs de Mac Apple Silicon qui veulent une application d\'IA locale gratuite et open source, développeurs qui branchent des agents de code sur un modèle local, et toute personne qui évalue un jeune projet open source',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis sur Nativ',
    targetKeywords: [
      'avis sur Nativ',
      'application IA locale pour Mac',
      'application MLX Apple Silicon',
      'Nativ Neywa Labs',
      'alternative à LM Studio sur Mac',
      'installer Nativ',
      'c\'est quoi Nativ',
      'Nativ MLX',
      'Nativ Pro',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Nativ est une app Mac gratuite, éditée par Neywa Labs, qui exécute des modèles d\'IA ouverts sur Apple Silicon via un serveur MLX intégré et ajoute chat, images, dictée et une API locale pour agents de code, selon l\'éditeur ; PromptQuorum ne l\'a pas testée.**',
    quickAnswerTop: {
      fr: {
        question: 'Qu\'est-ce que Nativ et à qui s\'adresse-t-il ?',
        answer:
          'Nativ est une application macOS native qui réunit un serveur mlx-vlm, une bibliothèque de modèles, le chat, un onglet d\'images, la dictée et une API locale. Elle convient aux propriétaires de Mac Apple Silicon qui veulent une IA locale sans compte, et aux développeurs qui souhaitent relier Claude Code, Codex ou un éditeur à un modèle sur leur propre Mac.',
        bullets: [
          'Gratuit et sous licence MIT ; Mac uniquement, Apple Silicon (M1 ou plus récent), macOS 26 ou plus récent.',
          'Chat avec images, génération et retouche d\'images, modèles vocaux, notes de réunion et dictée, le tout sur le Mac selon le développeur.',
          'Serveur local aux points d\'accès compatibles OpenAI et Anthropic ; assistants de configuration pour des agents de code et éditeurs cités.',
          'Les modèles viennent de Hugging Face au format MLX ; l\'app avertit quand un modèle risque de ne pas tenir en mémoire.',
          'La version 1.0 (2 décembre 2026) a ajouté une connexion facultative pour Nativ Connect, une fonction iPhone en accès anticipé ; selon la politique de confidentialité (27 novembre 2026), le contenu transmis par ce relais n\'est pas chiffré de bout en bout.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Points clés', anchor: 'tldr' },
      { label: 'Présentation', anchor: 'overview' },
      { label: 'Comment l\'obtenir', anchor: 'get-it' },
      { label: 'Configuration requise', anchor: 'requirements' },
      { label: 'Fonctionnalités', anchor: 'features' },
      { label: 'Confidentialité et flux de données', anchor: 'privacy' },
      { label: 'Pour qui', anchor: 'who-should-use' },
      { label: 'Ce qui reste non vérifié', anchor: 'who-should-not-use' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'Nativ est une application Mac gratuite et open source qui exécute des modèles d\'IA ouverts sur Apple Silicon et ajoute chat, images, dictée et une API locale pour les outils de code.',
          },
          {
            type: 'plain-terms',
            text: 'Imaginez une application de type ChatGPT qui tourne sur votre propre Mac plutôt que sur les serveurs d\'une entreprise. Vous choisissez un modèle, il se télécharge une fois, puis le chat, la dictée et la génération d\'images fonctionnent sans connexion Internet, selon le développeur.',
          },
        ],
        items: [
          'Gratuit, sans compte ni abonnement nécessaire pour l\'app Mac, selon le développeur ; les conditions précisent que si des offres payantes comme Nativ Pro étaient proposées, leurs conditions seraient affichées avant l\'achat. PromptQuorum n\'a trouvé aucune offre ni aucun prix Nativ Pro sur la page d\'accueil ni dans la FAQ le 23 décembre 2026.',
          'Fonctionne uniquement sur les Mac Apple Silicon (M1 ou plus récent) avec macOS 26 ou plus récent ; MLX ne fonctionne pas sur les Mac Intel.',
          'Fonctions : chat avec images, génération et retouche d\'images, modèles vocaux, dictée dans toute app, notes de réunion, requêtes planifiées et serveurs MCP avec consentement par outil.',
          'Les versions 1.0 et suivantes ajoutent Nativ Connect (accès anticipé : utiliser les modèles du Mac depuis un iPhone, connexion facultative) et Nativ Distributed (accès anticipé : répartir un modèle sur plusieurs Mac reliés en Thunderbolt), selon les notes de version.',
          'Un serveur local sur le port 8080 propose des points d\'accès compatibles OpenAI et Anthropic, et l\'app configure des agents de code comme Claude Code, Codex, OpenCode, Aider et Goose pour l\'utiliser.',
          'PromptQuorum n\'a pas testé l\'application. Selon la politique de confidentialité (27 novembre 2026), le contenu transmis par le relais Nativ Connect à Francfort est chiffré en transit mais pas de bout en bout, et les événements de diagnostic incluent le nom du modèle ; le fichier de version du dépôt indique toujours 0.4.8 alors que la page des versions liste des builds 1.x.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Selon la politique de confidentialité, Neywa Labs ne stocke ni n\'utilise vos discussions, requêtes, fichiers ou résultats, et les données de diagnostic ne sont recueillies qu\'avec votre consentement, que l\'app Mac demande au premier lancement. L\'app se connecte tout de même à Internet pour télécharger des modèles depuis Hugging Face et rechercher des mises à jour.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Présentation',
        content: [
          '**Nativ est une app Mac SwiftUI qui encapsule un serveur mlx-vlm et l\'environnement d\'exécution MLX, de sorte que les modèles ouverts tournent sur Apple Silicon sans serveur distinct à configurer.**',
          'Le projet est développé sur [github.com/Neywa-Labs/nativ](https://github.com/Neywa-Labs/nativ) par [Neywa Labs](https://neywalabs.ai), société que les conditions d\'utilisation désignent comme Neywa Labs sp. z o.o., à Cracovie, en Pologne. Le développeur se présente comme l\'équipe derrière les bibliothèques open source mlx-vlm et mlx-audio, et le README de mlx-vlm décrit Neywa Labs comme la société d\'IA locale derrière Nativ. Le dépôt a été créé en juillet 2026. GitHub liste la version v1.1.0 du 16 décembre 2026, la v1.0.0 du 2 décembre 2026 et la v0.4.8 du 23 novembre 2026 : les versions se suivent et aucun avertissement de projet inactif ne s\'applique. Selon les notes de la v1.1.0, Nativ embarque désormais MLX-VLM 0.8.5.',
          'Selon le README, qui décrit encore l\'ensemble de fonctions de la série 0.4, l\'app combine une fenêtre de chat, une bibliothèque de modèles, un onglet Images, une extension audio pour la dictée et les notes de réunion, une page développeur avec l\'API locale, des statistiques, un moniteur système et des commandes dans la barre des menus. Elle permet aussi d\'ouvrir documents, code et pages web dans un volet de travail à côté du chat.',
          'Le 23 décembre 2026, le fichier project.yml du dépôt indiquait encore la version 0.4.8 et la dernière modification du code de l\'app datait du 16 novembre 2026 ; les commits suivants sur main ne mettent à jour que des données de téléchargements et d\'étoiles. La page des versions liste de la v1.0.0 à la v1.1.0, et la FAQ indique que le code source est public sur GitHub sous licence MIT. PromptQuorum n\'a pas vérifié si le code source des builds 1.x est publié.',
          'Ces descriptions sont des déclarations du développeur. PromptQuorum n\'a pas lancé l\'app et n\'a vérifié ni la vitesse, ni la qualité des réponses, ni celle des images, ni la précision de la dictée.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Comment l\'obtenir',
        content: [
          '**Nativ s\'installe comme toute app Mac : téléchargez le DMG et glissez-le dans Applications, ou utilisez Homebrew.**',
          'La dernière version dont la page propose un téléchargement est la v1.0.2 (Nativ-1.0.2.dmg, 7 décembre 2026) ; la v1.1.0 (16 décembre 2026) n\'en liste aucun. Le site et le cask Homebrew affichent la version 1.0.2. Le README donne une commande Homebrew, et après l\'installation l\'app se met à jour seule via Sparkle, selon le README. La FAQ indique que chaque version est signée et notarisée par Apple et que Nativ n\'est pas sur le Mac App Store.',
        ],
        columns: ['Voie', 'Comment l\'obtenir'],
        rows: [
          { 'Voie': '[DMG](https://github.com/Neywa-Labs/nativ/releases/latest)', 'Comment l\'obtenir': 'Télécharger, glisser Nativ dans Applications' },
          { 'Voie': '[Site web](https://runnativ.ai)', 'Comment l\'obtenir': 'Bouton « Download for macOS »' },
          { 'Voie': 'Homebrew', 'Comment l\'obtenir': 'brew install --cask nativ' },
          { 'Voie': '[Code source](https://github.com/Neywa-Labs/nativ)', 'Comment l\'obtenir': 'make xcode-generate, make xcode-run (Xcode requis)' },
        ],
        note: 'Au premier lancement, le README liste des étapes facultatives : choisir ou télécharger un modèle, définir une clé API pour le serveur, et accorder maintenant ou plus tard les accès au microphone, à l\'accessibilité et à l\'enregistrement d\'écran. PromptQuorum n\'a pas exécuté l\'installateur, analysé le téléchargement ni vérifié la notarisation.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        content: [
          '**Nativ exige un Mac Apple Silicon (M1 ou plus récent), macOS 26 ou plus récent et assez de mémoire unifiée pour le modèle choisi.**',
          'La liste provient du README et de la FAQ, qui précise que MLX ne fonctionne pas sur les Mac Intel. Aucun seuil de mémoire propre à l\'app n\'est publié. Le site indique que les petits modèles tournent avec 8 Go et que 16 Go ou plus suffisent pour les modèles de taille moyenne, et la FAQ précise qu\'un modèle a besoin d\'à peu près autant de mémoire que la taille de son fichier, plus une marge pour les longues conversations. La page d\'accueil met en avant des modèles de 3,20 Go, 10,28 Go et 19,38 Go, et la bibliothèque de modèles affiche des avertissements d\'adéquation à votre Mac. PromptQuorum n\'a mesuré ni l\'usage mémoire ni la vitesse.',
        ],
        columns: ['Élément', 'Valeur indiquée'],
        rows: [
          { 'Élément': 'Puce', 'Valeur indiquée': 'Apple Silicon (M1 ou plus récent)' },
          { 'Élément': 'Système', 'Valeur indiquée': 'macOS 26 ou plus récent' },
          { 'Élément': 'Mémoire', 'Valeur indiquée': 'Assez de mémoire unifiée pour le modèle' },
          { 'Élément': 'Repère mémoire', 'Valeur indiquée': 'Taille du fichier du modèle, plus une marge' },
          { 'Élément': 'Internet', 'Valeur indiquée': 'Seulement pour modèles et mises à jour' },
          { 'Élément': 'Jeton Hugging Face', 'Valeur indiquée': 'Facultatif, pour les modèles à accès limité' },
          { 'Élément': 'Compilation', 'Valeur indiquée': 'Xcode, xcodegen, Python 3' },
        ],
        note: 'Selon le README, le téléchargement des modèles et les dépendances du premier build exigent toujours un accès réseau. Les autorisations facultatives (microphone, accessibilité, enregistrement d\'écran) activent la dictée, la capture des réunions et les captures d\'écran, et la FAQ indique qu\'on peut toutes les ignorer.',
      },
      features: {
        id: 'features',
        title: 'Fonctionnalités',
        content: [
          '**Le cœur de Nativ est une app de chat locale avec gestion des modèles, complétée par les images, l\'audio, une API locale et des intégrations d\'agents.** Tous les éléments ci-dessous sont des déclarations du développeur, tirées du README, de la documentation du dépôt, de la FAQ et des notes de version.',
        ],
        items: [
          'Chat et vision : conversations en continu, images jointes, affichage du raisonnement, métriques de réponse et historique conservé, avec plusieurs fenêtres indépendantes partageant un même serveur.',
          'Images : un onglet dédié qui génère et retouche des images avec des modèles d\'image MLX compatibles.',
          'Bibliothèque de modèles : parcourir et télécharger des modèles Hugging Face compatibles avec des avertissements d\'adéquation mémoire, déplacer le cache vers un disque APFS externe et précharger ensemble modèles de langage, d\'image, de voix et d\'embeddings.',
          'API locale : points d\'accès compatibles OpenAI pour le chat, les réponses, les images, l\'audio, les embeddings et les modèles, plus des points d\'accès Anthropic Messages, par défaut sur 127.0.0.1:8080, avec une clé API facultative pour les routes d\'administration.',
          'Intégrations d\'outils de code : configuration de Codex, Claude Code, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code et OpenClaw, ainsi que de VS Code, Cursor, Zed, JetBrains, Cline et Continue.',
          'Extension audio : dictée dans toute app (déclenchable en disant « hey nativ »), historique des transcriptions, notes de réunion avec transcription et résumé, enregistrement de réunion à la demande et, selon les notes de la v1.1.0, dictée en direct et sous-titres de réunion en direct ; export en PDF, DOCX ou TXT ; l\'audio brut de la dictée est supprimé après cinq minutes.',
          'Serveurs MCP avec consentement par outil, requêtes planifiées avec kits de tâches, bibliothèque d\'artefacts avec recherche sémantique, moniteur système et réglages d\'inférence avancés comme la quantification du cache KV et le décodage spéculatif.',
          'Chats de projet : les chats peuvent lire et rechercher des fichiers dans un dossier de projet autorisé, avec un volet de travail partagé pour documents, code et sites web et, selon la documentation du dépôt, un worktree Git séparé facultatif pour chaque chat.',
          'Version 1.x : les notes de version citent Nativ Connect (accès anticipé, utilise les modèles de votre Mac depuis un iPhone, connexion facultative), Nativ Distributed (accès anticipé, répartit un modèle sur plusieurs Mac reliés en Thunderbolt), la navigation avec un niveau d\'accès au choix et la recherche dans les documents et enregistrements sauvegardés depuis le chat.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et flux de données',
        content: [
          '**Selon le développeur, vos discussions, requêtes, fichiers et résultats restent sur votre Mac ; l\'app se connecte pour télécharger des modèles et rechercher des mises à jour, les données de diagnostic sont facultatives, et le contenu que vous faites passer par Nativ Connect ou par des outils de services externes quitte le Mac.**',
          'Selon la politique de confidentialité (mise à jour le 27 novembre 2026), les modèles tournent sur vos propres appareils, et Neywa Labs ne stocke pas votre contenu, ne l\'utilise pas, ne s\'en sert pas pour entraîner des modèles d\'IA et ne vend pas de données personnelles. Des données de diagnostic ne peuvent être recueillies qu\'avec consentement, que l\'app Mac demande au premier lancement. La politique cite des informations sur l\'app, macOS et le matériel, des mesures de performance, des journaux d\'erreurs configurés pour exclure le contenu et des événements d\'usage qui incluent le nom du modèle ayant produit chaque réponse, et précise que rien de tout cela ne capture le contenu d\'une session.',
          'La FAQ ajoute que les modèles sont téléchargés directement depuis Hugging Face et que les vérifications de mise à jour atteignent Neywa Labs ou son prestataire de mises à jour, qui peut voir des détails de requête comme l\'adresse IP et la version de l\'app. La politique cite aussi Firebase Remote Config, un service de Google, pour la configuration de l\'app (la requête inclut votre identifiant de compte Nativ Connect si vous êtes connecté, mais aucun contenu), et indique que lorsqu\'un modèle utilise un outil qui récupère des informations en direct, l\'app envoie la requête directement au service concerné, qui reçoit l\'élément recherché et votre adresse IP. Le site utilise l\'analyse PostHog et, selon la politique, ne dépose un identifiant que si vous acceptez le bandeau de cookies.',
          'Nativ Connect (accès anticipé) fait exception à la règle de l\'exécution sur l\'appareil : selon la politique, les requêtes, pièces jointes et réponses circulent entre votre iPhone et votre Mac via un serveur relais hébergé chez Amazon Web Services à Francfort, chiffré en transit mais pas de bout en bout, traité brièvement en mémoire et non conservé (le tableau de conservation de la politique indique 365 jours pour les journaux de connexion de Nativ Connect) ; si vous n\'utilisez pas le relais, aucun contenu ne passe par Nativ Connect.',
          'La politique couvre aussi l\'inscription, les clés de licence et les achats pour les personnes qui créent un compte ou achètent une licence, et les conditions indiquent que des offres payantes comme Nativ Pro pourraient être proposées plus tard. Le dépôt est public et sous licence MIT, le flux de données peut donc en principe être vérifié ; PromptQuorum ne l\'a pas fait, et le fichier de version du dépôt indique toujours 0.4.8.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        content: [
          '**Nativ convient aux propriétaires de Mac Apple Silicon qui veulent une app d\'IA locale gratuite et open source, sans compte.**',
        ],
        items: [
          'Les utilisateurs de Mac qui veulent chat, génération d\'images et dictée dans une seule app qui exécute les modèles sur leur machine.',
          'Les développeurs qui veulent que Claude Code, Codex, Aider ou un éditeur utilisent un modèle local via des points d\'accès compatibles OpenAI ou Anthropic.',
          'Ceux qui veulent parcourir et télécharger des modèles MLX depuis Hugging Face avec des avertissements d\'adéquation mémoire.',
          'Les lecteurs qui préfèrent un projet avec un dépôt public et une licence MIT ; comparez le fichier de version du dépôt avec le build que vous installez.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce qui reste non vérifié',
        content: [
          '**Nativ ne convient pas dans certains cas, et plusieurs points restent non vérifiés.**',
        ],
        items: [
          'Ne convient pas : les utilisateurs de Windows, de Linux ou de Mac Intel. L\'app ne fonctionne que sur Apple Silicon avec macOS 26 ou plus récent.',
          'Ne convient pas : ceux qui ont besoin d\'un long historique. Le dépôt a été créé en juillet 2026, et la page des versions ne liste des builds 1.x que depuis le 2 décembre 2026.',
          'Non vérifié : vitesse, usage mémoire, qualité des réponses et des images, précision de la dictée. PromptQuorum n\'a pas lancé l\'app.',
          'Non vérifié : que rien ne quitte le Mac en dehors des téléchargements de modèles et des vérifications de mise à jour. L\'affirmation vient du développeur ; la politique elle-même cite des événements de diagnostic facultatifs avec noms de modèles, Firebase Remote Config, des outils de services externes et le relais Nativ Connect. PromptQuorum n\'a ni audité le code ni inspecté le trafic réseau.',
          'Non vérifié : ce que couvrirait « Nativ Pro » et si des offres payantes existeront. PromptQuorum n\'a trouvé aucune offre ni aucun prix de ce type sur le site le 23 décembre 2026.',
          'Non vérifié : l\'affirmation du développeur d\'être l\'équipe derrière mlx-vlm et mlx-audio (le README de mlx-vlm décrit Neywa Labs comme la société d\'IA locale derrière Nativ), le nombre de modèles exécutables dans l\'app et le nombre d\'utilisateurs. La couverture indépendante lue par PromptQuorum le 23 décembre 2026 se limite à un billet de blog de Simon Willison (21 juillet 2026), qui écrit que l\'app a repris des modèles MLX déjà présents dans son cache Hugging Face ; PromptQuorum n\'a trouvé aucun test plus long.',
          'Non vérifié : si le DMG est notarisé (la FAQ indique que chaque version l\'est), si le code source des builds 1.x est publié dans le dépôt, et quelle mémoire minimale un modèle donné exige sur votre Mac.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Nativ face aux alternatives',
        itemHeadings: true,
        content: [
          '**Nativ concurrence d\'autres apps de bureau locales et des outils d\'inférence pour Mac ; PromptQuorum ne les a pas comparés en pratique.** Les outils ci-dessous figurent dans l\'annuaire et sont décrits d\'après les avis publiés sur ce site.',
        ],
        columns: ['Outil', 'Selon les sources'],
        rows: [
          { 'Outil': 'Nativ', 'Selon les sources': 'MIT ; Mac uniquement ; gratuit ; serveur MLX intégré' },
          { 'Outil': '[LM Studio](/fr/power-local-llm/lm-studio-review)', 'Selon les sources': 'Propriétaire, gratuit ; Mac/Windows/Linux ; navigateur de modèles' },
          { 'Outil': '[Jan](/fr/power-local-llm/jan-review)', 'Selon les sources': 'Apache 2.0 ; Mac/Windows/Linux ; gratuit ; chat hors ligne' },
          { 'Outil': '[oMLX](/fr/power-local-llm/omlx-review)', 'Selon les sources': 'Apache-2.0 ; Mac ; serveur d\'inférence MLX et CLI' },
          { 'Outil': '[Osaurus](/fr/power-local-llm/osaurus-ai-review)', 'Selon les sources': 'MIT (app Mac) ; Mac/Windows ; gratuit ; Swift sur Mac' },
          { 'Outil': '[Ollama](/fr/power-local-llm/ollama-review)', 'Selon les sources': 'MIT ; Mac/Windows/Linux ; gratuit ; CLI et serveur API' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Nativ est-il gratuit ?',
            a: 'Oui, selon le développeur. Le site indique qu\'il n\'y a pas de compte à créer ni de crédits à acheter, et la FAQ décrit l\'app comme gratuite, sans abonnement, et open source sous licence MIT. Les conditions précisent que si des offres payantes comme Nativ Pro étaient proposées, leur prix, leur facturation et leur résiliation seraient affichés avant l\'achat.',
          },
          {
            q: 'Sur quels Mac Nativ fonctionne-t-il ?',
            a: 'Sur les Mac Apple Silicon (M1 ou plus récent) avec macOS 26 ou plus récent. La FAQ explique que Nativ utilise le framework MLX, qui ne fonctionne pas sur les Mac Intel ; les Mac Intel, Windows et Linux ne sont donc pas pris en charge. PromptQuorum ne l\'a testé sur aucun Mac.',
          },
          {
            q: 'Puis-je utiliser Nativ avec Claude Code ou Codex ?',
            a: 'Oui, selon le développeur. Nativ expose le modèle chargé via des points d\'accès compatibles OpenAI et Anthropic, et sa page Intégrations configure Claude Code, Codex, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code et OpenClaw, ainsi que des éditeurs comme VS Code, Cursor, Zed et JetBrains. PromptQuorum n\'a pas testé cette configuration.',
          },
          {
            q: 'Comment installer Nativ ?',
            a: 'Téléchargez le DMG depuis le site ou la page des versions GitHub et glissez Nativ dans Applications, ou exécutez brew install --cask nativ. La dernière version qui propose un DMG est la v1.0.2 ; l\'app se met ensuite à jour seule via Sparkle. PromptQuorum n\'a pas exécuté l\'installation.',
          },
          {
            q: 'Nativ envoie-t-il mes discussions quelque part ?',
            a: 'Pas par défaut, selon le développeur : discussions, requêtes, fichiers et réponses restent sur votre Mac. L\'app se connecte pour télécharger des modèles depuis Hugging Face et rechercher des mises à jour, et les données de diagnostic, qui incluent le nom du modèle pour chaque réponse mais aucun contenu, ne sont envoyées que si vous y consentez au premier lancement. Si vous utilisez Nativ Connect (accès anticipé) pour discuter depuis un iPhone, la politique indique que le contenu passe par un relais non chiffré de bout en bout. PromptQuorum n\'a pas inspecté le trafic réseau.',
          },
          {
            q: 'Que peut faire Nativ en dehors du chat ?',
            a: 'Selon l\'éditeur, un onglet Images génère et modifie des images avec des modèles d\'image MLX compatibles, une extension audio permet la dictée dans n\'importe quelle application et les notes de réunion avec transcription et résumé, et des modèles vocaux sont pris en charge. PromptQuorum n\'a rien testé de tout cela.',
          },
          {
            q: 'D\'où viennent les modèles de Nativ ?',
            a: 'De Hugging Face, via la bibliothèque de modèles intégrée à l\'application, qui affiche des avertissements si un modèle risque de ne pas tenir dans la mémoire de votre Mac, selon le README. La FAQ parle de modèles ouverts au format MLX ; la documentation du dépôt exclut les fichiers GGUF facultatifs du calcul des tailles de téléchargement, et PromptQuorum n\'a trouvé aucune mention d\'une exécution de modèles GGUF par Nativ. Un jeton Hugging Face est facultatif et ne sert que pour les modèles à accès restreint. Les conditions d\'utilisation précisent que chaque modèle a sa propre licence et que vous devez la respecter.',
          },
          {
            q: 'Nativ fonctionne-t-il hors ligne ?',
            a: 'Selon l\'éditeur, le chat, la dictée et la génération d\'images fonctionnent sans connexion Internet une fois un modèle téléchargé. Les téléchargements de modèles, les dépendances de compilation initiales et la recherche de mises à jour nécessitent toujours le réseau. PromptQuorum n\'a pas testé l\'usage hors ligne.',
          },
          {
            q: 'Que propose l\'API locale de Nativ ?',
            a: 'Selon le README, des points d\'accès compatibles OpenAI pour le chat, les réponses, les images, l\'audio, les embeddings et les modèles, ainsi que des points d\'accès Anthropic Messages, servis par défaut sur 127.0.0.1:8080, avec une clé d\'API facultative pour les routes de gestion. PromptQuorum n\'a pas testé l\'API.',
          },
          {
            q: 'Nativ prend-il en charge les serveurs MCP ?',
            a: 'Oui, selon l\'éditeur : vous pouvez connecter des serveurs MCP et exposer leurs outils au chat, avec un consentement par outil. Le README mentionne aussi des prompts planifiés avec des kits de tâches. PromptQuorum n\'a pas testé la prise en charge de MCP.',
          },
          {
            q: 'Qui édite Nativ, et le projet est-il mature ?',
            a: 'Les conditions d\'utilisation désignent comme prestataire Neywa Labs sp. z o.o. à Cracovie, en Pologne, sous droit polonais. Le dépôt a été créé en juillet 2026 et la page des versions liste la v1.1.0 du 16 décembre 2026 : attendez-vous à des changements. Consultez la page des versions pour connaître la dernière version avant de vous y fier.',
          },
          {
            q: 'Comment Nativ traite-t-il l\'audio de dictée et les autorisations ?',
            a: 'Selon le README, l\'audio brut de dictée est supprimé après cinq minutes et les transcriptions peuvent être exportées en PDF, DOCX ou TXT. Les autorisations du microphone, de l\'accessibilité et de l\'enregistrement d\'écran sont facultatives, et la FAQ indique que vous pouvez en ignorer chacune. PromptQuorum ne l\'a pas vérifié.',
          },
          {
            q: 'Nativ est-il sûr à installer ?',
            a: 'La FAQ indique que chaque version est signée par l\'équipe et notarisée par Apple, que Nativ n\'est pas sur le Mac App Store et que le code source est public sur GitHub sous licence MIT. PromptQuorum n\'a ni vérifié la notarisation, ni analysé le téléchargement, ni audité le code, et le fichier de version du dépôt indique toujours 0.4.8 alors que la page des versions liste des builds 1.x.',
          },
          {
            q: 'Existe-t-il un Nativ Pro ?',
            a: 'Les conditions d\'utilisation (mises à jour le 17 septembre 2026) indiquent que les services sont actuellement gratuits et que si des offres payantes comme Nativ Pro étaient proposées, leurs conditions seraient affichées avant l\'achat. PromptQuorum n\'a trouvé aucune offre ni aucun prix Nativ Pro sur la page d\'accueil ni dans la FAQ le 23 décembre 2026.',
          },
          {
            q: 'De combien de mémoire Nativ a-t-il besoin ?',
            a: 'Aucun minimum propre à l\'app n\'est publié. Le site indique que les petits modèles tournent avec 8 Go et que 16 Go ou plus suffisent pour les modèles de taille moyenne, et la FAQ précise qu\'un modèle a besoin d\'à peu près autant de mémoire que la taille de son fichier, plus une marge pour les longues conversations : choisissez-en un nettement en dessous de la mémoire totale de votre Mac. La page d\'accueil met en avant des modèles de 3,20 Go, 10,28 Go et 19,38 Go. PromptQuorum n\'a pas mesuré l\'usage mémoire.',
          },
          {
            q: 'Qu\'est-ce que Nativ Connect ?',
            a: 'Selon les notes de la version 1.0.0, Nativ Connect (accès anticipé) permet d\'utiliser les modèles de votre Mac depuis un iPhone, et les discussions lancées sur l\'iPhone s\'exécutent sur le Mac ; la connexion via votre navigateur par défaut est facultative et ne sert qu\'à cela. La politique de confidentialité indique que le contenu circule entre les appareils via un relais hébergé chez Amazon Web Services à Francfort, chiffré en transit mais pas de bout en bout, et non conservé ; le tableau de conservation de la politique indique 365 jours pour les journaux de connexion. PromptQuorum ne l\'a pas testé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**Nativ mérite un coup d\'œil si vous possédez un Mac Apple Silicon et voulez une app d\'IA locale gratuite et open source qui réunit chat, images, dictée et une API locale pour les agents de code.**',
          'Sur le papier, elle couvre beaucoup : un serveur MLX intégré, une bibliothèque de modèles Hugging Face avec avertissements d\'adéquation, des points d\'accès compatibles OpenAI et Anthropic, la configuration de dix agents de code et de six éditeurs, une extension audio avec dictée et notes de réunion, des chats de projet et la prise en charge de MCP, plus des fonctions iPhone et multi-Mac en accès anticipé depuis la version 1.0, avec la v1.1.0 parue le 16 décembre 2026.',
          'Les compromis sont réels. Elle ne fonctionne que sur Apple Silicon avec macOS 26 ou plus récent, c\'est un projet jeune, la politique de confidentialité décrit un relais Nativ Connect non chiffré de bout en bout et des événements de diagnostic qui incluent les noms de modèles, et le fichier de version du dépôt indique toujours 0.4.8 alors que la page des versions liste la 1.1.0. PromptQuorum n\'a pas testé l\'app : commencez par un petit modèle, lisez la politique de confidentialité en vigueur et vérifiez que la dictée, la génération d\'images et l\'API conviennent à votre usage avant de vous y fier.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Nativ](https://runnativ.ai) — fonctions, configuration requise, repères mémoire et version, lu le 23 décembre 2026.',
          '[FAQ](https://runnativ.ai/faq) — configuration, installation, confidentialité et intégrations, mise à jour le 4 décembre 2026, lue le 23 décembre 2026.',
          '[Politique de confidentialité](https://runnativ.ai/privacy) — traitement des données, Nativ Connect et données de diagnostic, mise à jour le 27 novembre 2026, lue le 23 décembre 2026.',
          '[Conditions d\'utilisation](https://runnativ.ai/terms) — éditeur, licence et formulation sur les offres payantes, mises à jour le 17 septembre 2026, lues le 23 décembre 2026.',
          '[Dépôt GitHub](https://github.com/Neywa-Labs/nativ) — licence, date de création, fichier de version et commits, lu le 23 décembre 2026.',
          '[README](https://github.com/Neywa-Labs/nativ#readme) — fonctions, installation, configuration et API locale, lu le 23 décembre 2026.',
          '[Versions](https://github.com/Neywa-Labs/nativ/releases) — notes et dates des versions v1.0.0 à v1.1.0, lues le 23 décembre 2026.',
          '[Cask Homebrew](https://formulae.brew.sh/cask/nativ) — version 1.0.2 du cask, lu le 23 décembre 2026.',
          '[Documentation du dépôt](https://github.com/Neywa-Labs/nativ/tree/main/Docs) — pages sur le chat, la voix et les modèles, lues le 23 décembre 2026.',
          '[README de mlx-vlm](https://github.com/Neywa-Labs/mlx-vlm) — déclaration du mainteneur, lu le 23 décembre 2026.',
          '[Blog de Simon Willison](https://simonwillison.net/2026/Jul/21/nativ/) — remarque indépendante sur la détection du cache de modèles, 21 juillet 2026, lu le 23 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur LM Studio](/fr/power-local-llm/lm-studio-review) — une app de bureau avec navigateur de modèles intégré et mode serveur.',
          '[Avis sur Jan](/fr/power-local-llm/jan-review) — une app de chat de bureau open source, pensée pour le hors ligne.',
          '[Avis sur oMLX](/fr/power-local-llm/omlx-review) — un serveur d\'inférence basé sur MLX pour Apple Silicon, avec cache SSD.',
          '[Avis sur Osaurus](/fr/power-local-llm/osaurus-ai-review) — une app Swift native gratuite sous licence MIT pour les Mac Apple Silicon.',
          '[Avis sur Ollama](/fr/power-local-llm/ollama-review) — un outil multiplateforme avec ligne de commande et API locale.',
          '[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d\'IA locale.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nativ-review-hero-es.webp',
    title: 'Reseña de Nativ: app de IA local gratuita y de código abierto para Mac con MLX',
    seoTitle: 'Reseña de Nativ: app de IA local gratis para Mac',
    intro:
      'Nativ es una app de Mac gratuita de Neywa Labs que ejecuta modelos de IA abiertos en Apple Silicon mediante un servidor MLX incluido. Ofrece chat con entrada de imágenes, generación de imágenes, dictado y notas de reuniones, además de una API local compatible con OpenAI y Anthropic que pueden usar los agentes de programación. La versión 1.0 añadió un inicio de sesión opcional para una función de iPhone en acceso anticipado. Esta reseña se basa en el sitio web del desarrollador, su política de privacidad y sus términos, el repositorio de GitHub y sus notas de versión, leídos el 23 de diciembre de 2026. PromptQuorum no ha probado la app.',
    metaDescription:
      'Nativ es una app de Mac gratuita que ejecuta modelos de IA abiertos con MLX en Apple Silicon: chat, imágenes, dictado y API local para agentes de código.',
    twitterDescription:
      'Nativ ejecuta modelos abiertos en tu Mac con MLX: chat, generación de imágenes, dictado y API local para agentes de programación. Gratis, MIT, solo Apple Silicon. Según el desarrollador.',
    audience:
      'Usuarios de Mac con Apple Silicon que quieren una app de IA local gratuita y de código abierto, desarrolladores que conectan agentes de programación a un modelo local y cualquiera que evalúe un proyecto joven de código abierto',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Nativ',
    targetKeywords: [
      'reseña de Nativ',
      'app de IA local para Mac',
      'app MLX Apple Silicon',
      'Nativ Neywa Labs',
      'alternativa a LM Studio para Mac',
      'instalar Nativ',
      'qué es Nativ',
      'Nativ MLX',
      'Nativ Pro',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Nativ es una app de Mac gratuita de Neywa Labs que ejecuta modelos de IA abiertos en Apple Silicon mediante un servidor MLX incluido y añade chat, imágenes, dictado y una API local para agentes de programación, según el desarrollador; PromptQuorum no la ha probado.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué es Nativ y para quién es?',
        answer:
          'Nativ es una app nativa de macOS que incluye un servidor mlx-vlm, una biblioteca de modelos, chat, una pestaña de imágenes, dictado y una API local. Encaja con quienes tienen un Mac con Apple Silicon y quieren IA local sin cuenta, y con desarrolladores que quieren conectar Claude Code, Codex o un editor a un modelo en su propio Mac.',
        bullets: [
          'Gratis y con licencia MIT; solo Mac, Apple Silicon (M1 o posterior), macOS 26 o posterior.',
          'Chat con entrada de imágenes, generación y edición de imágenes, modelos de voz, notas de reuniones y dictado, todo en el Mac según el desarrollador.',
          'Servidor local con endpoints compatibles con OpenAI y Anthropic; asistentes de configuración para agentes de programación y editores concretos.',
          'Los modelos vienen de Hugging Face en formato MLX; la app avisa cuando un modelo puede no caber en tu memoria.',
          'La versión 1.0 (2 de diciembre de 2026) añadió un inicio de sesión opcional para Nativ Connect, una función de iPhone en acceso anticipado; según la política de privacidad (27 de noviembre de 2026), el contenido enviado por ese relé no está cifrado de extremo a extremo.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Resumen', anchor: 'overview' },
      { label: 'Cómo conseguirlo', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Privacidad y flujo de datos', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que sigue sin verificar', anchor: 'who-should-not-use' },
      { label: 'Alternativas', anchor: 'alternatives' },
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
            text: 'Nativ es una app de Mac gratuita y de código abierto que ejecuta modelos de IA abiertos en Apple Silicon y añade chat, imágenes, dictado y una API local para herramientas de programación.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en una app al estilo ChatGPT que funciona en tu propio Mac en lugar de en los servidores de una empresa. Eliges un modelo, se descarga una vez y, después, el chat, el dictado y la generación de imágenes funcionan sin conexión a internet, según el desarrollador.',
          },
        ],
        items: [
          'Gratis, sin cuenta ni suscripción necesarias para la app de Mac, según el desarrollador; los términos indican que, si se ofrecen planes de pago como Nativ Pro, sus condiciones se mostrarán antes de comprar. PromptQuorum no encontró ningún plan ni precio de Nativ Pro en la página de inicio ni en las preguntas frecuentes el 23 de diciembre de 2026.',
          'Funciona solo en Mac con Apple Silicon (M1 o posterior) y macOS 26 o posterior; MLX no funciona en Mac con Intel.',
          'Funciones: chat con entrada de imágenes, generación y edición de imágenes, modelos de voz, dictado en cualquier app, notas de reuniones, prompts programados y servidores MCP con consentimiento por herramienta.',
          'Las versiones 1.0 y posteriores añaden Nativ Connect (acceso anticipado: usar los modelos del Mac desde un iPhone, inicio de sesión opcional) y Nativ Distributed (acceso anticipado: repartir un modelo entre varios Mac conectados por Thunderbolt), según las notas de versión.',
          'Un servidor local en el puerto 8080 ofrece endpoints compatibles con OpenAI y Anthropic, y la app configura agentes de programación como Claude Code, Codex, OpenCode, Aider y Goose para usarlo.',
          'PromptQuorum no ha probado la app. Según la política de privacidad (27 de noviembre de 2026), el contenido enviado por el relé de Nativ Connect en Fráncfort se cifra en tránsito pero no de extremo a extremo, y los eventos de diagnóstico incluyen el nombre del modelo; el archivo de versión del repositorio sigue indicando 0.4.8 mientras la página de versiones lista compilaciones 1.x.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Según la política de privacidad, Neywa Labs no almacena ni usa tus chats, prompts, archivos ni resultados, y los datos de diagnóstico solo se recogen con tu consentimiento, que la app de Mac pide en el primer inicio. Aun así, la app se conecta a internet para descargar modelos de Hugging Face y buscar actualizaciones.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Resumen',
        content: [
          '**Nativ es una app de Mac en SwiftUI que envuelve un servidor mlx-vlm incluido y el entorno de ejecución MLX, de modo que los modelos abiertos funcionan en Apple Silicon sin configurar un servidor aparte.**',
          'El proyecto se desarrolla en [github.com/Neywa-Labs/nativ](https://github.com/Neywa-Labs/nativ) a cargo de [Neywa Labs](https://neywalabs.ai), una empresa que los términos de uso nombran como Neywa Labs sp. z o.o., en Cracovia (Polonia). El desarrollador se describe como el equipo detrás de las bibliotecas de código abierto mlx-vlm y mlx-audio, y el README de mlx-vlm describe a Neywa Labs como la empresa de IA local detrás de Nativ. El repositorio se creó en julio de 2026. GitHub lista la versión v1.1.0 del 16 de diciembre de 2026, la v1.0.0 del 2 de diciembre de 2026 y la v0.4.8 del 23 de noviembre de 2026, así que las versiones siguen apareciendo y no se aplica ninguna advertencia de proyecto inactivo. Según las notas de la v1.1.0, Nativ incluye ahora MLX-VLM 0.8.5.',
          'Según el README, que sigue describiendo las funciones de la serie 0.4, la app combina una ventana de chat, una biblioteca de modelos, una pestaña de imágenes, una extensión de audio para dictado y notas de reuniones, una página para desarrolladores con la API local, analíticas, un monitor del sistema y controles en la barra de menús. También permite abrir documentos, código y páginas web en un panel de trabajo junto al chat.',
          'El 23 de diciembre de 2026, el archivo project.yml del repositorio seguía indicando la versión 0.4.8 y el último cambio en el código de la app era del 16 de noviembre de 2026; los commits posteriores en main solo actualizan datos de descargas y estrellas. La página de versiones lista de la v1.0.0 a la v1.1.0, y las preguntas frecuentes dicen que el código fuente es público en GitHub con licencia MIT. PromptQuorum no comprobó si el código fuente de las compilaciones 1.x está publicado.',
          'Estas descripciones son afirmaciones del desarrollador. PromptQuorum no ha ejecutado la app y no ha comprobado la velocidad, la calidad de las respuestas, la calidad de las imágenes ni la precisión del dictado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Nativ se instala como cualquier app de Mac: descarga el DMG y arrástralo a Aplicaciones, o usa Homebrew.**',
          'La última versión cuya página ofrece una descarga es la v1.0.2 (Nativ-1.0.2.dmg, 7 de diciembre de 2026); la v1.1.0 (16 de diciembre de 2026) no lista ningún archivo. El sitio web y el cask de Homebrew muestran la versión 1.0.2. El README da un comando de Homebrew y, tras la instalación, la app se actualiza sola mediante Sparkle, según el README. Las preguntas frecuentes dicen que cada versión está firmada y notarizada por Apple y que Nativ no está en la Mac App Store.',
        ],
        columns: ['Vía', 'Cómo conseguirlo'],
        rows: [
          { 'Vía': '[DMG](https://github.com/Neywa-Labs/nativ/releases/latest)', 'Cómo conseguirlo': 'Descargar y arrastrar Nativ a Aplicaciones' },
          { 'Vía': '[Sitio web](https://runnativ.ai)', 'Cómo conseguirlo': 'Botón «Download for macOS»' },
          { 'Vía': 'Homebrew', 'Cómo conseguirlo': 'brew install --cask nativ' },
          { 'Vía': '[Código fuente](https://github.com/Neywa-Labs/nativ)', 'Cómo conseguirlo': 'make xcode-generate, make xcode-run (requiere Xcode)' },
        ],
        note: 'En el primer inicio, el README enumera pasos opcionales: elegir o descargar un modelo, definir una clave de API para el servidor y conceder ahora o más tarde los permisos de micrófono, accesibilidad y grabación de pantalla. PromptQuorum no ejecutó el instalador, no analizó la descarga ni comprobó la notarización.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**Nativ necesita un Mac con Apple Silicon (M1 o posterior), macOS 26 o posterior y suficiente memoria unificada para el modelo que elijas.**',
          'La lista procede del README y de las preguntas frecuentes, que explican que MLX no funciona en Mac con Intel. No se publica un mínimo de memoria de la propia app. El sitio web indica que los modelos pequeños funcionan con 8 GB y que 16 GB o más bastan para modelos medianos, y las preguntas frecuentes dicen que un modelo necesita aproximadamente tanta memoria como el tamaño de su archivo, más un margen para conversaciones largas. La página de inicio destaca modelos de 3,20 GB, 10,28 GB y 19,38 GB, y la biblioteca de modelos muestra avisos de si un modelo cabe en tu Mac. PromptQuorum no midió el uso de memoria ni la velocidad.',
        ],
        columns: ['Elemento', 'Dato indicado'],
        rows: [
          { 'Elemento': 'Chip', 'Dato indicado': 'Apple Silicon (M1 o posterior)' },
          { 'Elemento': 'Sistema operativo', 'Dato indicado': 'macOS 26 o posterior' },
          { 'Elemento': 'Memoria', 'Dato indicado': 'Memoria unificada suficiente para el modelo' },
          { 'Elemento': 'Guía de memoria', 'Dato indicado': 'Tamaño del archivo del modelo, más margen' },
          { 'Elemento': 'Internet', 'Dato indicado': 'Solo para descargar modelos y actualizar' },
          { 'Elemento': 'Token de Hugging Face', 'Dato indicado': 'Opcional, para modelos restringidos' },
          { 'Elemento': 'Compilar desde el código', 'Dato indicado': 'Xcode, xcodegen, Python 3' },
        ],
        note: 'Según el README, la descarga de modelos y las dependencias de la primera compilación siguen necesitando acceso a la red. Los permisos opcionales (micrófono, accesibilidad, grabación de pantalla) activan el dictado, la captura de reuniones y las capturas de pantalla, y las preguntas frecuentes indican que puedes omitir cualquiera de ellos.',
      },
      features: {
        id: 'features',
        title: 'Funciones',
        content: [
          '**El núcleo de Nativ es una app de chat local con gestor de modelos, rodeada de imágenes, audio, una API local e integraciones con agentes.** Todo lo siguiente son afirmaciones del desarrollador, tomadas del README, la documentación del repositorio, las preguntas frecuentes y las notas de versión.',
        ],
        items: [
          'Chat y visión: conversaciones en streaming, imágenes adjuntas, salida de razonamiento, métricas de respuesta e historial de chat persistente, con varias ventanas independientes que comparten un servidor.',
          'Imágenes: una pestaña dedicada que genera y edita imágenes con modelos de imagen MLX compatibles.',
          'Biblioteca de modelos: explorar y descargar modelos compatibles de Hugging Face con avisos de ajuste a la memoria, mover la caché a una unidad APFS externa y precargar a la vez modelos de lenguaje, imagen, voz y embeddings.',
          'API local: endpoints compatibles con OpenAI para chat, respuestas, imágenes, audio, embeddings y modelos, más endpoints de Anthropic Messages, por defecto en 127.0.0.1:8080, con una clave de API opcional para las rutas de administración.',
          'Integraciones con herramientas de programación: configuración de Codex, Claude Code, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code y OpenClaw, y de VS Code, Cursor, Zed, JetBrains, Cline y Continue.',
          'Extensión de audio: dictado en cualquier app (que se puede iniciar diciendo «hey nativ»), historial de transcripciones, notas de reuniones con transcripción y resumen, grabación de reuniones a demanda y, según las notas de la v1.1.0, dictado en directo y subtítulos de reuniones en directo; exportación a PDF, DOCX o TXT; el audio bruto del dictado se borra a los cinco minutos.',
          'Servidores MCP con consentimiento por herramienta, prompts programados con kits de tareas, una biblioteca de artefactos con búsqueda semántica, un monitor del sistema y controles avanzados de inferencia como la cuantización de la caché KV y la decodificación especulativa.',
          'Chats de proyecto: los chats pueden leer y buscar archivos en una carpeta de proyecto autorizada, con un panel de trabajo compartido para documentos, código y sitios web y, según la documentación del repositorio, un worktree de Git independiente opcional para cada chat.',
          'Versión 1.x: las notas de versión citan Nativ Connect (acceso anticipado, usa los modelos de tu Mac desde un iPhone, inicio de sesión opcional), Nativ Distributed (acceso anticipado, reparte un modelo entre Mac conectados por Thunderbolt), la navegación con un nivel de acceso a tu elección y la búsqueda en documentos y grabaciones guardados desde el chat.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y flujo de datos',
        content: [
          '**Según el desarrollador, tus chats, prompts, archivos y resultados se quedan en tu Mac; la app se conecta para descargar modelos y buscar actualizaciones, los datos de diagnóstico son opcionales, y el contenido que envías por Nativ Connect o por herramientas con servicios externos sale del Mac.**',
          'Según la política de privacidad (actualizada el 27 de noviembre de 2026), los modelos se ejecutan en tus propios dispositivos, y Neywa Labs no almacena tu contenido, no lo usa, no lo emplea para entrenar modelos de IA y no vende datos personales. Los datos de diagnóstico solo pueden recogerse con consentimiento, que la app de Mac pide en el primer inicio. La política enumera información de la app, de macOS y del hardware, cifras de rendimiento, registros de errores configurados para excluir contenido y eventos de uso que incluyen el nombre del modelo que produjo cada respuesta, y dice que nada de eso captura el contenido de una sesión.',
          'Las preguntas frecuentes añaden que los modelos se descargan directamente de Hugging Face y que las comprobaciones de actualización llegan a Neywa Labs o a su proveedor de actualizaciones, que puede ver datos de la solicitud como la dirección IP y la versión de la app. La política también nombra Firebase Remote Config, un servicio de Google, para la configuración de la app (la solicitud incluye tu identificador de cuenta de Nativ Connect si has iniciado sesión, pero ningún contenido) y dice que, cuando un modelo usa una herramienta que obtiene información en directo, la app envía la solicitud directamente al servicio, que recibe el elemento consultado y tu dirección IP. El sitio web usa analíticas de PostHog y, según la política, solo guarda un identificador si aceptas el banner de cookies.',
          'Nativ Connect (acceso anticipado) es la excepción a la regla de que todo queda en el dispositivo: según la política, los prompts, adjuntos y respuestas viajan entre tu iPhone y tu Mac a través de un servidor relé alojado en Amazon Web Services en Fráncfort, cifrado en tránsito pero no de extremo a extremo, tratado brevemente en memoria y no conservado (la tabla de conservación de la política indica 365 días para los registros de conexión de Nativ Connect); si no usas el relé, ningún contenido pasa por Nativ Connect.',
          'La política también cubre el registro, las claves de licencia y las compras para quienes crean una cuenta o compran una licencia, y los términos dicen que podrían ofrecerse más adelante planes de pago como Nativ Pro. El repositorio es público y tiene licencia MIT, así que el flujo de datos se puede revisar en principio; PromptQuorum no lo ha hecho, y el archivo de versión del repositorio sigue indicando 0.4.8.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        content: [
          '**Nativ encaja con quienes tienen un Mac con Apple Silicon y quieren una app de IA local gratuita y de código abierto, sin cuenta.**',
        ],
        items: [
          'Usuarios de Mac que quieren chat, generación de imágenes y dictado en una sola app que ejecuta los modelos en su propio equipo.',
          'Desarrolladores que quieren que Claude Code, Codex, Aider o un editor usen un modelo local mediante endpoints compatibles con OpenAI o Anthropic.',
          'Quienes quieren explorar y descargar modelos MLX de Hugging Face con avisos de ajuste a la memoria.',
          'Lectores que prefieren un proyecto con repositorio público y licencia MIT; compara el archivo de versión del repositorio con la compilación que instales.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que sigue sin verificar',
        content: [
          '**Nativ no encaja en algunas situaciones, y varios detalles siguen sin verificar.**',
        ],
        items: [
          'No encaja: usuarios de Windows, Linux o Mac con Intel. La app funciona solo en Apple Silicon con macOS 26 o posterior.',
          'No encaja: quienes necesitan un historial largo. El repositorio se creó en julio de 2026 y la página de versiones lista compilaciones 1.x solo desde el 2 de diciembre de 2026.',
          'Sin verificar: velocidad, uso de memoria, calidad de las respuestas, calidad de las imágenes y precisión del dictado. PromptQuorum no ha ejecutado la app.',
          'Sin verificar: que nada salga del Mac aparte de las descargas de modelos y las comprobaciones de actualización. La afirmación es del desarrollador; la propia política enumera eventos de diagnóstico opcionales con nombres de modelo, Firebase Remote Config, herramientas con servicios externos y el relé de Nativ Connect. PromptQuorum no auditó el código ni inspeccionó el tráfico de red.',
          'Sin verificar: qué incluiría «Nativ Pro» y si habrá planes de pago. PromptQuorum no encontró ningún plan ni precio de ese tipo en el sitio web el 23 de diciembre de 2026.',
          'Sin verificar: la afirmación del desarrollador de ser el equipo detrás de mlx-vlm y mlx-audio (el README de mlx-vlm describe a Neywa Labs como la empresa de IA local detrás de Nativ), el número de modelos que funcionan en la app y las cifras de usuarios. La cobertura independiente que PromptQuorum leyó el 23 de diciembre de 2026 es una entrada de blog de Simon Willison (21 de julio de 2026), que escribió que la app detectó modelos MLX ya presentes en su caché de Hugging Face; PromptQuorum no encontró ninguna prueba más larga.',
          'Sin verificar: si el DMG está notarizado (las preguntas frecuentes dicen que cada versión lo está), si el código fuente de las compilaciones 1.x está publicado en el repositorio y qué memoria mínima necesita un modelo concreto en tu Mac.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Nativ frente a las alternativas',
        itemHeadings: true,
        content: [
          '**Nativ compite con otras apps de escritorio locales y herramientas de inferencia para Mac; PromptQuorum no las ha comparado en la práctica.** Las herramientas siguientes están en el directorio y se describen a partir de las reseñas de este sitio.',
        ],
        columns: ['Herramienta', 'Según las fuentes'],
        rows: [
          { 'Herramienta': 'Nativ', 'Según las fuentes': 'MIT; solo Mac; gratis; servidor MLX incluido' },
          { 'Herramienta': '[LM Studio](/es/power-local-llm/lm-studio-review)', 'Según las fuentes': 'Propietario, gratis; Mac/Windows/Linux; explorador de modelos' },
          { 'Herramienta': '[Jan](/es/power-local-llm/jan-review)', 'Según las fuentes': 'Apache 2.0; Mac/Windows/Linux; gratis; chat sin conexión' },
          { 'Herramienta': '[oMLX](/es/power-local-llm/omlx-review)', 'Según las fuentes': 'Apache-2.0; Mac; servidor de inferencia MLX y CLI' },
          { 'Herramienta': '[Osaurus](/es/power-local-llm/osaurus-ai-review)', 'Según las fuentes': 'MIT (app de Mac); Mac/Windows; gratis; Swift en Mac' },
          { 'Herramienta': '[Ollama](/es/power-local-llm/ollama-review)', 'Según las fuentes': 'MIT; Mac/Windows/Linux; gratis; CLI y servidor API' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Nativ es gratis?',
            a: 'Sí, según el desarrollador. El sitio web dice que no hay cuentas que crear ni créditos que comprar, y las preguntas frecuentes describen la app como gratuita, sin suscripción y de código abierto con licencia MIT. Los términos indican que, si se ofrecen planes de pago como Nativ Pro, su precio, facturación y cancelación se mostrarán antes de comprar.',
          },
          {
            q: '¿En qué Mac funciona Nativ?',
            a: 'En Mac con Apple Silicon (M1 o posterior) con macOS 26 o posterior. Las preguntas frecuentes explican que Nativ usa el framework MLX, que no funciona en Mac con Intel, así que no se admiten Mac con Intel, Windows ni Linux. PromptQuorum no lo ha probado en ningún Mac.',
          },
          {
            q: '¿Puedo usar Nativ con Claude Code o Codex?',
            a: 'Sí, según el desarrollador. Nativ sirve el modelo cargado mediante endpoints compatibles con OpenAI y Anthropic, y su página de integraciones configura Claude Code, Codex, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code y OpenClaw, además de editores como VS Code, Cursor, Zed y JetBrains. PromptQuorum no ha probado la configuración.',
          },
          {
            q: '¿Cómo instalo Nativ?',
            a: 'Descarga el DMG desde el sitio web o la página de versiones de GitHub y arrastra Nativ a Aplicaciones, o ejecuta brew install --cask nativ. La última versión que ofrece un DMG es la v1.0.2; después la app se actualiza sola mediante Sparkle. PromptQuorum no ejecutó la instalación.',
          },
          {
            q: '¿Nativ envía mis chats a algún sitio?',
            a: 'No por defecto, según el desarrollador: chats, prompts, archivos y respuestas se quedan en tu Mac. La app se conecta para descargar modelos de Hugging Face y buscar actualizaciones, y los datos de diagnóstico, que incluyen el nombre del modelo de cada respuesta pero ningún contenido, solo se envían si das tu consentimiento en el primer inicio. Si usas Nativ Connect (acceso anticipado) para chatear desde un iPhone, la política indica que el contenido pasa por un relé que no está cifrado de extremo a extremo. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
          {
            q: '¿Qué puede hacer Nativ además del chat?',
            a: 'Según el proveedor, una pestaña Imágenes genera y edita imágenes con modelos de imagen MLX compatibles, una extensión de audio ofrece dictado en cualquier app y notas de reuniones con transcripción y resumen, y admite modelos de voz. PromptQuorum no ha probado nada de esto.',
          },
          {
            q: '¿De dónde salen los modelos de Nativ?',
            a: 'De Hugging Face, mediante la biblioteca de modelos de la app, que muestra avisos si un modelo puede no caber en la memoria de tu Mac, según el README. Las preguntas frecuentes hablan de modelos abiertos en formato MLX; la documentación del repositorio excluye los archivos GGUF opcionales de los tamaños de descarga, y PromptQuorum no encontró ninguna afirmación de que Nativ ejecute modelos GGUF. El token de Hugging Face es opcional y solo hace falta para modelos con acceso restringido. Los términos de uso indican que cada modelo tiene su propia licencia y que eres responsable de cumplirla.',
          },
          {
            q: '¿Nativ funciona sin conexión?',
            a: 'Según el proveedor, el chat, el dictado y la generación de imágenes funcionan sin conexión a internet una vez descargado un modelo. Las descargas de modelos, las dependencias de compilación iniciales y la búsqueda de actualizaciones siguen necesitando red. PromptQuorum no ha probado el uso sin conexión.',
          },
          {
            q: '¿Qué ofrece la API local de Nativ?',
            a: 'Según el README, endpoints compatibles con OpenAI para chat, respuestas, imágenes, audio, embeddings y modelos, además de endpoints de Anthropic Messages, servidos por defecto en 127.0.0.1:8080, con una clave de API opcional para las rutas de gestión. PromptQuorum no ha probado la API.',
          },
          {
            q: '¿Nativ admite servidores MCP?',
            a: 'Sí, según el proveedor: puedes conectar servidores MCP y exponer sus herramientas al chat, con consentimiento por herramienta. El README también menciona prompts programados con kits de tareas. PromptQuorum no ha probado la compatibilidad con MCP.',
          },
          {
            q: '¿Quién crea Nativ y qué tan maduro es?',
            a: 'Los términos de uso nombran como proveedor a Neywa Labs sp. z o.o. en Cracovia, Polonia, bajo derecho polaco. El repositorio se creó en julio de 2026 y la página de versiones lista la v1.1.0 del 16 de diciembre de 2026, así que espera cambios. Consulta la página de versiones para ver la última antes de confiar en él.',
          },
          {
            q: '¿Cómo trata Nativ el audio del dictado y los permisos?',
            a: 'Según el README, el audio bruto del dictado se elimina a los cinco minutos y las transcripciones se pueden exportar a PDF, DOCX o TXT. Los permisos de micrófono, accesibilidad y grabación de pantalla son opcionales, y las preguntas frecuentes indican que puedes omitir cualquiera. PromptQuorum no lo ha comprobado.',
          },
          {
            q: '¿Es seguro instalar Nativ?',
            a: 'Las preguntas frecuentes dicen que cada versión está firmada por el equipo y notarizada por Apple, que Nativ no está en la Mac App Store y que el código fuente es público en GitHub con licencia MIT. PromptQuorum no comprobó la notarización, no analizó la descarga ni auditó el código, y el archivo de versión del repositorio sigue indicando 0.4.8 mientras la página de versiones lista compilaciones 1.x.',
          },
          {
            q: '¿Existe un Nativ Pro?',
            a: 'Los términos de uso (actualizados el 17 de septiembre de 2026) dicen que los servicios son actualmente gratuitos y que, si se ofrecen planes de pago como Nativ Pro, sus condiciones se mostrarán antes de comprar. PromptQuorum no encontró ningún plan ni precio de Nativ Pro en la página de inicio ni en las preguntas frecuentes el 23 de diciembre de 2026.',
          },
          {
            q: '¿Cuánta memoria necesita Nativ?',
            a: 'No se publica un mínimo propio de la app. El sitio web indica que los modelos pequeños funcionan con 8 GB y que 16 GB o más bastan para modelos medianos, y las preguntas frecuentes dicen que un modelo necesita aproximadamente tanta memoria como el tamaño de su archivo, más un margen para conversaciones largas, así que elige uno muy por debajo de la memoria total de tu Mac. La página de inicio destaca modelos de 3,20 GB, 10,28 GB y 19,38 GB. PromptQuorum no ha medido el uso de memoria.',
          },
          {
            q: '¿Qué es Nativ Connect?',
            a: 'Según las notas de la versión 1.0.0, Nativ Connect (acceso anticipado) permite usar los modelos de tu Mac desde un iPhone, y los chats iniciados en el iPhone se ejecutan en el Mac; iniciar sesión con tu navegador predeterminado es opcional y solo hace falta para esto. La política de privacidad dice que el contenido viaja entre los dispositivos a través de un relé alojado en Amazon Web Services en Fráncfort, cifrado en tránsito pero no de extremo a extremo, y no se conserva; la tabla de conservación de la política indica 365 días para los registros de conexión. PromptQuorum no lo ha probado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          '**Nativ merece una mirada si tienes un Mac con Apple Silicon y quieres una app de IA local gratuita y de código abierto que reúna chat, imágenes, dictado y una API local para agentes de programación.**',
          'Sobre el papel cubre mucho: un servidor MLX incluido, una biblioteca de modelos de Hugging Face con avisos de ajuste, endpoints compatibles con OpenAI y Anthropic, configuración para diez agentes de programación y seis editores, una extensión de audio con dictado y notas de reuniones, chats de proyecto y compatibilidad con MCP, además de funciones de iPhone y de varios Mac en acceso anticipado desde la versión 1.0, con la v1.1.0 del 16 de diciembre de 2026.',
          'Las contrapartidas son reales. Funciona solo en Apple Silicon con macOS 26 o posterior, es un proyecto joven, la política de privacidad describe un relé de Nativ Connect sin cifrado de extremo a extremo y eventos de diagnóstico que incluyen nombres de modelo, y el archivo de versión del repositorio sigue indicando 0.4.8 aunque la página de versiones lista la 1.1.0. PromptQuorum no ha probado la app: empieza con un modelo pequeño, lee la política de privacidad vigente y comprueba que el dictado, la generación de imágenes y la API sirven para tu uso antes de fiarte de ella.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Nativ](https://runnativ.ai) — funciones, requisitos, guía de memoria y versión, leído el 23 de diciembre de 2026.',
          '[Preguntas frecuentes](https://runnativ.ai/faq) — requisitos, instalación, privacidad e integraciones, actualizadas el 4 de diciembre de 2026, leídas el 23 de diciembre de 2026.',
          '[Política de privacidad](https://runnativ.ai/privacy) — tratamiento de datos, Nativ Connect y datos de diagnóstico, actualizada el 27 de noviembre de 2026, leída el 23 de diciembre de 2026.',
          '[Términos de uso](https://runnativ.ai/terms) — proveedor, licencia y redacción sobre planes de pago, actualizados el 17 de septiembre de 2026, leídos el 23 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/Neywa-Labs/nativ) — licencia, fecha de creación, archivo de versión y commits, leído el 23 de diciembre de 2026.',
          '[README](https://github.com/Neywa-Labs/nativ#readme) — funciones, instalación, requisitos y API local, leído el 23 de diciembre de 2026.',
          '[Versiones](https://github.com/Neywa-Labs/nativ/releases) — notas y fechas de las versiones v1.0.0 a v1.1.0, leídas el 23 de diciembre de 2026.',
          '[Cask de Homebrew](https://formulae.brew.sh/cask/nativ) — versión 1.0.2 del cask, leído el 23 de diciembre de 2026.',
          '[Documentación del repositorio](https://github.com/Neywa-Labs/nativ/tree/main/Docs) — páginas sobre chat, voz y modelos, leídas el 23 de diciembre de 2026.',
          '[README de mlx-vlm](https://github.com/Neywa-Labs/mlx-vlm) — declaración del mantenedor, leído el 23 de diciembre de 2026.',
          '[Blog de Simon Willison](https://simonwillison.net/2026/Jul/21/nativ/) — observación independiente sobre la detección de la caché de modelos, 21 de julio de 2026, leído el 23 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una app de escritorio con explorador de modelos integrado y modo servidor.',
          '[Reseña de Jan](/es/power-local-llm/jan-review) — una app de chat de escritorio de código abierto, pensada para usarse sin conexión.',
          '[Reseña de oMLX](/es/power-local-llm/omlx-review) — un servidor de inferencia basado en MLX para Apple Silicon con caché en SSD.',
          '[Reseña de Osaurus](/es/power-local-llm/osaurus-ai-review) — una app nativa en Swift, gratuita y con licencia MIT, para Mac con Apple Silicon.',
          '[Reseña de Ollama](/es/power-local-llm/ollama-review) — un ejecutor multiplataforma con línea de comandos y API local.',
          '[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nativ-review-hero-pt.webp',
    title: 'Análise do Nativ: app de IA local gratuito e de código aberto para Mac com MLX',
    seoTitle: 'Análise do Nativ: app de IA local grátis para Mac',
    intro:
      'O Nativ é um app de Mac gratuito da Neywa Labs que executa modelos de IA abertos no Apple Silicon por meio de um servidor MLX incluído. Ele oferece chat com entrada de imagens, geração de imagens, ditado e notas de reuniões, além de uma API local compatível com OpenAI e Anthropic que agentes de programação podem usar. A versão 1.0 acrescentou um login opcional para um recurso de iPhone em acesso antecipado. Esta análise se baseia no site do desenvolvedor, na política de privacidade e nos termos de uso, no repositório do GitHub e nas notas de versão, lidos em 23 de dezembro de 2026. A PromptQuorum não testou o app.',
    metaDescription:
      'O Nativ é um app de Mac gratuito que executa modelos de IA abertos com MLX no Apple Silicon: chat, imagens, ditado e API local para agentes de programação.',
    twitterDescription:
      'O Nativ executa modelos abertos no seu Mac com MLX: chat, geração de imagens, ditado e API local para agentes de programação. Grátis, MIT, só Apple Silicon. Segundo o desenvolvedor.',
    audience:
      'Usuários de Mac com Apple Silicon que querem um app de IA local gratuito e de código aberto, desenvolvedores que apontam agentes de programação para um modelo local e quem avalia um projeto jovem de código aberto',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Nativ',
    targetKeywords: [
      'análise do Nativ',
      'app de IA local para Mac',
      'app MLX Apple Silicon',
      'Nativ Neywa Labs',
      'alternativa ao LM Studio no Mac',
      'instalar o Nativ',
      'o que é o Nativ',
      'Nativ MLX',
      'Nativ Pro',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**O Nativ é um app de Mac gratuito da Neywa Labs que executa modelos de IA abertos no Apple Silicon com servidor MLX incluído, chat, imagens, ditado e API local para agentes de programação, segundo o desenvolvedor; a PromptQuorum não o testou.**',
    quickAnswerTop: {
      pt: {
        question: 'O que é o Nativ e para quem ele serve?',
        answer:
          'O Nativ é um app nativo de macOS que reúne um servidor mlx-vlm, uma biblioteca de modelos, chat, uma aba de imagens, ditado e uma API local. Serve para quem tem um Mac com Apple Silicon e quer IA local sem conta, e para desenvolvedores que querem conectar o Claude Code, o Codex ou um editor a um modelo no próprio Mac.',
        bullets: [
          'Grátis e com licença MIT; só Mac, Apple Silicon (M1 ou mais recente), macOS 26 ou mais recente.',
          'Chat com entrada de imagens, geração e edição de imagens, modelos de voz, notas de reuniões e ditado, tudo no Mac segundo o desenvolvedor.',
          'Servidor local com endpoints compatíveis com OpenAI e Anthropic; assistentes de configuração para agentes de programação e editores citados.',
          'Os modelos vêm do Hugging Face em formato MLX; o app avisa quando um modelo pode não caber na sua memória.',
          'A versão 1.0 (2 de dezembro de 2026) acrescentou um login opcional para o Nativ Connect, um recurso de iPhone em acesso antecipado; segundo a política de privacidade (27 de novembro de 2026), o conteúdo enviado por esse relé não tem criptografia de ponta a ponta.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Visão geral', anchor: 'overview' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Privacidade e fluxo de dados', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que continua sem verificação', anchor: 'who-should-not-use' },
      { label: 'Alternativas', anchor: 'alternatives' },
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
            text: 'O Nativ é um app de Mac gratuito e de código aberto que executa modelos de IA abertos no Apple Silicon e acrescenta chat, imagens, ditado e uma API local para ferramentas de programação.',
          },
          {
            type: 'plain-terms',
            text: 'Pense em um app no estilo ChatGPT que roda no seu próprio Mac, e não nos servidores de uma empresa. Você escolhe um modelo, ele é baixado uma vez e, depois disso, chat, ditado e geração de imagens funcionam sem conexão com a internet, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Gratuito e sem conta nem assinatura no app de Mac, segundo o desenvolvedor; os termos citam possíveis planos pagos, como o Nativ Pro. A PromptQuorum não encontrou plano nem preço do Nativ Pro em 23 de dezembro de 2026.',
          'Roda apenas em Macs com Apple Silicon (M1 ou mais recente) e macOS 26 ou mais recente; o MLX não roda em Macs com Intel.',
          'Recursos: chat com entrada de imagens, geração e edição de imagens, modelos de voz, ditado em qualquer app, notas de reuniões, prompts agendados e servidores MCP com consentimento por ferramenta.',
          'As versões 1.0 e posteriores acrescentam o Nativ Connect (acesso antecipado: usar os modelos do Mac a partir de um iPhone, login opcional) e o Nativ Distributed (acesso antecipado: dividir um modelo entre vários Macs conectados por Thunderbolt), segundo as notas de versão.',
          'Um servidor local na porta 8080 oferece endpoints compatíveis com OpenAI e Anthropic, e o app configura agentes de programação como Claude Code, Codex, OpenCode, Aider e Goose para usá-lo.',
          'A PromptQuorum não testou o app. Segundo a política de privacidade (27 de novembro de 2026), o conteúdo enviado pelo relé do Nativ Connect em Frankfurt é criptografado em trânsito, mas não de ponta a ponta, e os eventos de diagnóstico incluem o nome do modelo; o arquivo de versão do repositório ainda indica 0.4.8, embora a página de versões liste compilações 1.x.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Segundo a política de privacidade, a Neywa Labs não armazena nem usa seus chats, prompts, arquivos e resultados, e os dados de diagnóstico só são coletados com o seu consentimento, que o app de Mac pede na primeira abertura. Mesmo assim, o app se conecta à internet para baixar modelos do Hugging Face e verificar atualizações.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Visão geral',
        content: [
          '**O Nativ é um app de Mac em SwiftUI que encapsula um servidor mlx-vlm incluído e o ambiente de execução MLX, de modo que modelos abertos rodam no Apple Silicon sem um servidor separado para configurar.**',
          'O projeto é desenvolvido às claras em [github.com/Neywa-Labs/nativ](https://github.com/Neywa-Labs/nativ) pela [Neywa Labs](https://neywalabs.ai), empresa que os termos de uso nomeiam como Neywa Labs sp. z o.o., em Cracóvia, na Polônia. O desenvolvedor se descreve como a equipe por trás das bibliotecas de código aberto mlx-vlm e mlx-audio, e o README do mlx-vlm descreve a Neywa Labs como a empresa de IA local por trás do Nativ. O repositório foi criado em julho de 2026. O GitHub lista a versão v1.1.0 de 16 de dezembro de 2026, a v1.0.0 de 2 de dezembro de 2026 e a v0.4.8 de 23 de novembro de 2026; ou seja, as versões continuam saindo e não se aplica aviso de projeto inativo. Segundo as notas da v1.1.0, o Nativ agora inclui o MLX-VLM 0.8.5.',
          'Segundo o README, que ainda descreve os recursos da série 0.4, o app combina uma janela de chat, uma biblioteca de modelos, uma aba de imagens, uma extensão de áudio para ditado e notas de reuniões, uma página de desenvolvedor com a API local, análises, um monitor do sistema e controles na barra de menus. Também permite abrir documentos, código e páginas da web em um painel de trabalho ao lado do chat.',
          'Em 23 de dezembro de 2026, o arquivo project.yml do repositório ainda indicava a versão 0.4.8 e a última alteração no código do app era de 16 de novembro de 2026; os commits posteriores em main só atualizam dados de downloads e estrelas. A página de versões lista da v1.0.0 à v1.1.0, e as perguntas frequentes dizem que o código-fonte é público no GitHub com licença MIT. A PromptQuorum não verificou se o código-fonte das compilações 1.x está publicado.',
          'Estas descrições são afirmações do desenvolvedor. A PromptQuorum não executou o app e não verificou velocidade, qualidade das respostas, qualidade das imagens nem precisão do ditado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Você instala o Nativ como qualquer app de Mac: baixe o DMG e arraste para Aplicativos, ou use o Homebrew.**',
          'A versão mais recente cuja página oferece um download é a v1.0.2 (Nativ-1.0.2.dmg, 7 de dezembro de 2026); a v1.1.0 (16 de dezembro de 2026) não lista nenhum arquivo. O site e o cask do Homebrew mostram a versão 1.0.2. O README dá um comando do Homebrew e, depois da instalação, o app se atualiza sozinho pelo Sparkle, segundo o README. As perguntas frequentes dizem que cada versão é assinada e notarizada pela Apple e que o Nativ não está na Mac App Store.',
        ],
        columns: ['Caminho', 'Como obter'],
        rows: [
          { 'Caminho': '[DMG](https://github.com/Neywa-Labs/nativ/releases/latest)', 'Como obter': 'Baixar e arrastar o Nativ para Aplicativos' },
          { 'Caminho': '[Site](https://runnativ.ai)', 'Como obter': 'Botão «Download for macOS»' },
          { 'Caminho': 'Homebrew', 'Como obter': 'brew install --cask nativ' },
          { 'Caminho': '[Código-fonte](https://github.com/Neywa-Labs/nativ)', 'Como obter': 'make xcode-generate, make xcode-run (exige Xcode)' },
        ],
        note: 'Na primeira abertura, o README lista etapas opcionais: escolher ou baixar um modelo, definir uma chave de API para o servidor e conceder agora ou depois as permissões de microfone, acessibilidade e gravação de tela. A PromptQuorum não executou o instalador, não analisou o download nem verificou a notarização.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**O Nativ exige um Mac com Apple Silicon (M1 ou mais recente), macOS 26 ou mais recente e memória unificada suficiente para o modelo escolhido.**',
          'A lista vem do README e das perguntas frequentes, que explicam que o MLX não roda em Macs com Intel. Não há um mínimo de memória publicado para o próprio app. O site informa que modelos pequenos rodam com 8 GB e que 16 GB ou mais dão conta de modelos de porte médio, e as perguntas frequentes dizem que um modelo precisa de aproximadamente tanta memória quanto o tamanho do seu arquivo, mais uma folga para conversas longas. A página inicial destaca modelos de 3,20 GB, 10,28 GB e 19,38 GB, e a biblioteca de modelos mostra avisos de adequação ao seu Mac. A PromptQuorum não mediu uso de memória nem velocidade.',
        ],
        columns: ['Item', 'Valor informado'],
        rows: [
          { 'Item': 'Chip', 'Valor informado': 'Apple Silicon (M1 ou mais recente)' },
          { 'Item': 'Sistema operacional', 'Valor informado': 'macOS 26 ou mais recente' },
          { 'Item': 'Memória', 'Valor informado': 'Memória unificada suficiente para o modelo' },
          { 'Item': 'Guia de memória', 'Valor informado': 'Tamanho do arquivo do modelo, mais folga' },
          { 'Item': 'Internet', 'Valor informado': 'Só para baixar modelos e atualizações' },
          { 'Item': 'Token do Hugging Face', 'Valor informado': 'Opcional, para modelos restritos' },
          { 'Item': 'Compilar do código-fonte', 'Valor informado': 'Xcode, xcodegen, Python 3' },
        ],
        note: 'Segundo o README, o download de modelos e as dependências da primeira compilação ainda exigem acesso à rede. As permissões opcionais (microfone, acessibilidade, gravação de tela) ativam o ditado, a captura de reuniões e as capturas de tela, e as perguntas frequentes dizem que você pode pular qualquer uma delas.',
      },
      features: {
        id: 'features',
        title: 'Recursos',
        content: [
          '**O núcleo do Nativ é um app de chat local com gerenciador de modelos, acompanhado de imagens, áudio, uma API local e integrações com agentes.** Tudo o que segue são afirmações do desenvolvedor, tiradas do README, da documentação do repositório, das perguntas frequentes e das notas de versão.',
        ],
        items: [
          'Chat e visão: conversas em streaming, imagens anexadas, saída de raciocínio, métricas de resposta e histórico de chat persistente, com várias janelas independentes que compartilham um servidor.',
          'Imagens: uma aba dedicada que gera e edita imagens com modelos de imagem MLX compatíveis.',
          'Biblioteca de modelos: navegar e baixar modelos compatíveis do Hugging Face com avisos de adequação à memória, mover o cache para um disco APFS externo e pré-carregar juntos modelos de linguagem, imagem, voz e embeddings.',
          'API local: endpoints compatíveis com OpenAI para chat, respostas, imagens, áudio, embeddings e modelos, mais endpoints Anthropic Messages, por padrão em 127.0.0.1:8080, com uma chave de API opcional para as rotas de gerenciamento.',
          'Integrações com ferramentas de programação: configuração de Codex, Claude Code, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code e OpenClaw, e de VS Code, Cursor, Zed, JetBrains, Cline e Continue.',
          'Extensão de áudio: ditado em qualquer app (que pode ser iniciado dizendo «hey nativ»), histórico de transcrições, notas de reuniões com transcrição e resumo, gravação de reuniões sob demanda e, segundo as notas da v1.1.0, ditado ao vivo e legendas ao vivo de reuniões; exportação para PDF, DOCX ou TXT; o áudio bruto do ditado é apagado após cinco minutos.',
          'Servidores MCP com consentimento por ferramenta, prompts agendados com kits de tarefas, uma biblioteca de artefatos com busca semântica, um monitor do sistema e controles avançados de inferência, como quantização do cache KV e decodificação especulativa.',
          'Chats de projeto: os chats podem ler e pesquisar arquivos em uma pasta de projeto autorizada, com um painel de trabalho compartilhado para documentos, código e sites e, segundo a documentação do repositório, um worktree do Git separado e opcional para cada chat.',
          'Versão 1.x: as notas de versão citam o Nativ Connect (acesso antecipado, usa os modelos do seu Mac a partir de um iPhone, login opcional), o Nativ Distributed (acesso antecipado, divide um modelo entre Macs conectados por Thunderbolt), a navegação com um nível de acesso à sua escolha e a busca em documentos e gravações salvos a partir do chat.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e fluxo de dados',
        content: [
          '**Segundo o desenvolvedor, seus chats, prompts, arquivos e resultados ficam no seu Mac; o app se conecta para baixar modelos e verificar atualizações, os dados de diagnóstico são opcionais, e o conteúdo que você envia pelo Nativ Connect ou por ferramentas com serviços externos sai do Mac.**',
          'Segundo a política de privacidade (atualizada em 27 de novembro de 2026), os modelos rodam nos seus próprios dispositivos, e a Neywa Labs não armazena seu conteúdo, não o usa para treinar modelos de IA e não vende dados pessoais. Os dados de diagnóstico só podem ser coletados com consentimento, que o app de Mac pede na primeira abertura. A política lista informações do app, do macOS e do hardware, números de desempenho, registros de erros configurados para excluir conteúdo e eventos de uso que incluem o nome do modelo que produziu cada resposta, e diz que nada disso captura o conteúdo de uma sessão.',
          'As perguntas frequentes acrescentam que os modelos são baixados direto do Hugging Face e que as verificações de atualização chegam à Neywa Labs ou ao seu provedor de atualizações, que pode ver dados da requisição, como endereço IP e versão do app. A política também nomeia o Firebase Remote Config, um serviço do Google, para a configuração do app (a requisição inclui seu identificador de conta do Nativ Connect se você tiver feito login, mas nenhum conteúdo) e diz que, quando um modelo usa uma ferramenta que busca informações ao vivo, o app envia a requisição direto ao serviço, que recebe o item consultado e seu endereço IP. O site usa análises do PostHog e, segundo a política, só guarda um identificador se você aceitar o banner de cookies.',
          'O Nativ Connect (acesso antecipado) é a exceção à regra de que tudo fica no dispositivo: segundo a política, prompts, anexos e respostas trafegam entre o seu iPhone e o seu Mac por um servidor de relé hospedado na Amazon Web Services em Frankfurt, criptografado em trânsito, mas não de ponta a ponta, tratado brevemente na memória e não retido (a tabela de retenção da política indica 365 dias para os registros de conexão do Nativ Connect); se você não usa o relé, nenhum conteúdo passa pelo Nativ Connect.',
          'A política também cobre cadastro, chaves de licença e compras para quem cria uma conta ou compra uma licença, e os termos dizem que planos pagos como o Nativ Pro poderiam ser oferecidos mais tarde. O repositório é público e tem licença MIT, então o fluxo de dados pode, em princípio, ser inspecionado; a PromptQuorum não fez isso, e o arquivo de versão do repositório ainda indica 0.4.8.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        content: [
          '**O Nativ serve para quem tem um Mac com Apple Silicon e quer um app de IA local gratuito e de código aberto, sem conta.**',
        ],
        items: [
          'Usuários de Mac que querem chat, geração de imagens e ditado em um só app que executa os modelos na própria máquina.',
          'Desenvolvedores que querem que o Claude Code, o Codex, o Aider ou um editor usem um modelo local por endpoints compatíveis com OpenAI ou Anthropic.',
          'Quem quer navegar e baixar modelos MLX do Hugging Face com avisos de adequação à memória.',
          'Leitores que preferem um projeto com repositório público e licença MIT; compare o arquivo de versão do repositório com a compilação que você instalar.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que continua sem verificação',
        content: [
          '**O Nativ não serve em algumas situações, e vários detalhes continuam sem verificação.**',
        ],
        items: [
          'Não serve: usuários de Windows, Linux ou Mac com Intel. O app roda apenas no Apple Silicon com macOS 26 ou mais recente.',
          'Não serve: quem precisa de um longo histórico. O repositório foi criado em julho de 2026 e a página de versões lista compilações 1.x apenas desde 2 de dezembro de 2026.',
          'Não verificado: velocidade, uso de memória, qualidade das respostas, qualidade das imagens e precisão do ditado. A PromptQuorum não executou o app.',
          'Não verificado: que nada saia do Mac além dos downloads de modelos e das verificações de atualização. A afirmação é do desenvolvedor; a própria política lista eventos de diagnóstico opcionais com nomes de modelos, o Firebase Remote Config, ferramentas com serviços externos e o relé do Nativ Connect. A PromptQuorum não auditou o código nem inspecionou o tráfego de rede.',
          'Não verificado: o que o «Nativ Pro» incluiria e se haverá planos pagos. A PromptQuorum não encontrou nenhum plano nem preço desse tipo no site em 23 de dezembro de 2026.',
          'Não verificado: a afirmação do desenvolvedor de ser a equipe por trás do mlx-vlm e do mlx-audio (o README do mlx-vlm descreve a Neywa Labs como a empresa de IA local por trás do Nativ), o número de modelos que rodam no app e números de usuários. A cobertura independente que a PromptQuorum leu em 23 de dezembro de 2026 consiste em um post de blog de Simon Willison (21 de julho de 2026), que escreveu que o app encontrou modelos MLX já presentes no seu cache do Hugging Face; a PromptQuorum não encontrou nenhum teste mais longo.',
          'Não verificado: se o DMG é notarizado (as perguntas frequentes dizem que cada versão é), se o código-fonte das compilações 1.x está publicado no repositório e qual memória mínima um modelo específico exige no seu Mac.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Nativ versus alternativas',
        itemHeadings: true,
        content: [
          '**O Nativ concorre com outros apps de desktop locais e ferramentas de inferência para Mac; a PromptQuorum não os comparou na prática.** As ferramentas abaixo estão no diretório e são descritas a partir das análises deste site.',
        ],
        columns: ['Ferramenta', 'Segundo as fontes'],
        rows: [
          { 'Ferramenta': 'Nativ', 'Segundo as fontes': 'MIT; só Mac; grátis; servidor MLX incluído' },
          { 'Ferramenta': '[LM Studio](/pt/power-local-llm/lm-studio-review)', 'Segundo as fontes': 'Proprietário, grátis; Mac/Windows/Linux; navegador de modelos' },
          { 'Ferramenta': '[Jan](/pt/power-local-llm/jan-review)', 'Segundo as fontes': 'Apache 2.0; Mac/Windows/Linux; grátis; chat offline' },
          { 'Ferramenta': '[oMLX](/pt/power-local-llm/omlx-review)', 'Segundo as fontes': 'Apache-2.0; Mac; servidor de inferência MLX e CLI' },
          { 'Ferramenta': '[Osaurus](/pt/power-local-llm/osaurus-ai-review)', 'Segundo as fontes': 'MIT (app de Mac); Mac/Windows; grátis; Swift no Mac' },
          { 'Ferramenta': '[Ollama](/pt/power-local-llm/ollama-review)', 'Segundo as fontes': 'MIT; Mac/Windows/Linux; grátis; CLI e servidor de API' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Nativ é gratuito?',
            a: 'Sim, segundo o desenvolvedor. O site diz que não há contas a criar nem créditos a comprar, e as perguntas frequentes descrevem o app como gratuito, sem assinatura e de código aberto com licença MIT. Os termos dizem que, se planos pagos como o Nativ Pro forem oferecidos, preço, cobrança e cancelamento serão mostrados antes da compra.',
          },
          {
            q: 'Em quais Macs o Nativ roda?',
            a: 'Em Macs com Apple Silicon (M1 ou mais recente) com macOS 26 ou mais recente. As perguntas frequentes explicam que o Nativ usa o framework MLX, que não roda em Macs com Intel; portanto, Macs com Intel, Windows e Linux não são compatíveis. A PromptQuorum não o testou em nenhum Mac.',
          },
          {
            q: 'Posso usar o Nativ com o Claude Code ou o Codex?',
            a: 'Sim, segundo o desenvolvedor. O Nativ serve o modelo carregado por endpoints compatíveis com OpenAI e Anthropic, e a página de integrações configura Claude Code, Codex, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code e OpenClaw, além de editores como VS Code, Cursor, Zed e JetBrains. A PromptQuorum não testou a configuração.',
          },
          {
            q: 'Como instalo o Nativ?',
            a: 'Baixe o DMG no site ou na página de versões do GitHub e arraste o Nativ para Aplicativos, ou execute brew install --cask nativ. A versão mais recente que oferece um DMG é a v1.0.2; depois, o app se atualiza sozinho pelo Sparkle. A PromptQuorum não executou a instalação.',
          },
          {
            q: 'O Nativ envia meus chats para algum lugar?',
            a: 'Não por padrão, segundo o desenvolvedor: chats, prompts, arquivos e respostas ficam no seu Mac. O app se conecta para baixar modelos do Hugging Face e verificar atualizações, e os dados de diagnóstico, que incluem o nome do modelo de cada resposta, mas nenhum conteúdo, só são enviados se você consentir na primeira abertura. Se você usa o Nativ Connect (acesso antecipado) para conversar a partir de um iPhone, a política indica que o conteúdo passa por um relé sem criptografia de ponta a ponta. A PromptQuorum não inspecionou o tráfego de rede.',
          },
          {
            q: 'O que o Nativ faz além do chat?',
            a: 'Segundo o provedor, uma aba Imagens gera e edita imagens com modelos de imagem MLX compatíveis, uma extensão de áudio oferece ditado em qualquer app e notas de reunião com transcrição e resumo, e há suporte a modelos de fala. A PromptQuorum não testou nada disso.',
          },
          {
            q: 'De onde vêm os modelos do Nativ?',
            a: 'Do Hugging Face, pela biblioteca de modelos do app, que mostra avisos se um modelo pode não caber na memória do seu Mac, segundo o README. As perguntas frequentes falam de modelos abertos em formato MLX; a documentação do repositório exclui os arquivos GGUF opcionais dos tamanhos de download, e a PromptQuorum não encontrou nenhuma afirmação de que o Nativ execute modelos GGUF. O token do Hugging Face é opcional e só é necessário para modelos com acesso restrito. Os termos de uso dizem que cada modelo tem a sua própria licença e que você é responsável por cumpri-la.',
          },
          {
            q: 'O Nativ funciona offline?',
            a: 'Segundo o provedor, chat, ditado e geração de imagens funcionam sem conexão com a internet depois que um modelo é baixado. Downloads de modelos, dependências da primeira compilação e verificação de atualizações ainda precisam de rede. A PromptQuorum não testou o uso offline.',
          },
          {
            q: 'O que a API local do Nativ oferece?',
            a: 'Segundo o README, endpoints compatíveis com a OpenAI para chat, respostas, imagens, áudio, embeddings e modelos, além de endpoints Anthropic Messages, servidos por padrão em 127.0.0.1:8080, com chave de API opcional para as rotas de gerenciamento. A PromptQuorum não testou a API.',
          },
          {
            q: 'O Nativ aceita servidores MCP?',
            a: 'Sim, segundo o provedor: você pode conectar servidores MCP e expor as ferramentas deles ao chat, com consentimento por ferramenta. O README também cita prompts agendados com kits de tarefas. A PromptQuorum não testou o suporte a MCP.',
          },
          {
            q: 'Quem faz o Nativ e qual o nível de maturidade?',
            a: 'Os termos de uso nomeiam como provedora a Neywa Labs sp. z o.o., em Cracóvia, Polônia, sob a lei polonesa. O repositório foi criado em julho de 2026 e a página de versões lista a v1.1.0 de 16 de dezembro de 2026, então espere mudanças. Consulte a página de versões para ver a mais recente antes de depender dele.',
          },
          {
            q: 'Como o Nativ trata o áudio do ditado e as permissões?',
            a: 'Segundo o README, o áudio bruto do ditado é apagado após cinco minutos e as transcrições podem ser exportadas em PDF, DOCX ou TXT. As permissões de microfone, acessibilidade e gravação de tela são opcionais, e o FAQ diz que você pode pular qualquer uma. A PromptQuorum não verificou isso.',
          },
          {
            q: 'É seguro instalar o Nativ?',
            a: 'As perguntas frequentes dizem que cada versão é assinada pela equipe e notarizada pela Apple, que o Nativ não está na Mac App Store e que o código-fonte é público no GitHub com licença MIT. A PromptQuorum não verificou a notarização, não analisou o download nem auditou o código, e o arquivo de versão do repositório ainda indica 0.4.8, enquanto a página de versões lista compilações 1.x.',
          },
          {
            q: 'Existe um Nativ Pro?',
            a: 'Os termos de uso (atualizados em 17 de setembro de 2026) dizem que os serviços são atualmente gratuitos e que, se planos pagos como o Nativ Pro forem oferecidos, suas condições serão mostradas antes da compra. A PromptQuorum não encontrou nenhum plano nem preço do Nativ Pro na página inicial nem nas perguntas frequentes em 23 de dezembro de 2026.',
          },
          {
            q: 'Quanta memória o Nativ precisa?',
            a: 'Não há um mínimo próprio do app publicado. O site informa que modelos pequenos rodam com 8 GB e que 16 GB ou mais dão conta de modelos de porte médio, e as perguntas frequentes dizem que um modelo precisa de aproximadamente tanta memória quanto o tamanho do seu arquivo, mais uma folga para conversas longas; por isso, escolha um bem abaixo da memória total do seu Mac. A página inicial destaca modelos de 3,20 GB, 10,28 GB e 19,38 GB. A PromptQuorum não mediu o uso de memória.',
          },
          {
            q: 'O que é o Nativ Connect?',
            a: 'Segundo as notas da versão 1.0.0, o Nativ Connect (acesso antecipado) permite usar os modelos do seu Mac a partir de um iPhone, e os chats iniciados no iPhone rodam no Mac; fazer login pelo navegador padrão é opcional e só é necessário para isso. A política de privacidade diz que o conteúdo trafega entre os dispositivos por um relé hospedado na Amazon Web Services em Frankfurt, criptografado em trânsito, mas não de ponta a ponta, e não é retido; a tabela de retenção da política indica 365 dias para os registros de conexão. A PromptQuorum não testou o recurso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          '**O Nativ vale uma olhada se você tem um Mac com Apple Silicon e quer um app de IA local gratuito e de código aberto que reúna chat, imagens, ditado e uma API local para agentes de programação.**',
          'No papel, ele cobre muita coisa: um servidor MLX incluído, uma biblioteca de modelos do Hugging Face com avisos de adequação, endpoints compatíveis com OpenAI e Anthropic, configuração para dez agentes de programação e seis editores, uma extensão de áudio com ditado e notas de reuniões, chats de projeto e suporte a MCP, além de recursos de iPhone e de vários Macs em acesso antecipado desde a versão 1.0, com a v1.1.0 de 16 de dezembro de 2026.',
          'As contrapartidas são reais. Ele roda apenas no Apple Silicon com macOS 26 ou mais recente, é um projeto jovem, a política de privacidade descreve um relé do Nativ Connect sem criptografia de ponta a ponta e eventos de diagnóstico que incluem nomes de modelos, e o arquivo de versão do repositório ainda indica 0.4.8, embora a página de versões liste a 1.1.0. A PromptQuorum não testou o app: comece com um modelo pequeno, leia a política de privacidade atual e confira se ditado, geração de imagens e API servem para o seu uso antes de confiar nele.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Nativ](https://runnativ.ai) — recursos, requisitos, guia de memória e versão, lido em 23 de dezembro de 2026.',
          '[Perguntas frequentes](https://runnativ.ai/faq) — requisitos, instalação, privacidade e integrações, atualizadas em 4 de dezembro de 2026, lidas em 23 de dezembro de 2026.',
          '[Política de privacidade](https://runnativ.ai/privacy) — tratamento de dados, Nativ Connect e dados de diagnóstico, atualizada em 27 de novembro de 2026, lida em 23 de dezembro de 2026.',
          '[Termos de uso](https://runnativ.ai/terms) — provedor, licença e redação sobre planos pagos, atualizados em 17 de setembro de 2026, lidos em 23 de dezembro de 2026.',
          '[Repositório do GitHub](https://github.com/Neywa-Labs/nativ) — licença, data de criação, arquivo de versão e commits, lido em 23 de dezembro de 2026.',
          '[README](https://github.com/Neywa-Labs/nativ#readme) — recursos, instalação, requisitos e API local, lido em 23 de dezembro de 2026.',
          '[Versões](https://github.com/Neywa-Labs/nativ/releases) — notas e datas das versões v1.0.0 a v1.1.0, lidas em 23 de dezembro de 2026.',
          '[Cask do Homebrew](https://formulae.brew.sh/cask/nativ) — versão 1.0.2 do cask, lido em 23 de dezembro de 2026.',
          '[Documentação do repositório](https://github.com/Neywa-Labs/nativ/tree/main/Docs) — páginas sobre chat, voz e modelos, lidas em 23 de dezembro de 2026.',
          '[README do mlx-vlm](https://github.com/Neywa-Labs/mlx-vlm) — declaração do mantenedor, lido em 23 de dezembro de 2026.',
          '[Blog de Simon Willison](https://simonwillison.net/2026/Jul/21/nativ/) — observação independente sobre a detecção do cache de modelos, 21 de julho de 2026, lido em 23 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um app de desktop com navegador de modelos integrado e modo servidor.',
          '[Análise do Jan](/pt/power-local-llm/jan-review) — um app de chat de desktop de código aberto, pensado para uso offline.',
          '[Análise do oMLX](/pt/power-local-llm/omlx-review) — um servidor de inferência baseado em MLX para Apple Silicon com cache em SSD.',
          '[Análise do Osaurus](/pt/power-local-llm/osaurus-ai-review) — um app nativo em Swift, gratuito e com licença MIT, para Macs com Apple Silicon.',
          '[Análise do Ollama](/pt/power-local-llm/ollama-review) — um executor multiplataforma com linha de comando e API local.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nativ-review-hero-ja.webp',
    title: 'Nativレビュー：MLXで動く無料のMac向けローカルAIアプリ',
    seoTitle: 'Nativレビュー：Mac向け無料ローカルAIアプリ',
    intro:
      'Nativは、Neywa Labsが公開する無料のMacアプリです。同梱のMLXサーバーを通じて、Apple Silicon上でオープンなAIモデルを動かします。画像入力に対応したチャット、画像生成、音声入力、会議ノートに加え、コーディングエージェントが使えるOpenAI・Anthropic互換のローカルAPIを備えています。バージョン1.0では、アクセス先行提供のiPhone向け機能のための任意のサインインが加わりました。このレビューは、開発元のWebサイト、プライバシーポリシーと利用規約、GitHubリポジトリ、リリースノートを2026年12月23日に読み取った内容に基づいています。PromptQuorumは実機でのテストを行っていません。',
    metaDescription:
      'Nativは、Apple Silicon上でMLXによりオープンなAIモデルを動かす無料のMacアプリ。チャット、画像、音声入力、コーディングエージェント向けローカルAPIを備えます。',
    twitterDescription:
      'NativはMLXでオープンなモデルをMac上で動かします。チャット、画像生成、音声入力、コーディングエージェント向けローカルAPI。無料、MIT、Apple Silicon専用。開発元の説明。',
    audience:
      '無料のオープンソースのローカルAIアプリを探すApple Silicon搭載Macのユーザー、コーディングエージェントをローカルモデルにつなぎたい開発者、新しいオープンソースプロジェクトを見極めたい方',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Nativレビュー',
    targetKeywords: [
      'Nativ レビュー',
      'Mac ローカルAIアプリ',
      'MLX アプリ Apple Silicon',
      'Nativ Neywa Labs',
      'LM Studio 代替 Mac',
      'Nativ インストール',
      'Nativとは',
      'Nativ MLX',
      'Nativ Pro',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Nativは、Neywa Labsが公開する無料のMacアプリで、同梱のMLXサーバーでApple Silicon上のオープンなAIモデルを動かし、チャット、画像、音声入力、コーディングエージェント向けローカルAPIを加えるものだと開発元は説明しています。PromptQuorumはテストしていません。**',
    quickAnswerTop: {
      ja: {
        question: 'Nativとは何で、誰に向いていますか？',
        answer:
          'Nativは、mlx-vlmサーバー、モデルライブラリ、チャット、画像タブ、音声入力、ローカルAPIをまとめたネイティブのmacOSアプリです。アカウントなしでローカルAIを使いたいApple Siliconの所有者や、Claude Code、Codex、エディタを自分のMac上のモデルにつなぎたい開発者に向いています。',
        bullets: [
          '無料でMIT License。Mac専用で、Apple Silicon（M1以降）とmacOS 26以降が必要です。',
          '画像入力付きチャット、画像の生成と編集、音声モデル、会議ノート、音声入力。開発元によると、すべてMac上で動きます。',
          'OpenAI・Anthropic互換エンドポイントを持つローカルサーバー。名前の挙がったコーディングエージェントやエディタ向けの設定支援があります。',
          'モデルはMLX形式でHugging Faceから取得します。メモリに収まらない可能性があるモデルには警告が出ます。',
          'バージョン1.0（2026年12月2日）で、アクセス先行提供のiPhone向け機能Nativ Connectのための任意のサインインが加わりました。プライバシーポリシー（2026年11月27日）によると、このリレー経由で送る内容はエンドツーエンド暗号化されません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: '概要', anchor: 'overview' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '機能', anchor: 'features' },
      { label: 'プライバシーとデータの流れ', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '未確認のこと', anchor: 'who-should-not-use' },
      { label: '代替ツール', anchor: 'alternatives' },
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
            text: 'Nativは、Apple Silicon上でオープンなAIモデルを動かし、チャット、画像、音声入力、コーディングツール向けローカルAPIを加えた、無料のオープンソースMacアプリです。',
          },
          {
            type: 'plain-terms',
            text: '企業のサーバーではなく、自分のMac上で動くChatGPT風のアプリと考えてください。モデルを選ぶと一度だけダウンロードされ、その後のチャット、音声入力、画像生成は、開発元によればインターネットなしで使えます。',
          },
        ],
        items: [
          'Macアプリはアカウントもサブスクリプションも不要の無料です（開発元の説明）。利用規約には、Nativ Proのような有料プランを提供する場合は購入前に条件を示すとあります。PromptQuorumは、2026年12月23日にトップページとFAQを読み取りましたが、Nativ Proのプランや価格は見つかりませんでした。',
          'Apple Silicon（M1以降）とmacOS 26以降のMacだけで動作します。MLXはIntel Macでは動きません。',
          '機能：画像入力付きチャット、画像の生成と編集、音声モデル、あらゆるアプリでの音声入力、会議ノート、定期実行プロンプト、ツールごとの同意付きMCPサーバー。',
          'リリースノートによると、バージョン1.0以降にはNativ Connect（アクセス先行提供：iPhoneからMacのモデルを使う、サインインは任意）とNativ Distributed（アクセス先行提供：Thunderboltでつないだ複数のMacにモデルを分散）が加わりました。',
          'ポート8080のローカルサーバーがOpenAI・Anthropic互換のエンドポイントを提供し、Claude Code、Codex、OpenCode、Aider、Gooseなどのコーディングエージェントの設定もアプリが支援します。',
          'PromptQuorumはアプリをテストしていません。プライバシーポリシー（2026年11月27日）によると、フランクフルトにあるNativ Connectのリレーを通る内容は転送中に暗号化されますがエンドツーエンドではなく、診断イベントにはモデル名が含まれます。リポジトリのバージョンファイルは0.4.8のままで、リリースページには1.x系のビルドが並んでいます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プライバシーポリシーによると、Neywa Labsはチャット、プロンプト、ファイル、出力を保存も利用もせず、診断データはMacアプリが初回起動時に求める同意があった場合にだけ収集されます。それでもアプリは、Hugging Faceからモデルを取得したり更新を確認したりするためにネットワークへ接続します。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概要',
        content: [
          '**Nativは、mlx-vlmサーバーとMLXランタイムを同梱したSwiftUI製のMacアプリで、別のサーバーを用意せずにApple Silicon上でオープンなモデルを動かせます。**',
          'プロジェクトは、[Neywa Labs](https://neywalabs.ai)が[github.com/Neywa-Labs/nativ](https://github.com/Neywa-Labs/nativ)で公開開発しています。利用規約は事業者をポーランド・クラクフのNeywa Labs sp. z o.o.と記しています。開発元は、オープンソースライブラリmlx-vlmとmlx-audioを手がけるチームだと自己紹介しており、mlx-vlmのREADMEもNeywa LabsをNativを手がけるローカルAI企業と説明しています。リポジトリは2026年7月に作成されました。GitHubには、2026年12月16日のv1.1.0、2026年12月2日のv1.0.0、2026年11月23日のv0.4.8が並んでおり、リリースは続いているため、停滞プロジェクトの警告は付きません。v1.1.0のリリースノートによると、NativにはMLX-VLM 0.8.5が含まれるようになりました。',
          'READMEは今も0.4系の機能を説明しており、それによると、このアプリはチャットウィンドウ、モデルライブラリ、画像タブ、音声入力と会議ノート用のオーディオ拡張、ローカルAPIを備えた開発者ページ、分析、システムモニター、メニューバー操作を組み合わせています。チャットの横の作業ペインで、文書、コード、Webページも開けます。',
          '2026年12月23日の時点で、リポジトリのproject.ymlはバージョン0.4.8のままで、アプリのコードに対する最後の変更は2026年11月16日でした。その後のmainへのコミットは、ダウンロード数とスターの数値の更新だけです。リリースページにはv1.0.0からv1.1.0までが並び、FAQはソースコードがGitHubでMIT Licenseのもと公開されているとしています。PromptQuorumは、1.x系ビルドのソースコードが公開されているかは確認していません。',
          'これらは開発元の説明です。PromptQuorumはアプリを実行しておらず、速度、回答の品質、画像の品質、音声入力の精度は確認していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Nativは一般的なMacアプリと同じく、DMGをダウンロードしてアプリケーションフォルダへドラッグするか、Homebrewで入れます。**',
          'リリースページにダウンロードがある最新版はv1.0.2（Nativ-1.0.2.dmg、2026年12月7日）で、v1.1.0（2026年12月16日）にはファイルが載っていません。WebサイトとHomebrew caskは、どちらもバージョン1.0.2を示しています。READMEにはHomebrewのコマンドがあり、インストール後は、READMEによると、Sparkleでアプリ自身が更新されます。FAQは、各リリースがAppleによる署名と公証を受けており、NativはMac App Storeでは配布されていないとしています。',
        ],
        columns: ['方法', '入手方法'],
        rows: [
          { '方法': '[DMG](https://github.com/Neywa-Labs/nativ/releases/latest)', '入手方法': 'ダウンロードしてアプリケーションへドラッグ' },
          { '方法': '[Webサイト](https://runnativ.ai)', '入手方法': '「Download for macOS」ボタン' },
          { '方法': 'Homebrew', '入手方法': 'brew install --cask nativ' },
          { '方法': '[ソースコード](https://github.com/Neywa-Labs/nativ)', '入手方法': 'make xcode-generate、make xcode-run（Xcode必須）' },
        ],
        note: '初回起動時の手順として、READMEは次の任意項目を挙げています。モデルの選択またはダウンロード、サーバー用APIキーの設定、マイク、アクセシビリティ、画面収録の許可（今でも後からでも可）。PromptQuorumはインストーラーを実行せず、ダウンロードファイルの検査も公証の確認もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        content: [
          '**Nativには、Apple Silicon（M1以降）のMac、macOS 26以降、選んだモデルに足りるユニファイドメモリが必要です。**',
          'この一覧はREADMEとFAQによるもので、FAQはMLXがIntel Macでは動かないと説明しています。アプリ自体の最小メモリは公表されていません。Webサイトは、小さなモデルは8 GBで動き、16 GB以上あれば中規模のモデルに対応できるとしており、FAQは、モデルにはファイルサイズとほぼ同じ量のメモリに加えて、長い会話のための余裕が必要だと説明しています。トップページでは3.20 GB、10.28 GB、19.38 GBのモデルが紹介されており、モデルライブラリはお使いのMacに合うかどうかの警告を表示します。PromptQuorumはメモリ使用量も速度も測定していません。',
        ],
        columns: ['項目', '記載されている内容'],
        rows: [
          { '項目': 'チップ', '記載されている内容': 'Apple Silicon（M1以降）' },
          { '項目': 'OS', '記載されている内容': 'macOS 26以降' },
          { '項目': 'メモリ', '記載されている内容': 'モデルに足りるユニファイドメモリ' },
          { '項目': 'メモリの目安', '記載されている内容': 'モデルのファイルサイズ＋余裕' },
          { '項目': 'インターネット', '記載されている内容': 'モデル取得と更新のときだけ' },
          { '項目': 'Hugging Faceトークン', '記載されている内容': '任意（制限付きモデル用）' },
          { '項目': 'ソースからビルド', '記載されている内容': 'Xcode、xcodegen、Python 3' },
        ],
        note: 'READMEによると、モデルのダウンロードと初回ビルド時の依存関係の取得には、引き続きネットワーク接続が必要です。任意の許可（マイク、アクセシビリティ、画面収録）は音声入力、会議の録音、スクリーンショット添付を有効にし、FAQはどれも省略できるとしています。',
      },
      features: {
        id: 'features',
        title: '機能',
        content: [
          '**Nativの中心は、モデル管理を備えたローカルのチャットアプリで、その周りに画像、音声、ローカルAPI、エージェント連携があります。** 以下はすべて、README、リポジトリのドキュメント、FAQ、リリースノートにある開発元の説明です。',
        ],
        items: [
          'チャットとビジョン：ストリーミング会話、画像の添付、推論の表示、応答メトリクス、チャット履歴の保存。1つのサーバーを共有する複数の独立ウィンドウに対応します。',
          '画像：専用タブで、対応するMLX画像モデルを使って画像を生成・編集します。',
          'モデルライブラリ：対応するHugging Faceモデルを、メモリ適合の警告付きで閲覧・ダウンロード。キャッシュを外付けAPFSドライブへ移せ、言語、画像、音声、埋め込みのモデルをまとめて事前読み込みできます。',
          'ローカルAPI：チャット、レスポンス、画像、音声、埋め込み、モデルのOpenAI互換エンドポイントと、Anthropic Messagesエンドポイント。既定は127.0.0.1:8080で、管理用ルート向けの任意のAPIキーがあります。',
          'コーディングツール連携：Codex、Claude Code、Pi、Hermes、OpenCode、Aider、Goose、Crush、Qwen Code、OpenClawのほか、VS Code、Cursor、Zed、JetBrains、Cline、Continueの設定に対応します。',
          'オーディオ拡張：あらゆるアプリでの音声入力（「hey nativ」と話しかけて開始することも可能）、文字起こし履歴、文字起こしと要約付きの会議ノート、オンデマンドの会議録音。v1.1.0のリリースノートによると、ライブ音声入力と会議のライブ字幕にも対応しています。PDF・DOCX・TXTへの書き出しができ、音声入力の生の音声は5分後に削除されます。',
          'ツールごとの同意付きMCPサーバー、タスクキット付きの定期実行プロンプト、意味検索付きの成果物ライブラリ、システムモニター、KVキャッシュ量子化や投機的デコーディングなどの高度な推論設定。',
          'プロジェクトチャット：チャットは、許可したプロジェクトフォルダー内のファイルを読み取り・検索でき、文書、コード、Webサイトの共有作業ペインがあります。リポジトリのドキュメントによると、チャットごとに独立したGit worktreeを使うこともできます。',
          'バージョン1.x：リリースノートには、Nativ Connect（アクセス先行提供、iPhoneからMacのモデルを使う、サインインは任意）、Nativ Distributed（アクセス先行提供、Thunderbolt接続の複数Macにモデルを分散）、選択したアクセス階層でのブラウジング、保存した文書や録音をチャットから検索する機能が挙がっています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとデータの流れ',
        content: [
          '**開発元によると、チャット、プロンプト、ファイル、出力はMac内にとどまります。アプリはモデル取得と更新確認のためにネットワークへ接続し、診断データは任意です。一方、Nativ Connectや外部サービスを使うツールで送る内容はMacの外へ出ます。**',
          'プライバシーポリシー（2026年11月27日更新）によると、モデルは利用者自身のデバイス上で動作し、Neywa Labsはコンテンツを保存せず、AIモデルの学習にも使わず、個人情報を販売しません。診断データは、Macアプリが初回起動時に求める同意がある場合にだけ収集できます。ポリシーは、アプリ、macOS、ハードウェアの情報、性能の数値、コンテンツを除外するよう設定されたエラーログ、各回答を生成したモデルの名前を含む機能の利用イベントを挙げ、セッションの内容は取得されないとしています。',
          'FAQによると、モデルはHugging Faceから直接取得され、更新確認はNeywa Labsまたはその更新配信事業者に届き、IPアドレスやアプリのバージョンなどのリクエスト情報が見える場合があります。ポリシーはまた、アプリの設定にGoogleのサービスであるFirebase Remote Configを使うと記しており（サインイン済みの場合、リクエストにNativ Connectのアカウント識別子が含まれますが、コンテンツは含まれません）、モデルがライブ情報を取得するツールを使うときは、アプリがそのサービスへ直接リクエストを送り、サービスは検索した項目とIPアドレスを受け取るとしています。Webサイトは、PostHogの解析を使っており、ポリシーによると、Cookieバナーに同意した場合にだけ識別子を保存します。',
          'すべてがデバイス内にとどまるという原則の例外が、Nativ Connect（アクセス先行提供）です。ポリシーによると、プロンプト、添付ファイル、回答は、フランクフルトのAmazon Web Servicesに置かれたリレーサーバーを経由してiPhoneとMacの間を行き来します。転送中は暗号化されますがエンドツーエンドではなく、メモリ内で一時的に処理されるだけで保持されません（ポリシーの保持期間表には、Nativ Connectの接続ログが365日と記載されています）。リレーを使わなければ、コンテンツはNativ Connectを通りません。',
          'ポリシーには、アカウントを作成した場合やライセンスを購入した場合の登録、ライセンスキー、購入に関する項目もあり、利用規約は、Nativ Proのような有料プランが今後提供される可能性にも触れています。リポジトリは公開されMIT Licenseなので、データの流れは原理的には検証できますが、PromptQuorumは検証していません。リポジトリのバージョンファイルは0.4.8のままです。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        content: [
          '**Nativは、アカウント不要の無料オープンソースのローカルAIアプリを求めるApple Siliconの所有者に向いています。**',
        ],
        items: [
          'チャット、画像生成、音声入力を、自分のマシンでモデルを動かす1つのアプリで使いたいMacユーザー。',
          'Claude Code、Codex、Aider、エディタに、OpenAI・Anthropic互換のエンドポイント経由でローカルモデルを使わせたい開発者。',
          'Hugging FaceのMLXモデルを、メモリ適合の警告付きで探してダウンロードしたい方。',
          '公開リポジトリとMIT Licenseのプロジェクトを好む方。リポジトリのバージョンファイルと、インストールするビルドを見比べてください。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未確認のこと',
        content: [
          '**Nativが合わない場面もあり、未確認の点も複数残っています。**',
        ],
        items: [
          '向かない人：Windows、Linux、Intel Macのユーザー。アプリはApple SiliconとmacOS 26以降の環境でのみ動作します。',
          '向かない人：長い実績を求める方。リポジトリは2026年7月に作成され、リリースページに1.x系のビルドが載ったのは2026年12月2日からです。',
          '未確認：速度、メモリ使用量、回答の品質、画像の品質、音声入力の精度。PromptQuorumはアプリを実行していません。',
          '未確認：モデルのダウンロードと更新確認以外でMacから何も出ていかないこと。これは開発元の主張です。ポリシー自体が、モデル名を含む任意の診断イベント、Firebase Remote Config、外部サービスを使うツール、Nativ Connectのリレーを挙げています。PromptQuorumはコードの監査も通信の検査もしていません。',
          '未確認：「Nativ Pro」に何が含まれるか、有料プランがあるかどうか。PromptQuorumは、2026年12月23日にWebサイトを読み取りましたが、そのようなプランや価格は見つかりませんでした。',
          '未確認：mlx-vlmとmlx-audioを手がけるチームだという開発元の主張（mlx-vlmのREADMEは、Neywa LabsをNativを手がけるローカルAI企業と説明しています）、アプリで動くモデルの数、利用者数。PromptQuorumが2026年12月23日に読み取った独立した報道は、Simon Willisonのブログ記事（2026年7月21日）で、アプリが自分のHugging FaceキャッシュにすでにあったMLXモデルを検出したと書かれています。それ以上の長期的な検証は見つかりませんでした。',
          '未確認：DMGが公証（notarize）されているか（FAQは各リリースが公証済みだとしています）、1.x系ビルドのソースコードがリポジトリで公開されているか、特定のモデルがお使いのMacで最低どれだけのメモリを必要とするか。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Nativと代替ツールの比較',
        itemHeadings: true,
        content: [
          '**Nativは、ほかのローカルデスクトップアプリやMac向け推論ツールと競合します。PromptQuorumは、これらと実機で比較していません。** 下のツールはディレクトリに掲載されており、このサイトに掲載しているレビューに基づいて説明しています。',
        ],
        columns: ['ツール', '情報源での記載'],
        rows: [
          { 'ツール': 'Nativ', '情報源での記載': 'MIT、Mac専用、無料、MLXサーバー同梱' },
          { 'ツール': '[LM Studio](/ja/power-local-llm/lm-studio-review)', '情報源での記載': 'プロプライエタリ・無料、Mac/Windows/Linux、モデルブラウザー' },
          { 'ツール': '[Jan](/ja/power-local-llm/jan-review)', '情報源での記載': 'Apache 2.0、Mac/Windows/Linux、無料、オフラインチャット' },
          { 'ツール': '[oMLX](/ja/power-local-llm/omlx-review)', '情報源での記載': 'Apache-2.0、Mac、MLX推論サーバーとCLI' },
          { 'ツール': '[Osaurus](/ja/power-local-llm/osaurus-ai-review)', '情報源での記載': 'MIT（Macアプリ）、Mac/Windows、無料、Mac版はSwift' },
          { 'ツール': '[Ollama](/ja/power-local-llm/ollama-review)', '情報源での記載': 'MIT、Mac/Windows/Linux、無料、CLIとAPIサーバー' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Nativは無料ですか？',
            a: '開発元によると、無料です。Webサイトはアカウントの作成もクレジットの購入も不要としており、FAQはアプリを、サブスクリプションなしのMIT Licenseのオープンソースだと説明しています。利用規約には、Nativ Proのような有料プランを提供する場合は、価格、請求、解約の条件を購入前に示すとあります。',
          },
          {
            q: 'NativはどのMacで動きますか？',
            a: 'Apple Silicon（M1以降）でmacOS 26以降のMacで動きます。FAQによると、NativはIntel Macで動かないMLXフレームワークを使うため、Intel Mac、Windows、Linuxは非対応です。PromptQuorumは、どのMacでもテストしていません。',
          },
          {
            q: 'NativをClaude CodeやCodexと使えますか？',
            a: '開発元によると、使えます。Nativは読み込んだモデルをOpenAI・Anthropic互換のエンドポイントで提供し、Integrationsページが、Claude Code、Codex、Pi、Hermes、OpenCode、Aider、Goose、Crush、Qwen Code、OpenClawと、VS Code、Cursor、Zed、JetBrainsなどのエディタを設定します。PromptQuorumは設定をテストしていません。',
          },
          {
            q: 'Nativはどうやってインストールしますか？',
            a: 'WebサイトまたはGitHubのリリースページからDMGをダウンロードしてアプリケーションへドラッグするか、brew install --cask nativを実行します。DMGがある最新版はv1.0.2で、その後はSparkleでアプリ自身が更新されます。PromptQuorumはインストールを実行していません。',
          },
          {
            q: 'Nativはチャットをどこかへ送りますか？',
            a: '開発元によると、既定では送りません。チャット、プロンプト、ファイル、回答はMac内にとどまります。アプリはHugging Faceからのモデル取得と更新確認のために接続し、診断データ（各回答のモデル名は含みますが、コンテンツは含みません）は、初回起動時に同意した場合にだけ送られます。iPhoneからのチャットにNativ Connect（アクセス先行提供）を使う場合、ポリシーによると、内容はエンドツーエンド暗号化されないリレーを通ります。PromptQuorumは通信を検査していません。',
          },
          {
            q: 'Nativにはチャット以外に何ができますか？',
            a: '提供元によれば、対応するMLX画像モデルで画像を生成・編集する画像タブ、任意のアプリでの音声入力と、文字起こしと要約付きの会議ノートを備えた音声拡張、そして音声モデルへの対応があります。PromptQuorumはこれらを試していません。',
          },
          {
            q: 'Nativのモデルはどこから入手しますか？',
            a: 'READMEによれば、アプリ内のモデルライブラリ経由でHugging Faceから入手し、Macのメモリに収まらない可能性がある場合は警告が表示されます。FAQはMLX形式のオープンなモデルを挙げており、リポジトリのドキュメントはダウンロードサイズから任意のGGUFファイルを除外しています。NativがGGUFモデルを動かすという記述は見つかりませんでした。Hugging Faceトークンは任意で、制限付きモデルにのみ必要です。利用規約には、各モデルに固有のライセンスがあり、その遵守は利用者の責任と記載されています。',
          },
          {
            q: 'Nativはオフラインで使えますか？',
            a: '提供元によれば、モデルをダウンロードした後は、チャット、音声入力、画像生成をインターネット接続なしで使えます。モデルのダウンロード、初回のビルド依存関係、更新の確認にはネットワークが必要です。PromptQuorumはオフライン利用を試していません。',
          },
          {
            q: 'NativのローカルAPIでは何ができますか？',
            a: 'READMEによれば、チャット、レスポンス、画像、音声、埋め込み、モデルに対応するOpenAI互換エンドポイントと、Anthropic Messagesエンドポイントを、既定で127.0.0.1:8080で提供し、管理用ルートには任意のAPIキーを設定できます。PromptQuorumはAPIを試していません。',
          },
          {
            q: 'NativはMCPサーバーに対応していますか？',
            a: '提供元によれば、はい。MCPサーバーを接続してそのツールをチャットで使え、ツールごとに許可を確認します。READMEにはタスクキット付きのスケジュール実行プロンプトも記載されています。PromptQuorumはMCP対応を試していません。',
          },
          {
            q: 'Nativは誰が作っていて、どの程度成熟していますか？',
            a: '利用規約では、提供者はポーランド・クラクフのNeywa Labs sp. z o.o.で、ポーランド法が適用されると記載されています。リポジトリは2026年7月に作成され、リリースページには2026年12月16日のv1.1.0が載っているため、変更が入る可能性があります。頼る前に、リリースページで最新バージョンを確認してください。',
          },
          {
            q: 'Nativは音声入力の音声データと権限をどう扱いますか？',
            a: 'READMEによれば、音声入力の生の音声は5分後に削除され、文字起こしはPDF、DOCX、TXTで書き出せます。マイク、アクセシビリティ、画面収録の権限は任意で、FAQによればどれもスキップできます。PromptQuorumはこれを確認していません。',
          },
          {
            q: 'Nativは安全にインストールできますか？',
            a: 'FAQは、各リリースがチームによる署名とAppleによる公証を受けており、NativはMac App Storeでは配布されておらず、ソースコードはGitHubでMIT Licenseのもと公開されているとしています。PromptQuorumは、公証の確認もダウンロードファイルの検査もコードの監査もしていません。リポジトリのバージョンファイルは0.4.8のままで、リリースページには1.x系のビルドが並んでいます。',
          },
          {
            q: 'Nativ Proはありますか？',
            a: '利用規約（2026年9月17日更新）には、サービスは現在無料で、Nativ Proのような有料プランを提供する場合は購入前に条件を示すとあります。PromptQuorumは、2026年12月23日にトップページとFAQを読み取りましたが、Nativ Proのプランや価格は見つかりませんでした。',
          },
          {
            q: 'Nativにはどれくらいのメモリが必要ですか？',
            a: 'アプリ自体の最小メモリは公表されていません。Webサイトは、小さなモデルは8 GBで動き、16 GB以上あれば中規模のモデルに対応できるとしています。FAQは、モデルにはファイルサイズとほぼ同じ量のメモリに加えて、長い会話のための余裕が必要だと説明しているため、Mac全体のメモリより十分小さいモデルを選んでください。トップページでは3.20 GB、10.28 GB、19.38 GBのモデルが紹介されています。PromptQuorumはメモリ使用量を測定していません。',
          },
          {
            q: 'Nativ Connectとは何ですか？',
            a: 'バージョン1.0.0のリリースノートによると、Nativ Connect（アクセス先行提供）は、iPhoneからMacのモデルを使えるようにする機能で、iPhoneで始めたチャットはMac上で実行されます。既定のブラウザーでのサインインは任意で、この機能にだけ必要です。プライバシーポリシーは、内容がフランクフルトのAmazon Web Servicesに置かれたリレーを経由してデバイス間を移動し、転送中は暗号化されますがエンドツーエンドではなく、保持されないとしています。ただしポリシーの保持期間表には、接続ログが365日と記載されています。PromptQuorumはテストしていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          '**Nativは、Apple SiliconのMacを持っていて、チャット、画像、音声入力、コーディングエージェント向けローカルAPIをまとめた無料のオープンソースのローカルAIアプリを探しているなら、試す価値があります。**',
          '仕様上は多くをカバーします。同梱のMLXサーバー、適合警告付きのHugging Faceモデルライブラリ、OpenAI・Anthropic互換エンドポイント、10種のコーディングエージェントと6種のエディタの設定支援、音声入力と会議ノートを備えたオーディオ拡張、プロジェクトチャット、MCP対応があります。バージョン1.0以降は、iPhoneや複数Mac向けの機能もアクセス先行提供で加わり、2026年12月16日にv1.1.0が出ています。',
          'トレードオフも現実的です。動作はApple SiliconとmacOS 26以降に限られ、新しいプロジェクトで、プライバシーポリシーはエンドツーエンド暗号化のないNativ Connectのリレーとモデル名を含む診断イベントを説明しており、リリースページにv1.1.0が載っていてもリポジトリのバージョンファイルは0.4.8のままです。PromptQuorumはアプリをテストしていません。小さなモデルから始め、最新のプライバシーポリシーを読み、音声入力、画像生成、APIが用途に合うかを確認してから頼ってください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Nativ Webサイト](https://runnativ.ai) — 機能、動作要件、メモリの目安、バージョン。2026年12月23日に読み取り。',
          '[FAQ](https://runnativ.ai/faq) — 動作要件、インストール、プライバシー、連携。2026年12月4日更新、2026年12月23日に読み取り。',
          '[プライバシーポリシー](https://runnativ.ai/privacy) — データの扱い、Nativ Connect、診断データ。2026年11月27日更新、2026年12月23日に読み取り。',
          '[利用規約](https://runnativ.ai/terms) — 事業者、ライセンス、有料プランの記述。2026年9月17日更新、2026年12月23日に読み取り。',
          '[GitHubリポジトリ](https://github.com/Neywa-Labs/nativ) — ライセンス、作成日、バージョンファイル、コミット。2026年12月23日に読み取り。',
          '[README](https://github.com/Neywa-Labs/nativ#readme) — 機能、インストール、動作要件、ローカルAPI。2026年12月23日に読み取り。',
          '[リリース](https://github.com/Neywa-Labs/nativ/releases) — v1.0.0からv1.1.0までのリリースノートと日付。2026年12月23日に読み取り。',
          '[Homebrew cask](https://formulae.brew.sh/cask/nativ) — caskのバージョン1.0.2。2026年12月23日に読み取り。',
          '[リポジトリのドキュメント](https://github.com/Neywa-Labs/nativ/tree/main/Docs) — チャット、音声、モデルのページ。2026年12月23日に読み取り。',
          '[mlx-vlmのREADME](https://github.com/Neywa-Labs/mlx-vlm) — メンテナーによる説明。2026年12月23日に読み取り。',
          '[Simon Willisonのブログ](https://simonwillison.net/2026/Jul/21/nativ/) — モデルキャッシュ検出についての独立した所見、2026年7月21日。2026年12月23日に読み取り。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — モデルブラウザーとサーバーモードを内蔵したデスクトップアプリ。',
          '[Janレビュー](/ja/power-local-llm/jan-review) — オフラインを重視するオープンソースのデスクトップチャットアプリ。',
          '[oMLXレビュー](/ja/power-local-llm/omlx-review) — SSDキャッシュを備えた、Apple Silicon向けのMLXベース推論サーバー。',
          '[Osaurusレビュー](/ja/power-local-llm/osaurus-ai-review) — Apple Silicon搭載Mac向けの、無料でMIT LicenseのネイティブSwiftアプリ。',
          '[Ollamaレビュー](/ja/power-local-llm/ollama-review) — コマンドラインとローカルAPIを備えた、クロスプラットフォームのランナー。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nativ-review-hero-zh.webp',
    title: 'Nativ 点评：免费开源的 Mac 本地 AI 应用',
    seoTitle: 'Nativ 点评：免费的 Mac 本地 AI 应用',
    intro:
      'Nativ 是 Neywa Labs 推出的免费 Mac 应用，通过内置的 MLX 服务器在 Apple Silicon 上运行开放 AI 模型。它提供支持图片输入的对话、图像生成、听写和会议笔记，并带有兼容 OpenAI 与 Anthropic 的本地 API，编程智能体可以直接使用。1.0 版增加了一项面向 iPhone 抢先体验功能的可选登录。本点评基于开发者的官网、隐私政策与使用条款、GitHub 仓库及发布说明，读取于 2026 年 12 月 23 日。PromptQuorum 没有实际测试过该应用。',
    metaDescription:
      'Nativ 是免费的 Mac 应用，用 MLX 在 Apple Silicon 上运行开放 AI 模型：对话、图像、听写，以及供编程智能体使用的本地 API。',
    twitterDescription:
      'Nativ 用 MLX 在你的 Mac 上运行开放模型：对话、图像生成、听写和供编程智能体使用的本地 API。免费、MIT、仅限 Apple Silicon。已确认的与未确认的内容。',
    audience:
      '想要免费开源本地 AI 应用的 Apple Silicon Mac 用户、希望让编程智能体连接本地模型的开发者，以及想评估一个新兴开源项目的读者',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Nativ 点评',
    targetKeywords: [
      'Nativ 点评',
      'Mac 本地 AI 应用',
      'MLX 应用 Apple Silicon',
      'Nativ Neywa Labs',
      'LM Studio 替代 Mac',
      '安装 Nativ',
      'Nativ 是什么',
      'Nativ MLX',
      'Nativ Pro',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**据开发者称，Nativ 是 Neywa Labs 推出的免费 Mac 应用，通过内置的 MLX 服务器在 Apple Silicon 上运行开放 AI 模型，并提供对话、图像、听写以及供编程智能体使用的本地 API；PromptQuorum 没有测试过它。**',
    quickAnswerTop: {
      zh: {
        question: 'Nativ 是什么，适合谁用？',
        answer:
          'Nativ 是一款原生 macOS 应用，内置 mlx-vlm 服务器、模型库、对话、图像标签页、听写和本地 API。适合想不注册账号就使用本地 AI 的 Apple Silicon 用户，也适合想把 Claude Code、Codex 或编辑器连到自己 Mac 上模型的开发者。',
        bullets: [
          '免费，MIT 许可证；仅限 Mac，需要 Apple Silicon（M1 或更新）和 macOS 26 或更高版本。',
          '支持图片输入的对话、图像生成与编辑、语音模型、会议笔记和听写；据开发者称全部在 Mac 本地完成。',
          '本地服务器提供兼容 OpenAI 和 Anthropic 的端点；为文中列出的编程智能体和编辑器提供配置辅助。',
          '模型以 MLX 格式来自 Hugging Face；当模型可能装不进内存时，应用会给出提示。',
          '1.0 版（2026 年 12 月 2 日）增加了 Nativ Connect（面向 iPhone 的抢先体验功能）的可选登录；根据隐私政策（2026 年 11 月 27 日），经由该中继发送的内容没有端到端加密。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: '概览', anchor: 'overview' },
      { label: '如何获取', anchor: 'get-it' },
      { label: '系统要求', anchor: 'requirements' },
      { label: '功能', anchor: 'features' },
      { label: '隐私与数据流向', anchor: 'privacy' },
      { label: '适合谁用', anchor: 'who-should-use' },
      { label: '尚未核实的内容', anchor: 'who-should-not-use' },
      { label: '替代方案', anchor: 'alternatives' },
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
            text: 'Nativ 是一款免费开源的 Mac 应用，在 Apple Silicon 上运行开放 AI 模型，并提供对话、图像、听写以及供编程工具使用的本地 API。',
          },
          {
            type: 'plain-terms',
            text: '可以把它想成一个运行在你自己 Mac 上、而不是公司服务器上的类 ChatGPT 应用。你选一个模型，它只下载一次；据开发者称，之后的对话、听写和图像生成都不需要联网。',
          },
        ],
        items: [
          'Mac 应用免费，据开发者称无需账号和订阅；使用条款说明，如果提供 Nativ Pro 之类的付费方案，会在购买前展示条款。2026 年 12 月 23 日，PromptQuorum 在首页和常见问题中没有找到任何 Nativ Pro 方案或价格。',
          '仅支持搭载 Apple Silicon（M1 或更新）并运行 macOS 26 或更高版本的 Mac；MLX 无法在 Intel Mac 上运行。',
          '功能：支持图片输入的对话、图像生成与编辑、语音模型、任意应用中的听写、会议笔记、定时提示词，以及逐工具征得同意的 MCP 服务器。',
          '根据发布说明，1.0 及之后的版本增加了 Nativ Connect（抢先体验：在 iPhone 上使用 Mac 上的模型，登录为可选）和 Nativ Distributed（抢先体验：把一个模型分布到通过雷雳连接的多台 Mac 上）。',
          '8080 端口的本地服务器提供兼容 OpenAI 和 Anthropic 的端点，应用还能为 Claude Code、Codex、OpenCode、Aider、Goose 等编程智能体配置使用它。',
          'PromptQuorum 没有测试过该应用。根据隐私政策（2026 年 11 月 27 日），经由法兰克福 Nativ Connect 中继发送的内容在传输中加密但不是端到端加密，诊断事件包含模型名称；仓库的版本文件仍写着 0.4.8，而发布页面列出的是 1.x 构建。',
        ],
        callouts: [
          {
            type: 'note',
            text: '隐私政策称，Neywa Labs 不存储也不使用你的对话、提示词、文件或输出，诊断数据仅在你于首次启动时同意后才会收集，Mac 应用会在首次启动时征求同意。不过，应用仍会联网从 Hugging Face 下载模型并检查更新。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概览',
        content: [
          '**Nativ 是一款 SwiftUI 编写的 Mac 应用，封装了内置的 mlx-vlm 服务器和 MLX 运行时，因此开放模型可以直接在 Apple Silicon 上运行，无需另行搭建服务器。**',
          '该项目由 [Neywa Labs](https://neywalabs.ai) 在 [github.com/Neywa-Labs/nativ](https://github.com/Neywa-Labs/nativ) 公开开发。使用条款将运营方写作位于波兰克拉科夫的 Neywa Labs sp. z o.o.。开发者自称是开源库 mlx-vlm 和 mlx-audio 背后的团队，mlx-vlm 的 README 也把 Neywa Labs 描述为 Nativ 背后的本地 AI 公司。仓库创建于 2026 年 7 月。GitHub 列出了 2026 年 12 月 16 日的 v1.1.0、2026 年 12 月 2 日的 v1.0.0 和 2026 年 11 月 23 日的 v0.4.8，版本仍在持续发布，因此不适用项目停更警告。根据 v1.1.0 的发布说明，Nativ 现在包含 MLX-VLM 0.8.5。',
          '根据仍在描述 0.4 系列功能的 README，该应用集成了对话窗口、模型库、图像标签页、用于听写和会议笔记的音频扩展、带本地 API 的开发者页面、统计分析、系统监视器和菜单栏控制，还可以在对话旁的工作面板中打开文档、代码和网页。',
          '2026 年 12 月 23 日，仓库的 project.yml 仍写着 0.4.8 版，应用代码的最近一次改动在 2026 年 11 月 16 日；之后 main 分支上的提交只更新下载量和星标数据。发布页面列出了 v1.0.0 到 v1.1.0，常见问题称源代码在 GitHub 上以 MIT 许可证公开。PromptQuorum 没有核实 1.x 构建的源代码是否已发布。',
          '这些描述均为开发者的说法。PromptQuorum 没有运行过该应用，也没有核实速度、回答质量、图像质量和听写准确度。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**Nativ 的安装方式和普通 Mac 应用一样：下载 DMG 并拖入“应用程序”，或使用 Homebrew。**',
          '发布页面提供下载的最新版本是 v1.0.2（Nativ-1.0.2.dmg，2026 年 12 月 7 日）；v1.1.0（2026 年 12 月 16 日）没有列出任何文件。官网和 Homebrew cask 都显示版本为 1.0.2。README 给出了 Homebrew 命令，根据 README，安装后应用会通过 Sparkle 自行更新。常见问题称每个版本都经过 Apple 签名和公证，Nativ 不在 Mac App Store 上架。',
        ],
        columns: ['途径', '获取方式'],
        rows: [
          { '途径': '[DMG](https://github.com/Neywa-Labs/nativ/releases/latest)', '获取方式': '下载后将 Nativ 拖入“应用程序”' },
          { '途径': '[官网](https://runnativ.ai)', '获取方式': '“Download for macOS”按钮' },
          { '途径': 'Homebrew', '获取方式': 'brew install --cask nativ' },
          { '途径': '[源代码](https://github.com/Neywa-Labs/nativ)', '获取方式': 'make xcode-generate、make xcode-run（需 Xcode）' },
        ],
        note: '首次启动时，README 列出了一些可选步骤：选择或下载模型、为服务器设置 API 密钥，以及现在或之后授予麦克风、辅助功能和屏幕录制权限。PromptQuorum 没有运行安装程序，没有扫描下载文件，也没有核实公证。',
      },
      requirements: {
        id: 'requirements',
        title: '系统要求',
        content: [
          '**Nativ 需要搭载 Apple Silicon（M1 或更新）的 Mac、macOS 26 或更高版本，以及足以运行所选模型的统一内存。**',
          '该清单来自 README 和常见问题，后者说明 MLX 无法在 Intel Mac 上运行。应用本身没有公布最低内存要求。官网称小模型在 8 GB 内存上即可运行，16 GB 或以上可运行中等规模的模型，常见问题则说明模型所需内存大致等于其文件大小，再加上长对话所需的余量。首页列出了 3.20 GB、10.28 GB 和 19.38 GB 的模型，模型库会提示模型是否适合你的 Mac。PromptQuorum 没有测量内存占用或速度。',
        ],
        columns: ['项目', '来源中给出的数据'],
        rows: [
          { '项目': '芯片', '来源中给出的数据': 'Apple Silicon（M1 或更新）' },
          { '项目': '操作系统', '来源中给出的数据': 'macOS 26 或更高版本' },
          { '项目': '内存', '来源中给出的数据': '足以运行所选模型的统一内存' },
          { '项目': '内存参考', '来源中给出的数据': '模型文件大小，另加余量' },
          { '项目': '联网', '来源中给出的数据': '仅用于下载模型和更新' },
          { '项目': 'Hugging Face 令牌', '来源中给出的数据': '可选，用于受限模型' },
          { '项目': '从源码构建', '来源中给出的数据': 'Xcode、xcodegen、Python 3' },
        ],
        note: '根据 README，下载模型和首次构建所需的依赖仍然需要网络。可选权限（麦克风、辅助功能、屏幕录制）分别用于听写、会议录音和截图，常见问题说明其中任何一项都可以跳过。',
      },
      features: {
        id: 'features',
        title: '功能',
        content: [
          '**Nativ 的核心是带模型管理的本地对话应用，周围配有图像、音频、本地 API 和智能体集成。** 以下各项均为开发者在 README、仓库文档、常见问题和发布说明中的说法。',
        ],
        items: [
          '对话与视觉：流式对话、图片附件、推理过程展示、响应指标和持久聊天记录，多个独立窗口共用同一台服务器。',
          '图像：专用标签页，使用兼容的 MLX 图像模型生成和编辑图像。',
          '模型库：浏览并下载兼容的 Hugging Face 模型并获得内存适配提示，可把缓存迁到外置 APFS 硬盘，还能同时预加载语言、图像、语音和嵌入模型。',
          '本地 API：兼容 OpenAI 的对话、responses、图像、音频、嵌入和模型端点，以及 Anthropic Messages 端点，默认地址为 127.0.0.1:8080，管理路由可选设置 API 密钥。',
          '编程工具集成：可配置 Codex、Claude Code、Pi、Hermes、OpenCode、Aider、Goose、Crush、Qwen Code 和 OpenClaw，以及 VS Code、Cursor、Zed、JetBrains、Cline 和 Continue。',
          '音频扩展：任意应用中的听写（可以用“hey nativ”唤醒）、转写历史、带转写和摘要的会议笔记、按需会议录音；根据 v1.1.0 的发布说明，还有实时听写和实时会议字幕；可导出为 PDF、DOCX 或 TXT；听写的原始音频会在五分钟后删除。',
          '逐工具征得同意的 MCP 服务器、带任务套件的定时提示词、支持语义搜索的成果库、系统监视器，以及 KV 缓存量化和推测解码等高级推理设置。',
          '项目对话：对话可以读取和搜索你授权的项目文件夹中的文件，并带有可共享文档、代码和网站的工作面板；根据仓库文档，每个对话还可以选用独立的 Git worktree。',
          '1.x 版本：发布说明提到 Nativ Connect（抢先体验，在 iPhone 上使用 Mac 上的模型，登录为可选）、Nativ Distributed（抢先体验，把一个模型分布到通过雷雳连接的多台 Mac 上）、按所选访问级别浏览，以及从对话中搜索已保存的文档和录音。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与数据流向',
        content: [
          '**据开发者称，你的对话、提示词、文件和输出都留在你的 Mac 上；应用会联网下载模型和检查更新，诊断数据需要你主动同意，而通过 Nativ Connect 或调用外部服务的工具发送的内容会离开 Mac。**',
          '根据隐私政策（2026 年 11 月 27 日更新），模型在你自己的设备上运行，Neywa Labs 不存储你的内容，不用它训练 AI 模型，也不出售个人信息。诊断数据只有在你同意后才可能收集，Mac 应用会在首次启动时征求同意。政策列出了应用、macOS 和硬件信息、性能数据、设置为排除内容的错误日志，以及包含生成每条回答的模型名称的使用事件，并称这些数据不会获取会话内容。',
          '常见问题补充说，模型直接从 Hugging Face 下载，更新检查会到达 Neywa Labs 或其更新服务提供方，对方可能看到 IP 地址和应用版本等请求信息。政策还提到应用配置使用 Google 的服务 Firebase Remote Config（如果你已登录，请求会包含你的 Nativ Connect 账号标识，但不含任何内容），并称当模型使用获取实时信息的工具时，应用会把请求直接发给该服务，服务会收到查询的内容和你的 IP 地址。网站使用 PostHog 分析，根据政策，只有在你接受 Cookie 横幅后才会保存标识符。',
          'Nativ Connect（抢先体验）是“一切都留在设备上”这一原则的例外：根据政策，提示词、附件和回答经由部署在法兰克福 Amazon Web Services 上的中继服务器在 iPhone 和 Mac 之间传输，传输中加密但不是端到端加密，仅在内存中短暂处理，不会保留（政策的保留期限表列出 Nativ Connect 连接日志保留 365 天）；如果你不使用该中继，就没有任何内容经过 Nativ Connect。',
          '政策还涵盖了创建账号或购买许可证的用户所涉及的注册、许可证密钥和购买，使用条款提到将来可能推出 Nativ Pro 之类的付费方案。该仓库公开并采用 MIT 许可证，因此数据流向原则上可以被审查，但 PromptQuorum 没有这样做，仓库的版本文件仍写着 0.4.8。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁用',
        content: [
          '**Nativ 适合想要免费开源、无需账号的本地 AI 应用的 Apple Silicon Mac 用户。**',
        ],
        items: [
          '希望在一个应用里完成对话、图像生成和听写，并让模型在自己机器上运行的 Mac 用户。',
          '希望让 Claude Code、Codex、Aider 或编辑器通过兼容 OpenAI 或 Anthropic 的端点使用本地模型的开发者。',
          '想在 Hugging Face 上浏览并下载 MLX 模型、并获得内存适配提示的人。',
          '更看重仓库公开和 MIT 许可证的读者；请把仓库的版本文件与你安装的构建对照一下。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '尚未核实的内容',
        content: [
          '**Nativ 在某些情况下并不合适，也有几项内容尚未核实。**',
        ],
        items: [
          '不适合：Windows、Linux 或 Intel Mac 用户。该应用只能在 Apple Silicon 与 macOS 26 或更高版本上运行。',
          '不适合：需要长期口碑的人。仓库创建于 2026 年 7 月，发布页面列出 1.x 构建只是从 2026 年 12 月 2 日开始。',
          '未核实：速度、内存占用、回答质量、图像质量和听写准确度。PromptQuorum 没有运行过该应用。',
          '未核实：除模型下载和更新检查之外，是否确实没有任何数据离开 Mac。这是开发者的说法；政策本身就列出了含模型名称的可选诊断事件、Firebase Remote Config、调用外部服务的工具和 Nativ Connect 中继。PromptQuorum 没有审计代码，也没有检查网络流量。',
          '未核实：“Nativ Pro”会包含什么，以及是否会有付费方案。2026 年 12 月 23 日，PromptQuorum 在官网上没有找到任何此类方案或价格。',
          '未核实：开发者称自己是 mlx-vlm 和 mlx-audio 背后团队的说法（mlx-vlm 的 README 把 Neywa Labs 描述为 Nativ 背后的本地 AI 公司）、应用中可运行的模型数量和用户数量。PromptQuorum 在 2026 年 12 月 23 日读取到的独立报道是 Simon Willison 的一篇博客（2026 年 7 月 21 日），他写道该应用发现了他 Hugging Face 缓存中已有的 MLX 模型；PromptQuorum 没有找到更详细的实际使用测评。',
          '未核实：DMG 是否经过公证（常见问题称每个版本都经过公证）、1.x 构建的源代码是否已在仓库中发布，以及某个模型在你的 Mac 上至少需要多少内存。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Nativ 与替代方案对比',
        itemHeadings: true,
        content: [
          '**Nativ 与其他本地桌面应用和 Mac 推理工具存在竞争；PromptQuorum 没有实际对比过它们。** 下列工具均收录于目录，并根据本站上的点评进行描述。',
        ],
        columns: ['工具', '来源中的记载'],
        rows: [
          { '工具': 'Nativ', '来源中的记载': 'MIT；仅限 Mac；免费；内置 MLX 服务器' },
          { '工具': '[LM Studio](/zh/power-local-llm/lm-studio-review)', '来源中的记载': '专有软件，免费；Mac/Windows/Linux；模型浏览器' },
          { '工具': '[Jan](/zh/power-local-llm/jan-review)', '来源中的记载': 'Apache 2.0；Mac/Windows/Linux；免费；离线对话' },
          { '工具': '[oMLX](/zh/power-local-llm/omlx-review)', '来源中的记载': 'Apache-2.0；Mac；MLX 推理服务器和命令行' },
          { '工具': '[Osaurus](/zh/power-local-llm/osaurus-ai-review)', '来源中的记载': 'MIT（Mac 应用）；Mac/Windows；免费；Mac 版为 Swift' },
          { '工具': '[Ollama](/zh/power-local-llm/ollama-review)', '来源中的记载': 'MIT；Mac/Windows/Linux；免费；命令行和 API 服务器' },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Nativ 免费吗？',
            a: '据开发者称是免费的。官网称无需创建账号或购买额度，常见问题把该应用描述为免费、无订阅、采用 MIT 许可证的开源软件。使用条款说明，如果提供 Nativ Pro 之类的付费方案，会在购买前展示价格、计费和取消条款。',
          },
          {
            q: 'Nativ 能在哪些 Mac 上运行？',
            a: '搭载 Apple Silicon（M1 或更新）并运行 macOS 26 或更高版本的 Mac。常见问题解释说，Nativ 使用 MLX 框架，而 MLX 无法在 Intel Mac 上运行，因此不支持 Intel Mac、Windows 和 Linux。PromptQuorum 没有在任何 Mac 上测试过它。',
          },
          {
            q: '可以把 Nativ 和 Claude Code 或 Codex 一起用吗？',
            a: '据开发者称可以。Nativ 通过兼容 OpenAI 和 Anthropic 的端点提供已加载的模型，其“集成”页面可以配置 Claude Code、Codex、Pi、Hermes、OpenCode、Aider、Goose、Crush、Qwen Code 和 OpenClaw，以及 VS Code、Cursor、Zed、JetBrains 等编辑器。PromptQuorum 没有测试过这些配置。',
          },
          {
            q: '如何安装 Nativ？',
            a: '从官网或 GitHub 发布页下载 DMG，把 Nativ 拖入“应用程序”，或运行 brew install --cask nativ。提供 DMG 的最新版本是 v1.0.2；之后应用会通过 Sparkle 自行更新。PromptQuorum 没有运行安装过程。',
          },
          {
            q: 'Nativ 会把我的对话发送到别处吗？',
            a: '据开发者称，默认不会：对话、提示词、文件和回答都留在你的 Mac 上。应用会联网从 Hugging Face 下载模型并检查更新，诊断数据（包含每条回答的模型名称，但不含内容）只有在你于首次启动时同意后才会发送。如果你用 Nativ Connect（抢先体验）从 iPhone 聊天，政策称内容会经过一个没有端到端加密的中继。PromptQuorum 没有检查网络流量。',
          },
          {
            q: 'Nativ 除了对话还能做什么？',
            a: '据提供方称，它有可用兼容 MLX 图像模型生成和编辑图像的“图像”标签页，有支持在任意应用中听写、并提供带转写和摘要的会议笔记的音频扩展，还支持语音模型。PromptQuorum 未测试其中任何一项。',
          },
          {
            q: 'Nativ 的模型从哪里来？',
            a: '据 README，通过应用内的模型库从 Hugging Face 获取，模型库会在模型可能放不进你的 Mac 内存时给出提示。常见问题讲的是 MLX 格式的开放模型；仓库文档把可选的 GGUF 文件排除在下载大小之外，PromptQuorum 没有找到 Nativ 运行 GGUF 模型的说法。Hugging Face 令牌是可选的，仅受限模型需要。使用条款说明每个模型都有自己的许可，遵守许可由你自行负责。',
          },
          {
            q: 'Nativ 可以离线使用吗？',
            a: '据提供方称，模型下载完成后，对话、听写和图像生成无需联网。下载模型、首次构建依赖和检查更新仍需要网络。PromptQuorum 未测试离线使用。',
          },
          {
            q: 'Nativ 的本地 API 提供什么？',
            a: '据 README，提供与 OpenAI 兼容的聊天、responses、图像、音频、嵌入和模型端点，以及 Anthropic Messages 端点，默认地址为 127.0.0.1:8080，管理路由可选设置 API 密钥。PromptQuorum 未测试该 API。',
          },
          {
            q: 'Nativ 支持 MCP 服务器吗？',
            a: '据提供方称支持：可以连接 MCP 服务器并把其工具提供给对话使用，每个工具都需单独授权。README 还提到带任务套件的定时提示。PromptQuorum 未测试 MCP 支持。',
          },
          {
            q: 'Nativ 由谁开发，成熟度如何？',
            a: '使用条款将提供方列为位于波兰克拉科夫的 Neywa Labs sp. z o.o.，适用波兰法律。该仓库创建于 2026 年 7 月，发布页面列出了 2026 年 12 月 16 日的 v1.1.0，请预期会有变化。依赖它之前，请先在发布页面查看最新版本。',
          },
          {
            q: 'Nativ 如何处理听写音频和权限？',
            a: '据 README，原始听写音频在五分钟后删除，转写内容可导出为 PDF、DOCX 或 TXT。麦克风、辅助功能和屏幕录制权限均为可选，FAQ 称你可以跳过其中任何一项。PromptQuorum 未核实这一点。',
          },
          {
            q: '安装 Nativ 安全吗？',
            a: '常见问题称，每个版本都由团队签名并经过 Apple 公证，Nativ 不在 Mac App Store 上架，源代码在 GitHub 上以 MIT 许可证公开。PromptQuorum 没有核实公证，没有扫描下载文件，也没有审计代码；仓库的版本文件仍写着 0.4.8，而发布页面列出的是 1.x 构建。',
          },
          {
            q: '有 Nativ Pro 吗？',
            a: '使用条款（2026 年 9 月 17 日更新）称服务目前免费，如果提供 Nativ Pro 之类的付费方案，会在购买前展示条款。2026 年 12 月 23 日，PromptQuorum 在首页和常见问题中没有找到任何 Nativ Pro 方案或价格。',
          },
          {
            q: 'Nativ 需要多少内存？',
            a: '应用本身没有公布最低内存要求。官网称小模型在 8 GB 内存上即可运行，16 GB 或以上可运行中等规模的模型，常见问题则说明模型所需内存大致等于其文件大小，再加上长对话所需的余量，因此请选一个远小于 Mac 总内存的模型。首页列出了 3.20 GB、10.28 GB 和 19.38 GB 的模型。PromptQuorum 没有测量内存占用。',
          },
          {
            q: 'Nativ Connect 是什么？',
            a: '根据 1.0.0 的发布说明，Nativ Connect（抢先体验）可以让你在 iPhone 上使用 Mac 上的模型，在 iPhone 上发起的对话会在 Mac 上运行；使用默认浏览器登录是可选的，且只在这项功能中需要。隐私政策称，内容经由部署在法兰克福 Amazon Web Services 上的中继在设备之间传输，传输中加密但不是端到端加密，且不会保留；政策的保留期限表列出连接日志保留 365 天。PromptQuorum 没有测试过它。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '**如果你有一台 Apple Silicon Mac，想要一个集对话、图像、听写和编程智能体本地 API 于一体的免费开源本地 AI 应用，Nativ 值得一看。**',
          '从纸面上看，它覆盖面很广：内置 MLX 服务器、带适配提示的 Hugging Face 模型库、兼容 OpenAI 和 Anthropic 的端点、对十个编程智能体和六个编辑器的配置支持、含听写和会议笔记的音频扩展、项目对话和 MCP 支持；自 1.0 版起还有面向 iPhone 和多台 Mac 的抢先体验功能，v1.1.0 发布于 2026 年 12 月 16 日。',
          '取舍同样真实。它只能在 Apple Silicon 与 macOS 26 或更高版本上运行，是一个新项目，隐私政策描述了没有端到端加密的 Nativ Connect 中继和包含模型名称的诊断事件，而且尽管发布页面列出了 1.1.0，仓库的版本文件仍写着 0.4.8。PromptQuorum 没有测试过该应用：请先用小模型试用，阅读当前的隐私政策，并确认听写、图像生成和 API 适合你的用途后再依赖它。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Nativ 官网](https://runnativ.ai) — 功能、系统要求、内存参考和版本，读取于 2026 年 12 月 23 日。',
          '[常见问题](https://runnativ.ai/faq) — 系统要求、安装、隐私和集成，2026 年 12 月 4 日更新，读取于 2026 年 12 月 23 日。',
          '[隐私政策](https://runnativ.ai/privacy) — 数据处理、Nativ Connect 和诊断数据，2026 年 11 月 27 日更新，读取于 2026 年 12 月 23 日。',
          '[使用条款](https://runnativ.ai/terms) — 运营方、许可证和付费方案表述，2026 年 9 月 17 日更新，读取于 2026 年 12 月 23 日。',
          '[GitHub 仓库](https://github.com/Neywa-Labs/nativ) — 许可证、创建日期、版本文件和提交，读取于 2026 年 12 月 23 日。',
          '[README](https://github.com/Neywa-Labs/nativ#readme) — 功能、安装、系统要求和本地 API，读取于 2026 年 12 月 23 日。',
          '[发布页面](https://github.com/Neywa-Labs/nativ/releases) — v1.0.0 到 v1.1.0 的发布说明和日期，读取于 2026 年 12 月 23 日。',
          '[Homebrew cask](https://formulae.brew.sh/cask/nativ) — cask 版本 1.0.2，读取于 2026 年 12 月 23 日。',
          '[仓库文档](https://github.com/Neywa-Labs/nativ/tree/main/Docs) — 对话、语音和模型页面，读取于 2026 年 12 月 23 日。',
          '[mlx-vlm 的 README](https://github.com/Neywa-Labs/mlx-vlm) — 维护者的说明，读取于 2026 年 12 月 23 日。',
          '[Simon Willison 的博客](https://simonwillison.net/2026/Jul/21/nativ/) — 关于模型缓存发现的独立观察，2026 年 7 月 21 日，读取于 2026 年 12 月 23 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LM Studio 点评](/zh/power-local-llm/lm-studio-review) — 内置模型浏览器和服务器模式的桌面应用。',
          '[Jan 点评](/zh/power-local-llm/jan-review) — 注重离线使用的开源桌面对话应用。',
          '[oMLX 点评](/zh/power-local-llm/omlx-review) — 面向 Apple Silicon、带 SSD 缓存的 MLX 推理服务器。',
          '[Osaurus 点评](/zh/power-local-llm/osaurus-ai-review) — 面向 Apple Silicon Mac 的免费 MIT 许可原生 Swift 应用。',
          '[Ollama 点评](/zh/power-local-llm/ollama-review) — 带命令行和本地 API 的跨平台运行工具。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nativ-review-hero-ko.webp',
    title: 'Nativ 리뷰: MLX로 구동하는 무료 오픈소스 Mac용 로컬 AI 앱',
    seoTitle: 'Nativ 리뷰: MLX 기반 Mac용 무료 로컬 AI 앱',
    intro:
      'Nativ는 Neywa Labs가 만든 무료 Mac 앱으로, 내장된 MLX 서버를 통해 Apple Silicon에서 오픈 AI 모델을 실행합니다. 이미지 입력을 지원하는 채팅, 이미지 생성, 받아쓰기와 회의 노트에 더해 코딩 에이전트가 쓸 수 있는 OpenAI·Anthropic 호환 로컬 API를 제공합니다. 버전 1.0에서는 아이폰용 앱 선행 공개 기능을 위한 선택적 로그인이 추가되었습니다. 이 리뷰는 개발사의 웹사이트, 개인정보 처리방침과 이용 약관, GitHub 저장소, 릴리스 노트를 2026년 12월 23일에 읽은 내용을 바탕으로 합니다. PromptQuorum은 앱을 직접 테스트하지 않았습니다.',
    metaDescription:
      'Nativ는 MLX로 Apple Silicon에서 오픈 AI 모델을 실행하는 무료 Mac 앱입니다. 채팅, 이미지, 받아쓰기, 코딩 에이전트용 로컬 API를 제공합니다.',
    twitterDescription:
      'Nativ는 MLX로 오픈 모델을 Mac에서 실행합니다. 채팅, 이미지 생성, 받아쓰기, 코딩 에이전트용 로컬 API. 무료, MIT, Apple Silicon 전용. 개발사의 설명입니다.',
    audience:
      '무료 오픈소스 로컬 AI 앱을 찾는 Apple Silicon Mac 사용자, 코딩 에이전트를 로컬 모델에 연결하려는 개발자, 신생 오픈소스 프로젝트를 가늠해 보려는 독자',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Nativ 리뷰',
    targetKeywords: [
      'Nativ 리뷰',
      'Mac 로컬 AI 앱',
      'MLX 앱 Apple Silicon',
      'Nativ Neywa Labs',
      'LM Studio 대안 Mac',
      'Nativ 설치',
      'Nativ란',
      'Nativ MLX',
      'Nativ Pro',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**개발사에 따르면 Nativ는 Neywa Labs가 만든 무료 Mac 앱으로, 내장된 MLX 서버로 Apple Silicon에서 오픈 AI 모델을 실행하고 채팅, 이미지, 받아쓰기, 코딩 에이전트용 로컬 API를 더합니다. PromptQuorum은 테스트하지 않았습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Nativ는 무엇이며 누구에게 적합합니까?',
        answer:
          'Nativ는 mlx-vlm 서버, 모델 라이브러리, 채팅, 이미지 탭, 받아쓰기, 로컬 API를 묶은 네이티브 macOS 앱입니다. 계정 없이 로컬 AI를 쓰고 싶은 Apple Silicon 사용자와, Claude Code, Codex, 편집기를 자신의 Mac에 있는 모델에 연결하려는 개발자에게 적합합니다.',
        bullets: [
          '무료이며 MIT 라이선스입니다. Mac 전용이며 Apple Silicon(M1 이상)과 macOS 26 이상이 필요합니다.',
          '이미지 입력 채팅, 이미지 생성과 편집, 음성 모델, 회의 노트, 받아쓰기를 제공하며, 개발사에 따르면 모두 Mac에서 처리됩니다.',
          'OpenAI·Anthropic 호환 엔드포인트를 갖춘 로컬 서버가 있으며, 언급된 코딩 에이전트와 편집기를 위한 설정 도우미가 있습니다.',
          '모델은 MLX 형식으로 Hugging Face에서 가져오며, 메모리에 맞지 않을 수 있는 모델에는 앱이 경고를 표시합니다.',
          '버전 1.0(2026년 12월 2일)에서 아이폰용 선행 공개 기능인 Nativ Connect를 위한 선택적 로그인이 추가되었습니다. 개인정보 처리방침(2026년 11월 27일)에 따르면 이 중계 서버로 보내는 내용은 종단 간 암호화되지 않습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: '개요', anchor: 'overview' },
      { label: '설치 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '기능', anchor: 'features' },
      { label: '개인정보 보호와 데이터 흐름', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '아직 확인되지 않은 내용', anchor: 'who-should-not-use' },
      { label: '대안', anchor: 'alternatives' },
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
            text: 'Nativ는 Apple Silicon에서 오픈 AI 모델을 실행하고 채팅, 이미지, 받아쓰기, 코딩 도구용 로컬 API를 더한 무료 오픈소스 Mac 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '기업의 서버가 아니라 내 Mac에서 돌아가는 ChatGPT 같은 앱이라고 생각하면 됩니다. 모델을 고르면 한 번만 내려받으며, 개발사에 따르면 그 이후의 채팅, 받아쓰기, 이미지 생성은 인터넷 없이도 동작합니다.',
          },
        ],
        items: [
          'Mac 앱은 계정과 구독이 필요 없는 무료이며(개발사 설명), 이용 약관은 Nativ Pro 같은 유료 요금제를 제공하게 되면 구매 전에 조건을 보여 주겠다고 설명합니다. PromptQuorum은 2026년 12월 23일에 홈페이지와 FAQ를 읽었지만 Nativ Pro 요금제나 가격을 찾지 못했습니다.',
          'Apple Silicon(M1 이상)과 macOS 26 이상이 설치된 Mac에서만 동작합니다. MLX는 Intel Mac에서 실행되지 않습니다.',
          '기능: 이미지 입력 채팅, 이미지 생성과 편집, 음성 모델, 모든 앱에서의 받아쓰기, 회의 노트, 예약 프롬프트, 도구별 동의가 필요한 MCP 서버.',
          '릴리스 노트에 따르면 버전 1.0 이후에는 Nativ Connect(선행 공개: 아이폰에서 Mac의 모델 사용, 로그인은 선택)와 Nativ Distributed(선행 공개: 썬더볼트로 연결한 여러 Mac에 모델 분산)가 추가되었습니다.',
          '8080 포트의 로컬 서버가 OpenAI·Anthropic 호환 엔드포인트를 제공하며, 앱이 Claude Code, Codex, OpenCode, Aider, Goose 같은 코딩 에이전트가 이를 쓰도록 설정해 줍니다.',
          'PromptQuorum은 앱을 테스트하지 않았습니다. 개인정보 처리방침(2026년 11월 27일)에 따르면 프랑크푸르트의 Nativ Connect 중계 서버를 거치는 내용은 전송 중에는 암호화되지만 종단 간 암호화는 아니며, 진단 이벤트에는 모델 이름이 포함됩니다. 저장소의 버전 파일은 여전히 0.4.8이고 릴리스 페이지에는 1.x 빌드가 올라와 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개인정보 처리방침에 따르면 Neywa Labs는 채팅, 프롬프트, 파일, 출력을 저장하거나 사용하지 않으며, 진단 데이터는 Mac 앱이 첫 실행 때 받는 동의가 있을 때만 수집됩니다. 그래도 앱은 Hugging Face에서 모델을 내려받고 업데이트를 확인하기 위해 인터넷에 접속합니다.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '개요',
        content: [
          '**Nativ는 내장된 mlx-vlm 서버와 MLX 런타임을 감싼 SwiftUI Mac 앱이어서, 별도의 서버를 설정하지 않고도 Apple Silicon에서 오픈 모델을 실행할 수 있습니다.**',
          '이 프로젝트는 [Neywa Labs](https://neywalabs.ai)가 [github.com/Neywa-Labs/nativ](https://github.com/Neywa-Labs/nativ)에서 공개적으로 개발합니다. 이용 약관은 운영 주체를 폴란드 크라쿠프의 Neywa Labs sp. z o.o.로 기재합니다. 개발사는 스스로를 오픈소스 라이브러리 mlx-vlm과 mlx-audio를 만든 팀이라고 소개하며, mlx-vlm README도 Neywa Labs를 Nativ를 만든 로컬 AI 기업으로 설명합니다. 저장소는 2026년 7월에 만들어졌습니다. GitHub에는 2026년 12월 16일의 v1.1.0, 2026년 12월 2일의 v1.0.0, 2026년 11월 23일의 v0.4.8이 올라와 있어 릴리스가 계속되고 있으므로 방치 프로젝트 경고는 적용되지 않습니다. v1.1.0 릴리스 노트에 따르면 Nativ에는 이제 MLX-VLM 0.8.5가 포함됩니다.',
          'README는 여전히 0.4 시리즈 기능을 설명하고 있으며, 그에 따르면 앱은 채팅 창, 모델 라이브러리, 이미지 탭, 받아쓰기와 회의 노트를 위한 오디오 확장, 로컬 API가 있는 개발자 페이지, 분석, 시스템 모니터, 메뉴 막대 제어를 결합합니다. 채팅 옆 작업 창에서 문서, 코드, 웹 페이지도 열 수 있습니다.',
          '2026년 12월 23일 기준 저장소의 project.yml은 여전히 버전 0.4.8이었고 앱 코드의 마지막 변경은 2026년 11월 16일이었습니다. 이후 main 브랜치의 커밋은 다운로드 수와 별표 수치만 갱신합니다. 릴리스 페이지에는 v1.0.0부터 v1.1.0까지가 올라와 있으며, FAQ는 소스 코드가 GitHub에서 MIT 라이선스로 공개되어 있다고 설명합니다. PromptQuorum은 1.x 빌드의 소스 코드가 공개되어 있는지는 확인하지 않았습니다.',
          '이러한 설명은 개발사의 주장입니다. PromptQuorum은 앱을 실행하지 않았으며 속도, 답변 품질, 이미지 품질, 받아쓰기 정확도를 확인하지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**Nativ는 일반 Mac 앱처럼 DMG를 내려받아 응용 프로그램 폴더로 끌어다 놓거나 Homebrew로 설치합니다.**',
          '릴리스 페이지에 다운로드가 있는 최신 버전은 v1.0.2(Nativ-1.0.2.dmg, 2026년 12월 7일)이며, v1.1.0(2026년 12월 16일)에는 파일이 올라와 있지 않습니다. 웹사이트와 Homebrew cask는 모두 버전 1.0.2를 표시합니다. README에는 Homebrew 명령이 있고, README에 따르면 설치 후에는 앱이 Sparkle로 스스로 업데이트합니다. FAQ는 모든 릴리스가 Apple의 서명과 공증을 거쳤으며 Nativ는 Mac App Store에 없다고 설명합니다.',
        ],
        columns: ['방법', '설치 방법'],
        rows: [
          { '방법': '[DMG](https://github.com/Neywa-Labs/nativ/releases/latest)', '설치 방법': '내려받아 Nativ를 응용 프로그램으로 끌어다 놓기' },
          { '방법': '[웹사이트](https://runnativ.ai)', '설치 방법': '“Download for macOS” 버튼' },
          { '방법': 'Homebrew', '설치 방법': 'brew install --cask nativ' },
          { '방법': '[소스 코드](https://github.com/Neywa-Labs/nativ)', '설치 방법': 'make xcode-generate, make xcode-run (Xcode 필요)' },
        ],
        note: '첫 실행 때 README는 선택 단계를 나열합니다. 모델을 고르거나 내려받기, 서버용 API 키 설정, 마이크, 손쉬운 사용, 화면 기록 권한을 지금 또는 나중에 허용하기입니다. PromptQuorum은 설치 프로그램을 실행하지 않았고 내려받은 파일을 검사하지 않았으며 공증도 확인하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        content: [
          '**Nativ에는 Apple Silicon(M1 이상) Mac, macOS 26 이상, 선택한 모델에 충분한 통합 메모리가 필요합니다.**',
          '이 목록은 README와 FAQ에서 가져온 것으로, FAQ는 MLX가 Intel Mac에서 실행되지 않는다고 설명합니다. 앱 자체의 최소 메모리는 공개되어 있지 않습니다. 웹사이트는 작은 모델은 8 GB에서 실행되고 16 GB 이상이면 중간 크기 모델을 다룰 수 있다고 하며, FAQ는 모델에 파일 크기와 비슷한 양의 메모리에 더해 긴 대화를 위한 여유가 필요하다고 설명합니다. 홈페이지에는 3.20 GB, 10.28 GB, 19.38 GB 모델이 소개되어 있고, 모델 라이브러리는 사용 중인 Mac에 맞는지 경고를 표시합니다. PromptQuorum은 메모리 사용량과 속도를 측정하지 않았습니다.',
        ],
        columns: ['항목', '명시된 내용'],
        rows: [
          { '항목': '칩', '명시된 내용': 'Apple Silicon(M1 이상)' },
          { '항목': '운영체제', '명시된 내용': 'macOS 26 이상' },
          { '항목': '메모리', '명시된 내용': '모델에 충분한 통합 메모리' },
          { '항목': '메모리 안내', '명시된 내용': '모델 파일 크기에 여유분 더하기' },
          { '항목': '인터넷', '명시된 내용': '모델 다운로드와 업데이트에만 필요' },
          { '항목': 'Hugging Face 토큰', '명시된 내용': '선택, 제한된 모델용' },
          { '항목': '소스에서 빌드', '명시된 내용': 'Xcode, xcodegen, Python 3' },
        ],
        note: 'README에 따르면 모델 다운로드와 첫 빌드 때의 의존성 설치에는 여전히 네트워크 접속이 필요합니다. 선택 권한(마이크, 손쉬운 사용, 화면 기록)은 받아쓰기, 회의 녹음, 스크린샷 첨부를 켜며, FAQ는 어느 것이든 건너뛸 수 있다고 설명합니다.',
      },
      features: {
        id: 'features',
        title: '기능',
        content: [
          '**Nativ의 핵심은 모델 관리를 갖춘 로컬 채팅 앱이며, 그 주변에 이미지, 오디오, 로컬 API, 에이전트 연동이 있습니다.** 아래 항목은 모두 README, 저장소 문서, FAQ, 릴리스 노트에 있는 개발사의 주장입니다.',
        ],
        items: [
          '채팅과 비전: 스트리밍 대화, 이미지 첨부, 추론 과정 표시, 응답 지표, 대화 기록 보관을 지원하며, 여러 독립 창이 하나의 서버를 공유합니다.',
          '이미지: 전용 탭에서 호환되는 MLX 이미지 모델로 이미지를 생성하고 편집합니다.',
          '모델 라이브러리: 호환되는 Hugging Face 모델을 메모리 적합 경고와 함께 찾아 내려받고, 캐시를 외장 APFS 드라이브로 옮기며, 언어, 이미지, 음성, 임베딩 모델을 함께 미리 불러올 수 있습니다.',
          '로컬 API: 채팅, responses, 이미지, 오디오, 임베딩, 모델용 OpenAI 호환 엔드포인트와 Anthropic Messages 엔드포인트를 기본 127.0.0.1:8080에서 제공하며, 관리 경로용 API 키는 선택 사항입니다.',
          '코딩 도구 연동: Codex, Claude Code, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code, OpenClaw와 VS Code, Cursor, Zed, JetBrains, Cline, Continue를 설정해 줍니다.',
          '오디오 확장: 모든 앱에서의 받아쓰기("hey nativ"라고 말해 시작할 수도 있음), 전사 기록, 전사본과 요약이 있는 회의 노트, 요청 시 회의 녹음을 제공하며, v1.1.0 릴리스 노트에 따르면 실시간 받아쓰기와 회의 실시간 자막도 있습니다. PDF·DOCX·TXT로 내보낼 수 있고, 받아쓰기의 원본 오디오는 5분 뒤 삭제됩니다.',
          '도구별 동의가 필요한 MCP 서버, 작업 키트가 있는 예약 프롬프트, 의미 검색이 되는 결과물 라이브러리, 시스템 모니터, KV 캐시 양자화와 추측 디코딩 같은 고급 추론 설정.',
          '프로젝트 채팅: 채팅이 허용한 프로젝트 폴더의 파일을 읽고 검색할 수 있으며, 문서, 코드, 웹사이트를 위한 공유 작업 창이 있습니다. 저장소 문서에 따르면 채팅마다 별도의 Git worktree를 선택해 쓸 수도 있습니다.',
          '버전 1.x: 릴리스 노트에는 Nativ Connect(선행 공개, 아이폰에서 Mac의 모델 사용, 로그인은 선택), Nativ Distributed(선행 공개, 썬더볼트로 연결한 여러 Mac에 모델 분산), 선택한 접근 수준으로 하는 브라우징, 저장된 문서와 녹음을 채팅에서 검색하는 기능이 언급되어 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 데이터 흐름',
        content: [
          '**개발사에 따르면 채팅, 프롬프트, 파일, 출력은 Mac에 남습니다. 앱은 모델을 내려받고 업데이트를 확인하기 위해 접속하며, 진단 데이터는 동의한 경우에만 수집됩니다. 다만 Nativ Connect나 외부 서비스를 쓰는 도구로 보내는 내용은 Mac 밖으로 나갑니다.**',
          '개인정보 처리방침(2026년 11월 27일 업데이트)에 따르면 모델은 사용자 자신의 기기에서 실행되며, Neywa Labs는 사용자의 콘텐츠를 저장하지 않고, AI 모델 학습에 쓰지 않으며, 개인정보를 판매하지 않습니다. 진단 데이터는 Mac 앱이 첫 실행 때 받는 동의가 있을 때만 수집될 수 있습니다. 방침은 앱, macOS, 하드웨어 정보, 성능 수치, 콘텐츠를 제외하도록 설정된 오류 로그, 각 답변을 만든 모델의 이름이 포함된 기능 사용 이벤트를 나열하며, 이 중 어느 것도 세션 내용을 수집하지 않는다고 설명합니다.',
          'FAQ는 모델이 Hugging Face에서 직접 내려받아지며, 업데이트 확인은 Neywa Labs 또는 업데이트 제공 업체에 도달해 IP 주소와 앱 버전 같은 요청 정보가 보일 수 있다고 덧붙입니다. 방침은 또한 앱 설정에 Google의 서비스인 Firebase Remote Config를 쓴다고 밝히며(로그인한 경우 요청에 Nativ Connect 계정 식별자가 포함되지만 콘텐츠는 포함되지 않음), 모델이 실시간 정보를 가져오는 도구를 쓸 때는 앱이 그 서비스에 직접 요청을 보내고 서비스는 조회한 항목과 IP 주소를 받는다고 설명합니다. 웹사이트는 PostHog 분석을 사용하며, 방침에 따르면 쿠키 배너에 동의한 경우에만 식별자를 저장합니다.',
          'Nativ Connect(선행 공개)는 모든 것이 기기에 남는다는 원칙의 예외입니다. 방침에 따르면 프롬프트, 첨부 파일, 답변은 프랑크푸르트의 Amazon Web Services에 있는 중계 서버를 거쳐 아이폰과 Mac 사이를 오가며, 전송 중에는 암호화되지만 종단 간 암호화는 아니고, 메모리에서 잠시 처리될 뿐 보관되지 않습니다(방침의 보관 기간 표에는 Nativ Connect 연결 로그가 365일로 나와 있습니다). 중계 서버를 쓰지 않으면 어떤 콘텐츠도 Nativ Connect를 거치지 않습니다.',
          '방침은 계정을 만들거나 라이선스를 구매한 경우의 가입, 라이선스 키, 구매 항목도 다루며, 이용 약관은 Nativ Pro 같은 유료 요금제가 나중에 제공될 수 있다고 언급합니다. 저장소는 공개되어 있고 MIT 라이선스라서 데이터 흐름을 원칙적으로 점검할 수 있지만, PromptQuorum은 점검하지 않았습니다. 저장소의 버전 파일은 여전히 0.4.8입니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        content: [
          '**Nativ는 계정 없이 쓰는 무료 오픈소스 로컬 AI 앱을 원하는 Apple Silicon Mac 사용자에게 적합합니다.**',
        ],
        items: [
          '채팅, 이미지 생성, 받아쓰기를 자신의 기기에서 모델을 실행하는 하나의 앱으로 쓰고 싶은 Mac 사용자.',
          'Claude Code, Codex, Aider, 편집기가 OpenAI·Anthropic 호환 엔드포인트로 로컬 모델을 쓰게 하려는 개발자.',
          'Hugging Face의 MLX 모델을 메모리 적합 경고와 함께 찾아 내려받고 싶은 분.',
          '공개 저장소와 MIT 라이선스가 있는 프로젝트를 선호하는 독자. 저장소의 버전 파일과 설치하는 빌드를 비교해 보십시오.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '아직 확인되지 않은 내용',
        content: [
          '**Nativ가 맞지 않는 상황이 있으며, 확인하지 못한 세부 사항도 여럿 있습니다.**',
        ],
        items: [
          '적합하지 않음: Windows, Linux, Intel Mac 사용자. 앱은 Apple Silicon과 macOS 26 이상에서만 동작합니다.',
          '적합하지 않음: 긴 검증 이력이 필요한 분. 저장소는 2026년 7월에 만들어졌고 릴리스 페이지에 1.x 빌드가 올라온 것은 2026년 12월 2일부터입니다.',
          '확인하지 못함: 속도, 메모리 사용량, 답변 품질, 이미지 품질, 받아쓰기 정확도. PromptQuorum은 앱을 실행하지 않았습니다.',
          '확인하지 못함: 모델 다운로드와 업데이트 확인 외에는 Mac 밖으로 아무것도 나가지 않는다는 점. 이는 개발사의 주장이며, 방침 자체가 모델 이름이 포함된 선택적 진단 이벤트, Firebase Remote Config, 외부 서비스를 쓰는 도구, Nativ Connect 중계 서버를 나열합니다. PromptQuorum은 코드를 감사하거나 네트워크 트래픽을 검사하지 않았습니다.',
          '확인하지 못함: "Nativ Pro"에 무엇이 포함될지, 그리고 유료 요금제가 생길지. PromptQuorum은 2026년 12월 23일에 웹사이트를 읽었지만 그런 요금제나 가격을 찾지 못했습니다.',
          '확인하지 못함: mlx-vlm과 mlx-audio를 만든 팀이라는 개발사의 주장(mlx-vlm README는 Neywa Labs를 Nativ를 만든 로컬 AI 기업으로 설명합니다), 앱에서 실행되는 모델의 수, 사용자 수. PromptQuorum이 2026년 12월 23일에 읽은 독립적인 보도는 Simon Willison의 블로그 글(2026년 7월 21일)이며, 그는 앱이 자신의 Hugging Face 캐시에 이미 있던 MLX 모델을 찾아냈다고 썼습니다. 그보다 긴 검증은 찾지 못했습니다.',
          '확인하지 못함: DMG가 공증(notarization)되었는지(FAQ는 모든 릴리스가 공증되었다고 설명합니다), 1.x 빌드의 소스 코드가 저장소에 공개되어 있는지, 특정 모델이 사용 중인 Mac에서 최소 얼마의 메모리를 필요로 하는지.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Nativ와 대안 비교',
        itemHeadings: true,
        content: [
          '**Nativ는 다른 로컬 데스크톱 앱 및 Mac용 추론 도구와 경쟁하며, PromptQuorum은 이들을 직접 비교해 보지 않았습니다.** 아래 도구는 디렉터리에 있으며 이 사이트의 리뷰를 바탕으로 설명합니다.',
        ],
        columns: ['도구', '출처에 기재된 내용'],
        rows: [
          { '도구': 'Nativ', '출처에 기재된 내용': 'MIT, Mac 전용, 무료, MLX 서버 내장' },
          { '도구': '[LM Studio](/ko/power-local-llm/lm-studio-review)', '출처에 기재된 내용': '독점, 무료, Mac/Windows/Linux, 모델 브라우저' },
          { '도구': '[Jan](/ko/power-local-llm/jan-review)', '출처에 기재된 내용': 'Apache 2.0, Mac/Windows/Linux, 무료, 오프라인 채팅' },
          { '도구': '[oMLX](/ko/power-local-llm/omlx-review)', '출처에 기재된 내용': 'Apache-2.0, Mac, MLX 추론 서버와 CLI' },
          { '도구': '[Osaurus](/ko/power-local-llm/osaurus-ai-review)', '출처에 기재된 내용': 'MIT(Mac 앱), Mac/Windows, 무료, Mac용은 Swift' },
          { '도구': '[Ollama](/ko/power-local-llm/ollama-review)', '출처에 기재된 내용': 'MIT, Mac/Windows/Linux, 무료, CLI와 API 서버' },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Nativ는 무료입니까?',
            a: '개발사에 따르면 무료입니다. 웹사이트는 계정을 만들거나 크레딧을 구매할 필요가 없다고 하며, FAQ는 이 앱을 구독이 없는 MIT 라이선스 오픈소스로 설명합니다. 이용 약관은 Nativ Pro 같은 유료 요금제를 제공하게 되면 가격, 청구, 해지 조건을 구매 전에 보여 주겠다고 설명합니다.',
          },
          {
            q: 'Nativ는 어떤 Mac에서 동작합니까?',
            a: 'Apple Silicon(M1 이상)과 macOS 26 이상이 설치된 Mac에서 동작합니다. FAQ는 Nativ가 Intel Mac에서 실행되지 않는 MLX 프레임워크를 쓰므로 Intel Mac, Windows, Linux는 지원되지 않는다고 설명합니다. PromptQuorum은 어떤 Mac에서도 테스트하지 않았습니다.',
          },
          {
            q: 'Nativ를 Claude Code나 Codex와 함께 쓸 수 있습니까?',
            a: '개발사에 따르면 가능합니다. Nativ는 불러온 모델을 OpenAI·Anthropic 호환 엔드포인트로 제공하며, Integrations 페이지가 Claude Code, Codex, Pi, Hermes, OpenCode, Aider, Goose, Crush, Qwen Code, OpenClaw와 VS Code, Cursor, Zed, JetBrains 같은 편집기를 설정해 줍니다. PromptQuorum은 이 설정을 테스트하지 않았습니다.',
          },
          {
            q: 'Nativ는 어떻게 설치합니까?',
            a: '웹사이트나 GitHub 릴리스 페이지에서 DMG를 내려받아 Nativ를 응용 프로그램으로 끌어다 놓거나 brew install --cask nativ를 실행합니다. DMG가 있는 최신 버전은 v1.0.2이며, 이후에는 앱이 Sparkle로 스스로 업데이트합니다. PromptQuorum은 설치를 실행하지 않았습니다.',
          },
          {
            q: 'Nativ가 내 채팅을 어딘가로 보냅니까?',
            a: '개발사에 따르면 기본적으로는 보내지 않습니다. 채팅, 프롬프트, 파일, 답변은 Mac에 남습니다. 앱은 Hugging Face에서 모델을 내려받고 업데이트를 확인하기 위해 접속하며, 진단 데이터(각 답변의 모델 이름은 포함하지만 콘텐츠는 포함하지 않음)는 첫 실행 때 동의한 경우에만 전송됩니다. 아이폰에서 채팅하려고 Nativ Connect(선행 공개)를 쓰면, 방침에 따르면 내용이 종단 간 암호화되지 않는 중계 서버를 거칩니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
          {
            q: 'Nativ는 채팅 외에 무엇을 할 수 있습니까?',
            a: '제공자에 따르면 호환되는 MLX 이미지 모델로 이미지를 생성하고 편집하는 이미지 탭, 모든 앱에서 쓰는 받아쓰기와 전사 및 요약이 포함된 회의 노트를 제공하는 오디오 확장, 그리고 음성 모델 지원이 있습니다. PromptQuorum은 이 중 어느 것도 테스트하지 않았습니다.',
          },
          {
            q: 'Nativ의 모델은 어디에서 옵니까?',
            a: 'README에 따르면 앱 내 모델 라이브러리를 통해 Hugging Face에서 받으며, 모델이 Mac 메모리에 맞지 않을 수 있으면 경고를 표시합니다. FAQ는 MLX 형식의 오픈 모델을 언급하며, 저장소 문서는 선택적인 GGUF 파일을 다운로드 크기에서 제외합니다. Nativ가 GGUF 모델을 실행한다는 설명은 찾지 못했습니다. Hugging Face 토큰은 선택 사항이고 접근이 제한된 모델에만 필요합니다. 이용약관에는 각 모델에 자체 라이선스가 있으며 이를 준수할 책임은 사용자에게 있다고 되어 있습니다.',
          },
          {
            q: 'Nativ는 오프라인에서 작동합니까?',
            a: '제공자에 따르면 모델을 내려받은 뒤에는 채팅, 받아쓰기, 이미지 생성을 인터넷 연결 없이 사용할 수 있습니다. 모델 다운로드, 처음 빌드할 때의 의존성, 업데이트 확인에는 여전히 네트워크가 필요합니다. PromptQuorum은 오프라인 사용을 테스트하지 않았습니다.',
          },
          {
            q: 'Nativ의 로컬 API는 무엇을 제공합니까?',
            a: 'README에 따르면 채팅, responses, 이미지, 오디오, 임베딩, 모델용 OpenAI 호환 엔드포인트와 Anthropic Messages 엔드포인트를 기본적으로 127.0.0.1:8080에서 제공하며, 관리 경로에는 선택적 API 키를 설정할 수 있습니다. PromptQuorum은 API를 테스트하지 않았습니다.',
          },
          {
            q: 'Nativ는 MCP 서버를 지원합니까?',
            a: '제공자에 따르면 그렇습니다. MCP 서버를 연결해 그 도구를 채팅에서 사용할 수 있으며, 도구별로 동의를 받습니다. README에는 작업 키트가 포함된 예약 프롬프트도 언급되어 있습니다. PromptQuorum은 MCP 지원을 테스트하지 않았습니다.',
          },
          {
            q: 'Nativ는 누가 만들며 얼마나 성숙했습니까?',
            a: '이용약관은 제공자를 폴란드 크라쿠프의 Neywa Labs sp. z o.o.로 명시하고 폴란드 법을 적용합니다. 저장소는 2026년 7월에 만들어졌고 릴리스 페이지에는 2026년 12월 16일의 v1.1.0이 올라와 있으므로 변경이 있을 수 있습니다. 의존하기 전에 릴리스 페이지에서 최신 버전을 확인하십시오.',
          },
          {
            q: 'Nativ는 받아쓰기 음성과 권한을 어떻게 다룹니까?',
            a: 'README에 따르면 받아쓰기 원본 음성은 5분 뒤에 삭제되고, 전사 내용은 PDF, DOCX, TXT로 내보낼 수 있습니다. 마이크, 손쉬운 사용, 화면 기록 권한은 선택 사항이며 FAQ에 따르면 어느 것이든 건너뛸 수 있습니다. PromptQuorum은 이를 확인하지 않았습니다.',
          },
          {
            q: 'Nativ를 설치해도 안전합니까?',
            a: 'FAQ는 모든 릴리스가 팀의 서명과 Apple의 공증을 거쳤고, Nativ는 Mac App Store에 없으며, 소스 코드는 GitHub에서 MIT 라이선스로 공개되어 있다고 설명합니다. PromptQuorum은 공증을 확인하거나 내려받은 파일을 검사하거나 코드를 감사하지 않았습니다. 저장소의 버전 파일은 여전히 0.4.8이고 릴리스 페이지에는 1.x 빌드가 올라와 있습니다.',
          },
          {
            q: 'Nativ Pro가 있습니까?',
            a: '이용 약관(2026년 9월 17일 업데이트)은 서비스가 현재 무료이며 Nativ Pro 같은 유료 요금제를 제공하게 되면 구매 전에 조건을 보여 주겠다고 설명합니다. PromptQuorum은 2026년 12월 23일에 홈페이지와 FAQ를 읽었지만 Nativ Pro 요금제나 가격을 찾지 못했습니다.',
          },
          {
            q: 'Nativ에는 메모리가 얼마나 필요합니까?',
            a: '앱 자체의 최소 메모리는 공개되어 있지 않습니다. 웹사이트는 작은 모델은 8 GB에서 실행되고 16 GB 이상이면 중간 크기 모델을 다룰 수 있다고 하며, FAQ는 모델에 파일 크기와 비슷한 양의 메모리에 더해 긴 대화를 위한 여유가 필요하다고 설명하므로, Mac의 전체 메모리보다 한참 작은 모델을 고르십시오. 홈페이지에는 3.20 GB, 10.28 GB, 19.38 GB 모델이 소개되어 있습니다. PromptQuorum은 메모리 사용량을 측정하지 않았습니다.',
          },
          {
            q: 'Nativ Connect란 무엇입니까?',
            a: '버전 1.0.0 릴리스 노트에 따르면 Nativ Connect(선행 공개)는 아이폰에서 Mac의 모델을 쓸 수 있게 하며, 아이폰에서 시작한 채팅은 Mac에서 실행됩니다. 기본 브라우저로 로그인하는 것은 선택 사항이며 이 기능에만 필요합니다. 개인정보 처리방침은 내용이 프랑크푸르트의 Amazon Web Services에 있는 중계 서버를 거쳐 기기 사이를 오가며, 전송 중에는 암호화되지만 종단 간 암호화는 아니고 보관되지 않는다고 설명합니다. 다만 방침의 보관 기간 표에는 연결 로그가 365일로 나와 있습니다. PromptQuorum은 테스트하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '**Apple Silicon Mac이 있고 채팅, 이미지, 받아쓰기, 코딩 에이전트용 로컬 API를 하나로 묶은 무료 오픈소스 로컬 AI 앱을 원한다면 Nativ는 살펴볼 만합니다.**',
          '사양상 범위가 넓습니다. 내장 MLX 서버, 적합 경고가 있는 Hugging Face 모델 라이브러리, OpenAI·Anthropic 호환 엔드포인트, 10개 코딩 에이전트와 6개 편집기 설정, 받아쓰기와 회의 노트가 있는 오디오 확장, 프로젝트 채팅, MCP 지원을 갖췄습니다. 버전 1.0부터는 아이폰과 여러 Mac용 기능이 선행 공개로 더해졌고, 2026년 12월 16일에 v1.1.0이 나왔습니다.',
          '절충점도 분명합니다. Apple Silicon과 macOS 26 이상에서만 동작하고, 신생 프로젝트이며, 개인정보 처리방침은 종단 간 암호화가 없는 Nativ Connect 중계 서버와 모델 이름이 포함된 진단 이벤트를 설명하고, 릴리스 페이지에 v1.1.0이 올라와 있는데도 저장소의 버전 파일은 여전히 0.4.8입니다. PromptQuorum은 앱을 테스트하지 않았으므로, 작은 모델로 시작하고 최신 개인정보 처리방침을 읽은 뒤 받아쓰기, 이미지 생성, API가 용도에 맞는지 확인한 다음 의존하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Nativ 웹사이트](https://runnativ.ai) — 기능, 요구 사항, 메모리 안내, 버전. 2026년 12월 23일에 읽음.',
          '[FAQ](https://runnativ.ai/faq) — 요구 사항, 설치, 개인정보, 연동. 2026년 12월 4일 업데이트, 2026년 12월 23일에 읽음.',
          '[개인정보 처리방침](https://runnativ.ai/privacy) — 데이터 처리, Nativ Connect, 진단 데이터. 2026년 11월 27일 업데이트, 2026년 12월 23일에 읽음.',
          '[이용 약관](https://runnativ.ai/terms) — 운영 주체, 라이선스, 유료 요금제 표현. 2026년 9월 17일 업데이트, 2026년 12월 23일에 읽음.',
          '[GitHub 저장소](https://github.com/Neywa-Labs/nativ) — 라이선스, 생성일, 버전 파일, 커밋. 2026년 12월 23일에 읽음.',
          '[README](https://github.com/Neywa-Labs/nativ#readme) — 기능, 설치, 요구 사항, 로컬 API. 2026년 12월 23일에 읽음.',
          '[릴리스](https://github.com/Neywa-Labs/nativ/releases) — v1.0.0부터 v1.1.0까지의 릴리스 노트와 날짜. 2026년 12월 23일에 읽음.',
          '[Homebrew cask](https://formulae.brew.sh/cask/nativ) — cask 버전 1.0.2. 2026년 12월 23일에 읽음.',
          '[저장소 문서](https://github.com/Neywa-Labs/nativ/tree/main/Docs) — 채팅, 음성, 모델 페이지. 2026년 12월 23일에 읽음.',
          '[mlx-vlm README](https://github.com/Neywa-Labs/mlx-vlm) — 유지 관리자의 설명. 2026년 12월 23일에 읽음.',
          '[Simon Willison의 블로그](https://simonwillison.net/2026/Jul/21/nativ/) — 모델 캐시 감지에 대한 독립적인 관찰, 2026년 7월 21일. 2026년 12월 23일에 읽음.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 모델 브라우저와 서버 모드를 내장한 데스크톱 앱.',
          '[Jan 리뷰](/ko/power-local-llm/jan-review) — 오프라인 사용을 중시하는 오픈소스 데스크톱 채팅 앱.',
          '[oMLX 리뷰](/ko/power-local-llm/omlx-review) — SSD 캐시를 갖춘 Apple Silicon용 MLX 기반 추론 서버.',
          '[Osaurus 리뷰](/ko/power-local-llm/osaurus-ai-review) — Apple Silicon Mac용 무료 MIT 라이선스 네이티브 Swift 앱.',
          '[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 명령줄과 로컬 API를 갖춘 크로스 플랫폼 실행 도구.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nativ-review-hero-ar.webp',
    title: 'مراجعة Nativ: تطبيق مجاني ومفتوح المصدر للذكاء الاصطناعي المحلي على Mac مع MLX',
    seoTitle: 'مراجعة Nativ: تطبيق ذكاء اصطناعي محلي مجاني لـ Mac',
    intro:
      'Nativ تطبيق Mac مجاني من Neywa Labs، يشغّل نماذج الذكاء الاصطناعي المفتوحة على Apple Silicon عبر خادم MLX مرفق. يوفّر دردشة مع إدخال الصور وتوليد الصور والإملاء وملاحظات الاجتماعات، إضافة إلى واجهة برمجة محلية متوافقة مع OpenAI وAnthropic يمكن لوكلاء البرمجة استخدامها. وأضاف الإصدار 1.0 تسجيل دخول اختياريًا لميزة iPhone المتاحة بالوصول المبكر. تستند هذه المراجعة إلى موقع المطوّر وسياسة الخصوصية وشروط الاستخدام ومستودع GitHub وملاحظات الإصدارات، وقد قُرئت في 23 ديسمبر 2026. لم تختبر PromptQuorum التطبيق عمليًا.',
    metaDescription:
      'Nativ تطبيق Mac مجاني يشغّل نماذج الذكاء الاصطناعي المفتوحة بـ MLX على Apple Silicon: دردشة وصور وإملاء وواجهة برمجة محلية لوكلاء البرمجة.',
    twitterDescription:
      'يشغّل Nativ النماذج المفتوحة على جهاز Mac بـ MLX: دردشة وتوليد صور وإملاء وواجهة برمجة محلية لوكلاء البرمجة. مجاني، MIT، لـ Apple Silicon فقط. ما تأكّد وما لم يتأكّد.',
    audience:
      'مستخدمو Mac المزوّدة بـ Apple Silicon الذين يريدون تطبيق ذكاء اصطناعي محليًا مجانيًا ومفتوح المصدر، والمطوّرون الذين يوصلون وكلاء البرمجة بنموذج محلي، ومن يقيّمون مشروعًا مفتوح المصدر حديثًا',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Nativ',
    targetKeywords: [
      'مراجعة Nativ',
      'تطبيق ذكاء اصطناعي محلي لـ Mac',
      'تطبيق MLX على Apple Silicon',
      'Nativ Neywa Labs',
      'بديل LM Studio على Mac',
      'تثبيت Nativ',
      'ما هو Nativ',
      'Nativ MLX',
      'Nativ Pro',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**بحسب المطوّر، Nativ تطبيق Mac مجاني من Neywa Labs يشغّل نماذج الذكاء الاصطناعي المفتوحة على Apple Silicon عبر خادم MLX مرفق ويضيف الدردشة والصور والإملاء وواجهة برمجة محلية لوكلاء البرمجة؛ ولم تختبره PromptQuorum.**',
    quickAnswerTop: {
      ar: {
        question: 'ما هو Nativ ولمن هو؟',
        answer:
          'Nativ تطبيق macOS أصلي يضم خادم mlx-vlm ومكتبة نماذج ودردشة وتبويب صور وإملاءً وواجهة برمجة محلية. يناسب أصحاب أجهزة Mac بمعالج Apple Silicon الذين يريدون ذكاءً اصطناعيًا محليًا بلا حساب، والمطوّرين الذين يريدون ربط Claude Code أو Codex أو محرّر بنموذج على جهاز Mac الخاص بهم.',
        bullets: [
          'مجاني وبترخيص MIT؛ لـ Mac فقط، مع Apple Silicon (M1 أو أحدث) وmacOS 26 أو أحدث.',
          'دردشة مع إدخال الصور، وتوليد الصور وتحريرها، ونماذج الكلام، وملاحظات الاجتماعات، والإملاء؛ وكل ذلك على جهاز Mac بحسب المطوّر.',
          'خادم محلي بنقاط نهاية متوافقة مع OpenAI وAnthropic؛ ومساعدات إعداد لوكلاء البرمجة والمحررات المذكورة.',
          'النماذج تأتي من Hugging Face بصيغة MLX؛ ويحذّر التطبيق عندما قد لا يتسع النموذج في ذاكرتك.',
          'أضاف الإصدار 1.0 (2 ديسمبر 2026) تسجيل دخول اختياريًا لـ Nativ Connect، وهي ميزة iPhone بالوصول المبكر؛ وبحسب سياسة الخصوصية (27 نوفمبر 2026) فإن المحتوى المرسل عبر هذا المرحِّل غير مشفّر من طرف إلى طرف.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'نظرة عامة', anchor: 'overview' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'الميزات', anchor: 'features' },
      { label: 'الخصوصية وتدفق البيانات', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم يُتحقق منه بعد', anchor: 'who-should-not-use' },
      { label: 'البدائل', anchor: 'alternatives' },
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
            text: 'Nativ تطبيق Mac مجاني ومفتوح المصدر يشغّل نماذج الذكاء الاصطناعي المفتوحة على Apple Silicon ويضيف الدردشة والصور والإملاء وواجهة برمجة محلية لأدوات البرمجة.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّل تطبيقًا شبيهًا بـ ChatGPT يعمل على جهاز Mac الخاص بك بدلًا من خوادم شركة. تختار نموذجًا فيُنزَّل مرة واحدة، وبعد ذلك تعمل الدردشة والإملاء وتوليد الصور دون اتصال بالإنترنت، بحسب المطوّر.',
          },
        ],
        items: [
          'مجاني ولا يتطلب حسابًا ولا اشتراكًا لتطبيق Mac بحسب المطوّر؛ وتذكر الشروط أنه إذا عُرضت خطط مدفوعة مثل Nativ Pro فستُعرض شروطها قبل الشراء. لم تجد PromptQuorum أي خطة أو سعر لـ Nativ Pro في الصفحة الرئيسية ولا في الأسئلة الشائعة في 23 ديسمبر 2026.',
          'يعمل فقط على أجهزة Mac بمعالج Apple Silicon (M1 أو أحدث) ونظام macOS 26 أو أحدث؛ ولا يعمل MLX على أجهزة Mac بمعالج Intel.',
          'الميزات: دردشة مع إدخال الصور، وتوليد الصور وتحريرها، ونماذج الكلام، وإملاء في أي تطبيق، وملاحظات اجتماعات، وطلبات مجدولة، وخوادم MCP مع موافقة لكل أداة.',
          'بحسب ملاحظات الإصدارات، أضافت الإصدارات 1.0 وما بعدها Nativ Connect (وصول مبكر: استخدام نماذج جهاز Mac من iPhone، وتسجيل الدخول اختياري) وNativ Distributed (وصول مبكر: توزيع نموذج واحد على عدة أجهزة Mac موصولة عبر Thunderbolt).',
          'يوفّر خادم محلي على المنفذ 8080 نقاط نهاية متوافقة مع OpenAI وAnthropic، ويُعدّ التطبيق وكلاء برمجة مثل Claude Code وCodex وOpenCode وAider وGoose لاستخدامه.',
          'لم تختبر PromptQuorum التطبيق. بحسب سياسة الخصوصية (27 نوفمبر 2026)، يُشفَّر المحتوى المار عبر مرحِّل Nativ Connect في فرانكفورت أثناء النقل لكن ليس من طرف إلى طرف، وتتضمن أحداث التشخيص اسم النموذج؛ وما زال ملف الإصدار في المستودع يشير إلى 0.4.8 بينما تعرض صفحة الإصدارات إصدارات 1.x.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'بحسب سياسة الخصوصية، لا تخزّن Neywa Labs محادثاتك ولا مطالباتك ولا ملفاتك ولا مخرجاتك ولا تستخدمها، ولا تُجمع بيانات التشخيص إلا بموافقتك التي يطلبها تطبيق Mac عند أول تشغيل. ومع ذلك يتصل التطبيق بالإنترنت لتنزيل النماذج من Hugging Face والتحقق من التحديثات.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'نظرة عامة',
        content: [
          '**Nativ تطبيق Mac مبني بـ SwiftUI يغلّف خادم mlx-vlm المرفق وبيئة تشغيل MLX، فتعمل النماذج المفتوحة على Apple Silicon دون إعداد خادم منفصل.**',
          'المشروع يُطوَّر علنًا على [github.com/Neywa-Labs/nativ](https://github.com/Neywa-Labs/nativ) بواسطة [Neywa Labs](https://neywalabs.ai)، وهي شركة تسمّيها شروط الاستخدام Neywa Labs sp. z o.o. في كراكوف ببولندا. ويصف المطوّر نفسه بأنه الفريق وراء المكتبتين مفتوحتي المصدر mlx-vlm وmlx-audio، كما يصف README الخاص بـ mlx-vlm شركة Neywa Labs بأنها شركة الذكاء الاصطناعي المحلي وراء Nativ. أُنشئ المستودع في يوليو 2026. تعرض GitHub الإصدار v1.1.0 بتاريخ 16 ديسمبر 2026 والإصدار v1.0.0 بتاريخ 2 ديسمبر 2026 والإصدار v0.4.8 بتاريخ 23 نوفمبر 2026، فالإصدارات متواصلة ولا ينطبق تحذير المشروع المتوقف. وبحسب ملاحظات v1.1.0، يتضمن Nativ الآن MLX-VLM 0.8.5.',
          'بحسب README، الذي ما زال يصف ميزات السلسلة 0.4، يجمع التطبيق نافذة دردشة ومكتبة نماذج وتبويب صور وامتدادًا صوتيًا للإملاء وملاحظات الاجتماعات وصفحة للمطوّرين فيها الواجهة البرمجية المحلية وتحليلات ومراقب نظام وأدوات تحكم في شريط القوائم. كما يتيح فتح المستندات والشيفرة وصفحات الويب في لوحة عمل بجانب الدردشة.',
          'في 23 ديسمبر 2026 كان ملف project.yml في المستودع ما زال يشير إلى الإصدار 0.4.8، وكان آخر تغيير في شيفرة التطبيق بتاريخ 16 نوفمبر 2026؛ أما الـ commits اللاحقة على main فلا تحدّث إلا أرقام التنزيلات والنجوم. تعرض صفحة الإصدارات من v1.0.0 إلى v1.1.0، وتقول الأسئلة الشائعة إن الشيفرة المصدرية علنية على GitHub بترخيص MIT. لم تتحقق PromptQuorum من نشر الشيفرة المصدرية لإصدارات 1.x.',
          'هذه الأوصاف أقوال من المطوّر. لم تشغّل PromptQuorum التطبيق ولم تتحقق من السرعة أو جودة الإجابات أو جودة الصور أو دقة الإملاء.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**تثبّت Nativ كأي تطبيق Mac: نزّل ملف DMG واسحبه إلى مجلد التطبيقات، أو استخدم Homebrew.**',
          'أحدث إصدار تتيح صفحته تنزيلًا هو v1.0.2 (الملف Nativ-1.0.2.dmg، 7 ديسمبر 2026)؛ أما v1.1.0 (16 ديسمبر 2026) فلا يعرض أي ملف. يعرض الموقع وحزمة Homebrew cask كلاهما الإصدار 1.0.2. يذكر README أمر Homebrew، وبعد التثبيت يحدّث التطبيق نفسه عبر Sparkle بحسب README. وتقول الأسئلة الشائعة إن كل إصدار موقَّع وموثَّق من Apple وإن Nativ ليس في Mac App Store.',
        ],
        columns: ['الطريقة', 'كيف تحصل عليه'],
        rows: [
          { 'الطريقة': '[DMG](https://github.com/Neywa-Labs/nativ/releases/latest)', 'كيف تحصل عليه': 'نزّله واسحب Nativ إلى مجلد التطبيقات' },
          { 'الطريقة': '[الموقع](https://runnativ.ai)', 'كيف تحصل عليه': 'زر «Download for macOS»' },
          { 'الطريقة': 'Homebrew', 'كيف تحصل عليه': 'brew install --cask nativ' },
          { 'الطريقة': '[الشيفرة المصدرية](https://github.com/Neywa-Labs/nativ)', 'كيف تحصل عليه': 'make xcode-generate ثم make xcode-run (يلزم Xcode)' },
        ],
        note: 'يذكر README عند أول تشغيل خطوات اختيارية: اختيار نموذج أو تنزيله، وتعيين مفتاح API للخادم، ومنح أذونات الميكروفون وإمكانية الوصول وتسجيل الشاشة الآن أو لاحقًا. لم تشغّل PromptQuorum المثبّت ولم تفحص الملف المنزَّل ولم تتحقق من التوثيق.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        content: [
          '**يتطلب Nativ جهاز Mac بمعالج Apple Silicon (M1 أو أحدث) ونظام macOS 26 أو أحدث وذاكرة موحّدة كافية للنموذج الذي تختاره.**',
          'القائمة مأخوذة من README والأسئلة الشائعة، التي تشرح أن MLX لا يعمل على أجهزة Mac بمعالج Intel. لا يُنشر حد أدنى للذاكرة للتطبيق نفسه. يذكر الموقع أن النماذج الصغيرة تعمل بذاكرة 8 GB وأن 16 GB أو أكثر تتسع للنماذج المتوسطة، وتقول الأسئلة الشائعة إن النموذج يحتاج تقريبًا إلى ذاكرة بحجم ملفه مضافًا إليها هامش للمحادثات الطويلة. وتعرض الصفحة الرئيسية نماذج بأحجام 3.20 GB و10.28 GB و19.38 GB، وتعرض مكتبة النماذج تحذيرات عن ملاءمة النموذج لجهازك. لم تقِس PromptQuorum استهلاك الذاكرة ولا السرعة.',
        ],
        columns: ['البند', 'القيمة المعلنة'],
        rows: [
          { 'البند': 'المعالج', 'القيمة المعلنة': 'Apple Silicon (M1 أو أحدث)' },
          { 'البند': 'نظام التشغيل', 'القيمة المعلنة': 'macOS 26 أو أحدث' },
          { 'البند': 'الذاكرة', 'القيمة المعلنة': 'ذاكرة موحّدة كافية للنموذج' },
          { 'البند': 'دليل الذاكرة', 'القيمة المعلنة': 'حجم ملف النموذج مع هامش' },
          { 'البند': 'الإنترنت', 'القيمة المعلنة': 'لتنزيل النماذج والتحديثات فقط' },
          { 'البند': 'رمز Hugging Face', 'القيمة المعلنة': 'اختياري، للنماذج المقيّدة' },
          { 'البند': 'البناء من المصدر', 'القيمة المعلنة': 'Xcode وxcodegen وPython 3' },
        ],
        note: 'بحسب README، ما زال تنزيل النماذج وتبعيات البناء الأول يحتاجان إلى اتصال بالشبكة. وتفعّل الأذونات الاختيارية (الميكروفون، إمكانية الوصول، تسجيل الشاشة) الإملاء وتسجيل الاجتماعات ولقطات الشاشة، وتذكر الأسئلة الشائعة أنه يمكن تخطي أي منها.',
      },
      features: {
        id: 'features',
        title: 'الميزات',
        content: [
          '**جوهر Nativ تطبيق دردشة محلي مع إدارة للنماذج، يحيط به توليد الصور والصوت وواجهة برمجة محلية وتكاملات مع الوكلاء.** كل ما يلي أقوال من المطوّر في README ووثائق المستودع والأسئلة الشائعة وملاحظات الإصدارات.',
        ],
        items: [
          'الدردشة والرؤية: محادثات متدفقة ومرفقات صور وعرض للتفكير ومقاييس للاستجابة وسجل محادثات محفوظ، مع عدة نوافذ مستقلة تتشارك خادمًا واحدًا.',
          'الصور: تبويب مخصص يولّد الصور ويحررها بنماذج صور MLX المتوافقة.',
          'مكتبة النماذج: تصفّح نماذج Hugging Face المتوافقة وتنزيلها مع تحذيرات ملاءمة الذاكرة، ونقل الذاكرة المؤقتة إلى قرص APFS خارجي، والتحميل المسبق لنماذج اللغة والصور والكلام والتضمين معًا.',
          'الواجهة البرمجية المحلية: نقاط نهاية متوافقة مع OpenAI للدردشة وresponses والصور والصوت والتضمين والنماذج، إضافة إلى نقاط نهاية Anthropic Messages، افتراضيًا على 127.0.0.1:8080، مع مفتاح API اختياري لمسارات الإدارة.',
          'تكامل أدوات البرمجة: إعداد Codex وClaude Code وPi وHermes وOpenCode وAider وGoose وCrush وQwen Code وOpenClaw، وكذلك VS Code وCursor وZed وJetBrains وCline وContinue.',
          'الامتداد الصوتي: إملاء في أي تطبيق (يمكن بدؤه بقول «hey nativ»)، وسجل نصوص، وملاحظات اجتماعات مع نص وملخص، وتسجيل اجتماعات عند الطلب، وبحسب ملاحظات v1.1.0 إملاء مباشر وترجمات اجتماعات مباشرة؛ وتصدير إلى PDF أو DOCX أو TXT؛ ويُحذف الصوت الخام للإملاء بعد خمس دقائق.',
          'خوادم MCP مع موافقة لكل أداة، وطلبات مجدولة مع حزم مهام، ومكتبة مخرجات مع بحث دلالي، ومراقب نظام، وإعدادات استدلال متقدمة مثل تكميم ذاكرة KV المؤقتة والفك التخميني.',
          'محادثات المشاريع: يمكن للمحادثات قراءة الملفات والبحث فيها داخل مجلد مشروع تأذن به، مع لوحة عمل مشتركة للمستندات والشيفرة والمواقع، وبحسب وثائق المستودع شجرة عمل Git منفصلة اختيارية لكل محادثة.',
          'الإصدار 1.x: تذكر ملاحظات الإصدارات Nativ Connect (وصول مبكر، استخدام نماذج جهاز Mac من iPhone، وتسجيل الدخول اختياري) وNativ Distributed (وصول مبكر، توزيع نموذج واحد على عدة أجهزة Mac موصولة عبر Thunderbolt) والتصفح بمستوى وصول تختاره والبحث في المستندات والتسجيلات المحفوظة من داخل الدردشة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وتدفق البيانات',
        content: [
          '**بحسب المطوّر، تبقى محادثاتك ومطالباتك وملفاتك ومخرجاتك على جهاز Mac؛ ويتصل التطبيق بالإنترنت لتنزيل النماذج والتحقق من التحديثات، وبيانات التشخيص اختيارية، أما المحتوى الذي ترسله عبر Nativ Connect أو عبر أدوات تستخدم خدمات خارجية فيغادر جهاز Mac.**',
          'بحسب سياسة الخصوصية (آخر تحديث في 27 نوفمبر 2026)، تعمل النماذج على أجهزتك أنت، ولا تخزّن Neywa Labs محتواك ولا تستخدمه لتدريب نماذج الذكاء الاصطناعي ولا تبيع المعلومات الشخصية. ولا يجوز جمع بيانات التشخيص إلا بموافقتك التي يطلبها تطبيق Mac عند أول تشغيل. وتذكر السياسة معلومات عن التطبيق وmacOS والعتاد وقياسات الأداء وسجلات أخطاء مضبوطة لاستبعاد المحتوى وأحداث استخدام تتضمن اسم النموذج الذي أنتج كل إجابة، وتقول إن شيئًا من ذلك لا يلتقط محتوى الجلسة.',
          'تضيف الأسئلة الشائعة أن النماذج تُنزَّل مباشرة من Hugging Face، وأن طلبات التحقق من التحديثات تصل إلى Neywa Labs أو مزوّد التحديثات لديها، وقد يرى تفاصيل الطلب مثل عنوان IP وإصدار التطبيق. وتسمّي السياسة أيضًا Firebase Remote Config، وهي خدمة من Google، لإعدادات التطبيق (يتضمن الطلب معرّف حساب Nativ Connect إن سجّلت الدخول لكنه لا يتضمن أي محتوى)، وتقول إنه عندما يستخدم نموذج أداة تجلب معلومات مباشرة يرسل التطبيق الطلب إلى الخدمة مباشرة، وتتلقى الخدمة العنصر المطلوب وعنوان IP الخاص بك. ويستخدم الموقع تحليلات PostHog، وبحسب السياسة لا يحفظ معرّفًا إلا إذا قبلت شريط ملفات تعريف الارتباط.',
          'Nativ Connect (وصول مبكر) استثناء من قاعدة بقاء كل شيء على الجهاز: بحسب السياسة تنتقل المطالبات والمرفقات والإجابات بين iPhone وجهاز Mac عبر خادم مرحِّل مستضاف على Amazon Web Services في فرانكفورت، مشفّرة أثناء النقل لكن ليس من طرف إلى طرف، وتُعالج لحظيًا في الذاكرة ولا تُحفظ (يذكر جدول الاحتفاظ في السياسة سجلات اتصال Nativ Connect لمدة 365 يومًا)؛ وإن لم تستخدم المرحِّل فلا يمر أي محتوى عبر Nativ Connect.',
          'وتغطي السياسة أيضًا التسجيل ومفاتيح الترخيص والمشتريات لمن ينشئ حسابًا أو يشتري ترخيصًا، وتذكر الشروط أن خططًا مدفوعة مثل Nativ Pro قد تُعرض لاحقًا. المستودع علني وبترخيص MIT، ولذلك يمكن من حيث المبدأ فحص تدفق البيانات، لكن PromptQuorum لم تفعل ذلك، وما زال ملف الإصدار في المستودع يشير إلى 0.4.8.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        content: [
          '**يناسب Nativ أصحاب أجهزة Mac بمعالج Apple Silicon الذين يريدون تطبيق ذكاء اصطناعي محليًا مجانيًا ومفتوح المصدر بلا حساب.**',
        ],
        items: [
          'مستخدمو Mac الذين يريدون الدردشة وتوليد الصور والإملاء في تطبيق واحد يشغّل النماذج على جهازهم.',
          'المطوّرون الذين يريدون أن يستخدم Claude Code أو Codex أو Aider أو محرّر نموذجًا محليًا عبر نقاط نهاية متوافقة مع OpenAI أو Anthropic.',
          'من يريدون تصفّح نماذج MLX من Hugging Face وتنزيلها مع تحذيرات ملاءمة الذاكرة.',
          'القرّاء الذين يفضّلون مشروعًا له مستودع علني وترخيص MIT؛ قارن ملف الإصدار في المستودع بالنسخة التي تثبّتها.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم يُتحقق منه بعد',
        content: [
          '**لا يناسب Nativ بعض الحالات، وتبقى عدة تفاصيل دون تحقق.**',
        ],
        items: [
          'لا يناسب: مستخدمي Windows وLinux وأجهزة Mac بمعالج Intel. يعمل التطبيق فقط على Apple Silicon مع macOS 26 أو أحدث.',
          'لا يناسب: من يحتاجون سجلًا طويلًا. أُنشئ المستودع في يوليو 2026 ولا تعرض صفحة الإصدارات إصدارات 1.x إلا منذ 2 ديسمبر 2026.',
          'غير متحقق منه: السرعة واستهلاك الذاكرة وجودة الإجابات وجودة الصور ودقة الإملاء. لم تشغّل PromptQuorum التطبيق.',
          'غير متحقق منه: أن لا شيء يغادر جهاز Mac سوى تنزيلات النماذج وفحوص التحديث. هذا قول المطوّر؛ والسياسة نفسها تذكر أحداث تشخيص اختيارية تتضمن أسماء النماذج وFirebase Remote Config وأدوات تستخدم خدمات خارجية ومرحِّل Nativ Connect. لم تدقّق PromptQuorum الشيفرة ولم تفحص حركة الشبكة.',
          'غير متحقق منه: ماذا سيتضمن «Nativ Pro» وهل ستوجد خطط مدفوعة. لم تجد PromptQuorum أي خطة أو سعر من هذا النوع على الموقع في 23 ديسمبر 2026.',
          'غير متحقق منه: قول المطوّر إنه الفريق وراء mlx-vlm وmlx-audio (يصف README الخاص بـ mlx-vlm شركة Neywa Labs بأنها شركة الذكاء الاصطناعي المحلي وراء Nativ)، وعدد النماذج التي تعمل في التطبيق، وأعداد المستخدمين. التغطية المستقلة التي قرأتها PromptQuorum في 23 ديسمبر 2026 هي مقال مدوّنة لـ Simon Willison (21 يوليو 2026) كتب فيه أن التطبيق اكتشف نماذج MLX الموجودة أصلًا في ذاكرة Hugging Face المؤقتة لديه؛ ولم تعثر PromptQuorum على اختبار أطول.',
          'غير متحقق منه: هل ملف DMG موثَّق (notarized) (تقول الأسئلة الشائعة إن كل إصدار موثَّق)، وهل الشيفرة المصدرية لإصدارات 1.x منشورة في المستودع، وما الحد الأدنى للذاكرة الذي يحتاجه نموذج معيّن على جهازك.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Nativ مقابل البدائل',
        itemHeadings: true,
        content: [
          '**ينافس Nativ تطبيقات سطح مكتب محلية أخرى وأدوات استدلال على Mac؛ ولم تقارنها PromptQuorum عمليًا.** الأدوات التالية موجودة في الدليل وتُوصف بحسب المراجعات المنشورة في هذا الموقع.',
        ],
        columns: ['الأداة', 'المذكور في المصادر'],
        rows: [
          { 'الأداة': 'Nativ', 'المذكور في المصادر': 'MIT؛ لـ Mac فقط؛ مجاني؛ خادم MLX مرفق' },
          { 'الأداة': '[LM Studio](/ar/power-local-llm/lm-studio-review)', 'المذكور في المصادر': 'مغلق المصدر ومجاني؛ Mac/Windows/Linux؛ متصفح نماذج' },
          { 'الأداة': '[Jan](/ar/power-local-llm/jan-review)', 'المذكور في المصادر': 'Apache 2.0؛ Mac/Windows/Linux؛ مجاني؛ دردشة دون اتصال' },
          { 'الأداة': '[oMLX](/ar/power-local-llm/omlx-review)', 'المذكور في المصادر': 'Apache-2.0؛ Mac؛ خادم استدلال MLX وواجهة أوامر' },
          { 'الأداة': '[Osaurus](/ar/power-local-llm/osaurus-ai-review)', 'المذكور في المصادر': 'MIT (تطبيق Mac)؛ Mac/Windows؛ مجاني؛ Swift على Mac' },
          { 'الأداة': '[Ollama](/ar/power-local-llm/ollama-review)', 'المذكور في المصادر': 'MIT؛ Mac/Windows/Linux؛ مجاني؛ واجهة أوامر وخادم API' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Nativ مجاني؟',
            a: 'نعم بحسب المطوّر. يقول الموقع إنه لا حسابات لإنشائها ولا رصيد للشراء، وتصف الأسئلة الشائعة التطبيق بأنه مجاني وبلا اشتراك ومفتوح المصدر بترخيص MIT. وتذكر الشروط أنه إذا عُرضت خطط مدفوعة مثل Nativ Pro فستُعرض شروط السعر والفوترة والإلغاء قبل الشراء.',
          },
          {
            q: 'على أي أجهزة Mac يعمل Nativ؟',
            a: 'على أجهزة Mac بمعالج Apple Silicon (M1 أو أحدث) مع macOS 26 أو أحدث. تشرح الأسئلة الشائعة أن Nativ يستخدم إطار MLX الذي لا يعمل على أجهزة Mac بمعالج Intel، ولذلك لا تُدعم أجهزة Intel ولا Windows ولا Linux. لم تختبره PromptQuorum على أي جهاز Mac.',
          },
          {
            q: 'هل يمكنني استخدام Nativ مع Claude Code أو Codex؟',
            a: 'نعم بحسب المطوّر. يقدّم Nativ النموذج المحمَّل عبر نقاط نهاية متوافقة مع OpenAI وAnthropic، وتُعدّ صفحة التكاملات لديه Claude Code وCodex وPi وHermes وOpenCode وAider وGoose وCrush وQwen Code وOpenClaw، إضافة إلى محررات مثل VS Code وCursor وZed وJetBrains. لم تختبر PromptQuorum هذا الإعداد.',
          },
          {
            q: 'كيف أثبّت Nativ؟',
            a: 'نزّل ملف DMG من الموقع أو من صفحة إصدارات GitHub واسحب Nativ إلى مجلد التطبيقات، أو شغّل brew install --cask nativ. أحدث إصدار يتوفر له DMG هو v1.0.2؛ وبعد ذلك يحدّث التطبيق نفسه عبر Sparkle. لم تنفّذ PromptQuorum التثبيت.',
          },
          {
            q: 'هل يرسل Nativ محادثاتي إلى أي مكان؟',
            a: 'ليس افتراضيًا بحسب المطوّر: تبقى المحادثات والمطالبات والملفات والإجابات على جهاز Mac. يتصل التطبيق لتنزيل النماذج من Hugging Face والتحقق من التحديثات، ولا تُرسل بيانات التشخيص، التي تتضمن اسم النموذج لكل إجابة دون المحتوى، إلا إذا وافقت عند أول تشغيل. وإذا استخدمت Nativ Connect (وصول مبكر) للدردشة من iPhone، فتذكر السياسة أن المحتوى يمر عبر مرحِّل غير مشفّر من طرف إلى طرف. لم تفحص PromptQuorum حركة الشبكة.',
          },
          {
            q: 'ماذا يفعل Nativ غير الدردشة؟',
            a: 'بحسب المزوّد، يضم تبويب صور يولّد الصور ويحرّرها بنماذج صور MLX المتوافقة، وإضافة صوتية للإملاء في أي تطبيق وملاحظات اجتماعات مع نص مفرّغ وملخص، إضافة إلى دعم نماذج الكلام. لم تختبر PromptQuorum أيًّا منها.',
          },
          {
            q: 'من أين تأتي نماذج Nativ؟',
            a: 'من Hugging Face عبر مكتبة النماذج داخل التطبيق، التي تعرض تحذيرات عندما قد لا يتسع النموذج لذاكرة جهاز Mac، بحسب README. تتحدث الأسئلة الشائعة عن نماذج مفتوحة بصيغة MLX؛ وتستبعد وثائق المستودع ملفات GGUF الاختيارية من أحجام التنزيل، ولم تجد PromptQuorum ما يفيد بأن Nativ يشغّل نماذج GGUF. رمز Hugging Face اختياري ولا يلزم إلا للنماذج المقيّدة. وتنص شروط الاستخدام على أن لكل نموذج ترخيصه الخاص وأنك مسؤول عن الالتزام به.',
          },
          {
            q: 'هل يعمل Nativ دون اتصال بالإنترنت؟',
            a: 'بحسب المزوّد، تعمل الدردشة والإملاء وتوليد الصور دون اتصال بالإنترنت بعد تنزيل النموذج. أما تنزيل النماذج واعتماديات البناء لأول مرة وفحص التحديثات فتحتاج إلى الشبكة. لم تختبر PromptQuorum الاستخدام دون اتصال.',
          },
          {
            q: 'ماذا تقدّم واجهة Nativ البرمجية المحلية؟',
            a: 'بحسب README: نقاط نهاية متوافقة مع OpenAI للدردشة والاستجابات والصور والصوت والتضمينات والنماذج، إضافة إلى نقاط نهاية Anthropic Messages، وتعمل افتراضيًا على 127.0.0.1:8080، مع مفتاح API اختياري لمسارات الإدارة. لم تختبر PromptQuorum الواجهة.',
          },
          {
            q: 'هل يدعم Nativ خوادم MCP؟',
            a: 'نعم بحسب المزوّد: يمكنك ربط خوادم MCP وإتاحة أدواتها للدردشة مع موافقة لكل أداة. ويذكر README أيضًا مطالبات مجدولة مع حزم مهام. لم تختبر PromptQuorum دعم MCP.',
          },
          {
            q: 'من يصنع Nativ وما مدى نضجه؟',
            a: 'تسمّي شروط الاستخدام المزوّد Neywa Labs sp. z o.o. في كراكوف ببولندا وتخضع للقانون البولندي. أُنشئ المستودع في يوليو 2026 وتعرض صفحة الإصدارات v1.1.0 بتاريخ 16 ديسمبر 2026، فتوقّع تغييرات. راجع صفحة الإصدارات لمعرفة أحدث نسخة قبل الاعتماد عليه.',
          },
          {
            q: 'كيف يتعامل Nativ مع صوت الإملاء والأذونات؟',
            a: 'بحسب README يُحذف صوت الإملاء الخام بعد خمس دقائق، ويمكن تصدير النصوص المفرّغة بصيغة PDF أو DOCX أو TXT. أذونات الميكروفون وإمكانية الوصول وتسجيل الشاشة اختيارية، وتذكر الأسئلة الشائعة أنه يمكنك تخطي أيٍّ منها. لم تتحقق PromptQuorum من ذلك.',
          },
          {
            q: 'هل تثبيت Nativ آمن؟',
            a: 'تقول الأسئلة الشائعة إن كل إصدار موقَّع من الفريق وموثَّق من Apple، وإن Nativ ليس في Mac App Store، وإن الشيفرة المصدرية علنية على GitHub بترخيص MIT. لم تتحقق PromptQuorum من التوثيق ولم تفحص الملف المنزَّل ولم تدقّق الشيفرة، وما زال ملف الإصدار في المستودع يشير إلى 0.4.8 بينما تعرض صفحة الإصدارات إصدارات 1.x.',
          },
          {
            q: 'هل يوجد Nativ Pro؟',
            a: 'تقول شروط الاستخدام (آخر تحديث في 17 سبتمبر 2026) إن الخدمات مجانية حاليًا، وإنه إذا عُرضت خطط مدفوعة مثل Nativ Pro فستُعرض شروطها قبل الشراء. لم تجد PromptQuorum أي خطة أو سعر لـ Nativ Pro في الصفحة الرئيسية ولا في الأسئلة الشائعة في 23 ديسمبر 2026.',
          },
          {
            q: 'كم ذاكرة يحتاج Nativ؟',
            a: 'لا يُنشر حد أدنى للذاكرة للتطبيق نفسه. يذكر الموقع أن النماذج الصغيرة تعمل بذاكرة 8 GB وأن 16 GB أو أكثر تتسع للنماذج المتوسطة، وتقول الأسئلة الشائعة إن النموذج يحتاج تقريبًا إلى ذاكرة بحجم ملفه مضافًا إليها هامش للمحادثات الطويلة، فاختر نموذجًا أصغر بكثير من ذاكرة جهازك الكلية. وتعرض الصفحة الرئيسية نماذج بأحجام 3.20 GB و10.28 GB و19.38 GB. لم تقِس PromptQuorum استهلاك الذاكرة.',
          },
          {
            q: 'ما هو Nativ Connect؟',
            a: 'بحسب ملاحظات الإصدار 1.0.0، يتيح Nativ Connect (وصول مبكر) استخدام نماذج جهاز Mac من iPhone، وتعمل المحادثات التي تبدأ على iPhone على جهاز Mac؛ وتسجيل الدخول عبر المتصفح الافتراضي اختياري ولا يلزم إلا لهذه الميزة. وتقول سياسة الخصوصية إن المحتوى ينتقل بين الجهازين عبر مرحِّل مستضاف على Amazon Web Services في فرانكفورت، مشفّر أثناء النقل لكن ليس من طرف إلى طرف، ولا يُحفظ؛ ويذكر جدول الاحتفاظ في السياسة سجلات الاتصال لمدة 365 يومًا. لم تختبره PromptQuorum.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          '**يستحق Nativ نظرة إن كنت تملك جهاز Mac بمعالج Apple Silicon وتريد تطبيق ذكاء اصطناعي محليًا مجانيًا ومفتوح المصدر يجمع الدردشة والصور والإملاء وواجهة برمجة محلية لوكلاء البرمجة.**',
          'على الورق يغطي الكثير: خادم MLX مرفق، ومكتبة نماذج Hugging Face مع تحذيرات الملاءمة، ونقاط نهاية متوافقة مع OpenAI وAnthropic، وإعدادًا لعشرة وكلاء برمجة وستة محررات، وامتدادًا صوتيًا للإملاء وملاحظات الاجتماعات، ومحادثات مشاريع، ودعمًا لـ MCP، إضافة إلى ميزات iPhone وعدة أجهزة Mac بالوصول المبكر منذ الإصدار 1.0، مع v1.1.0 في 16 ديسمبر 2026.',
          'المقايضات حقيقية. يعمل فقط على Apple Silicon مع macOS 26 أو أحدث، وهو مشروع حديث، وتصف سياسة الخصوصية مرحِّل Nativ Connect غير المشفّر من طرف إلى طرف وأحداث تشخيص تتضمن أسماء النماذج، وما زال ملف الإصدار في المستودع يشير إلى 0.4.8 مع أن صفحة الإصدارات تعرض 1.1.0. لم تختبر PromptQuorum التطبيق، لذا ابدأ بنموذج صغير، واقرأ سياسة الخصوصية الحالية، وتأكد من أن الإملاء وتوليد الصور والواجهة البرمجية تناسب استخدامك قبل الاعتماد عليه.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Nativ](https://runnativ.ai) — الميزات والمتطلبات ودليل الذاكرة والإصدار، قُرئ في 23 ديسمبر 2026.',
          '[الأسئلة الشائعة](https://runnativ.ai/faq) — المتطلبات والتثبيت والخصوصية والتكاملات، آخر تحديث في 4 ديسمبر 2026، قُرئت في 23 ديسمبر 2026.',
          '[سياسة الخصوصية](https://runnativ.ai/privacy) — معالجة البيانات وNativ Connect وبيانات التشخيص، آخر تحديث في 27 نوفمبر 2026، قُرئت في 23 ديسمبر 2026.',
          '[شروط الاستخدام](https://runnativ.ai/terms) — الجهة المشغّلة والترخيص وصياغة الخطط المدفوعة، آخر تحديث في 17 سبتمبر 2026، قُرئت في 23 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/Neywa-Labs/nativ) — الترخيص وتاريخ الإنشاء وملف الإصدار والـ commits، قُرئ في 23 ديسمبر 2026.',
          '[README](https://github.com/Neywa-Labs/nativ#readme) — الميزات والتثبيت والمتطلبات والواجهة البرمجية المحلية، قُرئ في 23 ديسمبر 2026.',
          '[الإصدارات](https://github.com/Neywa-Labs/nativ/releases) — ملاحظات الإصدارات وتواريخها من v1.0.0 إلى v1.1.0، قُرئت في 23 ديسمبر 2026.',
          '[حزمة Homebrew cask](https://formulae.brew.sh/cask/nativ) — إصدار الحزمة 1.0.2، قُرئت في 23 ديسمبر 2026.',
          '[وثائق المستودع](https://github.com/Neywa-Labs/nativ/tree/main/Docs) — صفحات الدردشة والصوت والنماذج، قُرئت في 23 ديسمبر 2026.',
          '[README الخاص بـ mlx-vlm](https://github.com/Neywa-Labs/mlx-vlm) — بيان القائمين على الصيانة، قُرئ في 23 ديسمبر 2026.',
          '[مدوّنة Simon Willison](https://simonwillison.net/2026/Jul/21/nativ/) — ملاحظة مستقلة عن اكتشاف ذاكرة النماذج المؤقتة، 21 يوليو 2026، قُرئت في 23 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق سطح مكتب بمتصفح نماذج مدمج ووضع خادم.',
          '[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق دردشة مفتوح المصدر لسطح المكتب يركّز على العمل دون اتصال.',
          '[مراجعة oMLX](/ar/power-local-llm/omlx-review) — خادم استدلال قائم على MLX لـ Apple Silicon مع ذاكرة مؤقتة على SSD.',
          '[مراجعة Osaurus](/ar/power-local-llm/osaurus-ai-review) — تطبيق Swift أصلي مجاني بترخيص MIT لأجهزة Mac بمعالج Apple Silicon.',
          '[مراجعة Ollama](/ar/power-local-llm/ollama-review) — أداة تشغيل متعددة المنصات بواجهة أوامر وواجهة برمجة محلية.',
          '[دليل برامج LLM المحلية](/ar/directory) — الكتالوج الكامل لأدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
}
