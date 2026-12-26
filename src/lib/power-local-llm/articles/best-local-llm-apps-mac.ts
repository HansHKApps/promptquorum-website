// Power Local LLM — Best Local LLM Apps for Mac in 2026
// Slug: best-local-llm-apps-mac
// All 9 locale blocks authored (en, de, ja, fr, zh, es, ko, pt, ar). Generated from a shared fact sheet so versions,
// dates and requirements stay identical across locales; facts verified from primary sources; release data last read 2026-12-26.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    originalSource: 'none',
    nugget: 'none-found',
    publishDate: '2026-10-31',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Best Local LLM Apps for Mac in 2026: LM Studio, Ollama and Alternatives',
    seoTitle: 'Local LLM for Mac 2026: LM Studio, Ollama and Alternatives',
    intro:
      'This guide compares eight apps for running an LLM on a Mac in 2026: LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX and Chatbox. It covers cost, license, Mac requirements and what each app is best at, with the latest release of each read from its official source. Picks rest on each maker\'s documentation; PromptQuorum did not run these apps for this page.',
    metaDescription:
      'Compare local LLM apps for Mac: LM Studio, Ollama and alternatives like Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox. Cost, license, macOS needs.',
    heroImage: '/images/best-local-llm-apps-mac-hero-en.webp',
    twitterDescription:
      'Best local LLM apps for Mac in 2026: LM Studio (easiest GUI), Ollama (CLI + API), Jan, Msty, AnythingLLM (documents), Open WebUI, oMLX (MLX), Chatbox.',
    audience:
      'Mac users who want to run AI models on their own machine, from beginners picking a first app to developers who want a local API.',
    readTime: '9 min read',
    educationalLevel: 'Beginner',
    primaryTerm: 'local LLM app for Mac',
    targetKeywords: [
      'best local ai for mac',
      'local llm apps mac',
      'lm studio alternatives mac',
      'ollama mac',
      'run llm on mac',
      'homebrew llm',
      'local ai software mac',
      'mac llm gui',
      'local llm mac',
      'macos local llm',
      'ollama alternative mac',
    ],
    leadAnswerBlock:
      '**For most Mac users, install LM Studio (free graphical app, Apple Silicon, macOS 14+) and download a small model; choose Ollama if you want a command line and a local API, and Jan if you want an open-source chat app.** AnythingLLM, Open WebUI, Msty, oMLX and Chatbox cover documents, browser access, multi-model chat, MLX inference and a lightweight client.',
    quickAnswerTop: {
      en: {
        question: 'What is the best local LLM app for Mac in 2026?',
        answer:
          'LM Studio is the easiest start: a free graphical app that needs an Apple Silicon Mac and macOS 14 or later, with a built-in model browser. Ollama is the pick for terminal users and developers (MIT, macOS 14+, one-line Homebrew install). Jan is a free open-source chat app. The other five apps cover documents (AnythingLLM), a browser chat UI (Open WebUI), multi-model chat (Msty), Apple MLX inference (oMLX) and a lightweight client (Chatbox).',
        bullets: [
          'LM Studio — free graphical app, Apple Silicon only, macOS 14+. Easiest first install.',
          'Ollama — MIT, macOS 14+, Apple M-series GPU support (Intel Macs run CPU-only). CLI, local API and desktop app.',
          'Jan — free open-source desktop chat app, runs models on your Mac.',
          'AnythingLLM — MIT, desktop installers for Apple Silicon and Intel; chat with your own documents.',
          'Open WebUI — browser-based chat UI that connects to Ollama and other backends; install with Docker or pip.',
          'oMLX — Apache-2.0, Apple Silicon only, macOS 15+; MLX-based inference server with a Mac app.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Which Mac App Should You Install First?', anchor: '#which-app' },
      { label: 'Mac App Comparison Table', anchor: '#comparison-table' },
      { label: 'LM Studio: Easiest Graphical App', anchor: '#lmstudio' },
      { label: 'Ollama: Command Line, API and Desktop App', anchor: '#ollama' },
      { label: 'Jan: Open-Source Chat App', anchor: '#jan' },
      { label: 'Msty: Multi-Model Chat', anchor: '#msty' },
      { label: 'AnythingLLM: Chat With Your Documents', anchor: '#anythingllm' },
      { label: 'Open WebUI: Browser Chat Interface', anchor: '#openwebui' },
      { label: 'oMLX: MLX Inference Server for Apple Silicon', anchor: '#omlx' },
      { label: 'Chatbox: Lightweight Client', anchor: '#chatbox' },
      { label: 'Loci: Offline Assistant With a Mac Agent Interface', anchor: '#loci' },
      { label: 'Newer Apple Silicon Apps: Osaurus, MLX Studio, Nativ, Ekorbia', anchor: '#newer-apps' },
      { label: 'How Much Mac Memory Do You Need?', anchor: '#memory' },
      { label: 'Mac apps by job', anchor: '#mac-apps-by-job' },
      { label: 'All Mac apps in the directory', anchor: '#all-apps' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Frequently Asked Questions', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**LM Studio is the easiest start on a Mac.** Free graphical app with a built-in model browser; it needs an Apple Silicon Mac and macOS 14 or later (LM Studio docs).',
          '**Ollama is the pick for terminal users and developers.** MIT license, macOS 14+, runs on Apple M-series GPUs (Intel Macs are CPU-only), and installs with a disk image or `brew install ollama`.',
          '**Jan is the open-source chat app.** Free desktop app that runs models locally; its README lists macOS 13.6 or later.',
          '**AnythingLLM is the pick for your own documents.** MIT license, desktop installers for Apple Silicon and Intel Macs, built-in document chat.',
          '**Open WebUI is first a browser interface.** The web server (Docker or pip) connects to Ollama or other backends; the separate Open WebUI Desktop app can also run models with an optional built-in llama.cpp engine.',
          '**Msty and Chatbox are multi-provider chat clients.** Both can use local models and cloud providers, so check the provider setting if privacy matters.',
          '**oMLX is for MLX-based inference on Apple Silicon.** Apache-2.0 server with a Mac app; it requires macOS 15 or later.',
          '**Memory sets the model size, not the app.** Jan\'s README lists about 8 GB of RAM for 3B models and 16 GB for 7B models; any app on this list hits the same limit. These are totals for the whole Mac, macOS included: a 3B model fits an 8–16 GB Mac, and a 7B model needs 16 GB.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Apps compared:** LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox; plus Loci and four newer Apple Silicon apps (Osaurus, MLX Studio, Nativ, Ekorbia), listed separately.',
          '**Latest upstream releases:** LM Studio 0.4.32 (19 Dec 2026) · Ollama v0.40.26 (24 Dec 2026) · Jan v0.8.8 (28 Oct 2026) · Open WebUI v0.14.3 (18 Dec 2026) · oMLX v0.8.9 (23 Dec 2026) · AnythingLLM v1.21.0 (11 Dec 2026) · Msty Studio 3.0.3 (25 Dec 2026) · Chatbox v1.25.2 (25 Dec 2026).',
          '**Apple Silicon only:** LM Studio and oMLX, plus the four newer apps (Osaurus, MLX Studio, Nativ and Ekorbia, per their makers\' sites). Intel Macs still run Ollama (CPU-only) and AnythingLLM.',
          '**Run models on your Mac:** LM Studio, Ollama, Jan, oMLX, AnythingLLM (built-in engine), Open WebUI Desktop (optional llama.cpp engine) and Msty (local inference engines, per its [pricing page](https://msty.ai/pricing)). **Also offer cloud models or providers:** Jan, Ollama (optional cloud models), Msty, Chatbox, Open WebUI, AnythingLLM.',
          '**No benchmarks:** PromptQuorum did not measure tokens per second on Mac for these apps; this guide compares facts from official sources.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Which Mac App Should You Install First?',
        content:
          '**Start with LM Studio if you want a window, a model browser and no terminal; start with Ollama if you are comfortable with the command line or want a local API for other tools.** Both are free and run models on your Mac. Add Open WebUI or AnythingLLM later if you want a browser interface or document chat on top of the same models.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'For most Mac users in 2026, install LM Studio (free, Apple Silicon, macOS 14+) and download a small model; use Ollama if you prefer the terminal or need a local API.',
          },
          {
            type: 'plain-terms',
            text: 'LM Studio is a normal Mac app with buttons. Ollama is a background service you drive from the terminal or other apps. Pick the one that matches how you like to work; you can install both.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Mac App Comparison Table',
        content:
          '**The eight main apps differ on three things: how you use them (window, terminal or browser), whether they can reach cloud models, and which Macs they support.** Loci is listed last as a newer addition; its agent and speed claims come from the maker and were not tested by PromptQuorum.',
        columns: ['App', 'Cost / license', 'Mac requirement', 'Interface', 'Best for'],
        rows: [
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Cost / license': 'Free (closed source)', 'Mac requirement': 'Apple Silicon, macOS 14+', 'Interface': 'Desktop app', 'Best for': 'Easiest first install' },
          { 'App': '[Ollama](https://ollama.com)', 'Cost / license': 'Free (MIT)', 'Mac requirement': 'macOS 14+; Intel CPU-only', 'Interface': 'CLI, API, app', 'Best for': 'Developers, local API' },
          { 'App': '[Jan](https://jan.ai)', 'Cost / license': 'Free (open source)', 'Mac requirement': 'macOS 13.6+ (README)', 'Interface': 'Desktop app', 'Best for': 'Open-source chat' },
          { 'App': '[Msty](https://msty.ai)', 'Cost / license': 'Freemium (paid licenses)', 'Mac requirement': 'Apple Silicon or Intel; min. macOS not listed', 'Interface': 'Desktop app', 'Best for': 'Multi-model chat' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Cost / license': 'Free (MIT)', 'Mac requirement': 'macOS 13.3+, Apple Silicon or Intel', 'Interface': 'Desktop app, web', 'Best for': 'Chat with documents' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Cost / license': 'Free (custom BSD-based)', 'Mac requirement': 'Any Mac via browser', 'Interface': 'Browser (Docker/pip)', 'Best for': 'Browser chat UI' },
          { 'App': '[oMLX](https://omlx.ai)', 'Cost / license': 'Free (Apache-2.0)', 'Mac requirement': 'Apple Silicon, macOS 15+', 'Interface': 'Mac app, server', 'Best for': 'MLX inference' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Cost / license': 'Free (GPL-3.0)', 'Mac requirement': 'macOS 11+, Apple Silicon or Intel', 'Interface': 'Desktop app, web', 'Best for': 'Lightweight client' },
          { 'App': '[Loci](https://askloci.ai)', 'Cost / license': 'Free (proprietary license)', 'Mac requirement': 'macOS 26.2+', 'Interface': 'Desktop app, MCP/API', 'Best for': 'Offline assistant' },
        ],
        note:
          'Mac requirements come from each project\'s own documentation. Where a project does not publish one, the table says so instead of guessing.',
      },
      lmstudio: {
        id: 'lmstudio',
        title: 'LM Studio: Easiest Graphical App',
        content:
          '**LM Studio is the pick for running a model on a Mac in a normal app window.** It includes a model browser, a chat view and a local server mode. Full review: [LM Studio review](/power-local-llm/lm-studio-review).',
        items: [
          '**What it is:** a free graphical app for running local models; the LM Studio site describes its runtime as MLX and llama.cpp under the hood. It is closed source and free for personal and business use.',
          '**Latest release:** 0.4.32, 19 Dec 2026 ([source](https://lmstudio.ai/changelog/lmstudio)).',
          '**Mac requirement:** any Apple Silicon Mac (the docs list M1 to M4) and macOS 14 or later, per the LM Studio system requirements page. Intel Macs are not supported.',
          '**Best for:** first-time users who want to browse, download and chat without a terminal.',
        ],
      },
      ollama: {
        id: 'ollama',
        title: 'Ollama: Command Line, API and Desktop App',
        content:
          '**Ollama is the pick for terminal users and for anything that needs a local model API.** It runs as a background service with a command line, an HTTP API and a desktop app. Full review: [Ollama review](/power-local-llm/ollama-review). Setup guide: [Ollama on Mac](/local-llms/ollama-on-mac-apple-silicon-setup-2026).',
        items: [
          '**What it is:** an MIT-licensed runtime. Install by mounting the disk image or with Homebrew (`brew install ollama`; the formula exists in Homebrew).',
          '**Latest release:** v0.40.26, 24 Dec 2026 ([source](https://github.com/ollama/ollama/releases)).',
          '**Mac requirement:** macOS Sonoma (14) or newer; Apple M-series chips get CPU and GPU support, Intel Macs run on the CPU only (Ollama macOS docs).',
          '**Engine:** Ollama\'s v0.40.0 release notes (25 Sep 2026) say that on Apple Silicon, model architectures supported by the MLX runtime run on MLX automatically ([release notes](https://github.com/ollama/ollama/releases/tag/v0.40.0)).',
          '**Context length:** Ollama\'s docs set the default context length by available VRAM, 4k tokens below 24 GiB; see the [context-length docs](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx) if long prompts are cut off.',
          '**Cloud models:** Ollama can also run cloud models. To keep everything on your Mac, turn cloud features off with `OLLAMA_NO_CLOUD=1` or `disable_ollama_cloud` in `~/.ollama/server.json` ([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).',
          '**Best for:** developers, scripting, and as the backend for Open WebUI or other chat apps.',
        ],
      },
      jan: {
        id: 'jan',
        title: 'Jan: Open-Source Chat App',
        content:
          '**Jan is a free, open-source desktop chat app that runs models locally.** It looks like a chat assistant and downloads models for you. Full review: [Jan review](/power-local-llm/jan-review).',
        items: [
          '**What it is:** an open-source desktop app (Apache 2.0-based license) with a macOS universal download.',
          '**Latest release:** v0.8.8, 28 Oct 2026 ([source](https://github.com/janhq/jan/releases)).',
          '**Mac requirement:** its README lists macOS 13.6 or later, with about 8 GB of RAM for 3B models and 16 GB for 7B models. These are totals for the whole Mac, macOS included: a 3B model fits an 8–16 GB Mac, and a 7B model needs 16 GB.',
          '**Best for:** users who want an open-source alternative to a hosted chat assistant.',
        ],
      },
      msty: {
        id: 'msty',
        title: 'Msty: Multi-Model Chat',
        content:
          '**Msty is a chat app that can talk to local models and to cloud providers in the same window.** It has a free tier and paid licenses. Full review: [Msty review](/power-local-llm/msty-review).',
        items: [
          '**What it is:** a desktop chat client by CloudStack, LLC; the changelog is published at [msty.ai](https://msty.ai). It is freemium.',
          '**Latest release:** Msty Studio 3.0.3, 25 Dec 2026 ([source](https://msty.ai/changelog)).',
          '**Mac requirement:** the [install guide](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade) offers a build for Apple Silicon and one for Intel Macs; it lists no minimum macOS version.',
          '**Cost:** the Free plan is for personal, non-commercial use ([pricing](https://msty.ai/pricing)); the [Terms](https://msty.ai/terms/) say work-related activities that generate revenue need a paid license.',
          '**Best for:** people who want one interface for several providers and models.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM: Chat With Your Documents',
        content:
          '**AnythingLLM is the pick when you want to ask questions about your own files.** It bundles a vector store and document chat. Full review: [AnythingLLM review](/power-local-llm/anythingllm-review).',
        items: [
          '**What it is:** an MIT-licensed app with a desktop version and a Docker version; it can use local models or cloud providers.',
          '**Latest release:** v1.21.0, 11 Dec 2026 ([source](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          '**Mac requirement:** desktop v1.21.0 and later needs macOS 13.3 or later, with separate installers for Apple Silicon and Intel Macs (official macOS install page).',
          '**Best for:** private document Q&A on a laptop.',
        ],
      },
      openwebui: {
        id: 'openwebui',
        title: 'Open WebUI: Browser Chat Interface',
        content:
          '**Open WebUI gives you a ChatGPT-style web interface for local models; the web server version does not run models itself.** Pair it with Ollama, or use Open WebUI Desktop with its optional llama.cpp engine.',
        items: [
          '**What it is:** a self-hosted web app, installed with Docker or pip. Since v0.6.6 it uses a modified BSD-3-Clause license with a branding clause, which the project says is not OSI-approved ([license page](https://docs.openwebui.com/license)); it stays free to run.',
          '**Latest release:** v0.14.3, 18 Dec 2026 ([source](https://github.com/open-webui/open-webui/releases)).',
          '**Mac requirement:** none beyond Docker or Python; any Mac with a browser can open it, and models run in the backend you connect. The project also publishes [Open WebUI Desktop](https://github.com/open-webui/desktop) (macOS 12 or later, Apple Silicon and Intel), which installs and runs Open WebUI for you. Desktop also offers an optional built-in llama.cpp engine ([changelog](https://github.com/open-webui/desktop/blob/main/CHANGELOG.md)).',
          '**Best for:** a browser interface for one or several users on top of Ollama.',
        ],
      },
      omlx: {
        id: 'omlx',
        title: 'oMLX: MLX Inference Server for Apple Silicon',
        content:
          '**oMLX is for people who want Apple\'s MLX framework behind a local server and a Mac app.** Full review: [oMLX review](/power-local-llm/omlx-review). Background: [MLX vs Ollama vs llama.cpp on Mac](/local-llms/mlx-vs-ollama-vs-llama-cpp-mac).',
        items: [
          '**What it is:** an Apache-2.0 MLX-based inference server with a macOS app that installs a small command-line shim.',
          '**Latest release:** v0.8.9, 23 Dec 2026 ([source](https://github.com/jundot/omlx/releases)).',
          '**Mac requirement:** Apple Silicon (M1 to M5) and macOS 15.0 or later (project README).',
          '**Best for:** Apple-native inference and local coding agents.',
        ],
      },
      chatbox: {
        id: 'chatbox',
        title: 'Chatbox: Lightweight Client',
        content:
          '**Chatbox is a small cross-platform chat client for local and cloud models.** Full review: [Chatbox review](/local-llms/chatbox-review).',
        items: [
          '**What it is:** a desktop and web client; the Community Edition is open-sourced under GPL-3.0. Version 1.25.0 added a Local Models settings page on desktop that detects Ollama and LM Studio models.',
          '**Latest release:** v1.25.2, 25 Dec 2026 ([source](https://github.com/chatboxai/chatbox/releases)).',
          '**Mac requirement:** macOS 11 (Big Sur) or later on Apple Silicon or Intel (project README).',
          '**Paid plans:** the maker also sells hosted Chatbox AI plans (Free, Lite, Pro and Pro+ on its [pricing page](https://chatboxai.app/en/pricing)). That page does not say whether local models or your own API keys need a plan; the maker\'s [home page](https://chatboxai.app) says you can use your own API key or subscribe to Chatbox AI for hosted models, and start free, but does not mention local models. The GPL-3.0 Community Edition is open source.',
          '**Best for:** a light client that connects to an Ollama or LM Studio server.',
        ],
      },
      loci: {
        id: 'loci',
        title: 'Loci: Offline Assistant With a Mac Agent Interface',
        content:
          '**Loci is a free offline AI assistant for iPhone, Android, Mac and Windows, with a Mac app that can also offer local models to coding agents.** Full review: [Loci review](/power-local-llm/loci-ai-review-offline-local-ai).',
        items: [
          '**What it is:** an app from Loci AI, Inc. that runs models on the device and is free according to the maker; its [Terms](https://askloci.ai/terms) grant a personal, limited license and do not allow copying, modifying or reverse engineering. The maker says typed chat keeps working offline once a model is downloaded; model downloads and optional web search need a connection. On Mac it downloads open models (the site lists Gemma, Qwen, Llama and Phi); Apple\'s system foundation model is unconfirmed. It is available on the Mac App Store and as a direct download from [askloci.ai](https://askloci.ai).',
          '**Latest release:** Mac App Store v2.1.9, 25 Nov 2026 ([Mac listing](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)); direct download v2.3.6 (Homebrew cask updated 24 Dec 2026, [source](https://github.com/askloci/homebrew-tap/blob/main/Casks/loci.rb)); iOS v1.3.45, 25 Nov 2026 ([iOS listing](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)).',
          '**Mac requirement:** macOS 26.2 or later (Mac App Store listing). The [Loci agents page](https://askloci.ai/agents) says the coding-agent interface needs Apple silicon and 8 GB of memory and is only in the direct download, not in the App Store build. Loci\'s [Mac page](https://askloci.ai/local-llm-mac/) says the direct download needs Apple silicon and does not support Intel Macs, while the agents page lists the App Store build for Intel Macs, without the agent API; the maker\'s pages disagree on Intel support.',
          '**Maker-stated, not tested:** Michael Waldman, Founder & CEO of Loci AI, Inc., told PromptQuorum that Loci has its own inference engine (up to 7× faster than llama.cpp on certain models), an agent harness and connections to messaging apps. Loci\'s own [messaging page](https://askloci.ai/chat/), read 26 Dec 2026, says Loci is coming to iMessage, Discord, Slack, Telegram, WhatsApp and more and offers a waitlist, so the messaging connections are unconfirmed. PromptQuorum has not tested these claims or measured speed on a Mac.',
          '**Best for:** an easy offline assistant that also runs on your phone, and Mac users who want to try letting a coding agent use a local model.',
        ],
      },
      newerApps: {
        id: 'newer-apps',
        title: 'Newer Apple Silicon Mac apps: Osaurus, MLX Studio, Nativ and Ekorbia',
        content:
          '**Four newer apps run models on Apple Silicon Macs: Osaurus, MLX Studio, Nativ and Ekorbia.** Each has a PromptQuorum review: [Osaurus review](/power-local-llm/osaurus-ai-review), [MLX Studio review](/power-local-llm/mlx-studio-review), [Nativ review](/power-local-llm/nativ-review), [Ekorbia review](/power-local-llm/ekorbia-review). The facts below come from each maker\'s site or repository; PromptQuorum has not tested these apps.',
        columns: ['App', 'Cost / license', 'Mac requirement', 'Interface', 'Best for'],
        rows: [
          { 'App': '[Osaurus](https://osaurus.ai)', 'Cost / license': 'Free (MIT)', 'Mac requirement': 'Apple Silicon, macOS 15.5+', 'Interface': 'Mac app', 'Best for': 'Local MLX models, optional cloud' },
          { 'App': '[MLX Studio](https://mlx.studio)', 'Cost / license': 'Free (engine: Apache-2.0)', 'Mac requirement': 'Apple Silicon (M1–M5), macOS 14.5+', 'Interface': 'Mac app, local API', 'Best for': 'MLX models with a local API' },
          { 'App': '[Nativ](https://runnativ.ai)', 'Cost / license': 'Free (MIT)', 'Mac requirement': 'Apple Silicon, macOS 26+', 'Interface': 'Mac app', 'Best for': 'Offline chat with local MLX models' },
          { 'App': '[Ekorbia](https://ekorbia.com)', 'Cost / license': 'Free (MIT)', 'Mac requirement': 'Apple Silicon, macOS 12+', 'Interface': 'Desktop app', 'Best for': 'Small models on an 8 GB Mac' },
        ],
        note:
          'Latest GitHub releases, read 26 Dec 2026: Osaurus 1.0.25 (22 Dec 2026), MLX Studio v1.6.105 (25 Dec 2026), Nativ v1.1.0 (16 Dec 2026), Ekorbia v0.9.0 (5 Dec 2026). Mac requirements come from each maker\'s README or site. MLX Studio\'s Apache-2.0 label is the license of its open-source vMLX engine, per the [vMLX repository](https://github.com/jjang-ai/vmlx).',
      },
      memory: {
        id: 'memory',
        title: 'How Much Mac Memory Do You Need?',
        content:
          '**Unified memory is the limit, whichever app you pick.** The app changes the interface, not how much memory a model needs.',
        items: [
          'Jan\'s README gives a starting guide: about 8 GB of RAM for 3B models, 16 GB for 7B models and 32 GB for 13B models. These are totals for the whole Mac, macOS included: a 3B model fits an 8–16 GB Mac, and a 7B model needs 16 GB.',
          'LM Studio\'s system requirements page recommends 16 GB of RAM or more on a Mac and says an 8 GB Mac may work with smaller models.',
          'Larger quantized models need more memory; check the model card before downloading, and leave memory free for macOS.',
          'Model format matters too: on Apple Silicon, LM Studio runs both GGUF (llama.cpp) and MLX models, so check which format a model download offers.',
          '**See what is using memory now:** `ollama ps` lists loaded Ollama models; [LLM Radar](/power-local-llm/llm-radar-review), a menu bar monitor we have not tested hands-on, says it shows loaded models across several apps.',
          'For hardware advice by Mac model see [Best Mac for Local AI](/power-local-llm/best-mac-for-local-ai-2026) and [Best Ollama models for Apple Silicon](/local-llms/best-models-apple-silicon).',
        ],
      },
      macAppsByJob: {
        id: 'mac-apps-by-job',
        title: 'Mac apps by job',
        content:
          '**For a specific job, open the Mac list for it.** Each list below covers one task on the Mac, from dictation and translation to coding agents and image generation.',
        items: [
          '[Best Local Chat With Documents Apps for Mac: 8 Picks for Asking Your Files on a Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac)',
          '[Best Local RAG Frameworks for Mac: 8 Picks to Install and Build On](/power-local-llm/best-local-rag-frameworks-for-mac)',
          '[Best Local AI Code Assistants for Mac: 8 Picks for VS Code, JetBrains, Zed and More](/power-local-llm/best-local-ai-code-assistants-for-mac)',
          '[Best Local Terminal Coding Agents for Mac: 8 Picks for the Command Line on macOS](/power-local-llm/best-local-terminal-coding-agents-for-mac)',
          '[Best Local AI Agents for Mac: 8 Picks for Multi-Step Tasks on Your Mac](/power-local-llm/best-local-ai-agents-for-mac)',
          '[Best Local AI Computer-Use Agents for Mac: 8 Picks to See, Click and Type in Mac Apps](/power-local-llm/best-local-computer-use-agents-for-mac)',
          '[Best Local AI Personal Assistants for Mac: 8 Picks for Apple Silicon and Apple Apps](/power-local-llm/best-local-ai-personal-assistants-for-mac)',
          '[Best Local AI Notes Apps for Mac: 8 Picks for Notes, Vaults and Journals](/power-local-llm/best-local-ai-notes-apps-for-mac)',
          '[Best Local AI Writing Apps for Mac: 8 Picks for Autocomplete and Email](/power-local-llm/best-local-ai-writing-apps-for-mac)',
          '[Best Local AI Search Apps for Mac: 8 Picks for Finding Files, Notes and Mail on a Mac](/power-local-llm/best-local-ai-search-apps-for-mac)',
          '[Best Local AI Workflow Builders for Mac: 8 Picks for Automating Tasks on Your Mac](/power-local-llm/best-local-ai-workflow-builders-for-mac)',
          '[Best Local AI Meeting Notes Apps for Mac: 8 Picks for Calls and Summaries](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac)',
          '[Best Offline Dictation Apps for Mac: 8 Picks for Typing by Voice in Any Mac App](/power-local-llm/best-offline-dictation-apps-for-mac)',
          '[Best Offline Speech-to-Text Apps for Mac: 8 Picks for Files, Subtitles and Live Captions](/power-local-llm/best-offline-speech-to-text-apps-for-mac)',
          '[Best Local TTS Engine for Mac (2026): What Actually Uses Apple Silicon](/power-local-llm/best-local-tts-mac)',
          '[Best Local Voice Cloning Apps for Mac: 8 Picks for Cloning a Voice on Your Own Mac](/power-local-llm/best-local-voice-cloning-apps-for-mac)',
          '[Best Local Subtitle and Dubbing Apps for Mac: 8 Picks for Apple Silicon and Intel](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac)',
          '[Best Offline Translation Apps for Mac: 8 Picks for Any App, Safari and Books](/power-local-llm/best-offline-translation-apps-for-mac)',
          '[Best Local OCR Apps for Mac: 8 Picks for Screenshots, Scans and PDFs](/power-local-llm/best-local-ocr-apps-for-mac)',
          '[Best Local AI Image Generator Apps for Mac: 8 Picks by Chip and macOS Version](/power-local-llm/best-local-image-generation-apps-for-mac)',
          '[Best Local AI Photo Editing and Upscaling Apps for Mac: 8 Picks by Chip and macOS Version](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac)',
          '[Best Local AI Photo Library Apps for Mac: 8 Picks for Searching and Sorting Photos](/power-local-llm/best-local-ai-photo-libraries-for-mac)',
          '[Best Local AI Video Editing Apps for Mac: 8 Picks for Captions, Clips and Upscaling](/power-local-llm/best-local-ai-video-editing-apps-for-mac)',
          '[Best Local AI Music and Audio Apps for Mac: 8 Picks for Songs, Stems and Plug-Ins](/power-local-llm/best-local-ai-music-audio-apps-for-mac)',
          '[Best Local LLM Inference Engines for Mac: 8 Picks for Apple Silicon](/power-local-llm/best-local-inference-engines-for-mac)',
          '[Best Local MCP Servers for Mac: 8 Picks for Mail, Notes, Code and Mac Apps](/power-local-llm/best-local-mcp-servers-for-mac)',
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'All Mac apps in the directory',
        content: 'This table lists every Mac app with a PromptQuorum review, grouped by category. It fills itself from the directory, so newly reviewed apps appear here without a manual edit. Click a name to open its review.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Installing LM Studio or oMLX on an Intel Mac.** Both require Apple Silicon. Use Ollama (CPU-only on Intel) or AnythingLLM instead.',
          '**Expecting the Open WebUI web server to run models.** It is only the interface; install Ollama or another backend first, or enable the llama.cpp engine in Open WebUI Desktop.',
          '**Assuming every chat app is fully local.** Jan, Msty, Chatbox, Open WebUI and AnythingLLM can also connect to cloud providers, and Ollama offers optional cloud models; check the model or provider setting before sending private text.',
          '**Downloading a model larger than your memory.** The app will install it, but responses will be slow or fail. Start with a small model and move up.',
          '**Installing five apps with separate model folders.** Each app can store its own copy of the same model; pick one or two apps to save disk space.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (latest release 0.4.32, 19 Dec 2026; [release notes](https://lmstudio.ai/changelog/lmstudio)).',
          'Ollama — [ollama.com](https://ollama.com) (latest release v0.40.26, 24 Dec 2026; [release notes](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (latest release v0.8.8, 28 Oct 2026; [release notes](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (latest release Msty Studio 3.0.3, 25 Dec 2026; [release notes](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (latest release v1.21.0, 11 Dec 2026; [release notes](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (latest release v0.14.3, 18 Dec 2026; [release notes](https://github.com/open-webui/open-webui/releases); [license page](https://docs.openwebui.com/license)).',
          'oMLX — [omlx.ai](https://omlx.ai) (latest release v0.8.9, 23 Dec 2026; [release notes](https://github.com/jundot/omlx/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (latest release v1.25.2, 25 Dec 2026; [release notes](https://github.com/chatboxai/chatbox/releases)).',
          'Loci — [askloci.ai](https://askloci.ai) (Mac App Store v2.1.9, 25 Nov 2026, macOS 26.2+: [Mac listing](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318); iOS v1.3.45, 25 Nov 2026: [iOS listing](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748); coding-agent interface: [agents page](https://askloci.ai/agents); Intel support: [Mac page](https://askloci.ai/local-llm-mac/); messaging: [messaging page](https://askloci.ai/chat/); license: [Terms](https://askloci.ai/terms)).',
          'LM Studio system requirements — [lmstudio.ai/docs/app/system-requirements](https://lmstudio.ai/docs/app/system-requirements) (Apple Silicon, macOS 14).',
          'Ollama macOS documentation — [github.com/ollama/ollama](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) (macOS 14+, M-series or x86 CPU-only) and the [Homebrew formula](https://formulae.brew.sh/formula/ollama).',
          'Jan README — [github.com/janhq/jan](https://github.com/janhq/jan) (macOS 13.6+, RAM guide).',
          'oMLX README — [github.com/jundot/omlx](https://github.com/jundot/omlx) (macOS 15+, Apple Silicon, Apache-2.0).',
          'AnythingLLM macOS installation — [docs.anythingllm.com](https://docs.anythingllm.com/installation-desktop/macos) (macOS 13.3+ for desktop v1.21.0 and later; Apple Silicon and Intel installers).',
          'Chatbox README — [github.com/chatboxai/chatbox](https://github.com/chatboxai/chatbox) (macOS 11+, Apple Silicon and Intel).',
          'Network access — [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), [LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network), [PocketPal AI README](https://github.com/a-ghorbani/PocketPal-AI).',
          'Newer Apple Silicon apps — Osaurus ([osaurus.ai](https://osaurus.ai); [releases](https://github.com/osaurus-ai/osaurus/releases)), MLX Studio ([mlx.studio](https://mlx.studio); [releases](https://github.com/jjang-ai/vmlx/releases)), Nativ ([runnativ.ai](https://runnativ.ai); [releases](https://github.com/Neywa-Labs/nativ/releases)), Ekorbia ([ekorbia.com](https://ekorbia.com); [releases](https://github.com/ekorbia/ekorbia-desktop/releases)); release data read 26 Dec 2026.',
          'Ollama engine and settings — [v0.40.0 release notes](https://github.com/ollama/ollama/releases/tag/v0.40.0) (MLX on Apple Silicon), [context-length docs](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), [FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) (turning cloud features off).',
          'Pricing and install pages — [LM Studio: free for work](https://lmstudio.ai/blog/free-for-work), [Msty pricing](https://msty.ai/pricing), [Msty Terms](https://msty.ai/terms/), [Msty install guide](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade), [Chatbox pricing](https://chatboxai.app/en/pricing).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the best local AI app for Mac?',
            a: 'LM Studio is the easiest first app (free, Apple Silicon, macOS 14+). Ollama is the pick for terminal users and developers. Jan is a good open-source chat app. The best choice depends on whether you want a window, a command line or a browser interface.',
          },
          {
            q: 'What are the best LM Studio alternatives on Mac?',
            a: 'Ollama (command line and API), Jan (open-source chat app), Msty (multi-model chat), AnythingLLM (document chat) and Chatbox (lightweight client). Open WebUI is a browser interface that pairs with Ollama rather than a direct replacement.',
          },
          {
            q: 'Can I install Ollama with Homebrew?',
            a: 'Yes. Homebrew has an ollama formula, so `brew install ollama` works. You can also mount the official disk image and drag Ollama to Applications.',
          },
          {
            q: 'Do these apps work on Intel Macs?',
            a: 'Some do. LM Studio and oMLX require Apple Silicon, and so do the four newer apps (Osaurus, MLX Studio, Nativ and Ekorbia). Ollama runs on Intel Macs in CPU-only mode, and AnythingLLM publishes an Intel installer. Loci\'s Mac page says its direct download does not support Intel Macs, while its agents page lists the App Store build for Intel Macs; check the Mac App Store listing first. Open WebUI runs in a browser, but the backend you connect still needs to run somewhere.',
          },
          {
            q: 'Are these apps free?',
            a: 'LM Studio, Ollama, Jan, AnythingLLM, Open WebUI, oMLX and Chatbox are free to download; Msty has a free tier and paid options. License terms differ: Ollama and AnythingLLM are MIT, oMLX is Apache-2.0, Chatbox Community Edition is GPL-3.0, LM Studio is closed source and Msty uses its own license terms.',
          },
          {
            q: 'Which app should I pick for chatting with my own documents?',
            a: 'AnythingLLM is built for that: a document chat feature with a bundled vector store. Open WebUI also supports document chat once connected to a backend such as Ollama.',
          },
          {
            q: 'Do I need Open WebUI if I already use Ollama?',
            a: 'No. Ollama works from the terminal and from its own desktop app. Open WebUI adds a browser interface, multiple users and extra features on top of Ollama.',
          },
          {
            q: 'Does a local LLM on Mac work offline?',
            a: 'Yes for the models you have downloaded. LM Studio, Ollama, Jan, oMLX, AnythingLLM (built-in engine), Open WebUI Desktop (optional llama.cpp engine) and Msty (local inference engines, per its pricing page) can run models on your Mac. Cloud models, cloud providers and web search need an internet connection.',
          },
          {
            q: 'How much RAM do I need?',
            a: 'It depends on the model, not the app. Jan\'s README suggests about 8 GB of RAM for 3B models and 16 GB for 7B models. These are totals for the whole Mac, macOS included: a 3B model fits an 8–16 GB Mac, and a 7B model needs 16 GB. Larger models need more; check each model card.',
          },
          {
            q: 'Can I run Llama or other LLMs locally on a MacBook Pro?',
            a: 'Yes, if the model fits your unified memory. LM Studio needs Apple Silicon and macOS 14 or later; Ollama needs macOS 14 or later and also runs on Intel Macs, on the CPU only. Start with a small model and move up.',
          },
          {
            q: 'What are the best Ollama alternatives on Mac?',
            a: 'LM Studio if you want a graphical app, Jan if you want an open-source chat app, and oMLX if you want an MLX server on Apple Silicon with macOS 15 or later. The Open WebUI web server is not an alternative on its own, because it needs a model backend; Open WebUI Desktop can run models with its optional llama.cpp engine.',
          },
          {
            q: 'Which app is a lightweight local LLM runner for Mac?',
            a: 'If you want no chat window, run Ollama from the terminal. Chatbox is a small chat client that connects to an Ollama or LM Studio server, so it is not a model runner by itself. PromptQuorum has not measured the memory use of these apps.',
          },
          {
            q: 'Can a phone app use the models on my Mac?',
            a: 'Ollama and LM Studio can serve their API to other devices on your local network, if you turn that on; Ollama listens only on the Mac itself by default. PocketPal AI lists a remote server option. PromptQuorum has not tested this combination. Use it only on a network you trust.',
          },
          {
            q: 'What is the best local LLM for Mac?',
            a: 'It depends on your memory, not on the app. As a starting guide, Jan\'s README lists about 8 GB of RAM for 3B models, 16 GB for 7B models and 32 GB for 13B models. Install LM Studio or Ollama first, then pick a model that fits; the guide Best Ollama Models for Apple Silicon lists models by memory size.',
          },
          {
            q: 'What is the best way to run a local LLM on a Mac?',
            a: 'For most people, LM Studio: install the app, download a small model inside it and start chatting. If you prefer the terminal, install Ollama with `brew install ollama` or the disk image, then start a model with `ollama run` and a model name. LM Studio needs Apple Silicon; Ollama also runs on Intel Macs, on the CPU only.',
          },
          {
            q: 'Does Ollama use MLX on a Mac?',
            a: 'On Apple Silicon, yes, for supported models. Ollama\'s v0.40.0 release notes (25 Sep 2026) say that model architectures supported by the MLX runtime run on MLX automatically. PromptQuorum has not measured the speed difference. Intel Macs run Ollama on the CPU only.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Mac for Local AI](/power-local-llm/best-mac-for-local-ai-2026) — which Mac to buy for local models.',
          '[Ollama on Mac: Apple Silicon Setup](/local-llms/ollama-on-mac-apple-silicon-setup-2026) — install and first model.',
          '[MLX vs Ollama vs llama.cpp on Mac](/local-llms/mlx-vs-ollama-vs-llama-cpp-mac) — engine comparison.',
          '[Best Ollama Models for Apple Silicon](/local-llms/best-models-apple-silicon) — models by memory size.',
          '[LM Studio vs Jan vs GPT4All](/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — desktop app comparison.',
          '[Best Local LLM Frontends](/local-llms/best-local-llm-frontends) — browser and desktop chat interfaces for Ollama.',
          '[Best Local LLM Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone) — the iPhone equivalent.',
          '[Local LLM Software Directory](/directory) — every local LLM app, filterable by Mac.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Die besten lokalen LLM-Apps für den Mac 2026: LM Studio, Ollama und Alternativen',
    seoTitle: 'Lokale LLM für Mac 2026: LM Studio, Ollama, Alternativen',
    intro:
      'Dieser Leitfaden vergleicht acht Apps, mit denen sich 2026 ein LLM auf dem Mac ausführen lässt: LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX und Chatbox. Er behandelt Kosten, Lizenz, Mac-Voraussetzungen und Stärken jeder App; die aktuelle Version wurde jeweils aus der offiziellen Quelle gelesen. Die Auswahl stützt sich auf die Dokumentation der jeweiligen Hersteller; PromptQuorum hat diese Apps für diese Seite nicht ausgeführt.',
    metaDescription:
      'Lokale LLM auf dem Mac: LM Studio, Ollama und Alternativen wie Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox im Vergleich. Kosten, Lizenz, macOS.',
    heroImage: '/images/best-local-llm-apps-mac-hero-de.webp',
    twitterDescription:
      'Beste lokale LLM-Apps für den Mac 2026: LM Studio (einfachste Oberfläche), Ollama (CLI + API), Jan, Msty, AnythingLLM (Dokumente), Open WebUI, oMLX (MLX), Chatbox.',
    audience:
      'Mac-Nutzer, die KI-Modelle auf dem eigenen Rechner ausführen möchten, von Einsteigern mit der ersten App bis zu Entwicklern, die eine lokale API brauchen.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Beginner',
    primaryTerm: 'lokale LLM-App für den Mac',
    targetKeywords: [
      'beste lokale ki für mac',
      'lokale llm apps mac',
      'lm studio alternativen mac',
      'ollama mac',
      'llm auf dem mac ausführen',
      'homebrew llm',
      'lokale ki software mac',
      'llm tools mac',
      'local llm mac',
      'mac local llm',
      'ollama alternative mac',
    ],
    leadAnswerBlock:
      '**Für die meisten Mac-Nutzer ist LM Studio (kostenlose grafische App, Apple Silicon, macOS 14+) mit einem kleinen Modell ein guter Start; Ollama passt, wenn Sie Kommandozeile und lokale API möchten, Jan als Open-Source-Chat-App.** AnythingLLM, Open WebUI, Msty, oMLX und Chatbox decken Dokumente, Browser-Zugriff, Multi-Modell-Chat, MLX-Inferenz und einen schlanken Client ab.',
    quickAnswerTop: {
      de: {
        question: 'Was ist 2026 die beste lokale LLM-App für den Mac?',
        answer:
          'LM Studio ist der einfachste Einstieg: eine kostenlose grafische App, die einen Apple-Silicon-Mac und macOS 14 oder neuer braucht und einen eingebauten Modellbrowser hat. Ollama ist die Wahl für Terminal-Nutzer und Entwickler (MIT, macOS 14+, Installation per Homebrew in einer Zeile). Jan ist eine kostenlose Open-Source-Chat-App. Die übrigen fünf Apps decken Dokumente (AnythingLLM), eine Browser-Oberfläche (Open WebUI), Multi-Modell-Chat (Msty), Apple-MLX-Inferenz (oMLX) und einen schlanken Client (Chatbox) ab.',
        bullets: [
          'LM Studio — kostenlose grafische App, nur Apple Silicon, macOS 14+. Einfachste Erstinstallation.',
          'Ollama — MIT, macOS 14+, GPU-Unterstützung für Apple-M-Chips (Intel-Macs nur CPU). CLI, lokale API und Desktop-App.',
          'Jan — kostenlose Open-Source-Desktop-Chat-App, führt Modelle auf Ihrem Mac aus.',
          'AnythingLLM — MIT, Desktop-Installer für Apple Silicon und Intel; Chat mit eigenen Dokumenten.',
          'Open WebUI — Chat-Oberfläche im Browser, die sich mit Ollama und anderen Backends verbindet; Installation mit Docker oder pip.',
          'oMLX — Apache-2.0, nur Apple Silicon, macOS 15+; MLX-basierter Inferenzserver mit Mac-App.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Wichtigste Erkenntnisse', anchor: '#key-takeaways' },
      { label: 'Kurzfakten', anchor: '#quick-facts' },
      { label: 'Welche Mac-App sollten Sie zuerst installieren?', anchor: '#which-app' },
      { label: 'Vergleichstabelle der Mac-Apps', anchor: '#comparison-table' },
      { label: 'LM Studio: einfachste grafische App', anchor: '#lmstudio' },
      { label: 'Ollama: Kommandozeile, API und Desktop-App', anchor: '#ollama' },
      { label: 'Jan: Open-Source-Chat-App', anchor: '#jan' },
      { label: 'Msty: Chat mit mehreren Modellen', anchor: '#msty' },
      { label: 'AnythingLLM: Chat mit Ihren Dokumenten', anchor: '#anythingllm' },
      { label: 'Open WebUI: Chat-Oberfläche im Browser', anchor: '#openwebui' },
      { label: 'oMLX: MLX-Inferenzserver für Apple Silicon', anchor: '#omlx' },
      { label: 'Chatbox: schlanker Client', anchor: '#chatbox' },
      { label: 'Loci: Offline-Assistent mit Agenten-Schnittstelle für den Mac', anchor: '#loci' },
      { label: 'Neuere Apple-Silicon-Apps: Osaurus, MLX Studio, Nativ, Ekorbia', anchor: '#newer-apps' },
      { label: 'Wie viel Arbeitsspeicher braucht Ihr Mac?', anchor: '#memory' },
      { label: 'Mac-Apps nach Aufgabe', anchor: '#mac-apps-by-job' },
      { label: 'Alle Mac-Apps im Verzeichnis', anchor: '#all-apps' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'Häufig gestellte Fragen', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**LM Studio ist der einfachste Einstieg auf dem Mac.** Kostenlose grafische App mit Modellbrowser; sie braucht einen Apple-Silicon-Mac und macOS 14 oder neuer (LM-Studio-Dokumentation).',
          '**Ollama ist die Wahl für Terminal-Nutzer und Entwickler.** MIT-Lizenz, macOS 14+, nutzt die GPU von Apple-M-Chips (Intel-Macs nur CPU) und lässt sich per Disk-Image oder `brew install ollama` installieren.',
          '**Jan ist die Open-Source-Chat-App.** Kostenlose Desktop-App, die Modelle lokal ausführt; laut README ab macOS 13.6.',
          '**AnythingLLM passt für eigene Dokumente.** MIT-Lizenz, Desktop-Installer für Apple Silicon und Intel-Macs, eingebauter Dokumenten-Chat.',
          '**Open WebUI ist in erster Linie eine Browser-Oberfläche.** Der Webserver (Docker oder pip) verbindet sich mit Ollama oder anderen Backends; die separate App Open WebUI Desktop kann Modelle auch mit einer optionalen eingebauten llama.cpp-Engine ausführen.',
          '**Msty und Chatbox sind Chat-Clients für mehrere Anbieter.** Beide können lokale Modelle und Cloud-Anbieter nutzen; prüfen Sie die Anbieter-Einstellung, wenn Datenschutz wichtig ist.',
          '**oMLX ist für MLX-basierte Inferenz auf Apple Silicon.** Server unter Apache-2.0 mit Mac-App; erfordert macOS 15 oder neuer.',
          '**Der Arbeitsspeicher bestimmt die Modellgröße, nicht die App.** Das README von Jan nennt etwa 8 GB RAM für 3B-Modelle und 16 GB für 7B-Modelle; jede App dieser Liste stößt an dieselbe Grenze. Die Werte gelten für den gesamten Mac einschließlich macOS: Ein 3B-Modell passt auf einen Mac mit 8–16 GB, ein 7B-Modell braucht 16 GB.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Kurzfakten',
        items: [
          '**Verglichene Apps:** LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox; dazu Loci und vier neuere Apple-Silicon-Apps (Osaurus, MLX Studio, Nativ, Ekorbia), die separat geführt werden.',
          '**Aktuelle Upstream-Releases:** LM Studio 0.4.32 (19 Dez. 2026) · Ollama v0.40.26 (24 Dez. 2026) · Jan v0.8.8 (28 Okt. 2026) · Open WebUI v0.14.3 (18 Dez. 2026) · oMLX v0.8.9 (23 Dez. 2026) · AnythingLLM v1.21.0 (11 Dez. 2026) · Msty Studio 3.0.3 (25 Dez. 2026) · Chatbox v1.25.2 (25 Dez. 2026).',
          '**Nur Apple Silicon:** LM Studio und oMLX sowie die vier neueren Apps (Osaurus, MLX Studio, Nativ und Ekorbia, laut den Websites der Hersteller). Intel-Macs führen weiterhin Ollama (nur CPU) und AnythingLLM aus.',
          '**Modelle laufen auf Ihrem Mac:** LM Studio, Ollama, Jan, oMLX, AnythingLLM (eingebaute Engine), Open WebUI Desktop (optionale llama.cpp-Engine) und Msty (lokale Inferenz-Engines, laut [Preisseite](https://msty.ai/pricing)). **Bieten auch Cloud-Modelle oder -Anbieter:** Jan, Ollama (optionale Cloud-Modelle), Msty, Chatbox, Open WebUI, AnythingLLM.',
          '**Keine Benchmarks:** PromptQuorum hat die Token pro Sekunde dieser Apps auf dem Mac nicht gemessen; dieser Leitfaden vergleicht Fakten aus offiziellen Quellen.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Welche Mac-App sollten Sie zuerst installieren?',
        content:
          '**Beginnen Sie mit LM Studio, wenn Sie ein Fenster, einen Modellbrowser und kein Terminal möchten; beginnen Sie mit Ollama, wenn Sie die Kommandozeile mögen oder eine lokale API für andere Tools brauchen.** Beide sind kostenlos und führen Modelle auf Ihrem Mac aus. Ergänzen Sie später Open WebUI oder AnythingLLM, wenn Sie eine Browser-Oberfläche oder Dokumenten-Chat auf denselben Modellen wünschen.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Für die meisten Mac-Nutzer ist 2026 LM Studio (kostenlos, Apple Silicon, macOS 14+) mit einem kleinen Modell ein guter Start; Ollama passt, wenn Sie das Terminal bevorzugen oder eine lokale API brauchen.',
          },
          {
            type: 'plain-terms',
            text: 'LM Studio ist eine normale Mac-App mit Schaltflächen. Ollama ist ein Hintergrunddienst, den Sie über das Terminal oder andere Apps steuern. Wählen Sie, was zu Ihrer Arbeitsweise passt; Sie können auch beide installieren.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Vergleichstabelle der Mac-Apps',
        content:
          '**Die acht Haupt-Apps unterscheiden sich in drei Punkten: wie Sie sie bedienen (Fenster, Terminal oder Browser), ob sie Cloud-Modelle erreichen können und welche Macs sie unterstützen.** Loci steht als neuere Ergänzung zuletzt; die Angaben zu Agenten und Geschwindigkeit stammen vom Hersteller und wurden von PromptQuorum nicht getestet.',
        columns: ['App', 'Kosten / Lizenz', 'Mac-Voraussetzung', 'Oberfläche', 'Am besten für'],
        rows: [
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Kosten / Lizenz': 'Kostenlos (Closed Source)', 'Mac-Voraussetzung': 'Apple Silicon, macOS 14+', 'Oberfläche': 'Desktop-App', 'Am besten für': 'Einfachste Erstinstallation' },
          { 'App': '[Ollama](https://ollama.com)', 'Kosten / Lizenz': 'Kostenlos (MIT)', 'Mac-Voraussetzung': 'macOS 14+; Intel nur CPU', 'Oberfläche': 'CLI, API, App', 'Am besten für': 'Entwickler, lokale API' },
          { 'App': '[Jan](https://jan.ai)', 'Kosten / Lizenz': 'Kostenlos (Open Source)', 'Mac-Voraussetzung': 'macOS 13.6+ (README)', 'Oberfläche': 'Desktop-App', 'Am besten für': 'Open-Source-Chat' },
          { 'App': '[Msty](https://msty.ai)', 'Kosten / Lizenz': 'Freemium (kostenpflichtige Lizenzen)', 'Mac-Voraussetzung': 'Apple Silicon oder Intel; Mindest-macOS nicht genannt', 'Oberfläche': 'Desktop-App', 'Am besten für': 'Chat mit mehreren Modellen' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Kosten / Lizenz': 'Kostenlos (MIT)', 'Mac-Voraussetzung': 'macOS 13.3+, Apple Silicon oder Intel', 'Oberfläche': 'Desktop-App, Web', 'Am besten für': 'Chat mit Dokumenten' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Kosten / Lizenz': 'Kostenlos (BSD-basiert, angepasst)', 'Mac-Voraussetzung': 'Jeder Mac über den Browser', 'Oberfläche': 'Browser (Docker/pip)', 'Am besten für': 'Chat-Oberfläche im Browser' },
          { 'App': '[oMLX](https://omlx.ai)', 'Kosten / Lizenz': 'Kostenlos (Apache-2.0)', 'Mac-Voraussetzung': 'Apple Silicon, macOS 15+', 'Oberfläche': 'Mac-App, Server', 'Am besten für': 'MLX-Inferenz' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Kosten / Lizenz': 'Kostenlos (GPL-3.0)', 'Mac-Voraussetzung': 'macOS 11+, Apple Silicon oder Intel', 'Oberfläche': 'Desktop-App, Web', 'Am besten für': 'Schlanker Client' },
          { 'App': '[Loci](https://askloci.ai)', 'Kosten / Lizenz': 'Kostenlos (proprietäre Lizenz)', 'Mac-Voraussetzung': 'macOS 26.2+', 'Oberfläche': 'Desktop-App, MCP/API', 'Am besten für': 'Offline-Assistent' },
        ],
        note:
          'Die Mac-Voraussetzungen stammen aus der Dokumentation des jeweiligen Projekts. Wo ein Projekt keine nennt, steht das in der Tabelle, statt zu raten.',
      },
      lmstudio: {
        id: 'lmstudio',
        title: 'LM Studio: einfachste grafische App',
        content:
          '**LM Studio ist die Wahl, um auf dem Mac ein Modell in einem normalen App-Fenster auszuführen.** Es bietet einen Modellbrowser, eine Chat-Ansicht und einen lokalen Servermodus. Vollständige Rezension: [LM-Studio-Review](/de/power-local-llm/lm-studio-review).',
        items: [
          '**Was es ist:** eine kostenlose grafische App für lokale Modelle; die LM-Studio-Website beschreibt die Runtime als MLX und llama.cpp unter der Haube. Sie ist Closed Source und für private und geschäftliche Nutzung kostenlos.',
          '**Aktuelle Version:** 0.4.32, 19 Dez. 2026 ([Quelle](https://lmstudio.ai/changelog/lmstudio)).',
          '**Mac-Voraussetzung:** ein Mac mit Apple Silicon (die Dokumentation nennt M1 bis M4) und macOS 14 oder neuer, laut Seite zu den LM-Studio-Systemanforderungen. Intel-Macs werden nicht unterstützt.',
          '**Am besten für:** Einsteiger, die ohne Terminal Modelle suchen, laden und chatten möchten.',
        ],
      },
      ollama: {
        id: 'ollama',
        title: 'Ollama: Kommandozeile, API und Desktop-App',
        content:
          '**Ollama ist die Wahl für Terminal-Nutzer und für alles, was eine lokale Modell-API braucht.** Es läuft als Hintergrunddienst mit Kommandozeile, HTTP-API und Desktop-App. Vollständige Rezension: [Ollama-Review](/de/power-local-llm/ollama-review). Einrichtung: [Ollama auf dem Mac](/de/local-llms/ollama-on-mac-apple-silicon-setup-2026).',
        items: [
          '**Was es ist:** eine Runtime unter MIT-Lizenz. Installation über das Disk-Image oder mit Homebrew (`brew install ollama`; die Formel existiert in Homebrew).',
          '**Aktuelle Version:** v0.40.26, 24 Dez. 2026 ([Quelle](https://github.com/ollama/ollama/releases)).',
          '**Mac-Voraussetzung:** macOS Sonoma (14) oder neuer; Apple-M-Chips erhalten CPU- und GPU-Unterstützung, Intel-Macs laufen nur auf der CPU (Ollama-macOS-Dokumentation).',
          '**Engine:** Die Release Notes zu Ollama v0.40.0 (25 Sep. 2026) nennen: Auf Apple Silicon laufen Modellarchitekturen, die die MLX-Runtime unterstützt, automatisch auf MLX ([Release Notes](https://github.com/ollama/ollama/releases/tag/v0.40.0)).',
          '**Kontextlänge:** Die Ollama-Dokumentation legt die Standard-Kontextlänge nach verfügbarem VRAM fest, unter 24 GiB sind es 4k Token; bei abgeschnittenen langen Prompts hilft die [Dokumentation zur Kontextlänge](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx).',
          '**Cloud-Modelle:** Ollama kann auch Cloud-Modelle ausführen. Damit alles auf Ihrem Mac bleibt, schalten Sie die Cloud-Funktionen mit `OLLAMA_NO_CLOUD=1` oder `disable_ollama_cloud` in `~/.ollama/server.json` ab ([Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).',
          '**Am besten für:** Entwickler, Skripte und als Backend für Open WebUI oder andere Chat-Apps.',
        ],
      },
      jan: {
        id: 'jan',
        title: 'Jan: Open-Source-Chat-App',
        content:
          '**Jan ist eine kostenlose Open-Source-Desktop-Chat-App, die Modelle lokal ausführt.** Sie wirkt wie ein Chat-Assistent und lädt Modelle für Sie herunter. Vollständige Rezension: [Jan-Review](/de/power-local-llm/jan-review).',
        items: [
          '**Was es ist:** eine Open-Source-Desktop-App (Lizenz auf Basis von Apache 2.0) mit einem macOS-Universal-Download.',
          '**Aktuelle Version:** v0.8.8, 28 Okt. 2026 ([Quelle](https://github.com/janhq/jan/releases)).',
          '**Mac-Voraussetzung:** laut README macOS 13.6 oder neuer, mit etwa 8 GB RAM für 3B-Modelle und 16 GB für 7B-Modelle. Die Werte gelten für den gesamten Mac einschließlich macOS: Ein 3B-Modell passt auf einen Mac mit 8–16 GB, ein 7B-Modell braucht 16 GB.',
          '**Am besten für:** Nutzer, die eine Open-Source-Alternative zu einem gehosteten Chat-Assistenten möchten.',
        ],
      },
      msty: {
        id: 'msty',
        title: 'Msty: Chat mit mehreren Modellen',
        content:
          '**Msty ist eine Chat-App, die im selben Fenster mit lokalen Modellen und Cloud-Anbietern spricht.** Sie hat eine kostenlose Stufe und kostenpflichtige Lizenzen. Vollständige Rezension: [Msty-Review](/de/power-local-llm/msty-review).',
        items: [
          '**Was es ist:** ein Desktop-Chat-Client von CloudStack, LLC; das Changelog steht auf [msty.ai](https://msty.ai). Er ist Freemium.',
          '**Aktuelle Version:** Msty Studio 3.0.3, 25 Dez. 2026 ([Quelle](https://msty.ai/changelog)).',
          '**Mac-Voraussetzung:** Die [Installationsanleitung](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade) bietet je einen Build für Apple Silicon und für Intel-Macs; eine Mindestversion von macOS nennt sie nicht.',
          '**Kosten:** Der Free-Tarif gilt für die private, nicht kommerzielle Nutzung ([Preise](https://msty.ai/pricing)); laut den [Nutzungsbedingungen](https://msty.ai/terms/) brauchen berufliche Tätigkeiten, die Einnahmen erzielen, eine kostenpflichtige Lizenz.',
          '**Am besten für:** Menschen, die eine Oberfläche für mehrere Anbieter und Modelle wünschen.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM: Chat mit Ihren Dokumenten',
        content:
          '**AnythingLLM ist die Wahl, wenn Sie Fragen zu Ihren eigenen Dateien stellen möchten.** Es bringt einen Vektorspeicher und Dokumenten-Chat mit. Vollständige Rezension: [AnythingLLM-Review](/de/power-local-llm/anythingllm-review).',
        items: [
          '**Was es ist:** eine App unter MIT-Lizenz mit Desktop- und Docker-Version; sie kann lokale Modelle oder Cloud-Anbieter nutzen.',
          '**Aktuelle Version:** v1.21.0, 11 Dez. 2026 ([Quelle](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          '**Mac-Voraussetzung:** Die Desktop-Version ab v1.21.0 benötigt macOS 13.3 oder neuer; es gibt getrennte Installer für Apple Silicon und Intel-Macs (offizielle macOS-Installationsseite).',
          '**Am besten für:** privates Dokumenten-Frage-Antwort auf einem Laptop.',
        ],
      },
      openwebui: {
        id: 'openwebui',
        title: 'Open WebUI: Chat-Oberfläche im Browser',
        content:
          '**Open WebUI bietet eine Web-Oberfläche im ChatGPT-Stil für lokale Modelle; die Webserver-Version führt selbst keine Modelle aus.** Kombinieren Sie sie mit Ollama oder nutzen Sie Open WebUI Desktop mit der optionalen llama.cpp-Engine.',
        items: [
          '**Was es ist:** eine selbst gehostete Web-App, installiert mit Docker oder pip. Seit v0.6.6 gilt eine angepasste BSD-3-Clause-Lizenz mit Branding-Klausel, die laut Projekt nicht von der OSI anerkannt ist ([Lizenzseite](https://docs.openwebui.com/license)); die Nutzung bleibt kostenlos.',
          '**Aktuelle Version:** v0.14.3, 18 Dez. 2026 ([Quelle](https://github.com/open-webui/open-webui/releases)).',
          '**Mac-Voraussetzung:** außer Docker oder Python keine; jeder Mac mit Browser kann es öffnen, die Modelle laufen im angebundenen Backend. Das Projekt veröffentlicht außerdem [Open WebUI Desktop](https://github.com/open-webui/desktop) (macOS 12 oder neuer, Apple Silicon und Intel), das Open WebUI für Sie installiert und ausführt. Desktop bietet außerdem eine optionale eingebaute llama.cpp-Engine ([Changelog](https://github.com/open-webui/desktop/blob/main/CHANGELOG.md)).',
          '**Am besten für:** eine Browser-Oberfläche für einen oder mehrere Nutzer auf Basis von Ollama.',
        ],
      },
      omlx: {
        id: 'omlx',
        title: 'oMLX: MLX-Inferenzserver für Apple Silicon',
        content:
          '**oMLX ist für alle, die Apples MLX-Framework hinter einem lokalen Server und einer Mac-App nutzen möchten.** Vollständige Rezension: [oMLX-Review](/de/power-local-llm/omlx-review). Hintergrund: [MLX vs. Ollama vs. llama.cpp auf dem Mac](/de/local-llms/mlx-vs-ollama-vs-llama-cpp-mac).',
        items: [
          '**Was es ist:** ein MLX-basierter Inferenzserver unter Apache-2.0 mit macOS-App, die ein kleines Kommandozeilen-Shim installiert.',
          '**Aktuelle Version:** v0.8.9, 23 Dez. 2026 ([Quelle](https://github.com/jundot/omlx/releases)).',
          '**Mac-Voraussetzung:** Apple Silicon (M1 bis M5) und macOS 15.0 oder neuer (Projekt-README).',
          '**Am besten für:** Apple-native Inferenz und lokale Coding-Agenten.',
        ],
      },
      chatbox: {
        id: 'chatbox',
        title: 'Chatbox: schlanker Client',
        content:
          '**Chatbox ist ein kleiner plattformübergreifender Chat-Client für lokale und Cloud-Modelle.** Vollständige Rezension: [Chatbox-Review](/de/local-llms/chatbox-review).',
        items: [
          '**Was es ist:** ein Desktop- und Web-Client; die Community Edition ist unter GPL-3.0 als Open Source veröffentlicht. Version 1.25.0 hat in der Desktop-App eine Einstellungsseite „Lokale Modelle“ ergänzt, die Ollama- und LM-Studio-Modelle erkennt.',
          '**Aktuelle Version:** v1.25.2, 25 Dez. 2026 ([Quelle](https://github.com/chatboxai/chatbox/releases)).',
          '**Mac-Voraussetzung:** macOS 11 (Big Sur) oder neuer auf Apple Silicon oder Intel (Projekt-README).',
          '**Bezahlte Tarife:** Der Hersteller verkauft außerdem gehostete Chatbox-AI-Tarife (Free, Lite, Pro und Pro+ auf der [Preisseite](https://chatboxai.app/en/pricing)). Die Seite sagt nicht, ob lokale Modelle oder eigene API-Schlüssel einen Tarif brauchen; die [Startseite](https://chatboxai.app) des Herstellers sagt, dass Sie einen eigenen API-Schlüssel nutzen oder Chatbox AI für gehostete Modelle abonnieren können und kostenlos starten können, erwähnt lokale Modelle aber nicht. Die Community Edition unter GPL-3.0 ist Open Source.',
          '**Am besten für:** einen schlanken Client, der sich mit einem Ollama- oder LM-Studio-Server verbindet.',
        ],
      },
      loci: {
        id: 'loci',
        title: 'Loci: Offline-Assistent mit Agenten-Schnittstelle für den Mac',
        content:
          '**Loci ist ein kostenloser Offline-KI-Assistent für iPhone, Android, Mac und Windows; die Mac-App kann lokale Modelle auch für Coding-Agenten bereitstellen.** Vollständige Rezension: [Loci-Review](/de/power-local-llm/loci-ai-review-offline-local-ai).',
        items: [
          '**Was es ist:** eine App von Loci AI, Inc., die Modelle auf dem Gerät ausführt und laut Hersteller kostenlos ist; die [Nutzungsbedingungen](https://askloci.ai/terms) räumen eine persönliche, beschränkte Lizenz ein und untersagen Kopieren, Verändern und Reverse Engineering. Laut Hersteller funktioniert der getippte Chat offline, sobald ein Modell heruntergeladen ist; Modell-Downloads und die optionale Websuche brauchen eine Verbindung. Auf dem Mac lädt sie offene Modelle herunter (die Website nennt Gemma, Qwen, Llama und Phi); ein Apple-Systemmodell ist nicht bestätigt. Sie ist im Mac App Store und als direkter Download auf [askloci.ai](https://askloci.ai) erhältlich.',
          '**Aktuelle Version:** Mac App Store v2.1.9, 25 Nov. 2026 ([Mac-Eintrag](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)); Direktdownload v2.3.6 (Homebrew-Cask, aktualisiert 24 Dez. 2026, [Quelle](https://github.com/askloci/homebrew-tap/blob/main/Casks/loci.rb)); iOS v1.3.45, 25 Nov. 2026 ([iOS-Eintrag](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)).',
          '**Mac-Voraussetzung:** macOS 26.2 oder neuer (Mac-App-Store-Eintrag). Laut der [Loci-Agentenseite](https://askloci.ai/agents) braucht die Schnittstelle zu Coding-Agenten Apple Silicon und 8 GB Arbeitsspeicher und ist nur im Direktdownload enthalten, nicht in der App-Store-Version. Die [Mac-Seite](https://askloci.ai/local-llm-mac/) von Loci sagt, der Direktdownload brauche Apple Silicon und unterstütze keine Intel-Macs, während die Agentenseite die App-Store-Version für Intel-Macs ohne Agent-API nennt; die Seiten des Herstellers widersprechen sich bei der Intel-Unterstützung.',
          '**Herstellerangabe, nicht getestet:** Michael Waldman, Founder & CEO von Loci AI, Inc., teilte PromptQuorum mit, dass Loci eine eigene Inferenz-Engine (auf bestimmten Modellen bis zu 7× schneller als llama.cpp), ein Agenten-Framework und Anbindungen an Messaging-Apps hat. Die eigene [Messaging-Seite](https://askloci.ai/chat/) von Loci (gelesen am 26 Dez. 2026) sagt, Loci komme bald zu iMessage, Discord, Slack, Telegram, WhatsApp und weiteren Diensten, und bietet eine Warteliste an; die Messaging-Anbindungen sind daher unbestätigt. PromptQuorum hat diese Angaben nicht getestet und auf dem Mac keine Geschwindigkeit gemessen.',
          '**Am besten für:** einen einfachen Offline-Assistenten, der auch auf dem Smartphone läuft, und Mac-Nutzer, die ausprobieren möchten, einen Coding-Agenten ein lokales Modell nutzen zu lassen.',
        ],
      },
      newerApps: {
        id: 'newer-apps',
        title: 'Neuere Apple-Silicon-Apps: Osaurus, MLX Studio, Nativ und Ekorbia',
        content:
          '**Vier neuere Apps führen Modelle auf Macs mit Apple Silicon aus: Osaurus, MLX Studio, Nativ und Ekorbia.** Zu jeder gibt es eine PromptQuorum-Rezension: [Osaurus-Review](/de/power-local-llm/osaurus-ai-review), [MLX-Studio-Review](/de/power-local-llm/mlx-studio-review), [Nativ-Review](/de/power-local-llm/nativ-review), [Ekorbia-Review](/de/power-local-llm/ekorbia-review). Die folgenden Angaben stammen von der Website oder dem Repository des jeweiligen Herstellers; PromptQuorum hat diese Apps nicht getestet.',
        columns: ['App', 'Kosten / Lizenz', 'Mac-Voraussetzung', 'Oberfläche', 'Am besten für'],
        rows: [
          { 'App': '[Osaurus](https://osaurus.ai)', 'Kosten / Lizenz': 'Kostenlos (MIT)', 'Mac-Voraussetzung': 'Apple Silicon, macOS 15.5+', 'Oberfläche': 'Mac-App', 'Am besten für': 'Lokale MLX-Modelle, optional Cloud' },
          { 'App': '[MLX Studio](https://mlx.studio)', 'Kosten / Lizenz': 'Kostenlos (Engine: Apache-2.0)', 'Mac-Voraussetzung': 'Apple Silicon (M1–M5), macOS 14.5+', 'Oberfläche': 'Mac-App, lokale API', 'Am besten für': 'MLX-Modelle mit lokaler API' },
          { 'App': '[Nativ](https://runnativ.ai)', 'Kosten / Lizenz': 'Kostenlos (MIT)', 'Mac-Voraussetzung': 'Apple Silicon, macOS 26+', 'Oberfläche': 'Mac-App', 'Am besten für': 'Offline-Chat mit lokalen MLX-Modellen' },
          { 'App': '[Ekorbia](https://ekorbia.com)', 'Kosten / Lizenz': 'Kostenlos (MIT)', 'Mac-Voraussetzung': 'Apple Silicon, macOS 12+', 'Oberfläche': 'Desktop-App', 'Am besten für': 'Kleine Modelle auf einem 8-GB-Mac' },
        ],
        note:
          'Aktuelle GitHub-Releases, gelesen am 26 Dez. 2026: Osaurus 1.0.25 (22 Dez. 2026), MLX Studio v1.6.105 (25 Dez. 2026), Nativ v1.1.0 (16 Dez. 2026), Ekorbia v0.9.0 (5 Dez. 2026). Die Mac-Voraussetzungen stammen aus der README oder der Website des jeweiligen Herstellers. Die Angabe Apache-2.0 bei MLX Studio ist die Lizenz der quelloffenen vMLX-Engine, laut [vMLX-Repository](https://github.com/jjang-ai/vmlx).',
      },
      memory: {
        id: 'memory',
        title: 'Wie viel Arbeitsspeicher braucht Ihr Mac?',
        content:
          '**Der einheitliche Arbeitsspeicher setzt die Grenze, egal welche App Sie wählen.** Die App ändert die Oberfläche, nicht den Speicherbedarf eines Modells.',
        items: [
          'Das README von Jan gibt eine Faustregel: etwa 8 GB RAM für 3B-Modelle, 16 GB für 7B-Modelle und 32 GB für 13B-Modelle. Die Werte gelten für den gesamten Mac einschließlich macOS: Ein 3B-Modell passt auf einen Mac mit 8–16 GB, ein 7B-Modell braucht 16 GB.',
          'Die Seite zu den LM-Studio-Systemanforderungen empfiehlt auf dem Mac 16 GB RAM oder mehr und nennt, dass ein Mac mit 8 GB mit kleineren Modellen funktionieren kann.',
          'Größere quantisierte Modelle brauchen mehr Speicher; prüfen Sie die Modellkarte vor dem Download und lassen Sie Speicher für macOS frei.',
          'Auch das Modellformat zählt: Auf Apple Silicon führt LM Studio sowohl GGUF-Modelle (llama.cpp) als auch MLX-Modelle aus. Prüfen Sie, in welchem Format ein Modell angeboten wird.',
          '**Sehen, was gerade Speicher belegt:** `ollama ps` listet geladene Ollama-Modelle; [LLM Radar](/de/power-local-llm/llm-radar-review), ein von uns nicht selbst getesteter Menüleisten-Monitor, zeigt laut Anbieter geladene Modelle mehrerer Apps.',
          'Hardware-Empfehlungen nach Mac-Modell finden Sie unter [Bester Mac für lokale KI](/de/power-local-llm/best-mac-for-local-ai-2026) und [Beste Ollama-Modelle für Apple Silicon](/de/local-llms/best-models-apple-silicon).',
        ],
      },
      macAppsByJob: {
        id: 'mac-apps-by-job',
        title: 'Mac-Apps nach Aufgabe',
        content:
          '**Für eine bestimmte Aufgabe öffnen Sie die passende Mac-Liste.** Jede Liste unten behandelt eine Aufgabe auf dem Mac, von Diktat und Übersetzung bis zu Coding-Agenten und Bilderzeugung.',
        items: [
          '[Beste lokale Apps zum Chatten mit Dokumenten für den Mac: 8 Empfehlungen, um eigene Dateien auf dem Mac zu befragen](/de/power-local-llm/best-local-chat-with-documents-apps-for-mac)',
          '[Beste lokale RAG-Frameworks für den Mac: 8 Empfehlungen zum Installieren und Aufbauen](/de/power-local-llm/best-local-rag-frameworks-for-mac)',
          '[Beste lokale KI-Code-Assistenten für den Mac: 8 Empfehlungen für VS Code, JetBrains, Zed und mehr](/de/power-local-llm/best-local-ai-code-assistants-for-mac)',
          '[Beste lokale Coding-Agents fürs Terminal auf dem Mac: 8 Empfehlungen für die Kommandozeile unter macOS](/de/power-local-llm/best-local-terminal-coding-agents-for-mac)',
          '[Beste lokale KI-Agenten für den Mac: 8 Empfehlungen für mehrstufige Aufgaben auf Ihrem Mac](/de/power-local-llm/best-local-ai-agents-for-mac)',
          '[Beste lokale KI-Agenten für den Mac: 8 Empfehlungen, die in Mac-Apps sehen, klicken und tippen](/de/power-local-llm/best-local-computer-use-agents-for-mac)',
          '[Beste lokale KI-Assistenten für den Mac: 8 Empfehlungen für Apple Silicon und Apple-Apps](/de/power-local-llm/best-local-ai-personal-assistants-for-mac)',
          '[Beste lokale KI-Notiz-Apps für den Mac: 8 Empfehlungen für Notizen, Vaults und Tagebücher](/de/power-local-llm/best-local-ai-notes-apps-for-mac)',
          '[Beste lokale KI-Schreib-Apps für den Mac: 8 Empfehlungen für Autovervollständigung und E-Mails](/de/power-local-llm/best-local-ai-writing-apps-for-mac)',
          '[Beste lokale KI-Suchapps für den Mac: 8 Empfehlungen zum Finden von Dateien, Notizen und Mails auf dem Mac](/de/power-local-llm/best-local-ai-search-apps-for-mac)',
          '[Beste lokale KI-Workflow-Builder für den Mac: 8 Empfehlungen zum Automatisieren auf Ihrem Mac](/de/power-local-llm/best-local-ai-workflow-builders-for-mac)',
          '[Beste lokale KI-Apps für Meeting-Notizen auf dem Mac: 8 Empfehlungen für Gespräche und Zusammenfassungen](/de/power-local-llm/best-local-ai-meeting-notes-apps-for-mac)',
          '[Beste Offline-Diktier-Apps für den Mac: 8 Empfehlungen zum Tippen per Sprache in jeder Mac-App](/de/power-local-llm/best-offline-dictation-apps-for-mac)',
          '[Beste Offline-Speech-to-Text-Apps für den Mac: 8 Empfehlungen für Dateien, Untertitel und Live-Untertitel](/de/power-local-llm/best-offline-speech-to-text-apps-for-mac)',
          '[Die beste lokale TTS-Engine für Mac (2026): Was wirklich Apple Silicon nutzt](/de/power-local-llm/best-local-tts-mac)',
          '[Beste lokale Voice-Cloning-Apps für den Mac: 8 Empfehlungen zum Klonen einer Stimme auf dem eigenen Mac](/de/power-local-llm/best-local-voice-cloning-apps-for-mac)',
          '[Beste lokale Untertitel- und Dubbing-Apps für den Mac: 8 Empfehlungen für Apple Silicon und Intel](/de/power-local-llm/best-local-subtitle-dubbing-apps-for-mac)',
          '[Beste Offline-Übersetzungs-Apps für den Mac: 8 Empfehlungen für jede App, Safari und Bücher](/de/power-local-llm/best-offline-translation-apps-for-mac)',
          '[Beste lokale OCR-Apps für den Mac: 8 Empfehlungen für Screenshots, Scans und PDFs](/de/power-local-llm/best-local-ocr-apps-for-mac)',
          '[Beste lokale KI-Bildgenerator-Apps für den Mac: 8 Empfehlungen nach Chip und macOS-Version](/de/power-local-llm/best-local-image-generation-apps-for-mac)',
          '[Beste lokale KI-Apps für Fotobearbeitung und Hochskalieren auf dem Mac: 8 Empfehlungen nach Chip und macOS-Version](/de/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac)',
          '[Beste lokale Fotoverwaltung für den Mac: 8 Empfehlungen zum Suchen und Ordnen von Fotos](/de/power-local-llm/best-local-ai-photo-libraries-for-mac)',
          '[Beste lokale KI-Videoschnitt-Apps für den Mac: 8 Empfehlungen für Untertitel, Clips und Hochskalierung](/de/power-local-llm/best-local-ai-video-editing-apps-for-mac)',
          '[Beste lokale KI-Musik- und Audio-Apps für den Mac: 8 Empfehlungen für Songs, Stems und Plug-ins](/de/power-local-llm/best-local-ai-music-audio-apps-for-mac)',
          '[Beste lokale LLM-Inferenz-Engines für den Mac: 8 Empfehlungen für Apple Silicon](/de/power-local-llm/best-local-inference-engines-for-mac)',
          '[Beste lokale MCP-Server für den Mac: 8 Empfehlungen für Mail, Notizen, Code und Mac-Apps](/de/power-local-llm/best-local-mcp-servers-for-mac)',
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'Alle Mac-Apps im Verzeichnis',
        content: 'Diese Tabelle listet jede Mac-App mit einer PromptQuorum-Rezension, nach Kategorie gruppiert. Sie füllt sich aus dem Verzeichnis, neu rezensierte Apps erscheinen also ohne manuelle Änderung. Ein Klick auf den Namen öffnet die Rezension.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**LM Studio oder oMLX auf einem Intel-Mac installieren.** Beide setzen Apple Silicon voraus. Nutzen Sie stattdessen Ollama (auf Intel nur CPU) oder AnythingLLM.',
          '**Erwarten, dass der Open-WebUI-Webserver Modelle ausführt.** Er ist nur die Oberfläche; installieren Sie zuerst Ollama oder ein anderes Backend, oder aktivieren Sie die llama.cpp-Engine in Open WebUI Desktop.',
          '**Annehmen, dass jede Chat-App vollständig lokal arbeitet.** Jan, Msty, Chatbox, Open WebUI und AnythingLLM können sich auch mit Cloud-Anbietern verbinden, und Ollama bietet optionale Cloud-Modelle; prüfen Sie die Modell- oder Anbieter-Einstellung, bevor Sie private Texte senden.',
          '**Ein Modell laden, das größer ist als Ihr Arbeitsspeicher.** Die App installiert es zwar, aber die Antworten werden langsam oder schlagen fehl. Beginnen Sie klein und steigern Sie sich.',
          '**Fünf Apps mit getrennten Modellordnern installieren.** Jede App kann eine eigene Kopie desselben Modells speichern; wählen Sie ein bis zwei Apps, um Speicherplatz zu sparen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (aktuelle Version 0.4.32, 19 Dez. 2026; [Release Notes](https://lmstudio.ai/changelog/lmstudio)).',
          'Ollama — [ollama.com](https://ollama.com) (aktuelle Version v0.40.26, 24 Dez. 2026; [Release Notes](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (aktuelle Version v0.8.8, 28 Okt. 2026; [Release Notes](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (aktuelle Version Msty Studio 3.0.3, 25 Dez. 2026; [Release Notes](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (aktuelle Version v1.21.0, 11 Dez. 2026; [Release Notes](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (aktuelle Version v0.14.3, 18 Dez. 2026; [Release Notes](https://github.com/open-webui/open-webui/releases); [Lizenzseite](https://docs.openwebui.com/license)).',
          'oMLX — [omlx.ai](https://omlx.ai) (aktuelle Version v0.8.9, 23 Dez. 2026; [Release Notes](https://github.com/jundot/omlx/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (aktuelle Version v1.25.2, 25 Dez. 2026; [Release Notes](https://github.com/chatboxai/chatbox/releases)).',
          'Loci — [askloci.ai](https://askloci.ai) (Mac App Store v2.1.9, 25 Nov. 2026, macOS 26.2+: [Mac-Eintrag](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318); iOS v1.3.45, 25 Nov. 2026: [iOS-Eintrag](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748); Schnittstelle für Coding-Agenten: [Agentenseite](https://askloci.ai/agents); Intel-Unterstützung: [Mac-Seite](https://askloci.ai/local-llm-mac/); Messaging: [Messaging-Seite](https://askloci.ai/chat/); Lizenz: [Nutzungsbedingungen](https://askloci.ai/terms)).',
          'Systemanforderungen von LM Studio — [lmstudio.ai/docs/app/system-requirements](https://lmstudio.ai/docs/app/system-requirements) (Apple Silicon, macOS 14).',
          'Ollama-macOS-Dokumentation — [github.com/ollama/ollama](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) (macOS 14+, M-Chip oder x86 nur CPU) und die [Homebrew-Formel](https://formulae.brew.sh/formula/ollama).',
          'Jan-README — [github.com/janhq/jan](https://github.com/janhq/jan) (macOS 13.6+, RAM-Richtwerte).',
          'oMLX-README — [github.com/jundot/omlx](https://github.com/jundot/omlx) (macOS 15+, Apple Silicon, Apache-2.0).',
          'AnythingLLM-macOS-Installation — [docs.anythingllm.com](https://docs.anythingllm.com/installation-desktop/macos) (macOS 13.3+ für die Desktop-Version ab v1.21.0; Installer für Apple Silicon und Intel).',
          'Chatbox-README — [github.com/chatboxai/chatbox](https://github.com/chatboxai/chatbox) (macOS 11+, Apple Silicon und Intel).',
          'Netzwerkzugriff — [Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), [LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network), [PocketPal-AI-README](https://github.com/a-ghorbani/PocketPal-AI).',
          'Neuere Apple-Silicon-Apps — Osaurus ([osaurus.ai](https://osaurus.ai); [Releases](https://github.com/osaurus-ai/osaurus/releases)), MLX Studio ([mlx.studio](https://mlx.studio); [Releases](https://github.com/jjang-ai/vmlx/releases)), Nativ ([runnativ.ai](https://runnativ.ai); [Releases](https://github.com/Neywa-Labs/nativ/releases)), Ekorbia ([ekorbia.com](https://ekorbia.com); [Releases](https://github.com/ekorbia/ekorbia-desktop/releases)); Versionsdaten gelesen am 26 Dez. 2026.',
          'Ollama-Engine und Einstellungen — [Release Notes v0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0) (MLX auf Apple Silicon), [Dokumentation zur Kontextlänge](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), [FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) (Cloud-Funktionen abschalten).',
          'Preis- und Installationsseiten — [LM Studio: kostenlos für die Arbeit](https://lmstudio.ai/blog/free-for-work), [Msty-Preise](https://msty.ai/pricing), [Msty-Nutzungsbedingungen](https://msty.ai/terms/), [Msty-Installationsanleitung](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade), [Chatbox-Preise](https://chatboxai.app/en/pricing).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist die beste lokale KI-App für den Mac?',
            a: 'LM Studio ist die einfachste erste App (kostenlos, Apple Silicon, macOS 14+). Ollama ist die Wahl für Terminal-Nutzer und Entwickler. Jan ist eine gute Open-Source-Chat-App. Die beste Wahl hängt davon ab, ob Sie ein Fenster, eine Kommandozeile oder eine Browser-Oberfläche möchten.',
          },
          {
            q: 'Was sind die besten LM-Studio-Alternativen auf dem Mac?',
            a: 'Ollama (Kommandozeile und API), Jan (Open-Source-Chat-App), Msty (Chat mit mehreren Modellen), AnythingLLM (Dokumenten-Chat) und Chatbox (schlanker Client). Open WebUI ist eine Browser-Oberfläche, die zu Ollama passt, und kein direkter Ersatz.',
          },
          {
            q: 'Kann ich Ollama mit Homebrew installieren?',
            a: 'Ja. Homebrew hat eine ollama-Formel, daher funktioniert `brew install ollama`. Sie können auch das offizielle Disk-Image mounten und Ollama in den Programme-Ordner ziehen.',
          },
          {
            q: 'Laufen diese Apps auf Intel-Macs?',
            a: 'Einige. LM Studio und oMLX setzen Apple Silicon voraus, ebenso die vier neueren Apps (Osaurus, MLX Studio, Nativ und Ekorbia). Ollama läuft auf Intel-Macs nur auf der CPU, und AnythingLLM bietet einen Intel-Installer. Die Mac-Seite von Loci sagt, der Direktdownload unterstütze keine Intel-Macs, während die Agentenseite die App-Store-Version für Intel-Macs nennt; prüfen Sie zuerst den Mac-App-Store-Eintrag. Open WebUI läuft im Browser, aber das angebundene Backend muss irgendwo laufen.',
          },
          {
            q: 'Sind diese Apps kostenlos?',
            a: 'LM Studio, Ollama, Jan, AnythingLLM, Open WebUI, oMLX und Chatbox sind kostenlos herunterladbar; Msty hat eine kostenlose Stufe und kostenpflichtige Optionen. Die Lizenzen unterscheiden sich: Ollama und AnythingLLM sind MIT, oMLX ist Apache-2.0, die Chatbox Community Edition ist GPL-3.0, LM Studio ist Closed Source, Msty hat eigene Lizenzbedingungen.',
          },
          {
            q: 'Welche App eignet sich für den Chat mit eigenen Dokumenten?',
            a: 'AnythingLLM ist dafür gebaut: ein Dokumenten-Chat mit mitgeliefertem Vektorspeicher. Auch Open WebUI unterstützt Dokumenten-Chat, sobald es mit einem Backend wie Ollama verbunden ist.',
          },
          {
            q: 'Brauche ich Open WebUI, wenn ich schon Ollama nutze?',
            a: 'Nein. Ollama funktioniert im Terminal und mit der eigenen Desktop-App. Open WebUI ergänzt Ollama um eine Browser-Oberfläche, mehrere Nutzer und weitere Funktionen.',
          },
          {
            q: 'Funktioniert ein lokales LLM auf dem Mac offline?',
            a: 'Ja, für die bereits heruntergeladenen Modelle. LM Studio, Ollama, Jan, oMLX, AnythingLLM (eingebaute Engine), Open WebUI Desktop (optionale llama.cpp-Engine) und Msty (lokale Inferenz-Engines, laut Preisseite) können Modelle auf Ihrem Mac ausführen. Cloud-Modelle, Cloud-Anbieter und Websuche brauchen eine Internetverbindung.',
          },
          {
            q: 'Wie viel RAM brauche ich?',
            a: 'Das hängt vom Modell ab, nicht von der App. Das README von Jan nennt etwa 8 GB RAM für 3B-Modelle und 16 GB für 7B-Modelle. Die Werte gelten für den gesamten Mac einschließlich macOS: Ein 3B-Modell passt auf einen Mac mit 8–16 GB, ein 7B-Modell braucht 16 GB. Größere Modelle brauchen mehr; prüfen Sie die jeweilige Modellkarte.',
          },
          {
            q: 'Kann ich Llama oder andere LLMs lokal auf dem MacBook Pro laufen lassen?',
            a: 'Ja, wenn das Modell in Ihren Unified Memory passt. LM Studio benötigt Apple Silicon und macOS 14 oder neuer; Ollama benötigt macOS 14 oder neuer und läuft auch auf Intel-Macs, dort nur auf der CPU. Beginnen Sie mit einem kleinen Modell.',
          },
          {
            q: 'Welche Ollama-Alternativen gibt es für den Mac?',
            a: 'LM Studio, wenn Sie eine grafische App möchten, Jan für eine Open-Source-Chat-App und oMLX für einen MLX-Server auf Apple Silicon mit macOS 15 oder neuer. Der Open-WebUI-Webserver allein ist keine Alternative, weil er ein Modell-Backend braucht; Open WebUI Desktop kann Modelle mit der optionalen llama.cpp-Engine ausführen.',
          },
          {
            q: 'Welche App ist ein schlanker Runner für lokale LLMs auf dem Mac?',
            a: 'Wenn Sie kein Chatfenster brauchen, starten Sie Ollama im Terminal. Chatbox ist ein kleiner Chat-Client, der sich mit einem Ollama- oder LM-Studio-Server verbindet, also selbst kein Runner. PromptQuorum hat den Speicherbedarf dieser Apps nicht gemessen.',
          },
          {
            q: 'Kann eine Smartphone-App die Modelle auf meinem Mac nutzen?',
            a: 'Ollama und LM Studio können ihre API für andere Geräte im lokalen Netzwerk bereitstellen, wenn Sie das aktivieren; Ollama ist standardmäßig nur auf dem Mac selbst erreichbar. PocketPal AI nennt eine Option für Remote-Server. PromptQuorum hat diese Kombination nicht getestet. Nutzen Sie sie nur in einem vertrauenswürdigen Netzwerk.',
          },
          {
            q: 'Welches ist das beste lokale LLM für den Mac?',
            a: 'Das hängt vom Arbeitsspeicher ab, nicht von der App. Als Richtwert nennt die Jan-README etwa 8 GB RAM für 3B-Modelle, 16 GB für 7B-Modelle und 32 GB für 13B-Modelle. Installieren Sie zuerst LM Studio oder Ollama und wählen Sie dann ein passendes Modell; der Leitfaden „Beste Ollama-Modelle für Apple Silicon“ listet Modelle nach Speichergröße.',
          },
          {
            q: 'Wie führt man am besten ein lokales LLM auf dem Mac aus?',
            a: 'Für die meisten passt LM Studio: App installieren, darin ein kleines Modell herunterladen und losschreiben. Wer das Terminal bevorzugt, installiert Ollama mit `brew install ollama` oder über das Disk-Image und startet ein Modell mit `ollama run` und einem Modellnamen. LM Studio braucht Apple Silicon; Ollama läuft auch auf Intel-Macs, dort nur auf der CPU.',
          },
          {
            q: 'Nutzt Ollama auf dem Mac MLX?',
            a: 'Auf Apple Silicon ja, für unterstützte Modelle. Laut den Release Notes zu Ollama v0.40.0 (25 Sep. 2026) laufen Modellarchitekturen, die die MLX-Runtime unterstützt, automatisch auf MLX. PromptQuorum hat den Geschwindigkeitsunterschied nicht gemessen. Intel-Macs führen Ollama nur auf der CPU aus.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Bester Mac für lokale KI](/de/power-local-llm/best-mac-for-local-ai-2026) — welcher Mac sich für lokale Modelle eignet.',
          '[Ollama auf dem Mac: Einrichtung für Apple Silicon](/de/local-llms/ollama-on-mac-apple-silicon-setup-2026) — Installation und erstes Modell.',
          '[MLX vs. Ollama vs. llama.cpp auf dem Mac](/de/local-llms/mlx-vs-ollama-vs-llama-cpp-mac) — Vergleich der Engines.',
          '[Beste Ollama-Modelle für Apple Silicon](/de/local-llms/best-models-apple-silicon) — Modelle nach Speichergröße.',
          '[LM Studio vs. Jan vs. GPT4All](/de/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — Vergleich der Desktop-Apps.',
          '[Beste lokale LLM-Frontends](/de/local-llms/best-local-llm-frontends) — Chat-Oberflächen im Browser und Desktop für Ollama.',
          '[Beste lokale LLM-Apps für das iPhone](/de/power-local-llm/best-local-llm-apps-iphone) — das Gegenstück für das iPhone.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — jede lokale LLM-App, filterbar nach Mac.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Mac ローカルLLMおすすめアプリ2026年版：LM Studio、Ollamaと代替アプリを比較',
    seoTitle: 'Mac ローカルLLMおすすめ2026：LM Studio他',
    intro:
      'このガイドでは、2026年にMacでLLMを動かすための8つのアプリ（LM Studio、Ollama、Jan、Msty、AnythingLLM、Open WebUI、oMLX、Chatbox）を比較します。費用、ライセンス、Mac側の要件、それぞれの得意分野を取り上げ、最新リリースは各公式ソースで確認しました。選定は各開発元のドキュメントに基づいており、PromptQuorumはこのページのためにこれらのアプリを実行していません。',
    metaDescription:
      'Mac向けローカルLLMアプリのおすすめを比較：LM Studio、Ollama、Jan、Msty、AnythingLLMほか。費用、ライセンス、macOS要件、おすすめの用途を整理します。',
    heroImage: '/images/best-local-llm-apps-mac-hero-ja.webp',
    twitterDescription:
      '2026年のMac向けローカルLLMアプリ：LM Studio（最も簡単なGUI）、Ollama（CLIとAPI）、Jan、Msty、AnythingLLM（文書）、Open WebUI、oMLX（MLX）、Chatbox。',
    audience:
      '自分のMacでAIモデルを動かしたい方。最初のアプリを選ぶ初心者から、ローカルAPIが必要な開発者まで。',
    readTime: '9分で読める',
    educationalLevel: 'Beginner',
    primaryTerm: 'Mac向けローカルLLMアプリ',
    targetKeywords: [
      'mac ローカルllm アプリ',
      'mac ローカルai おすすめ',
      'lm studio 代替 mac',
      'ollama mac',
      'mac llm 動かす',
      'homebrew llm',
      'ローカルllm ツール mac',
      'mac llm gui',
      'mac ローカルllm おすすめ',
      'mac llm おすすめ',
      'ollama 代替 mac',
    ],
    leadAnswerBlock:
      '**ほとんどのMacユーザーには、LM Studio（無料のGUIアプリ、Apple Silicon、macOS 14以降）に小さなモデルを入れる方法がおすすめです。コマンドラインとローカルAPIが欲しいならOllama、オープンソースのチャットアプリならJanを選びましょう。** AnythingLLM、Open WebUI、Msty、oMLX、Chatboxは、文書、ブラウザ、複数モデル、MLX推論、軽量クライアントの用途をカバーします。',
    quickAnswerTop: {
      ja: {
        question: '2026年にMacで使うべき最適なローカルLLMアプリは？',
        answer:
          '最も簡単なのはLM Studioです。無料のGUIアプリで、Apple Silicon搭載MacとmacOS 14以降が必要で、モデルブラウザを内蔵しています。ターミナルを使う方や開発者にはOllama（MIT、macOS 14以降、Homebrewで1行インストール）が向いています。Janは無料のオープンソースのチャットアプリです。残り5本は、文書（AnythingLLM）、ブラウザUI（Open WebUI）、複数モデルのチャット（Msty）、Apple MLXの推論（oMLX）、軽量クライアント（Chatbox）を担います。',
        bullets: [
          'LM Studio — 無料のGUIアプリ、Apple Silicon専用、macOS 14以降。最初のインストールに最適。',
          'Ollama — MIT、macOS 14以降、Apple MシリーズのGPUに対応（Intel MacはCPUのみ）。CLI、ローカルAPI、デスクトップアプリ。',
          'Jan — 無料のオープンソースのデスクトップチャットアプリ。モデルをMac上で実行。',
          'AnythingLLM — MIT、Apple Silicon版とIntel版のデスクトップインストーラー。自分の文書とチャット。',
          'Open WebUI — OllamaなどのバックエンドにつながるブラウザのチャットUI。Dockerまたはpipでインストール。',
          'oMLX — Apache-2.0、Apple Silicon専用、macOS 15以降。MLXベースの推論サーバーとMacアプリ。',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: '最初にインストールすべきMacアプリは？', anchor: '#which-app' },
      { label: 'Macアプリ比較表', anchor: '#comparison-table' },
      { label: 'LM Studio：最も簡単なGUIアプリ', anchor: '#lmstudio' },
      { label: 'Ollama：コマンドライン、API、デスクトップアプリ', anchor: '#ollama' },
      { label: 'Jan：オープンソースのチャットアプリ', anchor: '#jan' },
      { label: 'Msty：複数モデルのチャット', anchor: '#msty' },
      { label: 'AnythingLLM：自分の文書とチャット', anchor: '#anythingllm' },
      { label: 'Open WebUI：ブラウザのチャットUI', anchor: '#openwebui' },
      { label: 'oMLX：Apple Silicon向けMLX推論サーバー', anchor: '#omlx' },
      { label: 'Chatbox：軽量クライアント', anchor: '#chatbox' },
      { label: 'Loci：Mac向けエージェント連携を備えたオフラインアシスタント', anchor: '#loci' },
      { label: 'Apple Silicon向けの新しめのアプリ：Osaurus、MLX Studio、Nativ、Ekorbia', anchor: '#newer-apps' },
      { label: 'Macのメモリはどれだけ必要？', anchor: '#memory' },
      { label: '用途別のMacアプリ', anchor: '#mac-apps-by-job' },
      { label: 'ディレクトリ内の全Macアプリ', anchor: '#all-apps' },
      { label: 'よくある間違い', anchor: '#common-mistakes' },
      { label: '参考資料', anchor: '#sources' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MacではLM Studioが最も始めやすい選択肢です。** モデルブラウザ付きの無料GUIアプリで、Apple Silicon搭載MacとmacOS 14以降が必要です（LM Studioのドキュメント）。',
          '**Ollamaはターミナル利用者と開発者に向いています。** MITライセンス、macOS 14以降、Apple MシリーズのGPUで動作し（IntelはCPUのみ）、ディスクイメージまたは`brew install ollama`で導入できます。',
          '**Janはオープンソースのチャットアプリです。** モデルをローカルで実行する無料のデスクトップアプリで、READMEではmacOS 13.6以降とされています。',
          '**AnythingLLMは自分の文書向けです。** MITライセンスで、Apple SiliconとIntel Mac向けのデスクトップインストーラーがあり、文書チャットを内蔵しています。',
          '**Open WebUIは何よりブラウザのUIです。** Webサーバー版（Dockerまたはpip）はOllamaなどのバックエンドにつなぎます。別アプリのOpen WebUI Desktopは、任意で内蔵llama.cppエンジンを使ってモデルを実行することもできます。',
          '**MstyとChatboxは複数プロバイダー対応のチャットクライアントです。** どちらもローカルモデルとクラウドを使えるため、プライバシーが重要ならプロバイダー設定を確認してください。',
          '**oMLXはApple Silicon上でMLXベースの推論を行いたい方向けです。** Apache-2.0のサーバーとMacアプリで、macOS 15以降が必要です。',
          '**モデルサイズを決めるのはアプリではなくメモリです。** JanのREADMEでは3Bモデルに約8 GB、7Bモデルに16 GBのRAMが目安とされており、この一覧のどのアプリでも同じ制約があります。これらはmacOSを含むMac全体のメモリ量です。3Bモデルは8〜16 GBのMacに収まり、7Bモデルには16 GBが必要です。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**比較したアプリ：** LM Studio、Ollama、Jan、Msty、AnythingLLM、Open WebUI、oMLX、Chatbox。これとは別に、Lociと新しめのApple Siliconアプリ4本（Osaurus、MLX Studio、Nativ、Ekorbia）も掲載。',
          '**最新の上流リリース：** LM Studio 0.4.32（2026年12月19日）・Ollama v0.40.26（2026年12月24日）・Jan v0.8.8（2026年10月28日）・Open WebUI v0.14.3（2026年12月18日）・oMLX v0.8.9（2026年12月23日）・AnythingLLM v1.21.0（2026年12月11日）・Msty Studio 3.0.3（2026年12月25日）・Chatbox v1.25.2（2026年12月25日）。',
          '**Apple Silicon専用：** LM StudioとoMLX、さらに4つの新しいアプリ（Osaurus、MLX Studio、Nativ、Ekorbia。各開発元のサイトによる）。Intel MacではOllama（CPUのみ）とAnythingLLMが動作します。',
          '**モデルをMac上で実行：** LM Studio、Ollama、Jan、oMLX、AnythingLLM（内蔵エンジン）、Open WebUI Desktop（任意のllama.cppエンジン）、Msty（ローカル推論エンジン。[料金ページ](https://msty.ai/pricing)による）。**クラウドのモデルやプロバイダーも利用可能：** Jan、Ollama（任意のクラウドモデル）、Msty、Chatbox、Open WebUI、AnythingLLM。',
          '**ベンチマークなし：** PromptQuorumはこれらのアプリのMac上のトークン毎秒を測定していません。このガイドは公式ソースの事実を比較しています。',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '最初にインストールすべきMacアプリは？',
        content:
          '**ウィンドウとモデルブラウザがあり、ターミナルを使いたくないならLM Studio。コマンドラインに慣れている、または他のツール向けにローカルAPIが欲しいならOllamaから始めましょう。** どちらも無料で、モデルはMac上で動きます。同じモデルの上にブラウザUIや文書チャットを足したくなったら、後からOpen WebUIやAnythingLLMを追加できます。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '2026年のほとんどのMacユーザーには、LM Studio（無料、Apple Silicon、macOS 14以降）に小さなモデルを入れる方法がおすすめで、ターミナル派やローカルAPIが必要ならOllamaが向いています。',
          },
          {
            type: 'plain-terms',
            text: 'LM Studioはボタンで操作する普通のMacアプリです。Ollamaはターミナルや他のアプリから操作するバックグラウンドサービスです。自分の作業スタイルに合う方を選べばよく、両方入れても構いません。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Macアプリ比較表',
        content:
          '**主な8つのアプリは3点で異なります。操作方法（ウィンドウ、ターミナル、ブラウザ）、クラウドモデルに接続できるか、対応するMacです。** Lociは新たに加えたアプリとして最後に掲載しています。エージェントや速度に関する記述は開発元の主張であり、PromptQuorumは検証していません。',
        columns: ['アプリ', '費用・ライセンス', 'Macの要件', 'インターフェース', '向いている用途'],
        rows: [
          { 'アプリ': '[LM Studio](https://lmstudio.ai)', '費用・ライセンス': '無料（クローズドソース）', 'Macの要件': 'Apple Silicon、macOS 14以降', 'インターフェース': 'デスクトップアプリ', '向いている用途': '最初のインストール' },
          { 'アプリ': '[Ollama](https://ollama.com)', '費用・ライセンス': '無料（MIT）', 'Macの要件': 'macOS 14以降、IntelはCPUのみ', 'インターフェース': 'CLI、API、アプリ', '向いている用途': '開発者、ローカルAPI' },
          { 'アプリ': '[Jan](https://jan.ai)', '費用・ライセンス': '無料（オープンソース）', 'Macの要件': 'macOS 13.6以降（README）', 'インターフェース': 'デスクトップアプリ', '向いている用途': 'オープンソースのチャット' },
          { 'アプリ': '[Msty](https://msty.ai)', '費用・ライセンス': 'フリーミアム（有料ライセンスあり）', 'Macの要件': 'Apple Silicon版・Intel版（最低macOS未記載）', 'インターフェース': 'デスクトップアプリ', '向いている用途': '複数モデルのチャット' },
          { 'アプリ': '[AnythingLLM](https://anythingllm.com)', '費用・ライセンス': '無料（MIT）', 'Macの要件': 'macOS 13.3以降、Apple SiliconまたはIntel', 'インターフェース': 'デスクトップ、Web', '向いている用途': '文書とのチャット' },
          { 'アプリ': '[Open WebUI](https://openwebui.com)', '費用・ライセンス': '無料（BSD系の独自）', 'Macの要件': 'ブラウザなら全Mac', 'インターフェース': 'ブラウザ（Docker/pip）', '向いている用途': 'ブラウザのチャットUI' },
          { 'アプリ': '[oMLX](https://omlx.ai)', '費用・ライセンス': '無料（Apache-2.0）', 'Macの要件': 'Apple Silicon、macOS 15以降', 'インターフェース': 'Macアプリ、サーバー', '向いている用途': 'MLX推論' },
          { 'アプリ': '[Chatbox](https://chatboxai.app)', '費用・ライセンス': '無料（GPL-3.0）', 'Macの要件': 'macOS 11以降、Apple SiliconまたはIntel', 'インターフェース': 'デスクトップ、Web', '向いている用途': '軽量クライアント' },
          { 'アプリ': '[Loci](https://askloci.ai)', '費用・ライセンス': '無料（プロプライエタリ）', 'Macの要件': 'macOS 26.2以降', 'インターフェース': 'デスクトップ、MCP/API', '向いている用途': 'オフラインアシスタント' },
        ],
        note:
          'Macの要件は各プロジェクト自身のドキュメントによります。公開されていない場合は推測せず、その旨を表に記しています。',
      },
      lmstudio: {
        id: 'lmstudio',
        title: 'LM Studio：最も簡単なGUIアプリ',
        content:
          '**LM Studioは、普通のアプリウィンドウでMac上のモデルを動かしたい方に向いた選択肢です。** モデルブラウザ、チャット画面、ローカルサーバーモードを備えています。詳細レビュー：[LM Studioレビュー](/ja/power-local-llm/lm-studio-review)。',
        items: [
          '**概要：** ローカルモデル向けの無料GUIアプリです。LM Studioのサイトはランタイムを「MLXとllama.cppを内部で使用」と説明しています。クローズドソースで、個人・業務ともに無料です。',
          '**最新リリース：** 0.4.32、2026年12月19日（[出典](https://lmstudio.ai/changelog/lmstudio)）。',
          '**Macの要件：** LM Studioのシステム要件ページによると、Apple Silicon搭載Mac（ドキュメントの記載はM1〜M4）とmacOS 14以降が必要です。Intel Macは非対応です。',
          '**向いている用途：** ターミナルなしで探して、ダウンロードして、チャットしたい初めての方。',
        ],
      },
      ollama: {
        id: 'ollama',
        title: 'Ollama：コマンドライン、API、デスクトップアプリ',
        content:
          '**Ollamaは、ターミナル利用者と、ローカルのモデルAPIが必要な用途に向いています。** コマンドライン、HTTP API、デスクトップアプリを備えたバックグラウンドサービスとして動作します。詳細レビュー：[Ollamaレビュー](/ja/power-local-llm/ollama-review)。導入ガイド：[MacでのOllama](/ja/local-llms/ollama-on-mac-apple-silicon-setup-2026)。',
        items: [
          '**概要：** MITライセンスのランタイムです。ディスクイメージをマウントするか、Homebrew（`brew install ollama`、Homebrewにformulaがあります）で導入します。',
          '**最新リリース：** v0.40.26、2026年12月24日（[出典](https://github.com/ollama/ollama/releases)）。',
          '**Macの要件：** macOS Sonoma（14）以降。Apple Mシリーズ搭載機はCPUとGPUに対応し、Intel MacはCPUのみで動作します（OllamaのmacOSドキュメント）。',
          '**エンジン：** Ollama v0.40.0のリリースノート（2026年9月25日）によると、Apple Siliconでは、MLXランタイムが対応するモデルアーキテクチャは自動的にMLXで動作します（[リリースノート](https://github.com/ollama/ollama/releases/tag/v0.40.0)）。',
          '**コンテキスト長：** Ollamaのドキュメントでは、既定のコンテキスト長を利用可能なVRAMで決めており、24 GiB未満では4kトークンです。長いプロンプトが切れる場合は[コンテキスト長のドキュメント](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx)を参照してください。',
          '**クラウドモデル：** Ollamaはクラウドモデルも実行できます。すべてをMac上に留めるには、`OLLAMA_NO_CLOUD=1`または`~/.ollama/server.json`の`disable_ollama_cloud`でクラウド機能をオフにします（[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。',
          '**向いている用途：** 開発者、スクリプト、Open WebUIなどのチャットアプリのバックエンド。',
        ],
      },
      jan: {
        id: 'jan',
        title: 'Jan：オープンソースのチャットアプリ',
        content:
          '**Janは、モデルをローカルで実行する無料のオープンソースのデスクトップチャットアプリです。** チャットアシスタントのように使え、モデルのダウンロードも任せられます。詳細レビュー：[Janレビュー](/ja/power-local-llm/jan-review)。',
        items: [
          '**概要：** オープンソースのデスクトップアプリです（Apache 2.0系のライセンス）。macOS向けにユニバーサル版が配布されています。',
          '**最新リリース：** v0.8.8、2026年10月28日（[出典](https://github.com/janhq/jan/releases)）。',
          '**Macの要件：** READMEではmacOS 13.6以降、3Bモデルに約8 GB、7Bモデルに16 GBのRAMが目安です。これらはmacOSを含むMac全体のメモリ量です。3Bモデルは8〜16 GBのMacに収まり、7Bモデルには16 GBが必要です。',
          '**向いている用途：** ホスト型チャットアシスタントのオープンソースの代替が欲しい方。',
        ],
      },
      msty: {
        id: 'msty',
        title: 'Msty：複数モデルのチャット',
        content:
          '**Mstyは、ローカルモデルとクラウドプロバイダーを同じウィンドウで使えるチャットアプリです。** 無料枠と有料ライセンスがあります。詳細レビュー：[Mstyレビュー](/ja/power-local-llm/msty-review)。',
        items: [
          '**概要：** CloudStack, LLCのデスクトップチャットクライアントで、変更履歴は[msty.ai](https://msty.ai)で公開されています。フリーミアムです。',
          '**最新リリース：** Msty Studio 3.0.3、2026年12月25日（[出典](https://msty.ai/changelog)）。',
          '**Macの要件：** [インストールガイド](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade)にはApple Silicon用とIntel Mac用のビルドがあり、最低限のmacOSバージョンは記載されていません。',
          '**費用：** Freeプランは個人の非商用利用向けです（[料金](https://msty.ai/pricing)）。[利用規約](https://msty.ai/terms/)によると、収益を生む業務での利用には有料ライセンスが必要です。',
          '**向いている用途：** 複数のプロバイダーとモデルを1つの画面で使いたい方。',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM：自分の文書とチャット',
        content:
          '**AnythingLLMは、自分のファイルについて質問したいときの選択肢です。** ベクトルストアと文書チャットを同梱しています。詳細レビュー：[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review)。',
        items: [
          '**概要：** MITライセンスのアプリで、デスクトップ版とDocker版があります。ローカルモデルとクラウドプロバイダーのどちらも使えます。',
          '**最新リリース：** v1.21.0、2026年12月11日（[出典](https://github.com/Mintplex-Labs/anything-llm/releases)）。',
          '**Macの要件：** デスクトップ版v1.21.0以降はmacOS 13.3以降が必要で、Apple Silicon用とIntel Mac用の個別のインストーラーがあります（公式のmacOSインストールページ）。',
          '**向いている用途：** ノートPCでの非公開の文書質問応答。',
        ],
      },
      openwebui: {
        id: 'openwebui',
        title: 'Open WebUI：ブラウザのチャットUI',
        content:
          '**Open WebUIはローカルモデル向けのChatGPT風Web UIで、Webサーバー版自体はモデルを実行しません。** Ollamaと組み合わせるか、任意のllama.cppエンジンを備えたOpen WebUI Desktopを使います。',
        items: [
          '**概要：** セルフホスト型のWebアプリで、Dockerまたはpipで導入します。v0.6.6以降はブランディング条項付きの修正BSD-3-Clauseライセンスで、プロジェクト自身はOSI承認ではないとしています（[ライセンスページ](https://docs.openwebui.com/license)）。無料で利用できます。',
          '**最新リリース：** v0.14.3、2026年12月18日（[出典](https://github.com/open-webui/open-webui/releases)）。',
          '**Macの要件：** DockerまたはPython以外は不要です。ブラウザのあるMacなら開けて、モデルは接続したバックエンドで動きます。また、Open WebUIをインストールして実行する[Open WebUI Desktop](https://github.com/open-webui/desktop)（macOS 12以降、Apple SiliconとIntel）も公開されています。 Desktopには任意で使える内蔵llama.cppエンジンもあります（[変更履歴](https://github.com/open-webui/desktop/blob/main/CHANGELOG.md)）。',
          '**向いている用途：** Ollamaの上に載せる、1人または複数人向けのブラウザUI。',
        ],
      },
      omlx: {
        id: 'omlx',
        title: 'oMLX：Apple Silicon向けMLX推論サーバー',
        content:
          '**oMLXは、AppleのMLXフレームワークをローカルサーバーとMacアプリで使いたい方向けです。** 詳細レビュー：[oMLXレビュー](/ja/power-local-llm/omlx-review)。背景：[MacでのMLX・Ollama・llama.cpp比較](/ja/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)。',
        items: [
          '**概要：** Apache-2.0のMLXベース推論サーバーで、小さなコマンドラインシムをインストールするmacOSアプリがあります。',
          '**最新リリース：** v0.8.9、2026年12月23日（[出典](https://github.com/jundot/omlx/releases)）。',
          '**Macの要件：** Apple Silicon（M1〜M5）とmacOS 15.0以降（プロジェクトのREADME）。',
          '**向いている用途：** Apple最適化の推論とローカルのコーディングエージェント。',
        ],
      },
      chatbox: {
        id: 'chatbox',
        title: 'Chatbox：軽量クライアント',
        content:
          '**Chatboxは、ローカルモデルとクラウドモデルに使える小さなクロスプラットフォームのチャットクライアントです。** 詳細レビュー：[Chatboxレビュー](/ja/local-llms/chatbox-review)。',
        items: [
          '**概要：** デスクトップ版とWeb版のクライアントで、Community EditionはGPL-3.0でオープンソース化されています。バージョン1.25.0で、デスクトップ版にOllamaとLM Studioのモデルを検出する「ローカルモデル」設定ページが追加されました。',
          '**最新リリース：** v1.25.2、2026年12月25日（[出典](https://github.com/chatboxai/chatbox/releases)）。',
          '**Macの要件：** Apple SiliconまたはIntelのmacOS 11（Big Sur）以降（プロジェクトのREADME）。',
          '**有料プラン：** 開発元はホスト型のChatbox AIプラン（[料金ページ](https://chatboxai.app/en/pricing)にFree、Lite、Pro、Pro+）も販売しています。ローカルモデルや自分のAPIキーの利用にプランが必要かどうかは、このページに記載がありません。開発元の[ホームページ](https://chatboxai.app)には、自分のAPIキーを使うか、ホスト型モデル向けにChatbox AIを購読できること、無料で始められることが書かれていますが、ローカルモデルには触れていません。GPL-3.0のCommunity Editionはオープンソースです。',
          '**向いている用途：** OllamaやLM Studioのサーバーにつなぐ軽量クライアント。',
        ],
      },
      loci: {
        id: 'loci',
        title: 'Loci：Mac向けエージェント連携を備えたオフラインアシスタント',
        content:
          '**Lociは、iPhone、Android、Mac、Windows向けの無料オフラインAIアシスタントです。Mac版はローカルモデルをコーディングエージェントにも提供できます。** 詳細レビュー：[Lociレビュー](/ja/power-local-llm/loci-ai-review-offline-local-ai)。',
        items: [
          '**概要：** Loci AI, Inc.のアプリで、モデルを端末上で実行し、開発元によれば無料です。[利用規約](https://askloci.ai/terms)では個人向けの限定的なライセンスが付与され、複製、改変、リバースエンジニアリングは認められていません。開発元によれば、モデルをダウンロードした後は、文字入力のチャットをオフラインで続けられます。モデルのダウンロードとオプションのウェブ検索には接続が必要です。Macではオープンモデルをダウンロードして使い（サイトにはGemma、Qwen、Llama、Phiが挙がっています）、Appleのシステム基盤モデルは未確認です。Mac App Storeと[askloci.ai](https://askloci.ai)からの直接ダウンロードで入手できます。',
          '**最新リリース：** Mac App Store v2.1.9（2026年11月25日、[Macの掲載ページ](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)）、直接ダウンロード版v2.3.6（Homebrew Cask、2026年12月24日更新、[出典](https://github.com/askloci/homebrew-tap/blob/main/Casks/loci.rb)）、iOS v1.3.45（2026年11月25日）（[iOSの掲載ページ](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)）。',
          '**Macの要件：** macOS 26.2以降（Mac App Storeの掲載情報）。[Lociのエージェントページ](https://askloci.ai/agents)によると、コーディングエージェント用インターフェースはApple siliconと8 GBのメモリが必要で、直接ダウンロード版にのみ含まれ、App Store版にはありません。Lociの[Mac向けページ](https://askloci.ai/local-llm-mac/)には、直接ダウンロード版はApple siliconが必要でIntel Macには対応しないとありますが、エージェントページにはIntel Mac向けとしてエージェントAPIなしのApp Store版が挙げられており、開発元のページ間でIntel対応の記述が食い違っています。',
          '**開発元の主張（未検証）：** Loci AI, Inc.の創業者兼CEOであるMichael Waldman氏は、Lociが独自の推論エンジン（特定のモデルでllama.cppの最大7倍高速）、エージェントハーネス、メッセージングアプリとの連携を備えているとPromptQuorumに伝えました。Lociの[メッセージングページ](https://askloci.ai/chat/)（2026年12月26日確認）には、LociがiMessage、Discord、Slack、Telegram、WhatsAppなどに対応予定でウェイトリストを受け付けているとあるため、メッセージング連携は未確認です。PromptQuorumはこれらを検証しておらず、Macでの速度も測定していません。',
          '**向いている用途：** スマートフォンでも使える手軽なオフラインアシスタント、そしてコーディングエージェントにローカルモデルを使わせてみたいMacユーザー。',
        ],
      },
      newerApps: {
        id: 'newer-apps',
        title: 'Apple Silicon向けの新しめのアプリ：Osaurus、MLX Studio、Nativ、Ekorbia',
        content:
          '**Apple Silicon搭載Macでモデルを動かす新しめのアプリが4本あります：Osaurus、MLX Studio、Nativ、Ekorbia。** いずれもPromptQuorumのレビューがあります：[Osaurusレビュー](/ja/power-local-llm/osaurus-ai-review)、[MLX Studioレビュー](/ja/power-local-llm/mlx-studio-review)、[Nativレビュー](/ja/power-local-llm/nativ-review)、[Ekorbiaレビュー](/ja/power-local-llm/ekorbia-review)。以下の情報は各開発元のサイトまたはリポジトリによるもので、PromptQuorumはこれらのアプリをテストしていません。',
        columns: ['アプリ', '費用・ライセンス', 'Macの要件', 'インターフェース', '向いている用途'],
        rows: [
          { 'アプリ': '[Osaurus](https://osaurus.ai)', '費用・ライセンス': '無料（MIT）', 'Macの要件': 'Apple Silicon、macOS 15.5以降', 'インターフェース': 'Macアプリ', '向いている用途': 'ローカルMLXモデル（クラウドも任意）' },
          { 'アプリ': '[MLX Studio](https://mlx.studio)', '費用・ライセンス': '無料（エンジン：Apache-2.0）', 'Macの要件': 'Apple Silicon（M1〜M5）、macOS 14.5以降', 'インターフェース': 'Macアプリ、ローカルAPI', '向いている用途': 'MLXモデルとローカルAPI' },
          { 'アプリ': '[Nativ](https://runnativ.ai)', '費用・ライセンス': '無料（MIT）', 'Macの要件': 'Apple Silicon、macOS 26以降', 'インターフェース': 'Macアプリ', '向いている用途': 'ローカルMLXモデルでオフラインチャット' },
          { 'アプリ': '[Ekorbia](https://ekorbia.com)', '費用・ライセンス': '無料（MIT）', 'Macの要件': 'Apple Silicon、macOS 12以降', 'インターフェース': 'デスクトップアプリ', '向いている用途': '8 GB Macで小さなモデル' },
        ],
        note:
          '最新のGitHubリリース（2026年12月26日確認）：Osaurus 1.0.25（2026年12月22日）、MLX Studio v1.6.105（2026年12月25日）、Nativ v1.1.0（2026年12月16日）、Ekorbia v0.9.0（2026年12月5日）。Macの要件は各開発元のREADMEまたはサイトによります。MLX StudioのApache-2.0表記は、オープンソースのvMLXエンジンのライセンスです（[vMLXリポジトリ](https://github.com/jjang-ai/vmlx)による）。',
      },
      memory: {
        id: 'memory',
        title: 'Macのメモリはどれだけ必要？',
        content:
          '**どのアプリを選んでも、制約になるのはユニファイドメモリです。** アプリが変えるのは操作画面であって、モデルに必要なメモリではありません。',
        items: [
          'JanのREADMEの目安は、3Bモデルに約8 GB、7Bモデルに16 GB、13Bモデルに32 GBのRAMです。これらはmacOSを含むMac全体のメモリ量です。3Bモデルは8〜16 GBのMacに収まり、7Bモデルには16 GBが必要です。',
          'LM Studioのシステム要件ページは、Macで16 GB以上のRAMを推奨しており、8 GBのMacでは小さめのモデルなら動く場合があると説明しています。',
          '大きな量子化モデルほどメモリが必要です。ダウンロード前にモデルカードを確認し、macOS用にも空きを残してください。',
          'モデルの形式も確認しましょう。Apple Silicon上のLM StudioはGGUF（llama.cpp）とMLXの両方のモデルを実行できるため、ダウンロードするモデルがどちらの形式かを確認してください。',
          '**いまメモリを使っているものを確認：**`ollama ps`は読み込み中のOllamaモデルを表示します。[LLM Radar](/ja/power-local-llm/llm-radar-review)はメニューバー型のモニターで、開発者によると複数アプリの読み込み中モデルを表示します（当サイトでは実機テストしていません）。',
          'Mac機種ごとのハードウェアの選び方は[ローカルAIに最適なMac](/ja/power-local-llm/best-mac-for-local-ai-2026)と[Apple Silicon向けOllamaモデルのおすすめ](/ja/local-llms/best-models-apple-silicon)をご覧ください。',
        ],
      },
      macAppsByJob: {
        id: 'mac-apps-by-job',
        title: '用途別のMacアプリ',
        content:
          '**特定の用途には、その用途のMac向けリストを開いてください。** 以下の各リストは、音声入力や翻訳からコーディングエージェント、画像生成まで、Macでの1つの作業を扱います。',
        items: [
          '[Mac向けローカルAIドキュメントチャットアプリおすすめ8選：Macで自分のPDFやファイルに質問](/ja/power-local-llm/best-local-chat-with-documents-apps-for-mac)',
          '[Mac向けローカルRAGフレームワークおすすめ8選：インストールして土台にできるもの](/ja/power-local-llm/best-local-rag-frameworks-for-mac)',
          '[Macで使えるローカルAIコードアシスタントおすすめ8選：VS Code・JetBrains・Zedなど](/ja/power-local-llm/best-local-ai-code-assistants-for-mac)',
          '[Mac向けターミナル型コーディングエージェントおすすめ8選：ローカルモデルで使うコマンドライン](/ja/power-local-llm/best-local-terminal-coding-agents-for-mac)',
          '[Mac向けローカルAIエージェントおすすめ8選：Mac上で複数ステップの作業を任せる](/ja/power-local-llm/best-local-ai-agents-for-mac)',
          '[ローカルAIでMacを操作するエージェントおすすめ8選：Macアプリの画面を見てクリック・入力](/ja/power-local-llm/best-local-computer-use-agents-for-mac)',
          '[Mac向けローカルAIパーソナルアシスタントおすすめ8選：AppleシリコンとAppleアプリに合うもの](/ja/power-local-llm/best-local-ai-personal-assistants-for-mac)',
          '[Mac向けローカルAIノートアプリおすすめ8選：メモ、Vault、日記で選ぶ](/ja/power-local-llm/best-local-ai-notes-apps-for-mac)',
          '[Mac向けローカルAI文章作成アプリおすすめ8選｜入力補完・校正・メール](/ja/power-local-llm/best-local-ai-writing-apps-for-mac)',
          '[Mac向けローカルAI検索アプリおすすめ8選：ファイル・メモ・メールをMacの中で探す](/ja/power-local-llm/best-local-ai-search-apps-for-mac)',
          '[Mac向けローカルAIワークフロー作成ツールおすすめ8選：Macでタスクを自動化する](/ja/power-local-llm/best-local-ai-workflow-builders-for-mac)',
          '[Mac向けローカルAI議事録アプリのおすすめ8選：通話の録音と要約](/ja/power-local-llm/best-local-ai-meeting-notes-apps-for-mac)',
          '[Mac向けオフライン音声入力アプリおすすめ8選：どのMacアプリにも声で入力できる](/ja/power-local-llm/best-offline-dictation-apps-for-mac)',
          '[Mac向けオフライン文字起こしアプリおすすめ8選｜ファイル・字幕・ライブ字幕](/ja/power-local-llm/best-offline-speech-to-text-apps-for-mac)',
          '[Mac向けベストなローカルTTSエンジン(2026):実際にApple Siliconを使うのはどれか](/ja/power-local-llm/best-local-tts-mac)',
          '[Mac向けローカル音声クローンアプリおすすめ8選：自分のMacで声をクローンする](/ja/power-local-llm/best-local-voice-cloning-apps-for-mac)',
          '[Mac向け字幕・吹き替えアプリおすすめ8選｜Appleシリコン・Intel別に選ぶ動画翻訳](/ja/power-local-llm/best-local-subtitle-dubbing-apps-for-mac)',
          '[Mac向けオフライン翻訳アプリおすすめ8選：選択テキスト・Safari・書籍・音声](/ja/power-local-llm/best-offline-translation-apps-for-mac)',
          '[Mac向けローカルOCRアプリおすすめ8選：スクリーンショット・スキャン・PDFを文字に](/ja/power-local-llm/best-local-ocr-apps-for-mac)',
          '[Mac向けローカル画像生成AIアプリおすすめ8選：チップとmacOSのバージョンで選ぶ](/ja/power-local-llm/best-local-image-generation-apps-for-mac)',
          '[Mac向けローカルAI写真編集・高画質化アプリおすすめ8選：チップとmacOSのバージョンで選ぶ](/ja/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac)',
          '[Mac向けローカルAI写真管理アプリおすすめ8選：写真の検索と整理](/ja/power-local-llm/best-local-ai-photo-libraries-for-mac)',
          '[Mac向けローカルAI動画編集アプリおすすめ8選：字幕・クリップ・アップスケール](/ja/power-local-llm/best-local-ai-video-editing-apps-for-mac)',
          '[Mac向けローカルAI音楽・オーディオアプリおすすめ8選｜作曲・ステム分離・プラグイン](/ja/power-local-llm/best-local-ai-music-audio-apps-for-mac)',
          '[Mac向けローカルLLM推論エンジンのおすすめ8選：Apple Siliconでの選び方](/ja/power-local-llm/best-local-inference-engines-for-mac)',
          '[Mac向けローカルMCPサーバーおすすめ8選：メール・メモ・コード・Macアプリをつなぐ](/ja/power-local-llm/best-local-mcp-servers-for-mac)',
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'ディレクトリ内の全Macアプリ',
        content: 'この表は、PromptQuorumのレビューがあるMacアプリをカテゴリ別にすべて掲載しています。ディレクトリから自動で更新されるため、新しくレビューされたアプリは手作業なしで追加されます。名前をクリックするとレビューが開きます。',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        items: [
          '**Intel MacにLM StudioやoMLXを入れようとする。** どちらもApple Siliconが必須です。代わりにOllama（IntelではCPUのみ）かAnythingLLMを使いましょう。',
          '**Open WebUIのWebサーバーがモデルを動かすと思い込む。** あくまでUIです。先にOllamaなどのバックエンドを入れるか、Open WebUI Desktopでllama.cppエンジンを有効にしてください。',
          '**どのチャットアプリも完全にローカルだと思い込む。** Jan、Msty、Chatbox、Open WebUI、AnythingLLMはクラウドプロバイダーにも接続でき、Ollamaには任意のクラウドモデルがあります。個人的な文章を送る前にモデルやプロバイダーの設定を確認してください。',
          '**メモリより大きなモデルをダウンロードする。** インストールはできても、応答が遅くなったり失敗したりします。小さなモデルから始めて段階的に上げましょう。',
          '**モデルの保存先が別々のアプリを5つ入れる。** アプリごとに同じモデルのコピーを保存することがあります。1〜2本に絞ればディスクを節約できます。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考資料',
        items: [
          'LM Studio — [lmstudio.ai](https://lmstudio.ai)（最新リリース0.4.32、2026年12月19日、[リリースノート](https://lmstudio.ai/changelog/lmstudio)）。',
          'Ollama — [ollama.com](https://ollama.com)（最新リリースv0.40.26、2026年12月24日、[リリースノート](https://github.com/ollama/ollama/releases)）。',
          'Jan — [jan.ai](https://jan.ai)（最新リリースv0.8.8、2026年10月28日、[リリースノート](https://github.com/janhq/jan/releases)）。',
          'Msty — [msty.ai](https://msty.ai)（最新リリースMsty Studio 3.0.3、2026年12月25日、[リリースノート](https://msty.ai/changelog)）。',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com)（最新リリースv1.21.0、2026年12月11日、[リリースノート](https://github.com/Mintplex-Labs/anything-llm/releases)）。',
          'Open WebUI — [openwebui.com](https://openwebui.com)（最新リリースv0.14.3、2026年12月18日、[リリースノート](https://github.com/open-webui/open-webui/releases)、[ライセンスページ](https://docs.openwebui.com/license)）。',
          'oMLX — [omlx.ai](https://omlx.ai)（最新リリースv0.8.9、2026年12月23日、[リリースノート](https://github.com/jundot/omlx/releases)）。',
          'Chatbox — [chatboxai.app](https://chatboxai.app)（最新リリースv1.25.2、2026年12月25日、[リリースノート](https://github.com/chatboxai/chatbox/releases)）。',
          'Loci — [askloci.ai](https://askloci.ai)（Mac App Store v2.1.9、2026年11月25日、macOS 26.2以降：[Macの掲載ページ](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)、iOS v1.3.45、2026年11月25日：[iOSの掲載ページ](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)、コーディングエージェント用インターフェース：[エージェントページ](https://askloci.ai/agents)、Intel対応：[Mac向けページ](https://askloci.ai/local-llm-mac/)、メッセージング：[メッセージングページ](https://askloci.ai/chat/)、ライセンス：[利用規約](https://askloci.ai/terms)）。',
          'LM Studioのシステム要件 — [lmstudio.ai/docs/app/system-requirements](https://lmstudio.ai/docs/app/system-requirements)（Apple Silicon、macOS 14）。',
          'OllamaのmacOSドキュメント — [github.com/ollama/ollama](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)（macOS 14以降、MシリーズまたはIntelはCPUのみ）と[Homebrewのformula](https://formulae.brew.sh/formula/ollama)。',
          'Jan README — [github.com/janhq/jan](https://github.com/janhq/jan)（macOS 13.6以降、RAMの目安）。',
          'oMLX README — [github.com/jundot/omlx](https://github.com/jundot/omlx)（macOS 15以降、Apple Silicon、Apache-2.0）。',
          'AnythingLLMのmacOSインストール — [docs.anythingllm.com](https://docs.anythingllm.com/installation-desktop/macos)（デスクトップ版v1.21.0以降はmacOS 13.3以降。Apple SiliconとIntelのインストーラー）。',
          'ChatboxのREADME — [github.com/chatboxai/chatbox](https://github.com/chatboxai/chatbox)（macOS 11以降、Apple SiliconとIntel）。',
          'ネットワークアクセス — [OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)、[LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)、[PocketPal AIのREADME](https://github.com/a-ghorbani/PocketPal-AI)。',
          'Apple Silicon向けの新しめのアプリ — Osaurus ([osaurus.ai](https://osaurus.ai); [リリース](https://github.com/osaurus-ai/osaurus/releases)), MLX Studio ([mlx.studio](https://mlx.studio); [リリース](https://github.com/jjang-ai/vmlx/releases)), Nativ ([runnativ.ai](https://runnativ.ai); [リリース](https://github.com/Neywa-Labs/nativ/releases)), Ekorbia ([ekorbia.com](https://ekorbia.com); [リリース](https://github.com/ekorbia/ekorbia-desktop/releases)); リリース情報は2026年12月26日に確認.',
          'Ollamaのエンジンと設定 — [v0.40.0のリリースノート](https://github.com/ollama/ollama/releases/tag/v0.40.0) (Apple SiliconでのMLX), [コンテキスト長のドキュメント](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), [FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) (クラウド機能のオフ).',
          '料金・インストールのページ — [LM Studio：業務利用も無料](https://lmstudio.ai/blog/free-for-work), [Mstyの料金](https://msty.ai/pricing), [Mstyの利用規約](https://msty.ai/terms/), [Mstyのインストールガイド](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade), [Chatboxの料金](https://chatboxai.app/en/pricing).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Macに最適なローカルAIアプリは？',
            a: '最初の1本として最も簡単なのはLM Studio（無料、Apple Silicon、macOS 14以降）です。ターミナル利用者や開発者にはOllamaが向いています。Janはオープンソースのチャットアプリとして良い選択です。ウィンドウ、コマンドライン、ブラウザUIのどれが欲しいかで決まります。',
          },
          {
            q: 'MacでのLM Studioの代替は？',
            a: 'Ollama（コマンドラインとAPI）、Jan（オープンソースのチャットアプリ）、Msty（複数モデルのチャット）、AnythingLLM（文書チャット）、Chatbox（軽量クライアント）です。Open WebUIは直接の代替ではなく、Ollamaと組み合わせるブラウザUIです。',
          },
          {
            q: 'OllamaはHomebrewでインストールできますか？',
            a: 'はい。Homebrewにollamaのformulaがあるため、`brew install ollama`で導入できます。公式のディスクイメージをマウントして、アプリケーションフォルダにドラッグする方法もあります。',
          },
          {
            q: 'これらのアプリはIntel Macで動きますか？',
            a: '一部は動きます。LM StudioとoMLXはApple Siliconが必須で、新しい4つのアプリ（Osaurus、MLX Studio、Nativ、Ekorbia）も同様です。OllamaはIntel MacでCPUのみのモードで動作し、AnythingLLMにはIntel向けインストーラーがあります。LociのMac向けページには、直接ダウンロード版はIntel Macに対応しないとありますが、エージェントページにはIntel Mac向けのApp Store版が挙げられているため、先にMac App Storeの掲載情報を確認してください。Open WebUIはブラウザで動きますが、接続するバックエンドをどこかで動かす必要があります。',
          },
          {
            q: 'これらのアプリは無料ですか？',
            a: 'LM Studio、Ollama、Jan、AnythingLLM、Open WebUI、oMLX、Chatboxは無料でダウンロードできます。Mstyには無料枠と有料オプションがあります。ライセンスは異なり、OllamaとAnythingLLMはMIT、oMLXはApache-2.0、Chatbox Community EditionはGPL-3.0、LM Studioはクローズドソース、Mstyは独自のライセンス条件です。',
          },
          {
            q: '自分の文書とチャットするならどのアプリ？',
            a: 'AnythingLLMがそのために作られており、ベクトルストア同梱の文書チャット機能があります。Open WebUIも、Ollamaなどのバックエンドに接続すれば文書チャットに対応します。',
          },
          {
            q: 'Ollamaを使っているならOpen WebUIは必要ですか？',
            a: 'いいえ。Ollamaはターミナルと専用のデスクトップアプリで使えます。Open WebUIは、Ollamaにブラウザ画面、複数ユーザー、追加機能を足すものです。',
          },
          {
            q: 'MacのローカルLLMはオフラインで動きますか？',
            a: 'ダウンロード済みのモデルならはい。LM Studio、Ollama、Jan、oMLX、AnythingLLM（内蔵エンジン）、Open WebUI Desktop（任意のllama.cppエンジン）、Msty（ローカル推論エンジン、料金ページによる）はMac上でモデルを実行できます。クラウドのモデルやプロバイダー、Web検索にはインターネット接続が必要です。',
          },
          {
            q: 'RAMはどれくらい必要ですか？',
            a: 'アプリではなくモデルで決まります。JanのREADMEでは3Bモデルに約8 GB、7Bモデルに16 GBが目安です。これらはmacOSを含むMac全体のメモリ量です。3Bモデルは8〜16 GBのMacに収まり、7Bモデルには16 GBが必要です。大きなモデルほど多く必要になるので、各モデルカードを確認してください。',
          },
          {
            q: 'MacBook ProでLlamaなどのLLMをローカルで動かせますか？',
            a: 'モデルがユニファイドメモリに収まれば動かせます。LM StudioはApple SiliconとmacOS 14以降が必要です。OllamaはmacOS 14以降が必要で、Intel MacではCPUのみで動きます。まず小さなモデルから始めてください。',
          },
          {
            q: 'MacでOllamaの代わりになるアプリはありますか？',
            a: 'GUIアプリならLM Studio、オープンソースのチャットアプリならJan、macOS 15以降のApple SiliconでMLXサーバーを使うならoMLXです。Open WebUIのWebサーバー版はモデルのバックエンドが必要なため単独では代わりになりませんが、Open WebUI Desktopは任意のllama.cppエンジンでモデルを実行できます。',
          },
          {
            q: 'Mac向けの軽量なローカルLLM実行アプリはどれですか？',
            a: 'チャット画面が不要なら、ターミナルからOllamaを実行します。ChatboxはOllamaやLM Studioのサーバーに接続する小型のチャットクライアントで、単体ではモデルを実行しません。PromptQuorumはこれらのアプリのメモリ使用量を測定していません。',
          },
          {
            q: 'スマートフォンのアプリからMacのモデルを使えますか？',
            a: 'OllamaとLM Studioは、設定を有効にするとローカルネットワーク内の他の端末にAPIを提供できます。Ollamaは初期設定ではMac自身からのみ接続できます。PocketPal AIはリモートサーバーの接続機能を掲げています。PromptQuorumはこの組み合わせを検証していません。信頼できるネットワークでのみ使ってください。',
          },
          {
            q: 'Mac向けのおすすめのローカルLLMは？',
            a: 'アプリではなくメモリで決まります。目安として、JanのREADMEは3Bモデルに約8 GB、7Bモデルに16 GB、13Bモデルに32 GBのRAMを挙げています。まずLM StudioかOllamaを入れ、メモリに収まるモデルを選んでください。「Apple Silicon向けOllamaモデルのおすすめ」のガイドに、メモリ別のモデルがあります。',
          },
          {
            q: 'MacでローカルLLMを動かす一番よい方法は？',
            a: 'ほとんどの人にはLM Studioが簡単です。アプリを入れ、その中で小さなモデルをダウンロードし、チャットを始めます。ターミナルを使うなら、`brew install ollama`またはディスクイメージでOllamaを入れ、`ollama run`にモデル名を続けてモデルを起動します。LM StudioはApple Siliconが必要で、OllamaはIntel Macでも動きますが、CPUのみです。',
          },
          {
            q: 'OllamaはMacでMLXを使いますか？',
            a: 'Apple Siliconでは、対応モデルについて使います。Ollama v0.40.0のリリースノート（2026年9月25日）によると、MLXランタイムが対応するモデルアーキテクチャは自動的にMLXで動作します。速度の差はPromptQuorumでは測定していません。Intel MacではOllamaはCPUのみで動作します。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルAIに最適なMac](/ja/power-local-llm/best-mac-for-local-ai-2026) — ローカルモデル向けのMacの選び方。',
          '[MacでのOllama：Apple Siliconの導入](/ja/local-llms/ollama-on-mac-apple-silicon-setup-2026) — インストールと最初のモデル。',
          '[MacでのMLX・Ollama・llama.cpp比較](/ja/local-llms/mlx-vs-ollama-vs-llama-cpp-mac) — エンジンの比較。',
          '[Apple Silicon向けOllamaモデルのおすすめ](/ja/local-llms/best-models-apple-silicon) — メモリ別のモデル。',
          '[LM Studio・Jan・GPT4All比較](/ja/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — デスクトップアプリの比較。',
          '[ローカルLLMのおすすめフロントエンド](/ja/local-llms/best-local-llm-frontends) — Ollama向けのブラウザ・デスクトップのチャットUI。',
          '[iPhone向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-iphone) — iPhone版の同種ガイド。',
          '[ローカルLLMソフトウェア ディレクトリ](/ja/directory) — Macで絞り込めるローカルLLMアプリ一覧。',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Meilleures apps LLM locales pour Mac en 2026 : LM Studio, Ollama et alternatives',
    seoTitle: 'LLM local sur Mac 2026 : LM Studio, Ollama et alternatives',
    intro:
      'Ce guide compare huit apps pour exécuter un LLM sur un Mac en 2026 : LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX et Chatbox. Il couvre le coût, la licence, la configuration Mac requise et les points forts de chaque app ; la dernière version de chacune a été lue à la source officielle. Les choix reposent sur la documentation de chaque éditeur ; PromptQuorum n’a pas exécuté ces apps pour cette page.',
    metaDescription:
      'Comparez les apps LLM locales pour Mac : LM Studio, Ollama et alternatives (Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox). Coût, licence, macOS.',
    heroImage: '/images/best-local-llm-apps-mac-hero-fr.webp',
    twitterDescription:
      'Meilleures apps LLM locales pour Mac en 2026 : LM Studio (interface la plus simple), Ollama (CLI + API), Jan, Msty, AnythingLLM (documents), Open WebUI, oMLX (MLX), Chatbox.',
    audience:
      'Utilisateurs de Mac qui veulent exécuter des modèles d’IA sur leur propre machine, du débutant qui choisit sa première app au développeur qui veut une API locale.',
    readTime: '9 min de lecture',
    educationalLevel: 'Beginner',
    primaryTerm: 'app LLM locale pour Mac',
    targetKeywords: [
      'meilleure ia locale mac',
      'apps llm locales mac',
      'alternatives lm studio mac',
      'ollama mac',
      'exécuter llm sur mac',
      'homebrew llm',
      'logiciel llm mac',
      'outils llm mac',
      'llm local mac',
      'llm mac os',
      'alternative ollama mac',
    ],
    leadAnswerBlock:
      '**Pour la plupart des utilisateurs de Mac, installez LM Studio (app graphique gratuite, Apple Silicon, macOS 14+) avec un petit modèle ; choisissez Ollama pour la ligne de commande et une API locale, et Jan pour une app de chat open source.** AnythingLLM, Open WebUI, Msty, oMLX et Chatbox couvrent les documents, l’accès par navigateur, le chat multi-modèles, l’inférence MLX et un client léger.',
    quickAnswerTop: {
      fr: {
        question: 'Quelle est la meilleure app LLM locale pour Mac en 2026 ?',
        answer:
          'LM Studio est le départ le plus simple : une app graphique gratuite qui exige un Mac Apple Silicon et macOS 14 ou plus récent, avec un navigateur de modèles intégré. Ollama convient aux utilisateurs du terminal et aux développeurs (MIT, macOS 14+, installation d’une ligne avec Homebrew). Jan est une app de chat open source gratuite. Les cinq autres couvrent les documents (AnythingLLM), une interface navigateur (Open WebUI), le chat multi-modèles (Msty), l’inférence Apple MLX (oMLX) et un client léger (Chatbox).',
        bullets: [
          'LM Studio — app graphique gratuite, Apple Silicon uniquement, macOS 14+. Première installation la plus simple.',
          'Ollama — MIT, macOS 14+, GPU des puces Apple M pris en charge (Mac Intel : CPU seul). CLI, API locale et app de bureau.',
          'Jan — app de chat de bureau open source gratuite, exécute les modèles sur votre Mac.',
          'AnythingLLM — MIT, installateurs de bureau pour Apple Silicon et Intel ; chat avec vos propres documents.',
          'Open WebUI — interface de chat dans le navigateur reliée à Ollama et à d’autres backends ; installation avec Docker ou pip.',
          'oMLX — Apache-2.0, Apple Silicon uniquement, macOS 15+ ; serveur d’inférence basé sur MLX avec app Mac.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Quelle app Mac installer en premier ?', anchor: '#which-app' },
      { label: 'Tableau comparatif des apps Mac', anchor: '#comparison-table' },
      { label: 'LM Studio : l’app graphique la plus simple', anchor: '#lmstudio' },
      { label: 'Ollama : ligne de commande, API et app de bureau', anchor: '#ollama' },
      { label: 'Jan : app de chat open source', anchor: '#jan' },
      { label: 'Msty : chat multi-modèles', anchor: '#msty' },
      { label: 'AnythingLLM : chat avec vos documents', anchor: '#anythingllm' },
      { label: 'Open WebUI : interface de chat dans le navigateur', anchor: '#openwebui' },
      { label: 'oMLX : serveur d’inférence MLX pour Apple Silicon', anchor: '#omlx' },
      { label: 'Chatbox : client léger', anchor: '#chatbox' },
      { label: 'Loci : assistant hors ligne avec interface d’agents sur Mac', anchor: '#loci' },
      { label: 'Apps Apple Silicon plus récentes : Osaurus, MLX Studio, Nativ, Ekorbia', anchor: '#newer-apps' },
      { label: 'De quelle mémoire votre Mac a-t-il besoin ?', anchor: '#memory' },
      { label: 'Apps Mac par usage', anchor: '#mac-apps-by-job' },
      { label: 'Toutes les applications Mac du répertoire', anchor: '#all-apps' },
      { label: 'Erreurs courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Questions fréquemment posées', anchor: '#faq' },
      { label: 'Lectures associées', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**LM Studio est le départ le plus simple sur Mac.** App graphique gratuite avec navigateur de modèles ; elle exige un Mac Apple Silicon et macOS 14 ou plus récent (documentation LM Studio).',
          '**Ollama convient aux utilisateurs du terminal et aux développeurs.** Licence MIT, macOS 14+, utilise le GPU des puces Apple M (Mac Intel : CPU seul) et s’installe via une image disque ou `brew install ollama`.',
          '**Jan est l’app de chat open source.** App de bureau gratuite qui exécute les modèles en local ; son README indique macOS 13.6 ou plus récent.',
          '**AnythingLLM convient à vos propres documents.** Licence MIT, installateurs de bureau pour Apple Silicon et Mac Intel, chat de documents intégré.',
          '**Open WebUI est avant tout une interface navigateur.** Le serveur web (Docker ou pip) se relie à Ollama ou à d’autres backends ; l’app distincte Open WebUI Desktop peut aussi exécuter des modèles avec un moteur llama.cpp intégré facultatif.',
          '**Msty et Chatbox sont des clients de chat multi-fournisseurs.** Tous deux peuvent utiliser des modèles locaux et des fournisseurs cloud ; vérifiez le réglage du fournisseur si la confidentialité compte.',
          '**oMLX vise l’inférence basée sur MLX sur Apple Silicon.** Serveur Apache-2.0 avec app Mac ; il exige macOS 15 ou plus récent.',
          '**La mémoire fixe la taille du modèle, pas l’app.** Le README de Jan indique environ 8 Go de RAM pour les modèles 3B et 16 Go pour les modèles 7B ; toutes les apps de cette liste butent sur la même limite. Ces chiffres correspondent à la mémoire totale du Mac, macOS compris : un modèle 3B tient sur un Mac de 8 à 16 Go, un modèle 7B demande 16 Go.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Apps comparées :** LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox ; plus Loci et quatre apps Apple Silicon plus récentes (Osaurus, MLX Studio, Nativ, Ekorbia), présentées à part.',
          '**Dernières versions amont :** LM Studio 0.4.32 (19 déc. 2026) · Ollama v0.40.26 (24 déc. 2026) · Jan v0.8.8 (28 oct. 2026) · Open WebUI v0.14.3 (18 déc. 2026) · oMLX v0.8.9 (23 déc. 2026) · AnythingLLM v1.21.0 (11 déc. 2026) · Msty Studio 3.0.3 (25 déc. 2026) · Chatbox v1.25.2 (25 déc. 2026).',
          '**Apple Silicon uniquement :** LM Studio et oMLX, ainsi que les quatre apps plus récentes (Osaurus, MLX Studio, Nativ et Ekorbia, selon les sites de leurs éditeurs). Les Mac Intel exécutent encore Ollama (CPU seul) et AnythingLLM.',
          '**Exécutent des modèles sur votre Mac :** LM Studio, Ollama, Jan, oMLX, AnythingLLM (moteur intégré), Open WebUI Desktop (moteur llama.cpp facultatif) et Msty (moteurs d’inférence locaux, selon sa [page de tarifs](https://msty.ai/pricing)). **Proposent aussi des modèles ou fournisseurs cloud :** Jan, Ollama (modèles cloud facultatifs), Msty, Chatbox, Open WebUI, AnythingLLM.',
          '**Aucun benchmark :** PromptQuorum n’a pas mesuré les tokens par seconde de ces apps sur Mac ; ce guide compare des faits issus de sources officielles.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Quelle app Mac installer en premier ?',
        content:
          '**Commencez par LM Studio si vous voulez une fenêtre, un navigateur de modèles et pas de terminal ; commencez par Ollama si la ligne de commande vous convient ou si vous avez besoin d’une API locale pour d’autres outils.** Les deux sont gratuits et exécutent les modèles sur votre Mac. Ajoutez ensuite Open WebUI ou AnythingLLM si vous voulez une interface navigateur ou un chat de documents sur les mêmes modèles.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pour la plupart des utilisateurs de Mac en 2026, installez LM Studio (gratuit, Apple Silicon, macOS 14+) avec un petit modèle ; utilisez Ollama si vous préférez le terminal ou avez besoin d’une API locale.',
          },
          {
            type: 'plain-terms',
            text: 'LM Studio est une app Mac ordinaire avec des boutons. Ollama est un service d’arrière-plan que vous pilotez depuis le terminal ou d’autres apps. Choisissez celle qui correspond à votre façon de travailler ; vous pouvez installer les deux.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau comparatif des apps Mac',
        content:
          '**Les huit apps principales diffèrent sur trois points : la façon de les utiliser (fenêtre, terminal ou navigateur), la possibilité d’accéder à des modèles cloud et les Mac pris en charge.** Loci figure en dernier comme ajout récent ; ses affirmations sur les agents et la vitesse viennent de l’éditeur et n’ont pas été testées par PromptQuorum.',
        columns: ['App', 'Coût / licence', 'Configuration Mac', 'Interface', 'Idéal pour'],
        rows: [
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Coût / licence': 'Gratuit (code fermé)', 'Configuration Mac': 'Apple Silicon, macOS 14+', 'Interface': 'App de bureau', 'Idéal pour': 'Première installation' },
          { 'App': '[Ollama](https://ollama.com)', 'Coût / licence': 'Gratuit (MIT)', 'Configuration Mac': 'macOS 14+ ; Intel : CPU seul', 'Interface': 'CLI, API, app', 'Idéal pour': 'Développeurs, API locale' },
          { 'App': '[Jan](https://jan.ai)', 'Coût / licence': 'Gratuit (open source)', 'Configuration Mac': 'macOS 13.6+ (README)', 'Interface': 'App de bureau', 'Idéal pour': 'Chat open source' },
          { 'App': '[Msty](https://msty.ai)', 'Coût / licence': 'Freemium (licences payantes)', 'Configuration Mac': 'Apple Silicon ou Intel ; macOS minimum non indiqué', 'Interface': 'App de bureau', 'Idéal pour': 'Chat multi-modèles' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Coût / licence': 'Gratuit (MIT)', 'Configuration Mac': 'macOS 13.3+, Apple Silicon ou Intel', 'Interface': 'App de bureau, web', 'Idéal pour': 'Chat avec documents' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Coût / licence': 'Gratuit (BSD modifiée)', 'Configuration Mac': 'Tout Mac via navigateur', 'Interface': 'Navigateur (Docker/pip)', 'Idéal pour': 'Interface de chat web' },
          { 'App': '[oMLX](https://omlx.ai)', 'Coût / licence': 'Gratuit (Apache-2.0)', 'Configuration Mac': 'Apple Silicon, macOS 15+', 'Interface': 'App Mac, serveur', 'Idéal pour': 'Inférence MLX' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Coût / licence': 'Gratuit (GPL-3.0)', 'Configuration Mac': 'macOS 11+, Apple Silicon ou Intel', 'Interface': 'App de bureau, web', 'Idéal pour': 'Client léger' },
          { 'App': '[Loci](https://askloci.ai)', 'Coût / licence': 'Gratuit (licence propriétaire)', 'Configuration Mac': 'macOS 26.2+', 'Interface': 'App de bureau, MCP/API', 'Idéal pour': 'Assistant hors ligne' },
        ],
        note:
          'La configuration Mac requise provient de la documentation de chaque projet. Quand un projet n’en publie pas, le tableau le dit au lieu de deviner.',
      },
      lmstudio: {
        id: 'lmstudio',
        title: 'LM Studio : l’app graphique la plus simple',
        content:
          '**LM Studio est le choix pour exécuter un modèle sur Mac dans une fenêtre d’app normale.** Il inclut un navigateur de modèles, une vue de chat et un mode serveur local. Analyse complète : [test de LM Studio](/fr/power-local-llm/lm-studio-review).',
        items: [
          '**Ce que c’est :** une app graphique gratuite pour modèles locaux ; le site de LM Studio décrit son runtime comme MLX et llama.cpp sous le capot. Elle est à code fermé et gratuite pour un usage personnel et professionnel.',
          '**Dernière version :** 0.4.32, 19 déc. 2026 ([source](https://lmstudio.ai/changelog/lmstudio)).',
          '**Configuration Mac :** un Mac Apple Silicon (la documentation cite M1 à M4) et macOS 14 ou plus récent, d’après la page des exigences système de LM Studio. Les Mac Intel ne sont pas pris en charge.',
          '**Idéal pour :** les débutants qui veulent parcourir, télécharger et discuter sans terminal.',
        ],
      },
      ollama: {
        id: 'ollama',
        title: 'Ollama : ligne de commande, API et app de bureau',
        content:
          '**Ollama est le choix des utilisateurs du terminal et de tout ce qui a besoin d’une API de modèles locale.** Il tourne comme service d’arrière-plan avec une ligne de commande, une API HTTP et une app de bureau. Analyse complète : [analyse d’Ollama](/fr/power-local-llm/ollama-review). Guide d’installation : [Ollama sur Mac](/fr/local-llms/ollama-on-mac-apple-silicon-setup-2026).',
        items: [
          '**Ce que c’est :** un runtime sous licence MIT. Installation en montant l’image disque ou avec Homebrew (`brew install ollama` ; la formule existe dans Homebrew).',
          '**Dernière version :** v0.40.26, 24 déc. 2026 ([source](https://github.com/ollama/ollama/releases)).',
          '**Configuration Mac :** macOS Sonoma (14) ou plus récent ; les puces Apple M bénéficient du CPU et du GPU, les Mac Intel tournent sur le CPU seul (documentation macOS d’Ollama).',
          '**Moteur :** les notes de version d’Ollama v0.40.0 (25 sept. 2026) indiquent que, sur Apple Silicon, les architectures de modèles prises en charge par le runtime MLX s’exécutent automatiquement sur MLX ([notes de version](https://github.com/ollama/ollama/releases/tag/v0.40.0)).',
          '**Longueur de contexte :** la documentation d’Ollama fixe la longueur de contexte par défaut selon la VRAM disponible, 4k tokens en dessous de 24 GiB ; si de longs prompts sont tronqués, consultez la [documentation sur la longueur de contexte](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx).',
          '**Modèles cloud :** Ollama peut aussi exécuter des modèles cloud. Pour que tout reste sur votre Mac, désactivez les fonctions cloud avec `OLLAMA_NO_CLOUD=1` ou `disable_ollama_cloud` dans `~/.ollama/server.json` ([FAQ d’Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).',
          '**Idéal pour :** les développeurs, les scripts et comme backend d’Open WebUI ou d’autres apps de chat.',
        ],
      },
      jan: {
        id: 'jan',
        title: 'Jan : app de chat open source',
        content:
          '**Jan est une app de chat de bureau gratuite et open source qui exécute les modèles en local.** Elle se présente comme un assistant de chat et télécharge les modèles pour vous. Analyse complète : [analyse de Jan](/fr/power-local-llm/jan-review).',
        items: [
          '**Ce que c’est :** une app de bureau open source (licence dérivée d’Apache 2.0) avec un téléchargement macOS universel.',
          '**Dernière version :** v0.8.8, 28 oct. 2026 ([source](https://github.com/janhq/jan/releases)).',
          '**Configuration Mac :** son README indique macOS 13.6 ou plus récent, avec environ 8 Go de RAM pour les modèles 3B et 16 Go pour les modèles 7B. Ces chiffres correspondent à la mémoire totale du Mac, macOS compris : un modèle 3B tient sur un Mac de 8 à 16 Go, un modèle 7B demande 16 Go.',
          '**Idéal pour :** ceux qui veulent une alternative open source à un assistant de chat hébergé.',
        ],
      },
      msty: {
        id: 'msty',
        title: 'Msty : chat multi-modèles',
        content:
          '**Msty est une app de chat qui peut dialoguer avec des modèles locaux et des fournisseurs cloud dans la même fenêtre.** Elle propose une offre gratuite et des licences payantes. Analyse complète : [analyse de Msty](/fr/power-local-llm/msty-review).',
        items: [
          '**Ce que c’est :** un client de chat de bureau de CloudStack, LLC ; le journal des modifications est publié sur [msty.ai](https://msty.ai). Il est freemium.',
          '**Dernière version :** Msty Studio 3.0.3, 25 déc. 2026 ([source](https://msty.ai/changelog)).',
          '**Configuration Mac :** le [guide d’installation](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade) propose une version pour Apple Silicon et une pour les Mac Intel ; il n’indique aucune version minimale de macOS.',
          '**Coût :** l’offre Free est réservée à un usage personnel non commercial ([tarifs](https://msty.ai/pricing)) ; selon les [conditions d’utilisation](https://msty.ai/terms/), les activités professionnelles qui génèrent des revenus exigent une licence payante.',
          '**Idéal pour :** ceux qui veulent une seule interface pour plusieurs fournisseurs et modèles.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM : chat avec vos documents',
        content:
          '**AnythingLLM est le bon choix pour poser des questions sur vos propres fichiers.** Il intègre une base vectorielle et un chat de documents. Analyse complète : [analyse d’AnythingLLM](/fr/power-local-llm/anythingllm-review).',
        items: [
          '**Ce que c’est :** une app sous licence MIT avec une version de bureau et une version Docker ; elle peut utiliser des modèles locaux ou des fournisseurs cloud.',
          '**Dernière version :** v1.21.0, 11 déc. 2026 ([source](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          '**Configuration Mac :** la version de bureau v1.21.0 et les suivantes exigent macOS 13.3 ou plus récent, avec des installateurs distincts pour Apple Silicon et Mac Intel (page d’installation macOS officielle).',
          '**Idéal pour :** les questions-réponses privées sur documents depuis un portable.',
        ],
      },
      openwebui: {
        id: 'openwebui',
        title: 'Open WebUI : interface de chat dans le navigateur',
        content:
          '**Open WebUI offre une interface web de style ChatGPT pour les modèles locaux ; la version serveur web n’exécute pas elle-même de modèles.** Associez-la à Ollama ou utilisez Open WebUI Desktop avec son moteur llama.cpp facultatif.',
        items: [
          '**Ce que c’est :** une app web auto-hébergée, installée avec Docker ou pip. Depuis la v0.6.6, elle utilise une licence BSD-3-Clause modifiée avec une clause de marque, que le projet dit non approuvée par l’OSI ([page de licence](https://docs.openwebui.com/license)) ; son usage reste gratuit.',
          '**Dernière version :** v0.14.3, 18 déc. 2026 ([source](https://github.com/open-webui/open-webui/releases)).',
          '**Configuration Mac :** rien au-delà de Docker ou Python ; tout Mac avec un navigateur peut l’ouvrir, et les modèles tournent dans le backend connecté. Le projet publie aussi [Open WebUI Desktop](https://github.com/open-webui/desktop) (macOS 12 ou plus récent, Apple Silicon et Intel), qui installe et lance Open WebUI pour vous. Desktop propose aussi un moteur llama.cpp intégré facultatif ([journal des modifications](https://github.com/open-webui/desktop/blob/main/CHANGELOG.md)).',
          '**Idéal pour :** une interface navigateur pour un ou plusieurs utilisateurs au-dessus d’Ollama.',
        ],
      },
      omlx: {
        id: 'omlx',
        title: 'oMLX : serveur d’inférence MLX pour Apple Silicon',
        content:
          '**oMLX s’adresse à ceux qui veulent le framework MLX d’Apple derrière un serveur local et une app Mac.** Analyse complète : [test d’oMLX](/fr/power-local-llm/omlx-review). Contexte : [MLX, Ollama et llama.cpp sur Mac](/fr/local-llms/mlx-vs-ollama-vs-llama-cpp-mac).',
        items: [
          '**Ce que c’est :** un serveur d’inférence basé sur MLX sous Apache-2.0, avec une app macOS qui installe un petit raccourci en ligne de commande.',
          '**Dernière version :** v0.8.9, 23 déc. 2026 ([source](https://github.com/jundot/omlx/releases)).',
          '**Configuration Mac :** Apple Silicon (M1 à M5) et macOS 15.0 ou plus récent (README du projet).',
          '**Idéal pour :** l’inférence native Apple et les agents de code locaux.',
        ],
      },
      chatbox: {
        id: 'chatbox',
        title: 'Chatbox : client léger',
        content:
          '**Chatbox est un petit client de chat multiplateforme pour modèles locaux et cloud.** Analyse complète : [analyse de Chatbox](/fr/local-llms/chatbox-review).',
        items: [
          '**Ce que c’est :** un client de bureau et web ; la Community Edition est publiée en open source sous GPL-3.0. La version 1.25.0 a ajouté sur ordinateur une page de réglages « modèles locaux » qui détecte les modèles Ollama et LM Studio.',
          '**Dernière version :** v1.25.2, 25 déc. 2026 ([source](https://github.com/chatboxai/chatbox/releases)).',
          '**Configuration Mac :** macOS 11 (Big Sur) ou plus récent, sur Apple Silicon ou Intel (README du projet).',
          '**Offres payantes :** l’éditeur vend aussi des offres Chatbox AI hébergées (Free, Lite, Pro et Pro+ sur sa [page de tarifs](https://chatboxai.app/en/pricing)). Cette page ne dit pas si les modèles locaux ou vos propres clés d’API nécessitent une offre ; la [page d’accueil](https://chatboxai.app) de l’éditeur dit que vous pouvez utiliser votre propre clé d’API ou vous abonner à Chatbox AI pour des modèles hébergés, et commencer gratuitement, mais elle ne mentionne pas les modèles locaux. La Community Edition sous GPL-3.0 est open source.',
          '**Idéal pour :** un client léger relié à un serveur Ollama ou LM Studio.',
        ],
      },
      loci: {
        id: 'loci',
        title: 'Loci : assistant hors ligne avec interface d’agents sur Mac',
        content:
          '**Loci est un assistant IA hors ligne gratuit pour iPhone, Android, Mac et Windows ; son app Mac peut aussi proposer des modèles locaux aux agents de code.** Analyse complète : [analyse de Loci](/fr/power-local-llm/loci-ai-review-offline-local-ai).',
        items: [
          '**Ce que c’est :** une app de Loci AI, Inc. qui exécute les modèles sur l’appareil et qui est gratuite selon l’éditeur ; ses [conditions d’utilisation](https://askloci.ai/terms) accordent une licence personnelle et limitée et interdisent la copie, la modification et la rétro-ingénierie. Selon l’éditeur, le chat écrit continue de fonctionner hors ligne une fois un modèle téléchargé ; le téléchargement des modèles et la recherche web optionnelle exigent une connexion. Sur Mac, elle télécharge des modèles ouverts (le site cite Gemma, Qwen, Llama et Phi) ; le modèle système d’Apple n’est pas confirmé. Elle est disponible sur le Mac App Store et en téléchargement direct sur [askloci.ai](https://askloci.ai).',
          '**Dernière version :** Mac App Store v2.1.9, 25 nov. 2026 ([fiche Mac](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)) ; téléchargement direct v2.3.6 (cask Homebrew mis à jour le 24 déc. 2026, [source](https://github.com/askloci/homebrew-tap/blob/main/Casks/loci.rb)) ; iOS v1.3.45, 25 nov. 2026 ([fiche iOS](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)).',
          '**Configuration Mac :** macOS 26.2 ou plus récent (fiche du Mac App Store). Selon la [page agents de Loci](https://askloci.ai/agents), l’interface avec les agents de code exige Apple silicon et 8 Go de mémoire et figure uniquement dans le téléchargement direct, pas dans la version App Store. La [page Mac](https://askloci.ai/local-llm-mac/) de Loci indique que le téléchargement direct exige Apple silicon et ne prend pas en charge les Mac Intel, alors que la page agents mentionne la version App Store pour les Mac Intel, sans l’API d’agents ; les pages de l’éditeur se contredisent sur la prise en charge d’Intel.',
          '**Déclaré par l’éditeur, non testé :** Michael Waldman, fondateur et PDG de Loci AI, Inc., a indiqué à PromptQuorum que Loci dispose de son propre moteur d’inférence (jusqu’à 7× plus rapide que llama.cpp sur certains modèles), d’un harnais d’agents et de connexions à des messageries. La [page de messagerie](https://askloci.ai/chat/) de Loci (lue le 26 déc. 2026) indique que Loci arrive bientôt sur iMessage, Discord, Slack, Telegram, WhatsApp et d’autres services et propose une liste d’attente ; ces connexions de messagerie ne sont donc pas confirmées. PromptQuorum n’a pas testé ces affirmations ni mesuré la vitesse sur Mac.',
          '**Idéal pour :** un assistant hors ligne simple qui fonctionne aussi sur téléphone, et les utilisateurs de Mac qui veulent essayer de laisser un agent de code utiliser un modèle local.',
        ],
      },
      newerApps: {
        id: 'newer-apps',
        title: 'Apps Apple Silicon plus récentes : Osaurus, MLX Studio, Nativ et Ekorbia',
        content:
          '**Quatre apps plus récentes exécutent des modèles sur les Mac Apple Silicon : Osaurus, MLX Studio, Nativ et Ekorbia.** Chacune a une analyse PromptQuorum : [analyse d’Osaurus](/fr/power-local-llm/osaurus-ai-review), [analyse de MLX Studio](/fr/power-local-llm/mlx-studio-review), [analyse de Nativ](/fr/power-local-llm/nativ-review), [analyse d’Ekorbia](/fr/power-local-llm/ekorbia-review). Les informations ci-dessous viennent du site ou du dépôt de chaque éditeur ; PromptQuorum n’a pas testé ces apps.',
        columns: ['App', 'Coût / licence', 'Configuration Mac', 'Interface', 'Idéal pour'],
        rows: [
          { 'App': '[Osaurus](https://osaurus.ai)', 'Coût / licence': 'Gratuit (MIT)', 'Configuration Mac': 'Apple Silicon, macOS 15.5+', 'Interface': 'App Mac', 'Idéal pour': 'Modèles MLX locaux, cloud en option' },
          { 'App': '[MLX Studio](https://mlx.studio)', 'Coût / licence': 'Gratuit (moteur : Apache-2.0)', 'Configuration Mac': 'Apple Silicon (M1–M5), macOS 14.5+', 'Interface': 'App Mac, API locale', 'Idéal pour': 'Modèles MLX avec API locale' },
          { 'App': '[Nativ](https://runnativ.ai)', 'Coût / licence': 'Gratuit (MIT)', 'Configuration Mac': 'Apple Silicon, macOS 26+', 'Interface': 'App Mac', 'Idéal pour': 'Chat hors ligne avec modèles MLX locaux' },
          { 'App': '[Ekorbia](https://ekorbia.com)', 'Coût / licence': 'Gratuit (MIT)', 'Configuration Mac': 'Apple Silicon, macOS 12+', 'Interface': 'App de bureau', 'Idéal pour': 'Petits modèles sur un Mac de 8 Go' },
        ],
        note:
          'Dernières versions GitHub, lues le 26 déc. 2026 : Osaurus 1.0.25 (22 déc. 2026), MLX Studio v1.6.105 (25 déc. 2026), Nativ v1.1.0 (16 déc. 2026), Ekorbia v0.9.0 (5 déc. 2026). La configuration Mac vient du README ou du site de chaque éditeur. Le libellé Apache-2.0 de MLX Studio est la licence de son moteur open source vMLX, selon le [dépôt vMLX](https://github.com/jjang-ai/vmlx).',
      },
      memory: {
        id: 'memory',
        title: 'De quelle mémoire votre Mac a-t-il besoin ?',
        content:
          '**La mémoire unifiée est la limite, quelle que soit l’app choisie.** L’app change l’interface, pas la mémoire dont un modèle a besoin.',
        items: [
          'Le README de Jan donne un repère : environ 8 Go de RAM pour les modèles 3B, 16 Go pour les modèles 7B et 32 Go pour les modèles 13B. Ces chiffres correspondent à la mémoire totale du Mac, macOS compris : un modèle 3B tient sur un Mac de 8 à 16 Go, un modèle 7B demande 16 Go.',
          'La page des exigences système de LM Studio recommande 16 Go de RAM ou plus sur un Mac et indique qu’un Mac de 8 Go peut fonctionner avec des modèles plus petits.',
          'Les grands modèles quantifiés demandent plus de mémoire ; consultez la fiche du modèle avant de le télécharger et laissez de la mémoire à macOS.',
          'Le format du modèle compte aussi : sur Apple Silicon, LM Studio exécute des modèles GGUF (llama.cpp) et MLX. Vérifiez le format proposé au téléchargement.',
          '**Voir ce qui occupe la mémoire :** `ollama ps` liste les modèles Ollama chargés ; [LLM Radar](/fr/power-local-llm/llm-radar-review), un moniteur en barre des menus que nous n’avons pas testé, affiche selon son éditeur les modèles chargés par plusieurs apps.',
          'Pour choisir le matériel selon le modèle de Mac, voir [Meilleur Mac pour l’IA locale](/fr/power-local-llm/best-mac-for-local-ai-2026) et [Meilleurs modèles Ollama pour Apple Silicon](/fr/local-llms/best-models-apple-silicon).',
        ],
      },
      macAppsByJob: {
        id: 'mac-apps-by-job',
        title: 'Apps Mac par usage',
        content:
          '**Pour un usage précis, ouvrez la liste Mac correspondante.** Chaque liste ci-dessous couvre une tâche sur Mac, de la dictée et de la traduction aux agents de code et à la génération d’images.',
        items: [
          '[Meilleures applis locales pour discuter avec ses documents sur Mac : 8 choix pour interroger ses fichiers sur un Mac](/fr/power-local-llm/best-local-chat-with-documents-apps-for-mac)',
          '[Meilleurs frameworks RAG locaux pour Mac : 8 choix à installer et sur lesquels construire](/fr/power-local-llm/best-local-rag-frameworks-for-mac)',
          '[Meilleurs assistants de code IA locaux pour Mac : 8 choix pour VS Code, JetBrains, Zed et plus](/fr/power-local-llm/best-local-ai-code-assistants-for-mac)',
          '[Meilleurs agents de codage locaux en terminal pour Mac : 8 choix pour la ligne de commande sous macOS](/fr/power-local-llm/best-local-terminal-coding-agents-for-mac)',
          '[Meilleurs agents IA locaux pour Mac : 8 choix pour des tâches en plusieurs étapes sur votre Mac](/fr/power-local-llm/best-local-ai-agents-for-mac)',
          '[Meilleurs agents d’IA locale pour piloter un Mac : 8 choix qui voient, cliquent et tapent dans les apps Mac](/fr/power-local-llm/best-local-computer-use-agents-for-mac)',
          '[Meilleurs assistants personnels d’IA locale pour Mac : 8 choix pour Apple silicon et les apps Apple](/fr/power-local-llm/best-local-ai-personal-assistants-for-mac)',
          '[Meilleures applications de notes avec IA locale pour Mac : 8 choix pour notes, coffres et journaux](/fr/power-local-llm/best-local-ai-notes-apps-for-mac)',
          '[Meilleures applications d’écriture avec IA locale pour Mac : 8 choix pour la saisie assistée et les e-mails](/fr/power-local-llm/best-local-ai-writing-apps-for-mac)',
          '[Meilleures applications de recherche IA locale pour Mac : 8 choix pour retrouver fichiers, notes et e-mails sur un Mac](/fr/power-local-llm/best-local-ai-search-apps-for-mac)',
          '[Meilleurs outils de workflow IA locale pour Mac : 8 choix pour automatiser des tâches sur votre Mac](/fr/power-local-llm/best-local-ai-workflow-builders-for-mac)',
          '[Meilleures applications d’IA locale pour notes de réunion sur Mac : 8 choix pour les appels et les résumés](/fr/power-local-llm/best-local-ai-meeting-notes-apps-for-mac)',
          '[Meilleures applications de dictée vocale hors ligne pour Mac : 8 choix pour saisir à la voix dans n’importe quelle appli](/fr/power-local-llm/best-offline-dictation-apps-for-mac)',
          '[Meilleures applications de transcription hors ligne pour Mac : 8 choix pour fichiers, sous-titres et sous-titres en direct](/fr/power-local-llm/best-offline-speech-to-text-apps-for-mac)',
          '[Meilleur moteur TTS local pour Mac (2026) : ce qui utilise vraiment Apple Silicon](/fr/power-local-llm/best-local-tts-mac)',
          '[Meilleures applications de clonage de voix pour Mac : 8 choix pour cloner une voix sur votre propre Mac](/fr/power-local-llm/best-local-voice-cloning-apps-for-mac)',
          '[Meilleures applications de sous-titrage et de doublage pour Mac : 8 choix pour Apple silicon et Intel](/fr/power-local-llm/best-local-subtitle-dubbing-apps-for-mac)',
          '[Meilleures applications de traduction hors ligne pour Mac : 8 choix pour toute application, Safari et les livres](/fr/power-local-llm/best-offline-translation-apps-for-mac)',
          '[Meilleures applications OCR locales pour Mac : 8 choix pour captures d’écran, scans et PDF](/fr/power-local-llm/best-local-ocr-apps-for-mac)',
          '[Meilleures applications locales de génération d’images pour Mac : 8 choix selon la puce et macOS](/fr/power-local-llm/best-local-image-generation-apps-for-mac)',
          '[Meilleures applications locales de retouche photo et d’upscaling pour Mac : 8 choix selon la puce et macOS](/fr/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac)',
          '[Meilleures photothèques IA locales pour Mac : 8 choix pour rechercher et classer vos photos](/fr/power-local-llm/best-local-ai-photo-libraries-for-mac)',
          '[Meilleures applications de montage vidéo avec IA locale pour Mac : 8 choix pour sous-titres, clips et agrandissement](/fr/power-local-llm/best-local-ai-video-editing-apps-for-mac)',
          '[Meilleures applications de musique et d’audio en IA locale pour Mac : 8 choix pour chansons, stems et plug-ins](/fr/power-local-llm/best-local-ai-music-audio-apps-for-mac)',
          '[Meilleurs moteurs d’inférence LLM en local pour Mac : 8 choix pour Apple Silicon](/fr/power-local-llm/best-local-inference-engines-for-mac)',
          '[Meilleurs serveurs MCP locaux pour Mac : 8 choix pour le courrier, les notes, le code et les apps Mac](/fr/power-local-llm/best-local-mcp-servers-for-mac)',
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'Toutes les applications Mac du répertoire',
        content: 'Ce tableau liste chaque application Mac ayant une fiche PromptQuorum, regroupée par catégorie. Il se remplit depuis le répertoire : les nouvelles fiches apparaissent sans modification manuelle. Cliquez sur un nom pour ouvrir sa fiche.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        items: [
          '**Installer LM Studio ou oMLX sur un Mac Intel.** Les deux exigent Apple Silicon. Utilisez plutôt Ollama (CPU seul sur Intel) ou AnythingLLM.',
          '**Croire que le serveur web Open WebUI exécute les modèles.** Ce n’est que l’interface ; installez d’abord Ollama ou un autre backend, ou activez le moteur llama.cpp dans Open WebUI Desktop.',
          '**Supposer que toute app de chat est entièrement locale.** Jan, Msty, Chatbox, Open WebUI et AnythingLLM peuvent aussi se connecter à des fournisseurs cloud, et Ollama propose des modèles cloud facultatifs ; vérifiez le réglage du modèle ou du fournisseur avant d’envoyer du texte privé.',
          '**Télécharger un modèle plus gros que votre mémoire.** L’app l’installera, mais les réponses seront lentes ou échoueront. Commencez petit puis montez.',
          '**Installer cinq apps avec chacune son dossier de modèles.** Chaque app peut stocker sa propre copie du même modèle ; gardez une ou deux apps pour économiser de l’espace disque.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (dernière version 0.4.32, 19 déc. 2026 ; [notes de version](https://lmstudio.ai/changelog/lmstudio)).',
          'Ollama — [ollama.com](https://ollama.com) (dernière version v0.40.26, 24 déc. 2026 ; [notes de version](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (dernière version v0.8.8, 28 oct. 2026 ; [notes de version](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (dernière version Msty Studio 3.0.3, 25 déc. 2026 ; [notes de version](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (dernière version v1.21.0, 11 déc. 2026 ; [notes de version](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (dernière version v0.14.3, 18 déc. 2026 ; [notes de version](https://github.com/open-webui/open-webui/releases) ; [page de licence](https://docs.openwebui.com/license)).',
          'oMLX — [omlx.ai](https://omlx.ai) (dernière version v0.8.9, 23 déc. 2026 ; [notes de version](https://github.com/jundot/omlx/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (dernière version v1.25.2, 25 déc. 2026 ; [notes de version](https://github.com/chatboxai/chatbox/releases)).',
          'Loci — [askloci.ai](https://askloci.ai) (Mac App Store v2.1.9, 25 nov. 2026, macOS 26.2+ : [fiche Mac](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318) ; iOS v1.3.45, 25 nov. 2026 : [fiche iOS](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748) ; interface pour agents de code : [page agents](https://askloci.ai/agents) ; prise en charge d’Intel : [page Mac](https://askloci.ai/local-llm-mac/) ; messagerie : [page de messagerie](https://askloci.ai/chat/) ; licence : [conditions d’utilisation](https://askloci.ai/terms)).',
          'Exigences système de LM Studio — [lmstudio.ai/docs/app/system-requirements](https://lmstudio.ai/docs/app/system-requirements) (Apple Silicon, macOS 14).',
          'Documentation macOS d’Ollama — [github.com/ollama/ollama](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) (macOS 14+, puce M ou x86 CPU seul) et la [formule Homebrew](https://formulae.brew.sh/formula/ollama).',
          'README de Jan — [github.com/janhq/jan](https://github.com/janhq/jan) (macOS 13.6+, repères de RAM).',
          'README d’oMLX — [github.com/jundot/omlx](https://github.com/jundot/omlx) (macOS 15+, Apple Silicon, Apache-2.0).',
          'Installation macOS d’AnythingLLM — [docs.anythingllm.com](https://docs.anythingllm.com/installation-desktop/macos) (macOS 13.3+ pour la version de bureau v1.21.0 et suivantes ; installateurs Apple Silicon et Intel).',
          'README de Chatbox — [github.com/chatboxai/chatbox](https://github.com/chatboxai/chatbox) (macOS 11+, Apple Silicon et Intel).',
          'Accès réseau — [FAQ d’Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), [LM Studio : Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network), [README de PocketPal AI](https://github.com/a-ghorbani/PocketPal-AI).',
          'Apps Apple Silicon plus récentes — Osaurus ([osaurus.ai](https://osaurus.ai); [versions](https://github.com/osaurus-ai/osaurus/releases)), MLX Studio ([mlx.studio](https://mlx.studio); [versions](https://github.com/jjang-ai/vmlx/releases)), Nativ ([runnativ.ai](https://runnativ.ai); [versions](https://github.com/Neywa-Labs/nativ/releases)), Ekorbia ([ekorbia.com](https://ekorbia.com); [versions](https://github.com/ekorbia/ekorbia-desktop/releases)); données de version lues le 26 déc. 2026.',
          'Moteur et réglages d’Ollama — [notes de version v0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0) (MLX sur Apple Silicon), [documentation sur la longueur de contexte](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), [FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) (désactiver les fonctions cloud).',
          'Pages de tarifs et d’installation — [LM Studio : gratuit pour le travail](https://lmstudio.ai/blog/free-for-work), [tarifs Msty](https://msty.ai/pricing), [conditions d’utilisation de Msty](https://msty.ai/terms/), [guide d’installation de Msty](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade), [tarifs Chatbox](https://chatboxai.app/en/pricing).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quelle est la meilleure app d’IA locale pour Mac ?',
            a: 'LM Studio est la première app la plus simple (gratuite, Apple Silicon, macOS 14+). Ollama convient aux utilisateurs du terminal et aux développeurs. Jan est une bonne app de chat open source. Le meilleur choix dépend de ce que vous voulez : une fenêtre, une ligne de commande ou une interface navigateur.',
          },
          {
            q: 'Quelles sont les meilleures alternatives à LM Studio sur Mac ?',
            a: 'Ollama (ligne de commande et API), Jan (app de chat open source), Msty (chat multi-modèles), AnythingLLM (chat de documents) et Chatbox (client léger). Open WebUI est une interface navigateur qui s’associe à Ollama plutôt qu’un remplacement direct.',
          },
          {
            q: 'Puis-je installer Ollama avec Homebrew ?',
            a: 'Oui. Homebrew propose une formule ollama, donc `brew install ollama` fonctionne. Vous pouvez aussi monter l’image disque officielle et glisser Ollama dans Applications.',
          },
          {
            q: 'Ces apps fonctionnent-elles sur les Mac Intel ?',
            a: 'Certaines oui. LM Studio et oMLX exigent Apple Silicon, de même que les quatre apps plus récentes (Osaurus, MLX Studio, Nativ et Ekorbia). Ollama tourne sur les Mac Intel en mode CPU seul, et AnythingLLM publie un installateur Intel. La page Mac de Loci indique que son téléchargement direct ne prend pas en charge les Mac Intel, alors que sa page agents mentionne la version App Store pour les Mac Intel ; consultez d’abord la fiche du Mac App Store. Open WebUI fonctionne dans un navigateur, mais le backend connecté doit tourner quelque part.',
          },
          {
            q: 'Ces apps sont-elles gratuites ?',
            a: 'LM Studio, Ollama, Jan, AnythingLLM, Open WebUI, oMLX et Chatbox sont gratuits à télécharger ; Msty a une offre gratuite et des options payantes. Les licences diffèrent : Ollama et AnythingLLM sont sous MIT, oMLX sous Apache-2.0, Chatbox Community Edition sous GPL-3.0, LM Studio est à code fermé et Msty a ses propres conditions de licence.',
          },
          {
            q: 'Quelle app choisir pour discuter avec mes propres documents ?',
            a: 'AnythingLLM est conçu pour cela : un chat de documents avec base vectorielle intégrée. Open WebUI prend aussi en charge le chat de documents une fois relié à un backend comme Ollama.',
          },
          {
            q: 'Ai-je besoin d’Open WebUI si j’utilise déjà Ollama ?',
            a: 'Non. Ollama fonctionne dans le terminal et avec sa propre app de bureau. Open WebUI ajoute à Ollama une interface navigateur, plusieurs utilisateurs et des fonctions supplémentaires.',
          },
          {
            q: 'Un LLM local fonctionne-t-il hors ligne sur Mac ?',
            a: 'Oui pour les modèles déjà téléchargés. LM Studio, Ollama, Jan, oMLX, AnythingLLM (moteur intégré), Open WebUI Desktop (moteur llama.cpp facultatif) et Msty (moteurs d’inférence locaux, selon sa page de tarifs) peuvent exécuter des modèles sur votre Mac. Les modèles cloud, les fournisseurs cloud et la recherche web exigent une connexion internet.',
          },
          {
            q: 'De combien de RAM ai-je besoin ?',
            a: 'Cela dépend du modèle, pas de l’app. Le README de Jan suggère environ 8 Go de RAM pour les modèles 3B et 16 Go pour les modèles 7B. Ces chiffres correspondent à la mémoire totale du Mac, macOS compris : un modèle 3B tient sur un Mac de 8 à 16 Go, un modèle 7B demande 16 Go. Les modèles plus grands en demandent plus ; consultez chaque fiche de modèle.',
          },
          {
            q: 'Puis-je exécuter Llama ou d’autres LLM en local sur un MacBook Pro ?',
            a: 'Oui, si le modèle tient dans votre mémoire unifiée. LM Studio exige Apple Silicon et macOS 14 ou plus récent ; Ollama exige macOS 14 ou plus récent et fonctionne aussi sur les Mac Intel, sur le processeur seul. Commencez par un petit modèle.',
          },
          {
            q: 'Quelles sont les alternatives à Ollama sur Mac ?',
            a: 'LM Studio pour une app graphique, Jan pour une app de chat open source et oMLX pour un serveur MLX sur Apple Silicon avec macOS 15 ou plus récent. Le serveur web Open WebUI seul n’est pas une alternative, car il lui faut un backend de modèles ; Open WebUI Desktop peut exécuter des modèles avec son moteur llama.cpp facultatif.',
          },
          {
            q: 'Quelle app est un moteur de LLM local léger pour Mac ?',
            a: 'Si vous n’avez pas besoin d’une fenêtre de chat, lancez Ollama depuis le terminal. Chatbox est un petit client de chat relié à un serveur Ollama ou LM Studio ; il n’exécute pas de modèle à lui seul. PromptQuorum n’a pas mesuré la consommation mémoire de ces apps.',
          },
          {
            q: 'Une app pour téléphone peut-elle utiliser les modèles de mon Mac ?',
            a: 'Ollama et LM Studio peuvent ouvrir leur API aux autres appareils du réseau local si vous l’activez ; par défaut, Ollama n’est accessible que depuis le Mac. PocketPal AI annonce une option de serveur distant. PromptQuorum n’a pas testé cette combinaison. À utiliser uniquement sur un réseau de confiance.',
          },
          {
            q: 'Quel est le meilleur LLM local pour Mac ?',
            a: 'Cela dépend de votre mémoire, pas de l’app. Comme repère, le README de Jan indique environ 8 Go de RAM pour les modèles 3B, 16 Go pour les modèles 7B et 32 Go pour les modèles 13B. Installez d’abord LM Studio ou Ollama, puis choisissez un modèle adapté ; le guide « Meilleurs modèles Ollama pour Apple Silicon » classe les modèles par taille de mémoire.',
          },
          {
            q: 'Quelle est la meilleure façon d’exécuter un LLM local sur Mac ?',
            a: 'Pour la plupart des gens, LM Studio : installez l’app, téléchargez-y un petit modèle et commencez à discuter. Si vous préférez le terminal, installez Ollama avec `brew install ollama` ou l’image disque, puis lancez un modèle avec `ollama run` suivi du nom du modèle. LM Studio exige Apple Silicon ; Ollama fonctionne aussi sur les Mac Intel, uniquement sur le CPU.',
          },
          {
            q: 'Ollama utilise-t-il MLX sur Mac ?',
            a: 'Sur Apple Silicon, oui, pour les modèles pris en charge. Les notes de version d’Ollama v0.40.0 (25 sept. 2026) indiquent que les architectures prises en charge par le runtime MLX s’exécutent automatiquement sur MLX. PromptQuorum n’a pas mesuré la différence de vitesse. Les Mac Intel exécutent Ollama sur le CPU uniquement.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Meilleur Mac pour l’IA locale](/fr/power-local-llm/best-mac-for-local-ai-2026) — quel Mac choisir pour les modèles locaux.',
          '[Ollama sur Mac : installation sur Apple Silicon](/fr/local-llms/ollama-on-mac-apple-silicon-setup-2026) — installation et premier modèle.',
          '[MLX, Ollama et llama.cpp sur Mac](/fr/local-llms/mlx-vs-ollama-vs-llama-cpp-mac) — comparaison des moteurs.',
          '[Meilleurs modèles Ollama pour Apple Silicon](/fr/local-llms/best-models-apple-silicon) — modèles selon la mémoire.',
          '[LM Studio, Jan et GPT4All](/fr/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — comparaison des apps de bureau.',
          '[Meilleures interfaces LLM locales](/fr/local-llms/best-local-llm-frontends) — interfaces de chat navigateur et bureau pour Ollama.',
          '[Meilleures apps LLM locales pour iPhone](/fr/power-local-llm/best-local-llm-apps-iphone) — l’équivalent pour iPhone.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — toutes les apps LLM locales, filtrables par Mac.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: '2026年Mac本地LLM应用推荐：LM Studio、Ollama及替代方案对比',
    seoTitle: 'Mac本地LLM推荐2026：LM Studio、Ollama',
    intro:
      '本文对比2026年在Mac上运行LLM的八款应用：LM Studio、Ollama、Jan、Msty、AnythingLLM、Open WebUI、oMLX和Chatbox。内容涵盖费用、许可证、Mac系统要求和各自擅长的场景，每款应用的最新版本均取自官方来源。推荐依据各开发者的文档；PromptQuorum没有为本页运行这些应用。',
    metaDescription:
      '对比Mac本地LLM应用：LM Studio、Ollama及Jan、Msty、AnythingLLM、Open WebUI、oMLX、Chatbox等替代方案。费用、许可证与macOS要求。',
    heroImage: '/images/best-local-llm-apps-mac-hero-zh.webp',
    twitterDescription:
      '2026年Mac本地LLM应用：LM Studio（最简单的图形界面）、Ollama（命令行与API）、Jan、Msty、AnythingLLM（文档）、Open WebUI、oMLX（MLX）、Chatbox。',
    audience:
      '想在自己的Mac上运行AI模型的用户，从挑选第一款应用的新手，到需要本地API的开发者。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Beginner',
    primaryTerm: 'Mac本地LLM应用',
    targetKeywords: [
      'mac 本地ai工具',
      'mac 本地llm应用',
      'lm studio 替代 mac',
      'ollama mac',
      'mac 运行llm',
      'homebrew llm',
      '本地ai软件 mac',
      'mac llm 图形界面',
      'mac 本地模型',
      'mac llm',
      'ollama 替代 mac',
    ],
    leadAnswerBlock:
      '**对大多数Mac用户来说，先安装LM Studio（免费图形应用，Apple Silicon，macOS 14及以上）并下载一个小模型；想用命令行和本地API就选Ollama，想要开源聊天应用就选Jan。** AnythingLLM、Open WebUI、Msty、oMLX和Chatbox分别覆盖文档、浏览器访问、多模型聊天、MLX推理和轻量客户端。',
    quickAnswerTop: {
      zh: {
        question: '2026年Mac上最好的本地LLM应用是什么？',
        answer:
          'LM Studio是最容易上手的选择：免费图形应用，需要Apple Silicon的Mac和macOS 14或更高版本，内置模型浏览器。Ollama适合终端用户和开发者（MIT，macOS 14及以上，可用Homebrew一行安装）。Jan是免费的开源聊天应用。其余五款分别面向文档（AnythingLLM）、浏览器界面（Open WebUI）、多模型聊天（Msty）、Apple MLX推理（oMLX）和轻量客户端（Chatbox）。',
        bullets: [
          'LM Studio——免费图形应用，仅限Apple Silicon，macOS 14及以上。最容易的首次安装。',
          'Ollama——MIT，macOS 14及以上，支持Apple M系列芯片的GPU（Intel Mac仅CPU）。命令行、本地API和桌面应用。',
          'Jan——免费开源桌面聊天应用，在Mac上运行模型。',
          'AnythingLLM——MIT，提供Apple Silicon和Intel桌面安装包；可与自己的文档聊天。',
          'Open WebUI——浏览器聊天界面，连接Ollama等后端；用Docker或pip安装。',
          'oMLX——Apache-2.0，仅限Apple Silicon，macOS 15及以上；基于MLX的推理服务器，附Mac应用。',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '快速事实', anchor: '#quick-facts' },
      { label: '应该先安装哪款Mac应用？', anchor: '#which-app' },
      { label: 'Mac应用对比表', anchor: '#comparison-table' },
      { label: 'LM Studio：最简单的图形应用', anchor: '#lmstudio' },
      { label: 'Ollama：命令行、API与桌面应用', anchor: '#ollama' },
      { label: 'Jan：开源聊天应用', anchor: '#jan' },
      { label: 'Msty：多模型聊天', anchor: '#msty' },
      { label: 'AnythingLLM：与你的文档聊天', anchor: '#anythingllm' },
      { label: 'Open WebUI：浏览器聊天界面', anchor: '#openwebui' },
      { label: 'oMLX：面向Apple Silicon的MLX推理服务器', anchor: '#omlx' },
      { label: 'Chatbox：轻量客户端', anchor: '#chatbox' },
      { label: 'Loci：带Mac代理接口的离线助手', anchor: '#loci' },
      { label: '较新的Apple Silicon应用：Osaurus、MLX Studio、Nativ、Ekorbia', anchor: '#newer-apps' },
      { label: '你的Mac需要多少内存？', anchor: '#memory' },
      { label: '按用途选Mac应用', anchor: '#mac-apps-by-job' },
      { label: '目录中的全部Mac应用', anchor: '#all-apps' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '来源', anchor: '#sources' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**在Mac上，LM Studio是最容易上手的选择。** 免费图形应用，内置模型浏览器；需要Apple Silicon的Mac和macOS 14或更高版本（LM Studio文档）。',
          '**Ollama适合终端用户和开发者。** MIT许可证，macOS 14及以上，使用Apple M系列芯片的GPU（Intel Mac仅CPU），可通过磁盘映像或`brew install ollama`安装。',
          '**Jan是开源聊天应用。** 免费桌面应用，在本地运行模型；其README列出macOS 13.6或更高版本。',
          '**AnythingLLM适合处理自己的文档。** MIT许可证，提供Apple Silicon和Intel Mac的桌面安装包，内置文档聊天。',
          '**Open WebUI首先是一个浏览器界面。** Web服务器版（Docker或pip）连接Ollama等后端；独立的Open WebUI Desktop应用还可以用可选的内置llama.cpp引擎运行模型。',
          '**Msty和Chatbox是多服务商聊天客户端。** 两者都能使用本地模型和云服务商；如果在意隐私，请检查服务商设置。',
          '**oMLX面向Apple Silicon上基于MLX的推理。** Apache-2.0服务器，附Mac应用；需要macOS 15或更高版本。',
          '**决定模型大小的是内存，不是应用。** Jan的README列出3B模型约需8 GB内存、7B模型约需16 GB；本列表中的任何应用都受同样的限制。这些数字是整台 Mac 的总内存（已包含 macOS）：3B模型适合8–16 GB的Mac，7B模型需要16 GB。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**对比的应用：** LM Studio、Ollama、Jan、Msty、AnythingLLM、Open WebUI、oMLX、Chatbox；另外单独列出Loci和四款较新的Apple Silicon应用（Osaurus、MLX Studio、Nativ、Ekorbia）。',
          '**最新上游版本：** LM Studio 0.4.32（2026年12月19日）· Ollama v0.40.26（2026年12月24日）· Jan v0.8.8（2026年10月28日）· Open WebUI v0.14.3（2026年12月18日）· oMLX v0.8.9（2026年12月23日）· AnythingLLM v1.21.0（2026年12月11日）· Msty Studio 3.0.3（2026年12月25日）· Chatbox v1.25.2（2026年12月25日）。',
          '**仅限Apple Silicon：** LM Studio和oMLX，以及四款较新的应用（Osaurus、MLX Studio、Nativ和Ekorbia，据各开发者网站）。Intel Mac仍可运行Ollama（仅CPU）和AnythingLLM。',
          '**可在Mac上运行模型：** LM Studio、Ollama、Jan、oMLX、AnythingLLM（内置引擎）、Open WebUI Desktop（可选的llama.cpp引擎）和Msty（本地推理引擎，据其[定价页](https://msty.ai/pricing)）。**同时提供云端模型或服务商：** Jan、Ollama（可选云端模型）、Msty、Chatbox、Open WebUI、AnythingLLM。',
          '**没有基准测试：** PromptQuorum没有测量这些应用在Mac上的每秒token数；本文对比的是官方来源中的事实。',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '应该先安装哪款Mac应用？',
        content:
          '**想要窗口、模型浏览器又不想用终端，就从LM Studio开始；习惯命令行，或需要给其他工具提供本地API，就从Ollama开始。** 两者都免费，模型都在你的Mac上运行。之后如果想在同一批模型上加浏览器界面或文档聊天，再添加Open WebUI或AnythingLLM。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '2026年对大多数Mac用户来说，先装LM Studio（免费，Apple Silicon，macOS 14及以上）并下载小模型；偏好终端或需要本地API时用Ollama。',
          },
          {
            type: 'plain-terms',
            text: 'LM Studio是带按钮的普通Mac应用。Ollama是后台服务，通过终端或其他应用来操作。选择适合你工作方式的即可，两个也可以都装。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Mac应用对比表',
        content:
          '**八款主要应用在三个方面不同：使用方式（窗口、终端还是浏览器）、能否连接云端模型，以及支持哪些Mac。** Loci作为新增应用列在最后；其代理和速度方面的说法来自开发者，PromptQuorum未做测试。',
        columns: ['应用', '费用/许可证', 'Mac要求', '界面', '最适合'],
        rows: [
          { '应用': '[LM Studio](https://lmstudio.ai)', '费用/许可证': '免费（闭源）', 'Mac要求': 'Apple Silicon，macOS 14+', '界面': '桌面应用', '最适合': '最容易的首次安装' },
          { '应用': '[Ollama](https://ollama.com)', '费用/许可证': '免费（MIT）', 'Mac要求': 'macOS 14+；Intel仅CPU', '界面': '命令行、API、应用', '最适合': '开发者、本地API' },
          { '应用': '[Jan](https://jan.ai)', '费用/许可证': '免费（开源）', 'Mac要求': 'macOS 13.6+（README）', '界面': '桌面应用', '最适合': '开源聊天' },
          { '应用': '[Msty](https://msty.ai)', '费用/许可证': '免费增值（含付费许可）', 'Mac要求': 'Apple Silicon或Intel版；未列出最低macOS', '界面': '桌面应用', '最适合': '多模型聊天' },
          { '应用': '[AnythingLLM](https://anythingllm.com)', '费用/许可证': '免费（MIT）', 'Mac要求': 'macOS 13.3+，Apple Silicon或Intel', '界面': '桌面应用、网页', '最适合': '与文档聊天' },
          { '应用': '[Open WebUI](https://openwebui.com)', '费用/许可证': '免费（修改版BSD）', 'Mac要求': '浏览器即可，任何Mac', '界面': '浏览器（Docker/pip）', '最适合': '浏览器聊天界面' },
          { '应用': '[oMLX](https://omlx.ai)', '费用/许可证': '免费（Apache-2.0）', 'Mac要求': 'Apple Silicon，macOS 15+', '界面': 'Mac应用、服务器', '最适合': 'MLX推理' },
          { '应用': '[Chatbox](https://chatboxai.app)', '费用/许可证': '免费（GPL-3.0）', 'Mac要求': 'macOS 11+，Apple Silicon或Intel', '界面': '桌面应用、网页', '最适合': '轻量客户端' },
          { '应用': '[Loci](https://askloci.ai)', '费用/许可证': '免费（专有许可证）', 'Mac要求': 'macOS 26.2+', '界面': '桌面应用、MCP/API', '最适合': '离线助手' },
        ],
        note:
          'Mac要求来自各项目自己的文档。项目未公布要求时，表中如实注明，不作猜测。',
      },
      lmstudio: {
        id: 'lmstudio',
        title: 'LM Studio：最简单的图形应用',
        content:
          '**想在Mac上通过普通应用窗口运行模型，可以选LM Studio。** 它包含模型浏览器、聊天视图和本地服务器模式。完整评测：[LM Studio评测](/zh/power-local-llm/lm-studio-review)。',
        items: [
          '**简介：** 面向本地模型的免费图形应用；LM Studio官网称其运行时底层使用MLX和llama.cpp。它是闭源软件，个人和商业使用均免费。',
          '**最新版本：** 0.4.32，2026年12月19日（[来源](https://lmstudio.ai/changelog/lmstudio)）。',
          '**Mac要求：** 据LM Studio系统要求页面，需要任意Apple Silicon Mac（文档列出M1至M4）和macOS 14或更高版本。不支持Intel Mac。',
          '**最适合：** 想在不使用终端的情况下浏览、下载和聊天的新手。',
        ],
      },
      ollama: {
        id: 'ollama',
        title: 'Ollama：命令行、API与桌面应用',
        content:
          '**Ollama适合终端用户和一切需要本地模型API的场景。** 它以后台服务运行，提供命令行、HTTP API和桌面应用。完整评测：[Ollama评测](/zh/power-local-llm/ollama-review)。安装指南：[在Mac上使用Ollama](/zh/local-llms/ollama-on-mac-apple-silicon-setup-2026)。',
        items: [
          '**简介：** MIT许可证的运行时。可挂载磁盘映像安装，或用Homebrew安装（`brew install ollama`；Homebrew中有该formula）。',
          '**最新版本：** v0.40.26，2026年12月24日（[来源](https://github.com/ollama/ollama/releases)）。',
          '**Mac要求：** macOS Sonoma（14）或更高版本；Apple M系列芯片支持CPU和GPU，Intel Mac仅使用CPU（Ollama的macOS文档）。',
          '**引擎：** Ollama v0.40.0发布说明（2026年9月25日）称，在Apple Silicon上，MLX运行时支持的模型架构会自动在MLX上运行（[发布说明](https://github.com/ollama/ollama/releases/tag/v0.40.0)）。',
          '**上下文长度：** Ollama文档按可用显存（VRAM）设定默认上下文长度，低于24 GiB时为4k令牌；如果长提示词被截断，请查看[上下文长度文档](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx)。',
          '**云端模型：** Ollama也能运行云端模型。若要让一切都留在你的Mac上，请用`OLLAMA_NO_CLOUD=1`或`~/.ollama/server.json`中的`disable_ollama_cloud`关闭云功能（[Ollama常见问题](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。',
          '**最适合：** 开发者、脚本，以及作为Open WebUI等聊天应用的后端。',
        ],
      },
      jan: {
        id: 'jan',
        title: 'Jan：开源聊天应用',
        content:
          '**Jan是免费的开源桌面聊天应用，在本地运行模型。** 它像聊天助手一样使用，并为你下载模型。完整评测：[Jan评测](/zh/power-local-llm/jan-review)。',
        items: [
          '**简介：** 开源桌面应用（许可证为Apache 2.0变体），提供macOS通用版下载。',
          '**最新版本：** v0.8.8，2026年10月28日（[来源](https://github.com/janhq/jan/releases)）。',
          '**Mac要求：** 其README列出macOS 13.6或更高版本，3B模型约需8 GB内存，7B模型约需16 GB。这些数字是整台 Mac 的总内存（已包含 macOS）：3B模型适合8–16 GB的Mac，7B模型需要16 GB。',
          '**最适合：** 想要托管聊天助手的开源替代品的用户。',
        ],
      },
      msty: {
        id: 'msty',
        title: 'Msty：多模型聊天',
        content:
          '**Msty是一款聊天应用，可在同一窗口中与本地模型和云服务商对话。** 它有免费版和付费许可。完整评测：[Msty评测](/zh/power-local-llm/msty-review)。',
        items: [
          '**简介：** CloudStack, LLC开发的桌面聊天客户端，更新日志发布在[msty.ai](https://msty.ai)。它采用免费增值模式。',
          '**最新版本：** Msty Studio 3.0.3，2026年12月25日（[来源](https://msty.ai/changelog)）。',
          '**Mac要求：** [安装指南](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade)提供Apple Silicon版和Intel Mac版安装包，未列出最低macOS版本。',
          '**费用：** Free方案仅限个人非商业使用（[定价](https://msty.ai/pricing)）；[服务条款](https://msty.ai/terms/)说明，产生收入的工作用途需要购买付费许可证。',
          '**最适合：** 想用一个界面连接多个服务商和模型的人。',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM：与你的文档聊天',
        content:
          '**想就自己的文件提问时，AnythingLLM是合适的选择。** 它自带向量库和文档聊天。完整评测：[AnythingLLM评测](/zh/power-local-llm/anythingllm-review)。',
        items: [
          '**简介：** MIT许可证的应用，有桌面版和Docker版；可使用本地模型或云服务商。',
          '**最新版本：** v1.21.0，2026年12月11日（[来源](https://github.com/Mintplex-Labs/anything-llm/releases)）。',
          '**Mac要求：** 桌面版v1.21.0及更高版本需要macOS 13.3或更高版本，并为Apple Silicon和Intel Mac分别提供安装包（官方macOS安装页面）。',
          '**最适合：** 在笔记本电脑上进行私密的文档问答。',
        ],
      },
      openwebui: {
        id: 'openwebui',
        title: 'Open WebUI：浏览器聊天界面',
        content:
          '**Open WebUI为本地模型提供类似ChatGPT的网页界面；Web服务器版本身不运行模型。** 请搭配Ollama，或使用带可选llama.cpp引擎的Open WebUI Desktop。',
        items: [
          '**简介：** 自托管网页应用，用Docker或pip安装。自v0.6.6起采用带品牌条款的修改版BSD-3-Clause许可证，项目自己说明它不是OSI批准的许可证（[许可证页面](https://docs.openwebui.com/license)）；仍可免费运行。',
          '**最新版本：** v0.14.3，2026年12月18日（[来源](https://github.com/open-webui/open-webui/releases)）。',
          '**Mac要求：** 除Docker或Python外没有其他要求；任何有浏览器的Mac都能打开，模型在你连接的后端中运行。该项目还发布了[Open WebUI Desktop](https://github.com/open-webui/desktop)（macOS 12或更高版本，支持Apple Silicon和Intel），可替你安装并运行Open WebUI。 Desktop还提供可选的内置llama.cpp引擎（[更新日志](https://github.com/open-webui/desktop/blob/main/CHANGELOG.md)）。',
          '**最适合：** 在Ollama之上为一人或多人提供浏览器界面。',
        ],
      },
      omlx: {
        id: 'omlx',
        title: 'oMLX：面向Apple Silicon的MLX推理服务器',
        content:
          '**oMLX面向想把Apple的MLX框架放在本地服务器和Mac应用背后的用户。** 完整评测：[oMLX评测](/zh/power-local-llm/omlx-review)。背景：[Mac上的MLX、Ollama与llama.cpp对比](/zh/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)。',
        items: [
          '**简介：** Apache-2.0的MLX推理服务器，macOS应用会安装一个小型命令行垫片。',
          '**最新版本：** v0.8.9，2026年12月23日（[来源](https://github.com/jundot/omlx/releases)）。',
          '**Mac要求：** Apple Silicon（M1至M5）和macOS 15.0或更高版本（项目README）。',
          '**最适合：** Apple原生推理和本地编程智能体。',
        ],
      },
      chatbox: {
        id: 'chatbox',
        title: 'Chatbox：轻量客户端',
        content:
          '**Chatbox是一款小巧的跨平台聊天客户端，可用于本地和云端模型。** 完整评测：[Chatbox评测](/zh/local-llms/chatbox-review)。',
        items: [
          '**简介：** 桌面和网页客户端；社区版以GPL-3.0开源。1.25.0版在桌面端新增了“本地模型”设置页，可检测Ollama和LM Studio中的模型。',
          '**最新版本：** v1.25.2，2026年12月25日（[来源](https://github.com/chatboxai/chatbox/releases)）。',
          '**Mac要求：** Apple Silicon或Intel设备上的macOS 11（Big Sur）或更高版本（项目README）。',
          '**付费方案：** 开发者还销售托管的Chatbox AI方案（[定价页](https://chatboxai.app/en/pricing)列出Free、Lite、Pro和Pro+）。该页面没有说明使用本地模型或自己的API密钥是否需要方案；开发者的[首页](https://chatboxai.app)说明，可以使用自己的API密钥，或订阅Chatbox AI以使用托管模型，并可免费开始，但没有提到本地模型。GPL-3.0的社区版是开源的。',
          '**最适合：** 连接Ollama或LM Studio服务器的轻量客户端。',
        ],
      },
      loci: {
        id: 'loci',
        title: 'Loci：带Mac代理接口的离线助手',
        content:
          '**Loci是适用于iPhone、Android、Mac和Windows的免费离线AI助手，其Mac应用还能把本地模型提供给编程代理使用。** 完整评测：[Loci评测](/zh/power-local-llm/loci-ai-review-offline-local-ai)。',
        items: [
          '**简介：** Loci AI, Inc.的应用，在设备上运行模型，据开发者称免费；其[服务条款](https://askloci.ai/terms)授予个人、有限的许可，不允许复制、修改或逆向工程。据开发者称，下载模型后，文字聊天可离线继续使用；下载模型和可选的网页搜索需要联网。在Mac上下载使用开放模型（官网列出Gemma、Qwen、Llama和Phi），Apple系统基础模型尚未得到证实。可通过Mac App Store获取，也可从[askloci.ai](https://askloci.ai)直接下载。',
          '**最新版本：** Mac App Store v2.1.9，2026年11月25日（[Mac商店页面](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)）；直接下载版v2.3.6（Homebrew cask，2026年12月24日更新，[来源](https://github.com/askloci/homebrew-tap/blob/main/Casks/loci.rb)）；iOS v1.3.45，2026年11月25日（[iOS商店页面](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)）。',
          '**Mac要求：** macOS 26.2或更高版本（Mac App Store页面）。[Loci代理页面](https://askloci.ai/agents)说明，编程代理接口需要Apple silicon和8 GB内存，且仅包含在直接下载版中，App Store版本没有。Loci的[Mac页面](https://askloci.ai/local-llm-mac/)说明，直接下载版需要Apple silicon，不支持Intel Mac，而代理页面则列出了面向Intel Mac、不含代理API的App Store版本；开发者的页面在Intel支持上说法不一致。',
          '**开发者声明，未经测试：** Loci AI, Inc.创始人兼CEO Michael Waldman告诉PromptQuorum，Loci拥有自己的推理引擎（在某些模型上最高比llama.cpp快7倍）、代理框架以及与消息应用的连接。Loci自己的[消息页面](https://askloci.ai/chat/)（2026年12月26日读取）称Loci即将支持iMessage、Discord、Slack、Telegram、WhatsApp等，并提供候补名单，因此消息连接尚未得到证实。PromptQuorum未测试这些说法，也未测量Mac上的速度。',
          '**最适合：** 想要一个在手机上也能用的简单离线助手的用户，以及想试试让编程代理使用本地模型的Mac用户。',
        ],
      },
      newerApps: {
        id: 'newer-apps',
        title: '较新的Apple Silicon应用：Osaurus、MLX Studio、Nativ和Ekorbia',
        content:
          '**有四款较新的应用可在Apple Silicon Mac上运行模型：Osaurus、MLX Studio、Nativ和Ekorbia。** 每款都有PromptQuorum评测：[Osaurus评测](/zh/power-local-llm/osaurus-ai-review)、[MLX Studio评测](/zh/power-local-llm/mlx-studio-review)、[Nativ评测](/zh/power-local-llm/nativ-review)、[Ekorbia评测](/zh/power-local-llm/ekorbia-review)。以下信息来自各开发者的官网或代码仓库；PromptQuorum没有测试过这些应用。',
        columns: ['应用', '费用/许可证', 'Mac要求', '界面', '最适合'],
        rows: [
          { '应用': '[Osaurus](https://osaurus.ai)', '费用/许可证': '免费（MIT）', 'Mac要求': 'Apple Silicon，macOS 15.5+', '界面': 'Mac应用', '最适合': '本地MLX模型，可选云端' },
          { '应用': '[MLX Studio](https://mlx.studio)', '费用/许可证': '免费（引擎：Apache-2.0）', 'Mac要求': 'Apple Silicon（M1–M5），macOS 14.5+', '界面': 'Mac应用、本地API', '最适合': 'MLX模型与本地API' },
          { '应用': '[Nativ](https://runnativ.ai)', '费用/许可证': '免费（MIT）', 'Mac要求': 'Apple Silicon，macOS 26+', '界面': 'Mac应用', '最适合': '用本地MLX模型离线聊天' },
          { '应用': '[Ekorbia](https://ekorbia.com)', '费用/许可证': '免费（MIT）', 'Mac要求': 'Apple Silicon，macOS 12+', '界面': '桌面应用', '最适合': '8 GB Mac上的小模型' },
        ],
        note:
          '最新GitHub版本（2026年12月26日读取）：Osaurus 1.0.25（2026年12月22日）、MLX Studio v1.6.105（2026年12月25日）、Nativ v1.1.0（2026年12月16日）、Ekorbia v0.9.0（2026年12月5日）。Mac要求来自各开发者的README或官网。MLX Studio标注的Apache-2.0是其开源vMLX引擎的许可证，据[vMLX仓库](https://github.com/jjang-ai/vmlx)。',
      },
      memory: {
        id: 'memory',
        title: '你的Mac需要多少内存？',
        content:
          '**无论选哪款应用，限制都来自统一内存。** 应用改变的是界面，而不是模型所需的内存。',
        items: [
          'Jan的README给出了起步参考：3B模型约8 GB内存，7B模型16 GB，13B模型32 GB。这些数字是整台 Mac 的总内存（已包含 macOS）：3B模型适合8–16 GB的Mac，7B模型需要16 GB。',
          'LM Studio系统要求页面建议Mac配备16 GB或更多内存，并称8 GB的Mac搭配较小的模型可能可用。',
          '更大的量化模型需要更多内存；下载前请查看模型卡，并为macOS留出内存。',
          '模型格式也要注意：在Apple Silicon上，LM Studio可以运行GGUF（llama.cpp）和MLX两种模型，下载前请确认提供的是哪种格式。',
          '**查看当前谁在占内存：**`ollama ps`列出已加载的Ollama模型；菜单栏监控工具[LLM Radar](/zh/power-local-llm/llm-radar-review)据开发者称可显示多个应用加载的模型（我们未做实机测试）。',
          '按Mac型号选择硬件，请参阅[适合本地AI的最佳Mac](/zh/power-local-llm/best-mac-for-local-ai-2026)和[Apple Silicon上最佳Ollama模型](/zh/local-llms/best-models-apple-silicon)。',
        ],
      },
      macAppsByJob: {
        id: 'mac-apps-by-job',
        title: '按用途选Mac应用',
        content:
          '**需要某项具体用途时，请打开对应的Mac榜单。** 下面每个榜单涵盖Mac上的一项任务，从听写和翻译到编程代理和图像生成。',
        items: [
          '[Mac 本地 AI 文档对话应用推荐：8 款可在 Mac 上向自己的 PDF 和文件提问的应用](/zh/power-local-llm/best-local-chat-with-documents-apps-for-mac)',
          '[Mac 本地 RAG 框架推荐：8 个可安装并在其上构建的选择](/zh/power-local-llm/best-local-rag-frameworks-for-mac)',
          '[Mac 上最好的本地 AI 代码助手：适用于 VS Code、JetBrains、Zed 等的 8 款推荐](/zh/power-local-llm/best-local-ai-code-assistants-for-mac)',
          '[最佳 Mac 本地终端编程智能体：8款适合 macOS 命令行的推荐](/zh/power-local-llm/best-local-terminal-coding-agents-for-mac)',
          '[Mac 本地 AI 智能体推荐：8 款可在 Mac 上完成多步骤任务的应用](/zh/power-local-llm/best-local-ai-agents-for-mac)',
          '[本地AI操控Mac的智能体推荐：8款能看屏幕、点击和输入的Mac智能体](/zh/power-local-llm/best-local-computer-use-agents-for-mac)',
          '[Mac 本地 AI 个人助手推荐：适配 Apple 芯片和苹果应用的 8 款精选](/zh/power-local-llm/best-local-ai-personal-assistants-for-mac)',
          '[Mac 本地 AI 笔记应用推荐：按笔记、Vault 和日记挑选的 8 款](/zh/power-local-llm/best-local-ai-notes-apps-for-mac)',
          '[Mac 本地 AI 写作应用推荐：8 款适合输入补全与写邮件的选择](/zh/power-local-llm/best-local-ai-writing-apps-for-mac)',
          '[Mac 本地 AI 搜索应用推荐 8 款：在 Mac 上找文件、笔记和邮件](/zh/power-local-llm/best-local-ai-search-apps-for-mac)',
          '[Mac 本地 AI 工作流构建工具推荐：8 款在 Mac 上自动化任务的选择](/zh/power-local-llm/best-local-ai-workflow-builders-for-mac)',
          '[Mac 本地 AI 会议纪要应用推荐：8 款通话录音与摘要应用](/zh/power-local-llm/best-local-ai-meeting-notes-apps-for-mac)',
          '[Mac 离线语音听写应用推荐：8 款可在任意 Mac 应用中语音输入的选择](/zh/power-local-llm/best-offline-dictation-apps-for-mac)',
          '[Mac 最佳离线语音转文字应用：8款文件、字幕与实时字幕转写工具推荐](/zh/power-local-llm/best-offline-speech-to-text-apps-for-mac)',
          '[Mac 最佳本地 TTS 引擎(2026):哪个真正用上了 Apple Silicon](/zh/power-local-llm/best-local-tts-mac)',
          '[Mac 最佳本地声音克隆应用：在自己的 Mac 上克隆声音的 8 款推荐](/zh/power-local-llm/best-local-voice-cloning-apps-for-mac)',
          '[Mac 最佳字幕与配音应用：8款适合 Apple 芯片和 Intel 的视频字幕、翻译配音工具](/zh/power-local-llm/best-local-subtitle-dubbing-apps-for-mac)',
          '[Mac 离线翻译软件推荐：8 款适合划词、截图、Safari、书籍和实时语音的应用](/zh/power-local-llm/best-offline-translation-apps-for-mac)',
          '[Mac 本地 OCR 应用推荐：截图、扫描件和 PDF 的 8 款选择](/zh/power-local-llm/best-local-ocr-apps-for-mac)',
          '[Mac 本地 AI 绘图应用推荐：8 款按芯片和 macOS 版本挑选的选择](/zh/power-local-llm/best-local-image-generation-apps-for-mac)',
          '[Mac 本地 AI 照片编辑与放大应用推荐：按芯片和 macOS 版本选出 8 款](/zh/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac)',
          '[Mac本地AI照片管理应用推荐：8款整理与搜索照片的工具](/zh/power-local-llm/best-local-ai-photo-libraries-for-mac)',
          '[Mac 本地 AI 视频剪辑应用推荐：8 款适合字幕、短片和画质放大的选择](/zh/power-local-llm/best-local-ai-video-editing-apps-for-mac)',
          '[Mac 本地AI音乐与音频应用推荐：8款适合作曲、分轨和插件的选择](/zh/power-local-llm/best-local-ai-music-audio-apps-for-mac)',
          '[Mac 本地大模型推理引擎推荐：适合 Apple Silicon 的 8 款选择](/zh/power-local-llm/best-local-inference-engines-for-mac)',
          '[Mac 本地 MCP 服务器推荐：8 款适合邮件、笔记、代码和 Mac 应用的选择](/zh/power-local-llm/best-local-mcp-servers-for-mac)',
        ],
      },
      allApps: {
        id: 'all-apps',
        title: '目录中的全部Mac应用',
        content: '此表按类别列出所有已有 PromptQuorum 评测的Mac应用。表格由目录自动生成，新评测的应用无需手动修改即可出现。点击名称可打开评测。',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        items: [
          '**在Intel Mac上安装LM Studio或oMLX。** 两者都需要Apple Silicon。请改用Ollama（Intel上仅CPU）或AnythingLLM。',
          '**以为Open WebUI的Web服务器会运行模型。** 它只是界面；请先安装Ollama或其他后端，或在Open WebUI Desktop中启用llama.cpp引擎。',
          '**以为每个聊天应用都完全在本地运行。** Jan、Msty、Chatbox、Open WebUI和AnythingLLM也可以连接云服务商，Ollama还提供可选的云端模型；发送私密文本前请检查模型或服务商设置。',
          '**下载比内存还大的模型。** 应用会安装它，但响应会很慢或失败。先从小模型开始，再逐步升级。',
          '**安装五款应用，各自有独立的模型文件夹。** 每款应用可能各存一份相同的模型；保留一两款即可节省磁盘空间。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'LM Studio——[lmstudio.ai](https://lmstudio.ai)（最新版本0.4.32，2026年12月19日；[发布说明](https://lmstudio.ai/changelog/lmstudio)）。',
          'Ollama——[ollama.com](https://ollama.com)（最新版本v0.40.26，2026年12月24日；[发布说明](https://github.com/ollama/ollama/releases)）。',
          'Jan——[jan.ai](https://jan.ai)（最新版本v0.8.8，2026年10月28日；[发布说明](https://github.com/janhq/jan/releases)）。',
          'Msty——[msty.ai](https://msty.ai)（最新版本Msty Studio 3.0.3，2026年12月25日；[发布说明](https://msty.ai/changelog)）。',
          'AnythingLLM——[anythingllm.com](https://anythingllm.com)（最新版本v1.21.0，2026年12月11日；[发布说明](https://github.com/Mintplex-Labs/anything-llm/releases)）。',
          'Open WebUI——[openwebui.com](https://openwebui.com)（最新版本v0.14.3，2026年12月18日；[发布说明](https://github.com/open-webui/open-webui/releases)；[许可证页面](https://docs.openwebui.com/license)）。',
          'oMLX——[omlx.ai](https://omlx.ai)（最新版本v0.8.9，2026年12月23日；[发布说明](https://github.com/jundot/omlx/releases)）。',
          'Chatbox——[chatboxai.app](https://chatboxai.app)（最新版本v1.25.2，2026年12月25日；[发布说明](https://github.com/chatboxai/chatbox/releases)）。',
          'Loci——[askloci.ai](https://askloci.ai)（Mac App Store v2.1.9，2026年11月25日，macOS 26.2+：[Mac商店页面](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)；iOS v1.3.45，2026年11月25日：[iOS商店页面](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)；编程代理接口：[代理页面](https://askloci.ai/agents)；Intel支持：[Mac页面](https://askloci.ai/local-llm-mac/)；消息：[消息页面](https://askloci.ai/chat/)；许可：[服务条款](https://askloci.ai/terms)）。',
          'LM Studio系统要求——[lmstudio.ai/docs/app/system-requirements](https://lmstudio.ai/docs/app/system-requirements)（Apple Silicon，macOS 14）。',
          'Ollama的macOS文档——[github.com/ollama/ollama](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)（macOS 14及以上，M系列芯片或x86仅CPU）及[Homebrew formula](https://formulae.brew.sh/formula/ollama)。',
          'Jan README——[github.com/janhq/jan](https://github.com/janhq/jan)（macOS 13.6及以上，内存参考）。',
          'oMLX README——[github.com/jundot/omlx](https://github.com/jundot/omlx)（macOS 15及以上，Apple Silicon，Apache-2.0）。',
          'AnythingLLM的macOS安装——[docs.anythingllm.com](https://docs.anythingllm.com/installation-desktop/macos)（桌面版v1.21.0及更高版本需macOS 13.3+；Apple Silicon和Intel安装包）。',
          'Chatbox README——[github.com/chatboxai/chatbox](https://github.com/chatboxai/chatbox)（macOS 11+，Apple Silicon和Intel）。',
          '网络访问——[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)、[LM Studio：Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)、[PocketPal AI README](https://github.com/a-ghorbani/PocketPal-AI)。',
          '较新的Apple Silicon应用 — Osaurus ([osaurus.ai](https://osaurus.ai); [发布页](https://github.com/osaurus-ai/osaurus/releases)), MLX Studio ([mlx.studio](https://mlx.studio); [发布页](https://github.com/jjang-ai/vmlx/releases)), Nativ ([runnativ.ai](https://runnativ.ai); [发布页](https://github.com/Neywa-Labs/nativ/releases)), Ekorbia ([ekorbia.com](https://ekorbia.com); [发布页](https://github.com/ekorbia/ekorbia-desktop/releases)); 版本信息读取于2026年12月26日.',
          'Ollama的引擎与设置 — [v0.40.0发布说明](https://github.com/ollama/ollama/releases/tag/v0.40.0) (Apple Silicon上的MLX), [上下文长度文档](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), [常见问题](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) (关闭云功能).',
          '定价与安装页面 — [LM Studio：工作使用免费](https://lmstudio.ai/blog/free-for-work), [Msty定价](https://msty.ai/pricing), [Msty服务条款](https://msty.ai/terms/), [Msty安装指南](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade), [Chatbox定价](https://chatboxai.app/en/pricing).',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Mac上最好的本地AI应用是什么？',
            a: 'LM Studio是最容易上手的第一款应用（免费，Apple Silicon，macOS 14及以上）。Ollama适合终端用户和开发者。Jan是不错的开源聊天应用。最佳选择取决于你想要窗口、命令行还是浏览器界面。',
          },
          {
            q: 'Mac上有哪些LM Studio的替代品？',
            a: 'Ollama（命令行和API）、Jan（开源聊天应用）、Msty（多模型聊天）、AnythingLLM（文档聊天）和Chatbox（轻量客户端）。Open WebUI是与Ollama搭配的浏览器界面，并非直接替代品。',
          },
          {
            q: '可以用Homebrew安装Ollama吗？',
            a: '可以。Homebrew有ollama的formula，所以`brew install ollama`可用。你也可以挂载官方磁盘映像，把Ollama拖到“应用程序”文件夹。',
          },
          {
            q: '这些应用能在Intel Mac上运行吗？',
            a: '部分可以。LM Studio和oMLX需要Apple Silicon，四款较新的应用（Osaurus、MLX Studio、Nativ和Ekorbia）同样如此。Ollama在Intel Mac上以仅CPU模式运行，AnythingLLM提供Intel安装包。Loci的Mac页面称其直接下载版不支持Intel Mac，而其代理页面列出了面向Intel Mac的App Store版本，因此请先查看Mac App Store页面。Open WebUI在浏览器中运行，但所连接的后端仍需在某处运行。',
          },
          {
            q: '这些应用免费吗？',
            a: 'LM Studio、Ollama、Jan、AnythingLLM、Open WebUI、oMLX和Chatbox可免费下载；Msty有免费版和付费选项。许可证各不相同：Ollama和AnythingLLM为MIT，oMLX为Apache-2.0，Chatbox社区版为GPL-3.0，LM Studio为闭源，Msty使用自己的许可条款。',
          },
          {
            q: '想与自己的文档聊天，应选哪款应用？',
            a: 'AnythingLLM正是为此设计：带内置向量库的文档聊天功能。Open WebUI连接Ollama等后端后也支持文档聊天。',
          },
          {
            q: '已经在用Ollama，还需要Open WebUI吗？',
            a: '不需要。Ollama可在终端和自带桌面应用中使用。Open WebUI在Ollama之上增加浏览器界面、多用户和更多功能。',
          },
          {
            q: 'Mac上的本地LLM能离线使用吗？',
            a: '已下载的模型可以。LM Studio、Ollama、Jan、oMLX、AnythingLLM（内置引擎）、Open WebUI Desktop（可选的llama.cpp引擎）和Msty（本地推理引擎，据其定价页）都可以在你的Mac上运行模型。云端模型、云服务商和网页搜索需要联网。',
          },
          {
            q: '我需要多少内存？',
            a: '取决于模型，而不是应用。Jan的README建议3B模型约8 GB内存，7B模型约16 GB。这些数字是整台 Mac 的总内存（已包含 macOS）：3B模型适合8–16 GB的Mac，7B模型需要16 GB。更大的模型需要更多；请查看各模型卡。',
          },
          {
            q: '可以在MacBook Pro上本地运行Llama等大模型吗？',
            a: '可以，前提是模型能装进统一内存。LM Studio需要Apple Silicon和macOS 14或更高版本；Ollama需要macOS 14或更高版本，也能在Intel Mac上仅用CPU运行。建议先从小模型开始。',
          },
          {
            q: 'Mac上有哪些Ollama替代品？',
            a: '想要图形界面选LM Studio，想要开源聊天应用选Jan，想在macOS 15或更高版本的Apple Silicon上运行MLX服务器选oMLX。Open WebUI的Web服务器版需要模型后端，单独使用并不能替代Ollama；Open WebUI Desktop则可以用可选的llama.cpp引擎运行模型。',
          },
          {
            q: 'Mac上有轻量级的本地大模型运行工具吗？',
            a: '如果不需要聊天窗口，可以直接在终端运行Ollama。Chatbox是连接Ollama或LM Studio服务器的小型聊天客户端，本身不运行模型。PromptQuorum没有测量这些应用的内存占用。',
          },
          {
            q: '手机应用能使用我Mac上的模型吗？',
            a: '开启相应设置后，Ollama和LM Studio可以向局域网内的其他设备提供API；Ollama默认只允许本机访问。PocketPal AI列出了远程服务器选项。PromptQuorum没有测试过这种组合。请只在可信网络中使用。',
          },
          {
            q: '适合Mac的最佳本地LLM是什么？',
            a: '取决于内存，而不是应用。作为起点，Jan的README列出：3B模型约需8 GB内存，7B模型需16 GB，13B模型需32 GB。先安装LM Studio或Ollama，再选一个装得下的模型；《Apple Silicon上最佳Ollama模型》指南按内存大小列出模型。',
          },
          {
            q: '在Mac上运行本地LLM的最佳方式是什么？',
            a: '对大多数人来说是LM Studio：安装应用，在其中下载一个小模型，然后开始聊天。如果你更喜欢终端，用`brew install ollama`或磁盘映像安装Ollama，再用`ollama run`加模型名启动模型。LM Studio需要Apple Silicon；Ollama也能在Intel Mac上运行，但仅使用CPU。',
          },
          {
            q: 'Ollama在Mac上使用MLX吗？',
            a: '在Apple Silicon上，受支持的模型会使用。Ollama v0.40.0发布说明（2026年9月25日）称，MLX运行时支持的模型架构会自动在MLX上运行。PromptQuorum没有测量速度差异。Intel Mac上的Ollama仅使用CPU。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[适合本地AI的最佳Mac](/zh/power-local-llm/best-mac-for-local-ai-2026)——选哪款Mac运行本地模型。',
          '[在Mac上使用Ollama：Apple Silicon安装](/zh/local-llms/ollama-on-mac-apple-silicon-setup-2026)——安装与第一个模型。',
          '[Mac上的MLX、Ollama与llama.cpp对比](/zh/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)——引擎对比。',
          '[Apple Silicon上最佳Ollama模型](/zh/local-llms/best-models-apple-silicon)——按内存大小选模型。',
          '[LM Studio、Jan与GPT4All对比](/zh/power-local-llm/lm-studio-vs-jan-vs-gpt4all)——桌面应用对比。',
          '[最佳本地LLM前端](/zh/local-llms/best-local-llm-frontends)——适用于Ollama的浏览器和桌面聊天界面。',
          '[iPhone最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone)——iPhone版对应指南。',
          '[本地LLM软件目录](/zh/directory)——所有本地LLM应用，可按Mac筛选。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Las mejores apps de LLM local para Mac en 2026: LM Studio, Ollama y alternativas',
    seoTitle: 'LLM local en Mac 2026: LM Studio, Ollama y alternativas',
    intro:
      'Esta guía compara ocho apps para ejecutar un LLM en un Mac en 2026: LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX y Chatbox. Recoge el coste, la licencia, los requisitos de Mac y los puntos fuertes de cada una; la última versión de cada app se leyó en su fuente oficial. Las recomendaciones se basan en la documentación de cada creador; PromptQuorum no ejecutó estas apps para esta página.',
    metaDescription:
      'Compara apps de LLM local para Mac: LM Studio, Ollama y alternativas (Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox). Coste, licencia y macOS.',
    heroImage: '/images/best-local-llm-apps-mac-hero-es.webp',
    twitterDescription:
      'Mejores apps de LLM local para Mac en 2026: LM Studio (la interfaz más sencilla), Ollama (CLI + API), Jan, Msty, AnythingLLM (documentos), Open WebUI, oMLX (MLX), Chatbox.',
    audience:
      'Usuarios de Mac que quieren ejecutar modelos de IA en su propio equipo, desde principiantes que eligen su primera app hasta desarrolladores que necesitan una API local.',
    readTime: '9 min de lectura',
    educationalLevel: 'Beginner',
    primaryTerm: 'app de LLM local para Mac',
    targetKeywords: [
      'mejor ia local para mac',
      'apps llm local mac',
      'alternativas a lm studio mac',
      'ollama mac',
      'ejecutar llm en mac',
      'homebrew llm',
      'software ia local mac',
      'herramientas llm mac',
      'llm local mac',
      'mac llm local',
      'alternativas a ollama mac',
    ],
    leadAnswerBlock:
      '**Para la mayoría de los usuarios de Mac, instala LM Studio (app gráfica gratuita, Apple Silicon, macOS 14+) y descarga un modelo pequeño; elige Ollama si quieres línea de comandos y una API local, y Jan si quieres una app de chat de código abierto.** AnythingLLM, Open WebUI, Msty, oMLX y Chatbox cubren documentos, acceso desde el navegador, chat multimodelo, inferencia con MLX y un cliente ligero.',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor app de LLM local para Mac en 2026?',
        answer:
          'LM Studio es el inicio más fácil: una app gráfica gratuita que necesita un Mac con Apple Silicon y macOS 14 o posterior, con un explorador de modelos integrado. Ollama es la opción para usuarios de terminal y desarrolladores (MIT, macOS 14+, instalación de una línea con Homebrew). Jan es una app de chat de código abierto y gratuita. Las otras cinco cubren documentos (AnythingLLM), una interfaz de navegador (Open WebUI), chat multimodelo (Msty), inferencia con Apple MLX (oMLX) y un cliente ligero (Chatbox).',
        bullets: [
          'LM Studio — app gráfica gratuita, solo Apple Silicon, macOS 14+. La primera instalación más fácil.',
          'Ollama — MIT, macOS 14+, GPU de los chips Apple serie M (los Mac Intel solo usan CPU). CLI, API local y app de escritorio.',
          'Jan — app de chat de escritorio de código abierto y gratuita; ejecuta modelos en tu Mac.',
          'AnythingLLM — MIT, instaladores de escritorio para Apple Silicon e Intel; chat con tus propios documentos.',
          'Open WebUI — interfaz de chat en el navegador que se conecta a Ollama y otros backends; se instala con Docker o pip.',
          'oMLX — Apache-2.0, solo Apple Silicon, macOS 15+; servidor de inferencia basado en MLX con app para Mac.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: '¿Qué app para Mac instalar primero?', anchor: '#which-app' },
      { label: 'Tabla comparativa de apps para Mac', anchor: '#comparison-table' },
      { label: 'LM Studio: la app gráfica más sencilla', anchor: '#lmstudio' },
      { label: 'Ollama: línea de comandos, API y app de escritorio', anchor: '#ollama' },
      { label: 'Jan: app de chat de código abierto', anchor: '#jan' },
      { label: 'Msty: chat multimodelo', anchor: '#msty' },
      { label: 'AnythingLLM: chat con tus documentos', anchor: '#anythingllm' },
      { label: 'Open WebUI: interfaz de chat en el navegador', anchor: '#openwebui' },
      { label: 'oMLX: servidor de inferencia MLX para Apple Silicon', anchor: '#omlx' },
      { label: 'Chatbox: cliente ligero', anchor: '#chatbox' },
      { label: 'Loci: asistente sin conexión con interfaz de agentes en Mac', anchor: '#loci' },
      { label: 'Apps recientes para Apple Silicon: Osaurus, MLX Studio, Nativ, Ekorbia', anchor: '#newer-apps' },
      { label: '¿Cuánta memoria necesita tu Mac?', anchor: '#memory' },
      { label: 'Apps de Mac por tarea', anchor: '#mac-apps-by-job' },
      { label: 'Todas las apps de Mac del directorio', anchor: '#all-apps' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**LM Studio es el inicio más fácil en Mac.** App gráfica gratuita con explorador de modelos; necesita un Mac con Apple Silicon y macOS 14 o posterior (documentación de LM Studio).',
          '**Ollama es la opción para usuarios de terminal y desarrolladores.** Licencia MIT, macOS 14+, usa la GPU de los chips Apple serie M (los Mac Intel solo CPU) y se instala con una imagen de disco o `brew install ollama`.',
          '**Jan es la app de chat de código abierto.** App de escritorio gratuita que ejecuta modelos en local; su README indica macOS 13.6 o posterior.',
          '**AnythingLLM sirve para tus propios documentos.** Licencia MIT, instaladores de escritorio para Apple Silicon y Mac Intel, chat de documentos integrado.',
          '**Open WebUI es ante todo una interfaz de navegador.** El servidor web (Docker o pip) se conecta a Ollama u otros backends; la app independiente Open WebUI Desktop también puede ejecutar modelos con un motor llama.cpp integrado opcional.',
          '**Msty y Chatbox son clientes de chat multiproveedor.** Ambos pueden usar modelos locales y proveedores en la nube; revisa el ajuste del proveedor si la privacidad importa.',
          '**oMLX es para inferencia basada en MLX en Apple Silicon.** Servidor con licencia Apache-2.0 y app para Mac; requiere macOS 15 o posterior.',
          '**La memoria fija el tamaño del modelo, no la app.** El README de Jan indica unos 8 GB de RAM para modelos de 3B y 16 GB para modelos de 7B; cualquier app de esta lista choca con el mismo límite. Son cifras de memoria total del Mac, con macOS incluido: un modelo de 3B cabe en un Mac de 8 a 16 GB y uno de 7B necesita 16 GB.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Apps comparadas:** LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox; además, Loci y cuatro apps recientes para Apple Silicon (Osaurus, MLX Studio, Nativ, Ekorbia), que se presentan aparte.',
          '**Últimas versiones originales:** LM Studio 0.4.32 (19 dic 2026) · Ollama v0.40.26 (24 dic 2026) · Jan v0.8.8 (28 oct 2026) · Open WebUI v0.14.3 (18 dic 2026) · oMLX v0.8.9 (23 dic 2026) · AnythingLLM v1.21.0 (11 dic 2026) · Msty Studio 3.0.3 (25 dic 2026) · Chatbox v1.25.2 (25 dic 2026).',
          '**Solo Apple Silicon:** LM Studio y oMLX, además de las cuatro apps más recientes (Osaurus, MLX Studio, Nativ y Ekorbia, según los sitios de sus creadores). Los Mac Intel siguen ejecutando Ollama (solo CPU) y AnythingLLM.',
          '**Ejecutan modelos en tu Mac:** LM Studio, Ollama, Jan, oMLX, AnythingLLM (motor integrado), Open WebUI Desktop (motor llama.cpp opcional) y Msty (motores de inferencia locales, según su [página de precios](https://msty.ai/pricing)). **También ofrecen modelos o proveedores en la nube:** Jan, Ollama (modelos en la nube opcionales), Msty, Chatbox, Open WebUI, AnythingLLM.',
          '**Sin benchmarks:** PromptQuorum no midió los tokens por segundo de estas apps en Mac; esta guía compara datos de fuentes oficiales.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '¿Qué app para Mac instalar primero?',
        content:
          '**Empieza por LM Studio si quieres una ventana, un explorador de modelos y nada de terminal; empieza por Ollama si te manejas con la línea de comandos o necesitas una API local para otras herramientas.** Las dos son gratuitas y ejecutan los modelos en tu Mac. Añade Open WebUI o AnythingLLM más adelante si quieres una interfaz de navegador o chat de documentos sobre los mismos modelos.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Para la mayoría de los usuarios de Mac en 2026, instala LM Studio (gratuita, Apple Silicon, macOS 14+) y descarga un modelo pequeño; usa Ollama si prefieres la terminal o necesitas una API local.',
          },
          {
            type: 'plain-terms',
            text: 'LM Studio es una app normal de Mac con botones. Ollama es un servicio en segundo plano que manejas desde la terminal u otras apps. Elige la que encaje con tu forma de trabajar; puedes instalar las dos.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa de apps para Mac',
        content:
          '**Las ocho apps principales se diferencian en tres cosas: cómo se usan (ventana, terminal o navegador), si pueden llegar a modelos en la nube y qué Mac admiten.** Loci aparece al final como incorporación reciente; sus afirmaciones sobre agentes y velocidad provienen del fabricante y PromptQuorum no las ha probado.',
        columns: ['App', 'Coste / licencia', 'Requisito de Mac', 'Interfaz', 'Mejor para'],
        rows: [
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Coste / licencia': 'Gratis (código cerrado)', 'Requisito de Mac': 'Apple Silicon, macOS 14+', 'Interfaz': 'App de escritorio', 'Mejor para': 'Primera instalación fácil' },
          { 'App': '[Ollama](https://ollama.com)', 'Coste / licencia': 'Gratis (MIT)', 'Requisito de Mac': 'macOS 14+; Intel solo CPU', 'Interfaz': 'CLI, API, app', 'Mejor para': 'Desarrolladores, API local' },
          { 'App': '[Jan](https://jan.ai)', 'Coste / licencia': 'Gratis (código abierto)', 'Requisito de Mac': 'macOS 13.6+ (README)', 'Interfaz': 'App de escritorio', 'Mejor para': 'Chat de código abierto' },
          { 'App': '[Msty](https://msty.ai)', 'Coste / licencia': 'Freemium (licencias de pago)', 'Requisito de Mac': 'Apple Silicon o Intel; macOS mínimo no indicado', 'Interfaz': 'App de escritorio', 'Mejor para': 'Chat multimodelo' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Coste / licencia': 'Gratis (MIT)', 'Requisito de Mac': 'macOS 13.3+, Apple Silicon o Intel', 'Interfaz': 'App de escritorio, web', 'Mejor para': 'Chat con documentos' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Coste / licencia': 'Gratis (BSD modificada)', 'Requisito de Mac': 'Cualquier Mac con navegador', 'Interfaz': 'Navegador (Docker/pip)', 'Mejor para': 'Chat en el navegador' },
          { 'App': '[oMLX](https://omlx.ai)', 'Coste / licencia': 'Gratis (Apache-2.0)', 'Requisito de Mac': 'Apple Silicon, macOS 15+', 'Interfaz': 'App Mac, servidor', 'Mejor para': 'Inferencia MLX' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Coste / licencia': 'Gratis (GPL-3.0)', 'Requisito de Mac': 'macOS 11+, Apple Silicon o Intel', 'Interfaz': 'App de escritorio, web', 'Mejor para': 'Cliente ligero' },
          { 'App': '[Loci](https://askloci.ai)', 'Coste / licencia': 'Gratis (licencia propietaria)', 'Requisito de Mac': 'macOS 26.2+', 'Interfaz': 'App de escritorio, MCP/API', 'Mejor para': 'Asistente sin conexión' },
        ],
        note:
          'Los requisitos de Mac proceden de la documentación de cada proyecto. Cuando un proyecto no publica ninguno, la tabla lo dice en lugar de adivinar.',
      },
      lmstudio: {
        id: 'lmstudio',
        title: 'LM Studio: la app gráfica más sencilla',
        content:
          '**LM Studio es la opción para ejecutar un modelo en Mac con una ventana de app normal.** Incluye un explorador de modelos, una vista de chat y un modo servidor local. Análisis completo: [reseña de LM Studio](/es/power-local-llm/lm-studio-review).',
        items: [
          '**Qué es:** una app gráfica gratuita para modelos locales; el sitio de LM Studio describe su runtime como MLX y llama.cpp por debajo. Es de código cerrado y gratuita para uso personal y profesional.',
          '**Última versión:** 0.4.32, 19 dic 2026 ([fuente](https://lmstudio.ai/changelog/lmstudio)).',
          '**Requisito de Mac:** cualquier Mac con Apple Silicon (la documentación cita de M1 a M4) y macOS 14 o posterior, según la página de requisitos del sistema de LM Studio. Los Mac Intel no son compatibles.',
          '**Mejor para:** quienes empiezan y quieren explorar, descargar y chatear sin terminal.',
        ],
      },
      ollama: {
        id: 'ollama',
        title: 'Ollama: línea de comandos, API y app de escritorio',
        content:
          '**Ollama es la opción para usuarios de terminal y para todo lo que necesite una API de modelos local.** Funciona como servicio en segundo plano con línea de comandos, API HTTP y app de escritorio. Análisis completo: [reseña de Ollama](/es/power-local-llm/ollama-review). Guía de instalación: [Ollama en Mac](/es/local-llms/ollama-on-mac-apple-silicon-setup-2026).',
        items: [
          '**Qué es:** un runtime con licencia MIT. Se instala montando la imagen de disco o con Homebrew (`brew install ollama`; la fórmula existe en Homebrew).',
          '**Última versión:** v0.40.26, 24 dic 2026 ([fuente](https://github.com/ollama/ollama/releases)).',
          '**Requisito de Mac:** macOS Sonoma (14) o posterior; los chips Apple serie M tienen soporte de CPU y GPU, los Mac Intel funcionan solo con CPU (documentación de Ollama para macOS).',
          '**Motor:** las notas de la versión v0.40.0 de Ollama (25 sep 2026) indican que, en Apple Silicon, las arquitecturas de modelo compatibles con el runtime MLX se ejecutan automáticamente en MLX ([notas de la versión](https://github.com/ollama/ollama/releases/tag/v0.40.0)).',
          '**Longitud de contexto:** la documentación de Ollama fija la longitud de contexto predeterminada según la VRAM disponible, 4k tokens por debajo de 24 GiB; si se cortan prompts largos, consulta la [documentación sobre longitud de contexto](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx).',
          '**Modelos en la nube:** Ollama también puede ejecutar modelos en la nube. Para que todo quede en tu Mac, desactiva las funciones en la nube con `OLLAMA_NO_CLOUD=1` o `disable_ollama_cloud` en `~/.ollama/server.json` ([preguntas frecuentes de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).',
          '**Mejor para:** desarrolladores, scripts y como backend de Open WebUI u otras apps de chat.',
        ],
      },
      jan: {
        id: 'jan',
        title: 'Jan: app de chat de código abierto',
        content:
          '**Jan es una app de chat de escritorio gratuita y de código abierto que ejecuta modelos en local.** Se usa como un asistente de chat y descarga los modelos por ti. Análisis completo: [reseña de Jan](/es/power-local-llm/jan-review).',
        items: [
          '**Qué es:** una app de escritorio de código abierto (licencia basada en Apache 2.0) con descarga universal para macOS.',
          '**Última versión:** v0.8.8, 28 oct 2026 ([fuente](https://github.com/janhq/jan/releases)).',
          '**Requisito de Mac:** su README indica macOS 13.6 o posterior, con unos 8 GB de RAM para modelos de 3B y 16 GB para modelos de 7B. Son cifras de memoria total del Mac, con macOS incluido: un modelo de 3B cabe en un Mac de 8 a 16 GB y uno de 7B necesita 16 GB.',
          '**Mejor para:** quienes quieren una alternativa de código abierto a un asistente de chat alojado.',
        ],
      },
      msty: {
        id: 'msty',
        title: 'Msty: chat multimodelo',
        content:
          '**Msty es una app de chat que puede hablar con modelos locales y con proveedores en la nube en la misma ventana.** Tiene un nivel gratuito y licencias de pago. Análisis completo: [reseña de Msty](/es/power-local-llm/msty-review).',
        items: [
          '**Qué es:** un cliente de chat de escritorio de CloudStack, LLC; el registro de cambios se publica en [msty.ai](https://msty.ai). Es freemium.',
          '**Última versión:** Msty Studio 3.0.3, 25 dic 2026 ([fuente](https://msty.ai/changelog)).',
          '**Requisito de Mac:** la [guía de instalación](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade) ofrece una versión para Apple Silicon y otra para Mac Intel; no indica una versión mínima de macOS.',
          '**Coste:** el plan Free es para uso personal no comercial ([precios](https://msty.ai/pricing)); los [términos de uso](https://msty.ai/terms/) dicen que las actividades laborales que generan ingresos requieren una licencia de pago.',
          '**Mejor para:** quienes quieren una sola interfaz para varios proveedores y modelos.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM: chat con tus documentos',
        content:
          '**AnythingLLM es la opción cuando quieres hacer preguntas sobre tus propios archivos.** Incluye un almacén de vectores y chat de documentos. Análisis completo: [reseña de AnythingLLM](/es/power-local-llm/anythingllm-review).',
        items: [
          '**Qué es:** una app con licencia MIT con versión de escritorio y versión Docker; puede usar modelos locales o proveedores en la nube.',
          '**Última versión:** v1.21.0, 11 dic 2026 ([fuente](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          '**Requisito de Mac:** la versión de escritorio v1.21.0 y posteriores requiere macOS 13.3 o posterior, con instaladores distintos para Apple Silicon y Mac Intel (página oficial de instalación para macOS).',
          '**Mejor para:** preguntas y respuestas privadas sobre documentos en un portátil.',
        ],
      },
      openwebui: {
        id: 'openwebui',
        title: 'Open WebUI: interfaz de chat en el navegador',
        content:
          '**Open WebUI te da una interfaz web al estilo ChatGPT para modelos locales; la versión de servidor web no ejecuta modelos por sí misma.** Combínala con Ollama o usa Open WebUI Desktop con su motor llama.cpp opcional.',
        items: [
          '**Qué es:** una app web autoalojada que se instala con Docker o pip. Desde la v0.6.6 usa una licencia BSD-3-Clause modificada con una cláusula de marca que el proyecto dice que no está aprobada por la OSI ([página de licencia](https://docs.openwebui.com/license)); su uso sigue siendo gratuito.',
          '**Última versión:** v0.14.3, 18 dic 2026 ([fuente](https://github.com/open-webui/open-webui/releases)).',
          '**Requisito de Mac:** ninguno más allá de Docker o Python; cualquier Mac con navegador puede abrirla y los modelos se ejecutan en el backend que conectes. El proyecto también publica [Open WebUI Desktop](https://github.com/open-webui/desktop) (macOS 12 o posterior, Apple Silicon e Intel), que instala y ejecuta Open WebUI por ti. Desktop también ofrece un motor llama.cpp integrado opcional ([registro de cambios](https://github.com/open-webui/desktop/blob/main/CHANGELOG.md)).',
          '**Mejor para:** una interfaz de navegador para uno o varios usuarios sobre Ollama.',
        ],
      },
      omlx: {
        id: 'omlx',
        title: 'oMLX: servidor de inferencia MLX para Apple Silicon',
        content:
          '**oMLX es para quienes quieren el framework MLX de Apple detrás de un servidor local y una app para Mac.** Análisis completo: [reseña de oMLX](/es/power-local-llm/omlx-review). Contexto: [MLX, Ollama y llama.cpp en Mac](/es/local-llms/mlx-vs-ollama-vs-llama-cpp-mac).',
        items: [
          '**Qué es:** un servidor de inferencia basado en MLX con licencia Apache-2.0 y una app para macOS que instala un pequeño acceso por línea de comandos.',
          '**Última versión:** v0.8.9, 23 dic 2026 ([fuente](https://github.com/jundot/omlx/releases)).',
          '**Requisito de Mac:** Apple Silicon (M1 a M5) y macOS 15.0 o posterior (README del proyecto).',
          '**Mejor para:** inferencia nativa de Apple y agentes de programación locales.',
        ],
      },
      chatbox: {
        id: 'chatbox',
        title: 'Chatbox: cliente ligero',
        content:
          '**Chatbox es un cliente de chat multiplataforma pequeño para modelos locales y en la nube.** Análisis completo: [reseña de Chatbox](/es/local-llms/chatbox-review).',
        items: [
          '**Qué es:** un cliente de escritorio y web; la Community Edition se publica como código abierto bajo GPL-3.0. La versión 1.25.0 añadió en el escritorio una página de ajustes de modelos locales que detecta los modelos de Ollama y LM Studio.',
          '**Última versión:** v1.25.2, 25 dic 2026 ([fuente](https://github.com/chatboxai/chatbox/releases)).',
          '**Requisito de Mac:** macOS 11 (Big Sur) o posterior, en Apple Silicon o Intel (README del proyecto).',
          '**Planes de pago:** el creador también vende planes alojados de Chatbox AI (Free, Lite, Pro y Pro+ en su [página de precios](https://chatboxai.app/en/pricing)). Esa página no indica si los modelos locales o tus propias claves de API necesitan un plan; la [página de inicio](https://chatboxai.app) del creador dice que puedes usar tu propia clave de API o suscribirte a Chatbox AI para modelos alojados, y empezar gratis, pero no menciona los modelos locales. La Community Edition bajo GPL-3.0 es de código abierto.',
          '**Mejor para:** un cliente ligero que se conecta a un servidor de Ollama o LM Studio.',
        ],
      },
      loci: {
        id: 'loci',
        title: 'Loci: asistente sin conexión con interfaz de agentes en Mac',
        content:
          '**Loci es un asistente de IA gratuito y sin conexión para iPhone, Android, Mac y Windows; su app para Mac también puede ofrecer modelos locales a agentes de programación.** Análisis completo: [reseña de Loci](/es/power-local-llm/loci-ai-review-offline-local-ai).',
        items: [
          '**Qué es:** una app de Loci AI, Inc. que ejecuta los modelos en el dispositivo y es gratuita según el fabricante; sus [términos de uso](https://askloci.ai/terms) conceden una licencia personal y limitada y no permiten copiar, modificar ni aplicar ingeniería inversa. Según el fabricante, el chat escrito sigue funcionando sin conexión una vez descargado un modelo; la descarga de modelos y la búsqueda web opcional necesitan conexión. En Mac descarga modelos abiertos (el sitio cita Gemma, Qwen, Llama y Phi); el modelo de sistema de Apple no está confirmado. Está disponible en el Mac App Store y como descarga directa en [askloci.ai](https://askloci.ai).',
          '**Última versión:** Mac App Store v2.1.9, 25 nov 2026 ([ficha de Mac](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)); descarga directa v2.3.6 (cask de Homebrew actualizado el 24 dic 2026, [fuente](https://github.com/askloci/homebrew-tap/blob/main/Casks/loci.rb)); iOS v1.3.45, 25 nov 2026 ([ficha de iOS](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)).',
          '**Requisito de Mac:** macOS 26.2 o posterior (ficha del Mac App Store). Según la [página de agentes de Loci](https://askloci.ai/agents), la interfaz con agentes de programación requiere Apple silicon y 8 GB de memoria y solo viene en la descarga directa, no en la versión de App Store. La [página para Mac](https://askloci.ai/local-llm-mac/) de Loci dice que la descarga directa requiere Apple silicon y no admite Mac Intel, mientras que su página de agentes menciona la versión de App Store para Mac Intel, sin la API para agentes; las páginas del fabricante se contradicen sobre la compatibilidad con Intel.',
          '**Declarado por el fabricante, sin probar:** Michael Waldman, fundador y CEO de Loci AI, Inc., dijo a PromptQuorum que Loci tiene su propio motor de inferencia (hasta 7× más rápido que llama.cpp en ciertos modelos), un arnés de agentes y conexiones con apps de mensajería. La [página de mensajería](https://askloci.ai/chat/) de Loci (leída el 26 dic 2026) dice que Loci llegará pronto a iMessage, Discord, Slack, Telegram, WhatsApp y más, y ofrece una lista de espera; por eso las conexiones de mensajería no están confirmadas. PromptQuorum no ha probado estas afirmaciones ni ha medido la velocidad en un Mac.',
          '**Mejor para:** un asistente sin conexión sencillo que también funciona en el móvil, y usuarios de Mac que quieran probar a dejar que un agente de programación use un modelo local.',
        ],
      },
      newerApps: {
        id: 'newer-apps',
        title: 'Apps recientes para Apple Silicon: Osaurus, MLX Studio, Nativ y Ekorbia',
        content:
          '**Cuatro apps recientes ejecutan modelos en Mac con Apple Silicon: Osaurus, MLX Studio, Nativ y Ekorbia.** Cada una tiene una reseña de PromptQuorum: [reseña de Osaurus](/es/power-local-llm/osaurus-ai-review), [reseña de MLX Studio](/es/power-local-llm/mlx-studio-review), [reseña de Nativ](/es/power-local-llm/nativ-review), [reseña de Ekorbia](/es/power-local-llm/ekorbia-review). Los datos de abajo proceden del sitio o del repositorio de cada creador; PromptQuorum no ha probado estas apps.',
        columns: ['App', 'Coste / licencia', 'Requisito de Mac', 'Interfaz', 'Mejor para'],
        rows: [
          { 'App': '[Osaurus](https://osaurus.ai)', 'Coste / licencia': 'Gratis (MIT)', 'Requisito de Mac': 'Apple Silicon, macOS 15.5+', 'Interfaz': 'App de Mac', 'Mejor para': 'Modelos MLX locales, nube opcional' },
          { 'App': '[MLX Studio](https://mlx.studio)', 'Coste / licencia': 'Gratis (motor: Apache-2.0)', 'Requisito de Mac': 'Apple Silicon (M1–M5), macOS 14.5+', 'Interfaz': 'App de Mac, API local', 'Mejor para': 'Modelos MLX con API local' },
          { 'App': '[Nativ](https://runnativ.ai)', 'Coste / licencia': 'Gratis (MIT)', 'Requisito de Mac': 'Apple Silicon, macOS 26+', 'Interfaz': 'App de Mac', 'Mejor para': 'Chat sin conexión con modelos MLX' },
          { 'App': '[Ekorbia](https://ekorbia.com)', 'Coste / licencia': 'Gratis (MIT)', 'Requisito de Mac': 'Apple Silicon, macOS 12+', 'Interfaz': 'App de escritorio', 'Mejor para': 'Modelos pequeños en un Mac de 8 GB' },
        ],
        note:
          'Últimas versiones de GitHub, leídas el 26 dic 2026: Osaurus 1.0.25 (22 dic 2026), MLX Studio v1.6.105 (25 dic 2026), Nativ v1.1.0 (16 dic 2026), Ekorbia v0.9.0 (5 dic 2026). Los requisitos de Mac proceden del README o del sitio de cada creador. La etiqueta Apache-2.0 de MLX Studio es la licencia de su motor de código abierto vMLX, según el [repositorio de vMLX](https://github.com/jjang-ai/vmlx).',
      },
      memory: {
        id: 'memory',
        title: '¿Cuánta memoria necesita tu Mac?',
        content:
          '**La memoria unificada es el límite, elijas la app que elijas.** La app cambia la interfaz, no la memoria que necesita un modelo.',
        items: [
          'El README de Jan da una guía inicial: unos 8 GB de RAM para modelos de 3B, 16 GB para modelos de 7B y 32 GB para modelos de 13B. Son cifras de memoria total del Mac, con macOS incluido: un modelo de 3B cabe en un Mac de 8 a 16 GB y uno de 7B necesita 16 GB.',
          'La página de requisitos del sistema de LM Studio recomienda 16 GB de RAM o más en un Mac y señala que un Mac de 8 GB puede funcionar con modelos más pequeños.',
          'Los modelos cuantizados más grandes necesitan más memoria; revisa la ficha del modelo antes de descargarlo y deja memoria libre para macOS.',
          'El formato del modelo también importa: en Apple Silicon, LM Studio ejecuta modelos GGUF (llama.cpp) y MLX. Comprueba qué formato ofrece la descarga.',
          '**Ver qué ocupa memoria ahora:** `ollama ps` lista los modelos de Ollama cargados; [LLM Radar](/es/power-local-llm/llm-radar-review), un monitor de la barra de menús que no hemos probado, muestra según su creador los modelos cargados en varias apps.',
          'Para elegir hardware según el modelo de Mac, consulta [Mejor Mac para IA local](/es/power-local-llm/best-mac-for-local-ai-2026) y [Mejores modelos de Ollama para Apple Silicon](/es/local-llms/best-models-apple-silicon).',
        ],
      },
      macAppsByJob: {
        id: 'mac-apps-by-job',
        title: 'Apps de Mac por tarea',
        content:
          '**Para una tarea concreta, abre la lista de Mac correspondiente.** Cada lista de abajo cubre una tarea en el Mac, desde el dictado y la traducción hasta los agentes de código y la generación de imágenes.',
        items: [
          '[Mejores apps locales para chatear con documentos en Mac: 8 opciones para consultar tus archivos en el Mac](/es/power-local-llm/best-local-chat-with-documents-apps-for-mac)',
          '[Mejores frameworks RAG locales para Mac: 8 opciones para instalar y construir](/es/power-local-llm/best-local-rag-frameworks-for-mac)',
          '[Mejores asistentes de código con IA local para Mac: 8 opciones para VS Code, JetBrains, Zed y más](/es/power-local-llm/best-local-ai-code-assistants-for-mac)',
          '[Mejores agentes de programación locales para la terminal en Mac: 8 opciones para la línea de comandos en macOS](/es/power-local-llm/best-local-terminal-coding-agents-for-mac)',
          '[Mejores agentes de IA local para Mac: 8 opciones para tareas de varios pasos en tu Mac](/es/power-local-llm/best-local-ai-agents-for-mac)',
          '[Mejores agentes de IA local para controlar un Mac: 8 opciones que ven, hacen clic y escriben en las apps del Mac](/es/power-local-llm/best-local-computer-use-agents-for-mac)',
          '[Mejores asistentes personales de IA local para Mac: 8 opciones para Apple silicon y apps de Apple](/es/power-local-llm/best-local-ai-personal-assistants-for-mac)',
          '[Mejores apps de notas con IA local para Mac: 8 opciones para notas, vaults y diarios](/es/power-local-llm/best-local-ai-notes-apps-for-mac)',
          '[Mejores apps de escritura con IA local para Mac: 8 opciones para autocompletar y redactar correos](/es/power-local-llm/best-local-ai-writing-apps-for-mac)',
          '[Mejores apps de búsqueda con IA local para Mac: 8 opciones para encontrar archivos, notas y correo en tu Mac](/es/power-local-llm/best-local-ai-search-apps-for-mac)',
          '[Mejores herramientas de flujos de trabajo con IA local para Mac: 8 opciones para automatizar tareas en tu Mac](/es/power-local-llm/best-local-ai-workflow-builders-for-mac)',
          '[Mejores apps de IA local para notas de reuniones en Mac: 8 opciones para llamadas y resúmenes](/es/power-local-llm/best-local-ai-meeting-notes-apps-for-mac)',
          '[Mejores apps de dictado sin conexión para Mac: 8 opciones para escribir con la voz en cualquier app del Mac](/es/power-local-llm/best-offline-dictation-apps-for-mac)',
          '[Mejores apps de voz a texto sin conexión para Mac: 8 opciones para archivos, subtítulos y subtítulos en vivo](/es/power-local-llm/best-offline-speech-to-text-apps-for-mac)',
          '[Mejor motor TTS local para Mac (2026): qué usa realmente Apple Silicon](/es/power-local-llm/best-local-tts-mac)',
          '[Mejores apps de clonación de voz para Mac: 8 opciones para clonar una voz en tu propio Mac](/es/power-local-llm/best-local-voice-cloning-apps-for-mac)',
          '[Mejores apps de subtítulos y doblaje para Mac: 8 opciones para Apple silicon e Intel](/es/power-local-llm/best-local-subtitle-dubbing-apps-for-mac)',
          '[Mejores apps de traducción sin conexión para Mac: 8 opciones para cualquier app, Safari y libros](/es/power-local-llm/best-offline-translation-apps-for-mac)',
          '[Mejores apps de OCR locales para Mac: 8 opciones para capturas, escaneos y PDF](/es/power-local-llm/best-local-ocr-apps-for-mac)',
          '[Mejores apps de generación de imágenes con IA local para Mac: 8 opciones según chip y macOS](/es/power-local-llm/best-local-image-generation-apps-for-mac)',
          '[Mejores apps locales de edición y ampliación de fotos con IA para Mac: 8 opciones según chip y versión de macOS](/es/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac)',
          '[Mejores apps de biblioteca de fotos con IA local para Mac: 8 opciones para buscar y ordenar fotos](/es/power-local-llm/best-local-ai-photo-libraries-for-mac)',
          '[Mejores apps de edición de video con IA local para Mac: 8 opciones para subtítulos, clips y escalado](/es/power-local-llm/best-local-ai-video-editing-apps-for-mac)',
          '[Mejores apps de música y audio con IA local para Mac: 8 opciones para canciones, stems y plug-ins](/es/power-local-llm/best-local-ai-music-audio-apps-for-mac)',
          '[Mejores motores de inferencia de LLM locales para Mac: 8 opciones para Apple Silicon](/es/power-local-llm/best-local-inference-engines-for-mac)',
          '[Mejores servidores MCP locales para Mac: 8 opciones para correo, notas, código y apps del Mac](/es/power-local-llm/best-local-mcp-servers-for-mac)',
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'Todas las apps de Mac del directorio',
        content: 'Esta tabla lista cada app de Mac con reseña de PromptQuorum, agrupada por categoría. Se rellena desde el directorio, así que las apps reseñadas recientemente aparecen sin edición manual. Haz clic en un nombre para abrir su reseña.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Instalar LM Studio u oMLX en un Mac Intel.** Ambos requieren Apple Silicon. Usa Ollama (solo CPU en Intel) o AnythingLLM.',
          '**Esperar que el servidor web de Open WebUI ejecute modelos.** Es solo la interfaz; instala antes Ollama u otro backend, o activa el motor llama.cpp en Open WebUI Desktop.',
          '**Suponer que toda app de chat es totalmente local.** Jan, Msty, Chatbox, Open WebUI y AnythingLLM también pueden conectarse a proveedores en la nube, y Ollama ofrece modelos en la nube opcionales; revisa el ajuste del modelo o proveedor antes de enviar texto privado.',
          '**Descargar un modelo más grande que tu memoria.** La app lo instalará, pero las respuestas serán lentas o fallarán. Empieza con uno pequeño y ve subiendo.',
          '**Instalar cinco apps con carpetas de modelos separadas.** Cada app puede guardar su propia copia del mismo modelo; quédate con una o dos para ahorrar espacio en disco.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (última versión 0.4.32, 19 dic 2026; [notas de la versión](https://lmstudio.ai/changelog/lmstudio)).',
          'Ollama — [ollama.com](https://ollama.com) (última versión v0.40.26, 24 dic 2026; [notas de la versión](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (última versión v0.8.8, 28 oct 2026; [notas de la versión](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (última versión Msty Studio 3.0.3, 25 dic 2026; [notas de la versión](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (última versión v1.21.0, 11 dic 2026; [notas de la versión](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (última versión v0.14.3, 18 dic 2026; [notas de la versión](https://github.com/open-webui/open-webui/releases); [página de licencia](https://docs.openwebui.com/license)).',
          'oMLX — [omlx.ai](https://omlx.ai) (última versión v0.8.9, 23 dic 2026; [notas de la versión](https://github.com/jundot/omlx/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (última versión v1.25.2, 25 dic 2026; [notas de la versión](https://github.com/chatboxai/chatbox/releases)).',
          'Loci — [askloci.ai](https://askloci.ai) (Mac App Store v2.1.9, 25 nov 2026, macOS 26.2+: [ficha de Mac](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318); iOS v1.3.45, 25 nov 2026: [ficha de iOS](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748); interfaz para agentes de programación: [página de agentes](https://askloci.ai/agents); compatibilidad con Intel: [página para Mac](https://askloci.ai/local-llm-mac/); mensajería: [página de mensajería](https://askloci.ai/chat/); licencia: [términos de uso](https://askloci.ai/terms)).',
          'Requisitos del sistema de LM Studio — [lmstudio.ai/docs/app/system-requirements](https://lmstudio.ai/docs/app/system-requirements) (Apple Silicon, macOS 14).',
          'Documentación de Ollama para macOS — [github.com/ollama/ollama](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) (macOS 14+, chip M o x86 solo CPU) y la [fórmula de Homebrew](https://formulae.brew.sh/formula/ollama).',
          'README de Jan — [github.com/janhq/jan](https://github.com/janhq/jan) (macOS 13.6+, guía de RAM).',
          'README de oMLX — [github.com/jundot/omlx](https://github.com/jundot/omlx) (macOS 15+, Apple Silicon, Apache-2.0).',
          'Instalación de AnythingLLM en macOS — [docs.anythingllm.com](https://docs.anythingllm.com/installation-desktop/macos) (macOS 13.3+ para la versión de escritorio v1.21.0 y posteriores; instaladores para Apple Silicon e Intel).',
          'README de Chatbox — [github.com/chatboxai/chatbox](https://github.com/chatboxai/chatbox) (macOS 11+, Apple Silicon e Intel).',
          'Acceso por red — [FAQ de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), [LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network), [README de PocketPal AI](https://github.com/a-ghorbani/PocketPal-AI).',
          'Apps recientes para Apple Silicon — Osaurus ([osaurus.ai](https://osaurus.ai); [versiones](https://github.com/osaurus-ai/osaurus/releases)), MLX Studio ([mlx.studio](https://mlx.studio); [versiones](https://github.com/jjang-ai/vmlx/releases)), Nativ ([runnativ.ai](https://runnativ.ai); [versiones](https://github.com/Neywa-Labs/nativ/releases)), Ekorbia ([ekorbia.com](https://ekorbia.com); [versiones](https://github.com/ekorbia/ekorbia-desktop/releases)); datos de versión leídos el 26 dic 2026.',
          'Motor y ajustes de Ollama — [notas de la versión v0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0) (MLX en Apple Silicon), [documentación sobre longitud de contexto](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), [preguntas frecuentes](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) (desactivar las funciones en la nube).',
          'Páginas de precios e instalación — [LM Studio: gratis para el trabajo](https://lmstudio.ai/blog/free-for-work), [precios de Msty](https://msty.ai/pricing), [términos de uso de Msty](https://msty.ai/terms/), [guía de instalación de Msty](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade), [precios de Chatbox](https://chatboxai.app/en/pricing).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es la mejor app de IA local para Mac?',
            a: 'LM Studio es la primera app más fácil (gratuita, Apple Silicon, macOS 14+). Ollama encaja con usuarios de terminal y desarrolladores. Jan es una buena app de chat de código abierto. La mejor opción depende de si quieres una ventana, una línea de comandos o una interfaz de navegador.',
          },
          {
            q: '¿Cuáles son las mejores alternativas a LM Studio en Mac?',
            a: 'Ollama (línea de comandos y API), Jan (app de chat de código abierto), Msty (chat multimodelo), AnythingLLM (chat de documentos) y Chatbox (cliente ligero). Open WebUI es una interfaz de navegador que se combina con Ollama, no un sustituto directo.',
          },
          {
            q: '¿Puedo instalar Ollama con Homebrew?',
            a: 'Sí. Homebrew tiene una fórmula de ollama, así que `brew install ollama` funciona. También puedes montar la imagen de disco oficial y arrastrar Ollama a Aplicaciones.',
          },
          {
            q: '¿Funcionan estas apps en Mac Intel?',
            a: 'Algunas sí. LM Studio y oMLX requieren Apple Silicon, igual que las cuatro apps más recientes (Osaurus, MLX Studio, Nativ y Ekorbia). Ollama funciona en Mac Intel en modo solo CPU y AnythingLLM publica un instalador para Intel. La página para Mac de Loci dice que su descarga directa no admite Mac Intel, mientras que su página de agentes menciona la versión de App Store para Mac Intel; comprueba antes la ficha del Mac App Store. Open WebUI funciona en un navegador, pero el backend que conectes tiene que ejecutarse en algún sitio.',
          },
          {
            q: '¿Son gratuitas estas apps?',
            a: 'LM Studio, Ollama, Jan, AnythingLLM, Open WebUI, oMLX y Chatbox se descargan gratis; Msty tiene nivel gratuito y opciones de pago. Las licencias difieren: Ollama y AnythingLLM son MIT, oMLX es Apache-2.0, Chatbox Community Edition es GPL-3.0, LM Studio es de código cerrado y Msty tiene sus propias condiciones de licencia.',
          },
          {
            q: '¿Qué app elijo para chatear con mis propios documentos?',
            a: 'AnythingLLM está pensada para eso: un chat de documentos con almacén de vectores incluido. Open WebUI también admite chat de documentos una vez conectado a un backend como Ollama.',
          },
          {
            q: '¿Necesito Open WebUI si ya uso Ollama?',
            a: 'No. Ollama funciona desde la terminal y con su propia app de escritorio. Open WebUI añade a Ollama una interfaz de navegador, varios usuarios y más funciones.',
          },
          {
            q: '¿Funciona un LLM local en Mac sin conexión?',
            a: 'Sí, con los modelos que ya has descargado. LM Studio, Ollama, Jan, oMLX, AnythingLLM (motor integrado), Open WebUI Desktop (motor llama.cpp opcional) y Msty (motores de inferencia locales, según su página de precios) pueden ejecutar modelos en tu Mac. Los modelos en la nube, los proveedores en la nube y la búsqueda web necesitan conexión a internet.',
          },
          {
            q: '¿Cuánta RAM necesito?',
            a: 'Depende del modelo, no de la app. El README de Jan sugiere unos 8 GB de RAM para modelos de 3B y 16 GB para modelos de 7B. Son cifras de memoria total del Mac, con macOS incluido: un modelo de 3B cabe en un Mac de 8 a 16 GB y uno de 7B necesita 16 GB. Los modelos más grandes necesitan más; revisa la ficha de cada modelo.',
          },
          {
            q: '¿Puedo ejecutar Llama u otros LLM en local en un MacBook Pro?',
            a: 'Sí, si el modelo cabe en tu memoria unificada. LM Studio requiere Apple Silicon y macOS 14 o posterior; Ollama requiere macOS 14 o posterior y también funciona en Mac Intel, solo con la CPU. Empieza con un modelo pequeño.',
          },
          {
            q: '¿Qué alternativas a Ollama hay en Mac?',
            a: 'LM Studio si quieres una app gráfica, Jan si quieres una app de chat de código abierto y oMLX si quieres un servidor MLX en Apple Silicon con macOS 15 o posterior. El servidor web de Open WebUI por sí solo no es una alternativa, porque necesita un backend de modelos; Open WebUI Desktop puede ejecutar modelos con su motor llama.cpp opcional.',
          },
          {
            q: '¿Qué app es un ejecutor ligero de LLM local para Mac?',
            a: 'Si no necesitas una ventana de chat, ejecuta Ollama desde el terminal. Chatbox es un cliente de chat pequeño que se conecta a un servidor de Ollama o LM Studio; por sí mismo no ejecuta modelos. PromptQuorum no ha medido el consumo de memoria de estas apps.',
          },
          {
            q: '¿Puede una app del teléfono usar los modelos de mi Mac?',
            a: 'Ollama y LM Studio pueden ofrecer su API a otros dispositivos de la red local si lo activas; por defecto, Ollama solo atiende al propio Mac. PocketPal AI menciona una opción de servidor remoto. PromptQuorum no ha probado esta combinación. Úsala solo en una red de confianza.',
          },
          {
            q: '¿Cuál es el mejor LLM local para Mac?',
            a: 'Depende de tu memoria, no de la app. Como guía inicial, el README de Jan indica unos 8 GB de RAM para modelos de 3B, 16 GB para modelos de 7B y 32 GB para modelos de 13B. Instala primero LM Studio u Ollama y elige después un modelo que quepa; la guía «Mejores modelos de Ollama para Apple Silicon» ordena los modelos por tamaño de memoria.',
          },
          {
            q: '¿Cuál es la mejor forma de ejecutar un LLM local en un Mac?',
            a: 'Para la mayoría, LM Studio: instala la app, descarga dentro de ella un modelo pequeño y empieza a chatear. Si prefieres la terminal, instala Ollama con `brew install ollama` o con la imagen de disco y lanza un modelo con `ollama run` y el nombre del modelo. LM Studio requiere Apple Silicon; Ollama también funciona en Mac Intel, solo con CPU.',
          },
          {
            q: '¿Ollama usa MLX en un Mac?',
            a: 'En Apple Silicon, sí, para los modelos compatibles. Las notas de la versión v0.40.0 de Ollama (25 sep 2026) indican que las arquitecturas compatibles con el runtime MLX se ejecutan automáticamente en MLX. PromptQuorum no ha medido la diferencia de velocidad. Los Mac Intel ejecutan Ollama solo con CPU.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejor Mac para IA local](/es/power-local-llm/best-mac-for-local-ai-2026) — qué Mac elegir para modelos locales.',
          '[Ollama en Mac: instalación en Apple Silicon](/es/local-llms/ollama-on-mac-apple-silicon-setup-2026) — instalación y primer modelo.',
          '[MLX, Ollama y llama.cpp en Mac](/es/local-llms/mlx-vs-ollama-vs-llama-cpp-mac) — comparación de motores.',
          '[Mejores modelos de Ollama para Apple Silicon](/es/local-llms/best-models-apple-silicon) — modelos según la memoria.',
          '[LM Studio, Jan y GPT4All](/es/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — comparación de apps de escritorio.',
          '[Mejores interfaces para LLM local](/es/local-llms/best-local-llm-frontends) — interfaces de chat de navegador y escritorio para Ollama.',
          '[Mejores apps de LLM local para iPhone](/es/power-local-llm/best-local-llm-apps-iphone) — el equivalente para iPhone.',
          '[Directorio de software de LLM local](/es/directory) — todas las apps de LLM local, filtrables por Mac.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Mac(맥) 로컬 LLM 앱 추천 2026: LM Studio, Ollama와 대안 앱 비교',
    seoTitle: '맥 로컬 LLM 앱 추천 2026: LM Studio·Ollama',
    intro:
      '이 가이드는 2026년에 Mac에서 LLM을 실행하기 위한 LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox 여덟 가지 앱을 비교합니다. 비용, 라이선스, Mac 요구 사항, 각 앱이 잘하는 분야를 다루며, 각 앱의 최신 릴리스는 공식 출처에서 확인했습니다. 추천은 각 개발사의 문서를 근거로 하며, PromptQuorum은 이 페이지를 위해 이 앱들을 실행하지 않았습니다.',
    metaDescription:
      '맥(Mac)에서 쓰는 로컬 LLM 앱 비교: LM Studio, Ollama와 Jan, Msty, AnythingLLM 등 대안. 비용, 라이선스, macOS 요건, 추천 용도를 정리했습니다.',
    heroImage: '/images/best-local-llm-apps-mac-hero-ko.webp',
    twitterDescription:
      '2026년 Mac용 로컬 LLM 앱 추천: LM Studio(가장 쉬운 GUI), Ollama(CLI와 API), Jan, Msty, AnythingLLM(문서), Open WebUI, oMLX(MLX), Chatbox.',
    audience:
      '자신의 Mac에서 AI 모델을 실행하려는 사용자. 첫 앱을 고르는 입문자부터 로컬 API가 필요한 개발자까지 대상으로 합니다.',
    readTime: '9분 읽기',
    educationalLevel: 'Beginner',
    primaryTerm: 'Mac용 로컬 LLM 앱',
    targetKeywords: [
      'mac 로컬 llm 추천',
      'mac 로컬 ai 앱',
      'lm studio 대안 mac',
      'ollama mac',
      'mac llm 실행',
      'homebrew llm',
      '로컬 llm 소프트웨어 mac',
      'mac llm gui',
      '맥 로컬 llm',
      'mac local llm',
      'ollama 대안 mac',
    ],
    leadAnswerBlock:
      '**대부분의 Mac 사용자에게는 LM Studio(무료 GUI 앱, Apple Silicon, macOS 14 이상)에 작은 모델을 내려받는 방법을 추천합니다. 명령줄과 로컬 API가 필요하면 Ollama, 오픈소스 채팅 앱을 원하면 Jan을 선택하세요.** AnythingLLM, Open WebUI, Msty, oMLX, Chatbox는 각각 문서, 브라우저 접속, 다중 모델 채팅, MLX 추론, 가벼운 클라이언트를 맡습니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년 Mac에서 가장 좋은 로컬 LLM 앱은 무엇입니까?',
        answer:
          '가장 쉬운 시작은 LM Studio입니다. Apple Silicon Mac과 macOS 14 이상이 필요한 무료 GUI 앱이며 모델 탐색기가 내장되어 있습니다. 터미널 사용자와 개발자에게는 Ollama(MIT, macOS 14 이상, Homebrew 한 줄 설치)가 맞습니다. Jan은 무료 오픈소스 채팅 앱입니다. 나머지 다섯 앱은 문서(AnythingLLM), 브라우저 인터페이스(Open WebUI), 다중 모델 채팅(Msty), Apple MLX 추론(oMLX), 가벼운 클라이언트(Chatbox)를 담당합니다.',
        bullets: [
          'LM Studio — 무료 GUI 앱, Apple Silicon 전용, macOS 14 이상. 가장 쉬운 첫 설치.',
          'Ollama — MIT, macOS 14 이상, Apple M 시리즈 GPU 지원(Intel Mac은 CPU만). CLI, 로컬 API, 데스크톱 앱.',
          'Jan — 무료 오픈소스 데스크톱 채팅 앱으로 Mac에서 모델을 실행합니다.',
          'AnythingLLM — MIT, Apple Silicon과 Intel용 데스크톱 설치 파일 제공. 내 문서와 채팅.',
          'Open WebUI — Ollama 등 백엔드에 연결하는 브라우저 채팅 UI. Docker 또는 pip로 설치.',
          'oMLX — Apache-2.0, Apple Silicon 전용, macOS 15 이상. MLX 기반 추론 서버와 Mac 앱.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '어떤 Mac 앱을 먼저 설치해야 합니까?', anchor: '#which-app' },
      { label: 'Mac 앱 비교표', anchor: '#comparison-table' },
      { label: 'LM Studio: 가장 쉬운 GUI 앱', anchor: '#lmstudio' },
      { label: 'Ollama: 명령줄, API, 데스크톱 앱', anchor: '#ollama' },
      { label: 'Jan: 오픈소스 채팅 앱', anchor: '#jan' },
      { label: 'Msty: 다중 모델 채팅', anchor: '#msty' },
      { label: 'AnythingLLM: 내 문서와 채팅', anchor: '#anythingllm' },
      { label: 'Open WebUI: 브라우저 채팅 인터페이스', anchor: '#openwebui' },
      { label: 'oMLX: Apple Silicon용 MLX 추론 서버', anchor: '#omlx' },
      { label: 'Chatbox: 가벼운 클라이언트', anchor: '#chatbox' },
      { label: 'Loci: Mac 에이전트 인터페이스를 갖춘 오프라인 어시스턴트', anchor: '#loci' },
      { label: 'Apple Silicon용 신규 앱: Osaurus, MLX Studio, Nativ, Ekorbia', anchor: '#newer-apps' },
      { label: 'Mac에는 메모리가 얼마나 필요합니까?', anchor: '#memory' },
      { label: '용도별 Mac 앱', anchor: '#mac-apps-by-job' },
      { label: '디렉터리의 모든 Mac 앱', anchor: '#all-apps' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 글', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Mac에서는 LM Studio가 가장 시작하기 쉽습니다.** 모델 탐색기가 있는 무료 GUI 앱이며 Apple Silicon Mac과 macOS 14 이상이 필요합니다(LM Studio 문서).',
          '**Ollama는 터미널 사용자와 개발자에게 맞습니다.** MIT 라이선스, macOS 14 이상, Apple M 시리즈 GPU에서 동작하며(Intel Mac은 CPU만) 디스크 이미지 또는 `brew install ollama`로 설치합니다.',
          '**Jan은 오픈소스 채팅 앱입니다.** 모델을 로컬에서 실행하는 무료 데스크톱 앱이며 README에는 macOS 13.6 이상으로 표기되어 있습니다.',
          '**AnythingLLM은 내 문서에 적합합니다.** MIT 라이선스이며 Apple Silicon과 Intel Mac용 데스크톱 설치 파일, 문서 채팅이 내장되어 있습니다.',
          '**Open WebUI는 무엇보다 브라우저 인터페이스입니다.** 웹 서버(Docker 또는 pip)는 Ollama 등 백엔드에 연결하며, 별도의 Open WebUI Desktop 앱은 선택형 내장 llama.cpp 엔진으로 모델을 실행할 수도 있습니다.',
          '**Msty와 Chatbox는 다중 공급자 채팅 클라이언트입니다.** 둘 다 로컬 모델과 클라우드 공급자를 쓸 수 있으므로 개인정보가 중요하다면 공급자 설정을 확인하십시오.',
          '**oMLX는 Apple Silicon에서 MLX 기반 추론을 원하는 경우에 맞습니다.** Apache-2.0 서버와 Mac 앱이며 macOS 15 이상이 필요합니다.',
          '**모델 크기를 정하는 것은 앱이 아니라 메모리입니다.** Jan의 README는 3B 모델에 약 8 GB, 7B 모델에 16 GB RAM을 안내하며, 이 목록의 어떤 앱도 같은 한계를 따릅니다. 이 수치는 macOS를 포함한 Mac 전체 메모리 기준입니다. 3B 모델은 8~16 GB Mac에서 쓸 수 있고, 7B 모델에는 16 GB가 필요합니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**비교한 앱:** LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox. 별도로 Loci와 새로 나온 Apple Silicon 앱 4종(Osaurus, MLX Studio, Nativ, Ekorbia)도 소개합니다.',
          '**최신 업스트림 릴리스:** LM Studio 0.4.32(2026년 12월 19일) · Ollama v0.40.26(2026년 12월 24일) · Jan v0.8.8(2026년 10월 28일) · Open WebUI v0.14.3(2026년 12월 18일) · oMLX v0.8.9(2026년 12월 23일) · AnythingLLM v1.21.0(2026년 12월 11일) · Msty Studio 3.0.3(2026년 12월 25일) · Chatbox v1.25.2(2026년 12월 25일).',
          '**Apple Silicon 전용:** LM Studio와 oMLX, 그리고 더 새로운 네 앱(Osaurus, MLX Studio, Nativ, Ekorbia, 각 개발사 사이트 기준). Intel Mac에서는 Ollama(CPU만)와 AnythingLLM을 실행할 수 있습니다.',
          '**Mac에서 모델 실행:** LM Studio, Ollama, Jan, oMLX, AnythingLLM(내장 엔진), Open WebUI Desktop(선택형 llama.cpp 엔진), Msty(로컬 추론 엔진, [요금 페이지](https://msty.ai/pricing) 기준). **클라우드 모델이나 공급자도 제공:** Jan, Ollama(선택형 클라우드 모델), Msty, Chatbox, Open WebUI, AnythingLLM.',
          '**벤치마크 없음:** PromptQuorum은 이 앱들의 Mac 초당 토큰 수를 측정하지 않았습니다. 이 가이드는 공식 출처의 사실을 비교합니다.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '어떤 Mac 앱을 먼저 설치해야 합니까?',
        content:
          '**창과 모델 탐색기가 있고 터미널은 쓰고 싶지 않다면 LM Studio로 시작하고, 명령줄이 편하거나 다른 도구용 로컬 API가 필요하다면 Ollama로 시작하십시오.** 둘 다 무료이며 모델은 Mac에서 실행됩니다. 같은 모델 위에 브라우저 인터페이스나 문서 채팅을 얹고 싶다면 나중에 Open WebUI나 AnythingLLM을 추가하면 됩니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '2026년 대부분의 Mac 사용자에게는 LM Studio(무료, Apple Silicon, macOS 14 이상)에 작은 모델을 내려받는 방법을 추천하며, 터미널을 선호하거나 로컬 API가 필요하면 Ollama가 맞습니다.',
          },
          {
            type: 'plain-terms',
            text: 'LM Studio는 버튼이 있는 일반적인 Mac 앱입니다. Ollama는 터미널이나 다른 앱에서 다루는 백그라운드 서비스입니다. 작업 방식에 맞는 쪽을 고르면 되고 둘 다 설치해도 됩니다.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Mac 앱 비교표',
        content:
          '**주요 여덟 앱은 세 가지에서 다릅니다. 사용 방식(창, 터미널, 브라우저), 클라우드 모델에 연결할 수 있는지, 지원하는 Mac입니다.** Loci는 새로 추가된 앱으로 맨 마지막에 있습니다. 에이전트와 속도에 관한 내용은 개발사의 주장이며 PromptQuorum이 테스트하지 않았습니다.',
        columns: ['앱', '비용·라이선스', 'Mac 요구 사항', '인터페이스', '추천 용도'],
        rows: [
          { '앱': '[LM Studio](https://lmstudio.ai)', '비용·라이선스': '무료(비공개 소스)', 'Mac 요구 사항': 'Apple Silicon, macOS 14+', '인터페이스': '데스크톱 앱', '추천 용도': '쉬운 첫 설치' },
          { '앱': '[Ollama](https://ollama.com)', '비용·라이선스': '무료(MIT)', 'Mac 요구 사항': 'macOS 14+, Intel은 CPU만', '인터페이스': 'CLI, API, 앱', '추천 용도': '개발자, 로컬 API' },
          { '앱': '[Jan](https://jan.ai)', '비용·라이선스': '무료(오픈소스)', 'Mac 요구 사항': 'macOS 13.6+(README)', '인터페이스': '데스크톱 앱', '추천 용도': '오픈소스 채팅' },
          { '앱': '[Msty](https://msty.ai)', '비용·라이선스': '프리미엄(유료 라이선스)', 'Mac 요구 사항': 'Apple Silicon·Intel 빌드(최소 macOS 미표기)', '인터페이스': '데스크톱 앱', '추천 용도': '다중 모델 채팅' },
          { '앱': '[AnythingLLM](https://anythingllm.com)', '비용·라이선스': '무료(MIT)', 'Mac 요구 사항': 'macOS 13.3+, Apple Silicon·Intel', '인터페이스': '데스크톱 앱, 웹', '추천 용도': '문서와 채팅' },
          { '앱': '[Open WebUI](https://openwebui.com)', '비용·라이선스': '무료(수정된 BSD 계열)', 'Mac 요구 사항': '브라우저가 있는 모든 Mac', '인터페이스': '브라우저(Docker/pip)', '추천 용도': '브라우저 채팅 UI' },
          { '앱': '[oMLX](https://omlx.ai)', '비용·라이선스': '무료(Apache-2.0)', 'Mac 요구 사항': 'Apple Silicon, macOS 15+', '인터페이스': 'Mac 앱, 서버', '추천 용도': 'MLX 추론' },
          { '앱': '[Chatbox](https://chatboxai.app)', '비용·라이선스': '무료(GPL-3.0)', 'Mac 요구 사항': 'macOS 11+, Apple Silicon·Intel', '인터페이스': '데스크톱 앱, 웹', '추천 용도': '가벼운 클라이언트' },
          { '앱': '[Loci](https://askloci.ai)', '비용·라이선스': '무료(독점 라이선스)', 'Mac 요구 사항': 'macOS 26.2+', '인터페이스': '데스크톱 앱, MCP/API', '추천 용도': '오프라인 어시스턴트' },
        ],
        note:
          'Mac 요구 사항은 각 프로젝트의 자체 문서에 따랐습니다. 프로젝트가 공개하지 않은 경우 추측하지 않고 표에 그렇게 표기했습니다.',
      },
      lmstudio: {
        id: 'lmstudio',
        title: 'LM Studio: 가장 쉬운 GUI 앱',
        content:
          '**LM Studio는 일반적인 앱 창으로 Mac에서 모델을 실행하려는 경우에 맞는 선택입니다.** 모델 탐색기, 채팅 화면, 로컬 서버 모드를 갖추고 있습니다. 전체 리뷰: [LM Studio 리뷰](/ko/power-local-llm/lm-studio-review).',
        items: [
          '**개요:** 로컬 모델용 무료 GUI 앱입니다. LM Studio 사이트는 런타임을 내부적으로 MLX와 llama.cpp를 사용한다고 설명합니다. 비공개 소스이며 개인·업무용 모두 무료입니다.',
          '**최신 릴리스:** 0.4.32, 2026년 12월 19일([출처](https://lmstudio.ai/changelog/lmstudio)).',
          '**Mac 요구 사항:** LM Studio 시스템 요구 사항 페이지에 따르면 Apple Silicon Mac(문서에는 M1~M4 표기)과 macOS 14 이상이 필요합니다. Intel Mac은 지원하지 않습니다.',
          '**추천 대상:** 터미널 없이 탐색, 다운로드, 채팅을 하려는 처음 사용하는 분.',
        ],
      },
      ollama: {
        id: 'ollama',
        title: 'Ollama: 명령줄, API, 데스크톱 앱',
        content:
          '**Ollama는 터미널 사용자와 로컬 모델 API가 필요한 용도에 맞습니다.** 명령줄, HTTP API, 데스크톱 앱을 갖춘 백그라운드 서비스로 동작합니다. 전체 리뷰: [Ollama 리뷰](/ko/power-local-llm/ollama-review). 설치 가이드: [Mac에서 Ollama 사용하기](/ko/local-llms/ollama-on-mac-apple-silicon-setup-2026).',
        items: [
          '**개요:** MIT 라이선스 런타임입니다. 디스크 이미지를 마운트하거나 Homebrew(`brew install ollama`, Homebrew에 formula가 있습니다)로 설치합니다.',
          '**최신 릴리스:** v0.40.26, 2026년 12월 24일([출처](https://github.com/ollama/ollama/releases)).',
          '**Mac 요구 사항:** macOS Sonoma(14) 이상. Apple M 시리즈 칩은 CPU와 GPU를 지원하고 Intel Mac은 CPU로만 동작합니다(Ollama macOS 문서).',
          '**엔진:** Ollama v0.40.0 릴리스 노트(2026년 9월 25일)에 따르면 Apple Silicon에서는 MLX 런타임이 지원하는 모델 아키텍처가 자동으로 MLX에서 실행됩니다([릴리스 노트](https://github.com/ollama/ollama/releases/tag/v0.40.0)).',
          '**컨텍스트 길이:** Ollama 문서는 사용 가능한 VRAM에 따라 기본 컨텍스트 길이를 정하며 24 GiB 미만에서는 4k 토큰입니다. 긴 프롬프트가 잘리면 [컨텍스트 길이 문서](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx)를 확인하십시오.',
          '**클라우드 모델:** Ollama는 클라우드 모델도 실행할 수 있습니다. 모든 것을 Mac 안에 두려면 `OLLAMA_NO_CLOUD=1` 또는 `~/.ollama/server.json`의 `disable_ollama_cloud`로 클라우드 기능을 끄십시오([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).',
          '**추천 대상:** 개발자, 스크립트, Open WebUI 등 채팅 앱의 백엔드.',
        ],
      },
      jan: {
        id: 'jan',
        title: 'Jan: 오픈소스 채팅 앱',
        content:
          '**Jan은 모델을 로컬에서 실행하는 무료 오픈소스 데스크톱 채팅 앱입니다.** 채팅 비서처럼 쓰며 모델 다운로드도 대신해 줍니다. 전체 리뷰: [Jan 리뷰](/ko/power-local-llm/jan-review).',
        items: [
          '**개요:** 오픈소스 데스크톱 앱입니다(Apache 2.0 변형 라이선스). macOS 유니버설 다운로드를 제공합니다.',
          '**최신 릴리스:** v0.8.8, 2026년 10월 28일([출처](https://github.com/janhq/jan/releases)).',
          '**Mac 요구 사항:** README에는 macOS 13.6 이상, 3B 모델에 약 8 GB, 7B 모델에 16 GB RAM이 안내되어 있습니다. 이 수치는 macOS를 포함한 Mac 전체 메모리 기준입니다. 3B 모델은 8~16 GB Mac에서 쓸 수 있고, 7B 모델에는 16 GB가 필요합니다.',
          '**추천 대상:** 호스팅형 채팅 비서의 오픈소스 대안을 원하는 사용자.',
        ],
      },
      msty: {
        id: 'msty',
        title: 'Msty: 다중 모델 채팅',
        content:
          '**Msty는 같은 창에서 로컬 모델과 클라우드 공급자를 함께 쓸 수 있는 채팅 앱입니다.** 무료 요금제와 유료 라이선스가 있습니다. 전체 리뷰: [Msty 리뷰](/ko/power-local-llm/msty-review).',
        items: [
          '**개요:** CloudStack, LLC의 데스크톱 채팅 클라이언트로 변경 내역은 [msty.ai](https://msty.ai)에 게시됩니다. 프리미엄(freemium) 방식입니다.',
          '**최신 릴리스:** Msty Studio 3.0.3, 2026년 12월 25일([출처](https://msty.ai/changelog)).',
          '**Mac 요구 사항:** [설치 안내](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade)에는 Apple Silicon용과 Intel Mac용 빌드가 있으며 최소 macOS 버전은 적혀 있지 않습니다.',
          '**비용:** Free 요금제는 개인 비상업적 용도입니다([요금](https://msty.ai/pricing)). [이용약관](https://msty.ai/terms/)에 따르면 수익을 내는 업무 활동에는 유료 라이선스가 필요합니다.',
          '**추천 대상:** 여러 공급자와 모델을 하나의 화면에서 쓰고 싶은 사용자.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM: 내 문서와 채팅',
        content:
          '**내 파일에 대해 질문하고 싶을 때는 AnythingLLM이 적합합니다.** 벡터 저장소와 문서 채팅이 함께 들어 있습니다. 전체 리뷰: [AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review).',
        items: [
          '**개요:** MIT 라이선스 앱으로 데스크톱 버전과 Docker 버전이 있으며 로컬 모델이나 클라우드 공급자를 사용할 수 있습니다.',
          '**최신 릴리스:** v1.21.0, 2026년 12월 11일([출처](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          '**Mac 요구 사항:** 데스크톱 v1.21.0 이상은 macOS 13.3 이상이 필요하며, Apple Silicon용과 Intel Mac용 설치 파일이 따로 있습니다(공식 macOS 설치 페이지).',
          '**추천 대상:** 노트북에서 하는 비공개 문서 질의응답.',
        ],
      },
      openwebui: {
        id: 'openwebui',
        title: 'Open WebUI: 브라우저 채팅 인터페이스',
        content:
          '**Open WebUI는 로컬 모델용 ChatGPT 방식의 웹 인터페이스이며, 웹 서버 버전은 자체적으로 모델을 실행하지 않습니다.** Ollama와 함께 쓰거나 선택형 llama.cpp 엔진이 있는 Open WebUI Desktop을 사용하십시오.',
        items: [
          '**개요:** Docker 또는 pip로 설치하는 셀프 호스팅 웹 앱입니다. v0.6.6부터 브랜딩 조항이 있는 수정된 BSD-3-Clause 라이선스를 사용하며, 프로젝트 스스로 OSI 승인 라이선스가 아니라고 밝힙니다([라이선스 페이지](https://docs.openwebui.com/license)). 무료로 실행할 수 있습니다.',
          '**최신 릴리스:** v0.14.3, 2026년 12월 18일([출처](https://github.com/open-webui/open-webui/releases)).',
          '**Mac 요구 사항:** Docker 또는 Python 외에는 없습니다. 브라우저가 있는 Mac이면 열 수 있고 모델은 연결한 백엔드에서 실행됩니다. 또한 프로젝트는 Open WebUI를 설치하고 실행해 주는 [Open WebUI Desktop](https://github.com/open-webui/desktop)(macOS 12 이상, Apple Silicon 및 Intel)을 배포합니다. Desktop에는 선택형 내장 llama.cpp 엔진도 있습니다([변경 내역](https://github.com/open-webui/desktop/blob/main/CHANGELOG.md)).',
          '**추천 대상:** Ollama 위에 얹는 1인 또는 다중 사용자용 브라우저 인터페이스.',
        ],
      },
      omlx: {
        id: 'omlx',
        title: 'oMLX: Apple Silicon용 MLX 추론 서버',
        content:
          '**oMLX는 Apple의 MLX 프레임워크를 로컬 서버와 Mac 앱 뒤에서 쓰고 싶은 사용자를 위한 앱입니다.** 전체 리뷰: [oMLX 리뷰](/ko/power-local-llm/omlx-review). 배경: [Mac에서 MLX·Ollama·llama.cpp 비교](/ko/local-llms/mlx-vs-ollama-vs-llama-cpp-mac).',
        items: [
          '**개요:** Apache-2.0 MLX 기반 추론 서버이며, 작은 명령줄 shim을 설치하는 macOS 앱이 있습니다.',
          '**최신 릴리스:** v0.8.9, 2026년 12월 23일([출처](https://github.com/jundot/omlx/releases)).',
          '**Mac 요구 사항:** Apple Silicon(M1~M5)과 macOS 15.0 이상(프로젝트 README).',
          '**추천 대상:** Apple 네이티브 추론과 로컬 코딩 에이전트.',
        ],
      },
      chatbox: {
        id: 'chatbox',
        title: 'Chatbox: 가벼운 클라이언트',
        content:
          '**Chatbox는 로컬 및 클라우드 모델용의 작은 크로스 플랫폼 채팅 클라이언트입니다.** 전체 리뷰: [Chatbox 리뷰](/ko/local-llms/chatbox-review).',
        items: [
          '**개요:** 데스크톱 및 웹 클라이언트이며 Community Edition은 GPL-3.0으로 오픈소스로 공개되어 있습니다. 1.25.0 버전은 데스크톱에 Ollama와 LM Studio 모델을 감지하는 로컬 모델 설정 페이지를 추가했습니다.',
          '**최신 릴리스:** v1.25.2, 2026년 12월 25일([출처](https://github.com/chatboxai/chatbox/releases)).',
          '**Mac 요구 사항:** Apple Silicon 또는 Intel에서 macOS 11(Big Sur) 이상(프로젝트 README).',
          '**유료 요금제:** 개발사는 호스팅형 Chatbox AI 요금제(Free, Lite, Pro, Pro+, [요금 페이지](https://chatboxai.app/en/pricing))도 판매합니다. 이 페이지에는 로컬 모델이나 직접 입력한 API 키 사용에 요금제가 필요한지 나와 있지 않습니다. 개발사의 [홈페이지](https://chatboxai.app)에는 직접 API 키를 쓰거나 호스팅 모델을 위해 Chatbox AI를 구독할 수 있고 무료로 시작할 수 있다고 나와 있으나, 로컬 모델은 언급하지 않습니다. GPL-3.0의 Community Edition은 오픈소스입니다.',
          '**추천 대상:** Ollama나 LM Studio 서버에 연결하는 가벼운 클라이언트.',
        ],
      },
      loci: {
        id: 'loci',
        title: 'Loci: Mac 에이전트 인터페이스를 갖춘 오프라인 어시스턴트',
        content:
          '**Loci는 iPhone, Android, Mac, Windows용 무료 오프라인 AI 어시스턴트이며, Mac 앱은 로컬 모델을 코딩 에이전트에도 제공할 수 있습니다.** 전체 리뷰: [Loci 리뷰](/ko/power-local-llm/loci-ai-review-offline-local-ai).',
        items: [
          '**개요:** Loci AI, Inc.의 앱으로, 모델을 기기에서 실행하며 개발사에 따르면 무료입니다. [이용약관](https://askloci.ai/terms)은 개인용의 제한된 라이선스를 부여하며 복제, 수정, 리버스 엔지니어링을 허용하지 않습니다. 개발사에 따르면 모델을 내려받은 뒤에는 텍스트 채팅을 오프라인으로 계속 쓸 수 있으며, 모델 다운로드와 선택 기능인 웹 검색에는 연결이 필요합니다. Mac에서는 오픈 모델을 내려받아 사용하며(사이트에는 Gemma, Qwen, Llama, Phi가 나열되어 있습니다) Apple 시스템 파운데이션 모델은 확인되지 않았습니다. Mac App Store와 [askloci.ai](https://askloci.ai)의 직접 다운로드로 받을 수 있습니다.',
          '**최신 릴리스:** Mac App Store v2.1.9, 2026년 11월 25일([Mac 목록](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)), 직접 다운로드 v2.3.6(Homebrew cask, 2026년 12월 24일 갱신, [출처](https://github.com/askloci/homebrew-tap/blob/main/Casks/loci.rb)), iOS v1.3.45, 2026년 11월 25일([iOS 목록](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)).',
          '**Mac 요구 사항:** macOS 26.2 이상(Mac App Store 목록). [Loci 에이전트 페이지](https://askloci.ai/agents)에 따르면 코딩 에이전트 인터페이스는 Apple silicon과 8 GB 메모리가 필요하며, 직접 다운로드 버전에만 있고 App Store 버전에는 없습니다. Loci의 [Mac 페이지](https://askloci.ai/local-llm-mac/)는 직접 다운로드가 Apple silicon을 필요로 하며 Intel Mac을 지원하지 않는다고 밝히는 반면, 에이전트 페이지는 에이전트 API가 없는 App Store 버전을 Intel Mac용으로 나열합니다. 개발사 페이지끼리 Intel 지원 설명이 서로 다릅니다.',
          '**개발사 주장, 테스트하지 않음:** Loci AI, Inc.의 창업자 겸 CEO인 Michael Waldman은 Loci에 자체 추론 엔진(특정 모델에서 llama.cpp보다 최대 7배 빠름), 에이전트 하네스, 메시징 앱 연결 기능이 있다고 PromptQuorum에 전했습니다. Loci 자체 [메시징 페이지](https://askloci.ai/chat/)(2026년 12월 26일 확인)에는 Loci가 iMessage, Discord, Slack, Telegram, WhatsApp 등에 곧 제공될 예정이라고 나와 있고 대기자 명단을 받고 있으므로, 메시징 연결은 확인되지 않았습니다. PromptQuorum은 이 주장들을 테스트하지 않았고 Mac에서 속도를 측정하지도 않았습니다.',
          '**추천 대상:** 휴대폰에서도 쓸 수 있는 간편한 오프라인 어시스턴트가 필요한 사용자, 그리고 코딩 에이전트가 로컬 모델을 쓰도록 시험해 보려는 Mac 사용자.',
        ],
      },
      newerApps: {
        id: 'newer-apps',
        title: 'Apple Silicon용 신규 앱: Osaurus, MLX Studio, Nativ, Ekorbia',
        content:
          '**새로 나온 앱 네 가지가 Apple Silicon Mac에서 모델을 실행합니다: Osaurus, MLX Studio, Nativ, Ekorbia.** 모두 PromptQuorum 리뷰가 있습니다: [Osaurus 리뷰](/ko/power-local-llm/osaurus-ai-review), [MLX Studio 리뷰](/ko/power-local-llm/mlx-studio-review), [Nativ 리뷰](/ko/power-local-llm/nativ-review), [Ekorbia 리뷰](/ko/power-local-llm/ekorbia-review). 아래 정보는 각 개발사의 사이트나 저장소에서 가져왔으며, PromptQuorum은 이 앱들을 테스트하지 않았습니다.',
        columns: ['앱', '비용·라이선스', 'Mac 요구 사항', '인터페이스', '추천 용도'],
        rows: [
          { '앱': '[Osaurus](https://osaurus.ai)', '비용·라이선스': '무료(MIT)', 'Mac 요구 사항': 'Apple Silicon, macOS 15.5+', '인터페이스': 'Mac 앱', '추천 용도': '로컬 MLX 모델, 클라우드는 선택' },
          { '앱': '[MLX Studio](https://mlx.studio)', '비용·라이선스': '무료(엔진: Apache-2.0)', 'Mac 요구 사항': 'Apple Silicon(M1–M5), macOS 14.5+', '인터페이스': 'Mac 앱, 로컬 API', '추천 용도': 'MLX 모델과 로컬 API' },
          { '앱': '[Nativ](https://runnativ.ai)', '비용·라이선스': '무료(MIT)', 'Mac 요구 사항': 'Apple Silicon, macOS 26+', '인터페이스': 'Mac 앱', '추천 용도': '로컬 MLX 모델로 오프라인 채팅' },
          { '앱': '[Ekorbia](https://ekorbia.com)', '비용·라이선스': '무료(MIT)', 'Mac 요구 사항': 'Apple Silicon, macOS 12+', '인터페이스': '데스크톱 앱', '추천 용도': '8 GB Mac에서 작은 모델' },
        ],
        note:
          '최신 GitHub 릴리스(2026년 12월 26일 확인): Osaurus 1.0.25(2026년 12월 22일), MLX Studio v1.6.105(2026년 12월 25일), Nativ v1.1.0(2026년 12월 16일), Ekorbia v0.9.0(2026년 12월 5일). Mac 요구 사항은 각 개발사의 README 또는 사이트를 따랐습니다. MLX Studio의 Apache-2.0 표기는 오픈소스 vMLX 엔진의 라이선스이며, [vMLX 저장소](https://github.com/jjang-ai/vmlx)를 따랐습니다.',
      },
      memory: {
        id: 'memory',
        title: 'Mac에는 메모리가 얼마나 필요합니까?',
        content:
          '**어떤 앱을 고르든 한계는 통합 메모리입니다.** 앱이 바꾸는 것은 인터페이스이지 모델이 필요로 하는 메모리가 아닙니다.',
        items: [
          'Jan의 README가 제시하는 출발 기준은 3B 모델에 약 8 GB, 7B 모델에 16 GB, 13B 모델에 32 GB RAM입니다. 이 수치는 macOS를 포함한 Mac 전체 메모리 기준입니다. 3B 모델은 8~16 GB Mac에서 쓸 수 있고, 7B 모델에는 16 GB가 필요합니다.',
          'LM Studio 시스템 요구 사항 페이지는 Mac에서 RAM 16 GB 이상을 권장하며, 8 GB Mac은 더 작은 모델로 동작할 수 있다고 설명합니다.',
          '더 큰 양자화 모델은 더 많은 메모리가 필요합니다. 다운로드 전에 모델 카드를 확인하고 macOS를 위한 여유 메모리를 남겨 두십시오.',
          '모델 형식도 중요합니다. Apple Silicon에서 LM Studio는 GGUF(llama.cpp) 모델과 MLX 모델을 모두 실행하므로, 내려받을 때 어떤 형식인지 확인하십시오.',
          '**지금 메모리를 쓰는 것 확인하기:** `ollama ps`는 올라간 Ollama 모델을 보여줍니다. 메뉴 막대 모니터 [LLM Radar](/ko/power-local-llm/llm-radar-review)는 개발사에 따르면 여러 앱에 올라간 모델을 보여줍니다(직접 시험하지는 않았습니다).',
          'Mac 모델별 하드웨어 선택은 [로컬 AI에 가장 좋은 Mac](/ko/power-local-llm/best-mac-for-local-ai-2026)과 [Apple Silicon용 최고의 Ollama 모델](/ko/local-llms/best-models-apple-silicon)을 참고하십시오.',
        ],
      },
      macAppsByJob: {
        id: 'mac-apps-by-job',
        title: '용도별 Mac 앱',
        content:
          '**특정 용도에는 해당 용도의 Mac 목록을 여십시오.** 아래 각 목록은 받아쓰기와 번역부터 코딩 에이전트와 이미지 생성까지 Mac에서의 작업 하나를 다룹니다.',
        items: [
          '[Mac용 로컬 문서 채팅 앱 추천 8선: Mac에서 내 파일에 질문하기](/ko/power-local-llm/best-local-chat-with-documents-apps-for-mac)',
          '[Mac용 로컬 RAG 프레임워크 추천: 설치해서 바탕으로 삼을 수 있는 8가지](/ko/power-local-llm/best-local-rag-frameworks-for-mac)',
          '[Mac용 로컬 AI 코드 어시스턴트 추천 8선: VS Code, JetBrains, Zed 등](/ko/power-local-llm/best-local-ai-code-assistants-for-mac)',
          '[맥용 로컬 터미널 코딩 에이전트 추천: macOS 명령줄에서 쓸 8가지](/ko/power-local-llm/best-local-terminal-coding-agents-for-mac)',
          '[Mac용 로컬 AI 에이전트 추천 8선: Mac에서 여러 단계 작업을 맡기는 방법](/ko/power-local-llm/best-local-ai-agents-for-mac)',
          '[로컬 AI로 Mac을 조작하는 컴퓨터 사용 에이전트 추천 8선: Mac 앱 화면을 보고 클릭·입력](/ko/power-local-llm/best-local-computer-use-agents-for-mac)',
          '[Mac용 로컬 AI 개인 비서 추천 8선: Apple 실리콘과 애플 앱에 맞는 앱](/ko/power-local-llm/best-local-ai-personal-assistants-for-mac)',
          '[Mac용 로컬 AI 노트 앱 추천 8선: 메모, 볼트, 일기별 선택](/ko/power-local-llm/best-local-ai-notes-apps-for-mac)',
          '[Mac용 로컬 AI 글쓰기 앱 추천 8선: 자동완성, 문장 다듬기, 이메일](/ko/power-local-llm/best-local-ai-writing-apps-for-mac)',
          '[Mac용 로컬 AI 검색 앱 추천: 파일, 메모, 메일을 찾는 8가지 선택](/ko/power-local-llm/best-local-ai-search-apps-for-mac)',
          '[Mac용 로컬 AI 워크플로 빌더 추천: Mac에서 작업을 자동화하는 8가지](/ko/power-local-llm/best-local-ai-workflow-builders-for-mac)',
          '[Mac용 로컬 AI 회의록 앱 추천 8선: 통화 녹음과 요약](/ko/power-local-llm/best-local-ai-meeting-notes-apps-for-mac)',
          '[Mac 오프라인 받아쓰기 앱 추천: 어떤 Mac 앱에든 음성으로 입력하는 8가지](/ko/power-local-llm/best-offline-dictation-apps-for-mac)',
          '[Mac 오프라인 음성 텍스트 변환 앱 추천: 파일·자막·실시간 자막 8선](/ko/power-local-llm/best-offline-speech-to-text-apps-for-mac)',
          '[Mac용 최고의 로컬 TTS 엔진(2026): 실제로 Apple Silicon을 사용하는 것은 무엇인가](/ko/power-local-llm/best-local-tts-mac)',
          '[Mac용 로컬 음성 복제 앱 추천: 내 Mac에서 목소리를 복제하는 8선](/ko/power-local-llm/best-local-voice-cloning-apps-for-mac)',
          '[Mac 자막·더빙 앱 추천 8선: Apple 실리콘과 Intel에서 영상 자막 만들기](/ko/power-local-llm/best-local-subtitle-dubbing-apps-for-mac)',
          '[Mac용 오프라인 번역 앱 추천 8선: 선택 텍스트, Safari, 책, 실시간 음성](/ko/power-local-llm/best-offline-translation-apps-for-mac)',
          '[Mac용 로컬 OCR 앱 추천 8선: 스크린샷·스캔·PDF의 글자를 텍스트로](/ko/power-local-llm/best-local-ocr-apps-for-mac)',
          '[Mac용 로컬 AI 이미지 생성 앱 추천: 칩과 macOS 버전으로 고르는 8가지](/ko/power-local-llm/best-local-image-generation-apps-for-mac)',
          '[Mac용 로컬 AI 사진 편집·업스케일 앱 추천 8가지: 칩과 macOS 버전 기준](/ko/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac)',
          '[Mac 로컬 AI 사진 관리 앱 추천: 사진 검색·정리 8선](/ko/power-local-llm/best-local-ai-photo-libraries-for-mac)',
          '[Mac용 로컬 AI 동영상 편집 앱 추천 8선: 자막, 클립, 업스케일](/ko/power-local-llm/best-local-ai-video-editing-apps-for-mac)',
          '[Mac용 로컬 AI 음악·오디오 앱 추천: 작곡, 스템 분리, 플러그인 8선](/ko/power-local-llm/best-local-ai-music-audio-apps-for-mac)',
          '[Mac용 로컬 LLM 추론 엔진 추천 8선: Apple 실리콘에서 고르는 법](/ko/power-local-llm/best-local-inference-engines-for-mac)',
          '[맥용 로컬 MCP 서버 추천 8선: 메일·메모·코드·맥 앱에 연결하기](/ko/power-local-llm/best-local-mcp-servers-for-mac)',
        ],
      },
      allApps: {
        id: 'all-apps',
        title: '디렉터리의 모든 Mac 앱',
        content: '이 표는 PromptQuorum 리뷰가 있는 모든 Mac 앱을 카테고리별로 보여 줍니다. 디렉터리에서 자동으로 채워지므로 새로 리뷰된 앱은 수동 편집 없이 나타납니다. 이름을 클릭하면 리뷰가 열립니다.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**Intel Mac에 LM Studio나 oMLX를 설치하는 것.** 둘 다 Apple Silicon이 필요합니다. 대신 Ollama(Intel에서는 CPU만)나 AnythingLLM을 쓰십시오.',
          '**Open WebUI 웹 서버가 모델을 실행한다고 기대하는 것.** 인터페이스일 뿐이므로 먼저 Ollama 등 백엔드를 설치하거나 Open WebUI Desktop에서 llama.cpp 엔진을 켜십시오.',
          '**모든 채팅 앱이 완전히 로컬이라고 가정하는 것.** Jan, Msty, Chatbox, Open WebUI, AnythingLLM은 클라우드 공급자에도 연결할 수 있고, Ollama는 선택형 클라우드 모델을 제공합니다. 비공개 텍스트를 보내기 전에 모델이나 공급자 설정을 확인하십시오.',
          '**메모리보다 큰 모델을 내려받는 것.** 앱은 설치해 주지만 응답이 느리거나 실패합니다. 작은 모델로 시작해 단계적으로 올리십시오.',
          '**모델 폴더가 따로인 앱을 다섯 개 설치하는 것.** 앱마다 같은 모델의 사본을 저장할 수 있습니다. 한두 개만 남기면 디스크를 아낄 수 있습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'LM Studio — [lmstudio.ai](https://lmstudio.ai)(최신 릴리스 0.4.32, 2026년 12월 19일, [릴리스 노트](https://lmstudio.ai/changelog/lmstudio)).',
          'Ollama — [ollama.com](https://ollama.com)(최신 릴리스 v0.40.26, 2026년 12월 24일, [릴리스 노트](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai)(최신 릴리스 v0.8.8, 2026년 10월 28일, [릴리스 노트](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai)(최신 릴리스 Msty Studio 3.0.3, 2026년 12월 25일, [릴리스 노트](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com)(최신 릴리스 v1.21.0, 2026년 12월 11일, [릴리스 노트](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com)(최신 릴리스 v0.14.3, 2026년 12월 18일, [릴리스 노트](https://github.com/open-webui/open-webui/releases), [라이선스 페이지](https://docs.openwebui.com/license)).',
          'oMLX — [omlx.ai](https://omlx.ai)(최신 릴리스 v0.8.9, 2026년 12월 23일, [릴리스 노트](https://github.com/jundot/omlx/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app)(최신 릴리스 v1.25.2, 2026년 12월 25일, [릴리스 노트](https://github.com/chatboxai/chatbox/releases)).',
          'Loci — [askloci.ai](https://askloci.ai)(Mac App Store v2.1.9, 2026년 11월 25일, macOS 26.2+: [Mac 목록](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318), iOS v1.3.45, 2026년 11월 25일: [iOS 목록](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748), 코딩 에이전트 인터페이스: [에이전트 페이지](https://askloci.ai/agents), Intel 지원: [Mac 페이지](https://askloci.ai/local-llm-mac/), 메시징: [메시징 페이지](https://askloci.ai/chat/), 라이선스: [이용약관](https://askloci.ai/terms)).',
          'LM Studio 시스템 요구 사항 — [lmstudio.ai/docs/app/system-requirements](https://lmstudio.ai/docs/app/system-requirements)(Apple Silicon, macOS 14).',
          'Ollama macOS 문서 — [github.com/ollama/ollama](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)(macOS 14 이상, M 칩 또는 x86은 CPU만)와 [Homebrew formula](https://formulae.brew.sh/formula/ollama).',
          'Jan README — [github.com/janhq/jan](https://github.com/janhq/jan)(macOS 13.6 이상, RAM 안내).',
          'oMLX README — [github.com/jundot/omlx](https://github.com/jundot/omlx)(macOS 15 이상, Apple Silicon, Apache-2.0).',
          'AnythingLLM macOS 설치 — [docs.anythingllm.com](https://docs.anythingllm.com/installation-desktop/macos)(데스크톱 v1.21.0 이상은 macOS 13.3+, Apple Silicon 및 Intel 설치 파일).',
          'Chatbox README — [github.com/chatboxai/chatbox](https://github.com/chatboxai/chatbox)(macOS 11+, Apple Silicon 및 Intel).',
          '네트워크 접속 — [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), [LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network), [PocketPal AI README](https://github.com/a-ghorbani/PocketPal-AI).',
          'Apple Silicon용 신규 앱 — Osaurus ([osaurus.ai](https://osaurus.ai); [릴리스](https://github.com/osaurus-ai/osaurus/releases)), MLX Studio ([mlx.studio](https://mlx.studio); [릴리스](https://github.com/jjang-ai/vmlx/releases)), Nativ ([runnativ.ai](https://runnativ.ai); [릴리스](https://github.com/Neywa-Labs/nativ/releases)), Ekorbia ([ekorbia.com](https://ekorbia.com); [릴리스](https://github.com/ekorbia/ekorbia-desktop/releases)); 릴리스 정보는 2026년 12월 26일에 확인.',
          'Ollama 엔진과 설정 — [v0.40.0 릴리스 노트](https://github.com/ollama/ollama/releases/tag/v0.40.0) (Apple Silicon의 MLX), [컨텍스트 길이 문서](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), [FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) (클라우드 기능 끄기).',
          '요금 및 설치 페이지 — [LM Studio: 업무용도 무료](https://lmstudio.ai/blog/free-for-work), [Msty 요금](https://msty.ai/pricing), [Msty 이용약관](https://msty.ai/terms/), [Msty 설치 안내](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade), [Chatbox 요금](https://chatboxai.app/en/pricing).',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Mac에서 가장 좋은 로컬 AI 앱은 무엇입니까?',
            a: '가장 쉬운 첫 앱은 LM Studio(무료, Apple Silicon, macOS 14 이상)입니다. 터미널 사용자와 개발자에게는 Ollama가 잘 맞습니다. Jan은 좋은 오픈소스 채팅 앱입니다. 창, 명령줄, 브라우저 인터페이스 중 무엇을 원하느냐에 따라 최선이 달라집니다.',
          },
          {
            q: 'Mac에서 LM Studio의 대안은 무엇입니까?',
            a: 'Ollama(명령줄과 API), Jan(오픈소스 채팅 앱), Msty(다중 모델 채팅), AnythingLLM(문서 채팅), Chatbox(가벼운 클라이언트)가 있습니다. Open WebUI는 직접적인 대체재가 아니라 Ollama와 함께 쓰는 브라우저 인터페이스입니다.',
          },
          {
            q: 'Homebrew로 Ollama를 설치할 수 있습니까?',
            a: '네. Homebrew에 ollama formula가 있으므로 `brew install ollama`로 설치됩니다. 공식 디스크 이미지를 마운트해 응용 프로그램 폴더로 끌어다 놓아도 됩니다.',
          },
          {
            q: '이 앱들은 Intel Mac에서 동작합니까?',
            a: '일부는 동작합니다. LM Studio와 oMLX는 Apple Silicon이 필요하며, 더 새로운 네 앱(Osaurus, MLX Studio, Nativ, Ekorbia)도 마찬가지입니다. Ollama는 Intel Mac에서 CPU 전용 모드로 실행되며 AnythingLLM은 Intel용 설치 파일을 제공합니다. Loci의 Mac 페이지는 직접 다운로드가 Intel Mac을 지원하지 않는다고 밝히지만 에이전트 페이지는 Intel Mac용 App Store 버전을 나열하므로, 먼저 Mac App Store 목록을 확인하십시오. Open WebUI는 브라우저에서 동작하지만 연결하는 백엔드는 어딘가에서 실행되어야 합니다.',
          },
          {
            q: '이 앱들은 무료입니까?',
            a: 'LM Studio, Ollama, Jan, AnythingLLM, Open WebUI, oMLX, Chatbox는 무료로 내려받을 수 있고 Msty에는 무료 요금제와 유료 옵션이 있습니다. 라이선스는 다릅니다. Ollama와 AnythingLLM은 MIT, oMLX는 Apache-2.0, Chatbox Community Edition은 GPL-3.0이며 LM Studio는 비공개 소스이고 Msty는 자체 라이선스 조건을 따릅니다.',
          },
          {
            q: '내 문서와 채팅하려면 어떤 앱을 골라야 합니까?',
            a: 'AnythingLLM이 그 용도로 만들어졌으며 벡터 저장소가 포함된 문서 채팅 기능이 있습니다. Open WebUI도 Ollama 같은 백엔드에 연결하면 문서 채팅을 지원합니다.',
          },
          {
            q: '이미 Ollama를 쓴다면 Open WebUI가 필요합니까?',
            a: '아니요. Ollama는 터미널과 자체 데스크톱 앱에서 동작합니다. Open WebUI는 Ollama 위에 브라우저 인터페이스, 다중 사용자, 추가 기능을 더합니다.',
          },
          {
            q: 'Mac의 로컬 LLM은 오프라인에서 동작합니까?',
            a: '이미 내려받은 모델은 그렇습니다. LM Studio, Ollama, Jan, oMLX, AnythingLLM(내장 엔진), Open WebUI Desktop(선택형 llama.cpp 엔진), Msty(로컬 추론 엔진, 요금 페이지 기준)는 Mac에서 모델을 실행할 수 있습니다. 클라우드 모델, 클라우드 공급자, 웹 검색에는 인터넷 연결이 필요합니다.',
          },
          {
            q: 'RAM은 얼마나 필요합니까?',
            a: '앱이 아니라 모델에 따라 다릅니다. Jan의 README는 3B 모델에 약 8 GB, 7B 모델에 16 GB RAM을 제안합니다. 이 수치는 macOS를 포함한 Mac 전체 메모리 기준입니다. 3B 모델은 8~16 GB Mac에서 쓸 수 있고, 7B 모델에는 16 GB가 필요합니다. 더 큰 모델은 더 많이 필요하므로 각 모델 카드를 확인하십시오.',
          },
          {
            q: 'MacBook Pro에서 Llama 같은 LLM을 로컬로 실행할 수 있습니까?',
            a: '모델이 통합 메모리에 들어가면 가능합니다. LM Studio는 Apple Silicon과 macOS 14 이상이 필요합니다. Ollama는 macOS 14 이상이 필요하며 Intel Mac에서는 CPU만으로 실행됩니다. 작은 모델부터 시작하십시오.',
          },
          {
            q: 'Mac에서 Ollama를 대신할 앱은 무엇입니까?',
            a: '그래픽 앱을 원하면 LM Studio, 오픈 소스 채팅 앱을 원하면 Jan, macOS 15 이상의 Apple Silicon에서 MLX 서버를 원하면 oMLX입니다. Open WebUI 웹 서버는 모델 백엔드가 필요하므로 단독으로는 대안이 되지 않지만, Open WebUI Desktop은 선택형 llama.cpp 엔진으로 모델을 실행할 수 있습니다.',
          },
          {
            q: 'Mac용 가벼운 로컬 LLM 실행 도구는 무엇입니까?',
            a: '채팅 창이 필요 없다면 터미널에서 Ollama를 실행하십시오. Chatbox는 Ollama나 LM Studio 서버에 연결하는 작은 채팅 클라이언트로, 자체적으로 모델을 실행하지는 않습니다. PromptQuorum은 이 앱들의 메모리 사용량을 측정하지 않았습니다.',
          },
          {
            q: '휴대전화 앱에서 Mac의 모델을 사용할 수 있습니까?',
            a: '설정을 켜면 Ollama와 LM Studio는 로컬 네트워크의 다른 기기에 API를 제공할 수 있습니다. Ollama는 기본적으로 Mac 자체에서만 접속할 수 있습니다. PocketPal AI는 원격 서버 옵션을 안내합니다. PromptQuorum은 이 조합을 테스트하지 않았습니다. 신뢰하는 네트워크에서만 사용하십시오.',
          },
          {
            q: 'Mac에서 쓸 최고의 로컬 LLM은 무엇입니까?',
            a: '앱이 아니라 메모리에 따라 달라집니다. 시작 기준으로 Jan의 README는 3B 모델에 RAM 약 8 GB, 7B 모델에 16 GB, 13B 모델에 32 GB를 제시합니다. 먼저 LM Studio나 Ollama를 설치한 다음 메모리에 맞는 모델을 고르십시오. 「Apple Silicon용 최고의 Ollama 모델」 가이드에 메모리 크기별 모델이 있습니다.',
          },
          {
            q: 'Mac에서 로컬 LLM을 실행하는 가장 좋은 방법은 무엇입니까?',
            a: '대부분에게는 LM Studio를 권합니다. 앱을 설치하고 그 안에서 작은 모델을 내려받아 대화를 시작하면 됩니다. 터미널을 선호하면 `brew install ollama` 또는 디스크 이미지로 Ollama를 설치하고 `ollama run` 뒤에 모델 이름을 붙여 모델을 시작합니다. LM Studio는 Apple Silicon이 필요하고, Ollama는 Intel Mac에서도 CPU로만 동작합니다.',
          },
          {
            q: 'Ollama는 Mac에서 MLX를 사용합니까?',
            a: 'Apple Silicon에서는 지원되는 모델에 한해 사용합니다. Ollama v0.40.0 릴리스 노트(2026년 9월 25일)에 따르면 MLX 런타임이 지원하는 모델 아키텍처는 자동으로 MLX에서 실행됩니다. PromptQuorum은 속도 차이를 측정하지 않았습니다. Intel Mac에서는 Ollama가 CPU로만 동작합니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[로컬 AI에 가장 좋은 Mac](/ko/power-local-llm/best-mac-for-local-ai-2026) — 로컬 모델용으로 어떤 Mac을 살지.',
          '[Mac에서 Ollama: Apple Silicon 설정](/ko/local-llms/ollama-on-mac-apple-silicon-setup-2026) — 설치와 첫 모델.',
          '[Mac에서 MLX·Ollama·llama.cpp 비교](/ko/local-llms/mlx-vs-ollama-vs-llama-cpp-mac) — 엔진 비교.',
          '[Apple Silicon용 최고의 Ollama 모델](/ko/local-llms/best-models-apple-silicon) — 메모리 크기별 모델.',
          '[LM Studio·Jan·GPT4All 비교](/ko/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — 데스크톱 앱 비교.',
          '[최고의 로컬 LLM 프론트엔드](/ko/local-llms/best-local-llm-frontends) — Ollama용 브라우저·데스크톱 채팅 인터페이스.',
          '[iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone) — iPhone 버전 가이드.',
          '[로컬 LLM 소프트웨어 디렉토리](/ko/directory) — Mac으로 필터링할 수 있는 모든 로컬 LLM 앱.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Melhores apps de LLM local para Mac em 2026: LM Studio, Ollama e alternativas',
    seoTitle: 'LLM local no Mac 2026: LM Studio, Ollama e alternativas',
    intro:
      'Este guia compara oito apps para executar um LLM em um Mac em 2026: LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX e Chatbox. Ele cobre custo, licença, requisitos de Mac e os pontos fortes de cada app; a versão mais recente de cada um foi lida na fonte oficial. As recomendações se baseiam na documentação de cada criador; o PromptQuorum não executou esses apps para esta página.',
    metaDescription:
      'Compare apps de LLM local para Mac: LM Studio, Ollama e alternativas (Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox). Custo, licença e macOS.',
    heroImage: '/images/best-local-llm-apps-mac-hero-pt.webp',
    twitterDescription:
      'Melhores apps de LLM local para Mac em 2026: LM Studio (interface mais simples), Ollama (CLI + API), Jan, Msty, AnythingLLM (documentos), Open WebUI, oMLX (MLX), Chatbox.',
    audience:
      'Usuários de Mac que querem executar modelos de IA na própria máquina, de iniciantes que escolhem o primeiro app a desenvolvedores que precisam de uma API local.',
    readTime: '9 min de leitura',
    educationalLevel: 'Beginner',
    primaryTerm: 'app de LLM local para Mac',
    targetKeywords: [
      'melhor ia local para mac',
      'apps llm local mac',
      'alternativas ao lm studio mac',
      'ollama mac',
      'rodar llm no mac',
      'homebrew llm',
      'software de ia local mac',
      'ferramentas llm mac',
      'llm local mac',
      'llm local no macos',
      'alternativas ao ollama mac',
    ],
    leadAnswerBlock:
      '**Para a maioria dos usuários de Mac, instale o LM Studio (app gráfico gratuito, Apple Silicon, macOS 14+) e baixe um modelo pequeno; escolha o Ollama se quiser linha de comando e uma API local, e o Jan se quiser um app de chat de código aberto.** AnythingLLM, Open WebUI, Msty, oMLX e Chatbox cobrem documentos, acesso pelo navegador, chat com vários modelos, inferência com MLX e um cliente leve.',
    quickAnswerTop: {
      pt: {
        question: 'Qual é o melhor app de LLM local para Mac em 2026?',
        answer:
          'O LM Studio é o começo mais fácil: um app gráfico gratuito que exige um Mac com Apple Silicon e macOS 14 ou posterior, com navegador de modelos integrado. O Ollama é a escolha para quem usa o terminal e para desenvolvedores (MIT, macOS 14+, instalação em uma linha com Homebrew). O Jan é um app de chat de código aberto e gratuito. Os outros cinco cobrem documentos (AnythingLLM), interface no navegador (Open WebUI), chat com vários modelos (Msty), inferência com Apple MLX (oMLX) e um cliente leve (Chatbox).',
        bullets: [
          'LM Studio — app gráfico gratuito, somente Apple Silicon, macOS 14+. A primeira instalação mais fácil.',
          'Ollama — MIT, macOS 14+, GPU dos chips Apple série M (Macs Intel usam só CPU). CLI, API local e app de desktop.',
          'Jan — app de chat de desktop de código aberto e gratuito; executa modelos no seu Mac.',
          'AnythingLLM — MIT, instaladores de desktop para Apple Silicon e Intel; chat com seus próprios documentos.',
          'Open WebUI — interface de chat no navegador que se conecta ao Ollama e a outros backends; instalação com Docker ou pip.',
          'oMLX — Apache-2.0, somente Apple Silicon, macOS 15+; servidor de inferência baseado em MLX com app para Mac.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Principais conclusões', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'Qual app para Mac instalar primeiro?', anchor: '#which-app' },
      { label: 'Tabela comparativa de apps para Mac', anchor: '#comparison-table' },
      { label: 'LM Studio: o app gráfico mais simples', anchor: '#lmstudio' },
      { label: 'Ollama: linha de comando, API e app de desktop', anchor: '#ollama' },
      { label: 'Jan: app de chat de código aberto', anchor: '#jan' },
      { label: 'Msty: chat com vários modelos', anchor: '#msty' },
      { label: 'AnythingLLM: chat com seus documentos', anchor: '#anythingllm' },
      { label: 'Open WebUI: interface de chat no navegador', anchor: '#openwebui' },
      { label: 'oMLX: servidor de inferência MLX para Apple Silicon', anchor: '#omlx' },
      { label: 'Chatbox: cliente leve', anchor: '#chatbox' },
      { label: 'Loci: assistente offline com interface de agentes no Mac', anchor: '#loci' },
      { label: 'Apps recentes para Apple Silicon: Osaurus, MLX Studio, Nativ, Ekorbia', anchor: '#newer-apps' },
      { label: 'De quanta memória seu Mac precisa?', anchor: '#memory' },
      { label: 'Apps de Mac por tarefa', anchor: '#mac-apps-by-job' },
      { label: 'Todos os apps de Mac do diretório', anchor: '#all-apps' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**O LM Studio é o começo mais fácil no Mac.** App gráfico gratuito com navegador de modelos; exige um Mac com Apple Silicon e macOS 14 ou posterior (documentação do LM Studio).',
          '**O Ollama é a escolha para quem usa o terminal e para desenvolvedores.** Licença MIT, macOS 14+, usa a GPU dos chips Apple série M (Macs Intel só CPU) e instala por imagem de disco ou `brew install ollama`.',
          '**O Jan é o app de chat de código aberto.** App de desktop gratuito que executa modelos localmente; o README indica macOS 13.6 ou posterior.',
          '**O AnythingLLM serve para seus próprios documentos.** Licença MIT, instaladores de desktop para Apple Silicon e Macs Intel, chat de documentos integrado.',
          '**O Open WebUI é antes de tudo uma interface de navegador.** O servidor web (Docker ou pip) se conecta ao Ollama ou a outros backends; o app separado Open WebUI Desktop também pode executar modelos com um motor llama.cpp integrado opcional.',
          '**Msty e Chatbox são clientes de chat com vários provedores.** Ambos podem usar modelos locais e provedores na nuvem; verifique a configuração do provedor se a privacidade importa.',
          '**O oMLX é para inferência baseada em MLX no Apple Silicon.** Servidor Apache-2.0 com app para Mac; exige macOS 15 ou posterior.',
          '**A memória define o tamanho do modelo, não o app.** O README do Jan indica cerca de 8 GB de RAM para modelos de 3B e 16 GB para modelos de 7B; qualquer app desta lista esbarra no mesmo limite. Esses números são a memória total do Mac, já contando o macOS: um modelo de 3B cabe em um Mac de 8 a 16 GB, e um de 7B precisa de 16 GB.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Apps comparados:** LM Studio, Ollama, Jan, Msty, AnythingLLM, Open WebUI, oMLX, Chatbox; além do Loci e de quatro apps recentes para Apple Silicon (Osaurus, MLX Studio, Nativ, Ekorbia), listados à parte.',
          '**Últimas versões originais:** LM Studio 0.4.32 (19 dez. 2026) · Ollama v0.40.26 (24 dez. 2026) · Jan v0.8.8 (28 out. 2026) · Open WebUI v0.14.3 (18 dez. 2026) · oMLX v0.8.9 (23 dez. 2026) · AnythingLLM v1.21.0 (11 dez. 2026) · Msty Studio 3.0.3 (25 dez. 2026) · Chatbox v1.25.2 (25 dez. 2026).',
          '**Somente Apple Silicon:** LM Studio e oMLX, além dos quatro apps mais novos (Osaurus, MLX Studio, Nativ e Ekorbia, segundo os sites de seus criadores). Macs Intel ainda executam Ollama (só CPU) e AnythingLLM.',
          '**Executam modelos no seu Mac:** LM Studio, Ollama, Jan, oMLX, AnythingLLM (motor integrado), Open WebUI Desktop (motor llama.cpp opcional) e Msty (motores de inferência locais, segundo sua [página de preços](https://msty.ai/pricing)). **Também oferecem modelos ou provedores na nuvem:** Jan, Ollama (modelos na nuvem opcionais), Msty, Chatbox, Open WebUI, AnythingLLM.',
          '**Sem benchmarks:** a PromptQuorum não mediu os tokens por segundo desses apps no Mac; este guia compara fatos de fontes oficiais.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Qual app para Mac instalar primeiro?',
        content:
          '**Comece pelo LM Studio se quiser uma janela, um navegador de modelos e nenhum terminal; comece pelo Ollama se você se sente à vontade com a linha de comando ou precisa de uma API local para outras ferramentas.** Os dois são gratuitos e executam os modelos no seu Mac. Adicione Open WebUI ou AnythingLLM depois, se quiser uma interface de navegador ou chat de documentos sobre os mesmos modelos.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Para a maioria dos usuários de Mac em 2026, instale o LM Studio (gratuito, Apple Silicon, macOS 14+) e baixe um modelo pequeno; use o Ollama se preferir o terminal ou precisar de uma API local.',
          },
          {
            type: 'plain-terms',
            text: 'O LM Studio é um app comum de Mac, com botões. O Ollama é um serviço em segundo plano que você controla pelo terminal ou por outros apps. Escolha o que combina com seu jeito de trabalhar; dá para instalar os dois.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa de apps para Mac',
        content:
          '**Os oito apps principais diferem em três pontos: como você os usa (janela, terminal ou navegador), se alcançam modelos na nuvem e quais Macs suportam.** O Loci aparece por último como acréscimo recente; as afirmações sobre agentes e velocidade vêm do fabricante e não foram testadas pelo PromptQuorum.',
        columns: ['App', 'Custo / licença', 'Requisito de Mac', 'Interface', 'Melhor para'],
        rows: [
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Custo / licença': 'Grátis (código fechado)', 'Requisito de Mac': 'Apple Silicon, macOS 14+', 'Interface': 'App de desktop', 'Melhor para': 'Primeira instalação fácil' },
          { 'App': '[Ollama](https://ollama.com)', 'Custo / licença': 'Grátis (MIT)', 'Requisito de Mac': 'macOS 14+; Intel só CPU', 'Interface': 'CLI, API, app', 'Melhor para': 'Desenvolvedores, API local' },
          { 'App': '[Jan](https://jan.ai)', 'Custo / licença': 'Grátis (código aberto)', 'Requisito de Mac': 'macOS 13.6+ (README)', 'Interface': 'App de desktop', 'Melhor para': 'Chat de código aberto' },
          { 'App': '[Msty](https://msty.ai)', 'Custo / licença': 'Freemium (licenças pagas)', 'Requisito de Mac': 'Apple Silicon ou Intel; macOS mínimo não indicado', 'Interface': 'App de desktop', 'Melhor para': 'Chat com vários modelos' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Custo / licença': 'Grátis (MIT)', 'Requisito de Mac': 'macOS 13.3+, Apple Silicon ou Intel', 'Interface': 'App de desktop, web', 'Melhor para': 'Chat com documentos' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Custo / licença': 'Grátis (BSD modificada)', 'Requisito de Mac': 'Qualquer Mac com navegador', 'Interface': 'Navegador (Docker/pip)', 'Melhor para': 'Chat no navegador' },
          { 'App': '[oMLX](https://omlx.ai)', 'Custo / licença': 'Grátis (Apache-2.0)', 'Requisito de Mac': 'Apple Silicon, macOS 15+', 'Interface': 'App Mac, servidor', 'Melhor para': 'Inferência MLX' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Custo / licença': 'Grátis (GPL-3.0)', 'Requisito de Mac': 'macOS 11+, Apple Silicon ou Intel', 'Interface': 'App de desktop, web', 'Melhor para': 'Cliente leve' },
          { 'App': '[Loci](https://askloci.ai)', 'Custo / licença': 'Grátis (licença proprietária)', 'Requisito de Mac': 'macOS 26.2+', 'Interface': 'App desktop, MCP/API', 'Melhor para': 'Assistente offline' },
        ],
        note:
          'Os requisitos de Mac vêm da documentação de cada projeto. Quando um projeto não publica nenhum, a tabela diz isso em vez de adivinhar.',
      },
      lmstudio: {
        id: 'lmstudio',
        title: 'LM Studio: o app gráfico mais simples',
        content:
          '**O LM Studio é a escolha para executar um modelo no Mac com uma janela de app normal.** Inclui navegador de modelos, tela de chat e modo servidor local. Análise completa: [análise do LM Studio](/pt/power-local-llm/lm-studio-review).',
        items: [
          '**O que é:** um app gráfico gratuito para modelos locais; o site do LM Studio descreve o runtime como MLX e llama.cpp por baixo. É de código fechado e gratuito para uso pessoal e comercial.',
          '**Última versão:** 0.4.32, 19 dez. 2026 ([fonte](https://lmstudio.ai/changelog/lmstudio)).',
          '**Requisito de Mac:** qualquer Mac com Apple Silicon (a documentação cita de M1 a M4) e macOS 14 ou posterior, segundo a página de requisitos de sistema do LM Studio. Macs Intel não são suportados.',
          '**Melhor para:** iniciantes que querem explorar, baixar e conversar sem terminal.',
        ],
      },
      ollama: {
        id: 'ollama',
        title: 'Ollama: linha de comando, API e app de desktop',
        content:
          '**O Ollama é a escolha de quem usa o terminal e de tudo que precisa de uma API de modelos local.** Roda como serviço em segundo plano com linha de comando, API HTTP e app de desktop. Análise completa: [análise do Ollama](/pt/power-local-llm/ollama-review). Guia de instalação: [Ollama no Mac](/pt/local-llms/ollama-on-mac-apple-silicon-setup-2026).',
        items: [
          '**O que é:** um runtime com licença MIT. Instale montando a imagem de disco ou com Homebrew (`brew install ollama`; a fórmula existe no Homebrew).',
          '**Última versão:** v0.40.26, 24 dez. 2026 ([fonte](https://github.com/ollama/ollama/releases)).',
          '**Requisito de Mac:** macOS Sonoma (14) ou posterior; chips Apple série M têm suporte a CPU e GPU, Macs Intel rodam só na CPU (documentação do Ollama para macOS).',
          '**Motor:** as notas da versão v0.40.0 do Ollama (25 set. 2026) dizem que, no Apple Silicon, as arquiteturas de modelo compatíveis com o runtime MLX rodam automaticamente no MLX ([notas da versão](https://github.com/ollama/ollama/releases/tag/v0.40.0)).',
          '**Tamanho de contexto:** a documentação do Ollama define o contexto padrão conforme a VRAM disponível, 4k tokens abaixo de 24 GiB; se prompts longos forem cortados, veja a [documentação sobre tamanho de contexto](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx).',
          '**Modelos na nuvem:** o Ollama também pode rodar modelos na nuvem. Para manter tudo no seu Mac, desative os recursos de nuvem com `OLLAMA_NO_CLOUD=1` ou `disable_ollama_cloud` em `~/.ollama/server.json` ([FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).',
          '**Melhor para:** desenvolvedores, scripts e como backend do Open WebUI ou de outros apps de chat.',
        ],
      },
      jan: {
        id: 'jan',
        title: 'Jan: app de chat de código aberto',
        content:
          '**O Jan é um app de chat de desktop gratuito e de código aberto que executa modelos localmente.** Funciona como um assistente de chat e baixa os modelos para você. Análise completa: [análise do Jan](/pt/power-local-llm/jan-review).',
        items: [
          '**O que é:** um app de desktop de código aberto (licença baseada na Apache 2.0) com download universal para macOS.',
          '**Última versão:** v0.8.8, 28 out. 2026 ([fonte](https://github.com/janhq/jan/releases)).',
          '**Requisito de Mac:** o README indica macOS 13.6 ou posterior, com cerca de 8 GB de RAM para modelos de 3B e 16 GB para modelos de 7B. Esses números são a memória total do Mac, já contando o macOS: um modelo de 3B cabe em um Mac de 8 a 16 GB, e um de 7B precisa de 16 GB.',
          '**Melhor para:** quem quer uma alternativa de código aberto a um assistente de chat hospedado.',
        ],
      },
      msty: {
        id: 'msty',
        title: 'Msty: chat com vários modelos',
        content:
          '**O Msty é um app de chat que conversa com modelos locais e provedores na nuvem na mesma janela.** Tem um nível gratuito e licenças pagas. Análise completa: [análise do Msty](/pt/power-local-llm/msty-review).',
        items: [
          '**O que é:** um cliente de chat de desktop da CloudStack, LLC; o changelog é publicado em [msty.ai](https://msty.ai). É freemium.',
          '**Última versão:** Msty Studio 3.0.3, 25 dez. 2026 ([fonte](https://msty.ai/changelog)).',
          '**Requisito de Mac:** o [guia de instalação](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade) oferece uma versão para Apple Silicon e outra para Macs Intel; ele não informa uma versão mínima do macOS.',
          '**Custo:** o plano Free é para uso pessoal não comercial ([preços](https://msty.ai/pricing)); os [termos de uso](https://msty.ai/terms/) dizem que atividades de trabalho que geram receita exigem uma licença paga.',
          '**Melhor para:** quem quer uma única interface para vários provedores e modelos.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM: chat com seus documentos',
        content:
          '**O AnythingLLM é a escolha quando você quer fazer perguntas sobre seus próprios arquivos.** Traz um armazenamento de vetores e chat de documentos. Análise completa: [análise do AnythingLLM](/pt/power-local-llm/anythingllm-review).',
        items: [
          '**O que é:** um app com licença MIT com versão de desktop e versão Docker; pode usar modelos locais ou provedores na nuvem.',
          '**Última versão:** v1.21.0, 11 dez. 2026 ([fonte](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          '**Requisito de Mac:** a versão desktop v1.21.0 e posteriores exige macOS 13.3 ou posterior, com instaladores separados para Apple Silicon e Macs Intel (página oficial de instalação para macOS).',
          '**Melhor para:** perguntas e respostas privadas sobre documentos em um notebook.',
        ],
      },
      openwebui: {
        id: 'openwebui',
        title: 'Open WebUI: interface de chat no navegador',
        content:
          '**O Open WebUI oferece uma interface web no estilo ChatGPT para modelos locais; a versão de servidor web não executa modelos por conta própria.** Combine-o com o Ollama ou use o Open WebUI Desktop com o motor llama.cpp opcional.',
        items: [
          '**O que é:** um app web auto-hospedado, instalado com Docker ou pip. Desde a v0.6.6 usa uma licença BSD-3-Clause modificada com cláusula de marca, que o projeto diz não ser aprovada pela OSI ([página de licença](https://docs.openwebui.com/license)); o uso continua gratuito.',
          '**Última versão:** v0.14.3, 18 dez. 2026 ([fonte](https://github.com/open-webui/open-webui/releases)).',
          '**Requisito de Mac:** nenhum além de Docker ou Python; qualquer Mac com navegador pode abri-lo, e os modelos rodam no backend que você conectar. O projeto também publica o [Open WebUI Desktop](https://github.com/open-webui/desktop) (macOS 12 ou posterior, Apple Silicon e Intel), que instala e executa o Open WebUI para você. O Desktop também oferece um motor llama.cpp integrado opcional ([changelog](https://github.com/open-webui/desktop/blob/main/CHANGELOG.md)).',
          '**Melhor para:** uma interface de navegador para um ou vários usuários sobre o Ollama.',
        ],
      },
      omlx: {
        id: 'omlx',
        title: 'oMLX: servidor de inferência MLX para Apple Silicon',
        content:
          '**O oMLX é para quem quer o framework MLX da Apple atrás de um servidor local e de um app para Mac.** Análise completa: [análise do oMLX](/pt/power-local-llm/omlx-review). Contexto: [MLX, Ollama e llama.cpp no Mac](/pt/local-llms/mlx-vs-ollama-vs-llama-cpp-mac).',
        items: [
          '**O que é:** um servidor de inferência baseado em MLX com licença Apache-2.0 e um app para macOS que instala um pequeno atalho de linha de comando.',
          '**Última versão:** v0.8.9, 23 dez. 2026 ([fonte](https://github.com/jundot/omlx/releases)).',
          '**Requisito de Mac:** Apple Silicon (M1 a M5) e macOS 15.0 ou posterior (README do projeto).',
          '**Melhor para:** inferência nativa da Apple e agentes de programação locais.',
        ],
      },
      chatbox: {
        id: 'chatbox',
        title: 'Chatbox: cliente leve',
        content:
          '**O Chatbox é um cliente de chat multiplataforma pequeno, para modelos locais e na nuvem.** Análise completa: [análise do Chatbox](/pt/local-llms/chatbox-review).',
        items: [
          '**O que é:** um cliente de desktop e web; a Community Edition é publicada como código aberto sob GPL-3.0. A versão 1.25.0 adicionou no desktop uma página de configurações de modelos locais que detecta os modelos do Ollama e do LM Studio.',
          '**Última versão:** v1.25.2, 25 dez. 2026 ([fonte](https://github.com/chatboxai/chatbox/releases)).',
          '**Requisito de Mac:** macOS 11 (Big Sur) ou posterior, em Apple Silicon ou Intel (README do projeto).',
          '**Planos pagos:** o criador também vende planos hospedados do Chatbox AI (Free, Lite, Pro e Pro+ na [página de preços](https://chatboxai.app/en/pricing)). Essa página não diz se modelos locais ou suas próprias chaves de API exigem um plano; a [página inicial](https://chatboxai.app) do criador diz que você pode usar sua própria chave de API ou assinar o Chatbox AI para modelos hospedados, e começar de graça, mas não menciona modelos locais. A Community Edition sob GPL-3.0 é código aberto.',
          '**Melhor para:** um cliente leve que se conecta a um servidor Ollama ou LM Studio.',
        ],
      },
      loci: {
        id: 'loci',
        title: 'Loci: assistente offline com interface de agentes no Mac',
        content:
          '**O Loci é um assistente de IA offline e gratuito para iPhone, Android, Mac e Windows; o app para Mac também pode oferecer modelos locais a agentes de programação.** Análise completa: [análise do Loci](/pt/power-local-llm/loci-ai-review-offline-local-ai).',
        items: [
          '**O que é:** um app da Loci AI, Inc. que executa os modelos no próprio dispositivo e é gratuito segundo o fabricante; seus [termos de uso](https://askloci.ai/terms) concedem uma licença pessoal e limitada e não permitem copiar, modificar nem fazer engenharia reversa. Segundo o fabricante, o chat digitado continua funcionando offline depois de baixar um modelo; o download de modelos e a busca na web opcional precisam de conexão. No Mac baixa modelos abertos (o site cita Gemma, Qwen, Llama e Phi); o modelo de sistema da Apple não está confirmado. Está disponível na Mac App Store e como download direto em [askloci.ai](https://askloci.ai).',
          '**Última versão:** Mac App Store v2.1.9, 25 nov. 2026 ([página do Mac](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)); download direto v2.3.6 (cask do Homebrew atualizado em 24 dez. 2026, [fonte](https://github.com/askloci/homebrew-tap/blob/main/Casks/loci.rb)); iOS v1.3.45, 25 nov. 2026 ([página do iOS](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)).',
          '**Requisito de Mac:** macOS 26.2 ou posterior (página da Mac App Store). Segundo a [página de agentes do Loci](https://askloci.ai/agents), a interface com agentes de programação exige Apple silicon e 8 GB de memória e está apenas no download direto, não na versão da App Store. A [página para Mac](https://askloci.ai/local-llm-mac/) do Loci diz que o download direto exige Apple silicon e não é compatível com Macs Intel, enquanto a página de agentes menciona a versão da App Store para Macs Intel, sem a API de agentes; as páginas do fabricante se contradizem sobre o suporte a Intel.',
          '**Declarado pelo fabricante, não testado:** Michael Waldman, fundador e CEO da Loci AI, Inc., disse ao PromptQuorum que o Loci tem seu próprio mecanismo de inferência (até 7× mais rápido que o llama.cpp em certos modelos), um harness de agentes e conexões com apps de mensagens. A [página de mensagens](https://askloci.ai/chat/) do próprio Loci (lida em 26 dez. 2026) diz que o Loci chegará em breve ao iMessage, Discord, Slack, Telegram, WhatsApp e mais, e oferece uma lista de espera; por isso as conexões de mensagens não estão confirmadas. O PromptQuorum não testou essas afirmações nem mediu a velocidade em um Mac.',
          '**Melhor para:** um assistente offline simples que também roda no celular, e usuários de Mac que querem experimentar deixar um agente de programação usar um modelo local.',
        ],
      },
      newerApps: {
        id: 'newer-apps',
        title: 'Apps recentes para Apple Silicon: Osaurus, MLX Studio, Nativ e Ekorbia',
        content:
          '**Quatro apps recentes rodam modelos em Macs com Apple Silicon: Osaurus, MLX Studio, Nativ e Ekorbia.** Cada um tem uma análise da PromptQuorum: [análise do Osaurus](/pt/power-local-llm/osaurus-ai-review), [análise do MLX Studio](/pt/power-local-llm/mlx-studio-review), [análise do Nativ](/pt/power-local-llm/nativ-review), [análise do Ekorbia](/pt/power-local-llm/ekorbia-review). Os dados abaixo vêm do site ou do repositório de cada criador; a PromptQuorum não testou esses apps.',
        columns: ['App', 'Custo / licença', 'Requisito de Mac', 'Interface', 'Melhor para'],
        rows: [
          { 'App': '[Osaurus](https://osaurus.ai)', 'Custo / licença': 'Grátis (MIT)', 'Requisito de Mac': 'Apple Silicon, macOS 15.5+', 'Interface': 'App de Mac', 'Melhor para': 'Modelos MLX locais, nuvem opcional' },
          { 'App': '[MLX Studio](https://mlx.studio)', 'Custo / licença': 'Grátis (motor: Apache-2.0)', 'Requisito de Mac': 'Apple Silicon (M1–M5), macOS 14.5+', 'Interface': 'App de Mac, API local', 'Melhor para': 'Modelos MLX com API local' },
          { 'App': '[Nativ](https://runnativ.ai)', 'Custo / licença': 'Grátis (MIT)', 'Requisito de Mac': 'Apple Silicon, macOS 26+', 'Interface': 'App de Mac', 'Melhor para': 'Chat offline com modelos MLX locais' },
          { 'App': '[Ekorbia](https://ekorbia.com)', 'Custo / licença': 'Grátis (MIT)', 'Requisito de Mac': 'Apple Silicon, macOS 12+', 'Interface': 'App de desktop', 'Melhor para': 'Modelos pequenos em um Mac de 8 GB' },
        ],
        note:
          'Últimas versões do GitHub, lidas em 26 dez. 2026: Osaurus 1.0.25 (22 dez. 2026), MLX Studio v1.6.105 (25 dez. 2026), Nativ v1.1.0 (16 dez. 2026), Ekorbia v0.9.0 (5 dez. 2026). Os requisitos de Mac vêm do README ou do site de cada criador. O rótulo Apache-2.0 do MLX Studio é a licença do seu motor de código aberto vMLX, segundo o [repositório vMLX](https://github.com/jjang-ai/vmlx).',
      },
      memory: {
        id: 'memory',
        title: 'De quanta memória seu Mac precisa?',
        content:
          '**A memória unificada é o limite, qualquer que seja o app escolhido.** O app muda a interface, não a memória de que um modelo precisa.',
        items: [
          'O README do Jan dá um ponto de partida: cerca de 8 GB de RAM para modelos de 3B, 16 GB para modelos de 7B e 32 GB para modelos de 13B. Esses números são a memória total do Mac, já contando o macOS: um modelo de 3B cabe em um Mac de 8 a 16 GB, e um de 7B precisa de 16 GB.',
          'A página de requisitos de sistema do LM Studio recomenda 16 GB de RAM ou mais em um Mac e diz que um Mac de 8 GB pode funcionar com modelos menores.',
          'Modelos quantizados maiores precisam de mais memória; confira a ficha do modelo antes de baixar e deixe memória livre para o macOS.',
          'O formato do modelo também importa: em Apple Silicon, o LM Studio executa modelos GGUF (llama.cpp) e MLX. Confira qual formato o download oferece.',
          '**Ver o que está usando memória:** `ollama ps` lista os modelos do Ollama carregados; o [LLM Radar](/pt/power-local-llm/llm-radar-review), monitor de barra de menus que não testamos, mostra, segundo o desenvolvedor, modelos carregados em vários apps.',
          'Para escolher hardware por modelo de Mac, veja [Melhor Mac para IA local](/pt/power-local-llm/best-mac-for-local-ai-2026) e [Melhores modelos Ollama para Apple Silicon](/pt/local-llms/best-models-apple-silicon).',
        ],
      },
      macAppsByJob: {
        id: 'mac-apps-by-job',
        title: 'Apps de Mac por tarefa',
        content:
          '**Para uma tarefa específica, abra a lista de Mac correspondente.** Cada lista abaixo cobre uma tarefa no Mac, de ditado e tradução a agentes de código e geração de imagens.',
        items: [
          '[Melhores apps locais para conversar com documentos no Mac: 8 opções para consultar seus arquivos no Mac](/pt/power-local-llm/best-local-chat-with-documents-apps-for-mac)',
          '[Melhores frameworks RAG locais para Mac: 8 opções para instalar e construir](/pt/power-local-llm/best-local-rag-frameworks-for-mac)',
          '[Melhores assistentes de código com IA local para Mac: 8 opções para VS Code, JetBrains, Zed e mais](/pt/power-local-llm/best-local-ai-code-assistants-for-mac)',
          '[Melhores agentes de programação locais para o terminal no Mac: 8 opções para a linha de comando no macOS](/pt/power-local-llm/best-local-terminal-coding-agents-for-mac)',
          '[Melhores agentes de IA local para Mac: 8 opções para tarefas de vários passos no seu Mac](/pt/power-local-llm/best-local-ai-agents-for-mac)',
          '[Melhores agentes de IA local para controlar um Mac: 8 opções que veem, clicam e digitam nos apps do Mac](/pt/power-local-llm/best-local-computer-use-agents-for-mac)',
          '[Melhores assistentes pessoais de IA local para Mac: 8 opções para Apple silicon e apps da Apple](/pt/power-local-llm/best-local-ai-personal-assistants-for-mac)',
          '[Melhores apps de notas com IA local para Mac: 8 opções para notas, vaults e diários](/pt/power-local-llm/best-local-ai-notes-apps-for-mac)',
          '[Melhores apps de escrita com IA local para Mac: 8 opções para autocompletar e redigir e-mails](/pt/power-local-llm/best-local-ai-writing-apps-for-mac)',
          '[Melhores apps de busca com IA local para Mac: 8 opções para achar arquivos, notas e e-mails no Mac](/pt/power-local-llm/best-local-ai-search-apps-for-mac)',
          '[Melhores ferramentas de workflow com IA local para Mac: 8 opções para automatizar tarefas no seu Mac](/pt/power-local-llm/best-local-ai-workflow-builders-for-mac)',
          '[Melhores apps de IA local para atas de reunião no Mac: 8 opções para chamadas e resumos](/pt/power-local-llm/best-local-ai-meeting-notes-apps-for-mac)',
          '[Melhores apps de ditado offline para Mac: 8 opções para digitar com a voz em qualquer app do Mac](/pt/power-local-llm/best-offline-dictation-apps-for-mac)',
          '[Melhores apps de transcrição offline para Mac: 8 opções para arquivos, legendas e legendas ao vivo](/pt/power-local-llm/best-offline-speech-to-text-apps-for-mac)',
          '[Melhor mecanismo de TTS local para Mac (2026): o que realmente usa o Apple Silicon](/pt/power-local-llm/best-local-tts-mac)',
          '[Melhores apps de clonagem de voz para Mac: 8 opções para clonar uma voz no seu próprio Mac](/pt/power-local-llm/best-local-voice-cloning-apps-for-mac)',
          '[Melhores apps de legendas e dublagem para Mac: 8 opções para Apple silicon e Intel](/pt/power-local-llm/best-local-subtitle-dubbing-apps-for-mac)',
          '[Melhores apps de tradução offline para Mac: 8 opções para qualquer app, Safari e livros](/pt/power-local-llm/best-offline-translation-apps-for-mac)',
          '[Melhores apps de OCR locais para Mac: 8 opções para capturas de tela, digitalizações e PDF](/pt/power-local-llm/best-local-ocr-apps-for-mac)',
          '[Melhores apps de geração de imagens com IA local para Mac: 8 opções por chip e versão do macOS](/pt/power-local-llm/best-local-image-generation-apps-for-mac)',
          '[Melhores apps locais de edição e ampliação de fotos com IA para Mac: 8 opções por chip e versão do macOS](/pt/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac)',
          '[Melhores apps de biblioteca de fotos com IA local para Mac: 8 opções para buscar e organizar fotos](/pt/power-local-llm/best-local-ai-photo-libraries-for-mac)',
          '[Melhores apps de edição de vídeo com IA local para Mac: 8 opções para legendas, clipes e ampliação](/pt/power-local-llm/best-local-ai-video-editing-apps-for-mac)',
          '[Melhores apps de música e áudio com IA local para Mac: 8 opções para músicas, stems e plug-ins](/pt/power-local-llm/best-local-ai-music-audio-apps-for-mac)',
          '[Melhores motores de inferência de LLM locais para Mac: 8 opções para Apple Silicon](/pt/power-local-llm/best-local-inference-engines-for-mac)',
          '[Melhores servidores MCP locais para Mac: 8 opções para e-mail, notas, código e apps do Mac](/pt/power-local-llm/best-local-mcp-servers-for-mac)',
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'Todos os apps de Mac do diretório',
        content: 'Esta tabela lista cada app de Mac com análise do PromptQuorum, agrupado por categoria. Ela é preenchida a partir do diretório, então apps analisados recentemente aparecem sem edição manual. Clique em um nome para abrir a análise.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Instalar LM Studio ou oMLX em um Mac Intel.** Ambos exigem Apple Silicon. Use o Ollama (só CPU no Intel) ou o AnythingLLM.',
          '**Esperar que o servidor web do Open WebUI execute modelos.** Ele é só a interface; instale antes o Ollama ou outro backend, ou ative o motor llama.cpp no Open WebUI Desktop.',
          '**Supor que todo app de chat é totalmente local.** Jan, Msty, Chatbox, Open WebUI e AnythingLLM também podem se conectar a provedores na nuvem, e o Ollama oferece modelos na nuvem opcionais; verifique a configuração do modelo ou do provedor antes de enviar texto privado.',
          '**Baixar um modelo maior que a sua memória.** O app o instala, mas as respostas ficam lentas ou falham. Comece com um modelo pequeno e vá subindo.',
          '**Instalar cinco apps com pastas de modelos separadas.** Cada app pode guardar a própria cópia do mesmo modelo; fique com um ou dois para economizar espaço em disco.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (última versão 0.4.32, 19 dez. 2026; [notas da versão](https://lmstudio.ai/changelog/lmstudio)).',
          'Ollama — [ollama.com](https://ollama.com) (última versão v0.40.26, 24 dez. 2026; [notas da versão](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (última versão v0.8.8, 28 out. 2026; [notas da versão](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (última versão Msty Studio 3.0.3, 25 dez. 2026; [notas da versão](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (última versão v1.21.0, 11 dez. 2026; [notas da versão](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (última versão v0.14.3, 18 dez. 2026; [notas da versão](https://github.com/open-webui/open-webui/releases); [página de licença](https://docs.openwebui.com/license)).',
          'oMLX — [omlx.ai](https://omlx.ai) (última versão v0.8.9, 23 dez. 2026; [notas da versão](https://github.com/jundot/omlx/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (última versão v1.25.2, 25 dez. 2026; [notas da versão](https://github.com/chatboxai/chatbox/releases)).',
          'Loci — [askloci.ai](https://askloci.ai) (Mac App Store v2.1.9, 25 nov. 2026, macOS 26.2+: [página do Mac](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318); iOS v1.3.45, 25 nov. 2026: [página do iOS](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748); interface para agentes de programação: [página de agentes](https://askloci.ai/agents); suporte a Intel: [página para Mac](https://askloci.ai/local-llm-mac/); mensagens: [página de mensagens](https://askloci.ai/chat/); licença: [termos de uso](https://askloci.ai/terms)).',
          'Requisitos de sistema do LM Studio — [lmstudio.ai/docs/app/system-requirements](https://lmstudio.ai/docs/app/system-requirements) (Apple Silicon, macOS 14).',
          'Documentação do Ollama para macOS — [github.com/ollama/ollama](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) (macOS 14+, chip M ou x86 só CPU) e a [fórmula do Homebrew](https://formulae.brew.sh/formula/ollama).',
          'README do Jan — [github.com/janhq/jan](https://github.com/janhq/jan) (macOS 13.6+, referência de RAM).',
          'README do oMLX — [github.com/jundot/omlx](https://github.com/jundot/omlx) (macOS 15+, Apple Silicon, Apache-2.0).',
          'Instalação do AnythingLLM no macOS — [docs.anythingllm.com](https://docs.anythingllm.com/installation-desktop/macos) (macOS 13.3+ para a versão desktop v1.21.0 e posteriores; instaladores para Apple Silicon e Intel).',
          'README do Chatbox — [github.com/chatboxai/chatbox](https://github.com/chatboxai/chatbox) (macOS 11+, Apple Silicon e Intel).',
          'Acesso pela rede — [FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), [LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network), [README do PocketPal AI](https://github.com/a-ghorbani/PocketPal-AI).',
          'Apps recentes para Apple Silicon — Osaurus ([osaurus.ai](https://osaurus.ai); [versões](https://github.com/osaurus-ai/osaurus/releases)), MLX Studio ([mlx.studio](https://mlx.studio); [versões](https://github.com/jjang-ai/vmlx/releases)), Nativ ([runnativ.ai](https://runnativ.ai); [versões](https://github.com/Neywa-Labs/nativ/releases)), Ekorbia ([ekorbia.com](https://ekorbia.com); [versões](https://github.com/ekorbia/ekorbia-desktop/releases)); dados de versão lidos em 26 dez. 2026.',
          'Motor e configurações do Ollama — [notas da versão v0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0) (MLX no Apple Silicon), [documentação sobre tamanho de contexto](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), [FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) (desativar os recursos de nuvem).',
          'Páginas de preços e instalação — [LM Studio: grátis para o trabalho](https://lmstudio.ai/blog/free-for-work), [preços do Msty](https://msty.ai/pricing), [termos de uso do Msty](https://msty.ai/terms/), [guia de instalação do Msty](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade), [preços do Chatbox](https://chatboxai.app/en/pricing).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é o melhor app de IA local para Mac?',
            a: 'O LM Studio é o primeiro app mais fácil (gratuito, Apple Silicon, macOS 14+). O Ollama é indicado para quem usa o terminal e para desenvolvedores. O Jan é um bom app de chat de código aberto. A melhor escolha depende de você querer uma janela, uma linha de comando ou uma interface de navegador.',
          },
          {
            q: 'Quais são as melhores alternativas ao LM Studio no Mac?',
            a: 'Ollama (linha de comando e API), Jan (app de chat de código aberto), Msty (chat com vários modelos), AnythingLLM (chat de documentos) e Chatbox (cliente leve). O Open WebUI é uma interface de navegador que combina com o Ollama, não um substituto direto.',
          },
          {
            q: 'Posso instalar o Ollama com Homebrew?',
            a: 'Sim. O Homebrew tem uma fórmula do ollama, então `brew install ollama` funciona. Você também pode montar a imagem de disco oficial e arrastar o Ollama para Aplicativos.',
          },
          {
            q: 'Esses apps funcionam em Macs Intel?',
            a: 'Alguns, sim. LM Studio e oMLX exigem Apple Silicon, assim como os quatro apps mais novos (Osaurus, MLX Studio, Nativ e Ekorbia). O Ollama roda em Macs Intel só na CPU, e o AnythingLLM publica um instalador para Intel. A página para Mac do Loci diz que o download direto não é compatível com Macs Intel, enquanto a página de agentes menciona a versão da App Store para Macs Intel; confira antes a página da Mac App Store. O Open WebUI roda no navegador, mas o backend conectado precisa rodar em algum lugar.',
          },
          {
            q: 'Esses apps são gratuitos?',
            a: 'LM Studio, Ollama, Jan, AnythingLLM, Open WebUI, oMLX e Chatbox são gratuitos para baixar; o Msty tem nível gratuito e opções pagas. As licenças diferem: Ollama e AnythingLLM são MIT, oMLX é Apache-2.0, o Chatbox Community Edition é GPL-3.0, o LM Studio é de código fechado e o Msty tem seus próprios termos de licença.',
          },
          {
            q: 'Qual app escolher para conversar com meus próprios documentos?',
            a: 'O AnythingLLM foi feito para isso: chat de documentos com armazenamento de vetores incluso. O Open WebUI também oferece chat de documentos quando conectado a um backend como o Ollama.',
          },
          {
            q: 'Preciso do Open WebUI se já uso o Ollama?',
            a: 'Não. O Ollama funciona no terminal e com o próprio app de desktop. O Open WebUI acrescenta ao Ollama uma interface de navegador, vários usuários e mais recursos.',
          },
          {
            q: 'Um LLM local no Mac funciona offline?',
            a: 'Sim, para os modelos que você já baixou. LM Studio, Ollama, Jan, oMLX, AnythingLLM (motor integrado), Open WebUI Desktop (motor llama.cpp opcional) e Msty (motores de inferência locais, segundo a página de preços) podem executar modelos no seu Mac. Modelos na nuvem, provedores na nuvem e busca na web precisam de internet.',
          },
          {
            q: 'De quanta RAM eu preciso?',
            a: 'Depende do modelo, não do app. O README do Jan sugere cerca de 8 GB de RAM para modelos de 3B e 16 GB para modelos de 7B. Esses números são a memória total do Mac, já contando o macOS: um modelo de 3B cabe em um Mac de 8 a 16 GB, e um de 7B precisa de 16 GB. Modelos maiores precisam de mais; confira a ficha de cada modelo.',
          },
          {
            q: 'Posso rodar o Llama ou outros LLMs localmente em um MacBook Pro?',
            a: 'Sim, se o modelo couber na memória unificada. O LM Studio exige Apple Silicon e macOS 14 ou posterior; o Ollama exige macOS 14 ou posterior e também roda em Macs Intel, somente na CPU. Comece com um modelo pequeno.',
          },
          {
            q: 'Quais são as alternativas ao Ollama no Mac?',
            a: 'LM Studio se você quer um app gráfico, Jan se quer um app de chat de código aberto e oMLX se quer um servidor MLX em Apple Silicon com macOS 15 ou posterior. O servidor web do Open WebUI sozinho não é uma alternativa, porque precisa de um backend de modelos; o Open WebUI Desktop pode executar modelos com o motor llama.cpp opcional.',
          },
          {
            q: 'Qual app é um executor leve de LLM local para Mac?',
            a: 'Se você não precisa de janela de chat, rode o Ollama pelo terminal. O Chatbox é um cliente de chat pequeno que se conecta a um servidor Ollama ou LM Studio; sozinho, ele não executa modelos. O PromptQuorum não mediu o uso de memória desses apps.',
          },
          {
            q: 'Um app de celular pode usar os modelos do meu Mac?',
            a: 'O Ollama e o LM Studio podem oferecer a API a outros dispositivos da rede local, se você ativar isso; por padrão, o Ollama atende apenas o próprio Mac. O PocketPal AI cita uma opção de servidor remoto. O PromptQuorum não testou essa combinação. Use apenas em uma rede confiável.',
          },
          {
            q: 'Qual é o melhor LLM local para Mac?',
            a: 'Depende da sua memória, não do app. Como referência inicial, o README do Jan indica cerca de 8 GB de RAM para modelos de 3B, 16 GB para modelos de 7B e 32 GB para modelos de 13B. Instale primeiro o LM Studio ou o Ollama e depois escolha um modelo que caiba; o guia “Melhores modelos Ollama para Apple Silicon” lista modelos por tamanho de memória.',
          },
          {
            q: 'Qual é a melhor forma de rodar um LLM local no Mac?',
            a: 'Para a maioria, o LM Studio: instale o app, baixe um modelo pequeno dentro dele e comece a conversar. Se preferir o terminal, instale o Ollama com `brew install ollama` ou pela imagem de disco e inicie um modelo com `ollama run` e o nome do modelo. O LM Studio exige Apple Silicon; o Ollama também roda em Macs Intel, só na CPU.',
          },
          {
            q: 'O Ollama usa MLX no Mac?',
            a: 'No Apple Silicon, sim, para modelos compatíveis. As notas da versão v0.40.0 do Ollama (25 set. 2026) dizem que as arquiteturas compatíveis com o runtime MLX rodam automaticamente no MLX. A PromptQuorum não mediu a diferença de velocidade. Macs Intel rodam o Ollama só na CPU.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Melhor Mac para IA local](/pt/power-local-llm/best-mac-for-local-ai-2026) — qual Mac escolher para modelos locais.',
          '[Ollama no Mac: instalação no Apple Silicon](/pt/local-llms/ollama-on-mac-apple-silicon-setup-2026) — instalação e primeiro modelo.',
          '[MLX, Ollama e llama.cpp no Mac](/pt/local-llms/mlx-vs-ollama-vs-llama-cpp-mac) — comparação de motores.',
          '[Melhores modelos Ollama para Apple Silicon](/pt/local-llms/best-models-apple-silicon) — modelos por tamanho de memória.',
          '[LM Studio, Jan e GPT4All](/pt/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — comparação de apps de desktop.',
          '[Melhores interfaces para LLM local](/pt/local-llms/best-local-llm-frontends) — interfaces de chat no navegador e no desktop para o Ollama.',
          '[Melhores apps de LLM local para iPhone](/pt/power-local-llm/best-local-llm-apps-iphone) — o equivalente para iPhone.',
          '[Diretório de software de LLM local](/pt/directory) — todos os apps de LLM local, filtráveis por Mac.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'أفضل تطبيقات النماذج اللغوية المحلية لنظام Mac في 2026: LM Studio وOllama والبدائل',
    seoTitle: 'تطبيقات LLM المحلية على Mac 2026: LM Studio وOllama',
    intro:
      'يقارن هذا الدليل ثمانية تطبيقات لتشغيل نموذج لغوي على جهاز Mac في 2026: LM Studio وOllama وJan وMsty وAnythingLLM وOpen WebUI وoMLX وChatbox. ويتناول التكلفة والترخيص ومتطلبات Mac ونقاط قوة كل تطبيق، وقد قُرئ أحدث إصدار لكل منها من مصدره الرسمي. تستند الاختيارات إلى وثائق كل مطوّر؛ ولم يشغّل PromptQuorum هذه التطبيقات لأجل هذه الصفحة.',
    metaDescription:
      'قارن تطبيقات LLM المحلية لنظام Mac: LM Studio وOllama وبدائل مثل Jan وMsty وAnythingLLM وOpen WebUI وoMLX وChatbox. التكلفة والترخيص ومتطلبات macOS.',
    heroImage: '/images/best-local-llm-apps-mac-hero-ar.webp',
    twitterDescription:
      'أفضل تطبيقات LLM المحلية لنظام Mac في 2026: LM Studio (أبسط واجهة) وOllama (سطر الأوامر وAPI) وJan وMsty وAnythingLLM (المستندات) وOpen WebUI وoMLX (MLX) وChatbox.',
    audience:
      'مستخدمو Mac الذين يريدون تشغيل نماذج الذكاء الاصطناعي على جهازهم، من المبتدئ الذي يختار تطبيقه الأول إلى المطوّر الذي يحتاج إلى API محلية.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Beginner',
    primaryTerm: 'تطبيق LLM محلي لنظام Mac',
    targetKeywords: [
      'أفضل ذكاء اصطناعي محلي لنظام mac',
      'تطبيقات llm محلية mac',
      'بدائل lm studio على mac',
      'ollama على mac',
      'تشغيل llm على mac',
      'homebrew llm',
      'برامج الذكاء الاصطناعي المحلية mac',
      'أدوات llm لنظام mac',
      'llm محلي على mac',
      'بدائل ollama على mac',
    ],
    leadAnswerBlock:
      '**لمعظم مستخدمي Mac، ثبّت LM Studio (تطبيق رسومي مجاني، Apple Silicon، macOS 14 فأحدث) ونزّل نموذجاً صغيراً؛ واختر Ollama إن أردت سطر الأوامر وAPI محلية، وJan إن أردت تطبيق دردشة مفتوح المصدر.** أما AnythingLLM وOpen WebUI وMsty وoMLX وChatbox فتغطي المستندات والوصول عبر المتصفح والدردشة بعدة نماذج واستدلال MLX وعميلاً خفيفاً.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل تطبيق LLM محلي لنظام Mac في 2026؟',
        answer:
          'LM Studio هو أسهل بداية: تطبيق رسومي مجاني يحتاج إلى جهاز Mac بمعالج Apple Silicon ونظام macOS 14 أو أحدث، ويضم متصفحاً للنماذج. أما Ollama فهو خيار مستخدمي الطرفية والمطورين (MIT، macOS 14+، تثبيت بسطر واحد عبر Homebrew). Jan تطبيق دردشة مجاني مفتوح المصدر. وتغطي التطبيقات الخمسة الأخرى المستندات (AnythingLLM) وواجهة المتصفح (Open WebUI) والدردشة بعدة نماذج (Msty) واستدلال Apple MLX (oMLX) وعميلاً خفيفاً (Chatbox).',
        bullets: [
          'LM Studio — تطبيق رسومي مجاني، لـ Apple Silicon فقط، macOS 14+. أسهل تثبيت أول.',
          'Ollama — MIT، macOS 14+، يدعم معالج GPU في شرائح Apple من السلسلة M (أجهزة Intel تعمل بالمعالج المركزي فقط). سطر أوامر وAPI محلية وتطبيق سطح مكتب.',
          'Jan — تطبيق دردشة مجاني مفتوح المصدر لسطح المكتب، يشغّل النماذج على جهاز Mac.',
          'AnythingLLM — MIT، مثبّتات لسطح المكتب لـ Apple Silicon وIntel؛ دردشة مع مستنداتك.',
          'Open WebUI — واجهة دردشة في المتصفح تتصل بـ Ollama وغيره؛ يُثبَّت عبر Docker أو pip.',
          'oMLX — Apache-2.0، لـ Apple Silicon فقط، macOS 15+؛ خادم استدلال مبني على MLX مع تطبيق Mac.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'أهم النقاط', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'أي تطبيق Mac تثبّت أولاً؟', anchor: '#which-app' },
      { label: 'جدول مقارنة تطبيقات Mac', anchor: '#comparison-table' },
      { label: 'LM Studio: أسهل تطبيق رسومي', anchor: '#lmstudio' },
      { label: 'Ollama: سطر الأوامر وAPI وتطبيق سطح المكتب', anchor: '#ollama' },
      { label: 'Jan: تطبيق دردشة مفتوح المصدر', anchor: '#jan' },
      { label: 'Msty: دردشة بعدة نماذج', anchor: '#msty' },
      { label: 'AnythingLLM: دردشة مع مستنداتك', anchor: '#anythingllm' },
      { label: 'Open WebUI: واجهة دردشة في المتصفح', anchor: '#openwebui' },
      { label: 'oMLX: خادم استدلال MLX لـ Apple Silicon', anchor: '#omlx' },
      { label: 'Chatbox: عميل خفيف', anchor: '#chatbox' },
      { label: 'Loci: مساعد يعمل دون اتصال مع واجهة وكلاء على Mac', anchor: '#loci' },
      { label: 'تطبيقات أحدث لشرائح Apple Silicon: Osaurus وMLX Studio وNativ وEkorbia', anchor: '#newer-apps' },
      { label: 'كم ذاكرة يحتاج جهاز Mac؟', anchor: '#memory' },
      { label: 'تطبيقات Mac حسب المهمة', anchor: '#mac-apps-by-job' },
      { label: 'جميع تطبيقات Mac في الدليل', anchor: '#all-apps' },
      { label: 'أخطاء شائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**LM Studio هو أسهل بداية على Mac.** تطبيق رسومي مجاني مع متصفح للنماذج؛ يحتاج إلى Apple Silicon وmacOS 14 أو أحدث (وثائق LM Studio).',
          '**Ollama هو خيار مستخدمي الطرفية والمطورين.** ترخيص MIT، macOS 14+، يستخدم GPU في شرائح Apple السلسلة M (أجهزة Intel بالمعالج المركزي فقط)، ويُثبَّت عبر صورة قرص أو `brew install ollama`.',
          '**Jan هو تطبيق الدردشة مفتوح المصدر.** تطبيق سطح مكتب مجاني يشغّل النماذج محلياً؛ ويذكر ملف README الخاص به macOS 13.6 أو أحدث.',
          '**AnythingLLM مناسب لمستنداتك.** ترخيص MIT، مثبّتات سطح مكتب لـ Apple Silicon وأجهزة Intel، ودردشة مستندات مدمجة.',
          '**Open WebUI هو في الأساس واجهة متصفح.** يتصل خادم الويب (Docker أو pip) بـ Ollama أو غيره، أما تطبيق Open WebUI Desktop المنفصل فيمكنه أيضاً تشغيل النماذج بمحرّك llama.cpp مدمج اختياري.',
          '**Msty وChatbox عميلا دردشة متعددا المزوّدين.** يستطيع كلاهما استخدام نماذج محلية ومزوّدين سحابيين؛ راجع إعداد المزوّد إن كانت الخصوصية مهمة.',
          '**oMLX لمن يريد استدلالاً قائماً على MLX على Apple Silicon.** خادم بترخيص Apache-2.0 مع تطبيق Mac؛ يتطلب macOS 15 أو أحدث.',
          '**الذاكرة هي التي تحدد حجم النموذج، لا التطبيق.** يذكر README الخاص بـ Jan نحو 8 GB من RAM لنماذج 3B و16 GB لنماذج 7B؛ وأي تطبيق في هذه القائمة يواجه الحد نفسه. هذه الأرقام هي إجمالي ذاكرة جهاز Mac بما فيها macOS: نموذج 3B يعمل على Mac بذاكرة 8–16 GB، ونموذج 7B يحتاج إلى 16 GB.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**التطبيقات المقارَنة:** LM Studio وOllama وJan وMsty وAnythingLLM وOpen WebUI وoMLX وChatbox، إضافة إلى Loci وأربعة تطبيقات أحدث لشرائح Apple Silicon (Osaurus وMLX Studio وNativ وEkorbia) مدرجة بشكل منفصل.',
          '**أحدث الإصدارات من المصدر:** LM Studio 0.4.32 (19 ديسمبر 2026) · Ollama v0.40.26 (24 ديسمبر 2026) · Jan v0.8.8 (28 أكتوبر 2026) · Open WebUI v0.14.3 (18 ديسمبر 2026) · oMLX v0.8.9 (23 ديسمبر 2026) · AnythingLLM v1.21.0 (11 ديسمبر 2026) · Msty Studio 3.0.3 (25 ديسمبر 2026) · Chatbox v1.25.2 (25 ديسمبر 2026).',
          '**لـ Apple Silicon فقط:** LM Studio وoMLX، إضافةً إلى التطبيقات الأربعة الأحدث (Osaurus وMLX Studio وNativ وEkorbia، بحسب مواقع مطوّريها). أجهزة Intel ما زالت تشغّل Ollama (بالمعالج المركزي فقط) وAnythingLLM.',
          '**تشغّل النماذج على جهاز Mac:** LM Studio وOllama وJan وoMLX وAnythingLLM (محرّك مدمج) وOpen WebUI Desktop (محرّك llama.cpp اختياري) وMsty (محرّكات استدلال محلية، بحسب [صفحة الأسعار](https://msty.ai/pricing)). **وتوفّر أيضاً نماذج أو مزوّدين سحابيين:** Jan وOllama (نماذج سحابية اختيارية) وMsty وChatbox وOpen WebUI وAnythingLLM.',
          '**بلا اختبارات أداء:** لم تقس PromptQuorum عدد الرموز في الثانية لهذه التطبيقات على Mac؛ يقارن هذا الدليل حقائق من مصادر رسمية.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'أي تطبيق Mac تثبّت أولاً؟',
        content:
          '**ابدأ بـ LM Studio إن أردت نافذة ومتصفح نماذج بلا طرفية؛ وابدأ بـ Ollama إن كنت مرتاحاً مع سطر الأوامر أو تحتاج إلى API محلية لأدوات أخرى.** كلاهما مجاني ويشغّل النماذج على جهاز Mac. أضف Open WebUI أو AnythingLLM لاحقاً إن أردت واجهة متصفح أو دردشة مستندات فوق النماذج نفسها.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'لمعظم مستخدمي Mac في 2026، ثبّت LM Studio (مجاني، Apple Silicon، macOS 14+) ونزّل نموذجاً صغيراً؛ واستخدم Ollama إن فضّلت الطرفية أو احتجت إلى API محلية.',
          },
          {
            type: 'plain-terms',
            text: 'LM Studio تطبيق Mac عادي بأزرار. أما Ollama فخدمة في الخلفية تتحكم بها من الطرفية أو من تطبيقات أخرى. اختر ما يناسب طريقة عملك، ويمكنك تثبيت الاثنين.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول مقارنة تطبيقات Mac',
        content:
          '**تختلف التطبيقات الثمانية الرئيسية في ثلاثة أمور: طريقة الاستخدام (نافذة أو طرفية أو متصفح)، وإمكانية الوصول إلى نماذج سحابية، وأجهزة Mac المدعومة.** يأتي Loci في الأخير كإضافة حديثة؛ وما يُذكر عن الوكلاء والسرعة صادر عن المطوّر ولم يختبره PromptQuorum.',
        columns: ['التطبيق', 'التكلفة / الترخيص', 'متطلبات Mac', 'الواجهة', 'الأنسب لـ'],
        rows: [
          { 'التطبيق': '[LM Studio](https://lmstudio.ai)', 'التكلفة / الترخيص': 'مجاني (مغلق المصدر)', 'متطلبات Mac': 'Apple Silicon، macOS 14+', 'الواجهة': 'تطبيق سطح مكتب', 'الأنسب لـ': 'أسهل تثبيت أول' },
          { 'التطبيق': '[Ollama](https://ollama.com)', 'التكلفة / الترخيص': 'مجاني (MIT)', 'متطلبات Mac': 'macOS 14+؛ Intel بالمعالج فقط', 'الواجهة': 'سطر أوامر، API، تطبيق', 'الأنسب لـ': 'المطورون، API محلية' },
          { 'التطبيق': '[Jan](https://jan.ai)', 'التكلفة / الترخيص': 'مجاني (مفتوح المصدر)', 'متطلبات Mac': 'macOS 13.6+ (README)', 'الواجهة': 'تطبيق سطح مكتب', 'الأنسب لـ': 'دردشة مفتوحة المصدر' },
          { 'التطبيق': '[Msty](https://msty.ai)', 'التكلفة / الترخيص': 'مجاني جزئياً (تراخيص مدفوعة)', 'متطلبات Mac': 'Apple Silicon أو Intel؛ الحد الأدنى لـ macOS غير مذكور', 'الواجهة': 'تطبيق سطح مكتب', 'الأنسب لـ': 'دردشة بعدة نماذج' },
          { 'التطبيق': '[AnythingLLM](https://anythingllm.com)', 'التكلفة / الترخيص': 'مجاني (MIT)', 'متطلبات Mac': 'macOS 13.3+، Apple Silicon أو Intel', 'الواجهة': 'سطح مكتب، ويب', 'الأنسب لـ': 'دردشة مع المستندات' },
          { 'التطبيق': '[Open WebUI](https://openwebui.com)', 'التكلفة / الترخيص': 'مجاني (BSD معدّل)', 'متطلبات Mac': 'أي Mac عبر المتصفح', 'الواجهة': 'المتصفح (Docker/pip)', 'الأنسب لـ': 'واجهة دردشة في المتصفح' },
          { 'التطبيق': '[oMLX](https://omlx.ai)', 'التكلفة / الترخيص': 'مجاني (Apache-2.0)', 'متطلبات Mac': 'Apple Silicon، macOS 15+', 'الواجهة': 'تطبيق Mac، خادم', 'الأنسب لـ': 'استدلال MLX' },
          { 'التطبيق': '[Chatbox](https://chatboxai.app)', 'التكلفة / الترخيص': 'مجاني (GPL-3.0)', 'متطلبات Mac': 'macOS 11+، Apple Silicon أو Intel', 'الواجهة': 'سطح مكتب، ويب', 'الأنسب لـ': 'عميل خفيف' },
          { 'التطبيق': '[Loci](https://askloci.ai)', 'التكلفة / الترخيص': 'مجاني (ترخيص مملوك)', 'متطلبات Mac': 'macOS 26.2+', 'الواجهة': 'تطبيق مكتبي، MCP/API', 'الأنسب لـ': 'مساعد دون اتصال' },
        ],
        note:
          'متطلبات Mac مأخوذة من وثائق كل مشروع. وحيث لا ينشر المشروع متطلباً، يذكر الجدول ذلك بدل التخمين.',
      },
      lmstudio: {
        id: 'lmstudio',
        title: 'LM Studio: أسهل تطبيق رسومي',
        content:
          '**LM Studio هو الخيار لتشغيل نموذج على Mac عبر نافذة تطبيق عادية.** يضم متصفحاً للنماذج وواجهة دردشة ووضع خادم محلي. المراجعة الكاملة: [مراجعة LM Studio](/ar/power-local-llm/lm-studio-review).',
        items: [
          '**ما هو:** تطبيق رسومي مجاني للنماذج المحلية؛ ويصف موقع LM Studio بيئة التشغيل بأنها تعتمد على MLX وllama.cpp. وهو مغلق المصدر ومجاني للاستخدام الشخصي والتجاري.',
          '**أحدث إصدار:** 0.4.32، 19 ديسمبر 2026 ([المصدر](https://lmstudio.ai/changelog/lmstudio)).',
          '**متطلبات Mac:** أي جهاز Mac بشريحة Apple Silicon (تذكر الوثائق M1 إلى M4) وmacOS 14 أو أحدث، بحسب صفحة متطلبات النظام في LM Studio. أجهزة Intel غير مدعومة.',
          '**الأنسب لـ:** المبتدئين الذين يريدون التصفح والتنزيل والدردشة بلا طرفية.',
        ],
      },
      ollama: {
        id: 'ollama',
        title: 'Ollama: سطر الأوامر وAPI وتطبيق سطح المكتب',
        content:
          '**Ollama هو خيار مستخدمي الطرفية ولكل ما يحتاج إلى API محلية للنماذج.** يعمل خدمةً في الخلفية مع سطر أوامر وAPI عبر HTTP وتطبيق سطح مكتب. المراجعة الكاملة: [مراجعة Ollama](/ar/power-local-llm/ollama-review). دليل الإعداد: [Ollama على Mac](/ar/local-llms/ollama-on-mac-apple-silicon-setup-2026).',
        items: [
          '**ما هو:** بيئة تشغيل بترخيص MIT. يُثبَّت بتركيب صورة القرص أو عبر Homebrew (`brew install ollama`؛ والصيغة موجودة في Homebrew).',
          '**أحدث إصدار:** v0.40.26، 24 ديسمبر 2026 ([المصدر](https://github.com/ollama/ollama/releases)).',
          '**متطلبات Mac:** macOS Sonoma (14) أو أحدث؛ تحصل شرائح Apple السلسلة M على دعم المعالج المركزي والـ GPU، وتعمل أجهزة Intel بالمعالج المركزي فقط (وثائق Ollama لنظام macOS).',
          '**المحرك:** تذكر ملاحظات إصدار Ollama v0.40.0 (25 سبتمبر 2026) أنه على أجهزة Apple Silicon تعمل معماريات النماذج التي يدعمها MLX تلقائياً على MLX ([ملاحظات الإصدار](https://github.com/ollama/ollama/releases/tag/v0.40.0)).',
          '**طول السياق:** تحدد وثائق Ollama طول السياق الافتراضي بحسب ذاكرة VRAM المتاحة، وهو 4k رمز تحت 24 GiB؛ راجع [وثائق طول السياق](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx) إذا قُطعت المطالبات الطويلة.',
          '**النماذج السحابية:** يمكن لـ Ollama تشغيل نماذج سحابية أيضاً. لإبقاء كل شيء على جهاز Mac، أوقف الميزات السحابية عبر `OLLAMA_NO_CLOUD=1` أو `disable_ollama_cloud` في `~/.ollama/server.json` ([الأسئلة الشائعة لـ Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).',
          '**الأنسب لـ:** المطورين والنصوص البرمجية، وكخلفية لـ Open WebUI وتطبيقات الدردشة الأخرى.',
        ],
      },
      jan: {
        id: 'jan',
        title: 'Jan: تطبيق دردشة مفتوح المصدر',
        content:
          '**Jan تطبيق دردشة مجاني مفتوح المصدر لسطح المكتب يشغّل النماذج محلياً.** يُستخدم مثل مساعد دردشة وينزّل النماذج نيابةً عنك. المراجعة الكاملة: [مراجعة Jan](/ar/power-local-llm/jan-review).',
        items: [
          '**ما هو:** تطبيق سطح مكتب مفتوح المصدر (ترخيص معدّل من Apache 2.0) مع تنزيل موحّد لنظام macOS.',
          '**أحدث إصدار:** v0.8.8، 28 أكتوبر 2026 ([المصدر](https://github.com/janhq/jan/releases)).',
          '**متطلبات Mac:** يذكر README نظام macOS 13.6 أو أحدث، مع نحو 8 GB من RAM لنماذج 3B و16 GB لنماذج 7B. هذه الأرقام هي إجمالي ذاكرة جهاز Mac بما فيها macOS: نموذج 3B يعمل على Mac بذاكرة 8–16 GB، ونموذج 7B يحتاج إلى 16 GB.',
          '**الأنسب لـ:** من يريد بديلاً مفتوح المصدر لمساعد دردشة مستضاف.',
        ],
      },
      msty: {
        id: 'msty',
        title: 'Msty: دردشة بعدة نماذج',
        content:
          '**Msty تطبيق دردشة يتحدث مع النماذج المحلية والمزوّدين السحابيين في النافذة نفسها.** وله فئة مجانية وتراخيص مدفوعة. المراجعة الكاملة: [مراجعة Msty](/ar/power-local-llm/msty-review).',
        items: [
          '**ما هو:** عميل دردشة لسطح المكتب من CloudStack, LLC؛ وسجل التغييرات منشور على [msty.ai](https://msty.ai). وهو مجاني جزئياً.',
          '**أحدث إصدار:** Msty Studio 3.0.3، 25 ديسمبر 2026 ([المصدر](https://msty.ai/changelog)).',
          '**متطلبات Mac:** يقدّم [دليل التثبيت](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade) نسخة لـ Apple Silicon وأخرى لأجهزة Intel، ولا يذكر حداً أدنى لإصدار macOS.',
          '**التكلفة:** الخطة المجانية للاستخدام الشخصي غير التجاري ([الأسعار](https://msty.ai/pricing))؛ وتذكر [شروط الاستخدام](https://msty.ai/terms/) أن أنشطة العمل التي تدرّ دخلاً تتطلب ترخيصاً مدفوعاً.',
          '**الأنسب لـ:** من يريد واجهة واحدة لعدة مزوّدين ونماذج.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM: دردشة مع مستنداتك',
        content:
          '**AnythingLLM هو الخيار حين تريد طرح أسئلة عن ملفاتك.** يضم مخزن متجهات ودردشة مستندات. المراجعة الكاملة: [مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review).',
        items: [
          '**ما هو:** تطبيق بترخيص MIT له نسخة سطح مكتب ونسخة Docker؛ ويمكنه استخدام نماذج محلية أو مزوّدين سحابيين.',
          '**أحدث إصدار:** v1.21.0، 11 ديسمبر 2026 ([المصدر](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          '**متطلبات Mac:** يتطلب إصدار سطح المكتب v1.21.0 وما بعده macOS 13.3 أو أحدث، مع مثبّتات منفصلة لـ Apple Silicon ولأجهزة Intel (صفحة التثبيت الرسمية لنظام macOS).',
          '**الأنسب لـ:** الأسئلة والأجوبة الخاصة عن المستندات على حاسوب محمول.',
        ],
      },
      openwebui: {
        id: 'openwebui',
        title: 'Open WebUI: واجهة دردشة في المتصفح',
        content:
          '**يوفّر Open WebUI واجهة ويب على نمط ChatGPT للنماذج المحلية، ونسخة خادم الويب لا تشغّل النماذج بنفسها.** استخدمه مع Ollama، أو استخدم Open WebUI Desktop بمحرّك llama.cpp الاختياري.',
        items: [
          '**ما هو:** تطبيق ويب مستضاف ذاتياً يُثبَّت عبر Docker أو pip. منذ الإصدار v0.6.6 يستخدم ترخيص BSD-3-Clause معدّلاً مع بند علامة تجارية يقول المشروع إنه غير معتمد من OSI ([صفحة الترخيص](https://docs.openwebui.com/license))؛ ويبقى تشغيله مجانياً.',
          '**أحدث إصدار:** v0.14.3، 18 ديسمبر 2026 ([المصدر](https://github.com/open-webui/open-webui/releases)).',
          '**متطلبات Mac:** لا شيء سوى Docker أو Python؛ يستطيع أي Mac فيه متصفح فتحه، وتعمل النماذج في الخلفية التي تتصل بها. وينشر المشروع أيضاً [Open WebUI Desktop](https://github.com/open-webui/desktop) (macOS 12 أو أحدث، Apple Silicon وIntel) الذي يثبّت Open WebUI ويشغّله لك. كما يوفّر Desktop محرّك llama.cpp مدمجاً اختيارياً ([سجل التغييرات](https://github.com/open-webui/desktop/blob/main/CHANGELOG.md)).',
          '**الأنسب لـ:** واجهة متصفح لمستخدم واحد أو عدة مستخدمين فوق Ollama.',
        ],
      },
      omlx: {
        id: 'omlx',
        title: 'oMLX: خادم استدلال MLX لـ Apple Silicon',
        content:
          '**oMLX لمن يريد إطار MLX من Apple خلف خادم محلي وتطبيق Mac.** المراجعة الكاملة: [مراجعة oMLX](/ar/power-local-llm/omlx-review). الخلفية: [MLX وOllama وllama.cpp على Mac](/ar/local-llms/mlx-vs-ollama-vs-llama-cpp-mac).',
        items: [
          '**ما هو:** خادم استدلال مبني على MLX بترخيص Apache-2.0 مع تطبيق macOS يثبّت اختصاراً صغيراً لسطر الأوامر.',
          '**أحدث إصدار:** v0.8.9، 23 ديسمبر 2026 ([المصدر](https://github.com/jundot/omlx/releases)).',
          '**متطلبات Mac:** Apple Silicon (M1 إلى M5) وmacOS 15.0 أو أحدث (README المشروع).',
          '**الأنسب لـ:** الاستدلال الأصلي على Apple ووكلاء البرمجة المحليين.',
        ],
      },
      chatbox: {
        id: 'chatbox',
        title: 'Chatbox: عميل خفيف',
        content:
          '**Chatbox عميل دردشة صغير متعدد المنصات للنماذج المحلية والسحابية.** المراجعة الكاملة: [مراجعة Chatbox](/ar/local-llms/chatbox-review).',
        items: [
          '**ما هو:** عميل لسطح المكتب والويب؛ وتُنشر النسخة المجتمعية Community Edition مفتوحة المصدر بترخيص GPL-3.0. أضاف الإصدار 1.25.0 على سطح المكتب صفحة إعدادات للنماذج المحلية تكتشف نماذج Ollama وLM Studio.',
          '**أحدث إصدار:** v1.25.2، 25 ديسمبر 2026 ([المصدر](https://github.com/chatboxai/chatbox/releases)).',
          '**متطلبات Mac:** macOS 11 (Big Sur) أو أحدث على Apple Silicon أو Intel (README المشروع).',
          '**الخطط المدفوعة:** يبيع المطوّر أيضاً خطط Chatbox AI المستضافة (Free وLite وPro وPro+ في [صفحة الأسعار](https://chatboxai.app/en/pricing)). لا تذكر الصفحة ما إذا كانت النماذج المحلية أو مفاتيح API الخاصة بك تحتاج إلى خطة؛ وتقول [الصفحة الرئيسية](https://chatboxai.app) للمطوّر إنه يمكنك استخدام مفتاح API الخاص بك أو الاشتراك في Chatbox AI للنماذج المستضافة، والبدء مجاناً، لكنها لا تذكر النماذج المحلية. والنسخة المجتمعية Community Edition بترخيص GPL-3.0 مفتوحة المصدر.',
          '**الأنسب لـ:** عميل خفيف يتصل بخادم Ollama أو LM Studio.',
        ],
      },
      loci: {
        id: 'loci',
        title: 'Loci: مساعد يعمل دون اتصال مع واجهة وكلاء على Mac',
        content:
          '**Loci مساعد ذكاء اصطناعي مجاني يعمل دون اتصال على iPhone وAndroid وMac وWindows، ويمكن لتطبيقه على Mac أن يتيح النماذج المحلية لوكلاء البرمجة أيضاً.** المراجعة الكاملة: [مراجعة Loci](/ar/power-local-llm/loci-ai-review-offline-local-ai).',
        items: [
          '**ما هو:** تطبيق من Loci AI, Inc. يشغّل النماذج على الجهاز وهو مجاني بحسب المطوّر؛ وتمنح [شروط الاستخدام](https://askloci.ai/terms) ترخيصاً شخصياً محدوداً ولا تسمح بالنسخ أو التعديل أو الهندسة العكسية. وبحسب المطوّر، تستمر المحادثة المكتوبة دون اتصال بعد تنزيل نموذج؛ أما تنزيل النماذج والبحث الاختياري على الويب فيحتاجان إلى اتصال. على Mac ينزّل نماذج مفتوحة (يذكر الموقع Gemma وQwen وLlama وPhi)، أما نموذج النظام من Apple فغير مؤكد. ويتوفر في Mac App Store وكتنزيل مباشر من [askloci.ai](https://askloci.ai).',
          '**أحدث إصدار:** Mac App Store v2.1.9، 25 نوفمبر 2026 ([صفحة Mac في المتجر](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318))؛ تنزيل مباشر v2.3.6 (Homebrew cask حُدّث في 24 ديسمبر 2026، [المصدر](https://github.com/askloci/homebrew-tap/blob/main/Casks/loci.rb))؛ iOS v1.3.45، 25 نوفمبر 2026 ([صفحة iOS في المتجر](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)).',
          '**متطلبات Mac:** macOS 26.2 أو أحدث (صفحة Mac App Store). وبحسب [صفحة وكلاء Loci](https://askloci.ai/agents) تتطلب واجهة وكلاء البرمجة Apple silicon وذاكرة 8 GB، وهي متاحة في التنزيل المباشر فقط لا في نسخة App Store. وتذكر [صفحة Mac لدى Loci](https://askloci.ai/local-llm-mac/) أن التنزيل المباشر يتطلب Apple silicon ولا يدعم أجهزة Intel، بينما تذكر صفحة الوكلاء نسخة App Store لأجهزة Intel دون واجهة برمجة الوكلاء؛ وصفحات المطوّر متعارضة بشأن دعم Intel.',
          '**بحسب المطوّر ولم يُختبر:** أخبر Michael Waldman، المؤسس والرئيس التنفيذي لشركة Loci AI, Inc.، PromptQuorum بأن لدى Loci محرك استدلال خاصاً (أسرع بما يصل إلى 7 أضعاف من llama.cpp في بعض النماذج) وإطار عمل للوكلاء واتصالات بتطبيقات المراسلة. وتذكر [صفحة المراسلة](https://askloci.ai/chat/) الخاصة بـ Loci (قُرئت في 26 ديسمبر 2026) أن Loci سيصل قريباً إلى iMessage وDiscord وSlack وTelegram وWhatsApp وغيرها، وتعرض قائمة انتظار؛ لذا فاتصالات المراسلة غير مؤكدة. لم يختبر PromptQuorum هذه الادعاءات ولم يقِس السرعة على Mac.',
          '**الأنسب لـ:** مساعد بسيط يعمل دون اتصال ويعمل أيضاً على الهاتف، ومستخدمي Mac الذين يريدون تجربة جعل وكيل برمجة يستخدم نموذجاً محلياً.',
        ],
      },
      newerApps: {
        id: 'newer-apps',
        title: 'تطبيقات أحدث لشرائح Apple Silicon: Osaurus وMLX Studio وNativ وEkorbia',
        content:
          '**أربعة تطبيقات أحدث تشغّل النماذج على أجهزة Mac بشرائح Apple Silicon: Osaurus وMLX Studio وNativ وEkorbia.** لكل منها مراجعة من PromptQuorum: [مراجعة Osaurus](/ar/power-local-llm/osaurus-ai-review)، [مراجعة MLX Studio](/ar/power-local-llm/mlx-studio-review)، [مراجعة Nativ](/ar/power-local-llm/nativ-review)، [مراجعة Ekorbia](/ar/power-local-llm/ekorbia-review). المعلومات أدناه من موقع كل مطوّر أو مستودعه؛ ولم تختبر PromptQuorum هذه التطبيقات.',
        columns: ['التطبيق', 'التكلفة / الترخيص', 'متطلبات Mac', 'الواجهة', 'الأنسب لـ'],
        rows: [
          { 'التطبيق': '[Osaurus](https://osaurus.ai)', 'التكلفة / الترخيص': 'مجاني (MIT)', 'متطلبات Mac': 'Apple Silicon، macOS 15.5+', 'الواجهة': 'تطبيق Mac', 'الأنسب لـ': 'نماذج MLX محلية وسحابة اختيارية' },
          { 'التطبيق': '[MLX Studio](https://mlx.studio)', 'التكلفة / الترخيص': 'مجاني (المحرّك: Apache-2.0)', 'متطلبات Mac': 'Apple Silicon (M1–M5)، macOS 14.5+', 'الواجهة': 'تطبيق Mac مع API محلية', 'الأنسب لـ': 'نماذج MLX مع API محلية' },
          { 'التطبيق': '[Nativ](https://runnativ.ai)', 'التكلفة / الترخيص': 'مجاني (MIT)', 'متطلبات Mac': 'Apple Silicon، macOS 26+', 'الواجهة': 'تطبيق Mac', 'الأنسب لـ': 'دردشة دون اتصال بنماذج MLX محلية' },
          { 'التطبيق': '[Ekorbia](https://ekorbia.com)', 'التكلفة / الترخيص': 'مجاني (MIT)', 'متطلبات Mac': 'Apple Silicon، macOS 12+', 'الواجهة': 'تطبيق سطح مكتب', 'الأنسب لـ': 'نماذج صغيرة على Mac بذاكرة 8 GB' },
        ],
        note:
          'أحدث إصدارات GitHub، قُرئت في 26 ديسمبر 2026: Osaurus 1.0.25 (22 ديسمبر 2026)، وMLX Studio v1.6.105 (25 ديسمبر 2026)، وNativ v1.1.0 (16 ديسمبر 2026)، وEkorbia v0.9.0 (5 ديسمبر 2026). متطلبات Mac مأخوذة من README أو موقع كل مطوّر. وتسمية Apache-2.0 في MLX Studio هي ترخيص محرّكه مفتوح المصدر vMLX، بحسب [مستودع vMLX](https://github.com/jjang-ai/vmlx).',
      },
      memory: {
        id: 'memory',
        title: 'كم ذاكرة يحتاج جهاز Mac؟',
        content:
          '**الذاكرة الموحّدة هي الحد، أياً كان التطبيق الذي تختاره.** التطبيق يغيّر الواجهة، لا الذاكرة التي يحتاجها النموذج.',
        items: [
          'يعطي README الخاص بـ Jan نقطة بداية: نحو 8 GB من RAM لنماذج 3B، و16 GB لنماذج 7B، و32 GB لنماذج 13B. هذه الأرقام هي إجمالي ذاكرة جهاز Mac بما فيها macOS: نموذج 3B يعمل على Mac بذاكرة 8–16 GB، ونموذج 7B يحتاج إلى 16 GB.',
          'توصي صفحة متطلبات النظام في LM Studio بذاكرة RAM بحجم 16 GB أو أكثر على جهاز Mac، وتذكر أن جهاز Mac بذاكرة 8 GB قد يعمل مع النماذج الأصغر.',
          'النماذج المكمّمة الأكبر تحتاج إلى ذاكرة أكثر؛ راجع بطاقة النموذج قبل التنزيل واترك ذاكرة لنظام macOS.',
          'صيغة النموذج مهمة أيضاً: على Apple Silicon يشغّل LM Studio نماذج GGUF (llama.cpp) ونماذج MLX، فتحقّق من الصيغة المتاحة للتنزيل.',
          '**معرفة ما يشغل الذاكرة الآن:** يعرض `ollama ps` نماذج Ollama المحمّلة، ويقول مطوّر [LLM Radar](/ar/power-local-llm/llm-radar-review)، وهو مراقب في شريط القوائم لم نجرّبه عمليًا، إنه يعرض النماذج المحمّلة في عدة تطبيقات.',
          'لاختيار العتاد بحسب طراز Mac، راجع [أفضل Mac للذكاء الاصطناعي المحلي](/ar/power-local-llm/best-mac-for-local-ai-2026) و[أفضل نماذج Ollama لـ Apple Silicon](/ar/local-llms/best-models-apple-silicon).',
        ],
      },
      macAppsByJob: {
        id: 'mac-apps-by-job',
        title: 'تطبيقات Mac حسب المهمة',
        content:
          '**لمهمة محددة، افتح قائمة Mac الخاصة بها.** تغطي كل قائمة أدناه مهمة واحدة على Mac، من الإملاء والترجمة إلى وكلاء البرمجة وتوليد الصور.',
        items: [
          '[أفضل تطبيقات الدردشة المحلية مع المستندات على Mac: 8 اختيارات للاستفسار عن ملفاتك على جهاز Mac](/ar/power-local-llm/best-local-chat-with-documents-apps-for-mac)',
          '[أفضل أطر RAG المحلية لجهاز Mac: 8 خيارات للتثبيت والبناء عليها](/ar/power-local-llm/best-local-rag-frameworks-for-mac)',
          '[أفضل مساعدات الشيفرة بالذكاء الاصطناعي المحلي لنظام Mac: 8 خيارات لـ VS Code وJetBrains وZed وغيرها](/ar/power-local-llm/best-local-ai-code-assistants-for-mac)',
          '[أفضل وكلاء البرمجة المحليين في الطرفية لجهاز Mac: 8 خيارات لسطر الأوامر في macOS](/ar/power-local-llm/best-local-terminal-coding-agents-for-mac)',
          '[أفضل وكلاء الذكاء الاصطناعي المحليين لنظام Mac: 8 اختيارات للمهام متعددة الخطوات على جهازك](/ar/power-local-llm/best-local-ai-agents-for-mac)',
          '[أفضل وكلاء الذكاء الاصطناعي المحلي للتحكم في ماك: 8 خيارات ترى الشاشة وتنقر وتكتب في تطبيقات ماك](/ar/power-local-llm/best-local-computer-use-agents-for-mac)',
          '[أفضل المساعدين الشخصيين بالذكاء الاصطناعي المحلي على ماك: 8 خيارات لمعالجات Apple وتطبيقات آبل](/ar/power-local-llm/best-local-ai-personal-assistants-for-mac)',
          '[أفضل تطبيقات الملاحظات بالذكاء الاصطناعي المحلي لجهاز Mac: 8 خيارات للملاحظات والمخازن واليوميات](/ar/power-local-llm/best-local-ai-notes-apps-for-mac)',
          '[أفضل تطبيقات الكتابة بالذكاء الاصطناعي المحلي لجهاز Mac: 8 خيارات للإكمال التلقائي والبريد الإلكتروني](/ar/power-local-llm/best-local-ai-writing-apps-for-mac)',
          '[أفضل تطبيقات البحث بالذكاء الاصطناعي المحلي لـ Mac: 8 خيارات للعثور على الملفات والملاحظات والبريد](/ar/power-local-llm/best-local-ai-search-apps-for-mac)',
          '[أفضل أدوات سير العمل بالذكاء الاصطناعي المحلي لجهاز Mac: 8 خيارات لأتمتة المهام على جهازك](/ar/power-local-llm/best-local-ai-workflow-builders-for-mac)',
          '[أفضل تطبيقات محاضر الاجتماعات بالذكاء الاصطناعي المحلي على Mac: 8 اختيارات للمكالمات والملخصات](/ar/power-local-llm/best-local-ai-meeting-notes-apps-for-mac)',
          '[أفضل تطبيقات الإملاء دون إنترنت لجهاز Mac: 8 خيارات للكتابة بالصوت في أي تطبيق](/ar/power-local-llm/best-offline-dictation-apps-for-mac)',
          '[أفضل تطبيقات تحويل الكلام إلى نص على Mac دون اتصال: 8 خيارات للملفات والترجمات النصية والترجمة الفورية](/ar/power-local-llm/best-offline-speech-to-text-apps-for-mac)',
          '[أفضل محرك TTS محلي لأجهزة Mac (2026): ما الذي يستخدم Apple Silicon فعليًا](/ar/power-local-llm/best-local-tts-mac)',
          '[أفضل تطبيقات استنساخ الصوت المحلية لجهاز Mac: 8 خيارات لاستنساخ صوت على جهاز Mac الخاص بك](/ar/power-local-llm/best-local-voice-cloning-apps-for-mac)',
          '[أفضل تطبيقات الترجمة النصية والدبلجة لجهاز Mac: 8 خيارات لشرائح Apple silicon وIntel](/ar/power-local-llm/best-local-subtitle-dubbing-apps-for-mac)',
          '[أفضل تطبيقات الترجمة دون اتصال لجهاز Mac: 8 خيارات لأي تطبيق وSafari والكتب](/ar/power-local-llm/best-offline-translation-apps-for-mac)',
          '[أفضل تطبيقات OCR المحلية لنظام Mac: 8 خيارات للقطات الشاشة والمسح الضوئي وملفات PDF](/ar/power-local-llm/best-local-ocr-apps-for-mac)',
          '[أفضل تطبيقات توليد الصور بالذكاء الاصطناعي المحلي لجهاز Mac: 8 خيارات حسب الشريحة وإصدار macOS](/ar/power-local-llm/best-local-image-generation-apps-for-mac)',
          '[أفضل تطبيقات تحرير الصور وتكبيرها محليًا بالذكاء الاصطناعي لجهاز Mac: 8 اختيارات حسب الشريحة وإصدار macOS](/ar/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac)',
          '[أفضل تطبيقات مكتبة الصور المحلية بالذكاء الاصطناعي لنظام Mac: 8 خيارات للبحث في الصور وتنظيمها](/ar/power-local-llm/best-local-ai-photo-libraries-for-mac)',
          '[أفضل تطبيقات تحرير الفيديو بالذكاء الاصطناعي المحلي على Mac: 8 خيارات للترجمة المصاحبة والمقاطع ورفع الدقة](/ar/power-local-llm/best-local-ai-video-editing-apps-for-mac)',
          '[أفضل تطبيقات الموسيقى والصوت بالذكاء الاصطناعي المحلي لجهاز Mac: 8 خيارات للأغاني والمسارات والإضافات](/ar/power-local-llm/best-local-ai-music-audio-apps-for-mac)',
          '[أفضل محركات الاستدلال المحلية للنماذج اللغوية على ماك: 8 اختيارات لشرائح Apple Silicon](/ar/power-local-llm/best-local-inference-engines-for-mac)',
          '[أفضل خوادم MCP المحلية لنظام Mac: 8 خيارات للبريد والملاحظات والشيفرة وتطبيقات Mac](/ar/power-local-llm/best-local-mcp-servers-for-mac)',
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'جميع تطبيقات Mac في الدليل',
        content: 'يسرد هذا الجدول كل تطبيق Mac لديه مراجعة في PromptQuorum، مصنفًا حسب الفئة. يمتلئ الجدول تلقائيًا من الدليل، فتظهر التطبيقات التي تمت مراجعتها حديثًا دون تعديل يدوي. انقر على الاسم لفتح مراجعته.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة',
        items: [
          '**تثبيت LM Studio أو oMLX على جهاز Mac بمعالج Intel.** كلاهما يتطلب Apple Silicon. استخدم Ollama (بالمعالج المركزي فقط على Intel) أو AnythingLLM بدلاً منهما.',
          '**توقّع أن يشغّل خادم ويب Open WebUI النماذج.** هو مجرد واجهة؛ ثبّت Ollama أو خلفية أخرى أولاً، أو فعّل محرّك llama.cpp في Open WebUI Desktop.',
          '**افتراض أن كل تطبيق دردشة محلي بالكامل.** يمكن لـ Jan وMsty وChatbox وOpen WebUI وAnythingLLM أن تتصل أيضاً بمزوّدين سحابيين، ويوفّر Ollama نماذج سحابية اختيارية؛ راجع إعداد النموذج أو المزوّد قبل إرسال نص خاص.',
          '**تنزيل نموذج أكبر من ذاكرتك.** سيثبّته التطبيق، لكن الردود ستكون بطيئة أو تفشل. ابدأ بنموذج صغير وارتقِ تدريجياً.',
          '**تثبيت خمسة تطبيقات لكل منها مجلد نماذج منفصل.** قد يحتفظ كل تطبيق بنسخته من النموذج نفسه؛ اكتفِ بتطبيق أو اثنين لتوفير مساحة القرص.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (أحدث إصدار 0.4.32، 19 ديسمبر 2026؛ [ملاحظات الإصدار](https://lmstudio.ai/changelog/lmstudio)).',
          'Ollama — [ollama.com](https://ollama.com) (أحدث إصدار v0.40.26، 24 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (أحدث إصدار v0.8.8، 28 أكتوبر 2026؛ [ملاحظات الإصدار](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (أحدث إصدار Msty Studio 3.0.3، 25 ديسمبر 2026؛ [ملاحظات الإصدار](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (أحدث إصدار v1.21.0، 11 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (أحدث إصدار v0.14.3، 18 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/open-webui/open-webui/releases)؛ [صفحة الترخيص](https://docs.openwebui.com/license)).',
          'oMLX — [omlx.ai](https://omlx.ai) (أحدث إصدار v0.8.9، 23 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/jundot/omlx/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (أحدث إصدار v1.25.2، 25 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/chatboxai/chatbox/releases)).',
          'Loci — [askloci.ai](https://askloci.ai) (Mac App Store v2.1.9، 25 نوفمبر 2026، macOS 26.2+: [صفحة Mac في المتجر](https://apps.apple.com/us/app/private-local-ai-loci/id6768186318)؛ iOS v1.3.45، 25 نوفمبر 2026: [صفحة iOS في المتجر](https://apps.apple.com/us/app/loci-unlimited-private-ai/id6762100748)؛ واجهة وكلاء البرمجة: [صفحة الوكلاء](https://askloci.ai/agents)؛ دعم Intel: [صفحة Mac لدى Loci](https://askloci.ai/local-llm-mac/)؛ المراسلة: [صفحة المراسلة](https://askloci.ai/chat/)؛ الترخيص: [شروط الاستخدام](https://askloci.ai/terms)).',
          'متطلبات نظام LM Studio — [lmstudio.ai/docs/app/system-requirements](https://lmstudio.ai/docs/app/system-requirements) (Apple Silicon، macOS 14).',
          'وثائق Ollama لنظام macOS — [github.com/ollama/ollama](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) (macOS 14+، شريحة M أو x86 بالمعالج المركزي فقط) و[صيغة Homebrew](https://formulae.brew.sh/formula/ollama).',
          'README الخاص بـ Jan — [github.com/janhq/jan](https://github.com/janhq/jan) (macOS 13.6+، إرشادات RAM).',
          'README الخاص بـ oMLX — [github.com/jundot/omlx](https://github.com/jundot/omlx) (macOS 15+، Apple Silicon، Apache-2.0).',
          'تثبيت AnythingLLM على macOS — [docs.anythingllm.com](https://docs.anythingllm.com/installation-desktop/macos) (macOS 13.3+ لإصدار سطح المكتب v1.21.0 وما بعده؛ مثبّتات Apple Silicon وIntel).',
          'README الخاص بـ Chatbox — [github.com/chatboxai/chatbox](https://github.com/chatboxai/chatbox) (macOS 11+، Apple Silicon وIntel).',
          'الوصول عبر الشبكة — [الأسئلة الشائعة لـ Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)، [LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)، [README الخاص بـ PocketPal AI](https://github.com/a-ghorbani/PocketPal-AI).',
          'تطبيقات أحدث لشرائح Apple Silicon — Osaurus ([osaurus.ai](https://osaurus.ai); [الإصدارات](https://github.com/osaurus-ai/osaurus/releases)), MLX Studio ([mlx.studio](https://mlx.studio); [الإصدارات](https://github.com/jjang-ai/vmlx/releases)), Nativ ([runnativ.ai](https://runnativ.ai); [الإصدارات](https://github.com/Neywa-Labs/nativ/releases)), Ekorbia ([ekorbia.com](https://ekorbia.com); [الإصدارات](https://github.com/ekorbia/ekorbia-desktop/releases)); بيانات الإصدارات قُرئت في 26 ديسمبر 2026.',
          'محرك Ollama وإعداداته — [ملاحظات إصدار v0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0) (MLX على Apple Silicon), [وثائق طول السياق](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), [الأسئلة الشائعة](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) (إيقاف الميزات السحابية).',
          'صفحات الأسعار والتثبيت — [LM Studio: مجاني للعمل](https://lmstudio.ai/blog/free-for-work), [أسعار Msty](https://msty.ai/pricing), [شروط استخدام Msty](https://msty.ai/terms/), [دليل تثبيت Msty](https://docs.msty.ai/studio/v3/getting-started/install-and-upgrade), [أسعار Chatbox](https://chatboxai.app/en/pricing).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما أفضل تطبيق ذكاء اصطناعي محلي لنظام Mac؟',
            a: 'LM Studio هو أسهل تطبيق أول (مجاني، Apple Silicon، macOS 14+). وOllama مناسب لمستخدمي الطرفية والمطورين. وJan تطبيق دردشة مفتوح المصدر جيد. ويعتمد أفضل خيار على رغبتك في نافذة أو سطر أوامر أو واجهة متصفح.',
          },
          {
            q: 'ما أفضل بدائل LM Studio على Mac؟',
            a: 'Ollama (سطر الأوامر وAPI)، وJan (تطبيق دردشة مفتوح المصدر)، وMsty (دردشة بعدة نماذج)، وAnythingLLM (دردشة المستندات)، وChatbox (عميل خفيف). أما Open WebUI فهو واجهة متصفح تقترن بـ Ollama وليس بديلاً مباشراً.',
          },
          {
            q: 'هل يمكنني تثبيت Ollama عبر Homebrew؟',
            a: 'نعم. لدى Homebrew صيغة لـ ollama، لذا يعمل `brew install ollama`. ويمكنك أيضاً تركيب صورة القرص الرسمية وسحب Ollama إلى مجلد التطبيقات.',
          },
          {
            q: 'هل تعمل هذه التطبيقات على أجهزة Mac بمعالج Intel؟',
            a: 'بعضها نعم. يتطلب LM Studio وoMLX معالج Apple Silicon، وكذلك التطبيقات الأربعة الأحدث (Osaurus وMLX Studio وNativ وEkorbia). ويعمل Ollama على أجهزة Intel بوضع المعالج المركزي فقط، وينشر AnythingLLM مثبّتاً لـ Intel. وتذكر صفحة Mac لدى Loci أن التنزيل المباشر لا يدعم أجهزة Intel، بينما تذكر صفحة الوكلاء نسخة App Store لأجهزة Intel؛ فتحقق أولاً من صفحة Mac App Store. ويعمل Open WebUI في المتصفح، لكن الخلفية التي تتصل بها يجب أن تعمل في مكان ما.',
          },
          {
            q: 'هل هذه التطبيقات مجانية؟',
            a: 'LM Studio وOllama وJan وAnythingLLM وOpen WebUI وoMLX وChatbox مجانية للتنزيل؛ أما Msty ففيه فئة مجانية وخيارات مدفوعة. وتختلف التراخيص: Ollama وAnythingLLM بترخيص MIT، وoMLX بترخيص Apache-2.0، وChatbox Community Edition بترخيص GPL-3.0، أما LM Studio فمغلق المصدر، وMsty له شروط ترخيص خاصة به.',
          },
          {
            q: 'أي تطبيق أختار للدردشة مع مستنداتي؟',
            a: 'AnythingLLM مصمَّم لذلك: دردشة مستندات مع مخزن متجهات مدمج. ويدعم Open WebUI أيضاً دردشة المستندات عند ربطه بخلفية مثل Ollama.',
          },
          {
            q: 'هل أحتاج إلى Open WebUI إن كنت أستخدم Ollama أصلاً؟',
            a: 'لا. يعمل Ollama من الطرفية ومن تطبيق سطح المكتب الخاص به. ويضيف Open WebUI إلى Ollama واجهة متصفح وتعدد مستخدمين وميزات إضافية.',
          },
          {
            q: 'هل يعمل نموذج لغوي محلي على Mac دون اتصال بالإنترنت؟',
            a: 'نعم للنماذج التي نزّلتها. يمكن لـ LM Studio وOllama وJan وoMLX وAnythingLLM (محرّك مدمج) وOpen WebUI Desktop (محرّك llama.cpp اختياري) وMsty (محرّكات استدلال محلية، بحسب صفحة الأسعار) تشغيل النماذج على جهاز Mac. أما النماذج السحابية والمزوّدون السحابيون والبحث على الويب فتحتاج إلى اتصال بالإنترنت.',
          },
          {
            q: 'كم أحتاج من RAM؟',
            a: 'يعتمد على النموذج لا على التطبيق. يقترح README الخاص بـ Jan نحو 8 GB من RAM لنماذج 3B و16 GB لنماذج 7B. هذه الأرقام هي إجمالي ذاكرة جهاز Mac بما فيها macOS: نموذج 3B يعمل على Mac بذاكرة 8–16 GB، ونموذج 7B يحتاج إلى 16 GB. والنماذج الأكبر تحتاج إلى أكثر؛ راجع بطاقة كل نموذج.',
          },
          {
            q: 'هل يمكنني تشغيل Llama أو نماذج لغوية أخرى محلياً على MacBook Pro؟',
            a: 'نعم، إذا كان النموذج يتسع في الذاكرة الموحدة. يتطلب LM Studio معالج Apple Silicon ونظام macOS 14 أو أحدث؛ ويتطلب Ollama نظام macOS 14 أو أحدث ويعمل أيضاً على أجهزة Intel بالمعالج المركزي فقط. ابدأ بنموذج صغير.',
          },
          {
            q: 'ما بدائل Ollama على Mac؟',
            a: 'LM Studio إذا أردت تطبيقاً رسومياً، وJan إذا أردت تطبيق دردشة مفتوح المصدر، وoMLX إذا أردت خادم MLX على Apple Silicon مع macOS 15 أو أحدث. أما خادم ويب Open WebUI وحده فليس بديلاً لأنه يحتاج إلى خلفية تشغّل النماذج، بينما يستطيع Open WebUI Desktop تشغيل النماذج بمحرّك llama.cpp الاختياري.',
          },
          {
            q: 'ما التطبيق الخفيف لتشغيل النماذج اللغوية المحلية على Mac؟',
            a: 'إذا لم تحتج إلى نافذة دردشة فشغّل Ollama من الطرفية. أما Chatbox فهو عميل دردشة صغير يتصل بخادم Ollama أو LM Studio ولا يشغّل النماذج بنفسه. لم يقِس PromptQuorum استهلاك هذه التطبيقات للذاكرة.',
          },
          {
            q: 'هل يمكن لتطبيق على الهاتف استخدام النماذج الموجودة على Mac؟',
            a: 'يمكن لـ Ollama وLM Studio إتاحة واجهة API لأجهزة أخرى على الشبكة المحلية إذا فعّلت ذلك؛ وافتراضياً لا يستقبل Ollama الاتصالات إلا من الجهاز نفسه. ويذكر PocketPal AI خيار الخادم البعيد. لم يختبر PromptQuorum هذا الجمع. استخدمه على شبكة موثوقة فقط.',
          },
          {
            q: 'ما أفضل نموذج لغوي محلي لنظام Mac؟',
            a: 'يعتمد على الذاكرة لا على التطبيق. كنقطة بداية يذكر README الخاص بـ Jan نحو 8 GB من RAM للنماذج بحجم 3B و16 GB لنماذج 7B و32 GB لنماذج 13B. ثبّت LM Studio أو Ollama أولاً ثم اختر نموذجاً يناسب ذاكرتك؛ ويسرد دليل «أفضل نماذج Ollama لـ Apple Silicon» النماذج بحسب حجم الذاكرة.',
          },
          {
            q: 'ما أفضل طريقة لتشغيل نموذج لغوي محلي على Mac؟',
            a: 'لمعظم الناس هي LM Studio: ثبّت التطبيق ونزّل نموذجاً صغيراً من داخله وابدأ المحادثة. وإن كنت تفضّل الطرفية فثبّت Ollama بالأمر `brew install ollama` أو من صورة القرص، ثم شغّل نموذجاً بالأمر `ollama run` متبوعاً باسم النموذج. يحتاج LM Studio إلى Apple Silicon، بينما يعمل Ollama على أجهزة Intel أيضاً لكن بالمعالج المركزي فقط.',
          },
          {
            q: 'هل يستخدم Ollama إطار MLX على Mac؟',
            a: 'نعم على Apple Silicon للنماذج المدعومة. تذكر ملاحظات إصدار Ollama v0.40.0 (25 سبتمبر 2026) أن معماريات النماذج التي يدعمها MLX تعمل تلقائياً على MLX. لم تقس PromptQuorum فرق السرعة. وتشغّل أجهزة Mac بمعالج Intel برنامج Ollama بالمعالج المركزي فقط.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل Mac للذكاء الاصطناعي المحلي](/ar/power-local-llm/best-mac-for-local-ai-2026) — أي جهاز Mac تختار للنماذج المحلية.',
          '[Ollama على Mac: الإعداد على Apple Silicon](/ar/local-llms/ollama-on-mac-apple-silicon-setup-2026) — التثبيت وأول نموذج.',
          '[MLX وOllama وllama.cpp على Mac](/ar/local-llms/mlx-vs-ollama-vs-llama-cpp-mac) — مقارنة المحركات.',
          '[أفضل نماذج Ollama لـ Apple Silicon](/ar/local-llms/best-models-apple-silicon) — النماذج بحسب حجم الذاكرة.',
          '[LM Studio وJan وGPT4All](/ar/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — مقارنة تطبيقات سطح المكتب.',
          '[أفضل واجهات LLM المحلية](/ar/local-llms/best-local-llm-frontends) — واجهات الدردشة في المتصفح وسطح المكتب لـ Ollama.',
          '[أفضل تطبيقات LLM المحلية لجهاز iPhone](/ar/power-local-llm/best-local-llm-apps-iphone) — المقابل لجهاز iPhone.',
          '[دليل برامج LLM المحلية](/ar/directory) — كل تطبيقات LLM المحلية، قابلة للتصفية حسب Mac.',
        ],
      },
    },
  },
}
