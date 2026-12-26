// Power Local LLM — Local LLM App Alternatives (2026)
// Slug: local-llm-app-alternatives
// All 9 locale blocks authored (en, de, ja, fr, zh, es, ko, pt, ar). Generated from a shared fact sheet so versions,
// dates and requirements stay identical across locales; facts re-verified from primary sources on 2026-12-13.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-16',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Local LLM App Alternatives in 2026: Options to LM Studio, Ollama, Open WebUI and PocketPal AI',
    seoTitle: 'Local LLM App Alternatives 2026: 15 Apps Compared',
    intro:
      'If LM Studio, Ollama, Open WebUI or PocketPal AI does not fit, this guide lists the closest alternatives for each, with cost, license, platform and the latest release read from official sources. It covers 15 apps in four groups: desktop apps, runtimes, browser interfaces and phone apps.',
    metaDescription:
      'Alternatives to LM Studio, Ollama, Open WebUI and PocketPal AI: 15 local LLM apps compared by cost, license, platform and latest release date.',
    heroImage: '/images/local-llm-app-alternatives-hero-en.webp',
    twitterDescription:
      'Local LLM app alternatives 2026: LM Studio, Ollama, Open WebUI and PocketPal AI, each with the closest options, license, platform and release date.',
    audience:
      'Users who already know one local LLM app and want to compare it with alternatives before switching.',
    readTime: '10 min read',
    educationalLevel: 'Beginner',
    primaryTerm: 'local LLM app alternatives',
    targetKeywords: [
      'anythingllm alternatives',
      'omlx alternatives',
      'ollama alternative windows',
      'lm studio open source alternative',
      'lm studio alternatives',
      'ollama alternatives',
      'open webui alternatives',
      'pocketpal alternatives',
      'local llm app alternatives',
      'google ai edge gallery alternative',
      'lm studio alternatives mac',
      'local ai alternative',
    ],
    leadAnswerBlock:
      '**The closest alternative depends on what you want to change: Ollama or Jan if you are leaving LM Studio, LM Studio or oMLX if you are leaving Ollama, LibreChat or AnythingLLM if you are leaving Open WebUI, and Locally AI, Private LLM or Google AI Edge Gallery if you are leaving PocketPal AI.** All 15 apps below are compared using official sources.',
    quickAnswerTop: {
      en: {
        question: 'What are the best alternatives to LM Studio, Ollama, Open WebUI and PocketPal AI?',
        answer:
          'For LM Studio, the closest options are Ollama (command line and API), Jan (open-source chat app), Msty and AnythingLLM. For Ollama, try LM Studio (graphical app with a server mode), oMLX (Apple Silicon) or Jan. For Open WebUI, use LibreChat, LobeHub, AnythingLLM or Chatbox. For PocketPal AI on a phone, use Locally AI, Private LLM or Google AI Edge Gallery. MLC Chat has had no iPhone update since 27 Sep 2024.',
        bullets: [
          'LM Studio alternatives: Ollama, Jan, Msty, AnythingLLM.',
          'Ollama alternatives: LM Studio, oMLX, Jan.',
          'Open WebUI alternatives: LibreChat, LobeHub, AnythingLLM, Chatbox.',
          'PocketPal AI alternatives: Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat (stale).',
          'All 15 apps were updated within the last 3 months except MLC Chat (last update 27 Sep 2024).',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'How to Choose an Alternative', anchor: '#which-app' },
      { label: 'Comparison Table', anchor: '#comparison-table' },
      { label: 'LM Studio Alternatives', anchor: '#lmstudio-alternatives' },
      { label: 'Ollama Alternatives', anchor: '#ollama-alternatives' },
      { label: 'Open WebUI Alternatives', anchor: '#openwebui-alternatives' },
      { label: 'PocketPal AI Alternatives', anchor: '#pocketpal-alternatives' },
      { label: 'Engines, Servers and Other Options', anchor: '#other-tools' },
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
          '**⚠️ MLC Chat has had no iPhone update since 27 Sep 2024 (more than 3 months).** It may be unmaintained; check before relying on it.',
          '**LM Studio alternatives:** Ollama (command line, API, MIT), Jan (open-source chat app), Msty (free tier, closed source) and AnythingLLM (document chat, MIT).',
          '**Ollama alternatives:** LM Studio (graphical app with a server mode), oMLX (Apple Silicon only, macOS 15+) and Jan.',
          '**Open WebUI alternatives:** LibreChat (MIT), LobeHub (custom license), AnythingLLM and Chatbox (GPL-3.0 Community Edition).',
          '**PocketPal AI alternatives:** Locally AI (free, iOS 18.1+), Private LLM ($4.99 one-time, iOS 17.0+) and Google AI Edge Gallery (free, Android 12+ and iOS 17+).',
          '**Check the license before you switch.** Licenses range from MIT and Apache-2.0 to GPL-3.0, custom community licenses and closed source.',
          '**Several apps can also use cloud models.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat and LobeHub can connect to cloud providers; check the provider setting if privacy matters.',
          '**No speed benchmarks.** PromptQuorum did not measure these apps; the comparison uses facts from official sources.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Apps compared:** 15 — Ollama, Jan, Msty, AnythingLLM, Open WebUI, LM Studio, oMLX, LibreChat, LobeHub, Chatbox, Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat, PocketPal AI.',
          '**Source of facts:** GitHub releases, official changelogs and App Store listings.',
          '**Stale (over 3 months):** MLC Chat, last iPhone update 27 Sep 2024.',
          '**Release candidates:** oMLX v0.8.6rc1 (7 Dec 2026) is a release candidate; this page lists the stable v0.8.5.',
          '**Platforms:** desktop (Mac, Windows, Linux), browser, iPhone and Android; see the table.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'How to Choose an Alternative',
        content:
          '**Name the one thing you want to change, then pick from that app\'s list.** Want an open-source license: Jan, LibreChat or AnythingLLM. Want a graphical app: LM Studio or Jan. Want a command line or API: Ollama. Want a browser interface: LibreChat or LobeHub. Want a phone app: Locally AI, Private LLM or Google AI Edge Gallery.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Choose the alternative by the single thing you want to change: license, interface (window, terminal or browser), platform or price.',
          },
          {
            type: 'plain-terms',
            text: 'Most of these apps run the same models. They differ in how you use them, what they cost, which license they use and which devices they support.',
          },
        ],
        items: [
          '**After the app, pick the model.** Locul tested 14 models on 50 office tasks, 3 runs each. On email tasks where the person dictates or gives a rough answer, at least one laptop-size model finished 18 of 21, but on Excel tasks only 2 of 8. [Locul Office AI Benchmark](https://locul.ai/research/office-ai-benchmark/)',
          '**Local models are not frontier models.** In the same test, Claude Opus 5.5 finished 21 of 21 of those email tasks and 8 of 8 Excel tasks, and GPT-5.4 finished 17 of 21 and 7 of 8. Local apps run smaller open-weight models on your own device: prompts are processed locally, it works offline and there is no per-message fee. Online frontier models such as ChatGPT or Claude are far larger and handle multi-step work like spreadsheets better, but your data is sent to the provider. Choose local for privacy, offline use and cost; choose a frontier model when accuracy on complex tasks matters more.',
          '**Read the numbers with care.** They are Locul\'s own results, which we have not reproduced. Most of the laptop-size models in the test ran on cloud hosts; only Gemma 3 4B ran on a real laptop (an M1 Pro MacBook Pro with 16 GB), and it covered 16 email tasks only. Your hardware may give different results.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparison Table',
        content:
          '**The 15 apps (the four originals and their alternatives) compared on cost, platform and what they replace.** Latest releases are listed in each section.',
        columns: ['App', 'Cost / license', 'Platforms', 'Best known for'],
        rows: [
          { 'App': '[Ollama](https://ollama.com)', 'Cost / license': 'Free (MIT)', 'Platforms': 'Mac, Windows, Linux', 'Best known for': 'Command line and API' },
          { 'App': '[Jan](https://jan.ai)', 'Cost / license': 'Free (open source)', 'Platforms': 'Mac, Windows, Linux', 'Best known for': 'Open-source chat app' },
          { 'App': '[Msty](https://msty.ai)', 'Cost / license': 'Freemium (closed source)', 'Platforms': 'Mac, Windows, Linux', 'Best known for': 'Multi-model chat' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Cost / license': 'Free (MIT)', 'Platforms': 'Mac, Windows, Linux, web', 'Best known for': 'Chat with documents' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Cost / license': 'Free (custom BSD-based)', 'Platforms': 'Browser (Docker/pip)', 'Best known for': 'Browser chat UI' },
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Cost / license': 'Free (closed source)', 'Platforms': 'Mac (Apple Silicon), Windows, Linux', 'Best known for': 'Graphical desktop app' },
          { 'App': '[oMLX](https://omlx.ai)', 'Cost / license': 'Free (Apache-2.0)', 'Platforms': 'Mac (Apple Silicon)', 'Best known for': 'MLX inference server' },
          { 'App': '[LibreChat](https://www.librechat.ai)', 'Cost / license': 'Free (MIT)', 'Platforms': 'Browser (self-hosted)', 'Best known for': 'Multi-user chat UI' },
          { 'App': '[LobeHub](https://lobehub.com)', 'Cost / license': 'Free (custom license)', 'Platforms': 'See lobehub.com', 'Best known for': 'Chat framework' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Cost / license': 'Free (GPL-3.0)', 'Platforms': 'Desktop, web', 'Best known for': 'Lightweight client' },
          { 'App': '[Locally AI](https://lmstudio.ai/locally)', 'Cost / license': 'Free', 'Platforms': 'iPhone, iPad (iOS 18.1+)', 'Best known for': 'MLX on iPhone' },
          { 'App': '[Private LLM](https://privatellm.app)', 'Cost / license': '$4.99 one-time', 'Platforms': 'iPhone, iPad, Mac', 'Best known for': 'Siri and Shortcuts' },
          { 'App': '[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)', 'Cost / license': 'Free (Apache-2.0)', 'Platforms': 'Android 12+, iOS 17+, Mac', 'Best known for': 'Google\'s on-device app' },
          { 'App': '[MLC Chat](https://llm.mlc.ai)', 'Cost / license': 'Free (open source)', 'Platforms': 'iPhone, Android APK (stale)', 'Best known for': 'MLC LLM toolchain' },
          { 'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)', 'Cost / license': 'Free (MIT)', 'Platforms': 'iOS 15.1+, Android', 'Best known for': 'Free phone app' },
        ],
        note:
          'Platforms come from official project pages and store listings. Where a requirement is not published, the table says so.',
      },
      lmstudioAlt: {
        id: 'lmstudio-alternatives',
        title: 'LM Studio Alternatives',
        content:
          '**If LM Studio does not fit, Ollama is the closest alternative for developers and Jan for an open-source chat app.** LM Studio is closed source and, on Mac, needs Apple Silicon and macOS 14 or later. Mac readers can also see [Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac).',
        items: [
          '**Ollama** (v0.40.22, 5 Dec 2026): MIT-licensed runtime with a command line, HTTP API and desktop app; best when other tools need a local API. [Review](/power-local-llm/ollama-review)',
          '**Jan** (v0.8.8, 28 Oct 2026): Free open-source desktop chat app; its README lists macOS 13.6 or later. [Review](/power-local-llm/jan-review)',
          '**Msty** (Msty Studio 3.0.2, 8 Dec 2026): Closed-source chat client with a free tier; it can use local models and cloud providers. [Review](/power-local-llm/msty-review)',
          '**AnythingLLM** (v1.21.0, 11 Dec 2026): MIT-licensed app with built-in document chat and a bundled vector store. [Review](/power-local-llm/anythingllm-review)',
          '**GreenCube** (0.1.54, 11 Dec 2026): Paid Windows-only app (€19.99 once, closed source) that, per the maker, picks a model to fit the PC; pick it if you do not want to choose one. Not tested by PromptQuorum. [Review](/power-local-llm/greencube-review)',
        ],
      },
      ollamaAlt: {
        id: 'ollama-alternatives',
        title: 'Ollama Alternatives',
        content:
          '**If Ollama does not fit, LM Studio is the closest graphical alternative and oMLX the Apple-native one.** Ollama is MIT-licensed and runs from the command line.',
        items: [
          '**LM Studio** (0.4.31, 9 Dec 2026): Graphical app with a model browser and a local server mode; closed source, free for home and work use ([LM Studio announcement](https://lmstudio.ai/blog/free-for-work), 8 July 2025). [Review](/power-local-llm/lm-studio-review)',
          '**oMLX** (v0.8.5, 4 Dec 2026): Apache-2.0 MLX inference server with a Mac app; Apple Silicon only, macOS 15 or later. [Review](/power-local-llm/omlx-review)',
          '**Jan** (v0.8.8, 28 Oct 2026): Desktop chat app that runs models locally; pick it when you want a window instead of a terminal. [Review](/power-local-llm/jan-review)',
        ],
      },
      openwebuiAlt: {
        id: 'openwebui-alternatives',
        title: 'Open WebUI Alternatives',
        content:
          '**If Open WebUI does not fit, LibreChat is the closest browser-based alternative and AnythingLLM the one built for documents.** Open WebUI uses a modified BSD-3-Clause license with a branding clause. See also [Best Local LLM Frontends](/local-llms/best-local-llm-frontends).',
        items: [
          '**LibreChat** (v0.8.9, 17 Nov 2026): MIT-licensed self-hosted chat interface that connects to local backends such as Ollama. [Review](/power-local-llm/librechat-review)',
          '**LobeHub** (v2.3.12, 26 Dec 2026): Self-hostable chat app under the custom LobeHub Community License; read the license before commercial use. [Review](/local-llms/lobechat-review)',
          '**AnythingLLM** (v1.21.0, 11 Dec 2026): MIT-licensed; adds built-in document chat on desktop and web. [Review](/power-local-llm/anythingllm-review)',
          '**Chatbox** (v1.25.0, 11 Dec 2026): Lightweight cross-platform client; the Community Edition is GPL-3.0. [Review](/local-llms/chatbox-review)',
        ],
      },
      pocketpalAlt: {
        id: 'pocketpal-alternatives',
        title: 'PocketPal AI Alternatives',
        content:
          '**PocketPal AI (free, MIT) is an open-source phone app; switch to Locally AI for MLX, Private LLM for Siri and Shortcuts, or Google AI Edge Gallery for Google\'s on-device app.** PocketPal AI runs on iOS 15.1 or later and Android, and sells an optional one-time PocketPal Plus purchase in store builds. More in [Best Local LLM Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone).',
        items: [
          '**Locally AI** (1.67.0, 4 Nov 2026): Free, by the LM Studio team; needs iOS 18.1 or later and uses Apple MLX. [Review](/power-local-llm/locally-ai-review)',
          '**Private LLM** (1.9.18, 28 Oct 2026): $4.99 one-time on the US App Store (price as of 13 Dec 2026), iOS 17.0 or later; the developer states it works with Siri and Shortcuts. [Review](/power-local-llm/private-llm-review)',
          '**Google AI Edge Gallery** (1.0.24, 8 Dec 2026): Google\'s free open-source app (Apache-2.0) for Android 12+ and iOS 17+, with a macOS download; runs open-source models such as Gemma. [Review](/power-local-llm/google-ai-edge-gallery-review)',
          '**⚠️ Maintenance warning: no update since 27 Sep 2024 (more than 3 months). This app may be unmaintained; check before relying on it.**',
          '**MLC Chat** (1.6, 27 Sep 2024): Free; the iPhone app has had no update since 27 Sep 2024, so treat it as possibly unmaintained. [Review](/power-local-llm/mlc-chat-review)',
        ],
      },
      otherTools: {
        id: 'other-tools',
        title: 'Engines, Servers and Other Options',
        content:
          '**Some searches for an alternative are really about a different layer: the engine or the server, not the chat app.** These tools are not part of the 15-app table above.',
        items: [
          '**llama.cpp** (MIT): the inference engine behind many local tools; its `llama-server` offers an OpenAI-compatible API. Pick it for direct control. [Explainer](/power-local-llm/llama-cpp-explained)',
          '**KoboldCpp** (AGPL-3.0, v1.127.1, 21 Dec 2026): a single executable file for Windows, Linux and macOS with no installation. [Review](/power-local-llm/koboldcpp-review)',
          '**LocalAI** (MIT, v5.2.0, 5 Dec 2026): a self-hosted server with OpenAI- and Anthropic-compatible APIs; the project lists its Windows desktop installer as experimental. [Explainer](/power-local-llm/localai-explained)',
          '**vLLM** (Apache-2.0, v0.35.0, 8 Dec 2026): a high-throughput serving library for servers with many requests, not a desktop chat app. [Explainer](/power-local-llm/vllm-explained)',
          '**⚠️ GPT4All has had no repository update since 27 May 2025 (more than 6 months).** It is likely an inactive project; check before installing. MIT desktop app, latest release v3.10.0 (25 Feb 2025). [Review](/power-local-llm/gpt4all-review)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Switching only for features the current app already has.** Check the current app\'s changelog first; several of these apps ship updates weekly.',
          '**Ignoring the license.** MIT, Apache-2.0, GPL-3.0, custom community licenses and closed source carry different rights; read the license if you plan commercial use.',
          '**Assuming every app is fully local.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat and LobeHub can connect to cloud providers.',
          '**Installing a stale app.** MLC Chat on iPhone has had no update since 27 Sep 2024; prefer an app with a recent release.',
          '**Duplicating model downloads.** Each app can store its own copy of the same model; remove models you no longer use.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Ollama — [ollama.com](https://ollama.com) (latest release v0.40.22, 5 Dec 2026; [release notes](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (latest release v0.8.8, 28 Oct 2026; [release notes](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (latest release Msty Studio 3.0.2, 8 Dec 2026; [release notes](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (latest release v1.21.0, 11 Dec 2026; [release notes](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (latest release v0.14.0, 7 Dec 2026; [release notes](https://github.com/open-webui/open-webui/releases)).',
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (latest release 0.4.31, 9 Dec 2026; [release notes](https://lmstudio.ai/changelog/lmstudio)).',
          'oMLX — [omlx.ai](https://omlx.ai) (latest release v0.8.5, 4 Dec 2026; [release notes](https://github.com/jundot/omlx/releases)).',
          'LibreChat — [librechat.ai](https://www.librechat.ai) (latest release v0.8.9, 17 Nov 2026; [release notes](https://github.com/danny-avila/LibreChat/releases)).',
          'LobeHub — [lobehub.com](https://lobehub.com) (latest release v2.3.12, 26 Dec 2026; [release notes](https://github.com/lobehub/lobehub/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (latest release v1.25.0, 11 Dec 2026; [release notes](https://github.com/chatboxai/chatbox/releases)).',
          'Locally AI — [lmstudio.ai/locally](https://lmstudio.ai/locally) (latest release 1.67.0, 4 Nov 2026; [release notes](https://apps.apple.com/us/app/locally-ai/id6741426692)).',
          'Private LLM — [privatellm.app](https://privatellm.app) (latest release 1.9.18, 28 Oct 2026; [release notes](https://apps.apple.com/app/apple-store/id6448106860)).',
          'Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (latest release 1.0.24, 8 Dec 2026; [release notes](https://github.com/google-ai-edge/gallery/releases)).',
          'MLC Chat — [llm.mlc.ai](https://llm.mlc.ai) (latest release 1.6, 27 Sep 2024; [release notes](https://apps.apple.com/us/app/mlc-chat/id6448482937)).',
          'PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (latest release v1.25.1, 2 Dec 2026; [release notes](https://github.com/a-ghorbani/pocketpal-ai/releases)).',
          'Open WebUI license — [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui/blob/main/LICENSE) (custom license with branding clause).',
          'LobeHub license — [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub/blob/main/LICENSE) (LobeHub Community License).',
          'PocketPal AI README — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (MIT, optional PocketPal Plus purchase in store builds).',
          'Google AI Edge Gallery README — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (Android 12+, iOS 17+, macOS download).',
          'llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) (MIT; llama-server with an OpenAI-compatible API).',
          'KoboldCpp — [github.com/LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp) (latest release v1.127.1, 21 Dec 2026; [release notes](https://github.com/LostRuins/koboldcpp/releases)).',
          'LocalAI — [github.com/mudler/LocalAI](https://github.com/mudler/LocalAI) (latest release v5.2.0, 5 Dec 2026; [release notes](https://github.com/mudler/LocalAI/releases)).',
          'vLLM — [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm) (latest release v0.35.0, 8 Dec 2026; [release notes](https://github.com/vllm-project/vllm/releases)).',
          'GPT4All — [github.com/nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all) (latest release v3.10.0, 25 Feb 2025; [release notes](https://github.com/nomic-ai/gpt4all/releases)).',
          'LM Studio system requirements — [lmstudio.ai](https://lmstudio.ai/docs/app/system-requirements).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What are the best LM Studio alternatives?',
            a: 'Ollama (command line and API), Jan (open-source chat app), Msty (free tier, closed source) and AnythingLLM (document chat). LM Studio itself is closed source and needs Apple Silicon on a Mac. The open-source options here are Jan, Ollama and AnythingLLM.',
          },
          {
            q: 'What are the best Ollama alternatives?',
            a: 'LM Studio (graphical app with a local server mode), oMLX (Apache-2.0, Apple Silicon only, macOS 15+) and Jan (desktop chat app).',
          },
          {
            q: 'What are the best Open WebUI alternatives?',
            a: 'LibreChat (MIT, self-hosted), LobeHub (custom license), AnythingLLM (document chat) and Chatbox (lightweight client).',
          },
          {
            q: 'What are the best PocketPal AI alternatives?',
            a: 'Locally AI (free, iOS 18.1+), Private LLM ($4.99 one-time, iOS 17.0+) and Google AI Edge Gallery (free, Android 12+ and iOS 17+). MLC Chat has had no iPhone update since 27 Sep 2024.',
          },
          {
            q: 'What is the best Google AI Edge Gallery alternative?',
            a: 'PocketPal AI (free, MIT, iOS and Android) is the closest free app; Locally AI is the iPhone option from the LM Studio team.',
          },
          {
            q: 'Which alternative is open source?',
            a: 'Jan, Ollama (MIT), AnythingLLM (MIT), LibreChat (MIT), oMLX (Apache-2.0), Google AI Edge Gallery (Apache-2.0), PocketPal AI (MIT) and the Chatbox Community Edition (GPL-3.0). LM Studio, Msty and Private LLM are closed source; Open WebUI and LobeHub use custom licenses.',
          },
          {
            q: 'Are there LM Studio alternatives for Mac?',
            a: 'Yes: Ollama, Jan, Msty, AnythingLLM and oMLX. For a full Mac comparison see [Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac).',
          },
          {
            q: 'Which alternatives work on a phone?',
            a: 'PocketPal AI, Locally AI, Private LLM and Google AI Edge Gallery. See [Best Local LLM Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone) and [Best Local LLM Apps for Android](/power-local-llm/best-local-llm-apps-android).',
          },
          {
            q: 'Can I switch without losing my models?',
            a: 'Often not directly: each app stores models in its own folder. Some apps use GGUF files you can re-download or copy; check the app\'s documentation before deleting anything.',
          },
          {
            q: 'What are the best AnythingLLM alternatives?',
            a: 'Open WebUI and LibreChat if you want a browser interface; Jan, LM Studio or Msty if you want a desktop chat window. Compare each app’s document features with what you use in AnythingLLM before you switch.',
          },
          {
            q: 'What are the best oMLX alternatives?',
            a: 'LM Studio is the closest graphical option and runs MLX models on Apple Silicon; Ollama suits command line and API use; llama.cpp gives direct control. oMLX itself needs Apple Silicon and macOS 15 or later.',
          },
          {
            q: 'Which Ollama alternative works on Windows?',
            a: 'LM Studio (x64 and ARM), Jan, KoboldCpp (single .exe file) and llama.cpp run on Windows. oMLX is for Apple Silicon Macs only.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac) — eight Mac apps compared.',
          '[Best Local LLM Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone) — phone apps in depth.',
          '[Best Local LLM Apps for Android](/power-local-llm/best-local-llm-apps-android) — Android equivalents.',
          '[Best Local LLM Frontends](/local-llms/best-local-llm-frontends) — browser and desktop chat interfaces for Ollama.',
          '[LM Studio vs Jan vs GPT4All](/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — desktop app comparison.',
          '[Local LLM Software Directory](/directory) — every local LLM app, filterable by platform and license.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-16',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Alternativen zu lokalen LLM-Apps 2026: Optionen zu LM Studio, Ollama, Open WebUI und PocketPal AI',
    seoTitle: 'LM Studio & Ollama Alternativen 2026: 15 lokale LLM-Apps',
    intro:
      'Wenn LM Studio, Ollama, Open WebUI oder PocketPal AI nicht passt, listet dieser Leitfaden die nächstliegenden Alternativen mit Kosten, Lizenz, Plattform und der jeweils aktuellen Version aus offiziellen Quellen. Er umfasst 15 Apps in vier Gruppen: Desktop-Apps, Runtimes, Browser-Oberflächen und Smartphone-Apps.',
    metaDescription:
      'Alternativen zu LM Studio, Ollama, Open WebUI und PocketPal AI: 15 lokale LLM-Apps im Vergleich nach Kosten, Lizenz, Plattform und aktuellem Release.',
    heroImage: '/images/local-llm-app-alternatives-hero-de.webp',
    twitterDescription:
      'Alternativen zu lokalen LLM-Apps 2026: LM Studio, Ollama, Open WebUI und PocketPal AI mit den nächsten Optionen, Lizenz, Plattform und Release-Datum.',
    audience:
      'Nutzer, die bereits eine lokale LLM-App kennen und sie vor einem Wechsel mit Alternativen vergleichen möchten.',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Beginner',
    primaryTerm: 'Alternativen zu lokalen LLM-Apps',
    targetKeywords: [
      'ollama alternative',
      'lm studio alternative',
      'alternative zu ollama',
      'ollama alternative windows',
      'lm studio alternativen',
      'ollama alternativen',
      'open webui alternativen',
      'pocketpal alternativen',
      'lokale llm app alternativen',
      'google ai edge gallery alternative',
      'lm studio alternativen mac',
      'lokale ki alternative',
    ],
    leadAnswerBlock:
      '**Die nächstliegende Alternative hängt davon ab, was Sie ändern möchten: Ollama oder Jan, wenn Sie LM Studio verlassen, LM Studio oder oMLX, wenn Sie Ollama verlassen, LibreChat oder AnythingLLM, wenn Sie Open WebUI verlassen, und Locally AI, Private LLM oder Google AI Edge Gallery, wenn Sie PocketPal AI verlassen.** Alle 15 Apps werden anhand offizieller Quellen verglichen.',
    quickAnswerTop: {
      de: {
        question: 'Was sind die besten Alternativen zu LM Studio, Ollama, Open WebUI und PocketPal AI?',
        answer:
          'Für LM Studio kommen Ollama (Kommandozeile und API), Jan (Open-Source-Chat-App), Msty und AnythingLLM am nächsten. Für Ollama bieten sich LM Studio (grafische App mit Servermodus), oMLX (Apple Silicon) oder Jan an. Für Open WebUI eignen sich LibreChat, LobeHub, AnythingLLM oder Chatbox. Für PocketPal AI auf dem Smartphone passen Locally AI, Private LLM oder Google AI Edge Gallery. MLC Chat hat auf dem iPhone seit dem 27. Sept. 2024 kein Update erhalten.',
        bullets: [
          'Alternativen zu LM Studio: Ollama, Jan, Msty, AnythingLLM.',
          'Alternativen zu Ollama: LM Studio, oMLX, Jan.',
          'Alternativen zu Open WebUI: LibreChat, LobeHub, AnythingLLM, Chatbox.',
          'Alternativen zu PocketPal AI: Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat (veraltet).',
          'Alle 15 Apps wurden in den letzten 3 Monaten aktualisiert, außer MLC Chat (letztes Update 27. Sept. 2024).',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Wichtigste Erkenntnisse', anchor: '#key-takeaways' },
      { label: 'Kurzfakten', anchor: '#quick-facts' },
      { label: 'So wählen Sie eine Alternative', anchor: '#which-app' },
      { label: 'Vergleichstabelle', anchor: '#comparison-table' },
      { label: 'Alternativen zu LM Studio', anchor: '#lmstudio-alternatives' },
      { label: 'Alternativen zu Ollama', anchor: '#ollama-alternatives' },
      { label: 'Alternativen zu Open WebUI', anchor: '#openwebui-alternatives' },
      { label: 'Alternativen zu PocketPal AI', anchor: '#pocketpal-alternatives' },
      { label: 'Engines, Server und weitere Optionen', anchor: '#other-tools' },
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
          '**⚠️ MLC Chat hat auf dem iPhone seit dem 27. Sept. 2024 kein Update erhalten (mehr als 3 Monate).** Die App ist möglicherweise nicht mehr gepflegt; prüfen Sie das, bevor Sie sich darauf verlassen.',
          '**Alternativen zu LM Studio:** Ollama (Kommandozeile, API, MIT), Jan (Open-Source-Chat-App), Msty (kostenlose Stufe, Closed Source) und AnythingLLM (Dokumenten-Chat, MIT).',
          '**Alternativen zu Ollama:** LM Studio (grafische App mit Servermodus), oMLX (nur Apple Silicon, macOS 15+) und Jan.',
          '**Alternativen zu Open WebUI:** LibreChat (MIT), LobeHub (eigene Lizenz), AnythingLLM und Chatbox (Community Edition unter GPL-3.0).',
          '**Alternativen zu PocketPal AI:** Locally AI (kostenlos, iOS 18.1+), Private LLM (5,99 € einmalig, iOS 17.0+) und Google AI Edge Gallery (kostenlos, Android 12+ und iOS 17+).',
          '**Prüfen Sie die Lizenz vor dem Wechsel.** Die Lizenzen reichen von MIT und Apache-2.0 über GPL-3.0 und eigene Community-Lizenzen bis zu Closed Source.',
          '**Mehrere Apps können auch Cloud-Modelle nutzen.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat und LobeHub können sich mit Cloud-Anbietern verbinden; prüfen Sie die Anbieter-Einstellung, wenn Datenschutz wichtig ist.',
          '**Keine Geschwindigkeits-Benchmarks.** PromptQuorum hat diese Apps nicht gemessen; der Vergleich nutzt Fakten aus offiziellen Quellen.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Kurzfakten',
        items: [
          '**Verglichene Apps:** 15 — Ollama, Jan, Msty, AnythingLLM, Open WebUI, LM Studio, oMLX, LibreChat, LobeHub, Chatbox, Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat, PocketPal AI.',
          '**Quellen der Fakten:** GitHub-Releases, offizielle Changelogs und App-Store-Einträge.',
          '**Veraltet (über 3 Monate):** MLC Chat, letztes iPhone-Update 27. Sept. 2024.',
          '**Release Candidates:** oMLX v0.8.6rc1 (7 Dez. 2026) ist ein Release Candidate; diese Seite nennt die stabile v0.8.5.',
          '**Plattformen:** Desktop (Mac, Windows, Linux), Browser, iPhone und Android; siehe Tabelle.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'So wählen Sie eine Alternative',
        content:
          '**Benennen Sie das eine, was Sie ändern möchten, und wählen Sie dann aus der Liste dieser App.** Open-Source-Lizenz: Jan, LibreChat oder AnythingLLM. Grafische App: LM Studio oder Jan. Kommandozeile oder API: Ollama. Browser-Oberfläche: LibreChat oder LobeHub. Smartphone-App: Locally AI, Private LLM oder Google AI Edge Gallery.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Wählen Sie die Alternative nach dem einen Punkt, den Sie ändern möchten: Lizenz, Oberfläche (Fenster, Terminal oder Browser), Plattform oder Preis.',
          },
          {
            type: 'plain-terms',
            text: 'Die meisten dieser Apps führen dieselben Modelle aus. Sie unterscheiden sich darin, wie Sie sie bedienen, was sie kosten, welche Lizenz sie nutzen und welche Geräte sie unterstützen.',
          },
        ],
        items: [
          '**Nach der App folgt die Modellwahl.** Locul hat 14 Modelle an 50 Büroaufgaben getestet, jeweils mit 3 Durchläufen. Bei E-Mail-Aufgaben, bei denen die Person diktiert oder eine grobe Antwort vorgibt, hat mindestens ein Modell in Laptop-Größe 18 von 21 gelöst, bei Excel-Aufgaben nur 2 von 8. [Locul Office AI Benchmark](https://locul.ai/research/office-ai-benchmark/)',
          '**Lokale Modelle sind keine Frontier-Modelle.** Im selben Test lösten Claude Opus 5.5 alle 21 dieser E-Mail-Aufgaben und 8 von 8 Excel-Aufgaben, GPT-5.4 17 von 21 und 7 von 8. Lokale Apps führen kleinere Open-Weight-Modelle auf Ihrem eigenen Gerät aus: Ihre Eingaben werden lokal verarbeitet, es funktioniert offline und es fällt keine Gebühr pro Nachricht an. Online-Frontier-Modelle wie ChatGPT oder Claude sind weit größer und bewältigen mehrstufige Aufgaben wie Tabellenkalkulation besser, doch Ihre Daten werden an den Anbieter gesendet. Wählen Sie lokal für Datenschutz, Offline-Nutzung und Kosten; wählen Sie ein Frontier-Modell, wenn Genauigkeit bei komplexen Aufgaben wichtiger ist.',
          '**Lesen Sie die Zahlen mit Vorsicht.** Es sind Loculs eigene Ergebnisse, die wir nicht nachgeprüft haben. Die meisten Modelle in Laptop-Größe liefen im Test bei Cloud-Anbietern; nur Gemma 3 4B lief auf einem echten Laptop (MacBook Pro mit M1 Pro und 16 GB) und deckte nur 16 E-Mail-Aufgaben ab. Auf Ihrer Hardware können die Ergebnisse abweichen.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Vergleichstabelle',
        content:
          '**Die 15 Apps (die vier Originale und ihre Alternativen) im Vergleich nach Kosten, Plattform und Einsatzgebiet.** Die aktuellen Releases stehen in den einzelnen Abschnitten.',
        columns: ['App', 'Kosten / Lizenz', 'Plattformen', 'Bekannt für'],
        rows: [
          { 'App': '[Ollama](https://ollama.com)', 'Kosten / Lizenz': 'Kostenlos (MIT)', 'Plattformen': 'Mac, Windows, Linux', 'Bekannt für': 'Kommandozeile und API' },
          { 'App': '[Jan](https://jan.ai)', 'Kosten / Lizenz': 'Kostenlos (Open Source)', 'Plattformen': 'Mac, Windows, Linux', 'Bekannt für': 'Open-Source-Chat-App' },
          { 'App': '[Msty](https://msty.ai)', 'Kosten / Lizenz': 'Freemium (Closed Source)', 'Plattformen': 'Mac, Windows, Linux', 'Bekannt für': 'Chat mit mehreren Modellen' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Kosten / Lizenz': 'Kostenlos (MIT)', 'Plattformen': 'Mac, Windows, Linux, Web', 'Bekannt für': 'Chat mit Dokumenten' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Kosten / Lizenz': 'Kostenlos (BSD-basiert, angepasst)', 'Plattformen': 'Browser (Docker/pip)', 'Bekannt für': 'Chat-Oberfläche im Browser' },
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Kosten / Lizenz': 'Kostenlos (Closed Source)', 'Plattformen': 'Mac (Apple Silicon), Windows, Linux', 'Bekannt für': 'Grafische Desktop-App' },
          { 'App': '[oMLX](https://omlx.ai)', 'Kosten / Lizenz': 'Kostenlos (Apache-2.0)', 'Plattformen': 'Mac (Apple Silicon)', 'Bekannt für': 'MLX-Inferenzserver' },
          { 'App': '[LibreChat](https://www.librechat.ai)', 'Kosten / Lizenz': 'Kostenlos (MIT)', 'Plattformen': 'Browser (selbst gehostet)', 'Bekannt für': 'Chat-Oberfläche für Teams' },
          { 'App': '[LobeHub](https://lobehub.com)', 'Kosten / Lizenz': 'Kostenlos (eigene Lizenz)', 'Plattformen': 'Siehe lobehub.com', 'Bekannt für': 'Chat-Framework' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Kosten / Lizenz': 'Kostenlos (GPL-3.0)', 'Plattformen': 'Desktop, Web', 'Bekannt für': 'Schlanker Client' },
          { 'App': '[Locally AI](https://lmstudio.ai/locally)', 'Kosten / Lizenz': 'Kostenlos', 'Plattformen': 'iPhone, iPad (iOS 18.1+)', 'Bekannt für': 'MLX auf dem iPhone' },
          { 'App': '[Private LLM](https://privatellm.app)', 'Kosten / Lizenz': '5,99 € einmalig', 'Plattformen': 'iPhone, iPad, Mac', 'Bekannt für': 'Siri und Kurzbefehle' },
          { 'App': '[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)', 'Kosten / Lizenz': 'Kostenlos (Apache-2.0)', 'Plattformen': 'Android 12+, iOS 17+, Mac', 'Bekannt für': 'Googles On-Device-App' },
          { 'App': '[MLC Chat](https://llm.mlc.ai)', 'Kosten / Lizenz': 'Kostenlos (Open Source)', 'Plattformen': 'iPhone, Android-APK (veraltet)', 'Bekannt für': 'MLC-LLM-Toolchain' },
          { 'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)', 'Kosten / Lizenz': 'Kostenlos (MIT)', 'Plattformen': 'iOS 15.1+, Android', 'Bekannt für': 'Kostenlose Smartphone-App' },
        ],
        note:
          'Die Plattformen stammen von offiziellen Projektseiten und Store-Einträgen. Wo eine Voraussetzung nicht veröffentlicht ist, steht das in der Tabelle.',
      },
      lmstudioAlt: {
        id: 'lmstudio-alternatives',
        title: 'Alternativen zu LM Studio',
        content:
          '**Wenn LM Studio nicht passt, ist Ollama die nächste Alternative für Entwickler und Jan für eine Open-Source-Chat-App.** LM Studio ist Closed Source und braucht auf dem Mac Apple Silicon und macOS 14 oder neuer. Mac-Nutzer finden mehr unter [Beste lokale LLM-Apps für den Mac](/de/power-local-llm/best-local-llm-apps-mac).',
        items: [
          '**Ollama** (v0.40.22, 5 Dez. 2026): Runtime unter MIT-Lizenz mit Kommandozeile, HTTP-API und Desktop-App; am besten, wenn andere Tools eine lokale API brauchen. [Review](/de/power-local-llm/ollama-review)',
          '**Jan** (v0.8.8, 28 Okt. 2026): Kostenlose Open-Source-Desktop-Chat-App; laut README ab macOS 13.6. [Review](/de/power-local-llm/jan-review)',
          '**Msty** (Msty Studio 3.0.2, 8 Dez. 2026): Chat-Client als Closed Source mit kostenloser Stufe; nutzt lokale Modelle und Cloud-Anbieter. [Review](/de/power-local-llm/msty-review)',
          '**AnythingLLM** (v1.21.0, 11 Dez. 2026): MIT-lizenzierte App mit eingebautem Dokumenten-Chat und mitgeliefertem Vektorspeicher. [Review](/de/power-local-llm/anythingllm-review)',
          '**GreenCube** (0.1.54, 11. Dez. 2026): Kostenpflichtige App nur für Windows (einmalig 19,99 €, Closed Source), die laut Hersteller ein zum PC passendes Modell wählt; sinnvoll, wenn Sie nicht selbst wählen möchten. Von PromptQuorum nicht getestet. [Review](/power-local-llm/greencube-review)',
        ],
      },
      ollamaAlt: {
        id: 'ollama-alternatives',
        title: 'Alternativen zu Ollama',
        content:
          '**Wenn Ollama nicht passt, ist LM Studio die nächste grafische Alternative und oMLX die Apple-native.** Ollama steht unter MIT-Lizenz und läuft über die Kommandozeile.',
        items: [
          '**LM Studio** (0.4.31, 9 Dez. 2026): Grafische App mit Modellbrowser und lokalem Servermodus; Closed Source, für private und berufliche Nutzung kostenlos ([Ankündigung von LM Studio](https://lmstudio.ai/blog/free-for-work), 8. Juli 2025). [Review](/de/power-local-llm/lm-studio-review)',
          '**oMLX** (v0.8.5, 4 Dez. 2026): MLX-Inferenzserver unter Apache-2.0 mit Mac-App; nur Apple Silicon, macOS 15 oder neuer. [Review](/de/power-local-llm/omlx-review)',
          '**Jan** (v0.8.8, 28 Okt. 2026): Desktop-Chat-App, die Modelle lokal ausführt; sinnvoll, wenn Sie ein Fenster statt eines Terminals möchten. [Review](/de/power-local-llm/jan-review)',
        ],
      },
      openwebuiAlt: {
        id: 'openwebui-alternatives',
        title: 'Alternativen zu Open WebUI',
        content:
          '**Wenn Open WebUI nicht passt, ist LibreChat die nächste browserbasierte Alternative und AnythingLLM die für Dokumente gebaute.** Open WebUI nutzt eine angepasste BSD-3-Clause-Lizenz mit Branding-Klausel. Siehe auch [Beste lokale LLM-Frontends](/de/local-llms/best-local-llm-frontends).',
        items: [
          '**LibreChat** (v0.8.9, 17 Nov. 2026): MIT-lizenzierte, selbst gehostete Chat-Oberfläche, die sich mit lokalen Backends wie Ollama verbindet. [Review](/de/power-local-llm/librechat-review)',
          '**LobeHub** (v2.3.12, 26 Dez. 2026): Selbst hostbare Chat-App unter der eigenen LobeHub Community License; lesen Sie die Lizenz vor kommerzieller Nutzung. [Review](/de/local-llms/lobechat-review)',
          '**AnythingLLM** (v1.21.0, 11 Dez. 2026): MIT-lizenziert; ergänzt Dokumenten-Chat auf Desktop und im Web. [Review](/de/power-local-llm/anythingllm-review)',
          '**Chatbox** (v1.25.0, 11 Dez. 2026): Schlanker plattformübergreifender Client; die Community Edition steht unter GPL-3.0. [Review](/de/local-llms/chatbox-review)',
        ],
      },
      pocketpalAlt: {
        id: 'pocketpal-alternatives',
        title: 'Alternativen zu PocketPal AI',
        content:
          '**PocketPal AI (kostenlos, MIT) ist eine Open-Source-App fürs Smartphone; wechseln Sie zu Locally AI für MLX, Private LLM für Siri und Kurzbefehle oder Google AI Edge Gallery für Googles On-Device-App.** PocketPal AI läuft ab iOS 15.1 und auf Android und bietet in den Store-Versionen einen optionalen einmaligen Kauf von PocketPal Plus. Mehr unter [Beste lokale LLM-Apps für das iPhone](/de/power-local-llm/best-local-llm-apps-iphone).',
        items: [
          '**Locally AI** (1.67.0, 4 Nov. 2026): Kostenlos, vom LM-Studio-Team; braucht iOS 18.1 oder neuer und nutzt Apple MLX. [Review](/de/power-local-llm/locally-ai-review)',
          '**Private LLM** (1.9.18, 28 Okt. 2026): 5,99 € einmalig im deutschen App Store (Preis vom 13 Dez. 2026), iOS 17.0 oder neuer; laut Entwickler funktioniert es mit Siri und Kurzbefehlen. [Review](/de/power-local-llm/private-llm-review)',
          '**Google AI Edge Gallery** (1.0.24, 8 Dez. 2026): Googles kostenlose Open-Source-App (Apache-2.0) für Android 12+ und iOS 17+, mit macOS-Download; führt Open-Source-Modelle wie Gemma aus. [Review](/de/power-local-llm/google-ai-edge-gallery-review)',
          '**⚠️ Wartungswarnung: kein Update seit dem 27. Sept. 2024 (mehr als 3 Monate). Diese App ist möglicherweise nicht mehr gepflegt; prüfen Sie das, bevor Sie sich darauf verlassen.**',
          '**MLC Chat** (1.6, 27 Sept. 2024): Kostenlos; die iPhone-App hat seit dem 27. Sept. 2024 kein Update erhalten, daher möglicherweise nicht mehr gepflegt. [Review](/de/power-local-llm/mlc-chat-review)',
        ],
      },
      otherTools: {
        id: 'other-tools',
        title: 'Engines, Server und weitere Optionen',
        content:
          '**Hinter der Suche nach einer Alternative steckt manchmal eine andere Ebene: die Engine oder der Server, nicht die Chat-App.** Diese Tools gehören nicht zur Tabelle mit den 15 Apps.',
        items: [
          '**llama.cpp** (MIT): die Inferenz-Engine hinter vielen lokalen Tools; ihr `llama-server` bietet eine OpenAI-kompatible API. Die Wahl für direkte Kontrolle. [Erklärung](/de/power-local-llm/llama-cpp-explained)',
          '**KoboldCpp** (AGPL-3.0, v1.127.1, 21 Dez. 2026): eine einzige ausführbare Datei für Windows, Linux und macOS, ohne Installation. [Review](/de/power-local-llm/koboldcpp-review)',
          '**LocalAI** (MIT, v5.2.0, 5 Dez. 2026): selbst gehosteter Server mit OpenAI- und Anthropic-kompatiblen APIs; den Windows-Installer der Desktop-App führt das Projekt als experimentell. [Erklärung](/de/power-local-llm/localai-explained)',
          '**vLLM** (Apache-2.0, v0.35.0, 8 Dez. 2026): Serving-Bibliothek mit hohem Durchsatz für Server mit vielen Anfragen, keine Desktop-Chat-App. [Erklärung](/de/power-local-llm/vllm-explained)',
          '**⚠️ GPT4All hat seit dem 27. Mai 2025 kein Repository-Update erhalten (mehr als 6 Monate).** Das Projekt ist wahrscheinlich inaktiv; prüfen Sie das vor der Installation. Desktop-App unter MIT-Lizenz, letzte Version v3.10.0 (25. Feb. 2025). [Review](/de/power-local-llm/gpt4all-review)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**Nur wegen Funktionen wechseln, die die aktuelle App schon hat.** Prüfen Sie zuerst das Changelog der aktuellen App; mehrere dieser Apps erscheinen wöchentlich in neuen Versionen.',
          '**Die Lizenz ignorieren.** MIT, Apache-2.0, GPL-3.0, eigene Community-Lizenzen und Closed Source gewähren unterschiedliche Rechte; lesen Sie die Lizenz, wenn Sie kommerziell nutzen möchten.',
          '**Annehmen, dass jede App vollständig lokal arbeitet.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat und LobeHub können sich mit Cloud-Anbietern verbinden.',
          '**Eine veraltete App installieren.** MLC Chat auf dem iPhone hat seit dem 27. Sept. 2024 kein Update erhalten; bevorzugen Sie eine App mit aktuellem Release.',
          '**Modell-Downloads doppelt vorhalten.** Jede App kann eine eigene Kopie desselben Modells speichern; löschen Sie Modelle, die Sie nicht mehr nutzen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Ollama — [ollama.com](https://ollama.com) (aktuelle Version v0.40.22, 5 Dez. 2026; [Release Notes](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (aktuelle Version v0.8.8, 28 Okt. 2026; [Release Notes](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (aktuelle Version Msty Studio 3.0.2, 8 Dez. 2026; [Release Notes](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (aktuelle Version v1.21.0, 11 Dez. 2026; [Release Notes](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (aktuelle Version v0.14.0, 7 Dez. 2026; [Release Notes](https://github.com/open-webui/open-webui/releases)).',
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (aktuelle Version 0.4.31, 9 Dez. 2026; [Release Notes](https://lmstudio.ai/changelog/lmstudio)).',
          'oMLX — [omlx.ai](https://omlx.ai) (aktuelle Version v0.8.5, 4 Dez. 2026; [Release Notes](https://github.com/jundot/omlx/releases)).',
          'LibreChat — [librechat.ai](https://www.librechat.ai) (aktuelle Version v0.8.9, 17 Nov. 2026; [Release Notes](https://github.com/danny-avila/LibreChat/releases)).',
          'LobeHub — [lobehub.com](https://lobehub.com) (aktuelle Version v2.3.12, 26 Dez. 2026; [Release Notes](https://github.com/lobehub/lobehub/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (aktuelle Version v1.25.0, 11 Dez. 2026; [Release Notes](https://github.com/chatboxai/chatbox/releases)).',
          'Locally AI — [lmstudio.ai/locally](https://lmstudio.ai/locally) (aktuelle Version 1.67.0, 4 Nov. 2026; [Release Notes](https://apps.apple.com/us/app/locally-ai/id6741426692)).',
          'Private LLM — [privatellm.app](https://privatellm.app) (aktuelle Version 1.9.18, 28 Okt. 2026; [Release Notes](https://apps.apple.com/app/apple-store/id6448106860)).',
          'Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (aktuelle Version 1.0.24, 8 Dez. 2026; [Release Notes](https://github.com/google-ai-edge/gallery/releases)).',
          'MLC Chat — [llm.mlc.ai](https://llm.mlc.ai) (aktuelle Version 1.6, 27 Sept. 2024; [Release Notes](https://apps.apple.com/us/app/mlc-chat/id6448482937)).',
          'PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (aktuelle Version v1.25.1, 2 Dez. 2026; [Release Notes](https://github.com/a-ghorbani/pocketpal-ai/releases)).',
          'Open-WebUI-Lizenz — [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui/blob/main/LICENSE) (eigene Lizenz mit Branding-Klausel).',
          'LobeHub-Lizenz — [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub/blob/main/LICENSE) (LobeHub Community License).',
          'PocketPal-AI-README — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (MIT, optionaler Kauf von PocketPal Plus in Store-Versionen).',
          'Google-AI-Edge-Gallery-README — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (Android 12+, iOS 17+, macOS-Download).',
          'llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) (MIT; llama-server mit OpenAI-kompatibler API).',
          'KoboldCpp — [github.com/LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp) (aktuelle Version v1.127.1, 21 Dez. 2026; [Release Notes](https://github.com/LostRuins/koboldcpp/releases)).',
          'LocalAI — [github.com/mudler/LocalAI](https://github.com/mudler/LocalAI) (aktuelle Version v5.2.0, 5 Dez. 2026; [Release Notes](https://github.com/mudler/LocalAI/releases)).',
          'vLLM — [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm) (aktuelle Version v0.35.0, 8 Dez. 2026; [Release Notes](https://github.com/vllm-project/vllm/releases)).',
          'GPT4All — [github.com/nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all) (aktuelle Version v3.10.0, 25. Feb. 2025; [Release Notes](https://github.com/nomic-ai/gpt4all/releases)).',
          'Systemvoraussetzungen von LM Studio — [lmstudio.ai](https://lmstudio.ai/docs/app/system-requirements).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was sind die besten Alternativen zu LM Studio?',
            a: 'Ollama (Kommandozeile und API), Jan (Open-Source-Chat-App), Msty (kostenlose Stufe, Closed Source) und AnythingLLM (Dokumenten-Chat). LM Studio selbst ist Closed Source und braucht auf dem Mac Apple Silicon. Open-Source-Optionen aus dieser Liste sind Jan, Ollama und AnythingLLM.',
          },
          {
            q: 'Was sind die besten Alternativen zu Ollama?',
            a: 'LM Studio (grafische App mit lokalem Servermodus), oMLX (Apache-2.0, nur Apple Silicon, macOS 15+) und Jan (Desktop-Chat-App).',
          },
          {
            q: 'Was sind die besten Alternativen zu Open WebUI?',
            a: 'LibreChat (MIT, selbst gehostet), LobeHub (eigene Lizenz), AnythingLLM (Dokumenten-Chat) und Chatbox (schlanker Client).',
          },
          {
            q: 'Was sind die besten Alternativen zu PocketPal AI?',
            a: 'Locally AI (kostenlos, iOS 18.1+), Private LLM (5,99 € einmalig, iOS 17.0+) und Google AI Edge Gallery (kostenlos, Android 12+ und iOS 17+). MLC Chat hat auf dem iPhone seit dem 27. Sept. 2024 kein Update erhalten.',
          },
          {
            q: 'Was ist die beste Alternative zu Google AI Edge Gallery?',
            a: 'PocketPal AI (kostenlos, MIT, iOS und Android) ist die nächste kostenlose App; Locally AI ist die iPhone-Option vom LM-Studio-Team.',
          },
          {
            q: 'Welche Alternative ist Open Source?',
            a: 'Jan, Ollama (MIT), AnythingLLM (MIT), LibreChat (MIT), oMLX (Apache-2.0), Google AI Edge Gallery (Apache-2.0), PocketPal AI (MIT) und die Chatbox Community Edition (GPL-3.0). LM Studio, Msty und Private LLM sind Closed Source; Open WebUI und LobeHub nutzen eigene Lizenzen.',
          },
          {
            q: 'Gibt es Alternativen zu LM Studio für den Mac?',
            a: 'Ja: Ollama, Jan, Msty, AnythingLLM und oMLX. Einen vollständigen Mac-Vergleich finden Sie unter [Beste lokale LLM-Apps für den Mac](/de/power-local-llm/best-local-llm-apps-mac).',
          },
          {
            q: 'Welche Alternativen laufen auf dem Smartphone?',
            a: 'PocketPal AI, Locally AI, Private LLM und Google AI Edge Gallery. Siehe [Beste lokale LLM-Apps für das iPhone](/de/power-local-llm/best-local-llm-apps-iphone) und [Beste lokale LLM-Apps für Android](/de/power-local-llm/best-local-llm-apps-android).',
          },
          {
            q: 'Kann ich wechseln, ohne meine Modelle zu verlieren?',
            a: 'Oft nicht direkt: Jede App speichert Modelle in einem eigenen Ordner. Manche Apps nutzen GGUF-Dateien, die Sie erneut herunterladen oder kopieren können; prüfen Sie die Dokumentation der App, bevor Sie etwas löschen.',
          },
          {
            q: 'Was sind die besten Alternativen zu AnythingLLM?',
            a: 'Open WebUI und LibreChat, wenn Sie eine Browser-Oberfläche möchten; Jan, LM Studio oder Msty, wenn Sie ein Chat-Fenster auf dem Desktop möchten. Vergleichen Sie vor dem Wechsel die Dokumentenfunktionen jeder App mit dem, was Sie in AnythingLLM nutzen.',
          },
          {
            q: 'Was sind die besten Alternativen zu oMLX?',
            a: 'LM Studio ist die nächste grafische Option und führt MLX-Modelle auf Apple Silicon aus; Ollama passt für Kommandozeile und API; llama.cpp bietet direkte Kontrolle. oMLX selbst braucht Apple Silicon und macOS 15 oder neuer.',
          },
          {
            q: 'Welche Ollama-Alternative läuft unter Windows?',
            a: 'LM Studio (x64 und ARM), Jan, KoboldCpp (eine einzelne .exe-Datei) und llama.cpp laufen unter Windows. oMLX gibt es nur für Macs mit Apple Silicon.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Beste lokale LLM-Apps für den Mac](/de/power-local-llm/best-local-llm-apps-mac) — acht Mac-Apps im Vergleich.',
          '[Beste lokale LLM-Apps für das iPhone](/de/power-local-llm/best-local-llm-apps-iphone) — Smartphone-Apps im Detail.',
          '[Beste lokale LLM-Apps für Android](/de/power-local-llm/best-local-llm-apps-android) — die Android-Gegenstücke.',
          '[Beste lokale LLM-Frontends](/de/local-llms/best-local-llm-frontends) — Chat-Oberflächen im Browser und Desktop für Ollama.',
          '[LM Studio vs. Jan vs. GPT4All](/de/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — Vergleich der Desktop-Apps.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — jede lokale LLM-App, filterbar nach Plattform und Lizenz.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-16',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'ローカルLLMアプリの代替2026年版：LM Studio、Ollama、Open WebUI、PocketPal AIの代わりになる選択肢',
    seoTitle: 'ローカルLLMアプリ代替2026：LM Studio等15本',
    intro:
      'LM Studio、Ollama、Open WebUI、PocketPal AIが合わない場合に、それぞれに近い代替アプリを費用、ライセンス、対応プラットフォーム、公式ソースで確認した最新リリースとともに紹介します。デスクトップアプリ、ランタイム、ブラウザUI、スマートフォンアプリの4グループ、全15本を扱います。',
    metaDescription:
      'LM Studio、Ollama、Open WebUI、PocketPal AIの代替ローカルLLMアプリ15本を、費用、ライセンス、プラットフォーム、最新リリースで比較します。',
    heroImage: '/images/local-llm-app-alternatives-hero-ja.webp',
    twitterDescription:
      '2026年のローカルLLMアプリ代替：LM Studio、Ollama、Open WebUI、PocketPal AIそれぞれに近い選択肢とライセンス、対応環境、リリース日。',
    audience:
      'すでに1つのローカルLLMアプリを使っていて、乗り換える前に代替アプリと比較したい方。',
    readTime: '10分で読める',
    educationalLevel: 'Beginner',
    primaryTerm: 'ローカルLLMアプリの代替',
    targetKeywords: [
      'ollama 代替',
      'anythingllm 代替',
      'omlx 代替',
      'lm studio 代替',
      'ollama 代替',
      'open webui 代替',
      'pocketpal 代替',
      'ローカルllm アプリ 代替',
      'google ai edge gallery 代替',
      'lm studio 代替 mac',
      'ローカルai 代替',
    ],
    leadAnswerBlock:
      '**最も近い代替は、何を変えたいかで決まります。LM Studioをやめるなら OllamaかJan、Ollamaをやめるなら LM StudioかoMLX、Open WebUIをやめるなら LibreChatかAnythingLLM、PocketPal AIをやめるなら Locally AI、Private LLM、Google AI Edge Galleryが候補です。** 以下の15本は公式ソースをもとに比較しています。',
    quickAnswerTop: {
      ja: {
        question: 'LM Studio、Ollama、Open WebUI、PocketPal AIの代替として最適なものは？',
        answer:
          'LM Studioの代替はOllama（コマンドラインとAPI）、Jan（オープンソースのチャットアプリ）、Msty、AnythingLLMです。OllamaにはLM Studio（サーバーモード付きのGUIアプリ）、oMLX（Apple Silicon）、Janが合います。Open WebUIにはLibreChat、LobeHub、AnythingLLM、Chatboxを。スマートフォンのPocketPal AIにはLocally AI、Private LLM、Google AI Edge Galleryを。MLC ChatはiPhone向けの更新が2024年9月27日から止まっています。',
        bullets: [
          'LM Studioの代替：Ollama、Jan、Msty、AnythingLLM。',
          'Ollamaの代替：LM Studio、oMLX、Jan。',
          'Open WebUIの代替：LibreChat、LobeHub、AnythingLLM、Chatbox。',
          'PocketPal AIの代替：Locally AI、Private LLM、Google AI Edge Gallery、MLC Chat（更新停止）。',
          '15本すべてが直近3か月以内に更新されています。例外はMLC Chat（最終更新2024年9月27日）です。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: '代替アプリの選び方', anchor: '#which-app' },
      { label: '比較表', anchor: '#comparison-table' },
      { label: 'LM Studioの代替', anchor: '#lmstudio-alternatives' },
      { label: 'Ollamaの代替', anchor: '#ollama-alternatives' },
      { label: 'Open WebUIの代替', anchor: '#openwebui-alternatives' },
      { label: 'PocketPal AIの代替', anchor: '#pocketpal-alternatives' },
      { label: 'エンジン・サーバーとその他の選択肢', anchor: '#other-tools' },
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
          '**⚠️ MLC ChatはiPhone向けの更新が2024年9月27日から止まっています（3か月以上）。** 開発が停止している可能性があるため、頼る前に確認してください。',
          '**LM Studioの代替：** Ollama（コマンドライン、API、MIT）、Jan（オープンソースのチャットアプリ）、Msty（無料枠あり、クローズドソース）、AnythingLLM（文書チャット、MIT）。',
          '**Ollamaの代替：** LM Studio（サーバーモード付きのGUIアプリ）、oMLX（Apple Silicon専用、macOS 15以降）、Jan。',
          '**Open WebUIの代替：** LibreChat（MIT）、LobeHub（独自ライセンス）、AnythingLLM、Chatbox（Community EditionはGPL-3.0）。',
          '**PocketPal AIの代替：** Locally AI（無料、iOS 18.1以降）、Private LLM（¥800の買い切り、iOS 17.0以降）、Google AI Edge Gallery（無料、Android 12以降とiOS 17以降）。',
          '**乗り換える前にライセンスを確認しましょう。** MITやApache-2.0からGPL-3.0、独自のコミュニティライセンス、クローズドソースまで幅があります。',
          '**クラウドモデルも使えるアプリがあります。** Msty、Chatbox、Open WebUI、AnythingLLM、LibreChat、LobeHubはクラウドプロバイダーに接続できます。プライバシーが重要ならプロバイダー設定を確認してください。',
          '**速度のベンチマークはありません。** PromptQuorumはこれらのアプリを測定しておらず、比較は公式ソースの事実に基づきます。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**比較したアプリ：** 15本。Ollama、Jan、Msty、AnythingLLM、Open WebUI、LM Studio、oMLX、LibreChat、LobeHub、Chatbox、Locally AI、Private LLM、Google AI Edge Gallery、MLC Chat、PocketPal AI。',
          '**情報の出典：** GitHubのリリース、公式の変更履歴、App Storeの掲載情報。',
          '**更新停止（3か月超）：** MLC Chat。iPhone向けの最終更新は2024年9月27日です。',
          '**リリース候補：** oMLX v0.8.6rc1（2026年12月7日）はリリース候補です。このページでは安定版のv0.8.5を掲載しています。',
          '**プラットフォーム：** デスクトップ（Mac、Windows、Linux）、ブラウザ、iPhone、Android。表をご覧ください。',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '代替アプリの選び方',
        content:
          '**変えたい点を1つ決めて、そのアプリの一覧から選びます。** オープンソースのライセンスならJan、LibreChat、AnythingLLM。GUIアプリならLM StudioかJan。コマンドラインやAPIならOllama。ブラウザUIならLibreChatかLobeHub。スマートフォンアプリならLocally AI、Private LLM、Google AI Edge Galleryです。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '代替アプリは、変えたい点を1つに絞って選びます。ライセンス、操作画面（ウィンドウ、ターミナル、ブラウザ）、プラットフォーム、価格のどれかです。',
          },
          {
            type: 'plain-terms',
            text: 'これらのアプリの多くは同じモデルを動かします。違うのは、操作のしかた、費用、ライセンス、対応デバイスです。',
          },
        ],
        items: [
          '**アプリの次はモデル選びです。** Locul は14のモデルを50のオフィス業務で、それぞれ3回ずつテストしました。本人が音声で口述するか大まかな回答を示すメール業務では、ノートPCサイズのモデルのうち少なくとも1つが21件中18件を完了しましたが、Excel業務では8件中2件にとどまりました。[Locul Office AI Benchmark](https://locul.ai/research/office-ai-benchmark/)',
          '**ローカルモデルはフロンティアモデルではありません。** 同じテストで、Claude Opus 5.5 はこれらのメール業務21件すべてとExcel業務8件すべてを完了し、GPT-5.4 は21件中17件と8件中7件を完了しました。ローカルアプリは、より小さなオープンウェイトモデルを自分のデバイス上で動かします。入力は端末内で処理され、オフラインで動作し、メッセージごとの料金もかかりません。ChatGPT や Claude のようなオンラインのフロンティアモデルははるかに大規模で、表計算のような複数ステップの作業をより上手くこなしますが、データは提供元に送信されます。プライバシー、オフライン利用、コストを重視するならローカル、複雑な作業の精度を重視するならフロンティアモデルを選んでください。',
          '**数字は慎重に読んでください。** これらは Locul 自身の結果で、当サイトでは再現していません。テストのノートPCサイズのモデルの多くはクラウド上で動かされており、実際のノートPCで動かしたのは Gemma 3 4B（16 GB の M1 Pro MacBook Pro）だけで、対象もメール16件のみです。お使いのハードウェアでは結果が異なる場合があります。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '比較表',
        content:
          '**元の4アプリとその代替、全15本を費用、プラットフォーム、特徴で比較します。** 最新リリースは各セクションに記載しています。',
        columns: ['アプリ', '費用・ライセンス', 'プラットフォーム', '特徴'],
        rows: [
          { 'アプリ': '[Ollama](https://ollama.com)', '費用・ライセンス': '無料（MIT）', 'プラットフォーム': 'Mac、Windows、Linux', '特徴': 'コマンドラインとAPI' },
          { 'アプリ': '[Jan](https://jan.ai)', '費用・ライセンス': '無料（オープンソース）', 'プラットフォーム': 'Mac、Windows、Linux', '特徴': 'オープンソースのチャット' },
          { 'アプリ': '[Msty](https://msty.ai)', '費用・ライセンス': 'フリーミアム（クローズド）', 'プラットフォーム': 'Mac、Windows、Linux', '特徴': '複数モデルのチャット' },
          { 'アプリ': '[AnythingLLM](https://anythingllm.com)', '費用・ライセンス': '無料（MIT）', 'プラットフォーム': 'Mac、Windows、Linux、Web', '特徴': '文書とのチャット' },
          { 'アプリ': '[Open WebUI](https://openwebui.com)', '費用・ライセンス': '無料（BSD系の独自）', 'プラットフォーム': 'ブラウザ（Docker/pip）', '特徴': 'ブラウザのチャットUI' },
          { 'アプリ': '[LM Studio](https://lmstudio.ai)', '費用・ライセンス': '無料（クローズドソース）', 'プラットフォーム': 'Mac（Apple Silicon）、Windows、Linux', '特徴': 'GUIのデスクトップアプリ' },
          { 'アプリ': '[oMLX](https://omlx.ai)', '費用・ライセンス': '無料（Apache-2.0）', 'プラットフォーム': 'Mac（Apple Silicon）', '特徴': 'MLX推論サーバー' },
          { 'アプリ': '[LibreChat](https://www.librechat.ai)', '費用・ライセンス': '無料（MIT）', 'プラットフォーム': 'ブラウザ（セルフホスト）', '特徴': '複数人向けチャットUI' },
          { 'アプリ': '[LobeHub](https://lobehub.com)', '費用・ライセンス': '無料（独自ライセンス）', 'プラットフォーム': 'lobehub.comを参照', '特徴': 'チャットフレームワーク' },
          { 'アプリ': '[Chatbox](https://chatboxai.app)', '費用・ライセンス': '無料（GPL-3.0）', 'プラットフォーム': 'デスクトップ、Web', '特徴': '軽量クライアント' },
          { 'アプリ': '[Locally AI](https://lmstudio.ai/locally)', '費用・ライセンス': '無料', 'プラットフォーム': 'iPhone、iPad（iOS 18.1以降）', '特徴': 'iPhoneでMLX' },
          { 'アプリ': '[Private LLM](https://privatellm.app)', '費用・ライセンス': '¥800の買い切り', 'プラットフォーム': 'iPhone、iPad、Mac', '特徴': 'SiriとShortcuts' },
          { 'アプリ': '[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)', '費用・ライセンス': '無料（Apache-2.0）', 'プラットフォーム': 'Android 12以降、iOS 17以降、Mac', '特徴': 'Google製のオンデバイスアプリ' },
          { 'アプリ': '[MLC Chat](https://llm.mlc.ai)', '費用・ライセンス': '無料（オープンソース）', 'プラットフォーム': 'iPhone、Android APK（更新停止）', '特徴': 'MLC LLMツールチェーン' },
          { 'アプリ': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)', '費用・ライセンス': '無料（MIT）', 'プラットフォーム': 'iOS 15.1以降、Android', '特徴': '無料のスマホアプリ' },
        ],
        note:
          'プラットフォームは公式のプロジェクトページとストアの掲載情報によります。公開されていない要件は、その旨を表に記しています。',
      },
      lmstudioAlt: {
        id: 'lmstudio-alternatives',
        title: 'LM Studioの代替',
        content:
          '**LM Studioが合わない場合、開発者にはOllama、オープンソースのチャットアプリにはJanが最も近い代替です。** LM Studioはクローズドソースで、MacではApple SiliconとmacOS 14以降が必要です。Macの方は[Mac向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-mac)もご覧ください。',
        items: [
          '**Ollama**（v0.40.22、2026年12月5日）：MITライセンスのランタイムで、コマンドライン、HTTP API、デスクトップアプリを備えます。他のツールにローカルAPIが必要なときに最適です。 [レビュー](/ja/power-local-llm/ollama-review)',
          '**Jan**（v0.8.8、2026年10月28日）：無料のオープンソースのデスクトップチャットアプリ。READMEではmacOS 13.6以降とされています。 [レビュー](/ja/power-local-llm/jan-review)',
          '**Msty**（Msty Studio 3.0.2、2026年12月8日）：無料枠のあるクローズドソースのチャットクライアント。ローカルモデルとクラウドプロバイダーの両方を使えます。 [レビュー](/ja/power-local-llm/msty-review)',
          '**AnythingLLM**（v1.21.0、2026年12月11日）：MITライセンスで、文書チャットとベクトルストアを内蔵しています。 [レビュー](/ja/power-local-llm/anythingllm-review)',
          '**GreenCube**（0.1.54、2026年12月11日）：Windows専用の有料アプリ（買い切り19.99ユーロ、ソース非公開）。開発元によるとPCに合うモデルを自動で選びます。自分でモデルを選びたくない人向けです。PromptQuorumは未テストです。[レビュー](/power-local-llm/greencube-review)',
        ],
      },
      ollamaAlt: {
        id: 'ollama-alternatives',
        title: 'Ollamaの代替',
        content:
          '**Ollamaが合わない場合、最も近いGUIの代替はLM Studio、Apple最適化ならoMLXです。** OllamaはMITライセンスで、コマンドラインから使います。',
        items: [
          '**LM Studio**（0.4.31、2026年12月9日）：モデルブラウザとローカルサーバーモードを備えたGUIアプリ。クローズドソースで、個人利用も業務利用も無料です（[LM Studioの発表](https://lmstudio.ai/blog/free-for-work)、2025年7月8日）。 [レビュー](/ja/power-local-llm/lm-studio-review)',
          '**oMLX**（v0.8.5、2026年12月4日）：Apache-2.0のMLX推論サーバーとMacアプリ。Apple Silicon専用でmacOS 15以降が必要です。 [レビュー](/ja/power-local-llm/omlx-review)',
          '**Jan**（v0.8.8、2026年10月28日）：モデルをローカルで動かすデスクトップチャットアプリ。ターミナルよりウィンドウで使いたい方向けです。 [レビュー](/ja/power-local-llm/jan-review)',
        ],
      },
      openwebuiAlt: {
        id: 'openwebui-alternatives',
        title: 'Open WebUIの代替',
        content:
          '**Open WebUIが合わない場合、最も近いブラウザ型の代替はLibreChat、文書向けにはAnythingLLMです。** Open WebUIはブランディング条項付きの修正BSD-3-Clauseライセンスを使っています。[ローカルLLMのおすすめフロントエンド](/ja/local-llms/best-local-llm-frontends)もご覧ください。',
        items: [
          '**LibreChat**（v0.8.9、2026年11月17日）：MITライセンスのセルフホスト型チャットUIで、Ollamaなどのローカルバックエンドに接続します。 [レビュー](/ja/power-local-llm/librechat-review)',
          '**LobeHub**（v2.3.12、2026年12月26日）：独自のLobeHub Community Licenseで自前運用できるチャットアプリ。商用利用の前にライセンスをお読みください。 [レビュー](/ja/local-llms/lobechat-review)',
          '**AnythingLLM**（v1.21.0、2026年12月11日）：MITライセンスで、デスクトップとWebで文書チャットを追加できます。 [レビュー](/ja/power-local-llm/anythingllm-review)',
          '**Chatbox**（v1.25.0、2026年12月11日）：軽量なクロスプラットフォームクライアント。Community EditionはGPL-3.0です。 [レビュー](/ja/local-llms/chatbox-review)',
        ],
      },
      pocketpalAlt: {
        id: 'pocketpal-alternatives',
        title: 'PocketPal AIの代替',
        content:
          '**PocketPal AI（無料、MIT）はオープンソースのスマートフォンアプリです。MLXならLocally AI、SiriとShortcutsならPrivate LLM、Google製のオンデバイスアプリならGoogle AI Edge Galleryに切り替えましょう。** PocketPal AIはiOS 15.1以降とAndroidで動作し、ストア版ではPocketPal Plusの買い切りが任意で用意されています。詳しくは[iPhone向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-iphone)をご覧ください。',
        items: [
          '**Locally AI**（1.67.0、2026年11月4日）：無料、LM Studioチーム製。iOS 18.1以降が必要で、Apple MLXを使います。 [レビュー](/ja/power-local-llm/locally-ai-review)',
          '**Private LLM**（1.9.18、2026年10月28日）：日本のApp Storeで¥800の買い切り（2026年12月13日時点の価格）、iOS 17.0以降。開発元はSiriとShortcutsに対応するとしています。 [レビュー](/ja/power-local-llm/private-llm-review)',
          '**Google AI Edge Gallery**（1.0.24、2026年12月8日）：Google製の無料オープンソースアプリ（Apache-2.0）。Android 12以降とiOS 17以降に対応し、macOS版のダウンロードもあります。Gemmaなどのオープンソースモデルを実行します。 [レビュー](/ja/power-local-llm/google-ai-edge-gallery-review)',
          '**⚠️ 更新停止の警告：2024年9月27日以降、更新がありません（3か月以上）。このアプリは開発が止まっている可能性があります。頼る前に確認してください。**',
          '**MLC Chat**（1.6、2024年9月27日）：無料。iPhone向けアプリは2024年9月27日から更新がなく、開発が止まっている可能性があります。 [レビュー](/ja/power-local-llm/mlc-chat-review)',
        ],
      },
      otherTools: {
        id: 'other-tools',
        title: 'エンジン・サーバーとその他の選択肢',
        content:
          '**代替を探していても、実際に必要なのがチャットアプリではなく、エンジンやサーバーという別の層のこともあります。** 以下のツールは上の15本の表には含まれません。',
        items: [
          '**llama.cpp**（MIT）：多くのローカルツールの基盤となる推論エンジンで、`llama-server`はOpenAI互換APIを提供します。直接細かく制御したい場合に向きます。 [解説](/ja/power-local-llm/llama-cpp-explained)',
          '**KoboldCpp**（AGPL-3.0、v1.127.1、2026年12月21日）：Windows、Linux、macOS向けの単一実行ファイルで、インストール不要です。 [レビュー](/ja/power-local-llm/koboldcpp-review)',
          '**LocalAI**（MIT、v5.2.0、2026年12月5日）：OpenAI互換とAnthropic互換のAPIを持つセルフホスト型サーバー。デスクトップアプリのWindowsインストーラーは実験的とされています。 [解説](/ja/power-local-llm/localai-explained)',
          '**vLLM**（Apache-2.0、v0.35.0、2026年12月8日）：多数のリクエストを処理するサーバー向けの高スループットな推論ライブラリで、デスクトップのチャットアプリではありません。 [解説](/ja/power-local-llm/vllm-explained)',
          '**⚠️ GPT4Allは2025年5月27日以降、リポジトリの更新がありません（6か月以上）。** 開発が止まっている可能性が高いため、導入前に確認してください。MITライセンスのデスクトップアプリで、最新リリースはv3.10.0（2025年2月25日）です。 [レビュー](/ja/power-local-llm/gpt4all-review)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        items: [
          '**今のアプリにもある機能のためだけに乗り換える。** まず今のアプリの変更履歴を確認してください。週単位で更新されるアプリも複数あります。',
          '**ライセンスを見落とす。** MIT、Apache-2.0、GPL-3.0、独自のコミュニティライセンス、クローズドソースでは権利が異なります。商用利用するならライセンスを読みましょう。',
          '**すべてのアプリが完全にローカルだと思い込む。** Msty、Chatbox、Open WebUI、AnythingLLM、LibreChat、LobeHubはクラウドプロバイダーにも接続できます。',
          '**更新が止まったアプリを入れる。** iPhone版MLC Chatは2024年9月27日から更新がありません。最近リリースのあるアプリを選びましょう。',
          '**モデルを二重にダウンロードする。** アプリごとに同じモデルのコピーを保存することがあります。使わないモデルは削除しましょう。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考資料',
        items: [
          'Ollama — [ollama.com](https://ollama.com)（最新リリースv0.40.22、2026年12月5日、[リリースノート](https://github.com/ollama/ollama/releases)）。',
          'Jan — [jan.ai](https://jan.ai)（最新リリースv0.8.8、2026年10月28日、[リリースノート](https://github.com/janhq/jan/releases)）。',
          'Msty — [msty.ai](https://msty.ai)（最新リリースMsty Studio 3.0.2、2026年12月8日、[リリースノート](https://msty.ai/changelog)）。',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com)（最新リリースv1.21.0、2026年12月11日、[リリースノート](https://github.com/Mintplex-Labs/anything-llm/releases)）。',
          'Open WebUI — [openwebui.com](https://openwebui.com)（最新リリースv0.14.0、2026年12月7日、[リリースノート](https://github.com/open-webui/open-webui/releases)）。',
          'LM Studio — [lmstudio.ai](https://lmstudio.ai)（最新リリース0.4.31、2026年12月9日、[リリースノート](https://lmstudio.ai/changelog/lmstudio)）。',
          'oMLX — [omlx.ai](https://omlx.ai)（最新リリースv0.8.5、2026年12月4日、[リリースノート](https://github.com/jundot/omlx/releases)）。',
          'LibreChat — [librechat.ai](https://www.librechat.ai)（最新リリースv0.8.9、2026年11月17日、[リリースノート](https://github.com/danny-avila/LibreChat/releases)）。',
          'LobeHub — [lobehub.com](https://lobehub.com)（最新リリースv2.3.12、2026年12月26日、[リリースノート](https://github.com/lobehub/lobehub/releases)）。',
          'Chatbox — [chatboxai.app](https://chatboxai.app)（最新リリースv1.25.0、2026年12月11日、[リリースノート](https://github.com/chatboxai/chatbox/releases)）。',
          'Locally AI — [lmstudio.ai/locally](https://lmstudio.ai/locally)（最新リリース1.67.0、2026年11月4日、[リリースノート](https://apps.apple.com/us/app/locally-ai/id6741426692)）。',
          'Private LLM — [privatellm.app](https://privatellm.app)（最新リリース1.9.18、2026年10月28日、[リリースノート](https://apps.apple.com/app/apple-store/id6448106860)）。',
          'Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery)（最新リリース1.0.24、2026年12月8日、[リリースノート](https://github.com/google-ai-edge/gallery/releases)）。',
          'MLC Chat — [llm.mlc.ai](https://llm.mlc.ai)（最新リリース1.6、2024年9月27日、[リリースノート](https://apps.apple.com/us/app/mlc-chat/id6448482937)）。',
          'PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)（最新リリースv1.25.1、2026年12月2日、[リリースノート](https://github.com/a-ghorbani/pocketpal-ai/releases)）。',
          'Open WebUIのライセンス — [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui/blob/main/LICENSE)（ブランディング条項付きの独自ライセンス）。',
          'LobeHubのライセンス — [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub/blob/main/LICENSE)（LobeHub Community License）。',
          'PocketPal AI README — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)（MIT、ストア版にPocketPal Plusの買い切りあり）。',
          'Google AI Edge Gallery README — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery)（Android 12以降、iOS 17以降、macOS版ダウンロード）。',
          'llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)（MIT、OpenAI互換APIを持つllama-server）。',
          'KoboldCpp — [github.com/LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp)（最新リリースv1.127.1、2026年12月21日、[リリースノート](https://github.com/LostRuins/koboldcpp/releases)）。',
          'LocalAI — [github.com/mudler/LocalAI](https://github.com/mudler/LocalAI)（最新リリースv5.2.0、2026年12月5日、[リリースノート](https://github.com/mudler/LocalAI/releases)）。',
          'vLLM — [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm)（最新リリースv0.35.0、2026年12月8日、[リリースノート](https://github.com/vllm-project/vllm/releases)）。',
          'GPT4All — [github.com/nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all)（最新リリースv3.10.0、2025年2月25日、[リリースノート](https://github.com/nomic-ai/gpt4all/releases)）。',
          'LM Studioの動作環境 — [lmstudio.ai](https://lmstudio.ai/docs/app/system-requirements)。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LM Studioの代替として最適なものは？',
            a: 'Ollama（コマンドラインとAPI）、Jan（オープンソースのチャットアプリ）、Msty（無料枠あり、クローズドソース）、AnythingLLM（文書チャット）です。LM Studio自体はクローズドソースで、MacではApple Siliconが必要です。この中のオープンソースの選択肢はJan、Ollama、AnythingLLMです。',
          },
          {
            q: 'Ollamaの代替として最適なものは？',
            a: 'LM Studio（ローカルサーバーモード付きのGUIアプリ）、oMLX（Apache-2.0、Apple Silicon専用、macOS 15以降）、Jan（デスクトップチャットアプリ）です。',
          },
          {
            q: 'Open WebUIの代替として最適なものは？',
            a: 'LibreChat（MIT、セルフホスト）、LobeHub（独自ライセンス）、AnythingLLM（文書チャット）、Chatbox（軽量クライアント）です。',
          },
          {
            q: 'PocketPal AIの代替として最適なものは？',
            a: 'Locally AI（無料、iOS 18.1以降）、Private LLM（¥800の買い切り、iOS 17.0以降）、Google AI Edge Gallery（無料、Android 12以降とiOS 17以降）です。MLC ChatはiPhone向けの更新が2024年9月27日から止まっています。',
          },
          {
            q: 'Google AI Edge Galleryの代替として最適なものは？',
            a: 'PocketPal AI（無料、MIT、iOSとAndroid）が最も近い無料アプリで、iPhoneならLM Studioチーム製のLocally AIです。',
          },
          {
            q: 'オープンソースの代替はどれですか？',
            a: 'Jan、Ollama（MIT）、AnythingLLM（MIT）、LibreChat（MIT）、oMLX（Apache-2.0）、Google AI Edge Gallery（Apache-2.0）、PocketPal AI（MIT）、Chatbox Community Edition（GPL-3.0）です。LM Studio、Msty、Private LLMはクローズドソース、Open WebUIとLobeHubは独自ライセンスです。',
          },
          {
            q: 'Mac向けのLM Studio代替はありますか？',
            a: 'はい。Ollama、Jan、Msty、AnythingLLM、oMLXです。Macの詳しい比較は[Mac向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-mac)をご覧ください。',
          },
          {
            q: 'スマートフォンで使える代替は？',
            a: 'PocketPal AI、Locally AI、Private LLM、Google AI Edge Galleryです。[iPhone向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-iphone)と[Android向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-android)をご覧ください。',
          },
          {
            q: 'モデルを失わずに乗り換えられますか？',
            a: '多くの場合そのままでは移せません。アプリごとに専用のフォルダにモデルを保存します。GGUFファイルを使うアプリなら再ダウンロードやコピーが可能です。削除する前にアプリのドキュメントを確認してください。',
          },
          {
            q: 'AnythingLLMの代替として良いものは？',
            a: 'ブラウザで使うならOpen WebUIとLibreChat、デスクトップのチャット画面がほしいならJan、LM Studio、Mstyです。切り替える前に、AnythingLLMで使っている文書機能があるかを各アプリで確認してください。',
          },
          {
            q: 'oMLXの代替として良いものは？',
            a: 'グラフィカルな選択肢として最も近いのはApple SiliconでMLXモデルを実行できるLM Studioです。コマンドラインとAPIにはOllama、直接制御にはllama.cppが向きます。oMLX自体はApple SiliconとmacOS 15以降が必要です。',
          },
          {
            q: 'WindowsでOllamaの代替になるものは？',
            a: 'LM Studio（x64とARM）、Jan、KoboldCpp（単一の.exeファイル）、llama.cppがWindowsで動きます。oMLXはApple Silicon搭載のMac専用です。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Mac向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-mac) — Mac向け8本の比較。',
          '[iPhone向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-iphone) — スマホアプリの詳細。',
          '[Android向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-android) — Android版の同種ガイド。',
          '[ローカルLLMのおすすめフロントエンド](/ja/local-llms/best-local-llm-frontends) — Ollama向けのブラウザ・デスクトップのチャットUI。',
          '[LM Studio・Jan・GPT4All比較](/ja/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — デスクトップアプリの比較。',
          '[ローカルLLMソフトウェア ディレクトリ](/ja/directory) — プラットフォームとライセンスで絞り込めるローカルLLMアプリ一覧。',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-16',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Alternatives aux apps LLM locales en 2026 : options pour LM Studio, Ollama, Open WebUI et PocketPal AI',
    seoTitle: 'Alternatives à LM Studio et Ollama 2026 : 15 apps LLM',
    intro:
      'Si LM Studio, Ollama, Open WebUI ou PocketPal AI ne vous convient pas, ce guide présente les alternatives les plus proches de chacun, avec coût, licence, plateforme et dernière version lue à la source officielle. Il couvre 15 apps en quatre groupes : apps de bureau, runtimes, interfaces navigateur et apps mobiles.',
    metaDescription:
      'Alternatives à LM Studio, Ollama, Open WebUI et PocketPal AI : 15 apps LLM locales comparées par coût, licence, plateforme et dernière version.',
    heroImage: '/images/local-llm-app-alternatives-hero-fr.webp',
    twitterDescription:
      'Alternatives aux apps LLM locales 2026 : LM Studio, Ollama, Open WebUI et PocketPal AI, avec les options les plus proches, licence, plateforme et date de version.',
    audience:
      'Utilisateurs qui connaissent déjà une app LLM locale et veulent la comparer à des alternatives avant de changer.',
    readTime: '10 min de lecture',
    educationalLevel: 'Beginner',
    primaryTerm: 'alternatives aux apps LLM locales',
    targetKeywords: [
      'alternative ollama',
      'alternative à ollama',
      'alternative lm studio',
      'alternative anythingllm',
      'alternative lm studio',
      'alternatives ollama',
      'alternatives open webui',
      'alternatives pocketpal',
      'alternatives apps llm locales',
      'alternative google ai edge gallery',
      'alternative lm studio mac',
      'alternative ia locale',
    ],
    leadAnswerBlock:
      '**L’alternative la plus proche dépend de ce que vous voulez changer : Ollama ou Jan si vous quittez LM Studio, LM Studio ou oMLX si vous quittez Ollama, LibreChat ou AnythingLLM si vous quittez Open WebUI, et Locally AI, Private LLM ou Google AI Edge Gallery si vous quittez PocketPal AI.** Les 15 apps ci-dessous sont comparées à partir de sources officielles.',
    quickAnswerTop: {
      fr: {
        question: 'Quelles sont les meilleures alternatives à LM Studio, Ollama, Open WebUI et PocketPal AI ?',
        answer:
          'Pour LM Studio, les plus proches sont Ollama (ligne de commande et API), Jan (app de chat open source), Msty et AnythingLLM. Pour Ollama, essayez LM Studio (app graphique avec mode serveur), oMLX (Apple Silicon) ou Jan. Pour Open WebUI, utilisez LibreChat, LobeHub, AnythingLLM ou Chatbox. Pour PocketPal AI sur mobile, utilisez Locally AI, Private LLM ou Google AI Edge Gallery. MLC Chat n’a reçu aucune mise à jour sur iPhone depuis le 27 sept. 2024.',
        bullets: [
          'Alternatives à LM Studio : Ollama, Jan, Msty, AnythingLLM.',
          'Alternatives à Ollama : LM Studio, oMLX, Jan.',
          'Alternatives à Open WebUI : LibreChat, LobeHub, AnythingLLM, Chatbox.',
          'Alternatives à PocketPal AI : Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat (inactive).',
          'Les 15 apps ont été mises à jour ces 3 derniers mois, sauf MLC Chat (dernière mise à jour le 27 sept. 2024).',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Comment choisir une alternative', anchor: '#which-app' },
      { label: 'Tableau comparatif', anchor: '#comparison-table' },
      { label: 'Alternatives à LM Studio', anchor: '#lmstudio-alternatives' },
      { label: 'Alternatives à Ollama', anchor: '#ollama-alternatives' },
      { label: 'Alternatives à Open WebUI', anchor: '#openwebui-alternatives' },
      { label: 'Alternatives à PocketPal AI', anchor: '#pocketpal-alternatives' },
      { label: 'Moteurs, serveurs et autres options', anchor: '#other-tools' },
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
          '**⚠️ MLC Chat n’a reçu aucune mise à jour sur iPhone depuis le 27 sept. 2024 (plus de 3 mois).** L’app est peut-être abandonnée ; vérifiez avant de vous y fier.',
          '**Alternatives à LM Studio :** Ollama (ligne de commande, API, MIT), Jan (app de chat open source), Msty (offre gratuite, code fermé) et AnythingLLM (chat de documents, MIT).',
          '**Alternatives à Ollama :** LM Studio (app graphique avec mode serveur), oMLX (Apple Silicon uniquement, macOS 15+) et Jan.',
          '**Alternatives à Open WebUI :** LibreChat (MIT), LobeHub (licence personnalisée), AnythingLLM et Chatbox (Community Edition sous GPL-3.0).',
          '**Alternatives à PocketPal AI :** Locally AI (gratuit, iOS 18.1+), Private LLM (5,99 € une fois, iOS 17.0+) et Google AI Edge Gallery (gratuit, Android 12+ et iOS 17+).',
          '**Vérifiez la licence avant de changer.** Les licences vont de MIT et Apache-2.0 à GPL-3.0, en passant par des licences communautaires personnalisées et le code fermé.',
          '**Plusieurs apps peuvent aussi utiliser des modèles cloud.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat et LobeHub peuvent se connecter à des fournisseurs cloud ; vérifiez le réglage du fournisseur si la confidentialité compte.',
          '**Aucun benchmark de vitesse.** PromptQuorum n’a pas mesuré ces apps ; la comparaison repose sur des faits de sources officielles.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Apps comparées :** 15 — Ollama, Jan, Msty, AnythingLLM, Open WebUI, LM Studio, oMLX, LibreChat, LobeHub, Chatbox, Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat, PocketPal AI.',
          '**Origine des données :** versions GitHub, journaux de modifications officiels et fiches App Store.',
          '**Inactive (plus de 3 mois) :** MLC Chat, dernière mise à jour iPhone le 27 sept. 2024.',
          '**Versions candidates :** oMLX v0.8.6rc1 (7 déc. 2026) est une version candidate ; cette page indique la version stable v0.8.5.',
          '**Plateformes :** bureau (Mac, Windows, Linux), navigateur, iPhone et Android ; voir le tableau.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Comment choisir une alternative',
        content:
          '**Identifiez ce que vous voulez changer en priorité, puis choisissez dans la liste de cette app.** Licence open source : Jan, LibreChat ou AnythingLLM. App graphique : LM Studio ou Jan. Ligne de commande ou API : Ollama. Interface navigateur : LibreChat ou LobeHub. App mobile : Locally AI, Private LLM ou Google AI Edge Gallery.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Choisissez l’alternative selon ce que vous voulez changer en priorité : licence, interface (fenêtre, terminal ou navigateur), plateforme ou prix.',
          },
          {
            type: 'plain-terms',
            text: 'La plupart de ces apps exécutent les mêmes modèles. Elles diffèrent par la façon de les utiliser, le coût, la licence et les appareils pris en charge.',
          },
        ],
        items: [
          '**Après l\'app, il faut choisir le modèle.** Locul a testé 14 modèles sur 50 tâches de bureau, avec 3 essais chacun. Sur les tâches d\'e-mail où la personne dicte ou donne une réponse approximative, au moins un modèle de la taille d\'un portable en a réussi 18 sur 21, mais seulement 2 sur 8 pour les tâches Excel. [Locul Office AI Benchmark](https://locul.ai/research/office-ai-benchmark/)',
          '**Les modèles locaux ne sont pas des modèles de pointe.** Dans le même test, Claude Opus 5.5 a réussi les 21 tâches d\'e-mail et les 8 tâches Excel, et GPT-5.4 en a réussi 17 sur 21 et 7 sur 8. Les apps locales exécutent des modèles open-weight plus petits sur votre propre appareil : vos requêtes sont traitées localement, cela fonctionne hors ligne et il n\'y a pas de frais par message. Les modèles de pointe en ligne, comme ChatGPT ou Claude, sont bien plus grands et gèrent mieux les tâches à plusieurs étapes comme les tableurs, mais vos données sont envoyées au fournisseur. Choisissez le local pour la confidentialité, l\'usage hors ligne et le coût ; choisissez un modèle de pointe quand la précision sur les tâches complexes compte davantage.',
          '**Lisez ces chiffres avec prudence.** Ce sont les résultats propres de Locul, que nous n\'avons pas reproduits. La plupart des modèles de la taille d\'un portable ont tourné chez des hébergeurs cloud ; seul Gemma 3 4B a tourné sur un vrai portable (un MacBook Pro M1 Pro de 16 Go), et il n\'a couvert que 16 tâches d\'e-mail. Votre matériel peut donner d\'autres résultats.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau comparatif',
        content:
          '**Les 15 apps (les quatre d’origine et leurs alternatives) comparées par coût, plateforme et usage.** Les dernières versions figurent dans chaque section.',
        columns: ['App', 'Coût / licence', 'Plateformes', 'Connue pour'],
        rows: [
          { 'App': '[Ollama](https://ollama.com)', 'Coût / licence': 'Gratuit (MIT)', 'Plateformes': 'Mac, Windows, Linux', 'Connue pour': 'Ligne de commande et API' },
          { 'App': '[Jan](https://jan.ai)', 'Coût / licence': 'Gratuit (open source)', 'Plateformes': 'Mac, Windows, Linux', 'Connue pour': 'Chat open source' },
          { 'App': '[Msty](https://msty.ai)', 'Coût / licence': 'Freemium (code fermé)', 'Plateformes': 'Mac, Windows, Linux', 'Connue pour': 'Chat multi-modèles' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Coût / licence': 'Gratuit (MIT)', 'Plateformes': 'Mac, Windows, Linux, web', 'Connue pour': 'Chat avec documents' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Coût / licence': 'Gratuit (BSD modifiée)', 'Plateformes': 'Navigateur (Docker/pip)', 'Connue pour': 'Interface de chat web' },
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Coût / licence': 'Gratuit (code fermé)', 'Plateformes': 'Mac (Apple Silicon), Windows, Linux', 'Connue pour': 'App de bureau graphique' },
          { 'App': '[oMLX](https://omlx.ai)', 'Coût / licence': 'Gratuit (Apache-2.0)', 'Plateformes': 'Mac (Apple Silicon)', 'Connue pour': 'Serveur d’inférence MLX' },
          { 'App': '[LibreChat](https://www.librechat.ai)', 'Coût / licence': 'Gratuit (MIT)', 'Plateformes': 'Navigateur (auto-hébergé)', 'Connue pour': 'Chat multi-utilisateurs' },
          { 'App': '[LobeHub](https://lobehub.com)', 'Coût / licence': 'Gratuit (licence personnalisée)', 'Plateformes': 'Voir lobehub.com', 'Connue pour': 'Framework de chat' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Coût / licence': 'Gratuit (GPL-3.0)', 'Plateformes': 'Bureau, web', 'Connue pour': 'Client léger' },
          { 'App': '[Locally AI](https://lmstudio.ai/locally)', 'Coût / licence': 'Gratuit', 'Plateformes': 'iPhone, iPad (iOS 18.1+)', 'Connue pour': 'MLX sur iPhone' },
          { 'App': '[Private LLM](https://privatellm.app)', 'Coût / licence': '5,99 € une fois', 'Plateformes': 'iPhone, iPad, Mac', 'Connue pour': 'Siri et Raccourcis' },
          { 'App': '[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)', 'Coût / licence': 'Gratuit (Apache-2.0)', 'Plateformes': 'Android 12+, iOS 17+, Mac', 'Connue pour': 'App embarquée de Google' },
          { 'App': '[MLC Chat](https://llm.mlc.ai)', 'Coût / licence': 'Gratuit (open source)', 'Plateformes': 'iPhone, APK Android (inactive)', 'Connue pour': 'Chaîne d’outils MLC LLM' },
          { 'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)', 'Coût / licence': 'Gratuit (MIT)', 'Plateformes': 'iOS 15.1+, Android', 'Connue pour': 'App mobile gratuite' },
        ],
        note:
          'Les plateformes proviennent des pages officielles des projets et des fiches des stores. Quand une exigence n’est pas publiée, le tableau le dit.',
      },
      lmstudioAlt: {
        id: 'lmstudio-alternatives',
        title: 'Alternatives à LM Studio',
        content:
          '**Si LM Studio ne vous convient pas, Ollama est l’alternative la plus proche pour les développeurs et Jan pour une app de chat open source.** LM Studio est à code fermé et, sur Mac, exige Apple Silicon et macOS 14 ou plus récent. Les utilisateurs de Mac peuvent consulter [Meilleures apps LLM locales pour Mac](/fr/power-local-llm/best-local-llm-apps-mac).',
        items: [
          '**Ollama** (v0.40.22, 5 déc. 2026) : Runtime sous licence MIT avec ligne de commande, API HTTP et app de bureau ; idéal quand d’autres outils ont besoin d’une API locale. [Test](/fr/power-local-llm/ollama-review)',
          '**Jan** (v0.8.8, 28 oct. 2026) : App de chat de bureau open source gratuite ; son README indique macOS 13.6 ou plus récent. [Test](/fr/power-local-llm/jan-review)',
          '**Msty** (Msty Studio 3.0.2, 8 déc. 2026) : Client de chat à code fermé avec offre gratuite ; il peut utiliser des modèles locaux et des fournisseurs cloud. [Test](/fr/power-local-llm/msty-review)',
          '**AnythingLLM** (v1.21.0, 11 déc. 2026) : App sous licence MIT avec chat de documents intégré et base vectorielle incluse. [Test](/fr/power-local-llm/anythingllm-review)',
          '**GreenCube** (0.1.54, 11 déc. 2026) : application payante pour Windows uniquement (19,99 € une fois, code fermé) qui, selon l\'éditeur, choisit un modèle adapté au PC ; à retenir si vous ne voulez pas choisir vous-même. Non testée par PromptQuorum. [Avis](/power-local-llm/greencube-review)',
        ],
      },
      ollamaAlt: {
        id: 'ollama-alternatives',
        title: 'Alternatives à Ollama',
        content:
          '**Si Ollama ne vous convient pas, LM Studio est l’alternative graphique la plus proche et oMLX l’alternative native Apple.** Ollama est sous licence MIT et s’utilise en ligne de commande.',
        items: [
          '**LM Studio** (0.4.31, 9 déc. 2026) : App graphique avec navigateur de modèles et mode serveur local ; code fermé, gratuite pour un usage personnel et professionnel ([annonce de LM Studio](https://lmstudio.ai/blog/free-for-work), 8 juillet 2025). [Test](/fr/power-local-llm/lm-studio-review)',
          '**oMLX** (v0.8.5, 4 déc. 2026) : Serveur d’inférence MLX sous Apache-2.0 avec app Mac ; Apple Silicon uniquement, macOS 15 ou plus récent. [Test](/fr/power-local-llm/omlx-review)',
          '**Jan** (v0.8.8, 28 oct. 2026) : App de chat de bureau qui exécute les modèles en local ; à choisir si vous préférez une fenêtre à un terminal. [Test](/fr/power-local-llm/jan-review)',
        ],
      },
      openwebuiAlt: {
        id: 'openwebui-alternatives',
        title: 'Alternatives à Open WebUI',
        content:
          '**Si Open WebUI ne vous convient pas, LibreChat est l’alternative navigateur la plus proche et AnythingLLM celle conçue pour les documents.** Open WebUI utilise une licence BSD-3-Clause modifiée avec une clause de marque. Voir aussi [Meilleures interfaces LLM locales](/fr/local-llms/best-local-llm-frontends).',
        items: [
          '**LibreChat** (v0.8.9, 17 nov. 2026) : Interface de chat auto-hébergée sous licence MIT qui se connecte à des backends locaux comme Ollama. [Test](/fr/power-local-llm/librechat-review)',
          '**LobeHub** (v2.3.12, 26 déc. 2026) : App de chat auto-hébergeable sous la licence personnalisée LobeHub Community License ; lisez la licence avant un usage commercial. [Test](/fr/local-llms/lobechat-review)',
          '**AnythingLLM** (v1.21.0, 11 déc. 2026) : Sous licence MIT ; ajoute un chat de documents sur bureau et web. [Test](/fr/power-local-llm/anythingllm-review)',
          '**Chatbox** (v1.25.0, 11 déc. 2026) : Client multiplateforme léger ; la Community Edition est sous GPL-3.0. [Test](/fr/local-llms/chatbox-review)',
        ],
      },
      pocketpalAlt: {
        id: 'pocketpal-alternatives',
        title: 'Alternatives à PocketPal AI',
        content:
          '**PocketPal AI (gratuit, MIT) est une app mobile open source ; passez à Locally AI pour MLX, à Private LLM pour Siri et Raccourcis, ou à Google AI Edge Gallery pour l’app embarquée de Google.** PocketPal AI fonctionne à partir d’iOS 15.1 et sur Android, et propose dans les versions des stores un achat unique facultatif de PocketPal Plus. Plus de détails dans [Meilleures apps LLM locales pour iPhone](/fr/power-local-llm/best-local-llm-apps-iphone).',
        items: [
          '**Locally AI** (1.67.0, 4 nov. 2026) : Gratuit, par l’équipe LM Studio ; exige iOS 18.1 ou plus récent et utilise Apple MLX. [Test](/fr/power-local-llm/locally-ai-review)',
          '**Private LLM** (1.9.18, 28 oct. 2026) : 5,99 € une fois sur l’App Store français (prix au 13 déc. 2026), iOS 17.0 ou plus récent ; selon le développeur, il fonctionne avec Siri et Raccourcis. [Test](/fr/power-local-llm/private-llm-review)',
          '**Google AI Edge Gallery** (1.0.24, 8 déc. 2026) : App gratuite et open source de Google (Apache-2.0) pour Android 12+ et iOS 17+, avec un téléchargement macOS ; exécute des modèles open source comme Gemma. [Test](/fr/power-local-llm/google-ai-edge-gallery-review)',
          '**⚠️ Avertissement de maintenance : aucune mise à jour depuis le 27 sept. 2024 (plus de 3 mois). Cette app est peut-être abandonnée ; vérifiez avant de vous y fier.**',
          '**MLC Chat** (1.6, 27 sept. 2024) : Gratuit ; l’app iPhone n’a reçu aucune mise à jour depuis le 27 sept. 2024, donc possiblement abandonnée. [Test](/fr/power-local-llm/mlc-chat-review)',
        ],
      },
      otherTools: {
        id: 'other-tools',
        title: 'Moteurs, serveurs et autres options',
        content:
          '**Chercher une alternative revient parfois à changer de couche : le moteur ou le serveur, et non l’application de chat.** Ces outils ne figurent pas dans le tableau des 15 apps.',
        items: [
          '**llama.cpp** (MIT) : le moteur d’inférence derrière de nombreux outils locaux ; son `llama-server` offre une API compatible OpenAI. À choisir pour un contrôle direct. [Explications](/fr/power-local-llm/llama-cpp-explained)',
          '**KoboldCpp** (AGPL-3.0, v1.127.1, 21 déc. 2026) : un seul fichier exécutable pour Windows, Linux et macOS, sans installation. [Test](/fr/power-local-llm/koboldcpp-review)',
          '**LocalAI** (MIT, v5.2.0, 5 déc. 2026) : serveur auto-hébergé avec des API compatibles OpenAI et Anthropic ; le projet qualifie d’expérimental son installateur Windows. [Explications](/fr/power-local-llm/localai-explained)',
          '**vLLM** (Apache-2.0, v0.35.0, 8 déc. 2026) : bibliothèque de service à haut débit pour des serveurs très sollicités, et non une app de chat de bureau. [Explications](/fr/power-local-llm/vllm-explained)',
          '**⚠️ GPT4All n’a reçu aucune mise à jour de son dépôt depuis le 27 mai 2025 (plus de 6 mois).** Le projet est probablement inactif ; vérifiez avant de l’installer. App de bureau sous licence MIT, dernière version v3.10.0 (25 févr. 2025). [Test](/fr/power-local-llm/gpt4all-review)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        items: [
          '**Changer pour des fonctions que l’app actuelle a déjà.** Consultez d’abord le journal des modifications de l’app actuelle ; plusieurs de ces apps publient des versions chaque semaine.',
          '**Ignorer la licence.** MIT, Apache-2.0, GPL-3.0, licences communautaires personnalisées et code fermé donnent des droits différents ; lisez la licence si vous prévoyez un usage commercial.',
          '**Supposer que toute app est entièrement locale.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat et LobeHub peuvent se connecter à des fournisseurs cloud.',
          '**Installer une app inactive.** MLC Chat sur iPhone n’a reçu aucune mise à jour depuis le 27 sept. 2024 ; préférez une app avec une version récente.',
          '**Dupliquer les téléchargements de modèles.** Chaque app peut stocker sa propre copie du même modèle ; supprimez les modèles que vous n’utilisez plus.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Ollama — [ollama.com](https://ollama.com) (dernière version v0.40.22, 5 déc. 2026 ; [notes de version](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (dernière version v0.8.8, 28 oct. 2026 ; [notes de version](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (dernière version Msty Studio 3.0.2, 8 déc. 2026 ; [notes de version](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (dernière version v1.21.0, 11 déc. 2026 ; [notes de version](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (dernière version v0.14.0, 7 déc. 2026 ; [notes de version](https://github.com/open-webui/open-webui/releases)).',
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (dernière version 0.4.31, 9 déc. 2026 ; [notes de version](https://lmstudio.ai/changelog/lmstudio)).',
          'oMLX — [omlx.ai](https://omlx.ai) (dernière version v0.8.5, 4 déc. 2026 ; [notes de version](https://github.com/jundot/omlx/releases)).',
          'LibreChat — [librechat.ai](https://www.librechat.ai) (dernière version v0.8.9, 17 nov. 2026 ; [notes de version](https://github.com/danny-avila/LibreChat/releases)).',
          'LobeHub — [lobehub.com](https://lobehub.com) (dernière version v2.3.12, 26 déc. 2026 ; [notes de version](https://github.com/lobehub/lobehub/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (dernière version v1.25.0, 11 déc. 2026 ; [notes de version](https://github.com/chatboxai/chatbox/releases)).',
          'Locally AI — [lmstudio.ai/locally](https://lmstudio.ai/locally) (dernière version 1.67.0, 4 nov. 2026 ; [notes de version](https://apps.apple.com/us/app/locally-ai/id6741426692)).',
          'Private LLM — [privatellm.app](https://privatellm.app) (dernière version 1.9.18, 28 oct. 2026 ; [notes de version](https://apps.apple.com/app/apple-store/id6448106860)).',
          'Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (dernière version 1.0.24, 8 déc. 2026 ; [notes de version](https://github.com/google-ai-edge/gallery/releases)).',
          'MLC Chat — [llm.mlc.ai](https://llm.mlc.ai) (dernière version 1.6, 27 sept. 2024 ; [notes de version](https://apps.apple.com/us/app/mlc-chat/id6448482937)).',
          'PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (dernière version v1.25.1, 2 déc. 2026 ; [notes de version](https://github.com/a-ghorbani/pocketpal-ai/releases)).',
          'Licence d’Open WebUI — [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui/blob/main/LICENSE) (licence personnalisée avec clause de marque).',
          'Licence de LobeHub — [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub/blob/main/LICENSE) (LobeHub Community License).',
          'README de PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (MIT, achat facultatif de PocketPal Plus dans les versions des stores).',
          'README de Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (Android 12+, iOS 17+, téléchargement macOS).',
          'llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) (MIT ; llama-server avec API compatible OpenAI).',
          'KoboldCpp — [github.com/LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp) (dernière version v1.127.1, 21 déc. 2026 ; [notes de version](https://github.com/LostRuins/koboldcpp/releases)).',
          'LocalAI — [github.com/mudler/LocalAI](https://github.com/mudler/LocalAI) (dernière version v5.2.0, 5 déc. 2026 ; [notes de version](https://github.com/mudler/LocalAI/releases)).',
          'vLLM — [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm) (dernière version v0.35.0, 8 déc. 2026 ; [notes de version](https://github.com/vllm-project/vllm/releases)).',
          'GPT4All — [github.com/nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all) (dernière version v3.10.0, 25 févr. 2025 ; [notes de version](https://github.com/nomic-ai/gpt4all/releases)).',
          'Configuration requise de LM Studio — [lmstudio.ai](https://lmstudio.ai/docs/app/system-requirements).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quelles sont les meilleures alternatives à LM Studio ?',
            a: 'Ollama (ligne de commande et API), Jan (app de chat open source), Msty (offre gratuite, code fermé) et AnythingLLM (chat de documents). LM Studio est lui-même à code fermé et exige Apple Silicon sur Mac. Les options open source de la liste sont Jan, Ollama et AnythingLLM.',
          },
          {
            q: 'Quelles sont les meilleures alternatives à Ollama ?',
            a: 'LM Studio (app graphique avec mode serveur local), oMLX (Apache-2.0, Apple Silicon uniquement, macOS 15+) et Jan (app de chat de bureau).',
          },
          {
            q: 'Quelles sont les meilleures alternatives à Open WebUI ?',
            a: 'LibreChat (MIT, auto-hébergé), LobeHub (licence personnalisée), AnythingLLM (chat de documents) et Chatbox (client léger).',
          },
          {
            q: 'Quelles sont les meilleures alternatives à PocketPal AI ?',
            a: 'Locally AI (gratuit, iOS 18.1+), Private LLM (5,99 € une fois, iOS 17.0+) et Google AI Edge Gallery (gratuit, Android 12+ et iOS 17+). MLC Chat n’a reçu aucune mise à jour sur iPhone depuis le 27 sept. 2024.',
          },
          {
            q: 'Quelle est la meilleure alternative à Google AI Edge Gallery ?',
            a: 'PocketPal AI (gratuit, MIT, iOS et Android) est l’app gratuite la plus proche ; Locally AI est l’option iPhone de l’équipe LM Studio.',
          },
          {
            q: 'Quelle alternative est open source ?',
            a: 'Jan, Ollama (MIT), AnythingLLM (MIT), LibreChat (MIT), oMLX (Apache-2.0), Google AI Edge Gallery (Apache-2.0), PocketPal AI (MIT) et la Community Edition de Chatbox (GPL-3.0). LM Studio, Msty et Private LLM sont à code fermé ; Open WebUI et LobeHub utilisent des licences personnalisées.',
          },
          {
            q: 'Existe-t-il des alternatives à LM Studio pour Mac ?',
            a: 'Oui : Ollama, Jan, Msty, AnythingLLM et oMLX. Pour une comparaison complète sur Mac, voir [Meilleures apps LLM locales pour Mac](/fr/power-local-llm/best-local-llm-apps-mac).',
          },
          {
            q: 'Quelles alternatives fonctionnent sur mobile ?',
            a: 'PocketPal AI, Locally AI, Private LLM et Google AI Edge Gallery. Voir [Meilleures apps LLM locales pour iPhone](/fr/power-local-llm/best-local-llm-apps-iphone) et [Meilleures apps LLM locales pour Android](/fr/power-local-llm/best-local-llm-apps-android).',
          },
          {
            q: 'Puis-je changer sans perdre mes modèles ?',
            a: 'Souvent pas directement : chaque app stocke ses modèles dans son propre dossier. Certaines utilisent des fichiers GGUF que vous pouvez retélécharger ou copier ; consultez la documentation de l’app avant de supprimer quoi que ce soit.',
          },
          {
            q: 'Quelles sont les meilleures alternatives à AnythingLLM ?',
            a: 'Open WebUI et LibreChat pour une interface dans le navigateur ; Jan, LM Studio ou Msty pour une fenêtre de chat sur ordinateur. Avant de changer, comparez les fonctions documentaires de chaque app avec celles que vous utilisez dans AnythingLLM.',
          },
          {
            q: 'Quelles sont les meilleures alternatives à oMLX ?',
            a: 'LM Studio est l’option graphique la plus proche et exécute des modèles MLX sur Apple Silicon ; Ollama convient à la ligne de commande et à l’API ; llama.cpp offre un contrôle direct. oMLX exige Apple Silicon et macOS 15 ou plus récent.',
          },
          {
            q: 'Quelle alternative à Ollama fonctionne sous Windows ?',
            a: 'LM Studio (x64 et ARM), Jan, KoboldCpp (un seul fichier .exe) et llama.cpp fonctionnent sous Windows. oMLX est réservé aux Mac Apple Silicon.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Meilleures apps LLM locales pour Mac](/fr/power-local-llm/best-local-llm-apps-mac) — huit apps Mac comparées.',
          '[Meilleures apps LLM locales pour iPhone](/fr/power-local-llm/best-local-llm-apps-iphone) — apps mobiles en détail.',
          '[Meilleures apps LLM locales pour Android](/fr/power-local-llm/best-local-llm-apps-android) — équivalents Android.',
          '[Meilleures interfaces LLM locales](/fr/local-llms/best-local-llm-frontends) — interfaces de chat navigateur et bureau pour Ollama.',
          '[LM Studio, Jan et GPT4All](/fr/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — comparaison des apps de bureau.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — toutes les apps LLM locales, filtrables par plateforme et licence.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-16',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: '2026年本地LLM应用替代方案：LM Studio、Ollama、Open WebUI和PocketPal AI的备选',
    seoTitle: '2026本地LLM应用替代方案：LM Studio等15款对比',
    intro:
      '如果LM Studio、Ollama、Open WebUI或PocketPal AI不适合你，本文为每一款列出最接近的替代品，并给出费用、许可证、平台，以及取自官方来源的最新版本。内容涵盖15款应用，分为四类：桌面应用、运行时、浏览器界面和手机应用。',
    metaDescription:
      'LM Studio、Ollama、Open WebUI和PocketPal AI的替代品：对比15款本地LLM应用的费用、许可证、平台和最新版本，找到最接近的选择。',
    heroImage: '/images/local-llm-app-alternatives-hero-zh.webp',
    twitterDescription:
      '2026年本地LLM应用替代方案：LM Studio、Ollama、Open WebUI和PocketPal AI各自最接近的选项、许可证、平台与发布日期。',
    audience:
      '已经在用某款本地LLM应用，并想在换用之前对比替代品的用户。',
    readTime: '阅读约10分钟',
    educationalLevel: 'Beginner',
    primaryTerm: '本地LLM应用替代方案',
    targetKeywords: [
      'ollama 替代',
      'anythingllm 替代',
      'omlx 替代',
      'lm studio 替代',
      'ollama 替代',
      'open webui 替代',
      'pocketpal 替代',
      '本地llm应用 替代',
      'google ai edge gallery 替代',
      'lm studio 替代 mac',
      '本地ai 替代',
    ],
    leadAnswerBlock:
      '**最接近的替代品取决于你想改变什么：离开LM Studio选Ollama或Jan，离开Ollama选LM Studio或oMLX，离开Open WebUI选LibreChat或AnythingLLM，离开PocketPal AI选Locally AI、Private LLM或Google AI Edge Gallery。** 下列15款应用均依据官方来源进行对比。',
    quickAnswerTop: {
      zh: {
        question: 'LM Studio、Ollama、Open WebUI和PocketPal AI有哪些最佳替代品？',
        answer:
          'LM Studio最接近的替代品是Ollama（命令行和API）、Jan（开源聊天应用）、Msty和AnythingLLM。Ollama可以试LM Studio（带服务器模式的图形应用）、oMLX（Apple Silicon）或Jan。Open WebUI可用LibreChat、LobeHub、AnythingLLM或Chatbox。手机上的PocketPal AI可用Locally AI、Private LLM或Google AI Edge Gallery。MLC Chat的iPhone版自2024年9月27日起没有更新。',
        bullets: [
          'LM Studio的替代品：Ollama、Jan、Msty、AnythingLLM。',
          'Ollama的替代品：LM Studio、oMLX、Jan。',
          'Open WebUI的替代品：LibreChat、LobeHub、AnythingLLM、Chatbox。',
          'PocketPal AI的替代品：Locally AI、Private LLM、Google AI Edge Gallery、MLC Chat（已停更）。',
          '15款应用中，除MLC Chat（最后更新于2024年9月27日）外，均在近3个月内更新。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '快速事实', anchor: '#quick-facts' },
      { label: '如何选择替代品', anchor: '#which-app' },
      { label: '对比表', anchor: '#comparison-table' },
      { label: 'LM Studio的替代品', anchor: '#lmstudio-alternatives' },
      { label: 'Ollama的替代品', anchor: '#ollama-alternatives' },
      { label: 'Open WebUI的替代品', anchor: '#openwebui-alternatives' },
      { label: 'PocketPal AI的替代品', anchor: '#pocketpal-alternatives' },
      { label: '推理引擎、服务器与其他选择', anchor: '#other-tools' },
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
          '**⚠️ MLC Chat的iPhone版自2024年9月27日起没有更新（超过3个月）。** 它可能已无人维护；依赖前请先确认。',
          '**LM Studio的替代品：** Ollama（命令行、API、MIT）、Jan（开源聊天应用）、Msty（有免费版，闭源）和AnythingLLM（文档聊天，MIT）。',
          '**Ollama的替代品：** LM Studio（带服务器模式的图形应用）、oMLX（仅限Apple Silicon，macOS 15及以上）和Jan。',
          '**Open WebUI的替代品：** LibreChat（MIT）、LobeHub（自定义许可证）、AnythingLLM和Chatbox（社区版为GPL-3.0）。',
          '**PocketPal AI的替代品：** Locally AI（免费，iOS 18.1及以上）、Private LLM（$4.99一次性买断，iOS 17.0及以上）和Google AI Edge Gallery（免费，Android 12及以上、iOS 17及以上）。',
          '**换用前先看许可证。** 许可证从MIT、Apache-2.0到GPL-3.0、自定义社区许可证乃至闭源，各不相同。',
          '**多款应用也能使用云端模型。** Msty、Chatbox、Open WebUI、AnythingLLM、LibreChat和LobeHub可连接云服务商；如果在意隐私，请检查服务商设置。',
          '**没有速度基准测试。** PromptQuorum没有测量这些应用；对比基于官方来源的事实。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**对比的应用：** 15款——Ollama、Jan、Msty、AnythingLLM、Open WebUI、LM Studio、oMLX、LibreChat、LobeHub、Chatbox、Locally AI、Private LLM、Google AI Edge Gallery、MLC Chat、PocketPal AI。',
          '**信息来源：** GitHub发布页、官方更新日志和App Store页面。',
          '**已停更（超过3个月）：** MLC Chat，iPhone版最后更新于2024年9月27日。',
          '**候选版本：** oMLX v0.8.6rc1（2026年12月7日）是候选版本；本页列出的是稳定版v0.8.5。',
          '**平台：** 桌面（Mac、Windows、Linux）、浏览器、iPhone和Android；见对比表。',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '如何选择替代品',
        content:
          '**先确定你想改变的那一件事，再从对应应用的列表里选。** 想要开源许可证：Jan、LibreChat或AnythingLLM。想要图形应用：LM Studio或Jan。想要命令行或API：Ollama。想要浏览器界面：LibreChat或LobeHub。想要手机应用：Locally AI、Private LLM或Google AI Edge Gallery。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '按你想改变的那一件事来选替代品：许可证、界面（窗口、终端或浏览器）、平台或价格。',
          },
          {
            type: 'plain-terms',
            text: '这些应用大多运行相同的模型。区别在于使用方式、费用、许可证和支持的设备。',
          },
        ],
        items: [
          '**选好应用后，要选模型。** Locul 在50项办公任务上测试了14个模型，每项任务运行3次。在由本人口述或给出粗略答复的邮件任务中，至少有一个笔记本电脑级别的模型完成了21项中的18项，而在 Excel 任务中只完成了8项中的2项。[Locul Office AI Benchmark](https://locul.ai/research/office-ai-benchmark/)',
          '**本地模型不是前沿模型。** 在同一测试中，Claude Opus 5.5 完成了全部21项此类邮件任务和全部8项 Excel 任务，GPT-5.4 分别完成了21项中的17项和8项中的7项。本地应用在您自己的设备上运行较小的开放权重模型：提示词在本地处理，可离线使用，也没有按消息计费。ChatGPT 或 Claude 等在线前沿模型规模大得多，处理电子表格等多步骤工作的表现更好，但您的数据会发送给服务提供方。看重隐私、离线使用和成本时选择本地；更看重复杂任务的准确性时选择前沿模型。',
          '**请谨慎解读这些数字。** 它们是 Locul 自己的结果，我们没有复现。测试中大多数笔记本电脑级别的模型运行在云端主机上；只有 Gemma 3 4B 在真实笔记本电脑（16 GB 的 M1 Pro MacBook Pro）上运行，而且只覆盖了16项邮件任务。您的硬件可能得到不同的结果。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '对比表',
        content:
          '**四款原应用及其替代品共15款，按费用、平台和特点对比。** 最新版本见各小节。',
        columns: ['应用', '费用/许可证', '平台', '特点'],
        rows: [
          { '应用': '[Ollama](https://ollama.com)', '费用/许可证': '免费（MIT）', '平台': 'Mac、Windows、Linux', '特点': '命令行与API' },
          { '应用': '[Jan](https://jan.ai)', '费用/许可证': '免费（开源）', '平台': 'Mac、Windows、Linux', '特点': '开源聊天应用' },
          { '应用': '[Msty](https://msty.ai)', '费用/许可证': '免费增值（闭源）', '平台': 'Mac、Windows、Linux', '特点': '多模型聊天' },
          { '应用': '[AnythingLLM](https://anythingllm.com)', '费用/许可证': '免费（MIT）', '平台': 'Mac、Windows、Linux、网页', '特点': '与文档聊天' },
          { '应用': '[Open WebUI](https://openwebui.com)', '费用/许可证': '免费（修改版BSD）', '平台': '浏览器（Docker/pip）', '特点': '浏览器聊天界面' },
          { '应用': '[LM Studio](https://lmstudio.ai)', '费用/许可证': '免费（闭源）', '平台': 'Mac（Apple Silicon）、Windows、Linux', '特点': '图形界面桌面应用' },
          { '应用': '[oMLX](https://omlx.ai)', '费用/许可证': '免费（Apache-2.0）', '平台': 'Mac（Apple Silicon）', '特点': 'MLX推理服务器' },
          { '应用': '[LibreChat](https://www.librechat.ai)', '费用/许可证': '免费（MIT）', '平台': '浏览器（自托管）', '特点': '多用户聊天界面' },
          { '应用': '[LobeHub](https://lobehub.com)', '费用/许可证': '免费（自定义许可证）', '平台': '见lobehub.com', '特点': '聊天框架' },
          { '应用': '[Chatbox](https://chatboxai.app)', '费用/许可证': '免费（GPL-3.0）', '平台': '桌面、网页', '特点': '轻量客户端' },
          { '应用': '[Locally AI](https://lmstudio.ai/locally)', '费用/许可证': '免费', '平台': 'iPhone、iPad（iOS 18.1+）', '特点': 'iPhone上的MLX' },
          { '应用': '[Private LLM](https://privatellm.app)', '费用/许可证': '$4.99一次性', '平台': 'iPhone、iPad、Mac', '特点': 'Siri与快捷指令' },
          { '应用': '[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)', '费用/许可证': '免费（Apache-2.0）', '平台': 'Android 12+、iOS 17+、Mac', '特点': 'Google的端侧应用' },
          { '应用': '[MLC Chat](https://llm.mlc.ai)', '费用/许可证': '免费（开源）', '平台': 'iPhone、Android APK（已停更）', '特点': 'MLC LLM工具链' },
          { '应用': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)', '费用/许可证': '免费（MIT）', '平台': 'iOS 15.1+、Android', '特点': '免费手机应用' },
        ],
        note:
          '平台信息来自官方项目页面和应用商店页面。未公布的要求，表中如实注明。',
      },
      lmstudioAlt: {
        id: 'lmstudio-alternatives',
        title: 'LM Studio的替代品',
        content:
          '**如果LM Studio不合适，对开发者来说Ollama是最接近的替代品，想要开源聊天应用则选Jan。** LM Studio是闭源软件，在Mac上需要Apple Silicon和macOS 14或更高版本。Mac用户还可参阅[Mac最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-mac)。',
        items: [
          '**Ollama**（v0.40.22，2026年12月5日）：MIT许可证的运行时，提供命令行、HTTP API和桌面应用；当其他工具需要本地API时最合适。 [评测](/zh/power-local-llm/ollama-review)',
          '**Jan**（v0.8.8，2026年10月28日）：免费的开源桌面聊天应用；其README列出macOS 13.6或更高版本。 [评测](/zh/power-local-llm/jan-review)',
          '**Msty**（Msty Studio 3.0.2，2026年12月8日）：带免费版的闭源聊天客户端；可同时使用本地模型和云服务商。 [评测](/zh/power-local-llm/msty-review)',
          '**AnythingLLM**（v1.21.0，2026年12月11日）：MIT许可证，内置文档聊天和向量库。 [评测](/zh/power-local-llm/anythingllm-review)',
          '**GreenCube**（0.1.54，2026 年 12 月 11 日）：仅限 Windows 的付费应用（一次性 19.99 欧元，闭源），据开发者称会挑选适合电脑的模型；不想自己选模型时可以考虑。PromptQuorum 未测试。[评测](/power-local-llm/greencube-review)',
        ],
      },
      ollamaAlt: {
        id: 'ollama-alternatives',
        title: 'Ollama的替代品',
        content:
          '**如果Ollama不合适，LM Studio是最接近的图形化替代品，oMLX是Apple原生的替代品。** Ollama采用MIT许可证，通过命令行使用。',
        items: [
          '**LM Studio**（0.4.31，2026年12月9日）：带模型浏览器和本地服务器模式的图形应用；闭源，个人和工作使用均免费（[LM Studio 公告](https://lmstudio.ai/blog/free-for-work)，2025年7月8日）。 [评测](/zh/power-local-llm/lm-studio-review)',
          '**oMLX**（v0.8.5，2026年12月4日）：Apache-2.0的MLX推理服务器，附Mac应用；仅限Apple Silicon，需要macOS 15或更高版本。 [评测](/zh/power-local-llm/omlx-review)',
          '**Jan**（v0.8.8，2026年10月28日）：在本地运行模型的桌面聊天应用；想用窗口而不是终端时选它。 [评测](/zh/power-local-llm/jan-review)',
        ],
      },
      openwebuiAlt: {
        id: 'openwebui-alternatives',
        title: 'Open WebUI的替代品',
        content:
          '**如果Open WebUI不合适，LibreChat是最接近的浏览器型替代品，AnythingLLM则专为文档而建。** Open WebUI采用带品牌条款的修改版BSD-3-Clause许可证。另见[最佳本地LLM前端](/zh/local-llms/best-local-llm-frontends)。',
        items: [
          '**LibreChat**（v0.8.9，2026年11月17日）：MIT许可证的自托管聊天界面，可连接Ollama等本地后端。 [评测](/zh/power-local-llm/librechat-review)',
          '**LobeHub**（v2.3.12，2026年12月26日）：可自托管的聊天应用，采用自定义的LobeHub Community License；商用前请先阅读许可证。 [评测](/zh/local-llms/lobechat-review)',
          '**AnythingLLM**（v1.21.0，2026年12月11日）：MIT许可证；在桌面和网页上增加文档聊天。 [评测](/zh/power-local-llm/anythingllm-review)',
          '**Chatbox**（v1.25.0，2026年12月11日）：轻量级跨平台客户端；社区版为GPL-3.0。 [评测](/zh/local-llms/chatbox-review)',
        ],
      },
      pocketpalAlt: {
        id: 'pocketpal-alternatives',
        title: 'PocketPal AI的替代品',
        content:
          '**PocketPal AI（免费，MIT）是开源手机应用；想用MLX就换Locally AI，想要Siri和快捷指令就换Private LLM，想用Google的端侧应用就换Google AI Edge Gallery。** PocketPal AI支持iOS 15.1及以上和Android，商店版提供可选的一次性PocketPal Plus购买。更多内容见[iPhone最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone)。',
        items: [
          '**Locally AI**（1.67.0，2026年11月4日）：免费，由LM Studio团队开发；需要iOS 18.1或更高版本，使用Apple MLX。 [评测](/zh/power-local-llm/locally-ai-review)',
          '**Private LLM**（1.9.18，2026年10月28日）：美国App Store上$4.99一次性买断（2026年12月13日价格），需要iOS 17.0或更高版本；开发者称其支持Siri和快捷指令。 [评测](/zh/power-local-llm/private-llm-review)',
          '**Google AI Edge Gallery**（1.0.24，2026年12月8日）：Google的免费开源应用（Apache-2.0），支持Android 12及以上和iOS 17及以上，另有macOS下载；可运行Gemma等开源模型。 [评测](/zh/power-local-llm/google-ai-edge-gallery-review)',
          '**⚠️ 维护警告：自2024年9月27日起没有更新（超过3个月）。该应用可能已无人维护；依赖前请先确认。**',
          '**MLC Chat**（1.6，2024年9月27日）：免费；iPhone版自2024年9月27日起没有更新，可能已无人维护。 [评测](/zh/power-local-llm/mlc-chat-review)',
        ],
      },
      otherTools: {
        id: 'other-tools',
        title: '推理引擎、服务器与其他选择',
        content:
          '**有时寻找替代品，真正要换的是另一层：推理引擎或服务器，而不是聊天应用。** 以下工具不在上面15款应用的对比表中。',
        items: [
          '**llama.cpp**（MIT）：许多本地工具背后的推理引擎，其`llama-server`提供兼容OpenAI的API。适合需要直接精细控制的用户。 [详解](/zh/power-local-llm/llama-cpp-explained)',
          '**KoboldCpp**（AGPL-3.0，v1.127.1，2026年12月21日）：单个可执行文件，支持Windows、Linux和macOS，无需安装。 [评测](/zh/power-local-llm/koboldcpp-review)',
          '**LocalAI**（MIT，v5.2.0，2026年12月5日）：自托管服务器，提供兼容OpenAI和Anthropic的API；项目将桌面应用的Windows安装程序标为实验性。 [详解](/zh/power-local-llm/localai-explained)',
          '**vLLM**（Apache-2.0，v0.35.0，2026年12月8日）：面向高并发服务器的高吞吐推理服务库，不是桌面聊天应用。 [详解](/zh/power-local-llm/vllm-explained)',
          '**⚠️ GPT4All的代码仓库自2025年5月27日起没有更新（超过6个月）。** 该项目很可能已停滞，安装前请先确认。MIT许可的桌面应用，最新版本v3.10.0（2025年2月25日）。 [评测](/zh/power-local-llm/gpt4all-review)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        items: [
          '**只为当前应用已有的功能而换。** 先查看当前应用的更新日志；其中好几款每周都会发布新版本。',
          '**忽略许可证。** MIT、Apache-2.0、GPL-3.0、自定义社区许可证和闭源所赋予的权利各不相同；打算商用的话请阅读许可证。',
          '**以为每款应用都完全在本地运行。** Msty、Chatbox、Open WebUI、AnythingLLM、LibreChat和LobeHub也可以连接云服务商。',
          '**安装已停更的应用。** iPhone版MLC Chat自2024年9月27日起没有更新；请优先选择近期有发布的应用。',
          '**重复下载模型。** 每款应用可能各存一份相同的模型；请删除不再使用的模型。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'Ollama——[ollama.com](https://ollama.com)（最新版本v0.40.22，2026年12月5日；[发布说明](https://github.com/ollama/ollama/releases)）。',
          'Jan——[jan.ai](https://jan.ai)（最新版本v0.8.8，2026年10月28日；[发布说明](https://github.com/janhq/jan/releases)）。',
          'Msty——[msty.ai](https://msty.ai)（最新版本Msty Studio 3.0.2，2026年12月8日；[发布说明](https://msty.ai/changelog)）。',
          'AnythingLLM——[anythingllm.com](https://anythingllm.com)（最新版本v1.21.0，2026年12月11日；[发布说明](https://github.com/Mintplex-Labs/anything-llm/releases)）。',
          'Open WebUI——[openwebui.com](https://openwebui.com)（最新版本v0.14.0，2026年12月7日；[发布说明](https://github.com/open-webui/open-webui/releases)）。',
          'LM Studio——[lmstudio.ai](https://lmstudio.ai)（最新版本0.4.31，2026年12月9日；[发布说明](https://lmstudio.ai/changelog/lmstudio)）。',
          'oMLX——[omlx.ai](https://omlx.ai)（最新版本v0.8.5，2026年12月4日；[发布说明](https://github.com/jundot/omlx/releases)）。',
          'LibreChat——[librechat.ai](https://www.librechat.ai)（最新版本v0.8.9，2026年11月17日；[发布说明](https://github.com/danny-avila/LibreChat/releases)）。',
          'LobeHub——[lobehub.com](https://lobehub.com)（最新版本v2.3.12，2026年12月26日；[发布说明](https://github.com/lobehub/lobehub/releases)）。',
          'Chatbox——[chatboxai.app](https://chatboxai.app)（最新版本v1.25.0，2026年12月11日；[发布说明](https://github.com/chatboxai/chatbox/releases)）。',
          'Locally AI——[lmstudio.ai/locally](https://lmstudio.ai/locally)（最新版本1.67.0，2026年11月4日；[发布说明](https://apps.apple.com/us/app/locally-ai/id6741426692)）。',
          'Private LLM——[privatellm.app](https://privatellm.app)（最新版本1.9.18，2026年10月28日；[发布说明](https://apps.apple.com/app/apple-store/id6448106860)）。',
          'Google AI Edge Gallery——[github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery)（最新版本1.0.24，2026年12月8日；[发布说明](https://github.com/google-ai-edge/gallery/releases)）。',
          'MLC Chat——[llm.mlc.ai](https://llm.mlc.ai)（最新版本1.6，2024年9月27日；[发布说明](https://apps.apple.com/us/app/mlc-chat/id6448482937)）。',
          'PocketPal AI——[github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)（最新版本v1.25.1，2026年12月2日；[发布说明](https://github.com/a-ghorbani/pocketpal-ai/releases)）。',
          'Open WebUI许可证——[github.com/open-webui/open-webui](https://github.com/open-webui/open-webui/blob/main/LICENSE)（带品牌条款的自定义许可证）。',
          'LobeHub许可证——[github.com/lobehub/lobehub](https://github.com/lobehub/lobehub/blob/main/LICENSE)（LobeHub Community License）。',
          'PocketPal AI README——[github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)（MIT，商店版提供可选的PocketPal Plus购买）。',
          'Google AI Edge Gallery README——[github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery)（Android 12及以上、iOS 17及以上、macOS下载）。',
          'llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)（MIT；llama-server提供兼容OpenAI的API）。',
          'KoboldCpp — [github.com/LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp)（最新版本v1.127.1，2026年12月21日，[发布说明](https://github.com/LostRuins/koboldcpp/releases)）。',
          'LocalAI — [github.com/mudler/LocalAI](https://github.com/mudler/LocalAI)（最新版本v5.2.0，2026年12月5日，[发布说明](https://github.com/mudler/LocalAI/releases)）。',
          'vLLM — [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm)（最新版本v0.35.0，2026年12月8日，[发布说明](https://github.com/vllm-project/vllm/releases)）。',
          'GPT4All — [github.com/nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all)（最新版本v3.10.0，2025年2月25日，[发布说明](https://github.com/nomic-ai/gpt4all/releases)）。',
          'LM Studio系统要求 — [lmstudio.ai](https://lmstudio.ai/docs/app/system-requirements)。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LM Studio有哪些最佳替代品？',
            a: 'Ollama（命令行和API）、Jan（开源聊天应用）、Msty（有免费版，闭源）和AnythingLLM（文档聊天）。LM Studio本身是闭源软件，在Mac上需要Apple Silicon。列表中的开源选择是Jan、Ollama和AnythingLLM。',
          },
          {
            q: 'Ollama有哪些最佳替代品？',
            a: 'LM Studio（带本地服务器模式的图形应用）、oMLX（Apache-2.0，仅限Apple Silicon，macOS 15及以上）和Jan（桌面聊天应用）。',
          },
          {
            q: 'Open WebUI有哪些最佳替代品？',
            a: 'LibreChat（MIT，自托管）、LobeHub（自定义许可证）、AnythingLLM（文档聊天）和Chatbox（轻量客户端）。',
          },
          {
            q: 'PocketPal AI有哪些最佳替代品？',
            a: 'Locally AI（免费，iOS 18.1及以上）、Private LLM（$4.99一次性，iOS 17.0及以上）和Google AI Edge Gallery（免费，Android 12及以上、iOS 17及以上）。MLC Chat的iPhone版自2024年9月27日起没有更新。',
          },
          {
            q: 'Google AI Edge Gallery最好的替代品是什么？',
            a: 'PocketPal AI（免费，MIT，支持iOS和Android）是最接近的免费应用；Locally AI是LM Studio团队的iPhone选项。',
          },
          {
            q: '哪些替代品是开源的？',
            a: 'Jan、Ollama（MIT）、AnythingLLM（MIT）、LibreChat（MIT）、oMLX（Apache-2.0）、Google AI Edge Gallery（Apache-2.0）、PocketPal AI（MIT）和Chatbox社区版（GPL-3.0）。LM Studio、Msty和Private LLM是闭源；Open WebUI和LobeHub使用自定义许可证。',
          },
          {
            q: 'Mac上有LM Studio的替代品吗？',
            a: '有：Ollama、Jan、Msty、AnythingLLM和oMLX。完整的Mac对比见[Mac最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-mac)。',
          },
          {
            q: '哪些替代品能在手机上使用？',
            a: 'PocketPal AI、Locally AI、Private LLM和Google AI Edge Gallery。参阅[iPhone最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone)和[Android最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-android)。',
          },
          {
            q: '换用后我的模型会丢失吗？',
            a: '通常无法直接沿用：每款应用把模型保存在各自的文件夹中。部分应用使用GGUF文件，可以重新下载或复制；删除任何内容前请先查阅应用文档。',
          },
          {
            q: 'AnythingLLM有哪些替代品？',
            a: '需要浏览器界面可选Open WebUI和LibreChat；需要桌面聊天窗口可选Jan、LM Studio或Msty。更换前请对照各应用的文档功能是否满足你在AnythingLLM中的用法。',
          },
          {
            q: 'oMLX有哪些替代品？',
            a: 'LM Studio是最接近的图形界面选择，可在Apple Silicon上运行MLX模型；Ollama适合命令行和API；llama.cpp提供直接控制。oMLX本身需要Apple Silicon和macOS 15或更高版本。',
          },
          {
            q: 'Windows上可以用哪些Ollama替代品？',
            a: 'LM Studio（x64和ARM）、Jan、KoboldCpp（单个.exe文件）和llama.cpp都可在Windows上运行。oMLX仅支持Apple Silicon Mac。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Mac最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-mac)——八款Mac应用对比。',
          '[iPhone最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone)——手机应用详解。',
          '[Android最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-android)——Android版对应指南。',
          '[最佳本地LLM前端](/zh/local-llms/best-local-llm-frontends)——适用于Ollama的浏览器和桌面聊天界面。',
          '[LM Studio、Jan与GPT4All对比](/zh/power-local-llm/lm-studio-vs-jan-vs-gpt4all)——桌面应用对比。',
          '[本地LLM软件目录](/zh/directory)——所有本地LLM应用，可按平台和许可证筛选。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-16',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Alternativas a las apps de LLM local en 2026: opciones para LM Studio, Ollama, Open WebUI y PocketPal AI',
    seoTitle: 'Alternativas a Ollama y LM Studio 2026: 15 apps de LLM',
    intro:
      'Si LM Studio, Ollama, Open WebUI o PocketPal AI no encaja, esta guía recoge las alternativas más cercanas a cada uno, con coste, licencia, plataforma y la última versión leída en su fuente oficial. Cubre 15 apps en cuatro grupos: apps de escritorio, runtimes, interfaces de navegador y apps de móvil.',
    metaDescription:
      'Alternativas a LM Studio, Ollama, Open WebUI y PocketPal AI: 15 apps de LLM local comparadas por coste, licencia, plataforma y última versión.',
    heroImage: '/images/local-llm-app-alternatives-hero-es.webp',
    twitterDescription:
      'Alternativas a apps de LLM local 2026: LM Studio, Ollama, Open WebUI y PocketPal AI, con las opciones más cercanas, licencia, plataforma y fecha de versión.',
    audience:
      'Usuarios que ya conocen una app de LLM local y quieren compararla con alternativas antes de cambiar.',
    readTime: '10 min de lectura',
    educationalLevel: 'Beginner',
    primaryTerm: 'alternativas a apps de LLM local',
    targetKeywords: [
      'alternativas a ollama',
      'alternativa a ollama',
      'alternativas a lm studio',
      'alternativas a lm studio',
      'alternativas a ollama',
      'alternativas a open webui',
      'alternativas a pocketpal',
      'alternativas apps llm local',
      'alternativa a google ai edge gallery',
      'alternativas a lm studio mac',
      'alternativa ia local',
    ],
    leadAnswerBlock:
      '**La alternativa más cercana depende de lo que quieras cambiar: Ollama o Jan si dejas LM Studio, LM Studio u oMLX si dejas Ollama, LibreChat o AnythingLLM si dejas Open WebUI, y Locally AI, Private LLM o Google AI Edge Gallery si dejas PocketPal AI.** Las 15 apps de abajo se comparan con fuentes oficiales.',
    quickAnswerTop: {
      es: {
        question: '¿Cuáles son las mejores alternativas a LM Studio, Ollama, Open WebUI y PocketPal AI?',
        answer:
          'Para LM Studio, las más cercanas son Ollama (línea de comandos y API), Jan (app de chat de código abierto), Msty y AnythingLLM. Para Ollama, prueba LM Studio (app gráfica con modo servidor), oMLX (Apple Silicon) o Jan. Para Open WebUI, usa LibreChat, LobeHub, AnythingLLM o Chatbox. Para PocketPal AI en el móvil, usa Locally AI, Private LLM o Google AI Edge Gallery. MLC Chat no ha recibido ninguna actualización en iPhone desde el 27 sep 2024.',
        bullets: [
          'Alternativas a LM Studio: Ollama, Jan, Msty, AnythingLLM.',
          'Alternativas a Ollama: LM Studio, oMLX, Jan.',
          'Alternativas a Open WebUI: LibreChat, LobeHub, AnythingLLM, Chatbox.',
          'Alternativas a PocketPal AI: Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat (abandonada).',
          'Las 15 apps se actualizaron en los últimos 3 meses, salvo MLC Chat (última actualización el 27 sep 2024).',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Cómo elegir una alternativa', anchor: '#which-app' },
      { label: 'Tabla comparativa', anchor: '#comparison-table' },
      { label: 'Alternativas a LM Studio', anchor: '#lmstudio-alternatives' },
      { label: 'Alternativas a Ollama', anchor: '#ollama-alternatives' },
      { label: 'Alternativas a Open WebUI', anchor: '#openwebui-alternatives' },
      { label: 'Alternativas a PocketPal AI', anchor: '#pocketpal-alternatives' },
      { label: 'Motores, servidores y otras opciones', anchor: '#other-tools' },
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
          '**⚠️ MLC Chat no ha recibido ninguna actualización en iPhone desde el 27 sep 2024 (más de 3 meses).** Puede estar abandonada; compruébalo antes de depender de ella.',
          '**Alternativas a LM Studio:** Ollama (línea de comandos, API, MIT), Jan (app de chat de código abierto), Msty (nivel gratuito, código cerrado) y AnythingLLM (chat de documentos, MIT).',
          '**Alternativas a Ollama:** LM Studio (app gráfica con modo servidor), oMLX (solo Apple Silicon, macOS 15+) y Jan.',
          '**Alternativas a Open WebUI:** LibreChat (MIT), LobeHub (licencia propia), AnythingLLM y Chatbox (Community Edition bajo GPL-3.0).',
          '**Alternativas a PocketPal AI:** Locally AI (gratuita, iOS 18.1+), Private LLM (5,99 € pago único, iOS 17.0+) y Google AI Edge Gallery (gratuita, Android 12+ e iOS 17+).',
          '**Revisa la licencia antes de cambiar.** Las licencias van desde MIT y Apache-2.0 hasta GPL-3.0, licencias comunitarias propias y código cerrado.',
          '**Varias apps también pueden usar modelos en la nube.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat y LobeHub pueden conectarse a proveedores en la nube; revisa el ajuste del proveedor si la privacidad importa.',
          '**Sin benchmarks de velocidad.** PromptQuorum no midió estas apps; la comparación usa datos de fuentes oficiales.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Apps comparadas:** 15 — Ollama, Jan, Msty, AnythingLLM, Open WebUI, LM Studio, oMLX, LibreChat, LobeHub, Chatbox, Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat, PocketPal AI.',
          '**Origen de los datos:** versiones de GitHub, registros de cambios oficiales y fichas de App Store.',
          '**Abandonada (más de 3 meses):** MLC Chat, última actualización en iPhone el 27 sep 2024.',
          '**Versiones candidatas:** oMLX v0.8.6rc1 (7 dic 2026) es una versión candidata; esta página indica la estable v0.8.5.',
          '**Plataformas:** escritorio (Mac, Windows, Linux), navegador, iPhone y Android; consulta la tabla.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Cómo elegir una alternativa',
        content:
          '**Nombra lo único que quieres cambiar y elige de la lista de esa app.** Licencia de código abierto: Jan, LibreChat o AnythingLLM. App gráfica: LM Studio o Jan. Línea de comandos o API: Ollama. Interfaz de navegador: LibreChat o LobeHub. App de móvil: Locally AI, Private LLM o Google AI Edge Gallery.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Elige la alternativa según lo único que quieres cambiar: licencia, interfaz (ventana, terminal o navegador), plataforma o precio.',
          },
          {
            type: 'plain-terms',
            text: 'La mayoría de estas apps ejecutan los mismos modelos. Se diferencian en cómo las usas, cuánto cuestan, qué licencia tienen y qué dispositivos admiten.',
          },
        ],
        items: [
          '**Después de la app, elige el modelo.** Locul probó 14 modelos en 50 tareas de oficina, con 3 ejecuciones cada una. En las tareas de correo en las que la persona dicta o da una respuesta aproximada, al menos un modelo del tamaño de un portátil resolvió 18 de 21, pero en las tareas de Excel solo 2 de 8. [Locul Office AI Benchmark](https://locul.ai/research/office-ai-benchmark/)',
          '**Los modelos locales no son modelos de frontera.** En la misma prueba, Claude Opus 5.5 resolvió las 21 tareas de correo y las 8 de Excel, y GPT-5.4 resolvió 17 de 21 y 7 de 8. Las apps locales ejecutan modelos de pesos abiertos más pequeños en tu propio dispositivo: tus peticiones se procesan localmente, funciona sin conexión y no hay tarifa por mensaje. Los modelos de frontera en línea, como ChatGPT o Claude, son mucho más grandes y manejan mejor el trabajo de varios pasos, como las hojas de cálculo, pero tus datos se envían al proveedor. Elige local por privacidad, uso sin conexión y coste; elige un modelo de frontera cuando la precisión en tareas complejas importe más.',
          '**Lee las cifras con cuidado.** Son resultados propios de Locul, que no hemos reproducido. La mayoría de los modelos del tamaño de un portátil se ejecutaron en servidores en la nube; solo Gemma 3 4B se ejecutó en un portátil real (un MacBook Pro M1 Pro de 16 GB) y cubrió únicamente 16 tareas de correo. Tu hardware puede dar resultados distintos.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa',
        content:
          '**Las 15 apps (las cuatro originales y sus alternativas) comparadas por coste, plataforma y especialidad.** Las últimas versiones aparecen en cada sección.',
        columns: ['App', 'Coste / licencia', 'Plataformas', 'Conocida por'],
        rows: [
          { 'App': '[Ollama](https://ollama.com)', 'Coste / licencia': 'Gratis (MIT)', 'Plataformas': 'Mac, Windows, Linux', 'Conocida por': 'Línea de comandos y API' },
          { 'App': '[Jan](https://jan.ai)', 'Coste / licencia': 'Gratis (código abierto)', 'Plataformas': 'Mac, Windows, Linux', 'Conocida por': 'Chat de código abierto' },
          { 'App': '[Msty](https://msty.ai)', 'Coste / licencia': 'Freemium (código cerrado)', 'Plataformas': 'Mac, Windows, Linux', 'Conocida por': 'Chat multimodelo' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Coste / licencia': 'Gratis (MIT)', 'Plataformas': 'Mac, Windows, Linux, web', 'Conocida por': 'Chat con documentos' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Coste / licencia': 'Gratis (BSD modificada)', 'Plataformas': 'Navegador (Docker/pip)', 'Conocida por': 'Chat en el navegador' },
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Coste / licencia': 'Gratis (código cerrado)', 'Plataformas': 'Mac (Apple Silicon), Windows, Linux', 'Conocida por': 'App gráfica de escritorio' },
          { 'App': '[oMLX](https://omlx.ai)', 'Coste / licencia': 'Gratis (Apache-2.0)', 'Plataformas': 'Mac (Apple Silicon)', 'Conocida por': 'Servidor de inferencia MLX' },
          { 'App': '[LibreChat](https://www.librechat.ai)', 'Coste / licencia': 'Gratis (MIT)', 'Plataformas': 'Navegador (autoalojada)', 'Conocida por': 'Chat multiusuario' },
          { 'App': '[LobeHub](https://lobehub.com)', 'Coste / licencia': 'Gratis (licencia propia)', 'Plataformas': 'Ver lobehub.com', 'Conocida por': 'Framework de chat' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Coste / licencia': 'Gratis (GPL-3.0)', 'Plataformas': 'Escritorio, web', 'Conocida por': 'Cliente ligero' },
          { 'App': '[Locally AI](https://lmstudio.ai/locally)', 'Coste / licencia': 'Gratis', 'Plataformas': 'iPhone, iPad (iOS 18.1+)', 'Conocida por': 'MLX en iPhone' },
          { 'App': '[Private LLM](https://privatellm.app)', 'Coste / licencia': '5,99 € pago único', 'Plataformas': 'iPhone, iPad, Mac', 'Conocida por': 'Siri y Atajos' },
          { 'App': '[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)', 'Coste / licencia': 'Gratis (Apache-2.0)', 'Plataformas': 'Android 12+, iOS 17+, Mac', 'Conocida por': 'App on-device de Google' },
          { 'App': '[MLC Chat](https://llm.mlc.ai)', 'Coste / licencia': 'Gratis (código abierto)', 'Plataformas': 'iPhone, APK de Android (abandonada)', 'Conocida por': 'Toolchain de MLC LLM' },
          { 'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)', 'Coste / licencia': 'Gratis (MIT)', 'Plataformas': 'iOS 15.1+, Android', 'Conocida por': 'App gratuita para móvil' },
        ],
        note:
          'Las plataformas proceden de las páginas oficiales de los proyectos y de las fichas de las tiendas. Cuando un requisito no se publica, la tabla lo dice.',
      },
      lmstudioAlt: {
        id: 'lmstudio-alternatives',
        title: 'Alternativas a LM Studio',
        content:
          '**Si LM Studio no encaja, Ollama es la alternativa más cercana para desarrolladores y Jan para una app de chat de código abierto.** LM Studio es de código cerrado y, en Mac, requiere Apple Silicon y macOS 14 o posterior. Los usuarios de Mac también pueden ver [Mejores apps de LLM local para Mac](/es/power-local-llm/best-local-llm-apps-mac).',
        items: [
          '**Ollama** (v0.40.22, 5 dic 2026): Runtime con licencia MIT con línea de comandos, API HTTP y app de escritorio; ideal cuando otras herramientas necesitan una API local. [Reseña](/es/power-local-llm/ollama-review)',
          '**Jan** (v0.8.8, 28 oct 2026): App de chat de escritorio gratuita y de código abierto; su README indica macOS 13.6 o posterior. [Reseña](/es/power-local-llm/jan-review)',
          '**Msty** (Msty Studio 3.0.2, 8 dic 2026): Cliente de chat de código cerrado con nivel gratuito; puede usar modelos locales y proveedores en la nube. [Reseña](/es/power-local-llm/msty-review)',
          '**AnythingLLM** (v1.21.0, 11 dic 2026): App con licencia MIT con chat de documentos integrado y almacén de vectores incluido. [Reseña](/es/power-local-llm/anythingllm-review)',
          '**GreenCube** (0.1.54, 11 dic 2026): aplicación de pago solo para Windows (19,99 € una vez, código cerrado) que, según el desarrollador, elige un modelo adecuado para el PC; conviene si no quieres elegirlo tú. No probada por PromptQuorum. [Análisis](/power-local-llm/greencube-review)',
        ],
      },
      ollamaAlt: {
        id: 'ollama-alternatives',
        title: 'Alternativas a Ollama',
        content:
          '**Si Ollama no encaja, LM Studio es la alternativa gráfica más cercana y oMLX la nativa de Apple.** Ollama tiene licencia MIT y funciona desde la línea de comandos.',
        items: [
          '**LM Studio** (0.4.31, 9 dic 2026): App gráfica con explorador de modelos y modo servidor local; código cerrado, gratuita para uso personal y profesional ([anuncio de LM Studio](https://lmstudio.ai/blog/free-for-work), 8 de julio de 2025). [Reseña](/es/power-local-llm/lm-studio-review)',
          '**oMLX** (v0.8.5, 4 dic 2026): Servidor de inferencia MLX con licencia Apache-2.0 y app para Mac; solo Apple Silicon, macOS 15 o posterior. [Reseña](/es/power-local-llm/omlx-review)',
          '**Jan** (v0.8.8, 28 oct 2026): App de chat de escritorio que ejecuta modelos en local; elígela si prefieres una ventana a una terminal. [Reseña](/es/power-local-llm/jan-review)',
        ],
      },
      openwebuiAlt: {
        id: 'openwebui-alternatives',
        title: 'Alternativas a Open WebUI',
        content:
          '**Si Open WebUI no encaja, LibreChat es la alternativa de navegador más cercana y AnythingLLM la pensada para documentos.** Open WebUI usa una licencia BSD-3-Clause modificada con una cláusula de marca. Consulta también [Mejores interfaces para LLM local](/es/local-llms/best-local-llm-frontends).',
        items: [
          '**LibreChat** (v0.8.9, 17 nov 2026): Interfaz de chat autoalojada con licencia MIT que se conecta a backends locales como Ollama. [Reseña](/es/power-local-llm/librechat-review)',
          '**LobeHub** (v2.3.12, 26 dic 2026): App de chat autoalojable con la licencia propia LobeHub Community License; lee la licencia antes de un uso comercial. [Reseña](/es/local-llms/lobechat-review)',
          '**AnythingLLM** (v1.21.0, 11 dic 2026): Con licencia MIT; añade chat de documentos en escritorio y web. [Reseña](/es/power-local-llm/anythingllm-review)',
          '**Chatbox** (v1.25.0, 11 dic 2026): Cliente multiplataforma ligero; la Community Edition es GPL-3.0. [Reseña](/es/local-llms/chatbox-review)',
        ],
      },
      pocketpalAlt: {
        id: 'pocketpal-alternatives',
        title: 'Alternativas a PocketPal AI',
        content:
          '**PocketPal AI (gratuita, MIT) es una app de móvil de código abierto; cambia a Locally AI para MLX, a Private LLM para Siri y Atajos, o a Google AI Edge Gallery para la app on-device de Google.** PocketPal AI funciona desde iOS 15.1 y en Android, y ofrece en las versiones de las tiendas una compra única opcional de PocketPal Plus. Más en [Mejores apps de LLM local para iPhone](/es/power-local-llm/best-local-llm-apps-iphone).',
        items: [
          '**Locally AI** (1.67.0, 4 nov 2026): Gratuita, del equipo de LM Studio; requiere iOS 18.1 o posterior y usa Apple MLX. [Reseña](/es/power-local-llm/locally-ai-review)',
          '**Private LLM** (1.9.18, 28 oct 2026): 5,99 € pago único en la App Store de España (precio a 13 dic 2026), iOS 17.0 o posterior; según el desarrollador, funciona con Siri y Atajos. [Reseña](/es/power-local-llm/private-llm-review)',
          '**Google AI Edge Gallery** (1.0.24, 8 dic 2026): App gratuita y de código abierto de Google (Apache-2.0) para Android 12+ e iOS 17+, con descarga para macOS; ejecuta modelos de código abierto como Gemma. [Reseña](/es/power-local-llm/google-ai-edge-gallery-review)',
          '**⚠️ Aviso de mantenimiento: sin actualizaciones desde el 27 sep 2024 (más de 3 meses). Esta app puede estar abandonada; compruébalo antes de depender de ella.**',
          '**MLC Chat** (1.6, 27 sep 2024): Gratuita; la app de iPhone no recibe actualizaciones desde el 27 sep 2024, así que puede estar abandonada. [Reseña](/es/power-local-llm/mlc-chat-review)',
        ],
      },
      otherTools: {
        id: 'other-tools',
        title: 'Motores, servidores y otras opciones',
        content:
          '**A veces, buscar una alternativa significa cambiar de capa: el motor o el servidor, no la app de chat.** Estas herramientas no están en la tabla de las 15 apps.',
        items: [
          '**llama.cpp** (MIT): el motor de inferencia detrás de muchas herramientas locales; su `llama-server` ofrece una API compatible con OpenAI. Elígelo si quieres control directo. [Explicación](/es/power-local-llm/llama-cpp-explained)',
          '**KoboldCpp** (AGPL-3.0, v1.127.1, 21 dic 2026): un único ejecutable para Windows, Linux y macOS, sin instalación. [Reseña](/es/power-local-llm/koboldcpp-review)',
          '**LocalAI** (MIT, v5.2.0, 5 dic 2026): servidor autoalojado con API compatibles con OpenAI y Anthropic; el proyecto marca como experimental su instalador para Windows. [Explicación](/es/power-local-llm/localai-explained)',
          '**vLLM** (Apache-2.0, v0.35.0, 8 dic 2026): biblioteca de servicio de alto rendimiento para servidores con muchas peticiones, no una app de chat de escritorio. [Explicación](/es/power-local-llm/vllm-explained)',
          '**⚠️ GPT4All no actualiza su repositorio desde el 27 may 2025 (más de 6 meses).** Es probable que el proyecto esté inactivo; compruébalo antes de instalarlo. App de escritorio con licencia MIT, última versión v3.10.0 (25 feb 2025). [Reseña](/es/power-local-llm/gpt4all-review)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Cambiar solo por funciones que la app actual ya tiene.** Revisa primero el registro de cambios de la app actual; varias de estas apps publican versiones cada semana.',
          '**Ignorar la licencia.** MIT, Apache-2.0, GPL-3.0, licencias comunitarias propias y código cerrado otorgan derechos distintos; lee la licencia si piensas en un uso comercial.',
          '**Suponer que toda app es totalmente local.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat y LobeHub pueden conectarse a proveedores en la nube.',
          '**Instalar una app abandonada.** MLC Chat en iPhone no recibe actualizaciones desde el 27 sep 2024; prefiere una app con una versión reciente.',
          '**Duplicar las descargas de modelos.** Cada app puede guardar su propia copia del mismo modelo; elimina los modelos que ya no uses.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Ollama — [ollama.com](https://ollama.com) (última versión v0.40.22, 5 dic 2026; [notas de la versión](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (última versión v0.8.8, 28 oct 2026; [notas de la versión](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (última versión Msty Studio 3.0.2, 8 dic 2026; [notas de la versión](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (última versión v1.21.0, 11 dic 2026; [notas de la versión](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (última versión v0.14.0, 7 dic 2026; [notas de la versión](https://github.com/open-webui/open-webui/releases)).',
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (última versión 0.4.31, 9 dic 2026; [notas de la versión](https://lmstudio.ai/changelog/lmstudio)).',
          'oMLX — [omlx.ai](https://omlx.ai) (última versión v0.8.5, 4 dic 2026; [notas de la versión](https://github.com/jundot/omlx/releases)).',
          'LibreChat — [librechat.ai](https://www.librechat.ai) (última versión v0.8.9, 17 nov 2026; [notas de la versión](https://github.com/danny-avila/LibreChat/releases)).',
          'LobeHub — [lobehub.com](https://lobehub.com) (última versión v2.3.12, 26 dic 2026; [notas de la versión](https://github.com/lobehub/lobehub/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (última versión v1.25.0, 11 dic 2026; [notas de la versión](https://github.com/chatboxai/chatbox/releases)).',
          'Locally AI — [lmstudio.ai/locally](https://lmstudio.ai/locally) (última versión 1.67.0, 4 nov 2026; [notas de la versión](https://apps.apple.com/us/app/locally-ai/id6741426692)).',
          'Private LLM — [privatellm.app](https://privatellm.app) (última versión 1.9.18, 28 oct 2026; [notas de la versión](https://apps.apple.com/app/apple-store/id6448106860)).',
          'Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (última versión 1.0.24, 8 dic 2026; [notas de la versión](https://github.com/google-ai-edge/gallery/releases)).',
          'MLC Chat — [llm.mlc.ai](https://llm.mlc.ai) (última versión 1.6, 27 sep 2024; [notas de la versión](https://apps.apple.com/us/app/mlc-chat/id6448482937)).',
          'PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (última versión v1.25.1, 2 dic 2026; [notas de la versión](https://github.com/a-ghorbani/pocketpal-ai/releases)).',
          'Licencia de Open WebUI — [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui/blob/main/LICENSE) (licencia propia con cláusula de marca).',
          'Licencia de LobeHub — [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub/blob/main/LICENSE) (LobeHub Community License).',
          'README de PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (MIT, compra opcional de PocketPal Plus en las versiones de las tiendas).',
          'README de Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (Android 12+, iOS 17+, descarga para macOS).',
          'llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) (MIT; llama-server con API compatible con OpenAI).',
          'KoboldCpp — [github.com/LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp) (última versión v1.127.1, 21 dic 2026; [notas de la versión](https://github.com/LostRuins/koboldcpp/releases)).',
          'LocalAI — [github.com/mudler/LocalAI](https://github.com/mudler/LocalAI) (última versión v5.2.0, 5 dic 2026; [notas de la versión](https://github.com/mudler/LocalAI/releases)).',
          'vLLM — [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm) (última versión v0.35.0, 8 dic 2026; [notas de la versión](https://github.com/vllm-project/vllm/releases)).',
          'GPT4All — [github.com/nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all) (última versión v3.10.0, 25 feb 2025; [notas de la versión](https://github.com/nomic-ai/gpt4all/releases)).',
          'Requisitos de LM Studio — [lmstudio.ai](https://lmstudio.ai/docs/app/system-requirements).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuáles son las mejores alternativas a LM Studio?',
            a: 'Ollama (línea de comandos y API), Jan (app de chat de código abierto), Msty (nivel gratuito, código cerrado) y AnythingLLM (chat de documentos). LM Studio es de código cerrado y en Mac requiere Apple Silicon. Las opciones de código abierto de la lista son Jan, Ollama y AnythingLLM.',
          },
          {
            q: '¿Cuáles son las mejores alternativas a Ollama?',
            a: 'LM Studio (app gráfica con modo servidor local), oMLX (Apache-2.0, solo Apple Silicon, macOS 15+) y Jan (app de chat de escritorio).',
          },
          {
            q: '¿Cuáles son las mejores alternativas a Open WebUI?',
            a: 'LibreChat (MIT, autoalojada), LobeHub (licencia propia), AnythingLLM (chat de documentos) y Chatbox (cliente ligero).',
          },
          {
            q: '¿Cuáles son las mejores alternativas a PocketPal AI?',
            a: 'Locally AI (gratuita, iOS 18.1+), Private LLM (5,99 € pago único, iOS 17.0+) y Google AI Edge Gallery (gratuita, Android 12+ e iOS 17+). MLC Chat no recibe actualizaciones en iPhone desde el 27 sep 2024.',
          },
          {
            q: '¿Cuál es la mejor alternativa a Google AI Edge Gallery?',
            a: 'PocketPal AI (gratuita, MIT, iOS y Android) es la app gratuita más cercana; Locally AI es la opción para iPhone del equipo de LM Studio.',
          },
          {
            q: '¿Qué alternativas son de código abierto?',
            a: 'Jan, Ollama (MIT), AnythingLLM (MIT), LibreChat (MIT), oMLX (Apache-2.0), Google AI Edge Gallery (Apache-2.0), PocketPal AI (MIT) y la Community Edition de Chatbox (GPL-3.0). LM Studio, Msty y Private LLM son de código cerrado; Open WebUI y LobeHub usan licencias propias.',
          },
          {
            q: '¿Hay alternativas a LM Studio para Mac?',
            a: 'Sí: Ollama, Jan, Msty, AnythingLLM y oMLX. Para una comparación completa en Mac, consulta [Mejores apps de LLM local para Mac](/es/power-local-llm/best-local-llm-apps-mac).',
          },
          {
            q: '¿Qué alternativas funcionan en el móvil?',
            a: 'PocketPal AI, Locally AI, Private LLM y Google AI Edge Gallery. Consulta [Mejores apps de LLM local para iPhone](/es/power-local-llm/best-local-llm-apps-iphone) y [Mejores apps de LLM local para Android](/es/power-local-llm/best-local-llm-apps-android).',
          },
          {
            q: '¿Puedo cambiar sin perder mis modelos?',
            a: 'A menudo no directamente: cada app guarda los modelos en su propia carpeta. Algunas usan archivos GGUF que puedes volver a descargar o copiar; revisa la documentación de la app antes de borrar nada.',
          },
          {
            q: '¿Cuáles son las mejores alternativas a AnythingLLM?',
            a: 'Open WebUI y LibreChat si quieres una interfaz en el navegador; Jan, LM Studio o Msty si prefieres una ventana de chat de escritorio. Antes de cambiar, compara las funciones de documentos de cada app con las que usas en AnythingLLM.',
          },
          {
            q: '¿Cuáles son las mejores alternativas a oMLX?',
            a: 'LM Studio es la opción gráfica más cercana y ejecuta modelos MLX en Apple Silicon; Ollama encaja para línea de comandos y API; llama.cpp da un control directo. oMLX requiere Apple Silicon y macOS 15 o posterior.',
          },
          {
            q: '¿Qué alternativa a Ollama funciona en Windows?',
            a: 'LM Studio (x64 y ARM), Jan, KoboldCpp (un único archivo .exe) y llama.cpp funcionan en Windows. oMLX es solo para Mac con Apple Silicon.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejores apps de LLM local para Mac](/es/power-local-llm/best-local-llm-apps-mac) — ocho apps de Mac comparadas.',
          '[Mejores apps de LLM local para iPhone](/es/power-local-llm/best-local-llm-apps-iphone) — apps de móvil en detalle.',
          '[Mejores apps de LLM local para Android](/es/power-local-llm/best-local-llm-apps-android) — equivalentes en Android.',
          '[Mejores interfaces para LLM local](/es/local-llms/best-local-llm-frontends) — interfaces de chat de navegador y escritorio para Ollama.',
          '[LM Studio, Jan y GPT4All](/es/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — comparación de apps de escritorio.',
          '[Directorio de software de LLM local](/es/directory) — todas las apps de LLM local, filtrables por plataforma y licencia.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-16',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: '2026년 로컬 LLM 앱 대안: LM Studio, Ollama, Open WebUI, PocketPal AI를 대신할 선택지',
    seoTitle: '로컬 LLM 앱 대안 2026: LM Studio 등 15종 비교',
    intro:
      'LM Studio, Ollama, Open WebUI, PocketPal AI가 맞지 않을 때, 각각에 가장 가까운 대안을 비용, 라이선스, 플랫폼, 공식 출처에서 확인한 최신 릴리스와 함께 소개합니다. 데스크톱 앱, 런타임, 브라우저 인터페이스, 스마트폰 앱의 네 그룹, 총 15종을 다룹니다.',
    metaDescription:
      'LM Studio, Ollama, Open WebUI, PocketPal AI 대안 로컬 LLM 앱 15종을 비용, 라이선스, 플랫폼, 최신 릴리스로 비교합니다.',
    heroImage: '/images/local-llm-app-alternatives-hero-ko.webp',
    twitterDescription:
      '2026년 로컬 LLM 앱 대안: LM Studio, Ollama, Open WebUI, PocketPal AI 각각에 가까운 선택지와 라이선스, 플랫폼, 릴리스 날짜.',
    audience:
      '이미 로컬 LLM 앱을 하나 쓰고 있으며, 바꾸기 전에 대안과 비교하려는 사용자.',
    readTime: '10분 읽기',
    educationalLevel: 'Beginner',
    primaryTerm: '로컬 LLM 앱 대안',
    targetKeywords: [
      'ollama 대체',
      'llm 앱 추천',
      'anythingllm 대안',
      'lm studio 대안',
      'ollama 대안',
      'open webui 대안',
      'pocketpal 대안',
      '로컬 llm 앱 대안',
      'google ai edge gallery 대안',
      'lm studio 대안 mac',
      '로컬 ai 대안',
    ],
    leadAnswerBlock:
      '**가장 가까운 대안은 무엇을 바꾸고 싶은지에 따라 달라집니다. LM Studio를 떠난다면 Ollama나 Jan, Ollama를 떠난다면 LM Studio나 oMLX, Open WebUI를 떠난다면 LibreChat이나 AnythingLLM, PocketPal AI를 떠난다면 Locally AI, Private LLM, Google AI Edge Gallery입니다.** 아래 15종은 공식 출처를 바탕으로 비교합니다.',
    quickAnswerTop: {
      ko: {
        question: 'LM Studio, Ollama, Open WebUI, PocketPal AI의 가장 좋은 대안은 무엇입니까?',
        answer:
          'LM Studio에는 Ollama(명령줄과 API), Jan(오픈소스 채팅 앱), Msty, AnythingLLM이 가장 가깝습니다. Ollama에는 LM Studio(서버 모드를 갖춘 GUI 앱), oMLX(Apple Silicon), Jan을 권합니다. Open WebUI에는 LibreChat, LobeHub, AnythingLLM, Chatbox를, 스마트폰의 PocketPal AI에는 Locally AI, Private LLM, Google AI Edge Gallery를 쓰십시오. MLC Chat은 iPhone용 업데이트가 2024년 9월 27일 이후 없습니다.',
        bullets: [
          'LM Studio 대안: Ollama, Jan, Msty, AnythingLLM.',
          'Ollama 대안: LM Studio, oMLX, Jan.',
          'Open WebUI 대안: LibreChat, LobeHub, AnythingLLM, Chatbox.',
          'PocketPal AI 대안: Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat(업데이트 중단).',
          '15종 모두 최근 3개월 안에 업데이트되었습니다. 예외는 MLC Chat(마지막 업데이트 2024년 9월 27일)입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '대안 고르는 방법', anchor: '#which-app' },
      { label: '비교표', anchor: '#comparison-table' },
      { label: 'LM Studio 대안', anchor: '#lmstudio-alternatives' },
      { label: 'Ollama 대안', anchor: '#ollama-alternatives' },
      { label: 'Open WebUI 대안', anchor: '#openwebui-alternatives' },
      { label: 'PocketPal AI 대안', anchor: '#pocketpal-alternatives' },
      { label: '엔진·서버와 기타 선택지', anchor: '#other-tools' },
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
          '**⚠️ MLC Chat은 iPhone용 업데이트가 2024년 9월 27일 이후 없습니다(3개월 초과).** 유지보수가 중단되었을 수 있으니 의존하기 전에 확인하십시오.',
          '**LM Studio 대안:** Ollama(명령줄, API, MIT), Jan(오픈소스 채팅 앱), Msty(무료 요금제, 비공개 소스), AnythingLLM(문서 채팅, MIT).',
          '**Ollama 대안:** LM Studio(서버 모드를 갖춘 GUI 앱), oMLX(Apple Silicon 전용, macOS 15 이상), Jan.',
          '**Open WebUI 대안:** LibreChat(MIT), LobeHub(자체 라이선스), AnythingLLM, Chatbox(Community Edition은 GPL-3.0).',
          '**PocketPal AI 대안:** Locally AI(무료, iOS 18.1 이상), Private LLM(₩7,700 1회 결제, iOS 17.0 이상), Google AI Edge Gallery(무료, Android 12 이상과 iOS 17 이상).',
          '**바꾸기 전에 라이선스를 확인하십시오.** MIT와 Apache-2.0부터 GPL-3.0, 자체 커뮤니티 라이선스, 비공개 소스까지 다양합니다.',
          '**클라우드 모델도 쓸 수 있는 앱이 있습니다.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat, LobeHub는 클라우드 공급자에 연결할 수 있으므로 개인정보가 중요하다면 공급자 설정을 확인하십시오.',
          '**속도 벤치마크는 없습니다.** PromptQuorum은 이 앱들을 측정하지 않았으며 비교는 공식 출처의 사실에 기반합니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**비교한 앱:** 15종 — Ollama, Jan, Msty, AnythingLLM, Open WebUI, LM Studio, oMLX, LibreChat, LobeHub, Chatbox, Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat, PocketPal AI.',
          '**정보 출처:** GitHub 릴리스, 공식 변경 내역, App Store 등록 정보.',
          '**업데이트 중단(3개월 초과):** MLC Chat. iPhone용 마지막 업데이트는 2024년 9월 27일입니다.',
          '**릴리스 후보:** oMLX v0.8.6rc1(2026년 12월 7일)은 릴리스 후보이며, 이 페이지에는 안정 버전 v0.8.5를 표기합니다.',
          '**플랫폼:** 데스크톱(Mac, Windows, Linux), 브라우저, iPhone, Android. 표를 참고하십시오.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '대안 고르는 방법',
        content:
          '**바꾸고 싶은 한 가지를 정하고 해당 앱의 목록에서 고르십시오.** 오픈소스 라이선스를 원하면 Jan, LibreChat, AnythingLLM. GUI 앱은 LM Studio나 Jan. 명령줄이나 API는 Ollama. 브라우저 인터페이스는 LibreChat이나 LobeHub. 스마트폰 앱은 Locally AI, Private LLM, Google AI Edge Gallery입니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '대안은 바꾸고 싶은 한 가지를 기준으로 고르십시오. 라이선스, 인터페이스(창, 터미널, 브라우저), 플랫폼, 가격 중 하나입니다.',
          },
          {
            type: 'plain-terms',
            text: '이 앱들 대부분은 같은 모델을 실행합니다. 차이는 사용 방식, 비용, 라이선스, 지원하는 기기입니다.',
          },
        ],
        items: [
          '**앱을 고른 다음에는 모델을 골라야 합니다.** Locul은 14개 모델을 50개 사무 작업에서 각각 3회씩 테스트했습니다. 사용자가 음성으로 불러 주거나 대략적인 답을 주는 이메일 작업에서는 노트북 크기 모델 중 적어도 하나가 21개 중 18개를 해냈지만, Excel 작업에서는 8개 중 2개에 그쳤습니다. [Locul Office AI Benchmark](https://locul.ai/research/office-ai-benchmark/)',
          '**로컬 모델은 프런티어 모델이 아닙니다.** 같은 테스트에서 Claude Opus 5.5는 해당 이메일 작업 21개 전부와 Excel 작업 8개 전부를 해냈고, GPT-5.4는 21개 중 17개와 8개 중 7개를 해냈습니다. 로컬 앱은 더 작은 오픈 웨이트 모델을 내 기기에서 실행합니다. 프롬프트가 기기에서 처리되고, 오프라인에서 작동하며, 메시지당 요금이 없습니다. ChatGPT나 Claude 같은 온라인 프런티어 모델은 훨씬 크고 스프레드시트 같은 다단계 작업을 더 잘 처리하지만, 데이터가 제공업체로 전송됩니다. 개인정보 보호, 오프라인 사용, 비용이 중요하면 로컬을, 복잡한 작업의 정확도가 더 중요하면 프런티어 모델을 선택하세요.',
          '**수치는 신중하게 읽으세요.** Locul 자체 결과이며 저희가 재현한 것은 아닙니다. 테스트에서 노트북 크기 모델 대부분은 클라우드 호스트에서 실행되었고, 실제 노트북(16GB M1 Pro MacBook Pro)에서 실행된 것은 Gemma 3 4B뿐이며 이메일 작업 16개만 다뤘습니다. 사용하는 하드웨어에 따라 결과가 다를 수 있습니다.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '비교표',
        content:
          '**원래의 네 앱과 그 대안, 총 15종을 비용, 플랫폼, 특징으로 비교합니다.** 최신 릴리스는 각 섹션에 있습니다.',
        columns: ['앱', '비용·라이선스', '플랫폼', '특징'],
        rows: [
          { '앱': '[Ollama](https://ollama.com)', '비용·라이선스': '무료(MIT)', '플랫폼': 'Mac, Windows, Linux', '특징': '명령줄과 API' },
          { '앱': '[Jan](https://jan.ai)', '비용·라이선스': '무료(오픈소스)', '플랫폼': 'Mac, Windows, Linux', '특징': '오픈소스 채팅 앱' },
          { '앱': '[Msty](https://msty.ai)', '비용·라이선스': '프리미엄(비공개 소스)', '플랫폼': 'Mac, Windows, Linux', '특징': '다중 모델 채팅' },
          { '앱': '[AnythingLLM](https://anythingllm.com)', '비용·라이선스': '무료(MIT)', '플랫폼': 'Mac, Windows, Linux, 웹', '특징': '문서와 채팅' },
          { '앱': '[Open WebUI](https://openwebui.com)', '비용·라이선스': '무료(수정된 BSD 계열)', '플랫폼': '브라우저(Docker/pip)', '특징': '브라우저 채팅 UI' },
          { '앱': '[LM Studio](https://lmstudio.ai)', '비용·라이선스': '무료(비공개 소스)', '플랫폼': 'Mac(Apple Silicon), Windows, Linux', '특징': 'GUI 데스크톱 앱' },
          { '앱': '[oMLX](https://omlx.ai)', '비용·라이선스': '무료(Apache-2.0)', '플랫폼': 'Mac(Apple Silicon)', '특징': 'MLX 추론 서버' },
          { '앱': '[LibreChat](https://www.librechat.ai)', '비용·라이선스': '무료(MIT)', '플랫폼': '브라우저(셀프 호스팅)', '특징': '다중 사용자 채팅 UI' },
          { '앱': '[LobeHub](https://lobehub.com)', '비용·라이선스': '무료(자체 라이선스)', '플랫폼': 'lobehub.com 참고', '특징': '채팅 프레임워크' },
          { '앱': '[Chatbox](https://chatboxai.app)', '비용·라이선스': '무료(GPL-3.0)', '플랫폼': '데스크톱, 웹', '특징': '가벼운 클라이언트' },
          { '앱': '[Locally AI](https://lmstudio.ai/locally)', '비용·라이선스': '무료', '플랫폼': 'iPhone, iPad(iOS 18.1+)', '특징': 'iPhone의 MLX' },
          { '앱': '[Private LLM](https://privatellm.app)', '비용·라이선스': '₩7,700 1회 결제', '플랫폼': 'iPhone, iPad, Mac', '특징': 'Siri와 단축어' },
          { '앱': '[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)', '비용·라이선스': '무료(Apache-2.0)', '플랫폼': 'Android 12+, iOS 17+, Mac', '특징': 'Google의 온디바이스 앱' },
          { '앱': '[MLC Chat](https://llm.mlc.ai)', '비용·라이선스': '무료(오픈소스)', '플랫폼': 'iPhone, Android APK(업데이트 중단)', '특징': 'MLC LLM 툴체인' },
          { '앱': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)', '비용·라이선스': '무료(MIT)', '플랫폼': 'iOS 15.1+, Android', '특징': '무료 스마트폰 앱' },
        ],
        note:
          '플랫폼은 공식 프로젝트 페이지와 스토어 등록 정보에 따랐습니다. 공개되지 않은 요건은 표에 그렇게 표기했습니다.',
      },
      lmstudioAlt: {
        id: 'lmstudio-alternatives',
        title: 'LM Studio 대안',
        content:
          '**LM Studio가 맞지 않는다면 개발자에게는 Ollama, 오픈소스 채팅 앱을 원한다면 Jan이 가장 가까운 대안입니다.** LM Studio는 비공개 소스이며 Mac에서는 Apple Silicon과 macOS 14 이상이 필요합니다. Mac 사용자는 [Mac용 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-mac)도 참고하십시오.',
        items: [
          '**Ollama**(v0.40.22, 2026년 12월 5일): 명령줄, HTTP API, 데스크톱 앱을 갖춘 MIT 라이선스 런타임. 다른 도구에 로컬 API가 필요할 때 가장 좋습니다. [리뷰](/ko/power-local-llm/ollama-review)',
          '**Jan**(v0.8.8, 2026년 10월 28일): 무료 오픈소스 데스크톱 채팅 앱. README에는 macOS 13.6 이상으로 표기되어 있습니다. [리뷰](/ko/power-local-llm/jan-review)',
          '**Msty**(Msty Studio 3.0.2, 2026년 12월 8일): 무료 요금제가 있는 비공개 소스 채팅 클라이언트. 로컬 모델과 클라우드 공급자를 모두 쓸 수 있습니다. [리뷰](/ko/power-local-llm/msty-review)',
          '**AnythingLLM**(v1.21.0, 2026년 12월 11일): MIT 라이선스이며 문서 채팅과 벡터 저장소가 내장되어 있습니다. [리뷰](/ko/power-local-llm/anythingllm-review)',
          '**GreenCube**(0.1.54, 2026년 12월 11일): Windows 전용 유료 앱(19.99유로 1회 결제, 비공개 소스). 개발사에 따르면 PC에 맞는 모델을 고릅니다. 직접 고르고 싶지 않을 때 선택하세요. PromptQuorum은 테스트하지 않았습니다. [리뷰](/power-local-llm/greencube-review)',
        ],
      },
      ollamaAlt: {
        id: 'ollama-alternatives',
        title: 'Ollama 대안',
        content:
          '**Ollama가 맞지 않는다면 가장 가까운 GUI 대안은 LM Studio, Apple 네이티브 대안은 oMLX입니다.** Ollama는 MIT 라이선스이며 명령줄에서 사용합니다.',
        items: [
          '**LM Studio**(0.4.31, 2026년 12월 9일): 모델 탐색기와 로컬 서버 모드를 갖춘 GUI 앱. 비공개 소스이며 개인용과 업무용 모두 무료입니다([LM Studio 발표](https://lmstudio.ai/blog/free-for-work), 2025년 7월 8일). [리뷰](/ko/power-local-llm/lm-studio-review)',
          '**oMLX**(v0.8.5, 2026년 12월 4일): Apache-2.0 MLX 추론 서버와 Mac 앱. Apple Silicon 전용이며 macOS 15 이상이 필요합니다. [리뷰](/ko/power-local-llm/omlx-review)',
          '**Jan**(v0.8.8, 2026년 10월 28일): 모델을 로컬에서 실행하는 데스크톱 채팅 앱. 터미널보다 창을 선호한다면 선택하십시오. [리뷰](/ko/power-local-llm/jan-review)',
        ],
      },
      openwebuiAlt: {
        id: 'openwebui-alternatives',
        title: 'Open WebUI 대안',
        content:
          '**Open WebUI가 맞지 않는다면 가장 가까운 브라우저형 대안은 LibreChat, 문서용으로 만들어진 대안은 AnythingLLM입니다.** Open WebUI는 브랜딩 조항이 있는 수정된 BSD-3-Clause 라이선스를 사용합니다. [최고의 로컬 LLM 프론트엔드](/ko/local-llms/best-local-llm-frontends)도 참고하십시오.',
        items: [
          '**LibreChat**(v0.8.9, 2026년 11월 17일): MIT 라이선스 셀프 호스팅 채팅 UI로 Ollama 같은 로컬 백엔드에 연결합니다. [리뷰](/ko/power-local-llm/librechat-review)',
          '**LobeHub**(v2.3.12, 2026년 12월 26일): 자체 LobeHub Community License로 직접 호스팅할 수 있는 채팅 앱. 상업적 사용 전에 라이선스를 읽어 보십시오. [리뷰](/ko/local-llms/lobechat-review)',
          '**AnythingLLM**(v1.21.0, 2026년 12월 11일): MIT 라이선스. 데스크톱과 웹에서 문서 채팅을 더합니다. [리뷰](/ko/power-local-llm/anythingllm-review)',
          '**Chatbox**(v1.25.0, 2026년 12월 11일): 가벼운 크로스 플랫폼 클라이언트. Community Edition은 GPL-3.0입니다. [리뷰](/ko/local-llms/chatbox-review)',
        ],
      },
      pocketpalAlt: {
        id: 'pocketpal-alternatives',
        title: 'PocketPal AI 대안',
        content:
          '**PocketPal AI(무료, MIT)는 오픈소스 스마트폰 앱입니다. MLX는 Locally AI, Siri와 단축어는 Private LLM, Google의 온디바이스 앱은 Google AI Edge Gallery로 바꾸십시오.** PocketPal AI는 iOS 15.1 이상과 Android에서 동작하며 스토어 버전에서 PocketPal Plus 1회 결제를 선택할 수 있습니다. 자세한 내용은 [iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone)을 참고하십시오.',
        items: [
          '**Locally AI**(1.67.0, 2026년 11월 4일): 무료, LM Studio 팀 제작. iOS 18.1 이상이 필요하며 Apple MLX를 사용합니다. [리뷰](/ko/power-local-llm/locally-ai-review)',
          '**Private LLM**(1.9.18, 2026년 10월 28일): 한국 App Store에서 ₩7,700 1회 결제(2026년 12월 13일 기준 가격), iOS 17.0 이상. 개발사는 Siri와 단축어에서 동작한다고 밝힙니다. [리뷰](/ko/power-local-llm/private-llm-review)',
          '**Google AI Edge Gallery**(1.0.24, 2026년 12월 8일): Google의 무료 오픈소스 앱(Apache-2.0). Android 12 이상과 iOS 17 이상을 지원하고 macOS 다운로드도 있으며 Gemma 같은 오픈소스 모델을 실행합니다. [리뷰](/ko/power-local-llm/google-ai-edge-gallery-review)',
          '**⚠️ 유지보수 경고: 2024년 9월 27일 이후 업데이트가 없습니다(3개월 초과). 이 앱은 유지보수가 중단되었을 수 있으니 의존하기 전에 확인하십시오.**',
          '**MLC Chat**(1.6, 2024년 9월 27일): 무료. iPhone 앱은 2024년 9월 27일 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다. [리뷰](/ko/power-local-llm/mlc-chat-review)',
        ],
      },
      otherTools: {
        id: 'other-tools',
        title: '엔진·서버와 기타 선택지',
        content:
          '**대안을 찾는 이유가 채팅 앱이 아니라 다른 계층, 즉 엔진이나 서버인 경우도 있습니다.** 아래 도구는 위의 15종 비교표에 포함되지 않습니다.',
        items: [
          '**llama.cpp**(MIT): 여러 로컬 도구의 바탕이 되는 추론 엔진이며, `llama-server`는 OpenAI 호환 API를 제공합니다. 직접 세밀하게 제어하려는 경우에 맞습니다. [해설](/ko/power-local-llm/llama-cpp-explained)',
          '**KoboldCpp**(AGPL-3.0, v1.127.1, 2026년 12월 21일): Windows, Linux, macOS용 단일 실행 파일로 설치가 필요 없습니다. [리뷰](/ko/power-local-llm/koboldcpp-review)',
          '**LocalAI**(MIT, v5.2.0, 2026년 12월 5일): OpenAI 및 Anthropic 호환 API를 갖춘 셀프 호스팅 서버입니다. 프로젝트는 데스크톱 앱의 Windows 설치 프로그램을 실험적이라고 표시합니다. [해설](/ko/power-local-llm/localai-explained)',
          '**vLLM**(Apache-2.0, v0.35.0, 2026년 12월 8일): 요청이 많은 서버를 위한 고처리량 서빙 라이브러리이며 데스크톱 채팅 앱은 아닙니다. [해설](/ko/power-local-llm/vllm-explained)',
          '**⚠️ GPT4All은 2025년 5월 27일 이후 저장소 업데이트가 없습니다(6개월 초과).** 프로젝트가 중단되었을 가능성이 높으므로 설치 전에 확인하십시오. MIT 라이선스 데스크톱 앱이며 최신 릴리스는 v3.10.0(2025년 2월 25일)입니다. [리뷰](/ko/power-local-llm/gpt4all-review)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**지금 쓰는 앱에도 있는 기능 때문에 바꾸는 것.** 먼저 현재 앱의 변경 내역을 확인하십시오. 이 중 여러 앱은 매주 업데이트됩니다.',
          '**라이선스를 무시하는 것.** MIT, Apache-2.0, GPL-3.0, 자체 커뮤니티 라이선스, 비공개 소스는 권리가 다릅니다. 상업적으로 쓸 계획이라면 라이선스를 읽으십시오.',
          '**모든 앱이 완전히 로컬이라고 가정하는 것.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat, LobeHub는 클라우드 공급자에도 연결할 수 있습니다.',
          '**업데이트가 중단된 앱을 설치하는 것.** iPhone용 MLC Chat은 2024년 9월 27일 이후 업데이트가 없습니다. 최근 릴리스가 있는 앱을 선택하십시오.',
          '**모델을 중복해서 내려받는 것.** 앱마다 같은 모델의 사본을 저장할 수 있으니 쓰지 않는 모델은 삭제하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Ollama — [ollama.com](https://ollama.com)(최신 릴리스 v0.40.22, 2026년 12월 5일, [릴리스 노트](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai)(최신 릴리스 v0.8.8, 2026년 10월 28일, [릴리스 노트](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai)(최신 릴리스 Msty Studio 3.0.2, 2026년 12월 8일, [릴리스 노트](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com)(최신 릴리스 v1.21.0, 2026년 12월 11일, [릴리스 노트](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com)(최신 릴리스 v0.14.0, 2026년 12월 7일, [릴리스 노트](https://github.com/open-webui/open-webui/releases)).',
          'LM Studio — [lmstudio.ai](https://lmstudio.ai)(최신 릴리스 0.4.31, 2026년 12월 9일, [릴리스 노트](https://lmstudio.ai/changelog/lmstudio)).',
          'oMLX — [omlx.ai](https://omlx.ai)(최신 릴리스 v0.8.5, 2026년 12월 4일, [릴리스 노트](https://github.com/jundot/omlx/releases)).',
          'LibreChat — [librechat.ai](https://www.librechat.ai)(최신 릴리스 v0.8.9, 2026년 11월 17일, [릴리스 노트](https://github.com/danny-avila/LibreChat/releases)).',
          'LobeHub — [lobehub.com](https://lobehub.com)(최신 릴리스 v2.3.12, 2026년 12월 26일, [릴리스 노트](https://github.com/lobehub/lobehub/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app)(최신 릴리스 v1.25.0, 2026년 12월 11일, [릴리스 노트](https://github.com/chatboxai/chatbox/releases)).',
          'Locally AI — [lmstudio.ai/locally](https://lmstudio.ai/locally)(최신 릴리스 1.67.0, 2026년 11월 4일, [릴리스 노트](https://apps.apple.com/us/app/locally-ai/id6741426692)).',
          'Private LLM — [privatellm.app](https://privatellm.app)(최신 릴리스 1.9.18, 2026년 10월 28일, [릴리스 노트](https://apps.apple.com/app/apple-store/id6448106860)).',
          'Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery)(최신 릴리스 1.0.24, 2026년 12월 8일, [릴리스 노트](https://github.com/google-ai-edge/gallery/releases)).',
          'MLC Chat — [llm.mlc.ai](https://llm.mlc.ai)(최신 릴리스 1.6, 2024년 9월 27일, [릴리스 노트](https://apps.apple.com/us/app/mlc-chat/id6448482937)).',
          'PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)(최신 릴리스 v1.25.1, 2026년 12월 2일, [릴리스 노트](https://github.com/a-ghorbani/pocketpal-ai/releases)).',
          'Open WebUI 라이선스 — [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui/blob/main/LICENSE)(브랜딩 조항이 있는 자체 라이선스).',
          'LobeHub 라이선스 — [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub/blob/main/LICENSE)(LobeHub Community License).',
          'PocketPal AI README — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)(MIT, 스토어 버전에서 PocketPal Plus 선택 결제).',
          'Google AI Edge Gallery README — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery)(Android 12 이상, iOS 17 이상, macOS 다운로드).',
          'llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)(MIT, OpenAI 호환 API를 제공하는 llama-server).',
          'KoboldCpp — [github.com/LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp)(최신 릴리스 v1.127.1, 2026년 12월 21일, [릴리스 노트](https://github.com/LostRuins/koboldcpp/releases)).',
          'LocalAI — [github.com/mudler/LocalAI](https://github.com/mudler/LocalAI)(최신 릴리스 v5.2.0, 2026년 12월 5일, [릴리스 노트](https://github.com/mudler/LocalAI/releases)).',
          'vLLM — [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm)(최신 릴리스 v0.35.0, 2026년 12월 8일, [릴리스 노트](https://github.com/vllm-project/vllm/releases)).',
          'GPT4All — [github.com/nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all)(최신 릴리스 v3.10.0, 2025년 2월 25일, [릴리스 노트](https://github.com/nomic-ai/gpt4all/releases)).',
          'LM Studio 시스템 요구 사항 — [lmstudio.ai](https://lmstudio.ai/docs/app/system-requirements).',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LM Studio의 가장 좋은 대안은 무엇입니까?',
            a: 'Ollama(명령줄과 API), Jan(오픈소스 채팅 앱), Msty(무료 요금제, 비공개 소스), AnythingLLM(문서 채팅)입니다. LM Studio 자체는 비공개 소스이며 Mac에서는 Apple Silicon이 필요합니다. 목록의 오픈소스 선택지는 Jan, Ollama, AnythingLLM입니다.',
          },
          {
            q: 'Ollama의 가장 좋은 대안은 무엇입니까?',
            a: 'LM Studio(로컬 서버 모드를 갖춘 GUI 앱), oMLX(Apache-2.0, Apple Silicon 전용, macOS 15 이상), Jan(데스크톱 채팅 앱)입니다.',
          },
          {
            q: 'Open WebUI의 가장 좋은 대안은 무엇입니까?',
            a: 'LibreChat(MIT, 셀프 호스팅), LobeHub(자체 라이선스), AnythingLLM(문서 채팅), Chatbox(가벼운 클라이언트)입니다.',
          },
          {
            q: 'PocketPal AI의 가장 좋은 대안은 무엇입니까?',
            a: 'Locally AI(무료, iOS 18.1 이상), Private LLM(₩7,700 1회 결제, iOS 17.0 이상), Google AI Edge Gallery(무료, Android 12 이상과 iOS 17 이상)입니다. MLC Chat은 iPhone용 업데이트가 2024년 9월 27일 이후 없습니다.',
          },
          {
            q: 'Google AI Edge Gallery의 가장 좋은 대안은 무엇입니까?',
            a: 'PocketPal AI(무료, MIT, iOS와 Android)가 가장 가까운 무료 앱이고, iPhone에서는 LM Studio 팀의 Locally AI가 있습니다.',
          },
          {
            q: '어떤 대안이 오픈소스입니까?',
            a: 'Jan, Ollama(MIT), AnythingLLM(MIT), LibreChat(MIT), oMLX(Apache-2.0), Google AI Edge Gallery(Apache-2.0), PocketPal AI(MIT), Chatbox Community Edition(GPL-3.0)입니다. LM Studio, Msty, Private LLM은 비공개 소스이며 Open WebUI와 LobeHub는 자체 라이선스를 씁니다.',
          },
          {
            q: 'Mac용 LM Studio 대안이 있습니까?',
            a: '네. Ollama, Jan, Msty, AnythingLLM, oMLX입니다. Mac 전체 비교는 [Mac용 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-mac)을 참고하십시오.',
          },
          {
            q: '스마트폰에서 쓸 수 있는 대안은 무엇입니까?',
            a: 'PocketPal AI, Locally AI, Private LLM, Google AI Edge Gallery입니다. [iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone)과 [Android용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-android)을 참고하십시오.',
          },
          {
            q: '모델을 잃지 않고 바꿀 수 있습니까?',
            a: '대개 그대로는 옮길 수 없습니다. 앱마다 자체 폴더에 모델을 저장하기 때문입니다. GGUF 파일을 쓰는 앱은 다시 내려받거나 복사할 수 있으니, 삭제하기 전에 앱 문서를 확인하십시오.',
          },
          {
            q: 'AnythingLLM의 좋은 대안은 무엇입니까?',
            a: '브라우저 인터페이스를 원하면 Open WebUI와 LibreChat, 데스크톱 채팅 창을 원하면 Jan, LM Studio, Msty가 있습니다. 바꾸기 전에 AnythingLLM에서 쓰는 문서 기능이 각 앱에 있는지 확인하십시오.',
          },
          {
            q: 'oMLX의 좋은 대안은 무엇입니까?',
            a: '그래픽 앱 중에서는 Apple Silicon에서 MLX 모델을 실행하는 LM Studio가 가장 가깝습니다. 명령줄과 API에는 Ollama, 직접 제어에는 llama.cpp가 맞습니다. oMLX 자체는 Apple Silicon과 macOS 15 이상이 필요합니다.',
          },
          {
            q: 'Windows에서 쓸 수 있는 Ollama 대안은 무엇입니까?',
            a: 'LM Studio(x64 및 ARM), Jan, KoboldCpp(단일 .exe 파일), llama.cpp가 Windows에서 동작합니다. oMLX는 Apple Silicon Mac 전용입니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Mac용 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-mac) — Mac 앱 8종 비교.',
          '[iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone) — 스마트폰 앱 상세.',
          '[Android용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-android) — Android 버전 가이드.',
          '[최고의 로컬 LLM 프론트엔드](/ko/local-llms/best-local-llm-frontends) — Ollama용 브라우저·데스크톱 채팅 인터페이스.',
          '[LM Studio·Jan·GPT4All 비교](/ko/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — 데스크톱 앱 비교.',
          '[로컬 LLM 소프트웨어 디렉토리](/ko/directory) — 플랫폼과 라이선스로 필터링할 수 있는 모든 로컬 LLM 앱.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-16',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'Alternativas a apps de LLM local em 2026: opções para LM Studio, Ollama, Open WebUI e PocketPal AI',
    seoTitle: 'Alternativas a apps de LLM local 2026: 15 comparados',
    intro:
      'Se o LM Studio, o Ollama, o Open WebUI ou o PocketPal AI não servir, este guia lista as alternativas mais próximas de cada um, com custo, licença, plataforma e a versão mais recente lida na fonte oficial. Ele cobre 15 apps em quatro grupos: apps de desktop, runtimes, interfaces de navegador e apps de celular.',
    metaDescription:
      'Alternativas a LM Studio, Ollama, Open WebUI e PocketPal AI: 15 apps de LLM local comparados por custo, licença, plataforma e versão mais recente.',
    heroImage: '/images/local-llm-app-alternatives-hero-pt.webp',
    twitterDescription:
      'Alternativas a apps de LLM local 2026: LM Studio, Ollama, Open WebUI e PocketPal AI, com as opções mais próximas, licença, plataforma e data de lançamento.',
    audience:
      'Usuários que já conhecem um app de LLM local e querem compará-lo com alternativas antes de trocar.',
    readTime: '10 min de leitura',
    educationalLevel: 'Beginner',
    primaryTerm: 'alternativas a apps de LLM local',
    targetKeywords: [
      'alternativas ao ollama',
      'alternativa ao lm studio',
      'alternativas ao lm studio',
      'alternativas ao ollama',
      'alternativas ao open webui',
      'alternativas ao pocketpal',
      'alternativas apps llm local',
      'alternativa ao google ai edge gallery',
      'alternativas ao lm studio mac',
      'alternativa ia local',
    ],
    leadAnswerBlock:
      '**A alternativa mais próxima depende do que você quer mudar: Ollama ou Jan se você sai do LM Studio, LM Studio ou oMLX se sai do Ollama, LibreChat ou AnythingLLM se sai do Open WebUI, e Locally AI, Private LLM ou Google AI Edge Gallery se sai do PocketPal AI.** Os 15 apps abaixo são comparados com base em fontes oficiais.',
    quickAnswerTop: {
      pt: {
        question: 'Quais são as melhores alternativas a LM Studio, Ollama, Open WebUI e PocketPal AI?',
        answer:
          'Para o LM Studio, as mais próximas são Ollama (linha de comando e API), Jan (app de chat de código aberto), Msty e AnythingLLM. Para o Ollama, experimente LM Studio (app gráfico com modo servidor), oMLX (Apple Silicon) ou Jan. Para o Open WebUI, use LibreChat, LobeHub, AnythingLLM ou Chatbox. Para o PocketPal AI no celular, use Locally AI, Private LLM ou Google AI Edge Gallery. O MLC Chat não recebe atualização no iPhone desde 27 set. 2024.',
        bullets: [
          'Alternativas ao LM Studio: Ollama, Jan, Msty, AnythingLLM.',
          'Alternativas ao Ollama: LM Studio, oMLX, Jan.',
          'Alternativas ao Open WebUI: LibreChat, LobeHub, AnythingLLM, Chatbox.',
          'Alternativas ao PocketPal AI: Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat (abandonado).',
          'Os 15 apps foram atualizados nos últimos 3 meses, exceto o MLC Chat (última atualização em 27 set. 2024).',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Principais conclusões', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'Como escolher uma alternativa', anchor: '#which-app' },
      { label: 'Tabela comparativa', anchor: '#comparison-table' },
      { label: 'Alternativas ao LM Studio', anchor: '#lmstudio-alternatives' },
      { label: 'Alternativas ao Ollama', anchor: '#ollama-alternatives' },
      { label: 'Alternativas ao Open WebUI', anchor: '#openwebui-alternatives' },
      { label: 'Alternativas ao PocketPal AI', anchor: '#pocketpal-alternatives' },
      { label: 'Motores, servidores e outras opções', anchor: '#other-tools' },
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
          '**⚠️ O MLC Chat não recebe atualização no iPhone desde 27 set. 2024 (mais de 3 meses).** Ele pode estar abandonado; confira antes de depender dele.',
          '**Alternativas ao LM Studio:** Ollama (linha de comando, API, MIT), Jan (app de chat de código aberto), Msty (nível gratuito, código fechado) e AnythingLLM (chat de documentos, MIT).',
          '**Alternativas ao Ollama:** LM Studio (app gráfico com modo servidor), oMLX (somente Apple Silicon, macOS 15+) e Jan.',
          '**Alternativas ao Open WebUI:** LibreChat (MIT), LobeHub (licença própria), AnythingLLM e Chatbox (Community Edition sob GPL-3.0).',
          '**Alternativas ao PocketPal AI:** Locally AI (grátis, iOS 18.1+), Private LLM (R$ 29,90 pagamento único, iOS 17.0+) e Google AI Edge Gallery (grátis, Android 12+ e iOS 17+).',
          '**Confira a licença antes de trocar.** As licenças vão de MIT e Apache-2.0 a GPL-3.0, licenças comunitárias próprias e código fechado.',
          '**Vários apps também podem usar modelos na nuvem.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat e LobeHub podem se conectar a provedores na nuvem; verifique a configuração do provedor se a privacidade importa.',
          '**Sem benchmarks de velocidade.** A PromptQuorum não mediu esses apps; a comparação usa fatos de fontes oficiais.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Apps comparados:** 15 — Ollama, Jan, Msty, AnythingLLM, Open WebUI, LM Studio, oMLX, LibreChat, LobeHub, Chatbox, Locally AI, Private LLM, Google AI Edge Gallery, MLC Chat, PocketPal AI.',
          '**Origem dos dados:** versões do GitHub, changelogs oficiais e páginas da App Store.',
          '**Abandonado (mais de 3 meses):** MLC Chat, última atualização no iPhone em 27 set. 2024.',
          '**Versões candidatas:** oMLX v0.8.6rc1 (7 dez. 2026) é uma versão candidata; esta página lista a estável v0.8.5.',
          '**Plataformas:** desktop (Mac, Windows, Linux), navegador, iPhone e Android; veja a tabela.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Como escolher uma alternativa',
        content:
          '**Dê nome à única coisa que você quer mudar e escolha na lista desse app.** Licença de código aberto: Jan, LibreChat ou AnythingLLM. App gráfico: LM Studio ou Jan. Linha de comando ou API: Ollama. Interface de navegador: LibreChat ou LobeHub. App de celular: Locally AI, Private LLM ou Google AI Edge Gallery.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Escolha a alternativa pela única coisa que você quer mudar: licença, interface (janela, terminal ou navegador), plataforma ou preço.',
          },
          {
            type: 'plain-terms',
            text: 'A maioria desses apps executa os mesmos modelos. Eles diferem em como você os usa, quanto custam, que licença têm e quais dispositivos suportam.',
          },
        ],
        items: [
          '**Depois do app, escolha o modelo.** A Locul testou 14 modelos em 50 tarefas de escritório, com 3 execuções cada. Nas tarefas de e-mail em que a pessoa dita ou dá uma resposta aproximada, pelo menos um modelo do tamanho de um notebook concluiu 18 de 21, mas nas tarefas de Excel apenas 2 de 8. [Locul Office AI Benchmark](https://locul.ai/research/office-ai-benchmark/)',
          '**Modelos locais não são modelos de fronteira.** No mesmo teste, o Claude Opus 5.5 concluiu as 21 tarefas de e-mail e as 8 de Excel, e o GPT-5.4 concluiu 17 de 21 e 7 de 8. Os apps locais executam modelos de pesos abertos menores no seu próprio dispositivo: seus prompts são processados localmente, funciona offline e não há tarifa por mensagem. Os modelos de fronteira online, como ChatGPT ou Claude, são muito maiores e lidam melhor com trabalho de várias etapas, como planilhas, mas seus dados são enviados ao provedor. Escolha local por privacidade, uso offline e custo; escolha um modelo de fronteira quando a precisão em tarefas complexas importar mais.',
          '**Leia os números com cuidado.** São resultados próprios da Locul, que não reproduzimos. A maioria dos modelos do tamanho de um notebook rodou em hosts na nuvem; só o Gemma 3 4B rodou em um notebook de verdade (um MacBook Pro M1 Pro de 16 GB) e cobriu apenas 16 tarefas de e-mail. Seu hardware pode dar resultados diferentes.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa',
        content:
          '**Os 15 apps (os quatro originais e suas alternativas) comparados por custo, plataforma e especialidade.** As versões mais recentes estão em cada seção.',
        columns: ['App', 'Custo / licença', 'Plataformas', 'Conhecido por'],
        rows: [
          { 'App': '[Ollama](https://ollama.com)', 'Custo / licença': 'Grátis (MIT)', 'Plataformas': 'Mac, Windows, Linux', 'Conhecido por': 'Linha de comando e API' },
          { 'App': '[Jan](https://jan.ai)', 'Custo / licença': 'Grátis (código aberto)', 'Plataformas': 'Mac, Windows, Linux', 'Conhecido por': 'Chat de código aberto' },
          { 'App': '[Msty](https://msty.ai)', 'Custo / licença': 'Freemium (código fechado)', 'Plataformas': 'Mac, Windows, Linux', 'Conhecido por': 'Chat com vários modelos' },
          { 'App': '[AnythingLLM](https://anythingllm.com)', 'Custo / licença': 'Grátis (MIT)', 'Plataformas': 'Mac, Windows, Linux, web', 'Conhecido por': 'Chat com documentos' },
          { 'App': '[Open WebUI](https://openwebui.com)', 'Custo / licença': 'Grátis (BSD modificada)', 'Plataformas': 'Navegador (Docker/pip)', 'Conhecido por': 'Chat no navegador' },
          { 'App': '[LM Studio](https://lmstudio.ai)', 'Custo / licença': 'Grátis (código fechado)', 'Plataformas': 'Mac (Apple Silicon), Windows, Linux', 'Conhecido por': 'App gráfico para desktop' },
          { 'App': '[oMLX](https://omlx.ai)', 'Custo / licença': 'Grátis (Apache-2.0)', 'Plataformas': 'Mac (Apple Silicon)', 'Conhecido por': 'Servidor de inferência MLX' },
          { 'App': '[LibreChat](https://www.librechat.ai)', 'Custo / licença': 'Grátis (MIT)', 'Plataformas': 'Navegador (auto-hospedado)', 'Conhecido por': 'Chat para vários usuários' },
          { 'App': '[LobeHub](https://lobehub.com)', 'Custo / licença': 'Grátis (licença própria)', 'Plataformas': 'Veja lobehub.com', 'Conhecido por': 'Framework de chat' },
          { 'App': '[Chatbox](https://chatboxai.app)', 'Custo / licença': 'Grátis (GPL-3.0)', 'Plataformas': 'Desktop, web', 'Conhecido por': 'Cliente leve' },
          { 'App': '[Locally AI](https://lmstudio.ai/locally)', 'Custo / licença': 'Grátis', 'Plataformas': 'iPhone, iPad (iOS 18.1+)', 'Conhecido por': 'MLX no iPhone' },
          { 'App': '[Private LLM](https://privatellm.app)', 'Custo / licença': 'R$ 29,90 pagamento único', 'Plataformas': 'iPhone, iPad, Mac', 'Conhecido por': 'Siri e Atalhos' },
          { 'App': '[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)', 'Custo / licença': 'Grátis (Apache-2.0)', 'Plataformas': 'Android 12+, iOS 17+, Mac', 'Conhecido por': 'App on-device do Google' },
          { 'App': '[MLC Chat](https://llm.mlc.ai)', 'Custo / licença': 'Grátis (código aberto)', 'Plataformas': 'iPhone, APK Android (abandonado)', 'Conhecido por': 'Toolchain do MLC LLM' },
          { 'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)', 'Custo / licença': 'Grátis (MIT)', 'Plataformas': 'iOS 15.1+, Android', 'Conhecido por': 'App gratuito para celular' },
        ],
        note:
          'As plataformas vêm das páginas oficiais dos projetos e das páginas das lojas. Quando um requisito não é publicado, a tabela diz isso.',
      },
      lmstudioAlt: {
        id: 'lmstudio-alternatives',
        title: 'Alternativas ao LM Studio',
        content:
          '**Se o LM Studio não servir, o Ollama é a alternativa mais próxima para desenvolvedores e o Jan para um app de chat de código aberto.** O LM Studio é de código fechado e, no Mac, exige Apple Silicon e macOS 14 ou posterior. Usuários de Mac também podem ver [Melhores apps de LLM local para Mac](/pt/power-local-llm/best-local-llm-apps-mac).',
        items: [
          '**Ollama** (v0.40.22, 5 dez. 2026): Runtime com licença MIT com linha de comando, API HTTP e app de desktop; ideal quando outras ferramentas precisam de uma API local. [Análise](/pt/power-local-llm/ollama-review)',
          '**Jan** (v0.8.8, 28 out. 2026): App de chat de desktop gratuito e de código aberto; o README indica macOS 13.6 ou posterior. [Análise](/pt/power-local-llm/jan-review)',
          '**Msty** (Msty Studio 3.0.2, 8 dez. 2026): Cliente de chat de código fechado com nível gratuito; pode usar modelos locais e provedores na nuvem. [Análise](/pt/power-local-llm/msty-review)',
          '**AnythingLLM** (v1.21.0, 11 dez. 2026): App com licença MIT com chat de documentos integrado e armazenamento de vetores incluso. [Análise](/pt/power-local-llm/anythingllm-review)',
          '**GreenCube** (0.1.54, 11 dez 2026): aplicativo pago só para Windows (€ 19,99 uma vez, código fechado) que, segundo o desenvolvedor, escolhe um modelo adequado ao PC; vale se você não quer escolher. Não testado pela PromptQuorum. [Análise](/power-local-llm/greencube-review)',
        ],
      },
      ollamaAlt: {
        id: 'ollama-alternatives',
        title: 'Alternativas ao Ollama',
        content:
          '**Se o Ollama não servir, o LM Studio é a alternativa gráfica mais próxima e o oMLX a nativa da Apple.** O Ollama tem licença MIT e funciona pela linha de comando.',
        items: [
          '**LM Studio** (0.4.31, 9 dez. 2026): App gráfico com navegador de modelos e modo servidor local; código fechado, gratuito para uso pessoal e profissional ([anúncio do LM Studio](https://lmstudio.ai/blog/free-for-work), 8 de julho de 2025). [Análise](/pt/power-local-llm/lm-studio-review)',
          '**oMLX** (v0.8.5, 4 dez. 2026): Servidor de inferência MLX com licença Apache-2.0 e app para Mac; somente Apple Silicon, macOS 15 ou posterior. [Análise](/pt/power-local-llm/omlx-review)',
          '**Jan** (v0.8.8, 28 out. 2026): App de chat de desktop que executa modelos localmente; escolha-o se preferir uma janela a um terminal. [Análise](/pt/power-local-llm/jan-review)',
        ],
      },
      openwebuiAlt: {
        id: 'openwebui-alternatives',
        title: 'Alternativas ao Open WebUI',
        content:
          '**Se o Open WebUI não servir, o LibreChat é a alternativa de navegador mais próxima e o AnythingLLM a feita para documentos.** O Open WebUI usa uma licença BSD-3-Clause modificada com cláusula de marca. Veja também [Melhores interfaces para LLM local](/pt/local-llms/best-local-llm-frontends).',
        items: [
          '**LibreChat** (v0.8.9, 17 nov. 2026): Interface de chat auto-hospedada com licença MIT que se conecta a backends locais como o Ollama. [Análise](/pt/power-local-llm/librechat-review)',
          '**LobeHub** (v2.3.12, 26 dez. 2026): App de chat auto-hospedável sob a licença própria LobeHub Community License; leia a licença antes de uso comercial. [Análise](/pt/local-llms/lobechat-review)',
          '**AnythingLLM** (v1.21.0, 11 dez. 2026): Com licença MIT; acrescenta chat de documentos no desktop e na web. [Análise](/pt/power-local-llm/anythingllm-review)',
          '**Chatbox** (v1.25.0, 11 dez. 2026): Cliente multiplataforma leve; a Community Edition é GPL-3.0. [Análise](/pt/local-llms/chatbox-review)',
        ],
      },
      pocketpalAlt: {
        id: 'pocketpal-alternatives',
        title: 'Alternativas ao PocketPal AI',
        content:
          '**O PocketPal AI (grátis, MIT) é um app de celular de código aberto; mude para o Locally AI para MLX, o Private LLM para Siri e Atalhos, ou o Google AI Edge Gallery para o app on-device do Google.** O PocketPal AI roda no iOS 15.1 ou posterior e no Android, e oferece nas versões das lojas uma compra única opcional do PocketPal Plus. Mais em [Melhores apps de LLM local para iPhone](/pt/power-local-llm/best-local-llm-apps-iphone).',
        items: [
          '**Locally AI** (1.67.0, 4 nov. 2026): Grátis, da equipe do LM Studio; exige iOS 18.1 ou posterior e usa Apple MLX. [Análise](/pt/power-local-llm/locally-ai-review)',
          '**Private LLM** (1.9.18, 28 out. 2026): R$ 29,90 pagamento único na App Store do Brasil (preço em 13 dez. 2026), iOS 17.0 ou posterior; segundo o desenvolvedor, funciona com Siri e Atalhos. [Análise](/pt/power-local-llm/private-llm-review)',
          '**Google AI Edge Gallery** (1.0.24, 8 dez. 2026): App gratuito e de código aberto do Google (Apache-2.0) para Android 12+ e iOS 17+, com download para macOS; executa modelos de código aberto como o Gemma. [Análise](/pt/power-local-llm/google-ai-edge-gallery-review)',
          '**⚠️ Aviso de manutenção: sem atualização desde 27 set. 2024 (mais de 3 meses). Este app pode estar abandonado; confira antes de depender dele.**',
          '**MLC Chat** (1.6, 27 set. 2024): Grátis; o app do iPhone não recebe atualização desde 27 set. 2024, então pode estar abandonado. [Análise](/pt/power-local-llm/mlc-chat-review)',
        ],
      },
      otherTools: {
        id: 'other-tools',
        title: 'Motores, servidores e outras opções',
        content:
          '**Às vezes, procurar uma alternativa significa trocar de camada: o motor ou o servidor, e não o app de chat.** Estas ferramentas não estão na tabela dos 15 apps.',
        items: [
          '**llama.cpp** (MIT): o motor de inferência por trás de muitas ferramentas locais; o `llama-server` oferece uma API compatível com a OpenAI. Escolha para ter controle direto. [Explicação](/pt/power-local-llm/llama-cpp-explained)',
          '**KoboldCpp** (AGPL-3.0, v1.127.1, 21 dez. 2026): um único arquivo executável para Windows, Linux e macOS, sem instalação. [Análise](/pt/power-local-llm/koboldcpp-review)',
          '**LocalAI** (MIT, v5.2.0, 5 dez. 2026): servidor auto-hospedado com APIs compatíveis com OpenAI e Anthropic; o projeto marca como experimental o instalador para Windows. [Explicação](/pt/power-local-llm/localai-explained)',
          '**vLLM** (Apache-2.0, v0.35.0, 8 dez. 2026): biblioteca de serving de alta vazão para servidores com muitas requisições, não um app de chat para desktop. [Explicação](/pt/power-local-llm/vllm-explained)',
          '**⚠️ O GPT4All não atualiza o repositório desde 27 mai. 2025 (mais de 6 meses).** O projeto provavelmente está inativo; verifique antes de instalar. App para desktop com licença MIT, última versão v3.10.0 (25 fev. 2025). [Análise](/pt/power-local-llm/gpt4all-review)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Trocar só por recursos que o app atual já tem.** Confira primeiro o changelog do app atual; vários desses apps lançam versões toda semana.',
          '**Ignorar a licença.** MIT, Apache-2.0, GPL-3.0, licenças comunitárias próprias e código fechado concedem direitos diferentes; leia a licença se pretende uso comercial.',
          '**Supor que todo app é totalmente local.** Msty, Chatbox, Open WebUI, AnythingLLM, LibreChat e LobeHub podem se conectar a provedores na nuvem.',
          '**Instalar um app abandonado.** O MLC Chat no iPhone não recebe atualização desde 27 set. 2024; prefira um app com versão recente.',
          '**Duplicar downloads de modelos.** Cada app pode guardar a própria cópia do mesmo modelo; apague os modelos que não usa mais.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Ollama — [ollama.com](https://ollama.com) (última versão v0.40.22, 5 dez. 2026; [notas da versão](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (última versão v0.8.8, 28 out. 2026; [notas da versão](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (última versão Msty Studio 3.0.2, 8 dez. 2026; [notas da versão](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (última versão v1.21.0, 11 dez. 2026; [notas da versão](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (última versão v0.14.0, 7 dez. 2026; [notas da versão](https://github.com/open-webui/open-webui/releases)).',
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (última versão 0.4.31, 9 dez. 2026; [notas da versão](https://lmstudio.ai/changelog/lmstudio)).',
          'oMLX — [omlx.ai](https://omlx.ai) (última versão v0.8.5, 4 dez. 2026; [notas da versão](https://github.com/jundot/omlx/releases)).',
          'LibreChat — [librechat.ai](https://www.librechat.ai) (última versão v0.8.9, 17 nov. 2026; [notas da versão](https://github.com/danny-avila/LibreChat/releases)).',
          'LobeHub — [lobehub.com](https://lobehub.com) (última versão v2.3.12, 26 dez. 2026; [notas da versão](https://github.com/lobehub/lobehub/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (última versão v1.25.0, 11 dez. 2026; [notas da versão](https://github.com/chatboxai/chatbox/releases)).',
          'Locally AI — [lmstudio.ai/locally](https://lmstudio.ai/locally) (última versão 1.67.0, 4 nov. 2026; [notas da versão](https://apps.apple.com/us/app/locally-ai/id6741426692)).',
          'Private LLM — [privatellm.app](https://privatellm.app) (última versão 1.9.18, 28 out. 2026; [notas da versão](https://apps.apple.com/app/apple-store/id6448106860)).',
          'Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (última versão 1.0.24, 8 dez. 2026; [notas da versão](https://github.com/google-ai-edge/gallery/releases)).',
          'MLC Chat — [llm.mlc.ai](https://llm.mlc.ai) (última versão 1.6, 27 set. 2024; [notas da versão](https://apps.apple.com/us/app/mlc-chat/id6448482937)).',
          'PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (última versão v1.25.1, 2 dez. 2026; [notas da versão](https://github.com/a-ghorbani/pocketpal-ai/releases)).',
          'Licença do Open WebUI — [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui/blob/main/LICENSE) (licença própria com cláusula de marca).',
          'Licença do LobeHub — [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub/blob/main/LICENSE) (LobeHub Community License).',
          'README do PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (MIT, compra opcional do PocketPal Plus nas versões das lojas).',
          'README do Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (Android 12+, iOS 17+, download para macOS).',
          'llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) (MIT; llama-server com API compatível com a OpenAI).',
          'KoboldCpp — [github.com/LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp) (última versão v1.127.1, 21 dez. 2026; [notas da versão](https://github.com/LostRuins/koboldcpp/releases)).',
          'LocalAI — [github.com/mudler/LocalAI](https://github.com/mudler/LocalAI) (última versão v5.2.0, 5 dez. 2026; [notas da versão](https://github.com/mudler/LocalAI/releases)).',
          'vLLM — [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm) (última versão v0.35.0, 8 dez. 2026; [notas da versão](https://github.com/vllm-project/vllm/releases)).',
          'GPT4All — [github.com/nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all) (última versão v3.10.0, 25 fev. 2025; [notas da versão](https://github.com/nomic-ai/gpt4all/releases)).',
          'Requisitos do LM Studio — [lmstudio.ai](https://lmstudio.ai/docs/app/system-requirements).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quais são as melhores alternativas ao LM Studio?',
            a: 'Ollama (linha de comando e API), Jan (app de chat de código aberto), Msty (nível gratuito, código fechado) e AnythingLLM (chat de documentos). O próprio LM Studio é de código fechado e, no Mac, exige Apple Silicon. As opções de código aberto da lista são Jan, Ollama e AnythingLLM.',
          },
          {
            q: 'Quais são as melhores alternativas ao Ollama?',
            a: 'LM Studio (app gráfico com modo servidor local), oMLX (Apache-2.0, somente Apple Silicon, macOS 15+) e Jan (app de chat de desktop).',
          },
          {
            q: 'Quais são as melhores alternativas ao Open WebUI?',
            a: 'LibreChat (MIT, auto-hospedado), LobeHub (licença própria), AnythingLLM (chat de documentos) e Chatbox (cliente leve).',
          },
          {
            q: 'Quais são as melhores alternativas ao PocketPal AI?',
            a: 'Locally AI (grátis, iOS 18.1+), Private LLM (R$ 29,90 pagamento único, iOS 17.0+) e Google AI Edge Gallery (grátis, Android 12+ e iOS 17+). O MLC Chat não recebe atualização no iPhone desde 27 set. 2024.',
          },
          {
            q: 'Qual é a melhor alternativa ao Google AI Edge Gallery?',
            a: 'O PocketPal AI (grátis, MIT, iOS e Android) é o app gratuito mais próximo; o Locally AI é a opção para iPhone da equipe do LM Studio.',
          },
          {
            q: 'Qual alternativa é de código aberto?',
            a: 'Jan, Ollama (MIT), AnythingLLM (MIT), LibreChat (MIT), oMLX (Apache-2.0), Google AI Edge Gallery (Apache-2.0), PocketPal AI (MIT) e a Community Edition do Chatbox (GPL-3.0). LM Studio, Msty e Private LLM são de código fechado; Open WebUI e LobeHub usam licenças próprias.',
          },
          {
            q: 'Existem alternativas ao LM Studio para Mac?',
            a: 'Sim: Ollama, Jan, Msty, AnythingLLM e oMLX. Para uma comparação completa no Mac, veja [Melhores apps de LLM local para Mac](/pt/power-local-llm/best-local-llm-apps-mac).',
          },
          {
            q: 'Quais alternativas funcionam no celular?',
            a: 'PocketPal AI, Locally AI, Private LLM e Google AI Edge Gallery. Veja [Melhores apps de LLM local para iPhone](/pt/power-local-llm/best-local-llm-apps-iphone) e [Melhores apps de LLM local para Android](/pt/power-local-llm/best-local-llm-apps-android).',
          },
          {
            q: 'Posso trocar sem perder meus modelos?',
            a: 'Muitas vezes não diretamente: cada app guarda os modelos na própria pasta. Alguns usam arquivos GGUF que você pode baixar de novo ou copiar; confira a documentação do app antes de apagar qualquer coisa.',
          },
          {
            q: 'Quais são as melhores alternativas ao AnythingLLM?',
            a: 'Open WebUI e LibreChat se você quer uma interface no navegador; Jan, LM Studio ou Msty se prefere uma janela de chat no desktop. Antes de trocar, compare os recursos de documentos de cada app com o que você usa no AnythingLLM.',
          },
          {
            q: 'Quais são as melhores alternativas ao oMLX?',
            a: 'O LM Studio é a opção gráfica mais próxima e roda modelos MLX no Apple Silicon; o Ollama serve para linha de comando e API; o llama.cpp dá controle direto. O oMLX exige Apple Silicon e macOS 15 ou posterior.',
          },
          {
            q: 'Qual alternativa ao Ollama funciona no Windows?',
            a: 'LM Studio (x64 e ARM), Jan, KoboldCpp (um único arquivo .exe) e llama.cpp funcionam no Windows. O oMLX é só para Macs com Apple Silicon.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Melhores apps de LLM local para Mac](/pt/power-local-llm/best-local-llm-apps-mac) — oito apps de Mac comparados.',
          '[Melhores apps de LLM local para iPhone](/pt/power-local-llm/best-local-llm-apps-iphone) — apps de celular em detalhe.',
          '[Melhores apps de LLM local para Android](/pt/power-local-llm/best-local-llm-apps-android) — equivalentes no Android.',
          '[Melhores interfaces para LLM local](/pt/local-llms/best-local-llm-frontends) — interfaces de chat no navegador e no desktop para o Ollama.',
          '[LM Studio, Jan e GPT4All](/pt/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — comparação de apps de desktop.',
          '[Diretório de software de LLM local](/pt/directory) — todos os apps de LLM local, filtráveis por plataforma e licença.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2026-12-16',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    designSkin: 'hub',
    title: 'بدائل تطبيقات النماذج اللغوية المحلية في 2026: خيارات بديلة لـ LM Studio وOllama وOpen WebUI وPocketPal AI',
    seoTitle: 'بدائل تطبيقات LLM المحلية 2026: مقارنة 15 تطبيقاً',
    intro:
      'إذا لم يناسبك LM Studio أو Ollama أو Open WebUI أو PocketPal AI، فيعرض هذا الدليل أقرب البدائل لكل منها مع التكلفة والترخيص والمنصة وأحدث إصدار قُرئ من المصدر الرسمي. ويغطي 15 تطبيقاً في أربع مجموعات: تطبيقات سطح المكتب وبيئات التشغيل وواجهات المتصفح وتطبيقات الهاتف.',
    metaDescription:
      'بدائل LM Studio وOllama وOpen WebUI وPocketPal AI: مقارنة 15 تطبيق LLM محلياً بحسب التكلفة والترخيص والمنصة وأحدث إصدار.',
    heroImage: '/images/local-llm-app-alternatives-hero-ar.webp',
    twitterDescription:
      'بدائل تطبيقات LLM المحلية في 2026: LM Studio وOllama وOpen WebUI وPocketPal AI مع أقرب الخيارات والترخيص والمنصة وتاريخ الإصدار.',
    audience:
      'مستخدمون يعرفون تطبيق LLM محلياً واحداً ويريدون مقارنته بالبدائل قبل التبديل.',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Beginner',
    primaryTerm: 'بدائل تطبيقات LLM المحلية',
    targetKeywords: [
      'بدائل Ollama',
      'بدائل LM Studio',
      'بدائل AnythingLLM',
      'بدائل lm studio',
      'بدائل ollama',
      'بدائل open webui',
      'بدائل pocketpal',
      'بدائل تطبيقات llm المحلية',
      'بديل google ai edge gallery',
      'بدائل lm studio على mac',
      'بديل ذكاء اصطناعي محلي',
    ],
    leadAnswerBlock:
      '**يعتمد أقرب بديل على ما تريد تغييره: Ollama أو Jan إن تركت LM Studio، وLM Studio أو oMLX إن تركت Ollama، وLibreChat أو AnythingLLM إن تركت Open WebUI، وLocally AI أو Private LLM أو Google AI Edge Gallery إن تركت PocketPal AI.** تُقارَن التطبيقات الـ15 أدناه استناداً إلى مصادر رسمية.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل بدائل LM Studio وOllama وOpen WebUI وPocketPal AI؟',
        answer:
          'أقرب بدائل LM Studio هي Ollama (سطر الأوامر وAPI) وJan (تطبيق دردشة مفتوح المصدر) وMsty وAnythingLLM. وبدائل Ollama: LM Studio (تطبيق رسومي بوضع خادم) وoMLX (Apple Silicon) وJan. وبدائل Open WebUI: LibreChat وLobeHub وAnythingLLM وChatbox. وعلى الهاتف يمكن استبدال PocketPal AI بـ Locally AI أو Private LLM أو Google AI Edge Gallery. أما MLC Chat فلم يتلقَّ تحديثاً على iPhone منذ 27 سبتمبر 2024.',
        bullets: [
          'بدائل LM Studio: Ollama وJan وMsty وAnythingLLM.',
          'بدائل Ollama: LM Studio وoMLX وJan.',
          'بدائل Open WebUI: LibreChat وLobeHub وAnythingLLM وChatbox.',
          'بدائل PocketPal AI: Locally AI وPrivate LLM وGoogle AI Edge Gallery وMLC Chat (متوقف عن التحديث).',
          'حُدّثت التطبيقات الـ15 جميعها خلال آخر 3 أشهر ما عدا MLC Chat (آخر تحديث 27 سبتمبر 2024).',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'أهم النقاط', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'كيف تختار بديلاً', anchor: '#which-app' },
      { label: 'جدول المقارنة', anchor: '#comparison-table' },
      { label: 'بدائل LM Studio', anchor: '#lmstudio-alternatives' },
      { label: 'بدائل Ollama', anchor: '#ollama-alternatives' },
      { label: 'بدائل Open WebUI', anchor: '#openwebui-alternatives' },
      { label: 'بدائل PocketPal AI', anchor: '#pocketpal-alternatives' },
      { label: 'المحركات والخوادم وخيارات أخرى', anchor: '#other-tools' },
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
          '**⚠️ لم يتلقَّ MLC Chat على iPhone أي تحديث منذ 27 سبتمبر 2024 (أكثر من 3 أشهر).** قد يكون غير مدعوم؛ تحقق قبل الاعتماد عليه.',
          '**بدائل LM Studio:** Ollama (سطر الأوامر وAPI، MIT) وJan (تطبيق دردشة مفتوح المصدر) وMsty (فئة مجانية، مغلق المصدر) وAnythingLLM (دردشة المستندات، MIT).',
          '**بدائل Ollama:** LM Studio (تطبيق رسومي بوضع خادم) وoMLX (لـ Apple Silicon فقط، macOS 15+) وJan.',
          '**بدائل Open WebUI:** LibreChat (MIT) وLobeHub (ترخيص خاص) وAnythingLLM وChatbox (النسخة المجتمعية بترخيص GPL-3.0).',
          '**بدائل PocketPal AI:** Locally AI (مجاني، iOS 18.1+) وPrivate LLM ($4.99 دفعة واحدة، iOS 17.0+) وGoogle AI Edge Gallery (مجاني، Android 12+ وiOS 17+).',
          '**راجع الترخيص قبل التبديل.** تتراوح التراخيص بين MIT وApache-2.0 وGPL-3.0 وتراخيص مجتمعية خاصة والمصدر المغلق.',
          '**يمكن لعدة تطبيقات استخدام نماذج سحابية أيضاً.** يمكن لـ Msty وChatbox وOpen WebUI وAnythingLLM وLibreChat وLobeHub الاتصال بمزوّدين سحابيين؛ راجع إعداد المزوّد إن كانت الخصوصية مهمة.',
          '**بلا اختبارات سرعة.** لم تقس PromptQuorum هذه التطبيقات؛ والمقارنة مبنية على حقائق من مصادر رسمية.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**التطبيقات المقارَنة:** 15 — Ollama وJan وMsty وAnythingLLM وOpen WebUI وLM Studio وoMLX وLibreChat وLobeHub وChatbox وLocally AI وPrivate LLM وGoogle AI Edge Gallery وMLC Chat وPocketPal AI.',
          '**مصدر المعلومات:** إصدارات GitHub وسجلات التغييرات الرسمية وصفحات App Store.',
          '**متوقف عن التحديث (أكثر من 3 أشهر):** MLC Chat، آخر تحديث على iPhone في 27 سبتمبر 2024.',
          '**نسخ مرشحة للإصدار:** oMLX v0.8.6rc1 (7 ديسمبر 2026) نسخة مرشحة؛ وتذكر هذه الصفحة الإصدار المستقر v0.8.5.',
          '**المنصات:** سطح المكتب (Mac وWindows وLinux) والمتصفح وiPhone وAndroid؛ راجع الجدول.',
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'كيف تختار بديلاً',
        content:
          '**حدّد ما تريد تغييره أولاً ثم اختر من قائمة ذلك التطبيق.** ترخيص مفتوح المصدر: Jan أو LibreChat أو AnythingLLM. تطبيق رسومي: LM Studio أو Jan. سطر أوامر أو API: Ollama. واجهة متصفح: LibreChat أو LobeHub. تطبيق هاتف: Locally AI أو Private LLM أو Google AI Edge Gallery.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'اختر البديل بحسب ما تريد تغييره أولاً: الترخيص أو الواجهة (نافذة أو طرفية أو متصفح) أو المنصة أو السعر.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّل معظم هذه التطبيقات النماذج نفسها. وتختلف في طريقة الاستخدام والتكلفة والترخيص والأجهزة المدعومة.',
          },
        ],
        items: [
          '**بعد اختيار التطبيق، اختر النموذج.** اختبرت Locul ‏14 نموذجًا على 50 مهمة مكتبية، بثلاث تشغيلات لكل مهمة. في مهام البريد الإلكتروني التي يمليها الشخص أو يعطي فيها ردًا تقريبيًا، أنجز نموذج واحد على الأقل بحجم الحاسوب المحمول 18 مهمة من 21، لكنه أنجز في مهام Excel مهمتين فقط من 8. [Locul Office AI Benchmark](https://locul.ai/research/office-ai-benchmark/)',
          '**النماذج المحلية ليست نماذج رائدة.** في الاختبار نفسه، أنجز Claude Opus 5.5 جميع مهام البريد الإلكتروني الـ21 وجميع مهام Excel الـ8، وأنجز GPT-5.4 ‏17 من 21 و7 من 8. تشغّل التطبيقات المحلية نماذج مفتوحة الأوزان أصغر على جهازك: تُعالج مدخلاتك محليًا، وتعمل دون اتصال، ولا توجد رسوم لكل رسالة. أما النماذج الرائدة عبر الإنترنت مثل ChatGPT أو Claude فهي أكبر بكثير وتتعامل بشكل أفضل مع الأعمال متعددة الخطوات مثل جداول البيانات، لكن بياناتك تُرسل إلى المزوّد. اختر المحلي من أجل الخصوصية والاستخدام دون اتصال والتكلفة، واختر نموذجًا رائدًا عندما تكون الدقة في المهام المعقدة أهم.',
          '**اقرأ الأرقام بحذر.** هذه نتائج Locul نفسها ولم نعد إنتاجها. تم تشغيل معظم النماذج بحجم الحاسوب المحمول في الاختبار على خوادم سحابية؛ ولم يعمل على حاسوب محمول حقيقي (MacBook Pro بمعالج M1 Pro وذاكرة 16 GB) سوى Gemma 3 4B، وقد غطّى 16 مهمة بريد إلكتروني فقط. قد تعطي أجهزتك نتائج مختلفة.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول المقارنة',
        content:
          '**مقارنة 15 تطبيقاً (التطبيقات الأربعة الأصلية وبدائلها) بحسب التكلفة والمنصة والتخصص.** أحدث الإصدارات مذكورة في كل قسم.',
        columns: ['التطبيق', 'التكلفة / الترخيص', 'المنصات', 'معروف بـ'],
        rows: [
          { 'التطبيق': '[Ollama](https://ollama.com)', 'التكلفة / الترخيص': 'مجاني (MIT)', 'المنصات': 'Mac وWindows وLinux', 'معروف بـ': 'سطر الأوامر وAPI' },
          { 'التطبيق': '[Jan](https://jan.ai)', 'التكلفة / الترخيص': 'مجاني (مفتوح المصدر)', 'المنصات': 'Mac وWindows وLinux', 'معروف بـ': 'دردشة مفتوحة المصدر' },
          { 'التطبيق': '[Msty](https://msty.ai)', 'التكلفة / الترخيص': 'مجاني جزئياً (مغلق)', 'المنصات': 'Mac وWindows وLinux', 'معروف بـ': 'دردشة بعدة نماذج' },
          { 'التطبيق': '[AnythingLLM](https://anythingllm.com)', 'التكلفة / الترخيص': 'مجاني (MIT)', 'المنصات': 'Mac وWindows وLinux وويب', 'معروف بـ': 'دردشة مع المستندات' },
          { 'التطبيق': '[Open WebUI](https://openwebui.com)', 'التكلفة / الترخيص': 'مجاني (BSD معدّل)', 'المنصات': 'المتصفح (Docker/pip)', 'معروف بـ': 'واجهة دردشة في المتصفح' },
          { 'التطبيق': '[LM Studio](https://lmstudio.ai)', 'التكلفة / الترخيص': 'مجاني (مغلق المصدر)', 'المنصات': 'Mac (Apple Silicon) وWindows وLinux', 'معروف بـ': 'تطبيق رسومي لسطح المكتب' },
          { 'التطبيق': '[oMLX](https://omlx.ai)', 'التكلفة / الترخيص': 'مجاني (Apache-2.0)', 'المنصات': 'Mac (Apple Silicon)', 'معروف بـ': 'خادم استدلال MLX' },
          { 'التطبيق': '[LibreChat](https://www.librechat.ai)', 'التكلفة / الترخيص': 'مجاني (MIT)', 'المنصات': 'المتصفح (استضافة ذاتية)', 'معروف بـ': 'واجهة دردشة لعدة مستخدمين' },
          { 'التطبيق': '[LobeHub](https://lobehub.com)', 'التكلفة / الترخيص': 'مجاني (ترخيص خاص)', 'المنصات': 'راجع lobehub.com', 'معروف بـ': 'إطار دردشة' },
          { 'التطبيق': '[Chatbox](https://chatboxai.app)', 'التكلفة / الترخيص': 'مجاني (GPL-3.0)', 'المنصات': 'سطح المكتب، ويب', 'معروف بـ': 'عميل خفيف' },
          { 'التطبيق': '[Locally AI](https://lmstudio.ai/locally)', 'التكلفة / الترخيص': 'مجاني', 'المنصات': 'iPhone وiPad (iOS 18.1+)', 'معروف بـ': 'MLX على iPhone' },
          { 'التطبيق': '[Private LLM](https://privatellm.app)', 'التكلفة / الترخيص': '$4.99 دفعة واحدة', 'المنصات': 'iPhone وiPad وMac', 'معروف بـ': 'Siri والاختصارات' },
          { 'التطبيق': '[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)', 'التكلفة / الترخيص': 'مجاني (Apache-2.0)', 'المنصات': 'Android 12+ وiOS 17+ وMac', 'معروف بـ': 'تطبيق Google على الجهاز' },
          { 'التطبيق': '[MLC Chat](https://llm.mlc.ai)', 'التكلفة / الترخيص': 'مجاني (مفتوح المصدر)', 'المنصات': 'iPhone وAndroid APK (متوقف)', 'معروف بـ': 'أدوات MLC LLM' },
          { 'التطبيق': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)', 'التكلفة / الترخيص': 'مجاني (MIT)', 'المنصات': 'iOS 15.1+ وAndroid', 'معروف بـ': 'تطبيق مجاني للهاتف' },
        ],
        note:
          'المنصات مأخوذة من صفحات المشاريع الرسمية وصفحات المتاجر. وحيث لا يُنشر متطلب، يذكر الجدول ذلك.',
      },
      lmstudioAlt: {
        id: 'lmstudio-alternatives',
        title: 'بدائل LM Studio',
        content:
          '**إن لم يناسبك LM Studio فأقرب بديل للمطورين هو Ollama، ولتطبيق دردشة مفتوح المصدر هو Jan.** LM Studio مغلق المصدر ويتطلب على Mac معالج Apple Silicon ونظام macOS 14 أو أحدث. ويمكن لمستخدمي Mac الاطلاع على [أفضل تطبيقات LLM المحلية لنظام Mac](/ar/power-local-llm/best-local-llm-apps-mac).',
        items: [
          '**Ollama** (v0.40.22، 5 ديسمبر 2026): بيئة تشغيل بترخيص MIT مع سطر أوامر وAPI عبر HTTP وتطبيق سطح مكتب؛ الأفضل حين تحتاج أدوات أخرى إلى API محلية. [مراجعة](/ar/power-local-llm/ollama-review)',
          '**Jan** (v0.8.8، 28 أكتوبر 2026): تطبيق دردشة مجاني مفتوح المصدر لسطح المكتب؛ ويذكر README نظام macOS 13.6 أو أحدث. [مراجعة](/ar/power-local-llm/jan-review)',
          '**Msty** (Msty Studio 3.0.2، 8 ديسمبر 2026): عميل دردشة مغلق المصدر بفئة مجانية؛ يستخدم النماذج المحلية والمزوّدين السحابيين. [مراجعة](/ar/power-local-llm/msty-review)',
          '**AnythingLLM** (v1.21.0، 11 ديسمبر 2026): بترخيص MIT مع دردشة مستندات مدمجة ومخزن متجهات مرفق. [مراجعة](/ar/power-local-llm/anythingllm-review)',
          '**GreenCube** (0.1.54، 11 ديسمبر 2026): تطبيق مدفوع لنظام Windows فقط (19.99 يورو مرة واحدة، مغلق المصدر) يقول مطوّره إنه يختار نموذجًا يناسب الجهاز؛ اختره إن كنت لا تريد الاختيار بنفسك. لم تختبره PromptQuorum. [المراجعة](/power-local-llm/greencube-review)',
        ],
      },
      ollamaAlt: {
        id: 'ollama-alternatives',
        title: 'بدائل Ollama',
        content:
          '**إن لم يناسبك Ollama فأقرب بديل رسومي هو LM Studio، وأقرب بديل أصلي على Apple هو oMLX.** Ollama بترخيص MIT ويعمل من سطر الأوامر.',
        items: [
          '**LM Studio** (0.4.31، 9 ديسمبر 2026): تطبيق رسومي مع متصفح للنماذج ووضع خادم محلي؛ مغلق المصدر، ومجاني للاستخدام الشخصي وفي العمل ([إعلان LM Studio](https://lmstudio.ai/blog/free-for-work)، 8 يوليو 2025). [مراجعة](/ar/power-local-llm/lm-studio-review)',
          '**oMLX** (v0.8.5، 4 ديسمبر 2026): خادم استدلال MLX بترخيص Apache-2.0 مع تطبيق Mac؛ لـ Apple Silicon فقط وmacOS 15 أو أحدث. [مراجعة](/ar/power-local-llm/omlx-review)',
          '**Jan** (v0.8.8، 28 أكتوبر 2026): تطبيق دردشة لسطح المكتب يشغّل النماذج محلياً؛ اخترْه إن فضّلت نافذة على الطرفية. [مراجعة](/ar/power-local-llm/jan-review)',
        ],
      },
      openwebuiAlt: {
        id: 'openwebui-alternatives',
        title: 'بدائل Open WebUI',
        content:
          '**إن لم يناسبك Open WebUI فأقرب بديل يعمل في المتصفح هو LibreChat، والمصمَّم للمستندات هو AnythingLLM.** يستخدم Open WebUI ترخيص BSD-3-Clause معدّلاً مع بند علامة تجارية. راجع أيضاً [أفضل واجهات LLM المحلية](/ar/local-llms/best-local-llm-frontends).',
        items: [
          '**LibreChat** (v0.8.9، 17 نوفمبر 2026): واجهة دردشة مستضافة ذاتياً بترخيص MIT تتصل بخلفيات محلية مثل Ollama. [مراجعة](/ar/power-local-llm/librechat-review)',
          '**LobeHub** (v2.3.12، 26 ديسمبر 2026): تطبيق دردشة قابل للاستضافة الذاتية بترخيص LobeHub Community License الخاص؛ اقرأ الترخيص قبل الاستخدام التجاري. [مراجعة](/ar/local-llms/lobechat-review)',
          '**AnythingLLM** (v1.21.0، 11 ديسمبر 2026): بترخيص MIT؛ يضيف دردشة المستندات على سطح المكتب والويب. [مراجعة](/ar/power-local-llm/anythingllm-review)',
          '**Chatbox** (v1.25.0، 11 ديسمبر 2026): عميل خفيف متعدد المنصات؛ والنسخة المجتمعية بترخيص GPL-3.0. [مراجعة](/ar/local-llms/chatbox-review)',
        ],
      },
      pocketpalAlt: {
        id: 'pocketpal-alternatives',
        title: 'بدائل PocketPal AI',
        content:
          '**PocketPal AI (مجاني، MIT) هو تطبيق هاتف مفتوح المصدر؛ انتقل إلى Locally AI من أجل MLX، أو Private LLM من أجل Siri والاختصارات، أو Google AI Edge Gallery لتطبيق Google على الجهاز.** يعمل PocketPal AI على iOS 15.1 أو أحدث وعلى Android، ويقدّم في نسخ المتاجر شراءً اختيارياً لمرة واحدة لـ PocketPal Plus. المزيد في [أفضل تطبيقات LLM المحلية لجهاز iPhone](/ar/power-local-llm/best-local-llm-apps-iphone).',
        items: [
          '**Locally AI** (1.67.0، 4 نوفمبر 2026): مجاني، من فريق LM Studio؛ يتطلب iOS 18.1 أو أحدث ويستخدم Apple MLX. [مراجعة](/ar/power-local-llm/locally-ai-review)',
          '**Private LLM** (1.9.18، 28 أكتوبر 2026): $4.99 دفعة واحدة في متجر App Store الأمريكي (السعر في 13 ديسمبر 2026)، iOS 17.0 أو أحدث؛ ويذكر المطوّر أنه يعمل مع Siri والاختصارات. [مراجعة](/ar/power-local-llm/private-llm-review)',
          '**Google AI Edge Gallery** (1.0.24، 8 ديسمبر 2026): تطبيق Google المجاني مفتوح المصدر (Apache-2.0) لـ Android 12+ وiOS 17+ مع تنزيل لنظام macOS؛ يشغّل نماذج مفتوحة المصدر مثل Gemma. [مراجعة](/ar/power-local-llm/google-ai-edge-gallery-review)',
          '**⚠️ تحذير صيانة: لا تحديث منذ 27 سبتمبر 2024 (أكثر من 3 أشهر). قد يكون هذا التطبيق غير مدعوم؛ تحقق قبل الاعتماد عليه.**',
          '**MLC Chat** (1.6، 27 سبتمبر 2024): مجاني؛ لم يتلقَّ تطبيق iPhone تحديثاً منذ 27 سبتمبر 2024، لذا قد يكون غير مدعوم. [مراجعة](/ar/power-local-llm/mlc-chat-review)',
        ],
      },
      otherTools: {
        id: 'other-tools',
        title: 'المحركات والخوادم وخيارات أخرى',
        content:
          '**قد يكون المقصود بالبحث عن بديل طبقةً أخرى: المحرك أو الخادم لا تطبيق الدردشة.** هذه الأدوات ليست ضمن جدول التطبيقات الـ15 أعلاه.',
        items: [
          '**llama.cpp** (MIT): محرك الاستدلال الذي تقوم عليه أدوات محلية كثيرة؛ ويوفر `llama-server` واجهة API متوافقة مع OpenAI. اختره للتحكم المباشر. [شرح](/ar/power-local-llm/llama-cpp-explained)',
          '**KoboldCpp** (AGPL-3.0، v1.127.1، 21 ديسمبر 2026): ملف تنفيذي واحد لأنظمة Windows وLinux وmacOS دون تثبيت. [مراجعة](/ar/power-local-llm/koboldcpp-review)',
          '**LocalAI** (MIT، v5.2.0، 5 ديسمبر 2026): خادم مستضاف ذاتياً بواجهات API متوافقة مع OpenAI وAnthropic؛ ويصف المشروع مثبّت Windows لتطبيق سطح المكتب بأنه تجريبي. [شرح](/ar/power-local-llm/localai-explained)',
          '**vLLM** (Apache-2.0، v0.35.0، 8 ديسمبر 2026): مكتبة تقديم عالية الإنتاجية للخوادم كثيرة الطلبات، وليست تطبيق دردشة لسطح المكتب. [شرح](/ar/power-local-llm/vllm-explained)',
          '**⚠️ لم يتلقَّ مستودع GPT4All أي تحديث منذ 27 مايو 2025 (أكثر من 6 أشهر).** الأرجح أن المشروع متوقف؛ تحقّق قبل التثبيت. تطبيق سطح مكتب بترخيص MIT، وأحدث إصدار v3.10.0 (25 فبراير 2025). [مراجعة](/ar/power-local-llm/gpt4all-review)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة',
        items: [
          '**التبديل لأجل ميزات يملكها التطبيق الحالي أصلاً.** راجع أولاً سجل تغييرات التطبيق الحالي؛ فعدة تطبيقات هنا تصدر إصدارات أسبوعياً.',
          '**إهمال الترخيص.** تمنح تراخيص MIT وApache-2.0 وGPL-3.0 والتراخيص المجتمعية الخاصة والمصدر المغلق حقوقاً مختلفة؛ اقرأ الترخيص إن كنت تنوي الاستخدام التجاري.',
          '**افتراض أن كل تطبيق محلي بالكامل.** يمكن لـ Msty وChatbox وOpen WebUI وAnythingLLM وLibreChat وLobeHub الاتصال بمزوّدين سحابيين.',
          '**تثبيت تطبيق متوقف عن التحديث.** لم يتلقَّ MLC Chat على iPhone تحديثاً منذ 27 سبتمبر 2024؛ فضّل تطبيقاً بإصدار حديث.',
          '**تكرار تنزيل النماذج.** قد يحتفظ كل تطبيق بنسخته من النموذج نفسه؛ احذف النماذج التي لم تعد تستخدمها.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'Ollama — [ollama.com](https://ollama.com) (أحدث إصدار v0.40.22، 5 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/ollama/ollama/releases)).',
          'Jan — [jan.ai](https://jan.ai) (أحدث إصدار v0.8.8، 28 أكتوبر 2026؛ [ملاحظات الإصدار](https://github.com/janhq/jan/releases)).',
          'Msty — [msty.ai](https://msty.ai) (أحدث إصدار Msty Studio 3.0.2، 8 ديسمبر 2026؛ [ملاحظات الإصدار](https://msty.ai/changelog)).',
          'AnythingLLM — [anythingllm.com](https://anythingllm.com) (أحدث إصدار v1.21.0، 11 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/Mintplex-Labs/anything-llm/releases)).',
          'Open WebUI — [openwebui.com](https://openwebui.com) (أحدث إصدار v0.14.0، 7 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/open-webui/open-webui/releases)).',
          'LM Studio — [lmstudio.ai](https://lmstudio.ai) (أحدث إصدار 0.4.31، 9 ديسمبر 2026؛ [ملاحظات الإصدار](https://lmstudio.ai/changelog/lmstudio)).',
          'oMLX — [omlx.ai](https://omlx.ai) (أحدث إصدار v0.8.5، 4 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/jundot/omlx/releases)).',
          'LibreChat — [librechat.ai](https://www.librechat.ai) (أحدث إصدار v0.8.9، 17 نوفمبر 2026؛ [ملاحظات الإصدار](https://github.com/danny-avila/LibreChat/releases)).',
          'LobeHub — [lobehub.com](https://lobehub.com) (أحدث إصدار v2.3.12، 26 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/lobehub/lobehub/releases)).',
          'Chatbox — [chatboxai.app](https://chatboxai.app) (أحدث إصدار v1.25.0، 11 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/chatboxai/chatbox/releases)).',
          'Locally AI — [lmstudio.ai/locally](https://lmstudio.ai/locally) (أحدث إصدار 1.67.0، 4 نوفمبر 2026؛ [ملاحظات الإصدار](https://apps.apple.com/us/app/locally-ai/id6741426692)).',
          'Private LLM — [privatellm.app](https://privatellm.app) (أحدث إصدار 1.9.18، 28 أكتوبر 2026؛ [ملاحظات الإصدار](https://apps.apple.com/app/apple-store/id6448106860)).',
          'Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (أحدث إصدار 1.0.24، 8 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/google-ai-edge/gallery/releases)).',
          'MLC Chat — [llm.mlc.ai](https://llm.mlc.ai) (أحدث إصدار 1.6، 27 سبتمبر 2024؛ [ملاحظات الإصدار](https://apps.apple.com/us/app/mlc-chat/id6448482937)).',
          'PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (أحدث إصدار v1.25.1، 2 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/a-ghorbani/pocketpal-ai/releases)).',
          'ترخيص Open WebUI — [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui/blob/main/LICENSE) (ترخيص خاص مع بند علامة تجارية).',
          'ترخيص LobeHub — [github.com/lobehub/lobehub](https://github.com/lobehub/lobehub/blob/main/LICENSE) (LobeHub Community License).',
          'README الخاص بـ PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) (MIT، شراء اختياري لـ PocketPal Plus في نسخ المتاجر).',
          'README الخاص بـ Google AI Edge Gallery — [github.com/google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) (Android 12+ وiOS 17+ وتنزيل لـ macOS).',
          'llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) (MIT؛ llama-server بواجهة API متوافقة مع OpenAI).',
          'KoboldCpp — [github.com/LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp) (أحدث إصدار v1.127.1، 21 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/LostRuins/koboldcpp/releases)).',
          'LocalAI — [github.com/mudler/LocalAI](https://github.com/mudler/LocalAI) (أحدث إصدار v5.2.0، 5 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/mudler/LocalAI/releases)).',
          'vLLM — [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm) (أحدث إصدار v0.35.0، 8 ديسمبر 2026؛ [ملاحظات الإصدار](https://github.com/vllm-project/vllm/releases)).',
          'GPT4All — [github.com/nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all) (أحدث إصدار v3.10.0، 25 فبراير 2025؛ [ملاحظات الإصدار](https://github.com/nomic-ai/gpt4all/releases)).',
          'متطلبات تشغيل LM Studio — [lmstudio.ai](https://lmstudio.ai/docs/app/system-requirements).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما أفضل بدائل LM Studio؟',
            a: 'Ollama (سطر الأوامر وAPI) وJan (تطبيق دردشة مفتوح المصدر) وMsty (فئة مجانية، مغلق المصدر) وAnythingLLM (دردشة المستندات). أما LM Studio نفسه فمغلق المصدر ويتطلب Apple Silicon على Mac. والخيارات مفتوحة المصدر في القائمة هي Jan وOllama وAnythingLLM.',
          },
          {
            q: 'ما أفضل بدائل Ollama؟',
            a: 'LM Studio (تطبيق رسومي بوضع خادم محلي) وoMLX (Apache-2.0، لـ Apple Silicon فقط، macOS 15+) وJan (تطبيق دردشة لسطح المكتب).',
          },
          {
            q: 'ما أفضل بدائل Open WebUI؟',
            a: 'LibreChat (MIT، استضافة ذاتية) وLobeHub (ترخيص خاص) وAnythingLLM (دردشة المستندات) وChatbox (عميل خفيف).',
          },
          {
            q: 'ما أفضل بدائل PocketPal AI؟',
            a: 'Locally AI (مجاني، iOS 18.1+) وPrivate LLM ($4.99 دفعة واحدة، iOS 17.0+) وGoogle AI Edge Gallery (مجاني، Android 12+ وiOS 17+). ولم يتلقَّ MLC Chat تحديثاً على iPhone منذ 27 سبتمبر 2024.',
          },
          {
            q: 'ما أفضل بديل لـ Google AI Edge Gallery؟',
            a: 'PocketPal AI (مجاني، MIT، iOS وAndroid) هو أقرب تطبيق مجاني؛ وLocally AI هو خيار iPhone من فريق LM Studio.',
          },
          {
            q: 'أي البدائل مفتوح المصدر؟',
            a: 'Jan وOllama (MIT) وAnythingLLM (MIT) وLibreChat (MIT) وoMLX (Apache-2.0) وGoogle AI Edge Gallery (Apache-2.0) وPocketPal AI (MIT) والنسخة المجتمعية من Chatbox (GPL-3.0). أما LM Studio وMsty وPrivate LLM فمغلقة المصدر؛ ويستخدم Open WebUI وLobeHub تراخيص خاصة.',
          },
          {
            q: 'هل توجد بدائل لـ LM Studio على Mac؟',
            a: 'نعم: Ollama وJan وMsty وAnythingLLM وoMLX. للمقارنة الكاملة على Mac راجع [أفضل تطبيقات LLM المحلية لنظام Mac](/ar/power-local-llm/best-local-llm-apps-mac).',
          },
          {
            q: 'أي البدائل يعمل على الهاتف؟',
            a: 'PocketPal AI وLocally AI وPrivate LLM وGoogle AI Edge Gallery. راجع [أفضل تطبيقات LLM المحلية لجهاز iPhone](/ar/power-local-llm/best-local-llm-apps-iphone) و[أفضل تطبيقات LLM المحلية لنظام Android](/ar/power-local-llm/best-local-llm-apps-android).',
          },
          {
            q: 'هل أستطيع التبديل دون فقدان نماذجي؟',
            a: 'غالباً ليس مباشرة: يحفظ كل تطبيق النماذج في مجلده الخاص. بعض التطبيقات تستخدم ملفات GGUF يمكنك إعادة تنزيلها أو نسخها؛ راجع وثائق التطبيق قبل حذف أي شيء.',
          },
          {
            q: 'ما أفضل بدائل AnythingLLM؟',
            a: 'Open WebUI وLibreChat إذا أردت واجهة في المتصفح؛ وJan أو LM Studio أو Msty إذا أردت نافذة دردشة على سطح المكتب. قبل التبديل قارن ميزات المستندات في كل تطبيق بما تستخدمه في AnythingLLM.',
          },
          {
            q: 'ما أفضل بدائل oMLX؟',
            a: 'LM Studio هو أقرب خيار رسومي ويشغّل نماذج MLX على Apple Silicon؛ وOllama مناسب لسطر الأوامر وAPI؛ وllama.cpp يمنح تحكماً مباشراً. ويتطلب oMLX نفسه Apple Silicon وmacOS 15 أو أحدث.',
          },
          {
            q: 'ما بديل Ollama الذي يعمل على Windows؟',
            a: 'تعمل على Windows كلٌّ من LM Studio (x64 وARM) وJan وKoboldCpp (ملف .exe واحد) وllama.cpp. أما oMLX فلأجهزة Mac بشرائح Apple Silicon فقط.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل تطبيقات LLM المحلية لنظام Mac](/ar/power-local-llm/best-local-llm-apps-mac) — مقارنة ثمانية تطبيقات لـ Mac.',
          '[أفضل تطبيقات LLM المحلية لجهاز iPhone](/ar/power-local-llm/best-local-llm-apps-iphone) — تطبيقات الهاتف بالتفصيل.',
          '[أفضل تطبيقات LLM المحلية لنظام Android](/ar/power-local-llm/best-local-llm-apps-android) — المقابل على Android.',
          '[أفضل واجهات LLM المحلية](/ar/local-llms/best-local-llm-frontends) — واجهات الدردشة في المتصفح وسطح المكتب لـ Ollama.',
          '[LM Studio وJan وGPT4All](/ar/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — مقارنة تطبيقات سطح المكتب.',
          '[دليل برامج LLM المحلية](/ar/directory) — كل تطبيقات LLM المحلية، قابلة للتصفية حسب المنصة والترخيص.',
        ],
      },
    },
  },
}
