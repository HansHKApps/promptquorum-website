// Power Local LLM — Best Local LLM Apps for Android in 2026
// Slug: best-local-llm-apps-android-2026
// EN-only in this iteration; DE/FR/JA/ZH render as "Coming Soon" via the article page.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { buildOgImageObject } from '@/lib/imageObjectSchema';

const OG_SLUG = 'best-local-llm-apps-android-2026';

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    originalSource: 'none',
    nugget: 'none-found',
    theme: 'Mobile & Edge LLMs',
    title: 'Best Local LLM Apps for Android: 6 Private Apps Compared',
    seoTitle: 'Private Local LLM on Android: 6 Apps and How to Choose',
    intro:
      '**PromptQuorum did not run these apps for this page; the picks follow each app\'s store listing, README or documentation. ⚠️ MLC Chat runs models on the phone\'s GPU according to MLC\'s Android docs, but its Android APK has had no update since 26 September 2024 (over two years), so it may be unmaintained: check before relying on it. In our editorial view, PocketPal AI is a well-balanced app for most users: it supports any GGUF model, downloads models from Hugging Face and has a polished native UI. Ollama via Termux is the power-user path — the full Ollama ecosystem (all models, OpenAI-compatible API, tool use) on your phone, at the cost of a terminal setup. Maid is the open-source purist pick: F-Droid distributed, able to run fully offline with local models, no Play Store dependency, and direct GGUF import. Layla is the beginner-friendly option with a curated model selection. Private AI is aimed at privacy-minded users and keeps setup simple and non-technical. Android users have a practical advantage over iPhone: sideloading, Termux, and the ability to install from F-Droid give access to tools that are simply not available on iOS.** Not every app listed on this page is free (Laria and the full version of Layla are paid apps), and most of the models are open-weight models that run on the phone; some apps can also connect to cloud services. Six Android apps run large language models on the phone in 2026, offline once a model is downloaded: MLC Chat, Maid, Layla, Ollama via Termux, Private AI, and PocketPal AI. They differ on GPU use, model library breadth, and Android integration — and the best choice depends on whether you want GPU execution (MLC Chat), maximum model flexibility (Ollama via Termux), or a polished native UI (Layla or PocketPal AI). This guide compares all six from their documentation, covering Snapdragon vs MediaTek vs Tensor G4 chipsets, Android fragmentation realities, and how each app handles storage and background limits. MemoryAI was added after the main comparison. Laria, Mobile LM Server and On Device LLM were added later. More Android lists: [offline dictation apps](/power-local-llm/best-offline-dictation-apps-for-android), [local AI personal assistants](/power-local-llm/best-local-ai-personal-assistants-for-android) and [chat with your documents](/power-local-llm/best-local-chat-with-documents-apps-for-android); for a short answer on which app to install first, see the [quick picks](/prompt-bites/best-local-llm-apps-android).',
    metaDescription:
      'Run a private local LLM on Android: PocketPal AI, Maid, Layla, Private AI, MLC Chat and Ollama via Termux, six apps compared from their documentation.',
    twitterDescription:
      'Android local AI: PocketPal AI for most users, Maid for GGUF, Ollama via Termux for power users, MLC Chat on the GPU (no app update since 2024).',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Qwen3 1.7B',
      'Qwen3 4B',
      'Llama 3.2 3B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM2 1.7B',
    ],
    current_hardware_mentioned: [
      'Snapdragon 8 Elite (Adreno GPU)',
      'Google Tensor G4',
      'MediaTek Dimensity 9400 APU',
    ],
    audience:
      'Android users who want to run AI models locally on their phone — without cloud APIs, without subscriptions, without sending data off-device. Covers beginners installing their first app through power users building Termux + Ollama pipelines.',
    readTime: '14 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local LLM apps for Android',
    targetKeywords: [
      'android local llm',
      'best android local llm app',
      'private llm android',
      'best local llm apps android',
      'run local ai android phone',
      'mlc chat android review',
      'ollama android termux',
      'pocketpal ai android',
      'offline ai android no internet',
    ],
    leadAnswerBlock:
      '**PocketPal AI is our pick for most Android users: any GGUF model, polished interface, Hugging Face downloads. ⚠️ MLC Chat, the GPU-based option, has had no update since 26 September 2024 and may be unmaintained: check before relying on it.**',
    quickAnswerTop: {
      en: {
        question: 'What is the best app to run local AI on Android in 2026?',
        answer:
          'PocketPal AI is our pick for most users: broad GGUF support, a polished UI and Hugging Face downloads. MLC Chat runs models on the phone\'s GPU according to MLC\'s Android docs, but its Android APK has had no update since 26 September 2024, so it may be unmaintained. Ollama via Termux gives the full Ollama ecosystem including tool use and an OpenAI-compatible API. PromptQuorum did not run these apps for this page; the picks follow each app\'s store listing, README or documentation.',
        bullets: [
          'MLC Chat — runs on the phone\'s GPU, per MLC\'s Android docs. APK only, no app update since 26 September 2024 (may be unmaintained).',
          'PocketPal AI — our pick for most users: GGUF support, polished UI, Hugging Face integration.',
          'Ollama via Termux — for power users: full Ollama ecosystem, tool use, OpenAI-compatible API on device.',
          'Maid — the open-source pick: F-Droid distribution, no Google Play dependency, direct GGUF import via file manager.',
          'Layla — for beginners: curated model downloads, simple onboarding, no terminal required.',
          'Private AI — aimed at privacy-first users: on-device chat and a simple setup.',
          'Android advantage: Termux, F-Droid, and sideloading unlock tools unavailable on iOS — Ollama via Termux has no iPhone equivalent.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Comparison Table', anchor: '#comparison-table' },
      { label: 'Which App Should You Choose?', anchor: '#which-app' },
      { label: 'Chipset Comparison: Snapdragon vs MediaTek vs Tensor', anchor: '#chipsets' },
      { label: 'MLC Chat', anchor: '#mlc-chat' },
      { label: 'Maid', anchor: '#maid' },
      { label: 'Layla', anchor: '#layla' },
      { label: 'Ollama via Termux', anchor: '#ollama-termux' },
      { label: 'Private AI', anchor: '#private-ai' },
      { label: 'PocketPal AI', anchor: '#pocketpal-ai' },
      { label: 'MemoryAI: Offline Chat with Editable Memory', anchor: '#memoryai' },
      { label: 'Laria: Paid Local and Cloud Model Assistant', anchor: '#laria' },
      { label: 'Mobile LM Server: Local API Server on Your Phone', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: Simple Offline Chat with Built-in Models', anchor: '#on-device-llm' },
      { label: 'Conduit: Client for Open WebUI and Your Own Endpoints', anchor: '#conduit' },
      { label: 'Skales: Agent App for Desktop and Phone', anchor: '#skales' },
      { label: 'Prefy: Closed-Beta Agent Workspace with an Android APK', anchor: '#prefy' },
      { label: 'Zero1LLM: Local AI With Desktop Connection', anchor: '#zero1llm' },
      { label: 'Kelivo: Chat Client for Your Own API Keys and Endpoints', anchor: '#kelivo' },
      { label: 'Synaplan: Phone Client for the Hosted Service or Your Own Server', anchor: '#synaplan' },
      { label: 'SeekerClaw: Phone Agent with a Cloud Model or Your Own Server', anchor: '#seekerclaw' },
      { label: 'Jenny: Phone Agent Whose GitHub APK Can Use Your Own Model Server', anchor: '#jenny' },
      { label: 'NobodyWho Chat: Offline Chat That Still Sends Crash Data', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (formerly Personal LLM): Offline Chat with Ads in the Free Version', anchor: '#private-ai-models' },
      { label: 'Android Fragmentation: Storage, RAM, and Background Limits', anchor: '#android-fragmentation' },
      { label: 'Sideload and Termux Paths', anchor: '#sideload-paths' },
      { label: 'All Android apps in the directory', anchor: '#all-apps' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'The slide deck below covers: 6 Android local LLM apps compared, chipset families (Snapdragon 8 Elite vs Tensor G4 vs MediaTek Dimensity 9400), app selection guide by use case, Android background-kill workarounds, and 6 common mistakes to avoid. Download the PDF as an Android local AI reference card.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MLC Chat runs models on the phone\'s GPU, per MLC\'s Android docs.** The app itself has had no update since 26 September 2024, so it may be unmaintained: check before relying on it.',
          '**In our editorial view, PocketPal AI is the pick for most Android users.** It supports the full GGUF ecosystem, integrates with Hugging Face for model downloads and has a polished mobile-native UI.',
          '**Ollama via Termux puts the full Ollama ecosystem and an OpenAI-compatible local API on Android.** It is not the only app here with a local API (Mobile LM Server and On Device LLM list one too), but it is the route with the whole Ollama model library and tool use.',
          '**Maid is the F-Droid / de-Googled pick.** No Play Store dependency, no Google account required, and direct GGUF import from the file manager. Suited to Android users who avoid Google services.',
          '**MemoryAI is the pick for documents, a memory you can edit, or a child using the phone.** It is free and offline, adds a PIN-locked Kid Mode and GGUF import, and Google Play lists build 1.0.94.',
          '**Laria is the paid pick for local models and cloud endpoints in one app.** It costs $3.99 on the US store (December 26, 2026), and the developer\'s page shows explicit sample content.',
          '**Mobile LM Server is the pick for an OpenAI- or Ollama-style API on the phone.** It is a free install with ads and in-app purchases, and its privacy policy and Data safety card differ on location.',
          '**On Device LLM is a simple free offline chat with seven built-in models.** It is a version 1.0 app with 1K+ installs, no update since 11 September 2026 and no public source repository found.',
          '**Android background limits are the biggest usability issue.** Android is widely reported to kill background processes aggressively on most OEM ROMs (especially Samsung, OnePlus, and Xiaomi). Apps doing active inference need to be locked in the recent apps tray or configured in battery optimization settings to avoid mid-generation interruptions.',
          '**Model storage is the second biggest Android issue.** Each GGUF model is 1–8 GB. Android\'s split between internal storage partitions means models must be stored in the app\'s private directory or a specifically configured location — not in "Downloads" for most apps.',
          '**The Android advantage is real: Termux and sideloading unlock tools with no iOS equivalent.** Ollama via Termux is not possible on iPhone. F-Droid apps and ADB sideloading give Android users access to apps that Google Play may not carry.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Suggested model for 12 GB Android:** Phi-4 Mini (3.8B, ~2.5 GB at Q4_K_M)',
          '**Suggested model for 8 GB Android:** Qwen3 1.7B or SmolLM2 1.7B; Gemma 3 1B for very constrained devices.',
          '**Minimum RAM for 3B models:** 6 GB device RAM. Below 6 GB, stick to 1.7B models.',
          '**Play Store vs F-Droid:** Layla, PocketPal AI, and Private AI are on Google Play. MLC Chat is an APK download linked in MLC\'s Android docs. Maid is on Google Play, GitHub and F-Droid. Ollama via Termux works best with Termux from F-Droid or GitHub.',
          '**Just want a quick "which app to install" answer?** See the [Android local LLM quick picks](/prompt-bites/best-local-llm-apps-android) — MLC Chat, Pocketpal, and Termux + Ollama in short.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparison Table',
        content:
          '**This comparison follows each app\'s store listing, README or documentation; PromptQuorum did not run the apps or measure their speed.** MLC\'s Android docs describe GPU execution for MLC Chat; PocketPal AI\'s README lists CPU, GPU (OpenCL on Qualcomm Adreno for Android) and NPU (Qualcomm Hexagon) paths.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MLC Chat runs on the phone\'s GPU according to MLC\'s Android docs, but its Android APK has had no update since 26 September 2024.',
          },
        ],
        columns: ['App', 'Install from', 'Best for'],
        rows: [
          {
            'App': '[MLC Chat](https://llm.mlc.ai)',
            'Install from': 'APK',
            'Best for': 'GPU-based chat (sideloaded APK)',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Install from': 'Google Play, GitHub, F-Droid',
            'Best for': 'Open-source / F-Droid users, full GGUF access',
          },
          {
            'App': '[Layla](https://www.layla-network.ai)',
            'Install from': 'Google Play',
            'Best for': 'Beginners, curated model downloads',
          },
          {
            'App': '[Ollama via Termux](https://ollama.com)',
            'Install from': 'Termux (F-Droid, GitHub)',
            'Best for': 'Power users, API access, tool use',
          },
          {
            'App': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Install from': 'Google Play',
            'Best for': 'Privacy-first users',
          },
          {
            'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Install from': 'Google Play',
            'Best for': 'Most users — polished UI + full GGUF ecosystem',
          },
          {
            'App': '[MemoryAI](/power-local-llm/memoryai-review)',
            'Install from': 'Google Play',
            'Best for': 'Documents, editable memory, Kid Mode',
          },
          {
            'App': '[Laria](/power-local-llm/laria-review)',
            'Install from': 'Google Play',
            'Best for': 'Local models plus cloud endpoints (paid app)',
          },
          {
            'App': '[Mobile LM Server](/power-local-llm/chaterminal-review)',
            'Install from': 'Google Play',
            'Best for': 'Local API server on the phone (ads, in-app purchases)',
          },
          {
            'App': '[On Device LLM](/power-local-llm/on-device-llm-review)',
            'Install from': 'Google Play',
            'Best for': 'Simple offline chat (no update since 11 Sep 2026)',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Which App Should You Choose?',
        content:
          '**The right app depends on your device chipset and how much you value customization over simplicity.** Android users split sharply between those who want a polished native experience (PocketPal AI, Layla) and those who want maximum control (Ollama via Termux, Maid). Unlike iPhone, Android allows both. For a deeper understanding of how model sizes map to RAM requirements across different devices, see the [VRAM requirements guide →](/local-llms/how-much-vram-local-llm).',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Choose MLC Chat if you want GPU execution on the phone and accept a sideloaded APK with no update since September 2024. Choose PocketPal AI if you want an all-round app with broad GGUF model support and a polished UI. Choose Ollama via Termux if you want a full local AI API on your phone and are comfortable with a terminal. Choose Maid if you want a fully open-source, F-Droid-distributed option with no Google dependency. Choose Layla if you are new to local AI and want curated model downloads. Choose Private AI if data privacy and minimal permissions are your primary concern.',
          },
        ],
        items: [
          '**Snapdragon phone:** MLC\'s Android docs say the demo APK is built for the Samsung S23 (Snapdragon 8 Gen 2). Start with MLC Chat only if you accept a sideloaded APK with no update since September 2024; otherwise start with PocketPal AI. If you need models not in MLC Chat\'s library, add PocketPal AI as your second app — it covers the full GGUF ecosystem.',
          '**Any Android, customization-first:** Ollama via Termux + a chat front-end that connects to the local Ollama server is a capable setup. Requires ~30 minutes of terminal work but gives OpenAI-compatible API, tool use, and access to the full Ollama model library.',
          '**De-Googled / privacy phone:** Maid from F-Droid. No Play Services dependency.',
          '**Documents, a memory you can edit, or a child using the phone:** MemoryAI. Free and offline, with a PIN-locked Kid Mode; the stores list 4 GB+ RAM.',
          '**Local models and cloud endpoints in one paid app:** Laria. Read its content and age-rating notes first.',
          '**A local OpenAI- or Ollama-style API on the phone:** Mobile LM Server. Expect ads and in-app purchases.',
          '**A simple free offline chat with built-in models:** On Device LLM. It is a version 1.0 app with no update since 11 September 2026, so it may be unmaintained.',
          '**8 GB RAM phone:** PocketPal AI or Maid with Qwen3 1.7B or SmolLM2 1.7B.',
          '**Samsung Galaxy (any model):** Be aware of Samsung\'s aggressive background kill. Lock the AI app in the recent apps tray and whitelist it in Device Care → Battery → Sleeping apps to prevent mid-inference termination.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If you have a Snapdragon phone and primarily want offline chat, run both MLC Chat and PocketPal AI (for longer-form work with models not available in MLC Chat\'s library). They are separate apps, so you can install both.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Chipset Comparison: Snapdragon vs MediaTek vs Tensor',
        content:
          '**Your phone\'s chipset decides which GPU and NPU paths an app can use.** Snapdragon, MediaTek Dimensity and Google Tensor use different GPU and AI-engine software, so check an app\'s README or store listing for the chips it names. PromptQuorum did not measure any chipset for this page.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MLC\'s Android docs say the demo APK is built for the Samsung S23 (Snapdragon 8 Gen 2) and needs a physical phone with a mobile GPU.',
          },
        ],
        columns: ['Chipset', 'Found in'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Found in': 'Galaxy S25 series, OnePlus 13, Xiaomi 15 Pro',
          },
          {
            'Chipset': 'Google Tensor G4',
            'Found in': 'Pixel 9 series',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Found in': 'Oppo Find X8 Pro, Vivo X200 Pro',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Found in': 'Galaxy S24 Ultra, OnePlus 12',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Warning: the MLC Chat app has had no update since 26 September 2024 (over two years ago), so it may be unmaintained; check before relying on it. It is not offered through Google Play in MLC\'s docs, only as an APK.** **MLC Chat (Machine Learning Compilation Chat) is the Android app of the MLC LLM project.** Developed by the MLC AI team, it compiles models using the MLC LLM framework and runs them on the phone\'s GPU; its Android docs do not describe NPU use.',
        items: [
          '**Model library:** Curated — MLC Chat ships a set of pre-compiled models optimized for mobile. Custom model import is available but requires the MLC compile toolchain — not a casual one-tap process.',
          '**GPU use:** Runs on the mobile GPU, per MLC\'s Android docs; no NPU path is documented.',
          '**Install path:** APK from MLC\'s Android docs ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), not Google Play. The demo APK is dated September 2024 and the docs say it is built for the Samsung S23 with Snapdragon 8 Gen 2. Source code at [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). The newest Android APK in MLC\'s [binary release repository](https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024) was published on 26 September 2024; the source repository still receives commits (the latest on 12 December 2026), but no newer Android APK has been published.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'MLC Chat\'s models are converted to MLC\'s own format and built into the app. For a model outside its library (e.g., a fine-tuned Mistral Small or a domain-specific model), MLC\'s Android docs describe converting the model and building your own app; PocketPal AI and Maid load a GGUF file directly.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid is the fully open-source Android local LLM app — built with React Native, using llama.cpp as its inference backend, and installable without Google Play from GitHub or F-Droid.** It supports direct GGUF import from the file manager.',
        items: [
          '**Model library:** Any GGUF model file can be loaded from local storage, per the README.',
          '**UI quality:** System prompt editor, temperature controls, and basic chat history management are present.',
          '**Offline reliability:** Background limits from OEM ROMs (Samsung, OnePlus) still apply.',
          '**Storage:** Loads GGUF files from local storage, per the README.',
          '**Install path:** Google Play (listing updated 2 September 2026), GitHub releases (version 3.0.0, 10 March 2026) and F-Droid, whose listing still shows the older version 2.0.4 from April 2025. Source code at [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). The last commit is dated 29 October 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If you are on GrapheneOS or a de-Googled Android build, Maid has no Google Play Services dependency. Download the current APK from the GitHub releases page and sideload it with ADB, or use the F-Droid client (its listing still shows the older version 2.0.4).',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla is a beginner-friendly Android local LLM app: during setup you pick a use case (Basic, Assistant, Friend, Roleplay, Image generation, Cloud or Expert) and Layla sets itself up for it, according to its download page.**',
        items: [
          '**Model library:** Layla suggests models during setup; its website describes loading your own GGUF file and running GGUF, LiteRT-LM and ExecuTorch models with control over quantisations and samplers.',
          '**Storage:** Layla manages model storage internally.',
          '**Install path:** Google Play Store, as a one-time purchase (not a subscription); the developer\'s [download page](https://www.layla-network.ai/download) also offers a free direct APK with limited features.',
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux is a route to a full local OpenAI-compatible API on Android — including tool use, function calling, and the ability to connect other apps to a locally running model.** Setup takes 20–30 minutes and requires terminal comfort, but the result is the same Ollama ecosystem that desktop users run on Mac and Linux, now on a phone. Other apps listed here, such as Mobile LM Server and On Device LLM, also offer a local API with a simpler setup.',
        numberedItems: [
          'Install Termux from F-Droid or GitHub rather than Google Play: Termux calls its Google Play build experimental, with missing functionality and bugs compared with the F-Droid build.',
          'In Termux: `pkg update && pkg install curl`',
          'Install Ollama: `pkg install ollama` — installs the Ollama package from the Termux repository.',
          'Pull a model: `ollama pull qwen3:1.7b` or `ollama pull phi4-mini`.',
          'Start the server: `ollama serve` (keep this running in a Termux session or use a background widget).',
          'Interact via Termux: `ollama run phi4-mini` — or connect any app that supports an OpenAI-compatible endpoint at `http://localhost:11434`.',
        ],
        items: [
          '**Model library:** The full Ollama model library is available via `ollama pull [model-name]`.',
          '**GPU use:** The Termux `ollama` package is built with a Vulkan backend ([build script](https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh)); whether it uses your phone\'s GPU depends on chip and driver, and PromptQuorum has not tested that.',
          '**Tool use and function calling:** Supported through the Ollama API, per Ollama\'s documentation. Connect any tool-use-capable frontend to localhost:11434.',
          '**Background reliability:** Problematic on Samsung and OnePlus without battery optimization whitelist. Create a Termux:Widget shortcut for `ollama serve` and lock Termux in the recent apps tray. Samsung One UI requires explicitly disabling "Sleeping Apps" for Termux.',
          '**Install path:** Termux from F-Droid, then `pkg install ollama`.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux on a phone is likely to be slower than Ollama on a desktop with a dedicated GPU, since a phone has far less memory and compute. Use it for convenience (offline pocket API, quick queries away from the desk) not for performance. For large-model quality on mobile, remote connection to a home machine running Ollama via Open WebUI in Chrome remains the better option.',
          },
          {
            type: 'tip',
            text: 'Install the Termux:Widget addon and create a one-tap shortcut that runs `ollama serve`. This lets you start the Ollama server from your Android home screen widget without opening Termux. Once serving, any app configured to use `localhost:11434` connects automatically.',
          },
        ],
      },
      privateAI: {
        id: 'private-ai',
        title: 'Private AI',
        content:
          '**Private AI is an Android local LLM app aimed at privacy-minded users who want on-device inference and a simple non-technical setup.** No independent audit of its network behaviour is cited here, so check the Google Play Data safety card and permission list before trusting it with sensitive text.',
        items: [
          '**Model library:** Curated set of models.',
          '**Offline use:** Intended to run offline once the model is downloaded; test it in airplane mode on your own phone.',
          '**Permissions:** Check the permission list on Google Play before installing; it can change with updates.',
          '**Install path:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If your use case involves sensitive professional text — legal drafts, medical notes, confidential business content — read Private AI\'s Data safety card and permission list first and follow your organisation\'s rules. For general productivity use, PocketPal AI is, in our editorial view, the better fit.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**In our editorial view, PocketPal AI is the pick for most Android users in 2026.** It combines the full GGUF model ecosystem (any model from Hugging Face), GPU acceleration and a polished native mobile UI.',
        items: [
          '**Model library:** Full GGUF ecosystem — browse and download directly from Hugging Face inside the app, or import local GGUF files. This covers the same breadth as Maid while adding a curated discovery interface.',
          '**GPU and NPU use:** The README lists CPU, GPU (OpenCL on Qualcomm Adreno for Android) and NPU (Qualcomm Hexagon) paths with fallback; which path runs depends on the phone and the model.',
          '**UI quality:** Gesture navigation, conversation management, system prompt editor, model benchmarking, and a per-model settings panel. Built with React Native + llama.rn.',
          '**Storage:** Models are downloaded inside the app or added from local storage, per the README.',
          '**Install path:** Google Play Store. Source code at [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'PocketPal AI\'s in-app model benchmarking tool (runs a short prompt and measures tok/sec) is useful for comparing model sizes on your specific phone. Run it on Phi-4 Mini, Qwen3 1.7B, and Qwen3 4B to find your device\'s practical speed ceiling before committing to a model for daily use.',
          },
        ],
      },
      memoryAI: {
        id: 'memoryai',
        title: 'MemoryAI: Offline Chat with Editable Memory',
        content:
          '**MemoryAI is a free offline chat app for Android with document Q&A, an editable on-device memory and a PIN-locked Kid Mode.**',
        items: [
          '**Model library:** Models download inside the app (0.3–4 GB each), and custom GGUF files can be imported from Hugging Face. It uses two inference engines: llama.cpp and Google\'s LiteRT.',
          '**Features:** Document Q&A, an Agent Memory you can open, edit and delete, hands-free voice (the developer’s manual says Android dictation may work online) and read-aloud, image understanding with vision models, and a Kid Mode locked behind a parent PIN.',
          '**Requirements and price:** Android 9+, 4 GB+ RAM. Free, with no ads, subscriptions or in-app purchases.',
          '**Privacy and licence:** Per the developer, chat, documents and memories stay on the device after the model download. The app sends usage events and crash reports (no chat content, per the developer).',
          '**Install path:** Google Play Store (5K+ downloads). First released on 30 March 2026, so it is a young app. Google Play lists build 1.0.94 (updated 24 December 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the store listings, the privacy policy and the developer, who reviewed our write-up; PromptQuorum did not test MemoryAI on a phone. Full notes: [MemoryAI review](/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: Paid Local and Cloud Model Assistant',
        content:
          '**Laria is a paid Android assistant that mixes downloadable local models with optional cloud endpoints.**',
        items: [
          '**Models and endpoints:** Downloads local models (Gemma, Granite, Qwen, Phi, SmolLM, Mistral and others, in LiteRT, ONNX and GGUF builds, per the developer) and can also connect to cloud and server endpoints such as OpenAI, Anthropic, Gemini, OpenRouter, Ollama and LM Studio, so not everything stays on the phone.',
          '**Features:** Chat with image input and voice. The model scores on the developer\'s page come from its own benchmark runs, not ours.',
          '**Price and update:** Paid install ($3.99 on the US Play store on December 26, 2026; other storefronts price it locally). Last updated 24 December 2026, 1K+ downloads. No version number is published.',
          '**Privacy and content:** The developer\'s privacy notice says nothing is collected when a local model is used, but the Play Data safety card also lists location as possibly shared. Sample replies on the developer\'s model page include sexually explicit companion-style text, and Play shows a Teen rating.',
          '**Install path:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing and the developer\'s pages; PromptQuorum did not test Laria on a phone. Full notes: [Laria review](/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: Local API Server on Your Phone',
        content:
          '**Mobile LM Server (Play title "Mobile LM Server: LM Studio AI") runs models on the phone and offers an OpenAI- and Ollama-compatible API server.**',
        items: [
          '**Engines and API:** LiteRT-LM and llama.cpp (GGUF) engines, an OpenAI- and Ollama-compatible API server and optional hybrid routing to the cloud, per the listing.',
          '**Cost and ads:** Free install, but Play labels it "Contains ads" and "In-app purchases"; what the purchases unlock is not documented.',
          '**Update and reach:** Version 1.2.2, updated 25 December 2026, Android 8.0+, 1K+ downloads, rated 3.5 from 54 ratings.',
          '**Privacy and licence:** The privacy policy says prompts and replies are never uploaded, but lists launch and model events, crash logs and approximate location for ad serving; the Data safety card says "No data collected" yet lists location as possibly shared. The developer page links no source repository and names no licence. "Chaterminal" is only the developer name, unrelated to the GitHub terminal tool of that name.',
          '**Install path:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing and the developer\'s privacy policy; PromptQuorum did not test Mobile LM Server on a phone. Full notes: [Mobile LM Server review](/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: Simple Offline Chat with Built-in Models',
        content:
          '**On Device LLM (Play title "Local LLM", by Feather AI) is a free Android chat app with seven built-in models and an optional local API.**',
        items: [
          '**Models:** Seven built-in models plus a pasted GGUF link; downloads come from Hugging Face by default. The inference engine is not named.',
          '**Local API:** An optional OpenAI-compatible API on port 11434, off by default and without authentication.',
          '**Price and update:** Free install, no ads per the description. Version 1.0, updated 11 September 2026 (106 days before 26 December 2026, so it may be unmaintained), Android 7.0+ (64-bit), 1K+ installs.',
          '**Privacy and licence:** The Play Data safety card says "No data collected", but the privacy policy says Firebase Analytics records anonymous events, and its contact address is a placeholder (SUPPORT@EXAMPLE.COM). No public source repository found.',
          '**Install path:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing and the developer\'s pages; PromptQuorum did not test On Device LLM on a phone. Full notes: [On Device LLM review](/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: Client for Open WebUI and Your Own Endpoints',
        content:
          '**Conduit is an Android and iPhone client for your own Open WebUI server that also connects directly to OpenAI-compatible endpoints, Ollama, OpenRouter and Hermes agents.**',
        items: [
          '**Backends:** Open WebUI, LibreChat (beta), direct OpenAI-compatible endpoints, Ollama, OpenRouter and Hermes agents; only on iPhone, Apple\'s on-device model (iOS 26) runs on the phone itself.',
          '**Features:** Streaming chat, file and image attachments, voice input and a voice-call mode, home-screen widgets and a share sheet.',
          '**Requirements and price:** Android 7.0+ per the website. Google Play lists the app with an Install button and no price, and free APKs are attached to the GitHub releases.',
          '**Privacy and licence:** The privacy policy says no backend of the developer receives your content; an optional push relay carries only encrypted notifications. GPL-3.0 source code.',
          '**Install path:** Google Play, or the APK on GitHub Releases. Version 4.3.5 was released on 21 December 2026; the Play listing shows 50K+ downloads.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing, the developer\'s website, privacy policy and GitHub repository; PromptQuorum did not test Conduit on a phone. Full notes: [Conduit review](/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: Agent App for Desktop and Phone',
        content:
          '**Skales is a proprietary AI agent app for Windows, Mac, Linux, Android and iPhone; its mobile app is available on Google Play.**',
        items: [
          '**What it does:** The maker describes an agent that plans and carries out multi-step tasks with tools and memory, using a model you choose. The phone app runs on its own or pairs with the desktop by QR code over an end-to-end encrypted relay, and the mobile page says it can also run a model on the device. We did not verify any of this.',
          '**Models:** For the Skales app as a whole, the maker names a free trial model, your own provider keys, Skales Local, Ollama and LM Studio; which of these the phone app supports was not checked.',
          '**Requirements and price:** Android 10+ per the maker. Skales is free for private use, education and businesses of up to two people; the Google Play listing (read on 26 December 2026) shows the mobile app as free to install, with 1K+ downloads.',
          '**Privacy and licence:** The privacy notice describes Skales as installed programs, not a cloud service, with API keys held in the operating system\'s secure storage on Android and iOS. The licence is proprietary and the source code is not published, so these claims cannot be audited independently.',
          '**Install path:** Google Play. The mobile app was last updated on Google Play on 24 November 2026 (mobile version 2.9.70); the desktop version 12.9.70 was released on 24 November 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the developer\'s website, privacy notice, licence and GitHub repository; PromptQuorum did not test Skales on a phone. Full notes: [Skales review](/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: Closed-Beta Agent Workspace with an Android APK',
        content:
          '**Prefy is a multi-model agent workspace whose Android version is a signed APK or a web app in Chrome, alongside apps for Mac, Windows and Linux.**',
        items: [
          '**What it does:** The maker describes agents that share one editable memory, 40+ connectors and approval steps before they send, book or pay, synced with the desktop apps and a Telegram bot. We did not verify any of this.',
          '**Models:** The phone app is a client of the workspace. The maker lists Claude, Codex, Gemini, Grok, Cursor (renamed Grok Build) and local Ollama as providers and describes Ollama for desktop and Linux setups, so running a model on the phone itself is not documented.',
          '**Requirements and price:** Android 11+ per the maker (package com.prefy.app). Prefy is in a closed beta with 100 starter messages; public prices follow after the beta.',
          '**Privacy and licence:** The privacy policy names Dear Innovations OÜ in Estonia and says prompts go to the AI provider you choose. No public source code was found for the app (the MIT repository on GitHub holds reference documents), and whether prompts for local models pass through Prefy\'s servers is not stated.',
          '**Install path:** Signed APK from [prefy.com/download/android](https://prefy.com/download/android) or the web app at [cloud.prefy.com](https://cloud.prefy.com); the download page links no Google Play listing. The newest changelog entry is dated 13 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the maker\'s website, privacy policy and changelog; PromptQuorum did not test Prefy on a phone. Full notes: [Prefy review](/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: Local AI With Desktop Connection',
        content: '**Zero1LLM is a proprietary local AI app whose Android version is on Google Play, alongside desktop apps for Windows, Mac and Linux.**',
        items: [
          '**What it does:** According to the Play listing, it runs supported models on the phone, connects to Zero1LLM on your Mac or PC, or uses cloud providers, and offers web search with sources and file attachments.',
          '**Price:** The maker lists a Free tier with the mobile app included; paid plans start at $15 a month.',
          '**Privacy:** The privacy policy says local chats stay on your devices; messages relayed between phone and computer pass through the maker\'s servers and are deleted after delivery, after three hours at most.',
          '**Install path:** Google Play; the listing shows an update on 23 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the Play listing and the maker\'s website and privacy policy; PromptQuorum did not test Zero1LLM on a phone. Full notes: [Zero1LLM review](/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: Chat Client for Your Own API Keys and Endpoints',
        content:
          '**Kelivo is an Android, iPhone and desktop chat client that connects to your own API keys and OpenAI-compatible endpoints instead of running models on the phone.**',
        items: [
          '**Backends:** Your own API keys, ChatGPT, Grok or Kimi Code sign-in and any OpenAI-compatible endpoint, including self-hosted models; Kelivo does not run the models itself.',
          '**Features:** Chat with web search, MCP servers, skills, long-term memory, image and document input, speech input and output, and workspaces where the model can edit files in a Linux sandbox on the phone.',
          '**Requirements and price:** Android 7.0+ per the README. Free; the APK comes from GitHub Releases, and PromptQuorum found no Google Play listing on 26 December 2026.',
          '**Privacy and licence:** The privacy policy says the developer collects no personal data and uses no analytics SDKs; prompts go to the providers you configure. The policy text read predates several features. AGPL-3.0 source code.',
          '**Install path:** APK on GitHub Releases (arm64-v8a, armeabi-v7a or x86_64). Version 1.3.10 was released on 14 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the README, the GitHub release and the privacy policy; PromptQuorum did not test Kelivo on a phone. Full notes: [Kelivo review](/power-local-llm/kelivo-review).',
          },
        ],
      },
      synaplan: {
        id: 'synaplan',
        title: 'Synaplan: Phone Client for the Hosted Service or Your Own Server',
        content:
          '**Synaplan is an Android app that is a client for a Synaplan server: [by default the service hosted by the maker](https://docs.synaplan.com/mobile-apps), metadist data management GmbH, or your own self-hosted instance.**',
        items: [
          '**Where your text goes:** With the default setting, chats and uploaded files go to the maker’s hosted service. You can point the app at your own server; whether text then leaves that server depends on the model set there (local through Ollama, or a cloud provider). Neither store listing describes a model that runs on the phone.',
          '**Features listed by the store:** Questions about your own files with sources, knowledge folders, voice input, live voice conversations and image generation.',
          '**Requirements and price:** Free to install, with optional subscriptions billed through Google Play.',
          '**Privacy and licence:** According to the developer’s Google Play data safety entry, the app may collect data, including personal info, and may share personal info and messages with third parties; data is encrypted in transit and deletion can be requested. The [server platform](https://github.com/metadist/synaplan) is published under Apache 2.0.',
          '**Install path:** [Google Play](https://play.google.com/store/apps/details?id=com.synaplan.app), listed as Synaplan: AI Chat & Knowledge. The listing was last updated on 9 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the store listing and the maker’s documentation, read on 25 December 2026; PromptQuorum did not test Synaplan on a phone. Full notes: [Synaplan review](/power-local-llm/synaplan-review).',
          },
        ],
      },
      seekerclaw: {
        id: 'seekerclaw',
        title: 'SeekerClaw: Phone Agent with a Cloud Model or Your Own Server',
        content:
          '**SeekerClaw is an open-source Android app that runs an AI agent on your phone, which you message in Telegram or Discord; [the model does not run on the phone](https://github.com/sepivip/SeekerClaw#limits).**',
        items: [
          '**Where your text goes:** Prompts and conversation context go to the model provider you choose (Claude, OpenAI, xAI Grok, OpenRouter) or to your own OpenAI-compatible server; the README and changelog name Ollama. Chat messages travel through Telegram or Discord.',
          '**Setup order:** The [README setup steps](https://github.com/sepivip/SeekerClaw#get-started) start with a cloud provider and add a custom endpoint in Settings afterwards. The endpoint form expects a non-empty API key and warns that plain http:// sends the key unencrypted. We did not connect the app to any server.',
          '**Features listed by the project:** Phone tools, long-term memory, scheduled jobs, web search, skills and remote tools over MCP. Optional Solana wallet features can move real money, and the README says transactions cannot be undone.',
          '**Requirements and price:** Android 14 or newer on arm64, 4 GB RAM or more per the project notes, and a Telegram bot token at setup. The app is free; a model provider may charge you. The README calls the app a beta.',
          '**Privacy and licence:** The [privacy policy](https://seekerclaw.xyz/privacy.html) says the developers run no server that receives your data. It also says Firebase Analytics is on by default and can be switched off. MIT-licensed [source code](https://github.com/sepivip/SeekerClaw).',
          '**Install path:** [Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) or the APK on GitHub Releases. [Version 2.4.0](https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0) was released on 30 November 2026; the last commit we found is dated 25 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the README, the source code, the privacy policy and the store listing, read on 25 December 2026; PromptQuorum did not test SeekerClaw on a phone. Full notes: [SeekerClaw review](/power-local-llm/seekerclaw-review).',
          },
        ],
      },
      jenny: {
        id: 'jenny',
        title: 'Jenny: Phone Agent Whose GitHub APK Can Use Your Own Model Server',
        content:
          '**Jenny is a free, open-source AI agent for Android that keeps memory and files on the phone; [only the free GitHub APK can use a model server you run](https://jenny.flagdizero.com/docs/reference/local-models/), such as Ollama or LM Studio.** The app ships no model.',
        items: [
          '**Two builds, one name:** The [Google Play app of the same name](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=en) is a subscription with a 3-day trial and then a monthly plan. Its [privacy policy](https://jenny.flagdizero.com/play/privacy/en/) says requests go through the maker\'s server and a routing service to a zero-data-retention model provider.',
          '**Where your text goes (GitHub build):** With your own server or your own API key, the model provider you choose receives messages, tool results and files the agent reads. The [privacy page](https://jenny.flagdizero.com/privacy/) says there is no Jenny account or server. Web searches go to Bing when the agent uses the search tool, and the app checks GitHub daily for updates.',
          '**Before you connect a server:** The [local models guide](https://jenny.flagdizero.com/docs/reference/local-models/) says the full loop from a phone to your own server over your network with TLS has not been verified on a real device. The maker advises HTTPS for addresses other than the phone itself. We did not connect the app to any server.',
          '**Safety:** The [security model](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/SECURITY.md) says `python_exec` is not a sandbox, prompt injection is not solved and API keys are stored in plain text.',
          '**Features listed by the maker:** On-device memory in Markdown, scheduled jobs, small apps built from a chat description, and use of other apps through an accessibility service on Android 14 or later.',
          '**Install path and licence:** [Signed APK from GitHub](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), about 82 MB, Android 8 or later; you sideload it. The APK is free; a hosted model provider may charge you. The code is AGPL-3.0, with name and mascot excluded. [Version 3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) was released on 18 December 2026; the last upstream update is dated 22 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the maker\'s documentation, privacy policies, source repository and store listing, read on 25 December 2026; PromptQuorum did not test Jenny on a phone. Full notes: [Jenny review](/power-local-llm/jenny-review).',
          },
        ],
      },
      nobodywhoChat: {
        id: 'nobodywho-chat',
        title: 'NobodyWho Chat: Offline Chat That Still Sends Crash Data',
        content:
          '**NobodyWho Chat is a free, open-source Android app that runs a downloaded model on the phone, listed as [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).**',
        items: [
          '**Models and features:** The [maker post](https://www.nobodywho.ai/posts/nobodywho-chat-app) names Gemma 4, Ministral, Granite, LFM and Qwen among the models you download inside the app. The maker also describes image and audio input on multimodal models, voice features and tool calling on selected models. The model list the app reads offered chat models of roughly 0.5 to 3.8 GB when checked.',
          '**Where your text goes:** According to the [privacy policy](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/), conversations are processed and stored on the phone. Anonymous crash reports and performance data for a sample of sessions go to the diagnostics service Sentry; they include the error type, app and OS version, device model and model name, not your messages. The policy describes no switch for these reports. Google Play lists app information and performance data as collected and possibly shared.',
          '**Web search:** It is off until you switch it on. Short search queries then go to DuckDuckGo, Brave Search or Mojeek, and the app loads result pages from those websites.',
          '**Requirements and price:** Free, with no account or subscription. We found no stated Android requirements on the pages read; the app [filters models by device memory](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts). The App Store listing names English, Danish, French, Portuguese and Spanish as languages.',
          '**Licence and import:** The [app code](https://github.com/nobodywho-ooo/NobodyWho-Chat) is published under EUPL-1.2. The README and store listings mention no import of your own model files.',
          '**Install path:** [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile). The listing was last updated on 17 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the store listings, the repository, the privacy policy and the maker post, read on 25 December 2026; PromptQuorum did not test NobodyWho Chat on a phone. Full notes: [NobodyWho Chat review](/power-local-llm/nobodywho-chat-review).',
          },
        ],
      },
      privateAiModels: {
        id: 'private-ai-models',
        title: 'Private AI Models (formerly Personal LLM): Offline Chat with Ads in the Free Version',
        content:
          '**Private AI Models, formerly Personal LLM, is a free Android app that, according to its maker, runs open models on the phone itself, listed on [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** The free version shows ads.',
        items: [
          '**Models and features:** The [official site](https://llm.chinesepowered.com/) and store listings describe Qwen 3.5, Gemma 4, GLM 4.6V Flash and Ministral 3 in the model catalogue, plus loading any GGUF file from a URL. They also describe searching attached PDF, text or Markdown files on the phone, image input with an add-on file, on-device read-aloud and a built-in speed test.',
          '**Where your text goes:** According to the [privacy policy](https://llm.chinesepowered.com/privacy.html), conversations stay on the device and are not collected; the exception it names is an answer you choose to report. Models are downloaded from Hugging Face or ModelScope, which see your IP address. Anonymous event counts and cleaned error messages go to PostHog and can be switched off in Settings; RevenueCat handles purchase records.',
          '**Ads:** Google AdMob serves ads in the free version. The data safety section on [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) says location, app activity and two other data types may be shared, and states that data cannot be deleted. The privacy policy says switching off usage counts deletes the install ID and unsent counts.',
          '**Requirements and price:** Android 7 or later. Models are 0.8–6 GB downloads, and the app shows whether one fits your phone’s RAM. Free with ads; the optional Pro purchase, as a subscription or one-time payment, removes them.',
          '**Licence and operator:** We found no public source repository. Each model has its own licence. Neither the privacy policy nor the [terms](https://llm.chinesepowered.com/terms.html) name a company; Google Play lists the developer as Chinese Powered Labs.',
          '**Install path:** [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm). The listing was last updated on 23 December 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The details above come from the official site, the store listings, the privacy policy and the terms, read on 25 December 2026; PromptQuorum did not install or test Private AI Models. Full notes: [Private AI Models review](/power-local-llm/private-ai-models-review).',
          },
        ],
      },
      androidFragmentation: {
        id: 'android-fragmentation',
        title: 'Android Fragmentation: Storage, RAM, and Background Limits',
        content:
          '**Android fragmentation creates three practical problems for local LLM apps: storage partition conflicts, inconsistent RAM allocation, and aggressive OEM background-kill policies.** All three affect model reliability across Samsung, OnePlus, Pixel, and other Android OEM devices in ways that do not occur on iOS.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Android fragmentation means a local LLM app can run fine on one phone and be stopped mid-inference on another, because each maker\'s background-kill policy terminates processes to save battery. Each Android OEM customizes these policies differently — Pixel follows AOSP standards most closely; Samsung, OnePlus, and Xiaomi are all widely reported to have more aggressive background kill by default.',
          },
        ],
        items: [
          '**Storage partitions:** Android\'s `/data/user/0/` (private app storage) and `/sdcard/` (shared storage) are separate partitions. Most local LLM apps store models in private app storage, which is not browsable in the file manager without root. If you want to share a GGUF file between Maid and PocketPal AI, it must be copied to a shared location first.',
          '**RAM allocation:** Android does not give third-party apps a guaranteed memory allocation. If the system needs RAM, it kills background processes — including inference processes. On phones with 12 GB RAM there is more headroom. On 8 GB RAM phones, launching any other app during inference can interrupt it.',
          '**Samsung One UI background kill:** Widely reported as one of the most aggressive among the major Android makers ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Navigate to Settings → Device Care → Battery → Background Usage Limits → Sleeping Apps, and manually remove any LLM app from this list. Also lock the app in the recent apps tray by tapping its icon.',
          '**OnePlus OxygenOS background kill:** Also widely reported as aggressive ([dontkillmyapp.com](https://dontkillmyapp.com/oneplus)). Go to Settings → Battery → Battery Optimization, find the LLM app, and set it to "Don\'t optimize". Additionally, lock the app in the recent apps overview.',
          '**Pixel (AOSP-nearest):** Background behavior is usually easier to predict than on the other makers listed here. Battery optimizer exclusion is still recommended for very long sessions.',
          '**Xiaomi MIUI/HyperOS:** Also often reported to kill background apps aggressively. The "Battery Saver" feature can terminate inference mid-generation. Go to Settings → Apps → Manage Apps → [app] → Battery Saver → No Restrictions.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Do not rely on Android\'s default background behavior for any local LLM app. On Samsung and OnePlus devices, the default policy can interrupt long inference sessions unless you explicitly whitelist the app in battery optimization settings. This is a common reason for an app stopping mid-response, for any app in this guide.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Sideload and Termux Paths: The Android Advantage',
        content:
          '**Android\'s sideloading and Termux ecosystem give Android users access to local AI tools that do not exist on iOS.** This is a practical difference between Android and iPhone for local AI use in 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — the Ollama API server running on the phone itself — works on Android; Apple\'s iOS sandboxing does not allow the equivalent Termux setup on iPhone.',
          },
        ],
        items: [
          '**Termux:** A Linux environment in an Android app. Install via F-Droid (not Play Store). Runs bash, Python, curl, and virtually any Linux ARM64 binary — including Ollama. Termux is not available on iOS.',
          '**F-Droid sideloading:** Install apps without Google Play — useful for Maid, Termux, and other open-source local AI tools. Download the F-Droid client APK, enable "Install from unknown sources" in Android security settings, install F-Droid, then install any F-Droid-listed app without a Google account.',
          '**ADB sideloading:** Advanced users can sideload APKs directly via Android Debug Bridge (`adb install [app.apk]`). This allows installing apps whose Play Store listing is region-restricted or has been removed. Only install APKs from the official release page of the project, and check the developer name first.',
          '**Custom ROM advantage:** LineageOS, GrapheneOS, and CalyxOS users can disable Google Play entirely and use F-Droid + ADB as their sole app install paths. No iOS equivalent exists.',
          '**Llama.cpp server mode via Termux:** Beyond Ollama, llama.cpp itself can be compiled via Termux and run in server mode — giving an alternative local API that some users prefer for its lower memory overhead compared to Ollama.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The Termux + Ollama setup also works as a local API server for other apps on the same phone. For example, apps like an Obsidian community AI plugin that supports Ollama or custom Shortcuts-style automation can query `localhost:11434/api/generate` to run AI tasks without internet — a genuinely useful home-screen automation pattern.',
          },
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'All Android apps in the directory',
        content: 'This table lists every Android app with a PromptQuorum review, grouped by category. It fills itself from the directory, so newly reviewed apps appear here without a manual edit. Click a name to open its review.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        content: '**Most failures with Android local LLM apps come from four avoidable mistakes.**',
        items: [
          '**Installing Termux from Google Play.** Termux describes its Google Play build as experimental, with missing functionality and bugs compared with the F-Droid build, and recommends F-Droid or GitHub for most users. Install Termux from F-Droid or GitHub before you run `pkg install ollama`.',
          '**Skipping battery optimization whitelist on Samsung.** Galaxy phones are widely reported to kill background processes aggressively ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). A long generation can be interrupted by the background-kill policy unless Termux or the LLM app is explicitly whitelisted.',
          '**Downloading models too large for the device.** A 7B Q4_K_M model (~4.7 GB) requires ~6 GB of available RAM. On a 12 GB phone with system overhead, this is tight. On an 8 GB phone, it will OOM-kill the app mid-generation. Use Phi-4 Mini (3.8B, ~2.5 GB) on 10–12 GB devices; on 8 GB it is tight, so use Qwen3 1.7B (~1.1 GB) there and below.',
          '**Assuming storage in Downloads is accessible.** Most local LLM apps store model files in private app storage (`/data/user/0/[app-package]/`), which is not browsable from the file manager without root. If you download a GGUF to the Downloads folder expecting the app to find it, it will not — use the app\'s built-in import function or point to the correct path in settings.',
          '**Running two inference apps simultaneously.** Each app loads the model into RAM. Two 3B models on a 12 GB phone leaves ~5 GB for the OS, which triggers kills. If you use both MLC Chat and PocketPal AI, close one before opening the other.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'MLC Chat GitHub and documentation — [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)',
          'Maid GitHub (Mobile Artificial Intelligence) — [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
          'PocketPal AI GitHub — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)',
          'Ollama official documentation — [ollama.com](https://ollama.com)',
          'Termux official documentation — [wiki.termux.com](https://wiki.termux.com)',
          'Snapdragon 8 Elite technical documentation — Qualcomm Developer Network',
          'MediaTek Dimensity 9400 APU specifications — MediaTek product page',
          'Google Tensor G4 chip overview — Google hardware documentation',
          'Android battery optimization and background process limits — Android developer documentation',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can a Pixel 9 Pro run a 7B model?',
            a: 'Yes, the Pixel 9 Pro has 16 GB RAM — enough headroom to hold a 7B Q4_K_M model (~4.7 GB model weight) with system RAM still available. Use PocketPal AI or Maid with a 7B GGUF for this use case. Expect slower replies than with smaller models; for quicker answers, pick Phi-4 Mini (3.8B).',
          },
          {
            q: 'Do these apps use the Snapdragon NPU?',
            a: 'It depends on the app. MLC\'s Android docs describe GPU execution for MLC Chat, and PocketPal AI\'s README lists Qualcomm Hexagon NPU paths. The other listings in this guide do not describe NPU use, so check each app\'s documentation for your chip.',
          },
          {
            q: 'Can I run local AI on a Samsung Galaxy S22?',
            a: 'Yes, on 8 GB RAM variants. The Galaxy S22 runs Snapdragon 8 Gen 1 (or Exynos 2200 in some regions). PocketPal AI and Maid with Qwen3 1.7B or SmolLM2 1.7B are the sensible starting point. Phi-4 Mini (3.8B) is feasible but tight on 8 GB RAM — close all other apps first. MLC\'s demo APK is built for the Snapdragon 8 Gen 2, so MLC Chat is not verified on Snapdragon 8 Gen 1.',
          },
          {
            q: 'Do I need to root my phone for local AI?',
            a: 'No. All six apps in this guide work on unrooted Android phones. Termux requires enabling "Install from unknown sources" for the F-Droid APK, but this is not rooting. Root is only relevant for accessing app-private storage directories from a file manager — not required for inference.',
          },
          {
            q: 'Can I use these apps with Termux?',
            a: 'Ollama via Termux is its own complete setup — you install Ollama inside Termux and interact via the Termux terminal. The other five apps (MLC Chat, Maid, Layla, Private AI, PocketPal AI) are standalone Android apps that do not interact with Termux. Power users run both: Ollama in Termux for API access and PocketPal AI for a polished chat UI.',
          },
          {
            q: 'How do they handle Android background limits?',
            a: 'Background limits are the biggest reliability issue for Android local LLM apps. Ollama via Termux is vulnerable to Samsung and OnePlus background-kill policies unless Termux is explicitly whitelisted in battery optimization settings. On Pixel, background behavior is usually easier to predict. On Samsung One UI, manually whitelist any LLM app in Device Care → Battery → Sleeping Apps.',
          },
          {
            q: 'Can I share local AI output to other apps?',
            a: 'Yes, from any app — copy the AI response and paste it anywhere.',
          },
          {
            q: 'Which app handles model storage best?',
            a: 'In our editorial view, PocketPal AI is the simplest to start with: its README describes searching and downloading GGUF models from Hugging Face inside the app, or adding one from local storage. Maid suits users who want to manage GGUF files manually via the file system. MLC Chat uses its own compiled model format (built with MLC LLM) that is not portable to other apps.',
          },
          {
            q: 'Can I run multiple models simultaneously?',
            a: 'Only if your device has enough RAM for both models plus the Android OS overhead. On a 16 GB Pixel 9 Pro: two Phi-4 Mini models (2.5 GB each) leave about 10 GB for Android and other apps, so they fit, although Android may still stop background apps. Closing one app before opening the other is the safer choice. Ollama via Termux supports model switching with a single `ollama serve` process, loading one model at a time.',
          },
          {
            q: 'Do any of these apps work on iPhone too?',
            a: 'Some do. PocketPal AI, MLC Chat and Layla also ship iOS builds, but Maid is Android-only, and Termux-style local API servers (Ollama via Termux) are not possible on iOS because of Apple\'s app sandboxing. If you are on iPhone, see the [Best Local LLM Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone) guide, which covers PocketPal AI, Private LLM, Locally AI, MLC Chat, and the delisted LLM Farm.',
          },
          {
            q: 'Is MLC Chat the official app, and how do I avoid fake clones on the Play Store?',
            a: 'The official MLC Chat app for Android comes from the MLC AI team as an APK linked in MLC\'s Android docs ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), with source at [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). The docs give no Google Play link, so do not assume a Play Store listing with this or a similar name is official. The app has had no update since 26 September 2024. For the apps in this guide that are on Google Play, check that the listed developer matches the project — PocketPal AI\'s source is at [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), and Maid\'s at [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
          {
            q: 'Is there a Private LLM app for Android?',
            a: 'The maker\'s site names no Android version: [Private LLM](https://privatellm.app) is offered for iPhone, iPad and Mac (site read on 26 December 2026), and our [Private LLM review](/power-local-llm/private-llm-review) lists the same platforms. On an Android phone, use one of the apps in this guide, such as PocketPal AI, Maid, Layla or Private AI (a separate app with a similar name).',
          },
          {
            q: 'Which of these Android apps are open source, and where is the code?',
            a: 'These projects publish their source code on GitHub, with the licence shown on each repository on 26 December 2026: [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) (MIT), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) (MIT), [MLC LLM](https://github.com/mlc-ai/mlc-llm), the engine behind MLC Chat (Apache-2.0), [Conduit](https://github.com/cogwheel0/conduit) (GPL-3.0), [Kelivo](https://github.com/Chevey339/kelivo) (AGPL-3.0), [SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT), [Jenny](https://github.com/flagdizero/jenny-android-ai-agent) (AGPL-3.0), [NobodyWho Chat](https://github.com/nobodywho-ooo/NobodyWho-Chat) (EUPL-1.2), [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) (Apache-2.0), [Off Grid](https://github.com/off-grid-ai/OGAM) (MIT) and [SmolChat](https://github.com/shubham0204/SmolChat-Android) (Apache-2.0). Google AI Edge Gallery, Off Grid and SmolChat are apps PromptQuorum did not test; see our [Google AI Edge Gallery review](/power-local-llm/google-ai-edge-gallery-review) and [Off Grid review](/power-local-llm/off-grid-ai-review). MLC LLM is still being developed, but the MLC Chat Android APK has had no update since 26 September 2024.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local AI on Android in 2026: What Is Possible, What Is Not, and the Apps We Cover](/power-local-llm/local-ai-on-android-guide) — the platform guide behind this list: capability map, RAM and chip limits, and what does not work offline.',
          '[Best Offline Dictation Apps for Android](/power-local-llm/best-offline-dictation-apps-for-android) — speech-to-text and voice-typing apps that work offline on a phone.',
          '[Best Local AI Personal Assistants for Android](/power-local-llm/best-local-ai-personal-assistants-for-android) — local AI apps for tasks and messages on a phone.',
          '[Best Local Chat With Documents Apps for Android](/power-local-llm/best-local-chat-with-documents-apps-for-android) — apps for asking questions about your own files on a phone.',
          '[Best Local LLM Apps for iPhone 2026](/power-local-llm/best-local-llm-apps-iphone) — the iOS equivalent: PocketPal AI, Private LLM, Locally AI, MLC Chat, and the iPhone inference landscape.',
          '[How to Run AI on a Tablet: iPad and Android (2026)](/power-local-llm/run-ai-on-tablet-ipad-android) — on-device vs remote connection for the larger screen, with tablet-specific recommendations.',
          '[Mobile LLM Models: Phi-4 Mini, Gemma, SmolLM](/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — model selection guide for mobile inference: which models fit on 4–16 GB phones.',
          '[Local LLM Software Directory 2026](/directory) — the full app directory including desktop apps, server backends, and frontends for all platforms.',
          '[Easiest Local AI App for Windows, Mac, and Linux](/power-local-llm/easiest-local-ai-app-windows-mac-linux) — the desktop counterpart: same philosophy of comparing apps by ease-of-use.',
          '[Best Local LLMs 2026](/local-llms/best-local-llms) — model authority article: which open-weight models to use across all hardware configurations.',
          '[Best Open-Source Alternatives to ChatGPT Plus](/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat, and Jan: feature comparison with ChatGPT Plus.',
          '[Best Qwen Model for Coding](/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder on Android via Termux + Ollama: feasibility and setup.',
          '[Best Local LLM Apps for Android: Quick Picks](/prompt-bites/best-local-llm-apps-android) — just want to know which app to install? Quick comparison of MLC Chat, Pocketpal, and Termux + Ollama.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Best Local LLM Apps for Android: 6 Private Apps Compared',
      datePublished: '2026-05-08',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/power-local-llm/best-local-llm-apps-android',
      inLanguage: 'en',
      image: buildOgImageObject(OG_SLUG, 'en'),
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
        sameAs: [
          '[www.linkedin.com/in/hanskuepper/](https://www.linkedin.com/in/hanskuepper/)',
          '[x.com/HansKuepperAPPs](https://x.com/HansKuepperAPPs)',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
      },
      'proficiencyLevel': 'Intermediate',
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Beste lokale LLM-Apps für Android: 6 private Apps im Vergleich',
    seoTitle: 'Lokale LLMs auf Android: 6 private Apps im Vergleich',
    intro:
      '**PromptQuorum hat diese Apps für diese Seite nicht ausgeführt; die Empfehlungen folgen dem Store-Eintrag, der README oder der Dokumentation der jeweiligen App. ⚠️ Laut der Android-Dokumentation von MLC führt MLC Chat Modelle auf der GPU des Telefons aus, doch das Android-APK hat seit dem 26. September 2024 (über zwei Jahre) kein Update erhalten, daher wird MLC Chat möglicherweise nicht mehr gepflegt: Prüfen Sie das, bevor Sie sich darauf verlassen. Nach unserer redaktionellen Einschätzung ist PocketPal AI eine ausgewogene App für die meisten Nutzer: sie unterstützt jedes GGUF-Modell, lädt Modelle von Hugging Face herunter und hat ein poliertes natives UI. Ollama via Termux ist der Power-User-Weg — das vollständige Ollama-Ökosystem (alle Modelle, OpenAI-kompatibler API, Tool Use) auf Ihrem Telefon, auf Kosten einer Terminal-Einrichtung. Maid ist die puristische Open-Source-Wahl: über F-Droid verteilt, mit lokalen Modellen vollständig offline nutzbar, keine Play Store-Abhängigkeit und direkter GGUF-Import. Layla ist die anfängerfreundliche Option mit kuratierter Modellauswahl. Private AI richtet sich an datenschutzbewusste Nutzer und hält die Einrichtung einfach und untechnisch. Android-Benutzer haben einen praktischen Vorteil gegenüber dem iPhone: Sideloading, Termux und die Möglichkeit, Apps von F-Droid zu installieren, geben Zugang zu Tools, die auf iOS einfach nicht verfügbar sind.** Nicht jede hier genannte App ist kostenlos (Laria und die Vollversion von Layla sind kostenpflichtig), und die meisten Modelle sind Open-Weight-Modelle, die auf dem Telefon laufen; einige Apps können sich auch mit Cloud-Diensten verbinden. Sechs Android-Apps führen große Sprachmodelle 2026 auf dem Telefon aus, offline nutzbar, sobald ein Modell heruntergeladen ist: MLC Chat, Maid, Layla, Ollama via Termux, Private AI und PocketPal AI. Sie unterscheiden sich in der GPU-Nutzung, Modellbibliotheksbreite und Android-Integration — und die beste Wahl hängt davon ab, ob Sie GPU-Ausführung wünschen (MLC Chat), maximale Modellflexibilität (Ollama via Termux) oder ein poliertes natives UI (Layla oder PocketPal AI). Dieser Leitfaden vergleicht alle sechs anhand ihrer Dokumentation und behandelt Snapdragon vs. MediaTek APU vs. Tensor G4 Chipsätze, Android-Fragmentierungsrealitäten und wie jede App Speicher und Hintergrundlimits handhabt. MemoryAI wurde nach dem Hauptvergleich ergänzt. Laria, Mobile LM Server und On Device LLM wurden später ergänzt. Weitere Android-Listen: [Offline-Diktier-Apps](/de/power-local-llm/best-offline-dictation-apps-for-android), [lokale KI-Assistenten](/de/power-local-llm/best-local-ai-personal-assistants-for-android) und [Chat mit eigenen Dokumenten](/de/power-local-llm/best-local-chat-with-documents-apps-for-android); eine kurze Antwort, welche App Sie zuerst installieren sollten, finden Sie in den [Schnellempfehlungen](/de/prompt-bites/best-local-llm-apps-android).',
    metaDescription:
      'Lokales LLM privat auf Android nutzen: PocketPal AI, Maid, Layla, Private AI, MLC Chat und Ollama via Termux, sechs Apps laut Dokumentation verglichen.',
    twitterDescription:
      'Lokale KI auf Android: PocketPal AI für die meisten, Maid für GGUF, Ollama via Termux für Power-User, MLC Chat auf der GPU (seit 2024 kein App-Update).',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Qwen3 1.7B',
      'Qwen3 4B',
      'Llama 3.2 3B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM2 1.7B',
    ],
    current_hardware_mentioned: [
      'Snapdragon 8 Elite (Adreno GPU)',
      'Google Tensor G4',
      'MediaTek Dimensity 9400 APU',
    ],
    audience:
      'Android-Anwender, die KI-Modelle lokal auf ihrem Telefon ausführen möchten — ohne Cloud-APIs, ohne Abonnements, ohne Daten außerhalb des Geräts zu senden. Reicht von Anfängern, die ihre erste App installieren, bis zu Power-Usern, die Termux + Ollama-Pipelines aufbauen.',
    readTime: '14 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'lokale LLM-Apps für Android',
    targetKeywords: [
      'best local llm apps android 2026',
      'run local ai android phone',
      'mlc chat android review',
      'ollama android termux',
      'pocketpal ai android',
      'offline ai android no internet',
    ],
    leadAnswerBlock:
      '**PocketPal AI ist unsere Empfehlung für die meisten Android-Nutzer: jedes GGUF-Modell, ausgereifte Oberfläche, Hugging-Face-Downloads. ⚠️ MLC Chat, die GPU-basierte Option, hat seit dem 26. September 2024 kein Update erhalten und wird womöglich nicht mehr gepflegt: Prüfen Sie das vorher.**',
    quickAnswerTop: {
      de: {
        question: 'Welche App ist die beste zum Ausführen lokaler KI auf Android 2026?',
        answer:
          'PocketPal AI ist unsere Empfehlung für die meisten: breite GGUF-Unterstützung, ausgereifte Oberfläche und Hugging-Face-Downloads. MLC Chat führt Modelle laut der Android-Dokumentation von MLC auf der GPU des Telefons aus, doch das Android-APK hat seit dem 26. September 2024 kein Update erhalten und wird daher möglicherweise nicht mehr gepflegt. Ollama via Termux bietet das vollständige Ollama-Ökosystem inklusive Tool Use und einer OpenAI-kompatiblen API. PromptQuorum hat diese Apps für diese Seite nicht ausgeführt; die Empfehlungen folgen dem Store-Eintrag, der README oder der Dokumentation der jeweiligen App.',
        bullets: [
          'MLC Chat — läuft laut Android-Dokumentation von MLC auf der GPU des Telefons. Nur als APK, seit dem 26. September 2024 kein App-Update (womöglich nicht mehr gepflegt).',
          'PocketPal AI — unsere Wahl für die meisten Nutzer: GGUF-Support, poliertes UI, Hugging Face Integration.',
          'Ollama via Termux — für Power-User: vollständiges Ollama-Ökosystem, Tool Use, OpenAI-kompatibler API auf dem Gerät.',
          'Maid — die Open-Source-Wahl: F-Droid-Verbreitung, keine Google Play-Abhängigkeit, direkter GGUF-Import via Dateimanager.',
          'Layla — für Anfänger: kuratierte Modelldownloads, einfaches Onboarding, kein Terminal erforderlich.',
          'Private AI — für datenschutzorientierte Nutzer gedacht: Chat auf dem Gerät und einfache Einrichtung.',
          'Android-Vorteil: Termux, F-Droid und Sideloading ermöglichen Tools, die auf dem iPhone nicht verfügbar sind — Ollama via Termux hat kein iPhone-Äquivalent.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Wichtigste Erkenntnisse', anchor: '#key-takeaways' },
      { label: 'Schnelle Fakten', anchor: '#quick-facts' },
      { label: 'Vergleichstabelle', anchor: '#comparison-table' },
      { label: 'Welche App sollten Sie wählen?', anchor: '#which-app' },
      { label: 'Chipset-Vergleich: Snapdragon vs MediaTek vs Tensor', anchor: '#chipsets' },
      { label: 'MLC Chat', anchor: '#mlc-chat' },
      { label: 'Maid', anchor: '#maid' },
      { label: 'Layla', anchor: '#layla' },
      { label: 'Ollama via Termux', anchor: '#ollama-termux' },
      { label: 'Private AI', anchor: '#private-ai' },
      { label: 'PocketPal AI', anchor: '#pocketpal-ai' },
      { label: 'MemoryAI: Offline-Chat mit editierbarem Gedächtnis', anchor: '#memoryai' },
      { label: 'Laria: kostenpflichtiger Assistent mit lokalen und Cloud-Modellen', anchor: '#laria' },
      { label: 'Mobile LM Server: lokaler API-Server auf dem Telefon', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: einfacher Offline-Chat mit integrierten Modellen', anchor: '#on-device-llm' },
      { label: 'Conduit: Client für Open WebUI und eigene Endpunkte', anchor: '#conduit' },
      { label: 'Skales: Agenten-App für Desktop und Smartphone', anchor: '#skales' },
      { label: 'Prefy: Agenten-Arbeitsbereich in der Closed Beta mit Android-APK', anchor: '#prefy' },
      { label: 'Zero1LLM: Lokale KI mit Desktop-Verbindung', anchor: '#zero1llm' },
      { label: 'Kelivo: Chat-Client für eigene API-Schlüssel und Endpunkte', anchor: '#kelivo' },
      { label: 'Synaplan: Smartphone-Client für den gehosteten Dienst oder den eigenen Server', anchor: '#synaplan' },
      { label: 'SeekerClaw: Agent auf dem Smartphone mit Cloud-Modell oder eigenem Server', anchor: '#seekerclaw' },
      { label: 'Jenny: Smartphone-Agent, dessen GitHub-APK Ihren eigenen Modellserver nutzen kann', anchor: '#jenny' },
      { label: 'NobodyWho Chat: Offline-Chat, der trotzdem Absturzdaten sendet', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (früher Personal LLM): Offline-Chat mit Werbung in der Gratisversion', anchor: '#private-ai-models' },
      { label: 'Android-Fragmentierung: Speicher, RAM und Hintergrundlimits', anchor: '#android-fragmentation' },
      { label: 'Sideload- und Termux-Wege', anchor: '#sideload-paths' },
      { label: 'Alle Android-Apps im Verzeichnis', anchor: '#all-apps' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Literatur', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'Das Folien-Deck behandelt: 6 Android-Apps für lokale LLMs im Vergleich, Chipsatz-Familien (Snapdragon 8 Elite vs Tensor G4 vs MediaTek Dimensity 9400), Auswahlhilfe nach Anwendungsfall, Workarounds gegen das Beenden im Hintergrund und 6 häufige Fehler. Laden Sie das PDF als Android-Referenzkarte für lokale KI herunter.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MLC Chat führt Modelle laut der Android-Dokumentation von MLC auf der GPU des Telefons aus.** Die App selbst hat seit dem 26. September 2024 kein Update erhalten und wird möglicherweise nicht mehr gepflegt: Prüfen Sie das, bevor Sie sich darauf verlassen.',
          '**Nach unserer redaktionellen Einschätzung ist PocketPal AI die Wahl für die meisten Android-Nutzer.** Sie unterstützt das vollständige GGUF-Ökosystem, integriert sich mit Hugging Face für Modelldownloads und hat ein poliertes mobile-natives UI.',
          '**Ollama via Termux bringt das vollständige Ollama-Ökosystem und eine OpenAI-kompatible lokale API auf Android.** Es ist nicht die einzige App hier mit lokaler API (auch Mobile LM Server und On Device LLM nennen eine), aber der Weg zur ganzen Ollama-Modellbibliothek und zu Tool Use.',
          '**Maid ist die F-Droid / De-Googled-Wahl.** Keine Play Store-Abhängigkeit, kein Google-Konto erforderlich und direkter GGUF-Import aus dem Dateimanager. Geeignet für Android-Nutzer, die Google-Dienste vermeiden.',
          '**MemoryAI ist die Wahl für Dokumente, ein editierbares Gedächtnis oder ein Kind am Telefon.** Die App ist kostenlos und offline, bringt einen PIN-geschützten Kindermodus und GGUF-Import mit, und Google Play listet Build 1.0.94.',
          '**Laria ist die kostenpflichtige Wahl für lokale Modelle und Cloud-Endpunkte in einer App.** Sie kostet im US-Store 3,99 $ (26. Dezember 2026), und die Seite des Entwicklers zeigt explizite Beispielinhalte.',
          '**Mobile LM Server ist die Wahl für eine API im OpenAI- oder Ollama-Stil auf dem Telefon.** Er ist kostenlos installierbar, mit Werbung und In-App-Käufen; Datenschutzerklärung und Data-Safety-Karte weichen beim Standort voneinander ab.',
          '**On Device LLM ist ein einfacher, kostenloser Offline-Chat mit sieben integrierten Modellen.** Die App ist Version 1.0 mit über 1.000 Installationen, ohne Update seit dem 11. September 2026 und ohne auffindbares öffentliches Quellcode-Repository.',
          '**Android-Hintergrundlimits sind das größte Usability-Problem.** Android beendet Hintergrundprozesse Berichten zufolge aggressiv auf den meisten OEM-ROMs (besonders Samsung, OnePlus und Xiaomi). Apps, die aktive Inferenz durchführen, müssen in der Übersicht der aktuellen Apps fixiert oder in den Batterieoptimierungseinstellungen konfiguriert werden, um Unterbrechungen mitten in der Generierung zu vermeiden.',
          '**Modellspeicher ist das zweitgrößte Android-Problem.** Jedes GGUF-Modell ist 1–8 GB groß. Androids Aufteilung zwischen internen Speicherpartitionen bedeutet, dass Modelle im privaten Verzeichnis der App oder an einem speziell konfigurierten Ort gespeichert werden müssen — nicht im "Downloads"-Ordner für die meisten Apps.',
          '**Der Android-Vorteil ist real: Termux und Sideloading ermöglichen Tools ohne iOS-Äquivalent.** Ollama via Termux ist auf dem iPhone nicht möglich. F-Droid-Apps und ADB-Sideloading geben Android-Nutzern Zugang zu Apps, die der Google Play Store möglicherweise nicht anbietet.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Schnelle Fakten',
        items: [
          '**Empfohlenes Modell für 12 GB Android:** Phi-4 Mini (3,8B, ~2,5 GB bei Q4_K_M).',
          '**Empfohlenes Modell für 8 GB Android:** Qwen3 1,7B oder SmolLM2 1,7B; Gemma 3 1B für sehr begrenzte Geräte.',
          '**Minimaler RAM für 3B-Modelle:** 6 GB Geräte-RAM. Darunter sollten Sie sich an 1,7B-Modelle halten.',
          '**Play Store vs. F-Droid:** Layla, PocketPal AI und Private AI sind im Google Play Store. MLC Chat ist ein APK-Download aus der Android-Dokumentation von MLC. Maid gibt es bei Google Play, GitHub und F-Droid. Ollama via Termux läuft am besten mit Termux von F-Droid oder GitHub.',
          '**Nur eine schnelle Antwort, welche App Sie installieren sollten?** Siehe die [Schnellauswahl für Android-LLM-Apps](/de/prompt-bites/best-local-llm-apps-android) — MLC Chat, Pocketpal und Termux + Ollama in Kürze.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Vergleichstabelle',
        content:
          '**Dieser Vergleich folgt dem Store-Eintrag, der README oder der Dokumentation der jeweiligen App; PromptQuorum hat die Apps nicht ausgeführt und ihre Geschwindigkeit nicht gemessen.** Die Android-Dokumentation von MLC beschreibt für MLC Chat die Ausführung auf der GPU; die README von PocketPal AI nennt CPU-, GPU- (OpenCL auf Qualcomm Adreno unter Android) und NPU-Pfade (Qualcomm Hexagon).',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MLC Chat läuft laut der Android-Dokumentation von MLC auf der GPU des Telefons, doch das Android-APK hat seit dem 26. September 2024 kein Update erhalten.',
          },
        ],
        columns: ['App', 'Bezugsquelle', 'Am besten geeignet für'],
        rows: [
          {
            'App': '[MLC Chat](https://llm.mlc.ai)',
            'Bezugsquelle': 'APK',
            'Am besten geeignet für': 'GPU-basierter Chat (manuell installiertes APK)',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Bezugsquelle': 'Google Play, GitHub, F-Droid',
            'Am besten geeignet für': 'Open-Source / F-Droid-Nutzer, vollständiger GGUF-Zugriff',
          },
          {
            'App': '[Layla](https://www.layla-network.ai)',
            'Bezugsquelle': 'Google Play',
            'Am besten geeignet für': 'Anfänger, kuratierte Modelldownloads',
          },
          {
            'App': '[Ollama via Termux](https://ollama.com)',
            'Bezugsquelle': 'Termux (F-Droid, GitHub)',
            'Am besten geeignet für': 'Power-User, API-Zugriff, Tool Use',
          },
          {
            'App': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Bezugsquelle': 'Google Play',
            'Am besten geeignet für': 'Datenschutz-orientierte Nutzer',
          },
          {
            'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Bezugsquelle': 'Google Play',
            'Am besten geeignet für': 'Die meisten Nutzer — poliertes UI + vollständiges GGUF-Ökosystem',
          },
          {
            'App': '[MemoryAI](/de/power-local-llm/memoryai-review)',
            'Bezugsquelle': 'Google Play',
            'Am besten geeignet für': 'Dokumente, editierbares Gedächtnis, Kindermodus',
          },
          {
            'App': '[Laria](/de/power-local-llm/laria-review)',
            'Bezugsquelle': 'Google Play',
            'Am besten geeignet für': 'Lokale Modelle plus Cloud-Endpunkte (kostenpflichtige App)',
          },
          {
            'App': '[Mobile LM Server](/de/power-local-llm/chaterminal-review)',
            'Bezugsquelle': 'Google Play',
            'Am besten geeignet für': 'Lokaler API-Server auf dem Telefon (Werbung, In-App-Käufe)',
          },
          {
            'App': '[On Device LLM](/de/power-local-llm/on-device-llm-review)',
            'Bezugsquelle': 'Google Play',
            'Am besten geeignet für': 'Einfacher Offline-Chat (kein Update seit 11.09.2026)',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Welche App sollten Sie wählen?',
        content:
          '**Die richtige App hängt von Ihrem Geräte-Chipset und davon ab, wie viel Wert Sie auf Anpassung gegenüber Einfachheit legen.** Android-Nutzer teilen sich scharf zwischen denjenigen, die eine polierte native Erfahrung wünschen (PocketPal AI, Layla) und denjenigen, die maximale Kontrolle wünschen (Ollama via Termux, Maid). Im Gegensatz zum iPhone ermöglicht Android beides.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Wählen Sie MLC Chat, wenn Sie GPU-Ausführung auf dem Telefon wünschen und ein manuell installiertes APK ohne Update seit September 2024 in Kauf nehmen. Wählen Sie PocketPal AI, wenn Sie eine Allround-App mit breiter GGUF-Modellunterstützung und poliertem UI wünschen. Wählen Sie Ollama via Termux, wenn Sie einen vollständigen lokalen KI-API auf Ihrem Telefon wünschen und mit einem Terminal vertraut sind. Wählen Sie Maid, wenn Sie eine vollständig Open-Source, F-Droid-verteilte Option ohne Google-Abhängigkeit wünschen. Wählen Sie Layla, wenn Sie neu bei lokaler KI sind und kuratierte Modelldownloads wünschen. Wählen Sie Private AI, wenn Datenschutz und minimale Berechtigungen Ihre primäre Sorge sind.',
          },
        ],
        items: [
          '**Snapdragon-Telefon:** Laut der Android-Dokumentation von MLC ist das Demo-APK für das Samsung S23 (Snapdragon 8 Gen 2) gebaut. Beginnen Sie mit MLC Chat nur, wenn Sie ein manuell installiertes APK ohne Update seit September 2024 akzeptieren; sonst beginnen Sie mit PocketPal AI. Wenn Sie Modelle benötigen, die nicht in der MLC-Chat-Bibliothek sind, fügen Sie PocketPal AI als Ihre zweite App hinzu — sie deckt das vollständige GGUF-Ökosystem ab.',
          '**Jedes Android, Anpassung an erster Stelle:** Ollama via Termux + ein Chat-Frontend, das sich mit dem lokalen Ollama-Server verbindet, ist ein leistungsfähiges Setup. Erfordert ~30 Minuten Terminal-Arbeit, bietet aber OpenAI-kompatiblen API, Tool Use und Zugriff auf die vollständige Ollama-Modellbibliothek.',
          '**De-Googled / Privacy-Telefon:** Maid von F-Droid. Keine Play Services-Abhängigkeit.',
          '**Dokumente, ein editierbares Gedächtnis oder ein Kind am Telefon:** MemoryAI. Kostenlos und offline, mit PIN-geschütztem Kindermodus; die Stores nennen mindestens 4 GB RAM.',
          '**Lokale Modelle und Cloud-Endpunkte in einer kostenpflichtigen App:** Laria. Lesen Sie zuerst die Hinweise zu Inhalten und Altersfreigabe.',
          '**Eine lokale API im OpenAI- oder Ollama-Stil auf dem Telefon:** Mobile LM Server. Rechnen Sie mit Werbung und In-App-Käufen.',
          '**Ein einfacher, kostenloser Offline-Chat mit integrierten Modellen:** On Device LLM. Es ist eine Version-1.0-App ohne Update seit dem 11. September 2026 und daher möglicherweise nicht mehr gepflegt.',
          '**8 GB RAM-Telefon:** PocketPal AI oder Maid mit Qwen3 1,7B oder SmolLM2 1,7B.',
          '**Samsung Galaxy (jedes Modell):** Seien Sie sich Samsungs aggressivem Hintergrund-Kill bewusst. Sperren Sie die KI-App in der Übersicht der aktuellen Apps und fügen Sie sie in Gerätewartung → Batterie → Schlafende Apps hinzu, um Unterbrechungen mitten in der Inferenz zu vermeiden.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wenn Sie ein Snapdragon-Telefon haben und hauptsächlich Offline-Chat wünschen, führen Sie sowohl MLC Chat als auch PocketPal AI (für längere Arbeiten mit Modellen, die nicht in MLCs Bibliothek verfügbar sind) aus. Es sind getrennte Apps, Sie können also beide installieren.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Chipset-Vergleich: Snapdragon vs. MediaTek vs. Tensor',
        content:
          '**Der Chipsatz Ihres Telefons bestimmt, welche GPU- und NPU-Pfade eine App nutzen kann.** Snapdragon, MediaTek Dimensity und Google Tensor setzen auf unterschiedliche GPU- und KI-Engine-Software; prüfen Sie daher in der README oder im Store-Eintrag einer App, welche Chips genannt werden. PromptQuorum hat für diese Seite keinen Chipsatz gemessen.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Laut der Android-Dokumentation von MLC ist das Demo-APK für das Samsung S23 (Snapdragon 8 Gen 2) gebaut und braucht ein echtes Telefon mit mobiler GPU.',
          },
        ],
        columns: ['Chipset', 'Zu finden in'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Zu finden in': 'Galaxy S25-Serie, OnePlus 13, Xiaomi 15 Pro',
          },
          {
            'Chipset': 'Google Tensor G4',
            'Zu finden in': 'Pixel 9-Serie',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Zu finden in': 'Oppo Find X8 Pro, Vivo X200 Pro',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Zu finden in': 'Galaxy S24 Ultra, OnePlus 12',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Warnung: Die App MLC Chat hat seit dem 26. September 2024 (vor über zwei Jahren) kein Update erhalten und wird möglicherweise nicht mehr gepflegt; prüfen Sie das, bevor Sie sich darauf verlassen. Die MLC-Dokumentation bietet sie nicht über Google Play an, sondern nur als APK.** **MLC Chat (Machine Learning Compilation Chat) ist die Android-App des Projekts MLC LLM.** Entwickelt vom MLC AI-Team, kompiliert es Modelle mit dem MLC-LLM-Framework, und führt sie auf der GPU des Smartphones aus; die Android-Dokumentation beschreibt keine NPU-Nutzung.',
        items: [
          '**Modellbibliothek:** Kuriert — MLC Chat wird mit einem Satz vorkompilierter Modelle ausgeliefert, optimiert für Mobilgeräte. Der Import von benutzerdefinierten Modellen ist verfügbar, erfordert aber die MLC-Compile-Toolchain — nicht einfach ein Eintipper-Prozess.',
          '**GPU-Nutzung:** Läuft laut Android-Dokumentation von MLC auf der mobilen GPU; ein NPU-Pfad ist nicht dokumentiert.',
          '**Installationspfad:** APK aus der Android-Dokumentation von MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), nicht Google Play. Das Demo-APK stammt von September 2024 und ist laut Dokumentation für das Samsung S23 mit Snapdragon 8 Gen 2 gebaut. Quellcode unter [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). Das neueste Android-APK im [Binär-Release-Repository](https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024) von MLC wurde am 26. September 2024 veröffentlicht; das Quellcode-Repository bekommt weiterhin Commits (der letzte am 12. Dezember 2026), ein neueres Android-APK wurde aber nicht veröffentlicht.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'MLC Chat nutzt Modelle im MLC-eigenen Format, die in die App eingebaut sind. Für ein Modell außerhalb der Bibliothek (z. B. ein feinabgestimmtes Mistral Small oder ein domänenspezifisches Modell) beschreibt die Android-Dokumentation von MLC, das Modell zu konvertieren und eine eigene App zu bauen; PocketPal AI und Maid laden eine GGUF-Datei direkt.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid ist die vollständig quelloffene Android-App für lokale LLMs — gebaut mit React Native, nutzt llama.cpp als Inferenz-Backend und lässt sich ohne Google Play über GitHub oder F-Droid installieren.** Sie unterstützt direkten GGUF-Import aus dem Dateimanager.',
        items: [
          '**Modellbibliothek:** Laut README lässt sich jede GGUF-Modelldatei aus dem lokalen Speicher laden.',
          '**UI-Qualität:** Systemprompt-Editor, Temperatur-Steuerelemente und grundlegende Chat-Historien-Verwaltung sind vorhanden.',
          '**Offline-Zuverlässigkeit:** Hintergrundlimits von OEM-ROMs (Samsung, OnePlus) gelten immer noch.',
          '**Speicher:** Lädt GGUF-Dateien laut README aus dem lokalen Speicher.',
          '**Installationspfad:** Google Play (Eintrag aktualisiert am 2. September 2026), GitHub-Releases (Version 3.0.0 vom 10. März 2026) und F-Droid, dessen Eintrag noch die ältere Version 2.0.4 vom April 2025 zeigt. Quellcode unter [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). Der letzte Commit stammt vom 29. Oktober 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wenn Sie auf GrapheneOS oder einem De-Googled Android-Build sind, hat Maid keine Google Play Services-Abhängigkeit. Laden Sie die aktuelle APK von der GitHub-Release-Seite herunter und installieren Sie sie per ADB, oder nutzen Sie den F-Droid-Client (dessen Eintrag zeigt noch die ältere Version 2.0.4).',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla ist eine anfängerfreundliche Android-App für lokale LLMs: Bei der Einrichtung wählen Sie einen Anwendungsfall (Basic, Assistant, Friend, Roleplay, Image generation, Cloud oder Expert), und Layla richtet sich laut Download-Seite entsprechend ein.**',
        items: [
          '**Modellbibliothek:** Layla schlägt bei der Einrichtung Modelle vor; laut Website lässt sich eine eigene GGUF-Datei laden, und GGUF-, LiteRT-LM- und ExecuTorch-Modelle laufen mit Kontrolle über Quantisierungen und Sampler.',
          '**Speicher:** Layla verwaltet Modellspeicher intern.',
          '**Installationspfad:** Google Play Store als Einmalkauf (kein Abo); auf der [Download-Seite](https://www.layla-network.ai/download) des Entwicklers gibt es außerdem ein kostenloses Direkt-APK mit eingeschränktem Funktionsumfang.',
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux ist ein Weg zu einer vollständigen lokalen OpenAI-kompatiblen API auf Android — einschließlich Tool Use, Function Calling und der Möglichkeit, andere Apps mit einem lokal laufenden Modell zu verbinden.** Das Setup dauert 20–30 Minuten und erfordert Terminal-Vertrautheit, aber das Ergebnis ist das gleiche Ollama-Ökosystem, das Desktop-Nutzer auf Mac und Linux betreiben, nun auf einem Telefon. Auch andere hier genannte Apps wie Mobile LM Server und On Device LLM bieten eine lokale API mit einfacherer Einrichtung.',
        numberedItems: [
          'Installieren Sie Termux von F-Droid oder GitHub statt aus Google Play: Termux bezeichnet seinen Google-Play-Build als experimentell, mit fehlenden Funktionen und Fehlern gegenüber dem F-Droid-Build.',
          'In Termux: `pkg update && pkg install curl`',
          'Installieren Sie Ollama: `pkg install ollama` — installiert das Ollama-Paket aus dem Termux-Repository.',
          'Ziehen Sie ein Modell: `ollama pull qwen3:1.7b` oder `ollama pull phi4-mini`.',
          'Starten Sie den Server: `ollama serve` (halten Sie dies in einer Termux-Sitzung laufen oder verwenden Sie ein Hintergrund-Widget).',
          'Interagieren Sie via Termux: `ollama run phi4-mini` — oder verbinden Sie eine beliebige App, die einen OpenAI-kompatiblen Endpoint auf `http://localhost:11434` unterstützt.',
        ],
        items: [
          '**Modellbibliothek:** Die vollständige Ollama-Modellbibliothek ist via `ollama pull [modell-name]` verfügbar.',
          '**GPU-Nutzung:** Das Termux-Paket `ollama` wird mit Vulkan-Backend gebaut ([Build-Skript](https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh)); ob es die GPU Ihres Handys nutzt, hängt von Chip und Treiber ab, und PromptQuorum hat das nicht getestet.',
          '**Tool Use und Function Calling:** Unterstützt über die Ollama-API, laut Ollama-Dokumentation. Verbinden Sie ein Tool-Use-fähiges Frontend mit localhost:11434.',
          '**Hintergrund-Zuverlässigkeit:** Problematisch auf Samsung und OnePlus ohne Batterieoptimierungs-Whitelist. Erstellen Sie eine Termux:Widget-Verknüpfung für `ollama serve` und sperren Sie Termux in der aktuellen Apps-Übersicht. Samsung One UI erfordert explizites Deaktivieren von "Schlafende Apps" für Termux.',
          '**Installationspfad:** Termux von F-Droid, dann `pkg install ollama`.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux auf einem Telefon dürfte langsamer sein als Ollama auf einem Desktop mit dedizierter GPU, da ein Telefon weit weniger Speicher und Rechenleistung hat. Verwenden Sie es aus Bequemlichkeit (Offline Pocket API, schnelle Anfragen weg vom Schreibtisch), nicht um Leistung. Für große-Modell-Qualität auf Mobilgeräten bleibt die Remote-Verbindung zu einem Home-Machine-Ollama via Open WebUI im Chrome die bessere Option.',
          },
          {
            type: 'tip',
            text: 'Installieren Sie das Termux:Widget Add-on und erstellen Sie eine Ein-Tap-Verknüpfung, die `ollama serve` ausführt. Dies ermöglicht es Ihnen, den Ollama-Server von Ihrem Android Home Screen Widget aus zu starten, ohne Termux zu öffnen. Nach dem Starten verbindet sich eine beliebige App, die zu `localhost:11434` konfiguriert ist, automatisch.',
          },
        ],
      },
      privateAI: {
        id: 'private-ai',
        title: 'Private AI',
        content:
          '**Private AI ist eine Android-App für lokale LLMs, die sich an datenschutzbewusste Nutzer richtet, die Inferenz auf dem Gerät und eine einfache, nicht-technische Einrichtung wünschen.** Eine unabhängige Prüfung ihres Netzwerkverhaltens wird hier nicht zitiert; prüfen Sie daher die Data-Safety-Karte und die Berechtigungsliste bei Google Play, bevor Sie ihr sensible Texte anvertrauen.',
        items: [
          '**Modellbibliothek:** Kuratierte Modellauswahl.',
          '**Offline-Nutzung:** Nach dem Modell-Download für den Offline-Betrieb gedacht; testen Sie das im Flugmodus auf Ihrem eigenen Telefon.',
          '**Berechtigungen:** Prüfen Sie vor der Installation die Berechtigungsliste bei Google Play; sie kann sich mit Updates ändern.',
          '**Installationspfad:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wenn Ihr Anwendungsfall sensible berufliche Texte umfasst — Rechtsentwürfe, medizinische Notizen, vertrauliche Geschäftsinhalte — lesen Sie zuerst die Data-Safety-Karte und die Berechtigungsliste von Private AI und halten Sie die Regeln Ihrer Organisation ein. Für allgemeine Produktivität ist PocketPal AI nach unserer redaktionellen Einschätzung die bessere Wahl.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**Nach unserer redaktionellen Einschätzung ist PocketPal AI die Wahl für die meisten Android-Nutzer 2026.** Sie kombiniert das vollständige GGUF-Modellökosystem (jedes Modell von Hugging Face), GPU-Beschleunigung und ein poliertes natives Mobile UI.',
        items: [
          '**Modellbibliothek:** Vollständiges GGUF-Ökosystem — durchsuchen und laden Sie direkt von Hugging Face in der App herunter, oder importieren Sie lokale GGUF-Dateien. Dies deckt die gleiche Breite wie Maid ab, während eine kuratierte Entdeckungs-Oberfläche hinzugefügt wird.',
          '**GPU- und NPU-Nutzung:** Die README nennt CPU-, GPU- (OpenCL auf Qualcomm Adreno unter Android) und NPU-Pfade (Qualcomm Hexagon) mit Fallback; welcher Pfad läuft, hängt vom Telefon und vom Modell ab.',
          '**UI-Qualität:** Gesten-Navigation, Gesprächsverwaltung, System-Prompt-Editor, Modell-Benchmarking und ein Pro-Modell-Einstellungs-Panel. Gebaut mit React Native + llama.rn.',
          '**Speicher:** Modelle werden laut README in der App heruntergeladen oder aus dem lokalen Speicher hinzugefügt.',
          '**Installationspfad:** Google Play Store. Quellcode unter [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Das In-App-Modell-Benchmarking-Werkzeug von PocketPal AI (führt eine kurze Anfrage aus und misst Token/Sek.) ist nützlich zum Vergleichen von Modellgrößen auf Ihrem spezifischen Telefon. Führen Sie es auf Phi-4 Mini, Qwen3 1,7B und Qwen3 4B aus, um die praktische Geschwindigkeitsgrenze Ihres Geräts zu finden, bevor Sie sich täglich für ein Modell entscheiden.',
          },
        ],
      },
      memoryAI: {
        id: 'memoryai',
        title: 'MemoryAI: Offline-Chat mit editierbarem Gedächtnis',
        content:
          '**MemoryAI ist eine kostenlose Offline-Chat-App für Android mit Dokumentenfragen, einem editierbaren Gedächtnis auf dem Gerät und einem PIN-geschützten Kindermodus.**',
        items: [
          '**Modellbibliothek:** Modelle werden in der App heruntergeladen (je 0,3–4 GB), und eigene GGUF-Dateien lassen sich von Hugging Face importieren. Die App nutzt zwei Inferenz-Engines: llama.cpp und Googles LiteRT.',
          '**Funktionen:** Dokumentenfragen, ein Agent Memory, das Sie öffnen, bearbeiten und löschen können, Freisprech-Sprachmodus (laut Handbuch des Entwicklers kann das Android-Diktat online arbeiten) und Vorlesen, Bildverständnis mit Vision-Modellen und ein Kindermodus hinter einer Eltern-PIN.',
          '**Voraussetzungen und Preis:** Android 9+, mindestens 4 GB RAM. Kostenlos, ohne Werbung, Abos oder In-App-Käufe.',
          '**Datenschutz und Lizenz:** Laut Entwickler bleiben Chats, Dokumente und Erinnerungen nach dem Modell-Download auf dem Gerät. Die App sendet Nutzungsereignisse und Absturzberichte (laut Entwickler ohne Chat-Inhalte).',
          '**Installation:** Google Play Store (über 5.000 Downloads). Erstveröffentlichung am 30. März 2026, die App ist also noch jung. Google Play listet Build 1.0.94 (aktualisiert am 24. Dezember 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus den Store-Einträgen, der Datenschutzerklärung und vom Entwickler, der unseren Text geprüft hat; PromptQuorum hat MemoryAI nicht auf einem Telefon getestet. Alle Details: [MemoryAI-Review](/de/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: kostenpflichtiger Assistent mit lokalen und Cloud-Modellen',
        content:
          '**Laria ist ein kostenpflichtiger Android-Assistent, der herunterladbare lokale Modelle mit optionalen Cloud-Endpunkten kombiniert.**',
        items: [
          '**Modelle und Endpunkte:** Lädt lokale Modelle herunter (laut Entwickler Gemma, Granite, Qwen, Phi, SmolLM, Mistral und weitere, als LiteRT-, ONNX- und GGUF-Builds) und kann sich auch mit Cloud- und Server-Endpunkten wie OpenAI, Anthropic, Gemini, OpenRouter, Ollama und LM Studio verbinden; nicht alles bleibt also auf dem Telefon.',
          '**Funktionen:** Chat mit Bildeingabe und Sprache. Die Modellbewertungen auf der Seite des Entwicklers stammen aus dessen eigenen Benchmark-Läufen, nicht von uns.',
          '**Preis und Update:** Kostenpflichtige Installation (3,99 $ im US-Play-Store am 26. Dezember 2026; Preise in Deutschland können abweichen; andere Länder haben lokale Preise). Zuletzt aktualisiert am 24. Dezember 2026, über 1.000 Downloads. Eine Versionsnummer wird nicht veröffentlicht.',
          '**Datenschutz und Inhalte:** Laut Datenschutzhinweis des Entwicklers wird bei lokalen Modellen nichts erhoben, die Data-Safety-Karte in Play nennt jedoch den Standort als möglicherweise geteilt. Beispielantworten auf der Modellseite des Entwicklers enthalten sexuell explizite Begleiter-Texte, und Play zeigt eine Altersfreigabe „Teen“.',
          '**Installation:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag und den Seiten des Entwicklers; PromptQuorum hat Laria nicht auf einem Telefon getestet. Alle Details: [Laria-Review](/de/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: lokaler API-Server auf dem Telefon',
        content:
          '**Mobile LM Server (Play-Titel „Mobile LM Server: LM Studio AI“) führt Modelle auf dem Telefon aus und bietet einen OpenAI- und Ollama-kompatiblen API-Server.**',
        items: [
          '**Engines und API:** Laut Eintrag LiteRT-LM- und llama.cpp-Engines (GGUF), ein OpenAI- und Ollama-kompatibler API-Server und optionales Hybrid-Routing in die Cloud.',
          '**Kosten und Werbung:** Kostenlos installierbar, aber Play kennzeichnet ihn mit „Enthält Werbung“ und „In-App-Käufe“; was die Käufe freischalten, ist nicht dokumentiert.',
          '**Update und Reichweite:** Version 1.2.2, aktualisiert am 25. Dezember 2026, Android 8.0+, über 1.000 Downloads, Bewertung 3,5 aus 54 Bewertungen.',
          '**Datenschutz und Lizenz:** Die Datenschutzerklärung sagt, Prompts und Antworten würden nie hochgeladen, nennt aber Start- und Modellereignisse, Absturzprotokolle und den ungefähren Standort für die Werbeauslieferung; die Data-Safety-Karte sagt „Keine Daten erhoben“, nennt den Standort aber als möglicherweise geteilt. Die Entwicklerseite verlinkt kein Quellcode-Repository und nennt keine Lizenz. „Chaterminal“ ist nur der Entwicklername und hat nichts mit dem gleichnamigen GitHub-Terminal-Tool zu tun.',
          '**Installation:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag und der Datenschutzerklärung des Entwicklers; PromptQuorum hat Mobile LM Server nicht auf einem Telefon getestet. Alle Details: [Mobile-LM-Server-Review](/de/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: einfacher Offline-Chat mit integrierten Modellen',
        content:
          '**On Device LLM (Play-Titel „Local LLM“, von Feather AI) ist eine kostenlose Android-Chat-App mit sieben integrierten Modellen und einer optionalen lokalen API.**',
        items: [
          '**Modelle:** Sieben integrierte Modelle plus ein eingefügter GGUF-Link; Downloads kommen standardmäßig von Hugging Face. Die Inferenz-Engine wird nicht genannt.',
          '**Lokale API:** Eine optionale OpenAI-kompatible API auf Port 11434, standardmäßig aus und ohne Authentifizierung.',
          '**Preis und Update:** Kostenlos installierbar, laut Beschreibung ohne Werbung. Version 1.0, aktualisiert am 11. September 2026 (106 Tage vor dem 26. Dezember 2026, daher möglicherweise nicht mehr gepflegt), Android 7.0+ (64 Bit), über 1.000 Installationen.',
          '**Datenschutz und Lizenz:** Die Data-Safety-Karte in Play sagt „Keine Daten erhoben“, die Datenschutzerklärung nennt jedoch anonyme Ereignisse über Firebase Analytics, und ihre Kontaktadresse ist ein Platzhalter (SUPPORT@EXAMPLE.COM). Kein öffentliches Quellcode-Repository gefunden.',
          '**Installation:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag und den Seiten des Entwicklers; PromptQuorum hat On Device LLM nicht auf einem Telefon getestet. Alle Details: [On-Device-LLM-Review](/de/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: Client für Open WebUI und eigene Endpunkte',
        content:
          '**Conduit ist ein Android- und iPhone-Client für Ihren eigenen Open-WebUI-Server, der sich auch direkt mit OpenAI-kompatiblen Endpunkten, Ollama, OpenRouter und Hermes-Agenten verbindet.**',
        items: [
          '**Backends:** Open WebUI, LibreChat (Beta), direkte OpenAI-kompatible Endpunkte, Ollama, OpenRouter und Hermes-Agenten; nur auf dem iPhone läuft Apples On-Device-Modell (iOS 26) auf dem Telefon selbst.',
          '**Funktionen:** Streaming-Chat, Datei- und Bildanhänge, Spracheingabe und Sprachanruf-Modus, Widgets auf dem Startbildschirm und ein Teilen-Menü.',
          '**Anforderungen und Preis:** Android 7.0 oder neuer laut Website. Google Play führt die App mit Installieren-Schaltfläche und ohne Preis, und kostenlose APKs hängen an den GitHub-Releases.',
          '**Datenschutz und Lizenz:** Laut Datenschutzerklärung erhält kein Backend des Entwicklers Ihre Inhalte; ein optionales Push-Relay leitet nur verschlüsselte Benachrichtigungen weiter. Quellcode unter GPL-3.0.',
          '**Installationsweg:** Google Play oder das APK bei den GitHub-Releases. Version 4.3.5 erschien am 21. Dezember 2026; der Play-Eintrag zeigt über 50.000 Downloads.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag sowie der Website, der Datenschutzerklärung und dem GitHub-Repository des Entwicklers; PromptQuorum hat Conduit nicht auf einem Telefon getestet. Alle Details: [Conduit-Rezension](/de/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: Agenten-App für Desktop und Smartphone',
        content:
          '**Skales ist eine proprietäre KI-Agenten-App für Windows, Mac, Linux, Android und iPhone; die Mobil-App gibt es bei Google Play.**',
        items: [
          '**Funktionen:** Laut Hersteller ein Agent, der mehrstufige Aufgaben mit Werkzeugen und Gedächtnis plant und ausführt, mit einem Modell Ihrer Wahl. Die Handy-App läuft allein oder koppelt sich per QR-Code über ein Ende-zu-Ende-verschlüsseltes Relay mit dem Desktop; laut Mobilseite kann sie auch ein Modell auf dem Gerät ausführen. Das haben wir nicht überprüft.',
          '**Modelle:** Für die Skales-App insgesamt nennt der Hersteller ein kostenloses Testmodell, eigene Anbieter-Schlüssel, Skales Local, Ollama und LM Studio; welche davon die Handy-App unterstützt, haben wir nicht geprüft.',
          '**Anforderungen und Preis:** Android 10 oder neuer laut Hersteller. Skales ist für private Nutzung, Bildung und Unternehmen mit bis zu zwei Personen kostenlos; der Google-Play-Eintrag (gelesen am 26. Dezember 2026) zeigt die mobile App als kostenlos installierbar, mit über 1.000 Downloads.',
          '**Datenschutz und Lizenz:** Die Datenschutzerklärung beschreibt Skales als installierte Programme, nicht als Cloud-Dienst; API-Schlüssel liegen unter Android und iOS im sicheren Speicher des Betriebssystems. Die Lizenz ist proprietär und der Quellcode nicht veröffentlicht, daher lassen sich diese Angaben nicht unabhängig prüfen.',
          '**Installationsweg:** Google Play. Die mobile App wurde zuletzt am 24. November 2026 auf Google Play aktualisiert (mobile Version 2.9.70); die Desktop-Version 12.9.70 erschien am 24. November 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus der Website, der Datenschutzerklärung, der Lizenz und dem GitHub-Repository des Entwicklers; PromptQuorum hat Skales nicht auf einem Telefon getestet. Alle Details: [Skales-Rezension](/de/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: Agenten-Arbeitsbereich in der Closed Beta mit Android-APK',
        content:
          '**Prefy ist ein Arbeitsbereich für mehrere KI-Modelle und Agenten; die Android-Version ist eine signierte APK oder eine Web-App in Chrome, dazu gibt es Apps für Mac, Windows und Linux.**',
        items: [
          '**Was er kann:** Laut Hersteller teilen Agenten ein bearbeitbares Gedächtnis, mehr als 40 Konnektoren und Freigabeschritte vor dem Senden, Buchen oder Bezahlen, abgeglichen mit den Desktop-Apps und einem Telegram-Bot. Nichts davon haben wir geprüft.',
          '**Modelle:** Die Smartphone-App ist ein Client des Arbeitsbereichs. Der Hersteller nennt Claude, Codex, Gemini, Grok, Cursor (umbenannt in Grok Build) und lokales Ollama als Anbieter und beschreibt Ollama für Desktop und Linux; ein Modell auf dem Smartphone selbst auszuführen, ist nicht dokumentiert.',
          '**Anforderungen und Preis:** Android 11 oder neuer laut Hersteller (Paket com.prefy.app). Prefy läuft in einer Closed Beta mit 100 Start-Nachrichten; öffentliche Preise folgen nach der Beta.',
          '**Datenschutz und Lizenz:** Die Datenschutzerklärung nennt Dear Innovations OÜ in Estland und sagt, dass Prompts an den gewählten KI-Anbieter gehen. Für die App wurde kein öffentlicher Quellcode gefunden (das MIT-Repository auf GitHub enthält Referenzdokumente); ob Prompts für lokale Modelle über Prefys Server laufen, steht nicht dort.',
          '**Installationsweg:** Signierte APK von [prefy.com/download/android](https://prefy.com/download/android) oder die Web-App unter [cloud.prefy.com](https://cloud.prefy.com); die Download-Seite verlinkt keinen Google-Play-Eintrag. Der neueste Changelog-Eintrag stammt vom 13. Dezember 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen von Website, Datenschutzerklärung und Changelog des Herstellers; PromptQuorum hat Prefy nicht auf einem Telefon getestet. Ausführliche Hinweise: [Prefy im Test](/de/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: Lokale KI mit Desktop-Verbindung',
        content: '**Zero1LLM ist eine proprietäre lokale KI-App, deren Android-Version bei Google Play erhältlich ist, neben Desktop-Apps für Windows, Mac und Linux.**',
        items: [
          '**Was sie tut:** Laut Play-Eintrag führt sie unterstützte Modelle auf dem Smartphone aus, verbindet sich mit Zero1LLM auf Mac oder PC oder nutzt Cloud-Anbieter und bietet Websuche mit Quellen und Dateianhänge.',
          '**Preis:** Der Anbieter nennt einen Gratis-Tarif inklusive mobiler App; Bezahltarife beginnen bei 15 $ im Monat.',
          '**Datenschutz:** Laut Datenschutzerklärung bleiben lokale Chats auf Ihren Geräten; zwischen Smartphone und Computer weitergeleitete Nachrichten laufen über Server des Anbieters und werden nach Zustellung, spätestens nach drei Stunden, gelöscht.',
          '**Installation:** Google Play; der Eintrag zeigt eine Aktualisierung am 23. Dezember 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Play-Eintrag, der Website und der Datenschutzerklärung des Anbieters; PromptQuorum hat Zero1LLM nicht auf einem Telefon getestet. Alle Details: [Zero1LLM-Rezension](/de/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: Chat-Client für eigene API-Schlüssel und Endpunkte',
        content:
          '**Kelivo ist ein Android-, iPhone- und Desktop-Chat-Client, der sich mit Ihren eigenen API-Schlüsseln und OpenAI-kompatiblen Endpunkten verbindet, statt Modelle auf dem Telefon auszuführen.**',
        items: [
          '**Backends:** Eigene API-Schlüssel, Anmeldung mit ChatGPT-, Grok- oder Kimi-Code-Konto und jeder OpenAI-kompatible Endpunkt, auch selbst gehostete Modelle; Kelivo führt die Modelle nicht selbst aus.',
          '**Funktionen:** Chat mit Websuche, MCP-Servern, Skills, Langzeitgedächtnis, Bild- und Dokumenteingabe, Sprachein- und -ausgabe sowie Workspaces, in denen das Modell Dateien in einer Linux-Sandbox auf dem Telefon bearbeiten kann.',
          '**Anforderungen und Preis:** Android 7.0 oder neuer laut README. Kostenlos; das APK stammt von den GitHub-Releases, und PromptQuorum fand am 26. Dezember 2026 keinen Google-Play-Eintrag.',
          '**Datenschutz und Lizenz:** Laut Datenschutzerklärung erhebt der Entwickler keine personenbezogenen Daten und nutzt keine Analyse-SDKs; Prompts gehen an die Anbieter, die Sie einrichten. Der gelesene Text der Erklärung ist älter als mehrere Funktionen. Quellcode unter AGPL-3.0.',
          '**Installationsweg:** APK bei den GitHub-Releases (arm64-v8a, armeabi-v7a oder x86_64). Version 1.3.10 erschien am 14. Dezember 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus der README, dem GitHub-Release und der Datenschutzerklärung; PromptQuorum hat Kelivo nicht auf einem Telefon getestet. Alle Details: [Kelivo-Test](/de/power-local-llm/kelivo-review).',
          },
        ],
      },
      synaplan: {
        id: 'synaplan',
        title: 'Synaplan: Smartphone-Client für den gehosteten Dienst oder den eigenen Server',
        content:
          '**Synaplan ist eine Android-App, die als Client für einen Synaplan-Server dient: [voreingestellt ist der vom Hersteller gehostete Dienst](https://docs.synaplan.com/mobile-apps) der metadist data management GmbH, alternativ Ihre selbst gehostete Instanz.**',
        items: [
          '**Wohin Ihr Text geht:** In der Voreinstellung gehen Chats und hochgeladene Dateien an den gehosteten Dienst des Herstellers. Sie können die App auf den eigenen Server umstellen; ob der Text diesen Server dann verlässt, hängt vom dort eingestellten Modell ab (lokal über Ollama oder ein Cloud-Anbieter). Keiner der beiden Store-Einträge beschreibt ein Modell, das auf dem Smartphone läuft.',
          '**Funktionen laut Store:** Fragen an eigene Dateien mit Quellenangaben, Wissensordner, Spracheingabe, Live-Sprachgespräche und Bilderzeugung.',
          '**Voraussetzungen und Preis:** Kostenlos installierbar, optionale Abos werden über Google Play abgerechnet.',
          '**Datenschutz und Lizenz:** Laut den Angaben des Entwicklers zur Datensicherheit bei Google Play kann die App Daten erheben, darunter personenbezogene Angaben, und personenbezogene Angaben sowie Nachrichten an Dritte weitergeben; die Übertragung ist verschlüsselt, eine Löschung kann beantragt werden. Die [Serverplattform](https://github.com/metadist/synaplan) steht unter der Apache-2.0-Lizenz.',
          '**Installation:** [Google Play](https://play.google.com/store/apps/details?id=com.synaplan.app), dort als Synaplan: AI Chat & Knowledge. Der Eintrag wurde zuletzt am 9. Dezember 2026 aktualisiert.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus dem Store-Eintrag und der Dokumentation des Herstellers, gelesen am 25. Dezember 2026; PromptQuorum hat Synaplan nicht auf einem Smartphone getestet. Mehr dazu: [Synaplan im Check](/de/power-local-llm/synaplan-review).',
          },
        ],
      },
      seekerclaw: {
        id: 'seekerclaw',
        title: 'SeekerClaw: Agent auf dem Smartphone mit Cloud-Modell oder eigenem Server',
        content:
          '**SeekerClaw ist eine quelloffene Android-App, die einen KI-Agenten auf Ihrem Smartphone ausführt, dem Sie über Telegram oder Discord schreiben; [das Modell läuft nicht auf dem Telefon](https://github.com/sepivip/SeekerClaw#limits).**',
        items: [
          '**Wohin Ihr Text geht:** Prompts und Gesprächskontext gehen an den gewählten Modellanbieter (Claude, OpenAI, xAI Grok, OpenRouter) oder an Ihren eigenen OpenAI-kompatiblen Server; README und Änderungsprotokoll nennen Ollama. Chatnachrichten laufen über Telegram oder Discord.',
          '**Reihenfolge der Einrichtung:** Die [Schritte im README](https://github.com/sepivip/SeekerClaw#get-started) beginnen mit einem Cloud-Anbieter; einen eigenen Endpunkt fügen Sie danach in den Einstellungen hinzu. Das Formular erwartet einen nicht leeren API-Schlüssel und warnt, dass bei http:// der Schlüssel unverschlüsselt übertragen wird. Wir haben die App mit keinem Server verbunden.',
          '**Funktionen laut Projekt:** Telefonwerkzeuge, Langzeitgedächtnis, geplante Aufgaben, Websuche, Skills und entfernte Werkzeuge über MCP. Die optionalen Solana-Wallet-Funktionen können echtes Geld bewegen, und laut README lassen sich Transaktionen nicht rückgängig machen.',
          '**Anforderungen und Preis:** Android 14 oder neuer auf arm64, laut Projektnotizen mindestens 4 GB RAM und bei der Einrichtung ein Telegram-Bot-Token. Die App ist kostenlos; ein Modellanbieter kann Kosten berechnen. Das README bezeichnet die App als Beta.',
          '**Datenschutz und Lizenz:** Laut [Datenschutzerklärung](https://seekerclaw.xyz/privacy.html) betreiben die Entwickler keinen Server, der Ihre Daten empfängt. Dort steht auch, dass Firebase Analytics standardmäßig aktiv ist und abgeschaltet werden kann. [Quellcode](https://github.com/sepivip/SeekerClaw) unter MIT-Lizenz.',
          '**Installation:** [Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) oder die APK unter GitHub Releases. [Version 2.4.0](https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0) erschien am 30. November 2026; der letzte Commit, den wir gefunden haben, stammt vom 25. Dezember 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus README, Quellcode, Datenschutzerklärung und Store-Eintrag, gelesen am 25. Dezember 2026; PromptQuorum hat SeekerClaw nicht auf einem Smartphone getestet. Mehr dazu: [SeekerClaw im Check](/de/power-local-llm/seekerclaw-review).',
          },
        ],
      },
      jenny: {
        id: 'jenny',
        title: 'Jenny: Smartphone-Agent, dessen GitHub-APK Ihren eigenen Modellserver nutzen kann',
        content:
          '**Jenny ist ein kostenloser Open-Source-KI-Agent für Android, der Gedächtnis und Dateien auf dem Telefon speichert; [nur die freie GitHub-APK kann einen eigenen Modellserver nutzen](https://jenny.flagdizero.com/docs/reference/local-models/), etwa Ollama oder LM Studio.** Die App bringt kein Modell mit.',
        items: [
          '**Zwei Versionen, ein Name:** Die [gleichnamige Google-Play-App](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=de) ist ein Abo mit 3 Tagen Testzeit und danach einem Monatstarif. Laut ihrer [Datenschutzerklärung](https://jenny.flagdizero.com/play/privacy/en/) laufen Anfragen über den Server des Entwicklers und einen Vermittlungsdienst zu einem Modellanbieter ohne Datenspeicherung.',
          '**Wohin Ihr Text geht (GitHub-Version):** Mit eigenem Server oder eigenem API-Schlüssel erhält der gewählte Modellanbieter Nachrichten, Werkzeugergebnisse und vom Agenten gelesene Dateien. Laut [Datenschutzseite](https://jenny.flagdizero.com/privacy/) gibt es kein Jenny-Konto und keinen Jenny-Server. Websuchen gehen an Bing, wenn der Agent das Suchwerkzeug nutzt, und die App prüft täglich bei GitHub auf Updates.',
          '**Vor dem Verbinden eines Servers:** Laut [Anleitung für lokale Modelle](https://jenny.flagdizero.com/docs/reference/local-models/) ist der gesamte Weg vom Telefon zu einem eigenen Server im Netz mit TLS nicht auf einem echten Gerät verifiziert. Für andere Adressen als das Telefon selbst empfiehlt der Entwickler HTTPS. Wir haben die App mit keinem Server verbunden.',
          '**Sicherheit:** Laut [Sicherheitsmodell](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/SECURITY.md) ist `python_exec` keine Sandbox, Prompt Injection ist nicht gelöst und API-Schlüssel liegen im Klartext.',
          '**Funktionen laut Entwickler:** Gedächtnis als Markdown auf dem Gerät, geplante Aufgaben, kleine Apps aus einer Beschreibung im Chat und das Bedienen anderer Apps über eine Bedienungshilfe ab Android 14.',
          '**Installation und Lizenz:** [Signierte APK von GitHub](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), etwa 82 MB, Android 8 oder neuer; Installation per Sideload. Die APK ist kostenlos; ein gehosteter Modellanbieter kann Kosten berechnen. Der Code steht unter AGPL-3.0, Name und Maskottchen sind ausgenommen. [Version 3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) erschien am 18. Dezember 2026; die letzte Aktualisierung im Projekt stammt vom 22. Dezember 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus Dokumentation, Datenschutzerklärungen, Quellcode-Repository und Store-Eintrag, gelesen am 25. Dezember 2026; PromptQuorum hat Jenny nicht auf einem Smartphone getestet. Mehr dazu: [Jenny im Check](/de/power-local-llm/jenny-review).',
          },
        ],
      },
      nobodywhoChat: {
        id: 'nobodywho-chat',
        title: 'NobodyWho Chat: Offline-Chat, der trotzdem Absturzdaten sendet',
        content:
          '**NobodyWho Chat ist eine kostenlose Open-Source-App für Android, die ein heruntergeladenes Modell auf dem Smartphone ausführt; im Store heißt sie [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).**',
        items: [
          '**Modelle und Funktionen:** Der [Beitrag des Anbieters](https://www.nobodywho.ai/posts/nobodywho-chat-app) nennt Gemma 4, Ministral, Granite, LFM und Qwen unter den Modellen, die Sie in der App herunterladen. Der Anbieter beschreibt außerdem Bild- und Audioeingabe bei multimodalen Modellen, Sprachfunktionen und Tool-Aufrufe bei ausgewählten Modellen. Die Modellliste, die die App liest, bot beim Prüfen Chat-Modelle von etwa 0,5 bis 3,8 GB an.',
          '**Wohin Ihr Text geht:** Laut [Datenschutzerklärung](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) werden Unterhaltungen auf dem Smartphone verarbeitet und gespeichert. Anonyme Absturzberichte und Leistungsdaten eines Teils der Sitzungen gehen an den Diagnosedienst Sentry; sie enthalten Fehlertyp, App- und Betriebssystemversion, Gerätemodell und Modellname, nicht Ihre Nachrichten. Einen Schalter für diese Berichte beschreibt die Erklärung nicht. Google Play führt App-Informationen und Leistungsdaten als erhoben und möglicherweise weitergegeben auf.',
          '**Websuche:** Sie ist aus, bis Sie sie einschalten. Dann gehen kurze Suchanfragen an DuckDuckGo, Brave Search oder Mojeek, und die App lädt Ergebnisseiten von den jeweiligen Websites.',
          '**Voraussetzungen und Preis:** Kostenlos, ohne Konto und Abo. Auf den gelesenen Seiten fanden wir keine Android-Anforderungen; die App [filtert Modelle nach Gerätespeicher](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts). Der App Store nennt Englisch, Dänisch, Französisch, Portugiesisch und Spanisch als Sprachen; Deutsch ist nicht aufgeführt.',
          '**Lizenz und Import:** Der [App-Code](https://github.com/nobodywho-ooo/NobodyWho-Chat) steht unter EUPL-1.2. README und Store-Einträge erwähnen keinen Import eigener Modelldateien.',
          '**Installation:** [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile). Der Eintrag wurde zuletzt am 17. Dezember 2026 aktualisiert.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen aus den Store-Einträgen, dem Repository, der Datenschutzerklärung und dem Beitrag des Anbieters, gelesen am 25. Dezember 2026; PromptQuorum hat NobodyWho Chat nicht auf einem Smartphone getestet. Mehr dazu: [NobodyWho Chat im Check](/de/power-local-llm/nobodywho-chat-review).',
          },
        ],
      },
      privateAiModels: {
        id: 'private-ai-models',
        title: 'Private AI Models (früher Personal LLM): Offline-Chat mit Werbung in der Gratisversion',
        content:
          '**Private AI Models, früher Personal LLM, ist eine kostenlose App für Android, die laut Hersteller offene Modelle direkt auf dem Smartphone ausführt und im [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) angeboten wird.** Die Gratisversion zeigt Werbung.',
        items: [
          '**Modelle und Funktionen:** Die [offizielle Website](https://llm.chinesepowered.com/) und die Store-Einträge nennen Qwen 3.5, Gemma 4, GLM 4.6V Flash und Ministral 3 im Modellkatalog; außerdem lässt sich jede GGUF-Datei per URL laden. Beschrieben werden auch die Suche in angehängten PDF-, Text- oder Markdown-Dateien auf dem Gerät, Bildeingabe mit einer Zusatzdatei, Vorlesen auf dem Gerät und ein eingebauter Geschwindigkeitstest.',
          '**Wohin Ihr Text geht:** Laut [Datenschutzerklärung (englisch)](https://llm.chinesepowered.com/privacy.html) bleiben Unterhaltungen auf dem Gerät und werden nicht erhoben; als Ausnahme nennt sie eine Antwort, die Sie selbst melden. Modelle werden von Hugging Face oder ModelScope geladen, die dabei Ihre IP-Adresse sehen. Anonyme Ereigniszählungen und bereinigte Fehlermeldungen gehen an PostHog und lassen sich in den Einstellungen abschalten; RevenueCat verarbeitet die Kaufdaten.',
          '**Werbung:** In der Gratisversion liefert Google AdMob Anzeigen. Der Datensicherheitsbereich bei [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) nennt Standort, App-Aktivität und zwei weitere Datenarten als möglicherweise geteilt und gibt an, Daten könnten nicht gelöscht werden. Laut Datenschutzerklärung löscht das Abschalten der Nutzungszählung die Installations-ID und nicht gesendete Zählungen.',
          '**Voraussetzungen und Preis:** Android 7 oder neuer. Die Modelle sind Downloads von 0,8–6 GB; die App zeigt an, ob eines in den Arbeitsspeicher Ihres Geräts passt. Kostenlos mit Werbung; das optionale Pro, als Abo oder Einmalkauf, entfernt sie.',
          '**Lizenz und Anbieter:** Wir fanden kein öffentliches Quellcode-Repository. Jedes Modell hat seine eigene Lizenz. Weder die Datenschutzerklärung noch die [Nutzungsbedingungen](https://llm.chinesepowered.com/terms.html) nennen ein Unternehmen; Google Play führt Chinese Powered Labs als Entwickler.',
          '**Installation:** [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm). Der Eintrag wurde zuletzt am 23. Dezember 2026 aktualisiert.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Angaben stammen von der offiziellen Website, aus den Store-Einträgen, der Datenschutzerklärung und den Nutzungsbedingungen, gelesen am 25. Dezember 2026; PromptQuorum hat Private AI Models weder installiert noch getestet. Mehr dazu: [Private-AI-Models-Übersicht](/de/power-local-llm/private-ai-models-review).',
          },
        ],
      },
      androidFragmentation: {
        id: 'android-fragmentation',
        title: 'Android-Fragmentierung: Speicher, RAM und Hintergrundlimits',
        content:
          '**Android-Fragmentierung schafft drei praktische Probleme für lokale LLM-Apps: Speicherpartition-Konflikte, inkonsistente RAM-Zuteilung und aggressive OEM-Hintergrund-Kill-Richtlinien.** Alle drei beeinflussen die Modellzuverlässigkeit über Samsung, OnePlus, Pixel und andere Android OEM-Geräte in Wegen, die auf iOS nicht auftreten.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Android-Fragmentierung bedeutet, dass eine lokale LLM-App auf einem Telefon problemlos laufen und auf einem anderen mitten in der Inferenz gestoppt werden kann, weil die Hintergrund-Kill-Richtlinie des jeweiligen Herstellers Prozesse beendet, um Akku zu sparen. Jeder Android-OEM passt diese Richtlinien anders an — Pixel folgt den AOSP-Standards am engsten; Samsung, OnePlus und Xiaomi werden vielfach als standardmäßig aggressiver beim Beenden von Hintergrundprozessen beschrieben.',
          },
        ],
        items: [
          '**Speicherpartitionen:** Androids `/data/user/0/` (privater App-Speicher) und `/sdcard/` (gemeinsamer Speicher) sind separate Partitionen. Die meisten lokalen LLM-Apps speichern Modelle in privatem App-Speicher, das nicht ohne Root im Dateimanager durchsuchbar ist. Wenn Sie eine GGUF-Datei zwischen Maid und PocketPal AI teilen möchten, muss es zunächst an einen gemeinsamen Ort kopiert werden.',
          '**RAM-Zuteilung:** Android gibt Drittanbieter-Apps keine garantierte Speicherzuteilung. Wenn das System RAM benötigt, beendet es Hintergrundprozesse — einschließlich Inferenzprozesse. Auf Telefonen mit 12 GB RAM gibt es mehr Spielraum. Auf 8 GB RAM-Telefonen kann das Starten einer anderen beliebigen App während der Inferenz es unterbrechen.',
          '**Samsung One UI Hintergrund-Kill:** Gilt laut vielen Berichten als besonders aggressiv unter den großen Android-Herstellern ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Navigieren Sie zu Einstellungen → Gerätewartung → Batterie → Hintergrundnutzungs-Limits → Schlafende Apps, und entfernen Sie manuell eine beliebige LLM-App aus dieser Liste. Sperren Sie auch die App in der aktuellen Apps-Übersicht durch Tippen auf sein Symbol.',
          '**OnePlus OxygenOS Hintergrund-Kill:** Wird ebenfalls vielfach als aggressiv beschrieben ([dontkillmyapp.com](https://dontkillmyapp.com/oneplus)). Gehen Sie zu Einstellungen → Batterie → Batterieoptimierung, finden Sie die LLM-App und setzen Sie sie auf "Nicht optimieren". Sperren Sie zusätzlich die App in der aktuellen Apps-Übersicht.',
          '**Pixel (AOSP-nächster):** Das Hintergrundverhalten ist meist leichter vorhersagbar als bei den anderen hier genannten Herstellern. Batterie-Optimierer-Ausschluss wird immer noch für sehr lange Sessions empfohlen.',
          '**Xiaomi MIUI/HyperOS:** Beendet laut Berichten ebenfalls häufig Hintergrund-Apps. Die "Batteriespar"-Funktion kann die Inferenz mitten in der Generierung beenden. Gehen Sie zu Einstellungen → Apps → Apps verwalten → [App] → Batteriespar → Keine Einschränkungen.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Verlassen Sie sich nicht auf das Standard-Android-Hintergrund-Verhalten für eine beliebige lokale LLM-App. Auf Samsung- und OnePlus-Geräten kann die Standard-Richtlinie lange Inferenz-Sessions unterbrechen, sofern Sie nicht explizit die App in den Batterieoptimierungs-Einstellungen whitelist. Dies ist ein häufiger Grund dafür, dass eine App mitten in der Antwort stoppt, bei jeder App in diesem Leitfaden.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Sideload- und Termux-Wege: Der Android-Vorteil',
        content:
          '**Androids Sideloading und Termux-Ökosystem geben Android-Nutzern Zugang zu lokalen KI-Tools, die auf iOS nicht existieren.** Dies ist ein praktischer Unterschied zwischen Android und iPhone für lokale KI-Nutzung in 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — der Ollama-API-Server direkt auf dem Telefon — funktioniert unter Android; Apples iOS-Sandboxing erlaubt das entsprechende Termux-Setup auf dem iPhone nicht.',
          },
        ],
        items: [
          '**Termux:** Eine Linux-Umgebung in einer Android-App. Installieren Sie via F-Droid (nicht Play Store). Führt bash, Python, curl und praktisch jedes Linux ARM64-Binary aus — einschließlich Ollama. Termux ist auf iOS nicht verfügbar.',
          '**F-Droid Sideloading:** Installieren Sie Apps ohne Google Play — nützlich für Maid, Termux und andere Open-Source lokale KI-Tools. Laden Sie den F-Droid Client APK herunter, aktivieren Sie "Installieren aus unbekannten Quellen" in Android-Sicherheitseinstellungen, installieren Sie F-Droid, dann installieren Sie eine beliebige F-Droid-gelistete App ohne Google-Konto.',
          '**ADB Sideloading:** Fortgeschrittene Nutzer können APKs direkt via Android Debug Bridge sideload (`adb install [app.apk]`). Dies ermöglicht das Installieren von Apps, deren Play Store-Listing regional eingeschränkt ist oder entfernt wurde. Installieren Sie APKs nur von der offiziellen Release-Seite des Projekts und prüfen Sie vorher den Entwicklernamen.',
          '**Custom ROM Vorteil:** LineageOS, GrapheneOS und CalyxOS-Nutzer können Google Play komplett deaktivieren und F-Droid + ADB als ihre einzigen App-Installationspfade verwenden. Kein iOS-Äquivalent existiert.',
          '**Llama.cpp Server Modus via Termux:** Über Ollama hinaus kann llama.cpp selbst via Termux kompiliert und im Server-Modus laufen — was einen alternativen lokalen API bietet, den einige Nutzer für seinen niedrigeren Speicher-Overhead im Vergleich zu Ollama bevorzugen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Das Termux + Ollama Setup funktioniert auch als lokaler API-Server für andere Apps auf demselben Telefon. Zum Beispiel können Apps wie ein Obsidian-Community-KI-Plugin mit Ollama-Unterstützung oder benutzerdefinierte Shortcuts-artige Automatisierung `localhost:11434/api/generate` abfragen, um KI-Aufgaben ohne Internet auszuführen — ein wirklich nützliches Home-Screen-Automatisierungsmuster.',
          },
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'Alle Android-Apps im Verzeichnis',
        content: 'Diese Tabelle listet jede Android-App mit einer PromptQuorum-Rezension, nach Kategorie gruppiert. Sie füllt sich aus dem Verzeichnis, neu rezensierte Apps erscheinen also ohne manuelle Änderung. Ein Klick auf den Namen öffnet die Rezension.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        content: '**Die meisten Fehler mit Android lokalen LLM-Apps kommen von vier vermeidbaren Fehlern.**',
        items: [
          '**Installation von Termux aus Google Play.** Termux bezeichnet seinen Google-Play-Build als experimentell, mit fehlenden Funktionen und Fehlern gegenüber dem F-Droid-Build, und empfiehlt den meisten Nutzern F-Droid oder GitHub. Installieren Sie Termux von F-Droid oder GitHub, bevor Sie `pkg install ollama` ausführen.',
          '**Überspringen der Batterieoptimierungs-Whitelist auf Samsung.** Galaxy-Telefone beenden Hintergrundprozesse Berichten zufolge aggressiv ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Eine lange Generierung kann durch die Hintergrund-Kill-Richtlinie unterbrochen werden, sofern Termux oder die LLM-App nicht explizit whitelist ist.',
          '**Herunterladen von Modellen, die zu groß für das Gerät sind.** Ein 7B Q4_K_M Modell (~4,7 GB) benötigt ~6 GB verfügbaren RAM. Auf einem 12 GB Telefon mit System-Overhead ist dies eng. Auf einem 8 GB Telefon, wird es OOM-kill die App mitten in der Generierung. Verwenden Sie Phi-4 Mini (3,8B, ~2,5 GB) auf Geräten mit 10–12 GB; bei 8 GB wird es knapp, nehmen Sie dort und darunter Qwen3 1,7B (~1,1 GB).',
          '**Annahme, dass Speicher in Downloads zugänglich ist.** Die meisten lokalen LLM-Apps speichern Modelldateien in privatem App-Speicher (`/data/user/0/[app-package]/`), das ohne Root nicht vom Dateimanager durchsuchbar ist. Wenn Sie eine GGUF zum Downloads-Ordner herunterladenc und erwartet, dass die App sie findet, wird sie nicht — verwenden Sie die In-App-Import-Funktion oder zeigen Sie auf den korrekten Pfad in den Einstellungen.',
          '**Gleichzeitiges Betreiben von zwei Inferenz-Apps.** Jede App lädt das Modell in RAM. Zwei 3B-Modelle auf einem 12 GB Telefon hinterlassen ~5 GB für das Betriebssystem, das Kills auslöst. Wenn Sie sowohl MLC Chat als auch PocketPal AI verwenden, schließen Sie eine, bevor Sie die andere öffnen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'MLC Chat GitHub und Dokumentation — [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)',
          'Maid GitHub (Mobile Artificial Intelligence) — [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
          'PocketPal AI GitHub — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)',
          'Ollama offizielle Dokumentation — [ollama.com](https://ollama.com)',
          'Termux offizielle Dokumentation — [wiki.termux.com](https://wiki.termux.com)',
          'Snapdragon 8 Elite technische Dokumentation — Qualcomm Developer Network',
          'MediaTek Dimensity 9400 APU Spezifikationen — MediaTek Produkt-Seite',
          'Google Tensor G4 Chip Übersicht — Google Hardware-Dokumentation',
          'Android Batterieoptimierung und Hintergrundprozess-Limits — Android Developer-Dokumentation',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ein Pixel 9 Pro ein 7B-Modell betreiben?',
            a: 'Ja, der Pixel 9 Pro hat 16 GB RAM — genug Spielraum, um ein 7B-Q4_K_M-Modell (~4,7 GB Modellgewicht) zu halten, ohne dass das System-RAM ausgeht. Verwenden Sie PocketPal AI oder Maid mit einem 7B-GGUF für diesen Anwendungsfall. Rechnen Sie mit langsameren Antworten als bei kleineren Modellen; für schnellere Antworten wählen Sie Phi-4 Mini (3,8B).',
          },
          {
            q: 'Nutzen diese Apps die Snapdragon NPU?',
            a: 'Das hängt von der App ab. Die Android-Dokumentation von MLC beschreibt für MLC Chat die Ausführung auf der GPU, und die README von PocketPal AI nennt Qualcomm-Hexagon-NPU-Pfade. Die übrigen Einträge in diesem Leitfaden beschreiben keine NPU-Nutzung; prüfen Sie daher die Dokumentation der jeweiligen App für Ihren Chip.',
          },
          {
            q: 'Kann ich lokale KI auf einem Samsung Galaxy S22 betreiben?',
            a: 'Ja, auf 8 GB RAM Varianten. Das Galaxy S22 läuft Snapdragon 8 Gen 1 (oder Exynos 2200 in einigen Regionen). PocketPal AI und Maid mit Qwen3 1,7B oder SmolLM2 1,7B sind der sinnvolle Einstieg. Phi-4 Mini (3,8B) ist machbar aber eng auf 8 GB RAM — schließen Sie alle anderen Apps zunächst. Das Demo-APK von MLC ist für den Snapdragon 8 Gen 2 gebaut; MLC Chat ist auf dem Snapdragon 8 Gen 1 daher nicht verifiziert.',
          },
          {
            q: 'Muss ich mein Telefon rooten, um lokale KI zu nutzen?',
            a: 'Nein. Alle sechs Apps in diesem Leitfaden funktionieren auf unverwurzelten Android-Telefonen. Termux erfordert das Aktivieren von "Installieren aus unbekannten Quellen" für die F-Droid APK, aber dies ist kein Rooting. Root ist nur relevant zum Zugriff auf App-private Speicher-Verzeichnisse von einem Dateimanager — nicht erforderlich für Inferenz.',
          },
          {
            q: 'Kann ich diese Apps mit Termux verwenden?',
            a: 'Ollama via Termux ist sein eigenes vollständiges Setup — Sie installieren Ollama inside Termux und interagieren via Termux-Terminal. Die anderen fünf Apps (MLC Chat, Maid, Layla, Private AI, PocketPal AI) sind eigenständige Android-Apps, die nicht mit Termux interagieren. Power-User betreiben beide: Ollama in Termux für API-Zugriff und PocketPal AI für poliertes Chat UI.',
          },
          {
            q: 'Wie gehen diese Apps mit Android-Hintergrundlimits um?',
            a: 'Hintergrundlimits sind das größte Zuverlässigkeitsproblem für Android lokale LLM-Apps. Ollama via Termux ist anfällig für Samsung und OnePlus Hintergrund-Kill-Richtlinien, sofern Termux nicht explizit in den Batterieoptimierungs-Einstellungen whitelist ist. Auf Pixel ist das Hintergrundverhalten meist leichter vorhersagbar. Auf Samsung One UI whitelist Sie manuell beliebige LLM-Apps in Gerätewartung → Batterie → Schlafende Apps.',
          },
          {
            q: 'Kann ich lokale KI-Ausgabe zu anderen Apps teilen?',
            a: 'Ja, von beliebigen Apps — kopieren Sie die KI-Antwort und fügen Sie sie überall ein.',
          },
          {
            q: 'Welche App handhabt Modellspeicher am besten?',
            a: 'Nach unserer redaktionellen Einschätzung ist PocketPal AI der einfachste Einstieg: Laut README lassen sich GGUF-Modelle in der App bei Hugging Face suchen und herunterladen oder aus dem lokalen Speicher hinzufügen. Maid eignet sich für Nutzer, die GGUF-Dateien manuell über das Dateisystem verwalten möchten. MLC Chat verwendet ein eigenes kompiliertes Modellformat (erstellt mit MLC LLM), das nicht zu anderen Apps portierbar ist.',
          },
          {
            q: 'Kann ich mehrere Modelle gleichzeitig betreiben?',
            a: 'Nur wenn Ihr Gerät genug RAM für beide Modelle plus Android OS Overhead hat. Auf einem 16 GB Pixel 9 Pro: zwei Phi-4 Mini Modelle (2,5 GB jeweils) lassen etwa 10 GB für Android und andere Apps: Das passt, auch wenn Android Hintergrund-Apps noch beenden kann. In der Praxis schließen Sie eine App, bevor Sie die andere öffnen. Ollama via Termux unterstützt Modellwechsel mit einem einzigen `ollama serve` Prozess, lädt jedes Modell auf einmal.',
          },
          {
            q: 'Muss ich DSGVO bei lokalen LLM-Apps auf Android berücksichtigen?',
            a: 'Das hängt vom Einsatz ab. Bei rein privater Nutzung greift die DSGVO häufig nicht (Haushaltsausnahme, Art. 2 Abs. 2 lit. c DSGVO). Bei beruflicher Nutzung mit personenbezogenen Daten kann sie gelten. Läuft die Inferenz auf dem Gerät, gehen die Eingaben nicht an einen externen KI-Dienst; das macht einen Teil der Prüfung einfacher, ersetzt sie aber nicht. Prüfen Sie App für App Berechtigungen, Telemetrie und Datenschutzerklärung. Dies ist keine Rechtsberatung; klären Sie den Einsatz mit Ihrer oder Ihrem Datenschutzbeauftragten.',
          },
          {
            q: 'Sind lokale LLM-Apps für kleine und mittlere Unternehmen (KMU) in Deutschland geeignet?',
            a: 'Sie können geeignet sein, etwa zum Zusammenfassen oder Umformulieren von Texten ohne Internetverbindung. (1) Prüfen Sie vor dem Einsatz Berechtigungen, Datenschutzerklärung und Lizenz jeder App. (2) Inferenz auf dem Gerät allein bedeutet noch keine DSGVO-Konformität; diese hängt von Rechtsgrundlage, technisch-organisatorischen Maßnahmen und gegebenenfalls einer Datenschutz-Folgenabschätzung ab. (3) Testen Sie im Piloten mit unkritischen Beispieldaten. (4) Ollama via Termux ermöglicht lokale API-Anbindungen; für größere Betriebe kann ein lokaler Server (Ollama auf einem Mini-PC) sinnvoller sein. Dies ist keine Rechtsberatung.',
          },
          {
            q: 'Funktioniert eine dieser Apps auch auf dem iPhone?',
            a: 'Teilweise. PocketPal AI, MLC Chat und Layla gibt es auch für iOS, Maid dagegen nur für Android, und ein lokaler API-Server über Termux (Ollama via Termux) ist unter iOS wegen des App-Sandboxings von Apple nicht möglich. Falls Sie ein iPhone nutzen, siehe den Leitfaden [Beste lokale LLM-Apps für iPhone](/de/power-local-llm/best-local-llm-apps-iphone) mit PocketPal AI, Private LLM, Locally AI, MLC Chat und dem aus dem App Store entfernten LLM Farm.',
          },
          {
            q: 'Ist MLC Chat die offizielle App, und wie erkenne ich gefälschte Klone im Play Store?',
            a: 'Die offizielle MLC-Chat-App für Android kommt vom MLC-AI-Team als APK, das in der Android-Dokumentation von MLC verlinkt ist ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)); der Quellcode liegt unter [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). Die Dokumentation nennt keinen Google-Play-Link, gehen Sie also nicht davon aus, dass ein Play-Store-Eintrag mit diesem oder ähnlichem Namen offiziell ist. Die App hat seit dem 26. September 2024 kein Update erhalten. Prüfen Sie bei den Apps dieses Leitfadens, die bei Google Play liegen, ob der angezeigte Entwickler zum Projekt passt — der Quellcode von PocketPal AI liegt unter [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), der von Maid unter [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
          {
            q: 'Gibt es eine Private-LLM-App für Android?',
            a: 'Auf der Seite des Herstellers wird keine Android-Version genannt: [Private LLM](https://privatellm.app) wird für iPhone, iPad und Mac angeboten (Seite gelesen am 26. Dezember 2026), und unser [Private-LLM-Testbericht](/de/power-local-llm/private-llm-review) nennt dieselben Plattformen. Nutzen Sie auf einem Android-Telefon eine der Apps aus diesem Leitfaden, etwa PocketPal AI, Maid, Layla oder Private AI (eine andere App mit ähnlichem Namen).',
          },
          {
            q: 'Welche dieser Android-Apps sind Open Source, und wo liegt der Code?',
            a: 'Diese Projekte veröffentlichen ihren Quellcode auf GitHub; die Lizenz ist jeweils die im Repository angezeigte (Stand 26. Dezember 2026): [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) (MIT), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) (MIT), [MLC LLM](https://github.com/mlc-ai/mlc-llm), die Engine hinter MLC Chat (Apache-2.0), [Conduit](https://github.com/cogwheel0/conduit) (GPL-3.0), [Kelivo](https://github.com/Chevey339/kelivo) (AGPL-3.0), [SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT), [Jenny](https://github.com/flagdizero/jenny-android-ai-agent) (AGPL-3.0), [NobodyWho Chat](https://github.com/nobodywho-ooo/NobodyWho-Chat) (EUPL-1.2), [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) (Apache-2.0), [Off Grid](https://github.com/off-grid-ai/OGAM) (MIT) und [SmolChat](https://github.com/shubham0204/SmolChat-Android) (Apache-2.0). Google AI Edge Gallery, Off Grid und SmolChat sind Apps, die PromptQuorum nicht getestet hat; lesen Sie dazu den [Testbericht zu Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review) und den [Off-Grid-Testbericht](/de/power-local-llm/off-grid-ai-review). MLC LLM wird weiterentwickelt, aber das Android-APK von MLC Chat hat seit dem 26. September 2024 kein Update erhalten.',
          },
        ],
      },
      countrySpecific: {
        id: 'country-specific-de',
        title: 'Android-KI in Deutschland: DSGVO, Datensouveränität und Mittelstand',
        content: [
          'Lokale LLM-Apps auf Android können Texte auf dem Gerät verarbeiten, ohne sie an einen KI-Cloud-Dienst zu senden. Das ist für Nutzer interessant, die auf den Datenschutz achten; ob ein Einsatz die DSGVO erfüllt, hängt vom Einzelfall ab.',
          'Für den deutschen Mittelstand (KMU, Kanzleien, Gesundheitsdienstleister) kann Android mit lokalem LLM KI-Unterstützung auf Firmenhandys ohne eigene Server-Infrastruktur bieten. Eine datenschutzrechtliche Prüfung bleibt nötig; dies ist keine Rechtsberatung.',
        ],
        items: [
          '**DSGVO und Android:** Läuft die Inferenz auf dem Gerät, gehen die Eingaben nicht an einen externen KI-Dienst. Ob weitere Daten fließen (Telemetrie, Absturzberichte, Werbung) und welche Verträge oder Maßnahmen nötig sind, ist je App und Einsatz zu prüfen. Dies ist keine Rechtsberatung.',
          '**Empfohlene Apps für DACH-Unternehmenseinsatz:** Maid (F-Droid, kein Google-Konto nötig, GGUF-Import) für Datenschutz-Puristen. PocketPal AI (Play Store, Hugging Face-Integration) für eine komfortable GGUF-Auswahl. Ollama via Termux für IT-Teams, die lokale API-Integration in bestehende Prozesse benötigen.',
          '**Modelle für deutsche Texte:** Welche Sprachen ein Modell unterstützt, steht auf seiner Modellkarte (zum Beispiel bei Qwen3 auf Hugging Face); PromptQuorum hat die Deutschkenntnisse der Modelle nicht gemessen. Testen Sie ein Modell vor dem Einsatz mit eigenen Texten.',
          '**Samsung-Geräte:** Bei Samsung-Geräten sollte die Batterieoptimierung in der Gerätewartung für lokale KI-Apps angepasst werden (siehe den Abschnitt zu Android-Hintergrundlimits oben).',
          '**Play Store vs. F-Droid:** Maid und Termux lassen sich über F-Droid ohne Google-Konto installieren. Die Installation von Termux beschreibt das offizielle Termux-Wiki ([wiki.termux.com](https://wiki.termux.com/)).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          '[Lokale KI auf Android 2026: Was möglich ist, was nicht, und die Apps, die wir behandeln](/de/power-local-llm/local-ai-on-android-guide) — der Plattform-Leitfaden hinter dieser Liste: Fähigkeitenübersicht, RAM- und Chip-Grenzen und was offline nicht funktioniert.',
          '[Beste Offline-Diktier-Apps für Android](/de/power-local-llm/best-offline-dictation-apps-for-android) — Sprache-zu-Text- und Spracheingabe-Apps, die auf dem Telefon offline funktionieren.',
          '[Beste lokale KI-Assistenten für Android](/de/power-local-llm/best-local-ai-personal-assistants-for-android) — lokale KI-Apps für Aufgaben und Nachrichten auf dem Telefon.',
          '[Beste lokale Chat-mit-Dokumenten-Apps für Android](/de/power-local-llm/best-local-chat-with-documents-apps-for-android) — Apps, mit denen Sie Fragen zu Ihren eigenen Dateien auf dem Telefon stellen.',
          '[Beste lokale LLM-Apps für iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone) — das iOS-Äquivalent: PocketPal AI, Private LLM, Locally AI, MLC Chat und die iPhone-Inferenz-Landschaft.',
          '[Wie man KI auf einem Tablet betreibt: iPad und Android (2026)](/de/power-local-llm/run-ai-on-tablet-ipad-android) — On-Device vs. Remote-Verbindung für den größeren Bildschirm mit Tablet-spezifischen Empfehlungen.',
          '[Mobile LLM-Modelle: Phi-4 Mini, Gemma, SmolLM](/de/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — Modellauswahl-Leitfaden für Mobile Inferenz: welche Modelle auf 4–16 GB Telefone passen.',
          '[Lokales LLM Software-Verzeichnis 2026](/de/directory) — das vollständige App-Verzeichnis einschließlich Desktop-Apps, Server-Backends und Frontends für alle Plattformen.',
          '[Einfachste lokale KI-App für Windows, Mac und Linux](/de/power-local-llm/easiest-local-ai-app-windows-mac-linux) — das Desktop-Äquivalent: gleiche Philosophie zum Vergleichen von Apps nach Benutzerfreundlichkeit.',
          '[Beste lokale LLMs 2026](/de/local-llms/best-local-llms) — Modell-Autorität-Artikel: welche Open-Weight-Modelle überall Hardware-Konfigurationen hinweg zu verwenden sind.',
          '[Open-Source-Alternativen zu ChatGPT Plus](/de/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat und Jan: Funktionsvergleich mit ChatGPT Plus.',
          '[Bestes Qwen-Modell für das Coding](/de/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder auf Android via Termux + Ollama: Machbarkeit und Einrichtung.',
          '[Android LLM-Apps: Schnelle Empfehlungen](/de/prompt-bites/best-local-llm-apps-android) — nur wissen, welche App installieren? Schneller Vergleich: MLC Chat, Pocketpal, Termux + Ollama.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Beste lokale LLM-Apps für Android: 6 private Apps im Vergleich',
      datePublished: '2026-05-08',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/de/power-local-llm/best-local-llm-apps-android',
      inLanguage: 'de',
      image: buildOgImageObject(OG_SLUG, 'de'),
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
        sameAs: [
          '[www.linkedin.com/in/hanskuepper/](https://www.linkedin.com/in/hanskuepper/)',
          '[x.com/HansKuepperAPPs](https://x.com/HansKuepperAPPs)',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
      },
      'proficiencyLevel': 'Intermediate',
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Meilleures applications LLM locales pour Android : 6 applications privées comparées',
    seoTitle: 'IA locale sur Android : 6 applis LLM privées comparées',
    intro:
      '**PromptQuorum n’a pas exécuté ces applications pour cette page ; les choix suivent la fiche du store, le README ou la documentation de chaque application. ⚠️ D’après la documentation Android de MLC, MLC Chat exécute les modèles sur le GPU du téléphone, mais son APK Android n’a reçu aucune mise à jour depuis le 26 septembre 2024 (plus de deux ans) ; elle n’est donc peut-être plus maintenue : vérifiez avant de vous y fier. Selon notre évaluation éditoriale, PocketPal AI est un choix équilibré pour la plupart des utilisateurs : il supporte n\'importe quel modèle GGUF, télécharge des modèles depuis Hugging Face et possède une interface utilisateur native soignée. Ollama via Termux est la solution pour les utilisateurs avancés — l\'écosystème complet Ollama (tous les modèles, API compatible OpenAI, utilisation d\'outils) sur votre téléphone, au prix d\'une configuration terminal. Maid est le choix puriste open-source : distribué via F-Droid, utilisable entièrement hors ligne avec des modèles locaux, pas de dépendance Play Store et importation GGUF directe. Layla est l\'option conviviale pour débutants avec une sélection de modèles curés. Private AI vise les utilisateurs soucieux de confidentialité, avec une configuration simple et non technique. Les utilisateurs Android ont un avantage pratique sur iPhone : le sideloading, Termux et la capacité à installer depuis F-Droid donnent accès à des outils simplement indisponibles sur iOS.** Toutes les applications citées sur cette page ne sont pas gratuites (Laria et la version complète de Layla sont payantes), et la plupart des modèles sont des modèles à poids ouverts qui s’exécutent sur le téléphone ; certaines applications peuvent aussi se connecter à des services cloud. Six applications Android exécutent des modèles de langage volumineux sur le téléphone en 2026, hors ligne une fois un modèle téléchargé : MLC Chat, Maid, Layla, Ollama via Termux, Private AI et PocketPal AI. Elles diffèrent par l’utilisation du GPU, la portée de la bibliothèque de modèles et l\'intégration Android — et le meilleur choix dépend de votre priorité : l’exécution sur le GPU (MLC Chat), la flexibilité maximale (Ollama via Termux) ou une interface utilisateur native soignée (Layla ou PocketPal AI). Ce guide compare les six applications d’après leur documentation, couvrant les chipsets Snapdragon vs MediaTek vs Tensor G4, les réalités de la fragmentation Android et la façon dont chaque application gère le stockage et les limites d\'arrière-plan. MemoryAI a été ajoutée après la comparaison principale. Laria, Mobile LM Server et On Device LLM ont été ajoutées plus tard. Autres listes Android : [applis de dictée hors ligne](/fr/power-local-llm/best-offline-dictation-apps-for-android), [assistants personnels IA locaux](/fr/power-local-llm/best-local-ai-personal-assistants-for-android) et [chat avec vos documents](/fr/power-local-llm/best-local-chat-with-documents-apps-for-android) ; pour une réponse courte sur l’appli à installer en premier, voir les [recommandations rapides](/fr/prompt-bites/best-local-llm-apps-android).',
    metaDescription:
      'IA locale privée sur Android : 6 applications dont PocketPal AI, Maid, Layla, MLC Chat et Ollama via Termux, comparées d’après leur documentation.',
    twitterDescription:
      'IA locale sur Android : PocketPal AI pour la plupart, Maid pour GGUF, Ollama via Termux pour les experts, MLC Chat sur le GPU (pas de mise à jour depuis 2024).',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Qwen3 1.7B',
      'Qwen3 4B',
      'Llama 3.2 3B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM2 1.7B',
    ],
    current_hardware_mentioned: [
      'Snapdragon 8 Elite (Adreno GPU)',
      'Google Tensor G4',
      'MediaTek Dimensity 9400 APU',
    ],
    audience:
      'Utilisateurs Android qui souhaitent exécuter des modèles IA localement sur leur téléphone — sans API cloud, sans abonnements, sans envoi de données en dehors de l\'appareil. Couvre les débutants installant leur première application aux utilisateurs avancés construisant des pipelines Termux + Ollama.',
    readTime: '14 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'meilleures applications LLM locales pour Android',
    targetKeywords: [
      'best local llm apps android 2026',
      'run local ai android phone',
      'mlc chat android review',
      'ollama android termux',
      'pocketpal ai android',
      'offline ai android no internet',
    ],
    leadAnswerBlock:
      '**PocketPal AI est notre choix pour la plupart des utilisateurs Android : modèles GGUF, interface soignée, téléchargements Hugging Face. ⚠️ MLC Chat, l’option basée sur le GPU, n’a reçu aucune mise à jour depuis le 26 septembre 2024 et n’est peut-être plus maintenue : vérifiez.**',
    quickAnswerTop: {
      fr: {
        question: 'Quelle est la meilleure application pour exécuter l\'IA locale sur Android en 2026 ?',
        answer:
          'PocketPal AI est notre choix pour la plupart des utilisateurs : large prise en charge GGUF, interface soignée et téléchargements Hugging Face. D’après la documentation Android de MLC, MLC Chat exécute les modèles sur le GPU du téléphone, mais son APK Android n’a reçu aucune mise à jour depuis le 26 septembre 2024 ; elle n’est donc peut-être plus maintenue. Ollama via Termux offre l’écosystème Ollama complet, y compris l’utilisation d’outils et une API compatible OpenAI. PromptQuorum n’a pas exécuté ces applications pour cette page ; les choix suivent la fiche du store, le README ou la documentation de chaque application.',
        bullets: [
          'MLC Chat — s’exécute sur le GPU du téléphone, selon la documentation Android de MLC. APK uniquement, aucune mise à jour de l’application depuis le 26 septembre 2024 (peut-être plus maintenue).',
          'PocketPal AI — notre choix pour la plupart des utilisateurs : support GGUF, interface soignée, intégration Hugging Face.',
          'Ollama via Termux — pour utilisateurs avancés : écosystème Ollama complet, utilisation d\'outils, API compatible OpenAI sur l\'appareil.',
          'Maid — le choix open-source : distribution F-Droid, pas de dépendance Google Play, importation GGUF directe via gestionnaire de fichiers.',
          'Layla — pour débutants : téléchargements de modèles curés, configuration simple, pas de terminal requis.',
          'Private AI — pensée pour les utilisateurs soucieux de confidentialité : chat sur l\'appareil et configuration simple.',
          'Avantage Android : Termux, F-Droid et sideloading déverrouillent des outils indisponibles sur iOS — Ollama via Termux n\'a pas d\'équivalent iPhone.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Tableau de comparaison', anchor: '#comparison-table' },
      { label: 'Quelle application choisir ?', anchor: '#which-app' },
      { label: 'Comparaison des chipsets : Snapdragon vs MediaTek vs Tensor', anchor: '#chipsets' },
      { label: 'MLC Chat', anchor: '#mlc-chat' },
      { label: 'Maid', anchor: '#maid' },
      { label: 'Layla', anchor: '#layla' },
      { label: 'Ollama via Termux', anchor: '#ollama-termux' },
      { label: 'Private AI', anchor: '#private-ai' },
      { label: 'PocketPal AI', anchor: '#pocketpal-ai' },
      { label: 'MemoryAI : chat hors ligne avec mémoire modifiable', anchor: '#memoryai' },
      { label: 'Laria : assistant payant avec modèles locaux et cloud', anchor: '#laria' },
      { label: 'Mobile LM Server : serveur API local sur votre téléphone', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM : chat hors ligne simple avec modèles intégrés', anchor: '#on-device-llm' },
      { label: 'Conduit : client pour Open WebUI et vos propres serveurs', anchor: '#conduit' },
      { label: 'Skales : appli d’agent pour ordinateur et téléphone', anchor: '#skales' },
      { label: 'Prefy : espace d’agents en bêta fermée avec APK Android', anchor: '#prefy' },
      { label: 'Zero1LLM : IA locale reliée à l’ordinateur', anchor: '#zero1llm' },
      { label: 'Kelivo : client de chat pour vos propres clés API et points d’accès', anchor: '#kelivo' },
      { label: 'Synaplan : client mobile pour le service hébergé ou votre propre serveur', anchor: '#synaplan' },
      { label: 'SeekerClaw : agent sur le téléphone avec modèle cloud ou votre serveur', anchor: '#seekerclaw' },
      { label: 'Jenny : agent sur téléphone dont l’APK GitHub peut utiliser votre serveur de modèle', anchor: '#jenny' },
      { label: 'NobodyWho Chat : chat hors ligne qui envoie tout de même des données de plantage', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (ex-Personal LLM) : discussion hors ligne avec publicité en version gratuite', anchor: '#private-ai-models' },
      { label: 'Fragmentation Android : Stockage, RAM et limites d\'arrière-plan', anchor: '#android-fragmentation' },
      { label: 'Chemins de sideload et Termux : L\'avantage Android', anchor: '#sideload-paths' },
      { label: 'Toutes les applications Android du répertoire', anchor: '#all-apps' },
      { label: 'Erreurs courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures connexes', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'Le diaporama couvre : 6 applications Android LLM locales comparées, familles de chipsets (Snapdragon 8 Elite vs Tensor G4 vs MediaTek Dimensity 9400), guide de choix par usage, contournements du blocage en arrière-plan Android et 6 erreurs courantes à éviter. Téléchargez le PDF comme fiche de référence IA locale Android.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**D’après la documentation Android de MLC, MLC Chat exécute les modèles sur le GPU du téléphone.** L’application elle-même n’a reçu aucune mise à jour depuis le 26 septembre 2024 et n’est peut-être plus maintenue : vérifiez avant de vous y fier.',
          '**Selon notre évaluation éditoriale, PocketPal AI est le choix pour la plupart des utilisateurs Android.** Il supporte l\'écosystème GGUF complet, s\'intègre avec Hugging Face pour les téléchargements de modèles et possède une interface utilisateur native soignée.',
          '**Ollama via Termux apporte sur Android l\'écosystème Ollama complet et une API locale compatible OpenAI.** Ce n\'est pas la seule application ici à proposer une API locale (Mobile LM Server et On Device LLM en annoncent aussi une), mais c\'est la voie vers toute la bibliothèque de modèles Ollama et l\'utilisation d\'outils.',
          '**Maid est le choix F-Droid / dé-googlifié.** Pas de dépendance Play Store, pas de compte Google requis et importation GGUF directe depuis le gestionnaire de fichiers. Adapté aux utilisateurs Android qui évitent les services Google.',
          '**MemoryAI est le choix pour les documents, une mémoire modifiable ou un enfant qui utilise le téléphone.** Elle est gratuite et hors ligne, apporte un Kid Mode protégé par PIN et l\'import GGUF, et Google Play affiche la version 1.0.94.',
          '**Laria est le choix payant pour réunir modèles locaux et points d\'accès cloud dans une seule appli.** Elle coûte 3,99 $ sur le store américain (26 décembre 2026) et la page du développeur montre des exemples de contenu explicite.',
          '**Mobile LM Server est le choix pour une API de type OpenAI ou Ollama sur le téléphone.** L\'installation est gratuite, avec publicités et achats intégrés, et sa politique de confidentialité et sa fiche Sécurité des données divergent sur la position.',
          '**On Device LLM est un chat hors ligne simple et gratuit avec sept modèles intégrés.** C\'est une appli en version 1.0 avec plus de 1 000 installations, sans mise à jour depuis le 11 septembre 2026 et sans dépôt de code public trouvé.',
          '**Les limites d\'arrière-plan d\'Android sont le plus grand problème d\'utilisabilité.** Android tue, selon de nombreux retours, agressivement les processus d\'arrière-plan sur la plupart des ROM OEM (particulièrement Samsung, OnePlus et Xiaomi). Les applications effectuant une inférence active doivent être verrouillées dans la barre d\'applications récentes ou configurées dans les paramètres d\'optimisation de batterie pour éviter les interruptions au milieu de la génération.',
          '**Le stockage de modèle est le deuxième plus grand problème Android.** Chaque modèle GGUF fait 1–8 GB. La division d\'Android entre les partitions de stockage interne signifie que les modèles doivent être stockés dans le répertoire privé de l\'application ou à un emplacement spécifiquement configuré — pas dans "Téléchargements" pour la plupart des applications.',
          '**L\'avantage Android est réel : Termux et sideloading déverrouillent des outils sans équivalent iOS.** Ollama via Termux n\'est pas possible sur iPhone. Les applications F-Droid et le sideloading ADB donnent aux utilisateurs Android un accès à des applications que Google Play ne peut pas proposer.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Modèle conseillé pour Android 12 GB :** Phi-4 Mini (3.8B, ~2.5 GB à Q4_K_M).',
          '**Modèle conseillé pour Android 8 GB :** Qwen3 1.7B ou SmolLM2 1.7B; Gemma 3 1B pour les appareils très contraints.',
          '**RAM minimum pour modèles 3B :** 6 GB RAM appareil. Au-dessous, restez à des modèles 1.7B.',
          '**Play Store vs. F-Droid :** Layla, PocketPal AI et Private AI sont sur Google Play. MLC Chat se télécharge en APK depuis la documentation Android de MLC. Maid est disponible sur Google Play, GitHub et F-Droid. Ollama via Termux fonctionne mieux avec Termux depuis F-Droid ou GitHub.',
          '**Besoin juste d\'une réponse rapide sur l\'app à installer ?** Voir la [sélection rapide d\'apps LLM Android](/fr/prompt-bites/best-local-llm-apps-android) — MLC Chat, Pocketpal et Termux + Ollama en bref.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau de comparaison',
        content:
          '**Cette comparaison suit la fiche du store, le README ou la documentation de chaque application ; PromptQuorum n’a pas exécuté les applications ni mesuré leur vitesse.** La documentation Android de MLC décrit l’exécution sur le GPU pour MLC Chat ; le README de PocketPal AI mentionne des chemins CPU, GPU (OpenCL sur Qualcomm Adreno pour Android) et NPU (Qualcomm Hexagon).',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'D’après la documentation Android de MLC, MLC Chat s’exécute sur le GPU du téléphone, mais son APK Android n’a reçu aucune mise à jour depuis le 26 septembre 2024.',
          },
        ],
        columns: ['Application', 'Source d’installation', 'Meilleur pour'],
        rows: [
          {
            'Application': '[MLC Chat](https://llm.mlc.ai)',
            'Source d’installation': 'APK',
            'Meilleur pour': 'Chat sur le GPU (APK installé manuellement)',
          },
          {
            'Application': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Source d’installation': 'Google Play, GitHub, F-Droid',
            'Meilleur pour': 'Utilisateurs open-source / F-Droid, accès GGUF complet',
          },
          {
            'Application': '[Layla](https://www.layla-network.ai)',
            'Source d’installation': 'Google Play',
            'Meilleur pour': 'Débutants, téléchargements de modèles curés',
          },
          {
            'Application': '[Ollama via Termux](https://ollama.com)',
            'Source d’installation': 'Termux (F-Droid, GitHub)',
            'Meilleur pour': 'Utilisateurs avancés, accès API, utilisation d\'outils',
          },
          {
            'Application': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Source d’installation': 'Google Play',
            'Meilleur pour': 'Utilisateurs orientés confidentialité',
          },
          {
            'Application': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Source d’installation': 'Google Play',
            'Meilleur pour': 'La plupart des utilisateurs — interface soignée + écosystème GGUF complet',
          },
          {
            'Application': '[MemoryAI](/fr/power-local-llm/memoryai-review)',
            'Source d’installation': 'Google Play',
            'Meilleur pour': 'Documents, mémoire modifiable, Kid Mode',
          },
          {
            'Application': '[Laria](/fr/power-local-llm/laria-review)',
            'Source d’installation': 'Google Play',
            'Meilleur pour': 'Modèles locaux et points d\'accès cloud (appli payante)',
          },
          {
            'Application': '[Mobile LM Server](/fr/power-local-llm/chaterminal-review)',
            'Source d’installation': 'Google Play',
            'Meilleur pour': 'Serveur API local sur le téléphone (pubs, achats intégrés)',
          },
          {
            'Application': '[On Device LLM](/fr/power-local-llm/on-device-llm-review)',
            'Source d’installation': 'Google Play',
            'Meilleur pour': 'Chat hors ligne simple (pas de MAJ depuis 11 sept. 2026)',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Quelle application choisir ?',
        content:
          '**La bonne application dépend de votre chipset d\'appareil et de la valeur que vous accordez à la personnalisation par rapport à la simplicité.** Les utilisateurs Android se divisent fortement entre ceux qui veulent une expérience native soignée (PocketPal AI, Layla) et ceux qui veulent le contrôle maximum (Ollama via Termux, Maid). Contrairement à iPhone, Android permet les deux.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Choisissez MLC Chat si vous voulez une exécution sur le GPU du téléphone en acceptant un APK installé manuellement, sans mise à jour depuis septembre 2024. Choisissez PocketPal AI si vous voulez une application polyvalente avec un large support des modèles GGUF et une interface soignée. Choisissez Ollama via Termux si vous voulez une API IA locale complète sur votre téléphone et êtes à l\'aise avec un terminal. Choisissez Maid si vous voulez une option entièrement open-source distribuée via F-Droid sans dépendance Google. Choisissez Layla si vous êtes nouveau à l\'IA locale et souhaitez des téléchargements de modèles curés. Choisissez Private AI si la confidentialité des données et les permissions minimales sont votre préoccupation principale.',
          },
        ],
        items: [
          '**Téléphone Snapdragon :** d’après la documentation Android de MLC, l’APK de démonstration est compilé pour le Samsung S23 (Snapdragon 8 Gen 2). Commencez avec MLC Chat seulement si vous acceptez un APK installé manuellement, sans mise à jour depuis septembre 2024 ; sinon, commencez avec PocketPal AI. Si vous avez besoin de modèles absents de la bibliothèque MLC Chat, ajoutez PocketPal AI comme deuxième application — elle couvre tout l’écosystème GGUF.',
          '**N\'importe quel Android, personnalisation en premier :** Ollama via Termux + un frontend de chat connecté au serveur Ollama local est une configuration capable. Requiert ~30 minutes de travail terminal mais offre une API compatible OpenAI, utilisation d\'outils et accès à la bibliothèque de modèles Ollama complète.',
          '**Téléphone dé-googlifié / confidentialité :** Maid depuis F-Droid. Pas de dépendance Play Services.',
          '**Documents, mémoire modifiable ou enfant qui utilise le téléphone :** MemoryAI. Gratuite et hors ligne, avec un Kid Mode protégé par PIN ; les stores indiquent 4 Go de RAM minimum.',
          '**Modèles locaux et points d\'accès cloud dans une appli payante :** Laria. Lisez d\'abord les notes sur le contenu et la classification d\'âge.',
          '**Une API locale de type OpenAI ou Ollama sur le téléphone :** Mobile LM Server. Prévoyez publicités et achats intégrés.',
          '**Un chat hors ligne simple et gratuit avec modèles intégrés :** On Device LLM. C\'est une appli en version 1.0 sans mise à jour depuis le 11 septembre 2026, peut-être plus maintenue.',
          '**Téléphone 8 GB RAM :** PocketPal AI ou Maid avec Qwen3 1.7B ou SmolLM2 1.7B.',
          '**Samsung Galaxy (n\'importe quel modèle) :** Soyez conscient du tueur d\'arrière-plan agressif de Samsung. Verrouillez l\'application IA dans la barre d\'applications récentes et ajoutez-la à Maintenance d\'appareil → Batterie → Applications en veille pour éviter les interruptions au milieu d\'une inférence.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si vous avez un téléphone Snapdragon et souhaitez principalement un chat hors ligne, exécutez à la fois MLC Chat et PocketPal AI (pour les travaux plus longs avec des modèles non disponibles dans la bibliothèque MLC). Ce sont deux applications distinctes : vous pouvez installer les deux.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Comparaison des chipsets : Snapdragon vs. MediaTek vs. Tensor',
        content:
          '**Le chipset de votre téléphone détermine les chemins GPU et NPU qu’une application peut utiliser.** Snapdragon, MediaTek Dimensity et Google Tensor reposent sur des logiciels GPU et moteurs d’IA différents ; consultez le README ou la fiche du store d’une application pour connaître les puces citées. PromptQuorum n’a mesuré aucun chipset pour cette page.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'D’après la documentation Android de MLC, l’APK de démonstration est compilé pour le Samsung S23 (Snapdragon 8 Gen 2) et exige un vrai téléphone avec un GPU mobile.',
          },
        ],
        columns: ['Chipset', 'Trouvé dans'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Trouvé dans': 'Série Galaxy S25, OnePlus 13, Xiaomi 15 Pro',
          },
          {
            'Chipset': 'Google Tensor G4',
            'Trouvé dans': 'Série Pixel 9',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Trouvé dans': 'Oppo Find X8 Pro, Vivo X200 Pro',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Trouvé dans': 'Galaxy S24 Ultra, OnePlus 12',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Avertissement : l’application MLC Chat n’a reçu aucune mise à jour depuis le 26 septembre 2024 (il y a plus de deux ans) et n’est peut-être plus maintenue ; vérifiez avant de vous y fier. La documentation de MLC ne la propose pas sur Google Play, seulement en APK.** **MLC Chat (Machine Learning Compilation Chat) est l’application Android du projet MLC LLM.** Développée par l\'équipe MLC AI, elle compile les modèles en utilisant le framework MLC LLM et les exécute sur le GPU du téléphone ; sa documentation Android ne décrit aucune utilisation du NPU.',
        items: [
          '**Bibliothèque de modèles :** Curée — MLC Chat est livré avec un ensemble de modèles pré-compilés optimisés pour mobile. L\'importation de modèles personnalisés est disponible mais requiert la toolchain de compilation MLC — pas un processus simple d\'un clic.',
          '**Utilisation du GPU :** s’exécute sur le GPU mobile selon la documentation Android de MLC ; aucun chemin NPU n’est documenté.',
          '**Chemin d\'installation :** APK depuis la documentation Android de MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), pas Google Play. L’APK de démonstration date de septembre 2024 et la documentation indique qu’il est compilé pour le Samsung S23 avec Snapdragon 8 Gen 2. Code source à [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). Le dernier APK Android du [dépôt de publications binaires](https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024) de MLC a été publié le 26 septembre 2024 ; le dépôt du code source reçoit toujours des commits (le dernier le 12 décembre 2026), mais aucun APK Android plus récent n’a été publié.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Les modèles de MLC Chat sont convertis au format propre à MLC et intégrés à l\'application. Pour un modèle hors de sa bibliothèque (par exemple un Mistral Small affiné ou un modèle spécifique à un domaine), la documentation Android de MLC décrit la conversion du modèle et la création de sa propre application ; PocketPal AI et Maid chargent directement un fichier GGUF.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid est l\'application IA locale entièrement open-source pour Android — construite avec React Native, utilisant llama.cpp comme backend d\'inférence et installable sans Google Play depuis GitHub ou F-Droid.** Elle supporte l’importation GGUF directe depuis le gestionnaire de fichiers.',
        items: [
          '**Bibliothèque de modèles :** Selon le README, n\'importe quel fichier de modèle GGUF peut être chargé depuis le stockage local.',
          '**Qualité de l\'interface :** L\'éditeur de prompt système, les contrôles de température et la gestion basique de l\'historique de chat sont présents.',
          '**Fiabilité hors ligne :** Les limites d\'arrière-plan des ROM OEM (Samsung, OnePlus) s\'appliquent toujours.',
          '**Stockage :** Charge les fichiers GGUF depuis le stockage local, selon le README.',
          '**Chemin d\'installation :** Google Play (fiche mise à jour le 2 septembre 2026), versions GitHub (version 3.0.0 du 10 mars 2026) et F-Droid, dont la fiche affiche encore l\'ancienne version 2.0.4 d\'avril 2025. Code source à [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). Le dernier commit date du 29 octobre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si vous êtes sur GrapheneOS ou un build Android dé-googlifié, Maid n\'a pas de dépendance Google Play Services. Téléchargez l\'APK actuel depuis la page des versions GitHub et installez-le avec ADB, ou utilisez le client F-Droid (dont la fiche affiche encore l\'ancienne version 2.0.4).',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla est une application Android de LLM locaux adaptée aux débutants : lors de la configuration, vous choisissez un usage (Basic, Assistant, Friend, Roleplay, Image generation, Cloud ou Expert) et Layla s\'y adapte, selon sa page de téléchargement.**',
        items: [
          '**Bibliothèque de modèles :** Layla propose des modèles lors de la configuration ; son site décrit le chargement de votre propre fichier GGUF et l\'exécution de modèles GGUF, LiteRT-LM et ExecuTorch avec un contrôle des quantifications et des samplers.',
          '**Stockage :** Layla gère le stockage de modèles en interne.',
          '**Chemin d\'installation :** Google Play Store, en achat unique (sans abonnement) ; la [page de téléchargement](https://www.layla-network.ai/download) du développeur propose aussi un APK direct gratuit aux fonctions limitées.',
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux est une voie vers une API locale complète compatible OpenAI sur Android — avec utilisation d\'outils, appels de fonction et possibilité de connecter d\'autres applications à un modèle exécuté localement.** La configuration prend 20 à 30 minutes et demande d\'être à l\'aise avec le terminal, mais vous obtenez sur téléphone le même écosystème Ollama que sur Mac et Linux. D\'autres applications citées ici, comme Mobile LM Server et On Device LLM, proposent aussi une API locale avec une configuration plus simple.',
        numberedItems: [
          'Installez Termux depuis F-Droid ou GitHub plutôt que depuis Google Play : Termux qualifie son build Google Play d\'expérimental, avec des fonctionnalités manquantes et des bugs par rapport au build F-Droid.',
          'Dans Termux : `pkg update && pkg install curl`',
          'Installez Ollama : `pkg install ollama` — installe le paquet Ollama du dépôt Termux.',
          'Tirez un modèle : `ollama pull qwen3:1.7b` ou `ollama pull phi4-mini`.',
          'Démarrez le serveur : `ollama serve` (gardez cela actif dans une session Termux ou utilisez un widget d\'arrière-plan).',
          'Interagissez via Termux : `ollama run phi4-mini` — ou connectez n\'importe quelle application supportant un endpoint compatible OpenAI à `http://localhost:11434`.',
        ],
        items: [
          '**Bibliothèque de modèles :** La bibliothèque de modèles Ollama complète est disponible via `ollama pull [nom-de-modèle]`.',
          '**Utilisation du GPU :** Le paquet Termux `ollama` est compilé avec un backend Vulkan ([script de compilation](https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh)) ; l’utilisation du GPU de votre téléphone dépend de la puce et du pilote, et PromptQuorum ne l’a pas testée.',
          '**Utilisation d\'outils et appel de fonction :** Supporté via l\'API d\'Ollama, selon la documentation d\'Ollama. Connectez n\'importe quel frontend capable d\'utilisation d\'outils à localhost:11434.',
          '**Fiabilité d\'arrière-plan :** Problématique sur Samsung et OnePlus sans whitelist d\'optimisation de batterie. Créez un raccourci Termux:Widget pour `ollama serve` et verrouillez Termux dans la barre d\'applications récentes. Samsung One UI requiert de désactiver explicitement "Applications en veille" pour Termux.',
          '**Chemin d\'installation :** Termux depuis F-Droid, puis `pkg install ollama`.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux sur un téléphone sera probablement plus lent qu’Ollama sur un ordinateur avec GPU dédié, car un téléphone dispose de bien moins de mémoire et de puissance de calcul. Utilisez-le pour la commodité (API de poche hors ligne, requêtes rapides loin du bureau), pas pour la performance. Pour la qualité des grands modèles sur mobile, la connexion à distance à une machine à domicile exécutant Ollama via Open WebUI dans Chrome reste la meilleure option.',
          },
          {
            type: 'tip',
            text: 'Installez le complément Termux:Widget et créez un raccourci d\'un clic qui exécute `ollama serve`. Cela vous permet de démarrer le serveur Ollama depuis votre widget d\'écran d\'accueil Android sans ouvrir Termux. Une fois en service, n\'importe quelle application configurée pour utiliser `localhost:11434` se connecte automatiquement.',
          },
        ],
      },
      privateAI: {
        id: 'private-ai',
        title: 'Private AI',
        content:
          '**Private AI est une application IA locale pour Android destinée aux utilisateurs soucieux de confidentialité qui veulent une inférence sur l\'appareil et une configuration simple.** Aucun audit indépendant de son comportement réseau n\'est cité ici : consultez la fiche Sécurité des données et la liste des autorisations sur Google Play avant de lui confier un texte sensible.',
        items: [
          '**Bibliothèque de modèles :** Sélection de modèles curée.',
          '**Utilisation hors ligne :** Prévue pour fonctionner hors ligne une fois le modèle téléchargé ; vérifiez en mode avion sur votre téléphone.',
          '**Autorisations :** Consultez la liste des autorisations sur Google Play avant l\'installation ; elle peut changer avec les mises à jour.',
          '**Chemin d\'installation :** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si vous traitez des textes professionnels sensibles — brouillons juridiques, notes médicales, contenu commercial confidentiel — lisez d\'abord la fiche Sécurité des données et la liste des autorisations de Private AI et respectez les règles de votre organisation. Pour la productivité générale, PocketPal AI convient mieux, selon notre évaluation éditoriale.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**Selon notre évaluation éditoriale, PocketPal AI est le choix pour la plupart des utilisateurs Android en 2026.** Elle combine l\'écosystème de modèles GGUF complet (n\'importe quel modèle depuis Hugging Face), l’accélération GPU et une interface utilisateur native mobile soignée.',
        items: [
          '**Bibliothèque de modèles :** Écosystème GGUF complet — parcourez et téléchargez directement depuis Hugging Face dans l\'application, ou importez des fichiers GGUF locaux. Cela couvre la même portée que Maid tout en ajoutant une interface de découverte curée.',
          '**Utilisation du GPU et du NPU :** Le README mentionne des chemins CPU, GPU (OpenCL sur Qualcomm Adreno pour Android) et NPU (Qualcomm Hexagon) avec repli ; le chemin utilisé dépend du téléphone et du modèle.',
          '**Qualité de l\'interface :** Navigation par gestes, gestion de conversation, éditeur de prompt système, benchmarking de modèles et un panneau d\'paramètres par modèle. Construit avec React Native + llama.rn.',
          '**Stockage :** Les modèles sont téléchargés dans l\'application ou ajoutés depuis le stockage local, selon le README.',
          '**Chemin d\'installation :** Google Play Store. Code source à [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'L\'outil de benchmarking de modèle in-app de PocketPal AI (exécute un prompt court et mesure tokens/sec) est utile pour comparer les tailles de modèles sur votre téléphone spécifique. Exécutez-le sur Phi-4 Mini, Qwen3 1.7B et Qwen3 4B pour trouver le plafond de vitesse pratique de votre appareil avant d\'engager un modèle pour l\'utilisation quotidienne.',
          },
        ],
      },
      memoryAI: {
        id: 'memoryai',
        title: 'MemoryAI : chat hors ligne avec mémoire modifiable',
        content:
          '**MemoryAI est une application de chat gratuite et hors ligne pour Android, avec questions sur vos documents, une mémoire modifiable sur l\'appareil et un Kid Mode protégé par PIN.**',
        items: [
          '**Bibliothèque de modèles :** les modèles se téléchargent dans l\'application (0,3 à 4 Go chacun) et des fichiers GGUF personnalisés peuvent être importés depuis Hugging Face. Elle utilise deux moteurs d\'inférence : llama.cpp et LiteRT de Google.',
          '**Fonctions :** questions sur vos documents, une mémoire d\'agent que vous pouvez ouvrir, modifier et supprimer, un mode vocal mains libres (selon le manuel du développeur, la dictée Android peut fonctionner en ligne) et la lecture à voix haute, la compréhension d\'images avec des modèles de vision et un Kid Mode verrouillé par un code PIN parental.',
          '**Prérequis et prix :** Android 9+, 4 Go de RAM minimum. Gratuite, sans publicité, abonnement ni achat intégré.',
          '**Confidentialité et licence :** selon le développeur, les conversations, documents et souvenirs restent sur l\'appareil après le téléchargement du modèle. L\'application envoie des événements d\'usage et des rapports de plantage (sans contenu des conversations, selon le développeur).',
          '**Installation :** Google Play Store (plus de 5 000 téléchargements). Première version publiée le 30 mars 2026 : c\'est donc une application jeune. Google Play affiche la version 1.0.94 (mise à jour le 24 décembre 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent des fiches des stores, de la politique de confidentialité et du développeur, qui a relu notre texte ; PromptQuorum n’a pas testé MemoryAI sur un téléphone. Notes complètes : [test de MemoryAI](/fr/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria : assistant payant avec modèles locaux et cloud',
        content:
          '**Laria est un assistant Android payant qui associe des modèles locaux téléchargeables à des points d\'accès cloud optionnels.**',
        items: [
          '**Modèles et points d\'accès :** télécharge des modèles locaux (Gemma, Granite, Qwen, Phi, SmolLM, Mistral et d\'autres, en versions LiteRT, ONNX et GGUF, selon le développeur) et peut aussi se connecter à des points d\'accès cloud et serveur comme OpenAI, Anthropic, Gemini, OpenRouter, Ollama et LM Studio : tout ne reste donc pas sur le téléphone.',
          '**Fonctions :** chat avec saisie d\'images et voix. Les scores de modèles de la page du développeur viennent de ses propres benchmarks, pas des nôtres.',
          '**Prix et mise à jour :** installation payante (3,99 $ sur le Play Store américain le 26 décembre 2026 ; les prix en France peuvent varier ; les autres pays ont un prix local). Dernière mise à jour le 24 décembre 2026, plus de 1 000 téléchargements. Aucun numéro de version n\'est publié.',
          '**Confidentialité et contenu :** la notice de confidentialité du développeur indique que rien n\'est collecté avec un modèle local, mais la fiche Sécurité des données de Play mentionne aussi la position comme pouvant être partagée. Des exemples de réponses sur la page des modèles du développeur contiennent des textes de compagnon sexuellement explicites, et Play affiche une classification Teen.',
          '**Installation :** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent de la fiche Play et des pages du développeur ; PromptQuorum n’a pas testé Laria sur un téléphone. Notes complètes : [test de Laria](/fr/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server : serveur API local sur votre téléphone',
        content:
          '**Mobile LM Server (titre Play « Mobile LM Server: LM Studio AI ») exécute des modèles sur le téléphone et propose un serveur API compatible OpenAI et Ollama.**',
        items: [
          '**Moteurs et API :** moteurs LiteRT-LM et llama.cpp (GGUF), serveur API compatible OpenAI et Ollama et routage hybride optionnel vers le cloud, selon la fiche.',
          '**Coût et publicité :** installation gratuite, mais Play indique « Contient des annonces » et « Achats intégrés » ; ce que débloquent les achats n\'est pas documenté.',
          '**Mise à jour et audience :** version 1.2.2, mise à jour le 25 décembre 2026, Android 8.0+, plus de 1 000 téléchargements, note de 3,5 sur 54 avis.',
          '**Confidentialité et licence :** la politique de confidentialité dit que les prompts et réponses ne sont jamais envoyés, mais cite des événements de lancement et de modèle, des journaux de plantage et la position approximative pour la publicité ; la fiche Sécurité des données dit « Aucune donnée collectée » tout en citant la position comme pouvant être partagée. La page du développeur ne renvoie à aucun dépôt de code source et ne mentionne aucune licence. « Chaterminal » n\'est que le nom du développeur, sans lien avec l\'outil de terminal GitHub du même nom.',
          '**Installation :** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent de la fiche Play et de la politique de confidentialité du développeur ; PromptQuorum n’a pas testé Mobile LM Server sur un téléphone. Notes complètes : [test de Mobile LM Server](/fr/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM : chat hors ligne simple avec modèles intégrés',
        content:
          '**On Device LLM (titre Play « Local LLM », de Feather AI) est une appli de chat Android gratuite avec sept modèles intégrés et une API locale optionnelle.**',
        items: [
          '**Modèles :** sept modèles intégrés et un lien GGUF à coller ; les téléchargements viennent de Hugging Face par défaut. Le moteur d\'inférence n\'est pas nommé.',
          '**API locale :** une API optionnelle compatible OpenAI sur le port 11434, désactivée par défaut et sans authentification.',
          '**Prix et mise à jour :** installation gratuite, sans publicité selon la description. Version 1.0, mise à jour le 11 septembre 2026 (106 jours avant le 26 décembre 2026, donc peut-être plus maintenue), Android 7.0+ (64 bits), plus de 1 000 installations.',
          '**Confidentialité et licence :** la fiche Sécurité des données de Play dit « Aucune donnée collectée », mais la politique de confidentialité indique que Firebase Analytics enregistre des événements anonymes, et son adresse de contact est un texte provisoire (SUPPORT@EXAMPLE.COM). Aucun dépôt de code public trouvé.',
          '**Installation :** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent de la fiche Play et des pages du développeur ; PromptQuorum n’a pas testé On Device LLM sur un téléphone. Notes complètes : [test d\'On Device LLM](/fr/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit : client pour Open WebUI et vos propres serveurs',
        content:
          '**Conduit est un client Android et iPhone pour votre propre serveur Open WebUI, qui se connecte aussi directement à des points d’accès compatibles OpenAI, Ollama, OpenRouter et des agents Hermes.**',
        items: [
          '**Serveurs :** Open WebUI, LibreChat (bêta), points d’accès directs compatibles OpenAI, Ollama, OpenRouter et agents Hermes ; seul l’iPhone exécute le modèle sur l’appareil d’Apple (iOS 26) sur le téléphone lui-même.',
          '**Fonctions :** Chat en streaming, pièces jointes fichiers et images, saisie vocale et mode appel vocal, widgets sur l’écran d’accueil et feuille de partage.',
          '**Configuration et prix :** Android 7.0 ou ultérieur selon le site. Google Play liste l’appli avec un bouton Installer et sans prix, et des APK gratuits sont joints aux publications GitHub.',
          '**Confidentialité et licence :** La politique de confidentialité indique qu’aucun serveur du développeur ne reçoit vos contenus ; un relais push facultatif ne transporte que des notifications chiffrées. Code source sous GPL-3.0.',
          '**Voie d’installation :** Google Play ou l’APK des publications GitHub. La version 4.3.5 est sortie le 21 décembre 2026 ; la fiche Play affiche plus de 50 000 téléchargements.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent de la fiche Play, du site web, de la politique de confidentialité et du dépôt GitHub du développeur ; PromptQuorum n’a pas testé Conduit sur un téléphone. Notes complètes : [test de Conduit](/fr/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales : appli d’agent pour ordinateur et téléphone',
        content:
          '**Skales est une appli d’agent IA propriétaire pour Windows, Mac, Linux, Android et iPhone ; son appli mobile est disponible sur Google Play.**',
        items: [
          '**Fonctions :** Selon l’éditeur, un agent qui planifie et exécute des tâches en plusieurs étapes avec des outils et une mémoire, avec le modèle de votre choix. L’appli mobile fonctionne seule ou s’associe au poste de travail par QR code via un relais chiffré de bout en bout ; la page mobile dit qu’elle peut aussi exécuter un modèle sur l’appareil. Nous n’avons rien vérifié de cela.',
          '**Modèles :** Pour l’appli Skales dans son ensemble, l’éditeur cite un modèle d’essai gratuit, vos propres clés de fournisseur, Skales Local, Ollama et LM Studio ; nous n’avons pas vérifié lesquels l’appli mobile prend en charge.',
          '**Configuration et prix :** Android 10 ou ultérieur selon l’éditeur. Skales est gratuit pour un usage privé, l’éducation et les entreprises de deux personnes au plus ; la fiche Google Play (lue le 26 décembre 2026) présente l’application mobile comme gratuite à installer, avec plus de 1 000 téléchargements.',
          '**Confidentialité et licence :** L’avis de confidentialité décrit Skales comme des programmes installés, et non comme un service cloud ; les clés d’API sont conservées dans le stockage sécurisé du système sur Android et iOS. La licence est propriétaire et le code source n’est pas publié ; ces affirmations ne peuvent donc pas être auditées de façon indépendante.',
          '**Voie d’installation :** Google Play. L’application mobile a été mise à jour pour la dernière fois sur Google Play le 24 novembre 2026 (version mobile 2.9.70) ; la version de bureau 12.9.70 a été publiée le 24 novembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent du site web, de l’avis de confidentialité, de la licence et du dépôt GitHub du développeur ; PromptQuorum n’a pas testé Skales sur un téléphone. Notes complètes : [test de Skales](/fr/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy : espace d’agents en bêta fermée avec APK Android',
        content:
          '**Prefy est un espace d’agents multi-modèles dont la version Android est un APK signé ou une appli web dans Chrome, en plus des applis pour Mac, Windows et Linux.**',
        items: [
          '**Ce qu’il fait :** L’éditeur décrit des agents qui partagent une mémoire modifiable, plus de 40 connecteurs et des étapes de validation avant d’envoyer, de réserver ou de payer, synchronisés avec les applis de bureau et un bot Telegram. Nous n’avons rien vérifié de cela.',
          '**Modèles :** L’appli mobile est un client de l’espace de travail. L’éditeur cite Claude, Codex, Gemini, Grok, Cursor (renommé Grok Build) et Ollama en local comme fournisseurs et décrit Ollama pour les installations de bureau et Linux ; faire tourner un modèle sur le téléphone lui-même n’est pas documenté.',
          '**Configuration et prix :** Android 11 ou ultérieur selon l’éditeur (paquet com.prefy.app). Prefy est en bêta fermée avec 100 messages de départ ; les prix publics suivront après la bêta.',
          '**Confidentialité et licence :** La politique de confidentialité nomme Dear Innovations OÜ, en Estonie, et indique que les requêtes vont au fournisseur d’IA choisi. Aucun code source public n’a été trouvé pour l’appli (le dépôt MIT sur GitHub contient des documents de référence) ; elle ne dit pas si les requêtes pour les modèles locaux transitent par les serveurs de Prefy.',
          '**Installation :** APK signé depuis [prefy.com/download/android](https://prefy.com/download/android) ou appli web sur [cloud.prefy.com](https://cloud.prefy.com) ; la page de téléchargement ne renvoie à aucune fiche Google Play. La dernière entrée du journal des modifications date du 13 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent du site, de la politique de confidentialité et du journal des modifications de l’éditeur ; PromptQuorum n’a pas testé Prefy sur un téléphone. Notes complètes : [avis Prefy](/fr/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM : IA locale reliée à l’ordinateur',
        content: '**Zero1LLM est une application d’IA locale propriétaire dont la version Android est sur Google Play, à côté d’applications Windows, Mac et Linux.**',
        items: [
          '**Ce qu’elle fait :** Selon la fiche Play, elle exécute des modèles pris en charge sur le téléphone, se connecte à Zero1LLM sur Mac ou PC ou utilise des fournisseurs cloud, avec recherche web sourcée et pièces jointes.',
          '**Prix :** L’éditeur annonce une offre gratuite incluant l’application mobile ; les offres payantes débutent à 15 $ par mois.',
          '**Confidentialité :** Selon la politique, les discussions locales restent sur vos appareils ; les messages relayés entre téléphone et ordinateur passent par les serveurs de l’éditeur et sont supprimés après remise, au plus tard après trois heures.',
          '**Installation :** Google Play ; la fiche indique une mise à jour le 23 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Ces informations viennent de la fiche Play, du site et de la politique de confidentialité de l’éditeur ; PromptQuorum n’a pas testé Zero1LLM sur un téléphone. Notes complètes : [test de Zero1LLM](/fr/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo : client de chat pour vos propres clés API et points d’accès',
        content:
          '**Kelivo est un client de chat Android, iPhone et ordinateur qui se connecte à vos propres clés API et à des points d’accès compatibles OpenAI au lieu d’exécuter des modèles sur le téléphone.**',
        items: [
          '**Serveurs :** Vos propres clés API, connexion avec un compte ChatGPT, Grok ou Kimi Code et tout point d’accès compatible OpenAI, y compris des modèles auto-hébergés ; Kelivo n’exécute pas lui-même les modèles.',
          '**Fonctions :** Chat avec recherche web, serveurs MCP, skills, mémoire à long terme, saisie d’images et de documents, entrée et sortie vocales, et espaces de travail où le modèle peut modifier des fichiers dans un bac à sable Linux sur le téléphone.',
          '**Configuration et prix :** Android 7.0 ou ultérieur selon le README. Gratuit ; l’APK vient des publications GitHub, et PromptQuorum n’a trouvé aucune fiche Google Play le 26 décembre 2026.',
          '**Confidentialité et licence :** La politique de confidentialité indique que le développeur ne collecte pas de données personnelles et n’utilise pas de SDK d’analyse ; les prompts vont aux fournisseurs que vous configurez. Le texte lu est antérieur à plusieurs fonctions. Code source sous AGPL-3.0.',
          '**Voie d’installation :** APK des publications GitHub (arm64-v8a, armeabi-v7a ou x86_64). La version 1.3.10 est sortie le 14 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les informations ci-dessus proviennent du README, de la version GitHub et de la politique de confidentialité ; PromptQuorum n’a pas testé Kelivo sur un téléphone. Notes complètes : [test de Kelivo](/fr/power-local-llm/kelivo-review).',
          },
        ],
      },
      synaplan: {
        id: 'synaplan',
        title: 'Synaplan : client mobile pour le service hébergé ou votre propre serveur',
        content:
          '**Synaplan est une application Android qui sert de client à un serveur Synaplan : [par défaut le service hébergé par l’éditeur](https://docs.synaplan.com/mobile-apps), metadist data management GmbH, ou votre propre instance auto-hébergée.**',
        items: [
          '**Où va votre texte :** Avec le réglage par défaut, les discussions et les fichiers envoyés vont au service hébergé par l’éditeur. Vous pouvez diriger l’application vers votre propre serveur ; la sortie éventuelle du texte de ce serveur dépend alors du modèle qui y est configuré (local via Ollama, ou fournisseur cloud). Aucune des deux fiches de boutique ne décrit un modèle exécuté sur le téléphone.',
          '**Fonctions indiquées par la boutique :** questions sur vos propres fichiers avec sources, dossiers de connaissances, saisie vocale, conversations vocales en direct et génération d’images.',
          '**Configuration et prix :** installation gratuite, abonnements facultatifs facturés par Google Play.',
          '**Confidentialité et licence :** Selon la section « Sécurité des données » remplie par le développeur sur Google Play, l’application peut collecter des données, dont des informations personnelles, et partager des informations personnelles et des messages avec des tiers ; les données sont chiffrées en transit et leur suppression peut être demandée. La [plateforme serveur](https://github.com/metadist/synaplan) est publiée sous licence Apache 2.0.',
          '**Installation :** [Google Play](https://play.google.com/store/apps/details?id=com.synaplan.app), sous le nom Synaplan: AI Chat & Knowledge. La fiche a été mise à jour pour la dernière fois le 9 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Ces informations viennent de la fiche de la boutique et de la documentation de l’éditeur, consultées le 25 décembre 2026 ; PromptQuorum n’a pas testé Synaplan sur un téléphone. Détails : [test de Synaplan](/fr/power-local-llm/synaplan-review).',
          },
        ],
      },
      seekerclaw: {
        id: 'seekerclaw',
        title: 'SeekerClaw : agent sur le téléphone avec modèle cloud ou votre serveur',
        content:
          '**SeekerClaw est une application Android open source qui exécute un agent IA sur votre téléphone, auquel vous écrivez via Telegram ou Discord ; [le modèle ne tourne pas sur le téléphone](https://github.com/sepivip/SeekerClaw#limits).**',
        items: [
          '**Où va votre texte :** Les prompts et le contexte de conversation sont envoyés au fournisseur de modèle choisi (Claude, OpenAI, xAI Grok, OpenRouter) ou à votre propre serveur compatible OpenAI ; le README et le journal des modifications citent Ollama. Les messages passent par Telegram ou Discord.',
          '**Ordre de configuration :** Les [étapes du README](https://github.com/sepivip/SeekerClaw#get-started) commencent par un fournisseur cloud ; le point d’accès personnalisé s’ajoute ensuite dans les réglages. Le formulaire exige une clé API non vide et avertit qu’en http:// la clé est transmise sans chiffrement. Nous n’avons connecté l’application à aucun serveur.',
          '**Fonctions annoncées par le projet :** Outils du téléphone, mémoire à long terme, tâches planifiées, recherche web, compétences et outils distants via MCP. Les fonctions optionnelles de portefeuille Solana peuvent déplacer de l’argent réel, et le README précise que les transactions sont irréversibles.',
          '**Prérequis et prix :** Android 14 ou plus récent en arm64, au moins 4 Go de RAM selon les notes du projet, et un jeton de bot Telegram à la configuration. L’application est gratuite ; un fournisseur de modèle peut vous facturer. Le README la présente comme une version bêta.',
          '**Confidentialité et licence :** La [politique de confidentialité](https://seekerclaw.xyz/privacy.html) indique que les développeurs n’exploitent aucun serveur recevant vos données. Elle précise aussi que Firebase Analytics est activé par défaut et peut être désactivé. [Code source](https://github.com/sepivip/SeekerClaw) sous licence MIT.',
          '**Installation :** [Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) ou l’APK sur GitHub Releases. La [version 2.4.0](https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0) est sortie le 30 novembre 2026 ; le dernier commit que nous avons trouvé date du 25 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Ces informations viennent du README, du code source, de la politique de confidentialité et de la fiche de la boutique, consultés le 25 décembre 2026 ; PromptQuorum n’a pas testé SeekerClaw sur un téléphone. Détails : [test de SeekerClaw](/fr/power-local-llm/seekerclaw-review).',
          },
        ],
      },
      jenny: {
        id: 'jenny',
        title: 'Jenny : agent sur téléphone dont l’APK GitHub peut utiliser votre serveur de modèle',
        content:
          '**Jenny est un agent IA gratuit et open source pour Android qui conserve mémoire et fichiers sur le téléphone ; [seul l’APK gratuit de GitHub peut utiliser un serveur de modèle que vous exploitez](https://jenny.flagdizero.com/docs/reference/local-models/), comme Ollama ou LM Studio.** L’application n’intègre aucun modèle.',
        items: [
          '**Deux versions, un seul nom :** L’[application du même nom sur Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=fr) est un abonnement avec 3 jours d’essai puis une formule mensuelle. Sa [politique de confidentialité](https://jenny.flagdizero.com/play/privacy/en/) indique que les requêtes passent par le serveur du développeur et un service de routage vers un fournisseur de modèle sans conservation des données.',
          '**Où va votre texte (version GitHub) :** Avec votre propre serveur ou votre propre clé API, le fournisseur de modèle choisi reçoit les messages, les résultats des outils et les fichiers lus par l’agent. La [page de confidentialité](https://jenny.flagdizero.com/privacy/) indique qu’il n’existe ni compte ni serveur Jenny. Les recherches web vont vers Bing quand l’agent utilise l’outil de recherche, et l’application vérifie chaque jour les mises à jour sur GitHub.',
          '**Avant de connecter un serveur :** Le [guide des modèles locaux](https://jenny.flagdizero.com/docs/reference/local-models/) indique que le parcours complet entre un téléphone et votre serveur sur votre réseau avec TLS n’a pas été vérifié sur un appareil réel. Le développeur conseille HTTPS pour les adresses autres que le téléphone lui-même. Nous n’avons connecté l’application à aucun serveur.',
          '**Sécurité :** Le [modèle de sécurité](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/SECURITY.md) précise que `python_exec` n’est pas un bac à sable, que l’injection de prompt n’est pas résolue et que les clés API sont stockées en clair.',
          '**Fonctions annoncées par le développeur :** Mémoire en Markdown sur l’appareil, tâches planifiées, petites applications créées à partir d’une description dans le chat, et utilisation d’autres applications via un service d’accessibilité à partir d’Android 14.',
          '**Installation et licence :** [APK signé sur GitHub](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), environ 82 Mo, Android 8 ou plus récent ; installation manuelle (sideload). L’APK est gratuit ; un fournisseur de modèle hébergé peut vous facturer. Le code est sous AGPL-3.0, nom et mascotte exclus. La [version 3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) est sortie le 18 décembre 2026 ; la dernière mise à jour du projet date du 22 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Ces informations viennent de la documentation, des politiques de confidentialité, du dépôt de code source et de la fiche de la boutique, consultés le 25 décembre 2026 ; PromptQuorum n’a pas testé Jenny sur un téléphone. Détails : [test de Jenny](/fr/power-local-llm/jenny-review).',
          },
        ],
      },
      nobodywhoChat: {
        id: 'nobodywho-chat',
        title: 'NobodyWho Chat : chat hors ligne qui envoie tout de même des données de plantage',
        content:
          '**NobodyWho Chat est une application Android gratuite et open source qui exécute sur le téléphone un modèle téléchargé ; la boutique la nomme [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).**',
        items: [
          '**Modèles et fonctions :** le [billet de l’éditeur](https://www.nobodywho.ai/posts/nobodywho-chat-app) cite Gemma 4, Ministral, Granite, LFM et Qwen parmi les modèles à télécharger dans l’application. L’éditeur décrit aussi l’entrée d’images et d’audio sur les modèles multimodaux, des fonctions vocales et l’appel d’outils sur certains modèles. La liste de modèles lue par l’application proposait, lors de notre vérification, des modèles de chat d’environ 0,5 à 3,8 Go.',
          '**Où va votre texte :** selon la [politique de confidentialité](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/), les conversations sont traitées et stockées sur le téléphone. Des rapports de plantage anonymes et des données de performance d’un échantillon de sessions sont envoyés au service de diagnostic Sentry ; ils contiennent le type d’erreur, la version de l’application et du système, le modèle d’appareil et le nom du modèle, pas vos messages. La politique ne décrit aucun réglage pour les désactiver. Google Play indique que des informations sur l’application et des données de performance sont collectées et peuvent être partagées.',
          '**Recherche web :** elle reste désactivée tant que vous ne l’activez pas. De courtes requêtes partent alors vers DuckDuckGo, Brave Search ou Mojeek, puis l’application charge des pages de résultats depuis les sites concernés.',
          '**Configuration et prix :** gratuite, sans compte ni abonnement. Nous n’avons trouvé aucune exigence Android sur les pages lues ; l’application [filtre les modèles selon la mémoire de l’appareil](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts). La fiche App Store indique l’anglais, le danois, le français, le portugais et l’espagnol.',
          '**Licence et import :** le [code de l’application](https://github.com/nobodywho-ooo/NobodyWho-Chat) est publié sous EUPL-1.2. Le README et les fiches des boutiques ne mentionnent pas d’import de vos propres fichiers de modèle.',
          '**Installation :** [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile). La fiche a été mise à jour pour la dernière fois le 17 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Ces informations viennent des fiches des boutiques, du dépôt, de la politique de confidentialité et du billet de l’éditeur, consultés le 25 décembre 2026 ; PromptQuorum n’a pas testé NobodyWho Chat sur un téléphone. Détails : [test de NobodyWho Chat](/fr/power-local-llm/nobodywho-chat-review).',
          },
        ],
      },
      privateAiModels: {
        id: 'private-ai-models',
        title: 'Private AI Models (ex-Personal LLM) : discussion hors ligne avec publicité en version gratuite',
        content:
          '**Private AI Models, anciennement Personal LLM, est une application gratuite pour Android qui, selon son éditeur, exécute des modèles ouverts directement sur le téléphone ; elle est proposée sur [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** La version gratuite affiche de la publicité.',
        items: [
          '**Modèles et fonctions :** le [site officiel](https://llm.chinesepowered.com/) et les fiches des boutiques citent Qwen 3.5, Gemma 4, GLM 4.6V Flash et Ministral 3 dans le catalogue, avec en plus le chargement de tout fichier GGUF par URL. Ils décrivent aussi la recherche sur le téléphone dans des fichiers PDF, texte ou Markdown joints, la saisie d’images avec un fichier complémentaire, la lecture à voix haute sur l’appareil et un test de vitesse intégré.',
          '**Où va votre texte :** selon la [politique de confidentialité (en anglais)](https://llm.chinesepowered.com/privacy.html), les conversations restent sur l’appareil et ne sont pas collectées ; l’exception citée est une réponse que vous choisissez de signaler. Les modèles sont téléchargés depuis Hugging Face ou ModelScope, qui voient votre adresse IP. Des comptages d’événements anonymes et des messages d’erreur nettoyés sont envoyés à PostHog et peuvent être désactivés dans les réglages ; RevenueCat traite l’historique d’achat.',
          '**Publicité :** Google AdMob diffuse des annonces dans la version gratuite. La section sécurité des données de [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) indique que la position, l’activité dans l’application et deux autres types peuvent être partagés et que les données ne peuvent pas être supprimées. Selon la politique de confidentialité, désactiver les comptages efface l’identifiant d’installation et les envois en attente.',
          '**Configuration et prix :** Android 7 ou plus récent. Les modèles sont des téléchargements de 0,8 à 6 Go et l’application indique si un modèle tient dans la mémoire de votre téléphone. Gratuite avec publicité ; l’achat facultatif Pro, en abonnement ou en une fois, la supprime.',
          '**Licence et éditeur :** nous n’avons trouvé aucun dépôt public de code source. Chaque modèle a sa propre licence. Ni la politique de confidentialité ni les [conditions d’utilisation](https://llm.chinesepowered.com/terms.html) ne nomment d’entreprise ; Google Play indique Chinese Powered Labs comme développeur.',
          '**Installation :** [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm). La fiche a été mise à jour pour la dernière fois le 23 décembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Ces informations viennent du site officiel, des fiches des boutiques, de la politique de confidentialité et des conditions d’utilisation, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Private AI Models. Détails : [présentation de Private AI Models](/fr/power-local-llm/private-ai-models-review).',
          },
        ],
      },
      androidFragmentation: {
        id: 'android-fragmentation',
        title: 'Fragmentation Android : Stockage, RAM et limites d\'arrière-plan',
        content:
          '**La fragmentation Android crée trois problèmes pratiques pour les applications IA locales : conflits de partitions de stockage, allocation RAM incohérente et politiques de tueur d\'arrière-plan OEM agressives.** Les trois affectent la fiabilité des modèles sur Samsung, OnePlus, Pixel et d\'autres appareils OEM Android de manière qui ne se produit pas sur iOS.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'La fragmentation Android signifie qu’une application IA locale peut fonctionner sur un téléphone et être arrêtée en pleine inférence sur un autre, parce que la politique d’arrière-plan de chaque fabricant termine les processus pour économiser la batterie. Chaque OEM Android personnalise ces politiques différemment — Pixel suit au plus près les standards AOSP ; Samsung, OnePlus et Xiaomi seraient, selon de nombreux retours, plus agressifs par défaut.',
          },
        ],
        items: [
          '**Partitions de stockage :** Le `/data/user/0/` (stockage privé d\'application) d\'Android et `/sdcard/` (stockage partagé) sont des partitions séparées. La plupart des applications IA locales stockent les modèles dans un stockage d\'application privé, qui n\'est pas consultable dans le gestionnaire de fichiers sans root. Si vous souhaitez partager un fichier GGUF entre Maid et PocketPal AI, il doit d\'abord être copié à un emplacement partagé.',
          '**Allocation RAM :** Android ne donne pas aux applications tierces une allocation mémoire garantie. Si le système a besoin de RAM, il tue les processus d\'arrière-plan — incluant les processus d\'inférence. Sur les téléphones avec 12 GB de RAM, il y a plus de marge. Sur les téléphones 8 GB RAM, lancer n\'importe quelle autre application pendant l\'inférence peut l\'interrompre.',
          '**Samsung One UI tueur d\'arrière-plan :** Souvent signalé comme l’un des plus agressifs parmi les grands fabricants Android ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Naviguer vers Paramètres → Maintenance d\'appareil → Batterie → Limites d\'utilisation d\'arrière-plan → Applications en veille, et supprimer manuellement n\'importe quelle application IA de cette liste. Aussi verrouillez l\'application dans la barre d\'applications récentes en tapant sur son icône.',
          '**OnePlus OxygenOS tueur d\'arrière-plan :** Également décrit comme agressif dans de nombreux retours ([dontkillmyapp.com](https://dontkillmyapp.com/oneplus)). Aller à Paramètres → Batterie → Optimisation de batterie, trouver l\'application IA et la définir à "Ne pas optimiser". Aussi verrouillez l\'application dans la barre d\'aperçu des applications récentes.',
          '**Pixel (AOSP-plus-proche) :** Le comportement d\'arrière-plan est en général plus facile à prévoir que chez les autres fabricants cités ici. L\'exclusion de l\'optimiseur de batterie est toujours recommandée pour les très longues sessions.',
          '**Xiaomi MIUI/HyperOS :** Également souvent signalé pour fermer agressivement les applications en arrière-plan. La fonction "Économiseur de batterie" peut terminer l\'inférence au milieu de la génération. Aller à Paramètres → Applications → Gérer les applications → [application] → Économiseur de batterie → Pas de restrictions.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ne vous fiez pas au comportement d\'arrière-plan Android par défaut pour n\'importe quelle application IA locale. Sur les appareils Samsung et OnePlus, la politique par défaut peut interrompre les longues sessions d\'inférence à moins que vous ne whitelist explicitement l\'application dans les paramètres d\'optimisation de batterie. C\'est une raison fréquente pour laquelle une application s\'arrête au milieu d\'une réponse, pour chaque application de ce guide.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Chemins de sideload et Termux : L\'avantage Android',
        content:
          '**Le sideloading d\'Android et l\'écosystème Termux donnent aux utilisateurs Android un accès aux outils IA locaux qui n\'existent pas sur iOS.** C\'est une différence pratique entre Android et iPhone pour l\'utilisation d\'IA locale en 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — le serveur d\'API Ollama exécuté sur le téléphone lui-même — fonctionne sur Android ; le sandboxing d\'iOS ne permet pas la configuration Termux équivalente sur iPhone.',
          },
        ],
        items: [
          '**Termux :** Un environnement Linux dans une application Android. Installez via F-Droid (pas Play Store). Exécute bash, Python, curl et pratiquement n\'importe quel binaire Linux ARM64 — incluant Ollama. Termux n\'est pas disponible sur iOS.',
          '**Sideloading F-Droid :** Installez les applications sans Google Play — utile pour Maid, Termux et autres outils IA locaux open-source. Téléchargez l\'APK client F-Droid, activez "Installer à partir de sources inconnues" dans les paramètres de sécurité Android, installez F-Droid, puis installez n\'importe quelle application listée sur F-Droid sans compte Google.',
          '**Sideloading ADB :** Les utilisateurs avancés peuvent sideload les APK directement via Android Debug Bridge (`adb install [app.apk]`). Cela permet d\'installer les applications dont la liste Play Store est restreinte régionalement ou supprimée. N\'installez des APK que depuis la page de versions officielle du projet et vérifiez d\'abord le nom du développeur.',
          '**Avantage ROM personnalisée :** Les utilisateurs LineageOS, GrapheneOS et CalyxOS peuvent désactiver complètement Google Play et utiliser F-Droid + ADB comme leurs seuls chemins d\'installation d\'application. Aucun équivalent iOS n\'existe.',
          '**Mode serveur Llama.cpp via Termux :** Au-delà d\'Ollama, llama.cpp lui-même peut être compilé via Termux et s\'exécuter en mode serveur — fournissant une API locale alternative que certains utilisateurs préfèrent pour son surcharge mémoire inférieure comparé à Ollama.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'La configuration Termux + Ollama fonctionne aussi comme serveur API local pour d\'autres applications sur le même téléphone. Par exemple, les applications comme une extension IA communautaire Obsidian compatible avec Ollama ou l\'automatisation personnalisée peuvent interroger `localhost:11434/api/generate` pour exécuter les tâches IA sans Internet — un modèle d\'automatisation d\'écran d\'accueil véritablement utile et pratique.',
          },
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'Toutes les applications Android du répertoire',
        content: 'Ce tableau liste chaque application Android ayant une fiche PromptQuorum, regroupée par catégorie. Il se remplit depuis le répertoire : les nouvelles fiches apparaissent sans modification manuelle. Cliquez sur un nom pour ouvrir sa fiche.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        content: '**La plupart des erreurs avec les applications IA locales Android proviennent de quatre erreurs évitables.**',
        items: [
          '**Installation de Termux depuis Google Play.** Termux qualifie son build Google Play d\'expérimental, avec des fonctionnalités manquantes et des bugs par rapport au build F-Droid, et recommande F-Droid ou GitHub à la plupart des utilisateurs. Installez Termux depuis F-Droid ou GitHub avant d\'exécuter `pkg install ollama`.',
          '**Ignorer la whitelist d\'optimisation de batterie sur Samsung.** Les téléphones Galaxy terminent, selon de nombreux retours, les processus d\'arrière-plan de façon agressive ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Une longue génération peut être interrompue par la politique de tueur d\'arrière-plan à moins que Termux ou l\'application IA soit explicitement whitelisté.',
          '**Télécharger des modèles trop volumineux pour l\'appareil.** Un modèle 7B Q4_K_M (~4.7 GB) requiert ~6 GB de RAM disponible. Sur un téléphone 12 GB avec surcharge système, c\'est serré. Sur un téléphone 8 GB, cela va OOM-kill l\'application au milieu de la génération. Utilisez Phi-4 Mini (3.8B, ~2.5 GB) sur les appareils de 10–12 GB ; avec 8 GB, c’est juste, prenez donc Qwen3 1.7B (~1.1 GB) dans ce cas et en dessous.',
          '**Supposer que le stockage est accessible dans les Téléchargements.** La plupart des applications IA locales stockent les fichiers de modèle dans un stockage d\'application privé (`/data/user/0/[app-package]/`), que le gestionnaire de fichiers ne peut pas consulter sans root. Si vous téléchargez un GGUF dans le dossier Téléchargements et vous attendez à ce que l\'application le trouve, elle ne le trouvera pas — utilisez la fonction d\'importation in-app ou pointez vers le bon chemin dans les paramètres.',
          '**Exécuter simultanément deux applications d\'inférence.** Chaque application charge le modèle en RAM. Deux modèles 3B sur un téléphone 12 GB laissent ~5 GB pour le système d\'exploitation, ce qui déclenche les tueurs. Si vous utilisez MLC Chat et PocketPal AI, fermez l\'une avant d\'ouvrir l\'autre.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'GitHub MLC Chat et documentation — [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)',
          'GitHub Maid (Mobile Artificial Intelligence) — [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
          'GitHub PocketPal AI — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)',
          'Documentation officielle Ollama — [ollama.com](https://ollama.com)',
          'Documentation officielle Termux — [wiki.termux.com](https://wiki.termux.com)',
          'Documentation technique Snapdragon 8 Elite — Réseau de développeurs Qualcomm',
          'Spécifications APU MediaTek Dimensity 9400 — Page produit MediaTek',
          'Vue d\'ensemble du chipset Google Tensor G4 — Documentation matériel Google',
          'Limites de processus d\'arrière-plan d\'Android et optimisation de batterie — Documentation développeur Android',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Un Pixel 9 Pro peut-il exécuter un modèle 7B ?',
            a: 'Oui, le Pixel 9 Pro a 16 GB RAM — assez de marge pour contenir un modèle 7B Q4_K_M (~4.7 GB de poids de modèle) avec encore de la RAM système disponible. Utilisez PocketPal AI ou Maid avec un GGUF 7B pour ce cas d’usage. Attendez-vous à des réponses plus lentes qu’avec des modèles plus petits ; pour des réponses plus rapides, choisissez Phi-4 Mini (3.8B).',
          },
          {
            q: 'Ces applications utilisent-elles le NPU Snapdragon ?',
            a: 'Cela dépend de l’application. La documentation Android de MLC décrit l’exécution sur le GPU pour MLC Chat, et le README de PocketPal AI mentionne des chemins NPU Qualcomm Hexagon. Les autres fiches de ce guide ne décrivent aucune utilisation du NPU ; consultez donc la documentation de chaque application pour votre puce.',
          },
          {
            q: 'Puis-je exécuter l\'IA locale sur un Samsung Galaxy S22 ?',
            a: 'Oui, sur les variantes 8 GB RAM. Le Galaxy S22 exécute Snapdragon 8 Gen 1 (ou Exynos 2200 dans certaines régions). PocketPal AI et Maid avec Qwen3 1.7B ou SmolLM2 1.7B sont le point de départ raisonnable. Phi-4 Mini (3.8B) est possible mais serré sur 8 GB RAM — fermez d\'abord les autres applications. L’APK de démonstration de MLC est compilé pour le Snapdragon 8 Gen 2 ; MLC Chat n’est donc pas vérifié sur Snapdragon 8 Gen 1.',
          },
          {
            q: 'Ai-je besoin de rooter mon téléphone pour l\'IA locale ?',
            a: 'Non. Les six applications dans ce guide fonctionnent sur les téléphones Android non rootés. Termux requiert d\'activer "Installer à partir de sources inconnues" pour l\'APK F-Droid, mais ce n\'est pas du rootage. Root n\'est pertinent que pour accéder aux répertoires de stockage d\'application privée depuis un gestionnaire de fichiers — non requis pour l\'inférence.',
          },
          {
            q: 'Puis-je utiliser ces applications avec Termux ?',
            a: 'Ollama via Termux est sa propre configuration complète — vous installez Ollama à l\'intérieur de Termux et interagissez via le terminal Termux. Les cinq autres applications (MLC Chat, Maid, Layla, Private AI, PocketPal AI) sont des applications Android autonomes qui n\'interagissent pas avec Termux. Les utilisateurs avancés exécutent les deux : Ollama dans Termux pour l\'accès API et PocketPal AI pour l\'interface de chat soignée.',
          },
          {
            q: 'Comment gérez-vous les limites d\'arrière-plan d\'Android ?',
            a: 'Les limites d\'arrière-plan sont le plus grand problème de fiabilité pour les applications IA locales Android. Ollama via Termux est susceptible aux politiques de tueur d\'arrière-plan de Samsung et OnePlus à moins que Termux ne soit explicitement whitelisté dans les paramètres d\'optimisation de batterie. Sur Pixel, le comportement d\'arrière-plan est en général plus facile à prévoir. Sur Samsung One UI, vous whitelistez manuellement n\'importe quelle application IA dans Maintenance d\'appareil → Batterie → Applications en veille.',
          },
          {
            q: 'Puis-je partager la sortie IA locale avec d\'autres applications ?',
            a: 'Oui, à partir de n\'importe quelle application — copiez la réponse IA et collez-la n\'importe où.',
          },
          {
            q: 'Quelle application gère le mieux le stockage de modèles ?',
            a: 'Selon notre évaluation éditoriale, PocketPal AI est le plus simple pour démarrer : son README décrit la recherche et le téléchargement de modèles GGUF depuis Hugging Face dans l\'application, ou l\'ajout d\'un modèle depuis le stockage local. Maid convient aux utilisateurs qui souhaitent gérer manuellement les fichiers GGUF via le système de fichiers. MLC Chat utilise son propre format de modèle compilé (créé avec MLC LLM), non portable vers d\'autres applications.',
          },
          {
            q: 'Puis-je exécuter plusieurs modèles simultanément ?',
            a: 'Uniquement si votre appareil a assez de RAM pour les deux modèles plus le surcharge Android. Sur un Pixel 9 Pro 16 GB : deux modèles Phi-4 Mini (2.5 GB chacun) laissent environ 10 GB pour Android et les autres applications : cela tient, même si Android peut encore arrêter des applications en arrière-plan. En pratique, fermez une application avant d\'ouvrir l\'autre. Ollama via Termux supporte le changement de modèle avec un processus `ollama serve` unique, chargeant chaque modèle à la fois.',
          },
          {
            q: 'Dois-je considérer la CNIL avec les applications IA locales sur Android ?',
            a: 'Avec l\'inférence locale sur Android, la question CNIL est limitée car les données ne quittent pas l\'appareil. La CNIL s\'applique au traitement des données — les modèles locaux sur votre téléphone Android n\'envoyant rien en dehors de l\'appareil satisfont déjà la recommandation CNIL de traitement local pour les données sensibles professionnelles (données financières, données de santé, données légales). Pas de transmission de données distante, pas d\'accès tiers. Remarque : vous êtes toujours tenu de gérer les permissions (par exemple, si l\'application lit la liste de contacts, vous devez le divulguer à l\'utilisateur). Les applications comme Maid et Private AI avec des permissions minimales réduisent ce risque.',
          },
          {
            q: 'Ces applications fonctionnent-elles aussi sur iPhone ?',
            a: 'En partie. PocketPal AI, MLC Chat et Layla existent aussi sur iOS, mais Maid est réservé à Android, et un serveur d\'API local via Termux (Ollama via Termux) n\'est pas possible sous iOS à cause du sandboxing des applications d\'Apple. Si vous êtes sur iPhone, consultez le guide [Meilleures applications LLM locales pour iPhone](/fr/power-local-llm/best-local-llm-apps-iphone), qui couvre PocketPal AI, Private LLM, Locally AI, MLC Chat et LLM Farm, retiré de l\'App Store.',
          },
          {
            q: 'MLC Chat est-elle l\'application officielle, et comment éviter les faux clones sur le Play Store ?',
            a: 'L’application officielle MLC Chat pour Android vient de l’équipe MLC AI sous forme d’APK, lié dans la documentation Android de MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), avec le code source sur [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). La documentation ne donne aucun lien Google Play : ne supposez donc pas qu’une fiche Play Store portant ce nom ou un nom proche est officielle. L’application n’a reçu aucune mise à jour depuis le 26 septembre 2024. Pour les applications de ce guide présentes sur Google Play, vérifiez que le développeur affiché correspond au projet — le code source de PocketPal AI se trouve sur [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), celui de Maid sur [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
          {
            q: 'Existe-t-il une appli Private LLM pour Android ?',
            a: 'Le site de l’éditeur ne mentionne aucune version Android : [Private LLM](https://privatellm.app) est proposée pour iPhone, iPad et Mac (site lu le 26 décembre 2026), et notre [test de Private LLM](/fr/power-local-llm/private-llm-review) indique les mêmes plateformes. Sur un téléphone Android, utilisez l’une des applications de ce guide, comme PocketPal AI, Maid, Layla ou Private AI (une autre application au nom proche).',
          },
          {
            q: 'Quelles applications Android de ce guide sont open source, et où se trouve le code ?',
            a: 'Ces projets publient leur code source sur GitHub ; la licence est celle affichée dans chaque dépôt au 26 décembre 2026 : [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) (MIT), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) (MIT), [MLC LLM](https://github.com/mlc-ai/mlc-llm), le moteur de MLC Chat (Apache-2.0), [Conduit](https://github.com/cogwheel0/conduit) (GPL-3.0), [Kelivo](https://github.com/Chevey339/kelivo) (AGPL-3.0), [SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT), [Jenny](https://github.com/flagdizero/jenny-android-ai-agent) (AGPL-3.0), [NobodyWho Chat](https://github.com/nobodywho-ooo/NobodyWho-Chat) (EUPL-1.2), [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) (Apache-2.0), [Off Grid](https://github.com/off-grid-ai/OGAM) (MIT) et [SmolChat](https://github.com/shubham0204/SmolChat-Android) (Apache-2.0). Google AI Edge Gallery, Off Grid et SmolChat sont des applications que PromptQuorum n’a pas testées ; voir notre [test de Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) et notre [test d’Off Grid](/fr/power-local-llm/off-grid-ai-review). MLC LLM est toujours développé, mais l’APK Android de MLC Chat n’a reçu aucune mise à jour depuis le 26 septembre 2024.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[IA locale sur Android en 2026 : ce qui est possible, ce qui ne l\'est pas et les applications que nous couvrons](/fr/power-local-llm/local-ai-on-android-guide) — le guide de la plateforme derrière cette liste : carte des capacités, limites de RAM et de puce, et ce qui ne fonctionne pas hors ligne.',
          '[Meilleures applications de dictée hors ligne pour Android](/fr/power-local-llm/best-offline-dictation-apps-for-android) — applications de reconnaissance vocale et de saisie vocale qui fonctionnent hors ligne sur un téléphone.',
          '[Meilleurs assistants personnels IA locaux pour Android](/fr/power-local-llm/best-local-ai-personal-assistants-for-android) — applications d’IA locale pour les tâches et les messages sur un téléphone.',
          '[Meilleures applications locales de discussion avec vos documents pour Android](/fr/power-local-llm/best-local-chat-with-documents-apps-for-android) — applications pour poser des questions sur vos propres fichiers depuis un téléphone.',
          '[Meilleures applications IA locales pour iPhone 2026](/fr/power-local-llm/best-local-llm-apps-iphone) — l\'équivalent iOS : PocketPal AI, Private LLM, Locally AI, MLC Chat et le paysage d\'inférence iPhone.',
          '[Comment exécuter l\'IA sur une tablette : iPad et Android (2026)](/fr/power-local-llm/run-ai-on-tablet-ipad-android) — Connection locale vs. distante pour le plus grand écran avec recommandations spécifiques aux tablettes.',
          '[Modèles IA mobiles : Phi-4 Mini, Gemma, SmolLM](/fr/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — Guide de sélection de modèles pour l\'inférence mobile : quels modèles s\'adaptent aux téléphones 4–16 GB.',
          '[Répertoire logiciel IA local 2026](/fr/directory) — le répertoire d\'applications complet incluant les applications de bureau, les backends serveur et les frontends pour toutes les plateformes.',
          '[Application IA locale la plus simple pour Windows, Mac et Linux](/fr/power-local-llm/easiest-local-ai-app-windows-mac-linux) — l\'équivalent de bureau : philosophie identique pour comparer les applications par facilité d\'utilisation.',
          '[Meilleurs IA locaux 2026](/fr/local-llms/best-local-llms) — Article d\'autorité en matière de modèles : quels modèles open-weight utiliser dans les configurations matérielles.',
          '[Meilleures alternatives open-source à ChatGPT Plus](/fr/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat et Jan : comparaison des fonctionnalités avec ChatGPT Plus.',
          '[Meilleur modèle Qwen pour le coding](/fr/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder sur Android via Termux + Ollama : faisabilité et configuration.',
          '[Sélection rapide d\'apps LLM Android](/fr/prompt-bites/best-local-llm-apps-android) — juste besoin de savoir quelle app installer ? Comparaison rapide.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Meilleures applications LLM locales pour Android : 6 applications privées comparées',
      datePublished: '2026-05-08',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/fr/power-local-llm/best-local-llm-apps-android',
      inLanguage: 'fr',
      image: buildOgImageObject(OG_SLUG, 'fr'),
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
        sameAs: [
          '[www.linkedin.com/in/hanskuepper/](https://www.linkedin.com/in/hanskuepper/)',
          '[x.com/HansKuepperAPPs](https://x.com/HansKuepperAPPs)',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
      },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'AndroidのローカルLLMアプリおすすめ：プライベートな6アプリを比較',
    seoTitle: 'スマホでローカルLLM：Androidアプリ6本の比較',
    intro:
      '**PromptQuorumはこのページのためにこれらのアプリを実行していません。選び方は各アプリのストア掲載情報、README、ドキュメントに基づいています。 ⚠️ MLC の Android ドキュメントによると MLC Chat はスマホの GPU でモデルを実行しますが、Android 用 APK は2024年9月26日以降（2年以上）更新されておらず、メンテナンスされていない可能性があります。利用前に確認してください。当サイトの編集上の見解では、PocketPal AI はほとんどのユーザーにとってバランスの取れたアプリです：すべての GGUF モデルをサポートし、Hugging Face からモデルをダウンロードでき、洗練されたネイティブ UI を備えています。Ollama via Termux はパワーユーザー向けのパス—完全な Ollama エコシステム（すべてのモデル、OpenAI 互換 API、ツール利用）をあなたのフォンで、端末セットアップのコストで実現します。Maid は open-source の厳格な選択肢：F-Droid 経由で配布、ローカルモデルなら完全にオフラインで利用可能、Google Play 依存なし、GGUF 直接インポート。Layla は初心者向けのキュレーションされたモデル選択肢。Private AI はプライバシー重視ユーザー向けで、セットアップはシンプルです。Android ユーザーは iPhone と比較して実用的な利点があります：サイドローディング、Termux、F-Droid からのインストール能力は iOS で単に利用できないツールへのアクセスを可能にします。** このページで紹介するアプリがすべて無料というわけではなく（Laria と Layla のフル版は有料です）、モデルの多くはスマホ上で動くオープンウェイトモデルです。一部のアプリはクラウドサービスにも接続できます。 2026年、6つの Android アプリがローカル言語モデルを端末上で実行し、モデルのダウンロード後はオフラインで使えます：MLC Chat、Maid、Layla、Ollama via Termux、Private AI、PocketPal AI。これらは GPU の利用、モデルライブラリの幅、Android 統合で異なります—最適な選択は、GPU での実行（MLC Chat）、最大のモデル柔軟性（Ollama via Termux）、または洗練されたネイティブ UI（Layla または PocketPal AI）のどちらを優先するかによります。本ガイドは 6 つのアプリを各アプリの資料に基づいて比較し、Snapdragon vs MediaTek vs Tensor G4 のチップセット、Android 断片化の現実、各アプリがストレージとバックグラウンド制限をどう処理するかをカバーしています。MemoryAIは主な比較の後に追加したものです。Laria、Mobile LM Server、On Device LLMは後から追加したものです。Android のその他のリスト：[オフライン音声入力アプリ](/ja/power-local-llm/best-offline-dictation-apps-for-android)、[ローカルAIパーソナルアシスタント](/ja/power-local-llm/best-local-ai-personal-assistants-for-android)、[自分の文書とチャットするアプリ](/ja/power-local-llm/best-local-chat-with-documents-apps-for-android)。最初にどのアプリを入れるかを短く知りたい方は[クイックピック](/ja/prompt-bites/best-local-llm-apps-android)をご覧ください。',
    metaDescription:
      'AndroidでローカルLLMを動かすアプリ6本を各アプリの資料から比較。PocketPal AI、Maid、Layla、Private AI、MLC Chat、Termux上のOllamaを解説。',
    twitterDescription:
      'AndroidのローカルAI：多くの人にはPocketPal AI、GGUFならMaid、上級者向けはTermux上のOllama、GPUで動くMLC Chat（2024年以降アプリ更新なし）。',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Qwen3 1.7B',
      'Qwen3 4B',
      'Llama 3.2 3B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM2 1.7B',
    ],
    current_hardware_mentioned: [
      'Snapdragon 8 Elite (Adreno GPU)',
      'Google Tensor G4',
      'MediaTek Dimensity 9400 APU',
    ],
    audience:
      'クラウド API なし、サブスクリプション なし、デバイス外へのデータ送信なしで、ローカルで AI モデルを実行したい Android ユーザー。初めてアプリをインストールする初心者から、Termux + Ollama パイプラインを構築するパワーユーザーまで対応。',
    readTime: '14分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Android用ローカルLLMアプリ',
    targetKeywords: [
      'best local llm apps android 2026',
      'run local ai android phone',
      'mlc chat android review',
      'ollama android termux',
      'pocketpal ai android',
      'offline ai android no internet',
    ],
    leadAnswerBlock:
      '**ほとんどの Android ユーザーには、当サイトでは PocketPal AI をおすすめします。任意の GGUF モデルを使え、UI が洗練され、Hugging Face からモデルをダウンロードできます。⚠️ GPU で動く選択肢の MLC Chat は、2024年9月26日以降（2年以上）更新がなく、メンテナンスされていない可能性があります。利用前に確認してください。**',
    quickAnswerTop: {
      ja: {
        question: '2026年 Android でローカルAIを実行するのに最適なアプリは？',
        answer:
          'PocketPal AI はほとんどのユーザーに当サイトがおすすめするアプリです：広い GGUF サポート、洗練された UI、Hugging Face からのダウンロード。MLC の Android ドキュメントによると MLC Chat はスマホの GPU でモデルを実行しますが、Android 用 APK は2024年9月26日以降更新されておらず、メンテナンスされていない可能性があります。Ollama via Termux はツール利用を含むすべての Ollama エコシステムと OpenAI 互換 API を提供します。PromptQuorumはこのページのためにこれらのアプリを実行していません。選び方は各アプリのストア掲載情報、README、ドキュメントに基づいています。',
        bullets: [
          'MLC Chat — MLC の Android ドキュメントによるとスマホの GPU で動作。APK のみで、2024年9月26日以降アプリ更新なし（メンテナンスされていない可能性）。',
          'PocketPal AI — 多くのユーザー向けの当サイトの選択：GGUF サポート、洗練された UI、Hugging Face 統合。',
          'Ollama via Termux — パワーユーザー向け：完全な Ollama エコシステム、ツール利用、デバイス上の OpenAI 互換 API。',
          'Maid — open-source の選択肢：F-Droid 配布、Google Play 依存なし、ファイルマネージャーからの GGUF 直接インポート。',
          'Layla — 初心者向け：キュレーションされたモデルダウンロード、シンプルなオンボーディング、端末不要。',
          'Private AI — プライバシー重視ユーザー向け：端末内チャットと簡単なセットアップ。',
          'Android の利点：Termux、F-Droid、サイドローディングは iOS では利用できないツールをアンロック—Ollama via Termux には iPhone 相当物がありません。',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: '重要な事実', anchor: '#quick-facts' },
      { label: '比較表', anchor: '#comparison-table' },
      { label: 'どのアプリを選ぶべき？', anchor: '#which-app' },
      { label: 'チップセット比較：Snapdragon vs MediaTek vs Tensor', anchor: '#chipsets' },
      { label: 'MLC Chat', anchor: '#mlc-chat' },
      { label: 'Maid', anchor: '#maid' },
      { label: 'Layla', anchor: '#layla' },
      { label: 'Ollama via Termux', anchor: '#ollama-termux' },
      { label: 'Private AI', anchor: '#private-ai' },
      { label: 'PocketPal AI', anchor: '#pocketpal-ai' },
      { label: 'MemoryAI:編集できるメモリを備えたオフラインチャット', anchor: '#memoryai' },
      { label: 'Laria:ローカルモデルとクラウドモデルを使える有料アシスタント', anchor: '#laria' },
      { label: 'Mobile LM Server:スマホで動くローカルAPIサーバー', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM:内蔵モデルで使えるシンプルなオフラインチャット', anchor: '#on-device-llm' },
      { label: 'Conduit：Open WebUIと自前エンドポイント向けクライアント', anchor: '#conduit' },
      { label: 'Skales：デスクトップとスマートフォン向けエージェントアプリ', anchor: '#skales' },
      { label: 'Prefy：Android用APKがあるクローズドベータのエージェント作業環境', anchor: '#prefy' },
      { label: 'Zero1LLM：PCとつながるローカルAI', anchor: '#zero1llm' },
      { label: 'Kelivo：自分のAPIキーとエンドポイント向けチャットクライアント', anchor: '#kelivo' },
      { label: 'Synaplan：ホスト型サービスか自前サーバーにつなぐスマホ用クライアント', anchor: '#synaplan' },
      { label: 'SeekerClaw：クラウドのモデルか自前サーバーを使うスマホ上のエージェント', anchor: '#seekerclaw' },
      { label: 'Jenny：GitHub版APKなら自前のモデルサーバーを使えるスマホ上のエージェント', anchor: '#jenny' },
      { label: 'NobodyWho Chat：クラッシュ情報は送信されるオフラインチャット', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models（旧Personal LLM）：無料版に広告があるオフラインチャット', anchor: '#private-ai-models' },
      { label: 'Android の断片化：ストレージ、RAM、バックグラウンド制限', anchor: '#android-fragmentation' },
      { label: 'サイドロードと Termux パス：Android の利点', anchor: '#sideload-paths' },
      { label: 'ディレクトリ内の全Androidアプリ', anchor: '#all-apps' },
      { label: 'よくある間違い', anchor: '#common-mistakes' },
      { label: 'ソース', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連する読み物', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'このスライドデッキは、6つのAndroidローカルLLMアプリの比較、チップセット比較（Snapdragon 8 Elite vs Tensor G4 vs MediaTek Dimensity 9400）、ユースケース別アプリ選択ガイド、Androidバックグラウンド制限の回避策、6つのよくある間違いをカバーしています。PDFをAndroidローカルAIリファレンスカードとしてダウンロードしてください。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MLC の Android ドキュメントによると、MLC Chat はスマホの GPU でモデルを実行します。** アプリ自体は2024年9月26日以降更新がなく、メンテナンスされていない可能性があります。利用前に確認してください。',
          '**当サイトの編集上の見解では、PocketPal AI はほとんどの Android ユーザー向けの選択肢です。** 完全な GGUF エコシステムをサポートし、Hugging Face 統合、洗練されたモバイルネイティブ UI を持ちます。',
          '**Ollama via Termux は、Ollama の全エコシステムと OpenAI 互換のローカル API を Android にもたらします。** ローカル API を持つアプリはこれだけではありません（Mobile LM Server と On Device LLM も掲げています）が、Ollama の全モデルライブラリとツール利用を使える方法です。',
          '**Maid は F-Droid / 脱 Google 選択肢です。** Play Store 依存なし、Google アカウント不要、ファイルマネージャーから GGUF 直接インポート。Google サービスを避ける Android ユーザーに向いています。',
          '**MemoryAIは、文書、編集できるメモリ、またはお子さまがスマホを使う場合の選択肢です。** 無料でオフライン動作し、PIN付きキッズモードとGGUF取り込みを備えます。Google Playには1.0.94が掲載されています。',
          '**Lariaは、ローカルモデルとクラウドエンドポイントを1つのアプリで使いたい人向けの有料の選択肢です。** 米国ストアでは3.99ドル(2026年12月26日時点)です。開発者のページには露骨なサンプルが掲載されています。',
          '**Mobile LM Serverは、スマホでOpenAIやOllama風のAPIを使いたい人向けの選択肢です。** インストールは無料ですが、広告とアプリ内課金があり、プライバシーポリシーとデータセーフティの記載は位置情報について食い違っています。',
          '**On Device LLMは、7つの内蔵モデルで使えるシンプルな無料のオフラインチャットです。** バージョン1.0で1,000回以上のインストール、2026年9月11日以降更新がなく、公開ソースのリポジトリも見つかっていません。',
          '**Android バックグラウンド制限は最大の使いやすさの問題です。** Android はほとんどの OEM ROM（特に Samsung、OnePlus、Xiaomi）上でバックグラウンドプロセスを積極的に終了すると広く報告されています。アクティブな推論を行うアプリは最近のアプリトレイにロックするか、バッテリー最適化設定で構成する必要があります。',
          '**モデルストレージは 2 番目に大きい Android の問題です。** 各 GGUF モデルは 1–8 GB です。Android の内部ストレージパーティション間の分割は、モデルをアプリのプライベートディレクトリまたは特別に構成された場所に保存する必要があります—ほとんどのアプリの「ダウンロード」ではありません。',
          '**Android 利点は実です：Termux とサイドローディングは iOS 相当物のないツールをアンロック。** Ollama via Termux は iPhone では不可能です。F-Droid アプリと ADB サイドローディングは Google Play が実行しないアプリへの Android ユーザーアクセスを提供します。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '重要な事実',
        items: [
          '**12 GB Android 向けのおすすめモデル：** Phi-4 Mini（3.8B、Q4_K_M で ~2.5 GB）。',
          '**8 GB Android 向けのおすすめモデル：** Qwen3 1.7B または SmolLM2 1.7B；非常に制約されたデバイス向け Gemma 3 1B。',
          '**3B モデル向け最小 RAM：** 6 GB デバイス RAM。以下は 1.7B モデルに固執してください。',
          '**Play Store vs. F-Droid：** Layla、PocketPal AI、Private AI は Google Play。MLC Chat は MLC の Android ドキュメントから APK をダウンロードします。Maid は Google Play、GitHub、F-Droid にあります。Ollama via Termux は F-Droid または GitHub の Termux との組み合わせが最適です。',
          '**インストールするアプリだけすぐ知りたい方へ。** [Android LLM アプリのクイックおすすめ](/ja/prompt-bites/best-local-llm-apps-android)で MLC Chat、Pocketpal、Termux + Ollama を簡潔に紹介しています。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '比較表',
        content:
          '**この比較は各アプリのストア掲載情報、README、ドキュメントに基づいています。PromptQuorumはアプリを実行しておらず、速度も測定していません。** MLC の Android ドキュメントでは MLC Chat は GPU で実行すると説明されています。PocketPal AI の README には CPU、GPU（Android では Qualcomm Adreno 上の OpenCL）、NPU（Qualcomm Hexagon）の各パスが記載されています。',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MLC の Android ドキュメントによると MLC Chat はスマホの GPU で動作しますが、Android 用 APK は2024年9月26日以降更新されていません。',
          },
        ],
        columns: ['アプリ', 'インストール元', '最適用途'],
        rows: [
          {
            'アプリ': '[MLC Chat](https://llm.mlc.ai)',
            'インストール元': 'APK',
            '最適用途': 'GPU で動くチャット（手動で入れる APK）',
          },
          {
            'アプリ': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'インストール元': 'Google Play、GitHub、F-Droid',
            '最適用途': 'open-source / F-Droid ユーザー、完全 GGUF アクセス',
          },
          {
            'アプリ': '[Layla](https://www.layla-network.ai)',
            'インストール元': 'Google Play',
            '最適用途': '初心者、キュレーション済みモデルダウンロード',
          },
          {
            'アプリ': '[Ollama via Termux](https://ollama.com)',
            'インストール元': 'Termux（F-Droid、GitHub）',
            '最適用途': 'パワーユーザー、API アクセス、ツール利用',
          },
          {
            'アプリ': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'インストール元': 'Google Play',
            '最適用途': 'プライバシー重視ユーザー',
          },
          {
            'アプリ': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'インストール元': 'Google Play',
            '最適用途': 'ほとんどのユーザー—洗練された UI + 完全 GGUF エコシステム',
          },
          {
            'アプリ': '[MemoryAI](/ja/power-local-llm/memoryai-review)',
            'インストール元': 'Google Play',
            '最適用途': '文書、編集できるメモリ、キッズモード',
          },
          {
            'アプリ': '[Laria](/ja/power-local-llm/laria-review)',
            'インストール元': 'Google Play',
            '最適用途': 'ローカルモデルとクラウドエンドポイント(有料アプリ)',
          },
          {
            'アプリ': '[Mobile LM Server](/ja/power-local-llm/chaterminal-review)',
            'インストール元': 'Google Play',
            '最適用途': '端末上のローカルAPIサーバー(広告・アプリ内課金あり)',
          },
          {
            'アプリ': '[On Device LLM](/ja/power-local-llm/on-device-llm-review)',
            'インストール元': 'Google Play',
            '最適用途': 'シンプルなオフラインチャット(2026年9月11日以降更新なし)',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'どのアプリを選ぶべき？',
        content:
          '**正しいアプリはあなたのデバイスチップセットとシンプルさよりカスタマイズをどのくらい価値付けるかに依ります。** Android ユーザーは洗練されたネイティブ体験を望む人（PocketPal AI、Layla）と最大制御を望む人（Ollama via Termux、Maid）で鋭く分割します。iPhone と異なり、Android は両方を許可します。',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'スマホの GPU での実行を望み、2024年9月以降更新のないAPKを手動で入れることを受け入れるなら MLC Chat を選ぶ。幅広い GGUF モデルのサポートと洗練された UI を備えたバランス型のアプリを望むなら PocketPal AI を選ぶ。フォン上で完全なローカル AI API を望み、端末に慣れているなら Ollama via Termux を選ぶ。Google 依存性なし完全に open-source、F-Droid 配布オプションを望むなら Maid を選ぶ。ローカル AI に新しく、キュレーション済みモデルダウンロードを望むなら Layla を選ぶ。データプライバシーと最小限の権限があなたの主要な懸念なら Private AI を選ぶ。',
          },
        ],
        items: [
          '**Snapdragon フォン：** MLC の Android ドキュメントによると、デモ APK は Samsung S23（Snapdragon 8 Gen 2）向けにビルドされています。2024年9月以降更新のないAPKを手動で入れることを受け入れる場合にのみ MLC Chat から始め、そうでなければ PocketPal AI から始めてください。MLC Chat ライブラリにないモデルが必要なら、2 番目のアプリとして PocketPal AI を追加してください。完全な GGUF エコシステムをカバーします。',
          '**任意の Android、カスタマイズ優先：** Ollama via Termux + ローカルの Ollama サーバーに接続するチャットフロントエンドは高機能なセットアップです。~30 分の端末作業を要求しますが、OpenAI 互換 API、ツール利用、完全 Ollama モデルライブラリアクセス提供。',
          '**脱 Google / プライバシーフォン：** F-Droid から Maid。Play Services 依存なし。',
          '**文書、編集できるメモリ、またはお子さまがスマホを使う場合:** MemoryAI。無料でオフライン動作し、PIN付きキッズモードを備えます。ストアの記載ではRAM 4GB以上です。',
          '**ローカルモデルとクラウドエンドポイントを1つの有料アプリで:** Laria。先にコンテンツと年齢区分の注意をお読みください。',
          '**スマホ上のOpenAI・Ollama風ローカルAPI:** Mobile LM Server。広告とアプリ内課金があります。',
          '**内蔵モデルで使えるシンプルな無料のオフラインチャット:** On Device LLM。バージョン1.0のアプリで、2026年9月11日以降更新されておらず、メンテナンスが終了している可能性があります。',
          '**8 GB RAM フォン：** PocketPal AI または Maid で Qwen3 1.7B または SmolLM2 1.7B。',
          '**Samsung Galaxy（任意のモデル）：** Samsung の積極的なバックグラウンド キルに注意。AI アプリを最近のアプリトレイに固定し、デバイスケア → バッテリー → スリープアプリに追加してしてを回避。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Snapdragon フォンを持ち、主に短時間セッションのためにオフラインチャットを望むなら、MLC Chat と PocketPal AI（MLC ライブラリで利用できないモデル付きより長期作業）の両方を実行。別々のアプリなので、両方をインストールできます。',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'チップセット比較：Snapdragon vs. MediaTek vs. Tensor',
        content:
          '**スマホのチップセットによって、アプリが使える GPU と NPU のパスが決まります。** Snapdragon、MediaTek Dimensity、Google Tensor は GPU と AI エンジン用のソフトウェアが異なるため、アプリの README やストア掲載情報で名前が挙がっているチップを確認してください。PromptQuorumはこのページのためにチップセットを測定していません。',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MLC の Android ドキュメントによると、デモ APK は Samsung S23（Snapdragon 8 Gen 2）向けにビルドされており、モバイル GPU を搭載した実際のスマホが必要です。',
          },
        ],
        columns: ['チップセット', '見つかる場所'],
        rows: [
          {
            'チップセット': 'Snapdragon 8 Elite',
            '見つかる場所': 'Galaxy S25 シリーズ、OnePlus 13、Xiaomi 15 Pro',
          },
          {
            'チップセット': 'Google Tensor G4',
            '見つかる場所': 'Pixel 9 シリーズ',
          },
          {
            'チップセット': 'MediaTek Dimensity 9400',
            '見つかる場所': 'Oppo Find X8 Pro、Vivo X200 Pro',
          },
          {
            'チップセット': 'Snapdragon 8 Gen 3',
            '見つかる場所': 'Galaxy S24 Ultra、OnePlus 12',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ 警告：MLC Chatアプリは2024年9月26日以降（2年以上前）更新がなく、メンテナンスされていない可能性があります。利用前にご確認ください。MLCのドキュメントはGoogle Playではなく、APKのみを提供しています。** **MLC Chat（Machine Learning Compilation Chat）は、MLC LLM プロジェクトの Android アプリです。** MLC AI チームにより開発、MLC LLM フレームワークを使用してモデルをコンパイル—スマートフォンの GPU で実行します。Android ドキュメントに NPU 利用の記載はありません。',
        items: [
          '**モデルライブラリ：** キュレーション済み—MLC Chat はモバイル向けに最適化された事前編集モデルセットでシップされます。カスタムモデルインポートは可能ですが MLC コンパイルツールチェーンが必要—単純なワンクリックプロセスではありません。',
          '**GPU の利用：** MLC の Android ドキュメントによるとモバイル GPU で実行します。NPU パスの記載はありません。',
          '**インストールパス：** Google Play ではなく、MLC の Android ドキュメント（[llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)）からの APK。デモ APK は 2024年9月のもので、ドキュメントによると Snapdragon 8 Gen 2 搭載の Samsung S23 向けにビルドされています。ソースコード [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)。 MLC の[バイナリリリース用リポジトリ](https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024)にある最新の Android APK は2024年9月26日の公開です。ソースコードのリポジトリは今もコミットが続いています（最新は2026年12月12日）が、それより新しい Android APK は公開されていません。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'MLC Chat のモデルは MLC 独自形式に変換されてアプリに組み込まれます。ライブラリにないモデル（例：ファインチューニングした Mistral Small やドメイン特化モデル）については、MLC の Android ドキュメントがモデルの変換と独自アプリのビルド方法を説明しています。PocketPal AI と Maid は GGUF ファイルを直接読み込めます。',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid は完全に open-source の Android ローカル LLM アプリです—React Native で構築され、llama.cpp を推論バックエンドとして使用し、GitHub または F-Droid から Google Play なしでインストールできます。** ファイルマネージャーから GGUF を直接インポートできます。',
        items: [
          '**モデルライブラリ：** README によると、任意の GGUF モデルファイルをローカルストレージから読み込めます。',
          '**UI 品質：** システムプロンプトエディター、温度コントロール、基本的なチャット履歴管理は存在。',
          '**オフライン信頼性：** OEM ROM（Samsung、OnePlus）からのバックグラウンド制限はまだ適用。',
          '**ストレージ：** README によると、GGUF ファイルをローカルストレージから読み込みます。',
          '**インストールパス：** Google Play（掲載情報の更新日は2026年9月2日）、GitHub リリース（バージョン 3.0.0、2026年3月10日）、F-Droid（掲載されているのは2025年4月の古いバージョン 2.0.4 のままです）。ソースコード [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)。最後のコミットは2026年10月29日です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'GrapheneOS または脱 Google Android ビルド上にいるなら、Maid は Google Play Services に依存しません。GitHub リリースページから現行の APK をダウンロードして ADB でサイドロードするか、F-Droid クライアントを使います（掲載されているのは古いバージョン 2.0.4 のままです）。',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla は初心者向けの Android ローカル LLM アプリです。セットアップ時に用途（Basic、Assistant、Friend、Roleplay、Image generation、Cloud、Expert）を選ぶと、ダウンロードページによれば Layla がそれに合わせて自動設定します。**',
        items: [
          '**モデルライブラリ：** Layla はセットアップ時にモデルを提案します。公式サイトには、自分の GGUF ファイルの読み込みと、GGUF、LiteRT-LM、ExecuTorch のモデルを量子化とサンプラーを制御して実行できることが説明されています。',
          '**ストレージ：** Layla はモデルストレージを内部管理。',
          '**インストールパス：** Google Play Store（買い切り、サブスクリプションではありません）。開発元の[ダウンロードページ](https://www.layla-network.ai/download)では、機能が制限された無料の直接 APK も提供されています。',
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux は、Android で完全な OpenAI 互換ローカル API を使う方法の一つです。ツール利用や関数呼び出し、ローカルで動くモデルへの他アプリの接続にも対応します。** セットアップは 20〜30 分でターミナル操作への慣れが必要ですが、Mac や Linux と同じ Ollama エコシステムをスマートフォンで使えます。Mobile LM Server や On Device LLM など、ここで紹介する他のアプリも、より簡単な設定でローカル API を提供しています。',
        numberedItems: [
          'Termux は Google Play ではなく F-Droid または GitHub からインストールします。Termux は Google Play 版を実験的なビルドとしており、F-Droid 版に比べて機能が足りず不具合もあるとしています。',
          'Termux 内：`pkg update && pkg install curl`',
          'Ollama をインストール：`pkg install ollama`。Termux リポジトリの Ollama パッケージがインストールされる。',
          'モデルをプル：`ollama pull qwen3:1.7b` または `ollama pull phi4-mini`。',
          'サーバーを開始：`ollama serve`（これを Termux セッション内で実行し続けるまたはバックグラウンドウィジェット使用）。',
          'Termux 経由で相互作用：`ollama run phi4-mini`—またはローカルホスト:11434 で OpenAI 互換エンドポイントをサポート任意のアプリを接続。',
        ],
        items: [
          '**モデルライブラリ：** Ollama のモデルライブラリ全体は `ollama pull [モデル名]` 経由で利用可能。',
          '**GPU の利用：** Termux の `ollama` パッケージは Vulkan バックエンド付きでビルドされています（[ビルドスクリプト](https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh)）。スマホの GPU が使われるかどうかはチップとドライバーによるため、PromptQuorumでは検証していません。',
          '**ツール利用と機能呼び出し：** サポート—Ollama の API 経由で、Ollama のドキュメントによります。localhost:11434 にツール利用可能フロントエンドを接続。',
          '**バックグラウンド信頼性：** Samsung と OnePlus 上でバッテリー最適化ホワイトリストなしで問題。`ollama serve` 用 Termux:Widget ショートカットを作成、Termux を最近のアプリトレイに固定。Samsung One UI は Termux の「スリープアプリ」明示的に無効化が必要。',
          '**インストールパス：** F-Droid から Termux、その後 `pkg install ollama`。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'フォン上の Ollama via Termux は、専用 GPU を持つデスクトップ上の Ollama よりおそらく遅くなります。スマホはメモリと計算能力がはるかに少ないためです。便利さ（オフラインのポケット API、デスクから離れた迅速クエリ）のために使用し、パフォーマンスのためではありません。モバイルで大型モデルの品質を求める場合は、Open WebUI 経由で Chrome からホームマシン上の Ollama にリモート接続するほうがより良い選択肢です。',
          },
          {
            type: 'tip',
            text: 'Termux:Widget アドオンをインストール、`ollama serve` を実行するワンタップショートカットを作成。これによって Termux を開くことなく Android ホーム画面ウィジェットから Ollama サーバーを開始することが可能。一度サーブされると、`localhost:11434` への使用に構成任意のアプリ自動的に接続。',
          },
        ],
      },
      privateAI: {
        id: 'private-ai',
        title: 'Private AI',
        content:
          '**Private AI は、端末内推論と簡単なセットアップを求めるプライバシー重視ユーザー向けの Android ローカル LLM アプリです。** ネットワーク挙動に関する独立した監査はここでは示していないため、機密テキストを扱う前に Google Play のデータ セーフティ欄と権限一覧を確認してください。',
        items: [
          '**モデルライブラリ：** キュレーションされたモデル群。',
          '**オフライン利用：** モデルのダウンロード後はオフラインで使う設計です。お使いの端末の機内モードで確認してください。',
          '**権限：** インストール前に Google Play の権限一覧を確認してください。更新で変わることがあります。',
          '**インストールパス：** Google Play Store。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '法的文書の下書き、医療メモ、社外秘の業務内容などを扱う場合は、まず Private AI のデータ セーフティ欄と権限一覧を確認し、所属組織のルールに従ってください。一般的な用途では、当サイトの編集上の見解では PocketPal AI のほうが適しています。',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**当サイトの編集上の見解では、PocketPal AI は 2026 年のほとんどの Android ユーザー向けの選択肢です。** 完全 GGUF モデルエコシステム（Hugging Face からの任意モデル）、GPU 加速、そして洗練されたネイティブモバイル UI を兼ね備えています。',
        items: [
          '**モデルライブラリ：** 完全 GGUF エコシステム—アプリ内から直接 Hugging Face をブラウズ・ダウンロード、またはローカル GGUF ファイルをインポート。これは Maid と同じ幅をカバー、キュレーション済み発見インターフェース追加。',
          '**GPU と NPU の利用：** README には CPU、GPU（Android では Qualcomm Adreno 上の OpenCL）、NPU（Qualcomm Hexagon）の各パスがフォールバック付きで記載されています。どのパスが使われるかはスマホとモデルによります。',
          '**UI 品質：** ジェスチャーナビゲーション、会話管理、システムプロンプトエディター、モデルベンチマーク、モデル別設定パネル。React Native + llama.rn で構築。',
          '**ストレージ：** README によると、モデルはアプリ内でダウンロードするか、ローカルストレージから追加します。',
          '**インストールパス：** Google Play Store。ソースコード [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'PocketPal AI のアプリ内モデルベンチマークツール（短いプロンプト実行、tokens/sec 測定）は特定フォン上でモデルサイズ比較向けに有用。Phi-4 Mini、Qwen3 1.7B、Qwen3 4B で実行して、日々使用向けモデルをコミットする前にあなたのデバイスの実用速度上限を見つける。',
          },
        ],
      },
      memoryAI: {
        id: 'memoryai',
        title: 'MemoryAI:編集できるメモリを備えたオフラインチャット',
        content:
          '**MemoryAIは、Android向けの無料オフラインチャットアプリで、文書Q&A、端末内で編集できるメモリ、PIN付きのキッズモードを備えています。**',
        items: [
          '**モデルライブラリ:** モデルはアプリ内でダウンロードし(各0.3〜4GB)、独自のGGUFファイルをHugging Faceから取り込めます。推論エンジンはllama.cppとGoogleのLiteRTの2種類です。',
          '**機能:** 文書Q&A、開いて編集・削除できるエージェントメモリ、ハンズフリー音声(開発者のマニュアルによるとAndroidの音声入力はオンラインで動作する場合があります)と読み上げ、ビジョンモデルによる画像理解、保護者用PINでロックされるキッズモード。',
          '**要件と価格:** Android 9以降、RAM 4GB以上。無料で、広告、サブスクリプション、アプリ内課金はありません。',
          '**プライバシーとライセンス:** 開発者によれば、モデルのダウンロード後、チャット、文書、メモリは端末内にとどまります。アプリは利用イベントとクラッシュレポートを送信し(開発者によればチャット内容は含まれません)。',
          '**入手方法:** Google Playストア(5,000回以上ダウンロード)。初回リリースは2026年3月30日で、新しいアプリです。Google Playには1.0.94(2026年12月24日更新)が掲載されています。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はストアの掲載情報、プライバシーポリシー、そして当サイトの記事を確認した開発者の情報に基づいています。PromptQuorumはMemoryAIをスマホでテストしていません。詳しくは[MemoryAIレビュー](/ja/power-local-llm/memoryai-review)をご覧ください。',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria:ローカルモデルとクラウドモデルを使える有料アシスタント',
        content:
          '**Lariaは、ダウンロードできるローカルモデルと任意のクラウドエンドポイントを組み合わせる有料のAndroidアシスタントです。**',
        items: [
          '**モデルとエンドポイント:** ローカルモデルをダウンロードして使います(開発者によればGemma、Granite、Qwen、Phi、SmolLM、Mistralなど。LiteRT、ONNX、GGUF形式)。OpenAI、Anthropic、Gemini、OpenRouter、Ollama、LM Studioなどのクラウド/サーバーのエンドポイントにも接続できるため、すべてが端末内にとどまるわけではありません。',
          '**機能:** 画像入力と音声に対応したチャット。開発者のページにあるモデルのスコアは、当サイトではなく開発者自身のベンチマークによるものです。',
          '**価格と更新:** 有料(2026年12月26日時点で米国のPlayストアで3.99ドル。価格は地域や為替で異なります。他の国ではその国の価格)。最終更新は2026年12月24日、1,000回以上ダウンロード。バージョン番号は公開されていません。',
          '**プライバシーとコンテンツ:** 開発者のプライバシー通知では、ローカルモデル使用時は何も収集しないとされていますが、Playのデータセーフティには位置情報が共有される可能性があるとも記載されています。開発者のモデルページのサンプル返信にはコンパニオン風の性的に露骨な文面が含まれ、Playの年齢区分はTeenです。',
          '**入手方法:** Google Playストア。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はPlayの掲載情報と開発者のページに基づいています。PromptQuorumはLariaをスマホでテストしていません。詳しくは[Lariaレビュー](/ja/power-local-llm/laria-review)をご覧ください。',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server:スマホで動くローカルAPIサーバー',
        content:
          '**Mobile LM Server(Playでの名称は「Mobile LM Server: LM Studio AI」)は、端末上でモデルを動かし、OpenAI・Ollama互換のAPIサーバーを提供します。**',
        items: [
          '**エンジンとAPI:** 掲載情報によれば、LiteRT-LMとllama.cpp(GGUF)のエンジン、OpenAI・Ollama互換のAPIサーバー、クラウドへの任意のハイブリッドルーティングを備えます。',
          '**費用と広告:** インストールは無料ですが、Playでは「広告を含む」「アプリ内課金」と表示されており、課金で何が解放されるかは記載がありません。',
          '**更新と利用状況:** バージョン1.2.2、2026年12月25日更新、Android 8.0以降、1,000回以上ダウンロード、評価は54件で3.5。',
          '**プライバシーとライセンス:** プライバシーポリシーではプロンプトと返信はアップロードされないとされていますが、起動・モデルのイベント、クラッシュログ、広告配信のためのおおよその位置情報が挙げられています。データセーフティは「データは収集されません」としつつ、位置情報が共有される可能性も記載しています。開発者のページにはソースコードのリポジトリへのリンクもライセンスの記載もありません。「Chaterminal」は開発者名にすぎず、同名のGitHubのターミナルツールとは無関係です。',
          '**入手方法:** Google Playストア。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はPlayの掲載情報と開発者のプライバシーポリシーに基づいています。PromptQuorumはMobile LM Serverをスマホでテストしていません。詳しくは[Mobile LM Serverレビュー](/ja/power-local-llm/chaterminal-review)をご覧ください。',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM:内蔵モデルで使えるシンプルなオフラインチャット',
        content:
          '**On Device LLM(Playでの名称は「Local LLM」、開発元はFeather AI)は、7つの内蔵モデルと任意のローカルAPIを備えた無料のAndroidチャットアプリです。**',
        items: [
          '**モデル:** 内蔵モデルが7つあり、GGUFのリンクを貼り付けることもできます。ダウンロードは既定でHugging Faceから行われます。推論エンジンは明記されていません。',
          '**ローカルAPI:** ポート11434のOpenAI互換APIを任意で使えます。既定ではオフで、認証はありません。',
          '**価格と更新:** インストールは無料で、説明によれば広告なし。バージョン1.0、2026年9月11日更新(2026年12月26日の106日前で、メンテナンスが終了している可能性があります)、Android 7.0以降(64ビット)、1,000回以上インストール。',
          '**プライバシーとライセンス:** Playのデータセーフティは「データは収集されません」ですが、プライバシーポリシーではFirebase Analyticsが匿名のイベントを記録するとされ、連絡先のアドレスはプレースホルダー(SUPPORT@EXAMPLE.COM)です。公開ソースのリポジトリは見つかっていません。',
          '**入手方法:** Google Playストア。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はPlayの掲載情報と開発者のページに基づいています。PromptQuorumはOn Device LLMをスマホでテストしていません。詳しくは[On Device LLMレビュー](/ja/power-local-llm/on-device-llm-review)をご覧ください。',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit：Open WebUIと自前エンドポイント向けクライアント',
        content:
          '**Conduitは、自分のOpen WebUIサーバー向けのAndroid・iPhoneクライアントで、OpenAI互換エンドポイント、Ollama、OpenRouter、Hermesエージェントにも直接接続できます。**',
        items: [
          '**接続先：**Open WebUI、LibreChat（ベータ）、OpenAI互換エンドポイントへの直接接続、Ollama、OpenRouter、Hermesエージェント。スマートフォン上で動くのは、iPhoneのAppleオンデバイスモデル（iOS 26）だけです。',
          '**機能：**ストリーミングチャット、ファイルと画像の添付、音声入力と音声通話モード、ホーム画面ウィジェット、共有シート。',
          '**動作要件と価格：**公式サイトによればAndroid 7.0以降。Google Playではインストールボタンがあり価格表示はなく、GitHubのリリースに無料のAPKが添付されています。',
          '**プライバシーとライセンス：**プライバシーポリシーは、開発者のバックエンドがコンテンツを受け取ることはないとしており、任意のプッシュリレーは暗号化済みの通知だけを中継します。ソースコードはGPL-3.0です。',
          '**入手経路：**Google Play、またはGitHubリリースのAPK。バージョン4.3.5は2026年12月21日に公開され、Playの掲載では5万回以上のダウンロードと表示されています。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の内容は、Google Playの掲載情報、開発者の公式サイト、プライバシーポリシー、GitHubリポジトリに基づきます。PromptQuorumはConduitをスマホでテストしていません。詳細：[Conduitレビュー](/ja/power-local-llm/conduit-review)。',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales：デスクトップとスマートフォン向けエージェントアプリ',
        content:
          '**Skalesは、Windows、Mac、Linux、Android、iPhone向けのプロプライエタリなAIエージェントアプリで、モバイルアプリはGoogle Playで入手できます。**',
        items: [
          '**機能：**開発元の説明では、選んだモデルを使い、ツールとメモリで複数ステップのタスクを計画・実行するエージェントです。スマートフォンアプリは単独で動くか、QRコードでエンドツーエンド暗号化リレー経由でデスクトップとペアリングでき、モバイルページによれば端末上でモデルを動かすこともできます。これらは確認していません。',
          '**モデル：**Skalesアプリ全体について、開発元は無料の試用モデル、自分のプロバイダーキー、Skales Local、Ollama、LM Studioを挙げています。スマートフォンアプリがどれに対応するかは確認していません。',
          '**動作要件と価格：**開発元によるとAndroid 10以降。Skalesは個人利用、教育、2人までの事業者なら無料です。Google Playの掲載ページ（2026年12月26日に確認）では、モバイルアプリは無料でインストールでき、ダウンロードは1,000回以上と表示されています。',
          '**プライバシーとライセンス：**プライバシー通知は、Skalesをクラウドサービスではなくインストール型のプログラムと説明し、APIキーはAndroidとiOSではOSの安全なストレージに保管されるとしています。ライセンスはプロプライエタリでソースコードは公開されていないため、これらの記述を独立して検証することはできません。',
          '**入手経路：**Google Play。モバイルアプリは2026年11月24日にGoogle Playで最後に更新されました（モバイル版2.9.70）。デスクトップ版12.9.70は2026年11月24日に公開されています。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の内容は、開発者の公式サイト、プライバシー通知、ライセンス、GitHubリポジトリに基づきます。PromptQuorumはSkalesをスマホでテストしていません。詳細：[Skalesレビュー](/ja/power-local-llm/skales-review)。',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy：Android用APKがあるクローズドベータのエージェント作業環境',
        content:
          '**Prefyは、Mac・Windows・Linux向けアプリに加え、Android版は署名済みAPKまたはChromeのWebアプリとして提供される、マルチモデル対応のエージェント作業環境です。**',
        items: [
          '**できること：**開発元の説明では、エージェントが編集可能な1つのメモリ、40以上のコネクタ、送信・予約・支払いの前の承認ステップを共有し、デスクトップアプリやTelegramボットと同期します。いずれも検証していません。',
          '**モデル：**スマートフォンアプリは作業環境のクライアントです。開発元はプロバイダーとしてClaude、Codex、Gemini、Grok、Cursor（Grok Buildに改称）、ローカルのOllamaを挙げ、Ollamaはデスクトップ版とLinux版の構成で説明しているため、スマートフォン上でモデルを動かせるかは記載がありません。',
          '**動作要件と価格：**開発元によるとAndroid 11以降（パッケージ名com.prefy.app）。Prefyは100メッセージ付きのクローズドベータで、正式な料金はベータ終了後に公開されます。',
          '**プライバシーとライセンス：**プライバシーポリシーはエストニアのDear Innovations OÜを挙げ、プロンプトは選んだAIプロバイダーに送られると述べています。アプリの公開ソースコードは見つかりませんでした（GitHubのMITリポジトリは参考資料です）、ローカルモデル向けのプロンプトがPrefyのサーバーを経由するかは明記されていません。',
          '**入手方法：**[prefy.com/download/android](https://prefy.com/download/android)の署名済みAPK、または[cloud.prefy.com](https://cloud.prefy.com)のWebアプリ。ダウンロードページにGoogle Playのページへのリンクはありません。更新履歴の最新エントリは2026年12月13日付です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の内容は、開発元の公式サイト、プライバシーポリシー、更新履歴に基づきます。PromptQuorumはPrefyをスマホでテストしていません。詳細：[Prefyレビュー](/ja/power-local-llm/prefy-review)。',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM：PCとつながるローカルAI',
        content: '**Zero1LLMはプロプライエタリのローカルAIアプリで、Windows・Mac・Linux版に加え、Android版がGoogle Playで公開されています。**',
        items: [
          '**できること：** Playの掲載情報によると、対応モデルをスマートフォンで実行するほか、MacやPCのZero1LLMに接続したりクラウド提供元を使ったりでき、出典付きWeb検索とファイル添付に対応します。',
          '**料金：** 開発元はモバイルアプリを含む無料プランを案内しており、有料プランは月15ドルからです。',
          '**プライバシー：** ポリシーによると、ローカルのチャットは端末内に残ります。スマートフォンとPC間で中継されるメッセージは開発元のサーバーを通り、配信後（遅くとも3時間後）に削除されます。',
          '**導入方法：** Google Play。掲載情報には2026年12月23日の更新があります。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記はPlayの掲載情報と開発元のサイト、プライバシーポリシーに基づきます。PromptQuorumはZero1LLMをスマホでテストしていません。詳細：[Zero1LLMレビュー](/ja/power-local-llm/zero1llm-review)。',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo：自分のAPIキーとエンドポイント向けチャットクライアント',
        content:
          '**Kelivoは、Android・iPhone・デスクトップ向けのチャットクライアントで、スマートフォン上でモデルを実行するのではなく、自分のAPIキーやOpenAI互換エンドポイントに接続します。**',
        items: [
          '**接続先：**自分のAPIキー、ChatGPT・Grok・Kimi Codeアカウントでのサインイン、セルフホストのモデルを含むOpenAI互換エンドポイント。Kelivo自身はモデルを実行しません。',
          '**機能：**Web検索、MCPサーバー、スキル、長期メモリ、画像とドキュメントの入力、音声入出力に対応したチャット。スマートフォン上のLinuxサンドボックスで、モデルがファイルを編集できるワークスペースもあります。',
          '**動作要件と価格：**READMEによればAndroid 7.0以降。無料で、APKはGitHubのリリースから入手します。PromptQuorumは2026年12月26日時点でGoogle Playの掲載を見つけられませんでした。',
          '**プライバシーとライセンス：**プライバシーポリシーは、開発者は個人データを収集せず分析用SDKも使わないと述べており、プロンプトは設定したプロバイダーに送られます。確認したポリシーの本文は複数の機能より古いものです。ソースコードはAGPL-3.0。',
          '**入手経路：**GitHubリリースのAPK（arm64-v8a、armeabi-v7a、x86_64）。バージョン1.3.10は2026年12月14日に公開されました。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の内容は、README、GitHubのリリース、プライバシーポリシーに基づきます。PromptQuorumはKelivoをスマートフォンでテストしていません。 詳細： [Kelivoレビュー](/ja/power-local-llm/kelivo-review)。',
          },
        ],
      },
      synaplan: {
        id: 'synaplan',
        title: 'Synaplan：ホスト型サービスか自前サーバーにつなぐスマホ用クライアント',
        content:
          '**SynaplanのAndroidアプリは、Synaplanサーバーに接続するクライアントです。[初期設定の接続先は開発元がホストするサービス](https://docs.synaplan.com/mobile-apps)（metadist data management GmbH）で、自分でホストするサーバーに切り替えることもできます。**',
        items: [
          '**テキストの送信先：**初期設定では、チャットとアップロードしたファイルは開発元のホスト型サービスに送られます。接続先は自分のサーバーに変更できます。その場合、テキストがサーバーの外に出るかどうかは、そこで設定したモデル（Ollamaのローカルモデルかクラウド事業者）によります。どちらのストアの説明にも、スマホ上で動くモデルの記載はありません。',
          '**ストアに記載の機能：**出典付きで自分のファイルに質問、ナレッジフォルダ、音声入力、リアルタイムの音声会話、画像生成。',
          '**動作条件と料金：**インストールは無料で、任意のサブスクリプションはGoogle Play経由の課金です。',
          '**プライバシーとライセンス：**開発元がGoogle Playのデータセーフティに記入した内容では、アプリは個人情報を含むデータを収集する場合があり、個人情報やメッセージを第三者と共有する場合があります。通信中のデータは暗号化され、削除も依頼できます。[サーバー側のプラットフォーム](https://github.com/metadist/synaplan)はApache 2.0で公開されています。',
          '**入手方法：**[Google Play](https://play.google.com/store/apps/details?id=com.synaplan.app)（名称はSynaplan: AI Chat & Knowledge）。掲載情報の最終更新日は2026年12月9日です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の情報はストアの掲載内容と開発元のドキュメントに基づきます（2026年12月25日確認）。PromptQuorumはSynaplanをスマホで検証していません。詳しくは[Synaplanレビュー](/ja/power-local-llm/synaplan-review)をご覧ください。',
          },
        ],
      },
      seekerclaw: {
        id: 'seekerclaw',
        title: 'SeekerClaw：クラウドのモデルか自前サーバーを使うスマホ上のエージェント',
        content:
          '**SeekerClawは、スマホ上でAIエージェントを動かし、TelegramやDiscordから話しかけるオープンソースのAndroidアプリです。[モデルはスマホ上では動きません](https://github.com/sepivip/SeekerClaw#limits)。**',
        items: [
          '**テキストの送信先：**プロンプトと会話の文脈は、選んだモデル提供元（Claude、OpenAI、xAI Grok、OpenRouter）か、自分で用意したOpenAI互換サーバーに送られます。READMEと変更履歴にはOllamaの名前があります。チャットのメッセージはTelegramまたはDiscordを経由します。',
          '**設定の順番：**[READMEの手順](https://github.com/sepivip/SeekerClaw#get-started)はクラウドの提供元から始まり、独自のエンドポイントは後から設定画面で追加します。入力欄は空でないAPIキーを求め、http://ではキーが暗号化されずに送られると警告します。当サイトではどのサーバーにも接続していません。',
          '**プロジェクトが挙げる機能：**スマホ操作のツール、長期記憶、予約実行、ウェブ検索、スキル、MCP経由の外部ツール。任意のSolanaウォレット機能は実際のお金を動かすことがあり、READMEによると取引は取り消せません。',
          '**要件と料金：**arm64のAndroid 14以降、プロジェクトの資料ではRAM 4GB以上、設定時にTelegramのボットトークンが必要です。アプリは無料ですが、モデル提供元の利用料がかかる場合があります。READMEはベータ版としています。',
          '**プライバシーとライセンス：**[プライバシーポリシー](https://seekerclaw.xyz/privacy.html)によると、開発者はユーザーのデータを受け取るサーバーを運用していません。また、Firebase Analyticsは初期状態で有効で、オフにできます。[ソースコード](https://github.com/sepivip/SeekerClaw)はMITライセンスです。',
          '**入手方法：**[Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app)またはGitHub ReleasesのAPK。[バージョン2.4.0](https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0)は2026年11月30日に公開されました。確認できた最新のコミットは2026年12月25日付です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の情報はREADME、ソースコード、プライバシーポリシー、ストアの掲載内容に基づきます（2026年12月25日確認）。PromptQuorumはSeekerClawをスマホで検証していません。詳しくは[SeekerClawレビュー](/ja/power-local-llm/seekerclaw-review)をご覧ください。',
          },
        ],
      },
      jenny: {
        id: 'jenny',
        title: 'Jenny：GitHub版APKなら自前のモデルサーバーを使えるスマホ上のエージェント',
        content:
          '**Jennyは、記憶とファイルをスマホ内に保存する、無料でオープンソースのAndroid向けAIエージェントです。[自分で運用するモデルサーバー（OllamaやLM Studioなど）を使えるのは、無料のGitHub版APKだけです](https://jenny.flagdizero.com/docs/reference/local-models/)。**アプリにモデルは同梱されていません。',
        items: [
          '**同じ名前の2つのアプリ：**[同名のGoogle Play版](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=ja)は、3日間の試用後に月額プランとなるサブスクリプションです。その[プライバシーポリシー](https://jenny.flagdizero.com/play/privacy/en/)によると、リクエストは開発者のサーバーと中継サービスを経由して、データを保持しないモデル提供元に送られます。',
          '**テキストの送信先（GitHub版）：**自前のサーバーや自分のAPIキーを使う場合、選んだモデル提供元がメッセージ、ツールの実行結果、エージェントが読んだファイルを受け取ります。[プライバシーページ](https://jenny.flagdizero.com/privacy/)によると、Jennyのアカウントやサーバーはありません。エージェントが検索ツールを使うとウェブ検索はBingに送られ、アプリは毎日GitHubで更新を確認します。',
          '**サーバーを接続する前に：**[ローカルモデルの手引き](https://jenny.flagdizero.com/docs/reference/local-models/)によると、スマホから自分のネットワーク上の自前サーバーへTLSで接続する一連の流れは、実機で検証されていません。スマホ自体以外のアドレスには、開発者はHTTPSを勧めています。当サイトではどのサーバーにも接続していません。',
          '**安全面：**[セキュリティモデル](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/SECURITY.md)によると、`python_exec`はサンドボックスではなく、プロンプトインジェクションは未解決で、APIキーは平文で保存されます。',
          '**開発者が挙げる機能：**端末内のMarkdown形式の記憶、予約実行、チャットでの説明から作る小さなアプリ、Android 14以降でのアクセシビリティサービスを使った他アプリの操作。',
          '**入手方法とライセンス：**[GitHubの署名付きAPK](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)（約82MB、Android 8以降）を手動でインストール（サイドロード）します。APKは無料ですが、ホスト型のモデル提供元の利用料がかかる場合があります。コードはAGPL-3.0で、名称とマスコットは対象外です。[バージョン3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)は2026年12月18日に公開され、プロジェクトの最終更新は2026年12月22日です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の情報は開発者のドキュメント、プライバシーポリシー、ソースコードのリポジトリ、ストアの掲載内容に基づきます（2026年12月25日確認）。PromptQuorumはJennyをスマホで検証していません。詳しくは[Jennyレビュー](/ja/power-local-llm/jenny-review)をご覧ください。',
          },
        ],
      },
      nobodywhoChat: {
        id: 'nobodywho-chat',
        title: 'NobodyWho Chat：クラッシュ情報は送信されるオフラインチャット',
        content:
          '**NobodyWho Chatは、ダウンロードしたモデルをスマホ上で動かすAndroid向けの無料オープンソースアプリです。ストアでの名称は[Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)です。**',
        items: [
          '**モデルと機能:** [開発元の記事](https://www.nobodywho.ai/posts/nobodywho-chat-app)は、アプリ内でダウンロードするモデルとしてGemma 4、Ministral、Granite、LFM、Qwenなどを挙げています。開発元はほかに、マルチモーダルモデルでの画像・音声入力、音声機能、一部モデルでのツール呼び出しを説明しています。アプリが読み込むモデル一覧には、確認時点で約0.5〜3.8GBのチャットモデルがありました。',
          '**テキストの行き先:** [プライバシーポリシー](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)によると、会話はスマホ上で処理・保存されます。匿名のクラッシュレポートと一部セッションの性能データは診断サービスのSentryに送られます。内容はエラーの種類、アプリとOSのバージョン、端末の機種、使用モデル名で、メッセージは含まれません。このレポートを止める設定は、ポリシーに記載されていません。Google Playでは、アプリ情報とパフォーマンスデータが収集され、共有される可能性があると表示されています。',
          '**ウェブ検索:** 自分でオンにするまで無効です。オンにすると短い検索語がDuckDuckGo、Brave Search、Mojeekに送られ、その後アプリが該当サイトから結果ページを読み込みます。',
          '**要件と価格:** 無料で、アカウントもサブスクリプションも不要です。確認したページにはAndroidの要件の記載が見つかりませんでした。アプリは[端末のメモリに応じてモデルを絞り込みます](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts)。App Storeの掲載言語は英語、デンマーク語、フランス語、ポルトガル語、スペイン語で、日本語はありません。',
          '**ライセンスと読み込み:** [アプリのコード](https://github.com/nobodywho-ooo/NobodyWho-Chat)はEUPL-1.2で公開されています。READMEとストア掲載には、自分のモデルファイルの読み込みについての記載はありません。',
          '**入手方法:** [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)。掲載ページの最終更新は2026年12月17日です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の情報はストアの掲載内容、リポジトリ、プライバシーポリシー、開発元の記事に基づきます（2026年12月25日確認）。PromptQuorumはNobodyWho Chatをスマホで検証していません。詳しくは[NobodyWho Chatレビュー](/ja/power-local-llm/nobodywho-chat-review)をご覧ください。',
          },
        ],
      },
      privateAiModels: {
        id: 'private-ai-models',
        title: 'Private AI Models（旧Personal LLM）：無料版に広告があるオフラインチャット',
        content:
          '**Private AI Models（旧Personal LLM）は、開発者によると公開モデルをスマホ本体で動かすAndroid向けの無料アプリで、[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)で配信されています。** 無料版には広告が表示されます。',
        items: [
          '**モデルと機能:** [公式サイト](https://llm.chinesepowered.com/)とストアの掲載は、モデル一覧としてQwen 3.5、Gemma 4、GLM 4.6V Flash、Ministral 3を挙げ、URLから任意のGGUFファイルも読み込めるとしています。添付したPDF・テキスト・Markdownの端末内検索、追加ファイルによる画像入力、端末内の読み上げ、内蔵の速度テストも説明されています。',
          '**テキストの行き先:** [プライバシーポリシー（英語）](https://llm.chinesepowered.com/privacy.html)によると、会話は端末内にとどまり収集されません。例外は、利用者が自分で回答を報告する場合です。モデルはHugging FaceまたはModelScopeからダウンロードするため、これらのサービスにはIPアドレスが伝わります。匿名の操作回数と整理済みのエラー内容はPostHogに送られ、設定でオフにできます。購入記録はRevenueCatが扱います。',
          '**広告:** 無料版ではGoogle AdMobの広告が表示されます。[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)のデータセーフティ欄は、位置情報、アプリの操作ほか2種類が共有される可能性があり、データは削除できないとしています。 プライバシーポリシーでは、利用回数の送信をオフにするとインストールIDと未送信分が削除されるとしています。',
          '**要件と価格:** Android 7以降。モデルは0.8〜6 GBのダウンロードで、端末のRAMに収まるかをアプリが表示します。無料版は広告付きで、任意のPro（定期購入または買い切り）で広告を消せます。',
          '**ライセンスと運営者:** 公開のソースコードリポジトリは確認できませんでした。モデルごとにライセンスが異なります。プライバシーポリシーにも[利用規約](https://llm.chinesepowered.com/terms.html)にも会社名の記載はありません。Google Playの開発者名はChinese Powered Labsです。',
          '**入手方法:** [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)。掲載情報の最終更新は2026年12月23日です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '上記の情報は公式サイト、ストアの掲載内容、プライバシーポリシー、利用規約に基づきます（2026年12月25日確認）。PromptQuorumはPrivate AI Modelsをインストールも検証もしていません。詳しくは[Private AI Modelsレビュー](/ja/power-local-llm/private-ai-models-review)をご覧ください。',
          },
        ],
      },
      androidFragmentation: {
        id: 'android-fragmentation',
        title: 'Android の断片化：ストレージ、RAM、バックグラウンド制限',
        content:
          '**Android 断片化はローカル LLM アプリ向けに 3 つの実用的問題を作ります：ストレージパーティション競合、一貫でない RAM 割り当て、積極的な OEM バックグラウンド・キルポリシー。** 3 つすべては Samsung、OnePlus、Pixel、その他の Android OEM デバイス上のモデル信頼性に iOS では発生しない方法で影響。',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Android の断片化により、あるスマホでは問題なく動くローカル LLM アプリが、別のスマホでは推論の途中で止まることがあります—アプリやモデルのせいではなく、各メーカーのバックグラウンド・キルポリシーがバッテリー節約のためにプロセスを終了するためです。各 Android OEM はこれらのポリシーを異なる方法でカスタマイズしています—Pixel は AOSP 標準に最も近く、Samsung、OnePlus、Xiaomi はデフォルトでより積極的にバックグラウンドを終了すると広く報告されています。',
          },
        ],
        items: [
          '**ストレージパーティション：** Android の `/data/user/0/`（プライベートアプリストレージ）と `/sdcard/`（共有ストレージ）は分割パーティション。ほとんどのローカル LLM アプリはプライベートアプリストレージにモデルを保存、ファイルマネージャーで root なしで閲覧不可。GGUF ファイルを Maid と PocketPal AI 間で共有したいなら、最初に共有場所へコピーする必要があります。',
          '**RAM 割り当て：** Android はサードパーティアプリに保証メモリ割り当てを提供しません。システムが RAM を必要とする場合、バックグラウンドプロセス—推論プロセス含む—を終了。12 GB RAM のスマホでは余裕が大きくなります。8 GB RAM フォンでは、推論中に他のアプリを起動はそれを中断できます。',
          '**Samsung One UI バックグラウンド・キル：**主要な Android メーカーの中でも特に積極的だと多く報告されている（[dontkillmyapp.com](https://dontkillmyapp.com/samsung)）。設定 → デバイスケア → バッテリー → バックグラウンド利用制限 → スリープアプリへナビゲート、手動で任意の LLM アプリをこのリストから削除。また、そのアイコンをタップして最近のアプリトレイでアプリをロック。',
          '**OnePlus OxygenOS バックグラウンド・キル：** こちらも積極的だと広く報告されています（[dontkillmyapp.com](https://dontkillmyapp.com/oneplus)）。設定 → バッテリー → バッテリー最適化へ移動、LLM アプリを見つけ、「最適化しない」に設定。また、最近のアプリ概要でアプリをロック。',
          '**Pixel（AOSP に最も近い）：** バックグラウンド動作は、ここで挙げた他のメーカーより予測しやすい傾向があります。バッテリー最適化ツール除外は非常に長いセッション向けに推奨。',
          '**Xiaomi MIUI/HyperOS：**こちらもバックグラウンドアプリを積極的に終了すると多く報告されている。「電池セーバー」機能は生成中央で推論を終了可能。設定 → アプリ → アプリ管理 → [アプリ] → 電池セーバー → 制限なしへ移動。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'デフォルト Android バックグラウンド動作を任意のローカル LLM アプリで信頼しないでください。Samsung と OnePlus デバイス上、デフォルトポリシーはバッテリー最適化設定でアプリを明示的にホワイトリストしない限り長い推論セッション（>2 分）を中断することがあります。これは、このガイド内のどのアプリでも、応答の途中でアプリが止まる一般的な原因です。',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'サイドロードと Termux パス：Android の利点',
        content:
          '**Android のサイドローディングと Termux エコシステムは iOS では存在しないローカル AI ツールへ Android ユーザーアクセスを提供。** これは 2026 年のローカル AI 利用における Android と iPhone の実用的な違いの一つです。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux（スマートフォン上で動く Ollama API サーバー）は Android で利用できます。iOS のサンドボックスでは、iPhone 上で同等の Termux 構成はできません。',
          },
        ],
        items: [
          '**Termux：** Android アプリ内の Linux 環境。F-Droid 経由でインストール（Play Store ではない）。Bash、Python、Curl、実質上どの Linux ARM64 バイナリも実行—Ollama 含む。Termux は iOS では利用できません。',
          '**F-Droid サイドローディング：** Google Play なしでアプリをインストール—Maid、Termux、その他ローカル AI open-source ツール用に有用。F-Droid クライアント APK をダウンロード、Android セキュリティ設定で「不明なソースからのインストール」を有効化、F-Droid をインストール、その後 Google アカウント なしで F-Droid リストされた任意アプリをインストール。',
          '**ADB サイドローディング：** 高度なユーザーが Android Debug Bridge 経由で直接 APK をサイドロード可能（`adb install [app.apk]`）。これにより地域的に制限またはリスト削除された Play Store リストを持つアプリをインストール可能に。APK はプロジェクトの公式リリースページからのみ入手し、事前に開発元の名前を確認してください。',
          '**カスタム ROM 利点：** LineageOS、GrapheneOS、CalyxOS ユーザーは Google Play を完全に無効化でき、F-Droid + ADB を唯一のアプリインストールパスとして使用可能。iOS 相当物は存在しません。',
          '**Llama.cpp サーバーモード via Termux：** Ollama を超えて、llama.cpp 自体を Termux 経由でコンパイル、サーバーモードで実行可能—いくつかのユーザー Ollama と比較してその低いメモリオーバーヘッドを優先する代替ローカル API を提供。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Termux + Ollama セットアップはまたサーム同じフォン上の他のアプリ向けローカル API サーバーとしても機能。例えば、アプリは Ollama 対応の Obsidian コミュニティ製 AI プラグインまたは custom shortcuts のような自動化が`localhost:11434/api/generate` をクエリでき、インターネット なしで AI タスク実行可能—本当に有用でプラクティカルなホーム画面自動化パターン。',
          },
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'ディレクトリ内の全Androidアプリ',
        content: 'この表は、PromptQuorumのレビューがあるAndroidアプリをカテゴリ別にすべて掲載しています。ディレクトリから自動で更新されるため、新しくレビューされたアプリは手作業なしで追加されます。名前をクリックするとレビューが開きます。',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        content: '**ほとんどの Android ローカル LLM アプリエラーは 4 つの回避可能な間違いから来ます。**',
        items: [
          '**Google Play から Termux をインストールする。** Termux は Google Play 版を実験的なビルドとしており、F-Droid 版に比べて機能が足りず不具合もあると説明し、ほとんどのユーザーには F-Droid または GitHub を勧めています。`pkg install ollama` を実行する前に、F-Droid または GitHub から Termux をインストールしてください。',
          '**Samsung 上でバッテリー最適化ホワイトリストをスキップ。** Galaxy フォンはバックグラウンドプロセスを積極的に終了すると広く報告されています（[dontkillmyapp.com](https://dontkillmyapp.com/samsung)）。長い生成は、Termux または LLM アプリが明示的にホワイトリストされない限り、バックグラウンド・キルポリシーによって中断される可能性があります。',
          '**デバイスに対して大き過ぎるモデルをダウンロード。** 7B Q4_K_M モデル（~4.7 GB）は ~6 GB の利用可能 RAM を要求。12 GB フォンでシステムオーバーヘッド付きではタイト。8 GB フォンでは、アプリを生成中央で OOM-kill。10–12 GB のデバイスには Phi-4 Mini（3.8B、~2.5 GB）を使用します。8 GB では余裕がないため、8 GB 以下では Qwen3 1.7B（~1.1 GB）を使ってください。',
          '**ストレージが ダウンロード内でアクセス可能と仮定。** ほとんどのローカル LLM アプリはプライベートアプリストレージ内のモデルファイル保存（`/data/user/0/[app-package]/`）、root なしでファイルマネージャーからブラウズ不可。GGUF をダウンロードフォルダへダウンロード、アプリが見つけることを期待したら、見つけません—アプリ内インポート機能を使用、または設定で正しいパスをポイント。',
          '**2 つの推論アプリを同時に実行。** 各アプリはモデルを RAM へロード。2 つの 3B モデルを 12 GB フォンで運は ~5 GB をオペレーティングシステムに残す、キルをトリガー。MLC Chat と PocketPal AI の両方を使用するなら、他を開く前に 1 つを閉じてください。',
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          'MLC Chat GitHub とドキュメント—[github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)',
          'Maid GitHub（Mobile Artificial Intelligence）—[github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
          'PocketPal AI GitHub—[github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)',
          'Ollama オフィシャルドキュメント—[ollama.com](https://ollama.com)',
          'Termux オフィシャルドキュメント—[wiki.termux.com](https://wiki.termux.com)',
          'Snapdragon 8 Elite テクニカルドキュメント—Qualcomm デベロッパーネットワーク',
          'MediaTek Dimensity 9400 APU スペック—MediaTek プロダクトページ',
          'Google Tensor G4 チップ概要—Google ハードウェアドキュメント',
          'Android バッテリー最適化とバックグラウンドプロセス制限—Android デベロッパードキュメント',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Pixel 9 Pro は 7B モデルを実行できますか?',
            a: 'はい、Pixel 9 Pro は 16 GB RAM を持ち—7B Q4_K_M モデル（~4.7 GB モデルウェイト）を保持するのに十分な余裕があり、システム RAM もまだ利用できます。このユースケースでは PocketPal AI または Maid と 7B GGUF を使用してください。小さいモデルより応答は遅くなることが予想されます。より速い応答には Phi-4 Mini（3.8B）を選んでください。',
          },
          {
            q: 'これらのアプリは Snapdragon NPU を利用しますか?',
            a: 'アプリによります。MLC の Android ドキュメントでは MLC Chat は GPU での実行が説明されており、PocketPal AI の README には Qualcomm Hexagon の NPU パスが記載されています。このガイドの他のアプリの掲載情報には NPU の利用が記載されていないため、お使いのチップについては各アプリのドキュメントで確認してください。',
          },
          {
            q: 'Samsung Galaxy S22 上でローカル AI を実行できますか?',
            a: 'はい、8 GB RAM バリアント上。Galaxy S22 は Snapdragon 8 Gen 1（またはいくつかの地域で Exynos 2200）を実行。PocketPal AI と Maid で Qwen3 1.7B または SmolLM2 1.7B を使うのが妥当な出発点です。Phi-4 Mini（3.8B）は 8 GB RAM では可能ですが タイト—最初に他のアプリを閉じてください。MLC のデモ APK は Snapdragon 8 Gen 2 向けのため、MLC Chat は Snapdragon 8 Gen 1 では未検証です。',
          },
          {
            q: 'ローカル AI 向けに自分のフォンをルート化する必要がありますか?',
            a: 'いいえ。このガイド内の 6 つのアプリはすべてルート化されていない Android フォンで機能。Termux は F-Droid APK 向けに「不明なソースからのインストール」を有効化が必要ですが、これはルート化ではありません。Root はファイルマネージャーからアプリプライベートストレージディレクトリへのアクセスのみに関連—推論には必要なし。',
          },
          {
            q: 'これらのアプリを Termux で使用できますか?',
            a: 'Ollama via Termux はその独自の完全セットアップ—Termux 内部に Ollama をインストール、Termux ターミナル経由で相互作用。他の 5 つのアプリ（MLC Chat、Maid、Layla、Private AI、PocketPal AI）は Termux と相互作用しない自立 Android アプリ。パワーユーザーは両方を実行：API アクセス向けに Termux 内 Ollama、洗練されたチャット UI 向けに PocketPal AI。',
          },
          {
            q: 'Android バックグラウンド制限をどう処理しますか?',
            a: 'バックグラウンド制限はローカル LLM Android アプリに対する最大の信頼性問題。Ollama via Termux は Samsung と OnePlus バックグラウンド・キルポリシーに影響可能、Termux がバッテリー最適化設定で明示的にホワイトリストされない限り。Pixel 上でバックグラウンド動作はより予測可能。Samsung One UI 上でバッテリー最適化 → スリープアプリ内でローカル LLM アプリを手動でホワイトリスト。',
          },
          {
            q: '他のアプリにローカル AI 出力を共有できますか?',
            a: 'はい、任意のアプリから—AI 応答をコピー、どこにでも ペースト。',
          },
          {
            q: 'どのアプリがモデルストレージを最も良く処理しますか?',
            a: '当サイトの編集上の見解では、PocketPal AI が最も始めやすいです。README には、アプリ内で Hugging Face から GGUF モデルを検索してダウンロードするか、ローカルストレージから追加できると説明されています。Maid は、ファイルシステム経由で GGUF ファイルを手動管理したいユーザーに向いています。MLC Chat は独自のコンパイル済みモデルフォーマット（MLC LLM で作成）を使い、他のアプリへ移植できません。',
          },
          {
            q: '複数のモデルを同時に実行できますか?',
            a: 'デバイスが両方のモデル + Android OS オーバーヘッド向けに十分 RAM を持つ場合のみ。16 GB Pixel 9 Pro 上：2 つの Phi-4 Mini モデル（各 2.5 GB）はAndroid と他のアプリ向けに約10 GB が残るため収まりますが、バックグラウンドのアプリが終了されることはあります。実際、1 つを閉じてから他を開いてください。Ollama via Termux は単一の `ollama serve` プロセスでモデル切り替えサポート、各モデルを一度にロード。',
          },
          {
            q: 'Android 上のローカル LLM アプリで日本の法律を考える必要がありますか?',
            a: '端末上で推論する場合、入力内容は外部の AI サービスに送られません。ただし、それだけで個人情報保護法への対応が完了するわけではありません。アプリごとの権限、利用状況の送信、プライバシーポリシーを確認し、業務で個人情報を扱う場合は社内の担当者や専門家に相談してください。これは法的助言ではありません。',
          },
          {
            q: 'これらのアプリは iPhone でも使えますか?',
            a: '一部は対応しています。PocketPal AI、MLC Chat、Layla は iOS 版もありますが、Maid は Android 専用で、Termux 経由のローカル API サーバー（Ollama via Termux）は Apple のアプリサンドボックスにより iOS 上では実現できません。iPhone をお使いの場合は、PocketPal AI、Private LLM、Locally AI、MLC Chat、そして App Store から削除された LLM Farm をまとめた[iPhone向けベストローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-iphone)を参照してください。',
          },
          {
            q: 'MLC Chat は公式アプリですか? Play Store の偽クローンはどう見分けますか?',
            a: 'Android 向けの公式 MLC Chat アプリは、MLC AI チームが MLC の Android ドキュメント（[llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)）で APK として配布しており、ソースコードは [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm) にあります。ドキュメントに Google Play のリンクはないため、同じ名前や似た名前の Play Store 掲載を公式とみなさないでください。このアプリは 2024年9月26日以降更新がありません。本ガイドのうち Google Play にあるアプリは、表示されている開発者がプロジェクトと一致しているか確認してください——PocketPal AI のソースコードは [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)、Maid のソースコードは [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid) にあります。',
          },
            { q: 'スマホでローカルLLMを動かすのにおすすめのアプリは？', a: '多くの人には PocketPal AI がおすすめです。扱いやすく、使い方も簡単で、対応モデルの幅が広いためバランスが取れています。MLC Chat は MLC の Android ドキュメントによるとスマホの GPU で動作しますが、Android 用 APK は2024年9月26日以降更新されておらず、メンテナンスされていない可能性があります。どちらもスマホ内で完結し、通信を切っても動作します。スマホのローカル AI とローカル LLM は同じものを指します。' },
          {
            q: 'Private LLM の Android 版はありますか？',
            a: '開発元のサイトに Android 版の記載はありません。[Private LLM](https://privatellm.app) は iPhone、iPad、Mac 向けに提供されており（サイトの確認日は2026年12月26日）、当サイトの[Private LLM のレビュー](/ja/power-local-llm/private-llm-review)でも同じプラットフォームを挙げています。Android スマホでは、このガイドの PocketPal AI、Maid、Layla、Private AI（名前が似た別のアプリ）などを使ってください。',
          },
          {
            q: 'この一覧の Android アプリのうちオープンソースはどれで、コードはどこにありますか？',
            a: '次のプロジェクトは GitHub でソースコードを公開しており、ライセンスは2026年12月26日時点で各リポジトリに表示されているものです：[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) (MIT), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) (MIT), [MLC LLM](https://github.com/mlc-ai/mlc-llm), MLC Chat のエンジン (Apache-2.0), [Conduit](https://github.com/cogwheel0/conduit) (GPL-3.0), [Kelivo](https://github.com/Chevey339/kelivo) (AGPL-3.0), [SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT), [Jenny](https://github.com/flagdizero/jenny-android-ai-agent) (AGPL-3.0), [NobodyWho Chat](https://github.com/nobodywho-ooo/NobodyWho-Chat) (EUPL-1.2), [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) (Apache-2.0), [Off Grid](https://github.com/off-grid-ai/OGAM) (MIT)、[SmolChat](https://github.com/shubham0204/SmolChat-Android) (Apache-2.0)。Google AI Edge Gallery、Off Grid、SmolChat は、当サイトのスマホでは試していないアプリです。[Google AI Edge Gallery のレビュー](/ja/power-local-llm/google-ai-edge-gallery-review)と [Off Grid のレビュー](/ja/power-local-llm/off-grid-ai-review)をご覧ください。MLC LLM は開発が続いていますが、MLC Chat の Android APK は2024年9月26日以降更新されていません。',
          },
        ],
      },
      countrySpecific: {
        id: 'country-specific-ja',
        title: '日本のAndroidユーザー向け：Play Store対応・日本語UI・PocketPal AI詳細ガイド',
        content: [
          '日本の Android 市場では Galaxy、Xperia、Pixel などが使われており、Snapdragon 8 Elite を搭載した端末も登場しています。',
          'PocketPal AIは日本語UIに対応しており（英語UIだが日本語入力・出力を完全サポート）、Google Play Storeから直接インストール可能です。日本のPlayストアではすべての主要アプリが利用可能で、地域制限はありません。',
        ],
        items: [
          '**日本のPlayストア対応状況：** PocketPal AI、Layla、Private AIはすべて日本のGoogle Play Storeで利用可能。MLC ChatはMLCのドキュメントからAPKを入手。MaidはGoogle Playにもあり、F-Droidも日本からアクセスできます。Termuxは日本のPlayストアでも検索可能（F-Droid版推奨）。',
          '**日本語入力とモデル選択：** Qwen3 1.7Bは日本語入出力に優れ、4GB RAM端末でも動作可能。日本語でのコード補完用途には7Bモデル（Pixel 9 Pro 16GB等）が推奨。',
          '**PocketPal AIの日本語ワークフロー：** Hugging Face連携でQwen3モデルを直接ダウンロード可能。日本語システムプロンプト（「日本語で答えてください」）をアプリ内設定で保存できる。',
          '**個人情報保護法との関係：** 端末上で推論すれば、入力内容を外部の AI サービスに送らずに済みます。ただし、法令への適合は利用目的や安全管理措置などによって決まり、アプリの仕組みだけでは判断できません。各アプリの権限とプライバシーポリシーを確認してください。これは法的助言ではありません。',
          '**日本のコミュニティリソース：** Zennの「ローカルLLM Android」タグ、QiitaのMLC Chat記事、AndroidアプリをTermux経由でOllamaと接続するチュートリアル（日本語）が多数。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連する読み物',
        items: [
          '[2026年のAndroidローカルAI：できること、できないこと、対応アプリ](/ja/power-local-llm/local-ai-on-android-guide)—このリストの背景にあるプラットフォームガイド：できることの一覧、RAMとチップの制限、オフラインで動かないこと。',
          '[Android 向けオフライン音声入力アプリのおすすめ](/ja/power-local-llm/best-offline-dictation-apps-for-android) — スマホ上でオフライン動作する音声認識・音声入力アプリ。',
          '[Android 向けローカルAIパーソナルアシスタントのおすすめ](/ja/power-local-llm/best-local-ai-personal-assistants-for-android) — スマホでタスクやメッセージを扱うローカルAIアプリ。',
          '[Android 向けローカル文書チャットアプリのおすすめ](/ja/power-local-llm/best-local-chat-with-documents-apps-for-android) — 自分のファイルについてスマホから質問できるアプリ。',
          '[2026年 iPhone 向けベスト・ローカル AI アプリ](/ja/power-local-llm/best-local-llm-apps-iphone)—iOS 相当物：PocketPal AI、Private LLM、Locally AI、MLC Chat、iPhone 推論ランドスケープ。',
          '[タブレットで AI を実行する方法：iPad と Android（2026）](/ja/power-local-llm/run-ai-on-tablet-ipad-android)—より大きい画面向けにローカル vs. リモート接続、タブレット固有推奨。',
          '[モバイル LLM モデル：Phi-4 Mini、Gemma、SmolLM](/ja/power-local-llm/mobile-llm-models-phi4-gemma-smollm)—モバイル推論向けモデル選択ガイド：4–16 GB フォンにどのモデルが適合。',
          '[ローカル AI ソフトウェアディレクトリ 2026](/ja/directory)—完全なアプリディレクトリ、デスクトップアプリ、サーバーバックエンド、すべてのプラットフォーム向けフロントエンド含む。',
          '[Windows、Mac、Linux 向けシンプレスト・ローカル AI アプリ](/ja/power-local-llm/easiest-local-ai-app-windows-mac-linux)—デスクトップ相当物：使いやすさによるアプリ比較向け同じ哲学。',
          '[2026年ベスト・ローカル LLM](/ja/local-llms/best-local-llms)—モデル認証記事：ハードウェア構成全体で使用する open-weight モデル。',
          '[ChatGPT Plusのオープンソース代替](/ja/prompt-bites/best-open-source-alternatives-to-chatgpt-plus)—Open WebUI、LibreChat、Jan：ChatGPT Plusとの機能比較。',
          '[コーディング向けベストQwenモデル](/ja/prompt-bites/best-qwen-model-for-coding)—Termux + OllamaでAndroid上のQwen3-Coder：実現可能性とセットアップ。',
          '[Android LLM アプリのクイックおすすめ](/ja/prompt-bites/best-local-llm-apps-android)—どのアプリをインストールすべきか素早く知りたい方向けの簡潔な比較。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AndroidのローカルLLMアプリおすすめ：プライベートな6アプリを比較',
      datePublished: '2026-05-08',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/ja/power-local-llm/best-local-llm-apps-android',
      inLanguage: 'ja',
      image: buildOgImageObject(OG_SLUG, 'ja'),
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
        sameAs: [
          '[www.linkedin.com/in/hanskuepper/](https://www.linkedin.com/in/hanskuepper/)',
          '[x.com/HansKuepperAPPs](https://x.com/HansKuepperAPPs)',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
      },
      'proficiencyLevel': 'Intermediate',
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: '安卓最佳本地LLM应用：6款私密应用对比',
    seoTitle: '安卓本地 LLM 应用推荐：6 款应用对比与选择指南',
    intro:
      '**PromptQuorum 没有为本页运行这些应用；推荐依据各应用的应用商店页面、README 或文档。 ⚠️ 据 MLC 的安卓文档，MLC Chat 在手机 GPU 上运行模型，但它的安卓 APK 自2024年9月26日起（已超过两年）未更新，可能已无人维护：使用前请先确认。按我们的编辑判断，PocketPal AI 是多数用户较为均衡的选择：支持任意 GGUF 模型，可从 Hugging Face 下载模型，原生界面完善。Ollama via Termux 是高级用户路线——在手机上获得完整的 Ollama 生态（全部模型、兼容 OpenAI 的 API、工具调用），代价是需要终端配置。Maid 是开源纯粹主义者的选择：通过 F-Droid 分发、搭配本地模型可完全离线使用、不依赖 Play Store，可直接导入 GGUF。Layla 是对初学者友好的选项，提供精选模型。Private AI 面向重视隐私的用户，配置简单、无需技术背景。与 iPhone 相比，安卓用户有一项实用优势：侧载、Termux 和 F-Droid 安装让您能用到 iOS 上根本没有的工具。** 本页列出的应用并非全部免费（Laria 和 Layla 的完整版是付费应用），多数模型是在手机上运行的开放权重模型；部分应用还可以连接云端服务。2026年有6款安卓应用可以在手机上运行大型语言模型，下载模型后即可离线使用：MLC Chat、Maid、Layla、Ollama via Termux、Private AI 和 PocketPal AI。它们在 GPU 使用、模型库广度和安卓系统集成方面各不相同——最佳选择取决于您更看重GPU 运行（MLC Chat）、最大的模型灵活性（Ollama via Termux），还是精致的原生界面（Layla 或 PocketPal AI）。本指南依据各应用的资料对这6款应用逐一对比，涵盖 Snapdragon、MediaTek 与 Tensor G4 的芯片组差异、安卓碎片化的现实，以及每款应用如何处理存储和后台限制。MemoryAI 是在主要对比之后加入的。Laria、Mobile LM Server 和 On Device LLM 是后来加入的。更多安卓榜单：[离线听写应用](/zh/power-local-llm/best-offline-dictation-apps-for-android)、[本地 AI 个人助理](/zh/power-local-llm/best-local-ai-personal-assistants-for-android)和[与自己的文档对话的应用](/zh/power-local-llm/best-local-chat-with-documents-apps-for-android)；想快速知道先装哪款，可看[快速推荐](/zh/prompt-bites/best-local-llm-apps-android)。',
    metaDescription:
      '在安卓手机上离线运行私密本地 LLM：PocketPal AI、Maid、Layla、Private AI、MLC Chat、Termux 上的 Ollama，依据各应用文档对比。',
    twitterDescription:
      '安卓本地AI：多数用户选 PocketPal AI，GGUF 选 Maid，高级用户用 Termux 上的 Ollama，MLC Chat 在 GPU 上运行（2024 年以来无应用更新）。',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Qwen3 1.7B',
      'Qwen3 4B',
      'Llama 3.2 3B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM2 1.7B',
    ],
    current_hardware_mentioned: [
      'Snapdragon 8 Elite (Adreno GPU)',
      'Google Tensor G4',
      'MediaTek Dimensity 9400 APU',
    ],
    audience:
      '想在手机上本地运行AI模型的安卓用户——不依赖云端API、不需要订阅、数据不离开设备。内容涵盖从安装第一款应用的初学者，到搭建 Termux + Ollama 流程的高级用户。',
    readTime: '阅读约14分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '安卓本地LLM应用',
    targetKeywords: [
      '2026年安卓最佳本地llm应用',
      '在安卓手机运行本地ai',
      'mlc chat安卓评测',
      'ollama安卓termux',
      'pocketpal ai安卓',
      '离线ai安卓无网络',
    ],
    leadAnswerBlock:
      '**对大多数安卓用户，我们推荐 PocketPal AI：支持任意 GGUF 模型、界面精致、可从 Hugging Face 下载模型。⚠️ 以 GPU 运行的 MLC Chat 自2024年9月26日起（已超过两年）没有更新，可能已无人维护，依赖它之前请先确认。**',
    quickAnswerTop: {
      zh: {
        question: '2026年在安卓上运行本地AI的最佳应用是什么？',
        answer:
          'PocketPal AI 是我们对多数用户的推荐：GGUF 支持广泛、界面完善，并支持从 Hugging Face 下载模型。据 MLC 的安卓文档，MLC Chat 在手机 GPU 上运行模型，但它的安卓 APK 自2024年9月26日起未更新，可能已无人维护。Ollama via Termux 提供完整的 Ollama 生态，包括工具调用和兼容 OpenAI 的 API。PromptQuorum 没有为本页运行这些应用；推荐依据各应用的应用商店页面、README 或文档。',
        bullets: [
          'MLC Chat——据 MLC 安卓文档在手机 GPU 上运行。仅提供 APK，自2024年9月26日起无应用更新（可能已无人维护）。',
          'PocketPal AI——我们为多数用户推荐：支持 GGUF、界面完善、集成 Hugging Face。',
          'Ollama via Termux——适合高级用户：完整 Ollama 生态、工具调用、设备端兼容 OpenAI 的 API。',
          'Maid——开源之选：通过 F-Droid 分发、不依赖 Google Play、可通过文件管理器直接导入 GGUF。',
          'Layla——适合初学者：精选模型下载、上手简单、无需终端。',
          'Private AI——面向重视隐私的用户：设备端聊天，配置简单。',
          '安卓的优势：Termux、F-Droid 和侧载解锁了 iOS 上没有的工具——Ollama via Termux 在 iPhone 上无法实现。',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: '关键要点', anchor: '#key-takeaways' },
      { label: '快速事实', anchor: '#quick-facts' },
      { label: '对比表', anchor: '#comparison-table' },
      { label: '应该选择哪款应用？', anchor: '#which-app' },
      { label: '芯片组对比：Snapdragon vs MediaTek vs Tensor', anchor: '#chipsets' },
      { label: 'MLC Chat', anchor: '#mlc-chat' },
      { label: 'Maid', anchor: '#maid' },
      { label: 'Layla', anchor: '#layla' },
      { label: 'Ollama via Termux', anchor: '#ollama-termux' },
      { label: 'Private AI', anchor: '#private-ai' },
      { label: 'PocketPal AI', anchor: '#pocketpal-ai' },
      { label: 'MemoryAI:带可编辑记忆的离线聊天', anchor: '#memoryai' },
      { label: 'Laria:同时支持本地与云端模型的付费助手', anchor: '#laria' },
      { label: 'Mobile LM Server:手机上的本地 API 服务器', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM:内置模型的简单离线聊天', anchor: '#on-device-llm' },
      { label: 'Conduit：面向 Open WebUI 和自有接口的客户端', anchor: '#conduit' },
      { label: 'Skales：面向桌面和手机的智能体应用', anchor: '#skales' },
      { label: 'Prefy：提供Android APK的封闭测试智能体工作区', anchor: '#prefy' },
      { label: 'Zero1LLM：可连接电脑的本地 AI', anchor: '#zero1llm' },
      { label: 'Kelivo：使用自己 API 密钥和接口的聊天客户端', anchor: '#kelivo' },
      { label: 'Synaplan：连接托管服务或自有服务器的手机客户端', anchor: '#synaplan' },
      { label: 'SeekerClaw：使用云端模型或自有服务器的手机智能体', anchor: '#seekerclaw' },
      { label: 'Jenny：GitHub 版 APK 可使用自有模型服务器的手机智能体', anchor: '#jenny' },
      { label: 'NobodyWho Chat：仍会发送崩溃数据的离线聊天应用', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models（原名 Personal LLM）：免费版带广告的离线聊天应用', anchor: '#private-ai-models' },
      { label: '安卓碎片化：存储、RAM 与后台限制', anchor: '#android-fragmentation' },
      { label: '侧载与 Termux 路径', anchor: '#sideload-paths' },
      { label: '目录中的全部Android应用', anchor: '#all-apps' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '来源', anchor: '#sources' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: '幻灯片涵盖：6款安卓本地LLM应用对比，芯片组对比（Snapdragon 8 Elite vs Tensor G4 vs MediaTek Dimensity 9400），按使用场景划分的应用选择指南，安卓后台查杀的应对办法，以及6个需要避开的常见错误。可将 PDF 下载为安卓本地AI参考卡。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**据 MLC 的安卓文档，MLC Chat 在手机 GPU 上运行模型。** 该应用本身自2024年9月26日起未更新，可能已无人维护，依赖它之前请先确认。',
          '**按我们的编辑判断，PocketPal AI 是多数安卓用户的选择。** 它支持完整的 GGUF 生态，集成 Hugging Face 下载模型，并拥有精致的移动原生界面。',
          '**Ollama via Termux 把完整的 Ollama 生态和兼容 OpenAI 的本地 API 带到安卓上。** 它并非这里唯一提供本地 API 的应用（Mobile LM Server 和 On Device LLM 也标明提供），但它能使用完整的 Ollama 模型库和工具调用。',
          '**Maid 是 F-Droid / 去 Google 化的首选。** 不依赖 Play Store，无需 Google 账户，可从文件管理器直接导入 GGUF。适合避开 Google 服务的安卓用户。',
          '**MemoryAI 适合文档、可编辑记忆,或孩子使用手机的场景。** 它免费且可离线使用,带 PIN 锁定的儿童模式和 GGUF 导入,Google Play 列出的版本为 1.0.94。',
          '**Laria 是想在一款应用里同时使用本地模型和云端接口时的付费选择。** 2026 年 12 月 26 日美国商店定价 3.99 美元,开发者页面上有露骨的示例内容。',
          '**Mobile LM Server 适合想在手机上使用 OpenAI 或 Ollama 风格 API 的人。** 免费安装,但含广告和应用内购买,隐私政策与数据安全卡片在位置信息上说法不一致。',
          '**On Device LLM 是一款简单的免费离线聊天应用,内置七个模型。** 它是 1.0 版应用,安装量 1K+,自 2026 年 9 月 11 日以来未更新,也未找到公开源代码仓库。',
          '**安卓后台限制是最大的可用性问题。** 据广泛报道，在大多数 OEM 定制 ROM 上（尤其是 Samsung、OnePlus 和 Xiaomi），安卓会积极结束后台进程。正在推理的应用需要在最近任务列表中锁定，或在电池优化设置中单独配置，以免生成过程中被中断。',
          '**模型存储是安卓的第二大问题。** 每个 GGUF 模型为1–8 GB。安卓内部存储分区的划分意味着，多数应用的模型必须存放在应用私有目录或特定配置的位置，而不是“下载”文件夹。',
          '**安卓的优势是实实在在的：Termux 和侧载解锁了 iOS 上没有对应物的工具。** Ollama via Termux 无法在 iPhone 上实现。F-Droid 应用和 ADB 侧载让安卓用户能用到 Google Play 可能没有收录的应用。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**12 GB 安卓的推荐模型：** Phi-4 Mini（3.8B，Q4_K_M 约2.5 GB）。',
          '**8 GB 安卓的推荐模型：** Qwen3 1.7B 或 SmolLM2 1.7B；内存非常受限的设备用 Gemma 3 1B。',
          '**运行 3B 模型的最低 RAM：** 6 GB 设备内存。低于 6 GB 时，请使用 1.7B 模型。',
          '**Play Store vs F-Droid：** Layla、PocketPal AI 和 Private AI 在 Google Play 上架。MLC Chat 需从 MLC 的 Android 文档下载 APK。Maid 在 Google Play、GitHub 和 F-Droid 上都有。Ollama via Termux 搭配来自 F-Droid 或 GitHub 的 Termux 效果最佳。',
          '**只想快速知道该装哪款应用？** 请看[安卓本地LLM快速推荐](/zh/prompt-bites/best-local-llm-apps-android)——简要对比 MLC Chat、Pocketpal 和 Termux + Ollama。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '对比表',
        content:
          '**本对比依据各应用的应用商店页面、README 或文档；PromptQuorum 没有运行这些应用，也没有测量它们的速度。** MLC 的安卓文档说明 MLC Chat 在 GPU 上运行；PocketPal AI 的 README 列出 CPU、GPU（安卓上为 Qualcomm Adreno 上的 OpenCL）和 NPU（Qualcomm Hexagon）路径。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '据 MLC 的安卓文档，MLC Chat 在手机 GPU 上运行，但其安卓 APK 自2024年9月26日起未更新。',
          },
        ],
        columns: ['应用', '安装来源', '最适合'],
        rows: [
          {
            '应用': '[MLC Chat](https://llm.mlc.ai)',
            '安装来源': 'APK',
            '最适合': 'GPU 上运行的聊天（手动安装 APK）',
          },
          {
            '应用': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            '安装来源': 'Google Play、GitHub、F-Droid',
            '最适合': '开源 / F-Droid 用户，完整 GGUF 访问',
          },
          {
            '应用': '[Layla](https://www.layla-network.ai)',
            '安装来源': 'Google Play',
            '最适合': '初学者，精选模型下载',
          },
          {
            '应用': '[Ollama via Termux](https://ollama.com)',
            '安装来源': 'Termux（F-Droid、GitHub）',
            '最适合': '高级用户，API 访问，工具调用',
          },
          {
            '应用': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            '安装来源': 'Google Play',
            '最适合': '隐私优先用户',
          },
          {
            '应用': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            '安装来源': 'Google Play',
            '最适合': '多数用户——精致界面 + 完整 GGUF 生态',
          },
          {
            '应用': '[MemoryAI](/zh/power-local-llm/memoryai-review)',
            '安装来源': 'Google Play',
            '最适合': '文档、可编辑记忆、儿童模式',
          },
          {
            '应用': '[Laria](/zh/power-local-llm/laria-review)',
            '安装来源': 'Google Play',
            '最适合': '本地模型加云端接口(付费应用)',
          },
          {
            '应用': '[Mobile LM Server](/zh/power-local-llm/chaterminal-review)',
            '安装来源': 'Google Play',
            '最适合': '手机上的本地 API 服务器(含广告和应用内购买)',
          },
          {
            '应用': '[On Device LLM](/zh/power-local-llm/on-device-llm-review)',
            '安装来源': 'Google Play',
            '最适合': '简单离线聊天(2026年9月11日起无更新)',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '应该选择哪款应用？',
        content:
          '**合适的应用取决于您的设备芯片组，以及您更看重定制能力还是简单易用。** 安卓用户明显分为两派：想要精致原生体验的（PocketPal AI、Layla），和想要最大控制权的（Ollama via Termux、Maid）。与 iPhone 不同，安卓两种都允许。想深入了解不同设备上模型大小与 RAM 需求的对应关系，请参阅[显存需求指南 →](/zh/local-llms/how-much-vram-local-llm)。',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: '如果您想在手机 GPU 上运行，并能接受手动安装自2024年9月起未更新的 APK，选 MLC Chat。想要支持多种 GGUF 模型、界面精致的均衡型应用，选 PocketPal AI。想在手机上拥有完整的本地 AI API 且习惯使用终端，选 Ollama via Termux。想要完全开源、通过 F-Droid 分发且不依赖 Google 的方案，选 Maid。刚接触本地AI、想要精选模型下载，选 Layla。把数据隐私和最少权限放在首位，选 Private AI。',
          },
        ],
        items: [
          '**Snapdragon 手机：** 据 MLC 的安卓文档，演示 APK 是为 Samsung S23（Snapdragon 8 Gen 2）构建的。只有在接受手动安装自2024年9月起未更新的 APK 时才从 MLC Chat 开始，否则从 PocketPal AI 开始。如果您需要 MLC Chat 模型库中没有的模型，再加装 PocketPal AI 作为第二款应用——它涵盖完整的 GGUF 生态。',
          '**任意安卓手机，定制优先：** Ollama via Termux + 可连接本地 Ollama 服务器的聊天前端是功能丰富的组合。需要约30分钟的终端操作，但可获得兼容 OpenAI 的 API、工具调用，以及完整的 Ollama 模型库。',
          '**去 Google 化 / 隐私手机：** 从 F-Droid 安装 Maid。不依赖 Play Services。',
          '**文档、可编辑记忆,或孩子使用手机:** MemoryAI。免费、可离线,带 PIN 锁定的儿童模式;应用商店标注需要 4 GB 以上内存。',
          '**一款付费应用里同时有本地模型和云端接口:** Laria。请先阅读其内容和年龄分级说明。',
          '**手机上的 OpenAI 或 Ollama 风格本地 API:** Mobile LM Server。会有广告和应用内购买。',
          '**内置模型的简单免费离线聊天:** On Device LLM。这是一款 1.0 版应用,自 2026 年 9 月 11 日以来未更新,可能已无人维护。',
          '**8 GB RAM 手机：** PocketPal AI 或 Maid，搭配 Qwen3 1.7B 或 SmolLM2 1.7B。',
          '**Samsung Galaxy（任何型号）：** 请留意 Samsung 激进的后台查杀。把 AI 应用锁定在最近任务列表中，并在“设备维护 → 电池 → 休眠应用”中将其加入白名单，避免推理中途被终止。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果您有 Snapdragon 手机，主要用于离线聊天，可以同时安装 MLC Chat 和 PocketPal AI（使用 MLC Chat 模型库没有的模型做较长内容的工作）。两者是各自独立的应用，可以同时安装。',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: '芯片组对比：Snapdragon vs MediaTek vs Tensor',
        content:
          '**手机的芯片组决定应用可以使用哪些 GPU 和 NPU 路径。** Snapdragon、MediaTek Dimensity 和 Google Tensor 使用不同的 GPU 与 AI 引擎软件，因此请查看应用的 README 或应用商店页面，了解它列出的芯片。PromptQuorum 没有为本页测量任何芯片组。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '据 MLC 的安卓文档，演示 APK 是为 Samsung S23（Snapdragon 8 Gen 2）构建的，需要带移动 GPU 的实体手机。',
          },
        ],
        columns: ['芯片组', '搭载机型'],
        rows: [
          {
            '芯片组': 'Snapdragon 8 Elite',
            '搭载机型': 'Galaxy S25 系列、OnePlus 13、Xiaomi 15 Pro',
          },
          {
            '芯片组': 'Google Tensor G4',
            '搭载机型': 'Pixel 9 系列',
          },
          {
            '芯片组': 'MediaTek Dimensity 9400',
            '搭载机型': 'Oppo Find X8 Pro、Vivo X200 Pro',
          },
          {
            '芯片组': 'Snapdragon 8 Gen 3',
            '搭载机型': 'Galaxy S24 Ultra、OnePlus 12',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ 警告：MLC Chat 应用自2024年9月26日起（已超过两年）没有更新，可能已无人维护，依赖它之前请先确认。MLC 文档不通过 Google Play 提供该应用，只提供 APK。** **MLC Chat（Machine Learning Compilation Chat）是 MLC LLM 项目的安卓应用。** 它由 MLC AI 团队开发，使用 MLC LLM 框架编译模型，并在手机 GPU 上运行；其安卓文档未提及使用 NPU。',
        items: [
          '**模型库：** 精选——MLC Chat 自带一组为移动端优化的预编译模型。可以导入自定义模型，但需要 MLC 编译工具链——不是随手一点就能完成的过程。',
          '**GPU 使用：** 据 MLC 安卓文档，在移动 GPU 上运行；没有记载 NPU 路径。',
          '**安装途径：** MLC 的 Android 文档（[llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)）提供的 APK，而非 Google Play。演示 APK 发布于2024年9月，文档称它是为搭载 Snapdragon 8 Gen 2 的 Samsung S23 构建的。源代码见 [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)。 MLC 的[二进制发布仓库](https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024)中最新的安卓 APK 发布于2024年9月26日；源代码仓库仍有提交（最近一次在 2026 年 12 月 12 日），但没有发布更新的安卓 APK。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'MLC Chat 的模型需要转换为 MLC 自有格式并内置于应用。若要使用其模型库之外的模型（例如微调过的 Mistral Small 或特定领域模型），MLC 的 Android 文档介绍了转换模型并自行构建应用的方法；PocketPal AI 和 Maid 可直接加载 GGUF 文件。',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid 是完全开源的安卓本地LLM应用——基于 React Native 构建，以 llama.cpp 作为推理后端，可通过 GitHub 或 F-Droid 安装，无需 Google Play。** 它支持从文件管理器直接导入 GGUF。',
        items: [
          '**模型库：** 据 README，任何 GGUF 模型文件都可以从本地存储加载。',
          '**界面质量：** 具备系统提示词编辑器、温度控制和基础的聊天记录管理。',
          '**离线可靠性：** OEM 系统（Samsung、OnePlus）的后台限制依然适用。',
          '**存储：** 据 README，可从本地存储加载 GGUF 文件。',
          '**安装途径：** Google Play（商店页面更新于2026年9月2日）、GitHub Releases（3.0.0 版，2026年3月10日）和 F-Droid（其收录的仍是2025年4月的旧版本 2.0.4）。源代码见 [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)。最后一次提交时间为2026年10月29日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果您使用 GrapheneOS 或去 Google 化的安卓系统，Maid 不依赖 Google Play Services。可从 GitHub Releases 页面下载当前 APK，再用 ADB 侧载，也可使用 F-Droid 客户端（其收录的仍是较旧的 2.0.4 版）。',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla 是一款对新手友好的安卓本地 LLM 应用：设置时选择一种用途（Basic、Assistant、Friend、Roleplay、Image generation、Cloud 或 Expert），据其下载页面，Layla 会据此自行配置。**',
        items: [
          '**模型库：** Layla 在设置时会推荐模型；其官网介绍了加载您自己的 GGUF 文件，以及运行 GGUF、LiteRT-LM 和 ExecuTorch 模型并控制量化和采样器。',
          '**存储：** Layla 在内部管理模型存储。',
          '**安装途径：** Google Play 商店（一次性购买，非订阅）；开发者的[下载页面](https://www.layla-network.ai/download)还提供功能受限的免费直装 APK。',
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux 是在安卓上获得完整兼容 OpenAI 的本地 API 的一种途径——支持工具调用、函数调用，并可让其他应用连接到本地运行的模型。** 配置需要 20–30 分钟并要求熟悉终端，但您能在手机上使用与 Mac 和 Linux 相同的 Ollama 生态。本文提到的其他应用，例如 Mobile LM Server 和 On Device LLM，也提供本地 API，配置更简单。',
        numberedItems: [
          '请从 F-Droid 或 GitHub 安装 Termux，而不是 Google Play：Termux 称其 Google Play 版本为实验性构建，与 F-Droid 版本相比功能不全且存在缺陷。',
          '在 Termux 中运行：`pkg update && pkg install curl`',
          '安装 Ollama：`pkg install ollama`——从 Termux 软件源安装 Ollama 软件包。',
          '拉取模型：`ollama pull qwen3:1.7b` 或 `ollama pull phi4-mini`。',
          '启动服务：`ollama serve`（让它在 Termux 会话中持续运行，或使用后台小组件）。',
          '通过 Termux 交互：`ollama run phi4-mini`——或将任何支持兼容 OpenAI 端点的应用连接到 `http://localhost:11434`。',
        ],
        items: [
          '**模型库：** 完整的 Ollama 模型库可通过 `ollama pull [model-name]` 获取。',
          '**GPU 使用：** Termux 的 `ollama` 软件包是带 Vulkan 后端构建的（[构建脚本](https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh)）；它是否会使用手机的 GPU 取决于芯片和驱动，PromptQuorum 没有测试过。',
          '**工具调用与函数调用：** 支持——通过 Ollama API，依据 Ollama 官方文档。可将任何支持工具调用的前端连接到 localhost:11434。',
          '**后台可靠性：** 在 Samsung 和 OnePlus 上，若不加入电池优化白名单就会出问题。为 `ollama serve` 创建一个 Termux:Widget 快捷方式，并在最近任务列表中锁定 Termux。Samsung One UI 需要明确关闭 Termux 的“休眠应用”设置。',
          '**安装途径：** 从 F-Droid 安装 Termux，然后运行 `pkg install ollama`。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '手机上的 Ollama via Termux 很可能慢于配有独立显卡的桌面端 Ollama，因为手机的内存和算力要少得多。请把它用于便利场景（离线的口袋 API、离开办公桌时的快速查询），而不是追求性能。如果想在手机上获得大模型的质量，更好的办法仍然是在 Chrome 中通过 Open WebUI 远程连接家中运行 Ollama 的主机。',
          },
          {
            type: 'tip',
            text: '安装 Termux:Widget 插件，创建一个运行 `ollama serve` 的一键快捷方式。这样无需打开 Termux，就能从安卓主屏幕小组件启动 Ollama 服务器。服务启动后，任何配置为使用 `localhost:11434` 的应用都会自动连接。',
          },
        ],
      },
      privateAI: {
        id: 'private-ai',
        title: 'Private AI',
        content:
          '**Private AI 是面向重视隐私、希望在设备端推理且配置简单的用户的安卓本地LLM应用。** 本文未引用任何对其网络行为的独立审计，因此在交给它敏感文本之前，请查看 Google Play 的数据安全信息和权限列表。',
        items: [
          '**模型库：** 精选模型集。',
          '**离线使用：** 设计为下载模型后离线使用；请在自己的手机上开启飞行模式验证。',
          '**权限：** 安装前请查看 Google Play 上的权限列表；它可能随更新而变化。',
          '**安装途径：** Google Play 商店。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果您处理敏感的专业文本——法律草稿、医疗笔记、机密商业内容——请先查看 Private AI 的数据安全信息和权限列表，并遵守所在单位的规定。对一般的生产力用途，按我们的编辑判断，PocketPal AI 更合适。',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**按我们的编辑判断，PocketPal AI 是2026年多数安卓用户的选择。** 它兼具完整的 GGUF 模型生态（Hugging Face 上的任何模型）、GPU 加速，以及精致的原生移动界面。',
        items: [
          '**模型库：** 完整的 GGUF 生态——可在应用内直接浏览并下载 Hugging Face 上的模型，或导入本地 GGUF 文件。覆盖范围与 Maid 相当，同时增加了精选的发现界面。',
          '**GPU 和 NPU 使用：** README 列出 CPU、GPU（安卓上为 Qualcomm Adreno 上的 OpenCL）和 NPU（Qualcomm Hexagon）路径并带回退；实际走哪条路径取决于手机和模型。',
          '**界面质量：** 手势导航、对话管理、系统提示词编辑器、模型基准测试，以及按模型划分的设置面板。基于 React Native + llama.rn 构建。',
          '**存储：** 据 README，模型可在应用内下载，或从本地存储添加。',
          '**安装途径：** Google Play 商店。源代码见 [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'PocketPal AI 的应用内模型基准测试工具（运行一段简短提示词并测量 token/秒）很适合在您自己的手机上比较不同大小的模型。在正式选定日常使用的模型之前，不妨分别用 Phi-4 Mini、Qwen3 1.7B 和 Qwen3 4B 跑一遍，找出设备的实际速度上限。',
          },
        ],
      },
      memoryAI: {
        id: 'memoryai',
        title: 'MemoryAI:带可编辑记忆的离线聊天',
        content:
          '**MemoryAI 是一款面向 Android 的免费离线聊天应用,支持文档问答、可在设备上编辑的记忆,以及带 PIN 锁的儿童模式。**',
        items: [
          '**模型库:** 模型在应用内下载(每个 0.3–4 GB),也可以从 Hugging Face 导入自定义 GGUF 文件。它使用两种推理引擎:llama.cpp 和 Google 的 LiteRT。',
          '**功能:** 文档问答、可打开、编辑和删除的智能体记忆、免提语音(开发者手册称 Android 听写可能联网运行)和朗读、借助视觉模型的图像理解,以及锁在家长 PIN 之后的儿童模式。',
          '**要求与价格:** Android 9 及以上,至少 4 GB 内存。免费,无广告、无订阅、无应用内购买。',
          '**隐私与许可:** 据开发者称,模型下载完成后,聊天、文档和记忆都留在设备上。应用会发送使用事件和崩溃报告(据开发者称不含聊天内容)。',
          '**安装方式:** Google Play 商店(下载量 5000+)。2026 年 3 月 30 日首次发布,所以还是一款较新的应用。Google Play 列出的版本为 1.0.94(2026 年 12 月 24 日更新)。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自应用商店页面、隐私政策以及审阅过我们文章的开发者;PromptQuorum 没有在手机上测试 MemoryAI。完整说明见[MemoryAI 评测](/zh/power-local-llm/memoryai-review)。',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria:同时支持本地与云端模型的付费助手',
        content:
          '**Laria 是一款付费的 Android 助手,将可下载的本地模型与可选的云端接口结合在一起。**',
        items: [
          '**模型与接口:** 可下载本地模型(据开发者称包括 Gemma、Granite、Qwen、Phi、SmolLM、Mistral 等,提供 LiteRT、ONNX 和 GGUF 版本),也可连接 OpenAI、Anthropic、Gemini、OpenRouter、Ollama 和 LM Studio 等云端和服务器接口,因此并非所有内容都留在手机上。',
          '**功能:** 支持图片输入和语音的聊天。开发者页面上的模型评分来自其自己的基准测试,而非我们的测试。',
          '**价格与更新:** 付费安装(2026 年 12 月 26 日美国 Play 商店 3.99 美元;其他地区按当地定价)。最近更新于 2026 年 12 月 24 日,下载量 1000+。未公布版本号。',
          '**隐私与内容:** 开发者的隐私声明称使用本地模型时不收集任何数据,但 Play 的数据安全卡片同时把位置列为可能共享。开发者模型页面上的示例回复包含带有性暗示的陪伴式文字,Play 显示的年龄分级为 Teen。',
          '**安装方式:** Google Play 商店。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自 Play 页面和开发者的页面;PromptQuorum 没有在手机上测试 Laria。完整说明见[Laria 评测](/zh/power-local-llm/laria-review)。',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server:手机上的本地 API 服务器',
        content:
          '**Mobile LM Server(Play 标题为“Mobile LM Server: LM Studio AI”)在手机上运行模型,并提供兼容 OpenAI 和 Ollama 的 API 服务器。**',
        items: [
          '**引擎与 API:** 据页面所述,使用 LiteRT-LM 和 llama.cpp(GGUF)引擎,提供兼容 OpenAI 和 Ollama 的 API 服务器,并可选择混合路由到云端。',
          '**费用与广告:** 免费安装,但 Play 标注“含广告”和“应用内购买”;购买内容能解锁什么并无说明。',
          '**更新与使用情况:** 版本 1.2.2,2026 年 12 月 25 日更新,需要 Android 8.0 及以上,下载量 1000+,54 条评分平均 3.5。',
          '**隐私与许可:** 隐私政策称提示词和回复从不上传,但列出了启动和模型事件、崩溃日志以及用于投放广告的大致位置;数据安全卡片写着“未收集数据”,同时又把位置列为可能共享。开发者页面没有链接源代码仓库,也未注明许可证。“Chaterminal”只是开发者名称,与同名的 GitHub 终端工具无关。',
          '**安装方式:** Google Play 商店。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自 Play 页面和开发者的隐私政策;PromptQuorum 没有在手机上测试 Mobile LM Server。完整说明见[Mobile LM Server 评测](/zh/power-local-llm/chaterminal-review)。',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM:内置模型的简单离线聊天',
        content:
          '**On Device LLM(Play 标题为“Local LLM”,开发方 Feather AI)是一款免费的 Android 聊天应用,内置七个模型,并带有可选的本地 API。**',
        items: [
          '**模型:** 内置七个模型,也可粘贴 GGUF 链接;下载默认来自 Hugging Face。未说明推理引擎。',
          '**本地 API:** 可选的兼容 OpenAI 的 API,端口 11434,默认关闭且无认证。',
          '**价格与更新:** 免费安装,据描述无广告。版本 1.0,2026 年 9 月 11 日更新(距 2026 年 12 月 26 日已 106 天,可能已无人维护),需要 Android 7.0 及以上(64 位),安装量 1K+。',
          '**隐私与许可:** Play 的数据安全卡片写着“未收集数据”,但隐私政策称 Firebase Analytics 会记录匿名事件,且其联系邮箱是占位符(SUPPORT@EXAMPLE.COM)。未找到公开源代码仓库。',
          '**安装方式:** Google Play 商店。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自 Play 页面和开发者的页面;PromptQuorum 没有在手机上测试 On Device LLM。完整说明见[On Device LLM 评测](/zh/power-local-llm/on-device-llm-review)。',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit：面向 Open WebUI 和自有接口的客户端',
        content:
          '**Conduit 是面向自建 Open WebUI 服务器的 Android 和 iPhone 客户端，也可直接连接兼容 OpenAI 的接口、Ollama、OpenRouter 和 Hermes 智能体。**',
        items: [
          '**后端：**Open WebUI、LibreChat（测试版）、直连兼容 OpenAI 的接口、Ollama、OpenRouter 和 Hermes 智能体；只有 iPhone 上的 Apple 设备端模型（iOS 26）在手机本机运行。',
          '**功能：**流式聊天、文件和图片附件、语音输入和语音通话模式、主屏幕小组件和分享菜单。',
          '**要求与价格：**据官网为 Android 7.0 或更高。Google Play 显示安装按钮、无价格，GitHub 发布页附有免费的 APK。',
          '**隐私与许可：**隐私政策称开发者没有任何后端接收你的内容；可选的推送中继只转发加密通知。源代码为 GPL-3.0。',
          '**安装途径：**Google Play，或 GitHub 发布页上的 APK。4.3.5 版发布于 2026 年 12 月 21 日；Play 页面显示下载量超过 5 万。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上内容来自 Play 页面、开发者官网、隐私政策和 GitHub 仓库；PromptQuorum 没有在手机上测试 Conduit。完整说明：[Conduit 评测](/zh/power-local-llm/conduit-review)。',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales：面向桌面和手机的智能体应用',
        content:
          '**Skales 是一款专有的 AI 智能体应用，支持 Windows、Mac、Linux、Android 和 iPhone；其手机应用可在 Google Play 获取。**',
        items: [
          '**功能：**据开发者介绍，这是一个用你选择的模型、借助工具和记忆来规划并执行多步任务的智能体。手机应用可独立运行，也可通过二维码经端到端加密的中继与桌面端配对；移动端页面称它还能在设备上运行模型。以上我们均未验证。',
          '**模型：**就 Skales 应用整体而言，开发者列出了免费试用模型、你自己的服务商密钥、Skales Local、Ollama 和 LM Studio；手机应用支持其中哪些，我们没有核实。',
          '**要求与价格：**据开发者称需要 Android 10 或更高。Skales 对个人使用、教育和不超过两人的企业免费；Google Play 页面（2026 年 12 月 26 日查看）显示手机应用可免费安装，下载量 1000+。',
          '**隐私与许可：**隐私声明把 Skales 描述为安装在本机的程序，而非云服务；在 Android 和 iOS 上，API 密钥保存在操作系统的安全存储中。许可为专有，源代码未公开，因此这些说法无法被独立审计。',
          '**安装途径：**Google Play。手机应用最近一次在 Google Play 更新于 2026 年 11 月 24 日（手机版 2.9.70）；桌面版 12.9.70 发布于 2026 年 11 月 24 日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上内容来自开发者官网、隐私声明、许可文本和 GitHub 仓库；PromptQuorum 没有在手机上测试 Skales。完整说明：[Skales 评测](/zh/power-local-llm/skales-review)。',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy：提供Android APK的封闭测试智能体工作区',
        content:
          '**Prefy是一款多模型智能体工作区，除Mac、Windows和Linux应用外，Android版以已签名APK或Chrome网页版的形式提供。**',
        items: [
          '**功能：**据开发方称，智能体共享一份可编辑的记忆、40多个连接器，并在发送、预订或付款之前设有审批步骤，与桌面应用和Telegram机器人同步。以上我们均未核实。',
          '**模型：**手机应用是该工作区的客户端。开发方列出Claude、Codex、Gemini、Grok、Cursor（现更名为Grok Build）和本地Ollama作为提供商，Ollama是针对桌面和Linux环境介绍的，因此在手机本机上运行模型并无文档说明。',
          '**要求与价格：**据开发方称需要Android 11或更高（包名com.prefy.app）。Prefy处于封闭测试阶段，含100条起始消息；公开价格在测试结束后公布。',
          '**隐私与许可：**隐私政策列出爱沙尼亚的Dear Innovations OÜ，并称提示词会发送给你所选的AI提供商。我们没有找到应用的公开源代码（GitHub上的MIT仓库只含参考文档），发给本地模型的提示词是否经过Prefy的服务器，没有说明。',
          '**安装途径：**从[prefy.com/download/android](https://prefy.com/download/android)下载已签名APK，或使用[cloud.prefy.com](https://cloud.prefy.com)的网页版；下载页没有链接Google Play商店页面。更新日志的最新条目日期为2026年12月13日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上内容来自开发方的官网、隐私政策和更新日志；PromptQuorum 没有在手机上测试 Prefy。完整说明：[Prefy评测](/zh/power-local-llm/prefy-review)。',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM：可连接电脑的本地 AI',
        content: '**Zero1LLM 是一款专有的本地 AI 应用，除 Windows、Mac 和 Linux 版外，Android 版已在 Google Play 上架。**',
        items: [
          '**功能：** 据 Play 页面介绍，可在手机上运行支持的模型、连接 Mac 或 PC 上的 Zero1LLM，或使用云端提供商，并支持带来源的网页搜索和文件附件。',
          '**价格：** 开发商称免费套餐包含移动应用；付费套餐每月 15 美元起。',
          '**隐私：** 政策称本地聊天保留在您的设备上；手机与电脑间中转的消息经开发商服务器，送达后删除，最迟三小时。',
          '**安装方式：** Google Play；页面显示 2026 年 12 月 23 日更新。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自 Play 页面以及开发商网站和隐私政策；PromptQuorum 没有在手机上测试 Zero1LLM。完整说明：[Zero1LLM 评测](/zh/power-local-llm/zero1llm-review)。',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo：使用自己 API 密钥和接口的聊天客户端',
        content:
          '**Kelivo 是 Android、iPhone 和桌面聊天客户端，连接你自己的 API 密钥和兼容 OpenAI 的接口，而不是在手机上运行模型。**',
        items: [
          '**后端：**自己的 API 密钥、用 ChatGPT、Grok 或 Kimi Code 账号登录，以及任何兼容 OpenAI 的接口（包括自托管模型）；Kelivo 自己不运行模型。',
          '**功能：**聊天支持网页搜索、MCP 服务器、技能、长期记忆、图片和文档输入、语音输入输出，以及让模型在手机上的 Linux 沙盒中编辑文件的工作区。',
          '**要求与价格：**据 README 为 Android 7.0 或更高。免费；APK 来自 GitHub 发布页，PromptQuorum 在 2026年12月26日 没有找到 Google Play 页面。',
          '**隐私与许可：**隐私政策称开发者不收集个人数据，也不使用分析 SDK；提示词会发送给你配置的服务商。已读取的政策文本早于多项功能。源代码为 AGPL-3.0。',
          '**安装途径：**GitHub 发布页上的 APK（arm64-v8a、armeabi-v7a 或 x86_64）。1.3.10 版发布于 2026年12月14日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上内容来自 README、GitHub 发布页和隐私政策；PromptQuorum 没有在手机上测试 Kelivo。 完整说明： [Kelivo 评测](/zh/power-local-llm/kelivo-review)。',
          },
        ],
      },
      synaplan: {
        id: 'synaplan',
        title: 'Synaplan：连接托管服务或自有服务器的手机客户端',
        content:
          '**Synaplan 的 Android 应用是 Synaplan 服务器的客户端：[默认连接开发商托管的服务](https://docs.synaplan.com/mobile-apps)（metadist data management GmbH），也可以改为连接你自己托管的实例。**',
        items: [
          '**你的文字发往哪里：**默认设置下，聊天内容和上传的文件会发送到开发商的托管服务。你可以把应用指向自己的服务器；之后文字是否离开该服务器，取决于那里设置的模型（通过 Ollama 在本地运行，或使用云服务商）。两个应用商店的介绍都没有提到在手机上运行的模型。',
          '**商店列出的功能：**针对自己的文件提问并附来源、知识文件夹、语音输入、实时语音对话和图片生成。',
          '**要求与价格：**免费安装，可选订阅通过 Google Play 扣费。',
          '**隐私与许可证：**根据开发者在 Google Play 填写的数据安全信息，应用可能收集包括个人信息在内的数据，并可能与第三方共享个人信息和消息；数据在传输中加密，可以申请删除。[服务器平台](https://github.com/metadist/synaplan)以 Apache 2.0 许可证发布。',
          '**安装方式：**[Google Play](https://play.google.com/store/apps/details?id=com.synaplan.app)，名称为 Synaplan: AI Chat & Knowledge。商店页面最近更新于2026年12月9日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自应用商店页面和开发商文档，查阅日期为2026年12月25日；PromptQuorum 没有在手机上测试过 Synaplan。详见 [Synaplan 评测](/zh/power-local-llm/synaplan-review)。',
          },
        ],
      },
      seekerclaw: {
        id: 'seekerclaw',
        title: 'SeekerClaw：使用云端模型或自有服务器的手机智能体',
        content:
          '**SeekerClaw 是一款开源 Android 应用，在手机上运行 AI 智能体，你通过 Telegram 或 Discord 给它发消息；[模型并不在手机上运行](https://github.com/sepivip/SeekerClaw#limits)。**',
        items: [
          '**文本发往哪里：**提示词和对话上下文会发送给你选择的模型提供商（Claude、OpenAI、xAI Grok、OpenRouter），或你自己的 OpenAI 兼容服务器；README 和更新日志提到了 Ollama。聊天消息经由 Telegram 或 Discord 传输。',
          '**设置顺序：**[README 的设置步骤](https://github.com/sepivip/SeekerClaw#get-started)从云端提供商开始，之后再到设置中添加自定义端点。端点表单要求 API 密钥不能为空，并提示使用 http:// 时密钥会以未加密方式发送。我们没有将该应用连接到任何服务器。',
          '**项目列出的功能：**手机工具、长期记忆、定时任务、网页搜索、技能，以及通过 MCP 使用的远程工具。可选的 Solana 钱包功能可能动用真实资金，README 说明交易无法撤销。',
          '**系统要求和价格：**arm64 架构的 Android 14 或更高版本，项目说明要求 4GB 以上内存，设置时需要 Telegram 机器人令牌。应用免费；模型提供商可能向你收费。README 称该应用为测试版。',
          '**隐私与许可证：**[隐私政策](https://seekerclaw.xyz/privacy.html)称开发者没有运行接收你数据的服务器；同时说明 Firebase Analytics 默认开启，可以关闭。[源代码](https://github.com/sepivip/SeekerClaw)采用 MIT 许可证。',
          '**安装方式：**[Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) 或 GitHub Releases 上的 APK。[2.4.0 版](https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0)发布于2026年11月30日；我们查到的最近一次提交日期为2026年12月25日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自 README、源代码、隐私政策和应用商店页面，查阅日期为2026年12月25日；PromptQuorum 没有在手机上测试过 SeekerClaw。详见 [SeekerClaw 评测](/zh/power-local-llm/seekerclaw-review)。',
          },
        ],
      },
      jenny: {
        id: 'jenny',
        title: 'Jenny：GitHub 版 APK 可使用自有模型服务器的手机智能体',
        content:
          '**Jenny 是一款免费开源的 Android AI 智能体，记忆和文件保存在手机上；[只有免费的 GitHub 版 APK 能使用你自己运行的模型服务器](https://jenny.flagdizero.com/docs/reference/local-models/)，例如 Ollama 或 LM Studio。**应用不附带任何模型。',
        items: [
          '**同一名称，两个版本：**[同名的 Google Play 应用](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=zh-CN)是订阅制，试用 3 天后按月付费。其[隐私政策](https://jenny.flagdizero.com/play/privacy/en/)称，请求会经由开发者的服务器和一个路由服务，发送给不保留数据的模型提供商。',
          '**文本发往哪里（GitHub 版）：**使用自有服务器或自己的 API 密钥时，你选择的模型提供商会收到消息、工具结果以及智能体读取的文件。[隐私页面](https://jenny.flagdizero.com/privacy/)称不存在 Jenny 账户或服务器。智能体使用搜索工具时，网页搜索会发往 Bing；应用每天向 GitHub 检查更新。',
          '**连接服务器之前：**[本地模型指南](https://jenny.flagdizero.com/docs/reference/local-models/)称，从手机经你的网络以 TLS 连接自有服务器的完整流程尚未在真机上验证。对于手机本身以外的地址，开发者建议使用 HTTPS。我们没有将该应用连接到任何服务器。',
          '**安全：**[安全模型](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/SECURITY.md)称 `python_exec` 不是沙箱，提示注入问题尚未解决，API 密钥以明文存储。',
          '**开发者列出的功能：**手机上的 Markdown 记忆、定时任务、根据聊天描述生成的小应用，以及在 Android 14 或更高版本上通过无障碍服务操作其他应用。',
          '**安装方式与许可证：**[GitHub 上的签名 APK](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)，约 82MB，需 Android 8 或更高版本，须手动安装（侧载）。APK 免费；托管模型提供商可能向你收费。代码采用 AGPL-3.0，名称和吉祥物除外。[3.1.0 版](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)发布于2026年12月18日；项目最近一次更新日期为2026年12月22日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自开发者文档、隐私政策、源代码仓库和应用商店页面，查阅日期为2026年12月25日；PromptQuorum 没有在手机上测试过 Jenny。详见 [Jenny 评测](/zh/power-local-llm/jenny-review)。',
          },
        ],
      },
      nobodywhoChat: {
        id: 'nobodywho-chat',
        title: 'NobodyWho Chat：仍会发送崩溃数据的离线聊天应用',
        content:
          '**NobodyWho Chat 是一款免费开源的安卓应用，在手机上运行下载的模型，应用商店中的名称为 [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)。**',
        items: [
          '**模型与功能：**[开发者文章](https://www.nobodywho.ai/posts/nobodywho-chat-app)列出的可在应用内下载的模型包括 Gemma 4、Ministral、Granite、LFM 和 Qwen。开发者还介绍了多模态模型的图片和音频输入、语音功能，以及部分模型的工具调用。应用读取的模型清单在查阅时提供约 0.5 至 3.8 GB 的聊天模型。',
          '**您的文本去向：**根据[隐私政策](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)，对话在手机上处理和保存。匿名崩溃报告以及部分会话的性能数据会发送给诊断服务 Sentry，内容包括错误类型、应用和系统版本、设备型号和所用模型名称，不包括您的消息。政策中没有说明可关闭这些报告的开关。Google Play 显示应用信息和性能数据会被收集，并可能被共享。',
          '**网页搜索：**默认关闭，需手动开启。开启后，简短的搜索词会发送给 DuckDuckGo、Brave Search 或 Mojeek，应用随后从相应网站加载结果页面。',
          '**要求与价格：**免费，无需账号，也没有订阅。在查阅的页面上未找到安卓系统要求；应用会[按设备内存筛选模型](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts)。App Store 页面列出的语言为英语、丹麦语、法语、葡萄牙语和西班牙语，不含中文。',
          '**许可与导入：**[应用代码](https://github.com/nobodywho-ooo/NobodyWho-Chat)以 EUPL-1.2 发布。README 和商店页面没有提到可导入自己的模型文件。',
          '**安装方式：**[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)。商店页面最近更新于2026年12月17日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自应用商店页面、代码仓库、隐私政策和开发者文章，查阅日期为2026年12月25日；PromptQuorum 没有在手机上测试过 NobodyWho Chat。详见 [NobodyWho Chat 评测](/zh/power-local-llm/nobodywho-chat-review)。',
          },
        ],
      },
      privateAiModels: {
        id: 'private-ai-models',
        title: 'Private AI Models（原名 Personal LLM）：免费版带广告的离线聊天应用',
        content:
          '**Private AI Models 原名 Personal LLM，是一款面向 Android 的免费应用，据开发者称开放模型直接在手机上运行，可在 [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) 获取。** 免费版会显示广告。',
        items: [
          '**模型与功能：** [官网](https://llm.chinesepowered.com/)和商店页面列出的模型目录包括 Qwen 3.5、Gemma 4、GLM 4.6V Flash 和 Ministral 3，还可通过网址加载任意 GGUF 文件。页面还介绍了在手机上检索所附 PDF、文本或 Markdown 文件、借助附加文件输入图片、设备端朗读和内置速度测试。',
          '**文本去向：** 根据[隐私政策（英文）](https://llm.chinesepowered.com/privacy.html)，对话保留在设备上，不会被收集；政策列出的例外是你主动举报的回答。模型从 Hugging Face 或 ModelScope 下载，这些服务会看到你的 IP 地址。匿名事件次数和清理后的错误信息发送给 PostHog，可在设置中关闭；购买记录由 RevenueCat 处理。',
          '**广告：** 免费版由 Google AdMob 投放广告。[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) 的数据安全部分称位置、应用活动及另外两类数据可能被共享，且数据无法删除。隐私政策则称，关闭使用统计会删除安装标识和未发送的统计。',
          '**系统要求与价格：** Android 7 或更高版本。模型下载大小为 0.8–6 GB，应用会显示模型是否适合你手机的内存。免费版带广告；可选的 Pro（订阅或一次性购买）可去除广告。',
          '**许可与运营方：** 我们未找到公开的源代码仓库。每个模型有各自的许可协议。隐私政策和[使用条款](https://llm.chinesepowered.com/terms.html)均未注明公司名称；Google Play 显示的开发者为 Chinese Powered Labs。',
          '**安装方式：** [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)。商店页面最近更新于 2026 年 12 月 23 日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '以上信息来自官网、商店页面、隐私政策和使用条款，读取于 2026 年 12 月 25 日；PromptQuorum 未安装或测试 Private AI Models。详见 [Private AI Models 介绍](/zh/power-local-llm/private-ai-models-review)。',
          },
        ],
      },
      androidFragmentation: {
        id: 'android-fragmentation',
        title: '安卓碎片化：存储、RAM 与后台限制',
        content:
          '**安卓碎片化给本地LLM应用带来三个实际问题：存储分区冲突、RAM 分配不一致，以及 OEM 激进的后台查杀策略。** 这三点在 Samsung、OnePlus、Pixel 和其他安卓 OEM 设备上都会影响模型的可靠性，而在 iOS 上不会出现这些情况。',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: '安卓碎片化意味着，一款本地LLM应用可能在某部手机上运行正常，却在另一部手机上推理到一半被结束——原因不在应用或模型，而是各厂商的后台查杀策略为了省电而终止了进程。每家安卓 OEM 对这些策略的定制各不相同——Pixel 最接近 AOSP 标准；据广泛报道，Samsung、OnePlus 和 Xiaomi 默认的后台查杀都更激进。',
          },
        ],
        items: [
          '**存储分区：** 安卓的 `/data/user/0/`（应用私有存储）和 `/sdcard/`（共享存储）是相互独立的分区。多数本地LLM应用把模型存放在私有应用存储中，不获取 root 权限就无法在文件管理器中浏览。如果想在 Maid 和 PocketPal AI 之间共享 GGUF 文件，必须先把它复制到共享位置。',
          '**RAM 分配：** 安卓不会给第三方应用保证的内存配额。系统需要内存时，会结束后台进程——包括推理进程。12 GB RAM 的手机余量更大。在8 GB RAM 的手机上，推理期间启动任何其他应用都可能将其打断。',
          '**Samsung One UI 后台查杀：**许多报告认为它是主流安卓厂商中最激进的之一（[dontkillmyapp.com](https://dontkillmyapp.com/samsung)）。进入“设置 → 设备维护 → 电池 → 后台使用限制 → 休眠应用”，手动把所有LLM应用从该列表中移除。同时点击应用图标，在最近任务列表中锁定它。',
          '**OnePlus OxygenOS 后台查杀：** 同样被广泛报道为后台限制严格（[dontkillmyapp.com](https://dontkillmyapp.com/oneplus)）。进入“设置 → 电池 → 电池优化”，找到该LLM应用并设为“不优化”。另外，在最近任务概览中锁定该应用。',
          '**Pixel（最接近 AOSP）：** 后台行为通常比这里列出的其他厂商更容易预测。对于很长的会话，仍建议将其排除在电池优化之外。',
          '**Xiaomi MIUI/HyperOS：**同样常被反映会积极结束后台应用。“省电模式”功能可能在生成中途终止推理。进入“设置 → 应用 → 应用管理 → [应用] → 省电策略 → 无限制”。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '不要依赖安卓的默认后台行为来运行任何本地LLM应用。在 Samsung 和 OnePlus 设备上，除非您在电池优化设置中明确将应用加入白名单，否则默认策略可能会打断长时间的推理会话。这是本指南中任何一款应用在回答中途停止的常见原因。',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: '侧载与 Termux 路径：安卓的优势',
        content:
          '**安卓的侧载和 Termux 生态让安卓用户能用到 iOS 上不存在的本地AI工具。** 这是2026年安卓与 iPhone 在本地AI使用上的一项实际差异。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux（直接在手机上运行的 Ollama API 服务器）可在安卓上使用；苹果 iOS 的沙盒机制不允许在 iPhone 上进行同等的 Termux 配置。',
          },
        ],
        items: [
          '**Termux：** 安卓应用中的 Linux 环境。请通过 F-Droid 安装（不要用 Play Store）。可运行 bash、Python、curl 以及几乎所有 Linux ARM64 二进制文件——包括 Ollama。iOS 上没有 Termux。',
          '**F-Droid 侧载：** 不通过 Google Play 安装应用——适用于 Maid、Termux 和其他开源本地AI工具。下载 F-Droid 客户端 APK，在安卓安全设置中启用“安装未知来源应用”，安装 F-Droid，然后无需 Google 账户即可安装 F-Droid 收录的任何应用。',
          '**ADB 侧载：** 高级用户可通过安卓调试桥（`adb install [app.apk]`）直接侧载 APK。这样可以安装在 Play Store 上有地区限制或已被下架的应用。只从项目官方发布页面安装 APK，并先核对开发者名称。',
          '**自定义 ROM 的优势：** LineageOS、GrapheneOS 和 CalyxOS 用户可以完全停用 Google Play，把 F-Droid + ADB 作为唯一的应用安装途径。iOS 上没有对应物。',
          '**通过 Termux 使用 llama.cpp 服务器模式：** 除了 Ollama，llama.cpp 本身也可以在 Termux 中编译并以服务器模式运行——提供另一种本地 API，部分用户更喜欢它，因为内存开销比 Ollama 更低。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Termux + Ollama 的配置也可以作为同一部手机上其他应用的本地 API 服务器。例如，支持 Ollama 的 Obsidian 社区 AI 插件或自定义的快捷指令式自动化，可以查询 `localhost:11434/api/generate`，在无网络的情况下运行 AI 任务——这是一种真正实用的主屏幕自动化模式。',
          },
        ],
      },
      allApps: {
        id: 'all-apps',
        title: '目录中的全部Android应用',
        content: '此表按类别列出所有已有 PromptQuorum 评测的Android应用。表格由目录自动生成，新评测的应用无需手动修改即可出现。点击名称可打开评测。',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        content: '**安卓本地LLM应用的多数故障，都来自四个本可避免的错误。**',
        items: [
          '**从 Google Play 安装 Termux。** Termux 称其 Google Play 版本为实验性构建，与 F-Droid 版本相比功能不全且存在缺陷，并建议大多数用户使用 F-Droid 或 GitHub 版本。运行 `pkg install ollama` 之前，请先从 F-Droid 或 GitHub 安装 Termux。',
          '**在 Samsung 上跳过电池优化白名单。** 据广泛报道，Galaxy 手机会积极结束后台进程（[dontkillmyapp.com](https://dontkillmyapp.com/samsung)）。除非明确将 Termux 或LLM应用加入白名单，否则较长的生成可能被后台查杀策略打断。',
          '**下载对设备来说过大的模型。** 7B Q4_K_M 模型（约4.7 GB）需要约6 GB 可用 RAM。在12 GB 手机上，再加上系统开销，已经很紧张。在8 GB 手机上，应用会在生成中途因内存不足被结束。10–12 GB 的设备请使用 Phi-4 Mini（3.8B，约2.5 GB）；8 GB 会很吃紧，因此 8 GB 及以下请使用 Qwen3 1.7B（约1.1 GB）。',
          '**以为存放在“下载”文件夹的模型可以被访问。** 多数本地LLM应用把模型文件存放在私有应用存储中（`/data/user/0/[app-package]/`），不获取 root 权限就无法从文件管理器浏览。如果您把 GGUF 下载到“下载”文件夹并指望应用自己找到，它是找不到的——请使用应用内置的导入功能，或在设置中指向正确的路径。',
          '**同时运行两个推理应用。** 每个应用都会把模型加载到内存中。12 GB 手机上两个 3B 模型只给系统留下约5 GB，会触发查杀。如果您同时使用 MLC Chat 和 PocketPal AI，请先关闭其中一个再打开另一个。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'MLC Chat GitHub 与文档——[github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)',
          'Maid GitHub（Mobile Artificial Intelligence）——[github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
          'PocketPal AI GitHub——[github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)',
          'Ollama 官方文档——[ollama.com](https://ollama.com)',
          'Termux 官方文档——[wiki.termux.com](https://wiki.termux.com)',
          'Snapdragon 8 Elite 技术文档——Qualcomm 开发者网络',
          'MediaTek Dimensity 9400 APU 规格——MediaTek 产品页面',
          'Google Tensor G4 芯片概览——Google 硬件文档',
          '安卓电池优化与后台进程限制——Android 开发者文档',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Pixel 9 Pro 能运行 7B 模型吗？',
            a: '可以，Pixel 9 Pro 有16 GB RAM——足以运行 7B Q4_K_M 模型（模型权重约4.7 GB），且系统内存仍有余量。这种用法请用 PocketPal AI 或 Maid 搭配 7B GGUF。预计响应会比小模型慢；若想要更快的响应，请选择 Phi-4 Mini（3.8B）。',
          },
          {
            q: '这些应用会使用 Snapdragon NPU 吗？',
            a: '取决于应用。MLC 的安卓文档描述了 MLC Chat 在 GPU 上运行，PocketPal AI 的 README 列出了 Qualcomm Hexagon 的 NPU 路径。本指南中的其他应用页面没有描述 NPU 的使用，请根据您的芯片查看各应用的文档。',
          },
          {
            q: '我能在 Samsung Galaxy S22 上运行本地AI吗？',
            a: '可以，8 GB RAM 版本即可。Galaxy S22 搭载 Snapdragon 8 Gen 1（部分地区为 Exynos 2200）。PocketPal AI 和 Maid 搭配 Qwen3 1.7B 或 SmolLM2 1.7B 是合理的起点。Phi-4 Mini（3.8B）可行，但在 8 GB RAM 上比较吃紧——请先关闭所有其他应用。MLC 的演示 APK 是为 Snapdragon 8 Gen 2 构建的，因此 MLC Chat 在 Snapdragon 8 Gen 1 上未经验证。',
          },
          {
            q: '运行本地AI需要给手机 root 吗？',
            a: '不需要。本指南中的6款应用都能在未 root 的安卓手机上运行。Termux 需要为 F-Droid 的 APK 启用“安装未知来源应用”，但这不等于 root。root 只与从文件管理器访问应用私有存储目录有关——推理本身并不需要。',
          },
          {
            q: '这些应用可以和 Termux 一起使用吗？',
            a: 'Ollama via Termux 是一套独立完整的配置——您在 Termux 中安装 Ollama，并通过 Termux 终端交互。其余5款应用（MLC Chat、Maid、Layla、Private AI、PocketPal AI）都是独立的安卓应用，不与 Termux 交互。高级用户两者并用：用 Termux 中的 Ollama 提供 API 访问，用 PocketPal AI 获得精致的聊天界面。',
          },
          {
            q: '它们如何应对安卓的后台限制？',
            a: '后台限制是安卓本地LLM应用最大的可靠性问题。除非在电池优化设置中明确将 Termux 加入白名单，否则 Ollama via Termux 容易受到 Samsung 和 OnePlus 后台查杀策略的影响。在 Pixel 上，后台行为通常更容易预测。在 Samsung One UI 上，请在“设备维护 → 电池 → 休眠应用”中手动将任何LLM应用加入白名单。',
          },
          {
            q: '我能把本地AI的输出分享到其他应用吗？',
            a: '可以，任何应用都行——复制 AI 的回复，粘贴到任何地方。',
          },
          {
            q: '哪款应用的模型存储处理得最好？',
            a: '按我们的编辑判断，PocketPal AI 最容易上手：其 README 介绍了在应用内从 Hugging Face 搜索并下载 GGUF 模型，或从本地存储添加模型。想通过文件系统手动管理 GGUF 文件的用户，Maid 更合适。MLC Chat 使用自有的编译模型格式（由 MLC LLM 构建），无法移植到其他应用。',
          },
          {
            q: '我能同时运行多个模型吗？',
            a: '只有当您的设备有足够的 RAM 同时容纳两个模型和安卓系统开销时才行。在16 GB 的 Pixel 9 Pro 上：两个 Phi-4 Mini 模型（每个2.5 GB）给安卓和其他应用留下约10 GB，可以容纳，但安卓仍可能结束后台应用。实际使用中，请先关闭一个应用再启动另一个。Ollama via Termux 通过单个 `ollama serve` 进程支持模型切换，一次加载一个模型。',
          },
          {
            q: '这些应用中有能在 iPhone 上使用的吗？',
            a: '部分可以。PocketPal AI、MLC Chat 和 Layla 也有 iOS 版本，但 Maid 仅支持安卓；通过 Termux 运行的本地 API 服务器（Ollama via Termux）由于苹果的应用沙盒机制，在 iOS 上无法实现。如果您使用 iPhone，请参阅[2026年苹果最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone)，其中介绍了 PocketPal AI、Private LLM、Locally AI、MLC Chat 以及已从 App Store 下架的 LLM Farm。',
          },
          {
            q: 'MLC Chat 是官方应用吗？如何在 Play Store 上辨别山寨克隆应用？',
            a: '官方 Android 版 MLC Chat 由 MLC AI 团队以 APK 形式提供，链接位于 MLC 的 Android 文档（[llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)），源代码在 [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)。文档没有给出 Google Play 链接，因此不要认为 Play Store 上同名或近似名称的应用是官方版本。该应用自2024年9月26日起未更新。对于本指南中在 Google Play 上架的应用，请确认页面显示的开发者与项目相符——PocketPal AI 的源代码在 [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)，Maid 的在 [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)。',
          },
          {
            q: 'Private LLM 有安卓版吗？',
            a: '开发者网站没有提到安卓版本：[Private LLM](https://privatellm.app) 面向 iPhone、iPad 和 Mac 提供（网站查看于 2026 年 12 月 26 日），我们的 [Private LLM 评测](/zh/power-local-llm/private-llm-review)列出的平台也相同。在安卓手机上，请使用本指南中的应用，例如 PocketPal AI、Maid、Layla 或 Private AI（名称相近的另一款应用）。',
          },
          {
            q: '这些安卓应用中哪些是开源的，代码在哪里？',
            a: '这些项目在 GitHub 上公开源代码，许可证以 2026 年 12 月 26 日各仓库显示的为准：[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) (MIT), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) (MIT), [MLC LLM](https://github.com/mlc-ai/mlc-llm), MLC Chat 背后的引擎 (Apache-2.0), [Conduit](https://github.com/cogwheel0/conduit) (GPL-3.0), [Kelivo](https://github.com/Chevey339/kelivo) (AGPL-3.0), [SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT), [Jenny](https://github.com/flagdizero/jenny-android-ai-agent) (AGPL-3.0), [NobodyWho Chat](https://github.com/nobodywho-ooo/NobodyWho-Chat) (EUPL-1.2), [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) (Apache-2.0), [Off Grid](https://github.com/off-grid-ai/OGAM) (MIT)和[SmolChat](https://github.com/shubham0204/SmolChat-Android) (Apache-2.0)。Google AI Edge Gallery、Off Grid 和 SmolChat 是 PromptQuorum 没有测试过的应用；请参阅我们的 [Google AI Edge Gallery 评测](/zh/power-local-llm/google-ai-edge-gallery-review)和 [Off Grid 评测](/zh/power-local-llm/off-grid-ai-review)。MLC LLM 仍在开发，但 MLC Chat 的安卓 APK 自2024年9月26日起未更新。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[2026年安卓本地AI：能做什么、不能做什么，以及我们收录的应用](/zh/power-local-llm/local-ai-on-android-guide)——本榜单背后的平台指南：能力图谱、RAM 与芯片限制，以及哪些功能无法离线使用。',
          '[安卓最佳离线听写应用](/zh/power-local-llm/best-offline-dictation-apps-for-android) — 可在手机上离线使用的语音转文字和语音输入应用。',
          '[安卓最佳本地 AI 个人助理](/zh/power-local-llm/best-local-ai-personal-assistants-for-android) — 在手机上处理任务和消息的本地 AI 应用。',
          '[安卓最佳本地文档对话应用](/zh/power-local-llm/best-local-chat-with-documents-apps-for-android) — 在手机上针对自己的文件提问的应用。',
          '[2026年苹果最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone)——iOS 对应篇：PocketPal AI、Private LLM、Locally AI、MLC Chat，以及 iPhone 上的推理格局。',
          '[如何在平板上运行AI：iPad 与安卓（2026）](/zh/power-local-llm/run-ai-on-tablet-ipad-android)——大屏幕下设备端运行与远程连接的对比，附平板专属建议。',
          '[移动端LLM模型：Phi-4 Mini、Gemma、SmolLM](/zh/power-local-llm/mobile-llm-models-phi4-gemma-smollm)——移动推理的模型选择指南：哪些模型适合4–16 GB 的手机。',
          '[本地LLM软件目录2026](/zh/directory)——完整的应用目录，涵盖适用于所有平台的桌面应用、服务器后端和前端。',
          '[Windows、Mac 和 Linux 上最易用的本地AI应用](/zh/power-local-llm/easiest-local-ai-app-windows-mac-linux)——桌面端对应篇：同样按易用性来对比应用。',
          '[2026年最佳本地LLM](/zh/local-llms/best-local-llms)——模型权威文章：各种硬件配置下该使用哪些开放权重模型。',
          '[ChatGPT Plus 的最佳开源替代方案](/zh/prompt-bites/best-open-source-alternatives-to-chatgpt-plus)——Open WebUI、LibreChat 和 Jan：与 ChatGPT Plus 的功能对比。',
          '[编程最佳 Qwen 模型](/zh/prompt-bites/best-qwen-model-for-coding)——通过 Termux + Ollama 在安卓上运行 Qwen3-Coder：可行性与配置。',
          '[安卓最佳本地LLM应用：快速推荐](/zh/prompt-bites/best-local-llm-apps-android)——只想知道该装哪款应用？快速对比 MLC Chat、Pocketpal 和 Termux + Ollama。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '安卓最佳本地LLM应用：6款私密应用对比',
      datePublished: '2026-05-08',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/zh/power-local-llm/best-local-llm-apps-android',
      inLanguage: 'zh',
      image: buildOgImageObject(OG_SLUG, 'zh'),
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
        sameAs: [
          '[www.linkedin.com/in/hanskuepper/](https://www.linkedin.com/in/hanskuepper/)',
          '[x.com/HansKuepperAPPs](https://x.com/HansKuepperAPPs)',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
      },
      'proficiencyLevel': 'Intermediate',
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Las mejores apps de LLM local para Android: 6 apps privadas comparadas',
    seoTitle: 'LLM local en Android: 6 apps privadas comparadas',
    intro:
      '**PromptQuorum no ejecutó estas apps para esta página; las recomendaciones siguen la ficha de la tienda, el README o la documentación de cada app. ⚠️ Según la documentación de Android de MLC, MLC Chat ejecuta los modelos en la GPU del teléfono, pero su APK de Android no recibe actualizaciones desde el 26 de septiembre de 2024 (más de dos años), así que puede estar sin mantenimiento: compruébalo antes de depender de ella. En nuestra opinión editorial, PocketPal AI es una opción equilibrada para la mayoría de usuarios: soporta cualquier modelo GGUF, descarga modelos de Hugging Face y tiene una interfaz nativa pulida. Ollama via Termux es el camino para usuarios avanzados — el ecosistema completo de Ollama (todos los modelos, API compatible con OpenAI, uso de herramientas) en tu teléfono, a costa de una configuración por terminal. Maid es la opción purista de código abierto: distribuida por F-Droid, utilizable completamente sin conexión con modelos locales, sin dependencia de Play Store e importación directa de GGUF. Layla es la opción amigable para principiantes con una selección curada de modelos. Private AI está pensada para quienes priorizan la privacidad, con una configuración sencilla y no técnica. Los usuarios de Android tienen una ventaja práctica sobre iPhone: el sideloading, Termux y la capacidad de instalar desde F-Droid dan acceso a herramientas que simplemente no están disponibles en iOS.** No todas las apps de esta página son gratuitas (Laria y la versión completa de Layla son de pago), y la mayoría de los modelos son modelos de pesos abiertos que se ejecutan en el teléfono; algunas apps también pueden conectarse a servicios en la nube. Seis apps de Android ejecutan modelos de lenguaje grandes en el teléfono en 2026, sin conexión una vez descargado un modelo: MLC Chat, Maid, Layla, Ollama via Termux, Private AI y PocketPal AI. Difieren en el uso de la GPU, la amplitud de la biblioteca de modelos y la integración con Android — y la mejor opción depende de si quieres ejecución en la GPU (MLC Chat), máxima flexibilidad de modelos (Ollama via Termux) o una interfaz nativa pulida (Layla o PocketPal AI). Esta guía compara las seis según su documentación, cubriendo los chipsets Snapdragon vs MediaTek vs Tensor G4, las realidades de la fragmentación de Android y cómo cada app gestiona el almacenamiento y los límites en segundo plano. MemoryAI se añadió después de la comparación principal. Laria, Mobile LM Server y On Device LLM se añadieron más tarde. Más listas para Android: [apps de dictado sin conexión](/es/power-local-llm/best-offline-dictation-apps-for-android), [asistentes personales de IA local](/es/power-local-llm/best-local-ai-personal-assistants-for-android) y [chat con tus documentos](/es/power-local-llm/best-local-chat-with-documents-apps-for-android); para una respuesta corta sobre qué app instalar primero, mira las [recomendaciones rápidas](/es/prompt-bites/best-local-llm-apps-android).',
    metaDescription:
      'Ejecuta un LLM local y privado en Android: PocketPal AI, Maid, Layla, Private AI, MLC Chat y Ollama con Termux, comparados según su documentación.',
    twitterDescription:
      'IA local en Android: PocketPal AI para la mayoría, Maid para GGUF, Ollama con Termux para expertos, MLC Chat en la GPU (sin actualización desde 2024).',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Qwen3 1.7B',
      'Qwen3 4B',
      'Llama 3.2 3B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM2 1.7B',
    ],
    current_hardware_mentioned: [
      'Snapdragon 8 Elite (Adreno GPU)',
      'Google Tensor G4',
      'MediaTek Dimensity 9400 APU',
    ],
    audience:
      'Usuarios de Android que quieren ejecutar modelos de IA localmente en su teléfono — sin APIs en la nube, sin suscripciones, sin enviar datos fuera del dispositivo. Abarca desde principiantes que instalan su primera app hasta usuarios avanzados que construyen pipelines de Termux + Ollama.',
    readTime: '14 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'apps de LLM local para Android',
    targetKeywords: [
      'best local llm apps android 2026',
      'run local ai android phone',
      'mlc chat android review',
      'ollama android termux',
      'pocketpal ai android',
      'offline ai android no internet',
    ],
    leadAnswerBlock:
      '**PocketPal AI es nuestra elección para la mayoría de usuarios Android: cualquier modelo GGUF, interfaz pulida, descargas desde Hugging Face. ⚠️ MLC Chat, la opción basada en la GPU, no recibe actualizaciones desde el 26 de septiembre de 2024 y puede estar sin mantenimiento: compruébalo.**',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor app para ejecutar IA local en Android en 2026?',
        answer:
          'PocketPal AI es nuestra elección para la mayoría de usuarios: amplio soporte GGUF, interfaz pulida y descargas desde Hugging Face. Según la documentación de Android de MLC, MLC Chat ejecuta los modelos en la GPU del teléfono, pero su APK de Android no recibe actualizaciones desde el 26 de septiembre de 2024 y puede estar sin mantenimiento. Ollama via Termux ofrece el ecosistema Ollama completo incluyendo uso de herramientas y una API compatible con OpenAI. PromptQuorum no ejecutó estas apps para esta página; las recomendaciones siguen la ficha de la tienda, el README o la documentación de cada app.',
        bullets: [
          'MLC Chat — se ejecuta en la GPU del teléfono, según la documentación de Android de MLC. Solo APK, sin actualización de la app desde el 26 de septiembre de 2024 (puede estar sin mantenimiento).',
          'PocketPal AI — nuestra elección para la mayoría: soporte GGUF, interfaz pulida, integración con Hugging Face.',
          'Ollama via Termux — para usuarios avanzados: ecosistema Ollama completo, uso de herramientas, API compatible con OpenAI en el dispositivo.',
          'Maid — la opción de código abierto: distribución F-Droid, sin dependencia de Google Play, importación GGUF directa via gestor de archivos.',
          'Layla — para principiantes: descargas de modelos curados, incorporación sencilla, sin terminal requerido.',
          'Private AI — pensada para usuarios que priorizan la privacidad: chat en el dispositivo y configuración sencilla.',
          'Ventaja Android: Termux, F-Droid y sideloading desbloquean herramientas no disponibles en iOS — Ollama via Termux no tiene equivalente en iPhone.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Tabla comparativa', anchor: '#comparison-table' },
      { label: '¿Qué app deberías elegir?', anchor: '#which-app' },
      { label: 'Comparativa de chipsets: Snapdragon vs MediaTek vs Tensor', anchor: '#chipsets' },
      { label: 'MLC Chat', anchor: '#mlc-chat' },
      { label: 'Maid', anchor: '#maid' },
      { label: 'Layla', anchor: '#layla' },
      { label: 'Ollama via Termux', anchor: '#ollama-termux' },
      { label: 'Private AI', anchor: '#private-ai' },
      { label: 'PocketPal AI', anchor: '#pocketpal-ai' },
      { label: 'MemoryAI: chat sin conexión con memoria editable', anchor: '#memoryai' },
      { label: 'Laria: asistente de pago con modelos locales y en la nube', anchor: '#laria' },
      { label: 'Mobile LM Server: servidor API local en tu teléfono', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: chat sin conexión sencillo con modelos integrados', anchor: '#on-device-llm' },
      { label: 'Conduit: cliente para Open WebUI y tus propios endpoints', anchor: '#conduit' },
      { label: 'Skales: app de agente para escritorio y móvil', anchor: '#skales' },
      { label: 'Prefy: espacio de agentes en beta cerrada con APK de Android', anchor: '#prefy' },
      { label: 'Zero1LLM: IA local conectada al ordenador', anchor: '#zero1llm' },
      { label: 'Kelivo: cliente de chat para tus propias claves de API y endpoints', anchor: '#kelivo' },
      { label: 'Synaplan: cliente móvil para el servicio alojado o tu propio servidor', anchor: '#synaplan' },
      { label: 'SeekerClaw: agente en el móvil con modelo en la nube o tu propio servidor', anchor: '#seekerclaw' },
      { label: 'Jenny: agente en el móvil cuya APK de GitHub puede usar tu propio servidor de modelos', anchor: '#jenny' },
      { label: 'NobodyWho Chat: chat sin conexión que aun así envía datos de fallos', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (antes Personal LLM): chat sin conexión con anuncios en la versión gratis', anchor: '#private-ai-models' },
      { label: 'Fragmentación Android: almacenamiento, RAM y límites en segundo plano', anchor: '#android-fragmentation' },
      { label: 'Rutas de sideload y Termux', anchor: '#sideload-paths' },
      { label: 'Todas las apps de Android del directorio', anchor: '#all-apps' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'La presentación cubre: 6 apps de LLM local para Android comparadas, comparativa de chipsets (Snapdragon 8 Elite vs Tensor G4 vs MediaTek Dimensity 9400), guía de selección de app por caso de uso, soluciones a los límites en segundo plano de Android y 6 errores comunes a evitar. Descarga el PDF como tarjeta de referencia de IA local para Android.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Según la documentación de Android de MLC, MLC Chat ejecuta los modelos en la GPU del teléfono.** La propia app no recibe actualizaciones desde el 26 de septiembre de 2024 y puede estar sin mantenimiento: compruébalo antes de depender de ella.',
          '**En nuestra opinión editorial, PocketPal AI es la opción para la mayoría de usuarios de Android.** Soporta el ecosistema GGUF completo, se integra con Hugging Face para descargar modelos y tiene una interfaz nativa móvil pulida.',
          '**Ollama via Termux lleva a Android el ecosistema completo de Ollama y una API local compatible con OpenAI.** No es la única app de aquí con API local (Mobile LM Server y On Device LLM también anuncian una), pero es la vía a toda la biblioteca de modelos de Ollama y al uso de herramientas.',
          '**Maid es la opción F-Droid / sin Google.** Sin dependencia de Play Store, sin cuenta de Google requerida e importación GGUF directa desde el gestor de archivos. Adecuada para usuarios de Android que evitan los servicios de Google.',
          '**MemoryAI es la opción para documentos, una memoria editable o un niño que usa el teléfono.** Es gratuita y offline, añade un Kid Mode con PIN e importación GGUF y Google Play lista la compilación 1.0.94.',
          '**Laria es la opción de pago para tener modelos locales y endpoints en la nube en una sola app.** Cuesta 3,99 $ en la tienda de EE. UU. (26 de diciembre de 2026) y la página del desarrollador muestra contenido de ejemplo explícito.',
          '**Mobile LM Server es la opción para una API estilo OpenAI u Ollama en el teléfono.** Se instala gratis, con anuncios y compras integradas, y su política de privacidad y su ficha de seguridad de los datos difieren en la ubicación.',
          '**On Device LLM es un chat sin conexión sencillo y gratuito con siete modelos integrados.** Es una app en versión 1.0 con más de 1000 instalaciones, sin actualizaciones desde el 11 de septiembre de 2026 y sin repositorio de código público localizado.',
          '**Los límites en segundo plano de Android son el mayor problema de usabilidad.** Según numerosos informes, Android elimina agresivamente los procesos en segundo plano en la mayoría de ROMs de fabricantes (especialmente Samsung, OnePlus y Xiaomi). Las apps que realizan inferencia activa necesitan estar fijadas en la bandeja de apps recientes o configuradas en los ajustes de optimización de batería para evitar interrupciones durante la generación.',
          '**El almacenamiento de modelos es el segundo mayor problema de Android.** Cada modelo GGUF ocupa 1–8 GB. La división de Android entre particiones de almacenamiento interno significa que los modelos deben almacenarse en el directorio privado de la app o en una ubicación configurada específicamente — no en "Descargas" para la mayoría de apps.',
          '**La ventaja de Android es real: Termux y el sideloading desbloquean herramientas sin equivalente en iOS.** Ollama via Termux no es posible en iPhone. Las apps de F-Droid y el sideloading con ADB dan a los usuarios de Android acceso a apps que Google Play puede no incluir.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Modelo recomendado para Android de 12 GB:** Phi-4 Mini (3.8B, ~2.5 GB en Q4_K_M).',
          '**Modelo recomendado para Android de 8 GB:** Qwen3 1.7B o SmolLM2 1.7B; Gemma 3 1B para dispositivos muy limitados.',
          '**RAM mínima para modelos 3B:** 6 GB de RAM del dispositivo. Por debajo de 6 GB, usa modelos de 1.7B.',
          '**Play Store vs F-Droid:** Layla, PocketPal AI y Private AI están en Google Play. MLC Chat se descarga como APK desde la documentación de Android de MLC. Maid está en Google Play, GitHub y F-Droid. Ollama via Termux funciona mejor con Termux de F-Droid o GitHub.',
          '**¿Solo quieres una respuesta rápida sobre qué app instalar?** Consulta los [picks rápidos de apps LLM para Android](/es/prompt-bites/best-local-llm-apps-android) — MLC Chat, Pocketpal y Termux + Ollama en breve.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa',
        content:
          '**Esta comparación sigue la ficha de la tienda, el README o la documentación de cada app; PromptQuorum no ejecutó las apps ni midió su velocidad.** La documentación de Android de MLC describe la ejecución en GPU para MLC Chat; el README de PocketPal AI menciona rutas CPU, GPU (OpenCL en Qualcomm Adreno para Android) y NPU (Qualcomm Hexagon).',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Según la documentación de Android de MLC, MLC Chat se ejecuta en la GPU del teléfono, pero su APK de Android no recibe actualizaciones desde el 26 de septiembre de 2024.',
          },
        ],
        columns: ['App', 'Fuente de instalación', 'Ideal para'],
        rows: [
          {
            'App': '[MLC Chat](https://llm.mlc.ai)',
            'Fuente de instalación': 'APK',
            'Ideal para': 'Chat en la GPU (APK instalado a mano)',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Fuente de instalación': 'Google Play, GitHub, F-Droid',
            'Ideal para': 'Usuarios de código abierto / F-Droid, acceso GGUF completo',
          },
          {
            'App': '[Layla](https://www.layla-network.ai)',
            'Fuente de instalación': 'Google Play',
            'Ideal para': 'Principiantes, descargas de modelos curados',
          },
          {
            'App': '[Ollama via Termux](https://ollama.com)',
            'Fuente de instalación': 'Termux (F-Droid, GitHub)',
            'Ideal para': 'Usuarios avanzados, acceso a API, uso de herramientas',
          },
          {
            'App': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Fuente de instalación': 'Google Play',
            'Ideal para': 'Usuarios que priorizan la privacidad',
          },
          {
            'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Fuente de instalación': 'Google Play',
            'Ideal para': 'La mayoría de usuarios — interfaz pulida + ecosistema GGUF completo',
          },
          {
            'App': '[MemoryAI](/es/power-local-llm/memoryai-review)',
            'Fuente de instalación': 'Google Play',
            'Ideal para': 'Documentos, memoria editable, Kid Mode',
          },
          {
            'App': '[Laria](/es/power-local-llm/laria-review)',
            'Fuente de instalación': 'Google Play',
            'Ideal para': 'Modelos locales y endpoints en la nube (app de pago)',
          },
          {
            'App': '[Mobile LM Server](/es/power-local-llm/chaterminal-review)',
            'Fuente de instalación': 'Google Play',
            'Ideal para': 'Servidor API local en el teléfono (anuncios, compras integradas)',
          },
          {
            'App': '[On Device LLM](/es/power-local-llm/on-device-llm-review)',
            'Fuente de instalación': 'Google Play',
            'Ideal para': 'Chat sin conexión (sin actualizaciones desde 11 sep 2026)',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '¿Qué app deberías elegir?',
        content:
          '**La app correcta depende del chipset de tu dispositivo y de cuánto valoras la personalización frente a la simplicidad.** Los usuarios de Android se dividen marcadamente entre quienes quieren una experiencia nativa pulida (PocketPal AI, Layla) y quienes quieren máximo control (Ollama via Termux, Maid). A diferencia de iPhone, Android permite ambas. Para comprender mejor cómo los tamaños de modelos se relacionan con los requisitos de RAM en diferentes dispositivos, consulta la [guía de requisitos de VRAM →](/local-llms/how-much-vram-local-llm).',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Elige MLC Chat si quieres ejecución en la GPU del teléfono y aceptas instalar a mano un APK sin actualizaciones desde septiembre de 2024. Elige PocketPal AI si quieres una app versátil con amplio soporte de modelos GGUF y una interfaz pulida. Elige Ollama via Termux si quieres una API de IA local completa en tu teléfono y te sientes cómodo con un terminal. Elige Maid si quieres una opción completamente de código abierto, distribuida por F-Droid, sin dependencia de Google. Elige Layla si eres nuevo en IA local y quieres descargas de modelos curados. Elige Private AI si la privacidad de datos y los permisos mínimos son tu principal preocupación.',
          },
        ],
        items: [
          '**Teléfono Snapdragon:** Según la documentación de Android de MLC, el APK de demostración está compilado para el Samsung S23 (Snapdragon 8 Gen 2). Empieza con MLC Chat solo si aceptas instalar a mano un APK sin actualizaciones desde septiembre de 2024; si no, empieza con PocketPal AI. Si necesitas modelos que no están en la biblioteca de MLC Chat, añade PocketPal AI como tu segunda app — cubre el ecosistema GGUF completo.',
          '**Cualquier Android, personalización primero:** Ollama via Termux + un front-end de chat conectado al servidor Ollama local es una configuración capaz. Requiere ~30 minutos de trabajo en terminal pero da acceso a API compatible con OpenAI, uso de herramientas y toda la biblioteca de modelos de Ollama.',
          '**Teléfono sin Google / privacidad:** Maid desde F-Droid. Sin dependencia de Play Services.',
          '**Documentos, una memoria editable o un niño que usa el teléfono:** MemoryAI. Gratuita y offline, con Kid Mode protegido con PIN; las tiendas indican 4 GB de RAM o más.',
          '**Modelos locales y endpoints en la nube en una app de pago:** Laria. Lee antes las notas sobre contenido y clasificación por edad.',
          '**Una API local estilo OpenAI u Ollama en el teléfono:** Mobile LM Server. Cuenta con anuncios y compras integradas.',
          '**Un chat sin conexión sencillo y gratuito con modelos integrados:** On Device LLM. Es una app en versión 1.0 sin actualizaciones desde el 11 de septiembre de 2026, por lo que podría estar sin mantenimiento.',
          '**Teléfono con 8 GB de RAM:** PocketPal AI o Maid con Qwen3 1.7B o SmolLM2 1.7B.',
          '**Samsung Galaxy (cualquier modelo):** Ten en cuenta la eliminación agresiva de procesos en segundo plano de Samsung. Fija la app de IA en la bandeja de recientes y añádela en el exclusivo de Cuidado del dispositivo → Batería → Apps en modo sueño para evitar interrupciones durante la inferencia.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si tienes un teléfono Snapdragon y principalmente quieres chat sin conexión, ejecuta tanto MLC Chat como PocketPal AI (para trabajo más extenso con modelos no disponibles en la biblioteca de MLC Chat). Son apps independientes, así que puedes instalar ambas.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Comparativa de chipsets: Snapdragon vs MediaTek vs Tensor',
        content:
          '**El chipset de tu teléfono determina qué rutas de GPU y NPU puede usar una app.** Snapdragon, MediaTek Dimensity y Google Tensor usan software de GPU y de motor de IA distinto, así que consulta el README o la ficha de la tienda de una app para ver los chips que menciona. PromptQuorum no midió ningún chipset para esta página.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Según la documentación de Android de MLC, el APK de demostración está compilado para el Samsung S23 (Snapdragon 8 Gen 2) y requiere un teléfono físico con GPU móvil.',
          },
        ],
        columns: ['Chipset', 'Se encuentra en'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Se encuentra en': 'Galaxy S25 series, OnePlus 13, Xiaomi 15 Pro',
          },
          {
            'Chipset': 'Google Tensor G4',
            'Se encuentra en': 'Serie Pixel 9',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Se encuentra en': 'Oppo Find X8 Pro, Vivo X200 Pro',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Se encuentra en': 'Galaxy S24 Ultra, OnePlus 12',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Aviso: la app MLC Chat no recibe actualizaciones desde el 26 de septiembre de 2024 (hace más de dos años), por lo que puede estar sin mantenimiento; compruébalo antes de depender de ella. La documentación de MLC no la ofrece en Google Play, solo como APK.** **MLC Chat (Machine Learning Compilation Chat) es la app de Android del proyecto MLC LLM.** Desarrollada por el equipo de MLC AI, compila modelos usando el framework MLC LLM y los ejecuta en la GPU del móvil; su documentación de Android no describe uso del NPU.',
        items: [
          '**Biblioteca de modelos:** Curada — MLC Chat incluye un conjunto de modelos precompilados optimizados para móvil. La importación de modelos personalizados está disponible pero requiere la cadena de herramientas de compilación de MLC — no es un proceso de un solo toque.',
          '**Uso de la GPU:** se ejecuta en la GPU móvil según la documentación de Android de MLC; no hay ninguna ruta NPU documentada.',
          '**Ruta de instalación:** APK desde la documentación de Android de MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), no Google Play. El APK de demostración es de septiembre de 2024 y la documentación indica que está compilado para el Samsung S23 con Snapdragon 8 Gen 2. Código fuente en [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). El APK de Android más reciente en el [repositorio de versiones binarias](https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024) de MLC se publicó el 26 de septiembre de 2024; el repositorio del código fuente sigue recibiendo commits (el último, el 12 de diciembre de 2026), pero no se ha publicado un APK de Android más reciente.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Los modelos de MLC Chat se convierten al formato propio de MLC y se integran en la app. Para un modelo fuera de su biblioteca (por ejemplo, un Mistral Small ajustado o un modelo específico de dominio), la documentación de Android de MLC describe cómo convertir el modelo y compilar tu propia app; PocketPal AI y Maid cargan un archivo GGUF directamente.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid es la app de LLM local para Android completamente de código abierto — construida con React Native, usando llama.cpp como backend de inferencia e instalable sin Google Play desde GitHub o F-Droid.** Soporta importación directa de GGUF desde el gestor de archivos.',
        items: [
          '**Biblioteca de modelos:** Según el README, cualquier archivo de modelo GGUF puede cargarse desde el almacenamiento local.',
          '**Calidad de interfaz:** Editor de prompts del sistema, controles de temperatura y gestión básica del historial de chat presentes.',
          '**Fiabilidad sin conexión:** Los límites en segundo plano de ROMs de fabricantes (Samsung, OnePlus) siguen aplicando.',
          '**Almacenamiento:** Carga archivos GGUF desde el almacenamiento local, según el README.',
          '**Ruta de instalación:** Google Play (ficha actualizada el 2 de septiembre de 2026), releases de GitHub (versión 3.0.0, 10 de marzo de 2026) y F-Droid, cuya ficha aún muestra la versión anterior 2.0.4 de abril de 2025. Código fuente en [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). El último commit es del 29 de octubre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si estás en GrapheneOS o una versión de Android sin Google, Maid no tiene dependencia de Google Play Services. Descarga el APK actual desde la página de releases de GitHub y haz sideload con ADB, o usa el cliente F-Droid (su ficha aún muestra la versión anterior 2.0.4).',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla es una app de LLM local para Android pensada para principiantes: durante la configuración eliges un uso (Basic, Assistant, Friend, Roleplay, Image generation, Cloud o Expert) y Layla se configura para él, según su página de descarga.**',
        items: [
          '**Biblioteca de modelos:** Layla sugiere modelos durante la configuración; su web describe cargar tu propio archivo GGUF y ejecutar modelos GGUF, LiteRT-LM y ExecuTorch con control sobre las cuantizaciones y los samplers.',
          '**Almacenamiento:** Layla gestiona el almacenamiento de modelos internamente.',
          '**Ruta de instalación:** Google Play Store, como compra única (sin suscripción); la [página de descargas](https://www.layla-network.ai/download) del desarrollador también ofrece un APK directo gratuito con funciones limitadas.',
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux es una vía para tener una API local completa compatible con OpenAI en Android, con uso de herramientas, llamadas a funciones y la posibilidad de conectar otras apps a un modelo que se ejecuta localmente.** La configuración lleva 20–30 minutos y exige soltura con el terminal, pero el resultado es el mismo ecosistema Ollama que se usa en Mac y Linux, ahora en un teléfono. Otras apps citadas aquí, como Mobile LM Server y On Device LLM, también ofrecen una API local con una configuración más sencilla.',
        numberedItems: [
          'Instala Termux desde F-Droid o GitHub en lugar de Google Play: Termux describe su compilación de Google Play como experimental, con funciones que faltan y errores en comparación con la compilación de F-Droid.',
          'En Termux: `pkg update && pkg install curl`',
          'Instala Ollama: `pkg install ollama` — instala el paquete Ollama del repositorio de Termux.',
          'Descarga un modelo: `ollama pull qwen3:1.7b` o `ollama pull phi4-mini`.',
          'Inicia el servidor: `ollama serve` (mantenlo ejecutándose en una sesión de Termux o usa un widget en segundo plano).',
          'Interactúa via Termux: `ollama run phi4-mini` — o conecta cualquier app que soporte un endpoint compatible con OpenAI en `http://localhost:11434`.',
        ],
        items: [
          '**Biblioteca de modelos:** La biblioteca completa de modelos de Ollama está disponible via `ollama pull [nombre-del-modelo]`.',
          '**Uso de la GPU:** El paquete `ollama` de Termux se compila con un backend Vulkan ([script de compilación](https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh)); que use la GPU de tu teléfono depende del chip y del controlador, y PromptQuorum no lo ha probado.',
          '**Uso de herramientas y llamadas a funciones:** Soportado a través de la API de Ollama, según la documentación de Ollama. Conecta cualquier frontend capaz de uso de herramientas a localhost:11434.',
          '**Fiabilidad en segundo plano:** Problemática en Samsung y OnePlus sin lista blanca de optimización de batería. Crea un acceso directo de Termux:Widget para `ollama serve` y fija Termux en la bandeja de recientes. Samsung One UI requiere deshabilitar explícitamente "Apps en modo sueño" para Termux.',
          '**Ruta de instalación:** Termux desde F-Droid, luego `pkg install ollama`.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux en un teléfono probablemente será más lento que Ollama en un escritorio con GPU dedicada, porque un teléfono tiene mucha menos memoria y capacidad de cálculo. Úsalo por conveniencia (API de bolsillo sin conexión, consultas rápidas lejos del escritorio) no por rendimiento. Para calidad de modelos grandes en móvil, la conexión remota a una máquina doméstica que ejecuta Ollama via Open WebUI en Chrome sigue siendo la mejor opción.',
          },
          {
            type: 'tip',
            text: 'Instala el complemento Termux:Widget y crea un acceso directo de un solo toque que ejecute `ollama serve`. Esto te permite iniciar el servidor de Ollama desde el widget de la pantalla de inicio de Android sin abrir Termux. Una vez sirviendo, cualquier app configurada para usar `localhost:11434` se conecta automáticamente.',
          },
        ],
      },
      privateAI: {
        id: 'private-ai',
        title: 'Private AI',
        content:
          '**Private AI es una app de LLM local para Android pensada para usuarios preocupados por la privacidad que quieren inferencia en el dispositivo y una configuración sencilla.** Aquí no se cita ninguna auditoría independiente de su comportamiento de red, así que revisa la ficha de Seguridad de los datos y la lista de permisos en Google Play antes de confiarle texto sensible.',
        items: [
          '**Biblioteca de modelos:** Conjunto curado de modelos.',
          '**Uso sin conexión:** Pensada para funcionar sin conexión una vez descargado el modelo; compruébalo en modo avión en tu teléfono.',
          '**Permisos:** Revisa la lista de permisos en Google Play antes de instalar; puede cambiar con las actualizaciones.',
          '**Ruta de instalación:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si trabajas con texto profesional sensible — borradores legales, notas médicas, contenido empresarial confidencial — lee primero la ficha de Seguridad de los datos y los permisos de Private AI y sigue las normas de tu organización. Para productividad general, en nuestra opinión editorial, PocketPal AI encaja mejor.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**En nuestra opinión editorial, PocketPal AI es la opción para la mayoría de usuarios de Android en 2026.** Combina el ecosistema completo de modelos GGUF (cualquier modelo de Hugging Face), aceleración GPU y una interfaz nativa móvil pulida.',
        items: [
          '**Biblioteca de modelos:** Ecosistema GGUF completo — navega y descarga directamente desde Hugging Face dentro de la app, o importa archivos GGUF locales. Cubre la misma amplitud que Maid añadiendo una interfaz de descubrimiento curada.',
          '**Uso de la GPU y del NPU:** El README menciona rutas CPU, GPU (OpenCL en Qualcomm Adreno para Android) y NPU (Qualcomm Hexagon) con respaldo; la ruta que se usa depende del teléfono y del modelo.',
          '**Calidad de interfaz:** Navegación por gestos, gestión de conversaciones, editor de prompts del sistema, benchmarking de modelos y un panel de ajustes por modelo. Construida con React Native + llama.rn.',
          '**Almacenamiento:** Los modelos se descargan dentro de la app o se añaden desde el almacenamiento local, según el README.',
          '**Ruta de instalación:** Google Play Store. Código fuente en [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'La herramienta de benchmarking de modelos dentro de la app de PocketPal AI (ejecuta un prompt corto y mide tok/seg) es útil para comparar tamaños de modelos en tu teléfono específico. Ejecútala en Phi-4 Mini, Qwen3 1.7B y Qwen3 4B para encontrar el techo de velocidad práctico de tu dispositivo antes de comprometerte con un modelo para uso diario.',
          },
        ],
      },
      memoryAI: {
        id: 'memoryai',
        title: 'MemoryAI: chat sin conexión con memoria editable',
        content:
          '**MemoryAI es una app de chat gratuita y sin conexión para Android, con preguntas sobre documentos, una memoria editable en el dispositivo y un Kid Mode protegido con PIN.**',
        items: [
          '**Biblioteca de modelos:** los modelos se descargan dentro de la app (de 0,3 a 4 GB cada uno) y se pueden importar archivos GGUF propios desde Hugging Face. Usa dos motores de inferencia: llama.cpp y LiteRT de Google.',
          '**Funciones:** preguntas sobre documentos, una memoria de agente que puedes abrir, editar y borrar, voz manos libres (según el manual del desarrollador, el dictado de Android puede funcionar en línea) y lectura en voz alta, comprensión de imágenes con modelos de visión y un Kid Mode bloqueado tras un PIN de madre o padre.',
          '**Requisitos y precio:** Android 9+, 4 GB de RAM o más. Gratuita, sin anuncios, suscripciones ni compras dentro de la app.',
          '**Privacidad y licencia:** según el desarrollador, el chat, los documentos y los recuerdos se quedan en el dispositivo tras la descarga del modelo. La app envía eventos de uso e informes de fallos (sin contenido del chat, según el desarrollador).',
          '**Instalación:** Google Play Store (más de 5000 descargas). Se lanzó por primera vez el 30 de marzo de 2026, así que es una app joven. Google Play lista la versión 1.0.94 (actualizada el 24 de diciembre de 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de las fichas de las tiendas, la política de privacidad y el desarrollador, que revisó nuestro texto; PromptQuorum no ha probado MemoryAI en un teléfono. Notas completas: [análisis de MemoryAI](/es/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: asistente de pago con modelos locales y en la nube',
        content:
          '**Laria es un asistente de Android de pago que combina modelos locales descargables con endpoints en la nube opcionales.**',
        items: [
          '**Modelos y endpoints:** descarga modelos locales (Gemma, Granite, Qwen, Phi, SmolLM, Mistral y otros, en versiones LiteRT, ONNX y GGUF, según el desarrollador) y también puede conectarse a endpoints en la nube y de servidor como OpenAI, Anthropic, Gemini, OpenRouter, Ollama y LM Studio, así que no todo se queda en el teléfono.',
          '**Funciones:** chat con entrada de imagen y voz. Las puntuaciones de modelos de la página del desarrollador salen de sus propias pruebas, no de las nuestras.',
          '**Precio y actualización:** instalación de pago (3,99 $ en la Play Store de EE. UU. el 26 de diciembre de 2026; los precios en tu país pueden variar; otros países tienen precio local). Última actualización el 24 de diciembre de 2026, más de 1000 descargas. No se publica número de versión.',
          '**Privacidad y contenido:** el aviso de privacidad del desarrollador dice que no se recopila nada con un modelo local, pero la ficha de seguridad de los datos de Play también indica la ubicación como posiblemente compartida. Las respuestas de ejemplo de la página de modelos del desarrollador incluyen textos de acompañante sexualmente explícitos, y Play muestra una clasificación Teen.',
          '**Instalación:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la ficha de Play y de las páginas del desarrollador; PromptQuorum no ha probado Laria en un teléfono. Notas completas: [análisis de Laria](/es/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: servidor API local en tu teléfono',
        content:
          '**Mobile LM Server (título en Play «Mobile LM Server: LM Studio AI») ejecuta modelos en el teléfono y ofrece un servidor API compatible con OpenAI y Ollama.**',
        items: [
          '**Motores y API:** motores LiteRT-LM y llama.cpp (GGUF), un servidor API compatible con OpenAI y Ollama y enrutamiento híbrido opcional a la nube, según la ficha.',
          '**Coste y anuncios:** instalación gratuita, pero Play la marca con «Contiene anuncios» y «Compras dentro de la aplicación»; lo que desbloquean las compras no está documentado.',
          '**Actualización y alcance:** versión 1.2.2, actualizada el 25 de diciembre de 2026, Android 8.0+, más de 1000 descargas, valoración de 3,5 con 54 opiniones.',
          '**Privacidad y licencia:** la política de privacidad dice que los prompts y las respuestas nunca se suben, pero cita eventos de inicio y de modelo, registros de fallos y la ubicación aproximada para mostrar anuncios; la ficha de seguridad de los datos dice «No se recopilan datos», aunque indica la ubicación como posiblemente compartida. La página del desarrollador no enlaza ningún repositorio de código fuente ni indica licencia. «Chaterminal» es solo el nombre del desarrollador y no tiene relación con la herramienta de terminal de GitHub del mismo nombre.',
          '**Instalación:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la ficha de Play y de la política de privacidad del desarrollador; PromptQuorum no ha probado Mobile LM Server en un teléfono. Notas completas: [análisis de Mobile LM Server](/es/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: chat sin conexión sencillo con modelos integrados',
        content:
          '**On Device LLM (título en Play «Local LLM», de Feather AI) es una app de chat gratuita para Android con siete modelos integrados y una API local opcional.**',
        items: [
          '**Modelos:** siete modelos integrados y un enlace GGUF que se puede pegar; las descargas vienen de Hugging Face por defecto. No se nombra el motor de inferencia.',
          '**API local:** una API opcional compatible con OpenAI en el puerto 11434, desactivada por defecto y sin autenticación.',
          '**Precio y actualización:** instalación gratuita, sin anuncios según la descripción. Versión 1.0, actualizada el 11 de septiembre de 2026 (106 días antes del 26 de diciembre de 2026, por lo que podría estar sin mantenimiento), Android 7.0+ (64 bits), más de 1000 instalaciones.',
          '**Privacidad y licencia:** la ficha de seguridad de los datos de Play dice «No se recopilan datos», pero la política de privacidad indica que Firebase Analytics registra eventos anónimos, y su dirección de contacto es un marcador (SUPPORT@EXAMPLE.COM). No se encontró un repositorio de código público.',
          '**Instalación:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la ficha de Play y de las páginas del desarrollador; PromptQuorum no ha probado On Device LLM en un teléfono. Notas completas: [análisis de On Device LLM](/es/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: cliente para Open WebUI y tus propios endpoints',
        content:
          '**Conduit es un cliente para Android e iPhone de tu propio servidor Open WebUI que también se conecta directamente a endpoints compatibles con OpenAI, Ollama, OpenRouter y agentes Hermes.**',
        items: [
          '**Backends:** Open WebUI, LibreChat (beta), endpoints directos compatibles con OpenAI, Ollama, OpenRouter y agentes Hermes; solo en iPhone, el modelo en el dispositivo de Apple (iOS 26) se ejecuta en el propio teléfono.',
          '**Funciones:** Chat con streaming, archivos e imágenes adjuntos, entrada de voz y modo de llamada de voz, widgets en la pantalla de inicio y menú de compartir.',
          '**Requisitos y precio:** Android 7.0 o posterior según el sitio web. Google Play lista la app con botón Instalar y sin precio, y hay APK gratuitos adjuntos a las versiones de GitHub.',
          '**Privacidad y licencia:** La política de privacidad dice que ningún backend del desarrollador recibe tu contenido; un relé push opcional solo transporta notificaciones cifradas. Código fuente bajo GPL-3.0.',
          '**Vía de instalación:** Google Play o el APK de las versiones de GitHub. La versión 4.3.5 se publicó el 21 de diciembre de 2026; la ficha de Play muestra más de 50 000 descargas.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la ficha de Play y del sitio web, la política de privacidad y el repositorio de GitHub del desarrollador; PromptQuorum no ha probado Conduit en un teléfono. Notas completas: [reseña de Conduit](/es/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: app de agente para escritorio y móvil',
        content:
          '**Skales es una app de agente de IA propietaria para Windows, Mac, Linux, Android y iPhone; su app móvil está disponible en Google Play.**',
        items: [
          '**Qué hace:** Según el desarrollador, un agente que planifica y ejecuta tareas de varios pasos con herramientas y memoria, usando el modelo que elijas. La app del móvil funciona sola o se empareja con el escritorio mediante código QR a través de un relé cifrado de extremo a extremo, y la página móvil dice que también puede ejecutar un modelo en el dispositivo. No hemos verificado nada de esto.',
          '**Modelos:** Para la app Skales en conjunto, el desarrollador menciona un modelo de prueba gratuito, tus propias claves de proveedor, Skales Local, Ollama y LM Studio; no comprobamos cuáles admite la app móvil.',
          '**Requisitos y precio:** Android 10 o posterior según el desarrollador. Skales es gratis para uso privado, educación y empresas de hasta dos personas; la ficha de Google Play (leída el 26 de diciembre de 2026) muestra la app móvil como gratuita de instalar, con más de 1000 descargas.',
          '**Privacidad y licencia:** El aviso de privacidad describe Skales como programas instalados, no como un servicio en la nube; las claves de API se guardan en el almacenamiento seguro del sistema operativo en Android e iOS. La licencia es propietaria y el código fuente no está publicado, por lo que estas afirmaciones no se pueden auditar de forma independiente.',
          '**Vía de instalación:** Google Play. La app móvil se actualizó por última vez en Google Play el 24 de noviembre de 2026 (versión móvil 2.9.70); la versión de escritorio 12.9.70 se publicó el 24 de noviembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden del sitio web, el aviso de privacidad, la licencia y el repositorio de GitHub del desarrollador; PromptQuorum no ha probado Skales en un teléfono. Notas completas: [reseña de Skales](/es/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: espacio de agentes en beta cerrada con APK de Android',
        content:
          '**Prefy es un espacio de agentes multimodelo cuya versión de Android es un APK firmado o una app web en Chrome, además de apps para Mac, Windows y Linux.**',
        items: [
          '**Qué hace:** El fabricante describe agentes que comparten una memoria editable, más de 40 conectores y pasos de aprobación antes de enviar, reservar o pagar, sincronizados con las apps de escritorio y un bot de Telegram. No verificamos nada de esto.',
          '**Modelos:** La app móvil es un cliente del espacio de trabajo. El fabricante cita Claude, Codex, Gemini, Grok, Cursor (renombrado Grok Build) y Ollama local como proveedores y describe Ollama para configuraciones de escritorio y Linux, por lo que ejecutar un modelo en el propio móvil no está documentado.',
          '**Requisitos y precio:** Android 11 o posterior según el fabricante (paquete com.prefy.app). Prefy está en beta cerrada con 100 mensajes iniciales; los precios públicos llegarán tras la beta.',
          '**Privacidad y licencia:** La política de privacidad nombra a Dear Innovations OÜ, en Estonia, y dice que los prompts van al proveedor de IA que elijas. No se encontró código fuente público de la app (el repositorio MIT de GitHub contiene documentos de referencia) y no se indica si los prompts para modelos locales pasan por los servidores de Prefy.',
          '**Instalación:** APK firmado desde [prefy.com/download/android](https://prefy.com/download/android) o la app web en [cloud.prefy.com](https://cloud.prefy.com); la página de descarga no enlaza ninguna ficha de Google Play. La entrada más reciente del registro de cambios es del 13 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden del sitio web, la política de privacidad y el registro de cambios del fabricante; PromptQuorum no ha probado Prefy en un teléfono. Notas completas: [reseña de Prefy](/es/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: IA local conectada al ordenador',
        content: '**Zero1LLM es una app de IA local propietaria cuya versión de Android está en Google Play, junto a apps para Windows, Mac y Linux.**',
        items: [
          '**Qué hace:** Según la ficha de Play, ejecuta modelos compatibles en el teléfono, se conecta a Zero1LLM en tu Mac o PC o usa proveedores en la nube, con búsqueda web con fuentes y archivos adjuntos.',
          '**Precio:** El fabricante anuncia un plan gratis que incluye la app móvil; los de pago empiezan en 15 $ al mes.',
          '**Privacidad:** Según la política, los chats locales permanecen en tus dispositivos; los mensajes retransmitidos entre teléfono y ordenador pasan por servidores del fabricante y se borran tras la entrega, como máximo a las tres horas.',
          '**Instalación:** Google Play; la ficha muestra una actualización el 23 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos proceden de la ficha de Play, la web y la política de privacidad del fabricante; PromptQuorum no ha probado Zero1LLM en un teléfono. Notas completas: [reseña de Zero1LLM](/es/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: cliente de chat para tus propias claves de API y endpoints',
        content:
          '**Kelivo es un cliente de chat para Android, iPhone y escritorio que se conecta a tus propias claves de API y a endpoints compatibles con OpenAI en lugar de ejecutar modelos en el móvil.**',
        items: [
          '**Backends:** Tus propias claves de API, inicio de sesión con una cuenta de ChatGPT, Grok o Kimi Code y cualquier endpoint compatible con OpenAI, incluidos modelos autoalojados; Kelivo no ejecuta los modelos por sí mismo.',
          '**Funciones:** Chat con búsqueda web, servidores MCP, skills, memoria a largo plazo, entrada de imágenes y documentos, entrada y salida de voz, y espacios de trabajo donde el modelo puede editar archivos en un sandbox de Linux en el móvil.',
          '**Requisitos y precio:** Android 7.0 o posterior según el README. Gratis; el APK viene de las versiones de GitHub, y PromptQuorum no encontró ficha en Google Play el 26 de diciembre de 2026.',
          '**Privacidad y licencia:** La política de privacidad dice que el desarrollador no recopila datos personales ni usa SDK de analítica; los prompts van a los proveedores que configures. El texto leído es anterior a varias funciones. Código fuente bajo AGPL-3.0.',
          '**Vía de instalación:** APK de las versiones de GitHub (arm64-v8a, armeabi-v7a o x86_64). La versión 1.3.10 se publicó el 14 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden del README, la versión de GitHub y la política de privacidad; PromptQuorum no probó Kelivo en un móvil. Notas completas: [reseña de Kelivo](/es/power-local-llm/kelivo-review).',
          },
        ],
      },
      synaplan: {
        id: 'synaplan',
        title: 'Synaplan: cliente móvil para el servicio alojado o tu propio servidor',
        content:
          '**Synaplan es una app para Android que actúa como cliente de un servidor Synaplan: [por defecto, el servicio alojado por el fabricante](https://docs.synaplan.com/mobile-apps), metadist data management GmbH, o tu propia instancia autoalojada.**',
        items: [
          '**Adónde va tu texto:** Con el ajuste predeterminado, los chats y los archivos subidos van al servicio alojado por el fabricante. Puedes apuntar la app a tu propio servidor; que el texto salga o no de él depende entonces del modelo configurado allí (local con Ollama o un proveedor en la nube). Ninguna de las dos fichas de tienda describe un modelo que se ejecute en el teléfono.',
          '**Funciones según la tienda:** preguntas sobre tus propios archivos con fuentes, carpetas de conocimiento, entrada por voz, conversaciones de voz en directo y generación de imágenes.',
          '**Requisitos y precio:** instalación gratuita, con suscripciones opcionales cobradas a través de Google Play.',
          '**Privacidad y licencia:** Según la sección de seguridad de los datos que el desarrollador completa en Google Play, la app puede recopilar datos, entre ellos información personal, y compartir información personal y mensajes con terceros; los datos se cifran en tránsito y se puede pedir su eliminación. La [plataforma del servidor](https://github.com/metadist/synaplan) se publica bajo Apache 2.0.',
          '**Instalación:** [Google Play](https://play.google.com/store/apps/details?id=com.synaplan.app), con el nombre Synaplan: AI Chat & Knowledge. La ficha se actualizó por última vez el 9 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la ficha de la tienda y de la documentación del fabricante, consultadas el 25 de diciembre de 2026; PromptQuorum no ha probado Synaplan en un teléfono. Más detalles: [análisis de Synaplan](/es/power-local-llm/synaplan-review).',
          },
        ],
      },
      seekerclaw: {
        id: 'seekerclaw',
        title: 'SeekerClaw: agente en el móvil con modelo en la nube o tu propio servidor',
        content:
          '**SeekerClaw es una app de código abierto para Android que ejecuta un agente de IA en tu teléfono, al que escribes por Telegram o Discord; [el modelo no se ejecuta en el teléfono](https://github.com/sepivip/SeekerClaw#limits).**',
        items: [
          '**A dónde va tu texto:** Los prompts y el contexto de la conversación se envían al proveedor de modelos que elijas (Claude, OpenAI, xAI Grok, OpenRouter) o a tu propio servidor compatible con OpenAI; el README y el registro de cambios mencionan Ollama. Los mensajes pasan por Telegram o Discord.',
          '**Orden de configuración:** Los [pasos del README](https://github.com/sepivip/SeekerClaw#get-started) empiezan con un proveedor en la nube y añaden después un endpoint propio en los ajustes. El formulario exige una clave de API no vacía y advierte que con http:// la clave viaja sin cifrar. No hemos conectado la app a ningún servidor.',
          '**Funciones que indica el proyecto:** Herramientas del teléfono, memoria a largo plazo, tareas programadas, búsqueda web, habilidades y herramientas remotas por MCP. Las funciones opcionales de monedero Solana pueden mover dinero real, y según el README las transacciones no se pueden deshacer.',
          '**Requisitos y precio:** Android 14 o posterior en arm64, 4 GB de RAM o más según las notas del proyecto y un token de bot de Telegram al configurar. La app es gratis; un proveedor de modelos puede cobrarte. El README la describe como beta.',
          '**Privacidad y licencia:** La [política de privacidad](https://seekerclaw.xyz/privacy.html) indica que los desarrolladores no tienen ningún servidor que reciba tus datos. También indica que Firebase Analytics está activado por defecto y se puede desactivar. [Código fuente](https://github.com/sepivip/SeekerClaw) con licencia MIT.',
          '**Instalación:** [Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) o el APK en GitHub Releases. La [versión 2.4.0](https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0) se publicó el 30 de noviembre de 2026; el último commit que encontramos es del 25 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden del README, el código fuente, la política de privacidad y la ficha de la tienda, consultados el 25 de diciembre de 2026; PromptQuorum no ha probado SeekerClaw en un teléfono. Más detalles: [análisis de SeekerClaw](/es/power-local-llm/seekerclaw-review).',
          },
        ],
      },
      jenny: {
        id: 'jenny',
        title: 'Jenny: agente en el móvil cuya APK de GitHub puede usar tu propio servidor de modelos',
        content:
          '**Jenny es un agente de IA gratuito y de código abierto para Android que guarda memoria y archivos en el teléfono; [solo la APK gratuita de GitHub puede usar un servidor de modelos que tú mismo ejecutes](https://jenny.flagdizero.com/docs/reference/local-models/), como Ollama o LM Studio.** La app no incluye ningún modelo.',
        items: [
          '**Dos versiones, un nombre:** La [app de Google Play con el mismo nombre](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=es) es una suscripción con 3 días de prueba y después un plan mensual. Su [política de privacidad](https://jenny.flagdizero.com/play/privacy/en/) indica que las peticiones pasan por el servidor del desarrollador y un servicio de enrutamiento hasta un proveedor de modelos que no conserva datos.',
          '**A dónde va tu texto (versión de GitHub):** Con tu propio servidor o tu propia clave de API, el proveedor de modelos que elijas recibe los mensajes, los resultados de las herramientas y los archivos que lee el agente. La [página de privacidad](https://jenny.flagdizero.com/privacy/) indica que no hay cuenta ni servidor de Jenny. Las búsquedas web van a Bing cuando el agente usa la herramienta de búsqueda, y la app comprueba a diario en GitHub si hay actualizaciones.',
          '**Antes de conectar un servidor:** La [guía de modelos locales](https://jenny.flagdizero.com/docs/reference/local-models/) indica que el recorrido completo desde un teléfono hasta tu propio servidor en tu red con TLS no se ha verificado en un dispositivo real. El desarrollador aconseja HTTPS para direcciones distintas del propio teléfono. No hemos conectado la app a ningún servidor.',
          '**Seguridad:** El [modelo de seguridad](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/SECURITY.md) indica que `python_exec` no es un entorno aislado, que la inyección de prompts no está resuelta y que las claves de API se guardan en texto plano.',
          '**Funciones que indica el desarrollador:** Memoria en Markdown en el dispositivo, tareas programadas, pequeñas apps creadas a partir de una descripción en el chat y uso de otras apps mediante un servicio de accesibilidad en Android 14 o posterior.',
          '**Instalación y licencia:** [APK firmado en GitHub](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), unos 82 MB, Android 8 o posterior; se instala manualmente (sideload). El APK es gratis; un proveedor de modelos alojado puede cobrarte. El código es AGPL-3.0, con el nombre y la mascota excluidos. La [versión 3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) se publicó el 18 de diciembre de 2026; la última actualización del proyecto es del 22 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de la documentación, las políticas de privacidad, el repositorio de código y la ficha de la tienda, consultados el 25 de diciembre de 2026; PromptQuorum no ha probado Jenny en un teléfono. Más detalles: [análisis de Jenny](/es/power-local-llm/jenny-review).',
          },
        ],
      },
      nobodywhoChat: {
        id: 'nobodywho-chat',
        title: 'NobodyWho Chat: chat sin conexión que aun así envía datos de fallos',
        content:
          '**NobodyWho Chat es una app de Android gratuita y de código abierto que ejecuta en el teléfono un modelo descargado; en la tienda figura como [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).**',
        items: [
          '**Modelos y funciones:** la [publicación del desarrollador](https://www.nobodywho.ai/posts/nobodywho-chat-app) cita Gemma 4, Ministral, Granite, LFM y Qwen entre los modelos que se descargan dentro de la app. El desarrollador describe además entrada de imágenes y audio en modelos multimodales, funciones de voz y llamadas a herramientas en algunos modelos. La lista de modelos que lee la app ofrecía, al consultarla, modelos de chat de entre 0,5 y 3,8 GB aproximadamente.',
          '**Adónde va tu texto:** según la [política de privacidad](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/), las conversaciones se procesan y guardan en el teléfono. Los informes de fallos anónimos y los datos de rendimiento de una muestra de sesiones van al servicio de diagnóstico Sentry; incluyen el tipo de error, la versión de la app y del sistema, el modelo del dispositivo y el nombre del modelo, no tus mensajes. La política no describe ningún interruptor para estos informes. Google Play indica que se recogen, y pueden compartirse, información de la app y datos de rendimiento.',
          '**Búsqueda web:** está desactivada hasta que la actives. Entonces las consultas cortas van a DuckDuckGo, Brave Search o Mojeek, y la app carga páginas de resultados desde esos sitios.',
          '**Requisitos y precio:** gratis, sin cuenta ni suscripción. No encontramos requisitos de Android en las páginas consultadas; la app [filtra los modelos según la memoria del dispositivo](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts). La ficha de la App Store indica inglés, danés, francés, portugués y español.',
          '**Licencia e importación:** el [código de la app](https://github.com/nobodywho-ooo/NobodyWho-Chat) se publica bajo EUPL-1.2. El README y las fichas de las tiendas no mencionan la importación de archivos de modelo propios.',
          '**Instalación:** [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile). La ficha se actualizó por última vez el 17 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden de las fichas de las tiendas, el repositorio, la política de privacidad y la publicación del desarrollador, consultados el 25 de diciembre de 2026; PromptQuorum no ha probado NobodyWho Chat en un teléfono. Más detalles: [análisis de NobodyWho Chat](/es/power-local-llm/nobodywho-chat-review).',
          },
        ],
      },
      privateAiModels: {
        id: 'private-ai-models',
        title: 'Private AI Models (antes Personal LLM): chat sin conexión con anuncios en la versión gratis',
        content:
          '**Private AI Models, antes Personal LLM, es una app gratuita para Android que, según su desarrollador, ejecuta modelos abiertos en el propio teléfono; se ofrece en [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** La versión gratis muestra anuncios.',
        items: [
          '**Modelos y funciones:** el [sitio oficial](https://llm.chinesepowered.com/) y las fichas de las tiendas citan Qwen 3.5, Gemma 4, GLM 4.6V Flash y Ministral 3 en el catálogo, además de la carga de cualquier archivo GGUF desde una URL. También describen la búsqueda en el teléfono dentro de archivos PDF, de texto o Markdown adjuntos, entrada de imágenes con un archivo complementario, lectura en voz alta en el dispositivo y una prueba de velocidad integrada.',
          '**A dónde va tu texto:** según la [política de privacidad (en inglés)](https://llm.chinesepowered.com/privacy.html), las conversaciones se quedan en el dispositivo y no se recopilan; la excepción que menciona es una respuesta que decidas denunciar. Los modelos se descargan de Hugging Face o ModelScope, que ven tu dirección IP. Los recuentos anónimos de eventos y los errores depurados van a PostHog y se pueden desactivar en Ajustes; RevenueCat gestiona el registro de compras.',
          '**Anuncios:** Google AdMob sirve anuncios en la versión gratis. La sección de seguridad de datos de [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) indica que pueden compartirse ubicación, actividad en la app y otros dos tipos, y que los datos no se pueden borrar. La política de privacidad dice que al desactivar los recuentos se eliminan el identificador de instalación y los envíos pendientes.',
          '**Requisitos y precio:** Android 7 o posterior. Los modelos son descargas de 0,8–6 GB y la app indica si uno cabe en la RAM de tu teléfono. Gratis con anuncios; la compra opcional Pro, por suscripción o pago único, los quita.',
          '**Licencia y responsable:** no hemos encontrado un repositorio público de código fuente. Cada modelo tiene su propia licencia. Ni la política de privacidad ni las [condiciones de uso](https://llm.chinesepowered.com/terms.html) nombran una empresa; Google Play indica Chinese Powered Labs como desarrollador.',
          '**Instalación:** [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm). La ficha se actualizó por última vez el 23 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los datos anteriores proceden del sitio oficial, las fichas de las tiendas, la política de privacidad y las condiciones de uso, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Private AI Models. Más detalles: [ficha de Private AI Models](/es/power-local-llm/private-ai-models-review).',
          },
        ],
      },
      androidFragmentation: {
        id: 'android-fragmentation',
        title: 'Fragmentación Android: almacenamiento, RAM y límites en segundo plano',
        content:
          '**La fragmentación de Android crea tres problemas prácticos para las apps de LLM local: conflictos de particiones de almacenamiento, asignación de RAM inconsistente y políticas agresivas de eliminación en segundo plano por parte de los fabricantes.** Los tres afectan la fiabilidad del modelo en dispositivos Samsung, OnePlus, Pixel y otros fabricantes de Android de formas que no ocurren en iOS.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'La fragmentación de Android significa que una app de LLM local puede funcionar bien en un teléfono y bloquearse a mitad de la inferencia en otro, no por la app o el modelo, sino porque la política de eliminación en segundo plano de cada fabricante termina el proceso para ahorrar batería. Cada fabricante de Android personaliza estas políticas de manera diferente — Pixel sigue los estándares AOSP más de cerca; según numerosos informes, Samsung, OnePlus y Xiaomi tienen todos una eliminación en segundo plano más agresiva por defecto.',
          },
        ],
        items: [
          '**Particiones de almacenamiento:** El `/data/user/0/` de Android (almacenamiento privado de la app) y `/sdcard/` (almacenamiento compartido) son particiones separadas. La mayoría de apps de LLM local almacenan modelos en almacenamiento privado de la app, que no es navegable desde el gestor de archivos sin root. Si quieres compartir un archivo GGUF entre Maid y PocketPal AI, primero debe copiarse a una ubicación compartida.',
          '**Asignación de RAM:** Android no garantiza una asignación de memoria a las apps de terceros. Si el sistema necesita RAM, elimina procesos en segundo plano — incluidos los procesos de inferencia. Con 12 GB de RAM hay más margen. En teléfonos con 8 GB de RAM, lanzar cualquier otra app durante la inferencia puede interrumpirla.',
          '**Eliminación en segundo plano de Samsung One UI:** Según numerosos informes, una de las más agresivas entre los grandes fabricantes de Android ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Ve a Ajustes → Cuidado del dispositivo → Batería → Límites de uso en segundo plano → Apps en modo sueño, y elimina manualmente cualquier app de LLM de esta lista. También fija la app en la bandeja de recientes tocando su icono.',
          '**Eliminación en segundo plano de OnePlus OxygenOS:** También se informa ampliamente de que es agresiva ([dontkillmyapp.com](https://dontkillmyapp.com/oneplus)). Ve a Ajustes → Batería → Optimización de batería, encuentra la app de LLM y ponla en "No optimizar". Adicionalmente, fija la app en la vista general de recientes.',
          '**Pixel (más cercano a AOSP):** El comportamiento en segundo plano suele ser más fácil de predecir que en los otros fabricantes citados aquí. Aun así se recomienda la exclusión del optimizador de batería para sesiones muy largas.',
          '**Xiaomi MIUI/HyperOS:** También se informa a menudo de que cierra apps en segundo plano de forma agresiva. La función "Ahorro de batería" puede terminar la inferencia a mitad de la generación. Ve a Ajustes → Apps → Gestionar apps → [app] → Ahorro de batería → Sin restricciones.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'No dependas del comportamiento en segundo plano predeterminado de Android para ninguna app de LLM local. En dispositivos Samsung y OnePlus, la política predeterminada puede interrumpir las sesiones de inferencia largas a menos que explícitamente añadas la app a la lista blanca en los ajustes de optimización de batería. Es una causa frecuente de que una app se detenga a mitad de la respuesta, para cualquier app de esta guía.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Rutas de sideload y Termux: la ventaja de Android',
        content:
          '**El ecosistema de sideloading y Termux de Android da a los usuarios de Android acceso a herramientas de IA local que no existen en iOS.** Esta es una diferencia práctica entre Android e iPhone para el uso de IA local en 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — el servidor de API de Ollama ejecutado en el propio teléfono — funciona en Android; el sandbox de iOS no permite la configuración Termux equivalente en iPhone.',
          },
        ],
        items: [
          '**Termux:** Un entorno Linux en una app de Android. Instala via F-Droid (no Play Store). Ejecuta bash, Python, curl y prácticamente cualquier binario Linux ARM64 — incluido Ollama. Termux no está disponible en iOS.',
          '**Sideloading con F-Droid:** Instala apps sin Google Play — útil para Maid, Termux y otras herramientas de IA local de código abierto. Descarga el APK del cliente F-Droid, habilita "Instalar apps de origen desconocido" en los ajustes de seguridad de Android, instala F-Droid y luego instala cualquier app listada en F-Droid sin cuenta de Google.',
          '**Sideloading con ADB:** Los usuarios avanzados pueden hacer sideload de APKs directamente via Android Debug Bridge (`adb install [app.apk]`). Esto permite instalar apps cuya ficha de Play Store está restringida por región o ha sido eliminada. Instala APK solo desde la página oficial de versiones del proyecto y comprueba antes el nombre del desarrollador.',
          '**Ventaja de las ROM personalizadas:** Los usuarios de LineageOS, GrapheneOS y CalyxOS pueden desactivar Google Play completamente y usar F-Droid + ADB como sus únicas rutas de instalación de apps. No existe equivalente en iOS.',
          '**Modo servidor de llama.cpp via Termux:** Más allá de Ollama, el propio llama.cpp puede compilarse via Termux y ejecutarse en modo servidor — dando una API local alternativa que algunos usuarios prefieren por su menor uso de memoria en comparación con Ollama.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'La configuración de Termux + Ollama también funciona como servidor API local para otras apps en el mismo teléfono. Por ejemplo, apps como un plugin de IA de la comunidad de Obsidian compatible con Ollama o automatizaciones personalizadas similares a Shortcuts pueden consultar `localhost:11434/api/generate` para ejecutar tareas de IA sin internet — un patrón de automatización de pantalla de inicio genuinamente útil.',
          },
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'Todas las apps de Android del directorio',
        content: 'Esta tabla lista cada app de Android con reseña de PromptQuorum, agrupada por categoría. Se rellena desde el directorio, así que las apps reseñadas recientemente aparecen sin edición manual. Haz clic en un nombre para abrir su reseña.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        content: '**La mayoría de fallos con apps de LLM local en Android provienen de cuatro errores evitables.**',
        items: [
          '**Instalar Termux desde Google Play.** Termux describe su compilación de Google Play como experimental, con funciones que faltan y errores en comparación con la compilación de F-Droid, y recomienda F-Droid o GitHub a la mayoría de los usuarios. Instala Termux desde F-Droid o GitHub antes de ejecutar `pkg install ollama`.',
          '**Omitir la lista blanca de optimización de batería en Samsung.** Según numerosos informes, los teléfonos Galaxy eliminan los procesos en segundo plano de forma agresiva ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Una generación larga puede ser interrumpida por la política de eliminación en segundo plano a menos que Termux o la app de LLM estén explícitamente en la lista blanca.',
          '**Descargar modelos demasiado grandes para el dispositivo.** Un modelo 7B Q4_K_M (~4.7 GB) requiere ~6 GB de RAM disponible. En un teléfono de 12 GB con la sobrecarga del sistema, esto es ajustado. En un teléfono de 8 GB, hará que la app falle por OOM a mitad de la generación. Usa Phi-4 Mini (3.8B, ~2.5 GB) en dispositivos de 10–12 GB; con 8 GB queda justo, así que usa ahí y por debajo Qwen3 1.7B (~1.1 GB).',
          '**Asumir que el almacenamiento en Descargas es accesible.** La mayoría de apps de LLM local almacenan archivos de modelos en almacenamiento privado de la app (`/data/user/0/[paquete-de-la-app]/`), que no es navegable desde el gestor de archivos sin root. Si descargas un GGUF a la carpeta de Descargas esperando que la app lo encuentre, no lo hará — usa la función de importación integrada de la app o apunta a la ruta correcta en los ajustes.',
          '**Ejecutar dos apps de inferencia simultáneamente.** Cada app carga el modelo en RAM. Dos modelos de 3B en un teléfono de 12 GB dejan ~5 GB para el sistema operativo, lo que desencadena eliminaciones. Si usas tanto MLC Chat como PocketPal AI, cierra uno antes de abrir el otro.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'MLC Chat GitHub y documentación — [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)',
          'Maid GitHub (Mobile Artificial Intelligence) — [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
          'PocketPal AI GitHub — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)',
          'Documentación oficial de Ollama — [ollama.com](https://ollama.com)',
          'Documentación oficial de Termux — [wiki.termux.com](https://wiki.termux.com)',
          'Documentación técnica del Snapdragon 8 Elite — Qualcomm Developer Network',
          'Especificaciones de la APU MediaTek Dimensity 9400 — página de producto de MediaTek',
          'Resumen del chip Google Tensor G4 — documentación de hardware de Google',
          'Optimización de batería y límites de procesos en segundo plano de Android — documentación para desarrolladores de Android',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede un Pixel 9 Pro ejecutar un modelo de 7B?',
            a: 'Sí, el Pixel 9 Pro tiene 16 GB de RAM — margen suficiente para ejecutar un modelo 7B Q4_K_M (~4.7 GB de peso del modelo) con RAM del sistema aún disponible. Usa PocketPal AI o Maid con un GGUF de 7B para este caso de uso. Espera respuestas más lentas que con modelos más pequeños; para respuestas más rápidas, elige Phi-4 Mini (3.8B).',
          },
          {
            q: '¿Estas apps usan el NPU de Snapdragon?',
            a: 'Depende de la app. La documentación de Android de MLC describe la ejecución en GPU para MLC Chat, y el README de PocketPal AI menciona rutas NPU Qualcomm Hexagon. Las demás fichas de esta guía no describen uso del NPU, así que consulta la documentación de cada app para tu chip.',
          },
          {
            q: '¿Puedo ejecutar IA local en un Samsung Galaxy S22?',
            a: 'Sí, en variantes con 8 GB de RAM. El Galaxy S22 ejecuta Snapdragon 8 Gen 1 (o Exynos 2200 en algunas regiones). PocketPal AI y Maid con Qwen3 1.7B o SmolLM2 1.7B son el punto de partida sensato. Phi-4 Mini (3.8B) es factible pero ajustado con 8 GB de RAM — cierra todas las demás apps primero. El APK de demostración de MLC está compilado para Snapdragon 8 Gen 2, así que MLC Chat no está verificado en Snapdragon 8 Gen 1.',
          },
          {
            q: '¿Necesito rootear mi teléfono para IA local?',
            a: 'No. Las seis apps de esta guía funcionan en teléfonos Android sin rootear. Termux requiere habilitar "Instalar apps de origen desconocido" para el APK de F-Droid, pero eso no es rootear. El root solo es relevante para acceder a los directorios de almacenamiento privado de las apps desde un gestor de archivos — no es necesario para la inferencia.',
          },
          {
            q: '¿Puedo usar estas apps con Termux?',
            a: 'Ollama via Termux es su propia configuración completa — instalas Ollama dentro de Termux e interactúas via el terminal de Termux. Las otras cinco apps (MLC Chat, Maid, Layla, Private AI, PocketPal AI) son apps de Android independientes que no interactúan con Termux. Los usuarios avanzados ejecutan ambas: Ollama en Termux para acceso a API y PocketPal AI para una interfaz de chat pulida.',
          },
          {
            q: '¿Cómo gestionan los límites en segundo plano de Android?',
            a: 'Los límites en segundo plano son el mayor problema de fiabilidad para las apps de LLM local en Android. Ollama via Termux es vulnerable a las políticas de eliminación en segundo plano de Samsung y OnePlus a menos que Termux esté explícitamente en la lista blanca en los ajustes de optimización de batería. En Pixel, el comportamiento en segundo plano es más predecible. En Samsung One UI, añade manualmente cualquier app de LLM a la lista blanca en Cuidado del dispositivo → Batería → Apps en modo sueño.',
          },
          {
            q: '¿Puedo compartir la salida de IA local a otras apps?',
            a: 'Sí, desde cualquier app — copia la respuesta de IA y pégala en cualquier lugar.',
          },
          {
            q: '¿Qué app gestiona mejor el almacenamiento de modelos?',
            a: 'En nuestra opinión editorial, PocketPal AI es la más sencilla para empezar: su README describe cómo buscar y descargar modelos GGUF de Hugging Face dentro de la app, o añadir uno desde el almacenamiento local. Maid encaja con usuarios que quieren gestionar archivos GGUF manualmente a través del sistema de archivos. MLC Chat usa un formato de modelo compilado propio (creado con MLC LLM) que no es portable a otras apps.',
          },
          {
            q: '¿Puedo ejecutar varios modelos simultáneamente?',
            a: 'Solo si tu dispositivo tiene suficiente RAM para ambos modelos más la sobrecarga del sistema operativo Android. En un Pixel 9 Pro de 16 GB: dos modelos Phi-4 Mini (2.5 GB cada uno) dejan unos 10 GB para Android y las demás apps: caben, aunque Android aún puede cerrar apps en segundo plano. En la práctica, cierra una app antes de abrir la otra. Ollama via Termux soporta el cambio de modelos con un único proceso `ollama serve`, cargando un modelo a la vez.',
          },
          {
            q: '¿Alguna de estas apps funciona también en iPhone?',
            a: 'En parte. PocketPal AI, MLC Chat y Layla también tienen versión para iOS, pero Maid es solo para Android, y un servidor de API local vía Termux (Ollama vía Termux) no es posible en iOS debido al sandboxing de aplicaciones de Apple. Si tienes iPhone, consulta la guía [Mejores apps de LLM local para iPhone](/es/power-local-llm/best-local-llm-apps-iphone), que cubre PocketPal AI, Private LLM, Locally AI, MLC Chat y LLM Farm, retirada de la App Store.',
          },
          {
            q: '¿Es MLC Chat la app oficial, y cómo evito clones falsos en la Play Store?',
            a: 'La app oficial de MLC Chat para Android la ofrece el equipo de MLC AI como APK enlazado en la documentación de Android de MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), con el código fuente en [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). La documentación no da ningún enlace de Google Play, así que no des por oficial una ficha de la Play Store con este nombre o uno parecido. La app no recibe actualizaciones desde el 26 de septiembre de 2024. En las apps de esta guía que están en Google Play, comprueba que el desarrollador que aparece coincide con el proyecto — el código de PocketPal AI está en [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), y el de Maid en [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
          {
            q: '¿Existe una app Private LLM para Android?',
            a: 'La web del fabricante no menciona ninguna versión para Android: [Private LLM](https://privatellm.app) se ofrece para iPhone, iPad y Mac (web leída el 26 de diciembre de 2026), y nuestra [reseña de Private LLM](/es/power-local-llm/private-llm-review) indica las mismas plataformas. En un teléfono Android, usa una de las apps de esta guía, como PocketPal AI, Maid, Layla o Private AI (otra app con un nombre parecido).',
          },
          {
            q: '¿Qué apps de Android de esta guía son de código abierto y dónde está el código?',
            a: 'Estos proyectos publican su código fuente en GitHub; la licencia es la que muestra cada repositorio el 26 de diciembre de 2026: [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) (MIT), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) (MIT), [MLC LLM](https://github.com/mlc-ai/mlc-llm), el motor de MLC Chat (Apache-2.0), [Conduit](https://github.com/cogwheel0/conduit) (GPL-3.0), [Kelivo](https://github.com/Chevey339/kelivo) (AGPL-3.0), [SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT), [Jenny](https://github.com/flagdizero/jenny-android-ai-agent) (AGPL-3.0), [NobodyWho Chat](https://github.com/nobodywho-ooo/NobodyWho-Chat) (EUPL-1.2), [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) (Apache-2.0), [Off Grid](https://github.com/off-grid-ai/OGAM) (MIT) y [SmolChat](https://github.com/shubham0204/SmolChat-Android) (Apache-2.0). Google AI Edge Gallery, Off Grid y SmolChat son apps que PromptQuorum no ha probado; consulta nuestra [reseña de Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) y nuestra [reseña de Off Grid](/es/power-local-llm/off-grid-ai-review). MLC LLM sigue en desarrollo, pero el APK de Android de MLC Chat no recibe actualizaciones desde el 26 de septiembre de 2024.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[IA local en Android en 2026: qué es posible, qué no y las apps que cubrimos](/es/power-local-llm/local-ai-on-android-guide) — la guía de la plataforma detrás de esta lista: mapa de capacidades, límites de RAM y de chip, y lo que no funciona sin conexión.',
          '[Mejores apps de dictado sin conexión para Android](/es/power-local-llm/best-offline-dictation-apps-for-android) — apps de voz a texto y dictado que funcionan sin conexión en un teléfono.',
          '[Mejores asistentes personales de IA local para Android](/es/power-local-llm/best-local-ai-personal-assistants-for-android) — apps de IA local para tareas y mensajes en un teléfono.',
          '[Mejores apps locales de chat con documentos para Android](/es/power-local-llm/best-local-chat-with-documents-apps-for-android) — apps para hacer preguntas sobre tus propios archivos desde un teléfono.',
          '[Mejores apps de LLM local para iPhone 2026](/es/power-local-llm/best-local-llm-apps-iphone) — el equivalente en iOS: PocketPal AI, Private LLM, Locally AI, MLC Chat y el panorama de inferencia en iPhone.',
          '[Cómo ejecutar IA en una tableta: iPad y Android (2026)](/es/power-local-llm/run-ai-on-tablet-ipad-android) — en el dispositivo vs conexión remota para la pantalla más grande, con recomendaciones específicas para tabletas.',
          '[Modelos LLM móviles: Phi-4 Mini, Gemma, SmolLM](/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — guía de selección de modelos para inferencia móvil: qué modelos caben en teléfonos de 4–16 GB.',
          '[Directorio de software LLM local 2026](/es/directory) — el directorio completo de apps incluyendo apps de escritorio, backends de servidor y frontends para todas las plataformas.',
          '[La app de IA local más fácil para Windows, Mac y Linux](/es/power-local-llm/easiest-local-ai-app-windows-mac-linux) — el equivalente de escritorio: misma filosofía de comparar apps por facilidad de uso.',
          '[Mejores LLMs locales 2026](/es/local-llms/best-local-llms) — artículo de autoridad sobre modelos: qué modelos de peso abierto usar en todas las configuraciones de hardware.',
          '[Mejores alternativas de código abierto a ChatGPT Plus](/es/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat y Jan: comparación de funciones con ChatGPT Plus.',
          '[Mejor modelo Qwen para programación](/es/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder en Android via Termux + Ollama: viabilidad y configuración.',
          '[Picks rápidos de apps LLM para Android](/es/prompt-bites/best-local-llm-apps-android) — ¿solo quieres saber qué app instalar? Comparación rápida.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Las mejores apps de LLM local para Android: 6 apps privadas comparadas',
      datePublished: '2026-05-08',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/es/power-local-llm/best-local-llm-apps-android',
      inLanguage: 'es',
      image: buildOgImageObject(OG_SLUG, 'es'),
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
        sameAs: [
          '[www.linkedin.com/in/hanskuepper/](https://www.linkedin.com/in/hanskuepper/)',
          '[x.com/HansKuepperAPPs](https://x.com/HansKuepperAPPs)',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
      },
      'proficiencyLevel': 'Intermediate',
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Os melhores apps de LLM local para Android: 6 apps privados comparados',
    seoTitle: 'LLM local no Android: 6 apps privados comparados',
    intro:
      '**A PromptQuorum não executou estes apps para esta página; as recomendações seguem a ficha da loja, o README ou a documentação de cada app. ⚠️ Segundo a documentação Android da MLC, o MLC Chat executa os modelos na GPU do celular, mas o APK dele para Android não recebe atualização desde 26 de setembro de 2024 (mais de dois anos), então ele pode estar sem manutenção: confira antes de depender dele. Na nossa avaliação editorial, o PocketPal AI é um app equilibrado para a maioria dos usuários: suporta qualquer modelo GGUF, baixa modelos do Hugging Face e tem uma interface nativa refinada. Ollama via Termux é o caminho para usuários avançados — o ecossistema Ollama completo (todos os modelos, API compatível com OpenAI, uso de ferramentas) no seu celular, ao custo de uma configuração por terminal. Maid é a escolha purista de código aberto: distribuído pelo F-Droid, utilizável totalmente offline com modelos locais, sem dependência da Play Store e com importação direta de GGUF. Layla é a opção amigável para iniciantes com uma seleção curada de modelos. Private AI é voltado a quem prioriza a privacidade, com uma configuração simples e não técnica. Os usuários de Android têm uma vantagem prática sobre o iPhone: o sideloading, o Termux e a capacidade de instalar pelo F-Droid dão acesso a ferramentas que simplesmente não estão disponíveis no iOS.** Nem todos os apps desta página são gratuitos (o Laria e a versão completa do Layla são pagos), e a maioria dos modelos são modelos de pesos abertos que rodam no celular; alguns apps também podem se conectar a serviços na nuvem. Seis apps de Android executam modelos de linguagem grandes no celular em 2026, offline depois que um modelo é baixado: MLC Chat, Maid, Layla, Ollama via Termux, Private AI e PocketPal AI. Eles diferem no uso da GPU, na amplitude da biblioteca de modelos e na integração com o Android — e a melhor opção depende de você querer execução na GPU (MLC Chat), máxima flexibilidade de modelos (Ollama via Termux) ou uma interface nativa refinada (Layla ou PocketPal AI). Este guia compara os seis com base na documentação de cada um, cobrindo os chipsets Snapdragon vs MediaTek vs Tensor G4, as realidades da fragmentação do Android e como cada app gerencia o armazenamento e os limites em segundo plano. O MemoryAI foi adicionado depois da comparação principal. Laria, Mobile LM Server e On Device LLM foram adicionados depois. Mais listas para Android: [apps de ditado offline](/pt/power-local-llm/best-offline-dictation-apps-for-android), [assistentes pessoais de IA local](/pt/power-local-llm/best-local-ai-personal-assistants-for-android) e [chat com seus documentos](/pt/power-local-llm/best-local-chat-with-documents-apps-for-android); para uma resposta curta sobre qual app instalar primeiro, veja as [indicações rápidas](/pt/prompt-bites/best-local-llm-apps-android).',
    metaDescription:
      'Rode um LLM local e privado no Android: PocketPal AI, Maid, Layla, Private AI, MLC Chat e Ollama via Termux, comparados pela documentação de cada app.',
    twitterDescription:
      'IA local no Android: PocketPal AI para a maioria, Maid para GGUF, Ollama via Termux para avançados, MLC Chat na GPU (sem atualização desde 2024).',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Qwen3 1.7B',
      'Qwen3 4B',
      'Llama 3.2 3B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM2 1.7B',
    ],
    current_hardware_mentioned: [
      'Snapdragon 8 Elite (Adreno GPU)',
      'Google Tensor G4',
      'MediaTek Dimensity 9400 APU',
    ],
    audience:
      'Usuários de Android que querem executar modelos de IA localmente no celular — sem APIs na nuvem, sem assinaturas, sem enviar dados para fora do dispositivo. Abrange desde iniciantes instalando o primeiro app até usuários avançados que constroem pipelines de Termux + Ollama.',
    readTime: '14 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'apps de LLM local para Android',
    targetKeywords: [
      'best local llm apps android 2026',
      'run local ai android phone',
      'mlc chat android review',
      'ollama android termux',
      'pocketpal ai android',
      'offline ai android no internet',
    ],
    leadAnswerBlock:
      '**O PocketPal AI é a nossa escolha para a maioria dos usuários Android: qualquer modelo GGUF, interface refinada, downloads do Hugging Face. ⚠️ O MLC Chat, a opção baseada em GPU, não recebe atualização desde 26 de setembro de 2024 e pode estar sem manutenção: confira.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual é o melhor app para executar IA local no Android em 2026?',
        answer:
          'O PocketPal AI é a nossa escolha para a maioria dos usuários: amplo suporte a GGUF, interface refinada e downloads do Hugging Face. Segundo a documentação Android da MLC, o MLC Chat executa os modelos na GPU do celular, mas o APK dele para Android não recebe atualização desde 26 de setembro de 2024 e pode estar sem manutenção. Ollama via Termux dá o ecossistema Ollama completo, incluindo uso de ferramentas e uma API compatível com OpenAI. A PromptQuorum não executou estes apps para esta página; as recomendações seguem a ficha da loja, o README ou a documentação de cada app.',
        bullets: [
          'MLC Chat — roda na GPU do celular, segundo a documentação Android da MLC. Só APK, sem atualização do app desde 26 de setembro de 2024 (pode estar sem manutenção).',
          'PocketPal AI — nossa escolha para a maioria: suporte a GGUF, interface refinada, integração com Hugging Face.',
          'Ollama via Termux — para usuários avançados: ecossistema Ollama completo, uso de ferramentas, API compatível com OpenAI no dispositivo.',
          'Maid — a escolha de código aberto: distribuição F-Droid, sem dependência do Google Play, importação GGUF direta via gerenciador de arquivos.',
          'Layla — para iniciantes: downloads de modelos curados, integração simples, sem terminal necessário.',
          'Private AI — voltado a quem prioriza a privacidade: chat no dispositivo e configuração simples.',
          'Vantagem do Android: Termux, F-Droid e sideloading desbloqueiam ferramentas indisponíveis no iOS — Ollama via Termux não tem equivalente no iPhone.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'Tabela comparativa', anchor: '#comparison-table' },
      { label: 'Qual app você deve escolher?', anchor: '#which-app' },
      { label: 'Comparativo de chipsets: Snapdragon vs MediaTek vs Tensor', anchor: '#chipsets' },
      { label: 'MLC Chat', anchor: '#mlc-chat' },
      { label: 'Maid', anchor: '#maid' },
      { label: 'Layla', anchor: '#layla' },
      { label: 'Ollama via Termux', anchor: '#ollama-termux' },
      { label: 'Private AI', anchor: '#private-ai' },
      { label: 'PocketPal AI', anchor: '#pocketpal-ai' },
      { label: 'MemoryAI: chat offline com memória editável', anchor: '#memoryai' },
      { label: 'Laria: assistente pago com modelos locais e na nuvem', anchor: '#laria' },
      { label: 'Mobile LM Server: servidor de API local no seu celular', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: chat offline simples com modelos integrados', anchor: '#on-device-llm' },
      { label: 'Conduit: cliente para Open WebUI e seus próprios endpoints', anchor: '#conduit' },
      { label: 'Skales: app de agente para desktop e celular', anchor: '#skales' },
      { label: 'Prefy: espaço de agentes em beta fechado com APK para Android', anchor: '#prefy' },
      { label: 'Zero1LLM: IA local com conexão ao computador', anchor: '#zero1llm' },
      { label: 'Kelivo: cliente de chat para suas próprias chaves de API e endpoints', anchor: '#kelivo' },
      { label: 'Synaplan: cliente para celular do serviço hospedado ou do seu próprio servidor', anchor: '#synaplan' },
      { label: 'SeekerClaw: agente no celular com modelo na nuvem ou seu próprio servidor', anchor: '#seekerclaw' },
      { label: 'Jenny: agente no celular cujo APK do GitHub pode usar seu próprio servidor de modelos', anchor: '#jenny' },
      { label: 'NobodyWho Chat: chat offline que ainda envia dados de falhas', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (antes Personal LLM): chat offline com anúncios na versão grátis', anchor: '#private-ai-models' },
      { label: 'Fragmentação do Android: armazenamento, RAM e limites em segundo plano', anchor: '#android-fragmentation' },
      { label: 'Caminhos de sideload e Termux', anchor: '#sideload-paths' },
      { label: 'Todos os apps de Android do diretório', anchor: '#all-apps' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'A apresentação cobre: 6 apps de LLM local para Android comparados, comparativo de chipsets (Snapdragon 8 Elite vs Tensor G4 vs MediaTek Dimensity 9400), guia de seleção de app por caso de uso, soluções para os limites em segundo plano do Android e 6 erros comuns a evitar. Baixe o PDF como cartão de referência de IA local para Android.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Segundo a documentação Android da MLC, o MLC Chat executa os modelos na GPU do celular.** O próprio app não recebe atualização desde 26 de setembro de 2024 e pode estar sem manutenção: confira antes de depender dele.',
          '**Na nossa avaliação editorial, o PocketPal AI é a escolha para a maioria dos usuários de Android.** Ele suporta o ecossistema GGUF completo, integra-se com o Hugging Face para downloads de modelos e tem uma interface nativa móvel refinada.',
          '**Ollama via Termux leva ao Android o ecossistema Ollama completo e uma API local compatível com OpenAI.** Não é o único app aqui com API local (Mobile LM Server e On Device LLM também anunciam uma), mas é o caminho para toda a biblioteca de modelos do Ollama e o uso de ferramentas.',
          '**Maid é a escolha F-Droid / sem Google.** Sem dependência da Play Store, sem conta Google necessária e com importação GGUF direta do gerenciador de arquivos. Adequada para usuários de Android que evitam os serviços do Google.',
          '**O MemoryAI é a escolha para documentos, uma memória editável ou uma criança usando o celular.** É gratuito e offline, traz Modo Criança com PIN e importação de GGUF e o Google Play lista a versão 1.0.94.',
          '**O Laria é a opção paga para ter modelos locais e endpoints na nuvem em um só app.** Custa US$ 3,99 na loja dos EUA (26 de dezembro de 2026), e a página do desenvolvedor mostra conteúdo de exemplo explícito.',
          '**O Mobile LM Server é a opção para uma API no estilo OpenAI ou Ollama no celular.** Instala de graça, com anúncios e compras no app, e a política de privacidade e o cartão de segurança dos dados divergem sobre a localização.',
          '**O On Device LLM é um chat offline simples e gratuito com sete modelos integrados.** É um app na versão 1.0 com mais de 1.000 instalações, sem atualização desde 11 de setembro de 2026 e sem repositório de código público encontrado.',
          '**Os limites em segundo plano do Android são o maior problema de usabilidade.** Segundo muitos relatos, o Android encerra agressivamente os processos em segundo plano na maioria das ROMs de fabricantes (especialmente Samsung, OnePlus e Xiaomi). Os apps que fazem inferência ativa precisam estar fixados na bandeja de apps recentes ou configurados nas configurações de otimização de bateria para evitar interrupções no meio da geração.',
          '**O armazenamento de modelos é o segundo maior problema do Android.** Cada modelo GGUF ocupa 1–8 GB. A divisão do Android entre partições de armazenamento interno significa que os modelos devem ser armazenados no diretório privado do app ou em um local configurado especificamente — não em "Downloads" para a maioria dos apps.',
          '**A vantagem do Android é real: Termux e sideloading desbloqueiam ferramentas sem equivalente no iOS.** Ollama via Termux não é possível no iPhone. Os apps do F-Droid e o sideloading com ADB dão aos usuários de Android acesso a apps que o Google Play pode não oferecer.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Modelo recomendado para Android de 12 GB:** Phi-4 Mini (3.8B, ~2.5 GB em Q4_K_M).',
          '**Modelo recomendado para Android de 8 GB:** Qwen3 1.7B ou SmolLM2 1.7B; Gemma 3 1B para dispositivos muito limitados.',
          '**RAM mínima para modelos 3B:** 6 GB de RAM do dispositivo. Abaixo de 6 GB, use modelos de 1.7B.',
          '**Play Store vs F-Droid:** Layla, PocketPal AI e Private AI estão no Google Play. O MLC Chat é baixado como APK pela documentação Android da MLC. Maid está no Google Play, no GitHub e no F-Droid. Ollama via Termux funciona melhor com o Termux do F-Droid ou do GitHub.',
          '**Só quer uma resposta rápida sobre qual app instalar?** Veja as [escolhas rápidas de apps LLM para Android](/pt/prompt-bites/best-local-llm-apps-android) — MLC Chat, Pocketpal e Termux + Ollama em resumo.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa',
        content:
          '**Esta comparação segue a ficha da loja, o README ou a documentação de cada app; a PromptQuorum não executou os apps nem mediu sua velocidade.** A documentação Android da MLC descreve execução em GPU para o MLC Chat; o README do PocketPal AI cita caminhos CPU, GPU (OpenCL na Qualcomm Adreno para Android) e NPU (Qualcomm Hexagon).',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Segundo a documentação Android da MLC, o MLC Chat roda na GPU do celular, mas o APK dele para Android não recebe atualização desde 26 de setembro de 2024.',
          },
        ],
        columns: ['App', 'Fonte de instalação', 'Ideal para'],
        rows: [
          {
            'App': '[MLC Chat](https://llm.mlc.ai)',
            'Fonte de instalação': 'APK',
            'Ideal para': 'Chat na GPU (APK instalado manualmente)',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Fonte de instalação': 'Google Play, GitHub, F-Droid',
            'Ideal para': 'Usuários de código aberto / F-Droid, acesso GGUF completo',
          },
          {
            'App': '[Layla](https://www.layla-network.ai)',
            'Fonte de instalação': 'Google Play',
            'Ideal para': 'Iniciantes, downloads de modelos curados',
          },
          {
            'App': '[Ollama via Termux](https://ollama.com)',
            'Fonte de instalação': 'Termux (F-Droid, GitHub)',
            'Ideal para': 'Usuários avançados, acesso a API, uso de ferramentas',
          },
          {
            'App': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'Fonte de instalação': 'Google Play',
            'Ideal para': 'Usuários que priorizam a privacidade',
          },
          {
            'App': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'Fonte de instalação': 'Google Play',
            'Ideal para': 'A maioria dos usuários — interface refinada + ecossistema GGUF completo',
          },
          {
            'App': '[MemoryAI](/pt/power-local-llm/memoryai-review)',
            'Fonte de instalação': 'Google Play',
            'Ideal para': 'Documentos, memória editável, Modo Criança',
          },
          {
            'App': '[Laria](/pt/power-local-llm/laria-review)',
            'Fonte de instalação': 'Google Play',
            'Ideal para': 'Modelos locais e endpoints na nuvem (app pago)',
          },
          {
            'App': '[Mobile LM Server](/pt/power-local-llm/chaterminal-review)',
            'Fonte de instalação': 'Google Play',
            'Ideal para': 'Servidor de API local no celular (anúncios, compras no app)',
          },
          {
            'App': '[On Device LLM](/pt/power-local-llm/on-device-llm-review)',
            'Fonte de instalação': 'Google Play',
            'Ideal para': 'Chat offline simples (sem atualização desde 11 set 2026)',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'Qual app você deve escolher?',
        content:
          '**O app certo depende do chipset do seu dispositivo e de quanto você valoriza a personalização frente à simplicidade.** Os usuários de Android se dividem nitidamente entre quem quer uma experiência nativa refinada (PocketPal AI, Layla) e quem quer controle máximo (Ollama via Termux, Maid). Ao contrário do iPhone, o Android permite ambos. Para entender melhor como os tamanhos de modelos se relacionam com os requisitos de RAM em diferentes dispositivos, veja o [guia de requisitos de VRAM →](/pt/local-llms/how-much-vram-local-llm).',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Escolha o MLC Chat se você quer execução na GPU do celular e aceita instalar manualmente um APK sem atualização desde setembro de 2024. Escolha o PocketPal AI se você quer um app versátil com amplo suporte a modelos GGUF e uma interface refinada. Escolha Ollama via Termux se você quer uma API de IA local completa no celular e está confortável com um terminal. Escolha o Maid se você quer uma opção totalmente de código aberto, distribuída pelo F-Droid, sem dependência do Google. Escolha a Layla se você é novo em IA local e quer downloads de modelos curados. Escolha o Private AI se a privacidade de dados e as permissões mínimas são a sua principal preocupação.',
          },
        ],
        items: [
          '**Celular Snapdragon:** Segundo a documentação Android da MLC, o APK de demonstração é compilado para o Samsung S23 (Snapdragon 8 Gen 2). Comece com o MLC Chat somente se aceitar instalar manualmente um APK sem atualização desde setembro de 2024; caso contrário, comece com o PocketPal AI. Se você precisa de modelos que não estão na biblioteca do MLC Chat, adicione o PocketPal AI como seu segundo app — ele cobre o ecossistema GGUF completo.',
          '**Qualquer Android, personalização em primeiro lugar:** Ollama via Termux + um front-end de chat conectado ao servidor Ollama local é uma configuração capaz. Requer ~30 minutos de trabalho no terminal, mas dá acesso a API compatível com OpenAI, uso de ferramentas e toda a biblioteca de modelos do Ollama.',
          '**Celular sem Google / privacidade:** Maid pelo F-Droid. Sem dependência do Play Services.',
          '**Documentos, uma memória editável ou uma criança usando o celular:** MemoryAI. Gratuito e offline, com Modo Criança protegido por PIN; as lojas indicam 4 GB de RAM ou mais.',
          '**Modelos locais e endpoints na nuvem em um app pago:** Laria. Leia antes as notas sobre conteúdo e classificação etária.',
          '**Uma API local no estilo OpenAI ou Ollama no celular:** Mobile LM Server. Espere anúncios e compras no app.',
          '**Um chat offline simples e gratuito com modelos integrados:** On Device LLM. É um app na versão 1.0 sem atualização desde 11 de setembro de 2026, então pode estar sem manutenção.',
          '**Celular com 8 GB de RAM:** PocketPal AI ou Maid com Qwen3 1.7B ou SmolLM2 1.7B.',
          '**Samsung Galaxy (qualquer modelo):** Esteja ciente do encerramento agressivo de processos em segundo plano da Samsung. Fixe o app de IA na bandeja de recentes e adicione-o à lista de exceções em Cuidado do dispositivo → Bateria → Apps em modo de suspensão para evitar a interrupção durante a inferência.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se você tem um celular Snapdragon e quer principalmente chat offline, execute tanto o MLC Chat quanto o PocketPal AI (para trabalho mais extenso com modelos não disponíveis na biblioteca do MLC Chat). São apps independentes, então você pode instalar os dois.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'Comparativo de chipsets: Snapdragon vs MediaTek vs Tensor',
        content:
          '**O chipset do seu celular determina quais caminhos de GPU e NPU um app pode usar.** Snapdragon, MediaTek Dimensity e Google Tensor usam software de GPU e de mecanismo de IA diferentes, então confira o README ou a ficha da loja de um app para ver os chips que ele cita. A PromptQuorum não mediu nenhum chipset para esta página.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Segundo a documentação Android da MLC, o APK de demonstração é compilado para o Samsung S23 (Snapdragon 8 Gen 2) e exige um celular físico com GPU móvel.',
          },
        ],
        columns: ['Chipset', 'Encontrado em'],
        rows: [
          {
            'Chipset': 'Snapdragon 8 Elite',
            'Encontrado em': 'Galaxy S25 series, OnePlus 13, Xiaomi 15 Pro',
          },
          {
            'Chipset': 'Google Tensor G4',
            'Encontrado em': 'Série Pixel 9',
          },
          {
            'Chipset': 'MediaTek Dimensity 9400',
            'Encontrado em': 'Oppo Find X8 Pro, Vivo X200 Pro',
          },
          {
            'Chipset': 'Snapdragon 8 Gen 3',
            'Encontrado em': 'Galaxy S24 Ultra, OnePlus 12',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ Aviso: o app MLC Chat não recebe atualizações desde 26 de setembro de 2024 (há mais de dois anos) e pode estar sem manutenção; verifique antes de depender dele. A documentação da MLC não o oferece no Google Play, apenas como APK.** **O MLC Chat (Machine Learning Compilation Chat) é o app Android do projeto MLC LLM.** Desenvolvido pela equipe da MLC AI, ele compila modelos usando o framework MLC LLM, e os executa na GPU do celular; a documentação Android não descreve uso do NPU.',
        items: [
          '**Biblioteca de modelos:** Curada — o MLC Chat inclui um conjunto de modelos pré-compilados otimizados para celular. A importação de modelos personalizados está disponível, mas requer a cadeia de ferramentas de compilação do MLC — não é um processo de um único toque.',
          '**Uso da GPU:** roda na GPU móvel, segundo a documentação Android da MLC; nenhum caminho NPU está documentado.',
          '**Caminho de instalação:** APK pela documentação Android da MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)), não pelo Google Play. O APK de demonstração é de setembro de 2024 e a documentação diz que ele é compilado para o Samsung S23 com Snapdragon 8 Gen 2. Código-fonte em [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). O APK de Android mais recente no [repositório de versões binárias](https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024) da MLC foi publicado em 26 de setembro de 2024; o repositório do código-fonte ainda recebe commits (o último em 12 de dezembro de 2026), mas nenhum APK de Android mais novo foi publicado.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Os modelos do MLC Chat são convertidos para o formato próprio do MLC e incluídos no app. Para um modelo fora da sua biblioteca (por exemplo, um Mistral Small com fine-tuning ou um modelo específico de domínio), a documentação Android do MLC descreve como converter o modelo e compilar o seu próprio app; o PocketPal AI e o Maid carregam um arquivo GGUF diretamente.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid é o app de LLM local para Android totalmente de código aberto — construído com React Native, usando llama.cpp como backend de inferência e instalável sem o Google Play a partir do GitHub ou do F-Droid.** Ele suporta importação direta de GGUF do gerenciador de arquivos.',
        items: [
          '**Biblioteca de modelos:** Segundo o README, qualquer arquivo de modelo GGUF pode ser carregado do armazenamento local.',
          '**Qualidade da interface:** Editor de prompt do sistema, controles de temperatura e gerenciamento básico do histórico de chat estão presentes.',
          '**Confiabilidade offline:** Os limites em segundo plano de ROMs de fabricantes (Samsung, OnePlus) ainda se aplicam.',
          '**Armazenamento:** Carrega arquivos GGUF do armazenamento local, segundo o README.',
          '**Caminho de instalação:** Google Play (página atualizada em 2 de setembro de 2026), releases do GitHub (versão 3.0.0, 10 de março de 2026) e F-Droid, cuja página ainda mostra a versão anterior 2.0.4 de abril de 2025. Código-fonte em [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). O último commit é de 29 de outubro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se você está no GrapheneOS ou em uma versão de Android sem Google, o Maid não tem dependência do Google Play Services. Baixe o APK atual da página de releases do GitHub e faça sideload com ADB, ou use o cliente F-Droid (a página dele ainda mostra a versão anterior 2.0.4).',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**O Layla é um app de LLM local para Android amigável para iniciantes: durante a configuração você escolhe um uso (Basic, Assistant, Friend, Roleplay, Image generation, Cloud ou Expert) e o Layla se configura para ele, segundo a página de download.**',
        items: [
          '**Biblioteca de modelos:** O Layla sugere modelos durante a configuração; o site dele descreve carregar seu próprio arquivo GGUF e executar modelos GGUF, LiteRT-LM e ExecuTorch com controle sobre quantizações e samplers.',
          '**Armazenamento:** A Layla gerencia o armazenamento de modelos internamente.',
          '**Caminho de instalação:** Google Play Store, como compra única (sem assinatura); a [página de download](https://www.layla-network.ai/download) do desenvolvedor também oferece um APK direto gratuito com recursos limitados.',
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux é um caminho para uma API local completa compatível com OpenAI no Android, com uso de ferramentas, chamadas de funções e a possibilidade de conectar outros apps a um modelo rodando localmente.** A configuração leva de 20 a 30 minutos e exige familiaridade com o terminal, mas o resultado é o mesmo ecossistema Ollama usado no Mac e no Linux, agora no celular. Outros apps citados aqui, como Mobile LM Server e On Device LLM, também oferecem uma API local com configuração mais simples.',
        numberedItems: [
          'Instale o Termux pelo F-Droid ou pelo GitHub em vez do Google Play: o Termux descreve a compilação do Google Play como experimental, com funções ausentes e erros em comparação com a compilação do F-Droid.',
          'No Termux: `pkg update && pkg install curl`',
          'Instale o Ollama: `pkg install ollama` — instala o pacote Ollama do repositório do Termux.',
          'Baixe um modelo: `ollama pull qwen3:1.7b` ou `ollama pull phi4-mini`.',
          'Inicie o servidor: `ollama serve` (mantenha-o rodando em uma sessão do Termux ou use um widget em segundo plano).',
          'Interaja via Termux: `ollama run phi4-mini` — ou conecte qualquer app que suporte um endpoint compatível com OpenAI em `http://localhost:11434`.',
        ],
        items: [
          '**Biblioteca de modelos:** A biblioteca completa de modelos do Ollama está disponível via `ollama pull [nome-do-modelo]`.',
          '**Uso da GPU:** O pacote `ollama` do Termux é compilado com um backend Vulkan ([script de compilação](https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh)); se ele usa a GPU do seu celular depende do chip e do driver, e a PromptQuorum não testou isso.',
          '**Uso de ferramentas e chamadas de funções:** Suportado pela API do Ollama, segundo a documentação do Ollama. Conecte qualquer frontend capaz de uso de ferramentas a localhost:11434.',
          '**Confiabilidade em segundo plano:** Problemática na Samsung e na OnePlus sem lista de exceções de otimização de bateria. Crie um atalho do Termux:Widget para `ollama serve` e fixe o Termux na bandeja de recentes. O Samsung One UI requer desativar explicitamente "Apps em modo de suspensão" para o Termux.',
          '**Caminho de instalação:** Termux pelo F-Droid, depois `pkg install ollama`.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ollama via Termux em um celular provavelmente será mais lento que o Ollama em um desktop com GPU dedicada, já que um celular tem muito menos memória e poder de processamento. Use-o pela conveniência (API de bolso offline, consultas rápidas longe da mesa), não pelo desempenho. Para qualidade de modelos grandes no celular, a conexão remota a uma máquina doméstica rodando Ollama via Open WebUI no Chrome continua sendo a melhor opção.',
          },
          {
            type: 'tip',
            text: 'Instale o complemento Termux:Widget e crie um atalho de um único toque que execute `ollama serve`. Isso permite iniciar o servidor do Ollama a partir do widget da tela inicial do Android sem abrir o Termux. Uma vez servindo, qualquer app configurado para usar `localhost:11434` se conecta automaticamente.',
          },
        ],
      },
      privateAI: {
        id: 'private-ai',
        title: 'Private AI',
        content:
          '**Private AI é um app de LLM local para Android voltado a usuários preocupados com privacidade que querem inferência no dispositivo e uma configuração simples.** Nenhuma auditoria independente do seu comportamento de rede é citada aqui; confira a seção Segurança dos dados e a lista de permissões no Google Play antes de confiar a ele textos sensíveis.',
        items: [
          '**Biblioteca de modelos:** Conjunto curado de modelos.',
          '**Uso offline:** Feito para funcionar offline depois do download do modelo; teste em modo avião no seu celular.',
          '**Permissões:** Confira a lista de permissões no Google Play antes de instalar; ela pode mudar com atualizações.',
          '**Caminho de instalação:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se você lida com textos profissionais sensíveis — minutas jurídicas, anotações médicas, conteúdo empresarial confidencial — leia primeiro a seção Segurança dos dados e as permissões do Private AI e siga as regras da sua organização. Para produtividade geral, na nossa avaliação editorial, o PocketPal AI se encaixa melhor.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**Na nossa avaliação editorial, o PocketPal AI é a escolha para a maioria dos usuários de Android em 2026.** Ele combina o ecossistema completo de modelos GGUF (qualquer modelo do Hugging Face), aceleração GPU e uma interface nativa móvel refinada.',
        items: [
          '**Biblioteca de modelos:** Ecossistema GGUF completo — navegue e baixe diretamente do Hugging Face dentro do app, ou importe arquivos GGUF locais. Isso cobre a mesma amplitude do Maid adicionando uma interface de descoberta curada.',
          '**Uso da GPU e do NPU:** O README cita caminhos CPU, GPU (OpenCL na Qualcomm Adreno para Android) e NPU (Qualcomm Hexagon) com alternativa de reserva; o caminho usado depende do celular e do modelo.',
          '**Qualidade da interface:** Navegação por gestos, gerenciamento de conversas, editor de prompt do sistema, benchmarking de modelos e um painel de configurações por modelo. Construído com React Native + llama.rn.',
          '**Armazenamento:** Os modelos são baixados dentro do app ou adicionados a partir do armazenamento local, segundo o README.',
          '**Caminho de instalação:** Google Play Store. Código-fonte em [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'A ferramenta de benchmarking de modelos dentro do app do PocketPal AI (executa um prompt curto e mede tok/seg) é útil para comparar tamanhos de modelos no seu celular específico. Execute-a no Phi-4 Mini, Qwen3 1.7B e Qwen3 4B para encontrar o teto de velocidade prático do seu dispositivo antes de se comprometer com um modelo para uso diário.',
          },
        ],
      },
      memoryAI: {
        id: 'memoryai',
        title: 'MemoryAI: chat offline com memória editável',
        content:
          '**MemoryAI é um app de chat gratuito e offline para Android, com perguntas sobre documentos, uma memória editável no dispositivo e um Modo Criança protegido por PIN.**',
        items: [
          '**Biblioteca de modelos:** os modelos são baixados dentro do app (de 0,3 a 4 GB cada) e arquivos GGUF próprios podem ser importados do Hugging Face. Usa dois motores de inferência: llama.cpp e o LiteRT do Google.',
          '**Recursos:** perguntas sobre documentos, uma memória de agente que você pode abrir, editar e apagar, voz mãos livres (segundo o manual do desenvolvedor, o ditado do Android pode funcionar online) e leitura em voz alta, compreensão de imagens com modelos de visão e um Modo Criança travado por um PIN dos responsáveis.',
          '**Requisitos e preço:** Android 9+, 4 GB de RAM ou mais. Gratuito, sem anúncios, assinaturas ou compras no app.',
          '**Privacidade e licença:** segundo o desenvolvedor, conversas, documentos e memórias ficam no dispositivo depois do download do modelo. O app envia eventos de uso e relatórios de falhas (sem conteúdo das conversas, segundo o desenvolvedor).',
          '**Instalação:** Google Play Store (mais de 5 mil downloads). Lançado em 30 de março de 2026, portanto é um app jovem. O Google Play lista a versão 1.0.94 (atualizada em 24 de dezembro de 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm das páginas das lojas, da política de privacidade e do desenvolvedor, que revisou o nosso texto; a PromptQuorum não testou o MemoryAI em um celular. Notas completas: [análise do MemoryAI](/pt/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: assistente pago com modelos locais e na nuvem',
        content:
          '**O Laria é um assistente Android pago que combina modelos locais baixáveis com endpoints na nuvem opcionais.**',
        items: [
          '**Modelos e endpoints:** baixa modelos locais (Gemma, Granite, Qwen, Phi, SmolLM, Mistral e outros, em versões LiteRT, ONNX e GGUF, segundo o desenvolvedor) e também pode se conectar a endpoints na nuvem e de servidor, como OpenAI, Anthropic, Gemini, OpenRouter, Ollama e LM Studio, então nem tudo fica no celular.',
          '**Recursos:** chat com entrada de imagem e voz. As pontuações de modelos na página do desenvolvedor vêm de seus próprios benchmarks, não dos nossos.',
          '**Preço e atualização:** instalação paga (US$ 3,99 na Play Store dos EUA em 26 de dezembro de 2026; os preços no Brasil podem variar; outros países têm preço local). Última atualização em 24 de dezembro de 2026, mais de 1 mil downloads. Nenhum número de versão é divulgado.',
          '**Privacidade e conteúdo:** o aviso de privacidade do desenvolvedor diz que nada é coletado com um modelo local, mas o cartão de segurança dos dados do Play também lista a localização como possivelmente compartilhada. Respostas de exemplo na página de modelos do desenvolvedor incluem textos de companhia sexualmente explícitos, e o Play mostra classificação Teen.',
          '**Instalação:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm da ficha do Play e das páginas do desenvolvedor; a PromptQuorum não testou o Laria em um celular. Notas completas: [análise do Laria](/pt/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: servidor de API local no seu celular',
        content:
          '**O Mobile LM Server (título no Play “Mobile LM Server: LM Studio AI”) executa modelos no celular e oferece um servidor de API compatível com OpenAI e Ollama.**',
        items: [
          '**Motores e API:** motores LiteRT-LM e llama.cpp (GGUF), um servidor de API compatível com OpenAI e Ollama e roteamento híbrido opcional para a nuvem, segundo a ficha.',
          '**Custo e anúncios:** instalação gratuita, mas o Play marca “Contém anúncios” e “Compras no app”; o que as compras liberam não está documentado.',
          '**Atualização e alcance:** versão 1.2.2, atualizada em 25 de dezembro de 2026, Android 8.0+, mais de 1 mil downloads, nota 3,5 em 54 avaliações.',
          '**Privacidade e licença:** a política de privacidade diz que prompts e respostas nunca são enviados, mas lista eventos de abertura e de modelo, registros de falhas e localização aproximada para exibição de anúncios; o cartão de segurança dos dados diz “Nenhum dado coletado”, mas lista a localização como possivelmente compartilhada. A página do desenvolvedor não liga a nenhum repositório de código-fonte nem indica licença. “Chaterminal” é só o nome do desenvolvedor, sem relação com a ferramenta de terminal do GitHub de mesmo nome.',
          '**Instalação:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm da ficha do Play e da política de privacidade do desenvolvedor; a PromptQuorum não testou o Mobile LM Server em um celular. Notas completas: [análise do Mobile LM Server](/pt/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: chat offline simples com modelos integrados',
        content:
          '**O On Device LLM (título no Play “Local LLM”, da Feather AI) é um app de chat Android gratuito com sete modelos integrados e uma API local opcional.**',
        items: [
          '**Modelos:** sete modelos integrados e um link GGUF colável; os downloads vêm do Hugging Face por padrão. O motor de inferência não é citado.',
          '**API local:** uma API opcional compatível com OpenAI na porta 11434, desativada por padrão e sem autenticação.',
          '**Preço e atualização:** instalação gratuita, sem anúncios segundo a descrição. Versão 1.0, atualizada em 11 de setembro de 2026 (106 dias antes de 26 de dezembro de 2026, então pode estar sem manutenção), Android 7.0+ (64 bits), mais de 1.000 instalações.',
          '**Privacidade e licença:** o cartão de segurança dos dados do Play diz “Nenhum dado coletado”, mas a política de privacidade diz que o Firebase Analytics registra eventos anônimos, e o endereço de contato dela é um texto provisório (SUPPORT@EXAMPLE.COM). Nenhum repositório de código público foi encontrado.',
          '**Instalação:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm da ficha do Play e das páginas do desenvolvedor; a PromptQuorum não testou o On Device LLM em um celular. Notas completas: [análise do On Device LLM](/pt/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: cliente para Open WebUI e seus próprios endpoints',
        content:
          '**O Conduit é um cliente para Android e iPhone do seu próprio servidor Open WebUI que também se conecta diretamente a endpoints compatíveis com OpenAI, Ollama, OpenRouter e agentes Hermes.**',
        items: [
          '**Backends:** Open WebUI, LibreChat (beta), endpoints diretos compatíveis com OpenAI, Ollama, OpenRouter e agentes Hermes; só no iPhone o modelo no aparelho da Apple (iOS 26) roda no próprio celular.',
          '**Recursos:** Chat com streaming, anexos de arquivos e imagens, entrada por voz e modo de chamada de voz, widgets na tela inicial e menu de compartilhamento.',
          '**Requisitos e preço:** Android 7.0 ou superior segundo o site. O Google Play lista o app com botão Instalar e sem preço, e há APKs gratuitos anexados às versões do GitHub.',
          '**Privacidade e licença:** A política de privacidade diz que nenhum backend do desenvolvedor recebe o seu conteúdo; um relé push opcional só transporta notificações criptografadas. Código-fonte sob GPL-3.0.',
          '**Caminho de instalação:** Google Play ou o APK das versões do GitHub. A versão 4.3.5 foi lançada em 21 de dezembro de 2026; a página do Play mostra mais de 50 mil downloads.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm da página do Play e do site, da política de privacidade e do repositório do GitHub do desenvolvedor; a PromptQuorum não testou o Conduit em um celular. Notas completas: [análise do Conduit](/pt/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: app de agente para desktop e celular',
        content:
          '**O Skales é um app de agente de IA proprietário para Windows, Mac, Linux, Android e iPhone; o app para celular está disponível no Google Play.**',
        items: [
          '**O que faz:** Segundo o desenvolvedor, um agente que planeja e executa tarefas de várias etapas com ferramentas e memória, usando o modelo que você escolher. O app do celular funciona sozinho ou se emparelha com o desktop por QR code por meio de um relé criptografado de ponta a ponta, e a página mobile diz que ele também pode rodar um modelo no aparelho. Não verificamos nada disso.',
          '**Modelos:** Para o app Skales como um todo, o desenvolvedor cita um modelo de teste gratuito, suas próprias chaves de provedor, Skales Local, Ollama e LM Studio; não verificamos quais deles o app do celular suporta.',
          '**Requisitos e preço:** Android 10 ou superior segundo o desenvolvedor. O Skales é gratuito para uso privado, educação e empresas de até duas pessoas; a página do Google Play (lida em 26 de dezembro de 2026) mostra o app para celular como gratuito para instalar, com mais de 1 mil downloads.',
          '**Privacidade e licença:** O aviso de privacidade descreve o Skales como programas instalados, não como um serviço em nuvem; as chaves de API ficam no armazenamento seguro do sistema operacional no Android e no iOS. A licença é proprietária e o código-fonte não é publicado, então essas afirmações não podem ser auditadas de forma independente.',
          '**Caminho de instalação:** Google Play. O app para celular foi atualizado pela última vez no Google Play em 24 de novembro de 2026 (versão móvel 2.9.70); a versão para desktop 12.9.70 foi lançada em 24 de novembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm do site, do aviso de privacidade, da licença e do repositório do GitHub do desenvolvedor; a PromptQuorum não testou o Skales em um celular. Notas completas: [análise do Skales](/pt/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: espaço de agentes em beta fechado com APK para Android',
        content:
          '**O Prefy é um espaço de agentes multimodelo cuja versão para Android é um APK assinado ou um app web no Chrome, além de apps para Mac, Windows e Linux.**',
        items: [
          '**O que faz:** O fabricante descreve agentes que compartilham uma memória editável, mais de 40 conectores e etapas de aprovação antes de enviar, reservar ou pagar, sincronizados com os apps de desktop e um bot do Telegram. Não verificamos nada disso.',
          '**Modelos:** O app para celular é um cliente do espaço de trabalho. O fabricante cita Claude, Codex, Gemini, Grok, Cursor (renomeado Grok Build) e Ollama local como provedores e descreve o Ollama para configurações de desktop e Linux; rodar um modelo no próprio celular não está documentado.',
          '**Requisitos e preço:** Android 11 ou superior segundo o fabricante (pacote com.prefy.app). O Prefy está em beta fechado com 100 mensagens iniciais; os preços públicos vêm depois do beta.',
          '**Privacidade e licença:** A política de privacidade nomeia a Dear Innovations OÜ, na Estônia, e diz que os prompts vão ao provedor de IA escolhido. Não foi encontrado código-fonte público do app (o repositório MIT no GitHub contém documentos de referência) e não se informa se os prompts para modelos locais passam pelos servidores do Prefy.',
          '**Instalação:** APK assinado em [prefy.com/download/android](https://prefy.com/download/android) ou o app web em [cloud.prefy.com](https://cloud.prefy.com); a página de download não traz link para uma página no Google Play. A entrada mais recente do registro de mudanças é de 13 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm do site, da política de privacidade e do registro de mudanças do fabricante; a PromptQuorum não testou o Prefy em um celular. Notas completas: [análise do Prefy](/pt/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: IA local com conexão ao computador',
        content: '**O Zero1LLM é um app de IA local proprietário cuja versão Android está no Google Play, ao lado de apps para Windows, Mac e Linux.**',
        items: [
          '**O que faz:** Segundo a ficha do Play, executa modelos compatíveis no celular, conecta-se ao Zero1LLM no Mac ou PC ou usa provedores em nuvem, com busca na web com fontes e anexos.',
          '**Preço:** O fabricante anuncia um plano gratuito com o app móvel incluído; os pagos começam em US$ 15 por mês.',
          '**Privacidade:** Segundo a política, chats locais ficam nos seus dispositivos; mensagens retransmitidas entre celular e computador passam por servidores do fabricante e são apagadas após a entrega, no máximo em três horas.',
          '**Instalação:** Google Play; a ficha mostra atualização em 23 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados vêm da ficha do Play, do site e da política de privacidade do fabricante; a PromptQuorum não testou o Zero1LLM em um celular. Notas completas: [análise do Zero1LLM](/pt/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: cliente de chat para suas próprias chaves de API e endpoints',
        content:
          '**O Kelivo é um cliente de chat para Android, iPhone e desktop que se conecta às suas próprias chaves de API e a endpoints compatíveis com OpenAI, em vez de executar modelos no celular.**',
        items: [
          '**Backends:** Suas próprias chaves de API, login com conta do ChatGPT, Grok ou Kimi Code e qualquer endpoint compatível com OpenAI, inclusive modelos auto-hospedados; o Kelivo não executa os modelos por conta própria.',
          '**Recursos:** Chat com busca na web, servidores MCP, skills, memória de longo prazo, entrada de imagens e documentos, entrada e saída de voz, e espaços de trabalho em que o modelo pode editar arquivos em um sandbox de Linux no celular.',
          '**Requisitos e preço:** Android 7.0 ou superior segundo o README. Grátis; o APK vem das versões do GitHub, e a PromptQuorum não encontrou página no Google Play em 26 de dezembro de 2026.',
          '**Privacidade e licença:** A política de privacidade diz que o desenvolvedor não coleta dados pessoais nem usa SDKs de análise; os prompts vão para os provedores que você configurar. O texto lido é anterior a vários recursos. Código-fonte sob AGPL-3.0.',
          '**Caminho de instalação:** APK das versões do GitHub (arm64-v8a, armeabi-v7a ou x86_64). A versão 1.3.10 foi lançada em 14 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os dados acima vêm do README, da versão do GitHub e da política de privacidade; a PromptQuorum não testou o Kelivo em um celular. Notas completas: [análise do Kelivo](/pt/power-local-llm/kelivo-review).',
          },
        ],
      },
      synaplan: {
        id: 'synaplan',
        title: 'Synaplan: cliente para celular do serviço hospedado ou do seu próprio servidor',
        content:
          '**O Synaplan é um app para Android que funciona como cliente de um servidor Synaplan: [por padrão, o serviço hospedado pelo fabricante](https://docs.synaplan.com/mobile-apps), a metadist data management GmbH, ou a sua própria instância auto-hospedada.**',
        items: [
          '**Para onde vai o seu texto:** Na configuração padrão, as conversas e os arquivos enviados vão para o serviço hospedado pelo fabricante. Você pode apontar o app para o seu próprio servidor; se o texto sai dele ou não depende então do modelo configurado ali (local via Ollama ou um provedor na nuvem). Nenhuma das duas páginas nas lojas descreve um modelo que rode no celular.',
          '**Recursos listados pela loja:** perguntas sobre os seus próprios arquivos com fontes, pastas de conhecimento, entrada por voz, conversas de voz ao vivo e geração de imagens.',
          '**Requisitos e preço:** instalação gratuita, com assinaturas opcionais cobradas pelo Google Play.',
          '**Privacidade e licença:** Segundo a seção de segurança de dados preenchida pelo desenvolvedor no Google Play, o app pode coletar dados, incluindo informações pessoais, e compartilhar informações pessoais e mensagens com terceiros; os dados são criptografados em trânsito e é possível pedir a exclusão. A [plataforma do servidor](https://github.com/metadist/synaplan) é publicada sob Apache 2.0.',
          '**Instalação:** [Google Play](https://play.google.com/store/apps/details?id=com.synaplan.app), com o nome Synaplan: AI Chat & Knowledge. A página foi atualizada pela última vez em 9 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'As informações acima vêm da página na loja e da documentação do fabricante, lidas em 25 de dezembro de 2026; a PromptQuorum não testou o Synaplan em um celular. Mais detalhes: [análise do Synaplan](/pt/power-local-llm/synaplan-review).',
          },
        ],
      },
      seekerclaw: {
        id: 'seekerclaw',
        title: 'SeekerClaw: agente no celular com modelo na nuvem ou seu próprio servidor',
        content:
          '**O SeekerClaw é um app de código aberto para Android que executa um agente de IA no seu celular, com quem você conversa pelo Telegram ou Discord; [o modelo não roda no celular](https://github.com/sepivip/SeekerClaw#limits).**',
        items: [
          '**Para onde vai o seu texto:** Os prompts e o contexto da conversa são enviados ao provedor de modelos escolhido (Claude, OpenAI, xAI Grok, OpenRouter) ou ao seu próprio servidor compatível com OpenAI; o README e o registro de mudanças citam o Ollama. As mensagens passam pelo Telegram ou Discord.',
          '**Ordem da configuração:** Os [passos do README](https://github.com/sepivip/SeekerClaw#get-started) começam com um provedor na nuvem e só depois adicionam um endpoint próprio nas configurações. O formulário exige uma chave de API não vazia e avisa que com http:// a chave é enviada sem criptografia. Não conectamos o app a nenhum servidor.',
          '**Recursos listados pelo projeto:** Ferramentas do celular, memória de longo prazo, tarefas agendadas, busca na web, habilidades e ferramentas remotas via MCP. Os recursos opcionais de carteira Solana podem movimentar dinheiro de verdade, e segundo o README as transações não podem ser desfeitas.',
          '**Requisitos e preço:** Android 14 ou mais recente em arm64, 4 GB de RAM ou mais segundo as notas do projeto e um token de bot do Telegram na configuração. O app é gratuito; um provedor de modelos pode cobrar de você. O README o chama de beta.',
          '**Privacidade e licença:** A [política de privacidade](https://seekerclaw.xyz/privacy.html) diz que os desenvolvedores não mantêm nenhum servidor que receba seus dados. Diz também que o Firebase Analytics vem ativado por padrão e pode ser desativado. [Código-fonte](https://github.com/sepivip/SeekerClaw) sob licença MIT.',
          '**Instalação:** [Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) ou o APK no GitHub Releases. A [versão 2.4.0](https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0) foi lançada em 30 de novembro de 2026; o último commit que encontramos é de 25 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'As informações acima vêm do README, do código-fonte, da política de privacidade e da página na loja, lidos em 25 de dezembro de 2026; a PromptQuorum não testou o SeekerClaw em um celular. Mais detalhes: [análise do SeekerClaw](/pt/power-local-llm/seekerclaw-review).',
          },
        ],
      },
      jenny: {
        id: 'jenny',
        title: 'Jenny: agente no celular cujo APK do GitHub pode usar seu próprio servidor de modelos',
        content:
          '**O Jenny é um agente de IA gratuito e de código aberto para Android que guarda memória e arquivos no celular; [só o APK gratuito do GitHub pode usar um servidor de modelos que você mesmo mantém](https://jenny.flagdizero.com/docs/reference/local-models/), como Ollama ou LM Studio.** O app não traz nenhum modelo.',
        items: [
          '**Duas versões, um nome:** O [app de mesmo nome no Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=pt-BR) é uma assinatura com 3 dias de teste e depois um plano mensal. Sua [política de privacidade](https://jenny.flagdizero.com/play/privacy/en/) diz que as solicitações passam pelo servidor do desenvolvedor e por um serviço de roteamento até um provedor de modelos que não retém dados.',
          '**Para onde vai o seu texto (versão do GitHub):** Com seu próprio servidor ou sua própria chave de API, o provedor de modelos escolhido recebe mensagens, resultados de ferramentas e arquivos que o agente lê. A [página de privacidade](https://jenny.flagdizero.com/privacy/) diz que não há conta nem servidor Jenny. As buscas na web vão para o Bing quando o agente usa a ferramenta de busca, e o app consulta o GitHub diariamente em busca de atualizações.',
          '**Antes de conectar um servidor:** O [guia de modelos locais](https://jenny.flagdizero.com/docs/reference/local-models/) diz que o caminho completo de um celular até o seu próprio servidor na sua rede com TLS não foi verificado em um aparelho real. O desenvolvedor recomenda HTTPS para endereços que não sejam o próprio celular. Não conectamos o app a nenhum servidor.',
          '**Segurança:** O [modelo de segurança](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/SECURITY.md) diz que `python_exec` não é um sandbox, que a injeção de prompt não está resolvida e que as chaves de API são armazenadas em texto puro.',
          '**Recursos listados pelo desenvolvedor:** Memória em Markdown no aparelho, tarefas agendadas, pequenos apps criados a partir de uma descrição no chat e uso de outros apps por um serviço de acessibilidade no Android 14 ou mais recente.',
          '**Instalação e licença:** [APK assinado no GitHub](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), cerca de 82 MB, Android 8 ou mais recente; a instalação é manual (sideload). O APK é gratuito; um provedor de modelos hospedado pode cobrar de você. O código é AGPL-3.0, com nome e mascote excluídos. A [versão 3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) foi lançada em 18 de dezembro de 2026; a última atualização do projeto é de 22 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'As informações acima vêm da documentação, das políticas de privacidade, do repositório de código e da página na loja, lidos em 25 de dezembro de 2026; a PromptQuorum não testou o Jenny em um celular. Mais detalhes: [análise do Jenny](/pt/power-local-llm/jenny-review).',
          },
        ],
      },
      nobodywhoChat: {
        id: 'nobodywho-chat',
        title: 'NobodyWho Chat: chat offline que ainda envia dados de falhas',
        content:
          '**NobodyWho Chat é um app Android gratuito e de código aberto que executa no celular um modelo baixado; na loja aparece como [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).**',
        items: [
          '**Modelos e recursos:** a [publicação do desenvolvedor](https://www.nobodywho.ai/posts/nobodywho-chat-app) cita Gemma 4, Ministral, Granite, LFM e Qwen entre os modelos baixados dentro do app. O desenvolvedor também descreve entrada de imagem e áudio em modelos multimodais, recursos de voz e chamada de ferramentas em alguns modelos. A lista de modelos lida pelo app oferecia, na consulta, modelos de chat de cerca de 0,5 a 3,8 GB.',
          '**Para onde vai o seu texto:** segundo a [política de privacidade](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/), as conversas são processadas e armazenadas no celular. Relatórios anônimos de falhas e dados de desempenho de uma amostra de sessões vão para o serviço de diagnóstico Sentry; incluem o tipo de erro, a versão do app e do sistema, o modelo do aparelho e o nome do modelo, não as suas mensagens. A política não descreve nenhuma opção para desativar esses relatórios. O Google Play informa que dados sobre o app e de desempenho são coletados e podem ser compartilhados.',
          '**Busca na web:** fica desativada até você ativá-la. Então consultas curtas vão para DuckDuckGo, Brave Search ou Mojeek, e o app carrega páginas de resultado desses sites.',
          '**Requisitos e preço:** gratuito, sem conta nem assinatura. Não encontramos requisitos para Android nas páginas consultadas; o app [filtra os modelos conforme a memória do aparelho](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts). A página da App Store lista inglês, dinamarquês, francês, português e espanhol.',
          '**Licença e importação:** o [código do app](https://github.com/nobodywho-ooo/NobodyWho-Chat) é publicado sob EUPL-1.2. O README e as páginas das lojas não mencionam a importação de arquivos de modelo próprios.',
          '**Instalação:** [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile). A página foi atualizada pela última vez em 17 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'As informações acima vêm das páginas das lojas, do repositório, da política de privacidade e da publicação do desenvolvedor, lidos em 25 de dezembro de 2026; a PromptQuorum não testou o NobodyWho Chat em um celular. Mais detalhes: [análise do NobodyWho Chat](/pt/power-local-llm/nobodywho-chat-review).',
          },
        ],
      },
      privateAiModels: {
        id: 'private-ai-models',
        title: 'Private AI Models (antes Personal LLM): chat offline com anúncios na versão grátis',
        content:
          '**O Private AI Models, antes Personal LLM, é um app gratuito para Android que, segundo o desenvolvedor, roda modelos abertos no próprio celular; ele é oferecido no [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** A versão grátis exibe anúncios.',
        items: [
          '**Modelos e recursos:** o [site oficial](https://llm.chinesepowered.com/) e as páginas das lojas citam Qwen 3.5, Gemma 4, GLM 4.6V Flash e Ministral 3 no catálogo, além do carregamento de qualquer arquivo GGUF por URL. Também descrevem a busca no celular em arquivos PDF, de texto ou Markdown anexados, entrada de imagens com um arquivo complementar, leitura em voz alta no aparelho e um teste de velocidade integrado.',
          '**Para onde vai o seu texto:** segundo a [política de privacidade (em inglês)](https://llm.chinesepowered.com/privacy.html), as conversas ficam no aparelho e não são coletadas; a exceção citada é uma resposta que você decida denunciar. Os modelos são baixados do Hugging Face ou do ModelScope, que veem seu endereço IP. Contagens anônimas de eventos e mensagens de erro filtradas vão para a PostHog e podem ser desligadas nas configurações; a RevenueCat trata o registro de compras.',
          '**Anúncios:** o Google AdMob exibe anúncios na versão grátis. A seção de segurança de dados do [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) indica que localização, atividade no app e outros dois tipos podem ser compartilhados e que os dados não podem ser excluídos. Pela política de privacidade, desligar a contagem apaga o ID de instalação e os envios pendentes.',
          '**Requisitos e preço:** Android 7 ou posterior. Os modelos são downloads de 0,8–6 GB, e o app mostra se um deles cabe na RAM do seu celular. Grátis com anúncios; a compra opcional Pro, por assinatura ou pagamento único, os remove.',
          '**Licença e responsável:** não encontramos repositório público de código-fonte. Cada modelo tem sua própria licença. Nem a política de privacidade nem os [termos de uso](https://llm.chinesepowered.com/terms.html) citam uma empresa; o Google Play indica Chinese Powered Labs como desenvolvedor.',
          '**Instalação:** [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm). A página foi atualizada pela última vez em 23 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'As informações acima vêm do site oficial, das páginas das lojas, da política de privacidade e dos termos de uso, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Private AI Models. Mais detalhes: [ficha do Private AI Models](/pt/power-local-llm/private-ai-models-review).',
          },
        ],
      },
      androidFragmentation: {
        id: 'android-fragmentation',
        title: 'Fragmentação do Android: armazenamento, RAM e limites em segundo plano',
        content:
          '**A fragmentação do Android cria três problemas práticos para os apps de LLM local: conflitos de partições de armazenamento, alocação de RAM inconsistente e políticas agressivas de encerramento em segundo plano por parte dos fabricantes.** Os três afetam a confiabilidade do modelo em dispositivos Samsung, OnePlus, Pixel e outros fabricantes de Android de formas que não ocorrem no iOS.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'A fragmentação do Android significa que um app de LLM local pode funcionar bem em um celular e travar no meio da inferência em outro, não por causa do app ou do modelo, mas porque a política de encerramento em segundo plano de cada fabricante termina o processo para economizar bateria. Cada fabricante de Android personaliza essas políticas de forma diferente — o Pixel segue os padrões AOSP mais de perto; segundo muitos relatos, Samsung, OnePlus e Xiaomi têm todos um encerramento em segundo plano mais agressivo por padrão.',
          },
        ],
        items: [
          '**Partições de armazenamento:** O `/data/user/0/` do Android (armazenamento privado do app) e o `/sdcard/` (armazenamento compartilhado) são partições separadas. A maioria dos apps de LLM local armazena modelos no armazenamento privado do app, que não é navegável pelo gerenciador de arquivos sem root. Se você quer compartilhar um arquivo GGUF entre o Maid e o PocketPal AI, ele deve primeiro ser copiado para um local compartilhado.',
          '**Alocação de RAM:** O Android não garante uma alocação de memória aos apps de terceiros. Se o sistema precisa de RAM, ele encerra processos em segundo plano — incluindo os processos de inferência. Com 12 GB de RAM há mais margem. Em celulares com 8 GB de RAM, abrir qualquer outro app durante a inferência pode interrompê-la.',
          '**Encerramento em segundo plano do Samsung One UI:** Segundo muitos relatos, um dos mais agressivos entre os grandes fabricantes de Android ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Navegue até Configurações → Cuidado do dispositivo → Bateria → Limites de uso em segundo plano → Apps em modo de suspensão e remova manualmente qualquer app de LLM desta lista. Também fixe o app na bandeja de recentes tocando em seu ícone.',
          '**Encerramento em segundo plano do OnePlus OxygenOS:** Também é amplamente relatada como agressiva ([dontkillmyapp.com](https://dontkillmyapp.com/oneplus)). Vá até Configurações → Bateria → Otimização de bateria, encontre o app de LLM e defina-o como "Não otimizar". Adicionalmente, fixe o app na visão geral de recentes.',
          '**Pixel (mais próximo do AOSP):** O comportamento em segundo plano costuma ser mais fácil de prever do que nos outros fabricantes citados aqui. Ainda assim, a exclusão do otimizador de bateria é recomendada para sessões muito longas.',
          '**Xiaomi MIUI/HyperOS:** Também há muitos relatos de que encerra apps em segundo plano de forma agressiva. O recurso "Economia de bateria" pode terminar a inferência no meio da geração. Vá até Configurações → Apps → Gerenciar apps → [app] → Economia de bateria → Sem restrições.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Não dependa do comportamento em segundo plano padrão do Android para nenhum app de LLM local. Em dispositivos Samsung e OnePlus, a política padrão pode interromper as sessões de inferência longas a menos que você adicione explicitamente o app à lista de exceções nas configurações de otimização de bateria. É uma causa frequente de um app parar no meio da resposta, para qualquer app deste guia.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'Caminhos de sideload e Termux: a vantagem do Android',
        content:
          '**O ecossistema de sideloading e Termux do Android dá aos usuários de Android acesso a ferramentas de IA local que não existem no iOS.** Esta é uma diferença prática entre Android e iPhone para o uso de IA local em 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux — o servidor de API do Ollama rodando no próprio celular — funciona no Android; o sandbox do iOS não permite a configuração equivalente com Termux no iPhone.',
          },
        ],
        items: [
          '**Termux:** Um ambiente Linux em um app de Android. Instale via F-Droid (não a Play Store). Executa bash, Python, curl e praticamente qualquer binário Linux ARM64 — incluindo o Ollama. O Termux não está disponível no iOS.',
          '**Sideloading com F-Droid:** Instale apps sem o Google Play — útil para Maid, Termux e outras ferramentas de IA local de código aberto. Baixe o APK do cliente F-Droid, ative "Instalar apps de fontes desconhecidas" nas configurações de segurança do Android, instale o F-Droid e depois instale qualquer app listado no F-Droid sem conta Google.',
          '**Sideloading com ADB:** Usuários avançados podem fazer sideload de APKs diretamente via Android Debug Bridge (`adb install [app.apk]`). Isso permite instalar apps cuja listagem na Play Store é restrita por região ou foi removida. Instale APKs apenas da página oficial de versões do projeto e confira antes o nome do desenvolvedor.',
          '**Vantagem das ROMs personalizadas:** Os usuários de LineageOS, GrapheneOS e CalyxOS podem desativar o Google Play completamente e usar F-Droid + ADB como seus únicos caminhos de instalação de apps. Não existe equivalente no iOS.',
          '**Modo servidor do llama.cpp via Termux:** Além do Ollama, o próprio llama.cpp pode ser compilado via Termux e executado em modo servidor — dando uma API local alternativa que alguns usuários preferem pelo seu menor uso de memória em comparação com o Ollama.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'A configuração de Termux + Ollama também funciona como servidor de API local para outros apps no mesmo celular. Por exemplo, apps como um plugin de IA da comunidade do Obsidian compatível com Ollama ou automações personalizadas semelhantes ao Atalhos podem consultar `localhost:11434/api/generate` para executar tarefas de IA sem internet — um padrão de automação de tela inicial genuinamente útil.',
          },
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'Todos os apps de Android do diretório',
        content: 'Esta tabela lista cada app de Android com análise do PromptQuorum, agrupado por categoria. Ela é preenchida a partir do diretório, então apps analisados recentemente aparecem sem edição manual. Clique em um nome para abrir a análise.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        content: '**A maioria das falhas com apps de LLM local no Android vem de quatro erros evitáveis.**',
        items: [
          '**Instalar o Termux pelo Google Play.** O Termux descreve a compilação do Google Play como experimental, com funções ausentes e erros em comparação com a compilação do F-Droid, e recomenda o F-Droid ou o GitHub para a maioria dos usuários. Instale o Termux pelo F-Droid ou pelo GitHub antes de executar `pkg install ollama`.',
          '**Pular a lista de exceções de otimização de bateria na Samsung.** Segundo muitos relatos, os celulares Galaxy encerram os processos em segundo plano de forma agressiva ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). Uma geração longa pode ser interrompida pela política de encerramento em segundo plano a menos que o Termux ou o app de LLM estejam explicitamente na lista de exceções.',
          '**Baixar modelos grandes demais para o dispositivo.** Um modelo 7B Q4_K_M (~4.7 GB) requer ~6 GB de RAM disponível. Em um celular de 12 GB com a sobrecarga do sistema, isso é apertado. Em um celular de 8 GB, ele encerrará o app por OOM no meio da geração. Use o Phi-4 Mini (3.8B, ~2.5 GB) em dispositivos de 10–12 GB; com 8 GB fica apertado, então use ali e abaixo o Qwen3 1.7B (~1.1 GB).',
          '**Presumir que o armazenamento em Downloads é acessível.** A maioria dos apps de LLM local armazena arquivos de modelos em armazenamento privado do app (`/data/user/0/[pacote-do-app]/`), que não é navegável pelo gerenciador de arquivos sem root. Se você baixar um GGUF para a pasta Downloads esperando que o app o encontre, ele não o fará — use a função de importação integrada do app ou aponte para o caminho correto nas configurações.',
          '**Executar dois apps de inferência simultaneamente.** Cada app carrega o modelo na RAM. Dois modelos de 3B em um celular de 12 GB deixam ~5 GB para o sistema operacional, o que dispara encerramentos. Se você usa tanto o MLC Chat quanto o PocketPal AI, feche um antes de abrir o outro.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'MLC Chat GitHub e documentação — [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)',
          'Maid GitHub (Mobile Artificial Intelligence) — [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
          'PocketPal AI GitHub — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)',
          'Documentação oficial do Ollama — [ollama.com](https://ollama.com)',
          'Documentação oficial do Termux — [wiki.termux.com](https://wiki.termux.com)',
          'Documentação técnica do Snapdragon 8 Elite — Qualcomm Developer Network',
          'Especificações da APU MediaTek Dimensity 9400 — página de produto da MediaTek',
          'Resumo do chip Google Tensor G4 — documentação de hardware do Google',
          'Otimização de bateria e limites de processos em segundo plano do Android — documentação para desenvolvedores do Android',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Um Pixel 9 Pro consegue executar um modelo de 7B?',
            a: 'Sim, o Pixel 9 Pro tem 16 GB de RAM — margem suficiente para executar um modelo 7B Q4_K_M (~4.7 GB de peso do modelo) com RAM do sistema ainda disponível. Use o PocketPal AI ou o Maid com um GGUF de 7B para este caso de uso. Espere respostas mais lentas que com modelos menores; para respostas mais rápidas, escolha o Phi-4 Mini (3.8B).',
          },
          {
            q: 'Esses apps usam o NPU da Snapdragon?',
            a: 'Depende do app. A documentação Android da MLC descreve execução em GPU para o MLC Chat, e o README do PocketPal AI cita caminhos NPU Qualcomm Hexagon. As demais fichas deste guia não descrevem uso do NPU, então confira a documentação de cada app para o seu chip.',
          },
          {
            q: 'Posso executar IA local em um Samsung Galaxy S22?',
            a: 'Sim, em variantes com 8 GB de RAM. O Galaxy S22 roda o Snapdragon 8 Gen 1 (ou Exynos 2200 em algumas regiões). PocketPal AI e Maid com Qwen3 1.7B ou SmolLM2 1.7B são o ponto de partida sensato. O Phi-4 Mini (3.8B) é viável, mas apertado com 8 GB de RAM — feche todos os outros apps primeiro. O APK de demonstração da MLC é compilado para o Snapdragon 8 Gen 2, então o MLC Chat não é verificado no Snapdragon 8 Gen 1.',
          },
          {
            q: 'Preciso fazer root no meu celular para IA local?',
            a: 'Não. Os seis apps deste guia funcionam em celulares Android sem root. O Termux requer ativar "Instalar apps de fontes desconhecidas" para o APK do F-Droid, mas isso não é root. O root só é relevante para acessar os diretórios de armazenamento privado dos apps a partir de um gerenciador de arquivos — não é necessário para a inferência.',
          },
          {
            q: 'Posso usar esses apps com o Termux?',
            a: 'Ollama via Termux é sua própria configuração completa — você instala o Ollama dentro do Termux e interage via o terminal do Termux. Os outros cinco apps (MLC Chat, Maid, Layla, Private AI, PocketPal AI) são apps de Android independentes que não interagem com o Termux. Usuários avançados executam ambos: Ollama no Termux para acesso a API e PocketPal AI para uma interface de chat refinada.',
          },
          {
            q: 'Como eles gerenciam os limites em segundo plano do Android?',
            a: 'Os limites em segundo plano são o maior problema de confiabilidade para os apps de LLM local no Android. Ollama via Termux é vulnerável às políticas de encerramento em segundo plano da Samsung e da OnePlus a menos que o Termux esteja explicitamente na lista de exceções nas configurações de otimização de bateria. No Pixel, o comportamento em segundo plano é mais previsível. No Samsung One UI, adicione manualmente qualquer app de LLM à lista de exceções em Cuidado do dispositivo → Bateria → Apps em modo de suspensão.',
          },
          {
            q: 'Posso compartilhar a saída da IA local com outros apps?',
            a: 'Sim, a partir de qualquer app — copie a resposta da IA e cole em qualquer lugar.',
          },
          {
            q: 'Qual app gerencia melhor o armazenamento de modelos?',
            a: 'Na nossa avaliação editorial, o PocketPal AI é o mais simples para começar: o README dele descreve como buscar e baixar modelos GGUF do Hugging Face dentro do app, ou adicionar um do armazenamento local. O Maid combina com usuários que querem gerenciar arquivos GGUF manualmente pelo sistema de arquivos. O MLC Chat usa um formato de modelo compilado próprio (criado com o MLC LLM) que não é portável para outros apps.',
          },
          {
            q: 'Posso executar vários modelos simultaneamente?',
            a: 'Só se o seu dispositivo tiver RAM suficiente para ambos os modelos mais a sobrecarga do sistema operacional Android. Em um Pixel 9 Pro de 16 GB: dois modelos Phi-4 Mini (2.5 GB cada) deixam cerca de 10 GB para o Android e os demais apps: cabe, embora o Android ainda possa encerrar apps em segundo plano. Na prática, feche um app antes de abrir o outro. Ollama via Termux suporta a troca de modelos com um único processo `ollama serve`, carregando um modelo de cada vez.',
          },
          {
            q: 'Algum desses apps funciona também no iPhone?',
            a: 'Em parte. PocketPal AI, MLC Chat e Layla também têm versão para iOS, mas o Maid é só para Android, e um servidor de API local via Termux (Ollama via Termux) não é possível no iOS por causa do sandboxing de apps da Apple. Se você usa iPhone, veja o guia [Melhores Apps de LLM Local para iPhone](/pt/power-local-llm/best-local-llm-apps-iphone), que cobre PocketPal AI, Private LLM, Locally AI, MLC Chat e o LLM Farm, removido da App Store.',
          },
          {
            q: 'O MLC Chat é o app oficial? Como evitar clones falsos na Play Store?',
            a: 'O app oficial do MLC Chat para Android é fornecido pela equipe MLC AI como APK, com link na documentação Android da MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html)) e código-fonte em [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). A documentação não traz link do Google Play, portanto não presuma que uma página na Play Store com esse nome ou parecido seja oficial. O app não recebe atualizações desde 26 de setembro de 2024. Nos apps deste guia que estão no Google Play, confirme se o desenvolvedor exibido corresponde ao projeto — o código-fonte do PocketPal AI está em [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai), e o do Maid em [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
          {
            q: 'Existe um app Private LLM para Android?',
            a: 'O site do fabricante não cita nenhuma versão para Android: o [Private LLM](https://privatellm.app) é oferecido para iPhone, iPad e Mac (site lido em 26 de dezembro de 2026), e a nossa [análise do Private LLM](/pt/power-local-llm/private-llm-review) lista as mesmas plataformas. Em um celular Android, use um dos apps deste guia, como PocketPal AI, Maid, Layla ou Private AI (outro app com nome parecido).',
          },
          {
            q: 'Quais apps de Android deste guia são de código aberto e onde está o código?',
            a: 'Estes projetos publicam o código-fonte no GitHub; a licença é a exibida em cada repositório em 26 de dezembro de 2026: [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) (MIT), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) (MIT), [MLC LLM](https://github.com/mlc-ai/mlc-llm), o motor do MLC Chat (Apache-2.0), [Conduit](https://github.com/cogwheel0/conduit) (GPL-3.0), [Kelivo](https://github.com/Chevey339/kelivo) (AGPL-3.0), [SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT), [Jenny](https://github.com/flagdizero/jenny-android-ai-agent) (AGPL-3.0), [NobodyWho Chat](https://github.com/nobodywho-ooo/NobodyWho-Chat) (EUPL-1.2), [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) (Apache-2.0), [Off Grid](https://github.com/off-grid-ai/OGAM) (MIT) e [SmolChat](https://github.com/shubham0204/SmolChat-Android) (Apache-2.0). O Google AI Edge Gallery, o Off Grid e o SmolChat são apps que a PromptQuorum não testou; veja a nossa [análise do Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) e a [análise do Off Grid](/pt/power-local-llm/off-grid-ai-review). O MLC LLM continua em desenvolvimento, mas o APK de Android do MLC Chat não recebe atualização desde 26 de setembro de 2024.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[IA local no Android em 2026: o que é possível, o que não é e os apps que cobrimos](/pt/power-local-llm/local-ai-on-android-guide) — o guia da plataforma por trás desta lista: mapa de capacidades, limites de RAM e de chip, e o que não funciona offline.',
          '[Melhores apps de ditado offline para Android](/pt/power-local-llm/best-offline-dictation-apps-for-android) — apps de voz para texto e ditado que funcionam offline no celular.',
          '[Melhores assistentes pessoais de IA local para Android](/pt/power-local-llm/best-local-ai-personal-assistants-for-android) — apps de IA local para tarefas e mensagens no celular.',
          '[Melhores apps locais de chat com documentos para Android](/pt/power-local-llm/best-local-chat-with-documents-apps-for-android) — apps para fazer perguntas sobre os seus próprios arquivos no celular.',
          '[Melhores apps de LLM local para iPhone 2026](/pt/power-local-llm/best-local-llm-apps-iphone) — o equivalente no iOS: PocketPal AI, Private LLM, Locally AI, MLC Chat e o panorama de inferência no iPhone.',
          '[Como executar IA em um tablet: iPad e Android (2026)](/pt/power-local-llm/run-ai-on-tablet-ipad-android) — no dispositivo vs conexão remota para a tela maior, com recomendações específicas para tablets.',
          '[Modelos de LLM móveis: Phi-4 Mini, Gemma, SmolLM](/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — guia de seleção de modelos para inferência móvel: quais modelos cabem em celulares de 4–16 GB.',
          '[Diretório de software de LLM local 2026](/pt/directory) — o diretório completo de apps incluindo apps de desktop, backends de servidor e frontends para todas as plataformas.',
          '[O app de IA local mais fácil para Windows, Mac e Linux](/pt/power-local-llm/easiest-local-ai-app-windows-mac-linux) — o equivalente de desktop: a mesma filosofia de comparar apps por facilidade de uso.',
          '[Melhores LLMs locais 2026](/pt/local-llms/best-local-llms) — artigo de autoridade sobre modelos: quais modelos de peso aberto usar em todas as configurações de hardware.',
          '[Melhores alternativas de código aberto ao ChatGPT Plus](/pt/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat e Jan: comparação de recursos com o ChatGPT Plus.',
          '[Melhor modelo Qwen para programação](/pt/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder no Android via Termux + Ollama: viabilidade e configuração.',
          '[Escolhas rápidas de apps LLM para Android](/pt/prompt-bites/best-local-llm-apps-android) — só quer saber qual app instalar? Comparação rápida.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Os melhores apps de LLM local para Android: 6 apps privados comparados',
      datePublished: '2026-05-08',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/pt/power-local-llm/best-local-llm-apps-android',
      inLanguage: 'pt-BR',
      image: buildOgImageObject(OG_SLUG, 'pt'),
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
        sameAs: [
          '[www.linkedin.com/in/hanskuepper/](https://www.linkedin.com/in/hanskuepper/)',
          '[x.com/HansKuepperAPPs](https://x.com/HansKuepperAPPs)',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
      },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'أفضل تطبيقات النماذج اللغوية المحلية لنظام ⁨Android⁩: مقارنة ⁨6⁩ تطبيقات خاصة',
    seoTitle: '⁨LLM⁩ محلي على ⁨Android⁩: مقارنة ⁨6⁩ تطبيقات خاصة',
    intro:
      '**لم تُشغّل PromptQuorum هذه التطبيقات لأجل هذه الصفحة؛ تتبع الترشيحات صفحة المتجر أو ملف README أو وثائق كل تطبيق. ⚠️ بحسب وثائق Android من MLC يشغّل MLC Chat النماذج على GPU الهاتف، لكن ملف APK الخاص به لنظام Android لم يتلقَّ أي تحديث منذ 26 سبتمبر 2024 (أكثر من عامين)، لذا قد يكون التطبيق متوقفاً عن الصيانة: تحقّق قبل الاعتماد عليه. في تقديرنا التحريري، يُعدّ PocketPal AI تطبيقاً متوازناً لمعظم المستخدمين: يدعم أي نموذج GGUF، ويُنزّل النماذج من Hugging Face، ويمتلك واجهة مستخدم أصلية مصقولة. برنامج Ollama عبر Termux هو مسار المستخدمين المتقدمين — المنظومة الكاملة لـ Ollama (جميع النماذج، وواجهة برمجية متوافقة مع OpenAI، واستخدام الأدوات) على هاتفك، بتكلفة إعداد عبر الطرفية. Maid هو الخيار المفضل لمحبي المصدر المفتوح: موزَّع عبر F-Droid، ويعمل دون اتصال كامل مع النماذج المحلية، بلا اعتماد على Play Store، ويدعم استيراد GGUF مباشرة. Layla هو الخيار الملائم للمبتدئين مع مجموعة نماذج منتقاة. يستهدف Private AI المهتمين بالخصوصية بإعداد بسيط غير تقني. يمتلك مستخدمو Android ميزة عملية على iPhone: التحميل الجانبي وTermux والقدرة على التثبيت من F-Droid تتيح الوصول إلى أدوات غير متاحة على نظام iOS.** ليست كل التطبيقات المذكورة في هذه الصفحة مجانية (Laria والنسخة الكاملة من Layla تطبيقان مدفوعان)، ومعظم النماذج مفتوحة الأوزان وتعمل على الهاتف؛ ويمكن لبعض التطبيقات أيضاً الاتصال بخدمات سحابية. ستة تطبيقات Android تشغّل النماذج اللغوية الكبيرة على الهاتف في 2026، ودون اتصال بالإنترنت بعد تنزيل النموذج: MLC Chat وMaid وLayla وOllama عبر Termux وPrivate AI وPocketPal AI. تتفاوت هذه التطبيقات في استخدام وحدة معالجة الرسوميات (GPU) واتساع مكتبة النماذج والتكامل مع Android — ويعتمد الاختيار الأمثل على أولويتك: التشغيل على GPU (MLC Chat) أو أقصى مرونة في النماذج (Ollama عبر Termux) أو واجهة مستخدم أصلية مصقولة (Layla أو PocketPal AI). يقارن هذا الدليل التطبيقات الستة بالاستناد إلى وثائق كل تطبيق، مع تغطية شرائح Snapdragon مقابل MediaTek مقابل Tensor G4، وواقع تشرذم Android، وكيفية تعامل كل تطبيق مع التخزين وحدود الخلفية. أُضيف MemoryAI بعد المقارنة الرئيسية. أُضيفت Laria وMobile LM Server وOn Device LLM لاحقاً. قوائم Android الأخرى: [تطبيقات الإملاء دون اتصال](/ar/power-local-llm/best-offline-dictation-apps-for-android)، [مساعدات الذكاء الاصطناعي المحلي الشخصية](/ar/power-local-llm/best-local-ai-personal-assistants-for-android)، و[الدردشة مع مستنداتك](/ar/power-local-llm/best-local-chat-with-documents-apps-for-android)؛ وللحصول على إجابة قصيرة عن التطبيق الذي يجدر تثبيته أولاً راجع [الاختيارات السريعة](/ar/prompt-bites/best-local-llm-apps-android).',
    metaDescription:
      'شغّل نموذجاً لغوياً محلياً وخاصاً على Android: PocketPal AI وMaid وLayla وPrivate AI وMLC Chat وOllama عبر Termux، مقارنة بحسب وثائق كل تطبيق.',
    twitterDescription:
      'الذكاء الاصطناعي المحلي على Android: PocketPal AI لمعظم المستخدمين، وMaid لـ GGUF، وOllama عبر Termux للمتقدمين، وMLC Chat على GPU (دون تحديث للتطبيق منذ 2024).',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Qwen3 1.7B',
      'Qwen3 4B',
      'Llama 3.2 3B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM2 1.7B',
    ],
    current_hardware_mentioned: [
      'Snapdragon 8 Elite (Adreno GPU)',
      'Google Tensor G4',
      'MediaTek Dimensity 9400 APU',
    ],
    audience:
      'مستخدمو Android الراغبون في تشغيل نماذج الذكاء الاصطناعي محلياً على هواتفهم — دون واجهات برمجية سحابية، ودون اشتراكات، ودون إرسال البيانات خارج الجهاز. يشمل الدليل المبتدئين الذين يثبّتون تطبيقهم الأول وصولاً إلى المستخدمين المتقدمين الذين يبنون خطوط معالجة Termux + Ollama.',
    readTime: '14 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'تطبيقات النماذج اللغوية المحلية لنظام Android',
    targetKeywords: [
      'أفضل تطبيقات LLM محلية Android 2026',
      'تشغيل ذكاء اصطناعي محلي على هاتف Android',
      'مراجعة MLC Chat Android',
      'Ollama Android Termux',
      'PocketPal AI Android',
      'ذكاء اصطناعي دون إنترنت Android',
    ],
    leadAnswerBlock:
      '**نرشّح PocketPal AI لمعظم مستخدمي Android: أي نموذج GGUF وواجهة مصقولة وتنزيلات من Hugging Face. ⚠️ MLC Chat، الخيار القائم على GPU، لم يتلقَّ أي تحديث منذ 26 سبتمبر 2024 وقد يكون بلا صيانة؛ تحقّق قبل الاعتماد عليه.**',
    quickAnswerTop: {
      ar: {
        question: 'ما هو أفضل تطبيق لتشغيل الذكاء الاصطناعي المحلي على Android في 2026؟',
        answer:
          'نرشّح PocketPal AI لمعظم المستخدمين: دعم واسع لـ GGUF وواجهة مصقولة وتنزيلات من Hugging Face. بحسب وثائق Android من MLC يشغّل MLC Chat النماذج على GPU الهاتف، لكن ملف APK الخاص به لنظام Android لم يتلقَّ أي تحديث منذ 26 سبتمبر 2024 وقد يكون بلا صيانة. برنامج Ollama عبر Termux يوفر المنظومة الكاملة لـ Ollama بما في ذلك استخدام الأدوات وواجهة برمجية متوافقة مع OpenAI. لم تُشغّل PromptQuorum هذه التطبيقات لأجل هذه الصفحة؛ تتبع الترشيحات صفحة المتجر أو ملف README أو وثائق كل تطبيق.',
        bullets: [
          'MLC Chat — يعمل على GPU الهاتف بحسب وثائق Android من MLC. ملف APK فقط، ولا تحديث للتطبيق منذ 26 سبتمبر 2024 (قد يكون بلا صيانة).',
          'PocketPal AI — اختيارنا لمعظم المستخدمين: دعم GGUF وواجهة مصقولة وتكامل مع Hugging Face.',
          'Ollama عبر Termux — للمستخدمين المتقدمين: منظومة Ollama الكاملة واستخدام الأدوات وواجهة برمجية متوافقة مع OpenAI على الجهاز.',
          'Maid — خيار المصدر المفتوح: توزيع F-Droid، بلا اعتماد على Google Play، استيراد GGUF مباشر عبر مدير الملفات.',
          'Layla — للمبتدئين: تنزيل نماذج منتقاة وإعداد بسيط بلا طرفية.',
          'Private AI — موجّه للمهتمين بالخصوصية: دردشة على الجهاز وإعداد بسيط.',
          'ميزة Android: Termux وF-Droid والتحميل الجانبي تفتح أدوات غير متاحة على iOS — برنامج Ollama عبر Termux لا مكافئ له على iPhone.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'جدول المقارنة', anchor: '#comparison-table' },
      { label: 'أي تطبيق يناسبك؟', anchor: '#which-app' },
      { label: 'مقارنة الشرائح: Snapdragon مقابل MediaTek مقابل Tensor', anchor: '#chipsets' },
      { label: 'MLC Chat', anchor: '#mlc-chat' },
      { label: 'Maid', anchor: '#maid' },
      { label: 'Layla', anchor: '#layla' },
      { label: 'Ollama عبر Termux', anchor: '#ollama-termux' },
      { label: 'Private AI', anchor: '#private-ai' },
      { label: 'PocketPal AI', anchor: '#pocketpal-ai' },
      { label: 'MemoryAI: دردشة دون اتصال بذاكرة قابلة للتعديل', anchor: '#memoryai' },
      { label: 'Laria: مساعد مدفوع بنماذج محلية وسحابية', anchor: '#laria' },
      { label: 'Mobile LM Server: خادم API محلي على هاتفك', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: دردشة بسيطة دون اتصال بنماذج مدمجة', anchor: '#on-device-llm' },
      { label: 'Conduit: عميل لـ Open WebUI ونقاط النهاية الخاصة بك', anchor: '#conduit' },
      { label: 'Skales: تطبيق وكيل لسطح المكتب والهاتف', anchor: '#skales' },
      { label: 'Prefy: مساحة وكلاء في نسخة تجريبية مغلقة مع APK لنظام Android', anchor: '#prefy' },
      { label: 'Zero1LLM: ذكاء اصطناعي محلي يتصل بالحاسوب', anchor: '#zero1llm' },
      { label: 'Kelivo: عميل دردشة لمفاتيح API ونقاط النهاية الخاصة بك', anchor: '#kelivo' },
      { label: 'Synaplan: تطبيق هاتف للخدمة المستضافة أو لخادمك الخاص', anchor: '#synaplan' },
      { label: 'SeekerClaw: وكيل على الهاتف بنموذج سحابي أو بخادمك الخاص', anchor: '#seekerclaw' },
      { label: 'Jenny: وكيل على الهاتف يمكن لملف APK من GitHub فيه استخدام خادم نماذجك', anchor: '#jenny' },
      { label: 'NobodyWho Chat: دردشة دون اتصال ترسل مع ذلك بيانات الأعطال', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models (سابقًا Personal LLM): محادثة دون اتصال مع إعلانات في النسخة المجانية', anchor: '#private-ai-models' },
      { label: 'تشرذم Android: التخزين والذاكرة وحدود الخلفية', anchor: '#android-fragmentation' },
      { label: 'مسارات التحميل الجانبي وTermux', anchor: '#sideload-paths' },
      { label: 'جميع تطبيقات Android في الدليل', anchor: '#all-apps' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: 'يتناول عرض الشرائح أدناه: مقارنة 6 تطبيقات LLM محلية لنظام Android، ومقارنة الشرائح (Snapdragon 8 Elite مقابل Tensor G4 مقابل MediaTek Dimensity 9400)، ودليل اختيار التطبيق حسب حالة الاستخدام، وحلول لحدود الخلفية في Android، و6 أخطاء شائعة يجب تجنبها. نزّل ملف PDF كبطاقة مرجعية للذكاء الاصطناعي المحلي على Android.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**بحسب وثائق Android من MLC يشغّل MLC Chat النماذج على GPU الهاتف.** ولم يتلقَّ التطبيق نفسه أي تحديث منذ 26 سبتمبر 2024 وقد يكون بلا صيانة؛ تحقّق قبل الاعتماد عليه.',
          '**في تقديرنا التحريري، PocketPal AI هو الخيار لمعظم مستخدمي Android.** يدعم منظومة GGUF الكاملة، ويتكامل مع Hugging Face لتنزيل النماذج، ويمتلك واجهة مستخدم أصلية مصقولة للهاتف.',
          '**يوفّر Ollama عبر Termux على Android منظومة Ollama الكاملة وواجهة برمجية محلية متوافقة مع OpenAI.** وهو ليس التطبيق الوحيد هنا الذي يقدّم واجهة محلية (يذكر Mobile LM Server وOn Device LLM واجهة أيضاً)، لكنه الطريق إلى مكتبة نماذج Ollama كاملة واستخدام الأدوات.',
          '**Maid هو الخيار المناسب لمستخدمي F-Droid / بلا Google.** لا اعتماد على Play Store، ولا حاجة لحساب Google، واستيراد GGUF مباشر من مدير الملفات. مناسب لمستخدمي Android الذين يتجنبون خدمات Google.',
          '**MemoryAI خيار للمستندات أو لذاكرة قابلة للتعديل أو لطفل يستخدم الهاتف.** وهو مجاني ويعمل دون اتصال، ويضيف وضع أطفال برمز PIN واستيراد GGUF، وتُدرج Google Play الإصدار 1.0.94.',
          '**Laria هو الخيار المدفوع لمن يريد نماذج محلية ونقاط نهاية سحابية في تطبيق واحد.** ويكلّف 3.99 دولار في المتجر الأمريكي (26 ديسمبر 2026)، وتعرض صفحة المطوّر محتوى نموذجياً صريحاً.',
          '**Mobile LM Server خيار لمن يريد API بأسلوب OpenAI أو Ollama على الهاتف.** تثبيته مجاني مع إعلانات ومشتريات داخل التطبيق، وتختلف سياسة الخصوصية وبطاقة أمان البيانات في شأن الموقع.',
          '**On Device LLM دردشة بسيطة ومجانية دون اتصال بسبعة نماذج مدمجة.** وهو تطبيق بإصدار 1.0 وأكثر من 1000 تثبيت، بلا تحديث منذ 11 سبتمبر 2026، ولم يُعثر له على مستودع شيفرة عام.',
          '**حدود الخلفية في Android هي المشكلة الأكبر في قابلية الاستخدام.** يُبلَّغ على نطاق واسع بأن Android يُنهي عمليات الخلفية بعدوانية في معظم نسخ المصنّعين (خاصة Samsung وOnePlus وXiaomi). التطبيقات التي تُجري استدلالاً نشطاً تحتاج إلى تثبيتها في درج التطبيقات الأخيرة أو إعدادها في إعدادات تحسين البطارية لتجنب انقطاع التوليد.',
          '**تخزين النماذج هو المشكلة الثانية الأكبر على Android.** كل نموذج GGUF يستهلك 1–8 غيغابايت. تشرذم Android بين أقسام التخزين الداخلي يعني أن النماذج يجب تخزينها في الدليل الخاص بالتطبيق أو في موقع مُهيَّأ خصيصاً — لا في مجلد "التنزيلات" لمعظم التطبيقات.',
          '**ميزة Android حقيقية: Termux والتحميل الجانبي يفتحان أدوات لا مكافئ لها على iOS.** برنامج Ollama عبر Termux غير ممكن على iPhone. تطبيقات F-Droid والتحميل الجانبي عبر ADB يمنحان مستخدمي Android وصولاً إلى تطبيقات قد لا يوفرها Google Play.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**نموذج مقترح لنظام Android بذاكرة 12 غيغابايت:** Phi-4 Mini (3.8B، ~2.5 غيغابايت بتكميم Q4_K_M).',
          '**نموذج مقترح لنظام Android بذاكرة 8 غيغابايت:** Qwen3 1.7B أو SmolLM2 1.7B؛ Gemma 3 1B للأجهزة المحدودة جداً.',
          '**الحد الأدنى للذاكرة لنماذج 3B:** 6 غيغابايت RAM للجهاز. أقل من 6 غيغابايت، استخدم نماذج 1.7B.',
          '**Play Store مقابل F-Droid:** Layla وPocketPal AI وPrivate AI متاحة على Google Play. أما MLC Chat فيُنزَّل كملف APK من وثائق Android الخاصة بـ MLC. Maid متاح على Google Play وGitHub وF-Droid. برنامج Ollama عبر Termux يعمل بأفضل شكل مع Termux من F-Droid أو GitHub.',
          '**تريد فقط جواباً سريعاً عن التطبيق الذي ستثبّته؟** راجع [اختيارات سريعة لتطبيقات LLM على Android](/ar/prompt-bites/best-local-llm-apps-android) — MLC Chat وPocketpal وTermux + Ollama باختصار.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول المقارنة',
        content:
          '**تتبع هذه المقارنة صفحة المتجر أو ملف README أو وثائق كل تطبيق؛ ولم تُشغّل PromptQuorum التطبيقات ولم تقِس سرعتها.** تصف وثائق Android من MLC تشغيل MLC Chat على GPU؛ ويذكر README الخاص بـ PocketPal AI مسارات CPU وGPU (OpenCL على Qualcomm Adreno في Android) وNPU (Qualcomm Hexagon).',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'بحسب وثائق Android من MLC يعمل MLC Chat على GPU الهاتف، لكن ملف APK الخاص به لنظام Android لم يتلقَّ أي تحديث منذ 26 سبتمبر 2024.',
          },
        ],
        columns: ['التطبيق', 'مصدر التثبيت', 'الأنسب لـ'],
        rows: [
          {
            'التطبيق': '[MLC Chat](https://llm.mlc.ai)',
            'مصدر التثبيت': 'APK',
            'الأنسب لـ': 'دردشة على GPU (ملف APK يُثبَّت يدوياً)',
          },
          {
            'التطبيق': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'مصدر التثبيت': 'Google Play وGitHub وF-Droid',
            'الأنسب لـ': 'مستخدمو المصدر المفتوح / F-Droid، وصول GGUF كامل',
          },
          {
            'التطبيق': '[Layla](https://www.layla-network.ai)',
            'مصدر التثبيت': 'Google Play',
            'الأنسب لـ': 'المبتدئون، تنزيل نماذج منتقاة',
          },
          {
            'التطبيق': '[Ollama عبر Termux](https://ollama.com)',
            'مصدر التثبيت': 'Termux (F-Droid وGitHub)',
            'الأنسب لـ': 'المستخدمون المتقدمون والوصول للواجهة البرمجية واستخدام الأدوات',
          },
          {
            'التطبيق': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            'مصدر التثبيت': 'Google Play',
            'الأنسب لـ': 'المستخدمون المهتمون بالخصوصية',
          },
          {
            'التطبيق': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            'مصدر التثبيت': 'Google Play',
            'الأنسب لـ': 'معظم المستخدمين — واجهة مصقولة + منظومة GGUF كاملة',
          },
          {
            'التطبيق': '[MemoryAI](/ar/power-local-llm/memoryai-review)',
            'مصدر التثبيت': 'Google Play',
            'الأنسب لـ': 'المستندات، ذاكرة قابلة للتعديل، وضع الأطفال',
          },
          {
            'التطبيق': '[Laria](/ar/power-local-llm/laria-review)',
            'مصدر التثبيت': 'Google Play',
            'الأنسب لـ': 'نماذج محلية مع نقاط نهاية سحابية (تطبيق مدفوع)',
          },
          {
            'التطبيق': '[Mobile LM Server](/ar/power-local-llm/chaterminal-review)',
            'مصدر التثبيت': 'Google Play',
            'الأنسب لـ': 'خادم API محلي على الهاتف (إعلانات ومشتريات داخل التطبيق)',
          },
          {
            'التطبيق': '[On Device LLM](/ar/power-local-llm/on-device-llm-review)',
            'مصدر التثبيت': 'Google Play',
            'الأنسب لـ': 'دردشة بسيطة دون اتصال (بلا تحديث منذ 11 سبتمبر 2026)',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: 'أي تطبيق يناسبك؟',
        content:
          '**يعتمد التطبيق الصحيح على شريحة جهازك ومدى تفضيلك للتخصيص على حساب البساطة.** ينقسم مستخدمو Android بوضوح بين من يريد تجربة أصلية مصقولة (PocketPal AI وLayla) ومن يريد أقصى تحكم (Ollama عبر Termux وMaid). على خلاف iPhone، يتيح Android الخيارين معاً. لفهم أعمق لعلاقة أحجام النماذج بمتطلبات الذاكرة على مختلف الأجهزة، راجع [دليل متطلبات VRAM ←](/ar/local-llms/how-much-vram-local-llm).',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'اختر MLC Chat إن أردت التشغيل على GPU الهاتف وتقبل تثبيت ملف APK يدويًا لم يُحدَّث منذ سبتمبر 2024. اختر PocketPal AI إن أردت تطبيقاً شاملاً بدعم واسع لنماذج GGUF وواجهة مصقولة. اختر برنامج Ollama عبر Termux إن أردت واجهة برمجية ذكاء اصطناعي محلية كاملة على هاتفك وأنت مرتاح للطرفية. اختر Maid إن أردت خياراً مفتوح المصدر بالكامل موزَّعاً عبر F-Droid بلا اعتماد على Google. اختر Layla إن كنت جديداً على الذكاء الاصطناعي المحلي وتريد تنزيل نماذج منتقاة. اختر Private AI إن كانت خصوصية البيانات والأذونات المحدودة هاجسك الأول.',
          },
        ],
        items: [
          '**هاتف Snapdragon:** بحسب وثائق Android من MLC فإن ملف APK التجريبي مبني لهاتف Samsung S23 (Snapdragon 8 Gen 2). لا تبدأ بـ MLC Chat إلا إذا قبلت تثبيت ملف APK يدويًا لم يُحدَّث منذ سبتمبر 2024، وإلا فابدأ بـ PocketPal AI. إن احتجت نماذج غير موجودة في مكتبة MLC Chat، أضف PocketPal AI تطبيقاً ثانياً — يغطي منظومة GGUF الكاملة.',
          '**أي Android، التخصيص أولاً:** برنامج Ollama عبر Termux + واجهة دردشة أمامية تتصل بخادم Ollama المحلي هي إعداد قادر. تستغرق ~30 دقيقة عمل في الطرفية لكنها تتيح واجهة برمجية متوافقة مع OpenAI واستخدام الأدوات وكامل مكتبة نماذج Ollama.',
          '**هاتف بلا Google / للخصوصية:** Maid من F-Droid. بلا اعتماد على Play Services.',
          '**المستندات أو ذاكرة قابلة للتعديل أو طفل يستخدم الهاتف:** MemoryAI. مجاني ويعمل دون اتصال، مع وضع أطفال برمز PIN؛ وتذكر المتاجر ذاكرة وصول عشوائي 4 جيجابايت أو أكثر.',
          '**نماذج محلية ونقاط نهاية سحابية في تطبيق مدفوع واحد:** Laria. اقرأ أولاً ملاحظات المحتوى والتصنيف العمري.',
          '**API محلي بأسلوب OpenAI أو Ollama على الهاتف:** Mobile LM Server. توقّع إعلانات ومشتريات داخل التطبيق.',
          '**دردشة بسيطة ومجانية دون اتصال بنماذج مدمجة:** On Device LLM. وهو تطبيق بإصدار 1.0 دون تحديث منذ 11 سبتمبر 2026، وقد يكون غير مدعوم.',
          '**هاتف بذاكرة 8 غيغابايت:** PocketPal AI أو Maid مع Qwen3 1.7B أو SmolLM2 1.7B.',
          '**Samsung Galaxy (أي طراز):** انتبه لإنهاء Samsung العدوانية للعمليات الخلفية. ثبّت تطبيق الذكاء الاصطناعي في درج التطبيقات الأخيرة وأضفه استثناءً في العناية بالجهاز ← البطارية ← التطبيقات في وضع السكون لتجنب انقطاع الاستدلال.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إن كنت تمتلك هاتف Snapdragon وتريد أساساً دردشة دون اتصال، شغّل MLC Chat وPocketPal AI معاً (للعمل الأوسع مع نماذج غير موجودة في مكتبة MLC Chat). هما تطبيقان منفصلان، لذا يمكنك تثبيتهما معاً.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: 'مقارنة الشرائح: Snapdragon مقابل MediaTek مقابل Tensor',
        content:
          '**شريحة هاتفك تحدد مسارات GPU وNPU التي يستطيع التطبيق استخدامها.** تستخدم Snapdragon وMediaTek Dimensity وGoogle Tensor برمجيات مختلفة لـ GPU ومحرك الذكاء الاصطناعي، لذا راجع README التطبيق أو صفحة المتجر لمعرفة الشرائح التي يذكرها. لم تقِس PromptQuorum أي شريحة لأجل هذه الصفحة.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'بحسب وثائق Android من MLC فإن ملف APK التجريبي مبني لهاتف Samsung S23 (Snapdragon 8 Gen 2) ويتطلب هاتفاً فعلياً بوحدة GPU للأجهزة المحمولة.',
          },
        ],
        columns: ['الشريحة', 'تتوفر في'],
        rows: [
          {
            'الشريحة': 'Snapdragon 8 Elite',
            'تتوفر في': 'Galaxy S25 series وOnePlus 13 وXiaomi 15 Pro',
          },
          {
            'الشريحة': 'Google Tensor G4',
            'تتوفر في': 'سلسلة Pixel 9',
          },
          {
            'الشريحة': 'MediaTek Dimensity 9400',
            'تتوفر في': 'Oppo Find X8 Pro وVivo X200 Pro',
          },
          {
            'الشريحة': 'Snapdragon 8 Gen 3',
            'تتوفر في': 'Galaxy S24 Ultra وOnePlus 12',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ تحذير: لم يتلقَّ تطبيق MLC Chat أي تحديث منذ 26 سبتمبر 2024 (منذ أكثر من عامين)، وقد يكون بلا صيانة؛ تحقّق قبل الاعتماد عليه. ولا توفّره وثائق MLC عبر Google Play، بل كملف APK فقط.** **MLC Chat (Machine Learning Compilation Chat) هو تطبيق Android الخاص بمشروع MLC LLM.** طوّره فريق MLC AI، ويُجمّع النماذج باستخدام إطار عمل MLC LLM ويشغّلها على GPU الهاتف؛ ولا تذكر وثائق Android استخدام NPU.',
        items: [
          '**مكتبة النماذج:** منتقاة — يتضمن MLC Chat مجموعة من النماذج المُجمَّعة مسبقاً والمُحسَّنة للهاتف المحمول. استيراد النماذج المخصصة متاح لكنه يتطلب سلسلة أدوات تجميع MLC — وليس عملية بنقرة واحدة.',
          '**استخدام GPU:** يعمل على GPU الهاتف بحسب وثائق Android من MLC؛ ولا يوجد مسار NPU موثّق.',
          '**مسار التثبيت:** ملف APK من وثائق Android الخاصة بـ MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html))، وليس من Google Play. يعود ملف APK التجريبي إلى سبتمبر 2024، وتذكر الوثائق أنه مبني لهاتف Samsung S23 بمعالج Snapdragon 8 Gen 2. الكود المصدري على [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). نُشر أحدث ملف APK لنظام Android في [مستودع الإصدارات الثنائية](https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024) الخاص بـ MLC في 26 سبتمبر 2024؛ ولا يزال مستودع الشيفرة المصدرية يتلقى إيداعات (آخرها في 12 ديسمبر 2026)، لكن لم يُنشر ملف APK أحدث لنظام Android.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'تُحوَّل نماذج MLC Chat إلى صيغة MLC الخاصة وتُدمج في التطبيق. أما للنماذج خارج مكتبته (مثل Mistral Small المُضبَّط دقيقاً أو نموذج متخصص في مجال معين) فتشرح وثائق MLC لنظام Android كيفية تحويل النموذج وبناء تطبيقك الخاص؛ ويحمّل PocketPal AI وMaid ملف GGUF مباشرة.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid هو تطبيق LLM المحلي لنظام Android مفتوح المصدر بالكامل — مبني بـ React Native مستخدماً llama.cpp كخلفية استدلال، ويمكن تثبيته دون Google Play من GitHub أو F-Droid.** يدعم الاستيراد المباشر لـ GGUF من مدير الملفات.',
        items: [
          '**مكتبة النماذج:** بحسب ملف README يمكن تحميل أي ملف نموذج GGUF من التخزين المحلي.',
          '**جودة الواجهة:** محرر موجّه النظام وضوابط درجة الحرارة وإدارة أساسية لسجل الدردشة متوفرة.',
          '**الموثوقية دون اتصال:** حدود الخلفية في نسخ المصنّعين (Samsung وOnePlus) لا تزال سارية.',
          '**التخزين:** يحمّل ملفات GGUF من التخزين المحلي بحسب ملف README.',
          '**مسار التثبيت:** Google Play (حُدِّثت صفحته في 2 سبتمبر 2026) والإصدارات على GitHub (الإصدار 3.0.0 في 10 مارس 2026) وF-Droid الذي لا تزال صفحته تعرض الإصدار الأقدم 2.0.4 من أبريل 2025. الكود المصدري على [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). تاريخ آخر commit هو 29 أكتوبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إن كنت على GrapheneOS أو نسخة Android خالية من Google، فـ Maid بلا اعتماد على Google Play Services. نزّل APK الحالي من صفحة الإصدارات على GitHub وثبّته جانبياً بـ ADB، أو استخدم عميل F-Droid (لا تزال صفحة التطبيق فيه تعرض الإصدار الأقدم 2.0.4).',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla تطبيق Android لتشغيل النماذج اللغوية المحلية مناسب للمبتدئين: أثناء الإعداد تختار حالة استخدام (Basic وAssistant وFriend وRoleplay وImage generation وCloud وExpert) فيُعدّ Layla نفسه لها، بحسب صفحة التنزيل الخاصة به.**',
        items: [
          '**مكتبة النماذج:** يقترح Layla نماذج أثناء الإعداد؛ ويصف موقعه تحميل ملف GGUF خاص بك وتشغيل نماذج GGUF وLiteRT-LM وExecuTorch مع تحكم في التكميم والـ samplers.',
          '**التخزين:** يدير Layla تخزين النماذج داخلياً.',
          '**مسار التثبيت:** متجر Google Play بشراء لمرة واحدة (دون اشتراك)؛ وتوفّر [صفحة التنزيل](https://www.layla-network.ai/download) لدى المطوّر أيضاً ملف APK مباشراً مجانياً بميزات محدودة.',
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama عبر Termux',
        content:
          '**يُعدّ Ollama عبر Termux أحد الطرق للحصول على واجهة برمجية محلية كاملة متوافقة مع OpenAI على Android، مع استخدام الأدوات واستدعاء الدوال وإمكانية ربط تطبيقات أخرى بنموذج يعمل محلياً.** يستغرق الإعداد 20–30 دقيقة ويتطلب إلماماً بالطرفية، لكن النتيجة هي منظومة Ollama نفسها المستخدمة على Mac وLinux، على الهاتف. كما تقدّم تطبيقات أخرى مذكورة هنا، مثل Mobile LM Server وOn Device LLM، واجهة محلية بإعداد أبسط.',
        numberedItems: [
          'ثبّت Termux من F-Droid أو GitHub بدلاً من Google Play: يصف Termux بناءه على Google Play بأنه تجريبي، وتنقصه وظائف وفيه أخطاء مقارنةً ببناء F-Droid.',
          'في Termux: `pkg update && pkg install curl`',
          'ثبّت Ollama: `pkg install ollama` — يثبّت حزمة Ollama من مستودع Termux.',
          'نزّل نموذجاً: `ollama pull qwen3:1.7b` أو `ollama pull phi4-mini`.',
          'شغّل الخادم: `ollama serve` (أبقه يعمل في جلسة Termux أو استخدم أداة عنصر واجهة للخلفية).',
          'تفاعل عبر Termux: `ollama run phi4-mini` — أو وصّل أي تطبيق يدعم نقطة نهاية متوافقة مع OpenAI على `http://localhost:11434`.',
        ],
        items: [
          '**مكتبة النماذج:** مكتبة نماذج Ollama الكاملة متاحة عبر `ollama pull [اسم-النموذج]`.',
          '**استخدام GPU:** تُبنى حزمة `ollama` في Termux بخلفية Vulkan ([سكربت البناء](https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh))؛ ويعتمد استخدامها لـ GPU الهاتف على الشريحة وبرنامج التشغيل، ولم تختبر PromptQuorum ذلك.',
          '**استخدام الأدوات واستدعاء الدوال:** مدعوم عبر واجهة Ollama البرمجية بحسب وثائق Ollama. وصّل أي واجهة أمامية قادرة على استخدام الأدوات بـ localhost:11434.',
          '**موثوقية الخلفية:** إشكالية على Samsung وOnePlus بلا قائمة استثناءات تحسين البطارية. أنشئ اختصار Termux:Widget لـ `ollama serve` وثبّت Termux في درج التطبيقات الأخيرة. تتطلب Samsung One UI تعطيل "التطبيقات في وضع السكون" صراحةً لـ Termux.',
          '**مسار التثبيت:** Termux من F-Droid، ثم `pkg install ollama`.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'برنامج Ollama عبر Termux على هاتف سيكون على الأرجح أبطأ من Ollama على سطح مكتب مزوّد بـ GPU مخصص، لأن الهاتف يملك ذاكرة وقدرة حوسبة أقل بكثير. استخدمه للراحة (واجهة برمجية جيبية دون اتصال واستفسارات سريعة بعيداً عن سطح المكتب) لا للأداء. لجودة النماذج الكبيرة على الهاتف، الاتصال عن بُعد بجهاز منزلي يشغّل Ollama عبر Open WebUI في Chrome لا يزال الخيار الأفضل.',
          },
          {
            type: 'tip',
            text: 'ثبّت الإضافة Termux:Widget وأنشئ اختصاراً بنقرة واحدة ينفّذ `ollama serve`. يتيح لك ذلك تشغيل خادم Ollama من عنصر الشاشة الرئيسية في Android دون فتح Termux. بمجرد التشغيل، يتصل أي تطبيق مُهيَّأ لاستخدام `localhost:11434` تلقائياً.',
          },
        ],
      },
      privateAI: {
        id: 'private-ai',
        title: 'Private AI',
        content:
          '**Private AI تطبيق LLM محلي لنظام Android موجّه للمهتمين بالخصوصية الذين يريدون الاستدلال على الجهاز وإعداداً بسيطاً.** لا نستشهد هنا بأي تدقيق مستقل لسلوكه على الشبكة، لذا راجع بطاقة أمان البيانات وقائمة الأذونات في Google Play قبل أن تأتمنه على نص حساس.',
        items: [
          '**مكتبة النماذج:** مجموعة منتقاة من النماذج.',
          '**الاستخدام دون اتصال:** مُصمَّم للعمل دون اتصال بعد تنزيل النموذج؛ تحقّق من ذلك بوضع الطيران على هاتفك.',
          '**الأذونات:** راجع قائمة الأذونات في Google Play قبل التثبيت؛ فقد تتغيّر مع التحديثات.',
          '**مسار التثبيت:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إن كنت تتعامل مع نص مهني حساس — مسودات قانونية أو ملاحظات طبية أو محتوى أعمال سري — فاقرأ أولاً بطاقة أمان البيانات وقائمة الأذونات في Private AI والتزم بقواعد مؤسستك. وللإنتاجية العامة، يناسب PocketPal AI أكثر في تقديرنا التحريري.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**في تقديرنا التحريري، PocketPal AI هو الخيار لمعظم مستخدمي Android في 2026.** يجمع بين منظومة نماذج GGUF الكاملة (أي نموذج من Hugging Face) وتسريع GPU وواجهة مستخدم أصلية مصقولة للهاتف.',
        items: [
          '**مكتبة النماذج:** منظومة GGUF الكاملة — تصفح ونزّل مباشرة من Hugging Face داخل التطبيق، أو استورد ملفات GGUF محلية. يغطي الاتساع ذاته الذي يغطيه Maid مضيفاً واجهة اكتشاف منتقاة.',
          '**استخدام GPU وNPU:** يذكر README مسارات CPU وGPU (OpenCL على Qualcomm Adreno في Android) وNPU (Qualcomm Hexagon) مع بدائل احتياطية؛ ويعتمد المسار المستخدم على الهاتف والنموذج.',
          '**جودة الواجهة:** تنقل بالإيماءات وإدارة المحادثات ومحرر موجّه النظام ومعيارة النماذج ولوحة إعدادات لكل نموذج. مبني بـ React Native + llama.rn.',
          '**التخزين:** تُنزَّل النماذج داخل التطبيق أو تُضاف من التخزين المحلي بحسب ملف README.',
          '**مسار التثبيت:** Google Play Store. الكود المصدري على [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'أداة معيارة النماذج المدمجة في PocketPal AI (تشغّل موجّهاً قصيراً وتقيس رموز/ث) مفيدة لمقارنة أحجام النماذج على هاتفك تحديداً. شغّلها على Phi-4 Mini وQwen3 1.7B وQwen3 4B للعثور على سقف السرعة العملي لجهازك قبل الالتزام بنموذج للاستخدام اليومي.',
          },
        ],
      },
      memoryAI: {
        id: 'memoryai',
        title: 'MemoryAI: دردشة دون اتصال بذاكرة قابلة للتعديل',
        content:
          '**MemoryAI تطبيق دردشة مجاني يعمل دون اتصال على أندرويد، مع أسئلة عن المستندات وذاكرة قابلة للتعديل على الجهاز ووضع أطفال برمز PIN.**',
        items: [
          '**مكتبة النماذج:** تُنزَّل النماذج داخل التطبيق (من 0.3 إلى 4 جيجابايت لكل نموذج)، ويمكن استيراد ملفات GGUF مخصصة من Hugging Face. يستخدم محرّكَي استدلال: llama.cpp وLiteRT من Google.',
          '**الميزات:** أسئلة عن المستندات، وذاكرة وكيل يمكنك فتحها وتعديلها وحذفها، ووضع صوتي حر اليدين (وفق دليل المطوّر قد يعمل الإملاء في Android عبر الإنترنت) وقراءة بصوت عالٍ، وفهم الصور بنماذج الرؤية، ووضع أطفال مقفل برمز PIN للوالدين.',
          '**المتطلبات والسعر:** Android 9 أو أحدث، وذاكرة وصول عشوائي 4 جيجابايت أو أكثر. مجاني، بلا إعلانات أو اشتراكات أو مشتريات داخل التطبيق.',
          '**الخصوصية والترخيص:** بحسب المطوّر، تبقى المحادثات والمستندات والذكريات على الجهاز بعد تنزيل النموذج. يرسل التطبيق أحداث استخدام وتقارير أعطال (دون محتوى المحادثات بحسب المطوّر).',
          '**طريقة التثبيت:** متجر Google Play (أكثر من 5000 تنزيل). صدر لأول مرة في 30 مارس 2026، فهو تطبيق حديث. تُدرج Google Play الإصدار 1.0.94 (حُدّث في 24 ديسمبر 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تأتي التفاصيل أعلاه من صفحات المتاجر وسياسة الخصوصية والمطوّر الذي راجع نصنا؛ لم تختبر PromptQuorum تطبيق MemoryAI على هاتف. الملاحظات الكاملة: [مراجعة MemoryAI](/ar/power-local-llm/memoryai-review).',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: مساعد مدفوع بنماذج محلية وسحابية',
        content:
          '**Laria مساعد أندرويد مدفوع يجمع بين نماذج محلية قابلة للتنزيل ونقاط نهاية سحابية اختيارية.**',
        items: [
          '**النماذج ونقاط النهاية:** ينزّل نماذج محلية (بحسب المطوّر: Gemma وGranite وQwen وPhi وSmolLM وMistral وغيرها بصيغ LiteRT وONNX وGGUF) ويمكنه أيضاً الاتصال بنقاط نهاية سحابية وخادمية مثل OpenAI وAnthropic وGemini وOpenRouter وOllama وLM Studio، لذا لا يبقى كل شيء على الهاتف.',
          '**الميزات:** دردشة مع إدخال الصور والصوت. درجات النماذج في صفحة المطوّر مصدرها اختبارات الأداء الخاصة به لا اختباراتنا.',
          '**السعر والتحديث:** تثبيت مدفوع (3.99 دولار في متجر Play الأمريكي في 26 ديسمبر 2026، وللدول الأخرى أسعار محلية). آخر تحديث في 24 ديسمبر 2026، وأكثر من 1000 تنزيل. لا يُنشر رقم إصدار.',
          '**الخصوصية والمحتوى:** يقول إشعار الخصوصية لدى المطوّر إن شيئاً لا يُجمع عند استخدام نموذج محلي، لكن بطاقة أمان البيانات في Play تُدرج الموقع أيضاً على أنه قد يُشارك. تتضمن الردود النموذجية في صفحة نماذج المطوّر نصوصاً بأسلوب الرفيق ذات طابع جنسي صريح، ويعرض Play تصنيفاً عمرياً Teen.',
          '**طريقة التثبيت:** متجر Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تأتي التفاصيل أعلاه من صفحة Play وصفحات المطوّر؛ لم تختبر PromptQuorum تطبيق Laria على هاتف. الملاحظات الكاملة: [مراجعة Laria](/ar/power-local-llm/laria-review).',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: خادم API محلي على هاتفك',
        content:
          '**Mobile LM Server (عنوانه في Play «Mobile LM Server: LM Studio AI») يشغّل النماذج على الهاتف ويوفّر خادم API متوافقاً مع OpenAI وOllama.**',
        items: [
          '**المحركات وAPI:** بحسب الصفحة، محركا LiteRT-LM وllama.cpp (GGUF)، وخادم API متوافق مع OpenAI وOllama، وتوجيه هجين اختياري إلى السحابة.',
          '**التكلفة والإعلانات:** تثبيت مجاني، لكن Play يضع عليه «يحتوي على إعلانات» و«عمليات شراء داخل التطبيق»؛ وما تفتحه المشتريات غير موثّق.',
          '**التحديث والانتشار:** الإصدار 1.2.2، حُدّث في 25 ديسمبر 2026، أندرويد 8.0 أو أحدث، وأكثر من 1000 تنزيل، وتقييم 3.5 من 54 تقييماً.',
          '**الخصوصية والترخيص:** تقول سياسة الخصوصية إن الأوامر والردود لا تُرفع أبداً، لكنها تُدرج أحداث التشغيل والنموذج وسجلات الأعطال والموقع التقريبي لعرض الإعلانات؛ وتقول بطاقة أمان البيانات «لا تُجمع بيانات» مع إدراج الموقع على أنه قد يُشارك. صفحة المطوّر لا تربط بأي مستودع للشفرة المصدرية ولا تذكر أي ترخيص. «Chaterminal» مجرد اسم المطوّر ولا علاقة له بأداة الطرفية على GitHub التي تحمل الاسم نفسه.',
          '**طريقة التثبيت:** متجر Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تأتي التفاصيل أعلاه من صفحة Play وسياسة خصوصية المطوّر؛ لم تختبر PromptQuorum تطبيق Mobile LM Server على هاتف. الملاحظات الكاملة: [مراجعة Mobile LM Server](/ar/power-local-llm/chaterminal-review).',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: دردشة بسيطة دون اتصال بنماذج مدمجة',
        content:
          '**On Device LLM (عنوانه في Play «Local LLM» من Feather AI) تطبيق دردشة أندرويد مجاني بسبعة نماذج مدمجة وAPI محلي اختياري.**',
        items: [
          '**النماذج:** سبعة نماذج مدمجة مع إمكانية لصق رابط GGUF؛ وتأتي التنزيلات افتراضياً من Hugging Face. لا يُذكر محرك الاستدلال.',
          '**API المحلي:** API اختياري متوافق مع OpenAI على المنفذ 11434، معطّل افتراضياً وبلا مصادقة.',
          '**السعر والتحديث:** تثبيت مجاني وبلا إعلانات بحسب الوصف. الإصدار 1.0، حُدّث في 11 سبتمبر 2026 (قبل 106 يوماً من 26 ديسمبر 2026، فقد يكون غير مدعوم)، أندرويد 7.0 أو أحدث (64 بت)، وأكثر من 1000 تثبيت.',
          '**الخصوصية والترخيص:** تقول بطاقة أمان البيانات في Play «لا تُجمع بيانات»، لكن سياسة الخصوصية تذكر أن Firebase Analytics يسجّل أحداثاً مجهولة، وعنوان التواصل فيها نص مؤقت (SUPPORT@EXAMPLE.COM). لم يُعثر على مستودع شيفرة عام.',
          '**طريقة التثبيت:** متجر Google Play.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تأتي التفاصيل أعلاه من صفحة Play وصفحات المطوّر؛ لم تختبر PromptQuorum تطبيق On Device LLM على هاتف. الملاحظات الكاملة: [مراجعة On Device LLM](/ar/power-local-llm/on-device-llm-review).',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: عميل لـ Open WebUI ونقاط النهاية الخاصة بك',
        content:
          '**Conduit عميل لـ Android وiPhone لخادم Open WebUI الخاص بك، ويتصل أيضًا مباشرة بنقاط نهاية متوافقة مع OpenAI وبـ Ollama وOpenRouter ووكلاء Hermes.**',
        items: [
          '**الخوادم:** Open WebUI وLibreChat (تجريبي) ونقاط نهاية مباشرة متوافقة مع OpenAI وOllama وOpenRouter ووكلاء Hermes؛ وعلى iPhone فقط يعمل نموذج Apple على الجهاز (iOS 26) على الهاتف نفسه.',
          '**الميزات:** دردشة ببث مباشر، ومرفقات الملفات والصور، وإدخال صوتي ووضع مكالمة صوتية، وأدوات على الشاشة الرئيسية، وقائمة مشاركة.',
          '**المتطلبات والسعر:** Android 7.0 أو أحدث بحسب الموقع. يُدرج Google Play التطبيق بزر تثبيت ودون سعر، وتُرفق ملفات APK مجانية بإصدارات GitHub.',
          '**الخصوصية والترخيص:** تقول سياسة الخصوصية إن أي خادم للمطوّر لا يستقبل محتواك؛ ولا ينقل مرحّل الإشعارات الاختياري سوى إشعارات مشفّرة. الشيفرة المصدرية بترخيص GPL-3.0.',
          '**طريقة التثبيت:** Google Play أو ملف APK من إصدارات GitHub. صدر الإصدار 4.3.5 في 21 ديسمبر 2026؛ وتعرض صفحة Play أكثر من 50K تنزيل.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'التفاصيل أعلاه مصدرها صفحة Play وموقع المطوّر وسياسة الخصوصية ومستودع GitHub؛ ولم تختبر PromptQuorum تطبيق Conduit على هاتف. الملاحظات الكاملة: [مراجعة Conduit](/ar/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: تطبيق وكيل لسطح المكتب والهاتف',
        content:
          '**Skales تطبيق وكيل ذكاء اصطناعي مغلق المصدر لأنظمة Windows وMac وLinux وAndroid وiPhone، وتطبيقه للهاتف متاح على Google Play.**',
        items: [
          '**ما يفعله:** يصفه المطوّر بأنه وكيل يخطط لمهام متعددة الخطوات وينفذها بالأدوات والذاكرة باستخدام نموذج تختاره. يعمل تطبيق الهاتف بمفرده أو يقترن بسطح المكتب برمز QR عبر مرحّل مشفّر من طرف إلى طرف، وتقول صفحة الجوال إنه يستطيع أيضًا تشغيل نموذج على الجهاز. لم نتحقق من أي من ذلك.',
          '**النماذج:** بالنسبة إلى تطبيق Skales ككل، يذكر المطوّر نموذجًا تجريبيًا مجانيًا ومفاتيح المزوّد الخاصة بك وSkales Local وOllama وLM Studio؛ ولم نتحقق مما يدعمه تطبيق الهاتف منها.',
          '**المتطلبات والسعر:** Android 10 أو أحدث بحسب المطوّر. Skales مجاني للاستخدام الخاص والتعليم والشركات حتى شخصين؛ وتُظهر صفحة Google Play (قُرئت في 26 ديسمبر 2026) أن تطبيق الهاتف مجاني التثبيت، مع أكثر من 1000 تنزيل.',
          '**الخصوصية والترخيص:** يصف إشعار الخصوصية Skales بأنه برامج مثبّتة وليس خدمة سحابية، وتُحفظ مفاتيح API في التخزين الآمن لنظام التشغيل على Android وiOS. الترخيص مغلق المصدر والشيفرة المصدرية غير منشورة، لذلك لا يمكن تدقيق هذه الادعاءات بصورة مستقلة.',
          '**طريقة التثبيت:** Google Play. حُدّث تطبيق الهاتف آخر مرة على Google Play في 24 نوفمبر 2026 (إصدار الهاتف 2.9.70)؛ وصدر إصدار سطح المكتب 12.9.70 في 24 نوفمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'التفاصيل أعلاه مصدرها موقع المطوّر وإشعار الخصوصية والترخيص ومستودع GitHub؛ ولم تختبر PromptQuorum تطبيق Skales على هاتف. الملاحظات الكاملة: [مراجعة Skales](/ar/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: مساحة وكلاء في نسخة تجريبية مغلقة مع APK لنظام Android',
        content:
          '**Prefy مساحة وكلاء متعددة النماذج، وإصدار Android منها ملف APK موقّع أو تطبيق ويب في Chrome، إلى جانب تطبيقات Mac وWindows وLinux.**',
        items: [
          '**ما يفعله:** يصف المطوّر وكلاء يتشاركون ذاكرة واحدة قابلة للتعديل وأكثر من 40 موصّلًا وخطوات موافقة قبل الإرسال أو الحجز أو الدفع، مع مزامنة مع تطبيقات سطح المكتب وروبوت Telegram. لم نتحقق من شيء من ذلك.',
          '**النماذج:** تطبيق الهاتف عميل لمساحة العمل. يذكر المطوّر Claude وCodex وGemini وGrok وCursor (أصبح اسمه Grok Build) وOllama المحلي كمزوّدين ويصف Ollama لإعدادات سطح المكتب وLinux، لذلك لا يوجد توثيق لتشغيل نموذج على الهاتف نفسه.',
          '**المتطلبات والسعر:** Android 11 أو أحدث بحسب المطوّر (الحزمة com.prefy.app). Prefy في نسخة تجريبية مغلقة مع 100 رسالة ابتدائية؛ وتُنشر الأسعار العامة بعد انتهائها.',
          '**الخصوصية والترخيص:** تذكر سياسة الخصوصية شركة Dear Innovations OÜ في إستونيا وتقول إن الطلبات تذهب إلى مزوّد الذكاء الاصطناعي الذي تختاره. لم نعثر على شيفرة مصدرية عامة للتطبيق (ومستودع MIT على GitHub يضم وثائق مرجعية)، ولم يُذكر ما إذا كانت الطلبات الموجهة إلى النماذج المحلية تمر عبر خوادم Prefy.',
          '**طريقة التثبيت:** ملف APK موقّع من [prefy.com/download/android](https://prefy.com/download/android) أو تطبيق الويب على [cloud.prefy.com](https://cloud.prefy.com)؛ ولا تربط صفحة التنزيل بصفحة على Google Play. أحدث إدخال في سجل التغييرات بتاريخ 13 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'التفاصيل أعلاه مصدرها موقع المطوّر وسياسة الخصوصية وسجل التغييرات؛ ولم تختبر PromptQuorum تطبيق Prefy على هاتف. الملاحظات الكاملة: [مراجعة Prefy](/ar/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: ذكاء اصطناعي محلي يتصل بالحاسوب',
        content: '**Zero1LLM تطبيق ذكاء اصطناعي محلي مملوك، نسخة Android منه متاحة على Google Play إلى جانب تطبيقات Windows وMac وLinux.**',
        items: [
          '**ما يفعله:** وفق صفحة Play يشغّل النماذج المدعومة على الهاتف، أو يتصل بـZero1LLM على Mac أو PC، أو يستخدم مزوّدين سحابيين، مع بحث ويب مُسنَد وإرفاق الملفات.',
          '**السعر:** تعلن الشركة خطة مجانية تشمل تطبيق الهاتف؛ وتبدأ الخطط المدفوعة من 15 دولاراً شهرياً.',
          '**الخصوصية:** وفق السياسة تبقى المحادثات المحلية على أجهزتك؛ والرسائل المنقولة بين الهاتف والحاسوب تمر بخوادم الشركة وتُحذف بعد التسليم، وخلال ثلاث ساعات على الأكثر.',
          '**طريقة التثبيت:** Google Play؛ وتُظهر الصفحة تحديثاً في 23 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'المعلومات أعلاه من صفحة Play وموقع الشركة وسياسة الخصوصية؛ ولم تختبر PromptQuorum تطبيق Zero1LLM على هاتف. الملاحظات الكاملة: [مراجعة Zero1LLM](/ar/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: عميل دردشة لمفاتيح API ونقاط النهاية الخاصة بك',
        content:
          '**Kelivo عميل دردشة لأجهزة Android وiPhone وسطح المكتب يتصل بمفاتيح API الخاصة بك ونقاط نهاية متوافقة مع OpenAI بدلًا من تشغيل النماذج على الهاتف.**',
        items: [
          '**الخوادم:** مفاتيح API الخاصة بك وتسجيل الدخول بحساب ChatGPT أو Grok أو Kimi Code وأي نقطة نهاية متوافقة مع OpenAI، بما فيها النماذج المستضافة ذاتيًا؛ ولا يشغّل Kelivo النماذج بنفسه.',
          '**الميزات:** دردشة مع بحث في الويب وخوادم MCP والمهارات وذاكرة طويلة الأمد وإدخال الصور والمستندات وإدخال الصوت وإخراجه، ومساحات عمل يستطيع النموذج فيها تعديل الملفات داخل بيئة Linux معزولة على الهاتف.',
          '**المتطلبات والسعر:** Android 7.0 أو أحدث بحسب README. مجاني؛ يأتي ملف APK من إصدارات GitHub، ولم تجد PromptQuorum صفحة في Google Play بتاريخ 26 ديسمبر 2026.',
          '**الخصوصية والترخيص:** تقول سياسة الخصوصية إن المطوّر لا يجمع بيانات شخصية ولا يستخدم حزم SDK للتحليلات؛ وتذهب المطالبات إلى المزودين الذين تضبطهم. نص السياسة المقروء أقدم من عدة ميزات. الشيفرة المصدرية بترخيص AGPL-3.0.',
          '**طريقة التثبيت:** ملف APK من إصدارات GitHub (arm64-v8a أو armeabi-v7a أو x86_64). صدر الإصدار 1.3.10 في 14 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'التفاصيل أعلاه مصدرها README وإصدار GitHub وسياسة الخصوصية؛ ولم تختبر PromptQuorum تطبيق Kelivo على هاتف. ملاحظات كاملة: [مراجعة Kelivo](/ar/power-local-llm/kelivo-review).',
          },
        ],
      },
      synaplan: {
        id: 'synaplan',
        title: 'Synaplan: تطبيق هاتف للخدمة المستضافة أو لخادمك الخاص',
        content:
          '**تطبيق Synaplan على Android هو عميل لخادم Synaplan: [يتصل افتراضيًا بالخدمة التي يستضيفها المطوّر](https://docs.synaplan.com/mobile-apps)، شركة metadist data management GmbH، أو بنسختك المستضافة ذاتيًا.**',
        items: [
          '**أين يذهب نصك:** في الإعداد الافتراضي تُرسل المحادثات والملفات المرفوعة إلى الخدمة التي يستضيفها المطوّر. يمكنك توجيه التطبيق إلى خادمك الخاص، وعندها يتوقف خروج النص من ذلك الخادم على النموذج المضبوط فيه (محلي عبر Ollama أو مزوّد سحابي). لا يذكر وصف التطبيق في أيٍّ من المتجرين نموذجًا يعمل على الهاتف نفسه.',
          '**الميزات المذكورة في المتجر:** أسئلة عن ملفاتك مع ذكر المصادر، ومجلدات معرفة، وإدخال صوتي، ومحادثات صوتية مباشرة، وتوليد الصور.',
          '**المتطلبات والسعر:** التثبيت مجاني، والاشتراكات الاختيارية تُحصَّل عبر Google Play.',
          '**الخصوصية والترخيص:** بحسب قسم أمان البيانات الذي عبّأه المطوّر في Google Play، قد يجمع التطبيق بيانات منها معلومات شخصية، وقد يشارك المعلومات الشخصية والرسائل مع أطراف ثالثة؛ وتُشفَّر البيانات أثناء النقل ويمكن طلب حذفها. [منصة الخادم](https://github.com/metadist/synaplan) منشورة برخصة Apache 2.0.',
          '**طريقة التثبيت:** [Google Play](https://play.google.com/store/apps/details?id=com.synaplan.app) باسم Synaplan: AI Chat & Knowledge. حُدّثت صفحة المتجر آخر مرة في 9 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'المعلومات أعلاه من صفحة المتجر ووثائق المطوّر، وقد قُرئت في 25 ديسمبر 2026؛ لم تختبر PromptQuorum تطبيق Synaplan على هاتف. التفاصيل في [مراجعة Synaplan](/ar/power-local-llm/synaplan-review).',
          },
        ],
      },
      seekerclaw: {
        id: 'seekerclaw',
        title: 'SeekerClaw: وكيل على الهاتف بنموذج سحابي أو بخادمك الخاص',
        content:
          '**تطبيق SeekerClaw مفتوح المصدر لنظام Android ويشغّل وكيل ذكاء اصطناعي على هاتفك تراسله عبر Telegram أو Discord؛ [والنموذج لا يعمل على الهاتف](https://github.com/sepivip/SeekerClaw#limits).**',
        items: [
          '**إلى أين يذهب نصّك:** تُرسل الأوامر وسياق المحادثة إلى مزوّد النموذج الذي تختاره (Claude أو OpenAI أو xAI Grok أو OpenRouter) أو إلى خادمك المتوافق مع OpenAI؛ ويذكر ملف README وسجل التغييرات Ollama. وتمر رسائل الدردشة عبر Telegram أو Discord.',
          '**ترتيب الإعداد:** تبدأ [خطوات README](https://github.com/sepivip/SeekerClaw#get-started) بمزوّد سحابي، ثم تُضاف نقطة الاتصال المخصصة لاحقًا من الإعدادات. ويشترط النموذج مفتاح API غير فارغ، ويحذّر من أن http:// ترسل المفتاح دون تشفير. لم نوصل التطبيق بأي خادم.',
          '**ميزات يذكرها المشروع:** أدوات الهاتف، وذاكرة طويلة المدى، ومهام مجدولة، وبحث في الويب، ومهارات، وأدوات بعيدة عبر MCP. وميزات محفظة Solana الاختيارية قد تحرّك أموالًا حقيقية، ويقول README إن المعاملات لا يمكن التراجع عنها.',
          '**المتطلبات والسعر:** نظام Android 14 أو أحدث على معالج arm64، وذاكرة 4 GB أو أكثر بحسب ملاحظات المشروع، ورمز بوت Telegram عند الإعداد. التطبيق مجاني؛ وقد يحاسبك مزوّد النموذج. ويصفه README بأنه إصدار تجريبي.',
          '**الخصوصية والترخيص:** تقول [سياسة الخصوصية](https://seekerclaw.xyz/privacy.html) إن المطوّرين لا يشغّلون خادمًا يستقبل بياناتك، وإن Firebase Analytics مفعّل افتراضيًا ويمكن إيقافه. [الشفرة المصدرية](https://github.com/sepivip/SeekerClaw) برخصة MIT.',
          '**طريقة التثبيت:** [Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) أو ملف APK من GitHub Releases. صدر [الإصدار 2.4.0](https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0) في 30 نوفمبر 2026؛ وآخر commit وجدناه مؤرّخ في 25 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'المعلومات أعلاه من ملف README والشفرة المصدرية وسياسة الخصوصية وصفحة المتجر، وقد قُرئت في 25 ديسمبر 2026؛ لم تختبر PromptQuorum تطبيق SeekerClaw على هاتف. التفاصيل في [مراجعة SeekerClaw](/ar/power-local-llm/seekerclaw-review).',
          },
        ],
      },
      jenny: {
        id: 'jenny',
        title: 'Jenny: وكيل على الهاتف يمكن لملف APK من GitHub فيه استخدام خادم نماذجك',
        content:
          '**تطبيق Jenny وكيل ذكاء اصطناعي مجاني مفتوح المصدر لنظام Android يُبقي الذاكرة والملفات على الهاتف؛ [وملف APK المجاني من GitHub وحده يستطيع استخدام خادم نماذج تشغّله بنفسك](https://jenny.flagdizero.com/docs/reference/local-models/)، مثل Ollama أو LM Studio.** لا يأتي التطبيق بأي نموذج.',
        items: [
          '**نسختان باسم واحد:** [تطبيق Google Play الذي يحمل الاسم نفسه](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=ar) اشتراك بفترة تجريبية مدتها 3 أيام ثم خطة شهرية. وتقول [سياسة خصوصيته](https://jenny.flagdizero.com/play/privacy/en/) إن الطلبات تمر عبر خادم المطوّر وخدمة توجيه إلى مزوّد نماذج لا يحتفظ بالبيانات.',
          '**إلى أين يذهب نصّك (نسخة GitHub):** عند استخدام خادمك أو مفتاح API خاص بك، يتلقى مزوّد النموذج الذي تختاره الرسائل ونتائج الأدوات والملفات التي يقرؤها الوكيل. وتقول [صفحة الخصوصية](https://jenny.flagdizero.com/privacy/) إنه لا يوجد حساب أو خادم لـ Jenny. وتذهب عمليات البحث في الويب إلى Bing عندما يستخدم الوكيل أداة البحث، ويتحقق التطبيق من التحديثات على GitHub يوميًا.',
          '**قبل توصيل خادم:** يقول [دليل النماذج المحلية](https://jenny.flagdizero.com/docs/reference/local-models/) إن المسار الكامل من الهاتف إلى خادمك عبر شبكتك باستخدام TLS لم يُتحقق منه على جهاز حقيقي. وينصح المطوّر باستخدام HTTPS للعناوين غير الهاتف نفسه. لم نوصل التطبيق بأي خادم.',
          '**الأمان:** يقول [نموذج الأمان](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/SECURITY.md) إن `python_exec` ليس بيئة معزولة، وإن مشكلة prompt injection لم تُحل، وإن مفاتيح API تُخزَّن بنص صريح.',
          '**ميزات يذكرها المطوّر:** ذاكرة بصيغة Markdown على الجهاز، ومهام مجدولة، وتطبيقات صغيرة تُبنى من وصف في الدردشة، واستخدام تطبيقات أخرى عبر خدمة إمكانية الوصول على Android 14 أو أحدث.',
          '**طريقة التثبيت والترخيص:** [ملف APK موقّع من GitHub](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest) بحجم نحو 82 MB، لنظام Android 8 أو أحدث، ويُثبَّت يدويًا (sideload). ملف APK مجاني؛ وقد يحاسبك مزوّد النموذج المستضاف. الشفرة برخصة AGPL-3.0 باستثناء الاسم والتميمة. صدر [الإصدار 3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) في 18 ديسمبر 2026؛ وآخر تحديث للمشروع مؤرّخ في 22 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'المعلومات أعلاه من وثائق المطوّر وسياسات الخصوصية ومستودع الشفرة المصدرية وصفحة المتجر، وقد قُرئت في 25 ديسمبر 2026؛ لم تختبر PromptQuorum تطبيق Jenny على هاتف. التفاصيل في [مراجعة Jenny](/ar/power-local-llm/jenny-review).',
          },
        ],
      },
      nobodywhoChat: {
        id: 'nobodywho-chat',
        title: 'NobodyWho Chat: دردشة دون اتصال ترسل مع ذلك بيانات الأعطال',
        content:
          '**NobodyWho Chat تطبيق Android مجاني مفتوح المصدر يشغّل على الهاتف نموذجًا تنزّله، واسمه في المتجر [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile).**',
        items: [
          '**النماذج والميزات:** يذكر [منشور المطوّر](https://www.nobodywho.ai/posts/nobodywho-chat-app) نماذج Gemma 4 وMinistral وGranite وLFM وQwen ضمن النماذج التي تنزّلها داخل التطبيق. ويصف المطوّر أيضًا إدخال الصور والصوت في النماذج متعددة الوسائط، وميزات صوتية، واستدعاء الأدوات في نماذج محددة. وعند الاطلاع عرضت قائمة النماذج التي يقرأها التطبيق نماذج دردشة بحجم يتراوح تقريبًا بين 0.5 و3.8 غيغابايت.',
          '**أين يذهب نصك:** وفقًا لـ[سياسة الخصوصية](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)، تُعالج المحادثات وتُخزَّن على الهاتف. وتُرسل تقارير أعطال مجهولة وبيانات أداء لعينة من الجلسات إلى خدمة التشخيص Sentry، وتشمل نوع الخطأ وإصدار التطبيق ونظام التشغيل وطراز الجهاز واسم النموذج، لا رسائلك. ولا تصف السياسة أي خيار لإيقاف هذه التقارير. ويذكر Google Play أن معلومات التطبيق وبيانات الأداء تُجمع وقد تُشارَك.',
          '**البحث على الويب:** يبقى متوقفًا إلى أن تشغّله. عندها تُرسل استعلامات قصيرة إلى DuckDuckGo أو Brave Search أو Mojeek، ثم يحمّل التطبيق صفحات النتائج من تلك المواقع.',
          '**المتطلبات والسعر:** مجاني، دون حساب أو اشتراك. لم نجد متطلبات Android مذكورة في الصفحات التي قرأناها، ويقوم التطبيق بـ[تصفية النماذج حسب ذاكرة الجهاز](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts). وتذكر صفحة App Store الإنجليزية والدنماركية والفرنسية والبرتغالية والإسبانية، وليست العربية ضمنها.',
          '**الترخيص والاستيراد:** [شفرة التطبيق](https://github.com/nobodywho-ooo/NobodyWho-Chat) منشورة برخصة EUPL-1.2. ولا يذكر ملف README ولا صفحتا المتجرين استيراد ملفات نماذجك الخاصة.',
          '**طريقة التثبيت:** [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile). حُدّثت صفحة المتجر آخر مرة في 17 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'المعلومات أعلاه من صفحتي المتجرين والمستودع وسياسة الخصوصية ومنشور المطوّر، وقد قُرئت في 25 ديسمبر 2026؛ لم تختبر PromptQuorum تطبيق NobodyWho Chat على هاتف. التفاصيل في [مراجعة NobodyWho Chat](/ar/power-local-llm/nobodywho-chat-review).',
          },
        ],
      },
      privateAiModels: {
        id: 'private-ai-models',
        title: 'Private AI Models (سابقًا Personal LLM): محادثة دون اتصال مع إعلانات في النسخة المجانية',
        content:
          '**Private AI Models، واسمه السابق Personal LLM، تطبيق مجاني لأجهزة Android يشغّل، بحسب مطوّره، نماذج مفتوحة على الهاتف نفسه، وهو متاح على [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm).** تعرض النسخة المجانية إعلانات.',
        items: [
          '**النماذج والميزات:** يذكر [الموقع الرسمي](https://llm.chinesepowered.com/) وصفحات المتجرين Qwen 3.5 وGemma 4 وGLM 4.6V Flash وMinistral 3 في دليل النماذج، إضافة إلى تحميل أي ملف GGUF عبر رابط. وتصف أيضًا البحث على الهاتف داخل ملفات PDF أو النصوص أو Markdown المرفقة، وإدخال الصور بملف إضافي، والقراءة الصوتية على الجهاز، واختبار سرعة مدمجًا.',
          '**أين يذهب نصّك:** وفق [سياسة الخصوصية (بالإنجليزية)](https://llm.chinesepowered.com/privacy.html)، تبقى المحادثات على الجهاز ولا تُجمع؛ والاستثناء الذي تذكره هو إجابة تختار الإبلاغ عنها. تُنزَّل النماذج من Hugging Face أو ModelScope، فيظهر لهما عنوان IP الخاص بك. وتُرسل أعداد مجهولة للأحداث ورسائل أخطاء منقّحة إلى PostHog ويمكن إيقافها من الإعدادات، وتتولى RevenueCat سجل الشراء.',
          '**الإعلانات:** تعرض Google AdMob الإعلانات في النسخة المجانية. ويذكر قسم أمان البيانات في [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) أن الموقع ونشاط التطبيق ونوعين آخرين قد تُشارك وأن البيانات لا يمكن حذفها. وتقول سياسة الخصوصية إن إيقاف عدّ الاستخدام يحذف معرّف التثبيت وما لم يُرسل.',
          '**المتطلبات والسعر:** Android 7 أو أحدث. يتراوح حجم تنزيل النماذج بين 0.8 و6 GB، ويبيّن التطبيق هل تتسع له ذاكرة هاتفك. مجاني مع إعلانات؛ وتزيلها ترقية Pro الاختيارية، باشتراك أو بدفعة واحدة.',
          '**الترخيص والمشغّل:** لم نعثر على مستودع عام للشفرة المصدرية. ولكل نموذج ترخيصه الخاص. لا تذكر سياسة الخصوصية ولا [شروط الاستخدام](https://llm.chinesepowered.com/terms.html) اسم شركة؛ ويعرض Google Play اسم المطوّر Chinese Powered Labs.',
          '**طريقة التثبيت:** [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm). آخر تحديث لصفحة المتجر في 23 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'المعلومات أعلاه مأخوذة من الموقع الرسمي وصفحات المتجرين وسياسة الخصوصية وشروط الاستخدام، وقُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Private AI Models ولم تختبره. للتفاصيل: [صفحة Private AI Models](/ar/power-local-llm/private-ai-models-review).',
          },
        ],
      },
      androidFragmentation: {
        id: 'android-fragmentation',
        title: 'تشرذم Android: التخزين والذاكرة وحدود الخلفية',
        content:
          '**يخلق تشرذم Android ثلاث مشكلات عملية لتطبيقات LLM المحلية: تعارضات أقسام التخزين وتخصيص RAM غير متسق وسياسات إنهاء خلفية عدوانية من المصنّعين.** الثلاثة تؤثر على موثوقية النماذج على أجهزة Samsung وOnePlus وPixel وغيرها من مصنّعي Android بأشكال لا تحدث على iOS.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'تشرذم Android يعني أن تطبيق LLM محلي قد يعمل بصورة جيدة على هاتف ويتعطل في منتصف الاستدلال على هاتف آخر، ليس بسبب التطبيق أو النموذج، بل لأن سياسة إنهاء الخلفية لدى كل مصنّع تُنهي العملية لتوفير البطارية. كل مصنّع Android يُخصّص هذه السياسات بشكل مختلف — يتبع Pixel معايير AOSP بصورة أوثق؛ يُبلَّغ على نطاق واسع بأن Samsung وOnePlus وXiaomi جميعها تُنهي الخلفية بعدوانية أكبر افتراضياً.',
          },
        ],
        items: [
          '**أقسام التخزين:** `/data/user/0/` في Android (التخزين الخاص بالتطبيق) و`/sdcard/` (التخزين المشترك) قسمان منفصلان. تخزّن معظم تطبيقات LLM المحلية النماذج في التخزين الخاص بالتطبيق، غير القابل للتصفح من مدير الملفات بلا صلاحيات root. إن أردت مشاركة ملف GGUF بين Maid وPocketPal AI، يجب نسخه أولاً إلى موقع مشترك.',
          '**تخصيص RAM:** Android لا يضمن تخصيص ذاكرة لتطبيقات الطرف الثالث. إن احتاج النظام ذاكرة، أنهى العمليات الخلفية — بما في ذلك عمليات الاستدلال. مع 12 غيغابايت RAM يكون الهامش أكبر. على الهواتف بـ 8 غيغابايت RAM، قد يقاطع فتح أي تطبيق آخر أثناء الاستدلال العملية.',
          '**إنهاء خلفية Samsung One UI:** تفيد تقارير كثيرة بأنه من أكثر الأنظمة عدوانية بين كبار مصنّعي Android ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). اذهب إلى الإعدادات ← العناية بالجهاز ← البطارية ← حدود استخدام الخلفية ← التطبيقات في وضع السكون، وأزل يدوياً أي تطبيق LLM من هذه القائمة. ثبّت أيضاً التطبيق في درج التطبيقات الأخيرة بالنقر على أيقونته.',
          '**إنهاء خلفية OnePlus OxygenOS:** يُبلَّغ على نطاق واسع بأنها صارمة أيضاً ([dontkillmyapp.com](https://dontkillmyapp.com/oneplus)). اذهب إلى الإعدادات ← البطارية ← تحسين البطارية، ابحث عن تطبيق LLM واضبطه على "عدم التحسين". أضف أيضاً تثبيت التطبيق في نظرة عامة على التطبيقات الأخيرة.',
          '**Pixel (الأقرب لـ AOSP):** السلوك الخلفي أسهل غالباً في التنبؤ مقارنةً بالمصنّعين الآخرين المذكورين هنا. لا يزال يُوصى باستثناء مُحسِّن البطارية للجلسات الطويلة جداً.',
          '**Xiaomi MIUI/HyperOS:** تفيد التقارير أيضًا بأنه كثيرًا ما يُنهي تطبيقات الخلفية بقوة. قد تُنهي ميزة "توفير البطارية" الاستدلال في منتصف التوليد. اذهب إلى الإعدادات ← التطبيقات ← إدارة التطبيقات ← [التطبيق] ← توفير البطارية ← بلا قيود.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لا تعتمد على السلوك الخلفي الافتراضي لنظام Android لأي تطبيق LLM محلي. على أجهزة Samsung وOnePlus، قد تقاطع السياسة الافتراضية جلسات الاستدلال الطويلة ما لم تُضف التطبيق صراحةً إلى قائمة الاستثناءات في إعدادات تحسين البطارية. هذا سبب شائع لتوقف التطبيق في منتصف الاستجابة، لأي تطبيق في هذا الدليل.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: 'مسارات التحميل الجانبي وTermux: ميزة Android',
        content:
          '**منظومة التحميل الجانبي وTermux في Android تمنح مستخدمي Android وصولاً لأدوات ذكاء اصطناعي محلية غير موجودة على iOS.** هذا فارق عملي بين Android وiPhone في استخدام الذكاء الاصطناعي المحلي في 2026.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يعمل Ollama عبر Termux (خادم واجهة Ollama البرمجية على الهاتف نفسه) على Android؛ أما وضع الحماية في iOS فلا يسمح بإعداد Termux مكافئ على iPhone.',
          },
        ],
        items: [
          '**Termux:** بيئة Linux في تطبيق Android. ثبّته من F-Droid (لا Play Store). يشغّل bash وPython وcurl وأي ثنائي Linux ARM64 تقريباً — بما في ذلك برنامج Ollama. Termux غير متاح على iOS.',
          '**التحميل الجانبي عبر F-Droid:** ثبّت تطبيقات بلا Google Play — مفيد لـ Maid وTermux وأدوات الذكاء الاصطناعي المحلي مفتوحة المصدر الأخرى. نزّل APK عميل F-Droid، مكّن "تثبيت تطبيقات من مصادر غير معروفة" في إعدادات أمان Android، ثبّت F-Droid ثم ثبّت أي تطبيق مُدرَج في F-Droid بلا حساب Google.',
          '**التحميل الجانبي عبر ADB:** يمكن للمستخدمين المتقدمين تحميل APKs جانبياً مباشرة عبر Android Debug Bridge (`adb install [app.apk]`). يتيح ذلك تثبيت تطبيقات قُيّدت صفحتها في Play Store بالمنطقة أو أُزيلت. ثبّت ملفات APK فقط من صفحة الإصدارات الرسمية للمشروع وتحقق أولاً من اسم المطوّر.',
          '**ميزة نسخ Android المخصصة:** يستطيع مستخدمو LineageOS وGrapheneOS وCalyxOS تعطيل Google Play كلياً واستخدام F-Droid + ADB كمسارَي تثبيت تطبيقات وحيدَين. لا مكافئ لهذا على iOS.',
          '**وضع خادم llama.cpp عبر Termux:** بعيداً عن برنامج Ollama، يمكن تجميع llama.cpp نفسه عبر Termux وتشغيله في وضع الخادم — مانحاً واجهة برمجية محلية بديلة يفضّلها بعض المستخدمين لاستهلاكها الأقل للذاكرة مقارنةً بـ Ollama.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إعداد Termux + Ollama يعمل أيضاً كخادم واجهة برمجية محلية لتطبيقات أخرى على الهاتف ذاته. على سبيل المثال، تطبيقات مثل إضافة ذكاء اصطناعي مجتمعية في Obsidian تدعم Ollama أو أتمتة مخصصة مشابهة لـ Shortcuts تستطيع الاستعلام من `localhost:11434/api/generate` لتنفيذ مهام الذكاء الاصطناعي بلا إنترنت — نمط أتمتة شاشة رئيسية مفيد فعلاً.',
          },
        ],
      },
      allApps: {
        id: 'all-apps',
        title: 'جميع تطبيقات Android في الدليل',
        content: 'يسرد هذا الجدول كل تطبيق Android لديه مراجعة في PromptQuorum، مصنفًا حسب الفئة. يمتلئ الجدول تلقائيًا من الدليل، فتظهر التطبيقات التي تمت مراجعتها حديثًا دون تعديل يدوي. انقر على الاسم لفتح مراجعته.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة',
        content: '**معظم الإخفاقات مع تطبيقات LLM المحلية على Android تنشأ من أربعة أخطاء يمكن تفاديها.**',
        items: [
          '**تثبيت Termux من Google Play.** يصف Termux بناءه على Google Play بأنه تجريبي، وتنقصه وظائف وفيه أخطاء مقارنةً ببناء F-Droid، ويوصي معظم المستخدمين بـ F-Droid أو GitHub. ثبّت Termux من F-Droid أو GitHub قبل تشغيل `pkg install ollama`.',
          '**تخطي قائمة استثناءات تحسين البطارية على Samsung.** يُبلَّغ على نطاق واسع بأن هواتف Galaxy تُنهي عمليات الخلفية بعدوانية ([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). التوليد الطويل قد يُقطَع بسياسة إنهاء الخلفية ما لم يكن Termux أو تطبيق LLM في قائمة الاستثناءات صراحةً.',
          '**تنزيل نماذج أكبر مما يتحمله الجهاز.** نموذج 7B Q4_K_M (~4.7 غيغابايت) يتطلب ~6 غيغابايت RAM متاحة. على هاتف 12 غيغابايت مع عبء النظام، هذا ضيّق. على هاتف 8 غيغابايت، سيُغلق التطبيق بسبب OOM في منتصف التوليد. استخدم Phi-4 Mini (3.8B، ~2.5 غيغابايت) على أجهزة 10–12 غيغابايت؛ أما على 8 غيغابايت فالهامش ضيق، لذا استخدم Qwen3 1.7B (~1.1 غيغابايت) هناك وما دونه.',
          '**افتراض أن التخزين في "التنزيلات" متاح.** تخزّن معظم تطبيقات LLM المحلية ملفات النماذج في التخزين الخاص بالتطبيق (`/data/user/0/[حزمة-التطبيق]/`)، غير القابل للتصفح من مدير الملفات بلا root. إن نزّلت GGUF إلى مجلد التنزيلات متوقعاً أن يجده التطبيق، لن يجده — استخدم وظيفة الاستيراد المدمجة في التطبيق أو أشر إلى المسار الصحيح في الإعدادات.',
          '**تشغيل تطبيقَي استدلال في آن واحد.** كل تطبيق يحمّل النموذج في RAM. نموذجان 3B على هاتف 12 غيغابايت يتركان ~5 غيغابايت لنظام التشغيل، مما يُفعّل عمليات الإنهاء. إن كنت تستخدم MLC Chat وPocketPal AI كلاهما، أغلق أحدهما قبل فتح الآخر.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'MLC Chat على GitHub والوثائق الرسمية — [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)',
          'Maid على GitHub (Mobile Artificial Intelligence) — [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
          'PocketPal AI على GitHub — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)',
          'الوثائق الرسمية لـ Ollama — [ollama.com](https://ollama.com)',
          'الوثائق الرسمية لـ Termux — [wiki.termux.com](https://wiki.termux.com)',
          'التوثيق التقني لـ Snapdragon 8 Elite — شبكة مطوري Qualcomm',
          'مواصفات APU في MediaTek Dimensity 9400 — صفحة المنتج على موقع MediaTek',
          'ملخص شريحة Google Tensor G4 — وثائق أجهزة Google',
          'تحسين البطارية وحدود العمليات الخلفية في Android — وثائق مطوري Android',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستطيع Pixel 9 Pro تشغيل نموذج 7B؟',
            a: 'نعم، يمتلك Pixel 9 Pro ذاكرة 16 غيغابايت RAM — هامش كافٍ لتشغيل نموذج 7B Q4_K_M (~4.7 غيغابايت من أوزان النموذج) مع بقاء RAM النظام متاحةً. استخدم PocketPal AI أو Maid مع GGUF بحجم 7B لهذه الحالة. توقّع استجابات أبطأ من النماذج الأصغر؛ وللحصول على استجابات أسرع اختر Phi-4 Mini (3.8B).',
          },
          {
            q: 'هل تستخدم هذه التطبيقات NPU من Snapdragon؟',
            a: 'يعتمد ذلك على التطبيق. تصف وثائق Android من MLC تشغيل MLC Chat على GPU، ويذكر README الخاص بـ PocketPal AI مسارات NPU من Qualcomm Hexagon. ولا تصف صفحات التطبيقات الأخرى في هذا الدليل استخدام NPU، لذا راجع وثائق كل تطبيق لشريحتك.',
          },
          {
            q: 'هل أستطيع تشغيل ذكاء اصطناعي محلي على Samsung Galaxy S22؟',
            a: 'نعم، على الطرازات بذاكرة 8 غيغابايت RAM. يعمل Galaxy S22 بـ Snapdragon 8 Gen 1 (أو Exynos 2200 في بعض المناطق). يُعدّ PocketPal AI وMaid مع Qwen3 1.7B أو SmolLM2 1.7B نقطة بداية معقولة. Phi-4 Mini (3.8B) ممكن لكن ضيّق بـ 8 غيغابايت RAM — أغلق جميع التطبيقات الأخرى أولاً. ملف APK التجريبي من MLC مبني لـ Snapdragon 8 Gen 2، لذا فإن MLC Chat غير موثّق على Snapdragon 8 Gen 1.',
          },
          {
            q: 'هل أحتاج لعمل root على هاتفي للذكاء الاصطناعي المحلي؟',
            a: 'لا. التطبيقات الستة في هذا الدليل تعمل على هواتف Android بلا root. يتطلب Termux تمكين "تثبيت تطبيقات من مصادر غير معروفة" لـ APK F-Droid، لكن هذا ليس root. الـ root ذو صلة فقط للوصول إلى أدلة التخزين الخاصة بالتطبيقات من مدير الملفات — وليس ضرورياً للاستدلال.',
          },
          {
            q: 'هل أستطيع استخدام هذه التطبيقات مع Termux؟',
            a: 'برنامج Ollama عبر Termux إعداد مستقل بحد ذاته — تثبّت Ollama داخل Termux وتتفاعل عبر طرفية Termux. التطبيقات الخمسة الأخرى (MLC Chat وMaid وLayla وPrivate AI وPocketPal AI) تطبيقات Android مستقلة لا تتفاعل مع Termux. يشغّل المستخدمون المتقدمون كليهما: Ollama في Termux للوصول للواجهة البرمجية وPocketPal AI لواجهة دردشة مصقولة.',
          },
          {
            q: 'كيف تتعامل مع حدود الخلفية في Android؟',
            a: 'حدود الخلفية هي المشكلة الأكبر في موثوقية تطبيقات LLM المحلية على Android. برنامج Ollama عبر Termux عرضة لسياسات إنهاء الخلفية في Samsung وOnePlus ما لم يكن Termux في قائمة الاستثناءات صراحةً في إعدادات تحسين البطارية. على Pixel، السلوك الخلفي أكثر قابلية للتنبؤ. على Samsung One UI، أضف يدوياً أي تطبيق LLM إلى قائمة الاستثناءات في العناية بالجهاز ← البطارية ← التطبيقات في وضع السكون.',
          },
          {
            q: 'هل أستطيع مشاركة مخرجات الذكاء الاصطناعي المحلي مع تطبيقات أخرى؟',
            a: 'نعم، من أي تطبيق — انسخ رد الذكاء الاصطناعي والصقه في أي مكان.',
          },
          {
            q: 'أي تطبيق يدير تخزين النماذج بأفضل صورة؟',
            a: 'في تقديرنا التحريري، PocketPal AI هو الأسهل للبدء: يصف README الخاص به البحث عن نماذج GGUF وتنزيلها من Hugging Face داخل التطبيق، أو إضافة نموذج من التخزين المحلي. يناسب Maid المستخدمين الراغبين في إدارة ملفات GGUF يدوياً عبر نظام الملفات. يستخدم MLC Chat تنسيق نموذج مُجمَّع خاصاً به (يُنشأ عبر MLC LLM) غير قابل للنقل إلى تطبيقات أخرى.',
          },
          {
            q: 'هل أستطيع تشغيل عدة نماذج في آن واحد؟',
            a: 'فقط إن كان جهازك يمتلك ذاكرة RAM كافية لكلا النموذجين مضافاً إليها عبء نظام تشغيل Android. على Pixel 9 Pro بـ 16 غيغابايت: نموذجا Phi-4 Mini (2.5 غيغابايت لكل منهما) يتركان نحو 10 غيغابايت لنظام Android والتطبيقات الأخرى، فيتسعان معاً، مع أن Android قد يُنهي تطبيقات الخلفية. إغلاق أحد التطبيقات قبل فتح الآخر هو الخيار الأكثر أماناً. برنامج Ollama عبر Termux يدعم تبديل النماذج بعملية `ollama serve` واحدة محمّلاً نموذجاً واحداً في كل مرة.',
          },
          {
            q: 'هل يعمل أي من هذه التطبيقات على iPhone أيضاً؟',
            a: 'جزئيًا. تتوفر PocketPal AI وMLC Chat وLayla أيضًا بإصدارات لنظام iOS، أما Maid فمخصص لنظام Android فقط، وتشغيل خادم API محلي عبر Termux (Ollama عبر Termux) غير ممكن على iOS بسبب آلية العزل (sandboxing) الخاصة بتطبيقات Apple. إذا كنت تستخدم iPhone، راجع دليل [أفضل تطبيقات LLM المحلية لأجهزة iPhone](/ar/power-local-llm/best-local-llm-apps-iphone)، الذي يغطي PocketPal AI وPrivate LLM وLocally AI وMLC Chat وتطبيق LLM Farm الذي أُزيل من App Store.',
          },
          {
            q: 'هل MLC Chat هو التطبيق الرسمي؟ وكيف أتجنب النسخ المقلّدة المزيفة على متجر Play؟',
            a: 'يقدّم فريق MLC AI تطبيق MLC Chat الرسمي لنظام Android كملف APK مرتبط في وثائق Android الخاصة بـ MLC ([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html))، والكود المصدري على [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). لا تقدّم الوثائق رابطًا على Google Play، فلا تفترض أن أي تطبيق في متجر Play بهذا الاسم أو باسم مشابه رسمي. لم يتلقَّ التطبيق أي تحديث منذ 26 سبتمبر 2024. أما تطبيقات هذا الدليل المتاحة على Google Play، فتأكد من أن اسم المطوّر المعروض يطابق المشروع — الكود المصدري لتطبيق PocketPal AI موجود على [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)، وكود Maid على [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid).',
          },
          {
            q: 'هل يوجد تطبيق Private LLM لنظام Android؟',
            a: 'لا يذكر موقع الجهة المطوّرة أي إصدار لنظام Android: يُقدَّم [Private LLM](https://privatellm.app) لأجهزة iPhone وiPad وMac (قُرئ الموقع في 26 ديسمبر 2026)، وتذكر [مراجعتنا لـ Private LLM](/ar/power-local-llm/private-llm-review) المنصات نفسها. على هاتف Android استخدم أحد التطبيقات في هذا الدليل مثل PocketPal AI أو Maid أو Layla أو Private AI (تطبيق آخر باسم مشابه).',
          },
          {
            q: 'أيّ تطبيقات Android هذه مفتوحة المصدر، وأين الشيفرة؟',
            a: 'تنشر هذه المشاريع شيفرتها المصدرية على GitHub، والترخيص هو المعروض في كل مستودع في 26 ديسمبر 2026: [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) (MIT)، [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) (MIT)، [MLC LLM](https://github.com/mlc-ai/mlc-llm), المحرك الذي يقوم عليه MLC Chat (Apache-2.0)، [Conduit](https://github.com/cogwheel0/conduit) (GPL-3.0)، [Kelivo](https://github.com/Chevey339/kelivo) (AGPL-3.0)، [SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT)، [Jenny](https://github.com/flagdizero/jenny-android-ai-agent) (AGPL-3.0)، [NobodyWho Chat](https://github.com/nobodywho-ooo/NobodyWho-Chat) (EUPL-1.2)، [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) (Apache-2.0)، [Off Grid](https://github.com/off-grid-ai/OGAM) (MIT)، و[SmolChat](https://github.com/shubham0204/SmolChat-Android) (Apache-2.0). أما Google AI Edge Gallery وOff Grid وSmolChat فهي تطبيقات لم تختبرها PromptQuorum؛ راجع [مراجعتنا لـ Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) و[مراجعتنا لـ Off Grid](/ar/power-local-llm/off-grid-ai-review). لا يزال MLC LLM قيد التطوير، لكن ملف APK الخاص بـ MLC Chat لنظام Android لم يتلقَّ أي تحديث منذ 26 سبتمبر 2024.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[الذكاء الاصطناعي المحلي على Android في 2026: ما الممكن وما غير الممكن والتطبيقات التي نغطيها](/ar/power-local-llm/local-ai-on-android-guide) — دليل المنصة الذي تقوم عليه هذه القائمة: خريطة القدرات، وحدود RAM والمعالج، وما لا يعمل دون اتصال بالإنترنت.',
          '[أفضل تطبيقات الإملاء دون اتصال لنظام Android](/ar/power-local-llm/best-offline-dictation-apps-for-android) — تطبيقات تحويل الكلام إلى نص والكتابة الصوتية التي تعمل دون اتصال على الهاتف.',
          '[أفضل مساعدات الذكاء الاصطناعي المحلي الشخصية لنظام Android](/ar/power-local-llm/best-local-ai-personal-assistants-for-android) — تطبيقات ذكاء اصطناعي محلي للمهام والرسائل على الهاتف.',
          '[أفضل تطبيقات الدردشة المحلية مع المستندات لنظام Android](/ar/power-local-llm/best-local-chat-with-documents-apps-for-android) — تطبيقات لطرح أسئلة عن ملفاتك الخاصة من الهاتف.',
          '[أفضل تطبيقات LLM المحلية لنظام iPhone 2026](/ar/power-local-llm/best-local-llm-apps-iphone) — المكافئ على iOS: PocketPal AI وPrivate LLM وLocally AI وMLC Chat وخريطة الاستدلال على iPhone.',
          '[كيفية تشغيل الذكاء الاصطناعي على جهاز لوحي: iPad وAndroid (2026)](/ar/power-local-llm/run-ai-on-tablet-ipad-android) — على الجهاز مقابل الاتصال عن بُعد للشاشة الأكبر، مع توصيات خاصة بالأجهزة اللوحية.',
          '[نماذج LLM المحمولة: Phi-4 Mini وGemma وSmolLM](/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — دليل اختيار النماذج للاستدلال المحمول: أي النماذج يناسب الهواتف بذاكرة 4–16 غيغابايت.',
          '[دليل برامج LLM المحلية 2026](/ar/directory) — الدليل الشامل للتطبيقات بما في ذلك تطبيقات سطح المكتب وخلفيات الخادم والواجهات الأمامية لجميع المنصات.',
          '[أسهل تطبيق ذكاء اصطناعي محلي لنظامَي Windows وMac وLinux](/ar/power-local-llm/easiest-local-ai-app-windows-mac-linux) — المكافئ على سطح المكتب: الفلسفة ذاتها لمقارنة التطبيقات من حيث سهولة الاستخدام.',
          '[أفضل النماذج اللغوية المحلية 2026](/ar/local-llms/best-local-llms) — مقالة موثوقية عن النماذج: أي نماذج مفتوحة الأوزان تستخدم على جميع إعدادات الأجهزة.',
          '[أفضل بدائل مفتوحة المصدر لـ ChatGPT Plus](/ar/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI وLibreChat وJan: مقارنة ميزات مع ChatGPT Plus.',
          '[أفضل نموذج Qwen للبرمجة](/ar/prompt-bites/best-qwen-model-for-coding) — Qwen3-Coder على Android عبر Termux + Ollama: الجدوى والإعداد.',
          '[اختيارات سريعة لتطبيقات LLM على Android](/ar/prompt-bites/best-local-llm-apps-android) — تريد فقط معرفة أيّ تطبيق تثبّت؟ مقارنة سريعة.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'أفضل تطبيقات النماذج اللغوية المحلية لنظام ⁨Android⁩: مقارنة ⁨6⁩ تطبيقات خاصة',
      datePublished: '2026-05-08',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/ar/power-local-llm/best-local-llm-apps-android',
      inLanguage: 'ar',
      image: buildOgImageObject(OG_SLUG, 'ar'),
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
        sameAs: [
          '[www.linkedin.com/in/hanskuepper/](https://www.linkedin.com/in/hanskuepper/)',
          '[x.com/HansKuepperAPPs](https://x.com/HansKuepperAPPs)',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
      },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Android용 최고의 로컬 LLM 앱: 6가지 앱 비교',
    seoTitle: 'Android 로컬 LLM 앱 6종 비교: GPU·설치 가이드',
    intro:
      '**PromptQuorum은 이 페이지를 위해 이 앱들을 실행하지 않았습니다. 추천은 각 앱의 스토어 등록 정보, README, 문서에 따릅니다. ⚠️ MLC의 Android 문서에 따르면 MLC Chat은 휴대폰 GPU에서 모델을 실행하지만, Android용 APK는 2024년 9월 26일 이후(2년 넘게) 업데이트가 없어 유지보수가 중단되었을 수 있으므로 사용 전에 확인하십시오. 저희 편집 관점에서 PocketPal AI는 대부분의 사용자에게 균형 잡힌 선택입니다: 모든 GGUF 모델 지원, Hugging Face 모델 다운로드, 세련된 네이티브 인터페이스를 갖추고 있습니다. Ollama via Termux는 고급 사용자를 위한 경로입니다 — 전체 Ollama 생태계(모든 모델, OpenAI 호환 API, 도구 사용)를 스마트폰에서 이용할 수 있으며, 터미널 설정이 필요합니다. Maid는 순수 오픈소스 선택지입니다: F-Droid 배포, Play Store 의존 없음, 파일 관리자에서 직접 GGUF 가져오기. Layla는 초보자 친화적인 앱으로 엄선된 모델 다운로드를 제공합니다. Private AI는 프라이버시를 중시하는 사용자를 위한 앱이며 설정이 간단합니다. Android 사용자는 iPhone보다 실질적인 이점을 가집니다: 사이드로딩, Termux, F-Droid 설치 기능이 iOS에서는 불가능한 도구를 제공합니다.** 이 페이지에 소개된 앱이 모두 무료는 아니며(Laria와 Layla의 전체 버전은 유료입니다), 대부분의 모델은 휴대폰에서 실행되는 오픈 웨이트 모델입니다. 일부 앱은 클라우드 서비스에도 연결할 수 있습니다. 2026년에 6가지 Android 앱이 2026년에 휴대폰에서 대형 언어 모델을 실행하며, 모델을 내려받은 뒤에는 오프라인으로 사용할 수 있습니다: MLC Chat, Maid, Layla, Ollama via Termux, Private AI, PocketPal AI. 각 앱은 GPU 활용 방식, 모델 라이브러리의 폭, Android 통합 수준에서 차이가 있습니다 — 최적의 선택은 GPU 실행(MLC Chat), 최대 모델 유연성(Ollama via Termux), 또는 세련된 네이티브 인터페이스(Layla 또는 PocketPal AI) 중 무엇을 원하느냐에 달려 있습니다. 이 가이드는 각 앱의 자료를 바탕으로 여섯 앱을 비교하며, Snapdragon vs MediaTek vs Tensor G4 칩셋, Android 파편화의 현실, 각 앱의 스토리지·백그라운드 제한 처리 방식을 다룹니다. MemoryAI는 주요 비교 이후에 추가되었습니다. Laria, Mobile LM Server, On Device LLM은 나중에 추가되었습니다. 다른 Android 목록: [오프라인 받아쓰기 앱](/ko/power-local-llm/best-offline-dictation-apps-for-android), [로컬 AI 개인 비서](/ko/power-local-llm/best-local-ai-personal-assistants-for-android), [내 문서와 대화하는 앱](/ko/power-local-llm/best-local-chat-with-documents-apps-for-android). 어떤 앱을 먼저 설치할지 짧게 알고 싶다면 [빠른 추천](/ko/prompt-bites/best-local-llm-apps-android)을 참고하십시오.',
    metaDescription:
      'Android 스마트폰용 로컬 LLM 앱 6개를 각 앱의 스토어 정보와 문서를 바탕으로 비교합니다. PocketPal AI, Maid, Layla, MLC Chat 등.',
    twitterDescription:
      'Android 로컬 AI: 대부분은 PocketPal AI, GGUF는 Maid, 고급 사용자는 Termux의 Ollama, GPU 실행은 MLC Chat(2024년 이후 앱 업데이트 없음).',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Qwen3 1.7B',
      'Qwen3 4B',
      'Llama 3.2 3B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM2 1.7B',
    ],
    current_hardware_mentioned: [
      'Snapdragon 8 Elite (Adreno GPU)',
      'Google Tensor G4',
      'MediaTek Dimensity 9400 APU',
    ],
    audience:
      'API 클라우드, 구독 서비스, 기기 외부 데이터 전송 없이 스마트폰에서 로컬로 AI 모델을 실행하고자 하는 Android 사용자. 처음으로 앱을 설치하는 초보자부터 Termux + Ollama 파이프라인을 구축하는 고급 사용자까지 포괄합니다.',
    readTime: '14분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Android용 로컬 LLM 앱',
    targetKeywords: [
      '안드로이드 로컬 llm 앱 2026',
      '스마트폰 로컬 ai 실행',
      'mlc chat 안드로이드',
      'ollama 안드로이드 termux',
      'pocketpal ai 안드로이드',
      '오프라인 ai 안드로이드 인터넷 없이',
    ],
    leadAnswerBlock:
      '**대부분의 Android 사용자에게는 저희가 PocketPal AI를 추천합니다. 모든 GGUF 모델을 지원하고 인터페이스가 세련되며 Hugging Face에서 모델을 내려받을 수 있습니다. ⚠️ GPU 기반 선택지인 MLC Chat은 2024년 9월 26일 이후(2년 이상) 업데이트가 없어 유지보수가 중단되었을 수 있으니 사용 전에 확인하십시오.**',
    quickAnswerTop: {
      ko: {
        question: '2026년 Android에서 로컬 AI를 실행하기 가장 좋은 앱은 무엇입니까?',
        answer:
          'PocketPal AI는 광범위한 GGUF 지원, 세련된 인터페이스, Hugging Face 다운로드로 대부분의 사용자에게 저희가 추천하는 앱입니다. MLC의 Android 문서에 따르면 MLC Chat은 휴대폰 GPU에서 모델을 실행하지만, Android용 APK는 2024년 9월 26일 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다. Ollama via Termux는 도구 사용과 OpenAI 호환 API를 포함한 완전한 Ollama 생태계를 제공합니다. PromptQuorum은 이 페이지를 위해 이 앱들을 실행하지 않았습니다. 추천은 각 앱의 스토어 등록 정보, README, 문서에 따릅니다.',
        bullets: [
          'MLC Chat — MLC의 Android 문서에 따르면 휴대폰 GPU에서 실행. APK로만 제공, 2024년 9월 26일 이후 앱 업데이트 없음(유지보수가 중단되었을 수 있음).',
          'PocketPal AI — 대부분의 사용자에게 저희가 고른 선택: GGUF 지원, 세련된 인터페이스, Hugging Face 통합.',
          'Ollama via Termux — 고급 사용자용: 완전한 Ollama 생태계, 도구 사용, 기기 내 OpenAI 호환 API.',
          'Maid — 오픈소스 선택: F-Droid 배포, Google Play 의존 없음, 파일 관리자에서 직접 GGUF 가져오기.',
          'Layla — 초보자용: 엄선된 모델 다운로드, 간단한 온보딩, 터미널 불필요.',
          'Private AI — 프라이버시를 중시하는 사용자용: 기기 내 채팅과 간단한 설정.',
          'Android의 이점: Termux, F-Droid, 사이드로딩으로 iOS에서 불가능한 도구 사용 가능 — Ollama via Termux는 iPhone에서 구현 불가.',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '비교 표', anchor: '#comparison-table' },
      { label: '어떤 앱을 선택해야 합니까?', anchor: '#which-app' },
      { label: '칩셋 비교: Snapdragon vs MediaTek vs Tensor', anchor: '#chipsets' },
      { label: 'MLC Chat', anchor: '#mlc-chat' },
      { label: 'Maid', anchor: '#maid' },
      { label: 'Layla', anchor: '#layla' },
      { label: 'Ollama via Termux', anchor: '#ollama-termux' },
      { label: 'Private AI', anchor: '#private-ai' },
      { label: 'PocketPal AI', anchor: '#pocketpal-ai' },
      { label: 'MemoryAI: 편집 가능한 메모리를 갖춘 오프라인 채팅', anchor: '#memoryai' },
      { label: 'Laria: 로컬·클라우드 모델을 함께 쓰는 유료 어시스턴트', anchor: '#laria' },
      { label: 'Mobile LM Server: 휴대폰에서 돌리는 로컬 API 서버', anchor: '#mobile-lm-server' },
      { label: 'On Device LLM: 내장 모델로 쓰는 간단한 오프라인 채팅', anchor: '#on-device-llm' },
      { label: 'Conduit: Open WebUI와 자체 엔드포인트용 클라이언트', anchor: '#conduit' },
      { label: 'Skales: 데스크톱·휴대폰용 에이전트 앱', anchor: '#skales' },
      { label: 'Prefy: Android APK를 제공하는 비공개 베타 에이전트 작업 공간', anchor: '#prefy' },
      { label: 'Zero1LLM: 컴퓨터와 연결되는 로컬 AI', anchor: '#zero1llm' },
      { label: 'Kelivo: 본인의 API 키와 엔드포인트용 채팅 클라이언트', anchor: '#kelivo' },
      { label: 'Synaplan: 호스팅 서비스나 내 서버에 연결하는 휴대폰 클라이언트', anchor: '#synaplan' },
      { label: 'SeekerClaw: 클라우드 모델이나 내 서버를 쓰는 휴대폰 에이전트', anchor: '#seekerclaw' },
      { label: 'Jenny: GitHub APK로 내 모델 서버를 쓸 수 있는 휴대폰 에이전트', anchor: '#jenny' },
      { label: 'NobodyWho Chat: 충돌 데이터는 전송하는 오프라인 채팅 앱', anchor: '#nobodywho-chat' },
      { label: 'Private AI Models(이전 Personal LLM): 무료판에 광고가 있는 오프라인 채팅 앱', anchor: '#private-ai-models' },
      { label: 'Android 파편화: 스토리지, RAM, 백그라운드 제한', anchor: '#android-fragmentation' },
      { label: '사이드로드 및 Termux 경로', anchor: '#sideload-paths' },
      { label: '디렉터리의 모든 Android 앱', anchor: '#all-apps' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-llm-apps-android-2026-static.html',
    gammaDescription: '이 프레젠테이션은 다음을 다룹니다: Android용 로컬 LLM 앱 6종 비교, 칩셋 비교(Snapdragon 8 Elite vs Tensor G4 vs MediaTek Dimensity 9400), 사용 사례별 앱 선택 가이드, Android 백그라운드 제한 해결책, 피해야 할 6가지 흔한 실수. PDF를 Android 로컬 AI 참조 카드로 다운로드하십시오.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**MLC의 Android 문서에 따르면 MLC Chat은 휴대폰 GPU에서 모델을 실행합니다.** 앱 자체는 2024년 9월 26일 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다. 사용 전에 확인하십시오.',
          '**저희 편집 관점에서 PocketPal AI는 대부분의 Android 사용자를 위한 선택입니다.** 전체 GGUF 생태계를 지원하고, 모델 다운로드를 위한 Hugging Face 통합, 세련된 모바일 네이티브 인터페이스를 갖추고 있습니다.',
          '**Ollama via Termux는 Android에서 전체 Ollama 생태계와 OpenAI 호환 로컬 API를 제공합니다.** 여기서 로컬 API를 제공하는 유일한 앱은 아니지만(Mobile LM Server와 On Device LLM도 API를 안내합니다), 전체 Ollama 모델 라이브러리와 도구 사용을 쓸 수 있는 방법입니다.',
          '**Maid는 F-Droid / Google 없는 선택입니다.** Play Store 의존 없음, Google 계정 불필요, 파일 관리자에서 직접 GGUF 가져오기. Google 서비스를 피하는 Android 사용자에게 적합합니다.',
          '**MemoryAI는 문서, 편집 가능한 메모리, 또는 아이가 휴대폰을 쓰는 경우에 맞는 선택입니다.** 무료이며 오프라인으로 동작하고, PIN 잠금 키즈 모드와 GGUF 가져오기를 갖췄습니다. Google Play에는 1.0.94이 게재되어 있습니다.',
          '**Laria는 로컬 모델과 클라우드 엔드포인트를 앱 하나에서 쓰고 싶을 때의 유료 선택지입니다.** 미국 스토어에서 3.99달러(2026년 12월 26일 기준)이며, 개발자 페이지에는 노골적인 예시 콘텐츠가 있습니다.',
          '**Mobile LM Server는 휴대폰에서 OpenAI나 Ollama 방식의 API를 쓰고 싶을 때의 선택지입니다.** 설치는 무료이지만 광고와 인앱 구매가 있고, 개인정보 처리방침과 데이터 보안 카드가 위치에 대해 서로 다르게 말합니다.',
          '**On Device LLM은 내장 모델 7개로 쓰는 간단한 무료 오프라인 채팅입니다.** 버전 1.0, 설치 1,000회 이상이며, 2026년 9월 11일 이후 업데이트가 없고 공개 소스 저장소도 확인되지 않은 앱입니다.',
          '**Android 백그라운드 제한이 가장 큰 사용성 문제입니다.** Android는 대부분의 제조사 ROM(특히 Samsung, OnePlus, Xiaomi)에서 백그라운드 프로세스를 적극적으로 종료한다고 널리 보고되어 있습니다. 활성 추론을 수행하는 앱은 최근 앱 트레이에 고정하거나 배터리 최적화 설정에서 예외로 설정해야 생성 중 중단을 피할 수 있습니다.',
          '**모델 스토리지가 Android의 두 번째 큰 문제입니다.** 각 GGUF 모델은 1–8 GB를 차지합니다. Android의 내부 스토리지 파티션 분할로 인해 모델은 앱의 프라이빗 디렉토리 또는 특별히 설정된 위치에 저장해야 합니다 — 대부분의 앱에서 "다운로드" 폴더는 작동하지 않습니다.',
          '**Android의 이점은 실재합니다: Termux와 사이드로딩으로 iOS에서 구현 불가능한 도구를 사용할 수 있습니다.** Ollama via Termux는 iPhone에서 불가능합니다. F-Droid 앱과 ADB 사이드로딩으로 Google Play에 없는 앱에 접근할 수 있습니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**12 GB Android 기기 추천 모델:** Phi-4 Mini(3.8B, Q4_K_M에서 ~2.5 GB).',
          '**8 GB Android 기기 추천 모델:** Qwen3 1.7B 또는 SmolLM2 1.7B; 매우 제한된 기기에는 Gemma 3 1B.',
          '**3B 모델 최소 RAM:** 기기 RAM 6 GB. 6 GB 미만은 1.7B 모델 사용.',
          '**Play Store vs F-Droid:** Layla, PocketPal AI, Private AI는 Google Play에 있습니다. MLC Chat은 MLC의 Android 문서에서 APK로 내려받습니다. Maid는 Google Play, GitHub, F-Droid에 있습니다. Ollama via Termux는 F-Droid 또는 GitHub의 Termux와 가장 잘 작동합니다.',
          '**어떤 앱을 설치할지만 빠르게 알고 싶으십니까?** [Android LLM 앱 빠른 추천](/ko/prompt-bites/best-local-llm-apps-android)에서 MLC Chat, Pocketpal, Termux + Ollama를 간단히 소개합니다.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '비교 표',
        content:
          '**이 비교는 각 앱의 스토어 등록 정보, README, 문서에 근거합니다. PromptQuorum은 앱을 실행하지 않았고 속도도 측정하지 않았습니다.** MLC의 Android 문서는 MLC Chat이 GPU에서 실행된다고 설명합니다. PocketPal AI의 README에는 CPU, GPU(Android에서는 Qualcomm Adreno의 OpenCL), NPU(Qualcomm Hexagon) 경로가 나와 있습니다.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MLC의 Android 문서에 따르면 MLC Chat은 휴대폰 GPU에서 실행되지만, Android용 APK는 2024년 9월 26일 이후 업데이트가 없습니다.',
          },
          {
            type: 'plain-terms',
            text: '스마트폰 GPU에서 실행하길 원하고 2024년 9월 이후 업데이트가 없는 APK를 직접 설치할 수 있다면 MLC Chat을 선택하십시오. 폭넓은 GGUF 모델 지원과 세련된 인터페이스를 갖춘 범용 앱을 원한다면 PocketPal AI를 선택하십시오. 스마트폰에서 완전한 로컬 AI API를 원하고 터미널이 익숙하다면 Ollama via Termux를 선택하십시오. Google 없이 완전히 오픈소스인 선택을 원한다면 Maid를 선택하십시오. 로컬 AI를 처음 접하고 엄선된 모델 다운로드를 원한다면 Layla를 선택하십시오. 데이터 프라이버시와 최소 권한이 주요 관심사라면 Private AI를 선택하십시오.',
          },
        ],
        columns: ['앱', '설치 출처', '최적 사용 사례'],
        rows: [
          {
            '앱': '[MLC Chat](https://llm.mlc.ai)',
            '설치 출처': 'APK',
            '최적 사용 사례': 'GPU에서 실행하는 채팅(직접 설치하는 APK)',
          },
          {
            '앱': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            '설치 출처': 'Google Play, GitHub, F-Droid',
            '최적 사용 사례': '오픈소스/F-Droid 사용자, 전체 GGUF 접근',
          },
          {
            '앱': '[Layla](https://www.layla-network.ai)',
            '설치 출처': 'Google Play',
            '최적 사용 사례': '초보자, 엄선된 모델 다운로드',
          },
          {
            '앱': '[Ollama via Termux](https://ollama.com)',
            '설치 출처': 'Termux(F-Droid, GitHub)',
            '최적 사용 사례': '고급 사용자, API 접근, 도구 사용',
          },
          {
            '앱': '[Private AI](https://play.google.com/store/apps/details?id=us.valkon.privateai)',
            '설치 출처': 'Google Play',
            '최적 사용 사례': '프라이버시 우선 사용자',
          },
          {
            '앱': '[PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)',
            '설치 출처': 'Google Play',
            '최적 사용 사례': '대부분의 사용자 — 세련된 인터페이스 + 전체 GGUF 생태계',
          },
          {
            '앱': '[MemoryAI](/ko/power-local-llm/memoryai-review)',
            '설치 출처': 'Google Play',
            '최적 사용 사례': '문서, 편집 가능한 메모리, 키즈 모드',
          },
          {
            '앱': '[Laria](/ko/power-local-llm/laria-review)',
            '설치 출처': 'Google Play',
            '최적 사용 사례': '로컬 모델과 클라우드 엔드포인트(유료 앱)',
          },
          {
            '앱': '[Mobile LM Server](/ko/power-local-llm/chaterminal-review)',
            '설치 출처': 'Google Play',
            '최적 사용 사례': '휴대폰의 로컬 API 서버(광고, 인앱 구매 포함)',
          },
          {
            '앱': '[On Device LLM](/ko/power-local-llm/on-device-llm-review)',
            '설치 출처': 'Google Play',
            '최적 사용 사례': '간단한 오프라인 채팅(2026년 9월 11일 이후 업데이트 없음)',
          },
        ],
      },
      whichApp: {
        id: 'which-app',
        title: '어떤 앱을 선택해야 합니까?',
        content:
          '**올바른 앱은 기기의 칩셋과 단순함 대비 커스터마이징을 얼마나 중시하느냐에 따라 다릅니다.** Android 사용자들은 세련된 네이티브 경험(PocketPal AI, Layla)을 원하는 사람과 최대 제어(Ollama via Termux, Maid)를 원하는 사람으로 명확히 나뉩니다. iPhone과 달리 Android는 둘 다 가능합니다. 다양한 기기에서 모델 크기와 RAM 요구사항이 어떻게 연관되는지 더 잘 이해하려면 [VRAM 요구사항 가이드 →](/ko/local-llms/how-much-vram-local-llm)를 참조하십시오.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: '스마트폰 GPU에서 실행하길 원하고 2024년 9월 이후 업데이트가 없는 APK를 직접 설치할 수 있다면 MLC Chat을 선택하십시오. 폭넓은 GGUF 모델 지원과 세련된 인터페이스를 갖춘 범용 앱을 원한다면 PocketPal AI를 선택하십시오. 스마트폰에서 완전한 로컬 AI API를 원하고 터미널이 익숙하다면 Ollama via Termux를 선택하십시오. Google 없이 완전히 오픈소스인 선택을 원한다면 Maid를 선택하십시오. 로컬 AI를 처음 접하고 엄선된 모델 다운로드를 원한다면 Layla를 선택하십시오. 데이터 프라이버시와 최소 권한이 주요 관심사라면 Private AI를 선택하십시오.',
          },
        ],
        items: [
          '**Snapdragon 스마트폰:** MLC의 Android 문서에 따르면 데모 APK는 Samsung S23(Snapdragon 8 Gen 2)용으로 빌드되었습니다. 2024년 9월 이후 업데이트가 없는 APK를 직접 설치할 수 있는 경우에만 MLC Chat으로 시작하고, 그렇지 않으면 PocketPal AI로 시작하십시오. MLC Chat 라이브러리에 없는 모델이 필요하다면 PocketPal AI를 두 번째 앱으로 추가하십시오 — 전체 GGUF 생태계를 커버합니다.',
          '**모든 Android, 커스터마이징 우선:** Ollama via Termux + 로컬 Ollama 서버에 연결하는 채팅 프론트엔드가 유능한 설정입니다. 약 30분의 터미널 작업이 필요하지만 OpenAI 호환 API 접근, 도구 사용, 전체 Ollama 모델 라이브러리를 제공합니다.',
          '**Google 없는 스마트폰/프라이버시:** F-Droid의 Maid. Play Services 의존 없음.',
          '**문서, 편집 가능한 메모리, 또는 아이가 휴대폰을 쓰는 경우:** MemoryAI. 무료이며 오프라인으로 동작하고 PIN 잠금 키즈 모드를 갖췄습니다. 스토어에는 RAM 4GB 이상으로 표기되어 있습니다.',
          '**로컬 모델과 클라우드 엔드포인트를 유료 앱 하나에서:** Laria. 먼저 콘텐츠와 연령 등급 안내를 읽어 보세요.',
          '**휴대폰의 OpenAI·Ollama 방식 로컬 API:** Mobile LM Server. 광고와 인앱 구매가 있습니다.',
          '**내장 모델로 쓰는 간단한 무료 오프라인 채팅:** On Device LLM. 버전 1.0 앱으로, 2026년 9월 11일 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다.',
          '**RAM 8 GB 스마트폰:** PocketPal AI 또는 Maid에서 Qwen3 1.7B 또는 SmolLM2 1.7B를 사용하십시오.',
          '**Samsung Galaxy(모든 모델):** Samsung의 적극적인 백그라운드 프로세스 종료를 주의하십시오. AI 앱을 최근 앱 트레이에 고정하고 기기 케어 → 배터리 → 절전 모드 앱에서 예외로 추가하여 추론 중 중단을 피하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Snapdragon 스마트폰을 가지고 있고 주로 오프라인 채팅을 원한다면 MLC Chat과 PocketPal AI(MLC Chat 라이브러리에 없는 모델을 사용한 더 긴 작업) 모두 실행하십시오. 두 앱은 서로 별개의 앱이므로 둘 다 설치할 수 있습니다.',
          },
        ],
      },
      chipsets: {
        id: 'chipsets',
        title: '칩셋 비교: Snapdragon vs MediaTek vs Tensor',
        content:
          '**스마트폰의 칩셋에 따라 앱이 쓸 수 있는 GPU와 NPU 경로가 정해집니다.** Snapdragon, MediaTek Dimensity, Google Tensor는 GPU와 AI 엔진용 소프트웨어가 서로 다르므로, 앱의 README나 스토어 정보에 이름이 나온 칩을 확인하십시오. PromptQuorum은 이 페이지를 위해 칩셋을 측정하지 않았습니다.',
snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MLC의 Android 문서에 따르면 데모 APK는 Samsung S23(Snapdragon 8 Gen 2)용으로 빌드되었으며, 모바일 GPU를 갖춘 실제 스마트폰이 필요합니다.',
          },
        ],
        columns: ['칩셋', '탑재 기기'],
        rows: [
          {
            '칩셋': 'Snapdragon 8 Elite',
            '탑재 기기': 'Galaxy S25 시리즈, OnePlus 13, Xiaomi 15 Pro',
          },
          {
            '칩셋': 'Google Tensor G4',
            '탑재 기기': 'Pixel 9 시리즈',
          },
          {
            '칩셋': 'MediaTek Dimensity 9400',
            '탑재 기기': 'Oppo Find X8 Pro, Vivo X200 Pro',
          },
          {
            '칩셋': 'Snapdragon 8 Gen 3',
            '탑재 기기': 'Galaxy S24 Ultra, OnePlus 12',
          },
        ],
      },
      mlcChat: {
        id: 'mlc-chat',
        title: 'MLC Chat',
        content:
          '**⚠️ 경고: MLC Chat 앱은 2024년 9월 26일 이후(2년 이상 전) 업데이트가 없어 유지보수가 중단되었을 수 있습니다. 의존하기 전에 확인하십시오. MLC 문서에서는 Google Play가 아니라 APK로만 제공됩니다.** **MLC Chat(Machine Learning Compilation Chat)은 MLC LLM 프로젝트의 Android 앱입니다.** MLC AI 팀이 개발했으며, MLC LLM 프레임워크를 사용하여 모델을 컴파일해 휴대폰 GPU에서 실행합니다. Android 문서에는 NPU 사용에 대한 설명이 없습니다.',
        items: [
          '**모델 라이브러리:** 엄선됨 — MLC Chat은 모바일 최적화 사전 컴파일 모델 세트를 포함합니다. 커스텀 모델 가져오기는 가능하지만 MLC 컴파일 도구 체인이 필요합니다 — 원클릭 프로세스가 아닙니다.',
          '**GPU 활용:** MLC의 Android 문서에 따르면 모바일 GPU에서 실행됩니다. 문서화된 NPU 경로는 없습니다.',
          '**설치 경로:** Google Play가 아닌 MLC의 Android 문서([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html))에서 받는 APK. 데모 APK는 2024년 9월 버전이며, 문서에 따르면 Snapdragon 8 Gen 2를 탑재한 Samsung S23용으로 빌드되었습니다. 소스 코드: [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm). MLC의 [바이너리 릴리스 저장소](https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024)에 있는 최신 Android APK는 2024년 9월 26일에 공개되었습니다. 소스 코드 저장소는 계속 커밋이 올라오고 있지만(가장 최근은 2026년 12월 12일) 더 새로운 Android APK는 공개되지 않았습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'MLC Chat의 모델은 MLC 고유 형식으로 변환되어 앱에 포함됩니다. 라이브러리에 없는 모델(예: 파인튜닝된 Mistral Small 또는 도메인별 모델)의 경우 MLC의 Android 문서가 모델을 변환해 자체 앱을 빌드하는 방법을 설명하며, PocketPal AI와 Maid는 GGUF 파일을 직접 불러옵니다.',
          },
        ],
      },
      maid: {
        id: 'maid',
        title: 'Maid',
        content:
          '**Maid는 완전한 오픈소스 Android 로컬 LLM 앱입니다 — React Native로 빌드되었으며, llama.cpp를 추론 백엔드로 사용하고, GitHub 또는 F-Droid에서 Google Play 없이 설치할 수 있습니다.** 파일 관리자에서 GGUF를 직접 가져올 수 있습니다.',
        items: [
          '**모델 라이브러리:** README에 따르면 모든 GGUF 모델 파일을 로컬 스토리지에서 불러올 수 있습니다.',
          '**인터페이스 품질:** 시스템 프롬프트 편집기, 온도 조절, 기본 채팅 기록 관리 있음.',
          '**오프라인 신뢰성:** 제조사 ROM(Samsung, OnePlus)의 백그라운드 제한은 여전히 적용됩니다.',
          '**스토리지:** README에 따르면 로컬 스토리지에서 GGUF 파일을 불러옵니다.',
          '**설치 경로:** Google Play(스토어 정보 업데이트일 2026년 9월 2일), GitHub 릴리스(버전 3.0.0, 2026년 3월 10일), F-Droid(여전히 2025년 4월의 이전 버전 2.0.4가 올라와 있습니다). 소스 코드: [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid). 마지막 커밋은 2026년 10월 29일입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'GrapheneOS나 Google 없는 Android 버전을 사용한다면 Maid는 Google Play Services에 의존하지 않습니다. GitHub 릴리스 페이지에서 최신 APK를 다운로드하여 ADB로 사이드로드하거나 F-Droid 클라이언트를 사용하십시오(F-Droid에는 아직 이전 버전 2.0.4가 올라와 있습니다).',
          },
        ],
      },
      layla: {
        id: 'layla',
        title: 'Layla',
        content:
          '**Layla는 초보자 친화적인 Android 로컬 LLM 앱입니다. 설정할 때 용도(Basic, Assistant, Friend, Roleplay, Image generation, Cloud, Expert)를 고르면 Layla가 그에 맞게 설정된다고 다운로드 페이지에 안내되어 있습니다.**',
        items: [
          '**모델 라이브러리:** Layla는 설정 중에 모델을 제안합니다. 웹사이트는 직접 가진 GGUF 파일을 불러오는 것과 GGUF, LiteRT-LM, ExecuTorch 모델을 양자화와 샘플러를 제어하며 실행하는 것을 설명합니다.',
          '**스토리지:** Layla가 모델 스토리지를 내부적으로 관리합니다.',
          '**설치 경로:** Google Play 스토어에서 1회 구매(구독 아님). 개발사의 [다운로드 페이지](https://www.layla-network.ai/download)에서는 기능이 제한된 무료 직접 APK도 제공합니다.',
        ],
      },
      ollamaTermux: {
        id: 'ollama-termux',
        title: 'Ollama via Termux',
        content:
          '**Ollama via Termux는 Android에서 완전한 OpenAI 호환 로컬 API를 쓰는 방법 중 하나로, 도구 사용과 함수 호출, 로컬에서 실행 중인 모델에 다른 앱을 연결하는 기능을 지원합니다.** 설정에는 20–30분이 걸리고 터미널에 익숙해야 하지만, Mac과 Linux에서 쓰는 것과 같은 Ollama 생태계를 스마트폰에서 이용할 수 있습니다. Mobile LM Server와 On Device LLM 등 여기에 소개한 다른 앱도 더 간단한 설정으로 로컬 API를 제공합니다.',
        numberedItems: [
          'Termux는 Google Play 대신 F-Droid 또는 GitHub에서 설치하십시오. Termux는 Google Play 빌드를 실험적이라고 설명하며, F-Droid 빌드에 비해 기능이 빠져 있고 버그가 있다고 밝힙니다.',
          'Termux에서: `pkg update && pkg install curl`',
          'Ollama 설치: `pkg install ollama` — Termux 저장소의 Ollama 패키지를 설치합니다.',
          '모델 다운로드: `ollama pull qwen3:1.7b` 또는 `ollama pull phi4-mini`.',
          '서버 시작: `ollama serve`(Termux 세션에서 실행 유지 또는 백그라운드 위젯 사용).',
          'Termux를 통해 상호작용: `ollama run phi4-mini` — 또는 `http://localhost:11434`에서 OpenAI 호환 엔드포인트를 지원하는 모든 앱 연결.',
        ],
        items: [
          '**모델 라이브러리:** `ollama pull [모델명]`을 통해 전체 Ollama 모델 라이브러리를 사용할 수 있습니다.',
          '**GPU 활용:** Termux의 `ollama` 패키지는 Vulkan 백엔드로 빌드됩니다([빌드 스크립트](https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh)). 스마트폰 GPU가 실제로 쓰이는지는 칩과 드라이버에 따라 다르므로 PromptQuorum은 이를 검증하지 않았습니다.',
          '**도구 사용 및 함수 호출:** 지원됨 — Ollama API를 통해, Ollama 문서에 따릅니다. 도구 사용 가능 프론트엔드를 localhost:11434에 연결하십시오.',
          '**백그라운드 신뢰성:** 배터리 최적화 화이트리스트 없이는 Samsung과 OnePlus에서 문제 있음. Termux:Widget 단축키를 `ollama serve`용으로 만들고 최근 앱 트레이에 Termux를 고정하십시오. Samsung One UI는 Termux에 대해 "절전 모드 앱"을 명시적으로 비활성화해야 합니다.',
          '**설치 경로:** F-Droid에서 Termux, 그 후 `pkg install ollama`.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '스마트폰의 Ollama via Termux는 전용 GPU가 있는 데스크톱의 Ollama보다 아마 느릴 것입니다. 스마트폰은 메모리와 연산 능력이 훨씬 적기 때문입니다. 성능이 아닌 편의성(오프라인 주머니 API, 데스크톱에서 떨어진 곳에서의 빠른 쿼리)을 위해 사용하십시오. 모바일에서 대형 모델 품질을 원한다면 Chrome의 Open WebUI를 통해 Ollama를 실행하는 홈 머신에 원격으로 연결하는 것이 더 나은 선택입니다.',
          },
          {
            type: 'tip',
            text: 'Termux:Widget 플러그인을 설치하고 `ollama serve`를 실행하는 원터치 단축키를 만드십시오. 이렇게 하면 Termux를 열지 않고도 Android 홈 화면 위젯에서 Ollama 서버를 시작할 수 있습니다. 서비스가 시작되면 `localhost:11434`를 사용하도록 설정된 모든 앱이 자동으로 연결됩니다.',
          },
        ],
      },
      privateAI: {
        id: 'private-ai',
        title: 'Private AI',
        content:
          '**Private AI는 기기 내 추론과 간단한 설정을 원하는, 프라이버시를 중시하는 사용자를 위한 Android 로컬 LLM 앱입니다.** 네트워크 동작에 대한 독립 감사는 여기서 인용하지 않으므로, 민감한 텍스트를 맡기기 전에 Google Play의 데이터 보안 항목과 권한 목록을 확인하십시오.',
        items: [
          '**모델 라이브러리:** 엄선된 모델 세트.',
          '**오프라인 사용:** 모델을 내려받은 뒤 오프라인으로 쓰도록 만들어졌습니다. 본인 휴대폰의 비행기 모드에서 확인하십시오.',
          '**권한:** 설치 전에 Google Play의 권한 목록을 확인하십시오. 업데이트에 따라 바뀔 수 있습니다.',
          '**설치 경로:** Google Play Store.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '법률 초안, 의료 메모, 기밀 업무 내용 같은 민감한 전문 텍스트를 다룬다면 먼저 Private AI의 데이터 보안 항목과 권한 목록을 확인하고 조직의 규정을 따르십시오. 일반적인 생산성 용도에는 저희 편집 관점에서 PocketPal AI가 더 적합합니다.',
          },
        ],
      },
      pocketPalAI: {
        id: 'pocketpal-ai',
        title: 'PocketPal AI',
        content:
          '**저희 편집 관점에서 PocketPal AI는 2026년 대부분의 Android 사용자를 위한 선택입니다.** 전체 GGUF 모델 생태계(Hugging Face의 모든 모델), GPU 가속, 세련된 모바일 네이티브 인터페이스를 결합합니다.',
        items: [
          '**모델 라이브러리:** 전체 GGUF 생태계 — 앱 내에서 직접 Hugging Face에서 탐색 및 다운로드, 또는 로컬 GGUF 파일 가져오기. Maid와 동일한 폭을 커버하되 엄선된 검색 인터페이스 추가.',
          '**GPU와 NPU 활용:** README에는 CPU, GPU(Android에서는 Qualcomm Adreno의 OpenCL), NPU(Qualcomm Hexagon) 경로가 폴백과 함께 나와 있습니다. 어떤 경로가 쓰이는지는 스마트폰과 모델에 따라 다릅니다.',
          '**인터페이스 품질:** 제스처 탐색, 대화 관리, 시스템 프롬프트 편집기, 모델 벤치마킹, 모델별 설정 패널. React Native + llama.rn으로 빌드됨.',
          '**스토리지:** README에 따르면 모델은 앱 안에서 내려받거나 로컬 스토리지에서 추가합니다.',
          '**설치 경로:** Google Play Store. 소스 코드: [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'PocketPal AI의 앱 내 모델 벤치마킹 도구(짧은 프롬프트 실행 후 tok/s 측정)는 특정 스마트폰에서 모델 크기를 비교하는 데 유용합니다. Phi-4 Mini, Qwen3 1.7B, Qwen3 4B에서 실행하여 일상 사용에 모델을 선택하기 전에 기기의 실용적인 속도 상한선을 찾으십시오.',
          },
        ],
      },
      memoryAI: {
        id: 'memoryai',
        title: 'MemoryAI: 편집 가능한 메모리를 갖춘 오프라인 채팅',
        content:
          '**MemoryAI는 Android용 무료 오프라인 채팅 앱으로, 문서 질의응답, 기기 안에서 편집할 수 있는 메모리, PIN으로 잠그는 키즈 모드를 갖추고 있습니다.**',
        items: [
          '**모델 라이브러리:** 모델은 앱 안에서 내려받으며(각 0.3–4GB), Hugging Face에서 직접 만든 GGUF 파일을 가져올 수 있습니다. 추론 엔진은 llama.cpp와 Google의 LiteRT 두 가지를 씁니다.',
          '**기능:** 문서 질의응답, 열어서 편집·삭제할 수 있는 에이전트 메모리, 핸즈프리 음성(개발자 설명서에 따르면 Android 받아쓰기는 온라인으로 동작할 수 있음)과 읽어주기, 비전 모델을 이용한 이미지 이해, 부모 PIN으로 잠그는 키즈 모드.',
          '**요구 사항과 가격:** Android 9 이상, RAM 4GB 이상. 무료이며 광고, 구독, 인앱 구매가 없습니다.',
          '**개인정보와 라이선스:** 개발자에 따르면 모델을 내려받은 뒤에는 채팅, 문서, 메모리가 기기에 남습니다. 앱은 사용 이벤트와 충돌 보고서를 전송하며(개발자에 따르면 채팅 내용은 포함되지 않음).',
          '**설치 경로:** Google Play 스토어(다운로드 5,000회 이상). 2026년 3월 30일에 처음 출시된 비교적 새로운 앱입니다. Google Play에는 1.0.94(2026년 12월 24일 업데이트)가 게재되어 있습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 스토어 정보, 개인정보 처리방침, 그리고 저희 글을 검토한 개발자의 설명에 근거합니다. PromptQuorum은 휴대폰에서 MemoryAI를 테스트하지 않았습니다. 자세한 내용은 [MemoryAI 리뷰](/ko/power-local-llm/memoryai-review)를 참고하세요.',
          },
        ],
      },
      laria: {
        id: 'laria',
        title: 'Laria: 로컬·클라우드 모델을 함께 쓰는 유료 어시스턴트',
        content:
          '**Laria는 내려받는 로컬 모델과 선택형 클라우드 엔드포인트를 함께 쓰는 유료 Android 어시스턴트입니다.**',
        items: [
          '**모델과 엔드포인트:** 로컬 모델을 내려받아 사용하며(개발자에 따르면 Gemma, Granite, Qwen, Phi, SmolLM, Mistral 등이며 LiteRT, ONNX, GGUF 빌드), OpenAI, Anthropic, Gemini, OpenRouter, Ollama, LM Studio 같은 클라우드·서버 엔드포인트에도 연결할 수 있어 모든 것이 휴대폰에 남는 것은 아닙니다.',
          '**기능:** 이미지 입력과 음성을 지원하는 채팅. 개발자 페이지의 모델 점수는 저희가 아니라 개발자 자신의 벤치마크 결과입니다.',
          '**가격과 업데이트:** 유료 설치(2026년 12월 26일 미국 Play 스토어 기준 3.99달러, 한국에서의 가격은 다를 수 있습니다. 다른 나라는 현지 가격). 마지막 업데이트는 2026년 12월 24일, 다운로드 1,000회 이상. 버전 번호는 공개되어 있지 않습니다.',
          '**개인정보와 콘텐츠:** 개발자의 개인정보 고지는 로컬 모델 사용 시 아무것도 수집하지 않는다고 하지만, Play의 데이터 보안 카드에는 위치가 공유될 수 있다고도 적혀 있습니다. 개발자의 모델 페이지 예시 답변에는 컴패니언 스타일의 성적으로 노골적인 문장이 포함되어 있으며, Play 등급은 Teen입니다.',
          '**설치 경로:** Google Play 스토어.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 게재 정보와 개발자의 페이지에 근거합니다. PromptQuorum은 휴대폰에서 Laria를 테스트하지 않았습니다. 자세한 내용은 [Laria 리뷰](/ko/power-local-llm/laria-review)를 참고하세요.',
          },
        ],
      },
      mobileLMServer: {
        id: 'mobile-lm-server',
        title: 'Mobile LM Server: 휴대폰에서 돌리는 로컬 API 서버',
        content:
          '**Mobile LM Server(Play 표기 「Mobile LM Server: LM Studio AI」)는 휴대폰에서 모델을 실행하고 OpenAI·Ollama 호환 API 서버를 제공합니다.**',
        items: [
          '**엔진과 API:** 게재 정보에 따르면 LiteRT-LM과 llama.cpp(GGUF) 엔진, OpenAI·Ollama 호환 API 서버, 클라우드로의 선택형 하이브리드 라우팅을 갖췄습니다.',
          '**비용과 광고:** 설치는 무료이지만 Play에 「광고 포함」과 「인앱 구매」가 표시되어 있으며, 구매로 무엇이 열리는지는 문서화되어 있지 않습니다.',
          '**업데이트와 이용 현황:** 버전 1.2.2, 2026년 12월 25일 업데이트, Android 8.0 이상, 다운로드 1,000회 이상, 평점 3.5(54건).',
          '**개인정보와 라이선스:** 개인정보 처리방침은 프롬프트와 답변을 업로드하지 않는다고 하면서도 실행·모델 이벤트, 충돌 로그, 광고 게재를 위한 대략적인 위치를 명시합니다. 데이터 보안 카드는 「수집된 데이터 없음」이라고 하면서 위치가 공유될 수 있다고도 적습니다. 개발자 페이지에는 소스 코드 저장소 링크도 라이선스 표기도 없습니다. 「Chaterminal」은 개발자 이름일 뿐 같은 이름의 GitHub 터미널 도구와는 무관합니다.',
          '**설치 경로:** Google Play 스토어.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 게재 정보와 개발자의 개인정보 처리방침에 근거합니다. PromptQuorum은 휴대폰에서 Mobile LM Server를 테스트하지 않았습니다. 자세한 내용은 [Mobile LM Server 리뷰](/ko/power-local-llm/chaterminal-review)를 참고하세요.',
          },
        ],
      },
      onDeviceLLM: {
        id: 'on-device-llm',
        title: 'On Device LLM: 내장 모델로 쓰는 간단한 오프라인 채팅',
        content:
          '**On Device LLM(Play 표기 「Local LLM」, 개발사 Feather AI)은 내장 모델 7개와 선택형 로컬 API를 갖춘 무료 Android 채팅 앱입니다.**',
        items: [
          '**모델:** 내장 모델 7개와 붙여 넣을 수 있는 GGUF 링크를 지원하며, 다운로드는 기본적으로 Hugging Face에서 받습니다. 추론 엔진은 명시되어 있지 않습니다.',
          '**로컬 API:** 포트 11434의 선택형 OpenAI 호환 API로, 기본값은 꺼짐이며 인증이 없습니다.',
          '**가격과 업데이트:** 설치는 무료이며 설명에 따르면 광고가 없습니다. 버전 1.0, 2026년 9월 11일 업데이트(2026년 12월 26일 기준 106일 전이라 유지보수가 중단되었을 수 있음), Android 7.0 이상(64비트), 설치 1,000회 이상.',
          '**개인정보와 라이선스:** Play 데이터 보안 카드는 「수집된 데이터 없음」이라고 하지만, 개인정보 처리방침은 Firebase Analytics가 익명 이벤트를 기록한다고 하며 연락처 주소는 자리 표시자(SUPPORT@EXAMPLE.COM)입니다. 공개 소스 저장소는 확인되지 않았습니다.',
          '**설치 경로:** Google Play 스토어.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 게재 정보와 개발자의 페이지에 근거합니다. PromptQuorum은 휴대폰에서 On Device LLM을 테스트하지 않았습니다. 자세한 내용은 [On Device LLM 리뷰](/ko/power-local-llm/on-device-llm-review)를 참고하세요.',
          },
        ],
      },
      conduit: {
        id: 'conduit',
        title: 'Conduit: Open WebUI와 자체 엔드포인트용 클라이언트',
        content:
          '**Conduit은 직접 운영하는 Open WebUI 서버용 Android·iPhone 클라이언트로, OpenAI 호환 엔드포인트, Ollama, OpenRouter, Hermes 에이전트에도 직접 연결합니다.**',
        items: [
          '**백엔드:** Open WebUI, LibreChat(베타), OpenAI 호환 엔드포인트 직접 연결, Ollama, OpenRouter, Hermes 에이전트. 휴대폰 자체에서 실행되는 것은 iPhone의 Apple 기기 내 모델(iOS 26)뿐입니다.',
          '**기능:** 스트리밍 채팅, 파일·이미지 첨부, 음성 입력과 음성 통화 모드, 홈 화면 위젯, 공유 시트.',
          '**요구 사항과 가격:** 웹사이트에 따르면 Android 7.0 이상. Google Play에는 설치 버튼이 있고 가격 표시는 없으며, GitHub 릴리스에 무료 APK가 첨부되어 있습니다.',
          '**개인정보와 라이선스:** 개인정보 처리방침은 개발자의 백엔드가 콘텐츠를 받지 않으며 선택형 푸시 릴레이는 암호화된 알림만 전달한다고 밝힙니다. 소스 코드는 GPL-3.0입니다.',
          '**설치 경로:** Google Play 또는 GitHub 릴리스의 APK. 버전 4.3.5는 2026년 12월 21일에 출시되었고, Play 등록 정보에는 다운로드 5만 회 이상이 표시됩니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 등록 정보, 개발자 웹사이트, 개인정보 처리방침, GitHub 저장소에서 가져온 것이며, PromptQuorum은 휴대폰에서 Conduit을 테스트하지 않았습니다. 자세한 내용: [Conduit 리뷰](/ko/power-local-llm/conduit-review).',
          },
        ],
      },
      skales: {
        id: 'skales',
        title: 'Skales: 데스크톱·휴대폰용 에이전트 앱',
        content:
          '**Skales는 Windows, Mac, Linux, Android, iPhone용 독점 AI 에이전트 앱이며, 모바일 앱은 Google Play에서 받을 수 있습니다.**',
        items: [
          '**기능:** 개발사 설명에 따르면 사용자가 고른 모델로 도구와 메모리를 활용해 여러 단계의 작업을 계획하고 실행하는 에이전트입니다. 휴대폰 앱은 단독으로 동작하거나 QR 코드로 종단간 암호화 릴레이를 거쳐 데스크톱과 연결되며, 모바일 페이지는 기기에서 모델도 실행할 수 있다고 설명합니다. 이 내용은 확인하지 않았습니다.',
          '**모델:** Skales 앱 전체 기준으로 개발사는 무료 체험 모델, 자신의 제공업체 키, Skales Local, Ollama, LM Studio를 언급합니다. 휴대폰 앱이 이 중 무엇을 지원하는지는 확인하지 않았습니다.',
          '**요구 사항과 가격:** 개발사에 따르면 Android 10 이상. Skales는 개인 사용, 교육, 2인 이하 사업체에는 무료입니다. Google Play 등록 정보(2026년 12월 26일 확인)에는 모바일 앱이 무료로 설치할 수 있고 다운로드 1,000회 이상으로 표시됩니다.',
          '**개인정보와 라이선스:** 개인정보 처리 안내는 Skales를 클라우드 서비스가 아닌 설치형 프로그램으로 설명하며, Android와 iOS에서는 API 키를 운영체제의 보안 저장소에 보관한다고 밝힙니다. 라이선스는 독점이고 소스 코드는 공개되지 않아 이 설명들을 독립적으로 검증할 수 없습니다.',
          '**설치 경로:** Google Play. 모바일 앱은 2026년 11월 24일에 Google Play에서 마지막으로 업데이트되었습니다(모바일 버전 2.9.70). 데스크톱 버전 12.9.70은 2026년 11월 24일에 출시되었습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 개발자 웹사이트, 개인정보 처리 안내, 라이선스, GitHub 저장소에서 가져온 것이며, PromptQuorum은 휴대폰에서 Skales를 테스트하지 않았습니다. 자세한 내용: [Skales 리뷰](/ko/power-local-llm/skales-review).',
          },
        ],
      },
      prefy: {
        id: 'prefy',
        title: 'Prefy: Android APK를 제공하는 비공개 베타 에이전트 작업 공간',
        content:
          '**Prefy는 Mac·Windows·Linux 앱과 함께 Android 버전을 서명된 APK 또는 Chrome 웹 앱으로 제공하는 멀티 모델 에이전트 작업 공간입니다.**',
        items: [
          '**기능:** 개발사는 에이전트들이 편집 가능한 하나의 메모리, 40개 이상의 커넥터, 전송·예약·결제 전 승인 단계를 공유하며 데스크톱 앱 및 Telegram 봇과 동기화된다고 설명합니다. 이 중 어느 것도 확인하지 않았습니다.',
          '**모델:** 휴대폰 앱은 작업 공간의 클라이언트입니다. 개발사는 제공업체로 Claude, Codex, Gemini, Grok, Cursor(Grok Build로 개칭), 로컬 Ollama를 꼽고 Ollama는 데스크톱과 Linux 구성에서 설명하므로, 휴대폰 자체에서 모델을 실행하는 방법은 문서화되어 있지 않습니다.',
          '**요구 사항과 가격:** 개발사에 따르면 Android 11 이상(패키지 com.prefy.app). Prefy는 시작 메시지 100개가 포함된 비공개 베타이며, 공개 가격은 베타 종료 후 발표됩니다.',
          '**개인정보와 라이선스:** 개인정보 처리방침은 에스토니아의 Dear Innovations OÜ를 명시하고 프롬프트가 선택한 AI 제공업체로 전달된다고 밝힙니다. 앱의 공개 소스 코드는 찾지 못했습니다(GitHub의 MIT 저장소에는 참고 문서가 있습니다). 로컬 모델용 프롬프트가 Prefy 서버를 거치는지는 명시되어 있지 않습니다.',
          '**설치 경로:** [prefy.com/download/android](https://prefy.com/download/android)의 서명된 APK 또는 [cloud.prefy.com](https://cloud.prefy.com)의 웹 앱. 다운로드 페이지에는 Google Play 등록 정보 링크가 없습니다. 변경 내역의 최신 항목은 2026년 12월 13일자입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 개발사의 웹사이트, 개인정보 처리방침, 변경 내역에서 가져왔으며, PromptQuorum은 휴대폰에서 Prefy를 테스트하지 않았습니다. 자세한 내용: [Prefy 리뷰](/ko/power-local-llm/prefy-review).',
          },
        ],
      },
      zero1llm: {
        id: 'zero1llm',
        title: 'Zero1LLM: 컴퓨터와 연결되는 로컬 AI',
        content: '**Zero1LLM은 독점 로컬 AI 앱으로, Windows·Mac·Linux 앱과 함께 Android 버전이 Google Play에 있습니다.**',
        items: [
          '**기능:** Play 등록 정보에 따르면 지원 모델을 휴대폰에서 실행하거나 Mac·PC의 Zero1LLM에 연결하거나 클라우드 제공업체를 사용하며, 출처 있는 웹 검색과 파일 첨부를 지원합니다.',
          '**가격:** 제작사는 모바일 앱이 포함된 무료 플랜을 안내하며 유료 플랜은 월 15달러부터입니다.',
          '**개인정보:** 처리방침에 따르면 로컬 채팅은 내 기기에 남고, 휴대폰과 컴퓨터 사이에 중계되는 메시지는 제작사 서버를 거쳐 전달 후 늦어도 3시간 안에 삭제됩니다.',
          '**설치 경로:** Google Play. 등록 정보에 2026년 12월 23일 업데이트가 표시됩니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 Play 등록 정보와 제작사 웹사이트, 개인정보 처리방침에 근거합니다. PromptQuorum은 휴대폰에서 Zero1LLM을 테스트하지 않았습니다. 자세한 내용: [Zero1LLM 리뷰](/ko/power-local-llm/zero1llm-review).',
          },
        ],
      },
      kelivo: {
        id: 'kelivo',
        title: 'Kelivo: 본인의 API 키와 엔드포인트용 채팅 클라이언트',
        content:
          '**Kelivo는 휴대폰에서 모델을 실행하는 대신 본인의 API 키와 OpenAI 호환 엔드포인트에 연결하는 Android·iPhone·데스크톱용 채팅 클라이언트입니다.**',
        items: [
          '**백엔드:** 본인의 API 키, ChatGPT·Grok·Kimi Code 계정 로그인, 자체 호스팅 모델을 포함한 모든 OpenAI 호환 엔드포인트. Kelivo 자체는 모델을 실행하지 않습니다.',
          '**기능:** 웹 검색, MCP 서버, 스킬, 장기 메모리, 이미지·문서 입력, 음성 입출력을 지원하는 채팅과, 모델이 휴대폰의 Linux 샌드박스에서 파일을 편집할 수 있는 워크스페이스.',
          '**요구 사항과 가격:** README에 따르면 Android 7.0 이상. 무료이며 APK는 GitHub 릴리스에서 받습니다. PromptQuorum은 2026년 12월 26일 기준으로 Google Play 등록 정보를 찾지 못했습니다.',
          '**개인정보와 라이선스:** 개인정보 처리방침은 개발자가 개인 데이터를 수집하지 않고 분석 SDK도 쓰지 않는다고 밝히며, 프롬프트는 설정한 제공업체로 전송됩니다. 확인한 방침 본문은 여러 기능보다 오래되었습니다. 소스 코드는 AGPL-3.0.',
          '**설치 경로:** GitHub 릴리스의 APK(arm64-v8a, armeabi-v7a, x86_64). 버전 1.3.10은 2026년 12월 14일에 출시되었습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 README, GitHub 릴리스, 개인정보 처리방침에서 가져온 것이며, PromptQuorum은 휴대폰에서 Kelivo를 테스트하지 않았습니다. 자세한 내용: [Kelivo 리뷰](/ko/power-local-llm/kelivo-review).',
          },
        ],
      },
      synaplan: {
        id: 'synaplan',
        title: 'Synaplan: 호스팅 서비스나 내 서버에 연결하는 휴대폰 클라이언트',
        content:
          '**Synaplan의 Android 앱은 Synaplan 서버에 연결하는 클라이언트입니다. [기본 연결 대상은 개발사가 호스팅하는 서비스](https://docs.synaplan.com/mobile-apps)(metadist data management GmbH)이며, 직접 호스팅하는 서버로 바꿀 수도 있습니다.**',
        items: [
          '**텍스트가 전송되는 곳:** 기본 설정에서는 대화와 업로드한 파일이 개발사의 호스팅 서비스로 전송됩니다. 앱의 연결 대상을 내 서버로 바꿀 수 있으며, 이때 텍스트가 그 서버 밖으로 나가는지는 서버에 설정한 모델(Ollama를 통한 로컬 모델 또는 클라우드 제공업체)에 달려 있습니다. 두 스토어 설명 어디에도 휴대폰에서 실행되는 모델은 언급되어 있지 않습니다.',
          '**스토어에 안내된 기능:** 내 파일에 질문하고 출처 확인, 지식 폴더, 음성 입력, 실시간 음성 대화, 이미지 생성.',
          '**요구 사항과 가격:** 설치는 무료이며 선택형 구독은 Google Play를 통해 결제됩니다.',
          '**개인정보와 라이선스:** 개발사가 Google Play 데이터 보안 항목에 작성한 내용에 따르면 앱은 개인정보를 포함한 데이터를 수집할 수 있고 개인정보와 메시지를 제3자와 공유할 수 있습니다. 데이터는 전송 중에 암호화되며 삭제를 요청할 수 있습니다. [서버 플랫폼](https://github.com/metadist/synaplan)은 Apache 2.0 라이선스로 공개되어 있습니다.',
          '**설치 방법:** [Google Play](https://play.google.com/store/apps/details?id=com.synaplan.app)의 Synaplan: AI Chat & Knowledge. 스토어 페이지의 마지막 업데이트는 2026년 12월 9일입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 스토어 페이지와 개발사 문서를 2026년 12월 25일에 확인한 것입니다. PromptQuorum은 휴대폰에서 Synaplan을 테스트하지 않았습니다. 자세한 내용은 [Synaplan 리뷰](/ko/power-local-llm/synaplan-review)를 참고하세요.',
          },
        ],
      },
      seekerclaw: {
        id: 'seekerclaw',
        title: 'SeekerClaw: 클라우드 모델이나 내 서버를 쓰는 휴대폰 에이전트',
        content:
          '**SeekerClaw는 휴대폰에서 AI 에이전트를 실행하고 Telegram이나 Discord로 대화하는 오픈소스 Android 앱입니다. [모델은 휴대폰에서 실행되지 않습니다](https://github.com/sepivip/SeekerClaw#limits).**',
        items: [
          '**텍스트가 전달되는 곳:** 프롬프트와 대화 맥락은 선택한 모델 제공업체(Claude, OpenAI, xAI Grok, OpenRouter)나 직접 운영하는 OpenAI 호환 서버로 전송됩니다. README와 변경 기록에는 Ollama가 언급됩니다. 채팅 메시지는 Telegram이나 Discord를 거칩니다.',
          '**설정 순서:** [README의 설정 단계](https://github.com/sepivip/SeekerClaw#get-started)는 클라우드 제공업체로 시작하며, 사용자 지정 엔드포인트는 이후 설정에서 추가합니다. 입력 양식은 비어 있지 않은 API 키를 요구하고, http://를 쓰면 키가 암호화되지 않은 채 전송된다고 경고합니다. 당사는 앱을 어떤 서버에도 연결하지 않았습니다.',
          '**프로젝트가 밝힌 기능:** 휴대폰 도구, 장기 메모리, 예약 작업, 웹 검색, 스킬, MCP를 통한 원격 도구를 제공합니다. 선택 사항인 Solana 지갑 기능은 실제 돈을 움직일 수 있으며, README에 따르면 거래는 되돌릴 수 없습니다.',
          '**요구 사항과 가격:** arm64 기반 Android 14 이상, 프로젝트 문서 기준 RAM 4GB 이상, 설정 시 Telegram 봇 토큰이 필요합니다. 앱은 무료이며 모델 제공업체가 요금을 부과할 수 있습니다. README는 이 앱을 베타라고 설명합니다.',
          '**개인정보와 라이선스:** [개인정보처리방침](https://seekerclaw.xyz/privacy.html)에 따르면 개발자는 사용자 데이터를 받는 서버를 운영하지 않습니다. 또한 Firebase Analytics는 기본으로 켜져 있으며 끌 수 있습니다. [소스 코드](https://github.com/sepivip/SeekerClaw)는 MIT 라이선스입니다.',
          '**설치 방법:** [Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) 또는 GitHub Releases의 APK. [버전 2.4.0](https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0)은 2026년 11월 30일에 출시됐으며, 확인한 가장 최근 커밋은 2026년 12월 25일입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 README, 소스 코드, 개인정보처리방침, 스토어 페이지를 2026년 12월 25일에 확인한 것입니다. PromptQuorum은 휴대폰에서 SeekerClaw를 테스트하지 않았습니다. 자세한 내용은 [SeekerClaw 리뷰](/ko/power-local-llm/seekerclaw-review)를 참고하세요.',
          },
        ],
      },
      jenny: {
        id: 'jenny',
        title: 'Jenny: GitHub APK로 내 모델 서버를 쓸 수 있는 휴대폰 에이전트',
        content:
          '**Jenny는 메모리와 파일을 휴대폰에 보관하는 무료 오픈소스 Android AI 에이전트입니다. [직접 운영하는 모델 서버(Ollama, LM Studio 등)를 쓸 수 있는 것은 무료 GitHub APK뿐입니다](https://jenny.flagdizero.com/docs/reference/local-models/).** 앱에는 모델이 포함되어 있지 않습니다.',
        items: [
          '**이름은 같고 버전은 둘:** [같은 이름의 Google Play 앱](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=ko)은 3일 체험 후 월 요금제로 바뀌는 구독 상품입니다. 해당 [개인정보처리방침](https://jenny.flagdizero.com/play/privacy/en/)에 따르면 요청은 개발자의 서버와 라우팅 서비스를 거쳐 데이터를 보관하지 않는 모델 제공업체로 전달됩니다.',
          '**텍스트가 전달되는 곳(GitHub 버전):** 직접 운영하는 서버나 본인의 API 키를 쓰면, 선택한 모델 제공업체가 메시지, 도구 실행 결과, 에이전트가 읽은 파일을 받습니다. [개인정보 안내 페이지](https://jenny.flagdizero.com/privacy/)에 따르면 Jenny 계정이나 서버는 없습니다. 에이전트가 검색 도구를 사용하면 웹 검색은 Bing으로 전송되며, 앱은 매일 GitHub에서 업데이트를 확인합니다.',
          '**서버를 연결하기 전에:** [로컬 모델 안내서](https://jenny.flagdizero.com/docs/reference/local-models/)에 따르면 휴대폰에서 자체 네트워크의 내 서버까지 TLS로 연결하는 전체 과정은 실제 기기에서 검증되지 않았습니다. 휴대폰 자체가 아닌 주소에는 개발자가 HTTPS를 권장합니다. 당사는 앱을 어떤 서버에도 연결하지 않았습니다.',
          '**보안:** [보안 모델 문서](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/SECURITY.md)에 따르면 `python_exec`는 샌드박스가 아니고, 프롬프트 인젝션은 해결되지 않았으며, API 키는 평문으로 저장됩니다.',
          '**개발자가 밝힌 기능:** 기기 내 Markdown 메모리, 예약 작업, 채팅 설명으로 만드는 작은 앱, Android 14 이상에서 접근성 서비스를 통한 다른 앱 조작을 제공합니다.',
          '**설치 방법과 라이선스:** [GitHub의 서명된 APK](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)(약 82MB, Android 8 이상)를 직접 설치(사이드로드)합니다. APK는 무료이며 호스팅 모델 제공업체가 요금을 부과할 수 있습니다. 코드는 AGPL-3.0이며 이름과 마스코트는 제외됩니다. [버전 3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)은 2026년 12월 18일에 출시됐으며, 프로젝트의 마지막 업데이트는 2026년 12월 22일입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 개발자 문서, 개인정보처리방침, 소스 코드 저장소, 스토어 페이지를 2026년 12월 25일에 확인한 것입니다. PromptQuorum은 휴대폰에서 Jenny를 테스트하지 않았습니다. 자세한 내용은 [Jenny 리뷰](/ko/power-local-llm/jenny-review)를 참고하세요.',
          },
        ],
      },
      nobodywhoChat: {
        id: 'nobodywho-chat',
        title: 'NobodyWho Chat: 충돌 데이터는 전송하는 오프라인 채팅 앱',
        content:
          '**NobodyWho Chat은 내려받은 모델을 휴대폰에서 실행하는 Android용 무료 오픈소스 앱으로, 스토어에는 [Local AI by NobodyWho](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)로 등록되어 있습니다.**',
        items: [
          '**모델과 기능:** [개발사 게시글](https://www.nobodywho.ai/posts/nobodywho-chat-app)은 앱에서 내려받는 모델로 Gemma 4, Ministral, Granite, LFM, Qwen 등을 듭니다. 개발사는 멀티모달 모델의 이미지·오디오 입력, 음성 기능, 일부 모델의 도구 호출도 설명합니다. 앱이 읽는 모델 목록에는 확인 당시 약 0.5~3.8 GB 크기의 채팅 모델이 있었습니다.',
          '**입력한 텍스트가 가는 곳:** [개인정보처리방침](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)에 따르면 대화는 휴대폰에서 처리되고 저장됩니다. 익명 충돌 보고서와 일부 세션의 성능 데이터는 진단 서비스 Sentry로 전송됩니다. 오류 유형, 앱과 OS 버전, 기기 모델, 사용 중인 모델 이름이 포함되며 메시지는 포함되지 않습니다. 이 보고를 끄는 설정은 방침에 나와 있지 않습니다. Google Play에는 앱 정보와 성능 데이터가 수집되며 공유될 수 있다고 표시되어 있습니다.',
          '**웹 검색:** 직접 켜기 전에는 꺼져 있습니다. 켜면 짧은 검색어가 DuckDuckGo, Brave Search 또는 Mojeek으로 전송되고, 앱이 해당 웹사이트에서 결과 페이지를 불러옵니다.',
          '**요구 사항과 가격:** 무료이며 계정과 구독이 없습니다. 확인한 페이지에서 Android 요구 사항은 찾지 못했습니다. 앱은 [기기 메모리에 따라 모델을 걸러냅니다](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts). App Store에 표시된 언어는 영어, 덴마크어, 프랑스어, 포르투갈어, 스페인어이며 한국어는 없습니다.',
          '**라이선스와 가져오기:** [앱 코드](https://github.com/nobodywho-ooo/NobodyWho-Chat)는 EUPL-1.2로 공개되어 있습니다. README와 스토어 설명에는 직접 가진 모델 파일을 가져오는 기능에 대한 언급이 없습니다.',
          '**설치 방법:** [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile). 스토어 페이지는 2026년 12월 17일에 마지막으로 업데이트되었습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 스토어 페이지, 저장소, 개인정보처리방침, 개발사 게시글을 2026년 12월 25일에 확인한 것입니다. PromptQuorum은 휴대폰에서 NobodyWho Chat을 테스트하지 않았습니다. 자세한 내용은 [NobodyWho Chat 리뷰](/ko/power-local-llm/nobodywho-chat-review)를 참고하세요.',
          },
        ],
      },
      privateAiModels: {
        id: 'private-ai-models',
        title: 'Private AI Models(이전 Personal LLM): 무료판에 광고가 있는 오프라인 채팅 앱',
        content:
          '**Private AI Models(이전 이름 Personal LLM)는 개발자에 따르면 공개 모델을 휴대폰에서 직접 실행하는 Android용 무료 앱으로, [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)에서 받을 수 있습니다.** 무료판에는 광고가 표시됩니다.',
        items: [
          '**모델과 기능:** [공식 사이트](https://llm.chinesepowered.com/)와 스토어 설명은 모델 목록에 Qwen 3.5, Gemma 4, GLM 4.6V Flash, Ministral 3를 들고, URL로 임의의 GGUF 파일도 불러올 수 있다고 안내합니다. 첨부한 PDF·텍스트·Markdown 파일의 휴대폰 내 검색, 추가 파일을 통한 이미지 입력, 기기 내 읽어주기, 내장 속도 테스트도 설명합니다.',
          '**텍스트가 가는 곳:** [개인정보처리방침(영어)](https://llm.chinesepowered.com/privacy.html)에 따르면 대화는 기기에 남고 수집되지 않으며, 예외는 사용자가 직접 신고하는 답변입니다. 모델은 Hugging Face나 ModelScope에서 내려받으므로 이 서비스에는 IP 주소가 전달됩니다. 익명 이벤트 횟수와 정리된 오류 메시지는 PostHog로 전송되며 설정에서 끌 수 있고, 구매 기록은 RevenueCat이 처리합니다.',
          '**광고:** 무료판에서는 Google AdMob 광고가 표시됩니다. [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm) 데이터 안전 항목은 위치, 앱 활동 등 4가지 유형이 공유될 수 있고 데이터를 삭제할 수 없다고 표시합니다. 개인정보처리방침은 사용 횟수 전송을 끄면 설치 ID와 미전송 기록이 삭제된다고 설명합니다.',
          '**요구 사항과 가격:** Android 7 이상. 모델 다운로드 크기는 0.8–6 GB이며, 휴대폰 RAM에 맞는지 앱이 표시합니다. 무료판은 광고가 있고, 선택 구매인 Pro(구독 또는 일회성 결제)로 광고를 없앨 수 있습니다.',
          '**라이선스와 운영자:** 공개 소스 코드 저장소를 찾지 못했습니다. 모델마다 라이선스가 다릅니다. 개인정보처리방침과 [이용약관](https://llm.chinesepowered.com/terms.html) 모두 회사명을 밝히지 않으며, Google Play의 개발자 표기는 Chinese Powered Labs입니다.',
          '**설치 방법:** [Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm). 스토어 정보의 최근 업데이트는 2026년 12월 23일입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '위 내용은 공식 사이트, 스토어 설명, 개인정보처리방침, 이용약관을 2026년 12월 25일에 확인한 것입니다. PromptQuorum은 Private AI Models를 설치하거나 테스트하지 않았습니다. 자세한 내용: [Private AI Models 소개](/ko/power-local-llm/private-ai-models-review).',
          },
        ],
      },
      androidFragmentation: {
        id: 'android-fragmentation',
        title: 'Android 파편화: 스토리지, RAM, 백그라운드 제한',
        content:
          '**Android 파편화는 로컬 LLM 앱에 세 가지 실질적인 문제를 만듭니다: 스토리지 파티션 충돌, 불일치한 RAM 할당, 제조사의 공격적인 백그라운드 종료 정책.** 이 세 가지는 Samsung, OnePlus, Pixel, 다른 Android 제조사 기기에서 iOS에서는 발생하지 않는 방식으로 모델 신뢰성에 영향을 미칩니다.',
        snippetBlocks: [
          {
            type: 'plain-terms',
            text: 'Android 파편화는 어떤 스마트폰에서는 문제없이 작동하는 로컬 LLM 앱이 다른 스마트폰에서는 추론 도중 멈출 수 있음을 의미합니다 — 앱이나 모델 때문이 아니라 각 제조사의 백그라운드 종료 정책이 배터리를 절약하기 위해 프로세스를 종료하기 때문입니다. 각 Android 제조사는 이러한 정책을 다르게 커스터마이징합니다 — Pixel은 AOSP 표준에 더 가깝고; Samsung, OnePlus, Xiaomi는 모두 기본적으로 더 공격적인 백그라운드 종료를 한다고 널리 보고되어 있습니다.',
          },
        ],
        items: [
          '**스토리지 파티션:** Android의 `/data/user/0/`(앱 프라이빗 스토리지)와 `/sdcard/`(공유 스토리지)는 별도의 파티션입니다. 대부분의 로컬 LLM 앱은 앱 프라이빗 스토리지에 모델을 저장하는데, 이는 루트 없이 파일 관리자에서 탐색할 수 없습니다. Maid와 PocketPal AI 간에 GGUF 파일을 공유하려면 먼저 공유 위치로 복사해야 합니다.',
          '**RAM 할당:** Android는 타사 앱에 메모리 할당을 보장하지 않습니다. 시스템이 RAM이 필요하면 추론 프로세스를 포함한 백그라운드 프로세스를 종료합니다. RAM 12 GB 스마트폰은 여유가 더 큽니다. RAM 8 GB 스마트폰에서는 추론 중 다른 앱을 실행하면 중단될 수 있습니다.',
          '**Samsung One UI 백그라운드 종료:** 주요 Android 제조사 중 가장 공격적인 편이라는 보고가 많습니다([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). 설정 → 기기 케어 → 배터리 → 백그라운드 사용 제한 → 절전 모드 앱으로 이동하여 이 목록의 모든 LLM 앱을 수동으로 제거하십시오. 또한 최근 앱 아이콘을 눌러 앱을 고정하십시오.',
          '**OnePlus OxygenOS 백그라운드 종료:** 이 역시 공격적이라고 널리 보고되어 있습니다([dontkillmyapp.com](https://dontkillmyapp.com/oneplus)). 설정 → 배터리 → 배터리 최적화로 이동하여 LLM 앱을 찾아 "최적화하지 않음"으로 설정하십시오. 추가로 최근 앱 개요에서 앱을 고정하십시오.',
          '**Pixel(AOSP에 가장 가까움):** 백그라운드 동작이 여기 소개한 다른 제조사보다 대체로 예측하기 쉽습니다. 매우 긴 세션에는 배터리 최적화 제외를 권장합니다.',
          '**Xiaomi MIUI/HyperOS:** 역시 백그라운드 앱을 적극적으로 종료한다는 보고가 많습니다. "배터리 절약" 기능이 생성 도중 추론을 종료할 수 있습니다. 설정 → 앱 → 앱 관리 → [앱] → 배터리 절약 → 제한 없음으로 이동하십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '어떤 로컬 LLM 앱에 대해서도 Android의 기본 백그라운드 동작에 의존하지 마십시오. Samsung과 OnePlus 기기에서는 기본 정책이 배터리 최적화 설정에서 앱을 명시적으로 화이트리스트에 추가하지 않는 한 긴 추론 세션을 중단시킬 수 있습니다. 이는 이 가이드의 어느 앱에서든 응답 도중 앱이 멈추는 흔한 원인입니다.',
          },
        ],
      },
      sideloadPaths: {
        id: 'sideload-paths',
        title: '사이드로드 및 Termux 경로: Android의 이점',
        content:
          '**Android의 사이드로딩 및 Termux 생태계는 iOS에서 존재하지 않는 로컬 AI 도구에 Android 사용자가 접근할 수 있게 합니다.** 이것은 2026년 로컬 AI 사용에서 Android와 iPhone 간의 실질적 차이입니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama via Termux(스마트폰에서 직접 실행하는 Ollama API 서버)는 Android에서 작동합니다. Apple의 iOS 샌드박스는 iPhone에서 동등한 Termux 구성을 허용하지 않습니다.',
          },
        ],
        items: [
          '**Termux:** Android 앱 내의 Linux 환경. F-Droid를 통해 설치(Play Store 아님). bash, Python, curl 및 Ollama를 포함한 거의 모든 Linux ARM64 바이너리 실행 가능. Termux는 iOS에서 사용할 수 없습니다.',
          '**F-Droid 사이드로딩:** Google Play 없이 앱 설치 — Maid, Termux 및 기타 오픈소스 로컬 AI 도구에 유용합니다. F-Droid 클라이언트 APK를 다운로드하고, Android 보안 설정에서 "알 수 없는 소스에서 앱 설치"를 활성화하고, F-Droid를 설치한 후 Google 계정 없이 F-Droid에 나열된 모든 앱을 설치하십시오.',
          '**ADB 사이드로딩:** 고급 사용자는 Android Debug Bridge를 통해 직접 APK를 사이드로드할 수 있습니다(`adb install [app.apk]`). 이를 통해 Play Store 목록이 지역에 따라 제한되거나 제거된 앱을 설치할 수 있습니다. APK는 프로젝트의 공식 릴리스 페이지에서만 설치하고, 먼저 개발자 이름을 확인하십시오.',
          '**커스텀 ROM의 이점:** LineageOS, GrapheneOS, CalyxOS 사용자는 Google Play를 완전히 비활성화하고 F-Droid + ADB를 유일한 앱 설치 경로로 사용할 수 있습니다. iOS에는 동등한 것이 없습니다.',
          '**Termux를 통한 llama.cpp 서버 모드:** Ollama 외에도 llama.cpp 자체를 Termux를 통해 컴파일하고 서버 모드로 실행할 수 있습니다 — Ollama에 비해 더 낮은 메모리 사용을 선호하는 일부 사용자가 선호하는 대체 로컬 API를 제공합니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Termux + Ollama 설정은 동일한 스마트폰의 다른 앱을 위한 로컬 API 서버로도 작동합니다. 예를 들어 Ollama를 지원하는 Obsidian 커뮤니티 AI 플러그인과 같은 앱이나 Shortcuts 유사 커스텀 자동화는 인터넷 없이 AI 작업을 실행하기 위해 `localhost:11434/api/generate`를 쿼리할 수 있습니다 — 진정으로 유용한 홈 화면 자동화 패턴입니다.',
          },
        ],
      },
      allApps: {
        id: 'all-apps',
        title: '디렉터리의 모든 Android 앱',
        content: '이 표는 PromptQuorum 리뷰가 있는 모든 Android 앱을 카테고리별로 보여 줍니다. 디렉터리에서 자동으로 채워지므로 새로 리뷰된 앱은 수동 편집 없이 나타납니다. 이름을 클릭하면 리뷰가 열립니다.',
        component: 'CategoryCompareTable',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        content: '**Android에서 로컬 LLM 앱의 대부분의 실패는 피할 수 있는 네 가지 실수에서 비롯됩니다.**',
        items: [
          '**Google Play에서 Termux 설치.** Termux는 Google Play 빌드를 실험적이라고 설명하며, F-Droid 빌드에 비해 기능이 빠져 있고 버그가 있다고 밝히면서 대부분의 사용자에게 F-Droid 또는 GitHub를 권합니다. `pkg install ollama`를 실행하기 전에 F-Droid 또는 GitHub에서 Termux를 설치하십시오.',
          '**Samsung에서 배터리 최적화 화이트리스트 건너뜀.** Galaxy 스마트폰은 백그라운드 프로세스를 공격적으로 종료한다고 널리 보고되어 있습니다([dontkillmyapp.com](https://dontkillmyapp.com/samsung)). 긴 생성은 Termux나 LLM 앱이 명시적으로 화이트리스트에 없으면 백그라운드 종료 정책에 의해 중단될 수 있습니다.',
          '**기기에 비해 너무 큰 모델 다운로드.** 7B Q4_K_M 모델(~4.7 GB)은 ~6 GB의 사용 가능 RAM이 필요합니다. 시스템 오버헤드가 있는 12 GB 스마트폰에서는 빡빡합니다. 8 GB 스마트폰에서는 생성 도중 OOM으로 앱이 충돌합니다. 10–12 GB 기기에는 Phi-4 Mini(3.8B, ~2.5 GB)를 사용하십시오. 8 GB에서는 빠듯하므로 8 GB 이하에서는 Qwen3 1.7B(~1.1 GB)를 사용하십시오.',
          '**다운로드 폴더의 스토리지가 접근 가능하다고 가정.** 대부분의 로컬 LLM 앱은 앱 프라이빗 스토리지(`/data/user/0/[앱패키지]/`)에 모델 파일을 저장하는데, 이는 루트 없이 파일 관리자에서 탐색할 수 없습니다. GGUF를 다운로드 폴더에 다운로드하고 앱이 찾을 것이라 기대한다면 찾지 못할 것입니다 — 앱의 내장 가져오기 기능을 사용하거나 설정에서 올바른 경로를 가리키십시오.',
          '**두 추론 앱을 동시에 실행.** 각 앱은 모델을 RAM에 로드합니다. 12 GB 스마트폰에서 두 개의 3B 모델은 운영 체제에 ~5 GB를 남겨 종료를 유발합니다. MLC Chat과 PocketPal AI를 모두 사용한다면 다른 앱을 열기 전에 하나를 닫으십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'MLC Chat GitHub 및 문서 — [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)',
          'Maid GitHub (Mobile Artificial Intelligence) — [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
          'PocketPal AI GitHub — [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)',
          'Ollama 공식 문서 — [ollama.com](https://ollama.com)',
          'Termux 공식 문서 — [wiki.termux.com](https://wiki.termux.com)',
          'Snapdragon 8 Elite 기술 문서 — Qualcomm Developer Network',
          'MediaTek Dimensity 9400 APU 사양 — MediaTek 제품 페이지',
          'Google Tensor G4 칩 개요 — Google 하드웨어 문서',
          'Android 배터리 최적화 및 백그라운드 프로세스 제한 — Android 개발자 문서',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Pixel 9 Pro에서 7B 모델을 실행할 수 있습니까?',
            a: '예, Pixel 9 Pro에는 16 GB RAM이 있습니다 — 7B Q4_K_M 모델(~4.7 GB 모델 가중치)을 시스템 RAM이 남은 상태로 실행하기에 충분합니다. 이 사용 사례에는 PocketPal AI나 Maid를 7B GGUF와 함께 사용하십시오. 작은 모델보다 응답이 느릴 것으로 예상됩니다. 더 빠른 응답을 원한다면 Phi-4 Mini(3.8B)를 선택하십시오.',
          },
          {
            q: '이 앱들이 Snapdragon NPU를 사용합니까?',
            a: '앱에 따라 다릅니다. MLC의 Android 문서는 MLC Chat이 GPU에서 실행된다고 설명하고, PocketPal AI의 README에는 Qualcomm Hexagon NPU 경로가 나와 있습니다. 이 가이드의 다른 앱 등록 정보에는 NPU 사용이 나와 있지 않으므로, 사용 중인 칩에 대해서는 각 앱의 문서를 확인하십시오.',
          },
          {
            q: 'Samsung Galaxy S22에서 로컬 AI를 실행할 수 있습니까?',
            a: '예, 8 GB RAM 변형에서 가능합니다. Galaxy S22는 Snapdragon 8 Gen 1(또는 일부 지역에서 Exynos 2200)을 실행합니다. PocketPal AI와 Maid에서 Qwen3 1.7B 또는 SmolLM2 1.7B를 쓰는 것이 합리적인 출발점입니다. Phi-4 Mini(3.8B)는 8 GB RAM에서 가능하지만 빡빡합니다 — 먼저 다른 모든 앱을 닫으십시오. MLC의 데모 APK는 Snapdragon 8 Gen 2용으로 빌드되어, MLC Chat은 Snapdragon 8 Gen 1에서 검증되지 않았습니다.',
          },
          {
            q: '로컬 AI를 위해 스마트폰을 루팅해야 합니까?',
            a: '아니오. 이 가이드의 6개 앱은 모두 루팅되지 않은 Android 스마트폰에서 작동합니다. Termux는 F-Droid APK에 대해 "알 수 없는 소스에서 앱 설치"를 활성화해야 하지만 이는 루팅이 아닙니다. 루팅은 파일 관리자에서 앱의 프라이빗 스토리지 디렉토리에 접근하는 데만 관련 있습니다 — 추론에는 필요하지 않습니다.',
          },
          {
            q: '이 앱들을 Termux와 함께 사용할 수 있습니까?',
            a: 'Ollama via Termux는 자체 완전한 설정입니다 — Termux 내에 Ollama를 설치하고 Termux 터미널을 통해 상호작용합니다. 다른 5개 앱(MLC Chat, Maid, Layla, Private AI, PocketPal AI)은 Termux와 상호작용하지 않는 독립 Android 앱입니다. 고급 사용자는 둘 다 실행합니다: API 접근을 위한 Termux의 Ollama와 세련된 채팅 인터페이스를 위한 PocketPal AI.',
          },
          {
            q: 'Android 백그라운드 제한을 어떻게 처리합니까?',
            a: '백그라운드 제한은 Android 로컬 LLM 앱의 가장 큰 신뢰성 문제입니다. Ollama via Termux는 배터리 최적화 설정에서 Termux가 명시적으로 화이트리스트에 없으면 Samsung과 OnePlus의 백그라운드 종료 정책에 취약합니다. Pixel에서 백그라운드 동작이 더 예측 가능합니다. Samsung One UI에서는 기기 케어 → 배터리 → 절전 모드 앱에서 모든 LLM 앱을 수동으로 화이트리스트에 추가하십시오.',
          },
          {
            q: '로컬 AI 출력을 다른 앱과 공유할 수 있습니까?',
            a: '예, 어떤 앱에서든 가능합니다 — AI 응답을 복사하고 어디든 붙여넣으십시오.',
          },
          {
            q: '어떤 앱이 모델 스토리지를 가장 잘 처리합니까?',
            a: '저희 편집 관점에서 PocketPal AI가 시작하기 가장 쉽습니다. README는 앱 안에서 Hugging Face의 GGUF 모델을 검색해 내려받거나 로컬 저장소에서 모델을 추가하는 방법을 설명합니다. Maid는 파일 시스템으로 GGUF 파일을 직접 관리하려는 사용자에게 맞습니다. MLC Chat은 다른 앱으로 이식할 수 없는 자체 컴파일 모델 형식(MLC LLM으로 빌드)을 사용합니다.',
          },
          {
            q: '여러 모델을 동시에 실행할 수 있습니까?',
            a: '두 모델과 Android 운영 체제 오버헤드를 위한 충분한 RAM이 기기에 있는 경우에만 가능합니다. Pixel 9 Pro(16 GB)에서: 두 개의 Phi-4 Mini 모델(각 2.5 GB)은 Android와 다른 앱에 약 10 GB가 남으므로 들어가지만, Android가 백그라운드 앱을 종료할 수는 있습니다. 실제로는 다른 앱을 열기 전에 한 앱을 닫으십시오. Ollama via Termux는 단일 `ollama serve` 프로세스로 모델 전환을 지원하며, 한 번에 하나의 모델을 로드합니다.',
          },
          {
            q: '이 앱 중 iPhone에서도 작동하는 것이 있습니까?',
            a: '일부는 가능합니다. PocketPal AI, MLC Chat, Layla는 iOS 버전도 있지만 Maid는 Android 전용이며, Termux를 통한 로컬 API 서버(Ollama via Termux)는 Apple의 앱 샌드박싱 때문에 iOS에서 구현할 수 없습니다. iPhone을 사용 중이라면 PocketPal AI, Private LLM, Locally AI, MLC Chat, 그리고 App Store에서 삭제된 LLM Farm을 다루는 [iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone) 가이드를 참고하십시오.',
          },
          {
            q: 'MLC Chat은 공식 앱입니까? Play 스토어의 가짜 클론 앱은 어떻게 구별합니까?',
            a: 'Android용 공식 MLC Chat 앱은 MLC AI 팀이 MLC의 Android 문서([llm.mlc.ai/docs/deploy/android.html](https://llm.mlc.ai/docs/deploy/android.html))에 링크한 APK로 제공하며, 소스 코드는 [github.com/mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm)에 있습니다. 문서에는 Google Play 링크가 없으므로, 같은 이름이나 비슷한 이름의 Play 스토어 앱을 공식 앱으로 간주하지 마십시오. 이 앱은 2024년 9월 26일 이후 업데이트가 없습니다. 이 가이드의 앱 중 Google Play에 있는 앱은 표시된 개발자가 프로젝트와 일치하는지 확인하십시오 — PocketPal AI의 소스 코드는 [github.com/a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai)에, Maid의 소스 코드는 [github.com/Mobile-Artificial-Intelligence/maid](https://github.com/Mobile-Artificial-Intelligence/maid)에 있습니다.',
          },
          {
            q: 'Private LLM의 Android 앱이 있나요?',
            a: '제작사 사이트에는 Android 버전이 언급되어 있지 않습니다. [Private LLM](https://privatellm.app)은 iPhone, iPad, Mac용으로 제공되며(사이트 확인일 2026년 12월 26일), 저희 [Private LLM 리뷰](/ko/power-local-llm/private-llm-review)에도 같은 플랫폼이 적혀 있습니다. Android 휴대폰에서는 이 가이드의 PocketPal AI, Maid, Layla, Private AI(이름이 비슷한 다른 앱) 등을 사용하십시오.',
          },
          {
            q: '이 목록의 Android 앱 중 오픈소스는 무엇이고, 코드는 어디에 있나요?',
            a: '다음 프로젝트는 GitHub에 소스 코드를 공개하며, 라이선스는 2026년 12월 26일 각 저장소에 표시된 내용입니다: [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) (MIT), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) (MIT), [MLC LLM](https://github.com/mlc-ai/mlc-llm), MLC Chat의 엔진 (Apache-2.0), [Conduit](https://github.com/cogwheel0/conduit) (GPL-3.0), [Kelivo](https://github.com/Chevey339/kelivo) (AGPL-3.0), [SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT), [Jenny](https://github.com/flagdizero/jenny-android-ai-agent) (AGPL-3.0), [NobodyWho Chat](https://github.com/nobodywho-ooo/NobodyWho-Chat) (EUPL-1.2), [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) (Apache-2.0), [Off Grid](https://github.com/off-grid-ai/OGAM) (MIT), [SmolChat](https://github.com/shubham0204/SmolChat-Android) (Apache-2.0). Google AI Edge Gallery, Off Grid, SmolChat은 PromptQuorum이 휴대폰에서 테스트하지 않은 앱입니다. [Google AI Edge Gallery 리뷰](/ko/power-local-llm/google-ai-edge-gallery-review)와 [Off Grid 리뷰](/ko/power-local-llm/off-grid-ai-review)를 참고하십시오. MLC LLM은 계속 개발되고 있지만 MLC Chat의 Android APK는 2024년 9월 26일 이후 업데이트가 없습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[2026년 Android 로컬 AI: 가능한 것, 불가능한 것, 그리고 다루는 앱](/ko/power-local-llm/local-ai-on-android-guide) — 이 목록의 바탕이 되는 플랫폼 가이드: 기능 지도, RAM 및 칩 한계, 오프라인에서 작동하지 않는 것.',
          '[Android용 최고의 오프라인 받아쓰기 앱](/ko/power-local-llm/best-offline-dictation-apps-for-android) — 휴대폰에서 오프라인으로 작동하는 음성 인식·음성 입력 앱.',
          '[Android용 최고의 로컬 AI 개인 비서](/ko/power-local-llm/best-local-ai-personal-assistants-for-android) — 휴대폰에서 작업과 메시지를 처리하는 로컬 AI 앱.',
          '[Android용 최고의 로컬 문서 대화 앱](/ko/power-local-llm/best-local-chat-with-documents-apps-for-android) — 내 파일에 대해 휴대폰에서 질문할 수 있는 앱.',
          '[2026년 iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone) — iOS 동등품: PocketPal AI, Private LLM, Locally AI, MLC Chat 및 iPhone 추론 환경.',
          '[태블릿에서 AI 실행 방법: iPad와 Android(2026)](/ko/power-local-llm/run-ai-on-tablet-ipad-android) — 더 큰 화면에서 기기 내 vs 원격 연결, 태블릿별 권장 사항.',
          '[모바일 LLM 모델: Phi-4 Mini, Gemma, SmolLM](/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — 모바일 추론을 위한 모델 선택 가이드: 4–16 GB 스마트폰에 맞는 모델.',
          '[2026 로컬 LLM 소프트웨어 디렉토리](/ko/directory) — 데스크톱 앱, 서버 백엔드, 모든 플랫폼 프론트엔드를 포함한 전체 앱 디렉토리.',
          '[Windows, Mac, Linux용 가장 쉬운 로컬 AI 앱](/ko/power-local-llm/easiest-local-ai-app-windows-mac-linux) — 데스크톱 동등품: 사용 편의성으로 앱 비교하는 동일한 철학.',
          '[2026 최고의 로컬 LLM](/ko/local-llms/best-local-llms) — 모델 권위 기사: 모든 하드웨어 설정에서 사용할 오픈 웨이트 모델.',
          '[ChatGPT Plus 최고의 오픈소스 대안](/ko/prompt-bites/best-open-source-alternatives-to-chatgpt-plus) — Open WebUI, LibreChat, Jan: ChatGPT Plus와의 기능 비교.',
          '[코딩을 위한 최고의 Qwen 모델](/ko/prompt-bites/best-qwen-model-for-coding) — Termux + Ollama를 통한 Android에서의 Qwen3-Coder: 실현 가능성과 설정.',
          '[Android LLM 앱 빠른 추천](/ko/prompt-bites/best-local-llm-apps-android) — 어떤 앱을 설치할지만 알고 싶다면? 빠른 비교.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Android용 최고의 로컬 LLM 앱: 6가지 앱 비교',
      datePublished: '2026-05-08',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/ko/power-local-llm/best-local-llm-apps-android',
      inLanguage: 'ko',
      image: buildOgImageObject(OG_SLUG, 'ko'),
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
        sameAs: [
          '[www.linkedin.com/in/hanskuepper/](https://www.linkedin.com/in/hanskuepper/)',
          '[x.com/HansKuepperAPPs](https://x.com/HansKuepperAPPs)',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
      },
      'proficiencyLevel': 'Intermediate',
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: '[www.promptquorum.com/ko](https://www.promptquorum.com/ko)',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: '[www.promptquorum.com/ko/power-local-llm](https://www.promptquorum.com/ko/power-local-llm)',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '2026년 Android용 최고의 로컬 LLM 앱',
          item: '[www.promptquorum.com/ko/power-local-llm/best-local-llm-apps-android](https://www.promptquorum.com/ko/power-local-llm/best-local-llm-apps-android)',
        },
      ],
    },
  },

}
